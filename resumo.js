/* Bloco "Resumo" na home: lê resumo.json e mostra-o por baixo do destaque. */
(() => {
  'use strict';
  const hero = document.getElementById('hero');
  if (!hero) return;

  const box = document.createElement('div');
  box.className = 'card';
  box.id = 'resumo';
  box.hidden = true;
  box.style.margin = '16px 0 0';
  hero.after(box);

  async function carregar() {
    try {
      const r = await fetch('resumo.json', { cache: 'no-store' });
      if (!r.ok) return;
      const j = await r.json();
      const frases = (Array.isArray(j.frases) ? j.frases : []).filter(Boolean);
      box.textContent = '';
      if (j.titulo) {
        const h = document.createElement('h3');
        h.textContent = j.titulo;
        box.append(h);
      }
      for (const f of frases) {
        const p = document.createElement('p');
        p.className = 'sub';
        p.textContent = f;
        box.append(p);
      }
      box.hidden = !box.childElementCount;
    } catch (e) { /* sem dados: o bloco fica escondido */ }
  }

  carregar();
  addEventListener('online', carregar);
  const btn = document.getElementById('btnRefresh');
  if (btn) btn.addEventListener('click', carregar);
})();
