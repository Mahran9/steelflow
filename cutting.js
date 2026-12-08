(function () {
  'use strict';
  var $ = function (selector) { return document.querySelector(selector); };
  var copy = {
    ar: {
      uKg: 'ظƒط¬ظ…', uKgm: 'ظƒط¬ظ…/ظ…', uM: 'ظ…', uMm: 'ظ…ظ…', uCm: 'ط³ظ…', uT: 'ط·ظ†', pickerLabel: 'ط§ظ„ظ…ظ‚ط·ط¹', 
      tagline: 'ط§ظ„طھظ‚ط·ظٹط¹ ظˆط§ظ„ظ‡ط§ظ„ظƒ', back: 'ط±ط¬ظˆط¹ ظ„ظ„ط­ط§ط³ط¨ط©', title: 'ط­ط§ط³ط¨ط© ط§ظ„طھظ‚ط·ظٹط¹ ظˆط§ظ„ظ‡ط§ظ„ظƒ',
      lead: 'ط£ط¯ط®ظ„ ط§ظ„ط£ط·ظˆط§ظ„ ط§ظ„ظ…ط·ظ„ظˆط¨ط© ظˆط·ظˆظ„ ط§ظ„ظ‚ط¶ظٹط¨ ط§ظ„ظ…طھط§ط­طŒ ظپظٹط­ط³ط¨ ظ„ظƒ ط¹ط¯ط¯ ط§ظ„ظ‚ط¶ط¨ط§ظ† ط§ظ„ظ…ط·ظ„ظˆط¨ ط´ط±ط§ط¤ظ‡ط§ ظˆظƒظٹظپ طھظڈظ‚ط·ط¹ ظˆظƒظ… ط§ظ„ظ‡ط§ظ„ظƒ.',
      sectionTitle: 'ظ…ط§ط°ط§ طھظ‚ط·ط¹طں', sectionHint: 'ط§ط®طھط± ظ…ظ‚ط·ط¹ط§ظ‹ ظ…ظ† ط§ظ„ظƒطھط§ظ„ظˆط¬ ط£ظˆ ط³ظٹط® طھط³ظ„ظٹط­ ظ„طھط­ط³ط¨ ظˆط²ظ† ط§ظ„ظ…ط´طھط±ظٹط§طھ. ظٹظ…ظƒظ†ظƒ ط§ظ„طھظ‚ط·ظٹط¹ ط¯ظˆظ† ط§ط®طھظٹط§ط±.',
      kind: 'ط§ظ„ظ†ظˆط¹', kindCatalog: 'ظ…ظ‚ط·ط¹ ظ…ظ† ط§ظ„ظƒطھط§ظ„ظˆط¬', kindRebar: 'ط³ظٹط® ط¯ط§ط¦ط±ظٹ / طھط³ظ„ظٹط­', kindNone: 'ط¨ط¯ظˆظ† ظˆط²ظ†', diameter: 'ط§ظ„ظ‚ط·ط± (ظ…ظ…)',
      partsTitle: 'ط§ظ„ط£ط·ظˆط§ظ„ ط§ظ„ظ…ط·ظ„ظˆط¨ط©', partsHint: 'ط£ط¯ط®ظ„ ظƒظ„ ط·ظˆظ„ ظˆط¹ط¯ط¯ ط§ظ„ظ‚ط·ط¹ ظ…ظ†ظ‡.', stock: 'ط·ظˆظ„ ط§ظ„ظ‚ط¶ظٹط¨ ط§ظ„ظ…طھط§ط­ (ظ…)', kerf: 'ط³ظ…ط§ظƒط© ط§ظ„ظ‚طµ (ظ…ظ…)',
      unit: 'ظˆط­ط¯ط© ط§ظ„ط£ط·ظˆط§ظ„', pieceLength: 'ط§ظ„ط·ظˆظ„', pieceQty: 'ط§ظ„ط¹ط¯ط¯', addPiece: 'ط£ط¶ظپ ط§ظ„ط·ظˆظ„', calculate: 'ط§ط­ط³ط¨ ط§ظ„طھظ‚ط·ظٹط¹',
      resultTitle: 'ط®ط·ط© ط§ظ„طھظ‚ط·ظٹط¹', addToProject: 'ط£ط¶ظپ ط§ظ„ظ‚ط¶ط¨ط§ظ† ظ„ظ„ظ…ط´ط±ظˆط¹', copyPlan: 'ظ†ط³ط® ط§ظ„ط®ط·ط©', search: 'ط§ط¨ط­ط« ط¹ظ† ظ…ظ‚ط·ط¹طŒ ظ…ط«ظ„ HEA 200',
      pickNone: 'ظ„ظ… ظٹظڈط®طھط± ظ…ظ‚ط·ط¹ ط¨ط¹ط¯', picked: 'ط§ظ„ظ…ط®طھط§ط±: {s} آ· {m} ظƒط¬ظ…/ظ…', remove: 'ط­ط°ظپ', piece: '{q} أ— {l} ظ…ظ…',
      needLength: 'ط£ط¯ط®ظ„ ط·ظˆظ„ط§ظ‹ ط£ظƒط¨ط± ظ…ظ† طµظپط±.', needStock: 'ط£ط¯ط®ظ„ ط·ظˆظ„ ط§ظ„ظ‚ط¶ظٹط¨ ط§ظ„ظ…طھط§ط­.', needPieces: 'ط£ط¶ظپ ط·ظˆظ„ط§ظ‹ ظˆط§ط­ط¯ط§ظ‹ ط¹ظ„ظ‰ ط§ظ„ط£ظ‚ظ„.',
      tooLong: 'ظ‡ط°ظ‡ ط§ظ„ط£ط·ظˆط§ظ„ ط£ط·ظˆظ„ ظ…ظ† ط§ظ„ظ‚ط¶ظٹط¨ ظˆظ„ظ… طھظڈط­ط³ط¨: {l} ظ…ظ….', tooMany: 'ط¹ط¯ط¯ ط§ظ„ظ‚ط·ط¹ ظƒط¨ظٹط± ط¬ط¯ط§ظ‹ (ط§ظ„ط­ط¯ 5000).',
      bars: 'ط¹ط¯ط¯ ط§ظ„ظ‚ط¶ط¨ط§ظ†', pieces: 'ط¹ط¯ط¯ ط§ظ„ظ‚ط·ط¹', used: 'ط§ظ„ط·ظˆظ„ ط§ظ„ظ…ط³طھظپط§ط¯', waste: 'ط§ظ„ظ‡ط§ظ„ظƒ', buyKg: 'ظˆط²ظ† ط§ظ„ظ…ط´طھط±ظٹط§طھ', wasteKg: 'ظˆط²ظ† ط§ظ„ظ‡ط§ظ„ظƒ',
      lowerBound: 'ط£ظ‚ظ„ ط¹ط¯ط¯ ظ…ظ…ظƒظ† ظ†ط¸ط±ظٹط§ظ‹: {n}.', optimal: 'ظ‡ط°ظ‡ ط§ظ„ط®ط·ط© ط¹ظ†ط¯ ط§ظ„ط­ط¯ ط§ظ„ط£ط¯ظ†ظ‰ ط§ظ„ظ†ط¸ط±ظٹ ظ„ط¹ط¯ط¯ ط§ظ„ظ‚ط¶ط¨ط§ظ†.',
      group: '{c} أ— ظ‚ط¶ظٹط¨', leftover: 'ط§ظ„ظ…طھط¨ظ‚ظٹ', addedToast: 'ط£ظڈط¶ظٹظپ ط¥ظ„ظ‰ ط§ظ„ظ…ط´ط±ظˆط¹ آ«{p}آ».', copied: 'طھظ… ظ†ط³ط® ط§ظ„ط®ط·ط©.', copyError: 'طھط¹ط°ط± ط§ظ„ظ†ط³ط®.',
      noWeight: 'ط§ط®طھط± ظ…ظ‚ط·ط¹ط§ظ‹ ظ„ط¥ط¶ط§ظپط© ط§ظ„ظ‚ط¶ط¨ط§ظ† ط¥ظ„ظ‰ ط§ظ„ظ…ط´ط±ظˆط¹.', saveError: 'طھط¹ط°ط± ط§ظ„ط­ظپط¸ ط¹ظ„ظ‰ ظ‡ط°ط§ ط§ظ„ط¬ظ‡ط§ط².', planHeader: 'ط®ط·ط© ط§ظ„طھظ‚ط·ظٹط¹'
    },
    en: {
      uKg: 'kg', uKgm: 'kg/m', uM: 'm', uMm: 'mm', uCm: 'cm', uT: 't', pickerLabel: 'Section', 
      tagline: 'Cutting & waste', back: 'Back to calculator', title: 'Cutting & waste calculator',
      lead: 'Enter the lengths you need and the stock bar length. You get the number of bars to buy, how to cut them and the waste.',
      sectionTitle: 'What are you cutting?', sectionHint: 'Pick a catalogue section or rebar to get the weight of what you buy. You can also cut without choosing.',
      kind: 'Type', kindCatalog: 'Catalogue section', kindRebar: 'Round bar / rebar', kindNone: 'No weight', diameter: 'Diameter (mm)',
      partsTitle: 'Required lengths', partsHint: 'Enter each length and how many pieces you need.', stock: 'Stock bar length (m)', kerf: 'Cut width (mm)',
      unit: 'Length unit', pieceLength: 'Length', pieceQty: 'Quantity', addPiece: 'Add length', calculate: 'Calculate cutting',
      resultTitle: 'Cutting plan', addToProject: 'Add bars to project', copyPlan: 'Copy plan', search: 'Search a section, e.g. HEA 200',
      pickNone: 'No section selected', picked: 'Selected: {s} آ· {m} kg/m', remove: 'Remove', piece: '{q} أ— {l} mm',
      needLength: 'Enter a length greater than zero.', needStock: 'Enter the stock bar length.', needPieces: 'Add at least one length.',
      tooLong: 'These lengths are longer than the bar and were skipped: {l} mm.', tooMany: 'Too many pieces (limit 5000).',
      bars: 'Bars needed', pieces: 'Pieces', used: 'Length used', waste: 'Waste', buyKg: 'Weight bought', wasteKg: 'Waste weight',
      lowerBound: 'Theoretical minimum: {n} bars.', optimal: 'This plan is at the theoretical minimum number of bars.',
      group: '{c} أ— bar', leftover: 'Left over', addedToast: 'Added to project "{p}".', copied: 'Plan copied.', copyError: 'Unable to copy.',
      noWeight: 'Select a section to add the bars to a project.', saveError: 'Unable to save on this device.', planHeader: 'Cutting plan'
    }
  };
  var state = { language: document.documentElement.lang === 'en' ? 'en' : 'ar', pieces: [], profile: null, plan: null, kgPerM: 0 };
  var profiles = window.STEEL_PROFILES || [], profileById = Object.create(null);
  profiles.forEach(function (profile) { profileById[profile.id] = profile; });

  function t(key) { return copy[state.language][key] || copy.en[key] || key; }
  function esc(value) { return String(value).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(value, digits) { return new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: digits }).format(value); }
  function setStatus(message, kind) { var el = $('#status'); el.textContent = message; el.className = 'price-status' + (kind ? ' is-' + kind : ''); }
  function toast(message) { var el = $('#toast'); el.textContent = message; el.classList.add('is-visible'); setTimeout(function () { el.classList.remove('is-visible'); }, 2600); }
  function normalize(value) { return String(value).toLowerCase().replace(/[أ—]/g, 'x').replace(/\bubn\b/g, 'upn').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim(); }

  function renderProfiles() {
    var query = normalize($('#profile-search').value);
    var matches = profiles.filter(function (profile) { return normalize(profile.name + ' ' + profile.family + ' ' + profile.standard).indexOf(query) !== -1; }).slice(0, 120);
    $('#profile-picker').innerHTML = matches.map(function (profile) {
      return '<option value="' + esc(profile.id) + '"' + (state.profile && state.profile.id === profile.id ? ' selected' : '') + '>âپ¦' + esc(window.steelProfileName(profile.name, state.language)) + ' آ· ' + window.SteelCalculator.profileKgPerM(profile).toFixed(2) + ' ' + t('uKgm') + 'âپ©</option>';
    }).join('');
  }

  function currentKgPerM() {
    var kind = $('#kind').value;
    if (kind === 'catalog' && state.profile) return window.SteelCalculator.profileKgPerM(state.profile);
    if (kind === 'rebar') {
      var r = window.SteelCalculator.calculateItem({ type: 'roundBar', diameterMm: Number($('#rebar-diameter').value), lengthM: 1, quantity: 1 }, profileById);
      return r.valid ? r.kgPerM : 0;
    }
    return 0;
  }

  function updatePicked() {
    var kind = $('#kind').value, kg = currentKgPerM();
    $('#rebar-box').hidden = kind !== 'rebar';
    $('#catalog-box').hidden = kind !== 'catalog';
    $('#picked').textContent = kind === 'catalog' ? (state.profile ? t('picked').replace('{s}', window.steelProfileName(state.profile.name, state.language)).replace('{m}', kg.toFixed(2)) : t('pickNone')) : '';
  }

  function renderPieces() {
    $('#piece-list').innerHTML = state.pieces.map(function (piece, index) {
      return '<div class="cut-piece"><span>' + esc(t('piece').replace('{q}', piece.qty).replace('{l}', fmt(piece.lengthMm, 2))) + '</span><button type="button" class="remove-section" data-remove="'
        + index + '" aria-label="' + esc(t('remove')) + '">أ—</button></div>';
    }).join('');
  }

  function addPiece() {
    var length = Number($('#p-length').value) * Number($('#unit').value), qty = Math.floor(Number($('#p-qty').value));
    if (!(length > 0)) return setStatus(t('needLength'), 'error');
    if (!(qty > 0)) return setStatus(t('needLength'), 'error');
    var existing = state.pieces.filter(function (p) { return p.lengthMm === length; })[0];
    if (existing) existing.qty += qty; else state.pieces.push({ lengthMm: length, qty: qty });
    $('#p-length').value = ''; $('#p-length').focus();
    setStatus('', ''); renderPieces();
  }

  function calculate() {
    var stockMm = Number($('#stock').value) * 1000, kerf = Number($('#kerf').value) || 0;
    if (!(stockMm > 0)) return setStatus(t('needStock'), 'error');
    if (!state.pieces.length) return setStatus(t('needPieces'), 'error');
    var plan = window.SteelCutting.plan({ stockMm: stockMm, kerfMm: kerf, pieces: state.pieces });
    state.plan = plan; state.stockMm = stockMm; state.kerf = kerf;
    if (!plan.ok) { $('#result').hidden = true; return setStatus(plan.error === 'tooMany' ? t('tooMany') : t('tooLong').replace('{l}', plan.tooLong.map(function (l) { return fmt(l, 2); }).join(', ')), 'error'); }
    setStatus(plan.tooLong.length ? t('tooLong').replace('{l}', plan.tooLong.map(function (l) { return fmt(l, 2); }).join(', ')) : '', plan.tooLong.length ? 'error' : '');
    renderPlan();
  }

  function renderPlan() {
    var plan = state.plan; if (!plan || !plan.ok) return;
    var kg = currentKgPerM(), stockM = state.stockMm / 1000, stats = [];
    stats.push('<div class="cut-stat main"><span>' + esc(t('bars')) + '</span><strong>' + plan.totalBars + '</strong></div>');
    stats.push('<div class="cut-stat"><span>' + esc(t('pieces')) + '</span><strong>' + plan.pieceCount + '</strong></div>');
    stats.push('<div class="cut-stat"><span>' + esc(t('used')) + '</span><strong>' + fmt(plan.usedMm / 1000, 2) + ' ' + t('uM') + '</strong></div>');
    stats.push('<div class="cut-stat"><span>' + esc(t('waste')) + '</span><strong>' + fmt(plan.wasteMm / 1000, 2) + ' ' + t('uM') + ' (' + fmt(plan.wastePct, 1) + '%)</strong></div>');
    if (kg > 0) {
      stats.push('<div class="cut-stat"><span>' + esc(t('buyKg')) + '</span><strong>' + fmt(plan.totalBars * stockM * kg, 1) + ' ' + t('uKg') + '</strong></div>');
      stats.push('<div class="cut-stat"><span>' + esc(t('wasteKg')) + '</span><strong>' + fmt(plan.wasteMm / 1000 * kg, 1) + ' ' + t('uKg') + '</strong></div>');
    }
    $('#summary').innerHTML = stats.join('');
    $('#patterns').innerHTML = plan.patterns.map(function (pattern) {
      return '<div class="cut-pattern"><b>' + esc(t('group').replace('{c}', pattern.count)) + '</b> <span>' + pattern.cuts.map(function (c) { return fmt(c, 2); }).join(' + ') + '</span> <small>â€” '
        + esc(t('leftover')) + ' ' + fmt(pattern.wasteMm, 1) + ' ' + t('uMm') + '</small></div>';
    }).join('');
    $('#result-hint').textContent = plan.totalBars === plan.lowerBound ? t('optimal') : t('lowerBound').replace('{n}', plan.lowerBound);
    $('#result').hidden = false;
  }

  function planText() {
    var plan = state.plan; if (!plan || !plan.ok) return '';
    var lines = [(document.documentElement.lang === 'en' ? 'SteelFlow' : 'ط­ط§ط³ط¨ط© ط§ظ„ظ…ط¹ط§ط¯ظ†') + ' â€” ' + t('planHeader'), t('bars') + ': ' + plan.totalBars + ' أ— ' + fmt(state.stockMm / 1000, 3) + ' ' + t('uM')];
    plan.patterns.forEach(function (p) { lines.push(p.count + ' أ— [' + p.cuts.map(function (c) { return fmt(c, 2); }).join(' + ') + ']  ' + t('leftover') + ' ' + fmt(p.wasteMm, 1) + ' ' + t('uMm')); });
    lines.push(t('waste') + ': ' + fmt(plan.wasteMm / 1000, 2) + ' ' + t('uM') + ' (' + fmt(plan.wastePct, 1) + '%)');
    return lines.join('\n');
  }

  function addToProject() {
    var plan = state.plan, kind = $('#kind').value;
    if (!plan || !plan.ok) return;
    var item = { id: SteelStore.uid('result-'), lengthM: state.stockMm / 1000, quantity: plan.totalBars };
    if (kind === 'catalog' && state.profile) { item.type = 'profile'; item.profileId = state.profile.id; }
    else if (kind === 'rebar') { item.type = 'roundBar'; item.diameterMm = Number($('#rebar-diameter').value); }
    else return toast(t('noWeight'));
    var result = window.SteelCalculator.calculateItem(item, profileById);
    if (!result.valid) return toast(t('noWeight'));
    item.kilograms = result.kilograms;
    var store = SteelStore.load(), project = SteelStore.active(store);
    project.items.unshift(item);
    if (!SteelStore.save(store)) return toast(t('saveError'));
    toast(t('addedToast').replace('{p}', project.name));
  }

  function setLanguage(language) {
    state.language = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = (document.documentElement.lang === 'en' ? 'SteelFlow' : 'ط­ط§ط³ط¨ط© ط§ظ„ظ…ط¹ط§ط¯ظ†');
    document.querySelectorAll('[data-copy]').forEach(function (el) { el.textContent = t(el.dataset.copy); });
    document.querySelectorAll('[data-copy-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.copyAria)); });
    document.querySelectorAll('option[data-unit]').forEach(function (el) { el.textContent = t(el.dataset.unit); });
    $('#profile-search').placeholder = t('search');
    try { localStorage.setItem('steelflow-language', language); } catch (error) { console.error('Unable to save language:', error); }
    updatePicked(); renderPieces(); renderPlan();
    document.documentElement.classList.remove('i18n-pending');
  }

  function initialize() {
    renderProfiles();
    $('#profile-search').addEventListener('input', renderProfiles);
    $('#profile-picker').addEventListener('change', function (event) { state.profile = profileById[event.target.value] || null; updatePicked(); renderPlan(); });
    $('#kind').addEventListener('change', function () { updatePicked(); renderPlan(); });
    $('#rebar-diameter').addEventListener('change', function () { updatePicked(); renderPlan(); });
    $('#add-piece').addEventListener('click', addPiece);
    $('#p-length').addEventListener('keydown', function (event) { if (event.key === 'Enter') addPiece(); });
    $('#piece-list').addEventListener('click', function (event) {
      var button = event.target.closest('[data-remove]'); if (!button) return;
      state.pieces.splice(Number(button.dataset.remove), 1); renderPieces();
    });
    $('#calculate').addEventListener('click', calculate);
    $('#add-to-project').addEventListener('click', addToProject);
    $('#copy-plan').addEventListener('click', async function () {
      try { await navigator.clipboard.writeText(planText()); toast(t('copied')); } catch (error) { console.error('Unable to copy plan:', error); toast(t('copyError')); }
    });
    window.steelflowSetLanguage = setLanguage;
    setLanguage(state.language);
    if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./service-worker.js').catch(function (e) { console.error('Service worker registration failed:', e); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize); else initialize();
})();

