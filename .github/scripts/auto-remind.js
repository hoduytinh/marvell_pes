// 🤖 Auto bot (run by .github/workflows/auto-remind.yml twice an hour, Node 20, no dependencies).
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
// Webhook: the one saved in the app; if none, the SLACK_WEBHOOK secret (lets you keep it out of the public data file).
// Env: GITHUB_TOKEN (contents: write), GITHUB_REPOSITORY (owner/repo), BRANCH (default main), DRY_RUN=1, SLACK_WEBHOOK.
'use strict';

const REPO = process.env.GITHUB_REPOSITORY;
const BRANCH = process.env.BRANCH || 'main';
const TOKEN = process.env.GITHUB_TOKEN;
const DRY = process.env.DRY_RUN === '1';
const SLACK = String(process.env.SLACK_WEBHOOK || '').trim();
const API = 'https://api.github.com/repos/' + REPO;
const HOOK_RE = /^https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9_\/-]+$/;
const APP_FILES = ['core/util.js', 'features/team-matches.js', 'features/career.js', 'features/admin-fixtures.js',
  'features/result-submit.js', 'features/season-meta.js', 'features/auto-remind.js', 'features/auto-post.js',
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
  const m = ctx.apMsg(x, date), label = (x.s.name || sid) + ' · ' + rd;
  if(o.dry){ o.log('(dry) 📮 ' + label + '\n' + m.preview); return []; }
  const hook = ctx.arDec(ctx.arCfg().hook);
  if(!hook) throw new Error('no Slack webhook');
  // Image post (m.alt = the same post as text): Slack rejects it when the image cannot be fetched → text.
  await slackPost(hook, m.text, null, m.blocks).catch(e => {
    if(!m.alt) throw e;
    o.log('⚠️ ' + label + ': image post failed (' + e.message + ') → text');
    return slackPost(hook, m.alt.text, null, m.alt.blocks);
  });
  const base = ['seasons', sid, 'remind', rd], ops = [{ p: base.concat('post'), v: { at: Date.now(), by: by } }];
  if(date !== x.date) ops.push({ p: base.concat('date'), v: date });
  o.log('📮 posted ' + label + ' (match day ' + date + ')');
  return ops;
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
    if(n > 0){ log('Không thi đấu: ' + n + ' submission(s)'); await ctx.arFfP; out.forfeits = n; }
  }

  // b. Daily Slack reminders.
  const today = ctx.arToday(), now = ctx.arHHMM();
  if(now < cfg.time){ log('reminders: before ' + cfg.time + ' (now ' + now + ' VN)'); return; }
  if(!ctx.arJobs().length){ log('reminders: no round to remind'); return; }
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
    for(const sid of ctx.amSeasonIds()){
      const due = ctx.apNewsDue(sid), s = st.seasons[sid];
      if(!due) continue;
      const th = ctx.apNewsThreads(sid), name = s.name || sid, L = { p: due.log.p, h: due.log.h.slice() };
      let done = 0, sent = 0;
      if(!th.length){
        // No round in progress with a thread link: nothing is posted, the due posts still count.
        o.log((o.dry ? '(dry) ' : '') + '📰 ' + name + ': no round in progress with a thread link → ' + due.k + ' post(s) counted, not sent');
        done = due.k;
      } else {
        const hook = ctx.arDec(ctx.arCfg().hook);
        for(let i = 0; i < due.k; i++){
          const items = ctx.apNewsItems(s, due.n, L.h);
          if(!items.length){ o.log('📰 ' + name + ': no news'); break; }
          const x = th[Math.floor(Math.random() * th.length)], m = ctx.apNewsMsg(s, items), label = name + ' · ' + x.round;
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

// One system: `ctx` = the app's global scope, `st` = its parsed data file.
// o = { dry, hook (fallback webhook), log } → { forfeits, sent, jobs, posts, news, failed[], ops (data file changes) }
async function runSystem(ctx, sys, st, o){
  const log = o.log, out = { forfeits: 0, sent: 0, jobs: 0, posts: 0, news: 0, failed: [], ops: [] };
  ctx.state = st; ctx.PES_SYSTEM_ID = sys;
  ctx.RS_SUBS = {}; ctx.RS_STATE = ''; ctx.arHist = {}; ctx.arFfSkip = {}; ctx.arFfP = null; ctx.arFfDay = '';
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
      const msg = '🤖 Auto ' + ctx.arToday() + (out.posts ? ' · 📮 ' + out.posts : '') + (out.news ? ' · 📰 ' + out.news : '') + ' [' + sys + ']';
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
