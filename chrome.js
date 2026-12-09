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

/* sf-fast-nav */
(function () {
  if (window.__sfFastNavBound) return;
  window.__sfFastNavBound = true;

  var pageCache = new Map();
  var inflight = new Map();
  var navigating = false;

  function isSameOriginHtmlLink(a) {
    if (!a || !a.href) return false;
    if (a.target && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return false; }
    if (url.origin !== location.origin) return false;
    if (url.pathname.endsWith('.pdf') || url.pathname.endsWith('.json') || url.pathname.endsWith('.xml')) return false;
    return true;
  }

  function fetchPageHtml(urlStr) {
    if (pageCache.has(urlStr)) return Promise.resolve(pageCache.get(urlStr));
    if (inflight.has(urlStr)) return inflight.get(urlStr);
    var p = fetch(urlStr, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (html) {
        pageCache.set(urlStr, html);
        inflight.delete(urlStr);
        return html;
      })
      .catch(function (err) {
        inflight.delete(urlStr);
        throw err;
      });
    inflight.set(urlStr, p);
    return p;
  }

  function syncNavActive(targetUrl) {
    var nav = document.querySelector('.bottom-nav');
    if (!nav) return;
    var targetPath = targetUrl.pathname.replace(//+$/, '') || '/index.html';
    if (targetPath === '/') targetPath = '/index.html';
    nav.querySelectorAll('a').forEach(function (link) {
      var lu;
      try { lu = new URL(link.href, location.href); } catch (e) { return; }
      var lp = lu.pathname.replace(//+$/, '') || '/index.html';
      if (lp === '/') lp = '/index.html';
      var active = lp === targetPath;
      if (active) {
        link.setAttribute('aria-current', 'page');
        link.classList.add('active', 'is-active');
      } else {
        link.removeAttribute('aria-current');
        link.classList.remove('active', 'is-active');
      }
    });
  }

  function runInlineScripts(container) {
    var scripts = Array.prototype.slice.call(container.querySelectorAll('script'));
    scripts.forEach(function (oldScript) {
      var fresh = document.createElement('script');
      for (var i = 0; i < oldScript.attributes.length; i++) {
        var attr = oldScript.attributes[i];
        fresh.setAttribute(attr.name, attr.value);
      }
      if (!oldScript.src) {
        fresh.textContent = oldScript.textContent;
      }
      oldScript.parentNode.replaceChild(fresh, oldScript);
    });
  }

  function swapContentFromHtml(html, urlObj, pushState) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(html, 'text/html');
    var nextMain = doc.querySelector('main') || doc.body;
    var currMain = document.querySelector('main');

    if (!nextMain || !currMain) {
      location.href = urlObj.href;
      return Promise.resolve();
    }

    if (doc.title) document.title = doc.title;
    if (doc.body && doc.body.hasAttribute('data-no-nav')) {
      location.href = urlObj.href;
      return Promise.resolve();
    }

    currMain.innerHTML = nextMain.innerHTML;
    if (pushState) {
      history.pushState({ sfUrl: urlObj.href }, '', urlObj.pathname + urlObj.search + urlObj.hash);
    }
    syncNavActive(urlObj);
    window.scrollTo({ top: 0, behavior: 'instant' });
    runInlineScripts(currMain);
    document.dispatchEvent(new Event('DOMContentLoaded'));
    return Promise.resolve();
  }

  function prefetchBottomLinks() {
    var nav = document.querySelector('.bottom-nav');
    if (!nav) return;
    nav.querySelectorAll('a').forEach(function (a) {
      if (isSameOriginHtmlLink(a)) {
        var u = new URL(a.href, location.href);
        fetchPageHtml(u.href).catch(function () {});
      }
    });
  }

  document.addEventListener('click', function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var anchor = ev.target && ev.target.closest ? ev.target.closest('.bottom-nav a, nav.bottom-nav a') : null;
    if (!isSameOriginHtmlLink(anchor)) return;

    var urlObj = new URL(anchor.href, location.href);
    var currentClean = location.href.split('#')[0];
    var targetClean = urlObj.href.split('#')[0];
    if (currentClean === targetClean) {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    ev.preventDefault();
    syncNavActive(urlObj);
    if (navigating) return;
    navigating = true;

    fetchPageHtml(urlObj.href)
      .then(function (html) {
        return swapContentFromHtml(html, urlObj, true);
      })
      .catch(function () {
        location.href = urlObj.href;
      })
      .finally(function () {
        navigating = false;
      });
  });

  window.addEventListener('popstate', function () {
    var urlObj = new URL(location.href);
    syncNavActive(urlObj);
    fetchPageHtml(urlObj.href)
      .then(function (html) {
        return swapContentFromHtml(html, urlObj, false);
      })
      .catch(function () {
        location.reload();
      });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', prefetchBottomLinks);
  } else {
    prefetchBottomLinks();
  }
})();
/**/ // sf-fast-nav-end
