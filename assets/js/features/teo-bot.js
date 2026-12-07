// 🤖 TeoRobot in the 💬 Chat (chat-widget.js): a message with "@TeoRobot <question>" → the asker's browser sends the
// question + a plain-text summary of the club data (teoBotCtx) to the club's Cloudflare Worker (cloudflare/teorobot-worker.js,
// which holds the Gemini key and the fixed rules) and posts the answer to the chat as "🤖 TeoRobot".
// Settings (admin, 🤖 Auto → ⚙️ Setting): state.autoRemind.teo = {on, url, persona}. Daily limits live in the Worker.
var TEO_BOT_NAME = '🤖 TeoRobot';
var TEO_PERSONA_MAX = 2000, TEO_Q_MAX = 600, TEO_CTX_MAX = 150000, TEO_ANS_MAX = 1000, TEO_HIST = 8; // answer ≤ Firebase chat rule (text 1-1000)
var TEO_URL_RE = /^(https:\/\/[A-Za-z0-9.-]+|http:\/\/(localhost|127\.0\.0\.1))(:\d{2,5})?(\/[A-Za-z0-9._~\/-]*)?$/;
var teoEdit = null, teoTestMsg = '', teoTesting = false;

function teoCfg(){
  var c = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).teo || {};
  return { on: !!c.on, url: TEO_URL_RE.test(c.url || '') ? c.url : '', persona: String(c.persona || '').slice(0, TEO_PERSONA_MAX) };
}
function teoBotOn(){ var c = teoCfg(); return c.on && !!c.url; }

// ---------- Club data → plain text for the AI ----------
function teoNum(v){ return Math.round(v); }
function teoSeasonIds(){
  var ss = state.seasons || {}, seen = {}, ids = [];
  ((state.seasonOrder && state.seasonOrder.length) ? state.seasonOrder : Object.keys(ss)).concat(Object.keys(ss)).forEach(function(id){
    if(ss[id] && !seen[id] && ss[id].mode !== 'legend' && ss[id].mode !== 'ranking'){ seen[id] = 1; ids.push(id); }
  });
  return ids; // header order = newest first
}
function teoRow(r, i, s){
  return (i + 1) + '. ' + awNm(s, r.idx) + ': ' + r.Pts + 'pts P' + r.P + ' W' + r.W + ' D' + r.D + ' L' + r.L + ' GF' + r.GF + ' GA' + r.GA;
}
// One season → {core: header + table, res: results / upcoming fixtures}.
function teoSeason(s){
  var mode = s.mode || 'league', fin = null, L = [], R = [];
  try { fin = careerSeasonFinishes(s); } catch(e){ fin = null; }
  var all = [];
  try { all = collectSeasonMatches(s).filter(function(m){ return m.rest == null; }); } catch(e){}
  var played = all.filter(function(m){ return m.res; }), dbl = typeof seasonIsDoubles === 'function' && seasonIsDoubles(s);
  var info = [mode];
  if(typeof seasonKind === 'function' && seasonKind(s) === 'playoff') info.push('playoff (not official)');
  if(dbl) info.push('doubles');
  if(s.statsOff) info.push('not counted in all-time stats');
  var med = '';
  if(fin){
    var by = { gold: [], silver: [], bronze: [] };
    Object.keys(fin).forEach(function(i){ if(fin[i].medal && by[fin[i].medal]) by[fin[i].medal].push(awNm(s, +i)); });
    med = 'FINISHED' + (by.gold.length ? ' · champion: ' + by.gold.join(', ') : '') + (by.silver.length ? ' · runner-up: ' + by.silver.join(', ') : '') +
      (by.bronze.length ? ' · 3rd: ' + by.bronze.join(', ') : '');
  } else med = 'ONGOING';
  L.push('=== SEASON "' + (s.name || '?') + '" (' + info.join(', ') + ') · ' + med + ' · played ' + played.length + '/' + all.length + ' matches');
  if(dbl && typeof seasonPair === 'function') L.push('Pairs: ' + (s.teams || []).map(function(t, i){
    var p = seasonPair(s, i); return awNm(s, i) + (p && p.length ? ' = ' + p.join(' + ') : '');
  }).join('; '));
  else L.push('Players: ' + (s.teams || []).map(function(_, i){ return awNm(s, i); }).filter(function(n){ return !/^bye$/i.test(n); }).join(', '));
  var tb = awTable(s), gr = awGroups(s);
  if(tb) L.push('Table (win 3, draw 1):\n' + tb.map(function(r, i){ return teoRow(r, i, s); }).join('\n'));
  if(gr) gr.forEach(function(g){ L.push('Group ' + g.g + ':\n' + g.rows.map(function(r, i){ return teoRow(r, i, s); }).join('\n')); });
  if(played.length){
    R.push('Results (stage: home score away' + (played.some(function(m){ return m.ko; }) ? '; knock-out = series score in games won' : '') + '; -1 = not played/forfeit):');
    played.forEach(function(m){
      var at = fin ? 0 : awAt(s, m);
      R.push(m.stage + ': ' + awNm(s, m.home) + ' ' + m.res.hg + '-' + m.res.ag + ' ' + awNm(s, m.away) + (at ? ' [' + new Date(at + 7 * 3600e3).toISOString().slice(0, 10) + ']' : ''));
    });
  }
  if(!fin){
    var up = all.filter(function(m){ return !m.res; });
    if(up.length){
      R.push('Not played yet:');
      up.slice(0, 80).forEach(function(m){
        var d = ((s.remind || {})[m.round] || {}).date;
        R.push(m.stage + ': ' + awNm(s, m.home) + ' vs ' + awNm(s, m.away) + (d ? ' [match day ' + d + ']' : ''));
      });
    }
  }
  return { core: L.join('\n'), res: R.join('\n') };
}
// Plain text (newest season first), at most TEO_CTX_MAX characters: results of the oldest seasons go first when too long.
function teoBotCtx(){
  var head = [], now = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  head.push('Today (Vietnam): ' + now + ' · website: ' + (typeof AP_WEB === 'string' ? AP_WEB : ''));
  head.push('Club members: ' + (state.teamMasterList || []).join(', '));
  try {
    var cd = careerData(state), tro = cd.trophies;
    head.push('ALL-TIME ELO (singles; rank. name: Elo, peak, P W-D-L, goals GF-GA, trophy points, gold/silver/bronze medals):\n' +
      careerEloTable(cd, false).map(function(t, i){
        var tr = tro[t.name.toLowerCase()], mc = medalCount(tr ? tr.list : []);
        return (i + 1) + '. ' + t.name + ': ' + teoNum(t.elo) + ', peak ' + teoNum(t.peak) + ', P' + t.P + ' ' + t.W + '-' + t.D + '-' + t.L +
          ', ' + t.GF + '-' + t.GA + ', ' + (tr ? tr.pts : 0) + 'pts, ' + mc.gold + '/' + mc.silver + '/' + mc.bronze;
      }).join('\n'));
  } catch(e){}
  try {
    var d = prData(state);
    if(d.latest) head.push('PES RANKING ' + d.latest + ' (points from finished official seasons; total = this year + half of last year):\n' +
      pesRankTable(d.latest).map(function(r, i){ return (i + 1) + '. ' + r.name + ': ' + r.total; }).join('\n'));
  } catch(e){}
  var blocks = teoSeasonIds().map(function(id){
    try { return teoSeason(state.seasons[id]); } catch(e){ return { core: '=== SEASON "' + (state.seasons[id].name || id) + '"', res: '' }; }
  });
  var text = head.join('\n\n'), size = text.length;
  blocks.forEach(function(b){ size += b.core.length + 2; });
  var keep = blocks.map(function(b){
    if(!b.res || size + b.res.length + 1 > TEO_CTX_MAX) return b.res ? '(results left out: too long)' : '';
    size += b.res.length + 1;
    return b.res;
  });
  blocks.forEach(function(b, i){ text += '\n\n' + b.core + (keep[i] ? '\n' + keep[i] : ''); });
  return text.slice(0, TEO_CTX_MAX);
}

// ---------- Ask ----------
function teoClean(t){
  return String(t || '').replace(/\r/g, '').replace(/^\s*```\w*\s*|\s*```\s*$/g, '').replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/__([^_\n]+)__/g, '$1')
    .replace(/^#{1,6}\s+/gm, '').replace(/^\s*[*-]\s+/gm, '• ').replace(/\n{3,}/g, '\n\n').trim().slice(0, TEO_ANS_MAX);
}
// Error → short chat notice.
function teoBotErr(e){
  var m = String(e && e.message || e), en = typeof crL === 'function' && crL('', 'en') === 'en';
  if(/^limit:club/.test(m)) return en ? 'TeoRobot reached the club limit for today, try again tomorrow.' : 'TeoRobot đã hết lượt hôm nay của cả CLB, mai hỏi tiếp nhé.';
  if(/^limit:user/.test(m)) return en ? 'You used all your TeoRobot questions for today.' : 'Bạn đã hết lượt hỏi TeoRobot hôm nay.';
  if(/HTTP 429|RESOURCE_EXHAUSTED/i.test(m)) return en ? 'TeoRobot is busy (Gemini limit), try again in a minute.' : 'TeoRobot đang bận (giới hạn Gemini), thử lại sau ít phút.';
  if(/origin not allowed: null\b/.test(m)) return en ? 'TeoRobot only works when the site is opened over https:// (GitHub Pages) or http://localhost – not as a local file.'
    : 'TeoRobot chỉ chạy khi mở web qua https:// (GitHub Pages) hoặc http://localhost – không mở file trực tiếp (file://).';
  if(/Failed to fetch|NetworkError|Load failed/i.test(m)) return en ? 'TeoRobot: cannot reach the Worker (wrong URL / not deployed / old Worker code without CORS on errors).'
    : 'TeoRobot: không kết nối được Worker (sai URL, chưa Deploy, hoặc code Worker cũ – dán bản mới rồi Deploy).';
  return (en ? 'TeoRobot error: ' : 'TeoRobot lỗi: ') + m.slice(0, 160);
}
// question, asker name, recent chat [{name, text}] (oldest first), cfg (optional override) → Promise of {answer, model, ctx}.
function teoBotAsk(q, who, hist, cfg){
  var c = cfg || teoCfg();
  if(!c.url) return Promise.reject(new Error('no Worker URL'));
  var ctx = teoBotCtx(), tm = null;
  var body = { q: String(q || '').slice(0, TEO_Q_MAX), who: String(who || '').slice(0, 40), ctx: ctx, persona: c.persona,
    model: typeof aiCfg === 'function' ? aiCfg().model : '',
    history: (hist || []).slice(-TEO_HIST).map(function(m){ return { n: String(m.name || '').slice(0, 40), t: String(m.text || '').slice(0, 300) }; }) };
  var p = fetch(c.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function(r){
    return r.text().then(function(t){
      var j = null;
      try { j = JSON.parse(t); } catch(e){}
      if(r.status === 429 && j && j.limit) throw new Error('limit:' + j.limit);
      if(!r.ok || !j || !j.answer) throw new Error('HTTP ' + r.status + (j && j.error ? ': ' + j.error : ''));
      var a = teoClean(j.answer);
      if(!a) throw new Error('empty reply');
      return { answer: a, model: j.model || '', ctx: ctx.length };
    });
  });
  return Promise.race([p, new Promise(function(_, rej){ tm = setTimeout(function(){ rej(new Error('timeout')); }, 60000); })])
    .then(function(v){ clearTimeout(tm); return v; }, function(e){ clearTimeout(tm); throw e; });
}

// ---------- ⚙️ Setting tab (inside the AI box of auto-ai.js) ----------
function teoReset(){ teoEdit = null; teoTestMsg = ''; }
function teoSetHtml(){
  var c = teoCfg(), e = teoEdit, v = e || c, dis = e ? '' : ' disabled';
  var btns = e
    ? '<button type="button" class="primary" data-teo-save' + arTip('Lưu', 'Save') + '>💾</button><button type="button" class="ghost" data-teo-cancel' + arTip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
    : '<button type="button" class="ghost" data-teo-edit' + arTip('Sửa', 'Edit') + '>✏️</button>';
  return '<h3 class="aw-h">' + TEO_BOT_NAME + ' (💬 Chat)</h3>' +
    '<div class="ar-help">' + escapeHtml(arL('Gõ "@TeoRobot câu hỏi" trong 💬 Chat → TeoRobot trả lời từ dữ liệu của web (bảng xếp hạng, kết quả, lịch đấu, Elo, danh hiệu, PES Ranking). Gemini chạy qua Cloudflare Worker của CLB: key nằm ở Worker (secret GEMINI_API_KEY), không nằm trên web; giới hạn lượt hỏi / ngày đặt ở Worker (MAX_PER_IP, MAX_PER_DAY). Cách cài: đầu file cloudflare/teorobot-worker.js.',
      'Type "@TeoRobot question" in the 💬 Chat → TeoRobot answers from the website data (tables, results, fixtures, Elo, trophies, PES Ranking). Gemini runs through the club\'s Cloudflare Worker: the key lives in the Worker (GEMINI_API_KEY secret), never on the website; daily limits are set in the Worker (MAX_PER_IP, MAX_PER_DAY). Setup: top of cloudflare/teorobot-worker.js.')) + '</div>' +
    '<div class="ar-grid ar-setbox' + (e ? ' ar-editing' : '') + '">' +
      '<label><input type="checkbox" data-teo-f="on" data-ar-key="teo|on"' + (v.on ? ' checked' : '') + dis + '> ' + arL('Bật TeoRobot', 'TeoRobot on') + '</label>' +
      '<label class="ar-wide"' + arTip('URL Cloudflare Worker, vd https://teorobot.<tên>.workers.dev', 'Cloudflare Worker URL, e.g. https://teorobot.<name>.workers.dev') + '>Worker URL ' +
        '<input type="url" spellcheck="false" class="ar-hook" data-teo-f="url" data-ar-key="teo|url"' + dis + ' placeholder="https://teorobot.….workers.dev" value="' + escapeHtml(v.url) + '"></label>' +
      '<span class="ar-setact">' + btns + '</span>' +
      '<label class="ar-wide ai-tone"' + arTip('Tính cách / giọng của TeoRobot (nhiều dòng, tối đa ' + TEO_PERSONA_MAX + ' ký tự). Luật chỉ trả lời theo dữ liệu luôn được ưu tiên.',
        'TeoRobot\'s personality / voice (multi-line, max ' + TEO_PERSONA_MAX + ' characters). The answer-from-data rules always win.') + '>' +
        '<span>' + arL('Tính cách', 'Persona') + '<br><small>' + String(v.persona || '').length + '/' + TEO_PERSONA_MAX + '</small></span>' +
        '<textarea rows="' + (e ? 6 : Math.min(6, Math.max(1, String(v.persona || '').split('\n').length))) + '" maxlength="' + TEO_PERSONA_MAX + '" data-teo-f="persona" data-ar-key="teo|persona"' + dis +
        ' placeholder="' + escapeHtml(arL('(mặc định) vui vẻ, hơi cà khịa, ngắn gọn', '(default) cheerful, a bit cheeky, short')) + '">' + escapeHtml(v.persona) + '</textarea></label>' +
    '</div>' +
    '<div class="ar-statusrow"><button type="button" class="ghost" data-teo-test' + (teoTesting || !v.url ? ' disabled' : '') +
      arTip('Hỏi thử TeoRobot 1 câu (tính 1 lượt)', 'Ask TeoRobot one question (counts as 1)') + '>🧪 Test TeoRobot</button>' +
      '<span class="ar-status">' + escapeHtml(teoTesting ? '⏳ …' : teoTestMsg) + '</span></div>';
}
function teoSaveSet(){
  var d = teoEdit;
  if(!d) return true;
  var c = teoCfg(), url = String(d.url || '').trim().replace(/\/+$/, ''), on = !!d.on;
  var persona = String(d.persona || '').replace(/\r/g, '').split('\n').map(function(l){ return l.replace(/[ \t]+/g, ' ').trim(); }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  if(url && !TEO_URL_RE.test(url)){ alert(arL('Worker URL không hợp lệ (vd https://teorobot.<tên>.workers.dev).', 'Invalid Worker URL (e.g. https://teorobot.<name>.workers.dev).')); return false; }
  if(on && !url){ alert(arL('Bật TeoRobot cần Worker URL.', 'TeoRobot needs a Worker URL.')); return false; }
  if(persona.length > TEO_PERSONA_MAX){ alert(arL('Tính cách tối đa ' + TEO_PERSONA_MAX + ' ký tự.', 'Persona: ' + TEO_PERSONA_MAX + ' characters max.')); return false; }
  var short = function(t){ t = String(t || '').replace(/\s+/g, ' '); return t ? (t.length > 80 ? t.slice(0, 80) + '… (' + t.length + ')' : t) : arL('(trống)', '(empty)'); };
  var onTxt = function(x){ return x ? arL('Bật', 'On') : arL('Tắt', 'Off'); }, ch = [];
  if(on !== c.on) ch.push(TEO_BOT_NAME + ': ' + onTxt(c.on) + '  →  ' + onTxt(on));
  if(url !== c.url) ch.push('Worker URL: ' + short(c.url) + '  →  ' + short(url));
  if(persona !== c.persona) ch.push(arL('Tính cách', 'Persona') + ': ' + short(c.persona) + '  →  ' + short(persona));
  if(!ch.length){ teoEdit = null; return true; }
  if(!confirm(arL('Lưu cài đặt TeoRobot?', 'Save the TeoRobot settings?') + '\n\n• ' + ch.join('\n• '))) return false;
  var st = state.autoRemind || (state.autoRemind = {});
  st.teo = { on: on, url: url, persona: persona };
  saveAll();
  teoEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function teoTest(){
  if(teoTesting) return;
  var c = teoEdit ? { url: String(teoEdit.url || '').trim().replace(/\/+$/, ''), persona: teoEdit.persona } : teoCfg(), t0 = Date.now();
  if(!TEO_URL_RE.test(c.url)){ teoTestMsg = '❌ Worker URL'; arRender(); return; }
  teoTesting = true;
  arRender();
  teoBotAsk(arL('Ai đang dẫn đầu Elo? Trả lời 1 câu.', 'Who leads the Elo table? One sentence.'), 'Admin', [], c)
    .then(function(r){ teoTestMsg = (teoEdit && !teoBotOn() ? '⚠️ ' + arL('Chưa lưu – tick Bật rồi bấm 💾 thì chat mới dùng được. ', 'Not saved – tick On and press 💾 to use it in the chat. ') : '') + '✅ ' + (r.model || '') + ' · ' + ((Date.now() - t0) / 1000).toFixed(1) + 's · ' + arL('dữ liệu ', 'data ') + Math.round(r.ctx / 1000) + 'k ' + arL('ký tự', 'chars') + ' (≈' + Math.round(r.ctx / 3500) + 'k token) · ' + r.answer.slice(0, 200); },
      function(e){ teoTestMsg = '❌ ' + teoBotErr(e); })
    .then(function(){ teoTesting = false; arRender(); });
}
function teoClick(e){
  var t = e.target, sb = t.closest('[data-teo-edit],[data-teo-cancel],[data-teo-save]');
  if(sb){
    if(sb.hasAttribute('data-teo-edit')){ var c = teoCfg(); teoEdit = { on: c.on, url: c.url, persona: c.persona }; }
    else if(sb.hasAttribute('data-teo-cancel')) teoEdit = null;
    else if(!teoSaveSet()) return true;
    arRender();
    return true;
  }
  if(t.closest('[data-teo-test]')){ teoTest(); return true; }
  return false;
}
function teoInput(e){
  var t = e.target, f = t.getAttribute('data-teo-f');
  if(!f) return false;
  if(teoEdit) teoEdit[f] = f === 'on' ? t.checked : t.value;
  var cn = f === 'persona' && t.parentNode && t.parentNode.querySelector('small');
  if(cn) cn.textContent = t.value.length + '/' + TEO_PERSONA_MAX;
  if(f === 'url'){ var tb = arDlg && arDlg.querySelector('[data-teo-test]'); if(tb) tb.disabled = teoTesting || !t.value.trim(); }
  return true;
}
