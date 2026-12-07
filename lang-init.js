// Runs before first paint: sets language and direction so the page never flashes the wrong one.
(function () {
  // English is the default; the user's own choice (globe menu) is remembered and wins.
  var lang = 'en';
  try {
    var saved = localStorage.getItem('steelflow-language');
    if (saved === 'ar' || saved === 'en') lang = saved;
  } catch (error) { /* storage unavailable: English */ }
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'حاسبة المعادن' : 'Metals Calculator';
  var theme = 'light';
  try {
    var savedTheme = localStorage.getItem('steelflow-theme');
    theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch (error) { /* keep light */ }
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.add('i18n-pending');
  setTimeout(function () { document.documentElement.classList.remove('i18n-pending'); }, 1500);
})();
