// Marvell PES Club - features/result-submit.js (shared global scope, load order set in index.html)
// Player result submissions (role 'player', see core/auth.js). A player sends the score of a match
// that has no result yet ONCE: it is stored in Firebase RTDB (the rules forbid overwriting a slot)
// and only becomes a real result when an admin/mod approves it (committed through amCommit).
// "Cho gửi lại" bumps season.subRej[key], which points the match at a fresh (empty) slot.
// Firebase layout: submissions/<system>/<seasonId>/<matchKey>~<n> = { hg, ag, by, ts [, ff] [, g] }
// g = per-game scores of a knock-out series (Bo3/Bo5, ko-games.js) "3-1,0-2,1-1h" (h/a = penalty winner of a
// drawn game); hg/ag = games won. Approving stores them as results[key].games (like ko-games.js kgSave).
// ff = max day of an Auto Remind "Không thi đấu" submission (-1 : -1, auto-remind.js arForfeit).
// 🚩 Report: once a match has a result (or a pending submission) a player disputes it with the right score + a
// reason → submissions/<system>/<seasonId>/<matchKey>~r<n> = { hg, ag, by, ts, rp }. NEVER auto-approved: only an
// approver applies (amCommit) or dismisses it by hand; both bump season.repRej[key] (→ next report slot).

var RS_FB = 'https://pes-chat-box-default-rtdb.asia-southeast1.firebasedatabase.app';
var RS_SUBS = {};   // last fetched tree { sid: { slot: sub } }
var RS_STATE = '';  // '' = not loaded yet, 'ok', 'denied' (Firebase rules missing), 'err'
var rsLastFetch = 0, rsLastUser = null, rsSig = '', rsCur = null;

function rsL(vi, en){ return typeof crL === 'function' ? crL(vi, en) : vi; }
function rsFbKey(v){ return String(v).replace(/[.#$\[\]\/]/g, '_'); }
function rsBase(){ return RS_FB + '/submissions/' + rsFbKey(PES_SYSTEM_ID); }
function rsSlot(s, key){ return rsFbKey(key) + '~' + (+((s && s.subRej) || {})[key] || 0); }
function rsActive(){ return !!authSession() && hasAnyPerm(['score', 'submit']); }
function rsScoreOk(v){ return typeof v === 'number' && v >= 0 && v <= 99 && Math.floor(v) === v; }
// Stored submission: 0-99, or -1 ("Không thi đấu") on matches that allow it (util.js pesNpKey).
function rsSubOk(sub, key){
  var ok = function(v){ return rsScoreOk(v) || (v === PES_NP && pesNpKey(key)); };
  return ok(sub.hg) && ok(sub.ag);
}
function rsIsKo(key){ return typeof kgIsKoKey === 'function' && kgIsKoKey(key); }
function rsGamesStr(games){
  return games.map(function(g){ return g.h + '-' + g.a + (g.h === g.a && g.p ? g.p : ''); }).join(',');
}
// Per-game scores of a submission (sub.g), only when they add up to the series score hg-ag.
function rsGames(sub){
  if(!sub || typeof sub.g !== 'string' || !sub.g) return null;
  var parts = sub.g.split(','), out = [];
  if(parts.length > KG_MAX) return null;
  for(var i = 0; i < parts.length; i++){
    var m = /^(\d{1,2})-(\d{1,2})([ha]?)$/.exec(parts[i]);
    if(!m) return null;
    var g = { h: +m[1], a: +m[2] };
    if(m[3] && g.h === g.a) g.p = m[3];
    out.push(g);
  }
  var sr = kgSeries(out);
  return sr.h === sub.hg && sr.a === sub.ag ? out : null;
}
function rsScoreTxt(sub){
  if(sub.hg < 0 || sub.ag < 0) return '🚫 ' + sub.hg + ' : ' + sub.ag + ' (' + rsL('Không thi đấu', 'Not played') + ')';
  var g = rsGames(sub);
  return sub.hg + '-' + sub.ag + (g ? ' [' + g.map(function(x){ return x.h + '-' + x.a + (x.p ? ' pen' + (x.p === 'h' ? '←' : '→') : ''); }).join(', ') + ']' : '');
}
function rsHasResult(s, key){
  var r = s && s.results && s.results[key];
  return !!(r && (r.bye || (r.hg != null && r.ag != null && r.hg !== '' && r.ag !== '')));
}
function rsOpenSeason(s){ return !!s && !pesIsSpecialSeason(s) && !seasonLocked(s) && !s.forceEnded; }
// Pending (not approved / reopened yet) submission of a match, or null.
function rsPending(sid, key){
  var s = state.seasons && state.seasons[sid];
  if(!s || rsHasResult(s, key)) return null;
  var sub = (RS_SUBS[rsFbKey(sid)] || {})[rsSlot(s, key)];
  return sub && rsSubOk(sub, key) ? sub : null;
}
function rsCanSend(sid, key){
  var s = state.seasons && state.seasons[sid];
  return isPlayer() && RS_STATE === 'ok' && rsOpenSeason(s) && !rsHasResult(s, key) && !rsPending(sid, key);
}
function rsCanReview(sid){ var s = state.seasons[sid]; return canApproveResults() && !!s && !seasonLocked(s); }

// ---------- 🚩 Reports ----------
function rsRepSlot(s, key){ return rsFbKey(key) + '~r' + (+((s && s.repRej) || {})[key] || 0); }
// Open report of a match, or null.
function rsReport(sid, key){
  var s = state.seasons && state.seasons[sid];
  var rp = s && (RS_SUBS[rsFbKey(sid)] || {})[rsRepSlot(s, key)];
  return rp && typeof rp.rp === 'string' && rsSubOk(rp, key) ? rp : null;
}
function rsCanReport(sid, key){
  var s = state.seasons && state.seasons[sid], r = s && s.results && s.results[key];
  return isPlayer() && RS_STATE === 'ok' && rsOpenSeason(s) && !(r && r.bye) && (rsHasResult(s, key) || !!rsPending(sid, key)) && !rsReport(sid, key);
}
// Season views: the 🚩 button only under submitted / recent (7 days) / -1 results (📝 Nhập kết quả shows it everywhere).
function rsRepWorth(s, key, sub){
  var r = s.results && s.results[key];
  return !!sub || !!(r && (r.sb || r.hg < 0 || r.ag < 0 || (+r.at && Date.now() - r.at < 7 * 864e5)));
}
// Current result of a match as text (pending submission: score for approvers only).
function rsCurTxt(sid, key){
  var s = state.seasons[sid], r = s.results && s.results[key];
  if(rsHasResult(s, key)){
    var games = typeof kgValidGames === 'function' ? kgValidGames(r) : null;
    if(games && games.some(function(g){ return g.auto; })) games = null;
    return rsScoreTxt({ hg: +r.hg, ag: +r.ag, g: games ? rsGamesStr(games) : '' });
  }
  var sub = rsPending(sid, key);
  return sub ? (rsSeeScore(sub) ? rsScoreTxt(sub) + ' (' + rsL('chờ duyệt', 'awaiting approval') + ')' : rsL('đã gửi, chờ duyệt', 'submitted, awaiting approval')) : '—';
}
function rsWhen(ts){
  var d = new Date(+ts);
  if(isNaN(d.getTime())) return '';
  function p(n){ return (n < 10 ? '0' : '') + n; }
  return p(d.getDate()) + '/' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function rsMatch(s, key){
  try { return collectSeasonMatches(s).filter(function(m){ return m.key === key && m.rest == null; })[0] || null; }
  catch(e){ return null; }
}
function rsTeams(s, m){
  var t = s.teams || [];
  return [t[m.home] || ('#' + (m.home + 1)), t[m.away] || ('#' + (m.away + 1))];
}

// ---------- Firebase ----------
function rsFetch(){
  if(!rsActive()) return Promise.resolve(false);
  rsLastFetch = Date.now();
  return fetch(rsBase() + '.json', { cache: 'no-store' }).then(function(r){
    if(r.status === 401 || r.status === 403){ RS_STATE = 'denied'; RS_SUBS = {}; return; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json().then(function(d){ RS_STATE = 'ok'; RS_SUBS = d && typeof d === 'object' ? d : {}; });
  }).catch(function(e){
    console.warn('Result submissions: fetch failed', e);
    if(RS_STATE !== 'ok') RS_STATE = 'err';
  }).then(function(){
    var sig = RS_STATE + JSON.stringify(RS_SUBS);
    var auto = rsAutoRun();
    if(sig !== rsSig || auto){ rsSig = sig; rsRefreshUi(); }
    return RS_STATE === 'ok';
  });
}

// extra (optional): { by, ff, rp, g } → sender label / Auto Remind forfeit marker / 🚩 report reason (report slot) /
// knock-out per-game scores. Resolves { noGames: true } when Firebase rejected "g" (rules not updated) and only
// the series score was stored.
// Sender label "Name - account" (name picked in features/identity.js); just the account when no name.
function rsByLabel(u){
  var n = typeof pesWhoName === 'function' ? pesWhoName() : '';
  u = String(u || '');
  if(!n || !u || n.toLowerCase() === u.toLowerCase()) return u || n;
  return n.slice(0, Math.max(1, 40 - u.length - 3)) + ' - ' + u;
}
// Account part of a sender label (old submissions hold the bare account).
function rsAccountOf(by){
  by = String(by || '');
  var i = by.lastIndexOf(' - ');
  return i >= 0 ? by.slice(i + 3) : by;
}

function rsSend(sid, key, hg, ag, extra){
  var s = state.seasons[sid], a = authSession() || {}, rep = !!(extra && extra.rp), body = { hg: hg, ag: ag, by: (extra && extra.by) || rsByLabel(a.u), ts: { '.sv': 'timestamp' } };
  var noGames = false;
  if(extra && extra.ff) body.ff = extra.ff;
  if(rep) body.rp = String(extra.rp).slice(0, 200);
  if(extra && extra.g) body.g = String(extra.g);
  var url = rsBase() + '/' + encodeURIComponent(rsFbKey(sid)) + '/' + encodeURIComponent(rep ? rsRepSlot(s, key) : rsSlot(s, key)) + '.json';
  var denied = rsL('Không gửi được: trận này đã có người gửi, hoặc Firebase chưa bật quyền "submissions".',
    'Not sent: someone already submitted this match, or Firebase "submissions" rules are missing.');
  return fetch(url, { cache: 'no-store' }).then(function(r){
    if(r.status === 401 || r.status === 403) throw new Error(denied);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }).then(function(cur){
    if(cur) throw new Error(rep ? rsL('Trận này đã có report đang chờ xử lý.', 'This match already has a report awaiting review.')
      : rsL('Trận này đã có người gửi kết quả.', 'This match already has a submitted result.'));
    return fetch(url, { method: 'PUT', body: JSON.stringify(body) }).then(function(r){
      if((r.status === 401 || r.status === 403) && body.g){ // rules without "g" yet → keep the series score
        delete body.g;
        noGames = true;
        return fetch(url, { method: 'PUT', body: JSON.stringify(body) });
      }
      return r;
    });
  }).then(function(r){
    if(r.status === 401 || r.status === 403) throw new Error(denied);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return rsFetch().then(function(){ return { noGames: noGames }; });
  });
}

// ---------- Review (admin / mod) ----------
// Rounds of a season in progress: ≥1 score, or a Slack thread / match day reached (Auto Remind, pesRoundMd).
function rsStartedRounds(ms, s){
  var started = {};
  ms.forEach(function(m){
    if(m.rest == null && !started[m.round] && (m.res || (typeof pesRdMd === 'function' && (pesRdMd(s, m.round) || {}).on))) started[m.round] = 1;
  });
  return started;
}

// Auto Approve (state.rsAutoApprove, synced with the data; only an admin can switch it): every client
// that may approve commits the pending submissions of rounds in progress when it fetches them.
function rsAutoOn(){ return typeof state !== 'undefined' && !!state && state.rsAutoApprove === true; }
function rsSetAuto(on){
  if(!isSuperAdmin()) return;
  if(on) state.rsAutoApprove = true; else delete state.rsAutoApprove;
  saveAll();
  toast(on ? rsL('🤖 Đã bật tự động duyệt (vòng đang đá dở)', '🤖 Auto approve ON (rounds in progress)') : rsL('⏸️ Đã tắt tự động duyệt', '⏸️ Auto approve OFF'));
  rsRefreshUi(); // show the new state right away (rsFetch only re-renders when the submissions change)
  if(on) rsFetch();
}
// Sender of `sub` holds the 🤖 'autosub' permission in this system (registry systems.json): the GitHub
// Actions bot (.github/scripts/auto-approve.js) saves it; an approver's open browser commits it right away.
function rsAutoSender(sub){
  if(sub && sub.ff) return sub.hg === PES_NP && sub.ag === PES_NP && /^\d{4}-\d\d-\d\d$/.test(String(sub.ff)) &&
    typeof arToday === 'function' && sub.ff < arToday(); // Auto Remind "Không thi đấu" = approved like a normal score
  if(!sub || typeof pesRegistry === 'undefined' || !pesRegistry) return false;
  var acc = rsAccountOf(sub.by), u = (pesRegistry.users || []).filter(function(x){ return x.u === acc; })[0];
  return !!u && userPerms(u).indexOf('autosub') !== -1 && (u.role === 'admin' || (u.systems || []).indexOf(PES_SYSTEM_ID) !== -1);
}
function rsAutoRun(){
  var all = rsAutoOn();
  if(RS_STATE !== 'ok' || !canApproveResults() || amBusy) return 0;
  var ae = document.activeElement;
  if(ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return 0; // never disturb typing, retry on the next fetch
  if(document.querySelector('dialog[open]')) return 0;
  var n = 0;
  amSeasonIds().forEach(function(sid){
    var s = state.seasons[sid], ms;
    if(!RS_SUBS[rsFbKey(sid)] || !rsCanReview(sid)) return;
    try { ms = collectSeasonMatches(s).filter(function(m){ return m.rest == null; }); } catch(e){ return; }
    var started = rsStartedRounds(ms, s);
    ms.forEach(function(m){
      if(m.res || !started[m.round]) return;
      var sub = rsPending(sid, m.key);
      if(sub && (all || rsAutoSender(sub)) && rsCommit(sid, m.key, sub)){ rsMark(s, m.key, sub); n++; }
    });
  });
  if(n) toast(rsL('🤖 Tự động duyệt ' + n + ' kết quả', '🤖 Auto-approved ' + n + ' result(s)'));
  return n;
}

// amCommit + the per-game scores of a knock-out submission (results[key].games, saved by rsMark).
function rsCommit(sid, key, sub){
  var ok = amCommit(sid, key, sub.hg, sub.ag), g = ok && rsIsKo(key) ? rsGames(sub) : null;
  var r = g && state.seasons[sid].results[key];
  if(r && typeof r === 'object') r.games = g;
  return ok;
}

// Approved submission: sender + sent time kept on the result (shown in 📝 Enter results).
function rsMark(s, key, sub){
  var r = s && s.results && s.results[key];
  if(!r || typeof r !== 'object') return;
  r.sb = String(sub.by || '?');
  if(+sub.ts) r.st = +sub.ts;
  saveAll();
}

function rsApprove(sid, key){
  var sub = rsPending(sid, key);
  if(!sub || !rsCanReview(sid)) return;
  var ok = rsCommit(sid, key, sub);
  if(ok) rsMark(state.seasons[sid], key, sub);
  toast(ok ? rsL('✅ Đã duyệt & lưu kết quả', '✅ Approved & saved') : rsL('⚠️ Không lưu được, bấm ↗ để nhập trong giải', '⚠️ Not saved, use ↗ to enter it in the season'));
  rsRefreshUi();
}

function rsReject(sid, key){
  var s = state.seasons[sid], sub = rsPending(sid, key);
  if(!sub || !rsCanReview(sid)) return;
  if(!confirm(rsL('Bỏ kết quả ' + rsScoreTxt(sub) + ' do ' + sub.by + ' gửi và cho phép gửi lại trận này?',
    'Discard the ' + rsScoreTxt(sub) + ' result sent by ' + sub.by + ' and let this match be submitted again?'))) return;
  if(!s.subRej || typeof s.subRej !== 'object') s.subRej = {};
  s.subRej[key] = (+s.subRej[key] || 0) + 1;
  saveAll();
  toast(rsL('🔁 Đã mở lại, có thể gửi lại kết quả', '🔁 Reopened for a new submission'));
  rsRefreshUi();
}

// 🚩 Report handled (applied / dismissed) → next report slot.
function rsRepClose(s, key){
  if(!s.repRej || typeof s.repRej !== 'object') s.repRej = {};
  s.repRej[key] = (+s.repRej[key] || 0) + 1;
  saveAll();
}
// Manual only (never called by rsAutoRun / the bots): saves the reported score as the result.
function rsRepApprove(sid, key){
  var s = state.seasons[sid], rp = rsReport(sid, key), m = s && rsMatch(s, key);
  if(!rp || !rsCanReview(sid)) return;
  var t = m ? rsTeams(s, m) : ['', ''];
  if(!confirm(rsL('Áp dụng report của ' + rp.by + '?\n' + t[0] + ' ' + rsCurTxt(sid, key) + ' ' + t[1] + '  →  ' + rsScoreTxt(rp) + '\nLý do: ' + rp.rp,
    'Apply the report of ' + rp.by + '?\n' + t[0] + ' ' + rsCurTxt(sid, key) + ' ' + t[1] + '  →  ' + rsScoreTxt(rp) + '\nReason: ' + rp.rp))) return;
  var ok = rsCommit(sid, key, rp);
  if(ok){ rsMark(s, key, { by: String(rp.by || '?') + ' 🚩', ts: rp.ts }); rsRepClose(s, key); }
  toast(ok ? rsL('✅ Đã áp dụng report & lưu kết quả', '✅ Report applied & saved') : rsL('⚠️ Không lưu được, bấm ↗ để sửa trong giải', '⚠️ Not saved, use ↗ to fix it in the season'));
  rsRefreshUi();
}
function rsRepDismiss(sid, key){
  var s = state.seasons[sid], rp = rsReport(sid, key);
  if(!rp || !rsCanReview(sid)) return;
  if(!confirm(rsL('Bỏ qua report của ' + rp.by + ' (đề nghị ' + rsScoreTxt(rp) + ')? Kết quả giữ nguyên.',
    'Dismiss the report of ' + rp.by + ' (proposed ' + rsScoreTxt(rp) + ')? The result stays as it is.'))) return;
  rsRepClose(s, key);
  toast(rsL('✖ Đã bỏ qua report', '✖ Report dismissed'));
  rsRefreshUi();
}

// ---------- HTML ----------
function rsSendBtn(sid, key, short){
  return '<button type="button" class="rs-send" data-rs-send data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(key) + '" title="' +
    escapeHtml(rsL('Gửi kết quả để admin/mod duyệt (chỉ 1 lần)', 'Submit the result for approval (once)')) + '">📨 ' +
    (short ? rsL('Gửi', 'Send') : rsL('Gửi kết quả', 'Submit result')) + '</button>';
}
function rsReviewBtns(sid, key){
  if(!rsCanReview(sid)) return '';
  var d = ' data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(key) + '"';
  return '<button type="button" class="ghost rs-ok" data-rs-ok' + d + '>✅ ' + rsL('Duyệt', 'Approve') + '</button>' +
    '<button type="button" class="ghost rs-rej" data-rs-rej' + d + ' title="' + escapeHtml(rsL('Bỏ kết quả này, cho gửi lại', 'Discard, allow a new submission')) + '">🔁 ' + rsL('Cho gửi lại', 'Reopen') + '</button>';
}
// Submitted scores are shown only to approvers (accounts may be shared, so not even to the sender).
function rsSeeScore(){ return canApproveResults(); }
function rsBadge(sub){
  if(!rsSeeScore(sub)) return '<span class="rs-badge">' + (rsAutoSender(sub)
    ? '🤖 ' + rsL('Đã gửi, sẽ tự lên hệ thống khi vòng đang đá (vài phút)', 'Submitted, saved automatically once the round is in progress (a few minutes)')
    : '🔒 ' + rsL('Đã có kết quả gửi lên, chờ duyệt', 'A result was submitted, awaiting approval')) + '</span>';
  return '<span class="rs-badge">📨 ' + rsL('Chờ duyệt', 'Awaiting approval') + ' <b class="no-i18n">' + rsScoreTxt(sub) + '</b></span>' +
    '<span class="rs-by muted no-i18n">' + escapeHtml(String(sub.by || '?')) + (sub.ts ? ' · ' + rsWhen(sub.ts) : '') + '</span>';
}
function rsLineHtml(sid, key, sub){ return '<div class="rs-line">' + rsBadge(sub) + rsReviewBtns(sid, key) + '</div>'; }

// 🚩 Report button (replaces 📨 Gửi once the match has a result / a submission).
function rsRepBtn(sid, key, short){
  return '<button type="button" class="rs-rep" data-rs-rep data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(key) + '" title="' +
    escapeHtml(rsL('Kết quả sai? Gửi report (tỉ số đúng + lý do) để admin/mod kiểm tra', 'Wrong result? Report it (right score + reason) for an admin/mod to check')) + '">🚩 ' +
    (short ? 'Report' : rsL('Report kết quả', 'Report result')) + '</button>';
}
// Open report: badge for everyone, details + ✅ / ✖ for approvers.
function rsRepLine(sid, key, rp){
  if(!rsSeeScore(rp)) return '<span class="rs-badge rs-rep-b">🚩 ' + rsL('Đã report, chờ admin/mod xử lý', 'Reported, awaiting an admin/mod') + '</span>';
  var h = '<span class="rs-badge rs-rep-b">🚩 Report <b class="no-i18n">' + rsScoreTxt(rp) + '</b></span>' +
    '<span class="rs-why no-i18n">“' + escapeHtml(rp.rp) + '”</span>' +
    '<span class="rs-by muted no-i18n">' + escapeHtml(String(rp.by || '?')) + (rp.ts ? ' · ' + rsWhen(rp.ts) : '') + '</span>';
  if(rsCanReview(sid)){
    var d = ' data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(key) + '"';
    h += '<button type="button" class="ghost rs-ok" data-rs-rok' + d + ' title="' + escapeHtml(rsL('Lưu tỉ số của report làm kết quả', 'Save the reported score as the result')) + '">✅ ' + rsL('Áp dụng', 'Apply') + '</button>' +
      '<button type="button" class="ghost rs-rej" data-rs-rno' + d + ' title="' + escapeHtml(rsL('Giữ nguyên kết quả', 'Keep the result')) + '">✖ ' + rsL('Bỏ qua', 'Dismiss') + '</button>';
  }
  return h;
}

// Hook for admin-fixtures.js amSeasonHtml rows: { cls, lock, hg, ag, acts, line }.
function rsAmRow(sid, s, m){
  if(!rsActive()) return null;
  var pl = isPlayer(), sub = m.res ? null : rsPending(sid, m.key), rp = rsReport(sid, m.key), x = { cls: pl ? 'am-p' : '', lock: pl, line: '' };
  if(sub){
    x.cls += ' am-subm';
    if(pl && rsSeeScore(sub)){ x.hg = sub.hg; x.ag = sub.ag; }
    x.line = rsLineHtml(sid, m.key, sub);
  } else if(pl && rsCanSend(sid, m.key)) x.acts = rsSendBtn(sid, m.key, true);
  if(rp){ x.cls += ' am-rep'; x.line += '<div class="rs-line">' + rsRepLine(sid, m.key, rp) + '</div>'; }
  else if(pl && rsCanReport(sid, m.key)) x.acts = rsRepBtn(sid, m.key, true);
  return x;
}

// Top of the "📝 Nhập kết quả" tab: status + pending submissions of every open season.
function rsPanelHtml(){
  if(!rsActive()) return '';
  var pl = isPlayer(), rev = canApproveResults(), note = '';
  if(RS_STATE === '') note = '⏳ ' + rsL('Đang tải kết quả đã gửi…', 'Loading submitted results…');
  else if(RS_STATE === 'denied') note = '⚠️ ' + (pl ? rsL('Chức năng gửi kết quả chưa được bật, hãy báo admin.', 'Result submission is not enabled yet, contact an admin.')
    : rsL('Firebase chưa cho phép "submissions": thêm luật trong Firebase console để player gửi được kết quả.', 'Firebase does not allow "submissions" yet: add the rules in the Firebase console.'));
  else if(RS_STATE === 'err') note = '⚠️ ' + rsL('Không tải được kết quả đã gửi (mạng?).', 'Cannot load submitted results (network?).');
  var items = [], reps = [];
  (typeof amSeasonIds === 'function' ? amSeasonIds() : []).forEach(function(sid){
    var s = state.seasons[sid], subs = RS_SUBS[rsFbKey(sid)];
    if(!subs) return;
    var ms, started;
    try { ms = collectSeasonMatches(s); } catch(e){ return; }
    started = rsStartedRounds(ms, s);
    ms.forEach(function(m){
      if(!rev) return;
      var sub = m.res ? null : rsPending(sid, m.key), rp = rsReport(sid, m.key), t = rsTeams(s, m);
      var where = '<span class="rs-where"><b class="no-i18n">' + escapeHtml(s.name || sid) + '</b> · ' + escapeHtml(String(m.stage)) + '</span>';
      var go = '<button type="button" class="am-open" data-rs-goto data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(m.key) + '" title="' + escapeHtml(rsL('Mở trận này trong giải', 'Open this match in its season')) + '">↗</button>';
      var noGTxt = ' <span class="kg-warn">⚠️ ' + rsL('không có tỉ số từng trận (luật Firebase thiếu "g"?)', 'no per-game scores (Firebase rules missing "g"?)') + '</span>';
      if(rp) reps.push({ ts: +rp.ts || 0, html: '<div class="rs-item rs-item-rep">' + where +
        '<span class="rs-match"><span class="no-i18n">' + escapeHtml(t[0]) + '</span> <span class="rs-old no-i18n">' + rsCurTxt(sid, m.key) + '</span> → <b class="no-i18n">' + rsScoreTxt(rp) + '</b> <span class="no-i18n">' + escapeHtml(t[1]) + '</span>' + (rsIsKo(m.key) && !rsGames(rp) ? noGTxt : '') + '</span>' +
        '<span class="rs-why no-i18n">“' + escapeHtml(rp.rp) + '”</span>' +
        '<span class="rs-by muted no-i18n">' + escapeHtml(String(rp.by || '?')) + (rp.ts ? ' · ' + rsWhen(rp.ts) : '') + '</span>' +
        '<span class="rs-acts">' + (rsCanReview(sid) ? '<button type="button" class="ghost rs-ok" data-rs-rok data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(m.key) + '">✅ ' + rsL('Áp dụng', 'Apply') + '</button>' +
          '<button type="button" class="ghost rs-rej" data-rs-rno data-rs-sid="' + escapeHtml(sid) + '" data-rs-key="' + escapeHtml(m.key) + '">✖ ' + rsL('Bỏ qua', 'Dismiss') + '</button>' : '') + go + '</span></div>' });
      if(!sub) return;
      var noG = rsIsKo(m.key) && !rsGames(sub) ? noGTxt : '';
      items.push({ ts: +sub.ts || 0, live: !!started[m.round], html: '<div class="rs-item">' + where +
        '<span class="rs-match"><span class="no-i18n">' + escapeHtml(t[0]) + '</span> <b class="no-i18n">' + rsScoreTxt(sub) + '</b> <span class="no-i18n">' + escapeHtml(t[1]) + '</span>' + noG + '</span>' +
        '<span class="rs-by muted no-i18n">' + escapeHtml(String(sub.by || '?')) + (sub.ts ? ' · ' + rsWhen(sub.ts) : '') + '</span>' +
        '<span class="rs-acts">' + rsReviewBtns(sid, m.key) + go + '</span></div>' });
    });
  });
  items.sort(function(a, b){ return a.ts - b.ts; });
  reps.sort(function(a, b){ return a.ts - b.ts; });
  var head = !rev ? rsL('📨 Bạn đã gửi, đang chờ duyệt', '📨 Your submissions awaiting approval') : rsL('📨 Chờ duyệt', '📨 Awaiting approval');
  var html = '<div class="rs-panel">';
  if(pl) html += '<div class="rs-help muted">' + rsL('Bấm <b>📨 Gửi</b> ở trận chưa có kết quả. Mỗi trận chỉ gửi được 1 lần và không sửa được; kết quả chỉ được lưu khi admin/mod duyệt. Kết quả đã gửi / đã lưu bị sai? Bấm <b>🚩 Report</b>, admin/mod sẽ kiểm tra và sửa bằng tay.',
    'Press <b>📨 Send</b> on a match without a result. Each match can be submitted once and cannot be edited; it is saved only after an admin/mod approves it. A submitted / saved result is wrong? Press <b>🚩 Report</b>, an admin/mod checks and fixes it by hand.') + '</div>';
  if(note) html += '<div class="rs-note">' + note + '</div>';
  if(reps.length) html += '<div class="rs-sub rs-reps"><div class="rs-subhead">🚩 Report ' + rsL('chờ xử lý (duyệt tay)', 'to review (manual)') + ' <span class="rs-count rs-count-rep">' + reps.length + '</span></div>' +
    '<div class="rs-items">' + reps.map(function(i){ return i.html; }).join('') + '</div></div>';
  var auto = rsAutoOn(), autoIc = '<span class="rs-auto-ic' + (auto ? ' on' : '') + '" title="' + escapeHtml(auto
    ? rsL('Đang tự động duyệt kết quả của vòng đang đá dở', 'Results of rounds in progress are approved automatically')
    : rsL('Tự động duyệt đang tắt', 'Auto approve is off')) + '">' + (auto ? '🤖 Auto' : '⏸️ Manual') + '</span>';
  var autoCtl = '';
  if(rev && isSuperAdmin()) autoCtl = '<button type="button" class="ghost rs-auto' + (auto ? ' on' : '') + '" data-rs-auto aria-pressed="' + auto + '" title="' + escapeHtml(auto
    ? rsL('Đang BẬT: kết quả gửi lên cho vòng đang đá dở được duyệt tự động. Bấm để tắt.', 'ON: submissions for rounds in progress are approved automatically. Click to turn off.')
    : rsL('Đang TẮT. Bấm để tự động duyệt kết quả gửi lên cho vòng đang đá dở.', 'OFF. Click to approve submissions for rounds in progress automatically.')) + '">' +
    (auto ? '🤖 Auto Approve: ' + rsL('BẬT', 'ON') : '⏸️ Auto Approve: ' + rsL('TẮT', 'OFF')) + '</button>';
  else if(rev) autoCtl = autoIc;
  // Rounds already started (≥1 score) first, then rounds not played yet.
  var part = function(live, label){
    var list = items.filter(function(i){ return i.live === live; });
    return '<div class="rs-sub' + (live ? ' rs-live' : ' rs-later') + '"><div class="rs-subhead">' + label + ' <span class="rs-count">' + list.length + '</span>' + (live && rev ? ' ' + autoIc : '') + '</div>' +
      (list.length ? '<div class="rs-items">' + list.map(function(i){ return i.html; }).join('') + '</div>' : '<div class="muted rs-empty">' + rsL('Không có.', 'None.') + '</div>') + '</div>';
  };
  if(items.length || rev) html += '<div class="rs-head">' + head + ' <span class="rs-count">' + items.length + '</span>' + (autoCtl ? ' ' + autoCtl : '') + '</div>' +
    (items.length ? part(true, '⏳ ' + rsL('Vòng đang đá dở', 'Rounds in progress')) + part(false, '⚪ ' + rsL('Vòng chưa diễn ra', 'Rounds not started'))
      : '<div class="muted rs-empty">' + rsL('Không có kết quả nào chờ duyệt.', 'Nothing to approve.') + '</div>');
  return html + '</div>';
}

// Badge / send button under the matches of the season views.
function rsDecorate(){
  if(typeof state === 'undefined' || !state || !state.seasons) return;
  var sid = state.current, s = state.seasons[sid], on = !!s && rsActive(), known = null;
  var isKnown = function(key){
    if(!known){ known = {}; try { collectSeasonMatches(s).forEach(function(m){ if(m.rest == null) known[m.key] = 1; }); } catch(e){} }
    return !!known[key];
  };
  document.querySelectorAll('main.container:not(.stats-page) [data-key]').forEach(function(el){
    var key = el.getAttribute('data-key'), html = '';
    if(on && el.querySelector('input.scoreH')){
      var sub = rsPending(sid, key), rp = rsReport(sid, key), parts = '';
      if(sub) parts = rsBadge(sub) + rsReviewBtns(sid, key);
      else if(rsCanSend(sid, key) && isKnown(key)) parts = rsSendBtn(sid, key, false);
      if(rp) parts += rsRepLine(sid, key, rp);
      else if(rsCanReport(sid, key) && rsRepWorth(s, key, sub) && isKnown(key)) parts += rsRepBtn(sid, key, false);
      if(parts) html = '<div class="rs-line">' + parts + '</div>';
    }
    var line = el.querySelector(':scope > .rs-line');
    if((el.getAttribute('data-rs-sig') || '') === html && !!line === !!html) return;
    if(line) line.remove();
    if(html){ el.insertAdjacentHTML('beforeend', html); el.setAttribute('data-rs-sig', html); }
    else el.removeAttribute('data-rs-sig');
  });
}
var rsTimer = null;
function rsSchedule(){ clearTimeout(rsTimer); rsTimer = setTimeout(function(){ rsDecorate(); rsSyncToggle(); }, 150); }

// Hide / unhide the submission lines under the season-view matches (button next to 📤 Export,
// remembered per browser; the round export image follows the same choice).
function rsHidden(){ try { return localStorage.getItem('pesRsHide') === '1'; } catch(e){ return false; } }
function rsSyncToggle(){
  var hide = rsHidden();
  document.body.classList.toggle('rs-hide', hide);
  var btn = document.getElementById('btnRsToggle');
  if(!btn) return;
  btn.hidden = !rsActive();
  btn.classList.toggle('rs-toggle-off', hide);
  var txt = hide ? rsL('📨 Hiện submit', '📨 Show submit') : rsL('📨 Ẩn submit', '📨 Hide submit');
  if(btn.textContent !== txt) btn.textContent = txt; // body observer → avoid a re-schedule loop
  btn.title = hide ? rsL('Đang ẩn dòng gửi/duyệt kết quả dưới các trận, bấm để hiện lại', 'Submission lines under the matches are hidden, click to show them')
    : rsL('Ẩn dòng gửi/duyệt kết quả dưới các trận (ảnh Export cũng không có)', 'Hide the submission lines under the matches (also left out of the Export image)');
}
function rsToggleHidden(){
  try { localStorage.setItem('pesRsHide', rsHidden() ? '0' : '1'); } catch(e){}
  rsSyncToggle();
}

function rsRefreshUi(){
  if(document.body.classList.contains('page-stats') && typeof statsTab !== 'undefined' && statsTab === 'admin' && typeof renderStatsPage === 'function'){
    var ae = document.activeElement;
    if(!(ae && ae.tagName === 'INPUT' && ae.closest && ae.closest('#statsPage .am-row'))){ // never disturb typing
      var y = window.scrollY;
      renderStatsPage();
      window.scrollTo(0, y);
    }
  }
  rsSchedule();
}

// ---------- Submit dialog (player) ----------
function rsDialog(){
  var dlg = document.getElementById('rsDialog');
  if(dlg) return dlg;
  dlg = document.createElement('dialog');
  dlg.id = 'rsDialog';
  dlg.className = 'kg-dialog rs-dialog';
  document.body.appendChild(dlg);
  dlg.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-rs-act]');
    if(!b) return;
    if(b.getAttribute('data-rs-act') === 'cancel') dlg.close();
    else rsDialogSend();
  });
  dlg.addEventListener('keydown', function(e){
    if(e.key === 'Enter' && e.target && e.target.tagName === 'INPUT'){
      e.preventDefault();
      if(rsCur && rsCur.ko){ // per-game rows: Enter = next box, send from the last one
        var ins = [].slice.call(dlg.querySelectorAll('.kg-row input')), i = ins.indexOf(e.target);
        if(i !== -1 && i < ins.length - 1){ ins[i + 1].focus(); return; }
      }
      rsDialogSend();
    }
  });
  var pv = function(){ if(rsCur && rsCur.ko) rsKoPreview(); };
  dlg.addEventListener('input', pv);
  dlg.addEventListener('change', pv);
  return dlg;
}

// Score inputs of the dialogs: one score, or up to KG_MAX game rows for a knock-out series (Bo3/Bo5).
function rsScoreHtml(key, t, mn){
  if(!rsIsKo(key)) return '<div class="rs-score"><span class="rs-t rs-th no-i18n">' + escapeHtml(t[0]) + '</span>' +
    '<input type="number" min="' + mn + '" max="99" inputmode="numeric" class="rs-h">' +
    '<span class="am-dash">-</span>' +
    '<input type="number" min="' + mn + '" max="99" inputmode="numeric" class="rs-a">' +
    '<span class="rs-t no-i18n">' + escapeHtml(t[1]) + '</span></div>';
  var rows = '';
  for(var i = 0; i < KG_MAX; i++){
    rows += '<div class="kg-row"><span class="kg-n">' + rsL('Trận ', 'Game ') + (i + 1) + '</span>' +
      '<input type="number" min="0" max="99" inputmode="numeric" class="kg-h">' +
      '<span>–</span><input type="number" min="0" max="99" inputmode="numeric" class="kg-a">' +
      '<select class="kg-p" data-no-search disabled title="' + escapeHtml(rsL('Thắng luân lưu (trận hòa)', 'Penalty winner (drawn game)')) + '">' +
      '<option value="">Pen: —</option><option value="h">' + escapeHtml(t[0]) + '</option><option value="a">' + escapeHtml(t[1]) + '</option></select></div>';
  }
  return '<div class="kg-teams no-i18n"><b>' + escapeHtml(t[0]) + '</b> <span class="muted">vs</span> <b>' + escapeHtml(t[1]) + '</b></div>' +
    '<div class="muted kg-help">' + rsL('Trận knock-out (Bo3/Bo5): nhập tỉ số TỪNG TRẬN đã đá (tối đa ' + KG_MAX + ', bỏ trống trận không đá). Tỉ số loạt = số trận thắng, tự tính. Trận hòa: chọn đội thắng luân lưu.',
      'Knock-out match (Bo3/Bo5): enter the score of EACH game played (max ' + KG_MAX + ', leave unplayed games empty). The series score = games won, computed for you. Drawn game: pick the penalty winner.') + '</div>' +
    '<div class="kg-rows">' + rows + '</div><div class="kg-series rs-series"></div>';
}

// Knock-out rows → { hg, ag (games won), games, g (sub.g string), err }.
function rsReadKo(dlg){
  var games = [], bad = false;
  dlg.querySelectorAll('.kg-row').forEach(function(r){
    var h = r.querySelector('.kg-h').value.trim(), a = r.querySelector('.kg-a').value.trim(), p = r.querySelector('.kg-p').value;
    if(h === '' && a === '') return;
    if(h === '' || a === '' || !rsScoreOk(+h) || !rsScoreOk(+a)){ bad = true; return; }
    var g = { h: +h, a: +a };
    if(g.h === g.a && (p === 'h' || p === 'a')) g.p = p;
    games.push(g);
  });
  var sr = kgSeries(games), x = { hg: sr.h, ag: sr.a, games: games, g: rsGamesStr(games) };
  if(bad) x.err = rsL('Có trận chưa nhập đủ tỉ số 2 đội (số nguyên 0-99).', 'A game is missing a score (whole numbers 0-99).');
  else if(!games.length) x.err = rsL('Nhập tỉ số ít nhất 1 trận.', 'Enter the score of at least 1 game.');
  else if(sr.h === sr.a) x.err = rsL('Loạt đấu chưa có đội thắng (trận hòa: chọn đội thắng luân lưu).', 'The series has no winner yet (drawn game: pick the penalty winner).');
  return x;
}
function rsKoPreview(){
  var dlg = rsDialog(), out = dlg.querySelector('.rs-series');
  if(!out || !rsCur) return;
  dlg.querySelectorAll('.kg-row').forEach(function(r){
    var h = r.querySelector('.kg-h').value.trim(), a = r.querySelector('.kg-a').value.trim(), p = r.querySelector('.kg-p');
    var draw = h !== '' && a !== '' && +h === +a;
    p.disabled = !draw;
    if(!draw) p.value = '';
  });
  var x = rsReadKo(dlg), t = rsCur.names;
  out.innerHTML = rsL('Tỉ số loạt: ', 'Series: ') + '<span class="no-i18n">' + escapeHtml(t[0]) + '</span> <b>' + x.hg + ' – ' + x.ag + '</b> <span class="no-i18n">' + escapeHtml(t[1]) + '</span>' +
    (x.err && x.games.length ? ' <span class="kg-warn">' + escapeHtml(x.err) + '</span>' : '');
}
function rsFocusFirst(dlg){
  var h = dlg.querySelector('.rs-h, .kg-h');
  try { h.focus(); } catch(e){}
}

function rsOpenDialog(sid, key){
  var s = state.seasons[sid], m = s && rsMatch(s, key);
  if(!m || !rsCanSend(sid, key)){
    toast(RS_STATE !== 'ok' ? rsL('Chưa gửi được kết quả lúc này', 'Cannot submit right now') : rsL('Trận này không còn gửi được kết quả', 'This match can no longer be submitted'));
    rsRefreshUi();
    return;
  }
  var t = rsTeams(s, m), dlg = rsDialog();
  rsCur = { sid: sid, key: key, names: t, ko: rsIsKo(key) };
  dlg.innerHTML = '<div class="kg-wrap"><div class="kg-head"><strong>📨 ' + rsL('Gửi kết quả', 'Submit result') + '</strong>' +
    '<div class="muted"><span class="no-i18n">' + escapeHtml(s.name || sid) + '</span> · ' + escapeHtml(String(m.stage)) + '</div></div>' +
    rsScoreHtml(key, t, 0) +
    '<div class="rs-warn">⚠️ ' + (hasPerm('autosub')
      ? rsL('Mỗi trận chỉ gửi được 1 lần và KHÔNG sửa được. 🤖 Tài khoản của bạn được tự duyệt: kết quả của vòng đang đá sẽ tự lên hệ thống sau vài phút (trận knock-out vẫn chờ duyệt).',
        'Each match can be submitted ONCE and cannot be edited. 🤖 Your account is auto-approved: results of rounds in progress are saved within a few minutes (knock-out matches still wait for approval).')
      : rsL('Mỗi trận chỉ gửi được 1 lần và KHÔNG sửa được. Kết quả chỉ được lưu khi admin/mod duyệt.',
        'Each match can be submitted ONCE and cannot be edited. The result is saved only after an admin/mod approves it.')) + '</div>' +
    '<div class="kg-warn rs-err"></div>' +
    '<div class="kg-actions"><button type="button" class="ghost" data-rs-act="cancel">' + rsL('Hủy', 'Cancel') + '</button>' +
    '<button type="button" class="rs-hot" data-rs-act="send">📨 ' + rsL('Gửi', 'Send') + '</button></div></div>';
  if(typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', 'open');
  if(rsCur.ko) rsKoPreview();
  rsFocusFirst(dlg);
}

// 🚩 Report dialog (player): right score + reason.
function rsOpenRepDialog(sid, key){
  var s = state.seasons[sid], m = s && rsMatch(s, key);
  if(!m || !rsCanReport(sid, key)){
    toast(RS_STATE !== 'ok' ? rsL('Chưa gửi được report lúc này', 'Cannot report right now') : rsL('Trận này không report được (đã có report chờ xử lý?)', 'This match cannot be reported (a report is already open?)'));
    rsRefreshUi();
    return;
  }
  var t = rsTeams(s, m), dlg = rsDialog(), mn = pesNpKey(key) ? PES_NP : 0;
  rsCur = { sid: sid, key: key, names: t, rep: true, ko: rsIsKo(key) };
  dlg.innerHTML = '<div class="kg-wrap"><div class="kg-head"><strong>🚩 ' + rsL('Report kết quả', 'Report a result') + '</strong>' +
    '<div class="muted"><span class="no-i18n">' + escapeHtml(s.name || sid) + '</span> · ' + escapeHtml(String(m.stage)) + '</div></div>' +
    '<div class="rs-cur">' + rsL('Kết quả hiện tại', 'Current result') + ': <b class="no-i18n">' + escapeHtml(t[0]) + ' ' + rsCurTxt(sid, key) + ' ' + escapeHtml(t[1]) + '</b></div>' +
    '<div class="muted rs-cur">' + rsL('Tỉ số đúng', 'Right score') + (mn ? ' (' + rsL('-1 = Không thi đấu', '-1 = Not played') + ')' : '') + ':</div>' +
    rsScoreHtml(key, t, mn) +
    '<label class="rs-why-l">' + rsL('Lý do', 'Reason') + '<textarea class="rs-why-in" maxlength="200" rows="3" placeholder="' +
      escapeHtml(rsL('VD: gửi nhầm tỉ số, đã đá nhưng bị xử -1 : -1, ảnh kết quả ở Slack…', 'E.g. wrong score sent, played but ruled -1 : -1, result photo on Slack…')) + '"></textarea></label>' +
    '<div class="rs-warn">⚠️ ' + rsL('Mỗi trận chỉ có 1 report chờ xử lý. Report KHÔNG tự duyệt: admin/mod kiểm tra rồi áp dụng hoặc bỏ qua bằng tay.',
      'One open report per match. Reports are NEVER auto-approved: an admin/mod checks, then applies or dismisses it by hand.') + '</div>' +
    '<div class="kg-warn rs-err"></div>' +
    '<div class="kg-actions"><button type="button" class="ghost" data-rs-act="cancel">' + rsL('Hủy', 'Cancel') + '</button>' +
    '<button type="button" class="rs-rep rs-rep-hot" data-rs-act="send">🚩 ' + rsL('Gửi report', 'Send report') + '</button></div></div>';
  if(typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', 'open');
  if(rsCur.ko) rsKoPreview();
  rsFocusFirst(dlg);
}

function rsDialogRepSend(){
  var dlg = rsDialog(), err = dlg.querySelector('.rs-err'), btn = dlg.querySelector('[data-rs-act="send"]'), cur = rsCur;
  var why = dlg.querySelector('.rs-why-in').value.trim(), ko = cur.ko ? rsReadKo(dlg) : null, hg, ag;
  if(ko){
    if(ko.err){ err.textContent = ko.err; return; }
    hg = ko.hg; ag = ko.ag;
  } else {
    var hv = dlg.querySelector('.rs-h').value.trim(), av = dlg.querySelector('.rs-a').value.trim();
    hg = +hv; ag = +av;
    if(hv === '' || av === '' || !rsSubOk({ hg: hg, ag: ag }, cur.key)){
      err.textContent = pesNpKey(cur.key) ? rsL('Nhập đủ tỉ số 2 đội (số nguyên 0-99, hoặc -1 = Không thi đấu).', 'Enter both scores (whole numbers 0-99, or -1 = Not played).')
        : rsL('Nhập đủ tỉ số 2 đội (số nguyên 0-99).', 'Enter both scores (whole numbers 0-99).');
      return;
    }
  }
  if(!why){ err.textContent = rsL('Nhập lý do report.', 'Enter the reason of the report.'); return; }
  var txt = cur.names[0] + ' ' + rsScoreTxt({ hg: hg, ag: ag, g: ko ? ko.g : '' }) + ' ' + cur.names[1];
  if(!confirm(rsL('Gửi report: ' + txt + '?\nLý do: ' + why, 'Send the report: ' + txt + '?\nReason: ' + why))) return;
  btn.disabled = true;
  err.textContent = '';
  rsSend(cur.sid, cur.key, hg, ag, { rp: why, g: ko ? ko.g : '' }).then(function(res){
    dlg.close();
    toast(rsL('🚩 Đã gửi report, chờ admin/mod xử lý', '🚩 Report sent, awaiting an admin/mod') + rsNoGamesTxt(res));
  }).catch(function(e){
    err.textContent = String(e.message || e);
    rsFetch();
  }).then(function(){ btn.disabled = false; });
}

function rsNoGamesTxt(res){
  return res && res.noGames ? rsL(' (⚠️ chưa lưu được tỉ số từng trận, chỉ có tỉ số loạt)', ' (⚠️ per-game scores not stored, series score only)') : '';
}

function rsDialogSend(){
  var dlg = rsDialog(), err = dlg.querySelector('.rs-err'), btn = dlg.querySelector('[data-rs-act="send"]');
  if(!rsCur || !btn || btn.disabled) return;
  if(rsCur.rep){ rsDialogRepSend(); return; }
  var ko = rsCur.ko ? rsReadKo(dlg) : null, hg, ag;
  if(ko){
    if(ko.err){ err.textContent = ko.err; return; }
    hg = ko.hg; ag = ko.ag;
  } else {
    var hv = dlg.querySelector('.rs-h').value.trim(), av = dlg.querySelector('.rs-a').value.trim();
    hg = +hv; ag = +av;
    if(hv === '' || av === '' || !rsScoreOk(hg) || !rsScoreOk(ag)){
      err.textContent = rsL('Nhập đủ tỉ số 2 đội (số nguyên 0-99).', 'Enter both scores (whole numbers 0-99).');
      return;
    }
  }
  var cur = rsCur, txt = cur.names[0] + ' ' + rsScoreTxt({ hg: hg, ag: ag, g: ko ? ko.g : '' }) + ' ' + cur.names[1];
  if(!confirm(rsL('Gửi kết quả ' + txt + '?\nSau khi gửi sẽ KHÔNG sửa được.',
    'Submit ' + txt + '?\nIt cannot be edited afterwards.'))) return;
  btn.disabled = true;
  err.textContent = '';
  rsSend(cur.sid, cur.key, hg, ag, ko ? { g: ko.g } : null).then(function(res){
    dlg.close();
    toast((hasPerm('autosub') ? rsL('🤖 Đã gửi, kết quả sẽ tự lên hệ thống sau vài phút', '🤖 Sent, it will be saved automatically within a few minutes')
      : rsL('📨 Đã gửi, chờ admin/mod duyệt', '📨 Sent, awaiting approval')) + rsNoGamesTxt(res));
  }).catch(function(e){
    err.textContent = String(e.message || e);
    rsFetch();
  }).then(function(){ btn.disabled = false; });
}

// ---------- Wiring ----------
document.addEventListener('click', function(e){
  var t = e.target, b = t && t.closest && t.closest('[data-rs-send],[data-rs-ok],[data-rs-rej],[data-rs-goto],[data-rs-rep],[data-rs-rok],[data-rs-rno]');
  if(t && t.closest && t.closest('#btnRsToggle')){ rsToggleHidden(); return; }
  if(t && t.closest && t.closest('[data-rs-auto]')){ e.preventDefault(); rsSetAuto(!rsAutoOn()); return; }
  if(!b){
    if(t && t.closest && t.closest('#btnAdminFixtures,[data-sp-tab="admin"]') && Date.now() - rsLastFetch > 10000) rsFetch();
    return;
  }
  e.preventDefault();
  e.stopPropagation(); // capture phase: keep row click handlers of the season views out of it
  var sid = b.getAttribute('data-rs-sid'), key = b.getAttribute('data-rs-key');
  if(b.hasAttribute('data-rs-send')) rsOpenDialog(sid, key);
  else if(b.hasAttribute('data-rs-ok')) rsApprove(sid, key);
  else if(b.hasAttribute('data-rs-rej')) rsReject(sid, key);
  else if(b.hasAttribute('data-rs-rep')) rsOpenRepDialog(sid, key);
  else if(b.hasAttribute('data-rs-rok')) rsRepApprove(sid, key);
  else if(b.hasAttribute('data-rs-rno')) rsRepDismiss(sid, key);
  else if(typeof amGoto === 'function') amGoto(sid, key);
}, true);

document.addEventListener('visibilitychange', function(){
  if(!document.hidden && rsActive() && Date.now() - rsLastFetch > 20000) rsFetch();
});

(function(){
  function tick(){
    var a = authSession(), u = a && rsActive() ? a.u + '|' + userPerms(a).join(',') : null;
    if(u !== rsLastUser){
      rsLastUser = u;
      RS_SUBS = {}; RS_STATE = ''; rsSig = '';
      if(u) rsFetch(); else rsRefreshUi();
      return;
    }
    if(u && !document.hidden && Date.now() - rsLastFetch > 60000) rsFetch();
  }
  function start(){
    rsSyncToggle();
    tick();
    setInterval(tick, 5000);
    new MutationObserver(function(muts){
      for(var i = 0; i < muts.length; i++){
        var t = muts[i].target;
        if(t && t.closest && (t.closest('.rs-line') || t.closest('.ko-games-line') || t.closest('#statsPage'))) continue;
        rsSchedule();
        return;
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
