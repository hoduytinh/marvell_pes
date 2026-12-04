// Auto Remind bot (run by .github/workflows/auto-remind.yml every hour, Node 20, no dependencies).
// Runs the app's own Auto Remind code (assets/js/features/auto-remind.js + helpers, loaded in a Node vm with
// DOM stubs) so the bot and the 🔔 dialog always agree. Per system with Auto Remind ON:
//   1. "Không thi đấu": unplayed league / group / chess-swiss matches past the round's max day get a -1 : -1
//      submission awaiting approval (Firebase, like the app's arForfeit).
//   2. After the set time (Vietnam), once a day: posts the Slack reminders — Normal / High once per round's
//      match day, Urgent every day. The day is claimed in Firebase remind/<sys>/<day> (shared with the browser
//      fallback); without that Firebase rule the lock is state.autoRemind.last in the data file.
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
const APP_FILES = ['core/util.js', 'features/team-matches.js', 'modes/double-elim.js', 'features/admin-fixtures.js',
  'features/result-submit.js', 'features/auto-remind.js'];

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
  vm.createContext(sb);
  sb.window = sb; sb.self = sb;
  APP_FILES.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sb, { filename: f }));
  vm.runInContext(BOT_SHIMS, sb, { filename: 'bot-shims.js' });
  sb.setTimeout = setTimeout; sb.clearTimeout = clearTimeout;
  sb.arPost = slackPost;
  return sb;
}

// One system: `ctx` = the app's global scope, `st` = its parsed data file.
// o = { dry, hook (fallback webhook), log } → { forfeits, sent, jobs, failed[], patch (data file changes) | null }
async function runSystem(ctx, sys, st, o){
  const log = o.log, out = { forfeits: 0, sent: 0, jobs: 0, failed: [], patch: null };
  ctx.state = st; ctx.PES_SYSTEM_ID = sys;
  ctx.RS_SUBS = {}; ctx.RS_STATE = ''; ctx.arHist = {}; ctx.arFfSkip = {}; ctx.arFfP = null; ctx.arFfDay = '';
  const cfg = ctx.arCfg();
  if(!cfg.on){ log('Auto Remind OFF'); return out; }
  if(!cfg.hook && o.hook){
    st.autoRemind.hook = ctx.arEnc(o.hook); // in memory only (patches are applied to a fresh copy of the file)
    log('webhook: SLACK_WEBHOOK secret');
  }
  if(o.dry) ctx.rsSend = (sid, key) => { log('  (dry) Không thi đấu -1 : -1 → ' + ((st.seasons[sid] || {}).name || sid) + ' · ' + key); return Promise.resolve(); };

  // 1. "Không thi đấu" past the max day.
  await ctx.rsFetch();
  if(ctx.RS_STATE !== 'ok') log('submissions not readable (' + (ctx.RS_STATE || '?') + ') → no Không thi đấu');
  else {
    const n = ctx.arForfeit();
    if(n > 0){ log('Không thi đấu: ' + n + ' submission(s)'); await ctx.arFfP; out.forfeits = n; }
  }

  // 2. Daily Slack reminders.
  const today = ctx.arToday(), now = ctx.arHHMM();
  if(now < cfg.time){ log('reminders: before ' + cfg.time + ' (now ' + now + ' VN)'); return out; }
  if(!ctx.arJobs().length){ log('reminders: no round to remind'); return out; }
  const hist = await ctx.arLoadHist();
  const jobs = ctx.arJobs(true);
  out.jobs = jobs.length;
  const list = jobs.map(x => '  • ' + (x.s.name || x.sid) + ' · ' + x.round + ' → ' + x.level + ' (' + x.pending.length + ')').join('\n');
  if(!jobs.length){ log('reminders: nothing due (Normal / High already reminded)'); return out; }
  if(o.dry){
    log('reminders (dry run, not posted):\n' + list);
    jobs.forEach(x => log('----\n' + ctx.arMessage(x, x.level)));
    return out;
  }
  const claim = await ctx.arClaim(today, jobs);
  let inState = false;
  if(claim === 'taken'){ log('reminders: already posted today (' + JSON.stringify((ctx.arDayInfo.data || {}).by || '?') + ')'); return out; }
  if(claim === 'denied'){
    if(cfg.last === today){ log('reminders: already posted today (state.autoRemind.last)'); return out; }
    inState = true;
    log('Firebase "remind" rule missing → lock = state.autoRemind.last');
  }
  const res = await ctx.arSend(jobs);
  ctx.arMarkSent(jobs, today, inState);
  out.sent = res.ok; out.failed = res.fail;
  log('reminders: posted ' + res.ok + '/' + jobs.length + '\n' + list + (res.fail.length ? '\n  FAILED: ' + res.fail.join('; ') : ''));
  if(inState) out.patch = { last: today, sent: jobs.filter(x => ((x.s.remind || {})[x.round] || {}).sent)
    .map(x => [x.sid, x.round, JSON.parse(JSON.stringify(x.s.remind[x.round].sent))]) };
  if(hist !== 'ok' && hist !== 'denied') log('history: ' + hist);
  return out;
}

function applyPatch(st, p){
  st.autoRemind = st.autoRemind || {};
  st.autoRemind.last = p.last;
  p.sent.forEach(([sid, rd, sent]) => {
    const s = (st.seasons || {})[sid];
    if(!s) return;
    if(!s.remind || typeof s.remind !== 'object') s.remind = {};
    (s.remind[rd] = s.remind[rd] || {}).sent = sent;
  });
}

async function main(){
  if(!REPO || !TOKEN) throw new Error('GITHUB_REPOSITORY / GITHUB_TOKEN missing');
  const ctx = loadApp();
  const regFile = await getFile('systems.json');
  const reg = regFile ? JSON.parse(regFile.text) : {};
  const systems = (reg.systems || []).map(x => x && x.id).filter(Boolean);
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
      if(out.patch) for(let attempt = 1; attempt <= 3; attempt++){
        const f2 = await getFile(path), st = JSON.parse(f2.text);
        applyPatch(st, out.patch);
        if(await putFile(path, JSON.stringify(st, null, 2), f2.sha, '🔔 Auto Remind ' + out.patch.last + ' [' + sys + ']')){ log('saved'); break; }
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
