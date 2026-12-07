// One-dimensional cutting plan (best-fit decreasing). Pure functions, no DOM.
(function (root) {
  'use strict';
  var MAX_PIECES = 5000;

  // stockMm: bar length, kerfMm: material lost per cut, pieces: [{ lengthMm, qty }]
  function plan(options) {
    var stock = Number(options.stockMm), kerf = Number(options.kerfMm) || 0;
    var result = { ok: false, error: null, bars: [], patterns: [], tooLong: [], totalBars: 0, usedMm: 0, wasteMm: 0, wastePct: 0, lowerBound: 0, pieceCount: 0 };
    if (!(stock > 0) || kerf < 0) { result.error = 'stock'; return result; }
    var list = [];
    (options.pieces || []).forEach(function (piece) {
      var length = Number(piece.lengthMm), qty = Math.floor(Number(piece.qty));
      if (!(length > 0) || !(qty > 0)) return;
      if (length > stock) { result.tooLong.push(length); return; }
      for (var i = 0; i < qty && list.length <= MAX_PIECES; i++) list.push(length);
    });
    if (list.length > MAX_PIECES) { result.error = 'tooMany'; return result; }
    if (!list.length) { result.error = result.tooLong.length ? 'tooLong' : 'empty'; return result; }
    list.sort(function (a, b) { return b - a; });
    var capacity = stock + kerf; // the last cut of a bar needs no kerf
    var bars = [];
    list.forEach(function (length) {
      var need = length + kerf, best = null;
      bars.forEach(function (bar) {
        var free = capacity - bar.load;
        if (free >= need && (best === null || free < capacity - best.load)) best = bar;
      });
      if (!best) { best = { cuts: [], load: 0 }; bars.push(best); }
      best.cuts.push(length);
      best.load += need;
    });
    var groups = {};
    bars.forEach(function (bar) {
      var used = bar.cuts.reduce(function (s, c) { return s + c; }, 0);
      bar.usedMm = used;
      // The leftover (offcut) of this bar. Separating it from the last piece takes one more cut, so a remainder no
      // wider than the saw is only sawdust. Total waste below still counts every millimetre not in a piece.
      var rest = stock - used - kerf * (bar.cuts.length - 1);
      bar.wasteMm = rest > kerf ? rest - kerf : 0;
      var key = bar.cuts.join('+');
      if (!groups[key]) groups[key] = { cuts: bar.cuts.slice(), count: 0, wasteMm: bar.wasteMm };
      groups[key].count++;
    });
    result.bars = bars;
    result.patterns = Object.keys(groups).map(function (k) { return groups[k]; }).sort(function (a, b) { return b.count - a.count; });
    result.totalBars = bars.length;
    result.pieceCount = list.length;
    result.usedMm = list.reduce(function (s, c) { return s + c; }, 0);
    result.wasteMm = bars.length * stock - result.usedMm;
    result.wastePct = result.wasteMm / (bars.length * stock) * 100;
    result.lowerBound = Math.ceil((result.usedMm + kerf * list.length) / capacity);
    result.ok = true;
    return result;
  }

  root.SteelCutting = { plan: plan, MAX_PIECES: MAX_PIECES };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.SteelCutting;
})(typeof window !== 'undefined' ? window : globalThis);
