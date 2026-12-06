// Marvell PES Club - features/auto-post.js (shared global scope, load order set in index.html; after auto-remind.js)
// Tabs 📮 Post Round and 📰 PesNews of the 🤖 Auto page (auto-remind.js = the page, tabs 🔔 Remind and ⚙️ Setting).
// 📮 Post Round — posts a round as a NEW Slack message with the webhook (no thread_ts → top level in the
//   webhook's channel): "[Season] Round" + @channel + match day / last day + fixtures, no scores (apMsg);
//   language = state.autoRemind.post.lang (PesNews: state.autoRemind.news.lang; unset → the 🔔 Remind language, apLang).
// - Per season: season.autoPost = {on, every (days ≥ 1), per (rounds per post 1-10, default 1), time 'HH:MM' Vietnam,
//   fmt 'text' (fixtures as text, default) | 'img' (the round image of 🖼️ Export, see apImgExport; no current image → text)}. Per round the post record is
//   season.remind[round].post = {at (ms), by ('auto' | user)}. The post day IS the round's match day
//   (season.remind[round].date, the same field as in 🔔 Remind). A webhook returns no message link: the round's thread
//   link (season.remind[round].thread) is pasted by hand in 🔔 Remind → reminders / PesNews reply in it.
// - Posted = a post record or a thread link. Plan (apPlan): rounds in play order; base = match day of the last
//   posted / started round; each later unposted round is planned on its match day when set by hand, else
//   base + every days; up to `per` rounds share a day (a posted round of today / a later day still has room);
//   never in the past (→ today); never on Saturday / Sunday (→ Monday); the next round counts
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
// PesNews season settings sid → {n, k}, PesNews window {from, to, lang}, Post Round language ('vi' | 'en' | null).
var apEdit = {}, apSetEdit = {}, apNewsEdit = {}, apWinEdit = null, apLangEdit = null;

function apCfg(s){
  var c = (s && s.autoPost) || {};
  return { on: c.on === true, every: Math.max(1, arNum(c.every, 7)), per: Math.min(10, Math.max(1, arNum(c.per, 1))),
    time: /^\d\d:\d\d$/.test(c.time || '') ? c.time : '09:00', fmt: c.fmt === 'img' ? 'img' : 'text' };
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
// Slack message language of a section: k = 'post' (state.autoRemind.post.lang) | 'news' (state.autoRemind.news.lang);
// not set → the 🔔 Remind language.
function apLang(k){
  var c = ((typeof state !== 'undefined' && state && state.autoRemind) || {})[k] || {};
  return c.lang === 'en' || c.lang === 'vi' ? c.lang : arCfg().lang;
}
// Runs fn with the PesNews in language en (career.js CR_EN); SN_TAGS were built in the page language → no labels when it differs.
function apNewsIn(en, fn){
  var e0 = CR_EN, t0 = SN_TAGS;
  CR_EN = en;
  if(en !== e0) SN_TAGS = {};
  try { return fn(); } finally { CR_EN = e0; SN_TAGS = t0; }
}
function apLangSel(attr, v, dis){
  return '<select ' + attr + ' data-no-search' + dis + '><option value="vi"' + (v !== 'en' ? ' selected' : '') + '>Tiếng Việt</option><option value="en"' +
    (v === 'en' ? ' selected' : '') + '>English</option></select>';
}
function apLangTxt(v){ return v === 'en' ? 'English' : 'Tiếng Việt'; }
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
  var c = apCfg(s), today = arToday(), base = '', cnt = 0;
  return arRounds(sid).map(function(x){
    x.post = apPostRec(x);
    x.posted = !!(x.post || x.ts);
    x.plan = '';
    x.planSet = false;
    if(x.posted || x.done > 0){
      if(x.date && x.date > base){ base = x.date; cnt = 1; } else if(x.date && x.date === base) cnt++;
      return x;
    }
    var p = x.date || (base && cnt < c.per && base >= today ? base : base ? arAddDays(base, c.every) : today);
    if(p < today) p = today;
    p = apWorkday(p);
    x.plan = p;
    x.planSet = !!x.date;
    if(p === base) cnt++; else { base = p; cnt = 1; }
    return x;
  });
}
// {round: planned day} of a season with auto post ON (hint in the 🔔 Remind tab).
function apPlanMap(sid){
  var m = {};
  if(apCfg(state.seasons[sid]).on) apPlan(sid).forEach(function(x){ if(x.plan) m[x.round] = x.plan; });
  return m;
}
// Rounds to auto-post now (season ON, planned today, past the time; up to `per` rounds share a day) or [].
function apDue(sid){
  var c = apCfg(state.seasons[sid]), today = arToday();
  if(!c.on || arHHMM() < c.time) return [];
  return apPlan(sid).filter(function(x){ return x.plan === today; });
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
// Rank of each team in the current standings {team idx: n} (league / chess-swiss / tournament groups);
// {} for knock-out formats or before the first result.
function apRanks(s){
  var rk = {}, mode = s.mode || 'league', put = function(rows){
    if(rows.some(function(r){ return r.P > 0; })) rows.forEach(function(r, i){ rk[r.idx] = i + 1; });
  };
  try {
    if(mode === 'league' && typeof computeStandingsFor === 'function') put(computeStandingsFor(s, 'overall'));
    else if(mode === 'chess-swiss' && s.chessSwiss && typeof chessSwissStats === 'function')
      put(chessSwissStats(s, (s.chessSwiss.rounds || []).length).filter(function(r){ return !r.isBye; })
        .sort(function(a, b){ return b.Pts - a.Pts || b.GD - a.GD || b.GF - a.GF || b.W - a.W; }));
    else if(mode === 'tournament' && s.groups && typeof calculateGroupStandings === 'function')
      Object.keys(s.groups).forEach(function(g){ put(calculateGroupStandings(s, g)); });
  } catch(e){ return {}; }
  return rk;
}
function apWd(d, en){
  return (en ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'])[apDow(d)] + ', ' + arFmtDate(d);
}
// Round post (match day `date`), fixtures only (never the scores), language apLang('post'), mrkdwn sections:
//   *[Season] Round*                         ← bold
//   @channel Submit kết quả: AP_WEB          ← <!channel> notifies every member of the webhook's channel
//   _📅 match day   ⏳ last day_              ← italic (last day = round max day, else match day + "Không thi đấu" days)
//   ```01   #3  Name   vs   Name  #1```       ← aligned code block (per group "Bảng A"; rank inside the group, none for KO)
// preview = the same lines without the markup (confirm dialog / dry-run log).
var AP_WEB = 'https://hoduytinh.github.io/marvell_pes/';
// Text padded to n characters (code points) on the right / left.
function apPad(v, n, side){
  var k = Math.max(0, n - Array.from(v).length), sp = new Array(k + 1).join(' ');
  return side === 'l' ? sp + v : v + sp;
}
function apMsg(x, date){
  var en = apLang('post') === 'en', t = x.s.teams || [], rk = apRanks(x.s), max = x.maxSet || arAutoMax(date);
  var title = '[' + (x.s.name || x.sid) + '] ' + x.round;
  var nm = function(i){ return String(t[i] == null ? '#' + (i + 1) : t[i]).trim().replace(/`/g, '\''); };
  var rs = function(i, m){ return rk[i] && !m.ko ? '#' + rk[i] : ''; };
  var ms = x.list || [], wN = 0, wR = 0;
  ms.forEach(function(m){
    [m.home, m.away].forEach(function(i){ wN = Math.max(wN, Array.from(nm(i)).length); wR = Math.max(wR, rs(i, m).length); });
  });
  var wI = String(ms.length).length < 2 ? 2 : String(ms.length).length, n = 0;
  var line = function(m){
    n++;
    var r = function(i, side){ return wR ? (side === 'l' ? apPad(rs(i, m), wR, 'l') + '  ' : '  ' + apPad(rs(i, m), wR)) : ''; };
    return (apPad(String(n), wI, 'l').replace(/ /g, '0') + '   ' + r(m.home, 'l') + apPad(nm(m.home), wN) + '   vs   ' +
      apPad(nm(m.away), wN) + r(m.away)).replace(/\s+$/, '');
  };
  var G = apGroups(ms), groups = G.groups, by = G.by;
  var when = '📅 ' + (en ? 'Match day: ' : 'Thi đấu: ') + apWd(date, en) + (max ? '      ⏳ ' + (en ? 'Last day: ' : 'Hạn chót: ') + apWd(max, en) : '');
  var web = en ? 'Submit results: ' : 'Submit kết quả: ';
  // items: one per line, a code block (≤ ~2600 chars) is ONE item so apBlocks never splits it.
  var items = ['*' + arSlackEsc(title) + '*', '<!channel> ' + arSlackEsc(web) + '<' + AP_WEB + '>', '_' + arSlackEsc(when) + '_'];
  var plain = [title, '@channel ' + web + AP_WEB, when];
  var head = items.slice(), headPlain = plain.slice();
  items.push(''); plain.push('');
  groups.forEach(function(g){
    var body = [], flush = function(){ if(body.length) items.push('```' + arSlackEsc(body.join('\n')) + '```'); body = []; };
    if(g){ var gh = (en ? 'Group ' : 'Bảng ') + g; items.push(arSlackEsc(gh)); plain.push(gh); }
    by[g].forEach(function(m){
      var l = line(m);
      if(body.join('\n').length + l.length > 2600) flush();
      body.push(l); plain.push(l);
    });
    flush();
  });
  var out = { text: '*' + arSlackEsc(title) + '*\n<!channel>', blocks: apBlocks(items), preview: plain.join('\n') };
  // "Hình ảnh" mode with a current round image: header lines + the image; alt = the text post (image not reachable).
  var img = apCfg(x.s).fmt === 'img' && apImgState(x) === 'ok' ? apImgRec(x).u : '';
  if(!img) return out;
  return { text: out.text, blocks: apBlocks(head).concat([{ type: 'image', image_url: img, alt_text: title }]),
    preview: headPlain.concat(['', '🖼️ ' + img]).join('\n'), img: img, alt: { text: out.text, blocks: out.blocks } };
}
// Matches of a round by group: "Bảng A · L1" stages of a tournament group round → 'A', else one group ''.
function apGroups(ms){
  var groups = [], by = {};
  ms.forEach(function(m){
    var g = /^Bảng (.+?) · /.exec(m.stage || ''), k = g ? g[1] : '';
    if(!by[k]){ by[k] = []; groups.push(k); }
    by[k].push(m);
  });
  return { groups: groups, by: by };
}

// ---------- 🖼️ Round images ("Hình ảnh" post type) ----------
// Admin "🖼️ Export hình" draws every round of the open seasons on a canvas (fixtures + logos only: no score, rank or
// date, so the image stays valid; 1200 px wide PNG) and commits them all in ONE commit (Git Data API, admin PAT):
//   Round_data/[system/]<season-name-slug>_<sid>/<NN>_<round-slug>.png   (NN = round order 01, 02, …)
// season.remind[round].img = {u: raw.githubusercontent URL ?v=<export time>, h: apImgHash, at (ms)}.
// The image is current while its hash (fixtures, team / season names, language) matches; otherwise ⚠️ and the
// round is posted as text until the next export (which only redraws missing / outdated rounds).
var AP_IMG_V = 1, AP_IMG_DIR = 'Round_data', AP_IMG_FONT = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
var apImgBusy = '', apImgCache = {};
function apImgHash(x){
  var t = x.s.teams || [], h = 2166136261;
  var src = [AP_IMG_V, apLang('post'), x.s.name || x.sid, x.round].concat((x.list || []).map(function(m){
    return m.stage + '>' + t[m.home] + '>' + t[m.away];
  })).join('|');
  for(var i = 0; i < src.length; i++){ h ^= src.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(36);
}
function apImgRec(x){ var r = ((x.s.remind || {})[x.round] || {}).img; return r && typeof r === 'object' && r.u ? r : null; }
// 'ok' (current image) | 'old' (round changed since the export) | '' (no image).
function apImgState(x){ var r = apImgRec(x); return !r ? '' : r.h === apImgHash(x) ? 'ok' : 'old'; }
function apSlug(v){
  return String(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '').toLowerCase().slice(0, 50) || 'x';
}
function apImgPath(x){
  var sys = typeof PES_SYSTEM_ID === 'string' && typeof DEFAULT_SYSTEM_ID === 'string' && PES_SYSTEM_ID !== DEFAULT_SYSTEM_ID ? apSlug(PES_SYSTEM_ID) + '/' : '';
  return AP_IMG_DIR + '/' + sys + apSlug(x.s.name || x.sid) + '_' + apSlug(x.sid) + '/' + (x.idx < 9 ? '0' : '') + (x.idx + 1) + '_' + apSlug(x.round) + '.png';
}
// Image (from a data: URL → the canvas is never tainted) or null (none / not loadable within 8 s).
function apImgLoad(src){
  if(!src) return Promise.resolve(null);
  var url;
  try { url = new URL(src, location.href).href; } catch(e){ return Promise.resolve(null); }
  if(!apImgCache[url]){
    var get = /^data:/i.test(url) ? Promise.resolve(url) : typeof fetchAsDataUrl === 'function' ? fetchAsDataUrl(url) : Promise.reject(new Error('no loader'));
    apImgCache[url] = Promise.race([get.then(function(d){
      return new Promise(function(res){ var im = new Image(); im.onload = function(){ res(im); }; im.onerror = function(){ res(null); }; im.src = d; });
    }, function(){ return null; }), new Promise(function(res){ setTimeout(function(){ res(null); }, 8000); })]);
  }
  return apImgCache[url];
}
// Canvas of a round (800 × n CSS px drawn at 1.5× → 1200 px wide).
function apImgDraw(x, logos, slogo){
  var en = apLang('post') === 'en', t = x.s.teams || [], ms = x.list || [], G = apGroups(ms);
  var W = 800, P = 28, HEAD = 78, RH = 54, GAP = 8, GH = 36, LS = 34, S = 1.5, cx = W / 2;
  var H = P + HEAD + 18 + G.groups.reduce(function(a, g){ return a + (g ? GH : 0) + G.by[g].length * (RH + GAP); }, 0) + 30 + 12;
  var cv = document.createElement('canvas'), c = cv.getContext('2d');
  cv.width = Math.round(W * S); cv.height = Math.round(H * S);
  c.scale(S, S);
  var bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#13265a'); bg.addColorStop(1, '#0b1533');
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.textBaseline = 'middle';
  var nm = function(i){ return String(t[i] == null ? '#' + (i + 1) : t[i]).trim(); };
  var font = function(w, px){ c.font = w + ' ' + px + 'px ' + AP_IMG_FONT; };
  var fit = function(s, max){
    if(c.measureText(s).width <= max) return s;
    var a = Array.from(s);
    while(a.length > 1 && c.measureText(a.join('') + '…').width > max) a.pop();
    return a.join('') + '…';
  };
  var rr = function(x0, y0, w, h, r){
    c.beginPath(); c.moveTo(x0 + r, y0); c.arcTo(x0 + w, y0, x0 + w, y0 + h, r); c.arcTo(x0 + w, y0 + h, x0, y0 + h, r);
    c.arcTo(x0, y0 + h, x0, y0, r); c.arcTo(x0, y0, x0 + w, y0, r); c.closePath();
  };
  var logo = function(im, x0, y0, sz, name){
    if(im && im.naturalWidth){
      var k = Math.min(sz / im.naturalWidth, sz / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      c.drawImage(im, x0 + (sz - w) / 2, y0 + (sz - h) / 2, w, h);
      return;
    }
    c.fillStyle = '#1e3a5f'; c.beginPath(); c.arc(x0 + sz / 2, y0 + sz / 2, sz / 2, 0, Math.PI * 2); c.fill();
    font('700', Math.round(sz * 0.45)); c.fillStyle = '#9fc3ee'; c.textAlign = 'center';
    c.fillText((Array.from(String(name || '?'))[0] || '?').toUpperCase(), x0 + sz / 2, y0 + sz / 2 + 1);
  };
  // Header: season logo, season name, round, match count.
  var tx = P;
  if(slogo){ logo(slogo, P, P + 6, 62); tx = P + 76; }
  font('600', 15); c.textAlign = 'right'; c.fillStyle = '#8fb0dd';
  var cnt = ms.length + (en ? (ms.length > 1 ? ' matches' : ' match') : ' trận');
  c.fillText(cnt, W - P, P + 22);
  var cw = c.measureText(cnt).width;
  font('700', 26); c.textAlign = 'left'; c.fillStyle = '#e7eeff';
  c.fillText(fit(String(x.s.name || x.sid), W - tx - P - cw - 16), tx, P + 22);
  font('700', 21); c.fillStyle = '#38bdf8';
  c.fillText(fit(String(x.round), W - tx - P), tx, P + 56);
  var y = P + HEAD, ln = c.createLinearGradient(P, 0, W - P, 0);
  ln.addColorStop(0, '#38bdf8'); ln.addColorStop(1, 'rgba(56,189,248,0)');
  c.fillStyle = ln; c.fillRect(P, y, W - 2 * P, 3);
  y += 18;
  var n = 0, hx = cx - 36 - LS, ax = cx + 36;
  G.groups.forEach(function(g){
    if(g){
      font('700', 18); c.textAlign = 'left'; c.fillStyle = '#38bdf8';
      c.fillText((en ? 'Group ' : 'Bảng ') + g, P + 4, y + GH / 2 - 3);
      y += GH;
    }
    G.by[g].forEach(function(m){
      var my = y + RH / 2, hn = nm(m.home), an = nm(m.away);
      n++;
      rr(P, y, W - 2 * P, RH, 12);
      c.fillStyle = n % 2 ? '#152a5e' : '#112250'; c.fill();
      c.strokeStyle = '#24467a'; c.lineWidth = 1; c.stroke();
      font('700', 15); c.textAlign = 'left'; c.fillStyle = '#7ba7d9';
      c.fillText((n < 10 ? '0' : '') + n, P + 16, my + 1);
      rr(cx - 24, my - 14, 48, 28, 14);
      c.fillStyle = 'rgba(56,189,248,0.16)'; c.fill();
      font('800', 14); c.textAlign = 'center'; c.fillStyle = '#38bdf8';
      c.fillText('VS', cx, my + 1);
      logo(logos[m.home], hx, my - LS / 2, LS, hn);
      logo(logos[m.away], ax, my - LS / 2, LS, an);
      font('700', 19); c.fillStyle = '#e7eeff';
      c.textAlign = 'right'; c.fillText(fit(hn, hx - 12 - (P + 52)), hx - 12, my + 1);
      c.textAlign = 'left'; c.fillText(fit(an, W - P - 16 - (ax + LS + 12)), ax + LS + 12, my + 1);
      y += RH + GAP;
    });
  });
  font('500', 13); c.textAlign = 'right'; c.fillStyle = '#7ba7d9';
  c.fillText((en ? 'Submit results: ' : 'Submit kết quả: ') + AP_WEB.replace(/^https?:\/\//, '').replace(/\/$/, ''), W - P, y + 12);
  return cv;
}
function apImgBuild(x){
  var L = x.s.teamLogos || {}, idx = {}, logos = {};
  (x.list || []).forEach(function(m){ idx[m.home] = 1; idx[m.away] = 1; });
  return Promise.all(Object.keys(idx).map(function(i){ return apImgLoad(L[i]).then(function(im){ logos[i] = im; }); }))
    .then(function(){ return apImgLoad(x.s.logo); })
    .then(function(slogo){ return apImgDraw(x, logos, slogo); });
}
// All rounds of the open seasons (idx = round order in the season → file name).
function apImgRounds(){
  var out = [];
  (typeof amSeasonIds === 'function' ? amSeasonIds() : []).forEach(function(sid){
    arRounds(sid).forEach(function(x, i){ if(x.list && x.list.length){ x.idx = i; out.push(x); } });
  });
  return out;
}
function apImgAdmin(){ return typeof isAdminUser === 'function' && isAdminUser(); }
function apImgProg(txt){
  apImgBusy = txt;
  var el = document.querySelector('[data-ap-imgprog]');
  if(el) el.textContent = txt;
}
// GitHub REST call (admin PAT) → JSON; error.status = HTTP status.
function apGh(path, pat, method, body){
  return fetch('https://api.github.com/repos/' + CLOUD_CONFIG.owner + '/' + CLOUD_CONFIG.repo + path, {
    method: method || 'GET', cache: 'no-store', body: body ? JSON.stringify(body) : undefined,
    headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + pat, 'Content-Type': 'application/json' }
  }).then(function(r){
    if(r.ok) return r.json();
    return r.text().then(function(tx){ var e = new Error('GitHub HTTP ' + r.status + ': ' + tx.slice(0, 160)); e.status = r.status; throw e; });
  });
}
// files [{path, b64}] → ONE commit on the branch (blobs one by one: prog(k); the branch moved meanwhile → retried).
function apGhCommit(files, msg, pat, prog){
  var br = CLOUD_CONFIG.branch, tree = [], k = 0;
  var attempt = function(n){
    return apGh('/git/ref/heads/' + br, pat).then(function(ref){
      var head = ref.object.sha;
      return apGh('/git/commits/' + head, pat)
        .then(function(cm){ return apGh('/git/trees', pat, 'POST', { base_tree: cm.tree.sha, tree: tree }); })
        .then(function(tr){ return apGh('/git/commits', pat, 'POST', { message: msg, tree: tr.sha, parents: [head] }); })
        .then(function(nc){ return apGh('/git/refs/heads/' + br, pat, 'PATCH', { sha: nc.sha }); });
    }).catch(function(e){ if(e && e.status === 422 && n < 4) return attempt(n + 1); throw e; });
  };
  return files.reduce(function(p, f){
    return p.then(function(){
      return apGh('/git/blobs', pat, 'POST', { content: f.b64, encoding: 'base64' }).then(function(b){
        tree.push({ path: f.path, mode: '100644', type: 'blob', sha: b.sha });
        prog(++k);
      });
    });
  }, Promise.resolve()).then(function(){ return attempt(1); });
}
// 🖼️ Export: missing / outdated round images of the open seasons (all of them again when every image is current).
function apImgExport(){
  if(apImgBusy) return;
  if(!apImgAdmin() || typeof CloudSync === 'undefined' || !CloudSync.canPush() || !CloudSync.pat){
    alert(arL('Chỉ admin có quyền ghi GitHub (PAT, Cloud Sync) mới export được hình.', 'Only an admin with GitHub write access (PAT, Cloud Sync) can export images.'));
    return;
  }
  var all = apImgRounds(), todo = all.filter(function(x){ return apImgState(x) !== 'ok'; });
  if(!all.length){ toast(arL('Không có vòng nào để export', 'No round to export')); return; }
  var list = function(a){
    var by = {}, order = [];
    a.forEach(function(x){ var k = x.s.name || x.sid; if(!by[k]){ by[k] = []; order.push(k); } by[k].push(x.round); });
    return order.map(function(k){ return '• ' + k + ': ' + by[k].join(', '); }).join('\n');
  };
  if(!todo.length){
    if(!confirm(arL('Cả ' + all.length + ' vòng đã có hình mới nhất. Tạo lại toàn bộ?', 'All ' + all.length + ' rounds already have a current image. Recreate them all?'))) return;
    todo = all;
  } else if(!confirm(arL('Export hình ' + todo.length + ' vòng lên GitHub (' + AP_IMG_DIR + '/, 1 commit)?', 'Export the image of ' + todo.length + ' round(s) to GitHub (' + AP_IMG_DIR + '/, 1 commit)?') +
    (all.length > todo.length ? '\n' + arL((all.length - todo.length) + ' vòng đã có hình mới nhất → bỏ qua.', (all.length - todo.length) + ' round(s) already current → skipped.') : '') +
    '\n\n' + list(todo))) return;
  var files = [], i = 0, ver = Date.now().toString(36), pat = CloudSync.pat;
  apImgBusy = '⏳';
  arRender();
  todo.reduce(function(p, x){
    return p.then(function(){
      apImgProg('🎨 ' + arL('Vẽ hình ', 'Drawing ') + (++i) + '/' + todo.length + '…');
      return apImgBuild(x).then(function(cv){
        files.push({ sid: x.sid, round: x.round, h: apImgHash(x), path: apImgPath(x), b64: cv.toDataURL('image/png').split(',')[1] });
      });
    });
  }, Promise.resolve()).then(function(){
    return apGhCommit(files, 'Round images: ' + files.length + ' round(s)', pat, function(k){ apImgProg('⬆️ Upload ' + k + '/' + files.length + '…'); });
  }).then(function(){
    var at = Date.now();
    files.forEach(function(f){
      var s = state.seasons[f.sid];
      if(!s) return;
      if(!s.remind || typeof s.remind !== 'object') s.remind = {};
      var r = s.remind[f.round] || (s.remind[f.round] = {});
      r.img = { u: ghRawFileUrl(f.path) + '?v=' + ver, h: f.h, at: at };
    });
    saveAll();
    toast('🖼️ ' + arL('Đã export hình ', 'Exported the images of ') + files.length + arL(' vòng', ' round(s)'));
  }).catch(function(e){
    console.error('Round images: export failed', e);
    alert(arL('Export hình lỗi: ', 'Image export failed: ') + (e && e.message || e));
  }).then(function(){ apImgBusy = ''; arRender(); });
}
// true when the image URL loads within 10 s (checked before a post by hand: Slack rejects a post with a broken image).
function apImgOk(url){
  return new Promise(function(res){
    var im = new Image(), tm = setTimeout(function(){ res(false); }, 10000);
    im.onload = function(){ clearTimeout(tm); res(true); };
    im.onerror = function(){ clearTimeout(tm); res(false); };
    im.src = url;
  });
}
// Preview dialog of a round image.
function apImgShow(x){
  var r = x && apImgRec(x);
  if(!r) return;
  var d = document.getElementById('apImgDlg');
  if(!d){
    d = document.createElement('dialog');
    d.id = 'apImgDlg';
    d.className = 'ap-img-dlg';
    d.addEventListener('click', function(e){ if(e.target === d || e.target.closest('[data-ap-imgclose]')) d.close(); });
    document.body.appendChild(d);
  }
  var old = apImgState(x) === 'old';
  d.innerHTML = '<div class="ap-img-head"><b>' + escapeHtml((x.s.name || x.sid) + ' · ' + x.round) + '</b>' +
    (old ? ' <span class="ar-lv ar-lv-high">⚠️ ' + arL('Hình cũ: vòng đã thay đổi → Export lại (đang post dạng Text)', 'Outdated: the round changed → export again (posted as text meanwhile)') + '</span>' : '') +
    '<span class="ap-img-acts"><a href="' + escapeHtml(r.u) + '" target="_blank" rel="noopener">↗ ' + arL('Mở link', 'Open link') + '</a>' +
    '<button type="button" class="ghost" data-ap-imgclose>✕</button></span></div>' +
    '<img src="' + escapeHtml(r.u) + '" alt="' + escapeHtml(x.round) + '">' +
    '<div class="muted ap-img-url">' + escapeHtml(r.u) + (r.at ? ' · ' + arL('export ', 'exported ') + apDm(apVnDay(r.at)) + ' ' + arHHMM(r.at) : '') + '</div>';
  if(typeof d.showModal === 'function'){ if(!d.open) d.showModal(); } else d.setAttribute('open', '');
}
function apImgCell(x, a){
  var st = apImgState(x);
  if(!st) return '<span class="ar-lv ar-lv-off"' + arTip('Chưa có link hình → admin bấm "🖼️ Export hình các vòng". Kiểu post Hình ảnh sẽ post vòng này dạng Text.',
    'No image link → an admin clicks "🖼️ Export round images". The Image post type posts this round as text.') + '>🚫 ' + arL('Không có link', 'No link') + '</span>';
  return '<button type="button" class="ghost" data-ap-img' + a + (st === 'ok' ? arTip('Xem trước hình', 'Preview the image')
    : arTip('Hình cũ: vòng đã thay đổi sau lần export → Export lại (tới lúc đó post dạng Text)', 'Outdated: the round changed after the export → export again (posted as text meanwhile)')) + '>' +
    (st === 'ok' ? '🖼️' : '⚠️ 🖼️') + '</button>';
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
  var today = arToday(), date = apWorkday(x.date && x.date <= today ? x.date : today), m = apMsg(x, date);
  if(!confirm(arL('Post vòng này lên Slack ngay (tin mới trong kênh của webhook, tag @channel)?', 'Post this round to Slack now (new message in the webhook\'s channel, tags @channel)?') + '\n\n' +
    m.preview + '\n\n→ ' +
    arL('Ngày thi đấu = ', 'Match day = ') + arFmtDate(date) + (apWeekend(today) ? arL(' (cuối tuần → thứ 2)', ' (weekend → Monday)') : '') + '. ' +
    arL('Sau đó: Slack → tin nhắn → ⋮ → Copy link → dán vào "Link thread Slack" của vòng (tab 🔔 Remind).',
      'Then: Slack → the message → ⋮ → Copy link → paste it as the round\'s "Slack thread link" (🔔 Remind tab).'))) return;
  // Image post: Slack rejects the whole message when it cannot fetch the image → checked first, else the text post.
  (m.alt ? apImgOk(m.img) : Promise.resolve(true)).then(function(ok){
    if(!ok) toast('⚠️ ' + arL('Không tải được hình → post dạng Text', 'Image not reachable → posted as text'));
    var mm = ok ? m : m.alt;
    return arPost(hook, mm.text, null, mm.blocks);
  }).then(function(){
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
  var batch = next ? rows.filter(function(x){ return x.plan === next.plan; }).map(function(x){ return x.round; }).join(', ') : '';
  var editing = !!se || rows.some(function(x){ return apEdit[sid + '|' + x.round] != null; });
  var open = editing || arIsOpen(fk), a = ' data-ap-sid="' + escapeHtml(sid) + '"';
  var sdis = se ? '' : ' disabled';
  return '<details class="ar-season" data-ar-fold="' + escapeHtml(fk) + '"' + (open ? ' open' : '') + '><summary class="ar-sname">🏆 ' + escapeHtml(s.name || sid) +
    ' <small class="muted">' + posted + '/' + rows.length + arL(' vòng đã post', ' round(s) posted') + '</small> ' +
    (c.on ? '<span class="ar-lv ar-lv-normal">🟢 Auto</span>' + (next ? ' <span class="ar-lv ar-lv-high">📮 ' + escapeHtml(batch) + ' · ' + apDm(next.plan) + ' ' + c.time + '</span>' : '')
      : '<span class="ar-lv ar-lv-off">🔴 Auto OFF</span>') + '</summary>' +
    '<div class="ar-grid ar-setbox' + (se ? ' ar-editing' : '') + '">' +
      apSwitch(c.on, 'data-ap-toggle' + a, arL('Tự động post: BẬT', 'Auto post: ON'), arL('Tự động post: TẮT', 'Auto post: OFF')) +
      '<label>' + arL('Mỗi vòng cách nhau', 'One round every') + ' <input type="number" min="1" max="365" class="ar-num" data-ap-f="every"' + a + sdis +
        ' data-ar-key="pe|' + escapeHtml(sid) + '" value="' + escapeHtml(se ? se.every : c.every + '') + '"> ' + arL('ngày', 'day(s)') + '</label>' +
      '<label>' + arL('Số vòng mỗi lần post', 'Rounds per post') + ' <input type="number" min="1" max="10" class="ar-num" data-ap-f="per"' + a + sdis +
        ' data-ar-key="pn|' + escapeHtml(sid) + '" value="' + escapeHtml(se ? se.per : c.per + '') + '"' +
        arTip('Số vòng được post cùng 1 lúc (cùng ngày, cùng giờ); lần post sau = ngày đó + số ngày cách nhau', 'Rounds posted together (same day and time); the next post = that day + the days between') + '></label>' +
      '<label>' + arL('Giờ post (giờ VN)', 'Post time (Vietnam)') + ' <input type="time" data-ap-f="time"' + a + sdis +
        ' data-ar-key="pt|' + escapeHtml(sid) + '" value="' + escapeHtml(se ? se.time : c.time) + '"></label>' +
      '<label' + arTip('Text: các cặp đấu dạng chữ. Hình ảnh: hình của vòng (cột "Hình", tạo bằng "🖼️ Export hình các vòng"); vòng chưa có hình / hình cũ → post dạng Text.',
        'Text: the fixtures as text. Image: the round image ("Image" column, made with "🖼️ Export round images"); a round without a current image → posted as text.') + '>' +
        arL('Kiểu post', 'Post type') + ' <select data-ap-f="fmt" data-no-search' + a + sdis + ' data-ar-key="pf|' + escapeHtml(sid) + '">' +
        [['text', '📝 Text'], ['img', arL('🖼️ Hình ảnh', '🖼️ Image')]].map(function(o){
          return '<option value="' + o[0] + '"' + ((se ? se.fmt : c.fmt) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') + '</select></label>' +
      '<span class="ar-setact">' + apBtns(!!se, a, 'set') + '</span></div>' +
    '<div class="ar-scroll"><table class="ar-table"><thead><tr><th>' + arL('Vòng', 'Round') + '</th><th>' + arL('Đã đá', 'Played') + '</th><th>' +
      arL('Ngày post = ngày thi đấu', 'Post day = match day') + '</th><th>' + arL('Trạng thái', 'Status') + '</th><th>Slack</th><th>' + arL('Hình', 'Image') + '</th><th></th></tr></thead><tbody>' +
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
        '<td>' + apImgCell(x, ra) + '</td>' +
        '<td class="ar-act">' + (ed != null ? apBtns(true, ra, 'rd')
          : apBtns(false, ra, 'rd') +
            '<button type="button" class="ghost" data-ap-post' + ra + (x.posted ? ' disabled' : '') + arTip('Post vòng này lên Slack ngay', 'Post this round to Slack now') + '>📮</button>' +
            '<button type="button" class="ghost" data-ap-del' + ra + (x.post ? '' : ' disabled') + arTip('Bỏ đánh dấu "đã post" (tin trên Slack phải xoá tay)', 'Remove the "posted" mark (delete the Slack message by hand)') + '>↩️</button>') + '</td></tr>';
    }).join('') + '</tbody></table></div></details>';
}

function apPostBody(){
  var seasons = (typeof amSeasonIds === 'function' ? amSeasonIds() : []).map(apPostSeasonHtml).join('');
  var le = apLangEdit;
  return '<div class="ar-grid ar-setbox' + (le ? ' ar-editing' : '') + '">' +
      '<label>' + arL('Ngôn ngữ tin post vòng', 'Round post language') + ' ' + apLangSel('data-apl-f data-ar-key="pl|lang"', le || apLang('post'), le ? '' : ' disabled') + '</label>' +
      '<span class="ar-setact">' + apBtns(!!le, '', 'plang') + '</span></div>' +
    (apImgAdmin() ? '<div class="ar-statusrow"><button type="button" class="primary" data-ap-imgexp' + (apImgBusy ? ' disabled' : '') +
      arTip('Vẽ hình các vòng chưa có hình / hình cũ của mọi giải đang mở, lưu lên GitHub (' + AP_IMG_DIR + '/) và tự điền link vào cột "Hình"',
        'Draw the missing / outdated round images of every open season, store them on GitHub (' + AP_IMG_DIR + '/) and fill in the "Image" column') + '>🖼️ ' +
      arL('Export hình các vòng', 'Export round images') + '</button> <span class="muted" data-ap-imgprog>' + escapeHtml(apImgBusy) + '</span></div>' : '') +
    (arCfg().hook ? '' : '<div class="ar-help">⚠️ ' + arL('Chưa có Slack webhook → cài ở tab ⚙️ Setting (bot GitHub có thể dùng secret SLACK_WEBHOOK).', 'No Slack webhook → set it in the ⚙️ Setting tab (the GitHub bot may use the SLACK_WEBHOOK secret).') + '</div>') +
    '<div class="ar-help muted">' + arL(
      'Mỗi giải bật "Tự động post" sẽ được bot GitHub Actions (kiểm tra mỗi giờ) post từng vòng thành tin MỚI trong kênh của webhook: "[Tên giải] Vòng" in đậm + @channel (tag cả kênh) + ngày thi đấu / hạn chót (ngày thi đấu + số ngày "Không thi đấu" bên 🔔 Remind) + các cặp đấu (chỉ lịch, không kèm tỉ số) dạng Text hoặc Hình ảnh ("Kiểu post" của giải; Hình ảnh = hình của vòng ở cột "Hình", admin tạo bằng "🖼️ Export hình các vòng" → lưu ở GitHub Round_data/[giải]/[vòng].png; vòng chưa có hình hoặc hình cũ vì vòng đã đổi → post Text) + link web gửi kết quả, rồi ghi lại ngày post. Webhook không trả về link tin nhắn: tự copy link tin (Slack → ⋮ → Copy link) dán vào "Link thread Slack" của vòng ở tab 🔔 Remind → nhắc nhở và PesNews trả lời vào thread đó. Ngày post = ngày thi đấu: mỗi lần post "Số vòng mỗi lần post" vòng cùng lúc, lần sau = ngày của vòng đã post/đã đá gần nhất + số ngày cài đặt (cộng dồn), không bao giờ là ngày quá khứ, rơi vào Thứ 7 / Chủ nhật thì dời sang thứ 2; sửa tay ngày từng vòng được (sửa ở đây hay bên 🔔 Remind là một). 📮 = post tay ngay từ trình duyệt này, ↩️ = bỏ đánh dấu "đã post" (tin trên Slack phải xoá tay).',
      'Each season with "Auto post" ON gets its rounds posted by the GitHub Actions bot (checks every hour) as a NEW message in the webhook\'s channel: "[Season] Round" in bold + @channel (tags the whole channel) + match day / last day (match day + the "Not played" days of 🔔 Remind) + the fixtures (schedule only, no scores) as Text or Image (the season\'s "Post type"; Image = the round image of the "Image" column, made by an admin with "🖼️ Export round images" → stored on GitHub in Round_data/[season]/[round].png; a round without an image or with an outdated one because the round changed → Text) + the web link to submit results, and the post day is recorded. A webhook returns no message link: copy the message link yourself (Slack → ⋮ → Copy link) into the round\'s "Slack thread link" in the 🔔 Remind tab → reminders and PesNews reply in that thread. Post day = match day: each post sends "Rounds per post" rounds together, the next post = day of the last posted / started round + the set days (cumulative), never in the past, Saturday / Sunday → Monday; each round\'s day can be set by hand (same field as in 🔔 Remind). 📮 = post now from this browser, ↩️ = remove the "posted" mark (delete the Slack message by hand).') + '</div>' +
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
      '<label>' + arL('Ngôn ngữ tin PesNews', 'PesNews language') + ' ' + apLangSel('data-apw-f="lang" data-ar-key="nw|lang"', w ? w.lang : apLang('news'), wdis) + '</label>' +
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
  var c = apCfg(s), every = parseInt(d.every, 10), per = parseInt(d.per, 10), time = String(d.time || '').trim();
  if(!(every >= 1 && every <= 365) || String(every) !== String(d.every).trim()){ alert(arL('Số ngày phải là số nguyên từ 1 đến 365.', 'Days must be a whole number 1-365.')); return false; }
  if(!(per >= 1 && per <= 10) || String(per) !== String(d.per).trim()){ alert(arL('Số vòng mỗi lần post phải là số nguyên từ 1 đến 10.', 'Rounds per post must be a whole number 1-10.')); return false; }
  if(!/^\d\d:\d\d$/.test(time)){ alert(arL('Giờ post không hợp lệ.', 'Invalid post time.')); return false; }
  var fmt = d.fmt === 'img' ? 'img' : 'text', ft = function(v){ return v === 'img' ? arL('Hình ảnh', 'Image') : 'Text'; };
  if(every === c.every && per === c.per && time === c.time && fmt === c.fmt){ delete apSetEdit[sid]; return true; }
  var noImg = fmt === 'img' ? apPlan(sid).filter(function(x){ return !x.posted && apImgState(x) !== 'ok'; }).length : 0;
  if(!confirm(arL('Lưu cài đặt post vòng của ', 'Save the round post settings of ') + (s.name || sid) + '?\n\n' +
    (every !== c.every ? '• ' + arL('Mỗi vòng cách nhau', 'One round every') + ': ' + c.every + '  →  ' + every + arL(' ngày', ' day(s)') + '\n' : '') +
    (per !== c.per ? '• ' + arL('Số vòng mỗi lần post', 'Rounds per post') + ': ' + c.per + '  →  ' + per + '\n' : '') +
    (time !== c.time ? '• ' + arL('Giờ post', 'Post time') + ': ' + c.time + '  →  ' + time + '\n' : '') +
    (fmt !== c.fmt ? '• ' + arL('Kiểu post', 'Post type') + ': ' + ft(c.fmt) + '  →  ' + ft(fmt) + '\n' : '') +
    (noImg ? '\n⚠️ ' + arL(noImg + ' vòng chưa post chưa có hình mới nhất → sẽ post dạng Text cho tới khi admin "🖼️ Export hình các vòng".',
      noImg + ' unposted round(s) without a current image → posted as text until an admin runs "🖼️ Export round images".') + '\n' : '') +
    '\n' + arL('Lịch post các vòng chưa post (không có ngày tay) sẽ được tính lại.', 'The days of unposted rounds (without a manual day) are recomputed.'))) return false;
  apSetSeason(s, 'autoPost', { every: every, per: per, time: time, fmt: fmt });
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
  var w = apNewsWin(), f = String(d.from || '').trim(), t = String(d.to || '').trim(), lg = d.lang === 'en' ? 'en' : 'vi', lg0 = apLang('news');
  if(!/^\d\d:\d\d$/.test(f) || !/^\d\d:\d\d$/.test(t) || f >= t){ alert(arL('Khung giờ không hợp lệ (từ < đến).', 'Invalid window (from < to).')); return false; }
  if(f === w.from && t === w.to && lg === lg0){ apWinEdit = null; return true; }
  if(!confirm(arL('Lưu cài đặt PesNews?', 'Save the PesNews settings?') + '\n\n' +
    (f !== w.from || t !== w.to ? '• ' + arL('Khung giờ', 'Window') + ': ' + w.from + '-' + w.to + '  →  ' + f + '-' + t + '\n' : '') +
    (lg !== lg0 ? '• ' + arL('Ngôn ngữ', 'Language') + ': ' + apLangTxt(lg0) + '  →  ' + apLangTxt(lg) + '\n' : ''))) return false;
  var c = state.autoRemind || (state.autoRemind = {});
  c.news = Object.assign({}, c.news, { from: f, to: t, lang: lg });
  saveAll();
  apWinEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}
function apSaveLang(){
  var lg = apLangEdit === 'en' ? 'en' : 'vi', lg0 = apLang('post');
  if(lg === lg0){ apLangEdit = null; return true; }
  if(!confirm(arL('Đổi ngôn ngữ tin post vòng', 'Change the round post language') + ': ' + apLangTxt(lg0) + '  →  ' + apLangTxt(lg) + '?')) return false;
  var c = state.autoRemind || (state.autoRemind = {});
  c.post = Object.assign({}, c.post, { lang: lg });
  saveAll();
  apLangEdit = null;
  toast('💾 ' + arL('Đã lưu', 'Saved'));
  return true;
}

function apSendNews(sid){
  var s = state.seasons[sid], c = apNewsCfg(s), hook = arDec(arCfg().hook), th = apNewsThreads(sid);
  if(!s || !th.length || apWeekend(arToday())) return;
  if(!hook){ alert(arL('Chưa có Slack webhook (tab ⚙️ Setting).', 'No Slack webhook (⚙️ Setting tab).')); return; }
  var items = apNewsIn(apLang('news') === 'en', function(){ return apNewsItems(s, c.n, apNewsLog(sid).h); });
  if(!items.length){ alert(arL('Giải này chưa có tin PesNews nào.', 'This season has no PesNews yet.')); return; }
  var x = th[Math.floor(Math.random() * th.length)], m = apNewsIn(apLang('news') === 'en', function(){ return apNewsMsg(s, items); });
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
      if(act === 'edit'){ var c = apCfg(state.seasons[sid]); apSetEdit[sid] = { every: c.every + '', per: c.per + '', time: c.time, fmt: c.fmt }; }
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
      if(act === 'edit'){ var w = apNewsWin(); apWinEdit = { from: w.from, to: w.to, lang: apLang('news') }; }
      else if(act === 'cancel') apWinEdit = null;
      else if(!apSaveWin()) return true;
    } else if(what === 'plang'){
      if(act === 'edit') apLangEdit = apLang('post');
      else if(act === 'cancel') apLangEdit = null;
      else if(!apSaveLang()) return true;
    }
    arRender();
    return true;
  }
  if(t.closest('[data-ap-toggle]')){ apPostToggle(sid); arRender(); return true; }
  if(t.closest('[data-apn-toggle]')){ apNewsToggle(sid); arRender(); return true; }
  if(t.closest('[data-apn-send]')){ apSendNews(sid); return true; }
  if(t.closest('[data-ap-imgexp]')){ apImgExport(); return true; }
  if(t.closest('[data-ap-img]')){ apImgShow(apFind(sid, rd)); return true; }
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
  if(t.hasAttribute('data-apl-f')){ if(apLangEdit) apLangEdit = t.value; return true; }
  if(t.hasAttribute('data-ap-rdate')){
    var k = sid + '|' + t.getAttribute('data-ap-round');
    if(apEdit[k] != null) apEdit[k] = t.value;
    return true;
  }
  return false;
}
function apReset(){ apEdit = {}; apSetEdit = {}; apNewsEdit = {}; apWinEdit = null; apLangEdit = null; }
