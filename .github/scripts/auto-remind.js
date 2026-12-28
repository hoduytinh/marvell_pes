// 🤖 Auto bot (run by .github/workflows/auto-remind.yml twice an hour, Node 22, no dependencies).
// Runs the app's own code (assets/js/features/auto-remind.js, auto-post.js + helpers, loaded in a Node vm with
// DOM stubs) so the bot and the 🤖 Auto dialog always agree. Per system, every run:
//   1. 📮 Post Round (seasons with auto post ON): the rounds planned for today (apDue, up to `per`) are posted after the season's time
//      as a NEW message in the webhook's channel; the post (at, by) + match day are recorded. The thread link is
//      pasted by hand in the app (a webhook returns no message link).
//   2. 🔔 Remind (daily reminders ON):
//      a. "Không thi đấu": unplayed league / group / chess-swiss matches past the round's max day get a -1 : -1
//         submission awaiting approval (Firebase, like the app's arForfeit).
//      b. After the set time (Vietnam), once a day: posts the Slack reminders — Normal / High once per round's
//         match day, Urgent every day. Rounds without a thread link are not posted but count as reminded.
//         The day is claimed in Firebase remind/<sys>/<day> (shared with the browser fallback); without that
//         Firebase rule the lock is state.autoRemind.last in the data file.
//   3. 📰 PesNews (seasons with auto news ON): each post time due now (apNewsDue) → n random headlines into the thread
//      of a random round in progress; no such thread → not posted but counted. Progress in state.autoRemind.newsLog.
//      + state.autoRemind.wkNews ON: the same into the thread of the latest Weekly (or the admin's link), newsLog.s['~wk'].
//   4. 🗞️ PesNews Weekly (state.autoRemind.weekly ON): on the ticked days after the set time, once a day (awDue) →
//      the front page is drawn by the app's own code in headless Chrome (CHROME_PATH or google-chrome), the JPEG is
//      committed to PesNews_Weekly/ and posted to Slack (image block; text if the image fails). Record in autoRemind.wkLog.
// Webhook: the one saved in the app; if none, the SLACK_WEBHOOK secret (lets you keep it out of the public data file).
// 🤖 AI writer (⚙️ Setting → Weekly / PesNews = AI): GEMINI_API_KEY secret; the key never enters the data file or the
// Chrome page (the page calls a local /__ai route that adds it). No key / AI error → Local text.
// Env: GITHUB_TOKEN (contents: write), GITHUB_REPOSITORY (owner/repo), BRANCH (default main), DRY_RUN=1, SLACK_WEBHOOK, CHROME_PATH, GEMINI_API_KEY.
'use strict';

const REPO = process.env.GITHUB_REPOSITORY;
const BRANCH = process.env.BRANCH || 'main';
const TOKEN = process.env.GITHUB_TOKEN;
const DRY = process.env.DRY_RUN === '1';
const SLACK = String(process.env.SLACK_WEBHOOK || '').trim();
const AI_KEY = String(process.env.GEMINI_API_KEY || '').trim();
const API = 'https://api.github.com/repos/' + REPO;
const HOOK_RE = /^https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9_\/-]+$/;
const APP_FILES = ['core/util.js', 'features/team-matches.js', 'features/career.js', 'features/admin-fixtures.js',
  'features/result-submit.js', 'features/season-meta.js', 'features/pes-ranking.js', 'features/auto-remind.js', 'features/auto-post.js', 'features/auto-weekly.js', 'features/auto-ai.js',
  'features/news-bank.js', 'features/news-gossip.js']
  .concat(['bank-1', 'bank-2', 'bank-3', 'bank-4', 'bank-5', 'bank-6', 'bank-7', 'gossip-1', 'gossip-2'].map(f => 'features/news-en/' + f + '.js'))
  .concat(['features/season-news.js', 'modes/cup.js', 'modes/double-elim.js', 'modes/swiss.js', 'modes/chess-swiss.js',
    'modes/tournament.js', 'modes/league.js', 'modes/legend.js']);

const dataPath = id => id === 'pes' ? 'data.json' : 'data/' + id + '.json';

function gh(path, accept, opts){
  opts = opts || {};
  return fetch(API + path, Object.assign({}, opts, {
    headers: Object.assign({ Accept: accept, Authorization: 'Bearer ' + TOKEN, 'X-GitHub-Api-Version': '2022-11-28' }, opts.headers || {})
  }));
}
async function getFile(path){
  const r = await gh('/contents/' + path + '?ref=' + encodeURIComponent(BRANCH), 'application/vnd.github.object');
  if(r.status === 404) return null;
  if(!r.ok) throw new Error('GET ' + path + ': HTTP ' + r.status);
  const meta = await r.json();
  const b = await gh('/git/blobs/' + meta.sha, 'application/vnd.github.raw');
  if(!b.ok) throw new Error('GET blob ' + path + ': HTTP ' + b.status);
  return { sha: meta.sha, text: await b.text() };
}
// false = someone pushed in between (retry with the new file).
async function putFile(path, text, sha, message){
  const r = await gh('/contents/' + path, 'application/vnd.github+json', {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: message, content: Buffer.from(text, 'utf8').toString('base64'), sha: sha, branch: BRANCH })
  });
  if(r.status === 409 || r.status === 422) return false;
  if(!r.ok) throw new Error('PUT ' + path + ': HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return true;
}

// Slack incoming webhook (server side: JSON body, the reply is readable → errors are reported).
async function slackPost(hook, text, ts, blocks){
  if(!HOOK_RE.test(hook)) throw new Error('invalid webhook');
  const p = { text: text };
  if(blocks) p.blocks = blocks;
  if(ts) p.thread_ts = ts;
  const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) });
  if(!r.ok) throw new Error('Slack HTTP ' + r.status + ' ' + (await r.text()).slice(0, 100));
}

// App globals the bot does not load (auth, render, UI) — loaded AFTER the app files so they win.
const BOT_SHIMS = [
  "var PES_SYSTEM_ID = 'pes', state = null;",
  "function pesIsSpecialSeason(s){ return !!s && (s.mode === 'legend' || s.mode === 'ranking'); }",
  "function seasonLocked(s){ return !!(s && s.locked); }",
  "function authSession(){ return { u: '🤖 GitHub Actions' }; }",
  "function hasPerm(){ return false; }",
  "function hasAnyPerm(){ return true; }", // rsActive → the bot reads the submissions
  "function canApproveResults(){ return false; }",
  "function canWriteCloud(){ return false; }",
  "function userPerms(){ return []; }",
  "function isPlayer(){ return false; }",
  "function saveAll(){}", "function toast(){}", "function refreshSeasonUI(){}",
  "function arRender(){}", "function arSyncBtn(){}", "function rsRefreshUi(){}", "function rsSchedule(){}",
  "function rsAutoRun(){ return false; }"
].join('\n');

function loadApp(){
  const fs = require('fs'), path = require('path'), vm = require('vm');
  const root = path.resolve(__dirname, '..', '..', 'assets', 'js');
  const noop = function(){};
  const storage = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } }; };
  const sb = {
    console: { log: noop, info: noop, debug: noop, warn: (...a) => console.warn(...a), error: (...a) => console.error(...a) },
    // readyState 'loading' → load-time UI wiring only registers listeners (never called).
    document: { readyState: 'loading', hidden: true, body: null, addEventListener: noop, removeEventListener: noop,
      getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
      createElement: () => ({ style: {}, getContext: () => null }) },
    localStorage: storage(), sessionStorage: storage(),
    navigator: { userAgent: 'node' }, location: { search: '', href: '', hash: '' },
    MutationObserver: function(){ return { observe: noop, disconnect: noop }; },
    setTimeout: noop, setInterval: noop, clearTimeout: noop, clearInterval: noop, // no timers at load time
    // Browser-only fetch options dropped.
    fetch: (u, o) => { o = Object.assign({}, o); delete o.cache; delete o.mode; return fetch(u, o); },
    atob: atob, btoa: btoa, URLSearchParams: URLSearchParams
  };
  sb.localStorage.setItem('pesLang', 'vi'); // app language (career.js CR_EN) = Vietnamese; PesNews switches per system
  vm.createContext(sb);
  sb.window = sb; sb.self = sb;
  APP_FILES.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sb, { filename: f }));
  vm.runInContext(BOT_SHIMS, sb, { filename: 'bot-shims.js' });
  sb.setTimeout = setTimeout; sb.clearTimeout = clearTimeout;
  sb.arPost = slackPost;
  sb.AI_KEY = AI_KEY;
  return sb;
}

// Data file changes as ops {p: path, v: value | del: true}: applied to the parsed file right away (later steps see
// them) and replayed on a fresh copy of the file when saving (ops on a deleted season are skipped).
function applyOps(st, ops){
  ops.forEach(op => {
    if(op.p[0] === 'seasons' && !(st.seasons && st.seasons[op.p[1]])) return;
    let o = st;
    for(let i = 0; i < op.p.length - 1; i++){
      const k = op.p[i];
      if(!o[k] || typeof o[k] !== 'object') o[k] = {};
      o = o[k];
    }
    const last = op.p[op.p.length - 1];
    if(op.del) delete o[last]; else o[last] = JSON.parse(JSON.stringify(op.v));
  });
}
function addOps(st, out, ops){ applyOps(st, ops); out.ops.push(...ops); }

// 📮 Posts round `rd` of season `sid` (new top-level message, webhook) → ops (post record + match day). Throws on failure.
async function postRound(ctx, sid, rd, by, o){
  const x = ctx.apFind(sid, rd);
  if(!x) throw new Error('round not found');
  if(x.posted) throw new Error('already posted');
  const today = ctx.arToday(), date = x.plan === today ? today : ctx.apWorkday(x.date && x.date <= today ? x.date : today);
  const label = (x.s.name || sid) + ' · ' + rd;
  let m = ctx.apMsg(x, date), imgOps = [];
  // "Hình ảnh" mode without a current image (never exported / teams changed): drawn + committed first.
  if(ctx.apCfg(x.s).fmt === 'img' && !m.alt && x.list && x.list.length){
    try { imgOps = await roundImage(ctx, x, label, o); } catch(e){ o.log('⚠️ ' + label + ': image not drawn (' + e.message + ') → text'); }
    if(imgOps.length){ applyOps(ctx.state, imgOps); m = ctx.apMsg(x, date); }
  }
  if(o.dry){ o.log('(dry) 📮 ' + label + '\n' + m.preview); return []; }
  const hook = ctx.arDec(ctx.arCfg().hook);
  if(!hook) throw new Error('no Slack webhook');
  // Image post (m.alt = the same post as text): Slack rejects it when the image cannot be fetched → text.
  await slackPost(hook, m.text, null, m.blocks).catch(e => {
    if(!m.alt) throw e;
    o.log('⚠️ ' + label + ': image post failed (' + e.message + ') → text');
    return slackPost(hook, m.alt.text, null, m.alt.blocks);
  });
  const base = ['seasons', sid, 'remind', rd], ops = imgOps.concat([{ p: base.concat('post'), v: { at: Date.now(), by: by } }]);
  if(date !== x.date) ops.push({ p: base.concat('date'), v: date });
  o.log('📮 posted ' + label + (m.alt ? ' (image)' : '') + ' (match day ' + date + ')');
  return ops;
}

// 🖼️ Draws round x in headless Chrome (apImgBotDraw, same file as the admin "Export hình") → commits the PNG (overwrites
// an outdated one) → ops [season.remind[round].img]; [] in a dry run. Throws on failure (the round is then posted as text).
async function roundImage(ctx, x, label, o){
  const I = await chromeRun(ctx.state, 'apImgBotDraw', [ctx.PES_SYSTEM_ID, x.sid, x.round], 120000);
  if(!I || !I.b64) throw new Error('round not drawn');
  o.log((o.dry ? '(dry) ' : '') + '🖼️ ' + label + ': ' + I.path + ', ' + Math.round(I.b64.length * 0.75 / 1024) + ' KB');
  if(o.dry) return [];
  const p = '/contents/' + I.path.split('/').map(encodeURIComponent).join('/');
  const cur = await gh(p + '?ref=' + encodeURIComponent(BRANCH), 'application/vnd.github.object');
  if(!cur.ok && cur.status !== 404) throw new Error('GET image: HTTP ' + cur.status);
  const sha = cur.ok ? (await cur.json()).sha : undefined;
  const r = await gh(p, 'application/vnd.github+json', {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: '🖼️ Round image: ' + label, content: I.b64, sha: sha, branch: BRANCH })
  });
  if(!r.ok) throw new Error('image commit: HTTP ' + r.status + ' ' + (await r.text()).slice(0, 160));
  const url = 'https://raw.githubusercontent.com/' + REPO + '/' + BRANCH + '/' + I.path + '?v=' + Date.now().toString(36);
  let ok = false;
  for(let i = 0; i < 8 && !ok; i++){
    if(i) await new Promise(res => setTimeout(res, 5000));
    ok = await fetch(url, { method: 'HEAD' }).then(z => z.ok, () => false);
  }
  if(!ok) o.log('⚠️ ' + label + ': image not reachable yet (Slack may reject it → text)');
  return [{ p: ['seasons', x.sid, 'remind', x.round, 'img'], v: { u: url, h: I.h, at: Date.now(), t: I.t } }];
}

// 1. 📮 Auto round posts.
async function autoPosts(ctx, st, out, o){
  for(const sid of ctx.amSeasonIds()){
    for(const x of ctx.apDue(sid)){
      try {
        addOps(st, out, await postRound(ctx, sid, x.round, 'auto', o));
        out.posts++;
      } catch(e){ out.failed.push('post ' + sid + ' · ' + x.round + ': ' + e.message); o.log('📮 FAILED ' + x.round + ': ' + e.message); }
    }
  }
}

// 2. 🔔 Forfeits + daily reminders.
async function remind(ctx, sys, st, out, o){
  const log = o.log, cfg = ctx.arCfg();
  if(!ctx.arAnyRemOn()){ log('daily reminders OFF (every season)'); return; }
  if(o.dry) ctx.rsSend = (sid, key) => { log('  (dry) Không thi đấu -1 : -1 → ' + ((st.seasons[sid] || {}).name || sid) + ' · ' + key); return Promise.resolve(); };

  // a. "Không thi đấu" past the max day.
  await ctx.rsFetch();
  if(ctx.RS_STATE !== 'ok') log('submissions not readable (' + (ctx.RS_STATE || '?') + ') → no Không thi đấu');
  else {
    const n = ctx.arForfeit();
    if(n > 0){
      log('Không thi đấu: ' + n + ' submission(s)');
      await ctx.arFfP;
      const err = ctx.arFfErr || [];
      out.forfeits = n - err.length;
      err.forEach(e => { out.failed.push('forfeit ' + e); log('🚫 FAILED ' + e); });
    }
  }

  // b. Daily Slack reminders.
  const today = ctx.arToday(), now = ctx.arHHMM();
  if(now < cfg.time){ log('reminders: before ' + cfg.time + ' (now ' + now + ' VN)'); return; }
  if(!ctx.arJobs(true).length){ log('reminders: no round to remind'); return; } // superset (history not loaded yet)
  const hist = await ctx.arLoadHist();
  const jobs = ctx.arJobs(true);
  out.jobs = jobs.length;
  const list = jobs.map(x => '  • ' + (x.s.name || x.sid) + ' · ' + x.round + ' → ' + x.level + ' (' + x.pending.length + ')' + (x.ts ? '' : ' [no thread link]')).join('\n');
  if(!jobs.length){ log('reminders: nothing due (Normal / High already reminded)'); return; }
  if(o.dry){
    log('reminders (dry run, not posted):\n' + list);
    jobs.forEach(x => log('----\n' + ctx.arMessage(x, x.level)));
    return;
  }
  const claim = await ctx.arClaim(today, jobs);
  let inState = false;
  if(claim === 'taken'){ log('reminders: already posted today (' + JSON.stringify((ctx.arDayInfo.data || {}).by || '?') + ')'); return; }
  if(claim === 'denied'){
    if(cfg.last === today){ log('reminders: already posted today (state.autoRemind.last)'); return; }
    inState = true;
    log('Firebase "remind" rule missing → lock = state.autoRemind.last');
  }
  const res = await ctx.arSend(jobs);
  ctx.arMarkSent(jobs, today, inState);
  out.sent = res.ok; out.failed.push(...res.fail);
  log('reminders: posted ' + res.ok + '/' + jobs.length + (res.skip ? ', ' + res.skip + ' without thread link (counted, not posted)' : '') + '\n' + list +
    (res.fail.length ? '\n  FAILED: ' + res.fail.join('; ') : ''));
  if(inState){
    const ops = [{ p: ['autoRemind', 'last'], v: today }];
    jobs.forEach(x => {
      const sent = ((x.s.remind || {})[x.round] || {}).sent;
      if(sent) ops.push({ p: ['seasons', x.sid, 'remind', x.round, 'sent'], v: sent });
    });
    addOps(st, out, ops);
  }
  if(hist !== 'ok' && hist !== 'denied') log('history: ' + hist);
}

// 3. 📰 PesNews posts due now (language of the Slack messages = the PesNews setting, apLang('news')).
async function autoNews(ctx, st, out, o){
  const today = ctx.arToday(), en = ctx.apLang('news') === 'en', tags = ctx.SN_TAGS;
  const old = st.autoRemind && st.autoRemind.newsLog, nlog = old && old.day === today ? JSON.parse(JSON.stringify(old)) : { day: today, s: {} };
  let changed = false;
  ctx.CR_EN = en;
  if(en) ctx.SN_TAGS = {}; // labels were built in Vietnamese at load time
  try {
    for(const sid of ctx.amSeasonIds().concat(ctx.AP_WK)){
      // AP_WK = 🗞️ PesNews into the thread of the latest Weekly (or the admin's link); news from a random Weekly season.
      const due = ctx.apNewsDue(sid), wk = sid === ctx.AP_WK, s = wk ? null : st.seasons[sid];
      if(!due) continue;
      const tg = wk ? ctx.apWkTarget() : null;
      const th = wk ? (tg ? [tg] : []) : ctx.apNewsThreads(sid), name = wk ? '🗞️ Weekly' : s.name || sid, L = { p: due.log.p, h: due.log.h.slice() };
      let done = 0, sent = 0;
      if(!th.length){
        // No round in progress with a thread link (Weekly: no Slack link): nothing is posted, the due posts still count.
        o.log((o.dry ? '(dry) ' : '') + '📰 ' + name + ': ' + (wk ? 'no Weekly Slack link' : 'no round in progress with a thread link') + ' → ' + due.k + ' post(s) counted, not sent');
        done = due.k;
      } else {
        const hook = ctx.arDec(ctx.arCfg().hook);
        for(let i = 0; i < due.k; i++){
          let ps = s, items0;
          if(wk){ const p = ctx.apWkPick(due.n, L.h); ps = p && p.s; items0 = p ? p.items : []; }
          else items0 = ctx.apNewsItems(s, due.n, L.h);
          if(!items0.length){ o.log('📰 ' + name + ': no news'); break; }
          const w = await ctx.aiNews(ps, items0, en), items = w.items;
          const x = th[Math.floor(Math.random() * th.length)], m = ctx.apNewsMsg(ps, items), label = name + ' · ' + x.round + (wk ? ' (' + (ps.name || '') + ')' : '');
          if(ctx.aiCfg().news === 'ai') o.log('📰 ' + label + ': ' + ctx.aiLabel(w.ai));
          if(o.dry){ o.log('(dry) 📰 ' + label + '\n' + m.text); L.h = L.h.concat(items.map(it => it.h)); continue; }
          try {
            if(!hook) throw new Error('no Slack webhook');
            await slackPost(hook, m.text, x.ts, m.blocks);
          } catch(e){ out.failed.push('news ' + label + ': ' + e.message); o.log('📰 FAILED ' + label + ': ' + e.message); break; }
          done++;
          sent += items.length;
          L.h = L.h.concat(items.map(it => it.h));
          o.log('📰 ' + label + ': ' + items.length + ' news');
        }
      }
      if(!done || o.dry) continue;
      L.p += done;
      L.h = L.h.slice(-200);
      nlog.s[sid] = L;
      changed = true;
      out.news += sent;
      o.log('📰 ' + name + ': ' + L.p + ' post(s) today');
    }
  } finally {
    ctx.CR_EN = false;
    ctx.SN_TAGS = tags;
  }
  if(changed) addOps(st, out, [{ p: ['autoRemind', 'newsLog'], v: nlog }]);
}

// 🗞️ Draws the Weekly edition → {rec, lines, title, b64, w, h}.
function weeklyRender(sys, st, now){ return chromeRun(st, 'awBotRun', [sys, now], 240000); }

// Runs page function fn(state, ...args) in headless Chrome (canvas + web fonts need a real browser): a local server serves
// the repo (app files, logos) + a page loading the app → the function's (promise) value.
async function chromeRun(st, fn, args, ms){
  const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
  const root = path.resolve(__dirname, '..', '..');
  const MIME = { '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
    '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
  const page = '<!doctype html><meta charset="utf-8"><body><script>localStorage.setItem("pesLang","vi");' +
    'var __st=setTimeout,__si=setInterval;setTimeout=function(){return 0};setInterval=function(){return 0};' + (AI_KEY ? 'var AI_PROXY="/__ai";' : '') + '</script>' +
    APP_FILES.map(f => '<script src="/assets/js/' + f + '"></script>').join('') +
    '<script>setTimeout=__st;setInterval=__si;\n' + BOT_SHIMS + '\n' +
    'function fetchAsDataUrl(u){return fetch(u).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.blob()}).then(function(b){' +
    'return new Promise(function(res,rej){var f=new FileReader();f.onload=function(){res(f.result)};f.onerror=rej;f.readAsDataURL(b)})})}</script>';
  const stJson = JSON.stringify(st);
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if(u === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(page); }
    if(u === '/__state.json') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(stJson); }
    // 🤖 Gemini proxy for the page: {model, req} → generateContent with the GEMINI_API_KEY secret.
    if(u === '/__ai' && req.method === 'POST' && AI_KEY){
      let b = '';
      req.on('data', d => { b += d; if(b.length > 2e6) req.destroy(); });
      req.on('end', async () => {
        try {
          const j = JSON.parse(b);
          if(!/^[A-Za-z0-9_.-]{3,60}$/.test(j.model || '')) throw new Error('bad model');
          const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + j.model + ':generateContent', {
            method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': AI_KEY }, body: JSON.stringify(j.req) });
          res.writeHead(r.status, { 'Content-Type': 'application/json' });
          res.end(await r.text());
        } catch(e){
          res.writeHead(502, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: { message: 'proxy: ' + (e && e.message || e) } }));
        }
      });
      return;
    }
    const f = path.resolve(root, '.' + u);
    if(!f.startsWith(root + path.sep) || !/^\/(assets|logos|photos)\//.test(u)) { res.writeHead(404); return res.end(); }
    fs.readFile(f, (err, b) => {
      if(err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' });
      res.end(b);
    });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port, ud = fs.mkdtempSync(path.join(os.tmpdir(), 'pes-chrome-'));
  const bin = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));
  if(!bin) { srv.close(); throw new Error('Chrome not found (CHROME_PATH)'); }
  const ch = cp.spawn(bin, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run', '--hide-scrollbars',
    '--remote-debugging-port=0', '--user-data-dir=' + ud, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  let ws;
  try {
    const wsUrl = await new Promise((res, rej) => {
      let buf = '';
      const t = setTimeout(() => rej(new Error('Chrome did not start')), 30000);
      ch.stderr.on('data', d => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if(m){ clearTimeout(t); res(m[1]); } });
      ch.on('exit', c => { clearTimeout(t); rej(new Error('Chrome exited ' + c)); });
    });
    ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('CDP connect failed')); });
    let id = 0;
    const wait = {};
    ws.onmessage = ev => { const m = JSON.parse(ev.data); if(m.id && wait[m.id]){ wait[m.id](m); delete wait[m.id]; } };
    const send = (method, params, sessionId) => new Promise((res, rej) => {
      const i = ++id;
      wait[i] = m => m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result);
      ws.send(JSON.stringify(Object.assign({ id: i, method: method, params: params || {} }, sessionId ? { sessionId: sessionId } : {})));
    });
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId: targetId, flatten: true });
    const ev = (expr, ms) => Promise.race([
      send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }, sessionId),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))
    ]).then(r => { if(r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; });
    await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/' }, sessionId);
    for(let i = 0; ; i++){
      const ok = await ev('typeof ' + fn + ' === "function" && document.readyState === "complete"', 5000).catch(() => false);
      if(ok) break;
      if(i > 60) throw new Error('app did not load');
      await new Promise(r => setTimeout(r, 500));
    }
    return await ev('fetch("/__state.json").then(function(r){ return r.json(); }).then(function(st){ return ' + fn +
      '.apply(null, [st].concat(' + JSON.stringify(args) + ')); })', ms);
  } finally {
    try { ws && ws.close(); } catch(e){}
    ch.kill('SIGKILL');
    srv.close();
    try { fs.rmSync(ud, { recursive: true, force: true }); } catch(e){}
  }
}

// 4. 🗞️ PesNews Weekly due now → image committed + Slack post + record.
async function autoWeekly(ctx, sys, st, out, o){
  const due = ctx.awDue();
  if(!due.ok){ o.log('🗞️ weekly: ' + due.why); return; }
  const W = await weeklyRender(sys, st, Date.now()), rec = W.rec;
  o.log('🗞️ weekly No.' + rec.no + ': ' + W.w + 'x' + W.h + ', ' + Math.round(W.b64.length * 0.75 / 1024) + ' KB · ' + rec.title + (W.ai ? ' · ' + ctx.aiLabel(W.ai) : ''));
  if(o.dry){ o.log('(dry) 🗞️\n' + W.lines.join('\n')); return; }
  const hook = ctx.arDec(ctx.arCfg().hook);
  if(!hook) throw new Error('no Slack webhook');
  let url = '';
  const r = await gh('/contents/' + rec.path.split('/').map(encodeURIComponent).join('/'), 'application/vnd.github+json', {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: '🗞️ PesNews Weekly No.' + rec.no + ' [' + sys + ']', content: W.b64, branch: BRANCH })
  });
  if(r.ok){
    url = 'https://raw.githubusercontent.com/' + REPO + '/' + BRANCH + '/' + rec.path;
    let ok = false;
    for(let i = 0; i < 8 && !ok; i++){
      if(i) await new Promise(res => setTimeout(res, 5000));
      ok = await fetch(url + '?t=' + Date.now(), { method: 'HEAD' }).then(x => x.ok, () => false);
    }
    if(!ok){ o.log('⚠️ weekly image not reachable → text'); url = ''; }
  } else o.log('⚠️ weekly image commit failed: HTTP ' + r.status + ' → text');
  const m = ctx.awMsg(W.lines, W.title, url);
  await slackPost(hook, m.text, null, m.blocks).catch(e => {
    if(!url) throw e;
    o.log('⚠️ weekly image post failed (' + e.message + ') → text');
    url = '';
    const t = ctx.awMsg(W.lines, W.title, '');
    return slackPost(hook, t.text, null, t.blocks);
  });
  addOps(st, out, [{ p: ['autoRemind', 'wkLog', rec.id], v: Object.assign({}, rec, { at: Date.now(), img: url }) }]);
  out.weekly = rec.no;
  o.log('🗞️ posted weekly No.' + rec.no + (url ? ' (image)' : ' (text)'));
}

// One system: `ctx` = the app's global scope, `st` = its parsed data file.
// o = { dry, hook (fallback webhook), log } → { forfeits, sent, jobs, posts, news, failed[], ops (data file changes) }
async function runSystem(ctx, sys, st, o){
  const log = o.log, out = { forfeits: 0, sent: 0, jobs: 0, posts: 0, news: 0, failed: [], ops: [] };
  ctx.state = st; ctx.PES_SYSTEM_ID = sys;
  ctx.RS_SUBS = {}; ctx.RS_STATE = ''; ctx.arHist = {}; ctx.arFfSkip = {}; ctx.arFfP = null; ctx.arFfErr = []; ctx.arFfDay = '';
  if(!ctx.arCfg().hook && o.hook){
    st.autoRemind = st.autoRemind || {};
    st.autoRemind.hook = ctx.arEnc(o.hook); // in memory only (ops are replayed on a fresh copy of the file)
    log('webhook: SLACK_WEBHOOK secret');
  }
  const step = async (name, fn) => {
    try { await fn(); } catch(e){ out.failed.push(name + ': ' + (e && e.message || e)); console.error('[' + sys + '] ' + name, e); }
  };
  await step('post', () => autoPosts(ctx, st, out, o));
  await step('remind', () => remind(ctx, sys, st, out, o));
  await step('news', () => autoNews(ctx, st, out, o));
  await step('weekly', () => autoWeekly(ctx, sys, st, out, o));
  return out;
}

async function main(){
  if(!REPO || !TOKEN) throw new Error('GITHUB_REPOSITORY / GITHUB_TOKEN missing');
  const ctx = loadApp();
  const regFile = await getFile('systems.json');
  const reg = regFile ? JSON.parse(regFile.text) : {};
  const systems = (reg.systems || []).map(x => x && x.id).filter(id => id && /^[A-Za-z0-9_-]{1,40}$/.test(id));
  if(systems.indexOf('pes') === -1) systems.unshift('pes');
  let failed = false;
  for(const sys of systems){
    const path = dataPath(sys);
    const log = m => console.log('[' + sys + '] ' + m);
    try {
      const f = await getFile(path);
      if(!f) continue;
      const out = await runSystem(ctx, sys, JSON.parse(f.text), { dry: DRY, hook: sys === 'pes' ? SLACK : '', log: log });
      if(out.failed.length) failed = true;
      const msg = '🤖 Auto ' + ctx.arToday() + (out.posts ? ' · 📮 ' + out.posts : '') + (out.news ? ' · 📰 ' + out.news : '') + (out.weekly ? ' · 🗞️ ' + out.weekly : '') + ' [' + sys + ']';
      if(out.ops.length && !DRY) for(let attempt = 1; attempt <= 3; attempt++){
        const f2 = await getFile(path), st = JSON.parse(f2.text);
        applyOps(st, out.ops);
        if(await putFile(path, JSON.stringify(st, null, 2), f2.sha, msg)){ log('saved'); break; }
        log('conflict, retry ' + attempt);
      }
    } catch(e){
      failed = true;
      console.error('[' + sys + ']', e);
    }
  }
  if(failed) process.exitCode = 1;
}

main().catch(e => { console.error(e); process.exit(1); });
