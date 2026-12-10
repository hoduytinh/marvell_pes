// 🤖 AI writer (Google Gemini) for 🗞️ PesNews Weekly and 📰 PesNews (⚙️ Setting tab, state.autoRemind.ai).
// The local code still picks the stories and their facts; the AI rewrites the Weekly stories (tabloid style, facts kept) and
// writes the Weekly columns "Nhận định" / "Góc hài hước" (briefs in the Weekly settings; free writing, not fact-checked).
// 📰 PesNews items are rewritten freely from the prompt of the 📰 PesNews tab (not fact-checked either, see aiNews).
// Every Weekly story is checked: names and numbers must come from the facts, the subject must stay, length and language
// must fit — else that story keeps its local text. No key / API error / nothing valid → everything stays 📝 Local.
// Key: web = this browser only (localStorage, never in the data file); bot = GEMINI_API_KEY secret
// (Node: global AI_KEY; headless Chrome page: AI_PROXY = local route that adds the key).
var AI_API = 'https://generativelanguage.googleapis.com/v1beta/models/';
var AI_MODEL = 'gemini-3.5-flash-lite';
// Retired model → replacement suggested by Google's 404 message (in memory, this page/run only).
var AI_MODEL_MOVED = {};
var AI_KEY_LS = 'pesGeminiKey';
var AI_KEY_RE = /^[A-Za-z0-9._-]{20,400}$/;
var AI_MODEL_RE = /^[A-Za-z0-9_.-]{3,60}$/;
var AI_TONE_MAX = 2000; // tone / style guide for the AI (multi-line)
var AI_VI_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
var aiEdit = null, aiKeyEdit = null, aiTestMsg = '', aiTesting = false;

function aiCfg(){
  var c = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).ai || {};
  return { wk: c.wk === 'ai' ? 'ai' : 'local', news: c.news === 'ai' ? 'ai' : 'local',
    model: AI_MODEL_RE.test(c.model || '') ? c.model : AI_MODEL, tone: String(c.tone || '').slice(0, AI_TONE_MAX) };
}
function aiProxy(){ return typeof AI_PROXY === 'string' ? AI_PROXY : ''; }
function aiKey(){
  if(typeof AI_KEY === 'string' && AI_KEY) return AI_KEY;
  try { return localStorage.getItem(AI_KEY_LS) || ''; } catch(e){ return ''; }
}
function aiReady(){ return !!(aiProxy() || aiKey()); }
// {by: 'ai', model, n, of, bad[]} | {by: 'local', why} → label.
function aiLabel(ai){
  if(!ai) return '';
  if(ai.by === 'ai') return '🤖 AI · ' + ai.model + (ai.bad && ai.bad.length ? ' (' + ai.n + '/' + ai.of + '; 📝 Local: ' + ai.bad.join(', ') + ')' : '');
  return '📝 Local' + (ai.why ? ' (' + ai.why + ')' : '');
}

// HTTP 503 "high demand" (temporary) → wait and retry (ms per retry).
var AI_BUSY_WAIT = [3000, 8000];
// One Gemini call → Promise of the reply text.
function aiGen(sys, user, model, moved, busy){
  model = model || aiCfg().model;
  if(AI_MODEL_MOVED[model]) model = AI_MODEL_MOVED[model];
  var px = aiProxy(), key = aiKey();
  if(!px && !key) return Promise.reject(new Error(arL('chưa có Gemini API key', 'no Gemini API key')));
  var req = { systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts: [{ text: user }] }],
    generationConfig: { temperature: 1, responseMimeType: 'application/json' } };
  var h = { 'Content-Type': 'application/json' };
  if(!px) h['x-goog-api-key'] = key;
  var tm = null;
  var p = fetch(px || AI_API + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: h, body: JSON.stringify(px ? { model: model, req: req } : req) })
    .then(function(r){
      return r.text().then(function(t){
        var j = null;
        try { j = JSON.parse(t); } catch(e){}
        if(!r.ok) throw new Error('HTTP ' + r.status + (j && j.error && j.error.message ? ': ' + String(j.error.message).slice(0, 200) : ''));
        var c = j && j.candidates && j.candidates[0], parts = (c && c.content && c.content.parts) || [];
        var out = parts.filter(function(x){ return x && !x.thought && typeof x.text === 'string'; }).map(function(x){ return x.text; }).join('');
        if(!out) throw new Error(arL('AI không trả lời', 'empty AI reply') + (c && c.finishReason ? ' (' + c.finishReason + ')'
          : j && j.promptFeedback && j.promptFeedback.blockReason ? ' (' + j.promptFeedback.blockReason + ')' : ''));
        return out;
      });
    });
  return Promise.race([p, new Promise(function(_, rej){ tm = setTimeout(function(){ rej(new Error('timeout')); }, 90000); })])
    .then(function(v){ clearTimeout(tm); return v; }, function(e){
      clearTimeout(tm);
      // "model X is no longer available ... use models/Y" → retry once with Y.
      var nx = !moved && /HTTP 404/.test(e && e.message) && /\buse (?:models\/)?(gemini-[A-Za-z0-9_.-]+)/i.exec(e.message);
      var to = nx && nx[1].replace(/\.+$/, '');
      if(to && to !== model && AI_MODEL_RE.test(to)){ AI_MODEL_MOVED[model] = to; return aiGen(sys, user, to, true, busy); }
      var b = busy || 0;
      if(/HTTP 503/.test(e && e.message) && b < AI_BUSY_WAIT.length)
        return new Promise(function(ok){ setTimeout(ok, AI_BUSY_WAIT[b]); }).then(function(){ return aiGen(sys, user, model, moved, b + 1); });
      throw e;
    });
}
// Model really used (after a 404 switch).
function aiModelOf(m){ return AI_MODEL_MOVED[m] || m; }
function aiJson(t){
  t = String(t || '').replace(/^\s*```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '');
  try { return JSON.parse(t); } catch(e){}
  var a = t.indexOf('{'), b = t.lastIndexOf('}');
  try { return a >= 0 && b > a ? JSON.parse(t.slice(a, b + 1)) : null; } catch(e){ return null; }
}

// ---------- Fact checks ----------
function aiNums(t){ return (String(t).match(/\d+(?:[.,]\d+)?/g) || []).map(function(n){ return String(parseFloat(n.replace(',', '.'))); }); }
// Every player / team name of the system (longest first).
function aiNames(){
  var seen = {}, out = [];
  var add = function(n){ n = String(n == null ? '' : n).replace(/\*/g, '').trim(); if(n.length >= 2 && !seen[n]){ seen[n] = 1; out.push(n); } };
  var ss = (typeof state !== 'undefined' && state && state.seasons) || {};
  Object.keys(ss).forEach(function(id){
    (ss[id] && ss[id].teams || []).forEach(function(n){ add(n); if(typeof careerName === 'function') try { add(careerName(n)); } catch(e){} });
  });
  return out.sort(function(a, b){ return b.length - a.length; });
}
var aiReC = {};
function aiHas(t, n){
  var re = aiReC[n] || (aiReC[n] = new RegExp('(^|[^\\p{L}\\p{N}])' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\\p{L}\\p{N}])', 'u'));
  return re.test(String(t));
}
// Common football words that look like a name ("Phong độ" = form) are not names.
function aiNw(t){ return String(t).replace(/(^|[^\p{L}])phong độ(?=$|[^\p{L}])/giu, '$1~'); }
// AI text → plain Slack-safe text (*bold* kept when balanced; no other markdown / emoji / links).
function aiClean(t){
  t = String(t == null ? '' : t).replace(/\*\*/g, '*').replace(/[<>`#~\[\]]/g, '').replace(/(^|\s)_+|_+(?=\s|$)/g, '$1')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').replace(/\s+/g, ' ').trim();
  if((t.match(/\*/g) || []).length % 2) t = t.replace(/\*/g, '');
  return t;
}
// st = local story {title, body, max, need[] (names that must stay)}, a = AI story → {ok, title, body} | {why}.
function aiCheck(st, a, facts, names, en){
  if(!a || typeof a !== 'object') return { why: arL('thiếu', 'missing') };
  var title = st.title ? aiClean(a.title).replace(/\*/g, '') : '';
  // st.para: paragraphs (one per line) are kept.
  var body = st.para ? String(Array.isArray(a.body) ? a.body.join('\n') : a.body == null ? '' : a.body).split(/\n+/).map(aiClean).filter(Boolean).join('\n') : aiClean(a.body);
  if(st.title && (title.length < 8 || title.length > 110)) return { why: arL('tiêu đề', 'title') };
  if(body.length < 15 || body.length > st.max + 40) return { why: arL('độ dài', 'length') };
  var txt = title + ' ' + body, src = st.title + ' ' + st.body + ' ' + facts, ok = {};
  aiNums(src).forEach(function(n){ ok[n] = 1; });
  var bn = aiNums(txt).filter(function(n){ return !ok[n]; })[0];
  if(bn != null) return { why: arL('số ', 'number ') + bn };
  txt = aiNw(txt); src = aiNw(src);
  var bad = names.filter(function(n){ return aiHas(txt, n) && !aiHas(src, n); })[0];
  if(bad) return { why: arL('tên ', 'name ') + bad };
  var lost = st.need.filter(function(n){ return !aiHas(txt, n); })[0];
  if(lost) return { why: arL('mất tên ', 'lost name ') + lost };
  var plain = names.reduce(function(t, n){ return t.split(n).join(' '); }, txt);
  if(en ? AI_VI_RE.test(plain) : !AI_VI_RE.test(plain)) return { why: arL('ngôn ngữ', 'language') };
  return { ok: true, title: title, body: body };
}

// Rewrites list = [{k, section, title, body}] → Promise {res: [{title, body} | null], ai}. Never rejects.
// kind 'wk' | 'news'; ctx = extra facts (object); recent = previous titles; club = aiClubCtx text (names / numbers in it are valid too).
function aiRewrite(kind, list, ctx, en, recent, club){
  var c = aiCfg(), names = aiNames(), facts = JSON.stringify(ctx || {}) + ' ' + (club || '');
  var local = function(why){ return { res: list.map(function(){ return null; }), ai: { by: 'local', why: why } }; };
  if(!aiReady()) return Promise.resolve(local(arL('chưa có Gemini API key', 'no Gemini API key')));
  var L = list.map(function(s){
    var title = String(s.title || ''), body = String(s.body || '');
    return { k: s.k, section: s.section || '', title: title, body: body, max: kind === 'news' ? Math.max(220, Math.round(body.length * 1.8)) : Math.max(340, Math.round(body.length * 2.5)),
      need: names.filter(function(n){ return aiHas(aiNw(title || body), n); }) };
  });
  var sys = (kind === 'wk'
      ? 'You are the star writer of "PesNews Weekly", the weekly tabloid of an office eFootball (PES) club. Every "team" is a club member (a person) playing the others in seasons (league, cup, ...). Each input story is a dry draft made by a template: turn it into a real sports-paper story.'
      : 'You write "PesNews", short news / gossip one-liners posted in the Slack thread of an office eFootball (PES) club. Every "team" is a club member (a person). Rewrite each item so it reads fresh and lively, not like a template.') + '\n' +
    'Strict rules:\n' +
    '- Write in ' + (en ? 'English' : 'Vietnamese (natural, with full diacritics)') + '.\n' +
    (kind === 'wk'
      ? '- Keep each story\'s subject (its main names) and keep every fact true, but do NOT keep the draft\'s sentences: rebuild the headline and the body freely, with vivid verbs, images and playful exaggeration of the drama (never of the numbers). Use any fact from "context" or CLUB DATA (standings position, points, record, goals, Elo, streaks, head-to-head, titles, next match) to enrich it.\n' +
        '- Do not list statistics like a report ("1 match, record 1W 0D 0L, ..."): tell what happened and why it matters, weaving 1-3 numbers in naturally.\n'
      : '- Keep each story\'s core: the same subject and the same facts as its "body". You may add details ONLY from "context".\n') +
    '- Never invent scores, numbers, names, dates, quotes, injuries, transfers or events.\n' +
    '- Every name and every number you write must appear in that story, in "context" or in CLUB DATA, written exactly the same way (copy digits as given, e.g. 1512 not 1.512). A FINISHED season in CLUB DATA is over (past tense).\n' +
    (kind === 'wk' ? '- "title": a punchy tabloid headline, plain text, max 90 characters, no asterisks, with the main name of the story.\n' : '- "title": always "".\n') +
    '- "body": ' + (kind === 'wk' ? '2-3 sentences' : '1-2 sentences') + ', at most "max" characters; wrap 1-3 key names or numbers in *single asterisks* (bold). No other markdown, no emoji, no hashtags, no links, no @mentions.\n' +
    '- Vary the angle, the opening and the wording between stories' + (recent && recent.length ? ', and do not reuse the patterns of the previous titles' : '') + '.\n' +
    (kind === 'wk' ? aiStyleEx(en) : '') +
    'Return JSON only: {"stories":[{"k":"<same k>","title":"...","body":"..."}]}, one item per input story, same order.\n\n' +
    'Style guide from the editor (follow it for voice, tone and wording; if it conflicts with the strict rules above, the strict rules win):\n' + aiTone(c);
  var user = (club ? 'CLUB DATA:\n' + club + '\n\nTASK:\n' : '') + JSON.stringify({ context: ctx || {}, previousTitles: recent || [],
    stories: L.map(function(s){ return { k: s.k, section: s.section, title: s.title, body: s.body, max: s.max }; }) });
  return aiGen(sys, user, c.model).then(function(t){
    var j = aiJson(t), arr = j && (Array.isArray(j) ? j : j.stories);
    if(!Array.isArray(arr)) throw new Error(arL('AI trả sai định dạng', 'bad AI format'));
    var bad = [], n = 0;
    var res = L.map(function(s, i){
      var a = arr.filter(function(x){ return x && String(x.k) === String(s.k); })[0] || arr[i];
      var r = aiCheck(s, a, facts, names, en);
      if(r.ok){ n++; return { title: r.title, body: r.body }; }
      bad.push((s.section || s.k) + ' – ' + r.why);
      return null;
    });
    if(!n) return local(arL('AI sai dữ liệu: ', 'AI failed the checks: ') + bad.join('; '));
    return { res: res, ai: { by: 'ai', model: aiModelOf(c.model), n: n, of: L.length, bad: bad } };
  }).catch(function(e){ return local(String(e && e.message || e)); });
}

function aiTone(c){ return c.tone || 'Witty, playful banter like a tabloid sports paper; friendly, never insulting.'; }
// Dull draft → lively story (only valid because the facts support every part of it).
function aiStyleEx(en){
  return en
    ? 'Example (when context shows Tu is now 4th and won his only match 2-0, Elo +6) — dull draft: "Tu flies high with +6 Elo. 1 match, record 1W 0D 0L." → good: title "Tu strapped on a rocket and shot into the top 4", body "One single outing was all it took: Tu pocketed *3 points* and a 2-0 clean sheet. His opponent had not even warmed up when Tu walked off with *+6 Elo*."\n'
    : 'Ví dụ (khi context cho thấy Tú đang đứng thứ 4, thắng trận duy nhất 2-0, Elo +6) — bản nháp khô khan: "Tú bay cao với +6 Elo. 1 trận, thành tích 1T 0H 0B." → bản tốt: title "Tú \'cắm tên lửa\', bay thẳng lên top 4", body "Chỉ cần đúng một trận ra sân, Tú đã bỏ túi *3 điểm* trọn vẹn cùng 2 bàn thắng trắng lưới. Đối thủ còn chưa kịp nóng máy thì Tú đã ôm *+6 Elo* đi về."\n';
}
// 🗞️ Weekly facts for the AI: tables (with W-D-L, moves), per-player numbers of the period, results with Elo, next rounds.
function aiWkCtx(X){
  var en = X.en, pts = en ? ' pts' : ' điểm', sg = function(d){ d = Math.round(+d || 0); return (d > 0 ? '+' : '') + d; };
  var P = {}, pl = function(n, gf, ga, d, ko){
    var p = P[n] || (P[n] = { n: n, m: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0, pts: 0, elo: 0 });
    p.m++; p.GF += gf; p.GA += ga; p.elo += +d || 0;
    if(gf > ga){ p.W++; if(!ko) p.pts += 3; } else if(gf < ga) p.L++; else { p.D++; if(!ko) p.pts++; }
  };
  X.M.forEach(function(x){ pl(x.hn, x.hg, x.ag, x.dh, x.ko); pl(x.an, x.ag, x.hg, x.da, x.ko); });
  return { edition: X.no, period: X.period, matches: X.n, goals: X.g, draws: X.dr,
    leaders: X.leaders.map(function(l){ return l.sn + ': ' + l.n + ' (' + awPlain(l.v) + ')'; }),
    seasons: X.seasons.map(function(se){
      var o = { season: se.name, played: se.played + '/' + se.total + (en ? ' matches' : ' trận') };
      if(se.champ) o.champion = se.champ;
      if(se.T) o.table = se.T.slice(0, 12).map(function(r, i){
        var mv = (se.mvs || []).filter(function(m){ return m.i === r.idx; })[0];
        return (i + 1) + '. ' + awNm(se.s, r.idx) + ': ' + r.Pts + pts + ', ' + r.P + (en ? ' played' : ' trận') + ', W-D-L ' + r.W + '-' + r.D + '-' + r.L + ', GD ' + sg(r.GD) +
          (mv ? (en ? ', was ' : ', trước đó hạng ') + (mv.from + 1) : '');
      });
      if(se.groups) o.groups = se.groups.map(function(g){ return g.g + ': ' + g.top.map(function(r){ return r.n + ' ' + r.Pts + pts; }).join(', '); });
      var od = se.odds2 || se.odds;
      if(od) o.titleOdds = od.map(function(x){ return x.n + ' ' + snPct(x.p); });
      if(se.next) o.nextRound = (en ? 'round ' : 'vòng ') + se.next.round + ': ' + se.next.all.map(function(m){ return awNm(se.s, m.home) + ' vs ' + awNm(se.s, m.away); }).join(', ');
      return o;
    }),
    players: Object.keys(P).map(function(k){ return P[k]; }).sort(function(a, b){ return b.m - a.m; }).slice(0, 30).map(function(p){
      return p.n + ': ' + p.m + (en ? ' matches' : ' trận') + ', W-D-L ' + p.W + '-' + p.D + '-' + p.L + ', ' + (en ? 'goals ' : 'bàn ') + p.GF + '-' + p.GA + ', ' + p.pts + pts + ', Elo ' + sg(p.elo);
    }),
    results: X.M.slice(0, 40).map(function(x){ return x.se.name + ': ' + x.hn + ' ' + x.hg + '-' + x.ag + ' ' + x.an + ' (Elo ' + x.hn + ' ' + sg(x.dh) + ', ' + x.an + ' ' + sg(x.da) + ')'; }) };
}
// Column a (object with title / body, or plain text) → {ok, title, body} | {why}. Free writing: no fact checks;
// only cleaned and, past the layout cap, cut at a sentence end.
function aiColText(a, max, defTitle){
  var pick = function(o, ks){ for(var i = 0; i < ks.length; i++){ var v = o[ks[i]]; if(v != null && v !== '') return v; } return ''; };
  if(typeof a === 'string' || Array.isArray(a)) a = { body: a };
  if(!a || typeof a !== 'object') return { why: arL('thiếu', 'missing') };
  var title = aiClean(pick(a, ['title', 'headline', 'tieu_de', 'tieuDe'])).replace(/\*/g, '');
  if(title.length < 4) title = defTitle;
  if(title.length > 110) title = title.slice(0, 107).replace(/\s+\S*$/, '') + '…';
  var b = pick(a, ['body', 'content', 'text', 'paragraphs', 'noi_dung', 'noiDung']);
  var paras = String(Array.isArray(b) ? b.join('\n') : b).split(/\n+/);
  var len = 0, full = false, out = [];
  paras.forEach(function(p){
    if(/^\s*#/.test(p)) return; // markdown heading: the column has its own title
    var keep = [];
    aiClean(p).split(/(?<=[.!?…]["'”’»)]?)\s+/).forEach(function(s){
      if(!s || full) return;
      if((s.match(/\*/g) || []).length % 2) s = s.replace(/\*/g, '');
      if(len + s.length + 1 > max){
        full = true;
        if(!len) keep.push(s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…');
        return;
      }
      keep.push(s); len += s.length + 1;
    });
    if(keep.length) out.push(keep.join(' '));
  });
  var body = out.join('\n');
  if(body.length < 15) return { why: arL('AI không viết nội dung', 'no text from the AI') };
  return { ok: true, title: title, body: body };
}
// 🗞️ Weekly AI columns (default parts 'over' / 'fun', briefs from the Weekly settings) → Promise {cols, n, of, bad[], why}. Never rejects.
// len = length asked when the brief gives none; max = layout cap (longer text is cut at a sentence end).
var AI_COL_LEN = { over: 1000, fun: 500 }, AI_COL_MAX = { over: 1600, fun: 900 };
function aiCols(X, ctx, recent, club){
  var B = X.cfg.base, ks = ['over', 'fun'].filter(function(k){ return B.indexOf(k) >= 0; }), c = aiCfg(), en = X.en;
  if(!ks.length) return Promise.resolve({ cols: {}, n: 0, of: 0, bad: [] });
  if(!aiReady()) return Promise.resolve({ cols: {}, n: 0, of: ks.length, bad: [], why: arL('chưa có Gemini API key', 'no Gemini API key') });
  var brief = { over: X.cfg.pOver || AW_P_OVER, fun: X.cfg.pFun || AW_P_FUN };
  var label = { over: 'Overview / analysis of all competitions', fun: 'Fun corner (humour, entertainment)' };
  var sys = 'You are a columnist of "PesNews Weekly", the weekly tabloid of an office eFootball (PES) club. Every "team" is a club member (a person) playing the others in seasons (league, cup, ...). Write the requested column(s) of this edition, following each column\'s "brief" from the editor; "context" holds this edition\'s data ("highlights" are its stories).\n' +
    'Rules:\n' +
    '- Write in ' + (en ? 'English' : 'Vietnamese (natural, with full diacritics)') + '.\n' +
    '- These are opinion / humour columns: comments, predictions, jokes, nicknames and playful exaggeration are welcome. Only real results, scores and standings you quote should match "context" or CLUB DATA (all seasons, Elo, trophies, head-to-head: use it for history and rivalries). A FINISHED season is over (past tense).\n' +
    '- Length: follow the brief; if it gives none, about "length" characters for the body.\n' +
    '- Each column: "title" = a catchy headline, plain text, max 90 characters; "body" = plain text, paragraphs separated by a single \\n; you may wrap a few key names in *single asterisks* (bold). No other markdown (no headings, no lists), no emoji, no links, no @mentions.\n' +
    '- Friendly banter only: never insult anyone.\n' +
    (recent && recent.length ? '- Do not reuse the patterns of the previous titles.\n' : '') +
    'Return JSON only: {' + ks.map(function(k){ return '"' + k + '":{"title":"...","body":"..."}'; }).join(',') + '}\n\n' +
    'Style guide from the editor (voice, tone and wording):\n' + aiTone(c);
  var user = (club ? 'CLUB DATA:\n' + club + '\n\nTASK:\n' : '') + JSON.stringify({ context: ctx, previousTitles: recent || [],
    columns: ks.map(function(k){ return { k: k, column: label[k], brief: brief[k], length: AI_COL_LEN[k] }; }) });
  var nm = function(k){ return k === 'over' ? arL('Nhận định', 'Overview') : arL('Góc hài hước', 'Fun corner'); };
  var parse = function(t){
    var j = aiJson(t);
    if(!j || typeof j !== 'object') throw new Error(arL('AI trả sai định dạng', 'bad AI format'));
    var L = Array.isArray(j) ? j : Array.isArray(j.columns) ? j.columns : null, O = j.columns && !L ? j.columns : j;
    var cols = {}, bad = [];
    ks.forEach(function(k, i){
      var a = L ? (L.filter(function(x){ return x && x.k === k; })[0] || (L.length === ks.length ? L[i] : null))
        : O[k] || (ks.length === 1 && (O.body || O.content || O.text) ? O : null);
      var r = aiColText(a, AI_COL_MAX[k], k === 'over' ? (en ? 'The week at a glance' : 'Toàn cảnh tuần qua') : (en ? 'Off the pitch' : 'Chuyện bên lề'));
      if(r.ok) cols[k] = { title: r.title, body: r.body };
      else bad.push(nm(k) + arL(' (ẩn) – ', ' (hidden) – ') + r.why);
    });
    if(!Object.keys(cols).length) throw new Error(bad.join('; '));
    return { cols: cols, n: Object.keys(cols).length, of: ks.length, bad: bad };
  };
  var call = function(){ return aiGen(sys, user, c.model).then(parse); };
  // One retry when the reply is unusable (error / bad format / empty).
  return call().catch(function(){ return call(); })
    .catch(function(e){ return { cols: {}, n: 0, of: ks.length, bad: [ks.map(nm).join(', ') + arL(' (ẩn) – ', ' (hidden) – ') + String(e && e.message || e)] }; });
}
// 🗞️ Weekly: rewrites the lead + side stories of X (awData) and writes the AI columns → X.ai, X.cols; X.title / lines / rec follow.
function aiWeekly(X){
  if(aiCfg().wk !== 'ai'){ X.ai = { by: 'local' }; X.rec.ai = 'local'; return Promise.resolve(X); }
  var list = [X.lead].concat(X.side), en = X.en, ctx = aiWkCtx(X);
  var stories = list.map(function(s){ return { k: s.k, section: s.kick, title: awPlain(s.title), body: awPlain(s.body) }; });
  var recent = awLog().slice(-3).map(function(r){ return r.title; }).filter(Boolean);
  var cctx = Object.assign({ highlights: stories.map(function(s){ return s.title + '. ' + s.body.replace(/\*/g, ''); }) }, ctx), club = aiClubCtx();
  return Promise.all([aiRewrite('wk', stories, ctx, en, recent, club), aiCols(X, cctx, recent, club)]).then(function(r){
    var o = r[0], cl = r[1], a = o.ai;
    list.forEach(function(s, i){ var x = o.res[i]; if(x){ s.title = x.title; s.body = x.body; } });
    X.cols = cl.cols;
    X.colBad = cl.why ? [cl.why] : cl.bad;
    if(cl.of && !cl.why){
      var n = (a.by === 'ai' ? a.n : 0) + cl.n, bad = (a.by === 'ai' ? a.bad : [arL('Bài', 'Stories') + ' – ' + a.why]).concat(cl.bad);
      a = n ? { by: 'ai', model: aiModelOf(aiCfg().model), n: n, of: list.length + cl.of, bad: bad } : { by: 'local', why: bad.join('; ') };
    }
    X.ai = a;
    X.title = awPlain(X.lead.title);
    X.lines = awLines(X);
    X.rec.title = X.title;
    X.rec.ai = a.by === 'ai' ? a.model : 'local';
    return X;
  });
}

// 📰 PesNews prompt of the editor (state.autoRemind.news.prompt, 📰 PesNews tab; empty = AI_NEWS_P). AI_NEWS_MAX = cap per item.
var AI_NEWS_P_MAX = 2000, AI_NEWS_MAX = 600;
var AI_NEWS_P = 'Viết lại mỗi tin thành 1-2 câu tin vắn / tin đồn kiểu báo lá cải: tươi mới, hài hước, cà khịa nhẹ; được bình luận, dự đoán, đặt biệt danh, phóng đại cho vui. Thân thiện, không xúc phạm.';
function aiNewsPrompt(){
  var c = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).news || {};
  return String(c.prompt || '').slice(0, AI_NEWS_P_MAX);
}
// ---------- Club data (the same for every AI call: 📰 PesNews, 🗞️ Weekly, 🤖 TeoRobot) ----------
// Plain text: today, members, all-time Elo, PES Ranking, every season (status, table / groups, results with dates, fixtures).
// At most AI_CTX_MAX characters (~35-40k tokens): far inside Gemini's context and inside the free 250K tokens / minute even with
// a few calls in the same minute (the 15 calls / minute limit comes first). Too long → results of the oldest seasons go first.
var AI_CTX_MAX = 120000;
function aiN(v){ return Math.round(v); }
// Season ids, newest first (header order); focus = season id put first (its results are the last to be left out).
function aiSeasonIds(focus){
  var ss = (typeof state !== 'undefined' && state && state.seasons) || {}, seen = {}, ids = [];
  (focus ? [focus] : []).concat((state.seasonOrder && state.seasonOrder.length) ? state.seasonOrder : Object.keys(ss)).concat(Object.keys(ss)).forEach(function(id){
    if(ss[id] && !seen[id] && ss[id].mode !== 'legend' && ss[id].mode !== 'ranking'){ seen[id] = 1; ids.push(id); }
  });
  return ids;
}
function aiRow(r, i, s){
  return (i + 1) + '. ' + awNm(s, r.idx) + ': ' + r.Pts + 'pts P' + r.P + ' W' + r.W + ' D' + r.D + ' L' + r.L + ' GF' + r.GF + ' GA' + r.GA;
}
// Status of a season: {st: 'FINISHED' | 'ONGOING' | 'NOT STARTED', fin, all (matches), played}.
function aiSeasonStatus(s){
  var fin = null, all = [];
  try { fin = careerSeasonFinishes(s); } catch(e){ fin = null; }
  try { all = collectSeasonMatches(s).filter(function(m){ return m.rest == null; }); } catch(e){}
  var played = all.filter(function(m){ return m.res; });
  return { st: fin || s.locked || s.forceEnded ? 'FINISHED' : played.length ? 'ONGOING' : 'NOT STARTED', fin: fin, all: all, played: played };
}
// One season → {core: header + table, res: results / upcoming fixtures}.
function aiSeasonText(s){
  var mode = s.mode || 'league', S = aiSeasonStatus(s), fin = S.fin, all = S.all, played = S.played, L = [], R = [];
  var dbl = typeof seasonIsDoubles === 'function' && seasonIsDoubles(s), info = [mode];
  if(typeof seasonKind === 'function' && seasonKind(s) === 'playoff') info.push('playoff (not official)');
  if(dbl) info.push('doubles');
  if(s.statsOff) info.push('not counted in all-time stats');
  var med = S.st;
  if(fin){
    var by = { gold: [], silver: [], bronze: [] };
    Object.keys(fin).forEach(function(i){ if(fin[i].medal && by[fin[i].medal]) by[fin[i].medal].push(awNm(s, +i)); });
    med += (by.gold.length ? ' · champion: ' + by.gold.join(', ') : '') + (by.silver.length ? ' · runner-up: ' + by.silver.join(', ') : '') +
      (by.bronze.length ? ' · 3rd: ' + by.bronze.join(', ') : '');
  }
  L.push('=== SEASON "' + (s.name || '?') + '" (' + info.join(', ') + ') · ' + med + ' · played ' + played.length + '/' + all.length + ' matches');
  if(dbl && typeof seasonPair === 'function') L.push('Pairs: ' + (s.teams || []).map(function(t, i){
    var p = seasonPair(s, i); return awNm(s, i) + (p && p.length ? ' = ' + p.join(' + ') : '');
  }).join('; '));
  else L.push('Players: ' + (s.teams || []).map(function(_, i){ return awNm(s, i); }).filter(function(n){ return !/^bye$/i.test(n); }).join(', '));
  var tb = awTable(s), gr = awGroups(s);
  if(tb) L.push('Table (win 3, draw 1):\n' + tb.map(function(r, i){ return aiRow(r, i, s); }).join('\n'));
  if(gr) gr.forEach(function(g){ L.push('Group ' + g.g + ':\n' + g.rows.map(function(r, i){ return aiRow(r, i, s); }).join('\n')); });
  if(played.length){
    R.push('Results (stage: home score away' + (played.some(function(m){ return m.ko; }) ? '; knock-out = series score in games won' : '') + '; -1 = not played/forfeit):');
    played.forEach(function(m){
      var at = fin ? 0 : awAt(s, m);
      R.push(m.stage + ': ' + awNm(s, m.home) + ' ' + m.res.hg + '-' + m.res.ag + ' ' + awNm(s, m.away) + (at ? ' [' + new Date(at + 7 * 3600e3).toISOString().slice(0, 10) + ']' : ''));
    });
  }
  if(S.st !== 'FINISHED'){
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
// The whole club as plain text (newest season first, focus season first), at most max characters (default AI_CTX_MAX).
function aiClubCtx(max, focus){
  max = max || AI_CTX_MAX;
  var head = [], now = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  head.push('Today (Vietnam): ' + now + ' · website: ' + (typeof AP_WEB === 'string' ? AP_WEB : ''));
  head.push('Season status: FINISHED = over (past), ONGOING = being played now, NOT STARTED = upcoming.');
  head.push('Club members: ' + (state.teamMasterList || []).join(', '));
  try {
    var cd = careerData(state), tro = cd.trophies;
    head.push('ALL-TIME ELO (singles; rank. name: Elo, peak, P W-D-L, goals GF-GA, trophy points, gold/silver/bronze medals):\n' +
      careerEloTable(cd, false).map(function(t, i){
        var tr = tro[t.name.toLowerCase()], mc = medalCount(tr ? tr.list : []);
        return (i + 1) + '. ' + t.name + ': ' + aiN(t.elo) + ', peak ' + aiN(t.peak) + ', P' + t.P + ' ' + t.W + '-' + t.D + '-' + t.L +
          ', ' + t.GF + '-' + t.GA + ', ' + (tr ? tr.pts : 0) + 'pts, ' + mc.gold + '/' + mc.silver + '/' + mc.bronze;
      }).join('\n'));
  } catch(e){}
  try {
    var d = prData(state);
    if(d.latest) head.push('PES RANKING ' + d.latest + ' (points from finished official seasons; total = this year + half of last year):\n' +
      pesRankTable(d.latest).map(function(r, i){ return (i + 1) + '. ' + r.name + ': ' + r.total; }).join('\n'));
  } catch(e){}
  var blocks = aiSeasonIds(focus).map(function(id){
    try { return aiSeasonText(state.seasons[id]); } catch(e){ return { core: '=== SEASON "' + (state.seasons[id].name || id) + '"', res: '' }; }
  });
  var text = head.join('\n\n'), size = text.length;
  blocks.forEach(function(b){ size += b.core.length + 2; });
  var keep = blocks.map(function(b){
    if(!b.res || size + b.res.length + 1 > max) return b.res ? '(results left out: too long)' : '';
    size += b.res.length + 1;
    return b.res;
  });
  blocks.forEach(function(b, i){ text += '\n\n' + b.core + (keep[i] ? '\n' + keep[i] : ''); });
  return text.slice(0, max);
}
// 📰 PesNews: items of apNewsItems (text = Slack mrkdwn) → Promise {items (same tag / h), ai}. Never rejects.
// Free writing from the prompt (like the Weekly columns): no name / number checks; an item the AI skips keeps its local text.
function aiNews(s, items, en){
  if(aiCfg().news !== 'ai' || !items.length) return Promise.resolve({ items: items, ai: { by: 'local' } });
  if(!aiReady()) return Promise.resolve({ items: items, ai: { by: 'local', why: arL('chưa có Gemini API key', 'no Gemini API key') } });
  var c = aiCfg(), un = function(t){ return String(t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); };
  var tags = typeof SN_TAGS !== 'undefined' ? SN_TAGS : {};
  var list = items.map(function(it, i){ return { k: 'n' + i, section: tags[it.tag] || it.tag || '', text: un(it.text) }; });
  var sys = 'You write "PesNews", short news / gossip items posted in the Slack thread of an office eFootball (PES) club. Every "team" is a club member (a person) playing the others in seasons (league, cup, ...). Each input item is a dry draft made by a template ("section" = its kind of news): rewrite every item following the editor\'s "brief".\n' +
    'Rules:\n' +
    '- Write in ' + (en ? 'English' : 'Vietnamese (natural, with full diacritics)') + '.\n' +
    '- Free writing: comments, predictions, jokes, nicknames, rumours and playful exaggeration are welcome; keep each item about the same people as its draft. Only real results and scores you quote should match the draft.\n' +
    '- CLUB DATA (all seasons, tables, results, Elo, trophies) is background: use it to understand and enrich the items (standings, form, rivalries, history), but keep each item about its draft.\n' +
    '- Timing: "today" is the date of posting; "season" is the season these news are posted in. Check every season\'s status in CLUB DATA: a FINISHED season is over – talk about it in the past tense, never as upcoming, about to start or still running. Only a NOT STARTED season is upcoming.\n' +
    '- Length: follow the brief; if it gives none, 1-2 sentences per item (max ' + AI_NEWS_MAX + ' characters).\n' +
    '- Each item: "body" = one paragraph of plain text; you may wrap 1-3 key names in *single asterisks* (bold). No other markdown, no emoji, no hashtags, no links, no @mentions.\n' +
    '- Friendly banter only: never insult anyone.\n' +
    '- Vary the angle, the opening and the wording between items.\n' +
    'Return JSON only: {"items":[{"k":"<same k>","body":"..."}]}, one per input item, same order.\n\n' +
    'Style guide from the editor (voice, tone and wording):\n' + aiTone(c);
  var sid = null;
  try { sid = s ? careerSeasonIdOf(s) : null; } catch(e){}
  var user = 'CLUB DATA:\n' + aiClubCtx(AI_CTX_MAX, sid) + '\n\nTASK:\n' +
    JSON.stringify({ today: arToday(), season: { name: String(s && s.name || ''), status: s ? aiSeasonStatus(s).st : '' }, brief: aiNewsPrompt() || AI_NEWS_P, items: list });
  var parse = function(t){
    var j = aiJson(t), arr = j && (Array.isArray(j) ? j : j.items || j.news || j.stories);
    if(!Array.isArray(arr)) throw new Error(arL('AI trả sai định dạng', 'bad AI format'));
    var bad = [], n = 0;
    var out = items.map(function(it, i){
      var a = arr.filter(function(x){ return x && String(x.k) === list[i].k; })[0] || (arr.length === items.length ? arr[i] : null);
      var r = aiColText(a, AI_NEWS_MAX, '');
      if(!r.ok){ bad.push((list[i].section || list[i].k) + ' – ' + r.why); return it; }
      n++;
      return Object.assign({}, it, { text: arSlackEsc(r.body.replace(/\n+/g, ' ')) });
    });
    if(!n) throw new Error(bad.join('; '));
    return { items: out, ai: { by: 'ai', model: aiModelOf(c.model), n: n, of: items.length, bad: bad } };
  };
  var call = function(){ return aiGen(sys, user, c.model).then(parse); };
  // One retry when the reply is unusable (error / bad format / empty).
  return call().catch(function(){ return call(); })
    .catch(function(e){ return { items: items, ai: { by: 'local', why: String(e && e.message || e) } }; });
}

// ---------- ⚙️ Setting tab ----------
function aiReset(){ aiEdit = null; aiKeyEdit = null; aiTestMsg = ''; if(typeof teoReset === 'function') teoReset(); }
function aiSetHtml(){
  var c = aiCfg(), e = aiEdit, v = e || c, dis = e ? '' : ' disabled', k = aiKey(), ked = aiKeyEdit != null;
  var sel = function(f){
    return '<select data-ai-f="' + f + '" data-ar-key="ai|' + f + '" data-no-search' + dis + '><option value="local"' + (v[f] !== 'ai' ? ' selected' : '') + '>📝 Local</option>' +
      '<option value="ai"' + (v[f] === 'ai' ? ' selected' : '') + '>🤖 AI</option></select>';
  };
  var btns = e
    ? '<button type="button" class="primary" data-ai-save' + arTip('Lưu', 'Save') + '>💾</button><button type="button" class="ghost" data-ai-cancel' + arTip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
    : '<button type="button" class="ghost" data-ai-edit' + arTip('Sửa', 'Edit') + '>✏️</button>';
  return '<h3 class="aw-h">🤖 ' + arL('AI viết bài (Google Gemini)', 'AI writer (Google Gemini)') + '</h3>' +
    '<div class="ar-help">' + escapeHtml(arL('Code Local vẫn chọn mục và số liệu; AI viết lại lời văn và viết tự do 2 mục Nhận định / Góc hài hước của Weekly (prompt ở tab 🗞️ Weekly). Bài Weekly nào AI ghi sai tên / số → giữ bản Local của bài đó. Tin 📰 PesNews được AI viết lại tự do theo prompt ở tab 📰 PesNews (không kiểm tra số liệu). Không có key hoặc AI lỗi → 📝 Local hết (2 mục AI ẩn). Remind và Post Round luôn Local. Key chỉ lưu trên trình duyệt này (post tay); bot GitHub dùng secret GEMINI_API_KEY.',
      'Local code still picks the sections and facts; the AI rewrites the wording and freely writes the Weekly Overview / Fun corner parts (prompts in the 🗞️ Weekly tab). A Weekly story with a wrong name / number keeps its local text. 📰 PesNews items are rewritten freely from the prompt in the 📰 PesNews tab (no fact checks). No key or an AI error → all 📝 Local (AI parts hidden). Remind and Post Round are always Local. The key is kept in this browser only (manual posts); the GitHub bot uses the GEMINI_API_KEY secret.')) + '</div>' +
    '<div class="ar-grid"><div class="ar-wide ar-hookbox' + (ked ? ' ar-editing' : '') + '"' + arTip('Lấy key miễn phí ở aistudio.google.com → Get API key. Chỉ lưu trên trình duyệt này.', 'Free key at aistudio.google.com → Get API key. Kept in this browser only.') + '>' +
      'Gemini API key <input type="password" autocomplete="off" spellcheck="false" class="ar-hook" data-ai-key-in data-ar-key="ai|key"' + (ked ? '' : ' disabled') +
      ' placeholder="' + (ked || !k ? 'AIza… / AQ.…' : '') + '" value="' + escapeHtml(ked ? aiKeyEdit : k) + '">' +
      (ked
        ? '<button type="button" class="primary" data-ai-key-save' + arTip('Lưu key', 'Save key') + '>💾</button><button type="button" class="ghost" data-ai-key-cancel' + arTip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
        : '<span class="ar-lv ' + (k ? 'ar-lv-normal">✅ ' + arL('Đã cài (máy này)', 'Set (this browser)') : 'ar-lv-off">' + arL('Chưa có', 'Missing')) + '</span>' +
          '<button type="button" class="ghost" data-ai-key-edit' + arTip('Sửa key', 'Edit key') + '>✏️</button>') + '</div></div>' +
    '<div class="ar-grid ar-setbox' + (e ? ' ar-editing' : '') + '">' +
      '<label>🗞️ Weekly ' + sel('wk') + '</label>' +
      '<label>📰 PesNews ' + sel('news') + '</label>' +
      '<label' + arTip('Tên model Gemini, vd gemini-3.5-flash-lite', 'Gemini model name, e.g. gemini-3.5-flash-lite') + '>Model <input type="text" spellcheck="false" data-ai-f="model" data-ar-key="ai|model"' + dis + ' value="' + escapeHtml(v.model) + '"></label>' +
      '<span class="ar-setact">' + btns + '</span>' +
      '<label class="ar-wide ai-tone"' + arTip('Yêu cầu cho AI về giọng văn / cách viết (nhiều dòng, tối đa ' + AI_TONE_MAX + ' ký tự). Luật giữ đúng tên / số liệu luôn được ưu tiên.',
        'Instructions for the AI on tone / writing style (multi-line, max ' + AI_TONE_MAX + ' characters). The rules on exact names / numbers always win.') + '>' +
        '<span>' + arL('Giọng văn', 'Tone') + '<br><small>' + String(v.tone || '').length + '/' + AI_TONE_MAX + '</small></span>' +
        '<textarea rows="' + (e ? 6 : Math.min(6, Math.max(1, String(v.tone || '').split('\n').length))) + '" maxlength="' + AI_TONE_MAX + '" data-ai-f="tone" data-ar-key="ai|tone"' + dis +
        ' placeholder="' + escapeHtml(arL('(mặc định) hài hước, cà khịa nhẹ kiểu báo thể thao, thân thiện', '(default) witty, playful sports-tabloid banter, friendly')) + '">' + escapeHtml(v.tone) + '</textarea></label>' +
    '</div>' +
    '<div class="ar-statusrow"><button type="button" class="ghost" data-ai-test' + (aiTesting || !k ? ' disabled' : '') +
      arTip('Gọi thử Gemini bằng key của máy này', 'Call Gemini once with this browser\'s key') + '>🧪 Test AI</button>' +
      '<span class="ar-status">' + escapeHtml(aiTesting ? '⏳ …' : aiTestMsg) + '</span></div>' +
    (typeof teoSetHtml === 'function' ? teoSetHtml() : '');
}
function aiSaveKey(){
  if(aiKeyEdit == null) return true;
  var v = String(aiKeyEdit).trim(), old = aiKey();
  if(v && !AI_KEY_RE.test(v)){ alert(arL('Key không hợp lệ (Google AI Studio → Get API key, dạng AIza… hoặc AQ.…).', 'Invalid key (Google AI Studio → Get API key, looks like AIza… or AQ.…).')); return false; }
  if(v !== old){
    if(!confirm(v ? arL('Lưu Gemini API key trên trình duyệt này (không đồng bộ lên cloud)?', 'Save the Gemini API key in this browser (not synced to the cloud)?')
      : arL('Xoá Gemini API key khỏi trình duyệt này?', 'Remove the Gemini API key from this browser?'))) return false;
    try { if(v) localStorage.setItem(AI_KEY_LS, v); else localStorage.removeItem(AI_KEY_LS); } catch(e){ alert(String(e)); return false; }
    aiTestMsg = '';
    toast('💾 ' + arL('Đã lưu', 'Saved'));
  }
  aiKeyEdit = null;
  return true;
}
function aiSaveSet(){
  var d = aiEdit;
  if(!d) return true;
  var c = aiCfg(), model = String(d.model || '').trim();
  // Keep the line breaks; tidy spaces and blank lines.
  var tone = String(d.tone || '').replace(/\r/g, '').split('\n').map(function(l){ return l.replace(/[ \t]+/g, ' ').trim(); }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  var wk = d.wk === 'ai' ? 'ai' : 'local', news = d.news === 'ai' ? 'ai' : 'local';
  if(!AI_MODEL_RE.test(model)){ alert(arL('Tên model không hợp lệ (vd gemini-3.5-flash-lite).', 'Invalid model name (e.g. gemini-3.5-flash-lite).')); return false; }
  if(tone.length > AI_TONE_MAX){ alert(arL('Giọng văn tối đa ' + AI_TONE_MAX + ' ký tự (hiện ' + tone.length + ').', 'Tone: ' + AI_TONE_MAX + ' characters max (now ' + tone.length + ').')); return false; }
  var short = function(t){ t = String(t || '').replace(/\s+/g, ' '); return t ? (t.length > 80 ? t.slice(0, 80) + '… (' + t.length + ')' : t) : arL('(mặc định)', '(default)'); };
  var w = function(x){ return x === 'ai' ? '🤖 AI' : '📝 Local'; }, ch = [];
  if(wk !== c.wk) ch.push('🗞️ Weekly: ' + w(c.wk) + '  →  ' + w(wk));
  if(news !== c.news) ch.push('📰 PesNews: ' + w(c.news) + '  →  ' + w(news));
  if(model !== c.model) ch.push('Model: ' + c.model + '  →  ' + model);
  if(tone !== c.tone) ch.push(arL('Giọng văn', 'Tone') + ': ' + short(c.tone) + '  →  ' + short(tone));
  if(!ch.length){ aiEdit = null; return true; }
  if(!confirm(arL('Lưu cài đặt AI?', 'Save the AI settings?') + '\n\n• ' + ch.join('\n• ') +
    ((wk === 'ai' || news === 'ai') ? '\n\nℹ️ ' + arL('Post tay cần Gemini key trên máy này; bot GitHub cần secret GEMINI_API_KEY. Thiếu key → tự dùng 📝 Local.',
      'Manual posts need a Gemini key in this browser; the GitHub bot needs the GEMINI_API_KEY secret. No key → 📝 Local.') : ''))) return false;
  var st = state.autoRemind || (state.autoRemind = {});
  st.ai = { wk: wk, news: news, model: model, tone: tone };
  saveAll();
  aiEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function aiTest(){
  if(aiTesting) return;
  var model = (aiEdit && AI_MODEL_RE.test(String(aiEdit.model || '').trim())) ? String(aiEdit.model).trim() : aiCfg().model, t0 = Date.now();
  aiTesting = true;
  arRender();
  aiGen('Reply with JSON only: {"msg":"<one short, fun greeting (max 15 words) in ' + (crL('', 'en') === 'en' ? 'English' : 'Vietnamese') + ' for an office eFootball club>"}', 'ping', model)
    .then(function(t){ var j = aiJson(t), mu = aiModelOf(model); aiTestMsg = '✅ ' + (mu !== model ? model + ' → ' + mu + arL(' (model cũ đã ngừng, hãy đổi Model thành ', ' (old model retired, set Model to ') + mu + ')' : model) + ' · ' + ((Date.now() - t0) / 1000).toFixed(1) + 's · ' + aiClean(j && j.msg || t).slice(0, 160); },
      function(e){
        var m = String(e && e.message || e);
        aiTestMsg = '❌ ' + m + (/HTTP 404/.test(m) ? arL(' → kiểm tra tên model', ' → check the model name') : /HTTP 4(00|03)/.test(m) ? arL(' → kiểm tra key', ' → check the key') : '');
      })
    .then(function(){ aiTesting = false; arRender(); });
}
// Click / input of the AI box (called by arClick / arInput) → true when handled.
function aiClick(e){
  if(typeof teoClick === 'function' && teoClick(e)) return true;
  var t = e.target, kb = t.closest('[data-ai-key-edit],[data-ai-key-cancel],[data-ai-key-save]');
  if(kb){
    if(kb.hasAttribute('data-ai-key-edit')) aiKeyEdit = aiKey();
    else if(kb.hasAttribute('data-ai-key-cancel')) aiKeyEdit = null;
    else if(!aiSaveKey()) return true;
    arRender();
    if(aiKeyEdit != null){ var ki = arDlg && arDlg.querySelector('[data-ai-key-in]'); if(ki) try { ki.focus(); } catch(e2){} }
    return true;
  }
  var sb = t.closest('[data-ai-edit],[data-ai-cancel],[data-ai-save]');
  if(sb){
    if(sb.hasAttribute('data-ai-edit')){ var c = aiCfg(); aiEdit = { wk: c.wk, news: c.news, model: c.model, tone: c.tone }; }
    else if(sb.hasAttribute('data-ai-cancel')) aiEdit = null;
    else if(!aiSaveSet()) return true;
    arRender();
    return true;
  }
  if(t.closest('[data-ai-test]')){ aiTest(); return true; }
  return false;
}
function aiInput(e){
  if(typeof teoInput === 'function' && teoInput(e)) return true;
  var t = e.target;
  if(t.hasAttribute('data-ai-key-in')){ if(aiKeyEdit != null) aiKeyEdit = t.value; return true; }
  var f = t.getAttribute('data-ai-f');
  if(f){
    if(aiEdit) aiEdit[f] = t.value;
    var cn = f === 'tone' && t.parentNode && t.parentNode.querySelector('small');
    if(cn) cn.textContent = t.value.length + '/' + AI_TONE_MAX;
    return true;
  }
  return false;
}
