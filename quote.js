(function () {
  'use strict';
  var $ = function (selector) { return document.querySelector(selector); };
  var copy = {
    ar: {
      tagline: 'عرض السعر', back: 'رجوع للحاسبة', title: 'عرض سعر',
      hint: 'الهامش يُدمج في سعر الكيلو ولا يظهر للعميل. عدّل أسعار التكلفة في عمود "التكلفة" ثم اطبع أو صدّر.',
      project: 'المشروع', client: 'اسم العميل', quoteNo: 'رقم العرض', date: 'التاريخ', validDays: 'صلاحية العرض (يوم)',
      currency: 'العملة', margin: 'هامش الربح %', discount: 'خصم %', vat: 'ضريبة القيمة المضافة %',
      company: 'بيانات شركتك (تظهر أعلى العرض)', companyName: 'اسم الشركة', phone: 'الهاتف', email: 'البريد',
      vatNo: 'الرقم الضريبي', address: 'العنوان', notes: 'ملاحظات وشروط', print: 'طباعة / حفظ PDF',
      xlsx: 'تصدير Excel', addItems: 'إضافة بنود', costCol: 'التكلفة / كجم',
      warnUnpriced: '{n} بنود بلا سعر ولن تُحسب في الإجمالي. أدخل سعر التكلفة في العمود الأخير من الجدول.',
      warnEmpty: 'لا توجد بنود في هذا المشروع. أضف بنوداً من الحاسبة أو من حاسبة التقطيع.', saveError: 'تعذر الحفظ على هذا الجهاز.',
      docTitle: 'عرض سعر', docQuoteNo: 'رقم العرض', docClient: 'العميل', colDesc: 'البيان', colWeight: 'الوزن (كجم)', colPrice: 'سعر الكيلو', colTotal: 'الإجمالي',
      subtotal: 'المجموع', discountRow: 'خصم', vatRow: 'ضريبة القيمة المضافة', grand: 'الإجمالي النهائي', totalWeight: 'إجمالي الوزن', totalWeightKg: 'إجمالي الوزن (كجم)',
      docVatNo: 'الرقم الضريبي', valid: 'هذا العرض صالح لمدة {n} يوماً من تاريخه.', validShort: 'صالح لمدة {n} يوماً', notesRow: 'ملاحظات', file: 'عرض سعر',
      kg: 'كجم', m: 'م', mm: 'مم', sheet: 'عرض سعر'
    },
    en: {
      tagline: 'Quotation', back: 'Back to calculator', title: 'Quotation',
      hint: 'The margin is built into the price per kg and is not shown to the client. Edit the cost prices in the "Cost" column, then print or export.',
      project: 'Project', client: 'Client name', quoteNo: 'Quote number', date: 'Date', validDays: 'Valid for (days)',
      currency: 'Currency', margin: 'Profit margin %', discount: 'Discount %', vat: 'VAT %',
      company: 'Your company details (shown at the top)', companyName: 'Company name', phone: 'Phone', email: 'Email',
      vatNo: 'VAT number', address: 'Address', notes: 'Notes and terms', print: 'Print / save PDF',
      xlsx: 'Export Excel', addItems: 'Add items', costCol: 'Cost / kg',
      warnUnpriced: '{n} item(s) have no price and are not in the total. Enter the cost price in the last column of the table.',
      warnEmpty: 'This project has no items. Add items from the calculator or the cutting calculator.', saveError: 'Unable to save on this device.',
      docTitle: 'Quotation', docQuoteNo: 'Quote No.', docClient: 'Client', colDesc: 'Description', colWeight: 'Weight (kg)', colPrice: 'Price / kg', colTotal: 'Total',
      subtotal: 'Subtotal', discountRow: 'Discount', vatRow: 'VAT', grand: 'Grand total', totalWeight: 'Total weight', totalWeightKg: 'Total weight (kg)',
      docVatNo: 'VAT No.', valid: 'This quotation is valid for {n} days from its date.', validShort: 'Valid for {n} days', notesRow: 'Notes', file: 'Quotation',
      kg: 'kg', m: 'm', mm: 'mm', sheet: 'Quotation'
    }
  };
  var categories = { plate: ['صفيحة', 'Plate'], tube: ['مقطع مجوف', 'Hollow section'], pipe: ['ماسورة', 'Pipe'],
    roundBar: ['سيخ دائري', 'Round bar'], angle: ['زاوية', 'Angle'], channel: ['قناة', 'Channel'] };
  var profiles = Object.create(null);
  (window.STEEL_PROFILES || []).forEach(function (profile) { profiles[profile.id] = profile; });
  var state = { language: document.documentElement.lang === 'en' ? 'en' : 'ar', store: null, company: null };

  function t(key) { return copy[state.language][key] || copy.en[key] || key; }
  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function fmt(value, digits) { return new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value); }
  function n(value) { return String(+Number(value).toFixed(2)); }
  function project() { return SteelStore.active(state.store); }
  function save() { if (!SteelStore.save(state.store)) toast(t('saveError')); }
  function toast(message) {
    var el = $('#toast'); el.textContent = message; el.classList.add('is-visible');
    setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  }

  function itemName(item) {
    if (item.type === 'profile') return profiles[item.profileId] ? window.steelProfileName(profiles[item.profileId].name, state.language) : String(item.profileId || '');
    var c = categories[item.type], ar = state.language === 'ar';
    var m = { stainless: ['ستانلس', 'Stainless'], aluminum: ['ألمنيوم', 'Aluminium'], copper: ['نحاس', 'Copper'], brass: ['براص', 'Brass'], bronze: ['برونز', 'Bronze'] }[item.material];
    return (c ? c[ar ? 0 : 1] : item.type) + (m ? ' (' + m[ar ? 0 : 1] + ')' : '');
  }
  function describe(item) {
    var mm = ' ' + t('mm'), run = n(item.lengthM) + ' ' + t('m') + ' × ' + n(item.quantity);
    switch (item.type) {
      case 'plate': return n(item.widthMm) + '×' + n(item.lengthMm) + '×' + n(item.thicknessMm) + mm + ' × ' + n(item.quantity);
      case 'tube': return n(item.widthMm) + '×' + n(item.heightMm) + '×' + n(item.thicknessMm) + mm + ' · ' + run;
      case 'pipe': return 'Ø' + n(item.diameterMm) + '×' + n(item.thicknessMm) + mm + ' · ' + run;
      case 'roundBar': return 'Ø' + n(item.diameterMm) + mm + ' · ' + run;
      case 'angle': return n(item.legAMm) + '×' + n(item.legBMm) + '×' + n(item.thicknessMm) + mm + ' · ' + run;
      case 'channel': return n(item.heightMm) + '×' + n(item.widthMm) + '×' + n(item.webThicknessMm) + '/' + n(item.flangeThicknessMm) + mm + ' · ' + run;
      default: return run;
    }
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  function ensureDefaults() {
    var p = project();
    if (!p.quoteDate) p.quoteDate = today();
    if (!p.quoteNo) p.quoteNo = 'Q-' + p.quoteDate.replace(/-/g, '') + '-' + String(state.store.projects.indexOf(p) + 1).padStart(2, '0');
  }

  function buildTable() {
    var p = project();
    $('#d-lines').innerHTML = p.items.map(function (item, index) {
      return '<tr data-id="' + esc(item.id) + '"><td>' + (index + 1) + '</td><td><strong>' + esc(itemName(item)) + '</strong><small>' + esc(describe(item))
        + '</small></td><td class="num">' + fmt(item.kilograms, 1) + '</td><td class="num" data-sell></td><td class="num" data-total></td>'
        + '<td class="no-print"><input type="number" min="0" step="any" inputmode="decimal" data-cost="' + esc(item.id) + '" value="'
        + (item.pricePerKg || '') + '" aria-label="' + esc(t('costCol') + ' ' + itemName(item)) + '"></td></tr>';
    }).join('');
    refresh();
  }

  function refresh() {
    var p = project(), q = SteelStore.computeQuote(p);
    q.lines.forEach(function (line) {
      var row = $('#d-lines').querySelector('tr[data-id="' + CSS.escape(line.item.id) + '"]');
      if (!row) return;
      row.classList.toggle('unpriced', !line.priced);
      row.querySelector('[data-sell]').textContent = line.priced ? fmt(line.sellUnit, 3) : '—';
      row.querySelector('[data-total]').textContent = line.priced ? fmt(line.total, 2) : '—';
    });
    document.querySelectorAll('.cur-code').forEach(function (el) { el.textContent = p.currency; });
    var rows = [row(t('subtotal'), q.subtotal)];
    if (p.discount > 0) rows.push(row(t('discountRow') + ' (' + n(p.discount) + '%)', -q.discount));
    if (p.vat > 0) rows.push(row(t('vatRow') + ' (' + n(p.vat) + '%)', q.vat));
    rows.push(row(t('grand'), q.grand, 'grand'));
    rows.push('<tr><td colspan="4" class="label">' + esc(t('totalWeight')) + '</td><td class="num">' + fmt(q.totalKg, 1) + ' ' + esc(t('kg')) + '</td><td class="no-print"></td></tr>');
    $('#d-totals').innerHTML = rows.join('');
    function row(label, value, cls) {
      return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td colspan="4" class="label">' + label + '</td><td class="num">' + fmt(value, 2) + ' ' + p.currency + '</td><td class="no-print"></td></tr>';
    }
    var warning = $('#quote-warning');
    warning.hidden = !(q.unpriced || !p.items.length);
    warning.textContent = !p.items.length ? t('warnEmpty') : t('warnUnpriced').replace('{n}', q.unpriced);
  }

  function refreshHeader() {
    var p = project(), c = state.company;
    $('#d-company').textContent = c.name;
    $('#d-contact').textContent = [c.address, [c.phone, c.email].filter(Boolean).join('  ·  '), c.vatNo ? t('docVatNo') + ': ' + c.vatNo : ''].filter(Boolean).join('\n');
    $('#d-quoteNo').textContent = p.quoteNo;
    $('#d-date').textContent = p.quoteDate;
    $('#d-client').textContent = p.client || '—';
    $('#d-project').textContent = p.name;
    $('#d-valid').textContent = p.validDays ? t('valid').replace('{n}', p.validDays) : '';
    $('#d-notes').hidden = !p.notes;
    $('#d-notes').textContent = p.notes;
  }

  function fillForm() {
    var p = project();
    $('#f-client').value = p.client; $('#f-quoteNo').value = p.quoteNo; $('#f-quoteDate').value = p.quoteDate;
    $('#f-validDays').value = p.validDays; $('#f-currency').value = p.currency; $('#f-margin').value = p.margin;
    $('#f-discount').value = p.discount; $('#f-vat').value = p.vat; $('#f-notes').value = p.notes;
    ['name', 'phone', 'email', 'vatNo', 'address'].forEach(function (key) { $('#c-' + key).value = state.company[key]; });
    $('.company-box').open = !state.company.name;
    $('#project-pick').innerHTML = state.store.projects.map(function (item) {
      return '<option value="' + esc(item.id) + '"' + (item.id === p.id ? ' selected' : '') + '>' + esc(item.name) + '</option>';
    }).join('');
  }

  function bindProject(id, key, parse) {
    $(id).addEventListener('input', function (event) {
      project()[key] = parse(event.target.value);
      save(); refreshHeader(); refresh();
    });
  }
  function number(min, max, fallback) {
    return function (value) { var v = Number(value); return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback; };
  }

  function setLanguage(language) {
    state.language = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = (document.documentElement.lang === 'en' ? 'Metals Calculator' : 'حاسبة المعادن') + ' | ' + t('title');
    document.querySelectorAll('[data-copy]').forEach(function (el) { el.textContent = t(el.dataset.copy); });
    document.querySelectorAll('[data-copy-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.copyAria)); });
    try { localStorage.setItem('steelflow-language', language); } catch (error) { console.error('Unable to save language:', error); }
    if (state.store) { refreshHeader(); buildTable(); }
    document.documentElement.classList.remove('i18n-pending');
  }

  function fileBase() {
    var name = (project().client || project().name).replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) || 'SteelFlow';
    return t('file') + ' ' + name;
  }

  function exportXlsx() {
    var p = project(), c = state.company, q = SteelStore.computeQuote(p), cur = p.currency, rows = [], merges = [];
    var contact = [c.address, c.phone, c.email, c.vatNo ? t('docVatNo') + ': ' + c.vatNo : ''].filter(Boolean).join('  |  ');
    rows.push([{ v: c.name || 'SteelFlow', s: 7 }]);
    if (contact) { rows.push([contact]); merges.push('A' + rows.length + ':E' + rows.length); }
    rows.push([{ v: t('docTitle'), s: 1 }]);
    rows.push([{ v: t('docQuoteNo'), s: 8 }, { v: p.quoteNo, s: 6 }, { v: t('date'), s: 8 }, { v: p.quoteDate, s: 6 }]);
    rows.push([{ v: t('docClient'), s: 8 }, { v: p.client || '-', s: 6 }, { v: t('project'), s: 8 }, { v: p.name, s: 6 }]);
    rows.push([{ v: '#', s: 2 }, { v: t('colDesc'), s: 2 }, { v: t('colWeight'), s: 2 },
      { v: t('colPrice') + ' (' + cur + ')', s: 2 }, { v: t('colTotal') + ' (' + cur + ')', s: 2 }]);
    var first = rows.length + 1;
    q.lines.forEach(function (line, index) {
      var r = rows.length + 1;
      rows.push([{ v: index + 1, s: 6 }, { v: itemName(line.item) + ' — ' + describe(line.item), s: 6 }, { v: line.kg, s: 5 }, { v: line.sellUnit, s: 5 },
        { v: line.total, f: 'ROUND(C' + r + '*D' + r + ',2)', s: 3 }]);
    });
    var last = rows.length;
    function label(text) { return [{ v: text, s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }]; }
    function addTotal(text, cell) { rows.push(label(text).concat([cell])); merges.push('A' + rows.length + ':D' + rows.length); return rows.length; }
    rows.push([{ v: '', s: 6 }, { v: t('totalWeightKg'), s: 8 }, { v: q.totalKg, f: 'SUM(C' + first + ':C' + last + ')', s: 5 }, { v: '', s: 6 }, { v: '', s: 6 }]);
    var sub = addTotal(t('subtotal'), { v: q.subtotal, f: 'SUM(E' + first + ':E' + last + ')', s: 4 });
    var disc = 0, vat = 0;
    if (p.discount > 0) disc = addTotal(t('discountRow') + ' (' + n(p.discount) + '%)', { v: q.discount, f: 'ROUND(E' + sub + '*' + p.discount + '/100,2)', s: 3 });
    if (p.vat > 0) vat = addTotal(t('vatRow') + ' (' + n(p.vat) + '%)', { v: q.vat, f: 'ROUND((E' + sub + (disc ? '-E' + disc : '') + ')*' + p.vat + '/100,2)', s: 3 });
    addTotal(t('grand') + ' (' + cur + ')', { v: q.grand, f: 'E' + sub + (disc ? '-E' + disc : '') + (vat ? '+E' + vat : ''), s: 4 });
    if (p.validDays) { rows.push([{ v: t('validShort').replace('{n}', p.validDays) }]); merges.push('A' + rows.length + ':E' + rows.length); }
    if (p.notes) { rows.push([{ v: t('notesRow') + ': ' + p.notes, s: 6 }]); merges.push('A' + rows.length + ':E' + rows.length); }
    var bytes = SteelXlsx.build(rows, { sheetName: t('sheet'), rtl: state.language === 'ar', widths: [6, 48, 18, 22, 20], merges: merges });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    // Browsers drop non-ASCII download names (the file would lose its .xlsx extension), so use a Latin name.
    var latin = (p.client || '').replace(/[^\x20-\x7E]+/g, ' ').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 50);
    link.download = 'Quotation-' + (latin || p.quoteNo || 'SteelFlow') + '.xlsx';
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
  }

  function initialize() {
    state.store = SteelStore.load();
    state.company = SteelStore.loadCompany();
    ensureDefaults();
    fillForm(); refreshHeader(); buildTable();
    bindProject('#f-client', 'client', function (v) { return v.slice(0, 80); });
    bindProject('#f-quoteNo', 'quoteNo', function (v) { return v.slice(0, 30); });
    bindProject('#f-quoteDate', 'quoteDate', function (v) { return v; });
    bindProject('#f-validDays', 'validDays', function (v) { return Math.round(number(0, 365, 15)(v)); });
    bindProject('#f-margin', 'margin', number(0, 500, 0));
    bindProject('#f-discount', 'discount', number(0, 100, 0));
    bindProject('#f-vat', 'vat', number(0, 100, 15));
    bindProject('#f-notes', 'notes', function (v) { return v.slice(0, 600); });
    $('#f-currency').addEventListener('change', function (event) { project().currency = event.target.value; save(); refresh(); });
    ['name', 'phone', 'email', 'vatNo', 'address'].forEach(function (key) {
      $('#c-' + key).addEventListener('input', function (event) {
        state.company[key] = event.target.value; SteelStore.saveCompany(state.company); refreshHeader();
      });
    });
    $('#project-pick').addEventListener('change', function (event) {
      state.store.active = event.target.value; ensureDefaults(); save(); fillForm(); refreshHeader(); buildTable();
    });
    $('#d-lines').addEventListener('input', function (event) {
      var input = event.target.closest('[data-cost]');
      if (!input) return;
      var item = project().items.filter(function (i) { return i.id === input.dataset.cost; })[0];
      if (!item) return;
      var value = Number(input.value);
      if (Number.isFinite(value) && value > 0) item.pricePerKg = value; else delete item.pricePerKg;
      save(); refresh();
    });
    $('#print-quote').addEventListener('click', function () {
      var previous = document.title; document.title = fileBase();
      window.addEventListener('afterprint', function restore() { document.title = previous; window.removeEventListener('afterprint', restore); });
      window.print();
    });
    $('#export-xlsx').addEventListener('click', exportXlsx);
    window.steelflowSetLanguage = setLanguage;
    setLanguage(state.language);
    if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./service-worker.js').catch(function (e) { console.error('Service worker registration failed:', e); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize); else initialize();
})();
