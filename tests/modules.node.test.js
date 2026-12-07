const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
global.window = undefined;
const Cutting = require('../cutting-core.js');
const Xlsx = require('../xlsx.js');
globalThis.localStorage = { getItem() { return null; }, setItem() {} };
const Store = require('../store.js');

test('cutting: 2400 mm x 10 from 12 m bars with 3 mm kerf needs 3 bars (4 pieces per bar)', function () {
  const plan = Cutting.plan({ stockMm: 12000, kerfMm: 3, pieces: [{ lengthMm: 2400, qty: 10 }] });
  assert.equal(plan.ok, true); assert.equal(plan.totalBars, 3); assert.equal(plan.pieceCount, 10);
  assert.equal(plan.bars[0].cuts.length, 4);
});
test('cutting: no kerf lets 5 pieces fit and packs mixed lengths tightly', function () {
  assert.equal(Cutting.plan({ stockMm: 12000, kerfMm: 0, pieces: [{ lengthMm: 2400, qty: 10 }] }).totalBars, 2);
  const mixed = Cutting.plan({ stockMm: 6000, kerfMm: 0, pieces: [{ lengthMm: 4000, qty: 1 }, { lengthMm: 3000, qty: 2 }, { lengthMm: 2000, qty: 1 }] });
  assert.equal(mixed.totalBars, 2); assert.equal(mixed.wasteMm, 0); assert.equal(mixed.wastePct, 0);
});
test('cutting: waste accounting and pieces longer than the bar', function () {
  const plan = Cutting.plan({ stockMm: 6000, kerfMm: 5, pieces: [{ lengthMm: 2000, qty: 2 }, { lengthMm: 7000, qty: 1 }] });
  assert.deepEqual(plan.tooLong, [7000]); assert.equal(plan.totalBars, 1);
  // two pieces and a leftover need two cuts: 6000 - 2 × 2000 - 2 × 5
  assert.equal(plan.bars[0].wasteMm, 6000 - 4000 - 10);
  // the total waste still counts every millimetre not in a piece (leftover + saw cuts)
  assert.equal(plan.wasteMm, 2000);
  assert.equal(Cutting.plan({ stockMm: 6000, kerfMm: 0, pieces: [{ lengthMm: 7000, qty: 1 }] }).error, 'tooLong');
  assert.equal(Cutting.plan({ stockMm: 0, kerfMm: 0, pieces: [] }).error, 'stock');
  assert.equal(Cutting.plan({ stockMm: 6000, kerfMm: 0, pieces: [] }).error, 'empty');
});
test('cutting: never worse than the lower bound plus a small margin and never overfills a bar', function () {
  const pieces = []; let seed = 7;
  for (let i = 0; i < 40; i++) { seed = (seed * 9301 + 49297) % 233280; pieces.push({ lengthMm: 300 + (seed % 3000), qty: 1 + (seed % 3) }); }
  const plan = Cutting.plan({ stockMm: 12000, kerfMm: 3, pieces });
  plan.bars.forEach(function (bar) { assert.ok(bar.usedMm + 3 * (bar.cuts.length - 1) <= 12000); });
  assert.ok(plan.totalBars <= Math.ceil(plan.lowerBound * 1.1) + 1);
});
test('quote: margin is built into the unit price and totals add up', function () {
  const project = Store.cleanProject({ margin: 10, discount: 5, vat: 15, items: [
    { id: 'a', type: 'profile', kilograms: 702, pricePerKg: 2.85 },
    { id: 'b', type: 'plate', kilograms: 157, pricePerKg: 3 },
    { id: 'c', type: 'plate', kilograms: 50 }] });
  const q = Store.computeQuote(project);
  assert.equal(q.lines[0].sellUnit, 3.135); assert.equal(q.lines[0].total, 2200.77);
  assert.equal(q.lines[1].sellUnit, 3.3); assert.equal(q.lines[1].total, 518.1);
  assert.equal(q.unpriced, 1); assert.equal(q.subtotal, 2718.87);
  assert.equal(q.discount, 135.94); assert.equal(q.taxable, 2582.93); assert.equal(q.vat, 387.44); assert.equal(q.grand, 2970.37);
  assert.equal(q.totalKg, 909);
});

test('cutting: a leftover no wider than the saw is sawdust, and an exact fit needs no last cut', function () {
  const exact = Cutting.plan({ stockMm: 6000, kerfMm: 3, pieces: [{ lengthMm: 2998.5, qty: 2 }] });
  assert.equal(exact.totalBars, 1); assert.equal(exact.bars[0].wasteMm, 0); assert.equal(exact.wasteMm, 3);
  const thin = Cutting.plan({ stockMm: 6000, kerfMm: 3, pieces: [{ lengthMm: 2997, qty: 2 }] });
  assert.equal(thin.bars[0].wasteMm, 0);
  const plain = Cutting.plan({ stockMm: 6000, kerfMm: 3, pieces: [{ lengthMm: 2500, qty: 2 }] });
  assert.equal(plain.bars[0].wasteMm, 994); assert.equal(plain.wasteMm, 1000);
  assert.ok(Math.abs(plain.wastePct - 1000 / 6000 * 100) < 1e-9);
});
test('store: invalid project fields are clamped and bad items dropped', function () {
  const p = Store.cleanProject({ margin: -5, discount: 400, vat: 'x', currency: 'XXX', items: [{ id: 1 }, { id: 'ok', type: 'plate', kilograms: 5, cost: 9, currency: 'USD' }] });
  assert.equal(p.margin, 0); assert.equal(p.discount, 100); assert.equal(p.vat, 15); assert.equal(p.currency, 'SAR');
  assert.equal(p.items.length, 1); assert.equal('cost' in p.items[0], false);
});
test('xlsx: produces a zip with the expected parts', function () {
  const bytes = Xlsx.build([[ 'a', 1, { v: 3, f: 'B1+2', s: 3 }]], { sheetName: 'T', merges: [], widths: [10, 10, 10], rtl: true });
  assert.equal(bytes[0], 0x50); assert.equal(bytes[1], 0x4b);
  const output = process.env.XLSX_OUT || path.join(os.tmpdir(), 'metal-calculator-test.xlsx');
  fs.writeFileSync(output, bytes);
  assert.ok(fs.statSync(output).size > 0);
  fs.unlinkSync(output);
});

test('backup round-trip and rejection of foreign files', () => {
  const mem = {};
  globalThis.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
  delete require.cache[require.resolve('../store.js')];
  const S = require('../store.js');
  const store = S.load();
  store.projects[0].name = 'Test';
  S.save(store);
  S.saveCompany({ name: 'Co', phone: '', email: '', vatNo: '', address: '' });
  mem['steelflow-manual-prices-v1'] = JSON.stringify([{ id: 'a', supplier: 'X', sectionId: 'ipe-200', pricePerKg: 3.2, currency: 'SAR', date: '2026-11-01' }, { supplier: '', pricePerKg: -1 }]);
  const json = JSON.stringify(S.exportBackup());
  const parsed = S.parseBackup(json);
  assert.equal(parsed.store.projects[0].name, 'Test');
  assert.equal(parsed.company.name, 'Co');
  assert.equal(parsed.manualPrices.length, 1);
  assert.equal(S.parseBackup('{"app":"other"}'), null);
  assert.equal(S.parseBackup('not json'), null);
  assert.ok(S.applyBackup(parsed));
});

test('aluminium plate is lighter than steel', () => {
  global.window = global.window || {};
  require('../catalog.js');
  require('../calculator.js');
  const C = { calculateItem: (i) => window.SteelCalculator.calculateItem(i, {}) };
  const base = { type: 'plate', widthMm: 1000, lengthMm: 1000, thicknessMm: 10, quantity: 1 };
  const steel = C.calculateItem(base).kilograms;
  const alu = C.calculateItem(Object.assign({ material: 'aluminum' }, base)).kilograms;
  assert.ok(Math.abs(steel - 78.5) < 0.01);
  assert.ok(Math.abs(alu - 27) < 0.01);
});
