/* ==========================================================================================
   PAINEL DE AJUSTES  —  é aqui que se mexe. (As cores dos gráficos e os tempos do logo ficam no
   topo do estante.css.)
   ========================================================================================== */

/* TAMANHO DAS CAPAS: cada número é a largura da capa em pixels e vira um "degrau" do controle
   “Tamanho das capas” (menor → maior). A quantidade de números = a quantidade de níveis.
   • desktop: usado em computador (mouse)
   • celular: usado em celular e também em TABLET, mesmo deitado (tela até 899 px ou toque como entrada principal)
   Referência em celular: 92 = 3 capas por linha · 150 = 2 por linha · 230 = 1 por linha. */
const NIVEIS_CAPAS={
  desktop:[100,130,160,190,215,240,260],
  celular:[92,150,230],
};

const $=s=>document.querySelector(s);
/* ícones de traço (nada de emoji): mesmo estilo dos botões “Buscar dados” e “Apagar capas” */
const ic=d=>'<svg class="bi" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const IC={
 pencil:ic('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
 image:ic('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M4 17.5l4.6-4.6a1.5 1.5 0 0 1 2.1 0L16 18.5M14.5 16l1.6-1.6a1.5 1.5 0 0 1 2.1 0l2 2"/>'),
 globe:ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
 folder:ic('<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
 copy:ic('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
 up:ic('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>'),
 down:ic('<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>'),
 check:ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),
 plus:ic('<path d="M12 5v14M5 12h14"/>'),
 heart:ic('<path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 2.9c0 6.1-8 11-8 11z"/>'),
 chevd:ic('<path d="M6 9l6 6 6-6"/>'),
 list:ic('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
 grid:ic('<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>'),
 heartOn:ic('<path fill="currentColor" d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 2.9c0 6.1-8 11-8 11z"/>'),
 crop:ic('<path d="M6 3v13a2 2 0 0 0 2 2h13M3 6h13a2 2 0 0 1 2 2v13"/>'),
 layers:ic('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>')};
const setBtn=(b,icon,t)=>{b.textContent='';b.insertAdjacentHTML('afterbegin',icon);b.append(t)};
const ib=(icon,t,cls)=>{const b=document.createElement('button');if(cls)b.className=cls;b.type='button';setBtn(b,icon,t);return b};
function dlg({title='',msg='',input=null,ok='OK',no=null,danger=false,dis=false,sel=true}){
 return new Promise(res=>{const o=$('#dlg'),i=$('#dlg_i'),yes=$('#dlg_ok'),nb=$('#dlg_no');
  $('#dlg_t').textContent=title;linkMsg($('#dlg_m'),msg);i.hidden=input===null;if(input!==null)i.value=input;
  yes.textContent=ok;yes.classList.toggle('dng',!!danger);nb.hidden=!no;nb.textContent=no||'';
  const done=v=>{o.hidden=true;document.removeEventListener('keydown',kd,true);res(v)};
  const kd=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();done(input!==null?null:dis)}
   else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();done(input!==null?i.value:true)}};
  yes.onclick=()=>done(input!==null?i.value:true);nb.onclick=()=>done(input!==null?null:false);
  let d=false;o.onpointerdown=e=>d=e.target===o;o.onclick=e=>{if(e.target===o&&d)done(input!==null?null:dis)};
  document.addEventListener('keydown',kd,true);o.hidden=false;if(input!==null){i.focus();if(sel)i.select();else{const n=i.value.length;i.setSelectionRange(n,n)}}else yes.focus()})}
const ui={alert:(msg,title='Aviso')=>dlg({title,msg}),
 confirm:(msg,o={})=>dlg({title:o.title||'Confirmar',msg,ok:o.ok||'Confirmar',no:o.cancel||'Cancelar',danger:o.danger}),
 choose:(msg,o)=>dlg({title:'Escolha',msg,ok:o.ok,no:o.alt,dis:null}),
 prompt:(msg,def='',title='Digite',sel=true)=>dlg({title,msg,input:def,ok:'OK',no:'Cancelar',sel})};
let toastT;function toast(m,ms=3200,act){const t=$('#toast');t.textContent=m;
 if(act){const b=document.createElement('button');b.type='button';b.textContent=act.label;b.onclick=()=>{t.classList.remove('on');act.fn()};t.append(b)}
 t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}
/* no celular quem rola é o .content (a barra de abas fica fora dele e não se mexe); no computador, a página */
const rolo=()=>matchMedia('(max-width:899px)').matches?document.querySelector('.content'):document.scrollingElement;
const posY=()=>rolo().scrollTop,irY=y=>rolo().scrollTo(0,y);
let wish=false,bank=false,stats=false,srch=false,openUni=null,dirty=false,fready=false,tm=null,chain=Promise.resolve();
let db,items=[],meta={},works={},franq={},filter='Todos',btype='Todos',q='',openWork=null,editing=null,pending=null;
/* ---------- formato do arquivo de dados ---------- */
/* SCHEMA 3 = uma franquia principal por obra (universes tem no máximo 1) + works[obra].related / item.related (atalhos, nunca criam franquia). */
/* SCHEMA 2 = Obra > Edição > Volume, com uma obra em várias franquias (works[obra].universes + .orders). SCHEMA 1 (uma franquia só) é convertido ao carregar. Arquivos sem "versao" são antigos (passam pela migração ao carregar). */
const SCHEMA=3;
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
/* confere e limpa um arquivo de dados antes de usar; recusa o que não é da Estante e separa os itens inválidos (nada some em silêncio: ficam em d.bad) */
function validateData(d){
 if(!isObj(d))throw new Error('o arquivo não é um backup da Estante');
 if(d.versao!=null&&+d.versao>SCHEMA)throw new Error('foi gerado por uma versão mais nova da Estante (formato '+d.versao+'); atualize o estante.html');
 if(!Array.isArray(d.items))throw new Error('o arquivo não tem a lista de itens');
 const seen=new Set(),items=[],bad=[];
 d.items.forEach((i,n)=>{
  if(!isObj(i)){bad.push('item '+(n+1)+': não é um registro');return}
  const id=i.id==null?'':String(i.id),title=String(i.title==null?'':i.title).trim();
  if(!id){bad.push('item '+(n+1)+' (“'+title+'”): sem identificador');return}
  if(!title&&!String(i.subtitle||'').trim()){bad.push('item '+(n+1)+': sem título');return}
  if(seen.has(id)){bad.push('item '+(n+1)+' (“'+title+'”): identificador repetido');return}
  seen.add(id);
  const v=i.volume==null||i.volume===''?null:+i.volume;
  items.push({...i,id,title,owned:!!i.owned,volume:Number.isFinite(v)?v:null})});
 return{versao:d.versao==null?0:+d.versao,items,bad,remove:Array.isArray(d.remove)?d.remove.map(String):[],
  meta:isObj(d.meta)?d.meta:{},works:isObj(d.works)?d.works:{},franq:isObj(d.franq)?d.franq:{}}}

/* ---------- ajudas gerais ---------- */
const warn=(ctx,e)=>console.warn('[Estante] '+ctx+':',(e&&e.message)||e);
/* localStorage pode estar bloqueado (aba anônima, política do navegador): nesses casos o app só não lembra das preferências */
const ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
/* “Recentes”: guarda quando você abriu cada item/edição/obra/franquia (editar e adicionar já gravam item.updated) */
const TCH=(()=>{try{return JSON.parse(ls.get('estante.touch')||'{}')}catch{return{}}})();
function marcar(...refs){const now=Date.now();let ch=false;
 for(const r of refs){if(!r||now-(TCH[r]||0)<30000)continue;TCH[r]=now;ch=true}
 if(!ch)return;const ks=Object.keys(TCH);if(ks.length>600){ks.sort((a,b)=>TCH[b]-TCH[a]).slice(500).forEach(k=>delete TCH[k])}
 ls.set('estante.touch',JSON.stringify(TCH))}
const modOf=(its,...refs)=>Math.max(0,...its.map(i=>Math.max(i.updated||0,TCH['i:'+i.id]||0)),...refs.map(r=>TCH[r]||0));
const TYPES=[['Todos','Todos'],['Livros','Livro'],['Mangás','Mangá'],['Quadrinhos','Quadrinho'],['Artbooks','Artbook'],['Revistas','Revista'],['Catálogos','Catálogo'],['Panfletos','Panfleto']];let ownF=ls.get('estante.own')||'todos';let sortBy='az';{const v=ls.get('estante.sort');if(['az','tipo','mod'].includes(v))sortBy=v}

/* ---------- lembrar onde você estava (F5 / reabrir) ---------- */
const parseHash=()=>{const h=new URLSearchParams(location.hash.slice(1));return{c:h.get('c')||'',f:h.get('f')||'',t:h.get('t')||'',q:h.get('q')||'',m:h.get('m')||''}};
const wantView=parseHash();
let viewReady=false,wantY=null;
try{const o=JSON.parse(sessionStorage.getItem('estante.y')||'null');if(o&&o.h===location.hash&&o.y>0)wantY=o.y;history.scrollRestoration='manual'}catch(e){warn('posição da rolagem',e)}
addEventListener('pagehide',()=>{try{sessionStorage.setItem('estante.y',JSON.stringify({h:location.hash,y:posY()}))}catch{}});
function applyView(v){
 if(v.m==='1')wish=true;else if(v.m==='2')bank=true;else if(v.m==='3')stats=true;
 if(v.t&&TYPES.some(x=>x[1]===v.t))filter=v.t;
 if(v.q){q=v.q;$('#q').value=q}
 if(v.c&&workKnown(v.c))openWork=v.c;
 else if(v.f&&uniCount(v.f)>1)openUni=v.f;
 [...$('#chips').children].forEach(c=>c.classList.toggle('on',c.dataset.l===(TYPES.find(x=>x[1]===filter)||TYPES[0])[0]))}
function saveView(){if(!viewReady)return;const p=[];
 if(openWork)p.push('c='+encodeURIComponent(openWork));else if(openUni)p.push('f='+encodeURIComponent(openUni));
 if(filter!=='Todos')p.push('t='+encodeURIComponent(filter));if(q)p.push('q='+encodeURIComponent(q));if(wish)p.push('m=1');else if(bank)p.push('m=2');else if(stats)p.push('m=3');
 const h=p.length?'#'+p.join('&'):'',k=viewKey();
 /* trocar de obra, franquia, tipo, lista de desejos ou começar uma busca cria uma entrada nova no histórico; só ajustar o texto da busca apenas substitui a atual */
 if(location.hash!==h)try{const cur=history.state||{};
  if(lastKey!==null&&k!==lastKey){history.replaceState({...cur,y:antesY,a:ancora},'');ancora=null;history.pushState({n:(cur.n||0)+1},'',location.pathname+location.search+h)}
  else history.replaceState(cur,'',location.pathname+location.search+h)}catch(e){warn('endereço da página',e)}
 lastKey=k}
let ancora=null;   /* o último item tocado na lista */
const itensTela=()=>[...document.querySelectorAll('#grid .card,#grid .mrow')];
$('#grid').addEventListener('click',e=>{const el=e.target.closest('.card,.mrow');if(el)ancora={t:el.textContent,i:itensTela().indexOf(el),f:posY()>0&&posY()+rolo().clientHeight>=rolo().scrollHeight-24}},true);
/* rola até o item, deixando-o na primeira linha, logo abaixo da busca e do “Voltar” */
function irAncora(a){if(!a)return;
 if(a.f){const fim=()=>irY(rolo().scrollHeight);let tocou=false;
  ['touchstart','wheel','keydown'].forEach(n=>addEventListener(n,()=>tocou=true,{once:true,passive:true}));
  fim();[60,200,500].forEach(t=>setTimeout(()=>{if(!tocou)fim()},t));return}   /* repete enquanto a página termina de se montar */
 const l=itensTela();let el=null,d=1e9;l.forEach((x,i)=>{if(x.textContent===a.t&&Math.abs(i-a.i)<d){el=x;d=Math.abs(i-a.i)}});
 el=el||l[a.i];if(!el)return;const topo=$('.top'),info=$('#info'),h=e=>e&&getComputedStyle(e).position==='sticky'?e.offsetHeight:0;
 irY(Math.max(0,el.getBoundingClientRect().top+posY()-h(topo)-h(info)-13))}
let lastKey=null,antesY=0;   /* rolagem de antes de redesenhar: depois a página pode estar mais curta */
const viewKey=()=>[openWork||'',openUni||'',filter,wish?1:0,bank?1:0,stats?1:0,q?1:0].join('|');
/* voltar: usa o histórico (igual ao botão lateral do mouse); se não houver para onde voltar, limpa a busca/fecha a página */
const canBack=()=>!!(history.state&&history.state.n>0);
function goBack(){q='';$('#q').value='';$('#qx').hidden=true;if(canBack()){history.back();return}openWork=null;openUni=null;q='';$('#q').value='';render();irY(0)}
addEventListener('popstate',e=>{if(!viewReady)return;
 if(ivSkip){ivSkip=false;return}
 if(!$('#iv').hidden){$('#iv').hidden=true;$('#lb').hidden=true;ivIt=null;irAncora(ancora);return}
 wish=false;bank=false;stats=false;openWork=null;openUni=null;openEd=null;filter='Todos';q='';$('#q').value='';
 applyView(parseHash());render();irY((e.state&&e.state.y)||0);irAncora(e.state&&e.state.a)});
const restoreY=()=>{if(wantY!=null)irY(wantY)};
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('estante',1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('items',{keyPath:'id'});r.result.createObjectStore('meta')};
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
const tx=(st,mode,fn)=>new Promise((res,rej)=>{const t=db.transaction(st,mode);const rq=fn(t.objectStore(st));
 t.oncomplete=()=>res(rq&&rq.result);t.onerror=()=>rej(t.error)});
/* ---------- modo sem servidor (site publicado, ex.: GitHub Pages) ----------
   O dados.json do site é a biblioteca “oficial”. O que você muda no aparelho fica só nele:
   itens com local:true, itens apagados (tombs) e mudanças em meta/works/franq em relação a baseMeta (o que veio do site da última vez).
   Tudo isso entra no “Exportar backup” e vai para a biblioteca de verdade com o “Importar backup”, no modo manutenção (servidor). */
let tombs=[],baseMeta=null,expLbl='';
const localMode=()=>!srv&&!dir;
const saveTombs=()=>tx('meta','readwrite',s=>s.put(tombs,'removed')).catch(()=>{});
const addTomb=id=>{if(!tombs.some(t=>t.id===id)){tombs.push({id,at:Date.now()});saveTombs()}};
const dropTomb=id=>{if(tombs.some(t=>t.id===id)){tombs=tombs.filter(t=>t.id!==id);saveTombs()}};
const clone=o=>JSON.parse(JSON.stringify(o||{}));
const diffKeys=(cur,base)=>Object.keys(cur||{}).filter(k=>!base||JSON.stringify(cur[k])!==JSON.stringify(base[k]));
const merge3=(loc,base,rem)=>{if(!base)return rem;const o={...rem};for(const k of new Set([...Object.keys(loc||{}),...Object.keys(base)])){if(JSON.stringify((loc||{})[k])!==JSON.stringify(base[k])){if(loc&&loc[k]!==undefined)o[k]=loc[k];else delete o[k]}}return o};
/* edições: junta campo a campo (um detalhe mudado no aparelho não segura o resto). E o que o site diz estar só na Biblioteca
   só vai para os desejos se você pediu neste aparelho (marca “des”), marcou como seu ou acrescentou volume aqui */
const mergeMeta=(loc,base,rem,its)=>{const o=merge3(loc,base,rem);if(!base)return o;const fica=new Set(its.filter(i=>i.series&&(i.owned||i.local)).map(i=>i.series));
 for(const k of Object.keys(rem||{})){if(k==='_bk')continue;const l=(loc||{})[k],r=rem[k];if(l&&base[k])o[k]=merge3(l,base[k],r);else if(l&&!fica.has(k)&&!l.des)o[k]=r;
  if(r&&r.bank&&!(l&&l.des)&&!fica.has(k))o[k]={...(o[k]||r),bank:true}}return o};
const pendingN=()=>{const t=+ls.get('estante.exportedAt')||0;return items.filter(i=>i.local&&(i.updated||0)>t).length+tombs.filter(x=>x.at>t).length};
function updExpLabel(){const b=$('#exp');if(!b)return;const n=localMode()?pendingN():0,l='Exportar backup'+(n?' · '+n+(n===1?' alteração nova':' alterações novas'):'');$('#gear').classList.toggle('pend',n>0);const h=$('#gmHint');if(h)h.hidden=!localMode();if(l===expLbl)return;expLbl=l;setBtn(b,IC.up,l)}
const saveMeta=async()=>{await tx('meta','readwrite',s=>{s.put(meta,'series');s.put(works,'works');return s.put(franq,'franq')});syncJson().then(dirLabel).catch(e=>{if(dir||srv)ui.alert('Não salvou na pasta: '+e.message)})};

/* ---------- renderização ---------- */
const NOCOVER='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#5b6fb0"/><text x="100" y="188" font-family="Arial,sans-serif" font-size="140" font-weight="700" fill="#fff" text-anchor="middle">?</text></svg>');
const NOCOVER_MISS='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect x="5" y="5" width="190" height="290" rx="12" fill="none" stroke="#8a94b8" stroke-width="5" stroke-dasharray="16 11"/><text x="100" y="188" font-family="Arial,sans-serif" font-size="140" font-weight="700" fill="#8a94b8" fill-opacity=".5" text-anchor="middle">?</text></svg>');
const jf=async(u,o)=>{try{return await fetch(u,o)}catch(e){if(srv)return xf(u,o);throw e}};
const xf=(u,o)=>srv&&/^https?:/.test(u)?fetch('api/proxy?u='+encodeURIComponent(u),o):fetch(u,o).catch(e=>{if(/^https?:/.test(u)&&!u.startsWith(location.origin))throw new Error('o navegador bloqueou este site (sem o servidor não dá). Para buscar dados e capas, abra o servidor em modo manutenção');throw e});
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* busca por palavras: todas precisam aparecer, em qualquer ordem, cada uma no começo de uma palavra
   (“cão estrelas” acha “O Cão que Guarda as Estrelas”, e “cao” não acha “Publicação”). Em escritas sem espaços, vale em qualquer posição */
const palavras=s=>norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const temPalavra=(txt,w)=>/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(w)?txt.includes(w):txt.includes(' '+w);
/* o que foi digitado, separado só por espaços: um símbolo no meio vale (“k-on” não é “k on”). Letra sozinha tem de ser a palavra inteira */
const traco=s=>norm(s).replace(/[‐-―]/g,'-');
const pedacos=q=>traco(q).split(/\s+/).map(w=>w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')).filter(Boolean);
const temPedaco=(txt,w)=>{if(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(w))return txt.includes(w);
 for(let p=txt.indexOf(w);p>=0;p=txt.indexOf(w,p+1)){const a=txt[p-1]||' ',d=txt[p+w.length]||' ';if(!/[\p{L}\p{N}]/u.test(a)&&(w.length>1||!/[\p{L}\p{N}]/u.test(d)))return true}return false};
const achaTudo=(txt,q)=>{const h=traco(txt),ws=pedacos(q);return ws.length?ws.every(w=>temPedaco(h,w)):norm(txt).includes(norm(q))};
const achaAlguma=(txt,q)=>{const h=traco(txt);return pedacos(q).some(w=>temPedaco(h,w))};
/* quanto um nome bate com a busca: 3 = igual, 2 = começa com ela, 1 = tem tudo, 0 = achado por outro campo */
const nota=(nomes,q)=>{const a=palavras(q).join(' ');return Math.max(0,...nomes.filter(Boolean).map(n=>{if(!achaTudo(n,q))return 0;const b=palavras(n).join(' ');return b===a?3:(b+' ').startsWith(a+' ')?2:1}))};
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* ---------- modelo: Franquia > Obra (título) > Edição > Volume ---------- */
const wk=n=>works[n]||{};
/* nome exibido: “Nome: Subtítulo” quando a obra tem subtítulo (e o nome ainda não o contém) */
/* edição de um volume só: não leva “Vol. 1”, e o subtítulo do volume vale como o da obra naquela edição */
const volSub=k=>k&&seriesTotal(k)===1?(items.find(i=>i.series===k&&i.subtitle)||{}).subtitle||'':'';
const workName=(w,k)=>{const s=wk(w).sub||volSub(k);return s&&!norm(w).includes(norm(s))?w+': '+s:w};
const edOf=k=>meta[k]||{};
const DEFED='Edição única';
/* só número (1, 2ª, 3a) vira “1ª edição”; texto livre (Capa Branca, 3 em 1) fica como foi escrito */
const normEd=l=>{l=(l||'').trim();const m=l.match(/^(\d{1,3})\s*[ªº°aA]?$/);return m?m[1]+'ª edição':l};
const workKey=k=>edOf(k).work||k;
const edName=k=>edOf(k).edition||DEFED;
const edFull=k=>{const w=workKey(k),l=edName(k);return w+(l!==DEFED?' · '+l:'')};
const workOf=i=>i.series?workKey(i.series):i.title;
/* durante um render os dados não mudam: guarda os resultados caros (evita refazer a mesma varredura para cada obra) */
const BANCO='Biblioteca';   /* seção (sempre visível) com o que não é meu nem está na lista de desejos */
/* “1 de 13 adquiridos” (sem primeira pessoa; singular quando o total é 1) */
const acq=(n,t)=>n+(t?' de '+t:'')+((t||n)===1?' adquirido':' adquiridos');
/* modo manutenção: tudo aparece em todas as abas (inclusive o que está só no Banco), como era antes do Banco existir */
let maintPref=ls.get('estante.maint')==='1',maint=false;   /* só liga depois de saber que o servidor está rodando */ /* só no computador: no celular não se edita a estante */
let RM=null,HB=false;const memo=(k,f)=>{if(!RM)return f();k=(HB?'L':'A')+k;if(RM.has(k))return RM.get(k);const v=f();RM.set(k,v);return v};
/* Banco de obras: HB=true (só enquanto desenha a estante) esconde o que está no Banco; fora disso tudo é visível (formulários, buscas, importações) */
const ownEdSet=()=>memo('OE',()=>new Set(items.filter(i=>i.series&&i.owned).map(i=>i.series)));
const bankEd=k=>!!(meta[k]&&meta[k].bank)&&!ownEdSet().has(k);
const bankItem=i=>i.series?bankEd(i.series):!!(i.bank&&!i.owned);
const withHB=f=>{const o=HB;HB=true;try{return f()}finally{HB=o}};
const allEds=()=>memo('E',()=>[...new Set([...items.map(i=>i.series).filter(Boolean),...Object.keys(meta).filter(k=>meta[k]&&meta[k].work)])].filter(k=>!HB||!bankEd(k)));
const byEd=(a,b)=>edName(a).localeCompare(edName(b),'pt',{numeric:true});
const edsOf=w=>memo('e:'+w,()=>allEds().filter(k=>workKey(k)===w).sort((a,b)=>((edOf(a).ord||999)-(edOf(b).ord||999))||byEd(a,b)));
const nextEdOrd=w=>Math.max(0,...edsOf(w).map(k=>edOf(k).ord||0))+1;
const workItems=w=>memo('w:'+w,()=>{if(!RM)return items.filter(i=>i.series&&workOf(i)===w);const WK=HB?'WL':'WA';if(!RM.has(WK)){const m=new Map();for(const i of items)if(i.series&&(!HB||!bankEd(i.series))){const k=workOf(i);(m.get(k)||m.set(k,[]).get(k)).push(i)}RM.set(WK,m)}return RM.get(WK).get(w)||[]});
/* obra/edição com um único volume: o clique abre direto a janelinha “Tenho / Não tenho”, sem passar pela página */
function oneVol(w,k){const its=k?items.filter(i=>i.series===k):workItems(w);if(its.length!==1)return null;if(!k&&edsOf(w).length>1)return null;return seriesTotal(its[0].series)<=1?its[0]:null}
function openWE(w,k){const one=oneVol(w,k);if(one){openView(one);return}
 marcar('w:'+w,k&&'e:'+k);
 /* conta a franquia como a estante vai desenhar: sem o que está só na Biblioteca (senão ela “some” e a tela volta ao topo) */
 const vis=x=>{const a=uniItems(x).filter(i=>q||bank||!bankItem(i));return new Set(a.filter(i=>i.series).map(i=>i.series)).size+a.filter(i=>!i.series).length};
 const u=k&&wU(w).find(x=>vis(x)>1);
 if(u){openWork=null;openEd=null;openUni=u;render();focusSec(k);return}
 openWork=w;openEd=null;render();if(k)focusSec(k);else irY(0)}
/* abre a franquia já rolada até a edição escolhida, com um destaque rápido */
function focusSec(k){requestAnimationFrame(()=>{const s=[...document.querySelectorAll('#grid section.sec')].find(x=>x.dataset.k===k);
 if(!s){irY(0);return}const bar=($('.top')?.offsetHeight||0)+($('#info')?.offsetHeight||0);irY(Math.max(0,s.getBoundingClientRect().top+posY()-bar-13));s.classList.add('foco');setTimeout(()=>s.classList.remove('foco'),2400)})}
const workKnown=w=>allEds().some(k=>workKey(k)===w);
/* franquias: uma obra (ou item avulso) pode estar em várias. works[obra]={universes:[...],orders:{franquia:posição}}; avulso: item.universes */
const wU=w=>wk(w).universes||[];
const itU=i=>i.series?wU(workOf(i)):(i.universes||[]);
const ordIn=u=>(a,b)=>(((wk(a).orders||{})[u]||999)-((wk(b).orders||{})[u]||999))||a.localeCompare(b,'pt');
const setOrd=(w,u,n)=>{works[w]={...wk(w),orders:{...(wk(w).orders||{}),[u]:n}}};
const wR=w=>wk(w).related||[];
const itR=i=>i.series?wR(workOf(i)):(i.related||[]);
function setWorkRel(w,r){r=uq((r||[]).filter(Boolean));const o={...wk(w)};if(r.length)o.related=r;else delete o.related;works[w]=o}
/* a franquia principal é uma só; a que a obra tinha antes vira “relacionado” */
function setMainU(w,u){const o=wk(w),old=(o.universes||[]).filter(x=>x!==u),rel=uq([...(o.related||[]),...old]).filter(x=>x!==u),od=o.orders&&u in o.orders?{[u]:o.orders[u]}:{};
 const n={...o,universes:[u],orders:od};if(rel.length)n.related=rel;else delete n.related;works[w]=n;if(!(u in od))placeOrder(u,w,0)}
function setMainItem(it,u){const old=(it.universes||[]).filter(x=>x!==u);it.related=uq([...(it.related||[]),...old]).filter(x=>x!==u);if(!it.related.length)delete it.related;it.universes=[u]}
/* subtítulo e outros nomes da obra (works[obra].sub / .alt): a busca acha a obra por qualquer um */
const wAlt=w=>wk(w).alt||[];
function setWorkNames(w,sub,alt){const o={...wk(w)};if(sub)o.sub=sub;else delete o.sub;alt=uq((alt||[]).map(x=>x.trim()).filter(x=>x&&norm(x)!==norm(w)));if(alt.length)o.alt=alt;else delete o.alt;works[w]=o}
function tagEd(box,arr,ph){const draw=(foc)=>{box.innerHTML='';arr.slice().forEach(t=>urChip(box,t,()=>{arr.splice(arr.indexOf(t),1);draw(true)}));
  const inp=document.createElement('input');inp.placeholder=ph;inp.setAttribute('aria-label',ph);
  const add=f=>{const v=inp.value.split(/[;,]/).map(x=>x.trim()).filter(Boolean);if(!v.length)return;v.forEach(x=>{if(!arr.some(y=>norm(y)===norm(x)))arr.push(x)});inp.value='';draw(f)};
  inp.onkeydown=e=>{if(e.key==='Enter'||e.key===';'){e.preventDefault();add(true)}else if(e.key==='Backspace'&&!inp.value&&arr.length){arr.pop();draw(true)}};
  inp.onblur=()=>add(false);box.append(inp);if(foc)inp.focus()};draw(false)}
const sameU=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const allUnis=()=>[...new Set([...items.flatMap(i=>itU(i)),...Object.values(works).flatMap(x=>x.universes||[])])].filter(Boolean).sort((a,b)=>a.localeCompare(b,'pt'));
function setWorkUnis(w,us){us=[...new Set((us||[]).map(x=>x.trim()).filter(Boolean))];const o={...wk(w)},oo=o.orders||{},no={};
 us.forEach(u=>{if(oo[u])no[u]=oo[u]});
 if(us.length){o.universes=us;o.orders=no}else{delete o.universes;delete o.orders}
 delete o.universe;delete o.order;works[w]=o;us.forEach(u=>{if(!no[u])placeOrder(u,w,0)})}
function dropUni(w,u){const o={...wk(w)};o.universes=(o.universes||[]).filter(x=>x!==u);const od={...(o.orders||{})};delete od[u];o.orders=od;
 if(!o.universes.length){delete o.universes;delete o.orders}works[w]=o}
/* converte o formato antigo (uma franquia por obra: works[obra].universe/order e item.universe) */
function normUni(){let ch=false;
 for(const w of Object.keys(works)){const o=works[w];if(o&&('universe' in o||'order' in o)){const n={...o},u=n.universe,od=n.order;delete n.universe;delete n.order;
  if(typeof u==='string'&&u){n.universes=[...new Set([...(n.universes||[]),u])];n.orders={...(n.orders||{}),...(od?{[u]:od}:{})}}works[w]=n;ch=true}}
 for(const it of items)if('universe' in it){const u=it.universe;delete it.universe;if(typeof u==='string'&&u)it.universes=[...new Set([...(it.universes||[]),u])];ch=true}
 const cut=o=>{const us=o.universes||[];if(us.length<2)return false;o.related=uq([...(o.related||[]),...us.slice(1)]);o.universes=[us[0]];if(o.orders)o.orders=us[0] in o.orders?{[us[0]]:o.orders[us[0]]}:{};return true};
 for(const w of Object.keys(works)){const n={...works[w]};if(cut(n)){works[w]=n;ch=true}}
 for(const it of items)if(!it.series&&cut(it))ch=true;
 return ch}
const uq=a=>{const v=new Set();return a.filter(x=>{const n=norm(x);if(v.has(n))return false;v.add(n);return true})};
/* chave interna única de uma edição (nunca aparece na tela) */
function mkEdKey(w,l){let k=w,n=2;const used=x=>meta[x]||items.some(i=>i.series===x);if(used(k))k=w+' · '+l;while(used(k))k=w+' · '+l+' '+(n++);return k}
/* conserta posições repetidas ou vazias das obras dentro de cada franquia; devolve true se mudou algo */
function fixOrders(){let ch=false;const us=new Map();
 for(const w of new Set(items.filter(i=>i.series).map(workOf))){for(const u of wU(w)){if(!us.has(u))us.set(u,[]);us.get(u).push(w)}}
 for(const [u,ws] of us){const o=ws.map(n=>(wk(n).orders||{})[u]||0);if(o.every(Boolean)&&new Set(o).size===o.length)continue;
  ws.sort(ordIn(u)).forEach((n,k)=>{if((wk(n).orders||{})[u]!==k+1){setOrd(n,u,k+1);ch=true}})}
 /* ordem das edições dentro de cada obra: números únicos (começa na ordem alfabética/numérica) */
 for(const w of new Set(allEds().map(workKey))){const es=edsOf(w),o=es.map(k=>edOf(k).ord||0);
  if(o.every(Boolean)&&new Set(o).size===o.length)continue;
  es.forEach((k,i)=>{if(edOf(k).ord!==i+1){meta[k]={...edOf(k),ord:i+1};ch=true}})}
 return ch}
/* coloca a obra na posição pedida; as outras se ajustam, nunca repete número */
function placeOrder(u,name,want){const rest=uniWorks(u).filter(x=>x!==name).sort(ordIn(u)),pos=want>0?Math.min(want,rest.length+1)-1:rest.length;
 rest.splice(pos,0,name);rest.forEach((x,k)=>setOrd(x,u,k+1))}
/* edição-fantasma: sem nenhum item, mas com total > 1 (por isso a limpeza normal a mantém) e os exemplares já existem como avulsos com o mesmo título.
   Acontece ao tirar os itens de uma edição: sobra a casca “faltam 4 de 4”, sem capa, que nem aparece na franquia para poder ser apagada */
function dropGhostEds(){let ch=false;
 for(const k of Object.keys(meta)){const m=meta[k]||{};
  if(!m.work||m.bank||items.some(i=>i.series===k))continue;
  if(!items.some(i=>!i.series&&i.owned&&(i.title===m.work||i.title===k)))continue;
  delete meta[k];ch=true;if(!Object.values(meta).some(x=>x&&x.work===m.work))delete works[m.work]}
 return ch}
/* apaga edições vazias e obras sem edição/franquia; devolve true se mudou algo */
function gcEds(){let ch=dropGhostEds();
 /* casca de edição sem nome: vazia, total até 1, sem títulos, numa obra que já tem outra edição com itens (sobra de mover itens entre edições) */
 for(const k of Object.keys(meta)){const m=meta[k]||{};if(m.work&&(m.edition||DEFED)===DEFED&&!items.some(i=>i.series===k)&&(m.total||0)<=1&&!(m.titles||[]).some(Boolean)&&Object.keys(meta).some(x=>x!==k&&meta[x]?.work===m.work&&items.some(i=>i.series===x))){delete meta[k];ch=true}}
 for(const k of Object.keys(meta)){const m=meta[k]||{};if(m.work&&!items.some(i=>i.series===k)&&!m.total&&!(m.titles||[]).some(Boolean)){delete meta[k];ch=true}}
 for(const w of Object.keys(works)){if(!works[w]||(!(works[w].universes||[]).length&&!(works[w].related||[]).length&&!works[w].sub&&!(works[w].alt||[]).length)||!Object.values(meta).some(m=>m&&m.work===w)){delete works[w];ch=true}}
 for(const u of Object.keys(franq))if(!uniCount(u)){const f=diskFq(franq[u]);delete franq[u];if(f)delFile(f);ch=true}
 return ch}
const persistAll=async()=>{await tx('items','readwrite',s=>{items.forEach(i=>s.put(i))});await tx('meta','readwrite',s=>{s.put(meta,'series');s.put(works,'works');return s.put(franq,'franq')})};
/* converte o banco antigo (coleção + "Título N") para o novo; é seguro rodar quantas vezes quiser */
function migrateModel(){let ch=dropGhostEds();
 const keys=[...new Set(items.map(i=>i.series).filter(Boolean))],info={};
 for(const k of keys){if(meta[k]?.work)continue;
  let w=k,l='';const mt=k.match(/^(.*\S)\s+(\d{1,2})$/);if(mt&&keys.includes(mt[1])){w=mt[1];l=mt[2]+'ª edição'}
  info[k]=[w,l]}
 const wOf=k=>info[k]?info[k][0]:(meta[k]?.work||k),sib={};
 keys.forEach(k=>{(sib[wOf(k)]=sib[wOf(k)]||[]).push(k)});
 for(const k in info)if(!info[k][1]){const ks=sib[info[k][0]];info[k][1]=ks.length===1?DEFED:(ks.some(x=>/^\d+ª/.test(info[x]?.[1]||meta[x]?.edition||''))?'1ª edição':'Edição regular')}
 for(const k in info){meta[k]={...meta[k],work:info[k][0],edition:info[k][1]};ch=true}
 /* a franquia sai da edição e vai para a obra */
 for(const k of keys){const m=meta[k];if(m&&(m.universe||m.order!=null)){const w=m.work;
  if(m.universe&&!works[w]?.universe)works[w]={...works[w],universe:m.universe,order:m.order||works[w]?.order||0};
  const n={...m};delete n.universe;delete n.order;meta[k]=n;ch=true}}
 /* título passa a ser só o nome da obra; o que diferenciava vai para o subtítulo */
 const gen=(t,s,w)=>{t=(t||'').trim();if(!t||/^vol\.?\s*\d*$/i.test(t))return true;const r=nkey(t.replace(/\s*(?:vol(?:ume)?\.?\s*)?\d+\s*$/i,''));if(!r)return true;
  return [nkey(s),nkey(w)].some(x=>x&&(x===r||x.startsWith(r)||r.startsWith(x)||x.includes(r)||r.includes(x)))};
 for(const it of items){if(!it.series)continue;const w=workKey(it.series);if(it.title===w)continue;
  let s=(it.subtitle||'').trim();if(/^vol\.?\s*\d+$/i.test(s))s='';
  if(!gen(it.title,it.series,w))s=(!s||nkey(s)===nkey(it.title))?it.title:it.title+' — '+s;
  it.title=w;it.subtitle=s;ch=true}
 if(normUni())ch=true;
 /* Banco de obras: na primeira vez, tudo o que não tem nenhum volume meu vai para o Banco (a lista de desejos passa a ser manual); depois, só limpa marcas velhas */
 {const own=new Set(items.filter(i=>i.series&&i.owned).map(i=>i.series));
  if(!meta._bk){for(const k of new Set(items.map(i=>i.series).filter(Boolean)))if(!own.has(k)&&meta[k]&&meta[k].work)meta[k]={...meta[k],bank:true};
   for(const i of items)if(!i.series&&!i.owned)i.bank=true;
   meta._bk={v:1,em:Date.now()};ch=true}
  for(const k of Object.keys(meta))if(meta[k]&&meta[k].bank&&own.has(k)){const n={...meta[k]};delete n.bank;meta[k]=n;ch=true}
  for(const i of items)if(!i.series&&i.bank&&i.owned){delete i.bank;ch=true}}
 return ch}
const volN=i=>i.volume??1e9;
const relLabel=a=>{const ts=[...new Set(a.map(i=>i.type))];return ts.length===1?(TYPES.find(x=>x[1]===ts[0])?.[0]||'Itens')+' relacionados':'Relacionados'};
const tyr=t=>{const k=TYPES.findIndex(x=>x[1]===t);return k<0?99:k};
const coverOf=its=>its.filter(i=>i.cover).sort((a,b)=>(+b.owned-+a.owned)||(volN(a)-volN(b)))[0]?.cover||null;
/* capa da franquia: volume 1 da coleção principal, tenha ou não; sem ele, o menor volume com capa */
const uniCover=(main,its)=>{const w=main.filter(i=>i.cover).sort((a,b)=>(+b.owned-+a.owned)||byEd(a.series,b.series));return (w.find(i=>i.volume===1)||w.slice().sort((a,b)=>volN(a)-volN(b))[0]||{}).cover||coverOf(its)};
const uniOf=i=>itU(i).join(', ');
const uniMap=()=>memo('UM',()=>{const m=new Map();for(const i of items){if(HB&&bankItem(i))continue;for(const u of itU(i))(m.get(u)||m.set(u,[]).get(u)).push(i)}return m});
const uniItems=u=>RM?(uniMap().get(u)||[]):items.filter(i=>itU(i).includes(u));
const uniWorks=u=>[...new Set(uniItems(u).filter(i=>i.series).map(workOf))];
/* uma franquia existe quando tem 2 ou mais “coisas”: edições de obras (uma obra com 2 edições já conta) ou itens avulsos */
const uniCount=u=>memo('uc:'+u,()=>uniCount0(u));
const uniCount0=u=>new Set(uniItems(u).filter(i=>i.series).map(i=>i.series)).size+uniItems(u).filter(x=>!x.series).length;
const effUni=i=>itU(i).filter(u=>uniCount(u)>1);
const fillList=(id,a)=>{const e=$(id);e.innerHTML='';[...new Set(a.filter(Boolean))].forEach(s=>{const o=document.createElement('option');o.value=s;e.append(o)})};
const fillEdList=w=>fillList('#sl',edsOf(w).map(edName));
const fillUL=()=>{fillEdList(($('#f_title').value||'').trim());fillList('#ul',allUnis());fillList('#wl',items.map(workOf))};
function card(cover,label,sub,{own=false,miss=false,bank=false,add=null},fn){
 const d=mk('div','card'+(own?' own':'')+(miss?' miss':'')+(bank?' bank':'')),t=mk('div','thumb'),i=document.createElement('img');
 i.src=cover||(miss?NOCOVER_MISS:NOCOVER);i.alt='';i.loading='lazy';i.decoding='async';i.draggable=false;t.append(i);
 const c=mk('div','cap',label);if(sub)c.append(mk('small',0,sub));if(bank)c.append(mk('small','bk','Listado'));
 if(add){const b=mk('button','addb');b.type='button';b.innerHTML=IC.heart;b.title='Adicionar à lista de desejos';b.setAttribute('aria-label','Adicionar à lista de desejos');b.onclick=e=>{e.stopPropagation();add()};t.append(b);
  /* o coração acompanha o canto de cima à direita da capa de verdade (a capa fica encostada embaixo e pode ser mais baixa que o quadro) */
  const place=()=>{if(b.parentNode!==t)return;const W=t.clientWidth,H=t.clientHeight,nw=i.naturalWidth,nh=i.naturalHeight;if(!W||!H||!nw||!nh)return;const sc=Math.min(W/nw,H/nh),cw=nw*sc,ch=nh*sc,z=Math.round(Math.max(20,Math.min(42,cw*.16))),o=Math.round(Math.max(4,z*.28));b.style.width=b.style.height=z+'px';b.style.top=(H-ch+o)+'px';b.style.right=((W-cw)/2+o)+'px'};
  t._pl=place;i.addEventListener('load',place);if(window.ResizeObserver)(window._hro||(window._hro=new ResizeObserver(es=>es.forEach(e=>e.target._pl&&e.target._pl())))).observe(t)}
 d.append(t,c);d.onclick=fn;return d}

/* ---------- proteção contra volumes duplicados ---------- */
const clash=(sr,v,id)=>sr&&v!==''&&v!=null?items.find(i=>i.id!==id&&i.series&&norm(i.series)===norm(sr)&&i.volume===+v):null;
function formClash(){const k=curEd(),v=$('#f_vol').value;if(!k||v==='')return null;return clash(k,v,editing?.id)}
function dupList(){const m=new Map();items.forEach(i=>{if(i.series&&i.volume!=null){const k=norm(i.series)+'|'+i.volume;if(!m.has(k))m.set(k,[]);m.get(k).push(i)}});return [...m.values()].filter(a=>a.length>1)}
function checkDupes(){const d=dupList();if(!d.length)return;
 ui.alert('Encontrei '+d.length+' volume(s) duplicado(s):\n'+d.slice(0,6).map(a=>'• '+edFull(a[0].series)+' vol. '+a[0].volume).join('\n')+(d.length>6?'\n…':'')+'\n\nAbra a obra: eles aparecem marcados como “Duplicado”. Se for outra edição, mude o campo Edição do item; se for engano, exclua.','Atenção')}
function seriesTotal(k){const its=items.filter(i=>i.series===k);return Math.max(edOf(k).total||0,...its.map(i=>i.volume||0))}

/* menu flutuante (⋯) no mesmo estilo da interface */
let popAnchor=null;
function closePop(){document.getElementById('pop')?.remove();popAnchor=null}
function popMenu(anchor,list){
 if(popAnchor===anchor){closePop();return}
 closePop();popAnchor=anchor;const p=document.createElement('div');p.className='pop';p.id='pop';
 list.forEach(it=>{if(it==='-'){p.append(document.createElement('hr'));return}const b=document.createElement('button');b.textContent=it[0];if(it[2])b.className='danger';b.onclick=()=>{closePop();it[1]()};p.append(b)});
 document.body.append(p);const r=anchor.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
 p.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px';p.style.top=(r.bottom+6+h>innerHeight?Math.max(8,r.top-h-6):r.bottom+6)+'px'}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#pop,.mn'))closePop()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
addEventListener('scroll',closePop,{passive:true,capture:true});

function seriesSection(parent,k,grip,newEd){
 const its=items.filter(i=>i.series===k),tot=seriesTotal(k),own=its.filter(i=>i.owned).length,dupN=new Set(its.filter((i,x)=>i.volume!=null&&its.findIndex(y=>y.volume===i.volume)!==x).map(i=>i.volume)).size;
 const sec=mk('section','sec'),eh=mk('div','eh'),t=mk('div','t'),bk=bankEd(k),R={kind:'ed',k,title:edLabel(k)},
  bkItems=bk?[['Adicionar à lista de desejos',()=>toWish(R)],'-']:(own===0?[['Mover para a '+BANCO,()=>toBank(R)],'-']:[]);
 t.append(mk('b',0,edName(k)),mk('small',0,(bk?'Listado · ':'')+acq(own,tot)+(dupN?' · '+dupN+' volume(s) duplicado(s)':'')));
 const mn=mk('button','mn');mn.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';mn.title='Opções da edição';mn.setAttribute('aria-label','Opções da edição');
 mn.onclick=()=>popMenu(mn,[['Editar edição',()=>openColl(k)],'-',...bkItems,['Marcar todos como “tenho”',()=>setAllOwned(k,true)],['Desmarcar todos',()=>setAllOwned(k,false)],'-',['Excluir edição',()=>delSeries(k),1]]);
 if(grip)eh.append(gripEl());eh.append(t);if(newEd){const ne=ib(IC.plus,'Nova edição','newed');ne.title='Cadastrar outra edição de “'+newEd+'”';ne.onclick=()=>openColl(null,newEd);eh.append(ne)}if(bk||own===0){const ab=ib(bk?IC.heart:IC.heartOn,bk?'Lista de desejos':'Na lista de desejos',bk?'addw':'addw on');ab.title=bk?'Adicionar à lista de desejos':'Está na lista de desejos — toque para tirar (volta para a '+BANCO+')';ab.onclick=()=>bk?toWish(R):toBank(R);eh.append(ab)}eh.append(mn);sec.dataset.k=k;
 const g=mk('div','grid');
 for(let v=1;v<=tot;v++){
  const all=its.filter(i=>i.volume===v);
  if(all.length)all.forEach(it=>g.append(card(it.cover,(all.length>1?'Duplicado · ':'')+(seriesTotal(k)===1?it.subtitle||'':'Vol. '+v),uq([all.length>1?'DUPLICADO':'',seriesTotal(k)===1?'':it.subtitle||'',it.notes].filter(Boolean)).join(' · '),{own:it.owned,miss:!it.owned},()=>openView(it))));
  else g.append(card(null,seriesTotal(k)===1?edOf(k).titles?.[0]||'':'Vol. '+v,seriesTotal(k)===1?'':edOf(k).titles?.[v-1]||'',{miss:true},()=>openForm(null,seriesPreset(k,v))));
 }
 its.filter(i=>!i.volume).forEach(it=>g.append(card(it.cover,it.subtitle||it.title,'',{own:it.owned,miss:!it.owned},()=>openView(it))));
 sec.append(eh,g);parent.append(sec)}

/* ---------- obra dentro da franquia: cabeçalho com alça para arrastar ---------- */
const gripEl=()=>{const g=mk('span','grip');g.title='Arraste para mudar a ordem';g.innerHTML='<svg width="14" height="20" viewBox="0 0 14 20" fill="currentColor" aria-hidden="true"><circle cx="3.5" cy="4" r="1.7"/><circle cx="10.5" cy="4" r="1.7"/><circle cx="3.5" cy="10" r="1.7"/><circle cx="10.5" cy="10" r="1.7"/><circle cx="3.5" cy="16" r="1.7"/><circle cx="10.5" cy="16" r="1.7"/></svg>';return g};
/* seção “Relacionados”: o que esta obra/franquia aponta e o que aponta para ela (nunca faz parte da franquia) */
function relSec(g,kind,name){const out=[],seen=new Set(),add=(k,el)=>{if(!seen.has(k)){seen.add(k);out.push(el)}};
 const wC=w=>{const its=workItems(w),st=workStat(w);add('w:'+w,card(coverOf(its),w,its[0]?.type||'',{miss:!st.own},()=>{openUni=null;openEd=null;openWork=w;render();irY(0)}))};
 const uC=u=>add('u:'+u,card(franq[u]?.cover||fqDefault(u),u,'Franquia',{miss:!uniItems(u).some(i=>i.owned)},()=>{openWork=null;openEd=null;openUni=u;render();irY(0)}));
 if(kind==='w')wR(name).forEach(n=>{const u=allUnis().find(x=>norm(x)===norm(n));if(u&&uniCount(u)>1)uC(u);else if(workKnown(n))wC(n)});
 Object.keys(works).filter(w=>w!==name&&workKnown(w)&&wR(w).some(x=>norm(x)===norm(name))).forEach(wC);
 items.filter(i=>!i.series&&(i.related||[]).some(x=>norm(x)===norm(name))).forEach(i=>add('i:'+i.id,card(i.cover,i.title,i.type,{miss:!i.owned},()=>openView(i))));
 if(!out.length)return;const sec=mk('section','sec'),sh=mk('div','sh'),gr=mk('div','grid');sh.append(mk('h2',0,'Relacionados'));out.forEach(e=>gr.append(e));sec.append(sh,gr);g.append(sec)}
function workGroup(parent,w,grip){
 const wg=mk('div','wg'),st=workStat(w),wh=mk('div','wh');wg.dataset.w=w;
 if(grip)wh.append(gripEl());
 wh.append(mk('h2',0,workName(w,edsOf(w).length===1?edsOf(w)[0]:null)));
 if(st.eds.length>1)wh.append(mk('small',0,st.eds.length+' edições · '+acq(st.own,st.tot)));   /* com uma edição só, o cartão dela já mostra a contagem */
 wg.append(wh);workSections(wg,w);parent.append(wg);
 /* computador, obra com uma edição só: a alça e o nome entram no cartão da edição */
 const secs=wg.querySelectorAll(':scope>.sec'),eh=secs.length===1&&wg.querySelector('.eh'),tx=eh&&eh.querySelector('.t');
 if(tx&&matchMedia('(min-width:900px)').matches){tx.prepend(wh.querySelector('h2'));const gr=wh.querySelector('.grip');if(gr)eh.prepend(gr);eh.classList.add('comobra');wh.remove()}}
/* arrastar (obras numa franquia, edições numa obra): o cartão acompanha o mouse/dedo e os outros deslizam para abrir espaço;
   ao soltar, os números (1, 2, 3…) se ajustam sozinhos, sem repetir */
function wireReorder(box,o){
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
 box.querySelectorAll(o.grip).forEach(gr=>gr.addEventListener('pointerdown',ev=>{
  if(ev.button!==undefined&&ev.button!==0)return;ev.preventDefault();
  const el=gr.closest(o.sel),all=()=>[...box.querySelectorAll(':scope>'+o.sel)];let y=ev.clientY,dy=0,lastSwap=0;
  document.body.classList.add('grabbing');box.classList.add(o.cls);el.classList.add('dragging');
  /* a alça fica debaixo do mouse: guarda onde, dentro do cartão já encolhido, ela está */
  const r0=el.getBoundingClientRect(),gy=Math.min(Math.max(y-r0.top,14),Math.max(14,r0.height-14));
  el.style.willChange='transform';el.style.transition=calm?'none':'transform .16s ease';setTimeout(()=>{el.style.transition='none'},180);
  const follow=()=>{const top=el.getBoundingClientRect().top-dy;dy=y-gy-top;el.style.transform='translateY('+dy+'px)'};
  const iv=setInterval(()=>{if(y<80)rolo().scrollBy(0,-16);else if(y>innerHeight-80)rolo().scrollBy(0,16);follow()},16);
  const move=e=>{y=e.clientY;const now=Date.now();
   if(now-lastSwap>70){
    const others=all().filter(x=>x!==el),rc=el.getBoundingClientRect(),cy=rc.top+rc.height/2;let before=null;
    for(const t of others){const r=t.getBoundingClientRect();if(cy<r.top+r.height/2){before=t;break}}
    const first=new Map(others.map(t=>[t,t.getBoundingClientRect().top]));let moved=false;
    if(before){if(el.nextElementSibling!==before){box.insertBefore(el,before);moved=true}}
    else{const last=others[others.length-1];if(last&&el.previousElementSibling!==last){last.after(el);moved=true}}
    if(moved){lastSwap=now;
     if(!calm)others.forEach(t=>{t.style.transition='none';t.style.transform='';const d=first.get(t)-t.getBoundingClientRect().top;
      if(d){t.style.transform='translateY('+d+'px)';t.getBoundingClientRect();t.style.willChange='transform';t.style.transition='transform .22s cubic-bezier(.2,.8,.3,1)';t.style.transform=''}})}
   }
   follow()};
  const up=async()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);clearInterval(iv);
   /* solta: o cartão desliza até o lugar final */
   el.style.transition=calm?'none':'transform .18s ease';el.style.transform='translateY(0)';await wait(calm?0:190);
   document.body.classList.remove('grabbing');box.classList.remove(o.cls);
   [el,...all()].forEach(t=>{t.style.transform='';t.style.transition='';t.style.willChange=''});el.classList.remove('dragging');
   const moved=el.dataset[o.key];await o.save(all().map(x=>x.dataset[o.key]));await saveMeta();render();
   const t=[...document.querySelectorAll(o.sel)].find(x=>x.dataset[o.key]===moved);if(t)t.scrollIntoView({block:'center'})};
  document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}))}
const reordWorks=box=>wireReorder(box,{sel:'.wg',grip:':scope>.wg>.wh>.grip,:scope>.wg>.sec>.eh.comobra>.grip',cls:'reord',key:'w',save:async ws=>{const u=openUni;ws.forEach((w,i)=>setOrd(w,u,i+1))}});
const reordEds=box=>wireReorder(box,{sel:'.sec',grip:':scope>.sec>.eh>.grip',cls:'reord-ed',key:'k',save:async ks=>{ks.forEach((k,i)=>{meta[k]={...edOf(k),ord:i+1}})}});

/* ---------- desfazer exclusões: a exclusão vale na hora, mas os arquivos de capa só são apagados depois de 10 s ---------- */
const cloneJ=o=>o==null?o:JSON.parse(JSON.stringify(o));
let undoP=null;
function offerUndo(msg,undo,commit){flushUndo();undoP={undo,commit,timer:setTimeout(flushUndo,5000)};toast(msg,5000,{label:'Desfazer',fn:runUndo})}
function flushUndo(){const p=undoP;if(!p)return;undoP=null;clearTimeout(p.timer);if(p.commit)try{p.commit()}catch(e){warn('concluir exclusão',e)}}
async function runUndo(){const p=undoP;if(!p)return;undoP=null;clearTimeout(p.timer);try{await p.undo()}catch(e){ui.alert('Não consegui desfazer: '+e.message)}}
addEventListener('pagehide',flushUndo);
const delCoverSafe=it=>[...new Set([diskFile(it),fname(it)])].filter(f=>f&&f.startsWith('capas/')&&!items.some(o=>o.id!==it.id&&(o.file===f||fname(o)===f||diskFile(o)===f))).forEach(delFile);
/* rm guarda o que foi excluído (itens + o total/obra da edição) para poder voltar */
function mkRm(k){const w=k?workKey(k):null;return{items:[],k,mv:k?cloneJ(meta[k]):null,w,wv:w?cloneJ(works[w]):null}}
function finishRm(rm,msg){if(!rm.items.length&&!rm.k)return;offerUndo(msg,()=>restoreRm(rm),()=>rm.items.forEach(delCoverSafe))}
async function restoreRm(t){
 for(const it of t.items){dropTomb(it.id);await tx('items','readwrite',s=>s.put(it));if(!items.some(i=>i.id===it.id))items.push(it)}
 if(t.k&&t.mv)meta[t.k]=meta[t.k]?{...meta[t.k],...(t.mv.total!=null?{total:t.mv.total}:{})}:t.mv;
 if(t.w&&t.wv&&!works[t.w])works[t.w]=t.wv;
 await saveMeta();render();toast('Restaurado.')}
async function removeItem(it,rm){await tx('items','readwrite',s=>s.delete(it.id));items=items.filter(i=>i.id!==it.id);addTomb(it.id);if(rm)rm.items.push(it);else delCover(it);
 syncJson().then(dirLabel).catch(e=>{if(dir||srv)ui.alert('Não salvou na pasta: '+e.message)})}

/* números da obra: volumes diferentes que tenho (em qualquer edição) e maior total entre as edições */
function workStat(w){const its=workItems(w),eds=edsOf(w),v=new Set(),ids=new Set();
 its.filter(i=>i.owned).forEach(i=>{if(i.volume!=null)v.add(i.volume);else ids.add(i.id)});
 return{own:v.size+ids.size,tot:Math.max(0,...eds.map(seriesTotal)),eds}}
function workSections(parent,w){const eds=edsOf(w).filter(k=>items.some(i=>i.series===k)||edOf(k).total);eds.forEach((k,n)=>seriesSection(parent,k,eds.length>1,n===0?w:null));if(!eds.length){const ne=ib(IC.plus,'Nova edição','newed');ne.onclick=()=>openColl(null,w);parent.append(ne)}if(eds.length>1)reordEds(parent)}
let openEd=null;

let fold=new Set();try{fold=new Set(JSON.parse(ls.get('estante.fold')||'[]'))}catch(e){warn('grupos recolhidos',e)}
let lastVK='';
function render(){antesY=posY();RM=new Map();try{_render()}finally{RM=null;HB=false}
 {const vk=viewKey()+'|'+vmode,mn=document.querySelector('main');if(vk!==lastVK){lastVK=vk;const g=$('#grid');[...g.children].slice(0,24).forEach((e,i)=>e.style.setProperty('--i',i));mn.classList.remove('enter');void mn.offsetWidth;mn.classList.add('enter')}}const i=$('#info'),ac=$('#acts');ac.innerHTML='';if((openWork||openUni)&&!stats)ac.append(...[...i.children].filter((e,k)=>k&&e.tagName!=='B'));i.classList.toggle('stk',!!i.querySelector('button'));document.documentElement.style.setProperty('--th',($('.top')?.offsetHeight||0)+'px');saveView()}
addEventListener('resize',()=>document.documentElement.style.setProperty('--th',($('.top')?.offsetHeight||0)+'px'));
/* ---------- Estatísticas: abre ao tocar no cartão do resumo; os gráficos acompanham as mudanças em tempo real ---------- */
let mkN=0,sttShown=false,sttRoot=null,sttData=null,sttTab=ls.get('estante.stt')||'geral';if(!['geral','tipos','colecoes','desejos'].includes(sttTab))sttTab='geral';
const nfmt=n=>Math.round(n).toLocaleString('pt-BR'),SC=2*Math.PI*40; /* circunferência do anel (raio 40) */
function statsData(){return withHB(()=>{
 const lib=items.filter(i=>!bankItem(i)),own=lib.filter(i=>i.owned).length,tot=lib.length;
 const T=TYPES.slice(1).map(([l,t])=>{const a=lib.filter(i=>i.type===t);return{l,t,tot:a.length,own:a.filter(i=>i.owned).length}});
 const ed=new Map();lib.forEach(i=>{if(!i.series)return;const e=ed.get(i.series)||{own:0,n:0};e.n++;if(i.owned)e.own++;ed.set(i.series,e)});
 let comp=0,part=0,none=0; /* coleção = edição com 2 volumes ou mais; livro solo não conta */
 ed.forEach((e,k)=>{const t=Math.max(seriesTotal(k),e.n);if(t<2)return;if(e.own>=t)comp++;else if(e.own>0)part++;else none++});
 const md=missData(),W=TYPES.slice(1).map(([l,t])=>({l,t,n:md.filter(r=>r.ty===t).reduce((a,r)=>a+wishCount(r),0)}));
 return{own,tot,T,comp,part,none,W,wish:wishN(),titles:md.length}})}
function buildStats(){
 const root=mk('div','stt'),seg=(n,p)=>Array.from({length:n},(_,i)=>'<circle class="sgm" cx="50" cy="50" r="40" style="stroke:var(--'+p+(i+1)+')"/>').join(''),
  svg=(n,p='k')=>{const id='mk'+(mkN++);return '<svg class="dnu" viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><circle class="mk" cx="50" cy="50" r="40"/></mask></defs><circle class="tr" cx="50" cy="50" r="40"/><g mask="url(#'+id+')">'+seg(n,p)+'</g></svg>'},
  leg=(k,names,p='k')=>'<ul class="leg" data-leg="'+k+'">'+names.map((n,i)=>'<li><i class="sq" style="background:var(--'+p+(i+1)+')"></i><span>'+n+'</span><b data-n>0</b><small data-p>0%</small></li>').join('')+'</ul>',
  tn=TYPES.slice(1).map(x=>x[0]);
 root.innerHTML='<div class="stt-tabs" role="tablist">'+[['geral','Visão geral',ic('<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>')],['tipos','Tipos',ic('<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>')],['colecoes','Coleções',ic('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>')],['desejos','Lista de desejos',IC.heart]].map(([k,n,i])=>'<button type="button" data-tab="'+k+'"><span class="cl">'+i+n+'</span></button>').join('')+'</div>'
 +'<div class="stt-grid">'
 +'<section class="sc" data-k="geral" data-t="geral"><h3>Visão geral</h3><div class="geral"><div class="ringw">'+svg(1,'ks').replace('class="sgm"','class="sgm" data-ring')+'<div class="cc"><b><span data-n="pct">0</span>%</b><small>possuído</small></div></div>'
 +'<div class="kpis"><div><b data-n="own">0</b><span>possuídos</span></div><div><b data-n="falta">0</b><span>faltam</span></div><div><b data-n="tot">0</b><span>itens na estante</span></div><div><b data-n="wish">0</b><span>na lista de desejos</span></div><div><b data-n="comp">0</b><span>coleções completas</span></div><div><b data-n="cols">0</b><span>coleções ao todo</span></div></div></div></section>'
 +'<section class="sc" data-k="tipos" data-t="tipos"><h3>Composição</h3><div class="dnw"><div class="dnc">'+svg(7)+'<div class="cc"><b data-n="own2">0</b><small>itens</small></div></div>'+leg('tipos',tn)+'</div></section>'
 +'<section class="sc" data-k="comp" data-t="tipos"><h3>Possuídos</h3><div class="bars" data-bars="comp">'+tn.map((n,i)=>'<div class="bar"><span>'+n+'</span><div class="tk"><i style="--c:var(--k'+(i+1)+')"></i></div><span class="vl">0</span></div>').join('')+'</div></section>'
 +'<section class="sc" data-k="colec" data-t="colecoes"><h3>Coleções</h3><div class="dnw"><div class="dnc">'+svg(3,'ks')+'<div class="cc"><b data-n="cols2">0</b><small>coleções</small></div></div>'+leg('colec',['Completas','Em andamento','Só desejadas'],'ks')+'</div></section>'
  +'<section class="sc" data-k="desej" data-t="desejos"><h3>Lista de desejos</h3><div class="bars" data-bars="wish">'+tn.map((n,i)=>'<div class="bar"><span>'+n+'</span><div class="tk"><i style="--c:var(--k'+(i+1)+')"></i></div><span class="vl">0</span></div>').join('')+'</div></section>'
 +'</div>';
 root.querySelectorAll('.stt-tabs button').forEach(b=>b.onclick=()=>{sttTab=b.dataset.tab;ls.set('estante.stt',sttTab);sttTabs();zeroStats();requestAnimationFrame(()=>requestAnimationFrame(()=>updateStats(sttData)))});
 return root}
function centerTab(box,instant){const b=box&&box.querySelector('.on');if(!b||!box.offsetParent||box.scrollWidth<=box.clientWidth)return;
 const x=box.scrollLeft+(b.getBoundingClientRect().left-box.getBoundingClientRect().left)-(box.clientWidth-b.offsetWidth)/2;box.scrollTo({left:Math.max(0,x),behavior:instant?'auto':'smooth'})}
function sttTabs(){if(!sttRoot)return;sttRoot.querySelectorAll('.stt-tabs button').forEach(b=>{const on=b.dataset.tab===sttTab;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});sttRoot.querySelectorAll('.sc').forEach(c=>c.classList.toggle('show',c.dataset.t===sttTab));requestAnimationFrame(()=>centerTab(sttRoot.querySelector('.stt-tabs')))}
function sttNum(el,to){const from=+el.dataset.v||0;el.dataset.v=to;cancelAnimationFrame(el._r);
 if(from===to||matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=nfmt(to);return}
 const t0=performance.now(),step=t=>{const k=Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);el.textContent=nfmt(from+(to-from)*e);if(k<1)el._r=requestAnimationFrame(step)};el._r=requestAnimationFrame(step)}
function sttSegs(svg,vals){const sum=vals.reduce((a,b)=>a+b,0)||1;let acc=0;svg.querySelectorAll('.sgm').forEach((c,i)=>{const v=vals[i]||0,len=v/sum*SC,gap=len>3?1.5:0;c.style.strokeDasharray=Math.max(0,len-gap)+' '+SC;c.style.strokeDashoffset=-acc;acc+=len})}
function zeroStats(){if(!sttRoot)return;sttRoot.classList.add('nt');sttRoot.dataset.fresh='1';sttRoot.querySelectorAll('.dnu').forEach(s=>s.classList.add('nt'));sttRoot.querySelectorAll('.mk').forEach(m=>m.style.strokeDasharray='0 260');sttRoot.querySelectorAll('.sgm').forEach(c=>{c.style.strokeDasharray='0 '+SC;c.style.strokeDashoffset=0});sttRoot.querySelectorAll('.tk i').forEach(i=>i.style.width='0%');
 sttRoot.querySelectorAll('[data-n]').forEach(e=>{e.dataset.v=0;e.textContent=e.hasAttribute('data-p')?'0%':'0'});sttRoot.querySelectorAll('[data-p]').forEach(e=>e.textContent='0%');void sttRoot.offsetWidth;sttRoot.classList.remove('nt')}
function updateStats(d){if(!sttRoot||!d)return;const R=sttRoot,first=R.dataset.fresh==='1',q=s=>R.querySelector(s),pc=d.tot?Math.round(100*d.own/d.tot):0,num=(k,v)=>{const e=q('[data-n="'+k+'"]');if(e)sttNum(e,v)};
 /* anel: só o trecho possuído; o resto é a trilha */
 q('[data-ring]').style.strokeDasharray=(pc/100*SC)+' '+SC;q('[data-ring]').style.strokeDashoffset=0;
 num('pct',pc);num('own',d.own);num('falta',d.tot-d.own);{const f=q('[data-n="falta"]'),o=q('[data-n="own"]');if(f?.nextElementSibling)f.nextElementSibling.textContent=d.tot-d.own===1?'falta':'faltam';if(o?.nextElementSibling)o.nextElementSibling.textContent=d.own===1?'possuído':'possuídos'}num('tot',d.tot);num('wish',d.wish);num('comp',d.comp);const cols=d.comp+d.part+d.none;num('cols',cols);num('own2',d.own);num('cols2',cols);
 const legs=(k,vals)=>{const L=R.querySelector('[data-leg="'+k+'"]'),sum=vals.reduce((a,b)=>a+b,0);L.querySelectorAll('li').forEach((li,i)=>{sttNum(li.querySelector('[data-n]'),vals[i]);li.querySelector('[data-p]').textContent=sum?Math.round(100*vals[i]/sum)+'%':'0%'})};
 const tv=d.T.map(x=>x.own);sttSegs(R.querySelectorAll('.dnu')[1],tv);legs('tipos',tv);
 const cv=[d.comp,d.part,d.none];sttSegs(R.querySelectorAll('.dnu')[2],cv);legs('colec',cv);
 R.querySelectorAll('[data-bars=comp] .bar').forEach((b,i)=>{const t=d.T[i],p=t.tot?Math.round(100*t.own/t.tot):0;b.querySelector('i').style.width=p+'%';b.querySelector('.vl').textContent=t.own+' de '+t.tot});
 const mx=Math.max(1,...d.W.map(x=>x.n));R.querySelectorAll('[data-bars=wish] .bar').forEach((b,i)=>{b.querySelector('i').style.width=(100*d.W[i].n/mx)+'%';b.querySelector('.vl').textContent=nfmt(d.W[i].n)}); if(first){void R.offsetWidth;R.querySelectorAll('.dnu').forEach(s=>s.classList.remove('nt'));R.querySelectorAll('.mk').forEach(m=>m.style.strokeDasharray='262 262');delete R.dataset.fresh}}
const closeStats=()=>{if(canBack()){history.back();return}stats=false;render();irY(0)};
function renderStats(g,info){g.className='';info.textContent='';const bk=mk('button',0,'← Voltar');bk.onclick=closeStats;info.append(bk);
 if(!sttShown||!sttRoot){sttRoot=buildStats();sttShown=true;g.append(sttRoot);sttTabs();sttData=statsData();zeroStats();requestAnimationFrame(()=>requestAnimationFrame(()=>updateStats(sttData)));return}
 g.append(sttRoot);sttTabs();sttData=statsData();void sttRoot.offsetWidth;requestAnimationFrame(()=>updateStats(sttData))}
const openStats=()=>{stats=true;srch=false;wish=false;bank=false;openWork=null;openUni=null;q='';$('#q').value='';drawer(false);render();irY(0)};
/* página de busca (aba Buscar, no celular): sem nada na tela até começar a digitar */
function renderSearchHome(g,info){g.className='';info.textContent='';const e=mk('div','sempty');
 e.innerHTML='<svg viewBox="0 0 24 24" width="55" height="55" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><b>Busque na sua estante</b><span>Digite um título, edição, autor, editora ou ISBN. Os resultados aparecem enquanto você digita.</span>';g.append(e)}
/* menu lateral: resumo da estante, navegação com contagens e coleções quase completas */
const schedExtras=()=>{clearTimeout(schedExtras._t);schedExtras._t=setTimeout(()=>{RM=new Map();try{drawerExtras()}finally{RM=null}},80)};
function drawerExtras(){
 const sc=$('#sumc'),dn=$('#dnav');if(!sc)return;
 const nf=n=>n.toLocaleString('pt-BR'),own=items.filter(i=>i.owned).length,tot=items.filter(i=>!bankItem(i)).length,pc=tot?Math.round(100*own/tot):0,md=missData();
 sc.innerHTML='<div class="sn"><b>'+nf(own)+'</b><span>de '+nf(tot)+' itens na estante</span></div><div class="pb"><i style="width:'+pc+'%"></i></div><div class="sl"><span>'+pc+'% possuído</span></div>'
  +'<div class="swl">'+IC.heart+'<span><b>'+nf(wishN())+'</b> na lista de desejos</span></div><div class="more">Ver estatísticas <i>›</i></div>';sc.onclick=openStats;sc.tabIndex=0;sc.setAttribute('role','button');sc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openStats()}};
 dn.innerHTML='';[...$('#chips').children].forEach(b=>{if(b.hidden)return;const r=mk('button','dn'+(b.classList.contains('on')?' on':'')),cl=b.querySelector('span:first-child');
  r.innerHTML='<span class="cl">'+(cl?cl.innerHTML:'')+'</span><span class="n">'+(b.querySelector('.n')?.textContent||'')+'</span>';r.onclick=()=>{drawer(false);b.click()};dn.append(r)});}
function _render(){
 HB=!q&&!bank;if(!stats)sttShown=false;
 const sp=srch&&matchMedia('(max-width:899px)').matches;
 const ownW=new Set(items.filter(i=>i.series&&i.owned).map(workOf)),shown=i=>{const h=i.series?ownW.has(workOf(i)):!!i.owned;
  /* Biblioteca: tudo (o “Exibir” filtra). Estante (“Todos” e as abas): só o que tenho e o que é da mesma coleção */
  if(bank)return ownF==='todos'||(ownF==='tenho'?h:!h);return h&&!bankItem(i)};
 if(HB&&openWork&&!workKnown(openWork))HB=false;if(openWork&&!workKnown(openWork))openWork=null;
 if(openEd&&(!openWork||!edsOf(openWork).includes(openEd)))openEd=null;
 if(openUni&&uniCount(openUni)<2)openUni=null;
 const g=$('#grid'),info=$('#info'),page=openWork||openUni;g.innerHTML='';info.innerHTML='';
 g.className=page?'':(vmode==='lista'?'mlist':'grid');$('#vbar').hidden=!!(page||(wish&&!q)||stats||sp);$('#ownf').closest('label').hidden=!bank;$('#btype').closest('label').hidden=!bank;$('#ptitle').hidden=sp;$('#qx').hidden=!q;$('#add').style.display=(page||stats)?'none':'';$('#chipsM').style.display=(stats||(sp&&!q))?'none':'';
 if(openUni)marcar('u:'+openUni);if(openWork){marcar('w:'+openWork);if(openEd)marcar('e:'+openEd)}
  /* com texto na busca, as abas passam a mostrar quantos resultados há em cada uma (edições e avulsos, como na lista) */
  const tq=norm(q),hits=tq?items.filter(i=>achaTudo([i.title,i.subtitle,i.series?edName(i.series):'',uniOf(i),i.isbn,i.author,i.publisher,i.notes,...(i.series?[wk(workOf(i)).sub||'',...wAlt(workOf(i))]:[])].join(' '),tq)):[];
  const nHits=a=>a.filter(i=>!i.series).length+new Set(a.filter(i=>i.series).map(i=>i.series)).size+a.filter(i=>i.series&&achaAlguma([i.subtitle,i.isbn].join(' '),tq)&&!achaTudo([workOf(i),edName(i.series),uniOf(i)].join(' '),tq)).length;
  [...$('#chips').children].forEach(c=>{if(!TYPES.some(x=>x[0]===c.dataset.l))return;const t=TYPES.find(x=>x[0]===c.dataset.l)?.[1],n=c.querySelector('.n');if(n)n.textContent=tq?nHits(hits.filter(i=>t==='Todos'||i.type===t)):items.filter(i=>(i.series?ownW.has(workOf(i)):!!i.owned)&&!bankItem(i)&&(t==='Todos'||i.type===t)).length;c.classList.toggle('on',!wish&&!bank&&!stats&&t===filter)});
 {const mc=$('#chips .mchip');if(mc){mc.classList.toggle('on',wish);mc.querySelector('.n').textContent=tq?nHits(hits.filter(i=>!i.owned&&!bankItem(i))):wishN()}}
 {const bc=$('#chips .bchip');if(bc){bc.classList.toggle('on',bank);bc.querySelector('.n').textContent=tq?nHits(hits):items.length}}
 schedExtras();tabState();{const a=$('#chipsM .chips button.on'),k=a&&a.dataset.l;if(k!==centerTab._k){const first=centerTab._k===undefined;centerTab._k=k;requestAnimationFrame(()=>centerTab($('#chipsM .chips'),first))}}
 $('#qt').value=(TYPES.find(x=>x[1]===(bank?btype:filter))||TYPES[0])[0];qPh();updExpLabel();
 $('#ptitle').textContent=openWork?openWork+(openEd&&edName(openEd)!==DEFED?' · '+edName(openEd):''):(openUni?'Franquia: '+openUni:(wish&&q?'Toda a estante':wish?'Lista de desejos':bank?BANCO:stats?'Estatísticas':filter==='Todos'?'Toda a estante':(TYPES.find(x=>x[1]===filter)?.[0]||filter)));
 if(page){
  const back=mk('button',0,'← Voltar');back.onclick=goBack;info.append(back);
  /* computador, página da obra: o Voltar vai para a mesma barra da edição (depois que a tela é montada) */
  queueMicrotask(()=>{const eh=$('#grid .eh');if(openWork&&eh&&info.children.length===1&&innerWidth>=900){back.className='voltaeh';eh.prepend(back)}});
  if(openWork){const w=openWork;
   if(wk(w).sub)$('#ptitle').append(mk('small','psub',wk(w).sub));
   if(wAlt(w).length)info.append(mk('small',0,'Também conhecida como: '+wAlt(w).join(' · ')));
   wU(w).filter(u=>uniCount(u)>1).forEach(u=>{const fb=ib(IC.globe,'Franquia: '+u);fb.onclick=()=>{openWork=null;openEd=null;openUni=u;render();irY(0)};info.append(fb)})
   workSections(g,w)}
  else{
   const u=openUni,ren=mk('button','penc');ren.innerHTML=IC.pencil;ren.title='Editar franquia';ren.setAttribute('aria-label','Editar franquia');ren.onclick=()=>openFe(u);{const tt=mk('b','ftit','Franquia: '+u);tt.append(ren);info.append(tt)}
   const ty=filter!=='Todos'?filter:null,ws=uniWorks(u).sort(ordIn(u)),solo=uniItems(u).filter(i=>!i.series).sort((a,b)=>a.title.localeCompare(b.title,'pt'));
   const hasT=w=>workItems(w).some(i=>i.type===ty),wT=ty?ws.filter(hasT):ws,wO=ty?ws.filter(w=>!hasT(w)):[],soloT=ty?solo.filter(i=>i.type===ty):solo,soloO=ty?solo.filter(i=>i.type!==ty):[];
   const soloSec=a=>{if(!a.length)return;const s=mk('section','sec'),sh=mk('div','sh'),gr=mk('div','grid');sh.append(mk('h2',0,relLabel(a)));
    a.forEach(i=>gr.append(card(i.cover,i.title,[i.subtitle||i.type,i.notes].filter(Boolean).join(' · '),{own:i.owned,miss:!i.owned},()=>openView(i))));s.append(sh,gr);g.append(s)};
   if(ty){soloSec(soloT);wT.forEach(w=>workGroup(g,w,false));wO.forEach(w=>workGroup(g,w,false));soloSec(soloO);if(ws.length>1)info.append(mk('small',0,'Para reordenar as obras, volte para “Toda a estante”.'))}
   else{ws.forEach(w=>workGroup(g,w,ws.length>1));soloSec(solo);if(ws.length>1)reordWorks(g)}
  }
  relSec(g,openWork?'w':'u',openWork||openUni);
  return}
 if(sp&&!q){renderSearchHome(g,info);return}
 if(stats){renderStats(g,info);return}
 if(wish&&!q){renderWish(g,info);return}   /* com texto na busca, vale a busca geral, mesmo vindo dos desejos */
 
 const t=norm(q),F=bank?btype:wish?'Todos':filter,isF=i=>F==='Todos'||i.type===F;
 const list=items.filter(i=>isF(i)&&(t&&!bank||shown(i))&&(!t||achaTudo([i.title,i.subtitle,i.series?edName(i.series):'',uniOf(i),i.isbn,i.author,i.publisher,i.notes,...(i.series?[wk(workOf(i)).sub||'',...wAlt(workOf(i))]:[])].join(' '),t)));
 const U=new Map(list.map(i=>[i,effUni(i)])),cards=[];
 const itemCard=(i,sub,lab)=>({ref:'i:'+i.id,k:lab||i.title,rk:2,el:card(i.cover,lab||(i.subtitle&&!norm(i.title).includes(norm(i.subtitle))?i.title+': '+i.subtitle:i.title),sub,{miss:!i.owned,bank:bankItem(i),add:bankItem(i)?()=>toWish({kind:'solo',it:i,title:i.title}):null},()=>openView(i)),ty:tyr(i.type),mod:modOf([i]),noc:i.cover?0:1,pct:i.owned?1:0});
 list.filter(i=>!i.series&&(t||!U.get(i).length)).forEach(i=>cards.push(itemCard(i,i.type)));
 /* na busca, um livro que casa pelo próprio subtítulo/ISBN aparece junto com a obra dele */
 if(t)list.filter(i=>i.series&&achaAlguma([i.subtitle,i.isbn].join(' '),t)&&!achaTudo([workOf(i),edName(i.series),uniOf(i)].join(' '),t))
  .forEach(i=>cards.push(itemCard(i,[edFull(i.series),i.volume!=null&&seriesTotal(i.series)!==1?'Vol. '+i.volume:'',i.type].filter(Boolean).join(' · '),i.title+(i.subtitle?' — '+i.subtitle:''))));
 /* na busca, cada edição aparece como um resultado próprio (com o nome da edição); fora da busca, as edições ficam juntas na obra */
 if(t)[...new Set(list.filter(i=>i.series).map(i=>i.series))].forEach(k=>{
  const its=items.filter(i=>i.series===k),w=workKey(k),own=its.filter(i=>i.owned).length,tot=seriesTotal(k),cv=coverOf(F==='Todos'?its:its.filter(isF));
  cards.push({ref:'w:'+w,k:w,rk:1+(edOf(k).ord||0)/1000,el:card(cv,workName(w,k)+(edName(k)!==DEFED?' - '+edName(k):''),its[0].type,{miss:!own,bank:bankEd(k),add:bankEd(k)?()=>toWish({kind:'ed',k,title:edLabel(k)}):null},()=>openWE(w,k)),ty:tyr(its[0].type),mod:modOf(its,'e:'+k,'w:'+w),noc:its.filter(i=>!i.cover).length/its.length,pct:tot?own/tot:0,own,tot})});
 else [...new Set(list.filter(i=>i.series&&!U.get(i).length).map(workOf))].forEach(w=>{
  const its=workItems(w),st=workStat(w),cv=coverOf(F==='Todos'?its:its.filter(isF));
  cards.push({ref:'w:'+w,k:w,rk:1,el:card(cv,workName(w,its.every(i=>i.series===its[0].series)?its[0].series:null),its[0].type,wcOpts(w,st),()=>openWE(w)),ty:tyr(its[0].type),mod:modOf(its,'w:'+w),noc:its.filter(i=>!i.cover).length/its.length,pct:st.tot?st.own/st.tot:0,own:st.own,tot:st.tot})});
 [...new Set([...U.values()].flat())].forEach(u=>{
  const its=uniItems(u),wl=uniWorks(u),sts=wl.map(workStat),own=sts.reduce((a,s)=>a+s.own,0)+its.filter(i=>!i.series&&i.owned).length,tot=sts.reduce((a,s)=>a+s.tot,0)+its.filter(i=>!i.series).length;
  const src=F==='Todos'?its:its.filter(isF),first=F==='Todos'?wl.slice().sort(ordIn(u))[0]:src.filter(i=>i.series).map(workOf).sort(ordIn(u))[0],mainIts=src.filter(i=>i.series&&workOf(i)===first);
  cards.push({ref:'u:'+u,k:u,rk:0,el:card(franq[u]?.cover||uniCover(mainIts,src),u,'Franquia',{miss:!own},()=>{openUni=u;render();irY(0)}),ty:tyr((mainIts[0]||src[0]||its[0]).type),mod:modOf(its,'u:'+u),noc:its.filter(i=>!i.cover).length/its.length,pct:tot?own/tot:0,own,tot})});
 const az=(a,b)=>a.k.localeCompare(b.k,'pt')||a.rk-b.rk,S={az,tipo:(a,b)=>a.ty-b.ty||az(a,b),mod:(a,b)=>b.mod-a.mod||az(a,b)};cards.sort(S[sortBy]||S.az);
 if(t&&!(sortBy==='tipo'&&F==='Todos')){const pt=c=>{const p=c.ref.slice(0,2),n=c.ref.slice(2);if(p==='i:'){const i=items.find(x=>x.id===n);return nota([i?.title,i?.subtitle],t)}return nota([c.k,...(p==='w:'?wAlt(c.k):[])],t)},N=new Map(cards.map(c=>[c,pt(c)]));
  cards.sort((a,b)=>N.get(b)-N.get(a)||(N.get(a)>1?a.rk>0?1:0:0)-(N.get(b)>1?b.rk>0?1:0:0))}
 const byT=sortBy==='tipo'&&F==='Todos',cnt={};if(byT)cards.forEach(c=>cnt[c.ty]=(cnt[c.ty]||0)+1);
 let lastTy=null;
 cards.forEach(c=>{if(byT&&c.ty!==lastTy){lastTy=c.ty;const ty=c.ty,off=fold.has(ty),d=mk('div','tdiv'+(off?' off':''));d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-expanded',off?'false':'true');
   const cv=mk('i','chev');cv.innerHTML=IC.chevd;d.append(cv,mk('b',0,TYPES[ty]?TYPES[ty][0]:'Outros'),mk('small',0,String(cnt[ty])));
   const tg=()=>{off?fold.delete(ty):fold.add(ty);ls.set('estante.fold',JSON.stringify([...fold]));render()};
   d.onclick=tg;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}};g.append(d)}
  if(byT&&fold.has(c.ty))return;const el=vmode==='lista'?rowFromCard(c):c.el;wireDnd(el,c.ref);g.append(el)});
  /* a quantidade já aparece nas abas. Na Biblioteca, com Tipo ou Exibir ativos, aparece o “Limpar filtros” */
  {const clr=bank&&(btype!=='Todos'||ownF!=='todos')?mk('button','limpar','Limpar filtros'):null;
   if(clr)clr.onclick=()=>{btype=$('#btype').value='Todos';ownF=$('#ownf').value='todos';ls.set('estante.own',ownF);render()};
   const vb=$('#vbar'),mob=matchMedia('(max-width:899px)').matches;vb.querySelector('.vtog')?.remove();vb.querySelector('.limpar')?.remove();
   /* celular: ao lado do “Ordenar por”; na Biblioteca são três filtros e não sobra largura, então fica na linha de cima */
   const alvo=mob&&(bank||vb.hidden)?info:vb;if(clr)alvo.append(clr);alvo.append(viewToggle(()=>render()));
   $('#sort').options[0].text=mob&&bank?'A–Z':'Ordem alfabética'}
 if(!cards.length){const sc=t&&F!=='Todos'&&items.length,e=mk('div','empty',items.length?(sc?'Nada encontrado em '+(TYPES.find(x=>x[1]===F)?.[0]||filter)+'.':'Nada encontrado.'):'Sua estante está vazia. Toque em + Adicionar.');g.append(e);
  if(sc){const bt=mk('button','pri','Buscar em todas as categorias');bt.type='button';bt.style.marginTop='12px';bt.onclick=()=>{filter=btype='Todos';$('#btype').value='Todos';[...$('#chips').children].forEach(c=>c.classList.toggle('on',c.dataset.l==='Todos'));render()};e.append(document.createElement('br'),bt)}}
}
$('#chips').innerHTML='';
$('#qt').innerHTML='';TYPES.forEach(([l])=>{const o=document.createElement('option');o.value=l;o.textContent=l;$('#qt').append(o)});
$('#qt').onchange=()=>{const t=TYPES.find(x=>x[0]===$('#qt').value)||TYPES[0];if(bank){btype=t[1];$('#btype').value=btype;openWork=null;openUni=null;render();return}filter=t[1];wish=false;bank=false;stats=false;srch=false;openWork=null;openUni=null;[...$('#chips').children].forEach(c=>c.classList.toggle('on',c.dataset.l===t[0]));render()};
/* ícone de cada tipo (as abas mostram ícone + nome; o selecionado ganha a cor do tema e uma barra) */
const CHIP_IC={Todos:ic('<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>'),
 Livros:ic('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>'),
 'Mangás':ic('<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'),
 Quadrinhos:ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
 Artbooks:ic('<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12a1.64 1.64 0 0 1 1.67-2.75h2c3.05 0 5.55-2.5 5.55-5.56C22 6 17.5 2 12 2z"/>'),
 Revistas:ic('<path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>'),
 'Catálogos':ic('<path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>'),
 Panfletos:ic('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>')};
TYPES.forEach(([l,t])=>{const b=document.createElement('button');b.dataset.l=l;b.innerHTML='<span class="cl">'+(CHIP_IC[l]||'')+l+'</span><span class="n"></span>';b.onclick=()=>{filter=t;wish=false;bank=false;stats=false;srch=srch&&!!q;openWork=null;openUni=null;[...$('#chips').children].forEach(c=>c.classList.toggle('on',c.dataset.l===l));render()};if(t==='Todos')b.className='on';$('#chips').append(b)});
{const b=document.createElement('button');b.className='mchip';b.dataset.l='Lista de desejos';b.innerHTML='<span><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 2.9c0 6.1-8 11-8 11z"/></svg>Lista de desejos</span><span class="n"></span>';
 b.onclick=()=>{wish=!wish;srch=false;if(wish){bank=false;stats=false}openWork=null;openUni=null;render();irY(0)};$('#chips').append(b)}
{const b=document.createElement('button');b.className='mchip bchip';b.dataset.l=BANCO;b.title='Obras cadastradas que ainda não estão na sua estante nem na lista de desejos';b.innerHTML='<span><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/></svg>'+BANCO+'</span><span class="n"></span>';
 b.onclick=()=>{bank=!bank;srch=false;if(bank){wish=false;stats=false}openWork=null;openUni=null;render();irY(0)};$('#chips').append(b)}
/* filtro por tipo da Biblioteca (as abas de cima levam de volta para a estante) */
{const l=document.createElement('label'),sel=document.createElement('select');sel.id='btype';l.append('Tipo',sel);l.hidden=true;
 TYPES.forEach(([n,t])=>{const o=document.createElement('option');o.value=t;o.textContent=n;sel.append(o)});sel.onchange=()=>{btype=sel.value;render()};$('#vbar').prepend(l)}
$('#sort').value=sortBy;$('#ownf').value=ownF;$('#ownf').onchange=e=>{ownF=e.target.value;ls.set('estante.own',ownF);openWork=null;openUni=null;render()};
$('#sort').onchange=e=>{sortBy=e.target.value;ls.set('estante.sort',sortBy);render()};
let qT;$('#q').oninput=e=>{q=e.target.value;if(q)stats=false;   /* quem está na Biblioteca busca dentro dela */
openWork=null;openUni=null;clearTimeout(qT);qT=setTimeout(render,90)};
$('#qx').onclick=()=>{q='';$('#q').value='';render();$('#q').focus()};

/* ---------- formulário ---------- */
const mode=a=>{const c={};a.filter(Boolean).forEach(x=>c[x]=(c[x]||0)+1);return Object.keys(c).sort((p,q)=>c[q]-c[p])[0]||''};
function seriesPreset(k,v){const its=items.filter(i=>i.series===k),w=workKey(k);if(v==null)v=Math.max(0,...its.map(i=>i.volume||0))+1;
 return {series:k,work:w,edition:edName(k),volume:v,type:its[0]?.type||'Mangá',author:mode(its.map(i=>i.author)),publisher:mode(its.map(i=>i.publisher)),title:w,subtitle:edOf(k).titles?.[v-1]||'',total:edOf(k).total,universes:wU(w),related:wR(w)}}
let autoS='';
const edLabelIn=()=>normEd($('#f_ed').value);
/* edição que já existe para o título + edição digitados (sem criar nada) */
/* edições da obra que são do tipo escolhido no formulário (ou ainda vazias) */
const edsDoTipo=w=>edsOf(w).filter(k=>{const o=items.filter(i=>i.series===k&&i.id!==editing?.id);return !o.length||o.some(i=>i.type===$('#f_type').value)});
function curEd(){const w=$('#f_title').value.trim(),l=edLabelIn();if(!w)return null;const es=edsDoTipo(w);
 if(l)return es.find(k=>norm(edName(k))===norm(l))||null;if(es.length===1)return es[0];return editing?.series&&edName(editing.series)===DEFED&&es.includes(editing.series)?editing.series:null}
function openForm(it,pre){
 editing=it||null;const p=it||pre||{};$('#b_back').hidden=!(pre&&pre.fromWeb&&!it);
 $('#mt').textContent=it?'Editar item':'Novo item';
 $('#f_title').value=it?workOf(it):(p.title||'');$('#f_sub').value=it?.subtitle||p.subtitle||'';autoS=it?'':(p.subtitle||'');$('#f_type').value=p.type||'Mangá';
 $('#f_ed').value=it?(it.series&&edName(it.series)!==DEFED?edName(it.series):''):(p.edition&&p.edition!==DEFED?p.edition:'');$('#f_vol').value=p.volume??'';
 $('#f_tot').value=(p.series&&edOf(p.series).total)||p.total||'';$('#f_tot').placeholder=p.series&&seriesTotal(p.series)?String(seriesTotal(p.series)):'automático';
 $('#f_isbn').value=it?.isbn||'';$('#f_own').checked=it?it.owned:!!p.owned;fLib=it?!it.owned&&bankItem(it):!p.owned&&(srv||maint);syncOwn();$('#f_aut').value=it?.author||p.author||'';$('#f_pub').value=it?.publisher||p.publisher||'';$('#f_obs').value=it?.notes||'';
 iAltDe=it?workOf(it):(p.title||'');iAlt=[...wAlt(iAltDe)];tagEd($('#f_alt'),iAlt,'Digite outro nome e aperte Enter');
 iSt={main:(it?itU(it):(p.universes||[]))[0]||'',rel:[...(it?itR(it):(p.related||[]))]};drawIU();
 $('#isbnmsg').textContent='';fready=false;pending=it?.cover||null;showCover();fready=true;dirty=false;clearTimeout(tm);
 setDel(!!it);
 fillUL();updNav();
 $('#modal').hidden=false}
function showCover(){if(fready)touch();
 const d=$('#drop');d.innerHTML='';
 if(pending){const i=document.createElement('img');i.src=pending;d.append(i)}
 else d.innerHTML='Arraste uma imagem aqui<br>ou clique pra escolher um arquivo<br>(também dá pra colar com Ctrl+V)';
 $('#b_crop').hidden=!pending;$('#b_rm').hidden=!pending}
$('#add').onclick=()=>{
 if(openWork){const w=openWork,es=edsOf(w),its=workItems(w);
  if(es.length===1)openForm(null,{...seriesPreset(es[0]),owned:true});
  else openForm(null,{title:w,type:its[0]?.type,author:mode(its.map(i=>i.author)),publisher:mode(its.map(i=>i.publisher)),universes:wU(w),owned:true})}
 else if(openUni)openForm(null,{universes:[openUni],owned:true});
 else openWeb()};
/* o subtítulo do volume vem da lista de títulos da edição */
function autoFill(){if(editing)return;const k=curEd(),v=$('#f_vol').value;if(!k||v==='')return;
 const sb=$('#f_sub'),m=edOf(k).titles?.[(+v)-1]||'';if(!sb.value.trim()||sb.value===autoS){autoS=m;sb.value=m}}
$('#f_vol').addEventListener('input',autoFill);
const hint=()=>{const c=formClash(),m=$('#isbnmsg');
 if(c)m.textContent='Atenção: já existe o Vol. '+c.volume+' em “'+edFull(c.series)+'”. Assim este item não será salvo. Se for outra edição, mude o campo Edição.';
 else if(m.textContent.startsWith('Atenção: já existe'))m.textContent=''};
/* ao escolher uma obra/edição que já existe, o formulário puxa os dados dela */
function applyEd(){const ev=$('#f_ed').value;if(normEd(ev)!==ev)$('#f_ed').value=normEd(ev);if(editing)return;const w=$('#f_title').value.trim();if(!w)return;
 if(!iSt.main&&!iSt.rel.length&&(wU(w).length||wR(w).length)){iSt={main:wU(w)[0]||'',rel:[...wR(w)]};drawIU()}
 const k=curEd();if(!k)return;const p=seriesPreset(k);
 if(!edLabelIn()&&edName(k)!==DEFED)$('#f_ed').value=edName(k);
 if(!iSt.main&&!iSt.rel.length){iSt={main:(p.universes||[])[0]||'',rel:[...(p.related||[])]};drawIU()}$('#f_type').value=p.type;if(!$('#f_aut').value.trim())$('#f_aut').value=p.author;if(!$('#f_pub').value.trim())$('#f_pub').value=p.publisher;
 if($('#f_vol').value==='')$('#f_vol').value=p.volume;if(!$('#f_tot').value)$('#f_tot').value=p.total||'';autoFill();updNav()}
['#f_title','#f_ed'].forEach(id=>{['input','change'].forEach(ev=>$(id).addEventListener(ev,()=>setTimeout(()=>{hint();updNav();if(ev==='input')fillEdList($('#f_title').value.trim())},0)));$(id).addEventListener('change',applyEd)});
$('#b_rm').onclick=()=>{pending=null;showCover()};

let warned=false;
const touch=()=>{dirty=true;clearTimeout(tm);if(editing)tm=setTimeout(()=>saveForm({auto:true}),700)};
for(const ev of ['click','keydown'])$('#f_alt').addEventListener(ev,()=>{const a=iAlt.join('|');setTimeout(()=>{if(iAlt.join('|')!==a)touch()})},true);
$('#modal').addEventListener('input',touch);$('#modal').addEventListener('change',touch);
const saveForm=o=>chain=chain.then(()=>doSave(o||{})).catch(e=>{console.error(e);return false});
async function doSave(o){
 clearTimeout(tm);
 /* salvamento automático enquanto digita (part) nunca cria obra/edição nova nem troca franquia: isso só vale ao salvar/fechar */
 const part=!!(o.auto&&!o.final);
 if(srv){}else if(dir){if(!o.auto)await dirOK(true)}
 else if(!warned&&!o.auto){warned=true;ui.alert('Nenhuma pasta conectada: as capas ficam só no navegador e somem se você limpar o cache. Use o servidor.py (recomendado) ou o botão da pasta.')}
 const work0=$('#f_title').value.trim(),lab=edLabelIn(),vol=$('#f_vol').value,tot=+$('#f_tot').value||0;
 if(!work0){if(!o.auto)ui.alert('Coloque o título (o nome da obra).');return false}
 const inEd=lab!==''||vol!=='';
 let key='',created=false,pend=false;
 if(inEd){
  key=curEd()||'';
  /* campo Edição apagado num item que tinha edição com nome: vai para a edição sem nome da obra (cria se não existir) */
  if(!part&&!lab&&editing?.series&&edName(editing.series)!==DEFED){const u=edsOf(work0).find(x=>edName(x)===DEFED);
   if(u)key=u;else{key=mkEdKey(work0,DEFED);meta[key]={work:work0,edition:DEFED,ord:nextEdOrd(work0)};created=true}}
  if(!key){
   if(part){key=editing?.series||'';pend=true}
   else{
    const es=edsDoTipo(work0);
    if(!lab&&es.length>1){
     if(o.auto&&editing?.series)key=editing.series;
     else{if(!o.auto)ui.alert('“'+work0+'” tem mais de uma edição. Diga em qual delas este volume entra (campo Edição).');return false}
    }else{const l=lab||(edsOf(work0).some(x=>edName(x)===DEFED)?$('#f_type').value:DEFED);key=mkEdKey(work0,l);meta[key]={work:work0,edition:l,ord:nextEdOrd(work0)};created=true}
   }}}
 const work=key?workKey(key):work0;
 const cl=key&&vol!==''?clash(key,vol,editing?.id):null;
 if(cl){if(created)delete meta[key];if(o.auto){hint();return false}
  const c=await ui.choose('Já existe o Vol. '+cl.volume+' em “'+edFull(cl.series)+'”'+(cl.subtitle?': '+cl.subtitle:'')+'.\n\nDois itens não podem ocupar o mesmo volume da mesma edição. Se este for outra edição (ex.: Edição BIG), preencha o campo Edição com outro nome.',{ok:'Abrir o que já existe',alt:'Voltar e corrigir'});
  if(c)openForm(cl);return false}
 const it={id:editing?.id||Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:work,type:$('#f_type').value,
  series:key,volume:vol!==''?+vol:null,isbn:$('#f_isbn').value.trim(),owned:$('#f_own').checked,cover:pending||null,updated:Date.now(),local:!srv&&!dir,subtitle:$('#f_sub').value.trim(),author:$('#f_aut').value.trim(),publisher:$('#f_pub').value.trim(),notes:$('#f_obs').value.trim()};
 const unis=iSt.main?[iSt.main]:[],rels=iSt.rel.slice();let mc=created;
 if(key){
  /* total de volumes se adapta: nunca fica menor que o maior volume */
  let nt=tot||edOf(key).total||0;nt=Math.max(nt,+vol||0);
  if(nt!==(edOf(key).total||0)){meta[key]={...edOf(key),total:nt};mc=true}
  if(part){if(!sameU(unis,wU(work))||!sameU(rels,wR(work)))pend=true}
  else if(!sameU(unis,wU(work))||!sameU(rels,wR(work))){setWorkUnis(work,unis);setWorkRel(work,rels);mc=true}
 }else{if(unis.length)it.universes=unis;if(rels.length)it.related=rels}
 if(isHttp(it.cover)){if(await localize(it))pending=it.cover;else toast('Não consegui baixar a capa agora ('+imgErr+'). Ela fica como link e tento de novo ao abrir o app.',6000)}
 if(!key&&fLib&&!it.owned)it.bank=true;
 const nova=!!key&&!items.some(x=>x.series===key);   /* a edição ainda não tinha item */
 const oldF=editing?diskFile(editing):null;it.file=editing?.file;
 if(isData(it.cover)&&(!it.file||!it.file.endsWith(ext(it))))it.file=niceName(it);if(!it.cover)it.file=null;
 const curF=it.cover?diskFile(it):null;if(oldF&&oldF!==curF)await delFile(oldF);
 await tx('items','readwrite',s=>s.put(it));
 const k=items.findIndex(i=>i.id===it.id);k>=0?items[k]=it:items.push(it);
 /* o item saiu de uma edição que ficou vazia: se foi para uma edição nova, ela herda posição/total/títulos (é como renomear); senão, o casulo vazio some */
 {const old=editing?.series;if(old&&old!==key&&meta[old]&&!items.some(i=>i.series===old)){const om=meta[old];
  if(created&&meta[key]){meta[key]={...meta[key],ord:om.ord||meta[key].ord,total:Math.max(om.total||0,meta[key].total||0)};if((om.titles||[]).some(Boolean))meta[key].titles=om.titles;delete meta[old];mc=true}
  else if((om.total||0)<=1&&!(om.titles||[]).some(Boolean)){delete meta[old];mc=true}}}
 if(key&&meta[key]&&meta[key].bank&&(it.owned||!fLib)){const m={...meta[key]};delete m.bank;if(localMode())m.des=Date.now();meta[key]=m;mc=true}
  /* “Biblioteca”: vale para edição nova, ou para a edição do item que está sendo editado */
  if(key&&fLib&&!it.owned&&(editing||nova)){meta[key]={...edOf(key),bank:true};mc=true}
 if(gcEds())mc=true;
 {const nome=workOf(it),dig=($('#f_alt input')?.value||'').split(/[;,]/).map(x=>x.trim()).filter(Boolean),
   novos=[...(editing&&iAltDe===nome?[]:wAlt(nome)),...iAlt,...dig],antes=JSON.stringify(wAlt(nome));
  setWorkNames(nome,wk(nome).sub||'',novos);if(JSON.stringify(wAlt(nome))!==antes)mc=true;iAltDe=nome;iAlt.splice(0,iAlt.length,...wAlt(nome))}
 if(mc)await saveMeta();
 syncItem(it).then(dirLabel).catch(e=>{if(dir||srv)ui.alert('Não salvou na pasta: '+e.message)});
 editing=it;dirty=pend;$('#mt').textContent='Editar item';setDel(true);render();updNav();return true}
$('#b_save').onclick=async()=>{if(!await saveForm())return;if(!await gotoVol(1,true))$('#modal').hidden=true};
async function closeForm(){clearTimeout(tm);if(dirty&&editing){const ok=await saveForm({auto:true,final:true});if(!ok&&formClash())toast('Não salvou: esse volume já existe nessa edição.',5000)}$('#modal').hidden=true}
const CH={l:'<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 r:'<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
function updNav(){const k=curEd(),v=+$('#f_vol').value,on=!!k&&$('#f_vol').value!=='',p=$('#b_prev'),n=$('#b_next');
 const tot=on?Math.max(seriesTotal(k),+$('#f_tot').value||0):0;
 p.disabled=!on||v<=1;n.disabled=!on||v>=tot;
 p.innerHTML=CH.l+'<span class="vt">'+(p.disabled?'':'Vol. '+(v-1))+'</span>';n.innerHTML='<span class="vt">'+(n.disabled?'':'Vol. '+(v+1))+'</span>'+CH.r;
 p.title=n.title=on?'':'Só funciona em itens de uma edição, com número de volume'}
async function gotoVol(d,saved){
 const k=curEd(),v=$('#f_vol').value;if(!k||v==='')return false;
 const n=+v+d,tot=Math.max(seriesTotal(k),+$('#f_tot').value||0);if(n<1||n>tot)return false;
 if(!saved&&dirty&&formClash()){await ui.alert('Já existe o Vol. '+formClash().volume+' nessa edição. Corrija o volume antes de continuar.');return false}
 if(!saved&&dirty&&!await saveForm({auto:true,final:true})&&!await ui.confirm('Este volume não pôde ser salvo. Ir pro próximo mesmo assim (sem salvar)?',{ok:'Ir assim mesmo'}))return false;
 const it=items.find(i=>i.series===k&&i.volume===n);
 openForm(it||null,it?null:{...seriesPreset(k,n),owned:false});return true}
$('#b_prev').onclick=()=>gotoVol(-1);$('#b_next').onclick=()=>gotoVol(1);
['#f_vol','#f_tot'].forEach(x=>$(x).addEventListener('input',updNav));
$('#b_del').onclick=async()=>{if(!await ui.confirm('Excluir este item?',{ok:'Excluir',danger:1}))return;clearTimeout(tm);const rm=mkRm(editing.series||null);await removeItem(editing,rm);$('#modal').hidden=true;render();finishRm(rm,'Item excluído.')};
addEventListener('keydown',e=>{
 if(!$('#crop').hidden){if(e.key==='Enter'){e.preventDefault();$('#c_ok').click()}return}
 if($('#modal').hidden||!$('#res').hidden||!$('#cm').hidden||!$('#sug').hidden||!$('#lb').hidden||!$('#col').hidden||!$('#web').hidden||!$('#um').hidden)return;
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 const typing=['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&e.target.type!=='checkbox';
 if(typing&&!e.ctrlKey&&!e.altKey)return;
 e.preventDefault();gotoVol(e.key==='ArrowRight'?1:-1)});

/* ---------- editar edição / franquia ---------- */
let collN=null,collW='';
function openColl(k,newWork){
 collN=k||null;const m=k?edOf(k):{},w=k?workKey(k):newWork;collW=w;
 const its=k?items.filter(i=>i.series===k):workItems(w);
 const cur={type:its[0]?.type||'Mangá',aut:mode(its.map(i=>i.author)),pub:mode(its.map(i=>i.publisher))};
 $('#c_h').textContent=k?'Editar edição':'Nova edição de “'+w+'”';
 $('#c_work').value=w;$('#c_name').value=k?edName(k):(edsOf(w).length?'':DEFED);
 $('#c_type').value=cur.type;$('#c_aut').value=cur.aut;$('#c_pub').value=cur.pub;
 $('#c_tot').value=m.total||'';cSt={main:wU(w)[0]||'',rel:[...wR(w)]};drawCU();$('#c_wsub').value=wk(w).sub||'';cAlt=[...wAlt(w)];tagEd($('#c_alt'),cAlt,'Digite outro nome e aperte Enter');
 fillList('#wl',items.map(workOf));fillList('#ul',allUnis());fillEdList(w);$('#c_tools').hidden=!k;$('#c_webrow').hidden=!!k;$('#cm').hidden=false}
$('#c_cx').onclick=()=>$('#cm').hidden=true;
$('#c_work').oninput=()=>fillEdList($('#c_work').value.trim());
/* a obra pode estar em várias franquias: cada uma vira uma etiqueta com ×, e “Adicionar franquia” abre a escolha */
let iAlt=[],iAltDe='';   /* outros nomes da obra no formulário do item */
let cSt={main:'',rel:[]},iSt={main:'',rel:[]},cAlt=[],bAlt=[];
const urChip=(L,t,fn,edit)=>{const c=mk('span','fchip'),x=mk('button','fx');c.append(mk('span',0,t));
 if(edit){const e=mk('button','fx');e.type='button';e.innerHTML=IC.pencil;e.title='Editar o nome “'+t+'”';e.setAttribute('aria-label',e.title);e.onclick=()=>edit(c);c.append(e)}
 x.type='button';x.innerHTML=IC.x;x.title='Tirar “'+t+'”';x.setAttribute('aria-label',x.title);x.onclick=fn;c.append(x);L.append(c)};
const relPool=()=>uq([...allUnis(),...items.filter(i=>i.series).map(workOf)]).sort((a,b)=>a.localeCompare(b,'pt'));
/* franquia principal (uma só) e relacionados (atalhos para outras obras/franquias, sem criar franquia) */
function drawUR(M,R,st,nm){M.innerHTML='';R.innerHTML='';const again=()=>drawUR(M,R,st,nm);
 if(st.main)urChip(M,st.main,()=>{st.main='';again()},c=>{const sp=c.firstChild,inp=mk('input');inp.value=st.main;inp.setAttribute('aria-label','Nome da franquia');inp.style.cssText='min-width:200px;width:'+Math.min(420,Math.max(200,st.main.length*9+40))+'px';
  sp.replaceWith(inp);c.querySelectorAll('.fx').forEach(b=>b.hidden=true);inp.focus();let fin=false;
  const ok=()=>{if(fin)return;fin=true;const n=inp.value.trim();if(n&&n!==st.main){const ex=allUnis().find(u=>norm(u)===norm(n));st.main=ex||n;st.rel=st.rel.filter(y=>norm(y)!==norm(st.main))}again()};
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok()}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fin=true;again()}};inp.onblur=ok});
 const am=ib(IC.plus,'Escolher franquia','fadd');am.type='button';
 am.onclick=async()=>{const r=await chooseUniverse([],nm());if(!r)return;st.main=r;st.rel=st.rel.filter(y=>norm(y)!==norm(r));again()};if(!st.main)M.append(am);
 st.rel.forEach(u=>urChip(R,u,()=>{st.rel=st.rel.filter(y=>y!==u);again()}));
 const ar=ib(IC.plus,'Relacionar','fadd');ar.type='button';
 ar.onclick=async()=>{const r=await chooseUniverse(st.rel,nm(),{pool:relPool(),noNew:true});if(!r||norm(r)===norm(st.main)||norm(r)===norm(nm())||st.rel.some(y=>norm(y)===norm(r)))return;st.rel.push(r);again()};R.append(ar)}
const drawCU=()=>drawUR($('#c_main'),$('#c_rel'),cSt,()=>$('#c_work').value.trim()||collW);
const drawIU=()=>drawUR($('#i_main'),$('#i_rel'),iSt,()=>$('#f_title').value.trim()||'este item');
$('#c_name').onchange=()=>{$('#c_name').value=normEd($('#c_name').value)};
$('#c_del').onclick=()=>{const k=collN;$('#cm').hidden=true;if(k)delSeries(k)};
$('#c_nocov').onclick=()=>{const k=collN;$('#cm').hidden=true;if(k)delCovers(k)};
$('#c_fill').onclick=()=>{const k=collN;$('#cm').hidden=true;if(k)fillSeries(k)};
/* Nova edição de uma obra: procura na internet já com o nome dela; a edição escolhida entra nessa mesma obra */
$('#c_web').onclick=()=>{const w=$('#c_work').value.trim()||collW,t=$('#c_type').value;$('#cm').hidden=true;openWeb(null,w);$('#w_q').value=w;wqx();$('#w_t').value=t;webSearch()};
/* tira a capa de todos os volumes da edição (os volumes continuam cadastrados); os arquivos só são apagados depois de 10 s, dá para desfazer */
async function delCovers(k){
 const its=items.filter(i=>i.series===k&&i.cover),nm=edFull(k);
 if(!its.length){toast('Nenhum volume de “'+nm+'” tem capa.');return}
 if(!await ui.confirm('Isso remove '+(its.length===1?'a capa':'as '+its.length+' capas')+' de “'+nm+'”.\n\nOs volumes continuam cadastrados, só ficam com a capa genérica. Você pode desfazer nos 10 segundos seguintes.',{title:'Apagar todas as capas?',ok:'Sim, apagar',cancel:'Não, manter',danger:1}))return;
 const prev=its.map(cloneJ),files=[...new Set(its.flatMap(i=>[diskFile(i),fname(i)]))].filter(f=>f&&f.startsWith('capas/')),now=Date.now();
 for(const it of its){it.cover=null;it.file=null;it.updated=now,it.local=localMode();await tx('items','readwrite',st=>st.put(it))}
 saveQuiet();render();
 offerUndo(its.length+' capa(s) de “'+nm+'” apagada(s).',async()=>{
  for(const p of prev){const x=items.findIndex(i=>i.id===p.id);if(x>=0)items[x]=p;await tx('items','readwrite',st=>st.put(p))}
  saveQuiet();render();toast('Capas restauradas.')},
  ()=>files.filter(f=>!items.some(o=>o.file===f||diskFile(o)===f)).forEach(delFile))}
function chooseUniverse(cur,name,opts={}){return new Promise(res=>{
 const o=$('#um'),L=$('#um_list'),inp=$('#um_new'),add=$('#um_add'),done=v=>{o.hidden=true;res(v)};inp.value='';
 const us=opts.pool||allUnis(),cnt=new Map();for(const i of items){const key=i.series?'s:'+i.series:'i:'+i.id;for(const u of itU(i)){let t=cnt.get(u);if(!t)cnt.set(u,t=new Set());t.add(key)}}const cn=u=>(cnt.get(u)||{size:0}).size;
 $('#um_msg').textContent=opts.noNew?'“'+name+'”: escolha uma obra ou franquia que já existe para ficar como relacionada.':'“'+name+'”: digite para buscar uma franquia que já existe ou para criar uma nova.';
 const draw=()=>{const t=norm(inp.value.trim()),f=us.filter(u=>!t||achaTudo(u,t));L.innerHTML='';
  f.forEach(u=>{const on=cur.includes(u),b=mk('button',on?'pri':0,u+(cn(u)>1?'  ('+cn(u)+')':'')+(on?' · já está nela':''));b.style.textAlign='left';b.onclick=()=>done(u);L.append(b)});
  if(!us.length)L.append(mk('small',0,'Ainda não existe nenhuma franquia. Digite um nome abaixo para criar a primeira.'));
  else if(!f.length)L.append(mk('small',0,'Nenhuma franquia com esse nome. Clique em “Criar” para fazer uma nova.'));
  add.textContent=us.some(u=>norm(u)===t)?'Usar':'Criar';add.disabled=!t||(opts.noNew&&!us.some(u=>norm(u)===t))};
 inp.oninput=draw;draw();
 $('#um_none').hidden=true;
 add.onclick=()=>{const v=inp.value.trim();if(v){const m=us.find(u=>norm(u)===norm(v));if(m||!opts.noNew)done(m||v)}};
 inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add.click()}};
 $('#um_cx').onclick=()=>done(undefined);o.hidden=false;inp.focus()})}

/* ---------- ações em massa na edição ---------- */
const saveQuiet=()=>syncJson().then(dirLabel).catch(e=>{if(dir||srv)ui.alert('Não salvou na pasta: '+e.message)});
async function setAllOwned(k,v){
 const its=items.filter(i=>i.series===k),tot=seriesTotal(k),have=new Set(its.map(i=>i.volume)),
  miss=v?Array.from({length:tot},(_,x)=>x+1).filter(x=>!have.has(x)):[],chg=its.filter(i=>!!i.owned!==v);
 const lbl=v?'“tenho”':'“não tenho”',nm=edFull(k);
 if(!chg.length&&!miss.length){toast('Todos os volumes de “'+nm+'” já estão como '+lbl+'.');return}
 if(!await ui.confirm('Marcar todos os volumes de “'+nm+'” como '+lbl+'?\n\n'+chg.length+' já cadastrado(s) serão alterados'+(miss.length?' e '+miss.length+' ainda não cadastrado(s) serão criados':'')+'.',{ok:v?'Marcar todos':'Desmarcar todos'}))return;
 if(v&&meta[k]&&meta[k].bank){const m={...meta[k]};delete m.bank;meta[k]=m;await saveMeta()}
 const now=Date.now(),pre=seriesPreset(k,1),prev=chg.map(i=>[i,i.owned,i.updated]),made=[];
 for(const it of chg){it.owned=v;it.updated=now,it.local=localMode();await tx('items','readwrite',st=>st.put(it))}
 for(const x of miss){const it={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:pre.title,type:pre.type,series:k,volume:x,isbn:'',owned:true,cover:null,updated:now,local:!srv&&!dir,subtitle:edOf(k).titles?.[x-1]||'',author:pre.author,publisher:pre.publisher,notes:''};
  await tx('items','readwrite',st=>st.put(it));items.push(it);made.push(it)}
 saveQuiet();render();
 offerUndo('Pronto: todos os volumes de “'+nm+'” estão como '+lbl+'.',async()=>{
  for(const [i,o,u] of prev){i.owned=o;i.updated=u;await tx('items','readwrite',st=>st.put(i))}
  for(const i of made)await tx('items','readwrite',st=>st.delete(i.id));items=items.filter(i=>!made.includes(i));saveQuiet();render();toast('Desfeito.')})}
async function delSeries(k){
 const its=items.filter(i=>i.series===k),nm=edFull(k);
 if(!await ui.confirm('Excluir a edição “'+nm+'” inteira?\n\n'+its.length+' item(ns) cadastrado(s) e as capas deles serão apagados. Isso não dá para desfazer.',{ok:'Excluir edição',danger:1}))return;
 const rm=mkRm(k);
 for(const it of its){rm.items.push(it);addTomb(it.id);await tx('items','readwrite',st=>st.delete(it.id))}
 items=items.filter(i=>i.series!==k);delete meta[k];gcEds();
 await saveMeta();render();finishRm(rm,'Edição “'+nm+'” excluída.')}
$('#c_sv').onclick=async()=>{
 let k=collN;const ow=collW,nw=$('#c_work').value.trim()||ow,tot=+$('#c_tot').value||0;
 let lab=normEd($('#c_name').value);if(!lab)lab=k?edName(k):(edsOf(ow).length?'':DEFED);
 if(!lab){ui.alert('Dê um nome para a edição (ex.: 2ª edição, Capa Dura, Edição BIG).');return}
 if(!k&&!tot){ui.alert('Informe o total de volumes da edição nova (você pode mudar depois).');return}
 /* dentro de uma obra, duas edições não podem ter o mesmo nome */
 const labs=new Map();let bad='';const addL=(x,l)=>{const n=norm(l);if(labs.has(n)&&labs.get(n)!==x)bad=l;labs.set(n,x)};
 (nw===ow?edsOf(ow):[...edsOf(nw),...edsOf(ow)]).forEach(x=>addL(x,x===k?lab:edName(x)));if(!k)addL('__nova',lab);
 if(bad){ui.alert('Já existe uma edição chamada “'+bad+'” em “'+nw+'”. Use outro nome para a edição.');return}
 let rm=null; /* diminuir o total apaga os volumes que sobrarem (com confirmação) */
 if(k&&tot){const over=items.filter(i=>i.series===k&&i.volume>tot);
  if(over.length){const vs=over.map(i=>i.volume).sort((a,b)=>a-b);
   if(!await ui.confirm('Com '+tot+' volume(s), saem da edição os volumes '+(vs.length>6?vs[0]+' a '+vs[vs.length-1]:vs.join(', '))+': '+over.length+' cadastro(s) e as capas serão apagados. Continuar?',{ok:'Apagar e salvar',danger:1}))return;
   rm=mkRm(k);for(const it of over)await removeItem(it,rm)}}
 const nv={type:$('#c_type').value,aut:$('#c_aut').value.trim(),pub:$('#c_pub').value.trim()},now=Date.now();
 /* renomear a obra vale para todas as edições dela (e junta com uma obra que já tenha esse nome) */
 if(nw!==ow){
  for(const x of edsOf(ow)){meta[x]={...edOf(x),work:nw};for(const it of items.filter(i=>i.series===x)){it.title=nw;it.updated=now,it.local=localMode();await tx('items','readwrite',s=>s.put(it))}}
  const o0=works[ow];delete works[ow];if(o0)works[nw]={...o0,...wk(nw)};
  if(openWork===ow)openWork=nw;
  await applyRenameUni(ow,nw);cSt.main=cSt.main===ow?nw:cSt.main;cSt.rel=uq(cSt.rel.map(x=>x===ow?nw:x))}
 if(!k){k=mkEdKey(nw,lab);meta[k]={work:nw,edition:lab,ord:nextEdOrd(nw)}}
 meta[k]={...edOf(k),work:nw,edition:lab,total:tot};
 for(const it of items.filter(i=>i.series===k)){
  /* o que está no formulário da edição vale para todos os volumes dela, mesmo que o campo não tenha sido mexido */
  it.type=nv.type;it.author=nv.aut;it.publisher=nv.pub;
  it.title=nw;it.updated=now,it.local=localMode();await tx('items','readwrite',s=>s.put(it))}
 setWorkUnis(nw,cSt.main?[cSt.main]:[]);setWorkRel(nw,cSt.rel);setWorkNames(nw,$('#c_wsub').value.trim(),cAlt);
 gcEds();fixOrders();await saveMeta();$('#cm').hidden=true;if(!openUni)openWork=nw;render();
 const nf=items.filter(i=>i.series===k).length;if(nf)toast('Edição salva: tipo, autor e editora aplicados aos '+nf+' volume(s).');
 if(rm)finishRm(rm,rm.items.length+' volume(s) excluído(s).')};
/* nome da franquia nas obras e nos avulsos (juntando com uma franquia que já tenha esse nome) */
async function applyRenameUni(u,n){const now=Date.now();
 for(const w in works){const o=works[w];if((o.universes||[]).includes(u)){const od={...(o.orders||{})};if(u in od){if(!(n in od))od[n]=od[u];delete od[u]}
  works[w]={...o,universes:[...new Set(o.universes.map(x=>x===u?n:x))],orders:od}}}
 for(const it of items)if(!it.series&&(it.universes||[]).includes(u)){it.universes=[...new Set(it.universes.map(x=>x===u?n:x))];it.updated=now,it.local=localMode();await tx('items','readwrite',s=>s.put(it))}
 for(const w in works){const o=works[w];if((o.related||[]).includes(u))works[w]={...o,related:uq(o.related.map(x=>x===u?n:x))}}
 for(const it of items)if(!it.series&&(it.related||[]).includes(u)){it.related=uq(it.related.map(x=>x===u?n:x));it.updated=now,it.local=localMode();await tx('items','readwrite',s=>s.put(it))}
 if(franq[u]){if(!franq[n])franq[n]=franq[u];else{const f=diskFq(franq[u]);if(f)delFile(f)}delete franq[u]}}
/* editar franquia: nome e quais obras fazem parte dela (tirar daqui não apaga nada) */
let feU=null,feW=[],feI=[],feR=[],feN={},feOpen=null;   /* feN: subtítulo e outros nomes editados aqui, gravados no Salvar */
function feImg(){const c=franq[feU]?.cover||fqDefault(feU);$('#fe_img').hidden=!c;if(c)$('#fe_img').src=c;$('#fe_imgs').textContent=franq[feU]?'Imagem própria · toque para trocar':'Usa a capa da primeira obra · toque para escolher'}
function openFe(u){feU=u;feN={};feOpen=undefined;$('#fe_name').value=u;$('#fe_add').value='';$('#fe_radd').value='';feW=uniWorks(u).sort(ordIn(u));feI=uniItems(u).filter(i=>!i.series).map(i=>i.id);
 feR=[...Object.keys(works).filter(w=>wR(w).includes(u)).map(w=>'w:'+w),...items.filter(i=>!i.series&&(i.related||[]).includes(u)).map(i=>'i:'+i.id)];
 fillList('#wl',items.filter(i=>i.series).map(workOf));drawFe();feImg();$('#fe').hidden=false}
function drawFe(){
 const row=(L,txt,fn,tt)=>{const r=mk('div','ferow'),b=mk('button','fx');r.append(mk('span',0,txt));b.type='button';b.innerHTML=IC.x;b.title=tt;b.setAttribute('aria-label',tt+': '+txt);b.onclick=fn;r.append(b);L.append(r)};
 const L=$('#fe_list');L.innerHTML='';
 if(feOpen===undefined)feOpen=feW.length===1?feW[0]:null;   /* franquia de uma obra só já abre os campos */
 feW.forEach(w=>{row(L,w,()=>{feW=feW.filter(x=>x!==w);delete feN[w];drawFe()},'Tirar da franquia');
  const r=L.lastChild,ed=mk('button','fx');ed.type='button';ed.innerHTML=IC.pencil;ed.title='Subtítulo e outros nomes';ed.setAttribute('aria-label',ed.title+': '+w);ed.setAttribute('aria-expanded',feOpen===w);
  ed.onclick=()=>{feOpen=feOpen===w?null:w;drawFe()};r.insertBefore(ed,r.lastChild);if(feOpen!==w)return;
  const n=feN[w]||(feN[w]={sub:wk(w).sub||'',alt:[...wAlt(w)]}),box=mk('div','fenomes'),l1=mk('label',0,'Subtítulo da obra'),inp=mk('input'),l2=mk('div',0),chips=mk('div','chipsF tg');
  inp.value=n.sub;inp.placeholder='ex.: Que chegue a você';inp.oninput=()=>{n.sub=inp.value};l1.append(inp);l2.append(mk('span',0,'Também conhecida como'),chips);box.append(l1,l2);L.append(box);tagEd(chips,n.alt,'Digite outro nome e aperte Enter')});
 feI.forEach(id=>{const it=items.find(i=>i.id===id);if(it)row(L,it.title+' (avulso)',()=>{feI=feI.filter(x=>x!==id);drawFe()},'Tirar da franquia')});
 if(!L.children.length)L.append(mk('small',0,'Nenhuma obra: a franquia deixa de existir ao salvar.'));
 const R=$('#fe_rel');R.innerHTML='';
 feR.forEach(r=>{const nm=r[0]==='w'?r.slice(2):(items.find(i=>i.id===r.slice(2))?.title||'?')+' (avulso)';row(R,nm,()=>{feR=feR.filter(x=>x!==r);drawFe()},'Tirar dos relacionados')});
 if(!feR.length)R.append(mk('small',0,'Nenhum.'))}
const feFind=v=>items.filter(i=>i.series).map(workOf).find(x=>norm(x)===norm(v));
function feAdd(){const v=$('#fe_add').value.trim();if(!v)return;const w=feFind(v);
 if(!w){ui.alert('Não achei nenhuma obra chamada “'+v+'”. Escolha uma da lista de sugestões.');return}
 if(!feW.includes(w))feW.push(w);feR=feR.filter(x=>x!=='w:'+w);$('#fe_add').value='';drawFe()}
function feRAdd(){const v=$('#fe_radd').value.trim();if(!v)return;const w=feFind(v);
 if(!w){ui.alert('Não achei nenhuma obra chamada “'+v+'”. Escolha uma da lista de sugestões.');return}
 if(!feW.includes(w)&&!feR.includes('w:'+w))feR.push('w:'+w);$('#fe_radd').value='';drawFe()}
$('#fe_addb').onclick=feAdd;$('#fe_add').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();feAdd()}};
$('#fe_raddb').onclick=feRAdd;$('#fe_radd').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();feRAdd()}};
$('#fe_cx').onclick=()=>$('#fe').hidden=true;
$('#fe_del').onclick=()=>splitUni(feU);
$('#fe_imgb').onclick=()=>openFm(feU);
$('#fe_ok').onclick=async()=>{const u=feU,n=$('#fe_name').value.trim()||u,orig=uniWorks(u),origI=uniItems(u).filter(i=>!i.series),now=Date.now(),putI=it=>tx('items','readwrite',s=>s.put(it));
 for(const w of orig)if(!feW.includes(w))dropUni(w,u);
 for(const it of origI)if(!feI.includes(it.id)){it.universes=(it.universes||[]).filter(x=>x!==u);if(!it.universes.length)delete it.universes;it.updated=now,it.local=localMode();await putI(it)}
 for(const w of feW)if(!orig.includes(w))setMainU(w,u);
 for(const [w,v] of Object.entries(feN))if(feW.includes(w))setWorkNames(w,v.sub.trim(),v.alt);
 for(const w of Object.keys(works))if(wR(w).includes(u)&&!feR.includes('w:'+w))setWorkRel(w,wR(w).filter(x=>x!==u));
 for(const it of items.filter(i=>!i.series&&(i.related||[]).includes(u)&&!feR.includes('i:'+i.id))){it.related=it.related.filter(x=>x!==u);if(!it.related.length)delete it.related;it.updated=now,it.local=localMode();await putI(it)}
 for(const r of feR){if(r[0]==='w'){const w=r.slice(2);if(!wR(w).includes(u))setWorkRel(w,[...wR(w),u])}
  else{const it=items.find(i=>i.id===r.slice(2));if(it&&!(it.related||[]).includes(u)){it.related=[...(it.related||[]),u];it.updated=now,it.local=localMode();await putI(it)}}}
 if(n!==u)await applyRenameUni(u,n);
 $('#fe').hidden=true;gcEds();fixOrders();openUni=uniCount(n)>1?n:null;await saveMeta();render()};
/* ---------- completar dados (com confirmação) ---------- */
const toks=x=>norm(x).split(/[^a-z0-9]+/).filter(w=>w.length>2);
const fit=(txt,name)=>{const t=toks(name);if(!t.length)return 0;const n=norm(txt);return t.filter(w=>n.includes(w)).length/t.length};
async function anilist(s,a){
 const M='id title{romaji english native}synonyms volumes coverImage{extraLarge large}staff(perPage:2){edges{node{name{full}}}}',seen=new Set(),out=[],J=JSON.stringify;
 const run=async q=>{const r=await jf('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json'},body:J({query:q})});if(!r.ok)throw new Error('AniList: erro '+r.status);return (await r.json()).data};
 const push=(n,au)=>{if(!n||seen.has(n.id))return;seen.add(n.id);out.push({title:n.title.english||n.title.romaji,alt:n.title.romaji||'',names:[n.title.english,n.title.romaji,n.title.native,...(n.synonyms||[])].filter(Boolean),vols:n.volumes,cover:n.coverImage.extraLarge||n.coverImage.large,author:au||(n.staff?.edges||[]).map(e=>e.node.name.full).join(', ')})};
 if(s)(await run('{Page(perPage:5){media(search:'+J(s)+',type:MANGA){'+M+'}}}')).Page.media.forEach(n=>push(n));
 if(a)(await run('{Page(perPage:3){staff(search:'+J(a)+'){name{full}staffMedia(type:MANGA,perPage:25,sort:POPULARITY_DESC){nodes{'+M+'}}}}}')).Page.staff.forEach(p=>p.staffMedia.nodes.forEach(n=>push(n,p.name.full)));
 return out}
const coverUrls=c=>[...(c.bigs||(c.big?[c.big]:[])),c.isbn&&isbnOk(c.isbn)?'https://covers.openlibrary.org/b/isbn/'+c.isbn+'-L.jpg?default=false':'',c.thumb].filter(Boolean);
let imgErr='';
async function getImg(urls){for(const u of urls){for(let k=0;k<2;k++){try{const r=await xf(u);if(!r.ok){imgErr='HTTP '+r.status;break}const b=await r.blob();if(b.size>1500&&(!b.type||b.type.startsWith('image/')))return b;imgErr='arquivo inválido';break}catch(e){imgErr=e.message||'sem conexão'}}}return null}
async function useCover(c){const b=await getImg(coverUrls(c));
 if(b){try{const im=await loadImg(await toData(b));pending=shrink(im,0,0,im.naturalWidth,im.naturalHeight);showCover();return}catch(e){warn('capa baixada não pôde ser lida',e)}}
 pending=c.thumb||c.big;showCover()}
/* Chave da API do Google Livros (restrinja no Google Cloud ao Books API e aos seus endereços) */
const GKEY='AIzaSyBZlpnQJReWEidZC_imaMz-Lr1e9bVCb6w';
async function gb(q,{start=0,max=20,lang=''}={}){const u='https://www.googleapis.com/books/v1/volumes?maxResults='+max+'&startIndex='+start+'&country=BR&printType=books'+(lang?'&langRestrict='+lang:'')+'&q='+encodeURIComponent(q)+'&key='+GKEY;
 for(let k=0;k<2;k++){const r=await jf(u),j=await r.json().catch(()=>({error:{code:r.status||0}}));
  if(j.error){if(j.error.code===429&&k===0){await new Promise(z=>setTimeout(z,1500));continue}
   throw new Error(j.error.code===429?'limite do Google atingido (429)':'erro '+j.error.code+(j.error.message?' ('+String(j.error.message).slice(0,70)+')':''))}
  return j.items||[]}return[]}
const vi2c=(it,src)=>{const v=it.volumeInfo||{},l=v.imageLinks&&(v.imageLinks.thumbnail||v.imageLinks.smallThumbnail),th=l?l.replace('http:','https:').replace('&edge=curl',''):'',bigs=th?[4,3,2].map(z=>th.replace(/zoom=\d/,'zoom='+z)):[];
 return{gid:it.id,title:v.title||'',subtitle:v.subtitle||'',authors:(v.authors||[]).join(', '),publisher:v.publisher||'',year:(v.publishedDate||'').slice(0,4),date:v.publishedDate||'',isbn:(v.industryIdentifiers||[]).find(x=>x.type==='ISBN_13')?.identifier||'',thumb:th,big:bigs[0]||th,bigs,num:v.seriesInfo?.bookDisplayNumber,src}};
const isbnOk=s=>{s=(s||'').replace(/[^0-9Xx]/g,'').toUpperCase();let t=0;
 if(/^\d{13}$/.test(s)){for(let i=0;i<12;i++)t+=+s[i]*(i%2?3:1);return (10-t%10)%10===+s[12]}
 if(/^\d{9}[\dX]$/.test(s)){for(let i=0;i<10;i++)t+=(10-i)*(s[i]==='X'?10:+s[i]);return t%11===0}
 return false};
const brasil=async isbn=>{if(!isbnOk(isbn))return[];const r=await jf('https://brasilapi.com.br/api/isbn/v1/'+isbn);if(r.status===404||r.status===400)return[];if(!r.ok)throw new Error('erro '+r.status);const j=await r.json(),cv=(j.cover_url||'').replace('http:','https:');
 return[{title:j.title||'',subtitle:j.subtitle||'',authors:(j.authors||[]).join(', '),publisher:j.publisher||'',year:j.year||'',isbn:j.isbn||isbn,thumb:cv,big:cv,src:'BrasilAPI'}]};
function score(c,o){if(c.direct)return 0;let s=fit(c.title+' '+c.subtitle,o.name)*3;
 if(o.vol!==''&&o.vol!=null){const cv=ent(c).vol;if(cv===+o.vol)s+=2.5;else if(cv!=null)s-=4;else s-=.3}
 {const bk=ent(c).bk;if(bk&&bk!==nkey(o.name))s-=.6}
 if(o.aut&&c.authors&&fit(c.authors,o.aut)>=.5)s+=1;
 if(o.pub&&c.publisher&&norm(c.publisher).includes(norm(o.pub).split(' ')[0]))s+=1;
 if(o.isbn&&c.isbn===o.isbn)s+=4;if(c.isbn)s+=.2;if(c.thumb)s+=.2;if(c.orig)s-=.5;return s}
async function searchBooks(o){
 const {isbn,aut,pub,name}=o,vol=o.vol??'',okI=isbn.length===10||isbn.length===13,base=(name+(vol!==''?' '+vol:'')).trim(),st=[];let cands=[];
 const run=async(src,fn)=>{try{const r=await fn();st.push({src,n:r.length});cands.push(...r)}catch(e){st.push({src,err:e.message||'sem resposta'})}};
 const jobs=[];
 if(okI)jobs.push(run('BrasilAPI',()=>brasil(isbn)));
 jobs.push(run('Google Livros',async()=>{const qs=[];if(okI)qs.push('isbn:'+isbn);
  if(aut)qs.push('intitle:"'+name+'" inauthor:"'+aut+'"'+(pub?' inpublisher:"'+pub+'"':''));
  qs.push(base+(aut?' '+aut:''));if(aut)qs.push(base);
  const out=[];let err=null;for(const q of qs){try{out.push(...(await gb(q)).map(x=>vi2c(x,'Google Livros')))}catch(e){err=e}}
  if(!out.length&&err)throw err;return out}));
 jobs.push(run('Open Library',async()=>{const F='&limit=15&fields=title,subtitle,cover_i,isbn,publisher,author_name,first_publish_year',qs=[];
  if(okI)qs.push('isbn='+isbn);qs.push('q='+encodeURIComponent(base+(aut?' '+aut:'')));if(aut)qs.push('title='+encodeURIComponent(name)+'&author='+encodeURIComponent(aut));
  const out=[];for(const q of qs){try{((await (await jf('https://openlibrary.org/search.json?'+q+F)).json()).docs||[]).forEach(d=>{const ps=d.publisher||[];
   out.push({title:d.title||'',subtitle:d.subtitle||'',authors:(d.author_name||[]).slice(0,2).join(', '),publisher:(pub&&ps.find(p=>norm(p).includes(norm(pub).split(' ')[0])))||ps[0]||'',year:d.first_publish_year||'',isbn:(d.isbn||[]).find(x=>x.length===13)||'',
    thumb:d.cover_i?'https://covers.openlibrary.org/b/id/'+d.cover_i+'-M.jpg':'',big:d.cover_i?'https://covers.openlibrary.org/b/id/'+d.cover_i+'-L.jpg':'',src:'Open Library'})})}catch{}}return out}));
 if(o.type==='Mangá')jobs.push(run('AniList',async()=>(await anilist(name,aut)).map(c=>({title:c.title,subtitle:'',authors:c.author,publisher:'',year:'',isbn:'',thumb:c.cover,big:c.cover,src:'AniList (obra original)',vols:c.vols,orig:true}))));
 await Promise.all(jobs);
 if(okI)cands.push({title:'Capa pelo ISBN',subtitle:'',authors:'',publisher:'',year:'',isbn,thumb:'https://covers.openlibrary.org/b/isbn/'+isbn+'-M.jpg?default=false',big:'https://covers.openlibrary.org/b/isbn/'+isbn+'-L.jpg?default=false',src:'Open Library (ISBN)',direct:true});
 const rate=()=>cands.forEach(c=>{if(c.score==null)c.score=score(c,{name,vol,aut,pub,isbn})});rate();
 if(!okI){const top=cands.filter(c=>c.isbn&&!c.orig).sort((a,b)=>b.score-a.score)[0];if(top&&top.score>=2.2)await run('BrasilAPI',()=>brasil(top.isbn));rate()}
 const m=new Map();
 for(const c of cands){const k=c.direct?'d'+c.isbn:c.isbn||norm(c.title+c.publisher),e=m.get(k);if(!e){m.set(k,c);continue}
  const pri=c.src==='BrasilAPI';for(const f of ['subtitle','authors','publisher','year','thumb','big'])if(c[f]&&(pri||!e[f]))e[f]=c[f];
  if(!e.src.includes(c.src))e.src+=' + '+c.src;e.score=Math.max(e.score,c.score)}
 cands=[...m.values()].sort((a,b)=>b.score-a.score);return{cands,st}}
const formInfo=()=>{const t=$('#f_title').value.trim();
 return{isbn:$('#f_isbn').value.replace(/[^0-9Xx]/g,'').toUpperCase(),name:t,vol:$('#f_vol').value,aut:$('#f_aut').value.trim().split(/[&,\/]| e /)[0].trim(),pub:$('#f_pub').value.trim(),type:$('#f_type').value}};
function fieldRows(c){const rows=[],Em=id=>!$(id).value.trim(),s=curEd(),v=$('#f_vol').value;
 const add=(id,label,val,src)=>{val=val==null?'':String(val).trim();if(val&&Em(id)&&!rows.some(r=>r.id===id))rows.push({id,label,val,src})};
 if(s){const p=seriesPreset(s,v===''?null:+v);add('#f_aut','Autor(a)',p.author,'outros volumes');add('#f_pub','Editora',p.publisher,'outros volumes');
  add('#f_sub','Subtítulo',edOf(s).titles?.[(+v)-1],'lista da edição');add('#f_tot','Total de volumes',edOf(s).total,'edição')}
 if(c){add('#f_sub','Subtítulo',c.subtitle,c.src);add('#f_aut','Autor(a)',c.authors,c.src);add('#f_pub','Editora',c.publisher,c.src);add('#f_isbn','ISBN',c.isbn,c.src);add('#f_title','Título',c.title,c.src);
  if(c.vols)add('#f_tot','Total de volumes (original)',c.vols,c.src);
  if(c.big&&!pending)rows.push({cover:c.big,thumb:c.thumb,cand:c,label:'Capa',val:'',src:c.src})}
 return rows}
$('#s_cx').onclick=()=>$('#sug').hidden=true;
$('#b_fill').onclick=async()=>{
 const L=$('#s_list'),M=$('#s_msg'),S=$('#s_st'),info=formInfo();L.innerHTML='';S.textContent='';$('#sug').hidden=false;
 if(!info.name&&!info.isbn){M.textContent='Preencha pelo menos o título, a edição ou o ISBN, pra eu ter o que procurar.';$('#s_ok').onclick=()=>$('#sug').hidden=true;return}
 M.textContent='Procurando em Google Livros, Open Library, BrasilAPI'+(info.type==='Mangá'?' e AniList':'')+'…';
 const {cands:all,st}=await searchBooks(info),cands=all.filter(c=>!c.direct).slice(0,6);
 let sel=cands.length&&cands[0].score>=2.2?0:-1,rows=[];
 const draw=()=>{L.innerHTML='';$('#s_col').hidden=sel<0;
  if(cands.length){L.append(mk('div','sub','Resultados mais prováveis'));
   cands.forEach((c,i)=>{const r=mk('label','cand'+(i===sel?' on':'')),rb=document.createElement('input');rb.type='radio';rb.name='cand';rb.checked=i===sel;rb.onchange=()=>{sel=i;draw()};
    const im=document.createElement('img');im.alt='';if(c.thumb){im.src=c.thumb;im.onerror=()=>im.remove()}
    const tx=mk('div');tx.append(mk('b',0,c.title+(c.subtitle?' — '+c.subtitle:'')),mk('small',0,[c.authors,c.publisher,c.year,c.isbn,c.src].filter(Boolean).join(' · ')));
    r.append(rb,im,tx);L.append(r)})}
  rows=fieldRows(sel>=0?cands[sel]:null);
  if(rows.length){L.append(mk('div','sub','O que preencher (só o que está vazio)'));
   rows.forEach(o=>{const r=mk('div','sg'),c=document.createElement('input');c.type='checkbox';c.checked=true;o.cb=c;const bx=mk('div');
    bx.append(mk('b',0,o.label+(o.val?': ':'')),document.createTextNode(o.val),mk('small',0,' · '+o.src));r.append(c);
    if(o.cover){const im=document.createElement('img');im.src=o.thumb||o.cover;im.alt='';r.append(im)}r.append(bx);L.append(r)})}
  else L.append(mk('div','sub','Nada vazio pra preencher com esse resultado'))};
 M.textContent=cands.length?(sel>=0?'Achei o mais provável. Confira antes de aplicar.':'Nenhum resultado parece bater com certeza. Se algum servir, escolha-o abaixo.'):'Não achei nada com esses dados.';
 S.textContent=st.map(s=>s.src+': '+(s.err?'erro: '+s.err:s.n+' resultado'+(s.n===1?'':'s'))).join(' · ')+(st.some(s=>/429/.test(s.err||''))?'\nO Google atingiu o limite de buscas por agora. Tente de novo daqui a pouco.':'');
 draw();
 const apply=async()=>{$('#sug').hidden=true;
  for(const o of rows)if(o.cb.checked){if(o.cover)await useCover(o.cand);else $(o.id).value=o.val}
  touch();updNav()};
 $('#s_ok').onclick=apply;
 $('#s_col').onclick=async()=>{if(sel<0)return;const c=cands[sel];await apply();bulkFromForm(c)}};
let fLib=false;   /* cadastro manual em “Biblioteca” */
const syncOwn=()=>[...$('#ownseg').children].forEach(b=>b.classList.toggle('on',b.dataset.v===($('#f_own').checked?'1':fLib?'2':'0')));
$('#ownseg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('#f_own').checked=b.dataset.v==='1';fLib=b.dataset.v==='2';syncOwn();$('#f_own').dispatchEvent(new Event('change',{bubbles:true}))});

/* ---------- buscar na internet e montar coleções inteiras ---------- */
const nkey=s=>norm(s).replace(/[^a-z0-9]+/g,' ').trim();
const VOLRX=/(?:\b(?:vol(?:ume)?|tomo|livro|parte|n[º°o]|v)\s*\.?\s*|#\s*)0*(\d{1,3})\b/i;
const cutE=s=>s.replace(/[\s,:;\-–—(\[]+$/,'').trim(),cutS=s=>s.replace(/^[\s,:;\-–—.)\]]+/,'').trim();
const SPECIAL=/edi[cç][aã]o|big|kanzenban|deluxe|omnibus|black|box|especial|perfect|\d\s*em\s*1/i;
function splitVol(title){const t=(title||'').replace(/\(\s*\d{4}\s*\)/g,' ').trim();let m=t.match(VOLRX);
 if(m)return{vol:+m[1],base:cutE(t.slice(0,m.index)),rest:cutS(t.slice(m.index+m[0].length))};
 m=t.match(/^(.*?)[\s,:\-–]+0*(\d{1,3})\s*$/);
 if(m&&!/\bem$/i.test(m[1].trim()))return{vol:+m[2],base:cutE(m[1]),rest:''};
 return{vol:null,base:t,rest:''}}
function ent(c){if(c.bk!=null)return c;const p=splitVol(c.title);
 c.vol=/^\d{1,3}$/.test(c.num||'')?+c.num:p.vol;c.base=p.base;c.rest=p.rest;c.bk=nkey(p.base);c.pk=nkey(c.publisher).split(' ')[0]||'';return c}
/* agrupa os resultados em "edições": mesma obra + mesma editora */
function mkGroups(cands,q,loose){const qk=nkey(q),m=new Map();
 for(const c of cands){ent(c);let k,name,num=false;
  if(c.vol!=null&&fit(c.base,q)>=.99){k='n|'+c.bk+'|'+c.pk;name=c.base;num=true}
  else if(loose||(c.vol==null&&fit(c.title+' '+c.subtitle,q)>=.99)){k='u|'+qk+'|'+c.pk+'|'+nkey((c.authors||'').split(',')[0]);name=q.trim()}
  else continue;
  let g=m.get(k);if(!g)m.set(k,g={k,name,numbered:num,loose:!num&&!!loose,bk:c.bk,pk:c.pk,publisher:c.publisher,authors:c.authors,members:[]});
  g.members.push(c)}
 return[...m.values()].map(g=>{const vs=g.members.filter(x=>x.vol!=null).map(x=>x.vol),th=g.members.filter(x=>x.thumb).sort((a,b)=>(a.vol??1e9)-(b.vol??1e9))[0];
  g.n=g.numbered?new Set(vs).size:g.members.length;g.max=vs.length?Math.max(...vs):0;g.cover=th?.thumb||'';
  g.score=fit(g.name,q)*2+(nkey(g.name)===qk?2:0)+(vs.includes(1)?1:0)+Math.min(g.n,30)/30+(g.cover?.3:0);return g}).sort((a,b)=>b.score-a.score)}
const groupFromSeed=ref=>{const c=ent(ref.seed);return{numbered:c.vol!=null,name:ref.name,bk:c.bk,pk:c.pk,publisher:c.publisher,authors:c.authors,members:[c]}};
/* busca todos os volumes de uma edição */
async function fetchVolumes(g){
 const pool=new Map(),clean=x=>String(x||'').replace(/"/g,''),au=clean((g.authors||'').split(',')[0]).trim(),base=clean(g.numbered?g.members[0].base:g.name);
 g.members.forEach(c=>pool.set(c.gid,c));
 const q=((g.loose&&(au||g.publisher))?'':'intitle:"'+base+'"')+(!g.numbered&&au?' inauthor:"'+au+'"':'')+(g.publisher?' inpublisher:"'+clean(g.publisher)+'"':'');
 let err=null;
 for(let p=0;p<5;p++){let it;try{it=await gb(q,{start:p*40,max:40,lang:'pt'})}catch(e){err=e;break}
  it.forEach(x=>{if(!pool.has(x.id))pool.set(x.id,vi2c(x,'Google Livros'))});if(it.length<40)break}
 const ok=c=>{ent(c);if(g.pk&&c.pk!==g.pk)return false;
  return g.numbered?(c.vol!=null&&c.bk===g.bk):((g.loose||c.vol==null)&&(g.loose||fit(c.title+' '+c.subtitle,g.name)>=.99)&&(!au||!c.authors||nkey(c.authors).includes(nkey(au).split(' ')[0])))};
 const all=[...pool.values()].filter(ok);
 if(!all.length&&err)throw err;
 if(g.numbered){const best=new Map(),sc=c=>(c.thumb?2:0)+(c.isbn?1:0);
  all.forEach(c=>{const b=best.get(c.vol);if(!b||sc(c)>sc(b))best.set(c.vol,c)});
  return{numbered:true,list:[...best.values()].sort((a,b)=>a.vol-b.vol)}}
 const seen=new Set(),u=all.filter(c=>{const k=nkey(c.title);if(seen.has(k))return false;seen.add(k);return true})
  .sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')||a.title.localeCompare(b.title,'pt'));
 /* o número do volume vem da lista de títulos da coleção; só o que não bater é numerado pela data (e fica marcado como incerto) */
 const known=(meta[g.edKey||'']?.titles||[]).map(nkey),used=new Set(),res=u.map(c=>{const ck=nkey(c.title),sk=nkey(c.subtitle),k=known.findIndex((t,i)=>t&&!used.has(i)&&(ck===t||sk===t||ck.includes(t)||sk.includes(t)));
  if(k>=0){used.add(k);return{...c,vol:k+1}}return{...c,vol:null,fuzzy:known.some(Boolean)}});
 let nx=0;res.filter(c=>c.vol==null).forEach(c=>{while(used.has(nx))nx++;used.add(nx);c.vol=nx+1});
 return{numbered:false,list:res.sort((a,b)=>a.vol-b.vol)}}
async function aniInfo(name){try{return (await anilist(name,'')).find(a=>(a.names||[]).some(n=>fit(n,name)>=.99&&fit(name,n)>=.99))||null}catch{return null}}

/* ----- janela "buscar na internet" ----- */
let webCtx=null,webTok=0,wRows=[],webTitle='';
/* esconde "Selecionar todas" e "Adicionar…" (só existem quando há várias edições para escolher) */
/* etapa em que a adição está (texto + barra), para não parecer travado */
function prog(k,txt,d,t){const el=k==='w'?$('#w_msg'):$('#col_m'),bar=k==='w'?$('#w_pg'):$('#col_pg');el.textContent=txt+(t?' '+d+' de '+t:'');if(bar){bar.hidden=false;if(t){bar.max=t;bar.value=d}else bar.removeAttribute('value')}}
const progEnd=k=>{const b=k==='w'?$('#w_pg'):$('#col_pg');if(b)b.hidden=true};
const wClear=()=>{wRows=[];$('#w_all').hidden=true;$('#w_add').hidden=true};
/* qualquer resultado (BlogBBM, Comic Vine, Google Livros, MangaDex) pode ser marcado; “Adicionar” junta tudo que foi marcado numa só obra */
function wUpd(){const n=wRows.filter(r=>r.cb.checked).length,go=$('#w_add'),all=$('#w_all');wRows.forEach(r=>{r.row.classList.toggle('sel',r.cb.checked);r.row.setAttribute('aria-pressed',r.cb.checked?'true':'false')});
 go.hidden=!wRows.length;all.hidden=wRows.length<2;go.disabled=!n;
 go.textContent=n?'Adicionar '+n+(n===1?' edição marcada':' edições marcadas'):'Toque nas edições para marcar';all.textContent=wRows.every(r=>r.cb.checked)?'Limpar seleção':'Selecionar todas'}
/* clicar numa edição só marca (borda destacada); quem confirma é o botão azul */
function wReg(row,job){if(webCtx)return;const fn=row.onclick,cb={checked:false};row.setAttribute('role','button');row.tabIndex=0;
 const tg=()=>{cb.checked=!cb.checked;wUpd()};row.onclick=tg;row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}};
 wRows.push({cb,job,row,fn});wUpd()}
$('#w_all').onclick=()=>{const on=wRows.some(r=>!r.cb.checked);wRows.forEach(r=>r.cb.checked=on);wUpd()};
$('#w_add').onclick=()=>{const sel=wRows.filter(r=>r.cb.checked);if(sel.length===1&&sel[0].fn)sel[0].fn();else addMulti(sel.map(r=>r.job),$('#w_t').value)};
let newEdWork=null; /* obra à qual a edição achada na internet deve ser ligada (vindo de “Nova edição”) */
function openWeb(ctx,forWork){webCtx=ctx||null;newEdWork=forWork||null;
 $('#w_h').textContent=ctx?'Buscar dados de “'+ctx.work+(ctx.ed&&ctx.ed!==DEFED?' · '+ctx.ed:'')+'”':'Buscar na internet e adicionar';
 $('#w_hint').textContent=ctx?'Escolha a edição que você tem. Os volumes que faltam entram como “não tenho” e, nos que você já tem, só o que está vazio é preenchido.'
  :'Digite o nome da obra ou cole o link de uma página com as capas (BlogBBM, Comic Vine…). A edição inteira entra na sua lista de desejos.';
 if(newEdWork)$('#w_h').textContent='Nova edição de “'+newEdWork+'” na internet';$('#w_manual').hidden=!!ctx||!!newEdWork;wClear();$('#w_list').innerHTML='';$('#w_msg').textContent='';$('#w_st').textContent='';
 const okT=v=>v&&[...$('#w_t').options].some(o=>o.value===v),lt=okT(ls.get('estante.wt'))?ls.get('estante.wt'):(okT(filter)?filter:'Livro');
 $('#w_q').value=ctx?.q||'';wqx();$('#w_back').hidden=!newEdWork;$('#w_t').value=ctx?.type||lt;$('#web').hidden=false;
 if(ctx)webSearch();else $('#w_q').focus()}
function wrCard(img,title,sub,fn){const d=mk('div','wr'),i=document.createElement('img');i.alt='';if(img){i.src=img;i.onerror=()=>i.remove()}
 const t=mk('div');t.append(mk('b',0,title),mk('small',0,sub));d.append(i,t);d.onclick=fn;return d}
async function webSearch(){
 const raw=$('#w_q').value.trim(),q=raw.replace(/"/g,''),type=$('#w_t').value,L=$('#w_list'),M=$('#w_msg'),S=$('#w_st');
 if(!q){M.textContent='Digite o nome da obra ou cole o link de uma página com as capas.';return}
 wClear();
 /* se o que foi digitado é um endereço, lê as capas da página em vez de buscar pelo nome */
 if(/^(https?:\/\/|www\.)\S+$/i.test(raw)){const u=linkOk(/^www\./i.test(raw)?'https://'+raw:raw);
  if(!u){M.textContent='Esse endereço não parece válido. Cole o link completo da página.';return}
  $('#w_go').disabled=true;try{await bbmPick(u)}finally{$('#w_go').disabled=false}return}

 L.innerHTML='';S.textContent='';M.textContent='Buscando…';$('#w_go').disabled=true;
 const st=[],run=async(src,fn)=>{try{const r=await fn();st.push({src,n:r.length});return r}catch(e){st.push({src,err:e.message||'sem resposta'});return[]}};
 let gres,ares,bres=[],mres=[],cres=[];
 try{[gres,ares,bres,mres,cres]=await Promise.all([
  run('Google Livros',async()=>{const out=new Map();let err=null;
   for(const [qq,pg] of [['intitle:"'+q+'"',0],['intitle:"'+q+'"',1],[q,0]]){
    if(pg===1&&out.size<40)continue;
    try{(await gb(qq,{start:pg*40,max:40,lang:'pt'})).forEach(x=>{if(!out.has(x.id))out.set(x.id,vi2c(x,'Google Livros'))})}catch(e){err=e}}
   if(!out.size&&err)throw err;return[...out.values()]}),
  type==='Mangá'?run('AniList',()=>anilist(q,'')):[],
  type==='Mangá'?bbmSearch(q):[],
  type==='Mangá'?run('MangaDex',()=>mdSearch(q)):[],
  (type==='Mangá'||type==='Quadrinho')&&srv&&cvKey()?run('Comic Vine',()=>cvSearch(q)):[]])}
 finally{$('#w_go').disabled=false}
 let groups=mkGroups(gres,q).slice(0,8),loose=false;if(!groups.length&&gres.length){groups=mkGroups(gres,q,true).slice(0,6);loose=groups.length>0}
 const ani=ares.filter(a=>(a.names||[]).some(n=>fit(n,q)>=.99)).slice(0,3);
 M.textContent=groups.length?(loose?'Nenhum título bateu com o nome exato, mas o Google Livros devolveu estes. Escolha o que for da sua edição (confira editora e capa):':'Escolha a edição certa (confira a editora e a capa):'):(ani.length?'Não achei edições brasileiras. Dá pra usar os dados da obra original abaixo.':(bres.length?'Escolha a edição nas capas do BlogBBM abaixo:':(newEdWork?'Não achei nada. Confira o nome, ou volte e preencha a edição à mão.':'Não achei nada. Confira o nome ou use “Cadastrar manualmente”.')));
 /* uma caixa por fonte; em mangá o BlogBBM vem primeiro e o Comic Vine em segundo */
 webTitle=bres.length?(bres.find(b=>fit(b.title,q)>=.99)||bres[0]).title:q;
 const isM=type==='Mangá',tok=++webTok,bx=()=>document.createElement('div'),boxB=bx(),boxC=bx(),boxG=bx(),boxA=bx(),boxD=bx();
 (isM?[boxB,boxC,boxG,boxA,boxD]:[boxG,boxA,boxB,boxD,boxC]).forEach(b=>L.append(b));
 if(bres.length){const main=bres.find(b=>fit(b.title,q)>=.99)||bres[0],rest=bres.filter(b=>b!==main).slice(0,3);
  const setsBox=bx(),restBox=bx(),ld=mk('small',0,'Carregando as edições do BlogBBM…');
  boxB.append(mk('div','sub','Capas do BlogBBM (blogbbm.com) · '+main.title),ld,setsBox,restBox);
  rest.forEach(b=>restBox.append(wrCard('',b.title,'Outra página do BlogBBM',()=>bbmPick(b.url))));
  bbmLoad(main.url).then(d=>{if(tok!==webTok)return;ld.remove();showSets(d,type,setsBox,true)})
   .catch(e=>{if(tok!==webTok)return;ld.textContent='Não consegui ler a página do BlogBBM: '+(e.message||'sem resposta')+'.'})}
 if(cres.length){boxC.append(mk('div','sub','Comic Vine'));cres.slice(0,6).forEach(c=>{const row=wrCard(c.cover,c.title,c.sub,()=>cvPick(c.id,type));
  wReg(row,{name:c.title,load:async()=>{const d=await cvVolume(c.id),pn=d.v.publisher?.name||'';return{label:(pn||'Comic Vine')+(d.v.start_year?' ('+d.v.start_year+')':''),pub:pn,aut:'',list:d.list}}});boxC.append(row)})}
 else if((type==='Mangá'||type==='Quadrinho')&&srv&&!cvKey())boxC.append(mk('div','sub','Comic Vine: cole o link da série no campo de busca (a chave gratuita é pedida uma vez).'));
 if(groups.length&&isM)boxG.append(mk('div','sub','Google Livros'));
 groups.forEach(g=>{const row=wrCard(g.cover,g.name,[g.publisher,g.authors,g.n+(g.n===1?' volume':' volumes')+' encontrado'+(g.n===1?'':'s')+(g.max>1?' (até o '+g.max+')':'')].filter(Boolean).join(' · '),()=>openBulk({edKey:webCtx?.edKey,edl:webCtx?.ed,name:webCtx?.work||g.name,type,pub:g.publisher||webCtx?.pub||'',aut:webCtx?.aut||g.authors||'',group:g,fill:!!webCtx,fromWeb:true}));
  wReg(row,{name:g.name+(g.publisher?' · '+g.publisher:''),load:async()=>{g.series=g.name;g.edKey=null;const v=await fetchVolumes(g);
   return{label:g.publisher||DEFED,pub:g.publisher||'',aut:g.authors||'',list:v.list.map(c=>({vol:c.vol,thumb:c.thumb,big:c.big,bigs:c.bigs,isbn:c.isbn||'',subtitle:c.subtitle||(v.numbered?'':subOf(c.title,g.name)||'')}))}}});boxG.append(row)});
 if(ani.length){boxA.append(mk('div','sub','Obra original (AniList)'));
  ani.forEach(a=>boxA.append(wrCard(a.cover,a.title,[a.author,a.vols?a.vols+' volumes no original':''].filter(Boolean).join(' · '),()=>openBulk({edKey:webCtx?.edKey,edl:webCtx?.ed,name:webCtx?.work||a.title,type,pub:webCtx?.pub||'',aut:webCtx?.aut||a.author,ani:a,fill:!!webCtx,fromWeb:true}))))}
 if(mres.length){boxD.append(mk('div','sub','MangaDex (capa de cada volume, em geral da edição original)'));
  mres.slice(0,4).forEach(m=>{const row=wrCard(m.cover,m.title,[m.author,'Capas de cada volume'].filter(Boolean).join(' · '),()=>mdPick(m,type));
  wReg(row,{name:m.title,load:async()=>({label:'MangaDex',pub:'',aut:m.author||'',list:await mdCovers(m.id)})});boxD.append(row)})}
 S.textContent=st.map(s=>s.src+': '+(s.err?'erro: '+s.err:s.n+' resultado'+(s.n===1?'':'s'))).join(' · ')}
$('#w_go').onclick=webSearch;$('#w_q').onkeydown=e=>{if(e.key==='Enter')webSearch()};
$('#w_cx').onclick=()=>{$('#web').hidden=true;newEdWork=null};
/* vindo de “Nova edição”: volta para o formulário, com tudo que já estava preenchido */
$('#w_back').onclick=()=>{$('#web').hidden=true;newEdWork=null;$('#cm').hidden=false};
/* X que limpa o campo de busca */
const wqx=()=>{$('#w_qx').hidden=!$('#w_q').value};
$('#w_q').addEventListener('input',wqx);
$('#w_qx').onclick=()=>{$('#w_q').value='';wqx();$('#w_q').focus()};
$('#w_t').addEventListener('change',()=>ls.set('estante.wt',$('#w_t').value));
$('#w_manual').onclick=()=>{$('#web').hidden=true;openForm(null,{type:$('#w_t').value,title:$('#w_q').value.trim(),fromWeb:1})};
$('#b_back').onclick=()=>{$('#modal').hidden=true;$('#web').hidden=false;$('#w_q').focus()};

/* ----- pré-visualização e criação da edição ----- */
let bulk=null;
const suggestEd=(w,pub)=>{const es=edsOf(w);return es.length?(es.length+1)+'ª edição':(pub||DEFED)};
/* edição que o nome + edição digitados já designam (ou null se for nova) */
function bulkEd(){const w=$('#col_name').value.trim(),l=normEd($('#col_ed').value);if(!w)return null;const es=edsOf(w);
 return l?(es.find(k=>norm(edName(k))===norm(l))||null):((bulk&&bulk.ref.fill&&bulk.ref.edKey)||(es.length===1?es[0]:null))}
const subOf=(t,w)=>{let r=(t||'').trim();const m=r.match(new RegExp('^'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*[-–—:,]?\\s*','i'));if(m)r=r.slice(m[0].length).trim();return r};
async function openBulk(ref){
 bulk={ref,rows:[],numbered:true};const ek=ref.edKey||null;
 $('#web').hidden=true;$('#col').hidden=false;$('#col_form').hidden=true;$('#col_ok').disabled=true;$('#col_list').innerHTML='';$('#col_sum').textContent='';
 $('#col_h').textContent=ref.fill?'Completar “'+(ek?edFull(ek):ref.name)+'”':'Edição encontrada';
 $('#col_back').hidden=!ref.fromWeb;$('#col_bbm').value='';$('#col_bbmsel').hidden=true;
 prog('c','Buscando todos os volumes…');
 try{
  let list,numbered=true,ani=ref.ani||null;
  if(ref.list){list=ref.list}
  else if(ref.bbm){list=ref.bbm.set.urls.map((u,i)=>{const v=ref.bbm.set.vols?ref.bbm.set.vols[i]:i+1;return{vol:v,title:ref.name+' '+v,subtitle:'',isbn:'',thumb:u,bigs:[bbmBig(u),u],authors:ref.aut||''}})}
  else if(ref.ani){list=[{vol:1,title:ref.name+' 1',subtitle:'',isbn:'',thumb:ref.ani.cover,bigs:[ref.ani.cover],authors:ref.ani.author}]}
  else{const g=ref.group||groupFromSeed(ref);g.series=ref.name;g.edKey=ek;const [v,a]=await Promise.all([fetchVolumes(g),ref.type==='Mangá'?aniInfo(ref.name):null]);list=v.list;numbered=v.numbered;ani=a}
  if(!list.length){progEnd('c');$('#col_m').textContent='Não achei os volumes dessa edição. Volte e tente outra, ou cadastre manualmente.';return}
  bulk.numbered=numbered;
  const found=Math.max(0,...list.map(e=>e.vol)),old=ek?(edOf(ek).total||0):0;let tot=found,note='';
  if(ani?.vols&&ani.vols>found&&!SPECIAL.test(ref.name)){tot=ani.vols;note=' O AniList informa '+ani.vols+' volumes na obra original; usei esse número (você pode mudar).'}
  else if(ani?.vols&&found&&ani.vols!==found)note=' (O AniList informa '+ani.vols+' no original.)';
  tot=Math.max(tot,old);
  const aut=ref.aut||mode(list.map(e=>e.authors))||ani?.author||'';
  const nmW=(!ref.fill&&newEdWork)||ref.name;$('#col_name').value=nmW;$('#col_name').readOnly=!!ref.fill;$('#col_ed').value=ek?edName(ek):(ref.edl||suggestEd(nmW,ref.pub));$('#col_ed').readOnly=!!ref.fill;
  $('#col_type').value=ref.type;$('#col_aut').value=aut;$('#col_pub').value=ref.pub||'';$('#col_tot').value=tot||'';
  bulk.src=ref.src||(ek&&edOf(ek).src)||null;
  bSt={main:wU(ref.name)[0]||ref.name,rel:[...wR(ref.name)]};bAuto=wU(ref.name).length?'':ref.name;$('#col_uniw').hidden=!!ref.fill;drawBU();
  $('#col_wsub').value=wk(ref.name).sub||'';bAlt=[...wAlt(ref.name)];tagEd($('#col_alt'),bAlt,'Digite outro nome e aperte Enter');
  setOwn(srv||maint?'2':'0');$('#col_own').hidden=!!ref.fill;$('#col_over').hidden=!ref.fill;$('#col_ovc').checked=false;
  bulk.rows=list.map(c=>({e:{fuzzy:c.fuzzy,vol:c.vol,title:c.title,subtitle:c.subtitle||c.rest||'',isbn:c.isbn||'',thumb:c.thumb,big:c.big,bigs:c.bigs,authors:c.authors}}));
  $('#col_m').textContent='Achei '+list.length+(list.length===1?' volume':' volumes')+' (até o '+found+').'+note+' Confira e desmarque o que não for da sua edição.'+(list.some(c=>c.fuzzy)?' Os “nº incerto” não bateram com os títulos da edição: confira o número antes de marcar.':'');
  progEnd('c');$('#col_form').hidden=false;drawRows();$('#col_ok').disabled=false;
 }catch(e){progEnd('c');$('#col_m').textContent='Não consegui buscar os volumes: '+(e.message||'sem resposta')+'. Tente de novo daqui a pouco.'}}
let bSt={main:'',rel:[]},bAuto='';
const drawBU=()=>drawUR($('#b_main'),$('#b_rel'),bSt,()=>$('#col_name').value.trim()||'esta obra');
/* a franquia acompanha o título enquanto você não mexer nela */
$('#col_name').addEventListener('input',()=>{const n=$('#col_name').value.trim();if(bAuto&&bSt.main===bAuto){bSt.main=n;bAuto=n;drawBU()}});
function setOwn(v){[...$('#col_own').children].forEach(b=>b.classList.toggle('on',b.dataset.v===v))}
$('#col_own').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setOwn(b.dataset.v)});
function drawRows(){const name=$('#col_name').value.trim(),L=$('#col_list');L.innerHTML='';fillEdList(name);const ek=bulkEd();
 bulk.rows.forEach(r=>{const e=r.e,ex=ek?items.find(i=>i.series===ek&&i.volume===e.vol):null,needs=!ex||$('#col_ovc').checked||!ex.cover||(!ex.subtitle&&!!e.subtitle)||(!ex.isbn&&!!e.isbn);
  if(!r.touched)r.on=needs&&!e.fuzzy;r.ex=ex;
  const lb=mk('label','vr'),cb=document.createElement('input');cb.type='checkbox';cb.checked=!!r.on;cb.onchange=()=>{r.on=cb.checked;r.touched=true;sumRows()};
  const im=document.createElement('img');im.alt='';im.loading='lazy';if(e.thumb){im.src=e.thumb;im.onerror=()=>im.remove()}
  const tx=mk('div');tx.append(mk('b',0,'Vol. '+e.vol),document.createTextNode(' '),mk('span','tag',(e.fuzzy?'nº incerto · ':'')+(!ex?'novo':needs?($('#col_ovc').checked?'já existe · substituir':'já existe · completar'):'já completo')));
  const sb=e.subtitle||(bulk.numbered?'':subOf(e.title,name)||e.title);if(sb)tx.append(mk('small',0,sb));
  lb.append(cb,im,tx);L.append(lb)});sumRows()}
function sumRows(){const on=bulk.rows.filter(r=>r.on),n=on.filter(r=>!r.ex).length,f=on.filter(r=>r.ex).length;
 $('#col_sum').textContent=n+' volume(s) novo(s)'+(f?' · '+f+($('#col_ovc').checked?' já cadastrado(s) a substituir':' já cadastrado(s) a completar'):'');$('#col_ok').textContent=bulk.ref.fill?'Aplicar':'Adicionar à estante'}
$('#col_ovc').onchange=()=>{bulk.rows.forEach(r=>r.touched=false);drawRows()};
$('#col_name').oninput=drawRows;$('#col_ed').oninput=drawRows;$('#col_ed').onchange=()=>{$('#col_ed').value=normEd($('#col_ed').value);drawRows()};
$('#col_tg').onclick=()=>{const all=bulk.rows.every(r=>r.on);bulk.rows.forEach(r=>{r.on=!all;r.touched=true});drawRows()};
$('#col_back').onclick=()=>{$('#col').hidden=true;$('#web').hidden=false};
$('#col_cx').onclick=()=>{$('#col').hidden=true;newEdWork=null};
async function bulkCover(e){const b=await getImg(coverUrls(e));
 if(b){try{const im=await loadImg(await toData(b));return shrink(im,0,0,im.naturalWidth,im.naturalHeight)}catch(e){warn('capa baixada não pôde ser lida',e)}}
 return e.thumb||null}
$('#col_ok').onclick=async()=>{const PK='c';
 const name=$('#col_name').value.trim(),type=$('#col_type').value,aut=$('#col_aut').value.trim(),pub=$('#col_pub').value.trim(),tot=+$('#col_tot').value||0,own=!!$('#col_own .on')&&$('#col_own .on').dataset.v==='1'&&!bulk.ref.fill,
  lib=!bulk.ref.fill&&!!$('#col_own .on')&&$('#col_own .on').dataset.v==='2',
  sel=bulk.rows.filter(r=>r.on);let lab=normEd($('#col_ed').value);
 if(!name){ui.alert('Dê um título (o nome da obra).');return}
 if(!sel.length&&!tot){ui.alert('Marque pelo menos um volume.');return}
 let ek=bulkEd();const nova=!ek;if(!lab)lab=ek?edName(ek):suggestEd(name,pub);
 if(!bulk.ref.fill&&ek&&items.some(i=>i.series===ek)&&!await ui.confirm('Já existe a edição “'+edFull(ek)+'”.\n\nIsso adiciona só os volumes que ainda não estão cadastrados e completa capas e subtítulos vazios. Se for outra edição da mesma obra, volte e mude o nome da edição.',{ok:'Adicionar na que já existe'}))return;
 const over=!!bulk.ref.fill&&$('#col_ovc').checked,velhas=[];   /* substituir: troca capas e dados; posse, desejos e observações ficam */
 $('#col_ok').disabled=true;
 try{
  const now=Date.now(),jobs=sel.map(r=>({e:r.e,ex:ek?items.find(i=>i.series===ek&&i.volume===r.e.vol):null})),
   need=jobs.filter(j=>(over||!j.ex||!j.ex.cover)&&coverUrls(j.e).length),tot0=need.length,covers=new Map();let done=0;prog('c','Preparando…');
  await Promise.all(Array.from({length:4},async()=>{while(need.length){const j=need.shift();covers.set(j.e,await bulkCover(j.e));prog('c','Baixando capas…',++done,tot0)}}));
  if(!ek){ek=mkEdKey(name,lab);meta[ek]={work:name,edition:lab,ord:nextEdOrd(name)}}
  setWorkNames(name,$('#col_wsub').value.trim()||wk(name).sub||'',[...wAlt(name),...bAlt]);
  if(!bulk.ref.fill){setWorkUnis(name,bSt.main?[bSt.main]:[]);setWorkRel(name,bSt.rel)}
  const out=[];
  for(const {e,ex} of jobs){const cv=covers.get(e)||null;let it;
   if(ex){it={...ex};let ch=false;
    if(cv&&(!it.cover||over)){if(over&&diskFile(it))velhas.push(diskFile(it));if(over)delete it.file;it.cover=cv;ch=true}
    const troca=(campo,v)=>{if(v&&(!it[campo]||over&&it[campo]!==v)){it[campo]=v;ch=true}};
    troca('subtitle',e.subtitle);troca('isbn',e.isbn);troca('author',aut);troca('publisher',pub);if(over)troca('type',type);
    if(!ch)continue}
   else it={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:name,type,series:ek,volume:e.vol,isbn:e.isbn||'',owned:own,cover:cv,subtitle:e.subtitle||(bulk.numbered?'':subOf(e.title,name)),author:aut,publisher:pub,notes:''};
   it.updated=now;it.local=!srv&&!dir;
   if(isData(it.cover)&&(!it.file||!it.file.endsWith(ext(it)))){it.file=niceName(it);if(velhas.includes(it.file))it.file=it.file.replace(/(\.\w+)$/,'-'+now.toString(36).slice(-4)+'$1')}   /* nome novo: o navegador não mostra a capa antiga guardada */
   const k=items.findIndex(i=>i.id===it.id);k>=0?items[k]=it:items.push(it);out.push(it)}
  let nofile=0;{const hs=out.filter(i=>isHttp(i.cover));let q=0;for(const it of hs){prog(PK,'Convertendo capas…',++q,hs.length);if(!await localize(it))nofile++}}
  prog(PK,'Salvando na estante…');await tx('items','readwrite',s=>out.forEach(i=>s.put(i)));
  if(await ready(true)){const ds=out.filter(i=>isData(i.cover));let q=0;for(const it of ds){prog(PK,'Gravando capas na pasta…',++q,ds.length);await put(fname(it),await (await fetch(it.cover)).blob())}}
  prog(PK,'Finalizando…');
  for(const f of velhas)if(!items.some(i=>diskFile(i)===f))await delFile(f);   /* só apaga a capa antiga que ninguém mais usa */
  const m={...edOf(ek),work:name,edition:lab};/* “Biblioteca”: edição nova (ou que já estava só lá) fica na Biblioteca; uma que já é da estante não muda de lugar */
  if(lib){if(nova||m.bank)m.bank=true}else if(!bulk.ref.fill){if(m.bank&&localMode())m.des=Date.now();delete m.bank}m.total=Math.max(m.total||0,tot,...sel.map(r=>r.e.vol));
  const tl=[...(m.titles||[])];bulk.rows.forEach(r=>{const l=r.e.subtitle||(bulk.numbered?'':subOf(r.e.title,name));if(l&&(!tl[r.e.vol-1]||over&&r.on))tl[r.e.vol-1]=l});
  m.titles=Array.from({length:Math.max(tl.length,m.total)},(_,i)=>tl[i]||'');
  if(bulk.src&&bulk.src.url){m.src={...bulk.src,chk:Date.now()}}
  meta[ek]=m;await saveMeta();
  $('#col').hidden=true;openWork=lib&&m.bank&&!maint?null:name;openUni=null;render();irY(0);
  const nn=out.filter(i=>!jobs.some(j=>j.ex&&j.ex.id===i.id)).length;
  toast('“'+edFull(ek)+'”: '+nn+' volume(s) adicionado(s)'+(lib&&m.bank?' só na '+BANCO:'')+(out.length-nn?' e '+(out.length-nn)+' completado(s)':'')+'.'+(nofile?' '+nofile+' capa(s) não baixaram agora ('+imgErr+') e ficaram como link; tento de novo ao abrir o app.':''),nofile?9000:4000)
 }catch(err){ui.alert('Não deu certo: '+(err.message||err))}
 finally{progEnd('c');$('#col_ok').disabled=false}};

/* da página da edição: buscar dados dela */
function fillSeries(k){const p=seriesPreset(k,1);openWeb({work:workKey(k),ed:edName(k),edKey:k,q:workKey(k),type:p.type,pub:p.publisher,aut:p.author})}
/* do formulário: baixar a edição inteira a partir do resultado escolhido */
async function bulkFromForm(c){ent(c);const nm=$('#f_title').value.trim()||c.base||formInfo().name;
 if(!nm){ui.alert('Dê um título (o nome da obra).');return}
 $('#f_title').value=nm;if($('#f_vol').value==='')$('#f_vol').value=c.vol??1;
 if(!edLabelIn()&&!curEd())$('#f_ed').value=suggestEd(nm,$('#f_pub').value.trim()||c.publisher);
 if(!await saveForm())return;$('#modal').hidden=true;
 openBulk({name:nm,edKey:editing?.series||null,type:$('#f_type').value,pub:$('#f_pub').value.trim()||c.publisher||'',aut:$('#f_aut').value.trim()||c.authors||'',seed:c,fill:true})}

/* ---------- capas do BlogBBM (blogbbm.com) ---------- */
const bbmOk=u=>{try{const x=new URL((u||'').trim());return /^https?:$/.test(x.protocol)&&/(^|\.)blogbbm\.com$/.test(x.hostname)?x.href:''}catch{return''}};
const bbmBig=u=>u.split('?')[0];
const decodeHtml=t=>{const d=document.createElement('textarea');d.innerHTML=String(t||'');return d.value.replace(/<[^>]+>/g,'').trim()};
/* lê a página de uma obra: dados básicos e os conjuntos de capas (cada galeria, com o título que vem antes dela) */
async function bbmLoad(url){
 if(!srv)throw new Error('essa busca precisa do servidor.py rodando no PC');
 const r=await xf(url);if(!r.ok)throw new Error('o site respondeu '+r.status);
 const doc=new DOMParser().parseFromString(await r.text(),'text/html');
 doc.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));
 const txt=doc.body.textContent,field=l=>((txt.match(new RegExp('^[ \\t]*'+l+':[ \\t]*(.+)$','mi'))||[])[1]||'').trim();
 const sets=[],bad='a,script,style,noscript,nav,header,footer,aside';let cur=null,labels=[];
 /* o título de um conjunto (“CAPAS BRASILEIRAS”) vem em texto solto; a legenda de cada capa (“Maio de 2005”, “#12”, itálico) NÃO começa um conjunto novo */
 const INL=/^(A|B|STRONG|EM|I|SPAN|FONT|SMALL|U|MARK|SUP|SUB|BIG|S|DEL|INS|ABBR|CITE)$/;
 const CAP=/^(?:r\$\s*[\d.,]+|\d[\d\/.,\s]*|#\s*\d+.*|(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*\.?(?:\s+de)?\s+\d{4}|(?:vol(?:ume)?|n[º°o])\.?\s*\d+.*)$/i;
 let buf='',bufCap=false;
 const flush=()=>{const cap=bufCap,lines=buf.split(/\n+/).map(x=>x.replace(/\s+/g,' ').trim());buf='';bufCap=false;
  for(const t of lines){if(t.length<3||t.length>80||CAP.test(t))continue;
   if(cur&&cap)continue;
   labels.push(t);if(labels.length>2)labels.shift();cur=null}};
 const w=doc.createTreeWalker(doc.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 for(let n=w.nextNode();n;n=w.nextNode()){
  if(n.nodeType===3){const el=n.parentElement;if(!el||el.closest(bad))continue;
   const tb=el.closest('table');if(tb&&!tb.querySelector('img'))continue;   /* texto de tabela de datas/preços não é título */
   buf+=n.nodeValue;if(el.closest('em,i,figcaption,small,sub'))bufCap=true;continue}
  if(!INL.test(n.tagName))flush();
  if(n.tagName==='TABLE'&&!n.querySelector('img')){labels=[];cur=null}
  if(n.tagName!=='IMG'||n.closest('nav,header,footer,aside,script,style,noscript,.widget,.sidebar,[class*="related"],[id*="related"]'))continue;
  const ss=(n.getAttribute('data-lazy-srcset')||n.getAttribute('data-srcset')||n.getAttribute('srcset')||'').split(',')[0].trim().split(/\s+/)[0];
  const raw=[n.getAttribute('data-lazy-src'),n.getAttribute('data-src'),n.getAttribute('data-orig-file'),n.getAttribute('src'),ss].find(x=>x&&!x.startsWith('data:'))||'';
  if(!raw)continue;
  let u;try{u=new URL(raw,url).href}catch{continue}
  if(!/\/wp-content\/uploads\//.test(u))continue;
  /* proporção da capa: vem do endereço (fit=W,H · resize=W,H · w=W&h=H, em qualquer um dos atributos) ou, se não tiver, de data-orig-size / width+height */
  const dimUrl=x=>{try{const sp=new URL(x,url).searchParams,a=(sp.get('fit')||sp.get('resize')||'').split(',').map(Number);
   if(a.length===2&&a[0]&&a[1])return a;const w=+sp.get('w'),h=+sp.get('h');if(w&&h)return[w,h]}catch{}return null};
  let dim=null;for(const at of ['data-lazy-src','data-src','data-orig-file','src']){const v=n.getAttribute(at);if(v&&!v.startsWith('data:')&&(dim=dimUrl(v)))break}
  if(!dim&&ss)dim=dimUrl(ss);
  if(!dim){const os=(n.getAttribute('data-orig-size')||'').split(',').map(Number);if(os.length===2&&os[0]&&os[1])dim=os}
  if(!dim){const w=+n.getAttribute('width'),h=+n.getAttribute('height');if(w&&h)dim=[w,h]}
  if(!dim||dim[1]<dim[0]*1.05)continue;
  if(!cur){cur={label:labels.join(' › ')||'Capas',urls:[]};sets.push(cur);labels=[]}
  if(!cur.urls.some(x=>bbmBig(x)===bbmBig(u)))cur.urls.push(u)}
 /* obras curtas (1–2 volumes) têm conjuntos pequenos: valem se o título deles parece de capas/edição, para não pegar imagem solta da página */
 const ok=sets.filter(s=>s.urls.length>=3||/capa|publica|edi[cç]|box|cole[cç]|jap|brasil|vers[aã]o|especial|variante|kanzen|tank[oô]bon/i.test(s.label));
 if(!ok.length)throw new Error('não achei capas nessa página');
 return{url,title:(doc.querySelector('h1')?.textContent||doc.title.split('|')[0]).trim(),author:field('Autor'),publisher:field('Editora Brasileira')||field('Editora'),sets:ok}}
/* tenta achar a página da obra pela busca do próprio site (se não achar, dá pra colar o link) */
async function bbmSearch(q){if(!srv)return[];
 const one=async s=>{try{const r=await xf('https://blogbbm.com/wp-json/wp/v2/search?per_page=10&search='+encodeURIComponent(s));if(!r.ok)return[];
  return (await r.json()).filter(x=>/blogbbm\.com\/(manga|light_novel)\//.test(x.url||'')).map(x=>({title:decodeHtml(x.title),url:x.url}))}catch{return[]}};
 const ok=t=>fit(t,q)>=.99||fit(q,t)>=.99,seen=new Map();
 /* a busca do site às vezes não acha pelo nome completo (ex.: “XXX Holic” está em /manga/holic/): tenta também cada palavra */
 const qs=[...new Set([q,...toks(q).sort((a,b)=>b.length-a.length)])].slice(0,4);
 (await Promise.all(qs.map(one))).flat().forEach(b=>{if(!seen.has(b.url))seen.set(b.url,b)});
 let out=[...seen.values()].filter(b=>fit(b.title,q)>=.5||fit(q,b.title)>=.5);
 if(!out.some(b=>ok(b.title))){
  /* ainda nada exato: chuta o endereço da página (/manga/nome-da-obra/ e variações sem a primeira/última palavra) */
  const ws=nkey(q).split(' ').filter(Boolean),sl=a=>a.join('-'),g=new Set([sl(ws)]);
  if(ws.length>1){g.add(sl(ws.slice(1)));g.add(sl(ws.slice(0,-1)));g.add(ws[ws.length-1])}
  const hits=await Promise.all([...g].filter(Boolean).map(async s=>{const url='https://blogbbm.com/manga/'+s+'/';
   try{const r=await xf(url);if(!r.ok)return null;const h=((await r.text()).match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)||[])[1];const t=decodeHtml(h||'');
    return t&&ok(t)?{title:t,url}:null}catch{return null}}));
  hits.filter(Boolean).forEach(b=>{if(!out.some(o=>o.url===b.url))out.unshift(b)})}
 return out.sort((a,b)=>ok(b.title)-ok(a.title))}
async function bbmPick(url){const M=$('#w_msg'),L=$('#w_list');wClear();M.textContent='Abrindo a página do BlogBBM…';
 let d;try{d=await loadSets(url)}catch(e){M.textContent='Não consegui ler a página: '+e.message+'.';return}
 L.innerHTML='';const type=$('#w_t').value;
 showSets(d,type)}
/* dentro da pré-visualização: trocar as capas pelas do BlogBBM */
let bbmD=null;
$('#col_bbmgo').onclick=async()=>{const u=linkOk($('#col_bbm').value);
 if(!u){ui.alert('Cole o endereço completo da página (BlogBBM, Comic Vine…).');return}
 if(!bulk.numbered){ui.alert('Essas capas servem para edições numeradas, como mangás e quadrinhos.');return}
 $('#col_m').textContent='Abrindo a página…';
 try{bbmD=await loadSets(u)}catch(e){$('#col_m').textContent='Não consegui ler a página: '+e.message+'.';return}
 const sel=$('#col_bbmset');sel.innerHTML='';bbmD.sets.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s.label+' ('+s.urls.length+' capas)';sel.append(o)});
 $('#col_bbmsel').hidden=false;$('#col_m').textContent='Escolha o conjunto de capas que bate com a sua edição e clique em “Usar estas capas”.'};
$('#col_bbmap').onclick=()=>{const s=bbmD.sets[+$('#col_bbmset').value];bulk.src={url:bbmD.url||linkOk($('#col_bbm').value)||'',label:setLabel(s)};
 s.urls.forEach((u,i)=>{const v=s.vols?s.vols[i]:i+1;let r=bulk.rows.find(x=>x.e.vol===v);
  if(!r){r={e:{vol:v,title:'',subtitle:'',isbn:'',authors:''}};bulk.rows.push(r)}
  r.e.thumb=u;r.e.bigs=[bbmBig(u),u];r.e.big=r.e.bigs[0];r.touched=false});
 bulk.rows.sort((a,b)=>a.e.vol-b.e.vol);if(s.urls.length>(+$('#col_tot').value||0))$('#col_tot').value=s.urls.length;
 $('#col_m').textContent='Usei as '+s.urls.length+' capas de “'+s.label+'”.';drawRows()};

/* endereços (http/https) nos avisos viram link clicável */
function linkMsg(el,msg){el.textContent='';String(msg).split(/(https?:\/\/[^\s)]+)/g).forEach((p,i)=>{
 if(i%2){const a=document.createElement('a');a.href=p;a.target='_blank';a.rel='noopener noreferrer';a.textContent=p.replace(/^https?:\/\//,'').replace(/\/$/,'');a.style.color='var(--ac2)';a.style.textDecoration='underline';a.style.wordBreak='break-all';el.append(a)}
 else if(p)el.append(document.createTextNode(p))})}
/* ---------- Comic Vine, MangaDex e qualquer página com capas ---------- */
/* Comic Vine: chave gratuita em comicvine.gamespot.com/api. Pode colar aqui embaixo (vale para sempre)
   ou deixar vazio: o app pede uma vez e guarda neste navegador. Precisa do servidor.py rodando. */
const CVKEY='61bc79b43f03a9b152ea3783985fa45db14b9ee1';
const cvKey=()=>CVKEY||ls.get('estante.cvkey')||'';
async function cvAsk(){const k=((await ui.prompt('Para ler o Comic Vine é preciso uma chave gratuita de API. Cadastre-se em https://comicvine.gamespot.com/api/ , copie a chave e cole aqui. Se preferir, coloque a chave na linha CVKEY do estante.html.','','Chave do Comic Vine'))||'').trim();if(k)ls.set('estante.cvkey',k);return k}
async function cvApi(path,params){
 if(!srv)throw new Error('o Comic Vine só funciona com o servidor.py rodando no PC');
 let k=cvKey();if(!k)k=await cvAsk();if(!k)throw new Error('sem a chave do Comic Vine');
 const u='https://comicvine.gamespot.com/api/'+path+'?format=json&api_key='+encodeURIComponent(k)+'&'+new URLSearchParams(params);
 const r=await xf(u);if(!r.ok)throw new Error('o Comic Vine respondeu '+r.status);const j=await r.json();
 if(j.status_code===100){ls.del('estante.cvkey');throw new Error('chave do Comic Vine inválida')}
 if(j.status_code!==1)throw new Error(j.error||'erro do Comic Vine');return j}
const cvId=u=>{const m=(u||'').match(/comicvine\.gamespot\.com\/[^?#]*?\b4050-(\d+)/i);return m?m[1]:''};
async function cvSearch(q){const j=await cvApi('search/',{resources:'volume',query:q,limit:8,field_list:'id,name,start_year,publisher,count_of_issues,image'});
 return(j.results||[]).map(v=>({id:v.id,title:v.name+(v.start_year?' ('+v.start_year+')':''),sub:[v.publisher?.name,(v.count_of_issues||0)+' edições'].filter(Boolean).join(' · '),cover:v.image?.small_url||v.image?.thumb_url||''}))}
async function cvVolume(id){
 const v=(await cvApi('volume/4050-'+id+'/',{field_list:'id,name,publisher,start_year,count_of_issues,image'})).results||{};
 const list=[],seen=new Set();
 for(let off=0;off<2000;off+=100){
  const j=await cvApi('issues/',{filter:'volume:'+id,field_list:'id,issue_number,name,image,cover_date',sort:'issue_number:asc',limit:100,offset:off});
  (j.results||[]).forEach(x=>{const n=parseInt(x.issue_number,10);if(!(n>0)||seen.has(n)||!x.image)return;seen.add(n);
   const im=x.image,bigs=[im.super_url,im.screen_large_url,im.original_url,im.medium_url].filter(Boolean);
   list.push({vol:n,title:'',subtitle:(x.name||'').trim(),isbn:'',thumb:im.medium_url||im.small_url||bigs[0],bigs,authors:''})});
  if(off+100>=(j.number_of_total_results||0))break}
 return{v,list}}
async function cvPick(id,type){const M=$('#w_msg');wClear();M.textContent='Buscando as capas no Comic Vine…';
 let d;try{d=await cvVolume(id)}catch(e){M.textContent='Não consegui ler o Comic Vine: '+(e.message||'sem resposta');return}
 if(!d.list.length){M.textContent='O Comic Vine não tem capas cadastradas para essa série.';return}
 openBulk({name:webCtx?.work||d.v.name,edKey:webCtx?.edKey,edl:webCtx?.ed,type,pub:webCtx?.pub||d.v.publisher?.name||'',aut:webCtx?.aut||'',list:d.list,fill:!!webCtx,fromWeb:true})}
/* MangaDex: API aberta, tem a capa de cada volume (em geral da edição original) */
/* o MangaDex recusa (403) pedidos feitos direto do navegador; pelo servidor.py (sem Origin) ele aceita. Sem servidor, tenta direto. */
async function mdx(path,qs){const u='https://api.mangadex.org'+path+'?'+qs;let r=null,err=null;
 if(srv){try{r=await xf(u)}catch(e){err=e}}
 if(!r||!r.ok){try{const r2=await fetch(u);if(r2.ok||!r)r=r2}catch(e){err=err||e}}
 if(!r)throw err||new Error('sem resposta');
 if(!r.ok)throw new Error('o MangaDex respondeu '+r.status);
 const t=await r.text();try{return JSON.parse(t)}catch{throw new Error('o MangaDex não devolveu dados (resposta: “'+t.slice(0,40).replace(/\s+/g,' ')+'…”)')}}
async function mdSearch(q){const j=await mdx('/manga','title='+encodeURIComponent(q)+'&limit=5&order[relevance]=desc&includes[]=author&includes[]=cover_art');
 return(j.data||[]).map(m=>{const t=m.attributes.title||{},rel=m.relationships||[],c=rel.find(x=>x.type==='cover_art')?.attributes?.fileName;
  return{id:m.id,title:t.en||Object.values(t)[0]||'',author:rel.filter(x=>x.type==='author').map(x=>x.attributes?.name).filter(Boolean)[0]||'',cover:c?'https://uploads.mangadex.org/covers/'+m.id+'/'+c+'.256.jpg':''}})}
async function mdCovers(id){const all=[];
 for(let off=0;off<1000;off+=100){const j=await mdx('/cover','manga[]='+id+'&limit=100&offset='+off+'&order[volume]=asc');all.push(...(j.data||[]));if(off+100>=(j.total||0))break}
 const pref=l=>(l==='pt-br'||l==='pt')?0:l==='en'?1:l==='ja'?3:2,by=new Map();
 for(const c of all){const v=parseInt(c.attributes.volume,10);if(!(v>0))continue;const b=by.get(v);if(!b||pref(c.attributes.locale)<pref(b.attributes.locale))by.set(v,c)}
 return[...by.entries()].sort((a,b)=>a[0]-b[0]).map(([v,c])=>{const base='https://uploads.mangadex.org/covers/'+id+'/'+c.attributes.fileName;
  return{vol:v,title:'',subtitle:'',isbn:'',thumb:base+'.256.jpg',bigs:[base+'.512.jpg',base],authors:''}})}
async function mdPick(m,type){const M=$('#w_msg');wClear();M.textContent='Buscando as capas no MangaDex…';
 let list;try{list=await mdCovers(m.id)}catch(e){M.textContent='Não consegui ler o MangaDex: '+(e.message||'sem resposta');return}
 if(!list.length){M.textContent='O MangaDex não tem capas por volume para essa obra.';return}
 openBulk({name:webCtx?.work||m.title,edKey:webCtx?.edKey,edl:webCtx?.ed,type,pub:webCtx?.pub||'',aut:webCtx?.aut||m.author,list,fill:!!webCtx,fromWeb:true})}
/* qualquer página: pega as imagens grandes na ordem em que aparecem (lojas, blogs…) */
const linkOk=u=>{try{const x=new URL((u||'').trim());return/^https?:$/.test(x.protocol)?x.href:''}catch{return''}};
async function pageLoad(url){
 if(!srv)throw new Error('essa busca precisa do servidor.py rodando no PC');
 const r=await xf(url);
 if(!r.ok)throw new Error('o site respondeu '+r.status);
 return pageFromHtml(await r.text(),url)}
function pageFromHtml(text,url){
 const doc=new DOMParser().parseFromString(text,'text/html'),urls=[],seen=new Set();
 const bad=/logo|icon|avatar|sprite|banner|favicon|pixel|spacer|loading|placeholder|\.svg|\.gif(\?|$)/i;
 const add=raw=>{if(!raw)return;let u;try{u=new URL(raw.trim().split(/\s+/)[0],url).href}catch{return}
  if(!/\.(jpe?g|png|webp|avif)(\?|$)/i.test(u)||bad.test(u)||seen.has(u))return;seen.add(u);urls.push(u)};
 doc.querySelectorAll('img').forEach(im=>{if(im.closest('nav,header,footer,aside'))return;
  let best=im.getAttribute('data-lazy-src')||im.getAttribute('data-src')||im.getAttribute('data-original')||im.getAttribute('src');
  const ss=im.getAttribute('srcset')||im.getAttribute('data-srcset')||'';
  if(ss){const c=ss.split(',').map(s=>s.trim().split(/\s+/)).filter(a=>a[0]).sort((a,b)=>parseFloat(b[1]||0)-parseFloat(a[1]||0));if(c.length)best=c[0][0]}
  add(best)});
 if(!urls.length)add(doc.querySelector('meta[property="og:image"]')?.content);
 if(!urls.length)throw new Error('não achei imagens nessa página');
 return{url,title:(doc.querySelector('h1')?.textContent||doc.title||'').trim().slice(0,80),author:'',publisher:'',sets:[{label:'Imagens da página ('+urls.length+', na ordem em que aparecem)',urls}]}}
/* qualquer link: BlogBBM, Comic Vine ou página comum */
async function loadSets(url){
 if(bbmOk(url))return bbmLoad(url);
 const id=cvId(url);
 if(id){const d=await cvVolume(id);return{url,title:d.v.name||'',author:'',publisher:d.v.publisher?.name||'',sets:[{label:'Comic Vine · '+(d.v.name||'')+(d.v.start_year?' ('+d.v.start_year+')':'')+' · '+d.list.length+' capas',urls:d.list.map(e=>e.bigs[0]),vols:d.list.map(e=>e.vol)}]}}
 return pageLoad(url)}

/* ---------- imagem da franquia (opcional; sem escolher nada vale a capa padrão) ---------- */
let cropCb=null;
const diskFq=v=>v&&(v.file||(v.cover&&!isData(v.cover)&&v.cover.startsWith('capas/')?v.cover:null));
const franqFile=(u,v)=>diskFq(v)||('capas/franquia-'+(slug(u)||'franquia')+(v.cover&&v.cover.startsWith('data:image/webp')?'.webp':'.jpg'));
const franqOut=()=>Object.fromEntries(Object.entries(franq).map(([k,v])=>[k,{...v,cover:isData(v.cover)?franqFile(k,v):v.cover,file:undefined}]));
function fqDefault(u){const its=uniItems(u),first=uniWorks(u).sort(ordIn(u))[0];return uniCover(its.filter(i=>i.series&&workOf(i)===first),its)}
let fmU=null,fmPend=null;
function fmShow(){const c=fmPend||fqDefault(fmU);$('#fm_img').hidden=!c;if(c)$('#fm_img').src=c;$('#fm_none').hidden=!!c;$('#fm_def').hidden=!franq[fmU];$('#fm_crop').disabled=!fmPend}
function openFm(u){fmU=u;fmPend=franq[u]?.cover||null;$('#fm_h').textContent='Imagem da franquia “'+u+'”';
 const its=uniItems(u).filter(i=>i.cover).sort((a,b)=>ordIn(u)(workOf(a),workOf(b))||byEd(a.series,b.series)||volN(a)-volN(b)),L=$('#fm_list');L.innerHTML='';
 its.slice(0,150).forEach(i=>{const im=document.createElement('img');im.src=i.cover;im.loading='lazy';im.alt='';im.title=i.series?edFull(i.series)+(i.volume!=null?' · Vol. '+i.volume:''):i.title;
  im.style.cssText='width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:6px;cursor:pointer;background:var(--inp)';im.onclick=()=>pickFm(i.cover);L.append(im)});
 $('#fm_url').value='';fmShow();$('#fm').hidden=false}
/* qualquer imagem (arquivo, link, capa da estante) vira uma imagem pequena em webp */
async function toCoverData(src){
 if(isData(src)&&src.startsWith('data:image/webp'))return src;
 if(isData(src)){const im=await loadImg(src);return shrink(im,0,0,im.naturalWidth,im.naturalHeight)}
 let b=null;
 if(isHttp(src))b=await getImg([src,src.split('?')[0]]);else{try{const r=await fetch(src);if(r.ok)b=await r.blob()}catch{}}
 if(!b)throw new Error(isHttp(src)?'não consegui baixar essa imagem ('+imgErr+')':'não consegui abrir essa imagem');
 const im=await loadImg(await toData(b));return shrink(im,0,0,im.naturalWidth,im.naturalHeight)}
async function pickFm(src){try{fmPend=await toCoverData(src);fmShow()}catch(e){ui.alert('Não deu certo: '+(e.message||e))}}
$('#fm_file').onclick=()=>$('#fm_inp').click();
$('#fm_inp').onchange=async()=>{const f=$('#fm_inp').files[0];$('#fm_inp').value='';if(!f)return;if(!f.type.startsWith('image/')){ui.alert('Isso não parece uma imagem.');return}pickFm(await toData(f))};
$('#fm_go').onclick=()=>{const u=linkOk($('#fm_url').value);if(!u){ui.alert('Cole o endereço completo da imagem (começa com https://).');return}pickFm(u)};
$('#fm_url').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#fm_go').click()}};
$('#fm_crop').onclick=()=>{if(!fmPend)return;cropCb=u=>{fmPend=u;fmShow()};startCrop(fmPend)};
$('#fm').addEventListener('dragover',e=>e.preventDefault());
$('#fm').addEventListener('drop',async e=>{e.preventDefault();const f=[...(e.dataTransfer?.files||[])].find(x=>x.type.startsWith('image/'));if(f)pickFm(await toData(f))});
document.addEventListener('paste',e=>{if($('#fm').hidden||!$('#crop').hidden)return;
 const f=[...(e.clipboardData?.files||[])].find(x=>x.type.startsWith('image/'));
 if(f){e.preventDefault();toData(f).then(pickFm);return}
 const t=(e.clipboardData?.getData('text')||'').trim();if(isHttp(t)&&document.activeElement!==$('#fm_url')){e.preventDefault();pickFm(t)}});
$('#fm_cx').onclick=()=>{$('#fm').hidden=true};
$('#fm_def').onclick=async()=>{const old=franq[fmU];if(old){const f=diskFq(old);delete franq[fmU];if(f)delFile(f)}
 $('#fm').hidden=true;await saveMeta();render();if(!$('#fe').hidden)feImg();toast('Voltou à imagem padrão da franquia.')};
$('#fm_ok').onclick=async()=>{const u=fmU,old=franq[u];
 if(fmPend&&fmPend!==old?.cover){const v={cover:fmPend};v.file=franqFile(u,{cover:fmPend});franq[u]=v;
  const of=diskFq(old);if(of&&of!==v.file)delFile(of);
  try{if(await ready(true))await put(v.file,await (await fetch(v.cover)).blob())}catch(e){ui.alert('A imagem não foi salva na pasta: '+(e.message||e))}}
 $('#fm').hidden=true;await saveMeta();render();if(!$('#fe').hidden)feImg()};
async function restoreFranq(d){for(const [k,v] of Object.entries(d.franq||{})){let c=v.cover;
 if(c&&!isData(c)&&!isHttp(c)){try{const p=c.split('/');c=await toData(await (await (await dir.getDirectoryHandle(p[0])).getFileHandle(p[1])).getFile())}catch{c=null}}
 if(c)franq[k]={...v,cover:c}}}

/* ---------- várias edições de uma vez (conjuntos de capas de uma página) ---------- */
const shouting=t=>{const L=(t||'').replace(/[^A-Za-zÀ-ÿ]/g,'');return L.length>3&&L.replace(/[^A-ZÀ-Ý]/g,'').length/L.length>.6};
/* “CAPAS BRASILEIRAS › 5ª PUBLICAÇÃO – EDITORA JBC” vira o nome da edição: “5ª publicação – Editora JBC” */
function setLabel(s){let t=(s.label||'').split('›').pop().trim()||'Capas';
 if(shouting(t)){const low=new Set(['de','da','do','das','dos','e','em','a','o']),orig=t.split(/(\s+)/);
  t=orig.map(w=>{if(!w.trim()||/^[\d–\-\/(]/.test(w))return w;const l=w.toLowerCase();if(low.has(l))return l;if(w.length<=3&&/^[A-ZÀ-Ý]+$/.test(w))return w;return l[0].toUpperCase()+l.slice(1)}).join('')}
 return t.slice(0,60)}
function showSets(d,type,box,quiet){
 const L=box||$('#w_list'),M=$('#w_msg');
 if(!quiet){M.textContent='';webTitle=d.title}
 d.sets.forEach(s=>{
  const row=wrCard(s.urls[0],s.label,s.urls.length+' capas',()=>openBulk({edKey:webCtx?.edKey,edl:webCtx?.ed,name:webCtx?.work||d.title,type,pub:webCtx?.pub||d.publisher,aut:webCtx?.aut||d.author,bbm:{set:s},src:{url:d.url||'',label:setLabel(s)},fill:!!webCtx,fromWeb:true}));
  wReg(row,{name:setLabel(s),load:async()=>({label:setLabel(s),src:{url:d.url||'',label:setLabel(s)},pub:d.publisher||'',aut:d.author||'',list:s.urls.map((u,j)=>({vol:s.vols?s.vols[j]:j+1,thumb:u,bigs:[bbmBig(u),u]}))})});
  L.append(row)})}
/* lê as edições marcadas (de qualquer fonte) e cria tudo de uma vez numa só obra */
async function addMulti(jobs,type){
 const M=$('#w_msg'),go=$('#w_add');
 const nm=await amAsk(jobs.length,webTitle);if(!nm)return;const work=nm.work;
 go.disabled=true;const bad=[],got=[];let n=0;
 try{
  for(const j of jobs){prog('w','Lendo as edições…',++n,jobs.length);
   try{const r=await j.load();if(r.list&&r.list.length)got.push(r);else bad.push(j.name+' (sem volumes)')}catch(e){bad.push(j.name+' ('+(e.message||'erro')+')')}}
  if(!got.length){M.textContent='Não consegui ler nenhuma das edições marcadas: '+bad.join('; ');return}
  await addEditions(got,work,type,bad,nm)
 }finally{go.disabled=false;progEnd('w');wUpd()}}
/* janela de confirmação ao adicionar várias edições: título, subtítulo e outros nomes da obra */
let amAlt=[],aSt={main:'',rel:[]},aAuto='';
const drawAU=()=>drawUR($('#am_main'),$('#am_rel'),aSt,()=>$('#am_name').value.trim()||'esta obra');
function amAsk(n,def){return new Promise(res=>{const o=$('#am'),w0=(def||'').trim();
 $('#am_h').textContent=n===1?'Adicionar a edição marcada':'Adicionar as '+n+' edições marcadas';$('#am_m').textContent='Elas entram na mesma obra, como “não tenho”. Escolha onde ficam:';
 $('#am_name').value=w0;$('#am_sub').value=wk(w0).sub||'';amAlt=[...wAlt(w0)];tagEd($('#am_alt'),amAlt,'Digite outro nome e aperte Enter');
 const done=v=>{o.hidden=true;res(v)};
 aSt={main:wU(w0)[0]||w0,rel:[...wR(w0)]};aAuto=wU(w0).length?'':w0;drawAU();
 $('#am_name').oninput=()=>{const n=$('#am_name').value.trim();if(aAuto&&aSt.main===aAuto){aSt.main=n;aAuto=n;drawAU()}};
 $('#am_name').onchange=()=>{const w=$('#am_name').value.trim();if(w&&workKnown(w)){if(wU(w).length||wR(w).length){aSt={main:wU(w)[0]||'',rel:[...wR(w)]};aAuto='';drawAU()}if(!$('#am_sub').value)$('#am_sub').value=wk(w).sub||'';wAlt(w).forEach(a=>{if(!amAlt.some(y=>norm(y)===norm(a)))amAlt.push(a)});tagEd($('#am_alt'),amAlt,'Digite outro nome e aperte Enter')}};
 const seg=v=>[...$('#am_own').children].forEach(b=>b.classList.toggle('on',b.dataset.v===v));seg(srv||maint?'2':'0');
 $('#am_own').onclick=e=>{const b=e.target.closest('button');if(b)seg(b.dataset.v)};
 $('#am_ok').onclick=()=>{const w=$('#am_name').value.trim();if(!w){ui.alert('Dê um título (o nome da obra).');return}done({lib:$('#am_own .on').dataset.v==='2',work:w,sub:$('#am_sub').value.trim(),alt:amAlt.slice(),main:aSt.main,rel:aSt.rel.slice()})};
 $('#am_cx').onclick=()=>done(null);o.hidden=false;$('#am_name').focus()})}
async function addEditions(eds,work,type,bad,nm){const PK='w';
 const M=$('#w_msg'),used=new Set(),now=Date.now(),jobs=[],out=[];
 /* “1ª Publicação”, “2ª edição”…: o número define a ordem em que as edições entram (as sem número vêm depois, na ordem da página) */
 const ordN=l=>{const m=String(l||'').match(/(\d+)\s*[ªa°º]?\s*(?:publica|edi[cç]|impress)/i);return m?+m[1]:1e6};
 const lib=!!(nm&&nm.lib),antes=new Set(edsOf(work));
 eds=eds.map((r,n)=>({r,n})).sort((a,b)=>ordN(a.r.label)-ordN(b.r.label)||a.n-b.n).map(x=>x.r);
 for(const r of eds){const base=(r.label||DEFED).slice(0,60);let l=base,n=2;while(used.has(norm(l)))l=base+' ('+(n++)+')';used.add(norm(l));
  let ek=edsOf(work).find(k=>norm(edName(k))===norm(l))||null;
  if(!ek){ek=mkEdKey(work,l);meta[ek]={work,edition:l,ord:nextEdOrd(work)}}
  if(r.src&&r.src.url)meta[ek]={...meta[ek],src:{...r.src,chk:Date.now()}};
  const seen=new Set();
  r.list.forEach(e=>{if(e.vol==null||seen.has(e.vol))return;seen.add(e.vol);jobs.push({e,r,ek,ex:items.find(it=>it.series===ek&&it.volume===e.vol),type:type||'Mangá'})})}
 try{
  const need=jobs.filter(j=>!j.ex||!j.ex.cover),queue=need.slice(),covers=new Map();let done=0;
  await Promise.all(Array.from({length:4},async()=>{while(queue.length){const j=queue.shift();covers.set(j,await bulkCover(j.e));prog('w','Baixando capas…',++done,need.length)}}));
  for(const j of jobs){const cv=covers.get(j)||null;let it;
   if(j.ex){if(j.ex.cover||!cv)continue;it={...j.ex,cover:cv}}
   else it={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:work,type:j.type,series:j.ek,volume:j.e.vol,isbn:j.e.isbn||'',owned:false,cover:cv,subtitle:j.e.subtitle||'',author:j.r.aut||'',publisher:j.r.pub||'',notes:''};
   it.updated=now;it.local=!srv&&!dir;
   if(isData(it.cover)&&(!it.file||!it.file.endsWith(ext(it))))it.file=niceName(it);
   const k=items.findIndex(x=>x.id===it.id);k>=0?items[k]=it:items.push(it);out.push(it)}
  let nofile=0;{const hs=out.filter(i=>isHttp(i.cover));let q=0;for(const it of hs){prog(PK,'Convertendo capas…',++q,hs.length);if(!await localize(it))nofile++}}
  prog(PK,'Salvando na estante…');await tx('items','readwrite',s=>out.forEach(i=>s.put(i)));
  if(await ready(true)){const ds=out.filter(i=>isData(i.cover));let q=0;for(const it of ds){prog(PK,'Gravando capas na pasta…',++q,ds.length);await put(fname(it),await (await fetch(it.cover)).blob())}}
  prog(PK,'Finalizando…');
  for(const ek of new Set(jobs.map(j=>j.ek))){const m={...edOf(ek)};if(!lib){if(m.bank&&localMode())m.des=Date.now();delete m.bank}else if(!antes.has(ek))m.bank=true;m.total=Math.max(m.total||0,...jobs.filter(j=>j.ek===ek).map(j=>j.e.vol));meta[ek]=m}
  if(nm){setWorkNames(work,nm.sub||wk(work).sub||'',[...wAlt(work),...nm.alt]);setWorkUnis(work,nm.main?[nm.main]:[]);setWorkRel(work,nm.rel||[])}
  await saveMeta();
  progEnd('w');
  $('#web').hidden=true;openWork=lib&&!maint&&!q?null:work;openUni=null;render();irY(0);
  toast(eds.length+(eds.length===1?' edição':' edições')+' de “'+work+'” adicionada'+(eds.length===1?'':'s')+' ('+out.length+' volumes)'+(lib?', só na '+BANCO:'')+'.'+(bad&&bad.length?' Não consegui ler: '+bad.join('; ')+'.':'')+(nofile?' '+nofile+' capa(s) ficaram como link ('+imgErr+') e tento de novo ao abrir o app.':''),(nofile||(bad&&bad.length))?10000:5000)
 }catch(err){ui.alert('Não deu certo: '+(err.message||err))}}

/* ---------- engrenagem: tema, exportar, importar e pasta ---------- */
const gmEl=$('#gm');
function closeGm(){gmEl.hidden=true;$('#gear').setAttribute('aria-expanded','false')}
$('#gear').onclick=()=>{if(!gmEl.hidden){closeGm();return}
 /* abre ao lado da barra lateral (no celular, sobre o menu), com a base alinhada à engrenagem */
 const r=$('#gear').getBoundingClientRect(),sb=$('#side').getBoundingClientRect(),w=Math.min(300,innerWidth-24);
 gmEl.style.left=Math.max(12,Math.min(matchMedia('(max-width:899px)').matches?r.left:sb.right+8,innerWidth-w-12))+'px';gmEl.style.bottom=(matchMedia('(max-width:899px)').matches?innerHeight-r.top+8:Math.max(12,innerHeight-r.bottom))+'px';gmEl.hidden=false;$('#gear').setAttribute('aria-expanded','true')};
document.addEventListener('pointerdown',e=>{if(!gmEl.hidden&&!e.target.closest('#gm,#gear'))closeGm()},true);
gmEl.addEventListener('click',e=>{if(e.target.closest('#exp,#imp,#dirb'))closeGm()});

/* ---------- unir / desfazer franquia ---------- */
let dragRef=null;
function wireDnd(el,ref){el.draggable=true;
 el.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',ref);e.dataTransfer.effectAllowed='move';dragRef=ref;el.style.opacity=.5});
 el.addEventListener('dragend',()=>{el.style.opacity='';dragRef=null});
 el.addEventListener('dragover',e=>{if(dragRef&&dragRef!==ref){e.preventDefault();el.classList.add('dt')}});
 el.addEventListener('dragleave',()=>el.classList.remove('dt'));
 el.addEventListener('drop',e=>{e.preventDefault();el.classList.remove('dt');const a=dragRef;dragRef=null;if(a&&a!==ref)mergeDrop(a,ref)})}
const refName=r=>{const k=r[0],v=r.slice(2);return k==='i'?(items.find(i=>i.id===v)?.title||''):v};
const refUni=r=>{const k=r[0],v=r.slice(2);return k==='u'?v:k==='w'?(wU(v)[0]||''):((items.find(i=>i.id===v)?.universes||[])[0]||'')};
async function mergeDrop(a,b){
 const na=refName(a),nb=refName(b);let def=refUni(b)||refUni(a);
 if(!def){const wa=na.split(/\s+/),wb=nb.split(/\s+/);let k=0;while(k<wa.length&&k<wb.length&&norm(wa[k])===norm(wb[k]))k++;def=k?wa.slice(0,k).join(' '):nb}
 const n=((await ui.prompt('Unir "'+na+'" e "'+nb+'" na mesma franquia? Elas continuam sendo obras separadas.\n\nNome da franquia:',def,'Unir em uma franquia'))||'').trim();
 if(n)await joinUni(n,[b,a])}
async function joinUni(n,refs){const now=Date.now();
 const addW=w=>{if(!wU(w).includes(n))setMainU(w,n)};
 const addI=async it=>{if(!(it.universes||[]).includes(n)){setMainItem(it,n);it.updated=now,it.local=localMode();await tx('items','readwrite',s=>s.put(it))}};
 for(const r of refs){const k=r[0],v=r.slice(2);
  if(k==='u'){if(v!==n)await applyRenameUni(v,n)}   /* franquia arrastada: vira parte da outra */
  else if(k==='w')addW(v);
  else{const it=items.find(i=>i.id===v);if(it)await addI(it)}}
 fixOrders();await saveMeta();render()}
async function splitUni(u){if(!await ui.confirm('Desfazer a franquia "'+u+'"? As obras e os avulsos voltam a ficar separados (nada é apagado).',{ok:'Desfazer franquia'}))return;$('#fe').hidden=true;
 for(const w of uniWorks(u))dropUni(w,u);
 for(const it of items)if(!it.series&&(it.universes||[]).includes(u)){it.universes=it.universes.filter(x=>x!==u);if(!it.universes.length)delete it.universes;it.updated=Date.now(),it.local=localMode();await tx('items','readwrite',s=>s.put(it))}
 if(franq[u]){const f=diskFq(franq[u]);delete franq[u];if(f)delFile(f)}
 openUni=null;gcEds();await saveMeta();render()}



/* ---------- ver item: clicar na capa mostra a foto grande + Tenho/Não tenho; o formulário completo fica no botão Editar ---------- */
let ivIt=null;
const ivSibs=it=>it&&it.series&&it.volume!=null?items.filter(i=>i.series===it.series&&i.volume!=null).sort((a,b)=>a.volume-b.volume||String(a.id).localeCompare(String(b.id))):[];
function ivDraw(){const it=ivIt;if(!it)return;const w=workOf(it);
 $('#iv_t').textContent=it.series&&it.volume!=null?w+' — Volume '+it.volume:(it.series?w:it.title);
 const ed=it.series&&edName(it.series)!==DEFED?edName(it.series):'';
 $('#iv_sub').textContent=[it.series&&it.volume==null?it.title!==w?it.title:'':'',it.subtitle,ed].filter(Boolean).join(' · ');$('#iv_sub').hidden=!$('#iv_sub').textContent;
 const im=$('#iv_img');im.src=it.cover||NOCOVER;
 const I=$('#iv_info');I.innerHTML='';
 [['Tipo',it.type],['Autor(a)',it.author],['Editora',it.publisher],['ISBN',it.isbn],['Franquias',uniOf(it)],['Observações',it.notes]].forEach(([l,v])=>{if(v){I.append(mk('span',0,l),mk('div',0,v))}});
 [...$('#iv_own').children].forEach(b=>b.classList.toggle('on',(b.dataset.v==='1')===!!it.owned));
 const sb=ivSibs(it),k=sb.findIndex(i=>i.id===it.id),pv=sb[k-1],nx=sb[k+1],P=$('#iv_prev'),N=$('#iv_next');
 P.hidden=N.hidden=sb.length<2;P.disabled=!pv;N.disabled=!nx;
 P.innerHTML=CH.l+'<span class="vt">'+(pv?'Vol. '+pv.volume:'')+'</span>';N.innerHTML='<span class="vt">'+(nx?'Vol. '+nx.volume:'')+'</span>'+CH.r;viewWish(it)}
function openView(it){marcar('i:'+it.id,it.series&&'e:'+it.series,it.series&&'w:'+workOf(it));ivIt=it;ivDraw();$('#iv').hidden=false;
 /* o item aberto ganha a própria entrada no histórico: o “voltar” do celular fecha o item e a lista fica onde estava */
 try{const s=history.state||{};if(!s.iv)history.pushState({...s,n:(s.n||0)+1,iv:1},'')}catch(e){warn('histórico do item',e)}}
let ivSkip=false;
if(history.state&&history.state.iv)history.replaceState({...history.state,iv:0,n:Math.max(0,(history.state.n||1)-1)},'');   /* recarregou com o item aberto */
function closeIv(){if($('#iv').hidden)return;$('#iv').hidden=true;ivIt=null;irAncora(ancora);if(history.state&&history.state.iv){ivSkip=true;history.back()}}
function ivGo(d){const sb=ivSibs(ivIt),n=sb[sb.findIndex(i=>i.id===ivIt.id)+d];if(n){ivIt=n;ivDraw()}}
async function ivSetOwn(v){const it=ivIt;if(!it||!!it.owned===v)return;it.owned=v;if(v)unbankFor(it);it.updated=Date.now();it.local=!srv&&!dir;
 try{await tx('items','readwrite',s=>s.put(it))}catch(e){warn('salvar tenho/não tenho',e);ui.alert('Não consegui salvar a mudança no navegador: '+e.message)}
 syncItem(it).then(dirLabel).catch(e=>{if(dir||srv)ui.alert('Não salvou na pasta: '+e.message)});render();ivDraw()}
$('#iv_own').onclick=e=>{const b=e.target.closest('button');if(b)ivSetOwn(b.dataset.v==='1')};
$('#iv_wish').onclick=async()=>{const it=ivIt,r=it&&bankRef(it);if(!r)return;if(r.isBank)await toWish(r);else await toBank(r);if(ivIt)ivDraw()};
$('#iv_prev').onclick=()=>ivGo(-1);$('#iv_next').onclick=()=>ivGo(1);$('#iv_x').onclick=closeIv;
$('#iv_ed').onclick=()=>{const it=ivIt;closeIv();if(it)openForm(it)};
$('#iv_img').onclick=()=>{if(ivIt&&ivIt.cover){$('#lbi').src=ivIt.cover;$('#lb').hidden=false}};
addEventListener('keydown',e=>{if($('#iv').hidden||!$('#lb').hidden||!$('#modal').hidden)return;
 if(e.key==='ArrowLeft'){e.preventDefault();ivGo(-1)}else if(e.key==='ArrowRight'){e.preventDefault();ivGo(1)}});

/* ---------- ajudas da lista de desejos: faixas de volumes e cópia de texto ---------- */
function copyText(txt){const ok=()=>toast('Lista copiada.');
 const fb=()=>{const a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.append(a);a.select();try{document.execCommand('copy');ok()}catch{ui.alert('Não consegui copiar.')}a.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb()}
/* ---------- Banco de obras ----------
   O que está cadastrado mas ainda não é seu nem está na lista de desejos fica no Banco: some de “Todos”, dos tipos e da lista de desejos;
   aparece só aqui e nos resultados da busca (marcado “No banco”). A marca é meta[edição].bank (edições) ou item.bank (avulsos).
   Edição com algum volume “tenho” nunca está no Banco. A lista de desejos passa a ser sempre manual. */
const edLabel=k=>workKey(k)+(edName(k)!==DEFED?' - '+edName(k):'');
/* chamado ao marcar “tenho” ou criar volume: a edição/avulso sai do Banco de vez */
function unbankFor(it){if(it.series){const m=meta[it.series];if(m&&m.bank){const n={...m};delete n.bank;meta[it.series]=n;saveMeta()}}else if(it.bank)delete it.bank}
/* o que o botão “lista de desejos / Banco” do visualizador deve fazer com este item (ou null se não se aplica) */
function bankRef(it){if(it.owned)return null;
 if(it.series){if(ownEdSet().has(it.series))return null;return{kind:'ed',k:it.series,title:edLabel(it.series),isBank:!!(meta[it.series]&&meta[it.series].bank)}}
 return{kind:'solo',it,title:it.title,isBank:!!it.bank}}
function viewWish(it){const r=bankRef(it),B=$('#iv_wish');B.hidden=!r;if(!r)return;B.className=r.isBank?'':'on';B.title=r.isBank?'Adicionar à lista de desejos':'Está na lista de desejos — toque para tirar (volta para a '+BANCO+')';setBtn(B,r.isBank?IC.heart:IC.heartOn,r.isBank?'Lista de desejos':'Na lista de desejos')}
function bankRows0(){const by=new Map(),rows=[];
 for(const i of items){if(i.series)(by.get(i.series)||by.set(i.series,[]).get(i.series)).push(i);else if(bankItem(i))rows.push({kind:'solo',it:i,title:i.title,ty:i.type,its:[i]})}
 for(const [k,its] of by){if(!bankEd(k))continue;rows.push({kind:'ed',k,w:workKey(k),title:edLabel(k),ty:its[0].type,n:Math.max(seriesTotal(k),its.length),its})}
 return rows}
let bankMemo=null;
const bankSig=()=>{let u=0,o=0,b=0;for(const i of items){u+=i.updated||0;if(i.owned)o++;if(i.bank)b++}return items.length+'|'+u+'|'+o+'|'+b+'|'+Object.values(meta).filter(m=>m&&m.bank).length};
function bankRows(){const sg=bankSig();if(bankMemo&&bankMemo.sg===sg)return bankMemo.rows;const rows=bankRows0();bankMemo={sg,rows};return rows}
async function setBank(r,on){
 if(r.kind==='solo'){const it=r.it;if(on)it.bank=true;else delete it.bank;it.updated=Date.now();it.local=!srv&&!dir;
  try{await tx('items','readwrite',s=>s.put(it))}catch(e){warn('mover no banco',e)}
  syncItem(it).then(dirLabel).catch(e=>{if(dir||srv)ui.alert('Não salvou na pasta: '+e.message)})}
 else{const m={...meta[r.k]};if(on){m.bank=true;delete m.des}else{delete m.bank;if(localMode())m.des=Date.now()}meta[r.k]=m;marcar('e:'+r.k,'w:'+workKey(r.k));await saveMeta()}}
async function toWish(r){await setBank(r,false);render();offerUndo('“'+r.title+'” foi para a lista de desejos.',async()=>{await setBank(r,true);render();toast('Desfeito.')})}
async function toBank(r){await setBank(r,true);render();offerUndo('“'+r.title+'” voltou para a '+BANCO+'.',async()=>{await setBank(r,false);render();toast('Desfeito.')})}
/* no modo manutenção, uma obra cujas edições estão todas no Banco ganha a etiqueta e o coração */
function wcOpts(w,st){const es=edsOf(w),bk=es.filter(bankEd),all=bk.length>0&&bk.length===es.length;return{miss:!st.own,bank:all,add:all?()=>toWishMany(bk,w):null}}
async function toWishMany(ks,title){for(const k of ks)await setBank({kind:'ed',k},false);render();offerUndo('“'+title+'” foi para a lista de desejos.',async()=>{for(const k of ks)await setBank({kind:'ed',k},true);render();toast('Desfeito.')})}
/* modo de exibição (cards/lista), o mesmo em todas as abas */
let vmode=ls.get('estante.vmode')==='lista'?'lista':'cards';
function viewToggle(after){const vt=mk('div','vtog');vt.setAttribute('role','group');vt.setAttribute('aria-label','Modo de exibição');
 const mark=()=>vt.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===vmode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 [['lista','Ver em lista',IC.list],['cards','Ver em cards',IC.grid]].forEach(([v,t,icn])=>{const b=mk('button');b.type='button';b.innerHTML=icn;b.title=t;b.setAttribute('aria-label',t);b.dataset.v=v;b.onclick=()=>{if(vmode===v)return;vmode=v;ls.set('estante.vmode',v);mark();after()};vt.append(b)});
 mark();return vt}
/* transforma um card em linha de lista (capa pequena, nome, detalhes e barra de progresso) */
function rowFromCard(c){const d=c.el,r=mk('div','mrow'+(d.classList.contains('miss')?' miss':'')+(d.classList.contains('bank')?' bank':'')),im=document.createElement('img'),src=d.querySelector('.thumb img');
 im.alt='';im.loading='lazy';im.decoding='async';if(src)im.src=src.getAttribute('src')||src.src;
 const cap=d.querySelector('.cap'),tx=mk('div','mtx');tx.append(mk('b',0,cap.firstChild?cap.firstChild.textContent:''));
 cap.querySelectorAll('small').forEach(x=>tx.append(mk('small',x.className||0,x.textContent)));
 if(c.tot){tx.append(mk('small',0,acq(c.own,c.tot)));const pb=mk('div','pb'),bi=document.createElement('i');bi.style.width=Math.round(100*c.own/c.tot)+'%';pb.append(bi);tx.append(pb)}
 r.append(im,tx);const add=d.querySelector('.addb');if(add)r.append(add);r.onclick=d.onclick;return r}
let bf={type:'Todos'};try{Object.assign(bf,JSON.parse(ls.get('estante.bank')||'{}'))}catch(e){warn('filtro do banco',e)}

/* ---------- Lista de desejos: página própria, com filtros ---------- */
let wf={q:'',type:'Todos',pub:'',state:'todas',sort:'obra',view:'cards'};try{Object.assign(wf,JSON.parse(ls.get('estante.wish')||'{}'))}catch(e){warn('filtros da lista de desejos',e)}
const wfSave=()=>ls.set('estante.wish',JSON.stringify(wf));
/* o cálculo da lista de desejos é guardado e só refeito quando algo muda (quantidade, marcações "tenho", datas de edição ou totais) */
let wishMemo=null;
const wishSig=()=>{let u=0,o=0;for(const i of items){u+=i.updated||0;if(i.owned)o++}return items.length+'|'+u+'|'+o+'|'+Object.values(meta).filter(m=>m&&m.bank).length+'|'+items.filter(i=>i.bank).length+'|'+(maint?1:0)+'|'+Object.entries(meta).map(([k,m])=>k+':'+(m.total||0)).join(',')};
function missData(){const o=HB;HB=true;try{return missData0()}finally{HB=o}}
function missData0(){const sg=wishSig();if(wishMemo&&wishMemo.sg===sg)return wishMemo.rows;const rows=[];
 for(const k of allEds()){const its=items.filter(i=>i.series===k),tot=seriesTotal(k),vs=[];
  for(let v=1;v<=tot;v++)if(!its.some(i=>i.volume===v&&i.owned))vs.push(v);
  const nov=its.filter(i=>i.volume==null&&!i.owned).length;if(!vs.length&&!nov)continue;
  rows.push({kind:'ed',k,w:workKey(k),title:edFull(k),ty:its[0]?.type||'Mangá',pub:mode(its.map(i=>i.publisher)),aut:mode(its.map(i=>i.author)),vs,nov,tot,have:its.filter(i=>i.owned).length,its})}
 items.filter(i=>!i.series&&!i.owned&&!i.bank).forEach(i=>rows.push({kind:'solo',it:i,title:i.title,ty:i.type,pub:i.publisher||'',aut:i.author||'',vs:[],nov:0,tot:0,have:0,its:[i]}));
 wishMemo={sg,rows};return rows}
const missCover=r=>{if(r.kind==='solo')return r.it.cover;const m=r.its.filter(i=>!i.owned&&i.cover),f=r.vs.length?m.find(i=>i.volume===r.vs[0]):null;return (f||m.slice().sort((a,b)=>volN(a)-volN(b))[0]||{}).cover||coverOf(r.its)};
const fl=n=>(n===1?'falta ':'faltam ')+n;
const wishCount=r=>r.kind==='solo'?1:r.vs.length+r.nov;
const wishN=()=>missData().reduce((a,r)=>a+wishCount(r),0);
function wishRows(){const t=norm(wf.q);
 const rows=missData().filter(r=>(wf.type==='Todos'||r.ty===wf.type)&&(!wf.pub||r.pub===wf.pub)&&
  (wf.state==='todas'||(wf.state==='andamento'?r.have>0:r.have===0))&&(!t||achaTudo([r.title,r.pub,r.aut].join(' '),t)));
 const al=(a,b)=>a.title.localeCompare(b.title,'pt',{numeric:true}),pc=r=>r.tot?(r.tot-r.vs.length)/r.tot:0;
 const cmp={obra:al,falta:(a,b)=>wishCount(a)-wishCount(b)||al(a,b),mais:(a,b)=>wishCount(b)-wishCount(a)||al(a,b),pct:(a,b)=>pc(b)-pc(a)||al(a,b)}[wf.sort]||al;
 return rows.sort(cmp)}
/* texto copiado: uma linha por título, ex.: “Medabots - Volumes 1, 3, 4” */
const wishLine=r=>{if(r.kind==='solo')return r.title+(r.aut?' - '+r.aut:'');
 const p=[];if(r.vs.length)p.push((r.vs.length===1?'Volume ':'Volumes ')+r.vs.join(', '));
 if(r.nov)p.push(r.nov+(r.nov===1?' volume sem número':' volumes sem número'));
 return r.title+(p.length?' - '+p.join(' + '):'')};
function renderWish(g,info){g.className='';
 const all=missData();wf.pub='';wf.state='todas'; /* o filtro por editora foi retirado */
 const bar=mk('div','wtool');wf.q=q; /* a busca do topo filtra a lista de desejos */
 const sel=(opts,val,fn)=>{const s=document.createElement('select');opts.forEach(([v,l])=>{const o=document.createElement('option');o.value=v;o.textContent=l;s.append(o)});s.value=val;s.onchange=()=>{fn(s.value);wfSave();fill()};return s};
 const types=[['Todos','Todos os tipos'],...TYPES.filter(x=>x[1]!=='Todos').map(([l,t])=>[t,l])];
  const clr=mk('button',0,'Limpar filtros'),cp=ib(IC.copy,'Copiar lista'),L=mk('div','mlist');cp.title='Copia o que falta de cada título (ex.: Medabots - Volumes 1, 3, 4) para colar onde quiser';
 const vt=viewToggle(()=>fill()); /* símbolos de grade e lista, no canto direito */
 bar.append(sel(types,wf.type,v=>wf.type=v),
  sel([['obra','Ordem alfabética'],['falta','Menos volumes faltando'],['mais','Mais volumes faltando'],['pct','Maior % que já tenho']],wf.sort,v=>wf.sort=v),clr,cp,vt);
 g.append(bar,L);let cur=[];
 const fill=()=>{cur=wishRows();L.innerHTML='';L.className=vmode==='lista'?'mlist':'grid';const n=cur.reduce((a,r)=>a+wishCount(r),0),ed=cur.filter(r=>r.kind==='ed').length,so=cur.length-ed;
  info.textContent=n+(n===1?' item':' itens')+' na lista de desejos'+(ed?' · '+ed+(ed===1?' edição':' edições'):'')+(so?' · '+so+(so===1?' avulso':' avulsos'):'');
  if(!cur.length){L.append(mk('div','empty',all.length?'Nada com esses filtros.':'Nada faltando.'));return}
  if(vmode!=='lista'){cur.forEach(r=>{
   if(r.kind==='solo')L.append(card(r.it.cover,r.title,[r.ty,r.aut].filter(Boolean).join(' · '),{},()=>openView(r.it)));
   else L.append(card(missCover(r),r.title,fl(wishCount(r))+(r.tot?' de '+r.tot:''),{},()=>openWE(r.w,r.k)))});return}
  cur.forEach(r=>{const d=mk('div','mrow'),im=document.createElement('img');im.alt='';im.loading='lazy';im.src=missCover(r)||NOCOVER_MISS;
   const tx=mk('div','mtx');tx.append(mk('b',0,r.title));
   if(r.kind==='ed'){const have=r.tot?r.tot-r.vs.length:r.have;
    tx.append(mk('small',0,acq(have,r.tot)+' · '+fl(wishCount(r))));
    if(r.tot){const pb=mk('div','pb'),bi=document.createElement('i');bi.style.width=Math.round(100*have/r.tot)+'%';pb.append(bi);tx.append(pb)}
    d.onclick=()=>openWE(r.w,r.k)}
   else{tx.append(mk('small',0,[r.ty,r.aut,r.pub].filter(Boolean).join(' · ')));d.onclick=()=>openView(r.it)}
   d.append(im,tx);L.append(d)})};
 clr.onclick=()=>{wf={q:'',type:'Todos',pub:'',state:'todas',sort:'obra'};q='';$('#q').value='';wfSave();render()};
 cp.onclick=()=>copyText(cur.map(wishLine).join('\n'));
 fill()}

/* ---------- leitor de código de barras (câmera) ---------- */

/* ---------- fechar clicando fora / ESC / início ---------- */
const setDel=e=>{$('#b_del').hidden=!e};
$('#b_cancel').onclick=()=>closeForm();
[['iv',()=>closeIv()],['modal',()=>closeForm()],['res',()=>$('#res').hidden=true],['cm',()=>$('#cm').hidden=true],['fm',()=>$('#fm_cx').click()],['sug',()=>$('#sug').hidden=true],['um',()=>$('#um_cx').click()],['web',()=>$('#w_cx').click()],['col',()=>$('#col_cx').click()]].forEach(([id,fn])=>{
 const o=$('#'+id);let d=false;o.addEventListener('pointerdown',e=>d=e.target===o);o.addEventListener('click',e=>{if(e.target===o&&d)fn()})});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;
 for(const [id,fn] of [['gm',()=>closeGm()],['col',()=>$('#col_cx').click()],['web',()=>$('#w_cx').click()],['um',()=>$('#um_cx').click()],['lb',()=>$('#lb').hidden=true],['crop',()=>$('#c_cancel').click()],['fm',()=>$('#fm_cx').click()],['sug',()=>$('#sug').hidden=true],['cm',()=>$('#cm').hidden=true],['res',()=>$('#res').hidden=true],['iv',()=>closeIv()],['modal',()=>closeForm()]])
  if(!$('#'+id).hidden){fn();break}});
$('#home').onclick=()=>{wish=false;bank=false;stats=false;srch=false;openWork=null;openUni=null;q='';$('#q').value='';filter='Todos';[...$('#chips').children].forEach(c=>c.classList.toggle('on',c.dataset.l==='Todos'));render();irY(0)};

/* ---------- imagem: arrastar, clicar, colar ---------- */
const drop=$('#drop');
drop.onclick=e=>{if(e.target.tagName==='IMG'&&pending){$('#lbi').src=pending;$('#lb').hidden=false}else $('#file').click()};
$('#lb').onclick=()=>$('#lb').hidden=true;

drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};
drop.ondragleave=()=>drop.classList.remove('over');
drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');const f=e.dataTransfer.files[0];if(f)handleFile(f)};
$('#file').onchange=e=>{if(e.target.files[0])handleFile(e.target.files[0]);e.target.value=''};
document.addEventListener('paste',e=>{
 if($('#modal').hidden||!$('#crop').hidden||!$('#col').hidden||!$('#web').hidden)return;
 for(const i of e.clipboardData.items)if(i.type.startsWith('image/')){handleFile(i.getAsFile());e.preventDefault();break}});
function handleFile(f){$('#res').hidden=true;if(!f.type.startsWith('image/')){ui.alert('Isso não parece uma imagem.');return}
 const r=new FileReader();r.onload=()=>startCrop(r.result);r.readAsDataURL(f)}

/* ---------- recorte ---------- */
let cs={x:0,y:0,w:0,h:0},cW=0,cH=0;
function startCrop(src,fr){$('#c_back').hidden=!fr;$('#crop').hidden=false;const im=$('#cimg');
 im.onload=()=>{cW=im.clientWidth;cH=im.clientHeight;cs={x:0,y:0,w:cW,h:cH};drawSel()};im.src=src}
function autoBox(im){
 const k=Math.min(1,400/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k));
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
 let d;try{d=x.getImageData(0,0,w,h).data}catch{return null}
 const bg=i=>d[i+3]<20||(d[i]>235&&d[i+1]>235&&d[i+2]>235);
 const rowC=y=>{let n=0;for(let a=0;a<w;a++)if(!bg((y*w+a)*4))n++;return n>w*.02};
 const colC=a=>{let n=0;for(let y=0;y<h;y++)if(!bg((y*w+a)*4))n++;return n>h*.02};
 let t=0,b=h-1,l=0,r=w-1;
 while(t<b&&!rowC(t))t++;while(b>t&&!rowC(b))b--;while(l<r&&!colC(l))l++;while(r>l&&!colC(r))r--;
 return {x:l/w,y:t/h,w:(r-l+1)/w,h:(b-t+1)/h}}
function autoSel(){const a=autoBox($('#cimg'));if(a&&a.w>.2&&a.h>.2)cs={x:a.x*cW,y:a.y*cH,w:a.w*cW,h:a.h*cH}}
$('#c_auto').onclick=()=>{cs={x:0,y:0,w:cW,h:cH};autoSel();drawSel()};
function drawSel(){const s=$('#sel').style;s.left=cs.x+'px';s.top=cs.y+'px';s.width=cs.w+'px';s.height=cs.h+'px'}
function drag(e,mode){e.preventDefault();e.stopPropagation();const sx=e.clientX,sy=e.clientY,o={...cs},cl=(v,a,b)=>Math.min(Math.max(v,a),b);
 const mv=ev=>{const dx=ev.clientX-sx,dy=ev.clientY-sy;
  if(mode==='m'){cs.x=cl(o.x+dx,0,cW-o.w);cs.y=cl(o.y+dy,0,cH-o.h)}
  else{ /* canto: o canto oposto fica parado */
   let x0=o.x,y0=o.y,x1=o.x+o.w,y1=o.y+o.h;
   if(mode.includes('l'))x0=cl(o.x+dx,0,x1-30);else x1=cl(o.x+o.w+dx,x0+30,cW);
   if(mode.includes('t'))y0=cl(o.y+dy,0,y1-30);else y1=cl(o.y+o.h+dy,y0+30,cH);
   cs={x:x0,y:y0,w:x1-x0,h:y1-y0}}
  drawSel()};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up)}
$('#sel').onpointerdown=e=>drag(e,'m');
$('#h1').onpointerdown=e=>drag(e,'tl');$('#h2').onpointerdown=e=>drag(e,'br');$('#h3').onpointerdown=e=>drag(e,'tr');$('#h4').onpointerdown=e=>drag(e,'bl');
function shrink(im,sx,sy,sw,sh){const k=Math.min(1,600/Math.max(sw,sh)),c=document.createElement('canvas');
 c.width=Math.round(sw*k);c.height=Math.round(sh*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
 x.imageSmoothingQuality='high';x.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
 let u=c.toDataURL('image/webp',.82);if(!u.startsWith('data:image/webp'))u=c.toDataURL('image/jpeg',.85);return u}
function applyCrop(){const im=$('#cimg'),k=im.naturalWidth/cW,r=cs,whole=r.x<1&&r.y<1&&r.w>cW-2&&r.h>cH-2;
 const nu=whole?shrink(im,0,0,im.naturalWidth,im.naturalHeight):shrink(im,r.x*k,r.y*k,r.w*k,r.h*k);
 if(cropCb){const cb=cropCb;cropCb=null;$('#crop').hidden=true;cb(nu);return}
 pending=nu;$('#crop').hidden=true;showCover()}
$('#c_ok').onclick=()=>applyCrop();
$('#c_back').onclick=()=>{$('#crop').hidden=true;$('#res').hidden=false};
$('#c_cancel').onclick=()=>{cropCb=null;$('#crop').hidden=true};
$('#b_crop').onclick=()=>{
 if(!pending)return;
 if(pending.startsWith('data:'))return startCrop(pending);
 const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const u=shrink(im,0,0,im.naturalWidth,im.naturalHeight);startCrop(u)}catch{ui.alert('Não deu pra recortar essa capa. Salve a imagem e arraste o arquivo aqui.')}};
 im.onerror=()=>ui.alert('Não deu pra recortar essa capa. Salve a imagem e arraste o arquivo aqui.');im.src=pending};

/* ---------- busca por ISBN ---------- */
const msg=t=>$('#isbnmsg').textContent=t;
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
const toData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
/* ---------- buscar capa ---------- */
$('#b_find').onclick=()=>{const i=formInfo(),t=$('#f_title').value.trim();
 $('#r_q').value=i.name||t;$('#r_v').value=i.vol;
 if(!$('#r_q').value.trim()&&!i.isbn){ui.alert('Preencha pelo menos o título, a edição ou o ISBN.');return}
 $('#res').hidden=false;search()};
$('#r_close').onclick=()=>$('#res').hidden=true;
$('#r_go').onclick=()=>search();
['#r_q','#r_v'].forEach(x=>$(x).onkeydown=e=>{if(e.key==='Enter')search()});
async function search(){
 const q=$('#r_q').value.trim(),vv=$('#r_v').value,g=$('#r_grid'),i=formInfo();g.innerHTML='';$('#r_msg').textContent='Buscando…';$('#r_go').disabled=true;
 let r;try{r=await searchBooks({...i,name:q,vol:vv})}finally{$('#r_go').disabled=false}
 const {cands,st}=r,list=cands.filter(c=>c.thumb);
 const qq=encodeURIComponent([q,vv!==''&&'vol '+vv,i.pub,'capa'].filter(Boolean).join(' '));
 $('#r_links').innerHTML='Não é a sua edição? Procure a capa exata em <a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q='+qq+'">Google Imagens</a> ou <a target="_blank" rel="noopener" href="https://www.amazon.com.br/s?k='+qq+'">Amazon</a>: botão direito na imagem → "Copiar imagem", volte aqui e aperte Ctrl+V.';
 const used=[i.isbn&&'ISBN '+i.isbn,i.aut&&'autor '+i.aut,i.pub&&'editora '+i.pub].filter(Boolean),okV=c=>vv===''||ent(c).vol===+vv||(!!i.isbn&&c.isbn===i.isbn),good=list.filter(c=>c.score>=2&&okV(c)),rest=list.filter(c=>!good.includes(c)).slice(0,12);
 $('#r_msg').textContent=(list.length?(good.length?good.length+(good.length===1?' capa bem provável. ':' capas bem prováveis. '):'Nenhuma capa bateu com certeza. ')+'Toque na certa (depois dá pra recortar). ':'Nada encontrado. Tente mudar a busca acima. ')+(used.length?'Busquei também por '+used.join(', ')+'. ':'')+st.filter(s=>s.err).map(s=>'Erro em '+s.src+': '+s.err).join(' · ');
 const sec=t=>{const h=mk('div','sub',t);h.style.gridColumn='1/-1';g.append(h)};
 const rcCard=c=>{const d=document.createElement('div');d.className='rc';
  const im=document.createElement('img');im.src=c.thumb;im.alt='';im.loading='lazy';im.onerror=()=>d.remove();
  const tag=[c.isbn&&c.isbn===i.isbn?'ISBN igual':'',vv!==''&&ent(c).vol===+vv?'Vol. '+vv:''].filter(Boolean).join(' · '),
   p=document.createElement('div');p.textContent=(c.title||'')+(c.publisher?' — '+c.publisher:'')+' · '+c.src;if(tag)p.prepend(mk('b','ok',tag+' · '));
  d.append(im,p);d.onclick=()=>pick(c);g.append(d)};
 if(good.length){sec('Mais prováveis');good.forEach(rcCard)}
 if(rest.length){sec(good.length?'Outras opções':'Resultados');rest.forEach(rcCard)}}
async function pick(c){
 $('#r_msg').textContent='Carregando imagem...';let data=null;
 const bl=await getImg(coverUrls(c));if(bl)data=await toData(bl);
 if(c.isbn&&!$('#f_isbn').value.trim())$('#f_isbn').value=c.isbn;
 if(c.authors&&!$('#f_aut').value.trim())$('#f_aut').value=c.authors;
 if(c.subtitle&&!$('#f_sub').value.trim())$('#f_sub').value=c.subtitle;
 if(c.publisher&&!$('#f_pub').value.trim())$('#f_pub').value=c.publisher;
 $('#res').hidden=true;
 if(data)startCrop(data,true);
 else{pending=c.big;showCover();msg('Usei o link direto da capa (não deu pra recortar). Se quiser recortar, salve a imagem e arraste aqui.')}}

/* ---------- backup ---------- */
$('#exp').onclick=async()=>{const b=$('#exp'),loc=localMode(),pack={versao:SCHEMA,items:items.map(({local,...i})=>i),meta,works,franq};
 /* sem servidor: o arquivo também diz o que mudou SÓ neste aparelho, para o Importar (no servidor) aplicar apenas isso */
 const tem=new Set(items.map(i=>i.id));pack.remove=tombs.map(t=>t.id).filter(id=>!tem.has(id));   /* só o que você mandou Excluir */
 if(loc){pack.alteradoAqui={items:items.filter(i=>i.local).map(i=>i.id),meta:diffKeys(meta,baseMeta&&baseMeta.meta),works:diffKeys(works,baseMeta&&baseMeta.works),franq:diffKeys(franq,baseMeta&&baseMeta.franq)};
  const sumiu=(cur,base)=>Object.keys(base||{}).filter(k=>!(k in cur));pack.apagados={works:sumiu(works,baseMeta&&baseMeta.works),franq:sumiu(franq,baseMeta&&baseMeta.franq)}}   /* associações e nomes removidos por completo */
 const txt=JSON.stringify(pack,null,1);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download='Acervo Cellos backup - '+new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit'}).replace(/\//g,' ')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 if(!loc){setBtn(b,IC.check,'Backup exportado');setTimeout(()=>setBtn(b,IC.up,'Exportar backup'),1800)}
 if(loc){ls.set('estante.exportedAt',Date.now());setBtn(b,IC.check,'Backup salvo no aparelho');setTimeout(()=>{expLbl='';updExpLabel()},2200)}};
$('#imp').onclick=()=>$('#impf').click();
$('#impf').onchange=async e=>{const f=e.target.files[0];if(!f)return;
 try{const raw=JSON.parse(await f.text()),d=validateData(raw),ah=raw&&raw.alteradoAqui,only=ah?new Set((ah.items||[]).map(String)):null,loc=localMode();let nIt=0;
  /* o que foi removido por completo no outro aparelho sai daqui também (no backup completo: obra que veio no arquivo sem esses dados) */
  if(ah){for(const k of raw.apagados?.works||[])delete works[k];for(const k of raw.apagados?.franq||[])delete franq[k]}
  else{const vieram=new Set((raw.items||[]).map(i=>i&&i.title));for(const k of Object.keys(works))if(vieram.has(k)&&!(k in (d.works||{})))delete works[k]}
  for(const id of d.remove){const o0=items.find(i=>i.id===id);if(o0)delCover(o0);await tx('items','readwrite',s=>s.delete(id));items=items.filter(i=>i.id!==id);addTomb(id)}
  for(const it of d.items||[]){if(only&&!only.has(it.id))continue;const o=items.find(i=>i.id===it.id);
   if(o&&only&&(it.updated||0)<=(o.updated||0))continue;   /* arquivo de alterações: o que já está aqui e é igual ou mais novo fica como está */
   if(o&&o.cover&&!it.cover)it.cover=o.cover;if(o&&o.updated&&!it.updated)it.updated=o.updated;
   if(loc){const same=o&&JSON.stringify({...o,local:0})===JSON.stringify({...it,local:0});it.local=same?o.local:true}   /* sem servidor, o que muda fica marcado como “só deste aparelho” */
   await tx('items','readwrite',s=>s.put(it));const k=items.findIndex(i=>i.id===it.id);k>=0?items[k]=it:items.push(it);nIt++}
  const pick=(obj,keys)=>Object.keys(obj||{}).filter(k=>!ah||(keys||[]).includes(k));
  for(const k of pick(d.meta,ah&&ah.meta)){const v=d.meta[k],n={...meta[k],...v};if(!v.bank&&(!ah||v.des)){if(loc&&n.bank)n.des=Date.now();delete n.bank}if(v.bank||!loc)delete n.des;meta[k]=n}
  for(const k of pick(d.works,ah&&ah.works))works[k]=d.works[k];for(const k of pick(d.franq,ah&&ah.franq))franq[k]=d.franq[k];
  if(migrateModel()|fixOrders())await persistAll();await saveMeta();render();toast('Importado: '+(only?nIt:d.items.length)+' itens.'+(d.bad.length?' '+d.bad.length+' inválido(s) ignorado(s).':''),d.bad.length?8000:3200);if(d.bad.length)warn('importação ignorou itens',d.bad.join(' | '));checkDupes();try{await saveCovers(d.items||[])}catch(e){ui.alert('Importou, mas não salvou as capas na pasta: '+e.message)}}
 catch(e){ui.alert('Não consegui importar: '+((e&&e.message)||'arquivo inválido')+'.')}e.target.value=''};

/* ---------- pasta no computador (banco de imagens + dados) ---------- */
let dir=null,srv=false;const post=async(u,b)=>{const r=await fetch(u,{method:'POST',body:b});if(!r.ok)throw new Error('servidor '+r.status)};
const put=(p,d)=>srv?post(p==='dados.json'?'api/dados':'api/capa?f='+encodeURIComponent(p),d):wr(p,d);const ready=a=>srv||dirOK(a);
async function delFile(f){if(!f)return;try{if(srv)await post('api/apagar?f='+encodeURIComponent(f),'');else if(dir&&await dirOK(true)){const p=f.split('/');let d=dir;for(const x of p.slice(0,-1))d=await d.getDirectoryHandle(x);await d.removeEntry(p[p.length-1])}}catch(e){warn('apagar '+f,e)}}
const diskFile=it=>it.file||(it.cover&&!isData(it.cover)&&it.cover.startsWith('capas/')?it.cover:null);
const delCover=it=>[...new Set([diskFile(it),fname(it)])].filter(f=>f&&f.startsWith('capas/')).forEach(delFile);
const slug=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
const ext=it=>isData(it.cover)&&it.cover.startsWith('data:image/webp')?'.webp':'.jpg';
const fname=it=>it.file||('capas/'+slug(it.title)+'-'+it.id+ext(it));
function niceName(it){const base=slug(it.series?it.series+(it.volume!=null?'-'+String(it.volume).padStart(2,'0'):''):it.title)||'capa';
 const f='capas/'+base+ext(it);return items.some(o=>o.id!==it.id&&o.file===f)?'capas/'+base+'-'+it.id.slice(-4)+ext(it):f}
const isData=c=>c&&c.startsWith('data:');
const isHttp=c=>/^https?:/i.test(c||'');
/* baixa a capa que estava só como link, converte e dá nome de arquivo em capas/ */
async function localize(it){if(!isHttp(it.cover))return false;
 const u=it.cover,bare=u.split('?')[0],orig=bare.replace(/^https?:\/\/i\d\.wp\.com\//,'https://');
 const b=await getImg([...new Set([u,bare,orig])]);if(!b)return false;
 try{const im=await loadImg(await toData(b));it.cover=shrink(im,0,0,im.naturalWidth,im.naturalHeight)}catch{return false}
 it.file=niceName(it);return true}
let healing=false;
/* capas que ainda estão só como link (de buscas antigas) são baixadas e gravadas na pasta capas/ */
async function healCovers(manual){
 if(healing)return;const todo=items.filter(i=>isHttp(i.cover));if(!todo.length)return;
 if(!await ready(!!manual))return;healing=true;let ok=0,fail=0,streak=0;
 try{const q=[...todo];
  await Promise.all(Array.from({length:4},async()=>{while(q.length){const it=q.shift();
   if(await localize(it)){streak=0;try{await put(fname(it),await (await fetch(it.cover)).blob());await tx('items','readwrite',s=>s.put(it));ok++}catch{fail++}}else{fail++;if(++streak>=10)q.length=0}
   if((ok+fail)%10===0)toast('Salvando capas na pasta… '+(ok+fail)+' de '+todo.length,2500)}}));
  if(ok){await syncJson();render()}
  if(ok||fail)toast((ok?ok+' capa(s) baixada(s) e salvas em capas/.':'')+(fail?' '+fail+' não baixaram ('+imgErr+'); tento de novo na próxima vez.':''),8000)
 }finally{healing=false}}
async function dirLabel(){const b=$('#dirb');b.hidden=srv||!window.showDirectoryPicker;setBtn(b,IC.folder,dir?dir.name+(await dirOK(false)?'':' (reconectar)'):'Pasta')}
async function dirOK(ask){if(!dir)return false;const o={mode:'readwrite'};try{if(await dir.queryPermission(o)==='granted')return true;return !!ask&&await dir.requestPermission(o)==='granted'}catch{return false}}
async function wr(path,data){const p=path.split('/');let d=dir;for(const x of p.slice(0,-1))d=await d.getDirectoryHandle(x,{create:true});
 const w=await (await d.getFileHandle(p[p.length-1],{create:true})).createWritable();await w.write(data);await w.close()}
async function syncJson(){if(!await ready(true))return;
 await put('dados.json',JSON.stringify({versao:SCHEMA,items:items.map(({local,...i})=>({...i,cover:isData(i.cover)?fname(i):i.cover||null})),meta,works,franq:franqOut()},null,1))}
async function syncItem(it){if(!await ready(true))return;if(isData(it.cover))await put(fname(it),await (await fetch(it.cover)).blob());await syncJson()}
/* grava em capas/ as imagens que ainda estão só na memória (ex.: vindas de uma importação) e atualiza o dados.json */
async function saveCovers(list){if(!await ready(true))return;let ch=false;
 for(const it of list){if(!isData(it.cover))continue;
  if(!it.cover.startsWith('data:image/webp')){try{const im=await loadImg(it.cover),u=shrink(im,0,0,im.naturalWidth,im.naturalHeight);if(u.startsWith('data:image/webp')){it.cover=u;it.file=null}}catch(e){warn('converter capa para webp',e)}}
  if(!it.file)it.file=niceName(it);
  await put(fname(it),await (await fetch(it.cover)).blob());await tx('items','readwrite',s=>s.put(it));ch=true}
 if(ch)await syncJson()}
async function syncAll(){if(!await ready(true)){ui.alert('Sem permissão pra escrever na pasta.');return}
 await healCovers(true);let n=0;
 for(const it of items)if(isData(it.cover)&&!it.cover.startsWith('data:image/webp')){try{const im=await loadImg(it.cover),u=shrink(im,0,0,im.naturalWidth,im.naturalHeight);if(u.startsWith('data:image/webp')){it.cover=u;it.file=null}}catch(e){warn('converter capa para webp',e)}}
 for(const it of items)if(isData(it.cover)&&!it.file)it.file=niceName(it);
 await tx('items','readwrite',s=>{items.forEach(i=>s.put(i))});
 for(const it of items)if(isData(it.cover)){await put(fname(it),await (await fetch(it.cover)).blob());n++}
 for(const [k,v] of Object.entries(franq))if(isData(v.cover)){await put(franqFile(k,v),await (await fetch(v.cover)).blob());n++}
 await syncJson();toast('Pasta '+(srv?'do projeto':'"'+dir.name+'"')+' atualizada: '+n+' capas + dados.json.')}
async function restore(){const d=validateData(JSON.parse(await (await (await dir.getFileHandle('dados.json')).getFile()).text()));
 for(const it of d.items||[]){if(it.cover&&!isData(it.cover)&&!/^https?:/.test(it.cover)){try{const p=it.cover.split('/');it.cover=await toData(await (await (await dir.getDirectoryHandle(p[0])).getFileHandle(p[1])).getFile())}catch{it.cover=null}}
  await tx('items','readwrite',s=>s.put(it));const k=items.findIndex(i=>i.id===it.id);k>=0?items[k]=it:items.push(it)}
 for(const k in d.meta||{})meta[k]={...meta[k],...d.meta[k]};for(const k in d.works||{})works[k]={...works[k],...d.works[k]};await restoreFranq(d);if(migrateModel()|fixOrders())await persistAll();await saveMeta();render();toast('Carregado da pasta: '+(d.items||[]).length+' itens.')}
$('#dirb').onclick=async()=>{
 if(srv){try{await syncAll()}catch(e){ui.alert('Falhou: '+e.message)}return}
 try{
  if(dir){const c=await ui.choose('Pasta atual: "'+dir.name+'".',{ok:'Salvar tudo nela',alt:'Escolher outra pasta'});if(c===null)return;if(c){await syncAll();return}}
  dir=await showDirectoryPicker({mode:'readwrite'});await tx('meta','readwrite',s=>s.put(dir,'dir'));dirLabel();
  let has=true;try{await dir.getFileHandle('dados.json')}catch{has=false}
  if(has){let c=true;if(items.length){c=await ui.choose('Essa pasta já tem uma estante salva.',{ok:'Carregar pra cá',alt:'Sobrescrever a pasta com a atual'});if(c===null)return}c?await restore():await syncAll()}else await syncAll()
 }catch(e){if(e.name!=='AbortError')ui.alert('Não deu certo: '+e.message)}};

const sigData=()=>{const t=JSON.stringify([[...items].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0),meta,works,franq]); /* a ordem dos itens não importa: o IndexedDB devolve por id */let x=5381;for(let i=0;i<t.length;i+=5)x=(x*33^t.charCodeAt(i))|0;return t.length+':'+x};
let revealed=false;
function revealApp(){if(revealed)return;revealed=true;const r=document.documentElement;
 Promise.race([document.fonts&&document.fonts.ready||Promise.resolve(),new Promise(res=>setTimeout(res,900))]).then(()=>{fitBrand();requestAnimationFrame(()=>{
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){r.classList.add('intro');const fim=()=>r.classList.remove('intro'),b2=document.querySelector('.brand .b2');if(b2)b2.addEventListener('animationend',fim,{once:true});setTimeout(fim,8000)}  /* a classe sai quando o CELLOS termina de aparecer (tempos no painel do estante.css) */r.classList.remove('boot')})})}
async function pull(){if(dir&&!srv)return;try{const r=await fetch('dados.json?'+Date.now(),{cache:'no-store'});if(!r.ok){if(srv&&items.length)await syncAll();return}let d=await r.json();try{d=validateData(d)}catch(e){ui.alert('O dados.json não foi lido ('+e.message+'). Nada foi alterado.');return}
 if(d.bad.length){warn('dados.json: itens ignorados',d.bad.join(' | '));ui.alert(d.bad.length+' item(ns) do dados.json estavam inválidos e foram ignorados:\n'+d.bad.slice(0,6).join('\n'))}
 const rem0=d.items,old={items,meta,works,franq},before=sigData();
 if(srv){items=rem0;meta=d.meta||{};works=d.works||{};franq=d.franq||{}}
 else{ /* sem servidor: o site manda, mas o que é só deste aparelho (itens locais, apagados, mudanças em meta/obras/franquias) continua valendo */
  tombs=tombs.filter(t=>rem0.some(r=>r.id===t.id));
  items=clone(rem0);meta=clone(d.meta);works=clone(d.works);franq=clone(d.franq);migrateModel();fixOrders();   /* o site, já com as mesmas migrações do local */
  const rN={items,meta,works,franq};items=old.items;meta=old.meta;works=old.works;franq=old.franq;
  const loc=items.filter(i=>i.local),gone=new Set(tombs.map(t=>t.id));
  items=rN.items.filter(r=>!gone.has(r.id)).map(r=>{const l=loc.find(x=>x.id===r.id);return l&&(l.updated||0)>(r.updated||0)?l:r});
  loc.forEach(l=>{if(!rN.items.some(r=>r.id===l.id)&&!gone.has(l.id))items.push(l)});
  const b=baseMeta;meta=mergeMeta(old.meta,b&&b.meta,rN.meta,items);works=merge3(old.works,b&&b.works,rN.works);franq=merge3(old.franq,b&&b.franq,rN.franq);
  baseMeta=clone({meta:rN.meta,works:rN.works,franq:rN.franq})}   /* cópia de verdade: senão o que se muda no aparelho “muda o site” junto e some da exportação */
 const mg=migrateModel(),fo=fixOrders();if(!srv)await saveTombs();if(!mg&&!fo&&sigData()===before){items=old.items;meta=old.meta;works=old.works;franq=old.franq;if(!srv)await tx('meta','readwrite',st=>st.put(baseMeta,'base'));checkDupes();return}await tx('items','readwrite',s=>{s.clear();items.forEach(i=>s.put(i))});await tx('meta','readwrite',s=>{if(!srv)s.put(baseMeta,'base');s.put(meta,'series');s.put(works,'works');return s.put(franq,'franq')});if(fo||mg)await saveMeta();render();checkDupes()}catch(e){warn('sincronizar com o dados.json',e)}}
(async()=>{try{db=await idb();items=await tx('items','readonly',s=>s.getAll())||[];meta=(await tx('meta','readonly',s=>s.get('series')))||{};works=(await tx('meta','readonly',s=>s.get('works')))||{};franq=(await tx('meta','readonly',s=>s.get('franq')))||{};dir=(await tx('meta','readonly',s=>s.get('dir')))||null;tombs=(await tx('meta','readonly',s=>s.get('removed')))||[];baseMeta=(await tx('meta','readonly',s=>s.get('base')))||null}
 catch{ui.alert('Seu navegador bloqueou o armazenamento local, então nada será salvo.')}
 try{srv=(await fetch('api/ping',{cache:'no-store'})).ok}catch{/* sem servidor.py: modo navegador */}
  maintInit();
 if(!srv&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});   /* pede ao navegador para não apagar os dados deste aparelho */
 try{if(migrateModel()|fixOrders())persistAll().catch(e=>warn('salvar migração',e))}catch(e){warn('migração do modelo',e)}if(items.length){applyView(wantView);viewReady=true}render();restoreY();dirLabel();revealApp();pull().finally(()=>{if(!viewReady){applyView(wantView);viewReady=true;render()}restoreY();wantY=null;healCovers()})})();
const cw=$('#cw');
/* o controle é por degraus: o valor do <input> é o número do nível (0, 1, 2…), e os pixels vêm de NIVEIS_CAPAS (no topo deste arquivo) */
const cwCel=matchMedia('(max-width:899px), (pointer:coarse)');   /* celular OU tablet */
const cwNiveis=()=>cwCel.matches?NIVEIS_CAPAS.celular:NIVEIS_CAPAS.desktop;
const cwKey=()=>'estante.cwn.'+(cwCel.matches?'cel':'desk');
/* enquanto você não escolher: celular no menor (3 capas por linha), computador no nível do meio */
const setCw=()=>{const n=cwNiveis(),i=Math.min(n.length-1,Math.max(0,+cw.value||0));document.documentElement.style.setProperty('--cw',n[i]+'px');cw.style.setProperty('--q',n.length>1?i/(n.length-1):0);cw.setAttribute('aria-valuetext','Nível '+(i+1)+' de '+n.length)};
const cfgCw=()=>{const n=cwNiveis();cw.min=0;cw.max=n.length-1;cw.step=1;const sv=ls.get(cwKey());cw.value=(sv!=null&&sv!==''&&+sv<n.length)?+sv:(cwCel.matches?0:(n.length-1)>>1);setCw()};
cfgCw();cwCel.addEventListener('change',cfgCw);
cw.oninput=()=>{setCw();ls.set(cwKey(),cw.value)};

/* “Cellos” com exatamente a largura de “Acervo”: ajusta o espaçamento entre as letras (e o tamanho, se precisar) */
function fitBrand(){document.querySelectorAll('.bt').forEach(bt=>{const a=bt.querySelector('.b1'),c=bt.querySelector('.b2');if(!a||!c)return;
 const n=c.textContent.length;if(n<2)return;
 const wA=a.getBoundingClientRect().width-parseFloat(getComputedStyle(a).letterSpacing||0);if(!wA)return;
 c.style.letterSpacing='0px';c.style.marginRight='0px';c.style.fontSize='';
 let fs=parseFloat(getComputedStyle(c).fontSize),w0=c.getBoundingClientRect().width;
 if((wA-w0)/(n-1)<fs*.04){fs=fs*wA/(w0+(n-1)*fs*.04);c.style.fontSize=fs+'px';w0=c.getBoundingClientRect().width}
 const ls=(wA-w0)/(n-1);c.style.letterSpacing=ls+'px';c.style.marginRight=(-ls)+'px'})}
fitBrand();addEventListener('load',fitBrand);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitBrand);
let rzT;addEventListener('resize',()=>{if(ls.get(cwKey())!=null)return;clearTimeout(rzT);rzT=setTimeout(cfgCw,120)});

/* ---------- tema, menu e abas ---------- */
/* temas: Sistema, Light, Dark e as paletas (cada uma é um bloco [data-theme=...] no CSS) */
const THEME_LIST=[['cinna','Cinna'],['sage','Sage'],['ocean','Ocean'],['sunset','Sunset'],['lavender','Lavender'],['mustard','Mustard'],['teal','Teal/Gray'],['berry','Berry'],['sepia','Sepia'],['midnight','Midnight'],['forest','Forest'],['crimson','Crimson'],['eva','EVA'],['lagoon','Lagoon'],['orchid','Orchid'],['amber','Amber'],['ember','Ember'],['royal','Royal']],
 DARK_IDS=new Set(['dark','midnight','forest','eva','crimson','lagoon','orchid','amber','ember','royal']);
const THEME_NAMES={system:'Sistema',light:'Light',dark:'Dark',...Object.fromEntries(THEME_LIST)};
let themePref=THEME_NAMES[ls.get('estante.theme')]?ls.get('estante.theme'):'system';
const mqDark=matchMedia('(prefers-color-scheme:dark)');
function applyTheme(){const r=document.documentElement;r.dataset.theme=themePref==='system'?(mqDark.matches?'dark':'light'):themePref;r.dataset.mode=DARK_IDS.has(r.dataset.theme)?'dark':'light';
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(r).getPropertyValue('--bg').trim()||'#ffffff';
 $('#themeNow').textContent=THEME_NAMES[themePref];markThemes()}
function setTheme(t,save){themePref=THEME_NAMES[t]?t:'system';if(save){ls.set('estante.theme',themePref);const r=document.documentElement;r.classList.add('tt');clearTimeout(setTheme._t);setTheme._t=setTimeout(()=>r.classList.remove('tt'),600)}applyTheme()}
mqDark.addEventListener('change',()=>{if(themePref==='system')applyTheme()});
const thm=document.createElement('div');thm.id='thm';thm.className='thm';thm.hidden=true;thm.setAttribute('role','dialog');thm.setAttribute('aria-modal','true');thm.setAttribute('aria-label','Temas');
{const sv=(p,w=22)=>'<svg viewBox="0 0 24 24" width="'+w+'" height="'+w+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
 const opt=[['system','Sistema',sv('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>')],['light','Light',sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')],['dark','Dark',sv('<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" fill="currentColor"/>')]];
 thm.innerHTML='<div class="thm-box"><header class="thm-h"><button type="button" id="thm_x" aria-label="Voltar">'+sv('<path d="M15 5l-7 7 7 7"/>')+'</button><h2>Temas</h2><span></span></header>'
  +'<h3>Esquema de cores</h3>'
  +'<div class="opts">'+opt.map(([id,n,ic])=>'<button type="button" class="opt" data-t="'+id+'" aria-pressed="false">'+ic+'<span>'+n+'</span></button>').join('')+'</div>'
  +'<hr><h3>Outros temas</h3>'
  +'<div class="tiles">'+THEME_LIST.map(([id,n])=>'<button type="button" class="tl" data-t="'+id+'" aria-pressed="false"><span class="tile" data-theme="'+id+'"><i class="ts"></i><i class="tb"></i><i class="tc c1"></i><i class="tc c2"></i><b class="ck">'+sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>',13)+'</b></span><span>'+n+'</span></button>').join('')+'</div></div>'}
document.body.append(thm);
function markThemes(){thm.querySelectorAll('[data-t]').forEach(b=>{const on=b.dataset.t===themePref;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
const openThemes=()=>{thm.hidden=false;markThemes();$('#thm_x').focus()},closeThemes=()=>{thm.hidden=true};
thm.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){setTheme(b.dataset.t,true);return}if(e.target===thm||e.target.closest('#thm_x'))closeThemes()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!thm.hidden)closeThemes()});
$('#themes').onclick=()=>{closeGm();openThemes()};
setTheme(themePref,false);
function setMaint(v,save){maint=v;if(save){maintPref=v;ls.set('estante.maint',v?'1':'')}$('#maint').setAttribute('aria-checked',v);$('#mbadge').hidden=!v;document.documentElement.toggleAttribute('data-maint',v)}
$('#maint').onclick=()=>{setMaint(!maint,true);openWork=null;openUni=null;render();irY(0)};
$('#mbadge').onclick=()=>{setMaint(false,true);openWork=null;openUni=null;render();irY(0)};
const maintPode=()=>srv&&matchMedia('(min-width:900px)').matches;   /* servidor rodando e tela de computador */
const maintInit=()=>{$('#maintbox').style.display=srv?'':'none';setMaint(maintPref&&maintPode(),false)};
maintInit();
matchMedia('(min-width:900px)').addEventListener('change',e=>{setMaint(maintPref&&maintPode(),false);openWork=null;openUni=null;render()});
const mq=matchMedia('(max-width:899px)'),drawer=o=>{$('#side').classList.toggle('open',o);$('#scrim').hidden=!o;tabState()};
const place=()=>{(mq.matches?$('#chipsM'):$('#chipsD')).append($('#chips'));if(!mq.matches)drawer(false)};
/* arrastar o menu para o lado fecha (só toque); solta antes de 1/3 e ele volta */
{const sd=$('#side'),sc=$('#scrim');let st=null;
 sd.addEventListener('pointerdown',e=>{if(!mq.matches||!sd.classList.contains('open')||e.pointerType==='mouse'||e.target.closest('input[type=range],select'))return;st={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,drag:false,dx:0}});
 sd.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;
  if(!st.drag){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.3&&dx<0){st.drag=true;try{sd.setPointerCapture(e.pointerId)}catch(_){}sd.style.transition='none';sc.style.transition='none'}else if(Math.abs(dy)>10){st=null;return}}
  if(st.drag){st.dx=Math.min(0,dx);sd.style.transform='translateX('+st.dx+'px)';sc.style.opacity=Math.max(0,1+st.dx/sd.offsetWidth)}});
 const end=e=>{if(!st||e.pointerId!==st.id)return;const s=st;st=null;if(!s.drag)return;const w=sd.offsetWidth,v=s.dx/Math.max(1,performance.now()-s.t),close=s.dx<-w*.33||v<-.5;
  sd._dragged=true;setTimeout(()=>sd._dragged=false,60);sd.style.transition='';sc.style.transition='';sd.style.transform=close?'translateX(-104%)':'translateX(0)';sc.style.opacity=close?'0':'';
  if(close)drawer(false);setTimeout(()=>{sd.style.transform='';sc.style.opacity=''},480)};
 sd.addEventListener('pointerup',end);sd.addEventListener('pointercancel',end);
 sd.addEventListener('click',e=>{if(sd._dragged){e.stopPropagation();e.preventDefault()}},true)}
mq.addEventListener('change',place);place();
$('#t_menu').onclick=()=>drawer(true);$('#mhome').onclick=()=>$('#home').click();$('#scrim').onclick=$('#sbx').onclick=()=>drawer(false);
$('#side').addEventListener('click',e=>{if(mq.matches&&e.target.closest('#home,#exp,#imp,#dirb'))drawer(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#scrim').hidden)drawer(false)});
$('#t_home').onclick=()=>$('#home').click();
$('#t_search').onclick=()=>{srch=true;stats=false;wish=false;bank=false;openWork=null;openUni=null;filter='Todos';[...$('#chips').children].forEach(c=>c.classList.toggle('on',c.dataset.l==='Todos'));render();irY(0);$('#q').focus()};
/* aba de baixo marcada: Menu (menu aberto), Buscar (buscando) ou Início */
function tabState(){const dr=$('#side').classList.contains('open'),sr=srch;
 $('#t_menu').classList.toggle('on',dr);$('#t_search').classList.toggle('on',!dr&&sr);$('#t_home').classList.toggle('on',!dr&&!sr)}


/* ---------- barra lateral recolhida (só o símbolo) ---------- */
function setSb(m){const r=document.documentElement;if(m)r.dataset.sb='min';else delete r.dataset.sb;ls.set('estante.sb',m?'min':'');
 const b=$('#sbt'),t=m?'Expandir barra lateral':'Recolher barra lateral';b.title=t;b.setAttribute('aria-label',t);document.querySelector('aside').title=m&&matchMedia('(min-width:900px)').matches?'Clique para expandir a barra lateral':'';fitBrand();if(window.ajustaBarra)ajustaBarra()}
$('#sbt').onclick=()=>setSb(document.documentElement.dataset.sb!=='min');
/* barra recolhida: qualquer clique nela (menos na engrenagem) expande */
document.querySelector('aside').addEventListener('click',e=>{if(document.documentElement.dataset.sb!=='min'||!matchMedia('(min-width:900px)').matches||e.target.closest('.sbb,#sbt'))return;e.stopPropagation();e.preventDefault();setSb(false)},true);
setSb(document.documentElement.dataset.sb==='min');

/* texto da busca do topo: curto no celular e específico na lista de desejos */
function qPh(){const i=$('#q');if(!i)return;i.placeholder=matchMedia('(max-width:899px)').matches?'Buscar título, autor, ISBN…':'Busque por título, edição, autor, editora, ISBN…'}
matchMedia('(max-width:899px)').addEventListener('change',qPh);qPh();
/* passou de celular para computador (ou o contrário): redesenha para o botão lista/grade mudar de lugar */
matchMedia('(max-width:899px)').addEventListener('change',()=>render());
/* teclado no celular: enquanto se digita, a tela mantém a altura de antes, e o teclado passa por cima da barra */
{let cheia=0,larg=innerWidth;
 const digita=()=>{const a=document.activeElement;return !!a&&a.matches('input:not([type=checkbox]):not([type=range]):not([type=file]),textarea')};
 const solta=()=>{cheia=0;document.body.style.height=''};
 const prende=()=>{if(!matchMedia('(max-width:899px)').matches)return;cheia=Math.max(cheia,innerHeight);document.body.style.height=cheia+'px'};
 const reve=()=>{if(innerWidth!==larg){larg=innerWidth;solta()}if(digita())prende();else if(cheia&&innerHeight>cheia-144)solta()};
 addEventListener('focusin',()=>{if(digita())prende()});addEventListener('resize',reve);addEventListener('focusout',()=>setTimeout(reve,350))}

/* ---------- painel lateral: ocupa a altura toda, sem rolagem. Falta espaço: aperta (2 níveis) e, por último, reduz tudo por igual.
   Sobra espaço: as linhas do menu crescem e o resto vai para antes de “Visualização” e do resumo. O logo fica sempre na mesma altura. ---------- */
{const sd=$('#side'),sb=sd.querySelector('.sbody'),sec=[...sb.querySelectorAll(':scope>.sect')].pop(),res=$('#sumc');let raf=0;
 const sobra=()=>sb.scrollHeight>sb.clientHeight+1;
 const reparte=()=>{const v=[...sb.children].filter(c=>c.offsetHeight),linhas=[...sb.querySelectorAll('.chips button,.dn')].filter(x=>x.offsetHeight);
  if(!v.length||!linhas.length)return;
  let livre=Math.floor(sb.getBoundingClientRect().bottom-parseFloat(getComputedStyle(sb).paddingBottom)-v[v.length-1].getBoundingClientRect().bottom);
  if(livre<=0)return;
  /* proporção áurea: 61,8% da sobra para as linhas, 38,2% para separar os grupos (e essa parte também se divide em 61,8 / 38,2) */
  const base=linhas[0].offsetHeight,mais=Math.max(0,Math.min(55-base,Math.floor(livre*.618/linhas.length)));
  if(mais){linhas.forEach(x=>x.style.height=base+mais+'px');livre-=mais*linhas.length}
  const maior=Math.floor(livre*.618);[[sec,maior],[res,livre-maior]].forEach(([x,m])=>x.style.marginTop=parseFloat(getComputedStyle(x).marginTop)+m+'px')};
 const ajusta=()=>{raf=0;delete sd.dataset.fit;[...sb.children,sec,res].forEach(c=>{c.style.zoom='';c.style.marginTop=''});
  document.querySelectorAll('#chips button,#dnav .dn').forEach(x=>x.style.height='');
  if(!sb.clientHeight)return;   /* barra recolhida */
  for(const n of ['1','2','3']){if(!sobra())break;sd.dataset.fit=n}
  /* nível 3: menu em duas colunas. Se ainda faltar (celular deitado), reduz tudo, até 50% */
  if(sobra()){for(let z=.96;z>=.5&&sobra();z-=.04)[...sb.children].forEach(c=>c.style.zoom=z)}else{reparte();for(let k=0;k<20&&sobra();k++)res.style.marginTop=parseFloat(getComputedStyle(res).marginTop)-1+'px'}};   /* corrige sobra de 1–2 px por arredondamento */
 const agenda=()=>{if(!raf)raf=requestAnimationFrame(ajusta)};
 if(window.ResizeObserver)new ResizeObserver(agenda).observe(sb);
 new MutationObserver(agenda).observe(sb,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class']});
 window.ajustaBarra=ajusta;   /* ao recolher/expandir, ajusta na hora, antes de desenhar */
 addEventListener('resize',agenda);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(agenda);agenda()}

/* janelas de edição no computador: cabem inteiras na tela. Se ainda faltar altura, encolhem na medida certa */
['modal','cm','fe'].forEach(id=>{const ov=$('#'+id),box=ov.querySelector('.box');let raf=0;
 const cabe=()=>{raf=0;box.style.zoom=box.style.maxHeight='';box.style.removeProperty('--z');if(ov.hidden||innerWidth<900)return;
  const av=innerHeight-24,h=box.scrollHeight+2;if(h>av){const z=Math.max(.55,av/h);box.style.zoom=z;box.style.maxHeight=av/z+'px';box.style.setProperty('--z',z)}};
 const agenda=()=>{raf=raf||requestAnimationFrame(cabe)},ro=new ResizeObserver(agenda);[...box.children].forEach(c=>ro.observe(c));
 new MutationObserver(agenda).observe(ov,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true});addEventListener('resize',agenda)});

/* nas seções (edições e relacionados), o quadro das capas tem a altura da capa mais alta da própria seção:
   assim, capas deitadas (calendário, catálogo) não deixam um vão em cima */
document.addEventListener('load',e=>{const gr=e.target.closest?.('.sec>.grid .thumb')?.closest('.grid');if(!gr)return;
 const r=Math.max(...[...gr.querySelectorAll('.thumb>img')].filter(i=>i.naturalWidth).map(i=>i.naturalHeight/i.naturalWidth));
 if(r>0)gr.style.setProperty('--thr',Math.min(1.618,r))},true);
