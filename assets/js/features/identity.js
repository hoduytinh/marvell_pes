// Marvell PES Club - features/identity.js (shared global scope, loaded after core/main.js)
// "Who are you?" picker shown once per browser: a name from the club list (same list as Chat / TeoRobot)
// or 👤 Guest (only offered while an admin enables it: state.guestOn, toggled in the visitors dialog).
// Stored in localStorage 'pesWho' = { n: name, g: 1 for guests, t }. Used by:
//   - chat-widget.js  (chat name)
//   - result-submit.js (submission sender "Name - account")
//   - visitors.js      (who is online / visits per person)
var WHO_KEY = 'pesWho';
var WHO_GUEST_RE = /^Guest-[A-Z0-9]{4}$/;

function whoL(vi, en){ return typeof crL === 'function' ? crL(vi, en) : vi; }
function pesGuestOn(){ return typeof state !== 'undefined' && !!state && state.guestOn === true; }

// Club members offered in the picker: Team Master List, narrowed to the Chat / TeoRobot visible list if set.
function pesWhoNames(){
  var st = typeof state !== 'undefined' ? state : null, seen = {}, all = [];
  ((st && st.teamMasterList) || []).forEach(function(n){
    n = String(n || '').trim();
    var k = n.toLowerCase();
    if(!n || k === 'bye' || seen[k]) return;
    seen[k] = 1;
    all.push(n);
  });
  all.sort(function(a, b){ return a.toLowerCase().localeCompare(b.toLowerCase()); });
  var vis = null;
  try { vis = typeof window.pesGetTeoVisibleTeams === 'function' ? window.pesGetTeoVisibleTeams() : null; } catch(e){}
  if(!Array.isArray(vis) || !vis.length) vis = st && Array.isArray(st.teoVisibleTeams) ? st.teoVisibleTeams : null;
  if(!Array.isArray(vis) || !vis.length) return all;
  var set = {};
  vis.forEach(function(n){ set[String(n).toLowerCase()] = 1; });
  var f = all.filter(function(n){ return set[n.toLowerCase()]; });
  return f.length ? f : all;
}

function pesWho(){
  try {
    var r = JSON.parse(localStorage.getItem(WHO_KEY) || 'null');
    return r && typeof r.n === 'string' && r.n ? r : null;
  } catch(e){ return null; }
}
function pesWhoName(){ var r = pesWho(); return r ? r.n : ''; }
function pesWhoIsGuest(n){ return WHO_GUEST_RE.test(String(n || '')) && pesGuestOn(); }

function pesWhoSet(name, guest){
  var rec = { n: String(name), t: Date.now() };
  if(guest) rec.g = 1;
  try {
    localStorage.setItem(WHO_KEY, JSON.stringify(rec));
    localStorage.setItem('pesChatName', rec.n); // chat-widget.js legacy key
  } catch(e){}
  try { window.dispatchEvent(new CustomEvent('pes-who', { detail: rec })); } catch(e){}
  return rec;
}

// Picker needed: nothing chosen yet, or a guest while guests are switched off.
function pesWhoNeeded(){
  var r = pesWho();
  return !r || (r.g && !pesGuestOn());
}

// opts.change: closable (user changes the name), opts.done(rec) after a pick.
function pesWhoOpen(opts){
  opts = opts || {};
  if(document.getElementById('whoDialog')) return;
  var names = pesWhoNames(), guest = pesGuestOn(), cur = pesWho(), E = escapeHtml;
  if(!names.length && !guest) return;
  var closable = !!opts.change && !pesWhoNeeded();
  var html = '<h4>👋 ' + E(whoL('Bạn là ai?', 'Who are you?')) + '</h4>' +
    '<p class="muted who-help">' + E(whoL('Chọn tên của bạn trong danh sách. Tên này được dùng trong Chat và khi gửi kết quả.',
      'Pick your name from the list. It is used in the chat and when submitting results.')) + '</p>' +
    (names.length ? '<div class="who-row"><select id="whoSel"><option value="">— ' + E(whoL('Chọn tên', 'Pick a name')) + ' —</option>' +
      names.map(function(n){ return '<option value="' + E(n) + '"' + (cur && !cur.g && cur.n.toLowerCase() === n.toLowerCase() ? ' selected' : '') + '>' + E(n) + '</option>'; }).join('') +
      '</select><button type="button" class="primary" data-who-ok>✅ ' + E(whoL('Xác nhận', 'Confirm')) + '</button></div>' : '') +
    (guest ? '<div class="who-or muted">' + E(whoL('hoặc', 'or')) + '</div><button type="button" class="who-guest" data-who-guest>👤 Guest</button>' : '') +
    '<div class="who-err"></div>' +
    (closable ? '<div class="lg-dialog-foot"><button type="button" data-close>' + E(whoL('Hủy', 'Cancel')) + '</button></div>' : '');
  var dlg = smDialog(html, function(e, d){
    var rec = null;
    if(e.target.closest('[data-who-ok]')){
      var sel = d.querySelector('#whoSel'), n = sel ? sel.value : '';
      if(!n){ d.querySelector('.who-err').textContent = whoL('Vui lòng chọn tên của bạn.', 'Please pick your name.'); return; }
      rec = pesWhoSet(n, false);
    } else if(e.target.closest('[data-who-guest]')){
      var g = cur && cur.g && WHO_GUEST_RE.test(cur.n) ? cur.n : 'Guest-' + Math.random().toString(36).slice(2, 6).toUpperCase().replace(/[^A-Z0-9]/g, '0');
      while(g.length < 10) g += '0';
      rec = pesWhoSet(g, true);
    }
    if(!rec) return;
    d.close();
    if(typeof toast === 'function') toast('👋 ' + rec.n);
    if(typeof opts.done === 'function') opts.done(rec);
  });
  dlg.id = 'whoDialog';
  dlg.classList.add('who-dialog', 'no-i18n');
  if(!closable){
    dlg.addEventListener('cancel', function(e){ e.preventDefault(); });
    // Some browsers still close on a repeated Esc: ask again until a name is picked.
    dlg.addEventListener('close', function(){ if(pesWhoNeeded()) setTimeout(function(){ pesWhoOpen(opts); }, 400); });
  }
}

// After the data is loaded (core/main.js 'pes-data-ready'): adopt the old chat name, else ask.
function pesWhoInit(){
  if(!pesWhoNeeded()) return;
  var old = '';
  try { old = localStorage.getItem('pesChatName') || ''; } catch(e){}
  var hit = old && !pesWho() ? pesWhoNames().filter(function(n){ return n.toLowerCase() === old.toLowerCase(); })[0] : '';
  if(hit){ pesWhoSet(hit, false); return; }
  pesWhoOpen({});
}

(function(){
  var started = false;
  function go(){ if(started) return; started = true; setTimeout(pesWhoInit, 300); }
  if(window.pesDataReady) go(); else document.addEventListener('pes-data-ready', go);
})();
