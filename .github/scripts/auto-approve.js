// Auto approve bot (run by .github/workflows/auto-approve.yml, Node 20, no dependencies).
// Saves the result submissions (Firebase submissions/<sys>/<sid>/<key>~<n>, see
// assets/js/features/result-submit.js) of users holding the 🤖 'autosub' permission
// (systems.json), and the Auto Remind "Không thi đấu" -1 : -1 submissions (ff = past max day),
// into the system's data file, without a manual approval, when:
//   - the season is open (not Legend/Ranking, not locked, not force-ended),
//   - the match has no result yet and its round is in progress
//     (≥1 score, or a Slack thread link / match day reached in season.remind, like rsStartedRounds),
//   - the match is a league / tournament group / chess-swiss match (knock-out results move teams
//     through the bracket in the app, they keep the manual approval),
//   - the score is valid (0-99, or -1 "Không thi đấu" on the matches that allow it),
//   - for chess-swiss: it does not complete a round that needs the next round drawn (random → app).
// Env: GITHUB_TOKEN (contents: write), GITHUB_REPOSITORY (owner/repo), BRANCH (default main), DRY_RUN=1.
'use strict';

const FB = 'https://pes-chat-box-default-rtdb.asia-southeast1.firebasedatabase.app';
const REPO = process.env.GITHUB_REPOSITORY;
const BRANCH = process.env.BRANCH || 'main';
const TOKEN = process.env.GITHUB_TOKEN;
const DRY = process.env.DRY_RUN === '1';
const API = 'https://api.github.com/repos/' + REPO;

const fbKey = v => String(v).replace(/[.#$\[\]\/]/g, '_');
const dataPath = id => id === 'pes' ? 'data.json' : 'data/' + id + '.json';
const today = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); // Vietnam
const NP_KEY = /^(\d+-\d+|group-.+|cswiss-\d+-\d+)$/;
const scoreOk = (v, key) => Number.isInteger(v) && ((v >= 0 && v <= 99) || (v === -1 && NP_KEY.test(key)));
// Auto Remind "Không thi đấu" submission (auto-remind.js arForfeit): -1 : -1 with ff = a max day already past.
const isForfeit = (x, day) => !!x && x.hg === -1 && x.ag === -1 && /^\d{4}-\d\d-\d\d$/.test(String(x.ff || '')) && x.ff < day;
// Sender label is "Name - account" (features/identity.js) or the bare account (older submissions).
const account = by => { by = String(by || ''); const i = by.lastIndexOf(' - '); return i >= 0 ? by.slice(i + 3) : by; };
const autoOk = (x, users, day) => !!x && (isForfeit(x, day) || (!x.ff && users.has(account(x.by))));

function threadTs(url){
  url = String(url || '').trim();
  if(!/^https:\/\/[\w.-]+\.slack\.com\/archives\//i.test(url)) return '';
  const q = /[?&]thread_ts=(\d{10}\.\d{6})/.exec(url);
  if(q) return q[1];
  const p = /\/archives\/[A-Z0-9]+\/p(\d{10})(\d{6})/i.exec(url);
  return p ? p[1] + '.' + p[2] : '';
}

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
async function fbGet(path){
  const r = await fetch(FB + path, { cache: 'no-store' });
  if(r.status === 401 || r.status === 403) return null;
  if(!r.ok) throw new Error('Firebase ' + path + ': HTTP ' + r.status);
  return r.json();
}

// Usernames allowed to be auto-approved in system `sys` (same rules as auth.js userPerms).
function autoUsers(reg, sys){
  const out = new Set();
  (reg.users || []).forEach(u => {
    if(!u || !u.u) return;
    if(u.role === 'admin'){ out.add(u.u); return; }
    const p = Array.isArray(u.perms) ? u.perms : [];
    if(p.indexOf('autosub') !== -1 && p.indexOf('submit') !== -1 && (u.systems || []).indexOf(sys) !== -1) out.add(u.u);
  });
  return out;
}

// Non knock-out matches with both teams known (labels/keys as team-matches.js collectSeasonMatches).
function seasonMatches(s){
  const out = [], res = s.results || {};
  const push = (round, h, a, key) => {
    if(typeof h !== 'number' || typeof a !== 'number' || h === a) return;
    const r = res[key];
    if(r && r.bye) return;
    out.push({ round: round, key: key, home: h, away: a,
      done: !!(r && r.hg != null && r.ag != null && r.hg !== '' && r.ag !== '') });
  };
  const mode = s.mode || 'league';
  if(mode === 'league'){
    (s.rounds || []).forEach((ms, r) => (ms || []).forEach((m, mi) => push('V' + (r + 1), m.home, m.away, r + '-' + mi)));
  } else if(mode === 'tournament'){
    const groups = s.groups || {};
    Object.keys(groups).sort().forEach(g => {
      const ti = groups[g].teamIndices || [];
      (groups[g].fixtures || []).forEach((rd, r) => (rd || []).forEach((m, mi) =>
        push('Vòng bảng · L' + (r + 1), ti[m.home], ti[m.away], 'group-' + g + '-' + r + '-' + mi)));
    });
  } else if(mode === 'chess-swiss' && s.chessSwiss){
    const cs = s.chessSwiss;
    (cs.rounds || []).forEach((rd, r) => ((rd && rd.matches) || []).forEach((m, mi) => {
      if(m.home === cs.byeIndex || m.away === cs.byeIndex) return;
      push('V' + (r + 1), m.home, m.away, 'cswiss-' + r + '-' + mi);
    }));
  }
  return out;
}

// The last result of the latest chess-swiss round makes the app draw the next round (random tie-breaks).
function drawsNextRound(s, key){
  const cs = s.chessSwiss, r = +String(key).split('-')[1];
  if(!cs || !Array.isArray(cs.rounds)) return true;
  if(r !== cs.rounds.length - 1 || cs.rounds.length >= (+cs.numRounds || 0)) return false;
  return ((cs.rounds[r] && cs.rounds[r].matches) || []).every((_, mi) => !!s.results['cswiss-' + r + '-' + mi]);
}

// Applies the eligible submissions to `st` in place, returns the list of saved results.
function approve(st, subsAll, users){
  const saved = [], day = today();
  const ids = (st.seasonOrder || []).concat(Object.keys(st.seasons || {})).filter((v, i, a) => a.indexOf(v) === i);
  ids.forEach(sid => {
    const s = (st.seasons || {})[sid];
    if(!s || String(sid).indexOf('separator-') === 0 || s.mode === 'legend' || s.mode === 'ranking' || s.locked || s.forceEnded) return;
    const subs = subsAll[fbKey(sid)];
    if(!subs) return;
    const ms = seasonMatches(s), started = new Set();
    ms.forEach(m => {
      const rm = (s.remind || {})[m.round] || {};
      const date = /^\d{4}-\d\d-\d\d$/.test(rm.date || '') ? rm.date : '';
      if(m.done || threadTs(rm.thread) || (date && date <= day)) started.add(m.round);
    });
    ms.forEach(m => {
      if(m.done || !started.has(m.round)) return;
      const sub = subs[fbKey(m.key) + '~' + (+((s.subRej || {})[m.key]) || 0)];
      if(!autoOk(sub, users, day) || !scoreOk(sub.hg, m.key) || !scoreOk(sub.ag, m.key)) return;
      if(!s.results || typeof s.results !== 'object') s.results = {};
      s.results[m.key] = { hg: sub.hg, ag: sub.ag, at: Date.now(), by: '🤖 bot', sb: sub.by };
      if(+sub.ts) s.results[m.key].st = +sub.ts;
      const t = s.teams || [];
      const txt = (s.name || sid) + ' · ' + m.round + ': ' + (t[m.home] || '#' + m.home) + ' ' + sub.hg + '-' + sub.ag + ' ' + (t[m.away] || '#' + m.away) + ' (by ' + sub.by + ')';
      if(s.mode === 'chess-swiss' && drawsNextRound(s, m.key)){
        delete s.results[m.key];
        console.log('  skip (next chess-swiss round must be drawn in the app): ' + txt);
        return;
      }
      saved.push(txt);
    });
  });
  return saved;
}

async function main(){
  if(!REPO || !TOKEN) throw new Error('GITHUB_REPOSITORY / GITHUB_TOKEN missing');
  const regFile = await getFile('systems.json');
  if(!regFile){ console.log('No systems.json → no user with the autosub permission.'); return; }
  const reg = JSON.parse(regFile.text);
  const systems = (reg.systems || []).map(x => x && x.id).filter(Boolean);
  if(systems.indexOf('pes') === -1) systems.unshift('pes');
  for(const sys of systems){
    const users = autoUsers(reg, sys), day = today();
    const subsAll = await fbGet('/submissions/' + encodeURIComponent(fbKey(sys)) + '.json');
    if(!subsAll || typeof subsAll !== 'object') continue;
    const any = Object.keys(subsAll).some(sid => Object.keys(subsAll[sid] || {}).some(k => autoOk(subsAll[sid][k], users, day)));
    if(!any) continue;
    const path = dataPath(sys);
    for(let attempt = 1; attempt <= 3; attempt++){
      const f = await getFile(path);
      if(!f) break;
      const st = JSON.parse(f.text);
      const saved = approve(st, subsAll, users);
      if(!saved.length){ console.log('[' + sys + '] nothing to approve'); break; }
      console.log('[' + sys + '] ' + saved.length + ' result(s):\n  ' + saved.join('\n  '));
      if(DRY){ console.log('  (dry run, not saved)'); break; }
      const msg = '🤖 Auto approve ' + saved.length + ' result(s) [' + sys + ']\n\n' + saved.join('\n');
      if(await putFile(path, JSON.stringify(st, null, 2), f.sha, msg)){ console.log('  saved'); break; }
      console.log('  conflict, retry ' + attempt);
    }
  }
}

main().catch(e => { console.error(e); process.exit(1); });
