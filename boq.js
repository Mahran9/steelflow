(function () {
  'use strict';
  var B = window.SteelBoq, C = window.SteelCalculator, S = window.SteelStore;
  var profiles = window.STEEL_PROFILES;
  var byId = Object.create(null), byName = Object.create(null);
  profiles.forEach(function (p) { byId[p.id] = p; byName[B.squash(p.name)] = p; });
  var index = B.buildIndex(profiles);
  var $ = function (s) { return document.querySelector(s); };

  var copy = {
    ar: {
      uKg: 'ظƒط¬ظ…', uKgm: 'ظƒط¬ظ…/ظ…', uM: 'ظ…', uMm: 'ظ…ظ…', uT: 'ط·ظ†', 
      tagline: 'ط§ط³طھظٹط±ط§ط¯ ط¬ط¯ظˆظ„ ظƒظ…ظٹط§طھ', eyebrow: 'ظ…ظ† Excel ط£ظˆ ظ†طµ ظ…ظ†ط³ظˆط®', title: 'ط§ط³طھظٹط±ط§ط¯ ط¬ط¯ظˆظ„ ط§ظ„ظƒظ…ظٹط§طھ',
      lead: 'ط§ظ„طµظ‚ ط¬ط¯ظˆظ„ ظƒظ…ظٹط§طھ ط£ظˆ ط§ط±ظپط¹ ظ…ظ„ظپ PDF / Excel / CSVطŒ ظˆظٹط·ط§ط¨ظ‚ ط§ظ„طھط·ط¨ظٹظ‚ ط§ظ„ط£طµظ†ط§ظپ طھظ„ظ‚ط§ط¦ظٹظ‹ط§ ظˆظٹط­ط³ط¨ ط§ظ„ظˆط²ظ† ط§ظ„ظƒظ„ظٹ. طµط­ظ‘ط­ ط£ظٹ ط³ط·ط± ظ„ظ… ظٹظڈطھط¹ط±ظژظ‘ظپ ط¹ظ„ظٹظ‡.',
      inTitle: 'ط£ط¯ط®ظ„ ط§ظ„ط¬ط¯ظˆظ„', inHint: 'ط§ظ†ط³ط® ط§ظ„ط£ط¹ظ…ط¯ط© ظ…ظ† Excel ظˆط§ظ„طµظ‚ظ‡ط§ ظ‡ظ†ط§طŒ ط£ظˆ ط§ط®طھط± ظ…ظ„ظپ PDF ط£ظˆ Excel. ظٹظƒظپظٹ ط¹ظ…ظˆط¯ ط§ظ„ظˆطµظپ ظˆط¹ظ…ظˆط¯ ط§ظ„ظƒظ…ظٹط©طŒ ظˆط§ظ„ط·ظˆظ„ ط§ط®طھظٹط§ط±ظٹ.',
      pastePh: 'ظ…ط«ط§ظ„:\nط§ظ„ط¨ظ†ط¯\tط§ظ„ظƒظ…ظٹط©\tط§ظ„ط·ظˆظ„\nIPE 200\t10\t6\nSHS 50x50x3\t25\t6\nط³ظٹط® ط­ط¯ظٹط¯ 16 ظ…ظ…\t100\t12', dropTitle: 'ط§ط³ط­ط¨ ط§ظ„ظ…ظ„ظپ ط¥ظ„ظ‰ ظ‡ظ†ط§ ط£ظˆ ط§ط¶ط؛ط· ظ„ظ„ط§ط®طھظٹط§ط±', dropHint: 'ظٹظ‚ط±ط£ ط§ظ„طھط·ط¨ظٹظ‚ ط§ظ„ط¬ط¯ط§ظˆظ„ ظ…ظ† ظ…ظ„ظپط§طھ PDF ظˆExcel ظˆظٹط·ط§ط¨ظ‚ ط§ظ„ط£طµظ†ط§ظپ طھظ„ظ‚ط§ط¦ظٹظ‹ط§', sample: 'طھط¬ط±ط¨ط© ط¨ظ…ط«ط§ظ„', clear: 'ظ…ط³ط­',
      resTitle: 'ط§ظ„ظ†طھظٹط¬ط©', resHint: 'ط±ط§ط¬ط¹ ط§ظ„ظ…ط·ط§ط¨ظ‚ط©طŒ ظˆط¹ط¯ظ‘ظ„ ط§ظ„ط§ط³ظ… ط£ظˆ ط§ظ„ظƒظ…ظٹط© ط£ظˆ ط§ظ„ط·ظˆظ„طŒ ظˆط£ظ„ط؛ظگ طھط­ط¯ظٹط¯ ظ…ط§ ظ„ط§ طھط±ظٹط¯ظ‡.',
      colDesc: 'ط¹ظ…ظˆط¯ ط§ظ„ظˆطµظپ', colQty: 'ط¹ظ…ظˆط¯ ط§ظ„ظƒظ…ظٹط©', colLen: 'ط¹ظ…ظˆط¯ ط§ظ„ط·ظˆظ„ (ط§ط®طھظٹط§ط±ظٹ)', hasHeader: 'ط§ظ„طµظپ ط§ظ„ط£ظˆظ„ ط¹ظ†ط§ظˆظٹظ†', none: 'â€” ظ„ط§ ظٹظˆط¬ط¯ â€”', colLabel: 'ط¹ظ…ظˆط¯',
      thRow: 'ط§ظ„ط³ط·ط±', thText: 'ط§ظ„ظˆطµظپ ط§ظ„ط£طµظ„ظٹ', thMatch: 'ط§ظ„طµظ†ظپ ط§ظ„ظ…ط·ط§ط¨ظ‚', thQty: 'ط§ظ„ط¹ط¯ط¯', thLen: 'ط§ظ„ط·ظˆظ„ ظ…', thKg: 'ط§ظ„ظˆط²ظ† ظƒط¬ظ…', thUse: 'ط¥ط¶ط§ظپط©',
      stExact: 'ظ…ط·ط§ط¨ظ‚ط©', stDims: 'ظ…ط·ط§ط¨ظ‚ط© ط¨ط§ظ„ط£ط¨ط¹ط§ط¯', stAmb: 'طھط­ظ‚ظ‚ ظ…ظ† ط§ظ„طµظ†ظپ', stPlate: 'ظ„ظˆط­ ط¨ط§ظ„ط£ط¨ط¹ط§ط¯', stNone: 'ط؛ظٹط± ظ…ط¹ط±ظˆظپ', maybe: 'ظ‡ظ„ طھظ‚طµط¯:',
      plateName: 'ظ„ظˆط­ ظ…ط®طµطµ', total: 'ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ', items: 'ط¨ظ†ط¯', unmatched: 'ط؛ظٹط± ظ…ط·ط§ط¨ظ‚', ton: 'ط·ظ†', kg: 'ظƒط¬ظ…',
      addToProject: 'ط£ط¶ظپ ط¥ظ„ظ‰ ط§ظ„ظ…ط´ط±ظˆط¹ ط§ظ„ط­ط§ظ„ظٹ', copy: 'ظ†ط³ط® ط§ظ„ظ…ظ„ط®طµ', openCalc: 'ظپطھط­ ط§ظ„ط­ط§ط³ط¨ط©', added: 'طھظ…طھ ط¥ط¶ط§ظپط© ط§ظ„ط¨ظ†ظˆط¯ ط¥ظ„ظ‰ ط§ظ„ظ…ط´ط±ظˆط¹ ط§ظ„ط­ط§ظ„ظٹ.', nothing: 'ظ„ط§ طھظˆط¬ط¯ ط¨ظ†ظˆط¯ ظ…ط­ط¯ط¯ط© ظ„ظ„ط¥ط¶ط§ظپط©.',
      saveError: 'طھط¹ط°ط± ط§ظ„ط­ظپط¸. ظ‚ط¯ ظٹظƒظˆظ† ط§ظ„طھط®ط²ظٹظ† ظ…ظ…طھظ„ط¦ظ‹ط§.', badFile: 'طھط¹ط°ط± ظ‚ط±ط§ط،ط© ط§ظ„ظ…ظ„ظپ. ط§ط³طھط®ط¯ظ… .xlsx ط£ظˆ .pdf ط£ظˆ .csv ط£ظˆ ط§ظ„طµظ‚ ط§ظ„ظ†طµ.', copied: 'طھظ… ظ†ط³ط® ط§ظ„ظ…ظ„ط®طµ.', empty: 'ظ„ظ… ط£ط¬ط¯ طµظپظˆظپظ‹ط§ ظپظٹ ط§ظ„ظ…ط¯ط®ظ„.',
      exportXlsx: 'طھطµط¯ظٹط± ط¬ط¯ظˆظ„ ظƒظ…ظٹط§طھ Excel', pdfBusy: 'ط¬ط§ط±ظچ ظ‚ط±ط§ط،ط© ظ…ظ„ظپ PDFâ€¦', pdfNoText: 'ظ„ط§ ظٹظˆط¬ط¯ ظ†طµ ظ‚ط§ط¨ظ„ ظ„ظ„ظ‚ط±ط§ط،ط© ظپظٹ ظ‡ط°ط§ ط§ظ„ظ€ PDF (ظ‚ط¯ ظٹظƒظˆظ† طµظˆط±ط© ظ…ظ…ط³ظˆط­ط© ط¶ظˆط¦ظٹظ‹ط§). ط¬ط±ظ‘ط¨ ظ†ط³ط® ط§ظ„ط¬ط¯ظˆظ„ ظٹط¯ظˆظٹظ‹ط§ ط£ظˆ ط§ط³طھط®ط¯ظ… ظ…ظ„ظپ Excel.', ocrStart: 'ط§ظ„ظ…ظ„ظپ ظ…ظ…ط³ظˆط­ ط¶ظˆط¦ظٹظ‹ط§طŒ ط¬ط§ط±ظچ طھط¬ظ‡ظٹط² ط§ظ„ظ‚ط±ط§ط،ط© ط§ظ„ط¶ظˆط¦ظٹط© (OCR)â€¦', ocrPage: 'ظ‚ط±ط§ط،ط© ط¶ظˆط¦ظٹط©: طµظپط­ط©', ocrOf: 'ظ…ظ†', ocrDone: 'طھظ…طھ ط§ظ„ظ‚ط±ط§ط،ط© ط§ظ„ط¶ظˆط¦ظٹط©. ط§ظ„ط£ط±ظ‚ط§ظ… ظˆط§ظ„ط£ط¨ط¹ط§ط¯ ظ‚ط¯ طھط­طھط§ط¬ ظ…ط±ط§ط¬ط¹ط© ط¯ظ‚ظٹظ‚ط©:', ocrMissing: 'ظ‡ط°ط§ ط§ظ„ظ…ظ„ظپ طµظˆط±ط© ظ…ظ…ط³ظˆط­ط©طŒ ظˆط§ظ„ظ‚ط±ط§ط،ط© ط§ظ„ط¶ظˆط¦ظٹط© ط؛ظٹط± ظ…ط«ط¨ظ‘طھط© ظپظٹ ظ‡ط°ظ‡ ط§ظ„ظ†ط³ط®ط©. ط´ط؛ظ‘ظ„ ط§ظ„ط£ظ…ط± npm run setup:ocr ظ‚ط¨ظ„ ط§ظ„ط±ظپط¹طŒ ط£ظˆ ط§ط³طھط®ط¯ظ… PDF ظ†طµظٹظ‹ط§ ط£ظˆ Excel.', pdfOk: 'طھظ…طھ ظ‚ط±ط§ط،ط© PDF:', pdfPages: 'طµظپط­ط©', sheetItem: 'ط§ظ„ط¨ظ†ط¯', sheetOrig: 'ط§ظ„ظˆطµظپ ط§ظ„ط£طµظ„ظٹ', sheetQty: 'ط§ظ„ظƒظ…ظٹط©', sheetLen: 'ط§ظ„ط·ظˆظ„ (ظ…)', sheetKgm: 'ظˆط²ظ† ط§ظ„ظ…طھط± (ظƒط¬ظ…/ظ…)', sheetKg: 'ط§ظ„ظˆط²ظ† ط§ظ„ظƒظ„ظٹ (ظƒط¬ظ…)', sheetNo: 'ظ…', sheetTitle: 'ط¬ط¯ظˆظ„ ظƒظ…ظٹط§طھ ط§ظ„ط£ظˆط²ط§ظ†', sheetTotal: 'ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ (ظƒط¬ظ…)', sheetTon: 'ط§ظ„ط¥ط¬ظ…ط§ظ„ظٹ (ط·ظ†)', sheetPlate: 'ظ„ظˆط­', oldXls: 'طµظٹط؛ط© .xls ط§ظ„ظ‚ط¯ظٹظ…ط© ط؛ظٹط± ظ…ط¯ط¹ظˆظ…ط©. ط§ط­ظپط¸ ط§ظ„ظ…ظ„ظپ ط¨طµظٹط؛ط© .xlsx ط£ظˆ .csv.'
    },
    en: {
      uKg: 'kg', uKgm: 'kg/m', uM: 'm', uMm: 'mm', uT: 't', 
      tagline: 'Import quantities', eyebrow: 'From Excel or pasted text', title: 'Import a bill of quantities',
      lead: 'Paste a quantity table or upload a PDF / Excel / CSV file. SteelFlow matches the sections automatically and totals the weight. Fix any row it does not recognise.',
      inTitle: 'Enter the table', inHint: 'Copy the columns from Excel and paste them here, or choose a PDF / Excel file. A description column and a quantity column are enough; length is optional.',
      pastePh: 'Example:\nItem\tQty\tLength\nIPE 200\t10\t6\nSHS 50x50x3\t25\t6\nRebar 16 mm\t100\t12', dropTitle: 'Drop a file here or tap to choose', dropHint: 'SteelFlow reads tables from PDF and Excel files and matches the sections automatically', sample: 'Try an example', clear: 'Clear',
      resTitle: 'Result', resHint: 'Review the matches, edit the name, quantity or length, and untick rows you do not want.',
      colDesc: 'Description column', colQty: 'Quantity column', colLen: 'Length column (optional)', hasHeader: 'First row is a header', none: 'â€” none â€”', colLabel: 'Column',
      thRow: 'Row', thText: 'Original text', thMatch: 'Matched section', thQty: 'Qty', thLen: 'Length m', thKg: 'Weight kg', thUse: 'Add',
      stExact: 'Matched', stDims: 'Matched by size', stAmb: 'Check section', stPlate: 'Plate by size', stNone: 'Unknown', maybe: 'Did you mean:',
      plateName: 'Custom plate', total: 'Total', items: 'items', unmatched: 'unmatched', ton: 't', kg: 'kg',
      addToProject: 'Add to current project', copy: 'Copy summary', openCalc: 'Open calculator', added: 'Items were added to the current project.', nothing: 'No selected items to add.',
      saveError: 'Unable to save. Storage may be full.', badFile: 'Unable to read the file. Use .xlsx, .pdf or .csv, or paste the text.', copied: 'Summary copied.', empty: 'No rows found in the input.',
      exportXlsx: 'Export quantity table to Excel', pdfBusy: 'Reading the PDFâ€¦', pdfNoText: 'This PDF has no readable text (it may be a scanned image). Copy the table manually or use an Excel file.', ocrStart: 'Scanned file, preparing optical text recognition (OCR)â€¦', ocrPage: 'OCR: page', ocrOf: 'of', ocrDone: 'OCR finished. Numbers and dimensions may need careful review:', ocrMissing: 'This file is a scanned image and OCR is not installed in this build. Run npm run setup:ocr before deploying, or use a text PDF or Excel.', pdfOk: 'PDF read:', pdfPages: 'pages', sheetItem: 'Section', sheetOrig: 'Original text', sheetQty: 'Qty', sheetLen: 'Length (m)', sheetKgm: 'Weight per m (kg/m)', sheetKg: 'Total weight (kg)', sheetNo: 'No.', sheetTitle: 'Weight quantity table', sheetTotal: 'Total (kg)', sheetTon: 'Total (t)', sheetPlate: 'Plate', oldXls: 'The old .xls format is not supported. Save the file as .xlsx or .csv.'
    }
  };
  var state = { lang: document.documentElement.lang === 'en' ? 'en' : 'ar', rows: [], header: false, mapping: { desc: -1, qty: -1, len: -1 }, items: [], toastTimer: null };
  // The example table in the interface language (same items in both).
  var samples = {
    ar: 'ط§ظ„ط¨ظ†ط¯\tط§ظ„ظƒظ…ظٹط©\tط§ظ„ط·ظˆظ„\nIPE 200\t10\t6\nHEA300 x 12m\t4\nSHS 50x50x3\t25\t6\nط²ط§ظˆظٹط© 50x50x5\t40\t6\nظ…ط§ط³ظˆط±ط© 2" SCH40\t12\t6\nط³ظٹط® ط­ط¯ظٹط¯ 16 ظ…ظ…\t100\t12\nظ„ظˆط­ 1250x2500x10\t5\nظ…ط±ط¨ط¹ ط³طھط§ظ†ظ„ط³ 40x40x2\t8\t6\nUPN 200\t6\t6\nط¹ظ†طµط± ط؛ظٹط± ظ…ط¹ط±ظˆظپ\t3',
    en: 'Item\tQty\tLength\nIPE 200\t10\t6\nHEA300 x 12m\t4\nSHS 50x50x3\t25\t6\nAngle 50x50x5\t40\t6\nPipe 2" SCH40\t12\t6\nRebar 16 mm\t100\t12\nPlate 1250x2500x10\t5\nStainless SHS 40x40x2\t8\t6\nUPN 200\t6\t6\nUnknown item\t3'
  };

  function t(k) { return copy[state.lang][k] || k; }
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, d) { return Number.isFinite(v) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: d === undefined ? 2 : d }).format(v) : 'â€”'; }
  function toast(message) {
    var el = $('#toast'); el.textContent = message; el.classList.add('is-visible');
    clearTimeout(state.toastTimer); state.toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  }
  function message(text) { var el = $('#boq-message'); el.hidden = !text; el.textContent = text || ''; el.className = 'price-status is-error'; }

  function lengthFor(item) {
    var p = item.match.profile;
    return item.lengthM || (p && p.defaultLengthM) || 6;
  }
  function calc(item) {
    if (item.match.profile) {
      var r = C.calculateItem({ type: 'profile', profileId: item.match.profile.id, quantity: item.quantity, lengthM: lengthFor(item) }, byId);
      return r.valid ? r.kilograms : NaN;
    }
    if (item.match.plate) {
      var pl = item.match.plate;
      var r2 = C.calculateItem({ type: 'plate', widthMm: pl.widthMm, lengthMm: pl.lengthMm, thicknessMm: pl.thicknessMm, quantity: item.quantity, material: 'steel' }, byId);
      return r2.valid ? r2.kilograms : NaN;
    }
    return NaN;
  }

  function analyze() {
    if (!state.rows.length) { $('#boq-result').hidden = true; return; }
    var d = B.detect(state.rows, index);
    state.header = d.header; state.mapping = d.mapping;
    fillMapping(d.width);
    rebuild();
  }

  function fillMapping(width) {
    var head = state.header ? state.rows[0] : [];
    function opts(selected, withNone) {
      var out = withNone ? '<option value="-1">' + esc(t('none')) + '</option>' : '';
      for (var c = 0; c < width; c++) {
        var label = (head[c] ? String(head[c]).slice(0, 24) : '') || (t('colLabel') + ' ' + (c + 1));
        out += '<option value="' + c + '"' + (selected === c ? ' selected' : '') + '>' + esc(label) + '</option>';
      }
      return out;
    }
    $('#map-desc').innerHTML = opts(state.mapping.desc, false);
    $('#map-qty').innerHTML = opts(state.mapping.qty, true);
    $('#map-len').innerHTML = opts(state.mapping.len, true);
    $('#map-qty').value = String(state.mapping.qty); $('#map-len').value = String(state.mapping.len);
    $('#map-header').checked = state.header;
  }

  function rebuild() {
    state.items = B.buildItems(state.rows, state.header, state.mapping, index);
    $('#boq-result').hidden = false;
    renderTable();
  }

  var statusIcon = { exact: ['âœ“', 'stExact', 'ok'], dims: ['âœ“', 'stDims', 'ok'], ambiguous: ['?', 'stAmb', 'warn'], plate: ['â–¤', 'stPlate', 'ok'], none: ['âœ•', 'stNone', 'bad'] };

  function rowHtml(item, i) {
    var m = item.match, st = statusIcon[m.status], kg = calc(item);
    var name = m.profile ? window.steelProfileName(m.profile.name, state.lang) : (m.plate ? t('plateName') + ' ' + m.plate.widthMm + 'أ—' + m.plate.lengthMm + 'أ—' + m.plate.thicknessMm : '');
    var chips = m.status === 'ambiguous' ? '<div class="cands"><span>' + esc(t('maybe')) + '</span>' + m.candidates.map(function (p) {
      return '<button type="button" class="chip" data-pick="' + i + '" data-name="' + esc(p.name) + '">' + esc(window.steelProfileName(p.name, state.lang)) + '</button>'; }).join('') + '</div>' : '';
    return '<tr data-i="' + i + '" class="' + (item.include ? '' : 'is-off') + '"><td class="st"><span class="pill ' + st[2] + '" title="' + esc(t(st[1])) + '">' + st[0] + '</span></td>'
      + '<td class="orig"><small>' + item.row + '</small> ' + esc(item.text) + '</td>'
      + '<td class="match-cell"><input class="m-name" list="boq-names" value="' + esc(name) + '" data-i="' + i + '" ' + (m.plate && !m.profile ? 'readonly' : '') + ' aria-label="' + esc(t('thMatch')) + '">' + chips + '</td>'
      + '<td><input class="m-qty" type="number" min="1" step="1" value="' + item.quantity + '" data-i="' + i + '"></td>'
      + '<td><input class="m-len" type="number" min="0" step="any" value="' + (m.plate && !m.profile ? '' : lengthFor(item)) + '" data-i="' + i + '" ' + (m.plate && !m.profile ? 'disabled' : '') + '></td>'
      + '<td class="kg">' + (Number.isFinite(kg) ? fmt(kg, 1) : 'â€”') + '</td>'
      + '<td><input class="m-use" type="checkbox" data-i="' + i + '" ' + (item.include && Number.isFinite(kg) ? 'checked' : '') + ' ' + (Number.isFinite(kg) ? '' : 'disabled') + '></td></tr>';
  }

  function renderTable() {
    $('#boq-table thead').innerHTML = '<tr><th></th><th>' + esc(t('thText')) + '</th><th>' + esc(t('thMatch')) + '</th><th>' + esc(t('thQty')) + '</th><th>' + esc(t('thLen')) + '</th><th>' + esc(t('thKg')) + '</th><th>' + esc(t('thUse')) + '</th></tr>';
    $('#boq-table tbody').innerHTML = state.items.map(rowHtml).join('');
    Array.prototype.forEach.call(document.querySelectorAll('#boq-table tbody tr'), function (tr, n) { tr.style.setProperty('--r', String(n)); });
    renderTotal();
  }

  function selected() { return state.items.filter(function (it) { return it.include && Number.isFinite(calc(it)); }); }

  function renderTotal() {
    var sel = selected(), total = sel.reduce(function (a, it) { return a + calc(it); }, 0);
    var bad = state.items.filter(function (it) { return it.match.status === 'none'; }).length;
    var prevTotal = state.shownTotal || 0; state.shownTotal = total;
    $('#boq-total').innerHTML = '<div class="detail"><span>' + esc(t('total')) + '</span><strong data-kg="' + total + '">' + esc(fmt(total, 1)) + ' ' + esc(t('kg')) + '</strong><small>' + esc(fmt(total / 1000, 3)) + ' ' + esc(t('ton')) + '</small></div>'
      + '<div class="detail"><span>' + esc(t('items')) + '</span><strong>' + esc(fmt(sel.length, 0)) + ' / ' + esc(fmt(state.items.length, 0)) + '</strong>' + (bad ? '<small>' + esc(fmt(bad, 0)) + ' ' + esc(t('unmatched')) + '</small>' : '') + '</div>';
    $('#boq-add').disabled = !sel.length; $('#boq-export').disabled = !sel.length;
    var el = $('#boq-total strong'), start = performance.now(), reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el && !reduce && prevTotal !== total) {
      (function tick(now) {
        var k = Math.min(1, (now - start) / 600), v = prevTotal + (total - prevTotal) * (1 - Math.pow(1 - k, 3));
        el.textContent = fmt(v, 1) + ' ' + t('kg');
        if (k < 1) requestAnimationFrame(tick);
      })(start);
    }
  }

  function updateRow(i) {
    var tr = $('#boq-table tbody tr[data-i="' + i + '"]');
    if (!tr) return;
    var item = state.items[i], kg = calc(item);
    tr.querySelector('.kg').textContent = Number.isFinite(kg) ? fmt(kg, 1) : 'â€”';
    var use = tr.querySelector('.m-use');
    use.disabled = !Number.isFinite(kg); use.checked = item.include && Number.isFinite(kg);
    tr.classList.toggle('is-off', !use.checked);
    renderTotal();
  }

  function setMatch(i, profile) {
    var item = state.items[i];
    item.match = { status: 'exact', profile: profile, candidates: [profile], lengthM: item.match.lengthM, material: item.match.material };
    item.include = true;
    renderTable();
  }

  function loadRows(rows) {
    state.rows = rows;
    message('');
    if (!rows.length) { $('#boq-result').hidden = true; message(t('empty')); return; }
    analyze();
  }
  function loadText(text) { loadRows(B.parseDelimited(text)); }

  var typing = null;
  $('#boq-text').addEventListener('input', function (e) { clearTimeout(typing); typing = setTimeout(function () { loadText(e.target.value); }, 350); });
  $('#boq-sample').addEventListener('click', function () { var sample = samples[state.lang]; $('#boq-text').value = sample; loadText(sample); });
  $('#boq-clear').addEventListener('click', function () { $('#boq-text').value = ''; state.rows = []; state.items = []; $('#boq-result').hidden = true; message(''); });
  function info(text) { var n = $('#boq-message'); n.hidden = !text; n.className = 'price-status'; n.textContent = text || ''; }
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement('script'); el.src = src; el.onload = resolve; el.onerror = function () { reject(new Error('missing')); };
      document.head.appendChild(el);
    });
  }
  function ocrEngine() {
    if (state.ocr) return state.ocr;
    var base = new URL('./vendor/tesseract/', document.baseURI).href;
    state.ocr = (window.Tesseract ? Promise.resolve() : loadScript(base + 'tesseract.min.js')).then(function () {
      return window.Tesseract.createWorker('eng+ara', 1, { workerPath: base + 'worker.min.js', corePath: base + 'core', langPath: base + 'lang', workerBlobURL: false });
    }).catch(function (error) { state.ocr = null; throw error; });
    return state.ocr;
  }
  function runOcr(file) {
    info(t('ocrStart')); busy(true);
    ocrEngine().then(function (worker) {
      return file.arrayBuffer().then(function (buf) {
        return window.SteelPdfRead.readScanned(buf, function (canvas) {
          return worker.recognize(canvas).then(function (r) { var d = r.data || r; return { words: d.words || [] }; });
        }, function (n, total) { info(t('ocrPage') + ' ' + n + ' ' + t('ocrOf') + ' ' + total); });
      });
    }).then(function (res) {
      busy(false);
      if (!res.hasText) { message(t('pdfNoText')); return; }
      $('#boq-text').value = ''; loadRows(res.rows);
      info(t('ocrDone') + ' ' + res.pages + ' ' + t('pdfPages'));
      $('#boq-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }).catch(function () { busy(false); message(t('ocrMissing')); });
  }
  function busy(on) { $('#boq-progress').hidden = !on; }
  function handleFile(file) {
    if (!file) return;
    if (file.size > 25000000) { message(t('badFile')); return; }
    if (/\.xls$/i.test(file.name)) { message(t('oldXls')); return; }
    message('');
    if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
      var note = $('#boq-message'); note.hidden = false; note.className = 'price-status'; note.textContent = t('pdfBusy'); busy(true);
      file.arrayBuffer().then(function (buf) { return window.SteelPdfRead.read(buf); }).then(function (res) {
        busy(false);
        if (!res.hasText) { runOcr(file); return; }
        $('#boq-text').value = '';
        loadRows(res.rows);
        note.hidden = false; note.className = 'price-status'; note.textContent = t('pdfOk') + ' ' + res.pages + ' ' + t('pdfPages');
        $('#boq-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }).catch(function () { busy(false); message(t('badFile')); });
    } else if (/\.xlsx$/i.test(file.name)) {
      busy(true);
      file.arrayBuffer().then(function (buf) { return window.SteelXlsxRead.read(buf); })
        .then(function (rows) { busy(false); $('#boq-text').value = ''; loadRows(rows); })
        .catch(function () { busy(false); message(t('badFile')); });
    } else {
      file.text().then(function (text) { $('#boq-text').value = text; loadText(text); }).catch(function () { message(t('badFile')); });
    }
  }
  $('#boq-file').addEventListener('change', function (e) { var file = e.target.files[0]; e.target.value = ''; handleFile(file); });
  var zone = $('#drop-zone');
  ['dragenter', 'dragover'].forEach(function (n) { zone.addEventListener(n, function (e) { e.preventDefault(); zone.classList.add('is-over'); }); });
  ['dragleave', 'drop'].forEach(function (n) { zone.addEventListener(n, function (e) { e.preventDefault(); zone.classList.remove('is-over'); }); });
  zone.addEventListener('drop', function (e) { handleFile(e.dataTransfer && e.dataTransfer.files[0]); });
  zone.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#boq-file').click(); } });
  ['#map-desc', '#map-qty', '#map-len'].forEach(function (s) {
    $(s).addEventListener('change', function () {
      state.mapping = { desc: Number($('#map-desc').value), qty: Number($('#map-qty').value), len: Number($('#map-len').value) };
      rebuild();
    });
  });
  $('#map-header').addEventListener('change', function (e) { state.header = e.target.checked; rebuild(); });

  var table = $('#boq-table');
  table.addEventListener('change', function (e) {
    var el = e.target, i = Number(el.dataset.i);
    if (!Number.isInteger(i) || !state.items[i]) return;
    var item = state.items[i];
    if (el.classList.contains('m-name')) {
      var hit = byName[B.squash(el.value)];
      if (hit) setMatch(i, hit);
      else { item.match = { status: 'none', profile: null, candidates: [], lengthM: item.match.lengthM }; item.include = false; renderTable(); }
    } else if (el.classList.contains('m-qty')) { item.quantity = Math.max(1, Math.round(Number(el.value) || 1)); el.value = item.quantity; updateRow(i); }
    else if (el.classList.contains('m-len')) { var v = Number(el.value); item.lengthM = v > 0 ? v : null; updateRow(i); }
    else if (el.classList.contains('m-use')) { item.include = el.checked; updateRow(i); }
  });
  table.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-pick]');
    if (chip) { var hit = byName[B.squash(chip.dataset.name)]; if (hit) setMatch(Number(chip.dataset.pick), hit); }
  });

  $('#boq-add').addEventListener('click', function () {
    var sel = selected();
    if (!sel.length) { toast(t('nothing')); return; }
    var store = S.load();
    var project = store.projects.filter(function (p) { return p.id === store.active; })[0] || store.projects[0];
    sel.forEach(function (it) {
      var kg = calc(it);
      if (it.match.profile) project.items.push({ id: S.uid('result-'), type: 'profile', profileId: it.match.profile.id, quantity: it.quantity, lengthM: lengthFor(it), kilograms: kg });
      else project.items.push({ id: S.uid('result-'), type: 'plate', widthMm: it.match.plate.widthMm, lengthMm: it.match.plate.lengthMm, thicknessMm: it.match.plate.thicknessMm, material: 'steel', quantity: it.quantity, kilograms: kg });
    });
    toast(S.save(store) ? t('added') : t('saveError'));
  });
  function exportXlsx() {
    var sel = selected();
    if (!sel.length) { toast(t('nothing')); return; }
    var rows = [[{ v: t('sheetTitle'), s: 7 }], [{ v: new Date().toISOString().slice(0, 10) }], [],
      [t('sheetNo'), t('sheetItem'), t('sheetOrig'), t('sheetQty'), t('sheetLen'), t('sheetKgm'), t('sheetKg')].map(function (h) { return { v: h, s: 2 }; })];
    var first = rows.length + 1;
    sel.forEach(function (it, i) {
      var r = rows.length + 1, kg = calc(it), p = it.match.profile;
      var name = p ? p.name : t('sheetPlate') + ' ' + it.match.plate.widthMm + 'أ—' + it.match.plate.lengthMm + 'أ—' + it.match.plate.thicknessMm;
      if (p) {
        var kgm = C.profileKgPerM(p) || 0, len = lengthFor(it);
        rows.push([{ v: i + 1, s: 6 }, { v: name, s: 6 }, { v: it.text, s: 6 }, { v: it.quantity, s: 6 }, { v: len, s: 3 }, { v: Math.round(kgm * 1000) / 1000, s: 3 },
          { v: Math.round(kgm * len * it.quantity * 100) / 100, f: 'D' + r + '*E' + r + '*F' + r, s: 3 }]);
      } else {
        rows.push([{ v: i + 1, s: 6 }, { v: name, s: 6 }, { v: it.text, s: 6 }, { v: it.quantity, s: 6 }, { v: '', s: 6 }, { v: '', s: 6 }, { v: Math.round(kg * 100) / 100, s: 3 }]);
      }
    });
    var last = rows.length, total = sel.reduce(function (a, it) { return a + calc(it); }, 0);
    rows.push([{ v: '', s: 8 }, { v: t('sheetTotal'), s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: Math.round(total * 100) / 100, f: 'SUM(G' + first + ':G' + last + ')', s: 4 }]);
    rows.push([{ v: '', s: 8 }, { v: t('sheetTon'), s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: '', s: 8 }, { v: Math.round(total) / 1000, f: 'G' + (last + 1) + '/1000', s: 5 }]);
    var bytes = window.SteelXlsx.build(rows, { sheetName: 'BOQ', rtl: state.lang === 'ar', widths: [6, 28, 36, 10, 12, 18, 20], merges: ['A1:G1'] });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    link.download = 'SteelFlow-BOQ-' + new Date().toISOString().slice(0, 10) + '.xlsx';
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
  }
  $('#boq-export').addEventListener('click', exportXlsx);
  $('#boq-copy').addEventListener('click', function () {
    var sel = selected(), total = sel.reduce(function (a, it) { return a + calc(it); }, 0);
    var lines = sel.map(function (it) { return (it.match.profile ? window.steelProfileName(it.match.profile.name, state.lang) : t('plateName')) + ' أ— ' + it.quantity + ' أ— ' + fmt(lengthFor(it), 2) + ' ' + t('uM') + ' = ' + fmt(calc(it), 1) + ' ' + t('uKg'); });
    lines.push(t('total') + ': ' + fmt(total, 1) + ' ' + t('uKg') + ' (' + fmt(total / 1000, 3) + ' ' + t('uT') + ')');
    var text = lines.join('\n');
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { toast(t('copied')); }, function () { toast(text); });
  });

  function setLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('steelflow-language', lang); } catch (error) { /* ignore */ }
    document.title = (document.documentElement.lang === 'en' ? 'SteelFlow' : 'ط­ط§ط³ط¨ط© ط§ظ„ظ…ط¹ط§ط¯ظ†');
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (el) { el.textContent = t(el.dataset.copy); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy-placeholder]'), function (el) { el.placeholder = t(el.dataset.copyPlaceholder); });
    if (state.rows.length) { fillMapping(state.rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0)); renderTable(); }
    document.documentElement.classList.remove('i18n-pending');
  }
  window.steelflowSetLanguage = setLanguage;
  $('#boq-names').innerHTML = profiles.map(function (p) { return '<option value="' + esc(p.name) + '">'; }).join('');
  if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./service-worker.js').catch(function () {});
  setLanguage(state.lang);
  // PDF.js is not part of the install download: warm it once while the import page is open so PDFs also work offline later.
  setTimeout(function () {
    ['./vendor/pdfjs/pdf.min.mjs', './vendor/pdfjs/pdf.worker.min.mjs'].forEach(function (u) { fetch(u).catch(function () {}); });
  }, 1500);
})();

