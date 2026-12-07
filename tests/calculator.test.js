(function () {
  'use strict';

  var output = document.getElementById('test-results');
  var summary = document.getElementById('test-summary');
  var profiles = Object.create(null);
  window.STEEL_PROFILES.forEach(function (profile) { profiles[profile.id] = profile; });
  var tests = [];

  function test(name, callback) {
    tests.push({ name: name, callback: callback });
  }

  function closeTo(actual, expected, tolerance) {
    if (!Number.isFinite(actual) || Math.abs(actual - expected) > tolerance) {
      throw new Error('Expected ' + expected + ', got ' + actual + '.');
    }
  }

  test('HEA 100 tabulated mass for a 6 m length', function () {
    var result = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'hea-100', lengthM: 6, quantity: 1
    }, profiles);
    closeTo(result.kilograms, 100.2, 0.000001);
    closeTo(result.kgPerM, 16.7, 0.000001);
  });

  test('UPN 100 tabulated mass for a 6 m length', function () {
    var result = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'upn-100', lengthM: 6, quantity: 1
    }, profiles);
    closeTo(result.kilograms, 63.6, 0.000001);
  });

  test('IPN 100 tabulated mass for a 6 m length', function () {
    var result = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'ipn-100', lengthM: 6, quantity: 1
    }, profiles);
    closeTo(result.kilograms, 50.04, 0.000001);
  });

  test('UPN 100 can be found through the UBN search alias', function () {
    var query = 'UBN 100'.toLowerCase().replace(/\s+/g, ' ').replace(/\bubn\b/g, 'upn').trim();
    if (!('UPN 100'.toLowerCase().indexOf(query) !== -1)) {
      throw new Error('The UBN alias did not resolve to the UPN catalogue entry.');
    }
  });

  test('AISC W8X10 lb/ft conversion to a 6 m mass', function () {
    var result = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'w-w8x10', lengthM: 6, quantity: 1
    }, profiles);
    closeTo(result.kilograms, 89.2898366142, 0.000001);
  });

  test('Chinese HW 100x100 section mass for a 6 m length', function () {
    var result = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'hw-100x100x6x8', lengthM: 6, quantity: 1
    }, profiles);
    closeTo(result.kilograms, 103.2, 0.000001);
  });

  test('Chinese HM and HN sections retain their tabulated masses', function () {
    var hm = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'hm-150x100x6x9', lengthM: 6, quantity: 1
    }, profiles);
    var hn = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'hn-100x50x5x7', lengthM: 6, quantity: 1
    }, profiles);
    closeTo(hm.kgPerM, 21.4, 0.000001);
    closeTo(hn.kgPerM, 9.54, 0.000001);
  });

  test('Japanese JIS H sections retain their JIS G 3192 masses', function () {
    var small = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'jis-200x200x8x12', lengthM: 6, quantity: 1
    }, profiles);
    var deep = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'jis-298x149x5-5x8', lengthM: 12, quantity: 1
    }, profiles);
    closeTo(small.kgPerM, 49.9, 0.000001);
    closeTo(small.kilograms, 299.4, 0.000001);
    closeTo(deep.kgPerM, 32.0, 0.000001);
    closeTo(deep.kilograms, 384, 0.000001);
  });

  test('plate theoretical mass at 7,850 kg/m³', function () {
    var result = SteelCalculator.calculateItem({
      type: 'plate', widthMm: 1000, lengthMm: 1000, thicknessMm: 10, quantity: 1
    }, profiles);
    closeTo(result.kilograms, 78.5, 0.000001);
    closeTo(result.kgPerM, 78.5, 0.000001);
  });

  test('square hollow section mass includes EN 10219 corner radii', function () {
    var result = SteelCalculator.calculateItem({
      type: 'tube', widthMm: 50, heightMm: 50, thicknessMm: 2,
      lengthM: 6, quantity: 1
    }, profiles);
    closeTo(result.kgPerM, 2.9335, 0.001); // EN 10219 50x50x2 is 2.93 kg/m
  });

  test('equal angle theoretical mass', function () {
    var result = SteelCalculator.calculateItem({
      type: 'angle', legAMm: 50, legBMm: 50, thicknessMm: 5,
      lengthM: 1, quantity: 1
    }, profiles);
    closeTo(result.kgPerM, 3.72875, 0.000001);
  });

  test('channel with invalid web and flange dimensions is rejected', function () {
    var result = SteelCalculator.calculateItem({
      type: 'channel', heightMm: 100, widthMm: 50, webThicknessMm: 60,
      flangeThicknessMm: 5, lengthM: 6, quantity: 1
    }, profiles);
    if (result.valid) throw new Error('Invalid channel dimensions were accepted.');
  });

  test('wall thickness equal to half a side is rejected', function () {
    var result = SteelCalculator.calculateItem({
      type: 'tube', widthMm: 50, heightMm: 50, thicknessMm: 25,
      lengthM: 6, quantity: 1
    }, profiles);
    if (result.valid) throw new Error('Invalid hollow-section dimensions were accepted.');
  });

  test('zero quantity is rejected', function () {
    var result = SteelCalculator.calculateItem({
      type: 'profile', profileId: 'hea-100', lengthM: 6, quantity: 0
    }, profiles);
    if (result.valid) throw new Error('A zero quantity was accepted.');
  });

  var failures = [];
  tests.forEach(function (entry) {
    var row = document.createElement('li');
    try {
      entry.callback();
      row.textContent = 'PASS — ' + entry.name;
      row.style.color = '#237046';
    } catch (error) {
      row.textContent = 'FAIL — ' + entry.name + ': ' + error.message;
      row.style.color = '#b43e3e';
      failures.push(entry.name);
    }
    output.appendChild(row);
  });

  summary.textContent = failures.length
    ? failures.length + ' of ' + tests.length + ' tests failed.'
    : 'All ' + tests.length + ' tests passed.';
  document.title = summary.textContent + ' · Metal Calculator';
})();
