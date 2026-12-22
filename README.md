# Tips do Dia

App PWA com 3 apostas desportivas por dia, análise, histórico público, estatísticas, calculadora de ganhos e registo da tua banca.

## O que tem

- **Hoje**: as 3 apostas do dia com odd, confiança e análise, odd combinada, ganhos estimados com a tua stake, partilha e registo rápido na banca.
- **Histórico**: acertos e falhas agrupados por dia, com filtros por resultado, liga e período.
- **Calculadora**: ganhos de múltipla ou simples, stake necessária para um lucro desejado, valor esperado e critério de Kelly.
- **Stats**: taxa de acerto, sequências, ROI, simulador de lucro (stake fixa ou juros compostos) e resultados por liga e por tipo.
- **Banca**: regista as tuas apostas, marca ganhou/perdeu/anulada, vê o saldo, o lucro e o gráfico. Limite diário opcional com aviso.
- **Definições**: stake padrão, moeda, limite diário, tema claro/escuro, exportar/importar backup.

## PWA

- Instalável (Android, desktop e iOS), com ícones, atalhos no ícone da app e modo ecrã inteiro.
- Funciona offline: o shell e os últimos dados ficam guardados no dispositivo.
- Aviso de nova versão com botão "Atualizar".

## Como atualizar as apostas

Edita apenas estes dois ficheiros (o formato mantém-se igual):

- `apostas-hoje.json`: as apostas do dia.
- `historico.json`: apostas passadas, com `resultado` `"acerto"` ou `"falhou"`.
- `texto.json`: texto informativo, resumo do histórico ou informações.

A app vai buscar sempre a versão mais recente quando há ligação.

## Quando alterares a app

Muda `VERSION` no topo de `sw.js` (por exemplo `v1.0.1`) para os utilizadores receberem a atualização.

## Ficheiros

| Ficheiro | Função |
| --- | --- |
| `index.html` | A app completa (HTML, CSS e JS) |
| `manifest.webmanifest` | Nome, cores, ícones e atalhos da PWA |
| `sw.js` | Service worker (offline e atualizações) |
| `icons/` | Ícones SVG (normal, maskable e monocromático) |
| `apostas-hoje.json` | As apostas do dia. |
| `historico.json` | apostas passadas, com  `resultado` `"acerto"` ou `"falhou"`. |
| `texto.json` | texto informativo, resumo do histórico ou informações. |

## Publicar

Funciona em GitHub Pages ou Vercel (precisa de HTTPS). Em GitHub Pages: Settings, Pages, escolhe a branch e a pasta raiz.

> Jogo responsável: as apostas envolvem risco e não garantem ganhos. Apenas para maiores de 18 anos.
