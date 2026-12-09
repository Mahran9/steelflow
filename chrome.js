// Shared app chrome: theme toggle in the top bar and a floating bottom navigation.
(function () {
  'use strict';
  var labels = {
    ar: { calc: 'الحاسبة', tables: 'الجداول', tools: 'الأدوات', prices: 'الأسعار', cut: 'القص', toDark: 'الوضع الليلي', toLight: 'الوضع النهاري', nav: 'التنقل الرئيسي' },
    en: { calc: 'Calculator', tables: 'Tables', tools: 'Tools', prices: 'Prices', cut: 'Cutting', toDark: 'Dark mode', toLight: 'Light mode', nav: 'Main navigation' }
  };
  var icons = {
    calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>',
    tables: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    tools: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    prices: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8l11 9M8.5 16l11-9"/>'
  };
  var aliases = { 'boq.html': 'tools.html' };
  var pages = [['index.html', 'calc'], ['sections.html', 'tables'], ['tools.html', 'tools'], ['prices.html', 'prices'], ['cutting.html', 'cut']];
  var root = document.documentElement;
  /* steelflow-anti-flash-bg */
  (function () {
    var savedTheme = null;
    try { savedTheme = localStorage.getItem('steelflow-theme'); } catch (e) { /* ignore */ }
    var activeTheme = savedTheme || root.getAttribute('data-theme') || 'dark';
    root.style.backgroundColor = activeTheme === 'dark' ? '#070e14' : '#eef3f7';
  })();


  function lang() { return root.lang === 'en' ? 'en' : 'ar'; }
  function applyBrand() {
    var name = lang() === 'en' ? 'Metals Calculator' : 'حاسبة المعادن';
    Array.prototype.forEach.call(document.querySelectorAll('[data-brand]'), function (el) { el.textContent = name; });
    Array.prototype.forEach.call(document.querySelectorAll('a.brand'), function (el) { el.setAttribute('aria-label', name); });
    var appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appTitle) appTitle.setAttribute('content', name);
  }
  document.addEventListener('DOMContentLoaded', applyBrand);
  if (document.readyState !== 'loading') applyBrand();
  try { new MutationObserver(applyBrand).observe(root, { attributes: true, attributeFilter: ['lang'] }); } catch (e) { /* no-op */ }

  function current() {
    var name = location.pathname.split('/').pop();
    return name === '' ? 'index.html' : name;
  }

  function applyTheme(theme, remember) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a131b' : '#0f2230');
    if (remember) { try { localStorage.setItem('steelflow-theme', theme); } catch (error) { /* ignore */ } }
  }

  
  var actions = document.querySelector('.top-actions');
  var settingsBtn = document.createElement('button');
  settingsBtn.type = 'button';
  settingsBtn.id = 'settings-gear-btn';
  settingsBtn.className = 'text-button theme-toggle settings-gear-btn';
  settingsBtn.setAttribute('aria-haspopup', 'menu');
  settingsBtn.setAttribute('aria-expanded', 'false');
  settingsBtn.innerHTML = '\u2699';

  var settingsMenu = document.createElement('div');
  settingsMenu.id = 'sf-settings-menu';
  settingsMenu.setAttribute('role', 'menu');
  settingsMenu.hidden = true;
  settingsMenu.style.cssText = 'position:fixed;top:56px;inset-inline-start:14px;z-index:999;min-width:225px;padding:6px;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:#0c1923;color:#eef4f8;box-shadow:0 16px 38px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:2px;font-size:.88rem;';

  var items = [
    ['sf-m-theme', '\u{1F319} \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A', '\u{1F319} Dark mode'],
    ['sf-m-lang', '\u{1F310} \u0627\u0644\u0644\u063A\u0629', '\u{1F310} Language'],
    ['sf-m-about', '\u2139\uFE0F \u062D\u0648\u0644 SteelFlow', '\u2139\uFE0F About SteelFlow'],
    ['sf-m-privacy', '\u{1F512} \u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629', '\u{1F512} Privacy Policy'],
    ['sf-m-support', '\u2709\uFE0F \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A', '\u2709\uFE0F Technical Support'],
    ['sf-m-backup', '\u{1F4BE} \u0646\u0633\u062E\u0629 \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629', '\u{1F4BE} Backup'],
    ['sf-m-restore', '\u{1F4C2} \u0627\u0633\u062A\u0639\u0627\u062F\u0629', '\u{1F4C2} Restore'],
    ['sf-m-version', '\u{1F3F7}\uFE0F \u0627\u0644\u0625\u0635\u062F\u0627\u0631', '\u{1F3F7}\uFE0F Version']
  ];

  var btns = {};
  items.forEach(function (it) {
    var b = document.createElement('button');
    b.type = 'button';
    b.id = it[0];
    b.setAttribute('role', 'menuitem');
    b.style.cssText = 'display:flex;align-items:center;gap:8px;width:100%;padding:8px 11px;border:0;border-radius:10px;background:transparent;color:inherit;text-align:start;cursor:pointer;font-family:inherit;font-size:inherit;';
    b.onmouseenter = function () { b.style.background = 'rgba(255,255,255,.08)'; };
    b.onmouseleave = function () { b.style.background = 'transparent'; };
    settingsMenu.appendChild(b);
    btns[it[0]] = b;
  });

  function showBox(t, m) {
    var old = document.getElementById('sf-box');
    if (old) old.remove();
    var bg = document.createElement('div');
    bg.id = 'sf-box';
    bg.style.cssText = 'position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;';
    var box = document.createElement('div');
    box.style.cssText = 'max-width:420px;width:100%;padding:18px;border-radius:16px;background:#0e1d29;color:#eef4f8;border:1px solid rgba(255,255,255,.16);';
    var h = document.createElement('div');
    h.style.cssText = 'font-weight:700;margin-bottom:8px;';
    h.textContent = t;
    var p = document.createElement('div');
    p.style.cssText = 'line-height:1.6;margin-bottom:14px;white-space:pre-line;';
    p.textContent = m;
    var cl = document.createElement('button');
    cl.type = 'button';
    cl.textContent = lang() === 'ar' ? '\u0625\u063A\u0644\u0627\u0642' : 'Close';
    cl.style.cssText = 'padding:7px 16px;border-radius:10px;border:0;background:var(--accent,#e86f1c);color:#fff;cursor:pointer;';
    cl.onclick = function () { bg.remove(); };
    bg.onclick = function (e) { if (e.target === bg) bg.remove(); };
    box.appendChild(h);
    box.appendChild(p);
    box.appendChild(cl);
    bg.appendChild(box);
    document.body.appendChild(bg);
  }

  btns['sf-m-theme'].onclick = function () {
    root.classList.add('theme-anim');
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    labelToggle();
    setTimeout(function () { root.classList.remove('theme-anim'); }, 450);
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
  };
  btns['sf-m-lang'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    var g = document.getElementById('language-toggle');
    if (g) { g.click(); return; }
    setLanguage(lang() === 'ar' ? 'en' : 'ar');
  };
  btns['sf-m-about'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    showBox('SteelFlow', lang() === 'ar' ? '\u062D\u0627\u0633\u0628\u0629 \u0627\u0644\u0645\u0639\u0627\u062F\u0646 \u0648\u0627\u0644\u062A\u0642\u0637\u064A\u0639 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 - SteelFlow.' : 'Metals weight, cutting, and pricing - SteelFlow.');
  };
  btns['sf-m-privacy'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    location.href = './privacy.html';
  };
  btns['sf-m-support'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    showBox(lang() === 'ar' ? '\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A' : 'Technical Support', 'mhraan1@hotmail.com');
  };
  btns['sf-m-backup'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    var d = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k) d[k] = localStorage.getItem(k);
    }
    var b = new Blob([JSON.stringify({ app: 'SteelFlow', exportedAt: new Date().toISOString(), storage: d }, null, 2)], { type: 'application/json' });
    var u = URL.createObjectURL(b);
    var a = document.createElement('a');
    a.href = u;
    a.download = 'steelflow-backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
  };
  btns['sf-m-restore'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var j = JSON.parse(String(r.result || '{}'));
          var obj = j && j.storage && typeof j.storage === 'object' ? j.storage : j;
          Object.keys(obj).forEach(function (k) {
            if (typeof obj[k] === 'string') localStorage.setItem(k, obj[k]);
          });
          showBox(lang() === 'ar' ? '\u0627\u0633\u062A\u0639\u0627\u062F\u0629' : 'Restore', lang() === 'ar' ? '\u062A\u0645\u062A \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629.' : 'Backup restored.');
        } catch (e) {
          showBox(lang() === 'ar' ? '\u0627\u0633\u062A\u0639\u0627\u062F\u0629' : 'Restore', lang() === 'ar' ? '\u0645\u0644\u0641 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D.' : 'Invalid file.');
        }
      };
      r.readAsText(f, 'utf8');
    };
    inp.click();
  };
  btns['sf-m-version'].onclick = function () {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
    var mv = document.querySelector('meta[name="app-version"]');
    var v = (mv && mv.getAttribute('content')) || 'v1.0.0';
    showBox(lang() === 'ar' ? '\u0627\u0644\u0625\u0635\u062F\u0627\u0631' : 'Version', 'SteelFlow ' + v);
  };

  function labelToggle() {
    var ar = lang() === 'ar';
    var lbl = ar ? '\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A' : 'Settings';
    settingsBtn.setAttribute('aria-label', lbl);
    settingsBtn.title = lbl;
    items.forEach(function (it) {
      var b = btns[it[0]];
      if (b) b.textContent = ar ? it[1] : it[2];
    });
  }

  settingsBtn.onclick = function (ev) {
    ev.stopPropagation();
    var open = settingsMenu.hidden;
    settingsMenu.hidden = !open;
    settingsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var rc = settingsBtn.getBoundingClientRect();
      settingsMenu.style.top = Math.round(rc.bottom + 8) + 'px';
      settingsMenu.style.insetInlineStart = Math.max(10, Math.round(rc.left)) + 'px';
      settingsMenu.style.insetInlineEnd = 'auto';
    }
  };

  document.addEventListener('click', function (ev) {
    if (!settingsMenu.hidden && !settingsMenu.contains(ev.target) && !settingsBtn.contains(ev.target)) {
      settingsMenu.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
    }
  });

  if (actions) actions.insertBefore(settingsBtn, actions.firstChild);
  document.body.appendChild(settingsMenu);
applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    labelToggle();
    setTimeout(function () { root.classList.remove('theme-anim'); }, 450);
  });
  var actions = document.querySelector('.top-actions');
  if (actions) actions.insertBefore(toggle, actions.firstChild);
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  function resolveActivePageFile() {
    var raw = (current() || '').split('?')[0].split('#')[0];
    var mapped = aliases[raw] || raw;
    var known = pages.map(function (item) { return item[0]; });
    if (known.indexOf(mapped) !== -1) return mapped;
    var hrefLower = (location.href || '').toLowerCase();
    for (var i = 0; i < known.length; i++) {
      if (hrefLower.indexOf('/' + known[i].toLowerCase()) !== -1) {
        return aliases[known[i]] || known[i];
      }
    }
    try {
      var savedKey = sessionStorage.getItem('steelflow-pending-nav');
      if (savedKey) {
        sessionStorage.removeItem('steelflow-pending-nav');
        for (var j = 0; j < pages.length; j++) {
          if (pages[j][1] === savedKey) return pages[j][0];
        }
      }
    } catch (e) { /* ignore */ }
    return 'index.html';
  }

  var nav = null;
  if (!document.body.hasAttribute('data-no-nav')) {
    var activeFile = resolveActivePageFile();
    nav = document.createElement('nav');
    nav.className = 'bottom-nav no-print';
    nav.innerHTML = pages.map(function (page) {
      var isCurrent = page[0] === activeFile;
      return '<a href="./' + page[0] + '" data-key="' + page[1] + '"' + (isCurrent ? ' aria-current="page"' : '') + '>'
        + '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + icons[page[1]] + '</svg><span></span></a>';
    }).join('');
    document.body.appendChild(nav);
    document.body.classList.add('has-nav');
  }

  
  
  /* steelflow-nav-prefetch */
  if (nav) {
    var prefetchedUrls = {};
    function prefetchLink(link) {
      if (!link || !link.href) return;
      if (prefetchedUrls[link.href]) return;
      prefetchedUrls[link.href] = true;
      try {
        var pf = document.createElement('link');
        pf.rel = 'prefetch';
        pf.href = link.href;
        pf.as = 'document';
        document.head.appendChild(pf);
      } catch (e) { /* ignore */ }
    }
    nav.addEventListener('pointerenter', function (e) {
      var link = e.target && e.target.closest ? e.target.closest('a') : null;
      if (link && nav.contains(link)) prefetchLink(link);
    }, true);
    nav.addEventListener('pointerdown', function (e) {
      var link = e.target && e.target.closest ? e.target.closest('a') : null;
      if (!link || !nav.contains(link)) return;
      prefetchLink(link);
      try {
        if (link.dataset && link.dataset.key) {
          sessionStorage.setItem('steelflow-pending-nav', link.dataset.key);
        }
      } catch (err) { /* ignore */ }
      Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
        if (a === link) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    }, { passive: true });
  }

  function relabel() {
    var text = labels[lang()];
    labelToggle();
    if (!nav) return;
    nav.setAttribute('aria-label', text.nav);
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (link) {
      link.querySelector('span').textContent = text[link.dataset.key];
    });
  }
  // Offer a reload when a new service worker takes control after the page was already controlled.
  if ('serviceWorker' in navigator) {
    var hadController = Boolean(navigator.serviceWorker.controller);
    var banner = null;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || banner) { hadController = true; return; }
      banner = document.createElement('div');
      banner.className = 'update-banner no-print';
      banner.setAttribute('role', 'status');
      var text = document.createElement('span');
      var button = document.createElement('button');
      button.type = 'button';
      button.addEventListener('click', function () { location.reload(); });
      banner.appendChild(text); banner.appendChild(button);
      document.body.appendChild(banner);
      function labelBanner() {
      text.textContent = lang() === 'ar' ? 'تم تحديث التطبيق إلى إصدار جديد.' : 'Metals Calculator was updated to a new version.';
      button.textContent = lang() === 'ar' ? 'تحديث الآن' : 'Reload';
      }
      labelBanner();
      new MutationObserver(labelBanner).observe(root, { attributes: true, attributeFilter: ['lang'] });
    });
  }
  // Language: a globe button in the top bar opens a menu of the available languages (English is the default).
  // Choosing one calls the page's own setLanguage (registered as window.steelflowSetLanguage), so the page switches
  // in place without reloading or losing what was typed; a page without one only switches language and direction.
  var LANGUAGES = [['en', 'English'], ['ar', 'العربية']];
  var globe = document.getElementById('language-toggle');
  if (!globe && actions) {
    globe = document.createElement('button');
    globe.type = 'button';
    globe.id = 'language-toggle';
    globe.className = 'text-button';
    actions.appendChild(globe);
  }
  var langMenu = null;
  function setLanguage(code) {
    if (typeof window.steelflowSetLanguage === 'function') { window.steelflowSetLanguage(code); return; }
    root.lang = code;
    root.dir = code === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('steelflow-language', code); } catch (error) { /* ignore */ }
  }
  function closeLangMenu() {
    if (!langMenu || langMenu.hidden) return;
    langMenu.hidden = true;
    globe.setAttribute('aria-expanded', 'false');
  }
  function labelGlobe() {
    if (!globe) return;
    var name = lang() === 'ar' ? 'اللغة' : 'Language';
    globe.setAttribute('aria-label', name);
    globe.title = name;
    if (langMenu) Array.prototype.forEach.call(langMenu.querySelectorAll('[data-lang]'), function (item) {
      item.setAttribute('aria-checked', String(item.dataset.lang === lang()));
    });
  }
  if (globe) {
    globe.innerHTML = '<svg class="globe-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/>'
      + '<path d="M3 12h18M12 3c2.4 2.6 3.7 5.6 3.7 9s-1.3 6.4-3.7 9M12 3c-2.4 2.6-3.7 5.6-3.7 9s1.3 6.4 3.7 9"/></svg>';
    globe.setAttribute('aria-haspopup', 'menu');
    globe.setAttribute('aria-expanded', 'false');
    var picker = document.createElement('span');
    picker.className = 'lang-picker';
    globe.parentNode.insertBefore(picker, globe);
    picker.appendChild(globe);
    langMenu = document.createElement('div');
    langMenu.className = 'lang-menu';
    langMenu.setAttribute('role', 'menu');
    langMenu.hidden = true;
    langMenu.innerHTML = LANGUAGES.map(function (l) {
      return '<button type="button" role="menuitemradio" data-lang="' + l[0] + '" lang="' + l[0] + '" dir="' + (l[0] === 'ar' ? 'rtl' : 'ltr') + '">' + l[1] + '</button>';
    }).join('');
    picker.appendChild(langMenu);
    globe.addEventListener('click', function (event) {
      event.stopPropagation();
      if (!langMenu.hidden) { closeLangMenu(); return; }
      langMenu.hidden = false;
      globe.setAttribute('aria-expanded', 'true');
      var active = langMenu.querySelector('[aria-checked="true"]') || langMenu.querySelector('button');
      if (active) active.focus();
    });
    langMenu.addEventListener('click', function (event) {
      var item = event.target.closest('[data-lang]');
      if (!item) return;
      closeLangMenu();
      if (item.dataset.lang !== lang()) setLanguage(item.dataset.lang);
      globe.focus();
    });
    document.addEventListener('click', function (event) { if (!picker.contains(event.target)) closeLangMenu(); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeLangMenu(); });
  }

  relabel();
  labelGlobe();
  new MutationObserver(function () { relabel(); labelGlobe(); }).observe(root, { attributes: true, attributeFilter: ['lang'] });

  // Reveal blocks as they scroll into view (content stays visible without IntersectionObserver or with reduced motion).
  (function () {
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var targets = document.querySelectorAll('main > section, main > a, .price-panel, .category-list, .quick-section, .trust-strip, .catalog-section, .calculator-card, .results-section, .footer');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    Array.prototype.forEach.call(targets, function (el, i) {
      if (el.closest('.js-reveal') && !el.classList.contains('js-reveal')) return;
      el.classList.add('js-reveal'); el.style.setProperty('--i', String(Math.min(i, 4)));
      io.observe(el);
    });
    setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.js-reveal:not(.is-in)'), function (el) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add('is-in'); }); }, 1500);
  })();

  // Numbers are always written with Latin digits 0-9, left to right, in both languages. A browser set to Arabic shows
  // the digits of a type="number" field as ٠-٩ whatever the page language, so number fields become text fields with
  // the numeric keyboard (inputmode), and digits typed as ٠-٩ / ۰-۹ are turned into 0-9 as they are typed.
  var INDIC = /[٠-٩۰-۹٫٬]/;
  function latinDigits(text) {
    return text.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/٫/g, '.').replace(/٬/g, '');
  }
  function numberField(input) {
    if (input.type !== 'number') return;
    var value = input.value;
    input.type = 'text';
    if (!input.hasAttribute('inputmode')) input.setAttribute('inputmode', 'decimal');
    input.setAttribute('dir', 'ltr');
    input.setAttribute('autocomplete', 'off');
    input.spellcheck = false;
    input.classList.add('num-field');
    input.value = value;
  }
  function numberFields(root) {
    if (root.nodeType !== 1) return;
    if (root.matches('input[type="number"]')) numberField(root);
    Array.prototype.forEach.call(root.querySelectorAll('input[type="number"]'), numberField);
  }
  numberFields(document.body);
  new MutationObserver(function (records) {
    records.forEach(function (record) { Array.prototype.forEach.call(record.addedNodes, numberFields); });
  }).observe(document.body, { childList: true, subtree: true });
  // Capture phase: runs before the page's own input handlers, so they always read Latin digits.
  document.addEventListener('input', function (event) {
    var el = event.target;
    if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') || !INDIC.test(el.value)) return;
    var at = el.selectionStart;
    el.value = latinDigits(el.value);
    try { if (at !== null) el.setSelectionRange(at, at); } catch (error) { /* not a text field */ }
  }, true);

  /* steelflow-bottom-toolbar */
  (function initBottomToolbar() {
    var nav = document.getElementById('sf-bottom-nav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'sf-bottom-nav';
      nav.className = 'bottom-nav sf-bottom-nav';
      nav.setAttribute('aria-label', 'Bottom Navigation');
      var links = [
        { href: './index.html', labelAr: 'الرئيسية', labelEn: 'Home', icon: '🏠' },
        { href: './tools.html', labelAr: 'الأدوات', labelEn: 'Tools', icon: '🛠️' },
        { href: './boq.html', labelAr: 'الكميات', labelEn: 'BOQ', icon: '📋' },
        { href: './quote.html', labelAr: 'الأسعار', labelEn: 'Quotes', icon: '💰' }
      ];
      var isAr = (typeof lang === 'function' ? lang() : (document.documentElement.lang || 'ar')) !== 'en';
      var savedHref = '';
      try { savedHref = sessionStorage.getItem('sf_active_nav') || ''; } catch (e) {}
      var currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

      links.forEach(function (item) {
        var a = document.createElement('a');
        a.href = item.href;
        a.className = 'bottom-nav-item sf-nav-btn';
        a.innerHTML = '<span class="nav-ico">' + item.icon + '</span><span class="nav-txt">' + (isAr ? item.labelAr : item.labelEn) + '</span>';
        var itemFile = item.href.replace('./', '').toLowerCase();
        var isActive = savedHref ? (savedHref === item.href) : (currentFile === itemFile);
        if (isActive) {
          a.classList.add('is-active', 'active');
          a.setAttribute('aria-current', 'page');
        }
        a.addEventListener('click', function () {
          try { sessionStorage.setItem('sf_active_nav', item.href); } catch (e) {}
          nav.querySelectorAll('a').forEach(function (el) {
            el.classList.remove('is-active', 'active');
            el.removeAttribute('aria-current');
          });
          a.classList.add('is-active', 'active');
          a.setAttribute('aria-current', 'page');
        });
        nav.appendChild(a);
      });

      document.body.appendChild(nav);
    }

    // نقل زر الوضع الليلي إلى الفوتر / بيانات أسفل الصفحة إن وجد
    var themeBtn = document.getElementById('theme-toggle');
    var footerEl = document.querySelector('footer, .site-footer, .app-footer');
    if (themeBtn) {
      themeBtn.style.display = '';
      if (footerEl && !footerEl.contains(themeBtn)) {
        footerEl.appendChild(themeBtn);
      }
    }
  })();


  /* sf-desktop-nav-style */
  (function ensureDesktopBottomNav() {
    var st = document.getElementById('sf-desktop-nav-style');
    if (!st) {
      st = document.createElement('style');
      st.id = 'sf-desktop-nav-style';
      st.textContent = '.bottom-nav{display:flex !important;visibility:visible !important;opacity:1 !important;} .bottom-nav a[aria-current="page"],.bottom-nav a.active,.bottom-nav a.is-active{background:var(--accent,#e86f1c) !important;color:#fff !important;}';
      document.head.appendChild(st);
    }
    var tBtn = document.getElementById('theme-toggle');
    var foot = document.querySelector('footer, .site-footer, .app-footer');
    if (tBtn && foot && !foot.contains(tBtn)) {
      foot.appendChild(tBtn);
    }
  })();
})();
