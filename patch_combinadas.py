from pathlib import Path

p = Path('index.html')
s = p.read_text(encoding='utf-8')

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, f'{n}x: {old}'
    s = s.replace(old, new)

# dados: várias combinadas (o formato antigo "apostas" continua a funcionar)
rep(r'''const picks=()=>(TODAY&&Array.isArray(TODAY.apostas)?TODAY.apostas:[]);''',
r'''let SEL=0;
const combos=()=>{if(!TODAY)return [];const c=(Array.isArray(TODAY.combinadas)?TODAY.combinadas:[]).filter(x=>x&&Array.isArray(x.apostas)&&x.apostas.length);return c.length?c.map((x,i)=>({nome:x.nome||'Combinada '+(i+1),apostas:x.apostas})):[{nome:'',apostas:Array.isArray(TODAY.apostas)?TODAY.apostas:[]}]};
const picks=()=>{const c=combos();return (c[SEL]||c[0]||{apostas:[]}).apostas};
function renderCombos(){const c=combos(),el=$('#combos');if(SEL>=c.length)SEL=0;el.hidden=c.length<2;el.innerHTML=c.map((x,i)=>`<button data-act="combo" data-i="${i}" aria-pressed="${i===SEL}" style="flex:1 0 auto">${esc(x.nome)}</button>`).join('')}''')

rep(r'''<div class="slip"><div class="picks" id="picks"></div>''',
r'''<div class="seg" id="combos" role="group" aria-label="Combinadas" style="overflow-x:auto" hidden></div>
 <div class="slip"><div class="picks" id="picks"></div>''')

rep(r'''function renderToday(){''', r'''function renderToday(){
 renderCombos();''')

rep(r''''share':share''', r''''share':share,'combo':el=>{SEL=+el.dataset.i;renderToday()}''')

# histórico: cada combinada do mesmo dia conta em separado
rep(r'''for(const x of list){if(!m.has(x.data))m.set(x.data,[]);m.get(x.data).push(x)}return m};''',
r'''for(const x of list){const k=x.data+'|'+(x.combinada||'');if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return m};''')

rep(r'''out.push({data:d,resultado''', r'''out.push({data:g[0].data,resultado''')

rep(r'''.map(([d,g])=>({d,g,c:comboOf(g)}))''',
r'''.map(([,g])=>({d:g[0].data,nome:g[0].combinada||'',g,c:comboOf(g)}))''')

rep(r'''for(const {d,g,c} of days){''', r'''for(const {d,nome,g,c} of days){''')

rep(r'''<div class="dayh">${esc(fmtLong(d))}<span>odd ${odd(c.odd)}''',
r'''<div class="dayh">${esc(fmtLong(d))}${nome?' · '+esc(nome):''}<span>odd ${odd(c.odd)}''')

rep(r"'Dias ganhos seguidos'", r"'Múltiplas seguidas'")

p.write_text(s, encoding='utf-8')
