(function () {
  'use strict';

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var profiles = window.STEEL_PROFILES;
  var savedLanguage = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  try {
    var preference = localStorage.getItem('steelflow-language');
    if (preference === 'ar' || preference === 'en') savedLanguage = preference;
  } catch (error) {
    console.error('Unable to restore SteelFlow language preference:', error);
  }
  var state = { language: savedLanguage, selected: [], requestId: 0 };
  var copy = {
    en: {
      uKg: 'kg', uKgm: 'kg/m', uM: 'm', uMm: 'mm', uT: 't', 
      kgm: 'kg/m',
      tagline: 'Metal weights & prices', back: 'Back to weight calculator', eyebrow: 'Supplier price comparison',
      title: 'Compare metal prices.', lead: 'Choose the sections you need and compare the prices you saved from your suppliers. Every price shows who it came from and when.',
      policyTitle: 'No invented or estimated offers',
      policyText: 'The app never invents prices. Prices you enter are labelled as your own entries; live supplier prices appear only when a verified source is connected. Shipping and taxes are not added.',
      selectionTitle: 'Choose sections and quantity', selectionHint: 'Only exact catalogue sections can be matched to supplier offers.',
      curUSD: 'USD — US Dollar', curSAR: 'SAR — Saudi Riyal', curEUR: 'EUR — Euro', curCNY: 'CNY — Chinese Yuan',
      marketLabel: 'Supplier market', marketGcc: 'Saudi Arabia & GCC', marketEurope: 'Europe', marketUs: 'United States',
      marketChina: 'China', marketWorldwide: 'Worldwide', currencyLabel: 'Display currency', profileLabel: 'Search the steel catalogue',
      profilePlaceholder: 'Search, e.g. HEA 200 or HW 300', profileSelect: 'Matching steel sections',
      addSection: 'Add section', selectedTitle: 'Selected for comparison', emptySelection: 'No sections selected yet.',
      quantityLabel: 'Order quantity (tonnes)', remove: 'Remove', compareButton: 'Compare prices',
      serviceSetup: 'Compare uses the prices you saved below. Live supplier prices are not connected.',
      chooseProfile: 'Choose a catalogue section first.', duplicateProfile: 'That section is already selected.',
      maxSections: 'Compare up to 20 sections at a time.', invalidQuantity: 'Enter an order quantity greater than zero.',
      apiNotConfigured: 'The price service is not connected. No live prices have been requested or displayed.',
      loading: 'Checking configured suppliers for published prices…',
      requestFailed: 'Unable to retrieve verified prices right now. Please try again later.',
      noResults: 'No matching catalogue sections.', resultsTitle: 'Supplier results',
      resultsHint: 'Each offer includes its source and last verified price date.',
      noSuppliers: 'No verified suppliers are configured for this market yet.',
      noMatchingOffer: 'No matching published price; contact the supplier for a quote.',
      quote: 'Request a quote', priceDate: 'Price date', lastChecked: 'Checked',
      perKg: 'per kg', orderMass: 'Requested mass', source: 'Source', supplierType: 'Supplier type',
      convertedUsing: 'Converted using {provider}; rate date: {date}',
      factory: 'Factory website', manufacturer_store: 'Manufacturer store',
      authorized_distributor: 'Authorized distributor', marketplace: 'Marketplace seller',
      market: 'Market', sourceLink: 'Open supplier source', fxNote: 'Converted using {provider}; rate date: {date}.',
      originalPrice: 'Supplier-listed price', stalePrice: 'Price validity could not be confirmed; treat as indicative only.',
      invalidResponse: 'The supplier service returned an invalid response. Prices were hidden.',
      quantityTooLarge: 'Maximum order quantity per section is 10,000 tonnes.',
      manualTitle: 'Your supplier prices', manualHint: 'Enter prices you received from suppliers. They stay on this device and are always labelled as your own entries.',
      manualSupplier: 'Supplier name', manualPrice: 'Price per kg', manualCurrency: 'Currency',
      manualSave: 'Save price for the section selected above', manualEmpty: 'No saved prices yet.',
      manualExport: 'Export CSV', manualImport: 'Import CSV', manualClear: 'Clear all',
      manualSaved: 'Price saved.', manualNeedSection: 'Choose a section in the catalogue list first.',
      manualNeedSupplier: 'Enter the supplier name.', manualNeedPrice: 'Enter a price greater than zero.',
      manualImported: 'Imported {n} prices; skipped {s}.', manualClearConfirm: 'Delete all saved supplier prices?',
      manualOwn: 'Your own entry', manualEntered: 'Entered', manualTotal: 'Estimated total', manualLowest: 'Lowest',
      manualNoFx: 'Prices in different currencies are not converted or ranked against each other.',
      noManualPrices: 'No prices to compare yet. Save supplier prices above, then compare.',
      saveError: 'Unable to save on this device.', privacyLink: 'Privacy policy',
      originRejected: 'This app is not authorised to use the price service. Check the service configuration.',
      frequencyDaily: 'updated daily', frequencyWeekly: 'updated weekly', frequencyMonthly: 'updated monthly',
      footer: '· supplier price comparison',
      footerNote: 'Your entries are labelled · live prices only from verified sources'
    },
    ar: {
      uKg: 'كجم', uKgm: 'كجم/م', uM: 'م', uMm: 'مم', uT: 'طن', 
      kgm: 'كجم/م',
      tagline: 'أوزان وأسعار المعادن', back: 'العودة لحاسبة الأوزان', eyebrow: 'مقارنة أسعار الموردين',
      title: 'قارن أسعار المعادن.', lead: 'اختر المقاطع المطلوبة وقارن الأسعار التي حفظتها من مورديك. يظهر لكل سعر مصدره وتاريخه.',
      policyTitle: 'لا أسعار مخمّنة أو تقديرية',
      policyText: 'لا يخمّن التطبيق أي سعر. الأسعار التي تدخلها تظهر كأسعار أدخلتها أنت، وأسعار الموردين المباشرة لا تظهر إلا عند ربط مصدر موثق. لا تُضاف تكلفة الشحن والضرائب.',
      selectionTitle: 'اختر المقاطع والكمية', selectionHint: 'تتم المطابقة مع عروض الموردين للمقاسات القياسية المطابقة فقط.',
      curUSD: 'USD — دولار أمريكي', curSAR: 'SAR — ريال سعودي', curEUR: 'EUR — يورو', curCNY: 'CNY — يوان صيني',
      marketLabel: 'سوق المورد', marketGcc: 'السعودية والخليج', marketEurope: 'أوروبا', marketUs: 'الولايات المتحدة',
      marketChina: 'الصين', marketWorldwide: 'دولي', currencyLabel: 'عملة العرض', profileLabel: 'ابحث في كتالوج الحديد',
      profilePlaceholder: 'مثال: HEA 200 أو HW 300', profileSelect: 'المقاطع المطابقة',
      addSection: 'أضف المقطع', selectedTitle: 'المقاطع المختارة للمقارنة', emptySelection: 'لم تختر أي مقطع بعد.',
      quantityLabel: 'كمية الطلب (طن)', remove: 'حذف', compareButton: 'قارن الأسعار',
      serviceSetup: 'تستخدم المقارنة الأسعار التي حفظتها أدناه. أسعار الموردين المباشرة غير مربوطة.',
      chooseProfile: 'اختر مقطعًا قياسيًا أولًا.', duplicateProfile: 'هذا المقطع مضاف مسبقًا.',
      maxSections: 'يمكن مقارنة 20 مقطعًا كحد أقصى في المرة الواحدة.', invalidQuantity: 'أدخل كمية طلب أكبر من صفر.',
      apiNotConfigured: 'خدمة الأسعار غير متصلة؛ لم يُطلب أو يُعرض أي سعر مباشر.',
      loading: 'جارٍ التحقق من الأسعار المنشورة لدى الموردين المهيئين…',
      requestFailed: 'تعذر جلب الأسعار الموثقة الآن. حاول مرة أخرى لاحقًا.',
      noResults: 'لا توجد مقاطع مطابقة.', resultsTitle: 'نتائج الموردين',
      resultsHint: 'يتضمن كل عرض مصدره وتاريخ آخر تحقق من السعر.',
      noSuppliers: 'لا يوجد موردون موثقون مهيؤون لهذا السوق بعد.',
      noMatchingOffer: 'لا يوجد سعر منشور مطابق؛ تواصل مع المورد لطلب عرض سعر.',
      quote: 'اطلب عرض سعر', priceDate: 'تاريخ السعر', lastChecked: 'آخر تحقق',
      perKg: 'لكل كجم', orderMass: 'الكمية المطلوبة', source: 'المصدر', supplierType: 'نوع المورد',
      convertedUsing: 'تم التحويل عبر {provider}؛ تاريخ سعر الصرف: {date}',
      factory: 'موقع مصنع', manufacturer_store: 'متجر المصنع',
      authorized_distributor: 'موزع معتمد', marketplace: 'بائع في منصة',
      market: 'السوق', sourceLink: 'افتح مصدر المورد', fxNote: 'تم التحويل عبر {provider}؛ تاريخ سعر الصرف: {date}.',
      originalPrice: 'السعر المنشور لدى المورد', stalePrice: 'تعذر تأكيد صلاحية السعر؛ تعامل معه كمؤشر فقط.',
      invalidResponse: 'أعادت خدمة الموردين استجابة غير صالحة. لم يتم عرض أسعار.',
      quantityTooLarge: 'الحد الأقصى لكمية الطلب 10,000 طن لكل مقطع.',
      manualTitle: 'أسعار مورديك', manualHint: 'أدخل الأسعار التي حصلت عليها من الموردين. تبقى على جهازك وتظهر دائماً كأسعار أدخلتها أنت.',
      manualSupplier: 'اسم المورد', manualPrice: 'السعر لكل كجم', manualCurrency: 'العملة',
      manualSave: 'احفظ السعر للمقطع المحدد أعلاه', manualEmpty: 'لا توجد أسعار محفوظة.',
      manualExport: 'تصدير CSV', manualImport: 'استيراد CSV', manualClear: 'مسح الكل',
      manualSaved: 'تم حفظ السعر.', manualNeedSection: 'اختر مقطعًا من قائمة الكتالوج أولًا.',
      manualNeedSupplier: 'أدخل اسم المورد.', manualNeedPrice: 'أدخل سعرًا أكبر من صفر.',
      manualImported: 'تم استيراد {n} سعرًا وتجاوز {s}.', manualClearConfirm: 'حذف كل أسعار الموردين المحفوظة؟',
      manualOwn: 'سعر أدخلته أنت', manualEntered: 'أُدخل في', manualTotal: 'الإجمالي التقديري', manualLowest: 'الأقل',
      manualNoFx: 'الأسعار بعملات مختلفة لا تُحوَّل ولا تُقارن ببعضها.',
      noManualPrices: 'لا توجد أسعار للمقارنة بعد. احفظ أسعار الموردين أعلاه ثم قارن.',
      saveError: 'تعذر الحفظ على هذا الجهاز.', privacyLink: 'سياسة الخصوصية',
      originRejected: 'هذا التطبيق غير مصرّح له باستخدام خدمة الأسعار. راجع إعدادات الخدمة.',
      frequencyDaily: 'تحديث يومي', frequencyWeekly: 'تحديث أسبوعي', frequencyMonthly: 'تحديث شهري',
      footer: '· مقارنة أسعار الموردين',
      footerNote: 'أسعارك مصنّفة بوضوح · الأسعار المباشرة من مصادر موثقة فقط'
    }
  };

  var manualKey = 'steelflow-manual-prices-v1';
  var currencies = ['SAR', 'USD', 'EUR', 'CNY'];
  var profileIds = Object.create(null);
  profiles.forEach(function (profile) { profileIds[profile.id] = profile; });
  state.manual = [];

  function validManual(entry) {
    return entry && typeof entry.supplier === 'string' && entry.supplier.trim() && entry.supplier.length <= 60
      && Boolean(profileIds[entry.sectionId]) && Number.isFinite(entry.pricePerKg) && entry.pricePerKg > 0
      && currencies.indexOf(entry.currency) !== -1 && Number.isFinite(new Date(entry.date).getTime());
  }

  function loadManual() {
    try {
      var saved = JSON.parse(localStorage.getItem(manualKey) || '[]');
      state.manual = Array.isArray(saved) ? saved.filter(validManual).slice(0, 500) : [];
    } catch (error) {
      console.error('Unable to restore saved supplier prices:', error);
      state.manual = [];
    }
  }

  function persistManual() {
    try { localStorage.setItem(manualKey, JSON.stringify(state.manual)); }
    catch (error) {
      console.error('Unable to save supplier prices:', error);
      setStatus(t('saveError'), 'error');
    }
  }

  function upsertManual(entry) {
    state.manual = state.manual.filter(function (item) {
      return !(item.supplier.toLowerCase() === entry.supplier.toLowerCase()
        && item.sectionId === entry.sectionId && item.currency === entry.currency);
    });
    state.manual.unshift(entry);
    state.manual = state.manual.slice(0, 500);
  }

  function money(value, currency, digits) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: currency, maximumFractionDigits: digits === undefined ? 2 : digits
    }).format(value);
  }

  function renderManual() {
    var list = $('#manual-list');
    if (!state.manual.length) {
      list.innerHTML = '<div class="selected-empty">' + escapeHtml(t('manualEmpty')) + '</div>';
      return;
    }
    list.innerHTML = state.manual.map(function (entry) {
      return '<div class="manual-row"><div><strong>' + escapeHtml(profileIds[entry.sectionId].name) + '</strong><small>'
        + escapeHtml(entry.supplier) + ' · ' + escapeHtml(t('manualEntered')) + ' ' + escapeHtml(displayDate(entry.date))
        + '</small></div><span class="price-figure">' + escapeHtml(money(entry.pricePerKg, entry.currency, 4) + ' / ' + t('uKg')) + '</span>'
        + '<button class="remove-section" type="button" data-remove-manual="' + escapeHtml(entry.id)
        + '" aria-label="' + escapeHtml(t('remove') + ' ' + entry.supplier) + '">×</button></div>';
    }).join('');
  }

  function saveManualPrice() {
    var profile = profileIds[$('#profile-picker').value];
    var supplier = $('#manual-supplier').value.trim();
    var price = Number($('#manual-price').value);
    if (!profile) return setStatus(t('manualNeedSection'), 'error');
    if (!supplier) return setStatus(t('manualNeedSupplier'), 'error');
    if (!Number.isFinite(price) || price <= 0) return setStatus(t('manualNeedPrice'), 'error');
    upsertManual({
      id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      supplier: supplier.slice(0, 60), sectionId: profile.id, pricePerKg: price,
      currency: $('#manual-currency').value, date: new Date().toISOString()
    });
    persistManual();
    renderManual();
    $('#manual-price').value = '';
    setStatus(t('manualSaved'), 'success');
  }

  function csvCell(value) {
    var text = String(value);
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return /[",\n\r]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  }

  function exportManual() {
    if (!state.manual.length) return setStatus(t('manualEmpty'), 'error');
    var rows = ['supplier,sectionId,pricePerKg,currency,date'].concat(state.manual.map(function (entry) {
      return [entry.supplier, entry.sectionId, entry.pricePerKg, entry.currency, entry.date].map(csvCell).join(',');
    }));
    var blob = new Blob(['﻿' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'steelflow-supplier-prices.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
  }

  function parseCsv(text) {
    var rows = [], row = [], cell = '', quoted = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (quoted) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); cell = '';
        if (row.some(function (value) { return value.trim(); })) rows.push(row);
        row = [];
      } else cell += ch;
    }
    row.push(cell);
    if (row.some(function (value) { return value.trim(); })) rows.push(row);
    return rows;
  }

  function importManual(file) {
    if (!file) return;
    if (file.size > 500000) return setStatus(t('requestFailed'), 'error');
    var reader = new FileReader();
    reader.onload = function () {
      var rows = parseCsv(String(reader.result).replace(/^﻿/, ''));
      var header = (rows.shift() || []).map(function (value) { return value.trim().toLowerCase(); });
      var column = function (name) { return header.indexOf(name.toLowerCase()); };
      var iSupplier = column('supplier'), iSection = column('sectionId'), iPrice = column('pricePerKg'),
        iCurrency = column('currency'), iDate = column('date');
      var imported = 0, skipped = 0;
      rows.slice(0, 500).forEach(function (cells) {
        var date = iDate >= 0 && cells[iDate] && Number.isFinite(new Date(cells[iDate]).getTime())
          ? new Date(cells[iDate]).toISOString() : new Date().toISOString();
        var entry = {
          id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          supplier: String(cells[iSupplier] || '').replace(/^'(?=[=+\-@])/, '').trim().slice(0, 60),
          sectionId: String(cells[iSection] || '').trim(), pricePerKg: Number(cells[iPrice]),
          currency: String(cells[iCurrency] || '').trim().toUpperCase(), date: date
        };
        if (iSupplier < 0 || iSection < 0 || iPrice < 0 || iCurrency < 0 || !validManual(entry)) skipped++;
        else { upsertManual(entry); imported++; }
      });
      persistManual();
      renderManual();
      setStatus(t('manualImported').replace('{n}', imported).replace('{s}', skipped), imported ? 'success' : 'error');
    };
    reader.onerror = function () { setStatus(t('requestFailed'), 'error'); };
    reader.readAsText(file);
  }

  function manualOffersFor(sectionId) {
    return state.manual.filter(function (entry) { return entry.sectionId === sectionId; })
      .sort(function (a, b) { return a.currency === b.currency ? a.pricePerKg - b.pricePerKg : a.currency < b.currency ? -1 : 1; });
  }

  function renderManualCards(sectionId, quantityKg) {
    var entries = manualOffersFor(sectionId);
    return entries.map(function (entry, index) {
      var sameCurrency = entries.filter(function (other) { return other.currency === entry.currency; });
      var lowest = sameCurrency.length > 1 && sameCurrency[0].id === entry.id;
      return '<article class="price-result-card is-manual"><div class="price-result-copy"><strong>'
        + escapeHtml(entry.supplier) + '</strong><small>' + escapeHtml(t('manualOwn')) + ' · '
        + escapeHtml(t('manualEntered')) + ' ' + escapeHtml(displayDate(entry.date)) + '</small></div>'
        + '<div class="price-value"><strong>' + escapeHtml(money(entry.pricePerKg, entry.currency, 4))
        + '</strong><small>' + escapeHtml(t('perKg')) + '</small></div><div class="price-source"><span>'
        + escapeHtml(t('manualTotal')) + ': ' + escapeHtml(money(entry.pricePerKg * quantityKg, entry.currency, 0)) + '</span>'
        + (lowest ? '<span class="own-badge">' + escapeHtml(t('manualLowest')) + '</span>' : '') + '</div></article>';
    }).join('');
  }

  function t(key) {
    return copy[state.language][key] || copy.en[key] || key;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function profileMass(profile) {
    return window.SteelCalculator.profileKgPerM(profile);
  }

  function setLanguage(language) {
    state.language = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = language === 'ar' ? 'حاسبة المعادن | مقارنة الأسعار' : 'Metals Calculator | Price Comparison';
    document.querySelectorAll('[data-copy]').forEach(function (element) {
      element.textContent = t(element.dataset.copy);
    });
    $('#profile-search').placeholder = t('profilePlaceholder');
    $('#profile-picker').setAttribute('aria-label', t('profileSelect'));
    try { localStorage.setItem('steelflow-language', language); }
    catch (error) { console.error('Unable to save SteelFlow language preference:', error); }
    renderProfiles();
    renderSelected();
    renderManual();
    document.documentElement.classList.remove('i18n-pending');
  }

  function normalizeQuery(value) {
    return String(value).toLowerCase().replace(/[×]/g, 'x').replace(/\bubn\b/g, 'upn').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim();
  }

  function renderProfiles() {
    var query = normalizeQuery($('#profile-search').value);
    var picker = $('#profile-picker');
    var matches = profiles.filter(function (profile) {
      return normalizeQuery(profile.name + ' ' + profile.family + ' ' + profile.standard).indexOf(query) !== -1;
    });
    picker.innerHTML = matches.map(function (profile) {
      var mass = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
        .format(profileMass(profile));
      return '<option value="' + escapeHtml(profile.id) + '">\u2066'
        + escapeHtml(window.steelProfileName(profile.name, state.language)) + ' · ' + mass + ' ' + t('kgm') + ' · ' + escapeHtml(window.steelStandardLabel(profile.standard, state.language)) + '\u2069</option>';
    }).join('');
    if (!matches.length) {
      var option = document.createElement('option');
      option.textContent = t('noResults');
      option.disabled = true;
      picker.appendChild(option);
    }
  }

  function renderSelected() {
    var container = $('#selected-sections');
    $('#selected-count').textContent = String(state.selected.length);
    if (!state.selected.length) {
      container.innerHTML = '<div class="selected-empty">' + escapeHtml(t('emptySelection')) + '</div>';
      return;
    }
    container.innerHTML = state.selected.map(function (item) {
      var profile = profiles.find(function (entry) { return entry.id === item.sectionId; });
      if (!profile) return '';
      return '<div class="selected-section-row" data-section="' + escapeHtml(profile.id) + '">'
        + '<div class="selected-section-name"><strong>' + escapeHtml(window.steelProfileName(profile.name, state.language)) + '</strong>'
        + '<small>' + escapeHtml(window.steelStandardLabel(profile.standard, state.language)) + ' · <span dir="ltr">' + escapeHtml(new Intl.NumberFormat(
          'en-US', { maximumFractionDigits: 2 }).format(profileMass(profile))) + '</span> ' + escapeHtml(t('kgm')) + '</small></div>'
        + '<label><span>' + escapeHtml(t('quantityLabel')) + '</span>'
        + '<input type="number" min="0.001" step="0.001" value="' + escapeHtml(item.quantityTonnes)
        + '" data-quantity-for="' + escapeHtml(profile.id) + '" inputmode="decimal"></label>'
        + '<button class="remove-section" type="button" data-remove-section="' + escapeHtml(profile.id)
        + '" aria-label="' + escapeHtml(t('remove') + ' ' + window.steelProfileName(profile.name, state.language)) + '">×</button></div>';
    }).join('');
  }

  function setStatus(message, kind) {
    var element = $('#price-status');
    element.textContent = message;
    element.className = 'price-status' + (kind ? ' is-' + kind : '');
  }

  function addSection() {
    var profile = profiles.find(function (entry) { return entry.id === $('#profile-picker').value; });
    if (!profile) {
      setStatus(t('chooseProfile'), 'error');
      return;
    }
    if (state.selected.some(function (item) { return item.sectionId === profile.id; })) {
      setStatus(t('duplicateProfile'), 'error');
      return;
    }
    if (state.selected.length >= 20) {
      setStatus(t('maxSections'), 'error');
      return;
    }
    state.selected.push({ sectionId: profile.id, quantityTonnes: 1 });
    renderSelected();
    setStatus(t('serviceSetup'));
  }

  function isValidHttpsUrl(value) {
    try { return new URL(value).protocol === 'https:'; }
    catch (error) { return false; }
  }

  function validResponse(payload, requestedItems, requestedCurrency) {
    return payload && Array.isArray(payload.results) && payload.results.every(function (result) {
      return result && typeof result.sectionId === 'string'
        && requestedItems.some(function (item) { return item.sectionId === result.sectionId; })
        && Number.isFinite(result.quantityKg) && result.quantityKg > 0
        && Array.isArray(result.offers) && Array.isArray(result.quoteRequired)
        && Array.isArray(result.unavailable);
    }) && payload.results.every(function (result) {
      return result.offers.every(function (offer) {
        return offer && typeof offer.supplierName === 'string'
          && Number.isFinite(offer.pricePerKg) && offer.pricePerKg > 0
          && offer.currency === requestedCurrency
          && ['factory', 'manufacturer_store', 'authorized_distributor', 'marketplace'].indexOf(offer.supplierType) !== -1
          && isValidHttpsUrl(offer.sourceUrl)
          && (offer.productUrl === null || offer.productUrl === undefined || isValidHttpsUrl(offer.productUrl))
          && typeof offer.priceDate === 'string'
          && (offer.originalCurrency === offer.currency || (Number.isFinite(offer.exchangeRate)
            && offer.exchangeRate > 0 && typeof offer.exchangeRateDate === 'string'
            && typeof offer.exchangeRateProvider === 'string'));
      }) && result.quoteRequired.every(function (supplier) {
        return supplier && typeof supplier.name === 'string'
          && ['factory', 'manufacturer_store', 'authorized_distributor', 'marketplace'].indexOf(supplier.supplierType) !== -1
          && (supplier.contactUrl === null || supplier.contactUrl === undefined || isValidHttpsUrl(supplier.contactUrl));
      }) && result.unavailable.every(function (supplier) {
        return supplier && typeof supplier.name === 'string'
          && ['factory', 'manufacturer_store', 'authorized_distributor', 'marketplace'].indexOf(supplier.supplierType) !== -1
          && isValidHttpsUrl(supplier.sourceUrl);
      });
    });
  }

  function displayDate(value) {
    var date = new Date(value);
    if (!Number.isFinite(date.getTime())) return value;
    return new Intl.DateTimeFormat(state.language === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', { dateStyle: 'medium' }).format(date);
  }

  function renderResults(payload, items) {
    var section = $('#price-results-section');
    var container = $('#price-results');
    var bySection = {};
    payload.results.forEach(function (result) { bySection[result.sectionId] = result; });
    var results = items.map(function (item) {
      return bySection[item.sectionId] || { sectionId: item.sectionId, quantityKg: item.quantityKg, offers: [], quoteRequired: [], unavailable: [] };
    });
    section.hidden = false;
    if (results.every(function (result) {
      return !result.offers.length && !result.quoteRequired.length && !manualOffersFor(result.sectionId).length;
    })) {
      container.innerHTML = '<p class="selected-empty">' + escapeHtml(t(
        window.STEELFLOW_PRICE_API_URL ? 'noSuppliers' : 'noManualPrices')) + '</p>';
    } else {
      container.innerHTML = results.map(function (result) {
        var profile = profiles.find(function (entry) { return entry.id === result.sectionId; });
        if (!profile) return '';
        var offers = result.offers.map(function (offer) {
          var typeLabel = copy[state.language][offer.supplierType] || offer.supplierType;
          var frequency = ['daily', 'weekly', 'monthly'].indexOf(offer.updateFrequency) !== -1
            ? ' · ' + t('frequency' + offer.updateFrequency.charAt(0).toUpperCase() + offer.updateFrequency.slice(1)) : '';
          var checked = offer.checkedAt ? ' · ' + t('lastChecked') + ': ' + escapeHtml(displayDate(offer.checkedAt)) : '';
          var exchange = offer.originalCurrency !== offer.currency
            ? ' · ' + t('convertedUsing').replace('{provider}', offer.exchangeRateProvider)
              .replace('{date}', displayDate(offer.exchangeRateDate))
            : '';
          return '<article class="price-result-card"><div class="price-result-copy"><strong>'
            + escapeHtml(offer.supplierName) + '</strong><small>' + escapeHtml(typeLabel)
            + ' · ' + escapeHtml(offer.market) + ' · ' + t('priceDate') + ': ' + escapeHtml(displayDate(offer.priceDate))
            + escapeHtml(frequency) + checked + escapeHtml(exchange) + '</small></div><div class="price-value"><strong>'
            + escapeHtml(new Intl.NumberFormat('en-US', {
              style: 'currency', currency: offer.currency, maximumFractionDigits: 2
            }).format(offer.pricePerKg)) + '</strong><small>' + escapeHtml(t('perKg')) + '</small></div>'
            + '<div class="price-source"><span>' + escapeHtml(t('source')) + ': '
            + escapeHtml(offer.sourceLabel || offer.supplierName) + '</span><a href="' + escapeHtml(offer.productUrl || offer.sourceUrl)
            + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t('sourceLink')) + '</a></div></article>';
        }).join('');
        var quotes = result.quoteRequired.map(function (supplier) {
          var typeLabel = copy[state.language][supplier.supplierType] || supplier.supplierType || '';
          var link = supplier.contactUrl && isValidHttpsUrl(supplier.contactUrl)
            ? '<a href="' + escapeHtml(supplier.contactUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t('quote')) + '</a>'
            : '<span class="quote-badge">' + escapeHtml(t('quote')) + '</span>';
          return '<article class="price-result-card"><div class="price-result-copy"><strong>'
            + escapeHtml(supplier.name) + '</strong><small>' + escapeHtml(typeLabel) + ' · '
            + escapeHtml(t('noMatchingOffer')) + '</small></div><span class="quote-badge">'
            + escapeHtml(t('quote')) + '</span><div class="price-source"><span>'
            + escapeHtml(t('source')) + ': ' + escapeHtml(supplier.sourceLabel || supplier.name)
            + '</span>' + link + '</div></article>';
        }).join('');
        var unavailable = result.unavailable.map(function (supplier) {
          var typeLabel = copy[state.language][supplier.supplierType] || supplier.supplierType;
          return '<article class="price-result-card"><div class="price-result-copy"><strong>'
            + escapeHtml(supplier.name) + '</strong><small>' + escapeHtml(typeLabel) + ' · '
            + escapeHtml(t('requestFailed')) + '</small></div><div class="price-source"><span>'
            + escapeHtml(t('source')) + ': ' + escapeHtml(supplier.name) + '</span><a href="'
            + escapeHtml(supplier.sourceUrl) + '" target="_blank" rel="noopener noreferrer">'
            + escapeHtml(t('sourceLink')) + '</a></div></article>';
        }).join('');
        var manualCards = renderManualCards(result.sectionId, result.quantityKg);
        var noMatch = offers || quotes || unavailable || manualCards ? '' : '<p class="selected-empty">' + escapeHtml(t('noMatchingOffer')) + '</p>';
        return '<div class="section-result"><h3>' + escapeHtml(window.steelProfileName(profile.name, state.language)) + ' · '
          + escapeHtml(t('orderMass')) + ': ' + escapeHtml(new Intl.NumberFormat(
            'en-US', { maximumFractionDigits: 3 }).format(result.quantityKg / 1000))
          + ' t</h3>' + manualCards + (offers || '') + (quotes || '') + (unavailable || '') + noMatch + '</div>';
      }).join('');
    }
    $('#rate-note').textContent = results.some(function (result) {
      var currenciesUsed = {};
      manualOffersFor(result.sectionId).forEach(function (entry) { currenciesUsed[entry.currency] = true; });
      return Object.keys(currenciesUsed).length > 1;
    }) ? t('manualNoFx') : '';
  }

  async function comparePrices() {
    var apiBase = String(window.STEELFLOW_PRICE_API_URL || '').trim().replace(/\/+$/, '');
    if (!state.selected.length) {
      setStatus(t('chooseProfile'), 'error');
      return;
    }
    var items = state.selected.map(function (item) {
      return { sectionId: item.sectionId, quantityKg: Number(item.quantityTonnes) * 1000 };
    });
    if (items.some(function (item) { return !Number.isFinite(item.quantityKg) || item.quantityKg <= 0; })) {
      setStatus(t('invalidQuantity'), 'error');
      return;
    }
    if (items.some(function (item) { return item.quantityKg > 10000000; })) {
      setStatus(t('quantityTooLarge'), 'error');
      return;
    }
    if (!apiBase) {
      renderResults({ results: [] }, items);
      var anyManual = items.some(function (item) { return manualOffersFor(item.sectionId).length; });
      setStatus(anyManual ? t('resultsHint') : t('noManualPrices'), anyManual ? 'success' : 'error');
      return;
    }
    var requestId = ++state.requestId;
    $('#compare-button').disabled = true;
    $('#price-results-section').hidden = true;
    setStatus(t('loading'));
    try {
      var response = await fetch(apiBase + '/api/prices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          market: $('#market').value,
          currency: $('#currency').value,
          items: items
        })
      });
      var payload = await response.json();
      if (!response.ok) {
        var failure = new Error(payload && payload.errorCode ? payload.errorCode : response.statusText);
        failure.code = payload && payload.errorCode;
        throw failure;
      }
      if (!validResponse(payload, items, $('#currency').value)) throw new Error(t('invalidResponse'));
      if (requestId !== state.requestId) return;
      renderResults(payload, items);
      setStatus(t('resultsHint'), 'success');
    } catch (error) {
      console.error('SteelFlow price comparison failed:', error);
      if (requestId === state.requestId) {
        setStatus(error.message === t('invalidResponse') ? t('invalidResponse')
          : error.code === 'ORIGIN_NOT_ALLOWED' ? t('originRejected')
          : error.code === 'INVALID_REQUEST' ? t('invalidQuantity') : t('requestFailed'), 'error');
      }
    } finally {
      if (requestId === state.requestId) $('#compare-button').disabled = false;
    }
  }

  function initialize() {
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register('./service-worker.js').catch(function (error) {
        console.error('Service worker registration failed:', error);
      });
    }
    $('#profile-search').addEventListener('input', renderProfiles);
    $('#add-section').addEventListener('click', addSection);
    $('#profile-picker').addEventListener('dblclick', addSection);
    $('#selected-sections').addEventListener('click', function (event) {
      var button = event.target.closest('[data-remove-section]');
      if (!button) return;
      state.selected = state.selected.filter(function (item) { return item.sectionId !== button.dataset.removeSection; });
      renderSelected();
    });
    $('#selected-sections').addEventListener('input', function (event) {
      var input = event.target.closest('[data-quantity-for]');
      if (!input) return;
      var item = state.selected.find(function (entry) { return entry.sectionId === input.dataset.quantityFor; });
      if (item) item.quantityTonnes = input.value === '' ? 0 : Number(input.value);
    });
    var marketCurrency = { 'sa-gcc': 'SAR', europe: 'EUR', us: 'USD', china: 'CNY', worldwide: 'USD' };
    $('#market').addEventListener('change', function () {
      $('#currency').value = marketCurrency[$('#market').value] || 'USD';
    });
    $('#currency').value = marketCurrency[$('#market').value] || 'USD';
    $('#compare-button').addEventListener('click', comparePrices);
    $('#manual-save').addEventListener('click', saveManualPrice);
    $('#manual-export').addEventListener('click', exportManual);
    $('#manual-import').addEventListener('change', function (event) {
      importManual(event.target.files[0]);
      event.target.value = '';
    });
    $('#manual-clear').addEventListener('click', function () {
      if (!state.manual.length || !window.confirm(t('manualClearConfirm'))) return;
      state.manual = [];
      persistManual();
      renderManual();
    });
    $('#manual-list').addEventListener('click', function (event) {
      var button = event.target.closest('[data-remove-manual]');
      if (!button) return;
      state.manual = state.manual.filter(function (entry) { return entry.id !== button.dataset.removeManual; });
      persistManual();
      renderManual();
    });
    $('#manual-currency').value = $('#currency').value;
    $('#currency').addEventListener('change', function () { $('#manual-currency').value = $('#currency').value; });
    loadManual();
    window.steelflowSetLanguage = setLanguage;
    renderProfiles();
    renderSelected();
    setLanguage(state.language === 'ar' ? 'ar' : 'en');
  }

  initialize();
})();
