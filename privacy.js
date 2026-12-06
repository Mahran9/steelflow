(function () {
  'use strict';
  var email = window.STEELFLOW_CONFIG && window.STEELFLOW_CONFIG.supportEmail;
  document.querySelectorAll('[data-contact]').forEach(function (link) {
    if (!email) { link.parentElement.hidden = true; return; }
    link.href = 'mailto:' + email;
    link.textContent = email;
    link.hidden = false;
  });
})();
