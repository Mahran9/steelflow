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

/* sf-desktop-bottom-nav */
(function () {
  var st = document.createElement('style');
  st.id = 'sf-desktop-bottom-nav';
  st.textContent = '.bottom-nav{display:flex !important;visibility:visible !important;opacity:1 !important;} .bottom-nav a[aria-current="page"],.bottom-nav a.active,.bottom-nav a.is-active{background:var(--accent,#e86f1c) !important;color:#fff !important;}';
  document.head.appendChild(st);
  var tBtn = document.getElementById('theme-toggle');
  var foot = document.querySelector('footer, .site-footer, .app-footer');
  if (tBtn && foot && !foot.contains(tBtn)) {
    foot.appendChild(tBtn);
  }
})();

/* sf-stable-bottom-and-footer-theme */
(function () {
  var st = document.getElementById('sf-desktop-bottom-nav');
  if (!st) {
    st = document.createElement('style');
    st.id = 'sf-desktop-bottom-nav';
    st.textContent = '.bottom-nav{display:flex !important;visibility:visible !important;opacity:1 !important;}';
    document.head.appendChild(st);
  }
  var tBtn = document.getElementById('theme-toggle');
  var foot = document.querySelector('footer, .site-footer, .app-footer');
  if (tBtn && foot && !foot.contains(tBtn)) {
    foot.appendChild(tBtn);
  }
})();

/* sf-strict-lang */
(function () {
  var KEY = 'sf_official_lang';
  var DEF = 'en';

  function readLang() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === 'ar' || v === 'en') return v;
    } catch (e) {}
    return DEF;
  }

  function writeLang(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    applyStrictLang(lang);
  }

  function translateDom(lang) {
    var isAr = (lang === 'ar');
    document.querySelectorAll('[data-i18n-ar][data-i18n-en]').forEach(function (el) {
      el.textContent = isAr ? el.getAttribute('data-i18n-ar') : el.getAttribute('data-i18n-en');
    });
    document.querySelectorAll('[data-placeholder-ar][data-placeholder-en]').forEach(function (inp) {
      inp.setAttribute('placeholder', isAr ? inp.getAttribute('data-placeholder-ar') : inp.getAttribute('data-placeholder-en'));
    });
  }

  function applyStrictLang(lang) {
    var active = (lang === 'ar') ? 'ar' : 'en';
    var h = document.documentElement;
    if (h) {
      h.setAttribute('lang', active);
      h.setAttribute('dir', active === 'ar' ? 'rtl' : 'ltr');
    }
    if (document.body) {
      document.body.setAttribute('dir', active === 'ar' ? 'rtl' : 'ltr');
      document.body.classList.toggle('lang-ar', active === 'ar');
      document.body.classList.toggle('lang-en', active === 'en');
    }
    translateDom(active);
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-lang], [data-lang-option], [value="ar"], [value="en"]') : null;
    if (!el) return;
    var chosen = el.getAttribute('data-lang') || el.getAttribute('data-lang-option') || el.getAttribute('value');
    if (chosen === 'ar' || chosen === 'en') {
      writeLang(chosen);
    }
  }, true);

  document.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t) return;
    var v = (t.value || '').toLowerCase();
    if (v === 'ar' || v === 'en' || v === 'arabic' || v === 'english') {
      writeLang((v === 'ar' || v === 'arabic') ? 'ar' : 'en');
    }
  }, true);

  applyStrictLang(readLang());

  if (document.documentElement && window.MutationObserver) {
    var obs = new MutationObserver(function () {
      var expected = readLang();
      var expectedDir = expected === 'ar' ? 'rtl' : 'ltr';
      var h = document.documentElement;
      if (h.getAttribute('lang') !== expected || h.getAttribute('dir') !== expectedDir) {
        applyStrictLang(expected);
      }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }

  window.SteelFlowLang = {
    get: readLang,
    set: writeLang,
    apply: function () { applyStrictLang(readLang()); }
  };
})();
/**/ // sf-strict-lang-end

/* sf-ar-full-pages */
(function () {
  var DICT = {
    'Calculator': 'الحاسبة',
    'Tables': 'الجداول',
    'Tools': 'الأدوات',
    'Prices': 'الأسعار',
    'Cutting': 'القص',
    'Install app': 'تثبيت التطبيق',
    'Compare supplier prices': 'مقارنة أسعار الموردين',
    'Cutting & waste calculator': 'حاسبة التقطيع والهالك',
    'Measurement system': 'نظام الوحدات',
    'Which metal are you calculating?': 'ما المعدن الذي تحسبه؟',
    'Choose a category to reach the right section and size.': 'اختر الفئة للوصول إلى المقطع والمقاس المناسبين.',
    'Engineering reference for metal weights': 'مرجع هندسي لأوزان المعادن',
    'Metal weights, engineered with precision.': 'أوزان المعادن بدقة هندسية.'
  };

  function translateVisibleArabic() {
    var lang = (window.SteelFlowLang && window.SteelFlowLang.get) ? window.SteelFlowLang.get() : (document.documentElement.getAttribute('lang') || 'en');
    if (lang !== 'ar') return;

    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue) continue;
      var raw = node.nodeValue.trim();
      if (!raw) continue;
      if (DICT[raw]) {
        node.nodeValue = node.nodeValue.replace(raw, DICT[raw]);
      }
    }
  }

  var origApply = window.SteelFlowLang && window.SteelFlowLang.apply;
  if (window.SteelFlowLang) {
    window.SteelFlowLang.apply = function () {
      if (origApply) origApply();
      translateVisibleArabic();
    };
  }

  translateVisibleArabic();
  if (document.body && window.MutationObserver) {
    var bodyObs = new MutationObserver(function () {
      var lang = (window.SteelFlowLang && window.SteelFlowLang.get) ? window.SteelFlowLang.get() : (document.documentElement.getAttribute('lang') || 'en');
      if (lang === 'ar') translateVisibleArabic();
    });
    bodyObs.observe(document.body, { childList: true, subtree: true });
  }
})();
/**/ // sf-ar-full-pages-end

/* sf-rtl-desktop-fix */
(function () {
  var AR_MAP = {
    'Calculator': 'الحاسبة',
    'Tables': 'الجداول',
    'Tools': 'الأدوات',
    'Prices': 'الأسعار',
    'Cutting': 'القص',
    'Install app': 'تثبيت التطبيق',
    'Compare supplier prices': 'مقارنة أسعار الموردين',
    'Cutting & waste calculator': 'حاسبة التقطيع والهالك',
    'Measurement system': 'نظام الوحدات',
    'Which metal are you calculating?': 'ما المعدن الذي تحسبه؟',
    'Choose a category to reach the right section and size.': 'اختر الفئة للوصول إلى المقطع والمقاس المناسبين.',
    'Engineering reference for metal weights': 'مرجع هندسي لأوزان المعادن',
    'Metal weights, engineered with precision.': 'أوزان المعادن بدقة هندسية.'
  };

  function ensureRtlStyle() {
    var id = 'sf-rtl-direction-rule';
    var st = document.getElementById(id);
    if (!st) {
      st = document.createElement('style');
      st.id = id;
      document.head.appendChild(st);
    }
    st.textContent = 'html[lang="ar"], html[lang="ar"] body { direction: rtl !important; text-align: right; } html[lang="en"], html[lang="en"] body { direction: ltr !important; }';
  }

  function applyArabicLabelsAndDir() {
    var lang = (window.SteelFlowLang && window.SteelFlowLang.get) ? window.SteelFlowLang.get() : (document.documentElement.getAttribute('lang') || 'en');
    ensureRtlStyle();
    if (lang !== 'ar') return;

    if (document.documentElement) {
      document.documentElement.setAttribute('lang', 'ar');
      document.documentElement.setAttribute('dir', 'rtl');
    }
    if (document.body) {
      document.body.setAttribute('dir', 'rtl');
    }

    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue) continue;
      var trimmed = n.nodeValue.trim();
      if (trimmed && AR_MAP[trimmed]) {
        n.nodeValue = n.nodeValue.replace(trimmed, AR_MAP[trimmed]);
      }
    }
  }

  var prevApply = window.SteelFlowLang && window.SteelFlowLang.apply;
  if (window.SteelFlowLang) {
    window.SteelFlowLang.apply = function () {
      if (prevApply) prevApply();
      applyArabicLabelsAndDir();
    };
  }

  applyArabicLabelsAndDir();
  if (document.body && window.MutationObserver) {
    var obs = new MutationObserver(function () {
      var cur = (window.SteelFlowLang && window.SteelFlowLang.get) ? window.SteelFlowLang.get() : (document.documentElement.getAttribute('lang') || 'en');
      if (cur === 'ar') applyArabicLabelsAndDir();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();
/**/ // sf-rtl-desktop-fix-end
