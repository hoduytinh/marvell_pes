// Marvell PES Club - features/auto-weekly.js (shared global scope; loaded after auto-post.js)
// 🗞️ Weekly tab of the 🤖 Auto page: "PesNews Weekly", a sports-newspaper front page (one big JPEG drawn on a canvas,
// 2800 px wide) about the club since the previous edition, posted to Slack as a new message (webhook + image block).
// - Settings state.autoRemind.weekly = {on, days [0-6, 0 = Sunday], time 'HH:MM' (Vietnam), lang 'vi' | 'en', sids [season ids,
//   empty = every open season], secs [ticked optional sections], base [shown default parts, AW_BASE], k (sections drawn per
//   edition), top (standings rows)}.
// - Default parts (AW_BASE): masthead + lead story (always), numbers of the period, leaders, and per season standings with ▲▼
//   since the previous edition / title odds / groups, results of the period, next fixtures. Plus k sections drawn at random
//   among the ticked ones that have something to say (AW_SECS); the first one in AW_LEAD order becomes the lead story.
// - Period = since the previous edition (≤ 14 days ago), else the last 7 days. A result counts at its entry time
//   (result.at); older results without one count on their round's match day (noon).
// - Records state.autoRemind.wkLog = {id: {id, no, at, by ('auto' | user), day, from, to, sids, secs, title, img, path, slack, rk, n, g}}:
//   one per post; slack = message link pasted by hand; rk = {sid: [team idx by rank]} (▲▼ of the next edition).
// - Image in the repo: PesNews_Weekly/[system/]YYYY-MM-DD_HHMM_N<no>.jpg (browser: admin PAT; bot: GITHUB_TOKEN).
// - Auto (GitHub Actions bot .github/scripts/auto-remind.js draws the same canvas in headless Chrome): ON, today is a ticked
//   day, past the time, no edition yet today (manual or auto). No catch-up of missed days.

var AW_DIR = 'PesNews_Weekly';
var AW_SECS = [
  { k: 'upset', vi: 'Cú sốc của tuần', en: 'Upset of the week', tv: 'Đội có Elo thấp hơn nhiều (≥ 60) thắng đội mạnh hơn', te: 'A much lower-rated side (≥ 60 Elo) beats a stronger one' },
  { k: 'match', vi: 'Trận cầu của tuần', en: 'Match of the week', tv: 'Trận nhiều bàn thắng nhất (≥ 5 bàn)', te: 'The highest-scoring match (≥ 5 goals)' },
  { k: 'rout', vi: 'Chiến thắng đậm nhất', en: 'Biggest win', tv: 'Cách biệt lớn nhất (≥ 3 bàn)', te: 'The widest margin (≥ 3 goals)' },
  { k: 'star', vi: 'Ngôi sao của tuần', en: 'Star of the week', tv: 'Người chơi tăng nhiều Elo nhất trong kỳ', te: 'The player who gained the most Elo' },
  { k: 'flop', vi: 'Tuần đáng quên', en: 'Week to forget', tv: 'Người chơi mất nhiều Elo nhất trong kỳ', te: 'The player who lost the most Elo' },
  { k: 'form', vi: 'Phong độ', en: 'Form guide', tv: 'Chuỗi thắng / thua dài nhất (≥ 3 trận)', te: 'Longest winning / losing runs (≥ 3)' },
  { k: 'odds', vi: 'Cuộc đua vô địch', en: 'Title race', tv: 'Cơ hội vô địch (mô phỏng Elo)', te: 'Title chances (Elo simulation)' },
  { k: 'next', vi: 'Đại chiến sắp tới', en: 'Big match ahead', tv: 'Trận sắp tới giữa 2 đội mạnh nhất + dự đoán', te: 'The upcoming match between the strongest sides + prediction' },
  { k: 'elo', vi: 'Bảng phong thần Elo', en: 'Elo power ranking', tv: 'Top Elo của người chơi các giải được chọn', te: 'Top Elo among the players of the selected seasons' },
  { k: 'num', vi: 'Con số của tuần', en: 'Numbers of the week', tv: 'Hoà, giữ sạch lưới, đội ghi nhiều nhất… (≥ 3 trận)', te: 'Draws, clean sheets, top scorers… (≥ 3 matches)' },
  { k: 'debt', vi: 'Sổ nợ trận', en: 'Overdue matches', tv: 'Các vòng quá hạn còn trận chưa đá', te: 'Overdue rounds with unplayed matches' },
  { k: 'gossip', vi: 'Tin hành lang', en: 'Gossip', tv: 'Tin PesNews ngẫu nhiên của 1 giải', te: 'Random PesNews items of a season' },
  { k: 'h2h', vi: 'Kình địch', en: 'Rivalry', tv: 'Cặp đấu trong kỳ có lịch sử đối đầu dài nhất (≥ 3 lần gặp)', te: 'The pairing of the period with the longest head-to-head history (≥ 3 meetings)' },
  { k: 'move', vi: 'Biến động BXH', en: 'Table movers', tv: 'Đội leo / tụt nhiều bậc nhất so với số báo trước (≥ 2 bậc)', te: 'Biggest climbs / falls since the previous edition (≥ 2 places)' },
  { k: 'attack', vi: 'Hàng công khủng', en: 'Firepower', tv: 'Người chơi ghi nhiều bàn nhất trong kỳ (≥ 2 trận, ≥ 2 bàn/trận)', te: 'Most goals in the period (≥ 2 matches, ≥ 2 a game)' },
  { k: 'wall', vi: 'Bức tường thép', en: 'The wall', tv: 'Người chơi thủng lưới ít nhất mỗi trận (≥ 2 trận, ≤ 1 bàn/trận)', te: 'Fewest goals conceded a game (≥ 2 matches, ≤ 1 a game)' },
  { k: 'draw', vi: 'Vua hoà', en: 'Draw specialists', tv: 'Người chơi hoà nhiều nhất trong kỳ (≥ 2 trận hoà)', te: 'Most draws in the period (≥ 2)' },
  { k: 'narrow', vi: 'Thắng tối thiểu', en: 'Narrow wins', tv: 'Người chơi có nhiều trận thắng cách biệt 1 bàn nhất (≥ 2)', te: 'Most one-goal wins (≥ 2)' },
  { k: 'busy', vi: 'Chăm chỉ nhất', en: 'Busiest players', tv: 'Người chơi đá nhiều trận nhất trong kỳ (≥ 3 trận)', te: 'Most matches played in the period (≥ 3)' },
  { k: 'home', vi: 'Chủ nhà – đội khách', en: 'Home vs away', tv: 'Tỉ lệ chủ nhà thắng / hoà / khách thắng (≥ 4 trận)', te: 'Home wins / draws / away wins (≥ 4 matches)' },
  { k: 'bottom', vi: 'Cuộc chiến đáy bảng', en: 'Bottom of the table', tv: 'Nhóm cuối BXH của 1 giải đang đá (≥ 5 đội)', te: 'The bottom of a running league table (≥ 5 teams)' },
  { k: 'pred', vi: 'Góc dự đoán', en: 'Predictions', tv: 'Tỉ số dự đoán (Elo + phong độ) cho các trận sắp tới', te: 'Predicted scores (Elo + form) of upcoming matches' }
];
var AW_LEAD = ['upset', 'match', 'rout', 'star', 'h2h', 'next', 'odds', 'move', 'form', 'attack', 'wall', 'flop', 'bottom', 'home', 'narrow', 'draw', 'busy', 'pred', 'num', 'elo', 'debt', 'gossip'];
var AW_SEC = {};
AW_SECS.forEach(function(x){ AW_SEC[x.k] = x; });
// Default parts (fixed = always on; the others can be hidden in the settings).
var AW_BASE = [
  { k: 'head', vi: 'Tên báo', en: 'Masthead', fixed: true, tv: 'Luôn có', te: 'Always on' },
  { k: 'lead', vi: 'Tin chính', en: 'Lead story', fixed: true, tv: 'Luôn có: mục random nổi bật nhất, hoặc tin tổng hợp khi không bốc được mục nào', te: 'Always on: the strongest random section, else a summary' },
  { k: 'nums', vi: 'Dải con số của kỳ', en: 'Numbers ribbon', tv: 'Trận, bàn thắng, bàn/trận, hoà, giải có trận', te: 'Matches, goals, goals/game, draws, seasons in play' },
  { k: 'leaders', vi: 'Dẫn đầu các giải', en: 'Leaders', tv: 'Đội dẫn đầu / vô địch từng giải (cột phải)', te: 'Leader / champion of each season (right column)' },
  { k: 'table', vi: 'BXH / cửa vô địch', en: 'Standings / odds', tv: 'Mỗi giải: BXH (▲▼ so với số trước), hoặc top 2 vòng bảng, hoặc cửa vô địch', te: 'Per season: standings (▲▼ vs the previous edition), group top 2 or title odds' },
  { k: 'res', vi: 'Kết quả trong kỳ', en: 'Results', tv: 'Mỗi giải: kết quả các trận trong kỳ', te: 'Per season: results of the period' },
  { k: 'fix', vi: 'Lịch tới', en: 'Next fixtures', tv: 'Mỗi giải: các trận của vòng tới', te: 'Per season: matches of the next round' },
  { k: 'over', vi: 'Nhận định tổng quan (AI)', en: 'Overview (AI)', ai: true,
    tv: 'AI tự viết nhận định về tất cả các giải theo prompt bên dưới. Chỉ có khi 🗞️ Weekly = 🤖 AI (tab ⚙️ Setting) và AI viết đúng dữ liệu.',
    te: 'The AI writes an overview of all competitions from the prompt below. Only when 🗞️ Weekly = 🤖 AI (⚙️ Setting tab) and the AI passes the fact checks.' },
  { k: 'fun', vi: 'Góc hài hước (AI)', en: 'Fun corner (AI)', ai: true,
    tv: 'AI viết mẩu chuyện vui / châm biếm nhẹ về kỳ này theo prompt bên dưới. Chỉ có khi 🗞️ Weekly = 🤖 AI và AI viết đúng dữ liệu.',
    te: 'The AI writes a light-hearted piece about the period from the prompt below. Only when 🗞️ Weekly = 🤖 AI and the AI passes the fact checks.' }
];
var AW_BASE_OPT = AW_BASE.filter(function(x){ return !x.fixed; }).map(function(x){ return x.k; });
// Editor's briefs of the AI parts (state.autoRemind.weekly.pOver / pFun; empty = these defaults).
var AW_P_MAX = 2000;
var AW_P_OVER = 'Nhận định tổng quan tất cả các giải như một chuyên gia bình luận: cuộc đua vô địch, ai đang lên, ai đang hụt hơi, trận đáng chú ý nhất kỳ qua và điều cần theo dõi kỳ tới. Sắc sảo, có chút hài hước. 2-3 đoạn ngắn.';
var AW_P_FUN = 'Góc giải trí kiểu báo lá cải: một mẩu chuyện vui, cà khịa nhẹ về các sự kiện trong kỳ (trận thua đậm, chuỗi thua, người đá nhiều nhất, trận hoà nhạt nhẽo…). Thân thiện, không xúc phạm. Ngắn gọn, có 1 câu chốt gây cười.';
var AW_DAYS = [1, 2, 3, 4, 5, 6, 0];
var awEdit = null, awLinkEdit = {}, awBusy = '', awCur = null;

function awInt(v, lo, hi, d){ var n = parseInt(v, 10); return isFinite(n) && n >= lo && n <= hi ? n : d; }
function awCfg(){
  var c = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).weekly || {};
  var days = (Array.isArray(c.days) ? c.days : [1]).map(Number).filter(function(d, i, a){ return d >= 0 && d <= 6 && d % 1 === 0 && a.indexOf(d) === i; });
  return { on: !!c.on, days: days, time: /^\d\d:\d\d$/.test(c.time || '') ? c.time : '09:00', lang: apLang('weekly'),
    sids: Array.isArray(c.sids) ? c.sids.map(String) : [],
    secs: Array.isArray(c.secs) ? c.secs.filter(function(k){ return AW_SEC[k]; }) : AW_SECS.map(function(x){ return x.k; }).filter(function(k){ return k !== 'debt'; }),
    // Settings saved before the AI parts existed (no baseV) get them on.
    base: Array.isArray(c.base) ? c.base.concat(c.baseV >= 2 ? [] : ['over', 'fun']).filter(function(k, i, a){ return AW_BASE_OPT.indexOf(k) >= 0 && a.indexOf(k) === i; }) : AW_BASE_OPT.slice(),
    pOver: String(c.pOver || '').slice(0, AW_P_MAX), pFun: String(c.pFun || '').slice(0, AW_P_MAX),
    k: awInt(c.k, 1, AW_SECS.length, 4), top: awInt(c.top, 3, 12, 6) };
}
// Multi-line text typed by the editor: keep the line breaks, tidy spaces and blank lines.
function awTidy(t){
  return String(t || '').replace(/\r/g, '').split('\n').map(function(l){ return l.replace(/[ \t]+/g, ' ').trim(); }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
function awDayTxt(d, en){ return (en ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'])[d]; }
function awDaysTxt(days, en){
  var o = AW_DAYS.filter(function(d){ return days.indexOf(d) >= 0; });
  return o.length ? o.map(function(d){ return awDayTxt(d, en); }).join(', ') : '—';
}
function awSecTxt(k, en){ var x = AW_SEC[k]; return x ? (en ? x.en : x.vi) : k; }
function awBaseTxt(k, en){ var x = AW_BASE.filter(function(b){ return b.k === k; })[0]; return x ? (en ? x.en : x.vi) : k; }
// Records, oldest first.
function awLog(){
  var l = ((typeof state !== 'undefined' && state && state.autoRemind) || {}).wkLog;
  if(!l || typeof l !== 'object') return [];
  return Object.keys(l).map(function(k){ return l[k]; }).filter(function(r){ return r && r.id && r.at; }).sort(function(a, b){ return a.at - b.at; });
}
// Seasons of the edition: the ticked open seasons (none ticked / all closed → every open season).
function awSids(c){
  var open = typeof amSeasonIds === 'function' ? amSeasonIds() : [];
  var sel = open.filter(function(id){ return c.sids.indexOf(id) >= 0; });
  return sel.length ? sel : open;
}
// Auto post due now → {ok, why}.
function awDue(){
  var c = awCfg(), today = arToday();
  if(!c.on) return { ok: false, why: 'OFF' };
  if(c.days.indexOf(apDow(today)) < 0) return { ok: false, why: 'not a post day (' + awDaysTxt(c.days, true) + ')' };
  if(arHHMM() < c.time) return { ok: false, why: 'before ' + c.time };
  if(awLog().some(function(r){ return r.day === today; })) return { ok: false, why: 'already posted today' };
  return { ok: true, why: '' };
}
// Next auto post (text) for the tab.
function awNextTxt(c){
  if(!c.on) return '';
  var today = arToday(), done = awLog().some(function(r){ return r.day === today; });
  for(var i = 0; i < 8; i++){
    var d = arAddDays(today, i);
    if(c.days.indexOf(apDow(d)) < 0) continue;
    if(i === 0 && done) continue;
    if(i === 0 && arHHMM() >= c.time) return arL('hôm nay — chờ lượt chạy tới của bot', 'today — waiting for the next bot run');
    return apWd(d, crL('', 'en') === 'en') + ' ' + c.time;
  }
  return '—';
}

// ---------- Data ----------
function awNm(s, i){ return String((s.teams || [])[i] == null ? '#' + (i + 1) : s.teams[i]).trim().replace(/\*/g, ''); }
// Time a result counts at: entry time, else its round's match day at noon (Vietnam), else 0 (never in a period).
function awAt(s, m){
  var r = (s.results || {})[m.key];
  if(r && r.at > 0) return +r.at;
  var d = arIsDate(((s.remind || {})[m.round] || {}).date);
  return d ? Date.parse(d + 'T05:00:00Z') : 0;
}
// "sid|key" → Elo of both sides before the match (first rated entry of the key).
function awPre(cd){
  var map = {};
  cd.hist.concat(cd.dbl || []).forEach(function(m){
    var k = m.sid + '|' + String(m.key).replace(/#\d+$/, '');
    if(!map[k] && isFinite(m.eloH) && isFinite(m.eloA)) map[k] = { h: m.eloH, a: m.eloA };
  });
  return map;
}
// Standings rows {idx, P, W, D, L, GD, Pts} (league / chess-swiss) or null.
function awTable(s){
  var mode = s.mode || 'league', rows = null;
  try {
    if(mode === 'league' && typeof computeStandingsFor === 'function') rows = computeStandingsFor(s, 'overall');
    else if(mode === 'chess-swiss' && s.chessSwiss && typeof chessSwissStats === 'function')
      rows = chessSwissStats(s, (s.chessSwiss.rounds || []).length).filter(function(r){ return !r.isBye; })
        .sort(function(a, b){ return b.Pts - a.Pts || b.GD - a.GD || b.GF - a.GF || b.W - a.W; });
  } catch(e){ rows = null; }
  return rows && rows.some(function(r){ return r.P > 0; }) ? rows : null;
}
function awGroups(s){
  if((s.mode || 'league') !== 'tournament' || !s.groups || typeof calculateGroupStandings !== 'function') return null;
  var out = [];
  try {
    Object.keys(s.groups).sort().forEach(function(g){
      var rows = calculateGroupStandings(s, g) || [];
      if(rows.some(function(r){ return r.P > 0; })) out.push({ g: g, rows: rows });
    });
  } catch(e){ return null; }
  return out.length ? out : null;
}
function awFmtNum(v, en){ var t = (Math.round(v * 100) / 100).toFixed(2); return en ? t : t.replace('.', ','); }
function awPlain(t){
  return String(t == null ? '' : t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/(^|[\s(])_([^_\n]+)_(?=$|[\s).,!?:;])/g, '$1$2')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').replace(/[ \t]{2,}/g, ' ').trim();
}

// The edition built now (opt.now, opt.by, opt.seed) → X (data, stories, Slack lines, record).
function awData(opt){
  opt = opt || {};
  var c = awCfg(), en = c.lang === 'en', now = opt.now || Date.now();
  var tx = function(vi, e){ return en ? e : vi; };
  var log = awLog().filter(function(r){ return r.at < now; }), prev = log[log.length - 1] || null;
  var from = prev && prev.to && now - prev.to <= 14 * 86400000 ? prev.to : now - 7 * 86400000;
  var no = log.reduce(function(m, r){ return Math.max(m, +r.no || 0); }, 0) + 1;
  var cd = careerData(state), dm = careerEloDeltas(cd), pre = awPre(cd);
  var rng = snRng(opt.seed != null ? opt.seed : Math.floor(Math.random() * 4294967296));
  var X = { en: en, no: no, now: now, from: from, to: now, cfg: c, seasons: [], M: [], ff: 0, logos: {}, cd: cd };
  var lg = function(key, url){ if(url) X.logos[key] = url; return key; };

  awSids(c).forEach(function(sid){
    var s = state.seasons[sid], D = null;
    if(!s) return;
    try { D = snData(s); } catch(e){ console.warn('PesNews Weekly: season data failed', sid, e); return; }
    var se = { sid: sid, s: s, D: D, name: String(s.name || sid), lk: lg('S|' + sid, s.logo), res: [], ff: 0, rows: null, groups: null, odds: null, next: null };
    var tl = function(i){ return lg(sid + '|' + i, (s.teamLogos || [])[i] || (typeof teamLogoOf === 'function' ? teamLogoOf(s, i) : '')); };
    se.tl = tl;
    var ms = [];
    try { ms = collectSeasonMatches(s); } catch(e){ ms = []; }
    ms.forEach(function(m){
      if(m.rest != null || !m.res) return;
      var at = awAt(s, m);
      if(!(at > from && at <= now)) return;
      if(m.res.hg < 0 || m.res.ag < 0){ se.ff++; X.ff++; return; }
      var k = sid + '|' + m.key, d = dm[k] || { h: 0, a: 0 }, e = pre[k] || null, gh = null, ga = null;
      if(!m.ko){ gh = +m.res.hg; ga = +m.res.ag; }
      else if(Array.isArray(m.res.games) && m.res.games.length){
        gh = 0; ga = 0;
        m.res.games.forEach(function(g){ if(g && isFinite(g.h) && isFinite(g.a) && g.h !== '' && g.a !== ''){ gh += +g.h; ga += +g.a; } });
      }
      var x = { sid: sid, se: se, round: m.round, ko: !!m.ko, key: m.key, h: m.home, a: m.away, hn: awNm(s, m.home), an: awNm(s, m.away),
        hc: careerName((s.teams || [])[m.home]), ac: careerName((s.teams || [])[m.away]),
        hg: +m.res.hg, ag: +m.res.ag, gh: gh, ga: ga, at: at, dh: d.h, da: d.a, eh: e ? e.h : null, ea: e ? e.a : null, hl: tl(m.home), al: tl(m.away) };
      se.res.push(x); X.M.push(x);
    });
    se.res.sort(function(a, b){ return b.at - a.at; });
    var T = awTable(s), prk = prev && prev.rk && prev.rk[sid];
    if(T){
      se.rk = T.map(function(r){ return r.idx; });
      se.rows = T.slice(0, c.top).map(function(r, i){
        var p = Array.isArray(prk) ? prk.indexOf(r.idx) : -1;
        return { i: r.idx, n: awNm(s, r.idx), lk: tl(r.idx), P: r.P, GD: r.GD, Pts: r.Pts, mv: p >= 0 ? p - i : null };
      });
      // Moves of the whole table since the previous edition; bottom rows of a running table.
      se.mvs = Array.isArray(prk) ? T.map(function(r, i){ return { i: r.idx, from: prk.indexOf(r.idx), to: i }; }).filter(function(m){ return m.from >= 0 && m.from !== m.to; }) : [];
      se.T = T;
    } else {
      var G = awGroups(s), koStarted = D.list.some(function(m){ return m.ko && m.res; });
      if(G && !koStarted) se.groups = G.map(function(g){ return { g: g.g, top: g.rows.slice(0, 2).map(function(r){ return { i: r.idx, n: awNm(s, r.idx), lk: tl(r.idx), Pts: r.Pts }; }) }; });
      else {
        var od = null;
        try { od = snOdds(D, rng); } catch(e){ od = null; }
        if(od && od.title.length) se.odds = od.title.slice(0, Math.min(c.top, 6)).map(function(o){ return { i: o.t.idx, n: awNm(s, o.t.idx), lk: tl(o.t.idx), p: o.p }; });
      }
    }
    if(T && !D.done){
      try { var o2 = snOdds(D, rng); if(o2 && o2.title.length) se.odds2 = o2.title.slice(0, 4).map(function(o){ return { i: o.t.idx, n: awNm(s, o.t.idx), lk: tl(o.t.idx), p: o.p }; }); } catch(e){}
    }
    var rs = typeof arRounds === 'function' ? arRounds(sid) : [];
    var nx = rs.filter(function(x){ return x.pending.length; })[0];
    if(nx) se.next = { round: nx.round, date: nx.date, all: nx.pending, list: nx.pending.slice(0, 4).map(function(m){
      return { h: m.home, a: m.away, hn: awNm(s, m.home), an: awNm(s, m.away), hl: tl(m.home), al: tl(m.away), ko: !!m.ko };
    }) };
    se.overdue = rs.filter(function(x){ return x.overdue; }).map(function(x){ return { round: x.round, n: x.pending.length }; });
    se.played = D.played.length;
    se.total = D.total;
    se.champ = D.podium && D.podium.gold ? D.podium.gold.name : '';
    X.seasons.push(se);
  });

  // Numbers of the period.
  var M = X.M, g = 0, gm = 0, dr = 0, cs = 0;
  M.forEach(function(x){
    if(x.gh != null){ g += x.gh + x.ga; gm++; if(!x.ga) cs++; if(!x.gh) cs++; }
    if(!x.ko && x.hg === x.ag) dr++;
  });
  X.n = M.length; X.g = g; X.gm = gm; X.dr = dr; X.cs = cs;
  X.nums = [
    { v: String(M.length), l: tx('TRẬN ĐẤU', 'MATCHES') },
    { v: String(g), l: tx('BÀN THẮNG', 'GOALS') },
    { v: gm ? awFmtNum(g / gm, en) : '–', l: tx('BÀN / TRẬN', 'GOALS / GAME') },
    { v: String(dr), l: tx('TRẬN HOÀ', 'DRAWS') },
    { v: String(X.seasons.filter(function(se){ return se.res.length; }).length) + '/' + X.seasons.length, l: tx('GIẢI CÓ TRẬN', 'SEASONS IN PLAY') }
  ];
  if(X.ff) X.nums.push({ v: String(X.ff), l: tx('KHÔNG THI ĐẤU', 'NOT PLAYED') });

  // Leaders (always on the page).
  X.leaders = X.seasons.map(function(se){
    if(se.champ) return { sn: se.name, n: se.champ, v: tx('🏆 Vô địch', '🏆 Champion') };
    if(se.rows && se.rows.length) return { sn: se.name, n: se.rows[0].n, v: se.rows[0].Pts + tx(' điểm', ' pts') };
    if(se.odds && se.odds.length) return { sn: se.name, n: se.odds[0].n, v: snPct(se.odds[0].p) + tx(' cửa vô địch', ' title chance') };
    if(se.groups) return { sn: se.name, n: se.groups[0].top[0] ? se.groups[0].top[0].n : '—', v: tx('Đầu bảng ', 'Top of group ') + se.groups[0].g };
    return { sn: se.name, n: '—', v: tx('Chưa bắt đầu', 'Not started') };
  });

  var S = apNewsIn(en, function(){ return awStories(X, rng); });
  var pool = c.secs.filter(function(k){ return S[k]; }), picked = snShuffled(pool, rng).slice(0, c.k);
  var leadK = AW_LEAD.filter(function(k){ return picked.indexOf(k) >= 0; })[0];
  X.picked = picked;
  X.lead = leadK ? S[leadK] : awSummary(X);
  X.side = picked.filter(function(k){ return k !== leadK; }).map(function(k){ return S[k]; });
  X.title = awPlain(X.lead.title);

  var vd = function(ms){ return apDm(apVnDay(ms)); };
  X.period = vd(from) + ' – ' + vd(now) + '/' + apVnDay(now).slice(0, 4);
  X.dateTxt = apWd(apVnDay(now), en);
  X.lines = awLines(X);
  var sys = typeof PES_SYSTEM_ID === 'string' && PES_SYSTEM_ID !== (typeof DEFAULT_SYSTEM_ID === 'string' ? DEFAULT_SYSTEM_ID : 'pes') ? apSlug(PES_SYSTEM_ID) + '/' : '';
  var rk = {};
  X.seasons.forEach(function(se){ if(se.rk) rk[se.sid] = se.rk; });
  X.rec = { id: 'w' + now.toString(36), no: no, at: now, by: opt.by || 'auto', day: apVnDay(now), from: from, to: now,
    sids: X.seasons.map(function(se){ return se.sid; }), secs: picked, title: X.title, img: '', slack: '', rk: rk, n: X.n, g: g,
    path: AW_DIR + '/' + sys + apVnDay(now) + '_' + arHHMM(now).replace(':', '') + '_N' + no + '.jpg' };
  return X;
}

// Default lead when no section was drawn.
function awSummary(X){
  var en = X.en, tx = function(vi, e){ return en ? e : vi; };
  var body = X.leaders.map(function(l){ return l.sn + ': *' + l.n + '* (' + awPlain(l.v) + ')'; }).join(' · ');
  return { k: 'sum', kick: tx('Toàn cảnh', 'Overview'),
    title: X.n ? tx('Tuần qua: ' + X.n + ' trận, ' + X.g + ' bàn thắng', 'The week: ' + X.n + ' matches, ' + X.g + ' goals') : tx('Một tuần lặng sóng', 'A quiet week'),
    body: (X.n ? '' : tx('Không có trận nào trong kỳ. ', 'No match in this period. ')) + body };
}

// Optional sections that have something to say → {key: story {k, kick, title, body (*bold*), vis}}.
function awStories(X, rng){
  var en = X.en, tx = function(vi, e){ return en ? e : vi; }, out = {}, M = X.M, cd = X.cd;
  var sc = function(x){ return x.hg + '–' + x.ag; };
  var where = function(x){ return x.se.name + ' · ' + apRoundTxt(x.round, en); };
  var sg = function(v){ v = Math.round(v); return (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v); };
  var dec = M.filter(function(x){ return x.hg !== x.ag; });
  var W = function(x){ return x.hg > x.ag ? { n: x.hn, d: x.dh, l: x.hl } : { n: x.an, d: x.da, l: x.al }; };
  var L = function(x){ return x.hg > x.ag ? { n: x.an, d: x.da } : { n: x.hn, d: x.dh }; };
  var scoreVis = function(x){ return { t: 'score', x: x }; };

  var up = null;
  dec.forEach(function(x){
    if(x.eh == null) return;
    var gap = x.hg > x.ag ? x.ea - x.eh : x.eh - x.ea;
    if(gap >= 60 && (!up || gap > up.gap)) up = { x: x, gap: gap };
  });
  if(up){
    var w = W(up.x), l = L(up.x);
    out.upset = { k: 'upset', kick: awSecTxt('upset', en), title: tx('Địa chấn! ' + w.n + ' quật ngã ' + l.n, 'Shock! ' + w.n + ' topple ' + l.n),
      body: tx('Kém *' + Math.round(up.gap) + '* điểm Elo trước trận, *' + w.n + '* vẫn thắng *' + sc(up.x) + '* (' + where(up.x) + '). ' +
        'Phần thưởng: *' + sg(w.d) + ' Elo*, còn ' + l.n + ' mất ' + Math.abs(Math.round(l.d)) + '.',
        'Rated *' + Math.round(up.gap) + '* Elo below, *' + w.n + '* still won *' + sc(up.x) + '* (' + where(up.x) + '). ' +
        'The reward: *' + sg(w.d) + ' Elo*, while ' + l.n + ' dropped ' + Math.abs(Math.round(l.d)) + '.'), vis: scoreVis(up.x) };
  }

  var goals = M.filter(function(x){ return x.gh != null && x.gh + x.ga >= 5; });
  goals.sort(function(a, b){ return (b.gh + b.ga) - (a.gh + a.ga) || Math.abs(a.gh - a.ga) - Math.abs(b.gh - b.ga) || b.at - a.at; });
  if(goals[0]){
    var gx = goals[0], tg = gx.gh + gx.ga;
    out.match = { k: 'match', kick: awSecTxt('match', en), title: tx('Mưa bàn thắng: ' + gx.hn + ' ' + sc(gx) + ' ' + gx.an, 'Goal fest: ' + gx.hn + ' ' + sc(gx) + ' ' + gx.an),
      body: tx('*' + tg + ' bàn thắng* trong trận cầu mãn nhãn nhất kỳ (' + where(gx) + '). ', '*' + tg + ' goals* in the most entertaining match of the period (' + where(gx) + '). ') +
        (gx.hg === gx.ag ? tx('Hai đội chia điểm sau màn rượt đuổi nghẹt thở.', 'The sides shared the spoils after a breathless chase.')
          : tx('*' + W(gx).n + '* là người cười sau cùng.', '*' + W(gx).n + '* had the last laugh.')), vis: scoreVis(gx) };
  }

  var rt = dec.filter(function(x){ return x.gh != null && Math.abs(x.gh - x.ga) >= 3; });
  rt.sort(function(a, b){ return Math.abs(b.gh - b.ga) - Math.abs(a.gh - a.ga) || (b.gh + b.ga) - (a.gh + a.ga) || b.at - a.at; });
  if(rt[0]){
    var rx = rt[0], rw = W(rx), rl = L(rx), mg = Math.abs(rx.gh - rx.ga);
    out.rout = { k: 'rout', kick: awSecTxt('rout', en), title: tx(rw.n + ' huỷ diệt ' + rl.n + ' ' + sc(rx), rw.n + ' thrash ' + rl.n + ' ' + sc(rx)),
      body: tx('Cách biệt *' + mg + ' bàn*: trận thắng đậm nhất kỳ (' + where(rx) + '). ' + rw.n + ' nhận *' + sg(rw.d) + ' Elo*.',
        'A *' + mg + '-goal* margin: the biggest win of the period (' + where(rx) + '). ' + rw.n + ' earned *' + sg(rw.d) + ' Elo*.'), vis: scoreVis(rx) };
  }

  // Players of the period (by name across seasons).
  var P = {}, add = function(n, d, gf, ga, r, lk){
    var k = careerName(n).toLowerCase(), p = P[k] || (P[k] = { n: careerName(n), d: 0, P: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0, Pg: 0, CS: 0, N1: 0, lk: lk });
    p.d += d; p.P++; p[r]++;
    if(gf != null){ p.GF += gf; p.GA += ga; p.Pg++; if(!ga) p.CS++; if(gf - ga === 1) p.N1++; }
  };
  M.forEach(function(x){
    var r = x.hg > x.ag ? 'W' : x.hg < x.ag ? 'L' : 'D', q = r === 'W' ? 'L' : r === 'L' ? 'W' : 'D';
    add(x.hn, x.dh, x.gh, x.ga, r, x.hl);
    add(x.an, x.da, x.ga, x.gh, q, x.al);
  });
  var PL = Object.keys(P).map(function(k){ return P[k]; });
  var eloOf = function(n){ var e = cd.elo[careerResolveName(cd, n)]; return e ? Math.round(e.elo) : null; };
  var rec = function(p){ return tx(p.W + 'T ' + p.D + 'H ' + p.L + 'B', p.W + 'W ' + p.D + 'D ' + p.L + 'L'); };
  var best = PL.slice().sort(function(a, b){ return b.d - a.d || b.W - a.W; })[0];
  if(best && best.d >= 5){
    var be = eloOf(best.n);
    out.star = { k: 'star', kick: awSecTxt('star', en), title: tx(best.n + ' bay cao với ' + sg(best.d) + ' Elo', best.n + ' soars with ' + sg(best.d) + ' Elo'),
      body: tx('*' + best.P + ' trận*, thành tích *' + rec(best) + '*' + (best.GF + best.GA ? ', ghi ' + best.GF + ' bàn, thủng lưới ' + best.GA : '') + '. ' +
        (be ? 'Elo hiện tại: *' + be + '*.' : ''),
        '*' + best.P + ' matches*, record *' + rec(best) + '*' + (best.GF + best.GA ? ', scored ' + best.GF + ', conceded ' + best.GA : '') + '. ' +
        (be ? 'Elo now: *' + be + '*.' : '')),
      vis: { t: 'big', n: best.n, lk: best.lk, v: sg(best.d), l: 'ELO', sub: best.P + tx(' trận · ', ' matches · ') + rec(best) } };
  }
  var worst = PL.slice().sort(function(a, b){ return a.d - b.d || b.L - a.L; })[0];
  if(worst && worst.d <= -5 && (!best || worst !== best)){
    var we = eloOf(worst.n);
    out.flop = { k: 'flop', kick: awSecTxt('flop', en), title: tx(worst.n + ' lao dốc: ' + sg(worst.d) + ' Elo', worst.n + ' slide: ' + sg(worst.d) + ' Elo'),
      body: tx('Một tuần muốn quên: *' + rec(worst) + '* sau ' + worst.P + ' trận' + (we ? ', Elo còn *' + we + '*' : '') + '. Tuần sau phải khác!',
        'One to forget: *' + rec(worst) + '* from ' + worst.P + ' matches' + (we ? ', Elo down to *' + we + '*' : '') + '. Next week must be different!'),
      vis: { t: 'big', n: worst.n, lk: worst.lk, v: sg(worst.d), l: 'ELO', sub: worst.P + tx(' trận · ', ' matches · ') + rec(worst), bad: true } };
  }

  // Form: current streaks in the selected seasons.
  var hot = null, cold = null, unb = null;
  X.seasons.forEach(function(se){
    se.D.teams.forEach(function(t){
      var w = snStreak(t, 'W'), l = snStreak(t, 'L'), u = snStreak(t, 'U');
      if(w >= 3 && (!hot || w > hot.v)) hot = { t: t, se: se, v: w };
      if(l >= 3 && (!cold || l > cold.v)) cold = { t: t, se: se, v: l };
      if(u >= 5 && w < u && (!unb || u > unb.v)) unb = { t: t, se: se, v: u };
    });
  });
  if(hot || cold){
    var rows = [];
    if(hot) rows.push([hot.t.name, tx(hot.v + ' thắng liền', hot.v + ' wins in a row'), hot.se.tl(hot.t.idx), 'up']);
    if(unb) rows.push([unb.t.name, tx(unb.v + ' trận bất bại', unb.v + ' unbeaten'), unb.se.tl(unb.t.idx), 'up']);
    if(cold) rows.push([cold.t.name, tx(cold.v + ' thua liền', cold.v + ' defeats in a row'), cold.se.tl(cold.t.idx), 'down']);
    out.form = { k: 'form', kick: awSecTxt('form', en),
      title: hot ? tx(hot.t.name + ' thắng ' + hot.v + ' trận liên tiếp', hot.t.name + ' win ' + hot.v + ' in a row') : tx(cold.t.name + ' thua ' + cold.v + ' trận liên tiếp', cold.t.name + ' lose ' + cold.v + ' in a row'),
      body: (hot ? tx('*' + hot.t.name + '* đang bay cao ở ' + hot.se.name + '. ', '*' + hot.t.name + '* are flying in ' + hot.se.name + '. ') : '') +
        (cold ? tx('Ngược lại, *' + cold.t.name + '* (' + cold.se.name + ') chưa tìm lại niềm vui chiến thắng.', 'Meanwhile *' + cold.t.name + '* (' + cold.se.name + ') cannot buy a win.') : ''),
      vis: { t: 'list', rows: rows } };
  }

  // Title race: the closest race among the table seasons (else a knock-out season).
  var race = X.seasons.filter(function(se){ return (se.odds2 || se.odds || []).length >= 2; }).map(function(se){ return { se: se, o: se.odds2 || se.odds }; });
  race.sort(function(a, b){ return b.o[1].p - a.o[1].p; });
  if(race[0]){
    var ro = race[0].o, rsn = race[0].se.name;
    out.odds = { k: 'odds', kick: awSecTxt('odds', en),
      title: tx(rsn + ': ' + ro[0].n + ' nắm ' + snPct(ro[0].p) + ' cửa vô địch', rsn + ': ' + ro[0].n + ' have a ' + snPct(ro[0].p) + ' title chance'),
      body: tx('Theo mô phỏng Elo, *' + ro[0].n + '* đang dẫn đầu cuộc đua; *' + ro[1].n + '* bám đuổi với *' + snPct(ro[1].p) + '*.',
        'Per the Elo simulation *' + ro[0].n + '* lead the race; *' + ro[1].n + '* chase on *' + snPct(ro[1].p) + '*.'),
      vis: { t: 'list', rows: ro.slice(0, 4).map(function(o){ return [o.n, snPct(o.p), o.lk, 'bar', o.p]; }) } };
  }

  // Big match ahead: the strongest pairing among the next fixtures.
  var bm = null;
  X.seasons.forEach(function(se){
    if(!se.next) return;
    se.next.all.forEach(function(m){
      var h = se.D.T[m.home], a = se.D.T[m.away];
      if(!h || !a) return;
      var v = h.rt + a.rt - Math.abs(h.rt - a.rt) * 0.5;
      if(!bm || v > bm.v) bm = { se: se, m: m, v: v };
    });
  });
  if(bm){
    var pr = null;
    try { pr = snPredict(bm.se.D, { home: bm.m.home, away: bm.m.away, ko: !!bm.m.ko }); } catch(e){ pr = null; }
    if(pr){
      var bs = bm.se.s, hn = awNm(bs, bm.m.home), an = awNm(bs, bm.m.away);
      out.next = { k: 'next', kick: awSecTxt('next', en), title: tx('Đại chiến: ' + hn + ' vs ' + an, 'Big one: ' + hn + ' vs ' + an),
        body: tx('Tâm điểm ' + bm.se.name + ' · ' + apRoundTxt(bm.se.next.round, en) + '. Dự đoán Elo: ' + hn + ' thắng *' + snPct(pr.p.h) + '*' +
          (pr.p.d ? ', hoà *' + snPct(pr.p.d) + '*' : '') + ', ' + an + ' thắng *' + snPct(pr.p.a) + '*' + (pr.sc ? '; tỉ số dự đoán *' + pr.sc.replace(/ /g, '') + '*' : '') + '.',
          'The headline act of ' + bm.se.name + ' · ' + apRoundTxt(bm.se.next.round, en) + '. Elo forecast: ' + hn + ' *' + snPct(pr.p.h) + '*' +
          (pr.p.d ? ', draw *' + snPct(pr.p.d) + '*' : '') + ', ' + an + ' *' + snPct(pr.p.a) + '*' + (pr.sc ? '; predicted score *' + pr.sc.replace(/ /g, '') + '*' : '') + '.'),
        vis: { t: 'vs', hn: hn, an: an, hl: bm.se.tl(bm.m.home), al: bm.se.tl(bm.m.away), p: pr.p, cap: bm.se.name + ' · ' + apRoundTxt(bm.se.next.round, en) } };
    }
  }

  // Elo ranking of the players of the selected seasons.
  var seen = {}, el = [];
  X.seasons.forEach(function(se){
    (se.s.teams || []).forEach(function(n, i){
      var k = careerResolveName(cd, n), e = cd.elo[k];
      if(!e || seen[k] || !(e.P > 0)) return;
      seen[k] = 1;
      el.push({ n: careerName(n), elo: e.elo, lk: se.tl(i), d: (P[careerName(n).toLowerCase()] || {}).d || 0 });
    });
  });
  el.sort(function(a, b){ return b.elo - a.elo; });
  if(el.length >= 3){
    out.elo = { k: 'elo', kick: awSecTxt('elo', en), title: tx(el[0].n + ' giữ ngôi số 1 Elo (' + Math.round(el[0].elo) + ')', el[0].n + ' top the Elo chart (' + Math.round(el[0].elo) + ')'),
      body: tx('Theo sau là *' + el[1].n + '* (' + Math.round(el[1].elo) + ') và *' + el[2].n + '* (' + Math.round(el[2].elo) + ').',
        'Followed by *' + el[1].n + '* (' + Math.round(el[1].elo) + ') and *' + el[2].n + '* (' + Math.round(el[2].elo) + ').'),
      vis: { t: 'list', rows: el.slice(0, 5).map(function(p){ return [p.n, Math.round(p.elo) + (Math.round(p.d) ? '  (' + sg(p.d) + ')' : ''), p.lk]; }) } };
  }

  // Numbers of the week.
  if(M.length >= 3){
    var gs = {};
    M.forEach(function(x){
      if(x.gh == null) return;
      [[x.hn, x.gh, x.hl], [x.an, x.ga, x.al]].forEach(function(y){ var g = gs[y[0]] || (gs[y[0]] = { n: y[0], g: 0, lk: y[2] }); g.g += y[1]; });
    });
    var tsc = Object.keys(gs).map(function(k){ return gs[k]; }).sort(function(a, b){ return b.g - a.g; })[0];
    var nr = [[tx('Trận hoà', 'Draws'), String(X.dr)], [tx('Lần giữ sạch lưới', 'Clean sheets'), String(X.cs)]];
    if(tsc && tsc.g) nr.push([tsc.n, tsc.g + tx(' bàn · nhiều nhất', ' goals · most'), tsc.lk]);
    if(X.ff) nr.push([tx('Trận không thi đấu', 'Matches not played'), String(X.ff)]);
    out.num = { k: 'num', kick: awSecTxt('num', en),
      title: X.gm ? tx(awFmtNum(X.g / X.gm, en) + ' bàn mỗi trận', awFmtNum(X.g / X.gm, en) + ' goals a game') : tx(M.length + ' trận trong kỳ', M.length + ' matches played'),
      body: tx('*' + M.length + ' trận*, *' + X.g + ' bàn*' + (tsc && tsc.g ? '; *' + tsc.n + '* ghi nhiều nhất với ' + tsc.g + ' bàn' : '') + '.',
        '*' + M.length + ' matches*, *' + X.g + ' goals*' + (tsc && tsc.g ? '; *' + tsc.n + '* scored the most with ' + tsc.g : '') + '.'),
      vis: { t: 'list', rows: nr } };
  }

  // Overdue rounds.
  var od = [];
  X.seasons.forEach(function(se){ (se.overdue || []).forEach(function(o){ od.push([se.name + ' · ' + apRoundTxt(o.round, en), o.n + tx(' trận', ' match(es)')]); }); });
  if(od.length){
    var on = 0;
    X.seasons.forEach(function(se){ (se.overdue || []).forEach(function(o){ on += o.n; }); });
    out.debt = { k: 'debt', kick: awSecTxt('debt', en), title: tx(on + ' trận đang quá hạn', on + ' matches overdue'),
      body: tx('Các vòng đã qua hạn chót nhưng vẫn còn trận chưa đá. *Đá ngay kẻo bị xử thua!*', 'These rounds are past their last day with matches still unplayed. *Play them before they are written off!*'),
      vis: { t: 'list', rows: od.slice(0, 5) } };
  }

  // Gossip (PesNews items of a random season with news).
  var gsn = snShuffled(X.seasons, rng);
  for(var i = 0; i < gsn.length && !out.gossip; i++){
    var items = [];
    try { items = apNewsItems(gsn[i].s, 2, []); } catch(e){ items = []; }
    if(items.length) out.gossip = { k: 'gossip', kick: awSecTxt('gossip', en), title: tx('Chuyện bên lề ' + gsn[i].name, 'Around ' + gsn[i].name),
      body: items.map(function(it){ return awPlain(it.text); }).join('  •  ') };
  }

  // Rivalry: the pairing of the period with the most meetings ever (singles).
  var rv = null, seenP = {};
  M.forEach(function(x){
    var a = careerResolveName(cd, x.hc), b = careerResolveName(cd, x.ac), pk = [a, b].sort().join('|');
    if(seenP[pk] || !a || !b) return;
    seenP[pk] = 1;
    var h2 = snH2H(cd, a, b);
    if(h2.P >= 3 && (!rv || h2.P > rv.r.P)) rv = { x: x, r: h2 };
  });
  if(rv){
    var vx = rv.x, vr = rv.r, lead2 = vr.W > vr.L ? vx.hn : vr.L > vr.W ? vx.an : '';
    out.h2h = { k: 'h2h', kick: awSecTxt('h2h', en), title: tx(vx.hn + ' vs ' + vx.an + ': lần gặp thứ ' + vr.P, vx.hn + ' vs ' + vx.an + ': meeting No. ' + vr.P),
      body: tx('Lần gặp mới nhất (' + where(vx) + '): *' + sc(vx) + '*. Lịch sử đối đầu: *' + vx.hn + '* thắng ' + vr.W + ', hoà ' + vr.D + ', *' + vx.an + '* thắng ' + vr.L + '. ' +
          (lead2 ? '*' + lead2 + '* đang chiếm thượng phong.' : 'Kẻ tám lạng, người nửa cân!'),
        'Latest meeting (' + where(vx) + '): *' + sc(vx) + '*. Head to head: *' + vx.hn + '* ' + vr.W + ' wins, ' + vr.D + ' draws, *' + vx.an + '* ' + vr.L + ' wins. ' +
          (lead2 ? '*' + lead2 + '* have the upper hand.' : 'Nothing to choose between them!')),
      vis: { t: 'list', rows: [[vx.hn, vr.W + tx(' thắng', ' wins'), vx.hl], [tx('Hoà', 'Draws'), String(vr.D)], [vx.an, vr.L + tx(' thắng', ' wins'), vx.al]] } };
  }

  // Table movers since the previous edition (≥ 2 places).
  var mv = [];
  X.seasons.forEach(function(se){ (se.mvs || []).forEach(function(m){ if(Math.abs(m.from - m.to) >= 2) mv.push({ se: se, m: m, d: m.from - m.to }); }); });
  if(mv.length){
    mv.sort(function(a, b){ return Math.abs(b.d) - Math.abs(a.d) || b.d - a.d; });
    var mu = mv.filter(function(z){ return z.d > 0; })[0], md = mv.filter(function(z){ return z.d < 0; })[0], m0 = mu || md;
    var mn = function(z){ return awNm(z.se.s, z.m.i); };
    out.move = { k: 'move', kick: awSecTxt('move', en),
      title: mu ? tx(mn(mu) + ' leo ' + mu.d + ' bậc lên hạng ' + (mu.m.to + 1), mn(mu) + ' climb ' + mu.d + ' places to #' + (mu.m.to + 1))
        : tx(mn(md) + ' tụt ' + (-md.d) + ' bậc xuống hạng ' + (md.m.to + 1), mn(md) + ' drop ' + (-md.d) + ' places to #' + (md.m.to + 1)),
      body: tx('BXH ' + m0.se.name + ' đảo lộn so với số trước' + (mu && md ? ': *' + mn(mu) + '* đi lên, còn *' + mn(md) + '* (' + md.se.name + ') rơi từ hạng ' + (md.m.from + 1) + ' xuống ' + (md.m.to + 1) + '.' : '.'),
        'The ' + m0.se.name + ' table has been shaken up since the last edition' + (mu && md ? ': *' + mn(mu) + '* rise, while *' + mn(md) + '* (' + md.se.name + ') fall from ' + (md.m.from + 1) + ' to ' + (md.m.to + 1) + '.' : '.')),
      vis: { t: 'list', rows: mv.slice(0, 4).map(function(z){ return [mn(z), '#' + (z.m.from + 1) + ' → #' + (z.m.to + 1), z.se.tl(z.m.i), z.d > 0 ? 'up' : 'down']; }) } };
  }

  // Players with goals (≥ 2 matches with a scoreline).
  var PG = PL.filter(function(p){ return p.Pg >= 2; });
  var at = PG.slice().sort(function(a, b){ return b.GF / b.Pg - a.GF / a.Pg || b.GF - a.GF; })[0];
  if(at && at.GF / at.Pg >= 2){
    out.attack = { k: 'attack', kick: awSecTxt('attack', en), title: tx(at.n + ' nã ' + at.GF + ' bàn sau ' + at.Pg + ' trận', at.n + ' fire in ' + at.GF + ' goals in ' + at.Pg),
      body: tx('Trung bình *' + awFmtNum(at.GF / at.Pg, en) + ' bàn/trận*, thành tích *' + rec(at) + '*. Thủ môn nào dám đứng trước hàng công này?',
        '*' + awFmtNum(at.GF / at.Pg, en) + ' goals a game*, record *' + rec(at) + '*. Which keeper wants to face this attack?'),
      vis: { t: 'big', n: at.n, lk: at.lk, v: String(at.GF), l: tx('BÀN THẮNG', 'GOALS'), sub: at.Pg + tx(' trận · ', ' matches · ') + rec(at) } };
  }
  var wl = PG.slice().sort(function(a, b){ return a.GA / a.Pg - b.GA / b.Pg || b.Pg - a.Pg || b.CS - a.CS; })[0];
  if(wl && wl.GA / wl.Pg <= 1){
    out.wall = { k: 'wall', kick: awSecTxt('wall', en), title: tx(wl.n + ': chỉ thủng lưới ' + wl.GA + ' bàn sau ' + wl.Pg + ' trận', wl.n + ': just ' + wl.GA + ' conceded in ' + wl.Pg),
      body: tx('*' + wl.CS + '* trận giữ sạch lưới, thành tích *' + rec(wl) + '*. Muốn ghi bàn vào lưới ' + wl.n + ' tuần này là nhiệm vụ bất khả thi.',
        '*' + wl.CS + '* clean sheet(s), record *' + rec(wl) + '*. Scoring against ' + wl.n + ' this week was mission impossible.'),
      vis: { t: 'big', n: wl.n, lk: wl.lk, v: String(wl.GA), l: tx('BÀN THUA', 'CONCEDED'), sub: wl.Pg + tx(' trận · ', ' matches · ') + wl.CS + tx(' sạch lưới', ' clean sheets') } };
  }

  // Top lists of the period.
  var topBy = function(f, min, n){ return PL.filter(function(p){ return p[f] >= min; }).sort(function(a, b){ return b[f] - a[f] || b.P - a.P; }).slice(0, n); };
  var dw = topBy('D', 2, 4);
  if(dw.length){
    out.draw = { k: 'draw', kick: awSecTxt('draw', en), title: tx(dw[0].n + ': vua hoà với ' + dw[0].D + ' trận hoà', dw[0].n + ': ' + dw[0].D + ' draws and counting'),
      body: tx('*' + dw[0].D + '/' + dw[0].P + '* trận của *' + dw[0].n + '* trong kỳ kết thúc bằng tỉ số hoà. Không thua, nhưng cũng chẳng thắng!',
        '*' + dw[0].D + ' of ' + dw[0].P + '* matches of *' + dw[0].n + '* ended level. Hard to beat, hard to win!'),
      vis: { t: 'list', rows: dw.map(function(p){ return [p.n, p.D + tx(' hoà / ', ' draws / ') + p.P + tx(' trận', ' played'), p.lk]; }) } };
  }
  var nw = topBy('N1', 2, 3);
  if(nw.length){
    out.narrow = { k: 'narrow', kick: awSecTxt('narrow', en), title: tx(nw[0].n + ' thắng ' + nw[0].N1 + ' trận cách biệt 1 bàn', nw[0].n + ' win ' + nw[0].N1 + ' by a single goal'),
      body: tx('Không cần đẹp, chỉ cần thắng: *' + nw[0].n + '* là bậc thầy của những chiến thắng tối thiểu (' + rec(nw[0]) + ').',
        'Not pretty, but effective: *' + nw[0].n + '* are masters of the narrow win (' + rec(nw[0]) + ').'),
      vis: { t: 'list', rows: nw.map(function(p){ return [p.n, p.N1 + tx(' trận thắng 1 bàn', ' one-goal wins'), p.lk]; }) } };
  }
  var bz = topBy('P', 3, 4);
  if(bz.length){
    out.busy = { k: 'busy', kick: awSecTxt('busy', en), title: tx(bz[0].n + ' ra sân ' + bz[0].P + ' trận trong kỳ', bz[0].n + ' play ' + bz[0].P + ' matches this period'),
      body: tx('Cần mẫn nhất tuần: *' + bz[0].n + '* với *' + rec(bz[0]) + '*' + (bz[1] ? ', theo sau là ' + bz[1].n + ' (' + bz[1].P + ' trận)' : '') + '.',
        'The hardest worker of the week: *' + bz[0].n + '* with *' + rec(bz[0]) + '*' + (bz[1] ? ', ahead of ' + bz[1].n + ' (' + bz[1].P + ')' : '') + '.'),
      vis: { t: 'list', rows: bz.map(function(p){ return [p.n, p.P + tx(' trận · ', ' · ') + rec(p), p.lk]; }) } };
  }

  // Home vs away (non knock-out matches).
  var lg2 = M.filter(function(x){ return !x.ko; });
  if(lg2.length >= 4){
    var hw = lg2.filter(function(x){ return x.hg > x.ag; }).length, aw = lg2.filter(function(x){ return x.hg < x.ag; }).length, hd = lg2.length - hw - aw, nn = lg2.length;
    out.home = { k: 'home', kick: awSecTxt('home', en),
      title: hw > aw ? tx('Sân nhà lên tiếng: chủ nhà thắng ' + hw + '/' + nn + ' trận', 'Home comforts: ' + hw + ' of ' + nn + ' won by the hosts')
        : aw > hw ? tx('Khách lấn chủ: đội khách thắng ' + aw + '/' + nn + ' trận', 'Away days: ' + aw + ' of ' + nn + ' won by the visitors')
        : tx('Chủ – khách cân bằng tuyệt đối', 'Home and away perfectly balanced'),
      body: tx('Trong *' + nn + ' trận*: chủ nhà thắng *' + hw + '*, hoà *' + hd + '*, đội khách thắng *' + aw + '*.',
        'Out of *' + nn + ' matches*: *' + hw + '* home wins, *' + hd + '* draws, *' + aw + '* away wins.'),
      vis: { t: 'list', rows: [[tx('Chủ nhà thắng', 'Home wins'), snPct(hw / nn), '', 'bar', hw / nn], [tx('Hoà', 'Draws'), snPct(hd / nn), '', 'bar', hd / nn],
        [tx('Khách thắng', 'Away wins'), snPct(aw / nn), '', 'bar', aw / nn]] } };
  }

  // Bottom of a running table (≥ 5 teams): the tightest one.
  var bt = X.seasons.filter(function(se){ return se.T && se.T.length >= 5 && !se.D.done && se.T[se.T.length - 1].P > 0; });
  bt.sort(function(a, b){ var ga = a.T[a.T.length - 3].Pts - a.T[a.T.length - 1].Pts, gb = b.T[b.T.length - 3].Pts - b.T[b.T.length - 1].Pts; return ga - gb; });
  if(bt[0]){
    var bse = bt[0], bT = bse.T, nb = bT.length, last = bT[nb - 1], above = bT[nb - 2], bgap = above.Pts - last.Pts;
    out.bottom = { k: 'bottom', kick: awSecTxt('bottom', en), title: tx(bse.name + ': ai sẽ đội sổ?', bse.name + ': who will finish last?'),
      body: tx('*' + awNm(bse.s, last.idx) + '* đang đứng cuối với *' + last.Pts + ' điểm*' + (bgap ? ', kém ' + awNm(bse.s, above.idx) + ' ' + bgap + ' điểm.' : ', bằng điểm ' + awNm(bse.s, above.idx) + '.') + ' Cuộc chiến thoát đáy còn rất nóng.',
        '*' + awNm(bse.s, last.idx) + '* prop up the table on *' + last.Pts + ' pts*' + (bgap ? ', ' + bgap + ' behind ' + awNm(bse.s, above.idx) + '.' : ', level with ' + awNm(bse.s, above.idx) + '.') + ' The fight at the bottom is on.'),
      vis: { t: 'list', rows: bT.slice(nb - 3).map(function(r, i){ return [(nb - 2 + i) + '. ' + awNm(bse.s, r.idx), r.Pts + tx(' đ · ', ' pts · ') + (r.GD > 0 ? '+' : '') + r.GD, bse.tl(r.idx)]; }) } };
  }

  // Predictions of the next fixtures (≤ 2 per season, ≤ 4 in all).
  var pd = [];
  X.seasons.forEach(function(se){
    if(!se.next) return;
    se.next.all.filter(function(m){ return !m.ko && se.D.T[m.home] && se.D.T[m.away]; }).slice(0, 2).forEach(function(m){
      var p2 = null;
      try { p2 = snPredict(se.D, { home: m.home, away: m.away, ko: false }); } catch(e){ p2 = null; }
      if(p2 && p2.sc && pd.length < 4) pd.push({ se: se, m: m, p: p2, hn: awNm(se.s, m.home), an: awNm(se.s, m.away) });
    });
  });
  if(pd.length >= 2){
    var p0 = pd[0];
    out.pred = { k: 'pred', kick: awSecTxt('pred', en), title: tx('Máy tính phán: ' + p0.hn + ' ' + p0.p.x + '–' + p0.p.y + ' ' + p0.an, 'The computer says: ' + p0.hn + ' ' + p0.p.x + '–' + p0.p.y + ' ' + p0.an),
      body: tx('Mô hình Elo + phong độ đưa ra tỉ số cho các trận sắp tới. *Ai dám cãi máy?*', 'The Elo + form model has its say on the upcoming matches. *Who dares to argue?*'),
      vis: { t: 'list', rows: pd.map(function(z){ return [z.hn + ' – ' + z.an, z.p.x + '–' + z.p.y, z.se.tl(z.m.home)]; }) } };
  }
  return out;
}

// ---------- Slack ----------
function awLines(X){
  var en = X.en, tx = function(vi, e){ return en ? e : vi; }, esc = arSlackEsc, B = X.cfg.base;
  var L = ['*🗞️ PesNews Weekly · ' + tx('Số ', 'No. ') + X.no + '* — _' + esc(X.period) + '_', '<!channel> 📰 *' + esc(awPlain(X.lead.title)) + '*'];
  L.push(esc(awPlain(X.lead.body)));
  var cols = X.cols || {};
  if(X.side.length){ L.push(''); X.side.forEach(function(st){ L.push('• _' + esc(st.kick) + '_ — ' + esc(awPlain(st.title))); }); }
  ['over', 'fun'].forEach(function(k){
    var o = cols[k];
    if(!o) return;
    L.push('', (k === 'over' ? '🧠 _' + tx('Nhận định', 'Analysis') : '😂 _' + tx('Góc hài hước', 'Fun corner')) + '_ — *' + esc(awPlain(o.title).replace(/\*/g, '')) + '*', esc(awPlain(o.body)));
  });
  if(B.indexOf('leaders') >= 0 && X.leaders.length){ L.push(''); X.leaders.forEach(function(l){ L.push('🏆 *' + esc(l.sn) + '*: ' + esc(l.n) + ' · ' + esc(awPlain(l.v))); }); }
  if(B.indexOf('nums') >= 0) L.push('📊 ' + X.n + tx(' trận · ', ' matches · ') + X.g + tx(' bàn', ' goals') + (X.gm ? ' · ' + awFmtNum(X.g / X.gm, en) + tx(' bàn/trận', ' per game') : ''));
  L.push('🌐 <' + AP_WEB + '|PesNews Web>');
  return L;
}
// Message: with an image URL → title lines + image + web link (alt = the full text post); else the full text.
function awMsg(lines, title, url){
  var text = lines[0] + '\n<!channel>', full = { text: text, blocks: apBlocks(lines) };
  var preview = lines.join('\n').replace(/<!channel>/g, '@channel').replace(/<([^|>]+)\|([^>]+)>/g, '$2 ($1)').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  if(!url) return { text: text, blocks: full.blocks, preview: preview };
  return { text: text, blocks: apBlocks(lines.slice(0, 2)).concat([{ type: 'image', image_url: url, alt_text: String(title || 'PesNews Weekly').slice(0, 1900) }],
    apBlocks([lines[lines.length - 1]])), preview: preview, img: url, alt: full };
}

// ---------- Front page (canvas) ----------
// Output ≈1540 px wide: fits a screen at 100% in Slack's viewer (×2 = 2800 px overflowed when zoomed) and stays light.
var AW_W = 1400, AW_SC = 1.1, AW_Q = 0.82;
var AW_F = { head: '"Playfair Display", "Noto Serif", Georgia, "Times New Roman", serif', body: '"Noto Serif", Georgia, "Times New Roman", serif', sans: 'Oswald, "Arial Narrow", "Segoe UI", Arial, sans-serif' };
var AW_K = { paper: '#f4efe4', ink: '#151412', red: '#c8102e', mute: '#6b6457', soft: '#d3c9b6', navy: '#10203f', navy2: '#1d3a6e', gold: '#e2b53a', up: '#178a46', down: '#c8102e', pale: '#ebe3d2' };
var AW_FONT_URL = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Oswald:wght@500;700&display=swap';
var awFontP = null;
function awFonts(){
  if(awFontP) return awFontP;
  if(typeof document === 'undefined' || !document.fonts) return Promise.resolve();
  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = AW_FONT_URL;
  var ready = new Promise(function(res){ css.onload = res; css.onerror = res; });
  document.head.appendChild(css);
  var sample = 'PesNews Weekly Ạảấầẩẫậắằẳẵặđ ĐỨỪỬỮỰ 0123–', specs = ['900 40px "Playfair Display"', '700 40px "Playfair Display"', 'italic 700 40px "Playfair Display"',
    '400 20px "Noto Serif"', '700 20px "Noto Serif"', 'italic 400 20px "Noto Serif"', '500 20px Oswald', '700 20px Oswald'];
  awFontP = Promise.race([ready.then(function(){
    return Promise.all(specs.map(function(f){ return document.fonts.load(f, sample).catch(function(){ return null; }); }));
  }), new Promise(function(res){ setTimeout(res, 12000); })]);
  return awFontP;
}
// Logos of the edition: {key: Image | null}.
function awLogos(X){
  var keys = Object.keys(X.logos), I = {};
  return Promise.all(keys.map(function(k){ return apImgLoad(X.logos[k]).then(function(im){ I[k] = im; }); })).then(function(){ return I; });
}
// Two passes: measure the height, then draw on a canvas of that size.
function awRender(X, I){
  var m = document.createElement('canvas');
  m.width = m.height = 4;
  var H = Math.ceil(awPaint(X, I, m.getContext('2d'), 0));
  var cv = document.createElement('canvas');
  cv.width = AW_W * AW_SC;
  cv.height = H * AW_SC;
  var c = cv.getContext('2d');
  c.scale(AW_SC, AW_SC);
  awPaint(X, I, c, H);
  return cv;
}
// Draws the page (H = page height, 0 = measuring pass) → height used.
function awPaint(X, I, c, H){
  var W = AW_W, P = 56, CW = W - 2 * P, K = AW_K, F = AW_F, en = X.en, B = {};
  X.cfg.base.forEach(function(k){ B[k] = true; });
  var tx = function(vi, e){ return en ? e : vi; };
  var font = function(w, px, fam){ c.font = w + ' ' + px + 'px ' + fam; };
  var sp = function(v){ if('letterSpacing' in c) c.letterSpacing = (v || 0) + 'px'; };
  var rect = function(x, y, w, h, col){ c.fillStyle = col; c.fillRect(x, y, w, h); };
  var hl = function(x1, x2, y, w, col){ rect(x1, y, x2 - x1, w, col); };
  var vl = function(x, y1, y2, w, col){ rect(x, y1, w, y2 - y1, col); };
  var fit = function(s, max){
    s = String(s);
    if(c.measureText(s).width <= max) return s;
    var a = Array.from(s);
    while(a.length > 1 && c.measureText(a.join('') + '…').width > max) a.pop();
    return a.join('').replace(/\s+$/, '') + '…';
  };
  var put = function(s, x, y, al, max, col){
    if(col) c.fillStyle = col;
    c.textAlign = al || 'left';
    s = max ? fit(s, max) : String(s);
    c.fillText(s, x, y);
    return c.measureText(s).width;
  };
  var ini = function(n){ var a = Array.from(String(n || '?').trim()); return (a[0] || '?').toUpperCase(); };
  var logo = function(key, x, y, sz, name, sq){
    var im = key && I[key];
    c.save();
    c.beginPath();
    if(sq){ var r = sz * 0.14; c.moveTo(x + r, y); c.arcTo(x + sz, y, x + sz, y + sz, r); c.arcTo(x + sz, y + sz, x, y + sz, r); c.arcTo(x, y + sz, x, y, r); c.arcTo(x, y, x + sz, y, r); c.closePath(); }
    else c.arc(x + sz / 2, y + sz / 2, sz / 2, 0, Math.PI * 2);
    c.fillStyle = '#ffffff';
    c.fill();
    if(im && im.naturalWidth){
      c.clip();
      var k = Math.max(sz / im.naturalWidth, sz / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      c.drawImage(im, x + (sz - w) / 2, y + (sz - h) / 2, w, h);
    } else {
      c.fillStyle = K.pale;
      c.fill();
      font('700', Math.round(sz * 0.5), F.sans);
      c.fillStyle = K.navy;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(ini(name), x + sz / 2, y + sz / 2 + 1);
      c.textBaseline = 'alphabetic';
    }
    c.restore();
    c.lineWidth = Math.max(1, sz / 40);
    c.strokeStyle = 'rgba(0,0,0,.28)';
    c.beginPath();
    if(sq) c.rect(x, y, sz, sz); else c.arc(x + sz / 2, y + sz / 2, sz / 2, 0, Math.PI * 2);
    c.stroke();
  };
  // *bold* rich text → lines [[{t, b, w}]] within maxW.
  var wrap = function(t, maxW, fR, fB){
    var words = [];
    String(t == null ? '' : t).split('*').forEach(function(sg, i){
      sg.split(/(\s+)/).forEach(function(w){ if(w) words.push({ t: /^\s+$/.test(w) ? ' ' : w, b: i % 2 === 1 }); });
    });
    var lines = [], cur = [], w = 0;
    var trim = function(){ while(cur.length && cur[cur.length - 1].t === ' '){ w -= cur.pop().w; } };
    words.forEach(function(wd){
      c.font = wd.b ? fB : fR;
      var ww = c.measureText(wd.t).width;
      if(wd.t === ' '){ if(cur.length) { cur.push({ t: ' ', b: wd.b, w: ww }); w += ww; } return; }
      if(w + ww > maxW && cur.length){ trim(); lines.push(cur); cur = []; w = 0; }
      cur.push({ t: wd.t, b: wd.b, w: ww });
      w += ww;
    });
    trim();
    if(cur.length) lines.push(cur);
    return lines;
  };
  // Draws lines (first baseline y) → baseline of the last line.
  var rich = function(lines, x, y, lh, fR, fB, col, maxL, al, maxW){
    if(maxL && lines.length > maxL){
      lines = lines.slice(0, maxL);
      var last = lines[maxL - 1];
      c.font = last.length && last[last.length - 1].b ? fB : fR;
      last.push({ t: '…', b: last.length && last[last.length - 1].b, w: c.measureText('…').width });
    }
    c.fillStyle = col;
    c.textAlign = 'left';
    lines.forEach(function(ln, i){
      var lw = ln.reduce(function(s, g){ return s + g.w; }, 0), cx = al === 'center' ? x + (maxW - lw) / 2 : x;
      ln.forEach(function(g){ c.font = g.b ? fB : fR; c.fillText(g.t, cx, y + i * lh); cx += g.w; });
    });
    return y + Math.max(0, lines.length - 1) * lh;
  };
  var tri = function(x, y, up, col, s){
    c.fillStyle = col;
    c.beginPath();
    if(up){ c.moveTo(x, y); c.lineTo(x + s, y); c.lineTo(x + s / 2, y - s * 0.9); }
    else { c.moveTo(x, y - s * 0.9); c.lineTo(x + s, y - s * 0.9); c.lineTo(x + s / 2, y); }
    c.closePath();
    c.fill();
  };
  var navyBox = function(x, y, w, h){
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, K.navy2);
    g.addColorStop(1, K.navy);
    c.fillStyle = g;
    c.fillRect(x, y, w, h);
    rect(x, y, w, 4, K.red);
  };

  // Paper.
  rect(0, 0, W, H || 30000, K.paper);
  if(H){
    var vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(120,96,50,0)');
    vg.addColorStop(1, 'rgba(120,96,50,0.10)');
    c.fillStyle = vg;
    c.fillRect(0, 0, W, H);
  }

  // 1. Top strip.
  font('500', 16, F.sans); sp(2);
  put(tx('SỐ ', 'NO. ') + X.no + '  ·  ' + X.dateTxt.toUpperCase(), P, 44, 'left', 0, K.mute);
  put('MARVELL PES CLUB', W / 2, 44, 'center', 0, K.mute);
  put(tx('KỲ BÁO ', 'PERIOD ') + X.period, W - P, 44, 'right', 0, K.mute);
  sp(0);
  hl(P, W - P, 58, 1, K.ink);

  // 2. Masthead with ears.
  var ear = function(x, al, a, b, cc){
    c.strokeStyle = K.ink; c.lineWidth = 1.5;
    c.strokeRect(x, 82, 196, 104);
    font('700', 14, F.sans); sp(3); put(a, x + 98, 108, 'center', 180, K.red); sp(0);
    font('900', b.length > 6 ? 30 : 46, F.head); put(b, x + 98, b.length > 6 ? 150 : 158, 'center', 180, K.ink);
    font('500', 13, F.sans); sp(1); put(cc, x + 98, 176, 'center', 180, K.mute); sp(0);
  };
  ear(P, 'left', tx('SỐ BÁO', 'EDITION'), '#' + X.no, tx('PHÁT HÀNH ', 'OUT ') + apDm(apVnDay(X.now)) + ' ' + arHHMM(X.now));
  ear(W - P - 196, 'right', tx('TRONG SỐ NÀY', 'THIS ISSUE'), String(X.n), tx('TRẬN ĐÃ ĐÁ', 'MATCHES PLAYED'));
  font('900', 136, F.head);
  put('PesNews', W / 2, 180, 'center', W - 2 * P - 440, K.ink);
  rect(P, 206, CW, 42, K.red);
  font('700', 20, F.sans); sp(7);
  put(tx('TUẦN BÁO THỂ THAO  ·  WEEKLY', 'THE WEEKLY SPORTS PAPER'), W / 2, 234, 'center', CW - 40, '#ffffff');
  sp(0);
  hl(P, W - P, 258, 3, K.ink);
  hl(P, W - P, 264, 1, K.ink);

  // 3. Numbers ribbon.
  var y = 266, nc = X.nums.length, cw = CW / nc;
  if(B.nums){
    X.nums.forEach(function(n, i){
      var cx = P + cw * i + cw / 2;
      font('900', 50, F.head); put(n.v, cx, y + 66, 'center', cw - 20, i === 1 ? K.red : K.ink);
      font('500', 14, F.sans); sp(2); put(n.l, cx, y + 94, 'center', cw - 16, K.mute); sp(0);
      if(i) vl(P + cw * i, y + 22, y + 102, 1, K.soft);
    });
    y += 116;
    hl(P, W - P, y, 1, K.ink);
  }

  // Visuals of a story (big = lead column).
  var paintVis = function(v, x, y, w, big){
    if(v.t === 'score' || v.t === 'vs'){
      var x0 = v.x, h = big ? 250 : 112, sz = big ? 116 : 46;
      var hn = v.t === 'vs' ? v.hn : x0.hn, an = v.t === 'vs' ? v.an : x0.an, hk = v.t === 'vs' ? v.hl : x0.hl, ak = v.t === 'vs' ? v.al : x0.al;
      var cap = v.t === 'vs' ? v.cap : x0.se.name + ' · ' + apRoundTxt(x0.round, en);
      navyBox(x, y, w, h);
      font('700', big ? 16 : 12, F.sans); sp(3); put(cap.toUpperCase(), x + w / 2, y + (big ? 34 : 24), 'center', w - 40, K.gold); sp(0);
      var lx = x + w * 0.2, rx = x + w * 0.8, ly = y + (big ? 52 : 34);
      if(big){
        logo(hk, lx - sz / 2, ly, sz, hn); logo(ak, rx - sz / 2, ly, sz, an);
        font('700', 24, F.sans); put(hn, lx, ly + sz + 36, 'center', w * 0.36, '#ffffff'); put(an, rx, ly + sz + 36, 'center', w * 0.36, '#ffffff');
        if(v.t === 'score'){
          font('900', 104, F.head); put(x0.hg + '–' + x0.ag, x + w / 2, ly + 90, 'center', w * 0.3, '#ffffff');
          var dd = function(d){ d = Math.round(d); return (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(d) + ' Elo'; };
          font('700', 17, F.sans);
          put(dd(x0.dh), lx, ly + sz + 62, 'center', 0, x0.dh >= 0 ? '#7be0a5' : '#ff9a9a');
          put(dd(x0.da), rx, ly + sz + 62, 'center', 0, x0.da >= 0 ? '#7be0a5' : '#ff9a9a');
        } else {
          font('900', 64, F.head); put('VS', x + w / 2, ly + 72, 'center', 0, K.gold);
          var bw = w * 0.32, bx = x + w / 2 - bw / 2, by = ly + 104, segs = [[v.p.h, '#5aa9ff'], [v.p.d, '#c9c3b5'], [v.p.a, '#ff6b6b']], cx = bx;
          segs.forEach(function(sg){ if(sg[0] > 0){ rect(cx, by, bw * sg[0], 12, sg[1]); cx += bw * sg[0]; } });
          font('700', 15, F.sans);
          put(snPct(v.p.h), bx, by + 34, 'left', 0, '#9ccaff');
          if(v.p.d) put(tx('Hoà ', 'Draw ') + snPct(v.p.d), x + w / 2, by + 34, 'center', 0, '#d9d3c4');
          put(snPct(v.p.a), bx + bw, by + 34, 'right', 0, '#ff9a9a');
        }
      } else {
        logo(hk, x + 16, ly + 8, sz, hn); logo(ak, x + w - 16 - sz, ly + 8, sz, an);
        font('900', 40, F.head); put(v.t === 'score' ? x0.hg + '–' + x0.ag : 'VS', x + w / 2, ly + 50, 'center', 0, v.t === 'score' ? '#ffffff' : K.gold);
        font('700', 15, F.sans);
        put(hn, x + 16 + sz + 10, ly + 30, 'left', w / 2 - sz - 70, '#ffffff');
        put(an, x + w - 16 - sz - 10, ly + 30, 'right', w / 2 - sz - 70, '#ffffff');
        if(v.t === 'vs'){
          font('500', 13, F.sans);
          put(snPct(v.p.h), x + 16 + sz + 10, ly + 52, 'left', 0, '#9ccaff');
          put(snPct(v.p.a), x + w - 16 - sz - 10, ly + 52, 'right', 0, '#ff9a9a');
        }
      }
      return y + h;
    }
    if(v.t === 'big'){
      var bh = big ? 210 : 96, bs = big ? 128 : 60;
      navyBox(x, y, w, bh);
      logo(v.lk, x + (big ? 30 : 14), y + (bh - bs) / 2 + 2, bs, v.n);
      var tx0 = x + (big ? 30 : 14) + bs + (big ? 28 : 14), vw = big ? 260 : 120;
      font('700', big ? 44 : 22, F.head); put(v.n, tx0, y + (big ? 96 : 46), 'left', w - (tx0 - x) - vw - 20, '#ffffff');
      font('500', big ? 18 : 13, F.sans); sp(1); put(v.sub, tx0, y + (big ? 134 : 70), 'left', w - (tx0 - x) - vw - 20, '#b9c6e4'); sp(0);
      font('900', big ? 104 : 44, F.head); put(v.v, x + w - (big ? 30 : 14), y + (big ? 140 : 60), 'right', vw, v.bad ? '#ff8f8f' : K.gold);
      font('700', big ? 18 : 12, F.sans); sp(4); put(v.l, x + w - (big ? 30 : 14), y + (big ? 176 : 82), 'right', 0, v.bad ? '#ff8f8f' : K.gold); sp(0);
      return y + bh;
    }
    if(v.t === 'list'){
      var rh = big ? 44 : 32, fs = big ? 22 : 16, n = v.rows.length, ls = big ? 34 : 26;
      rect(x, y, w, rh * n + 12, 'rgba(16,32,63,0.06)');
      rect(x, y, 4, rh * n + 12, K.red);
      v.rows.forEach(function(r, i){
        var ry = y + 6 + rh * i, by = ry + rh / 2 + fs * 0.36, lx = x + 18;
        if(i) hl(x + 14, x + w - 10, ry, 1, K.soft);
        if(r[2]){ logo(r[2], lx, ry + (rh - ls) / 2, ls, r[0]); lx += ls + 10; }
        if(r[3] === 'up' || r[3] === 'down'){ tri(lx, by - 2, r[3] === 'up', r[3] === 'up' ? K.up : K.down, fs * 0.7); lx += fs * 0.7 + 8; }
        var vwid = r[3] === 'bar' ? w * 0.36 : w * 0.38;
        font('700', fs, F.body); put(r[0], lx, by, 'left', x + w - vwid - lx - 14, K.ink);
        if(r[3] === 'bar'){
          var bw2 = w * 0.22, bx2 = x + w - 14 - bw2 - (big ? 70 : 52);
          rect(bx2, ry + rh / 2 - 5, bw2, 10, K.pale);
          rect(bx2, ry + rh / 2 - 5, Math.max(2, bw2 * Math.min(1, r[4] || 0)), 10, K.red);
          font('700', fs, F.sans); put(r[1], x + w - 14, by, 'right', 0, K.ink);
        } else { font('700', fs, F.sans); put(r[1], x + w - 14, by, 'right', vwid - 10, K.ink); }
      });
      return y + rh * n + 12;
    }
    return y;
  };

  // 4. Lead (left) + briefing (right); nothing for the right column → the lead takes the full width.
  var solo = !X.side.length && !B.leaders;
  var top = y + 26, LW = solo ? CW : 846, G = 36, SX = P + LW + G, SW = W - P - SX, st = X.lead;
  font('700', 18, F.sans); sp(3);
  var kw = put(tx('TÂM ĐIỂM', 'THE BIG STORY'), P, top + 16, 'left', 0, K.red);
  put('  ·  ' + String(st.kick).toUpperCase(), P + kw, top + 16, 'left', LW - kw, K.mute);
  sp(0);
  var fH = '900 60px ' + F.head, ly = rich(wrap(st.title, LW, fH, fH), P, top + 80, 66, fH, fH, K.ink, 3) + 26;
  if(st.vis) ly = paintVis(st.vis, P, ly, LW, true) + 34;
  else ly += 10;
  var fR = '400 23px ' + F.body, fB = '700 23px ' + F.body;
  ly = rich(wrap(st.body, LW, fR, fB), P, ly + 4, 36, fR, fB, '#24211c', 9) + 14;

  var sy = top;
  if(!solo){
    rect(SX, sy, SW, 40, K.ink);
    font('700', 18, F.sans); sp(5); put(tx('ĐIỂM TIN', 'BRIEFING'), SX + SW / 2, sy + 27, 'center', 0, '#ffffff'); sp(0);
    sy += 40;
  }
  // A briefing story at (x, y), width w (wide = under the lead). → bottom y.
  var brief = function(s2, x, y, w, wide, first){
    if(!first) hl(x, x + w, y, wide ? 2 : 1, wide ? K.ink : K.soft);
    y += 30;
    font('700', wide ? 16 : 14, F.sans); sp(2); put(String(s2.kick).toUpperCase(), x, y, 'left', w, K.red); sp(0);
    var fT = '700 ' + (wide ? 36 : 28) + 'px ' + F.head;
    y = rich(wrap(s2.title, w, fT, fT), x, y + (wide ? 44 : 36), wide ? 42 : 33, fT, fT, K.ink, 3) + 14;
    if(s2.vis) y = paintVis(s2.vis, x, y, w, false) + 12;
    var sR = '400 ' + (wide ? 20 : 17) + 'px ' + F.body, sB = '700 ' + (wide ? 20 : 17) + 'px ' + F.body;
    return rich(wrap(s2.body, w, sR, sB), x, y + (wide ? 22 : 18), wide ? 30 : 26, sR, sB, '#2d2a24', 6) + 18;
  };
  // Each story goes to the shorter column (the leaders block stays at the bottom of the right one).
  var ldH = B.leaders ? 44 + 60 * Math.max(1, X.leaders.length) - (X.leaders.length ? 0 : 20) : 0;
  X.side.forEach(function(s2, i){
    if(i && ly + 40 < sy + ldH) ly = brief(s2, P, ly + 10, LW, true);
    else sy = brief(s2, SX, sy, SW, false, !i);
  });
  if(X.side.length && B.leaders) hl(SX, SX + SW, sy, 1, K.soft);
  // Leaders.
  if(B.leaders){
    sy += 32;
    font('700', 15, F.sans); sp(3); put(tx('DẪN ĐẦU CÁC GIẢI', 'LEADERS'), SX, sy, 'left', SW, K.ink); sp(0);
    hl(SX, SX + SW, sy + 10, 2, K.ink);
    sy += 12;
    X.leaders.forEach(function(l, i){
      if(i) hl(SX, SX + SW, sy, 1, K.soft);
      font('500', 13, F.sans); sp(1); put(String(l.sn).toUpperCase(), SX, sy + 22, 'left', SW, K.mute); sp(0);
      font('700', 19, F.head); var nw = put(l.n, SX, sy + 48, 'left', SW * 0.6, K.ink);
      font('500', 15, F.sans); put(awPlain(l.v), SX + SW, sy + 48, 'right', SW - nw - 16, K.red);
      sy += 60;
    });
    if(!X.leaders.length){ font('italic 400', 16, F.body); put(tx('Không có giải đang mở.', 'No open season.'), SX, sy + 28, 'left', SW, K.mute); sy += 40; }
  }
  var end = Math.max(ly, sy) + 26;
  if(!solo) vl(P + LW + G / 2, top - 6, end - 12, 1, K.soft);
  hl(P, W - P, end, 3, K.ink);
  hl(P, W - P, end + 6, 1, K.ink);
  y = end + 7;

  // 4b. AI columns: analysis (left) + fun corner (right, tinted box); one alone → full width.
  var co = X.cols && X.cols.over, cf = X.cols && X.cols.fun;
  if(co || cf){
    var both = !!(co && cf), OW = both ? 846 : CW, FX = both ? P + OW + G : P, FW = both ? W - P - FX : CW, cy = y + 34, oy = cy, fy = cy;
    var paraL = function(t, w, fR, fB){ return String(t).split('\n').filter(function(p){ return p.trim(); }).map(function(p){ return wrap(p, w, fR, fB); }); };
    var paraH = function(ps, lh, gap){ return ps.reduce(function(s, l){ return s + l.length * lh + gap; }, 0) - (ps.length ? gap : 0); };
    // Paragraphs from the first baseline y0 → baseline of the last line.
    var paraD = function(ps, x, y0, lh, gap, fR, fB, col){ var last = y0; ps.forEach(function(l){ last = rich(l, x, y0, lh, fR, fB, col); y0 = last + lh + gap; }); return last; };
    if(co){
      font('700', 18, F.sans); sp(3);
      var k1 = put(tx('NHẬN ĐỊNH', 'ANALYSIS'), P, cy + 16, 'left', 0, K.red);
      put('  ·  ' + tx('TOÀN CẢNH CÁC GIẢI ĐẤU', 'ALL COMPETITIONS'), P + k1, cy + 16, 'left', OW - k1, K.mute);
      sp(0);
      var oT = '900 ' + (both ? 42 : 46) + 'px ' + F.head, oR = '400 21px ' + F.body, oB = '700 21px ' + F.body;
      oy = rich(wrap(co.title, OW, oT, oT), P, cy + 72, both ? 48 : 52, oT, oT, K.ink, 3) + 22;
      oy = paraD(paraL(co.body, OW, oR, oB), P, oy + 22, 33, 12, oR, oB, '#24211c') + 14;
    }
    if(cf){
      var fp = 26, fw = FW - 2 * fp, fT = 'italic 700 30px ' + F.head, fR2 = 'italic 400 19px ' + F.body, fB2 = 'italic 700 19px ' + F.body;
      var tl2 = wrap(cf.title, fw, fT, fT).slice(0, 3), ps2 = paraL(cf.body, fw, fR2, fB2);
      var bh = 86 + (tl2.length - 1) * 36 + 40 + paraH(ps2, 29, 10) - 29 + 30;
      rect(FX, cy, FW, bh, 'rgba(226,181,58,0.18)');
      rect(FX, cy, 6, bh, K.gold);
      font('700', 16, F.sans); sp(3); put(tx('GÓC HÀI HƯỚC', 'FUN CORNER'), FX + fp, cy + 40, 'left', fw, K.red); sp(0);
      var ty2 = rich(tl2, FX + fp, cy + 86, 36, fT, fT, K.ink);
      paraD(ps2, FX + fp, ty2 + 40, 29, 10, fR2, fB2, '#2d2a24');
      fy = cy + bh;
    }
    var ce = Math.max(oy, fy) + 26;
    if(both) vl(P + OW + G / 2, cy - 6, ce - 12, 1, K.soft);
    hl(P, W - P, ce, 3, K.ink);
    hl(P, W - P, ce + 6, 1, K.ink);
    y = ce + 7;
  }

  // 5. Seasons.
  var blockT = function(t, x, y, w){
    font('700', 15, F.sans); sp(2); put(t, x, y + 20, 'left', w, K.red); sp(0);
    hl(x, x + w, y + 30, 1.5, K.ink);
    return y + 32;
  };
  var pair = function(x, y, w, rh, r, score, win){
    var cx = x + w / 2, bw = 66, ls = 24, nm = w / 2 - bw / 2 - ls - 18;
    if(score){ rect(cx - bw / 2, y + 4, bw, rh - 8, K.navy); }
    else { c.strokeStyle = K.soft; c.lineWidth = 1; c.strokeRect(cx - bw / 2 + 0.5, y + 4.5, bw - 1, rh - 9); }
    font('700', score ? 18 : 14, F.sans); put(score || 'vs', cx, y + rh / 2 + (score ? 7 : 5), 'center', 0, score ? '#ffffff' : K.mute);
    logo(r.hl, cx - bw / 2 - 8 - ls, y + (rh - ls) / 2, ls, r.hn);
    logo(r.al, cx + bw / 2 + 8, y + (rh - ls) / 2, ls, r.an);
    font(win === 'h' ? '700' : '400', 17, F.body); put(r.hn, cx - bw / 2 - ls - 16, y + rh / 2 + 6, 'right', nm, K.ink);
    font(win === 'a' ? '700' : '400', 17, F.body); put(r.an, cx + bw / 2 + ls + 16, y + rh / 2 + 6, 'left', nm, K.ink);
  };
  var paintSeason = function(se, x, y, w, wide){
    logo(se.lk, x, y, 60, se.name, true);
    font('700', 30, F.head); put(se.name, x + 76, y + 30, 'left', w - 76, K.ink);
    var cur = se.champ ? tx('Đã kết thúc · Vô địch: ', 'Finished · Champion: ') + se.champ : se.next ? tx('Đang đá: ', 'Now: ') + apRoundTxt(se.next.round, en) : tx('Chờ kết quả', 'Awaiting results');
    font('500', 15, F.sans); sp(1); put(se.played + '/' + se.total + tx(' trận', ' matches') + '  ·  ' + cur, x + 76, y + 52, 'left', w - 76, K.mute); sp(0);
    var pw = w - 76;
    rect(x + 76, y + 62, pw, 6, K.pale);
    rect(x + 76, y + 62, se.total ? pw * Math.min(1, se.played / se.total) : 0, 6, K.red);
    y += 86;
    var hasA = B.table && !!(se.rows || se.groups || se.odds || se.champ), hasB = B.res || (B.fix && !!se.next);
    wide = wide && hasA && hasB;
    var colW = wide ? (w - 40) / 2 : w, x2 = wide ? x + colW + 40 : x, yA = y, yB;
    // A: standings / groups / odds.
    if(!B.table){}
    else if(se.rows){
      yA = blockT(tx('BẢNG XẾP HẠNG', 'STANDINGS'), x, yA, colW);
      font('500', 12, F.sans); sp(1);
      put(tx('TR', 'P'), x + colW - 120, yA + 18, 'center', 0, K.mute); put(tx('HS', 'GD'), x + colW - 70, yA + 18, 'center', 0, K.mute); put(tx('Đ', 'PTS'), x + colW - 14, yA + 18, 'right', 0, K.mute);
      sp(0);
      yA += 24;
      se.rows.forEach(function(r, i){
        var ry = yA + i * 34, by = ry + 23;
        if(i === 0) rect(x, ry, colW, 34, 'rgba(226,181,58,0.20)');
        else hl(x, x + colW, ry, 1, K.soft);
        font('700', 18, F.sans); put(String(i + 1), x + 16, by, 'center', 0, K.ink);
        if(r.mv > 0){ tri(x + 34, by - 3, true, K.up, 10); font('700', 12, F.sans); put(String(r.mv), x + 47, by - 2, 'left', 0, K.up); }
        else if(r.mv < 0){ tri(x + 34, by - 3, false, K.down, 10); font('700', 12, F.sans); put(String(-r.mv), x + 47, by - 2, 'left', 0, K.down); }
        else if(r.mv === 0){ font('700', 12, F.sans); put('=', x + 39, by - 2, 'center', 0, K.mute); }
        logo(r.lk, x + 64, ry + 5, 24, r.n);
        font(i === 0 ? '700' : '400', 18, F.body); put(r.n, x + 98, by, 'left', colW - 98 - 150, K.ink);
        font('500', 16, F.sans); put(String(r.P), x + colW - 120, by, 'center', 0, K.mute);
        put((r.GD > 0 ? '+' : '') + r.GD, x + colW - 70, by, 'center', 0, K.mute);
        font('700', 20, F.sans); put(String(r.Pts), x + colW - 14, by, 'right', 0, K.ink);
      });
      yA += se.rows.length * 34;
    } else if(se.groups){
      yA = blockT(tx('VÒNG BẢNG · TOP 2', 'GROUP STAGE · TOP 2'), x, yA, colW);
      se.groups.forEach(function(g, i){
        var ry = yA + i * 34, by = ry + 23;
        if(i) hl(x, x + colW, ry, 1, K.soft);
        rect(x + 2, ry + 6, 28, 22, K.navy);
        font('700', 14, F.sans); put(g.g, x + 16, by - 1, 'center', 26, '#ffffff');
        var gx = x + 40, half = (colW - 40) / 2;
        g.top.forEach(function(t, j){
          var tx0 = gx + j * half;
          logo(t.lk, tx0, ry + 6, 22, t.n);
          font(j ? '400' : '700', 16, F.body); put(t.n, tx0 + 28, by, 'left', half - 70, K.ink);
          font('700', 15, F.sans); put(String(t.Pts), tx0 + half - 10, by, 'right', 0, j ? K.mute : K.red);
        });
      });
      yA += se.groups.length * 34;
    } else if(se.odds){
      yA = blockT(tx('CỬA VÔ ĐỊCH', 'TITLE CHANCES'), x, yA, colW);
      se.odds.forEach(function(o, i){
        var ry = yA + i * 34, by = ry + 23;
        if(i) hl(x, x + colW, ry, 1, K.soft);
        font('700', 18, F.sans); put(String(i + 1), x + 14, by, 'center', 0, K.ink);
        logo(o.lk, x + 32, ry + 5, 24, o.n);
        font(i ? '400' : '700', 18, F.body); put(o.n, x + 66, by, 'left', colW - 66 - 190, K.ink);
        var bw = 110, bx = x + colW - 70 - bw;
        rect(bx, ry + 13, bw, 9, K.pale); rect(bx, ry + 13, Math.max(2, bw * Math.min(1, o.p)), 9, K.red);
        font('700', 16, F.sans); put(snPct(o.p), x + colW - 6, by, 'right', 0, K.ink);
      });
      yA += se.odds.length * 34;
    } else if(se.champ){
      yA = blockT(tx('NHÀ VÔ ĐỊCH', 'CHAMPION'), x, yA, colW);
      font('900', 34, F.head); put(se.champ, x, yA + 46, 'left', colW, K.ink);
      yA += 60;
    }
    // B: results of the period.
    yB = wide ? y : (yA > y ? yA + 22 : y);
    if(B.res){
      yB = blockT(tx('KẾT QUẢ TRONG KỲ', 'RESULTS THIS PERIOD') + (se.res.length ? '  (' + se.res.length + ')' : ''), x2, yB, colW);
      var nRes = X.seasons.length > 4 ? 4 : 6, rl = se.res.slice(0, nRes);
      rl.forEach(function(r, i){
        var ry = yB + i * 34;
        if(i) hl(x2, x2 + colW, ry, 1, K.soft);
        pair(x2, ry, colW, 34, r, r.hg + '–' + r.ag, r.hg > r.ag ? 'h' : r.ag > r.hg ? 'a' : '');
      });
      yB += rl.length * 34;
      if(!rl.length){ font('italic 400', 16, F.body); put(se.ff ? se.ff + tx(' trận không thi đấu', ' match(es) not played') : tx('Không có trận nào trong kỳ.', 'No match this period.'), x2, yB + 26, 'left', colW, K.mute); yB += 36; }
      else if(se.res.length > rl.length){ font('italic 400', 14, F.body); put('+ ' + (se.res.length - rl.length) + tx(' trận khác', ' more'), x2 + colW, yB + 20, 'right', 0, K.mute); yB += 26; }
    }
    // C: next fixtures.
    if(B.fix && se.next){
      yB = blockT(tx('LỊCH TỚI · ', 'NEXT UP · ') + apRoundTxt(se.next.round, en).toUpperCase() + (se.next.date ? '  ·  ' + apDm(se.next.date) : ''), x2, yB + (B.res ? 14 : 0), colW);
      var nl = se.next.list.slice(0, X.seasons.length > 4 ? 3 : 4);
      nl.forEach(function(r, i){
        var ry = yB + i * 32;
        if(i) hl(x2, x2 + colW, ry, 1, K.soft);
        pair(x2, ry, colW, 32, r, '', '');
      });
      yB += nl.length * 32;
      if(se.next.all.length > nl.length){ font('italic 400', 14, F.body); put('+ ' + (se.next.all.length - nl.length) + tx(' trận khác', ' more'), x2 + colW, yB + 20, 'right', 0, K.mute); yB += 26; }
    }
    if(wide) vl(x + colW + 20, y, Math.max(yA, yB), 1, K.soft);
    return Math.max(yA, yB);
  };
  var ns = X.seasons.length, cols = ns === 1 ? 1 : 2, PW = (CW - (cols - 1) * 44) / cols;
  if(!(B.table || B.res || B.fix)) ns = 0;
  else {
  y += 48;
  font('700', 22, F.sans); sp(5);
  var lw = put(tx('CÁC GIẢI ĐẤU', 'COMPETITIONS'), P, y, 'left', 0, K.ink);
  sp(0);
  hl(P + lw + 18, W - P, y - 8, 2, K.ink);
  y += 22;
  if(!ns){ font('italic 400', 18, F.body); put(tx('Không có giải đang mở.', 'No open season.'), P, y + 30, 'left', CW, K.mute); y += 50; }
  }
  for(var i = 0; i < ns; i += cols){
    var e1 = paintSeason(X.seasons[i], P, y, PW, cols === 1), e2 = e1;
    if(cols === 2 && X.seasons[i + 1]) e2 = paintSeason(X.seasons[i + 1], P + PW + 44, y, PW, false);
    var e = Math.max(e1, e2);
    if(cols === 2 && X.seasons[i + 1]) vl(P + PW + 22, y, e, 1, K.soft);
    y = e + 26;
    if(i + cols < ns){ hl(P, W - P, y, 1, K.ink); y += 26; }
  }

  // 6. Footer.
  if(B.table || B.res || B.fix) hl(P, W - P, y, 3, K.ink);
  y += 34;
  font('500', 14, F.sans); sp(1);
  put('PESNEWS WEEKLY  ·  ' + tx('BẢN TIN TỰ ĐỘNG CỦA MARVELL PES CLUB', 'AUTOMATIC EDITION OF MARVELL PES CLUB'), P, y, 'left', CW * 0.62, K.mute);
  put(AP_WEB.replace(/^https?:\/\//, '').replace(/\/$/, ''), W - P, y, 'right', CW * 0.36, K.mute);
  sp(0);
  return y + 28;
}

// The edition, drawn: X + cv (canvas), b64 (JPEG base64), w, h.
function awMake(opt){
  var X;
  return awFonts().then(function(){
    X = awData(opt);
    return typeof aiWeekly === 'function' ? aiWeekly(X) : X;
  }).then(function(){
    return awLogos(X).then(function(I){
      var cv = awRender(X, I);
      X.cv = cv;
      X.b64 = cv.toDataURL('image/jpeg', AW_Q).split(',')[1];
      X.w = cv.width;
      X.h = cv.height;
      return X;
    });
  });
}
// Bot entry (headless Chrome page, .github/scripts/auto-remind.js): state + system → {rec, lines, title, b64, w, h}.
function awBotRun(st, sys, now){
  state = st;
  if(sys) PES_SYSTEM_ID = sys;
  return awMake({ now: now || Date.now(), by: 'auto' }).then(function(X){
    return { rec: X.rec, lines: X.lines, title: X.title, b64: X.b64, w: X.w, h: X.h, ai: X.ai || null };
  });
}

// ---------- UI ----------
function awUser(){ return String(((typeof authSession === 'function' && authSession()) || {}).u || '?'); }
function awCanImg(){ return typeof CloudSync !== 'undefined' && CloudSync.canPush && CloudSync.canPush() && !!CloudSync.pat; }
function awBody(){
  var c = awCfg(), e = awEdit, v = e || c, dis = e ? '' : ' disabled', en = crL('', 'en') === 'en';
  var open = typeof amSeasonIds === 'function' ? amSeasonIds() : [], log = awLog().slice().reverse();
  var chk = function(attr, on, lbl, tip){
    return '<label class="aw-chk"' + (tip || '') + '><input type="checkbox" ' + attr + (on ? ' checked' : '') + dis + '> ' + lbl + '</label>';
  };
  var nx = awNextTxt(c);
  var html = '<div class="ar-statusrow">' + apSwitch(c.on, 'data-aw-toggle', arL('Tự động post: BẬT', 'Auto post: ON'), arL('Tự động post: TẮT', 'Auto post: OFF')) +
    '<span class="ar-status">' + (c.on ? '🗓️ ' + arL('Kỳ tới: ', 'Next: ') + escapeHtml(nx) : arL('Auto đang tắt — vẫn review / post tay được.', 'Auto is off — review / manual post still work.')) +
      ' <small class="muted">· ' + arL('Mỗi ', 'Every ') + escapeHtml(awDaysTxt(c.days, en)) + ' ' + c.time + arL(' (giờ VN)', ' (Vietnam)') + '</small></span>' +
    '<button type="button" class="ghost" data-aw-review' + (awBusy ? ' disabled' : '') + arTip('Dựng số báo ngay bây giờ để xem trước (không post)', 'Build the edition now to preview it (no post)') + '>👁️ Review</button>' +
    '<button type="button" class="primary" data-aw-post' + (awBusy ? ' disabled' : '') + arTip('Dựng số báo, xem trước rồi post lên Slack', 'Build the edition, preview it, then post it to Slack') + '>📤 ' + arL('Post tay', 'Post now') + '</button></div>' +
    (arCfg().hook ? '' : '<div class="ar-help">⚠️ ' + arL('Chưa có Slack webhook → cài ở tab ⚙️ Setting (bot GitHub có thể dùng secret SLACK_WEBHOOK).', 'No Slack webhook → set it in the ⚙️ Setting tab (the GitHub bot may use the SLACK_WEBHOOK secret).') + '</div>') +
    '<div class="ar-grid ar-setbox aw-set' + (e ? ' ar-editing' : '') + '">' +
      '<div class="aw-line"><b>' + arL('Ngày post', 'Post days') + '</b>' + AW_DAYS.map(function(d){ return chk('data-aw-day="' + d + '"', v.days.indexOf(d) >= 0, awDayTxt(d, en)); }).join('') + '</div>' +
      '<label>' + arL('Giờ post (giờ VN)', 'Post time (Vietnam)') + ' <input type="time" data-aw-f="time" data-ar-key="aw|time"' + dis + ' value="' + escapeHtml(v.time) + '"></label>' +
      '<label>' + arL('Ngôn ngữ', 'Language') + ' ' + apLangSel('data-aw-f="lang" data-ar-key="aw|lang"', v.lang, dis) + '</label>' +
      '<label' + arTip('Số hạng mục tuỳ chọn được bốc ngẫu nhiên mỗi số báo (trong các mục được tick và có dữ liệu)', 'Optional sections drawn at random per edition (among the ticked ones with data)') + '>' +
        arL('Số mục random', 'Random sections') + ' <input type="number" min="1" max="' + AW_SECS.length + '" class="ar-num" data-aw-f="k" data-ar-key="aw|k"' + dis + ' value="' + escapeHtml(String(v.k)) + '"></label>' +
      '<label>' + arL('Số đội trên BXH', 'Standings rows') + ' <input type="number" min="3" max="12" class="ar-num" data-aw-f="top" data-ar-key="aw|top"' + dis + ' value="' + escapeHtml(String(v.top)) + '"></label>' +
      '<span class="ar-setact">' + apBtns(!!e, '', 'wk') + '</span>' +
      '<div class="aw-line"><b' + arTip('Không tick giải nào = tất cả giải đang mở', 'None ticked = every open season') + '>' + arL('Giải đấu', 'Seasons') + '</b>' +
        (open.length ? open.map(function(sid){ return chk('data-aw-sid="' + escapeHtml(sid) + '"', v.sids.indexOf(sid) >= 0, escapeHtml(state.seasons[sid].name || sid)); }).join('') : '<span class="muted">' + arL('Không có giải đang mở', 'No open season') + '</span>') +
        (v.sids.filter(function(id){ return open.indexOf(id) >= 0; }).length ? '' : ' <small class="muted">(' + arL('= tất cả', '= all') + ')</small>') + '</div>' +
      '<div class="aw-line"><b' + arTip('Các phần cố định của mỗi số báo (bỏ tick = ẩn). Tên báo và tin chính luôn có.', 'Fixed parts of every edition (untick = hide). Masthead and lead story are always on.') + '>' + arL('Mục mặc định', 'Default parts') + '</b>' +
        AW_BASE.map(function(x){
          var tip = arTip(x.tv, x.te);
          return x.fixed ? '<label class="aw-chk"' + tip + '><input type="checkbox" checked disabled> ' + escapeHtml(en ? x.en : x.vi) + '</label>'
            : chk('data-aw-base="' + x.k + '"', v.base.indexOf(x.k) >= 0, escapeHtml(en ? x.en : x.vi), tip);
        }).join('') + '</div>' +
      awPromptHtml('pOver', arL('🤖 Prompt: Nhận định tổng quan', '🤖 Prompt: Overview'), AW_P_OVER, v, dis) +
      awPromptHtml('pFun', arL('🤖 Prompt: Góc hài hước', '🤖 Prompt: Fun corner'), AW_P_FUN, v, dis) +
      (typeof aiCfg === 'function' && aiCfg().wk === 'ai' ? '' : '<div class="ar-wide muted"><small>ℹ️ ' + arL('2 mục AI chỉ có khi 🗞️ Weekly = 🤖 AI (tab ⚙️ Setting).', 'The 2 AI parts need 🗞️ Weekly = 🤖 AI (⚙️ Setting tab).') + '</small></div>') +
      '<div class="aw-line"><b' + arTip('Mỗi số báo bốc ngẫu nhiên "Số mục random" mục trong các mục được tick (chỉ mục có dữ liệu trong kỳ).',
        'Each edition draws "Random sections" sections at random among the ticked ones (only those with data in the period).') + '>' + arL('Hạng mục random', 'Random sections') + '</b>' +
        AW_SECS.map(function(x){ return chk('data-aw-sec="' + x.k + '"', v.secs.indexOf(x.k) >= 0, escapeHtml(en ? x.en : x.vi), arTip(x.tv, x.te)); }).join('') + '</div>' +
    '</div>';
  html += '<h3 class="aw-h">🗂️ ' + arL('Lịch sử post', 'Post records') + ' <small class="muted">(' + log.length + ')</small></h3>';
  if(!log.length) return html + '<div class="muted">' + arL('Chưa có số báo nào.', 'No edition yet.') + '</div>';
  return html + '<div class="ar-scroll"><table class="ar-table aw-table"><thead><tr><th>' + arL('Số', 'No.') + '</th><th>' + arL('Thời gian post', 'Posted') + '</th><th>' + arL('Kỳ', 'Period') + '</th><th>' +
    arL('Bởi', 'By') + '</th><th>' + arL('Nội dung', 'Content') + '</th><th>' + arL('Hình', 'Image') + '</th><th>Slack</th><th></th></tr></thead><tbody>' +
    log.map(function(r){
      var ed = awLinkEdit[r.id], a = ' data-aw-id="' + escapeHtml(r.id) + '"';
      var secs = (r.secs || []).map(function(k){ return awSecTxt(k, en); }).join(', ');
      return '<tr' + (ed != null ? ' class="ar-editing"' : '') + '><td><b>#' + escapeHtml(String(r.no || '')) + '</b></td>' +
        '<td>' + escapeHtml(apWd(apVnDay(r.at), en).replace(/\/\d{4}$/, '') + ' ' + arHHMM(r.at)) + '</td>' +
        '<td>' + escapeHtml(apDm(apVnDay(r.from || r.at)) + ' – ' + apDm(apVnDay(r.to || r.at))) + '</td>' +
        '<td>' + (r.by === 'auto' ? '🤖 ' + arL('Tự động', 'Auto') : '✋ ' + escapeHtml(String(r.by || '?'))) + '</td>' +
        '<td class="aw-cell"><b>' + escapeHtml(r.title || '') + '</b>' + (secs ? '<br><small class="muted">' + escapeHtml(secs) + '</small>' : '') +
          '<br><small class="muted">' + (r.n || 0) + arL(' trận · ', ' matches · ') + (r.g || 0) + arL(' bàn', ' goals') +
          (r.ai ? ' · ' + (r.ai === 'local' ? '📝 Local' : '🤖 AI') : '') + '</small></td>' +
        '<td>' + (r.img ? '<a href="' + escapeHtml(r.img) + '" target="_blank" rel="noopener">🖼️ ↗</a>' : '<span class="muted">' + arL('Text', 'Text') + '</span>') + '</td>' +
        '<td class="aw-link">' + (ed != null ? '<input type="url" data-aw-link' + a + ' data-ar-key="awl|' + escapeHtml(r.id) + '" placeholder="https://….slack.com/archives/…" value="' + escapeHtml(ed) + '">'
          : r.slack ? '<a href="' + escapeHtml(r.slack) + '" target="_blank" rel="noopener">💬 Slack ↗</a>' : r.sdel ? '<span class="muted">🗑️ ' + arL('Đã xoá', 'Deleted') + '</span>' : '<span class="muted">—</span>') + '</td>' +
        '<td class="ar-act">' + apBtns(ed != null, a, 'wkl') + (ed != null ? '' :
          (r.slack ? '<button type="button" class="ghost" data-aw-sdel' + a + arTip('Xoá tin này trên Slack (cần Slack token ở tab ⚙️ Setting)', 'Delete this message on Slack (needs the Slack token in the ⚙️ Setting tab)') + '>🗑️💬</button>' : '') +
          '<button type="button" class="ghost" data-aw-del' + a + arTip('Xoá dòng này (tin trên Slack và hình trên GitHub giữ nguyên)', 'Delete this row (the Slack message and the image stay)') + '>🗑️</button>') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
}

// Editor's brief of an AI part (textarea; empty = the default shown as placeholder).
function awPromptHtml(f, lbl, def, v, dis){
  var t = String(v[f] || '');
  return '<label class="ar-wide ai-tone"' + arTip('Yêu cầu cho AI khi viết mục này (nội dung, góc nhìn, độ dài, giọng văn…). Trống = mặc định (chữ mờ). AI vẫn chỉ được dùng tên / số liệu thật.',
      'Instructions for the AI for this part (content, angle, length, tone…). Empty = the default (greyed). The AI may still only use real names / numbers.') + '>' +
    '<span>' + lbl + '<br><small>' + t.length + '/' + AW_P_MAX + '</small></span>' +
    '<textarea rows="' + (dis ? Math.min(5, Math.max(2, t.split('\n').length)) : 5) + '" maxlength="' + AW_P_MAX + '" data-aw-f="' + f + '" data-ar-key="aw|' + f + '"' + dis +
    ' placeholder="' + escapeHtml(arL('(mặc định) ', '(default) ') + def) + '">' + escapeHtml(t) + '</textarea></label>';
}

// ---------- Review / post ----------
function awDlg(){
  var d = document.getElementById('awDlg');
  if(!d){
    d = document.createElement('dialog');
    d.id = 'awDlg';
    d.className = 'ap-img-dlg aw-dlg';
    d.addEventListener('click', awDlgClick);
    d.addEventListener('close', function(){ awCur = null; });
    document.body.appendChild(d);
  }
  if(typeof d.showModal === 'function'){ if(!d.open) d.showModal(); } else d.setAttribute('open', '');
  return d;
}
function awDlgHead(t, acts){
  return '<div class="ap-img-head"><b>🗞️ ' + t + '</b><span class="ap-img-acts">' + (acts || '') + '<button type="button" class="ghost" data-aw-close>✕</button></span></div>';
}
function awReview(post){
  if(awBusy) return;
  var d = awDlg();
  awBusy = '🎨';
  d.innerHTML = awDlgHead('PesNews Weekly') + '<div class="aw-wait">⏳ ' + arL('Đang dựng số báo…', 'Building the edition…') +
    (typeof aiCfg === 'function' && aiCfg().wk === 'ai' ? ' 🤖 ' + arL('(AI đang viết)', '(AI writing)') : '') + '</div>';
  awMake({ by: awUser() }).then(function(X){
    awCur = X;
    var kb = Math.round(X.b64.length * 0.75 / 1024), url = 'data:image/jpeg;base64,' + X.b64, m = awMsg(X.lines, X.title, '');
    var name = 'PesNews_Weekly_N' + X.no + '_' + X.rec.day + '.jpg';
    var canPost = !!arCfg().hook;
    d.innerHTML = awDlgHead('PesNews Weekly · ' + arL('Số ', 'No. ') + X.no + ' <small class="muted">' + escapeHtml(X.period) + '</small>',
        '<button type="button" class="ghost" data-aw-reroll' + arTip('Dựng lại (bốc lại các mục ngẫu nhiên)', 'Rebuild (draw the random sections again)') + '>🔄</button>' +
        '<a class="ghost" href="' + url + '" download="' + escapeHtml(name) + '"' + arTip('Tải hình JPEG', 'Download the JPEG') + '>⬇️</a>' +
        '<button type="button" class="primary" data-aw-send' + (canPost ? '' : ' disabled') + (canPost ? arTip('Post số báo này lên Slack', 'Post this edition to Slack') : arTip('Chưa có Slack webhook (tab ⚙️ Setting)', 'No Slack webhook (⚙️ Setting tab)')) + '>📤 Post</button>') +
      '<div class="muted aw-info">' + X.w + '×' + X.h + ' px · ' + kb + ' KB · ' + arL('Mục: ', 'Sections: ') +
        escapeHtml(X.picked.length ? X.picked.map(function(k){ return awSecTxt(k, X.en); }).join(', ') : arL('(không có — tin tổng hợp)', '(none — summary lead)')) +
        (X.ai && typeof aiLabel === 'function' ? '<br>' + escapeHtml(aiLabel(X.ai)) : '') +
        (X.cfg.base.some(function(k){ return k === 'over' || k === 'fun'; }) && typeof aiCfg === 'function' && aiCfg().wk !== 'ai'
          ? '<br>⚠️ ' + arL('Nhận định / Góc hài hước chỉ có khi ⚙️ Setting → 🗞️ Weekly = 🤖 AI.', 'Overview / Fun corner need ⚙️ Setting → 🗞️ Weekly = 🤖 AI.') : '') +
        (X.colBad && X.colBad.length ? '<br>⚠️ ' + escapeHtml(arL('Mục AI bị ẩn: ', 'AI part hidden: ') + X.colBad.join('; ')) : '') +
        (awCanImg() ? '' : '<br>⚠️ ' + arL('Không có quyền ghi GitHub (PAT, Cloud Sync) → post sẽ chỉ là Text, không có hình.', 'No GitHub write access (PAT, Cloud Sync) → the post will be text only, no image.')) + '</div>' +
      '<div class="aw-img"><img src="' + url + '" alt="PesNews Weekly"></div>' +
      '<details class="aw-txt"><summary>' + (awCanImg() ? arL('Tin dự phòng (text) — chỉ dùng khi không đăng được hình', 'Fallback message (text) — only used when the image cannot be posted')
        : arL('Nội dung tin Slack (text)', 'Slack message (text)')) + '</summary><pre>' + escapeHtml(m.preview) + '</pre></details>';
    if(post){ var b = d.querySelector('[data-aw-send]'); if(b && !b.disabled) b.focus(); }
  }, function(err){
    console.error('PesNews Weekly: build failed', err);
    d.innerHTML = awDlgHead('PesNews Weekly') + '<div class="ar-help">⚠️ ' + escapeHtml(String(err && err.message || err)) + '</div>';
  }).then(function(){ awBusy = ''; });
}
function awDlgClick(e){
  var d = e.currentTarget, t = e.target;
  if(t === d || t.closest('[data-aw-close]')){ d.close(); return; }
  if(t.closest('[data-aw-reroll]')){ awReview(false); return; }
  if(t.closest('[data-aw-send]')) awSend();
}
// 📤: confirm → image committed (admin PAT) → Slack (image block; text when the image is not reachable) → record.
function awSend(){
  var X = awCur, hook = arDec(arCfg().hook);
  if(!X || awBusy) return;
  if(!hook){ alert(arL('Chưa có Slack webhook (tab ⚙️ Setting).', 'No Slack webhook (⚙️ Setting tab).')); return; }
  var img = awCanImg(), today = arToday(), dup = awLog().filter(function(r){ return r.day === today; })[0];
  var pv = function(L){ return awMsg(L, X.title, '').preview; };
  // With an image the post = title lines + the image + web link (the full text is only the fallback).
  var shown = img ? pv(X.lines.slice(0, 2)) + '\n🖼️ ' + arL('[Hình số báo — như bản xem trước]', '[Edition image — as in the preview]') + '\n' + pv([X.lines[X.lines.length - 1]])
    : pv(X.lines);
  if(!confirm(arL('Post PesNews Weekly số ', 'Post PesNews Weekly No. ') + X.no + arL(' lên Slack ngay (tin mới trong kênh của webhook, tag @channel)?', ' to Slack now (new message in the webhook\'s channel, tags @channel)?') + '\n\n' +
    shown + (X.ai && typeof aiLabel === 'function' ? '\n\n' + aiLabel(X.ai) : '') + '\n\n' + (img ? '🖼️ ' + arL('Hình lưu vào ', 'Image stored in ') + X.rec.path + arL(' (nếu không tải được hình → tự post dạng Text)', ' (if the image is not reachable → posted as text)')
      : '⚠️ ' + arL('Không có quyền ghi GitHub (PAT) → post dạng Text, không có hình.', 'No GitHub write access (PAT) → text only, no image.')) +
    (dup ? '\n\n⚠️ ' + arL('Hôm nay đã có số ' + dup.no + '.', 'Edition ' + dup.no + ' was already posted today.') : '') + '\n\n' + arL('Sau đó: Slack → tin nhắn → ⋮ → Copy link → dán vào cột Slack của bảng Lịch sử post.', 'Then: Slack → the message → ⋮ → Copy link → paste it into the Slack column of the records.'))) return;
  var d = document.getElementById('awDlg'), info = d && d.querySelector('.aw-info'), url = '';
  var prog = function(s){ if(info) info.textContent = s; };
  awBusy = '📤';
  d && d.querySelectorAll('button').forEach(function(b){ if(!b.hasAttribute('data-aw-close')) b.disabled = true; });
  var up = img ? (prog('⬆️ ' + arL('Đang lưu hình lên GitHub…', 'Saving the image to GitHub…')),
    apGhCommit([{ path: X.rec.path, b64: X.b64 }], 'PesNews Weekly No.' + X.no, CloudSync.pat, function(){}).then(function(){
      url = ghRawFileUrl(X.rec.path);
      prog('🔎 ' + arL('Chờ link hình sẵn sàng…', 'Waiting for the image link…'));
      return awWaitImg(url, 6);
    })) : Promise.resolve(false);
  up.then(function(ok){
    if(img && !ok) toast('⚠️ ' + arL('Không tải được hình → post dạng Text', 'Image not reachable → posted as text'));
    var m = awMsg(X.lines, X.title, ok ? url : '');
    prog('📤 Slack…');
    return arPost(hook, m.text, null, m.blocks).then(function(){ return ok; });
  }).then(function(ok){
    var r = Object.assign({}, X.rec, { at: Date.now(), by: awUser(), img: ok ? url : '' });
    var c = state.autoRemind || (state.autoRemind = {});
    if(!c.wkLog || typeof c.wkLog !== 'object') c.wkLog = {};
    c.wkLog[r.id] = r;
    saveAll();
    toast('🗞️ ' + arL('Đã post PesNews Weekly số ', 'PesNews Weekly posted: No. ') + r.no);
    if(d && d.open) d.close();
  }).catch(function(e){
    console.error('PesNews Weekly: post failed', e);
    alert(arL('Post lỗi: ', 'Post failed: ') + (e && e.message || e));
  }).then(function(){ awBusy = ''; arRender(); });
}
// The image URL loads (n tries, 5 s apart).
function awWaitImg(url, n){
  return apImgOk(url + (url.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now()).then(function(ok){
    if(ok || n <= 1) return ok;
    return new Promise(function(res){ setTimeout(res, 5000); }).then(function(){ return awWaitImg(url, n - 1); });
  });
}

// ---------- Handlers ----------
function awSaveSet(){
  var d = awEdit;
  if(!d) return true;
  var c = awCfg(), en = crL('', 'en') === 'en', time = String(d.time || '').trim(), k = parseInt(d.k, 10), top = parseInt(d.top, 10);
  var lang = d.lang === 'en' ? 'en' : 'vi', open = typeof amSeasonIds === 'function' ? amSeasonIds() : [];
  var days = AW_DAYS.filter(function(x){ return d.days.indexOf(x) >= 0; });
  var sids = open.filter(function(id){ return d.sids.indexOf(id) >= 0; });
  var secs = AW_SECS.map(function(x){ return x.k; }).filter(function(x){ return d.secs.indexOf(x) >= 0; });
  var base = AW_BASE_OPT.filter(function(x){ return d.base.indexOf(x) >= 0; });
  var pOver = awTidy(d.pOver), pFun = awTidy(d.pFun);
  if(pOver.length > AW_P_MAX || pFun.length > AW_P_MAX){ alert(arL('Prompt tối đa ' + AW_P_MAX + ' ký tự.', 'Prompts: ' + AW_P_MAX + ' characters max.')); return false; }
  if(!days.length){ alert(arL('Chọn ít nhất 1 ngày post.', 'Pick at least one post day.')); return false; }
  if(!/^\d\d:\d\d$/.test(time)){ alert(arL('Giờ post không hợp lệ.', 'Invalid post time.')); return false; }
  if(!(k >= 1 && k <= AW_SECS.length) || String(k) !== String(d.k).trim()){ alert(arL('Số mục random: số nguyên 1-', 'Random sections: a whole number 1-') + AW_SECS.length + '.'); return false; }
  if(!(top >= 3 && top <= 12) || String(top) !== String(d.top).trim()){ alert(arL('Số đội trên BXH: số nguyên 3-12.', 'Standings rows: a whole number 3-12.')); return false; }
  var sn = function(ids){ return ids.length ? ids.map(function(id){ return (state.seasons[id] || {}).name || id; }).join(', ') : arL('tất cả giải đang mở', 'every open season'); };
  var sc = function(ks){ return ks.length ? ks.map(function(x){ return awSecTxt(x, en); }).join(', ') : arL('(không có)', '(none)'); };
  var oldSids = open.filter(function(id){ return c.sids.indexOf(id) >= 0; }), ch = [];
  if(days.join() !== AW_DAYS.filter(function(x){ return c.days.indexOf(x) >= 0; }).join()) ch.push(arL('Ngày post', 'Post days') + ': ' + awDaysTxt(c.days, en) + '  →  ' + awDaysTxt(days, en));
  if(time !== c.time) ch.push(arL('Giờ post', 'Post time') + ': ' + c.time + '  →  ' + time);
  if(lang !== c.lang) ch.push(arL('Ngôn ngữ', 'Language') + ': ' + apLangTxt(c.lang) + '  →  ' + apLangTxt(lang));
  if(k !== c.k) ch.push(arL('Số mục random', 'Random sections') + ': ' + c.k + '  →  ' + k);
  if(top !== c.top) ch.push(arL('Số đội trên BXH', 'Standings rows') + ': ' + c.top + '  →  ' + top);
  if(sids.join() !== oldSids.join()) ch.push(arL('Giải đấu', 'Seasons') + ': ' + sn(oldSids) + '  →  ' + sn(sids));
  if(secs.join() !== c.secs.join()) ch.push(arL('Hạng mục random', 'Random sections') + ': ' + sc(c.secs) + '  →  ' + sc(secs));
  var bt = function(ks){ return ks.length ? ks.map(function(x){ return awBaseTxt(x, en); }).join(', ') : arL('(ẩn hết)', '(all hidden)'); };
  var oldBase = AW_BASE_OPT.filter(function(x){ return c.base.indexOf(x) >= 0; });
  if(base.join() !== oldBase.join()) ch.push(arL('Mục mặc định', 'Default parts') + ': ' + bt(oldBase) + '  →  ' + bt(base));
  var short = function(t){ t = String(t || '').replace(/\s+/g, ' '); return t ? (t.length > 80 ? t.slice(0, 80) + '… (' + t.length + ')' : t) : arL('(mặc định)', '(default)'); };
  if(pOver !== c.pOver) ch.push(arL('Prompt Nhận định', 'Overview prompt') + ': ' + short(c.pOver) + '  →  ' + short(pOver));
  if(pFun !== c.pFun) ch.push(arL('Prompt Góc hài hước', 'Fun corner prompt') + ': ' + short(c.pFun) + '  →  ' + short(pFun));
  if(!ch.length){ awEdit = null; return true; }
  if(!confirm(arL('Lưu cài đặt PesNews Weekly?', 'Save the PesNews Weekly settings?') + '\n\n• ' + ch.join('\n• ') +
    (secs.length && secs.length < k ? '\n\n⚠️ ' + arL('Số mục tick (' + secs.length + ') ít hơn số mục random (' + k + ').', 'Fewer ticked sections (' + secs.length + ') than random sections (' + k + ').') : ''))) return false;
  var st = state.autoRemind || (state.autoRemind = {});
  st.weekly = Object.assign({}, st.weekly, { days: days, time: time, lang: lang, k: k, top: top, sids: sids, secs: secs, base: base, baseV: 2, pOver: pOver, pFun: pFun });
  saveAll();
  awEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function awToggle(){
  var c = awCfg(), on = !c.on, en = crL('', 'en') === 'en';
  if(on && !c.days.length){ alert(arL('Chọn ít nhất 1 ngày post trước (✏️).', 'Pick at least one post day first (✏️).')); return; }
  if(!confirm(on
    ? arL('BẬT tự động post PesNews Weekly?', 'Turn ON the automatic PesNews Weekly?') + '\n\n' + arL('Mỗi ', 'Every ') + awDaysTxt(c.days, en) + arL(' lúc ', ' at ') + c.time +
      arL(' (giờ VN), bot GitHub dựng số báo (hình lưu vào ', ' (Vietnam) the GitHub bot builds the edition (image stored in ') + AW_DIR + '/) ' +
      arL('và post lên Slack. Ngày đã có số báo (tay hoặc tự động) thì bỏ qua.', 'and posts it to Slack. Days with an edition (manual or auto) are skipped.') +
      (arCfg().hook ? '' : '\n\n⚠️ ' + arL('Chưa có Slack webhook (tab ⚙️ Setting) → bot chỉ post được nếu có GitHub secret SLACK_WEBHOOK.', 'No Slack webhook (⚙️ Setting tab) → the bot can only post with the SLACK_WEBHOOK GitHub secret.'))
    : arL('TẮT tự động post PesNews Weekly?', 'Turn OFF the automatic PesNews Weekly?'))) return;
  var st = state.autoRemind || (state.autoRemind = {});
  st.weekly = Object.assign({}, st.weekly, { on: on });
  saveAll();
  toast('🗞️ Weekly: ' + (on ? 'ON' : 'OFF'));
}
function awSaveLink(id){
  var v = awLinkEdit[id], l = ((state.autoRemind || {}).wkLog || {})[id];
  if(v == null || !l){ delete awLinkEdit[id]; return true; }
  v = String(v).trim();
  if(v && !/^https:\/\/[a-z0-9-]+\.slack\.com\/archives\/\S+$/i.test(v)){ alert(arL('Link phải có dạng https://<workspace>.slack.com/archives/…', 'The link must look like https://<workspace>.slack.com/archives/…')); return false; }
  if(v === (l.slack || '')){ delete awLinkEdit[id]; return true; }
  if(!confirm(arL('Lưu link Slack của số ', 'Save the Slack link of No. ') + l.no + '?\n\n' + (l.slack || '—') + '\n→ ' + (v || '—'))) return false;
  l.slack = v;
  saveAll();
  delete awLinkEdit[id];
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function awDel(id){
  var L = (state.autoRemind || {}).wkLog, l = L && L[id];
  if(!l) return;
  if(!confirm(arL('Xoá dòng số ', 'Delete the row of No. ') + l.no + ' (' + apDm(apVnDay(l.at)) + ')?\n\n' +
    arL('Tin trên Slack và hình trên GitHub giữ nguyên. Nếu là số của hôm nay, bot có thể post lại.', 'The Slack message and the image stay. If it is today\'s edition, the bot may post again.'))) return;
  delete L[id];
  saveAll();
  toast('🗑️ ' + arL('Đã xoá', 'Deleted'));
}
// Clicks of the 🗞️ Weekly tab. true = handled.
function awClick(e){
  var t = e.target, b = t.closest('[data-ap-edit],[data-ap-cancel],[data-ap-save]');
  var idEl = t.closest('[data-aw-id]'), id = idEl ? idEl.getAttribute('data-aw-id') : '';
  if(b){
    var act = b.hasAttribute('data-ap-edit') ? 'edit' : b.hasAttribute('data-ap-cancel') ? 'cancel' : 'save', what = b.getAttribute('data-ap-' + act);
    if(what === 'wk'){
      if(act === 'edit'){ var c = awCfg(); awEdit = { days: c.days.slice(), time: c.time, lang: c.lang, k: String(c.k), top: String(c.top), sids: c.sids.slice(), secs: c.secs.slice(), base: c.base.slice(), pOver: c.pOver, pFun: c.pFun }; }
      else if(act === 'cancel') awEdit = null;
      else if(!awSaveSet()) return true;
    } else if(what === 'wkl'){
      if(act === 'edit'){ var l = ((state.autoRemind || {}).wkLog || {})[id]; if(l) awLinkEdit[id] = l.slack || ''; }
      else if(act === 'cancel') delete awLinkEdit[id];
      else if(!awSaveLink(id)) return true;
    } else return false;
    arRender();
    return true;
  }
  if(t.closest('[data-aw-toggle]')){ awToggle(); arRender(); return true; }
  if(t.closest('[data-aw-review]')){ awReview(false); return true; }
  if(t.closest('[data-aw-post]')){ awReview(true); return true; }
  if(t.closest('[data-aw-del]')){ awDel(id); arRender(); return true; }
  if(t.closest('[data-aw-sdel]')){
    var ls = ((state.autoRemind || {}).wkLog || {})[id];
    if(ls && ls.slack) arDelUi(ls.slack, 'PesNews Weekly #' + ls.no + ' (' + apDm(apVnDay(ls.at)) + ')', function(){ ls.slack = ''; ls.sdel = Date.now(); saveAll(); });
    return true;
  }
  return false;
}
// Drafts while typing / ticking. true = handled.
function awInput(e){
  var t = e.target, f = t.getAttribute('data-aw-f'), list = function(k, v){
    if(!awEdit) return true;
    var a = awEdit[k], i = a.indexOf(v);
    if(t.checked && i < 0) a.push(v);
    if(!t.checked && i >= 0) a.splice(i, 1);
    return true;
  };
  if(f){
    if(awEdit) awEdit[f] = t.value;
    var cn = t.tagName === 'TEXTAREA' && t.parentNode && t.parentNode.querySelector('small');
    if(cn) cn.textContent = t.value.length + '/' + AW_P_MAX;
    return true;
  }
  if(t.hasAttribute('data-aw-day')) return list('days', +t.getAttribute('data-aw-day'));
  if(t.hasAttribute('data-aw-sid')) return list('sids', t.getAttribute('data-aw-sid'));
  if(t.hasAttribute('data-aw-sec')) return list('secs', t.getAttribute('data-aw-sec'));
  if(t.hasAttribute('data-aw-base')) return list('base', t.getAttribute('data-aw-base'));
  if(t.hasAttribute('data-aw-link')){ var id = t.getAttribute('data-aw-id'); if(awLinkEdit[id] != null) awLinkEdit[id] = t.value; return true; }
  return false;
}
function awReset(){ awEdit = null; awLinkEdit = {}; }
