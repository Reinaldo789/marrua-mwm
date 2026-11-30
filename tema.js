'use strict';

/* ==========================================================
   tema.js — botão de tema claro / escuro
   O tema escolhido fica salvo no navegador; sem escolha, segue o do aparelho.
   O atributo data-theme também é posto cedo, por um pequeno script no <head> do index.html.
   As cores de cada tema ficam no style.css (seção 10).
   ========================================================== */
(() => {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;
  const raiz = document.documentElement;
  const escuroSistema = matchMedia('(prefers-color-scheme: dark)');
  const salvo = () => { try { return localStorage.getItem('tema'); } catch { return null; } };

  function aplicar(tema, salvar) {
    const escuro = tema === 'dark';
    raiz.dataset.theme = tema;
    btn.innerHTML = `<i class="fa-solid ${escuro ? 'fa-sun' : 'fa-moon'}"></i><span class="theme-label">${escuro ? 'Modo claro' : 'Modo escuro'}</span>`;
    btn.setAttribute('aria-label', escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', escuro ? '#1b1a44' : '#4338ca');
    if (salvar) { try { localStorage.setItem('tema', tema); } catch { /* navegação privada */ } }
  }

  btn.addEventListener('click', () => aplicar(raiz.dataset.theme === 'dark' ? 'light' : 'dark', true));
  escuroSistema.addEventListener('change', e => { if (!salvo()) aplicar(e.matches ? 'dark' : 'light'); });
  aplicar(salvo() || (escuroSistema.matches ? 'dark' : 'light'));
})();
