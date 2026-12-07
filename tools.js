(function () {
  'use strict';
  var S = window.SteelSections;
  var profiles = window.STEEL_PROFILES;
  var $ = function (s) { return document.querySelector(s); };
  var copy = {
    ar: {
      uKg: 'كجم', uKgm: 'كجم/م', uM: 'م', uMm: 'مم', uT: 'طن', 
      tagline: 'أدوات', eyebrow: 'أدوات حسابية مساندة', title: 'الأدوات', lead: 'حوّل الوحدات، واعرف كم متر أو كم قضيب في وزن معيّن.',
      w2lTitle: 'من الوزن إلى الطول والعدد', w2lHint: 'اختر مقطعًا (أو اكتب كجم/م) وأدخل الوزن لتعرف الطول وعدد القضبان.',
      section: 'المقطع', sectionPh: 'مثل IPE 200 أو Ø16 مم', kgm: 'كجم لكل متر', weight: 'الوزن', unit: 'الوحدة', pieceLen: 'طول القطعة (م)',
      convTitle: 'تحويل الوحدات', convHint: 'اكتب القيمة فتظهر كل التحويلات فورًا.', quantity: 'الكمية', value: 'القيمة', from: 'من',
      idTitle: 'تعرّف على مقطع مجهول', idHint: 'أدخل الكجم/م، أو وزن عينة وطولها، وبُعدًا رئيسيًا إن عرفته (مثل الارتفاع أو القطر).', idKgm: 'كجم لكل متر', idSample: 'أو وزن العينة (كجم)', idSampleLen: 'طول العينة (م)', idDim: 'بُعد معروف (مم)', idNone: 'لا يوجد صنف مطابق ضمن هذا التفاوت. جرّب رفع التفاوت.', idNeed: 'أدخل كجم/م أو وزن العينة وطولها.', idDimHit: 'يطابق البُعد', boqTitle: 'استيراد جدول كميات', boqHint: 'الصق جدول Excel أو ارفع ملف PDF / Excel، ويحسب التطبيق الوزن الكلي تلقائيًا.', rcvTitle: 'تحقق من الاستلام', rcvHint: 'قارن وزن الميزان الفعلي بالوزن النظري واعرف إن كان ضمن التفاوت.', rcvPieces: 'عدد القطع', rcvLength: 'طول القطعة (م)', rcvMeasured: 'الوزن على الميزان', rcvTol: 'التفاوت المسموح %', rcvTheory: 'الوزن النظري', rcvDiff: 'الفرق', rcvPerPiece: 'متوسط القطعة', rcvOk: 'ضمن التفاوت المسموح', rcvOut: 'خارج التفاوت — راجع المورّد', rcvNeed: 'أدخل كجم/م وعدد القطع وطولها والوزن المقاس.', rLength: 'الطول الكلي', rBars6: 'قضبان 6 م', rBars12: 'قضبان 12 م', rPieces: 'قطع بالطول المحدد', rLeft: 'الباقي من آخر قطعة', rNeed: 'أدخل مقطعًا صالحًا أو كجم/م ووزنًا موجبًا.',
      full: 'كاملة', cat_weight: 'الوزن', cat_length: 'الطول', cat_linear: 'الوزن الخطي', cat_area: 'المساحة', cat_density: 'الكثافة', m: 'م', ft: 'قدم'
    },
    en: {
      uKg: 'kg', uKgm: 'kg/m', uM: 'm', uMm: 'mm', uT: 't', 
      tagline: 'Tools', eyebrow: 'Supporting calculation tools', title: 'Tools', lead: 'Convert units, and find how many metres or bars a given weight makes.',
      w2lTitle: 'Weight to length and count', w2lHint: 'Pick a section (or type kg/m) and enter a weight to get the length and bar count.',
      section: 'Section', sectionPh: 'e.g. IPE 200 or Ø16 mm', kgm: 'kg per metre', weight: 'Weight', unit: 'Unit', pieceLen: 'Piece length (m)',
      convTitle: 'Unit converter', convHint: 'Type a value and see every conversion instantly.', quantity: 'Quantity', value: 'Value', from: 'From',
      idTitle: 'Identify an unknown section', idHint: 'Enter kg/m, or a sample weight and its length, and a known main dimension if any (height or diameter).', idKgm: 'kg per metre', idSample: 'or sample weight (kg)', idSampleLen: 'Sample length (m)', idDim: 'Known dimension (mm)', idNone: 'No section matches within this tolerance. Try a larger tolerance.', idNeed: 'Enter kg/m, or a sample weight and length.', idDimHit: 'matches the dimension', boqTitle: 'Import a quantity table', boqHint: 'Paste an Excel table or upload a PDF / Excel file and get the total weight automatically.', rcvTitle: 'Delivery check', rcvHint: 'Compare the weighbridge weight with the theoretical weight and see if it is within tolerance.', rcvPieces: 'Number of pieces', rcvLength: 'Piece length (m)', rcvMeasured: 'Measured weight', rcvTol: 'Allowed tolerance %', rcvTheory: 'Theoretical weight', rcvDiff: 'Difference', rcvPerPiece: 'Average per piece', rcvOk: 'Within tolerance', rcvOut: 'Outside tolerance — check with the supplier', rcvNeed: 'Enter kg/m, piece count, length and measured weight.', rLength: 'Total length', rBars6: '6 m bars', rBars12: '12 m bars', rPieces: 'Pieces at the set length', rLeft: 'Left over on last piece', rNeed: 'Enter a valid section or kg/m and a positive weight.',
      full: 'full', cat_weight: 'Weight', cat_length: 'Length', cat_linear: 'Linear mass', cat_area: 'Area', cat_density: 'Density', m: 'm', ft: 'ft'
    }
  };
  var units = {
    weight: { kg: 1, g: 0.001, t: 1000, lb: 0.45359237, oz: 0.028349523125 },
    length: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048, yd: 0.9144 },
    linear: { 'kg/m': 1, 'lb/ft': 1.4881639, 'lb/yd': 0.49605464, 't/m': 1000 },
    area: { 'm²': 1, 'cm²': 0.0001, 'mm²': 0.000001, 'ft²': 0.09290304, 'in²': 0.00064516 },
    density: { 'kg/m³': 1, 'g/cm³': 1000, 'lb/ft³': 16.01846337 }
  };
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'ar' };
  var UNIT_AR = { kg: 'كجم', g: 'جم', t: 'طن', lb: 'رطل', oz: 'أونصة', mm: 'مم', cm: 'سم', m: 'م', in: 'بوصة', ft: 'قدم', yd: 'ياردة',
    'kg/m': 'كجم/م', 'lb/ft': 'رطل/قدم', 'lb/yd': 'رطل/ياردة', 't/m': 'طن/م', 'm²': 'م²', 'cm²': 'سم²', 'mm²': 'مم²', 'ft²': 'قدم²', 'in²': 'بوصة²',
    'kg/m³': 'كجم/م³', 'g/cm³': 'جم/سم³', 'lb/ft³': 'رطل/قدم³' };
  function unitLabel(u) { return state.lang === 'ar' ? UNIT_AR[u] || u : u; }
  function t(k) { return copy[state.lang][k] || k; }
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, d) { return Number.isFinite(v) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: d === undefined ? 3 : d }).format(v) : '—'; }
  function norm(v) { return String(v).toLowerCase().replace(/[×ø⌀]/g, function (c) { return c === '×' ? 'x' : 'ø'; }).replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim(); }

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
    document.title = (document.documentElement.lang === 'en' ? 'Metals Calculator' : 'حاسبة المعادن') + ' | ' + t('tagline');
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
