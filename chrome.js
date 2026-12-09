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

/* sf-tab-title-en-and-footer-theme */
(function () {
  var KEY = 'sf_official_lang';
  var DEF = 'en';

  var TITLE_EN = 'SteelFlow — Metal Weights & Sections';
  var TITLE_AR = 'SteelFlow — أوزان المعادن والمقاطع';

  var EXACT = {
    'أوزان المعادن بدقة هندسية.': 'Metal weights, engineered with precision.',
    'أوزان المعادن بدقة هندسية': 'Metal weights, engineered with precision.',
    'اوزان المعادن .بدقة هندسية': 'Metal weights, engineered with precision.',
    'أوزان المعادن .بدقة هندسية': 'Metal weights, engineered with precision.',
    'أوزان الحديد والستانلس والألمنيوم وغيرها': 'Steel, stainless, aluminium weights & more',
    'أوزان وأسعار المعادن': 'Metal weights & prices',
    'مرجع هندسي لأوزان المعادن': 'Engineering reference for metal weights',
    'حديد وستانلس وألمنيوم ونحاس وغيرها: اختر المعدن والمقطع، أدخل الطول والعدد، واحصل على الوزن والتكلفة فورًا من جداول مرجعية.': 'Steel, stainless, aluminium, copper and more: pick the metal and section, enter length and quantity, and get weight and cost instantly from reference tables.',
    'حاسبة التقطيع والهالك': 'Cutting & waste calculator',
    'مقارنة أسعار الموردين': 'Compare supplier prices',
    'نظام الوحدات': 'Measurement system',
    'متري · مم / م / كجم': 'Metric · mm / m / kg',
    'متري - مم / م / كجم': 'Metric - mm / m / kg',
    'المفضلة - الأخيرة': 'Favorites - Recent',
    'المفضلة': 'Favorites',
    'الأخيرة': 'Recent',
    'ما المعدن الذي تحسبه؟': 'Which metal are you calculating?',
    'اختر الفئة للوصول إلى المقطع والمقاس المناسبين.': 'Choose a category to reach the right section and size.',
    'الجسور ومقاطع I / H': 'I / H Beams & Sections',
    'القنوات والمقاطع U': 'U Channels & Sections',
    'القطاعات المجوفة والأنابيب': 'Hollow Sections & Pipes',
    'الصفائح والبليت': 'Plates & Sheets',
    'القضبان الدائرية وحديد التسليح': 'Round Bars & Rebar',
    'جاهز للحساب': 'Ready to calculate',
    'العودة لحاسبة الأوزان': 'Back to weight calculator',
    'لا أسعار مخمنة أو تقديرية': 'No guessed or estimated prices',
    'سوق المورد': 'Supplier market',
    'الولايات المتحدة': 'United States',
    'عملة العرض': 'Display currency',
    'ابحث في كتالوج الحديد': 'Search steel catalog',
    'الخصوصية': 'Privacy',
    'النسخ الاحتياطي': 'Backup',
    'تثبيت التطبيق': 'Install app',
    'الحاسبة': 'Calculator',
    'الجداول': 'Tables',
    'الأدوات': 'Tools',
    'الأسعار': 'Prices',
    'القص': 'Cutting'
  };

  var SUBS = [
    ['اليابانية JIS والصينية', 'Japanese JIS & Chinese'],
    ['والأمريكية', 'American'],
    ['والبريطانية', 'British'],
    ['والأوروبية', 'European'],
    ['الأوروبية', 'European'],
    ['الأمريكية', 'American'],
    ['البريطانية', 'British'],
    ['الصينية', 'Chinese'],
    ['اليابانية', 'Japanese'],
    ['أو احسب بالأبعاد', 'or calculate by dimensions'],
    ['للبيرلنات', 'for purlins'],
    ['وقنوات', 'and channels'],
    ['وستانلس وألمنيوم', 'stainless & aluminium'],
    ['وستانلس', 'and stainless'],
    ['وألمنيوم', 'and aluminium'],
    ['والألمنيوم', 'and aluminium'],
    ['وحديد التسليح', 'and rebar'],
    ['حديد التسليح', 'Rebar'],
    ['والأنابيب', 'and Pipes'],
    ['والبليت', 'and Plates'],
    ['مقطع', 'sections'],
    ['متري', 'Metric'],
    ['مم / م / كجم', 'mm / m / kg']
  ];

  function getLang() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === 'ar' || v === 'en') return v;
    } catch (e) {}
    return DEF;
  }

  function setLang(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
    applyAll(lang);
  }

  function applyBrowserTabTitle(lang) {
    var nextTitle = (lang === 'ar') ? TITLE_AR : TITLE_EN;
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }
    var titleEl = document.querySelector('head > title');
    if (titleEl && titleEl.textContent !== nextTitle) {
      titleEl.textContent = nextTitle;
    }
  }

  function translateText(raw) {
    if (!raw) return raw;
    var trimmed = raw.trim();
    if (!trimmed) return raw;
    if (trimmed === 'English' || trimmed === 'العربية' || trimmed === 'English ✓' || trimmed === 'العربية ✓') return raw;
    if (!/[؀-ۿ]/.test(raw)) return raw;

    if (EXACT[trimmed]) {
      return raw.replace(trimmed, EXACT[trimmed]);
    }

    var out = raw;
    for (var i = 0; i < SUBS.length; i++) {
      var ar = SUBS[i][0];
      var en = SUBS[i][1];
      if (out.indexOf(ar) !== -1) {
        out = out.split(ar).join(en);
      }
    }

    // إزالة فواصل العطف العربية المنفردة بين المقاطع الإنجليزية فقط
    out = out.replace(/s*،s*وs*/g, ', ').replace(/s+وs+/g, ' and ');
    return out;
  }

  function sweepEnglish() {
    if (getLang() !== 'en') return;
    var root = document.body || document.documentElement;
    if (!root) return;

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !node.parentElement) continue;
      var tag = node.parentElement.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') continue;
      var next = translateText(node.nodeValue);
      if (next !== node.nodeValue) {
        node.nodeValue = next;
      }
    }

    document.querySelectorAll('option, [title], [placeholder], [aria-label]').forEach(function (el) {
      if (el.tagName === 'OPTION' && typeof el.textContent === 'string') {
        var trOpt = translateText(el.textContent);
        if (trOpt !== el.textContent) el.textContent = trOpt;
      }
      ['title', 'placeholder', 'aria-label'].forEach(function (attr) {
        var val = el.getAttribute(attr);
        if (val) {
          var trAttr = translateText(val);
          if (trAttr !== val) el.setAttribute(attr, trAttr);
        }
      });
    });
  }

  function moveThemeButtonToPrivacyFooter() {
    var candidates = Array.prototype.slice.call(document.querySelectorAll('button, [role="button"], a, span, div'));
    var themeBtn = null;

    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.closest && el.closest('footer')) continue;
      var idcls = ((el.id || '') + ' ' + (el.className || '') + ' ' + ((el.getAttribute && el.getAttribute('aria-label')) || '') + ' ' + (el.title || '')).toLowerCase();
      var txt = (el.textContent || '').trim();
      var hasSunGlyph = txt === '☀' || txt === '☼' || txt === '☾' || txt === '🌙' || txt === '☀️' || txt === '🌞' || txt === '✳' || txt === '✶';
      var isThemeAttr = idcls.indexOf('theme') !== -1 || idcls.indexOf('dark') !== -1 || idcls.indexOf('mode') !== -1;

      if ((isThemeAttr || hasSunGlyph) && txt.indexOf('English') === -1 && txt.indexOf('العربية') === -1 && txt.indexOf('Ready') === -1 && txt.indexOf('Install') === -1) {
        var btn = el.closest ? el.closest('button, [role="button"], a') : el;
        themeBtn = btn || el;
        break;
      }
    }

    if (!themeBtn) return;

    var privacyBackupContainer = null;
    var allContainers = document.querySelectorAll('footer, section, div, aside, nav');
    for (var j = 0; j < allContainers.length; j++) {
      var box = allContainers[j];
      var str = box.textContent || '';
      var hasPriv = str.indexOf('Privacy') !== -1 || str.indexOf('الخصوصية') !== -1;
      var hasBack = str.indexOf('Backup') !== -1 || str.indexOf('النسخ الاحتياطي') !== -1;
      if (hasPriv && hasBack) {
        privacyBackupContainer = box;
      }
    }

    if (privacyBackupContainer && !privacyBackupContainer.contains(themeBtn)) {
      privacyBackupContainer.appendChild(themeBtn);
    }
  }

  function applyAll(lang) {
    var active = (lang === 'ar') ? 'ar' : 'en';
    var dir = (active === 'ar') ? 'rtl' : 'ltr';
    if (document.documentElement) {
      document.documentElement.setAttribute('lang', active);
      document.documentElement.setAttribute('dir', dir);
    }
    if (document.body) {
      document.body.setAttribute('dir', dir);
    }
    applyBrowserTabTitle(active);
    if (active === 'en') {
      sweepEnglish();
    }
    moveThemeButtonToPrivacyFooter();
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-lang], [data-lang-option], [value="ar"], [value="en"], a, button, li, div') : null;
    if (!el) return;
    var exp = el.getAttribute('data-lang') || el.getAttribute('data-lang-option') || el.getAttribute('value');
    if (exp === 'ar' || exp === 'en') {
      setLang(exp);
      return;
    }
    if (el.children.length === 0) {
      var txt = (el.textContent || '').trim();
      if (txt === 'English' || txt === 'English ✓') setLang('en');
      else if (txt === 'العربية' || txt === 'العربية ✓') setLang('ar');
    }
  }, true);

  applyAll(getLang());
  setTimeout(function () { applyAll(getLang()); }, 300);

  if (document.body && window.MutationObserver) {
    var obs = new MutationObserver(function () {
      var cur = getLang();
      applyBrowserTabTitle(cur);
      if (cur === 'en') sweepEnglish();
      moveThemeButtonToPrivacyFooter();
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  var titleHead = document.querySelector('head');
  if (titleHead && window.MutationObserver) {
    var tobs = new MutationObserver(function () {
      applyBrowserTabTitle(getLang());
    });
    tobs.observe(titleHead, { childList: true, subtree: true, characterData: true });
  }

  window.SteelFlowLang = {
    get: getLang,
    set: setLang,
    apply: function () { applyAll(getLang()); }
  };
})();
/**/ // sf-tab-title-en-and-footer-theme-end
