{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FIG={K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘'};
const figs=h=>h.replace(/\b([KQRBN])(?=x?[a-h]?[1-8]?x?[a-h][1-8])/g,(m,p)=>`<span class="fig">${FIG[p]}</span>`).replace(/=([QRBN])/g,(m,p)=>`=<span class="fig">${FIG[p]}</span>`);
const fmt=s=>figs(esc(s)).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const OPENINGS=[...OPEN_A,...OPEN_B,...OPEN_C,...OPEN_D,...OPEN_E];
OPENINGS.forEach(o=>o.mv=o.moves.split(' '));TRAPS.forEach(t=>t.mv=t.moves.split(' '));
const byId=Object.fromEntries(OPENINGS.map(o=>[o.id,o]));
const CATS={e4e5:'Abiertas (1.e4 e5)',sici:'Siciliana (1.e4 c5)',semi:'Semiabiertas',dama:'Juegos de Dama',india:'Indias y Holandesa',flanco:'Aperturas de flanco'};
const PNAME={p:'peón',n:'caballo',b:'alfil',r:'torre',q:'dama',k:'rey'};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};

/* ---------- store ---------- */
const store={k:'academia-peon-v1',d:{studied:{},train:{},traps:{},quiz:{best:0,ok:0},mute:false,lvl:1,coach:true,board:'purple'},
 load(){try{const v=JSON.parse(localStorage.getItem(this.k)||'null');if(v)this.d=Object.assign(this.d,v)}catch(e){}},
 save(){try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch(e){}}};
store.load();

/* ---------- sound ---------- */
let actx=null;
function tick(cap){try{navigator.vibrate&&navigator.vibrate(cap?16:8)}catch(e){}if(store.d.mute)return;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();const t=actx.currentTime,o=actx.createOscillator(),g=actx.createGain(),f=actx.createBiquadFilter();o.type='square';o.frequency.setValueAtTime(cap?170:240,t);o.frequency.exponentialRampToValueAtTime(cap?90:120,t+.06);f.type='lowpass';f.frequency.value=900;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(cap?.22:.14,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.09);o.connect(f).connect(g).connect(actx.destination);o.start(t);o.stop(t+.1)}catch(e){}}
const muteIcon=()=>{$('#mute').innerHTML=store.d.mute?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4zM17 8a5 5 0 0 1 0 8M19.5 5a9 9 0 0 1 0 14"/></svg>'};
const applyBd=()=>document.body.classList.toggle('bd-purple',store.d.board==='purple');applyBd();
$('#bdTheme').onclick=()=>{store.d.board=store.d.board==='purple'?'wood':'purple';store.save();applyBd();toast(store.d.board==='purple'?'Tablero morado':'Tablero de madera')};
$('#mute').onclick=()=>{store.d.mute=!store.d.mute;store.save();muteIcon();tick()};muteIcon();

/* ---------- mini peón ---------- */
function peonSVG(){return `<svg class="peon-svg" viewBox="0 0 120 140" aria-hidden="true"><defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#f2e6cc"/><stop offset="1" stop-color="#d9c7a0"/></linearGradient></defs>
<ellipse cx="60" cy="133" rx="40" ry="5" fill="rgba(0,0,0,.22)"/>
<g fill="url(#pg)" stroke="#3a2a1c" stroke-width="2.6" stroke-linejoin="round"><rect x="24" y="112" width="72" height="17" rx="8.5"/><path d="M45 86 Q43 101 33 114 L87 114 Q77 101 75 86 Z"/><rect x="37" y="78" width="46" height="11" rx="5.5"/><circle cx="60" cy="55" r="25"/></g>
<path d="M30 116 h60" stroke="#c9b48a" stroke-width="2" opacity=".6"/>
<g class="eyes" fill="#2a1d12"><ellipse cx="50.5" cy="55" rx="4.4" ry="5.2"/><ellipse cx="69.5" cy="55" rx="4.4" ry="5.2"/><circle cx="52" cy="53" r="1.6" fill="#fff"/><circle cx="71" cy="53" r="1.6" fill="#fff"/></g>
<ellipse cx="43" cy="64" rx="5" ry="3" fill="#f0a08a" opacity=".7"/><ellipse cx="77" cy="64" rx="5" ry="3" fill="#f0a08a" opacity=".7"/>
<g fill="none" stroke="#2a1d12" stroke-width="2.6" stroke-linecap="round"><path class="m happy" d="M52 66 Q60 74 68 66"/><path class="m think" d="M54 68 L66 66"/><path class="m oops" d="M52 71 Q60 64 68 71"/><path class="brow sad" d="M45 46 L54 48 M66 48 L75 46"/><path class="brow up" d="M45 46 Q50 42 55 45"/></g>
<ellipse class="m wow" cx="60" cy="68" rx="3.6" ry="4.6" fill="#2a1d12"/>
<path d="M26 33 L60 20 L94 33 L60 46 Z" fill="#163a2b" stroke="#0b2216" stroke-width="2" stroke-linejoin="round"/>
<path d="M41 38 L41 45 Q60 54 79 45 L79 38 L60 46 Z" fill="#1c4634" stroke="#0b2216" stroke-width="2" stroke-linejoin="round"/>
<path d="M60 33 L88 37 L89 50" fill="none" stroke="#d9a93a" stroke-width="2.4" stroke-linecap="round"/><circle cx="89" cy="53" r="3.6" fill="#d9a93a"/><circle cx="60" cy="33" r="2.4" fill="#d9a93a"/>
</svg>`}
function Peon(host){host.innerHTML=peonSVG()+'<div class="bubble"></div>';const svg=host.firstElementChild,b=host.lastElementChild;host.classList.add('mood-happy');
 return {say(html,mood='happy'){b.innerHTML=html;host.className=host.className.replace(/mood-\w+/g,'')+' mood-'+mood;svg.classList.remove('hop');void svg.getBoundingClientRect();svg.classList.add('hop')}}}
$('#logo').innerHTML=peonSVG().replace('class="peon-svg"','');$('#dPeon').innerHTML=peonSVG().replace('class="peon-svg"','');

/* ---------- board ---------- */
let BID=0;
function Board(host,opt={}){
 const id=++BID,F='abcdefgh';
 const B={orient:'w',ch:null,last:null,movable:null,sel:null,arrows:[],marks:{},onMove:opt.onMove||null};
 host.classList.add('board');
 host.innerHTML=`<div class="sqs"></div><div class="pcs"></div><svg class="arw" viewBox="0 0 8 8"><defs><marker id="ah${id}a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d9a93a"/></marker><marker id="ah${id}b" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2bb673"/></marker><marker id="ah${id}c" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0533d"/></marker></defs><g></g></svg><div class="promo" hidden><div></div></div>`;
 const sqs=host.children[0],pcs=host.children[1],svg=host.children[2],promo=host.children[3];
 for(let i=0;i<64;i++){const d=document.createElement('div');d.className='sq';sqs.appendChild(d)}
 let els={};
 const xy=sq=>{const f=F.indexOf(sq[0]),r=+sq[1]-1;return B.orient==='w'?[f,7-r]:[7-f,r]};
 const at=(x,y)=>B.orient==='w'?F[x]+(8-y):F[7-x]+(y+1);
 const dist=(a,b)=>{const p=xy(a),q=xy(b);return Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])};
 function kingSq(c){const bd=B.ch.board();for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=bd[r][f];if(p&&p.type==='k'&&p.color===c)return F[f]+(8-r)}}
 function drawSq(){const tg={};if(B.sel&&B.ch)B.ch.moves({square:B.sel,verbose:true}).forEach(m=>tg[m.to]=m.captured?'cap':'dot');
  const chk=B.ch&&B.ch.inCheck()?kingSq(B.ch.turn()):null;
  [...sqs.children].forEach((d,i)=>{const x=i%8,y=i>>3,sq=at(x,y);let c='sq '+((x+y)%2?'d':'l');
   if(B.last&&(sq===B.last.from||sq===B.last.to))c+=' last';if(sq===B.sel)c+=' sel';if(tg[sq])c+=' '+tg[sq];if(sq===chk)c+=' chk';if(B.marks[sq])c+=' '+B.marks[sq];
   d.className=c;d.dataset.sq=sq;let h='';if(y===7){d.dataset.f=1;h+=`<span class="cf">${sq[0]}</span>`}else delete d.dataset.f;if(x===0){d.dataset.r=1;h+=`<span class="cr">${sq[1]}</span>`}else delete d.dataset.r;if(d._h!==h){d.innerHTML=h;d._h=h}})}
 function place(el,sq,instant){const[x,y]=xy(sq);const t=`translate(${x*100}%,${y*100}%)`;if(instant){el.style.transition='none';el.style.transform=t;void el.offsetWidth;el.style.transition=''}else el.style.transform=t}
 function drawPc(){if(!B.ch)return;const want={},bd=B.ch.board();for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=bd[r][f];if(p)want[F[f]+(8-r)]=p.color+p.type.toUpperCase()}
  const next={},free={...els};
  for(const sq in want)if(free[sq]&&free[sq].code===want[sq]){next[sq]=free[sq];delete free[sq]}
  for(const sq in want){if(next[sq])continue;let cand=null;
   if(B.last&&sq===B.last.to&&free[B.last.from]&&free[B.last.from].code[0]===want[sq][0])cand=B.last.from;
   else{let best=99;for(const ps in free)if(free[ps].code===want[sq]){const d=dist(ps,sq);if(d<best){best=d;cand=ps}}}
   if(cand){const o=free[cand];delete free[cand];if(o.code!==want[sq]){o.code=want[sq];o.el.style.backgroundImage=`url("${PIECES[want[sq]]}")`}next[sq]=o}
   else{const el=document.createElement('div');el.className='pc';el.style.backgroundImage=`url("${PIECES[want[sq]]}")`;pcs.appendChild(el);place(el,sq,true);next[sq]={el,code:want[sq]}}}
  for(const ps in free){const el=free[ps].el;el.classList.add('gone');setTimeout(()=>el.remove(),220)}
  for(const sq in next)place(next[sq].el,sq);els=next}
 function drawAr(){svg.querySelector('g').innerHTML=B.arrows.map(([a,b,c])=>{const p=xy(a),q=xy(b);let x1=p[0]+.5,y1=p[1]+.5,x2=q[0]+.5,y2=q[1]+.5;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1;x2-=dx/L*.32;y2-=dy/L*.32;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c==='g'?'#2bb673':c==='r'?'#e0533d':'#d9a93a'}" stroke-width=".18" stroke-linecap="round" opacity=".9" marker-end="url(#ah${id}${c==='g'?'b':c==='r'?'c':'a'})"/>`}).join('')}
 function redraw(){drawSq();drawPc();drawAr()}
 const sqFrom=e=>{const r=host.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*8),y=Math.floor((e.clientY-r.top)/r.height*8);return x<0||y<0||x>7||y>7?null:at(x,y)};
 const canMove=p=>p&&B.movable&&p.color===B.ch.turn()&&(B.movable==='both'||p.color===B.movable);
 const legal=(f,t)=>B.ch.moves({square:f,verbose:true}).filter(m=>m.to===t);
 function choosePromo(color){return new Promise(res=>{const box=promo.firstElementChild;box.innerHTML=['q','r','b','n'].map(p=>`<button data-p="${p}" aria-label="${PNAME[p]}" style="background-image:url('${PIECES[color+p.toUpperCase()]}')"></button>`).join('');promo.hidden=false;box.onclick=e=>{const b=e.target.closest('button');if(!b)return;promo.hidden=true;res(b.dataset.p)}})}
 async function attempt(f,t){const ms=legal(f,t);if(!ms.length)return false;let promotion;if(ms[0].promotion)promotion=await choosePromo(ms[0].color);B.sel=null;if(B.onMove)B.onMove({from:f,to:t,promotion});return true}
 let drag=null;
 host.addEventListener('pointerdown',e=>{if(!B.movable&&opt.onSquare&&B.ch){const sq=sqFrom(e);if(sq){e.preventDefault();opt.onSquare(sq)}return}if(!B.ch||!B.movable||!promo.hidden)return;const sq=sqFrom(e);if(!sq)return;const p=B.ch.get(sq);
  if(B.sel&&B.sel!==sq&&legal(B.sel,sq).length){e.preventDefault();attempt(B.sel,sq);return}
  if(canMove(p)){e.preventDefault();const was=B.sel===sq;B.sel=sq;drawSq();const el=els[sq]&&els[sq].el;if(el){drag={sq,el,was,moved:false,pid:e.pointerId};host.setPointerCapture(e.pointerId)}}
  else{B.sel=null;drawSq()}});
 host.addEventListener('pointermove',e=>{if(!drag)return;const r=host.getBoundingClientRect(),s=r.width/8;const x=(e.clientX-r.left)/s-.5,y=(e.clientY-r.top)/s-.5;drag.moved=true;drag.el.classList.add('drag');drag.el.style.transform=`translate(${x*100}%,${y*100}%)`});
 const end=e=>{if(!drag)return;const d=drag;drag=null;d.el.classList.remove('drag');const t=sqFrom(e);
  if(t&&t!==d.sq&&legal(d.sq,t).length){place(d.el,t,true);attempt(d.sq,t).then(ok=>{if(!ok)redraw()});return}
  place(d.el,d.sq,true);if(t===d.sq&&d.was&&!d.moved){B.sel=null;drawSq()}};
 host.addEventListener('pointerup',end);host.addEventListener('pointercancel',e=>{if(drag){place(drag.el,drag.sq,true);drag=null}});
 return {set(ch,last){B.ch=ch;B.last=last||null;B.sel=null;redraw()},orient(c){if(c){B.orient=c;redraw()}return B.orient},flip(){B.orient=B.orient==='w'?'b':'w';redraw()},
  movable(c){B.movable=c;B.sel=null;drawSq()},arrows(a){B.arrows=a||[];drawAr()},marks(m){B.marks=m||{};drawSq()},redraw};
}
const lastOf=ch=>{const h=ch.history({verbose:true});const m=h[h.length-1];return m?{from:m.from,to:m.to}:null};

/* ---------- helpers ---------- */
function playLine(mv,n){const c=new Chess();for(let i=0;i<n&&i<mv.length;i++)c.move(mv[i]);return c}
function sanOf(fen,move){try{const c=new Chess(fen);return c.move(move).san}catch(e){return null}}
function movesHTML(sans,cur,onClick,future){if(!sans.length)return '<div class="empty">Aún no hay jugadas.</div>';let h='';for(let i=0;i<sans.length;i+=2){h+=`<div class="n">${i/2+1}.</div>`;for(let j=i;j<i+2;j++){if(j<sans.length)h+=`<button data-i="${j}" class="${j===cur?'cur':''} ${future&&j>cur?'future':''}">${figs(esc(sans[j]))}</button>`;else h+='<span></span>'}}return h}
function describe(m,ply){const P=PNAME[m.piece];let t;
 if(m.san.startsWith('O-O-O'))t='Enroque largo: el rey se va al flanco de dama y la torre entra al juego.';
 else if(m.san.startsWith('O-O'))t='Enroque: el rey queda a salvo y la torre se activa. ¡Siempre buena idea!';
 else if(m.captured)t=`El ${P} captura ${m.captured==='p'?'un peón':'el '+PNAME[m.captured]} en ${m.to}.`;
 else if(m.promotion)t=`¡El peón corona en ${PNAME[m.promotion]}!`;
 else if(m.piece==='p'&&/[de][45]/.test(m.to))t=`Peón al centro (${m.to}): controla casillas clave y abre paso a las piezas.`;
 else if((m.piece==='n'||m.piece==='b')&&/[18]/.test(m.from))t=`Desarrolla el ${P} a ${m.to}. Sacar piezas rápido es la regla número uno.`;
 else if(m.piece==='q'&&ply<14)t='La dama sale temprano. Puede ser fuerte, pero ojo: las piezas rivales la pueden atacar ganando tiempos.';
 else if(m.piece==='p')t=`El peón avanza a ${m.to}, ganando espacio.`;
 else t=`El ${P} se reubica en ${m.to}.`;
 if(m.san.endsWith('#'))t+=' ¡Y es jaque mate!';else if(m.san.endsWith('+'))t+=' ¡Jaque!';return t}
const explain=(note,m,ply)=>note?(note.length<34?fmt(note)+' '+fmt(describe(m,ply)):fmt(note)):fmt(describe(m,ply));
const lvlHTML=n=>`<span class="lvl" title="Dificultad ${n} de 3">${[1,2,3].map(i=>`<i class="${i<=n?'f':''}"></i>`).join('')}</span>`;
const sideBadge=s=>s==='w'?'<span class="badge w">Con blancas</span>':'<span class="badge b">Con negras</span>';
function findOpening(sans){let best=null,bl=0;for(const o of OPENINGS){let k=0;while(k<sans.length&&k<o.mv.length&&o.mv[k]===sans[k])k++;if(k===sans.length||k===o.mv.length){if(k>bl||(k===bl&&best&&o.mv.length<best.mv.length)){bl=k;best=o}}}return bl>=2?best:null}
function openingLabel(h){if(!h.length)return null;let exact=null;const cands=[];
 for(const o of OPENINGS){let k=0;while(k<h.length&&k<o.mv.length&&o.mv[k]===h[k])k++;
  if(k===o.mv.length&&(!exact||o.mv.length>exact.mv.length))exact=o;else if(k===h.length)cands.push(o)}
 if(exact&&(!cands.length||exact.mv.length===h.length||!cands.some(c=>c.fam===exact.fam)))return {name:exact.name,eco:exact.eco};
 if(!cands.length)return exact?{name:exact.name,eco:exact.eco}:null;
 const fams=[...new Set(cands.map(c=>c.fam))];
 if(fams.length===1)return {name:cands.length===1?cands[0].name:fams[0],eco:cands.length===1?cands[0].eco:''};
 const cats=[...new Set(cands.map(c=>c.cat))];
 if(cats.length===1)return {name:CATS[cats[0]]+' · aún puede ser: '+fams.slice(0,4).join(', ')+(fams.length>4?'…':''),eco:''};
 return {name:'Varias posibles: '+fams.slice(0,4).join(', ')+(fams.length>4?'…':''),eco:''}}
const openingHTML=(h,empty)=>{const o=openingLabel(h);return o?`Apertura: <b>${esc(o.name)}</b>${o.eco?` <span class="kick">(${o.eco})</span>`:''}`:h.length?'Apertura: fuera de la libreta':empty}
function bookMoves(sans){const res={};for(const o of OPENINGS){if(o.mv.length<=sans.length)continue;let ok=true;for(let k=0;k<sans.length;k++)if(o.mv[k]!==sans[k]){ok=false;break}if(ok){const m=o.mv[sans.length];(res[m]=res[m]||[]).push(o)}}return res}

/* ---------- router ---------- */
const VIEWS=['inicio','biblioteca','estudio','entrenar','jugar','libre','trampas','quiz'];
let current='inicio';
function route(){let v=(location.hash||'#inicio').slice(1);if(!VIEWS.includes(v))v='inicio';current=v;
 $$('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 $$('#nav a,#tabbar a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(v==='estudio'?'biblioteca':v)));
 (enter[v]||(()=>{}))();window.scrollTo({top:0})}
const enter={};
window.addEventListener('hashchange',route);

/* ---------- INICIO ---------- */
const ROUTE=[
 {p:'wP',t:'Los 10 mandamientos',d:'Antes que cualquier apertura: centro, desarrollo y enroque. Están más abajo en esta página.',b:[['Ver','#laws']]},
 {p:'wB',t:'Con blancas: la Italiana',d:'1.e4, caballo a f3, alfil a c4. Aprende el Giuoco Piano y el ataque Fried Liver, que a tu nivel gana muchas partidas.',b:[['Giuoco Piano','italiana-piano'],['Fried Liver','dos-caballos-fried']]},
 {p:'bN',t:'Con negras contra 1.e4',d:'Responde 1...e5 y aprende a defenderte del Pastor y del Fried Liver. Si prefieres algo sólido: Caro-Kann.',b:[['Anti-Pastor','pastor-defensa'],['Defensa ...Na5','dos-caballos-na5'],['Caro-Kann','caro-avance']]},
 {p:'bQ',t:'Con negras contra 1.d4',d:'La Eslava es sólida, lógica y casi sin trampas. Tu alfil sale libre antes de ...e6.',b:[['Eslava','eslava'],['Gambito de Dama','gdr-ortodoxo']]},
 {p:'wR',t:'Las trampas esenciales',d:'Légal, Stafford, Blackburne y el mate de la Caro-Kann. Practica darlas y no caer en ellas.',b:[['Ir a trampas','#trampas']]}];
const LAWS=[['Controla el centro','Peones a e4/d4 (o e5/d5). Las piezas en el centro controlan más casillas.'],['Saca tus piezas','Caballos y alfiles afuera en las primeras 6-8 jugadas. Una pieza en casa no juega.'],['No muevas dos veces la misma pieza','Salvo que ganes algo o te ataquen. Cada jugada debe sacar una pieza nueva.'],['No saques la dama temprano','La van a atacar con piezas menores y vas a perder tiempos escapando.'],['Enroca antes de la jugada 10','Tu rey en el centro es un blanco. Enroca y conecta las torres.'],['Cuida f7 (o f2)','Es la casilla más débil al inicio: solo la defiende el rey. Ahí caen el Pastor y el Fried Liver.'],['No toques los peones de tu rey','Mover f, g y h sin razón abre caminos para que te den mate.'],['Antes de jugar: jaques, capturas, amenazas','Pregúntate qué quiere hacer tu rival con su última jugada. Esto solo te sube 200 de elo.'],['No dejes piezas colgando','Cuenta atacantes y defensores de cada pieza. A 300 de elo se pierde más por esto que por todo lo demás.'],['Sigue un plan','Si ya desarrollaste todo, busca un objetivo: una pieza débil, una columna abierta, el rey rival.']];
const HOME_LINES=['italiana-piano','dos-caballos-fried','londres','caro-avance','espanola-cerrada','eslava','escandinava','najdorf'];
let homeBoard,homePeon,homeTimer,homeState={o:0,i:0};
function initHome(){homeBoard=Board($('#bHome'));homePeon=Peon($('#heroPeon'));
 $('#nOpen').textContent=OPENINGS.length;$('#nTrap').textContent=TRAPS.length;
 $('#route').innerHTML=ROUTE.map(r=>`<div class="rcard"><div class="pi" style="background-image:url('${PIECES[r.p]}')"></div><h3>${esc(r.t)}</h3><p>${esc(r.d)}</p><div class="row">${r.b.map(([l,h])=>`<a class="btn sm" href="${h[0]==='#'?h:'#estudio'}" ${h[0]==='#'?'':`data-open="${h}"`}>${esc(l)}</a>`).join('')}</div></div>`).join('');
 $('#laws').innerHTML=LAWS.map(([a,b])=>`<li><div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`).join('');
 $('#route').addEventListener('click',e=>{const a=e.target.closest('[data-open]');if(a)study.pick=a.dataset.open;const l=e.target.closest('a[href="#laws"]');if(l){e.preventDefault();$('#laws').scrollIntoView({behavior:'smooth'})}});
}
function homeStep(){const o=byId[HOME_LINES[homeState.o%HOME_LINES.length]];const n=Math.min(homeState.i,o.mv.length);const c=playLine(o.mv,n);homeBoard.set(c,lastOf(c));
 $('#homeCap').innerHTML=`Apertura del día: <b>${esc(o.name)}</b><br>${n?fmt(o.n[n]||describe(c.history({verbose:true})[n-1],n)):'Mira cómo se juega…'}`;
 homeState.i++;if(homeState.i>o.mv.length+2){homeState.i=0;homeState.o++}}
enter.inicio=()=>{const s=store.d;$('#stStudied').textContent=Object.keys(s.studied).length;$('#stTrained').textContent=Object.keys(s.train).length;$('#stTraps').textContent=Object.keys(s.traps).length;
 homePeon.say(rnd(['¿Qué aprendemos hoy? Te recomiendo partir por la <b>Italiana</b>: es la apertura que más enseña.','Dato: a 300 de elo, la mayoría de las partidas se pierden por <b>piezas colgando</b>, no por la apertura. ¡Pero una buena apertura ayuda harto!','Tip del día: antes de mover, mira <b>jaques, capturas y amenazas</b> de tu rival.','¿Sabías que el <b>Mate del Pastor</b> se defiende con un simple ...g6? Practícalo en Trampas.']));
 clearInterval(homeTimer);homeStep();homeTimer=setInterval(()=>{if(current==='inicio'&&!document.hidden)homeStep()},1900)};

/* ---------- BIBLIOTECA ---------- */
const lib={cat:'all',side:'all',lvl:0,q:''};
function initLib(){
 $('#fCat').innerHTML=`<button class="chip on" data-cat="all">Todas (${OPENINGS.length})</button>`+Object.entries(CATS).map(([k,v])=>`<button class="chip" data-cat="${k}">${esc(v)}</button>`).join('');
 $('#fMore').innerHTML='<button class="chip on" data-side="all">Ambos colores</button><button class="chip" data-side="w">Para blancas</button><button class="chip" data-side="b">Para negras</button><button class="chip" data-lvl="1">Para empezar</button><button class="chip" data-lvl="2">Intermedias</button><button class="chip" data-lvl="3">Avanzadas</button>';
 $('#fCat').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;lib.cat=b.dataset.cat;$$('#fCat .chip').forEach(c=>c.classList.toggle('on',c===b));renderLib()};
 $('#fMore').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;if(b.dataset.side){lib.side=b.dataset.side;$$('#fMore [data-side]').forEach(c=>c.classList.toggle('on',c===b))}else{const v=+b.dataset.lvl;lib.lvl=lib.lvl===v?0:v;$$('#fMore [data-lvl]').forEach(c=>c.classList.toggle('on',+c.dataset.lvl===lib.lvl))}renderLib()};
 $('#q').oninput=e=>{lib.q=e.target.value.trim().toLowerCase();renderLib()};
 $('#lib').onclick=e=>{const c=e.target.closest('[data-id]');if(c){study.pick=c.dataset.id;location.hash='estudio'}};
}
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function renderLib(){const q=norm(lib.q);const list=OPENINGS.filter(o=>(lib.cat==='all'||o.cat===lib.cat)&&(lib.side==='all'||o.side===lib.side)&&(!lib.lvl||o.lvl===lib.lvl)&&(!q||norm(o.name+' '+o.fam+' '+o.eco).includes(q)));
 if(!list.length){$('#lib').innerHTML='<div class="empty-state">No encontré aperturas con esos filtros. Prueba con otra palabra.</div>';return}
 $('#lib').innerHTML=Object.keys(CATS).map(k=>{const l=list.filter(o=>o.cat===k);if(!l.length)return '';return `<div class="catsec"><h3>${esc(CATS[k])} <small>${l.length}</small></h3><div class="cards">${l.map(card).join('')}</div></div>`}).join('')}
function card(o){const s=store.d.studied[o.id],t=store.d.train[o.id];const line=[];for(let i=0;i<Math.min(6,o.mv.length);i+=2)line.push(`${i/2+1}.${o.mv[i]}${o.mv[i+1]?' '+o.mv[i+1]:''}`);
 return `<button class="ocard" data-id="${o.id}">${t?`<span class="done">${'★'.repeat(t.stars)}</span>`:s?'<span class="done">vista</span>':''}<span class="fam">${esc(o.fam)} · ${o.eco}</span><span class="nm">${esc(o.name)}</span><span class="ln">${figs(esc(line.join(' ')))}…</span><span class="ft">${sideBadge(o.side)}${lvlHTML(o.lvl)}</span></button>`}
enter.biblioteca=()=>renderLib();

/* ---------- ESTUDIO ---------- */
const study={pick:'italiana-piano',o:null,i:0,tab:'idea',timer:null};
let stBoard,stPeon;
function initStudy(){stBoard=Board($('#bStudy'));stPeon=Peon($('#studyPeon'));
 $('#sFirst').onclick=()=>stGo(0);$('#sPrev').onclick=()=>stGo(study.i-1);$('#sNext').onclick=()=>stGo(study.i+1);$('#sLast').onclick=()=>stGo(study.o.mv.length);
 $('#sFlip').onclick=()=>stBoard.flip();$('#sPlay').onclick=()=>stAuto(!study.timer);
 $('#sMoves').onclick=e=>{const b=e.target.closest('[data-i]');if(b)stGo(+b.dataset.i+1)};
 $('#sTabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;study.tab=b.dataset.t;stTab()};
 $('#sFamily').onclick=e=>{const b=e.target.closest('[data-id]');if(b){study.pick=b.dataset.id;enter.estudio()}};
 $('#sTrain').onclick=()=>{train.pick=study.o.id;train.side=study.o.side;location.hash='entrenar'};
 document.addEventListener('keydown',e=>{if(current!=='estudio'||e.target.closest('input,select,textarea'))return;if(e.key==='ArrowRight'){stGo(study.i+1);e.preventDefault()}if(e.key==='ArrowLeft'){stGo(study.i-1);e.preventDefault()}});
}
function stAuto(on){clearInterval(study.timer);study.timer=null;$('#sPlay').classList.toggle('on',!!on);if(on){if(study.i>=study.o.mv.length)stGo(0);study.timer=setInterval(()=>{if(current!=='estudio'||study.i>=study.o.mv.length){stAuto(false);return}stGo(study.i+1)},2200)}}
function stGo(i){const o=study.o;i=Math.max(0,Math.min(o.mv.length,i));const fwd=i===study.i+1;study.i=i;const c=playLine(o.mv,i);stBoard.set(c,lastOf(c));if(fwd)tick(c.history({verbose:true})[i-1]?.captured);
 $('#sMoves').innerHTML=movesHTML(o.mv,i-1,null,true);
 if(i===0)stPeon.say(`Vamos a ver la <b>${esc(o.name)}</b>. ${fmt(o.idea.split('. ')[0])}. Avanza con la flecha.`,'happy');
 else{const m=c.history({verbose:true})[i-1];const who=m.color==='w'?'Blancas':'Negras';const note=o.n[i];stPeon.say(`<b>${i%2?Math.ceil(i/2)+'.':Math.ceil(i/2)+'...'} ${figs(esc(m.san))}</b> (${who}) · ${explain(note,m,i)}${i===o.mv.length?' <br><b>Fin de la línea.</b> ¿La entrenamos?':''}`,note&&/¡|Ojo|Error|IMPORTANTE/.test(note)?'wow':'happy')}
 if(i===o.mv.length&&!store.d.studied[o.id]){store.d.studied[o.id]=1;store.save()}}
function stTab(){const o=study.o;$$('#sTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===study.tab));const t=study.tab;
 $('#sTab').innerHTML=t==='idea'?`<p>${fmt(o.idea)}</p>`:t==='plan'?`<ul>${o.plan.map(p=>`<li>${fmt(p)}</li>`).join('')}</ul>`:t==='counter'?`<p>${fmt(o.counter)}</p>`:`<p>${fmt(o.ojo)}</p>`}
enter.estudio=()=>{const o=byId[study.pick]||byId['italiana-piano'];study.o=o;study.i=-1;stAuto(false);
 $('#sFam').textContent=`${o.fam} · ECO ${o.eco}`;$('#sName').textContent=o.name;$('#sBadges').innerHTML=`${sideBadge(o.side)}<span class="badge">${esc(CATS[o.cat])}</span><span class="badge">${o.mv.length} jugadas</span>${lvlHTML(o.lvl)}`;
 const fam=OPENINGS.filter(x=>x.fam===o.fam);$('#sFamily').innerHTML=fam.length>1?fam.map(x=>`<button class="chip ${x.id===o.id?'on':''}" data-id="${x.id}">${esc(x.name)}</button>`).join(''):'<span class="kick">Es la única de su familia en la libreta.</span>';
 stBoard.orient(o.side);study.tab='idea';stTab();stGo(0)};

/* ---------- ENTRENAR ---------- */
const train={pick:'italiana-piano',side:'w',o:null,ch:null,i:0,err:0,miss:0,active:false,done:false};
let trBoard,trPeon;
function initTrain(){trBoard=Board($('#bTrain'),{onMove:trMove});trPeon=Peon($('#trainPeon'));
 $('#tSel').innerHTML=Object.entries(CATS).map(([k,v])=>`<optgroup label="${esc(v)}">${OPENINGS.filter(o=>o.cat===k).map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join('')}</optgroup>`).join('');
 $('#tSel').onchange=e=>{train.pick=e.target.value;train.side=byId[train.pick].side;trReset()};
 $$('#v-entrenar [data-side]').forEach(b=>b.onclick=()=>{train.side=b.dataset.side;trReset()});
 $('#tRandom').onclick=()=>{const o=rnd(OPENINGS);train.pick=o.id;train.side=o.side;trReset();trStart()};
 $('#tStart').onclick=trStart;$('#tFlip').onclick=()=>trBoard.flip();
 $('#tHint').onclick=()=>{if(!train.active)return;const m=trExpected();if(m){train.miss=2;trBoard.arrows([[m.from,m.to]]);trPeon.say(`Mira la flecha: la jugada del libro es <b>${figs(esc(m.san))}</b>.`,'think')}};
 $('#tPlayOn').onclick=()=>{game.fromTrain=train.ch.history();game.color=train.side;location.hash='jugar'};
}
function trExpected(){const c=new Chess(train.ch.fen());try{return c.move(train.o.mv[train.i])}catch(e){return null}}
function trReset(){const o=byId[train.pick];train.o=o;train.ch=new Chess();train.i=0;train.err=0;train.active=false;train.done=false;$('#tSel').value=o.id;
 $$('#v-entrenar [data-side]').forEach(b=>b.classList.toggle('on',b.dataset.side===train.side));
 trBoard.orient(train.side);trBoard.set(train.ch);trBoard.movable(null);trBoard.arrows([]);trBoard.marks({});$('#tMoves').innerHTML=movesHTML([],-1);$('#tPlayOn').hidden=true;
 const mine=Math.ceil((o.mv.length-(train.side==='w'?0:1))/2);
 $('#tStatus').innerHTML=`Línea de <b>${o.mv.length}</b> jugadas · tú haces <b>${mine}</b>. ${store.d.train[o.id]?`Tu mejor marca: <span class="stars">${'★'.repeat(store.d.train[o.id].stars)}</span>`:''}`;
 trPeon.say(`Vas a jugar la <b>${esc(o.name)}</b> con ${train.side==='w'?'blancas':'negras'}. Yo hago las jugadas del rival y te explico cada una. ¿Listo? Aprieta <b>Empezar</b>.`,'happy')}
function trStart(){trReset();train.active=true;trPeon.say(train.side==='w'?'¡Tu turno! Haz la primera jugada de la apertura.':'Yo parto con blancas…','happy');trNext()}
function trNext(){const o=train.o;$('#tMoves').innerHTML=movesHTML(train.ch.history(),train.i-1);
 if(train.i>=o.mv.length){trFinish();return}
 const turn=train.ch.turn();
 if(turn===train.side){trBoard.movable(train.side);train.miss=0}
 else{trBoard.movable(null);setTimeout(()=>{if(!train.active)return;const m=train.ch.move(o.mv[train.i]);train.i++;trBoard.set(train.ch,m);tick(m.captured);trBoard.arrows([]);
  trPeon.say(`Rival: <b>${figs(esc(m.san))}</b>. ${explain(o.n[train.i],m,train.i)}${train.i<o.mv.length?'<br>Ahora te toca a ti.':''}`,'think');trNext()},650)}}
function trMove(mv){if(!train.active)return;const exp=trExpected();
 if(exp&&exp.from===mv.from&&exp.to===mv.to&&(exp.promotion||undefined)===(mv.promotion||undefined)){const m=train.ch.move(mv);train.i++;trBoard.set(train.ch,m);trBoard.arrows([]);trBoard.marks({});tick(m.captured);
  trPeon.say(`<b>¡Exacto!</b> ${figs(esc(m.san))}. ${explain(train.o.n[train.i],m,train.i)}`,'happy');trNext()}
 else{let san;try{san=new Chess(train.ch.fen()).move(mv).san}catch(e){san='?'}train.err++;train.miss++;trBoard.set(train.ch,lastOf(train.ch));
  const p=PNAME[exp.piece];
  if(train.miss===1)trPeon.say(`Hmm, <b>${figs(esc(san))}</b> no es la jugada del libro. Pista: mueve tu <b>${p}</b>.`,'oops');
  else if(train.miss===2){trBoard.marks({[exp.from]:'hint'});trPeon.say(`Casi. Es la pieza que marqué en dorado: tu ${p} de ${exp.from}.`,'think')}
  else{trBoard.marks({});trBoard.arrows([[exp.from,exp.to]]);trPeon.say(`Es <b>${figs(esc(exp.san))}</b>: sigue la flecha.`,'think')}}}
function trFinish(){train.active=false;train.done=true;trBoard.movable(null);const stars=train.err===0?3:train.err<=2?2:1;const prev=store.d.train[train.o.id];
 if(!prev||prev.stars<stars){store.d.train[train.o.id]={stars,ts:Date.now()}}store.d.studied[train.o.id]=1;store.save();
 $('#tStatus').innerHTML=`<span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</span> ${train.err?`${train.err} error${train.err>1?'es':''}`:'¡Sin errores!'}`;
 trPeon.say(stars===3?'<b>¡Perfecto!</b> Te la sabes. Ahora pruébala en una partida de verdad.':'¡Terminaste la línea! Repítela un par de veces hasta hacerla sin errores.',stars===3?'wow':'happy');
 $('#tPlayOn').hidden=false;$('#tMoves').innerHTML=movesHTML(train.ch.history(),train.i-1)}
enter.entrenar=()=>{if(!train.o||train.o.id!==train.pick||!train.active)trReset()};

/* ---------- JUGAR ---------- */
const LEVELS=[[1,'Peoncito','~300'],[2,'Caballero','~600'],[3,'Alfil','~900'],[4,'Torre','~1200'],[5,'Dama','~1600',1600],[6,'Rey','~2000',2000],[7,'Gran Maestro','Stockfish al máximo',0]];
const game={ch:new Chess(),color:'w',colPick:'w',lvl:store.d.lvl||1,busy:false,over:false,fromTrain:null,id:0};
let plBoard,plPeon,worker=null,wcb={};
function initPlay(){plBoard=Board($('#bPlay'),{onMove:plMove});plPeon=Peon($('#playPeon'));
 $('#pLvl').innerHTML=LEVELS.map(([n,a,b])=>`<button class="chip" data-l="${n}">${a} <span style="opacity:.7">${b}</span></button>`).join('');
 $('#pLvl').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;game.lvl=+b.dataset.l;store.d.lvl=game.lvl;store.save();plUI();toast(`Nivel: ${LEVELS[game.lvl-1][1]}`)};
 $$('#v-jugar [data-col]').forEach(b=>b.onclick=()=>{game.colPick=b.dataset.col;plUI()});
 $('#pNew').onclick=()=>plNew();$('#pFlip').onclick=()=>plBoard.flip();
 $('#pUndo').onclick=()=>{if(game.busy)return;const h=game.ch.history();if(!h.length)return;game.ch.undo();if(game.ch.turn()!==game.color&&game.ch.history().length)game.ch.undo();game.over=false;game.id++;plRefresh();plTurn()};
 $('#pHint').onclick=plHint;
 $$('#v-jugar [data-coach]').forEach(b=>b.onclick=()=>{store.d.coach=b.dataset.coach==='1';store.save();plUI();if(store.d.coach)coach();else{coachTok++;$('#pCoach').hidden=true;plBoard.arrows([])}});
 $('#pCoach').onclick=e=>{const b=e.target.closest('.cand');if(!b||!game.cands)return;const x=game.cands[+b.dataset.i];$$('#pCoach .cand').forEach(z=>z.classList.toggle('on',z===b));plBoard.arrows([[x.m.from,x.m.to,'g']])};
 try{const src=$('#chess-src').textContent+'\n'+$('#engine-src').textContent+'\nonmessage=function(e){var d=e.data;try{if(d.mode=="top"){postMessage({id:d.id,list:ENGINE.top(d.fen)});return}if(d.mode=="analyze"){postMessage({id:d.id,an:ENGINE.analyze(d.fen)});return}var m=d.fen?ENGINE.think(d.fen,d.level):null;postMessage({id:d.id,move:m?{from:m.from,to:m.to,promotion:m.promotion}:null})}catch(x){postMessage({id:d.id,move:null})}};';
  worker=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));worker.onmessage=e=>{const f=wcb[e.data.id];delete wcb[e.data.id];f&&f(e.data)};worker.onerror=()=>{worker=null}}catch(e){worker=null}
}
let WID=0;
/* ---------- Stockfish (motor fuerte) ---------- */
const SF={w:null,ready:null,ok:false,on:null,searching:false,queue:Promise.resolve(),
 init(){if(this.ready)return this.ready;this.ready=new Promise(res=>{let done=false;const fin=v=>{if(!done){done=true;this.ok=v;res(v)}};
  try{if(typeof WebAssembly!=='object'||location.protocol==='file:'){fin(false);return}
   const w=new Worker('sf/stockfish.js');this.w=w;const to=setTimeout(()=>fin(false),15000);
   w.onmessage=e=>{const l=String(e.data);if(this.on)this.on(l);if(l==='readyok'){clearTimeout(to);fin(true)}};
   w.onerror=()=>{clearTimeout(to);fin(false)};w.postMessage('uci');w.postMessage('setoption name Hash value 16');w.postMessage('isready')}catch(e){fin(false)}});return this.ready},
 search(fen,o={}){if(this.searching&&this.w)this.w.postMessage('stop');
  const job=()=>new Promise(res=>{const lines={};this.searching=true;const w=this.w;let t=null;
   const done=best=>{clearTimeout(t);this.on=null;this.searching=false;res({best,lines:Object.keys(lines).sort((a,b)=>a-b).map(k=>lines[k])})};
   this.on=l=>{if(l.startsWith('info')&&l.includes(' pv ')){const mp=+((l.match(/ multipv (\d+)/)||[0,1])[1]),sc=l.match(/ score (cp|mate) (-?\d+)/);if(sc)lines[mp]={depth:+((l.match(/ depth (\d+)/)||[0,0])[1]),cp:sc[1]==='cp'?+sc[2]:null,mate:sc[1]==='mate'?+sc[2]:null,pv:l.split(' pv ')[1].trim().split(' ')}}
    else if(l.startsWith('bestmove'))done(l.split(' ')[1])};
   w.postMessage('setoption name MultiPV value '+(o.multipv||1));
   if(o.elo){w.postMessage('setoption name UCI_LimitStrength value true');w.postMessage('setoption name UCI_Elo value '+o.elo)}else w.postMessage('setoption name UCI_LimitStrength value false');
   w.postMessage('position fen '+fen);w.postMessage(o.depth?'go depth '+o.depth:'go movetime '+(o.movetime||1000));
   t=setTimeout(()=>{w.postMessage('stop');setTimeout(()=>{if(this.on)done(null)},1500)},(o.movetime||3000)+6000)});
  const p=this.queue.then(job,job);this.queue=p.catch(()=>{});return p}};
const uciMove=u=>u&&({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||undefined});
const sfScore=l=>l.mate!=null?(l.mate>0?100000-(2*l.mate-1):-100000+2*(-l.mate)):l.cp;
async function engineAnalyze(fen,ms=1400,mpv=3){
 if(await SF.init()){const r=await SF.search(fen,{multipv:mpv,movetime:ms});const list=[];
  for(const l of r.lines){try{const c=new Chess(fen);const m=c.move(uciMove(l.pv[0]));list.push({from:m.from,to:m.to,promotion:m.promotion,san:m.san,score:sfScore(l),pv:l.pv,depth:l.depth})}catch(e){}}
  if(list.length){list.sort((a,b)=>b.score-a.score);let reply=null;try{const c=new Chess(fen);c.move(uciMove(list[0].pv[0]));if(list[0].pv[1]){const m=c.move(uciMove(list[0].pv[1]));reply={san:m.san,from:m.from,to:m.to}}}catch(e){}
   return {list,reply,sf:true,depth:list[0].depth}}}
 const an=await analyzeFen(fen);return {...an,sf:false}}
async function botMove(fen,level){if(level>=5&&await SF.init()){const L=LEVELS[level-1];const r=await SF.search(fen,L[3]?{elo:L[3],movetime:700}:{movetime:1500});if(r.best&&r.best!=='(none)')return uciMove(r.best)}return think(fen,Math.min(level,4))}
function think(fen,level){return new Promise(res=>{if(worker){const id=++WID;wcb[id]=d=>res(d.move);worker.postMessage({id,fen,level});setTimeout(()=>{if(wcb[id]){delete wcb[id];const m=ENGINE.think(fen,level);res(m&&{from:m.from,to:m.to,promotion:m.promotion})}},9000)}else setTimeout(()=>{const m=ENGINE.think(fen,level);res(m&&{from:m.from,to:m.to,promotion:m.promotion})},30)})}
function topMoves(fen){return new Promise(res=>{const local=()=>setTimeout(()=>res(ENGINE.top(fen)),30);if(worker){const id=++WID;wcb[id]=d=>res(d.list||[]);worker.postMessage({id,fen,mode:'top'});setTimeout(()=>{if(wcb[id]){delete wcb[id];local()}},9000)}else local()})}
const ART={p:'el peón',n:'el caballo',b:'el alfil',r:'la torre',q:'la dama',k:'el rey'},VAL={p:1,n:3,b:3,r:5,q:9,k:0};
function threats(c){const me=c.turn(),opp=me==='w'?'b':'w';
 if(c.inCheck())return {html:'<b>¡Estás en jaque!</b> Primero salva a tu rey: muévelo, tapa el jaque o come la pieza que lo ataca.'};
 const f=c.fen().split(' ');f[1]=opp;f[3]='-';let x;try{x=new Chess(f.join(' '))}catch(e){return {calm:true,html:'Mira bien qué quiere hacer tu rival con su última jugada.'}}
 const ms=x.moves({verbose:true}),mate=ms.find(m=>m.san.endsWith('#'));
 if(mate)return {html:`<b>¡Amenaza de mate!</b> Tu rival quiere jugar <b>${figs(esc(mate.san))}</b>. Defiéndete antes que nada.`,arrow:[mate.from,mate.to,'r']};
 let best=null,bv=0;for(const m of ms){if(!m.captured)continue;const def=c.attackers(m.to,me).length;const g=def?VAL[m.captured]-VAL[m.piece]:VAL[m.captured];if(g>bv){bv=g;best=m}}
 if(best){const def=c.attackers(best.to,me).length;return {html:`<b>Amenaza:</b> tu rival puede comer tu ${PNAME[best.captured]} de ${best.to} con su ${PNAME[best.piece]} (<b>${figs(esc(best.san))}</b>)${def?' y ganar material.':'. <b>¡No está defendido!</b>'}`,arrow:[best.from,best.to,'r']}}
 return {calm:true,html:'Tu rival no amenaza nada directo. Buen momento para <b>desarrollar</b>, <b>enrocar</b> o crear tu propia amenaza.'}}
function reasons(c,m){const me=c.turn(),opp=me==='w'?'b':'w',r=[];const a=new Chess(c.fen());a.move(m);
 if(a.isCheckmate())return '¡Es <b>jaque mate</b>!';
 const hb=hanging(c,me).map(x=>x[0]),ha=hanging(a,me).map(x=>x[0]);
 if(m.captured){const def=c.attackers(m.to,opp).length;r.push(!def?`come ${ART[m.captured]} de ${m.to} <b>gratis</b> (no estaba defendido)`:VAL[m.captured]>VAL[m.piece]?`gana material: come ${ART[m.captured]} con tu ${PNAME[m.piece]}`:`cambia piezas en ${m.to}`)}
 if(m.san.startsWith('O-O'))r.push('pone tu rey a salvo y activa la torre');
 if(hb.includes(m.from))r.push(`salva tu ${PNAME[m.piece]}, que estaba en peligro`);
 const saved=hb.filter(s=>s!==m.from&&!ha.includes(s));if(saved.length)r.push(`defiende tu ${PNAME[c.get(saved[0]).type]} de ${saved[0]}`);
 if(a.inCheck())r.push('da jaque y obliga al rival a responder');
 let tg=null,tv=0;for(const row of a.board())for(const p of row){if(!p||p.color!==opp||p.type==='k'||p.square===m.to)continue;if(a.attackers(p.square,me).includes(m.to)){const und=!a.attackers(p.square,opp).length;const v=(VAL[p.type]>VAL[m.piece]||und)?VAL[p.type]:0;if(v>tv){tv=v;tg=p}}}
 if(tg)r.push(`ataca ${ART[tg.type]} de ${tg.square}`);
 if((m.piece==='n'||m.piece==='b')&&/[18]/.test(m.from))r.push(`desarrolla tu ${PNAME[m.piece]} hacia el centro`);
 if(m.piece==='p'&&/^[de][45]$/.test(m.to))r.push('toma el centro');
 else if(m.piece==='p'&&/^[de][27]$/.test(m.from))r.push('abre camino a tu alfil y a tu dama');
 else if(m.piece==='p'&&/^[bg][27]$/.test(m.from))r.push('prepara el fianchetto: el alfil irá a la diagonal larga');
 else if(m.piece==='p'&&/^c[27]$/.test(m.from))r.push('pelea por el centro desde el costado');
 else if(m.piece==='p'&&/^[ah]/.test(m.from))r.push('da una casilla de escape y evita que te molesten las piezas rivales');
 if(m.piece==='k'&&!m.san.startsWith('O-O')&&(me==='w'?/[KQ]/:/[kq]/).test(c.fen().split(' ')[2]))r.push('ojo: mover el rey pierde el derecho a enrocar');
 if(ha.includes(m.to))r.push('la pieza queda atacada, pero el motor ve que funciona: ¡hay una táctica!');
 if(!r.length)r.push(`mejora la posición de tu ${PNAME[m.piece]} y prepara el siguiente plan`);
 const t=r.join('; ');return t[0].toUpperCase()+t.slice(1)+'.'}
let coachTok=0;
async function coach(){const box=$('#pCoach');if(!store.d.coach||game.over||game.ch.turn()!==game.color){box.hidden=true;return}
 const c=game.ch,tok=++coachTok,fen=c.fen(),h=c.history(),th=threats(c);
 const head=`<div class="ch">Pistas del Mini Peón <span>· tu turno</span></div><div class="threat ${th.calm?'calm':''}">${th.html}</div>`;
 box.hidden=false;box.innerHTML=head+'<div class="kick">Buscando tus mejores opciones…</div>';if(th.arrow)plBoard.arrows([th.arrow]);
 const list=(await engineAnalyze(fen,900,3)).list;if(tok!==coachTok||game.ch.fen()!==fen)return;game.coachData={fen,list};
 const bk=bookMoves(h),keys=Object.keys(bk);let cands;
 if(keys.length&&h.length<24)cands=keys.sort((a,b)=>bk[b].length-bk[a].length).slice(0,3).map((san,i)=>{const m=new Chess(fen).move(san),o=bk[san][0];return {m,best:i===0,tag:'De libro',why:explain(o.n[h.length+1],m,h.length+1)+` <span class="kick">(${esc(o.name)})</span>`}});
 else cands=list.slice(0,3).filter((x,i)=>i===0||list[0].score-x.score<220).map((x,i)=>{const m=new Chess(fen).move(x);return {m,best:i===0,tag:i===0?'La mejor':'También buena',why:reasons(c,m)}});
 game.cands=cands;
 box.innerHTML=head+`<div class="kick">Tus opciones (verde = la que más te recomiendo):</div>`+cands.map((x,i)=>`<button class="cand" data-i="${i}"><span class="mv">${figs(esc(x.m.san))}</span><span class="tag ${x.best?'best':''}">${x.best&&x.tag==='De libro'?'De libro · la más jugada':x.tag}</span><span class="why">${x.why}</span></button>`).join('');
 plBoard.arrows([...cands.map((x,i)=>[x.m.from,x.m.to,i===0?'g':'a']),...(th.arrow?[th.arrow]:[])])}
function plUI(){const col={w:'blancas',b:'negras',r:'color al azar'}[game.colPick];$('#pSum').textContent=`· ${LEVELS[game.lvl-1][1]} · ${store.d.coach?'con pistas':'sin pistas'} · ${col}`;$$('#v-jugar [data-coach]').forEach(c=>c.classList.toggle('on',+c.dataset.coach===(store.d.coach?1:0)));$$('#pLvl .chip').forEach(c=>c.classList.toggle('on',+c.dataset.l===game.lvl));$$('#v-jugar [data-col]').forEach(c=>c.classList.toggle('on',c.dataset.col===game.colPick))}
function plNew(hist){game.id++;game.ch=new Chess();if(hist)hist.forEach(m=>game.ch.move(m));game.color=hist?game.color:(game.colPick==='r'?rnd(['w','b']):game.colPick);game.over=false;game.busy=false;
 plBoard.orient(game.color);plBoard.arrows([]);plRefresh();
 plPeon.say(hist?'Seguimos desde la apertura que entrenaste. ¡A ver cómo te va en el medio juego!':`Nueva partida contra <b>${LEVELS[game.lvl-1][1]}</b>. Juegas con ${game.color==='w'?'blancas: tú partes':'negras: parto yo'}. Voy a intentar jugar aperturas de la libreta para que las conozcas.`,'happy');plTurn()}
function plRefresh(){const c=game.ch;plBoard.set(c,lastOf(c));const h=c.history();$('#pMoves').innerHTML=movesHTML(h,h.length-1);$('#pMoves').scrollTop=1e5;
 $('#pOpening').innerHTML=openingHTML(h,'Apertura: aún no se juega nada')}
function plTurn(){const c=game.ch;if(plCheckEnd())return;if(c.turn()===game.color){plBoard.movable(game.color);coach();return}
 plBoard.movable(null);game.busy=true;const id=game.id,t0=Date.now();
 const hist=c.history(),bk=bookMoves(hist),keys=Object.keys(bk),useBook=keys.length&&hist.length<24&&Math.random()<[0,.55,.8,.95,1,1,1,.85][game.lvl];
 const go=mv=>{if(id!==game.id)return;setTimeout(()=>{if(id!==game.id)return;game.busy=false;let m;try{m=c.move(mv)}catch(e){m=null}if(!m){plTurn();return}tick(m.captured);plRefresh();
  const o=findOpening(c.history());const note=o&&o.mv[c.history().length-1]===m.san&&c.history().every((s,k)=>o.mv[k]===s)?o.n[c.history().length]:null;
  if(!plCheckEnd())plPeon.say(`${game.verdict?'<span class="kick">Sobre tu jugada:</span> '+game.verdict+'<br>':''}Juego <b>${figs(esc(m.san))}</b>. ${explain(note,m,c.history().length)} Tu turno.`,'think');game.verdict=null;plTurn()},Math.max(0,450-(Date.now()-t0)))};
 if(useBook){const w=keys.map(k=>bk[k].length);let r=Math.random()*w.reduce((a,b)=>a+b,0),pick=keys[0];for(let i=0;i<keys.length;i++){r-=w[i];if(r<=0){pick=keys[i];break}}go(pick)}
 else botMove(c.fen(),game.lvl).then(m=>{if(m)go(m);else{game.busy=false;plCheckEnd()}})}
function hanging(c,color){const opp=color==='w'?'b':'w',V={p:1,n:3,b:3,r:5,q:9,k:0},out=[];const bd=c.board();
 for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=bd[r][f];if(!p||p.color!==color||p.type==='k')continue;const sq='abcdefgh'[f]+(8-r);const att=c.attackers(sq,opp);if(!att.length)continue;const def=c.attackers(sq,color);const minA=Math.min(...att.map(s=>V[c.get(s).type]||0));if(!def.length||minA<V[p.type])out.push([sq,p.type])}return out}
function plMove(mv){if(game.busy||game.over)return;game.verdict=null;const c=game.ch;const before=c.history(),fenB=c.fen();let m;try{m=c.move(mv)}catch(e){plBoard.redraw();return}coachTok++;$('#pCoach').hidden=true;tick(m.captured);plRefresh();plBoard.arrows([]);
 const h=c.history(),bk=bookMoves(before),o=findOpening(h);let msg;
 if(bk[m.san]){const op=bk[m.san][0];msg=`<b>${figs(esc(m.san))}</b>: ¡jugada de libro! ${explain(op.n[h.length],m,h.length)}`}
 else if(Object.keys(bk).length&&h.length<=16){const alt=Object.keys(bk).slice(0,3).map(s=>figs(esc(s))).join(', ');msg=`Saliste de la libreta con <b>${figs(esc(m.san))}</b>. No está mal necesariamente; las jugadas de libro aquí eran: ${alt}.`}
 else msg=fmt(describe(m,h.length));
 let mood='happy',needEval=null;const cd=game.coachData;
 if(store.d.coach&&cd&&cd.fen===fenB&&!bk[m.san]&&cd.list.length){const i=cd.list.findIndex(x=>x.from===m.from&&x.to===m.to),b=cd.list[0];if(i<0&&SF.ok&&!c.isGameOver())needEval=b;if(i>=0){const d=b.score-cd.list[i].score;
  game.verdict=(i===0||d<=25?'<b>¡Excelente, era la mejor jugada!</b> ':d<=110?(Object.keys(bk).length?'<b>Jugable</b>, aunque no es de libro. ':'<b>Buena jugada.</b> '):d<=280?`Jugable, pero era mejor <b>${figs(esc(b.san))}</b>. `:`<b>Ojo:</b> esta jugada te cuesta material o posición. Lo mejor era <b>${figs(esc(b.san))}</b>: ${reasons(new Chess(fenB),new Chess(fenB).move(b))} `);msg=game.verdict+msg;if(d>280)mood='oops'}}
 if($('#pTips').checked&&!c.isGameOver()){const hg=hanging(c,game.color);if(hg.length){const[sq,t]=hg[0];msg+=` <br><b>¡Ojo!</b> Tu ${PNAME[t]} de ${sq} quedó atacado y mal defendido.`;mood='oops';plBoard.marks({[sq]:'bad'});setTimeout(()=>plBoard.marks({}),1800)}
  if(m.piece==='q'&&h.length<10){msg+=' <br>Recuerda: la dama temprano recibe ataques.';mood=mood==='oops'?mood:'think'}
  if(h.length>=20&&!h.some((s,k)=>(k%2===(game.color==='w'?0:1))&&s.startsWith('O-O'))&&c.board().flat().some(p=>p&&p.type==='k'&&p.color===game.color&&p.square===(game.color==='w'?'e1':'e8')))msg+=' <br>Tu rey sigue en el centro: ¡piensa en enrocar!'}
 if(needEval){const best=needEval,id=game.id;game.busy=true;plPeon.say(msg,mood);
  engineAnalyze(c.fen(),450,1).then(an=>{game.busy=false;if(id!==game.id||game.ch.fen()!==c.fen())return;const ev=an.list[0]?-an.list[0].score:null;
   if(ev!=null){const d=best.score-ev;game.verdict=d<=40?'<b>¡Muy buena jugada!</b> ':d<=120?'<b>Jugable.</b> ':d<=280?`Jugable, pero era mejor <b>${figs(esc(best.san))}</b>. `:`<b>Ojo:</b> esta jugada te cuesta material o posición. Lo mejor era <b>${figs(esc(best.san))}</b>: ${reasons(new Chess(fenB),new Chess(fenB).move(best))} `;plPeon.say(game.verdict+msg,d>280?'oops':mood)}
   plTurn()});return}
 plPeon.say(msg,mood);plTurn()}
function plCheckEnd(){const c=game.ch;if(!c.isGameOver())return false;game.over=true;plBoard.movable(null);let t,mood='happy';
 if(c.isCheckmate()){const won=c.turn()!==game.color;t=won?'<b>¡Jaque mate! Ganaste.</b> Muy bien jugado. ¿Subimos de nivel?':'<b>Jaque mate.</b> Esta vez gané yo. Revisa dónde se torció la partida y vuelve a intentarlo.';mood=won?'wow':'oops'}
 else t='<b>Tablas.</b> '+(c.isStalemate()?'Ahogado: el rey no tiene jugadas pero no está en jaque. Ojo con eso cuando vas ganando.':'Nadie puede ganar.');
 plPeon.say(t+'<br>Aprieta <b>¿Cómo voy?</b> y te analizo la partida.',mood);return true}
function plHint(){if(game.busy||game.over||game.ch.turn()!==game.color)return;const h=game.ch.history(),bk=bookMoves(h),keys=Object.keys(bk);
 if(keys.length&&h.length<24){const san=keys.sort((a,b)=>bk[b].length-bk[a].length)[0];const c=new Chess(game.ch.fen());const m=c.move(san);plBoard.arrows([[m.from,m.to,'g']]);plPeon.say(`La jugada de libro más común aquí es <b>${figs(esc(san))}</b> (${esc(bk[san][0].name)}).`,'think');return}
 plPeon.say('Déjame pensar…','think');game.busy=true;const id=game.id;engineAnalyze(game.ch.fen(),1200,1).then(an=>{game.busy=false;const m=an.list[0];if(id!==game.id||!m)return;plBoard.arrows([[m.from,m.to,'g']]);plPeon.say(`Yo jugaría <b>${figs(esc(sanOf(game.ch.fen(),m)||''))}</b>. Antes de hacerla, pregúntate: ¿qué amenaza?`,'think')})}
enter.jugar=()=>{plUI();if(game.fromTrain){const h=game.fromTrain;game.fromTrain=null;plNew(h)}else if(!game.ch.history().length&&!game.started){game.started=true;plNew()}else{plRefresh();plBoard.movable(game.over||game.busy?null:game.color)}};

/* ---------- LIBRE ---------- */
const free={ch:new Chess(),tok:0,an:null,start:null,mode:'move',map:{},turn:'w',brush:'wQ'};
let fBoard,fPeon;
function analyzeFen(fen){return new Promise(res=>{const local=()=>setTimeout(()=>res(ENGINE.analyze(fen)),30);if(worker){const id=++WID;wcb[id]=d=>res(d.an||{list:[],reply:null});worker.postMessage({id,fen,mode:'analyze'});setTimeout(()=>{if(wcb[id]){delete wcb[id];local()}},15000)}else local()})}
const FILES8='abcdefgh';
function mapFromCh(c){const m={};c.board().forEach(row=>row.forEach(p=>{if(p)m[p.square]=p.color+p.type.toUpperCase()}));return m}
function mapToFen(map,turn){let rows=[];for(let r=8;r>=1;r--){let row='',e=0;for(let f=0;f<8;f++){const c=map[FILES8[f]+r];if(!c){e++;continue}if(e){row+=e;e=0}row+=c[0]==='w'?c[1]:c[1].toLowerCase()}if(e)row+=e;rows.push(row)}
 let cs='';if(map.e1==='wK'&&map.h1==='wR')cs+='K';if(map.e1==='wK'&&map.a1==='wR')cs+='Q';if(map.e8==='bK'&&map.h8==='bR')cs+='k';if(map.e8==='bK'&&map.a8==='bR')cs+='q';
 return rows.join('/')+' '+turn+' '+(cs||'-')+' - 0 1'}
function fakeCh(map,turn){return {board(){const b=[];for(let r=8;r>=1;r--){const row=[];for(let f=0;f<8;f++){const sq=FILES8[f]+r,c=map[sq];row.push(c?{square:sq,type:c[1].toLowerCase(),color:c[0]}:null)}b.push(row)}return b},inCheck(){return false},turn(){return turn},get(sq){const c=map[sq];return c?{type:c[1].toLowerCase(),color:c[0]}:null},moves(){return []},history(){return []}}}
function validMap(map,turn){const v=Object.values(map);const wk=v.filter(x=>x==='wK').length,bk=v.filter(x=>x==='bK').length;
 if(wk!==1||bk!==1)return {err:`Cada bando necesita <b>exactamente un rey</b> (ahora hay ${wk} blanco${wk===1?'':'s'} y ${bk} negro${bk===1?'':'s'}).`};
 if(Object.entries(map).some(([sq,c])=>c[1]==='P'&&/[18]$/.test(sq)))return {err:'No puede haber <b>peones en la primera ni en la última fila</b>: ahí ya habrían coronado.'};
 const fen=mapToFen(map,turn);let c;try{c=new Chess(fen)}catch(e){return {err:'Esa posición no es válida. Revisa las piezas.'}}
 try{const f2=fen.split(' ');f2[1]=turn==='w'?'b':'w';const c2=new Chess(f2.join(' '));if(c2.inCheck())return {err:`El rey ${turn==='w'?'negro':'blanco'} está en jaque, pero le toca a las ${turn==='w'?'blancas':'negras'}: eso es imposible. Cambia el turno o mueve las piezas.`}}catch(e){}
 return {c,fen}}
function fEditDraw(){fBoard.set(fakeCh(free.map,free.turn));fBoard.movable(null);fBoard.arrows([]);
 fWhoDraw(free.turn);
 $$('#fPal button').forEach(b=>b.classList.toggle('on',b.dataset.p===free.brush))}
function fSetMode(mode){if(mode==='edit'){free.mode='edit';free.tok++;free.map=mapFromCh(free.ch);free.turn=free.ch.turn();$('#fEdit').hidden=false;$('#fPal').hidden=false;$('#fRes').hidden=true;$('#fOpening').hidden=true;['#fMoves','#fAskRow','#fAutoRow'].forEach(x=>$(x).hidden=true);fEditDraw();
  fPeon.say('<b>Modo poner piezas.</b> Pega una captura con <b>Ctrl+V</b> y reconozco las piezas, o elige una pieza en la paleta de abajo y toca las casillas. Cuando termines, aprieta <b>Listo, analizar</b>.','happy')}
 else{const v=validMap(free.map,free.turn);if(v.err){fPeon.say(v.err,'oops');return false}
  free.mode='move';free.ch=v.c;free.start=(v.fen.split(' ').slice(0,4).join(' ')===new Chess().fen().split(' ').slice(0,4).join(' '))?null:v.fen;
  $('#fEdit').hidden=true;$('#fPal').hidden=true;$('#fOpening').hidden=false;['#fMoves','#fAskRow','#fAutoRow'].forEach(x=>$(x).hidden=false);fRefresh(true)}
 $$('#fMode button').forEach(b=>b.classList.toggle('on',b.dataset.m===free.mode));return true}
function initFree(){fBoard=Board($('#bFree'),{onMove:fMove,onSquare:fSquare});fPeon=Peon($('#freePeon'));
 try{free.start=store.d.freeStart||null;free.ch=new Chess(free.start||undefined);if(store.d.freeHist)store.d.freeHist.forEach(m=>free.ch.move(m))}catch(e){free.ch=new Chess();free.start=null}
 $('#fWho .wk').style.backgroundImage=`url("${PIECES.wK}")`;$('#fWho .bk').style.backgroundImage=`url("${PIECES.bK}")`;
 $('#fWho').onclick=e=>{const b=e.target.closest('[data-turn]');if(b)fSetTurn(b.dataset.turn)};
 const PAL=['wK','wQ','wR','wB','wN','wP','x','bK','bQ','bR','bB','bN','bP'];
 $('#fPal').innerHTML=PAL.map(p=>p==='x'?'<button data-p="x" aria-label="Borrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M19 20H8l-4-4 10-10 6 6-6 6M9 11l5 5"/></svg></button>':`<button data-p="${p}" aria-label="${p[0]==='w'?'blanco':'negro'} ${PNAME[p[1].toLowerCase()]}" style="background-image:url('${PIECES[p]}')"></button>`).join('');
 $('#fPal').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;free.brush=b.dataset.p;fEditDraw()};
 $('#fMode').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&b.dataset.m!==free.mode)fSetMode(b.dataset.m)};
 $('#fStartPos').onclick=()=>{free.map=mapFromCh(new Chess());free.turn='w';fEditDraw()};
 $('#fClear').onclick=()=>{free.map={};fEditDraw();fPeon.say('Tablero vacío. Pon las piezas que quieras o pega una captura.','happy')};
 $('#fRot').onclick=()=>{const m={};for(const sq in free.map)m[FILES8[7-FILES8.indexOf(sq[0])]+(9-+sq[1])]=free.map[sq];free.map=m;fEditDraw()};
 $('#fTrash').onclick=()=>{if(free.mode!=='edit')fSetMode('edit');free.map={};fEditDraw();fPeon.say('Borré todo el tablero. Pon las piezas que quieras o pega una captura con <b>Ctrl+V</b>.','happy')};
 initPaste();
 $('#fKings').onclick=()=>{free.map={e1:'wK',e8:'bK'};fEditDraw()};
 $('#fDone').onclick=()=>fSetMode('move');
 $('#fUndo').onclick=()=>{if(free.mode==='move'&&free.ch.undo()){fRefresh(true)}};
 $('#fReset').onclick=()=>{if(free.mode==='edit')fSetMode('move');free.start=null;free.ch=new Chess();fRefresh(true)};
 $('#fFlip').onclick=()=>fBoard.flip();
 $('#fAsk').onclick=()=>fAnalyze();
 $('#fAuto').checked=store.d.freeAuto!==false;$('#fAuto').onchange=e=>{store.d.freeAuto=e.target.checked;store.save();if(e.target.checked)fAnalyze()};
 $('#fMoves').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const n=+b.dataset.i+1,h=free.ch.history();free.ch=new Chess(free.start||undefined);h.slice(0,n).forEach(m=>free.ch.move(m));fRefresh(true)};
 $('#fRes').onclick=e=>{const g=e.target.closest('[data-play]');if(g){fMove(JSON.parse(g.dataset.play));return}const c=e.target.closest('.cand');if(c&&c.dataset.arrow){$$('#fRes .cand').forEach(z=>z.classList.toggle('on',z===c));const[a,b,col]=c.dataset.arrow.split(',');fBoard.arrows([[a,b,col]])}}}
/* ---- reconocer un tablero desde una imagen ---- */
let TPL=null;const TN=40;
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
function fillHoles(m,w,h){const out=m.slice(),seen=new Uint8Array(w*h),st=[];
 for(let x=0;x<w;x++){st.push(x,(h-1)*w+x)}for(let y=0;y<h;y++){st.push(y*w,y*w+w-1)}
 while(st.length){const i=st.pop();if(seen[i]||m[i])continue;seen[i]=1;const x=i%w,y=(i/w)|0;if(x>0)st.push(i-1);if(x<w-1)st.push(i+1);if(y>0)st.push(i-w);if(y<h-1)st.push(i+w)}
 for(let i=0;i<w*h;i++)if(!seen[i])out[i]=1;return out}
let CTPL=null;const CS=32;
async function colorTemplates(){if(CTPL)return CTPL;CTPL={};const cv=document.createElement('canvas');cv.width=cv.height=CS;const x=cv.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';
 for(const k in PIECES){const img=await loadImg(PIECES[k]);x.clearRect(0,0,CS,CS);x.drawImage(img,0,0,CS,CS);CTPL[k]=Float32Array.from(x.getImageData(0,0,CS,CS).data)}return CTPL}
async function templates(){if(TPL)return TPL;TPL={};const cv=document.createElement('canvas');cv.width=cv.height=TN;const x=cv.getContext('2d',{willReadFrequently:true});
 for(const t of 'KQRBNP'){const img=await loadImg(PIECES['w'+t]);x.clearRect(0,0,TN,TN);x.drawImage(img,0,0,TN,TN);const d=x.getImageData(0,0,TN,TN).data,m=new Uint8Array(TN*TN);for(let i=0;i<TN*TN;i++)m[i]=d[i*4+3]>110?1:0;TPL[t]=fillHoles(m,TN,TN)}return TPL}
function sqScore(a,t){let best=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){let inter=0,uni=0;for(let y=0;y<TN;y++)for(let x=0;x<TN;x++){const ty=y+dy,tx=x+dx;const bv=ty>=0&&ty<TN&&tx>=0&&tx<TN?t[ty*TN+tx]:0,av=a[y*TN+x];if(av&&bv)inter++;if(av||bv)uni++}const s=uni?inter/uni:0;if(s>best)best=s}return best}
async function recognize(blob){const tpl=await templates();let bmp;try{bmp=await createImageBitmap(blob)}catch(e){const u=URL.createObjectURL(blob);bmp=await loadImg(u)}
 const W=bmp.width,H=bmp.height,cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(bmp,0,0);const D=cx.getImageData(0,0,W,H).data;
 const px=(x,y)=>{const i=(y*W+x)*4;return [D[i],D[i+1],D[i+2]]};
 // recorta bordes lisos (marcos) por fuera del tablero
 const lineStd=(get,n)=>{let s=[0,0,0],q=[0,0,0];for(let k=0;k<n;k++){const c=get(k);for(let j=0;j<3;j++){s[j]+=c[j];q[j]+=c[j]*c[j]}}return Math.max(...[0,1,2].map(j=>Math.sqrt(Math.max(0,q[j]/n-(s[j]/n)**2))))};
 let x0=0,x1=W-1,y0=0,y1=H-1;const lim=Math.round(Math.min(W,H)*0.45);
 while(y0<lim&&lineStd(k=>px(k,y0),W)<14)y0++;while(H-1-y1<lim&&lineStd(k=>px(k,y1),W)<14)y1--;
 while(x0<lim&&lineStd(k=>px(x0,k),H)<14)x0++;while(W-1-x1<lim&&lineStd(k=>px(x1,k),H)<14)x1--;
 let bw=x1-x0+1,bh=y1-y0+1;const ratio=bw/bh;let warn='';
 if(ratio<0.88||ratio>1.14){warn=' La imagen no parece ser solo el tablero: para mejores resultados recórtala justo al borde del tablero.';const s=Math.min(bw,bh);x0+=Math.floor((bw-s)/2);y0+=Math.floor((bh-s)/2);bw=bh=s}
 const sw=bw/8,sh=bh/8,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 const squares=[];
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const sx=x0+c*sw,sy=y0+r*sh,n=Math.max(16,Math.round(Math.min(sw,sh)));
  const P=(u,v)=>px(Math.min(W-1,Math.floor(sx+u*sw)),Math.min(H-1,Math.floor(sy+v*sh)));
  // color de fondo: mediana del borde de la casilla, evitando las esquinas con coordenadas
  const samp=[];for(let k=0;k<24;k++){const t=0.3+0.4*k/23;samp.push(P(t,0.04),P(0.04,t+0.0),P(0.96,t-0.1),P(t-0.1,0.96))}
  const bg=[0,1,2].map(j=>samp.map(q=>q[j]).sort((a,b)=>a-b)[samp.length>>1]);
  const m=new Uint8Array(n*n);let lab=null;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5)/n,v=(y+.5)/n;if((u<0.24&&v<0.3)||(u>0.74&&v>0.72))continue;m[y*n+x]=dist(P(u,v),bg)>48?1:0}
  const f=fillHoles(m,n,n);let area=0,lumS=0,lumN=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(f[y*n+x]){area++;const q=P((x+.5)/n,(y+.5)/n);const L=(q[0]+q[1]+q[2])/3;if(m[y*n+x]&&dist(q,bg)>48){}lumS+=L;lumN++}
  // reducir a 40x40
  const a=new Uint8Array(TN*TN);for(let y=0;y<TN;y++)for(let x=0;x<TN;x++){let cnt=0,tot=0;const ya=Math.floor(y*n/TN),yb=Math.max(ya+1,Math.floor((y+1)*n/TN)),xa=Math.floor(x*n/TN),xb=Math.max(xa+1,Math.floor((x+1)*n/TN));for(let yy=ya;yy<yb;yy++)for(let xx=xa;xx<xb;xx++){tot++;cnt+=f[yy*n+xx]}a[y*TN+x]=cnt*2>=tot?1:0}
  // etiqueta de coordenada (arriba a la izquierda) para saber la orientación
  if(c===0){let mnx=1e9,mxx=-1,mny=1e9,mxy=-1;for(let y=0;y<n*0.3;y++)for(let x=0;x<n*0.24;x++){const q=P((x+.5)/n,(y+.5)/n);if(dist(q,bg)>60){mnx=Math.min(mnx,x);mxx=Math.max(mxx,x);mny=Math.min(mny,y);mxy=Math.max(mxy,y)}}if(mxx>=0&&mxy-mny>n*0.06)lab=(mxx-mnx+1)/(mxy-mny+1)}
  squares.push({r,c,bg,a,area:area/(n*n),lum:lumN?lumS/lumN:0,lab})}
 // casillas resaltadas (última jugada): fondo distinto de los dos colores normales
 const keyOf=b=>b.map(v=>Math.round(v/24)).join(',');const cnt={};squares.forEach(q=>{const k=keyOf(q.bg);cnt[k]=(cnt[k]||0)+1});
 const top2=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>e[0].split(',').map(v=>v*24));
 squares.forEach(q=>q.hl=top2.length===2&&top2.every(t=>dist(q.bg,t)>40));
 // piezas: 1) calco a color de tus 12 piezas sobre el fondo real de cada casilla
 const ctpl=await colorTemplates();const G=document.createElement('canvas');G.width=G.height=CS*8;const gx=G.getContext('2d',{willReadFrequently:true});gx.imageSmoothingQuality='high';gx.drawImage(cv,x0,y0,bw,bh,0,0,CS*8,CS*8);const GD=gx.getImageData(0,0,CS*8,CS*8).data;
 const skip=(x,y)=>(x<CS*0.24&&y<CS*0.3)||(x>CS*0.74&&y>CS*0.72);
 for(const q of squares){const ox=q.c*CS,oy=q.r*CS,A=(x,y,j)=>GD[((oy+y)*CS*8+ox+x)*4+j];
  const bgS=[];for(let k=3;k<CS-3;k++){bgS.push([A(k,1,0),A(k,1,1),A(k,1,2)],[A(1,k,0),A(1,k,1),A(1,k,2)],[A(CS-2,k,0),A(CS-2,k,1),A(CS-2,k,2)])}
  const bg=[0,1,2].map(j=>bgS.map(v=>v[j]).sort((a,b)=>a-b)[bgS.length>>1]);
  let empty=0,cnt=0;for(let y=0;y<CS;y++)for(let x=0;x<CS;x++){if(skip(x,y))continue;cnt++;for(let j=0;j<3;j++)empty+=Math.abs(A(x,y,j)-bg[j])}empty/=cnt*3;
  let best=null,be=1e9;
  for(const k in ctpl){const T=ctpl[k];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){let e=0;
    for(let y=0;y<CS;y++){const ty=y+dy;for(let x=0;x<CS;x++){if(skip(x,y))continue;const tx=x+dx;let a=0,i=0;if(ty>=0&&ty<CS&&tx>=0&&tx<CS){i=(ty*CS+tx)*4;a=T[i+3]/255}
     for(let j=0;j<3;j++)e+=Math.abs(A(x,y,j)-(a*T[i+j]+(1-a)*bg[j]))}if(e>be*cnt*3)break}
    e/=cnt*3;if(e<be){be=e;best=k}}}
  q.cerr=be;q.cempty=empty;q.cbest=be<empty*0.62&&empty>6?best:null}
 // 2) silueta como respaldo (sirve para otros juegos de piezas)
 const found=[];
 for(const q of squares){let p=null,conf=0;
  if(q.cbest&&q.cerr<26){p=q.cbest;conf=1-q.cerr/40}
  else if(q.area>=0.07){let bt=null,bs=0;for(const t in tpl){const sc=sqScore(q.a,tpl[t]);if(sc>bs){bs=sc;bt=t}}if(bs>=0.45){p=(q.lum>150?'w':'b')+bt;conf=bs}else if(q.cbest){p=q.cbest;conf=0.5}}
  if(p){q.p=p;q.conf=conf;found.push(q)}}
 // orientación: primero la lógica del ajedrez (peones, reyes); los números del borde solo como último recurso
 let flipped=false,orientWhy='';
 const rankOf=(q,fl)=>fl?q.r+1:8-q.r;
 const impossible=fl=>found.some(q=>q.p[1]==='P'&&((q.p[0]==='w'&&rankOf(q,fl)===1)||(q.p[0]==='b'&&rankOf(q,fl)===8)));
 const mean=(col,t,fl)=>{const l=found.filter(q=>q.p===col+t);return l.length?l.reduce((s,q)=>s+rankOf(q,fl),0)/l.length:null};
 const impN=impossible(false),impF=impossible(true);
 if(impN!==impF){flipped=impN;orientWhy='peones'}
 else{const wp=mean('w','P',false),bp=mean('b','P',false),wk=mean('w','K',false),bk=mean('b','K',false);
  let vote=0;
  if(wp!=null&&bp!=null)vote+=Math.sign(wp-bp)*Math.min(3,Math.abs(wp-bp))*2;   // peones blancos más arriba que los negros => girado
  if(wk!=null&&bk!=null&&Math.abs(wk-bk)>=2)vote+=Math.sign(wk-bk);
  // piezas en general: cada bando suele estar más cerca de su lado
  const all=c=>{const l=found.filter(q=>q.p[0]===c);return l.length?l.reduce((s,q)=>s+rankOf(q,false),0)/l.length:null};const wa=all('w'),ba=all('b');
  if(wa!=null&&ba!=null&&Math.abs(wa-ba)>=1.5)vote+=Math.sign(wa-ba)*0.5;
  if(vote!==0){flipped=vote>0;orientWhy='posición'}
  else{const tl=squares.find(q=>q.r===0&&q.c===0).lab,bl=squares.find(q=>q.r===7&&q.c===0).lab;if(tl&&bl){flipped=tl<bl*0.8;orientWhy='coordenadas'}}}
 const map={};for(const q of found){const file=FILES8[flipped?7-q.c:q.c],rank=flipped?q.r+1:8-q.r;map[file+rank]=q.p}
 // turno: si la última jugada está resaltada, juega el otro color
 let turn=null;const hl=squares.filter(q=>q.hl);if(hl.length===2){const moved=hl.find(q=>q.p);if(moved)turn=moved.p[0]==='w'?'b':'w'}
 return {map,flipped,orientWhy,turn,n:found.length,warn,low:found.filter(q=>q.conf<0.6).length}}
async function fFromImage(blob){if(!blob||!/^image\//.test(blob.type||'image/'))return;if(free.mode!=='edit')fSetMode('edit');
 fPeon.say('Mirando la imagen… dame un segundo.','think');
 try{const r=await recognize(blob);if(!r.n){fPeon.say('No pude reconocer piezas en esa imagen. Prueba con una captura donde se vea solo el tablero.'+(r.warn||''),'oops');return}
  free.map=r.map;fBoard.orient(r.flipped?'b':'w');fEditDraw();const who=$('#fWho');who.classList.remove('pulse');void who.offsetWidth;who.classList.add('pulse');
  const kings=Object.values(r.map).filter(p=>p[1]==='K').length;
  fPeon.say(`<b>¡Listo!</b> Reconocí <b>${r.n}</b> pieza${r.n>1?'s':''}${r.flipped?' (la imagen estaba vista desde las negras, ya la di vuelta)':''}. <b>¿Quién juega?</b> Elígelo arriba del tablero (ahora está en <b>${free.turn==='w'?'blancas':'negras'}</b>). ${kings!==2?'<b>Ojo:</b> no encontré los dos reyes, corrígelo con la paleta. ':''}${r.low?'Revisa bien: algunas piezas las reconocí con dudas. ':''}Si algo quedó mal, corrígelo con la paleta o usa <b>Girar 180°</b>.${r.warn}`,'wow')}
 catch(e){fPeon.say('Uy, no pude leer esa imagen. Prueba con otra captura.','oops')}}
function initPaste(){
 document.addEventListener('paste',e=>{if(current!=='libre')return;const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>i.type.startsWith('image/'));if(!it)return;e.preventDefault();fFromImage(it.getAsFile())});
 $('#fFile').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)fFromImage(f);e.target.value=''};
 const dz=[$('#fDrop'),$('#bFree')];
 dz.forEach(el=>{el.addEventListener('dragover',e=>{e.preventDefault();$('#fDrop').classList.add('over')});el.addEventListener('dragleave',()=>$('#fDrop').classList.remove('over'));
  el.addEventListener('drop',e=>{e.preventDefault();$('#fDrop').classList.remove('over');const f=[...(e.dataTransfer.files||[])].find(f=>f.type.startsWith('image/'));if(f)fFromImage(f)})})}
function fWhoDraw(t){$$('#fWho [data-turn]').forEach(b=>{b.classList.toggle('on',b.dataset.turn===t);b.setAttribute('aria-pressed',b.dataset.turn===t)})}
function fSetTurn(t){$('#fWho').classList.remove('pulse');
 if(free.mode==='edit'){free.turn=t;fEditDraw();fPeon.say(`Listo: juegan las <b>${t==='w'?'blancas':'negras'}</b>.`,'happy');return}
 const c=free.ch;if(c.turn()===t)return;
 const v=validMap(mapFromCh(c),t);if(v.err){fPeon.say(v.err,'oops');fWhoDraw(c.turn());return}
 free.ch=v.c;free.start=v.fen;fRefresh(true)}
function fSquare(sq){if(free.mode!=='edit')return;const b=free.brush;
 if(b==='x'||free.map[sq]===b)delete free.map[sq];
 else{if(b[1]==='P'&&/[18]$/.test(sq)){toast('Los peones no pueden ir en la primera ni en la última fila');return}
  if(b[1]==='K'){for(const k in free.map)if(free.map[k]===b)delete free.map[k]}free.map[sq]=b}
 tick(false);fEditDraw()}
function fRefresh(analyze){const c=free.ch,h=c.history();fWhoDraw(c.turn());fBoard.set(c,lastOf(c));fBoard.movable(c.isGameOver()?null:'both');fBoard.arrows([]);
 $('#fMoves').innerHTML=movesHTML(h,h.length-1);$('#fMoves').scrollTop=1e5;
 $('#fOpening').innerHTML=free.start?'Posición armada por ti':openingHTML(h,'Apertura: posición inicial');
 store.d.freeHist=h;store.d.freeStart=free.start;store.save();free.tok++;
 if(c.isGameOver()){$('#fRes').hidden=true;fPeon.say(c.isCheckmate()?`<b>¡Jaque mate!</b> Ganan las ${c.turn()==='w'?'negras':'blancas'}.`:'<b>Tablas.</b> La partida terminó empatada.','wow');return}
 const side=c.turn()==='w'?'blancas':'negras';
 if(analyze&&$('#fAuto').checked)fAnalyze();
 else{$('#fRes').hidden=true;fPeon.say(`Le toca a las <b>${side}</b>. Mueve tú la pieza que quieras, o aprieta <b>Analizar</b> y te digo las mejores opciones.`,'happy')}}
function fMove(mv){if(free.mode!=='move')return;const c=free.ch;let m;try{m=c.move(mv)}catch(e){fBoard.redraw();return}tick(m.captured);
 const h=c.history();const bk=free.start?{}:bookMoves(h.slice(0,-1));
 fRefresh(false);
 const note=bk[m.san]?explain(bk[m.san][0].n[h.length],m,h.length):fmt(describe(m,h.length));
 fPeon.say(`<b>${figs(esc(m.san))}</b>${bk[m.san]?' <span class="kick">(de libro)</span>':''}: ${note}`,'happy');
 if($('#fAuto').checked)setTimeout(()=>fAnalyze(true),60)}
function evalWords(sw){const a=Math.abs(sw),who=sw>0?'blancas':'negras';
 if(a<40)return 'Posición igualada';if(a<130)return `Las ${who} están un poquito mejor`;if(a<350)return `Las ${who} están mejor`;if(a<900)return `Las ${who} tienen ventaja clara`;return `Las ${who} están ganando`}
async function fAnalyze(keepSay){if(free.mode!=='move')return;const c=free.ch;if(c.isGameOver())return;const box=$('#fRes'),tok=++free.tok,fen=c.fen(),h=c.history(),side=c.turn();
 box.hidden=false;box.innerHTML='<div class="ch">El Mini Peón está pensando…</div><div class="kick">Calculando con Stockfish las mejores jugadas.</div>';
 const th=threats(c);if(th.arrow)fBoard.arrows([th.arrow]);
 const an=await engineAnalyze(fen,1600,3);if(tok!==free.tok||free.ch.fen()!==fen)return;
 const list=an.list||[];if(!list.length){box.hidden=true;return}
 const best=list[0],mk=x=>new Chess(fen).move(x);
 const sw=side==='w'?best.score:-best.score;
 let evalTxt;if(best.score>=99000){const n=Math.ceil((100001-best.score)/2);evalTxt=`¡Las ${side==='w'?'blancas':'negras'} tienen jaque mate en ${n}!`}
 else if(best.score<=-99000)evalTxt=`Cuidado: las ${side==='w'?'blancas':'negras'} están perdidas, el rival tiene mate.`;else evalTxt=evalWords(sw)+` <span class="kick">(${sw>0?'+':''}${(sw/100).toFixed(1)})</span>`;
 const pct=best.score>=99000?(side==='w'?98:2):best.score<=-99000?(side==='w'?2:98):Math.round(50+48*Math.tanh(sw/450));
 // jugadas comunes (libreta)
 const bk=free.start?{}:bookMoves(h),bkeys=Object.keys(bk).sort((a,b)=>bk[b].length-bk[a].length).slice(0,4);
 const tot=bkeys.reduce((a,k)=>a+bk[k].length,0);
 const bookHTML=bkeys.length?`<div class="sec">Las más comunes (teoría de aperturas)</div>`+bkeys.map(san=>{const m=mk(san),o=bk[san][0];const pc=Math.round(100*bk[san].length/tot);
   return `<div class="cand" data-arrow="${m.from},${m.to},a"><span class="mv">${figs(esc(san))}</span><span class="tag">${pc}% de las líneas</span><span class="why">${explain(o.n[h.length+1],m,h.length+1)} <span class="kick">(${esc(bk[san].slice(0,2).map(x=>x.name).join(' · '))})</span></span><button class="btn sm go" data-play='${JSON.stringify({from:m.from,to:m.to,promotion:m.promotion})}'><span>Jugar ${figs(esc(san))}</span></button></div>`}).join(''):'';
 const engs=list.slice(0,3).filter((x,i)=>i===0||best.score-x.score<200);
 const engHTML=`<div class="sec">Las mejores según ${an.sf?'Stockfish':'el motor'} ${an.sf&&an.depth<60?`<span class="engine-tag">(profundidad ${an.depth})</span>`:''}</div>`+engs.map((x,i)=>{const m=mk(x);const diff=best.score-x.score;
   return `<div class="cand" data-arrow="${m.from},${m.to},${i===0?'g':'a'}"><span class="mv">${figs(esc(m.san))}</span><span class="tag ${i===0?'best':''}">${i===0?'La mejor':diff<40?'Casi igual de buena':'También buena'}</span><span class="why">${x.score>=99000?`<b>¡Lleva a jaque mate en ${Math.ceil((100001-x.score)/2)}!</b> `:x.score<=-99000?'<b>Ojo: después de esto el rival tiene mate.</b> ':''}${reasons(c,m)}${i===0&&an.reply?` Lo más probable es que el rival responda <b>${figs(esc(an.reply.san))}</b>.`:''}</span><button class="btn sm go" data-play='${JSON.stringify({from:m.from,to:m.to,promotion:m.promotion})}'><span>Jugar ${figs(esc(m.san))}</span></button></div>`}).join('');
 box.innerHTML=`<div class="ch">Análisis del Mini Peón <span>· juegan ${side==='w'?'blancas':'negras'}</span></div>
  <div class="evaltxt">${evalTxt}</div><div class="evalbar" title="Blancas a la izquierda"><i style="width:${pct}%"></i></div>
  <div class="threat ${th.calm?'calm':''}">${th.html}</div>${bookHTML}${engHTML}`;
 const arrows=[...engs.map((x,i)=>[x.from,x.to,i===0?'g':'a'])];if(th.arrow)arrows.push(th.arrow);fBoard.arrows(arrows);
 if(!keepSay){const bm=mk(best);fPeon.say(`Juegan las <b>${side==='w'?'blancas':'negras'}</b>. ${bkeys.length?`Lo más jugado aquí es <b>${figs(esc(bkeys[0]))}</b>. `:''}La mejor según el motor es <b>${figs(esc(bm.san))}</b> (flecha verde).`,'think')}}
enter.libre=()=>{if(free.mode==='edit'){fEditDraw();return}fRefresh(false);if($('#fAuto').checked)fAnalyze()};

/* ---------- TRAMPAS ---------- */
const trap={t:null,i:0,miss:0,done:false,ch:null};
let xBoard,xPeon;
function initTraps(){xBoard=Board($('#bTrap'),{onMove:xMove});xPeon=Peon($('#trapPeon'));
 $('#trapList').onclick=e=>{const c=e.target.closest('[data-t]');if(c){xLoad(c.dataset.t);window.scrollTo({top:0,behavior:'smooth'})}};
 $('#xRetry').onclick=()=>xLoad(trap.t.id);$('#xNext').onclick=()=>{const i=TRAPS.indexOf(trap.t);xLoad(TRAPS[(i+1)%TRAPS.length].id)};
 $('#xHint').onclick=()=>{if(trap.done)return;const m=xExp()[0];trap.miss=3;xBoard.arrows([[m.from,m.to]]);xPeon.say(`La jugada es <b>${figs(esc(m.san))}</b>.`,'think')}}
function renderTrapList(){$('#trapList').innerHTML=TRAPS.map(t=>`<button class="ocard tcard" data-t="${t.id}">${store.d.traps[t.id]?'<span class="done">resuelta</span>':''}<span class="fam">Juegas con ${t.side==='w'?'blancas':'negras'}</span><span class="nm">${esc(t.name)}</span><span class="ln">${esc(t.intro.split('.')[0])}.</span><span class="ft">${lvlHTML(t.lvl)}</span></button>`).join('')}
function xExp(){const out=[];const c=new Chess(trap.ch.fen());const alts=(trap.t.alt&&trap.t.alt[trap.i])||[trap.t.mv[trap.i]];for(const s of alts){try{const cc=new Chess(trap.ch.fen());out.push(cc.move(s))}catch(e){}}return out}
function xLoad(id){const t=TRAPS.find(x=>x.id===id)||TRAPS[0];trap.t=t;trap.i=t.at;trap.miss=0;trap.done=false;trap.ch=playLine(t.mv,t.at);
 xBoard.orient(t.side);xBoard.set(trap.ch,lastOf(trap.ch));xBoard.arrows([]);xBoard.marks({});xBoard.movable(t.side);
 $('#xName').textContent=t.name;$('#xKick').textContent=`Trampa · juegas con ${t.side==='w'?'blancas':'negras'}`;$('#xBadges').innerHTML=`${lvlHTML(t.lvl)}<span class="badge">${Math.ceil((t.mv.length-t.at)/2)} jugada${Math.ceil((t.mv.length-t.at)/2)>1?'s':''} tuya${Math.ceil((t.mv.length-t.at)/2)>1?'s':''}</span>`;
 const h=trap.ch.history();$('#xStatus').innerHTML=`Línea: ${figs(esc(h.map((s,k)=>(k%2?'':(k/2+1)+'.')+s).join(' ')))}`;
 xPeon.say(fmt(t.intro),'wow')}
function xMove(mv){if(trap.done)return;const exp=xExp();const ok=exp.find(m=>m.from===mv.from&&m.to===mv.to&&(m.promotion||undefined)===(mv.promotion||undefined));
 if(!ok){trap.miss++;xBoard.set(trap.ch,lastOf(trap.ch));const e=exp[0];
  if(trap.miss===1)xPeon.say('No es esa. Busca algo más fuerte: ¿tienes un jaque o una captura?','oops');
  else if(trap.miss===2){xBoard.marks({[e.from]:'hint'});xPeon.say(`Pista: mueve la pieza marcada (${PNAME[e.piece]} de ${e.from}).`,'think')}
  else{xBoard.marks({});xBoard.arrows([[e.from,e.to]]);xPeon.say(`Es <b>${figs(esc(e.san))}</b>.`,'think')}return}
 const m=trap.ch.move(mv);trap.i=trap.t.alt&&trap.t.alt[trap.i]?trap.t.mv.length:trap.i+1;tick(m.captured);xBoard.set(trap.ch,m);xBoard.arrows([]);xBoard.marks({[m.to]:'good'});
 if(trap.i>=trap.t.mv.length){xWin();return}
 xBoard.movable(null);xPeon.say(`<b>¡Bien!</b> ${figs(esc(m.san))}. Veamos qué hace el rival…`,'happy');
 setTimeout(()=>{if(trap.done||trap.ch.history().length!==trap.i)return;const r=trap.ch.move(trap.t.mv[trap.i]);trap.i++;tick(r.captured);xBoard.set(trap.ch,r);xBoard.marks({});
  if(trap.i>=trap.t.mv.length){xWin();return}xBoard.movable(trap.t.side);trap.miss=0;xPeon.say(`El rival juega <b>${figs(esc(r.san))}</b>. ¡Sigue!`,'think')},700)}
function xWin(){trap.done=true;xBoard.movable(null);store.d.traps[trap.t.id]=1;store.save();renderTrapList();xPeon.say(`<b>¡Trampa completada!</b> ${fmt(trap.t.lesson)}`,'wow');
 const h=trap.ch.history();$('#xStatus').innerHTML=`<span class="stars">★</span> ${figs(esc(h.map((s,k)=>(k%2?'':(k/2+1)+'.')+s).join(' ')))}`}
enter.trampas=()=>{renderTrapList();if(!trap.t)xLoad(TRAPS[0].id)};

/* ---------- QUIZ ---------- */
const quiz={mode:'name',o:null,ch:null,p:0,answered:false,streak:0};
let qBoard,qPeon;
function initQuiz(){qBoard=Board($('#bQuiz'),{onMove:qMove});qPeon=Peon($('#quizPeon'));
 $('#qMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;quiz.mode=b.dataset.m;$$('#qMode button').forEach(x=>x.classList.toggle('on',x===b));qNew()};
 $('#qNext').onclick=qNew;$('#qStudy').onclick=()=>{study.pick=quiz.o.id;location.hash='estudio'};
 $('#qOpts').onclick=e=>{const b=e.target.closest('[data-id]');if(!b||quiz.answered)return;quiz.answered=true;const ok=b.dataset.id===quiz.o.id;
  $$('#qOpts .opt').forEach(x=>{if(x.dataset.id===quiz.o.id)x.classList.add('right');else if(x===b)x.classList.add('wrong')});qScore(ok);
  qPeon.say(ok?`<b>¡Correcto!</b> ${fmt(quiz.o.idea.split('. ')[0].replace(/\.$/,''))}.`:`No, es la <b>${esc(quiz.o.name)}</b>. ${fmt(quiz.o.idea.split('. ')[0].replace(/\.$/,''))}.`,ok?'wow':'oops');$('#qStudy').hidden=false}}
function qScore(ok){quiz.streak=ok?quiz.streak+1:0;if(ok)store.d.quiz.ok++;store.d.quiz.best=Math.max(store.d.quiz.best,quiz.streak);store.save();$('#qStreak').textContent=quiz.streak;$('#qBest').textContent=store.d.quiz.best;$('#qOk').textContent=store.d.quiz.ok}
function qNew(){quiz.answered=false;$('#qStudy').hidden=true;qBoard.arrows([]);qBoard.marks({});const o=rnd(OPENINGS);quiz.o=o;
 if(quiz.mode==='name'){$('#qTitle').textContent='¿Qué apertura es esta?';const c=playLine(o.mv,o.mv.length);qBoard.orient('w');qBoard.set(c,lastOf(c));qBoard.movable(null);
  const same=OPENINGS.filter(x=>x.id!==o.id&&x.cat===o.cat&&x.fam!==o.fam),other=OPENINGS.filter(x=>x.id!==o.id&&x.fam!==o.fam);const opts=[o];const pool=[...same.sort(()=>Math.random()-.5),...other.sort(()=>Math.random()-.5)];for(const x of pool){if(opts.length>=4)break;if(!opts.some(y=>y.name===x.name))opts.push(x)}
  $('#qOpts').innerHTML=opts.sort(()=>Math.random()-.5).map(x=>`<button class="opt" data-id="${x.id}">${esc(x.name)}</button>`).join('');
  qPeon.say(`Esta posición sale después de <b>${o.mv.length}</b> jugadas. ¿La reconoces?`,'think')}
 else{$('#qTitle').textContent='Encuentra la jugada del libro';const p=2+Math.floor(Math.random()*Math.max(1,o.mv.length-2));quiz.p=Math.min(p,o.mv.length-1);quiz.ch=playLine(o.mv,quiz.p);const side=quiz.ch.turn();qBoard.orient(side);qBoard.set(quiz.ch,lastOf(quiz.ch));qBoard.movable(side);$('#qOpts').innerHTML='';
  qPeon.say(`Estamos en la <b>${esc(o.name)}</b>. Juegan las ${side==='w'?'blancas':'negras'}. ¿Cuál es la jugada del libro?`,'think')}}
function qMove(mv){if(quiz.answered)return;const exp=new Chess(quiz.ch.fen()).move(quiz.o.mv[quiz.p]);const ok=exp.from===mv.from&&exp.to===mv.to;quiz.answered=true;qBoard.movable(null);
 if(ok){const m=quiz.ch.move(mv);qBoard.set(quiz.ch,m);qBoard.marks({[m.to]:'good'});tick(m.captured)}else{qBoard.arrows([[exp.from,exp.to,'g']]);qBoard.marks({[mv.to]:'bad'})}
 qScore(ok);const note=quiz.o.n[quiz.p+1];qPeon.say(ok?`<b>¡Esa es!</b> ${figs(esc(exp.san))}. ${note?fmt(note):''}`:`La del libro era <b>${figs(esc(exp.san))}</b> (la flecha verde). ${note?fmt(note):''}`,ok?'wow':'oops');$('#qStudy').hidden=false}
enter.quiz=()=>{$('#qStreak').textContent=quiz.streak;$('#qBest').textContent=store.d.quiz.best;$('#qOk').textContent=store.d.quiz.ok;if(!quiz.o)qNew()};

/* ---------- IA del Mini Peón ---------- */
let sample=null,chat=[],aiBusy=false,aiCtl=null;
const SYS='Eres el Mini Peón, un peón con birrete que es profesor de ajedrez en la app "Academia del Mini Peón". Tu alumno es El Luna (trátalo en masculino, de tú), tiene unos 300 de elo y quiere aprender aperturas. Responde siempre en español de Chile, cercano y alegre pero claro, sin groserías. Máximo 130 palabras salvo que pida más detalle. Explica el porqué con ideas simples: centro, desarrollo, enroque, amenazas, piezas colgando, el punto f7/f2. Escribe las jugadas en notación algebraica estándar en inglés (Nf3, Bc4, O-O, exd5), porque la app las dibuja como figuras. Usa SOLO jugadas que estén en la lista de jugadas legales que te doy; si no estás seguro de algo de la posición, dilo. Puedes resaltar una idea clave con **negritas**. No uses emojis.';
function ctxNow(){const pgn=c=>{const h=c.history();return h.length?h.map((s,k)=>(k%2?'':(k/2+1)+'. ')+s).join(' '):'(posición inicial)'};
 const pos=(c,extra)=>`${extra}\nJugadas: ${pgn(c)}\nFEN: ${c.fen()}\nTurno: ${c.turn()==='w'?'blancas':'negras'}\nJugadas legales: ${c.moves().join(' ')}`;
 if(current==='estudio'&&study.o){const o=study.o,c=playLine(o.mv,study.i);return {label:`Estudiando: ${o.name}`,text:pos(c,`Vista: estudio de apertura.\nApertura: ${o.name} (${o.fam}, ECO ${o.eco}). Línea completa del libro: ${o.moves}\nEl alumno está mirando la posición después de ${study.i} medias jugadas.\nIdea de la apertura: ${o.idea}\nCómo contrarrestarla: ${o.counter}`)}}
 if(current==='entrenar'&&train.o){return {label:`Entrenando: ${train.o.name}`,text:pos(train.ch,`Vista: entrenamiento. El alumno juega con ${train.side==='w'?'blancas':'negras'} la apertura ${train.o.name}. Línea del libro: ${train.o.moves}`)}}
 if(current==='jugar'){const o=findOpening(game.ch.history());return {label:'Tu partida contra la máquina',text:pos(game.ch,`Vista: partida de práctica. El alumno juega con ${game.color==='w'?'blancas':'negras'} contra el motor nivel ${LEVELS[game.lvl-1][1]}. ${o?'Apertura detectada: '+o.name+'.':'Fuera de la libreta de aperturas.'}${game.over?' La partida terminó'+(game.ch.isCheckmate()?(game.ch.turn()===game.color?': el alumno recibió jaque mate.':': el alumno dio jaque mate.'):' en tablas.'):''}`)}}
 if(current==='libre'){const o=openingLabel(free.ch.history());return {label:'Modo libre',text:pos(free.ch,`Vista: modo libre. El alumno mueve las piezas de ambos colores para armar situaciones y entrenar.${o?' Apertura detectada: '+o.name+'.':''}`)}}
 if(current==='trampas'&&trap.t){return {label:`Trampa: ${trap.t.name}`,text:pos(trap.ch,`Vista: puzzle de trampa "${trap.t.name}". El alumno juega con ${trap.t.side==='w'?'blancas':'negras'}. Línea completa de la trampa: ${trap.t.moves}. Lección: ${trap.t.lesson}`)}}
 if(current==='quiz'&&quiz.o){return {label:'Quiz de aperturas',text:`Vista: quiz. Apertura de la pregunta: ${quiz.o.name}${quiz.answered?'':' (no reveles el nombre si el alumno aún no responde; da pistas)'}. Línea: ${quiz.answered?quiz.o.moves:'(oculta)'}`}}
 return {label:'Conversación general',text:'Vista: inicio de la app. El alumno puede preguntar cualquier cosa de aperturas o ajedrez. La libreta tiene estas aperturas: '+OPENINGS.map(o=>o.name).join('; ')}}
const QUICK={free:['¿Cuál es la mejor jugada y por qué?','¿Qué plan tiene cada bando?','¿Qué es lo más común aquí?','¿Qué error típico se comete aquí?'],study:['¿Por qué esta jugada es buena?','¿Qué plan sigo después?','¿Cómo me pueden castigar si me equivoco?','Explícamelo más simple'],play:['Analiza mi partida','¿Qué amenaza mi rival?','¿Qué plan sigo ahora?','¿Dónde me equivoqué?'],train:['¿Por qué esta jugada?','¿Qué pasa si el rival juega otra cosa?','Dame un truco para recordarla'],trap:['¿Por qué funciona esta trampa?','¿Cómo evito caer en ella?'],home:['¿Qué apertura me recomiendas?','¿Cómo subo de 300 a 600?','Explícame el enroque','¿Qué es un gambito?']};
function openDrawer(kind){const k={estudio:'study',jugar:'play',entrenar:'train',trampas:'trap',libre:'free'}[current]||kind||'home';$('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');$('#dCtx').textContent='Contexto: '+ctxNow().label;
 $('#dQuick').innerHTML=(QUICK[k]||QUICK.home).map(q=>`<button>${esc(q)}</button>`).join('');if(!chat.length)addMsg('bot','¡Hola, Luna! Pregúntame lo que quieras de esta posición o de cualquier apertura. Yo veo el tablero que tienes abierto.');setTimeout(()=>$('#dIn').focus(),100)}
function addMsg(who,text){const d=document.createElement('div');d.className='msg '+who;d.innerHTML=fmt(text);$('#chat').appendChild(d);$('#chat').scrollTop=1e6;return d}
async function ask(q){if(!sample||aiBusy||!q.trim())return;aiBusy=true;addMsg('me',q);const ctx=ctxNow();chat.push({role:'user',content:`${SYS}\n\n[CONTEXTO ACTUAL DE LA APP]\n${ctx.text}\n\n[PREGUNTA DEL ALUMNO]\n${q}`});
 const d=addMsg('bot','Pensando…');aiCtl=new AbortController();
 try{const r=await sample(chat.slice(-9),{cache:false,signal:aiCtl.signal,onText:({text})=>{d.innerHTML=fmt(text||'Pensando…');$('#chat').scrollTop=1e6}});d.innerHTML=fmt(r.text);chat.push({role:'assistant',content:r.text})}
 catch(e){chat.pop();if(e&&e.code==='not_granted'){d.textContent='No tengo permiso para usar la IA aquí. Puedes seguir usando todo lo demás de la app.';}else if(e&&e.code==='rate_limited')d.textContent='Estoy un poco cansado de tanto pensar. Espera un minuto y vuelve a preguntarme.';else d.textContent='Uy, algo falló al pensar. Prueba de nuevo.'}
 aiBusy=false}
$('#chatform').onsubmit=e=>{e.preventDefault();const v=$('#dIn').value;$('#dIn').value='';ask(v)};
$('#dQuick').onclick=e=>{const b=e.target.closest('button');if(b)ask(b.textContent)};
$('#dClose').onclick=()=>{$('#drawer').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');aiCtl&&aiCtl.abort()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(b)openDrawer(b.dataset.ask)});
(async()=>{for(let i=0;i<20&&!(window.claude&&window.claude.use);i++)await new Promise(r=>setTimeout(r,250));try{if(window.claude&&window.claude.use)sample=await window.claude.use('sample')}catch(e){sample=null}document.body.classList.toggle('has-ai',!!sample)})();

/* ---------- app instalable / offline ---------- */
try{if(matchMedia('(min-width:901px)').matches)$('#pSettings').open=true}catch(e){}
const onPages=/github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
if(onPages&&'serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
let installEvt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('#installBtn').hidden=false});
$('#installBtn').onclick=async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;$('#installBtn').hidden=true};
const standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
if(onPages&&!standalone&&/iphone|ipad|ipod/i.test(navigator.userAgent))$('#iosHint').hidden=false;

setTimeout(()=>SF.init(),1200);

/* ---------- boot ---------- */
initHome();initLib();initStudy();initTrain();initPlay();initFree();initTraps();initQuiz();
route();
}
