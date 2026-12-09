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
    var name = lang() === 'en' ? 'SteelFlow' : 'حاسبة المعادن';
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

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'theme-toggle';
  toggle.className = 'text-button theme-toggle';

  function labelToggle() {
    var dark = root.getAttribute('data-theme') === 'dark';
    toggle.textContent = dark ? '☀' : '☾';
    toggle.setAttribute('aria-label', labels[lang()][dark ? 'toLight' : 'toDark']);
    toggle.title = toggle.getAttribute('aria-label');
  }
  toggle.addEventListener('click', function () {
    root.classList.add('theme-anim');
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
      text.textContent = lang() === 'ar' ? 'تم تحديث التطبيق إلى إصدار جديد.' : 'SteelFlow was updated to a new version.';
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
})();

/* sf-root-cause-en-v6 */
(function () {
  var LANG_KEY = 'steelflow-language';
  var EXPLICIT_AR = 'sf_explicit_ar';

  function getLang() {
    try {
      if (localStorage.getItem(EXPLICIT_AR) === '1' && localStorage.getItem(LANG_KEY) === 'ar') {
        return 'ar';
      }
      localStorage.setItem(LANG_KEY, 'en');
    } catch (e) {}
    return 'en';
  }

  function setLang(lang, explicit) {
    var target = (lang === 'ar') ? 'ar' : 'en';
    try {
      localStorage.setItem(LANG_KEY, target);
      if (explicit && target === 'ar') {
        localStorage.setItem(EXPLICIT_AR, '1');
      } else if (target === 'en') {
        localStorage.removeItem(EXPLICIT_AR);
      }
    } catch (e) {}
    if (typeof window.steelflowSetLanguage === 'function') {
      try { window.steelflowSetLanguage(target); } catch (e) {}
    }
    applyChrome(target);
  }

  function syncTitle(lang) {
    var desired = (lang === 'ar') ? 'SteelFlow — أوزان المعادن والمقاطع' : 'SteelFlow — Metal Weights & Sections';
    if (document.title !== desired) {
      document.title = desired;
    }
  }

  function moveThemeToBottom() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('button, [role="button"], a'));
    var themeBtn = null;
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.closest && b.closest('footer')) continue;
      var meta = ((b.id || '') + ' ' + (b.className || '') + ' ' + ((b.getAttribute && b.getAttribute('aria-label')) || '') + ' ' + (b.title || '')).toLowerCase();
      var txt = (b.textContent || '').trim();
      var isTheme = meta.indexOf('theme') !== -1 || meta.indexOf('dark') !== -1 || meta.indexOf('mode') !== -1 || txt === '☀' || txt === '☼' || txt === '☾' || txt === '🌙' || txt === '☀️';
      if (isTheme && txt.indexOf('English') === -1 && txt.indexOf('العربية') === -1) {
        themeBtn = b;
        break;
      }
    }

    var target = null;
    var els = document.querySelectorAll('footer, section, div, aside, nav');
    for (var j = 0; j < els.length; j++) {
      var s = els[j].textContent || '';
      if ((s.indexOf('Privacy') !== -1 || s.indexOf('الخصوصية') !== -1) &&
          (s.indexOf('Backup') !== -1 || s.indexOf('النسخ الاحتياطي') !== -1)) {
        target = els[j];
      }
    }

    if (themeBtn && target && !target.contains(themeBtn)) {
      target.appendChild(themeBtn);
    }
  }

  function applyChrome(lang) {
    var active = (lang === 'ar') ? 'ar' : 'en';
    var dir = (active === 'ar') ? 'rtl' : 'ltr';
    if (document.documentElement) {
      document.documentElement.setAttribute('lang', active);
      document.documentElement.setAttribute('dir', dir);
    }
    if (document.body) {
      document.body.setAttribute('dir', dir);
    }
    syncTitle(active);
    moveThemeToBottom();
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-lang], [data-lang-option], [value="ar"], [value="en"], a, button, li, div') : null;
    if (!el) return;
    var exp = el.getAttribute('data-lang') || el.getAttribute('data-lang-option') || el.getAttribute('value');
    if (exp === 'ar' || exp === 'en') {
      setLang(exp, true);
      return;
    }
    if (el.children.length === 0) {
      var txt = (el.textContent || '').trim();
      if (txt === 'English' || txt === 'English ✓') setLang('en', true);
      else if (txt === 'العربية' || txt === 'العربية ✓') setLang('ar', true);
    }
  }, true);

  applyChrome(getLang());
  setTimeout(function () { applyChrome(getLang()); }, 300);

  if (document.body && window.MutationObserver) {
    var obs = new MutationObserver(function () {
      syncTitle(getLang());
      moveThemeToBottom();
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  window.SteelFlowLang = {
    get: getLang,
    set: function (l) { setLang(l, true); },
    apply: function () { applyChrome(getLang()); }
  };
})();
/**/ // sf-root-cause-en-v6-end

/* sf-unified-theme-footer-all-pages */
(function () {
  function isArabicMode() {
    try {
      return localStorage.getItem('sf_explicit_ar') === '1' && localStorage.getItem('steelflow-language') === 'ar';
    } catch (e) {
      return false;
    }
  }

  function findThemeToggle() {
    var byId = document.getElementById('theme-toggle');
    if (byId) return byId;

    var allBtns = Array.prototype.slice.call(document.querySelectorAll('button, [role="button"], a'));
    for (var i = 0; i < allBtns.length; i++) {
      var b = allBtns[i];
      var info = ((b.id || '') + ' ' + (b.className || '') + ' ' + ((b.getAttribute && b.getAttribute('aria-label')) || '') + ' ' + (b.title || '')).toLowerCase();
      var txt = (b.textContent || '').trim();
      if (info.indexOf('theme') !== -1 || info.indexOf('dark') !== -1 || info.indexOf('mode') !== -1 ||
          txt === '☀' || txt === '☼' || txt === '☾' || txt === '🌙' || txt === '☀️' || txt === '✶' || txt === '✦') {
        return b;
      }
    }

    var headerBtns = Array.prototype.slice.call(document.querySelectorAll('header button, .topbar button, .top-actions button, nav button'));
    for (var j = 0; j < headerBtns.length; j++) {
      var hb = headerBtns[j];
      var hid = (hb.id || '').toLowerCase();
      var htxt = (hb.textContent || '').trim();
      if (hid.indexOf('lang') === -1 && hid.indexOf('install') === -1 &&
          htxt !== 'EN' && htxt !== 'AR' && htxt !== 'Install app' && htxt !== 'تثبيت التطبيق') {
        return hb;
      }
    }

    return null;
  }

  function ensureFooterWithPrivacyAndBackup() {
    var existing = document.querySelector('footer.footer') || document.querySelector('footer');
    if (existing) return existing;

    var footer = document.createElement('footer');
    footer.className = 'footer sf-unified-footer';
    footer.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;margin-top:28px;border-top:1px solid rgba(148,163,184,0.18);font-size:13px;';

    var ar = isArabicMode();
    var linksBox = document.createElement('div');
    linksBox.style.cssText = 'display:flex;align-items:center;gap:14px;';

    var backupLink = document.createElement('a');
    backupLink.href = './index.html#backup';
    backupLink.className = 'footer-link';
    backupLink.textContent = ar ? 'النسخ الاحتياطي' : 'Backup';

    var privacyLink = document.createElement('a');
    privacyLink.href = './privacy.html';
    privacyLink.className = 'footer-link';
    privacyLink.textContent = ar ? 'سياسة الخصوصية' : 'Privacy policy';

    linksBox.appendChild(backupLink);
    linksBox.appendChild(privacyLink);
    footer.appendChild(linksBox);

    var targetParent = document.querySelector('main') || document.body;
    if (targetParent) targetParent.appendChild(footer);
    return footer;
  }

  function moveThemeToggleEverywhere() {
    var toggle = findThemeToggle();
    if (!toggle) return;
    var footer = ensureFooterWithPrivacyAndBackup();
    if (footer && toggle.parentElement !== footer) {
      footer.appendChild(toggle);
    }
  }

  function runSweep() {
    moveThemeToggleEverywhere();
    var ar = isArabicMode();
    var expectedTitle = ar ? 'SteelFlow — أوزان المعادن والمقاطع' : 'SteelFlow — Metal Weights & Sections';
    if (document.title !== expectedTitle) {
      document.title = expectedTitle;
    }
  }

  runSweep();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runSweep);
  }
  window.addEventListener('load', runSweep);
  setTimeout(runSweep, 200);
  setTimeout(runSweep, 700);
  setTimeout(runSweep, 1600);

  if (document.body && window.MutationObserver) {
    var observer = new MutationObserver(function () {
      runSweep();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
/**/ // sf-unified-theme-footer-all-pages-end
