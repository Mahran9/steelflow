(function () {
  'use strict';
  var S = window.SteelSections;
  var profiles = window.STEEL_PROFILES;
  var $ = function (s) { return document.querySelector(s); };
  var copy = {
    ar: {
      tagline: 'ط¬ط¯ط§ظˆظ„ ط§ظ„ظ…ظ‚ط§ط·ط¹', eyebrow: 'ظ…ط±ط¬ط¹ ظ‡ظ†ط¯ط³ظٹ ظ„ظ„ظ…ظ‚ط§ط·ط¹', title: 'ط¬ط¯ط§ظˆظ„ ط§ظ„ظ…ظ‚ط§ط·ط¹ ظˆط§ظ„ظ…ظ‚ط§ط±ظ†ط©',
      lead: 'ط§ظ„ظˆط²ظ† ظˆط§ظ„ظ…ط³ط§ط­ط© ظˆط¹ط²ظˆظ… ط§ظ„ظ‚طµظˆط± ظˆظ…ط¹ط§ظ…ظ„ ط§ظ„ظ…ظ‚ط·ط¹ ظˆظ…ط³ط§ط­ط© ط§ظ„ط³ط·ط­ ظ„ظƒظ„ ظ…ظ‚ط·ط¹طŒ ظ…ط¹ ظ…ظ‚ط§ط±ظ†ط© ظ…ظ‚ط·ط¹ظٹظ† ط¬ظ†ط¨ظ‹ط§ ط¥ظ„ظ‰ ط¬ظ†ط¨.',
      search: 'ط§ط¨ط­ط« ط¯ط§ط®ظ„ ط§ظ„ط¹ط§ط¦ظ„ط©طŒ ظ…ط«ظ„ 200 ط£ظˆ HEB', all: 'ط§ظ„ظƒظ„', hintAll: 'ط§ظƒطھط¨ ظپظٹ ط§ظ„ط¨ط­ط« ظ„ط¹ط±ط¶ ظ†طھط§ط¦ط¬ ظ…ظ† ظƒظ„ ط§ظ„ط¹ط§ط¦ظ„ط§طھ.', noRows: 'ظ„ط§ طھظˆط¬ط¯ ظ…ظ‚ط§ط·ط¹ ظ…ط·ط§ط¨ظ‚ط©.',
      compareTitle: 'ظ…ظ‚ط§ط±ظ†ط© ظ…ظ‚ط·ط¹ظٹظ†', compareHint: 'ط§ط®طھط± ظ…ظ‚ط·ط¹ظٹظ† ظ…ظ† ط§ظ„ط¬ط¯ظˆظ„ ط¨ط¹ظ„ط§ظ…ط© ط§ظ„ظ…ظ‚ط§ط±ظ†ط©.', clear: 'ظ…ط³ط­ ط§ظ„ظ…ظ‚ط§ط±ظ†ط©', pickMore: 'ط§ط®طھط± ظ…ظ‚ط·ط¹ظ‹ط§ ط¢ط®ط± ظ„ظ„ظ…ظ‚ط§ط±ظ†ط©.',
      name: 'ط§ظ„ظ…ظ‚ط·ط¹', kg: 'ظƒط¬ظ…/ظ…', area: 'ط§ظ„ظ…ط³ط§ط­ط© ط³ظ…آ²', h: 'h ظ…ظ„ظ…', b: 'b ظ…ظ„ظ…', tw: 'tw ظ…ظ„ظ…', tf: 'tf ظ…ظ„ظ…', ix: 'Ix ط³ظ…âپ´', iy: 'Iy ط³ظ…âپ´', wx: 'Wx ط³ظ…آ³', wy: 'Wy ط³ظ…آ³', rx: 'ix ط³ظ…', ry: 'iy ط³ظ…',
      status_table: 'ط¬ط¯ظˆظ„ ظ…طµظ†ظ‘ط¹', status_theory: 'ظ…ط­ط³ظˆط¨ ظ†ط¸ط±ظٹظ‹ط§', status_review: 'ظ‚ظٹط¯ ط§ظ„ظ…ط±ط§ط¬ط¹ط©', surf: 'ط³ط·ط­ ظ…آ²/ظ…', bar6: 'ظ‚ط¶ظٹط¨ 6 ظ… ظƒط¬ظ…', eff: 'Ix ظ„ظƒظ„ ظƒط¬ظ…', cmp: 'ظ‚ط§ط±ظ†', diff: 'ط§ظ„ظپط±ظ‚', note: 'ط§ظ„ظ‚ظٹظ… ط§ظ„ظ‡ظ†ط¯ط³ظٹط© ظ…ط­ط³ظˆط¨ط© ظ…ظ† ط§ظ„ط£ط¨ط¹ط§ط¯ ط§ظ„ط§ط³ظ…ظٹط© (EN) ظˆظ„ط§ طھط¸ظ‡ط± ط¥ظ„ط§ ظ„ظ„ظ…ظ‚ط§ط·ط¹ ط§ظ„طھظٹ طھطھظˆظپط± ط£ط¨ط¹ط§ط¯ظ‡ط§. ظ„ظ„ط§ط³طھط±ط´ط§ط¯ ظˆظ„ظٹط³طھ ظ„ظ„طھطµظ…ظٹظ… ط§ظ„ط¥ظ†ط´ط§ط¦ظٹ.'
    },
    en: {
      tagline: 'Section tables', eyebrow: 'Engineering section reference', title: 'Section tables & comparison',
      lead: 'Weight, area, moments of inertia, section modulus and surface area for every section, with a side-by-side comparison.',
      search: 'Search this family, e.g. 200 or HEB', all: 'All', hintAll: 'Type in the search box to see results from every family.', noRows: 'No matching sections.',
      compareTitle: 'Compare two sections', compareHint: 'Tick two sections in the table.', clear: 'Clear comparison', pickMore: 'Pick one more section to compare.',
      name: 'Section', kg: 'kg/m', area: 'Area cmآ²', h: 'h mm', b: 'b mm', tw: 'tw mm', tf: 'tf mm', ix: 'Ix cmâپ´', iy: 'Iy cmâپ´', wx: 'Wx cmآ³', wy: 'Wy cmآ³', rx: 'ix cm', ry: 'iy cm',
      status_table: 'Mill table', status_theory: 'Theoretical', status_review: 'Under review', surf: 'Surface mآ²/m', bar6: '6 m bar kg', eff: 'Ix per kg', cmp: 'Compare', diff: 'Difference', note: 'Geometric values are computed from nominal EN dimensions and appear only where dimensions are available. For guidance, not structural design.'
    }
  };
  var families = ['IPE', 'IPE AA', 'HEA', 'HEB', 'IPN', 'UB', 'UC', 'T-IPE', 'T-HEA', 'T-HEB', 'UPN', 'UPE', 'PFC', 'C-US', 'C', 'Z', 'CU', 'W', 'HW', 'HM', 'HN', 'JIS', 'SHS', 'RHS', 'CHS', 'SCH10', 'SCH40', 'SCH80', 'GI-M', 'GI-H', 'Tube', 'SS-SHS', 'SS-RHS', 'SS-CHS', 'AL-SHS', 'AL-RHS', 'AL-CHS', 'L', 'AL-L', 'AL-U', 'SS-L', 'SS-U', 'Rebar', 'RebarUS', 'SQ', 'HEX', 'SS-RB', 'AL-RB', 'FB', 'Sheet', 'SS-Sheet', 'SS-FB', 'AL-Sheet', 'AL-FB', 'SS316-Sheet', 'SS316-FB', 'SS316-RB', 'SS316-SHS', 'SS316-RHS', 'SS316-CHS', 'SS316-L', 'GI-Sheet', 'CI-RB', 'CI-SQ', 'CI-FB', 'COP-RB', 'COP-FB', 'COP-Sheet', 'COP-Tube', 'BRS-RB', 'BRS-FB', 'BRS-Sheet', 'BRZ-RB'];
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'ar', family: 'IPE', query: '', sort: 'name', dir: 1, picked: [] };
  var rowCache = Object.create(null);

  function t(key) { return copy[state.lang][key] || key; }
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, digits) {
    if (v === null || v === undefined || !Number.isFinite(v)) return 'â€”';
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: digits === undefined ? 2 : digits }).format(v);
  }
  function norm(v) {
    return String(v).toLowerCase().replace(/[أ—]/g, 'x').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim();
  }

  function rowFor(p) {
    if (rowCache[p.id]) return rowCache[p.id];
    var d = S.details(p), pr = d.props, dims = d.dims || {};
    var row = {
      p: p, name: p.name, kg: d.kgPerM, area: pr ? pr.areaCm2 : d.areaCm2, h: dims.h || null, b: dims.b || null, tw: dims.tw || null, tf: dims.tf || null,
      ix: pr ? pr.ixCm4 : null, iy: pr ? pr.iyCm4 : null, wx: pr ? pr.wxCm3 : null, wy: pr ? pr.wyCm3 : null,
      rx: pr ? pr.rxCm : null, ry: pr ? pr.ryCm : null, surf: d.surfaceM2PerM, bar6: d.kgPer6m,
      eff: pr ? pr.ixCm4 / d.kgPerM : null
    };
    rowCache[p.id] = row;
    return row;
  }

  var cols = [['name', 0], ['kg', 2], ['area', 2], ['h', 0], ['b', 0], ['ix', 1], ['iy', 1], ['wx', 1], ['wy', 1], ['surf', 3]];

  function visibleRows() {
    var q = norm(state.query);
    var list = profiles.filter(function (p) {
      if (state.family !== 'ALL' && p.family !== state.family) return false;
      return !q || norm(p.name + ' ' + p.family).indexOf(q) !== -1;
    });
    if (state.family === 'ALL' && !q) return [];
    var rows = list.slice(0, 220).map(rowFor);
    var key = state.sort, dir = state.dir;
    rows.sort(function (a, b) {
      var x = a[key], y = b[key];
      if (key === 'name') return dir * String(x).localeCompare(String(y), 'en', { numeric: true });
      if (x === null) return 1;
      if (y === null) return -1;
      return dir * (x - y);
    });
    return rows;
  }

  // Names for the generic family codes (international designations such as IPE, HEA or SHS stay as they are);
  // same wording as the calculator page.
  var FAMILY_AR = { SS: 'ط³طھط§ظ†ظ„ط³ 304', SS316: 'ط³طھط§ظ†ظ„ط³ 316', AL: 'ط£ظ„ظ…ظ†ظٹظˆظ…', CI: 'ط­ط¯ظٹط¯ ط²ظ‡ط±', COP: 'ظ†ط­ط§ط³', BRS: 'ط¨ط±ط§طµ', BRZ: 'ط¨ط±ظˆظ†ط²', GI: 'ظ…ط¬ظ„ظپظ†' };
  var FAMILY_EN = { SS: 'Stainless 304', SS316: 'Stainless 316', AL: 'Aluminium', CI: 'Cast iron', COP: 'Copper', BRS: 'Brass', BRZ: 'Bronze', GI: 'Galvanised' };
  var KIND_AR = { Sheet: 'ط£ظ„ظˆط§ط­', FB: 'ط´ط±ط§ط¦ط­', RB: 'ط£ط³ظٹط§ط® ط¯ط§ط¦ط±ظٹط©', SQ: 'ظ…ط±ط¨ط¹ ظ…طµظ…طھ', SHS: 'ظ…ط±ط¨ط¹ ظ…ط¬ظˆظپ', RHS: 'ظ…ط³طھط·ظٹظ„ ظ…ط¬ظˆظپ', CHS: 'ط£ظ†ط§ط¨ظٹط¨', Tube: 'ط£ظ†ط§ط¨ظٹط¨', L: 'ط²ظˆط§ظٹط§', U: 'ظ‚ظ†ظˆط§طھ', HEX: 'ط³ط¯ط§ط³ظٹ ظ…طµظ…طھ', Rebar: 'ط­ط¯ظٹط¯ طھط³ظ„ظٹط­', RebarUS: 'ط­ط¯ظٹط¯ طھط³ظ„ظٹط­ ط£ظ…ط±ظٹظƒظٹ', M: 'ظ…طھظˆط³ط·', H: 'ط«ظ‚ظٹظ„' };
  var KIND_EN = { Sheet: 'Sheets', FB: 'Flat bars', RB: 'Round bars', SQ: 'Square bars', SHS: 'SHS', RHS: 'RHS', CHS: 'Pipes', Tube: 'Tubes', L: 'Angles', U: 'Channels', HEX: 'Hex bars', Rebar: 'Rebar', RebarUS: 'US rebar', M: 'medium', H: 'heavy' };
  var BARE = ['Sheet', 'FB', 'SQ', 'Tube', 'HEX', 'Rebar', 'RebarUS'];
  function familyLabel(family) {
    var ar = state.lang === 'ar';
    if (BARE.indexOf(family) !== -1) return (ar ? KIND_AR : KIND_EN)[family];
    var m = /^([A-Z0-9]+)-(.+)$/.exec(family || '');
    if (!m || !FAMILY_AR[m[1]] || !KIND_AR[m[2]]) return family;
    return ar ? FAMILY_AR[m[1]] + ' آ· ' + KIND_AR[m[2]] : FAMILY_EN[m[1]] + ' آ· ' + KIND_EN[m[2]];
  }

  function renderChips() {
    $('#family-chips').innerHTML = ['ALL'].concat(families).map(function (f) {
      var on = state.family === f;
      return '<button type="button" role="tab" class="chip' + (on ? ' is-active' : '') + '" aria-selected="' + on + '" data-family="' + esc(f) + '">' + esc(f === 'ALL' ? t('all') : familyLabel(f)) + '</button>';
    }).join('');
  }

  function renderTable() {
    var rows = visibleRows();
    $('#data-table thead').innerHTML = '<tr>' + cols.map(function (c) {
      var active = state.sort === c[0];
      return '<th><button type="button" class="sort' + (active ? ' is-sorted' : '') + '" data-sort="' + c[0] + '">' + esc(t(c[0])) + (active ? (state.dir > 0 ? ' â–²' : ' â–¼') : '') + '</button></th>';
    }).join('') + '<th>' + esc(t('cmp')) + '</th></tr>';
    $('#data-table tbody').innerHTML = rows.map(function (r) {
      var picked = state.picked.indexOf(r.p.id) !== -1;
      return '<tr' + (picked ? ' class="is-picked"' : '') + '>' + cols.map(function (c) {
        return c[0] === 'name' ? '<th scope="row">' + esc(window.steelProfileName(r.name, state.lang)) + ' <span class="dot dot-' + S.dataStatus(r.p) + '" title="' + esc(t('status_' + S.dataStatus(r.p))) + '"></span></th>' : '<td>' + fmt(r[c[0]], c[1]) + '</td>';
      }).join('') + '<td><input type="checkbox" data-pick="' + esc(r.p.id) + '"' + (picked ? ' checked' : '') + ' aria-label="' + esc(t('cmp') + ' ' + window.steelProfileName(r.name, state.lang)) + '"></td></tr>';
    }).join('');
    $('#table-hint').textContent = state.family === 'ALL' && !state.query ? t('hintAll') : (rows.length ? t('note') : t('noRows'));
  }

  var compareRows = [['kg', 'kg', 2], ['area', 'area', 2], ['h', 'h', 0], ['b', 'b', 0], ['tw', 'tw', 1], ['tf', 'tf', 1], ['ix', 'ix', 1], ['iy', 'iy', 1],
    ['wx', 'wx', 1], ['wy', 'wy', 1], ['rx', 'rx', 2], ['ry', 'ry', 2], ['surf', 'surf', 3], ['bar6', 'bar6', 1], ['eff', 'eff', 1]];

  function renderCompare() {
    var panel = $('#compare-panel');
    panel.hidden = !state.picked.length;
    if (!state.picked.length) return;
    var a = rowFor(profiles.find(function (p) { return p.id === state.picked[0]; }));
    var bp = state.picked[1] && profiles.find(function (p) { return p.id === state.picked[1]; });
    var b = bp ? rowFor(bp) : null;
    var html = '<thead><tr><th></th><th>' + esc(window.steelProfileName(a.name, state.lang)) + '</th><th>' + (b ? esc(window.steelProfileName(b.name, state.lang)) : 'â€”') + '</th><th>' + esc(t('diff')) + '</th></tr></thead><tbody>';
    html += compareRows.map(function (c) {
      var x = a[c[1]], y = b ? b[c[1]] : null;
      var diff = 'â€”';
      if (b && x !== null && y !== null && x !== 0) {
        var pct = (y - x) / x * 100;
        diff = '<span class="' + (pct > 0 ? 'up' : pct < 0 ? 'down' : '') + '">' + (pct > 0 ? '+' : '') + fmt(pct, 1) + '%</span>';
      }
      return '<tr><th scope="row">' + esc(t(c[0])) + '</th><td>' + fmt(x, c[2]) + '</td><td>' + fmt(y, c[2]) + '</td><td>' + diff + '</td></tr>';
    }).join('');
    html += '</tbody>';
    $('#compare-table').innerHTML = html;
    $('[data-copy="compareHint"]').textContent = b ? t('compareHint') : t('pickMore');
  }

  function setLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('steelflow-language', lang); } catch (error) { /* ignore */ }
    document.title = (document.documentElement.lang === 'en' ? 'SteelFlow' : 'ط­ط§ط³ط¨ط© ط§ظ„ظ…ط¹ط§ط¯ظ†');
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (el) { el.textContent = t(el.dataset.copy); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy-placeholder]'), function (el) { el.placeholder = t(el.dataset.copyPlaceholder); });
    renderChips(); renderTable(); renderCompare();
    document.documentElement.classList.remove('i18n-pending');
  }

  $('#family-chips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-family]');
    if (!b) return;
    state.family = b.dataset.family; renderChips(); renderTable();
  });
  $('#table-search').addEventListener('input', function (e) { state.query = e.target.value; renderTable(); });
  $('#data-table').addEventListener('click', function (e) {
    var s = e.target.closest('[data-sort]');
    if (s) {
      if (state.sort === s.dataset.sort) state.dir = -state.dir; else { state.sort = s.dataset.sort; state.dir = 1; }
      renderTable();
    }
  });
  $('#data-table').addEventListener('change', function (e) {
    var c = e.target.closest('[data-pick]');
    if (!c) return;
    var id = c.dataset.pick, i = state.picked.indexOf(id);
    if (i !== -1) state.picked.splice(i, 1); else { state.picked.push(id); if (state.picked.length > 2) state.picked.shift(); }
    renderTable(); renderCompare();
    if (state.picked.length === 2) $('#compare-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  $('#compare-clear').addEventListener('click', function () { state.picked = []; renderTable(); renderCompare(); });
  window.steelflowSetLanguage = setLanguage;
  if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./service-worker.js').catch(function () {});
  setLanguage(state.lang);
})();

