// Marvell PES Club - features/glass-tune.js
// 🪟 Glass UI tuner (admin, header menu ☁️ → #btnGlassTune): floating panel with live sliders for the
// glass.css look. Saved in state.glassUi = {all:{}, blue:{}, dark:{}, light:{}} (only keys that differ
// from the defaults; "all" = shared, theme objects = per-theme values) → synced to everyone by saveAll.
// gtCss() turns it into <style id="pesGlassTune"> (html:root[data-theme] selectors beat glass.css in any
// order). The CSS is cached in localStorage 'pesGlassCss' (+ 'pesGlassOff') so the head boot script in
// index.html can inject it before the first paint.

var GT_EN = (function(){ try { return localStorage.getItem('pesLang') !== 'vi'; } catch(e){ return true; } })();
function gtL(vi, en){ return GT_EN ? en : vi; }

var GT_THEMES = ['blue', 'dark', 'light'];
var GT_THEME_UI = { blue: '🌊', dark: '🌙', light: '☀️' };
// Per-theme defaults = the values in glass.css (rgb base + alpha %).
var GT_TH = {
  blue: {
    panel: [[20,38,92],46], card: [[255,255,255],5], header: [[10,22,58],50], dlg: [[14,28,70],80],
    border: [[160,200,255],16], sheen: [[255,255,255],7], scrim: [[2,6,23],45],
    c: ['#38bdf8','#8b5cf6','#10b981','#ec4899'], ca: [.32,.30,.20,.16],
    sh: { c:[2,6,23], a1:.45, a2:.6, h1:.08, h2:.1, s1:-8, s2:-10 }, glow: [[56,189,248],.55]
  },
  dark: {
    panel: [[24,30,58],50], card: [[255,255,255],4], header: [[10,13,28],55], dlg: [[17,23,49],82],
    border: [[148,163,220],15], sheen: [[255,255,255],7], scrim: [[2,6,23],45],
    c: ['#3b82f6','#8b5cf6','#0ea5e9','#f43f5e'], ca: [.22,.22,.12,.10],
    sh: { c:[2,6,23], a1:.45, a2:.6, h1:.08, h2:.1, s1:-8, s2:-10 }, glow: [[59,130,246],.6]
  },
  light: {
    panel: [[255,255,255],58], card: [[255,255,255],55], header: [[255,255,255],55], dlg: [[255,255,255],80],
    border: [[148,163,184],32], sheen: [[255,255,255],35], scrim: [[15,23,42],25],
    c: ['#60a5fa','#c084fc','#34d399','#fb92a0'], ca: [.38,.32,.26,.26],
    sh: { c:[30,41,99], a1:.18, a2:.3, h1:.8, h2:.8, s1:-10, s2:-12 }, glow: [[37,99,235],.5]
  }
};
// Aurora blobs: [width %, height %, x %, y %]
var GT_AUR_GEO = [[38,45,8,4],[34,40,94,8],[40,45,80,98],[30,36,2,94]];
var GT_VAR = { panel:'--panel', card:'--card', header:'--header-bg', dlg:'--dlg-bg', border:'--border', sheen:'--glass-sheen', scrim:'--dlg-scrim' };

// t:1 = per theme (🎨). Alpha items take their default from GT_TH.
var GT_SECS = [
  { vi: 'Kính', en: 'Glass', items: [
    { k:'blur', vi:'Độ mờ kính (tab, popup, toast)', en:'Blur (tabs, popups, toast)', min:0, max:40, def:18, u:'px' },
    { k:'blurS', vi:'Độ mờ header / dialog', en:'Blur (header, dialogs)', min:0, max:60, def:28, u:'px' },
    { k:'sat', vi:'Độ bão hòa màu sau kính', en:'Saturation behind glass', min:100, max:250, step:5, def:170, u:'%' },
    { k:'panel', t:1, vi:'Độ đục khung (card lớn)', en:'Panel opacity (big cards)', min:0, max:100, u:'%' },
    { k:'card', t:1, vi:'Độ đục ô bên trong', en:'Inner box opacity', min:0, max:100, u:'%' },
    { k:'header', t:1, vi:'Độ đục header / thanh tab', en:'Header / tab bar opacity', min:0, max:100, u:'%' },
    { k:'dlg', t:1, vi:'Độ đục dialog / toast', en:'Dialog / toast opacity', min:0, max:100, u:'%' },
    { k:'border', t:1, vi:'Độ sáng viền kính', en:'Glass border', min:0, max:80, u:'%' },
    { k:'sheen', t:1, vi:'Vệt sáng chéo trên card', en:'Diagonal sheen', min:0, max:80, u:'%' }
  ]},
  { vi: 'Nền Aurora', en: 'Aurora backdrop', items: [
    { k:'aur', t:1, vi:'Cường độ màu nền', en:'Intensity', min:0, max:300, step:5, def:100, u:'%' },
    { k:'aurSize', t:1, vi:'Kích thước vệt màu', en:'Blob size', min:30, max:220, step:5, def:100, u:'%' },
    { k:'c1', t:1, type:'color', vi:'Màu 1 (trên trái)', en:'Colour 1 (top left)' },
    { k:'c2', t:1, type:'color', vi:'Màu 2 (trên phải)', en:'Colour 2 (top right)' },
    { k:'c3', t:1, type:'color', vi:'Màu 3 (dưới phải)', en:'Colour 3 (bottom right)' },
    { k:'c4', t:1, type:'color', vi:'Màu 4 (dưới trái)', en:'Colour 4 (bottom left)' },
    { k:'motion', type:'bool', def:false, vi:'Nền chuyển động', en:'Animated backdrop' },
    { k:'speed', vi:'Thời gian 1 chu kỳ chuyển động', en:'Animation cycle', min:6, max:120, def:40, u:'s' },
    { k:'grain', vi:'Hạt nhiễu (film grain)', en:'Film grain', min:0, max:30, def:0, u:'%' }
  ]},
  { vi: 'Soft UI', en: 'Soft UI', items: [
    { k:'radius', vi:'Bo góc', en:'Corner radius', min:0, max:28, def:14, u:'px' },
    { k:'shadow', vi:'Bóng đổ', en:'Shadow', min:0, max:250, step:5, def:100, u:'%' },
    { k:'glow', vi:'Phát sáng nút chính / tab', en:'Primary button / tab glow', min:0, max:250, step:5, def:100, u:'%' },
    { k:'lift', vi:'Nhấc nút khi rê chuột', en:'Hover lift', min:0, max:6, step:.5, def:1, u:'px' },
    { k:'ring', vi:'Viền sáng khi rê chuột vào card', en:'Card hover ring', min:0, max:4, step:.5, def:0, u:'px' }
  ]},
  { vi: 'Nền sau dialog', en: 'Dialog backdrop', items: [
    { k:'scrim', t:1, vi:'Độ tối nền sau dialog', en:'Backdrop dim', min:0, max:90, u:'%' },
    { k:'scrimBlur', vi:'Độ mờ nền sau dialog', en:'Backdrop blur', min:0, max:24, def:8, u:'px' }
  ]},
  { vi: 'So sánh', en: 'Compare', items: [
    { k:'off', type:'bool', def:false, vi:'Tắt Glass (xem giao diện cũ)', en:'Turn Glass off (old look)' }
  ]}
];
var GT_ITEM = {};
GT_SECS.forEach(function(sec){ sec.items.forEach(function(it){ GT_ITEM[it.k] = it; }); });

function gtTheme(){
  var t = document.documentElement.getAttribute('data-theme');
  return GT_TH[t] ? t : 'blue';
}
function gtDef(it, th){
  if(!it.t) return it.def;
  if(/^c[1-4]$/.test(it.k)) return GT_TH[th].c[+it.k.charAt(1) - 1];
  return GT_TH[th][it.k] ? GT_TH[th][it.k][1] : it.def;
}
// Clean any input (cloud data, drafts): known keys only, numbers clamped, colours #rrggbb, defaults dropped.
function gtNorm(raw){
  raw = raw && typeof raw === 'object' ? raw : {};
  var out = { all: {}, blue: {}, dark: {}, light: {} };
  Object.keys(GT_ITEM).forEach(function(k){
    var it = GT_ITEM[k];
    (it.t ? GT_THEMES : ['all']).forEach(function(sc){
      var src = raw[sc] && typeof raw[sc] === 'object' ? raw[sc] : {}, v = src[k], d = gtDef(it, sc === 'all' ? 'blue' : sc);
      if(v == null) return;
      if(it.type === 'bool') v = !!v;
      else if(it.type === 'color'){
        v = String(v).toLowerCase();
        if(!/^#[0-9a-f]{6}$/.test(v)) return;
      } else {
        v = +v;
        if(!isFinite(v)) return;
        var st = it.step || 1;
        v = Math.min(it.max, Math.max(it.min, Math.round(v / st) * st));
        v = +v.toFixed(2);
      }
      if(v !== d) out[sc][k] = v;
    });
  });
  return out;
}
function gtVal(cfg, k, th){
  var it = GT_ITEM[k], sc = it.t ? th : 'all';
  var v = cfg[sc] ? cfg[sc][k] : undefined;
  return v == null ? gtDef(it, th) : v;
}
function gtHex(h){ return [1, 3, 5].map(function(i){ return parseInt(h.substr(i, 2), 16); }); }
function gtN(x){ return +(+x).toFixed(3); }
function gtRgba(rgb, a){ return 'rgba(' + rgb.join(',') + ',' + gtN(Math.max(0, Math.min(1, a))) + ')'; }

function gtCss(cfg){
  var A = cfg.all, css = [], root = [];
  var V = function(k, th){ return gtVal(cfg, k, th || 'blue'); };
  var has = function(o, ks){ return ks.some(function(k){ return k in o; }); };
  if(has(A, ['blur', 'sat'])) root.push('--glass-blur:saturate(' + V('sat') + '%) blur(' + V('blur') + 'px)');
  if(has(A, ['blurS', 'sat'])) root.push('--glass-blur-strong:saturate(' + (V('sat') + 10) + '%) blur(' + V('blurS') + 'px)');
  if('radius' in A){
    var r = V('radius');
    root.push('--radius-sm:' + Math.round(r * 10 / 14) + 'px', '--radius:' + r + 'px', '--radius-lg:' + Math.round(r * 20 / 14) + 'px');
  }
  if('lift' in A) root.push('--glass-lift:' + V('lift') + 'px');
  if('ring' in A) root.push('--glass-card-ring:' + V('ring') + 'px');
  if('scrimBlur' in A) root.push('--glass-scrim-blur:' + V('scrimBlur') + 'px');
  if(root.length) css.push('html:root[data-theme]{' + root.join(';') + '}');

  GT_THEMES.forEach(function(th){
    var T = cfg[th], G = GT_TH[th], d = [];
    Object.keys(GT_VAR).forEach(function(k){
      if(k in T) d.push(GT_VAR[k] + ':' + gtRgba(G[k][0], T[k] / 100));
    });
    if(has(T, ['aur', 'aurSize', 'c1', 'c2', 'c3', 'c4'])){
      var kI = V('aur', th) / 100, z = V('aurSize', th) / 100;
      d.push('--aurora:' + GT_AUR_GEO.map(function(g, i){
        return 'radial-gradient(' + gtN(g[0] * z) + '% ' + gtN(g[1] * z) + '% at ' + g[2] + '% ' + g[3] + '%,' +
          gtRgba(gtHex(V('c' + (i + 1), th)), G.ca[i] * kI) + ',transparent 70%)';
      }).join(','));
    }
    if('shadow' in A){
      var s = A.shadow / 100, S = G.sh;
      d.push('--shadow-1:inset 0 1px 0 rgba(255,255,255,' + S.h1 + '),0 ' + gtN(10 * s) + 'px ' + gtN(30 * s) + 'px ' + gtN(S.s1 * s) + 'px ' + gtRgba(S.c, S.a1 * s));
      d.push('--shadow-2:inset 0 1px 0 rgba(255,255,255,' + S.h2 + '),0 ' + gtN(30 * s) + 'px ' + gtN(80 * s) + 'px ' + gtN(S.s2 * s) + 'px ' + gtRgba(S.c, S.a2 * s));
    }
    if('glow' in A){
      var g = A.glow / 100, sz = .5 + g / 2;
      d.push('--glow:0 ' + gtN(8 * sz) + 'px ' + gtN(22 * sz) + 'px ' + gtN(-6 * sz) + 'px ' + gtRgba(G.glow[0], G.glow[1] * g));
    }
    if(d.length) css.push('html:root[data-theme="' + th + '"]{' + d.join(';') + '}');
  });

  if(V('motion')){
    css.push('@media (prefers-reduced-motion:no-preference){html body::before{inset:-12%;animation:gtAurora ' + V('speed') + 's ease-in-out infinite alternate}}' +
      '@keyframes gtAurora{0%{transform:translate3d(0,0,0) rotate(0deg) scale(1)}' +
      '50%{transform:translate3d(4%,-3%,0) rotate(7deg) scale(1.08)}' +
      '100%{transform:translate3d(-4%,3%,0) rotate(-5deg) scale(1.02)}}');
  }
  if(V('grain') > 0){
    css.push('html body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:' + gtN(V('grain') / 100) + ';' +
      'background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'180\' height=\'180\'%3E%3Cfilter id=\'n\'%3E' +
      '%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E' +
      '%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")}');
  }
  return css.join('\n');
}

// Applies a config to the page (no saving). Returns the generated CSS.
function gtApply(cfg){
  var off = !!cfg.all.off, css = off ? '' : gtCss(cfg);
  var st = document.getElementById('pesGlassTune');
  if(!st){ st = document.createElement('style'); st.id = 'pesGlassTune'; document.head.appendChild(st); }
  if(st.textContent !== css) st.textContent = css;
  var link = document.querySelector('link[href*="assets/css/glass.css"]');
  if(link) link.disabled = off;
  else if(!off){
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'assets/css/glass.css?v=' + encodeURIComponent(window.__pesAssetV || Date.now());
    document.head.appendChild(link);
  }
  return css;
}
// Saved config → page + boot cache. Called from refreshAll (initial load, cloud refresh).
function gtApplySaved(){
  if(GT.open || typeof state === 'undefined' || !state) return;
  var cfg = gtNorm(state.glassUi), css = gtApply(cfg);
  try {
    if(css) localStorage.setItem('pesGlassCss', css); else localStorage.removeItem('pesGlassCss');
    if(cfg.all.off) localStorage.setItem('pesGlassOff', '1'); else localStorage.removeItem('pesGlassOff');
  } catch(_) {}
}

// ---- Panel ----
var GT = { open: false, saved: null, draft: null, side: 'right' };

function gtChanged(it, th){
  var sc = it.t ? th : 'all';
  return !!(GT.draft[sc] && it.k in GT.draft[sc]);
}
function gtFmt(it, v){ return (it.step && it.step < 1 ? (+v).toFixed(1) : v) + (it.u || ''); }
function gtDirty(){ return JSON.stringify(GT.draft) !== JSON.stringify(GT.saved); }

function gtRowHtml(it, th){
  var E = escapeHtml, v = gtVal(GT.draft, it.k, th), ch = gtChanged(it, th);
  var lab = '<span class="gt-lab">' + E(gtL(it.vi, it.en)) +
    (it.t ? ' <i class="gt-tag" title="' + E(gtL('Riêng cho theme đang chọn', 'Per theme')) + '">🎨</i>' : '') + '</span>';
  var ctl, inline = it.type === 'bool' || it.type === 'color';
  if(it.type === 'bool') ctl = '<input type="checkbox" data-gt-k="' + it.k + '"' + (v ? ' checked' : '') + '>';
  else if(it.type === 'color') ctl = '<input type="color" data-gt-k="' + it.k + '" value="' + E(v) + '">';
  else ctl = '<input type="range" data-gt-k="' + it.k + '" min="' + it.min + '" max="' + it.max + '" step="' + (it.step || 1) + '" value="' + v + '">' +
    '<output class="gt-val">' + E(gtFmt(it, v)) + '</output>';
  var rs = '<button type="button" class="gt-rs" data-gt-rs="' + it.k + '" title="' + E(gtL('Về mặc định', 'Back to default')) + '"' + (ch ? '' : ' hidden') + '>↺</button>';
  return inline
    ? '<label class="gt-row gt-inline' + (ch ? ' gt-ch' : '') + '" data-gt-row="' + it.k + '">' + lab + ctl + rs + '</label>'
    : '<div class="gt-row' + (ch ? ' gt-ch' : '') + '" data-gt-row="' + it.k + '">' + lab + ctl + rs + '</div>';
}

function gtRender(){
  var p = document.getElementById('gtPanel'); if(!p) return;
  var E = escapeHtml, th = gtTheme();
  var body = p.querySelector('.gt-body'), sc = body ? body.scrollTop : 0;
  p.classList.toggle('gt-left', GT.side === 'left');
  p.innerHTML =
    '<div class="gt-head"><b>🪟 Glass UI</b>' +
      '<span class="gt-ths">' + GT_THEMES.map(function(t){
        return '<button type="button" data-gt-theme="' + t + '"' + (t === th ? ' class="active"' : '') + ' title="Theme ' + t + '">' + GT_THEME_UI[t] + '</button>';
      }).join('') + '</span>' +
      '<button type="button" data-gt="side" title="' + E(gtL('Chuyển panel sang bên kia', 'Move panel to the other side')) + '">⇆</button>' +
      '<button type="button" data-gt="close" title="' + E(gtL('Đóng', 'Close')) + '">✕</button></div>' +
    '<p class="gt-note">' + E(gtL('Kéo để xem ngay. 🎨 = riêng theme ' + GT_THEME_UI[th] + ', còn lại dùng chung. Bấm Lưu để áp dụng cho mọi người.',
      'Changes preview live. 🎨 = only for theme ' + GT_THEME_UI[th] + ', the rest is shared. Save applies it for everyone.')) + '</p>' +
    '<div class="gt-body">' + GT_SECS.map(function(sec){
      return '<section class="gt-sec"><h5>' + E(gtL(sec.vi, sec.en)) + '</h5>' +
        sec.items.map(function(it){ return gtRowHtml(it, th); }).join('') + '</section>';
    }).join('') + '</div>' +
    '<div class="gt-foot">' +
      '<button type="button" data-gt="resetTheme" title="' + E(gtL('Đưa các mục 🎨 của theme này về mặc định', 'Reset the 🎨 items of this theme')) + '">↺ ' + GT_THEME_UI[th] + '</button>' +
      '<button type="button" data-gt="resetAll" title="' + E(gtL('Đưa tất cả về mặc định (mọi theme)', 'Reset everything (all themes)')) + '">↺ ' + E(gtL('Tất cả', 'All')) + '</button>' +
      '<button type="button" data-gt="copy" title="' + E(gtL('Copy cấu hình (JSON)', 'Copy settings (JSON)')) + '">📋</button>' +
      '<span class="gt-dirty"></span>' +
      '<button type="button" data-gt="cancel">' + E(gtL('Hủy', 'Cancel')) + '</button>' +
      '<button type="button" class="primary" data-gt="save">💾 ' + E(gtL('Lưu', 'Save')) + '</button></div>';
  p.querySelector('.gt-body').scrollTop = sc;
  gtSyncDirty();
}
function gtSyncDirty(){
  var p = document.getElementById('gtPanel'); if(!p) return;
  var dirty = gtDirty(), el = p.querySelector('.gt-dirty');
  if(el) el.textContent = dirty ? '● ' + gtL('chưa lưu', 'unsaved') : '';
  var sv = p.querySelector('[data-gt="save"]');
  if(sv) sv.disabled = !dirty;
}
// Update one row in place (no re-render: keeps the slider being dragged alive).
function gtSyncRow(k){
  var p = document.getElementById('gtPanel'); if(!p) return;
  var row = p.querySelector('[data-gt-row="' + k + '"]'), it = GT_ITEM[k], th = gtTheme(); if(!row) return;
  var ch = gtChanged(it, th), v = gtVal(GT.draft, k, th);
  row.classList.toggle('gt-ch', ch);
  var rs = row.querySelector('.gt-rs'); if(rs) rs.hidden = !ch;
  var out = row.querySelector('.gt-val'); if(out) out.textContent = gtFmt(it, v);
  var inp = row.querySelector('[data-gt-k]');
  if(inp && document.activeElement !== inp){
    if(it.type === 'bool') inp.checked = !!v; else inp.value = v;
  }
}
function gtSet(k, v){
  var it = GT_ITEM[k], sc = it.t ? gtTheme() : 'all', raw = JSON.parse(JSON.stringify(GT.draft));
  if(v === undefined) delete raw[sc][k]; else raw[sc][k] = v;
  GT.draft = gtNorm(raw);
  gtApply(GT.draft);
  gtSyncRow(k);
  gtSyncDirty();
}

function gtOpen(){
  if(typeof isAdminUser !== 'function' || !isAdminUser()){
    alert(gtL('Chỉ admin được chỉnh Glass UI.', 'Only admins can tune the Glass UI.'));
    return;
  }
  if(GT.open) return;
  GT.saved = gtNorm(state.glassUi);
  GT.draft = JSON.parse(JSON.stringify(GT.saved));
  GT.open = true;
  var p = document.createElement('div');
  p.id = 'gtPanel';
  p.className = 'gt-panel no-i18n';
  p.addEventListener('input', gtOnInput);
  p.addEventListener('change', gtOnInput);
  p.addEventListener('click', gtOnClick);
  document.body.appendChild(p);
  gtRender();
}
function gtClose(){
  GT.open = false;
  var p = document.getElementById('gtPanel');
  if(p && p.parentNode) p.parentNode.removeChild(p);
  gtApplySaved();
}
function gtOnInput(e){
  var el = e.target, k = el.getAttribute && el.getAttribute('data-gt-k');
  if(!k || !GT_ITEM[k]) return;
  var it = GT_ITEM[k];
  gtSet(k, it.type === 'bool' ? el.checked : it.type === 'color' ? el.value : +el.value);
}
function gtOnClick(e){
  var t = e.target.closest('button'); if(!t) return;
  var th = t.getAttribute('data-gt-theme');
  if(th){
    if(typeof applyTheme === 'function') applyTheme(th === 'light' ? 'white' : th, true);
    gtRender();
    return;
  }
  var rs = t.getAttribute('data-gt-rs');
  if(rs){ e.preventDefault(); gtSet(rs, undefined); return; }
  var a = t.getAttribute('data-gt');
  if(a === 'side'){ GT.side = GT.side === 'left' ? 'right' : 'left'; gtRender(); }
  else if(a === 'resetTheme'){
    var cur = gtTheme();
    GT.draft[cur] = {};
    gtApply(GT.draft); gtRender();
  }
  else if(a === 'resetAll'){
    GT.draft = gtNorm({});
    gtApply(GT.draft); gtRender();
  }
  else if(a === 'copy'){
    var txt = JSON.stringify(GT.draft, null, 2);
    var done = function(){ toast(gtL('Đã copy cấu hình', 'Settings copied')); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function(){ prompt('JSON', txt); });
    else prompt('JSON', txt);
  }
  else if(a === 'cancel' || a === 'close'){
    if(gtDirty() && !confirm(gtL('Bỏ các thay đổi chưa lưu?', 'Discard unsaved changes?'))) return;
    gtClose();
  }
  else if(a === 'save') gtSave();
}
function gtSave(){
  if(typeof isAdminUser !== 'function' || !isAdminUser()){ alert(gtL('Chỉ admin được lưu.', 'Only admins can save.')); return; }
  var cfg = gtNorm(GT.draft), empty = GT_THEMES.concat('all').every(function(sc){ return !Object.keys(cfg[sc]).length; });
  if(empty) delete state.glassUi; else state.glassUi = cfg;
  GT.saved = JSON.parse(JSON.stringify(cfg));
  GT.draft = JSON.parse(JSON.stringify(cfg));
  saveAll();
  // Refresh the boot cache right away (gtApplySaved skips while the panel is open).
  try {
    var css = cfg.all.off ? '' : gtCss(cfg);
    if(css) localStorage.setItem('pesGlassCss', css); else localStorage.removeItem('pesGlassCss');
    if(cfg.all.off) localStorage.setItem('pesGlassOff', '1'); else localStorage.removeItem('pesGlassOff');
  } catch(_) {}
  var cloud = typeof CloudSync !== 'undefined' && CloudSync.canPush();
  toast(cloud ? gtL('✅ Đã lưu Glass UI cho mọi người', '✅ Glass UI saved for everyone')
              : gtL('⚠️ Chỉ lưu trên máy này (chưa có Cloud Sync)', '⚠️ Saved on this device only (no Cloud Sync)'));
  gtSyncDirty();
  gtRender();
}

(function(){
  var btn = document.getElementById('btnGlassTune');
  if(btn) btn.addEventListener('click', gtOpen);
  // Theme switched from the header while the panel is open → show that theme's values.
  var sel = document.getElementById('themeSel');
  if(sel) sel.addEventListener('change', function(){ if(GT.open) setTimeout(gtRender, 0); });
})();
