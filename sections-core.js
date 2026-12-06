/* Section geometry: nominal dimensions for I/H sections, generated catalogue families,
   and computed section properties (area, Ix, Iy, Wx, Wy, radii of gyration, surface area).
   Works in the browser (window.SteelSections) and in Node (module.exports). */
(function (root) {
  'use strict';

  var DENSITY = 7850;

  // [name, h, b, tw, tf, r] in mm (EN 10365 / EURONORM 53 nominal dimensions).
  var I_DIMS = {
    IPE: [
      [80, 80, 46, 3.8, 5.2, 5], [100, 100, 55, 4.1, 5.7, 7], [120, 120, 64, 4.4, 6.3, 7],
      [140, 140, 73, 4.7, 6.9, 7], [160, 160, 82, 5, 7.4, 9], [180, 180, 91, 5.3, 8, 9],
      [200, 200, 100, 5.6, 8.5, 12], [220, 220, 110, 5.9, 9.2, 12], [240, 240, 120, 6.2, 9.8, 15],
      [270, 270, 135, 6.6, 10.2, 15], [300, 300, 150, 7.1, 10.7, 15], [330, 330, 160, 7.5, 11.5, 18],
      [360, 360, 170, 8, 12.7, 18], [400, 400, 180, 8.6, 13.5, 21], [450, 450, 190, 9.4, 14.6, 21],
      [500, 500, 200, 10.2, 16, 21], [550, 550, 210, 11.1, 17.2, 24], [600, 600, 220, 12, 19, 24]
    ],
    HEA: [
      [100, 96, 100, 5, 8, 12], [120, 114, 120, 5, 8, 12], [140, 133, 140, 5.5, 8.5, 12],
      [160, 152, 160, 6, 9, 15], [180, 171, 180, 6, 9.5, 15], [200, 190, 200, 6.5, 10, 18],
      [220, 210, 220, 7, 11, 18], [240, 230, 240, 7.5, 12, 21], [260, 250, 260, 7.5, 12.5, 24],
      [280, 270, 280, 8, 13, 24], [300, 290, 300, 8.5, 14, 27], [320, 310, 300, 9, 15.5, 27],
      [340, 330, 300, 9.5, 16.5, 27], [360, 350, 300, 10, 17.5, 27], [400, 390, 300, 11, 19, 27],
      [450, 440, 300, 11.5, 21, 27], [500, 490, 300, 12, 23, 27], [550, 540, 300, 12.5, 24, 27],
      [600, 590, 300, 13, 25, 27], [650, 640, 300, 13.5, 26, 27], [700, 690, 300, 14.5, 27, 27],
      [800, 790, 300, 15, 28, 30], [900, 890, 300, 16, 30, 30], [1000, 990, 300, 16.5, 31, 30]
    ],
    HEB: [
      [100, 100, 100, 6, 10, 12], [120, 120, 120, 6.5, 11, 12], [140, 140, 140, 7, 12, 12],
      [160, 160, 160, 8, 13, 15], [180, 180, 180, 8.5, 14, 15], [200, 200, 200, 9, 15, 18],
      [220, 220, 220, 9.5, 16, 18], [240, 240, 240, 10, 17, 21], [260, 260, 260, 10, 17.5, 24],
      [280, 280, 280, 10.5, 18, 24], [300, 300, 300, 11, 19, 27], [320, 320, 300, 11.5, 20.5, 27],
      [340, 340, 300, 12, 21.5, 27], [360, 360, 300, 12.5, 22.5, 27], [400, 400, 300, 13.5, 24, 27],
      [450, 450, 300, 14, 26, 27], [500, 500, 300, 14.5, 28, 27], [550, 550, 300, 15, 29, 27],
      [600, 600, 300, 15.5, 30, 27], [650, 650, 300, 16, 31, 27], [700, 700, 300, 17, 32, 27],
      [800, 800, 300, 17.5, 33, 30], [900, 900, 300, 18.5, 35, 30], [1000, 1000, 300, 19, 36, 30]
    ]
  };

  function dimsFor(family, size) {
    var rows = I_DIMS[family];
    if (!rows) return null;
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][0]) === String(size)) {
        return { h: rows[i][1], b: rows[i][2], tw: rows[i][3], tf: rows[i][4], r: rows[i][5] };
      }
    }
    return null;
  }

  // Polygon (counter-clockwise) of a doubly-symmetric I section with root fillets, origin at the centroid.
  function iPolygon(d, arcSteps) {
    var steps = arcSteps || 24;
    var h = d.h, b = d.b, tw = d.tw, tf = d.tf, r = d.r;
    var pts = [];
    function arc(cx, cy, from, to) {
      for (var i = 0; i <= steps; i++) {
        var a = from + (to - from) * i / steps;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
    }
    var hw = tw / 2, hh = h / 2, hb = b / 2;
    // start bottom-left outer corner and walk counter-clockwise
    pts.push([-hb, -hh]); pts.push([hb, -hh]); pts.push([hb, -hh + tf]);
    // bottom-right fillet (centre outside the web, below the flange top)
    pts.push([hw + r, -hh + tf]);
    arc(hw + r, -hh + tf + r, -Math.PI / 2, -Math.PI);
    // up the web right side to top fillet
    arc(hw + r, hh - tf - r, Math.PI, Math.PI / 2);
    pts.push([hb, hh - tf]); pts.push([hb, hh]); pts.push([-hb, hh]); pts.push([-hb, hh - tf]);
    pts.push([-hw - r, hh - tf]);
    arc(-hw - r, hh - tf - r, Math.PI / 2, 0);
    arc(-hw - r, -hh + tf + r, 0, -Math.PI / 2);
    pts.push([-hb, -hh + tf]);
    return pts;
  }

  function polygonProps(pts) {
    var A = 0, Ix = 0, Iy = 0, P = 0;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], q = pts[(i + 1) % pts.length];
      var cross = p[0] * q[1] - q[0] * p[1];
      A += cross;
      Ix += (p[1] * p[1] + p[1] * q[1] + q[1] * q[1]) * cross;
      Iy += (p[0] * p[0] + p[0] * q[0] + q[0] * q[0]) * cross;
      P += Math.hypot(q[0] - p[0], q[1] - p[1]);
    }
    return { area: Math.abs(A) / 2, ix: Math.abs(Ix) / 12, iy: Math.abs(Iy) / 12, perimeter: P };
  }

  // Properties in cm units (cm2, cm4, cm3, cm) and surface area in m2 per metre of length.
  function iSectionProps(d) {
    var p = polygonProps(iPolygon(d));
    var ix = p.ix / 1e4, iy = p.iy / 1e4, area = p.area / 100;
    return {
      areaCm2: area, ixCm4: ix, iyCm4: iy,
      wxCm3: ix / (d.h / 20), wyCm3: iy / (d.b / 20),
      rxCm: Math.sqrt(ix / area), ryCm: Math.sqrt(iy / area),
      surfaceM2PerM: p.perimeter / 1000
    };
  }

  // Nominal I-section dimensions given as "HxBxtwxtf" text (Chinese HW/HM/HN): no fillet data, so
  // only an approximate outer perimeter is offered.
  function parseNominalDims(text) {
    var m = /^(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)$/.exec(String(text || ''));
    return m ? { h: +m[1], b: +m[2], tw: +m[3], tf: +m[4] } : null;
  }

  function areaFromMass(kgPerM, density) { return kgPerM / (density || DENSITY) * 1e4; } // cm2

  // ---- generated families (theoretical mass from dimensions) -------------------------------
  function round(value, digits) { var f = Math.pow(10, digits); return Math.round(value * f) / f; }

  function hollowRadius(t, w, h) {
    var ro = t <= 6 ? 2 * t : t <= 10 ? 2.5 * t : 3 * t;
    return Math.min(ro, Math.min(w, h) / 2);
  }
  function hollowAreaMm2(w, h, t) {
    var ro = hollowRadius(t, w, h), ri = Math.max(0, ro - t);
    return 2 * t * (w + h - 2 * t) - (4 - Math.PI) * (ro * ro - ri * ri);
  }
  function hollowSurfaceM2PerM(w, h, t) {
    var ro = hollowRadius(t, w, h);
    var outer = 2 * (w + h) - (8 - 2 * Math.PI) * ro;
    var ri = Math.max(0, ro - t);
    var inner = 2 * (w + h - 4 * t) - (8 - 2 * Math.PI) * ri;
    return { outer: outer / 1000, both: (outer + inner) / 1000 };
  }

  var SHS = [[20, 1.2], [20, 1.5], [25, 1.2], [25, 1.5], [30, 1.2], [30, 1.5], [40, 1.2], [40, 1.5], [50, 1.5], [50, 1.8], [60, 1.5], [60, 1.8], [80, 1.8], [100, 1.8], [20, 2], [25, 2], [30, 2], [30, 3], [40, 2], [40, 3], [40, 4], [50, 2], [50, 3], [50, 4], [60, 3], [60, 4], [60, 5],
    [70, 3], [70, 4], [80, 3], [80, 4], [80, 5], [90, 4], [100, 4], [100, 5], [100, 6], [120, 4], [120, 5], [120, 6], [140, 5], [140, 6],
    [150, 5], [150, 6], [150, 8], [160, 6], [180, 6], [180, 8], [200, 6], [200, 8], [200, 10], [250, 8], [250, 10], [300, 10]];
  var RHS = [[40, 20, 1.2], [40, 20, 1.5], [50, 25, 1.2], [50, 25, 1.5], [50, 30, 1.5], [60, 30, 1.5], [60, 40, 1.5], [80, 40, 1.5], [80, 40, 1.8], [100, 50, 1.5], [100, 50, 1.8], [40, 20, 2], [50, 25, 2], [50, 30, 2], [50, 30, 3], [60, 30, 2], [60, 40, 3], [70, 40, 3], [80, 40, 3], [80, 40, 4],
    [80, 60, 3], [100, 40, 3], [100, 50, 3], [100, 50, 4], [100, 60, 3], [100, 60, 4], [120, 60, 4], [120, 80, 4], [120, 80, 5],
    [140, 80, 4], [150, 100, 4], [150, 100, 5], [150, 100, 6], [160, 80, 5], [180, 100, 5], [200, 100, 5], [200, 100, 6], [200, 120, 6],
    [200, 150, 6], [250, 150, 6], [250, 150, 8], [300, 200, 8], [300, 200, 10], [400, 200, 10]];
  var CHS = [[21.3, 2.6], [26.9, 2.6], [33.7, 3.2], [42.4, 3.2], [48.3, 3.2], [48.3, 4], [60.3, 3.2], [60.3, 4], [76.1, 3.2], [76.1, 4],
    [88.9, 3.2], [88.9, 4], [101.6, 4], [114.3, 3.6], [114.3, 4.5], [114.3, 6], [139.7, 5], [139.7, 6.3], [168.3, 5], [168.3, 6.3],
    [193.7, 6.3], [219.1, 6.3], [219.1, 8], [244.5, 8], [273, 8], [273, 10], [323.9, 8], [323.9, 10]];
  var EQUAL_ANGLES = [[35, 3], [40, 3], [45, 3], [50, 3], [60, 4], [70, 5], [80, 5], [90, 6], [90, 8], [100, 6], [120, 8], [140, 10], [140, 13], [150, 18], [200, 24], [200, 25], [20, 3], [25, 3], [25, 4], [30, 3], [30, 4], [35, 4], [40, 4], [40, 5], [45, 4], [45, 5], [50, 4], [50, 5], [50, 6],
    [60, 5], [60, 6], [65, 6], [70, 6], [70, 7], [75, 6], [75, 8], [80, 6], [80, 8], [90, 7], [90, 9], [100, 8], [100, 10], [100, 12],
    [120, 10], [120, 12], [130, 12], [150, 10], [150, 12], [150, 15], [160, 15], [180, 16], [200, 16], [200, 20]];
  var UNEQUAL_ANGLES = [[40, 20, 4], [60, 30, 5], [65, 50, 6], [75, 50, 8], [80, 40, 8], [80, 60, 6], [100, 50, 8], [100, 65, 8], [120, 80, 10], [125, 75, 10], [150, 75, 10], [150, 100, 10], [150, 100, 12], [200, 100, 12], [200, 150, 15], [30, 20, 3], [40, 25, 4], [45, 30, 4], [50, 30, 5], [60, 40, 5], [60, 40, 6], [65, 50, 5], [70, 50, 6], [75, 50, 6],
    [80, 40, 6], [80, 60, 7], [90, 60, 6], [100, 50, 6], [100, 65, 7], [100, 75, 8], [120, 80, 8], [125, 75, 8], [150, 75, 9], [150, 90, 10],
    [200, 100, 10], [200, 150, 12]];
  var PIPE_SCH = [ // NPS label, OD mm, wall mm for SCH10 / SCH40 / SCH80 (ASME B36.10M)
    ['1/2', 21.3, 2.11, 2.77, 3.73], ['3/4', 26.7, 2.11, 2.87, 3.91], ['1', 33.4, 2.77, 3.38, 4.55], ['1-1/4', 42.2, 2.77, 3.56, 4.85],
    ['1-1/2', 48.3, 2.77, 3.68, 5.08], ['2', 60.3, 2.77, 3.91, 5.54], ['2-1/2', 73, 3.05, 5.16, 7.01], ['3', 88.9, 3.05, 5.49, 7.62],
    ['4', 114.3, 3.05, 6.02, 8.56], ['5', 141.3, 3.4, 6.55, 9.53], ['6', 168.3, 3.4, 7.11, 10.97], ['8', 219.1, 3.76, 8.18, 12.7],
    ['10', 273.1, 4.19, 9.27, 15.09], ['12', 323.9, 4.57, 10.31, 17.48]];
  var C_SECTIONS = [[100, 50, 20, [1.5, 2, 2.5, 3]], [120, 50, 20, [1.5, 2, 2.5, 3]], [150, 50, 20, [2, 2.5, 3]], [150, 65, 20, [2, 2.5, 3]],
    [200, 65, 20, [2, 2.5, 3]], [200, 75, 25, [2, 2.5, 3]], [250, 75, 25, [2, 2.5, 3, 4]], [300, 80, 25, [2.5, 3, 4]], [350, 100, 30, [3, 4]]];
  var CU_SECTIONS = [[50, 25], [75, 40], [100, 50], [120, 60], [150, 75], [200, 75]];
  function addUnique(list, extra) {
    extra.forEach(function (e) { if (!list.some(function (x) { return x.join('|') === e.join('|'); })) list.push(e); });
  }
  addUnique(SHS, [[15, 1.2], [15, 1.5], [16, 1.2], [18, 1.2], [20, 2.5], [20, 3], [25, 2.5], [25, 3], [30, 2.5], [30, 4], [35, 1.5], [35, 2], [35, 3], [38, 1.5], [38, 2], [40, 2.5], [45, 2], [45, 3], [50, 2.5], [50, 5], [60, 2], [60, 2.5],
    [70, 2], [70, 5], [75, 2], [75, 3], [75, 4], [75, 5], [80, 2], [80, 2.5], [80, 6], [90, 3], [90, 5], [100, 2], [100, 2.5], [100, 3], [100, 8], [110, 4], [110, 5], [120, 3], [120, 8], [125, 4], [125, 5], [125, 6], [130, 5], [140, 4], [140, 8],
    [150, 4], [150, 10], [160, 5], [160, 8], [180, 5], [180, 10], [200, 5], [200, 12], [220, 8], [250, 6], [250, 12], [250, 16], [260, 8], [300, 8], [300, 12], [300, 16], [350, 10], [350, 12], [350, 16], [400, 12], [400, 16]]);
  addUnique(RHS, [[30, 20, 1.2], [30, 20, 1.5], [30, 20, 2], [40, 25, 1.5], [40, 25, 2], [40, 30, 1.5], [40, 30, 2], [40, 30, 3], [50, 20, 1.5], [50, 20, 2], [50, 30, 2.5], [50, 40, 2], [50, 40, 3], [60, 20, 2], [60, 30, 3], [60, 40, 2], [60, 40, 2.5], [60, 40, 4],
    [70, 30, 2], [70, 50, 3], [80, 20, 2], [80, 40, 2], [80, 40, 2.5], [80, 50, 3], [80, 60, 2], [80, 60, 4], [90, 50, 3], [90, 50, 4], [100, 40, 2], [100, 40, 4], [100, 50, 2], [100, 50, 2.5], [100, 60, 2], [100, 60, 5], [100, 80, 3], [100, 80, 4], [100, 80, 5],
    [120, 40, 3], [120, 40, 4], [120, 60, 3], [120, 60, 5], [120, 80, 3], [120, 80, 6], [140, 70, 4], [140, 70, 5], [140, 80, 5], [140, 80, 6], [150, 50, 4], [150, 50, 5], [150, 100, 3], [150, 100, 8], [160, 80, 4], [160, 80, 6], [160, 90, 5],
    [180, 100, 4], [180, 100, 6], [180, 100, 8], [200, 80, 5], [200, 100, 4], [200, 100, 8], [200, 100, 10], [200, 120, 5], [200, 120, 8], [200, 150, 5], [200, 150, 8], [220, 120, 6], [250, 100, 6], [250, 100, 8], [250, 150, 5], [250, 150, 10], [250, 150, 12],
    [260, 140, 8], [300, 100, 8], [300, 150, 6], [300, 150, 8], [300, 150, 10], [300, 200, 6], [300, 200, 12], [350, 150, 8], [350, 150, 10], [350, 250, 10], [350, 250, 12], [400, 150, 8], [400, 150, 10], [400, 200, 8], [400, 200, 12], [400, 200, 16], [450, 250, 10], [450, 250, 12], [500, 200, 10], [500, 300, 12], [500, 300, 16]]);
  addUnique(CHS, [[17.2, 2], [17.2, 2.3], [21.3, 2], [21.3, 2.3], [21.3, 3.2], [26.9, 2], [26.9, 2.3], [26.9, 3.2], [33.7, 2.3], [33.7, 2.6], [33.7, 4], [42.4, 2], [42.4, 2.6], [42.4, 4], [48.3, 2], [48.3, 2.6], [48.3, 5], [60.3, 2], [60.3, 2.6], [60.3, 5],
    [76.1, 2.6], [76.1, 5], [76.1, 6.3], [88.9, 2.6], [88.9, 5], [88.9, 6.3], [101.6, 3.2], [101.6, 5], [101.6, 6.3], [108, 3], [108, 4], [108, 5], [114.3, 3.2], [114.3, 5], [133, 4], [133, 5], [133, 6.3], [139.7, 4], [139.7, 4.5], [139.7, 8], [152.4, 4], [152.4, 5],
    [159, 4], [159, 5], [159, 6], [168.3, 4], [168.3, 8], [177.8, 5], [177.8, 6.3], [193.7, 5], [193.7, 8], [193.7, 10], [219.1, 5], [219.1, 10], [219.1, 12.5], [244.5, 6.3], [244.5, 10], [273, 6.3], [273, 12.5], [323.9, 6.3], [323.9, 12.5],
    [355.6, 6.3], [355.6, 8], [355.6, 10], [355.6, 12.5], [406.4, 8], [406.4, 10], [406.4, 12.5], [457, 8], [457, 10], [457, 12.5], [508, 10], [508, 12.5], [610, 10], [610, 12.5]]);
  addUnique(C_SECTIONS, [[60, 40, 15, [1.5, 2]], [80, 40, 15, [1.5, 2, 2.5]], [100, 40, 15, [1.5, 2, 2.5, 3]], [100, 50, 20, [4]], [120, 50, 20, [4]], [120, 60, 20, [2, 2.5, 3]], [140, 50, 20, [2, 2.5, 3]], [150, 50, 20, [4]],
    [150, 60, 20, [2, 2.5, 3]], [160, 60, 20, [2, 2.5, 3, 4]], [175, 65, 20, [2, 2.5, 3]], [180, 60, 20, [2, 2.5, 3]], [200, 50, 20, [2, 2.5, 3]], [200, 60, 20, [2, 2.5, 3, 4]], [200, 70, 20, [2, 2.5, 3, 4]], [200, 75, 25, [4]],
    [225, 75, 25, [2, 2.5, 3, 4]], [240, 70, 25, [2, 2.5, 3]], [250, 65, 25, [2, 2.5, 3]], [250, 75, 25, [5]], [250, 90, 30, [2.5, 3, 4]], [300, 75, 25, [2.5, 3, 4]], [300, 90, 30, [2.5, 3, 4, 5]], [300, 100, 30, [3, 4]], [350, 100, 30, [5]],
    [350, 120, 35, [3, 4, 5]], [400, 120, 35, [3, 4, 5]], [400, 130, 40, [4, 5]]]);
  addUnique(CU_SECTIONS, [[20, 10], [30, 15], [40, 20], [60, 30], [80, 40], [90, 40], [100, 40], [100, 60], [125, 65], [140, 60], [160, 80], [180, 80], [200, 100], [250, 100], [250, 125], [300, 100], [300, 150]]);
  var SQUARE_BARS = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 30, 32, 36, 40, 45, 50, 60, 70, 80, 100];
  var HEX_BARS = [10, 13, 17, 19, 22, 24, 27, 30, 32, 36, 41, 46, 50, 55, 65, 75];
  var FLAT_W = [15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 120, 150, 200, 250, 300];
  var FLAT_T = [3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 30];
  var SHEET_SIZES = [[1000, 2000], [1220, 2440], [1250, 2500], [1500, 3000], [1500, 6000], [2000, 6000]];
  var SHEET_T = [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 25, 30, 40, 50];
  var US_REBAR = [[3, 9.525], [4, 12.7], [5, 15.875], [6, 19.05], [7, 22.225], [8, 25.4], [9, 28.65], [10, 32.26], [11, 35.81]];
  var W_SHAPES = { 6: [9, 12, 15, 16, 20, 25], 8: [10, 13, 15, 18, 21, 24, 28, 31, 35, 40, 48, 58, 67],
    10: [12, 15, 17, 19, 22, 26, 30, 33, 39, 45, 49, 54, 60, 68, 77, 88, 100, 112],
    12: [14, 16, 19, 22, 26, 30, 35, 40, 45, 50, 53, 58, 65, 72, 79, 87, 96, 106, 120, 136, 152, 170, 190],
    14: [22, 26, 30, 34, 38, 43, 48, 53, 61, 68, 74, 82, 90, 99, 109, 120, 132, 145, 159, 176, 193, 211, 233, 257, 283, 311, 342, 370, 398, 426, 455],
    16: [26, 31, 36, 40, 45, 50, 57, 67, 77, 89, 100], 18: [35, 40, 46, 50, 55, 60, 65, 71, 76, 86, 97, 106, 119, 130, 143, 158, 175],
    21: [44, 48, 50, 55, 57, 62, 68, 73, 83, 93, 101, 111, 122, 132, 147], 24: [55, 62, 68, 76, 84, 94, 104, 117, 131, 146, 162, 176, 192, 207, 229, 250, 279, 306],
    27: [84, 94, 102, 114, 129, 146, 161, 178], 30: [90, 99, 108, 116, 124, 132, 148, 173, 191, 211], 33: [118, 130, 141, 152, 169, 201],
    36: [135, 150, 160, 170, 182, 194, 210, 231, 256] };
  var REBAR = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36, 40];

  var UB = { '127x76': [13], '152x89': [16], '178x102': [19], '203x102': [23], '203x133': [25, 30], '254x102': [22, 25, 28], '254x146': [31, 37, 43],
    '305x102': [25, 28, 33], '305x127': [37, 42, 48], '305x165': [40, 46, 54], '356x127': [33, 39], '356x171': [45, 51, 57, 67], '406x140': [39, 46],
    '406x178': [54, 60, 67, 74], '457x152': [52, 60, 67, 74, 82], '457x191': [67, 74, 82, 89, 98], '533x210': [82, 92, 101, 109, 122],
    '610x229': [101, 113, 125, 140], '610x305': [149, 179, 238], '686x254': [125, 140, 152, 170], '762x267': [134, 147, 173, 197],
    '838x292': [176, 194, 226], '914x305': [201, 224, 253, 289] };
  var UC = { '152x152': [23, 30, 37], '203x203': [46, 52, 60, 71, 86], '254x254': [73, 89, 107, 132, 167], '305x305': [97, 118, 137, 158, 198, 240, 283],
    '356x368': [129, 153, 177, 202], '356x406': [235, 287, 340, 393, 467, 551, 634] };
  var GI = [[15, 21.3, 2.6, 3.2], [20, 26.9, 2.6, 3.2], [25, 33.7, 3.2, 4], [32, 42.4, 3.2, 4], [40, 48.3, 3.2, 4], [50, 60.3, 3.6, 4.5],
    [65, 76.1, 3.6, 4.5], [80, 88.9, 4, 4.85], [100, 114.3, 4.5, 5.4], [125, 139.7, 4.85, 5.4], [150, 165.1, 4.85, 5.4]];
  var INCH_TUBE = [19.05, 25.4, 31.75, 38.1, 44.45, 50.8, 63.5, 76.2, 88.9, 101.6];
  var ALSS = {
    sheets: { SS: [[1000, 2000], [1250, 2500], [1500, 3000]], AL: [[1000, 2000], [1220, 2440], [1250, 2500], [1500, 3000]] },
    sheetT: { SS: [0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12], AL: [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20] },
    flatW: [20, 25, 30, 40, 50, 60, 80, 100, 120, 150], flatT: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20],
    round: [6, 8, 10, 12, 14, 16, 18, 20, 25, 30, 35, 40, 50, 60, 70, 80, 100],
    shs: { AL: [[20, 1.5], [25, 1.5], [30, 2], [40, 2], [40, 3], [50, 2], [50, 3], [60, 3], [80, 3], [100, 3], [100, 4]],
      SS: [[20, 1.2], [20, 1.5], [25, 1.5], [30, 1.5], [30, 2], [40, 1.5], [40, 2], [40, 3], [50, 2], [50, 3], [60, 2], [60, 3], [80, 2], [80, 3], [100, 3], [100, 4], [120, 3], [150, 3], [150, 4]] },
    rhs: { AL: [[40, 20, 2], [50, 25, 2], [50, 30, 2], [60, 40, 2], [60, 40, 3], [80, 40, 2], [80, 40, 3], [100, 50, 3], [100, 50, 4], [120, 60, 3], [150, 50, 3]],
      SS: [[40, 20, 1.5], [40, 20, 2], [50, 25, 1.5], [50, 30, 2], [60, 30, 2], [60, 40, 2], [80, 40, 2], [80, 40, 3], [100, 50, 2], [100, 50, 3], [120, 60, 3], [150, 50, 3], [150, 100, 3], [200, 100, 4]] },
    chsD: { SS: [12, 15, 19.05, 25.4, 31.75, 38.1, 50.8, 63.5, 76.1, 88.9, 101.6, 114.3], AL: [20, 25, 30, 32, 40, 50, 60, 76, 89, 100] },
    chsT: { SS: [1.2, 1.5, 2, 2.5, 3], AL: [1.5, 2, 3, 4] },
    channels: [[20, 10, 2], [30, 15, 2], [40, 20, 3], [50, 25, 3], [60, 30, 3], [80, 40, 4], [100, 50, 4], [120, 60, 5]],
    angles: [[20, 2], [25, 3], [30, 3], [40, 3], [40, 4], [50, 4], [50, 5], [60, 5], [60, 6], [80, 6], [80, 8], [100, 8], [100, 10]]
  };

  function extraProfiles(out) {
    var catalogue = root.STEEL_PROFILES || [];
    // British universal beams / columns: the designation ends with the nominal mass in kg/m.
    [['UB', UB], ['UC', UC]].forEach(function (g) {
      Object.keys(g[1]).forEach(function (size) {
        g[1][size].forEach(function (kg) {
          out.push({ id: g[0].toLowerCase() + '-' + size + 'x' + kg, family: g[0], name: g[0] + ' ' + size + 'x' + kg, kgPerM: kg,
            standard: 'BS 4-1 (nominal designation)', dimensions: size, status: 'review' });
        });
      });
    });
    // Cut tees: exactly half of the parent I/H section.
    ['IPE', 'HEA', 'HEB'].forEach(function (f) {
      I_DIMS[f].forEach(function (row) {
        var parent = catalogue.filter(function (p) { return p.name === f + ' ' + row[0]; })[0];
        var kg = parent && parent.kgPerM ? parent.kgPerM / 2 : iSectionProps(dimsFor(f, row[0])).areaCm2 * DENSITY / 1e4 / 2;
        out.push({ id: 't-' + f.toLowerCase() + '-' + row[0], family: 'T-' + f, name: 'T-' + f + ' ' + row[0], kgPerM: round(kg, 2),
          standard: 'Half of ' + f + ' ' + row[0] + ' (cut tee, theoretical)' });
      });
    });
    [['UPN', 30, 4.27], ['UPN', 40, 4.87], ['UPN', 320, 59.5], ['UPN', 350, 60.6], ['UPN', 380, 63.1], ['UPN', 400, 71.8],
      ['UPE', 80, 7.9], ['UPE', 100, 9.82], ['UPE', 120, 12.1], ['UPE', 140, 14.5], ['UPE', 160, 17], ['UPE', 180, 19.7], ['UPE', 200, 22.8],
      ['UPE', 220, 26.6], ['UPE', 240, 30.2], ['UPE', 270, 35.2], ['UPE', 300, 44.4], ['UPE', 330, 53.2], ['UPE', 360, 61.2], ['UPE', 400, 72.2]
    ].forEach(function (r) {
      out.push({ id: r[0].toLowerCase() + '-' + r[1], family: r[0], name: r[0] + ' ' + r[1], kgPerM: r[2],
        standard: r[0] === 'UPN' ? 'EN 10365 / DIN 1026 (nominal)' : 'EN 10365 (nominal)', dimensions: String(r[1]), status: 'review' });
    });
    [['PFC', '100x50x10', 10.2], ['PFC', '125x65x15', 14.8], ['PFC', '150x75x18', 17.9], ['PFC', '150x90x24', 23.9], ['PFC', '180x90x26', 26.1], ['PFC', '200x90x30', 29.7],
      ['PFC', '230x75x26', 25.7], ['PFC', '230x90x32', 32.2], ['PFC', '260x75x28', 27.6], ['PFC', '260x90x35', 34.8], ['PFC', '300x90x41', 41.4], ['PFC', '300x100x46', 45.5],
      ['PFC', '380x100x54', 54], ['PFC', '430x100x64', 64.4]].forEach(function (r) {
      out.push({ id: 'pfc-' + r[1], family: 'PFC', name: 'PFC ' + r[1], kgPerM: r[2], standard: 'BS 4-1 (nominal designation)', dimensions: r[1], status: 'review' });
    });
    [['3', [4.1, 5, 6]], ['4', [5.4, 6.25, 7.25]], ['5', [6.7, 9]], ['6', [8.2, 10.5, 13]], ['7', [9.8, 12.25, 14.75]], ['8', [11.5, 13.75, 18.75]], ['9', [13.4, 15, 20]],
      ['10', [15.3, 20, 25, 30]], ['12', [20.7, 25, 30]], ['15', [33.9, 40, 50]]].forEach(function (r) {
      r[1].forEach(function (lb) {
        var name = 'C' + r[0] + 'X' + lb;
        out.push({ id: 'cus-' + name.toLowerCase(), family: 'C-US', name: name, weightLbFt: lb, standard: 'AISC Shapes Database (nominal designation)', status: 'review' });
      });
    });
    GI.forEach(function (r) {
      [['GI-M', r[2]], ['GI-H', r[3]]].forEach(function (s) {
        var d = r[1], t = s[1], di = d - 2 * t;
        out.push({ id: s[0].toLowerCase() + '-' + r[0], family: s[0], name: 'GI pipe DN' + r[0] + (s[0] === 'GI-M' ? ' medium' : ' heavy'),
          kgPerM: round(Math.PI / 4 * (d * d - di * di) / 1e6 * DENSITY, 2), standard: 'BS 1387 / EN 10255 (theoretical)', dimensions: d + 'x' + t, pipe: { d: d, t: t } });
      });
    });
    INCH_TUBE.forEach(function (d) {
      [1.2, 1.5, 2, 2.5, 3].forEach(function (t) {
        if (t * 5 > d) return;
        var di = d - 2 * t;
        out.push({ id: 'tube-' + String(d).replace('.', '_') + 'x' + String(t).replace('.', '_'), family: 'Tube', name: 'Tube ' + d + 'x' + trim(t),
          kgPerM: round(Math.PI / 4 * (d * d - di * di) / 1e6 * DENSITY, 3), standard: 'Round tube, inch sizes (theoretical)', dimensions: d + 'x' + trim(t), pipe: { d: d, t: t } });
      });
    });
    // Aluminium and stainless steel (sharp-cornered theoretical masses)
    ['sheets', 'sheetT', 'shs', 'rhs', 'chsD', 'chsT'].forEach(function (key) { ALSS[key].SS316 = ALSS[key].SS; });
    [['AL', 'Aluminium', 2700], ['SS', 'Stainless 304', 7930], ['SS316', 'Stainless 316', 7980]].forEach(function (m) {
      var k = m[0], rho = m[2], std = m[1] + ' (theoretical, ' + rho + ' kg/m³)';
      ALSS.sheets[k].forEach(function (sz) {
        ALSS.sheetT[k].forEach(function (t) {
          out.push({ id: k.toLowerCase() + '-sheet-' + sz[0] + 'x' + sz[1] + 'x' + String(t).replace('.', '_'), family: k + '-Sheet',
            name: k + ' Sheet ' + sz[0] + 'x' + sz[1] + 'x' + trim(t), kgPerM: round(sz[0] / 1000 * t / 1000 * rho, 3), standard: std,
            dimensions: sz[0] + 'x' + sz[1] + 'x' + trim(t), sheet: { w: sz[0], l: sz[1], t: t }, defaultLengthM: sz[1] / 1000, density: rho });
        });
      });
      ALSS.flatW.forEach(function (w) {
        ALSS.flatT.forEach(function (t) {
          if (t > w / 2) return;
          out.push({ id: k.toLowerCase() + '-fb-' + w + 'x' + t, family: k + '-FB', name: k + ' FB ' + w + 'x' + t, kgPerM: round(w * t / 1e6 * rho, 3), standard: std,
            dimensions: w + 'x' + t, surfaceM2PerM: 2 * (w + t) / 1000, density: rho });
        });
      });
      ALSS.round.forEach(function (d) {
        out.push({ id: k.toLowerCase() + '-rb-' + d, family: k + '-RB', name: k + ' Round bar Ø' + d, kgPerM: round(Math.PI * d * d / 4 / 1e6 * rho, 3), standard: std,
          dimensions: String(d), surfaceM2PerM: Math.PI * d / 1000, density: rho });
      });
      ALSS.shs[k].forEach(function (r) {
        out.push({ id: k.toLowerCase() + '-shs-' + r[0] + 'x' + String(r[1]).replace('.', '_'), family: k + '-SHS', name: k + ' SHS ' + r[0] + 'x' + r[0] + 'x' + trim(r[1]),
          kgPerM: round(2 * r[1] * (2 * r[0] - 2 * r[1]) / 1e6 * rho, 3), standard: std, dimensions: r[0] + 'x' + r[0] + 'x' + trim(r[1]),
          surfaceM2PerM: 4 * r[0] / 1000, density: rho });
      });
      ALSS.rhs[k].forEach(function (r) {
        out.push({ id: k.toLowerCase() + '-rhs-' + r[0] + 'x' + r[1] + 'x' + String(r[2]).replace('.', '_'), family: k + '-RHS', name: k + ' RHS ' + r[0] + 'x' + r[1] + 'x' + trim(r[2]),
          kgPerM: round(2 * r[2] * (r[0] + r[1] - 2 * r[2]) / 1e6 * rho, 3), standard: std, dimensions: r[0] + 'x' + r[1] + 'x' + trim(r[2]),
          surfaceM2PerM: 2 * (r[0] + r[1]) / 1000, density: rho });
      });
      ALSS.chsD[k].forEach(function (d) {
        ALSS.chsT[k].forEach(function (t) {
          if (t * 5 > d) return;
          var di = d - 2 * t;
          out.push({ id: k.toLowerCase() + '-chs-' + String(d).replace('.', '_') + 'x' + String(t).replace('.', '_'), family: k + '-CHS', name: k + ' CHS ' + d + 'x' + trim(t),
            kgPerM: round(Math.PI / 4 * (d * d - di * di) / 1e6 * rho, 3), standard: std, dimensions: d + 'x' + trim(t), surfaceM2PerM: Math.PI * d / 1000, density: rho });
        });
      });
      ALSS.angles.forEach(function (r) {
        out.push({ id: k.toLowerCase() + '-l-' + r[0] + 'x' + r[1], family: k + '-L', name: k + ' L ' + r[0] + 'x' + r[0] + 'x' + r[1], kgPerM: round(r[1] * (2 * r[0] - r[1]) / 1e6 * rho, 3),
          standard: std, dimensions: r[0] + 'x' + r[0] + 'x' + r[1], surfaceM2PerM: 4 * r[0] / 1000, density: rho });
      });
      if (k !== 'SS316') {
        ALSS.channels.forEach(function (r) {
          out.push({ id: k.toLowerCase() + '-u-' + r[0] + 'x' + r[1] + 'x' + String(r[2]).replace('.', '_'), family: k + '-U', name: k + ' U ' + r[0] + 'x' + r[1] + 'x' + trim(r[2]),
            kgPerM: round(r[2] * (r[0] + 2 * r[1] - 2 * r[2]) / 1e6 * rho, 3), standard: std, dimensions: r[0] + 'x' + r[1] + 'x' + trim(r[2]),
            surfaceM2PerM: 2 * (r[0] + r[1]) / 1000, density: rho });
        });
      }
    });
    otherMetals(out);
  }

  // Cast iron, copper, brass, bronze and galvanised sheet (sharp-cornered theoretical masses)
  var OTHER = [
    { k: 'CI', name: 'Cast iron', rho: 7200, round: [20, 25, 30, 40, 50, 60, 75, 80, 100, 125, 150, 200, 250, 300], square: [20, 25, 30, 40, 50, 60, 80, 100, 150, 200],
      flatW: [40, 50, 60, 80, 100, 150, 200, 300], flatT: [10, 15, 20, 25, 30, 40, 50] },
    { k: 'COP', name: 'Copper', rho: 8960, round: [6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100], flatW: [10, 15, 20, 25, 30, 40, 50, 60, 80, 100], flatT: [2, 3, 4, 5, 6, 8, 10],
      sheets: [[1000, 2000], [1220, 2440]], sheetT: [0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8, 10],
      tubes: [[15, 1], [22, 1], [28, 1.2], [35, 1.5], [42, 1.5], [54, 2], [66.7, 2], [76.1, 2], [88.9, 2], [108, 2.5]] },
    { k: 'BRS', name: 'Brass', rho: 8500, round: [6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100], flatW: [10, 15, 20, 25, 30, 40, 50, 60, 80, 100], flatT: [2, 3, 4, 5, 6, 8, 10],
      sheets: [[1000, 2000], [1220, 2440]], sheetT: [0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 6, 8, 10] },
    { k: 'BRZ', name: 'Bronze', rho: 8800, round: [10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150] },
    { k: 'GI', name: 'Galvanised steel sheet', rho: 7850, famName: 'GI-Sheet', sheets: [[1000, 2000], [1220, 2440], [1250, 2500]],
      sheetT: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.5, 2, 2.5, 3], note: 'zinc coating not included' }
  ];

  function otherMetals(out) {
    OTHER.forEach(function (m) {
      var k = m.k, rho = m.rho, std = m.name + ' (theoretical, ' + rho + ' kg/m³' + (m.note ? ', ' + m.note : '') + ')', id = k.toLowerCase();
      function put(fam, label, key, kg, dims, extra) {
        var o = { id: id + '-' + key, family: fam, name: k + ' ' + label, kgPerM: round(kg, 3), standard: std, dimensions: dims, density: rho };
        Object.keys(extra || {}).forEach(function (n) { o[n] = extra[n]; });
        out.push(o);
      }
      (m.round || []).forEach(function (d) {
        put(k + '-RB', 'Round bar Ø' + d, 'rb-' + d, Math.PI * d * d / 4 / 1e6 * rho, String(d), { surfaceM2PerM: Math.PI * d / 1000 });
      });
      (m.square || []).forEach(function (a) {
        put(k + '-SQ', 'Square bar ' + a + 'x' + a, 'sq-' + a, a * a / 1e6 * rho, a + 'x' + a, { surfaceM2PerM: 4 * a / 1000 });
      });
      (m.flatW || []).forEach(function (w) {
        m.flatT.forEach(function (t) {
          if (t > w / 2) return;
          put(k + '-FB', 'FB ' + w + 'x' + t, 'fb-' + w + 'x' + t, w * t / 1e6 * rho, w + 'x' + t, { surfaceM2PerM: 2 * (w + t) / 1000 });
        });
      });
      (m.sheets || []).forEach(function (sz) {
        m.sheetT.forEach(function (t) {
          put(m.famName || (k + '-Sheet'), 'Sheet ' + sz[0] + 'x' + sz[1] + 'x' + trim(t), 'sheet-' + sz[0] + 'x' + sz[1] + 'x' + String(t).replace('.', '_'),
            sz[0] / 1000 * t / 1000 * rho, sz[0] + 'x' + sz[1] + 'x' + trim(t), { sheet: { w: sz[0], l: sz[1], t: t }, defaultLengthM: sz[1] / 1000 });
        });
      });
      (m.tubes || []).forEach(function (r) {
        var d = r[0], t = r[1], di = d - 2 * t;
        put(k + '-Tube', 'Tube ' + d + 'x' + trim(t), 'tube-' + String(d).replace('.', '_') + 'x' + String(t).replace('.', '_'),
          Math.PI / 4 * (d * d - di * di) / 1e6 * rho, d + 'x' + trim(t), { pipe: { d: d, t: t }, surfaceM2PerM: Math.PI * d / 1000 });
      });
    });
  }

  function trim(n) { return String(Number(n.toFixed(2))); }

  function generatedProfiles() {
    var out = [];
    SHS.forEach(function (r) {
      var w = r[0], t = r[1];
      out.push({ id: 'shs-' + w + 'x' + w + 'x' + trim(t), family: 'SHS', name: 'SHS ' + w + 'x' + w + 'x' + trim(t),
        kgPerM: round(hollowAreaMm2(w, w, t) / 1e6 * DENSITY, 2), standard: 'EN 10219 (theoretical)', dimensions: w + 'x' + w + 'x' + trim(t),
        hollow: { w: w, h: w, t: t } });
    });
    RHS.forEach(function (r) {
      out.push({ id: 'rhs-' + r[0] + 'x' + r[1] + 'x' + trim(r[2]), family: 'RHS', name: 'RHS ' + r[0] + 'x' + r[1] + 'x' + trim(r[2]),
        kgPerM: round(hollowAreaMm2(r[1], r[0], r[2]) / 1e6 * DENSITY, 2), standard: 'EN 10219 (theoretical)', dimensions: r[0] + 'x' + r[1] + 'x' + trim(r[2]),
        hollow: { w: r[1], h: r[0], t: r[2] } });
    });
    CHS.forEach(function (r) {
      var d = r[0], t = r[1], di = d - 2 * t;
      out.push({ id: 'chs-' + String(d).replace('.', '_') + 'x' + String(t).replace('.', '_'), family: 'CHS', name: 'CHS ' + d + 'x' + trim(t),
        kgPerM: round(Math.PI / 4 * (d * d - di * di) / 1e6 * DENSITY, 2), standard: 'EN 10220 (theoretical)', dimensions: d + 'x' + trim(t),
        pipe: { d: d, t: t } });
    });
    EQUAL_ANGLES.forEach(function (r) {
      out.push({ id: 'l-' + r[0] + 'x' + r[0] + 'x' + r[1], family: 'L', name: 'L ' + r[0] + 'x' + r[0] + 'x' + r[1],
        kgPerM: round(r[1] * (2 * r[0] - r[1]) / 1e6 * DENSITY, 2), standard: 'EN 10056 (theoretical, no fillets)', dimensions: r[0] + 'x' + r[0] + 'x' + r[1],
        angle: { a: r[0], t: r[1] } });
    });
    UNEQUAL_ANGLES.forEach(function (r) {
      out.push({ id: 'l-' + r[0] + 'x' + r[1] + 'x' + r[2], family: 'L', name: 'L ' + r[0] + 'x' + r[1] + 'x' + r[2],
        kgPerM: round(r[2] * (r[0] + r[1] - r[2]) / 1e6 * DENSITY, 2), standard: 'EN 10056 (theoretical, no fillets)', dimensions: r[0] + 'x' + r[1] + 'x' + r[2],
        angle: { a: r[0], b: r[1], t: r[2] } });
    });
    PIPE_SCH.forEach(function (r) {
      [['SCH10', r[2]], ['SCH40', r[3]], ['SCH80', r[4]]].forEach(function (s) {
        var d = r[1], t = s[1], di = d - 2 * t;
        out.push({ id: s[0].toLowerCase() + '-' + r[0].replace(/[^0-9]+/g, '_'), family: s[0], name: 'Pipe ' + r[0] + '" ' + s[0].replace('SCH', 'SCH '),
          kgPerM: round(Math.PI / 4 * (d * d - di * di) / 1e6 * DENSITY, 2), standard: 'ASME B36.10M (theoretical)', dimensions: d + 'x' + t,
          pipe: { d: d, t: t } });
      });
    });
    C_SECTIONS.forEach(function (r) {
      r[3].forEach(function (t) {
        ['C', 'Z'].forEach(function (f) {
          out.push({ id: f.toLowerCase() + '-' + r[0] + 'x' + r[1] + 'x' + r[2] + 'x' + String(t).replace('.', '_'), family: f,
            name: f + ' ' + r[0] + 'x' + r[1] + 'x' + r[2] + 'x' + trim(t), kgPerM: round(t * (r[0] + 2 * r[1] + 2 * r[2] - 4 * t) / 1e6 * DENSITY, 2),
            standard: 'Cold-formed purlin (theoretical)', dimensions: r[0] + 'x' + r[1] + 'x' + r[2] + 'x' + trim(t),
            surfaceM2PerM: (r[0] + 2 * r[1] + 2 * r[2]) / 1000 });
        });
      });
    });
    CU_SECTIONS.forEach(function (r) {
      [1.5, 2, 2.5, 3, 4].forEach(function (t) {
        if (t * 3 > r[1]) return;
        out.push({ id: 'cu-' + r[0] + 'x' + r[1] + 'x' + String(t).replace('.', '_'), family: 'CU', name: 'CU ' + r[0] + 'x' + r[1] + 'x' + trim(t),
          kgPerM: round(t * (r[0] + 2 * r[1] - 3 * t) / 1e6 * DENSITY, 2), standard: 'Cold-formed channel (theoretical)', dimensions: r[0] + 'x' + r[1] + 'x' + trim(t),
          surfaceM2PerM: (r[0] + 2 * r[1]) / 1000 });
      });
    });
    SQUARE_BARS.forEach(function (a) {
      out.push({ id: 'sq-' + a, family: 'SQ', name: 'SQ ' + a + 'x' + a, kgPerM: round(a * a / 1e6 * DENSITY, 3), standard: 'Square bar (theoretical)',
        dimensions: a + 'x' + a, surfaceM2PerM: 4 * a / 1000 });
    });
    HEX_BARS.forEach(function (s) {
      out.push({ id: 'hex-' + s, family: 'HEX', name: 'HEX ' + s + ' AF', kgPerM: round(Math.sqrt(3) / 2 * s * s / 1e6 * DENSITY, 3), standard: 'Hexagon bar (theoretical)',
        dimensions: String(s), surfaceM2PerM: 2 * Math.sqrt(3) * s / 1000 });
    });
    FLAT_W.forEach(function (w) {
      FLAT_T.forEach(function (t) {
        if (t > w / 2 || (w >= 200 && t < 6)) return;
        out.push({ id: 'fb-' + w + 'x' + t, family: 'FB', name: 'FB ' + w + 'x' + t, kgPerM: round(w * t / 1e6 * DENSITY, 3), standard: 'Flat bar (theoretical)',
          dimensions: w + 'x' + t, surfaceM2PerM: 2 * (w + t) / 1000 });
      });
    });
    SHEET_SIZES.forEach(function (sz) {
      SHEET_T.forEach(function (t) {
        out.push({ id: 'sheet-' + sz[0] + 'x' + sz[1] + 'x' + String(t).replace('.', '_'), family: 'Sheet', name: 'Sheet ' + sz[0] + 'x' + sz[1] + 'x' + trim(t),
          kgPerM: round(sz[0] / 1000 * t / 1000 * DENSITY, 3), standard: 'Steel sheet / plate (theoretical)', dimensions: sz[0] + 'x' + sz[1] + 'x' + trim(t),
          sheet: { w: sz[0], l: sz[1], t: t }, defaultLengthM: sz[1] / 1000 });
      });
    });
    US_REBAR.forEach(function (r) {
      out.push({ id: 'rebar-us-' + r[0], family: 'RebarUS', name: '#' + r[0] + ' (' + r[1] + ' mm)', kgPerM: round(Math.PI * r[1] * r[1] / 4 / 1e6 * DENSITY, 3),
        standard: 'ASTM A615 nominal (theoretical)', dimensions: String(r[1]), surfaceM2PerM: Math.PI * r[1] / 1000 });
    });
    Object.keys(W_SHAPES).forEach(function (depth) {
      W_SHAPES[depth].forEach(function (lb) {
        var name = 'W' + depth + 'X' + lb;
        out.push({ id: 'w-' + name.toLowerCase(), family: 'W', name: name, weightLbFt: lb, standard: 'AISC Shapes Database v16.0', status: 'review' });
      });
    });
    REBAR.forEach(function (d) {
      out.push({ id: 'rebar-' + d, family: 'Rebar', name: 'Ø' + d + ' mm',
        kgPerM: round(Math.PI * d * d / 4 / 1e6 * DENSITY, 3), standard: 'Round bar (theoretical)', dimensions: String(d),
        bar: { d: d } });
    });
    extraProfiles(out);
    return out;
  }

  // ---- unified detail record for any profile ----------------------------------------------
  function profileKgPerM(p) {
    if (Number.isFinite(p.kgPerM) && p.kgPerM > 0) return p.kgPerM;
    if (Number.isFinite(p.weightLbFt) && p.weightLbFt > 0) return p.weightLbFt * 0.45359237 / 0.3048;
    return null;
  }

  // 'table' = value from a published table, 'theory' = computed from nominal dimensions, 'review' = not yet checked against the source.
  function dataStatus(p) {
    if (p.status) return p.status;
    return /theoretical/i.test(String(p.standard)) ? 'theory' : 'table';
  }

  function details(p) {
    var kg = profileKgPerM(p);
    var out = { status: dataStatus(p), kgPerM: kg, areaCm2: areaFromMass(kg, p.density), areaBasis: 'mass', surfaceM2PerM: null, surfaceBasis: null,
      dims: null, props: null, density: p.density || DENSITY, kgPer6m: kg * 6, kgPer12m: kg * 12, mPerTonne: 1000 / kg };
    var parts = String(p.name).split(' ');
    var size = parts.slice(1).join(' ');
    var d = I_DIMS[p.family] ? dimsFor(p.family, size) : null;
    if (d) {
      out.dims = d;
      out.props = iSectionProps(d);
      out.surfaceM2PerM = out.props.surfaceM2PerM;
      out.surfaceBasis = 'dims';
    } else if (p.hollow) {
      out.dims = { w: p.hollow.w, h: p.hollow.h, t: p.hollow.t };
      out.surfaceM2PerM = hollowSurfaceM2PerM(p.hollow.w, p.hollow.h, p.hollow.t).outer;
      out.surfaceBasis = 'outer';
    } else if (p.pipe) {
      out.dims = { d: p.pipe.d, t: p.pipe.t };
      out.surfaceM2PerM = Math.PI * p.pipe.d / 1000;
      out.surfaceBasis = 'outer';
    } else if (p.angle) {
      out.dims = { a: p.angle.a, b: p.angle.b || p.angle.a, t: p.angle.t };
      out.surfaceM2PerM = 2 * (p.angle.a + (p.angle.b || p.angle.a)) / 1000;
      out.surfaceBasis = 'outer';
    } else if (p.sheet) {
      out.sheet = p.sheet;
      out.surfaceM2PerM = 2 * p.sheet.w / 1000;
      out.surfaceBasis = 'outer';
    } else if (p.surfaceM2PerM) {
      out.surfaceM2PerM = p.surfaceM2PerM;
      out.surfaceBasis = 'outer';
    } else if (p.bar) {
      out.surfaceM2PerM = Math.PI * p.bar.d / 1000;
      out.surfaceBasis = 'outer';
    } else {
      var nominal = parseNominalDims(p.dimensions);
      if (nominal) {
        out.dims = nominal;
        out.surfaceM2PerM = (4 * nominal.b + 2 * nominal.h - 2 * nominal.tw) / 1000;
        out.surfaceBasis = 'approx';
      }
    }
    if (out.surfaceM2PerM) out.surfaceM2PerTonne = out.surfaceM2PerM / kg * 1000;
    return out;
  }

  // Surface area (m2 per metre of length) for a custom shape, outer faces only, plus plate total faces.
  function customSurface(item) {
    switch (item.type) {
      case 'tube': return hollowSurfaceM2PerM(item.widthMm, item.heightMm, item.thicknessMm).outer;
      case 'pipe': return Math.PI * item.diameterMm / 1000;
      case 'roundBar': return Math.PI * item.diameterMm / 1000;
      case 'angle': return 2 * (item.legAMm + item.legBMm) / 1000;
      case 'channel': return (2 * item.heightMm + 4 * item.widthMm - 2 * item.webThicknessMm) / 1000;
      default: return null;
    }
  }

  var api = {
    I_DIMS: I_DIMS, dimsFor: dimsFor, iSectionProps: iSectionProps, parseNominalDims: parseNominalDims,
    generatedProfiles: generatedProfiles, details: details, dataStatus: dataStatus, customSurface: customSurface,
    areaFromMass: areaFromMass, hollowAreaMm2: hollowAreaMm2, DENSITY: DENSITY
  };
  // Extend the shared catalogue (catalog.js must load first). Pushed once, in place.
  if (Array.isArray(root.STEEL_PROFILES) && !root.STEEL_PROFILES.some(function (p) { return p.family === 'SHS'; })) {
    var known = Object.create(null);
    root.STEEL_PROFILES.forEach(function (p) { known[p.id] = true; });
    generatedProfiles().forEach(function (p) { if (!known[p.id]) { root.STEEL_PROFILES.push(p); known[p.id] = true; } });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SteelSections = api;
})(typeof window !== 'undefined' ? window : globalThis);
