// Marvell PES Club - features/auto-remind.js (shared global scope, load order set in index.html)
// 🤖 Auto page (permission 'remind', header button #btnAutoRemind, <main id="autoPage">, body.page-auto like the Dashboard),
// tab 🔔 Remind: posts a Slack reminder for
// every round in progress (≥1 score, a Slack thread link or match day reached, not finished) of the open seasons, listing the matches still
// to play. Level Normal / High / Urgent = days late versus the round's match day (editable).
// - ON / OFF per season: season.autoRemind = {on} (arRemOn; no per-season value yet → the old global state.autoRemind.on).
//   Own rule per season: season.autoRemind.cfg = {n, h, u, md} (arSeasonCfg; absent = the global levels / "Không thi đấu").
// - Settings: state.autoRemind = {time 'HH:MM' (Vietnam time), lv {n,h,u} days, hook, lang, last};
//   per round: season.remind[roundLabel] = {date 'YYYY-MM-DD' (Vietnam), thread (Slack thread link → reply in it),
//   max 'YYYY-MM-DD' (last day to play, manual)}. Entering a thread link pre-fills an empty match day with today.
//   Without a manual max, max day = match day + state.autoRemind.md days ("Không thi đấu" setting, empty = off).
// - Auto Remind ON + past the max day: the round's unplayed league / group / chess-swiss matches are "Không thi đấu":
//   a -1 : -1 result is SUBMITTED for approval (result-submit.js, by '🤖 Auto Remind', ff = max day) by any
//   logged-in visitor that can read the submissions; approving it gives both sides 0 pts (util.js pesOutcome).
//   Knock-out matches are never forfeited.
// - Tagged "Không thi đấu" matches (-1 result or -1 : -1 awaiting approval) count as played (round can be complete);
//   the reminders list them as a warning (both teams 0 pts), and the day after the max day a notice is posted.
// - Daily auto run: ONLY the GitHub Actions bot (.github/workflows/auto-remind.yml) posts after `time` and sends the
//   "Không thi đấu" forfeits (browsers never do it on their own: an old tab would act on stale data). It claims the
//   day in Firebase (remind/<system>/<YYYY-MM-DD>, create-only rule) so it is posted once a day.
//   Without that Firebase rule the lock is state.autoRemind.last.
// - Bot health: users with the 'remind' permission check the bots' recent runs (public GitHub Actions API, every
//   AR_BOT_EVERY): box on the 🤖 Auto page + ⚠️ on the header button when a bot stopped running or its last run failed.
// - Per round: Normal and High are each posted ONCE (for the current match day), Urgent every day.
//   Posted levels = the day records' `s` {round key: 'level|match day'} (+ season.remind[round].sent without the rule).
// - Rounds without a Slack thread link are NOT posted, but still count as reminded (day record / sent levels).
// - The single webhook URL (⚙️ Setting tab) is only obfuscated (the data file is public): not a real secret.
//   Without thread_ts a webhook posts a new message in its own channel; the thread must be in that channel.
// - The page has 4 tabs: 🔔 Remind and ⚙️ Setting (this file), 📮 Post Round and 📰 PesNews (features/auto-post.js).

var AR_FB = 'https://pes-chat-box-default-rtdb.asia-southeast1.firebasedatabase.app';
var AR_HOOK_RE = /^https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9_\/-]+$/;
var AR_LV = { normal: 'Normal', high: 'High', urgent: 'Urgent', np: '⛔ Not played' };
var AR_NP_DAYS = 3; // ⛔ notice still posted up to N days after the max day (when that day's reminder was already out)
var arDlg = null, arDayInfo = { day: '', st: '', data: null };
// Round rows are read-only until ✏️; edits stay as drafts until 💾 (key 'sid|round' → {date, thread, max, maxAuto}).
var arEdit = {};
// Slack webhook draft while ✏️ editing (null = locked).
var arHookEdit = null;
// Settings draft while ✏️ editing {time, lang, n, h, u, md} (strings; null = locked).
var arSetEdit = null;
// Per-season rule drafts {sid: {own, n, h, u, md}} (strings) while editing; arSShow {sid: 1} = rule box shown.
var arSEdit = {}, arSShow = {};
// Forfeit submissions already tried this session ('sid|key|max') → not re-sent.
var arFfSkip = {};
// Forfeit submissions in flight (promise) → the daily post waits so it can list them as "Không thi đấu".
var arFfP = null;
// Forfeit submissions that failed in the last run ('sid · key: error') → toast here, failed run for the bot.
var arFfErr = [];
// Levels already posted by the daily run: {round key (arHistKey): {'level|match day': day posted}} (Firebase day records).
var arHist = {};

function arL(vi, en){ return typeof crL === 'function' ? crL(vi, en) : vi; }
function arTip(vi, en){ return ' title="' + escapeHtml(arL(vi, en)) + '"'; }
function arCan(){ return typeof hasPerm === 'function' && hasPerm('remind'); }
function arNum(v, d){ v = parseInt(v, 10); return isNaN(v) || v < 0 ? d : Math.min(v, 365); }
function arCfg(){
  var c = (typeof state !== 'undefined' && state && state.autoRemind) || {}, lv = c.lv || {};
  return { on: c.on === true, time: /^\d\d:\d\d$/.test(c.time || '') ? c.time : '09:00',
    lv: { n: arNum(lv.n, 1), h: arNum(lv.h, 3), u: arNum(lv.u, 5) }, md: c.md == null || c.md === '' ? null : arNum(c.md, null),
    hook: c.hook || '', lang: c.lang === 'en' ? 'en' : 'vi', last: c.last || '' };
}
// Daily reminders / Không thi đấu ON for a season (season.autoRemind.on, else the old global switch).
function arRemOn(s){
  var c = s && s.autoRemind;
  return c && typeof c.on === 'boolean' ? c.on : arCfg().on;
}
// Levels {n,h,u} + "Không thi đấu" days of a season: its own rule (season.autoRemind.cfg) or the global settings.
function arSeasonCfg(s, cfg){
  cfg = cfg || arCfg();
  var c = s && s.autoRemind && s.autoRemind.cfg;
  if(!c || typeof c !== 'object') return { own: false, lv: cfg.lv, md: cfg.md };
  return { own: true, lv: { n: arNum(c.n, cfg.lv.n), h: arNum(c.h, cfg.lv.h), u: arNum(c.u, cfg.lv.u) },
    md: c.md == null || c.md === '' ? null : arNum(c.md, null) };
}
function arAnyRemOn(){
  return (typeof amSeasonIds === 'function' ? amSeasonIds() : []).some(function(id){ return arRemOn(state.seasons[id]); });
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
// Channel ID of a Slack message link ('' if none).
function arThreadCh(url){ var m = /\/archives\/([A-Z0-9]+)\/p\d/i.exec(String(url || '')); return m ? m[1].toUpperCase() : ''; }

// ---------- Deleting a Slack message (🗑️) ----------
// A webhook cannot delete → Web API chat.delete with a token of the SAME Slack app (bot xoxb-, chat:write).
// The token stays ONLY in this browser (localStorage), never in the public data file.
var AR_TOK_RE = /^xox[bp]-[A-Za-z0-9-]{10,}$/;
var arTokEdit = null, arDelLink = '';
function arTokKey(){ return 'pesSlackTok@' + PES_SYSTEM_ID; }
function arTok(){ try { return localStorage.getItem(arTokKey()) || ''; } catch(e){ return ''; } }
// Message link → {ch, ts} of THAT message (a reply link: its own ts, not the thread's).
function arMsgRef(url){
  url = String(url || '').trim();
  if(!/^https:\/\/[\w.-]+\.slack\.com\/archives\//i.test(url)) return null;
  var m = /\/archives\/([A-Z0-9]+)\/p(\d{10})(\d{6})/i.exec(url);
  return m ? { ch: m[1].toUpperCase(), ts: m[2] + '.' + m[3] } : null;
}
// → Promise {ok, gone (already deleted), blind (reply not readable)}; rejects with a readable error.
function arSlackDel(url){
  var r = arMsgRef(url), tok = arTok();
  if(!r) return Promise.reject(new Error(arL('Link tin Slack không hợp lệ.', 'Invalid Slack message link.')));
  if(!tok) return Promise.reject(new Error(arL('Chưa có Slack token (tab ⚙️ Setting).', 'No Slack token (⚙️ Setting tab).')));
  var api = 'https://slack.com/api/chat.delete', body = function(){ return new URLSearchParams({ token: tok, channel: r.ch, ts: r.ts }); };
  return fetch(api, { method: 'POST', body: body() }).then(function(res){ return res.json(); }, function(){
    return fetch(api, { method: 'POST', mode: 'no-cors', body: body() }).then(function(){ return { ok: true, blind: true }; });
  }).then(function(j){
    if(j && j.ok) return j;
    var er = (j && j.error) || '?';
    if(er === 'message_not_found') return { ok: true, gone: true };
    var why = {
      cant_delete_message: arL('Token này không được xoá tin này (tin không do app của token đăng).', 'This token may not delete this message (not posted by the token\'s app).'),
      channel_not_found: arL('Không thấy kênh (thêm app vào kênh trước).', 'Channel not found (add the app to the channel first).'),
      not_in_channel: arL('App chưa ở trong kênh.', 'The app is not in the channel.'),
      missing_scope: arL('Token thiếu quyền chat:write.', 'The token lacks the chat:write scope.'),
      invalid_auth: arL('Token sai.', 'Invalid token.'), not_authed: arL('Token sai.', 'Invalid token.'),
      token_revoked: arL('Token đã bị thu hồi.', 'The token was revoked.'), account_inactive: arL('Token đã bị thu hồi.', 'The token was revoked.')
    }[er];
    throw new Error((why ? why + ' ' : '') + '(' + er + ')');
  });
}
// Confirm → delete → toast; done(result) runs after a successful delete (e.g. to clear the saved link).
function arDelUi(url, what, done){
  if(!arMsgRef(url)){ alert(arL('Link tin Slack không hợp lệ (Slack → tin nhắn → ⋮ → Copy link).', 'Invalid Slack message link (Slack → the message → ⋮ → Copy link).')); return; }
  if(!arTok()){ alert(arL('Chưa có Slack token → cài ở tab ⚙️ Setting.', 'No Slack token → set it in the ⚙️ Setting tab.')); return; }
  if(!confirm('🗑️ ' + arL('XOÁ tin này trên Slack?', 'DELETE this Slack message?') + '\n\n' + (what ? what + '\n' : '') + url + '\n\n' +
    arL('Không hoàn tác được. Nếu là tin đầu thread, các trả lời trong thread vẫn còn.', 'This cannot be undone. Deleting a thread\'s first message keeps its replies.'))) return;
  arSlackDel(url).then(function(j){
    toast(j.gone ? '🗑️ ' + arL('Tin đã bị xoá từ trước', 'The message was already deleted')
      : j.blind ? '🗑️ ' + arL('Đã gửi lệnh xoá (không đọc được phản hồi) — kiểm tra lại trên Slack', 'Delete sent (reply not readable) — check Slack')
      : '🗑️ ' + arL('Đã xoá tin trên Slack', 'Slack message deleted'));
    if(done) done(j);
    arRender();
  }, function(e){ alert('⚠️ ' + arL('Xoá lỗi: ', 'Delete failed: ') + (e && e.message || e)); });
}
function arSaveTok(){
  if(arTokEdit == null) return true;
  var v = String(arTokEdit).trim(), old = arTok();
  if(v && !AR_TOK_RE.test(v)){ alert(arL('Token phải có dạng xoxb-… (bot token của app Slack có webhook).', 'The token must look like xoxb-… (bot token of the Slack app owning the webhook).')); return false; }
  if(v !== old){
    if(!confirm(v ? arL('Lưu Slack token trên trình duyệt này (không đồng bộ lên cloud)?', 'Save the Slack token in this browser (not synced to the cloud)?')
      : arL('Xoá Slack token khỏi trình duyệt này?', 'Remove the Slack token from this browser?'))) return false;
    try { if(v) localStorage.setItem(arTokKey(), v); else localStorage.removeItem(arTokKey()); } catch(e){ alert(String(e)); return false; }
    toast('💾 ' + arL('Đã lưu', 'Saved'));
  }
  arTokEdit = null;
  return true;
}

// Vietnam time (UTC+7).
function arVn(ts){ return new Date((ts == null ? Date.now() : +ts) + 7 * 3600000); }
function arToday(){ return arVn().toISOString().slice(0, 10); }
function arHHMM(ts){ var d = arVn(ts); return isNaN(d) ? '' : d.toISOString().slice(11, 16); }
function arFmtDate(d){ var p = String(d).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
function arDays(from, to){ return Math.round((Date.parse(to) - Date.parse(from)) / 86400000); }
function arIsDate(v){ return /^\d{4}-\d\d-\d\d$/.test(v || '') ? v : ''; }
function arAddDays(d, n){ return new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10); }
// 'HH:MM' + n minutes ('24:00' = not today any more).
function arAddMin(t, n){
  var p = String(t).split(':'), m = +p[0] * 60 + +p[1] + n;
  return m >= 1440 ? '24:00' : (m < 600 ? '0' : '') + Math.floor(m / 60) + ':' + (m % 60 < 10 ? '0' : '') + m % 60;
}
// Default max day of a round = match day + "Không thi đấu" days of season s (own rule or global; '' when either is missing).
function arAutoMax(date, s){ var md = s ? arSeasonCfg(s).md : arCfg().md; return date && md != null ? arAddDays(date, md) : ''; }

// Match day / Slack thread of a round (season.remind, set here) for the round pickers / headers of the season.
// on = the round is current even without a score yet: a Slack thread link is set or the match day is reached.
function pesRoundMd(s, round){
  var r = (s && s.remind && s.remind[String(round)]) || {}, date = arIsDate(r.date), ts = arThreadTs(r.thread);
  return { date: date, dm: date ? date.slice(8) + '/' + date.slice(5, 7) : '', thread: ts ? String(r.thread).trim() : '',
    on: !!ts || (!!date && date <= arToday()) };
}
// "📅 dd/mm/yyyy · 💬 Slack ↗" ('' when the round has neither).
function pesRoundMdHtml(md){
  if(!md || (!md.date && !md.thread)) return '';
  return '<span class="rd-md">' + (md.date ? '📅 ' + arFmtDate(md.date) : '') + (md.thread ? (md.date ? ' · ' : '') +
    '<a href="' + escapeHtml(md.thread) + '" target="_blank" rel="noopener" title="' + escapeHtml(arL('Mở thread Slack của vòng', 'Open the round\'s Slack thread')) + '">💬 Slack ↗</a>' : '') + '</span>';
}
// Appends the match day / Slack link of round `label` (collectSeasonMatches round label) to a fixtures title element.
function pesRoundMdAppend(el, s, label){
  var h = el && pesRoundMdHtml(pesRoundMd(s, label));
  if(h) el.insertAdjacentHTML('beforeend', ' ' + h);
}

// Pending -1 : -1 ("Không thi đấu") submission of a match (result-submit.js), or null.
function arNpSub(sid, key){
  var sub = typeof rsPending === 'function' ? rsPending(sid, key) : null;
  return sub && (sub.hg < 0 || sub.ag < 0) ? sub : null;
}
// Tagged "Không thi đấu": a -1 result, or a -1 : -1 submission awaiting approval → counts as played for the round.
function arTagged(sid, m){ return m.res ? (m.res.hg < 0 || m.res.ag < 0) : !!arNpSub(sid, m.key); }

// Rounds of a season (play order): progress, pending matches, match day, delay and level.
// tagged = "Không thi đấu" matches (done, listed as a warning in the reminders), tagWait = those awaiting approval.
function arRounds(sid){
  var s = state.seasons[sid], ms;
  if(!s) return [];
  try { ms = collectSeasonMatches(s).filter(function(m){ return m.rest == null; }); } catch(e){ return []; }
  var cfg = arCfg(), scfg = arSeasonCfg(s, cfg), today = arToday(), set = s.remind || {}, order = [], by = {};
  ms.forEach(function(m){
    var g = String(m.round);
    if(!by[g]){ by[g] = []; order.push(g); }
    by[g].push(m);
  });
  return order.map(function(g){
    var list = by[g], r = set[g] || {};
    var tagged = list.filter(function(m){ return arTagged(sid, m); });
    var done = list.filter(function(m){ return m.res || tagged.indexOf(m) >= 0; }).length;
    var date = arIsDate(r.date), maxSet = arIsDate(r.max), max = maxSet || arAutoMax(date, s);
    var delay = date ? arDays(date, today) : null, L = scfg.lv;
    var lv = delay == null ? null : delay >= L.u ? 'urgent' : delay >= L.h ? 'high' : delay >= L.n ? 'normal' : null;
    var ts = arThreadTs(r.thread), pending = list.filter(function(m){ return !m.res && tagged.indexOf(m) < 0; });
    // Current round: ≥1 score OR a Slack thread link OR match day reached (pesRoundMd), and not finished.
    // overdue: past the max day → np = its unplayed matches that can take -1 : -1 (no knock-out).
    return { sid: sid, s: s, round: g, list: list, total: list.length, done: done,
      live: (done > 0 || !!ts || (!!date && date <= today)) && done < list.length, finished: done === list.length,
      pending: pending, date: date, delay: delay, level: lv, max: max, maxSet: maxSet, maxAuto: !maxSet && !!max,
      overdue: !!max && today > max && pending.length > 0,
      np: pending.filter(function(m){ return !m.ko && pesNpKey(m.key); }),
      tagged: tagged, tagWait: tagged.filter(function(m){ return !m.res; }),
      hook: arDec(cfg.hook), thread: r.thread || '', ts: ts };
  });
}

// Day (dd/mm) the daily run already posted level `lv` for the round's current match day ('' = not yet).
function arHistKey(sid, round){ return String(sid + '|' + round).replace(/[.#$\[\]\/]/g, '_'); }
function arSentDay(x, lv){
  var ref = lv === 'np' ? x.max : x.date; // ⛔ notice: once per max day
  if(!ref) return '';
  var h = arHist[arHistKey(x.sid, x.round)], day = h && h[lv + '|' + ref];
  if(!day){
    var st = ((x.s.remind || {})[x.round] || {}).sent, v = st && st[lv];
    day = v && String(v).indexOf(ref + '|') === 0 ? String(v).slice(ref.length + 1) : '';
  }
  return day ? day.slice(8) + '/' + day.slice(5, 7) : '';
}
// Due for the daily run: Normal / High only if not posted yet for this match day, Urgent every day.
function arDue(x){ return !!(x.live && x.level && x.pending.length && (x.level === 'urgent' || !arSentDay(x, x.level))); }
// Loads the posted levels from all day records → 'ok' | 'denied' (rule missing: season.remind[].sent only); rejects on network error.
function arLoadHist(){
  return fetch(AR_FB + '/remind/' + arSysKey() + '.json', { cache: 'no-store' }).then(function(r){
    if(r.status === 401 || r.status === 403) return 'denied';
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json().then(function(d){
      var h = {};
      Object.keys(d || {}).forEach(function(day){
        var s = d[day] && d[day].s;
        if(s && typeof s === 'object') Object.keys(s).forEach(function(k){ (h[k] = h[k] || {})[s[k]] = day; });
      });
      arHist = h;
      return 'ok';
    });
  });
}
// {round key: 'level|match day'} of the posted jobs (stored in the day record).
function arSentMap(jobs){
  var m = {};
  jobs.forEach(function(x){
    var ref = x.level === 'np' ? x.max : x.date;
    if(ref && AR_LV[x.level]) m[arHistKey(x.sid, x.round)] = x.level + '|' + ref;
  });
  return m;
}
// After a daily post: remember the levels (inState = no Firebase rule → season.remind[round].sent, synced by cloud writers).
function arMarkSent(jobs, day, inState){
  var m = arSentMap(jobs);
  Object.keys(m).forEach(function(k){ (arHist[k] = arHist[k] || {})[m[k]] = day; });
  if(inState) jobs.forEach(function(x){
    var ref = x.level === 'np' ? x.max : x.date;
    if(!ref || x.level === 'urgent') return;
    var st = Object.assign({}, ((x.s.remind || {})[x.round] || {}).sent);
    st[x.level] = ref + '|' + day;
    arSetRound(x.s, x.round, 'sent', st);
  });
}

// Rounds to remind now (webhook set):
// - in progress, with a match day, late enough → unplayed matches (+ the "Không thi đấu" ones as a warning);
//   daily = the auto run: seasons ON only, Normal / High once per match day, Urgent every day (arDue); manual send = all;
// - after the max day with tagged matches (round may now be complete) → "Không thi đấu" notice only: daily = once,
//   first run within AR_NP_DAYS days after the max day; manual send = the day after the max day.
function arJobs(daily){
  var out = [], today = arToday();
  (typeof amSeasonIds === 'function' ? amSeasonIds() : []).forEach(function(sid){
    if(daily && !arRemOn(state.seasons[sid])) return;
    arRounds(sid).forEach(function(x){
      if(!x.hook) return;
      if(x.live && x.level && x.pending.length){ if(!daily || arDue(x)) out.push(x); }
      else if(x.tagged.length && x.max && (daily
        ? today > x.max && today <= arAddDays(x.max, AR_NP_DAYS) && !arSentDay(x, 'np') // first daily run after the max day
        : arAddDays(x.max, 1) === today)){ x.level = 'np'; out.push(x); }
    });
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
// Format (Slack mrkdwn):  <icon> *[Type] (<match day>) (<delay>)*   ← bold
//                         🏆 <season> · <round>
//                         ⚽ <home>   |  vs <away>                   ← 2-column grid (Block Kit fields)
function arParts(x, level){
  var en = arCfg().lang === 'en', t = x.s.teams || [];
  var nm = function(i){ return arSlackEsc(t[i] || ('#' + (i + 1))); };
  // Player tag: <@ID> when a Slack ID is set (Slack shows the name and notifies), else the plain name.
  var tag = function(i){ var id = slackIdOf(t[i]); return id ? '<@' + id + '>' : '*' + nm(i) + '*'; };
  var icon = { normal: '🔔', high: '⚠️', urgent: '🚨', np: '⛔' }[level];
  var delay = x.delay == null ? '' : x.delay > 0 ? (en ? x.delay + ' day(s) late' : 'trễ ' + x.delay + ' ngày') : (en ? 'on schedule' : 'đúng lịch');
  var np = (x.tagged || []).map(function(m){ return [tag(m.home), tag(m.away)]; });
  return {
    head: level === 'np'
      ? icon + ' *[' + (en ? 'Not played' : 'Không thi đấu') + ']' + (x.max ? ' (' + (en ? 'max day ' : 'hạn ') + arFmtDate(x.max) + ')' : '') + '*'
      : icon + ' *[' + AR_LV[level] + ']' + (x.date ? ' (' + arFmtDate(x.date) + ')' : '') + (delay ? ' (' + delay + ')' : '') + '*',
    where: '🏆 *' + arSlackEsc(x.s.name || x.sid) + '* · ' + arSlackEsc(x.round),
    pairs: level === 'np' ? [] : x.pending.map(function(m){ return [tag(m.home), tag(m.away)]; }),
    // "Không thi đấu" warning: these matches are ruled -1 : -1, no points for either side.
    np: np,
    npHead: np.length ? '⛔ *' + (en ? 'Not played — ruled -1 : -1, no points for either team:' : 'Không thi đấu — bị xử -1 : -1, 2 đội không có điểm:') + '*' : ''
  };
}
// Lines of the message body (mrkdwn); quote = '> ' prefix for the plain-text fallback.
function arLines(p, quote){
  var q = quote ? '> ' : '';
  var rows = p.pairs.map(function(v){ return q + '⚽ ' + v[0] + '  vs  ' + v[1]; });
  if(p.np.length) rows = rows.concat(rows.length ? [''] : [], [p.npHead], p.np.map(function(v){ return q + '🚫 ' + v[0] + '  -1 : -1  ' + v[1]; }));
  return rows;
}
// Plain text (notification fallback + confirm preview).
function arMessage(x, level){
  var p = arParts(x, level);
  return [p.head, p.where].concat(arLines(p, true)).join('\n');
}
// Block Kit: ONE section, one match per line ("⚽ A  vs  B" — compact, no column gap/split),
// expand:true → Slack never collapses it behind "Show more".
function arBlocks(x, level){
  var p = arParts(x, level);
  return [{ type: 'section', expand: true, text: { type: 'mrkdwn', text: [p.head, p.where, ''].concat(arLines(p)).join('\n') } }];
}

// Slack incoming webhook: form-encoded `payload` (simple request, no CORS preflight; reply is opaque).
// thread_ts → posted as a reply in the round's thread.
function arPost(hook, text, ts, blocks){
  if(!AR_HOOK_RE.test(hook)) return Promise.reject(new Error('invalid webhook'));
  var p = { text: text };
  if(blocks) p.blocks = blocks;
  if(ts) p.thread_ts = ts;
  return fetch(hook, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ payload: JSON.stringify(p) }) });
}
// Rounds without a thread link are skipped (not posted) but still count as sent by the caller (skip).
function arSend(jobs){
  var res = { ok: 0, skip: 0, fail: [] };
  return jobs.reduce(function(p, x){
    return p.then(function(){
      if(!x.ts){ res.skip++; return; }
      var lv = x.level || (x.pending.length ? 'normal' : 'np');
      return arPost(x.hook, arMessage(x, lv), x.ts, arBlocks(x, lv)).then(function(){ res.ok++; },
        function(e){ res.fail.push(x.round + ': ' + (e && e.message || e)); });
    });
  }, Promise.resolve()).then(function(){ return res; });
}

// ---------- Once-a-day lock (Firebase) ----------
function arSysKey(){ return String(PES_SYSTEM_ID).replace(/[.#$\[\]\/]/g, '_'); }
function arDayUrl(day){ return AR_FB + '/remind/' + arSysKey() + '/' + day + '.json'; }
function arGetDay(day){
  return fetch(arDayUrl(day), { cache: 'no-store' }).then(function(r){
    if(r.status === 401 || r.status === 403) return { denied: true };
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json().then(function(d){ return { data: d }; });
  });
}
// → 'ok' (this browser posts) | 'taken' (already done today) | 'denied' (rule missing)
function arClaim(day, jobs){
  var n = jobs.length;
  return arGetDay(day).then(function(g){
    if(g.denied) return 'denied';
    if(g.data){ arDayInfo = { day: day, st: 'data', data: g.data }; return 'taken'; }
    var by = (authSession() || {}).u || '?';
    return fetch(arDayUrl(day), { method: 'PUT', body: JSON.stringify({ by: by, ts: { '.sv': 'timestamp' }, n: n, s: arSentMap(jobs) }) }).then(function(r){
      if(r.ok){ arDayInfo = { day: day, st: 'data', data: { by: by, ts: Date.now(), n: n } }; return 'ok'; }
      if(r.status === 401 || r.status === 403) return arGetDay(day).then(function(g2){
        if(g2.data){ arDayInfo = { day: day, st: 'data', data: g2.data }; return 'taken'; }
        return 'denied';
      });
      throw new Error('HTTP ' + r.status);
    });
  });
}

// Auto Remind ON + past the max day: unplayed matches → a -1 : -1 ("Không thi đấu") submission awaiting
// approval (result-submit.js). Skipped when the match already has a pending submission, or when a forfeit
// for the same max day was sent before (rejected with "Cho gửi lại" → not re-sent until the max day changes).
function arFfSent(sid, key, max){
  var subs = RS_SUBS[rsFbKey(sid)] || {}, p = rsFbKey(key) + '~';
  return Object.keys(subs).some(function(k){ return k.indexOf(p) === 0 && subs[k] && subs[k].ff === max; });
}
function arForfeit(){
  if(!arAnyRemOn() || typeof rsSend !== 'function' || RS_STATE !== 'ok' || !authSession()) return -1;
  var jobs = [];
  (typeof amSeasonIds === 'function' ? amSeasonIds() : []).forEach(function(sid){
    if(!rsOpenSeason(state.seasons[sid]) || !arRemOn(state.seasons[sid])) return;
    arRounds(sid).forEach(function(x){
      if(!x.overdue) return;
      x.np.forEach(function(m){
        var k = sid + '|' + m.key + '|' + x.max;
        if(arFfSkip[k] || rsPending(sid, m.key) || arFfSent(sid, m.key, x.max)) return;
        arFfSkip[k] = 1;
        jobs.push({ sid: sid, key: m.key, round: x.round, max: x.max });
      });
    });
  });
  if(!jobs.length) return 0;
  var ok = 0, where = [];
  arFfErr = [];
  arFfP = jobs.reduce(function(p, j){
    return p.then(function(){
      return rsSend(j.sid, j.key, PES_NP, PES_NP, { by: '🤖 Auto Remind', ff: j.max }).then(function(){
        ok++;
        if(where.indexOf(j.round) < 0) where.push(j.round);
      }, function(e){
        console.warn('Auto Remind: forfeit submission failed', j.sid, j.key, e);
        arFfErr.push(j.sid + ' · ' + j.key + ': ' + (e && e.message || e));
        delete arFfSkip[j.sid + '|' + j.key + '|' + j.max]; // retried on the next run
      });
    });
  }, Promise.resolve()).then(function(){
    arFfP = null;
    if(ok && (arCan() || canApproveResults()))
      toast('🚫 ' + arL('Không thi đấu (quá ngày tối đa): đã gửi ', 'Not played (past the max day): submitted ') + ok +
        arL(' kết quả -1 : -1 chờ duyệt', ' -1 : -1 result(s) for approval') + ' (' + where.join(', ') + ')');
    if(arFfErr.length && (arCan() || canApproveResults()))
      toast('⚠️ ' + arL('Không gửi được -1 : -1 (Không thi đấu): ', 'Could not submit -1 : -1 (Not played): ') + arFfErr.join(' | '));
    arRender();
  });
  return jobs.length;
}

// ---------- UI ----------
function arSyncBtn(){
  var b = document.getElementById('btnAutoRemind');
  if(!b) return;
  // ON = any season's daily reminders / auto post / PesNews, or PesNews into the Weekly thread.
  var on = arAnyRemOn() || !!(typeof state !== 'undefined' && state && state.autoRemind && state.autoRemind.wkNews && state.autoRemind.wkNews.on) || Object.keys((typeof state !== 'undefined' && state && state.seasons) || {}).some(function(id){
    var s = state.seasons[id] || {};
    return !!((s.autoPost && s.autoPost.on) || (s.autoNews && s.autoNews.on));
  });
  var bad = arCan() ? arBotIssues() : [];
  // Header bar is icon-only: ON/OFF shows as the green/red border, the state goes into the tooltip.
  var txt = '🤖' + (bad.length ? '⚠️' : '');
  if(b.textContent !== txt) b.textContent = txt;
  b.classList.toggle('ar-on', on);
  b.classList.toggle('ar-off', !on);
  b.classList.toggle('ar-bad', bad.length > 0);
  b.title = '🤖 Auto ' + (on ? 'ON' : 'OFF') + ' — ' + arL('Slack tự động: nhắc lịch, post vòng, PesNews', 'Slack automation: reminders, round posts, PesNews') +
    bad.map(function(x){ return '\n⚠️ ' + x.b.name + ': ' + x.msg; }).join('');
}

// ---------- Bot health (GitHub Actions runs, public API) ----------
// max = minutes without a run before the bot counts as stopped (runs every 10-15 min; GitHub may delay some).
var AR_BOTS = [
  { wf: 'auto-remind.yml', name: '🤖 Auto (Slack)', max: 60 },
  { wf: 'auto-approve.yml', name: '✅ Auto approve', max: 45 }
];
var AR_BOT_EVERY = 15 * 60000;
// at = last check (ms), err = check failed (network / API limit: says nothing about the bots), bots = {wf: arBotSum}.
var arBot = { at: 0, busy: false, err: '', bots: {} };
function arBotRepo(){ return (typeof CLOUD_CONFIG !== 'undefined' ? CLOUD_CONFIG.owner + '/' + CLOUD_CONFIG.repo : 'hoduytinh/marvell_pes'); }
function arBotUrl(wf){ return 'https://github.com/' + arBotRepo() + '/actions' + (wf ? '/workflows/' + wf : ''); }
// Runs (newest first) → {last: start of the latest run, done: latest finished run {ts, ok, c, url}, fails: failed runs in a row}.
// Cancelled / skipped runs (superseded in the concurrency queue) are ignored.
function arBotSum(runs){
  var done = null, fails = 0, stop = false;
  runs.forEach(function(r){
    if(stop || r.status !== 'completed' || r.conclusion === 'cancelled' || r.conclusion === 'skipped') return;
    var ok = r.conclusion === 'success' || r.conclusion === 'neutral';
    if(!done) done = { ts: Date.parse(r.updated_at), ok: ok, c: r.conclusion, url: r.html_url };
    if(ok) stop = true; else fails++;
  });
  return { last: runs[0] ? Date.parse(runs[0].created_at) : 0, run: runs[0] ? runs[0].status !== 'completed' : false, done: done, fails: fails };
}
function arBotIssue(b){
  var s = arBot.bots[b.wf];
  if(!s) return '';
  if(!s.last || Date.now() - s.last > b.max * 60000)
    return arL('không chạy', 'not running') + (s.last ? ' ' + arL('từ ', 'since ') + arAgo(s.last) : '');
  if(s.done && !s.done.ok) return arL('lần chạy gần nhất bị lỗi', 'latest run failed') + (s.fails > 1 ? ' (' + s.fails + arL(' lần liên tiếp)', ' in a row)') : '');
  return '';
}
function arBotIssues(){
  return AR_BOTS.map(function(b){ return { b: b, msg: arBotIssue(b) }; }).filter(function(x){ return x.msg; });
}
// "HH:MM (n phút trước)" in Vietnam time (+ the date when not today).
function arAgo(ts){
  var m = Math.max(0, Math.round((Date.now() - ts) / 60000)), d = arVn(ts).toISOString().slice(0, 10);
  return (d === arToday() ? '' : arFmtDate(d) + ' ') + arHHMM(ts) + ' (' +
    (m < 60 ? m + arL(' phút trước', ' min ago') : m < 2880 ? Math.round(m / 60) + arL(' giờ trước', ' h ago') : Math.round(m / 1440) + arL(' ngày trước', ' days ago')) + ')';
}
// Reads the recent runs of each bot (PAT if this browser has one: higher API limit; a rejected PAT → retried without).
function arBotCheck(force){
  if(arBot.busy || !arCan() || (!force && Date.now() - arBot.at < AR_BOT_EVERY - 5000)) return;
  arBot.busy = true;
  var pat = typeof CloudSync !== 'undefined' && CloudSync.pat;
  var get = function(wf, auth){
    var h = { Accept: 'application/vnd.github+json' };
    if(auth) h.Authorization = 'Bearer ' + pat;
    return fetch('https://api.github.com/repos/' + arBotRepo() + '/actions/workflows/' + wf + '/runs?per_page=10&exclude_pull_requests=true',
      { headers: h, cache: 'no-store' }).then(function(r){
      if(r.status === 401 && auth) return get(wf, false);
      if(r.status === 403 || r.status === 429) throw new Error(arL('GitHub API tạm hết lượt gọi', 'GitHub API rate limit'));
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  };
  Promise.all(AR_BOTS.map(function(b){ return get(b.wf, !!pat); })).then(function(all){
    var bots = {};
    all.forEach(function(j, i){ bots[AR_BOTS[i].wf] = arBotSum((j && j.workflow_runs) || []); });
    arBot.bots = bots;
    arBot.err = '';
  }, function(e){ arBot.err = String(e && e.message || e); }).then(function(){
    arBot.at = Date.now();
    arBot.busy = false;
    // New problem → one toast (same problem not repeated this session).
    var bad = arBotIssues(), sig = bad.map(function(x){ return x.b.wf + ':' + x.msg.replace(/\(.*\)/, ''); }).join('|');
    var seen = ''; try { seen = sessionStorage.getItem('pesArBotWarn') || ''; } catch(e){}
    if(sig && sig !== seen) toast('⚠️ ' + bad.map(function(x){ return x.b.name + ': ' + x.msg; }).join(' · ') + arL(' → xem trang 🤖 Auto', ' → see the 🤖 Auto page'));
    try { sessionStorage.setItem('pesArBotWarn', sig); } catch(e){}
    arRender();
  });
}
function arBotHtml(){
  var rows = AR_BOTS.map(function(b){
    var s = arBot.bots[b.wf], msg = arBotIssue(b), st;
    if(!s) st = arBot.err ? '❔' : '⏳ …';
    else st = (msg ? '<b class="ar-bot-bad">⚠️ ' + escapeHtml(msg) + '</b> · ' : '✅ ') +
      (s.run ? arL('đang chạy', 'running') : s.last ? arL('chạy lúc ', 'ran at ') + arAgo(s.last) : arL('chưa chạy lần nào', 'never ran')) +
      (s.done && !s.done.ok ? ' · <a href="' + escapeHtml(s.done.url) + '" target="_blank" rel="noopener">' + arL('xem log lỗi', 'see the error log') + ' ↗</a>' : '');
    return '<div><a href="' + escapeHtml(arBotUrl(b.wf)) + '" target="_blank" rel="noopener"' + arTip('Lịch sử chạy trên GitHub Actions', 'Run history on GitHub Actions') + '>' +
      escapeHtml(b.name) + '</a>: ' + st + '</div>';
  }).join('');
  return '<div class="ar-status ar-bot' + (arBotIssues().length ? ' ar-bot-warn' : '') + '">' +
    '<div class="ar-bot-head">🩺 ' + arL('Tình trạng bot', 'Bot health') +
      (arBot.at ? ' <small class="muted">· ' + arL('kiểm tra lúc ', 'checked at ') + arHHMM(arBot.at) + '</small>' : '') +
      ' <button type="button" class="ghost" data-ar-bot-chk' + (arBot.busy ? ' disabled' : '') + arTip('Kiểm tra lại ngay', 'Check again now') + '>🔄</button></div>' +
    rows + (arBot.err ? '<div class="muted">⚠️ ' + arL('Không kiểm tra được: ', 'Check failed: ') + escapeHtml(arBot.err) + '</div>' : '') + '</div>';
}

function arStatusHtml(cfg){
  var today = arToday(), d = arDayInfo.day === today ? arDayInfo : { st: '' }, s;
  if(d.st === 'data' && d.data)
    s = '✅ ' + arL('Hôm nay đã tự động gửi', 'Auto-sent today') + (d.data.ts ? ' ' + arL('lúc ', 'at ') + arHHMM(d.data.ts) : '') +
      ' · ' + escapeHtml(String(d.data.by || '?')) + (d.data.n ? ' · ' + d.data.n + arL(' vòng', ' round(s)') : '');
  else if(d.st === 'denied' && cfg.last === today)
    s = '✅ ' + arL('Hôm nay đã tự động gửi.', 'Auto-sent today.');
  else if(d.st === 'none' || d.st === 'denied')
    s = arAnyRemOn() ? '⏳ ' + arL('Hôm nay chưa gửi — bot GitHub sẽ gửi sau ', 'Not sent today — the GitHub bot posts after ') + cfg.time +
        arL(' (chỉ bot gửi, trình duyệt không tự gửi)', ' (only the bot posts, browsers never do)')
      : '⏸️ ' + arL('Nhắc tự động đang tắt ở mọi giải', 'Daily reminders are off for every season');
  else if(d.st === 'err') s = '⚠️ ' + arL('Không đọc được trạng thái hôm nay (mạng).', 'Cannot read today\'s status (network).');
  else s = '⏳ …';
  return '<div class="ar-status">📅 ' + arL('Hôm nay ', 'Today ') + arFmtDate(today) + ' · ' + arL('giờ VN ', 'Vietnam time ') + arHHMM() + '<br>' + s + '</div>';
}

function arLevelHtml(x){
  var off = function(t){ return '<span class="ar-lv ar-lv-off">' + t + '</span>'; };
  if(x.overdue || (x.finished && x.tagged.length)){
    var n = x.tagged.length + x.np.length, nw = x.tagWait.length;
    return '<span class="ar-lv ar-lv-np">⛔ ' + (n ? arL('Không thi đấu', 'Not played') + ' (' + n + ')' +
      (nw ? ' · ' + nw + arL(' chờ duyệt', ' awaiting approval') : '') : arL('Quá ngày tối đa', 'Past max day')) + '</span>';
  }
  if(!x.live) return off(arL('Chưa bắt đầu', 'Not started'));
  if(!x.date) return off(arL('Chưa có ngày', 'No match day'));
  if(!x.level) return off(x.delay < 0 ? arL('Còn ', 'In ') + (-x.delay) + arL(' ngày', ' day(s)') : arL('Chưa tới mức nhắc', 'Not due yet') + (x.delay > 0 ? ' (' + arL('trễ ', '') + x.delay + arL(' ngày', ' day(s) late') + ')' : ''));
  var sent = x.level === 'urgent' ? '' : arSentDay(x, x.level);
  return '<span class="ar-lv ar-lv-' + x.level + '">' + AR_LV[x.level] + ' · ' +
    (x.delay > 0 ? arL('trễ ' + x.delay + ' ngày', x.delay + ' day(s) late') : arL('hôm nay', 'today')) + '</span>' +
    (x.level === 'urgent' ? ' <small class="muted">' + arL('nhắc mỗi ngày', 'daily') + '</small>'
      : sent ? ' <small class="muted">✅ ' + arL('đã nhắc ', 'reminded ') + sent + '</small>' : '');
}

// Seasons opened on the page {key: 1} (in memory): every season starts collapsed each time the page opens.
var arOpen = {};
function arIsOpen(k){ return !!arOpen[k]; }
function arSetOpen(k, open){ if(open) arOpen[k] = 1; else delete arOpen[k]; }

function arSeasonHtml(sid){
  var rows = arRounds(sid).filter(function(x){ return !x.finished || x.tagWait.length; });
  if(!rows.length) return '';
  var s = state.seasons[sid], live = 0, due = 0, np = 0, editing = false;
  rows.forEach(function(x){
    if(x.live) live++;
    if(arDue(x)) due++;
    np += x.tagged.length + (x.overdue ? x.np.length : 0);
    if(arEdit[sid + '|' + x.round]) editing = true;
  });
  var open = editing || !!arSEdit[sid] || arIsOpen(sid), own = arSeasonCfg(s).own;
  var pill = function(cls, t){ return ' <span class="ar-lv ar-lv-' + cls + '">' + t + '</span>'; };
  // Auto post planned days (📮 Post Round) of rounds without a match day yet.
  var plan = typeof apPlanMap === 'function' ? apPlanMap(sid) : {}, on = arRemOn(s);
  return '<details class="ar-season" data-ar-fold="' + escapeHtml(sid) + '"' + (open ? ' open' : '') + '><summary class="ar-sname">🏆 ' + escapeHtml(s.name || sid) +
    ' <small class="muted">' + rows.length + arL(' vòng chưa xong', ' unfinished round(s)') + '</small>' +
    (on ? pill('normal', '🟢 Auto') : ' <span class="ar-lv ar-lv-off">🔴 Auto OFF</span>') +
    (own ? ' <span class="ar-lv ar-lv-off">⚙️ ' + arL('Quy tắc riêng', 'Own rule') + '</span>' : '') +
    (live ? pill('normal', '⏳ ' + live + arL(' đang đá', ' in progress')) : '') +
    (due ? pill('high', '🔔 ' + due + arL(' cần nhắc', ' to remind')) : '') +
    (np ? pill('np', '⛔ ' + np) : '') + '</summary>' +
    '<div class="ar-grid"><button type="button" class="ar-toggle ap-toggle' + (on ? ' on' : '') + '" data-ar-stoggle data-ar-sid="' + escapeHtml(sid) + '">' +
      (on ? '🟢 ' + arL('Nhắc tự động hằng ngày: BẬT', 'Daily reminders: ON') : '🔴 ' + arL('Nhắc tự động hằng ngày: TẮT', 'Daily reminders: OFF')) + '</button>' +
      '<button type="button" class="ar-sset-btn' + (own ? ' on' : '') + (arSShow[sid] || arSEdit[sid] ? ' open' : '') + '" data-ar-sset-show data-ar-sid="' + escapeHtml(sid) + '"' +
        arTip(own ? 'Giải này đang chạy theo quy tắc riêng — bấm để xem / sửa' : 'Chưa cài — đang dùng chung cài đặt ở trên. Bấm để cài quy tắc riêng',
          own ? 'This season follows its own rule — click to view / edit' : 'Not set — uses the shared settings above. Click to set an own rule') +
        '>⚙️ ' + arL('Quy tắc riêng', 'Own rule') + (arSShow[sid] || arSEdit[sid] ? ' ▴' : ' ▾') + '</button></div>' +
    (arSShow[sid] || arSEdit[sid] ? arSeasonSetHtml(sid) : '') +
    '<div class="ar-scroll"><table class="ar-table"><thead><tr><th>' + arL('Vòng', 'Round') + '</th><th>' + arL('Đã đá', 'Played') + '</th><th>' +
    arL('Ngày thi đấu (giờ VN)', 'Match day (Vietnam)') + '</th><th>' + arL('Ngày tối đa', 'Max day') + '</th><th>' + arL('Link thread Slack', 'Slack thread link') + '</th><th>' + arL('Mức nhắc', 'Level') + '</th><th></th></tr></thead><tbody>' +
    rows.map(function(x){
      var a = ' data-ar-sid="' + escapeHtml(sid) + '" data-ar-round="' + escapeHtml(x.round) + '"', key = escapeHtml(sid + '|' + x.round);
      var ed = arEdit[sid + '|' + x.round], dis = ed ? '' : ' disabled';
      var dv = ed ? ed.date : x.date, tv = ed ? ed.thread : x.thread, mv = ed ? ed.max : x.max, ma = ed ? ed.maxAuto : x.maxAuto;
      var tip = function(vi, en){ return ' title="' + escapeHtml(arL(vi, en)) + '"'; };
      return '<tr class="' + (x.live ? 'ar-live' : 'ar-todo') + (ed ? ' ar-editing' : '') + '"><td>' + (x.live ? '⏳ ' : '⚪ ') + escapeHtml(x.round) + '</td>' +
        '<td>' + x.done + '/' + x.total + '</td>' +
        '<td><input type="date" data-ar-rdate' + a + dis + ' data-ar-key="d|' + key + '" value="' + escapeHtml(dv) + '">' +
          (!dv && plan[x.round] ? ' <small class="muted"' + tip('📮 Post Round: ngày tự động post (= ngày thi đấu)', '📮 Post Round: auto post day (= match day)') + '>📮 ' +
            plan[x.round].slice(8) + '/' + plan[x.round].slice(5, 7) + '</small>' : '') + '</td>' +
        '<td><input type="date" data-ar-rmax' + a + dis + (ma ? ' class="ar-auto"' : '') + ' data-ar-key="m|' + key + '" value="' + escapeHtml(mv) + '"' +
          tip('Qua ngày này mà chưa đá → Không thi đấu (gửi -1 : -1 chờ duyệt). Nghiêng = tự động (ngày thi đấu + số ngày "Không thi đấu"); xoá trống = quay về tự động',
            'Unplayed after this day → Not played (-1 : -1 submitted for approval). Italic = automatic (match day + "Not played" days); clear = back to automatic') + '></td>' +
        '<td><div class="ar-thread"><input type="url" spellcheck="false" class="ar-hook" data-ar-rthread' + a + dis + ' data-ar-key="t|' + key +
          '" placeholder="' + escapeHtml(arL('(trống = không post nhắc nhở)', '(empty = no reminder posted)')) + '" value="' + escapeHtml(tv) + '">' +
          (x.ts ? '<a href="' + escapeHtml(x.thread) + '" target="_blank" rel="noopener"' + tip('Mở thread', 'Open thread') + '>↗</a>' : '') + '</div></td>' +
        '<td>' + arLevelHtml(x) + '</td>' +
        '<td class="ar-act">' + (ed
          ? '<button type="button" class="primary" data-ar-save' + a + tip('Lưu ngày + link thread', 'Save days + thread link') + '>💾</button>' +
            '<button type="button" class="ghost" data-ar-cancel' + a + tip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
          : '<button type="button" class="ghost" data-ar-edit' + a + tip('Sửa ngày / link thread', 'Edit days / thread link') + '>✏️</button>' +
            '<button type="button" class="ghost" data-ar-send1' + a + (x.hook && x.ts && (x.pending.length || x.tagged.length) ? '' : ' disabled') +
              (x.ts ? tip('Gửi nhắc vòng này ngay', 'Send this round\'s reminder now') : tip('Chưa có link thread → không post', 'No thread link → nothing is posted')) + '>📣</button>') + '</td></tr>';
    }).join('') + '</tbody></table></div></details>';
}

// Own rule of a season: unticked = greyed inputs showing the global levels / "Không thi đấu";
// ticking (or ✏️) opens a draft, 💾 saves season.autoRemind.cfg (unticked + 💾 = back to the global settings).
function arSeasonSetHtml(sid){
  var s = state.seasons[sid], cfg = arCfg(), sc = arSeasonCfg(s, cfg), ed = arSEdit[sid], own = ed ? ed.own : sc.own;
  var a = ' data-ar-sid="' + escapeHtml(sid) + '"', live = ed && ed.own;
  var val = function(k){
    if(live) return ed[k];
    var c = own ? sc : cfg;
    return k === 'md' ? (c.md == null ? '' : c.md + '') : c.lv[k] + '';
  };
  var num = function(k, lbl, cls, cmp){
    return '<label><span class="ar-lv ar-lv-' + cls + '">' + lbl + '</span> ' + cmp + ' <input type="number" min="0" max="365" class="ar-num" data-ar-sf="' + k + '"' + a +
      ' data-ar-key="s|' + escapeHtml(sid) + '|' + k + '"' + (live ? '' : ' disabled') + (k === 'md' ? ' placeholder="' + arL('tắt', 'off') + '"' : '') +
      ' value="' + escapeHtml(val(k)) + '"> ' + arL('ngày', 'day(s)') + '</label>';
  };
  var late = arL('trễ ≥', 'late ≥');
  return '<div class="ar-grid ar-setbox ar-sset' + (ed ? ' ar-editing' : '') + (own ? '' : ' ar-sset-off') + '">' +
    '<label class="ar-sset-own"' + arTip('Bỏ tick = dùng chung cài đặt mức nhắc / Không thi đấu ở trên. Tick + điền số + 💾 = giải này chạy theo quy tắc riêng.',
      'Unticked = uses the shared level / Not played settings above. Tick + fill in + 💾 = this season follows its own rule.') + '><input type="checkbox" data-ar-sown' + a +
      (own ? ' checked' : '') + '> ⚙️ ' + arL('Quy tắc riêng cho giải này', 'Own rule for this season') + '</label>' +
    num('n', 'Normal', 'normal', late) + num('h', 'High', 'high', late) + num('u', 'Urgent', 'urgent', late) +
    num('md', '⛔ ' + arL('Không thi đấu', 'Not played'), 'np', arL('trễ >', 'late >')) +
    '<span class="ar-setact">' + (ed
      ? '<button type="button" class="primary" data-ar-sset-save' + a + arTip('Lưu quy tắc của giải', 'Save the season rule') + '>💾</button>' +
        '<button type="button" class="ghost" data-ar-sset-cancel' + a + arTip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
      : own ? '<button type="button" class="ghost" data-ar-sset-edit' + a + arTip('Sửa quy tắc riêng', 'Edit the own rule') + '>✏️</button>' : '') + '</span></div>';
}

// 💾 of a season rule draft: validates, lists old → new, confirms (+ rounds a new "Không thi đấu" makes overdue).
function arSaveSeasonSet(sid){
  var d = arSEdit[sid], s = state.seasons[sid];
  if(!d || !s) return true;
  var cfg = arCfg(), old = arSeasonCfg(s, cfg), today = arToday(), nw, ch = [], warn = [], hit = [];
  if(d.own){
    var bad = ['n', 'h', 'u', 'md'].filter(function(k){ var v = String(d[k]).trim(); return v !== '' && arNum(v, -1) < 0; });
    if(bad.length || ['n', 'h', 'u'].some(function(k){ return String(d[k]).trim() === ''; })){
      alert(arL('Số ngày phải là số nguyên từ 0 đến 365 (chỉ "Không thi đấu" được để trống = tắt).',
        'Days must be whole numbers 0-365 (only "Not played" may be empty = off).'));
      return false;
    }
    nw = { own: true, lv: { n: arNum(d.n, 0), h: arNum(d.h, 0), u: arNum(d.u, 0) }, md: String(d.md).trim() === '' ? null : arNum(d.md, 0) };
    if(!(nw.lv.n <= nw.lv.h && nw.lv.h <= nw.lv.u)) warn.push(arL('Mức nhắc nên tăng dần: Normal ≤ High ≤ Urgent.', 'Levels should increase: Normal ≤ High ≤ Urgent.'));
  } else nw = { own: false, lv: cfg.lv, md: cfg.md };
  var mdTxt = function(v){ return v == null ? arL('tắt', 'off') : '> ' + v + arL(' ngày', ' day(s)'); };
  var line = function(lbl, o, n){ if(o !== n) ch.push('• ' + lbl + ': ' + o + '  →  ' + n); };
  var src = function(v){ return v ? arL('riêng', 'own') : arL('dùng chung', 'shared'); };
  line(arL('Quy tắc', 'Rule'), src(old.own), src(nw.own));
  [['n', 'Normal'], ['h', 'High'], ['u', 'Urgent']].forEach(function(p){ line(p[1] + ' ' + arL('trễ ≥', 'late ≥'), old.lv[p[0]] + '', nw.lv[p[0]] + ''); });
  line('⛔ ' + arL('Không thi đấu', 'Not played'), mdTxt(old.md), mdTxt(nw.md));
  if(!ch.length){ delete arSEdit[sid]; return true; }
  if(nw.md != null && nw.md !== old.md && arRemOn(s)) arRounds(sid).forEach(function(x){
    if(!x.maxSet && x.date && x.np.length && arAddDays(x.date, nw.md) < today && !(x.max && x.max < today))
      hit.push('• ' + x.round + ' (' + x.np.length + ')');
  });
  if(hit.length) warn.push(arL('Các vòng sau đã qua ngày tối đa mới → trận chưa đá sẽ được gửi Không thi đấu (-1 : -1) lên chờ duyệt ngay:',
    'These rounds are past the new max day → their unplayed matches will be submitted as Not played (-1 : -1) for approval right away:') + '\n' + hit.join('\n'));
  if(!confirm(arL('Lưu quy tắc nhắc cho ', 'Save the reminder rule of ') + (s.name || sid) + '?\n\n' + ch.join('\n') +
    (warn.length ? '\n\n⚠️ ' + warn.join('\n⚠️ ') : ''))) return false;
  var ar = Object.assign({}, s.autoRemind);
  if(nw.own) ar.cfg = { n: nw.lv.n, h: nw.lv.h, u: nw.lv.u, md: nw.md };
  else delete ar.cfg;
  s.autoRemind = ar;
  saveAll();
  if(hit.length) setTimeout(arForfeit, 300);
  delete arSEdit[sid];
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}

// ⚙️ Setting tab: the Slack webhook shared by Remind / Post Round / PesNews.
function arSetTabHtml(cfg){
  var hk = arDec(cfg.hook), hed = arHookEdit != null;
  return '<div class="ar-grid">' +
      '<div class="ar-wide ar-hookbox' + (hed ? ' ar-editing' : '') + '">Slack webhook <input type="password" autocomplete="off" spellcheck="false" class="ar-hook" data-ar-hook-in data-ar-key="f|hook"' +
        (hed ? '' : ' disabled') + ' placeholder="' + (hed || !hk ? 'https://hooks.slack.com/services/…' : '') + '" value="' + escapeHtml(hed ? arHookEdit : hk) + '">' +
        (hed
          ? '<button type="button" class="primary" data-ar-hook-save' + arTip('Lưu webhook', 'Save webhook') + '>💾</button>' +
            '<button type="button" class="ghost" data-ar-hook-cancel' + arTip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
          : '<span class="ar-lv ' + (hk ? 'ar-lv-normal">✅ ' + arL('Đã cài', 'Set') : 'ar-lv-urgent">⚠️ ' + arL('Chưa có', 'Missing')) + '</span>' +
            '<button type="button" class="ghost" data-ar-hook-edit' + arTip('Sửa webhook', 'Edit webhook') + '>✏️</button>') + '</div>' +
      arTokHtml() +
    '</div>' + (typeof aiSetHtml === 'function' ? aiSetHtml() : '');
}
// Slack token (this browser only) + delete any message by its link.
function arTokHtml(){
  var tk = arTok(), ed = arTokEdit != null;
  return '<div class="ar-wide ar-hookbox' + (ed ? ' ar-editing' : '') + '"' + arTip('Bot token (xoxb-…) của CHÍNH app Slack tạo webhook, quyền chat:write — dùng để xoá tin đã post. Chỉ lưu trên trình duyệt này.',
      'Bot token (xoxb-…) of the SAME Slack app as the webhook, chat:write scope — used to delete posted messages. Kept in this browser only.') + '>' +
      arL('Slack token (xoá tin)', 'Slack token (delete)') + ' <input type="password" autocomplete="off" spellcheck="false" class="ar-hook" data-ar-tok-in data-ar-key="f|tok"' +
      (ed ? '' : ' disabled') + ' placeholder="' + (ed || !tk ? 'xoxb-…' : '') + '" value="' + escapeHtml(ed ? arTokEdit : tk) + '">' +
      (ed
        ? '<button type="button" class="primary" data-ar-tok-save' + arTip('Lưu token', 'Save token') + '>💾</button>' +
          '<button type="button" class="ghost" data-ar-tok-cancel' + arTip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
        : '<span class="ar-lv ' + (tk ? 'ar-lv-normal">✅ ' + arL('Đã cài (máy này)', 'Set (this browser)') : 'ar-lv-off">' + arL('Chưa có', 'Missing')) + '</span>' +
          '<button type="button" class="ghost" data-ar-tok-edit' + arTip('Sửa token', 'Edit token') + '>✏️</button>') + '</div>' +
    '<div class="ar-wide ar-hookbox">🗑️ ' + arL('Xoá tin Slack theo link', 'Delete a Slack message by link') +
      ' <input type="url" class="ar-hook" data-ar-del-in data-ar-key="f|del" placeholder="https://….slack.com/archives/C…/p…" value="' + escapeHtml(arDelLink) + '">' +
      '<button type="button" class="ghost" data-ar-del-go' + (tk ? '' : ' disabled') + arTip('Xoá tin có link này (Slack → tin nhắn → ⋮ → Copy link); chỉ tin do app của token đăng',
        'Delete the message of this link (Slack → the message → ⋮ → Copy link); only messages posted by the token\'s app') + '>🗑️ ' + arL('Xoá', 'Delete') + '</button></div>';
}

// ⚙️ Setting tab (webhook, Slack token, AI keys, TeoRobot): super admin only (role 'admin').
function arSetOk(){ return typeof isSuperAdmin === 'function' && isSuperAdmin(); }
function arBodyHtml(){
  if(arTab === 'set' && !arSetOk()) arTab = 'remind';
  var cfg = arCfg(), tab = typeof apBodyHtml === 'function' ? arTab : 'remind';
  // Tab bar = the Dashboard's sticky .view-tabs (stays under the header while scrolling).
  var head = typeof apTabsHtml === 'function' ? apTabsHtml()
    : '<div class="view-tabs sp-tabs"><button type="button" class="view-tab sp-back" data-ar-back>← ' + arL('Về mùa giải', 'Back to season') + '</button></div>';
  head += arBotHtml();
  if(tab === 'set') return head + arSetTabHtml(cfg);
  if(tab !== 'remind') return head + apBodyHtml();
  var n = arJobs().length, se = arSetEdit, sdis = se ? '' : ' disabled';
  var sv = function(k){ return se ? se[k] : k === 'time' ? cfg.time : k === 'lang' ? cfg.lang : k === 'md' ? (cfg.md == null ? '' : cfg.md + '') : cfg.lv[k] + ''; };
  var num = function(k, lbl, cls){
    return '<label><span class="ar-lv ar-lv-' + cls + '">' + lbl + '</span> ' + arL('trễ ≥', 'late ≥') +
      ' <input type="number" min="0" max="365" class="ar-num" data-ar-f="' + k + '" data-ar-key="f|' + k + '"' + sdis + ' value="' + escapeHtml(sv(k)) + '"> ' + arL('ngày', 'day(s)') + '</label>';
  };
  var seasons = (typeof amSeasonIds === 'function' ? amSeasonIds() : []).map(arSeasonHtml).join('');
  var tipH = function(vi, en){ return ' title="' + escapeHtml(arL(vi, en)) + '"'; };
  return head +
    '<div class="ar-statusrow">' + arStatusHtml(cfg) +
      '<button type="button" class="primary" data-ar-run' + (n ? '' : ' disabled') + '>▶️ ' + arL('Gửi nhắc ngay', 'Send now') + ' (' + n + ')</button></div>' +
    '<div class="ar-grid ar-setbox' + (se ? ' ar-editing' : '') + '">' +
      '<label>' + arL('Gửi sau (giờ VN)', 'Send after (Vietnam time)') + ' <input type="time" data-ar-f="time" data-ar-key="f|time"' + sdis + ' value="' + escapeHtml(sv('time')) + '"></label>' +
      '<label>' + arL('Ngôn ngữ tin nhắc', 'Reminder language') + ' <select data-ar-f="lang" data-ar-key="f|lang" data-no-search' + sdis + '><option value="vi"' + (sv('lang') !== 'en' ? ' selected' : '') +
        '>Tiếng Việt</option><option value="en"' + (sv('lang') === 'en' ? ' selected' : '') + '>English</option></select></label>' +
      num('n', 'Normal', 'normal') + num('h', 'High', 'high') + num('u', 'Urgent', 'urgent') +
      '<label' + arTip('Ngày tối đa mặc định của mỗi vòng = ngày thi đấu + số ngày này (sửa tay được từng vòng). Trống = tắt.',
        'Default max day of each round = match day + these days (editable per round). Empty = off.') + '><span class="ar-lv ar-lv-np">⛔ ' + arL('Không thi đấu', 'Not played') + '</span> ' + arL('trễ >', 'late >') +
        ' <input type="number" min="0" max="365" class="ar-num" data-ar-f="md" data-ar-key="f|md"' + sdis + ' placeholder="' + arL('tắt', 'off') + '" value="' + escapeHtml(sv('md')) + '"> ' + arL('ngày', 'day(s)') + '</label>' +
      '<span class="ar-setact">' + (se
        ? '<button type="button" class="primary" data-ar-set-save' + tipH('Lưu cài đặt', 'Save settings') + '>💾</button>' +
          '<button type="button" class="ghost" data-ar-set-cancel' + tipH('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
        : '<button type="button" class="ghost" data-ar-set-edit' + tipH('Sửa cài đặt', 'Edit settings') + '>✏️</button>') + '</span>' +
    '</div>' +
    (cfg.hook ? '' : '<div class="ar-help">⚠️ ' + arL('Chưa có Slack webhook → cài ở tab ⚙️ Setting.', 'No Slack webhook → set it in the ⚙️ Setting tab.') + '</div>') +
    (seasons || '<div class="muted">' + arL('Không có vòng nào chưa xong ở các giải đang mở.', 'No unfinished round in the open seasons.') + '</div>');
}

function arRender(){
  arSyncBtn();
  if(!arDlg || !document.body.classList.contains('page-auto')) return;
  if(!arCan()){ closeAutoPage(); return; }
  var ae = document.activeElement, key = ae && arDlg.contains(ae) ? ae.getAttribute('data-ar-key') : null, y = window.scrollY;
  arDlg.innerHTML = '<div class="ar-body">' + arBodyHtml() + '</div>';
  window.scrollTo(window.scrollX, y);
  if(key){
    var el = [].filter.call(arDlg.querySelectorAll('[data-ar-key]'), function(x){ return x.getAttribute('data-ar-key') === key; })[0];
    if(el) try { el.focus(); } catch(e){}
  }
}

function arLoadDay(){
  var day = arToday();
  arDayInfo = { day: day, st: '', data: null };
  arLoadHist().then(arRender, function(){});
  arGetDay(day).then(function(g){ arDayInfo = { day: day, st: g.denied ? 'denied' : g.data ? 'data' : 'none', data: g.data || null }; },
    function(){ arDayInfo = { day: day, st: 'err', data: null }; }).then(arRender);
}

function arSendUi(jobs, btn){
  if(btn) btn.disabled = true;
  return arSend(jobs).then(function(res){
    toast(res.fail.length ? '⚠️ ' + arL('Gửi lỗi: ', 'Failed: ') + res.fail.join('; ') : '📣 ' + arL('Đã gửi ', 'Sent ') + res.ok + arL(' nhắc nhở lên Slack', ' reminder(s) to Slack') +
      (res.skip ? ' · ' + res.skip + arL(' vòng chưa có link thread: bỏ qua', ' without thread link: skipped') : ''));
    if(btn) btn.disabled = false;
  });
}

function arClick(e){
  var t = e.target;
  if(t.closest('[data-ar-back]')){ closeAutoPage(); window.scrollTo(0, 0); return; }
  if(!arCan()) return;
  if(t.closest('[data-ar-bot-chk]')){ arBotCheck(true); arRender(); return; }
  // Season header: open / collapse (kept while the page stays open).
  var sm = t.closest('summary.ar-sname');
  if(sm){
    e.preventDefault();
    var dd = sm.parentNode;
    dd.open = !dd.open;
    arSetOpen(dd.getAttribute('data-ar-fold'), dd.open);
    return;
  }
  if(typeof apClick === 'function' && apClick(e)) return;
  if(typeof aiClick === 'function' && aiClick(e)) return;
  var sb = t.closest('[data-ar-set-edit],[data-ar-set-cancel],[data-ar-set-save]');
  if(sb){
    if(sb.hasAttribute('data-ar-set-edit')){
      var c0 = arCfg();
      arSetEdit = { time: c0.time, lang: c0.lang, n: c0.lv.n + '', h: c0.lv.h + '', u: c0.lv.u + '', md: c0.md == null ? '' : c0.md + '' };
    } else if(sb.hasAttribute('data-ar-set-cancel')) arSetEdit = null;
    else if(!arSaveSettings()) return;
    arRender();
    return;
  }
  var ssh = t.closest('[data-ar-sset-show]');
  if(ssh){
    var hsid = ssh.getAttribute('data-ar-sid');
    if(arSShow[hsid] || arSEdit[hsid]){ delete arSShow[hsid]; delete arSEdit[hsid]; } else arSShow[hsid] = 1;
    arRender();
    return;
  }
  var so = t.closest('[data-ar-sown],[data-ar-sset-edit],[data-ar-sset-cancel],[data-ar-sset-save]');
  if(so){
    var osid = so.getAttribute('data-ar-sid'), os = state.seasons[osid];
    if(!os) return;
    if(so.hasAttribute('data-ar-sset-cancel')) delete arSEdit[osid];
    else if(so.hasAttribute('data-ar-sset-save')){ if(!arSaveSeasonSet(osid)) return; }
    else {
      if(!arSEdit[osid]){
        var oc = arSeasonCfg(os);
        arSEdit[osid] = { own: oc.own, n: oc.lv.n + '', h: oc.lv.h + '', u: oc.lv.u + '', md: oc.md == null ? '' : oc.md + '' };
      }
      if(so.hasAttribute('data-ar-sown')) arSEdit[osid].own = so.checked;
      else arSEdit[osid].own = true;
    }
    arRender();
    return;
  }
  var stg = t.closest('[data-ar-stoggle]');
  if(stg){
    var tsid = stg.getAttribute('data-ar-sid'), ss = state.seasons[tsid];
    if(!ss) return;
    var cf = arCfg(), on = !arRemOn(ss), due = arRounds(tsid).filter(function(r){ return r.hook && arDue(r); }).length, sn = ss.name || tsid;
    cf = Object.assign({}, cf, { lv: arSeasonCfg(ss, cf).lv });
    if(!confirm(on
      ? arL('BẬT nhắc tự động hằng ngày cho ', 'Turn ON daily reminders for ') + sn + '?\n\n' +
        arL('Mỗi ngày sau ' + cf.time + ' (giờ VN), các vòng đang đá còn trận chưa đá sẽ được nhắc trên Slack:',
          'Every day after ' + cf.time + ' (Vietnam time), rounds in progress with unplayed matches are reminded on Slack:') + '\n' +
        '• Normal (' + arL('trễ ≥ ', 'late ≥ ') + cf.lv.n + arL(' ngày', ' day(s)') + '): ' + arL('nhắc 1 lần', 'reminded once') + '\n' +
        '• High (' + arL('trễ ≥ ', 'late ≥ ') + cf.lv.h + arL(' ngày', ' day(s)') + '): ' + arL('nhắc 1 lần', 'reminded once') + '\n' +
        '• Urgent (' + arL('trễ ≥ ', 'late ≥ ') + cf.lv.u + arL(' ngày', ' day(s)') + '): ' + arL('nhắc mỗi ngày 1 lần', 'reminded every day') + '\n' +
        '• ⛔ ' + arL('Qua ngày tối đa mà chưa đá → tự gửi Không thi đấu (-1 : -1) chờ duyệt', 'Unplayed after the max day → Not played (-1 : -1) submitted for approval') + '\n' +
        '• ' + arL('Vòng chưa có link thread: không post nhưng vẫn tính là đã nhắc', 'Rounds without a thread link: not posted but counted as reminded') + '\n\n' +
        (cf.hook ? arL('Hiện có ', 'Due now: ') + due + arL(' vòng cần nhắc.', ' round(s).') : '⚠️ ' + arL('Chưa có Slack webhook (tab ⚙️ Setting) → chưa gửi được nhắc nhở.', 'No Slack webhook (⚙️ Setting tab) → reminders cannot be posted yet.'))
      : arL('TẮT nhắc tự động hằng ngày cho ', 'Turn OFF daily reminders for ') + sn + '?\n\n' +
        arL('Giải này sẽ ngừng tự nhắc Slack hằng ngày và ngừng tự gửi Không thi đấu. Vẫn gửi tay được bằng 📣 / ▶️.',
          'This season\'s daily Slack reminders and automatic Not played stop. You can still post by hand with 📣 / ▶️.'))) return;
    ss.autoRemind = Object.assign({}, ss.autoRemind, { on: on });
    saveAll();
    toast('🔔 ' + sn + ': ' + (on ? 'ON' : 'OFF'));
    arRender();
    return;
  }
  var hb = t.closest('[data-ar-hook-edit],[data-ar-hook-cancel],[data-ar-hook-save]');
  var tb2 = t.closest('[data-ar-tok-edit],[data-ar-tok-cancel],[data-ar-tok-save]');
  if(tb2){
    if(tb2.hasAttribute('data-ar-tok-edit')) arTokEdit = arTok();
    else if(tb2.hasAttribute('data-ar-tok-cancel')) arTokEdit = null;
    else if(!arSaveTok()) return;
    arRender();
    if(arTokEdit != null){ var ti = arDlg && arDlg.querySelector('[data-ar-tok-in]'); if(ti) try { ti.focus(); } catch(e3){} }
    return;
  }
  if(t.closest('[data-ar-del-go]')){
    arDelUi(String(arDelLink).trim(), '', function(){ arDelLink = ''; });
    return;
  }
  if(hb){
    if(hb.hasAttribute('data-ar-hook-edit')) arHookEdit = arDec(arCfg().hook);
    else if(hb.hasAttribute('data-ar-hook-cancel')) arHookEdit = null;
    else if(!arSaveHook()) return;
    arRender();
    if(arHookEdit != null){ var hi = arDlg && arDlg.querySelector('[data-ar-hook-in]'); if(hi) try { hi.focus(); } catch(e2){} }
    return;
  }
  var be = t.closest('[data-ar-edit],[data-ar-cancel],[data-ar-save]');
  if(be){
    var es = be.getAttribute('data-ar-sid'), er = be.getAttribute('data-ar-round'), ek = es + '|' + er;
    var ex = arRounds(es).filter(function(r){ return r.round === er; })[0];
    if(!ex) return;
    if(be.hasAttribute('data-ar-edit')) arEdit[ek] = { date: ex.date, thread: ex.thread, max: ex.max, maxAuto: !ex.maxSet };
    else if(be.hasAttribute('data-ar-cancel')) delete arEdit[ek];
    else if(!arSaveRound(es, er, ex)) return;
    arRender();
    return;
  }
  var b1 = t.closest('[data-ar-send1]');
  if(b1){
    var sid = b1.getAttribute('data-ar-sid'), rd = b1.getAttribute('data-ar-round');
    var x = arRounds(sid).filter(function(r){ return r.round === rd; })[0];
    if(!x || !x.hook || !x.ts || !(x.pending.length || x.tagged.length)) return;
    x.level = x.pending.length ? x.level || 'normal' : 'np';
    if(!confirm(arL('Gửi nhắc nhở này lên Slack?', 'Post this reminder to Slack?') + '\n\n' + arMessage(x, x.level))) return;
    arSendUi([x], b1);
    return;
  }
  var run = t.closest('[data-ar-run]');
  if(run){
    var jobs = arJobs();
    if(!jobs.length){ toast(arL('Không có vòng nào cần nhắc', 'Nothing to remind')); return; }
    if(!confirm(arL('Gửi nhắc nhở ngay (không tính vào lượt tự động hằng ngày)?', 'Send reminders now (does not count as the daily auto run)?') + '\n\n' +
      jobs.map(function(x){ return '• ' + (x.s.name || x.sid) + ' · ' + x.round + ' → ' + AR_LV[x.level] + ' (' + x.pending.length + (x.tagged.length ? ' + ' + x.tagged.length + ' ⛔' : '') + ')' +
        (x.ts ? '' : arL(' — chưa có link thread: bỏ qua', ' — no thread link: skipped')); }).join('\n'))) return;
    arSendUi(jobs, run);
  }
}

// Guarded save of a round's draft: validates, warns on far-off dates / thread link reused by another
// round, and asks before overwriting or clearing saved values. Returns true when the row can close.
function arSaveRound(sid, rd, x){
  var k = sid + '|' + rd, d = arEdit[k], s = state.seasons[sid];
  if(!d || !s) return true;
  var date = arIsDate(d.date), maxIn = arIsDate(d.max), thread = String(d.thread || '').trim();
  if((d.date && !date) || (!d.maxAuto && d.max && !maxIn)){ alert(arL('Ngày không hợp lệ.', 'Invalid date.')); return false; }
  // maxSet = manual max day ('' = automatic: match day + "Không thi đấu" days).
  var maxSet = d.maxAuto ? '' : maxIn, max = maxSet || arAutoMax(date, s);
  if(date && maxSet && maxSet < date){ alert(arL('Ngày tối đa phải từ ngày thi đấu trở đi.', 'Max day must be on or after the match day.')); return false; }
  var ts = thread ? arThreadTs(thread) : '';
  if(thread && !ts){ alert(arL('Link thread phải có dạng https://….slack.com/archives/C…/p…', 'Thread link must look like https://….slack.com/archives/C…/p…')); return false; }
  var ch = [], warn = [];
  var line = function(lbl, o, n){ ch.push('• ' + lbl + ': ' + (o || arL('(trống)', '(empty)')) + '  →  ' + (n || arL('(trống)', '(empty)'))); };
  if(date !== x.date) line(arL('Ngày thi đấu', 'Match day'), x.date && arFmtDate(x.date), date && arFmtDate(date));
  var autoTxt = function(v){ return arL('tự động', 'auto') + (v ? ' ' + arFmtDate(v) : ''); };
  if(maxSet !== x.maxSet) line(arL('Ngày tối đa', 'Max day'), x.maxSet ? arFmtDate(x.maxSet) : autoTxt(x.max), maxSet ? arFmtDate(maxSet) : autoTxt(max));
  if(thread !== x.thread) line(arL('Link thread', 'Thread link'), x.thread, thread);
  if(!ch.length){ delete arEdit[k]; return true; }
  [date, maxSet].forEach(function(v){
    var off = v ? arDays(arToday(), v) : 0;
    if(Math.abs(off) > 60) warn.push(arL('Ngày ', 'The date ') + arFmtDate(v) + arL(' cách hôm nay ', ' is ') + Math.abs(off) + arL(' ngày — có nhập nhầm năm/tháng?', ' days from today — wrong year/month?'));
  });
  if(max && max !== x.max && max < arToday() && x.np.length && arRemOn(s))
    warn.push(arL('Ngày tối đa ', 'The max day ') + arFmtDate(max) + arL(' đã qua → ', ' has passed → ') + x.np.length + arL(' trận chưa đá sẽ được gửi Không thi đấu (-1 : -1) lên chờ duyệt ngay.', ' unplayed match(es) will be submitted as Not played (-1 : -1) for approval right away.'));
  if(ts) (typeof amSeasonIds === 'function' ? amSeasonIds() : Object.keys(state.seasons || {})).forEach(function(id){
    var rm = (state.seasons[id] || {}).remind || {};
    Object.keys(rm).forEach(function(r){
      if((id !== sid || r !== rd) && arThreadTs(rm[r].thread) === ts)
        warn.push(arL('Link thread này đang dùng cho ', 'This thread link is already used by ') + ((state.seasons[id] || {}).name || id) + ' · ' + r);
    });
  });
  var old = x.date || x.thread || x.maxSet;
  if((old || warn.length) && !confirm(arL('Lưu thay đổi cho ', 'Save changes for ') + (s.name || sid) + ' · ' + rd + '?\n\n' + ch.join('\n') +
    (warn.length ? '\n\n⚠️ ' + warn.join('\n⚠️ ') : ''))) return false;
  if(date !== x.date) arSetRound(s, rd, 'date', date);
  if(maxSet !== x.maxSet) arSetRound(s, rd, 'max', maxSet);
  if(max && max < arToday() && x.np.length) setTimeout(arForfeit, 300);
  if(thread !== x.thread){ arSetRound(s, rd, 'thread', thread); if(s.remind && s.remind[rd]) delete s.remind[rd].hook; }
  delete arEdit[k];
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  // Round pickers / current round of the season views follow the new match day / thread.
  try { if(typeof refreshSeasonUI === 'function') refreshSeasonUI(); } catch(e){ console.error(e); }
  return true;
}

// Keep round drafts while typing (re-renders would otherwise reset the inputs).
// A valid thread link with no match day yet → match day = today (Vietnam), still editable by hand.
// An automatic max day follows the match day; typing a max day makes it manual, clearing it → automatic.
function arInput(e){
  var t = e.target;
  if(!t || !t.getAttribute) return;
  if(typeof apInput === 'function' && apInput(e)) return;
  if(typeof aiInput === 'function' && aiInput(e)) return;
  if(t.hasAttribute('data-ar-hook-in')){ if(arHookEdit != null) arHookEdit = t.value; return; }
  if(t.hasAttribute('data-ar-tok-in')){ if(arTokEdit != null) arTokEdit = t.value; return; }
  if(t.hasAttribute('data-ar-del-in')){ arDelLink = t.value; return; }
  var sf = t.getAttribute('data-ar-f');
  if(sf){ if(arSetEdit) arSetEdit[sf] = t.value; return; }
  var ssf = t.getAttribute('data-ar-sf');
  if(ssf){ var sd = arSEdit[t.getAttribute('data-ar-sid')]; if(sd) sd[ssf] = t.value; return; }
  if(t.hasAttribute('data-ar-sown')) return;
  var f = t.hasAttribute('data-ar-rdate') ? 'date' : t.hasAttribute('data-ar-rthread') ? 'thread' : t.hasAttribute('data-ar-rmax') ? 'max' : '';
  var d = f && arEdit[t.getAttribute('data-ar-sid') + '|' + t.getAttribute('data-ar-round')];
  if(!d) return;
  var row = t.closest('tr'), q = function(a){ return row && row.querySelector('[' + a + ']'); };
  d[f] = t.value;
  if(f === 'max') d.maxAuto = !t.value;
  if(f === 'thread' && !d.date && arThreadTs(t.value)){
    d.date = arToday();
    if(q('data-ar-rdate')) q('data-ar-rdate').value = d.date;
  }
  if(d.maxAuto){
    d.max = arAutoMax(arIsDate(d.date), state.seasons[t.getAttribute('data-ar-sid')]);
    if(f !== 'max' || !t.value) { var mi = q('data-ar-rmax'); if(mi && mi.value !== d.max) mi.value = d.max; }
  }
  if(q('data-ar-rmax')) q('data-ar-rmax').classList.toggle('ar-auto', !!d.maxAuto);
}

// 💾 of the webhook draft: validates, confirms replacing / clearing. Returns true when the editor can close.
function arSaveHook(){
  if(arHookEdit == null) return true;
  var v = String(arHookEdit).trim(), oldHook = arDec(arCfg().hook);
  if(v && !AR_HOOK_RE.test(v)){ alert(arL('Webhook phải có dạng https://hooks.slack.com/services/…', 'Webhook must look like https://hooks.slack.com/services/…')); return false; }
  if(v !== oldHook){
    if(oldHook && !confirm(v ? arL('Thay webhook Slack đang dùng bằng webhook mới?', 'Replace the current Slack webhook?')
      : arL('Xoá webhook Slack? Auto sẽ không gửi được nữa (trừ khi bot có secret SLACK_WEBHOOK).', 'Remove the Slack webhook? Auto will stop posting (unless the bot has the SLACK_WEBHOOK secret).'))) return false;
    arSetCfg({ hook: arEnc(v) });
    toast('💾 ' + arL('Đã lưu webhook', 'Webhook saved'));
  }
  arHookEdit = null;
  return true;
}

function arChange(e){
  var t = e.target;
  if(!arCan() || !t.getAttribute) return;
  arInput(e);
}

// 💾 of the settings draft (time, language, levels, "Không thi đấu" days): validates, lists old → new and
// asks before saving (+ rounds that a new "Không thi đấu" value makes overdue). Returns true when the editor can close.
function arSaveSettings(){
  var d = arSetEdit;
  if(!d) return true;
  var cfg = arCfg(), today = arToday(), ch = [], hit = [];
  var time = String(d.time || '').trim();
  if(!/^\d\d:\d\d$/.test(time)){ alert(arL('Giờ gửi không hợp lệ.', 'Invalid send time.')); return false; }
  var bad = ['n', 'h', 'u', 'md'].filter(function(k){ var v = String(d[k]).trim(); return v !== '' && arNum(v, -1) < 0; });
  if(bad.length || ['n', 'h', 'u'].some(function(k){ return String(d[k]).trim() === ''; })){
    alert(arL('Số ngày phải là số nguyên từ 0 đến 365 (chỉ "Không thi đấu" được để trống = tắt).',
      'Days must be whole numbers 0-365 (only "Not played" may be empty = off).'));
    return false;
  }
  var lang = d.lang === 'en' ? 'en' : 'vi', lv = { n: arNum(d.n, 0), h: arNum(d.h, 0), u: arNum(d.u, 0) };
  var md = String(d.md).trim() === '' ? null : arNum(d.md, 0);
  var line = function(lbl, o, n){ if(o !== n) ch.push('• ' + lbl + ': ' + o + '  →  ' + n); };
  var langTxt = function(v){ return v === 'en' ? 'English' : 'Tiếng Việt'; };
  var mdTxt = function(v){ return v == null ? arL('tắt', 'off') : '> ' + v + arL(' ngày', ' day(s)'); };
  line(arL('Gửi sau (giờ VN)', 'Send after (Vietnam time)'), cfg.time, time);
  line(arL('Ngôn ngữ tin nhắc', 'Reminder language'), langTxt(cfg.lang), langTxt(lang));
  [['n', 'Normal'], ['h', 'High'], ['u', 'Urgent']].forEach(function(p){ line(p[1] + ' ' + arL('trễ ≥', 'late ≥'), cfg.lv[p[0]] + '', lv[p[0]] + ''); });
  line('⛔ ' + arL('Không thi đấu', 'Not played'), mdTxt(cfg.md), mdTxt(md));
  if(!ch.length){ arSetEdit = null; return true; }
  // Rounds with an automatic max day that would already be past it.
  if(md != null && md !== cfg.md) (typeof amSeasonIds === 'function' ? amSeasonIds() : []).forEach(function(sid){
    if(!arRemOn(state.seasons[sid]) || arSeasonCfg(state.seasons[sid], cfg).own) return;
    arRounds(sid).forEach(function(x){
      if(!x.maxSet && x.date && x.np.length && arAddDays(x.date, md) < today && !(x.max && x.max < today))
        hit.push('• ' + (x.s.name || sid) + ' · ' + x.round + ' (' + x.np.length + ')');
    });
  });
  var warn = [];
  if(!(lv.n <= lv.h && lv.h <= lv.u)) warn.push(arL('Mức nhắc nên tăng dần: Normal ≤ High ≤ Urgent.', 'Levels should increase: Normal ≤ High ≤ Urgent.'));
  if(hit.length) warn.push(arL('Các vòng sau đã qua ngày tối đa mới → trận chưa đá sẽ được gửi Không thi đấu (-1 : -1) lên chờ duyệt ngay:',
    'These rounds are past the new max day → their unplayed matches will be submitted as Not played (-1 : -1) for approval right away:') + '\n' + hit.join('\n'));
  if(!confirm(arL('Lưu thay đổi cài đặt Remind?', 'Save the Remind settings?') + '\n\n' + ch.join('\n') +
    (warn.length ? '\n\n⚠️ ' + warn.join('\n⚠️ ') : ''))) return false;
  arSetCfg({ time: time, lang: lang, lv: lv, md: md });
  if(hit.length) setTimeout(arForfeit, 300);
  arSetEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}

// 🤖 Auto = its own page like the 📊 Dashboard (body.page-auto hides the season view; arDlg = <main id="autoPage">).
function openAutoRemind(){
  var host = document.getElementById('autoPage');
  if(!arCan() || !host) return;
  arEdit = {};
  arOpen = {};
  arHookEdit = null;
  arTokEdit = null;
  arDelLink = '';
  arSetEdit = null;
  arSEdit = {};
  arSShow = {};
  if(typeof apReset === 'function') apReset();
  if(typeof aiReset === 'function') aiReset();
  document.querySelectorAll('dialog[open]').forEach(function(d){ try { d.close(); } catch(e){} });
  if(typeof closeStatsPage === 'function') closeStatsPage(true);
  if(typeof closeGuidePage === 'function') closeGuidePage(true);
  if(arDlg !== host){
    host.addEventListener('click', arClick);
    host.addEventListener('change', arChange);
    host.addEventListener('input', arInput);
    arDlg = host;
  }
  host.hidden = false;
  document.body.classList.add('page-auto');
  if(typeof pesSeasonSelSync === 'function') pesSeasonSelSync();
  arRender();
  window.scrollTo(0, 0);
  arLoadDay();
  arBotCheck(Date.now() - arBot.at > 60000);
}
// noSync: the caller refreshes the season UI itself (seasonSel change → refreshAll).
function closeAutoPage(noSync){
  var host = document.getElementById('autoPage'), was = document.body.classList.contains('page-auto');
  if(host){ host.hidden = true; host.innerHTML = ''; }
  document.body.classList.remove('page-auto');
  if(was && !noSync && typeof pesSeasonSelSync === 'function') pesSeasonSelSync();
}

document.addEventListener('click', function(e){
  var b = e.target && e.target.closest && e.target.closest('#btnAutoRemind');
  if(!b) return;
  var det = b.closest('details');
  if(det) det.open = false;
  openAutoRemind();
});

// Button label on load / after cloud pulls; bot health 20 s after load (once logged in), then every AR_BOT_EVERY.
setTimeout(arSyncBtn, 0);
setInterval(arSyncBtn, 30000);
setTimeout(function(){ arBotCheck(); setInterval(function(){ if(!document.hidden) arBotCheck(); }, 60000); }, 20000);
