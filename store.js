// Shared project storage and quotation maths. Used by the calculator, quotation and cutting pages.
(function (root) {
  'use strict';
  var KEY = 'steelflow-projects-v1';
  var OLD_KEY = 'steelflow-weight-calculations-v1';
  var COMPANY_KEY = 'steelflow-company-v1';
  var CURRENCIES = ['SAR', 'USD', 'EUR', 'CNY'];

  function uid(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function num(value, min, max, fallback) {
    var n = Number(value);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }
  function text(value, max) { return typeof value === 'string' ? value.slice(0, max) : ''; }
  function round(value, digits) { var f = Math.pow(10, digits); return Math.round((value + Number.EPSILON) * f) / f; }

  function validItem(item) {
    return Boolean(item) && typeof item.id === 'string' && typeof item.type === 'string'
      && Number.isFinite(item.kilograms) && item.kilograms > 0;
  }
  function cleanItem(item) {
    var copy = Object.assign({}, item);
    if (!(Number.isFinite(copy.pricePerKg) && copy.pricePerKg > 0)) delete copy.pricePerKg;
    delete copy.cost;
    delete copy.currency;
    return copy;
  }
  function cleanProject(project) {
    var created = new Date(project.createdAt);
    return {
      id: typeof project.id === 'string' && project.id ? project.id.slice(0, 40) : uid('p'),
      name: text(project.name, 80) || 'Project',
      client: text(project.client, 80),
      createdAt: Number.isFinite(created.getTime()) ? created.toISOString() : new Date().toISOString(),
      currency: CURRENCIES.indexOf(project.currency) !== -1 ? project.currency : 'SAR',
      margin: num(project.margin, 0, 500, 0),
      discount: num(project.discount, 0, 100, 0),
      vat: num(project.vat, 0, 100, 15),
      validDays: Math.round(num(project.validDays, 0, 365, 15)),
      quoteNo: text(project.quoteNo, 30),
      quoteDate: /^\d{4}-\d{2}-\d{2}$/.test(project.quoteDate || '') ? project.quoteDate : '',
      notes: text(project.notes, 600),
      items: (Array.isArray(project.items) ? project.items : []).filter(validItem).slice(0, 500).map(cleanItem)
    };
  }
  function create(name) {
    return cleanProject({ name: name, items: [] });
  }
  function defaultName(n) { return (root.document && root.document.documentElement.lang === 'en' ? 'Project ' : 'مشروع ') + n; }

  function load() {
    try {
      var raw = JSON.parse(root.localStorage.getItem(KEY) || 'null');
      if (raw && Array.isArray(raw.projects) && raw.projects.length) {
        var projects = raw.projects.slice(0, 100).map(cleanProject);
        return { active: projects.some(function (p) { return p.id === raw.active; }) ? raw.active : projects[0].id, projects: projects };
      }
    } catch (error) { console.error('Unable to restore SteelFlow projects:', error); }
    var first = create(defaultName(1));
    try {
      var old = JSON.parse(root.localStorage.getItem(OLD_KEY) || '[]');
      if (Array.isArray(old)) first.items = old.filter(validItem).slice(0, 500).map(cleanItem);
    } catch (error) { console.error('Unable to migrate saved calculations:', error); }
    return { active: first.id, projects: [first] };
  }
  function save(store) {
    try { root.localStorage.setItem(KEY, JSON.stringify(store)); return true; }
    catch (error) { console.error('Unable to save SteelFlow projects:', error); return false; }
  }
  function active(store) {
    return store.projects.filter(function (p) { return p.id === store.active; })[0] || store.projects[0];
  }
  function loadCompany() {
    try {
      var c = JSON.parse(root.localStorage.getItem(COMPANY_KEY) || '{}') || {};
      return { name: text(c.name, 80), phone: text(c.phone, 40), email: text(c.email, 80), vatNo: text(c.vatNo, 30), address: text(c.address, 120) };
    } catch (error) { return { name: '', phone: '', email: '', vatNo: '', address: '' }; }
  }
  function saveCompany(company) {
    try { root.localStorage.setItem(COMPANY_KEY, JSON.stringify(company)); return true; } catch (error) { return false; }
  }

  var MANUAL_KEY = 'steelflow-manual-prices-v1';
  function readManual() {
    try {
      var list = JSON.parse(root.localStorage.getItem(MANUAL_KEY) || '[]');
      return Array.isArray(list) ? cleanManual(list) : [];
    } catch (error) { return []; }
  }
  function cleanManual(list) {
    return list.filter(function (e) {
      return e && typeof e.supplier === 'string' && e.supplier.trim() && e.supplier.length <= 60 && typeof e.sectionId === 'string' && e.sectionId.length <= 80
        && Number.isFinite(e.pricePerKg) && e.pricePerKg > 0 && CURRENCIES.indexOf(e.currency) !== -1 && Number.isFinite(new Date(e.date).getTime());
    }).slice(0, 500).map(function (e) {
      return { id: text(e.id, 40) || uid('m'), supplier: e.supplier, sectionId: e.sectionId, pricePerKg: e.pricePerKg, currency: e.currency, date: new Date(e.date).toISOString() };
    });
  }
  function readIds(key) {
    try {
      var list = JSON.parse(root.localStorage.getItem(key) || '[]');
      return cleanIds(list);
    } catch (error) { return []; }
  }
  function cleanIds(list) {
    return Array.isArray(list) ? list.filter(function (id) { return typeof id === 'string' && id.length <= 80; }).slice(0, 200) : [];
  }
  function exportBackup() {
    return { app: 'steelflow', version: 2, exportedAt: new Date().toISOString(), store: load(), company: loadCompany(), manualPrices: readManual(),
      favorites: readIds('steelflow-favorites-v1'), recent: readIds('steelflow-recent-v1') };
  }
  function parseBackup(textValue) {
    try {
      var raw = JSON.parse(textValue);
      if (!raw || raw.app !== 'steelflow' || !raw.store || !Array.isArray(raw.store.projects) || !raw.store.projects.length) return null;
      var projects = raw.store.projects.slice(0, 100).map(cleanProject);
      var c = raw.company || {};
      return {
        store: { active: projects.some(function (p) { return p.id === raw.store.active; }) ? raw.store.active : projects[0].id, projects: projects },
        company: { name: text(c.name, 80), phone: text(c.phone, 40), email: text(c.email, 80), vatNo: text(c.vatNo, 30), address: text(c.address, 120) },
        manualPrices: cleanManual(Array.isArray(raw.manualPrices) ? raw.manualPrices : []),
        favorites: cleanIds(raw.favorites), recent: cleanIds(raw.recent)
      };
    } catch (error) { return null; }
  }
  function applyBackup(data) {
    var ok = save(data.store) && saveCompany(data.company);
    try {
      root.localStorage.setItem(MANUAL_KEY, JSON.stringify(data.manualPrices));
      root.localStorage.setItem('steelflow-favorites-v1', JSON.stringify(data.favorites || []));
      root.localStorage.setItem('steelflow-recent-v1', JSON.stringify(data.recent || []));
    } catch (error) { ok = false; }
    return ok;
  }

  // Quotation maths. The margin is built into the unit price per kg (not shown as a separate line).
  function computeQuote(project) {
    var factor = 1 + project.margin / 100;
    var lines = project.items.map(function (item) {
      var priced = Number.isFinite(item.pricePerKg) && item.pricePerKg > 0;
      var sellUnit = priced ? round(item.pricePerKg * factor, 3) : 0;
      return { item: item, kg: item.kilograms, priced: priced, costUnit: priced ? item.pricePerKg : 0, sellUnit: sellUnit, total: priced ? round(item.kilograms * sellUnit, 2) : 0 };
    });
    var subtotal = round(lines.reduce(function (s, l) { return s + l.total; }, 0), 2);
    var discount = round(subtotal * project.discount / 100, 2);
    var taxable = round(subtotal - discount, 2);
    var vat = round(taxable * project.vat / 100, 2);
    return {
      lines: lines, subtotal: subtotal, discount: discount, taxable: taxable, vat: vat, grand: round(taxable + vat, 2),
      totalKg: round(lines.reduce(function (s, l) { return s + l.kg; }, 0), 3),
      unpriced: lines.filter(function (l) { return !l.priced; }).length
    };
  }

  root.SteelStore = { CURRENCIES: CURRENCIES, uid: uid, create: create, defaultName: defaultName, load: load, save: save, active: active,
    loadCompany: loadCompany, saveCompany: saveCompany, computeQuote: computeQuote, cleanProject: cleanProject, round: round,
    exportBackup: exportBackup, parseBackup: parseBackup, applyBackup: applyBackup };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.SteelStore;
})(typeof window !== 'undefined' ? window : globalThis);
