(function () {
  'use strict';

  var email = window.STEELFLOW_CONFIG && window.STEELFLOW_CONFIG.supportEmail;

  document.querySelectorAll('[data-contact]').forEach(function (link) {
    if (!email) {
      link.parentElement.hidden = true;
      return;
    }

    link.href = 'mailto:' + email;
    link.textContent = email;
    link.hidden = false;
  });

  // One language at a time
  var root = document.documentElement;

  var copy = {
    en: {
      tag: 'Privacy',
      back: '← SteelFlow',
      title: 'SteelFlow'
    },
    ar: {
      tag: 'الخصوصية',
      back: '← SteelFlow',
      title: 'SteelFlow'
    }
  };

  function apply() {
    var lang = root.lang === 'ar' ? 'ar' : 'en';

    document
      .querySelectorAll('main.legal > section[lang]')
      .forEach(function (section) {
        section.hidden = section.lang !== lang;
      });

    var rule = document.querySelector('[data-privacy="rule"]');
    if (rule) rule.hidden = true;

    document.querySelector('[data-privacy="tag"]').textContent = copy[lang].tag;
    document.querySelector('[data-privacy="back"]').textContent = copy[lang].back;
    document.title = copy[lang].title;

    root.classList.remove('i18n-pending');
  }

  apply();

  new MutationObserver(apply).observe(root, {
    attributes: true,
    attributeFilter: ['lang']
  });
})();

