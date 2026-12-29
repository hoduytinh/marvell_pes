// Marvell PES Club - features/visitors.js
// Header pill "👁 N đang xem · M lượt truy cập" backed by the chat's Firebase Realtime DB (REST):
//   stats/<system>/visits        total visits (server-side increment). A visit = the page is viewed on a
//                                new day or after IDLE of no viewing (shared by all tabs of the browser),
//                                so a tab left open for days still counts once per day it is looked at.
//   stats/<system>/online/<id>   server timestamp of each open tab, refreshed every 30s
//   stats/<system>/people/<key>  { n: name picked in features/identity.js, t: last seen, v: visits of that person }
// Needs the "stats" rules in the Firebase console; without them the pill simply stays hidden.
// Admins can click the pill for who is online / visits per person and the 👤 Guest switch (state.guestOn).
(function(){
  var FB = 'https://pes-chat-box-default-rtdb.asia-southeast1.firebasedatabase.app';
  var BEAT = 30000, ALIVE = 90000, STALE = 10 * 60000, IDLE = 30 * 60000;
  var sys = String((typeof PES_SYSTEM_ID !== 'undefined' && PES_SYSTEM_ID) || 'default').replace(/[.#$\[\]\/]/g, '_');
  var base = FB + '/stats/' + encodeURIComponent(sys);
  var id, visits = null, online = null, tabs = null, offset = 0, dead = false, peopleOff = false;
  try { id = sessionStorage.getItem('pesVisitorId'); } catch(e){}
  if(!id || !/^[a-z0-9]{6,32}$/.test(id)){
    id = (Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 20);
    try { sessionStorage.setItem('pesVisitorId', id); } catch(e){}
  }
  var L = function(vi, en){ return typeof crL === 'function' ? crL(vi, en) : vi; };

  // soft: a rules error on this path does not switch the whole counter off (stats/people is optional).
  function req(path, method, body, keepalive, soft){
    var opt = { method: method || 'GET', keepalive: !!keepalive };
    if(body !== undefined){ opt.body = JSON.stringify(body); opt.headers = { 'Content-Type': 'application/json' }; }
    return fetch(base + path + '.json', opt).then(function(r){
      if(r.status === 401 || r.status === 403){ if(!soft) dead = true; var er = new Error('Firebase rules: stats' + path.split('/').slice(0, 2).join('/') + ' not allowed'); er.rules = true; throw er; }
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function pill(){
    var el = document.getElementById('visitorStats');
    if(el) return el;
    var anchor = document.getElementById('btnStatsPage');
    if(!anchor || !anchor.parentNode) return null;
    el = document.createElement('span');
    el.id = 'visitorStats';
    el.className = 'visitor-stats no-i18n';
    el.hidden = true;
    el.addEventListener('click', function(){ if(isAdmin()) openDetails(); });
    anchor.parentNode.insertBefore(el, anchor);
    return el;
  }
  function isAdmin(){ return typeof isAdminUser === 'function' && isAdminUser(); }
  function render(){
    var el = pill();
    if(!el) return;
    if(dead || (online == null && visits == null)){ el.hidden = true; return; }
    var fmt = function(n){ return Number(n || 0).toLocaleString('vi-VN'); };
    el.innerHTML = '<span class="vs-dot"></span>' + fmt(Math.max(1, online || 0)) + ' · 👁️ ' + fmt(visits);
    el.title = L('Đang xem: ', 'Online: ') + fmt(Math.max(1, online || 0)) + (tabs != null && tabs !== online ? ' ' + L('người', 'people') + ' (' + fmt(Math.max(1, tabs)) + ' tab)' : '') +
      ' · ' + L('Lượt truy cập: ', 'Visits: ') + fmt(visits) +
      (isAdmin() ? ' · ' + L('bấm để xem chi tiết', 'click for details') : '');
    el.classList.toggle('vs-click', isAdmin());
    el.hidden = false;
  }

  // Online = distinct people (stats/people names seen within ALIVE); falls back to open tabs when
  // the people rule is missing or nobody has picked a name yet.
  function countOnline(){
    var pp = peopleOff ? Promise.resolve(null)
      : req('/people', 'GET', undefined, false, true).catch(function(e){ if(e.rules) peopleOff = true; return null; });
    return Promise.all([req('/online', 'GET'), pp]).then(function(r){
      var map = r[0], now = Date.now() + offset, n = 0, pruned = 0, named = 0;
      Object.keys(map || {}).forEach(function(k){
        var t = +map[k];
        if(t > now - ALIVE) n++;
        else if(t < now - STALE && pruned < 5){ pruned++; req('/online/' + encodeURIComponent(k), 'DELETE').catch(function(){}); }
      });
      Object.keys(r[1] || {}).forEach(function(k){ var p = r[1][k]; if(p && +p.t > now - ALIVE) named++; });
      tabs = n;
      online = r[1] && named ? Math.min(named, Math.max(n, 1)) : n;
    });
  }
  // Returns true when this view starts a new visit; records the activity either way.
  function newVisit(){
    if(document.hidden) return false;
    var key = 'pesVisitLast@' + sys, now = Date.now(), d = new Date(now);
    var day = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), last = null;
    try { last = JSON.parse(localStorage.getItem(key) || 'null'); } catch(e){}
    var isNew = !last || last.d !== day || !(now - last.t < IDLE);
    try { localStorage.setItem(key, JSON.stringify({ t: now, d: day })); } catch(e){ isNew = false; }
    return isNew;
  }
  function syncVisits(nv){
    if(dead) return;
    var p = nv ? req('/visits', 'PUT', { '.sv': { 'increment': 1 } }) : req('/visits', 'GET');
    p.then(function(v){ visits = +v || 0; render(); }).catch(function(){ render(); });
  }

  // Per-person record (name from features/identity.js); counts a visit on a new visit or a new name.
  function personKey(n){ return String(n).toLowerCase().replace(/[.#$\[\]\/\x00-\x1f\x7f]/g, '_').slice(0, 60); }
  function syncPerson(nv){
    var n = typeof pesWhoName === 'function' ? pesWhoName() : '';
    if(dead || peopleOff || !n) return;
    n = n.slice(0, 40);
    var wk = 'pesVisitWho@' + sys, prev = '';
    try { prev = localStorage.getItem(wk) || ''; } catch(e){}
    var body = { n: n, t: { '.sv': 'timestamp' } };
    if(nv || prev !== n) body.v = { '.sv': { 'increment': 1 } };
    req('/people/' + encodeURIComponent(personKey(n)), 'PATCH', body, false, true)
      .then(function(){ try { localStorage.setItem(wk, n); } catch(e){} })
      .catch(function(e){ if(e.rules){ peopleOff = true; console.info('Visitor names off (add the stats/people rule):', e.message); } });
  }

  function beat(){
    if(dead) return;
    var nv = newVisit();
    syncVisits(nv);
    syncPerson(nv);
    req('/online/' + id, 'PUT', { '.sv': 'timestamp' })
      .then(function(ts){ if(isFinite(ts)) offset = ts - Date.now(); return countOnline(); })
      .then(render)
      .catch(function(e){ if(dead){ console.info('Visitor counter off:', e.message); render(); } });
  }

  // Admin: who is online, visits per person, total visits + the 👤 Guest switch of the name picker.
  function openDetails(){
    if(document.getElementById('vsDialog')) return;
    var E = escapeHtml;
    var dlg = smDialog('<h4>👁️ ' + E(L('Lượt truy cập', 'Visitors')) + '</h4>' +
      '<div class="vs-body muted">' + E(L('Đang tải…', 'Loading…')) + '</div>' +
      '<label class="vs-guest"><input type="checkbox" id="vsGuestOn"' + (typeof pesGuestOn === 'function' && pesGuestOn() ? ' checked' : '') + '> ' +
        E(L('Cho phép chọn 👤 Guest khi mở web', 'Allow 👤 Guest in the name picker')) + '</label>' +
      '<div class="lg-dialog-foot"><button type="button" data-vs-reload>🔄 ' + E(L('Tải lại', 'Reload')) + '</button> ' +
        '<button type="button" data-close>' + E(L('Đóng', 'Close')) + '</button></div>',
      function(e){ if(e.target.closest('[data-vs-reload]')) load(); });
    dlg.id = 'vsDialog';
    dlg.classList.add('vs-dialog', 'no-i18n');
    dlg.addEventListener('change', function(e){
      if(e.target.id !== 'vsGuestOn') return;
      if(e.target.checked) state.guestOn = true; else delete state.guestOn;
      if(typeof saveAll === 'function') saveAll();
      if(typeof toast === 'function') toast(e.target.checked ? L('Đã bật 👤 Guest', '👤 Guest enabled') : L('Đã tắt 👤 Guest', '👤 Guest disabled'));
    });
    load();

    function load(){
      var box = dlg.querySelector('.vs-body');
      Promise.all([
        req('/people', 'GET', undefined, false, true).catch(function(e){ return e.rules ? false : null; }),
        req('/visits', 'GET').catch(function(){ return visits; }),
        req('/online', 'GET').catch(function(){ return null; })
      ]).then(function(r){
        var people = r[0], total = +r[1] || 0, tabs = 0, now = Date.now() + offset;
        Object.keys(r[2] || {}).forEach(function(k){ if(+r[2][k] > now - ALIVE) tabs++; });
        var list = Object.keys(people || {}).map(function(k){ return people[k]; })
          .filter(function(p){ return p && p.n; })
          .map(function(p){ return { n: String(p.n), t: +p.t || 0, v: +p.v || 0, on: +p.t > now - ALIVE }; });
        list.sort(function(a, b){ return (b.on - a.on) || (b.v - a.v) || (b.t - a.t); });
        var onN = list.filter(function(p){ return p.on; }).length;
        var fmt = function(n){ return Number(n || 0).toLocaleString('vi-VN'); };
        var when = function(t){
          if(!t) return '—';
          var d = new Date(t - offset), p2 = function(x){ return (x < 10 ? '0' : '') + x; };
          return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
        };
        box.classList.remove('muted');
        box.innerHTML = '<div class="vs-sum">' +
            '<span>🟢 ' + E(L('Đang online', 'Online')) + ': <b>' + fmt(onN) + '</b> ' + E(L('người', 'people')) + ' (' + fmt(Math.max(1, tabs)) + ' tab)</span>' +
            '<span>👁️ ' + E(L('Tổng lượt truy cập', 'Total visits')) + ': <b>' + fmt(total) + '</b></span>' +
            '<span>👥 ' + E(L('Số người', 'People')) + ': <b>' + fmt(list.length) + '</b></span></div>' +
          (people === false
            ? '<div class="vs-warn">⚠️ ' + E(L('Chưa có quyền đọc stats/people — hãy thêm rule "people" trong Firebase.', 'stats/people is not readable — add the "people" rule in Firebase.')) + '</div>'
            : !list.length ? '<div class="muted">' + E(L('Chưa có dữ liệu theo tên.', 'No named visits yet.')) + '</div>'
            : '<div class="vs-table-wrap"><table class="vs-table"><thead><tr><th>' + E(L('Tên', 'Name')) + '</th><th>' + E(L('Trạng thái', 'Status')) + '</th><th>' + E(L('Số lần truy cập', 'Visits')) + '</th></tr></thead><tbody>' +
              list.map(function(p){
                return '<tr' + (p.on ? ' class="on"' : '') + '><td>' + E(p.n) + '</td><td>' +
                  (p.on ? '🟢 Online' : '<span class="muted">' + E(when(p.t)) + '</span>') + '</td><td>' + fmt(p.v) + '</td></tr>';
              }).join('') + '</tbody></table></div>');
      });
    }
  }

  function start(){
    beat();
    setInterval(beat, BEAT);
    document.addEventListener('visibilitychange', function(){ if(!document.hidden) beat(); });
    window.addEventListener('pes-who', function(){ beat(); });
    window.addEventListener('pagehide', function(){
      if(!dead) req('/online/' + id, 'DELETE', undefined, true).catch(function(){});
    });
  }

  if(typeof fetch !== 'function') return;
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
