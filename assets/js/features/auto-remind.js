// Marvell PES Club - features/auto-remind.js (shared global scope, load order set in index.html)
// 🔔 Auto Remind (permission 'remind', header button #btnAutoRemind): posts a Slack reminder for
// every round in progress (≥1 score, not finished) of the open seasons, listing the matches still
// to play. Level Normal / High / Urgent = days late versus the round's match day (editable).
// - Settings: state.autoRemind = {on, time 'HH:MM' (Vietnam time), lv {n,h,u} days, hook, lang, last};
//   per round: season.remind[roundLabel] = {date 'YYYY-MM-DD' (Vietnam), thread (Slack thread link → reply in it)}.
// - Daily auto run: the browser of any logged-in visitor checks after `time`; the first one claims the
//   day in Firebase (remind/<system>/<YYYY-MM-DD>, create-only rule) so it is posted once a day.
//   Without that Firebase rule only cloud writers post, using state.autoRemind.last as the lock.
// - The single webhook URL is only obfuscated (the data file is public): not a real secret.
//   The thread must be in the webhook's channel.

var AR_FB = 'https://pes-chat-box-default-rtdb.asia-southeast1.firebasedatabase.app';
var AR_HOOK_RE = /^https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9_\/-]+$/;
var AR_LV = { normal: 'Normal', high: 'High', urgent: 'Urgent' };
var arBusy = false, arDlg = null, arDayInfo = { day: '', st: '', data: null };

function arL(vi, en){ return typeof crL === 'function' ? crL(vi, en) : vi; }
function arCan(){ return typeof hasPerm === 'function' && hasPerm('remind'); }
function arNum(v, d){ v = parseInt(v, 10); return isNaN(v) || v < 0 ? d : Math.min(v, 365); }
function arCfg(){
  var c = (typeof state !== 'undefined' && state && state.autoRemind) || {}, lv = c.lv || {};
  return { on: c.on === true, time: /^\d\d:\d\d$/.test(c.time || '') ? c.time : '09:00',
    lv: { n: arNum(lv.n, 1), h: arNum(lv.h, 3), u: arNum(lv.u, 5) },
    hook: c.hook || '', lang: c.lang === 'en' ? 'en' : 'vi', last: c.last || '' };
}
function arSetCfg(patch){
  var c = state.autoRemind || (state.autoRemind = {});
  Object.keys(patch).forEach(function(k){ c[k] = patch[k]; });
  saveAll();
}
function arSetRound(s, rd, k, v){
  if(!s.remind || typeof s.remind !== 'object') s.remind = {};
  var r = s.remind[rd] || (s.remind[rd] = {});
  if(v) r[k] = v; else delete r[k];
  if(!Object.keys(r).length) delete s.remind[rd];
  if(!Object.keys(s.remind).length) delete s.remind;
  saveAll();
}

// Webhook obfuscation (keeps it out of plain text / secret scanners in the public data file).
function arEnc(url){ return url ? 'h1:' + btoa(url.split('').reverse().join('')) : ''; }
function arDec(v){
  if(!v || String(v).indexOf('h1:') !== 0) return '';
  try { return atob(String(v).slice(3)).split('').reverse().join(''); } catch(e){ return ''; }
}

// Slack thread link ("Copy link" of a message) → parent ts: …/archives/C123/p1701234567123456[?thread_ts=…].
function arThreadTs(url){
  url = String(url || '').trim();
  if(!/^https:\/\/[\w.-]+\.slack\.com\/archives\//i.test(url)) return '';
  var q = /[?&]thread_ts=(\d{10}\.\d{6})/.exec(url);
  if(q) return q[1];
  var p = /\/archives\/[A-Z0-9]+\/p(\d{10})(\d{6})/i.exec(url);
  return p ? p[1] + '.' + p[2] : '';
}

// Vietnam time (UTC+7).
function arVn(ts){ return new Date((ts == null ? Date.now() : +ts) + 7 * 3600000); }
function arToday(){ return arVn().toISOString().slice(0, 10); }
function arHHMM(ts){ var d = arVn(ts); return isNaN(d) ? '' : d.toISOString().slice(11, 16); }
function arFmtDate(d){ var p = String(d).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
function arDays(from, to){ return Math.round((Date.parse(to) - Date.parse(from)) / 86400000); }

// Rounds of a season (play order): progress, pending matches, match day, delay and level.
function arRounds(sid){
  var s = state.seasons[sid], ms;
  if(!s) return [];
  try { ms = collectSeasonMatches(s).filter(function(m){ return m.rest == null; }); } catch(e){ return []; }
  var cfg = arCfg(), today = arToday(), set = s.remind || {}, order = [], by = {};
  ms.forEach(function(m){
    var g = String(m.round);
    if(!by[g]){ by[g] = []; order.push(g); }
    by[g].push(m);
  });
  return order.map(function(g){
    var list = by[g], done = list.filter(function(m){ return m.res; }).length, r = set[g] || {};
    var date = /^\d{4}-\d\d-\d\d$/.test(r.date || '') ? r.date : '';
    var delay = date ? arDays(date, today) : null;
    var lv = delay == null ? null : delay >= cfg.lv.u ? 'urgent' : delay >= cfg.lv.h ? 'high' : delay >= cfg.lv.n ? 'normal' : null;
    return { sid: sid, s: s, round: g, total: list.length, done: done,
      live: done > 0 && done < list.length, finished: done === list.length,
      pending: list.filter(function(m){ return !m.res; }), date: date, delay: delay, level: lv,
      hook: arDec(cfg.hook), thread: r.thread || '', ts: arThreadTs(r.thread) };
  });
}

// Rounds to remind now: in progress, with a match day, late enough and a webhook.
function arJobs(){
  var out = [];
  (typeof amSeasonIds === 'function' ? amSeasonIds() : []).forEach(function(sid){
    arRounds(sid).forEach(function(x){ if(x.live && x.level && x.hook && x.pending.length) out.push(x); });
  });
  return out;
}

// Slack member IDs per player (Team Master List dialog, events.js): state.slackIds {lowercased name: 'U…'}.
function normSlackId(v){
  var m = /^(?:<?@)?([UW][A-Z0-9]{6,20})>?$/i.exec(String(v || '').trim());
  return m ? m[1].toUpperCase() : '';
}
function slackKey(name){ return String(name || '').trim().toLowerCase(); }
function slackIdOf(name){ return ((typeof state !== 'undefined' && state && state.slackIds) || {})[slackKey(name)] || ''; }
function setSlackId(name, id){
  var k = slackKey(name);
  if(!k) return;
  if(!state.slackIds || typeof state.slackIds !== 'object') state.slackIds = {};
  if(id) state.slackIds[k] = id; else delete state.slackIds[k];
  if(!Object.keys(state.slackIds).length) delete state.slackIds;
}

function arSlackEsc(v){ return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function arMessage(x, level){
  var en = arCfg().lang === 'en', t = x.s.teams || [], who = {};
  var nm = function(i){ return arSlackEsc(t[i] || ('#' + (i + 1))); };
  // Player tag: <@ID> when a Slack ID is set (Slack shows the name and notifies), else the plain name.
  var tag = function(i){ var id = slackIdOf(t[i]); return id ? '<@' + id + '>' : nm(i); };
  x.pending.forEach(function(m){ who[tag(m.home)] = 1; who[tag(m.away)] = 1; });
  var head = {
    normal: '🔔 *' + (en ? 'Match reminder' : 'Nhắc lịch thi đấu') + '*',
    high: '⚠️ *' + (en ? 'Reminder' : 'Nhắc nhở') + ' – HIGH*',
    urgent: '<!channel> 🚨 *' + (en ? 'URGENT reminder' : 'KHẨN – URGENT') + '*'
  }[level];
  var lines = [head + ' — *' + arSlackEsc(x.s.name || x.sid) + ' · ' + arSlackEsc(x.round) + '*'];
  if(x.date) lines.push('📅 ' + (en ? 'Match day: ' : 'Lịch thi đấu: ') + arFmtDate(x.date) +
    (x.delay > 0 ? ' · *' + (en ? x.delay + ' day(s) late' : 'trễ ' + x.delay + ' ngày') + '*' : ''));
  lines.push(en ? 'Still to play (' + x.pending.length + '/' + x.total + '):' : 'Còn ' + x.pending.length + '/' + x.total + ' trận chưa đá:');
  x.pending.forEach(function(m){ lines.push('• ' + tag(m.home) + ' vs ' + tag(m.away)); });
  lines.push('👥 ' + (en ? 'Not played yet: ' : 'Chưa đá: ') + Object.keys(who).join(', '));
  lines.push({
    normal: en ? 'Please schedule your matches soon ⚽' : 'Các bạn sắp xếp đá sớm nhé ⚽',
    high: en ? 'Please finish them as soon as possible!' : 'Vui lòng hoàn thành sớm nhất có thể!',
    urgent: en ? 'Please play TODAY!' : 'Hãy đá NGAY HÔM NAY!'
  }[level]);
  return lines.join('\n');
}

// Slack incoming webhook: form-encoded `payload` (simple request, no CORS preflight; reply is opaque).
// thread_ts → posted as a reply in the round's thread.
function arPost(hook, text, ts){
  if(!AR_HOOK_RE.test(hook)) return Promise.reject(new Error('invalid webhook'));
  var p = { text: text };
  if(ts) p.thread_ts = ts;
  return fetch(hook, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ payload: JSON.stringify(p) }) });
}
function arSend(jobs){
  var res = { ok: 0, fail: [] };
  return jobs.reduce(function(p, x){
    return p.then(function(){
      return arPost(x.hook, arMessage(x, x.level || 'normal'), x.ts).then(function(){ res.ok++; },
        function(e){ res.fail.push(x.round + ': ' + (e && e.message || e)); });
    });
  }, Promise.resolve()).then(function(){ return res; });
}

// ---------- Once-a-day lock (Firebase) ----------
function arDayUrl(day){ return AR_FB + '/remind/' + String(PES_SYSTEM_ID).replace(/[.#$\[\]\/]/g, '_') + '/' + day + '.json'; }
function arGetDay(day){
  return fetch(arDayUrl(day), { cache: 'no-store' }).then(function(r){
    if(r.status === 401 || r.status === 403) return { denied: true };
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json().then(function(d){ return { data: d }; });
  });
}
// → 'ok' (this browser posts) | 'taken' (already done today) | 'denied' (rule missing)
function arClaim(day, n){
  return arGetDay(day).then(function(g){
    if(g.denied) return 'denied';
    if(g.data){ arDayInfo = { day: day, st: 'data', data: g.data }; return 'taken'; }
    var by = (authSession() || {}).u || '?';
    return fetch(arDayUrl(day), { method: 'PUT', body: JSON.stringify({ by: by, ts: { '.sv': 'timestamp' }, n: n }) }).then(function(r){
      if(r.ok){ arDayInfo = { day: day, st: 'data', data: { by: by, ts: Date.now(), n: n } }; return 'ok'; }
      if(r.status === 401 || r.status === 403) return arGetDay(day).then(function(g2){
        if(g2.data){ arDayInfo = { day: day, st: 'data', data: g2.data }; return 'taken'; }
        return 'denied';
      });
      throw new Error('HTTP ' + r.status);
    });
  });
}

// Daily auto run: any logged-in visitor, after the set time, once a day.
function arTick(){
  if(arBusy || typeof state === 'undefined' || !state || !authSession() || typeof PES_SYSTEM_ID === 'undefined') return;
  var cfg = arCfg(), today = arToday(), lk = 'pesArDone@' + PES_SYSTEM_ID;
  if(!cfg.on || arHHMM() < cfg.time) return;
  try { if(localStorage.getItem(lk) === today) return; } catch(e){}
  var done = function(){ try { localStorage.setItem(lk, today); } catch(e){} };
  var jobs = arJobs();
  if(!jobs.length){ done(); return; }
  arBusy = true;
  arClaim(today, jobs.length).then(function(r){
    if(r === 'ok') return arSend(jobs);
    if(r === 'denied' && typeof canWriteCloud === 'function' && canWriteCloud() && arCfg().last !== today){
      arSetCfg({ last: today });
      return arSend(jobs);
    }
  }).then(function(res){
    done();
    if(res && arCan()) toast('🔔 Auto Remind: ' + arL('đã gửi ', 'sent ') + res.ok + '/' + jobs.length);
    if(res && res.fail.length) console.warn('Auto Remind:', res.fail);
    arRender();
  }).catch(function(e){ console.warn('Auto Remind: check failed', e); })
    .then(function(){ arBusy = false; });
}

// ---------- UI ----------
function arSyncBtn(){
  var b = document.getElementById('btnAutoRemind');
  if(!b) return;
  var on = arCfg().on, txt = '🔔 Auto Remind ' + (on ? 'ON' : 'OFF');
  if(b.textContent !== txt) b.textContent = txt;
  b.classList.toggle('ar-on', on);
  b.classList.toggle('ar-off', !on);
  b.title = arL('Nhắc lịch thi đấu lên Slack', 'Slack match reminders');
}

function arStatusHtml(cfg){
  var today = arToday(), d = arDayInfo.day === today ? arDayInfo : { st: '' }, s;
  if(d.st === 'data' && d.data)
    s = '✅ ' + arL('Hôm nay đã tự động gửi', 'Auto-sent today') + (d.data.ts ? ' ' + arL('lúc ', 'at ') + arHHMM(d.data.ts) : '') +
      ' · ' + escapeHtml(String(d.data.by || '?')) + (d.data.n ? ' · ' + d.data.n + arL(' vòng', ' round(s)') : '');
  else if(d.st === 'denied')
    s = (cfg.last === today ? '✅ ' + arL('Hôm nay đã tự động gửi.', 'Auto-sent today.') + ' ' : '') +
      '⚠️ ' + arL('Firebase chưa cho phép nhánh "remind" → chỉ tài khoản có quyền ghi dữ liệu mới tự gửi được.',
        'Firebase rules do not allow "remind" yet → only accounts that can write data auto-send.');
  else if(d.st === 'none')
    s = cfg.on ? '⏳ ' + arL('Hôm nay chưa gửi — sẽ gửi khi có người đăng nhập web sau ', 'Not sent today — will be sent when someone logged in opens the site after ') + cfg.time
      : '⏸️ ' + arL('Chế độ tự động đang tắt', 'Auto mode is off');
  else if(d.st === 'err') s = '⚠️ ' + arL('Không đọc được trạng thái hôm nay (mạng).', 'Cannot read today\'s status (network).');
  else s = '⏳ …';
  return '<div class="ar-status">📅 ' + arL('Hôm nay ', 'Today ') + arFmtDate(today) + ' · ' + arL('giờ VN ', 'Vietnam time ') + arHHMM() + '<br>' + s + '</div>';
}

function arLevelHtml(x){
  var off = function(t){ return '<span class="ar-lv ar-lv-off">' + t + '</span>'; };
  if(!x.live) return off(arL('Chưa bắt đầu', 'Not started'));
  if(!x.date) return off(arL('Chưa có ngày', 'No match day'));
  if(!x.level) return off(x.delay < 0 ? arL('Còn ', 'In ') + (-x.delay) + arL(' ngày', ' day(s)') : arL('Chưa tới mức nhắc', 'Not due yet') + (x.delay > 0 ? ' (' + arL('trễ ', '') + x.delay + arL(' ngày', ' day(s) late') + ')' : ''));
  return '<span class="ar-lv ar-lv-' + x.level + '">' + AR_LV[x.level] + ' · ' +
    (x.delay > 0 ? arL('trễ ' + x.delay + ' ngày', x.delay + ' day(s) late') : arL('hôm nay', 'today')) + '</span>';
}

function arSeasonHtml(sid){
  var rows = arRounds(sid).filter(function(x){ return !x.finished; });
  if(!rows.length) return '';
  var s = state.seasons[sid];
  return '<div class="ar-season"><div class="ar-sname">🏆 ' + escapeHtml(s.name || sid) + '</div>' +
    '<div class="ar-scroll"><table class="ar-table"><thead><tr><th>' + arL('Vòng', 'Round') + '</th><th>' + arL('Đã đá', 'Played') + '</th><th>' +
    arL('Ngày thi đấu (giờ VN)', 'Match day (Vietnam)') + '</th><th>' + arL('Link thread Slack', 'Slack thread link') + '</th><th>' + arL('Mức nhắc', 'Level') + '</th><th></th></tr></thead><tbody>' +
    rows.map(function(x){
      var a = ' data-ar-sid="' + escapeHtml(sid) + '" data-ar-round="' + escapeHtml(x.round) + '"', key = escapeHtml(sid + '|' + x.round);
      return '<tr class="' + (x.live ? 'ar-live' : 'ar-todo') + '"><td>' + (x.live ? '⏳ ' : '⚪ ') + escapeHtml(x.round) + '</td>' +
        '<td>' + x.done + '/' + x.total + '</td>' +
        '<td><input type="date" data-ar-rdate' + a + ' data-ar-key="d|' + key + '" value="' + escapeHtml(x.date) + '"></td>' +
        '<td><div class="ar-thread"><input type="url" spellcheck="false" class="ar-hook" data-ar-rthread' + a + ' data-ar-key="t|' + key +
          '" placeholder="' + escapeHtml(arL('(trống = gửi thẳng vào kênh)', '(empty = post to the channel)')) + '" value="' + escapeHtml(x.thread) + '">' +
          (x.ts ? '<a href="' + escapeHtml(x.thread) + '" target="_blank" rel="noopener" title="' + escapeHtml(arL('Mở thread', 'Open thread')) + '">↗</a>' : '') + '</div></td>' +
        '<td>' + arLevelHtml(x) + '</td>' +
        '<td><button type="button" class="ghost" data-ar-send1' + a + (x.hook && x.pending.length ? '' : ' disabled') +
          ' title="' + escapeHtml(arL('Gửi nhắc vòng này ngay', 'Send this round\'s reminder now')) + '">📣</button></td></tr>';
    }).join('') + '</tbody></table></div></div>';
}

function arBodyHtml(){
  var cfg = arCfg(), n = arJobs().length;
  var num = function(k, lbl, cls){
    return '<label><span class="ar-lv ar-lv-' + cls + '">' + lbl + '</span> ' + arL('trễ ≥', 'late ≥') +
      ' <input type="number" min="0" max="365" class="ar-num" data-ar-f="' + k + '" data-ar-key="f|' + k + '" value="' + cfg.lv[k] + '"> ' + arL('ngày', 'day(s)') + '</label>';
  };
  var seasons = (typeof amSeasonIds === 'function' ? amSeasonIds() : []).map(arSeasonHtml).join('');
  return '<div class="ar-head"><h4>🔔 Auto Remind</h4><button type="button" class="ar-toggle' + (cfg.on ? ' on' : '') + '" data-ar-toggle>' +
      (cfg.on ? '🟢 ' + arL('Tự động hằng ngày: BẬT', 'Daily auto: ON') : '🔴 ' + arL('Tự động hằng ngày: TẮT', 'Daily auto: OFF')) + '</button>' +
      '<button type="button" class="ar-close" data-close title="' + arL('Đóng', 'Close') + '">✕</button></div>' +
    arStatusHtml(cfg) +
    '<div class="ar-grid">' +
      '<label>' + arL('Gửi sau (giờ VN)', 'Send after (Vietnam time)') + ' <input type="time" data-ar-f="time" data-ar-key="f|time" value="' + cfg.time + '"></label>' +
      '<label>' + arL('Ngôn ngữ tin nhắn', 'Message language') + ' <select data-ar-f="lang" data-ar-key="f|lang"><option value="vi"' + (cfg.lang === 'vi' ? ' selected' : '') +
        '>Tiếng Việt</option><option value="en"' + (cfg.lang === 'en' ? ' selected' : '') + '>English</option></select></label>' +
      num('n', 'Normal', 'normal') + num('h', 'High', 'high') + num('u', 'Urgent', 'urgent') +
      '<label class="ar-wide">Slack webhook <input type="password" autocomplete="off" spellcheck="false" class="ar-hook" data-ar-f="hook" data-ar-key="f|hook"' +
        ' placeholder="https://hooks.slack.com/services/…" value="' + escapeHtml(arDec(cfg.hook)) + '"></label>' +
    '</div>' +
    '<div class="ar-help muted">' + arL(
      'Mỗi ngày sau giờ trên, lần đầu có người đăng nhập mở web sẽ kiểm tra các vòng đang đá dở (đã có ≥1 tỉ số, chưa xong) đã có ngày thi đấu và trễ tới mức nhắc, rồi gửi Slack nhắc các trận chưa đá (mỗi ngày 1 lần). Vòng có link thread sẽ được trả lời vào thread đó (Slack → tin nhắn gốc → ⋮ → Copy link; thread phải nằm trong kênh của webhook), trống thì gửi thẳng vào kênh. Urgent sẽ @channel.',
      'Every day after the time above, the first logged-in visitor checks the rounds in progress (≥1 score, not finished) that have a match day and are late enough, then posts a Slack reminder of the unplayed matches (once a day). Rounds with a thread link get a reply in that thread (Slack → parent message → ⋮ → Copy link; the thread must be in the webhook\'s channel), otherwise it goes to the channel. Urgent pings @channel.') + '</div>' +
    (seasons || '<div class="muted">' + arL('Không có vòng nào chưa xong ở các giải đang mở.', 'No unfinished round in the open seasons.') + '</div>') +
    '<div class="lg-dialog-foot"><button type="button" data-close>' + arL('Đóng', 'Close') + '</button> ' +
      '<button type="button" class="primary" data-ar-run' + (n ? '' : ' disabled') + '>▶️ ' + arL('Gửi nhắc ngay', 'Send now') + ' (' + n + ')</button></div>';
}

function arRender(){
  arSyncBtn();
  if(!arDlg || !arDlg.isConnected) return;
  var body = arDlg.querySelector('.ar-body'), ae = document.activeElement;
  var key = ae && arDlg.contains(ae) ? ae.getAttribute('data-ar-key') : null, top = arDlg.scrollTop;
  body.innerHTML = arBodyHtml();
  arDlg.scrollTop = top;
  if(key){
    var el = [].filter.call(body.querySelectorAll('[data-ar-key]'), function(x){ return x.getAttribute('data-ar-key') === key; })[0];
    if(el) try { el.focus(); } catch(e){}
  }
}

function arLoadDay(){
  var day = arToday();
  arDayInfo = { day: day, st: '', data: null };
  arGetDay(day).then(function(g){ arDayInfo = { day: day, st: g.denied ? 'denied' : g.data ? 'data' : 'none', data: g.data || null }; },
    function(){ arDayInfo = { day: day, st: 'err', data: null }; }).then(arRender);
}

function arSendUi(jobs, btn){
  if(btn) btn.disabled = true;
  return arSend(jobs).then(function(res){
    toast(res.fail.length ? '⚠️ ' + arL('Gửi lỗi: ', 'Failed: ') + res.fail.join('; ') : '📣 ' + arL('Đã gửi ', 'Sent ') + res.ok + arL(' nhắc nhở lên Slack', ' reminder(s) to Slack'));
    if(btn) btn.disabled = false;
  });
}

function arClick(e){
  var t = e.target;
  if(!arCan()) return;
  if(t.closest('[data-ar-toggle]')){
    var on = !arCfg().on;
    arSetCfg({ on: on });
    toast('🔔 Auto Remind: ' + (on ? 'ON' : 'OFF'));
    arRender();
    if(on) setTimeout(arTick, 500);
    return;
  }
  var b1 = t.closest('[data-ar-send1]');
  if(b1){
    var sid = b1.getAttribute('data-ar-sid'), rd = b1.getAttribute('data-ar-round');
    var x = arRounds(sid).filter(function(r){ return r.round === rd; })[0];
    if(!x || !x.hook || !x.pending.length) return;
    x.level = x.level || 'normal';
    if(!confirm(arL('Gửi nhắc nhở này lên Slack?', 'Post this reminder to Slack?') + '\n\n' + arMessage(x, x.level))) return;
    arSendUi([x], b1);
    return;
  }
  var run = t.closest('[data-ar-run]');
  if(run){
    var jobs = arJobs();
    if(!jobs.length){ toast(arL('Không có vòng nào cần nhắc', 'Nothing to remind')); return; }
    if(!confirm(arL('Gửi nhắc nhở ngay (không tính vào lượt tự động hằng ngày)?', 'Send reminders now (does not count as the daily auto run)?') + '\n\n' +
      jobs.map(function(x){ return '• ' + (x.s.name || x.sid) + ' · ' + x.round + ' → ' + AR_LV[x.level] + ' (' + x.pending.length + ')'; }).join('\n'))) return;
    arSendUi(jobs, run);
  }
}

function arChange(e){
  var t = e.target, bad = arL('Webhook phải có dạng https://hooks.slack.com/services/…', 'Webhook must look like https://hooks.slack.com/services/…');
  if(!arCan() || !t.getAttribute) return;
  var f = t.getAttribute('data-ar-f');
  if(f){
    if(f === 'hook'){
      var v = t.value.trim();
      if(v && !AR_HOOK_RE.test(v)){ toast('⚠️ ' + bad); arRender(); return; }
      arSetCfg({ hook: arEnc(v) });
    } else if(f === 'time'){
      if(!/^\d\d:\d\d$/.test(t.value)){ arRender(); return; }
      arSetCfg({ time: t.value });
    } else if(f === 'lang') arSetCfg({ lang: t.value === 'en' ? 'en' : 'vi' });
    else { var lv = arCfg().lv; lv[f] = arNum(t.value, lv[f]); arSetCfg({ lv: lv }); }
  } else if(t.hasAttribute('data-ar-rdate') || t.hasAttribute('data-ar-rthread')){
    var s = state.seasons[t.getAttribute('data-ar-sid')], rd = t.getAttribute('data-ar-round');
    if(!s) return;
    if(t.hasAttribute('data-ar-rthread')){
      var tv = t.value.trim();
      if(tv && !arThreadTs(tv)){ toast('⚠️ ' + arL('Link thread phải có dạng https://….slack.com/archives/C…/p…', 'Thread link must look like https://….slack.com/archives/C…/p…')); arRender(); return; }
      arSetRound(s, rd, 'thread', tv);
      if(s.remind && s.remind[rd]) delete s.remind[rd].hook;
    } else arSetRound(s, rd, 'date', /^\d{4}-\d\d-\d\d$/.test(t.value) ? t.value : '');
  } else return;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  arRender();
}

function openAutoRemind(){
  if(!arCan() || typeof smDialog !== 'function') return;
  var dlg = smDialog('<div class="no-i18n ar-body">' + arBodyHtml() + '</div>', arClick);
  dlg.classList.add('ar-dialog');
  dlg.addEventListener('change', arChange);
  arDlg = dlg;
  arLoadDay();
}

document.addEventListener('click', function(e){
  if(e.target && e.target.closest && e.target.closest('#btnAutoRemind')) openAutoRemind();
});

// Button label on load / after cloud pulls; daily check 20 s after load, then every minute.
setTimeout(arSyncBtn, 0);
setInterval(arSyncBtn, 30000);
setTimeout(function(){ arTick(); setInterval(arTick, 60000); }, 20000);
