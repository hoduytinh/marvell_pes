// Marvell PES Club - features/auto-post.js (shared global scope, load order set in index.html; after auto-remind.js)
// Tabs 📮 Post Round and 📰 PesNews of the 🤖 Auto page (auto-remind.js = the page, tabs 🔔 Remind and ⚙️ Setting).
// 📮 Post Round — posts a round as a NEW Slack message with the webhook (no thread_ts → top level in the
//   webhook's channel): "*[Season] Round*" + @channel (apMsg):
// - Per season: season.autoPost = {on, every (days ≥ 1), time 'HH:MM' Vietnam}. Per round the post record is
//   season.remind[round].post = {at (ms), by ('auto' | user)}. The post day IS the round's match day
//   (season.remind[round].date, the same field as in 🔔 Remind). A webhook returns no message link: the round's thread
//   link (season.remind[round].thread) is pasted by hand in 🔔 Remind → reminders / PesNews reply in it.
// - Posted = a post record or a thread link. Plan (apPlan): rounds in play order; base = match day of the last
//   posted / started round; each later unposted round is planned on its match day when set by hand, else
//   base + every days; never in the past (→ today); never on Saturday / Sunday (→ Monday); the next round counts
//   from this one (cumulative).
// - Auto post (GitHub Actions bot only, every hour): season ON, planned day = today, past the time.
// - 📮 by hand: posted from this browser with the webhook. ↩️ only removes the "posted" mark (delete the message in Slack).
// 📰 PesNews — random PesNews headlines (season-news.js) of a season posted into the Slack thread of a random
//   round in progress of that season that has a thread link:
// - state.autoRemind.news = {from, to} 'HH:MM' window (default 08:00-17:00); per season season.autoNews = {on, n news per post, k posts/day}.
// - The k post times of a day are random (fixed per day: apNewsSlots) inside the window.
// - Bot only: state.autoRemind.newsLog = {day, s: {sid: {p: posts done today, h: [hashes of today's news]}}};
//   all posts done → nothing more that day. No round in progress with a thread link → nothing is posted but the
//   post still counts. Nothing on Saturday / Sunday. 📣 posts one batch by hand (webhook, not counted).

var arTab = 'remind';
// Drafts while ✏️ editing (re-renders keep them): round days 'sid|round' → 'YYYY-MM-DD', season settings sid → {every, time},
// PesNews season settings sid → {n, k}, PesNews window {from, to}.
var apEdit = {}, apSetEdit = {}, apNewsEdit = {}, apWinEdit = null;

function apCfg(s){
  var c = (s && s.autoPost) || {};
  return { on: c.on === true, every: Math.max(1, arNum(c.every, 7)), time: /^\d\d:\d\d$/.test(c.time || '') ? c.time : '09:00' };
}
function apNewsCfg(s){
  var c = (s && s.autoNews) || {};
  return { on: c.on === true, n: Math.min(10, Math.max(1, arNum(c.n, 3))), k: Math.min(10, Math.max(1, arNum(c.k, 2))) };
}
function apNewsWin(){
  var c = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).news || {};
  var ok = function(v, d){ return /^\d\d:\d\d$/.test(v || '') ? v : d; }, f = ok(c.from, '08:00'), t = ok(c.to, '17:00');
  return f < t ? { from: f, to: t } : { from: '08:00', to: '17:00' };
}
function apSetSeason(s, key, patch){
  var c = s[key] && typeof s[key] === 'object' ? s[key] : (s[key] = {});
  Object.keys(patch).forEach(function(k){ c[k] = patch[k]; });
  saveAll();
}
function apMin(t){ var p = String(t).split(':'); return +p[0] * 60 + +p[1]; }
function apHM(m){ return (m < 600 ? '0' : '') + Math.floor(m / 60) + ':' + (m % 60 < 10 ? '0' : '') + m % 60; }
function apDm(d){ return d ? d.slice(8) + '/' + d.slice(5, 7) : ''; }
function apVnDay(ms){ return arVn(ms).toISOString().slice(0, 10); }
// 'YYYY-MM-DD' on Saturday / Sunday → the next Monday.
function apDow(d){ return new Date(d + 'T00:00:00Z').getUTCDay(); }
function apWeekend(d){ var w = apDow(d); return w === 0 || w === 6; }
function apWorkday(d){ var w = apDow(d); return w === 6 ? arAddDays(d, 2) : w === 0 ? arAddDays(d, 1) : d; }

// ---------- 📮 Post Round ----------
function apPostRec(x){ var r = (x.s.remind || {})[x.round] || {}; return r.post && typeof r.post === 'object' ? r.post : null; }
// arRounds + post (record | null), posted (record or thread link), plan (auto-post day, '' = none), planSet (= manual match day).
function apPlan(sid){
  var s = state.seasons[sid];
  if(!s) return [];
  var c = apCfg(s), today = arToday(), base = '';
  return arRounds(sid).map(function(x){
    x.post = apPostRec(x);
    x.posted = !!(x.post || x.ts);
    x.plan = '';
    x.planSet = false;
    if(x.posted || x.done > 0){ if(x.date && x.date > base) base = x.date; return x; }
    var p = x.date || (base ? arAddDays(base, c.every) : today);
    if(p < today) p = today;
    p = apWorkday(p);
    x.plan = p;
    x.planSet = !!x.date;
    base = p;
    return x;
  });
}
// {round: planned day} of a season with auto post ON (hint in the 🔔 Remind tab).
function apPlanMap(sid){
  var m = {};
  if(apCfg(state.seasons[sid]).on) apPlan(sid).forEach(function(x){ if(x.plan) m[x.round] = x.plan; });
  return m;
}
// Round to auto-post now (season ON, planned today, past the time) or null.
function apDue(sid){
  var c = apCfg(state.seasons[sid]), today = arToday();
  if(!c.on || arHHMM() < c.time) return null;
  return apPlan(sid).filter(function(x){ return x.plan === today; })[0] || null;
}

// Block Kit sections of ≤ 2900 characters (Slack limit 3000), never collapsed (expand).
function apBlocks(lines){
  var out = [], cur = '';
  lines.forEach(function(l){
    if(cur && cur.length + l.length + 1 > 2900){ out.push(cur); cur = ''; }
    cur += (cur ? '\n' : '') + l;
  });
  if(cur) out.push(cur);
  return out.map(function(t){ return { type: 'section', expand: true, text: { type: 'mrkdwn', text: t } }; });
}
// Round post: "*[Season] Round*" (bold) + <!channel> (notifies every member of the webhook's channel). Plain text, no blocks.
function apMsg(x){
  return { text: '*[' + arSlackEsc(x.s.name || x.sid) + '] ' + arSlackEsc(x.round) + '*\n<!channel>', blocks: null };
}

// ---------- 📰 PesNews ----------
// The k post times of a season's day (n news each): random in the window, the same all day (seeded by system|season|day).
function apNewsSlots(sid, day, c){
  var w = apNewsWin(), a = apMin(w.from), b = apMin(w.to), out = [];
  var rng = snRng(snHash(PES_SYSTEM_ID + '|' + sid + '|' + day));
  for(var i = 0; i < c.k; i++) out.push(a + Math.floor(rng() * (b - a + 1)));
  out.sort(function(x, y){ return x - y; });
  return out.map(function(m){ return { t: apHM(m), n: c.n }; });
}
function apNewsLog(sid){
  var l = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).newsLog || {}, x = l.day === arToday() && l.s && l.s[sid];
  return x ? { p: x.p || 0, h: x.h || [] } : { p: 0, h: [] };
}
// Rounds in progress with a Slack thread (where the news go).
function apNewsThreads(sid){ return arRounds(sid).filter(function(x){ return x.live && x.ts; }); }
// Posts due now: {n news per post, k posts, log} or null (OFF, outside the window (+1 h for the hourly bot), all done).
function apNewsDue(sid){
  var c = apNewsCfg(state.seasons[sid]), w = apNewsWin(), now = arHHMM();
  if(!c.on || apWeekend(arToday()) || now < w.from || now > arAddMin(w.to, 60)) return null;
  var L = apNewsLog(sid), due = apNewsSlots(sid, arToday(), c).slice(L.p).filter(function(x){ return x.t <= now; });
  return due.length ? { n: c.n, k: due.length, log: L } : null;
}
// PesNews HTML → Slack mrkdwn.
function apMrkdwn(h){
  return arSlackEsc(String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/?(b|strong)\b[^>]*>/gi, '*').replace(/<\/?(i|em)\b[^>]*>/gi, '_')
    .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'").replace(/&amp;/g, '&')).replace(/[ \t]+\n/g, '\n').trim();
}
// n random headlines of the season not posted today (used = hashes) → [{tag, text, h}].
function apNewsItems(s, n, used){
  if(typeof snData !== 'function') return [];
  var rng = snRng(Math.floor(Math.random() * 4294967296)), list, seen = {};
  try { var D = snData(s); list = snNews(D, snOdds(D, rng), rng, true); } catch(e){ console.warn('PesNews: cannot build the news', e); return []; }
  (used || []).forEach(function(h){ seen[h] = 1; });
  var pool = list.map(function(it){ var tx = apMrkdwn(it.html); return { tag: it.tag, text: tx, h: snHash(tx).toString(36) }; })
    .filter(function(it){ if(!it.text || seen[it.h]) return false; seen[it.h] = 1; return true; });
  return snShuffled(pool, rng).slice(0, n);
}
function apNewsMsg(s, items){
  var tags = typeof SN_TAGS !== 'undefined' ? SN_TAGS : {};
  var lines = ['📰 *PesNews* · 🏆 *' + arSlackEsc(s.name || '') + '*'];
  items.forEach(function(it){ lines.push('', '• ' + (tags[it.tag] ? '_' + arSlackEsc(tags[it.tag]) + '_ — ' : '') + it.text); });
  return { text: lines.join('\n'), blocks: apBlocks(lines) };
}

function apFind(sid, rd){ return apPlan(sid).filter(function(x){ return x.round === rd; })[0] || null; }

// 📮 by hand: new message in the webhook's channel (the reply is opaque: no message link → pasted by hand in 🔔 Remind).
function apPostNow(x){
  var hook = arDec(arCfg().hook);
  if(!hook){ alert(arL('Chưa có Slack webhook (tab ⚙️ Setting).', 'No Slack webhook (⚙️ Setting tab).')); return; }
  var today = arToday(), date = apWorkday(x.date && x.date <= today ? x.date : today), m = apMsg(x);
  if(!confirm(arL('Post vòng này lên Slack ngay (tin mới trong kênh của webhook, tag @channel)?', 'Post this round to Slack now (new message in the webhook\'s channel, tags @channel)?') + '\n\n' +
    m.text.replace('<!channel>', '@channel') + '\n\n→ ' +
    arL('Ngày thi đấu = ', 'Match day = ') + arFmtDate(date) + (apWeekend(today) ? arL(' (cuối tuần → thứ 2)', ' (weekend → Monday)') : '') + '. ' +
    arL('Sau đó: Slack → tin nhắn → ⋮ → Copy link → dán vào "Link thread Slack" của vòng (tab 🔔 Remind).',
      'Then: Slack → the message → ⋮ → Copy link → paste it as the round\'s "Slack thread link" (🔔 Remind tab).'))) return;
  arPost(hook, m.text, null, m.blocks).then(function(){
    if(date !== x.date) arSetRound(x.s, x.round, 'date', date);
    arSetRound(x.s, x.round, 'post', { at: Date.now(), by: String((authSession() || {}).u || '?') });
    toast('📮 ' + arL('Đã post ', 'Posted ') + x.round);
    try { if(typeof refreshSeasonUI === 'function') refreshSeasonUI(); } catch(e){ console.error(e); }
    arRender();
  }, function(e){ toast('⚠️ ' + (e && e.message || e)); });
}

// ↩️ Removes the "posted" mark (+ the match day set by the post). A webhook cannot delete the Slack message.
function apDelete(x){
  var p = x.post;
  if(!p) return;
  var again = apCfg(x.s).on && !x.ts ? '\n\n' + arL('Auto post đang BẬT → vòng này sẽ được lên lịch post lại tự động.', 'Auto post is ON → this round will be scheduled to be posted again.') : '';
  if(!confirm(arL('Bỏ đánh dấu "đã post" của ', 'Remove the "posted" mark of ') + (x.s.name || x.sid) + ' · ' + x.round + '?\n\n' +
    arL('Tin trên Slack KHÔNG bị xoá (webhook không xoá được) — hãy xoá tay trên Slack nếu cần.', 'The Slack message is NOT deleted (a webhook cannot) — delete it in Slack if needed.') + again)) return;
  if(p.at && x.date === apVnDay(p.at)) arSetRound(x.s, x.round, 'date', '');
  arSetRound(x.s, x.round, 'post', null);
  try { if(typeof refreshSeasonUI === 'function') refreshSeasonUI(); } catch(e){ console.error(e); }
  arRender();
}

// ---------- UI ----------
// Tab bar of the 🤖 Auto page (the Dashboard's sticky .view-tabs) + back to the season view.
function apTabsHtml(){
  var b = function(id, lbl){ return '<button type="button" class="view-tab ar-tab' + (arTab === id ? ' active' : '') + '" data-ar-tab="' + id + '">' + lbl + '</button>'; };
  return '<div class="view-tabs sp-tabs ar-tabs">' + b('remind', '🔔 Remind') + b('post', '📮 Post Round') + b('news', '📰 PesNews') + b('set', '⚙️ Setting') +
    '<button type="button" class="view-tab sp-back" data-ar-back>← ' + arL('Về mùa giải', 'Back to season') + '</button></div>';
}
function apBtns(edit, attrs, what){
  var tip = function(vi, en){ return arTip(vi, en); };
  return edit
    ? '<button type="button" class="primary" data-ap-save="' + what + '"' + attrs + tip('Lưu', 'Save') + '>💾</button>' +
      '<button type="button" class="ghost" data-ap-cancel="' + what + '"' + attrs + tip('Huỷ thay đổi', 'Discard changes') + '>✕</button>'
    : '<button type="button" class="ghost" data-ap-edit="' + what + '"' + attrs + tip('Sửa', 'Edit') + '>✏️</button>';
}
function apSwitch(on, attr, lblOn, lblOff){
  return '<button type="button" class="ar-toggle ap-toggle' + (on ? ' on' : '') + '" ' + attr + '>' + (on ? '🟢 ' + lblOn : '🔴 ' + lblOff) + '</button>';
}

function apPostStatus(x, c){
  var p = x.post;
  if(p) return '<span class="ar-lv ar-lv-normal">✅ ' + (p.by === 'auto' ? arL('Tự động', 'Auto') : arL('Tay', 'Manual')) + '</span> <small class="muted">' +
    (p.at ? apDm(apVnDay(p.at)) + ' ' + arHHMM(p.at) : '') + (p.by && p.by !== 'auto' ? ' · ' + escapeHtml(String(p.by)) : '') + '</small>';
  if(x.ts) return '<span class="ar-lv ar-lv-normal">✅ 🔗 ' + arL('Có link thread', 'Thread link') + '</span>';
  if(x.plan) return c.on
    ? '<span class="ar-lv ar-lv-high">🗓️ ' + arL('Tự post ', 'Auto ') + apDm(x.plan) + ' ' + c.time + '</span>' + (x.planSet ? ' <small class="muted">✍️ ' + arL('ngày tay', 'manual day') + '</small>' : '')
    : '<span class="ar-lv ar-lv-off">🗓️ ' + arL('Dự kiến ', 'Planned ') + apDm(x.plan) + arL(' (auto đang tắt)', ' (auto off)') + '</span>';
  return '<span class="ar-lv ar-lv-off">' + (x.finished ? arL('Đã xong, chưa post', 'Finished, not posted') : arL('Đang đá, chưa post', 'In progress, not posted')) + '</span>';
}

function apPostSeasonHtml(sid){
  var rows = apPlan(sid);
  if(!rows.length) return '';
  var s = state.seasons[sid], c = apCfg(s), se = apSetEdit[sid], fk = 'p:' + sid;
  var next = rows.filter(function(x){ return x.plan; })[0], posted = rows.filter(function(x){ return x.posted; }).length;
  var editing = !!se || rows.some(function(x){ return apEdit[sid + '|' + x.round] != null; });
  var open = editing || !arFold()[fk], a = ' data-ap-sid="' + escapeHtml(sid) + '"';
  var sdis = se ? '' : ' disabled';
  return '<details class="ar-season" data-ar-fold="' + escapeHtml(fk) + '"' + (open ? ' open' : '') + '><summary class="ar-sname">🏆 ' + escapeHtml(s.name || sid) +
    ' <small class="muted">' + posted + '/' + rows.length + arL(' vòng đã post', ' round(s) posted') + '</small> ' +
    (c.on ? '<span class="ar-lv ar-lv-normal">🟢 Auto</span>' + (next ? ' <span class="ar-lv ar-lv-high">📮 ' + escapeHtml(next.round) + ' · ' + apDm(next.plan) + ' ' + c.time + '</span>' : '')
      : '<span class="ar-lv ar-lv-off">🔴 Auto OFF</span>') + '</summary>' +
    '<div class="ar-grid ar-setbox' + (se ? ' ar-editing' : '') + '">' +
      apSwitch(c.on, 'data-ap-toggle' + a, arL('Tự động post: BẬT', 'Auto post: ON'), arL('Tự động post: TẮT', 'Auto post: OFF')) +
      '<label>' + arL('Mỗi vòng cách nhau', 'One round every') + ' <input type="number" min="1" max="365" class="ar-num" data-ap-f="every"' + a + sdis +
        ' data-ar-key="pe|' + escapeHtml(sid) + '" value="' + escapeHtml(se ? se.every : c.every + '') + '"> ' + arL('ngày', 'day(s)') + '</label>' +
      '<label>' + arL('Giờ post (giờ VN)', 'Post time (Vietnam)') + ' <input type="time" data-ap-f="time"' + a + sdis +
        ' data-ar-key="pt|' + escapeHtml(sid) + '" value="' + escapeHtml(se ? se.time : c.time) + '"></label>' +
      '<span class="ar-setact">' + apBtns(!!se, a, 'set') + '</span></div>' +
    '<div class="ar-scroll"><table class="ar-table"><thead><tr><th>' + arL('Vòng', 'Round') + '</th><th>' + arL('Đã đá', 'Played') + '</th><th>' +
      arL('Ngày post = ngày thi đấu', 'Post day = match day') + '</th><th>' + arL('Trạng thái', 'Status') + '</th><th>Slack</th><th></th></tr></thead><tbody>' +
    rows.map(function(x){
      var k = sid + '|' + x.round, ed = apEdit[k], ra = a + ' data-ap-round="' + escapeHtml(x.round) + '"';
      var dv = ed != null ? ed : x.date || x.plan, auto = ed == null && !x.date && !!x.plan;
      return '<tr class="' + (x.posted ? 'ar-live' : 'ar-todo') + (ed != null ? ' ar-editing' : '') + '"><td>' + (x.posted ? '✅ ' : '⚪ ') + escapeHtml(x.round) + '</td>' +
        '<td>' + x.done + '/' + x.total + '</td>' +
        '<td><input type="date" data-ap-rdate' + ra + (ed != null ? '' : ' disabled') + (auto ? ' class="ar-auto"' : '') + ' data-ar-key="pd|' + escapeHtml(k) + '" value="' + escapeHtml(dv) + '"' +
          arTip('Cũng là ngày thi đấu bên 🔔 Remind. Nghiêng = ngày tự tính (vòng trước + số ngày); vòng chưa post không được chọn ngày quá khứ; xoá trống = tự tính.',
            'Also the match day in 🔔 Remind. Italic = computed (previous round + days); an unposted round cannot get a past day; clear = computed.') + '></td>' +
        '<td>' + apPostStatus(x, c) + '</td>' +
        '<td>' + (x.ts ? '<a href="' + escapeHtml(x.thread) + '" target="_blank" rel="noopener">💬 Slack ↗</a>'
          : x.post ? '<span class="ar-lv ar-lv-high"' + arTip('Slack → tin đã post → ⋮ → Copy link → dán vào "Link thread Slack" của vòng (tab 🔔 Remind) để nhắc nhở / PesNews trả lời vào đó',
            'Slack → the posted message → ⋮ → Copy link → paste it as the round\'s "Slack thread link" (🔔 Remind tab) so reminders / PesNews reply in it') + '>⚠️ ' + arL('Chưa có link', 'No link') + '</span>' : '') + '</td>' +
        '<td class="ar-act">' + (ed != null ? apBtns(true, ra, 'rd')
          : apBtns(false, ra, 'rd') +
            '<button type="button" class="ghost" data-ap-post' + ra + (x.posted ? ' disabled' : '') + arTip('Post vòng này lên Slack ngay', 'Post this round to Slack now') + '>📮</button>' +
            '<button type="button" class="ghost" data-ap-del' + ra + (x.post ? '' : ' disabled') + arTip('Bỏ đánh dấu "đã post" (tin trên Slack phải xoá tay)', 'Remove the "posted" mark (delete the Slack message by hand)') + '>↩️</button>') + '</td></tr>';
    }).join('') + '</tbody></table></div></details>';
}

function apPostBody(){
  var seasons = (typeof amSeasonIds === 'function' ? amSeasonIds() : []).map(apPostSeasonHtml).join('');
  return (arCfg().hook ? '' : '<div class="ar-help">⚠️ ' + arL('Chưa có Slack webhook → cài ở tab ⚙️ Setting (bot GitHub có thể dùng secret SLACK_WEBHOOK).', 'No Slack webhook → set it in the ⚙️ Setting tab (the GitHub bot may use the SLACK_WEBHOOK secret).') + '</div>') +
    '<div class="ar-help muted">' + arL(
      'Mỗi giải bật "Tự động post" sẽ được bot GitHub Actions (kiểm tra mỗi giờ) post từng vòng thành tin MỚI trong kênh của webhook: "[Tên giải] Vòng" in đậm + @channel (tag cả kênh), rồi ghi lại ngày post. Webhook không trả về link tin nhắn: tự copy link tin (Slack → ⋮ → Copy link) dán vào "Link thread Slack" của vòng ở tab 🔔 Remind → nhắc nhở và PesNews trả lời vào thread đó. Ngày post = ngày thi đấu: vòng sau = ngày của vòng đã post/đã đá gần nhất + số ngày cài đặt (cộng dồn), không bao giờ là ngày quá khứ, rơi vào Thứ 7 / Chủ nhật thì dời sang thứ 2; sửa tay ngày từng vòng được (sửa ở đây hay bên 🔔 Remind là một). 📮 = post tay ngay từ trình duyệt này, ↩️ = bỏ đánh dấu "đã post" (tin trên Slack phải xoá tay).',
      'Each season with "Auto post" ON gets its rounds posted by the GitHub Actions bot (checks every hour) as a NEW message in the webhook\'s channel: "[Season] Round" in bold + @channel (tags the whole channel), and the post day is recorded. A webhook returns no message link: copy the message link yourself (Slack → ⋮ → Copy link) into the round\'s "Slack thread link" in the 🔔 Remind tab → reminders and PesNews reply in that thread. Post day = match day: next round = day of the last posted / started round + the set days (cumulative), never in the past, Saturday / Sunday → Monday; each round\'s day can be set by hand (same field as in 🔔 Remind). 📮 = post now from this browser, ↩️ = remove the "posted" mark (delete the Slack message by hand).') + '</div>' +
    (seasons || '<div class="muted">' + arL('Không có giải đang mở.', 'No open season.') + '</div>');
}

function apNewsBody(){
  var w = apWinEdit, wv = w || apNewsWin(), wdis = w ? '' : ' disabled', today = arToday(), wkend = apWeekend(today);
  var ids = typeof amSeasonIds === 'function' ? amSeasonIds() : [];
  var rows = ids.map(function(sid){
    var s = state.seasons[sid], c = apNewsCfg(s), ed = apNewsEdit[sid], a = ' data-ap-sid="' + escapeHtml(sid) + '"', dis = ed ? '' : ' disabled';
    var th = apNewsThreads(sid).length, L = apNewsLog(sid), slots = apNewsSlots(sid, today, c);
    var plan = c.on && wkend ? '<span class="ar-lv ar-lv-off">🛌 ' + arL('Cuối tuần: không post', 'Weekend: no post') + '</span>' : c.on ? slots.map(function(x, i){ return (i < L.p ? '✅ ' : '⏳ ') + x.t; }).join(' · ') +
      (L.p >= slots.length ? ' <span class="ar-lv ar-lv-normal">' + arL('Đủ', 'Done') + '</span>' : '') : '—';
    return '<tr class="' + (c.on ? 'ar-live' : 'ar-todo') + (ed ? ' ar-editing' : '') + '"><td>🏆 ' + escapeHtml(s.name || sid) + '</td>' +
      '<td>' + apSwitch(c.on, 'data-apn-toggle' + a, 'ON', 'OFF') + '</td>' +
      '<td><input type="number" min="1" max="10" class="ar-num" data-apn-f="n"' + a + dis + ' data-ar-key="nn|' + escapeHtml(sid) + '" value="' + escapeHtml(ed ? ed.n : c.n + '') + '"></td>' +
      '<td><input type="number" min="1" max="10" class="ar-num" data-apn-f="k"' + a + dis + ' data-ar-key="nk|' + escapeHtml(sid) + '" value="' + escapeHtml(ed ? ed.k : c.k + '') + '"></td>' +
      '<td>' + (th ? '💬 ' + th : '<span class="ar-lv ar-lv-high"' + arTip('Không có vòng đang đá nào có link thread → các lượt không post thật nhưng vẫn được tính', 'No round in progress has a thread link → posts are not really sent but still counted') + '>⚠️ 0</span>') + '</td>' +
      '<td>' + plan + '</td>' +
      '<td class="ar-act">' + apBtns(!!ed, a, 'news') + (ed ? '' : '<button type="button" class="ghost" data-apn-send' + a + (th && !wkend ? '' : ' disabled') +
        (wkend ? arTip('Thứ 7 / Chủ nhật: không post PesNews', 'Saturday / Sunday: no PesNews')
          : arTip('Post ngay 1 lượt tin vào thread của 1 vòng đang đá (không tính vào lượt tự động)', 'Post one batch now into a round thread (not counted as an auto post)')) + '>📣</button>') + '</td></tr>';
  }).join('');
  return '<div class="ar-grid ar-setbox' + (w ? ' ar-editing' : '') + '">' +
      '<label>' + arL('Khung giờ post (giờ VN) từ', 'Post window (Vietnam) from') + ' <input type="time" data-apw-f="from" data-ar-key="nw|from"' + wdis + ' value="' + escapeHtml(wv.from) + '"></label>' +
      '<label>' + arL('đến', 'to') + ' <input type="time" data-apw-f="to" data-ar-key="nw|to"' + wdis + ' value="' + escapeHtml(wv.to) + '"></label>' +
      '<span class="ar-setact">' + apBtns(!!w, '', 'win') + '</span></div>' +
    '<div class="ar-help muted">' + arL(
      'Mỗi ngày, với mỗi giải đang BẬT, bot GitHub Actions (chạy mỗi giờ) chọn ngẫu nhiên các giờ post trong khung giờ trên (Lượt/ngày), mỗi lượt post một số tin PesNews ngẫu nhiên của giải (Tin/lượt, không lặp tin trong ngày) vào thread Slack của 1 vòng đang đá có link thread (chọn ngẫu nhiên). Post đủ số lượt thì ngừng tới hôm sau. Thứ 7 và Chủ nhật không post. Không có vòng đang đá nào có link thread → lượt đó không post thật nhưng vẫn được tính. Cột "Hôm nay": giờ post — ✅ đã tới lượt, ⏳ chưa tới.',
      'Every day, for each season ON, the GitHub Actions bot (runs every hour) picks random post times inside the window above (Posts/day); each post puts some random PesNews headlines of the season (News/post, no repeat within the day) into the Slack thread of a random round in progress that has a thread link. Once all posts are done it stops until the next day. Nothing on Saturday / Sunday. No round in progress with a thread link → that post is not really sent but still counted. "Today" column: post times — ✅ done, ⏳ not yet.') + '</div>' +
    (rows ? '<div class="ar-scroll"><table class="ar-table"><thead><tr><th>' + arL('Giải', 'Season') + '</th><th>Auto</th><th>' + arL('Tin/lượt', 'News/post') + '</th><th>' +
      arL('Lượt/ngày', 'Posts/day') + '</th><th>' + arL('Thread đang đá', 'Live threads') + '</th><th>' + arL('Hôm nay ', 'Today ') + apDm(today) + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>'
      : '<div class="muted">' + arL('Không có giải đang mở.', 'No open season.') + '</div>');
}

// Tab content (Post Round / PesNews), below the tab bar.
function apBodyHtml(){
  return arTab === 'post' ? apPostBody() : apNewsBody();
}

// ---------- Handlers ----------
function apSaveSet(sid){
  var d = apSetEdit[sid], s = state.seasons[sid];
  if(!d || !s) return true;
  var c = apCfg(s), every = parseInt(d.every, 10), time = String(d.time || '').trim();
  if(!(every >= 1 && every <= 365) || String(every) !== String(d.every).trim()){ alert(arL('Số ngày phải là số nguyên từ 1 đến 365.', 'Days must be a whole number 1-365.')); return false; }
  if(!/^\d\d:\d\d$/.test(time)){ alert(arL('Giờ post không hợp lệ.', 'Invalid post time.')); return false; }
  if(every === c.every && time === c.time){ delete apSetEdit[sid]; return true; }
  if(!confirm(arL('Lưu cài đặt post vòng của ', 'Save the round post settings of ') + (s.name || sid) + '?\n\n' +
    (every !== c.every ? '• ' + arL('Mỗi vòng cách nhau', 'One round every') + ': ' + c.every + '  →  ' + every + arL(' ngày', ' day(s)') + '\n' : '') +
    (time !== c.time ? '• ' + arL('Giờ post', 'Post time') + ': ' + c.time + '  →  ' + time + '\n' : '') +
    '\n' + arL('Lịch post các vòng chưa post (không có ngày tay) sẽ được tính lại.', 'The days of unposted rounds (without a manual day) are recomputed.'))) return false;
  apSetSeason(s, 'autoPost', { every: every, time: time });
  delete apSetEdit[sid];
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function apSaveDate(sid, rd){
  var k = sid + '|' + rd, v = apEdit[k], x = apFind(sid, rd);
  if(v == null || !x) return true;
  var date = arIsDate(v), today = arToday();
  if(v && !date){ alert(arL('Ngày không hợp lệ.', 'Invalid date.')); return false; }
  if(date && !x.posted && date < today){ alert(arL('Vòng chưa post: ngày post không được ở quá khứ (sớm nhất hôm nay).', 'Unposted round: the post day cannot be in the past (today at the earliest).')); return false; }
  var wk = date && !x.posted && apWeekend(date);
  if(wk) date = apWorkday(date);
  if(date === x.date){ delete apEdit[k]; return true; }
  var off = date ? Math.abs(arDays(today, date)) : 0;
  if(!confirm(arL('Đổi ngày của ', 'Change the day of ') + (x.s.name || sid) + ' · ' + rd + '?\n\n• ' + (x.date ? arFmtDate(x.date) : arL('(tự tính)', '(computed)')) + '  →  ' +
    (date ? arFmtDate(date) : arL('(tự tính)', '(computed)')) + (wk ? '  (' + arL('Thứ 7 / Chủ nhật → dời sang thứ 2', 'Saturday / Sunday → moved to Monday') + ')' : '') + '\n\n' + arL('Đây cũng là ngày thi đấu bên 🔔 Remind; các vòng sau (chưa có ngày tay) tính lại theo ngày này.',
      'This is also the match day in 🔔 Remind; later rounds (without a manual day) follow this day.') +
    (off > 60 ? '\n\n⚠️ ' + arL('Cách hôm nay ' + off + ' ngày — có nhập nhầm?', off + ' days from today — a typo?') : ''))) return false;
  arSetRound(x.s, rd, 'date', date);
  delete apEdit[k];
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  try { if(typeof refreshSeasonUI === 'function') refreshSeasonUI(); } catch(e){ console.error(e); }
  return true;
}
function apSaveNews(sid){
  var d = apNewsEdit[sid], s = state.seasons[sid];
  if(!d || !s) return true;
  var c = apNewsCfg(s), n = parseInt(d.n, 10), k = parseInt(d.k, 10);
  if(!(n >= 1 && n <= 10) || !(k >= 1 && k <= 10)){ alert(arL('Tin/lượt và Lượt/ngày: số nguyên 1-10.', 'News/post and Posts/day: whole numbers 1-10.')); return false; }
  if(n === c.n && k === c.k){ delete apNewsEdit[sid]; return true; }
  if(!confirm(arL('Lưu PesNews của ', 'Save PesNews of ') + (s.name || sid) + '?\n\n• ' + arL('Tin mỗi lượt post', 'News per post') + ': ' + c.n + '  →  ' + n + '\n• ' +
    arL('Lượt post mỗi ngày', 'Posts per day') + ': ' + c.k + '  →  ' + k + '\n\n= ' + n * k + arL(' tin/ngày', ' news/day'))) return false;
  apSetSeason(s, 'autoNews', { n: n, k: k });
  delete apNewsEdit[sid];
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function apSaveWin(){
  var d = apWinEdit;
  if(!d) return true;
  var w = apNewsWin(), f = String(d.from || '').trim(), t = String(d.to || '').trim();
  if(!/^\d\d:\d\d$/.test(f) || !/^\d\d:\d\d$/.test(t) || f >= t){ alert(arL('Khung giờ không hợp lệ (từ < đến).', 'Invalid window (from < to).')); return false; }
  if(f === w.from && t === w.to){ apWinEdit = null; return true; }
  if(!confirm(arL('Đổi khung giờ PesNews ', 'Change the PesNews window ') + w.from + '-' + w.to + '  →  ' + f + '-' + t + '?')) return false;
  var c = state.autoRemind || (state.autoRemind = {});
  c.news = Object.assign({}, c.news, { from: f, to: t });
  saveAll();
  apWinEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}

function apSendNews(sid){
  var s = state.seasons[sid], c = apNewsCfg(s), hook = arDec(arCfg().hook), th = apNewsThreads(sid);
  if(!s || !th.length || apWeekend(arToday())) return;
  if(!hook){ alert(arL('Chưa có Slack webhook (tab ⚙️ Setting).', 'No Slack webhook (⚙️ Setting tab).')); return; }
  var items = apNewsItems(s, c.n, apNewsLog(sid).h);
  if(!items.length){ alert(arL('Giải này chưa có tin PesNews nào.', 'This season has no PesNews yet.')); return; }
  var x = th[Math.floor(Math.random() * th.length)], m = apNewsMsg(s, items);
  if(!confirm(arL('Post vào thread ', 'Post into the thread of ') + x.round + '?\n\n' + m.text)) return;
  arPost(hook, m.text, x.ts, m.blocks).then(function(){ toast('📰 ' + arL('Đã post PesNews vào ', 'PesNews posted into ') + x.round); },
    function(e){ toast('⚠️ ' + (e && e.message || e)); });
}

function apPostToggle(sid){
  var s = state.seasons[sid], c = apCfg(s), on = !c.on;
  if(!s) return;
  var plan = '';
  if(on){
    var tmp = s.autoPost, list;
    s.autoPost = Object.assign({}, tmp, { on: true });
    list = apPlan(sid).filter(function(x){ return x.plan; }).slice(0, 4);
    s.autoPost = tmp;
    if(!tmp) delete s.autoPost;
    plan = list.length ? list.map(function(x){ return '• ' + x.round + ': ' + arFmtDate(x.plan) + ' ' + c.time + (x.planSet ? ' ✍️' : ''); }).join('\n') : arL('(không còn vòng nào chưa post)', '(no unposted round left)');
  }
  if(!confirm(on
    ? arL('BẬT tự động post vòng của ', 'Turn ON auto round posts for ') + (s.name || sid) + '?\n\n' + arL('Lịch dự kiến:', 'Planned:') + '\n' + plan +
      (arCfg().hook ? '' : '\n\n⚠️ ' + arL('Chưa có Slack webhook (tab ⚙️ Setting) → bot chỉ post được nếu có GitHub secret SLACK_WEBHOOK.', 'No Slack webhook (⚙️ Setting tab) → the bot can only post with the SLACK_WEBHOOK GitHub secret.'))
    : arL('TẮT tự động post vòng của ', 'Turn OFF auto round posts for ') + (s.name || sid) + '?')) return;
  apSetSeason(s, 'autoPost', { on: on });
  toast('📮 ' + (s.name || sid) + ': ' + (on ? 'ON' : 'OFF'));
}
function apNewsToggle(sid){
  var s = state.seasons[sid], c = apNewsCfg(s), on = !c.on;
  if(!s) return;
  if(!confirm(on
    ? arL('BẬT PesNews tự động cho ', 'Turn ON auto PesNews for ') + (s.name || sid) + '?\n\n' + c.k + arL(' lượt post/ngày × ', ' post(s)/day × ') + c.n +
      arL(' tin, trong khung ', ' news, within ') + apNewsWin().from + '-' + apNewsWin().to + arL(', vào thread của vòng đang đá.', ', into the thread of a round in progress.') +
      (apNewsThreads(sid).length ? '' : '\n\n⚠️ ' + arL('Hiện chưa có vòng đang đá nào có link thread → các lượt không post thật nhưng vẫn được tính.', 'No round in progress has a thread link yet → posts are not really sent but still counted.'))
    : arL('TẮT PesNews tự động cho ', 'Turn OFF auto PesNews for ') + (s.name || sid) + '?')) return;
  apSetSeason(s, 'autoNews', { on: on });
  toast('📰 ' + (s.name || sid) + ': ' + (on ? 'ON' : 'OFF'));
}

// Clicks of the Post Round / PesNews tabs (+ the tab bar). true = handled.
function apClick(e){
  var t = e.target, tb = t.closest('[data-ar-tab]');
  if(tb){ arTab = tb.getAttribute('data-ar-tab'); arRender(); window.scrollTo(0, 0); return true; }
  if(arTab !== 'post' && arTab !== 'news') return false;
  var sid = (t.closest('[data-ap-sid]') || { getAttribute: function(){ return ''; } }).getAttribute('data-ap-sid');
  var rdEl = t.closest('[data-ap-round]'), rd = rdEl ? rdEl.getAttribute('data-ap-round') : '';
  var b = t.closest('[data-ap-edit],[data-ap-cancel],[data-ap-save]');
  if(b){
    var act = b.hasAttribute('data-ap-edit') ? 'edit' : b.hasAttribute('data-ap-cancel') ? 'cancel' : 'save';
    var what = b.getAttribute('data-ap-' + act), x;
    if(what === 'set'){
      if(act === 'edit'){ var c = apCfg(state.seasons[sid]); apSetEdit[sid] = { every: c.every + '', time: c.time }; }
      else if(act === 'cancel') delete apSetEdit[sid];
      else if(!apSaveSet(sid)) return true;
    } else if(what === 'rd'){
      if(act === 'edit'){ x = apFind(sid, rd); if(x) apEdit[sid + '|' + rd] = x.date; }
      else if(act === 'cancel') delete apEdit[sid + '|' + rd];
      else if(!apSaveDate(sid, rd)) return true;
    } else if(what === 'news'){
      if(act === 'edit'){ var nc = apNewsCfg(state.seasons[sid]); apNewsEdit[sid] = { n: nc.n + '', k: nc.k + '' }; }
      else if(act === 'cancel') delete apNewsEdit[sid];
      else if(!apSaveNews(sid)) return true;
    } else if(what === 'win'){
      if(act === 'edit'){ var w = apNewsWin(); apWinEdit = { from: w.from, to: w.to }; }
      else if(act === 'cancel') apWinEdit = null;
      else if(!apSaveWin()) return true;
    }
    arRender();
    return true;
  }
  if(t.closest('[data-ap-toggle]')){ apPostToggle(sid); arRender(); return true; }
  if(t.closest('[data-apn-toggle]')){ apNewsToggle(sid); arRender(); return true; }
  if(t.closest('[data-apn-send]')){ apSendNews(sid); return true; }
  if(t.closest('[data-ap-post]')){ var xp = apFind(sid, rd); if(xp && !xp.posted) apPostNow(xp); return true; }
  if(t.closest('[data-ap-del]')){ var xd = apFind(sid, rd); if(xd && xd.post) apDelete(xd); return true; }
  return false;
}
// Drafts while typing. true = handled.
function apInput(e){
  var t = e.target, sid = t.getAttribute('data-ap-sid');
  var f = t.getAttribute('data-ap-f');
  if(f){ if(apSetEdit[sid]) apSetEdit[sid][f] = t.value; return true; }
  f = t.getAttribute('data-apn-f');
  if(f){ if(apNewsEdit[sid]) apNewsEdit[sid][f] = t.value; return true; }
  f = t.getAttribute('data-apw-f');
  if(f){ if(apWinEdit) apWinEdit[f] = t.value; return true; }
  if(t.hasAttribute('data-ap-rdate')){
    var k = sid + '|' + t.getAttribute('data-ap-round');
    if(apEdit[k] != null) apEdit[k] = t.value;
    return true;
  }
  return false;
}
function apReset(){ apEdit = {}; apSetEdit = {}; apNewsEdit = {}; apWinEdit = null; }
