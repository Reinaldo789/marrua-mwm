/* theme.js — tema claro/escuro.
   Guarda a escolha em localStorage; sem escolha, segue o tema do aparelho.
   Carregue este arquivo no <head>, SEM "defer", para não piscar branco ao abrir. */
(function () {
  var KEY = 'tema-guia';
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function current() { return saved() || (media.matches ? 'dark' : 'light'); }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1e1b4b' : '#4338ca');
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      var dark = theme === 'dark';
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Mudar para tema claro' : 'Mudar para tema escuro');
      btn.title = dark ? 'Tema claro' : 'Tema escuro';
      btn.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
  }

  apply(current());   // roda já no <head>

  document.addEventListener('DOMContentLoaded', function () {
    apply(current());
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  });

  // se o usuário nunca escolheu, acompanha mudanças do aparelho
  var onChange = function () { if (!saved()) apply(current()); };
  if (media.addEventListener) media.addEventListener('change', onChange);
  else if (media.addListener) media.addListener(onChange);
})();
