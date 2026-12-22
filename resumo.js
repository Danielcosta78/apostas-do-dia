/* Bloco "Resumo" na home: lê resumo.json e mostra-o por baixo das apostas. */
(() => {
  'use strict';
  const ref = document.getElementById('upd');
  if (!ref) return;

  const css = document.createElement('style');
  css.textContent = `
#resumo{display:flex;gap:14px;margin-top:16px;padding:18px;border-radius:var(--r);color:#fff;background:linear-gradient(135deg,#2B2FD9,#5B2FD9 55%,#B02FD9);box-shadow:0 14px 40px -24px rgba(91,47,217,.9)}
#resumo .ri{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:rgba(255,255,255,.18);color:var(--sun);font-size:19px}
#resumo h3{font-size:18px;line-height:1.25;margin-bottom:6px}
#resumo p{font-size:14.5px;line-height:1.5;opacity:.94}
#resumo p+p{margin-top:6px}`;
  document.head.append(css);

  const box = document.createElement('aside');
  box.id = 'resumo';
  box.hidden = true;
  box.innerHTML = '<span class="ri"><svg class="ic" aria-hidden="true"><use href="#i-chart"/></svg></span><div></div>';
  ref.after(box);
  const corpo = box.lastElementChild;

  async function carregar() {
    try {
      const r = await fetch('resumo.json', { cache: 'no-store' });
      if (!r.ok) return;
      const j = await r.json();
      const frases = (Array.isArray(j.frases) ? j.frases : []).filter(Boolean);
      corpo.textContent = '';
      const add = (tag, texto) => {
        const el = document.createElement(tag);
        el.textContent = texto;
        corpo.append(el);
      };
      if (j.titulo) add('h3', j.titulo);
      frases.forEach(f => add('p', f));
      box.hidden = !corpo.childElementCount;
    } catch (e) { /* sem dados: o bloco fica escondido */ }
  }

  carregar();
  addEventListener('online', carregar);
  const btn = document.getElementById('btnRefresh');
  if (btn) btn.addEventListener('click', carregar);
})();
