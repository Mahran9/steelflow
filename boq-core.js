/* Bill-of-quantities import: parse pasted/CSV/XLSX rows and match descriptions to catalogue sections.
   Pure logic (no DOM): browser (window.SteelBoq) and Node (module.exports). */
(function (root) {
  'use strict';

  var ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function latinDigits(value) {
    return String(value).replace(/[٠-٩]/g, function (d) { return String(ARABIC_DIGITS.indexOf(d)); }).replace(/٫/g, '.').replace(/٬/g, ',');
  }

  // Canonical key: lower case, latin digits, no spaces/quotes, "×" -> "x", "ø" variants unified, "IPE-200" -> "ipe200".
  function squash(value) {
    return latinDigits(value).toLowerCase()
      .replace(/[×✕*]/g, 'x').replace(/[⌀φϕ∅]/g, 'ø')
      .replace(/["'`“”″′]/g, '').replace(/\s+/g, '')
      .replace(/([a-zø])-(?=\d)/g, '$1');
  }

  function parseNumber(value) {
    var s = latinDigits(value).replace(/(?:^|\s)(?:pcs?|nos?\.?|ea|each|units?|mtrs?|meters?|metres?|m|cm|kg|عدد|قطعة|قطع|حبة|حبه|متر|م|طن)(?=\s|$)/gi, ' ').replace(/\s/g, '');
    if (!s) return NaN;
    if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
    else s = s.replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
  }

  function buildIndex(profiles) {
    var keys = Object.create(null), dims = Object.create(null);
    profiles.forEach(function (p) {
      var k = squash(p.name);
      if (!keys[k]) keys[k] = p;
      if (p.dimensions) {
        var d = squash(p.dimensions);
        (dims[d] = dims[d] || []).push(p);
      }
    });
    return { keys: keys, dims: dims };
  }

  var HINTS = [
    [/مربع|square|\bshs\b|box/i, ['SHS']],
    [/مستطيل|rectang|\brhs\b/i, ['RHS']],
    [/زاوي|angle|\bl-?\s?\d/i, ['L']],
    [/ماسور|مواسير|أنبوب|انبوب|pipe|\bchs\b|tube|دائري|round tube/i, ['CHS', 'Tube']],
    [/شريح|شرائح|flat|\bfb\b/i, ['FB']],
    [/لوح|ألواح|الواح|صفيح|plate|sheet/i, ['Sheet']],
    [/تسليح|سيخ|اسياخ|أسياخ|rebar|bar|ø/i, ['Rebar']]
  ];
  var PREFERENCE = ['SHS', 'RHS', 'CHS', 'L', 'Sheet', 'FB', 'Rebar', 'SQ', 'Tube'];

  function materialHint(text) {
    var s = latinDigits(text).toLowerCase();
    if (/stainless|ستانلس|ستنلس|استانلس|inox|ss ?3\d\d|سستانلس/.test(s)) return 'SS';
    if (/alumin|ألمنيوم|المنيوم|الومنيوم|ألومنيوم|\balu\b/.test(s)) return 'AL';
    return 'steel';
  }

  function allowedByMaterial(profile, material) {
    var f = profile.family;
    var isAl = f.indexOf('AL-') === 0, isSs = f.indexOf('SS-') === 0;
    if (material === 'AL') return isAl;
    if (material === 'SS') return isSs;
    return !isAl && !isSs;
  }

  function extractLength(text) {
    var s = latinDigits(text).toLowerCase();
    var m = /(?:^|[^a-z0-9.]|x)(\d+(?:\.\d+)?)\s*(?:m|م|متر|mtr|meters?|metres?)(?![a-zA-Z])/.exec(s);
    if (m) return Number(m[1]);
    var mm = /(?:^|[^0-9.x])(\d{3,5})\s*mm(?![a-z])/.exec(s);
    return mm && Number(mm[1]) >= 500 ? Number(mm[1]) / 1000 : null;
  }

  function orderByPreference(list) {
    return list.slice().sort(function (a, b) {
      var ia = PREFERENCE.indexOf(a.family), ib = PREFERENCE.indexOf(b.family);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }

  function lookupPrefixed(index, material, prefix, dims) {
    for (var cut = 0; cut < prefix.length; cut++) {
      var base = prefix.slice(cut) + dims;
      if (material === 'AL' || material === 'SS') {
        var m = index.keys[material.toLowerCase() + base];
        if (m) return m;
      }
      var hit = index.keys[base];
      if (hit && allowedByMaterial(hit, material)) return hit;
      if (hit && material === 'steel') return hit;
    }
    return null;
  }

  // Returns { status: 'exact'|'dims'|'ambiguous'|'plate'|'none', profile, candidates, plate, lengthM }
  function matchText(text, index) {
    var raw = String(text || '');
    var s = squash(raw.replace(/(\d)[oO](?=[xX\u00d7*\d])/g, '$10').replace(/(\d)[ \t]+(?=\d)(?!\d+\/)/g, '$1 # '));
    var material = materialHint(raw);
    var lengthM = extractLength(raw);
    var found = null;

    // schedule pipes: 2" SCH40, 1-1/4 inch sch 80
    var sch = /(\d+(?:-\d\/\d|\/\d)?)(?:inch|in|pipe)?[^a-z0-9]*sch(10|40|80)/.exec(s);
    if (sch) found = index.keys['pipe' + sch[1] + 'sch' + sch[2]] || null;
    var dn = /dn(\d+)/.exec(s);
    if (!found && dn) found = index.keys['gipipedn' + dn[1] + (/heavy|ثقيل/.test(s) ? 'heavy' : 'medium')] || null;

    if (!found) {
      var re = /([a-zø\-]{1,10})(\d+(?:\.\d+)?(?:x\d+(?:\.\d+)?){0,3})/g, m;
      while ((m = re.exec(s))) {
        var parts = m[2].split('x'), hit = null;
        for (var n = parts.length; n >= 1 && !hit; n--) hit = lookupPrefixed(index, material, m[1], parts.slice(0, n).join('x'));
        if (hit) { found = hit; break; }
      }
    }
    if (found) return { status: 'exact', profile: found, candidates: [found], lengthM: lengthM, material: material };

    // dimensions only: "50x50x3", "1250x2500x10"
    var dm = /(\d+(?:\.\d+)?(?:x\d+(?:\.\d+)?){1,3})/.exec(s);
    var hintFamilies = null;
    HINTS.forEach(function (h) { if (!hintFamilies && h[0].test(raw)) hintFamilies = h[1]; });
    if (dm) {
      var cands = (index.dims[dm[1]] || []).filter(function (p) { return allowedByMaterial(p, material); });
      if (hintFamilies) {
        var narrowed = cands.filter(function (p) { return hintFamilies.indexOf(p.family.replace(/^(AL|SS)-/, '')) !== -1; });
        if (narrowed.length) cands = narrowed;
      }
      cands = orderByPreference(cands);
      if (cands.length === 1) return { status: 'dims', profile: cands[0], candidates: cands, lengthM: lengthM, material: material };
      if (cands.length > 1) return { status: 'ambiguous', profile: cands[0], candidates: cands.slice(0, 6), lengthM: lengthM, material: material };
      var parts = dm[1].split('x').map(Number);
      if (parts.length === 3 && hintFamilies && hintFamilies[0] === 'Sheet') {
        return { status: 'plate', profile: null, candidates: [], plate: { widthMm: parts[0], lengthMm: parts[1], thicknessMm: parts[2] }, lengthM: lengthM, material: material };
      }
      return { status: 'none', profile: null, candidates: [], lengthM: lengthM, material: material };
    }

    // single diameter: rebar / round bars ("Ø16", "سيخ 16 مم", "16mm rebar")
    var one = /(?:ø|d|t|y|dia)?(\d{1,3}(?:\.\d+)?)(?:mm|مم)?/.exec(s);
    var wantsBar = /ø|rebar|تسليح|سيخ|اسياخ|أسياخ|bar|حديد\s*\d/i.test(raw) || /(\d)(mm|مم)/.test(s);
    if (one && wantsBar) {
      var cs = (index.dims[one[1]] || []).filter(function (p) { return allowedByMaterial(p, material) && /Rebar|RB$|^SQ$|HEX/.test(p.family); });
      cs = orderByPreference(cs);
      if (cs.length) return { status: cs.length === 1 ? 'dims' : 'ambiguous', profile: cs[0], candidates: cs.slice(0, 6), lengthM: lengthM, material: material };
    }
    return { status: 'none', profile: null, candidates: [], lengthM: lengthM, material: material };
  }

  // ---- table parsing ----------------------------------------------------------------------
  function parseDelimited(textValue) {
    var s = String(textValue).replace(/^﻿/, '').replace(/\r\n?/g, '\n');
    var first = s.split('\n').slice(0, 5).join('\n');
    var delimiter = '\t';
    if (first.indexOf('\t') === -1) delimiter = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
    var rows = [], row = [], cell = '', quoted = false;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (quoted) {
        if (c === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c;
      } else if (c === '"' && cell === '') quoted = true;
      else if (c === delimiter) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += c;
    }
    row.push(cell); rows.push(row);
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
  }

  var HEADER = {
    desc: /desc|item|section|material|name|الوصف|البند|الصنف|المادة|البيان|الاسم|المقطع/i,
    qty: /qty|quantity|\bno\.?$|nos|pcs|count|الكمية|العدد|عدد|الكميه/i,
    len: /length|\blen\b|الطول|طول/i
  };

  function detect(rows, index) {
    var width = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0);
    var header = false, mapping = { desc: -1, qty: -1, len: -1 };
    var head = rows[0] || [];
    var hits = 0;
    ['desc', 'qty', 'len'].forEach(function (k) {
      for (var c = 0; c < head.length; c++) {
        if (HEADER[k].test(String(head[c])) && Number.isNaN(parseNumber(head[c])) && mapping[k] === -1 && [mapping.desc, mapping.qty, mapping.len].indexOf(c) === -1) { mapping[k] = c; hits++; break; }
      }
    });
    header = hits >= 2 || (hits === 1 && head.length > 1 && rows.length > 1 && head.every(function (x) { return Number.isNaN(parseNumber(x)); }) && mapping.desc !== -1);
    if (!header) mapping = { desc: -1, qty: -1, len: -1 };
    var body = rows.slice(header ? 1 : 0, (header ? 1 : 0) + 40);
    function numericShare(c) {
      var vals = rows.slice(header ? 1 : 0, (header ? 1 : 0) + 40).map(function (r) { return String(r[c] || '').trim(); }).filter(Boolean);
      return vals.length ? vals.filter(function (v) { return !Number.isNaN(parseNumber(v)); }).length / vals.length : 0;
    }
    if (mapping.desc !== -1 && numericShare(mapping.desc) > 0.6) {
      // e.g. an "Item" header that is really a row-number column
      var alt = -1;
      for (var h = 0; h < head.length; h++) {
        if (h !== mapping.desc && h !== mapping.qty && h !== mapping.len && /desc|name|section|الوصف|البيان|الاسم|المقطع|البند|الصنف/i.test(String(head[h]))) { alt = h; break; }
      }
      mapping.desc = alt;
    }
    if (mapping.desc === -1) {
      var best = -1, bestScore = -1;
      for (var c2 = 0; c2 < width; c2++) {
        var score = 0;
        body.forEach(function (r) { var v = String(r[c2] || ''); if (v && Number.isNaN(parseNumber(v)) && matchText(v, index).status !== 'none') score++; });
        if (score > bestScore) { bestScore = score; best = c2; }
      }
      if (bestScore <= 0) {
        best = 0;
        var longest = -1;
        for (var c3 = 0; c3 < width; c3++) {
          var len = body.reduce(function (a, r) { var v = String(r[c3] || ''); return a + (Number.isNaN(parseNumber(v)) ? v.length : 0); }, 0);
          if (len > longest) { longest = len; best = c3; }
        }
      }
      mapping.desc = best;
    }
    if (mapping.qty === -1) {
      var candidates = [];
      for (var c4 = 0; c4 < width; c4++) {
        if (c4 === mapping.desc || c4 === mapping.len) continue;
        var vals = body.map(function (r) { return parseNumber(r[c4]); }).filter(function (n) { return !Number.isNaN(n); });
        var nonEmpty = body.filter(function (r) { return String(r[c4] || '').trim() !== ''; }).length;
        var isSeq = vals.length > 2 && vals.every(function (n, i) { return n === vals[0] + i; });
        if (vals.length && vals.length >= nonEmpty * 0.6 && !isSeq) candidates.push({ col: c4, ints: vals.every(function (n) { return Number.isInteger(n); }) });
      }
      var pick = candidates.filter(function (c) { return c.ints; })[0] || candidates[0];
      if (pick) mapping.qty = pick.col;
      if (!header && mapping.len === -1 && pick) {
        var next = candidates.filter(function (c) { return c.col !== pick.col; })[0];
        if (next) mapping.len = next.col;
      }
    }
    return { header: header, mapping: mapping, width: width };
  }

  function extractQty(text) {
    var t = String(text).toLowerCase().replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); });
    var m = t.match(/(?:qty|quantity|الكمية|الكميه|العدد|عدد)\s*[:=]?\s*(\d+(?:\.\d+)?)/) || t.match(/(\d+(?:\.\d+)?)\s*(?:pcs?|nos?\.?|ea|each|units?|عدد|قطعة|قطع|حبة|حبه|ع)\b/);
    return m ? Number(m[1]) : NaN;
  }

  function buildItems(rows, header, mapping, index) {
    var out = [];
    rows.slice(header ? 1 : 0).forEach(function (r, i) {
      var text = String(r[mapping.desc] || '').trim();
      if (!text || !Number.isNaN(parseNumber(text))) return;
      var match = matchText(text, index);
      var qty = mapping.qty >= 0 ? parseNumber(r[mapping.qty]) : NaN;
      if (Number.isNaN(qty)) qty = extractQty(text);
      var len = mapping.len >= 0 ? parseNumber(r[mapping.len]) : NaN;
      if (Number.isNaN(len) && match.lengthM) len = match.lengthM;
      if (!Number.isNaN(len) && len >= 100) len = len / 1000; // millimetres
      out.push({ row: i + (header ? 2 : 1), text: text, match: match, quantity: Number.isFinite(qty) && qty >= 1 ? Math.round(qty) : 1,
        lengthM: Number.isFinite(len) && len > 0 ? len : null, include: match.status !== 'none' });
    });
    return out;
  }

  var api = { squash: squash, parseNumber: parseNumber, buildIndex: buildIndex, matchText: matchText, extractLength: extractLength, extractQty: extractQty,
    parseDelimited: parseDelimited, detect: detect, buildItems: buildItems };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SteelBoq = api;
})(typeof window !== 'undefined' ? window : globalThis);
