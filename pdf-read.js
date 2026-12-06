/* Reads the text layer of a PDF and rebuilds table rows from text positions. */
(function (root) {
  'use strict';

  // items: [{ str, x, y, w, h }] for one page (PDF coordinates, y grows upwards).
  function groupItems(items) {
    var list = items.filter(function (it) { return String(it.str).trim() !== ''; });
    list.sort(function (a, b) { return b.y - a.y || a.x - b.x; });
    var lines = [];
    list.forEach(function (it) {
      var h = it.h || 10, last = lines[lines.length - 1];
      if (last && Math.abs(last.y - it.y) <= Math.max(2.5, h * 0.45)) last.items.push(it);
      else lines.push({ y: it.y, items: [it] });
    });
    return lines.map(function (line) {
      line.items.sort(function (a, b) { return a.x - b.x; });
      var cells = [], cur = null;
      line.items.forEach(function (it) {
        var h = it.h || 10, str = it.str.trim(), part = { s: str, rtl: !!it.rtl && !/^[\d.,]+$/.test(str) };
        if (cur) {
          var gap = it.x - cur.end;
          if (gap < h * 0.6) {
            if (gap > h * 0.12) cur.parts.push({ s: ' ', rtl: null });
            cur.parts.push(part); cur.end = Math.max(cur.end, it.x + (it.w || 0)); return;
          }
          cells.push(cur);
        }
        cur = { parts: [part], start: it.x, end: it.x + (it.w || 0) };
      });
      if (cur) cells.push(cur);
      cells.forEach(function (c) { c.text = assemble(c.parts); });
      return cells;
    });
  }

  // Glyphs arrive in left-to-right screen order; Arabic runs must be read right to left.
  function assemble(parts) {
    if (!parts.some(function (p) { return p.rtl; })) return parts.map(function (p) { return p.s; }).join('');
    var kinds = parts.map(function (p, i) {
      if (p.rtl !== null) return p.rtl;
      var before = i > 0 && parts[i - 1].rtl, after = i + 1 < parts.length && parts[i + 1].rtl;
      return before && after;
    });
    var runs = [];
    parts.forEach(function (p, i) {
      var last = runs[runs.length - 1];
      if (last && last.rtl === kinds[i]) last.parts.push(p.s); else runs.push({ rtl: kinds[i], parts: [p.s] });
    });
    // Some producers split "50x50x5" around an Arabic word: [50][word][x50x5] -> [50x50x5][word].
    for (var q = 0; q + 2 < runs.length; q++) {
      var A = runs[q], R = runs[q + 1], B = runs[q + 2];
      if (!A.rtl && R.rtl && !B.rtl && /\d\s*$/.test(A.parts.join('')) && /^\s*(?:[x\u00d7*]\s*\d|["\u201d\u2033']|sch)/i.test(B.parts.join(''))) {
        runs.splice(q, 3, { rtl: false, parts: [(A.parts.join('').trim() + B.parts.join('').trim()).replace(/(\d)(?=sch)/i, '$1 ')] }, R);
      }
    }
    return runs.reverse().map(function (r) { return (r.rtl ? r.parts.reverse() : r.parts).join('').trim(); }).join(' ').replace(/\s+/g, ' ').trim().normalize('NFKC');
  }

  // Cluster atomic items into lines (top to bottom), each sorted left to right.
  function clusterLines(items) {
    var list = items.filter(function (it) { return String(it.str).trim() !== ''; });
    list.sort(function (a, b) { return b.y - a.y || a.x - b.x; });
    var lines = [];
    list.forEach(function (it) {
      var h = it.h || 10, last = lines[lines.length - 1];
      if (last && Math.abs(last.y - it.y) <= Math.max(2.5, h * 0.45)) last.items.push(it);
      else lines.push({ y: it.y, items: [it] });
    });
    lines.forEach(function (l) { l.items.sort(function (a, b) { return a.x - b.x; }); });
    return lines;
  }

  function partsOf(items) {
    var parts = [], prevEnd = null;
    items.forEach(function (it) {
      var h = it.h || 10, str = it.str.trim();
      if (prevEnd !== null && it.x - prevEnd > h * 0.12) parts.push({ s: ' ', rtl: null });
      parts.push({ s: str, rtl: !!it.rtl && !/^[\d.,]+$/.test(str) });
      prevEnd = Math.max(prevEnd === null ? -Infinity : prevEnd, it.x + (it.w || 0));
    });
    return parts;
  }

  // Finds the vertical white channels that no line of the table crosses and uses them as column borders.
  function layoutRows(items) {
    var lines = clusterLines(items), merged = groupItems(items);
    function lineH(l) { return l.items.reduce(function (m, it) { return Math.min(m, it.h || 10); }, Infinity); }
    var heights = lines.map(lineH).sort(function (a, b) { return a - b; });
    var median = heights[Math.floor(heights.length / 2)] || 10;
    var tableLines = lines.filter(function (l, i) { return merged[i] && merged[i].length >= 2 && lineH(l) <= median * 1.35; });
    if (tableLines.length < 3) return toRows(merged);
    var lo = Infinity, hi = -Infinity;
    tableLines.forEach(function (l) { l.items.forEach(function (it) { lo = Math.min(lo, it.x); hi = Math.max(hi, it.x + (it.w || 0)); }); });
    var step = 0.25, n = Math.ceil((hi - lo) / step) + 1, cover = new Array(n).fill(0);
    tableLines.forEach(function (l) {
      var seen = new Array(n).fill(false);
      l.items.forEach(function (it) {
        var a = Math.floor((it.x + 0.15 - lo) / step), b = Math.ceil((it.x + (it.w || 0) - 0.15 - lo) / step);
        for (var k = Math.max(0, a); k <= Math.min(n - 1, b); k++) seen[k] = true;
      });
      seen.forEach(function (v, k) { if (v) cover[k]++; });
    });
    var limit = tableLines.length >= 8 ? Math.max(1, Math.floor(tableLines.length * 0.06)) : 0, borders = [], start = -1;
    for (var k = 0; k <= n; k++) {
      var free = k < n && cover[k] <= limit;
      if (free && start < 0) start = k;
      if (!free && start >= 0) { if ((k - start) * step >= 0.8 && start > 0 && k < n) borders.push(lo + (start + k) / 2 * step); start = -1; }
    }
    if (!borders.length) return toRows(merged);
    function colOf(it) {
      var mid = it.x + (it.w || 0) / 2, c = 0;
      while (c < borders.length && mid > borders[c]) c++;
      return c;
    }
    var isTable = new Map(); tableLines.forEach(function (l) { isTable.set(l, true); });
    var rows = lines.map(function (l, i) {
      var buckets = [];
      l.items.forEach(function (it) { var c = colOf(it); (buckets[c] = buckets[c] || []).push(it); });
      if (!isTable.get(l)) {
        var used = Object.keys(buckets), small = lineH(l) <= median * 1.35;
        if (used.length >= 2 && small) { var multi = []; for (var q2 = 0; q2 <= borders.length; q2++) multi.push(buckets[q2] ? assemble(partsOf(buckets[q2])) : ''); return multi; }
        if (used.length !== 1) return [assemble(partsOf(l.items))];
        var single = []; for (var q = 0; q <= borders.length; q++) single.push(q === Number(used[0]) ? assemble(partsOf(l.items)) : '');
        return single;
      }
      var row = [];
      for (var c = 0; c <= borders.length; c++) row.push(buckets[c] ? assemble(partsOf(buckets[c])) : '');
      return row;
    });
    return joinExclusive(rows);
  }

  // Columns are the merged horizontal extents of the cells in every multi-cell line.
  function toRows(lines) {
    var spans = [];
    lines.forEach(function (cells) { if (cells.length > 1) cells.forEach(function (c) { spans.push([c.start, Math.max(c.end, c.start + 1)]); }); });
    spans.sort(function (a, b) { return a[0] - b[0]; });
    var cols = [];
    spans.forEach(function (sp) {
      var last = cols[cols.length - 1];
      if (last && sp[0] <= last[1] + 3) last[1] = Math.max(last[1], sp[1]); else cols.push([sp[0], sp[1]]);
    });
    if (!cols.length) return lines.map(function (cells) { return [cells.map(function (c) { return c.text; }).join(' ')]; });
    return joinExclusive(lines.map(function (cells) {
      var row = cols.map(function () { return ''; });
      cells.forEach(function (c) {
        var mid = (c.start + Math.max(c.end, c.start + 1)) / 2, best = 0, d = Infinity;
        cols.forEach(function (col, i) { var dd = mid >= col[0] && mid <= col[1] ? 0 : Math.min(Math.abs(mid - col[0]), Math.abs(mid - col[1])); if (dd < d) { d = dd; best = i; } });
        var text = c.text;
        row[best] = row[best] ? row[best] + ' ' + text : text;
      });
      return row;
    }));
  }

  // Header cells and body cells can sit at different x positions; join neighbouring columns that never overlap in a row.
  function joinExclusive(rows) {
    var width = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0), c = 0;
    rows = rows.map(function (r) { var x = r.slice(); while (x.length < width) x.push(''); return x; });
    while (c < rows[0].length - 1) {
      var clashes = rows.filter(function (r) { return r[c] !== '' && r[c + 1] !== ''; }).length;
      // a title or wrapped line may straddle two columns: tolerate it in larger tables
      if (clashes > (rows.length >= 8 ? Math.floor(rows.length * 0.1) : 0)) { c++; continue; }
      rows = rows.map(function (r) { var x = r.slice(); x.splice(c, 2, (r[c] + ' ' + r[c + 1]).trim()); return x; });
    }
    return rows;
  }

  function dropEmptyColumns(rows) {
    var width = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0), keep = [];
    for (var c = 0; c < width; c++) if (rows.some(function (r) { return String(r[c] || '').trim() !== ''; })) keep.push(c);
    return rows.map(function (r) { return keep.map(function (c) { return r[c] || ''; }); });
  }

  // A wrapped description puts its tail on its own line: join lines that only fill the description column.
  function mergeContinuations(rows) {
    function filled(r) { return r.filter(function (c) { return String(c).trim() !== ''; }).length; }
    function descCol(r) {
      var best = -1, len = 0;
      r.forEach(function (c, i) { var v = String(c).trim(); if (/[A-Za-z\u0600-\u06FF]/.test(v) && v.length > len) { len = v.length; best = i; } });
      return best;
    }
    var out = [];
    rows.forEach(function (row) {
      var prev = out[out.length - 1], only = row.findIndex(function (c) { return String(c).trim() !== ''; });
      if (prev && filled(row) === 1 && filled(prev) >= 3 && only === descCol(prev) && only > -1) prev[only] = (prev[only] + ' ' + row[only]).trim();
      else out.push(row.slice());
    });
    return out;
  }

  function mergeRows(pages) {
    var rows = [];
    pages.forEach(function (pageRows) {
      pageRows.forEach(function (row) {
        var first = rows[0];
        if (first && row.join('|') === first.join('|')) return; // repeated header on later pages
        rows.push(row);
      });
    });
    var lead = 0;
    function filled(r) { return r.filter(function (c) { return String(c).trim() !== ''; }).length; }
    while (lead < rows.length - 1 && filled(rows[lead]) <= 1 && rows.some(function (r) { return filled(r) > 1; })) lead++;
    return dropEmptyColumns(mergeContinuations(rows.slice(lead)));
  }

  function pageItems(content) {
    return content.items.filter(function (it) { return typeof it.str === 'string'; }).map(function (it) {
      return { str: it.str, x: it.transform[4], y: it.transform[5], rtl: it.dir === 'rtl', w: it.width, h: Math.abs(it.height) || Math.abs(it.transform[3]) || 10 };
    });
  }

  // OCR words ({ text, bbox: { x0, y0, x1, y1 } }, y grows downwards) -> positioned items.
  function wordsToItems(words) {
    return (words || []).filter(function (w) { return w && String(w.text || '').trim() !== '' && !/^[|\\/\[\]()_\-\u2014=~.,:;!\u00a6\u2022*]+$/.test(String(w.text).trim()) && w.bbox && (w.confidence === undefined || w.confidence >= 20); }).map(function (w) {
      var h = Math.max(1, w.bbox.y1 - w.bbox.y0);
      return { str: String(w.text), x: w.bbox.x0, y: -w.bbox.y1, w: w.bbox.x1 - w.bbox.x0, h: h, rtl: /[\u0600-\u06FF]/.test(w.text) };
    });
  }

  function renderPage(page, scale) {
    var viewport = page.getViewport({ scale: scale }), canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
    return page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise.then(function () { return canvas; });
  }

  // Scanned PDFs: render every page and recognise it. recognize(canvas) -> Promise<{ words: [...] }>.
  function readScanned(buffer, recognize, onProgress, pdfjs) {
    return (pdfjs ? Promise.resolve(pdfjs) : load()).then(function (m) {
      return m.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false }).promise;
    }).then(function (doc) {
      var pages = [], chain = Promise.resolve(), total = Math.min(doc.numPages, 20);
      for (var n = 1; n <= total; n++) {
        (function (num) {
          chain = chain.then(function () { if (onProgress) onProgress(num, total); return doc.getPage(num); })
            .then(function (page) { return renderPage(page, 2.5); })
            .then(function (canvas) { return recognize(canvas); })
            .then(function (result) { pages.push(layoutRows(wordsToItems(result && result.words))); });
        })(n);
      }
      return chain.then(function () { var rows = mergeRows(pages); return { rows: rows, pages: doc.numPages, hasText: rows.length > 0, ocr: true }; });
    });
  }

  var lib = null;
  function load() {
    if (lib) return lib;
    lib = import('./vendor/pdfjs/pdf.min.mjs').then(function (m) {
      m.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.min.mjs', document.baseURI).href;
      return m;
    });
    return lib;
  }

  // Returns { rows, pages, hasText }.
  function read(buffer, pdfjs) {
    return (pdfjs ? Promise.resolve(pdfjs) : load()).then(function (m) {
      return m.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false }).promise;
    }).then(function (doc) {
      var pages = [], chain = Promise.resolve();
      for (var n = 1; n <= Math.min(doc.numPages, 60); n++) {
        (function (num) {
          chain = chain.then(function () { return doc.getPage(num); }).then(function (page) { return page.getTextContent(); })
            .then(function (content) { pages.push(layoutRows(pageItems(content))); });
        })(n);
      }
      return chain.then(function () {
        var rows = mergeRows(pages);
        return { rows: rows, pages: doc.numPages, hasText: rows.length > 0 };
      });
    });
  }

  root.SteelPdfRead = { read: read, readScanned: readScanned, wordsToItems: wordsToItems, groupItems: groupItems, layoutRows: layoutRows, toRows: toRows, assemble: assemble, mergeRows: mergeRows };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.SteelPdfRead;
})(typeof window !== 'undefined' ? window : globalThis);
