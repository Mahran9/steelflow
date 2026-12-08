(function () {
  'use strict';
  var S = window.SteelSections;
  var profiles = window.STEEL_PROFILES;
  var $ = function (s) { return document.querySelector(s); };
  var copy = {
    ar: {
      uKg: 'ظƒط¬ظ…', uKgm: 'ظƒط¬ظ…/ظ…', uM: 'ظ…', uMm: 'ظ…ظ…', uT: 'ط·ظ†', 
      tagline: 'ط£ط¯ظˆط§طھ', eyebrow: 'ط£ط¯ظˆط§طھ ط­ط³ط§ط¨ظٹط© ظ…ط³ط§ظ†ط¯ط©', title: 'ط§ظ„ط£ط¯ظˆط§طھ', lead: 'ط­ظˆظ‘ظ„ ط§ظ„ظˆط­ط¯ط§طھطŒ ظˆط§ط¹ط±ظپ ظƒظ… ظ…طھط± ط£ظˆ ظƒظ… ظ‚ط¶ظٹط¨ ظپظٹ ظˆط²ظ† ظ…ط¹ظٹظ‘ظ†.',
      w2lTitle: 'ظ…ظ† ط§ظ„ظˆط²ظ† ط¥ظ„ظ‰ ط§ظ„ط·ظˆظ„ ظˆط§ظ„ط¹ط¯ط¯', w2lHint: 'ط§ط®طھط± ظ…ظ‚ط·ط¹ظ‹ط§ (ط£ظˆ ط§ظƒطھط¨ ظƒط¬ظ…/ظ…) ظˆط£ط¯ط®ظ„ ط§ظ„ظˆط²ظ† ظ„طھط¹ط±ظپ ط§ظ„ط·ظˆظ„ ظˆط¹ط¯ط¯ ط§ظ„ظ‚ط¶ط¨ط§ظ†.',
      section: 'ط§ظ„ظ…ظ‚ط·ط¹', sectionPh: 'ظ…ط«ظ„ IPE 200 ط£ظˆ أک16 ظ…ظ…', kgm: 'ظƒط¬ظ… ظ„ظƒظ„ ظ…طھط±', weight: 'ط§ظ„ظˆط²ظ†', unit: 'ط§ظ„ظˆط­ط¯ط©', pieceLen: 'ط·ظˆظ„ ط§ظ„ظ‚ط·ط¹ط© (ظ…)',
      convTitle: 'طھط­ظˆظٹظ„ ط§ظ„ظˆط­ط¯ط§طھ', convHint: 'ط§ظƒطھط¨ ط§ظ„ظ‚ظٹظ…ط© ظپطھط¸ظ‡ط± ظƒظ„ ط§ظ„طھط­ظˆظٹظ„ط§طھ ظپظˆط±ظ‹ط§.', quantity: 'ط§ظ„ظƒظ…ظٹط©', value: 'ط§ظ„ظ‚ظٹظ…ط©', from: 'ظ…ظ†',
      idTitle: 'طھط¹ط±ظ‘ظپ ط¹ظ„ظ‰ ظ…ظ‚ط·ط¹ ظ…ط¬ظ‡ظˆظ„', idHint: 'ط£ط¯ط®ظ„ ط§ظ„ظƒط¬ظ…/ظ…طŒ ط£ظˆ ظˆط²ظ† ط¹ظٹظ†ط© ظˆط·ظˆظ„ظ‡ط§طŒ ظˆط¨ظڈط¹ط¯ظ‹ط§ ط±ط¦ظٹط³ظٹظ‹ط§ ط¥ظ† ط¹ط±ظپطھظ‡ (ظ…ط«ظ„ ط§ظ„ط§ط±طھظپط§ط¹ ط£ظˆ ط§ظ„ظ‚ط·ط±).', idKgm: 'ظƒط¬ظ… ظ„ظƒظ„ ظ…طھط±', idSample: 'ط£ظˆ ظˆط²ظ† ط§ظ„ط¹ظٹظ†ط© (ظƒط¬ظ…)', idSampleLen: 'ط·ظˆظ„ ط§ظ„ط¹ظٹظ†ط© (ظ…)', idDim: 'ط¨ظڈط¹ط¯ ظ…ط¹ط±ظˆظپ (ظ…ظ…)', idNone: 'ظ„ط§ ظٹظˆط¬ط¯ طµظ†ظپ ظ…ط·ط§ط¨ظ‚ ط¶ظ…ظ† ظ‡ط°ط§ ط§ظ„طھظپط§ظˆطھ. ط¬ط±ظ‘ط¨ ط±ظپط¹ ط§ظ„طھظپط§ظˆطھ.', idNeed: 'ط£ط¯ط®ظ„ ظƒط¬ظ…/ظ… ط£ظˆ ظˆط²ظ† ط§ظ„ط¹ظٹظ†ط© ظˆط·ظˆظ„ظ‡ط§.', idDimHit: 'ظٹط·ط§ط¨ظ‚ ط§ظ„ط¨ظڈط¹ط¯', boqTitle: 'ط§ط³طھظٹط±ط§ط¯ ط¬ط¯ظˆظ„ ظƒظ…ظٹط§طھ', boqHint: 'ط§ظ„طµظ‚ ط¬ط¯ظˆظ„ Excel ط£ظˆ ط§ط±ظپط¹ ظ…ظ„ظپ PDF / ExcelطŒ ظˆظٹط­ط³ط¨ ط§ظ„طھط·ط¨ظٹظ‚ ط§ظ„ظˆط²ظ† ط§ظ„ظƒظ„ظٹ طھظ„ظ‚ط§ط¦ظٹظ‹ط§.', rcvTitle: 'طھط­ظ‚ظ‚ ظ…ظ† ط§ظ„ط§ط³طھظ„ط§ظ…', rcvHint: 'ظ‚ط§ط±ظ† ظˆط²ظ† ط§ظ„ظ…ظٹط²ط§ظ† ط§ظ„ظپط¹ظ„ظٹ ط¨ط§ظ„ظˆط²ظ† ط§ظ„ظ†ط¸ط±ظٹ ظˆط§ط¹ط±ظپ ط¥ظ† ظƒط§ظ† ط¶ظ…ظ† ط§ظ„طھظپط§ظˆطھ.', rcvPieces: 'ط¹ط¯ط¯ ط§ظ„ظ‚ط·ط¹', rcvLength: 'ط·ظˆظ„ ط§ظ„ظ‚ط·ط¹ط© (ظ…)', rcvMeasured: 'ط§ظ„ظˆط²ظ† ط¹ظ„ظ‰ ط§ظ„ظ…ظٹط²ط§ظ†', rcvTol: 'ط§ظ„طھظپط§ظˆطھ ط§ظ„ظ…ط³ظ…ظˆط­ %', rcvTheory: 'ط§ظ„ظˆط²ظ† ط§ظ„ظ†ط¸ط±ظٹ', rcvDiff: 'ط§ظ„ظپط±ظ‚', rcvPerPiece: 'ظ…طھظˆط³ط· ط§ظ„ظ‚ط·ط¹ط©', rcvOk: 'ط¶ظ…ظ† ط§ظ„طھظپط§ظˆطھ ط§ظ„ظ…ط³ظ…ظˆط­', rcvOut: 'ط®ط§ط±ط¬ ط§ظ„طھظپط§ظˆطھ â€” ط±ط§ط¬ط¹ ط§ظ„ظ…ظˆط±ظ‘ط¯', rcvNeed: 'ط£ط¯ط®ظ„ ظƒط¬ظ…/ظ… ظˆط¹ط¯ط¯ ط§ظ„ظ‚ط·ط¹ ظˆط·ظˆظ„ظ‡ط§ ظˆط§ظ„ظˆط²ظ† ط§ظ„ظ…ظ‚ط§ط³.', rLength: 'ط§ظ„ط·ظˆظ„ ط§ظ„ظƒظ„ظٹ', rBars6: 'ظ‚ط¶ط¨ط§ظ† 6 ظ…', rBars12: 'ظ‚ط¶ط¨ط§ظ† 12 ظ…', rPieces: 'ظ‚ط·ط¹ ط¨ط§ظ„ط·ظˆظ„ ط§ظ„ظ…ط­ط¯ط¯', rLeft: 'ط§ظ„ط¨ط§ظ‚ظٹ ظ…ظ† ط¢ط®ط± ظ‚ط·ط¹ط©', rNeed: 'ط£ط¯ط®ظ„ ظ…ظ‚ط·ط¹ظ‹ط§ طµط§ظ„ط­ظ‹ط§ ط£ظˆ ظƒط¬ظ…/ظ… ظˆظˆط²ظ†ظ‹ط§ ظ…ظˆط¬ط¨ظ‹ط§.',
      full: 'ظƒط§ظ…ظ„ط©', cat_weight: 'ط§ظ„ظˆط²ظ†', cat_length: 'ط§ظ„ط·ظˆظ„', cat_linear: 'ط§ظ„ظˆط²ظ† ط§ظ„ط®ط·ظٹ', cat_area: 'ط§ظ„ظ…ط³ط§ط­ط©', cat_density: 'ط§ظ„ظƒط«ط§ظپط©', m: 'ظ…', ft: 'ظ‚ط¯ظ…'
    },
    en: {
      uKg: 'kg', uKgm: 'kg/m', uM: 'm', uMm: 'mm', uT: 't', 
      tagline: 'Tools', eyebrow: 'Supporting calculation tools', title: 'Tools', lead: 'Convert units, and find how many metres or bars a given weight makes.',
      w2lTitle: 'Weight to length and count', w2lHint: 'Pick a section (or type kg/m) and enter a weight to get the length and bar count.',
      section: 'Section', sectionPh: 'e.g. IPE 200 or أک16 mm', kgm: 'kg per metre', weight: 'Weight', unit: 'Unit', pieceLen: 'Piece length (m)',
      convTitle: 'Unit converter', convHint: 'Type a value and see every conversion instantly.', quantity: 'Quantity', value: 'Value', from: 'From',
      idTitle: 'Identify an unknown section', idHint: 'Enter kg/m, or a sample weight and its length, and a known main dimension if any (height or diameter).', idKgm: 'kg per metre', idSample: 'or sample weight (kg)', idSampleLen: 'Sample length (m)', idDim: 'Known dimension (mm)', idNone: 'No section matches within this tolerance. Try a larger tolerance.', idNeed: 'Enter kg/m, or a sample weight and length.', idDimHit: 'matches the dimension', boqTitle: 'Import a quantity table', boqHint: 'Paste an Excel table or upload a PDF / Excel file and get the total weight automatically.', rcvTitle: 'Delivery check', rcvHint: 'Compare the weighbridge weight with the theoretical weight and see if it is within tolerance.', rcvPieces: 'Number of pieces', rcvLength: 'Piece length (m)', rcvMeasured: 'Measured weight', rcvTol: 'Allowed tolerance %', rcvTheory: 'Theoretical weight', rcvDiff: 'Difference', rcvPerPiece: 'Average per piece', rcvOk: 'Within tolerance', rcvOut: 'Outside tolerance â€” check with the supplier', rcvNeed: 'Enter kg/m, piece count, length and measured weight.', rLength: 'Total length', rBars6: '6 m bars', rBars12: '12 m bars', rPieces: 'Pieces at the set length', rLeft: 'Left over on last piece', rNeed: 'Enter a valid section or kg/m and a positive weight.',
      full: 'full', cat_weight: 'Weight', cat_length: 'Length', cat_linear: 'Linear mass', cat_area: 'Area', cat_density: 'Density', m: 'm', ft: 'ft'
    }
  };
  var units = {
    weight: { kg: 1, g: 0.001, t: 1000, lb: 0.45359237, oz: 0.028349523125 },
    length: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048, yd: 0.9144 },
    linear: { 'kg/m': 1, 'lb/ft': 1.4881639, 'lb/yd': 0.49605464, 't/m': 1000 },
    area: { 'mآ²': 1, 'cmآ²': 0.0001, 'mmآ²': 0.000001, 'ftآ²': 0.09290304, 'inآ²': 0.00064516 },
    density: { 'kg/mآ³': 1, 'g/cmآ³': 1000, 'lb/ftآ³': 16.01846337 }
  };
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'ar' };
  var UNIT_AR = { kg: 'ظƒط¬ظ…', g: 'ط¬ظ…', t: 'ط·ظ†', lb: 'ط±ط·ظ„', oz: 'ط£ظˆظ†طµط©', mm: 'ظ…ظ…', cm: 'ط³ظ…', m: 'ظ…', in: 'ط¨ظˆطµط©', ft: 'ظ‚ط¯ظ…', yd: 'ظٹط§ط±ط¯ط©',
    'kg/m': 'ظƒط¬ظ…/ظ…', 'lb/ft': 'ط±ط·ظ„/ظ‚ط¯ظ…', 'lb/yd': 'ط±ط·ظ„/ظٹط§ط±ط¯ط©', 't/m': 'ط·ظ†/ظ…', 'mآ²': 'ظ…آ²', 'cmآ²': 'ط³ظ…آ²', 'mmآ²': 'ظ…ظ…آ²', 'ftآ²': 'ظ‚ط¯ظ…آ²', 'inآ²': 'ط¨ظˆطµط©آ²',
    'kg/mآ³': 'ظƒط¬ظ…/ظ…آ³', 'g/cmآ³': 'ط¬ظ…/ط³ظ…آ³', 'lb/ftآ³': 'ط±ط·ظ„/ظ‚ط¯ظ…آ³' };
  function unitLabel(u) { return state.lang === 'ar' ? UNIT_AR[u] || u : u; }
  function t(k) { return copy[state.lang][k] || k; }
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, d) { return Number.isFinite(v) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: d === undefined ? 3 : d }).format(v) : 'â€”'; }
  function norm(v) { return String(v).toLowerCase().replace(/[أ—أ¸âŒ€]/g, function (c) { return c === 'أ—' ? 'x' : 'أ¸'; }).replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim(); }

  function findProfile(text) {
    var q = norm(text);
    if (!q) return null;
    return profiles.find(function (p) { return norm(p.name) === q || p.id === text; }) || null;
  }

  function renderW2L() {
    var out = $('#w-out');
    var kgm = Number($('#w-kgm').value);
    var weightKg = Number($('#w-weight').value) * Number($('#w-unit').value);
    var piece = Number($('#w-piece').value);
    if (!(kgm > 0) || !(weightKg > 0)) { out.innerHTML = '<p class="muted">' + esc(t('rNeed')) + '</p>'; return; }
    var length = weightKg / kgm;
    var cards = [
      [t('rLength'), fmt(length, 2) + ' ' + t('m'), fmt(length / 0.3048, 1) + ' ' + t('ft')],
      [t('rBars6'), fmt(Math.floor(length / 6), 0) + ' ' + t('full'), fmt(length % 6, 2) + ' ' + t('m')],
      [t('rBars12'), fmt(Math.floor(length / 12), 0) + ' ' + t('full'), fmt(length % 12, 2) + ' ' + t('m')]
    ];
    if (piece > 0) cards.push([t('rPieces'), fmt(Math.floor(length / piece), 0), t('rLeft') + ': ' + fmt(length % piece, 2) + ' ' + t('m')]);
    out.innerHTML = cards.map(function (c) { return '<div class="detail"><span>' + esc(c[0]) + '</span><strong>' + esc(c[1]) + '</strong><small>' + esc(c[2]) + '</small></div>'; }).join('');
  }

  function renderRcv() {
    var out = $('#r-out');
    var kgm = Number($('#r-kgm').value), n = Number($('#r-pieces').value), len = Number($('#r-length').value);
    var measured = Number($('#r-measured').value) * Number($('#r-unit').value), tol = Number($('#r-tol').value);
    if (!(kgm > 0 && n > 0 && len > 0 && measured > 0)) { out.innerHTML = '<p class="muted">' + esc(t('rcvNeed')) + '</p>'; return; }
    var theory = kgm * len * n, diff = measured - theory, pct = diff / theory * 100;
    var ok = Math.abs(pct) <= (Number.isFinite(tol) ? tol : 5);
    out.innerHTML = [
      [t('rcvTheory'), fmt(theory, 1) + ' ' + t('uKg'), ''],
      [t('rcvDiff'), (diff > 0 ? '+' : '') + fmt(diff, 1) + ' ' + t('uKg'), (pct > 0 ? '+' : '') + fmt(pct, 2) + '%'],
      [t('rcvPerPiece'), fmt(measured / n, 2) + ' ' + t('uKg'), fmt(kgm * len, 2) + ' ' + t('uKg')]
    ].map(function (c) { return '<div class="detail"><span>' + esc(c[0]) + '</span><strong>' + esc(c[1]) + '</strong><small>' + esc(c[2]) + '</small></div>'; }).join('')
      + '<div class="verdict ' + (ok ? 'is-ok' : 'is-bad') + '">' + esc(t(ok ? 'rcvOk' : 'rcvOut')) + '</div>';
  }

  function renderId() {
    var out = $('#i-out');
    var kgm = Number($('#i-kgm').value);
    var w = Number($('#i-weight').value), l = Number($('#i-length').value);
    if (!(kgm > 0) && w > 0 && l > 0) kgm = w / l;
    var tol = Number($('#i-tol').value) || 5, dim = Number($('#i-dim').value);
    if (!(kgm > 0)) { out.innerHTML = '<p class="muted">' + esc(t('idNeed')) + '</p>'; return; }
    var list = profiles.map(function (p) {
      var kg = S.details(p).kgPerM;
      var tokens = String(p.dimensions || p.name).split(/[^0-9.]+/).filter(Boolean).map(Number);
      return { p: p, kg: kg, pct: (kg - kgm) / kgm * 100, hit: dim > 0 && tokens.indexOf(dim) !== -1 };
    }).filter(function (r) { return Math.abs(r.pct) <= tol; });
    if (dim > 0) {
      var hits = list.filter(function (r) { return r.hit; });
      if (hits.length) list = hits;
    }
    list.sort(function (a, b) { return Math.abs(a.pct) - Math.abs(b.pct); });
    out.innerHTML = list.length ? list.slice(0, 12).map(function (r) {
      var status = S.dataStatus(r.p);
      return '<div class="match"><strong>' + esc(window.steelProfileName(r.p.name, state.lang)) + '</strong><span>' + esc(fmt(r.kg, 2) + ' ' + t('uKgm')) + '</span><em class="' + (Math.abs(r.pct) < 1 ? 'up' : '') + '">'
        + (r.pct > 0 ? '+' : '') + esc(fmt(r.pct, 1)) + '%</em><i class="dot dot-' + status + '"></i>' + (r.hit ? '<small>' + esc(t('idDimHit')) + ' ' + dim + '</small>' : '') + '</div>';
    }).join('') : '<p class="muted">' + esc(t('idNone')) + '</p>';
  }

  function renderConv() {
    var kind = $('#c-kind').value, from = $('#c-from').value, value = Number($('#c-value').value);
    var table = units[kind];
    $('#c-out').innerHTML = Number.isFinite(value) ? Object.keys(table).filter(function (u) { return u !== from; }).map(function (u) {
      return '<div class="detail"><span>' + esc(unitLabel(u)) + '</span><strong>' + esc(fmt(value * table[from] / table[u], 6)) + '</strong></div>';
    }).join('') : '';
  }

  function fillFrom() {
    var kind = $('#c-kind').value;
    var keep = $('#c-from').value;
    $('#c-from').innerHTML = Object.keys(units[kind]).map(function (u) { return '<option value="' + esc(u) + '">' + esc(unitLabel(u)) + '</option>'; }).join('');
    if (units[kind][keep] !== undefined) $('#c-from').value = keep;
    renderConv();
  }

  function setLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('steelflow-language', lang); } catch (error) { /* ignore */ }
    document.title = (document.documentElement.lang === 'en' ? 'SteelFlow' : 'ط­ط§ط³ط¨ط© ط§ظ„ظ…ط¹ط§ط¯ظ†');
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (el) { el.textContent = t(el.dataset.copy); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy-placeholder]'), function (el) { el.placeholder = t(el.dataset.copyPlaceholder); });
    var kind = $('#c-kind').value || 'weight';
    $('#c-kind').innerHTML = Object.keys(units).map(function (k) { return '<option value="' + k + '">' + esc(t('cat_' + k)) + '</option>'; }).join('');
    $('#c-kind').value = kind;
    Array.prototype.forEach.call(document.querySelectorAll('option[data-unit]'), function (o) { o.textContent = unitLabel(o.dataset.unit); });
    if ($('#c-from').options.length) fillFrom();
    renderW2L(); renderRcv(); renderId(); renderConv();
    document.documentElement.classList.remove('i18n-pending');
  }

  $('#w-sections').innerHTML = profiles.map(function (p) { return '<option value="' + esc(p.name) + '">'; }).join('');
  $('#w-section').addEventListener('input', function (e) {
    var p = findProfile(e.target.value);
    if (p) { $('#w-kgm').value = String(Number(S.details(p).kgPerM.toFixed(3))); renderW2L(); }
  });
  ['#w-kgm', '#w-weight', '#w-unit', '#w-piece'].forEach(function (s) { $(s).addEventListener('input', renderW2L); });
  $('#r-section').addEventListener('input', function (e) {
    var p = findProfile(e.target.value);
    if (p) { $('#r-kgm').value = String(Number(S.details(p).kgPerM.toFixed(3))); renderRcv(); }
  });
  ['#r-kgm', '#r-pieces', '#r-length', '#r-measured', '#r-unit', '#r-tol'].forEach(function (s) { $(s).addEventListener('input', renderRcv); });
  ['#i-kgm', '#i-weight', '#i-length', '#i-dim', '#i-tol'].forEach(function (s) { $(s).addEventListener('input', renderId); });
  $('#c-kind').addEventListener('change', fillFrom);
  $('#c-from').addEventListener('change', renderConv);
  $('#c-value').addEventListener('input', renderConv);
  window.steelflowSetLanguage = setLanguage;

  var preset = new URLSearchParams(location.search).get('s');
  var profile = preset && profiles.find(function (p) { return p.id === preset; });
  setLanguage(state.lang);
  fillFrom();
  if (profile) {
    var kv = String(Number(S.details(profile).kgPerM.toFixed(3)));
    $('#w-section').value = profile.name; $('#w-kgm').value = kv; $('#r-section').value = profile.name; $('#r-kgm').value = kv; renderW2L(); renderRcv();
  }
  if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./service-worker.js').catch(function () {});
})();

