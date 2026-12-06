// Runs the same calculator and catalogue in Node: `npm run test:calc`
const test = require('node:test');
const assert = require('node:assert/strict');
global.window = {};
require('../catalog.js');
require('../calculator.js');

const calc = window.SteelCalculator;
const byId = Object.fromEntries(window.STEEL_PROFILES.map(function (p) { return [p.id, p]; }));
const run = function (item) { return calc.calculateItem(item, byId); };

test('catalogue ids are unique and every profile has a positive mass', function () {
  const ids = window.STEEL_PROFILES.map(function (p) { return p.id; });
  assert.equal(new Set(ids).size, ids.length);
  window.STEEL_PROFILES.forEach(function (p) {
    assert.ok(calc.profileKgPerM(p) > 0, p.id);
    assert.match(p.id, /^[a-z0-9][a-z0-9-]{0,80}$/, p.id);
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
    assert.equal(profile.kgPerM, row[1]);
  });
});

test('published EN section properties match manufacturer tables for HEA/HEB/IPE/HEM 200', function () {
  var hea = byId['hea-200'], heb = byId['heb-200'], ipe = byId['ipe-200'], hem = byId['hem-200'];
  assert.equal(hea.kgPerM, 42.3); assert.equal(hea.ixCm4, 4390); assert.equal(hea.iyCm4, 1340);
  assert.equal(heb.kgPerM, 61.3); assert.equal(heb.ixCm4, 5700); assert.equal(heb.iyCm4, 2000);
  assert.equal(ipe.kgPerM, 22.4); assert.equal(ipe.ixCm4, 1943); assert.equal(ipe.iyCm4, 142);
  assert.equal(hem.kgPerM, 103); assert.equal(hem.ixCm4, 10600); assert.equal(hem.iyCm4, 3650);
});

test('multi-material plate uses the selected alloy density', function () {
  var plate = run({ type: 'plate', material: 'aluminum6061', widthMm: 1000, lengthMm: 1000, thicknessMm: 10, quantity: 1 });
  assert.ok(plate.valid);
  assert.ok(Math.abs(plate.kilograms - 27) < 1e-9);
});

test('material catalogues contain richer theoretical size presets with density scaling', function () {
  var minimums = {
    'Stainless Round Bar': 20, 'Stainless SHS': 10, 'Stainless RHS': 10,
    'Aluminum Round Bar': 15, 'Aluminum SHS': 8,
    'Copper Round Bar': 15, 'Bronze Round Bar': 12, 'Brass Round Bar': 15,
    'Cast Iron Round Bar': 12
  };
  Object.keys(minimums).forEach(function (family) {
    var entries = window.STEEL_PROFILES.filter(function (p) { return p.family === family; });
    assert.ok(entries.length >= minimums[family], family + ' should have multiple presets');
    assert.ok(entries.every(function (p) { return p.geometryEstimate && p.materialId; }), family + ' presets must be labelled theoretical and material-specific');
  });
  var profile = window.STEEL_PROFILES.find(function (p) { return p.family === 'Stainless Round Bar' && p.name.endsWith('Ø20'); });
  var result = run({ type: 'profile', profileId: profile.id, material: 'stainless316', lengthM: 1, quantity: 1 });
  assert.ok(Math.abs(result.kgPerM - profile.kgPerM * 8000 / 7850) < 1e-10);
});

test('catalogue hollow sections expose section properties and surface area', function () {
  var rhs = window.STEEL_PROFILES.find(function (p) { return p.family === 'SHS' && p.name === 'SHS 50x50x3'; });
  assert.ok(rhs);
  assert.ok(rhs.areaCm2 > 0 && rhs.ixCm4 > 0 && rhs.iyCm4 > 0);
  assert.ok(rhs.wxCm3 > 0 && rhs.wyCm3 > 0 && rhs.perimeterMm > 0);
  var pipe = window.STEEL_PROFILES.find(function (p) { return p.name === 'NPS 2 SCH 40'; });
  assert.ok(pipe && pipe.kgPerM > 5);
});

test('T section dimensions calculate mass and paint surface area', function () {
  var tee = run({ type: 'tee', heightMm: 100, widthMm: 100, webThicknessMm: 6, flangeThicknessMm: 8, lengthM: 1, quantity: 1 });
  assert.ok(tee.valid);
  assert.ok(Math.abs(tee.kgPerM - 10.6132) < 1e-4);
  assert.ok(Math.abs(tee.surfaceAreaM2 - 0.4) < 1e-9);
});
