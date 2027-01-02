'use strict'
const depart={temps:{},lu:true,part:1,encours:false,quand(f){if(typeof setTimeout==='function')setTimeout(f,0)},montrer(menu,batir){menu();batir()},vite(){},patience:3400,oreille:null,musique:null,ecouter:()=>null,demander(){}},pageLue=()=>depart.lu
const malle31={E:typeof E31==='object'&&E31?E31:null,pris:0,venus:0,rates:0,lents:0,ouverte:0,C:null,suite:null,
 nom(u){const E=malle31.E;if(!E||typeof u!=='string')return '';let n='';const m=/^(?:\.\/)?([\w-]+(?:\.\w+)+)(?:\?v=\w+)?$/.exec(u);if(m)n=m[1];else if(/^https?:/.test(u)){const b=malle31.ici??=new URL('.',document.baseURI).href;if(u.startsWith(b))n=u.slice(b.length).replace(/\?v=\w+$/,'')}return n!=='*'&&Object.prototype.hasOwnProperty.call(E,n)?n:''},
 adresse:n=>n+'?v='+malle31.E[n],
 borne:(p,ms)=>new Promise((ok,non)=>{const t=setTimeout(non,ms,'lent');p.then(x=>{clearTimeout(t);ok(x)},e=>{clearTimeout(t);non(e)})}),
 rendre:(b,type)=>new Response(b,{status:200,headers:type?{'Content-Type':type}:{}}),
 async prendre(n,o){const M=malle31,cle=M.adresse(n),C=M.C&&await M.C;if(!C)return M.fetch(cle,o)
  if(M.lents<3)try{const r=await M.borne(C.match(M.la+cle),3000);if(r){const b=await M.borne(r.arrayBuffer(),4000);M.pris++;return M.rendre(b,r.headers.get('content-type'))}}catch(e){if(e==='lent')M.lents++;else M.rates++}
  const r=await M.fetch(cle,o);if(r.status!==200)return r;const b=await r.arrayBuffer(),type=r.headers.get('content-type');M.venus++
  if(M.lents<3)M.suite=(M.suite||Promise.resolve()).then(()=>M.garder(C,n,b,type)).catch(()=>{M.rates++});return M.rendre(b,type)},
 async garder(C,n,b,type){const M=malle31,S=globalThis.crypto?.subtle;if(!S)return;const h=[...new Uint8Array(await S.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(!h.startsWith(M.E[n]))throw 'empreinte';await C.put(M.la+M.adresse(n),M.rendre(b,type))},
 oublier(u){const M=malle31,n=M.nom(u);if(n&&M.C)M.C.then(C=>C?.delete(M.la+M.adresse(n))).catch(()=>{})},
 async ranger(){const M=malle31,C=M.C&&await M.C;if(!C)return 0;let n=0;try{for(const q of await C.keys()){const k=q.url.slice(M.la.length),m=M.nom(k);if(!m||M.adresse(m)!==k){await C.delete(q);n++}}}catch{}return n}}
if(malle31.E&&typeof fetch==='function'){const M=malle31;M.fetch=fetch.bind(globalThis);M.la=location.origin+'/malle31/'
 if(M.E['*']&&/^https?:/.test(location.protocol))try{if(globalThis.caches)M.C=M.borne(caches.open('heaumes31'),1500).then(C=>{M.ouverte=1;return C},()=>null)}catch{}
 globalThis.fetch=(u,o)=>{const n=M.nom(u);return n&&!(o?.method&&o.method!=='GET')?M.prendre(n,o):M.fetch(u,o)}
 const I=globalThis.HTMLImageElement?.prototype,d=I&&Object.getOwnPropertyDescriptor(I,'src')
 if(d?.set&&d.configurable)Object.defineProperty(I,'src',{...d,get(){return this.attend31||d.get.call(this)},set(v){const n=M.nom(v);this.attend31='';if(!n){d.set.call(this,v);return}
  const a=M.adresse(n),net=()=>d.set.call(this,a);if(!M.C||/^(arrivee|rideau|habit|menu)-/.test(n)){net();return}
  const qui=this.attend31=new URL(a,document.baseURI).href;M.prendre(n,this.fetchPriority==='low'?{priority:'low'}:undefined).then(r=>r.status===200?r.blob():Promise.reject(r.status)).then(b=>{if(this.attend31!==qui)return;this.attend31='';const u=URL.createObjectURL(b),fin=e=>{if(e.type==='error')M.oublier(n);if(!this.isConnected)URL.revokeObjectURL(u)};this.addEventListener('load',fin,{once:true});this.addEventListener('error',fin,{once:true});d.set.call(this,u)}).catch(()=>{if(this.attend31===qui){this.attend31='';net()}})}})}
const colle29=t=>/ [:;!?»]|« /.test(t)?t.replace(/ (?=[:;!?»])/g,'\u00a0').replace(/« /g,'«\u00a0'):t
if(typeof Node==='function'&&Node.prototype){const d=Object.getOwnPropertyDescriptor(Node.prototype,'textContent')
 if(d?.set&&d.configurable)Object.defineProperty(Node.prototype,'textContent',{...d,get(){const v=d.get.call(this);return v&&v.includes('\u00a0')?v.replace(/\u00a0/g,' '):v},set(v){d.set.call(this,typeof v==='string'&&this.nodeName!=='STYLE'&&this.nodeName!=='SCRIPT'?colle29(v):v)}})}
const textes29={de:1,reste:1,par:'',vise:typeof innerWidth==='number'&&Math.min(innerWidth,innerHeight)<560?1.03:1.15,
 mesurer(){const e=document.createElement('span');e.style.cssText='position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;letter-spacing:0;font:normal 400 100px/1 Arial,Helvetica';e.textContent='HHHHHHHHHH';document.body.append(e);const l=e.getBoundingClientRect().width;e.remove();return l/722.17},
 agrandir(K,base=1){let n=0;const voir=R=>{for(const r of R||[]){if(r.cssRules&&!/keyframes/i.test(r.constructor?.name||''))voir(r.cssRules);const s=r.style;if(!s)continue
   const v=s.fontSize,p=s.getPropertyPriority('font-size'),o=r.taille29??=v||s.getPropertyValue('font');if(!o||!/px|v[wh]|clamp|var\(--/.test(o))continue;const k=/--pt/.test(o)?base:K
   if(v){if(!/[\d.](em|rem|%)/.test(o)){s.setProperty('font-size','calc(('+o+')*'+k+')',p);n++}}else if(/px/.test(o)){s.setProperty('font',o.replace(/([\d.]+)px/,(m,x)=>(x*k).toFixed(2)+'px'),s.getPropertyPriority('font'));n++}}}
  for(const f of document.styleSheets)try{voir(f.cssRules)}catch{}return n},
 ramener(){const s=document.documentElement.style,sur=()=>{const m=textes29.reste=textes29.mesurer();return Math.abs(m-1)<.03},d=textes29.de
  for(const [nom,cle,v] of [['zoom','-webkit-text-zoom','reset'],['ajuste','-webkit-text-size-adjust','100%'],['aucun','-webkit-text-size-adjust','none'],['inverse','-webkit-text-size-adjust',(100/d).toFixed(2)+'%']]){s.setProperty(cle,v,'important');if(sur()){textes29.par=nom;textes29.agrandir(Math.min(textes29.vise,d));return}s.removeProperty(cle)}
  textes29.agrandir(Math.min(textes29.vise,d)/d,1/d);textes29.reste=1;textes29.par='feuilles'},
 rendre(){const s=document.documentElement.style;textes29.agrandir(1);s.removeProperty('-webkit-text-zoom');s.removeProperty('-webkit-text-size-adjust');textes29.par='';textes29.reste=textes29.de},
 choisir(k){try{localStorage.setItem('textes29',k)}catch{}if(k==='grands'){if(textes29.par)textes29.rendre()}else if(!textes29.par)textes29.ramener()},
 demarrer(){if(!/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent||''))return;const r=textes29.de=textes29.mesurer();let garde=false;try{garde=localStorage.getItem('textes29')==='grands'}catch{}if(r>1.04&&r<4&&!garde)textes29.ramener()}}
if(document.readyState==='loading'&&typeof document.createElement==='function'){
 let souffles=0;const attendus=[],canal=typeof MessageChannel==='function'?new MessageChannel():null,souffler=f=>{if(!canal||!(++souffles&3)&&!document.hidden){setTimeout(f,0);return}attendus.push(f);canal.port1.onmessage??=()=>{const g=attendus.shift();if(!attendus.length)canal.port1.onmessage=null;g()};canal.port2.postMessage(0)}
 try{textes29.demarrer()}catch{}
 const D=depart,suite=[],pause=ms=>new Promise(ok=>ms?setTimeout(ok,ms):souffler(ok)),rideau=document.querySelector('#rideau'),mots=[[0,'On cherche les heaumes\u2026'],[.22,'On fourbit les lames\u2026'],[.5,'On sable l\u2019arène\u2026'],[.74,'Le public prend place\u2026'],[.93,'Les chevaliers entrent en lice\u2026']];let dit=-1,ferme=false
 const heure=n=>{D.temps[n]??=Math.round(performance.now())}
 {const u=globalThis.navigator?.userAgent||'';D.temps.app=(/iPhone/.test(u)?'iPhone':/iPad/.test(u)||/Mac/.test(u)&&navigator.maxTouchPoints>1?'iPad':/Android/.test(u)?'Android':'ordinateur')+' '+globalThis.innerWidth+'x'+globalThis.innerHeight+(globalThis.window&&window.top===window?' seul':'')}
 {let de=document.hidden?0:-1;const voir=()=>{if(document.hidden)de=performance.now();else if(de>=0){D.temps.cachee=Math.round((D.temps.cachee||0)+performance.now()-de);de=-1}};document.addEventListener('visibilitychange',()=>{if(!D.temps.menu)voir()})}
 D.souffler=souffler;D.lu=false;D.part=0;D.encours=true;D.quand=f=>D.lu?setTimeout(f,0):suite.push(f)
 D.mesure=(lus,joues,bati,N)=>Math.min(1,.5*Math.min(1,lus/N)+.25*Math.min(1,joues/N)+.25*Math.min(1,Math.max(0,bati)))
 D.avancer=x=>{if(!(x>D.part))return;D.part=Math.min(1,x);rideau?.style?.setProperty('--part',D.part.toFixed(3));const i=mots.findLastIndex?mots.findLastIndex(m=>D.part>=m[0]):mots.length-1-[...mots].reverse().findIndex(m=>D.part>=m[0]),p=i!==dit&&!rideau?.classList?.contains?.('porte16')&&rideau?.querySelector?.('p');if(p){dit=i;p.textContent=mots[i][1]}}
 const fini=()=>{if(D.lu)return;D.lu=true;heure('lu');if(D.temps.travail)D.temps.travail=Math.round(D.temps.travail);if(D.temps.pauses)D.temps.pauses=D.temps.pauses.map(Math.round);if(carnet.retard){const L=carnet.retard;carnet.retard=null;partie.relire?.(L)}for(const f of suite.splice(0))try{f()}catch(e){console.error('départ',e)}}
 const lire=()=>{
  const L=[...document.querySelectorAll('script[type="jeu"]')],lots=L.filter(s=>s.dataset?.lot);let N=L.length,lus=0,joues=0;if(!N){fini();return}
  const noter=()=>D.avancer(D.mesure(lus,joues,0,N)),lancer=(s,essai=0)=>new Promise(ok=>{const q=document.createElement('script');q.src=s.src;q.async=false;const fait=()=>{joues++;noter();ok()};q.onload=fait;q.onerror=()=>{if(essai>=3)fait();else setTimeout(()=>lancer(q,essai+1).then(ok),200*(essai+1))};s.replaceWith(q)})
  const moteur=malle31.C?fetch(L[0].src).then(r=>r.ok?r.text():Promise.reject(r.status)).then(x=>{if(!x.includes('THREE'))throw 'moteur';D.lancer('three.min.js',x);L[0].remove();joues++;noter()}).catch(()=>{malle31.oublier(L[0].src);return lancer(L[0])}):lancer(L[0]),livre=carnet.ouvrir().then(x=>{heure('livre');return x}),pret=recus=>Promise.race([livre,recus.then(()=>pause(2500)),pause(9000)]).then(()=>{partie.lancee=true;return moteur})
  if(lots.length){
   N=1+lots.reduce((n,s)=>n+ +s.dataset.lot,0);const total=lots.reduce((n,s)=>n+ +s.dataset.o,0),R=lots.map(s=>D.lot(s.src,+s.dataset.lot,n=>{lus+=n*N/total;noter()})),recus=Promise.all(R);recus.then(()=>{heure('recus');try{D.temps.garde=malle31.C?malle31.pris:performance.getEntriesByType('resource').filter(e=>/lot/.test(e.name)&&e.transferSize===0).length}catch{}if(!coupe)D.demander()},()=>{})
   pret(recus).then(async()=>{let de=performance.now();for(let i=0;i<R.length;i++){const T9=await R[i];R[i]=null;lots[i].remove();for(const [nom,code] of T9){const t0=performance.now();D.lancer(nom,code);D.temps.travail=(D.temps.travail||0)+performance.now()-t0;joues++;if(performance.now()-de>70){noter();const t0=performance.now();await pause(0);de=performance.now();const e=de-t0,z=D.temps.pauses??=[0,0,0];z[0]++;z[1]+=e;z[2]=Math.max(z[2],e)}}}noter()}).then(fini,D.panne)
   return
  }
  const demander=s=>new Promise(ok=>{const l=document.createElement('link');l.rel='preload';l.as='script';l.href=s.src;l.onload=l.onerror=()=>{lus++;noter();ok()};document.head.append(l)})
  lus++;const recus=Promise.all(L.slice(1).map(demander));recus.then(()=>{if(!coupe)D.demander()})
  pret(recus).then(async()=>{for(let i=1;i<N;i+=9){await Promise.all(L.slice(i,i+9).map(s=>lancer(s)));await pause(0)}}).then(fini)
 }
 const MARQUE=/^\/\/@@ ([\w-]+\.js)\n/gm
 D.ouvrirLot=(t,n)=>{const P=t.split(MARQUE),T9=[];for(let i=1;i<P.length;i+=2)T9.push([P[i],P[i+1]]);if(T9.length!==n||!t.endsWith('//@@\n'))throw Error('lot incomplet : '+T9.length+' sur '+n);T9.at(-1)[1]=T9.at(-1)[1].slice(0,-5);return T9}
 D.lot=async(url,n,avance)=>{
  for(let essai=0;;essai++){
   let vu=0;const plus=k=>{vu+=k;avance(k)}
   try{const r=await fetch(url);if(!r.ok)throw Error('réponse '+r.status);let t='';const q=r.body?.getReader?.();if(q){const d=new TextDecoder();for(;;){const {done,value}=await q.read();if(done)break;t+=d.decode(value,{stream:true});plus(value.length)}t+=d.decode()}else{const o=await r.arrayBuffer();t=new TextDecoder().decode(o);plus(o.byteLength)}return D.ouvrirLot(t,n)}
   catch(e){avance(-vu);malle31.oublier(url);if(essai>=3)throw e;await pause(500*(essai+1))}
  }
 }
 D.lancer=(nom,code)=>{const q=document.createElement('script');q.textContent=code+'\n//# sourceURL='+nom;document.head.append(q);q.remove()}
 D.panne=e=>{console.error('départ',e);const p=rideau?.querySelector?.('p');if(p)p.textContent='La connexion a coupé. Touche l\u2019écran pour reprendre.';document.addEventListener('pointerup',()=>location.reload(),{once:true})}
 document.addEventListener('DOMContentLoaded',lire,{once:true})
 D.ecouter=()=>{if(D.oreille)return D.oreille;const C=window.AudioContext||window.webkitAudioContext;if(C)try{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}D.oreille=new C()}catch{}return D.oreille}
 const gestes=['pointerup','touchend','click','keydown'],reveil=()=>{const s=D.ecouter();if(!s||s.state==='running'){for(const n of gestes)document.removeEventListener(n,reveil,{capture:true});compris();return}try{s.resume()?.then?.(compris,()=>{})}catch{}};for(const n of gestes)document.addEventListener(n,reveil,{capture:true,passive:true})
 const petit=(mot,su)=>{let q=rideau?.querySelector?.('.tot16');if(!q){if(!rideau?.append)return;q=document.createElement('small');q.className='tot16';rideau.append(q)}q.textContent=mot;q.classList.toggle('compris16',su)},libre=()=>!ferme&&!coupe&&!D.temps.tot&&!D.temps.porte&&!D.temps.menu
 const compris=()=>{if(D.oreille?.state!=='running'||!libre())return;heure('tot');petit('C\u2019est noté : tu entres dès que l\u2019arène est prête.',true)}
 setTimeout(()=>{if(!libre()||typeof window==='undefined'||globalThis.navigator?.webdriver&&!globalThis.porteEssai16)return;const s=D.ecouter();if(s&&s.state!=='running')petit((globalThis.matchMedia?.('(pointer:coarse)')?.matches?'Touche':'Clique')+' dès maintenant, tu entreras d\u2019un trait.',false)},700)
 let chercher=null,coupe=false;try{coupe=localStorage.getItem('heaumes.muet')==='true'}catch{}
 D.demander=()=>chercher?.();D.musique=typeof fetch==='function'&&location.protocol!=='file:'?new Promise(ok=>{chercher=()=>{chercher=null;fetch('ouverture.mp3?v=20',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(ok,()=>ok(null))}}):null
 D.lever=()=>{if(ferme)return;ferme=true;rideau?.classList?.add('leve');setTimeout(()=>rideau?.remove?.(),700)}
 D.montrer=(menu,batir)=>{
  const de=performance.now(),total=Math.max(1,coulisses.file.length);let ouvert=false;paused=true
  const film9=()=>typeof arrivee==='object'&&arrivee.acte&&arrivee.acte!=='fini',apres=()=>{if(film9())setTimeout(apres,50);else batir()}
  const ouvrir=()=>{if(ouvert)return;ouvert=true;paused=false;D.encours=false;heure('menu');if(malle31.E){D.temps.malle=[malle31.ouverte,malle31.pris,malle31.venus,malle31.rates,malle31.lents];setTimeout(()=>malle31.ranger(),25e3)}menu();D.lever();setTimeout(apres,0)}
  D.vite=()=>{if(typeof arrivee==='object')arrivee.finir?.();ouvrir()}
  const jouer=()=>{if(!ouvert)arrivee.jouer(ouvrir,D.lever)},pleine=()=>{heure('bati');D.avancer(1);rideau?.classList?.add('pleine16')},film=()=>{if(ouvert)return;pleine();if(typeof arrivee==='object'&&arrivee.jouer)setTimeout(()=>{if(!ouvert)D.entrer(jouer)},260);else setTimeout(ouvrir,320)}
  const bati=()=>coulisses.pret||performance.now()-de>D.patience,batis=()=>{coulisses.avance(24);D.avancer(.75+.25*(1-coulisses.file.length/total))}
  const barre=()=>typeof ouverture16==='object'&&!!D.musique&&!!D.ecouter()&&!muted&&ouverture16.porte()&&typeof arrivee==='object'&&!!arrivee.jouer
  const tot=()=>{
   let part=null;D.batit=true;const va=()=>{if(!part||ouvert)return;const f=part;part=null;rideau?.classList?.add('ouverte16');f()}
   D.porte(()=>{const s=ouverture16.ouvrir();part=()=>s.then(jouer);if(D.batit){rideau.classList.remove('porte16','presse16');const p=rideau.querySelector('p');dit=mots.length-1;if(p)p.textContent=mots[dit][1]}else va()})
   const suite=()=>{if(ouvert)return;if(!bati()){batis();souffler(suite);return}D.batit=false;pleine();if(part)setTimeout(va,300)};souffler(suite)}
  D.entrer=suite=>{
   const O=typeof ouverture16==='object'?ouverture16:null;if(!O||!D.musique||!D.ecouter()||muted){suite();return}
   if(O.porte()){D.porte(()=>O.ouvrir().then(suite));return}
   O.ouvrir().then(suite)
  }
  D.porte=passer=>{
   const p=rideau?.querySelector?.('p');if(!rideau?.classList||!p){passer();return}
   let faite=false;heure('porte');rideau.querySelector('.tot16')?.remove?.();rideau.classList.add('porte16');rideau.setAttribute('role','button');rideau.setAttribute('aria-label','Touche pour entrer');rideau.tabIndex=0;p.replaceChildren(...['Touche','pour','entrer'].map(m=>{const e=document.createElement('span');e.textContent=m;return e}));rideau.focus?.({preventScroll:true})
   const appuie=()=>rideau.classList.add('presse16'),passe=e=>{if(faite||e?.type==='keydown'&&(e.repeat||['Tab','Shift','Control','Alt','Meta'].includes(e.key)))return;faite=true;heure('touche');clearInterval(guet);if(typeof repet26==='object')repet26.finir();document.removeEventListener('pointerdown',appuie,true);for(const n of ['pointerup','touchend','click','keydown'])document.removeEventListener(n,passe,true);if(!D.batit)rideau.classList.add('ouverte16');if(!e?.isTrusted||typeof plein19!=='object'||!plein19.seuil(passer))passer()}
   document.addEventListener('pointerdown',appuie,true);for(const n of ['pointerup','touchend','click','keydown'])document.addEventListener(n,passe,true)
   const appuis=()=>{try{return [...navigator.getGamepads?.()||[]].some(g=>g?.buttons?.some(b=>b.pressed))}catch{return false}};let deja=appuis();const guet=setInterval(()=>{if(ferme){clearInterval(guet);return}const q=appuis();if(q&&!deja)passe();deja=q;if(faite)return;if(D.batit)return;if(!coulisses.pret)coulisses.avance(18);if(typeof repet26==='object')repet26.avancer(14)},40)
  }
  let vu=false;D.ecouter();const pas=()=>{if(ouvert)return;if(bati()){film();return}if(!vu&&performance.now()-de>160){vu=true;if(barre()){tot();return}}batis();souffler(pas)};setTimeout(pas,30)
 }
}
