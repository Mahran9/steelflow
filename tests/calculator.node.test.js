// Runs the same calculator and catalogue in Node: `npm run test:calc`
const test = require('node:test');
const assert = require('node:assert/strict');
global.window = {};
require('../catalog.js');
require('../calculator.js');
require('../sections-core.js');

const calc = window.SteelCalculator;
const byId = Object.fromEntries(window.STEEL_PROFILES.map(function (p) { return [p.id, p]; }));
const run = function (item) { return calc.calculateItem(item, byId); };

test('catalogue ids are unique and every profile has a positive mass', function () {
  const ids = window.STEEL_PROFILES.map(function (p) { return p.id; });
  assert.equal(new Set(ids).size, ids.length);
  window.STEEL_PROFILES.forEach(function (p) {
    assert.ok(calc.profileKgPerM(p) > 0, p.id);
    assert.match(p.id, /^[a-z0-9][a-z0-9._-]{0,80}$/, p.id);
  });
});
test('HEA 100, 6 m', function () { assert.ok(Math.abs(run({ type: 'profile', profileId: 'hea-100', lengthM: 6, quantity: 1 }).kilograms - 100.2) < 1e-9); });
test('W8X10 lb/ft conversion', function () { assert.ok(Math.abs(run({ type: 'profile', profileId: 'w-w8x10', lengthM: 6, quantity: 1 }).kilograms - 89.2898366142) < 1e-6); });
test('plate 1000x1000x10', function () { assert.ok(Math.abs(run({ type: 'plate', widthMm: 1000, lengthMm: 1000, thicknessMm: 10, quantity: 1 }).kilograms - 78.5) < 1e-9); });
test('16 mm round bar is about 1.578 kg/m', function () { assert.ok(Math.abs(run({ type: 'roundBar', diameterMm: 16, lengthM: 1, quantity: 1 }).kgPerM - 1.578) < 0.001); });
test('pipe 60.3x3.2 is about 4.51 kg/m', function () { assert.ok(Math.abs(run({ type: 'pipe', diameterMm: 60.3, thicknessMm: 3.2, lengthM: 1, quantity: 1 }).kgPerM - 4.51) < 0.01); });
test('invalid input is rejected', function () {
  assert.equal(run({ type: 'profile', profileId: 'hea-100', lengthM: 6, quantity: 0 }).valid, false);
  assert.equal(run({ type: 'profile', profileId: 'hea-100', lengthM: 6, quantity: 1.5 }).valid, false);
  assert.equal(run({ type: 'tube', widthMm: 50, heightMm: 50, thicknessMm: 25, lengthM: 6, quantity: 1 }).valid, false);
  assert.equal(run({ type: 'profile', profileId: 'nope', lengthM: 6, quantity: 1 }).valid, false);
});

test('hollow sections include corner radii (EN 10219 50x50x2 is 2.93 kg/m, 100x100x5 is about 14.4)', function () {
  assert.ok(Math.abs(run({ type: 'tube', widthMm: 50, heightMm: 50, thicknessMm: 2, lengthM: 1, quantity: 1 }).kgPerM - 2.9335) < 0.001);
  assert.ok(Math.abs(run({ type: 'tube', widthMm: 100, heightMm: 100, thicknessMm: 5, lengthM: 1, quantity: 1 }).kgPerM - 14.41) < 0.05);
  assert.equal(run({ type: 'tube', widthMm: 20, heightMm: 20, thicknessMm: 9, lengthM: 1, quantity: 1 }).valid, true);
});

test('Saudi rebar weights match Watani Steel published table', function () {
  [[10,0.617],[12,0.888],[14,1.210],[16,1.580],[18,2.000],[20,2.470],[22,2.980],[25,3.850],[28,4.830],[32,6.310]].forEach(function (row) {
    var profile = byId['rebar-' + row[0]];
    assert.ok(profile, 'rebar profile ' + row[0] + ' mm exists');
    // theoretical mass (π d²/4 × 7850) against the mill's rounded table value
    assert.ok(Math.abs(profile.kgPerM - row[1]) <= 0.005, row[0] + ' mm: ' + profile.kgPerM + ' vs ' + row[1]);
  });
});

test('EN section properties match manufacturer tables for HEA/HEB/IPE 200 (within 0.5 %)', function () {
  var S = window.SteelSections;
  [['hea-200', 42.3, 3692, 1336], ['heb-200', 61.3, 5696, 2003], ['ipe-200', 22.4, 1943, 142.4]].forEach(function (row) {
    var d = S.details(byId[row[0]]);
    assert.equal(d.kgPerM, row[1], row[0] + ' kg/m');
    assert.ok(Math.abs(d.props.ixCm4 - row[2]) / row[2] < 0.005, row[0] + ' Ix ' + d.props.ixCm4);
    assert.ok(Math.abs(d.props.iyCm4 - row[3]) / row[3] < 0.005, row[0] + ' Iy ' + d.props.iyCm4);
  });
});

test('plate uses the selected metal density (aluminium 2700 kg/m³)', function () {
  var plate = run({ type: 'plate', material: 'aluminum', widthMm: 1000, lengthMm: 1000, thicknessMm: 10, quantity: 1 });
  assert.ok(plate.valid);
  assert.ok(Math.abs(plate.kilograms - 27) < 1e-9);
});

test('other metals have size presets', function () {
  ['SS-RB', 'SS-SHS', 'AL-RB', 'AL-SHS', 'COP-RB', 'BRS-RB', 'BRZ-RB', 'CI-RB'].forEach(function (family) {
    var entries = window.STEEL_PROFILES.filter(function (p) { return p.family === family; });
    assert.ok(entries.length >= 5, family + ' should have several presets (' + entries.length + ')');
  });
});

test('hollow sections and pipes expose properties and mass', function () {
  var shs = window.STEEL_PROFILES.find(function (p) { return p.family === 'SHS' && p.name === 'SHS 50x50x3'; });
  assert.ok(shs);
  var d = window.SteelSections.details(shs);
  assert.ok(d.kgPerM > 0 && d.surfaceM2PerM > 0);
  var pipe = window.STEEL_PROFILES.find(function (p) { return p.name === 'Pipe 2" SCH 40'; });
  assert.ok(pipe && calc.profileKgPerM(pipe) > 5);
});

test('section names and source notes in Arabic keep the designations', function () {
  var N = window.steelProfileName, L = window.steelStandardLabel;
  assert.equal(N('HEA 200', 'ar'), 'HEA 200');
  assert.equal(N('AL Round bar Ø6', 'ar'), 'سيخ دائري ألمنيوم Ø6');
  assert.equal(N('GI pipe DN15 medium', 'ar'), 'ماسورة مجلفن DN15 متوسط');
  assert.equal(N('Ø6 mm', 'ar'), 'Ø6 مم');
  assert.equal(N('AL Round bar Ø6', 'en'), 'AL Round bar Ø6');
  assert.equal(L('EN 10219 (theoretical)', 'ar'), 'EN 10219 (نظري)');
  assert.equal(L('Half of HEB 300 (cut tee, theoretical)', 'ar'), 'نصف HEB 300 (مقطع T مقطوع، نظري)');
  assert.equal(L('EN 10365', 'en'), 'EN 10365');
  // every catalogue entry gets an Arabic name and note without leftover English words
  window.STEEL_PROFILES.forEach(function (p) {
    assert.ok(!/[a-z]{3,}/.test(N(p.name, 'ar').replace(/\b(SCH|DN)\b/g, '')), 'name ' + p.name);
    assert.ok(!/\b(theoretical|nominal|Half|bar|sheet|pipe)\b/i.test(L(p.standard, 'ar')), 'note ' + p.standard);
  });
});
