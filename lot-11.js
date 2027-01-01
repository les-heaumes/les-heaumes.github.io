// Les Heaumes : 25 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ cadence.js
'use strict'
const pace={level:0,last:0,crans:[[1,0],[.87,1],[.75,1],[.66,2],[.58,2],[.5,2]],mode:'auto',beat:0,demi:false,leger:0,tete:false,lieu:'duel',lieux:{},script:0,selon:[]}
pace.steps=pace.crans.map(c=>c[0])
const metronome={h:0,vu:0,pas:0}
function rythme(now){
 const M=metronome,e=now-M.vu;M.vu=now;pace.battre(e);if(!(e>2&&e<90)){M.h=now;M.pas=0;return now}
 const n=M.pas?max(1,Math.round(e/M.pas)):1,q=e/n;M.pas=M.pas&&abs(q-M.pas)<M.pas*.25?mix(M.pas,q,.06):q
 M.h+=n*M.pas;M.h+=(now-M.h)*.1;return M.h
}
function refine(level){pace.level=level;finesse=pace.steps[level];pace.alleger();resize();pace.retenir?.()}
function keepPace(now){const d=now-pace.last;pace.last=now;if(d<-1)pace.neuf();else if(d>4&&d<420)pace.noter(d)}
{
 const P=pace,N=320,D=new Float32Array(N)
 P.choix={auto:['Automatique','Soixante images par seconde d\u2019abord : le jeu allège l\u2019image tout seul, juste ce qu\u2019il faut pour ta tablette.',{de:0,bas:5,trente:2}],
  beau:['Plus beau','L\u2019image la plus fine que ta tablette tienne à soixante images par seconde. Elle ne descend jamais loin, même au plus fort du combat.',{de:0,bas:nettete.on?5:4,trente:1,fond:nettete.on?4:3}],
  fluide:['Plus fluide','Le mouvement avant tout : l\u2019image est un peu moins fine, le jeu répond mieux et la batterie dure plus longtemps.',{de:1,bas:5,trente:3}]}
 let i=0,n=0,k=0,repos=0,sage=0,attente=0,avant=null,depuis=0,vain=0,essai=null,echecs=0,ecoute=0,saut=0,creux=0,suspect=0,doute=0,sur=0,calme=0,vient=0,curieux=0,graces=0,lents=0;const inutile={},fois={}
 const regle=()=>(P.choix[P.mode]||P.choix.auto)[2],fond=(R9,T)=>{const b=T>25?R9.fond??R9.bas:R9.bas;return P.lieu==='salle'&&(T>25||!nettete.on)?min(b,max(R9.de,2)):b},vider=()=>{i=n=k=0}
 const oublier=()=>{cartes.length=0;vider();repos=sage=attente=vain=echecs=calme=vient=0;essai=avant=null}
 P.neuf=()=>{oublier();ecoute=sur=saut=suspect=doute=0;P.beat=0;P.demi=P.tete=false}
 const bride=()=>P.beat>25
 P.cible=()=>bride()||P.demi?33.3:16.7
 P.leste=l=>avance27.on?(l===P.level?P.promis?.()??l:l)>3||P.tete?1:0:P.mode==='beau'?l||P.tete?1:0:P.tete?2:P.crans[l][1]
 P.alleger=()=>{const l=P.leste(P.level);if(l!==P.leger||!P.regle){P.leger=l;P.regle=true;for(const f of P.selon)f(l)}}
 const changer=(l,demi=P.demi)=>{const autre=l!==P.level||demi!==P.demi;P.demi=demi;vider();sage=depuis=0;repos=260;if(autre)refine(l);else P.alleger()}
 P.changer=changer;P.regle9=regle;P.fond9=fond;P.ecouter=()=>{if(sur>0||bride()||P.demi)return false;ecoute=2;creux=0;vider();return true}
 const lire=ms=>{const T=P.cible();let s=0,u=0,r=0,g=0,h=0;for(let q=0;q<n&&s<ms;q++){const d=D[(i-1-q+2*N)%N];if(d<0){s-=d;h++;continue}s+=d;u+=d;g++;if(d>T*1.36)r++}return {n:g,rates:r,tetes:h,part:g?r/g:0,moyen:g?u/g:0,plein:s>=ms*.96}}
 const auPas=()=>{let u=1e9,v=0;for(let q=0;q<min(n,10);q++){const d=abs(D[(i-1-q+2*N)%N]);u=min(u,d);v=max(v,d)}return u>28&&v<42}
 P.viser=(m,T,bas)=>{const F=min(5,.3*m),veut=P.steps[P.level]*Math.sqrt(max(.05,(.92*T-F)/max(1,m-F)));let l=min(bas,P.level+1);while(l<bas&&l<P.level+3&&P.steps[l]>veut)l++;return l}
 let horloge=1;const chutes={},heure=()=>horloge
 const cartes=[];P.chrono=false;P.presse=0;P.tenir=(o,u)=>{cartes.push({o,u,l:P.level,k:P.leger});if(cartes.length>9)cartes.shift();P.chrono=true;P.presse=max(0,P.presse-1);if(!paused)P.apprendre(P.lieu,P.level,u)}
 P.carte=()=>{const L=cartes.filter(q=>q.l===P.level&&q.k===P.leger);if(L.length<3)return null;const milieu=c=>L.map(c).sort((x,y)=>x-y)[L.length>>1];return {o:milieu(q=>q.o),u:milieu(q=>q.u)}}
 P.loi=null;const vues={};P.apprendre=(lieu,l,p,k=.25)=>{const M=vues[lieu]??=[],q=M[l];if(q&&heure()-q.h<12e4){q.p=mix(q.p,p,k);q.n++;q.h=heure()}else M[l]={p,n:1,h:heure()}}
 P.lire2=lieu=>{const M=vues[lieu];if(!M)return null;let u=-1,v=-1;for(let l=0;l<P.steps.length;l++)if(M[l]&&M[l].n>3&&heure()-M[l].h<12e4){if(u<0)u=l;v=l}if(u<0||u===v||P.steps[u]**2-P.steps[v]**2<.15)return null;const K=max(0,(M[u].p-M[v].p)/(P.steps[u]**2-P.steps[v]**2));return {F:max(0,M[v].p-K*P.steps[v]**2),K}}
 P.sait=()=>P.lire2(P.lieu)||P.loi
 P.rapport=l=>{const L=P.sait(),s=P.steps[P.level]**2,q=P.steps[l]**2;return L&&L.F+L.K>0?(L.F+L.K*q)/max(.01,L.F+L.K*s):q/s*1.2**max(0,P.leger-P.leste(l))}
 P.outil=()=>({vues,loi:P.loi,tards})
 const tards={},tarder=oui=>{const K=tards[P.lieu]??=[];K[P.level]=mix(K[P.level]??.04,oui?1:0,1/240)}
 P.egal=()=>{const haut=P.haut(P.lieu),M=vues[P.lieu],q=M?.[P.level];if(!q||q.n<4||P.level<=haut)return P.level
  const K=tards[P.lieu]||[],vu=l=>M[l]&&M[l].n>3&&heure()-M[l].h<6e5
  for(let l=haut;l<P.level;l++)if(vu(l)&&M[l].p<15.4&&M[l].p<q.p*1.06+.2&&(K[l]??0)<(K[P.level]??0)+.04)return l
  for(let l=max(haut,P.level-2);l<P.level;l++)if(!vu(l)&&(!P.sait()||q.p*P.rapport(l)<17.5))return l
  return P.level}
 const tenter=()=>{const l=P.egal();if(l>=P.level)return false;const r=tards[P.lieu]?.[P.level]??.04;(tards[P.lieu]??=[])[l]=r;essai={level:P.level,tete:P.tete,egal:r,p:vues[P.lieu][P.level].p};changer(l);return true}
 const peser=()=>{const e=essai;if(e?.egal===undefined)return false;if(depuis<.9)return true;const w=lire(900),c=P.carte(),r=tards[P.lieu]?.[P.level]??0
  if(w.plein&&w.moyen>1.4*P.cible()||depuis>3&&r>e.egal+.06||depuis>2&&c&&c.u>15.4&&c.u>e.p*1.1){const n=(chutes[P.lieu]?.n||0)+1;chutes[P.lieu]={l:P.level,n,h:heure()+9e4*n};essai=null;changer(e.level);return true}
  if(!c)P.presse=max(P.presse,1);if(depuis>7){essai=null;attente=max(attente,20)}return true}
 P.prevoir=(G,T,de,bas,c=P.carte())=>{if(!c)return -1;if(avance27.on&&T<18)G=T-=2;const p=max(1,c.u-c.o),loi=!!P.sait();let l=de;for(;l<bas;l++){const q=loi?max(.5,p+c.u*(P.rapport(l)-1)):p*P.rapport(l);if(q<=G&&c.o+q<=T)break}return l}
 P.frais=()=>{if(avance27.on)return max(regle().de,1);const R9=regle(),bas=min(fond(R9,33.3),R9.trente+1),c=P.carte();return c?P.prevoir(17,20,R9.de,bas,c):min(P.level,bas)}
 let demandee=0;const interroger=()=>{if(!demandee||horloge-demandee>4e3)demandee=horloge;if(horloge-demandee<1600){P.presse=3;return true}demandee=0;return false}
 const juger=()=>{
  if(ecoute||peser())return true
  if(bride()&&P.chrono&&depuis>3&&P.carte()){const l=P.frais();if(l>P.level){essai=avant=null;attente=max(attente,45);changer(l);return true}}
  const R9=regle(),T=P.cible(),bas=fond(R9,T)
  if(avant?.l!==undefined){
   const e=avant,c=T<25?P.carte():null,rendre=()=>{const k9=e.tete?'tete':P.lieu;avant=null;fois[k9]=(fois[k9]||0)+1;inutile[k9]=heure()+min(12e4,2e4*2**(fois[k9]-1));vain=0;if(e.tete)P.tete=false;changer(e.l);calme=8;return true};if(!c&&depuis<3){P.presse=max(P.presse,1);return true}
   if(c&&!e.tete&&!(e.part>.06)&&c.u>e.u-.15*e.p)return rendre()
   if(c&&(c.u-c.o>.6*T||c.u>T)&&(e.tete||P.level<bas))avant=null;else{if(depuis<4.2)return true;const w=lire(4000);if(e.part&&w.part>.02&&w.part>.72*e.part&&!(e.m&&w.moyen<e.m*.96))return rendre();fois[e.tete?'tete':P.lieu]=0;avant=null}}
  const v=lire(420),c=lire(800),l=lire(2300),L=lire(4800)
  const q=v.n>=7&&v.rates>2&&(v.part>.32||v.moyen>1.3*T)?v:c.plein&&c.part>(essai?.05:.14)?c:l.plein&&l.part>.05?l:L.plein&&L.part>.022?L:null,tete=!P.tete&&!R9.tot&&l.tetes>2&&l.tetes>.05*(l.n+l.tetes)
  if(!q&&!tete)return false
  if(!bride()&&!P.demi&&P.passe.vu&&sur<=0&&auPas()){if(n>9){ecoute=2;creux=0;vider()}return true}
  if(essai?.demi){const w=lire(1300);if(!(w.plein&&w.moyen>1.5*T)){if(depuis<3)return true;essai=null;echecs=max(0,echecs-1)}}
  if(essai){const e=essai;essai=null;attente=e.demi?min(40,10*2**echecs++):min(900,60*3**echecs++);P.tete=!!e.tete;changer(e.level,!!e.demi);return true}
  if(tete&&!q){P.tete=true;changer(P.level);return true}
  if(P.level>R9.de&&attente<=0&&depuis>8&&T<25&&!P.occupe?.()&&P.carte()&&tenter())return true
  if(calme>0)return true
  const c9=T<25?P.carte():null
  if(c9)demandee=0;else if(q&&T<25&&P.chrono&&interroger())return true
  if(c9&&q){const p=c9.u-c9.o,fort=p>.6*T||c9.u>T,w=lire(4800),part=w.n>50?w.part:q.part,m9=w.n>50?w.moyen:q.moyen
   const deborde=c9.u>.92*T&&q.part>.05
   if(!P.demi&&P.passe.vu&&heure()<(inutile[P.lieu]||0)&&c9.u>1.25*T&&L.plein&&L.moyen>1.75*T&&L.part>.9){vain=0;attente=max(attente,min(40,10*2**echecs++));changer(R9.trente,true);return true}
   if(p<.46*T&&c9.u<.85*T||P.level<bas&&(heure()<(inutile[P.lieu]||0)||!deborde&&P.rapport(bas)>.85)){vain=0;if(!P.tete&&heure()>=(inutile.tete||0)){const e={l:P.level,p,u:c9.u,part,m:m9,tete:true};P.tete=true;changer(P.level);avant=e}else calme=15;return true}
   if(P.level<bas){const e={l:P.level,p,u:c9.u,part,m:m9};attente=max(attente,20);vain=0
    if(fort){const n=(chutes[P.lieu]?.n||0)+1;chutes[P.lieu]={l:P.level,n,h:heure()+9e4*n}}
    changer(fort?max(P.level+1,P.prevoir(.7*T,.98*T,P.level+1,bas,c9)):P.level+1);avant=e;return true}}
  const m=max(q.moyen,1.06*T);if(avant&&depuis<15&&m>avant.m*.95&&q.part>avant.part*.6)vain++;else{vain=0;P.sien=P.level}avant=null
  if(!P.passe.vu&&vain&&auPas()){P.beat=33.3;vain=0;changer(R9.de);return true}
  if(!P.tete&&!R9.tot&&(vain||tete)){P.tete=true;changer(P.level);avant={m,part:q.part};vain=0;return true}
  if(P.level<bas&&!vain){attente=max(attente,20);changer(P.viser(m,T,bas));avant={m,part:q.part};return true}
  if(T<25&&P.passe.vu&&(R9.tot||m>26)){if(!R9.tot&&!(L.plein&&L.moyen>1.65*T)){calme=L.plein?2:.4;return true}const d=vain?R9.de:R9.trente;vain=0;attente=max(attente,min(40,8*2**echecs++));changer(d,true);return true}
  if(vain){vain=0;calme=40;attente=max(attente,60);changer(max(R9.de,min(P.level,P.sien)));return true}
  calme=12;return true}
 P.haut=lieu=>{const de=regle().de,f=chutes[lieu];return f&&heure()<f.h?max(de,f.l+1):de}
 P.rafraichir=(oser=true)=>{const R9=regle();if(P.demi&&!bride()&&P.passe.vu){essai=null;attente=0;changer(fond(R9,16.7),false);return}if(P.demi||bride()||P.level<=R9.de)return;const haut=P.haut(P.lieu),v=vues[P.lieu]?.[P.level],c=v&&v.n>3&&heure()-v.h<12e4?{o:min(3,v.p/2),u:v.p}:null;let l=c?P.prevoir(9.5,14.5,min(P.level,haut),P.level,c):P.level;if(oser&&l===P.level&&tenter())return;if(oser&&l===P.level&&haut<l&&!P.lire2(P.lieu))l=max(haut,l-2);if(l<P.level){essai={level:P.level,tete:P.tete};changer(l)}}
 const monter=()=>{
  const R9=regle()
  if(essai){const c=P.cible()<25?P.carte():null;if(sage>(c&&c.u-c.o<.6*P.cible()?1.6:5)){essai=null;echecs=max(0,echecs-1);sage=0}return}
  if(P.demi&&!bride()&&P.passe.vu&&attente<=0){const c=P.carte(),b=fond(R9,16.7);if(!c&&P.chrono&&sage<6){P.presse=max(P.presse,1);return}
   if(sage>3){let l=b;if(c&&P.script<12){const p=max(1,c.u-c.o),va=l=>{const q=P.sait()?max(.5,p+c.u*(P.rapport(l)-1)):p*P.rapport(l);return q<=12.4&&c.o+q<=15.2};l=min(P.level+1,b);while(l<b&&!va(l))l++}
    avant=null;essai={level:P.level,demi:true,tete:P.tete};changer(l,false)}return}
  if(P.occupe?.())return
  const c9=P.demi||P.cible()>25?null:P.carte()
  if(c9&&P.level>R9.de){const haut=P.haut(P.lieu),l=P.prevoir(9.5,14.5,min(P.level,haut),P.level,c9)
   if(l<P.level){if(sage>1.6&&(attente<=0||l<P.level-1)){essai={level:P.level,tete:P.tete};changer(l)}return}
   if(attente<=0&&depuis>8&&tenter())return
   if(P.level>haut&&sage>5&&!P.lire2(P.lieu)&&heure()>curieux){curieux=heure()+9e4;essai={level:P.level,tete:P.tete};changer(max(haut,P.level-2));return}
   attente=max(attente,20);return}
  if(attente>0||sage<12||P.demi)return
  if(bride()&&P.chrono){const l=P.frais();if(l<P.level){essai={level:P.level,tete:P.tete};changer(l)}return}
  if(P.level>R9.de){essai={level:P.level,tete:P.tete};changer(P.level-1)}
  else if(P.tete){essai={level:P.level,tete:true};P.tete=false;changer(P.level)}}
 P.noter=d=>{
  P.compter?.(d)
  if(bride()){if(d<(avance27.on?29:25)){if(++suspect>4){P.beat=0;suspect=doute=0;sur=20;vider()}return}suspect=max(0,suspect-.12);if(!avance27.on&&(doute+=d)>2e4&&P.passe.vu){doute=0;ecoute=1;creux=0;return}}else suspect=doute=0
  attente=max(0,attente-d/1000);sur=max(0,sur-d/1000);calme=max(0,calme-d/1000);if(repos<=0&&!P.demi)tarder(P.cause===4&&d>22.7)
  horloge+=d;depuis+=d/1000;const h=vient;vient=0;if(repos>0){repos-=d;return}
  if(P.apple?.(d))return
  if(P.cause!==2&&P.cause!==3&&P.cause!==5)graces=max(0,graces-.08);else if(graces<4&&P.cible()<25){const c=P.carte();if(!c||c.u<.92*P.cible()){graces++;P.graciees=(P.graciees||0)+1;return}}
  const T9=P.cible(),calcul=h>.75*T9&&d>1.36*T9;
  if(calcul&&P.tete&&lents<150){lents++;return}if(!calcul)lents=max(0,lents-.5)
  D[i]=!P.tete&&calcul?-d:d;i=(i+1)%N;n=min(N,n+1);if(++k<4)return;k=0
  if(juger())return
  const v=lire(1200),T=P.cible();if(!v.plein)return
  if(v.part<.025&&v.moyen<1.12*T)sage+=v.moyen*4/1000;else sage=max(0,sage-v.moyen*8/1000)
  monter()}
 P.ici=()=>typeof roam==='object'&&roam?.active?typeof roomNow!=='undefined'&&roomNow?'salle':'ville':'duel'
 P.aller=l=>{P.lieux[P.lieu]=P.level;const de=regle().de,su=P.lieux[l];P.lieu=l;const c=l==='salle'?min(fond(regle(),16.7),max(P.haut(l),su??P.level-3)):max(de,su??P.level);oublier();repos=900;P.last=0;if(P.demi||c!==P.level||P.tete){P.demi=P.tete=false;refine(c)}P.rafraichir(false)}
 let vides=0;const V9=[];P.dessine=()=>{vides=0;V9.length=0}
 P.battre=e=>{if(++vides<5||!(e>5&&e<130))return;V9.push(e);if(V9.length<20)return;const q=V9.sort((x,y)=>x-y)[4];V9.length=0;P.beat=q>28?33.3:16.7}
 P.touchee=false;const toucher=()=>{if(P.touchee)return;P.touchee=globalThis.navigator?.userActivation?.hasBeenActive??true;if(P.touchee&&bride()){P.beat=0;sur=0}}
 let vue=0;P.passe=now=>{
  P.passe.vu=true;P.guet?.();if(paused)return false
  const l=P.ici();if(l!==P.lieu)P.aller(l)
  if(veiled)return false
  toucher()
  if(ecoute){
   if(saut){const e=now-vue;vue=now;if(e<25){saut=ecoute=0;P.last=0;sur=25;P.beat=16.7;P.entendu[0]++;return false}if(++saut<3)return true
    saut=0;P.last=0;if(!--ecoute){P.beat=33.3;P.entendu[1]++;vain=0;avant=null;const R9=regle(),l=P.chrono?P.frais():R9.de;if(l!==P.level&&(P.chrono||P.level>R9.de))changer(l)}return false}
   if(++creux>4){creux=0;saut=1;vue=now;return true}}
  if(P.demi&&now-vue<26)return true
  if(!P.demi&&vue&&now-vue<10&&now>=vue)return true
  vue=now;return false}
 P.passe.vu=false;P.entendu=[0,0];P.minuterie=0
 P.frein=false
 P.fin=ms=>{vient=P.der=ms;P.script=P.script?mix(P.script,ms,.05):ms;P.calcul?.(ms);P.suite?.()}
 P.choisir=mode=>{P.mode=Object.hasOwn(P.choix,mode)?mode:'auto';const R9=regle(),b=P.beat;P.neuf();P.beat=b;P.lieux={};for(const k in inutile)delete inutile[k];for(const k in fois)delete fois[k];for(const k in chutes)delete chutes[k];for(const k in vues)delete vues[k];for(const k in tards)delete tards[k];curieux=0;P.level=mode==='beau'?R9.de:min(max(P.level,R9.de),R9.bas);refine(P.level)}
}
if(!R.software){
 pace.occupe=()=>!roam.active&&!ended&&!stage
 listeners.push(name=>{if(name==='round'&&!roam.active&&coulisses.pret&&pace.lieu==='duel')pace.rafraichir()})
 listeners.push(name=>{if(name!=='draw')return;pace.dessine();const now=relais31.heure||globalThis.performance?.now?.();if(!coulisses.pret||veiled)pace.last=0;else if(now)keepPace(now)})
}
if(!R.software){let q=null;try{q=new URLSearchParams(location.search).get('avance')}catch{}const n=globalThis.navigator,ua=n?.userAgent||'';avance27.on=q==='1'||q!=='0'&&(/iP(ad|hone|od)/.test(ua)||/Macintosh/.test(ua)&&n?.maxTouchPoints>1);try{relais31.on=new URLSearchParams(location.search).get('relais')!=='0'}catch{}}
pace.relais={utile:false,plus:0,suivre:null}
if(!R.software&&typeof ResizeObserver==='function'&&typeof MessageChannel==='function'&&globalThis.navigator?.userActivation?.hasBeenActive===false){
 const L=pace.relais,e=document.createElement('i'),C=new MessageChannel();let appelee=false,vu=0,n=0,large=false,fini=false,suivis=0
 e.setAttribute('aria-hidden','true');e.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;contain:strict'
 const noter=now=>{if(fini)return;appelee=true;vu=now;requestAnimationFrame(noter)}
 const O=new ResizeObserver(()=>{
  if(navigator.userActivation.hasBeenActive){suivis=appelee?suivis+1:max(0,suivis-2);if(suivis>90){fini=true;L.utile=false;O.disconnect();e.remove();C.port1.close();return}}
  C.port2.postMessage(0)
  if(appelee){appelee=false;n=max(0,n-.34);L.utile=n>5;return}
  n=min(20,n+1);L.utile=n>5;L.plus++
  const v=performance.now(),h=+document.timeline?.currentTime||0,now=h>vu+8&&abs(v-h)<40?h:v
  enPlus14=true;try{if(typeof manette==='object')manette.relire?.(now);frame(now)}finally{enPlus14=false}})
 C.port1.onmessage=()=>{large=!large;e.style.width=large?'2px':'1px'}
 document.body.append(e);O.observe(e);requestAnimationFrame(noter)
}
const filtres14={vus:[],plafond:16}
if(!R.software&&R.getContext){
 const F=filtres14,g=R.getContext(),ext=g.getExtension?.('EXT_texture_filter_anisotropic')
 if(ext&&g.texParameterf){
  const K=ext.TEXTURE_MAX_ANISOTROPY_EXT,poser=g.texParameterf,lien={[g.TEXTURE_2D]:g.TEXTURE_BINDING_2D,[g.TEXTURE_2D_ARRAY]:g.TEXTURE_BINDING_2D_ARRAY,[g.TEXTURE_CUBE_MAP]:g.TEXTURE_BINDING_CUBE_MAP}
  g.texParameterf=function(cible,quoi,v){if(quoi!==K)return poser.call(this,cible,quoi,v);const x=lien[cible]&&g.getParameter(lien[cible]);if(x){const q=F.vus.find(o=>o.x===x);if(q)q.v=v;else F.vus.push({x,v,cible})}return poser.call(this,cible,quoi,min(v,F.plafond))}
  F.regler=n=>{if(n===F.plafond)return;F.plafond=n;F.vus=F.vus.filter(o=>g.isTexture(o.x));for(const o of F.vus){R.state.bindTexture(o.cible,o.x);poser.call(g,o.cible,K,min(o.v,n))}R.state.unbindTexture()}
  pace.selon.push(l=>F.regler([16,4,2][l]))}
}
if(typeof ombre14==='object')pace.selon.push(l=>ombre14.regler([2048,1536,1024][l]))
pace.ecran=()=>[min(innerWidth,innerHeight),max(innerWidth,innerHeight),globalThis.devicePixelRatio||1].join('x')
if(!R.software){
 const mode=keep.get('fluidite','auto');if(Object.hasOwn(pace.choix,mode))pace.mode=mode
 if(typeof partie==='object'&&partie.communs)for(const k of ['fluidite','mesure14','ips14','relais31'])partie.communs.add(k)
 const VU=avance27.on?29:14
 const lue=()=>{const su=keep.get('finesse',null);return su&&su.v===VU&&su.m===pace.mode&&su.e===pace.ecran()&&su.l&&typeof su.l==='object'?su:null},de=()=>pace.choix[pace.mode][2].de
 {const su=lue(),R9=pace.choix[pace.mode][2];if(su?.loi&&su.loi.F>=0&&su.loi.K>=0)pace.loi=su.loi;if(su)for(const k of ['duel','ville','salle'])if(pace.steps[su.l[k]]!==undefined)pace.lieux[k]=min(R9.bas,su.l[k])
  pace.sue=!!su&&!su.d&&!su.b&&Date.now()-(+su.t||0)<216e5&&!(pace.lieux.duel>R9.de);const l=pace.lieux.duel??de();if(l>0)refine(l);else pace.alleger()}
 pace.retenir=()=>{if(coulisses.pret&&!(avance27.on&&pace.beat>25))keep.set('finesse',{v:VU,t:Date.now(),m:pace.mode,e:pace.ecran(),l:{...pace.lieux,[pace.lieu]:pace.promis?.()??pace.level},loi:pace.loi,d:pace.demi?1:0,b:pace.beat>25||pace.frein?1:0})}
 pace.essayer=fini=>{
  const R9=pace.choix[pace.mode][2],depart=R9.de;if(avance27.on){const l=pace.lieux.duel??max(depart,3);if(l!==pace.level)refine(l);pace.sue=true;pace.retenir()
   const E=[];let der=0;const pas=h=>{if(der)E.push(h-der);der=h;if(!paused||document.hidden){fini(true);return}if(E.length<15){requestAnimationFrame(pas);return}E.sort((x,y)=>x-y);if(E[7]>29&&E[7]<38&&E[12]<45){pace.beat=33.3;pace.entendu[1]++}fini(true)};requestAnimationFrame(pas);return}
  let n=0,s=0,der=0,avant=0,tours=0,fine=null;if(pace.level!==depart)refine(depart)
  const lent=pace.beat>25||pace.relais.utile,double=lent&&globalThis.navigator?.userActivation?.hasBeenActive===false,T=lent?33.3:16.7
  const clore=l=>{if(l!==pace.level)refine(l);pace.sue=true;pace.retenir();fini(true)}
  const image=now=>{
   if(document.hidden||!paused||stage||roam?.active||!$('#menu')?.open){fini(false);return}
   const d=now-der;der=now;if(n>4)s+=min(d,120);if(++n<16){pace.last=0;pace.guet?.();draw();finir14();if(double){draw();finir14()}if(n>3)pace.borner?.();requestAnimationFrame(image);return}
   const c9=double?null:pace.carte();if(c9){
    if(!fine&&R9.bas>depart+1){fine=c9;refine(R9.bas);n=s=0;requestAnimationFrame(image);return}
    if(fine){const p1=fine.u,p2=c9.u,q1=pace.steps[depart]**2,q2=pace.steps[pace.level]**2,K=max(0,(p1-p2)/(q1-q2));pace.loi={F:+max(0,p2-K*q2).toFixed(2),K:+K.toFixed(2)};refine(depart)}
    clore(pace.prevoir(7.5,12.5,depart,R9.bas,fine||c9));return}
   const m=s/11;if(avant&&m>avant*.95&&m>1.2*T){clore(depart);return}
   if(m>1.12*T&&pace.level<R9.bas&&tours++<4){avant=m;refine(pace.viser(m,T,R9.bas));n=s=0;requestAnimationFrame(image);return}
   clore(pace.level)}
  requestAnimationFrame(image)}
}
if(!R.software){
 const P=pace,{round}=Math,cours={},la=()=>stage?'entree':P.lieu,dom=typeof document.createElement==='function'&&!!document.body
 let vif=null,vn=0,vt=0
 const memoire9=()=>[typeof accrocs26==='object'?accrocs26.nb||0:0,typeof tas14==='object'&&tas14.pret?1:0,typeof soute29==='object'?round(soute29.pris/1e6):0]
 P.compter=d=>{
  relais31.compter(d)
  const m=cours[la()]??={n:0,t:0,r:0,g:0,p:0,s:0,k:0,w:0,x:0,u:0,v:0,y:0,a:0,b:0,e:0,B:P.ramasses||0,N:memoire9(),Z:[patience28.retenus,R.info?.programs?.length||0],H:[0,0,0,0,0,0]},e=typeof page14==='object'&&!!page14.ecrite,h=P.der||0;if(e){page14.ecrite=false;m.e++}P.cause=d>22.7&&P.accuser?.(d,h)||0;P.der=0;m.n++;m.t+=d;if(d>22.7){m.r++;if(h>9)m.a++;else if(e)m.b++;(m.q??=[0,0,0,0,0,0,0])[P.cause]++}m.H[d<14?0:d<18.4?1:d<22.7?2:d<30?3:d<36?4:5]++;if(d>45){m.g++;(m.G??=[0,0,0,0,0,0,0])[P.cause]++}m.p=max(m.p,d);if(m.t>9e4)P.relever()
  if(vif){vn++;vt+=d;if(vt>500){const v=round(1000*vn/vt),sur=P.beat>25?30:60;vif.textContent=v+' / '+sur;vif.className=v>sur*.93?'':v>sur*.73?'moyen':'bas';vn=vt=0}}}
 P.calcul=ms=>{const m=cours[la()];if(m){m.s+=ms;m.k++}}
 const systeme14=()=>{try{const S=[[26,'Error',Error.isError],[18.4,'It',globalThis.Iterator?.prototype?.map],[18.2,'Try',Promise.try],[17.4,'Res',Promise.withResolvers],[17,'Can',globalThis.URL?.canParse],[16.4,'Arr',Array.fromAsync]];return S.find(s=>s[2])?.[0]||16}catch{return 0}}
 P.releves=()=>{const L=keep.get('mesure14',null);return Array.isArray(L?.k)?L.k:[]}
 P.relever=()=>{
  const K=P.releves().slice();let neuf=false
  for(const l in cours){const m=cours[l];if(m.t<4000)continue;delete cours[l];neuf=true
   K.push({j:Date.now(),l,s:round(m.t/1000),i:+(1000*m.n/m.t).toFixed(1),r:+(100*m.r/m.n).toFixed(1),g:m.g,p:round(m.p),c:+(m.s/max(1,m.k)).toFixed(1),n:P.level,a:P.tete?1:0,d:P.demi?1:0,b:+P.beat.toFixed(1),t:P.touchee?1:0,x:P.relais.utile?1:0,w:m.x?+(m.w/m.x).toFixed(1):0,u:m.v?+(m.u/m.v).toFixed(1):0,y:m.v?+(m.y/m.v).toFixed(1):0,z:P.frein?1:0,A:avance27.on?[avance27.actif?1:0,+avance27.d.toFixed(1),avance27.oublis]:0,H:m.H,o:[...P.entendu,P.minuterie],j9:typeof aisance==='object'?[aisance.file?.length||0,aisance.travaux?.length||0]:0,h:Object.entries(P.outil().vues[l]||{}).map(([c,q])=>[+c,+q.p.toFixed(1),round(100*(P.outil().tards[l]?.[c]??-.01))]),f:[round(100*m.a/max(1,m.r)),round(100*m.b/max(1,m.r)),round(100*m.e/m.n)],q:m.q||0,Q:m.G||0,B:(P.ramasses||0)-(m.B||0),perdu:typeof relance13==='object'&&relance13.fois?[relance13.fois,soute29.repeintes]:0,N:m.N?memoire9().map((v,i)=>i?v:v-m.N[0]).concat(m.N[1],typeof sommeil29==='object'?[sommeil29.dort?1:0,sommeil29.fois]:[]):0,Z:m.Z?[patience28.retenus-m.Z[0],(R.info?.programs?.length||0)-m.Z[1]]:0})}
  if(neuf)keep.set('mesure14',{v:1,loi:P.loi,e:P.ecran(),q:systeme14(),m:P.mode,o:typeof ombre14==='object'&&ombre14.on?1:0,T:typeof tenue28==='object'?tenue28.releve():0,W:relais31.n?[relais31.pair?1:0,relais31.rattrapes,relais31.X]:0,er:journal15.map(q=>[q.s,q.n]),F:typeof accrocs26==='object'?accrocs26.grands||0:0,S:typeof accrocs26==='object'?accrocs26.bilan||0:0,k:K.slice(-24)})}
 listeners.push(name=>{if(name==='end'||name==='town'||name==='room')P.relever()})
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)P.relever()})
 if(typeof MessageChannel==='function'&&typeof performance==='object'){
  const g=R.getContext?.(),C=new MessageChannel();let rang=0,parti=0,borne=null,pose=0,ordres=0,tours=0,calcul9=0
  P.ordre27=(c,e)=>{const A=avance27;if(!A.on)return;const x=c+e+(A.actif?max(0,c-A.d):0);A.moy=A.moy===undefined?x:mix(A.moy,x,.12);const [bas,haut]=P.cible()>25?[25,30]:[9.5,12];if(A.actif?A.moy<bas:A.moy>haut){A.actif=!A.actif;A.moy=A.actif?haut+2:bas-2}}
  P.borner=()=>{if(borne||!g?.fenceSync||g.isContextLost())return;calcul9=P.der||0;borne=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();pose=performance.now();ordres=tours=0;C.port2.postMessage(0)}
  P.guet=()=>{if(!borne)return;if(g.isContextLost()){borne=null;return}const fini=g.getSyncParameter(borne,g.SYNC_STATUS)===g.SIGNALED,e=performance.now()-pose;ordres||=max(.1,e);if(!fini)return
   g.deleteSync(borne);borne=null;if(e>400)return;P.tenir(ordres,e+(avance27.on?max(0,calcul9-1):0));P.ordre27(calcul9,e);const m=cours[la()];if(m){m.u+=e;m.y+=ordres;m.v++}}
  P.suite=()=>{if(++rang%3===0&&!parti){parti=performance.now();C.port2.postMessage(0)}if(rang%24===7||P.presse>0&&rang%5===2)P.borner()}
  C.port1.onmessage=()=>{if(parti){const e=performance.now()-parti,m=cours[la()];parti=0;if(m&&e<400){m.w+=e;m.x++}}P.guet();if(borne&&tours++<400&&performance.now()-pose<24)C.port2.postMessage(0)}
  const Q={fin:0,libre:0,vu:0,carte:0,mure:0,borne:null,arme:false},D9=new MessageChannel(),AT=20,armer=ms=>{if(!Q.arme){Q.arme=true;setTimeout(garde,ms)}}
  D9.port1.onmessage=()=>{if(!Q.libre)Q.libre=max(.1,performance.now()-Q.fin)}
  function garde(){
   Q.arme=false;const e=performance.now()-Q.fin;if(!Q.fin||e>400||paused)return
   if(e<AT-2){armer(AT-e);return}
   const premier=!Q.vu;if(premier)Q.vu=e
   if(Q.borne&&Q.carte<=0){if(g.isContextLost()){Q.borne=null;return}const fini=g.getSyncParameter(Q.borne,g.SYNC_STATUS)===g.SIGNALED;Q.carte=fini?premier?.1:e:-1;if(!fini)armer(4)}}
  const suite=P.suite;P.suite=()=>{suite();if(Q.borne)g.deleteSync(Q.borne);Q.borne=g?.fenceSync&&!g.isContextLost()?g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0):null;Q.libre=Q.vu=Q.carte=0;Q.fin=performance.now();D9.port2.postMessage(0);armer(AT)}
  P.pouls=Q;P.accuser=(d,h)=>{
   if(!Q.fin||d>400)return 6;if(h>14||h>.5*d)return 1
   if(!Q.libre||Q.libre>max(9,.42*d))return 2
   if(d>h+AT+16&&(!Q.vu||Q.vu>AT+14))return 3
   if(Q.carte<0||Q.carte>.5*d)return 4
   if(d<40){const c=P.carte();if(c&&c.u>.8*P.cible())return 4}
   return Q.vu?5:0}
  P.ramasses=0;P.ramasse=-1e9;if(typeof FinalizationRegistry==='function'){const L=new FinalizationRegistry(()=>{P.ramasses++;P.ramasse=performance.now();P.balayee?.();temoin()}),temoin=()=>L.register({n:P.ramasses},0);P.registre=L;temoin()}
 }
 P.sonder=()=>{const T=[];let der=0,n=0;const pas=()=>{const h=performance.now();if(n>11)T.push(h-der);der=h;if(++n<23)setTimeout(pas,0);else{T.sort((x,y)=>x-y);P.minuterie=round(T[T.length>>1]);P.frein=P.minuterie>20}};setTimeout(pas,0)}
 P.conseil=()=>globalThis.navigator?.userActivation?.hasBeenActive===false?P.beat>25?'toucher':'':P.beat>25?P.frein?'eco':'batterie':P.frein?'chaud':''
 const tel19=min(globalThis.screen?.width||1e3,globalThis.screen?.height||1e3)<500,ordi19=!(globalThis.navigator?.maxTouchPoints>0)
 const conseils=tel19?{eco:'Ton téléphone économise sa batterie : il limite les jeux à trente images par seconde. Pour en avoir soixante : Réglages, Batterie, puis coupe « Mode économie d\u2019énergie ».',chaud:'Ton téléphone a chaud et ralentit de lui-même. Quelques minutes de repos, et le jeu retrouve ses soixante images.',
  toucher:'Touche l\u2019écran une fois avec le doigt : ton téléphone ne donne que trente images par seconde à un jeu qu\u2019il n\u2019a pas encore senti.',batterie:'En ce moment, ton téléphone limite l\u2019écran à trente images par seconde : c\u2019est son mode économie d\u2019énergie, ou il a trop chaud. Réglages, puis Batterie.'}
  :ordi19?{eco:'Ton ordinateur économise sa batterie et limite les jeux à trente images par seconde. Branche-le pour en avoir soixante.',chaud:'Ton ordinateur ralentit de lui-même : il a chaud, ou il est sur batterie. Branche-le, et le jeu retrouve ses soixante images.',
  toucher:'Clique une fois dans le jeu : le navigateur ne donne que trente images par seconde à une page que personne n\u2019a touchée.',batterie:'En ce moment, ton ordinateur limite l\u2019écran à trente images par seconde. Branche-le pour en avoir soixante.'}
  :{eco:'Ta tablette économise sa batterie : elle limite les jeux à trente images par seconde. Pour en avoir soixante : Réglages de la tablette, Batterie, puis coupe « Mode économie d\u2019énergie ».',chaud:'Ta tablette a chaud et ralentit d\u2019elle-même. Quelques minutes de repos, et le jeu retrouve ses soixante images.',
  toucher:'Touche l\u2019écran une fois avec le doigt : ta tablette ne donne que trente images par seconde à un jeu qu\u2019elle n\u2019a pas encore senti.',batterie:'En ce moment, ta tablette limite l\u2019écran à trente images par seconde : c\u2019est son mode économie d\u2019énergie, ou elle a trop chaud. Réglages de la tablette, puis Batterie.'}
 const courts={eco:ordi19?'Trente images par seconde : branche ton ordinateur.':'Trente images par seconde : coupe l\u2019économie d\u2019énergie '+(tel19?'du téléphone.':'de la tablette.'),chaud:tel19?'Ton téléphone a chaud : il ralentit un peu.':ordi19?'Ton ordinateur a chaud : il ralentit un peu.':'Ta tablette a chaud : elle ralentit un peu.',toucher:'Touche l\u2019écran une fois : le jeu devient fluide.',batterie:ordi19?'Trente images par seconde : branche ton ordinateur.':'Trente images par seconde : économie d\u2019énergie, ou appareil trop chaud.'}
 if(dom){
  P.montrer=on=>{if(!on){vif?.remove();vif=null;return}if(vif)return;vif=make('div','','');vif.id='ips14';vif.setAttribute?.('aria-hidden','true');document.body.append(vif);vn=vt=0}
  P.montrer(keep.get('ips14',false)===true)
  let mot=null,dit='',quand=0,fin=0,tour=0
  const poser=mots9=>{const texte=mots9.replace(/ ([!?;:»])/g,'\u00a0$1'),ou=$('#menu')?.open?$('#menu'):document.body;if(!mot){mot=make('div','toucher14','');mot.setAttribute?.('role','status')}if(mot.textContent!==texte)mot.textContent=texte;if(mot.parentNode!==ou)ou.append(mot)}
  const veiller=()=>{
   const vierge=globalThis.navigator?.userActivation?.hasBeenActive===false
   if(vierge&&typeof manette==='object'&&manette.actif)poser(P.beat>25?'Touche l\u2019écran une fois avec le doigt : le jeu passe à soixante images par seconde':'Touche l\u2019écran une fois avec le doigt : le son se réveille')
   else if(!vierge&&P.conseil()&&(dit!==P.conseil()||performance.now()-quand>18e5)&&$('#menu')?.open&&coulisses.pret){dit=P.conseil();quand=performance.now();fin=6;poser(courts[dit]||conseils[dit])}
   else if(fin>0)fin--
   else if(mot){mot.remove();mot=null}
   const chantier=!coulisses.pret||typeof aisance==='object'&&(aisance.file?.length||aisance.travaux?.length)
   if(!vierge&&paused&&!document.hidden&&++tour%5===2){if(chantier)P.frein=false;else P.sonder()}
   later(veiller,1000)}
  later(veiller,2500)}
 P.regler=k=>{keep.set('fluidite',k);P.choisir(k);P.sue=false;if(typeof aisance==='object')aisance.jauge=''}
 P.dernier=()=>{const K=P.releves(),D=[['duel','en duel'],['ville','en ville'],['salle','dans les maisons']].map(([l,mot])=>{const q=K.findLast?.(o=>o.l===l);return q?round(q.i)+' '+mot:''}).filter(Boolean);return D.length?'Dernier relevé : '+D.join(', ')+' (images par seconde).':''}
 if(typeof accueil==='object'&&accueil.rayons)accueil.rayons.push(o=>{
  const {rayon,bouton,coche,bruit,peindre}=o,c=conseils[P.conseil()],d=P.dernier(),montre=keep.get('ips14',false)===true
  return o.el2('div','cadence13',rayon('Fluidité','qui',...Object.entries(P.choix).map(([k,[nom]])=>coche(bouton('carte',()=>{P.regler(k);bruit('choix');peindre()},make('strong','',nom)),P.mode===k))),make('p','note12',P.choix[P.mode][1].replace(/ta tablette/g,tel19?'ton téléphone':ordi19?'ton ordinateur':'ta tablette')),c?make('p','note12 conseil14',c):null,d?make('p','note12',d):null,
   o.inter?o.el2('section','confort',o.el2('div','choix',o.inter('Compteur d\u2019images','Le nombre d\u2019images par seconde, dans un coin',montre,()=>{keep.set('ips14',!montre);P.montrer?.(!montre)}),typeof accrocs26==='object'&&o.geste?accrocs26.geste(o):null)):null)
 })
}
//@@ finesse.js
const tenue28={on:true,journal:[],vus:{},base:{},releve:()=>null,etat:()=>null}
{
 const P=pace,S=tenue28,N=240,F9=new Uint8Array(N),D9=new Float32Array(N);let i=0,n=0,chaud=0,but=null,phase=null,t9=0,l0=0,m0=0,m1=0,entre=0,gueri=-1e9,saine=false,sonde=null,cede=0,pese=0,b9=0,rates=[],essai=false,libre=0,muet=0,h=0,garde=null,mode0=P.mode,lance=-1e9,vu=0,T9=16.7,l60=null,k30=0;const E9=new Uint8Array(60)
 const bloc={},vain={},actif=()=>S.on&&avance27.on&&P.passe.vu&&!P.demi,lent9=()=>T9>25,cle=()=>P.lieu+(lent9()?'30':''),K=x=>lent9()?Math.ceil(x*.55):x
 const bornes=()=>{const R9=P.regle9(),de=max(R9.de,P.lieu==='duel'||P.mode==='beau'?0:P.mode==='fluide'?2:1);return {de,bas:P.fond9(R9,T9),trente:max(de,R9.trente)}}
 const vider=(ms=350)=>{i=n=0;chaud=ms}
 const part=k=>{if(n<k)return -1;let r=0;for(let q=0;q<k;q++)r+=F9[(i-1-q+2*N)%N];return r/k}
 const moyenne=(k=N)=>{if(n<k)return 0;let s=0;for(let q=0;q<k;q++)s+=D9[(i-1-q+2*N)%N];return s/k}
 const juge=d=>d<=(lent9()?45:22.7)?0:P.cause===4?1:P.cause===1||d>=(lent9()?80:38)?-1:1
 const fort=()=>P.lieu==='duel'?bornes().de:max(bornes().de,3)
 const haut=()=>{let l=bornes().de;for(const [k,q] of Object.entries(bloc[cle()]||{}))if(q.h>h)l=max(l,+k+1);return l}
 const refuser=(l,ms)=>{const q=(bloc[cle()]??={})[l]??={n:0,h:0};q.h=h+min(9e5,ms*2**q.n++)}
 const dire=(quoi,l,p)=>{S.journal.push([Math.round(h/1000),P.lieu[0]+(lent9()?'½':''),quoi,P.level,l,Math.round(p*100),Math.round(P.carte()?.u||0)]);if(S.journal.length>40)S.journal.shift()}
 const aller=(l,ms)=>{vider(ms);entre=h;nettete.tenue=P.steps[min(l,garde??but??l)];P.changer(l)}
 const compter9=(l,ms,net=false)=>{rates.push([l,h]);rates=rates.filter(q=>h-q[1]<(lent9()?9e4:3e4));if(net||rates.filter(q=>q[0]===l).length>1){refuser(l,ms);but=min(bornes().bas,max(but,l+1));rates=[]}}
 const base9=l=>(S.base[cle()]??=[])[l]??={n:0,r:0},taux=l=>{const q=base9(l);return q.n>=K(1500)?q.r/q.n:-1}
 const peser9=l=>{const x=taux(l);if(l>=bornes().bas||x<.06||h<pese)return;pese=h+2e4;const c=taux(l+1);if(c<0){sonde={l,h};but=l+1;libre=h+6e4;dire('sonde',l+1,x)}else if(c<.6*x-.005){refuser(l,12e4);but=l+1;dire('mieux vaut',l+1,x)}}
 const vitrine=()=>typeof vitrine31==='object'&&vitrine31.la
 const scene=()=>!!stage||ended||typeof fatal==='object'&&!!fatal.S||vitrine()
 const calme=()=>P.lieu!=='duel'||!a.k&&!b.k&&hypot(a.x-b.x,a.z-b.z)>1.5
 const zero=()=>{but=garde=phase=null;rates=[];essai=saine=false;sonde=null;pese=h+1e4;entre=h;libre=h+3e3}
 P.promis=()=>garde??(but===null?P.level:essai?min(bornes().bas,but+1):but)
 const dormir=()=>{const l=P.promis(),v=min(bornes().bas,max(l+2,4));if(!actif())return;essai=false;phase=null;if(v<=l||lent9())return;but=l;if(v!==P.level)aller(v,150)}
 P.apple=d=>{
  if(!actif()){const l=P.promis();zero();nettete.tenue=0;vider();if(P.level<l)P.changer(l);return false}
  {const n9=performance.now(),e=n9-vu;vu=n9;if(e>2500&&vu!==e){dormir();return true}}
  if(P.mode!==mode0){mode0=P.mode;zero();for(const o of [bloc,vain,S.base])for(const k in o)delete o[k];vider()}
  if((P.beat>25)!==lent9()){const q=P.promis();zero()
   if(P.beat>25){l60={...P.lieux,[P.lieu]:q};P.lieux={};T9=33.3;aller(max(bornes().de,min(q,1)))}else{P.lieux=l60||P.lieux;T9=16.7;l60=null;const l=P.lieux[P.lieu]??3;if(l!==P.level)P.changer(l);dormir()}
   dire('écran',Math.round(1e3/T9),0);return true}
  h+=d;if(chaud>0){chaud-=d;return true}
  const j=juge(d),l=P.level,V=(S.vus[cle()]??=[])[l]??=[0,0,0];V[0]++;if(j>0)V[1]++;else if(j<0)V[2]++
  if(!lent9()&&!phase){E9[k30++%60]=d>29.5&&d<38?1:d<29?2:0;if(k30>=60&&!(k30%20)){let x=0,y=0;for(const q of E9)q===1?x++:q===2&&y++;if(x>=40&&y<7&&P.ecouter()){k30=0;vider();return true}}}
  if(phase)t9+=d
  if(j<0&&!phase)return true
  F9[i]=max(0,j);D9[i]=d;i=(i+1)%N;n=min(N,n+1)
  const {de,bas,trente}=bornes(),en=scene();but??=l
  if(en){if(garde===null){garde=P.promis();phase=null;essai=false;sonde=null;cede=0}but=min(bas,(typeof fatal==='object'&&fatal.S?min(garde,lent9()?1:2):vitrine()?min(garde,1):garde)+cede)}
  else if(garde!==null){but=garde;garde=null;phase=null;entre=h}
  const prise=part(K(en?8:12))>=.8?1:part(K(36))>.55?.6:part(K(110))>.34?.35:0
  if(phase){
   if(phase==='élan'){if(t9>800){phase='chute';aller(min(bas,max(but,3)),150)}return true}
   const p=part(K(18)),p9=part(K(14)),fini=quoi=>{dire(quoi,but,max(p,p9));phase=null;entre=h;saine=quoi==='mieux';if(saine){gueri=h;delete vain[cle()]}return true}
   if(p>=0&&p<=.2)return fini('mieux')
   const q=part(K(36));if(!(p9>.7)&&q<0)return true
   if(q>=0&&q<=.34)return fini('assez')
   const m=moyenne(min(n,K(36)))
   if(phase==='creux'&&en&&l<bas){phase='fond';cede++;aller(bas,120);return true}
   if(phase!=='chute'&&h-lance>(en?4e3:1.8e3)){lance=h;phase='élan';m1=m;t9=0;aller(fort(),120);return true}
   if(en){phase=null;cede=min(bas,cede+2);entre=h;dire('scène',l,max(q,p9));return true}
   if(phase==='chute'&&p9>.7)compter9(l,4e4)
   const w=vain[cle()]??={n:0,h:0};w.h=h+min(h-gueri<9e4?5e3:3e4,1e3*2**w.n++);phase=null;saine=false;const v=m1&&m1<.93*m0?bas:max(l0,but);dire('rien',v,max(q,p9));but=v;aller(v);return true}
  const ouvert=h>=(vain[cle()]?.h??0)
  if(prise&&ouvert){
   if(en){if(h-entre<2e3&&l<=but)cede++}else if(lent9()||h-entre<4e3&&(saine||essai))compter9(l,lent9()?18e4:essai?6e4:4e4,essai&&prise>.5);

   essai=false;l0=but;m0=moyenne(min(n,K(36)));m1=0;t9=0;dire('moins',but,part(K(12)))
   if(l>bas-2&&h-lance>1.8e3){lance=h;phase='élan';aller(fort(),120)}else{phase='creux';aller(min(bas,l+2),120)}if(l<=l0&&!en)base9(l).r+=25;return true}
  if(l>but){const p=part(K(20));if(p>=0&&p<=.12){const v=l-1;if(v<haut())but=l;else aller(v,120)}return true}
  if(l<but){aller(but);return true}
  if(en)return true
  {const b=base9(l);b.n++;b.r+=j>0?1:0;if(b.n>12e3){b.n/=2;b.r/=2}}
  if(sonde&&h-sonde.h>4e4&&l===sonde.l+1&&taux(l)>=0){const v=sonde.l,x=taux(l),y=taux(v);sonde=null;if(!(x<.6*y-.005)&&v>=haut()){but=v;pese=h+24e4;dire('égal',v,x);aller(v,150);return true}refuser(v,12e4);dire('mieux vaut',l,y)}
  if(!sonde&&!essai&&!(b9++%300)){peser9(l);if(but!==l)return true}
  if(!lent9()&&(l>=bas||!ouvert)&&moyenne()>27.5){dire('trente',trente,part(K(N)));P.changer(l>=bas?trente:l,true);return true}
  if(essai&&h-entre>6e3){essai=false;libre=h+9e3;dire('oui',l,max(0,part(K(110))));P.retenir?.()}
  if(!essai&&!sonde&&h>libre&&l>de&&h-entre>5e3&&!(taux(l)>.15)&&n>=K(200)&&part(K(200))<=.12&&calme()){if(l-1<haut()){libre=h+4e3;return true}essai=true;but=l-1;rates=[];dire('essai',but,part(K(200)));aller(but,150)}
  return true}
 {const r0=P.rafraichir;P.rafraichir=oser=>{if(!actif())r0(oser);else if(oser!==false)dormir()}}
 {const a0=P.aller;P.aller=l=>{const q=P.lieu,v=P.promis(),su=P.lieux[l];zero();a0(l);P.lieux[q]=v;vider();if(!actif())return;const {de,bas}=bornes(),b9=min(bas,su??max(de,lent9()?1:3)),c=lent9()?b9:min(bas,max(b9+2,4));but=b9;if(c!==P.level)refine(c)}}
 S.releve=()=>{const o={};for(const [k,L] of Object.entries(S.vus))o[k]=L.map((q,l)=>q?[l,...q]:0).filter(Boolean);return avance27.on?{v:o,j:S.journal.slice(-24)}:0}
 S.neuf=()=>{h=0;zero();lance=gueri=-1e9;T9=16.7;l60=null;k30=0;S.vus={};S.journal.length=0;for(const o of [bloc,vain,S.base])for(const k in o)delete o[k];vider()}
 S.actif=actif;S.etat=()=>({but,phase,essai,rates:rates.length,haut:haut(),n})
}
//@@ brasier.js
'use strict'
const brasier={porteurs:new Set(),portee:34,devant:-.36,derriere:.52}
{
 const B=brasier,fiches=new WeakMap(),up9=[0,1,0]
 B.profil=(g,assise=.51,visage=false)=>{
  const P=g.attributes.position,n=56,z0=-.56,pas=.02,C=new Float32Array(n).fill(-9),F=new Float32Array(n).fill(-9)
  for(let i=0;i<P.count;i++){const x=abs(P.getX(i)),z=P.getZ(i);if(x>.075||abs(z)>.56)continue;const y=P.getY(i)-assise,j=(z-z0)/pas;if(y<-.45||hypot(x,z)<.145)continue;for(let k=max(0,Math.ceil(j-1.9));k<=min(n-1,j+1.9);k++){if(x<.05)C[k]=max(C[k],y);if(x>.028)F[k]=max(F[k],y)}}
  const lisse=(L,rab)=>{let a=-1;for(let i=0;i<n;i++)if(L[i]>-1){if(a>=0)for(let k=a+1;k<i;k++)L[k]=mix(L[a],L[i],(k-a)/(i-a));else for(let k=0;k<i;k++)L[k]=L[i];a=i}for(let k=a+1;k<n;k++)L[k]=a<0?0:L[a];for(let t=0;t<4;t++){const q=L.slice();for(let i=0;i<n;i++){const m=(q[max(0,i-1)]+q[i]*2+q[min(n-1,i+1)])/4;L[i]=t<2?max(m,q[i]-rab):m}}return L}
  lisse(C,.004);lisse(F,.004);const lire=L=>z=>{const x=clamp((z-z0)/pas,0,n-1.001),i=Math.floor(x);return mix(L[i],L[i+1],x-i)},crete=lire(C),flanc=lire(F)
  let av=visage?-.02:B.devant,ar=B.derriere;while(av<-.16&&crete(av)<-.2)av+=.02;while(ar>.2&&crete(ar)<-.24)ar-=.02
  return {crete,flanc:z=>min(flanc(z),crete(z)),av,ar,normale:z=>{const d=(crete(z+.03)-crete(z-.03))/.06,l=hypot(1,d);return [0,1/l,-d/l]}}
 }
 B.peigne=(A)=>{
  const M=new Smith().on('cimier'),{trim:T9,gold:O,brass:G}=hue,L=A.ar-A.av,N9=max(3,Math.round(L/.082)),z=u=>mix(A.av,A.ar,u),bout=u=>ease(min(u,1-u)*7)
  for(const f of [-1,1])M.patch((u,v)=>{const q=z(u),k=abs(sin(PI*N9*u)),h=(.022+.034*k**.7)*bout(u)+.004,y=mix(max(A.flanc(q)-.02,A.crete(q)-.09),A.crete(q)+h,v);return [f*(mix(.056,.041,v)*(.25+.75*bout(u))+.004*sin(PI*v)),y,q+(1-k)*.006*v,mix(.66,1.12,v)]},seg(N9*5.4),1,T9,{both:true,out:[-f*.4,A.crete(z(.5)),z(.5)]})
  for(const f of [-1,1])M.patch((u,v)=>{const q=z(u),a=tau*v,r=.0095*(.3+.7*bout(u));return [f*(.060*(.22+.78*bout(u))+r*cos(a)),max(A.flanc(q),A.crete(q)-.07)+.006+r*sin(a),q]},seg(22),3,O,{out:[f*.06,A.flanc(z(.5)),z(.5)]})
  for(const [u,s] of [[0,-1],[1,1]]){const q=z(u);M.ball(0,A.crete(q)+.012,q+s*.012,.040,.034,.034,G,0,seg(9));M.ball(0,A.crete(q)+.036,q+s*.030,.021,.021,.021,O,0,seg(6))}
  M.lathe(0,.136,0,[[.088,0],[.106,.014],[.104,.030],[.082,.036]],G,0,seg(16));for(let i=0;i<8;i++){const h=i*PI/4;M.ball(.103*sin(h),.156,.103*cos(h),.0135,.0135,.0135,O,0,4)}
  return M
 }
 class Foyer9{
  constructor(){this.P=[];this.N=[];this.F=[];this.A=[];this.I=[];this.n=0}
  point(p,n,f,a){this.P.push(...p);this.N.push(...n);this.F.push(...f);this.A.push(...a);return this.n++}
  langue(r,dir,L,l,e,{couche=.5,cote=0,tors=0,grain=0,n=9,K=7,genre=0,ventre=.3}={}){
   const c=langue9(r,dir,L,{couche,cote,grain}),W=u=>ventre9(u,ventre),o=this.n,nor=v=>{const q=hypot(...v)||1;return v.map(x=>x/q)}
   for(let i=0;i<=n;i++){const u=i/n,p=c(u),q=c(min(1,u+.04)),z=c(max(0,u-.04)),t=nor([q[0]-z[0],q[1]-z[1],q[2]-z[2]]),w=tors*u,X=[cos(w),0,sin(w)],d=X[0]*t[0]+X[2]*t[2],a=nor([X[0]-t[0]*d,-t[1]*d,X[2]-t[2]*d]),b=[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],R=max(1e-4,W(u)*L*.5),la=R*l,ea=R*e,pente=(W(min(1,u+.03))-W(max(0,u-.03)))*.5/.06*l
    if(i===n){this.point(p,t,[1,grain,L,genre],t);for(let k=0;k<K;k++)this.I.push(o+(n-1)*K+k,o+n*K,o+(n-1)*K+(k+1)%K);break}
    for(let k=0;k<K;k++){const h=k/K*tau,C=cos(h),S=sin(h),g=nor([0,1,2].map(j=>b[j]*C/la+a[j]*S/ea).map(v=>v));this.point([0,1,2].map(j=>p[j]+b[j]*C*la+a[j]*S*ea),nor([0,1,2].map(j=>g[j]-t[j]*clamp(pente,-1,1))),[u,grain,L,genre],t)}
    if(i)for(let k=0;k<K;k++){const A=o+(i-1)*K+k,A1=o+(i-1)*K+(k+1)%K;this.I.push(A,A+K,A1,A1,A+K,A1+K)}}
  }
  lit(A,n,K=5){const o=this.n;for(let i=0;i<=n;i++){const u=i/n,z=mix(A.av,A.ar,u),y=A.crete(z)+.012,r=.034*ease(min(u,1-u)*5)+.002;for(let k=0;k<K;k++){const h=k/K*tau,C=cos(h),S=sin(h);this.point([C*r,y+S*r*1.3,z],[C,S,0],[.04,u,.2,1],up9)}if(i)for(let k=0;k<K;k++){const a=o+(i-1)*K+k,b=o+(i-1)*K+(k+1)%K;this.I.push(a,b,a+K,b,b+K,a+K)}}}
  goutte(c,r,grain,L,m=4,K=6){const o=this.n,Q=[[0,-1],[.62,-.66],[.8,-.2],[.46,.55],[0,1.7]];for(let i=0;i<=m;i++){const [q,y]=Q[Math.round(i*4/m)];for(let k=0;k<K;k++){const h=k/K*tau,a=[q*r*cos(h),y*r,q*r*sin(h)];this.point(c.map((v,j)=>v+a[j]),q<.01?[0,Math.sign(y),0]:[cos(h)*.9,y<0?-.5:.4,sin(h)*.9],[i/m,grain,L,2],a)}if(i)for(let k=0;k<K;k++){const a=o+(i-1)*K+k,b=o+(i-1)*K+(k+1)%K;this.I.push(a,a+K,b,b,a+K,b+K)}}}
  etincelle(c,grain){const o=this.n;for(const [x,y] of [[0,-1],[.55,0],[0,1.5],[-.55,0]])this.point(c,up9,[0,grain,.5,3],[x,y,0]);this.I.push(o,o+1,o+2,o,o+2,o+3)}
  maille(){const g=new T.BufferGeometry(),f=(k,a,n)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(a),n));f('position',this.P,3);f('normal',this.N,3);f('feu',this.F,4);f('axe',this.A,3);g.setIndex(new T.BufferAttribute(new Uint16Array(this.I),1));g.boundingSphere=new T.Sphere(V(0,.3,.12),1.1);return g}
 }
 B.flammes=(A,lod=0)=>{
  const M=new Foyer9(),r=dice(29),fin=!lod,o=fin?{n:9,K:6}:{n:5,K:4},pose=(z,h=.0)=>[0,A.crete(z)+h,z],penche=(z,k)=>{const n=A.normale(z);return [0,mix(1,n[1],k),n[2]*k].map((v,i,L)=>v/hypot(...L))}
  M.lit(A,fin?18:8,fin?5:4)
  for(const [x,z,L,l,c,s,g,t] of [[.0,.035,.56,.50,.44,.02,.13,.7],[-.034,-.045,.48,.46,.26,-.12,.51,-.8],[.036,-.005,.44,.44,.42,.15,.83,.9]])M.langue([x,.120,z],[0,1,0],L,l,l*.62,{couche:c,cote:s,tors:t,grain:g,...o})
  const nb=fin?6:4;for(let i=0;i<nb;i++){const u=(i+.35)/nb,z=mix(.13,A.ar-.01,u),s=i%2?1:-1,L=mix(.46,.25,u**.9);M.langue([s*.010,A.crete(z)+.004,z],penche(z,.72),L,.50-.08*u,.30,{couche:.50+.22*u,cote:s*.05,tors:s*.5,grain:r(),...o})}
  if(A.av<-.15){const nf=fin?4:2;for(let i=0;i<nf;i++){const u=(i+.4)/nf,z=mix(-.12,A.av+.015,u),s=i%2?-1:1,L=mix(.36,.19,u);M.langue([s*.010,A.crete(z)+.004,z],penche(z,.5),L,.50,.31,{couche:.30+.25*u,cote:s*.06,tors:-s*.5,grain:r(),...o})}}
  const L9=A.ar-A.av,ns=fin?Math.round(L9/.125):Math.round(L9/.24);for(const f of [-1,1])for(let i=0;i<ns;i++){const u=(i+(f>0?.35:.7))/ns,z=mix(A.av+.02,A.ar-.02,u),milieu=Math.exp(-(((z-.02)/.30)**2)),L=(.15+.17*milieu)*(1+.2*(i%2));M.langue([f*.024,(abs(z)<.12?.11:A.crete(z)),z],[f*.42,.9,.05],L,.56,.36,{couche:.28+.3*u,cote:f*.16,tors:f*.9,grain:r(),n:fin?6:4,K:fin?5:4})}
  if(fin)for(const [x,y,z] of [[.02,.58,.20],[-.05,.46,.02],[.05,.42,.32],[-.03,.34,.46]])M.goutte([x,y+A.crete(.2)*.6,z],.028+r(.012),r(),.4)
  for(let i=0;i<(fin?9:4);i++)M.etincelle([r(-.06,.06),.22+r(.22),mix(A.av+.1,A.ar-.06,r())],r())
  return M.maille()
 }
 if(R.software)B.poser=()=>{}
 else{
 const item=wares.cimier.items.flamme,lin=c=>({value:new T.Color(c)}),commun={uT9:{value:0},uFeuA:lin(item.second),uFeuB:lin(item.main),uFeuC:lin(0xe4240a)}
 const bouge9=`attribute vec4 feu;attribute vec3 axe;uniform float uT9;uniform vec3 uCouche;varying vec4 vF9;varying vec3 vN9,vV9,vP9;`,place9=`
  vec3 transformed=position;vF9=feu;{float u=feu.x,g=feu.y*6.2832,L=feu.z,k=feu.w,T=uT9;
   if(k<1.5){float n=k<.5?1.:.3,m=L*(.03+.13*u)*u*n;transformed+=vec3(sin(T*5.3-u*4.4+g)*.62+sin(T*8.9-u*7.3+g*2.3)*.38,0.,cos(T*4.6-u*3.9+g*1.7)*.8)*m+axe*L*u*(.055*sin(T*6.1+g)+.035*sin(T*10.7+g*3.1))+uCouche*L*pow(u,1.5)*n;}
   else if(k<2.5){float v=fract(T*(.55+.25*feu.y)+feu.y*7.);transformed=position-axe+vec3(.05*sin(v*7.+g)*v,v*.34,0.)+uCouche*v*.6+axe*smoothstep(0.,.2,v)*pow(1.-v,.8);vF9.x=.3+.62*v;}
   else{float v=fract(T*(.7+.5*feu.y)+feu.y*11.);transformed+=vec3(sin(v*9.+g)*.07,v*(.45+.4*feu.y),cos(v*7.+g)*.06)+uCouche*v*1.1;vF9.x=v;}}
  vP9=position;`
 const teinte9=`{float w=max(0.,dot(normalize(vN9),normalize(vV9))),k=vF9.w;vec3 o=k>2.5?mix(vec3(1.,.9,.6),vec3(1.,.35,.06),vF9.x)*1.5:feu9(1.10-.86*vF9.x+(w*w-.48)*.70+(onde9(vP9,uT9,vF9.y)-.5)*.34+(k>.5&&k<1.5?.1:0.),uFeuA,uFeuB,uFeuC)*(.97+.1*w);diffuseColor.rgb=o;}`
 const matiere=()=>{const u={...commun,uCouche:{value:V()}},m=new T.MeshBasicMaterial({color:0xffffff});m.userData.u=u;m.customProgramCacheKey=()=>'brasier';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const O='#include '
  s.vertexShader=s.vertexShader.replace(O+'<common>',O+'<common>\n'+bouge9).replace(O+'<begin_vertex>',place9).replace(O+'<project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);if(feu.w>2.5)mvPosition.xy+=axe.xy*.014*(1.-vF9.x)*length(modelMatrix[1].xyz);vN9=normalMatrix*normal;vV9=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;')
  s.fragmentShader=s.fragmentShader.replace(O+'<common>',O+'<common>\nuniform float uT9;uniform vec3 uFeuA,uFeuB,uFeuC;varying vec4 vF9;varying vec3 vN9,vV9,vP9;'+crin9.feu).replace(O+'<color_fragment>',teinte9)};return m}
 const pan=new T.PlaneGeometry(2,2),lueur=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{uT9:commun.uT9,uNight:airs.uNight,uDusk:airs.uDusk},
  vertexShader:`varying vec2 q;varying float f;uniform float uT9,uNight,uDusk;void main(){q=position.xy;float s=length(modelMatrix[1].xyz);vec4 v=modelViewMatrix*vec4(0.,.22,.06,1.);v.z+=.42*s;v.xy+=position.xy*vec2(.62,.70)*s;f=(.05+.15*uDusk+.24*uNight)*(.90+.07*sin(uT9*9.+modelMatrix[3].x)+.05*sin(uT9*14.3));gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec2 q;varying float f;void main(){float r=length(q);if(r>1.)discard;float a=pow(1.-r,2.1)*f;gl_FragColor=vec4(linearToOutputTexel(vec4(mix(vec3(1.,.24,.04),vec3(1.,.58,.18),1.-r),1.)).rgb*a,a);}`})
 const fiche=(g,p)=>{let o=fiches.get(g);if(!o){const h=p.look?.heaume||'rond';fiches.set(g,o={A:B.profil(g,.51+(crestSeat[h]??0),typeof frontPris9==='object'&&frontPris9.has(h)),peigne:[],feu:[]})}return o}
 const peigneDe=(o,l)=>o.peigne[l]??=(()=>{const f=fineness;if(l)fineness*=l===2?.42:.62;const g=B.peigne(o.A).suitGeometry();fineness=f;return g})()
 const feuDe=(o,l)=>o.feu[l]??=B.flammes(o.A,l)
 B.prevoir=p=>{const w=p.worn;if(w?.cimier?.key!=='cimier-flamme'||!w.heaume||p.light)return false;const o=fiche(w.heaume.m.geometry,p);if(o.feu[0])return false;feuDe(o,0);return true}
 B.poser=p=>{
  const w=p.worn?.cimier;if(w?.key!=='cimier-flamme'||!p.worn.heaume){if(p.feu9){p.feu9.removeFromParent();p.feu9=null;B.porteurs.delete(p)}return}
  const g=p.worn.heaume.m.geometry,o=fiche(g,p);let f=p.feu9;if(!f){f=p.feu9=new T.Mesh(feuDe(o,1),matiere());f.castShadow=f.receiveShadow=false;f.userData.bare=true;f.userData.o={de:V(),vit:V(),neuf:true,loin:1};const h=new T.Mesh(pan,lueur);h.frustumCulled=false;h.renderOrder=3;h.userData.bare=true;f.add(h)}
  if(f.parent!==w.m)w.m.add(f);f.userData.o.heaume=g;w.m.geometry=peigneDe(o,+p.light||0);f.geometry=feuDe(o,p.light?1:f.userData.o.loin);B.porteurs.add(p)
 }
 let avant=0;const q9=new T.Quaternion(),v9=V(),w9=V(),c9=V()
 const vivre=()=>{const d=clamp(t-avant,0,.1);avant=t;commun.uT9.value=t%628.3185
  for(const p of B.porteurs){const f=p.feu9,m=f.parent,o=f.userData.o;if(!p.root.visible||!p.head.visible||!p.plume.visible)  {o.neuf=true;continue}
   if(p.worn.heaume.m.geometry!==o.heaume)B.poser(p);m.quaternion.copy(p.plume.quaternion).invert();m.updateWorldMatrix(true,false);v9.setFromMatrixPosition(m.matrixWorld)
   const loin=camera.position.distanceTo(v9),k=p.light||loin>(o.loin?7.2:8)?1:0;f.visible=loin<B.portee;f.children[0].visible=loin<16;if(k!==o.loin){o.loin=k;f.geometry=feuDe(fiche(o.heaume,p),k)}
   if(o.neuf){o.neuf=false;o.vit.set(0,0,0)}else if(d>0){w9.subVectors(v9,o.de).divideScalar(d);if(w9.lengthSq()<200)o.vit.lerp(w9,1-Math.exp(-d*8))}o.de.copy(v9)
   m.getWorldQuaternion(q9).invert();c9.copy(o.vit).multiplyScalar(-.115);if(lens.indoor<.5){c9.x+=ciel.vent.x*.011;c9.z+=ciel.vent.z*.011}c9.clampLength(0,.72).applyQuaternion(q9);w9.set(0,1,0).applyQuaternion(q9);w9.y-=1;c9.addScaledVector(w9,.72);c9.z+=clamp(p.plume.rotation.x,-.5,.5)*.35;f.material.userData.u.uCouche.value.copy(c9)}}
 const mettre=don;don=function(p,quoi,...r9){const m=mettre(p,quoi,...r9);if(quoi==='cimier'||quoi==='heaume')B.poser(p);return m}
 const perdre=dropCrest;dropCrest=function(p,info){const f=p.feu9;if(f&&p.plume.visible&&fumees.etincelles){f.parent.updateWorldMatrix(true,false);v9.set(0,.2,.05).applyMatrix4(f.parent.matrixWorld);fumees.etincelles(v9.x,v9.y,v9.z,(info?.h??p.h),{n:16,v:2.6,taille:.024,ouvert:tau});for(let i=0;i<4;i++)fumees.grain(2,v9.x+(i-1.5)*.05,v9.y+.05*i,v9.z,.16,.34,.9+.2*i,(i-1.5)*.12,.7,.1,[0,0,0])}return perdre(p,info)}
 if(typeof melee==='object'&&melee.affiner){const fin=melee.affiner;melee.affiner=function(p,n){const q=fin.call(this,p,n);if(p.feu9)B.poser(p);return q}}
 B.vivre=vivre;listeners.push(name=>{if(name==="draw")vivre()})
 for(const p of tousLesChevaliers())B.poser(p)
 aisance.figurants.push(()=>{const A=B.profil(forgeHead('rond').suitGeometry()),g=new T.Mesh(B.flammes(A,1),matiere());g.add(new T.Mesh(pan,lueur));return g})
 }
}
//@@ debris.js
'use strict'
const debris={on:true,eveil:16,g:15.5,bord:20.32,eveilles:0,cout:0,touches:0}
const lourds10={heaume:[3.2,.75],cimier:[.45,5],ecu:[4.4,1.5],plastron:[5,2.6],epaule:[1.4,1.7],bras:[1.5,2],cuisse:[1.8,2.4],tibia:[2,2.4],membre:[2.6,1.9],jambe:[4.6,2.1],sword:[1.7,3],sun:[1.8,3],axe:[2.7,2.8],hammer:[4.6,2.4],spear:[2.1,3],plaque:[2,2.4]}
const poussee12={sword:2.3,sun:2.5,spear:1.9,axe:3.4,hammer:8,hands:2.6,pied:4}
{
 const D=debris,formes=new Map(),tourAxes14=n=>Array.from({length:n},(_,k)=>{const y=1-(k+.5)*2/n,r=sqrt(1-y*y),a=k*2.39996;return [r*cos(a),y,r*sin(a)]}),axes10=tourAxes14(44),fins14=tourAxes14(160),v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4()
 function coque(g,M,fin=false){
  const cle=g.uuid+'/'+[12,13,14].map(i=>M.elements[i].toFixed(2)).join()+(fin?'+':'');let o=formes.get(cle);if(o)return o
  const axes=fin?fins14:axes10,N0=axes.length
  const P=g.attributes.position,X=g.index,n=P.count,E=M.elements,vus=X?new Uint8Array(n):null;if(X)for(let i=0;i<X.count;i++)vus[X.getX(i)]=1
  const A9=new Float64Array(n*3),lo=[9,9,9],hi=[-9,-9,-9];let N9=0;for(let i=0;i<n;i++){if(vus&&!vus[i])continue;const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=E[0]*x+E[4]*y+E[8]*z+E[12],b=E[1]*x+E[5]*y+E[9]*z+E[13],c=E[2]*x+E[6]*y+E[10]*z+E[14];A9[N9++]=a;A9[N9++]=b;A9[N9++]=c;if(a<lo[0])lo[0]=a;if(a>hi[0])hi[0]=a;if(b<lo[1])lo[1]=b;if(b>hi[1])hi[1]=b;if(c<lo[2])lo[2]=c;if(c>hi[2])hi[2]=c}
  const A=A9.subarray(0,N9),ou=new Int32Array(N0),rond=Math.fround;for(let k=0;k<N0;k++){const u=axes[k][0],v=axes[k][1],w=axes[k][2];let m=-9,o9=0;for(let i=0;i<N9;i+=3){const s=A[i]*u+A[i+1]*v+A[i+2]*w;if(s>m){m=rond(s);o9=i}}ou[k]=o9}
  const S=[...new Set(ou)],L=[];for(const i of S)L.push(A[i],A[i+1],A[i+2]);let r=0;for(let i=0;i<L.length;i+=3)r=max(r,hypot(L[i],L[i+1],L[i+2]))
  const c=[0,1,2].map(k=>(lo[k]+hi[k])/2),h=[0,1,2].map(k=>max(.02,(hi[k]-lo[k])/2)),rho=min(...h)*.62;o={P:new Float32Array(L),c,h,rho,r,tout:{P:new Float32Array(A)}};if(formes.size>90)formes.clear();formes.set(cle,o);return o
 }
 D.coque=coque
 const inertie=(m,[x,y,z])=>[1/(m*.3*(y*y+z*z)+.004),1/(m*.3*(x*x+z*z)+.004),1/(m*.3*(x*x+y*y)+.004)]
 const unir=L=>{if(L.length<2)return L[0];const [lo,hi]=[-1,1].map(s=>[0,1,2].map(k=>s*max(...L.map(f=>s*f.c[k]+f.h[k])))),c=lo.map((v,k)=>(v+hi[k])/2),h=lo.map((v,k)=>max(.02,(hi[k]-v)/2)),joint=q=>{const P=L.map(q),R9=new Float32Array(P.reduce((n,p)=>n+p.length,0));let n=0;for(const p of P){R9.set(p,n);n+=p.length}return R9};return {P:joint(f=>f.P),c,h,rho:min(...h)*.62,r:max(...L.map(f=>f.r)),tout:{P:joint(f=>f.tout.P)}}}
 function incorporer(o,quoi){
  const g=o.g,M=[];g.traverse(x=>{if(x.isMesh&&x.geometry.attributes.position.count>12)M.push(x)});if(!M.length)return o
  const f=unir((quoi==='heaume'?M:M.slice(0,1)).map(m=>{m1.identity();for(let x=m;x&&x!==g;x=x.parent){x.updateMatrix();m1.premultiply(x.matrix)}return coque(m.geometry,m1,quoi==='bas')})),[kg,roule]=lourds10[quoi]||lourds10.plaque;Object.assign(o,{f,quoi,m:kg,im:1/kg,ii:inertie(kg,f.h),roule,R:new Float32Array(9),calme:0,ne:t,sol:0,bruit:-9,vieuxP:null});matrice(o);return o
 }
 D.incorporer=incorporer
 D.prevoir=function*(g,quoi,de=null){const M=[],m9=new T.Matrix4();g.traverse(x=>{if(x.isMesh&&x.geometry.attributes.position.count>12)M.push(x)});for(const m of quoi==='heaume'?M:M.slice(0,1)){m9.identity();for(let x=m;x&&x!==g;x=x.parent){x.updateMatrix();m9.premultiply(x.matrix)}if(de)for(let k=0;k<3;k++)m9.elements[12+k]-=de[k];coque(m.geometry,m9,quoi==='bas');yield}}
 const matrice=o=>{const {x,y,z,w}=o.q,R=o.R;R[0]=1-2*(y*y+z*z);R[1]=2*(x*y-w*z);R[2]=2*(x*z+w*y);R[3]=2*(x*y+w*z);R[4]=1-2*(x*x+z*z);R[5]=2*(y*z-w*x);R[6]=2*(x*z-w*y);R[7]=2*(y*z+w*x);R[8]=1-2*(x*x+y*y)}
 const tourne=(o,ax,ay,az,out)=>{const R=o.R,I=o.ii,a=(R[0]*ax+R[3]*ay+R[6]*az)*I[0],b=(R[1]*ax+R[4]*ay+R[7]*az)*I[1],c=(R[2]*ax+R[5]*ay+R[8]*az)*I[2];out[0]=R[0]*a+R[1]*b+R[2]*c;out[1]=R[3]*a+R[4]*b+R[5]*c;out[2]=R[6]*a+R[7]*b+R[8]*c}
 const w3=[0,0,0],masse=(o,rx,ry,rz,nx,ny,nz)=>{const ax=ry*nz-rz*ny,ay=rz*nx-rx*nz,az=rx*ny-ry*nx;tourne(o,ax,ay,az,w3);return o.im+ax*w3[0]+ay*w3[1]+az*w3[2]}
 function pousser10(o,rx,ry,rz,jx,jy,jz){const v=o.v,w=o.w;v.x+=jx*o.im;v.y+=jy*o.im;v.z+=jz*o.im;tourne(o,ry*jz-rz*jy,rz*jx-rx*jz,rx*jy-ry*jx,w3);w.x+=w3[0];w.y+=w3[1];w.z+=w3[2]}
 const reveiller=o=>{if(o.rest){o.bascule=0;o.rest=false;o.down=false;o.ne=t;o.g.traverse(m=>{if(m.isMesh)m.castShadow=true})}o.calme=0}
 function bordEn(x,z){
  if(x*x+z*z<353)return D.bord
  const h=atan2(x,z);for(let k=0;k<4;k++)if(abs(angleDiff(h,gateAngle+k*PI/2))<.115)return 19.92
  for(const f of (typeof tribunes==='object'&&tribunes?.fontaines)||[]){const l=abs(angleDiff(h,f))*20;if(l<1.1)return 20.5-.77*sqrt(1-(l/1.12)**2)}
  return D.bord
 }
 D.bordEn=bordEn
 const C=Array.from({length:72},()=>({})),contact=(o,rx,ry,rz,nx,ny,nz,dep,mu,e,mur)=>{
  if(o.nc>=72)return;const c=C[o.nc++],v=o.v,w=o.w,vx=v.x+w.y*rz-w.z*ry,vy=v.y+w.z*rx-w.x*rz,vz=v.z+w.x*ry-w.y*rx,vn=vx*nx+vy*ny+vz*nz
  c.rx=rx;c.ry=ry;c.rz=rz;c.nx=nx;c.ny=ny;c.nz=nz;c.dep=dep;c.mu=mu;c.k=1/masse(o,rx,ry,rz,nx,ny,nz);c.but=vn<-.7?-e*(vn+.35):0;c.j=c.tx=c.ty=c.tz=0;c.mur=mur;if(-vn>o.choc){o.choc=-vn;o.chocMur=mur}
 }
 const B10=[],rien10=[]
 function toucher(o){
  const P=o.g.position,R=o.R,L=o.f.P,r9=o.f.r;o.nc=0;o.choc=0;o.chocMur=''
  const sol0=level(P.x,P.z),pres=platformAt(P.x,P.z,r9+.1),bord=bordEn(P.x,P.z),loin=sqrt(P.x*P.x+P.z*P.z)+r9>bord,B=B10,q9=(r9+.42)*(r9+.42);B.length=0;if(P.y-r9<sol0+1.05)for(const b of barrels){const x=b.x-P.x,z=b.z-P.z;if(x*x+z*z<q9&&(b.state==='ground'||b.state===undefined)&&abs((b.floor||0)-sol0)<1)B.push(b)}
  const E=typeof stalls==='object'&&layout==='marche'?stalls.filter(s=>s.up&&hypot(s.x-P.x,s.z-P.z)<r9+1.5):rien10;if(P.y-r9>sol0+.02&&!pres&&!loin&&!B.length&&!E.length)return
  let gx=0,gy=1,gz=0;if(pres){const [a,b]=groundTilt(P.x,P.z);if(a||b){gx=-sin(b);gy=cos(a)*cos(b);gz=sin(a)}}const mu=sol0>.02?.55:.72,e=sol0>.02?.34:.24
  for(let i=0;i<L.length;i+=3){
   const x=L[i],y=L[i+1],z=L[i+2],rx=R[0]*x+R[1]*y+R[2]*z,ry=R[3]*x+R[4]*y+R[5]*z,rz=R[6]*x+R[7]*y+R[8]*z,X=P.x+rx,Y=P.y+ry,Z=P.z+rz,h=pres?level(X,Z):sol0,dp=h+.006-Y
   if(dp>-.003){
    if(pres&&h-sol0>.2&&dp>.1){
     const pad=platformAt(X,Z);if(pad){const u=(pad.axis==='x'?X:Z)*pad.side,q=pad.cross==='x'?X:Z,s=Math.sign(q)||1,a=pad.width-abs(q),b=pad.deck?9:pad.end-u;if(a<b)contact(o,rx,ry,rz,pad.cross==='x'?s:0,0,pad.cross==='z'?s:0,min(a,.12),.35,.36,'bois');else contact(o,rx,ry,rz,pad.axis==='x'?pad.side:0,0,pad.axis==='z'?pad.side:0,min(b,.12),.35,.36,'bois')}
    }else if(pres&&(h-sol0>.02||sol0-h>.02)&&!(gx||gz))contact(o,rx,ry,rz,0,1,0,dp,mu,e,'');else contact(o,rx,ry,rz,gx,gy,gz,dp*gy,mu,e,'')
   }
   if(loin){const q=sqrt(X*X+Z*Z);if(q>bord)contact(o,rx,ry,rz,-X/q,0,-Z/q,q-bord,.35,.42,'pierre')}
   for(let k=0;k<B.length;k++){const b=B[k],dx=X-b.x,dz=Z-b.z,q=sqrt(dx*dx+dz*dz)||.01,y0=Y-(b.floor||0);if(q<.415&&y0>-.05&&y0<.97)y0>.86?contact(o,rx,ry,rz,0,1,0,.97-y0,.4,.4,'fut'):contact(o,rx,ry,rz,dx/q,0,dz/q,.415-q,.35,.45,'fut')}
   for(const s of E){const c=cos(s.h),n=sin(s.h),dx=X-s.x,dz=Z-s.z,a=dx*c-dz*n,b=dx*n+dz*c+.22;if(abs(a)<1.18&&abs(b)<.6&&Y<.96){const p=1.18-abs(a),k=.6-abs(b);if(p<k){const f=Math.sign(a)||1;contact(o,rx,ry,rz,f*c,0,-f*n,min(p,.1),.35,.4,'bois')}else{const f=Math.sign(b)||1;contact(o,rx,ry,rz,f*n,0,f*c,min(k,.1),.35,.4,'bois')}}}
  }
 }
 function resoudre(o){
  const v=o.v,w=o.w;for(let it=0;it<5;it++)for(let i=0;i<o.nc;i++){
   const c=C[i],rx=c.rx,ry=c.ry,rz=c.rz,nx=c.nx,ny=c.ny,nz=c.nz;let vx=v.x+w.y*rz-w.z*ry,vy=v.y+w.z*rx-w.x*rz,vz=v.z+w.x*ry-w.y*rx,vn=vx*nx+vy*ny+vz*nz,j=max(0,c.j+(c.but-vn)*c.k),d=j-c.j;c.j=j;if(d)pousser10(o,rx,ry,rz,nx*d,ny*d,nz*d)
   vx=v.x+w.y*rz-w.z*ry;vy=v.y+w.z*rx-w.x*rz;vz=v.z+w.x*ry-w.y*rx;vn=vx*nx+vy*ny+vz*nz;const tx=vx-vn*nx,ty=vy-vn*ny,tz=vz-vn*nz,l=sqrt(tx*tx+ty*ty+tz*tz);if(l<1e-4)continue
   const k=1/masse(o,rx,ry,rz,tx/l,ty/l,tz/l);let X=c.tx-tx*k,Y=c.ty-ty*k,Z=c.tz-tz*k;const q=sqrt(X*X+Y*Y+Z*Z),m=c.mu*c.j;if(q>m){const s=q?m/q:0;X*=s;Y*=s;Z*=s}pousser10(o,rx,ry,rz,X-c.tx,Y-c.ty,Z-c.tz);c.tx=X;c.ty=Y;c.tz=Z
  }
  const P=o.g.position;let g=null,m=null;for(let i=0;i<o.nc;i++){const c=C[i];if(c.mur){if(!m||c.dep>m.dep)m=c}else if(!g||c.dep>g.dep)g=c}for(const c of [g,m])if(c&&c.dep>.003){const k=(c.dep-.003)*.55;P.x+=c.nx*k;P.y+=c.ny*k;P.z+=c.nz*k}
 }
 function avancer(o,d){
  const P=o.g.position,v=o.v,w=o.w,X=P.x,Z=P.z;v.y-=D.g*d;v.multiplyScalar(1-(o.quoi==='cimier'?1.3:.12)*d);w.multiplyScalar(1-.5*d);let s=v.length();if(s>12.5)v.multiplyScalar(12.5/s);s=w.length();if(s>24)w.multiplyScalar(24/s)
  if(o.droit10&&o.nc&&t-o.ne<4){const R=o.R,D9=o.droit10,x=R[0]*D9.x+R[1]*D9.y+R[2]*D9.z,y=R[3]*D9.x+R[4]*D9.y+R[5]*D9.z,z=R[6]*D9.x+R[7]*D9.y+R[8]*D9.z,l=hypot(x,z)||1,k=(abs(y)>.3?26:0)*y*d;w.x+=z/l*k;w.z-=x/l*k;if(abs(y)>.5)o.calme=0}
  P.addScaledVector(v,d);if(level(P.x,P.z)>P.y+.3&&level(X,Z)<=P.y+.3){P.x=X;P.z=Z;v.x*=-.35;v.z*=-.35;sonner(o,min(1,hypot(v.x,v.z)/3),'bois')}
  {const q=hypot(P.x,P.z),b=bordEn(P.x,P.z);if(q>b-.02){P.x*=(b-.02)/q;P.z*=(b-.02)/q}}
  s=w.length();if(s>.001){q1.setFromAxisAngle(v1.copy(w).divideScalar(s),s*d);o.q.premultiply(q1).normalize()}matrice(o);toucher(o)
  if(o.nc){
   resoudre(o);const k=Math.exp(-o.roule*d*(level(P.x,P.z)<.02?1.15:.8));w.multiplyScalar(k);const vit=v.length(),tour=w.length();if(vit<.4&&tour<1.6){v.multiplyScalar(1-min(.5,5*d));w.multiplyScalar(1-min(.5,9*d))}
   if(o.choc>1)frapperSol(o);if(!o.vole9)o.bounce=max(o.bounce,1)
   o.calme=vit<.13&&tour<.5?o.calme+d:0;if(o.calme>.2||t-o.ne>6.5&&vit<.6){if((o.bascule||0)<3&&t-o.ne<5.5&&basculer10(o)){o.bascule=(o.bascule||0)+1;o.calme=0}else coucher10(o)}
  }else o.calme=0
  if(P.y<-3||!isFinite(P.y+v.x+w.x+o.q.x)){P.set(X,level(X,Z)+o.f.r,Z);v.set(0,0,0);w.set(0,0,0);o.q.identity();coucher10(o)}
 }
 function basculer10(o){
  let h=0,pire=9,X=0,Z=0;for(let i=0;i<o.nc;i++){if(C[i].mur)return false;h=max(h,-C[i].ry)}
  for(let k=0;k<8;k++){const x=cos(k*PI/4),z=sin(k*PI/4);let m=-9;for(let i=0;i<o.nc;i++)m=max(m,C[i].rx*x+C[i].rz*z);if(m<pire){pire=m;X=x;Z=z}}
  if(pire>.3*h)return false;o.w.x+=Z*1.5;o.w.z-=X*1.5;o.v.x+=X*h*.9;o.v.z+=Z*h*.9;return true
 }
 function asseoir10(o){
  const P=o.f.tout.P,R=o.R,p=o.g.position;let bas=9;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2],Y=p.y+R[3]*x+R[4]*y+R[5]*z;if(Y-p.y>0&&!o.pente10)continue;const g=o.pente10?level(p.x+R[0]*x+R[1]*y+R[2]*z,p.z+R[6]*x+R[7]*y+R[8]*z):o.sol;if(Y-g<bas)bas=Y-g}
  if(bas>-.09&&bas<.02)p.y-=bas-.001
 }
 function coucher10(o){
  o.pente10=!!platformAt(o.g.position.x,o.g.position.z,.7);o.sol=level(o.g.position.x,o.g.position.z);asseoir10(o);o.rest=o.down=true;o.v.set(0,0,0);o.w.set(0,0,0);o.calme=0;if(o.kind!=='arme'&&heap.filter(x=>x.rest).length>8)o.g.traverse(m=>{m.castShadow=false})
  o.landed?.(o)
 }
 function frapperSol(o){
  const f=min(1,o.choc/6.5);sonner(o,f,o.chocMur);if(o.choc>2.2&&!o.chocMur&&typeof fumees==='object'&&fumees.poussiere){const P=o.g.position,g=level(P.x,P.z);fumees.poussiere(P.x,g,P.z,{n:round10(1+4*f*min(1.4,o.m/3)),v:.8+1.4*f,taille:.16+.16*f,force:.32,haut:.4,vie:.6})}
  if(o.kind==='membre'&&o.choc>1.8)signal('ploc',{o,force:f})
 }
 const round10=Math.round
 function sonner(o,f,mur=''){
  if(t-o.bruit<.06||f<.12)return;o.bruit=t;if(!audioOn())return;const q=o.quoi,v=f*f*.7+f*.3
  if(q==='membre'||q==='jambe'){foley(300,95,.09,.22*v);tone(120,60,.07,'sine',.1*v)}
  else if(q==='cimier')foley(1900,700,.07,.06*v)
  else if(q==='ecu'&&typeof boisDe==='function'&&o.owner&&boisDe(o.owner)){tone(near9(230,.05),150,.1,'triangle',.2*v);foley(near9(760,.1),220,.09,.26*v);if(f>.4)tone(near9(1240,.03),1200,.12,'sine',.03*v)}
  else{const hz=q==='heaume'?620:q==='ecu'?520:q==='plastron'?470:o.kind==='arme'?1350:940,L=q==='heaume'?.42:o.kind==='arme'?.26:.15,K=chords[Math.floor(Math.random()*4)];K.forEach((k,i)=>{const F=near9(hz*k,.04);if(F<8000)tone(F,F*.98,L/(1+i*.55),i?'sine':'triangle',.085*v/(1+i))});foley(near9(2500,.15),700,.05,.12*v)}
  if(mur==='pierre'){foley(900,240,.08,.16*v)}else if(mur==='fut'||mur==='bois'){tone(near9(150,.06),84,.12,'triangle',.2*v);foley(500,160,.09,.2*v)}
 }
 D.sonner=sonner
 function heurt10(o,cx,cy,cz,r,ux,uy,uz,M,{e=.25,mu=.25,pousse=1,lift=0,sage=false}={}){
  const P=o.g.position,R=o.R,{c,h,rho}=o.f,dx=cx-P.x,dy=cy-P.y,dz=cz-P.z;if(dx*dx+dy*dy+dz*dz>(o.f.r+r+.02)**2)return 0
  const lx=R[0]*dx+R[3]*dy+R[6]*dz-c[0],ly=R[1]*dx+R[4]*dy+R[7]*dz-c[1],lz=R[2]*dx+R[5]*dy+R[8]*dz-c[2],hx=h[0]-rho,hy=h[1]-rho,hz=h[2]-rho,qx=clamp(lx,-hx,hx),qy=clamp(ly,-hy,hy),qz=clamp(lz,-hz,hz);let ex=lx-qx,ey=ly-qy,ez=lz-qz,l=hypot(ex,ey,ez);const s=r+rho;if(l>=s)return 0
  if(l<1e-4){const a=hx-abs(lx),b=hy-abs(ly),g=hz-abs(lz);if(a<b&&a<g)ex=Math.sign(lx)||1;else if(b<g)ey=Math.sign(ly)||1;else ez=Math.sign(lz)||1;l=1e-4;const k=hypot(ex,ey,ez);ex/=k;ey/=k;ez/=k}else{ex/=l;ey/=l;ez/=l}
  const px=qx+ex*rho+c[0],py=qy+ey*rho+c[1],pz=qz+ez*rho+c[2],rx=R[0]*px+R[1]*py+R[2]*pz,ry=R[3]*px+R[4]*py+R[5]*pz,rz=R[6]*px+R[7]*py+R[8]*pz;let nx=-(R[0]*ex+R[1]*ey+R[2]*ez),ny=-(R[3]*ex+R[4]*ey+R[5]*ez),nz=-(R[6]*ex+R[7]*ey+R[8]*ez)
  if(ny<.05){ny=.05+lift;const k=hypot(nx,nz);if(k<.2){nx=dx?-dx:.1;nz=dz?-dz:.1}const m=hypot(nx,ny,nz);nx/=m;ny/=m;nz/=m}else if(lift){ny+=lift;const m=hypot(nx,ny,nz);nx/=m;ny/=m;nz/=m}
  const v=o.v,w=o.w,vx=v.x+w.y*rz-w.z*ry-ux,vy=v.y+w.z*rx-w.x*rz-uy,vz=v.z+w.x*ry-w.y*rx-uz,vn=vx*nx+vy*ny+vz*nz,dep=s-l
  if(o.rest&&(vn>-.12&&dep<.045||sage&&vn>-.8&&dep<.08))return 0
  reveiller(o);const K=masse(o,rx,ry,rz,nx,ny,nz);let j=0;if(vn<0){j=-(1+e)*vn/(K+1/M);pousser10(o,rx,ry,rz,nx*j,ny*j,nz*j);const tx=vx-vn*nx,ty=vy-vn*ny,tz=vz-vn*nz,q=hypot(tx,ty,tz);if(q>.01){const jt=min(mu*j,q/(masse(o,rx,ry,rz,tx/q,ty/q,tz/q)+1/M));pousser10(o,rx,ry,rz,-tx/q*jt,-ty/q*jt,-tz/q*jt)}}
  const k=min(.06,dep*.6+(o.v.x*o.v.x+o.v.z*o.v.z<.2?.02:0))*pousse;P.x+=nx*k;P.y+=max(0,ny)*k;P.z+=nz*k;o.point9=[P.x+rx,P.y+ry,P.z+rz];if(j*o.im>.9)sonner(o,min(1,j*o.im/7));return dep
 }
 D.heurt=heurt10
 const pointDe=(L,cle,x,y,z,d)=>{const o=L[cle]??={x,y,z,t:-9,vx:0,vy:0,vz:0},dt=t-o.t;if(dt>0&&dt<.05){const k=1/dt;o.vx=(x-o.x)*k;o.vy=(y-o.y)*k;o.vz=(z-o.z)*k}else if(dt!==0)o.vx=o.vy=o.vz=0;o.x=x;o.y=y;o.z=z;o.t=t;return o}
 const boules14=Array.from({length:11},()=>({b:null,r:0,k:undefined})),cles14={G:['oG','tG','jG','gG'],D:['oD','tD','jD','gD']},bustes14=[[['b',.1,.36],['c',.42,.4],['h',.94,.5]],[['b',.05,.34],['c',.42,.38],['h',.94,.46]]];let nb14=0
 const boule14=(b,r,k)=>{const q=boules14[nb14++];q.b=b;q.r=r;q.k=k}
 const pressage=(o,p)=>o.kind==='arme'&&(!p.armed&&fight.able?.(p,'loot')!==false||p.quest9&&p.quest9===o.pad||p.k==='loot')
 function bousculer(p,L,d){
  const S=p.t10??={},bras=p.k==='fall'||p.k==='lutte'||p.k==='agonie'?1.9:.95;let proche=false;for(let i=0;i<L.length;i++){const o=L[i],P=o.g.position,x=P.x-p.x,z=P.z-p.z,q=o.f.r+bras;if(x<q&&x>-q&&z<q&&z>-q&&hypot(x,z)<q&&abs(P.y-p.floor)<2.4){proche=true;break}}
  if(!proche)return
  const M=p.k==='rush'?9:4.2,plein10=p.k==='rush'?10:p.k==='kick'?3:1+1.12*hypot(p.x-(p.prevX??p.x),p.z-(p.prevZ??p.z))/max(d,.004),sage=!p.k&&plein10<1.35,couche=p.k==='fall'||p.k==='lutte'||p.k==='agonie'&&!p.agonie?.debout
  nb14=0;p.body.updateWorldMatrix(true,false)
  for(const l of p.legs){if(l.perdu)continue;const c=l.f<0?cles14.G:cles14.D;l.leg.updateWorldMatrix(false,false);l.foot.updateWorldMatrix(false,false);l.knee.updateWorldMatrix(false,false);const M=l.foot.matrixWorld
   v1.set(0,-.03,-.17).applyMatrix4(M);boule14(pointDe(S,c[0],v1.x,v1.y,v1.z,d),.13);v1.set(0,-.02,.02).applyMatrix4(M);boule14(pointDe(S,c[1],v1.x,v1.y,v1.z,d),.15);v2.setFromMatrixPosition(l.knee.matrixWorld);boule14(pointDe(S,c[2],mix(v1.x,v2.x,.55),mix(v1.y,v2.y,.55),mix(v1.z,v2.z,.55),d),.145);boule14(pointDe(S,c[3],v2.x,v2.y,v2.z,d),.16)}
  for(let i=0;i<3;i++){const [k,y,r]=bustes14[couche?1:0][i];v1.set(0,y,0).applyMatrix4(p.body.matrixWorld);boule14(pointDe(S,k,v1.x,v1.y,v1.z,d),r,k)}
  for(const o of L){
   if(o.owner===p&&t-o.ne<.5&&!o.rest)continue
   const passe=pressage(o,p),P=o.g.position
   for(let i=0;i<nb14;i++){
    const {b,r,k}=boules14[i],dx=b.x-P.x,dy=b.y-P.y,dz=b.z-P.z;if(dx*dx+dy*dy+dz*dz>(o.f.r+r+.02)**2)continue
    if(k?couche?false:P.y<p.floor+.55:passe)continue;const arme=o.kind==='arme',vb=hypot(b.vx,b.vy,b.vz),f=vb>plein10?plein10/vb:1,dep=heurt10(o,b.x,b.y,b.z,r,b.vx*f,max(-.5,b.vy*f*.4),b.vz*f,k?30:arme?1.1:M,{pousse:arme&&!k?.5:1,lift:p.k==='rush'?.25:.06,sage})
    if(dep&&k&&!couche){const q=hypot(o.v.x-b.vx,o.v.y,o.v.z-b.vz);if(o.lance10>t&&o.par10!==p&&t-(o.vu10||-9)>.4&&(o.elan10||0)>3){o.vu10=t;const h=atan2(P.x-p.x,P.z-p.z);if(typeof encaisser==='function'&&p.corps&&p.k!=='fall')encaisser(p,k==='h'?'tete':'torse',h,clamp(o.elan10*o.m*.022,.15,.7),q>0?1:-1);sonner(o,.8);if(typeof fumees==='object'&&o.kind!=='membre')fumees.etincelles?.(P.x,P.y,P.z,h+PI,{n:7,v:2.6,taille:.016,ouvert:4});signal('ricoche',{p,o})}}
   }
  }
 }
 const donner=(o,p,x,y,z,ux,uy,uz,M,bas)=>{
  const P=o.g.position,h=p.dir,fx=-sin(h),fz=-cos(h),q=hypot(ux,uy,uz)||1,vit=min(16,q);let dx=ux/q*.55+fx*.75,dy=.3+.12*Math.random(),dz=uz/q*.55+fz*.75;if(bas){dx=fx*.6+(P.x-x)*1.2;dz=fz*.6+(P.z-z)*1.2;dy=.55}const l=hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l
  reveiller(o);const rx=clamp(x-P.x,-o.f.r,o.f.r)*.7,ry=clamp(y-P.y,-o.f.r,o.f.r)*.5,rz=clamp(z-P.z,-o.f.r,o.f.r)*.7,K=masse(o,rx,ry,rz,dx,dy,dz),j=min(8.6*o.m,1.2*vit/(K+1/M));pousser10(o,rx,ry,rz,dx*j,dy*j,dz*j);o.v.y=max(o.v.y,1.2);o.elan10=o.v.length();o.lance10=t+1.6;o.par10=p;D.touches++
  if(o.kind==='membre')signal('ploc',{o,force:.8});else if(typeof fumees==='object'&&p.weapon!=='hands'&&p.k==='hit')fumees.etincelles?.(x,y,z,h+PI,{n:8,v:3,taille:.016,ouvert:4});if(typeof fumees==='object')fumees.poussiere?.(P.x,level(P.x,P.z),P.z,{n:4,h,ouvert:2,v:1.6,taille:.28,force:.4,haut:.4})
  if(o.kind!=='membre'&&typeof timbre==='function'&&p.k==='hit')play9(timbre(p.weapon,o.quoi==='heaume'?'tete':o.quoi==='ecu'?'ecu':'brasG',false,.5,'hit'),.75);else sonner(o,.9);if(p===a){hitStop=max(hitStop,.025);if(typeof jolt==='function')jolt(h,.35)}signal('shoot',{p,o})
 }
 function faucher(p,L,d){
  const T9=p.fil10??={act:-1,A:null};if(p.k!=='hit'&&p.k!=='kick'){T9.A=null;return}
  const pied=p.k==='kick'||p.k==='hit'&&!p.armed,de=p.k==='kick'?.16:p.geste?gestes[p.geste].at[0]-.14:.24,a9=p.k==='kick'?.6:p.geste?gestes[p.geste].at[1]+.1:.62;if(p.u<de-.06||p.u>a9||p.held){T9.A=null;return}
  let proche=false;const R9=(pied?1.7:(allonge9[p.weapon]||1.3)+1.1);for(const o of L)if(hypot(o.g.position.x-p.x,o.g.position.z-p.z)<R9+o.f.r){proche=true;break}if(!proche){T9.A=null;return}
  const S=[];if(pied){const l=p.legs[1];if(!l.perdu){l.foot.updateWorldMatrix(true,false);for(const z of [-.24,-.05,.1]){l.foot.localToWorld(v1.set(0,-.02,z));S.push(v1.x,v1.y,v1.z)}}if(p.k==='hit'&&p.geste!=='fauche')for(const m of p.hands)if(!m.perdu){m.hand.getWorldPosition(v1);S.push(v1.x,v1.y,v1.z)}}
  else{p.sword.updateWorldMatrix(true,false);const n=8,l=allonge9[p.weapon]||1.3;for(let i=0;i<n;i++){p.sword.localToWorld(v1.set(0,0,-mix(.22,l,i/(n-1))));S.push(v1.x,v1.y,v1.z)}}
  const A=T9.act===p.act&&T9.A?.length===S.length?T9.A:null;T9.act=p.act;T9.A=S;if(!A||p.u<de)return
  const gros=pied?.17:p.weapon==='hammer'?.2:p.weapon==='axe'?.15:.085,M=poussee12[pied?'pied':p.weapon]*(p.geste==='appuye'?1.25:1)
  {const o=p.tir10;if(o&&p.u>de+(a9-de)*.62&&o.frappe10!==p.act+'/'+p.k&&L.includes(o)&&hypot(o.g.position.x-p.x,o.g.position.z-p.z)<R9){let i=0,m=9;for(let j=0;j<S.length;j+=3){const q=hypot(S[j]-o.g.position.x,S[j+1]-o.g.position.y,S[j+2]-o.g.position.z);if(q<m){m=q;i=j}}if(m<o.f.r+.75){const k=1/max(d,.004);o.frappe10=p.act+'/'+p.k;donner(o,p,mix(S[i],o.g.position.x,.6),mix(S[i+1],o.g.position.y,.6),mix(S[i+2],o.g.position.z,.6),(S[i]-A[i])*k,(S[i+1]-A[i+1])*k,(S[i+2]-A[i+2])*k,M,false)}}}
  for(const o of L){
   if(o.frappe10===p.act+'/'+p.k&&o.par10===p||o.owner===p&&t-o.ne<.3&&!o.rest)continue
   const P=o.g.position;let fait=false;for(let j=1;j<=3&&!fait;j++)for(let i=S.length-3;i>=0&&!fait;i-=3){
    const u=j/3,x=mix(A[i],S[i],u),y=mix(A[i+1],S[i+1],u),z=mix(A[i+2],S[i+2],u);if(!dans10(o,x,y,z,gros))continue
    fait=true;o.frappe10=p.act+'/'+p.k;const k=1/max(d,.004);donner(o,p,x,y,z,(S[i]-A[i])*k,(S[i+1]-A[i+1])*k,(S[i+2]-A[i+2])*k,M,(S[i+1]-A[i+1])*k<-5)
   }
  }
 }
 const dans10=(o,x,y,z,r)=>{const P=o.g.position,R=o.R,{c,h}=o.f,dx=x-P.x,dy=y-P.y,dz=z-P.z;if(dx*dx+dy*dy+dz*dz>(o.f.r+r)**2)return false;const a=R[0]*dx+R[3]*dy+R[6]*dz-c[0],b=R[1]*dx+R[4]*dy+R[7]*dz-c[1],g=R[2]*dx+R[5]*dy+R[8]*dz-c[2];return hypot(max(0,abs(a)-h[0]*.92),max(0,abs(b)-h[1]*.92),max(0,abs(g)-h[2]*.92))<r}
 function ondes10(L){
  if(typeof waves!=='object')return;for(const w of waves){const s=w.vus10??=new Set();for(const o of L){if(s.has(o))continue;const P=o.g.position,q=hypot(P.x-w.x,P.z-w.z);if(q>w.r+.1||q>w.far+.3||abs(P.y-w.floor)>1)continue;s.add(o)
   const k=1-.6*q/(w.far+.3),x=(P.x-w.x)/(q||1),z=(P.z-w.z)/(q||1);reveiller(o);const j=o.m*k;pousser10(o,.12*(Math.random()-.5),0,.12*(Math.random()-.5),x*(1.6+1.6*w.charge)*j,(3+1.7*w.charge)*j,z*(1.6+1.6*w.charge)*j);o.lance10=t+1;o.par10=w.p;o.elan10=2}}
 }
 const rayonVers=(o,x,y,z)=>{const R=o.R,h=o.f.h,a=(R[0]*x+R[3]*y+R[6]*z)*h[0],b=(R[1]*x+R[4]*y+R[7]*z)*h[1],c=(R[2]*x+R[5]*y+R[8]*z)*h[2];return hypot(a,b,c)*.86}
 function entreEux(L){
  for(let i=0;i<L.length;i++){const o=L[i];if(o.rest)continue;const P=o.g.position;for(let j=0;j<L.length;j++){const q=L[j];if(q===o||!q.rest&&j<i)continue;const Q=q.g.position;let x=Q.x-P.x,y=Q.y-P.y,z=Q.z-P.z;const l=hypot(x,y,z);if(l>o.f.r+q.f.r||l<.001)continue
   x/=l;y/=l;z/=l;const dep=rayonVers(o,x,y,z)+rayonVers(q,x,y,z)-l;if(dep<=0)continue;const vn=(q.v.x-o.v.x)*x+(q.v.y-o.v.y)*y+(q.v.z-o.v.z)*z
   if(q.rest&&vn>-.35){const k=min(.02,dep*.3);P.x-=x*k;P.y-=min(0,y*k);P.z-=z*k;continue}
   reveiller(q);if(vn<0){const I=-1.35*vn/(o.im+q.im),rx=x*rayonVers(o,x,y,z),rz=z*rayonVers(o,x,y,z);pousser10(o,rx*.6,0,rz*.6,-x*I,-y*I,-z*I);pousser10(q,-rx*.6,0,-rz*.6,x*I,y*I,z*I);if(vn<-1.2)sonner(o,min(1,-vn/6))}
   const k=min(.03,dep*.35),s=o.im/(o.im+q.im);P.x-=x*k*s;P.z-=z*k*s;Q.x+=x*k*(1-s);Q.z+=z*k*(1-s)}}
 }
 const marques10=(pad,on)=>{for(const c of pad.root.children)if(c!==pad.blade)c.visible=on}
 function gisante(pad){
  const m=pad.model;if(!m||pad.flying||pad.ready>t||!pad.root.visible||m.parent!==pad.blade)return null
  const o=pad.gise;if(o&&o.model===m&&o.x===pad.x&&o.z===pad.z)return o
  const body=new T.Group();pad.root.updateMatrixWorld(true);m.updateWorldMatrix(true,true);const L=m.children[0]?.geometry;if(!L||L.attributes.position.count<20)return null;if(!L.boundingBox)L.computeBoundingBox();const c=L.boundingBox.getCenter(v2)
  m2.copy(m.matrixWorld).multiply(m1.makeTranslation(c.x,c.y,c.z));m2.decompose(body.position,body.quaternion,v3)
  const s=pad.gise={g:body,half:[1,1,1],owner:pad.owner||null,kind:'arme',life:1e9,v:V(),w:V(),q:body.quaternion.clone(),rest:true,bounce:2,flat:1,pad,model:m,x:pad.x,z:pad.z,cx:c.x,cy:c.y,cz:c.z}
  const f=coque(L,m1.makeTranslation(-c.x,-c.y,-c.z)),[kg,roule]=lourds10[pad.type]||lourds10.sword;Object.assign(s,{f,quoi:pad.type,m:kg,im:1/kg,ii:inertie(kg,f.h),roule,R:new Float32Array(9),calme:0,ne:-9,sol:0,bruit:-9});matrice(s);return s
 }
 function deloger(o){
  const pad=o.pad;if(pad.flying)return;pad.chez10??=pad.stray?null:{x:pad.x,z:pad.z,turn:pad.turn}
  world.add(o.g);const m=o.model;o.g.add(m);m.position.set(-o.cx,-o.cy,-o.cz);m.rotation.set(0,0,0);pad.flying=o;pad.gise=null;marques10(pad,false);heap.push(o)
  o.landed=()=>reposer(pad,o)
 }
 function reposer(pad,o){
  const i=heap.indexOf(o);if(i>=0)heap.splice(i,1);o.g.updateMatrixWorld(true);const m=o.model,W=m.matrixWorld.clone(),P=o.g.position,dir=v1.set(0,0,-1).applyQuaternion(o.q),turn=atan2(-dir.x,-dir.z);world.remove(o.g);if(pad.flying!==o)return
  pad.flying=null;const X=clamp(P.x,-radius,radius),Z=clamp(P.z,-radius,radius);settlePad(pad,X,Z,turn);pad.turn=turn;marques10(pad,true)
  pad.blade.add(m);pad.blade.updateWorldMatrix(true,false);m2.copy(pad.blade.matrixWorld).invert().multiply(W);m2.decompose(m.position,m.quaternion,v3);m.scale.set(1,1,1)
 }
 D.reposer=reposer
 const heapStep0=heapStep,tas14=[]
 const pres14=s=>{for(let i=0;i<fighters.length;i++){const p=fighters[i];if(!p.absent&&abs(p.x-s.x)<3.6&&abs(p.z-s.z)<3.6)return true}return false}
 const pads10=()=>wire?strays.filter(s=>s.owner===a):[...strays,...plinths]
 heapStep=function(d){
  if(R.software||!D.on)return heapStep0(d)
  for(let i=heap.length-1;i>=0;i--){const o=heap[i];if(!o.f)incorporer(o,o.quoi||(o.kind==='membre'?'membre':'plaque'));o.life-=d;if(o.life<0){world.remove(o.g);heap.splice(i,1);continue}if(o.life<.4)o.g.scale.setScalar(max(.01,o.life/.4))}
  const L=tas14;L.length=0;let roule=typeof waves==='object'&&waves.length>0;for(let i=0;i<heap.length;i++){const o=heap[i];if(o.f&&o.life>.4){L.push(o);if(!o.rest)roule=true}}
  for(let i=0;i<strays.length;i++){const s=strays[i];if((!wire||s.owner===a)&&s.model&&(roule||pres14(s))){const o=gisante(s);if(o)L.push(o)}}if(!wire)for(let i=0;i<plinths.length;i++){const s=plinths[i];if(s.model&&(roule||pres14(s))){const o=gisante(s);if(o)L.push(o)}}
  if(!L.length){D.eveilles=0;return}
  ondes10(L);for(const p of fighters){if(p.absent)continue;bousculer(p,L,d);faucher(p,L,d)}
  let n=0;for(const o of L){if(o.pad&&!o.rest&&o.pad.gise===o)deloger(o);if(!o.rest)n++}
  if(n>D.eveil)for(const o of L.filter(o=>!o.rest&&o.nc).sort((x,y)=>x.ne-y.ne).slice(0,n-D.eveil))coucher10(o)
  const pas=max(1,Math.ceil(d*90-.01));for(let k=0;k<pas;k++){for(const o of L)if(!o.rest)avancer(o,d/pas);entreEux(L)}
  D.eveilles=0;for(const o of L)if(!o.rest){D.eveilles++;o.g.quaternion.copy(o.q);if(o.pad){o.pad.x=o.g.position.x;o.pad.z=o.g.position.z;o.pad.floor=level(o.pad.x,o.pad.z)}}else{const q=o.g.quaternion,r=o.q;if(q.x!==r.x||q.y!==r.y||q.z!==r.z||q.w!==r.w)q.copy(r)}
 }
 const lancer0=toss;toss=function(g,half,pos,quat,vel,o={}){const r=lancer0(g,half,pos,quat,vel,o);if(R.software||!D.on)return r;r.quoi=o.quoi;return incorporer(r,o.quoi||(o.kind==='membre'?'membre':'plaque'))}
 function aPortee(p,portee){
  if(R.software||!D.on||roam?.active)return null;const q=other(p),L=dist(p,q),loin=L>portee+1.15||q.k==='fall'&&L>1.7;let best=null,C=9;const vers=p===a&&controls().strength>.3?controls().dir:null
  const T9=heap.filter(o=>o.f&&o.life>.5);for(const s of pads10()){const o=gisante(s);if(o)T9.push(o)}
  for(const o of T9){const P=o.g.position,l=hypot(P.x-p.x,P.z-p.z);if(l>portee-.12+o.f.r*.5||l<.2||abs(P.y-p.floor)>.8||o.quoi==='cimier'&&T9.length>1&&l>1.4)continue
   const h=atan2(p.x-P.x,p.z-P.z),e=abs(angleDiff(h,vers??p.h));if(!loin&&(e>.42||L<portee+.35))continue;if(e>(vers===null?1.25:.95))continue;const c=l+1.4*e+(o.kind==='arme'?.5:0);if(c<C){C=c;best=o;best.vers10=h}}
  return best
 }
 D.aPortee=aPortee;const bas10=p=>({k:'fauche',side:sin(p.tir10.vers10-p.h)>0?-1:1})
 {const frappe=fight.strike;fight.strike=p=>{
  p.tir10=null;if(p===a&&!p.next&&!armless(p)){const o=aPortee(p,p.armed?weaponStats[p.weapon].reach:1.7);if(o){p.tir10=o;if(!touch||touch.done)p.next=bas10(p)}}
  frappe(p)}}
 listeners.push((name,e)=>{
  if(name==='act'){const p=e.p;if(e.k!=='hit')p.tir10=null;if(e.k==='kick'&&p===a)p.tir10=aPortee(p,1.55);if(p.tir10)p.dir=p.tir10.vers10}
  else if(name==='tick'){if(a.tir10&&a.k==='hit'&&!a.geste&&!a.held&&a.u<.27){const o=bas10(a);setStyle(a,o.k,o.side)}}
  else if(name==='take'){const s=e.pad;marques10(s,true);s.gise=null}
  else if(name==='round'||name==='town'){D.touches=0;for(const s of plinths){s.gise=s.vue15=null;if(s.flying){s.flying=null;if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);marques10(s,true)}if(s.chez10){Object.assign(s,s.chez10);s.floor=level(s.x,s.z);s.root.position.set(s.x,s.floor,s.z);s.root.rotation.set(0,s.turn,0);s.blade.position.set(0,0,0);s.blade.quaternion.identity();s.chez10=null}if(s.model)layDown(s.model,s.type)}for(const s of strays)s.gise=null}
 })
 D.tailler=function*(g,entieres=[]){for(const z of ['torse','brasG','brasD','jambeG','jambeD'])for(const l of platesOf(z).fall){const q=pieceOf({geometry:g},l);yield;coque(q.g,m1.makeTranslation(-q.c.x,-q.c.y,-q.c.z));yield}
  for(const e of entieres)if(e){const q=pieceOf({geometry:e},null);yield;coque(q.g,m1.makeTranslation(-q.c.x,-q.c.y,-q.c.z));yield}}
 const prets=new WeakMap();D.devancer=(p,voir)=>{
  if(R.software||p.outfit!=='armure'||p.light||!p.suit?.isSkinnedMesh)return false;const g=p.suit.geometry,cle=g.uuid+p.worn.heaume.m.geometry.uuid+p.worn.ecu.m.geometry.uuid;let o=prets.get(p);if(o?.cle!==cle)prets.set(p,o={cle,i:0,L:[...['torse','brasG','brasD','jambeG','jambeD'].flatMap(z=>platesOf(z).fall),...['heaume','cimier','ecu'].map(s=>[s])]})
  if(o.i>=o.L.length)return false;if(voir)return true;const l=o.L[o.i++],s=l.length===1&&p.worn[l[0]];const q=pieceOf(s?s.m:p.suit,s?null:l);coque(q.g,m1.makeTranslation(-q.c.x,-q.c.y,-q.c.z));return true
 }
 D.armes=voir=>{if(!R.software&&!wire)for(const s of pads10())if(s.model&&s.model!==s.vue15&&!s.flying&&s.ready<=t&&s.root.visible){if(!voir){s.vue15=s.model;gisante(s)}return true}return false}
 listeners.push(name=>{if(name==='draw'&&!roam?.active&&!a.k&&!b.k&&figurines.pret&&!(typeof stage==='object'&&stage?.t<.12)&&(D.devancer(a,true)||D.devancer(b,true)||D.armes(true))&&(typeof aisance!=='object'||aisance.place(D)))D.devancer(a)||D.devancer(b)||D.armes()})
 if(typeof hints==='object')hints.push(['tas','Un casque ou un écu au sol ? Frappe-le'])
}
//@@ saignee.js
'use strict'
const saignee={on:true,plaies:[],jets:0,taches:0,rend:null}
const G10=13
const coule10={moignon:{jet:7.5,fin:48},bout:{jet:2.6,fin:13},lance:{jet:0,fin:1e9},tronc:{jet:5,fin:40}}
if(!R.software){
 const S=saignee,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),lin10=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]},alea10=(a,b)=>a+(b-a)*Math.random(),rouges10=[lin10(0xc4141f),lin10(0xa90d1a),lin10(0xd8222b)]
 S.glslBruit='float brun10(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}'
 const matiereCoupe=S.matiereCoupe=new T.MeshPhongMaterial({vertexColors:true,specular:0x9a6a66,shininess:70}),coupes=new Map()
 function coupe10(r,peau,o={}){
  const cle=o.cle||r.toFixed(3)+'/'+peau;let g=coupes.get(cle);if(g)return g
  const P=[],K=[],I=[],bord=o.bord||(()=>r),oss=o.os||[[0,0,.385]],p=new T.Color(peau),C=h=>new T.Color(h),lard=C(0xf2b27f),creux=C(0x5a0a14),chair1=C(0x9a1522),chair2=C(0xd63c44),vif=C(0xb3202e),n=o.n||34,faisc=o.faisceaux||5
  const rangs=[[1.03,-.06,p],[1.05,-.022,p.clone().lerp(vif,.28)],[1.03,.002,C(0x8a1420)],[.985,.014,lard],[.93,.015,lard],[.9,.003,creux],[.86,.013,0],[.7,.021,0],[.5,.02,0],[.28,.017,0],[0,.016,0]]
  rangs.forEach(([k,y,c],j)=>{for(let i=0;i<=n;i++){const a=i/n*tau,R0=bord(a),x=k*R0*sin(a),z=k*R0*cos(a);let q=c,Y=y;if(!c){const s=abs(sin(a*faisc/2+.7+.5*k)),f=ease(clamp(s*2.6)),w=k<.55?mix(.75,f,k/.55):f;q=chair1.clone().lerp(chair2,.25+.75*w*(.75+.25*sin(a*3+k*9)));Y-=(1-w)*.012}P.push(x,Y,z);K.push(q.r,q.g,q.b)}})
  for(let j=0;j<rangs.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b,a+1,b+1,b)}
  for(const [x0,z0,k] of oss){const R1=k*r,b0=P.length/3,m=18,L=[[1.16,.008,creux],[1.02,.014,C(0xd8c49c)],[1,.04,C(0xf3e7ca)],[.9,.053,C(0xfffaec)],[.68,.053,C(0xfff6e0)],[.6,.036,C(0xb8505a)],[0,.03,C(0xe79a92)]];L.forEach(([q,y,c])=>{for(let i=0;i<=m;i++){const a=i/m*tau;P.push(x0+q*R1*sin(a),y,z0+q*R1*cos(a));K.push(c.r,c.g,c.b)}});for(let j=0;j<L.length-1;j++)for(let i=0;i<m;i++){const a=b0+j*(m+1)+i,b=a+m+1;I.push(a,a+1,b,a+1,b+1,b)}}
  g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals()
  const N=g.attributes.normal;for(let j=0;j<rangs.length;j++){const a=j*(n+1),b=a+n,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=hypot(x,y,z)||1;for(const i of [a,b])N.setXYZ(i,x/l,y/l,z/l)}
  g.computeBoundingSphere();if(coupes.size>40)coupes.clear();coupes.set(cle,g);return g
 }
 S.coupe=coupe10
 function trancher10(g,y0,sens=1,si=null){
  const A=g.attributes,noms=['position','normal','color','dye','part10','skinIndex','skinWeight'].filter(n=>A[n]),out=noms.map(()=>[]),map=new Map(),I=[],X=g.index,bords=[],n9=X?X.count:A.position.count
  const garde=i=>{let k=map.get(i);if(k===undefined){k=out[0].length/3;map.set(i,k);noms.forEach((n,a)=>{const q=A[n];for(let c=0;c<q.itemSize;c++)out[a].push(q.array[i*q.itemSize+c])})}return k},entre=(i,j)=>{const cle=i<j?i+'_'+j:j+'_'+i;let k=map.get(cle);if(k===undefined){const yi=A.position.getY(i),u=(y0-yi)/(A.position.getY(j)-yi);k=out[0].length/3;map.set(cle,k);noms.forEach((n,a)=>{const q=A[n],s=q.itemSize;for(let c=0;c<s;c++)out[a].push(n==='skinIndex'||n==='skinWeight'?q.array[i*s+c]:mix(q.array[i*s+c],q.array[j*s+c],u))})}return k}
  for(let t9=0;t9<n9;t9+=3){
   const v=[0,1,2].map(k=>X?X.getX(t9+k):t9+k);if(si&&!si(v[0])){I.push(garde(v[0]),garde(v[1]),garde(v[2]));continue}
   const d=v.map(i=>(A.position.getY(i)-y0)*sens<=0),n=d[0]+d[1]+d[2];if(n===3)I.push(garde(v[0]),garde(v[1]),garde(v[2]));else if(n){
    const k=n===1?d.indexOf(true):d.indexOf(false),a=v[k],b=v[(k+1)%3],c=v[(k+2)%3],p=entre(a,b),q=entre(a,c);if(n===1)I.push(garde(a),p,q);else I.push(p,garde(b),garde(c),p,garde(c),q);bords.push(p,q)}
  }
  const o=new T.BufferGeometry();noms.forEach((n,a)=>o.setAttribute(n,n==='skinIndex'?new T.BufferAttribute(new Uint16Array(out[a]),4):new T.Float32BufferAttribute(out[a],A[n].itemSize)));o.setIndex(I);o.computeBoundingSphere()
  const N=48,R9=new Float32Array(N);for(const i of bords){const x=out[0][i*3],z=out[0][i*3+2],k=Math.floor((atan2(x,z)/tau+1)*N)%N;R9[k]=max(R9[k],hypot(x,z))}for(let k=0;k<N;k++)if(!R9[k])for(let e=1;e<N/2;e++){const a=R9[(k+e)%N],b=R9[(k+N-e)%N];if(a||b){R9[k]=a&&b?(a+b)/2:a||b;break}}
  const L=R9.map((q,k)=>(R9[(k+N-1)%N]+2*q+R9[(k+1)%N])/4);return {g:o,bord:a=>{const u=((a/tau*N)%N+N)%N,i=Math.floor(u),f=u-i;return mix(L[i],L[(i+1)%N],f)},moyen:L.reduce((x,y)=>x+y,0)/N}
 }
 S.trancher=trancher10
 const moignons10=new Map(),coupeEn={bras:.58,cuisse:.24},sang10=new T.Color(0x9a1019)
 function moignon10(p,bras,gauche){
  const c=p.skinMat.color.getHex(),nom=bras?'bras':'cuisse',cle=nom+(gauche?'-':'')+c;let o=moignons10.get(cle);if(o)return o
  const y0=coupeEn[nom],q=trancher10(chair(nom,0,gauche),y0),P=q.g.attributes.position,K=q.g.attributes.color,s=p.skinMat.color,B=[sang10.r/max(.004,s.r),sang10.g/max(.004,s.g),sang10.b/max(.004,s.b)]
  if(K)for(let i=0;i<P.count;i++){const a=atan2(P.getX(i),P.getZ(i)),k=clamp((P.getY(i)-(y0-.16-.16*(.5+.5*sin(a*3+1))-.2*max(0,sin(a*5+.4))))/.05)*.95;K.setXYZ(i,mix(K.getX(i),B[0],k),mix(K.getY(i),B[1],k),mix(K.getZ(i),B[2],k))}
  o={g:q.g,coupe:coupe10(q.moyen,c,{bord:q.bord,cle:'m'+cle}),y:(y0-.5)*(bras?.154:.34)};if(moignons10.size>24)moignons10.clear();moignons10.set(cle,o);return o
 }
 S.moignon=moignon10
 const cap0=capOf;capOf=function(p,o,r){
  if(!p.chair)return cap0(p,o,r);const c=p.skinMat.color.getHex();if(o.cap&&o.cap.peau10===c)return o.cap;if(o.cap)o.cap.removeFromParent()
  const q=moignon10(p,!o.leg,o.f<0),g=o.cap=group(o.leg||p.body),m=new T.Mesh(q.coupe,matiereCoupe);g.peau10=c;m.position.y=q.y;g.add(m);g.y10=q.y;return g
 }
 const vetir0=dressLimb;dressLimb=function(p,z){
  vetir0(p,z);if(!p.chair)return;const bras=z.startsWith('bras'),o=(bras?p.hands:p.legs)[z.endsWith('G')?0:1],m=bras?o.upper:o.thigh
  if(o.perdu){m.entier10??=m.geometry;m.geometry=moignon10(p,bras,o.f<0).g}else if(m.entier10){m.geometry=m.entier10;m.entier10=null}
 }
 const matiereChair10=new T.MeshPhongMaterial({vertexColors:true,specular:0}),membres10=new Map(),limb0=limbMesh
 matiereChair10.customProgramCacheKey=()=>'peau';matiereChair10.onBeforeCompile=s=>teint.eclairer(s)
 const souder10=(L,peau,rougir)=>{
  const P=[],N=[],K=[],I=[],c=new T.Color(peau),s=new T.Color(0x8e1019),n3=new T.Matrix3();for(const [g,M] of L){const A=g.attributes,b=P.length/3;n3.getNormalMatrix(M);for(let i=0;i<A.position.count;i++){v1.fromBufferAttribute(A.position,i).applyMatrix4(M);v2.fromBufferAttribute(A.normal,i).applyMatrix3(n3).normalize();P.push(v1.x,v1.y,v1.z);N.push(v2.x,v2.y,v2.z);const k=rougir?.(v1.x,v1.y,v1.z)||0,q=A.color;K.push(mix(c.r*(q?q.getX(i):1),s.r,k),mix(c.g*(q?q.getY(i):1),s.g,k),mix(c.b*(q?q.getZ(i):1),s.b,k))}for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeBoundingSphere();return g}
 S.souder=souder10;S.matiereChair=matiereChair10
 limbMesh=function(p,z){
  if(!p.chair)return limb0(p,z)
  const bras=z.startsWith('bras'),g=z.endsWith('G'),c=p.skinMat.color.getHex(),cle=(bras?'b':'j')+(g?'-':'')+c,haut=bras?.29:.265;let q=membres10.get(cle)
  if(!q){const e=new T.Euler(),M=(y,s=1,rz=0)=>new T.Matrix4().compose(V(0,y,0),new T.Quaternion().setFromEuler(e.set(0,0,rz)),V(1,s,1)),reste=chair(bras?'bras':'cuisse',0,g).clone().applyMatrix4(M(bras?.31:.34,.34,PI)),T9=trancher10(reste,haut),L=[[T9.g,new T.Matrix4()],...bras?[[chair('avant',0,g),M(-.03,.34,PI)],[chair('coude',0,g),M(.14)],[chair('poing',0,g),M(-.24)]]:[[chair('mollet',0,g),M(0,.34,PI)],[chair('genou',0,g),M(.17)],[chair('pied',0,g),M(-.19)]]]
   q=souder10(L,c,(x,y,z)=>{const a=atan2(x,z),h=haut-.03-.05*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-h)/.012)*.94});q.coupe10=coupe10(T9.moyen,c,{bord:T9.bord,cle:'t'+cle});if(membres10.size>24)membres10.clear();membres10.set(cle,q)}
  const m=new T.Mesh(q,matiereChair10),k=new T.Mesh(q.coupe10,matiereCoupe);m.castShadow=true;k.position.y=haut;m.add(k);return m
 }
 const NT=210,A10={};let tn=0,tSale=false
 const geoT=new T.InstancedBufferGeometry();geoT.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));geoT.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));geoT.setIndex([0,1,2,0,2,3]);geoT.instanceCount=0
 for(const n of ['lieu10','fiche10','sens10']){const b=A10[n]=new T.InstancedBufferAttribute(new Float32Array(NT*4),4);b.setUsage(T.DynamicDrawUsage);geoT.setAttribute(n,b)}
 for(let i=0;i<NT;i++)A10.fiche10.array[i*4]=-1e6
 const uT10={value:0},matT=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:110,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
 matT.customProgramCacheKey=()=>'taches10';matT.onBeforeCompile=s=>{
  s.uniforms.uT10=uT10
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 lieu10,fiche10,sens10;uniform float uT10;varying vec2 vQ10,vC10;varying vec4 vF10;varying vec3 vTa10,vTb10;')
   .replace('#include <beginnormal_vertex>','vec3 n10=vec3(sens10.z,sqrt(max(0.,1.-sens10.z*sens10.z-sens10.w*sens10.w)),sens10.w);vec3 objectNormal=n10;')
   .replace('#include <begin_vertex>',`float age10=uT10-fiche10.x,k10=fiche10.w>1.5?1.:.3+.7*(1.-exp(-age10*16.)),c10=cos(sens10.x),s10=sin(sens10.x);
    vec3 b10=normalize(vec3(-s10,0.,-c10)-n10*dot(vec3(-s10,0.,-c10),n10)),a10=cross(b10,n10);float t10=age10<0.||age10>fiche10.y?0.:lieu10.w*k10;
    vec3 transformed=lieu10.xyz+(a10*position.x+b10*position.z*sens10.y)*t10;vQ10=position.xz*vec2(1.,sens10.y);vC10=vec2(sens10.y,max(.02,lieu10.w*k10));vTa10=normalMatrix*a10;vTb10=normalMatrix*b10;vF10=vec4(fiche10.z,fiche10.w,smoothstep(fiche10.y,fiche10.y-5.,age10),smoothstep(9.,34.,age10));`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec2 vQ10,vC10;varying vec4 vF10;varying vec3 vTa10,vTb10;float ep10=0.,net10=1.,pente10=0.;vec2 gr10=vec2(0.);`)
   .replace('#include <color_fragment>',`
   float g=vF10.x,e10=max(1.,vC10.x),d10;bool frottis=vF10.y>2.5,flaque=vF10.y>1.5&&!frottis,larme=vF10.y>.5&&vF10.y<1.5;vec2 q=vQ10;
   if(larme){ // une goutte tombée en marchant : une tête ronde, une queue qui file dans le sens de la marche
    float r1=.40+.05*sin(g*40.),r2=.09,h=max(.12,2.*e10-r1-r2-.42),c=(r1-r2)/h,k=sqrt(max(0.,1.-c*c));vec2 p=vec2(abs(q.x)+.02*sin(q.y*7.+g*30.),e10-.12-r1-q.y);float m=dot(p,vec2(-c,k));
    d10=m<0.?length(p)-r1:m>k*h?length(p-vec2(0.,h))-r2:dot(p,vec2(k,c))-r1;
    for(int i=0;i<3;i++){float f=float(i);d10=min(d10,length(q-vec2(.26*sin(g*53.+f*2.4),-e10+.06+.17*f+.1*fract(g*17.+f*.7)))-.055*(.4+fract(g*29.+f*.61)));}
    gr10=vec2(clamp(q.x*5.,-1.,1.),0.);
   }else if(frottis){ // un corps qui se traîne : une bande large, brossée dans le sens de la marche
    float x=q.x*.5+.5,b1=sin(q.x*19.+g*40.)*.5+.5,b2=sin(q.x*47.+g*90.+sin(q.y*3.+g*9.))*.5+.5;d10=max(abs(q.x)-.60-.05*sin(q.y*4.+g*20.),abs(q.y)-e10+.12+.34*b1*b1+.12*b2);d10=max(d10,.10*(b2*b1-.42)-.02);
   }else{
    float r=length(q),an=atan(q.y,q.x),ond=smoothstep(.02,.40,r),bord=flaque?.66+ond*(.07*sin(an*3.+g*6.)+.045*sin(an*5.+g*17.)+.02*sin(an*8.+g*31.)):.47+ond*(.05*sin(an*3.+g*6.)+.045*sin(an*5.+g*19.));d10=r-bord;gr10=q/max(r,.001);
    for(int i=0;i<5;i++){float f=float(i),a=g*37.+f*1.7+sin(g*91.+f)*.6,R=(flaque?.70:.68)+.17*fract(g*13.+f*.37),e=(flaque?.16:.075)*(.35+fract(g*29.+f*.61));vec2 c5=q-vec2(cos(a),sin(a))*R;float l5=length(c5),b5=l5-e,k5=flaque?.10:.05,h5=clamp(.5+.5*(b5-d10)/k5,0.,1.);d10=mix(b5,d10,h5)-k5*h5*(1.-h5);gr10=mix(c5/max(l5,.001),gr10,h5);}
   }
   float w10=fwidth(d10)*.8+.003,plein10=smoothstep(w10,-w10,d10),halo10=flaque?smoothstep(.15,.0,d10)*.28*smoothstep(1.,.84,max(abs(q.x),abs(q.y))):0.,sec10=vF10.w,raide=flaque?11.:frottis?3.:8.;ep10=1.-exp(-max(0.,-d10)*raide);net10=smoothstep(.034,.010,max(length(dFdx(vQ10)),length(dFdy(vQ10))));pente10=frottis?0.:min(.9,.016*raide/vC10.y*(1.-ep10))*(1.-.75*sec10);
   vec3 c10=mix(mix(vec3(.43,.010,.014),vec3(.235,.0015,.006),ep10),vec3(.115,.014,.010),sec10*.8);diffuseColor.rgb=mix(vec3(.17,.045,.025),c10,plein10);diffuseColor.a=max(plein10*mix(frottis?.86:.98,.80,sec10),halo10)*vF10.z;if(diffuseColor.a<.01)discard;`)
   .replace('#include <specularmap_fragment>','#include <specularmap_fragment>\nspecularStrength=plein10*(1.-.85*sec10)*(.022+(frottis?0.:.5*net10*smoothstep(.03,.22,pente10)));')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+pente10*net10*(gr10.x*vTa10+gr10.y*vTb10));')
   .replace('#include <opaque_fragment>','{float f=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),5.);outgoingLight+=vec3(.60,.55,.55)*f*.16*plein10*(1.-sec10);}\n#include <opaque_fragment>')
 }
 const nappe10=S.maillage=new T.Mesh(geoT,matT);nappe10.frustumCulled=false;nappe10.receiveShadow=true;nappe10.renderOrder=-.5;nappe10.visible=false;world.add(nappe10)
 function tache10(x,z,taille,{genre=0,h=Math.random()*tau,etire=1,vie=34,delai=0,y}={}){
  if(hypot(x,z)>20.4)return -1;let i=tn++%NT;if(A10.fiche10.array[i*4+3]===2&&t-A10.fiche10.array[i*4]<40)i=tn++%NT
  const Y=y??level(x,z),[rx,rz]=groundTilt(x,z);A10.lieu10.array.set([x,Y+.013,z,taille],i*4);A10.fiche10.array.set([t+delai,vie,Math.random(),genre],i*4);A10.sens10.array.set([h,etire,rx||rz?-sin(rz):0,rx||rz?sin(rx)*cos(rz):0],i*4);if(genre===2){ancre10.set([x,z,Y],i*3);caler10(i,taille)}tSale=true;S.taches=min(NT,tn);return i
 }
 S.tache=tache10
 const ancre10=new Float32Array(NT*3)
 function caler10(i,taille){
  const A=A10.lieu10.array,N9=A10.sens10.array,b=i*4,nx=N9[b+2],nz=N9[b+3],ny=sqrt(max(.2,1-nx*nx-nz*nz));let x=ancre10[i*3],z=ancre10[i*3+1],r=taille;const Y=ancre10[i*3+2],plan=(X,Z)=>Y-(nx*(X-ancre10[i*3])+nz*(Z-ancre10[i*3+1]))/ny
  for(let k=0;k<4;k++){let px=0,pz=0,n=0;for(let a=0;a<10;a++){const h=a*tau/10,c=sin(h),s=cos(h);for(const q of [.45,.80]){const X=x+c*r*q,Z=z+s*r*q;if(abs(level(X,Z)-plan(X,Z))>.022){px-=c*(1.05-q);pz-=s*(1.05-q);n++;break}}}if(!n)break;const l=hypot(px,pz);if(l<.05){r*=.7;continue}x+=px/l*r*.30;z+=pz/l*r*.30;r*=.93}
  A[b]=x;A[b+2]=z;A[b+1]=plan(x,z)+.013;A[b+3]=r;tSale=true
 }
 const grossir10=(i,taille)=>{if(A10.fiche10.array[i*4+3]===2)caler10(i,taille);else{A10.lieu10.array[i*4+3]=taille;tSale=true}}
 const chute10=(x,y,z,vx,vy,vz)=>{let h=level(x,z),T0=0;for(let k=0;k<2;k++){T0=(vy+sqrt(max(0,vy*vy+2*G10*max(.01,y-h))))/G10;h=level(x+vx*T0,z+vz*T0)}return T0}
 function goutte10(x,y,z,vx,vy,vz,taille,{marque=1,etire=0}={}){
  const T0=chute10(x,y,z,vx,vy,vz),v=hypot(vx,vz);fumees.grain?.(12,x,y,z,taille,1,T0,vx,vy,vz,rouges10[Math.random()*3|0])
  if(Math.random()<marque)tache10(x+vx*T0,z+vz*T0,taille*alea10(1.5,2.5)*(1+.25*min(2,v)),{delai:T0,h:v>.4?atan2(-vx,-vz):Math.random()*tau,etire:1+min(1.4,etire+v*.22),genre:v>1.5||etire>.5?1:0,vie:alea10(24,38)})
 }
 S.goutte=goutte10
 function gicler10(x,y,z,h,{n=12,v=3.1,ouvert=1.7,haut=2.2,taille=.034}={}){for(let i=0;i<n;i++){const a=h+(Math.random()-.5)*ouvert,s=v*alea10(.25,1);goutte10(x,y+alea10(-.05,.05),z,-sin(a)*s,alea10(.3,1)*haut,-cos(a)*s,taille*alea10(.55,1.35),{marque:.75})}}
 S.gicler=gicler10
 {const eclat0=burst;burst=(p,h,kind,y=1.26)=>{if(kind!=='blood'||!gore||!fumees.grain||!S.on)return eclat0(p,h,kind,y);gicler10(p.x+.36*sin(h),(p.floor||0)+y,p.z+.36*cos(h),h,{n:13});fight.remue?.('goutte',p)||foley(620,170,.08,.1)}}
 const NJ=5,NP=42,NS=7,Jv=NJ*NP*7*NS,geoJ=new T.BufferGeometry(),posJ=new Float32Array(Jv*3),norJ=new Float32Array(Jv*3),idxJ=new Uint16Array(NJ*NP*7*(NS-1)*6);geoJ.setAttribute('position',new T.BufferAttribute(posJ,3).setUsage(T.DynamicDrawUsage));geoJ.setAttribute('normal',new T.BufferAttribute(norJ,3).setUsage(T.DynamicDrawUsage));geoJ.setIndex(new T.BufferAttribute(idxJ,1).setUsage(T.DynamicDrawUsage));geoJ.setDrawRange(0,0)
 const matJ=new T.MeshPhongMaterial({color:0xcf1a25,emissive:0x2c0003,specular:0xffe8e4,shininess:120,transparent:true})
 matJ.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW10;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW10=position;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW10;'+S.glslBruit)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {float f=abs(dot(normal,normalize(vViewPosition))),n=brun10(vW10*52.)*.62+brun10(vW10*131.)*.38,q=f-.06-.52*n*n-.10*n,bord=clamp(q/clamp(fwidth(q),.004,.25)+.5,0.,1.);if(bord<.02)discard;
    float e=smoothstep(.12,.85,f-.25*n);diffuseColor.rgb=mix(vec3(.66,.030,.036),vec3(.34,.004,.010),e*.75+.25*n);diffuseColor.a=mix(.58,.96,e)*bord;normal=normalize(normal+.38*(vec3(brun10(vW10*70.+3.),brun10(vW10*70.+9.),.5)-.5));}`)
 }
 const tubes10=new T.Mesh(geoJ,matJ);tubes10.renderOrder=.5;S.tubes=tubes10;tubes10.frustumCulled=false;tubes10.visible=false;world.add(tubes10)
 const battre10=(age,duree)=>{const b=age*1.65%1,A=Math.exp(-age*2.4/duree);return [A,b]}
 function ouLa10(o){
  const n=o.noeud;n.updateWorldMatrix(true,false);v1.set(0,o.y,0).applyMatrix4(n.matrixWorld);v2.set(0,1,0).transformDirection(n.matrixWorld);return o
 }
 function jaillir10(o,d,vx,vz){
  const c=coule10[o.quoi],age=t-o.ne;if(age>c.jet){o.trou=true;return}
  o.reste=(o.reste||0)+d;while(o.reste>.02){o.reste-=.02
   const [A,b]=battre10(age-o.reste,c.jet),f=A*(.24+.95*Math.exp(-2.5*b));if(f<.07||b>.87){o.trou=true;continue}
   const F=o.force||1,w=.10*sin(age*3.1)+.05*sin(age*7.7),vit=(1.15+2.5*sqrt(A)*Math.exp(-1.35*b))*F*(age<.45?1.2:1)
   let dx=v2.x+w*v2.z,dy=v2.y*.35+o.leve,dz=v2.z-w*v2.x;if(o.dehors){dx+=o.dehors[0]*.9;dz+=o.dehors[1]*.9}const l=hypot(dx,dy,dz)||1,X=vit*dx/l+vx*.8,Y=vit*dy/l,Z=vit*dz/l+vz*.8,T0=chute10(v1.x,v1.y,v1.z,X,Y,Z)
   o.P.unshift({x:v1.x,y:v1.y,z:v1.z,X,Y,Z,t:t-o.reste,T0,r:(.012+.021*sqrt(f))*sqrt(F),n:Math.random(),trou:!!o.trou});o.trou=false;if(o.P.length>NP)o.P.pop()
   if(Math.random()<.46*F)goutte10(v1.x,v1.y,v1.z,X*alea10(.55,1.1)+alea10(-.55,.55),Y+alea10(-.4,.7),Z*alea10(.55,1.1)+alea10(-.55,.55),alea10(.008,.024),{marque:.3})
  }
 }
 function tomber10(o){
  for(let i=o.P.length-1;i>=0;i--){const q=o.P[i];if(t<q.t+q.T0)break;o.P.pop();const x=q.x+q.X*q.T0,z=q.z+q.Z*q.T0,u=o.sol
   if(u&&hypot(u.x-x,u.z-z)<.16+u.r*.5&&t-u.t<.8){u.v+=q.r;u.r=min(.34,.05+.30*sqrt(u.v));u.t=t;grossir10(u.i,u.r)}else{const r=.05+.3*sqrt(q.r);o.sol={x,z,r,v:q.r,t,i:tache10(x,z,r,{genre:2,vie:42})}}
   if(Math.random()<.28)goutte10(x,level(x,z)+.03,z,alea10(-1,1)+q.X*.2,alea10(.7,1.7),alea10(-1,1)+q.Z*.2,alea10(.012,.022),{marque:.8})}
 }
 const rondC=Array.from({length:NS},(_,q)=>cos(q/(NS-1)*tau)),rondS=Array.from({length:NS},(_,q)=>sin(q/(NS-1)*tau)),brins10=[[.74,0,2,17,0,9],[.46,1,2,27,2.2,.46],[.34,1.25,2,34,4.4,.34]]
 function tisser10(){
  let nv=0,ni=0,k=0;for(const o of S.plaies){if(!o.P?.length||k>=NJ)continue;k++;const L=o.P,n=L.length;let i=0
   while(i<n){let j=i;while(j<n-1&&!L[j].trou)j++;const colle=i===0&&t-L[0].t<.05
    if(j>i)for(const [part,ecart,SUB,freq,dep,finB] of brins10){const tot=(j-i)*SUB+1;for(let m9=0;m9<tot;m9++){
     const a=L[i+(m9/SUB|0)],b=L[min(j,i+(m9/SUB|0)+1)],u=m9%SUB/SUB,w=1-u,te=a.t*w+b.t*u,s=min(t-te,a.T0*w+b.T0*u),X=a.X*w+b.X*u,Y=a.Y*w+b.Y*u,Z=a.Z*w+b.Z*u,r0=(a.r*w+b.r*u)*clamp((finB-s)*9);if(s>finB+.03)break;let x=a.x*w+b.x*u+X*s,y=a.y*w+b.y*u+Y*s-.5*G10*s*s,z=a.z*w+b.z*u+Z*s
     const vy=Y-G10*s,l=hypot(X,vy,Z)||1,tx=X/l,ty=vy/l,tz=Z/l;let ax=-tz,az=tx,al=hypot(ax,az);if(al<.05){ax=1;az=0;al=1}ax/=al;az/=al
     const bx=ty*az,by=tz*ax-tx*az,bz=-ty*ax,h9=te*31+dep+2.6*s,ec=ecart*r0*(.42+3.4*s)*(1+.35*sin(te*19+dep)),c9=cos(h9)*ec,s9=sin(h9)*ec;x+=ax*c9+bx*s9;y+=by*s9;z+=az*c9+bz*s9
     const tete=min(1,(tot-1-m9)/4),queue=colle?1:min(1,m9/6),perle=.5+.5*cos(tau*(te*freq+.3*sin(te*8.3+dep))),def=ease(clamp((s-.02)/(ecart?.16:.24)))
     const r=r0*part*sqrt(clamp(hypot(X,Y,Z)/l,.4,1.1))*sqrt(max(0,1-(1-tete)*(1-tete)))*queue*(1+.22*sin(te*83+dep*3))*max(0,mix(1,1.8*perle-.34,def)),base=nv
     for(let q=0;q<NS;q++){const c=rondC[q],e=rondS[q],nx=ax*c+bx*e,ny=by*e,nz=az*c+bz*e,B=nv*3;posJ[B]=x+nx*r;posJ[B+1]=y+ny*r;posJ[B+2]=z+nz*r;norJ[B]=nx;norJ[B+1]=ny;norJ[B+2]=nz;nv++}
     if(m9)for(let q=0;q<NS-1;q++){const A=base-NS+q,B=base+q;idxJ[ni++]=A;idxJ[ni++]=B;idxJ[ni++]=A+1;idxJ[ni++]=A+1;idxJ[ni++]=B;idxJ[ni++]=B+1}
    }}
    i=j+1}}
  geoJ.setDrawRange(0,ni);tubes10.visible=ni>0;S.jets=k;if(ni)for(const a of [geoJ.attributes.position,geoJ.attributes.normal,geoJ.index])a.needsUpdate=true
 }
 function perler10(o,d,vx,vz){
  const c=coule10[o.quoi],age=t-o.ne;if(age>c.fin)return false
  const v=hypot(vx,vz),debit=o.quoi==='lance'?1.5:mix(6.5,.7,ease(age/(c.fin*.62)))*(o.force||1);o.goutte=(o.goutte||0)+debit*d;o.arret=v<.35?(o.arret||0)+d:0
  const loin=o.x9===undefined?9:hypot(v1.x-o.x9,v1.z-o.z9);if(v>.5&&loin>(o.pas9||.3)&&age<c.fin*.8){o.x9=v1.x;o.z9=v1.z;o.goutte=0;o.pas9=alea10(.14,.46);const gros=Math.random();goutte10(v1.x+alea10(-.09,.09),v1.y-.03,v1.z+alea10(-.09,.09),vx*.6,-.1,vz*.6,mix(.013,.038,gros*gros)*mix(1.25,.75,age/c.fin),{etire:min(1.3,v*.3)})}
  if(o.goutte>1){o.goutte-=1;goutte10(v1.x+alea10(-.05,.05),v1.y-.04,v1.z+alea10(-.05,.05),vx*.7+alea10(-.12,.12),-.05,vz*.7+alea10(-.12,.12),alea10(.016,.026),{marque:o.flaque?.15:.9})}
  if(o.arret>.35){const F=o.flaque;if(!F||hypot(F.x-v1.x,F.z-v1.z)>.5+F.r*.4){const r=.05;o.flaque={x:v1.x,z:v1.z,v:.02,r,i:tache10(v1.x,v1.z,r,{genre:2,vie:60})}}else if(F.v<1){F.v+=d*debit*(o.quoi==='bout'?.028:.021);const r=min(o.quoi==='bout'?.42:.62,.05+.6*sqrt(F.v));if(r-F.r>.004){F.r=r;grossir10(F.i,r)}}}else if(v>.8)o.flaque=null
  return true
 }
 function ouvrir10(o){if(!gore||!S.on)return null;const q={ne:t,P:[],leve:.5,...o};S.plaies.push(q);if(S.plaies.length>10)S.plaies.shift();return q}
 S.ouvrir=ouvrir10
 const effacer10=(si=()=>true)=>{for(let i=S.plaies.length-1;i>=0;i--)if(si(S.plaies[i]))S.plaies.splice(i,1)},tout10=()=>{effacer10();for(let i=0;i<NT;i++)A10.fiche10.array[i*4]=-1e6;tn=0;S.taches=S.jets=0;tSale=true;geoJ.setDrawRange(0,0);tubes10.visible=nappe10.visible=false}
 S.vider=tout10
 const NF=8,filets10=p=>p.filets10??={value:Array.from({length:NF},()=>new T.Vector4(0,0,0,0)),L:[],u:{value:0},eclat:{value:new T.Vector2()}}
 S.filets=filets10
 S.glsl=`uniform vec4 filets10[${NF}];uniform vec2 eclat10;
  ${S.glslBruit}
  vec2 couler10(float piece,vec3 P){
   vec2 k=vec2(0.);float a=atan(P.x,-P.z),R=length(P.xz),cote=0.,bas=0.;bool tronc=piece<.5||piece>18.5&&piece<19.5;
   if(!tronc){if(piece<10.5||piece>18.5)return k;float n=piece-11.;cote=mod(n,2.)<.5?-1.:1.;bas=n<1.5?.20:n<3.5?.44:n<5.5?.56:.86;}
   for(int i=0;i<${NF};i++){vec4 f=filets10[i];if(f.z<=0.)continue;if(!tronc&&sign(f.x)!=cote)continue;
    float s=tronc?f.y-P.y:f.y+bas-P.y,g=f.w;if(s<-.02||s>f.z+.03)continue;
    float d=a-f.x;d-=6.2831853*floor(d/6.2831853+.5);float x=abs(R*d+.020*sin(s*13.+g*20.)+.010*sin(s*29.+g*50.)),l=(.013+.012*fract(g*7.))*(1.+.35*sin(s*17.+g*30.))*mix(1.25,.85,clamp(s/max(.1,f.z),0.,1.));
    float bout=s-f.z;l+=.009*exp(-bout*bout*900.);if(bout>0.)l*=sqrt(max(0.,1.-bout*bout*1400.));if(s<0.)l*=1.+s*40.;
    float u=1.-x/max(.001,l);if(u>0.)k=max(k,vec2(smoothstep(0.,.22,u),sqrt(u)));}
   return k;}`
 const patine10=m=>{
  if(m.userData.filets10)return;m.userData.filets10=true;const avant=m.onBeforeCompile,F=m.userData.porteur10
  m.onBeforeCompile=s=>{avant(s);s.uniforms.filets10=F;s.uniforms.eclat10=F.eclat
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nfloat ep10=0.;'+S.glsl)
    .replace('#include <specularmap_fragment>',`{vec2 k=couler10(floor(vScar.x+.5),vRest);
     // Autour du moignon, l'épaule et le flanc sont trempés.
     if(eclat10.x+eclat10.y>.01){float c=vScar.x<.5||vScar.x>18.5&&vScar.x<19.5?(vRest.x<0.?eclat10.x:eclat10.y)*smoothstep(.16,.36,abs(vRest.x))*smoothstep(.12,.36,vRest.y):vScar.x<2.5?(vScar.x<1.5?eclat10.x:eclat10.y)*smoothstep(.10,-.10,vRest.y):0.;if(c>.01){float n=brun10(vRest*9.+3.)*.55+brun10(vRest*24.)*.3+brun10(vRest*61.)*.15,l=.78-.34*c,q=smoothstep(l,l+.02,n);k=max(k,vec2(q,q*smoothstep(l,l+.14,n)*.8));}}
     if(k.x>.003){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.40,.006,.012),vec3(.24,.001,.006),k.y),k.x);gloss=mix(gloss,.34,k.x);ep10=k.y*k.x;}}
     #include <specularmap_fragment>`)
    .replace('#include <emissivemap_fragment>','if(ep10>.001){vec2 dh=vec2(dFdx(ep10),dFdy(ep10))*.011;vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}\n#include <emissivemap_fragment>')}
  const cle=m.customProgramCacheKey();m.customProgramCacheKey=()=>cle+'+filets';m.needsUpdate=true
 }
 const tremper10=p=>{if(!p.cloak||p.trempe10)return;p.trempe10=true;p.cloak.userData.porteur10=filets10(p);patine10(p.cloak)}
 for(const p of fighters)tremper10(p)
 {const naitre=fighter;fighter=function(...r){const p=naitre(...r);if(!r[1]||r[1]===1)tremper10(p);return p}}
 function couler10(p,z){
  const F=filets10(p),g=z.endsWith('G')?-1:1;if(z.startsWith('bras')){F.eclat.value[g<0?'x':'y']=.35;for(const [a,y,l] of [[1.05,.42,1.15],[1.5,.4,1.7],[1.95,.44,.95],[2.4,.4,.7]])F.L.push({a:g*(a+alea10(-.1,.1)),y:y+alea10(-.03,.03),l:l*alea10(.75,1.15),v:alea10(.22,.5),n:t+alea10(.15,.9),g:Math.random()})}
  else F.L.push({a:g*1.2,y:-.02,l:.24,v:.2,n:t+.2,g:Math.random()},{a:g*1.9,y:-.04,l:.2,v:.2,n:t+.5,g:Math.random()})
  while(F.L.length>NF)F.L.shift()
 }
 S.couler=couler10
 const descendre10=(p,d)=>{const F=p.filets10;if(!F?.L.length&&!F?.eclat.value.x&&!F?.eclat.value.y)return;for(let i=0;i<NF;i++){const f=F.L[i],w=F.value[i];if(!f||!gore){w.set(0,0,0,0);continue}const u=max(0,t-f.n);w.set(f.a,f.y,u?f.l*(1-Math.exp(-u*f.v/f.l*1.6)):0,f.g)}for(const [k,z] of [['x','brasG'],['y','brasD']])if(F.eclat.value[k]>0)F.eclat.value[k]=gore&&p.corps?.perdu.has(z)?min(1,F.eclat.value[k]+.48*d):0}
 const secher10=p=>{const F=p.filets10;if(!F)return;F.L.length=0;for(const w of F.value)w.set(0,0,0,0);F.eclat.value.set(0,0)}
 const avant10=new WeakMap()
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){tout10();for(const p of fighters)secher10(p)}
  else if(name==='mend'){effacer10(o=>o.p===e.p);secher10(e.p)}
  else if(name==='gore'){if(!e.on){tout10();for(const p of fighters)secher10(p)}else for(const p of fighters)if(p.corps)for(const z of p.corps.perdu)couler10(p,z)}
  else if(name==='lost'&&gore){
   const {p,z}=e,bras=z.startsWith('bras'),o=(bras?p.hands:p.legs)[z.endsWith('G')?0:1],f=signOf(z);if(o.cap){const c=[f*cos(p.h),-f*sin(p.h)];ouvrir10({p,noeud:o.cap,y:.02+(o.cap.y10||0),quoi:'moignon',leve:bras?.75:.35,dehors:bras?c:[sin(p.h)*.6+c[0]*.35,cos(p.h)*.6+c[1]*.35]})}
   couler10(p,z);const m=[...heap].reverse().find(x=>x.kind==='membre'&&x.owner===p);if(m)ouvrir10({p,o:m,noeud:m.g,y:bras?.30:.275,quoi:'bout',leve:.1,force:.7})
   if(!fight.remue?.('tranche',p)){foley(900,120,.24,.34);foley(300,90,.3,.2)}
  }
  else if(name==='bleed'){effacer10(o=>o.quoi==='lance'&&o.p===e.p);if(e.on)ouvrir10({p:e.p,noeud:e.p.body,y:.32,quoi:'lance'})}
  else if(name==='drip'&&gore){const {p,z}=e,s=z.endsWith('G')?-1:z.endsWith('D')?1:.3;gicler10(p.x-.32*sin(p.h)+.3*s*cos(p.h),p.floor+(places[z]?.y??1.2),p.z-.32*cos(p.h)-.3*s*sin(p.h),p.h,{n:7,v:1.1,haut:1.1,taille:.03})}
  else if(name==='ploc'&&gore){const P=e.o.g.position;gicler10(P.x,P.y,P.z,Math.random()*tau,{n:Math.round(3+5*e.force),v:1.6,ouvert:tau,haut:1.4,taille:.022})}
  else if(name==='tick'){
   uT10.value=t;for(let i=S.plaies.length-1;i>=0;i--){const o=S.plaies[i];if(o.o&&!heap.includes(o.o)){S.plaies.splice(i,1);continue}if(o.noeud.visible===false&&o.quoi==='moignon'){S.plaies.splice(i,1);continue}
    ouLa10(o);const q=o.o?o.o.g.position:o.p,w=avant10.get(o),vx=w?clamp((q.x-w.x)/e.d,-14,14):0,vz=w?clamp((q.z-w.z)/e.d,-14,14):0;avant10.set(o,{x:q.x,z:q.z})
    if(o.o)o.leve=.12;if(o.dehors&&o.p&&!o.o){const f=o.noeud===o.p.hands[0].cap||o.noeud===o.p.legs[0].cap?-1:1,bras=o.noeud.parent===o.p.body;o.dehors[0]=bras?f*cos(o.p.root.rotation.y):.6*sin(o.p.root.rotation.y)+.35*f*cos(o.p.root.rotation.y);o.dehors[1]=bras?-f*sin(o.p.root.rotation.y):.6*cos(o.p.root.rotation.y)-.35*f*sin(o.p.root.rotation.y)}
    if(coule10[o.quoi].jet)jaillir10(o,e.d,vx,vz);const reste=perler10(o,e.d,vx,vz);if(!reste&&!o.P.length)S.plaies.splice(i,1)}
   for(const o of S.plaies)if(o.P.length)tomber10(o);for(const p of fighters)descendre10(p,e.d)
  }
  else if(name==='draw'){
   if(tSale){for(const k in A10)A10[k].needsUpdate=true;tSale=false;geoT.instanceCount=S.taches;nappe10.visible=S.taches>0&&!roam?.active}
   if(S.plaies.length||geoJ.drawRange.count)tisser10()
  }
 })
 if(typeof aisance==='object')aisance.figurants.push(()=>{const g=new T.Group();g.add(new T.Mesh(coupe10(.13,0x9a5430),matiereCoupe),new T.Mesh(coupe10(.13,0x9a5430),matiereChair10));for(const m of g.children)m.castShadow=true;return g})
 S.rend=()=>({plaies:S.plaies.length,taches:S.taches,jets:S.jets,facettes:geoJ.drawRange.count/3+2*S.taches})
}
//@@ agonie.js
'use strict'
const agonie={on:true,part:[.3,.55,.8],grace:5.4,assaut:5.6,suspens:0,dernier:'',conseil:null}
const agonise=p=>p.k==='agonie'
{
 const G=agonie,{repere,ici,vers,tourne,duCorps,bascule,cote9:cote10,doux:doux10,pointes}=empoigne.outils,v1=V(),v2=V(),v3=V(),vD=V(),vE=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),alea10=(a,b)=>a+(b-a)*Math.random()
 const dire=(p,moi,lui,d)=>say(p===a?moi:lui,d)
 function penchants(p){
  const c=coeur(p),n=armsLeft(p),jambe=!!p.corps?.jambe,arme=p.armed
  const P={rampe:max(0,(1-c)*1.1+(jambe?1.2:.1)-(n?0:.7)),supplie:n?(1-c)*1.25+(n<2?.3:0):0,genoux:.45+.55*c+(arme?.3:0)+(n?0:.9),assaut:jambe||!n||!arme?0:max(0,c*1.55-.25)}
  if(P[G.dernier])P[G.dernier]*=.4;return P
 }
 G.penchants=penchants
 function choisir(p){const P=penchants(p);let s=0;for(const k in P)s+=P[k];let r=Math.random()*s;for(const k in P)if((r-=P[k])<=0&&P[k])return k;return 'genoux'}
 {const s0=fight.soak;fight.soak=(p,q,kind,spot,full)=>{p.fatal10={q,kind,spot,geste:q.k==='hit'?q.geste:null,weapon:q.weapon,full,t};return s0?s0(p,q,kind,spot,full):full}}
 const seul=p=>bot&&!wire&&p===b&&!fight.melee&&!roam?.active&&!(typeof school!=='undefined'&&school)
 function peut(p){
  if(!G.on||R.software||!souffle.on||!seul(p)||p.agonie||p.air||!a.hp||a.k==='fall'||p.sous||p.monte||p.k==='held'||p.k==='hold')return false
  if(G.net?.(p))return false
  const f=p.fatal10,net=f&&f.t===t&&(f.geste==='appuye'||f.geste==='plongeant'||f.weapon==='hammer'||f.kind==='barrel'||f.kind==='slam');if(G.force)return true
  return Math.random()<G.part[p.corps?.perdu.size?2:p.corps?.fer.torse<=0?1:0]*(net?.45:1)
 }
 {const r0=fight.rise;fight.rise=p=>{if(r0?.(p))return true;if(!peut(p))return false;p.hp=1;entamer(p,G.force||choisir(p));return true}}
 function entamer(p,quoi){
  G.dernier=quoi;p.agonie={quoi,phase:'attente',pose:'',i:0,ne:t,t:0,graine:Math.random()*9,peur:0,patience:0,phi:0,res:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0}
  p.repli=null;p.rompt=0;p.wait=9;p.quest9=null;p.carry&&drop(p);signal('agonie',{p,quoi})
 }
 G.entamer=entamer
 const suites10={rampe:[['plie',.62],['quatre',1.05],['rampe',99]],supplie:[['plie',.5],['supplie',99]],genoux:[['genoux',99]]}
 function tomber(p,sol){
  const A=p.agonie;p.initialHeading=p.h;Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null})
  A.pares=A.quoi==='genoux'&&!A.epuise&&armsLeft(p)&&(p.armed||hasShield(p))?1:0;A.bloc=0;A.pareA=-9;A.perd=null
  if(A.quoi==='assaut')A.quoi='genoux';A.L=[...(sol?[['assis',.95]]:[]),...suites10[A.quoi]];A.phase='vit';A.i=0;A.pose=A.L[0][0];A.reste=A.L[0][1];A.passe=sol?.42:.36;A.ne=t;A.t=0
  if(A.quoi!=='genoux'){lacher10(p);if(hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
  nuage(p,.7);if(!fight.remue?.('monte',p)){foley(280,80,.16,.26);tone(110,52,.2,'triangle',.16)};A.annonce=0
 }
 function lacher10(p,f=1){
  if(!p.armed)return;const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.2)?.flying,c=cos(p.h),n=sin(p.h);if(!o?.w)return
  o.v.set(s*c*1.5*f-n*.5,.5*f*f,-s*n*1.5*f-c*.5);v1.set(0,0,-1).applyQuaternion(o.q);v2.set(s*c*.8-n*.6,-.3,-s*n*.8-c*.6).normalize();o.w.crossVectors(v1,v2).multiplyScalar(4.6*f)
 }
 const nuage=(p,f)=>{if(typeof fumees==='object')for(const s of [-1,1])fumees.poussiere?.(p.x+s*.24*cos(p.h),p.floor,p.z-s*.24*sin(p.h),{n:3,v:.9,taille:.26*f+.1,force:.4,haut:.4})}
 const gemir=(p,f=1)=>{if(audioOn?.()){const g=.92+.16*Math.random();tone(172*g,118*g,.24,'triangle',.05*f);foley(620,300,.22,.05*f)}}
 const mots10={rampe:'Il rampe, il fuit',supplie:'Il demande grâce',genoux:'Un genou à terre, il tient encore'}
 function vivre(p,d){
  const A=p.agonie,q=other(p),L=dist(p,q),frappe=q.k==='hit'||q.k==='rush'||q.k==='kick'||q.k==='throw';A.t+=d;A.res+=d*(3.7+2.4*A.peur);A.peur=mix(A.peur,frappe&&L<3.6?1:L<2.7?.55:L<4?.2:0,min(1,d*7))
  if((A.reste-=d)<=0&&A.i<A.L.length-1){A.i++;A.pose=A.L[A.i][0];A.reste=A.L[A.i][1];A.passe=A.pose==='rampe'?.5:.42;A.pris[0]=A.pris[1]=false;if(A.pose==='quatre')nuage(p,.6)}
  if(!A.annonce&&A.t>.35){A.annonce=1;say(mots10[A.quoi],1.5);gemir(p)}else if(A.annonce===1&&A.t>2){A.annonce=2;say('Achève-le, ou laisse-lui la vie',2.6)}
  if((A.plainte=(A.plainte??1.4)-d)<0){A.plainte=alea10(1.6,3);gemir(p,.7)}
  if(A.pose==='quatre'){A.cap=versOu(p,q);p.h+=clamp(angleDiff(A.cap,p.h),-3.1*d,3.1*d)}
  else if(A.pose==='rampe')ramper(p,q,d)
  else{
   p.h+=clamp(angleDiff(angle(p,q),p.h),-1.5*d,1.5*d);garder10(p,q,L,d);if(A.pose==='supplie'&&L<2.3&&A.t>1.3)glisser10(p,angle(p,q)+PI,.55*d*ease((2.3-L)/.5))
  }
  if(A.i===A.L.length-1)A.temps=(A.temps||0)+d;if(A.temps>.6&&q.hp>0){A.patience=frappe?max(0,A.patience-d*2.5):A.patience+=d*(L>3.3?1.7:1);if(A.patience>G.grace||A.temps>12||(A.trainee>5.2&&A.pose==='rampe'))epargner(p)}
 }
 function versOu(p,q){const h=angle(p,q),w=typeof issue==='function'?issue(p,q,h):null;let c=w??h+PI,m=1.1;for(let k=0;k<4;k++){const g=gateAngle+k*PI/2,x=radius*sin(g),z=radius*cos(g),e=atan2(p.x-x,p.z-z),D=abs(angleDiff(e,h+PI));if(D<m){m=D;c=e}}
  const A=p.agonie,D=portee10(p)+.45,r=A.voie??c;let sur=null;m=9;for(let k=-6;k<=6;k++){const e=abs(angleDiff(c+k*.3,r))+.09*abs(k);if(e<m&&!marche10(p,c+k*.3,D)){m=e;sur=c+k*.3}}
  A.voie=sur===c?null:sur;return sur??c}
 const portee10=p=>p.agonie?.tronc?.62:/quatre|rampe/.test(p.agonie?.pose)?.95:.44
 const tonneau10=(p,x,z)=>barrels.some(o=>{const l=hypot(o.x-x,o.z-z);return o.state==='ground'&&l<.95&&l<hypot(o.x-p.x,o.z-p.z)})
 const marche10=(p,h,loin)=>{const s=sin(h),c=cos(h),y=(k,x=0)=>level(p.x-k*s+x*c,p.z-k*c-x*s);let a=y(0),b=y(.22)
  for(let k=.44;k<loin+.1;k+=.22){const n=y(k);if(abs(n-2*b+a)>.05||abs(n-a)>.235)return true;a=b;b=n}
  return loin>.5&&(abs(y(loin,.42)+y(loin,-.42)-2*y(loin))>.07||hypot(p.x-loin*s,p.z-loin*c)>radius||tonneau10(p,p.x-.3*s,p.z-.3*c)||tonneau10(p,p.x-(loin-.2)*s,p.z-(loin-.2)*c))}
 function glisser10(p,h,l){const x=p.x-sin(h)*l,z=p.z-cos(h)*l;if(hypot(x,z)>radius-.5||marche10(p,h,portee10(p))||tonneau10(p,x,z))return false;p.x=x;p.z=z;p.floor=level(x,z);return true}
 function ramper(p,q,d){
  const A=p.agonie,tronc=!!A.tronc;A.phi+=d*(tronc?.82:.74);if((A.vers=(A.vers||0)-d)<0){A.vers=.6;A.cap=versOu(p,q)}
  p.h+=clamp(angleDiff(A.cap,p.h),-(A.coince?1.8:.7)*d,(A.coince?1.8:.7)*d);const pousse=abs(sin(tau*A.phi)),v=(tronc?.74:.78)*(.15+1.2*pousse)*pousse
  if(glisser10(p,p.h,v*d)){A.trainee+=v*d;A.trace+=v*d;A.coince=0}else if((A.coince=(A.coince||0)+d)>.5&&!tronc&&armsLeft(p)&&A.phase==='vit'){
   A.quoi='supplie';A.L=[['quatre',.7],['supplie',99]];A.i=0;A.pose='quatre';A.reste=.7;A.coince=0;A.passe=.4;return}
  if(A.trace>.15){A.trace=0;const s=sin(p.h),c=cos(p.h),k=tronc?.55:.3;if(gore)saignee.tache?.(p.x+k*s+alea10(-.05,.05),p.z+k*c+alea10(-.05,.05),tronc?.36:.27,{genre:3,h:p.h+alea10(-.08,.08),etire:1.25,vie:70});if(Math.random()<.5&&typeof fumees==='object')fumees.poussiere?.(p.x+.5*s,p.floor,p.z+.5*c,{n:1,v:.5,taille:.24,force:.3,haut:.3});foley(420,160,.12,.05)}
 }
 function clore(duree){G.suspens=t+duree;closing=.95;cancelAim()}
 G.clore=clore
 function epargner(p){
  const A=p.agonie,q=other(p);A.phase='epargne';A.i++;A.pose=A.pose==='rampe'?'rampe':'merci';A.passe=.6;A.L=[[A.pose,99]];A.i=0;p.hp=0;G.epargne=true;clore(2.2);signal('epargne',{p,par:q});say('Tu lui laisses la vie',1.9)
  if(typeof tribunes==='object'){tribunes.beau?.(q,1.5);tribunes.lancerOla?.()}if(typeof fumees==='object')fumees.fleurs?.(q.x,q.z,{n:46,duree:1.5});cheer(1.35);tone(392,588,.5,'triangle',.08);tone(494,740,.6,'sine',.06)
 }
 {const t0=tumble;tumble=function(p,h,power){
  const A=p.agonie;if(!A||p.k!=='agonie')return t0(p,h,power);if(p.hp>0)return
  other(p).score++;A.phase='mort';A.mort=t;A.dos=/genoux|plie|assis/.test(A.pose);A.pose=A.dos&&cos(p.h-h)<0?'dos':'ventre';A.i=9;A.passe=.46;A.pares=0;A.bloc=0;lacher10(p,1.2);if(hasShield(p)&&A.dos){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}
  if(!fight.remue?.('arrache',p)){tone(260,62,.44,'triangle',.17);foley(420,90,.24,.3)}cheer(1);say('Achevé',1);A.choc=t+.4}}
 {const s0=fight.strike;fight.strike=p=>{const q=other(p);if(agonise(q)&&q.agonie.phase==='vit'&&!p.next&&!armless(p)&&(!touch||touch.done)&&dist(p,q)<3.4)p.next={k:'plongeant'};s0(p)}}
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>{
  if(!agonise(q)||typeof touche==='undefined'||!touche.on||!touche.vue)return t0(p,q,u,L);const g=p.geste?gestes[p.geste]:null;if(L>fight.reach(p)+.35||u<(g?g.at[0]-.06:.3))return false
  return croisent10(p,q)||p.heurt?.acte===p.act||u>(p.geste==='plongeant'?.67:g?g.at[1]-.01:.55)}}
 listeners.push((name,e)=>{if(name==='act'&&e.k==='kick'&&!e.p.tir10&&agonise(other(e.p))&&/quatre|rampe|ventre|glisse/.test(other(e.p).agonie.pose))e.p.tir10={vers10:e.p.dir,frappe10:''}})
 const ecus10={haut:[-.25,1.36,-.48,.78,.05],gauche:[-.68,.98,-.32,.05,.95],droite:[-.02,1.02,-.50,.1,-.6],face:[-.15,1.06,-.52,.18,0],bas:[-.60,.54,-.34,-.06,.85]},fers10={haut:[.43,1.30,-.47,-.90,.36,-.24],gauche:[-.10,.84,-.60,-.34,.92,-.18],droite:[.52,.80,-.40,.22,.95,-.2],face:[.38,.86,-.48,-.76,.62,-.2]}
 const vient10=q=>{const g=q.geste,c=q.cote;return g==='fauche'?'bas':g==='revers'?c>0?'gauche':'droite':g==='appuye'?q.weapon==='hammer'?'haut':q.weapon==='axe'?'gauche':'face':'haut'}
 function garder10(p,q,L,d){
  const A=p.agonie,vu=A.pares>0&&A.pose==='genoux'&&q.k==='hit'&&!q.done&&L<3.9&&abs(angleDiff(angle(p,q),p.h))<1.1
  if(vu){A.ou=vient10(q);A.avec=hasShield(p)&&!(p.armed&&(A.ou==='droite'))?'ecu':'fer'}
  A.bloc=mix(A.bloc,vu||t<A.pareA+.26?1:0,min(1,d*(vu?17:6)));if(A.bloc<.004)A.bloc=0
  if(A.perd&&t>A.perd){A.perd=null;if(A.avec==='ecu'&&hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}else lacher10(p,1.9);fight.remue?.('lance',p)||foley(1500,300,.12,.2)}
 }
 const fil10=(p,H,B)=>{p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(H);p.sword.localToWorld(B.set(0,0,-(allonge9[p.weapon]||1.3)))},fA=V(),fB=V(),fC=V(),fD=V(),fU=V(),fV=V(),fW=V()
 function croisent10(p,q){
  const A=q.agonie;if(!(A.pares>0)||A.avec!=='fer'||A.bloc<.45||!p.sword.visible||!q.sword.visible||p.weapon==='hands')return false
  fil10(p,fA,fB);fil10(q,fC,fD);fU.subVectors(fB,fA);fV.subVectors(fD,fC);fW.subVectors(fA,fC);const a9=fU.dot(fU),b9=fU.dot(fV),c9=fV.dot(fV),d9=fU.dot(fW),e9=fV.dot(fW),D9=a9*c9-b9*b9,s=D9>1e-6?clamp((b9*e9-c9*d9)/D9):.5,r=clamp((b9*s+e9)/c9)
  v1.copy(fA).addScaledVector(fU,s);v2.copy(fC).addScaledVector(fV,r);const l=v1.distanceTo(v2),S=v3.crossVectors(fU,fV).dot(fW),passe=A.acte10===p.act&&S*A.signe10<0&&s>.05&&s<.99&&r>.02&&r<.99&&l<.5;A.acte10=p.act;A.signe10=S
  if(l>.09&&!passe)return false;(A.point10??=V()).copy(v2);return true
 }
 {const c0=fight.croise;fight.croise=(p,q)=>{const A=p.agonie;if(!A||p.k!=='agonie')return c0?.(p,q);if(A.phase!=='vit'||!(A.pares>0)||A.bloc<.45||q.k!=='hit')return false
  const h=q.dir;A.pares--;A.pareA=t;A.perd=t+.19;A.patience=0;if(A.avec==='fer'&&A.point10&&A.acte10===q.act&&typeof heurter==='function'){const o=q.heurt?.acte===q.act?q.heurt:heurter(q,'ecu',q.u);(o.P??=V()).copy(A.point10)}
  fight.eclat?.(p,q,'hit',h)||burst(p,h,'block');fight.knock?.(p,q,'hit',null)||clang();signal('guard',{p,q,h,kind:'hit'});signal('sursis',{p,q});hitStop=max(hitStop,.05);nuage(p,.7);gemir(p);cheer(.9);say('Il pare encore !',1.3);return true}}
 {const l0=fight.label;fight.label=()=>l0?.()||(b.agonie?.phase==='vit'&&!a.k&&dist(a,b)<3.1?'Achever':'')}
 {const s0=fight.score;fight.score=()=>{const s=s0?.()||'';return G.epargne&&bot?(s?s+' · ':'')+'Rival épargné':s}}
 {const f0=fight.pace;fight.pace=p=>(f0?.(p)??1)*(p.agonie?.phase==='assaut'?1.24:1)}
 {const f0=fight.power;fight.power=q=>(f0?.(q)??1)*(q.agonie?.phase==='assaut'?.7:1)}
 {const f0=fight.able;fight.able=(p,k,ask)=>(k==='guard'||k==='grip')&&p.agonie?.phase==='assaut'?false:f0?f0(p,k,ask):true}
 function charger10(p,d){
  const A=p.agonie,q=other(p);A.t+=d;if(!A.annonce){A.annonce=1;say('Dernier assaut !',1.5);tone(98,196,.5,'sawtooth',.07);foley(300,900,.5,.16);burst(p,p.h,'dust');cheer(.9);if(!p.k&&dist(p,q)>2.3)act(p,'rush');p.rushReady=t+99}
  p.wait=min(p.wait,.07);p.repli=null;p.rompt=0;p.jambes=0;p.haleine=0
  if((A.vapeur=(A.vapeur||0)-d)<0&&typeof fumees==='object'){A.vapeur=.12;fumees.poussiere?.(p.x,p.floor+1.3,p.z,{n:1,v:.4,taille:.2,force:.22,haut:.9,vie:.5})}
  if((t>A.fin&&q.k!=='fall'||q.hp<=0)&&!p.k){A.quoi='genoux';A.phase='attente';A.epuise=true;p.rushReady=t+2}
 }
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'||name==='mend'){for(const p of name==='mend'?[e.p]:fighters){if(p.k==='agonie'){p.k='';p.u=0}p.agonie=null;p.mal10=null}if(name!=='mend'){G.suspens=0;G.epargne=false;G.conseil=null}return}
  if(name==='lost'){const m=malDe(e.p),bras=e.z.startsWith('bras');if(bras){m.fin=t+(e.p===a?3.4:4.2);m.cote=e.z.endsWith('G')?-1:1}
   if(e.p===a&&!wire){const n=armsLeft(a);G.conseil={t:t+1.75,s:!n?'Plus de bras : léger et vif, esquive, charge, joue des pieds':!bras?'Sur une jambe : tiens ta garde, laisse-le venir':e.z==='brasD'&&!a.armed?'Ramasse ton arme de la main gauche':''}}
   return}
  if(name==='act'&&e.p.mal10)e.p.mal10.pause=null
  if(name!=='tick')return
  if(G.conseil&&t>G.conseil.t){if(G.conseil.s&&a.hp>0&&!closing)say(G.conseil.s,1.9);G.conseil=null}
  if(G.suspens){if(t<G.suspens)closing=max(closing,.95);else{G.suspens=0;closing=final9.duree}}
  for(const p of fighters){
   const A=p.agonie;if(!A)continue
   if(A.phase==='attente'){
    if(!p.hp){p.agonie=null;continue}
    if(A.quoi==='assaut'){if(!p.k){A.phase='assaut';A.fin=t+G.assaut;A.t=0;A.annonce=0}}
    else if(!p.k&&!p.air||p.k==='hurt'&&p.u>.72||p.k==='fall'&&!p.air&&p.alt<=.001&&p.u>.5||p.k==='guard')tomber(p,p.k==='fall')
   }else if(A.phase==='assaut')charger10(p,e.d)
   else if(A.phase==='vit'){if(p.k!=='agonie'){p.agonie=null;continue}if(!closing)vivre(p,e.d);else A.t+=e.d}
   else{A.t+=e.d;A.res+=e.d*3.4;if(A.phase==='epargne'&&A.pose==='rampe'||A.tronc&&A.phase==='tronc'&&A.pose==='rampe')ramper(p,other(p),e.d);if(A.choc&&t>A.choc){A.choc=0;nuage(p,1);if(typeof poings26!=='object'||poings26.couvert(p,'torse')||!poings26.jouer('tombe',{x:p.x,z:p.z,gain:.7}))fight.clink?.(.7,'plaque');fight.remue?.('rebond',p,1)||foley(300,70,.2,.3)}}
  }
 })
 const tete10=(o,x,y,z)=>o.h.setFromEuler(e1.set(x,y,z)),regard=(p,q)=>clamp(angleDiff(angle(p,q),p.h),-.8,.8)
 const plie10=(o,i,x,z,av=-2.25)=>{const s=cote10(i);ici(o.P[i],s*(.24+x),.16,.27+z);vers(o.G[i],s*.28,-.3,-1);tourne(o.F[i],av,-s*.14,0)}
 function mainPlaie(p,o,i,k=1){
  const s=cote10(i),C=p.corps,autre=C&&C.perdu.has(i?'brasG':'brasD'),r=.014*sin(p.agonie.res);if(autre)duCorps(o.M[i],o,-s*.30,.34+r,-carrure(p).c*.62-.10);else duCorps(o.M[i],o,s*.10,.12+r,-carrure(p).v-.10);o.C[i].set(s*.9,-.55,-.1).applyQuaternion(o.q)
 }
 const poses10={
  plie(p,o,A){
   const r=sin(A.res),w=regard(p,other(p))*.5;repere(p,p.h);ici(o.b,0,.45+.010*r,.08);tourne(o.q,-.30-.05*r,0,.05*sin(A.t*5));o.k.copy(o.q);tete10(o,-.10,w,.06*sin(A.t*5))
   for(const i of [0,1]){const s=cote10(i);plie10(o,i,0,0);duCorps(o.M[i],o,s*.52,-.06+.02*r,-.20);o.C[i].set(s*.9,-.1,.5).applyQuaternion(o.q)}
  },
  genoux(p,o,A){
   const r=sin(A.res),q=other(p),w=regard(p,q)*.7,arme=p.armed,c=ease((A.bloc-.04)/.82),e=t-A.pareA,choc=e<1.2?Math.exp(-e*8)*(1+.5*sin(e*26)):0,las=(1-A.peur)*(1-c)*max(0,sin(A.t*1.15+A.graine))**3,m=p.gaucher?-1:1,av=p.legs[0].perdu?1:p.legs[1].perdu?0:p.gaucher?1:0,deux=p.legs[0].perdu||p.legs[1].perdu
   repere(p,p.h);ici(o.b,(deux?0:-.03*cote10(av))+.012*sin(A.res*.31),(deux?.445:.50)+.016*r-.035*las+.02*c-.10*choc,.07+.05*choc)
   tourne(o.q,mix(-.20-.06*r-.16*las-(arme?.05:0),-.05,c)+.20*choc,(deux?0:.10*cote10(av))*(1-c),.035*sin(A.res*.31)-.03*las);o.k.copy(o.q);if(!deux)tourne(o.k,-.05,0,0)
   tete10(o,mix(-.02-.06*r-.34*las,.16,c)-.22*choc,w,.05*las*cote10(av)+.03*sin(A.res*.4))
   for(const i of [0,1])if(deux||i!==av)plie10(o,i,0,.02);else{const s=cote10(i);ici(o.P[i],s*.27,.151,-.36);vers(o.G[i],s*.42,.75,-.6);tourne(o.F[i],0,-s*.16,0)}
   const i=p.gaucher?0:1,j=1-i;for(const k of [0,1]){if(p.hands[k].perdu)continue;if(k===(p.corps?.perdu.has('brasD')?0:1)&&!arme||p.corps?.perdu.has(k?'brasG':'brasD'))mainPlaie(p,o,k);else{duCorps(o.M[k],o,cote10(k)*.36,-.03+.012*r,-.38);o.C[k].set(cote10(k)*.9,-.2,.4).applyQuaternion(o.q)}}
   if(arme){canne(p,o,A);o.M[i].copy(A.garde);o.C[i].set(cote10(i)*.95,-.25,.3).applyQuaternion(o.q)}
   if(p.shield.visible){ici(o.M[0],-.60,.55+.014*r,-.20);o.C[0].set(-.9,-.3,.3).applyQuaternion(o.q)}else if(arme&&!p.hands[j].perdu){o.M[j].copy(A.garde).add(vers(v1,cote10(j)*.30,.95,.05).multiplyScalar(.085));o.C[j].set(cote10(j)*.95,-.25,.3).applyQuaternion(o.q)}
   if(c>0){if(A.avec==='ecu'){const G=ecus10[A.ou]||ecus10.face;ici(v1,G[0]-.05*choc,G[1]-.17*choc,G[2]+.10*choc);o.M[0].lerp(v1,c);v2.set(-.9,-.45,.1).applyQuaternion(o.q);o.C[0].lerp(v2,c)}
    else if(arme&&A.ou!=='bas'){const G=fers10[A.ou]||fers10.face;ici(v1,(G[0]-.03*choc)*m,G[1]-.15*choc,G[2]+.10*choc);o.M[i].lerp(v1,c);v2.set(cote10(i)*.9,-.45,.1).applyQuaternion(o.q);o.C[i].lerp(v2,c);A.sens.lerp(vers(v2,G[3]*m,G[4]-.25*choc,G[5]),c).normalize()
     if(!p.hands[j].perdu&&!p.shield.visible){v2.copy(v1).addScaledVector(A.sens,-.09);o.M[j].lerp(v2,c)}}}
  },
  supplie(p,o,A){
   const r=sin(A.res),x=A.peur,f=ease((x-.6)/.35),q=other(p),w=regard(p,q),tr=.012*sin(t*31)*(.4+x),s9=A.graine>4.5?1:-1,prie=max(0,sin(A.t*4.6))**1.5;repere(p,p.h)
   ici(o.b,tr,.475+.010*r-.03*f,.06+.07*f);tourne(o.q,-.06+.07*prie*(1-f)-.03*r+.30*f,.10*s9*f,.05*s9*f+tr);o.k.copy(o.q);tete10(o,.10+.10*prie*(1-f)-.12*f,w*.8+.55*s9*f,.12*s9*f+tr);for(const i of [0,1])plie10(o,i,.03*f,-.02)
   const ecu=p.shield.visible,un=armsLeft(p)<2
   for(const i of [0,1]){const s=cote10(i);if(p.hands[i].perdu)continue
    if(ecu&&i===0){duCorps(o.M[i],o,-.20+.08*f,.40+.26*f+tr,-.56);o.C[i].set(-.9,-.4,.2).applyQuaternion(o.q);continue}
    if(un||ecu)duCorps(v1,o,s*.10+.13*sin(A.t*4.2),.62+.05*prie,-.64);else duCorps(v1,o,s*.062,.50+.10*prie,-.62)
    duCorps(v2,o,s*.27,.84+(i?.07:0)+tr,-.56);o.M[i].copy(v1).lerp(v2,f);o.C[i].set(s*.95,-.5,.05).applyQuaternion(o.q)}
  },
  assis(p,o,A){
   const r=sin(A.res);repere(p,p.h);ici(o.b,0,.40,.26);tourne(o.q,.42-.05*r,0,.04);o.k.copy(o.q);tete10(o,-.30,regard(p,other(p)),0)
   for(const i of [0,1]){const s=cote10(i);ici(o.M[i],s*.56,.12,.74);o.C[i].set(s*.8,-.2,.9).applyQuaternion(o.q);ici(o.P[i],s*.29,.151,-.30-(i?.08:0));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15,-s*.3,0)}
  },
  quatre(p,o,A){
   const k=A.t*8.4,r=sin(k);repere(p,p.h);ici(o.b,.03*r,.50,.16);tourne(o.q,-.98,.05*r,.07*r);tourne(o.k,-.5,0,0);tete10(o,.42,.25*sin(k*.5),0)
   for(const i of [0,1]){const s=cote10(i),z=max(0,sin(k+i*PI));ici(o.M[i],s*.40,.12+.16*z,-.66-.10*z);o.C[i].set(s*.9,.1,.6).applyQuaternion(o.q);plie10(o,i,0,.10-.06*z,-1.9);o.P[i].y+=.05*z}
  },
  rampe(p,o,A,d){
   if(A.tronc)return tirer10(p,o,A,d);const Gp=carrure(p),y=tau*A.phi,sw=sin(y),haut=Gp.v+.02,leve=.27+(A.col||0),n=armsLeft(p),arr=max(0,sin(A.t*1.35+A.graine))**6;repere(p,p.h)
   ici(o.b,.05*sw,haut+.02*abs(sw),.10);tourne(o.q,-(PI/2-leve-.05*abs(sw)),.17*sw,.10*sw);o.k.copy(o.q);tete10(o,.44-.10*abs(sw),-.14*sw+(A.graine>4.5?1:-1)*.85*arr,.06*sw);redresser10(p,o,A,d)
   for(const i of [0,1]){
    const s=cote10(i),m=p.hands[i],u=((A.phi+i*.5)%1+1)%1,seul9=n<2?((A.phi*1.15)%1+1)%1:u,x=n<2?seul9:u;if(m.perdu)continue
    const sous=(A.sous??=[.05,.05])[i],sol=v=>{v.y=level(v.x,v.z)+.115+sous;return v};sol(ici(v1,s*.42,0,-.86))
    if(!A.pris[i]||x>=.5){v2.copy(A.pris[i]?A.main[i]:v1);const z=A.pris[i]?ease((x-.5)/.44):1;sol(o.M[i].copy(v2).lerp(v1,z)).y+=.19*sin(PI*z)*(A.pris[i]?1:0);if(x>.95||!A.pris[i]){A.main[i].copy(v1);A.pris[i]=true}}else sol(o.M[i].copy(A.main[i]))
    vers(o.C[i],s*.9,-.36+3*sous,.25)
   }
   for(const i of [0,1]){const s=cote10(i),z=sin(y+i*PI);ici(o.P[i],s*(.27+.05*max(0,z)),.17,.64-.16*max(0,z));vers(o.G[i],s*.9,-.35,-.3-.3*max(0,z));tourne(o.F[i],-1.75+.2*z,-s*.25,0)}
  },
  merci(p,o,A){
   const r=sin(A.res),k=ease((A.t%9)/.9),q=other(p);repere(p,p.h);ici(o.b,0,.45+.01*r,.08);tourne(o.q,-.40-.12*sin(A.t*1.6)*k,0,0);o.k.copy(o.q);tete10(o,-.34,regard(p,q)*.3,0);for(const i of [0,1])plie10(o,i,0,0)
   for(const i of [0,1]){const s=cote10(i);if(p.hands[i].perdu)continue;if(i===(p.hands[1].perdu?0:1)&&!(p.armed&&i===(p.gaucher?0:1)))duCorps(o.M[i],o,-s*.10,.30,-carrure(p).c-.10);else if(p.armed&&i===(p.gaucher?0:1)){canne(p,o,A);o.M[i].copy(A.garde)}else if(p.shield.visible&&i===0)ici(o.M[i],-.62,.55,-.16);else ici(o.M[i],s*.40,.13,-.62);o.C[i].set(s*.9,-.3,.2).applyQuaternion(o.q)}
  },
  ventre(p,o,A,d){
   const Gp=carrure(p),s9=A.graine>4.5?1:-1,e=t-(A.mort||-9),x=e<1?Math.exp(-e*5.5)*sin(e*15):0;repere(p,p.h);tete10(o,.34+.5*x,.95*s9,.10*s9);if(A.tronc){ici(o.b,0,0,.42);reposer10(p,o,A,d,0,.04*s9)}else{ici(o.b,0,Gp.v+.09*max(0,x),-.04);tourne(o.q,-(PI/2-.18-.22*x-(A.col||0)),0,.06*s9);redresser10(p,o,A,d)}o.k.copy(o.q)
   for(const i of [0,1]){const s=cote10(i),av=i===(s9>0?1:0);if(A.tronc){ici(o.M[i],s*(av?.44:.66),0,av?-.52:.02);o.M[i].y=level(o.M[i].x,o.M[i].z)+.115+(A.sous?.[i]??.05);vers(o.C[i],s*.9,-.42+3*(A.sous?.[i]??.05),.25)}else{ici(o.M[i],s*(av?.66:.80),.115,av?-1.02:-.30);o.C[i].set(s,.3,.3).applyQuaternion(o.q)}ici(o.P[i],s*.30,.17+.34*max(0,x)*(i?1:.7),.66-.10*max(0,x));vers(o.G[i],s*.7,-.5,-.2);tourne(o.F[i],-1.8,-s*.5,0)}
  },
  dos(p,o,A){
   const Gp=carrure(p),s9=A.graine>4.5?1:-1;repere(p,p.h);ici(o.b,0,Gp.d+.005,.30);tourne(o.q,bascule(p)+.02,0,.05*s9);o.k.copy(o.q);tete10(o,.05,.5*s9,.1*s9)
   for(const i of [0,1]){const s=cote10(i);ici(o.M[i],s*.95,.12,.50-(i?.15:0));o.C[i].set(s*.75,-.5,.6).applyQuaternion(o.q);ici(o.P[i],s*.31,.151,-.34-(i?.05:0));vers(o.G[i],s*.5,1,-.2);tourne(o.F[i],.35,-s*.5,0)}
  }}
 const dessous9=new Map(),dessousDe=g=>{
  let L=dessous9.get(g.uuid);if(L)return L;const P=g.attributes.position.array,S=new Set()
  for(let k=0;k<200;k++){const y=-1+.55*(k+.5)/200,r=sqrt(1-y*y),x=r*cos(k*2.4),z=r*sin(k*2.4);let m=-9,j=0;for(let i=0;i<P.length;i+=3){const e=P[i]*x+P[i+1]*y+P[i+2]*z;if(e>m){m=e;j=i}}S.add(j)}
  L=[...pointes(g),...[...S].map(i=>[P[i],P[i+1],P[i+2]])];if(dessous9.size>12)dessous9.clear();dessous9.set(g.uuid,L);return L}
 function reposer10(p,o,A,d,lacet=0,roulis=0){
  const L=p.tronc10?.pts||[],H=p.head.visible&&p.worn?.heaume?dessousDe(p.worn.heaume.m.geometry):[[0,-.44,0],[0,-.38,-.22],[0,-.38,.22]],c=cos(p.h),n=sin(p.h),pas=d==null?.35:d*2.6
  const pente=Math.atan(clamp((level(p.x-.55*n,p.z-.55*c)-level(p.x+.35*n,p.z+.35*c))/.9,-.6,.6)),devers=Math.atan(clamp((level(p.x+.35*c,p.z-.35*n)-level(p.x-.35*c,p.z+.35*n))/.7,-.5,.5));A.th??=.40
  const caler=()=>{
   tourne(o.q,-(PI/2-A.th-pente),lacet,roulis);if(devers)o.q.premultiply(q3.setFromAxisAngle(v1.set(-n,0,-c),-devers));let y=-9,e=-9
   for(const q of L){v1.fromArray(q).applyQuaternion(o.q);y=max(y,level(o.b.x+v1.x,o.b.z+v1.z)+.008-v1.y)}o.b.y=y
   for(const q of H){v2.fromArray(q).applyQuaternion(o.h);v1.set(v2.x,.943+v2.y,v2.z).applyQuaternion(o.q);e=max(e,level(o.b.x+v1.x,o.b.z+v1.z)+.012-y-v1.y)}return e}
  let e=caler();for(let k=0;k<(d==null?6:3)&&abs(e+.026)>.006;k++){const w=A.th;A.th=clamp(A.th+clamp((e+.026)/.74,-pas,pas),.10,.85);if(A.th===w)break;e=caler()}
 }
 G.reposer=reposer10
 function redresser10(p,o,A,d){
  if(!p.head.visible||!p.worn?.heaume)return;let e=-9;for(const q of pointes(p.worn.heaume.m.geometry)){v2.fromArray(q).applyQuaternion(o.h);v1.set(v2.x,.943+v2.y,v2.z).applyQuaternion(o.q);e=max(e,p.floor+.022-o.b.y-v1.y)}
  A.col=clamp((A.col||0)+clamp(e/.9,-.8*d,3*d),0,.34)
 }
 const dessous10=new Map(),appuis10=(p,i)=>{
  const G=p.suit.geometry,cle=G.uuid+i;let L=dessous10.get(cle);if(L)return L;const P=G.attributes.position,J=G.attributes.skinIndex,X=G.index,vu=new Set()
  L=['fist','fore','elbow'].map(n=>{const k=joints.indexOf(n+(i?'R':'L')),A=[];for(let a=0;a<X.count;a++){const v=X.getX(a);if(J.getX(v)===k&&!vu.has(v)){vu.add(v);A.push(P.getX(v),P.getY(v),P.getZ(v))}}return [k,A.length?pointes({uuid:cle+n,attributes:{position:new T.BufferAttribute(new Float32Array(A),3)}}):[]]})
  if(dessous10.size>24)dessous10.clear();dessous10.set(cle,L);return L}
 function appuyer10(p,A){
  A.sous??=[.05,.05];for(const i of [0,1]){
   const m=p.hands[i];if(m.perdu)continue;if(p.outfit!=='armure'||m.nu){A.sous[i]=.022;continue}let bas=9
   for(const [k,L] of appuis10(p,i)){m1.multiplyMatrices(p.suit.skeleton.bones[k].matrixWorld,p.suit.skeleton.boneInverses[k]);for(const q of L){v1.fromArray(q).applyMatrix4(m1);bas=min(bas,v1.y-level(v1.x,v1.z))}}
   A.bas10=bas;const x=((A.phi*(armsLeft(p)<2?1.15:1)+i*.5)%1+1)%1,pose=A.pose!=='rampe'||x<.5||x>.94;if(bas<.004||pose)A.sous[i]=clamp(A.sous[i]+(.009-bas)*.5,-.02,.14)
  }
 }
 function tirer10(p,o,A,d){
  const y=tau*A.phi,sw=sin(y),n=armsLeft(p);repere(p,p.h);ici(o.b,.02*sw,0,.42);tete10(o,.74-.08*abs(sw),-.16*sw,.05*sw);reposer10(p,o,A,d,.15*sw,.05*sw);o.k.copy(o.q)
  for(const i of [0,1]){
   const s=cote10(i);duCorps(o.P[i],o,s*.2,-.4,0);o.G[i].set(0,0,-1);o.F[i].copy(o.q);if(p.hands[i].perdu)continue
   const x=((A.phi*(n<2?1.15:1)+i*.5)%1+1)%1,sous=(A.sous??=[.05,.05])[i],sol=v=>{v.y=level(v.x,v.z)+.115+sous;return v};sol(ici(v1,s*.41,0,-.50))
   if(!A.pris[i]||x>=.5){v2.copy(A.pris[i]?A.main[i]:v1);const z=A.pris[i]?ease((x-.5)/.44):1;sol(o.M[i].copy(v2).lerp(v1,z)).y+=.15*sin(PI*z)*(A.pris[i]?1:0);if(x>.95||!A.pris[i]){A.main[i].copy(v1);A.pris[i]=true}}else sol(o.M[i].copy(A.main[i]))
   vers(o.C[i],s*.9,-.42+3*sous,.25)
  }
 }
 const nor10=V();function incliner10(p,o,part,mains){
  const c=cos(p.h),n=sin(p.h),av=(level(p.x-.6*n,p.z-.6*c)-level(p.x+.6*n,p.z+.6*c))/1.2,dr=(level(p.x+.4*c,p.z-.4*n)-level(p.x-.4*c,p.z+.4*n))/.8;if(abs(av)+abs(dr)<.02||abs(av)+abs(dr)>1.2)return
  q3.setFromUnitVectors(v1.set(0,1,0),nor10.set(av*n-dr*c,1,av*c+dr*n).normalize());if(part<1)q3.slerp(q2.identity(),1-part)
  const tour=v=>{v.x-=p.x;v.y-=p.floor;v.z-=p.z;v.applyQuaternion(q3);v.x+=p.x;v.y+=p.floor;v.z+=p.z};tour(o.b);for(let i=0;i<2;i++){if(!mains)tour(o.M[i]);tour(o.P[i]);o.C[i].applyQuaternion(q3);o.G[i].applyQuaternion(q3);o.F[i].premultiply(q3)}o.q.premultiply(q3);o.k.premultiply(q3)
 }
 empoigne.agonie=(p,o,s,d)=>{const A=p.agonie;(poses10[A?.pose]||poses10.genoux)(p,o,A,d);if(A&&!A.tronc)incliner10(p,o,/quatre|rampe|ventre|dos|assis/.test(A.pose)?1:.45,A.pose==='rampe')}
 G.poses=poses10
 const capeDos=[[.59,.128],[.36,.105],[.13,.085],[.04,.115],[-.08,.155],[-.20,.17],[-.29,.13],[-.34,-.02],[-1,-.12]],dosEn=(y,coupe)=>{if(coupe&&y<.2)return -9;for(let i=1;i<capeDos.length;i++){const a=capeDos[i-1],b=capeDos[i];if(y>=b[0])return mix(b[1],a[1],clamp((y-b[0])/(a[0]-b[0])))}return -.12}
 function coucher11(p,P,nx,ny){
  const A=p.agonie;if(!A||p.k!=='agonie')return;const C=p.cape;C.updateWorldMatrix(true,false);const m=C.matrixWorld.elements,k=ease((m[9]-.12)/.34),sol=p.floor+.028
  if(m[9]<-.15){for(let n=0;n<(nx+1)*(ny+1)*3;n+=3)P[n+2]=min(P[n+2],(sol-m[13]-m[1]*P[n]-m[5]*P[n+1])/m[9]);return}
  if(A.tronc){const n1=nx+1,jc=Math.round(.38*ny);for(let j=jc+1;j<=ny;j++)for(let i=0;i<=nx;i++){const n=(j*n1+i)*3,c=(jc*n1+i)*3,f=(j-jc)/(ny-jc);P[n]=P[c];P[n+1]=P[c+1]-.055*f;P[n+2]=P[c+2]+.004*f}}
  if(k<=0)return;const q=hypot(m[5],m[9])||1,gy=-m[5]/q,gz=-m[9]/q,R9=.43,mil=nx/2|0,n1=nx+1;let y=P[mil*3+1],z=min(P[mil*3+2],dosEn(.59)),y0=y
  for(let j=0;j<=ny;j++){
   const o=j*n1*3,l=j?max(A.tronc?.002:.02,abs(P[o+mil*3+1]-y0)):0;y0=P[o+mil*3+1];if(j){let Y=y+gy*l,Z=z+gz*l;for(let i=0;i<3;i++){const s=dosEn(.59+Y,A.tronc);if(Z<s){Z=s;const e=Z-z;Y=y-sqrt(max(l*l*.12,l*l-e*e))}}y=Y;z=Z}
   for(let i=0;i<=nx;i++){const n=o+i*3,x=P[n],u=i/nx*2-1,f=P[n+2]-P[o+mil*3+2];let Z=z-(R9-sqrt(max(.004,R9*R9-x*x)))*.86+clamp(f+.09*u*u,-.05,.05)*.55;const w=m[13]+m[1]*x+m[5]*y+m[9]*Z;if(w<sol)Z+=(sol-w)/m[9];P[n+1]=mix(P[n+1],y,k);P[n+2]=mix(P[n+2],Z,k)}
  }
 }
 for(const p of fighters)if(p.cape)p.cape.coucher=(P,nx,ny)=>coucher11(p,P,nx,ny)
 {const n0=fighter;fighter=function(...r){const p=n0(...r);if(p.cape)p.cape.coucher=(P,nx,ny)=>coucher11(p,P,nx,ny);return p}}
 const talon10=p=>{const g=p.weapons[p.weapon]?.children[0]?.geometry;if(!g?.attributes)return .3;if(!g.boundingBox)g.computeBoundingBox();return max(.12,g.boundingBox.max.z)}
 const pique10=p=>p.weapon==='spear',lame10=p=>p.weapon==='sword'||p.weapon==='sun'
 function canne(p,o,A){
  const l=allonge9[p.weapon]||1.3,g=A.garde??=V(),D=A.sens??=V(),m=p.gaucher?-1:1
  if(pique10(p)){const h=min(1.0,max(.7,talon10(p)));ici(g,.30*m,h,-.46);vers(D,.02*m,1,-.05);return}
  if(lame10(p)){ici(g,.05*m,.96+.02*sin(A.res),-.55);vers(D,-.03*m,-1,-.11);return}
  const y=min(.92,l*.72);ici(g,.03*m,y,-.50);const z=sqrt(max(.05,(l+.03)*(l+.03)-y*y));ici(v1,.02*m,0,-.50-z);v1.y=level(v1.x,v1.z)-.03;D.subVectors(v1,g).normalize()
 }
 function planter10(p,D,w=1){
  const m=p.hands[p.gaucher?0:1].hand;m.updateWorldMatrix(true,false);const fz=v1.copy(D).negate(),fx=v2.set(cos(p.h),0,-sin(p.h));fx.addScaledVector(fz,-fx.dot(fz)).normalize();const fy=v3.crossVectors(fz,fx);q1.setFromRotationMatrix(basis3.makeBasis(fx,fy,fz));q1.premultiply(m.getWorldQuaternion(q2).invert());p.sword.quaternion.slerp(q1,w)
 }
 empoigne.tenirA=(p,o)=>{
  const A=p.agonie;if(!A)return;p.root.updateMatrixWorld(true);if(A.tronc?A.pose!=='glisse':A.pose==='rampe')appuyer10(p,A);if(p.armed&&(A.pose==='genoux'||A.pose==='merci')&&A.sens)planter10(p,A.sens);else if(p.armed)aimSword(p,p.h-.4,.02,0,undefined,undefined,.05)
  if(p.shield.visible){const G=ecus10[A.ou]||ecus10.face,c=A.avec==='ecu'?ease((A.bloc-.04)/.82):0;repere(p,p.h);tourne(q3,mix(-.10,G[3],c),mix(.62,G[4],c),.05*(1-c));p.shield.quaternion.copy(q1.copy(o.q).invert().multiply(q3))}
 }
 {const a0=animate;animate=function(p,d){a0(p,d);const A=p.agonie;if(A?.sens&&p.k==='agonie'&&p.armed&&(A.pose==='genoux'||A.pose==='merci')&&p.sword.parent!==world)planter10(p,A.sens)}}
 const malDe=p=>p.mal10??={fin:0,cote:1,tient:0,appui:0,calme:0,garde:V(),sens:V(),pause:null,apres:0}
 const use10=p=>p.corps&&(p.corps.jambe||p.hp<=24&&!p.souffles&&bot)
 const pret10=p=>!R.software&&p.corps&&!p.light&&!(roam?.active&&p===a)&&p.outfit!==undefined&&!p.agonie
 {const c0=fight.corps;fight.corps=(p,d)=>{
  const o=c0?.(p,d);if(o&&p.agonie?.phase==='assaut'&&!R.software){const x=p.k?.45:1,y=sin(t*6.3);o.rx-=.17*x;o.tx+=.13*x+.03*y;o.rz+=.07*y*x;o.py-=.05*x+.015*abs(y);return o}
  if(!o||!pret10(p))return o;const m=p.mal10;if(!m&&!use10(p))return o;const M=malDe(p),q=other(p),libre=!p.k&&!p.guarding&&!p.air,k=min(1,d*9)
  M.tient=mix(M.tient,libre&&t<M.fin?ease((M.fin-t)/.6):0,k);M.calme=libre&&p.v<.14&&!aimOf(p)?M.calme+d:0
  const veut=p.armed&&use10(p)&&libre&&M.calme>(p===a?.75:.12)&&dist(p,q)>2.75&&(p===a||M.pause);M.appui=mix(M.appui,+!!veut,min(1,d*(veut?5:16)));if(M.appui<.004)M.appui=0
  if(M.tient>.01){const s=M.cote;o.rx-=.20*M.tient;o.rz-=s*.13*M.tient;o.ry+=s*.18*M.tient;o.py-=.05*M.tient;o.tx+=.10*M.tient;o.ty+=s*-.30*M.tient}
  if(M.appui>.01){const w=M.appui,r=sin(t*4.4);o.rx-=(.20+.03*r)*w;o.py-=.05*w;o.pz-=.03*w;o.tx+=(.05-.04*r)*w;o.rz+=.03*sin(t*1.3)*w}
  return o}}
 const aimOf=p=>p===a&&(!!aiming||!!stick&&controls().strength>.1)
 {const b0=fight.bras;fight.bras=(p,A,B)=>{
  b0?.(p,A,B);if(!pret10(p))return
  if(p.k==='loot'&&p.loot&&p.corps.perdu.has('brasD')){const w=ease(p.u/.43)-ease((p.u-.46)/.4);p.body.updateWorldMatrix(true,false);v1.set(p.loot.x,p.loot.floor+.2,p.loot.z);p.body.worldToLocal(v1);A.lerp(v1,w)}
  const M=p.mal10;if(!M)return
  if(M.tient>.01){const s=M.cote,H=s>0?A:B,r=.012*sin(t*5.2);H.lerp(v1.set(s*.34,.36+r,-.40),M.tient*.94)}
  if(M.appui>.01&&p.armed){
   const m=p.gaucher?-1:1,l=allonge9[p.weapon]||1.3,s=sin(p.h),c=cos(p.h),H=p.gaucher?A:B,O=p.gaucher?B:A,pique=pique10(p),av=pique?.44:.46,la=(pique?.30:.05)*m,y=pique?max(.8,talon10(p)):min(1.12,l*.80)
   M.garde.set(p.x-av*s+la*c,p.floor+y,p.z-av*c-la*s);if(pique)M.sens.set(-.05*s,1,-.05*c).normalize();else{const z=sqrt(max(.05,(l+.03)*(l+.03)-y*y)),x=p.x-(av+z)*s,Z=p.z-(av+z)*c;M.sens.set(x,level(x,Z)-.03,Z).sub(M.garde).normalize()}
   p.body.updateWorldMatrix(true,false);v1.copy(M.garde);p.body.worldToLocal(v1);H.lerp(v1,M.appui);if(!p.shield.visible&&!p.hands[p.gaucher?1:0].perdu)O.lerp(v2.copy(v1).add(v3.set(-.05*m,.075,0)),M.appui)
  }}}
 {const l0=fight.lame;fight.lame=(p,d)=>{l0?.(p,d);const M=p.mal10;if(M?.appui>.01&&p.armed&&pret10(p)&&p.sword.visible)planter10(p,M.sens,M.appui)}}
 {const p0=fight.pas;fight.pas=(p,q,L,h,d)=>{
  if(G.on&&!R.software&&p!==a&&bot&&!wire&&use10(p)&&p.armed&&!p.agonie&&!p.carry&&!p.guarding&&q.k!=='fall'){
   const M=malDe(p),menace=L<2.7||q.k==='hit'||q.k==='rush'||q.carry
   if(M.pause){if(menace||t>M.pause){M.pause=null;M.apres=t+alea10(5,9);p.wait=min(p.wait,.3)}else{p.pas??={v:0,h:0};p.pas.v=0;p.pas.h=h;p.wait=max(p.wait,.25);p.tenue=min(1,p.tenue+d*.22);return true}}
   else if(!menace&&L>3.1&&t>(M.apres||0)&&!p.repli?.k?.startsWith?.('cherche')){M.pause=t+alea10(1.7,2.9);p.pas??={v:0,h:0};p.pas.v=0;p.pas.h=h;return true}
  }
  return p0?.(p,q,L,h,d)}}
}
//@@ tronc.js
'use strict'
const tronc10={on:true,y:.205,repos:3,tours:9,bas:null,pret:null}
if(!R.software&&saignee.trancher){
 const B=tronc10,{repere,ici,vers,tourne,duCorps,cote9:cote10,pointes}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),m2=new T.Matrix4(),jambes10=['thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR']
 lourds10.bas=[15,2.6]
 B.merite=p=>{const f=p.fatal10,c=p.corps;return !!(B.on&&B.tours>=B.repos&&gore&&saignee.on&&bot&&!wire&&!fight.melee&&!roam?.active&&p.chair&&c&&f&&f.t===t&&f.kind==='hit'&&f.q.armed&&blades.has(f.weapon)&&(f.geste==='revers'||f.weapon==='axe'&&f.geste==='appuye')&&c.fer.torse<=0&&c.coups.torse>=2&&!p.air&&!p.sol&&!p.sous&&!p.monte)}
 agonie.net=B.merite
 const moities=new Map()
 function* decouper(p){
  const lod=+p.light||0,suit=p.outfit==='armure',cle=(suit?p.suit.geometry.uuid:'nu')+'/'+p.skinMat.color.getHex()+lod;let o=moities.get(cle);if(o)return o
  const T9=chair('torse',lod),haut=saignee.trancher(T9,B.y,-1);yield;const bas=saignee.trancher(T9,B.y,1);yield;const L=haut.bord,peau=p.skinMat.color.getHex(),coupe=(cle,bord,z)=>saignee.coupe(haut.moyen,peau,{cle:cle+peau,bord,n:44,faisceaux:9,os:[[0,.62*haut.moyen*z,.27]]})
  o={haut:haut.g,bas:bas.g,capBas:coupe('tb',L,1)};yield;o.capHaut=coupe('th',a=>L(PI-a),-1);yield;if(!suit&&p.corps9){const Q=bas.g.attributes.position,X=bas.g.index.array,F=[];for(let i=0;i<X.length;i+=3)if(max(Q.getY(X[i]),Q.getY(X[i+1]),Q.getY(X[i+2]))>.12)F.push(X[i],X[i+1],X[i+2]);bas.g.setIndex(F)}
  if(suit){const g=pieceOf(p.suit,['body']).g;yield;if(g.index?.count){o.ceintHaut=saignee.trancher(g,B.y,-1).g;yield;o.ceintBas=saignee.trancher(g,B.y,1).g;yield}}
  {const P=o.haut.attributes.position,X=o.haut.index,L9=[],vu=new Set();for(let i=0;i<X.count;i++){const k=X.getX(i);if(vu.has(k))continue;vu.add(k);if(P.getY(k)<B.y+.006)L9.push([P.getX(k),P.getY(k),P.getZ(k)])}o.pts=[...L9,...pointes({uuid:o.haut.uuid,attributes:{position:P}})]}
  if(moities.size>6)moities.clear();moities.set(cle,o);return o
 }
 const tailler=p=>{const k=decouper(p);let r;while(!(r=k.next()).done);return r.value}
 B.tailler=tailler;B.decouper=decouper
 function fendre(p,h,s,couche=false){
  B.tours=0;const o=tailler(p),t0=p.shorts.children;if(p.armed)fight.unhand?.(p,h+.9*s,2.6);if(hasShield(p)){p.ecu=false;signal('shield',{p,h:h-.9*s})}
  p.root.updateMatrixWorld(true);const G9=new T.Group(),inv=m1.copy(p.body.matrixWorld).invert().clone();p.body.matrixWorld.decompose(G9.position,G9.quaternion,v1);world.add(G9)
  const P=[],poser=(g,mat,M,large=9)=>{const m=new T.Mesh(g,mat);if(M)M.decompose(m.position,m.quaternion,m.scale);m.castShadow=true;G9.add(m);const A=g.attributes.position;m.updateMatrix();for(let i=0;i<A.count;i+=3){v1.fromBufferAttribute(A,i).applyMatrix4(m.matrix);if(hypot(v1.x,v1.z)<large)P.push(v1.x,v1.y,v1.z)}return m},de=m=>m2.multiplyMatrices(inv,m.matrixWorld)
  const qB=new T.Quaternion(),haut9=V(0,1,0).applyQuaternion(q1.copy(G9.quaternion).invert()),pli=Math.acos(clamp(haut9.y,-1,1));if(pli>.16&&!couche)qB.slerp(q2.setFromUnitVectors(v1.set(0,1,0),haut9),1-.16/pli);const mB=new T.Matrix4().makeRotationFromQuaternion(qB),bas9=M=>M?new T.Matrix4().multiplyMatrices(mB,M):mB
  if(p.outfit==='armure'){if(o.ceintBas)poser(o.ceintBas,p.hard,bas9(),.45);
  if(p.outfit==='armure')for(const n of jambes10){const i=joints.indexOf(n),E=p.suit.skeleton?.boneInverses[i].elements;if(E&&E[0]===0)continue;const g=pieceOf(p.suit,[n]).g;if(g.index?.count)poser(g,p.hard,de(p.bones[i]))}}
  poser(o.bas,p.skinMat,bas9());if(p.corps9)for(const [g,mat] of corpsNu.statue(p,inv,mB))poser(g,mat)
  else{for(const m of [t0[1],p.bare])if(m?.visible&&(m===p.bare||p.shorts.visible))poser(m.geometry,m.material,bas9(de(m)));for(const l of p.legs)for(const m of l.skin)if(m.visible)poser(m.geometry,m.material,de(m))}
  for(const l of p.legs)if(l.cap?.visible)l.cap.traverse(m=>{if(m.isMesh)poser(m.geometry,m.material,de(m))})
  const cb=poser(o.capBas,saignee.matiereCoupe,bas9(m2.makeTranslation(0,B.y,0)))
  for(const n of ['body',...jambes10])setJoint(p,n,null);for(const l of p.legs){l.skin.forEach(m=>{m.visible=false});if(l.cap)l.cap.visible=false}t0[1].visible=p.bare.visible=false;p.shorts.visible=t0[0].visible=true
  const T8={entier:t0[0].geometry,L:[],pts:o.pts};t0[0].geometry=o.haut;const ajoute=(g,mat)=>{const m=new T.Mesh(g,mat);m.castShadow=true;p.body.add(m);T8.L.push(m);return m};if(o.ceintHaut)ajoute(o.ceintHaut,p.hard);const ch=ajoute(o.capHaut,saignee.matiereCoupe);ch.position.y=B.y;ch.rotation.x=PI;p.tronc10=T8;corpsNu.torse?.(p)
  const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(P,3));g0.computeBoundingBox();const c=g0.boundingBox.getCenter(V());g0.translate(-c.x,-c.y,-c.z);const fant=new T.Mesh(g0,saignee.matiereCoupe);fant.visible=false;for(const m of G9.children)m.position.sub(c);G9.children.unshift(fant);fant.parent=G9;G9.position.add(v2.copy(c).applyQuaternion(G9.quaternion))
  return {G9,cb,ch,haut9,g0,c}
 }
 B.fendre=fendre
 function ceder(p,h){
  const q=p.fatal10.q,s=q.cote||(q.second?-1:1);p.k='';const {G9,cb,ch,haut9,g0,c}=fendre(p,h,s)
  const pied=V(p.x,p.floor,p.z);B.bas={g:G9,p,ne:t,pied,ecart:G9.position.clone().sub(pied),q:G9.quaternion.clone(),h,s,haut:c.y,t:0,corps:p.h,droit:haut9.clone(),pts:pointes(g0)}
  for(let i=0;i<3;i++){const a9=h+i*tau/3+.6;saignee.ouvrir({p,noeud:cb,y:.03,quoi:'tronc',leve:1.5,force:i?1.15:1.4,dehors:[sin(a9)*(i?.42:.12),cos(a9)*(i?.42:.12)],fixe:true})}
  saignee.ouvrir({p,noeud:ch,y:.03,quoi:'bout',leve:.05,force:1.1});saignee.gicler(p.x,p.floor+.95,p.z,h+PI/2*s,{n:26,v:4.2,ouvert:1.2,haut:2.4,taille:.036})
  Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,guarding:false,balance:0,wobble:0,wobbleSpeed:0,vy:0});other(p).score++
  const cap=angle(p,q)+PI*.62*s;p.agonie={quoi:'tronc',tronc:true,phase:'tronc',pose:'glisse',i:0,passe:.12,ne:t,t:0,graine:Math.random()*9,peur:0,patience:0,phi:.1,res:0,cap,vers:2,main:[V(),V()],pris:[false,false],trace:0,trainee:0,L:[],glisse:{h,s,x:p.x,z:p.z,h0:p.h,h1:p.h+angleDiff(cap,p.h)}}
  agonie.clore(armsLeft(p)?3.9:2.6);say('Coupé en deux !',1.7);hitStop=max(hitStop,.12);if(typeof suspend==='function')suspend(.7,.3);cheer(1.6);if(typeof tribunes==='object'){tribunes.beau?.(q,1.6);tribunes.lancerOla?.()}
  foley(2600,300,.34,.34);foley(900,110,.3,.34);tone(210,48,.5,'triangle',.2);signal('tronc',{p,q})
 }
 {const t0=tumble;tumble=function(p,h,power){if(!p.hp&&B.merite(p))return ceder(p,h);return t0(p,h,power)}}
 agonie.poses.glisse=(p,o,A,d)=>{
  const u=clamp(A.t/.62),k=ease(u),s=A.glisse.s;repere(p,p.h);o.h.setFromEuler(e1.set(.40*k-.2*sin(PI*u),.3*s*sin(PI*u),0));ici(o.b,0,0,.05+.37*k);agonie.reposer(p,o,A,null);const y1=o.b.y-p.floor;q2.copy(o.q)
  o.b.y=p.floor+mix(.70,y1,u*u*u)+.10*sin(PI*min(1,u*1.3))*(1-u);tourne(q1,0,0,-.42*s*sin(PI*u));o.q.copy(q1).slerp(q2,k**1.4);o.k.copy(o.q)
  for(const i of [0,1]){const f=cote10(i);duCorps(v1,o,f*(.70+.12*sin(A.t*23+i)),.62+.22*sin(A.t*19+i*2),-.34);ici(v2,f*.42,.115,-.40);o.M[i].copy(v1).lerp(v2,ease((u-.5)/.5));vers(o.C[i],f*.9,-.35,.25);duCorps(o.P[i],o,f*.2,-.4,0);o.G[i].set(0,0,-1);o.F[i].copy(o.q)}
 }
 function basculer11(J,d){
  const g=J.g;if(!J.pivot){
   const a9=J.corps+.1*J.s,x=-sin(a9),z=-cos(a9),A=g.children[0].geometry.attributes.position;let r=0;for(let i=0;i<A.count;i++){v1.fromBufferAttribute(A,i).applyQuaternion(g.quaternion).add(g.position);if(v1.y<J.pied.y+.05)r=max(r,(v1.x-g.position.x)*x+(v1.z-g.position.z)*z)}
   Object.assign(J,{pivot:V(g.position.x+x*r,J.pied.y,g.position.z+z*r),axe:V(z,0,-x),a:0,va:.6,q1:g.quaternion.clone(),p1:g.position.clone()})}
  J.va+=13*sin(J.a+.07)*d;J.a+=J.va*d;q1.setFromAxisAngle(J.axe,J.a);g.position.copy(J.p1).sub(J.pivot).applyQuaternion(q1).add(J.pivot);g.quaternion.copy(J.q1).premultiply(q1)
  let y=0;for(const q of J.pts){v1.fromArray(q).applyQuaternion(g.quaternion).add(g.position);y=max(y,level(v1.x,v1.z)-v1.y)}g.position.y+=y;if(J.a<1.1&&(y<.03||J.a<.6))return
  v2.copy(J.axe).multiplyScalar(J.va).cross(v1.copy(g.position).sub(J.pivot));const o=toss(g,[.4,.45,.3],g.position.clone(),g.quaternion,[v2.x,v2.y,v2.z],{owner:J.p,kind:'membre',spin:0,quoi:'bas'});o.w.copy(J.axe).multiplyScalar(J.va);o.droit10=J.droit;B.bas=null
 }
 listeners.push((name,e)=>{
  if(name==='tick'){
   const J=B.bas;if(J){
    J.t+=e.d;const w=J.t<.95?.028*J.t*sin(J.t*15)+.05*ease((J.t-.45)/.5)*J.s:0;if(J.t<.95){q1.setFromAxisAngle(v1.set(cos(J.h),0,-sin(J.h)),-w);q2.setFromAxisAngle(v1.set(sin(J.h),0,cos(J.h)),w*J.s*.8);q1.multiply(q2);J.g.position.copy(J.ecart).applyQuaternion(q1).add(J.pied);J.g.quaternion.copy(J.q).premultiply(q1)}
    else basculer11(J,e.d)}
   for(const p of fighters){const A=p.agonie;if(!A?.tronc)continue
    if(A.pose==='glisse'){const u=clamp(A.t/.62),g=A.glisse,l=1.12*ease(u),w=g.h+PI/2*g.s*-1,x=g.x-sin(w)*l,z=g.z-cos(w)*l;if(hypot(x,z)<radius-.4&&abs(level(x,z)-p.floor)<.08){p.x=x;p.z=z}p.h=mix(g.h0,g.h1,u);if(u===1){fumees.poussiere?.(p.x,p.floor,p.z,{n:8,v:1.6,taille:.34,force:.5,haut:.5});foley(300,70,.24,.34);tone(92,40,.24,'triangle',.2);A.i++;A.t=0;if(armsLeft(p)){A.pose='rampe';A.passe=.3}else{A.pose='ventre';A.phase='mort'}}}
    else if(A.pose==='rampe'&&A.t>3){A.pose='ventre';A.phase='mort';A.passe=.55;A.i++;foley(260,80,.2,.2)}}
  }
  else if(name==='cut'&&e.z==='torse'&&e.n===2&&e.p.corps?.fer.torse<=0){B.pret=e.p;if(e.p===b&&bot&&!wire&&!e.p.souffles&&gore&&B.tours>=B.repos&&!fight.melee&&blades.has(a.weapon))say('Il ne tient plus · un revers le trancherait',1.6)}
  else if(name==='draw'&&B.pret&&!a.k){const p=B.pret;B.pret=null;if(p.chair)tailler(p)}
  if(name==='round')B.tours++
  if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on){for(const p of name==='mend'?[e.p]:fighters)rendre(p);if(B.bas&&(name!=='mend'||B.bas.p===e.p)){world.remove(B.bas.g);B.bas=null}}
 })
 function rendre(p){
  const T8=p.tronc10;if(!T8)return;for(const m of T8.L)m.removeFromParent();p.shorts.children[0].geometry=T8.entier;p.tronc10=null;corpsNu.torse?.(p)
  if(p.agonie?.tronc){p.agonie.tronc=false;p.agonie.phase='mort';p.agonie.pose='ventre';p.agonie.i++;setJoint(p,'body',identity);for(const l of p.legs){const z=l.f<0?'jambeG':'jambeD';if(p.outfit==='armure'&&p.corps.fer[z]>0)for(const n of zoneJoints(z))setJoint(p,n,identity);else l.skin.forEach(m=>{m.visible=true})}if(p.outfit!=='armure'){p.bare.visible=p.outfit==='nu';p.shorts.children[1].visible=p.outfit==='short'}for(const z of p.corps.perdu)dressLimb(p,z)}
 }
}
//@@ meurtri.js
'use strict'
const meurtri={on:true,max:16,bras:.34}
if(!R.software){
 const M=meurtri,NM=M.max,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),noms10=['torse','epaule','bras','avant','coude','poing','cuisse','mollet','genou','pied'],alea10=(a,b)=>a+(b-a)*Math.random()
 const numero=(nom,gauche)=>{const i=noms10.indexOf(nom);return i<1?0:i*2-(gauche?1:0)},long10=nom=>['bras','avant','cuisse','mollet'].includes(nom)
 const marquer10=(g,n)=>{if(g&&!g.attributes.part10)g.setAttribute('part10',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(n),1));return g}
 {const c0=chair;chair=function(nom,lod,gauche){return marquer10(c0(nom,lod,gauche),numero(nom,gauche))}}
 const TT={value:0},GG={value:gore?1:0}
 const vert10=`attribute float part10;varying vec3 vPe10;varying float vIe10,vRo10;uniform vec4 imp10,souf10;`
 const frag10=`varying vec3 vPe10;varying float vIe10,vRo10;uniform vec4 mA10[${NM}],mB10[${NM}],mC10[${NM}],eM10,eN10;uniform int nM10;uniform float tM10,gM10;float hP10=0.,luit10=0.,sec10=0.;${saignee.glsl||'uniform vec4 filets10[8];uniform vec2 eclat10;float brun10(vec3 p){return .5;}vec2 couler10(float a,vec3 b){return vec2(0.);}'}`
 const teint10=`{
  vec3 P=vPe10,base=diffuseColor.rgb,c=base;float id=floor(vIe10+.5),clair=smoothstep(.05,.26,dot(base,vec3(.3,.6,.1))),n1=.5,n2=.5,n3=.5,px=length(fwidth(P));
  if(nM10>0||eM10.x+eM10.z+eM10.w>.03){n1=brun10(P*26.+7.);n2=brun10(P*78.);n3=brun10(P*8.5+3.);} // une peau neuve ne coûte presque rien
  #ifdef USE_SKINNING
  float mb10=max(smoothstep(.34,.52,abs(P.x)),smoothstep(.02,-.16,P.y)); // du tronc (0) aux membres (1), sans marche à la couture
  #else
  float mb10=id<.5?0.:1.;if(id>=11.&&id<=14.||id>=3.&&id<=6.)n3=brun10(P*vec3(8.5,5.,8.5)+id);
  #endif
  // La terre : devant, derrière, et d'abord là où ça frotte.
  {float av=smoothstep(.10,-.12,P.z),te=mix(mix(eM10.w,eM10.z,av),max(eM10.z,eM10.w)*.8,mb10),k=smoothstep(1.-te*.80,1.12-te*.45,n3*.62+n1*.30+n2*.16);if(te>.02){vec3 b=mix(vec3(.40,.25,.13),vec3(.16,.085,.040),clair)*(.75+.5*n2);c=mix(c,b,k*.80);sec10=k*.8;hP10+=k*.0012*n2;}}
  // Les côtes, sous la peau tirée.
  if(id<.5&&eM10.y>.01){float x=abs(P.x),m=smoothstep(.09,.17,x)*(1.-smoothstep(.24,.33,x))*smoothstep(.19,.26,P.y)*(1.-smoothstep(.43,.50,P.y))*(1.-.45*smoothstep(-.02,.16,P.z)),r=sin((P.y+.26*x-.10*P.z)*108.);hP10+=.0036*eM10.y*m*r;c*=1.-eM10.y*m*(.10+.13*smoothstep(.1,-.9,r));float s=exp(-P.x*P.x/.0007)*smoothstep(.10,.2,P.y)*(1.-smoothstep(.42,.55,P.y))*smoothstep(.0,-.1,P.z);hP10-=.0022*eM10.y*s;}
  // L'axe d'un membre : le sang y descend de l'attache vers le bout.
  #ifdef USE_SKINNING
  float co10=mod(id,2.)<.5?1.:-1.;vec3 O10=id<10.?vec3(co10*.435,.47,0.):vec3(co10*.222,.025,0.),D10=id<10.?vec3(co10*.6428,-.766,0.):vec3(0.,-1.,0.);
  #else
  vec3 O10=vec3(0.),D10=id<.5?vec3(0.,-1.,0.):vec3(0.,1.,0.);
  #endif
  vec3 E10=cross(vec3(0.,0.,1.),D10);
  for(int i=0;i<${NM};i++){
   if(i>=nM10)break;vec4 A=mA10[i];if(abs(A.w-id)>.4&&dot(P-A.xyz,P-A.xyz)>.045)continue;
   vec4 B=mB10[i],C=mC10[i];float age=tM10-C.w,k=floor(B.w*.25+.01),dg=B.w-4.*k,g=fract(sin(dot(A.xyz,vec3(127.1,311.7,74.7)))*4375.85);vec3 r=P-A.xyz;
   vec3 rouge=mix(base*vec3(1.05,.46,.40)+vec3(.085,.002,.002),base*vec3(1.02,.42,.38)+vec3(.13,.008,.010),clair);
   if(k<.5){
    float R=B.x,q=length(r)/R;if(q<1.7){
     float e=q+.55*(n3-.5)+.24*(n1-.5),m=smoothstep(1.02,.42,e),mur=smoothstep(4.,10.,age),vieux=smoothstep(20.,42.,age);
     vec3 violet=mix(base*vec3(.52,.27,.72)+vec3(.018,.0,.034),base*vec3(.50,.22,.52)+vec3(.012,.0,.055),clair),noyau=mix(base*vec3(.24,.12,.30)+vec3(.003,.0,.010),base*vec3(.22,.10,.26)+vec3(.006,.0,.022),clair),jaune=mix(base*vec3(1.12,1.0,.34)+vec3(.012,.014,.0),base*vec3(.86,.78,.26),clair);
     float h=smoothstep(1.50,1.02,e)*smoothstep(.50,.98,e)*max(vieux,.35*mur)*(.45+.2*dg);c=mix(c,jaune,clamp(h,0.,.85));
     vec3 t=mix(rouge,violet,mur*(.72+.28*n1));t=mix(t,noyau,smoothstep(.62,.12,e)*mur*clamp(dg-.6,0.,1.4)*.62);
     c=mix(c,t,m*(.60+.13*dg));c=mix(c,rouge*.62,m*(1.-mur)*smoothstep(.62,.80,n2)*.55); // des piqûres rouges sous la peau, au début
     float d=max(0.,1.-q*q);hP10+=.0028*dg*d*d*(1.-.6*vieux);luit10=max(luit10,.22*m*(1.-vieux));}
    continue;
   }
   float l=length(B.xyz);vec3 d=B.xyz/l,N=cross(d,C.xyz);float u=dot(r,d)/l,v=dot(r,C.xyz),w=dot(r,N);
   if(k<1.5){
    if(gM10<.5){ // une bande de toile à la place
     float a=abs(v+.004*sin(u*7.+g*9.)),b=smoothstep(.031+px,.031,a)*(id<.5?smoothstep(1.35,1.30,abs(u))*step(-.16,w):1.);if(b>0.){float f=.5+.5*sin((v+u*l*.35)*900.),e=smoothstep(.019,.031,a);c=mix(c,vec3(.74,.67,.52)*(.82+.14*f+.10*n1)*(1.-.30*e),b);hP10=mix(hP10,.0045*(1.-e*e)+.0006*f,b);sec10=max(sec10,b);luit10*=1.-b;}continue;}
    if(abs(u)<1.12&&abs(v)<.11&&w>-.17){
     float s=v+.0045*sin(u*7.+g*20.)+.0036*(n1-.5),f=max(0.,1.-u*u),W=(dg<1.5?.0036:dg<2.5?.0088:.0135)*pow(f,.46)*(.80+.42*n1)*smoothstep(0.,.10,age),a=abs(s),p=max(px*.75,.0008),croute=smoothstep(24.,44.,age)*(dg<2.5?1.:.6);
     float plaie=smoothstep(W+p,W-p,a)*step(.0001,W),fond=smoothstep(W*.62,0.,a),levre=smoothstep(W*2.6+.004,W*1.05,a)*(1.-plaie)*smoothstep(0.,.25,f),feu=exp(-a*a/(.00022+.00042*dg))*smoothstep(0.,.5,f);
     c=mix(c,rouge,feu*(.42+.12*dg)*(1.-.35*croute));c=mix(c,mix(base*1.22+vec3(.09,.016,.014),base*1.08+vec3(.10,.0,.0),clair),levre*.62*(1.-croute));
     vec3 chairs=mix(vec3(.46,.022,.026),vec3(.085,.0,.004),fond),seche=vec3(.082,.018,.010)*(.55+.9*n2);c=mix(c,mix(chairs,seche,croute),plaie);
     hP10+=(levre*.0019*dg-fond*plaie*.0050*dg*.5)*(1.-croute)+plaie*croute*(.0025+.0022*n2);luit10=max(luit10*(1.-plaie*croute),plaie*(1.-croute)*.95);sec10=max(sec10*(1.-plaie),plaie*croute*.6);
    }
    // Ce qui en coule : deux ou trois filets qui descendent, puis sèchent.
    if(dg>1.5&&w>-.24)for(int j=0;j<3;j++){float jj=float(j),z=fract(g*(17.+jj*31.7)+jj*.37),uj=(jj-1.)*.52+.34*(z-.5);vec3 S=A.xyz+d*l*uj;float s=dot(P-S,D10);if(s<-.004||abs(A.w-id)>.4)continue;
     float L=(.05+.13*z+.05*dg)*(dg-1.)*.8*(1.-exp(-max(0.,age-.25-jj*.6)*.42));if(s>L+.012)continue;float px10=dot(P-O10,E10),da=atan(px10,-P.z)-atan(dot(S-O10,E10),-S.z);da-=6.2831853*floor(da/6.2831853+.5);
     float dx=length(vec2(px10,P.z))*da+.007*sin(s*27.+g*40.)-.007*sin(g*40.)+.003*sin(s*66.+z*30.),W=(.0038+.0030*z)*(1.+.22*sin(s*41.+z*9.))*mix(1.25,.9,clamp(s/.05,0.,1.)),b=s-L;W+=.0032*exp(-b*b*9000.);if(b>0.)W*=sqrt(max(0.,1.-b*b*7500.));
     float q=1.-abs(dx)/max(W,.0004);if(q>0.){float t=smoothstep(0.,.30,q),vx=smoothstep(34.,60.,age);c=mix(c,mix(mix(vec3(.36,.008,.012),vec3(.18,.0,.004),sqrt(q)),vec3(.085,.016,.010),vx*.8),t);hP10+=.0030*sqrt(q)*(1.-.7*vx);luit10=max(luit10,t*(1.-vx));}}
    continue;
   }
   // Des éraflures : des traits serrés, rosés, quelques points de sang ; elles croûtent vite.
   if(abs(u)<1.15&&abs(v)<.12&&w>-.17){
    float R=.034+.012*dg,m=smoothstep(1.05,.55,length(vec2(u*(1.+.3*n3),v/R))+.5*(n3-.5)),s=sin(v*430.+n3*9.+u*2.),t=smoothstep(.35,.95,s)*smoothstep(.30,.62,brun10(vec3(u*l*22.,v*260.,g*30.))),cr=smoothstep(12.,30.,age);
    c=mix(c,rouge,m*.45*(1.-.5*cr));c=mix(c,mix(vec3(.34,.030,.026),vec3(.10,.030,.018),cr),m*t*.80);c=mix(c,vec3(.36,.012,.014),m*smoothstep(.74,.84,n2)*.75*(1.-cr));hP10-=.0011*m*t*(1.-1.8*cr);sec10=max(sec10,m*.35*cr);
   }
  }
  // Le sang du moignon passe aussi sur le torse nu.
  if(id<.5){vec2 k=couler10(0.,P);if(eclat10.x+eclat10.y>.01){float z=(P.x<0.?eclat10.x:eclat10.y)*smoothstep(.16,.34,abs(P.x))*smoothstep(.16,.40,P.y);if(z>.01){float n=brun10(P*9.+3.)*.55+n1*.3+n2*.15,l=.78-.34*z,q=smoothstep(l,l+.02,n);k=max(k,vec2(q,q*smoothstep(l,l+.14,n)*.8));}}if(k.x>.003){c=mix(c,mix(vec3(.38,.007,.012),vec3(.20,.001,.005),k.y),k.x);hP10+=.004*k.y*k.x;luit10=max(luit10,k.x);sec10*=1.-k.x;}}
  // La sueur : un film qui brille, et des perles.
  if(eM10.x>.02){float f=eM10.x*(1.-sec10);luit10=max(luit10,f*.42*(.55+.65*n3));if(px<.0042&&f>.18){vec3 G=P*60.,I=floor(G),F=fract(G)-.5;float z=fract(sin(dot(I,vec3(12.99,78.23,37.72)))*4375.5);if(z<f*.42){vec3 o=vec3(fract(z*97.),fract(z*57.),fract(z*31.))-.5;float b=1.-length(F-o*.45)/(.20+.22*fract(z*13.));if(b>0.){hP10+=.0016*sqrt(b);luit10=max(luit10,.95*smoothstep(0.,.2,b));c*=1.-.10*smoothstep(.5,0.,b);}}}}
  diffuseColor.rgb=c;
 }`
 const relief10=`{float px=length(fwidth(vPe10)),k=smoothstep(.0075,.0022,px);if(k>0.){vec2 dh=vec2(dFdx(hP10),dFdy(hP10))*k;vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);vec3 n9=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));normal=dot(n9,n9)>.5?n9:normal;}}`
 function matiere10(couleur){
  const m=new T.MeshPhongMaterial({color:couleur,vertexColors:true,specular:0}),F={A:Array.from({length:NM},()=>new T.Vector4(0,0,0,-9)),B:Array.from({length:NM},()=>new T.Vector4()),C:Array.from({length:NM},()=>new T.Vector4(0,0,0,-99)),n:{value:0},etat:{value:new T.Vector4(0,0,0,0)},etat2:{value:new T.Vector4(0,0,0,0)},imp:{value:new T.Vector4(0,0,0,0)},souf:{value:new T.Vector4(0,0,-9,0)},filets:null}
  m.userData.peau=true;m.userData.fiche10=F;m.customProgramCacheKey=()=>'peau10'
  m.onBeforeCompile=s=>{
   const f=F.filets||{value:Array.from({length:8},()=>new T.Vector4()),eclat:{value:new T.Vector2()}};Object.assign(s.uniforms,{mA10:{value:F.A},mB10:{value:F.B},mC10:{value:F.C},nM10:F.n,eM10:F.etat,eN10:F.etat2,imp10:F.imp,souf10:F.souf,tM10:TT,gM10:GG,filets10:f,eclat10:f.eclat})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+vert10)
    .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
     vIe10=part10;vPe10=position;vRo10=.10; // un peu de sang partout, comme au visage (.157 en moyenne) : sans lui le corps tire vers le jaune
     #ifdef USE_SKINNING
     // Le sang affleure au coude, au genou, aux doigts et aux orteils, comme aux joues.
     {vec3 q9=vec3(abs(position.x),position.yz),a9=q9-vec3(.665,.200,.050),b9=q9-vec3(.222,-.285,-.085),c9=q9-vec3(.945,-.120,-.02),d9=(q9-vec3(.225,-.700,-.235))*vec3(.7,1.3,1.);vRo10+=.60*exp(-dot(a9,a9)/.0036)+.60*exp(-dot(b9,b9)/.0040)+.42*exp(-dot(c9,c9)/.0060)+.50*exp(-dot(d9,d9)/.0040);}
     #endif
     #ifdef USE_SKINNING
     const bool os10=false,cousu9=true; // corpsnu.js : une seule peau ; elle plie et respire selon l'endroit, pas selon le morceau, sinon la couture s'ouvre
     #else
     const bool cousu9=false;
     bool os10=part10>2.5&&part10<6.5||part10>10.5&&part10<14.5;if(os10)vPe10.y*=${M.bras.toFixed(2)};
     #endif
     float en10=0.;vec3 rr10=vPe10-imp10.xyz;if(abs(part10-souf10.z)<.4||cousu9&&souf10.z>-5.){float q=dot(rr10,rr10);en10=exp(-q/.0110)*imp10.w;float o=length(rr10);objectNormal=normalize(objectNormal-(2.*en10/.0110)*(rr10-normal*dot(rr10,normal))*.8);en10+=souf10.w*sin(o*34.-tM10M)*exp(-q/.05);}`.replace('-tM10M','+souf10.w*900.'))
    .replace('#include <begin_vertex>',`#include <begin_vertex>
     if(en10!=0.)transformed-=normal*en10/(os10?vec3(1.,.34,1.):vec3(1.));
     if(cousu9||part10<.5){float th=smoothstep(.20,.42,position.y)*(1.-smoothstep(.56,.69,position.y))*(1.-smoothstep(.20,.36,abs(position.x))),ve=exp(-(position.y-.17)*(position.y-.17)/.016-position.x*position.x/.045)*smoothstep(.02,-.10,position.z);transformed+=normal*souf10.x*th;transformed.z+=souf10.y*ve;}`)
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+frag10)
    .replace('#include <color_fragment>','#include <color_fragment>\n'+teint10)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relief10)
   teint.eclairer(s,{creux:'clamp(pow(max((vColor.g-.54)/.46,0.),1.11),0.,1.)',rouge:'vRo10',suite:'{float w9=mix(60.,95.,luit10);brille=vec4(brille.x*(1.-.8*sec10),brille.y,brille.z*(1.-.8*sec10)+.0374*luit10*(w9*.5+1.),w9);frange9*=1.-.6*sec10;}'})
  }
  return m
 }
 const vetir10=p=>{
  if(!M.on||!p.chair||p.light||p.roi||!fighters.includes(p)&&!p.extra)return;const avant=p.skinMat;if(avant===p.peau10)return
  const m=p.peau10??=matiere10(avant.color);m.color.copy(avant.color);if(p.filets10&&!m.userData.fiche10.filets)m.userData.fiche10.filets=p.filets10
  p.skinMat=m;for(const q of [...[...p.hands,...p.legs].flatMap(o=>o.skin),p.bare,p.shorts.children[0]])if(q.material===avant)q.material=m;marquer10(p.bare.geometry,99)
 }
 {const i0=incarner;incarner=function(p){if(p.peau10&&p.skinMat!==p.peau10&&!p.skinMat.userData.peau){ }i0(p);vetir10(p)}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,gore&&p.peau10&&p.skinMat===p.peau10?0:n)}}
 if(figurines.pret)for(const p of fighters)vetir10(p)
 const mal=p=>p.meurtri10??={L:[],sueur:0,cotes:0,av:0,ar:0,imp:{t:9,a:0,ventre:0},coupe:0}
 const partDe=(p,z,parade)=>{
  if(z==='torse')return [p.shorts.children[0],'torse',false];const g=z.endsWith('G'),o=(z.startsWith('bras')?p.hands:p.legs)[g?0:1],k=parade||Math.random()<.62?1:0;return z.startsWith('bras')?[o.skin[1+k],k?'avant':'bras',g]:[o.skin[k],k?'mollet':'cuisse',g]}
 function surface10(m,nom,P,D,p,g9){
  if(p?.corps9&&nom!=='torse'){const r=corpsNu.toucher(p,nom,g9,P,D,q1);if(r)return r}
  m.updateWorldMatrix(true,false);const g=chairDe(m,nom),A=g.attributes.position,N=g.attributes.normal,l=long10(nom),e=m.matrixWorld;v1.copy(P);m.worldToLocal(v1);m.getWorldQuaternion(q1).invert();v2.copy(D).applyQuaternion(q1);let b=0,s0=9
  for(let i=0;i<A.count;i++){const x=A.getX(i)-v1.x,y=(A.getY(i)-v1.y)*(l?M.bras:1),z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0)+(l&&abs(A.getY(i))>.52?.05:0);if(s<s0){s0=s;b=i}}
  return {x:A.getX(b),y:A.getY(b)*(l?M.bras:1),z:A.getZ(b),nx:N.getX(b),ny:N.getY(b),nz:N.getZ(b)}
 }
 const chairDe=(m,nom)=>m.entier10||nom==='torse'&&m.geometry.attributes.part10===undefined?chair(nom,0):m.geometry
 function porter(p,z,kind,deg,taille,P,D,sens,parade){
  if(!p.peau10)return;const [m,nom,g]=partDe(p,z,parade);if(!m?.geometry||!m.geometry.attributes.position)return;const o=mal(p),s=surface10(m,nom,P,D,p,g),part=p.corps9?corpsNu.partie(nom,g):numero(nom,g)
  const voisin=o.L.find(q=>q.part===part&&q.kind===kind&&hypot(q.x-s.x,q.y-s.y,q.z-s.z)<(kind===0?.10:.035));if(voisin&&(kind!==1||Math.random()<.5)){voisin.deg=min(3,voisin.deg+1);voisin.taille*=kind?1.06:1.14;voisin.ne=kind===0?max(voisin.ne,t-3):t;ecrire(p);return voisin}
  const q={part,kind,deg:min(3,deg),taille,x:s.x,y:s.y,z:s.z,ne:t,dx:1,dy:0,dz:0,mx:0,my:1,mz:0}
  if(kind){v3.copy(sens).applyQuaternion(q1);v4.set(s.nx,s.ny,s.nz).normalize();v3.addScaledVector(v4,-v3.dot(v4));if(v3.lengthSq()<.02)v3.set(-v4.z,.2,v4.x);v3.normalize();q.dx=v3.x;q.dy=v3.y;q.dz=v3.z;v3.crossVectors(v4,v3).normalize();q.mx=v3.x;q.my=v3.y;q.mz=v3.z}
  o.L.push(q);while(o.L.length>NM)o.L.splice(o.L.reduce((b,x,i,L)=>x.deg<L[b].deg||x.deg===L[b].deg&&x.ne<L[b].ne?i:b,0),1);ecrire(p);return q
 }
 M.porter=porter
 function ecrire(p){const F=p.peau10.userData.fiche10,L=mal(p).L;L.forEach((q,i)=>{F.A[i].set(q.x,q.y,q.z,q.part);if(q.kind)F.B[i].set(q.dx*q.taille,q.dy*q.taille,q.dz*q.taille,q.kind*4+q.deg);else F.B[i].set(q.taille,0,0,q.deg);F.C[i].set(q.mx,q.my,q.mz,q.ne)});F.n.value=L.length}
 function plier10(p,z,s,force,mou){const o=mal(p);if(!p.peau10||!s)return;Object.assign(o.imp,{t:0,a:force,x:s.x,y:s.y,z:s.z,part:s.part,ventre:z==='torse'&&s.z<.05&&s.y<.36?force*(mou?1.9:.8):0});if(o.imp.ventre>.03)o.coupe=t+.75+12*force}
 const taille10={hands:.062,kick:.095,rush:.12,shove:.05,onde:.07,lutte:.066,slam:.13,barrel:.15,hammer:.125}
 const contact10=(p,q,h,z)=>{if(p.touche9&&t-p.toucheA<.12)return v2.copy(p.touche9);const y=places[z]?.y??1.2;return v2.set(p.x+.36*sin(h),p.floor+y+alea10(-.10,.10),p.z+.36*cos(h))}
 const course10=(q,h)=>{const c=q.cote||(q.second?-1:1);return q.geste==='plongeant'||q.geste==='appuye'?V(-.45*sin(h)+.25*cos(h)*c,-1,-.45*cos(h)-.25*sin(h)*c):V(-c*cos(h),q.geste==='revers'?.10:.42*(Math.random()-.35)*c,c*sin(h))}
 function recevoir(p,q,kind,h,z,full,parade){
  const lame=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear'),lourd=q.weapon==='hammer'&&kind==='hit'||kind==='barrel'||kind==='slam'||kind==='rush'||full>=14,D=V(sin(h),0,cos(h)),P=contact10(p,q,h,z).clone();let s
  if(lame){const pique=q.weapon==='spear',n=p.corps?.coups[z]||0;s=porter(p,z,1,pique?2:clamp(n+(Math.random()<.35?1:0),1,3),pique?.020:z==='torse'?alea10(.095,.165):alea10(.048,.075),P,D,course10(q,h),parade)}
  else s=porter(p,z,0,lourd?2:1,(taille10[kind==='hit'?q.weapon:kind]||.08)*(z==='torse'?1:.72)*alea10(.88,1.15),P,D,V(0,1,0),parade)
  if(s&&(kind==='barrel'||kind==='slam'))porter(p,z,2,2,.11,P.clone().add(V(0,.08,0)),D,V(cos(h),.3,-sin(h)))
  plier10(p,z,s,clamp(.012+full*.0014,.014,.036)*(lame?.55:1),!lame)
 }
 const nettoyer=p=>{const o=p.meurtri10;if(!o)return;o.L.length=0;Object.assign(o,{sueur:0,cotes:0,av:0,ar:0,coupe:0});o.imp.t=9;if(p.peau10){const F=p.peau10.userData.fiche10;F.n.value=0;F.etat.value.set(0,0,0,0);F.imp.value.w=0;F.souf.value.set(0,0,-9,0)}}
 listeners.push((name,e)=>{
  if(name==='mend')nettoyer(e.p)
  else if(name==='gore')GG.value=e.on?1:0
  else if(name==='hit'&&e.p.corps&&e.spot&&e.p.peau10&&e.spot.z!=='tete'){if(e.spot.nu)recevoir(e.p,e.q,e.kind,e.h,e.spot.z,e.full||e.points)}
  else if(name==='cut'&&e.parade&&e.p.peau10)recevoir(e.p,e.q||other(e.p),'hit',e.h??angle(e.p,other(e.p)),e.z,10,true)
  else if(name==='bare'&&e.p.peau10&&e.z!=='tete'){const p=e.p,z=e.z,h=e.h??p.h+PI;for(let i=0;i<(z==='torse'?2:1);i++){const w=h+alea10(-1.1,1.1),y=places[z].y+alea10(-.12,.16);porter(p,z,2,1+(Math.random()<.4),z==='torse'?.10:.055,V(p.x+.36*sin(w),p.floor+y,p.z+.36*cos(w)),V(sin(w),0,cos(w)),V(cos(w)*.8,alea10(-.6,.6),-sin(w)*.8))}
   const b=Math.round(p.bleus?.[z]||0);for(let i=0;i<min(2,b);i++){const w=h+alea10(-.7,.7),s=porter(p,z,0,1,z==='torse'?.085:.055,V(p.x+.36*sin(w),p.floor+places[z].y+alea10(-.1,.12),p.z+.36*cos(w)),V(sin(w),0,cos(w)),V(0,1,0));if(s)s.ne=t-7;}if(b)ecrire(p)}
  else if(name==='tick'){TT.value=t
   for(const p of fighters){const o=p.meurtri10,F=p.peau10?.userData.fiche10;if(!F||!p.corps)continue;const m=mal(p),k=min(1,e.d*.5),las=typeof fatigue==='function'?fatigue(p):0,nu=p.shorts.visible||p.hands.some(q=>q.nu)||p.legs.some(q=>q.nu);if(!nu)continue
    m.sueur+=(clamp(.10+las*.9+.25*(1-p.tenue))-m.sueur)*k*.6;m.cotes+=(clamp(.38+.62*las+(p.haleine||0)*.4)-m.cotes)*k
    if(p.k==='fall'&&p.landed!==m.chu&&p.u>.24){m.chu=p.landed;const dos=true;m.ar=min(1,m.ar+(dos?.36:.12));m.av=min(1,m.av+.10);if(p.shorts.visible&&p.bounces>0){const w=p.h+alea10(-.7,.7);porter(p,'torse',2,1,.10,V(p.x+.3*sin(w),p.floor+alea10(1.0,1.35),p.z+.3*cos(w)),V(sin(w),0,cos(w)),V(cos(w),.4,-sin(w)))}}else if(p.k!=='fall')m.chu=undefined
    if(p.k==='agonie'&&(p.agonie?.pose==='rampe'||p.agonie?.pose==='ventre'))m.av=min(.95,m.av+e.d*.22)
    const terre=p.marques?.terre||0;F.etat.value.set(m.sueur,m.cotes,min(1,m.av+terre*.12),min(1,m.ar+terre*.16))
    const i=m.imp;i.t+=e.d;const a9=i.t<.9?i.a*Math.exp(-i.t*6.5)*(cos(i.t*27)):0,c=p.choc?.phase||0,libre=t>m.coupe?1:0;m.air=mix(m.air??1,libre,min(1,e.d*(libre?3:16)))
    if(i.t<.9){F.imp.value.set(i.x,i.y,i.z,a9);F.souf.value.z=i.part;F.souf.value.w=i.a*.16*Math.exp(-i.t*7)*(i.t>.03?1:0)}else if(F.souf.value.z>-5){F.imp.value.w=0;F.souf.value.z=-9;F.souf.value.w=0}
    F.souf.value.x=(.0035+.0085*las)*sin(c)*m.air+.010*(1-m.air);F.souf.value.y=i.t<1.1?i.ventre*Math.exp(-i.t*3.6)*(1+.35*sin(i.t*21)):0
   }
  }
 })
 {const c0=fight.corps;fight.corps=(p,d)=>{const o=c0?.(p,d);if(!o)return o;const m=p.meurtri10;if(!m||t>m.coupe||p.k&&p.k!=='hurt')return o;const w=ease(clamp((m.coupe-t)/.45));o.rx-=.20*w;o.py-=.045*w;o.tx+=.16*w;return o}}
}
//@@ corpsnu.js
'use strict'
const corpsNu={pret:false,geo:new Map(),os:29,jambe:.3067,bras:.34,hanche:[.222,.025],epaule:[.435,.47],ourlet:-.222}
if(!R.software){
 const C=corpsNu,LJ=C.jambe,LB=C.bras,TOR=50*PI/180,A40=40*PI/180,NOMS=['corps','delto','haut','bras','coude','avant','tors1','tors2','poing','cuisse','genou','tibia','pied','hanche']
 const un=V(1,1,1),un9=V(1,1,1),X0=V(1,0,0),Y0=V(0,1,0),cadre=new T.Object3D(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),q4=new T.Quaternion(),qp9=new T.Quaternion(),q0=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),mp9=new T.Matrix4(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),k9=V(),a9=V(),Uf=[V(-sin(A40),-cos(A40),0),V(sin(A40),-cos(A40),0)]
 const TAILLE=27,BASSIN=28,rang=(i,g)=>i===0?0:i===14?BASSIN:i===15?TAILLE:i+(g?13:0)
 C.lire=B=>{
  const n=B[0]|B[1]<<8|B[2]<<16,h=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),L=[];let o=4+n
  const plan=(m,k)=>{const N=m*k,R9=new Float64Array(N);for(let c=0;c<k;c++){let x=0;for(let i=0;i<m;i++){const j=c*m+i,d=B[o+j]|B[o+N+j]<<8;x+=d>32767?d-65536:d;R9[i*k+c]=x}}o+=N*2;return R9},octets=(m,k)=>{const R9=new Float32Array(m*k);for(let c=0;c<k;c++)for(let i=0;i<m;i++)R9[i*k+c]=B[o+c*m+i];o+=m*k;return R9}
  for(const [nom,lod,v,f,skin,vus] of h.p){
   const P=Float32Array.from(plan(v,3),x=>x*h.u),O=plan(v,2),N=new Float32Array(v*3),K=octets(v,3).map(x=>x/140),J=skin&&octets(v,4),W=skin&&octets(v,4).map(x=>x/255),I=Uint16Array.from(plan(f,3))
   for(let i=0;i<v;i++){let x=O[i*2]/2000,y=O[i*2+1]/2000;const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const s=1/hypot(x,y,z);N[i*3]=x*s;N[i*3+1]=y*s;N[i*3+2]=z*s}
   L.push({nom,lod,P,N,K,J,W,I,vus})
  }
  return L
 }
 const cleDe=(nom,lod,g)=>nom+(lod?'~':'')+(g?'-':''),vetu=p=>(p.outfit!=='armure'||p.enBraies)&&(!p.tronc10||!!p.tronc10.bassin)
 C.forme=(nom,lod=0,g=false)=>C.geo.get(cleDe(nom,lod?1:0,g))
 const demis9=new Map()
 C.entre=(lod,g,[de,a])=>{const cle=cleDe('bras',lod?1:0,g)+de+' '+a;let G=demis9.get(cle);if(G)return G
  const B=C.forme('bras',lod,g),P=B.attributes.position.array,I=B.index.array,u=Uf[1],l=i=>((abs(P[i*3])-C.epaule[0])*u.x+(P[i*3+1]-C.epaule[1])*u.y)/LB;G=new T.BufferGeometry();for(const k in B.attributes)G.setAttribute(k,B.attributes[k]);const X=[]
  if(de>0){const Q=P.slice(),K=B.attributes.color?.array.slice(),J=B.attributes.skinIndex.array.slice(),W=B.attributes.skinWeight.array.slice(),cz=C.epaule[2]||0;for(let i=0;i<Q.length/3;i++){const L=l(i);if(L>=max(de,.95))continue;const k=ease(clamp((de-L)/.24)),s=P[i*3]<0?-1:1,ax=s*(C.epaule[0]+u.x*L*LB),ay=C.epaule[1]+u.y*L*LB,loin=hypot(P[i*3]-ax,P[i*3+1]-ay,P[i*3+2]-cz),r=(1-.17*k)*(loin>.104?.104/loin:1);if(L>=de&&loin<=.104)continue;Q[i*3]=ax+(P[i*3]-ax)*r;Q[i*3+1]=ay+(P[i*3+1]-ay)*r;Q[i*3+2]=cz+(P[i*3+2]-cz)*r;if(K)for(let c=0;c<3;c++)K[i*3+c]*=1-.45*k
    const e=max(ease(clamp((de-L)/.10)),ease(clamp((loin-.100)/.025))),h=s<0?15:2,w=new Map([[h,e]]);for(let c=0;c<4;c++){const v=W[i*4+c]*(1-e);if(v>0)w.set(J[i*4+c],(w.get(J[i*4+c])||0)+v)}const T9=[...w].sort((p,q)=>q[1]-p[1]).slice(0,4),n=T9.reduce((q,o)=>q+o[1],0);for(let c=0;c<4;c++){J[i*4+c]=T9[c]?.[0]||0;W[i*4+c]=(T9[c]?.[1]||0)/n}}
   G.setAttribute('skinIndex',new T.BufferAttribute(J,4));G.setAttribute('skinWeight',new T.BufferAttribute(W,4));G.setAttribute('position',new T.BufferAttribute(Q,3));if(K)G.setAttribute('color',new T.BufferAttribute(K,3))}
  for(const q of B.groups){const n0=X.length;for(let i=q.start;i<q.start+q.count;i+=3){const m=(l(I[i])+l(I[i+1])+l(I[i+2]))/3;if(m>=de-(de>0?.42:0)&&m<=a)X.push(I[i],I[i+1],I[i+2])}G.addGroup(n0,X.length-n0,q.materialIndex)}
  G.setIndex(new T.BufferAttribute(new Uint16Array(X),1));G.boundingSphere=B.boundingSphere;demis9.set(cle,G);return G}
 const ombre9=(x,y,z,nx,ny,nz)=>{const r=hypot(x,z)||1e-4,dy=1.06-y,l=hypot(x,dy,z),h=l/.40,o=clamp(.5*((ny*dy-nx*x-nz*z)/l*h+1)/(h*h))**1.5,d=r<.2&&y>.55?0:hypot(r-.2,y-.68);return (1-.35*o-.15*(.5-.5*z/r)*Math.exp(-d*d/.0064))**.9}
 const nuque9=(q,i)=>{const x=q.P[i],y=q.P[i+1],z=q.P[i+2],r=hypot(x,z)||1e-4;if(y<.5||r>.4)return;const t9=.5-.5*z/r,rs=mix(.20,.165,ease((t9-.55)/.4))+.018*sin(PI*clamp(t9)),ys=mix(.68,.645,ease((t9-.6)/.4)),d=r<rs&&y>ys-.03?0:y>ys?max(0,r-rs):hypot(max(0,r-rs),y-ys),k=ease(t9/.72),w=mix(1,.55,k)*Math.exp(-d*d/.0042),o=mix(.86,.32,k),n=[x/r*o,-sqrt(1-o*o),z/r*o];let l=0;for(let c=0;c<3;c++){q.N[i+c]=mix(q.N[i+c],n[c],w);l+=q.N[i+c]**2}l=1/sqrt(l||1);for(let c=0;c<3;c++)q.N[i+c]*=l}
 const lisse9=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const adoucir9=q=>{const v=q.P.length/3,S=new Float32Array(v*3);for(let t9=0;t9<4;t9++){S.fill(0);for(let i=0;i<q.I.length;i+=3)for(let k=0;k<3;k++)for(let c=0;c<3;c++)S[q.I[i+k]*3+c]+=q.N[q.I[i+(k+1)%3]*3+c]+q.N[q.I[i+(k+2)%3]*3+c]
   for(let i=0;i<v;i++){const w=.72*lisse9(.30,.20,abs(q.P[i*3]))*lisse9(.60,.48,q.P[i*3+1]);if(w<.01)continue;const l=hypot(S[i*3],S[i*3+1],S[i*3+2])||1;let m=0;for(let c=0;c<3;c++){q.N[i*3+c]=mix(q.N[i*3+c],S[i*3+c]/l,w);m+=q.N[i*3+c]**2}m=1/sqrt(m||1);for(let c=0;c<3;c++)q.N[i*3+c]*=m}}}
 const mi13=.128,bord13=.106,haut13=.225
 C.retroussees=(lod,D,G)=>{const cle='retrousse'+(lod?1:0)+(D?'d':'')+(G?'g':'');let R=demis9.get(cle);if(R)return R
  const B=C.forme('braies',lod),A=B.attributes,S=[],mil=new Map();let I=Array.from(B.index.array)
  for(let i=0;i<A.position.count;i++){const w=new Map();for(let k=0;k<4;k++){const p=A.skinWeight.getComponent(i,k);if(p>.001){const o=A.skinIndex.getComponent(i,k);w.set(o,(w.get(o)||0)+p)}}S.push({p:[A.position.getX(i),A.position.getY(i),A.position.getZ(i)],n:[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],c:A.color.getX(i),l:A.lin9.getX(i),w,d:0})}
  if(!lod){const N=[],m=(a,b)=>{const k=min(a,b)*65536+max(a,b);let n=mil.get(k);if(n===undefined){const u=S[a],v=S[b],w=new Map(),q=(x,y)=>x.map((e,i)=>(e+y[i])/2);for(const o of [u,v])for(const [z,p] of o.w)w.set(z,(w.get(z)||0)+p/2);n=S.push({p:q(u.p,v.p),n:q(u.n,v.n),c:(u.c+v.c)/2,l:(u.l+v.l)/2,w,d:0})-1;mil.set(k,n)}return n}
   for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]],d=m(a,b),e=m(b,c),f=m(c,a);N.push(a,d,f,d,b,e,f,e,c,d,e,f)}I=N}
  for(const v of S){const d=v.p[0]>0;if(d?!D:!G)continue;const f=d?1:-1,x=v.p[0]*f-C.hanche[0],z=v.p[2],r=hypot(x,z)||1e-4,h=abs(atan2(x,-z)),t9=v.p[1]+mi13;if(t9>=haut13)continue
   const w=(1-lisse9(2.13,2.45,h))*(1-lisse9(.19,.235,r));if(w<.002)continue;let y,q
   if(t9>=.06){const u=(t9-.06)/(haut13-.06);y=bord13+u*(haut13-bord13);q=mix(.142,mix(max(r,.152)+.017,r,lisse9(.34,1,u)),lisse9(0,.30,u))}else{const u=(.06-t9)/.16;y=bord13-.006*lisse9(0,.1,u)-.05*u;q=mix(.142,.117,lisse9(0,.2,u))}
   const k=mix(1,q/r,w);v.p=[f*(C.hanche[0]+x*k),mix(v.p[1],y-mi13,w),z*k];v.d=min(1,w*3);v.c*=1-.34*w*Math.exp(-(((t9-.055)/.03)**2))
   const T9=w*(1-lisse9(.135,haut13,y)),o=rang(9,!d);for(const [j,p] of v.w)v.w.set(j,p*(1-T9));v.w.set(o,(v.w.get(o)||0)+T9)}
  const lieux=new Map(),de=S.map(v=>{const k=v.p.map(x=>Math.round(x*4e3)).join();let o=lieux.get(k);if(!o)lieux.set(k,o=[0,0,0]);return o})
  for(let i=0;i<I.length;i+=3){const [a,b,c]=[S[I[i]].p,S[I[i+1]].p,S[I[i+2]].p],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(let k=0;k<3;k++)for(let e=0;e<3;e++)de[I[i+k]][e]+=n[e]}
  const v9=S.length,P=new Float32Array(v9*3),N=new Float32Array(v9*3),K=new Float32Array(v9*3),L9=new Float32Array(v9),J=new Uint16Array(v9*4),W=new Float32Array(v9*4)
  S.forEach((v,i)=>{const l=hypot(...de[i])||1,m=v.n.map((x,k)=>mix(x,de[i][k]/l,v.d)),e=hypot(...m)||1,Q=[...v.w].sort((x,y)=>y[1]-x[1]).slice(0,4),s=Q.reduce((x,q)=>x+q[1],0)||1;P.set(v.p,i*3);N.set(m.map(x=>x/e),i*3);K.fill(v.c,i*3,i*3+3);L9[i]=v.l;Q.forEach(([j,p],k)=>{J[i*4+k]=j;W[i*4+k]=p/s})})
  R=new T.BufferGeometry();const set=(k,a,n)=>R.setAttribute(k,new T.BufferAttribute(a,n));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',L9,1);set('skinIndex',J,4);set('skinWeight',W,4);R.setIndex(new T.BufferAttribute(v9>65535?new Uint32Array(I):new Uint16Array(I),1));R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 C.chausse=(lod,g,sous)=>{const cle='chausse'+(lod?1:0)+(g?'g':'')+(sous?'s':'');let R=demis9.get(cle);if(R)return R
  const B=sous&&C.forme('sous-jambe',lod,g)||C.forme('jambe',lod,g),A=B.attributes,n=A.position.count,P=A.position.array.slice(),I=B.index.array,bas=C.hanche[1]-2*LJ,lieux=new Map(),de=new Uint32Array(n),L9=[];let sol=9
  for(let i=0;i<n;i++){const k=[0,1,2].map(c=>Math.round(P[i*3+c]*4e3)).join();let j=lieux.get(k);if(j===undefined){lieux.set(k,j=L9.length);L9.push({p:[P[i*3],P[i*3+1],P[i*3+2]],n:[0,0,0],v:new Set()});sol=min(sol,P[i*3+1])}de[i]=j}
  for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=de[I[i+k]],b=de[I[i+(k+1)%3]];if(a!==b){L9[a].v.add(b);L9[b].v.add(a)}}
  const normales=()=>{for(const v of L9)v.n=[0,0,0];for(let i=0;i<I.length;i+=3){const [a,b,c]=[0,1,2].map(k=>L9[de[I[i+k]]]),u=b.p.map((x,k)=>x-a.p[k]),w=c.p.map((x,k)=>x-a.p[k]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];for(const v of [a,b,c])for(let k=0;k<3;k++)v.n[k]+=N[k]}for(const v of L9){const l=hypot(...v.n)||1;v.n=v.n.map(x=>x/l)}}
  const pied=L9.map(v=>lisse9(bas+.035,bas-.025,v.p[1]));for(let t9=0;t9<(lod?7:18);t9++){const Q=L9.map((v,i)=>{const w=.6*pied[i],c=v.v.size;if(w<.01||!c)return v.p;const m=[0,0,0];for(const j of v.v)for(let k=0;k<3;k++)m[k]+=L9[j].p[k]/c;return v.p.map((x,k)=>mix(x,m[k],w))});Q.forEach((q,i)=>L9[i].p=q)}
  normales();L9.forEach((v,i)=>{const d=mix(.0075,.0185,pied[i])+.0045*lisse9(bas+.075,bas+.085,v.p[1])*lisse9(bas+.13,bas+.10,v.p[1]);v.p=v.p.map((x,k)=>x+v.n[k]*d);if(pied[i]>.4)v.p[1]=max(sol-.004,v.n[1]<-.45?mix(v.p[1],sol-.004,lisse9(-.45,-.8,v.n[1])):v.p[1])});normales()
  const N=new Float32Array(n*3),K=new Float32Array(n*3);for(let i=0;i<n;i++){const v=L9[de[i]];P.set(v.p,i*3);N.set(v.n,i*3);K.fill(min(1,A.color.array[i*3+1]*1.04),i*3,i*3+3)}
  R=new T.BufferGeometry();const set=(k,a,s)=>R.setAttribute(k,new T.BufferAttribute(a,s));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',new Float32Array(n).fill(-2),1);R.setAttribute('skinIndex',A.skinIndex);R.setAttribute('skinWeight',A.skinWeight);R.setIndex(B.index);R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 function batir(L){
  for(const q of L)if(q.nom==='torse')adoucir9(q)
  for(const q of L)if(q.nom!=='braies')for(let i=0;i<q.K.length;i+=3){const e=q.nom==='jambe'?1:ombre9(q.P[i],q.P[i+1],q.P[i+2],q.N[i],q.N[i+1],q.N[i+2]);for(let c=0;c<3;c++)q.K[i+c]*=.962*mix([.72,.54,.49][c],1,e);if(q.nom!=='jambe')nuque9(q,i)}
  for(const q of L)for(const g of q.nom==='bras'||q.nom==='jambe'?[false,true]:[false]){
   const v=q.P.length/3,P=q.P.slice(),N=q.N.slice(),I=q.I.slice(),G=new T.BufferGeometry(),set=(k,a,s)=>G.setAttribute(k,new T.BufferAttribute(a,s));if(g){for(let i=0;i<v;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
   set('position',P,3);set('normal',N,3);set('color',q.K,3)
   if(q.nom==='braies'){const T9=new Float32Array(v),K=new Float32Array(v*3);for(let i=0;i<v;i++){T9[i]=q.K[i*3+1]>.5?1:0;K.fill(q.K[i*3],i*3,i*3+3)}set('color',K,3);set('lin9',T9,1)}
   else set('part10',new Float32Array(v).fill(q.nom==='torse'?0:(q.nom==='bras'?6:14)-(g?1:0)),1)
   if(q.J){const J=new Uint16Array(v*4),de=q.nom==='braies'?[BASSIN,rang(13),rang(9),rang(13,true),rang(9,true),rang(10),rang(10,true)]:null;for(let i=0;i<v*4;i++)J[i]=q.W[i]?de?de[q.J[i]]:rang(q.J[i],g):0;set('skinIndex',J,4);set('skinWeight',q.W,4)}
   const U=Uf[1],bas=i=>q.nom==='bras'?((q.P[i*3]-C.epaule[0])*U.x+(q.P[i*3+1]-C.epaule[1])*U.y)/LB:(C.hanche[1]-q.P[i*3+1])/LJ
   const ranger=(G,I)=>{if(q.nom==='bras'||q.nom==='jambe'){const a=[],b=[];for(let i=0;i<I.length;i+=3)(bas(I[i])+bas(I[i+1])+bas(I[i+2])>3.06?b:a).push(I[i],I[i+1],I[i+2]);I=Uint16Array.from(a.concat(b));G.addGroup(0,a.length,0);G.addGroup(a.length,b.length,1)}G.setIndex(new T.BufferAttribute(I,1))}
   ranger(G,I);G.computeBoundingSphere();C.geo.set(cleDe(q.nom,q.lod,g),G)
   if(q.vus<I.length/3){const S=new T.BufferGeometry();for(const k in G.attributes)S.setAttribute(k,G.attributes[k]);ranger(S,I.slice(0,q.vus*3));S.boundingSphere=G.boundingSphere;C.geo.set(cleDe('sous-'+q.nom,q.lod,g),S)}
  }
 }
 const poser=(M,q,p)=>M.compose(p,q,un),selon=(M,a,b,pole,at,raide,p)=>{cadre.scale.set(1,1,1);frame3(cadre,a,b,pole,at,raide);if(p)cadre.position.copy(p);cadre.updateMatrix();return M.copy(cadre.matrix)}
 const tw=new T.Quaternion()
 C.osBras=(B,f,A,E,Q,pole,poing)=>{
  v5.copy(E).sub(A).normalize();q1.setFromUnitVectors(Uf[f<0?0:1],v5);poser(B[2],q1,A);poser(B[1],q2.copy(q0).slerp(q1,.5),A)
  selon(B[3],A,E,pole);selon(B[4],A,Q,pole,.5,true,E);selon(B[5],E,Q,pole);q2.copy(cadre.quaternion)
  q3.copy(q2).invert().multiply(poing);const w=2*atan2(q3.y,q3.w)-f*TOR,d=w-tau*Math.round(w/tau)
  for(let k=1;k<3;k++){m1.makeRotationFromQuaternion(tw.setFromAxisAngle(Y0,d*k/3));B[5+k].multiplyMatrices(B[5],m1)}
  poser(B[8],poing,Q)
 }
 C.longueur=d=>max(mix(LJ,.34,ease((.52-d)/.12)),d/2/cos((mix(24,16,ease((d-.6)/.15)))*PI/360))
 const droit9=(qP,axe)=>{v3.set(0,-1,0).applyQuaternion(qP);v4.set(0,0,-1).applyQuaternion(qP).applyQuaternion(tw.setFromUnitVectors(v3,axe));const w=atan2(v3.crossVectors(v4,v6).dot(axe),v4.dot(v6)),a=abs(w),l=50*PI/180;if(a>l)v6.copy(v4).applyAxisAngle(axe,Math.sign(w)*l*(PI-a)/(PI-l))}
 C.osJambe=(B,H,K,A,qP,fer,cote=1)=>{
  v5.copy(A).sub(H);const d2=v5.lengthSq(),d=sqrt(d2);v6.copy(H).add(A).multiplyScalar(-.5).add(K);v6.addScaledVector(v5,-v6.dot(v5)/max(d2,1e-6));if(v6.lengthSq()<1e-6)v6.set(0,0,-1).addScaledVector(v5,v5.z/max(d2,1e-6));v6.normalize();if(qP&&!fer)droit9(qP,v2.copy(v5).divideScalar(d||1))
  if(cote&&qP&&!fer&&d<.50){v2.set(cote*.46,.50,-1).applyQuaternion(qP);v2.addScaledVector(v5,-v2.dot(v5)/max(d2,1e-6));if(v2.lengthSq()>1e-4)v6.lerp(v2.normalize(),ease(clamp((.50-d)/.15))).normalize()}
  const l=fer?.34:C.longueur(d),g=v4.copy(H).add(A).multiplyScalar(.5).addScaledVector(v6,sqrt(max(4e-4,l*l-d2/4)));v3.copy(v6)
  selon(B[9],H,g,v3);const Q=cadre.quaternion.clone();selon(B[10],H,A,v3,.5,true,g);selon(B[11],g,A,v3);return {g:g.clone(),q:Q}
 }
 const repos=Array.from({length:C.os},()=>new T.Matrix4())
 {
  const c=cos(TOR),s=sin(TOR)
  for(const f of [1,-1]){
   const B=repos.slice(f>0?0:13);if(f<0)B[0]=repos[0];const U=Uf[f<0?0:1],A=V(f*C.epaule[0],C.epaule[1],0),E=A.clone().addScaledVector(U,LB),Q=A.clone().addScaledVector(U,2*LB)
   const n=V(cos(A40),sin(A40),0),x=n.clone().multiplyScalar(-c).add(V(0,0,s)),y=V(-sin(A40),cos(A40),0),z=n.clone().multiplyScalar(-s).add(V(0,0,-c));if(f<0){x.y*=-1;x.z*=-1;y.x*=-1;z.x*=-1}
   C.osBras(B,f,A,E,Q,V(0,0,1),new T.Quaternion().setFromRotationMatrix(m1.makeBasis(x,y,z)))
   const H=V(f*C.hanche[0],C.hanche[1],0),K=V(H.x,H.y-LJ,0),P=V(H.x,H.y-2*LJ,0);selon(B[9],H,K,V(0,0,-1));selon(B[10],H,P,V(0,0,-1),.5,true,K);selon(B[11],K,P,V(0,0,-1));B[12].makeTranslation(P.x,P.y,P.z);B[13].makeTranslation(H.x,H.y,0)
  }
 }
 const inverses=repos.map(m=>m.clone().invert())
 class Squelette extends T.Skeleton{constructor(p){super(Array.from({length:C.os},()=>new T.Object3D()),inverses);this.p=p}update(){C.suivre(this.p,this);super.update()}}
 const L1=Array.from({length:14},()=>new T.Matrix4())
 C.suivre=(p,sq=p.corps9.sq,droit)=>{
  const B=sq.bones,MB=p.body.matrixWorld;B[0].matrixWorld.copy(MB)
  for(const o of p.hands){
   const b=o.f<0?13:0,A=o.shoulder.position,E=v1.copy(o.elbow.position),Q=v2.copy(o.hand.position);let P=o.b.fist.quaternion
   if(o.perdu){v3.copy(Q).sub(A).normalize();E.copy(A).addScaledVector(v3,LB);Q.copy(A).addScaledVector(v3,2*LB);v3.set(o.f*.2,-.2,.9)}
   else{v3.copy(A).add(Q).multiplyScalar(-.5).add(E);if(v3.lengthSq()<4e-4){v4.copy(Q).sub(A).normalize();v3.set(o.f*.54,-.84,.77).addScaledVector(v4,-v3.dot(v4))}}
   C.osBras(L1,o.f,A,E,Q,v3.clone(),P);for(let i=1;i<9;i++)B[b+i].matrixWorld.multiplyMatrices(MB,L1[i])
   if(o.perdu&&o.cap?.y9!==undefined)calerCoupe(o.cap,B[b+3].matrixWorld,inverses[b+3],'bras',o.f<0)
  }
  const H9=C.h9??=[V(),V()],e=MB.elements,s9=hypot(e[0],e[1],e[2]);v3.set(0,0,0)
  for(const l of p.legs){const h=l.thigh,M=l.leg.matrixWorld;H9[l.f<0?1:0].set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position).applyMatrix4(M);v3.x+=M.elements[4];v3.y+=M.elements[5];v3.z+=M.elements[6]}
  q1.setFromRotationMatrix(m1.extractRotation(MB));v4.setFromMatrixColumn(MB,1).normalize().lerp(v3.normalize(),.35).normalize()
  v5.subVectors(H9[0],H9[1]).normalize();v6.setFromMatrixColumn(MB,0).normalize();{const w=Math.acos(clamp(v5.dot(v6),-1,1)),l=35*PI/180;if(w>2)v5.copy(v6);else if(w>l)v5.lerp(v6,(w-l)*.5/w).normalize()}
  v5.addScaledVector(v4,-v5.dot(v4)).normalize();v6.crossVectors(v5,v4);q2.setFromRotationMatrix(m1.makeBasis(v5,v4,v6))
  v1.addVectors(H9[0],H9[1]).multiplyScalar(.5);v2.set(0,C.hanche[1],0).applyMatrix4(MB);v3.subVectors(v1,v2);v3.addScaledVector(v4,-.5*v3.dot(v4))
  v2.add(v3);un9.setScalar(s9);B[BASSIN].matrixWorld.compose(v1.set(0,-C.hanche[1]*s9,0).applyQuaternion(q2).add(v2),q2,un9)
  q3.copy(q1).slerp(q2,.5);v1.set(0,.27,0).applyMatrix4(MB);v2.set(0,.27,0).applyMatrix4(B[BASSIN].matrixWorld);v1.lerp(v2,.5);B[TAILLE].matrixWorld.compose(v1.add(v2.set(0,-.27*s9,0).applyQuaternion(q3)),q3,un9)
  if(droit||!vetu(p)){B[BASSIN].matrixWorld.copy(MB);if(droit)q2.setFromRotationMatrix(m1.extractRotation(B[BASSIN].matrixWorld.multiply(droit)));else q2.copy(q1);B[TAILLE].matrixWorld.copy(B[BASSIN].matrixWorld)}
  if(p.tronc10?.bassin){B[BASSIN].matrixWorld.copy(p.tronc10.bassin.M);B[TAILLE].matrixWorld.copy(p.tronc10.bassin.M);q2.setFromRotationMatrix(m1.extractRotation(p.tronc10.bassin.M))}
  const MP=B[BASSIN].matrixWorld;mp9.copy(MP).invert();q4.copy(q2)
  if(p.sheath.visible&&vetu(p)){p.sheath.matrixWorld.multiplyMatrices(MP,p.sheath.matrix);for(const m of p.sheath.children)m.matrixWorld.multiplyMatrices(p.sheath.matrixWorld,m.matrix)}
  for(const l of p.legs){
   const b=l.f<0?13:0,ML=l.leg.matrixWorld,h=l.thigh;v1.set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position);if(l.perdu){v2.set(0,LJ,0).applyQuaternion(h.quaternion);k9.addVectors(v1,v2);a9.addVectors(k9,v2)}else{k9.copy(l.knee.position);a9.copy(l.foot.position)}
   const r=C.osJambe(L1,v1,k9,a9,qp9.setFromRotationMatrix(m1.extractRotation(ML)).invert().multiply(q4),p.outfit==='armure'&&!l.nu,p.k?0:l.f);for(let i=9;i<12;i++)B[b+i].matrixWorld.multiplyMatrices(ML,L1[i]);B[b+12].matrixWorld.copy(l.foot.matrixWorld)
   m3.multiplyMatrices(mp9,ML);v2.copy(v1).applyMatrix4(m3).lerp(v3.set(l.f*C.hanche[0],C.hanche[1],0),.5);q1.setFromRotationMatrix(m1.extractRotation(m3)).multiply(r.q);B[b+13].matrixWorld.multiplyMatrices(MP,poser(m1,q2.copy(q0).slerp(q1,.5),v2))
   if(l.perdu&&l.cap?.y9!==undefined)calerCoupe(l.cap,B[b+9].matrixWorld,inverses[b+9],'jambe',l.f<0)
  }
 }
 const plier10=(G,S)=>{
  const A=G.attributes,n=A.position.count,P=new Float32Array(n*3),N=new Float32Array(n*3),J=A.skinIndex.array,W=A.skinWeight.array
  for(let i=0;i<n;i++){v1.fromBufferAttribute(A.position,i);v2.fromBufferAttribute(A.normal,i);let x=0,y=0,z=0,a=0,b=0,c=0;for(let k=0;k<4;k++){const w=W[i*4+k];if(!w)continue;const e=S[J[i*4+k]].elements;x+=w*(e[0]*v1.x+e[4]*v1.y+e[8]*v1.z+e[12]);y+=w*(e[1]*v1.x+e[5]*v1.y+e[9]*v1.z+e[13]);z+=w*(e[2]*v1.x+e[6]*v1.y+e[10]*v1.z+e[14]);a+=w*(e[0]*v2.x+e[4]*v2.y+e[8]*v2.z);b+=w*(e[1]*v2.x+e[5]*v2.y+e[9]*v2.z);c+=w*(e[2]*v2.x+e[6]*v2.y+e[10]*v2.z)}
   const s=1/(hypot(a,b,c)||1);P.set([x,y,z],i*3);N.set([a*s,b*s,c*s],i*3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));for(const k of ['color','part10','lin9'])if(A[k])g.setAttribute(k,A[k]);g.setIndex(G.index);g.computeBoundingSphere();return g
 }
 const peaux9=(p,M,droit)=>{p.root.updateMatrixWorld(true);const sq=p.corps9.sq;C.suivre(p,sq,droit);return sq.bones.map((o,i)=>new T.Matrix4().multiplyMatrices(o.matrixWorld,inverses[i]).premultiply(M))}
 C.statue=(p,M,droit)=>{const S=peaux9(p,M,droit),L=[];for(const m of [p.corps9.jambes[0],p.corps9.jambes[1],p.corps9.braies])if(m.visible&&(m!==p.corps9.braies||vetu(p)))L.push([plier10(m.geometry,S),m.material]);return L}
 const zone9={bras:[1,2,3],avant:[4,5,6,7,8],cuisse:[9,13],mollet:[10,11,12]}
 C.toucher=(p,nom,g,P,D,q)=>{
  const Z=zone9[nom];if(!Z||!p.corps9)return null;p.root.updateMatrixWorld(true);C.suivre(p);const G=C.forme(nom==='bras'||nom==='avant'?'bras':'jambe',p.light,g),b=g?13:0,os=b+(nom==='bras'?3:nom==='avant'?5:nom==='cuisse'?9:11),S=m1.multiplyMatrices(p.corps9.sq.bones[os].matrixWorld,inverses[os]).invert()
  v1.copy(P).applyMatrix4(S);q.setFromRotationMatrix(m2.extractRotation(S));v2.copy(D).applyQuaternion(q);const A=G.attributes.position,N=G.attributes.normal,J=G.attributes.skinIndex,W=G.attributes.skinWeight;let k=-1,s0=99
  for(let i=0;i<A.count;i++){let w=0,j=0;for(let c=0;c<4;c++){const x=W.array[i*4+c];if(x>w){w=x;j=J.array[i*4+c]}}if(!Z.includes(j-b))continue;const x=A.getX(i)-v1.x,y=A.getY(i)-v1.y,z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0);if(s<s0){s0=s;k=i}}
  return k<0?null:{x:A.getX(k),y:A.getY(k),z:A.getZ(k),nx:N.getX(k),ny:N.getY(k),nz:N.getZ(k)}
 }
 C.partie=(nom,g)=>nom==='torse'?0:(nom==='bras'||nom==='avant'?6:14)-(g?1:0)
 const versMembre=(nom,g)=>{const f=g?-1:1;return (nom==='bras'?new T.Matrix4().makeBasis(V(-cos(A40),-f*sin(A40),0),V(f*sin(A40),-cos(A40),0),V(0,0,f)).setPosition(f*C.epaule[0],C.epaule[1],0):new T.Matrix4().makeBasis(V(-1,0,0),V(0,-1,0),V(0,0,1)).setPosition(f*C.hanche[0],C.hanche[1],0))}
 const coupe9={bras:.55*LB,jambe:.90*LJ},tailles=new Map()
 const passer=(g,M)=>{const c=g.clone();c.applyMatrix4(M);return c}
 function moignon9(nom,g,lod,couleur,sous=false){
  const cle=nom+(g?'-':'')+(lod?'~':'')+(sous?'s':'')+couleur;let o=tailles.get(cle);if(o)return o
  const M=versMembre(nom,g),q=saignee.trancher(passer(sous&&C.forme('sous-'+nom,lod,g)||C.forme(nom,lod,g),M.clone().invert()),coupe9[nom],1),y0=coupe9[nom],P=q.g.attributes.position,K=q.g.attributes.color,s=new T.Color(couleur),r=new T.Color(0x9a1019),B=[r.r/max(.004,s.r),r.g/max(.004,s.g),r.b/max(.004,s.b)]
  for(let i=0;i<P.count;i++){const a=atan2(P.getX(i),P.getZ(i)),k=clamp((P.getY(i)-(y0-.035-.04*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4))))/.014)*.95;if(k)K.setXYZ(i,mix(K.getX(i),B[0],k),mix(K.getY(i),B[1],k),mix(K.getZ(i),B[2],k))}
  o={g:passer(q.g,M),coupe:saignee.coupe(q.moyen,couleur,{bord:q.bord,cle:'n'+cle})};o.g.clearGroups();if(tailles.size>24)tailles.clear();tailles.set(cle,o);return o
 }
 function calerCoupe(cap,W,inv,nom,g){m1.multiplyMatrices(W,inv).multiply(m2.copy(versMembre(nom,g)).multiply(m3.makeTranslation(0,coupe9[nom],0)));cap.matrixWorld.copy(m1);for(const m of cap.children)m.matrixWorld.multiplyMatrices(cap.matrixWorld,m.matrix)}
 const nus9=new WeakMap()
 C.panoplie=g=>{
  let o=nus9.get(g);if(o)return o
  const A=g.attributes,I=g.index.array,J=A.skinIndex,D=A.dye,rg=n=>joints.indexOf(n),peau=i=>D.getX(i)>15.5&&D.getX(i)<16.5,cotes=['R','L'].map(c=>{const u=rg('upper'+c);for(let i=0;i<I.length;i+=3)if(J.getX(I[i])===u&&peau(I[i]))return true;return false})
  o={g,cotes};nus9.set(g,o);if(!cotes[0]&&!cotes[1])return o
  const P=Array.from(A.position.array),N=Array.from(A.normal.array),K=Array.from(D.array),R9=Array.from(J.array),W=Array.from(A.skinWeight.array);let X=Array.from(I)
  cotes.forEach((nu,gauche)=>{
   if(!nu)return;const c=gauche?'L':'R',f=gauche?-1:1,[ep,ha,co,av,po]=['shoulder','upper','elbow','fore','fist'].map(n=>rg(n+c)),vieux=[],bouge=new Set(),X2=[]
   for(let i=0;i<X.length;i+=3){const j=J.getX(X[i]);if(peau(X[i])&&(j===ha||j===co||j===av||j===po)){if(j===av)vieux.push(X[i],X[i+1],X[i+2]);continue}if(j===ep&&Math.round(D.getX(X[i]))===hue.leather)continue;if(j===av)for(let k=0;k<3;k++)bouge.add(X[i+k]);X2.push(X[i],X[i+1],X[i+2])}
   X=X2
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=gauche?13:0,At=V(f*C.epaule[0],C.epaule[1],0),E=At.clone().addScaledVector(V(f*.35,-.92,.15).normalize(),LB),Q=E.clone().addScaledVector(V(f*.1,-.75,-.65).normalize(),LB),pole=E.clone().addScaledVector(At,-.5).addScaledVector(Q,-.5)
   cadre.scale.set(1,1,1);frame3(cadre,E,Q,pole);C.osBras(L,f,At,E,Q,pole.clone(),cadre.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(Y0,f*TOR)));for(let i=1;i<9;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i])
   const G=plier10(C.forme('bras',0,!!gauche),S),vers=(a9,b9)=>{const M=selon(new T.Matrix4(),a9,b9,pole).invert(),B=G.attributes.position,Z=[];for(let i=0;i<B.count;i++)Z.push(V().fromBufferAttribute(B,i).applyMatrix4(M));return Z}
   const rayons=(Z,m)=>y=>{let r9=0;for(const p of Z)if(abs(p.y-y)<.02){const q=hypot(p.x,p.z);if(q<m)r9=max(r9,q)}return r9||.09},neuf=rayons(vers(E,Q),.13),ancien=rayons(vieux.map(i=>V(P[i*3],P[i*3+1],P[i*3+2])),.2)
   for(const i of bouge){const y=P[i*3+1],q=hypot(P[i*3],P[i*3+2])||1e-4,y2=mix(-.048,.080,clamp((y+.13)/.2)),k=(neuf(max(y2,-.026))+.0035+clamp(q-ancien(y),0,.018))/q;P[i*3]*=k;P[i*3+1]=y2;P[i*3+2]*=k}
   const Zh=vers(At,E),ix=G.index.array,ray=new T.Ray(),t9=V(),n0=P.length/3,NB=22,coupe=[[-.019,.0015],[-.017,.0070],[0,.0095],[.017,.0070],[.019,.0015]],F=[];for(let i=0;i<ix.length;i+=3){const q=[Zh[ix[i]],Zh[ix[i+1]],Zh[ix[i+2]]];if(q.some(p=>p.y>-.15&&p.y<.02))F.push(q)}
   const sur=(y,h)=>{ray.origin.set(0,y,0);ray.direction.set(sin(h),0,cos(h));let m=9;for(const q of F){const p=ray.intersectTriangle(q[0],q[1],q[2],false,t9);if(p)m=min(m,max(.05,hypot(p.x,p.z)))}return min(m,.105)}
   for(let i=0;i<=NB;i++){const h=i/NB*tau;for(const [dy,e] of coupe){const y=-.084+.009*sin(h+.6)+dy,q=sur(y,h)+e;P.push(q*sin(h),y,q*cos(h));N.push(sin(h),dy*22,cos(h));K.push(hue.leather,.92-abs(dy)*9,0);R9.push(ha,0,0,0);W.push(1,0,0,0)}}
   for(let i=0;i<NB;i++)for(let k=0;k<coupe.length-1;k++){const u=n0+i*coupe.length+k,w=u+coupe.length;X.push(u,w,u+1,w,w+1,u+1)}
   for(let i=n0;i<P.length/3;i++){const l=1/hypot(N[i*3],N[i*3+1],N[i*3+2]);for(let k=0;k<3;k++)N[i*3+k]*=l}
  })
  const G9=new T.BufferGeometry(),set=(k,a9,n)=>G9.setAttribute(k,new T.BufferAttribute(a9,n));set('position',new Float32Array(P),3);set('normal',new Float32Array(N),3);set('dye',new Float32Array(K),3);set('skinIndex',new Uint16Array(R9),4);set('skinWeight',new Float32Array(W),4);G9.setIndex(new T.BufferAttribute(P.length/3>65535?new Uint32Array(X):new Uint16Array(X),1));Object.assign(G9.userData,g.userData,{pleine9:g});if(g.boundingSphere)G9.boundingSphere=g.boundingSphere;o.g=G9;nus9.set(G9,o);return o
 }
 const denuder9=p=>{if(!p.corps9||!p.suit?.isSkinnedMesh)return;const q=C.panoplie(p.suit.geometry.userData.pleine9||p.suit.geometry);p.corps9.nus=q.cotes;if(p.suit.geometry!==q.g)p.suit.geometry=q.g}
 {const c0=couper;couper=function(p){c0(p);denuder9(p)}}
 const muet9=new T.Layers();muet9.mask=0;muet9.muet=true;for(const k of ['set','enable','enableAll','toggle'])muet9[k]=()=>{};muet9.test=()=>false
 const cacher=m=>{m.layers=muet9},torse9=C.torse=p=>{if(!p.corps9)return;const t0=p.shorts.children[0];if(!p.tronc10)cacher(t0);else if(t0.layers.muet)t0.layers=new T.Layers();if(!p.tronc10)t0.geometry=C.forme('torse',p.corps9.lod)}
 const calme=new T.Sphere(V(0,.95,0),1.9)
 function monter(p){
  if(p.corps9||!p.chair||!C.pret)return;const lod=p.light?1:0,sq=new Squelette(p),fil=(nom,voir,forme,matiere)=>{
   const m=new T.SkinnedMesh(C.forme(nom,lod),p.skinMat);m.bind(sq,new T.Matrix4());m.boundingSphere=calme;m.castShadow=true;m.name=nom
   Object.defineProperty(m,'visible',{get:voir,set(v){if(this!==m)Object.defineProperty(this,'visible',{value:v,writable:true})}});Object.defineProperty(m,'geometry',{get:forme,set(){}});Object.defineProperty(m,'material',{get:matiere,set(){}});p.root.add(m);return m}
  const K=p.corps9={sq,lod},t0=p.shorts.children,membre=(o,nom)=>{const g=o.f<0,a=nom==='bras'?1:0,bande=nom==='bras'?2:1,plein=C.forme(nom,lod,g),sous=C.forme('sous-'+nom,lod,g)||plein,deux=[];for(const m of o.skin)cacher(m)
   return fil(nom,()=>o.skin[a].visible||nom==='bras'&&!!K.nus?.[g?1:0]&&p.outfit==='armure'&&!o.perdu,()=>o.perdu?moignon9(nom,g,lod,p.skinMat.color.getHex(),vetu(p)).g:o.chausse13?C.chausse(lod,g,vetu(p)):o.decouvert?C.entre(lod,g,o.decouvert):vetu(p)?sous:plein,()=>{if(o.chausse13&&!o.perdu&&K.braies)return K.braies.material;const s=o.skin[a].material;if(!o.bande)return s;deux[0]=s;deux[1]=o.skin[bande].material;return deux})}
  K.bras=p.hands.map(o=>membre(o,'bras'));K.jambes=p.legs.map(o=>membre(o,'jambe'));t0[0].name='torse';K.torse=fil('torse',()=>!p.tronc10&&p.shorts.visible&&t0[0].visible,()=>p.chemise9?.visible?nippes.gorge(lod):C.forme(vetu(p)?'sous-torse':'torse',lod),()=>t0[0].material);torse9(p);cacher(t0[1]);cacher(p.bare);for(const m of t0.slice(2))cacher(m)
  const lin=C.lin(p);K.braies=fil('braies',()=>(p.tronc10?!!p.tronc10.bassin&&p.tronc10.vus[1]&&(p.outfit!=='armure'||p.legs.some(l=>l.nu||l.perdu)):p.shorts.visible)&&vetu(p)!==false,()=>{const [g,d]=p.legs.map(l=>p.outfit==='armure'&&!l.nu&&!l.perdu);return g||d?C.retroussees(lod,d,g):C.forme('braies',lod)},()=>lin)
 }
 C.lin=p=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,specular:0x0c0a07,shininess:6,side:T.DoubleSide}),pal=p.cloak?.userData.palette[hue.cloth]||new T.Vector4(.1,.2,.6,0),sali=p.cloak?.userData.scars.sali||{value:new T.Vector2()};m.customProgramCacheKey=()=>'lin9'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{camp9:{value:pal},sali9:sali})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float lin9;varying float vLin;varying vec3 vToile;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLin=lin9;vToile=position;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying float vLin;varying vec3 vToile;uniform vec4 camp9;uniform vec2 sali9;float tisse=0.,relief9=0.;
    // Un pli doux et vertical : son angle autour de la taille (0 devant), sa largeur, là où il s'éteint. Il tombe de la ceinture.
    float pli9(float a,float l,float y,vec3 P){float d=(atan(P.x,-P.z)-a)*.30/l;return exp(-d*d)*smoothstep(y,y+.13,P.y);}
    float brun9(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {vec3 P=vToile;float a=atan(P.x,-P.z)*.30,px=length(fwidth(P)),net=smoothstep(.0028,.0009,px);vec2 f=vec2(a,P.y)*1050.;tisse=(sin(f.x)*.5+.5)*(sin(f.y)*.5+.5)*net;float n=brun9(P*17.),g=brun9(P*61.);
     // Jamais de pli au milieu, ni devant ni derrière ; aucun ne descend jusqu'à la fourche.
     float q=pli9(.47,.021,.0,P)+.8*pli9(.92,.026,.03,P)+pli9(-.43,.023,.01,P)+.9*pli9(-.96,.024,-.01,P)+.9*pli9(1.44,.028,.0,P)+pli9(-1.52,.026,.02,P)+.5*pli9(2.02,.025,.02,P)+.4*pli9(2.46,.022,.04,P)+.5*pli9(-2.08,.026,.01,P)+.4*pli9(-2.52,.023,.04,P);q*=1.-smoothstep(.4,.6,vLin);relief9=.0098*q;
     // L'ourlet cousu : un point de fil tous les treize millimètres, à deux centimètres du bord ; de loin il se fond.
     float c=P.y-(${C.ourlet.toFixed(3)}),fil=atan(abs(P.x)-.2205,-P.z)*.145/.013,point=smoothstep(.0021,.0009,abs(c-.0185))*smoothstep(.34,.22,abs(fract(fil)-.5))*smoothstep(.0036,.0014,px)*step(vLin,.5)*step(-1.5,vLin);relief9-=.0006*point;
     vec3 lin=mix(vec3(.745,.650,.480),vec3(.790,.700,.530),n)*(.96+.07*g)*(1.-.10*net+.2*tisse)*(1.02-.09*q)*mix(vec3(1.),vec3(.62,.52,.40),point),bande=camp9.rgb*(.86+.26*n)*(1.-.12*net+.24*tisse);vec3 toile9=mix(lin,bande,smoothstep(.4,.6,vLin));
     if(vLin<-1.5){ // les chausses : une laine à côtes, une jarretière à la couleur de la cape, une pièce au genou droit ; les souliers, leur revers et leur semelle
       float h=atan((abs(P.x)-.222)*sign(P.x),-P.z),cote=.5+.5*sin(h*30.),y=P.y,b=-.497+.007*sin(h*2.+.7),loin=smoothstep(.0085,.0030,px);
       toile9=mix(vec3(.215,.136,.074),vec3(.285,.186,.104),n)*(.93+.12*g)*(1.-.10*net+.2*tisse)*(1.-.16*loin*(1.-cote));
       float G=smoothstep(.0135,.0118,abs(y+.350+.004*sin(h*2.+2.)));toile9=mix(toile9,bande*(1.-.25*smoothstep(.006,.0125,abs(y+.350))),G);
       vec2 q=vec2((P.x-.226)*1.03,y+.262);float dans=step(0.,-P.z)*step(0.,P.x)*smoothstep(.0405,.0390,max(abs(q.x+.10*q.y)*1.06,abs(q.y-.08*q.x))),bout=smoothstep(.0325,.0340,max(abs(q.x+.10*q.y)*1.06,abs(q.y-.08*q.x)))*step(.45,fract((abs(q.x)>abs(q.y)?q.y:q.x)*82.));
       toile9=mix(toile9,mix(vec3(.200,.215,.120),vec3(.070,.050,.030),bout*loin*.8)*(.9+.2*n),dans);
       float S=smoothstep(b+.0016,b-.0016,y),rev=smoothstep(b-.0245,b-.0215,y),sem=smoothstep(-.6865,-.6895,y);
       vec3 cuir=mix(vec3(.112,.055,.026),vec3(.165,.086,.040),brun9(P*19.))*(.88+.24*g);cuir=mix(cuir,cuir*vec3(1.75,1.62,1.45),rev);cuir*=1.-.45*smoothstep(.0022,.0006,abs(y-b+.0225))*loin;cuir=mix(cuir,vec3(.050,.030,.018),sem);
       toile9=mix(toile9,cuir,S);tisse*=1.-S;
       relief9+=(1.-S)*.0042*sin(y*235.+2.2*sin(h*1.6))*exp(-pow((y+.462)/.030,2.))+(1.-S)*.0030*sin(y*190.+1.5*h)*exp(-pow((y+.292)/.030,2.))*step(0.,P.z)+.0032*S*rev+.0016*G+.0012*dans;}
     diffuseColor.rgb*=toile9;
     if(sali9.x+sali9.y>.01){float k=smoothstep(.74-.42*sali9.y,1.-.34*sali9.y,brun9(P*8.+3.)*.6+n*.4)*min(1.,sali9.y*3.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.115,.052)*(.7+.6*g),k*.75);if(sali9.x>.01){ // le sang : de larges éclaboussures aux bords ronds, bues par la toile, et des gouttes autour
       vec3 Q=vec3(.8*P.x-.6*P.z,P.y,.6*P.x+.8*P.z);Q+=.034*(vec3(brun9(Q*19.+3.),brun9(Q*19.+17.),brun9(Q*19.+31.))-.5);float s=brun9(Q*9.+9.)*.78+brun9(Q*24.+2.)*.22,l=.84-.26*sali9.x,k=smoothstep(l,l+.045,s),bord=smoothstep(l-.05,l,s)*(1.-k);
       vec3 G=Q*21.,I=floor(G),F=fract(G)-.5;float z=fract(sin(dot(I,vec3(12.99,78.23,37.72)))*4375.5);if(z<.30*sali9.x){vec3 o=vec3(fract(z*97.),fract(z*57.),fract(z*31.))-.5;float r=.16+.20*fract(z*13.);k=max(k,smoothstep(r,r-.09,length(F-o*.5)));}
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.98,.55,.50),bord*.7);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.36,.014,.018),vec3(.20,.006,.010),smoothstep(l+.03,l+.16,s)),k*.93);}}
     if(!gl_FrontFacing)diffuseColor.rgb*=vLin<-.5?.94:.42;}`)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(!gl_FrontFacing&&vLin<-.5)normal=-normal;\n{vec2 dh=vec2(dFdx(tisse),dFdy(tisse))*.0007+vec2(dFdx(relief9),dFdy(relief9));vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}')}
  return m
 }
 C.moignon=moignon9
 {const i0=incarner;incarner=function(p){i0(p);monter(p);if(p.corps9)torse9(p)}}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.corps9)torse9(p);return r}}
 {const t0=tournerCorps;tournerCorps=function(p){if(!p.corps9)t0(p)}}
 {const c0=capOf;capOf=function(p,o,r){
  if(!p.corps9)return c0(p,o,r);const c=p.skinMat.color.getHex();if(o.cap&&o.cap.peau10===c)return o.cap;if(o.cap)o.cap.removeFromParent()
  const q=moignon9(o.leg?'jambe':'bras',o.f<0,p.corps9.lod,c),g=o.cap=group(o.leg||p.body),m=new T.Mesh(q.coupe,saignee.matiereCoupe);g.peau10=c;g.y9=g.y10=0;g.add(m);return g}}
 {const d0=dressLimb;dressLimb=function(p,z){d0(p,z);if(!p.corps9)return;const o=(z.startsWith('bras')?p.hands:p.legs)[z.endsWith('G')?0:1];for(const m of o.skin)if(m.entier10){m.geometry=m.entier10;m.entier10=null}}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,p.corps9?0:n)}}
 const envol=new Map()
 {const l0=limbMesh;limbMesh=function(p,z){
  if(!p.corps9)return l0(p,z);const nom=z.startsWith('bras')?'bras':'jambe',g=z.endsWith('G'),f=g?-1:1,c=p.skinMat.color.getHex(),cle=nom+(g?'-':'')+c;let q=envol.get(cle)
  if(!q){
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=g?13:0,h=nom==='bras'?.49:.47,A=V(0,h,0),y0=h-coupe9[nom]
   if(nom==='bras'){const E=V(0,h-LB,0),Q=E.clone().add(V(0,-cos(.62)*LB,-sin(.62)*LB));cadre.scale.set(1,1,1);frame3(cadre,E,Q,V(0,0,1));C.osBras(L,f,A,E,Q,V(0,.0,1),cadre.quaternion.clone().multiply(tw.clone().setFromAxisAngle(Y0,f*TOR)))}
   else{const K=V(0,h-LJ,0),P=K.clone().add(V(0,-cos(.55)*LJ,sin(.55)*LJ));selon(L[9],A,K,V(0,0,-1));selon(L[10],A,P,V(0,0,-1),.5,true,K);selon(L[11],K,P,V(0,0,-1));L[12].makeRotationX(-.75).setPosition(P);L[13].makeTranslation(0,h,0)}
   for(let i=1;i<14;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i]);const G=plier10(C.forme(nom,0,g),S),T9=saignee.trancher(G,y0,1),r=saignee.souder([[T9.g,new T.Matrix4()]],c,(x,y,z)=>{const a=atan2(x,z),e=y0-.03-.05*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-e)/.012)*.94})
   q={g:r,coupe:saignee.coupe(T9.moyen,c,{bord:T9.bord,cle:'v'+cle}),y:y0};if(envol.size>24)envol.clear();envol.set(cle,q)
  }
  const m=new T.Mesh(q.g,saignee.matiereChair),k=new T.Mesh(q.coupe,saignee.matiereCoupe);m.castShadow=true;k.position.y=q.y;m.add(k);return m}}
 C.poser=B=>{batir(C.lire(B));C.pret=true;const c0=chair;chair=function(nom,lod,g){return nom==='torse'?C.forme('torse',lod):c0(nom,lod,g)};for(const p of tousLesChevaliers())if(p.chair){incarner(p);denuder9(p)}}
 C.charger=async()=>{const r=await fetch('corps.txt?v=82');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);C.poser(await deplier(o.buffer))}
 if(typeof fetch==='function'&&typeof document.createElement==='function')C.charger().catch(()=>{})
}
//@@ mains.js
'use strict'
const mains27={on:true}
{
 const H=mains27,{hypot,sqrt,min,max,abs,sin,cos}=Math,lie=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25}
 const D9=H.doigts=[
  {b:[-.089,-.046,.003],e:-.27,L:[.068,.048,.040],r:[.0330,.0315,.0292,.0262]},
  {b:[-.030,-.058,.000],e:-.085,L:[.076,.053,.042],r:[.0338,.0322,.0298,.0266]},
  {b:[.030,-.054,.000],e:.105,L:[.070,.049,.040],r:[.0328,.0312,.0288,.0258]},
  {b:[.086,-.038,.004],e:.31,L:[.054,.038,.034],r:[.0300,.0284,.0264,.0238]}],P9=H.pouce={b:[-.060,.066,.020],d:[[-.80,-.52,.30],[-.66,-.72,.22],[-.60,-.79,.12]],L:[.066,.056,.046],r:[.0420,.0375,.0345,.0300]}
 const norme=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},plus=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
 const chaines=[...D9.map(o=>{const d=[sin(o.e),-cos(o.e),0],J=[o.b];for(const l of o.L)J.push(plus(J.at(-1),d,l));return {J,d:[d,d,d],r:o.r,n:[0,0,1]}}),(()=>{const J=[P9.b],d=P9.d.map(norme);P9.L.forEach((l,i)=>J.push(plus(J.at(-1),d[i],l)));return {J,d,r:P9.r,n:norme([.42,-.10,.90])}})()]
 H.chaines=chaines
 const cone=(x,y,z,A,B,ra,rb)=>{const bx=B[0]-A[0],by=B[1]-A[1],bz=B[2]-A[2],px=x-A[0],py=y-A[1],pz=z-A[2],u=min(1,max(0,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return hypot(px-bx*u,py-by*u,pz-bz*u)-(ra+(rb-ra)*u)},boule=(x,y,z,c,r,sx=1,sy=1,sz=1)=>{const a=(x-c[0])/sx,b=(y-c[1])/sy,d=(z-c[2])/sz,l=hypot(a,b,d);return (l-r)*min(sx,sy,sz)}
 const pas=(a,b,v)=>{const u=min(1,max(0,(v-a)/(b-a)));return u*u*(3-2*u)}
 const paume=(x,y,z)=>{
  const w=.052+.036*pas(.125,-.005,y),e=.020+.005*pas(-.05,.05,y),qx=abs(x)-w,qy=abs(y-.036)-.070,qz=abs(z+.002)-e,r=.029;let d=hypot(max(qx,0),max(qy,0),max(qz,0))+min(max(qx,qy,qz),0)-r
  d=lie(d,cone(x,y,z,[0,.085,-.002],[0,.138,-.002],.0660,.0735),.040)
  d=lie(d,boule(x,y,z,[-.050,.046,.030],.040,1,1.25,.86),.030);d=lie(d,boule(x,y,z,[.058,.036,.022],.036,.86,1.55,.88),.030)
  for(const o of D9)d=lie(d,boule(x,y,z,[o.b[0]*.98,o.b[1]+.010,-.012],.0285),.022)
  return -lie(-d,boule(x,y,z,[.006,-.004,.088],.046,1.25,1.35,1),.030)}
 const doigt=(x,y,z,c)=>{let d=9;for(let i=0;i<3;i++){const e=cone(x,y,z,c.J[i],c.J[i+1],c.r[i],c.r[i+1]);d=i?lie(d,e,.008):e}const J=c.J[3],D=c.d[2],n=c.n,b=c.r[3];return lie(d,boule(x,y,z,[J[0]-D[0]*.012+n[0]*.006,J[1]-D[1]*.012+n[1]*.006,J[2]-D[2]*.012+n[2]*.006],b*.98),.012)}
 const forme=H.forme=(x,y,z)=>{const p=paume(x,y,z);let d=p;for(let i=0;i<5;i++)d=min(d,lie(p,doigt(x,y,z,chaines[i]),i<4?.020:.034));return d}
 const LO=[-.250,-.292,-.098],HI=[.150,.222,.112],os=16,tenue=v=>min(1,max(0,v))
 function* mailler(h){
  const n=[0,1,2].map(i=>Math.ceil((HI[i]-LO[i])/h)+1),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz),at=(i,j,k)=>(k*ny+j)*nx+i,g=3,pres=h*g*1.05
  F.fill(1);const vu=new Uint8Array(nx*ny*nz),lire=(i,j,k)=>{const q=at(i,j,k);if(!vu[q]){vu[q]=1;F[q]=forme(LO[0]+i*h,LO[1]+j*h,LO[2]+k*h)}return F[q]}
  for(let k=0;k<nz;k+=g)for(let j=0;j<ny;j+=g){yield;for(let i=0;i<nx;i+=g){const c=forme(LO[0]+(i+g/2)*h,LO[1]+(j+g/2)*h,LO[2]+(k+g/2)*h);if(abs(c)>pres){if(c<0)for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++){const q=at(x,y,z);if(!vu[q])F[q]=-1}continue}for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++)lire(x,y,z)}}
  const P=[],I=[],ici=new Int32Array(nx*ny*nz).fill(-1),coin=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],arete=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]
  for(let k=0;k<nz-1;k++,yield)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let s=0;const V9=coin.map(([a,b,c],m)=>{const v=F[at(i+a,j+b,k+c)];if(v<0)s|=1<<m;return v});if(!s||s===255)continue;let x=0,y=0,z=0,c=0;for(const [a,b] of arete){if((s>>a&1)===(s>>b&1))continue;const u=V9[a]/(V9[a]-V9[b]);x+=coin[a][0]+(coin[b][0]-coin[a][0])*u;y+=coin[a][1]+(coin[b][1]-coin[a][1])*u;z+=coin[a][2]+(coin[b][2]-coin[a][2])*u;c++}
   ici[at(i,j,k)]=P.length/3;P.push(LO[0]+(i+x/c)*h,LO[1]+(j+y/c)*h,LO[2]+(k+z/c)*h)}
  const q4=(a,b,c,d,sens)=>{if(a<0||b<0||c<0||d<0)return;sens?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)}
  for(let k=1;k<nz-1;k++,k%6||(yield))for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=F[at(i,j,k)]<0;if(v!==F[at(i+1,j,k)]<0)q4(ici[at(i,j-1,k-1)],ici[at(i,j,k-1)],ici[at(i,j,k)],ici[at(i,j-1,k)],v);if(v!==F[at(i,j+1,k)]<0)q4(ici[at(i-1,j,k-1)],ici[at(i-1,j,k)],ici[at(i,j,k)],ici[at(i,j,k-1)],v);if(v!==F[at(i,j,k+1)]<0)q4(ici[at(i-1,j-1,k)],ici[at(i,j-1,k)],ici[at(i,j,k)],ici[at(i-1,j,k)],v)}
  const N=new Float32Array(P.length),e=.0016;for(let v=0;v<P.length;v+=3){if(v%360===0)yield;let x=P[v],y=P[v+1],z=P[v+2],a,b,c;for(let t9=0;t9<2;t9++){const d=forme(x,y,z);a=forme(x+e,y,z)-forme(x-e,y,z);b=forme(x,y+e,z)-forme(x,y-e,z);c=forme(x,y,z+e)-forme(x,y,z-e);const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;const k=max(-h*.6,min(h*.6,d));x-=a*k;y-=b*k;z-=c*k}P[v]=x;P[v+1]=y;P[v+2]=z;N[v]=a;N[v+1]=b;N[v+2]=c}
  return {P,N,I}}
 function ongles(m,J,W,K){const P=[...m.P],N=[...m.N],I=[...m.I],J9=[...J],W9=[...W],K9=[...K],nu=8,nv=6
  chaines.forEach((c,q)=>{const D=c.d[2],n=c.n.map(v=>-v),o=c.J[3],R9=c.r[3],k0=n[0]*D[0]+n[1]*D[1]+n[2]*D[2],up=norme(plus(n,D,-k0)),la=[up[1]*D[2]-up[2]*D[1],up[2]*D[0]-up[0]*D[2],up[0]*D[1]-up[1]*D[0]],d0=P.length/3
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv*2-1,w=sqrt(max(0,1-.50*v**4*(v>0?1.2:1)))*(1-.06*v),a=u*w*.74,b=v*.80*R9+R9*.12,ch=a*1.05,bord=max(abs(u),abs(v)),haut=.0024*(1-bord**6),R8=(R9+(c.r[2]-R9)*max(0,-b)/c.r[2]*.9)*.985+haut,l=[0,1,2].map(t9=>o[t9]+D[t9]*b*.92+(la[t9]*sin(ch)+up[t9]*cos(ch))*R8+up[t9]*(-.16*R9*max(0,b/R9)**2)),nn=norme([0,1,2].map(t9=>la[t9]*(sin(ch)+.45*u**5)+up[t9]*cos(ch)+D[t9]*(.10+.45*v**5)))
    P.push(...l);N.push(...nn);J9.push(1+q*3+2,0,0,0);W9.push(1,0,0,0);const lu=pas(-.42,-.62,v-.12*(1-u*u)),br=pas(.86,1,bord),bout=pas(.74,.92,v);K9.push(1.16+.06*lu-.34*br,1.06+.18*lu+.14*bout-.46*br,1.04+.24*lu+.20*bout-.46*br)}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const e=d0+j*(nu+1)+i,f=e+nu+1;I.push(e,f,e+1,e+1,f,f+1)}})
  return {P,N,I,J:new Uint8Array(J9),W:new Float32Array(W9),K:new Float32Array(K9)}}
 function* habiller(m){
  const n=m.P.length/3,J=new Uint8Array(n*4),W=new Float32Array(n*4),K=new Float32Array(n*3)
  for(let v=0;v<n;v++){if(v%160===0)yield;const x=m.P[v*3],y=m.P[v*3+1],z=m.P[v*3+2],nx=m.N[v*3],ny=m.N[v*3+1],nz=m.N[v*3+2],p=paume(x,y,z);let q=-1,e=9;for(let i=0;i<5;i++){const d=doigt(x,y,z,chaines[i]);if(d<e){e=d;q=i}}
   const c=chaines[q],w=[0,0,0,0];{let s=-9;const A=c.J,rel=(j)=>(x-A[j][0])*c.d[min(2,j)][0]+(y-A[j][1])*c.d[min(2,j)][1]+(z-A[j][2])*c.d[min(2,j)][2],l=q===4?[.020,.022,.018]:[.022,.019,.016]
    const a=pas(-l[0],l[0],rel(0))*pas(.012,-.006,e-p),b=pas(-l[1],l[1],rel(1))*a,d=pas(-l[2],l[2],rel(2))*b;w[0]=1-a;w[1]=a-b;w[2]=b-d;w[3]=d}
   for(let k=0;k<4;k++){J[v*4+k]=k?1+q*3+k-1:0;W[v*4+k]=w[k]}
   let r=1,g=1,b=1;const teinte=(R9,G9,B9,k)=>{r*=1+(R9-1)*k;g*=1+(G9-1)*k;b*=1+(B9-1)*k};{const D=c.d[2],n9=c.n,bx=x-c.J[3][0],by=y-c.J[3][1],bz=z-c.J[3][2],le=bx*D[0]+by*D[1]+bz*D[2],dos=-(nx*n9[0]+ny*n9[1]+nz*n9[2])
     teinte(1.04,.90,.88,.55*pas(-.030,.004,le)*pas(.2,-.4,dos))
     for(let k=0;k<3;k++){const A=c.J[k],d9=c.d[k],t9=(x-A[0])*d9[0]+(y-A[1])*d9[1]+(z-A[2])*d9[2]-(k?0:.022);if(e<p+.012){teinte(.80,.66,.60,.42*pas(.0042,.0010,abs(t9))*pas(.1,-.5,dos)*(q<4||k?1:0));teinte(1.05,.90,.87,.42*pas(.020,.002,abs(t9))*pas(.3,.9,dos))}}}
   if(p<e-.004){
    const ligne=(f,k)=>teinte(.80,.66,.61,k*pas(.0036,.0008,abs(f))*pas(.45,.9,nz));ligne(hypot(x+.112,y-.030)-.086,.5*pas(.125,.05,y));ligne(y+.004-.22*(x+.03)-1.6*(x+.01)**2,.42*pas(.085,.06,abs(x)));ligne(y+.026-.10*x-2.2*(x-.03)**2,.36*pas(.085,.06,abs(x)));teinte(1.03,.94,.92,.35*pas(.4,.9,nz))}
   K[v*3]=r;K[v*3+1]=g;K[v*3+2]=b}
  return ongles(m,J,W,K)}
 const moules=new Map(),chantiers=new Map(),ouvrir=h=>{let c=chantiers.get(h);if(!c)chantiers.set(h,c=(function*(){moules.set(h,yield* habiller(yield* mailler(h)))})());return c},finir=h=>{const c=ouvrir(h);while(!moules.has(h))c.next();return moules.get(h)}
 H.preparer=function*(h=.0085){const c=ouvrir(h);while(!moules.has(h)){c.next();yield}H.moule(false,h);yield;H.moule(true,h)};H.pret=(h=.0085)=>moules.has('-'+h)
 H.moule=(gauche=false,h=.0085)=>{const cle=(gauche?'-':'')+h;let g=moules.get(cle);if(g)return g;const m=finir(h);const n=m.P.length/3,P=Float32Array.from(m.P),N=Float32Array.from(m.N),I=Uint16Array.from(m.I);if(gauche){for(let i=0;i<n;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
  g=new T.BufferGeometry();for(const [k,A,w] of [['position',P,3],['normal',N,3],['color',m.K,3],['skinIndex',m.J,4],['skinWeight',m.W,4]])g.setAttribute(k,new T.BufferAttribute(A,w));g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=new T.Sphere(new T.Vector3(0,-.04,.02),.42);moules.set(cle,g);return g}
 const X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),mo=new T.Matrix4(),cadres=chaines.map(c=>c.d.map((d,i)=>{Y.set(-d[0],-d[1],-d[2]);Z.set(...c.n).addScaledVector(Y,-Y.dot(Z)).normalize();X.crossVectors(Y,Z);return new T.Matrix4().makeBasis(X,Y,Z).setPosition(...c.J[i])}))
 H.squelette=(gauche=false)=>{const B=[new T.Bone()],M=new T.Matrix4().makeScale(-1,1,1),W=[new T.Matrix4()];cadres.forEach((L,q)=>L.forEach((m,i)=>{const w=m.clone();if(gauche)w.premultiply(M).multiply(M);const o=new T.Bone(),pa=i?1+q*3+i-1:0,l=W[pa].clone().invert().multiply(w);l.decompose(o.position,o.quaternion,o.scale);o.userData.q0=o.quaternion.clone();B[pa].add(o);B.push(o);W.push(w)}));return {os:B,sq:new T.Skeleton(B,W.map(w=>w.clone().invert()))}}
 const D4=(e,a,b,c,d=0)=>[0,1,2,3].map(i=>[e,a+d*i,b+d*i*.6,c]),G=H.gestes={
  plat:{d:D4(.62,-.10,.07,.05),p:[-.05,.10,-.10,.05,.02]},
  souple:{d:D4(.42,.38,.42,.26,.05),p:[.10,-.10,.05,.22,.18]},
  poing:{d:D4(.05,1.42,1.62,.80),p:[.62,-1.02,.42,.62,.62]},
  manche:{d:D4(.06,1.18,1.40,.62,.03),p:[.50,-.86,.30,.48,.42]},
  couteau:{d:[[.05,1.02,1.18,.52],[.05,1.14,1.34,.60],[.05,1.20,1.42,.64],[.05,1.26,1.48,.68]],p:[.30,-.62,.02,.10,.06]},
  anse:{d:D4(.20,.62,1.05,.52),p:[.18,-.30,.20,.30,.22]},
  pince:{d:[[.10,.92,.72,.28],[.0,1.02,.66,.24],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.44,-.66,.22,.34,.30]},
  griffe:{d:D4(.18,.42,1.22,.52),p:[.36,-.52,.20,.40,.40]},
  appui:{d:D4(.45,-.16,.26,.20),p:[.02,-.05,.0,.12,.10]},
  pose:{d:D4(.38,-.02,.16,.12,.03),p:[-.02,.02,.0,.12,.10]},
  ouvre:{d:D4(.55,.18,.24,.14,.03),p:[-.06,.05,-.05,.10,.06]},
  panse:{d:D4(.42,.10,.24,.18,.02),p:[-.12,.32,-.30,.06,.02]},
  bord:{d:D4(.45,.16,.30,.22,.02),p:[.42,-.10,.20,.16,.10]},
  coupe:{d:D4(.10,.34,.34,.22,.03),p:[.06,-.22,.10,.16,.12]},
  pense:{d:[[.20,.22,.20,.10],[.05,1.15,1.35,.60],[.05,1.25,1.45,.65],[.05,1.32,1.50,.70]],p:[-.10,.35,-.30,.06,.02]},
  frotte:{d:[[.10,.86,.94,.36],[.0,.94,.86,.32],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.50,-.80,.34,.44,.40]}}
 const eu=new T.Euler(),qa=new T.Quaternion(),qb=new T.Quaternion(),aX=new T.Vector3(1,0,0),aZ=new T.Vector3(0,0,1)
 H.plier=(m,pose,k=1)=>{const g=typeof pose==='string'?G[pose]:pose,s=m.gauche?-1:1,aller=(o)=>{k<1?o.quaternion.slerp(qa,k):o.quaternion.copy(qa)};m.ferme=g.d[1][1]+g.d[1][2]>1.5
  for(let q=0;q<4;q++){const F=g.d[q];for(let i=0;i<3;i++){const o=m.os[1+q*3+i];qa.copy(o.userData.q0);if(!i)qa.premultiply(qb.setFromAxisAngle(aZ,s*D9[q].e*(F[0]-1)));qa.multiply(qb.setFromAxisAngle(aX,-F[i+1]));aller(o)}}
  const F=g.p;for(let i=0;i<3;i++){const o=m.os[13+i];qa.copy(o.userData.q0);if(i)qa.multiply(qb.setFromAxisAngle(aX,-F[i+2]));else qa.multiply(qb.setFromEuler(eu.set(-F[0],s*-F[1],s*-F[2],'YXZ')));aller(o)}}
 const melange={d:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],p:[0,0,0,0,0]};H.meler=(A,B,u)=>{const a=G[A]||A,b=G[B]||B;for(let q=0;q<4;q++)for(let i=0;i<4;i++)melange.d[q][i]=a.d[q][i]+(b.d[q][i]-a.d[q][i])*u;for(let i=0;i<5;i++)melange.p[i]=a.p[i]+(b.p[i]-a.p[i])*u;return melange}
 H.faire=(gauche,matiere,h)=>{const {os,sq}=H.squelette(gauche),m=new T.SkinnedMesh(H.moule(gauche,h),matiere);m.add(os[0]);m.bind(sq,new T.Matrix4());m.frustumCulled=false;m.castShadow=true;return Object.assign(m,{os,gauche})}
 H.creux={plat:[0,-.020,.052],souple:[0,-.03,.060],poing:[0,-.052,.046],manche:[-.004,-.058,.050],couteau:[-.004,-.056,.050],anse:[0,-.050,.056],pince:[-.040,-.118,.112],griffe:[0,-.112,.088],appui:[0,-.010,.050],pose:[0,-.030,.048],ouvre:[0,-.03,.055],panse:[0,-.050,.052],bord:[0,-.075,.050],coupe:[0,-.030,.062],pense:[-.090,-.170,.012],frotte:[-.040,-.118,.112]}
 const BRAS=.34,POIGNET=[0,.138,-.002],AVANT=.206
 if(typeof corpsNu==='object'&&corpsNu.suivre&&!R.software){
  const s0=corpsNu.suivre,un=new T.Vector3(.0001,.0001,.0001),po=new T.Vector3(),qo=new T.Quaternion(),ec=new T.Vector3();corpsNu.suivre=(p,sq=p.corps9.sq,droit)=>{s0(p,sq,droit);const L=p.mains27;if(L)for(const o of L){if(!o.la)continue;const b=(o.i?0:13)+8;sq.bones[b].matrixWorld.decompose(po,qo,ec);po.copy(o.W).applyMatrix4(p.body.matrixWorld);sq.bones[b].matrixWorld.compose(po,qo,un)}}
  const bracelet=M=>{const c=0x6b3f22,o=0xd9a441,r9=y=>.0826+.150*max(0,y);M.lathe(0,0,0,[[.060,-.006],[.0752,-.012],[.0790,-.0165],[.0824,-.0140],[.0838,-.004],[r9(.036)+.0008,.036],[r9(.060)+.0014,.060],[r9(.068)-.0002,.068],[r9(.069)-.0070,.069]],c,g9.cuir,32);for(const y of [-.006,.060])M.lathe(0,y,0,[[r9(y)+.0002,-.0032],[r9(y)+.0030,0],[r9(y)+.0002,.0032]],mixColor(c,0x1c0d05,.45),g9.mat,32);for(let i=0;i<5;i++){const y=.001+i*.013,z=-r9(y);for(const k of [-1,1])M.strand([[k*.021,y-.004,z+.0030],[0,y,z-.0032],[-k*.021,y+.004,z+.0030]],()=>.0024,0xd9b46a,g9.etoffe,5);for(const k of [-1,1])M.ball(k*.0225,y+.004*k,z+.0026,.0031,.0031,.0024,o,g9.metal,6)}}
  H.prendre=p=>{if(p.mains27||!p.corps9)return p.mains27;const L=[0,1].map(i=>{const m=H.faire(!i,p.skinMat),b=group(p.body);p.body.add(m);const br=typeof gantelet27==='object'&&gantelet27.bracelet(p);if(br)b.add(br);else{const M=metier9();bracelet(M);M.build(b,{cast:true})}H.plier(m,'souple');m.visible=b.visible=false;return {i,m,b,la:false,W:new T.Vector3(),E:new T.Vector3(),O:new T.Vector3(),Q:new T.Quaternion(),neuf:true}});return p.mains27=L}
  H.lacher=p=>{for(const o of p.mains27||[]){o.m.removeFromParent();o.m.skeleton.dispose();o.b.removeFromParent();o.b.traverse(q=>q.geometry?.attributes.dye||q.geometry?.dispose());p.hands[o.i].b.fist.scale.setScalar(1)}p.mains27=null}
  const BU=H.buste={w:.396,e:.276,p:2.6,bas:-.24,haut:.60},N9=new T.Vector3(),R1=.074,enfonce=H.enfonce=(x,y,z,r)=>{if(y<BU.bas-r||y>BU.haut)return 0;const k=y>.46?1-.55*((y-.46)/.14)**2:1,X=abs(x)/(BU.w*(y>.46?1-.10*(y-.46)/.14:1)),Z=abs(z)/(BU.e*k),q=Math.pow(Math.pow(X,BU.p)+Math.pow(Z,BU.p),1/BU.p)||1e-4,l=hypot(x,z),d=l*(1/q-1)+r;if(d<=0)return 0;N9.set(Math.sign(x)*Math.pow(X,BU.p-1)/BU.w,0,Math.sign(z)*Math.pow(Z,BU.p-1)/BU.e);if(N9.lengthSq()<1e-6)N9.set(0,0,-1);N9.normalize();return d}
  const PTS=H.points=[[0,-.030,.010,.074],[-.05,-.110,.020,.040],[.05,-.110,.020,.040],[-.13,.0,.05,.030],[0,.138,-.002,.070],[-.02,-.170,.022,.032],[-.04,-.215,.026,.026],[-.122,-.180,.022,.028],[.112,-.145,.022,.028]],c9=new T.Vector3(),g9_=new T.Vector3(),dehors=H.dehors=(O,Q,f,ferme)=>{for(let t9=0;t9<5;t9++){let m=0;for(const [x,y,z,r] of PTS){if(ferme&&y<-.12)continue;c9.set(x*f,y,z).applyQuaternion(Q).add(O);const d=enfonce(c9.x,c9.y,c9.z,r);if(d>m){m=d;g9_.copy(N9)}}if(m<.001)return;O.addScaledVector(g9_,m)}}
  const entre=(A,E,W)=>{let m=0;for(const u of [.55,.8]){c9.lerpVectors(A,E,u);m=max(m,enfonce(c9.x,c9.y,c9.z,.066)*.6)}for(const u of [0,.25,.5,.75,1]){c9.lerpVectors(E,W,u);m=max(m,enfonce(c9.x,c9.y,c9.z,R1))}return m}
  const c9e=new T.Vector3(),A=new T.Vector3(),n=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),pole=new T.Vector3()
  H.poser=(p,i,O,Q,coude,d=0)=>{const L=p.mains27,o=L?.[i],arm=p.hands[i];if(!o||arm.perdu)return;const f=arm.f;o.la=true;o.m.visible=o.b.visible=true;arm.b.fist.scale.setScalar(1e-4);A.copy(arm.shoulder.position);if(H.plein!==false)dehors(O=o.O.copy(O),Q,f,o.m.ferme);w.set(...POIGNET).applyQuaternion(Q).add(O);n.subVectors(w,A);let l=n.length();const M=BRAS+AVANT-.004;if(l>M){v.copy(n).multiplyScalar(M/l-1);w.add(v);O=o.O.copy(O).add(v);if(H.plein!==false){c9e.copy(O);dehors(O,Q,f,o.m.ferme);w.add(c9e.subVectors(O,c9e))}n.subVectors(w,A);l=min(M,n.length())}
   n.divideScalar(l);pole.set(coude?coude[0]:f*.86,coude?coude[1]:-.42,coude?coude[2]:.22);pole.addScaledVector(n,-pole.dot(n)).normalize();if(d&&o.po){v.copy(o.po).addScaledVector(n,-o.po.dot(n));if(v.lengthSq()>1e-4){v.normalize();pole.lerp(v,Math.exp(-d*11));if(pole.lengthSq()<1e-3)pole.copy(v);pole.normalize()}}(o.po??=new T.Vector3()).copy(pole);const c=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),coudeA=h=>{X.copy(pole).applyAxisAngle(n,h);return o.E.copy(A).addScaledVector(n,BRAS*c).addScaledVector(X,BRAS*sqrt(1-c*c))};
   {let but=0;if(H.plein!==false){let m=entre(A,coudeA(0),w);if(m>.002){let note=m*30;for(let k=1;k<=22;k++)for(const s of [1,-1]){const h=s*k*.075,q=entre(A,coudeA(h),w)*30+abs(h)*.55;if(q<note){note=q;but=h}}}}o.vire=d?(o.vire||0)+(but-(o.vire||0))*(1-Math.exp(-d*(abs(but)>abs(o.vire||0)?48:9))):but;coudeA(o.vire);pole.copy(X)}
   u.subVectors(w,o.E).normalize();o.W.copy(w);v.copy(o.E).addScaledVector(u,BRAS);(o.V??=new T.Vector3()).copy(v)
   arm.elbow.position.copy(o.E);arm.hand.position.copy(v);bone(arm.upper,A,o.E);bone(arm.fore,o.E,v);ferrer13(arm.b,A,o.E,v,pole);o.m.position.copy(O);o.m.quaternion.copy(Q);X.copy(pole).addScaledVector(u,-pole.dot(u)).normalize().negate();Y.copy(u).negate();Z.crossVectors(X,Y).normalize();X.crossVectors(Y,Z);mo.makeBasis(X,Y,Z);o.b.quaternion.setFromRotationMatrix(mo);o.b.position.copy(w)}
  const px=new T.Vector3(),py=new T.Vector3(),pz=new T.Vector3()
  H.serrer=(f,axe,y,q,plie=.75)=>{const s=clamp(axe.dot(y),-plie,plie),c=sqrt(1-s*s);pz.copy(axe).addScaledVector(y,-axe.dot(y));if(pz.lengthSq()<1e-4)pz.set(-f,0,0).addScaledVector(y,f*y.x);pz.normalize();px.copy(pz).multiplyScalar(-f*c).addScaledVector(y,-f*s);py.copy(y).multiplyScalar(c).addScaledVector(pz,-s);pz.crossVectors(px,py);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  H.empoigner=(f,D,paume,biais,q)=>{px.copy(D).multiplyScalar(-f);pz.copy(paume).addScaledVector(px,-paume.dot(px)).normalize();py.crossVectors(pz,px);const c=cos(biais),s=sin(biais);cu.copy(px);px.multiplyScalar(c).addScaledVector(py,-f*s);py.multiplyScalar(c).addScaledVector(cu,f*s);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  const cE=new T.Vector3(),cn=new T.Vector3(),cp=new T.Vector3(),cw=new T.Vector3(),cu=new T.Vector3(),cr=new T.Vector3(),cf=new T.Vector3(),hx=new T.Vector3(),hy=new T.Vector3(),hz=new T.Vector3(),qr=new T.Quaternion(),b1=new T.Vector3(),b2=new T.Vector3(),b3=new T.Vector3()
  const LIM=H.poignet={petit:.50,pouce:.30,dos:.60,paume:.60}
  const SOU={appui:.25,pose:.25,plat:.5,panse:.45,bord:.5,griffe:.6,coupe:.7,pense:.6},depasse=(x,a9,b9)=>x>b9?x-b9:x<a9?x-a9:0
  const angles=(e,f)=>{const y=e.dot(hy);bras27.lat=Math.atan2(e.dot(hx)*f,y);bras27.fl=Math.asin(clamp(e.dot(hz),-1,1));const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce),b9=depasse(bras27.fl,-LIM.dos,LIM.paume);return .45*bras27.lat*bras27.lat+.30*bras27.fl*bras27.fl+9*(a9*a9+b9*b9)}
  const bras27={lat:0,fl:0,h:0,cout:0}
  const accouder=(epaule,pole9,f,q,m,dur,h0,pas9=.16,N=10)=>{
   cn.subVectors(cw,epaule);const L=cn.length(),l=min(BRAS+AVANT-.006,L);cn.divideScalar(L||1);cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn));if(cp.lengthSq()<1e-6)cp.set(0,-1,0).addScaledVector(cn,cn.y);cp.normalize();cr.crossVectors(cn,cp);const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),si=BRAS*sqrt(1-co*co)
   hx.set(1,0,0).applyQuaternion(q.Q);hy.set(0,1,0).applyQuaternion(q.Q);hz.set(0,0,1).applyQuaternion(q.Q);let mieux=1e9,hm=0
   const essai=h=>{cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,si*cos(h)).addScaledVector(cr,si*sin(h));cf.subVectors(cE,cw).normalize();let k=angles(cf,f)+.10*h*h+(h0===undefined?0:.30*(h-h0)*(h-h0));const haut=cE.y-epaule.y+.07,leve=cE.y-cw.y-.09;if(haut>0)k+=90*haut*haut;if(leve>0)k+=22*leve*leve
    if(m){b1.copy(cE).applyMatrix4(m);b2.copy(cw).applyMatrix4(m);b3.copy(epaule).applyMatrix4(m);let e=0;for(const u9 of [0,.35,.7]){c9.lerpVectors(b1,b2,u9);e=max(e,enfonce(c9.x,c9.y,c9.z,R1))}c9.lerpVectors(b3,b1,.75);e=max(e,.6*enfonce(c9.x,c9.y,c9.z,.066));k+=40*e}
    if(dur)k+=40*dur(cE,cw);return k}
   for(let i=-N;i<=N;i++){const h=i*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   for(const e of [.5,.25])for(const s9 of [-1,1]){const h=hm+s9*e*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   essai(hm);bras27.h=hm;bras27.cout=mieux;return mieux}
  H.chercher=(epaule,pole9,f,q,m=null,dur=null)=>{
   const c=H.creux[q.geste],placer=()=>{q.O.copy(q.P).sub(cu.set(c[0]*f,c[1],c[2]).applyQuaternion(q.Q));cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O)},vu=q.vuC===q.cle&&q.vuG===q.geste,h0=vu?q.h9:undefined;q.pole??=new T.Vector3()
   if(q.biais){
    if(!vu||q.ro===undefined){q.ro=0;q.be=q.biais;let mieux=1e9,R9=0,B9=q.biais;const RO=q.roule??1.4;for(let i=-7;i<=7;i++)for(const b9 of [-.20,-.05,.10]){const r9=i*RO/7;cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,q.biais+b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,undefined,.32,5)+.12*r9*r9+.5*b9*b9;if(k<mieux){mieux=k;R9=r9;B9=q.biais+b9}}q.ro=R9;q.be=B9}
    let mieux=1e9,R9=q.ro,B9=q.be;for(const [dr,db] of [[0,0],[.05,0],[-.05,0],[0,.04],[0,-.04]]){const RO=q.roule??1.4,r9=clamp(q.ro+dr,-RO,RO),b9=clamp(q.be+db,q.biais-.22,q.biais+.10);cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,h0,.16,7)+.12*r9*r9+.5*(b9-q.biais)**2;if(k<mieux-1e-4){mieux=k;R9=r9;B9=b9}}
    q.ro=R9;q.be=B9;cu.copy(q.vers).applyAxisAngle(q.D,R9);H.empoigner(f,q.D,cu,B9,q.Q);placer();accouder(epaule,pole9,f,q,m,dur,h0)
   }else{
    cw.subVectors(epaule,q.P).setLength(.14).add(q.P);cn.subVectors(cw,epaule);{const l=min(BRAS+AVANT-.006,cn.length());cn.normalize();cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn)).normalize();const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1);cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,BRAS*sqrt(1-co*co))}
    q.y.subVectors(cE,q.P).normalize();const tourner=()=>q.paume?H.poserA(q.D,q.libre?cu.copy(q.y).negate():q.vers,q.Q):H.serrer(f,q.D,q.y,q.Q,q.plie);tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)
    if(!q.paume||q.libre){q.y.add(cu.subVectors(cE,cw).normalize()).normalize();tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)}
    if(q.paume){const mou=SOU[q.geste]??.85,to=q.geste==='appui'?1.45:.7;let L9=0,F9=0;for(let t9=0;t9<3;t9++){
     const a9=depasse(bras27.lat,-LIM.petit*to,LIM.pouce*to),b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*mou;if(abs(a9)+abs(b9)<.02)break
     const da=clamp(L9+a9,-.95,.95)-L9,db=clamp(F9+b9,-.70,.70)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,h0)}}
   }
   q.vuC=q.cle;q.vuG=q.geste;q.h9=bras27.h;q.lat=bras27.lat;q.fl=bras27.fl;q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.delier=(epaule,pole9,f,q,m=null,dur=null,force=1)=>{
   const placer=()=>cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O);let L9=0,F9=0;placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)
   for(let t9=0;t9<4&&force>0;t9++){const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce)*force,b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*force;if(abs(a9)+abs(b9)<.02)break;const da=clamp(L9+a9,-1.4,1.4)-L9,db=clamp(F9+b9,-1.2,1.2)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)}
   q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.poserA=(paume,doigts,q)=>{pz.copy(paume).normalize();py.copy(doigts).negate();py.addScaledVector(pz,-py.dot(pz)).normalize();px.crossVectors(py,pz);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  const commencer=()=>{if(!H.pret()&&roam.active&&!A9.some(o=>o==='mains27')){A9.push('mains27');etaler(H.preparer(),'mains27')}},A9=[];if(typeof later==='function')listeners.push((name,e)=>{if(name==='room'||name==='town'&&e?.open)later(commencer,name==='room'?900:7000)})
 }else{H.prendre=()=>null;H.lacher=()=>{};H.poser=()=>{};H.chercher=(a,b,f,q)=>q}
}
//@@ epilogue.js
'use strict'
const epilogue={on:true,en:null,scenes:{},actes:{},calme:20,force:'',outils:null}
{
 const E=epilogue,{film,poser,etape,alea,clameur,poussiere,grains}=apparat.outils,v1=V(),v2=V(),v3=V(),v8=V(),riche=!R.software
 const peut=()=>E.on&&riche&&bot&&!wire&&!roam?.active&&!stage&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)
 function contexte(e){
  const M=melee.actif,g=e.draw||e.win?a:b,p=g===a?b:a,C=p.corps,perdu=C?.perdu,debout=q=>!q.hors&&!q.absent&&q.k!=='fall'&&q.k!=='agonie'&&q.hp>0
  const cloue=!!p.agonie?.enfoui
  return {e,win:e.win,nul:!!e.draw,g,p,melee:M,amis:M?fighters.filter(q=>q!==g&&q!==p&&debout(q)&&!melee.cfg?.solo&&q.camp===g.camp):[],bas:M?fighters.filter(q=>q!==g&&q!==p&&!q.absent&&!debout(q)):[],
   net:g.hp>=maxHP&&(g.souffles??0)>=(g.reserve??0),juste:g.hp<=24&&!(g.souffles>0),nu:!g.armed||g.weapon==='hands',marteau:g.weapon==='hammer'&&g.armed,lame:g.armed&&/sword|sun|axe|spear/.test(g.weapon),
   epargne:!!agonie.epargne,ouvert:cloue||(typeof fendu==='object'&&!!fendu.S&&fendu.S.p===p),tronc:cloue||!!p.tronc10||(typeof fendu==='object'&&!!fendu.S&&fendu.S.p===p),morceaux:!!p.tronc10||!!p.sanstete11||!!p.jambes33||!!perdu&&(perdu.size>1||perdu.has('jambeG')||perdu.has('jambeD')),bras:armsLeft(p),mains:armsLeft(g),debout:p.hp>0&&p.k!=='fall'&&p.k!=='agonie',
   ami:pals.get(g)?.kind||g.look?.compagnon&&g.look.compagnon!=='seul'&&g.look.compagnon||''}
 }
 function tirer(C){
  const camp=C.nul?'n':C.win?'v':'d',vu=keep.get('epilogue',null)||{},der=vu[camp]||[];if(E.force&&E.scenes[E.force])return E.force
  const L=[];for(const k in E.scenes){const s=E.scenes[k];if(s.pour!==camp)continue;const w=(s.quand?s.quand(C):1)*(k===der[0]?0:k===der[1]?.3:1);if(w>0)L.push([k,w])}
  if(!L.length)for(const k in E.scenes)if(E.scenes[k].pour===camp&&E.scenes[k].toujours)L.push([k,1]);if(!L.length)return ''
  let r=Math.random()*L.reduce((s,x)=>s+x[1],0),k=L[0][0];for(const x of L)if((r-=x[1])<=0){k=x[0];break}
  keep.set('epilogue',{...vu,[camp]:[k,der[0]]});return k
 }
 E.contexte=contexte;E.tirer=tirer
 E.commencer=e=>{
  if(!peut())return false;E.finir();const C=contexte(e),cle=tirer(C),s=E.scenes[cle];if(!s)return false
  const vue={p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov};final9.ceder?.();document.body?.classList.add('fin');document.body?.classList.add('epilogue')
  const S=E.en={C,e,cle,s,g:C.g,p:C.p,X:0,fait:{},suites:new Map(),touches:new Set(),oisif:0,plan:-1,reste:0,depart:vue,k:0,ola:3.5,fleurs:5,libre:0,daz:0,del:0,yaw0:yaw,pitch0:pitch,cap:0,joie:1,objets:[],bonds:[],nus:[],buts:new Map()}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f();return true}return false};S.face=()=>(S.azcam??S.cap)+PI;S.role=(p,L,boucle=0)=>{S.touches.add(p);S.suites.set(p,{L,i:-1,x:9e9,boucle})}
  closing=.9;hitStop=0;aiming=null;for(const q of fighters){if(q.carry)drop(q);q.salute=0;q.cheerful=0;q.next=null;if(q.k!=='fall'&&q.k!=='agonie'&&!q.hors)Object.assign(q,{k:'',u:0,guarding:false,geste:null,held:0,charge:0,force:0,air:null,balance:0,wait:9});else if(q===C.g)debout(q)}
  S.cap=atan2(vue.p.x-C.g.x,vue.p.z-C.g.z);S.titre=typeof s.titre==='function'?s.titre(S):s.titre;S.vieux=$('#finish .kicker')?.textContent;if(S.titre)setText('#finish .kicker',S.titre)
  for(const q of fighters)rond(q,false);s.debut?.(S);S.plans=typeof s.plans==='function'?s.plans(S):s.plans;if(!S.pal&&!C.melee){const p=C.ami&&C.g===a?a:C.p===a&&a.look?.compagnon&&a.look.compagnon!=='seul'?a:null;S.palA=p?7:0}
  if(globalThis.performance?.now)aisance.treve=max(aisance.treve||0,performance.now()+9000)
  paused=false;mesurer();return true
 }
 const rond=(p,on)=>{const m=p.shadow.children[2];if(m)m.visible=on},cernes=on=>{for(const L of [strays,plinths])for(const q of L)for(const m of q.root.children)if(m!==q.blade)m.visible=on&&!q.flying;if(!on){if(sheen)sheen.visible=false;if(halo)halo.visible=false}}
 E.finir=()=>{
  const S=E.en;if(!S)return;E.en=null;S.s.fin?.(S);if(ended)closing=0;for(const q of fighters)rond(q,true);cernes(true);rendre()
  for(const p of S.touches){lacher(p);p.mine9=null;if(p.sonne>t)p.sonne=0;p.porte11=null;if(!roam.active){p.root.visible=p.shadow.visible=!p.absent}if(p.agonie?.phase==='epilogue'){p.agonie=null;if(p.k==='agonie'){p.k='';p.u=0}}}
  for(const q of S.nus)if(q!==a&&q!==b)teteNue(q,false);for(const o of S.objets)o.visible=false;document.body?.classList.remove('epilogue');if(S.vieux)setText('#finish .kicker',S.vieux);if(camera.view?.enabled)camera.clearViewOffset();capes(0);grains.fin?.()
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 fight.apres=()=>E.commencer(ended9)
 {const r0=reset;reset=(...x)=>{E.finir();return r0(...x)}}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&E.en)E.finir()})
 const auSol=(p,pose,passe=.55)=>{
  const A=p.agonie??={quoi:'epilogue',phase:'epilogue',pose:'',i:0,passe,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9}
  if(A.pose===pose&&p.k==='agonie')return A;A.phase='epilogue';A.pose=pose;A.i++;A.t=0;A.passe=passe;A.sens=null
  if(p.k!=='agonie')Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null,sol:null,air:null});return A
 }
 function debout(p){p.k='';p.u=0;p.force=0;p.agonie=null;p.guarding=false;p.sol=null}
 const poserEcu=p=>{if(p.shield.visible&&p.shield.parent!==world){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
 const deposer=p=>{if(p.armed){const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.1)?.flying;if(!o)p.armed=false}poserEcu(p)}
 const face=(p,h,d,k=6)=>{p.h+=angleDiff(h,p.h)*min(1,d*k);return abs(angleDiff(h,p.h))}
 const marcher=(p,x,z,v,d)=>{const L=hypot(x-p.x,z-p.z);if(L<.08)return true;const h=atan2(p.x-x,p.z-z);face(p,h,d,9);move(p,p.h,min(L,v*d*max(0,cos(angleDiff(h,p.h)))));terrain(p);return false}
 const plat=(x,z,y)=>hypot(x,z)<16.5&&abs(level(x,z)-y)<.05&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([i,j])=>abs(level(x+i,z+j)-y)<.08)&&!barrels.some(o=>o.state==='ground'&&hypot(o.x-x,o.z-z)<.9)
 const place=(p,h,r)=>{for(let k=0;k<13;k++){const w=h+(k%2?1:-1)*Math.ceil(k/2)*.26,x=p.x-sin(w)*r,z=p.z-cos(w)*r;if(plat(x,z,level(p.x,p.z)))return {x,z,h:w}}return {x:p.x,z:p.z,h}}
 const jouer=(p,F,x)=>{const m=poser(p,F,x);if(p.gaucher){const k=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])m[j]*=-1;if(p.point)p.point[0]*=-1;if(m.s)m.s=[-m.s[2],m.s[3],-m.s[0],m.s[1]]}return m}
 const suivre=(S,d)=>{for(const [p,s] of S.suites){
  s.x+=d;if(s.i<0||s.x>=s.L[s.i][1]&&(s.i<s.L.length-1||s.boucle)){if(s.i>=0)E.actes[s.L[s.i][0]]?.fin?.(p,S);s.i++;if(s.i>=s.L.length)s.i=max(0,s.L.length-s.boucle);s.x=0;s.une={};lacher(p);s.A={};const o=E.actes[s.L[s.i][0]];if(o?.libre)poserEcu(p);o?.debut?.(S,p,s.A,s)}
  if(E.actes[s.L[s.i][0]]?.pas(S,p,s.x,d,s.A,(k,x,f)=>{if(s.x>=x&&!s.une[k]){s.une[k]=1;f()}})===true)s.x=9e9}
  for(let i=S.bonds.length-1;i>=0;i--){const o=S.bonds[i],u=(S.X-o.t)/o.T,y=level(o.p.x,o.p.z);if(u>=1){o.p.floor=y;S.bonds.splice(i,1);poussiere(o.p.x,o.p.z,{n:6,v:1.3,taille:.3,force:.5,haut:.4})}else if(u>0)o.p.floor=y+o.h*4*u*(1-u)}}
 const casq={m:null,L:[],i:0,o:new T.Object3D()}
 function tailler(){
  const M=new Mason();M.lathe(0,0,0,[[.165,0],[.19,.02],[.215,.085],[.185,.155],[.10,.195],[.0,.20]],0xffffff,9,14);M.lathe(0,0,0,[[.12,.004],[.205,-.004],[.21,.018],[.175,.05]],0xd9c9b4,9,14);M.at(0,.012,-.15,0,()=>M.ball(0,0,-.03,.15,.018,.11,0xd9c9b4,9,10),{rx:.12});M.ball(0,.205,0,.032,.022,.032,0xe8dcc8,9,8)
  const m=casq.m=new T.InstancedMesh(M.geometry(),typeof foire12==='object'&&foire12.matiere?foire12.matiere(true):cityMaterial(),22);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=true;m.frustumCulled=false;m.count=0;m.visible=false;world.add(m)
  const c=new T.Color(),T9=[0xb8362c,0x2f5fa8,0xe0a42e,0x3f7a4a,0x7a4a9a,0xd97a3a,0xe9e0cf,0x4a3a34];for(let i=0;i<22;i++)m.setColorAt(i,c.setHex(T9[i%8]))
 }
 if(riche)coulisses.file.push(()=>{if(!casq.m)tailler()})
 function lancerCasquettes(S,n){if(!casq.m)return;for(let i=0;i<n;i++){
  const h=S.cap+PI+alea(-1.25,1.25),R0=alea(21.4,23.4);let cx=0,cz=0;for(let k=0;k<16;k++){const w=alea(tau),r=alea(1.5,5);cx=clamp(S.g.x+sin(w)*r,-15,15);cz=clamp(S.g.z+cos(w)*r,-15,15);if(fighters.every(q=>hypot(q.x-cx,q.z-cz)>1.25)&&hypot(S.p.x+.6*sin(S.p.h)-cx,S.p.z+.6*cos(S.p.h)-cz)>1.2&&(!S.chute||hypot(S.chute[0]-cx,S.chute[1]-cz)>(S.chute[2]||1.7)))break}const x=R0*sin(h),z=R0*cos(h),y=4+(R0-21.3)*.66+1.1,T0=alea(1.5,2.2),sol=level(cx,cz)+.02
  const o=casq.L[casq.i]??={};casq.i=(casq.i+1)%22;Object.assign(o,{x,y,z,u:(cx-x)/T0,v:(sol-y)/T0+4.9*T0,w:(cz-z)/T0,ry:alea(tau),rx:alea(-1,1),rz:alea(-1,1),sx:alea(-9,9),sy:alea(-7,7),sz:alea(-9,9),t:-alea(.9),pose:0,ne:S.X})}}
 function capes(d){const m=casq.m;if(!m||!m.visible&&!d)return;if(!d){m.visible=false;m.count=0;casq.L.length=casq.i=0;return}
  let n=0,bouge=false;for(const o of casq.L){n++;if(o.pose>2)continue;bouge=true;o.t+=d;if(o.t>0){if(!o.pose||o.pose===1&&!o.dort){o.v-=9.8*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;o.rx+=o.sx*d;o.ry+=o.sy*d;o.rz+=o.sz*d
     const s=level(o.x,o.z)+.012;if(o.y<s&&o.v<0){o.y=s;if(o.pose){o.dort=1;o.v=0}else{o.pose=1;o.v*=-.34;o.u*=.45;o.w*=.45;o.sx*=.3;o.sz*=.3}}}
    if(o.pose){const k=min(1,d*9);o.rx+=angleDiff(0,o.rx)*k;o.rz+=angleDiff(0,o.rz)*k;if(o.dort&&abs(angleDiff(0,o.rx))+abs(angleDiff(0,o.rz))<.02)o.pose=3}}
   const q=casq.o;q.position.set(o.x,o.t>0?o.y:-9,o.z);q.rotation.set(o.rx,o.ry,o.rz);q.updateMatrix();m.setMatrixAt(n-1,q.matrix)}
  m.count=n;m.visible=n>0;if(bouge)m.instanceMatrix.needsUpdate=true}
 const feux=[0xffc24a,0xff6a4a,0x7ab8ff,0xc98aff,0x8ee07a,0xfff0c8]
 function fusees(S,d){
  if(!S.C.win||S.X>30||!(lens.dusk>.45||lens.night>.1)||(S.fusee=(S.fusee??2.4)-d)>0)return;S.fusee=alea(.9,2.7);const h=(S.azcam??S.cap)+PI+alea(-.8,.8),r=alea(27,33),x=r*sin(h),z=r*cos(h),y=alea(11.5,16.5),c=feux[floor(alea(6))]
  for(let i=0;i<34;i++){const w=alea(tau),e=Math.acos(alea(-1,1)),v=alea(4,5.6);grains.jette(1,x,y,z,sin(e)*cos(w)*v,cos(e)*v+.9,sin(e)*sin(w)*v,alea(.13,.24),alea(1,1.8),i%5?c:0xffffff)}
  later(()=>{foley(900,120,.5,.10);tone(150,60,.35,'triangle',.05)},180)
 }
 function foule(S,d){
  fusees(S,d)
  const v=S.C.nul?-1:S.C.g===a?0:1,X=S.X,ardeur=clamp(1.15-X/70,.45,1);S.ardeur=ardeur
  if(v>=0){S.joie=mix(S.joie,.55+.75*max(0,sin(X*.55))**.6*ardeur+(tribunes.ola.reste>0?.3:0),min(1,d*2));const J=tribunes.joie;J[v]=S.joie;J[1-v]=max(J[1-v],.12)}else for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],.7)
  if((S.ola-=d)<0){S.ola=alea(8,12)/ardeur;tribunes.ola.prete=0;tribunes.lancerOla?.();cheer(.8*ardeur)}
  if((S.fleurs-=d)<0){S.fleurs=alea(4.5,7)/ardeur**2;if(!S.triste)fumees.fleurs?.(S.g.x,S.g.z,{n:Math.round(26*ardeur),duree:1.8,rayon:2.8})}
  if(!S.triste)S.une('casq',1.1,()=>lancerCasquettes(S,9));if(!S.triste)S.une('casq2',6.5,()=>lancerCasquettes(S,5));capes(d)
 }
 E.pas=d=>{
  const S=E.en;t+=d;if(typeof pas99!=='undefined')pas99=d;closing=.9;S.X+=d;S.oisif+=d;roar.value=max(0,roar.value-d*1.14);roar.banner=max(0,roar.banner-d*.5)
  for(const p of fighters){p.prevX=p.x;p.prevZ=p.z}
  suivre(S,d);S.une('nu',.4,()=>{if(!S.C.nul)E.oter?.(S,S.C.g)});S.s.pas?.(S,S.X,d);foule(S,d);if(S.X<2.5){barrelTick(d);selection=near=null}if(S.palA&&S.X>S.palA){S.palA=0;S.pal=a}if(S.pal)compagnon(S,d)
  grains.vit(d);fx(d);for(const p of fighters)if(!p.absent){if(p.hors&&S.touches.has(p))p.pose9=0;animate(p,d)}
  signal('tick',{d});if(msg>0&&(msg-=d)<=0)$('output').value=''
 }
 {const s0=step;step=d=>{if(E.en&&!roam.active&&!stage){E.pas(d);return}s0(d)}}
 const compagnon=(S,d)=>{const p=S.pal,q=palOf(p,p.look?.compagnon||'seul');if(!q){S.pal=null;return}
  if(!S.palla){S.palla=1;const h=S.palcap??S.cap+PI-.7,r=7.6;Object.assign(q,{x:p.x+sin(h)*r,z:p.z+cos(h)*r,still:0,joy:0,pace:0,panier:0,scene:0,tour9:0});q.h=angle(q,p);q.y=level(q.x,q.z);if(q.bete){q.bete.reprendre?.();for(const f of q.bete.pieds||[]){f.x=null;f.u=null}}}
  palStep(p,d,true);const L=hypot(q.x-p.x,q.z-p.z);if(L<2.1){S.palpres=(S.palpres||0)+d;if(S.palpres>.2&&(S.palsaut=(S.palsaut||0)-d)<0){q.joy=max(q.joy,1.5);S.palsaut=S.X<16?alea(1.9,2.8):alea(5,9)}}}
 const bord={x:0,y:0,W:0,H:0}
 function mesurer(){
  bord.W=innerWidth;bord.H=innerHeight;bord.x=bord.y=0;const r=$('#finish .panel')?.getBoundingClientRect?.();if(!r?.width||$('#finish').hidden)return
  if(r.left>innerWidth*.3)bord.x=(innerWidth-r.left)/2;else if(r.top>innerHeight*.25)bord.y=(innerHeight-r.top)/2
 }
 globalThis.addEventListener?.('resize',()=>{if(E.en)later(mesurer,60)})
 const TAILLES={debout:[[0,.16,.30,.5],[0,.80,.62,1],[0,1.50,.48,1.6]],assis:[[-.60,.18,.22,.5],[0,.46,.46,1],[0,1.06,.48,1.6]],couche:[[-1.02,.20,.22,.5],[0,.32,.46,1],[.86,.38,.48,1.6]],valet:[[0,.12,.15,.4],[0,.62,.28,.8],[0,1.14,.30,1.2]],brouette:[[1.25,.5,.2,.2],[0,.48,.5,.6],[-.8,.4,.32,.4]],civiere:[[-1.4,0,.2,.2],[0,0,.42,.5],[1.4,0,.2,.2]]}
 const MASSES={debout:[.40,1.88],assis:[.46,1.48],couche:[.55,.74],valet:[.27,1.42],brouette:[.62,.95],civiere:[.5,.1]}
 const posture=p=>p.os?'valet':p===E.en?.bro?'brouette':p===E.en?.civ?'civiere':p.k==='fall'||p.k==='agonie'&&/^(dos|ventre|civiere|gisant|glisse|fendu29)$/.test(p.agonie?.pose)?'couche':p.k==='agonie'?'assis':'debout'
 const loin=(p,q)=>hypot(p.x-q.x,p.z-q.z),present9=p=>p.root?!p.absent&&p.root.visible:!p.g||p.g.visible
 const reel=p=>{const S=E.en,m=S.reels??=new Map();if(m.X!==S.X){m.clear();m.X=S.X}let L=m.get(p);if(!L){p.body.updateWorldMatrix(true,false);m.set(p,L=[0,.2,.93].map(y=>{v8.set(0,y,0).applyMatrix4(p.body.matrixWorld);return [v8.x-p.x,v8.y-(p.floor||0),v8.z-p.z]}))}return L}
 const boules=(p,quoi,x=p.x,z=p.z)=>{const n=sin(p.h||0),c=cos(p.h||0),y=p.floor??p.y??0,P=posture(p),L=TAILLES[P],a=P==='debout'&&p.mise9?clamp(p.mise9.rx||0,-1.4,.6):0,V9=p.body&&(P==='couche'||P==='assis')&&reel(p),i0=quoi==='buste'?1:0;return (i0?L.slice(1):L).map(([l,h,r,w],i)=>{if(V9&&i+i0){const o=V9[i+i0];return [x+o[0],y+o[1],z+o[2],r,w]}if(a&&h>.5){l+=(h-.5)*1.15*sin(a);h=.5+(h-.5)*cos(a)}return [x+l*n,y+h,z+l*c,r,w]})}
 const vaVers=(S,p)=>{const b=S.buts.get(p),s=b&&S.suites.get(p);return s&&s.L[max(0,s.i)][0]==='va'?b:null},bientot=(S,p,u)=>u>.3&&(vaVers(S,p)||S.ira?.(p,u))||p
 const prises=(S,o,u,qui)=>o.L.flatMap(([p,q])=>{const b=bientot(S,p,u),v=u<=.3&&vaVers(S,p),L=boules(p,q,b.x,b.z);if(v)L.push(...boules(p,q,v.x,v.z));if(qui)for(const _ of L)qui.push(p);return L})
 const planter=()=>(ressorts.ici?.().pieux||[]).map(o=>({x:o.x,z:o.z,R:o.l?.4:o.r,y0:0,y1:o.l?o.y+2.4:o.r>.23?o.y+5.2:o.r<.14?1.15:o.y>.1?o.y+.36:.64,w:1})).concat(layout==='marche'?stalls.filter(s=>s.up).flatMap(s=>[-.6,.6].map(l=>({x:s.x+l*cos(s.h),z:s.z-l*sin(s.h),R:.62,y0:0,y1:2.5,w:1}))):[])
 function obstacles(S,u=-1){
  const L=[],gens=p=>{const b=u>0?bientot(S,p,u):p,[R,h]=MASSES[posture(p)],y=p.floor??p.y??0;L.push({p,x:b.x,z:b.z,R,y0:y-.05,y1:y+h,w:1})}
  for(const p of fighters)if(present9(p))gens(p);for(const v of S.gens||[])if(v.g.visible)gens(v);for(const o of [S.bro,S.civ])if(o&&S.gens?.[0].g.visible)gens(o)
  for(const o of barrels)if(o.state==='ground')L.push({o,x:o.x,z:o.z,R:.41,y0:o.y-.48,y1:o.y+.48,w:u>0&&(S.plan>0||dehors(o))?.1:1});return L.concat(S.pieux??=planter())
 }
 function tenir(o,az,del,B){
  const f=Math.tan((o.f||38)*PI/360),tl=f*.93*max(.3,(innerWidth-2*bord.x)/innerHeight),tv=f*.93*max(.35,1-2*bord.y/innerHeight),sa=sin(az),ca=cos(az),[X0,Y0,Z0]=B[0],el0=Math.asin(clamp((o.y-(o.vise??1.2))/o.D,-.9,.95));let el=clamp(el0+del,-.5,1.3),q=null
  for(let n=0;n<4;n++){
   const se=sin(el),ce=cos(el);let p1=-9e9,p2=p1,q1=p1,q2=p1;for(const [x,y,z,r] of B){const X=x-X0,Y=y-Y0,Z=z-Z0,e=X*sa+Z*ca,a=X*ca-Z*sa,b=Y*ce-e*se,d=-e*ce-Y*se;p1=max(p1,(a+r)/tl-d);p2=max(p2,(r-a)/tl-d);q1=max(q1,(b+r)/tv-d);q2=max(q2,(r-b)/tv-d)}
   const D0=max((p1+p2)/2,(q1+q2)/2);let D=max(o.D,D0);const cx=tl*(p1-p2)/2,cy=tv*(q1-q2)/2+(D-(q1+q2)/2)*tv*.3,x=X0+cx*ca-cy*se*sa,y=Y0+cy*ce,z=Z0-cx*sa-cy*se*ca
   const m=x*sa+z*ca,k=-m+sqrt(max(.01,m*m-x*x-z*z+18.7*18.7));D=min(D,k/ce);const px=x+D*ce*sa,py=y+D*se,pz=z+D*ce*ca,sol=level(px,pz)+.45;q={x:px,y:py,z:pz,cx:x,cy:y,cz:z,D,el,el0,manque:max(0,D0-D),sa,ca,tl:tl/.93,tv:tv/.93}
   if(py>=sol||el>1.1)break;el+=min(.4,(sol-py)/D+.02)}
  return q
 }
 const masque=(P,b,c)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,u=((c.x-P.x)*dx+(c.z-P.z)*dz)/(L*L);if(u<.02||u>1-(c.R*.8+.12)/L)return 0;const l=abs((c.x-P.x)*dz-(c.z-P.z)*dx)/L,y=mix(P.y,b[1],u),r=b[3]*u;return l>c.R+r||y-r>c.y1||y+r<c.y0?0:clamp((c.R+r-l)/(2*r+.001))*clamp((c.y1-y+r)/(2*r+.001))*clamp((y+r-c.y0)/(2*r+.001))}
 function gene(S,o,az,O,u=-1){
  const qui=[],B=prises(S,o,u,qui)
  const P=tenir(o,az,0,B),montre=new Set(qui);let s=P.manque*3+max(0,P.D/o.D-1.2)*1.5+max(0,P.el-P.el0-.12)*1.6,K=0,W=0
  B.forEach((b,i)=>{let c=0;for(const x of O)if(x.p!==qui[i]&&!(x.p&&montre.has(x.p)&&loin(x.p,qui[i])<.5))c=max(c,masque(P,b,x)*x.w);if(c<.9)for(const k of [.15,.3,.45,.6,.75,.9])if(level(mix(P.x,b[0],k),mix(P.z,b[2],k))>mix(P.y,b[1],k)-.03){c=1;break}s+=c*b[4]*2.4;K+=c*b[4];W+=b[4]});S.cache=K/W
  for(const c of O){const d=hypot(c.x-P.x,c.z-P.z)-c.R;if(d<.7&&P.y<c.y1+.5&&P.y>c.y0-.6)s+=(.7-d)*9*max(.4,c.w)
   if(!c.p||montre.has(c.p))continue;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;const se=sin(P.el),ce=cos(P.el);for(const [x,y,z,r] of boules(c.p,'',c.x,c.z)){const X=x-P.x,Y=y-P.y,Z=z-P.z,v=-(X*P.sa+Z*P.ca)*ce-Y*se;if(v<.4){x0=9e9;break}const a=X*P.ca-Z*P.sa;x0=min(x0,(a-r)/v/P.tl);x1=max(x1,(a+r)/v/P.tl);const h=Y*ce-(X*P.sa+Z*P.ca)*se;y0=min(y0,(h-r)/v/P.tv);y1=max(y1,(h+r)/v/P.tv)}if(x0>8||y0>1||y1<-1)continue
   const w=(c.p===S.g?7:c.p.root?3:.5)*clamp((x1-x0)*1.5)**1.5,g=(-1-x0)/(x1-x0),e=(x1-1)/(x1-x0);if(g>.04&&g<.97)s+=w;if(e>.04&&e<.97)s+=w*(bord.x?.6:1);if(y1>1.02&&x1>-1&&x0<1)s+=w*.8}
  for(const [p] of o.L)if(p.k==='agonie'&&posture(p)==='assis'&&!o.dos)s+=.9*max(0,cos(az-p.h));return s
 }
 const biais=[0,.28,-.28,.56,-.56,.85,-.85,1.15,-1.15,1.5,-1.5,1.9,-1.9,2.3,-2.3,2.7,-2.7,PI],temps=[.04,.35,.65,.96]
 function chercher(S,plan){let B=9e9,k=0,avec=0;const O=temps.map(u=>obstacles(S,u))
  for(const av of [0,1])for(const w of biais){if(abs(w)>(plan.ecart??9))continue;let s=.36*abs(w)+.1*av;for(let i=0;i<4&&s<B;i++){const o=plan(S,temps[i],0);if(av){if(o.seul||o.L.some(x=>x[0]===S.g)||loin(S.g,o.L[0][0])>6){s=9e9;break}o.L.push([S.g])}s+=gene(S,o,o.az+w,O[i],temps[i])/4}if(s<B){B=s;k=w;avec=av}}
  S.cout=B-.36*abs(k);S.avec=avec;return k}
 const v7=V(),dehors=q=>{v7.set(q.x,q.y,q.z).project(camera);return v7.z>1||abs(v7.x)>1.2||abs(v7.y)>1.3},pousses=[]
 const rendre=()=>{for(const o of pousses.splice(0))if(o.state==='away')o.state='ground'}
 const bondir=(q,P,b)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,c=(q.x-P.x)*dz-(q.z-P.z)*dx>0?1:-1;for(const s of [c,-c])for(const r of [1.5,2,1.1]){const x=q.x+s*dz/L*r,z=q.z-s*dx/L*r;if(hypot(x,z)<17.8&&abs(level(x,z)-level(q.x,q.z))<.05&&fighters.every(p=>p.absent||hypot(p.x-x,p.z-z)>1)&&barrels.every(o=>o===q||o.state!=='ground'||hypot(o.x-x,o.z-z)>.9)){const T0=.56;Object.assign(q,{state:'air',vx:(x-q.x)/T0,vz:(z-q.z)/T0,vy:T0/2*gravity,time:0,spent:true,owner:a});return}}}
 function pousser(S,plan){
  rendre();for(const u of [.02,.25,.5,.75,.98]){const o=complet(S,plan(S,u,0)),az=o.az+S.biais,B=prises(S,o,u),P=tenir(o,az,0,B),tout=[...B,...(o.fond||[]).filter(present9).flatMap(p=>{const b=bientot(S,p,u);return boules(p,'',b.x,b.z)})]
   for(const q of barrels)if(q.state==='ground'){const c={x:q.x,z:q.z,R:.55,y0:q.y-.48,y1:q.y+.6},b=tout.find(b=>masque(P,b,c)>.02);if(!b&&hypot(q.x-P.x,q.z-P.z)>1.5)continue;if(S.plan>0||dehors(q)){q.state='away';pousses.push(q)}else if(b)bondir(q,P,b)}}
 }
 const complet=(S,o)=>{if(S.avec&&present9(S.g)&&!o.L.some(x=>x[0]===S.g))o.L.push([S.g]);return o}
 function voir(){
  const S=E.en,L=S.plans,d9=S.X-(S.vuA??S.X);S.vuA=S.X;let neuf=bord.W!==innerWidth||bord.H!==innerHeight;if(neuf)mesurer()
  if((S.reste-=d9)<=0){S.plan=S.plan<0?0:S.plan<L.length-1?S.plan+1:max(0,L.length-(S.s.boucle??L.length-1));S.duree=S.reste=L[S.plan][0];S.x0=S.X;S.mal=0;S.biais=chercher(S,L[S.plan][1]);if(S.plan)S.depart=null;pousser(S,L[S.plan][1]);neuf=true}
  const u=typeof gentle!=='undefined'&&gentle?.5:clamp((S.X-S.x0)/S.duree),o=complet(S,L[S.plan][1](S,u,S.X-S.x0));S.vus=o.L;S.fonds=o.fond||[]
  const dy=angleDiff(yaw,S.yaw0),dp=pitch-S.pitch0;S.yaw0=yaw;S.pitch0=pitch;if(fingers.size&&abs(dy)+abs(dp)>1e-4){S.libre=4;S.oisif=0;S.daz+=dy;S.del=clamp(S.del+dp,-.3,.9)}else if(S.libre>0)S.libre-=d9;else if(!fingers.size){const k=min(1,d9*1.4);S.daz-=S.daz*k;S.del-=S.del*k}
  if(S.libre>0)S.reste=max(S.reste,.6);else if(S.X-S.x0>3){gene(S,o,o.az+S.biais,obstacles(S));S.mal=S.cache>.42?S.mal+d9:max(0,S.mal-d9);if(S.mal>.7)S.reste=0}
  const az=o.az+S.biais+S.daz,q=tenir(o,az,S.del,prises(S,o,-1)),v=S.vue9??={};if((o.fin||q.manque>.6&&!o.L.some(x=>vaVers(S,x[0])))&&S.libre<=0&&S.X-S.x0>1.4)S.reste=0
  if(neuf)Object.assign(v,q);else{const k=1-Math.exp(-d9*6);for(const n of ['cx','cy','cz','D','el'])v[n]=mix(v[n],q[n],k)}
  const r9=v.D*cos(v.el);let x=v.cx+sin(az)*r9,y=v.cy+v.D*sin(v.el),z=v.cz+cos(az)*r9;{const r=hypot(x,z);if(r>19){x*=19/r;z*=19/r}}y=max(y,level(x,z)+.42)
  S.azcam=az-S.daz;camera.position.set(x,y,z);camera.lookAt(v.cx,v.cy,v.cz);let f=o.f||38
  if(terrasses?.cercles)terrasses.cercles.visible=false;cernes(false)
  const V9=S.depart;S.k=min(1,S.k+d9/1.5);if(V9){const k=ease(clamp((S.X-S.x0)/1.5));v1.copy(camera.position);q9.copy(camera.quaternion);camera.position.copy(V9.p).lerp(v1,k);camera.quaternion.copy(V9.q).slerp(q9,k);f=mix(V9.f,f,k);if(k>=1)S.depart=null}
  if(apparat.tremble>.02&&!(typeof gentle!=='undefined'&&gentle)){const k=(apparat.tremble||0)*.05;camera.position.x+=sin(S.X*61)*k;camera.position.y+=sin(S.X*47)*k;apparat.tremble=(apparat.tremble||0)*Math.exp(-d9*7)}
  if(abs(camera.fov-f)>.01)camera.fov=f;const k9=ease(S.k);camera.setViewOffset(bord.W,bord.H,bord.x*k9,bord.y*k9,bord.W,bord.H)
 }
 const q9=new T.Quaternion()
 {const c0=fight.cadre;fight.cadre=()=>{if(E.en&&!roam.active){voir();return}c0?.()}}
 {const d0=fight.degage;fight.degage=(tx,tz)=>{if(E.en&&!roam.active){for(const w of walls)w.visible=true;return}d0?.(tx,tz)}}
 let dessin=0;fight.saute=now=>{const S=E.en;if(!S||roam.active)return false;if(document.hidden)return true;if(S.oisif>E.calme){if(now-dessin<30)return true;if(typeof pace==='object')pace.last=0}dessin=now;return false}
 document.addEventListener('pointerdown',()=>{if(E.en)E.en.oisif=0},{capture:true,passive:true})
 const groupe=S=>{const L=[[S.g]],p=S.lui||S.p;for(const q of S.C.amis)if(loin(q,S.g)<3.8)L.push([q]);if(p!==S.g&&present9(p)&&loin(p,S.g)<5.4)L.push([p]);return L}
 const cap9=(S,p)=>{const m=S.caps??=new Map();if(m.plan!==S.plan){m.clear();m.plan=S.plan}let h=m.get(p);if(h===undefined)m.set(p,h=p.h);return h}
 const V11={
  large:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??-.3,o.a1??.4,u),D:mix(o.D??5.4,o.D1??4.8,u),y:mix(o.y??1.9,o.y1??1.5,u),vise:o.vise??.95,f:o.f??40}),
  heros:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:o.tous?[[p],...S.C.amis.filter(q=>loin(q,p)<3.8).map(q=>[q])]:[[p]],az:(o.fixe?S.cap:cap9(S,p)+PI)+mix(o.a0??-.55,o.a1??.25,u),D:mix(o.D??3.9,o.D1??3.5,u),y:o.y??.62,vise:o.vise??1.36,f:o.f??40}},
  visage:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p,'buste']],az:cap9(S,p)+PI+mix(o.a0??.5,o.a1??.15,u),D:mix(o.D??2.7,o.D1??2.4,u),y:o.y??1.6,vise:o.vise??1.42,f:o.f??36}},
  bas:(o={})=>(S,u)=>{const p=o.de?.(S)||S.p;return {L:[[p]],az:cap9(S,p)+PI+mix(o.a0??-.6,o.a1??.1,u),D:mix(o.D??3.6,o.D1??3.2,u),y:o.y??1.15,vise:o.vise??.74,f:o.f??38}},
  dos:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p]],dos:1,az:cap9(S,p)+mix(o.a0??-.5,o.a1??.2,u),D:mix(o.D??4.2,o.D1??3.8,u),y:o.y??1.9,vise:o.vise??1.5,f:o.f??46}},
  haut:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??.6,o.a1??-.2,u),D:mix(o.D??7.6,o.D1??6.2,u),y:mix(o.y??5,o.y1??2.6,u),vise:.8,f:o.f??40})}
 E.outils={poserEcu,auSol,debout,deposer,face,marcher,plat,place,jouer,lacher,plans:V11,lancerCasquettes,mesurer,present9}
}
//@@ actes.js
'use strict'
{
 const E=epilogue,{auSol,debout,deposer,face,marcher,plat,place,jouer,lacher,plans:Vu}=E.outils,{film,etape,alea,secousse,boum,clameur,poussiere,onde,bout}=apparat.outils
 const {repere,ici,vers,tourne,duCorps,bascule,cote9:cote11,cloche}=empoigne.outils,P=agonie.poses,A9=E.actes,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),e1=new T.Euler(),riche=!R.software
 const nuage=(p,n=6,v=1.4,s=.3)=>poussiere(p.x,p.z,{n,v,taille:s,force:.5,haut:.5,rayon:.3})
 const tete=(o,x,y,z)=>o.h.setFromEuler(e1.set(x,y,z,'XYZ')),regard=(p,q,m=.9)=>clamp(angleDiff(angle(p,q),p.h),-m,m)
 const assise=(p,o,{y=.25,z=.14,rx=-.16,ry=0,rz=0}={})=>{repere(p,p.h);ici(o.b,0,y,z);tourne(o.q,rx,ry,rz);o.k.copy(o.q)}
 const hauts=(o,dx=.27,dz=-.40,k=.04)=>{for(const i of [0,1]){const s=cote11(i);ici(o.P[i],s*dx,.151,dz-(i?k:0));vers(o.G[i],s*.25,1,-.35);tourne(o.F[i],.05,-s*.22,0)}}
 const tailleur=(o,b=0)=>{for(const i of [0,1]){const s=cote11(i);ici(o.P[i],-s*.13,.16,-.26-(i?.12:0));vers(o.G[i],s,.30,-.55);tourne(o.F[i],-.15-(i?b:0),s*1.1,0)}}
 P.tetemains=(p,o,A)=>{const x=A.t,w=.09*sin(x*1.6),R1=p.head.visible?.545:.445;assise(p,o,{z:.12,rx:-.22-.04*sin(x*1.1),rz:w*.5});tete(o,-.20+.05*sin(x*2.3),.15*sin(x*.8),w);hauts(o)
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;duCorps(o.M[i],o,s*R1,.95+.02*sin(x*3+i*2),-.14);o.C[i].set(s*.8,-.4,-.6).applyQuaternion(o.q)}}
 P.moue=(p,o,A)=>{const x=A.t,k=x%6.4,q=other(p),G=carrure(p),vu=cloche(k,3.1,3.35,4.3,4.5),cote=A.graine>4.5?1:-1,w=regard(p,q),souffle=.02*sin(x*2.4);assise(p,o,{y:.245,z:.10,rx:.03-souffle,ry:cote*.10,rz:.02*cote})
  tete(o,.16-.14*vu,mix(-(Math.sign(w)||cote)*.66,w*.85,vu),.05*cote);tailleur(o,.35*max(0,sin(x*9))*(k<2.6?1:0))
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;duCorps(o.M[i],o,-s*.19,.27+(i?.09:0)+souffle,-(G.c+(i?.17:.09)));o.C[i].set(s*.95,-.42,-.05).applyQuaternion(o.q)}}
 P.applaudit=(p,o,A)=>{const x=A.t,q=other(p),G=carrure(p),k=x%5.2,tape=cloche(k,.1,.5,4,4.5),f=abs(sin(x*6.6));assise(p,o,{z:.12,rx:-.02-.02*sin(x*2.2)});tete(o,.16+.03*sin(x*6.6)*tape,regard(p,q),.05*sin(x*1.7));hauts(o,.28,-.42)
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;duCorps(v1,o,s*(.045+.17*f),.48,-(G.c+.24));duCorps(v2,o,s*.34,-.02,-.42);o.M[i].copy(v2).lerp(v1,tape);o.C[i].set(s*.9,-.5,.1).applyQuaternion(o.q)}}
 P.tend=(p,o,A)=>{const x=A.t,q=other(p),s9=A.cotemain??1;assise(p,o,{z:.16,rx:.06});tete(o,.24,regard(p,q),0);hauts(o,.27,-.36)
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;if(s===s9){if(A.vise)o.M[i].copy(A.vise);else duCorps(o.M[i],o,s*.24,.86+.03*sin(x*3),-.52);o.C[i].set(s*.8,-.6,-.2).applyQuaternion(o.q)}else{ici(o.M[i],s*.56,.12,.52);o.C[i].set(s*.8,-.1,.8).applyQuaternion(o.q)}}}
 P.poings=(p,o,A)=>{const x=(A.phase9=A.t*5.6),a9=max(0,sin(x)),b9=max(0,-sin(x));repere(p,p.h);ici(o.b,0,.47,.16);tourne(o.q,-.86+.10*max(a9,b9),.15*sin(x),0);tourne(o.k,-.32,0,0);tete(o,.20+.10*sin(x*.5),.10*sin(x*.7),.16*sin(x*.5))
  for(const i of [0,1]){const s=cote11(i),h=i?b9:a9;ici(o.P[i],s*.25,.16,.40);vers(o.G[i],s*.28,-.3,-1);tourne(o.F[i],-2.2,-s*.14,0);if(p.hands[i].perdu)continue;ici(o.M[i],s*.33,.125+.60*h,-.66+.12*h);o.C[i].set(s*.9,.25,.5).applyQuaternion(o.q)}}
 P.civiere=(p,o,A)=>{const x=A.t,G=carrure(p),s9=A.cotemain??1,k=cloche(x%6.5,.9,1.4,4.6,5.3),b=.012*sin(x*9);repere(p,p.h);ici(o.b,0,G.d+.03+b,.02);tourne(o.q,bascule(p)-.10,0,.02*sin(x*2.1));o.k.copy(o.q);tete(o,-.16-.16*k,s9*(.12+.28*k),.06*sin(x*1.3))
  for(const i of [0,1]){const s=cote11(i);ici(o.P[i],s*.23,.20+b,-.62);vers(o.G[i],s*.3,1,0);tourne(o.F[i],.75,-s*.35,0);if(p.hands[i].perdu)continue
   if(s===s9){duCorps(v1,o,s*.46,.05,-.12);duCorps(v2,o,s*(.52+.07*sin(x*7)),.68,-.62);o.M[i].copy(v1).lerp(v2,k)}else ici(o.M[i],s*.74,-.06+.02*sin(x*4),.36);o.C[i].set(s*.8,-.4,.3).applyQuaternion(o.q)}}
 P.panier=(p,o,A)=>{const x=A.t,b=.018*abs(sin(x*7)),q=other(p),k=cloche(x%5.6,.8,1.2,3.6,4.2),n=!!A.tronc;repere(p,p.h);ici(o.b,0,(n?.30:.42)+b,.10);tourne(o.q,.20+.03*sin(x*3.5),0,.04*sin(x*3.1));o.k.copy(o.q);tete(o,-.12,.25*sin(x*.9),.05*sin(x*3.1))
  for(const i of [0,1]){const s=cote11(i);if(n)duCorps(o.P[i],o,s*.2,-.4,0);else ici(o.P[i],s*.24,.50+.06*sin(x*7+i*2),-.56);vers(o.G[i],s*.2,1,-.2);tourne(o.F[i],.5,-s*.3,0);if(p.hands[i].perdu)continue
   ici(v1,s*.54,.42+b,-.02);if(i){duCorps(v2,o,s*(.62+.10*sin(x*8)),1.0,-.24);v1.lerp(v2,k)}o.M[i].copy(v1);o.C[i].set(s*.95,-.2,.3).applyQuaternion(o.q)}}
 P.epuise=(p,o,A)=>{const x=A.t,r=sin(x*(3.4-min(1.6,x*.12)));assise(p,o,{y:.25,z:.10,rx:.34+.05*r});tete(o,-.02+.07*r,.28*sin(x*.45),.05*sin(x*.6));for(const i of [0,1]){const s=cote11(i);ici(o.P[i],s*.25,i?.17:.151,i?-.60:-.42);vers(o.G[i],s*.25,1,-.2);tourne(o.F[i],i?.75:.05,-s*.35,0);if(p.hands[i].perdu)continue;ici(o.M[i],s*.54,.12,.56);o.C[i].set(s*.6,-.1,1).applyQuaternion(o.q)}}
 const saut=(p,x,t0,h=.4,T0=.46)=>{const u=(x-t0)/T0;if(u<0||u>1)return 0;return h*4*u*(1-u)}
 const haut=(p,...S)=>{p.floor=level(p.x,p.z)+S.reduce((a,b)=>a+b,0)}
 const FL={
  leve:film([0,{w:0}],[.3,{a:[-.34,.26,-.42],b:[.6,-.08,-.2],l:[-.6,-.1],c:{rx:-.22,bas:.12,tx:-.1}}],[.6,{v:1,a:[-.74,1.02,-.1],b:[.60,1.08,-.16],l:[-.04,1.42],c:{rx:.14,bas:0,tx:.18}}],[3,{}],[3.6,{a:[-.6,.06,-.3],b:[.56,.1,-.32],l:[-.4,.5],c:{rx:0,tx:0}}],[4,{w:0}]),
  cote:film([0,{w:.6,a:[-.6,.06,-.3],b:[.6,.06,-.3],l:[-.5,.3]}],[.42,{w:1,v:1,a:[-.74,1.0,-.12],b:[.62,1.06,-.16],l:[-.05,1.42],c:{rx:.13,tx:.18}}],[1.55,{}],[2.0,{a:[-.30,.30,-.48],b:[.80,.24,-.06],l:[-1.2,.35],c:{rx:-.30,tx:-.18,bas:.05}}],[2.7,{a:[-.6,.06,-.3],b:[.6,.06,-.3],l:[-.5,.3],c:{rx:0,tx:0,bas:0}}]),
  souffle:film([0,{w:0}],[.5,{a:[-.29,-.05,-.47],b:[.31,-.05,-.47],l:[-1.0,-.45],c:{rx:-.60,bas:.13,tx:.10}}],[9,{}]),
  front:film([0,{w:1,a:[-.29,-.05,-.47],b:[.31,-.05,-.47],l:[-1.0,-.45],c:{rx:-.60,bas:.13,tx:.10}}],[.55,{a:[.14,1.0,-.50],b:[.56,.02,-.24],l:[-.7,-.1],c:{rx:.02,bas:0,tx:.05}}],[1.05,{a:[-.36,1.0,-.46]}],[1.25,{v:1,a:[-.80,.36,-.36],c:{tx:.2,rx:.1}}],[2.4,{}],[2.8,{a:[-.6,.06,-.3],c:{tx:0,rx:0}}]),
  repos:film([0,{w:0}],[.6,{a:[-.62,-.03,-.16],b:[.47,.32,-.34],l:[-.35,1.92],c:{rx:.04,tx:.04,rz:.03}}],[3.0,{c:{ty:-.35}}],[3.4,{c:{ty:.1}}],[3.8,{v:1,a:[-.80,.96,-.14],c:{tx:.12,ty:.3}}],[5.3,{}],[5.9,{a:[-.62,-.03,-.16],c:{ty:-.15,tx:.04}}],[7.4,{c:{ty:0}}]),
  poussiere:film([0,{w:0}],[.5,{a:[.20,.60,-.40],b:[.52,.20,-.34],l:[-.35,1.92],c:{ry:.10,tx:-.06,ty:-.50,tz:-.10}}],[1.9,{}],[2.3,{a:[-.18,.66,-.58],c:{ry:0,tx:-.16,ty:.18,tz:.05}}],[3.3,{}],[3.7,{a:[-.70,.18,-.30],c:{tx:.10,ty:0,tz:0,rz:.02}}],[4.2,{}]),
  reverence:film([0,{w:0}],[.4,{a:[-.80,.5,-.2],b:[.72,.44,-.24],l:[-.9,.9],c:{rx:.10,tx:.1}}],[1.0,{a:[.06,.20,-.50],b:[.90,.34,.04],l:[-1.5,.45],c:{rx:-.58,tx:-.28,bas:.12},s:[-.02,.14,.04,-.22]}],[2.0,{}],[2.6,{a:[-.62,-.03,-.16],b:[.56,.1,-.3],l:[-.5,.4],c:{rx:0,tx:0,bas:0},s:[0,0,0,0]}],[3,{w:0}]),
  masse:film([0,{w:0}],[.75,{a:[-.10,1.14,-.10],b:[.17,1.18,-.06],l:[0,2.0],c:{rx:.22,tx:.1,bas:-.02}}],[.95,{v:1,a:[-.08,.04,-.74],b:[.13,.0,-.66],l:[0,-.60],c:{rx:-.52,bas:.24,tx:.26},s:[0,.12,0,-.2]}],[1.45,{}],[2.1,{a:[-.6,.06,-.3],b:[.56,.1,-.32],l:[-.4,.5],c:{rx:0,bas:0,tx:.05},s:[0,0,0,0]}]),
  accoude:film([0,{w:0}],[.7,{a:[-.07,.46,-.60],b:[.07,.38,-.62],l:[0,-1.40],c:{rx:-.10,tx:.10}}],[9,{}]),
  tendre:film([0,{w:0}],[.5,{a:[-.20,-.02,-.86],b:[.62,.0,-.2],l:[-.9,.2],c:{rx:-.36,bas:.10,tx:.12}}],[9,{}]),
  caresse:film([0,{w:0}],[.45,{a:[-.30,.06,-.66],b:[.60,.10,-.22],l:[-.9,.4],c:{bas:.24,rx:-.36,tx:.12}}],[9,{}]),
  tape:film([0,{w:0}],[.4,{a:[-.70,.60,-.14],b:[.6,.04,-.2],l:[-.8,.3],c:{ry:.14,tx:.06,ty:.4}}],[9,{}]),
  brandir:film([0,{w:0}],[.5,{b:[.30,1.16,-.34],a:[-.56,.10,-.30],l:[.0,1.36],c:{rx:.12,tx:.2}}],[9,{}]),
  biceps:film([0,{w:0}],[.35,{a:[-.60,.10,-.36],b:[.60,.10,-.36],c:{rx:-.16,bas:.08}}],[.62,{v:1,a:[-.74,.84,-.02],b:[.74,.84,-.02],l:[-.9,1.2],c:{rx:.10,bas:0,tx:.12}}],[9,{}])}
 const vif=(p,m)=>{p.mine9=m}
 Object.assign(A9,{
  repos:{pas(S,p,x){const c=x<.6?x:.6+(x-.6)%6.8,m=jouer(p,FL.repos,c),w=p.gaucher?'b':'a';if(c>3.7&&c<5.5)m[w][0]+=sin(x*11)*.12*(p.gaucher?1:-1);vif(p,c>3.4&&c<5.8?'rire':'sourire')}},
  leve:{pas(S,p,x,d,A,une){const m=jouer(p,FL.leve,x);haut(p,saut(p,x,.95,.34),saut(p,x,1.6,.42));m.a[1]+=.05*sin(x*13)*(x>.7&&x<3);une('cri',.6,()=>{cheer(1.1);clameur(1.3)});for(const k of [1.41,2.06])une('p'+k,k,()=>{nuage(p,7);foley(420,120,.14,.18)});vif(p,'rire')},fin:p=>haut(p)},
  quatre:{debut(S,p,A){A.h=p===S.g?S.face():p.h},pas(S,p,x,d,A,une){const i=min(3,floor(x/2.7)),c=x-i*2.7;face(p,A.h+i*PI/2,d,5.5);const m=jouer(p,FL.cote,min(c,2.69));if(c>.45&&c<1.6){const k=sin(x*12)*.10,w=p.gaucher?'b':'a';m[w][0]+=k}une('c'+i,i*2.7+.4,()=>{const h=p.h;roar.from=atan2(-sin(h),-cos(h));roar.at=t;roar.value=1.4;clameur(1.4);cheer(.9);if(i===1){tribunes.ola.prete=0;tribunes.lancerOla?.()}fumees.fleurs?.(p.x-3*sin(h),p.z-3*cos(h),{n:16,duree:1,rayon:1.6})});vif(p,c>.3&&c<1.7?'rire':'sourire')}},
  souffle:{libre:1,pas(S,p,x,d,A,une){const r=sin(x*(7.6-min(2.6,x*.6))),m=jouer(p,FL.souffle,x);m.rx+=.06*r;m.py-=.012*r;m.tx+=.10*r;for(let i=0;i<5;i++)une('s'+i,.7+i*.82,()=>{foley(900,420,.26,.05);if(p.face.visible)fumees.poussiere?.(p.x-.62*sin(p.h),p.floor+1.15,p.z-.62*cos(p.h),{n:1,h:p.h+PI,v:.7,taille:.14,force:.26,haut:.1,vie:.6})});vif(p,'halete')}},
  front:{libre:1,pas(S,p,x,d,A,une){jouer(p,FL.front,x);une('goutte',1.2,()=>{const g=apparat.outils.grains;for(let i=0;i<7;i++)g.jette(3,p.x-.5*sin(p.h)-.4*cos(p.h),p.floor+1.7,p.z-.5*cos(p.h)+.4*sin(p.h),-cos(p.h)*alea(.6,1.8),alea(.6,1.7),sin(p.h)*alea(.6,1.8),alea(.02,.035),alea(.4,.7),0xcfe6ff)});vif(p,x>1.1?'rire':'epuise')}},
  poussiere:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.poussiere,x),w=p.gaucher?'b':'a',f=p.gaucher?-1:1;if(x>.5&&x<1.9){const k=sin((x-.5)*13);m[w][0]+=f*.09*k;m[w][1]+=.03*k}for(let i=0;i<3;i++)une('e'+i,.62+i*.46,()=>{const c=cos(p.h),n=sin(p.h),X=p.x+.44*c*f-.1*n,Z=p.z-.44*n*f-.1*c;fumees.poussiere?.(X,p.floor+1.22,Z,{n:3,h:p.h-PI/2*f,v:.8,taille:.16,force:.5,haut:.2,vie:.7});foley(2300,1200,.05,.07)});vif(p,x>2.1?'calme':'sourire')}},
  reverence:{pas(S,p,x,d,A,une){jouer(p,FL.reverence,x);une('b',.95,()=>{cheer(.7);clameur(1.2)});vif(p,'sourire')}},
  danse:{libre:1,debut(S,p,A){A.h=p.h},pas(S,p,x,d,A,une){
   const b=x/.5,s=sin(PI*b),k=min(1,x*3),r=abs(cos(PI*b)),m=jouer(p,FL.repos,.6);p.h=A.h+.42*sin(x*.9)*k;Object.assign(m,{px:.08*s*k,rz:(p.gaucher?-1:1)*0+.12*s*k,ry:.24*s*k,rx:.02,bas:.09*r*k,tx:.10,ty:0,tz:-.12*s*k});m.a=[-.64,.42+.40*s,-.36];m.b=[.64,.42-.40*s,-.36];if(p.point)p.point=[-.2,1.05-.35*s];m.s=[0,.10*max(0,s),0,.10*max(0,-s)]
   haut(p,.05*r*k);if(floor(b)!==A.n){A.n=floor(b);if(A.n%2)foley(520,200,.06,.09)}vif(p,'rire')},fin:p=>haut(p)},
  boxe:{libre:1,debut(S,p,A){A.h=p.h},pas(S,p,x,d,A,une){
   const T0=2.6,c=x%T0,n=floor(x/T0),g=n%2?1:0,m=jouer(p,FL.repos,.6),coup=(k,l=.24)=>{const u=(c-k)/l;return u<0||u>1?0:sin(PI*u)**.7},j=coup(.42),r=coup(.72),l=coup(1.02,.27),u9=coup(1.5,.46),bal=sin(x*9.4),pas9=abs(sin(x*9.4*.5));p.h=A.h+.10*sin(x*1.3)
   let L=[-.27,.56,-.50],B=[.27,.50,-.44],f=(H,k,X)=>H.map((v,i)=>mix(v,X[i],k));L=f(L,j,[-.08,.58,-1.04]);B=f(B,r,[.06,.58,-1.06]);L=f(L,l,[.30,.60,-.80]);B=f(B,u9,[.10,1.12,-.66]);m.a=g?[-B[0],B[1],B[2]]:L;m.b=g?[-L[0],L[1],L[2]]:B;const s=g?-1:1
   Object.assign(m,{px:.05*bal,rz:.03*bal,rx:-.10+.16*u9,ry:s*(-.28*j+.42*r-.46*l+.30*u9),bas:.10+.04*pas9-.12*u9,tx:.08,ty:s*-.2*(r-l)});m.s=[0,.10+.10*r,0,-.10-.06*j];haut(p,.05*pas9,.26*u9)
   for(const [k,t9] of [['j',.42],['r',.72],['l',1.02],['u',1.5]])une(k+n,n*T0+t9,()=>{foley(1900,300,.09,.16);if(k==='u'){cheer(.5);clameur(1.1);nuage(p,5)}});vif(p,u9>.3?'dents':'furieux')},fin:p=>haut(p)},
  biceps:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.biceps,min(x,8)),k=x>.7?abs(sin((x-.7)*3.2)):0;for(const w of ['a','b']){m[w][1]-=.10*k;m[w][0]*=1-.08*k}m.ry=.18*sin(x*1.6);m.ty=.4*sin(x*1.6);une('b',.62,()=>{cheer(.8);clameur(1.2)});vif(p,'dents')}},
  masse:{libre:1,pas(S,p,x,d,A,une){jouer(p,FL.masse,x);const n=()=>{const o=[p.x-1.15*sin(p.h),p.z-1.15*cos(p.h)];boum(54,.6,.8);boum(108,.3,.3);foley(260,60,.6,.5);secousse(2);onde(...o,3.4,.9);onde(...o,1.7,.8);poussiere(...o,{n:22,v:3.8,taille:.5,force:.7,haut:.9,rayon:.4,vie:1.2});cheer(1.2);clameur(1.5);Object.assign(cohue.saut,{t,f:1,h:p.h+PI,k:0});for(const q of fighters)if(q!==p&&!q.absent)S.bonds.push({p:q,t:S.X+.04+dist(p,q)*.05,h:.34,T:.42})};une('coup',.95,n);vif(p,x<.95?'dents':'rire')}},
  accoude:{libre:1,pas(S,p,x){const m=jouer(p,FL.accoude,x),r=sin(x*2.6);m.rx-=.02*r;m.py+=.008*r;m.ty=.35*sin(x*.7);vif(p,x%6<3?'sourire':'rire')}},
  genou:{debut(S,p,A){const a9=auSol(p,'genoux',.6);a9.res=0;S.une('genou'+S.X,0,()=>nuage(p,6))},pas(S,p,x,d){p.agonie&&(p.agonie.graine=1.2);vif(p,'dort')},fin:debout},
  epuise:{debut(S,p,A){deposer(p);auSol(p,'epuise',.55)},pas(S,p,x,d,A,une){une('poum',.34,()=>{nuage(p,9);foley(300,80,.2,.3);tone(104,60,.18,'triangle',.18)});vif(p,x%7<3.4?'halete':'rire')},fin:debout},
  caresse:{libre:1,pas(S,p,x){const m=jouer(p,FL.caresse,x),q=pals.get(p);if(q)face(p,angle(p,q),.016,5);const w=p.gaucher?'b':'a';m[w][0]+=.10*sin(x*6);m[w][2]+=.05*cos(x*6);vif(p,'rire')}},
  tendre:{libre:1,pas(S,p,x){jouer(p,FL.tendre,x);vif(p,'sourire')}},
  brandir:{pas(S,p,x,d,A,une){const m=jouer(p,FL.brandir,x);haut(p,saut(p,x,1.2,.3),saut(p,x,1.9,.36),saut(p,x,4.2,.3));m.b[1]+=.04*sin(x*9);une('cri',.55,()=>{cheer(1.2);clameur(1.4)});vif(p,'rire')},fin:p=>haut(p)},
  tape:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.tape,x),k=max(0,sin(x*7.5)),w=p.gaucher?'b':'a';m[w][2]-=.16*k;m[w][1]+=.05*k;for(let i=0;i<4;i++)une('t'+i,.62+i*.84,()=>{foley(700,260,.07,.16);fight.clink?.(.35,'plaque')});vif(p,'rire')}},
  attend:{pas(S,p,x){vif(p,'calme')}},
  couche:{pas(S,p,x){vif(p,x<.8?'ko':'sonne')}},
  tete:{debut(S,p,A,s){if(p.k!=='agonie'||!/tetemains|moue|applaudit|assis/.test(p.agonie?.pose)){deposer(p);oter(S,p);A.neuf=1;auSol(p,'assis',.7)}else auSol(p,'tetemains',.6);p.sonne=max(p.sonne||0,t+6)},pas(S,p,x,d,A,une){if(A.neuf)une('mains',.85,()=>{auSol(p,'tetemains',.55);foley(500,200,.1,.1)});p.sonne=max(p.sonne,x<7?t+.4:0);vif(p,x<3.6?'sonne':'triste')}},
  moue:{debut(S,p){deposer(p);oter(S,p);auSol(p,'moue',.7);p.sonne=0},pas(S,p,x,d,A,une){vif(p,(x%6.4)>3.2&&x%6.4<4.4?'triste':'furieux');for(let i=0;i<4;i++)une('h'+i,4.45+i*6.4,()=>{foley(260,130,.16,.09);tone(190,130,.16,'triangle',.05)})}},
  applaudit:{debut(S,p){deposer(p);oter(S,p);auSol(p,'applaudit',.6);p.sonne=0},pas(S,p,x,d,A){vif(p,'sourire');if((A.c=(A.c||0)-d)<0&&x%5.2<4&&x>.5){A.c=.476;foley(1900,900,.03,.08)}}},
  poings:{debut(S,p){deposer(p);oter(S,p);auSol(p,'poings',.6)},pas(S,p,x,d,A){vif(p,'furieux');const k=floor(x*5.6/PI);if(k!==A.k&&x>.5){A.k=k;const s=k%2?1:-1,X=p.x-.66*sin(p.h)+s*.33*cos(p.h),Z=p.z-.66*cos(p.h)-s*.33*sin(p.h);poussiere(X,Z,{n:4,v:1.2,taille:.24,force:.55,haut:.5});foley(300,80,.12,.22);tone(96,50,.12,'triangle',.12)}}}
 })
 for(const k in A9)A9[k].nom=k
 function oter(S,p){
  if(p.outfit!=='armure'||!p.head.visible||p.nue9)return;const g=new T.Group(),m1=new T.Matrix4();p.head.updateWorldMatrix(true,true);const inv=p.head.matrixWorld.clone().invert(),h=p.worn?.heaume?.m?.geometry;h?.boundingBox||h?.computeBoundingBox()
  p.head.traverse(o=>{if(!o.isMesh||o===p.eyes)return;for(let q=o;q&&q!==p.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=true;g.add(m)})
  const b9=h?.boundingBox,half=b9?[(b9.max.x-b9.min.x)/2,(b9.max.y-b9.min.y)/2,(b9.max.z-b9.min.z)/2]:[.4,.4,.4];world.add(g);p.head.getWorldPosition(v1);p.head.getWorldQuaternion(q1);v1.y+=.12
  const bas9=S?.p||p,c9=S?.capv??S?.cap,ou9=w=>{const x=sin(p.h+w),z=cos(p.h+w),X=p.x+x*2.3-bas9.x,Z=p.z+z*2.3-bas9.z,dev=c9===undefined?-1:X*sin(c9)+Z*cos(c9),cote=c9===undefined?9:abs(X*cos(c9)-Z*sin(c9));return min(2.6,hypot(X,Z))-(dev>.2&&cote<2.2?3:0)-(hypot(p.x+x*2,p.z+z*2)>18?2:0)+Math.random()*.3},w9=[1.33,-1.33,.8,-.8,2,-2].map(w=>[ou9(w),w]).sort((x,y)=>y[0]-x[0])[0][1]
  toss(g,half,v1.clone(),q1.clone(),[sin(p.h+w9)*2.16,2.2,cos(p.h+w9)*2.16],{owner:p,spin:4,quoi:'heaume'});teteNue(p,true);p.aPeindre=true;S.nus?.push(p);fight.remue?.('eclat',p)||foley(1300,420,.14,.2)
 }
 E.oter=oter
 const but=(S,p,x,z,h,v=1.9)=>S.buts.set(p,{x,z,h,v})
 Object.assign(A9,{
  va:{pas(S,p,x,d,A){const b=S.buts.get(p);vif(p,'sourire');if(!b)return true;if(!A.la){A.la=marcher(p,b.x,b.z,b.v,d);if(x>7)A.la=true;return false}return b.h===undefined||face(p,b.h??S.face(),d,8)<.12}},
  depit:{pas(S,p,x,d,A,une){const m=jouer(p,FL.repos,.01),k=min(1,x*2),c=x%5,pied=cloche(c,2.2,2.5,2.6,3);Object.assign(m,{w:k,rx:-.14*k,tx:-.30*k,py:-.04*k,ty:.3*sin(x*.7)*k,rz:.03*sin(x*.9)});m.a=[-.50,-.16,-.22];m.b=[.50,-.16,-.24];p.pose=(A1,B1)=>{A1.lerp(v1.set(...m.a),k);B1.lerp(v2.set(...m.b),k)};p.point=[-.6,-.5];m.s=[0,0,0,.34*pied];if(c>2.45&&!A.n){A.n=1;poussiere(p.x-.6*sin(p.h),p.z-.6*cos(p.h),{n:5,h:p.h+PI,v:1.6,taille:.2,force:.5,haut:.3});foley(700,260,.14,.1)}if(c<1)A.n=0;vif(p,'triste')}},
  siffle:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.repos,min(.6,x));m.a=[mix(-.62,-.16,min(1,x*4)),mix(-.03,.80,min(1,x*4)),-.50];une('s',.4,()=>{tone(1400,2100,.16,'sine',.06);later(()=>tone(1700,2400,.2,'sine',.06),190)});vif(p,'surpris')}}
 })
 for(const k in A9)A9[k].nom=k
 const vaincu=(S,humeur='moue')=>{
  const C=S.C,p=S.p;if(C.debout)return S.role(p,[['depit',99]]);if(C.tronc||p.sanstete11)return S.role(p,[['couche',99]])
  const L={bon:[['couche',1.5],['tete',5.5],['applaudit',7.5],['tete',5],['moue',9]],moue:[['couche',1.3],['tete',5.5],['moue',12.5],['tete',6]],sonne:[['couche',2.4],['tete',9],['moue',9],['applaudit',7]]}[humeur];S.role(p,C.bras<2?L.filter(x=>x[0]!=='applaudit'):L,2)}
 E.vaincu=vaincu
 const ecart=(S,r=1.5)=>{const g=S.g,h=angle(g,S.p)+PI,L=dist(g,S.p),o=L>2.9?null:place(g,h,min(r,3.2-L));if(o&&hypot(o.x-g.x,o.z-g.z)>.3)but(S,g,o.x,o.z,null);else but(S,g,g.x,g.z,null)}
 const N9=E.scenes
 Object.assign(N9,{
  quatre:{pour:'v',toujours:1,titre:'Toute l\u2019arène est debout',quand:()=>1,debut(S){ecart(S);S.role(S.g,[['va',5],['quatre',10.8],['danse',7],['repos',99]]);vaincu(S,'moue')},
   plans:[[6,Vu.large()],[5.5,Vu.heros({fixe:1,a0:PI-.6,a1:PI+.25})],[5.6,Vu.dos()],[5.5,Vu.bas()],[6.5,Vu.haut()],[5.5,Vu.visage()]],boucle:4},
  justesse:{pour:'v',titre:'De justesse !',quand:C=>C.juste?6:0,debut(S){but(S,S.g,S.g.x,S.g.z,null);S.role(S.g,[['va',2],['souffle',4.6],['front',2.8],['leve',3.6],['epuise',99]]);S.pal=S.C.ami?S.g:null;vaincu(S,'bon')},
   plans:[[5.2,Vu.visage({D:4.4,D1:3.7,a0:.6,a1:.15,vise:1.02,y:.95})],[5.6,Vu.large({a0:.3,a1:-.3})],[5.5,Vu.bas()],[6,Vu.heros({fixe:1,vise:.95,y:.7})],[6.5,Vu.haut()],[6,Vu.large()]],boucle:4},
  net:{pour:'v',titre:'Sans une égratignure',quand:C=>C.net?6:0,debut(S){ecart(S,1.2);S.role(S.g,[['va',4],['poussiere',4.2],['reverence',3],['repos',7.4],['danse',6],['repos',99]]);vaincu(S,'moue')},
   plans:[[5.6,Vu.visage({D:3.4,D1:2.7,a0:-.6,a1:.1,vise:1.2,y:1.35})],[5.5,Vu.large()],[5.5,Vu.bas()],[6,Vu.heros({fixe:1})],[6.5,Vu.haut()],[6,Vu.dos()]],boucle:4},
  mains:{pour:'v',titre:'À mains nues !',quand:C=>C.nu&&C.mains>1?7:0,debut(S){ecart(S,1.3);S.role(S.g,[['va',4],['boxe',7.8],['biceps',4.4],['danse',6],['biceps',4.4],['repos',99]]);vaincu(S,'sonne')},
   plans:[[5.6,Vu.heros({fixe:1,a0:.7,a1:0,y:1,D:3.8})],[5.2,Vu.large()],[5,Vu.heros({a0:-.3,a1:.4,D:3.1,D1:2.8})],[5.5,Vu.bas()],[6,Vu.haut()],[6,Vu.dos()]],boucle:4},
  marteau:{pour:'v',titre:'Le marteau a parlé',quand:C=>C.marteau?5:0,debut(S){ecart(S,1.2);S.role(S.g,[['va',4],['masse',2.15],['masse',2.15],['leve',3.6],['accoude',99]]);vaincu(S,'sonne')},
   plans:[[6.2,Vu.large({D:6.2,D1:5.4,y:1.4,y1:1})],[5.2,Vu.heros({fixe:1})],[5.5,Vu.bas()],[6,Vu.haut()],[5.5,Vu.visage()],[6,Vu.large()]],boucle:4},
  preux:{pour:'v',toujours:1,titre:'Le salut des preux',quand:C=>C.lame?1.1:0,debut(S){ecart(S,1.3);S.role(S.g,[['va',4],['genou',5.6],['leve',3.8],['accoude',7],['repos',99]]);vaincu(S,'bon')},
   plans:[[6,Vu.large({a0:.35,a1:-.1,y:1.2,y1:1})],[5.5,Vu.heros({fixe:1,vise:1.1})],[5.5,Vu.dos()],[5.5,Vu.bas()],[6,Vu.haut()],[5.5,Vu.visage()]],boucle:4},
  ami:{pour:'v',titre:'Ton compagnon est fier de toi',quand:C=>C.ami&&C.g===a?2.2:0,debut(S){ecart(S,1.4);S.pal=S.g;S.role(S.g,[['va',4],['siffle',1.2],['caresse',4.6],['leve',3.6],['danse',7],['repos',99]]);vaincu(S,'moue')},
   plans:[[5.4,Vu.large()],[5.6,Vu.heros({fixe:1,D:4.1,D1:3.5,y:.9,vise:.95})],[5.5,Vu.large({a0:.5,a1:-.2})],[5.5,Vu.bas()],[6,Vu.haut()],[5.5,Vu.dos()]],boucle:4},
  sonne:{pour:'d',toujours:1,titre:'Tout tourne encore\u2026',quand:()=>1,debut(S){ecart(S,1.5);S.role(S.g,[['va',5],['quatre',10.8],['repos',99]]);S.pal=S.C.ami||a.look?.compagnon&&a.look.compagnon!=='seul'?a:null;vaincu(S,'sonne')},
   plans:[[6,Vu.bas({a0:-.7,a1:0,D:3.9,D1:3.3})],[5.5,Vu.large({k:.65})],[5.5,Vu.bas({a0:.5,a1:.1,D:2.9,D1:2.6,vise:.95})],[5.5,Vu.heros()],[6.5,Vu.haut({k:.7})],[6,Vu.large({k:.7,a0:.4,a1:-.3})]],boucle:4},
  rage:{pour:'d',titre:'Ce n\u2019est que partie remise',quand:C=>C.bras>1&&!C.tronc&&!C.debout?1:0,debut(S){ecart(S,1.5);S.role(S.g,[['va',5],['leve',3.6],['danse',7],['repos',99]]);S.role(S.p,[['couche',1.3],['poings',5.4],['moue',12.6],['tete',6]],2)},
   plans:[[6,Vu.bas({a0:.6,a1:.1,D:4,D1:3.4})],[5.5,Vu.large({k:.65})],[5.5,Vu.bas({a0:-.5,a1:0,D:3,D1:2.7,vise:.9})],[5.5,Vu.heros()],[6.5,Vu.haut({k:.7})],[6,Vu.large({k:.7,a0:.4,a1:-.3})]],boucle:4},
  egal:{pour:'n',toujours:1,titre:'Personne n\u2019a cédé',quand:()=>1,debut(S){for(const p of [S.g,S.p])S.role(p,p.k==='fall'||p.k==='agonie'?[['couche',1.4],['tete',5],['applaudit',7]]:[['attend',.7],['reverence',3],['repos',7.4],['leve',3.6]],2)},
   plans:[[6,Vu.large({k:.5})],[5.5,Vu.heros()],[5.5,Vu.haut({k:.5})],[5.5,Vu.heros({de:S=>S.p})],[6,Vu.large({k:.5,a0:.6,a1:0})]],boucle:4}
 })
 Object.assign(E.outils,{but,ecart,nuage,film:FL,assise,hauts,tete,regard})
}
//@@ valets.js
'use strict'
const valets={L:[],civiere:null,brouette:null,pret:false}
{
 const E=epilogue,Va=valets,{auSol,debout,deposer,poserEcu,face,marcher,plat,place,jouer,lacher,plans:Vu,present9,but,ecart,nuage,film:FL}=E.outils,{alea,poussiere,clameur,boum}=apparat.outils,A9=E.actes,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion()
 const TAILLE=.8,paire=S=>S.inv?[Va.L[1],Va.L[0]]:Va.L
 const specs=[{id:'valet1',skin:0xf0bf98,hair:0xc9863a,style:'meches',hat:'beret',hatColor:0xb8362c,top:0xb8362c,coupe:'tabard',c2:0xf0c04a,c3:0xfdf4e2,basque:'devant',b2:0xf0c04a,b3:0xfdf4e2,sleeves:0xfdf4e2,manche:'uni',low:0x3f5f8a,trim:0xf0c04a,belt:0x5a3a22,crane:1.1,oeil:1.12,rousseur:11,nez:[.036,.034,.045],iris:0x4a7a3a,bouche:{w:.06,dy:.02}},
  {id:'valet2',skin:0x8a5636,hair:0x2c1f20,style:'ras',hat:'bonnet',hatColor:0x2f5fa8,top:0x2f5fa8,coupe:'tabard',c2:0xf0c04a,c3:0xfdf4e2,basque:'devant',b2:0xf0c04a,b3:0xfdf4e2,sleeves:0xfdf4e2,manche:'uni',low:0x8a4a30,trim:0xf0c04a,belt:0x5a3a22,crane:1.08,oeil:1.1,nez:[.042,.036,.045],iris:0x5a3a22,bouche:{w:.054}}]
 function naitre(i){
  const M=taille7(specs[i],false),os=new Float32Array(osN*12),u=minois19.uniformes({uOs:{value:os},uFondu:{value:1}},M),g=group(world),m=M.build(g,{material:matiereHabit7(u),receive:false});m.customDepthMaterial=ombreVivante(u);m.geometry.boundingSphere.radius*=1.5
  g.scale.setScalar(TAILLE);g.visible=false;const v={g,m,os,u,P:poseNeutre(),Q:poseNeutre(),x:0,z:0,h:0,floor:0,phase:i*2,pas:0,vit:0,clin:2+i,haut:0,carry:true};charpente(v.P,os);Va.L[i]=v
 }
 function civiere(){
  const M=new Mason(),G9=grain,bois=0x8a5a34,L0=1.02,X=.39
  for(const s of [-1,1]){M.cyl(s*X,0,0,.030,.030,3.0,bois,G9.bois,9,{rx:PI/2});for(const z of [-1.5,1.5])M.ball(s*X,0,z,.040,.040,.05,0x6b3f24,G9.bois,8);for(const z of [-1.27,1.27])M.cyl(s*X,0,z,.037,.037,.24,0x5a2f22,G9.toile,9,{rx:PI/2})}
  for(const z of [-L0,L0]){M.cyl(0,-.012,z,.022,.022,X*2,bois,G9.bois,8,{rz:PI/2})}
  const toile=(z0,z1,c)=>{const n=3,k=8,f=(u,z)=>{const x=(u*2-1)*X;return [x,-.115*(1-(u*2-1)**2)*(1-.55*(z/L0)**4)-.004,z]};for(const s of [1,-1]){M.color(c);const a0=M.n;for(let j=0;j<=n;j++)for(let i=0;i<=k;i++){const z=mix(z0,z1,j/n),p=f(i/k,z),q=f(min(1,i/k+.02),z),r=f(max(0,i/k-.02),z),nx=-(q[1]-r[1]),ny=q[0]-r[0];M.vert(p[0],p[1]-(s<0?.012:0),p[2],nx*s,ny*s,0,p[0]*1.4,p[2]*1.4,G9.toile,0,0,s<0?.7:1)}for(let j=0;j<n;j++)for(let i=0;i<k;i++){const a=a0+j*(k+1)+i,b=a+k+1;if(s>0){M.tri(a,b,a+1);M.tri(a+1,b,b+1)}else{M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}}}
  const Z=[-L0,-.82,-.66,.66,.82,L0],C9=[0xf4ead2,0xb8362c,0xf4ead2,0x2f5fa8,0xf4ead2];C9.forEach((c,i)=>toile(Z[i],Z[i+1],c))
  for(const s of [-1,1])for(let i=0;i<9;i++)M.box(s*X,.006,-.9+i*.225,.075,.05,.05,0xd9c39a,G9.toile)
  const g=group(world);M.build(g);g.visible=false;Va.civiere=g
 }
 function brouette(){
  const M=new Mason(),G9=grain,B=[0x9a6638,0x8a5a30,0xa87240],fer=0x4a4652,g=group(world),b=.33,h=.36
  for(let i=0;i<5;i++)M.box(-.30+i*.15,.44,-.04,.142,.045,1.06,B[i%3],G9.planche)
  for(const s of [-1,1]){for(let i=0;i<3;i++)M.at(s*(.40+i*.045),.50+i*.115,-.04,0,()=>M.box(0,0,0,.04,.118,1.14+i*.05,B[(i+1)%3],G9.planche),{rz:-s*.37});M.box(s*.33,.40,.42,.065,.07,2.05,0x7a4c2a,G9.bois);M.cyl(s*.33,.40,1.46,.042,.036,.22,0x5a2f22,G9.toile,9,{rx:PI/2});M.box(s*.31,.20,.36,.07,.40,.07,0x7a4c2a,G9.bois,{rx:.12});M.box(s*.31,.02,.39,.11,.04,.14,0x6b3f24,G9.bois);M.box(s*.27,.385,-.72,.055,.06,.42,0x7a4c2a,G9.bois);for(const z of [-.52,.44])M.box(s*.455,.60,z,.03,.36,.05,fer,0,{rz:-s*.37})}
  for(let i=0;i<3;i++){M.box(0,.50+i*.115,-.59-i*.03,.74+i*.09,.118,.04,B[i%3],G9.planche,{rx:.24});M.box(0,.50+i*.115,.50+i*.03,.74+i*.09,.118,.04,B[(i+2)%3],G9.planche,{rx:-.24})}
  M.build(g);const R9=new Mason(),r=.31;R9.lathe(0,0,0,[[r-.055,-.045],[r,-.045],[r+.012,-.03],[r+.012,.03],[r,.045],[r-.055,.045],[r-.055,-.045]],0x7a4c2a,G9.bois,20,{rz:PI/2});R9.lathe(0,0,0,[[r+.010,-.032],[r+.022,-.03],[r+.022,.03],[r+.010,.032]],fer,0,20,{rz:PI/2});for(let i=0;i<6;i++)R9.at(0,0,0,0,()=>R9.box(0,(r-.05)/2,0,.045,r-.05,.05,0x9a6638,G9.bois),{rx:i*PI/3});R9.cyl(0,0,0,.065,.065,.13,fer,0,12,{rz:PI/2});R9.cyl(0,0,0,.022,.022,.50,fer,0,8,{rz:PI/2})
  const roue=group(g,0,.33,-.90);R9.build(roue);g.userData.roue=roue;g.visible=false;Va.brouette=g
 }
 if(!R.software)coulisses.file.push(()=>naitre(0),()=>naitre(1),civiere,()=>{brouette();Va.pret=true})
 const Q0=poseNeutre(),lents={assis:5},AVANT=new Set(['urx','brx','trx'])
 function vivre(v,d,Q={}){
  const P=v.P;v.clin-=d;const c=v.clin<0?(v.clin<-.13?(v.clin=alea(1.6,4),0):1):0;for(const k in Q0)P[k]=mix(P[k],k==='clin'?max(c,Q.clin||0):(Q[k]===undefined?Q0[k]:AVANT.has(k)?-Q[k]:Q[k]),min(1,d*(k==='clin'?40:k[0]==='m'?13:lents[k]||9)))
  const f=v.foulee||.36;v.phase+=v.vit*d/TAILLE/(2*f)*tau;v.pas=mix(v.pas,v.vit>.08?1:0,min(1,d*10));v.floor=mix(v.floor,level(v.x,v.z),min(1,d*12));charpente(P,v.os,{phase:v.phase,pas:v.pas,foulee:f,haut:.06+.05*clamp(v.vit-1.5)});if(v.u.uVif19)minois19.vivre(v.u,P)
  v.g.position.set(v.x,v.floor+v.haut,v.z);v.g.rotation.set(0,v.h,v.roulis||0)
 }
 function aller(v,x,z,vit,d,h){
  const L=hypot(x-v.x,z-v.z);if(L<.06){v.vit=mix(v.vit,0,min(1,d*14));if(h!==undefined)v.h+=angleDiff(h,v.h)*min(1,d*9);return true}
  let X=x,Z=z;if(L>1.6){v.but9??={floor:0};Object.assign(v.but9,{x,z,floor:level(x,z)});const o=route(v,v.but9);if(o){X=o.x;Z=o.z}}
  const c=atan2(v.x-X,v.z-Z);v.h+=angleDiff(c,v.h)*min(1,d*9);v.vit=mix(v.vit,vit*(L<.7?max(.35,L/.7):1),min(1,d*7));const l=min(L,v.vit*d);v.x-=sin(c)*l;v.z-=cos(c)*l;return false
 }
 function pousser(v,x,z,vit,d){
  const L=hypot(x-v.x,z-v.z);if(L<.12){v.vit=mix(v.vit,0,min(1,d*14));return true}let X=x,Z=z;if(L>1.6){v.but9??={floor:0};Object.assign(v.but9,{x,z,floor:level(x,z)});const o=route(v,v.but9);if(o){X=o.x;Z=o.z}}
  const e=angleDiff(atan2(v.x-X,v.z-Z),v.h);v.h+=clamp(e*3,-1.7,1.7)*d;v.vit=mix(v.vit,vit*max(.34,cos(e))*(L<.9?max(.35,L/.9):1),min(1,d*5));const l=min(L,v.vit*d);v.x-=sin(v.h)*l;v.z-=cos(v.h)*l;return false
 }
 const PORTAIL=gateAngle,porte=(r,s=0)=>({x:r*sin(PORTAIL)+s*cos(PORTAIL),z:r*cos(PORTAIL)-s*sin(PORTAIL)})
 const ouvrir=(S,d,on)=>{S.porte=mix(S.porte||0,on?1:0,min(1,d*3));if(abs((S.vantail??-1)-S.porte)>.002){S.vantail=S.porte;gate=S.porte;swingGate()}}
 const bonds9=(S,X)=>{for(let i=S.vols.length-1;i>=0;i--){const o=S.vols[i],u=clamp((X-o.t)/o.T);if(X<o.t)continue;o.pas(u);if(u>=1){S.vols.splice(i,1);o.fin?.()}}}
 function sauter(S,p,ou,T0,haut,fin){const x0=p.x,z0=p.z,y0=p.floor,h0=p.h;S.vols.push({t:S.X,T:T0,pas(u){const o=ou();p.x=mix(x0,o.x,u);p.z=mix(z0,o.z,u);p.floor=mix(y0,o.y,u)+haut*4*u*(1-u);p.h=h0+angleDiff(o.h,h0)*ease(u)},fin})}
 function menerCiviere(S,d,haut){
  const [f,r]=paire(S),C=S.civ,LG=1.36;C.haut=mix(C.haut,haut,min(1,d*7));const dx=f.x-C.rx,dz=f.z-C.rz,L=hypot(dx,dz)||1,k=2*LG;if(L>k-.02||C.libre){C.rx=f.x-dx/L*k;C.rz=f.z-dz/L*k}
  C.h=atan2(C.rx-f.x,C.rz-f.z);C.x=(f.x+C.rx)/2;C.z=(f.z+C.rz)/2;r.x=C.rx;r.z=C.rz;r.h+=angleDiff(C.h,r.h)*min(1,d*12);r.vit=f.vit
  const ya=level(f.x,f.z),yb=level(r.x,r.z),g=Va.civiere,b=.012*abs(sin(f.phase))*f.pas;C.y=(ya+yb)/2+C.haut+b;g.position.set(C.x,C.y,C.z);g.rotation.set(Math.atan2(ya-yb,k),C.h,.012*sin(f.phase)*f.pas,'YXZ');return C
 }
 const poseCiv=(C,dev,bas=0)=>{const y=(C.haut+.0)/TAILLE,w=dev?-1:1;return {fixe:1,mgx:-.47,mdx:.47,mgy:y,mdy:y,mgz:w*-.04,mdz:w*-.04,cgx:-.5,cdx:.5,cgy:-.4,cdy:-.4,cgz:.7,cdz:.7,py:-.03-bas,urx:.05+bas*1.2,brx:0}}
 const surToile=S=>()=>{const C=S.civ,h=C.h+(S.inv?PI:0);return {x:C.x-.34*sin(h),z:C.z-.34*cos(h),y:C.y-.07,h}}
 function debutCiviere(S){
  S.vols=[];S.gens=Va.L;const p=S.p,g=porte(21),[f,r]=Va.L,h=atan2(g.x-p.x,g.z-p.z);S.civ={haut:.42,x:0,z:0,rx:0,rz:0,h:0,y:0};S.objets.push(Va.civiere,f.g,r.g)
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1),X=p.x+sin(h)*L,Z=p.z+cos(h)*L;Object.assign(f,{x:X,z:Z,h:atan2(sin(h),cos(h)),vit:3,pas:1,floor:level(X,Z),haut:0});S.civ.rx=X+sin(h)*2.72;S.civ.rz=Z+cos(h)*2.72;Object.assign(r,{x:S.civ.rx,z:S.civ.rz,h:f.h,vit:3,pas:1,floor:level(S.civ.rx,S.civ.rz),haut:0});S.etat='vient';garer(S,f);S.ira=(v,u)=>S.etat==='part'?enRoute(S,v,u):S.etat!=='vient'?null:v===f?S.arr:v===r?S.arr2:v===S.civ||v===p&&u>.7?{x:(S.arr.x+S.arr2.x)/2,z:(S.arr.z+S.arr2.z)/2}:null;for(const o of [f.g,r.g,Va.civiere])o.visible=true
 }
 const enRoute=(S,v,u)=>{const p=S.lui||S.p;if(v!==p&&v!==S.bro&&v!==S.civ&&!Va.L.includes(v))return null;const g=porte(23),dx=g.x-p.x,dz=g.z-p.z;let k=min(1,1.8*(S.duree||5)*u/(hypot(dx,dz)||1));while(k>0&&hypot(p.x+dx*k,p.z+dz*k)>16.2)k-=.05;k=max(0,k);return {x:v.x+dx*k,z:v.z+dz*k}}
 const deNiveau=(p,x,z,m=.07)=>hypot(x,z)<17.2&&abs(level(x,z)-level(p.x,p.z))<m
 function garer(S,f){const p=S.p,c=cos(p.h),n=sin(p.h),s9=(f.x-p.x)*c-(f.z-p.z)*n>0?1:-1,sens=cos(angleDiff(atan2(f.x-p.x,f.z-p.z),p.h+PI))>0?1:-1,ou=(s,k,e)=>[{x:p.x+(.35+e)*n+s*1.18*c+k*1.36*n,z:p.z+(.35+e)*c-s*1.18*n+k*1.36*c,h:0},{x:p.x+(.35+e)*n+s*1.18*c-k*1.36*n,z:p.z+(.35+e)*c-s*1.18*n-k*1.36*c,h:0}]
  let L=null;for(const e of [0,-.5,.5,-1,1])for(const [s,k] of [[s9,sens],[-s9,sens]]){const q=ou(s,k,e);if(!L&&q.every(o=>deNiveau(p,o.x,o.z)))L=q}[S.arr,S.arr2]=L||ou(s9,sens,0)}
 function pasCiviere(S,X,d){
  const p=S.lui??=S.p,[f,r]=paire(S),C=S.civ,e=S.etat,dep=()=>S.X-S.quand;let haut=.44,Qf={},Qr={},bas=0
  if(e==='vient'){
   if(aller(f,S.arr.x,S.arr.z,3.3,d)||X>9.5){S.etat='pose';S.quand=S.X}menerCiviere(S,d,haut)
  }else if(e==='pose'){f.vit=0;bas=.16*ease(dep()/.3);menerCiviere(S,d,mix(.44,.13,ease(dep()/.4)));if(dep()>.55){S.etat='saute';S.quand=S.X;S.roleP='porte';S.role(p,[['porte',99]]);foley(500,200,.2,.12)
    sauter(S,p,surToile(S),.62,.75,()=>{S.surciv=true;nuage(C,10,1.8,.34);boum(92,.3,.3);foley(300,80,.2,.3);S.quand=S.X;S.etat='leve';clameur(1)})}}
  else if(e==='saute'){f.vit=0;bas=.16;menerCiviere(S,d,.13)}
  else if(e==='leve'){f.vit=0;const u=dep();bas=.16*(1-ease((u-.35)/.5));C.haut=max(C.haut,.05);menerCiviere(S,d,u<.35?.07:.46);Qf.bouche=Qr.bouche=u<.9?.6:0;Qf.sourcil=Qr.sourcil=u<.9?-.4:0;if(u>1.15){S.etat='part';S.quand=S.X;const g=porte(21);if(hypot(r.x-g.x,r.z-g.z)<hypot(f.x-g.x,f.z-g.z)){S.inv=!S.inv;C.rx=f.x;C.rz=f.z;return}}}
  else if(e==='part'){const g=porte(25);aller(f,g.x,g.z,1.75,d);
   menerCiviere(S,d,.46);const rr=hypot(C.x,C.z);S.ouvre=hypot(f.x,f.z)>9;if(rr>20.6)S.cache??=S.X;if(hypot(C.rx,C.rz)>21.4){S.etat='fini';S.ouvre=false;for(const o of [f.g,r.g,Va.civiere])o.visible=false;p.root.visible=p.shadow.visible=false;S.p=S.g}}
  if(S.etat==='fini'){p.accents.stars.visible=false;ouvrir(S,d,false);return}
  ouvrir(S,d,S.ouvre||S.X<2.5&&hypot(r.x,r.z)>17);bonds9(S,S.X)
  if(S.surciv&&S.etat!=='fini'){const o=surToile(S)();p.x=o.x;p.z=o.z;p.floor=o.y+(S.etat==='leve'&&dep()<.35?-.05*sin(PI*dep()/.35):0);p.h=o.h}
  f.foulee=r.foulee=S.etat==='part'?.30:.42;Object.assign(Qf,{...poseCiv(C,1,bas),...Qf});Object.assign(Qr,{...poseCiv(C,0,bas),...Qr});if(S.etat==='part'){Qr.try=.35*sin(X*.8);Qf.try=.3*sin(X*.7+1);Qf.trx=.05}vivre(f,d,Qf);vivre(r,d,Qr)
 }
 A9.porte={debut(S,p){deposer(p);E.oter(S,p);auSol(p,'civiere',.45);p.sonne=0},pas(S,p,x,d,A,une){p.mine9=x%6.5<1?'sonne':x%6.5<5?'rire':'sourire'}}
 function menerBrouette(S,d,leve){
  const B=S.bro,v=Va.L[0],g=Va.brouette,L=1.62;B.leve=mix(B.leve,leve,min(1,d*8));B.h+=angleDiff(v.h,B.h)*min(1,d*12);B.wx=v.x-sin(B.h)*(L+.9);B.wz=v.z-cos(B.h)*(L+.9)
  const c=[v.x-sin(B.h)*L,v.z-cos(B.h)*L],y=mix(level(B.wx,B.wz),level(v.x,v.z),.4),x0=B.x??c[0],z0=B.z??c[1];B.dx=hypot(c[0]-x0,c[1]-z0);B.x=c[0];B.z=c[1];B.y=y;B.tr=(B.tr||0)+B.dx/.33
  g.position.set(B.x,y+.012*abs(sin(B.tr*1.5))*min(1,B.dx/d),B.z);g.rotation.set(-.115*B.leve+Math.atan2(level(B.wx,B.wz)-level(v.x,v.z),L+.9),B.h,.012*sin(B.tr*2.1),'YXZ');g.position.y+=.09*B.leve;g.userData.roue.rotation.x=-B.tr
  g.updateMatrixWorld(true);return B
 }
 const dansBac=(S,x=0,y=.50,z=-.05)=>{const B=S.bro,g=Va.brouette;v3.set(x,y,z);g.localToWorld(v3);return v3}
 const auBac=S=>()=>{const o=dansBac(S,0,.44,.02);return {x:o.x,z:o.z,y:o.y-.10,h:S.bro.h}}
 function debutBrouette(S){
  S.vols=[];S.gens=Va.L;const p=S.p,g=porte(21),[f,r]=Va.L,h=atan2(g.x-p.x,g.z-p.z),L=min(10,hypot(g.x-p.x,g.z-p.z)-1),X=p.x+sin(h)*L,Z=p.z+cos(h)*L,cap=h;S.bro={leve:1,wx:X-sin(h)*2.5,wz:Z-cos(h)*2.5,h:cap};S.objets.push(Va.brouette,f.g,r.g)
  Object.assign(f,{x:X,z:Z,h:cap,vit:3,pas:1,floor:level(X,Z),haut:0});Object.assign(r,{x:X+1.1*cos(h),z:Z-1.1*sin(h),h:cap,vit:3,pas:1,floor:0,haut:0});for(const o of [f.g,r.g,Va.brouette])o.visible=true
  S.etat='vient';{const w0=atan2(f.x-p.x,f.z-p.z);let w=w0+.55,R=2.8;chercher:for(const q of [2.8,2.3,1.9])for(const e of [.55,-.55,1.1,-1.1,0,1.7,-1.7,2.4,-2.4,PI])if(deNiveau(p,p.x+sin(w0+e)*q,p.z+cos(w0+e)*q)){w=w0+e;R=q;break chercher}const k=atan2(f.x-p.x-sin(w)*R,f.z-p.z-cos(w)*R);S.arr={x:p.x+sin(w)*R,z:p.z+cos(w)*R,h:0};S.arr2={x:S.arr.x-1.7*sin(k),z:S.arr.z-1.7*cos(k),h:0};S.ira=(v,u)=>S.etat==='part'?enRoute(S,v,u):S.etat!=='vient'?null:v===f?S.arr:v===S.bro?S.arr2:v===r?{x:S.arr2.x+cos(k),z:S.arr2.z-sin(k)}:null}S.charge=[];S.butin=[];S.nb=0;E.oter(S,p);deposer(p)
 }
 const tas=p=>[...heap.filter(o=>o.owner===p&&!o.pris11&&o.kind!=='arme'),...strays.filter(q=>q.owner===p&&q.model&&!q.flying&&q.model.parent===q.blade).map(q=>({g:q.model,arme:q,kind:'arme'}))],lieu9=o=>o.g.getWorldPosition(v1)
 const gros=p=>tas(p).filter(o=>(o.kind==='membre'||o.quoi==='heaume'||o.quoi==='plastron')&&hypot(o.g.position.x-p.x,o.g.position.z-p.z)<7).sort((A,B)=>(B.kind==='membre')-(A.kind==='membre')||hypot(A.g.position.x-p.x,A.g.position.z-p.z)-hypot(B.g.position.x-p.x,B.g.position.z-p.z)).slice(0,4)
 function saisir(o){const i=heap.indexOf(o);if(i>=0)heap.splice(i,1);o.pris11=true;if(o.arme)world.attach(o.g)}
 const coins=[[0,.60,-.34],[-.25,.60,.30],[.25,.60,.30],[-.27,.64,-.06],[.27,.64,-.06],[0,.66,.42],[-.16,.72,-.42],[.18,.72,-.40]]
 function jeter(S,o,n,apres=0,T=.55){const g=o.g,x0=g.position.x,y0=g.position.y,z0=g.position.z,q0=g.quaternion.clone(),w=alea(tau);S.vols.push({t:S.X+apres,T,pas(u){const c=dansBac(S,...coins[n%8]);g.position.set(mix(x0,c.x,u),mix(y0,c.y,u)+1.0*4*u*(1-u),mix(z0,c.z,u));g.quaternion.copy(q0);g.rotateX(u*7);g.rotateZ(u*w)},fin(){Va.brouette.attach(g);S.charge.push(o);if(n>7)g.visible=false;foley(420,140,.1,.24);fight.clink?.(.6,o.kind);tone(150,90,.08,'triangle',.1);S.choc=1}})}
 function pasBrouette(S,X,d){
  const p=S.lui??=S.p,[f,r]=Va.L,B=S.bro,e=S.etat,dep=()=>S.X-S.quand;let Qf={},Qr={},leve=1
  if(e==='vient'){if(pousser(f,S.arr.x,S.arr.z,3.1,d)||X>9.5){S.etat='pose';S.quand=S.X}}
  else if(e==='pose'){f.vit=mix(f.vit,0,min(1,d*12));leve=0;if(dep()>.5){S.etat='ramasse';S.quand=S.X;S.n=0;S.butin=gros(p);foley(260,90,.12,.25)}}
  else if(e==='ramasse'||e==='saute'){f.vit=0;leve=0}
  else if(e==='part'){const g=porte(23.4);pousser(f,g.x,g.z,dep()<.5?.5:1.9,d);S.ouvre=hypot(f.x,f.z)>7.5;if(hypot(f.x,f.z)>21.6){S.etat='fini';for(const o of [f.g,r.g,Va.brouette])o.visible=false;p.root.visible=p.shadow.visible=false;S.p=S.g}}
  if(S.etat==='fini'){p.accents.stars.visible=false;ouvrir(S,d,false);return}
  ouvrir(S,d,S.ouvre||S.X<2.2);menerBrouette(S,d,leve);S.choc=max(0,(S.choc||0)-d*5)
  if(S.etat==='vient'){aller(r,B.x+1.0*cos(B.h),B.z-1.0*sin(B.h),3.6,d);Qr.bouche=.2}
  else if(S.etat==='pose'||S.etat==='ramasse'&&!S.vu9){const k=S.etat==='ramasse'?1:0;r.vit=0;r.h+=angleDiff(atan2(r.x-p.x,r.z-p.z),r.h)*min(1,d*8);Object.assign(Qr,{mgx:-.21,mgy:1.30,mgz:-.12,mdx:.21,mdy:1.30,mdz:-.12,cgx:-1,cdx:1,cgy:0,cdy:0,bouche:.9,sourcil:1,trx:.1});if(k&&dep()>.7)S.vu9=1}
  else if(S.etat==='ramasse'){
   const o=S.butin[S.n];if(o){const G=o.g.position;if(!S.main9){const w=atan2(r.x-G.x,r.z-G.z);if(aller(r,G.x+.34*sin(w),G.z+.34*cos(w),3.9,d)||S.X-(S.pris9??=S.X)>2.6){r.vit=0;saisir(o);S.main9=S.X}else Qr.urx=.12}
     else{const u=S.X-S.main9;r.vit=0;if(u<.30)Object.assign(Qr,{urx:.95,brx:.25,py:-.10,mgx:-.14,mgy:.42,mgz:-.42,mdx:.14,mdy:.42,mdz:-.42});else{r.h+=angleDiff(atan2(r.x-B.x,r.z-B.z),r.h)*min(1,d*14);Object.assign(Qr,{mgx:-.14,mgy:1.16,mgz:-.30,mdx:.14,mdy:1.16,mdz:-.30,urx:-.12,bouche:.3})
       if(u<.62){v1.set(r.x-.34*sin(r.h),r.floor+1.05,r.z-.34*cos(r.h));G.lerp(v1,min(1,d*13))}else{jeter(S,o,S.nb++);S.n++;S.main9=0;S.pris9=undefined}}}}
   else if(!S.brassee){
    const R=S.reste9??=tas(p),pres=R.filter(q=>{lieu9(q);return hypot(v1.x-p.x,v1.z-p.z)<3.4});if(!R.length)S.brassee=-1;else{const c=S.milieu9??=pres.length?(()=>{let x=0,z=0;for(const q of pres){lieu9(q);x+=v1.x/pres.length;z+=v1.z/pres.length}return {x,z}})():{x:r.x,z:r.z}
     if(!S.bras9){const w=atan2(r.x-c.x,r.z-c.z);if(aller(r,c.x+.4*sin(w),c.z+.4*cos(w),4,d)||S.X-(S.pris9??=S.X)>1.7){r.vit=0;S.bras9=S.X}else Qr.urx=.12}
     else{const u=S.X-S.bras9;r.vit=0;if(u<.38)Object.assign(Qr,{urx:.9,brx:.2,py:-.12,mgx:-.46,mgy:.40,mgz:-.34,mdx:.46,mdy:.40,mdz:-.34});else{R.forEach((q,i)=>{lieu9(q);const L=hypot(v1.x-S.bro.x,v1.z-S.bro.z);saisir(q);jeter(S,q,S.nb++,i*.06,.5+.05*L)});foley(700,200,.3,.3);clameur(.8);S.brassee=S.X}}}}
   else if(S.X-S.brassee<.5)Object.assign(Qr,{mgx:-.34,mgy:1.5,mgz:-.1,mdx:.34,mdy:1.5,mdz:-.1,bouche:.6})
   else if(!S.vols.length){S.etat='saute';S.quand=S.X;S.surbro=false;S.role(p,[['panier',99]]);sauter(S,p,auBac(S),.62,.85,()=>{S.surbro=true;S.choc=1;S.quand=S.X;boum(88,.34,.32);foley(300,80,.2,.34);clameur(1);nuage(B,8,1.4,.3)})}}
  else if(S.etat==='saute'){r.vit=0;r.h+=angleDiff(atan2(r.x-B.x,r.z-B.z),r.h)*min(1,d*9);Object.assign(Qr,{mgx:-.2,mgy:.95,mgz:-.3,mdx:.2,mdy:.95,mdz:-.3,bouche:.5});if(S.surbro&&dep()>.75){S.etat='part';S.quand=S.X}}
  else{aller(r,B.x-1.15*cos(B.h)+.5*sin(B.h),B.z+1.15*sin(B.h)+.5*cos(B.h),2.6,d);const k=(X*.5)%3;if(k>1.2)Object.assign(Qr,{mdx:.42,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})}
  bonds9(S,S.X);if(S.surbro){const o=auBac(S)();p.x=o.x;p.z=o.z;p.floor=o.y-.05*S.choc;p.h=o.h}
  const mains=(S.etat==='pose'?mix(.62,.42,ease(dep()/.3)):leve?.62:.42)/TAILLE;if(leve||S.etat==='pose')Object.assign(Qf,{fixe:1,mgx:-.40,mdx:.40,mgy:mains,mdy:mains,mgz:-.16,mdz:-.16,cgx:-.6,cdx:.6,cgy:-.3,cdy:-.3,cgz:.8,cdz:.8,urx:.16,trx:-.06});else Object.assign(Qf,{mgx:-.30,mgy:.66,mgz:.02,mdx:.30,mdy:.66,mdz:.02,cgx:-1,cdx:1,cgz:.2,cdz:.2,try:.4*sin(X*.9),bouche:S.choc>.3?.6:0})
  f.foulee=.40;r.foulee=.42;vivre(f,d,Qf);vivre(r,d,Qr)
 }
 function finBrouette(S){for(const o of [...S.charge||[],...S.butin||[],...S.reste9||[]])if(o.pris11){o.g.visible=true;o.g.removeFromParent()}}
 const finPorte=S=>{if(S.vantail){gate=0;swingGate()}}
 A9.panier={debut(S,p){E.oter(S,p);deposer(p);if(p.agonie?.tronc)p.agonie.tronc=p.agonie.tronc;auSol(p,'panier',.45);p.sonne=0},pas(S,p,x){p.mine9=x<1?'surpris':x%5.6<4?'furieux':'triste'}}
 Object.assign(FL,{
  donne:apparat.outils.film([0,{w:0}],[.45,{a:[-.62,.06,-.22],b:[.10,-.10,-.88],c:{rx:-.40,bas:.16,tx:.18}}],[9,{}]),
  serre:apparat.outils.film([0,{w:.5}],[.35,{w:1,a:[-.60,.06,-.24],b:[.10,.34,-.84],c:{rx:-.06,tx:.08}}],[9,{}])})
 const monde=(p,i,v)=>p.hands[i].hand.getWorldPosition(v)
 const mainDans=(p,i,v,k)=>{const m=p.mise9,cle=i?'b':'a';if(!m)return;p.body.updateWorldMatrix(true,false);v2.copy(v);p.body.worldToLocal(v2);m[cle]=[mix(m[cle][0],v2.x,k),mix(m[cle][1],v2.y,k),mix(m[cle][2],v2.z,k)]}
 function debutMain(S){const g=S.g,p=S.p;S.etat='vient';S.vols=[];const h=p.h;S.pointe=V();S.bouge=0
  let o=null;for(const w of [0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,PI]){const x=p.x-1.42*sin(h+w),z=p.z-1.42*cos(h+w);if(plat(x,z,level(p.x,p.z))){o={x,z,w};break}}o??={x:g.x,z:g.z,w:0};S.face9=h+o.w;S.role(p,[['couche',.9],['tete',99]]);but(S,g,o.x,o.z,S.face9+PI,2.2);S.role(g,[['va',6],['attend',99]])}
 function pasMain(S,X,d){
  const g=S.g,p=S.p,s=S.suites.get(g),dep=()=>S.X-S.quand,e=S.etat,M=S.pointe
  if(e==='vient'){if(s.i>0&&X>2.2){S.etat='tend';S.quand=S.X;deposer(g);S.role(g,[['donne',99]]);S.role(p,[['tendre9',99]])}}
  else if(e==='tend'){p.h+=angleDiff(S.face9,p.h)*min(1,d*5);monde(g,1,M);if(p.agonie){p.agonie.cotemain=1;const k=ease((dep()-.55)/.5);p.body.updateWorldMatrix(true,false);v1.set(.24,.80,-.5);p.body.localToWorld(v1);(p.agonie.vise??=V()).copy(v1).lerp(M,k)}if(dep()>1.9){S.etat='tire';S.quand=S.X;foley(420,160,.12,.14)}}
  else if(e==='tire'){const u=dep();monde(g,1,M);if(p.agonie?.vise)p.agonie.vise.copy(M);if(g.mise9){g.mise9.rx+=.34*ease(u/.4);g.mise9.pz=.10*ease(u/.4)}if(u>.42&&p.k==='agonie'){debout(p);S.role(p,[['serre',99]]);nuage(p,8);cheer(1.1);clameur(1.3);tribunes.ola.prete=0;tribunes.lancerOla?.()}if(u>.95){S.etat='serre';S.quand=S.X;S.role(g,[['serre',99]])}}
  else if(e==='serre'){const u=dep();for(const [q,o] of [[g,p],[p,g]]){face(q,angle(q,o),d,7)}M.set((g.x+p.x)/2,level(g.x,g.z)+1.12+.07*sin(u*11)*clamp(2.2-u),(g.z+p.z)/2);const k=ease(u/.4);mainDans(g,1,M,k);mainDans(p,1,M,k);S.une('poigne',0,()=>{foley(700,260,.08,.2);fight.clink?.(.4,'plaque')});if(u>2.7){S.etat='leve';S.quand=S.X;S.cap9=S.face()
     const c=cos(S.cap9),n=sin(S.cap9),mx=(g.x+p.x)/2,mz=(g.z+p.z)/2,s9=(g.x-p.x)*c-(g.z-p.z)*n>0?1:-1;S.ordre=s9;but(S,g,mx+s9*.80*c,mz-s9*.80*n,S.cap9,1.7);but(S,p,mx-s9*.80*c,mz+s9*.80*n,S.cap9,1.7);S.role(g,[['va',1.6],['bras9',3.8],['repos',99]]);S.role(p,[['va',1.6],['bras9',3.8],['reverence',3],['repos',99]])}}
  else if(e==='leve'){const u=dep()-1.0;if(u>0&&u<4.2){const k=ease(u/.5)*(1-ease((u-3.6)/.5));M.set((g.x+p.x)/2,level(g.x,g.z)+2.06+.05*sin(u*8),(g.z+p.z)/2);const s9=S.ordre,ig=s9>0?0:1;for(const [q,i] of [[g,ig],[p,1-ig]])if(q.mise9)mainDans(q,i,M,k);S.une('haut',S.quand+1.5,()=>{cheer(1.3);clameur(1.5);fumees.fleurs?.(M.x,M.z,{n:46,duree:1.4});tribunes.ola.prete=0;tribunes.lancerOla?.()})}}
 }
 Object.assign(A9,{
  donne:{libre:1,pas(S,p,x){jouer(p,FL.donne,x);p.mine9='sourire'}},serre:{libre:1,pas(S,p,x){jouer(p,FL.serre,x);p.mine9=x>.8?'rire':'sourire'}},
  tendre9:{debut(S,p,A){deposer(p);E.oter(S,p);auSol(p,'tend',.6);p.sonne=0},pas(S,p,x){p.mine9=x<.7?'surpris':'sourire'}},
  bras9:{pas(S,p,x){const m=jouer(p,FL.repos,.6);m.rx=.08;m.tx=.14;m.ty=0;m.rz=0;p.mine9='rire'}}})
 function debutBande(S){const g=S.g,h=S.cap+PI,c=cos(h),n=sin(h);S.role(g,[['va',4],['repos',1.4],['brandir',5.4],['tape',4],['danse',6],['repos',99]]);const o=place(g,angle(g,S.p)+PI,.9);but(S,g,o.x,o.z,h);S.C.amis.forEach((q,i)=>{const s=i?-1:1;but(S,q,o.x+s*1.12*c+.22*n,o.z-s*1.12*n+.22*c,h,3.1);S.role(q,[['va',5],['croise9',max(5.4,0)],[i?'danse':'tape',4],['danse',6],['repos',99]]);q.h11=s});if(S.p.k==='fall'||S.p.k==='agonie')E.vaincu(S,'moue')}
 A9.croise9={pas(S,p,x,d,A,une){const m=jouer(p,FL.brandir,x),s=p.h11||1;m.b=[mix(.30,.30-.18*s,1),1.10,-.34];if(p.point)p.point=[s*.55,1.12];p.floor=level(p.x,p.z)+[1.2,1.9,4.2].reduce((q,t0)=>{const u=(x-t0)/.46;return q+(u>0&&u<1?.32*4*u*(1-u):0)},0);une('clac',.55,()=>{fight.clink?.(1,'arme');foley(1500,500,.08,.2)});p.mine9='rire'},fin:p=>{p.floor=level(p.x,p.z)}}
 const charge=S=>[...Va.L.filter((v,i)=>v.g.visible&&!(i&&S.bro&&/^(pose|ramasse|saute)$/.test(S.etat))),Va.L[0].g.visible&&(S.bro||S.civ)].filter(Boolean),troupe=(o={})=>(S,u)=>{const p=S.lui||S.p,L=[[p]];if(S.etat==='vient')for(const o of [S.arr,S.arr2])L.push([{...o,floor:level(o.x,o.z),os:1}]);else for(const v of charge(S))if(hypot(v.x-p.x,v.z-p.z)<4.2)L.push([v]);if(p!==S.g&&present9(S.g)&&hypot(S.g.x-p.x,S.g.z-p.z)<5.2)L.push([S.g]);return {L,fin:hypot(p.x,p.z)>16.4,az:(S.capv??S.cap)+mix(o.a0??-.2,o.a1??.25,u),D:mix(o.D??5,o.D1??4.6,u),y:o.y??1.7,vise:o.vise??.72,f:40}}
 const adieu=(o={})=>(S,u)=>{const g=S.g,p=S.lui||S.p,h=atan2(g.x-p.x,g.z-p.z);return {L:[[g]],fond:p===g?[]:[p,...charge(S)],az:h+mix(.42,.18,u),D:mix(4.4,3.9,u),y:1.5,vise:1.1,f:40}}
 const suit=(o={})=>(S,u)=>{const p=S.lui||S.p,g=porte(21),h=atan2(g.x-p.x,g.z-p.z);if(S.suivi!==S.plan){S.suivi=S.plan;S.cote9=angleDiff(S.azcam??S.capv??S.cap,h)<0?-1:1}return {L:[[p],...charge(S).filter(v=>hypot(v.x-p.x,v.z-p.z)<4.2).map(v=>[v])],fin:hypot(p.x,p.z)>16.4,az:h+S.cote9*mix(o.a0??1.3,o.a1??.95,u),D:mix(o.D??4.8,o.D1??4.2,u),y:o.y??1.3,vise:o.vise??.8,f:o.f??40}},porte9=C=>valets.pret&&C.p.root.visible&&!C.debout
 Object.assign(E.scenes,{
  grace:{pour:'v',titre:'Tu lui as laissé la vie',quand:C=>C.epargne&&C.bras&&C.mains&&!C.tronc&&!C.morceaux?12:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.dos()],[6,Vu.large()]],boucle:3},
  loyal:{pour:'v',titre:'Beau combat',quand:C=>!C.melee&&!C.debout&&C.bras&&C.mains&&!C.tronc&&!C.morceaux&&!C.epargne?.7:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.dos()],[6,Vu.large()]],boucle:3},
  bande:{pour:'v',titre:'La bande a gagné',quand:C=>C.amis.length?12:0,debut:debutBande,plans:[[6.2,Vu.large({D:6.4,D1:5.6,k:.1})],[5.6,Vu.heros({tous:1,fixe:1,D:4.8,D1:4.3,a0:.4,a1:-.2})],[5.5,Vu.dos({D:5.2,D1:4.8})],[5.5,Vu.bas()],[6.5,Vu.haut()],[6,Vu.heros({tous:1,fixe:1,D:5,D1:4.6})]],boucle:4},
  civiere:{pour:'v',titre:'Bon vent !',quand:C=>porte9(C)&&!C.tronc&&!C.p.sanstete11?C.morceaux?1.4:1.2:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['repos',7.4],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutCiviere(S)},pas:pasCiviere,fin:finPorte,
   plans:[[6.2,troupe()],[5.6,suit({D:5,D1:4.6,y:1.35})],[5.5,adieu()],[5.5,Vu.heros({fixe:1})],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  brouette:{pour:'v',titre:'On ramasse les morceaux',quand:C=>porte9(C)&&!C.ouvert&&(C.morceaux||C.tronc)?14:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['repos',7.4],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutBrouette(S)},pas:pasBrouette,fin(S){finPorte(S);finBrouette(S)},
   plans:[[7.4,troupe()],[5.4,suit({D:5.2,D1:4.8,y:1.5,vise:.7})],[5.6,adieu()],[5.5,Vu.heros({fixe:1})],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  main:{pour:'d',titre:'Une main tendue',quand:C=>!C.melee&&!C.debout&&C.bras&&C.mains&&!C.tronc&&!C.morceaux?1:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3,k:.6})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1,k:.6})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.heros({de:S=>S.p})],[6,Vu.large()]],boucle:3},
  porte:{pour:'d',titre:'Aux bons soins des valets',quand:C=>porte9(C)&&!C.tronc&&!C.p.sanstete11?1:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['quatre',10.8],['repos',99]]);S.role(S.p,[['couche',99]]);debutCiviere(S)},pas:pasCiviere,fin:finPorte,
   plans:[[6.2,troupe()],[5.8,suit({D:5,D1:4.4,y:1.35})],[5.4,suit({a0:2.2,a1:1.8,D:4.6,D1:4.2,y:1.4})],[5.5,Vu.heros()],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  morceaux:{pour:'d',titre:'En pièces détachées',quand:C=>porte9(C)&&!C.ouvert&&(C.morceaux||C.tronc)?14:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutBrouette(S)},pas:pasBrouette,fin(S){finPorte(S);finBrouette(S)},
   plans:[[7.4,troupe()],[5.6,suit({D:5.2,D1:4.8,y:1.5,vise:.7})],[5.4,suit({a0:2.2,a1:1.8,D:4.8,D1:4.4,y:1.4,vise:.7})],[5.5,Vu.heros()],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  leurbande:{pour:'d',titre:'Trop nombreux\u2026',quand:C=>C.amis.length?8:0,debut(S){debutBande(S)},plans:[[6,Vu.bas({a0:-.6,a1:0})],[6,Vu.large({k:.4,D:6.8,D1:6})],[5.5,Vu.heros({tous:1,fixe:1,D:4.8,D1:4.3})],[5.5,Vu.bas({a0:.5,a1:.1})],[6.5,Vu.haut()],[6,Vu.dos({D:5.2,D1:4.8})]],boucle:4}
 })
 Va.outils={TAILLE,vivre,aller,porte,ouvrir,finPorte,porte9,deNiveau,ecarter9:S=>ecarter9(S),bonds9,Q0}
 function ecarter9(S){
  const p=S.p,g=porte(21),h=atan2(g.x-p.x,g.z-p.z),libre=k=>{let n=0;for(const e of [2.5,4.5]){const x=p.x+e*sin(k),z=p.z+e*cos(k);n+=hypot(x,z)>18?2:level(x,z)-level(p.x,p.z)>.1?1:0}return n},[k]=[h+PI/2,h-PI/2].sort((u,v)=>libre(u)-libre(v)||abs(angleDiff(u,S.cap))-abs(angleDiff(v,S.cap))),e=angleDiff(h+PI,k+PI)>0?1:-1;S.capv=k
  let o=null;for(const w of [.5,.85,.15,1.25,-.25,1.7]){const x=p.x+sin(k+PI+e*w)*2.1,z=p.z+cos(k+PI+e*w)*2.1;if(plat(x,z,level(p.x,p.z))){o={x,z};break}}o??=S.g;but(S,S.g,o.x,o.z,null,2.4)}
}
//@@ remede.js
'use strict'
const remede={on:true}
if(!R.software&&typeof valets==='object'&&valets.outils&&typeof epilogue==='object'&&typeof empoigne==='object'&&empoigne.outils){
 const Z=remede,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte,porte9}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse,onde}=apparat.outils,{repere,ici,vers,tourne,cote9}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),etape=(a,b,x)=>ease(clamp((x-a)/(b-a)))
 const depuis=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=(u-a[0])/(b[0]-a[0]);return mix(a[1],b[1],b[2]===1?k*k:b[2]===2?1-(1-k)*(1-k):ease(k))}return K[K.length-1][1]}
 const son=(nom,p,n)=>fight.remue?.(nom,p,n),voix=(p,quoi,g=.5)=>typeof remue29==='object'&&remue29.dire?.(p,quoi,g,1)
 const decor=Z.decor={trou:null,fanes:null}
 const sansNeige=o=>{const m=typeof foire12==='object'&&foire12.matiere?foire12.matiere(true):cityMaterial();return Object.assign(m,o)}
 function tailler(){
  const M=new Mason(),n=22,noir=0x0d0907,terre=0x4a3220;M.color(noir);const c=M.n;M.vert(0,-.02,0,0,1,0,0,0,0);for(let i=0;i<=n;i++){const a=i/n*tau,r=.40+.03*sin(a*5+1);M.vert(r*sin(a),.006,r*cos(a),0,1,0,0,0,0)}for(let i=0;i<n;i++)M.tri(c,c+1+i,c+2+i)
  M.color(terre);const b=M.n;for(let i=0;i<=n;i++){const a=i/n*tau,r=.40+.03*sin(a*5+1),h=.035+.022*sin(a*7);M.vert(r*sin(a),.006,r*cos(a),-sin(a)*.5,.8,-cos(a)*.5,0,0,0);M.vert((r+.09)*sin(a),h,(r+.09)*cos(a),0,1,0,0,0,0);M.vert((r+.24)*sin(a),.004,(r+.24)*cos(a),sin(a)*.4,.9,cos(a)*.4,0,0,0)}
  for(let i=0;i<n;i++)for(const k of [0,1]){const o=b+i*3+k;M.tri(o,o+1,o+3);M.tri(o+1,o+4,o+3)}
  const g=decor.trou=group(world);M.build(g,{cast:false});g.visible=false
  const F=new Mason(),N9=9,P9=18,LARG=[-1,-.40,-.07,.07,.40,1];for(let k=0;k<N9;k++){const h=x=>{const y=sin(k*127.1+x*311.7)*43758.5;return y-Math.floor(y)},coeur=k<2,a=k*2.39996+.5*h(1),pli=coeur?mix(.10,.30,h(2)):mix(.55,1.25,h(2)),L=coeur?mix(.70,.80,h(3)):mix(.50,.74,h(3)),sa=sin(a),ca=cos(a),vert9=[0x4fae34,0x63bd3e,0x3f9c30][k%3],o=F.n
   let x=0,y=0,w=pli*.18;for(let j=0;j<=P9;j++){const t9=j/P9,larg=(.013+.135*Math.sin(PI*clamp((t9-.22)/.79))**.60*(1+.09*sin(j*1.15+k)))*(1-ease(clamp((t9-.90)/.10))*.85),nx=-cos(w),ny=sin(w);for(const s9 of LARG){const e=s9*larg,m=abs(s9)>.3?1:0,gaufre=m*.012*sin(j*1.5+s9*3+k),creux=abs(s9)*.030;F.color(m?(abs(s9)>.8?vert9:0x72cc40):0xc4ea74);const X=x-nx*creux+nx*gaufre,Y=y-ny*creux+ny*gaufre,t2=s9*.42;F.vert(X*sa+e*ca,Y,X*ca-e*sa,nx*sa*.9-t2*ca,ny*.9+.12,nx*ca*.9+t2*sa,0,0,0)}
    w+=pli*(.6+1.9*t9)/P9;x+=L/P9*sin(w);y+=L/P9*cos(w)}
   for(let j=0;j<P9;j++)for(let i=0;i<5;i++){const p=o+j*6+i;F.tri(p,p+6,p+1);F.tri(p+1,p+6,p+7)}}
  const f=decor.fanes=new T.Mesh(F.geometry(),sansNeige({side:T.DoubleSide}));f.castShadow=true;f.receiveShadow=true;f.frustumCulled=false;f.visible=false;f.name='fanes';world.add(f)}
 coulisses.file.push(tailler)
 agonie.poses.navet38=(p,o,A9,d)=>{const N=A9.navet;repere(p,p.h);d=min(d||0,.05);N.x=(N.x||0)+d
  const air=N.air||0,vol=air?sin(N.x*21):0,rx=N.rx||0;ici(o.b,0,N.by,0);tourne(o.q,rx+(N.penche||0),0,N.rz||0);o.k.copy(o.q);o.h.setFromEuler(e9.set(N.tete[0],N.tete[1],N.tete[2],'YXZ'))
  const loc=q2.copy(tourne(q1,0,0,0)).invert().multiply(o.q),corps=(v,x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(loc);return ici(v,c.x,N.by+c.y,c.z)}
  for(const i of [0,1]){const s=cote9(i);corps(o.P[i],s*(.20+.10*air),-.70+.22*air*(.5+.5*sin(N.x*19+i*3)),.02+.20*air*sin(N.x*17+i*2.6));vers(o.G[i],s*.4,.1,-1).applyQuaternion?.(loc);tourne(o.F[i],rx+.5*air,-s*.25,0);if(p.hands[i].perdu)continue
   const T9=N.tient?.[i];if(T9)o.M[i].copy(T9);else if(air)corps(o.M[i],s*(.60+.08*vol*s),.86+.18*sin(N.x*23+i*2),-.10);else{const m=N.pose?.[i]||[s*.475,.112,-.335];ici(o.M[i],...m)}
   if(T9)vers(o.C[i],s*.9,-.3,.2);else vers(o.C[i],s*.8,.1,.7)}}
 const mainDe=(v,x,y,z,o)=>{const c=cos(v.h),n=sin(v.h);return o.set(v.x+TAILLE*(x*c+z*n),v.floor+(v.haut||0)+TAILLE*y,v.z+TAILLE*(z*c-x*n))}
 const T0={voit:1.15,prend:.62,tire:[1.10,1.25,1.70],pop:1.42}
 function debutNavet(S){
  S.vols=[];S.gens=Va.L;const p=S.lui=S.p,g=porte(21),h=atan2(g.x-p.x,g.z-p.z),A=p.agonie;S.capv=p.h+PI;S.chute=[p.x-sin(p.h)*1.15,p.z-cos(p.h)*1.15];S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['couche',99]])
  const c=cos(p.h),n=sin(p.h),L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1),[u,w]=Va.L;S.trou=[p.x,p.z];S.duo=[null,null]
  Va.L.forEach((v,i)=>{const e=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(h)*(L+i*.5)+e*cos(h),z:p.z+cos(h)*(L+i*.5)-e*sin(h),h,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const cote=v=>(v.x-p.x)*c-(v.z-p.z)*n;S.duo=cote(u)>cote(w)?[w,u]:[u,w];S.place=[-1,1].map(s=>({x:p.x+s*.98*c+.44*n,z:p.z-s*.98*n+.44*c,h:0}));S.place.forEach(o=>o.h=atan2(o.x-p.x,o.z-p.z))
  S.objets.push(decor.trou,decor.fanes);S.ira=(v,u9)=>{const i=S.etat==='vient'?S.duo.indexOf(v):-1;return i<0?null:S.place[i]};S.etat='vient';S.quand=0;S.tirs=0
  const by=-.68-(A?.mou37?.fond||0),m=A?.mou37;A.navet={by,b0:by,vy:0,tete:[-.12,0,.04],pose:m?.M?.map(q=>q.slice()),tient:null,x:0};auSol(p,'navet38',.22)
  let o=null;for(const w of [0,.25,-.25,.5,-.5,.9,-.9,1.25,-1.25]){const x=p.x-sin(S.capv+w)*2.35,z=p.z-cos(S.capv+w)*2.35;if(hypot(x,z)<16.5&&abs(level(x,z)-level(p.x,p.z))<.08){o={x,z};break}}if(o)but(S,S.g,o.x,o.z,null,2.2)
  fatal.degager?.([-.5,-.25,0,.25].map(w=>[p.x+sin(S.capv+w)*5.2,p.z+cos(S.capv+w)*5.2,p.x,p.z]),1.5);fatal.degager?.(S.place.map(q=>[p.x+(q.x-p.x)*2.2,p.z+(q.z-p.z)*2.2,p.x,p.z]),1.05)
 }
 const EFFORT=[[[0,0],[.42,.17,2],[.66,.19],[.84,.04,1],[1.1,.05]],[[0,.05],[.50,.36,2],[.82,.39],[1.0,.16,1],[1.25,.17]],[[0,.17],[.55,.42,2],[1.0,.52],[1.42,.60]]]
 function pasNavet(S,X,d){
  const p=S.lui,A=p.agonie,N=A?.navet,e=S.etat,dep=()=>S.X-S.quand,[f,r]=S.duo,Q=[{},{}],vers9=k=>{S.etat=k;S.quand=S.X};S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<13.5)S.palA=13.5;if(typeof cratere29==='object'&&cratere29.actif)cratere29.reste=max(cratere29.reste,3);if(S.tpop&&S.X-S.tpop<2.2)cratere29?.avancer?.(d)
  ouvrir(S,d,S.X<2.4||S.etat==='part'&&S.duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible))
  if(e==='vient'){let la=0;S.duo.forEach((v,i)=>{if(aller(v,S.place[i].x,S.place[i].z,3.4,d,S.place[i].h))la++;v.foulee=.42});if(la===2&&dep()>.3||X>8.5){vers9('voit')}
   if(X>1.2)N.tete=[-.04,.34*sin(X*2.2),.05]}
  else if(e==='voit'){const u=dep();S.duo.forEach((v,i)=>{v.vit=0;aller(v,v.x,v.z,0,d,S.place[i].h)});N.tete=[.10,u<.55?-.62*etape(.05,.25,u):mix(-.62,.62,etape(.55,.85,u)),0];p.mine9='surpris'
   Object.assign(Q[0],{mdx:.17,mdy:1.44+.02*sin(u*26),mdz:-.05,cdx:1,cdy:.2,trz:.22,try:-.1,sourcil:.6,bouche:.12});Object.assign(Q[1],{urx:.42*etape(.1,.45,u),trx:.12,mgx:-.24,mgy:.62,mgz:-.12,mdx:.24,mdy:.62,mdz:-.12,cgz:.4,cdz:.4,sourcil:.8,bouche:.35})
   if(u>T0.voit)vers9('prend')}
  else if(e==='prend'||e==='tire'){
   const u=dep(),n=S.tirs,k=e==='prend'?etape(.05,.50,u):1,E9=EFFORT[min(2,n)],T9=T0.tire[min(2,n)],haut=e==='tire'?depuis(E9,u):0,force=e==='tire'?clamp((haut-(n?EFFORT[n-1].at(-1)[1]:0))*5)*(n===2?1:u<.80?1:0):0,trem=force*(n===2?.010+.010*u:.007)*sin(X*61)
   N.by=N.b0+haut+trem;N.penche=.02*sin(X*43)*force;N.tete=[mix(-.05,.20,force)+.02*sin(X*37)*force,.05*sin(X*31)*force,.04*sin(X*29)*force];p.mine9=force>.4?'dents':'surpris'
   N.tient??=[V(),V()]
   S.duo.forEach((v,i)=>{v.vit=0;const s=i?1:-1,o=S.place[i],y9=.36+haut*1.10+.10*force,tire=force*(n===2?1:.8),recul=.10*tire+(n===2?.10*etape(.4,1.4,u):0);v.x=o.x+(o.x-S.trou[0])*recul*1.4;v.z=o.z+(o.z-S.trou[1])*recul*1.4;v.h=o.h
    const b=mix(.62,-.34,tire)*k+.06*sin(X*47+i)*force,my=y9/TAILLE,mz=-(.36+.10*(1-tire))/1;Object.assign(Q[i],{fixe:1,mgx:-.05,mdx:.06,mgy:mix(.62,my,k),mdy:mix(.62,my+.05,k),mgz:mz-.10*recul,mdz:mz-.10*recul,cgx:-.7,cdx:.7,cgy:-.5,cdy:-.5,urx:b*.62,brx:b*.42,py:-.09*k-.08*tire,pgz:-.16*tire,pdz:.12*tire,trx:mix(.10,-.16,tire),bouche:force>.3?.30+.12*sin(X*9+i):.10,clin:force>.5?.92:0,sourcil:-.7*force})
    mainDe(v,.005,Q[i].mgy+.02,Q[i].mgz,v1);N.tient[i]=N.tient[i].isVector3?N.tient[i]:V();ici9(p,N,i,v3);N.tient[i].copy(v3).lerp(v1,k)})
   if(e==='prend'){if(u>T0.prend){vers9('tire')}}
   else{S.une('h'+n,S.quand+.02,()=>{voix(p,'han',.34);son('succion',p,n)||foley(240,90,.4,.16);foley(160,70,.5,.16);clameur(.4+.3*n)});if(u>.3&&u<.9||n===2)S.trem=max(S.trem,.3*force);if(n===2&&u>.2&&(S.gr=(S.gr||0)-d)<0){S.gr=.13;poussiere(S.trou[0],S.trou[1],{n:2,v:1.1,taille:.22,force:.55,haut:.5,rayon:.42});foley(alea(180,300),80,.06,.12)}
    if(n<2&&u>.84)S.une('b'+n,S.quand+.84,()=>{boum(90,.2,.24);foley(300,90,.14,.2);nuage({x:S.trou[0],z:S.trou[1]},6,1.3,.26);p.mine9='sonne'})
    if(n===2?u>=T0.pop:u>=T9){if(n<2){S.tirs++;S.quand=S.X}else{vers9('pop');jaillir(S)}}}}
  else if(e==='pop'){const u=dep(),V0=7.9,G9=15.5,y=N.y0+V0*u-G9*u*u/2,Y1=.27,T9=S.Tvol??=(V0+Math.sqrt(V0*V0+2*G9*(N.y0-Y1)))/G9,k=clamp(u/T9);N.air=min(1,u*9)*(1-etape(.80,1,k));N.by=max(Y1,y);N.rx=-tau*(k<.5?2*k*k:1-2*(1-k)*(1-k))*.965;N.tete=[-.2+.3*sin(X*17)*N.air,.3*sin(X*13)*N.air,0];p.x=mix(S.trou[0],S.chute[0],k);p.z=mix(S.trou[1],S.chute[1],k);p.floor=level(p.x,p.z);p.mine9='surpris'
   tomber(S,Q,u);if(u>=T9){N.air=0;A.enfoui=false;auSol(p,'assis',.16);p.sonne=t+6;vers9('assis');boum(70,.42,.5);foley(260,60,.3,.4);fight.fall?.(p);nuage(p,16,2.2,.42);secousse(1.1);cheer(1.2);clameur(1.6);tribunes.ola.prete=0;tribunes.lancerOla?.();S.fan=1;S.role(S.g,[['attend',1.1],['leve',3.6],['repos',6],['attend',99]])}}
  else if(e==='assis'){const u=dep();p.mine9=u<2.2?'sonne':'surpris';tomber(S,Q,u+1.2,u);if(u>1.9){vers9('rit');S.role(p,[['tete9',99]])}}
  else if(e==='rit'){const u=dep();tomber(S,Q,9,u+1.9);if(u>3.1){if(S.fan&&decor.fanes.visible)vers9('cueille');else if(u>5.2){vers9('part');S.role(p,[['moue',14],['applaudit',6]],2)}}}
  else if(e==='cueille')cueillir(S,Q,d,dep())
  else if(e==='part'){const g=porte(24);S.duo.forEach((v,i)=>{if(!v.g.visible)return;v.haut=0;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),S.tenu?3.3:2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if(S.tenu===v){Object.assign(Q[i],BOTTE,{mdy:1.36+.05*sin(X*13),bouche:.55,clin:.4});return}if((X*.6+i)%3>1.7)Object.assign(Q[i],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})})}
  apparat.tremble=max(apparat.tremble||0,S.trem);S.duo.forEach((v,i)=>{vivre(v,d,Q[i]);v.botte=Q[i].mdx===undefined?null:[Q[i].mdx,Q[i].mdy,Q[i].mdz]});S.dfane=(S.dfane||0)+d
 }
 const ici9=(p,N,i,o)=>{const m=N.pose?.[i]||[cote9(i)*.475,.112,-.335],c=cos(p.h),n=sin(p.h);return o.set(p.x+m[0]*c+m[2]*n,p.floor+m[1],p.z-m[0]*n+m[2]*c)}
 function jaillir(S){const p=S.lui,N=p.agonie.navet,[x,z]=S.trou;S.tpop=S.X;if(typeof cratere29==='object')cratere29.poser?.(x,level(x,z),z,p.h,.86,{droit:true,cabre:2.0,devant:S.capv,bas:.05});N.y0=N.by;N.tient=null;decor.trou.position.set(x,level(x,z)+.004,z);decor.trou.visible=true
  boum(64,.5,.7);foley(900,120,.22,.5);if(!son('bouchon',p))tone(180,720,.09,'triangle',.22);secousse(2.2);S.trem=1;onde?.(x,z,2.6,.8);poussiere(x,z,{n:26,v:4.2,taille:.46,force:.75,haut:2.2,rayon:.34,vie:1.3})
  
  S.duo.forEach((v,i)=>{v.fx=v.x;v.fz=v.z;v.dx=(v.x-x);v.dz=(v.z-z);const l=hypot(v.dx,v.dz)||1;v.dx/=l;v.dz/=l});clameur(1.8);cheer(1.4)}
 function tomber(S,Q,u,w=0){S.duo.forEach((v,i)=>{const k=clamp(u/.46),L=.62*ease(k);v.vit=0;v.x=v.fx+v.dx*L;v.z=v.fz+v.dz*L;v.haut=k<1?.30*4*k*(1-k)*.8:0;const debout=etape(3.4+i*.5,4.1+i*.5,w),b=(1-debout)*etape(.12,.46,u),p=S.lui,rit=w>1.5?1:0;if(w>.8)v.h+=angleDiff(atan2(v.x-p.x,v.z-p.z),v.h)*.10
   if(u>.46)S.une('f'+i,S.X,()=>{foley(280,80,.16,.26);boum(120,.14,.18);nuage(v,7,1.5,.28)})
   Object.assign(Q[i],{assis:b,py:-.31*b,pgz:-.20*b,pdz:-.20*b,brx:-.16*b*(1-etape(.5,1.2,u)),urx:-.10*b+(rit?.10*abs(sin(S.X*8+i)):0),mgx:-.36,mgy:mix(.62,.40,b),mgz:mix(-.05,.24,b),mdx:.36,mdy:mix(.62,.40,b),mdz:mix(-.05,.24,b),cgx:-.8,cdx:.8,cgz:.6,cdz:.6,bouche:rit?.45+.35*abs(sin(S.X*8+i)):u<1?.8:.25,sourcil:u<1?1:.3,clin:rit?.75:0})
   if(rit&&i===(w%3.4>1.7?1:0))Object.assign(Q[i],{mdx:.12,mdy:1.02+.03*sin(S.X*9),mdz:-.44,cdx:.5,cdy:-.4,cdz:0})})}
 const BOTTE={mdx:.46,mdy:1.36,mdz:-.26,cdx:1,cdy:-.2,cdz:.1,mgx:-.34,mgy:.66,mgz:-.02}
 function cueillir(S,Q,d,u){const p=S.lui,[v,o]=S.duo,c=cos(p.h),n=sin(p.h),P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c],dos=p.h+PI*0,[vx,vz]=P(.34,.94),[ox,oz]=P(.28,1.04);v.haut=0
  if(!S.la){v.foulee=o.foulee=.34;const i=aller(v,vx,vz,2.7,d,dos),j=aller(o,ox,oz,2.7,d,dos);if(i&&j||u>1.7){S.la=S.X;S.b9=p.floor}return}
  const w=S.X-S.la,f=decor.fanes,LA=[.46,1.02,1.62],[t1,t2,t3]=LA;v.vit=o.vit=0;for(const g of S.duo)g.h+=angleDiff(dos,g.h)*min(1,d*10)
  if(!S.tenu){
   const m=etape(.02,.40,w),H=S.h1??=clamp(f.position.y-p.floor-TAILLE*.74,.65,1.35),prise=etape(.34,.56,w),tire=w<t1+.12?0:w<t2?sin(PI*clamp((w-t1-.12)/(t2-t1-.12)))*.7:etape(t2,t3-.1,w),tr=tire*sin(S.X*57);
   v.haut=H*(m+.10*sin(PI*m))+.03*tr;v.x=vx;v.z=vz;const b=[(f.position.x-v.x),(f.position.y+.05-v.floor-v.haut)/TAILLE,(f.position.z-v.z)],cv=cos(v.h),sv=sin(v.h),lx=(b[0]*cv-b[2]*sv)/TAILLE,lz=(b[0]*sv+b[2]*cv)/TAILLE
   Object.assign(Q[0],{urx:.40*prise-.62*tire,brx:.10*prise-.16*tire,py:-.05*tire,trx:.34*prise*(1-tire)-.10*tire,mgx:mix(-.36,lx-.06,prise),mgy:mix(.62,b[1],prise),mgz:mix(-.05,lz+.02,prise),mdx:mix(.36,lx+.06,prise),mdy:mix(.62,b[1]+.06,prise),mdz:mix(-.05,lz+.02,prise),cgx:-.9,cdx:.9,cgy:-.3,cdy:-.3,bouche:tire>.2?.35+.15*sin(S.X*11):.14,sourcil:tire>.2?-.7:.7,clin:tire>.55?.9:0})
   Object.assign(Q[1],{py:-.10*m-.04*tire,urx:.10,mgx:-.24,mgy:1.10,mgz:-.10,mdx:.24,mdy:1.10,mdz:-.10,cgx:-.9,cdx:.9,bouche:.3,clin:tire>.3?.9:0,sourcil:-.5})
   S.etire=tire;p.floor=S.b9+.055*tire+.012*tr*tire;if(tire>.2)p.mine9='dents';S.secoue=max(S.secoue,.25*tire)
   if(w>.03)S.une('monte',S.X,()=>foley(700,260,.14,.12));if(w>t1)S.une('prise',S.X,()=>{foley(2600,1400,.10,.18);son('froisse',p)});if(w>t1+.2)S.une('t1',S.X,()=>{voix(p,'han',.4);son('froisse',p)||foley(240,90,.3,.14)});if(w>t2+.1)S.une('t2',S.X,()=>{voix(p,'han',.6);son('succion',p,1)||foley(200,80,.4,.18);clameur(.6)})
   if(w>=t3){S.tenu=v;S.cueilli=S.X;S.etire=0;S.secoue=1;p.floor=S.b9;if(!son('cueille',p)){foley(1500,300,.05,.5);tone(300,1150,.07,'triangle',.26)}voix(p,'aie',.9);p.sonne=0;secousse(.5);clameur(1.2);cheer(1.1);S.role(p,[['moue',14],['applaudit',6]],2);poussiere(f.position.x,f.position.z,{n:6,v:.9,taille:.12,force:.4,haut:1.3,rayon:.10})}}
  else{
   const g=S.X-S.cueilli,k=clamp(g/.44),bas=etape(1.35,1.95,g),b=(1-bas)*etape(.16,.44,g);v.haut=S.h1*(1-k*k)*(k<1?1:0)+(k<1?.16*4*k*(1-k):0);v.x=vx+n*.95*k;v.z=vz+c*.95*k;const k2=clamp((g-.08)/.40);o.x=ox+n*.45*k2-c*.42*k2;o.z=oz+c*.45*k2+n*.42*k2
   Object.assign(Q[0],BOTTE,{assis:b,py:-.31*b,pdz:-.2*b,pgz:-.2*b,urx:-.50*(1-k)-.10*b,mdx:.40,mdy:mix(1.42,1.30,k)-.10*b,bouche:.65,sourcil:.8,clin:g>.9?.7:0});Object.assign(Q[1],{assis:b,py:-.31*b,pdz:-.2*b,pgz:-.2*b,mgx:-.36,mgy:mix(.62,.40,b),mgz:mix(-.05,.24,b),mdx:.36,mdy:mix(.62,.40,b),mdz:mix(-.05,.24,b),bouche:.6,clin:g>.8?.7:0,sourcil:.8})
   if(g>.42)S.une('chu',S.X,()=>{foley(280,80,.16,.3);boum(120,.16,.22);nuage(v,8,1.6,.28)});if(g>1.95){S.etat='part';S.quand=S.X}}}
 function fanes(S,d){const p=S.lui,f=decor.fanes;S.secoue=max(0,(S.secoue||0)-d*1.4);if(!S.fan){f.visible=false;return}
  if(S.tenu){const v=S.tenu,m=v.botte;f.visible=v.g.visible&&!!m;if(!m)return;mainDe(v,m[0],m[1],m[2],v1);const k=ease(clamp((S.X-S.cueilli)/.22));f.position.lerp(v1,S.X-S.cueilli<.24?k:1);f.quaternion.slerp(q1.setFromEuler(e9.set(.10*sin(S.X*7)-.10,v.h,-.22+.14*sin(S.X*9),'YXZ')),min(1,d*12));f.scale.setScalar(.95*(1-.14*k));return}
  if(p.head.visible&&!p.nue9){f.visible=false;return}
  S.fk=min(1,(S.fk||0)+d*4);p.face.updateWorldMatrix(true,false);f.visible=true;const k=S.fk,s=k<1?1.25*sin(k*2.1)/sin(2.1)*.8:1;v1.set(0,.50,.02).applyMatrix4(p.face.matrixWorld);p.face.getWorldQuaternion(q1);f.position.copy(v1);f.quaternion.copy(q1).multiply(q2.setFromEuler(e9.set(.10*sin(S.X*5.2)*Math.exp(-(S.X-S.quand)*.4)+.5*S.secoue*sin(S.X*31),0,.12*sin(S.X*4.3)+.4*S.secoue*cos(S.X*27),'XYZ')));f.scale.setScalar(.95*max(.01,s));if(S.etire){f.scale.y*=1+.16*S.etire;f.scale.x*=1-.10*S.etire;f.scale.z*=1-.10*S.etire}}
 E.actes.tete9={debut(S,p){auSol(p,'tetemains',.5);p.sonne=t+3},pas(S,p,x){p.mine9=x<2.6?'sonne':'furieux'}};E.actes.tete9.nom='tete9'
 const troupe=(o={})=>(S,u)=>{const p=S.lui,L=[[p]];if(S.etat==='vient')for(const q of S.place)L.push([{...q,floor:level(q.x,q.z),os:1}]);else if(S.etat==='cueille')L.push([{x:p.x,z:p.z,h:0,floor:p.floor+1.12,os:1}]);else if(S.etat==='pop'||S.etat==='tire'&&S.tirs===2&&S.X-S.quand>1.0)L.push([{x:p.x,z:p.z,h:0,floor:level(p.x,p.z)+1.45,os:1}],...S.duo.map(v=>[v]));else for(const v of S.duo)if(v.g.visible&&hypot(v.x-p.x,v.z-p.z)<3.6)L.push([v]);const k9=S.kc=clamp((S.kc||0)+(/cueille|pop/.test(S.etat)?.03:-.02));return {L,az:S.capv+mix(o.a0??-.18,o.a1??.18,u),D:mix(o.D??4.6,o.D1??4.0,u),y:o.y??1.25,vise:mix(o.vise??.62,1.15,ease(k9)),f:o.f??40}}
 const plans=[[5.2,troupe({D:5.0,D1:4.2})],[5.6,troupe({a0:.22,a1:-.10,D:3.9,D1:3.5,y:.80,vise:.72})],[8.6,troupe({a0:-.50,a1:-.30,D:4.6,D1:3.9,y:1.35,vise:.95})],[5.0,(S,u)=>({L:[[S.lui]],az:S.capv+mix(.30,.12,u),D:mix(3.0,2.6,u),y:1.15,vise:.85,f:38})],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 listeners.push((name,e)=>{const S=E.en;if(name==='draw'&&S?.dfane!==undefined&&S.lui?.agonie){fanes(S,S.dfane);S.dfane=0}})
 const fin=S=>{finPorte(S);decor.trou.visible=decor.fanes.visible=false;for(const v of Va.L){v.haut=0;v.roulis=0}},
  libre=Z.libre=(p,h,L)=>{const y=level(p.x,p.z),c=cos(h),n=sin(h);return L.every(([x,z])=>{const X=p.x+x*c+z*n,Z9=p.z-x*n+z*c;return hypot(X,Z9)<17&&abs(level(X,Z9)-y)<.12})},veut=C=>Z.on&&decor.fanes&&valets.pret&&C.p.root.visible&&C.p.agonie?.pose==='clou36'&&!C.p.sanstete11&&libre(C.p,C.p.h,[[-1,.44],[1,.44],[0,-1.15],[.4,-1.5],[-.4,-1.5],[0,1.1]])?40:0
 const champ=(x,z,az,D=4.6,L=2.5)=>{const s=sin(az),c=cos(az);for(const o of heap){const g=o?.g?.position;if(!g||o.quoi==='tete11')continue;const dev=(g.x-x)*s+(g.z-z)*c,lat=(g.x-x)*c-(g.z-z)*s,demi=mix(L,1.15,clamp(dev/D))+(o.f?.r||.4);if(dev<-.3||dev>D||abs(lat)>=demi)continue;const n=(lat<0?-1:1)*(demi+.05),X=x+s*dev+c*n,Z9=z+c*dev-s*n;if(hypot(X,Z9)>18)continue;g.y+=level(X,Z9)-level(g.x,g.z);g.x=X;g.z=Z9}}
 Z.outils={champ,v1,v2,v3,q1,q2,e9,etape,depuis,son,voix,sansNeige,mainDe,cote9}
 Object.assign(E.scenes,{
  navet:{pour:'v',titre:'Comme un navet',quand:veut,debut:debutNavet,pas:pasNavet,fin,plans,boucle:3},
  deterre:{pour:'d',titre:'Déterré comme un navet',quand:veut,debut:debutNavet,pas:pasNavet,fin,plans,boucle:3}})
}
//@@ acharne.js
'use strict'
const acharne={on:true,actif:false,p:null,n:0,vide:0,attente:6,debut:5,t:0,z:{},tete:null,voile:0}
{
 const A=acharne,{repere,ici,vers,tourne,duCorps,etatDe,cote9:cote11}=empoigne.outils,P=agonie.poses,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),alea=(a,b)=>a+(b-a)*Math.random(),dom=typeof document.createElement==='function'&&!!document.body
 lourds10.tete11=[3.4,.7]
 const peut=p=>A.on&&!R.software&&bot&&!wire&&p!==a&&a.hp>0&&!a.hors&&!roam?.active&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)&&!agonie.epargne
 fight.acheve=p=>{if(!peut(p))return false;Object.assign(A,{actif:true,p,n:0,vide:0,t:0,z:{},voile:0,vise:null,dit:0,nus:new Map(),coup:-1});A.S={y:0,vy:0,r:0,vr:0,f:0,ph:Math.random()*9,vx:0,vz:0,vh:0,plat:0,ecrase:0,ve:0};if(melee.actif)melee.cibler(p);bandeau();return true}
 fight.gisant=p=>A.actif&&p===A.p
 const couche=p=>p.k==='agonie'&&p.agonie?.phase==='acharne'
 function finir(){if(!A.actif)return;A.actif=false;A.vise=null;bandeau();closing=max(closing,1e-4)}
 A.finir=finir
 function oublier(){A.actif=false;A.p=null;A.S=null;A.voile=0;bandeau()}
 const L9=['tete','torse','brasG','brasD','jambeG','jambeD'],segs=Object.fromEntries(L9.map(z=>[z,{z,a:V(),b:V(),r:.2}]))
 const parti=z=>z==='tete'?!!A.p.sanstete11:z.startsWith('jambe')&&A.p.tronc10||A.p.corps?.perdu.has(z)
 function relever(){
  const p=A.p,o=etatDe(p).vu,S=segs;duCorps(S.tete.a,o,0,.86,0);duCorps(S.tete.b,o,0,1.0,0);S.tete.r=.44;duCorps(S.torse.a,o,0,p.tronc10?.28:.0,0);duCorps(S.torse.b,o,0,.52,0);S.torse.r=.34
  for(const i of [0,1]){const s=cote11(i),b=S[i?'brasD':'brasG'],j=S[i?'jambeD':'jambeG'];duCorps(b.a,o,s*.46,.45,0);b.b.copy(o.M[i]);b.r=.17;duCorps(j.a,o,s*.222,-.06,0);j.b.copy(o.P[i]);j.r=.19}
  return Object.values(S).filter(s=>!parti(s.z))
 }
 const proche=(s,x,z,v)=>{const ax=s.b.x-s.a.x,az=s.b.z-s.a.z,k=clamp(((x-s.a.x)*ax+(z-s.a.z)*az)/(ax*ax+az*az||1));v.copy(s.a).lerp(s.b,k);return hypot(v.x-x,v.z-z)-s.r}
 function viser(k){
  const c=controls(),h=c.strength>.35?c.dir:a.h,l=k==='kick'?.8:1.15,x=a.x-l*sin(h),z=a.z-l*cos(h);let m=9,o=null
  for(const s of relever()){let e=proche(s,x,z,v1)+.12*proche(s,a.x,a.z,v2);if(s.z==='torse')e+=.34;if(s.z==='tete')e+=.05;if(e<m){m=e;o={z:s.z,P:v1.clone()};o.P.y=v1.y}}
  return o
 }
 P.gisant=(p,o,G9,d)=>{const S=G9.ach||A.S;(G9.ventre?P.ventre:P.dos)(p,o,G9,d||.016);if(!S)return
  const h=p.h,x=S.ph,bas=S.plat*.10;o.b.y+=S.y-bas*.4;if(abs(S.r)>.001){q1.setFromAxisAngle(v3.set(sin(h),0,cos(h)),S.r);o.q.premultiply(q1);o.k.premultiply(q1)}
  for(const i of [0,1]){const s=cote11(i),f=S.f;o.M[i].y+=S.y+f*abs(sin(x*1.1+i*1.9))*.55;ici(v1,s*.12*f*sin(x*1.7),0,-.22*f*abs(sin(x+i)));ici(v2,0,0,0);o.M[i].add(v1.sub(v2));o.P[i].y+=S.y*.8+f*abs(sin(x*1.3+i*2.3))*.38}}
 const etat0=()=>({phase:'acharne',quoi:'acharne',pose:'gisant',i:0,passe:.3,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9})
 function etendre(){
  const p=A.p,G9=p.agonie;if(couche(p))return true
  if(p.k==='fall'){if(p.u<.56||p.air||p.alt>.02)return false;p.agonie=etat0();p.agonie.ach=A.S;Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null});return true}
  if(p.k==='agonie'&&G9){if(G9.enfoui){G9.phase='acharne';G9.ach=A.S;return true}
   if(G9.phase==='mort'&&G9.t>.5||G9.phase!=='mort'&&G9.phase!=='tronc'&&G9.phase!=='vit'){G9.ventre=G9.pose==='ventre';G9.pose='gisant';G9.i=(G9.i||0)+1;G9.passe=.25;G9.phase='acharne';G9.ach=A.S;return true}return G9.phase==='tronc'&&G9.pose!=='glisse'?(G9.ventre=true,G9.pose='gisant',G9.i++,G9.passe=.3,G9.phase='acharne',G9.ach=A.S,true):false}
  return false
 }
 function bouger(d){
  const p=A.p,S=A.S;if(p.agonie?.enfoui)S.vx=S.vz=S.vh=S.vy=S.y=S.r=S.vr=0;S.ph+=d*21*(.3+S.f);S.f*=Math.exp(-d*4.2);S.vy-=17*d;S.y+=S.vy*d;if(S.y<0){S.y=0;if(S.vy<-1.5){poussiere11(p.x+.4*sin(p.h),p.z+.4*cos(p.h),{n:7,v:1.6,taille:.3,force:.5,haut:.5,rayon:.4});foley(300,80,.12,.18);S.vy*=-.33;S.f=max(S.f,.25)}else S.vy=0}
  S.vr+=(-S.r*70-S.vr*8)*d;S.r+=S.vr*d;S.ve+=((S.plat-S.ecrase)*190-S.ve*13)*d;S.ecrase+=S.ve*d;p.body.scale.set(1+.20*S.ecrase,1+.05*S.ecrase,1-.44*S.ecrase)
  const l=hypot(S.vx,S.vz);if(l>.05){const x=p.x+S.vx*d,z=p.z+S.vz*d;if(hypot(x,z)<radius-1&&abs(level(x+.7*sin(p.h),z+.7*cos(p.h))-p.floor)<.12&&abs(level(x-.5*sin(p.h),z-.5*cos(p.h))-p.floor)<.12){p.x=x;p.z=z}else S.vx=S.vz=0;const f=Math.exp(-d*4.6);S.vx*=f;S.vz*=f;if((S.tr=(S.tr||0)+l*d)>.3){S.tr=0;poussiere11(p.x,p.z,{n:2,v:.8,taille:.3,force:.4,haut:.3})}}
  p.h+=S.vh*d;S.vh*=Math.exp(-d*5)
 }
 const poussiere11=(x,z,o)=>fumees.poussiere?.(x,level(x,z),z,o)
 const voisines={tete:['torse'],torse:['brasG','brasD'],brasG:['torse'],brasD:['torse'],jambeG:['jambeD','torse'],jambeD:['jambeG','torse']}
 const milieu=(z,v)=>{relever();const s=segs[z];return v.copy(s.a).lerp(s.b,z.startsWith('bras')?.6:.5)}
 function frapper(kind,h=a.dir){
  const p=A.p;if(!couche(p)||A.coup===a.act&&kind!=='onde')return false;A.coup=a.act
  const o=A.vise&&!parti(A.vise.z)?A.vise:viser(kind)||{z:'torse',P:milieu('torse',v1).clone()},S=A.S,c=p.corps,arme=kind==='hit'?(a.armed?a.weapon:'hands'):kind,lame=kind==='hit'&&a.armed&&(blades.has(arme)||arme==='spear'),masse=arme==='hammer'||kind==='slam'||kind==='onde',G9=a.k==='hit'&&a.geste
  let z=o.z;const X=o.P,fort=masse?1.6:kind==='kick'?1.05:kind==='rush'?1.3:kind==='barrel'?1.4:arme==='hands'?.62:arme==='axe'?1.2:.9,info={q:a,kind:'acharne',h,weapon:arme,geste:G9||null,cote:a.cote||1};A.n++;A.vide=0
  const lat=(X.x-p.x)*cos(p.h)-(X.z-p.z)*sin(p.h),lon=-(X.x-p.x)*sin(p.h)-(X.z-p.z)*cos(p.h);S.vy=max(S.vy,1.5+1.15*fort);S.f=min(1.2,S.f+.45*fort);S.vr+=clamp(-lat*3-sin(h-p.h)*1.4,-4,4)*fort
  const pousse=kind==='kick'?3.1:kind==='rush'?3.8:kind==='barrel'?2.6:masse?.5:.7;S.vx-=sin(h)*pousse;S.vz-=cos(h)*pousse;S.vh+=clamp(lon*cos(h-p.h+PI/2)*1.5,-3.4,3.4)*(kind==='kick'||kind==='rush'?1:.35)
  const k=A.z[z]=(A.z[z]||0)+1,fer=c&&c.fer[z]>0
  if(masse){S.ve+=7.5;S.plat=min(.62,S.plat+.13)}
  let fait='';const tombe=q=>{if(c&&c.fer[q]>0){c.fer[q]=0;signal('bare',{p,z:q,...info,kind:'sol'});fait='fer'}}
  if(fer){if(masse||lame||k>1||kind==='rush'||kind==='barrel')tombe(z);else cabosser(p,z,X,arme==='hands'?'hands':arme,{force:1,h});if(masse)for(const q of voisines[z])if(!parti(q)&&Math.random()<.75)tombe(q)}
  else if(lame&&gore)fait=trancher(z,k,h,info,arme)
  else if(z==='tete'&&!parti('tete')){marquer(p,'choc',a.cote||1,1);if(k%2===0)sauterDent(p)}
  else if(typeof marquerCorps==='function'&&z!=='tete')marquerCorps(p,z,'choc')
  effets(X,h,kind,arme,{lame,masse,fait,fort,z});reagir();A.vise=null;return true
 }
 A.frapper=frapper
 {const s0=say;say=(...x)=>{if(!A.actif||A.parle||!A.t)s0(...x)}}const dire=(...x)=>{A.parle=1;try{say(...x)}finally{A.parle=0}}
 function trancher(z,k,h,info,arme){
  const p=A.p,c=p.corps,m=(A.nus.get(z)||0)+1,faut=arme==='spear'?2:1;A.nus.set(z,m)
  if(z==='torse'){const manque=c.perdu.size+(p.sanstete11?1:0);if(m>=3&&manque>1&&!p.tronc10&&tronc10.fendre){fendre11(h);return 'buste'}c.coups.torse=min(2,c.coups.torse+1);signal('cut',{p,z,n:c.coups.torse,...info,kind:'sol'});return 'plaie'}
  if(m<faut){signal('cut',{p,z,n:1,...info,kind:'sol'});return 'plaie'}
  if(z==='tete'){decapiter(h);return 'tete'}
  c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;if(z==='brasG'&&hasShield(p)){p.ecu=false;signal('shield',{p,...info})}if(z==='brasD'&&p.armed)fight.unhand?.(p,h,2.4)
  signal('lost',{p,z,...info});const o=[...heap].reverse().find(x=>x.kind==='membre'&&x.owner===p&&!x.vu11);if(o){o.vu11=true;const M=milieu(z,v2);o.g.position.set(M.x,max(o.g.position.y,p.floor+.4),M.z);o.v.set(-sin(h)*1.5+alea(-.9,.9),alea(3.2,4.3),-cos(h)*1.5+alea(-.9,.9))}return 'membre'
 }
 let boule=null;const cous=new Map()
 function cou(p){const peau=p.skinMat.color.getHex();let o=cous.get(peau);if(!o)cous.set(peau,o={disque:saignee.coupe(.165,peau,{cle:'cou'+peau,n:30,faisceaux:6,os:[[0,.05,.30]]}),tube:new T.CylinderGeometry(.165,.18,.17,26,1,true)});return o}
 function decapiter(h){
  const p=A.p;if(p.sanstete11)return;teteNue(p,true);boule??=new T.IcosahedronGeometry(.43,2);p.root.updateMatrixWorld(true);const G9=new T.Group(),n=new T.Group(),f=new T.Mesh(boule,saignee.matiereCoupe),c=cou(p),x=V();f.visible=false;G9.add(f,n);world.add(G9)
  const y0=p.face.position.y;x.set(0,y0,0);p.body.localToWorld(x);G9.position.copy(x);p.body.getWorldQuaternion(G9.quaternion);n.position.y=-y0
  const morceau=(par,y,sens)=>{const g=new T.Group(),d9=new T.Mesh(c.disque,saignee.matiereCoupe),tb=new T.Mesh(c.tube,p.skinMat);g.position.y=y;if(sens<0)g.rotation.x=PI;d9.position.y=.005;tb.position.y=-.083;tb.castShadow=d9.castShadow=true;g.add(d9,tb);par.add(g);return g}
  p.sanstete11={G9,n,L:[morceau(n,y0-.46,-1),morceau(p.body,.60,1)],parents:[p.head.parent,p.face.parent]};n.add(p.head,p.face);n.updateMatrixWorld(true)
  const s=Math.random()<.5?-1:1,w=p.h+PI,o=toss(G9,[.43,.43,.43],G9.position.clone(),G9.quaternion.clone(),[sin(p.h)*1.7-sin(h)*1.1+s*cos(p.h)*.8,4.3,cos(p.h)*1.7-cos(h)*1.1-s*sin(p.h)*.8],{owner:p,kind:'membre',spin:9,quoi:'tete11'});A.tete=o;o.vu11=true
  saignee.ouvrir({p,noeud:p.sanstete11.L[1],y:.03,quoi:'tronc',leve:.7,force:1.2,dehors:[0,.12],fixe:true});saignee.ouvrir({p,o,noeud:p.sanstete11.L[0],y:.03,quoi:'bout',leve:.1,force:.6});p.sonne=t+4
 }
 function recoller(p){const S=p.sanstete11;if(!S)return;S.parents[0].add(p.head);S.parents[1].add(p.face);for(const g of S.L)g.removeFromParent();S.G9.removeFromParent();const i=heap.findIndex(o=>o.g===S.G9);if(i>=0)heap.splice(i,1);p.sanstete11=null;if(A.tete?.g===S.G9)A.tete=null}
 A.recoller=recoller;A.decapiter=decapiter
 function fendre11(h){
  const p=A.p,s=a.cote||1,{G9,cb,ch,haut9}=tronc10.fendre(p,h,s,true);if(p.agonie)p.agonie.tronc=true
  const o=toss(G9,[.4,.45,.3],G9.position.clone(),G9.quaternion.clone(),[-sin(p.h)*1.5-sin(h)*.5,2.6,-cos(p.h)*1.5-cos(h)*.5],{owner:p,kind:'membre',spin:1.2,quoi:'bas'});o.droit10=haut9.clone();o.vu11=true;A.S.vx+=sin(p.h)*2.1;A.S.vz+=cos(p.h)*2.1
  for(let i=0;i<2;i++)saignee.ouvrir({p,o,noeud:cb,y:.03,quoi:'tronc',leve:.7,force:1.1,dehors:[alea(-.3,.3),alea(-.3,.3)],fixe:true});saignee.ouvrir({p,noeud:ch,y:.03,quoi:'bout',leve:.05,force:1})
 }
 const plumes=(X,n)=>{const g=apparat.outils.grains;for(let i=0;i<n;i++){const w=alea(0,tau),v=alea(.4,1.6);g.jette(3,X.x,X.y+alea(0,.3),X.z,sin(w)*v,alea(1.2,2.8),cos(w)*v,alea(.05,.10),alea(1.4,2.6),[0xffffff,0xf4ead2,0xe9dcc4][i%3])}}
 function effets(X,h,kind,arme,{lame,masse,fait,fort,z}){
  const y=max(X.y,A.p.floor+.25),coupe9=fait==='membre'||fait==='tete'||fait==='buste';hitStop=max(hitStop,coupe9?.085:masse?.07:.035);jolt?.(h,coupe9||masse?1.1:.55)
  if(lame&&gore&&fait!=='fer'){saignee.gicler(X.x,y,X.z,h,{n:coupe9?22:12,v:coupe9?3.6:2.6,ouvert:2.2,haut:coupe9?3:2.2,taille:.034});saignee.tache?.(X.x,X.z,coupe9?.6:.34,{genre:3,h:alea(0,tau),etire:1.1,vie:90})}
  if(fait==='fer'||arme!=='hands'&&kind==='hit')fumees.etincelles?.(X.x,y+.1,X.z,h+PI,{n:fait==='fer'?14:6,v:3.4,taille:.018,ouvert:3})
  poussiere11(X.x,X.z,{n:Math.round(6+7*fort),v:1.5+1.3*fort,taille:.26+.14*fort,force:.55,haut:.6,rayon:.25});if(masse){fumees.onde?.(X.x,A.p.floor,X.z,2.6,.8);boum11(56,.5)}
  if(!lame||!gore||coupe9)starBurst(X.x,y+.2,X.z,coupe9?6:5,2.8);if(!gore&&(A.n%2||z==='tete'))plumes(X,7)
  if(!fight.knock?.(A.p,a,kind==='onde'||kind==='slam'?'slam':kind,null)){tone(155,43,.2,'triangle',.18);foley(970,190,.16,.34)}if(coupe9){foley(2600,300,.2,.26);foley(900,110,.16,.26)}if(kind==='kick'||arme==='hands')tone(120,60,.14,'triangle',.16)
 }
 const boum11=(f,v)=>{tone(f,f*.45,.5,'triangle',v);foley(260,60,.5,v)}
 const mots=[[3,'La victoire est déjà à toi !'],[6,'Il a compris.'],[9,'Le héraut soupire\u2026'],[12,'Je crois qu\u2019il a VRAIMENT compris.'],[16,'Un enfant demande quand ça finit.'],[20,'Même les corbeaux regardent ailleurs.'],[26,'Le sable porte plainte.'],[34,'On va manquer de brouettes.'],[45,'Le héraut est parti dîner.']]
 function reagir(){
  const n=A.n;tribunes.joie[0]=min(1.5,tribunes.joie[0]+(n<7?.5:.16));cheer(n<7?.75:.35);if(n===2){tribunes.ola.prete=0;tribunes.lancerOla?.()}Object.assign(cohue.saut,{t,f:n<5?.5:.8,h:atan2(A.p.x,A.p.z),k:0});A.voile=clamp((n-4)/7)*.8
  const m=mots.find(x=>x[0]===n);if(m){A.dit=t+.55;A.mot=m[1]}bandeau()
 }
 listeners.push((name,e)=>{
  if(name==='mend'){recoller(e.p);e.p.body.scale.set(1,1,1);return}
  if(name==='round'||name==='town'){for(const p of fighters){recoller(p);p.body.scale.set(1,1,1)}oublier();return}
  if(name==='gore'&&!e.on){for(const p of fighters)recoller(p);return}
  if(A.tete)A.tete.life=1e9
  if(name==='act'&&A.actif&&e.p===a&&couche(A.p)){
   if(!['hit','kick','rush'].includes(e.k))return;const o=A.vise=viser(e.k);if(!o)return;const L=hypot(o.P.x-a.x,o.P.z-a.z);if(L<3.4){a.dir=atan2(a.x-o.P.x,a.z-o.P.z);if(e.k==='kick')a.tir10={vers10:a.dir,frappe10:''}}return}
  if(name!=='tick')return
  if(!A.actif){if(A.p?.agonie?.phase==='acharne'&&A.S&&!roam.active)bouger(e.d);return}
  const p=A.p,d=e.d;A.t+=d;if(A.t>.1)juger();apparat.outils.grains.vit(d);if(!p||p.hp>0||p.absent){finir();return}
  p.pose9=0;a.tenue=1;a.rushReady=min(a.rushReady,t);if(typeof recul==='object')a.jambes=recul.reserve;for(const q of fighters)if(q!==a&&q!==p&&!q.hors){q.wait=9;q.guarding=false;q.mine9='rire'}
  if(typeof hintIn==='number'&&hintIn>0)hintIn=max(hintIn,.5);if(A.dit&&t>A.dit){A.dit=0;dire(A.mot,2.2);if(A.n===9){tone(330,196,.7,'sine',.06);foley(500,220,.6,.05)}}
  if(!fingers.size){const k=min(1,d*1.7);pitch=mix(pitch,max(pitch,.62),k);if(camera.aspect>1)zoom=mix(zoom,min(zoom,6.5),k);if(fight.locked)yaw+=1.9*d}
  if(!etendre()){A.vide=0;return}bouger(d);p.mine9=p.sanstete11?'sonne':A.S.f>.3?'aie':'ko';toucher()
  if(a.k&&a.k!=='fall'||a.air||a.carry||aiming)return;A.vide+=d;const T0=A.n?A.attente:A.debut;if(dom){const k=clamp(1-A.vide/T0);if(abs(k-A.montre)>.02){A.montre=k;boite?.style.setProperty('--reste',k.toFixed(3))}}if(A.vide>=T0&&a.k!=='fall')finir()
 })
 function toucher(){
  if(a.done||!['hit','kick','rush'].includes(a.k)||!A.vise)return;const u=a.u,g=a.geste?gestes[a.geste]:null,tot=a.k==='hit'?(g?g.at[0]-.05:.30):a.k==='kick'?.34:rushStart,tard=a.k==='hit'?(a.geste==='plongeant'?.64:g?mix(g.at[0],g.at[1],.7):.50):a.k==='kick'?.47:.70;if(u<tot)return
  const L=proche(segs[A.vise.z],a.x,a.z,v3),portee=a.k==='hit'?fight.reach(a)+.25:a.k==='kick'?1.5:.75
  if(a.k==='hit'&&a.armed&&a.sword.visible){const S=relever(),l=allonge9[a.weapon]||1.3;a.sword.updateWorldMatrix(true,false);let m=.10,o=null;for(let i=1;i<8;i++){a.sword.localToWorld(v1.set(0,0,-mix(.3,l,i/7)));for(const s of S){const ax=v2.subVectors(s.b,s.a),k=clamp(v3.subVectors(v1,s.a).dot(ax)/(ax.lengthSq()||1)),e=v3.copy(s.a).addScaledVector(ax,k).distanceTo(v1)-s.r;if(e<m){m=e;o={z:s.z,P:v3.clone()}}}}if(o){if(o.z!=='torse'||A.vise.z==='torse')A.vise=o;a.done=true;frapper('hit');return}}
  if(u>=tard&&L<portee){a.done=true;frapper(a.k)}
 }
 {const i0=impact;impact=(p,h,force,objet=false,kind=objet?'barrel':'hit')=>{if(A.actif&&p===A.p){if(objet||kind==='onde'||kind==='slam'){A.coup=-1;A.vise=null}frapper(kind,h);return true}if(A.actif&&p===a)return false;return i0(p,h,force,objet,kind)}}
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>A.actif&&q===A.p?false:t0(p,q,u,L)}
 {const f0=fight.able;fight.able=(p,k,ask)=>A.actif&&p===a&&k==='grip'?false:f0?f0(p,k,ask):true}
 {const s0=fight.strike;fight.strike=p=>{if(A.actif&&p===a&&couche(A.p)&&!p.next&&!armless(p)&&(!touch||touch.done))p.next={k:'plongeant'};s0(p)}}
 {const c0=agonie.clore;agonie.clore=d=>{if(!A.actif)c0(d)}}
 {const c0=contacts;contacts=(...r)=>{
  const p=A.p;if(!A.actif||!p||!couche(p))return c0(...r);terrain(a);if(a.air||abs(a.floor-p.floor)>.5)return
  const s=sin(p.h),c=cos(p.h),l0=p.tronc10?-.1:-.72,l1=p.sanstete11?.75:1.05,u=clamp((a.x-p.x)*s+(a.z-p.z)*c,l0,l1),x=p.x+u*s,z=p.z+u*c,dx=a.x-x,dz=a.z-z,L=hypot(dx,dz)||.001,need=.74;if(L<need){a.x+=dx/L*min(need-L,.06);a.z+=dz/L*min(need-L,.06);terrain(a)}}}
 {const l0=fight.label;fight.label=()=>A.actif&&couche(A.p)&&!a.k?'Frappe':l0?.()||''}
 let boite=null,ecrit='',mots11=null
 if(dom){boite=make('div','triomphe');boite.id='triomphe';boite.hidden=true;boite.setAttribute('role','status');const m=make('div','mots'),h=make('b'),s=make('small'),q=make('button','fini');q.type='button';q.id='terminer';q.textContent='Terminer';h.textContent='Victoire !';mots11=s;m.append(h,s);boite.append(m,q);document.body.append(boite)
  q.addEventListener('click',()=>{if(A.actif&&!paused){tone(660,990,.1,'triangle',.07);finir()}})}
 function bandeau(){
  if(!boite)return;const on=A.actif;if(boite.hidden===on){boite.hidden=!on;document.body.classList.toggle('acharne',on);A.montre=1;boite.style.setProperty('--reste',1)}if(!on)return
  const n=A.n,x=n?(n>1?n+' coups de plus':'Un coup de plus'):'Frappe encore, si tu veux';if(x!==ecrit){ecrit=x;mots11.textContent=x;boite.classList.remove('tape');void boite.offsetWidth;if(n)boite.classList.add('tape')}
 }
 A.bandeau=bandeau
 listeners.push((name,e)=>{if(name==='tick'&&A.actif&&couche(A.p))for(const o of barrels)if(o.state==='air'&&!o.spent&&o.y<A.p.floor+1.1&&hypot(o.x-A.p.x-.3*sin(A.p.h),o.z-A.p.z-.3*cos(A.p.h))<1.05){o.spent=true;o.vy=2.2;o.vx*=-.2;o.vz*=-.2;A.coup=-1;A.vise=null;frapper('barrel',o.dir??a.h)}})
}
//@@ effigie.js
'use strict'
const effigie12={poses:{},toile:null,u:null,mat:null,rangs:{pierre:0,bronze:1,dore:2}}
{
 const E=effigie12,Q=()=>new T.Quaternion(),e1=new T.Euler(),q1=Q(),q2=Q(),q3=Q(),v1=V(),v2=V(),v3=V(),v4=V(),m1=new T.Matrix4(),m3=new T.Matrix3(),ax=V(),pl=V(),mi=V(),ha=V(),cote=i=>i?1:-1
 let modele=null
 const appeler=look=>{const p=modele??=Object.assign(fighter(blue),{light:1});Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,geste:null,cote:0,armed:true,air:null,ride:null,pose:null,point:null})
  if(!p.root.parent)world.add(p.root);p.root.visible=true;p.root.position.set(0,0,0);p.root.rotation.set(0,0,0);if(p.outfit!=='armure')wear(p,'armure',true);dress(p,{...starter,...look});return p}
 const congedier=p=>{p.root.visible=false;for(const o of [p.root,p.shadow,p.accents.stars,p.accents.swipe])o?.parent?.remove(o)}
 const neuf=()=>({b:V(0,.712,0),q:Q(),k:Q(),h:Q(),M:[V(),V()],C:[V(),V()],P:[V(),V()],G:[V(),V()],F:[Q(),Q()],lame:null,ecu:null,objets:[],terrasse:1,arme:'sword'})
 const outils=o=>({
  corps(x,y,z,rx=0,ry=0,rz=0,part=.35){o.b.set(x,y,z);o.q.setFromEuler(e1.set(rx,ry,rz,'YXZ'));o.k.setFromEuler(e1.set(rx*part,ry*.5,rz*.3,'YXZ'));return this},
  tete(rx=0,ry=0,rz=0){o.h.setFromEuler(e1.set(rx,ry,rz,'YXZ'));return this},
  main(i,x,y,z,c=[cote(i)*.8,-.6,.5],sol=false){const M=o.M[i].set(x,y,z);if(!sol)M.applyQuaternion(o.q).add(o.b);o.C[i].set(...c);if(!sol)o.C[i].applyQuaternion(o.q);return this},
  pied(i,x,z,{y=0,g=[cote(i)*.15,.05,-1],rx=0,ry=-cote(i)*.16}={}){o.P[i].set(x,.151+y,z);o.G[i].set(...g).normalize();o.F[i].setFromEuler(e1.set(rx,ry,0,'YXZ'));return this},
  lame(d,t9=[-1,0,0]){o.lame={d:V(...d).normalize(),t:V(...t9)};return this},
  ecu(face,haut=[0,1,0]){o.ecu={f:V(...face).normalize(),h:V(...haut)};return this},
  posee(quoi,p,d,t9){o[quoi+'0']={p:V(...p),d:V(...d).normalize(),t:V(...t9)};return this},
  objet(f){o.objets.push(f);return this}})
 function bras(p,arm,but,pole){
  const {shoulder,hand,elbow,f,b}=arm,A=shoulder.position;ax.copy(but).sub(A);let n=ax.length()||.001;ax.divideScalar(n);n=clamp(n,.2,.672);but.copy(A).addScaledVector(ax,n);pl.copy(pole).addScaledVector(ax,-pole.dot(ax));if(pl.lengthSq()<1e-4)pl.set(f*.54,-.84,.77).addScaledVector(ax,-(f*.54*ax.x-.84*ax.y+.77*ax.z));pl.normalize()
  mi.copy(A).lerp(but,.5).addScaledVector(pl,sqrt(max(.002,.34*.34-n*n*.25)));elbow.position.copy(mi);hand.position.copy(but);shoulder.rotation.z=f*.12*clamp((but.y-A.y)*2,-1,2.4)
  ferrer13(b,A,mi,but,pl)
 }
 const viser=(q,d,t9)=>{v3.copy(d).negate();v1.copy(t9).addScaledVector(d,-t9.dot(d));if(v1.lengthSq()<1e-4)v1.set(d.z,0,-d.x);v1.normalize();v2.crossVectors(v3,v1);return q.setFromRotationMatrix(m1.makeBasis(v1,v2,v3))}
 function tenirPose(p,o){
  const r=p.root,B=p.body;p.rig.position.set(0,.68,0);p.rig.rotation.set(0,0,0);B.position.copy(o.b);B.quaternion.copy(o.q);for(const t9 of [p.head,p.face]){t9.position.y=.943;t9.quaternion.copy(o.h)}p.plume.rotation.set(0,0,0);const inv=Q().copy(o.q).invert()
  for(let i=0;i<2;i++)bras(p,p.hands[i],v4.copy(o.M[i]).sub(o.b).applyQuaternion(inv).clone(),o.C[i].clone().applyQuaternion(inv))
  for(let i=0;i<2;i++){
   const l=p.legs[i],f=cote(i),{leg,knee,foot}=l;leg.position.set(f*.222,0,0);leg.rotation.set(0,0,0);ha.set(f*.222,.036,0).applyQuaternion(o.k).add(o.b).sub(leg.position);const C=o.P[i].clone().sub(leg.position)
   ax.copy(C).sub(ha);let n=ax.length()||.001;ax.divideScalar(n);if(n>.678){n=.678;C.copy(ha).addScaledVector(ax,n)}pl.copy(o.G[i]).addScaledVector(ax,-o.G[i].dot(ax));if(pl.lengthSq()<1e-4)pl.set(0,0,-1).addScaledVector(ax,ax.z);pl.normalize()
   mi.copy(ha).lerp(C,.5).addScaledVector(pl,sqrt(max(.0015,.34*.34-n*n*.25)));knee.position.copy(mi);l.b.knee.position.copy(mi);foot.position.copy(C);foot.quaternion.copy(o.F[i]);frame3(l.b.thigh,ha,mi,pl);frame3(l.b.shin,mi,C,pl);frame3(l.b.knee,ha,C,pl,.5,true);l.b.knee.position.copy(mi)}
  p.sword.visible=!!o.lame;if(o.lame)p.sword.quaternion.copy(inv).multiply(viser(q2,o.lame.d,o.lame.t));p.shield.visible=!!o.ecu
  if(o.ecu){v3.copy(o.ecu.f).negate();v1.crossVectors(o.ecu.h,v3).normalize();v2.crossVectors(v3,v1);p.shield.quaternion.copy(inv).multiply(q2.setFromRotationMatrix(m1.makeBasis(v1,v2,v3)));p.shield.position.set(0,0,-.129).applyQuaternion(p.shield.quaternion)}
  p.sheath.visible=!o.lame&&!o.lame0&&o.arme==='sword';for(const m of p.hands)m.garde9=null;if(figurines.pret&&!R.software)tenir(p,1)
  if(typeof ajuster==='function'){const e=p.emp9;p.emp9={actif:true};p.plis9=null;ajuster(p,0);p.emp9=e}
  r.updateMatrixWorld(true)
 }
 const formes={heaume:(k,n)=>stock('heaume-'+k,()=>forgeHead(k),n),
  ecu:(k,b9,n)=>{const arme=k==='ecu'||k==='targe',e=blasons[b9]?b9:'croix';return stock('ecu-'+k+(arme?'-'+e:''),()=>forgeShield(k,arme&&blasons[e].art),n)},
  cimier:(k,h,n)=>{const c=k==='eventail'&&frontPris9.has(h)?'-court':'',m=mariages[h]===k&&cimierMarie(k,h,n);return m||stock('cimier-'+k+c,()=>forgeCrest(k+c),n)},
  arme:(p,k,n)=>{const f=facon9(p,k);return stock('arme'+k+(f?'-'+f:''),()=>forgeWeapon(k,f),n)},
  garde:(p,n)=>{const f=facon9(p,'sword');return stock('poignee'+(f?'-'+f:''),()=>poignee9(f),n)},
  corps:(p,n)=>p.coupe&&figurine('suit-'+p.coupe,n)||stock('suit',forgeSuit,n)}
 E.formes=formes
 const aretes=new WeakMap()
 function arete(g){
  let A=aretes.get(g);if(A)return A;const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,n=P.length/3,J=g.attributes.skinIndex,ch=new Int32Array(n),vu=new Map();let k=0
  for(let i=0;i<n;i++){const c=((Math.round((P[i*3]+3)*2200)*16384+Math.round((P[i*3+1]+3)*2200))*16384+Math.round((P[i*3+2]+3)*2200))*32+(J?J.getX(i):0);let q=vu.get(c);if(q===undefined)vu.set(c,q=k++);ch[i]=q}
  const NX=new Float32Array(k*3),S=new Float32Array(k),W=new Float32Array(k);for(let i=0;i<n;i++)for(let c=0;c<3;c++)NX[ch[i]*3+c]+=N[i*3+c];for(let i=0;i<k;i++){const l=hypot(NX[i*3],NX[i*3+1],NX[i*3+2])||1;for(let c=0;c<3;c++)NX[i*3+c]/=l}
  for(let t9=0;t9<I.length;t9+=3)for(let e=0;e<3;e++){const a9=I[t9+e],b9=I[t9+(e+1)%3],p=ch[a9],q=ch[b9];if(p===q)continue;const x=P[b9*3]-P[a9*3],y=P[b9*3+1]-P[a9*3+1],z=P[b9*3+2]-P[a9*3+2],l=hypot(x,y,z)||1;S[p]+=(NX[p*3]*x+NX[p*3+1]*y+NX[p*3+2]*z)/l;W[p]++;S[q]-=(NX[q*3]*x+NX[q*3+1]*y+NX[q*3+2]*z)/l;W[q]++}
  A=new Float32Array(n);for(let i=0;i<n;i++)A[i]=clamp(.5-1.15*S[ch[i]]/max(1,W[ch[i]]));aretes.set(g,A);return A}
 class Coulee{
  constructor(){this.L=[]}
  pose(g,W,{os=null,role=null,ton=1,matiere=0,plis=null,uv=null,plaque=false,roles=null}={}){if(g?.attributes?.position?.count>3)this.L.push({g,W:W.clone(),os:os&&os.map(b=>b.clone()),role,ton,matiere,plis,uv,plaque,roles});return this}
  forme(){let r;const g=this.couler();while(!(r=g.next()).done);return r.value}
  *couler(){
   let n=0,f=0;for(const {g} of this.L){n+=g.attributes.position.count;f+=g.index.count}
   const P=new Float32Array(n*3),N=new Float32Array(n*3),D=new Float32Array(n*3),R0=new Float32Array(n*3),F=new Float32Array(n*4),U=new Float32Array(n*2).fill(-1),J=new Float32Array(n*4),I=n>65535?new Uint32Array(f):new Uint16Array(f),v=V(),w=V();let o=0,e=0
   for(const {g,W,os,role,ton,matiere,plis,uv,plaque,roles} of this.L){
    const A=g.attributes,p=A.position,k=A.normal,d=A.dye,j=A.skinIndex,sw=A.skinWeight,c=p.count,Ws=os?os.map(b=>new T.Matrix4().multiplyMatrices(W,b)):[W],Ns=Ws.map(q=>new T.Matrix3().getNormalMatrix(q)),ar=arete(g),deux=os&&sw&&sw.itemSize===4&&roles
    yield;for(let i=0;i<c;i++){if(i%2500===2499)yield
     const x=o+i,b=os?j.getX(i):0;v.fromBufferAttribute(p,i);w.fromBufferAttribute(k,i);const r=role??(roles?roles[Math.round(d?d.getX(i)*(roles.ech||1):0)]??4:Math.round(d.getX(i))),z=d&&!roles?d.getZ(i):0;R0[x*3]=v.x;R0[x*3+1]=v.y;R0[x*3+2]=v.z
     if(plis&&b===0&&z>.02&&z<.5){const s=min(1,z/.48);v2.copy(v).addScaledVector(w,.004);ajustage.plier(v,s,plis.A,plis.C);ajustage.plier(v2,s,plis.A,plis.C);w.copy(v2).sub(v).normalize()}
     if(deux){v1.set(0,0,0);v3.set(0,0,0);for(let q=0;q<4;q++){const s=sw.getComponent(i,q);if(!s)continue;const h=j.getComponent(i,q);v4.copy(v).applyMatrix4(Ws[h]);v1.addScaledVector(v4,s);v4.copy(w).applyMatrix3(Ns[h]);v3.addScaledVector(v4,s)}v.copy(v1);w.copy(v3).normalize()}
     else{v.applyMatrix4(Ws[b]||W);w.applyMatrix3(Ns[b]||Ns[0]).normalize()}
     v.toArray(P,x*3);w.toArray(N,x*3);D[x*3]=r;D[x*3+1]=(d?d.getY(i)*(roles?.ton||1):1)*ton;D[x*3+2]=r>23.5?z:0;F[x*4]=1;F[x*4+1]=ar[i];F[x*4+2]=1;F[x*4+3]=matiere;J[x*4]=os&&!roles?b:20;if(uv){const h=uv.getX(i);if(plaque){U[x*2]=h;U[x*2+1]=uv.getY(i)*.6655+.0006}else if(h>=0){U[x*2]=.002+h*.246;U[x*2+1]=.670+uv.getY(i)*.327}}}
    const X=g.index;for(let i=0;i<X.count;i++)I[e++]=o+X.getX(i);o+=c;yield}
   const G=new T.BufferGeometry(),set=(k,x,s)=>G.setAttribute(k,new T.BufferAttribute(x,s));set('position',P,3);set('normal',N,3);set('dye',D,3);set('repos',R0,3);set('fonte',F,4);set('drap12',U,2);set('skinIndex',J,4);G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingSphere();G.computeBoundingBox();return G}
 }
 const souder=(A,B)=>{if(!B)return A;const n=A.attributes.position.count,m=B.attributes.position.count,G=new T.BufferGeometry();for(const k in A.attributes){const a9=A.attributes[k],b9=B.attributes[k],x=new Float32Array((n+m)*a9.itemSize);x.set(a9.array);x.set(b9.array,n*a9.itemSize);G.setAttribute(k,new T.BufferAttribute(x,a9.itemSize))}const a9=A.index.array,b9=B.index.array,I=n+m>65535?new Uint32Array(a9.length+b9.length):new Uint16Array(a9.length+b9.length);I.set(a9);for(let i=0;i<b9.length;i++)I[a9.length+i]=b9[i]+n;G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingSphere();G.computeBoundingBox();A.dispose();B.dispose();return G}
 E.souder=souder
 const partage=(G,choix)=>{const D=G.attributes.dye.array,X=G.index.array,L=[[],[]];for(let i=0;i<X.length;i+=3)L[choix(D[X[i]*3])?1:0].push(X[i],X[i+1],X[i+2]);return L.map(I=>{const vu=new Map(),R9=[],J=I.map(i=>{let k=vu.get(i);if(k===undefined){vu.set(i,k=R9.length);R9.push(i)}return k}),g=new T.BufferGeometry();for(const k in G.attributes){const o=G.attributes[k],s=o.itemSize,x=new Float32Array(R9.length*s);R9.forEach((i,q)=>{for(let c=0;c<s;c++)x[q*s+c]=o.array[i*s+c]});g.setAttribute(k,new T.BufferAttribute(x,s))}g.setIndex(new T.BufferAttribute(R9.length>65535?new Uint32Array(J):new Uint16Array(J),1));return g})}
 const plume=k=>k===hue.plumeA||k===hue.plumeB
 function* alleger(G,but){
  if(typeof alleger11!=='function'||G.index.count/3<=but)return G;const [A,B]=partage(G,plume);let b9=B.index.count/3,P=B;if(b9>but*.34){P=yield* alleger11(B,floor(but*.34));if(P!==B)B.dispose();b9=P.index.count/3}
  const C=yield* alleger11(A,but-b9);if(C!==A)A.dispose();G.dispose();return b9?souder(C,P):(C.computeBoundingBox(),C)}
 E.ombrer=ombrer
 function* ombrer(G,{sol=-.3}={}){
  const P=G.attributes.position.array,N=G.attributes.normal.array,I=G.index.array,F=G.attributes.fonte.array,n=P.length/3,B=G.boundingBox,h=max(.046,((B.max.x-B.min.x)*(B.max.y-B.min.y)*(B.max.z-B.min.z)/150000)**(1/3)),x0=B.min.x-h*2,y0=B.min.y-h*2,z0=B.min.z-h*2,nx=Math.ceil((B.max.x-x0)/h)+3,ny=Math.ceil((B.max.y-y0)/h)+3,nz=Math.ceil((B.max.z-z0)/h)+3,V9=new Uint8Array(nx*ny*nz)
  const met=(x,y,z)=>{V9[(floor((z-z0)/h)*ny+floor((y-y0)/h))*nx+floor((x-x0)/h)]=1}
  for(let t9=0;t9<I.length;t9+=3){const a9=I[t9]*3,b9=I[t9+1]*3,c9=I[t9+2]*3,l=max(hypot(P[b9]-P[a9],P[b9+1]-P[a9+1],P[b9+2]-P[a9+2]),hypot(P[c9]-P[a9],P[c9+1]-P[a9+1],P[c9+2]-P[a9+2]),hypot(P[c9]-P[b9],P[c9+1]-P[b9+1],P[c9+2]-P[b9+2])),k=min(24,max(1,Math.ceil(l/h/.8)));for(let i=0;i<=k;i++)for(let j=0;j<=k-i;j++){const u=i/k,w=j/k,s=1-u-w;met(P[a9]*s+P[b9]*u+P[c9]*w,P[a9+1]*s+P[b9+1]*u+P[c9+1]*w,P[a9+2]*s+P[b9+2]*u+P[c9+2]*w)}if(t9%9000===0)yield}
  const D=[];for(let i=0;i<44;i++){const y=1-(i+.5)/22,r=sqrt(1-y*y),a9=i*2.39996;D.push([r*cos(a9),y,r*sin(a9)])}const pas=[1,2,3,4.2,5.6,7.2,9,11.2],plein=(x,y,z)=>{if(y<sol)return 1;const i=floor((x-x0)/h),j=floor((y-y0)/h),k=floor((z-z0)/h);return i<0||j<0||k<0||i>=nx||j>=ny||k>=nz?0:V9[(k*ny+j)*nx+i]}
  for(let i=0;i<n;i++){
   const a9=i*3,X=N[a9],Y=N[a9+1],Z=N[a9+2],x=P[a9]+X*h*1.25,y=P[a9+1]+Y*h*1.25,z=P[a9+2]+Z*h*1.25;let s=0,o=0,cs=0,co=0
   for(const [dx,dy,dz] of D){const c=dx*X+dy*Y+dz*Z;if(c<.1)continue;let m=0;for(let q=0;q<8;q++){const l=pas[q]*h;if(plein(x+dx*l,y+dy*l,z+dz*l)){m=1-q*.1;break}}s+=c;o+=c*m;if(dy>.3){cs++;co+=m}}
   F[i*4]=s?1-o/s:1;F[i*4+2]=cs?(1-co/cs)*clamp(.45+Y*.8):0;if(i%1400===0)yield}
 }
 function drape(p,{vent=.3,souffle=.5,plis=5,creux=1,long=1,phase=.4,sol=-9,serre=0,ouvre=0}={},nu,nv){
  const W=p.cape.matrixWorld,L0=.985*long,dos=[];let y=0,z=0,x=0;for(let j=0;j<=nv;j++){const v=j/nv,th=mix(.06,1.18*souffle,ease(v*1.12))+.26*souffle*sin(v*5.6+phase*2)*ease(v*2);dos.push([x,y,z]);const s=L0/nv;y-=cos(th)*s;z+=sin(th)*s;x+=vent*(.2+1.35*v)*s*(.55+.45*sin(v*3.1+.4))}
  const larg=v=>(.32+.168*v)*(1+(.30*souffle+ouvre)*v*v-serre*v),garde=v=>.118+.095*ease(v/.46)+.115*ease((v-.46)/.33),au=(u,v,out)=>{
   const j=min(nv-1,floor(v*nv)),k=v*nv-j,A=dos[j],B=dos[j+1],l=larg(v),ph=u*PI*plis*.5*(1+.10*v*sin(u*1.7+phase))+phase+.9*v*vent,c=cos(ph),pli=abs(c)*1.9-.95+.30*cos(ph*2+1.1*u+phase),am=(.014+.074*v**1.25)*creux*(1-.35*u*u),ourlet=.020*sin(ph*2+.7)*v**3
   const X=mix(A[0],B[0],k)+u*l+.030*v*sin(ph*2)*creux,Y=mix(A[1],B[1],k)+.114*u*u*v*.9-.030*v*c+ourlet,Z=.044+.05*v+mix(A[2],B[2],k)+pli*am-.092*u*u*(1-.2*v)-.10*souffle*v*u*u;return out.set(X,Y,max(Z,garde(v)-.092*u*u+pli*.012*v))}
  const e=.013,nb=(nu+1)*(nv+1),Po=[],Ni=[],a9=V(),b9=V(),c9=V(),d9=V(),n9=V(),P=[],N=[],U=[],I=[],K=[],mettre=(q,n,u,v,k)=>{P.push(q.x,q.y,q.z);N.push(n.x,n.y,n.z);U.push(u,v);K.push(4,k,0)}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv;au(u,v,a9);au(min(1,u+.012),v,b9);au(max(-1,u-.012),v,c9);b9.sub(c9);au(u,min(1,v+.012),c9);au(u,max(0,v-.012),d9);c9.sub(d9);n9.crossVectors(c9,b9).normalize();Po.push(a9.clone().applyMatrix4(W));Ni.push(n9.clone().transformDirection(W))}
  for(let q=0;q<nb;q++){const w=Po[q],S=typeof sol==='function'?sol(w.x,w.z):sol,d=S+.018-w.y;if(d>0){w.y=S+.018+.010*sin(w.x*21+w.z*13);if(typeof sol!=='function')w.z+=d*.55;Ni[q].lerp(up,clamp(d*9)).normalize()}}
  for(const f of [1,-1])for(let q=0;q<nb;q++){const n=Ni[q];mettre(v1.copy(Po[q]).addScaledVector(n,f*e),v2.copy(n).multiplyScalar(f),f>0?(q%(nu+1))/nu:-1,f>0?floor(q/(nu+1))/nv*metier.haut:-1,f>0?1:.86)}
  const S=(i,j)=>j*(nu+1)+i;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=S(i,j),b=S(i,j+1),c=S(i+1,j),d=S(i+1,j+1);I.push(a,b,c,c,b,d,nb+a,nb+c,nb+b,nb+c,nb+d,nb+b)}
  const bord=[];for(let j=0;j<=nv;j++)bord.push([0,j]);for(let i=1;i<=nu;i++)bord.push([i,nv]);for(let j=nv-1;j>=0;j--)bord.push([nu,j]);const o=P.length/3;bord.forEach(([i,j])=>{const q=S(i,j),n=Ni[q],d=v3.copy(Po[q]).sub(Po[S(clamp(i,1,nu-1),min(j,nv-1))]);if(d.lengthSq()<1e-8)d.set(0,-1,0);d.addScaledVector(n,-d.dot(n)).normalize();for(let k=0;k<5;k++){const h=PI*(k/4-.5),s=sin(h),c=cos(h);mettre(v1.copy(Po[q]).addScaledVector(n,-s*e*1.7).addScaledVector(d,c*e*1.9),v2.copy(n).multiplyScalar(-s).addScaledVector(d,c),-1,-1,1.1)}})
  for(let r=0;r<bord.length-1;r++)for(let k=0;k<4;k++){const a=o+r*5+k,b=a+5;I.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('dye',new T.Float32BufferAttribute(K,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g
 }
 E.drape=drape
 const roleCheval=[hue.peau,hue.crin,hue.os,hue.leather,hue.brass,hue.metal,hue.cloth,hue.trim,hue.bright],roleBete=Object.assign([hue.peau,hue.lining,hue.os,hue.bright,hue.gold,hue.cloth,hue.plumeB,hue.plumeA,hue.plumeA,hue.leather],{ech:255,ton:1.275})
 const osDe=m=>m.skeleton.bones.map((b,i)=>new T.Matrix4().multiplyMatrices(b.matrixWorld,m.skeleton.boneInverses[i])),rendre=(g,m)=>{world.remove(g);m.material.dispose();m.skeleton.dispose()}
 function cabrer(look){
  const kind=look.monture&&look.monture!=='pied'?look.monture:purse.owned.monture.find(k=>k!=='pied')||'bai',g=new T.Group();world.add(g);const s=new Steed(kind,g,{cape:look.cape,blason:look.blason});s.place(0,0,0,0);s.still();const b=s.b,F=mountScale,repos=new T.Matrix4().makeScale(F,F,F).multiply(new T.Matrix4().makeTranslation(b.tronc.rest.x,b.tronc.rest.y,b.tronc.rest.z))
  b.tronc.position.set(0,1.34,.12);b.tronc.rotation.set(.62,0,0);b.bassin.rotation.set(-.16,0,0);b.encolure.rotation.set(-.42,.10,0);b.nuque.rotation.set(-.34,.12,.04);b.tete.rotation.set(.10,.06,0);b.machoire.rotation.x=.24;b.oreilleG.rotation.set(-.3,0,0);b.oreilleD.rotation.set(-.3,0,0);for(let i=1;i<6;i++)b['queue'+i].rotation.set([.55,.30,.02,-.22,-.30][i-1],0,.09*sin(i*1.3));b.drapeAv.rotation.x=.55;b.drapeAr.rotation.x=-.30
  b.tronc.updateMatrix();b.bassin.updateMatrix();trunkInv.copy(b.tronc.matrix).invert();rumpInv.copy(b.bassin.matrix).invert();[[-.16,1.16,-.90,1.25,1],[.17,1.44,-1.02,.95,1],[-.21,0,.20,0,0],[.21,0,.46,0,0]].forEach(([x,y,z,c,air],i)=>s.leg(legSet[i],x,y,z,c,air));g.updateMatrixWorld(true)
  return {s,g,R:b.tronc.matrixWorld.clone().multiply(repos.invert())}}
 function percher(kind,x,z,h,cible,k=1.12){
  const F=menagerie9.formes.get(kind);if(!F)return null;const g=new T.Group();g.position.set(x,0,z);g.rotation.y=h;g.scale.setScalar(k);world.add(g);g.updateMatrixWorld(true);const B=new (estDragon10(kind)&&typeof Dragon==='function'?Dragon:Bete)(F,g,{cape:'azur'});B.suite=99;B.vise={x:cible[0],y:cible[1],z:cible[2]};B.veut.assis=1;for(let i=0;i<90;i++){B.suite=99;B.veut.assis=1;B.clin=3;g.updateMatrixWorld(true);B.vivre(1/60);B.pose()}g.updateMatrixWorld(true);return {g,B}}
 const prise=()=>{const L=typeof album==='object'?Object.entries(album).filter(([k])=>k!=='botte').sort((p,q)=>q[1].best-p[1].best)[0]:null;return L?{id:L[0],long:clamp(L[1].best/100*1.15,.62,1.75)}:{id:'sardine',long:.62}}
 const poissonner=(C,W)=>{const {id,long}=prise(),A=forme9(id,2),n=A.n??A.P.length/3,g=new T.BufferGeometry(),K=new Float32Array(n*3);for(let i=0;i<n;i++){K[i*3]=hue.bright;K[i*3+1]=clamp(.55+.6*(A.K[i*3+1]||0),.5,1.1)}let a9=9,b9=-9;for(let i=2;i<A.P.length;i+=3){a9=min(a9,A.P[i]);b9=max(b9,A.P[i])}
  g.setAttribute('position',new T.Float32BufferAttribute(A.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.N,3));g.setAttribute('dye',new T.BufferAttribute(K,3));const I=[...A.I];for(let i=0;i<A.I.length;i+=3)if(A.Q[A.I[i]*4+2]===1)I.push(A.I[i],A.I[i+2],A.I[i+1]);g.setIndex(I);const k=long/max(.05,b9-a9);C.pose(g,W.clone().multiply(new T.Matrix4().makeScale(k,k,k)).multiply(new T.Matrix4().makeTranslation(0,0,-(a9+b9)/2)))}
 const roche=(M,graine)=>{
  const r9=dice(graine*7+1),al=k=>(r9()-.5)*k;M.color(hue.wood)
  const pan=(A,B,D,o)=>{let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=hypot(x,y,z);if(l<1e-7)return;let s=1/l,L=[A,B,D];if(x*o[0]+y*o[1]+z*o[2]<0){s=-s;L=[A,D,B]}const q=M.n;for(const p of L)M.vert(p[0],p[1],p[2],x*s,y*s,z*s,0,0,0,0,0,1);M.tri(q,q+1,q+2)}
  const coudre=(A,B,o)=>{const a9=A.length,b9=B.length;if(a9<2){for(let j=0;j<b9;j++)pan(A[0],B[j],B[(j+1)%b9],[0,1,0]);return}const hA=k=>A[k%a9][3]+tau*floor(k/a9),hB=k=>B[k%b9][3]+tau*floor(k/b9);let i=0,j=0;while(i<a9||j<b9)if(j>=b9||i<a9&&hA(i+1)<hB(j+1)){pan(A[i%a9],A[(i+1)%a9],B[j%b9],o(A[i%a9]));i++}else{pan(A[i%a9],B[j%b9],B[(j+1)%b9],o(B[j%b9]));j++}}
  const tas=(X0,Z0,RX,RZ,Q,C,haut,{forme=()=>1,plat=Q.length-3,jeu=.08}={})=>{const K=Q.map((q,k)=>Array.from({length:C[k]},(_,i)=>{const h=(i+(k%2)*.5+al(.55))*tau/C[k],b=k?q*forme(h)*(1+.05*sin(h*5+graine)+.035*sin(h*9-graine*1.7))*(1+al(jeu)):0,x=X0+RX*b*sin(h),z=Z0-RZ*b*cos(h);return [x,haut(k,x,z),z,h]}));for(let k=0;k<K.length-1;k++)coudre(K[k],K[k+1],p=>[(p[0]-X0)*2,k<plat?1.6:.3,(p[2]-Z0)*2])}
  return {al,tas}}
 const brut=(M,{w=1.2,h=1.1,d=1.3,graine=11}={})=>{const {al,tas}=roche(M,graine),e=.62,carre=a9=>1/(abs(sin(a9))**(2/e)+abs(cos(a9))**(2/e))**(e/2),Y=[1,.985,.93,.80,.62,.42,.22,.06,-.02],Q=[0,.40,.74,.93,1.0,.97,1.02,1.04,1.05];tas(0,0,w/2,d/2,Q,[1,7,14,19,22,22,24,24,24],k=>h*Y[k]+(k&&k<8?al(h*(k<3?.035:.10)):0),{forme:carre,plat:2,jeu:.075})}
 function rocher(M,{rx=.92,rz=.92,bosses=[],plats=[],n=40,ep=.17,graine=3}={}){
  const fin=n>30,{al,tas}=roche(M,graine)
  const libre=(x,z)=>{let w=1;for(const [a9,b9] of plats)w=min(w,ease((hypot(x-a9,z-b9)-.16)/.20));return w},bas=fin?[-.034,-ep*.55,-ep]:[-.05,-ep],Q=fin?[0,.19,.37,.54,.70,.84,.955,1.02,1.04]:[0,.36,.70,.94,1.03],C=fin?[1,6,11,16,20,25,30,30,30]:[1,6,11,16,16],t9=Q.length-bas.length
  tas(0,0,rx,rz,Q,C,(k,x,z)=>k<t9?-.005+libre(x,z)*(al(.062)-.004):bas[k-t9]+(k<Q.length-1?al(.045):0))
  for(const [x,z,r,h] of bosses)tas(x,z,r*.92,r*.92,[0,.55,.82,1.05],fin?[1,7,10,12]:[1,5,7,7],k=>[h,h-.006,h*.66,-.03][k]+(k===2?al(.05):k===1?al(.012):0))
  M.lathe(0,-ep-.115,0,[[1.075,0],[1.095,.012],[1.095,.050],[1.075,.062],[1.040,.074],[1.030,.092],[1.045,.104],[1.050,.120],[.99,.128],[.86,.130]],hue.trim,0,n,{sx:rx*1.03,sz:rz*1.03});return M
 }
 E.rocher=rocher
 const tonneau=(M,x,z,{r=.25,h=.44,y=0,ry=0,couche=false}={})=>M.at(x,y+(couche?r*1.06:0),z,ry,()=>{const T9=()=>{const n=12,prof=[[.84,0],[.97,.24],[1.03,.5],[.97,.76],[.84,1]];for(let i=0;i<n;i++)M.lathe(0,0,0,prof.map(([a,b])=>[a*r,b*h]),hue.wood,0,2,{from:tau*(i+.04)/n,arc:tau*.92/n});M.lathe(0,0,0,prof.map(([a,b])=>[a*r*.965,b*h]),hue.ink,0,16);for(const k of [.10,.30,.70,.90]){const b=(1.03-.76*(k-.5)**2)*r;M.lathe(0,k*h,0,[[b,-.024],[b+.013,-.020],[b+.013,.020],[b,.024]],hue.trim,0,18)}M.lathe(0,h*.955,0,[[.82*r,0],[0,.002]],hue.wood,0,16);M.lathe(0,.03*h,0,[[0,-.002],[.82*r,0]],hue.wood,0,16);for(const q of [-.45,0,.45])M.box(q*r,h*.962,0,.012,.010,1.5*r*sqrt(max(0,1-q*q)),hue.ink)};couche?M.at(0,0,-h/2,0,T9,{rx:PI/2}):T9()})
 const bloc=(M,x,y,z,w,h,d,{ry=0,c=hue.wood}={})=>M.at(x,y,z,ry,()=>M.patch((u,v)=>{const a=tau*u,q=(1+.06*sin(a*3+1)+.03*sin(a*7)),e=.72,s=sin(a),k=cos(a),X=Math.sign(s)*abs(s)**e*w/2*q,Z=-Math.sign(k)*abs(k)**e*d/2*q,t9=v<.12?mix(1.04,1,v/.12):v<.80?1:v<.92?mix(1,.93,(v-.80)/.12):mix(.93,0,(v-.92)/.08),Y=v<.12?0:v<.80?mix(.02,h*.93,(v-.12)/.68):v<.92?mix(h*.93,h,(v-.80)/.12):h;return [X*t9,Y+.012*sin(X*17+Z*13)*(v>.1?1:0),Z*t9,v<.1?.7:1]},24,11,c,{out:[0,h/2,0]}))
 E.tailler={tonneau,bloc,brut}
 const pointe=(o,p,d)=>v1.copy(p).addScaledVector(d,allonge9.sword)
 const P12=E.poses,rien=[];Object.assign(P12,{
  ciel:{nom:'L\u2019épée au ciel',note:'Le bras levé, la cape au vent. On te voit de loin.',cape:{vent:.42,souffle:.62,plis:6,phase:.5},
   faire(o,q){q.corps(.02,.716,.01,.07,.16,-.05).tete(.16,-.20,.04).main(1,.64,1.05,-.17,[.9,-.25,.35]).lame([.10,1,-.13],[-1,0,.2]).main(0,-.60,.20,-.36,[-.9,-.5,.45]).ecu([-.46,.05,-.88]).pied(0,-.27,-.26,{ry:.10}).pied(1,.31,.19,{ry:-.46,g:[.35,0,-1]})}},
  tonneau:{nom:'Un pied sur le tonneau',note:'La lame sur l\u2019épaule, comme après une bonne journée.',cape:{vent:-.18,souffle:.34,plis:5,phase:1.2},
   faire(o,q){q.corps(.03,.712,.10,-.06,-.14,.03).tete(.07,.30,-.03).pied(0,-.23,-.40,{y:.43,ry:.12,g:[-.42,.25,-1]}).pied(1,.29,.22,{ry:-.42,g:[.35,0,-1]}).main(0,-.36,.99,-.40,[-.9,.1,.3],true).main(1,.55,.20,-.36,[.9,-.5,.3]).lame([.17,.86,.50],[-1,.1,.1]).objet(M=>tonneau(M,-.24,-.42,{r:.27,h:.43}))}},
  pensif:{nom:'Assis, pensif',note:'Tu réfléchis à quelque chose. Personne n\u2019ose demander à quoi.',cape:{vent:.10,souffle:.16,plis:5,phase:.2,sol:.02,ouvre:.25,creux:.8},
   faire(o,q){q.corps(0,.70,.20,-.40,.10,.02,.12).tete(-.06,-.14,.10).pied(1,.25,-.24,{ry:-.12,g:[.25,.5,-1]}).pied(0,-.27,-.44,{ry:.20,g:[-.3,.5,-1],rx:.10}).main(1,.21,.53,-.50,[.55,-.85,.2]).main(0,-.33,.86,-.22,[-.9,.1,.5],true)
    q.posee('lame',[-.66,1.18,.12],[.16,-.98,.10],[.2,0,1]).posee('ecu',[.72,.44,.20],[.86,.26,-.42],[-.25,1,.12]).objet(M=>{bloc(M,0,-.01,.26,.98,.47,.74);bloc(M,.16,-.02,-.62,.42,.10,.26,{ry:.3})})}},
  garde:{nom:'Appui sur l\u2019épée',note:'Les deux mains sur le pommeau. La ville peut dormir.',cape:{vent:.06,souffle:.12,plis:6,phase:0,creux:1.1},
   faire(o,q){q.corps(0,.716,.05,-.02,0,0).tete(-.02,.12,0).pied(0,-.29,-.06,{ry:.34,g:[-.35,0,-1]}).pied(1,.29,-.02,{ry:-.34,g:[.35,0,-1]}).main(1,.045,1.12,-.56,[.9,-.6,.2],true).main(0,-.05,1.18,-.55,[-.9,-.6,.2],true).lame([.0,-1,-.03],[-1,0,0]).posee('ecu',[-.62,.42,-.30],[-.62,.22,-.76],[.20,1,-.10])},bosses:[[0,-.58,.34,.17]]},
  genou:{nom:'Un genou à terre',note:'Derrière l\u2019épée plantée, le salut des preux.',cape:{vent:.12,souffle:.22,plis:6,phase:.8,sol:.0,ouvre:.30},
   faire(o,q){q.corps(0,.50,.10,-.13,0,0,.4).tete(-.10,.05,0).pied(1,.27,.52,{y:.01,rx:-1.25,ry:-.04,g:[.25,-.5,-1]}).pied(0,-.27,-.26,{ry:.12,g:[-.25,.5,-1]}).main(1,.05,.97,-.50,[.9,-.35,.3],true).main(0,-.055,1.03,-.50,[-.9,-.35,.3],true).lame([0,-1,-.05],[-1,0,0])},bosses:[[0,-.55,.36,.30]]},
  salut:{nom:'Le salut',note:'La lame devant la visière, droit dans les yeux.',cape:{vent:-.30,souffle:.44,plis:6,phase:.9},
   faire(o,q){q.corps(0,.716,.02,.04,-.10,0).tete(.05,.10,0).main(1,.27,.56,-.60,[.8,-.75,.2]).lame([-.06,1,-.05],[-1,0,.3]).main(0,-.60,.06,-.24,[-.9,-.5,.5]).ecu([-.74,.04,-.66]).pied(0,-.24,-.14,{ry:.22}).pied(1,.28,.12,{ry:-.40,g:[.3,0,-1]})}},
  combat:{nom:'En garde',note:'L\u2019écu devant, la lame prête. Avis aux amateurs.',cape:{vent:-.34,souffle:.58,plis:6,phase:.1},
   faire(o,q){q.corps(.0,.645,.04,-.16,-.42,.02).tete(.10,.38,0).main(0,-.24,.42,-.60,[-.8,-.7,.2]).ecu([-.05,.08,-1]).main(1,.72,.72,.16,[.8,-.3,.8]).lame([-.10,.62,-.78],[-1,.2,0]).pied(0,-.24,-.44,{ry:.06,g:[-.2,.1,-1]}).pied(1,.36,.36,{ry:-.66,g:[.6,.1,-1]})}},
  triomphe:{nom:'Le triomphe',note:'Un pied sur le heaume de quelqu\u2019un. Tu ne diras pas de qui.',cape:{vent:.30,souffle:.70,plis:6,phase:1.5},
   faire(o,q){q.corps(.02,.716,.08,.12,-.06,.03).tete(.22,.10,0).pied(0,-.24,-.38,{y:.40,ry:.10,g:[-.40,.25,-1]}).pied(1,.30,.20,{ry:-.42,g:[.35,0,-1]}).main(1,.70,1.03,-.10,[.9,-.2,.4]).lame([.24,1,-.05],[-1,0,.2]).main(0,-.72,.98,-.14,[-.9,-.2,.4]).objet((M,C)=>C.pose(formes.heaume('bec',1),m1.compose(V(-.25,.235,-.42),q1.setFromEuler(e1.set(.36,.55,-.30,'YXZ')),V(.62,.62,.62)).clone(),{ton:.96}))}},
  charge:{nom:'La charge',note:'Un pas de plus, et tu descendais du socle.',cape:{vent:.10,souffle:.98,plis:6,phase:.6,creux:1.1},
   faire(o,q){q.corps(0,.735,-.12,-.46,.20,.02).tete(.34,-.16,0).main(0,-.34,.44,-.50,[-.9,-.5,.2]).ecu([-.10,-.12,-1],[0,1,-.35]).main(1,.68,.40,.10,[.7,.1,.9]).lame([-.02,.30,-1],[-1,.3,0]).pied(0,-.22,-.50,{y:.20,rx:.30,ry:.05,g:[-.12,.55,-1]}).pied(1,.25,.46,{y:.055,rx:-.62,ry:-.12,g:[.12,.1,-1]})},bosses:[[-.22,-.56,.34,.205]]},
  croises:{nom:'Les bras croisés',note:'Tu attends. Longtemps s\u2019il le faut.',cape:{vent:-.10,souffle:.20,plis:5,phase:.3},
   faire(o,q){q.corps(0,.716,.02,.08,.10,.02).tete(.10,.20,.03).main(1,-.12,.38,-.56,[.95,-.42,-.05]).main(0,.10,.29,-.62,[-.95,-.42,-.05]).pied(0,-.27,-.12,{ry:.30,g:[-.3,0,-1]}).pied(1,.29,.08,{ry:-.40,g:[.3,0,-1]})}},
  main:{nom:'La main tendue',note:'Pour relever quelqu\u2019un, ou pour demander une tartine.',cape:{vent:.24,souffle:.30,plis:5,phase:1.0},
   faire(o,q){q.corps(0,.69,-.02,-.20,.06,-.03).tete(.04,.0,.06).main(0,-.24,.24,-.70,[-.7,-.8,.2]).main(1,.60,.02,-.10,[.8,-.4,.7]).lame([.45,-.55,.55],[-1,0,.3]).pied(0,-.24,-.36,{ry:.06,g:[-.2,.1,-1]}).pied(1,.30,.24,{ry:-.40,g:[.3,0,-1]})}},
  dormeur:{nom:'La sieste',note:'Même les héros. Surtout les héros.',cape:{vent:-.12,souffle:.10,plis:4,phase:.7,sol:.0,ouvre:.4,creux:.7},
   faire(o,q){q.corps(0,.275,.10,.20,.06,.05,.0).tete(-.30,.20,.24).pied(0,-.28,-.60,{rx:.55,ry:.42,g:[-.3,1,-.2]}).pied(1,.26,-.40,{ry:-.14,g:[.3,.9,-.6]}).main(0,-.30,.07,-.44,[-.95,-.3,.3]).main(1,.36,.50,-.32,[.9,-.3,.6],true).posee('lame',[.62,.30,.06],[-.25,.10,-1],[0,1,0]).objet(M=>{tonneau(M,0,.60,{r:.33,h:.62,ry:.3});bloc(M,-.62,-.02,.34,.40,.18,.36,{ry:.5})})}}
 })
 Object.assign(P12,{
  cheval:{nom:'Le grand cabré',note:'Ta monture a exigé d\u2019être dessus aussi. Enfin, dessous.',cape:{vent:.22,souffle:1.0,plis:6,phase:.4,creux:1.1},k:.80,dz:-.02,tour:.62,roc:{rz:.84,rx:.84},veut:()=>purse.owned.monture.length>1,
   faire(o,q){q.corps(0,1.665,.02,-.16,.10,-.04).tete(.12,-.10,.03).pied(0,-.235,-.10,{y:.995,rx:.10,ry:.14,g:[-.42,.12,-1]}).pied(1,.235,-.10,{y:.995,rx:.10,ry:-.14,g:[.42,.12,-1]}).main(1,.62,1.02,-.20,[.9,-.25,.35]).lame([.16,1,-.22],[-1,0,.2]).main(0,-.20,.20,-.56,[-.9,-.7,.2]);o.selle=true}},
  compagnon:{nom:'Avec ton compagnon',note:'De vous deux, c\u2019est lui que l\u2019on vient voir.',cape:{vent:-.20,souffle:.30,plis:5,phase:.9},veut:()=>purse.owned.compagnon.length>1,
   faire(o,q){q.corps(.10,.70,.06,-.04,.22,.03).tete(-.10,.34,.06).pied(0,-.10,-.12,{ry:.20,g:[-.2,.1,-1]}).pied(1,.40,.10,{ry:-.40,g:[.35,0,-1]}).main(0,-.42,.05,-.34,[-.9,-.3,.4]).main(1,.50,.42,-.32,[.9,-.45,.3]).lame([.05,-1,-.04],[-1,0,.2]);o.bete=[-.52,-.34,.10]},bosses:[[.64,-.34,.25,.14]]},
  prise:{nom:'La plus belle prise',note:'Elle était grande comme ça. La preuve, en bronze.',cape:{vent:.14,souffle:.24,plis:5,phase:.3},veut:()=>typeof album==='object'&&Object.keys(album).some(k=>k!=='botte'),
   faire(o,q){q.corps(0,.712,.08,.10,.06,0).tete(.10,-.10,.05).pied(0,-.27,-.12,{ry:.26,g:[-.3,0,-1]}).pied(1,.28,.10,{ry:-.36,g:[.3,0,-1]}).main(0,-.36,.24,-.50,[-.9,-.7,.2]).main(1,.36,.24,-.50,[.9,-.7,.2]).objet((M,C)=>poissonner(C,m1.compose(V(0,1.06,-.66),q1.setFromEuler(e1.set(0,PI/2,.05,'YXZ')),V(1,1,1)).clone()))}}
 })
 for(const k in P12)P12[k].cle=k
 const regard=(()=>{let g=null;return ()=>{if(g)return g;const M=new Smith();for(const f of [-1,1])M.patch((u,v)=>{const a=tau*u,h=f*.286+.108*v*cos(a),y=.014+(.046*v*sin(a))*(sin(a)>0?.82:1),r=.505+.020*(1-v*v);return [r*sin(h),y,-r*cos(h),1.25]},16,3,hue.bright,{out:[0,0,.6]});return g=M.suitGeometry()}})()
 E.prete=(look,pose)=>{if(R.software)return true;if(!figurines.pret)return false;let oui=true;for(const n of [wares.armure.items[look.armure]?.coupe,panoplieDe('heaume-'+look.heaume),panoplieDe('ecu-'+look.ecu)])if(n&&!figurines.recettes.has(n)){demander(n);if(figurines.attendues.has(n))oui=false}
  if(pose==='cheval'&&!yard.ready)oui=false;if(pose==='compagnon'){const k=look.compagnon&&look.compagnon!=='seul'?look.compagnon:purse.owned.compagnon.find(q=>q!=='seul');if(k&&!menagerie9.formes.has(k)){vouloirBete(k);oui=false}}return oui}
 function assemblage(spec,n,pas=false){
  const S=P12[spec.pose]||P12.ciel,look={...starter,...spec.look},p=appeler(look),o=neuf(),C=new Coulee(),Id=new T.Matrix4();let H=null,A9=null
  try{
   equip(p,'sword');p.armed=true;S.faire(o,outils(o),{look,spec});if(spec.sansarme)o.lame=o.lame0=null;if(o.selle){H=cabrer(look);H.R.decompose(p.root.position,p.root.quaternion,v1)}tenirPose(p,o)
   if(H){p.hands[0].hand.getWorldPosition(v1);H.s.hold(v1,v1);H.g.updateMatrixWorld(true);C.pose(H.s.m.geometry,Id,{os:osDe(H.s.m),roles:roleCheval})}
   if(o.bete){const k=look.compagnon&&look.compagnon!=='seul'?look.compagnon:purse.owned.compagnon.find(q=>q!=='seul'&&menagerie9.formes.has(q));A9=k?percher(k,...o.bete,[-1.4,1.3,-3]):null;if(A9)C.pose(A9.B.m.geometry,Id,{os:osDe(A9.B.m),roles:roleBete})}
   const G=formes.corps(p,n),plis=p.plis9&&ajustage.formes.get(p.suit.geometry)?{A:p.plis9,C:ajustage.formes.get(p.suit.geometry).C}:null;C.pose(G,Id,{os:p.suit.skeleton.bones.map(b=>b.matrixWorld),plis})
   C.pose(formes.heaume(look.heaume,n),p.worn.heaume.m.matrixWorld);C.pose(regard(),p.head.matrixWorld,{ton:1});const ci=wares.cimier.items[look.cimier];if(ci)C.pose(formes.cimier(ci.kind,look.heaume,n),p.plume.matrixWorld)
   if(o.ecu)C.pose(formes.ecu(look.ecu,look.blason,n),p.shield.matrixWorld);if(o.lame)C.pose(formes.arme(p,'sword',n),p.sword.matrixWorld);else if(p.sheath.visible)C.pose(formes.garde(p,n),p.sheath.children[0].matrixWorld)
   if(o.lame0)C.pose(formes.arme(p,'sword',n),m1.compose(o.lame0.p,viser(q2,o.lame0.d,o.lame0.t),V(1,1,1)).clone())
   if(o.ecu0){v3.copy(o.ecu0.d).negate();v1.crossVectors(o.ecu0.t,v3).normalize();v2.crossVectors(v3,v1);C.pose(formes.ecu(look.ecu,look.blason,n),m1.makeBasis(v1,v2,v3).setPosition(o.ecu0.p).clone())}
   const c=drape(p,S.cape||{},n>1?22:n?40:48,n>1?12:n?22:28);C.pose(c,Id,{uv:c.attributes.uv})
   if(S.k){const K=new T.Matrix4().makeScale(S.k,S.k,S.k).setPosition(0,0,S.dz||0);for(const q of C.L)q.W.premultiply(K)}
   if(S.tour){const K=new T.Matrix4().makeRotationY(S.tour);for(const q of C.L)q.W.premultiply(K)}
   const M=new Smith(),f0=fineness;fineness=n>1?.5:.8;try{if(!spec.nu)rocher(M,{bosses:S.bosses||rien,plats:o.selle?rien:o.P.filter(p=>p.y<.26).map(p=>[p.x,p.z-.05]),n:n>1?22:44,...S.roc});for(const f of o.objets)f(M,C,{p,o,n})}finally{fineness=f0}if(M.n)C.pose(M.suitGeometry(),Id)
  }finally{congedier(p);if(H)rendre(H.g,H.s.m);if(A9)rendre(A9.g,A9.B.m)}
  return pas?C:C.forme()
 }
 E.assemblage=assemblage
 function* forger13(l){
  const look={...starter,...l},p={look,coupe:wares.armure.items[look.armure]?.coupe||''},ci=wares.cimier.items[look.cimier];if(!modele){congedier(appeler(look));yield}
  for(const n of [1,2])for(const f of [()=>formes.heaume(look.heaume,n),()=>ci&&formes.cimier(ci.kind,look.heaume,n),()=>formes.ecu(look.ecu,look.blason,n),()=>formes.corps(p,n),()=>formes.arme(p,'sword',n)]){const g=f();yield;if(g?.index){arete(g);yield}}}
 E.fondre=function*(spec){
  const R0=[];if(!R.software)yield* forger13(spec.look);for(const n of [1,2]){const C9=assemblage(spec,n,true);yield;const G=yield* C9.couler();yield;yield* ombrer(G);yield;let O=null;if(spec.orner){const C=new Coulee();spec.orner(C,n,{...starter,...spec.look});if(C.L.length){O=yield* C.couler();const F=O.attributes.fonte.array;for(let i=0;i<F.length;i+=4){F[i]=.34+.62*F[i+1];F[i+2]=.5}}yield}let F9=souder(G,O);yield;F9=yield* alleger(F9,n>1?spec.loin||13000:spec.pres||33000);R0.push(F9);yield}
  if(typeof document==='object'&&!R.software)yield* broder(spec.look);const [pres,loin]=R0;return {pres,loin,haut:pres.boundingBox.max.y,boite:pres.boundingBox}
 }
 E.couler=function*(faire,{ombre=true}={}){const C=new Coulee();faire(C);const G=C.forme();yield;if(ombre)yield* ombrer(G);return G}
 const toiler=()=>{if(E.toile)return E.toile;const q=E.toile=new T.DataTexture(new Uint8Array(1024*768),1024,768,T.RedFormat);Object.assign(q,{magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:8});if(E.u)E.u.uDrap12.value=q;return q}
 E.graver=L=>{const q=toiler();q.image.data.set(L.subarray(0,1024*512));q.needsUpdate=true}
 E.broder=broder
 function* broder(look){
  const c=wares.cape.items[look.cape]||wares.cape.items.azur,B=blasons[look.blason]||blasons.croix,S=256,D=new Uint8Array(S*S*4);if(typeof tisser!=='function')return
  yield* tisser(S,{main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif||'uni',bord:c.bord||bordures[souche12(look.cape)]||null,art:B.art,or:B.color},D);const t9=toiler(),X=t9.image.data;for(let j=0;j<S;j++)for(let i=0;i<S;i++)X[(512+j)*1024+i]=D[(j*S+i)*4+3];t9.needsUpdate=true}

 const fonteGLSL=`
  uniform vec4 uFonte,uPoli12,uFanal[2];uniform float uMoy12;uniform vec2 uLeve12;uniform sampler2D uDrap12;varying vec3 vFig,vMonde12;varying vec4 vFonte;varying vec2 vDrap12;
  float lis12=0.,gen12=0.,dor12=0.;vec3 pen12=vec3(0.);
  vec3 pierre12(vec3 q,vec3 N,float v){
   float ao=vFonte.x,co=vFonte.y,ciel=vFonte.z,age=uFonte.z,pas=length(fwidth(q)),fin=1.-smoothstep(.0014,.0055,pas),moy=1.-smoothstep(.006,.024,pas),cote=1.-abs(N.y);
   vec4 a=pentu(q*2.3+3.),b=pentu(q*7.1+11.),c=pentu(q*23.),d=vec4(0.,0.,0.,.5);if(pas<.006)d=pentu(q*85.);
   vec3 col=mix(vec3(.56,.435,.285),vec3(.84,.735,.555),clamp(.10+.62*a.w+.42*b.w,0.,1.));col*=.93+.15*c.w;col*=mix(1.,.88+.24*d.w,fin);
   float x=dot(q,vec3(5.3,8.9,3.7))+4.2*a.w+1.5*b.w,ve=pow(1.-abs(sin(x)),18.)*smoothstep(.42,.70,a.w);col=mix(col,vec3(.60,.43,.25),ve*.42);col=mix(col,vec3(.36,.29,.21),smoothstep(.80,.90,d.w)*fin*.55); // veine rousse, pores
   // La gradine du tailleur : de fins sillons parallèles, jamais partout.
   vec3 T9=normalize(cross(N,vec3(.31,.93,.19))+1e-4);float s9=dot(q,T9)*150.+5.*b.w,gr=smoothstep(.50,.66,a.w*.6+b.w*.4)*(1.-smoothstep(.0035,.010,pas))*step(.42,ao);pen12=(c.xyz*.0050+b.xyz*.0040)*moy+d.xyz*.0034*fin+T9*cos(s9)*.17*gr;col*=1.-.07*gr*(.5-.5*sin(s9));
   col=mix(col,vec3(.93,.86,.71),.55*smoothstep(.56,.80,co)*smoothstep(.35,.7,ao));
   col*=mix(vec3(.30,.27,.25),vec3(1.),smoothstep(.12,.80,ao));float coul=pentu(vec3(q.x*15.,q.y*1.05,q.z*15.)+7.).w*.62+pentu(vec3(q.x*39.,q.y*2.2,q.z*39.)).w*.38;col*=1.-.40*age*smoothstep(.54,.72,coul)*smoothstep(.35,.9,cote)*smoothstep(.75,.45,ao);
   float mo=(N.y*.45+.75*(1.-ao)+.9*(b.w-.5)+.4*(c.w-.5)+age*.75-1.06-.20*smoothstep(0.,1.4,q.y)),mk=smoothstep(0.,.14,mo);if(mk>0.){col=mix(col,mix(vec3(.10,.145,.030),vec3(.29,.34,.075),clamp(c.w*.8+mo,0.,1.)),mk*.88);pen12=mix(pen12,c.xyz*.018,mk);}
   lis12=.05*(1.-mk);return col*mix(.72,1.06,clamp(v,0.,1.2));}
  vec3 bronze12(vec3 q,vec3 N,float v,float dore){
   float ao=vFonte.x,co=vFonte.y,ciel=vFonte.z,age=uFonte.z,pas=length(fwidth(q)),fin=1.-smoothstep(.0014,.0055,pas),moy=1.-smoothstep(.006,.024,pas),cote=1.-abs(N.y);
   vec4 a=pentu(q*2.7+2.),b=pentu(q*8.3+5.),c=pentu(q*29.),d=vec4(0.,0.,0.,.5);if(pas<.006)d=pentu(q*95.);
   float frotte=smoothstep(.55,.80,co+.24*(b.w-.5)+.12*(c.w-.5))*smoothstep(.22,.62,ao),creux=1.-smoothstep(.20,.70,ao),coul=pentu(vec3(q.x*17.,q.y*1.2,q.z*17.)+5.).w*.6+pentu(vec3(q.x*44.,q.y*2.6,q.z*44.)).w*.4;
   float vert=clamp(creux*(.25+1.0*b.w)+.85*smoothstep(.55,.70,coul)*smoothstep(.3,.9,cote)*smoothstep(.10,.45,ciel)+.55*smoothstep(.58,.80,a.w*.7+c.w*.3)*max(0.,N.y)*ciel,0.,1.)*age*(1.-frotte);
   vec3 col=mix(mix(vec3(.170,.078,.030),vec3(.355,.175,.070),clamp(.62*a.w+.45*b.w,0.,1.)),vec3(.93,.52,.21),frotte*.88)*mix(.70,1.12,clamp(v,0.,1.3)),vdg=mix(vec3(.085,.27,.215),vec3(.33,.60,.48),clamp(c.w*.65+b.w*.45-.05,0.,1.));lis12=mix(.66,1.,frotte)*(.86+.24*c.w);
   if(dore>.01){float g=dore*smoothstep(.06,.40,ao+.16*(c.w-.5))*(1.-.42*smoothstep(.64,.80,a.w*.45+c.w*.55)*(1.-frotte));vec3 orc=mix(vec3(.90,.47,.085),vec3(1.,.70,.235),clamp(.25+.55*b.w+.5*frotte,0.,1.));col=mix(col,orc*mix(.62,1.10,clamp(v,0.,1.2)),g);lis12=mix(lis12,.93+.07*frotte,g);vert*=1.-.86*g;dor12=g;}
   col=mix(col,vdg*(.45+.6*ao),vert*.86);lis12*=1.-.88*vert;pen12=(c.xyz*.0034+b.xyz*.0042)*moy*(.4+.9*vert)+d.xyz*.0016*fin;return col*mix(.52,1.,smoothstep(.05,.62,ao));}`
 E.matiere=()=>{
  if(E.mat)return E.mat;const vide=new T.DataTexture(new Uint8Array([70]),1,1,T.RedFormat);vide.needsUpdate=true;const u=E.u={uFonte:{value:new T.Vector4(1,1,.55,0)},uDrap12:{value:E.toile||vide},uPoli12:{value:new T.Vector4(.12,1.06,1.2,.75)},uMoy12:{value:.36},uLeve12:{value:new T.Vector2(99,0)},uFanal:{value:[new T.Vector4(0,-9,0,0),new T.Vector4(0,-9,0,0)]}},m=suitMaterial(),avant=m.onBeforeCompile;E.mat=m;m.customProgramCacheKey=()=>'effigie12';m.envMap=mirrorSky||a.cloak?.envMap||null;teindre(m.userData.palette)
  m.onBeforeCompile=S=>{avant(S);Object.assign(S.uniforms,u)
   const hiver=S.fragmentShader.includes('uEtat12'),neige=hiver?`{vec4 b12=pentu(vFig*5.3+1.),c12=pentu(vFig*19.);float k12=uEtat12.x*smoothstep(.30,.74,N12.y+.30*(b12.w-.5))*smoothstep(.20,.62,vFonte.z);k12=smoothstep(.16,.46,k12-.26*(c12.w-.35));
      if(gen12<.5)diffuseColor.rgb*=1.-.30*uEtat12.z;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.55,.635,.78),vec3(.80,.85,.92),clamp(c12.w*.7+b12.w*.5,0.,1.)),k12);lis12*=1.-k12;dor12*=1.-k12;pen12=mix(pen12,c12.xyz*.010+b12.xyz*.006,k12);}`:'';if(hiver&&typeof neige12==='object')S.fragmentShader=S.fragmentShader.replace(neige12.glsl.fer,'')
   S.vertexShader=S.vertexShader.replace('varying vec4 vDye;','attribute vec3 repos;attribute vec4 fonte;attribute vec2 drap12;varying vec3 vFig,vMonde12;varying vec4 vFonte;varying vec2 vDrap12;varying vec4 vDye;').replace('vRest=position;','vRest=repos;vFig=position;vFonte=fonte;vDrap12=drap12;if(dye.x>18.5&&dye.x<20.5||dye.x>21.5&&dye.x<23.5||dye.x>15.5&&dye.x<16.5)vPlate=0.;').replace('#include <project_vertex>','#include <project_vertex>\n vMonde12=(modelMatrix*vec4(transformed,1.)).xyz;')
   S.fragmentShader=S.fragmentShader.replace('vec2 mailles(vec3 p,float tour)',fonteGLSL+'\n   vec2 mailles(vec3 p,float tour)')
    .replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
     {float v12=diffuseColor.r;vec3 N12=normalize(inverseTransformDirection(normalize(vNormal),viewMatrix));gen12=vFonte.w>.5?(vFonte.w>2.5?0.:vFonte.w):uFonte.x;
      if(gen12<.5)diffuseColor.rgb=pierre12(vFig,N12,v12);else diffuseColor.rgb=bronze12(vFig,N12,v12,gen12>1.5?vDye.a:0.);
      if(vDrap12.x>=0.&&vDrap12.y<.6665){float l=smoothstep(.30,.66,texture2D(uDrap12,vDrap12).r);diffuseColor.rgb=mix(diffuseColor.rgb*.34,gen12>1.5?vec3(1.,.74,.30):vec3(.98,.66,.34),l);lis12=mix(lis12*.45,.97,l);pen12*=1.-l;}
      // Le fil brodé, galon et emblème : poli dans le bronze, doré dans l'or, plus clair dans la pierre.
      else if(vDrap12.x>=0.){float f=smoothstep(.50,.78,texture2D(uDrap12,vDrap12).r)*smoothstep(.10,.45,vFonte.x);if(gen12<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.87,.70)*(.55+.45*vFonte.x),f*.42);else{diffuseColor.rgb=mix(diffuseColor.rgb,gen12>1.5?vec3(1.,.70,.24):vec3(.95,.56,.24),f*.86);lis12=mix(lis12,.96,f);}}
      ${neige}
      gloss=0.;laque=false;}`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     {vec2 dh=vec2(dot(pen12,dFdx(vFig)),dot(pen12,dFdy(vFig)));if(vDrap12.x>=0.){vec2 dx=dFdx(vDrap12),dy=dFdy(vDrap12);float h0=texture2D(uDrap12,vDrap12).r,net=1.-smoothstep(.006,.022,length(dx)+length(dy));dh+=vec2(texture2D(uDrap12,vDrap12+dx).r-h0,texture2D(uDrap12,vDrap12+dy).r-h0)*.030*(.25+.75*net);}
      vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));specularStrength=gen12<.5?.05:lis12*(.55+.75*dor12);}`)
    .replace('#include <lights_phong_fragment>',`#include <lights_phong_fragment>
     material.specularColor=gen12<.5?vec3(1.):mix(diffuseColor.rgb*2.2,vec3(1.,.93,.80),.35);material.specularShininess=gen12<.5?12.:mix(mix(14.,70.,lis12),120.,dor12*lis12);`)
    .replace('#include <aomap_fragment>',`#include <aomap_fragment>
     {float o=mix(.30,1.,smoothstep(.0,.92,vFonte.x));reflectedLight.indirectDiffuse*=o;reflectedLight.directDiffuse*=mix(1.,o,.45);reflectedLight.directSpecular*=o;}`)
    .replace('#include <opaque_fragment>',`
     {vec3 o=normalize(cameraPosition-vMonde12),w=inverseTransformDirection(normal,viewMatrix);float nv=clamp(dot(w,o),0.,1.),ao=vFonte.x;
      #ifdef USE_ENVMAP
      if(gen12>.5){float p9=dor12*lis12,f=pow(1.-nv,4.),so=smoothstep(.10,.85,ao);vec3 r=reflect(-o,w),m=textureCube(envMap,vec3(flipEnvMap*r.x,r.yz),mix(mix(4.6,2.5,lis12),uPoli12.z,p9)).rgb;
       // Le reflet est pris dans l'arène du jour : plage au soleil ou caverne. On n'en garde que le dessin, à clarté toujours égale ; sinon l'or tourne au crème une fois sur deux.
       m*=clamp(uMoy12/max(.02,dot(.4*textureLod(envMap,vec3(0.,1.,0.),9.).rgb+.15*(textureLod(envMap,vec3(1.,0.,0.),9.).rgb+textureLod(envMap,vec3(-1.,0.,0.),9.).rgb+textureLod(envMap,vec3(0.,0.,1.),9.).rgb+textureLod(envMap,vec3(0.,0.,-1.),9.).rgb),vec3(.34,.46,.20))),0.,4.);
       vec3 q9=m*mix(diffuseColor.rgb*1.55,vec3(1.,.95,.86)*(.35+.65*max(diffuseColor.r,.25)),f*.55)*(.62+.55*f)*mix(.30,1.,so);
       // uPoli12 : ce qui reste de sa couleur propre, la force du reflet, son flou, la part du vrai décor.
       if(p9>.01){float e9=mix(mix(.20,.50,smoothstep(-.80,-.06,r.y)),.98,smoothstep(.06,.78,r.y));
        #if NUM_DIR_LIGHTS > 0
        float c9=max(0.,dot(r,inverseTransformDirection(directionalLights[0].direction,viewMatrix)));e9+=.55*pow(c9,7.)+1.5*pow(c9,60.);
        #endif
        e9*=mix(1.,.45+1.35*min(.80,dot(m,vec3(.34,.46,.20))),uPoli12.w)*mix(.30,1.,so);
        q9=mix(q9,e9*mix(mix(vec3(.80,.31,.055),vec3(1.03,.655,.215),smoothstep(.12,.85,e9)),vec3(1.,.90,.66),smoothstep(1.15,2.6,e9))*(.86+.40*f)*uPoli12.y,p9);}
       outgoingLight=outgoingLight*mix(mix(1.,.60,lis12),uPoli12.x,p9)+q9*lis12*shine*uFonte.y;
       // Un glacis brun reste au fond des creux, à toute heure : c'est lui qui dessine l'or.
       float g9=dor12*max(1.-smoothstep(.16,.74,ao),.9*smoothstep(.46,.27,vFonte.y));outgoingLight=mix(outgoingLight,outgoingLight*vec3(.42,.27,.15)+diffuseColor.rgb*vec3(.030,.016,.006),g9*.88);}
      #endif
      for(int i=0;i<2;i++){vec3 L=uFanal[i].xyz-vMonde12;float d=dot(L,L);L*=inversesqrt(d);float e=max(0.,dot(w,L)),k=uFanal[i].w*uFonte.w/(.35+d);outgoingLight+=diffuseColor.rgb*vec3(1.,.62,.27)*k*(.12+.88*e)*(.35+.65*ao)+vec3(1.,.72,.38)*k*lis12*pow(max(0.,dot(w,normalize(L+o))),mix(10.,60.,lis12))*e*1.3*ao;}
      // Au dévoilement, la lumière monte : sous son bord, le plein jour ; au-dessus, l'ombre du drap ; sur le bord, un filet d'or.
      if(uLeve12.y>.001){float b=uLeve12.x-vFig.y+.07*sin(vFig.x*8.+vFig.z*6.);outgoingLight=mix(outgoingLight,outgoingLight*mix(vec3(.30,.34,.46),vec3(1.),smoothstep(-.34,.16,b))+(diffuseColor.rgb*.7+.12)*vec3(1.,.72,.34)*1.5*exp(-b*b*26.)*(.35+.65*ao),uLeve12.y);}
      float h=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(h>1.05)outgoingLight*=(1.05+(1.-exp(-(h-1.05)*.8))*.5)/h;}
     #include <opaque_fragment>`)}
  return m
 }
 const teindre=(pal,tout=0)=>{const g=(k,v,d)=>pal[hue[k]].set(v,v,v,d);for(const k in hue)g(k,1,tout);for(const [k,v,d] of [['metal',1,1],['trim',.86,1],['brass',1.12,1],['gold',1.18,1],['cloth',.92,0],['lining',.84,0],['leather',.70,0],['mail',.92,.35],['ink',.30,0],['bright',1.2,1],['plumeA',1.02,1],['plumeB',.94,1],['ivory',1.1,1],['wood',.80,0],['edge',1.15,1],['core',.98,1],['peau',1,0],['camp',.9,0],['lin',.95,0],['laque',.95,1],['noire',.86,1],['crin',.96,.6],['os',1.04,1],['blanche',1.06,1],['ecaille',1,1],['cuir',1,1],['iris',1.2,1]])g(k,v,max(d,tout))}
 E.teindre=teindre
 E.patine=(k,{plein=0,age,motif}={})=>{const m=E.matiere(),r=E.rangs[k]??1;E.u.uFonte.value.x=r;E.u.uFonte.value.z=age??[.62,.62,.34][r];E.u.uFonte.value.y=[1,1.05,1.12][r];teindre(m.userData.palette,plein);if(motif!==undefined)m.userData.motif.value=motif||0;return m}
}
//@@ visite.js
'use strict'
const visite={active:false,soi:false,hote:null,nom:'',film:null,etapes:[],sujets:new Set(['nid','etages','achats','plumes','lauriers','grandtournoi','album']),pecule:100}
{
 const V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',copie=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),de=n=>(/^[AEIOUYÉÈH]/i.test(n)?'d\u2019':'de ')+n
 V.de=de
 V.decrire=()=>{
  const p={};for(const k of V.sujets){const v=partie.volets[k]?.tenir?partie.volets[k].tenir():keep.get(k,null);if(v!==null&&v!==undefined)p[k]=copie(v)}
  const s=p.exploits?.statue;if(s?.look)s.look=armorial12.montre(s.look)
  return {v:1,nom:[...purse.name],look:armorial12.montre(myLook()),visage:typeof codeVisage==='function'?codeVisage(visage):'',wins:purse.wins,duels:purse.duels,titre:typeof presente==='object'?presente.monTitre():'',monture:purse.worn.monture,compagnon:purse.worn.compagnon,p}}
 const long=60000,gros=600000
 const enTexte=u=>{let s='';for(let i=0;i<u.length;i+=4096)s+=String.fromCharCode(...u.subarray(i,i+4096));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},enOctets=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 async function presser(u,Flux){
  const f=new Flux('deflate-raw'),w=f.writable.getWriter();w.write(u).catch(()=>{});w.close().catch(()=>{});const r=f.readable.getReader(),L=[];let n=0
  for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>gros){r.cancel().catch(()=>{});throw new Error('trop long')}L.push(value)}
  const o=new Uint8Array(n);let i=0;for(const x of L){o.set(x,i);i+=x.length}return o}
 V.enCode=async(marque,o)=>{const u=new TextEncoder().encode(JSON.stringify(o));if(typeof CompressionStream==='function')try{return marque+'1z.'+enTexte(await presser(u,CompressionStream))}catch{}return marque+'1t.'+enTexte(u)}
 V.deCode=async(marque,texte)=>{
  const m=String(texte||'').replace(/\s+/g,'').match(new RegExp(marque+'1([zt])\\.([\\w-]{16,})'));if(!m||m[2].length>long)return null
  try{const u=enOctets(m[2]);return JSON.parse(new TextDecoder().decode(m[1]==='z'?await presser(u,DecompressionStream):u))}catch{return null}}
 V.code=()=>V.enCode('VILLE',V.decrire())
 V.lire=async texte=>propre(await V.deCode('VILLE',texte))
 function propre(o){
  if(!o||typeof o!=='object'||o.v!==1||!o.p||typeof o.p!=='object'||!Array.isArray(o.nom))return null
  const i=n=>clamp(floor(+n||0),0,31),q={name:[i(o.nom[0]),i(o.nom[1])],look:{},wins:clamp(floor(+o.wins||0),0,1023)};for(const k in starter)q.look[k]=wares[k]?.items[o.look?.[k]]?o.look[k]:starter[k];q.look.blason=blasons[o.look?.blason]&&armorial12.sien(o.look.blason)<0?o.look.blason:'croix'
  if(typeof o.visage==='string'&&o.visage.length<200&&typeof lireVisage==='function')try{const f=lireVisage(o.visage.toUpperCase().replace(/[^0-9A-Z]/g,''));if(f)q.visage=f}catch{}
  const p={};for(const k of V.sujets)if(o.p[k]!==undefined&&o.p[k]!==null)p[k]=copie(o.p[k]);const s=p.exploits?.statue;if(s?.look&&/^mien/.test(s.look.blason))s.look.blason='croix'
  return {v:1,hote:q,duels:max(0,floor(+o.duels||0)),titre:typeof o.titre==='string'?o.titre.slice(0,40):'',p}}
 V.propre=propre
 V.ouvrir=(o,{film=true,soi=false}={})=>{
  const v=o?.hote?o:propre(o);if(!v||V.active||typeof wire==='object'&&wire)return false
  const avant=partie.courante;partie.garder();carnet.oublier()
  const b=copie(purse);b.coins=V.pecule;delete b.reel;carnet.ecrire('v_bourse',b);carnet.ecrire('v_visage',copie(visage))
  if(v.p.biens&&typeof v.p.biens==='object')v.p.biens={...v.p.biens,caisse:0,jour:typeof jour11==='function'?jour11():0}
  for(const [k,t9] of Object.entries(partie.volets))if(!partie.communs.has(k)&&k!=='bourse'){const x=V.sujets.has(k)?v.p[k]:t9.tenir?.();if(x!==undefined&&x!==null)carnet.ecrire('v_'+k,x)}
  Object.assign(V,{active:true,soi,hote:v.hote,nom:knightName(v.hote.name),prenom:firstNames[v.hote.name[0]],titre:v.titre,duels:v.duels,avant})
  partie.entrer('visite');document.body?.classList?.add('visite11')
  if(!roam.active)roam.enter();enseigner(true);signal('visite',{ouverte:true,soi});V.placer({devant:true});if(film)V.tourner(V.plans());else V.accueillir()
  bandeau();return true}
 V.finir=()=>{
  if(!V.active)return false
  if(V.film)V.film.fin(true);V.active=false;enseigner(false);document.body?.classList?.remove('visite11')
  if(V.avant==='libre')partie.sortir();else partie.entrer(V.avant)
  const touches=carnet.oublier().filter(k=>partie.communs.has(k));if(touches.length)partie.relire(touches)
  bandeau();signal('visite',{ouverte:false});return true}
 V.rentrer=()=>veil(()=>{if(!V.finir())return;reset();if(dom&&$('#kit')?.onclick){$('#kit').onclick();accueil.neuf=true;accueil.redire()}})
 const enseignes=new Map(),sienne=n=>/^Ta maison$/i.test(n)?'Chez '+V.prenom:n.replace(/\b(ta|ton|tes)\b/gi,m=>({ta:'sa',ton:'son',tes:'ses'})[m.toLowerCase()]).replace(/^s/,'S')
 function enseigner(oui){
  if(!oui){for(const [d,n] of enseignes)Object.defineProperty(d,'name',n);enseignes.clear();hudKey='';return}
  for(const d of [...doors,...Object.values(rooms),...zones]){const n=Object.getOwnPropertyDescriptor(d,'name');if(!n||enseignes.has(d)||!n.get&&!/\b(ta|ton|tes)\b/i.test(n.value))continue;enseignes.set(d,n);Object.defineProperty(d,'name',n.get?{...n,get(){return sienne(n.get.call(this))}}:{...n,value:sienne(n.value)})}
  hudKey=''}
 const nonTouche=()=>{say(V.soi?'C\u2019est à '+V.prenom+' : on regarde, on ne déplace rien':'Tu es chez '+V.prenom+' : on regarde, on ne déplace rien',2.6);tone(330,247,.16,'triangle',.05)}
 {const avant=openSheet;openSheet=s=>{if(V.active&&s?.mine){nonTouche();return}avant(s)}}
 if(typeof proposer9==='function'){const avant=proposer9;proposer9=q=>{if(V.active){say('Cette porte est encore clouée',2);return}avant(q)}}
 const porte=()=>doors.find(d=>d.id==='logis'),versPlace=d=>{const x=square.x-d.x,z=square.z-d.z,L=hypot(x,z)||1;return [x/L,z/L]}
 V.placer=l=>{
  const sans=f=>{const v=veil;veil=g=>g();try{f()}finally{veil=v}}
  if(l.salle){const k=l.salle,chez=['logis',...Object.keys(devis9)].includes(k),R9=rooms[k];if(roomNow===R9)return
   sans(()=>{if(R9?.bien){if(roomNow)leaveRoom(true);passe=null;const q=biens.liste[R9.bien],p=q.at(0,q.F.bord8-.9);accueil.surPlace(p.x,p.z,q.F.ry+PI);biens.entrer(R9.bien,true);if(k!==q.salle){const o=etages.ouvert;o.push(k);try{etages.aller(k)}finally{o.splice(o.lastIndexOf(k),1)}}}else if(chez){if(!roomNow||!(roomNow===rooms.logis||etages.ouvert.includes(roomNow.k))){if(roomNow)leaveRoom(true);const d=porte();accueil.surPlace(d.x,d.z);enterRoom('logis')}if(k!=='logis')etages.aller(k)}else{if(roomNow)leaveRoom(true);const d=doors.find(o=>o.id===k);if(d)accueil.surPlace(d.x,d.z);enterRoom(k)}})
   if(l.coin){const r=roomNow,q=coinLibre(r);if(q){const w=toWorld(q.x,q.z);a.x=w.x;a.z=w.z;here={x:q.x,z:q.z};l.h=atan2(q.x-r.x,q.z-(r.z-(r.zoom||7.4)*.9));for(const g of a.legs){g.px=null;g.swing=null}a.cape.reset?.()}else l.h=0;a.h=gateAngle+l.h}else a.h=gateAngle+PI;return}
  if(roomNow){sans(()=>leaveRoom(true));passe=null}
  if(l.devant){const d=porte(),[nx,nz]=versPlace(d);if(l.coin){const c=l.cote||1,q=settle({x:d.x+nx*1.25-nz*1.9*c,z:d.z+nz*1.25+nx*1.9*c});l.h=atan2(-nx,-nz);accueil.surPlace(q.x,q.z,l.h)}else{accueil.surPlace(d.x+nx*2.6-nz*1.5,d.z+nz*2.6+nx*1.5,atan2(nx,nz));yaw=gateAngle+atan2(nx,nz);pitch=.14;zoom=7.06}return}
  accueil.surPlace(l.x,l.z,l.h??PI)}
 const coinLibre=r=>{for(const [u,v] of [...(r.bien?[[.16,-.06],[-.16,-.06],[0,.04]]:[]),[.31,-.2],[-.31,-.2],[.33,.02],[-.33,.02],[.24,-.3],[-.24,-.3],[0,-.3],[0,-.1]]){const p={x:r.x+u*r.w,z:r.z+v*r.d},q=settle({...p},.55);if(hypot(q.x-p.x,q.z-p.z)<.03)return p}return null}
 const cercle=oui=>{const o=a.rond11??=a.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 const doux=u=>u*u*(3-2*u),large=()=>clamp(1.34/max(.4,camera.aspect),1,1.85)
 V.tourSalle=(r,{p=r.dehors?.86:.47,R=r.dehors?9.4:(r.zoom||7.4)*1.16,de:h0=-.55,a:h1=.5,y=.95}={})=>({oeil:u=>{const h=PI+mix(h0,h1,doux(u)),q=R*large()*(1.04-.12*u);return [r.x+sin(h)*cos(p)*q,y+sin(p)*q,r.z+cos(h)*cos(p)*q]},but:()=>[r.x,y,r.z]})
 V.facade=(x,z,nx,nz,{loin=8.8,pres=5.4,haut=2.5,y0=2.1,y1=1.75}={})=>{
  const tx=-nz,tz=nx,arbre=(X,Z,Y)=>Y>2.3&&typeof tilleul==='object'&&hypot(X-tilleul.x,Z-tilleul.z)<5.4,point=(f,L)=>[x+(nx*cos(f)+tx*sin(f))*L,z+(nz*cos(f)+tz*sin(f))*L]
  const vues9=[[0,1.3],[-1.9,1.5],[1.9,1.5],[0,2.9],[-1.4,3.6],[1.4,3.6]],note=(f,L,y)=>{const [X,Z]=point(f,L);if(!clearView(X,Z,y,.25))return -9;let n=0;for(const [c,h] of vues9){const BX=x+tx*c+nx*.7,BZ=z+tz*c+nz*.7;let ok=1;for(let i=1;i<14&&ok;i++){const k=i/14,a9=mix(X,BX,k),c9=mix(Z,BZ,k),e=mix(y,h,k);if(k<.86&&!clearView(a9,c9,e)||arbre(a9,c9,e))ok=0}n+=ok}
   if(typeof tilleul==='object'){const D=hypot(tilleul.x-X,tilleul.z-Z),e=abs(angleDiff(atan2(tilleul.x-X,tilleul.z-Z),atan2(x-X,z-Z)));if(D<L+2)n-=3.4*clamp(1.25-(e-Math.atan(1.7/D))/.42)}
   return n-abs(f)*.45}
  let best=null,top=-99;for(let f=-1.2;f<=1.21;f+=.15)for(let L=loin;L>=pres-.01;L-=.85){const n=note(f,L,y0)+L*.06;if(n>top){top=n;best=[f,L]}}
  const [f0,L0]=best;let f1=f0,L1=L0;for(const [e,m] of [[-.42,-1.9],[.42,-1.9],[-.26,-1.3],[.26,-1.3],[-.14,-.8],[.14,-.8]]){const f=f0+e,L=max(4,L0+m);if([.35,.7,1].every(k=>note(mix(f0,f,k),mix(L0,L,k),y1)>top-2.2-L0*.06)){f1=f;L1=L;break}}
  return {vue11:top,oeil:u=>{const k=doux(u),[X,Z]=point(mix(f0,f1,k),mix(L0,L1,k)*mix(1,large(),.35));return [X,mix(y0,y1,k),Z]},but:()=>[x+nx*.3,haut,z+nz*.3]}}
 const compte=(n,un,des)=>n+' '+(n>1?des:un)
 V.plans=()=>{
  const qui=V.nom,L=[],d=porte(),[nx,nz]=versPlace(d),pieces=['logis',...etages.ouvert.filter(k=>rooms[k])],pose9=k=>(k==='logis'?nid.pose:nid.salles?.[k]||[]).length,total=pieces.reduce((s,k)=>s+pose9(k),0),w=purse.worn
  L.push({titre:'La ville '+de(V.prenom),sous:'Heaumebourg',t:5.6,lieu:{x:.2,z:60.2,h:0},oeil:u=>{const k=doux(u);return [mix(-7.5,5.5,k),mix(14.5,9.5,k)*mix(1,large(),.5),mix(49.5,52.5,k)]},but:u=>[0,mix(.6,1.8,u),mix(67,69,u)]})
  L.push({titre:qui,sous:V.titre||'Chevalier de Heaumebourg',note:V.soi||V.hote.wins?compte(V.soi?purse.wins:V.hote.wins,'victoire','victoires')+(V.duels?' en '+compte(V.duels,'duel','duels'):''):'',t:5.4,lieu:{x:.2,z:60.2,h:0},geste:'salut',qui:true,
   oeil:u=>{const h=PI+mix(-.62,.5,doux(u)),q=mix(4.7,3.7,doux(u))*mix(1,large(),.7);return [.2+sin(h)*q,mix(1.15,1.5,u),60.2+cos(h)*q]},but:()=>[.2,1.3,60.2]})
  if(V.soi&&w.monture&&w.monture!=='pied'&&wares.monture.items[w.monture])L.push({titre:wares.monture.items[w.monture].name,sous:'Sa monture',t:4.8,lieu:{x:-5.4,z:60.6,h:.55},qui:true,debut(){mountUp(a,w.monture,true)},fin(){dismount(a,true)},
   oeil:u=>{const h=PI+mix(.95,.1,doux(u)),q=mix(6.4,5.3,doux(u))*mix(1,large(),.7);return [-5.4+sin(h)*q,mix(1.3,1.9,u),60.6+cos(h)*q]},but:()=>[-5.4,1.65,60.6]})
  const F9=V.facade(d.x,d.z,nx,nz),loin9=c=>min(...[0,.5,1].map(u=>{const e=F9.oeil(u);return hypot(e[0]-d.x-nx*1.25+nz*1.9*c,e[2]-d.z-nz*1.25-nx*1.9*c)}))
  const G9=camera.aspect>1.15?{oeil:u=>{const k=doux(u),q=mix(1,large(),.35),x=mix(3.5,2.3,k)*q,z=mix(7.3,5.9,k)*q;return [d.x-nz*x+nx*z,mix(1.75,1.1,k),d.z+nx*x+nz*z]},but:()=>[d.x+nz*.3+nx*.2,3,d.z-nx*.3+nz*.2]}:F9
  L.push({titre:'Sa maison',sous:compte(pieces.length,'pièce','pièces')+(total?' · '+compte(total,'meuble','meubles'):''),t:4.8,lieu:{devant:true,coin:true,cote:G9!==F9?-1:loin9(1)>=loin9(-1)?1:-1},geste:'salut',devant:true,...G9})
  const titres={logis:'La grande salle',cour:'La cour close'};for(const k of pieces){const r=rooms[k],n=pose9(k);L.push({titre:titres[k]||devis9[k]?.titre||r.name,sous:n?compte(n,'objet choisi','objets choisis'):'Une page encore blanche',t:5.2,lieu:{salle:k,coin:true},geste:'salut',...V.tourSalle(r)})}
  for(const f of V.etapes)try{L.push(...f()||[])}catch(e){if(!dom)throw e;console.error('visite',e)}
  return L}
 if(typeof biens==='object'){
  const recul12={pont:[13,3.9],tour:[17,3.7],hotel:[13.5,4.1],grange:[13,3.2],halle:[14,3.4],moulin:[12,4.6]}
  V.sujets.add('biens');const vente=biens.proposer,achat=biens.acheter;biens.proposer=id=>{if(V.active){nonTouche();return}return vente(id)};biens.acheter=id=>V.active?false:achat(id)
  V.etapes.push(()=>{
   const L=[];for(const id of biens.miens()){
    const b=biens.liste[id],F=b.F,n=F.at(0,-1),nx=n.x-F.X,nz=n.z-F.Z,[loin,haut]=recul12[id]||[12.5,3.6],vue=V.facade(F.X,F.Z,nx,nz,{loin,pres:loin*.62,haut,y0:2.6,y1:2.2}),pose9=k=>(nid.salles?.[k]||[]).length,k=Object.keys(b.pieces).sort((x,y)=>pose9(y)-pose9(x)||(y===b.salle)-(x===b.salle))[0]
    const c=[1,-1].map(c=>[c,min(...[0,.5,1].map(u=>{const e=vue.oeil(u);return hypot(e[0]-F.X-nx*1.6+nz*1.9*c,e[2]-F.Z-nz*1.6-nx*1.9*c)}))]).sort((x,y)=>y[1]-x[1])[0][0]*(id==='grange'?-1:1),q=b.at(1.9*c,-1.6) 
    L.push(
     {titre:b.nom,sous:b.lieu||'Un bâtiment à '+V.prenom,note:usages11[biens.a[id].usage]?.nom==='Chez toi'?'':usages11[biens.a[id].usage]?.nom||'',t:4.4,lieu:{x:q.x,z:q.z,h:F.ry},devant:true,...vue},
     {titre:rooms[k].name||b.nom,sous:b.nom,t:4.8,lieu:{salle:k,coin:true},geste:'salut',...V.tourSalle(rooms[k])})}
   return L})
 }
 let E=null
 const ecran=()=>{
  if(E||!dom)return E;const o=make('div','');o.id='film11';o.hidden=true;const carton=make('div','carton11'),petit=make('small','',''),grand=make('strong','',''),note=make('p','','');carton.append(petit,grand,note)
  const points=make('div','points11'),suivant=button('Suivant',()=>V.film?.suivant(),'gold'),passer=button('Se promener',()=>V.film?.fin());const bas=make('div','bas11');bas.append(points,passer,suivant);o.append(make('i','bande11 haut'),make('i','bande11 bas'),make('i','noir11'),carton,bas);o.setAttribute('role','region');o.setAttribute('aria-label','Visite guidée')
  document.body.append(o);o.addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')V.film?.suivant()});if(typeof manette==='object')manette.plans.unshift(()=>V.film&&!o.hidden?o:null);return E={o,petit,grand,note,points,carton}}
 V.tourner=L=>{
  if(!L.length)return V.accueillir();ecran();let i=-1,p=null,s=0,change=false
  const fondu=f=>{if(!E||typeof setTimeout!=='function'){f();return}change=true;E.o.classList.add('fondu11');setTimeout(()=>{if(!V.film)return;f();setTimeout(()=>{E.o.classList.remove('fondu11');change=false},140)},i<0?0:300)}
  const passants11=(c,h)=>{if(roomNow)return;for(const n of folk){const X=(h?h.x:c[0])-c[0],Z=(h?h.z:c[2])-c[2],L=X*X+Z*Z||1,k=clamp(((n.x-c[0])*X+(n.z-c[2])*Z)/L),d=hypot(n.x-c[0]-X*k,n.z-c[2]-Z*k);if(hypot(n.x-c[0],n.z-c[2])<2.4||h&&(d<1.35||hypot(n.x-h.x,n.z-h.z)<1.7))n.hors11=true;else delete n.hors11}}
  const heure=mood,lueur=()=>{const [k,n]=moodGoal();lens.dusk=k;lens.night=n};mood='soir';cercle(false)
  const montrer=()=>{p=L[i];s=0;V.placer(p.lieu);lueur();pastime=F.jeu;p.debut?.();if(p.geste==='salut')a.salute=1.1;hudKey=''
   if(E){E.petit.textContent=p.sous||'';E.grand.textContent=p.titre;E.note.textContent=p.note||'';E.points.replaceChildren(...L.map((_,j)=>make('i',j===i?'ici':j<i?'vu':'')));E.carton.classList.remove('entre11');void E.carton.offsetWidth;E.carton.classList.add('entre11')}
   tone([392,440,523,587][i%4],[523,587,659,784][i%4],.5,'sine',.03)}
  const F=V.film={L,get i(){return i},get plan(){return p},
   suivant(){if(change)return;if(i+1>=L.length){F.fin();return}fondu(()=>{p?.fin?.();i++;montrer()})},
   fin(sec){if(V.film!==F)return;V.film=null;pastime=null;mood=heure;cercle(true);for(const n of folk)delete n.hors11;p?.fin?.();hudKey='';document.body?.classList?.remove('tourne11');if(E){E.o.hidden=true;E.o.classList.remove('fondu11')}if(!sec)veil(()=>{if(V.active){V.placer({devant:true});lueur();V.accueillir()}})},
   jeu:{kind:'visite',label:'',time:0,step(d){if(!p||change)return;s+=d;a.h+=angleDiff(gateAngle+(p.lieu.h??0),a.h)*min(1,d*6);if(s>=p.t)F.suivant()},
    key(k){if(k==='leave')F.fin();else F.suivant()},end(){F.fin(true)},
    oeil(){if(!p)return false;const u=clamp(s/p.t),c=p.oeil(u),b9=p.but(u),C=toWorld(c[0],c[2]),B=toWorld(b9[0],b9[2]);camera.position.set(C.x,c[1],C.z);camera.lookAt(B.x,b9[1],B.z);passants11(c,p.qui||p.devant?here:null);return true}}}
  document.body?.classList?.add('tourne11');if(E)E.o.hidden=false;fondu(()=>{i=0;montrer()})}
 V.accueillir=()=>say(V.soi?'Promène-toi : rien ne change la partie '+de(V.prenom):'Te voilà en visite. Entre, c\u2019est ouvert',4.2)
 let B=null
 function bandeau(){
  if(!dom)return;if(!B){B=make('div','');B.id='chez11';const t9=make('span','','');B.append(t9,button('Terminer',()=>V.rentrer()));document.body.append(B)}
  B.hidden=!V.active;if(V.active)B.firstChild.textContent='En visite chez '+V.prenom}
 label.hote='ton hôte'
 {const avant=roster;roster=()=>{const L=avant();if(!V.active||V.soi)return L;L.unshift({id:'hote',kind:'hote',k:V.hote,code:encodeKnight(V.hote)});return L.slice(0,5)}}
 {const avant=seat;seat=d=>{avant(d);if(!V.active||V.soi)return;const p=crew.find(p=>p.id==='hote');if(p&&p.chez11!==V.hote){p.chez11=V.hote;const q=porte(),[nx,nz]=versPlace(q);p.home=[q.x+nx*2.2+nz*1.7,q.z+nz*2.2-nx*1.7,atan2(nx,nz)];const w=toWorld(p.home[0],p.home[1]);Object.assign(p,{x:w.x,z:w.z,h:gateAngle+p.home[2]});p.root.position.set(p.x,0,p.z);for(const l of p.legs){l.px=null;l.swing=null}}}}
 const mots=['Bienvenue chez moi ! Entre, la porte est ouverte.','Fais le tour. J\u2019ai tout posé moi-même.','Tu as vu la grande salle ? J\u2019y ai passé des heures.']
 {const avant=roam.meet;let n=0;roam.meet=p=>{if(p?.kind!=='hote')return avant(p);p.salute=a.salute=1.1;greeted=t;signal('salute',{});speak(p.name,mots[n++%mots.length],[['Faire le tour de la maison',()=>V.tourner(V.plans().slice(2))],['Défier sa copie',()=>challenge(p.knight)],['Merci',null]])}}
 listeners.push(name=>{if(name==='round'&&V.film)V.film.fin(true);if(name==='town'||name==='round')bandeau()})
}
//@@ amis.js
'use strict'
const amis={note:'',tape:'',code:'',partage:null,etatPartage:null,editeur:false,renomme:false}
const bandeau15={on:false,mot:null,arrives:new Map(),plustard:new Set(),plus:[],peindre(){}}
{
 const seul19=globalThis.site19===true,salon19=()=>globalThis.salonSite19?.ici?.code||''
 const A=amis,V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const etats={menu:'au menu',ville:'en ville',duel:'en plein combat',salon:'dans un salon',visite:'en visite',fin:'sort d\u2019un duel',cote:'a posé son appareil'},ou=o=>o.absent?'sa liaison saute':etats[o.etat]||(o.town?'en ville':'dans le jeu')
 const copier=async(texte,bien)=>{try{await navigator.clipboard.writeText(texte);A.note=bien;A.code=''}catch{A.note='Garde le doigt sur le code pour le copier.';A.code=texte}accueil.redire()}
 const partirVers=fn=>{oldPause=false;$('#menu').close();veil(fn)}
 A.montrer=()=>partirVers(()=>{if(!V.ouvrir(V.decrire(),{soi:true}))say('Termine d\u2019abord ce duel',2)})
 A.visiter=async code=>{const v=await V.lire(code);if(!v){A.note='Ce code de ville n\u2019est pas entier. Demande-lui de le copier encore.';accueil.redire();return false}partirVers(()=>V.ouvrir(v,{soi:false}));return true}
 A.ouvre='';A.ville=async id=>{if(A.ouvre)return false;A.ouvre=id;accueil.redire();const c=await colis15.demander(id);A.ouvre='';if(wire||call?.s==='oui')return false;if(!c){A.note='Sa ville n\u2019a pas répondu. Essaie encore dans un instant.';accueil.redire();return false}return A.visiter(c)}
 A.defier=(peer,k)=>{if(online.has(peer)&&!(call?.s==='ask'&&call.to===peer))invite(peer,k)}
 const bloque19=()=>seul19&&!online.size&&Date.now()-(globalThis.salonSite19?.ici?.refus||0)<12e4
 const voie19=()=>{const q=seul19&&globalThis.salonSite19?.ici;return !q||!q.voie?'':q.voie==='direct'?'Liaison directe, d\u2019un appareil à l\u2019autre.':'Liaison par un relais : '+(q.ms<70?'vive':q.ms<160?'bonne':'un peu lente')+' ('+q.ms+' ms).'}
 const lent=()=>Date.now()-liaison13.de>7000,relie15=()=>bloque19()?['orange','Vos réseaux ne se parlent pas','Ton ami a bien ouvert le lien. Passez tous les deux en wifi, puis rouvrez le jeu.']:seul19&&Date.now()-(A.copie19||0)<25000&&!online.size?['vert','Ton lien est copié !','Colle-le dans un message : ton ami l\u2019ouvre, et il est là.']:({
  ouverte:seul19&&!salon19()?['','Personne n\u2019est relié','Envoie ton lien : ton ami l\u2019ouvre, et il est là.']:['vert','Tu es relié',online.size?voie19():presents15.moi.size?'Tes amis te verront dès qu\u2019ils ouvriront le jeu.':seul19?'Ton ami apparaît ici dès qu\u2019il ouvre ton lien.':'Il n\u2019y a personne d\u2019autre pour l\u2019instant.'],
  attente:['orange','Le jeu cherche les autres\u2026',lent()?seul19?'C\u2019est long. Vérifie ton réseau.':'C\u2019est long. Si tu es venu par un lien ouvert à tous, ou sans compte Claude, tu joues de ton côté.':''],
  coupee:['orange','La liaison a sauté','Le jeu la rattrape tout seul. Vérifie ton wifi si cela dure.'],
  fermee:liaison13.code==='revoked'?['rouge','Tu n\u2019es plus relié','Ton accès vient de changer. Ferme le jeu et rouvre-le.']:['rouge','Tu joues de ton côté',seul19?'La liaison entre joueurs n\u2019a pas pu s\u2019ouvrir. Recharge la page quand tu as du réseau.':'Tu es venu par un lien ouvert à tous, ou sans compte Claude : les autres ne te voient pas.'],
  absente:['','Pas de joueurs ici','Pour jouer à deux, va à l\u2019adresse du jeu.']})[liaison13.etat]
 const peutInviter=A.peutInviter=()=>!!A.partage&&A.etatPartage?.action!=='copy'&&A.etatPartage?.action!=='export'
 const etapes15=()=>seul19?peutInviter()?[['lettre','Envoie ton lien','Touche le bouton : il part par message, comme tu veux.'],['ecran','Il ouvre le lien','Rien à installer, aucun compte. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s\u2019allume ici. Touche « Défier ».']]:[]
  :liaison13.etat==='fermee'&&liaison13.code!=='revoked'?[['lettre','Donne ton adresse','Envoie à ton ami l\u2019adresse mail de ton compte Claude.'],['ecran','Il t\u2019invite','Dans son jeu : « Avec un ami », puis « Inviter un ami ».'],['duel','Ouvre son message','Ce lien-là vous relie. Son nom s\u2019allume ici.']]
  :peutInviter()?[['lettre','Invite-le','Touche le bouton et écris son adresse mail. Un simple lien ne suffit pas.'],['ecran','Il ouvre le jeu','Avec le message qu\u2019il reçoit et son compte Claude. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s\u2019allume ici. Touche « Défier ».']]
  :A.editeur?[['lettre','Invite-le','Avec le bouton « Partager » de Claude, autour du jeu : écris son adresse mail. Un simple lien ne suffit pas.'],['ecran','Il ouvre le jeu','Avec le message qu\u2019il reçoit et son compte Claude. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s\u2019allume ici. Touche « Défier ».']]
  :liaison13.etat==='ouverte'?[['ecran','Donnez-vous rendez-vous','Ton ami ouvre le jeu en même temps que toi, chacun chez soi.'],['duel','Défie-le','Une sonnerie, son nom s\u2019allume ici. Touche « Défier ».']]:[]
 const voirNom15=()=>{const L=[...document.querySelectorAll('.dit11 .rang9')],l=L[0]?.closest('.defile9');if(!l)return;const z=l.getBoundingClientRect(),bas=L.at(-1).getBoundingClientRect().bottom-z.bottom+44,haut=L[0].previousElementSibling.getBoundingClientRect().top-z.top-18;if(bas>0)l.scrollBy({top:min(bas,haut),behavior:'smooth'})}
 accueil.medailles.push(['amis','Avec un ami'])
 accueil.vues.amis={titre:'Avec un ami',corps(o){
  const {el2,bouton,bruit}=o,carte=(k,titre,texte,...suite)=>el2('section','carte11 '+k,make('i','image11'),el2('div','dit11',make('h3','',titre),make('p','',texte),...suite)),rang=(nom,sous,...b)=>el2('div','rang11',el2('span','',make('strong','',nom),make('small','',sous)),...b)
  const enLigne=[...online].map(([id,q])=>{const demande=call?.s==='ask'&&call.to===id,b=bouton('puce or11 defier15',()=>{bruit('combattre');A.defier(id,q.k)},demande?'On attend\u2026':'Défier');b.disabled=demande||!libre15(q)
   return rang(knightName(q.k.name),[ou(q),q.k.wins?q.k.wins+(q.k.wins>1?' victoires':' victoire'):''].filter(Boolean).join(' · '),b)})
  if(presents15.moi.size)enLigne.push(rang('Toi, sur un autre appareil',seul19?'La liaison marche. Pour un duel, il faut un autre joueur.':'La liaison marche. Pour un duel, il faut deux comptes.'))
  if(!shareMe&&liaison13.etat!=='fermee'&&liaison13.etat!=='absente')enLigne.push(rang('Ton chevalier est caché','Tes amis ne te voient pas arriver.',bouton('puce or11',()=>{bruit('reglage');shareMe=true;keep.set('partage',true);announce();accueil.redire()},'Me montrer')))
  const [feu,titre15,suite15]=relie15(),lanterne=el2('div','relie15 '+feu,make('i',''),el2('div','',make('strong','',titre15),suite15?make('small','',suite15):null));lanterne.setAttribute('role','status')
  const E15=online.size?[]:etapes15(),marches=E15.length?el2('ol','etapes15',...E15.map(([image,quoi,comment],i)=>el2('li',image,make('i',''),el2('div','',make('b','',(i+1)+'. '+quoi),make('span','',comment))))):null
  const rangee15=k=>{const r=el2('div','rang9',...(k?epithets:firstNames).map((n,i)=>{const ici=purse.name[k]===i,b=bouton('puce'+(ici?' or11':''),()=>{bruit('reglage');purse.name[k]=i;savePurse();announce();accueil.redire()},n);b.setAttribute('aria-pressed',ici);return b}));r.setAttribute('role','group');r.setAttribute('aria-label',k?'Surnom':'Prénom');return r}
  const monNom=liaison13.etat==='absente'?[]:[rang('Ton nom : '+knightName(purse.name),A.renomme?'Un prénom, un surnom : fais glisser, et touche.':'Donne à ton chevalier un nom que tes amis reconnaîtront.',bouton('puce or11',()=>{bruit('reglage');A.renomme=!A.renomme;accueil.redire();if(A.renomme)later(voirNom15,60)},A.renomme?'C\u2019est bon':'Changer')),...(A.renomme?[rangee15(0),rangee15(1)]:[])]
  const depuis=at=>{const j=floor((Date.now()-at)/864e5);return !at||j<0?'':j?'il y a '+j+(j>1?' jours':' jour'):'aujourd\u2019hui'}
  const L=[...villes.values()].sort((x,y)=>y.at-x.at).slice(0,8).map(q=>rang('La ville '+V.de(firstNames[q.k.name[0]]),['laissée '+depuis(q.at),q.k.wins?q.k.wins+(q.k.wins>1?' victoires':' victoire'):''].filter(Boolean).join(' · '),bouton('puce or11',()=>{bruit('destination');A.visiter(q.code)},'Visiter')))
  for(const [id,q] of online)if(q.ville&&!(q.by&&villes.has(q.by))){const prend=A.ouvre===id,b=bouton('puce or11',()=>{bruit('destination');A.ville(id)},prend?'On y va\u2026':'Visiter');b.disabled=!!A.ouvre||!!q.absent||['visite','cote'].includes(q.etat)||q.vers?.s==='go';L.unshift(rang('La ville '+V.de(firstNames[q.k.name[0]]),'joue en ce moment'+(q.k.wins?' · '+q.k.wins+(q.k.wins>1?' victoires':' victoire'):''),b))}
  const champ=make('input','');champ.type='text';champ.placeholder='Colle ici le code de sa ville';champ.autocomplete='off';champ.spellcheck=false;champ.setAttribute('aria-label','Code de la ville d\u2019un ami');champ.value=A.tape;champ.oninput=()=>A.tape=champ.value
  const lien=peutInviter()?bouton('gold11 inviter',()=>{bruit('ouvre');A.partage.set({open:!A.ouvert})},online.size?'Inviter un autre ami':'Inviter un ami'):!seul19&&liaison13.etat==='fermee'&&liaison13.code!=='revoked'?bouton('gold11 inviter',()=>{bruit('choix');copier('Invite-moi dans Les Heaumes avec mon adresse mail : \u2026 (celle de mon compte Claude). Dans ton jeu, touche « Avec un ami », puis « Inviter un ami ». Un simple lien ne suffit pas pour jouer ensemble.','Le message est copié. Colle-le à ton ami, avec ton adresse.')},'Copier un message pour lui'):null
  if(!seul19&&!online.size&&typeof plein19==='object'&&plein19.adresse)monNom.unshift(rang('Plus simple : l\u2019adresse du jeu','Là-bas, un lien suffit pour jouer à deux. Ta partie te suit.',plein19.aller('puce or11','Y aller')))
  if(seul19&&salon19()&&liaison13.etat!=='fermee')monNom.push(rang('Ton salon','Tous ceux qui ont ce lien s\u2019y retrouvent, aujourd\u2019hui comme demain.',bouton('puce',()=>{bruit('retour');globalThis.salonSite19.ici.quitter();accueil.redire()},'Quitter')))
  const E11=peutInviter()?A.etatPartage:{},attend=E11.badge?rang(E11.badge,'Quelqu\u2019un t\u2019attend peut-être.',bouton('puce or11',()=>{bruit('ouvre');A.partage.set({open:true})},'Voir')):null,frein=E11.disabled?make('p','note11',E11.disabled):null;if(lien&&frein)lien.disabled=true
  const note=A.note?make('p','note11',A.note):null,code=A.code?el2('textarea','code11'):null;if(code){code.readOnly=true;code.value=A.code;code.onclick=()=>code.select()}
  return el2('div','amis11',
   el2('section','carte11 ligne'+(enLigne.length?' monde15':''),make('i','image11'),el2('div','dit11',make('h3','','Jouez ensemble, chacun chez soi'),lanterne,...enLigne,attend,marches,lien,frein,...monNom,A.code?null:note)),
   carte('salon11','À plusieurs : 2 contre 2, 3 contre 3','Ouvre un salon et envoie le lien : tes amis arrivent dedans, choisissent leur camp, et tu lances le combat. Les places vides sont tenues par des chevaliers du royaume.',bouton('gold11',()=>{bruit('ouvre');accueil.vue='salon';accueil.pose9=true;accueil.redire()},salon33.en?'Revenir au salon':'Aller au salon')),
   carte('montrer','Montre-lui ta ville','Passe-lui l\u2019appareil. Un petit film lui fait voir ta maison pièce par pièce, puis il se promène avec ton chevalier. Rien de ce qu\u2019il touche ne change ta partie.',bouton('gold11',()=>{bruit('destination');A.montrer()},'Commencer la visite')),
   carte('ailleurs','Visite la sienne',L.length?'Les villes laissées ouvertes par les autres joueurs :':'Il te donne le code de sa ville, tu le colles ici. Et le tien s\u2019envoie comme un message.',...L,el2('div','coller11',champ,bouton('puce or11',async()=>{bruit('choix');if(await A.visiter(A.tape))A.tape=''},'Visiter')),el2('div','coller11',bouton('puce',async()=>{bruit('choix');copier(await V.code(),'Le code de ta ville est copié. Colle-le dans un message.')},'Copier le code de ma ville')),A.code?note:null,code))}}
 accueil.avis.push(()=>V.active?{petit:'En visite',grand:'Chez '+V.prenom,texte:'Rien de ce qui se passe ici ne change la partie d\u2019avant.',bouton:'Terminer la visite',fn:()=>{oldPause=false;$('#menu').close();V.rentrer()}}:null)
 const present15=()=>[...online].find(([id,o])=>libre15(o)&&!B15.plustard.has(id)&&!(B15.arrives.has(id)&&quoi15()?.cle==='arrive'+id));let ici15=''
 accueil.avis.unshift(()=>{if(wire||call)return null;const q=present15();if(!q)return null;const [id,o]=q;return {petit:'En ligne avec toi',grand:knightName(o.k.name),texte:ou(o).replace(/^./,c=>c.toUpperCase())+'.',bouton:'Défier',fn:()=>invite(id,o.k)}})
 {const avant=begin;begin=(...x)=>{if(accueil.ouvert){oldPause=false;$('#menu').close()}avant(...x)}}
 const B15=bandeau15,quoi15=()=>{
  const w=wire,c=call,q=Date.now(),nomW=w?.k?nameOf(w.k):'',nomC=c?nameOf(c.k):''
  if(w?.k&&!ended){
   if($('#menu')?.open)return {cle:'menu',titre:nomW+' t\u2019attend',texte:'Le duel est figé tant que ton menu est ouvert.',boutons:[['Arrêter',()=>interrupt('Tu as arrêté le duel')],['Reprendre le duel',()=>$('#menu').close(),'oui15']]}
   if(!w.attente||q-w.attente.de<450&&w.attente.cause!=='ailleurs')return null
   const [titre,texte]={pret:[nomW+' entre en lice\u2026','Encore un instant.'],silence:['La liaison a sauté','On attend '+nomW+'. Rien n\u2019est perdu.'],lui:[nomW+' ne te reçoit plus','On attend que sa liaison revienne.'],ailleurs:w.attente.quoi===3?[nomW+' regarde son menu','Le duel reprend dès son retour.']:[nomW+' a posé son appareil','Le duel vous attend tous les deux.']}[w.attente.cause]
   return {cle:'attente'+w.attente.cause+w.attente.quoi,titre,texte,de:w.attente.de,duree:reste15(w),boutons:[['Arrêter le duel',()=>interrupt('Tu as arrêté le duel')]],pris:true}}
  if(c?.s==='asked')return {cle:'recu'+c.n,titre:nomC+' te défie !',texte:'Un duel en direct, l\u2019un contre l\u2019autre.',de:c.at,duree:delais15.relever,boutons:[['Pas maintenant',()=>answer(false)],['Relever le défi',()=>answer(true),'oui15']],pris:true,ton:'defi'}
  if(c?.s==='oui')return {cle:'oui'+c.n,titre:'On sable la lice\u2026',texte:nomC+' t\u2019attend.'}
  if(c)return c.oui?{cle:'dit'+c.n,titre:nomC+' a dit oui !',texte:'Ses armes arrivent\u2026'}:{cle:'lance'+c.n,titre:'Défi lancé à '+nomC,texte:'Vingt secondes pour le relever.',de:c.at,duree:delais15.relever,boutons:[['Annuler',()=>dismiss('no')]]}
  if(B15.mot){if(q-B15.mot.de<4600)return {cle:'mot'+B15.mot.de,titre:B15.mot.texte,ton:B15.mot.ton};B15.mot=null}
  for(const f of B15.plus){const o=f();if(o)return o}
  if(!recevable15()||accueil.ouvert&&['amis','salon'].includes(accueil.vue)&&!(document.querySelector('.corps.amis .defile9')?.scrollTop>30))return null
  for(const [id,x] of B15.arrives){const o=online.get(id);if(!o||x.vu&&q-x.vu>15000){B15.arrives.delete(id);continue}if(!libre15(o))continue;x.vu||=q
   return {cle:'arrive'+id,titre:knightName(o.k.name)+(x.deja?' est là':' arrive !'),texte:ou(o).replace(/^./,c=>c.toUpperCase()),de:x.vu,duree:15000,boutons:[['Plus tard',()=>{B15.arrives.delete(id);B15.plustard.add(id);B15.peindre()}],['Défier',()=>{B15.arrives.delete(id);invite(id,o.k)},'oui15']]}}
  return null}
 let boite15=null,cle15='',secondes15=null
 const entier15=(k,texte)=>{const e=make(k,'');e.append(...texte.replace(/ ([!?;:»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').split(/(\S+-\S+)/).filter(Boolean).map(m=>/\S-\S/.test(m)?make('span','',m):m));return e}
 B15.on=dom
 B15.peindre=()=>{
  if(!dom)return;const o=quoi15();if(!o){if(boite15&&!boite15.hidden)boite15.hidden=true;cle15='';return}
  const lieu=[...document.querySelectorAll?.('dialog[open]')||[]].at(-1)||($('#menu')?.open?$('#menu'):document.body);if(!boite15){boite15=make('div','');boite15.id='defi15';boite15.setAttribute('role','status');boite15.setAttribute('aria-live','assertive')}if(boite15.parentNode!==lieu)lieu.append(boite15)
  if(o.cle!==cle15){cle15=o.cle;secondes15=make('em','');boite15.pris=!!o.pris
   const dit=make('div','');dit.append(entier15('strong',o.titre),...(o.texte?[entier15('small',o.texte)]:[]));const rang15=make('div','row15');rang15.append(...(o.boutons||[]).map(([l,f,k])=>button(l,()=>{if(typeof sonMenu==='function')sonMenu(k?'combattre':'retour');f();B15.peindre()},k||'')))
   const meche=make('b','');if(o.duree){meche.style.animationDuration=o.duree+'ms';meche.style.animationDelay=-max(0,Date.now()-o.de)+'ms'}boite15.replaceChildren(make('i',''),dit,secondes15,...(o.boutons?.length?[rang15]:[]),...(o.duree?[meche]:[]))}
  const classe=(o.ton||'')+(accueil.ouvert?'':wire&&!ended?' duel15':roam.active?' ville15':' fin15');if(boite15.className!==classe)boite15.className=classe
  if(o.duree){const r=max(0,Math.ceil((o.de+o.duree-Date.now())/1000))+' s';if(secondes15.textContent!==r)secondes15.textContent=r}
  if(boite15.hidden)boite15.hidden=false}
 if(typeof manette==='object')manette.plans.unshift(()=>boite15&&!boite15.hidden&&boite15.pris?boite15:null);else if(typeof setTimeout==='function')setTimeout(()=>{if(typeof manette==='object')manette.plans.unshift(()=>boite15&&!boite15.hidden&&boite15.pris?boite15:null)},0)
 const ouverture15=Date.now();let vu='';for(const id of online.keys())B15.arrives.set(id,{de:Date.now(),deja:true,vu:0})
 listeners.push((name,e)=>{
  if(name==='direct'){if(e.texte)B15.mot={texte:e.texte,ton:e.ton,de:Date.now()};if(accueil.ouvert&&accueil.vue==='amis')accueil.redire();B15.peindre()}
  else if(name==='ami'){if(!B15.arrives.has(e.peer)){B15.arrives.set(e.peer,{de:Date.now(),deja:Date.now()-ouverture15<9000,vu:0});if(!wire){tone(523,523,.16,'triangle',.09);later(()=>tone(659,659,.16,'triangle',.09),130);later(()=>tone(784,1046,.34,'triangle',.1),260)}
    if(!wire&&!recevable15()&&!roam.active)say(nameOf(e.o.k)+' est dans le jeu',2.4)}B15.peindre()}
  else if(name==='joueurs'&&accueil.ouvert&&accueil.vue==='amis'&&document.activeElement?.tagName!=='INPUT'){const k=liaison13.etat+presents15.cle+villes.size;if(k!==vu){vu=k;accueil.redire()}}
  else if(name==='round'||name==='town'||name==='end')B15.peindre()})
 if(dom){let tard=false,bloc19=false;setInterval(()=>{B15.peindre();if(bloque19()!==bloc19){bloc19=!bloc19;if(accueil.ouvert&&accueil.vue==='amis')accueil.redire();else if(bloc19&&!wire)dire15('Ton ami est là, mais vos réseaux ne se parlent pas.','non')}if(accueil.ouvert&&accueil.vue==='jeu'){const q=wire||call?null:present15(),k=q?q[0]+q[1].etat:'';if(k!==ici15){ici15=k;accueil.pose9=true;accueil.redire()}}if(accueil.ouvert&&accueil.vue==='amis'&&liaison13.etat==='attente'&&lent()!==tard){tard=lent();accueil.redire()}},300)}
 if(dom&&typeof globalThis.claude?.use==='function')Promise.resolve(globalThis.claude.use('ui')).then(async ui=>{
  if(!ui?.share)return;let commande=null;let dit15='';const poser=()=>{A.partage=A.etatPartage?commande:null;const e=A.etatPartage||{},k=[peutInviter(),e.disabled,e.badge].join();if(k!==dit15){dit15=k;if(accueil.ouvert&&accueil.vue==='amis')accueil.redire()}}
  commande=await ui.share({change(e){A.etatPartage=e||null;A.ouvert=!!e?.open;poser()}});poser()}).catch(()=>{})
 if(dom&&typeof globalThis.claude?.use==='function')Promise.resolve(globalThis.claude.use('user')).then(async u=>{A.editeur=await u?.canEdit?.()===true;if(A.editeur&&accueil.ouvert&&accueil.vue==='amis')accueil.redire()}).catch(()=>{})
 const colis19=sans=>V.enCode('PARTIE',{v:1,le:Date.now(),p:Object.fromEntries(carnet.clefs().filter(k=>!sans?.test(k)).map(k=>[k,carnet.lire(k)]).filter(([,v])=>v!==undefined&&v!==null))})
 A.sauver=()=>colis19()
 A.emporter=()=>colis19(/^(mesure|temoin|etalon)\d/)
 A.reprendre=async texte=>{const o=await V.deCode('PARTIE',texte);if(!o||o.v!==1||!o.p||typeof o.p!=='object'||V.active)return false
  for(const [k,v] of Object.entries(o.p))if(/^[\w~]{1,40}$/.test(k)&&!k.startsWith('v_')&&k!=='finesse')carnet.ecrire(k,v)
  partie.relire(Object.keys(partie.volets));announce();return true}
 let ouvert=false,colle='',dit=''
 accueil.rayons.push(o=>{
  const {rayon,geste,inter,bouton,bruit,peindre,el2}=o,ligne=carnet.etat==='en ligne',champ=make('input','');champ.type='text';champ.placeholder='Colle ici ton code de sauvegarde';champ.autocomplete='off';champ.spellcheck=false;champ.setAttribute('aria-label','Code de sauvegarde');champ.value=colle;champ.oninput=()=>colle=champ.value
  const etat=el2('div','etat11'+(ligne?' bon':''),make('strong','',ligne?'Gardée en ligne':'Gardée sur cet appareil seulement'),make('small','',ligne?'Ton chevalier, tes pièces et ta maison te suivent.':'Copie ton code de temps en temps : il rend tout, même si l\u2019appareil efface sa mémoire.')),zone=A.codeS?make('textarea','code11'):null;if(zone){zone.readOnly=true;zone.value=A.codeS;zone.onclick=()=>zone.select()}
  return rayon('Ta sauvegarde','confort sauve11',etat,
   ...(link==='local'?[]:[inter('Laisser visiter ma ville',keep.get('villeOuverte',true)!==false?'Les autres joueurs peuvent s\u2019y promener, sans rien toucher':'Personne ne peut y entrer',keep.get('villeOuverte',true)!==false,()=>{keep.set('villeOuverte',keep.get('villeOuverte',true)===false);announce()})]),
   geste('Copier ma sauvegarde',dit||'Un long code, à garder dans tes notes',async()=>{const c=await A.sauver();try{await navigator.clipboard.writeText(c);dit='Copiée. Colle-la dans tes notes.';A.codeS=''}catch{dit='Garde le doigt sur le code pour le copier';A.codeS=c}bruit('reglage');peindre()}),zone,
   geste('Reprendre une sauvegarde',ouvert?'Elle remplace la partie de cet appareil':'Avec un code copié plus tôt',()=>{ouvert=!ouvert;bruit('choix');peindre()}),
   ouvert?el2('div','coller11',champ,bouton('puce or11',async()=>{const oui=await A.reprendre(colle);bruit(oui?'choix':'refus');if(oui){ouvert=false;colle=''}peindre();o.mot(oui?'Ta partie est revenue.':'Ce code n\u2019est pas entier.')},'Reprendre')):null)})
 partie.communs.add('villeOuverte')
 A.arrivee=globalThis.location?.hash?.match(/^#partie=(PARTIE1[zt]\.[\w-]{16,60000})$/)?.[1]||''
 A.neuve=()=>!purse.duels&&!purse.wins
 A.accueillir=async()=>{const c=A.arrivee;A.arrivee='';if(!c)return false;const oui=await A.reprendre(c);dire15(oui?'Ta partie t\u2019a suivi.':'Ta partie n\u2019a pas pu suivre. Copie ta sauvegarde dans l\u2019autre page, puis reprends-la ici.',oui?'':'non');A.pose19=true;if(accueil.ouvert){accueil.pose9=true;accueil.redire()}return oui}
 if(dom&&seul19&&A.arrivee){
  for(const w of new Set([globalThis,parent]))try{w.history.replaceState(null,'',w.location.pathname+w.location.search)}catch{}
  const voir=()=>{if(!accueil.ouvert)return setTimeout(voir,250);if(A.neuve())A.accueillir();else{accueil.pose9=true;accueil.redire()}};voir()
  accueil.avis.unshift(()=>A.arrivee&&!A.neuve()?{petit:'Dans ton lien',grand:'Reprends ta partie',texte:'Elle vient de l\u2019autre page. Elle remplacera celle d\u2019ici.',bouton:'Reprendre',fn:A.accueillir,ferme:()=>A.arrivee=''}:null)}
}
//@@ nippes.js
'use strict'
const nippes={rateliers:2}
{
 const N=nippes
 const pieces9={
  gants:{os:['foreL','foreR','fistL','fistR'],fer:{brasG:2,brasD:2}},
  plastron:{os:['body','plastron','shoulderL','shoulderR','upperL','upperR','elbowL','elbowR'],fer:{torse:6,brasG:1,brasD:1}},
  jambes:{os:['thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR'],fer:{jambeG:3,jambeD:3}},
  casque:{os:[],fer:{tete:5}}}
 const pieceDe=Object.fromEntries(Object.entries(pieces9).flatMap(([k,o])=>o.os.map(j=>[j,k])))
 N.pieces=pieces9;N.noms={gants:'les gants',plastron:'le plastron',jambes:'les jambières',casque:'le casque',ecu:'l\u2019écu',cape:'la cape',cimier:'le cimier'}
 N.tout=()=>({gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1})
 const manche13=.48
 const porte=(p,j)=>!p.nippes||!pieceDe[j]||!!p.nippes[pieceDe[j]],tient=(n,z)=>min(places[z].fer,Object.entries(pieces9).reduce((s,[k,o])=>s+(n[k]?o.fer[z]||0:0),0))
 N.tient=tient
 const retailler=(G,toile,cuir)=>{
  const A=G.attributes,[P,N,D,J,W]=['position','normal','dye','skinIndex','skinWeight'].map(k=>Array.from(A[k].array)),n0=A.position.count,rangs=L=>new Set(L.map(n=>joints.indexOf(n)));let I=G.index.array
  if(toile){const os=rangs(['thighL','thighR','kneeL','kneeR']);for(let i=0;i<n0;i++)if(Math.round(D[i*3])===hue.mail&&os.has(J[i*4])){D[i*3]=hue.lin;D[i*3+1]*=.72}}
  if(cuir){const os=rangs(['foreL','foreR']),mil=new Map(),X=[],tour=i=>atan2(P[i*3],-P[i*3+2]),loin=i=>hypot(P[i*3],P[i*3+2]),pan=(a,b)=>loin(a)>.06&&loin(b)>.06&&abs(angleDiff(tour(a),tour(b)))>.2
   const point=(a,b)=>{const c=min(a,b)*1048576+max(a,b);let m=mil.get(c);if(m!==undefined)return m;const u=tour(a),v=tour(b),w=u+angleDiff(v,u)/2,r=(loin(a)+loin(b))/2,n=[0,0,0]
    for(const [i,h] of [[a,u],[b,v]]){const x=N[i*3],z=N[i*3+2];n[0]+=x*sin(h)-z*cos(h);n[1]+=N[i*3+1];n[2]+=x*cos(h)+z*sin(h)}const l=hypot(...n)||1;m=P.length/3;mil.set(c,m)
    P.push(r*sin(w),(P[a*3+1]+P[b*3+1])/2,-r*cos(w));N.push((n[0]*sin(w)+n[2]*cos(w))/l,n[1]/l,(-n[0]*cos(w)+n[2]*sin(w))/l);D.push(D[a*3],(D[a*3+1]+D[b*3+1])/2,(D[a*3+2]+D[b*3+2])/2);J.push(J[a*4],0,0,0);W.push(1,0,0,0);return m}
   for(let i=0;i<I.length;i+=3){let q=[I[i],I[i+1],I[i+2]];if(!os.has(J[q[0]*4])){X.push(...q);continue}
    const c=q.map((a,k)=>pan(a,q[(k+1)%3])),n=c.filter(Boolean).length;if(!n){X.push(...q);continue}const t9=n===1?c.indexOf(true):n===2?(c.indexOf(false)+1)%3:0;q=[0,1,2].map(k=>q[(t9+k)%3]);const [a,b,d]=q,e=point(a,b)
    if(n===1){X.push(a,e,d,e,b,d);continue}const f=point(b,d);if(n===2){X.push(a,e,d,e,f,d,e,b,f);continue}const g=point(d,a);X.push(a,e,g,e,b,f,g,f,d,e,f,g)}
   for(let i=0;i<P.length/3;i++)if(os.has(J[i*4])&&Math.round(D[i*3])===hue.trim&&P[i*3]*N[i*3]+P[i*3+2]*N[i*3+2]<0){D[i*3]=hue.leather;D[i*3+1]=mix(.42,1.02,clamp((P[i*3+1]+.045)/.10))}
   const coupe=[[.1175,.121,.95,-1,0],[.111,.055,.66,-1,.1],[.106,.004,.40,-1,.2],[.106,.004,.36,0,1],[.050,-.010,.22,0,1]],n=28;for(const o of os){const a=P.length/3;for(const [r,y,c,x,z] of coupe)for(let k=0;k<n;k++){const h=tau*k/n;P.push(r*sin(h),y,-r*cos(h));N.push(x*sin(h),z,-x*cos(h));D.push(hue.leather,c,0);J.push(o,0,0,0);W.push(1,0,0,0)}
    for(const e of [0,1,3])for(let k=0;k<n;k++){const b=(k+1)%n,u=a+e*n,v=u+n;X.push(u+k,v+k,u+b,u+b,v+k,v+b)}}
   I=X}
  const q=new T.BufferGeometry(),v=P.length/3,met=(k,a,n)=>q.setAttribute(k,new T.BufferAttribute(a,n));met('position',new Float32Array(P),3);met('normal',new Float32Array(N),3);met('dye',new Float32Array(D),3);met('skinIndex',new Uint16Array(J),4);met('skinWeight',new Float32Array(W),4)
  q.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(I):new Uint16Array(I),1));q.boundingSphere=G.boundingSphere;q.boundingBox=G.boundingBox;Object.assign(q.userData,G.userData,{mailles13:G});if(ajustage.formes.has(G))ajustage.formes.set(q,ajustage.formes.get(G));return q}
 const doublures=new WeakMap(),doubler=(p,toile,cuir)=>{
  if(!p.suit?.isSkinnedMesh)return;const g=p.suit.geometry,nue=g.userData.mailles13||g,k=(toile?1:0)+(cuir?2:0);if(!nue.attributes.dye)return
  let q=nue;if(k){let L=doublures.get(nue);if(!L)doublures.set(nue,L=[]);q=L[k]??=retailler(nue,toile,cuir)}if(g!==q)p.suit.geometry=q}
 N.poser=p=>{
  const n=p.nippes,c=p.corps;if(!n){p.enBraies=false;return}if(p.outfit!=='armure'||!p.suit)return
  p.enBraies=!n.plastron;for(const j of joints.slice(0,boned))if(!porte(p,j))setJoint(p,j,null)
  if(c&&!n.apparence)for(const z of spots9)c.fer[z]=min(c.fer[z],tient(n,z))
  if(!n.plastron){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}
  const nu=(l,oui)=>{if(oui){l.nu=true;l.skin.forEach(m=>m.visible=true)}};for(const l of p.hands){nu(l,!n.gants||!n.plastron);l.decouvert=n.gants&&n.plastron?null:[n.plastron?1:manche13,n.gants?1.46:9]}for(const l of p.legs)nu(l,!n.jambes)
  if(p.enBraies)vetir9(p)
  doubler(p,p.enBraies&&!!n.jambes,!!n.gants&&!n.plastron)
  if(!n.casque)teteNue(p,true);p.plume.visible=!!n.cimier;p.cape.visible=!!n.cape;if(!n.ecu)p.ecu=false
 }
 const patrons=new Map(),MANCHE=.205,doux=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const col13=(x,y,z)=>min(hypot(x,z-.01)-.255*doux(.50,.62,y),z<.02?abs(x)-(y-.40)*.60:9)
 N.gorge=lod=>{const cle='g'+lod;let g=patrons.get(cle);if(g)return g;const F9=corpsNu.forme,T9=F9('sous-torse',lod)||F9('torse',lod),noms=Object.keys(T9.attributes),L={},X=[];for(const k of noms)L[k]=[]
  let n=0;for(const [B,loin] of [[T9,.150],[F9('bras',lod,false),.120],[F9('bras',lod,true),.120]]){if(!B||noms.some(k=>!B.attributes[k]))continue;const P=B.attributes.position,N9=B.attributes.normal,I=B.index.array,rang=new Map(),h=i=>col13(P.getX(i),P.getY(i),P.getZ(i))
   const ici=i=>{let r=rang.get(i);if(r!==undefined)return r;const c=h(i),k=doux(.028,.100,c),e=.026*k;for(const nom of noms){const A=B.attributes[nom];for(let j=0;j<A.itemSize;j++){let v=A.array[i*A.itemSize+j];if(nom==='position')v-=N9.getComponent(i,j)*e;else if(nom==='color'&&j<3)v*=1-.35*k;L[nom].push(v)}}rang.set(i,r=n++);return r}
   for(let i=0;i<I.length;i+=3)if(min(h(I[i]),h(I[i+1]),h(I[i+2]))<loin)X.push(ici(I[i]),ici(I[i+1]),ici(I[i+2]))}
  g=new T.BufferGeometry();for(const k of noms){const A=T9.attributes[k];g.setAttribute(k,new T.BufferAttribute(new A.array.constructor(L[k]),A.itemSize,A.normalized))}g.setIndex(X);g.boundingSphere=T9.boundingSphere;patrons.set(cle,g);return g}
 const patron=(lod,D,G)=>{
  const cle=lod*4+(D?2:0)+(G?1:0);let g=patrons.get(cle);if(g)return g;let o=patrons.get('t'+lod);if(!o){const c=tailler(lod);let q;do q=c.next();while(!q.done);patrons.set('t'+lod,o=q.value)}g=o.g
  {const I=o.g.index.array,X=[];for(let i=0;i<I.length;i+=3){const c=o.cote[i/3];if(c===1&&!D||c===2&&!G||c===3&&D||c===4&&G)continue;X.push(I[i],I[i+1],I[i+2])}g=new T.BufferGeometry();for(const k in o.g.attributes)g.setAttribute(k,o.g.attributes[k]);g.setIndex(X)}
  patrons.set(cle,g);return g}
 function* tailler(lod){
  const S=[],fente=new Map();let F=[]
  const bord=(x,y,z,t)=>min(y-.150,col13(x,y,z),t>-1?MANCHE-t:9)
  const lire9=(g,bras)=>{const {position:A,normal:B,skinWeight:W9,skinIndex:J9}=g.attributes,n0=S.length,I=g.index;for(let i=0;i<A.count;i++){const q=[A.getX(i),A.getY(i),A.getZ(i)],w=new Map();for(let k=0;k<4;k++){const v=W9.getComponent(i,k);if(v>.001){let j=J9.getComponent(i,k);if(bras&&j>2&&j<9)j=2;else if(bras&&j>15&&j<22)j=15;w.set(j,(w.get(j)||0)+v)}}
    const t=bras?(abs(q[0])-.435)*.6428-(q[1]-.47)*.766:-1;S.push({p:q,n:[B.getX(i),B.getY(i),B.getZ(i)],w,t,h:bord(...q,bras?t:-1)})}for(let i=0;i<I.count;i+=3)F.push([n0+I.getX(i),n0+I.getX(i+1),n0+I.getX(i+2)])}
  lire9(corpsNu.forme('torse',lod),false);lire9(corpsNu.forme('bras',lod,false),true);lire9(corpsNu.forme('bras',lod,true),true)
  yield
  const placer=()=>{const rangs=new Map();return v=>{const c=(Math.round((v.p[0]+2)*5e3)*4e4+Math.round((v.p[1]+2)*5e3))*4e4+Math.round((v.p[2]+2)*5e3);let k=rangs.get(c);if(k===undefined)rangs.set(c,k=rangs.size);return k}}
  const sous=new Set();{const rang=placer(),ou=S.map(rang),cle=(i,j)=>{const a=ou[i],b=ou[j];return a<b?a*65536+b:b*65536+a},bord=new Map(),torse=new Map(),L=[],haut=F.filter(f=>S[f[0]].p[1]>.14||S[f[1]].p[1]>.14||S[f[2]].p[1]>.14)
   for(const f of haut)for(let k=0;k<3;k++){const c=cle(f[k],f[(k+1)%3]);if(S[f[0]].t>-1)bord.set(c,(bord.get(c)||0)+1);else{const v=torse.get(c);v?v.push(f):torse.set(c,[f])}}
   yield
   for(const f of haut)if(S[f[0]].t===-1){sous.add(f);if(abs(S[f[0]].p[0])<.08&&S[f[0]].p[1]<.40)L.push(f)}for(const f of L)sous.delete(f)
   while(L.length){const f=L.pop();for(let k=0;k<3;k++){const c=cle(f[k],f[(k+1)%3]);if(bord.get(c)===1)continue;for(const g of torse.get(c)||[])if(sous.has(g)){sous.delete(g);L.push(g)}}}}
  yield
  const mel=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
  const entre=(i,j,l)=>{const k=(min(i,j)*65536+max(i,j))*2+(l>.01?1:0);let n=fente.get(k);if(n===undefined){const a=S[i],b=S[j],u=(l-a.h)/(b.h-a.h),w=new Map();for(const [z,v] of a.w)w.set(z,v*(1-u));for(const [z,v] of b.w)w.set(z,(w.get(z)||0)+v*u);n=S.push({p:mel(a.p,b.p,u),n:mel(a.n,b.n,u),w,t:mix(a.t,b.t,u),h:l})-1;fente.set(k,n)}return n}
  const ciseau=(l,garde)=>{const N=[];for(const f of F){const e=[S[f[0]].h-l,S[f[1]].h-l,S[f[2]].h-l];if(e[0]>=0&&e[1]>=0&&e[2]>=0){N.push(f);continue}if(e[0]<=0&&e[1]<=0&&e[2]<=0){if(!garde)N.push(f);continue}
    for(const s of garde?[1]:[1,-1]){const P=[];for(let k=0;k<3;k++){const a=e[k]*s,b=e[(k+1)%3]*s;if(a>=0)P.push(f[k]);if(a>0&&b<0||a<0&&b>0)P.push(entre(f[k],f[(k+1)%3],l))}for(let k=1;k+1<P.length;k++)if(P[0]!==P[k]&&P[k]!==P[k+1]&&P[0]!==P[k+1]){const n=[P[0],P[k],P[k+1]];if(sous.has(f))sous.add(n);N.push(n)}}}F=N}
  ciseau(0,true);yield;ciseau(.017,false);yield
  const dessous=F.filter(f=>sous.has(f));F=F.filter(f=>!sous.has(f))
  const pli=(x,z)=>sin(atan2(x,-z)*11+.8);for(const v of S){const [x,y,z]=v.p,b=v.t>0?1:0,d=.021+(1-b)*(.024*Math.exp(-(((y-.262)/.07)**2))-.020*doux(.215,.158,y)+.0065*pli(x,z)*doux(.36,.21,y)*doux(.158,.20,y))+.021*doux(.03,MANCHE,v.t)+(v.h<.0165?.0045:0);v.q=[x+v.n[0]*d,y+v.n[1]*d,z+v.n[2]*d];v.a=min(d,.013)}
  const rang=placer(),lieu=[];for(const v of S){const k=rang(v);if(k===lieu.length){lieu.push(v);v.V=new Set()}v.k=k}
  yield
  for(const v of S)(lieu[v.k].freres??=[]).push(v)
  for(const L of lieu){const F9=L.freres,n=F9.length;if(n<2)continue;const q=[0,0,0],w=new Map();for(const v of F9){for(let i=0;i<3;i++)q[i]+=v.q[i]/n;for(const [z,p] of v.w)w.set(z,(w.get(z)||0)+p/n)}for(const v of F9){v.q=q.slice();v.w=w}}
  for(const f of F)for(let k=0;k<3;k++){const a=S[f[k]].k,b=S[f[(k+1)%3]].k;if(a!==b){lieu[a].V.add(b);lieu[b].V.add(a)}}
  yield
  {const couture=lieu.filter(v=>v.freres.length>1&&v.freres.some(o=>o.t===-1)&&v.freres.some(o=>o.t>-1)).flatMap(v=>v.p),pres=[],X9=couture.length?couture.reduce((m,x,i)=>i%3?m:min(m,abs(x)),9)-.13:9;let vus=0
   for(const v of lieu){if(!v.V.size||abs(v.p[0])<X9)continue;if(++vus%300===0)yield;const [x,y,z]=v.p;let d=.0169;for(let i=0;i<couture.length;i+=3){const a=x-couture[i];if(a>.13||a<-.13)continue;const b=y-couture[i+1],c=z-couture[i+2],e=a*a+b*b+c*c;if(e<d)d=e}if(d<.0169)pres.push([v,.62*(1-doux(.055,.13,sqrt(d)))])}
   yield
   const rg=new Map(),de=v=>{let r=rg.get(v);if(r===undefined)rg.set(v,r=rg.size);return r};for(const [v] of pres)de(v);const L9=pres.map(([v])=>Uint16Array.from(v.V,i=>de(lieu[i]))),noms=new Map();for(const v of rg.keys())for(const z of v.w.keys())if(!noms.has(z))noms.set(z,noms.size);const os=noms.size,qui=[...noms.keys()]
   let A9=new Float64Array(rg.size*os);for(const [v,r] of rg)for(const [z,p] of v.w)A9[r*os+noms.get(z)]=p;let B9=A9.slice()
   for(let tour=0;tour<9;tour++){yield;for(let r=0;r<pres.length;r++){const k=pres[r][1],L=L9[r],n=L.length,q=k/n,o=r*os;for(let z=0;z<os;z++){let e=0;for(let i=0;i<n;i++)e+=A9[L[i]*os+z];B9[o+z]=A9[o+z]*(1-k)+e*q}}const v=A9;A9=B9;B9=v}
   pres.forEach(([v],r)=>{const w=new Map();for(let z=0;z<os;z++)if(A9[r*os+z]>1e-6)w.set(qui[z],A9[r*os+z]);for(const o of v.freres)o.w=w})}
  yield
  const mous=[];lieu.forEach((v,k)=>{if(v.V.size&&v.h>=.03)mous.push([v,Uint16Array.from(v.V),new Float64Array(3)])})
  for(let tour=0;tour<7;tour++){yield;for(const [v,L,m] of mous){let x=0,y=0,z=0;for(let i=0;i<L.length;i++){const q=lieu[L[i]].q;x+=q[0];y+=q[1];z+=q[2]}const c=L.length;m[0]=mix(v.q[0],x/c,.55);m[1]=mix(v.q[1],y/c,.55);m[2]=mix(v.q[2],z/c,.55);const e=(m[0]-v.p[0])*v.n[0]+(m[1]-v.p[1])*v.n[1]+(m[2]-v.p[2])*v.n[2];if(e<v.a)for(let i=0;i<3;i++)m[i]+=v.n[i]*(v.a-e)}for(const [v,,m] of mous){v.q[0]=m[0];v.q[1]=m[1];v.q[2]=m[2]}}
  yield
  for(const [v] of mous)v.mou=true;for(const v of S)if(lieu[v.k].mou)v.q=lieu[v.k].q
  const somme=new Float64Array(lieu.length*3),faites=new Set();for(const f of F)for(const i of f)faites.add(S[i].k);for(const f of [...F,...dessous.filter(f=>f.some(i=>!faites.has(S[i].k)))]){const A=S[f[0]],B=S[f[1]],C9=S[f[2]],a=A.q,b=B.q,c=C9.q,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const v of [A,B,C9]){const k=v.k*3;somme[k]+=x;somme[k+1]+=y;somme[k+2]+=z}}
  const P=[],N=[],K=[],J=[],W=[],X=[],LL=[],cote=[],rang9=i=>{const v=S[i];if(v.r!==undefined)return v.r;const [x,y,z]=v.p,k=v.k*3,l=hypot(somme[k],somme[k+1],somme[k+2])||1,L=[...v.w].sort((p,q)=>q[1]-p[1]).slice(0,4),s=L.reduce((e,q)=>e+q[1],0)||1;while(L.length<4)L.push([0,0]);v.r=P.length/3;LL.push(v.h>.07&&v.t<.012?-1:0);P.push(v.q[0],v.q[1],v.q[2]);N.push(somme[k]/l,somme[k+1]/l,somme[k+2]/l)
   const o=(1-.34*doux(.40,.60,y)*(1-doux(-.02,.1,(abs(x)-.435)*.6428-(y-.47)*.766)))*(1-.30*doux(.20,.155,y))*(abs(v.h-.017)<.0006?.66:v.h<.017?1.07:1)*(v.t<0?1-.022*pli(x,z)*doux(.36,.21,y):1);K.push(o,o,o);for(const [j,w] of L){J.push(j);W.push(w/s)}return v.r}
  for(const L of [F,dessous])for(const f of L){const v=S[f[0]];X.push(rang9(f[0]),rang9(f[1]),rang9(f[2]));cote.push(L===dessous?v.p[0]>0?3:4:v.t>-.99?v.p[0]>0?1:2:0)}
  yield
  const devants=[];for(let k=0;k<X.length;k+=3){const i=X[k]*3,j=X[k+1]*3,l=X[k+2]*3;if(N[i+2]<=0&&max(P[i],P[j],P[l])>-.14&&min(P[i],P[j],P[l])<.24&&max(P[i+1],P[j+1],P[l+1])>.20&&min(P[i+1],P[j+1],P[l+1])<.56)devants.push(i,j,l)}
  const sonder=(x,y)=>{let r9=null,z0=9;for(let k=0;k<devants.length;k+=3){const i=devants[k],j=devants[k+1],l=devants[k+2],cx=P[l],cy=P[l+1],D9=(P[j+1]-cy)*(P[i]-cx)+(cx-P[j])*(P[i+1]-cy);if(abs(D9)<1e-9)continue
    const u=((P[j+1]-cy)*(x-cx)+(cx-P[j])*(y-cy))/D9,v=((cy-P[i+1])*(x-cx)+(P[i]-cx)*(y-cy))/D9,w=1-u-v;if(u<-.001||v<-.001||w<-.001)continue;const z=P[i+2]*u+P[j+2]*v+P[l+2]*w;if(z>z0)continue;z0=z;r9=[i,j,l,u,v,w]}
   if(!r9)return null;const [i,j,l,u,v,w]=r9,m=c=>[0,1,2].map(q=>c[i+q]*u+c[j+q]*v+c[l+q]*w),os=(u>v&&u>w?i:v>w?j:l)/3*4;return {p:m(P),n:m(N),J:J.slice(os,os+4),W:W.slice(os,os+4)}}
  const pose9=(p,n,c,l,o)=>{P.push(...p);N.push(...n);K.push(...c);LL.push(l);J.push(...o.J);W.push(...o.W);return P.length/3-1}
  const piece=(cx,cy,l,h,a)=>{const n=lod?3:6,G9=[];for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=(i/n-.5)*l,v=(j/n-.5)*h,o=sonder(cx+u*cos(a)-v*sin(a),cy+u*sin(a)+v*cos(a));if(!o)return;const b=i%n&&j%n,k=b?1:i%2^j%2?1.25:.55;G9.push(pose9(o.p.map((c,q)=>c+o.n[q]*(b?.0065:.002)),o.n,[.74*k,.66*k,.62*k],0,o))}for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=G9[i*(n+1)+j],s9=G9[i*(n+1)+j+1],r=G9[(i+1)*(n+1)+j],w=G9[(i+1)*(n+1)+j+1];X.push(q,s9,r,s9,w,r)}}
  piece(.135,.30,.105,.095,.16)
  if(!lod)for(const [y0,y1,f] of [[.455,.520,1],[.455,.520,-1]]){const A9=sonder(-f*((y0-.40)*.60+.012),y0),B9=sonder(f*((y1-.40)*.60+.012),y1);if(!A9||!B9)continue;const L=[];for(let i=0;i<=5;i++){const u=i/5,c=A9.p.map((v,q)=>mix(v,B9.p[q],u)+(q===2?-.010-.008*sin(u*PI):0));for(let k=0;k<5;k++){const h=k/5*tau,n=[0,cos(h),sin(h)];L.push(pose9(c.map((v,q)=>v+n[q]*.0062),n,[1,1,1],1,A9))}}for(let i=0;i<5;i++)for(let k=0;k<5;k++){const q=L[i*5+k],w=L[i*5+(k+1)%5],r=L[(i+1)*5+k],z=L[(i+1)*5+(k+1)%5];f>0?X.push(q,r,w,w,r,z):X.push(q,w,r,w,z,r)}}
  const g=new T.BufferGeometry(),set=(k,A9,n)=>g.setAttribute(k,new T.BufferAttribute(A9,n));set('position',new Float32Array(P),3);set('normal',new Float32Array(N),3);set('color',new Float32Array(K),3);set('lin9',new Float32Array(LL),1);set('skinIndex',new Uint16Array(J),4);set('skinWeight',new Float32Array(W),4);g.setIndex(new T.BufferAttribute(new Uint16Array(X),1));return {g,cote}}
 N.chemise=patron;N.preparer=function*(lod=0){const cle='t'+lod;if(!patrons.has(cle)){const o=yield* tailler(lod);if(!patrons.has(cle))patrons.set(cle,o)}yield;patron(lod,true,true);yield;N.gorge(lod)}
 {let faite=false;const devance=()=>{if(faite||patrons.has('t0')||!corpsNu.forme('torse',0))return;faite=true;etaler(N.preparer(),'chemise')};if(typeof later==='function'&&!R.software)listeners.push((name,e)=>{if(!faite&&(name==='room'||name==='town'&&e?.open))later(devance,name==='room'?600:4200)})}
 const vetir9=p=>{const K=p.corps9;if(!K?.braies||p.chemise9)return;const bras=s=>p.hands.some(o=>o.f*s>0&&!o.perdu),m=p.chemise9=new T.SkinnedMesh(patron(K.lod,true,true),K.braies.material);m.bind(K.sq,new T.Matrix4());m.boundingSphere=K.torse.boundingSphere;m.castShadow=true;m.name='chemise'
  Object.defineProperty(m,'visible',{get:()=>!!p.enBraies&&p.shorts.visible&&(!p.tronc10||!!p.tronc10.bassin),set(){}});Object.defineProperty(m,'geometry',{get:()=>patron(K.lod,bras(1),bras(-1)),set(){}});p.root.add(m)}
 {const i0=incarner;incarner=function(p){i0(p);if(p.enBraies)vetir9(p)}}
 N.mettre=(p,o)=>{p.nippes=o?{...o}:null;p.enBraies=false;for(const l of p.legs||[])l.chausse13=!!o?.apparence&&!o.jambes;if(R.software&&!p.suit)return;doubler(p,false);const e=p.etatArme,arme=p.armed;mend(p);p.armed=arme;p.etatArme=e;p.cloak?.userData.scars?.sali?.value.set(0,0);N.teinter(p)}
 {const t0=teteNue;teteNue=(p,on)=>t0(p,on||!!p.nippes&&!p.nippes.casque)}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.nippes)N.poser(p);return r}}
 if(typeof torseVu==='function'){const t0=torseVu;torseVu=function(p){t0(p);if(p.nippes&&!p.nippes.plastron&&p.outfit==='armure'){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}}}
 {const d0=dress;dress=function(p,look){d0(p,look);if(p.nippes)N.poser(p)}}
 listeners.push((name,e)=>{if(name==='mend'&&(e.p.nippes||e.p.enBraies))N.poser(e.p);else if(name==='bare'&&e.p.enBraies&&e.z.startsWith('bras'))e.p.hands[e.z.endsWith('G')?0:1].decouvert=[manche13,9]})
 {const h0=hangPlate;hangPlate=function(p,z){if(porte(p,platesOf(z).hang))h0(p,z)}}
 {const s0=shed;shed=function(p,mesh,list,...r){if(!list||porte(p,list[0]))s0(p,mesh,list,...r)}}
 const ronge=L=>(u,w,f)=>{let k=1;for(const [c,l,h,s] of L)if(!s||s===f){const q=abs(u-c)/l;if(q<1)k-=h*(1-q)**.8}return w*max(.2,k)},serre=L=>[...new Set([0,.06,.12,.2,.28,.36,.44,.52,.6,.68,.76,.82,.87,.91,.945,.97,.988,1,...L.flatMap(([c,l])=>[c-l,c-l*.5,c-l*.12,c+l*.12,c+l*.5,c+l])])].filter(u=>u>=0&&u<=1).sort((x,y)=>x-y)
 const breches=[[.17,.034,.36,1],[.29,.022,.26,-1],[.43,.04,.44,-1],[.5,.018,.2,1],[.63,.036,.5,1],[.77,.028,.4,-1],[.86,.022,.42,1]]
 const linge=(M,z0,z1,r,{x=()=>0,sy=.92,n=6,bout=1}={})=>{const l=(z1-z0)/n;for(let i=0;i<n;i++){const z=z0+i*l;M.fut([[z,r],[z+l*.12,r+.008],[z+l*.86,r+.0045],[z+l*1.02,r-.002]],11,hue.lin,{x:x(z+l/2),sy,orne:orne9.toile})}
  if(bout)for(const s of [-1,1])M.nappe((u,v)=>[x(z1)+(r+.004)*cos(.5)+.012*sin(u*4),-(r*.6)-.10*u,z1-.03-.03*v+.03*u*u+s*.0012,mix(1,.8,u)],5,1,hue.lin,{dehors:[0,-.05,z1-s],orne:orne9.toile})}
 forges9['vieille-sword']=(M,h)=>{
  M.lame(-.165,-allonge9.sword,u=>u<.84?mix(.094,.072,u/.84):.072*sqrt(max(0,1-((u-.84)/.16)**2.6)),u=>.034*mix(1,.7,u)*(u>.86?mix(1,.4,(u-.86)/.14):1),{gorge:[.05,.5,.26,.4],arete:.7,crans:[0,.1,.22,.34,.46,.58,.7,.8,.88,.94,.98,1],fin:serre(breches),denture:ronge(breches),onde:u=>.026*u*u-.012*sin(u*5),plat:h.metal,ame:h.metal,fil:h.metal})
  M.bras(u=>[mix(-.205,.175,u),-.158+.045*(u-.5)-.018*sin(u*5.4),mix(.026,.03,sin(u*PI)),.034],6,6,h.trim,{pans:true,orne:orne9.noir});M.pave(0,0,-.152,.09,.082,.062,.012,h.trim,{orne:orne9.noir})
  M.fut([[-.12,.036],[.16,.037]],9,h.leather,{sy:.88,orne:orne9.cuir});linge(M,-.112,.118,.0415,{n:7});M.fut([[.142,.03],[.15,.05],[.196,.054],[.222,.043],[.232,0]],6,h.trim,{pans:true,vif:true,orne:orne9.noir})
 }
 {const crans=[.12,.22,.3,.34,.38,.46,.58,.66,.7,.74,.82,.9],mange=u=>.055*max(0,1-abs(u-.34)/.075)+.035*max(0,1-abs(u-.7)/.06)+.05*max(0,1-u/.1)
 forges9['vieille-axe']=(M,h)=>{forges9.axe(M,h,{fer:M=>taillant9(M,-1,[[.06,-1.095],[.2,-1.09],[.36,-1.26]],[[.06,-.915],[.24,-.94],[.31,-.63]],.095,{bande:orne9.plat,joue:h.trim,ame:h.trim,fil:h.metal,rive:h.trim,ton:.94,pas:[0,.04,.08,...crans,1],denture:mange}),dos:(M,f)=>M.pave(f*.09,0,-1,.06,.1,.15,.014,h.trim,{orne:orne9.noir}),cuir:h.leather,bague:h.trim,or:h.trim,oeil:h.trim,email:0,coiffe:0})
  linge(M,-.2,.2,.0585,{x:z=>manche9(z,-1),n:8,sy:.86});linge(M,-.6,-.47,.05,{x:z=>manche9(z,-1),n:4,sy:.86,bout:0})}}
 {const L=[[.36,.05,.4,1],[.52,.04,.34,-1],[.7,.05,.44,1]],D=ronge(L)
 forges9['vieille-spear']=(M,h)=>{forges9.spear(M,h,{fanion:null,cuir:h.leather,bague:h.trim,or:h.trim,tete:(M,h,c,or)=>{douille9(M,c,or);M.lame(-1.8,-allonge9.spear,u=>.118*(u<.3?mix(.3,1,ease(u/.3)):max(0,1-((u-.3)/.7)**1.9)**.8),u=>.036*mix(1,.4,u),{gorge:[0,1,0,0],arete:.5,crans:[0,.1,.2,.3,.4,.5,.6,.7,.8,.88,.94,.98,1],fin:serre(L),plat:h.metal,fil:h.metal,denture:D});M.bras(u=>[0,mix(-1.8,-allonge9.spear+.03,u),mix(.022,.002,u),mix(.046,.012,u)],5,4,h.metal,{pans:true,orne:orne9.plat})}})
  linge(M,-.17,.17,.049,{n:9,sy:1});linge(M,-1.5,-1.36,.041,{n:5,sy:1})}}
 forges9['vieille-hammer']=(M,h)=>{const Z=-.915
  M.bras(u=>[.006*sin(u*7),mix(.36,-1.03,u),mix(.055,.049,u),mix(.05,.045,u)],14,10,h.wood,{orne:orne9.noyer});linge(M,-.2,.24,.057,{n:9});linge(M,-.62,-.52,.051,{n:3,bout:0})
  M.pave(-.03,0,Z,.5,.235,.255,.032,h.trim,{orne:orne9.noir});for(const [x,l,k] of [[-.262,.06,1.09],[.205,.055,1.06]])M.pave(x,0,Z,l,.235*k,.255*k,.024,h.metal,{orne:orne9.noir});for(const s of [-1,1]){M.pave(-.03,s*.112,Z,.13,.03,.2,.01,h.trim,{orne:orne9.noir});for(const q of [-.07,.07])M.clou(-.03,s*.126,Z+q,.017,h.metal,s,.6,8)}
  M.pave(0,0,-1.07,.085,.082,.07,.012,h.wood,{orne:orne9.noyer});M.pave(.006,0,-(allonge9.hammer-.02),.05,.07,.04,.008,h.trim,{orne:orne9.noir});for(const q of [-.77,-.7])M.virole(q,.049,.03,h.trim,{sy:.92,h:.009})}
 const rouille9=[1,.36,0,0],usure9=[.5,.16,0,0],facon13=e=>e===3?'bois':e<2?'vieille':''
 N.facon=facon13
 N.teinter=p=>{const e=p.etatArme??2,u=p.cloak?.userData;p.vieille=facon13(e);if(u?.trempe)u.trempe.value.w=rouille9[e];if(typeof remanier==='function')remanier(p);if(p.sheath)p.sheath.scale.setScalar(1)}
 const marquer=p=>{const W=p.cloak?.userData.scars?.wear.value,i=joints.indexOf('arme');if(W)W[i]=max(W[i],usure9[p.etatArme??2])}
 N.armer=(p,type,etat=2)=>{p.etatArme=type==='hands'?undefined:etat;N.teinter(p);equip(p,type);marquer(p)}
 N.ranger=(etat=2)=>{N.rateliers=etat;armoury.vieille=etat<2?'vieille':'';const u=armoury.cloak.userData.trempe;if(u)u.value.w=rouille9[etat];for(const o of plinths)if(o.model)rackDisplay(o,o.type)}
 {const u0=fight.unhand;fight.unhand=(p,h,power)=>{const e=p.etatArme,pad=u0(p,h,power);if(pad)pad.etat=e;return pad}}
 listeners.push((name,e)=>{if(name!=='take')return;const {p,pad}=e,avant=p.etatArme;p.etatArme=pad.etat??(pad.stray?avant:N.rateliers);pad.etat=avant;if(p.etatArme!==avant)N.teinter(p);marquer(p)})
 {const g0=gash;gash=function(p,z,info={}){if((info.q?.etatArme===0||info.q?.etatArme===3)&&p.corps&&p.corps.coups[z]>=1){if(z==='tete')p.daze=max(p.daze||0,.5);return}g0(p,z,info)}}
 const dos9={sword:[[.22,.60,.325],[-.62,-.78,.05]],axe:[[.27,.58,.315],[-.64,-.76,.09]],hammer:[[.27,.54,.335],[-.64,-.76,.10]],spear:[[-.02,.26,.47],[.545,.838,.03]]},haut9={axe:[[-.19,.12,.40],[.60,.80,.02],-1],hammer:[[-.17,.10,.42],[.60,.80,.02]]},q9=[V(),V(),V(),new T.Matrix4()]
 N.dos=(p,type)=>{
  if(R.software)return;const place=p.cape.visible&&haut9[type]||dos9[type]||dos9.sword,f=type&&type!=='hands'?type+facon9(p,type)+place[0][1]:'';if((p.dos9?.cle||'')===f){if(p.dos9)p.dos9.g.visible=true;return}
  if(p.dos9){p.dos9.g.removeFromParent();p.dos9=null}if(!f)return
  const g=group(p.body),[at,vers,cote=1]=place,[x,y,z,M]=q9;weaponModel(g,type,p);z.set(...vers).normalize().negate();y.set(0,.08,1).addScaledVector(z,-z.z-.08*z.y).normalize();x.crossVectors(y,z);if(cote<0){x.negate();y.negate()}
  g.quaternion.setFromRotationMatrix(M.makeBasis(x,y,z));g.position.set(...at);g.scale.setScalar(type==='spear'?.9:.94);g.traverse(m=>{if(m.isMesh)m.castShadow=!p.light});p.dos9={g,cle:f}
 }
 {const a0=animate;animate=function(p,d){a0(p,d);if(!p.nippes&&!p.dos9)return
  const v=p.nippes&&roam?.active&&!p.sword.visible&&!pastime?.nu9?p.armeVille||'':'',cote=v==='sword'&&p.nippes?.plastron;if(p.nippes)p.sheath.visible=!!cote&&p.weapon==='sword';const veut=cote||p.nippes?.cape&&(v==='sword'||v==='spear'||p.nippes.casque)?'':v;if(veut)N.dos(p,veut);else if(p.dos9)p.dos9.g.visible=false}}
 const vues9={gants:[.98,2.2,.62,1.22],plastron:[1.12,2.35,.5,1.3],jambes:[.5,2.35,.55,.85],casque:[1.6,2.0,.55,1.75],ecu:[.82,2.0,-.35,1.0],cape:[1.0,3.0,PI-.35,1.35],cimier:[1.86,2.4,.8,2.05],tenue:[1.02,3.5,.42,1.35]}
 {const s0=stagePhoto;stagePhoto=function(k,id){
  if(k!=='nippe'&&k!=='vieille'){const p=mannequin;if(p&&(p.nippes||p.etatArme!=null)){p.etatArme=undefined;N.mettre(p,null)}return s0(k,id)}
  const p=habillerMannequin()
  if(k==='vieille'){const [type,e]=id.split('.');p.etatArme=+e||0;p.nippes=null;p.vieille=facon13(p.etatArme);const o0=weaponModel;weaponModel=function(parent,t9,owner,x){return o0(parent,t9,{...owner,vieille:p.vieille},x)};try{const r=s0('arme',type);p.hard.userData.trempe.value.w=rouille9[p.etatArme];return r}finally{weaponModel=o0;p.vieille=''}}
  p.etatArme=undefined;if(p.hard.userData.trempe)p.hard.userData.trempe.value.w=0;booth.clear();dress(p,myLook());donnerVisage(p,teintesDe(visage));N.mettre(p,id==='tenue'?{...a.nippes}:{[id]:1,...(id==='cimier'?{casque:1}:id==='cape'?{plastron:1}:{})});p.root.traverse(m=>{m.castShadow=false});p.armed=id==='ecu';equip(p,id==='ecu'?'sword':'hands');p.armed=id==='ecu';p.calm=p.armed?0:1;p.root.visible=true;for(let i=0;i<14;i++)animate(p,1/30);p.cape.flush(true);p.accents.stars.visible=p.accents.swipe.visible=false
  const [y,far,turn,h]=vues9[id]||vues9.tenue;return [[-far*sin(turn),h,-far*cos(turn)],[id==='ecu'?-.42:0,y,id==='ecu'?-.4:0]]}}
 N.photo=(id,etat)=>{if(etat===undefined&&a.nippes)photos.delete('nippe:tenue');return etat===undefined?still('nippe',id):etat!==2?still('vieille',id+'.'+etat):still('arme',id)}
}
//@@ bourdon.js
'use strict'
const bourdon26={on:true,peut:()=>false,tient:p=>p?.bourdon?.k||0}
if(typeof nippes==='object'&&!R.software){
 const N=nippes,B9=bourdon26,H=V(),D=V(),P9=V(),X=V(),Y=V(),Z=V(),M=new T.Matrix4(),ECH=.9,talons=new Map()
 const talonDe=g=>{const m=(()=>{let r=null;g.traverse(o=>{if(!r&&o.isMesh)r=o});return r})(),G=m?.geometry;if(!G)return .9;if(!talons.has(G.uuid)){G.computeBoundingBox();talons.set(G.uuid,G.boundingBox.max.z)}return talons.get(G.uuid)*ECH}
 B9.peut=p=>B9.on&&!!p.nippes&&p.armeVille==='spear'&&!!roam?.active&&!p.sword.visible&&!p.armed&&!p.ride&&!(p.siege>.01)&&!p.carry&&!p.pose&&!p.mise9&&!p.k&&!p.air&&!p.corps?.perdu?.size&&!(p===a&&(pastime||sheet))
 const garder=p=>{
  const cle='spear'+(typeof facon9==='function'?facon9(p,'spear'):''),q=p.bourdon;if(q?.cle===cle)return q
  q?.g.removeFromParent();const g=group(p.root);weaponModel(g,'spear',p);g.scale.setScalar(ECH);g.traverse(m=>{if(m.isMesh)m.castShadow=!p.light});g.visible=false;return p.bourdon={g,cle,k:q?.k||0,w:q?.w||0,talon:0}}
 {const b0=fight.bras;fight.bras=(p,A,B)=>{
  b0?.(p,A,B);const q=p.bourdon;if(!(q?.k>.001))return
  const s=p.gaucher?-1:1,m=s>0?B:A,l=s>0?A:B,w=q.w,k=ease(q.k);vers14(m,s*(.615+.02*w),.17-.07*w+.02*abs(sin(p.walk))*w,-.33+.10*w-.05*sin(p.walk)*w,k)
  if(p.salute>0){const v=sin(PI*clamp(p.salute/1.1));vers14(l,-s*(.5+.12*sin(t*13)),1.12,-.2,min(1,v*1.6)*k)}}}
 const poser=(p,q)=>{
  const o=p.hands[p.gaucher?0:1],s=p.gaucher?-1:1,w=q.w;o.hand.updateWorldMatrix(true,false);H.setFromMatrixPosition(o.hand.matrixWorld);p.root.worldToLocal(H)
  const pas=sin(2*p.walk)*w,a9=.03+.44*w+.035*pas,e=.075+.03*w;D.set(s*sin(e),cos(e)*cos(a9),-cos(e)*sin(a9)).normalize()
  q.talon||=talonDe(q.g);const sol=level(p.x,p.z)-p.floor,haut=max(.2,(H.y-sol-.012)/D.y),bas=mix(haut,min(haut-.16,q.talon*.94),ease(w*1.6))
  Z.copy(D).negate();Y.set(0,.08,1).addScaledVector(Z,-Z.z-.08*Z.y).normalize();X.crossVectors(Y,Z);q.g.quaternion.setFromRotationMatrix(M.makeBasis(X,Y,Z));q.g.position.copy(H).addScaledVector(D,q.talon-bas)}
 {const a1=animate;animate=function(p,d){
  const veut=B9.peut(p),q=veut?garder(p):p.bourdon;if(q){q.k=veut?min(1,q.k+d*4.5):max(0,q.k-d*6);q.w=mix(q.w,min(1,p.v||0),min(1,d*7))}
  a1(p,d);if(!q)return;const dans=q.k>.35;q.g.visible=dans&&p.root.visible!==false;if(dans){poser(p,q);if(p.dos9?.cle?.startsWith('spear'))p.dos9.g.visible=false}}}
}
//@@ encres.js
'use strict'
const encres12={
 houx:'<path class="l" d="M57 56q-3-9-12-10 1-7-7-10-1-6-9-8 1 8-5 11 3 6-3 12 7 1 8 8 7-3 11 4 8-6 17-7zM63 56q3-9 12-10-1-7 7-10 1-6 9-8-1 8 5 11-3 6 3 12-7 1-8 8-7-3-11 4-8-6-17-7z"/><path d="M57 56q-3-9-12-10 1-7-7-10-1-6-9-8 1 8-5 11 3 6-3 12 7 1 8 8 7-3 11 4 8-6 17-7zM63 56q3-9 12-10-1-7 7-10 1-6 9-8-1 8 5 11-3 6 3 12-7 1-8 8-7-3-11 4-8-6-17-7z"/><path class="f" d="M55 55Q42 46 30 33M44 46l-9 1M38 40l-1-7M65 55q13-9 25-22M76 46l9 1M82 40l1-7"/><path class="a" d="M60 52a6.500 6.500 0 1 1 .1 0zM52 66a6.500 6.500 0 1 1 .1 0zM68 66a6.500 6.500 0 1 1 .1 0z"/><path class="f" d="M57 44q1-2 3-2M49 58q1-2 3-2M65 58q1-2 3-2"/><path d="M60 68q1 14-3 24"/><path class="f" d="M16 18v10m-5-5h10m-8.500-3.500 7 7m0-7-7 7M102 74v10m-5-5h10m-8.500-3.500 7 7m0-7-7 7M103 14v6m-3-3h6M20 78v6m-3-3h6"/>',
 couverts:'<path class="l" d="M26 54h68q-2 30-34 32-32-2-34-32z"/><path d="M26 54h68q-2 30-34 32-32-2-34-32zM44 88h32M30 60q30 8 60 0"/><path class="f" d="M46 44q-6-8 0-15 5-7 0-14M60 42q-6-9 0-17 5-8 0-15M74 44q-6-8 0-15 5-7 0-14"/><path d="M10 92V60M6 34v12q0 7 4 8 4-1 4-8V34M10 34v14"/><path d="M110 92V62M110 62q-7-3-6-17 2-10 6-10t6 10q1 14-6 17z"/><path class="a" d="M57 71q-7-5-6-10 3-4 7 0 4-4 7 0 1 5-8 10z"/>',
 carotte:'<path class="a" d="M49 42q-3-9 9-10 12 0 11 10-2 25-10 50-9-24-10-50z"/><path d="M51 54q5 3 10 1M59 66q4 1 7-1M55 77q3 2 6 0"/><path d="M58 32Q49 19 36 17q5 11 19 15M60 32Q57 15 62 4q7 14 2 28M64 32q6-13 21-14-6 12-18 15"/><path class="f" d="M57 30Q50 23 43 20M62 30q0-12 0-20M66 31q6-7 13-10"/><path class="f" d="M10 44q12-5 18-1t18-1M72 42q10-4 18 1t20-2M20 52h7M94 53h8M30 60h4"/><text x="74" y="82" class="t">la tête</text><text x="74" y="93" class="t">en bas</text>',
 arrosoir:'<path class="l" d="M30 46h42l5 44H25z"/><path d="M30 46h42l5 44H25zM28 58h45M26 80h49"/><path d="M34 46Q30 16 52 16t18 30M74 70l22-30M76 80l28-32M92 32l18 16-7 3-13-12z"/><path class="f" d="M106 56l3 8M113 52l4 8M100 61l3 8M110 68l3 8M117 64l2 7"/><path class="a" d="M50 62q7 9 0 14-7-5 0-14z"/>',
 lavande:'<path d="M52 97Q53 72 43 48M58 97q0-30 2-52M65 97q-1-24 12-46"/><path class="a" d="M43 48q-9-5-7-13-5-8 2-14-1-9 5-13 6 6 3 14 5 7 1 14 3 7-4 12zM60 45q-7-6-4-13-5-8 1-15-3-8 3-14 6 6 3 14 6 7 1 15 3 7-4 13zM77 51q-6-7-1-14-3-9 4-14 0-8 7-12 4 8 0 14 3 8-3 14 1 8-7 12z"/><path d="M46 74q12 7 25 0M50 74l-8 9M66 75l9 8"/><path class="f" d="M97 44q7-5 14-3M99 52q7-1 13 4M93 36q4-8 11-10M96 60q6 3 8 9"/><text x="78" y="92" class="t">tchoum</text>',
 soleils:'<path d="M36 98Q28 72 45 48M86 98q9-28-10-46"/><path d="M34 78Q18 76 12 64q14-3 21 10M89 78q14-1 20-13-14-3-20 9"/><path class="a" d="M44 24Q44 13 47 13 51 18 50 24M50 24Q56 14 58 16 59 22 55 27M55 27Q65 22 66 25 63 31 57 33M57 33Q68 34 68 37 63 40 56 38M56 38Q65 45 63 48 57 48 52 42M52 42Q56 53 53 54 48 51 47 44M47 44Q44 55 41 54 39 49 42 42M42 42Q33 50 31 48 32 42 38 38M38 38Q27 40 26 37 30 33 37 33M37 33Q26 28 28 25 34 24 39 27M39 27Q33 18 36 16 41 18 44 24M76 28Q79 17 82 18 84 23 81 29M81 29Q89 22 91 24 90 30 84 33M84 33Q96 31 96 34 92 38 85 38M85 38Q96 43 94 46 89 47 83 43M83 43Q89 52 87 54 81 52 78 46M78 46Q79 57 76 57 72 53 73 46M73 46Q68 56 65 54 64 48 69 43M69 43Q59 48 58 45 60 40 67 38M67 38Q56 37 56 34 61 31 68 33M68 33Q59 26 61 24 67 24 71 29M71 29Q67 18 71 18 75 21 76 28"/><path class="l" d="M37 34a10 10 0 1 0 20 0 10 10 0 1 0-20 0zM67 37a9 9 0 1 0 18 0 9 9 0 1 0-18 0z"/><path d="M37 34a10 10 0 1 0 20 0 10 10 0 1 0-20 0zM67 37a9 9 0 1 0 18 0 9 9 0 1 0-18 0z"/><path class="f" d="M43 32q2-2 3 0M50 32q2-2 3 0M44 38q3 3 7 0M71 35q2-2 3 0M78 35q2-2 3 0M73 41q3 3 6 0"/>',
 traite:'<path class="l" d="M28 22h62v58q0 10-9 10H28z"/><path d="M28 12q-11 0-11 8 0 7 11 7M28 12h64q11 0 11 8 0 7-13 7H28M28 27v55q0 9-10 9h62q10 0 10-10V27M18 91q-8 0-8-7h18"/><path class="f" d="M38 37h42M38 45h38M38 53h42M38 61h18"/><path class="a" d="M42 80q-4-9 2-12 7-1 7 6-1 8-9 6zM66 82q-5-8 0-12 7-2 8 5 0 8-8 7z"/><path class="f" d="M43 75q2-3 5-1M67 77q2-4 5-1"/><text x="94" y="50" class="t">paix</text>',
 citrouille:'<path class="a" d="M54 34Q22 24 12 54q-5 30 21 37 21 5 42 0 27-7 22-37-10-30-43-20z"/><path d="M54 34q-15 28-2 58M54 34q17 28 5 58M42 34q-24 26-11 57M68 34q24 26 9 57"/><path d="M52 34q-1-14 9-18l3 6q-5 3-4 12M61 17q12-9 19 1-9 6-16 3"/><path class="f" d="M108 93V80m-5 13 5-7 5 7M103 83h10M108 77a4 4 0 1 1 .1 0"/><text x="100" y="66" class="t">toi</text>',
 fleur:'<path d="M44 98Q38 62 52 42 62 27 78 31"/><path d="M43 80Q26 78 18 64q17-3 25 12M44 66q12-2 20-14 6 14-19 20"/><path class="a" d="M78 31q-4-14 8-18 2 7 7 8 7-5 14 0-2 6 1 11 6 4 3 11-8 1-11 5-7 5-13 0-1-7-6-9-4-3-3-8z"/><path d="M89 34a5 5 0 1 0 .1 0M93 40l5 5M88 44l1 6M95 36l6-1"/><path class="f" d="M100 62q-2 8-9 12M108 58q0 10-6 17M92 60q-3 4-8 6"/><text x="66" y="92" class="t">bonjour</text>',
 boite:'<path class="l" d="M29 54V31q0-16 14-17l24-2q14 0 14 16l1 22z"/><path d="M50 97l-1-43M60 97l0-44M43 98q12-4 25 0"/><path d="M29 54V31q0-16 13-17t14 17l1 21zM42 14l25-2q14 0 14 16l1 22-25 2"/><path d="M35 34l15-1M40 44q3-3 5 0"/><path class="a" d="M74 30V4l17 6-16 6"/><path class="f" d="M19 57V13m-3 4 3-4 3 4m-6 36 3 4 3-4M28 64l55-3"/><text x="2" y="40" class="t">42 ?</text><text x="69" y="78" class="t">à peu près</text>',
 gustave:'<path class="l" d="M9 73l25-14q-4-14 12-21 13-4 16-13 3-12 17-12 14 1 13 15 0 7-6 12 3 22-17 32-18 8-35 0l-22 6z"/><path d="M9 73l25-14q-4-14 12-21 13-4 16-13 3-12 17-12 14 1 13 15 0 7-6 12 3 22-17 32-18 8-35 0l-22 6zM9 73l24-3"/><path d="M36 60q11-17 35-10-4 17-29 19M44 62q10-2 18-8M43 66q12-1 21-9"/><path d="M92 25l11 5-12 4"/><circle class="p" cx="82" cy="25" r="2"/><path class="a" d="M64 15Q77 1 91 13l10 2q-8 5-37 2z"/><path d="M66 42L43 64M36 63l17-4 4 15-17 4zM38 66q9 5 16 0"/><path d="M55 77l-2 13m-6 3 6-3 7 3M68 75l1 14m-6 3 6-3 7 3"/><path class="f" d="M108 12l4-5M110 20l6-2M104 6l1-5"/>',
 chat:'<path class="l" d="M44 92q-11-2-11-20t13-26q-6-6-6-16V15l11 9q8-3 16 0l11-9v15q0 10-6 16 13 9 13 28t-10 18z"/><path d="M44 92q-11-2-11-20t13-26q-6-6-6-16V15l11 9q8-3 16 0l11-9v15q0 10-6 16 13 9 13 28t-10 18zM85 86q20 1 17-22-2-11-9-7 1 14-9 16"/><path d="M36 62q-15-5-14-21 2-8 8-4 1 11 10 16M23 42l3 3M27 38l2 4"/><path d="M47 33q3-3 6 0M65 33q3-3 6 0M57 39h4l-2 3zM59 42q-3 4-6 2M59 42q3 4 6 2"/><path class="f" d="M44 38l-11-2M44 41l-11 2M74 38l11-2M74 41l11 2M54 92v-8M64 92v-8"/><path class="f" d="M12 30l-6-3M14 22l-4-5M22 18V11"/>',
 pave:'<g class="d"><path d="M8 30h32v24H8zM43 30h32v24H43zM78 30h34v24H78zM8 57h15v24H8zM26 57h32v24H26zM61 57h32v24H61zM96 57h16v24H96z"/></g><path class="a" d="M50 49q-3-9 2-14 6-3 9 3 2 6-2 13zM52 51l7 1"/><path class="f" d="M43 24h32m-28-3-4 3 4 3m24-6 4 3-4 3M8 88h85m-81-3-4 3 4 3m77-6 4 3-4 3"/><text x="51" y="19" class="t">412</text><text x="40" y="98" class="t">94 pavés</text>',
 trefle:'<path d="M58 97q2-22 2-41"/><g><path class="l" d="M60 54Q38 57 36 42q1-11 12-9 10 3 12 21zM60 54Q82 57 84 42q-1-11-12-9-10 3-12 21zM60 54Q48 33 55 25q7-6 13 1 5 9-8 28z"/><path d="M60 54Q38 57 36 42q1-11 12-9 10 3 12 21zM60 54Q82 57 84 42q-1-11-12-9-10 3-12 21zM60 54Q48 33 55 25q7-6 13 1 5 9-8 28z"/></g><path class="f" d="M59 53Q50 50 43 41M61 53q9-3 16-12M60 50q-1-10 1-20M59 78q10-3 16-12M59 88q-12-2-18-11"/><path class="f" d="M92 88q3-7 9-3 6-5 9 2-1 6-9 10-8-4-9-9z"/>',
 dragon:'<path class="l" d="M18 86q-5-26 18-31 12-2 16-12l6-20q4-12 18-11 13 1 17 9l19 1-1 9-14 6 13 8-3 9-23 1q-8 2-9 11 0 14-8 20z"/><path d="M18 86q-5-26 18-31 12-2 16-12l6-20q4-12 18-11 13 1 17 9l19 1-1 9-14 6 13 8-3 9-23 1q-8 2-9 11 0 14-8 20zM30 86v8M38 86v8M56 86v8M64 86v8M19 82Q4 84 4 66l-3 6M4 66l6 5"/><path d="M60 18l-9-2 5 9-9 1 5 8-9 3 4 7-10 1 2 8-10-2 1 9"/><path class="f" d="M36 70q2-16 18-18-2 7 2 9-7 1-7 7-8-2-13 2z"/><circle class="p" cx="79" cy="22" r="2.200"/><path d="M73 15l9 3"/><path class="f" d="M106 25l1 0M112 14q4-4 1-9M118 17q4-3 2-8"/><path class="a" d="M99 47q-8-3-6-12l0-6 5 3h4l5-3 0 6q2 9-8 12z"/><path class="f" d="M96 37q1-1 2 0M101 37q1-1 2 0M98 41q1 1 3 0M101 47q9 4 9 14"/><text x="78" y="84" class="t">Rooo !</text>',
 ruban:'<path class="a" d="M60 45Q42 20 20 26 8 32 13 48q8 12 26 6 12-4 21-9zM60 45q18-25 40-19 12 6 7 22-8 12-26 6-12-4-21-9z"/><path class="a" d="M55 50L36 92l11-4 5 9 13-44M65 50l21 40-11-3-4 10-13-44"/><path d="M53 38q7-5 14 0 3 8-1 14-7 4-13 0-3-7 0-14z"/><path class="f" d="M52 42q-14-8-28-8M52 48q-12 4-24 3M68 42q14-8 28-8M68 48q12 4 24 3"/><text x="4" y="98" class="t">rouge</text>',
 poule:'<path class="l" d="M22 40q-8-14 2-18 8 12 24 14 14-2 18-16 2-10 12-9 11 2 9 14-1 6-4 10 6 28-18 38-22 6-36-8-10-10-7-25z"/><path d="M22 40q-8-14 2-18 8 12 24 14 14-2 18-16 2-10 12-9 11 2 9 14-1 6-4 10 6 28-18 38-22 6-36-8-10-10-7-25z"/><path d="M34 52q14-8 30 0-4 16-20 14-8-4-10-14M42 58q8-2 14-5M42 62q8-1 12-5"/><path class="a" d="M70 12q-2-8 4-6 2-6 6-1 6-3 5 3 5 0 3 6"/><path class="a" d="M86 28q5 2 2 7-4 1-4-5z"/><path d="M88 20l10 4-10 3M76 17l7 3"/><circle class="p" cx="80" cy="21" r="1.700"/><path d="M50 74l-2 14m-6 3 6-3 6 3M60 73l1 14m-6 3 6-3 6 3"/><path class="f" d="M12 90q0-9 5-9t5 9q-5 5-10 0zM92 86q0-9 5-9t5 9q-5 5-10 0zM104 93q0-9 5-9t5 9q-5 5-10 0z"/>',
 aiguille:'<path d="M14 88L94 14q8-4 6 3L18 90z"/><path class="f" d="M88 22l7-6"/><path class="a s" d="M92 19q18 10 12 28-8 16-28 10-24-8-34 6-6 12 8 18 16 4 22-8 2-10-8-11-10 1-9 10 3 14 22 14 18-2 27-14"/><path class="f" d="M8 60h9m5 0h9m5 0h9" /><circle cx="24" cy="26" r="11"/><circle class="p" cx="21" cy="23" r="1.400"/><circle class="p" cx="27" cy="23" r="1.400"/><circle class="p" cx="21" cy="29" r="1.400"/><circle class="p" cx="27" cy="29" r="1.400"/>',
 epee:'<path class="l" d="M4 51l26-7 60-1v15l-60-1z"/><path d="M4 51l26-7 60-1M4 51l26 6 60 1M90 34q7 16 0 33M94 46h12v9H94z"/><circle class="a" cx="112" cy="50.500" r="5"/><path class="f" d="M26 51h60M98 46v9M102 46v9"/><path class="a s" d="M20 79l10 9 20-22"/><text x="58" y="88" class="t">à suivre</text>',
 hamecon:'<path d="M60 0v44q0 26-17 26-15-1-15-16l8 7M28 54l-5 9"/><circle cx="60" cy="42" r="3"/><path class="a" d="M54 14q6-9 12 0 1 12-6 15-7-3-6-15z"/><path class="f" d="M54 20h12M4 88q9-9 18 0t18 0 18 0 18 0 18 0 18 0M14 97q9-8 18 0t18 0 18 0 18 0 18 0"/><path class="f" d="M84 66q10-10 20-1l8-6v14l-8-6q-10 8-20-1z"/>',
 homard:'<path class="a" d="M50 40q10-8 20 0l3 20q-1 10-6 14l4 14-11-4-11 4 4-14q-5-4-6-14z"/><path d="M52 54h17M51 62h19M53 70h15"/><path class="a" d="M46 42Q30 38 28 26 14 24 16 12q6 6 11 4 0-8 8-10 8 8 2 18 4 8 13 12M74 42q16-4 18-16 14-2 12-14-6 6-11 4 0-8-8-10-8 8-2 18-4 8-13 12"/><path d="M46 54L30 50M46 60l-17 2M48 67l-15 8M74 54l16-4M74 60l17 2M72 67l15 8"/><circle class="p" cx="56" cy="45" r="1.600"/><circle class="p" cx="65" cy="45" r="1.600"/><path class="f" d="M56 40Q50 22 54 6M64 40q6-18 2-34"/><path d="M57 50q4 3 7 0"/>',
 etoiles:'<path class="l" d="M10 66L64 30l12 18-54 34z"/><path d="M10 66L64 30l12 18-54 34zM26 56l11 17M61 32l12 18M64 30l8-5 13 20-9 4M10 66l-5 4 9 14 8-2M44 66L30 98M48 64l12 34M46 66v28"/><g class="a"><path d="M100 14l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/></g><path class="f" d="M84 8v6m-3-3h6M110 46v6m-3-3h6M94 58v4m-2-2h4M52 8v6m-3-3h6M20 26v6m-3-3h6M36 14v4m-2-2h4"/><path class="f" d="M92 30l-6 4M112 36l3 4"/>',
 gateau:'<path class="l" d="M12 94V78h92v16zM22 78V62h72v16zM33 62V47h50v15zM43 47V34h30v13z"/><path d="M12 94V78h92v16zM22 78V62h72v16zM33 62V47h50v15zM43 47V34h30v13zM4 96h108"/><path class="a s" d="M12 80q6 8 11 0t12 0 12 0 12 0 12 0 12 0 12 0 9 0M22 64q6 7 10 0t11 0 11 0 11 0 11 0 11 0 7 0M33 49q5 6 9 0t9 0 9 0 9 0 14 0"/><path d="M50 34q-2-12 4-14l-1-9 5 4h5l5-4-1 9q6 3 4 14zM71 32q7 0 5-9"/><path class="f" d="M55 21h1M62 21h1M57 24q2 2 4 0"/><path class="f" d="M24 40l-4-5M18 48l-6-2M94 40l5-5M100 48l6-1M28 28l-2-6M88 28l3-6"/>',
 coquillage:'<path class="l" d="M22 62q-2-32 30-40 34-4 42 24 4 20-14 32-20 12-40 4-16-6-18-20z"/><path d="M22 62q-2-32 30-40 34-4 42 24 4 20-14 32-20 12-40 4-16-6-18-20zM40 82q-18 0-26 12 20 4 34-9"/><path d="M52 22q-18 14-10 32 10 14 26 6 12-8 6-20-8-8-18-3-8 6-3 13 6 5 12 1 3-5-2-7M42 54q-10 4-20 8M68 60q8 10 12 18M74 40q10 2 20 6M58 28q8-4 12-3"/><path class="f" d="M99 76q6 2 11-1M97 83q8 4 16 0M93 90q8 5 17 2"/><text x="98" y="70" class="t">chhh</text>'}
const encre12=(k,cls='')=>encres12[k]?'<svg class="encre12 '+cls+'" viewBox="0 0 120 100" aria-hidden="true">'+encres12[k]+'</svg>':''
//@@ lettres.js
'use strict'
const plis12={},suite12=[],pli12=(id,o)=>{o.id=id;plis12[id]=o;const i=o.place?suite12.indexOf(o.place):-1;i<0?suite12.push(id):suite12.splice(i+1,0,id)}

pli12('boite',{memo:'Tu as donné ton avis sur sa boîte. Elle a surtout retenu le mot « penche ».',de:'pernelle',papier:'copeau',haut:'Ce matin, vite',t:`Salut {nom},

Voilà ta boîte aux lettres. Je l\u2019ai taillée à l\u2019aube. Le toit est droit. C\u2019est la rue qui penche.

Quand tu as du courrier, le drapeau se lève. S\u2019il ne se lève pas, tape dessus. S\u2019il se lève tout seul, tape aussi.

Passe me voir à la taverne. Dis-moi comment tu la trouves. Mais dis-le gentiment : j\u2019ai rangé la scie.`,sig:'Pernelle',ps:'J\u2019ai coupé la feuille à ma règle. Elle est un peu courte. Alors si la fin de la phr',dessin:'boite',
 pas:[{parle:'pernelle',but:'Dire à Pernelle ce que tu penses de sa boîte. Elle est à la taverne',dit:`
Ah ! Ma boîte. *Elle pose sa chope bien droite. La chope glisse.* Alors ?
> Elle est parfaite. | Parfaite ? *Elle se lève d\u2019un bond.* Il y a un piège. Je vais vérifier. \u2026 Non. Elle est juste bien. Ça fait drôle.
> Elle penche un peu. | À gauche ? \u2026 À gauche, c\u2019est voulu. C\u2019est pour la pluie. À droite, tu m\u2019aurais fait peur.
*Elle tire un paquet de dessous le banc.* Avec les chutes, j\u2019ai fait un porte-lettres. Cinq fentes. J\u2019en voulais six. C\u2019est la règle qui a décidé.`}],don:'porte_lettres'})

pli12('gustave',{memo:'Il t\u2019a prêté Gustave. Gustave trouve qu\u2019il t\u2019a prêté Anselme.',de:'anselme',papier:'parchemin',haut:'À {nom}, salut et gloire !',t:`On t\u2019a donné une boîte. Il te manque une poste. Je te prête Gustave.

Gustave a porté mille lettres. Il a passé la mer, deux orages et une soupe. Un jour, un faucon l\u2019a regardé de travers. On n\u2019a jamais revu le faucon.

Il ne demande pas de salaire. Une miette, c\u2019est tout. Mais de ta main : il est très à cheval là-dessus. Ce qui est rare, pour un pigeon.`,sig:'Anselme, qui a tout vu',ps:'S\u2019il te raconte l\u2019histoire de la soupe, elle est vraie.',dessin:'gustave',taches:[['miettes',62,88,.8,20]],
 pas:[{miette:1,but:'Offrir une miette à Gustave, sur ta boîte',manque:'Trouver de quoi faire une miette : la boulangerie est sur la place',dit:`
*Gustave regarde la miette. Il te regarde. Il regarde la miette.*
> Elle est pour toi. | *Il la prend du bout du bec. On jurerait qu\u2019il a dit merci. On jurerait qu\u2019il ne recommencera pas.*
> C\u2019est de la bonne. | *Il goûte. Il ferme un \u0153il. C\u2019est de la bonne.*
*Il ajuste sa sacoche et claque des talons. Sous la boîte, Anselme a laissé un paquet : « Un perchoir. Gustave dort où il veut. Mais il aime qu\u2019on l\u2019invite. »*`}],don:'perchoir'})

pli12('bonjour',{memo:'Tout a commencé par un bonjour à un chat.',de:'nine',papier:'parchemin',haut:'Pour toi seulement',t:`{nom} !

Je ne répète jamais rien. C\u2019est pour ça que je t\u2019écris.

Il paraît que tu as dit bonjour à un chat. Un bonjour très long. Avec la main.

Moi, je trouve ça très bien. Je ne l\u2019ai dit à personne. Enfin, à Perrine, mais elle avait deviné. Et à Florimond, parce qu\u2019il passait. Et au lavoir, mais tout bas.

Réponds-moi juste : c\u2019est vrai ?`,sig:'Nine',ps:'Dépêche-toi. Florimond cherche déjà une rime.',dessin:'chat',taches:[['eau',90,52,1,0]],
 rep:[['C\u2019est vrai.','« C\u2019est vrai. » Gustave emporte ta réponse. Il marche très vite, pour un pigeon.'],['C\u2019est faux.','« C\u2019est faux. » Gustave emporte ta réponse. Il a l\u2019air déçu.']]})

pli12('sieste',{memo:'Tu lui as gardé une brioche. Il l\u2019a gardée après toi.',de:'garde2',papier:'sac',haut:'De mon poste, debout',t:`Salut {nom},

Je t\u2019écris en gardant. Je garde même les yeux fermés, pour mieux entendre.

Hermine compte mes siestes. Elle en a noté quatre. Moi, je n\u2019en ai senti que trois.

Il me faudrait une brioche. Pas pour la manger : pour rester éveillé. Bon, un peu pour la manger. Mais après, je reste éveillé.`,sig:'Eudes, bien réveillé',ps:'On dit que tu parles aux chats. Demande-leur leur secret, pour les siestes.',marge:'Ça, ce n\u2019est pas moi.',mordue:true,taches:[['beurre',62,30,1.1,0],['miettes',84,14,.8,40]],
 pas:[{apporte:['brioche'],a:'garde2',but:'Apporter une brioche à Eudes, devant l\u2019hôtel de ville',manque:'Acheter une brioche pour Eudes : la boulangerie est sur la place',faim:'*Il renifle l\u2019air autour de toi. Il est très poli. Il ne dit rien. Son ventre, si.*',dit:`
*Il voit la brioche. Il se redresse. Tout le bâtiment a l\u2019air mieux gardé.* Elle est pour moi ?
> Elle est pour le garde. | Alors je la garde. *Il la garde trois secondes. Il mord.* Voilà. Bien gardée.
> C\u2019est contre le sommeil. | *Il mord. Ses yeux s\u2019ouvrent en entier. On ne les avait jamais vus en entier.*
Prends mon coussin de ronde. Il a fait toutes les nuits avec moi. Maintenant, je m\u2019assois à côté, pour ne pas dormir. *Il s\u2019assoit à côté. Il dort.*`}],don:'coussin_ronde'})

pli12('proces',{memo:'Cinq bonjours, dûment constatés.',de:'garde1',papier:'parchemin',regle:true,haut:'PROCÈS-VERBAL Nº 118',t:`Art. 1. Ce matin, {nom} a marché sur le pavé 412. Pied gauche.

Art. 2. Le pavé va bien.

Art. 3. Entre le pavé 412 et le pavé 506, aucun bonjour n\u2019a été relevé. Or il y avait du monde.

Art. 4. {nom} saluera cinq habitants. Tous différents. J\u2019ai vérifié : il y en a assez.`,sig:'Hermine, garde',ps:'On me signale des fiançailles avec un chat. Merci de déclarer le chat.',dessin:'pave',
 pas:[{salue:5,but:'Saluer cinq habitants, tous différents'},{parle:'garde1',but:'Rendre compte à Hermine, devant l\u2019hôtel de ville',dit:`
Cinq bonjours. *Elle trace cinq petits traits, à la règle.* J\u2019en avais compté cinq. C\u2019est agréable, quand le monde tombe juste.
> J\u2019aurais pu en faire six. | Six n\u2019était pas demandé. *Elle note : « A proposé un sixième. » Elle souligne. Deux fois.*
> Et le chat ? | Le chat n\u2019a rien voulu signer.
Voici ton certificat. Article unique. Accroche-le droit. Je passerai.`}],don:'certificat'})

pli12('orage',{memo:'Tu as porté une lettre à un cheval. Il l\u2019a mangée. Vous vous êtes compris.',de:'martin',papier:'cahier',avant:'Sur l\u2019enveloppe : « Pour Orage, troisième stalle ». Gustave s\u2019est trompé de cheval.',a:'Orage',haut:'Mardi soir, à l\u2019écurie',t:`Cher Orage,

Aujourd\u2019hui, il y a eu du vent. Tu as eu peur d\u2019un sac. Moi, d\u2019un monsieur. On a bien travaillé.

J\u2019ai dit bonjour à Dame Brune. Elle n\u2019a pas entendu. Mais je l\u2019ai dit.

Je voudrais parler à {nom}, un jour. Je n\u2019ose pas. Toi, tu pourrais ? Un petit signe de tête. Tu fais ça très bien.`,sig:'Ton Martin',ps:'Mange le trèfle, cette fois. Pas la lettre.',dessin:'trefle',
 pas:[{va:[-35.1,79.1,2.1],but:'Porter la lettre à son vrai destinataire : Orage, aux Lices',porte:'lettre',dit:`
*Orage renifle l\u2019enveloppe. Il la lit, sans doute. Puis il la mange.*
> Il avait dit : pas la lettre. | *Orage te regarde. Il te fait un petit signe de tête. Il fait ça très bien.*
> C\u2019est bien ce que je pensais. | *Il mâche. C\u2019était pour lui. Il en fait ce qu\u2019il veut.*`},{parle:'martin',but:'Trouver Martin, le palefrenier',dit:`
*Son balai s\u2019arrête.* Tu\u2026 tu l\u2019as lue ?
> Un petit peu. | *Il devient très rouge.* Alors tu sais. \u2026 Alors c\u2019est dit. \u2026 C\u2019était plus facile que prévu.
> Orage l\u2019a mangée. | *Il sourit à ses bottes.* Il garde tout. C\u2019est sa façon. \u2026 Bonjour, au fait. Voilà. Je l\u2019ai dit.
Il t\u2019a\u2026 il t\u2019a répondu. *Il te tend une feuille. Il y a un sabot dessus.* C\u2019est long, pour lui.`}],don:'reponse_orage'})

pli12('mille',{memo:'Un poisson pour le plus grand acteur du monde.',de:'lison',papier:'cahier',haut:'CHAPITRE MILLE',t:`Le chevalié {nom} arriva à minuit et demi. Il fesait noir. Le dragon tenait Moustique dans sa grande gueule !!! (Moustique, c\u2019est mon chat. Il joue son propre rôle.)

Et là\u2026

Et là c\u2019est tout. Moustique veut plus jouer. Il dit qu\u2019un acteur, sa mange. Il lui faut un poisson. Un vrai. Après, il fera semblant d\u2019avoir peur. Il a promi.`,sig:'Lison, hauteur',ps:'Moustique é pas au courant pour le mariage. Il veut bien si y a du poisson.',dessin:'dragon',taches:[['confiture',95,88,.72,30]],
 pas:[{peche:1,but:'Pêcher un poisson pour Moustique, au bout du ponton'},{parle:'lison',porte:'poisson',but:'Porter le poisson à Lison. Elle court autour de la fontaine',dit:`
UN POISSON ! *Moustique sort de nulle part. Il y retourne, avec le poisson.*
> Et le dragon ? | Il attend. \u2026 Ça y est ! Moustique a fait semblant d\u2019avoir peur ! Il a même fermé les yeux ! \u2026 Il dort. C\u2019est encore mieux.
> Il joue bien ? | C\u2019est le plus grand acteur du monde. Il fait le chat. On y croit TOUT LE TEMPS.
Tiens, c\u2019est la couverture du livre. Toi, t\u2019es à gauche. À droite aussi, parce que j\u2019ai raté la première fois.`}],don:'chapitre_mille'})

pli12('rouge',{memo:'Tu as porté un ruban rouge, qui était vert, et tu n\u2019as rien dit de trop.',de:'aldric',papier:'parchemin',haut:'De mon étal, en confidence',t:`Cher {nom},

Odile et moi, cela fera vingt et un ans jeudi. J\u2019ai choisi pour elle un ruban rouge. Un rouge profond. Un rouge de laitue au printemps.

Je voudrais qu\u2019elle l\u2019ait sans façon. Si je le lui donne moi-même, j\u2019aurai l\u2019air de lui demander s\u2019il est bien rouge. Or il est rouge.

Passe le prendre à mon étal, veux-tu ? Et porte-le-lui comme une chose toute simple.`,sig:'Ton Aldric',ps:'Pour ton mariage, j\u2019ai un très beau voile blanc. Je l\u2019ai fait vérifier.',dessin:'ruban',
 pas:[{parle:'aldric',but:'Prendre le ruban à l\u2019étal d\u2019Aldric',dit:`
Le voici. *Il le tient comme un oiseau. Il est vert.* Rouge, n\u2019est-ce pas ?
> Très rouge. | *Il respire.* Je le savais. Il m\u2019a paru rouge dès le premier jour.
> Il est magnifique. | Ce n\u2019était pas ma question. \u2026 *Il sourit.* C\u2019est très délicat de ta part.
Va vite. Et ne lui dis pas que je tremblais.`},{parle:'odile',porte:'ruban',but:'Porter le ruban à Odile, Au Fil d\u2019Or',dit:`
*Elle ferme les yeux. Elle le touche du bout des doigts.* Rouge.
> Il est vert. | Chut. *Elle le noue à son poignet.* Il est rouge depuis vingt et un ans. On ne change pas une couleur qui marche.
> Parfaitement rouge. | *Elle te regarde longtemps.* Toi, tu sais tenir un secret. Une aiguille, on verra.
Dis-lui que je l\u2019ai reconnu les yeux fermés. Et prends le reste du rouleau : j\u2019en ai fait un n\u0153ud, pour chez toi.`}],don:'noeud_rouge'})

pli12('oeufs',{memo:'Trois \u0153ufs retrouvés. Et un pouce.',de:'basile',papier:'parchemin',haut:'(Lis tout bas, elle écoute.)',t:`{nom}, la Générale a pondu. Trois fois. Nulle part où il fallait.

Elle cache ses \u0153ufs pour voir si je tiens à elle. Un vers l\u2019arène, un aux Lices, un au port. Moi, je cherche. Elle me suit, et elle compte les points.

Si tu les trouves, porte-les à deux mains. Et si elle te croise, marche droit. Elle juge les démarches.`,sig:'Basile',poule:true,ps:'Elle est vexée. Elle pensait être invitée au mariage.',dessin:'poule',
 pas:[{trouve:'oeuf',n:3,but:'Retrouver les \u0153ufs de la Générale : vers l\u2019arène, aux Lices, au port'},{parle:'basile',porte:'oeufs',but:'Rapporter les \u0153ufs à Basile, à la Ménagerie',dit:`
*Il compte à voix basse.* Un. Deux. Trois. \u2026 Quatre ? *Il regarde mieux.* Ah non. Ça, c\u2019est mon pouce.
> Elle doit être contente. | *La Générale passe. Elle ne regarde personne.* Elle est folle de joie.
> Et si elle recommence ? | Elle recommencera. C\u2019est comme ça qu\u2019elle dit bonjour.
J\u2019en ai peint un, dur, pour toi. C\u2019est elle, de profil. Elle a posé. Enfin, elle est passée.`}],don:'oeuf_generale'})

pli12('merci',{memo:'Un fil coupé à ta manche. C\u2019était l\u2019autre manche.',de:'odile',apres:'rouge',papier:'parchemin',haut:'Entre deux ourlets',t:`{nom},

Aldric m\u2019a demandé si le ruban m\u2019avait plu. J\u2019ai répondu : « Il est d\u2019un rouge rare. » Il a sifflé jusqu\u2019au soir.

Tu aurais pu lui dire. Tu ne l\u2019as pas fait. En couture, on appelle ça un point invisible. Ce sont les plus solides.

Il y a un fil qui dépasse à ta manche. Passe, je te le coupe. On fera semblant que c\u2019est pour le fil.`,sig:'Odile',ps:'Non. L\u2019autre manche.',dessin:'aiguille'})

pli12('facture',{memo:'Une victoire, propre, versée sur une vieille facture.',de:'brune',papier:'parchemin',regle:true,haut:'FACTURE',t:`Doit : {nom}.

- Un compliment : « Pas si mal, ta garde »|1
- Un hochement de tête|1
- Un demi-sourire (erreur de ma part)|offert

À rendre : une victoire. N\u2019importe laquelle, mais propre.

Délai : aucun. Je ne cours pas après les gens. Je les attends.`,sig:'Dame Brune',ps:'V\u0153ux de mariage : compris dans le prix.',dessin:'epee',
 pas:[{gagne:1,but:'Gagner un duel, proprement, pour Dame Brune'},{parle:'brune',but:'Faire solder ta facture par Dame Brune, aux Lices',dit:`
J\u2019ai regardé. *Elle ouvre son carnet. Elle raye une ligne, lentement.* Soldé.
> C\u2019était propre ? | C\u2019était\u2026 *Elle cherche un mot moins gentil. Elle n\u2019en trouve pas.* Oui.
> On est quittes. | Non. *Elle écrit une nouvelle ligne.* Ça, c\u2019était un très beau duel. Tu me dois encore quelque chose.
Prends ce heaume. Il est trop petit pour une tête. Il tiendra tes factures. *Elle a l\u2019air de penser qu\u2019il y en aura d\u2019autres.*`}],don:'presse_papier'})

pli12('poisson',{memo:'Un quart d\u2019heure de silence, au bout du ponton. Vous avez beaucoup parlé.',de:'goulven',papier:'marin',seul:true,t:'Poisson. Toi. Ponton.',sig:'G.',ps:'Un chat. Bon.',dessin:'hamecon',taches:[['eau',70,72,1.4,0]],
 pas:[{peche:1,but:'Pêcher au bout du ponton, à côté de Goulven'},{parle:'goulven',but:'Dire bonjour à Goulven. Ou ne rien dire',dit:`
Hmpf. *Il pousse son seau de la largeur d\u2019une main. C\u2019est pour que tu t\u2019assoies.*
> *S\u2019asseoir.* | *La mer passe. Un quart d\u2019heure aussi. Il hoche la tête. Vous avez beaucoup parlé.*
> Il fait beau. | \u2026 *Il réfléchit.* Hmpf. *C\u2019était un oui.*
*Il décroche une ficelle de vieux flotteurs et te la pose dans les bras.* Fenêtre. *Il veut dire : ça fera joli à ta fenêtre.*`}],don:'flotteurs'})

pli12('traduction',{memo:'Elle t\u2019a appris à lire entre « toi » et « ponton ».',de:'rozenn',avec:'poisson',papier:'marin',haut:'{nom} !',t:`GOULVEN T\u2019A ÉCRIT ! TROIS MOTS ! JE NE L\u2019AI PAS VU SI BAVARD DEPUIS LA GRANDE MARÉE !

JE TE TRADUIS : « Il fait doux, ça mord, viens t\u2019asseoir près de moi. Ta compagnie me ferait grand plaisir. »

C\u2019EST ÉCRIT LÀ, ENTRE « TOI » ET « PONTON » ! IL FAUT SAVOIR LIRE !`,sig:'ROZENN',ps:'(Vas-y, s\u2019il te plaît. Il a repassé sa chemise.)',dessin:'homard',taches:[['eau',14,20,.9,0]]})

pli12('etoile',{memo:'Une étoile de plus, là-haut. Elle porte ton nom, à côté de la soupe.',de:'ysee',papier:'parchemin',nuit:true,haut:'Le 32, très tard ou très tôt',t:`{nom},

J\u2019en ai trouvé une que personne n\u2019avait comptée. Elle est petite. Elle clignote, comme quelqu\u2019un qu\u2019on dérange.

Va la voir au bout du quai. S\u2019il fait jour, vas-y quand même : elle y est aussi. C\u2019est juste qu\u2019on ne la voit pas.

J\u2019ai oublié de dîner, je crois. Ou alors j\u2019ai dîné deux fois.`,sig:'Ysée',ps:'J\u2019ai regardé pour le mariage : les astres sont d\u2019accord. Le chat, je n\u2019ai pas osé lui demander.',dessin:'etoiles',taches:[['tasse',84,58,1.25,0]],
 pas:[{va:[48.6,76,2.4],but:'Regarder l\u2019étoile d\u2019Ysée, au bout du quai',dit:()=>(moment7()==='nuit'||moment7()==='soir'?'*Là-haut, toute seule, elle clignote. Elle a l\u2019air gênée qu\u2019on la regarde.*':'*Du bleu. Rien que du bleu. Mais tu sais qu\u2019elle est derrière. Elle aussi, sans doute.*')+`
> *Lui faire un signe.* | *Elle a clignoté deux fois. Ça ne prouve rien. Ça fait plaisir quand même.*
> *Ne pas bouger.* | *Vous restez là, toi et elle, sans vous déranger.*`},{parle:'ysee',but:'Dire à Ysée que tu l\u2019as vue',dit:`
Alors ? *Elle recule pour mieux t\u2019entendre. Elle heurte un réverbère. Elle lui demande pardon.*
> Elle est toute petite. | De loin, oui. De près, c\u2019est nous qui devons lui paraître minuscules.
> Elle s\u2019appelle comment ? | C\u2019est bien le problème. Il fallait écrire quelque chose dans la colonne.
Alors j\u2019ai écrit ton nom. C\u2019était la seule chose que j\u2019avais en tête. *Elle te tend la carte.* Le point doré. À côté, c\u2019est de la soupe.`}],don:'carte_ciel'})

pli12('piece',{memo:'Quarante brioches pour un bonjour.',de:'perrine',papier:'sac',haut:'{nom} !!!',t:`LA PIÈCE MONTÉE EST PRÊTE ! Quatre étages ! Quarante brioches ! Et tout en haut, un petit chat en sucre !

Aubry a pleuré dans la pâte. Elle est encore meilleure.

Viens vite ! Et amène le chat ! Est-ce qu\u2019il danse ? J\u2019ai prévenu toute la rue, mais c\u2019est une SURPRISE !`,sig:'Perrine',ps:'C\u2019était un secret jusqu\u2019à midi ! Il est midi une !',dessin:'gateau',taches:[['farine',24,66,1.5,0],['farine',82,24,1.1,60],['beurre',70,82,.8,0]],
 pas:[{parle:'perrine',but:'Dire la vérité à Perrine, devant sa boulangerie',dit:`
ALORS ! C\u2019est pour quand ? *Elle a de la farine jusque dans les cils.*
> Il n\u2019y a pas de mariage. | Pas de\u2026 *Elle regarde les quatre étages. Les quatre étages la regardent.* Pas du tout ?
> J\u2019ai juste dit bonjour à un chat. | Bonjour ? \u2026 Juste bonjour ? *Elle s\u2019assoit sur un sac.* J\u2019ai fait quarante brioches pour un bonjour.
Mais c\u2019est Florimond qui me l\u2019a dit ! Il l\u2019a même chanté !`},{parle:'florimond',but:'Demander à Florimond d\u2019où vient l\u2019histoire',dit:`
\u266a Le chat dit oui au chevalier en h\u2026 \u266a Ah. C\u2019est toi.
> D\u2019où tiens-tu ça ? | De Milo. Il m\u2019a dit « amoureux ». J\u2019ai mis « mariage ». « Amoureux », avec « heaume », ça ne va pas du tout.
> Il n\u2019y a pas de mariage. | Pas de\u2026 Mais j\u2019ai neuf couplets ! *Il compte sur ses cordes.* Huit et demi.
Vois avec Milo. Moi, je ne fais que la musique.`},{parle:'milo',but:'Interroger Milo. Il court autour de la fontaine',dit:`
*Il freine. Sa casserole continue un peu.* C\u2019est pas moi !
> Je n\u2019ai encore rien dit. | Ah. \u2026 Bon, c\u2019est un peu moi. J\u2019ai dit « amoureux ». Parce que Nine a dit « un bonjour très très long ».
> Qui t\u2019a parlé du chat ? | Nine ! Elle le dit à personne. Elle me l\u2019a dit deux fois.
Alors y a plus de mariage ? Et les brioches ? *Il réfléchit très vite.* Je peux aider. Pour les brioches.`},{parle:'perrine',but:'Tout raconter à Perrine',dit:`
Nine ! *Elle éclate de rire. La pièce montée tremble.* Quarante brioches pour un bonjour ! C\u2019est le plus beau bonjour de l\u2019année !
> Qu\u2019est-ce qu\u2019on en fait ? | On les mange ! On dira que c\u2019est la fête du bonjour. J\u2019ai déjà prévenu la rue !
> Pardon pour les brioches. | Pardon ? Mais Aubry n\u2019avait pas pleuré comme ça depuis notre premier four ! Il est RAVI !
Et ça, c\u2019est pour toi. *Elle cueille le petit chat en sucre.* Ne le mange pas. Enfin, pas devant lui.`}],don:'chat_sucre'})

pli12('aveu',{memo:'C\u2019était elle. Tu t\u2019en doutais. Elle aussi.',de:'nine',apres:'piece',papier:'parchemin',haut:'Cette fois, vraiment pour toi seulement',t:C=>`{nom},

C\u2019est moi. Je ne répète jamais rien, sauf cette fois.

${C.reponse('bonjour')===1?'Tu m\u2019avais dit que c\u2019était faux. J\u2019ai répété que tu disais que c\u2019était faux. Ça n\u2019a rien arrangé.':'J\u2019avais dit : « un bonjour très long ». Il m\u2019est revenu : « un mariage, quatre étages, et le chat est riche ».'}

J\u2019ai appris une chose : les gens n\u2019ajoutent que ce qu\u2019ils aimeraient. Tout le monde avait envie d\u2019un mariage.

Viens me voir. Je serai dans la rue, je n\u2019écoute personne. J\u2019ai un objet pour toi. Il ne répète rien. Je l\u2019ai essayé : c\u2019est insupportable.`,sig:'Nine',ps:'Les brioches étaient très bonnes.',dessin:'coquillage',
 pas:[{parle:'nine',but:'Retrouver Nine, rue des Bannières',dit:`
*Elle regarde à gauche. Elle regarde à droite. Il n\u2019y a personne. Elle a l\u2019air déçue.* Tu m\u2019en veux ?
> Un peu. | C\u2019est juste. *Elle baisse la tête. Elle la relève.* C\u2019était quand même une très belle pièce montée.
> C\u2019était drôle. | *Elle te serre la main. Elle la garde un peu.* Bon. Maintenant, je ne dirai de toi que du vrai. Ça va me changer.
C\u2019est un coquillage. Tu lui dis quelque chose, il répond toujours « chhh ». J\u2019ai tenu deux jours. *Elle te le donne.* Avec toi, il sera bien.`}],don:'coquillage'})

;[[1,'miettes'],[7,'farine'],[13,'beurre'],[20,'farine']].forEach(([porte,tache],i)=>pli12('hiver'+(i+1),{de:'perrine',papier:'sac',calendrier:i,titre:'le calendrier de l\u2019hiver',haut:'Derrière la porte '+porte,si:()=>false,t:()=>typeof calendrier12==='object'?calendrier12.mots[i].replace(/\s*Perrine\s*$/,''):'',sig:'Perrine',dessin:'houx',taches:[[tache,80,[62,18,70,24][i],1,i*40]]}))
//@@ lettres-jardin.js
'use strict'

pli12('graines',{memo:'Quatre carrés de terre. Et une carotte heureuse.',de:'colas',papier:'sac',place:'gustave',avant:'L\u2019enveloppe fait un petit bruit de maracas.',haut:'Du fond du champ',t:`Salut {nom},

Derrière l\u2019arène, sur le pré, il y a quatre carrés de terre. Ils sont à moi. Enfin, ils sont à qui les arrose.

Voilà deux sachets : carottes et choux. Tu sèmes, tu arroses, tu vas te battre un peu. Quand tu reviens, ça a poussé. C\u2019est le seul travail que je connaisse qui se fait tout seul.

Et rien ne se perd. Un légume, ça attend. Il n\u2019a que ça à faire.`,sig:'Colas',ps:'Tu peux leur parler. Mais pas de soupe : ils sont susceptibles.',dessin:'carotte',taches:[['miettes',86,90,.7,10]],
 pas:[{seme:['carotte','chou'],but:'Semer les graines de Colas : quatre carrés, sur le pré, à gauche en sortant de l\u2019arène'},{arrose:1,but:'Arroser ce que tu as semé. L\u2019arrosoir t\u2019attend sur place'},{cueille:['carotte','chou'],n:3,but:'Laisser pousser, te battre un peu, puis cueillir'},{parle:'colas',but:'Montrer ta récolte à Colas, à son étal',dit:`
*Il prend une carotte. Il la renifle. Il la met à son oreille.* Elle est heureuse. Ça s\u2019entend.
> Qu\u2019est-ce qu\u2019elle dit ? | Rien. C\u2019est à ça qu\u2019on le reconnaît. Une carotte malheureuse, ça n\u2019arrête pas.
> Elle est un peu tordue. | Évidemment ! Une carotte toute droite, c\u2019est une carotte qui n\u2019a rien vécu.
Garde tout. C\u2019est toi qui as su attendre. *Il te tend un panier.* Il était à mon père. Il n\u2019a jamais été vide. Enfin, si. Mais on disait qu\u2019il était grand.`}],don:'panier_recolte'})

pli12('arrosoir',{memo:'Une courge et un seau, exactement du même poids.',de:'bertrande',papier:'parchemin',place:'proces',apres:'graines',haut:'En posant mes seaux',t:`{nom}.

Tu arroses, sur le pré. Je t\u2019observe en passant.

L\u2019eau, ça se porte à deux mains et ça se verse sans parler. Toi, tu fais la conversation aux choux.

Je t\u2019envoie un sachet de courges. Ça boit beaucoup. Et ça dit merci en grossissant. C\u2019est ma façon préférée de dire merci.`,sig:'Bertrande',ps:'Ne renverse pas. C\u2019est moi qui monte la suivante.',dessin:'arrosoir',taches:[['eau',84,20,1.1,0]],
 pas:[{arrose:1,n:2,but:'Arroser deux carrés sans rien renverser, ou presque'},{cueille:'courge',n:3,but:'Semer les courges de Bertrande, puis les cueillir'},{parle:'bertrande',but:'Apporter une courge à Bertrande',dit:`
*Elle soupèse la courge. Elle soupèse son seau.* Pareil. Mais la courge, elle, ne déborde pas.
> C\u2019est grâce à ton eau. | L\u2019eau ne fait rien. Elle passe. *Elle regarde ses mains.* C\u2019est déjà beaucoup, de passer au bon endroit.
> Tu veux la goûter ? | Je préfère la regarder. *Elle la regarde trois secondes. Pour elle, c\u2019est très long.*
Prends mon vieil arrosoir. Il fuit un peu. Comme ça, il sert même quand on ne s\u2019en sert pas.`}],don:'arrosoir_cuivre'})

pli12('fraises',{memo:'Tu as vu un traité de paix. Il était délicieux.',de:'milo',papier:'cahier',place:'mille',apres:'graines',haut:'C\u2019est la guère !!!',t:`Chevalié {nom}, Lison a prit le rocher de la fontaine. Moi j\u2019ai le banc. Moustique é neutre.

On veut bien faire la paix, mais y faut un trété. Et un trété, sa se signe avec du rouge. Du vrai. Du qui se mange.

Voilà des graines de fraises. Je les é trouvé dans ma poche. Y avait aussi un escargot. Y va bien.`,sig:'Milo, générale en chef',ps:'Lison dit que cé elle, la chef. On a mis sa dans le trété aussi.',dessin:'traite',taches:[['confiture',93,57,.5,80]],
 pas:[{seme:'fraise',but:'Semer les fraises de la paix, sur le pré'},{cueille:'fraise',n:6,but:'Cueillir les fraises quand elles sont rouges'},{parle:'milo',but:'Porter les fraises à Milo, qui court autour de la fontaine',dit:`
*Il compte les fraises. Il en mange une. Il recompte.* Y en a sept. C\u2019est parfait.
> Il y en avait huit. | C\u2019était un espion. *Il a du rouge jusqu\u2019aux oreilles.*
> Et Lison ? | Elle a la moitié ! C\u2019est écrit ! Article deux : « Moitié-moitié, sauf la grosse. »
On a signé avec les doigts. Tiens, c\u2019est ta copie. T\u2019es le témoin. Si y a encore la guerre, faut la montrer très fort.`}],don:'traite_paix'})

pli12('herbier',{memo:'Un bouquet de lavande, porté de dos, sans courir.',de:'mahaut',papier:'parchemin',place:'merci',apres:'graines',haut:'Avec un mouchoir',t:`{nom},

Je commence un herbier. Page un : la lavanTCHOUM. Pardon. La lavande.

Je la connais très bien. De loin. Dès que j\u2019approche, je pleure, et les clients croient que quelqu\u2019un est mort.

Voudrais-tu en faire pousser pour moi ? Tu me l\u2019apporterais de dos, sans courir. Voici le sachet. Je l\u2019ai fermé avec trois n\u0153uds et une pince à lin

TCHOUM.`,sig:'Mahaut',ps:'La tache, ce n\u2019est pas une larme. Enfin, si. Mais une larme de rhume.',dessin:'lavande',taches:[['eau',78,70,.9,20]],
 pas:[{seme:'lavande',but:'Semer la lavande de Mahaut'},{cueille:'lavande',n:4,but:'Cueillir la lavande. Les abeilles prêtent volontiers'},{parle:'mahaut',but:'Porter la lavande à Mahaut. De dos, sans courir',dit:`
*Elle tend la main sans regarder. Elle retient son souffle. Elle devient mauve, comme la lavande.*
> À tes souhaits. | Pas encorATCHOUM ! *Elle rit et elle pleure en même temps.* C\u2019est la plus belle que j\u2019aie jamais vue. Enfin\u2026 devinée.
> Je la pose là. | Doucement. *Elle l\u2019admire par-dessus son mouchoir.* Les plus belles choses du monde, je les ai toutes vues floues.
Elle ira page un. Page deux, j\u2019ai laissé un blanc : c\u2019est l\u2019éternuement. *Elle te tend un cadre.* Celui-ci, c\u2019est le double. Avec une vitre. J\u2019ai pensé à moi.`}],don:'herbier'})

pli12('soleils',{memo:'Trois soleils tordus. Le plus tordu, c\u2019est lui.',de:'aubry',papier:'sac',place:'aveu',apres:['piece','graines'],haut:'Trois heures du matin. Ou du soir.',t:`{nom},

Bientôt, c\u2019est la fête de Perrine. Tu connais son soleil, sur les brioches ? Il est tordu. C\u2019est moi qui ai taillé le tampon, la nuit de nos fiançailles. J\u2019étais amoureux et je dormais debout.

Je voudrais lui en offrir un vrai. Un qui pousse. Tu aurais la place ? Je te mets les grai

nes. Pardon. J\u2019ai fermé les yeux entre les deux.`,sig:'Aubry',ps:'Pas un mot avant midi. Après midi, elle aura deviné.',dessin:'soleils',taches:[['farine',72,56,1.6,0],['beurre',18,84,.8,0]],
 pas:[{seme:'tournesol',but:'Semer les tournesols d\u2019Aubry'},{cueille:'tournesol',n:3,but:'Attendre qu\u2019ils soient plus grands que toi, puis les cueillir'},{parle:'perrine',porte:'tournesols',but:'Offrir les tournesols à Perrine, de la part d\u2019Aubry',dit:`
POUR MOI ? *Elle disparaît derrière. On ne voit plus que la farine.*
> De la part d\u2019Aubry. | AUBRY ! \u2026 Il dort ? Il dort. *Elle baisse la voix. C\u2019est encore très fort.* Regarde-le. Il a de la pâte dans l\u2019oreille. Je l\u2019épouserais tout de suite. ENFIN, ENCORE !
> Il y en a un de tordu. | C\u2019est le plus beau ! *Elle le redresse. Il se penche. Elle le redresse. Il se penche.* Voilà. Celui-là, c\u2019est lui.
On en garde un pour la boutique ! Les deux autres sont pour toi. Ils se tiennent l\u2019un à l\u2019autre. Ne les sépare JAMAIS !`}],don:'soleils'})

pli12('geante',{memo:'Marguerite a une cousine. On ne l\u2019a pas pesée.',de:'colas',papier:'sac',place:'soleils',apres:'arrosoir',haut:'À lire assis',t:`{nom},

Marguerite s\u2019ennuie. Tu sais, ma courge. Elle ne passe plus la porte, alors les visites, forcément, ça se fait rare.

Je voudrais lui donner une cousine. Une grande. Une énorme. Je t\u2019ai mis la graine. Il n\u2019y en a qu\u2019une. Elle a déjà l\u2019air d\u2019avoir faim.

Ça prendra des jours, ou beaucoup de duels. N\u2019aie pas peur si elle grossit la nuit. N\u2019aie pas peur non plus si elle grossit le jour.`,sig:'Colas',ps:'Devant Marguerite, ne dis pas « citrouille ». On dit « la cousine ».',dessin:'citrouille',taches:[['miettes',14,92,.6,0]],
 pas:[{seme:'citrouille',but:'Semer la graine de la cousine. Elle prendra un carré à elle toute seule'},{cueille:'citrouille',but:'Laisser la cousine grossir autant qu\u2019elle veut, puis la soulever'},{parle:'colas',but:'Annoncer la nouvelle à Colas',dit:`
*Il enlève son chapeau.* Elle est\u2026 *Il fait le tour avec les bras. Ses bras ne suffisent pas.* Elle est d\u2019une rondeur.
> On la pèse ? | Jamais. On ne pèse pas la famille. *Il lui tapote le flanc, dans le vide.* Et ma balance a peur.
> Marguerite va l\u2019aimer ? | Je les ai présentées par la fenêtre. Elles n\u2019ont rien dit. Pendant une heure. Elles s\u2019adorent.
Garde-la près de chez toi. Un jour de pluie, va lui parler. Elles écoutent mieux que les maigres.`}],don:'cousine'})

pli12('sansnom',{memo:'Le père de Colas disait bonjour à tout. Il en restait une graine.',de:'colas',papier:'sac',si:C=>C.etat.g.colas?.c===1,haut:'À propos de la graine',t:`{nom},

La graine que je t\u2019ai donnée, celle qui n\u2019a pas d\u2019étiquette. Plante-la.

J\u2019ai cherché dans les papiers. J\u2019ai retrouvé son sachet, vide, avec l\u2019écriture de mon père. Il avait marqué : « Attendre de voir. »

Donc je ne sais toujours pas ce que c\u2019est. Mais maintenant, je sais de qui elle vient.`,sig:'Colas',ps:'Si ça mord, dis-lui que tu viens de ma part.',dessin:'fleur',
 pas:[{seme:'mystere',but:'Semer la graine sans étiquette'},{bonjour:1,but:'Attendre de voir. Et quand on voit, dire bonjour'},{parle:'colas',but:'Dire à Colas ce que c\u2019était',dit:`
Alors ? C\u2019est quoi ?
> Une fleur qui dit bonjour. | *Il ne rit pas. Il s\u2019assoit sur une cagette.* \u2026 Mon père disait bonjour à tout. Aux poireaux. À la pluie. À la charrette.
> Viens la voir. | J\u2019y suis allé ce matin. *Il tourne son chapeau entre ses doigts.* Elle m\u2019a salué. Personne ne m\u2019avait salué comme ça depuis mon père.
Mets-la près de ta porte. Une maison où quelqu\u2019un dit bonjour, ce n\u2019est jamais une maison vide.`}],don:'fleur_bonjour'})
//@@ liens.js
'use strict'
const liens12={},lien12=(id,o)=>{liens12[id]=o}

lien12('odile',{aime:'coing',indice:'Elle garde un petit carré doré dans sa boîte à boutons. Ce n\u2019est pas un bouton.',
 oh:'*Elle le tient entre deux doigts, comme un bouton rare.* De la pâte de coing. Tu as fouillé dans ma boîte, toi.',merci:'C\u2019est gentil. Je le pose loin du velours. Très loin.',
 invite:'Viens dîner, un soir où tu n\u2019as rien de mieux. Aldric met la table. Il est très fier des serviettes : elles sont « toutes rouges ». Dis comme moi.',table:`
*La table est mise. Une serviette rouge, une verte, une verte, une rouge.* Aldric les a assorties. N\u2019est-ce pas ?
> Parfaitement assorties. | *Aldric gagne deux centimètres. Odile te sert en premier. C\u2019est une décoration.*
> Elles sont\u2026 joyeuses. | Joyeuses ! *Elle rit derrière sa main.* C\u2019est le mot que je cherchais depuis vingt et un ans.
*On mange sans se presser. Sous la table, elle te recoud un bouton. Tu ne t\u2019en aperçois qu\u2019au dessert.*`,coeur:`
Assieds-toi là. *Elle enfile une aiguille. Elle la repose.* Je voulais te dire quelque chose, et je couds depuis une heure pour l\u2019éviter.
> Je t\u2019écoute. | Voilà. Quand tu te bats, maintenant, je garde les yeux ouverts. Ce n\u2019est pas du courage. C\u2019est au cas où tu regarderais de mon côté.
> Tu peux coudre en parlant. | *Elle reprend l\u2019aiguille, soulagée.* C\u2019est plus facile, les mains prises. Quand tu te bats, maintenant, je garde les yeux ouverts. Au cas où tu regarderais.
Je n\u2019ai pas eu d\u2019enfant à qui coudre des ourlets. J\u2019ai eu une ville. *Elle coupe le fil avec les dents.* Et puis toi, avec ta manche qui s\u2019effiloche toujours du même côté.
> Je ferai attention à ma manche. | Surtout pas.
> Merci, Odile. | *Elle hoche la tête, très vite, plusieurs fois.*`})

lien12('aldric',{aime:'sureau',indice:'Il dit que sa boisson préférée est rouge. Elle est violette.',
 oh:'Du sirop de sureau ! *Il le lève vers la lumière.* Quel beau rouge. \u2026 Ne dis rien. Je sais qu\u2019on en parle.',merci:'Oh, merci. C\u2019est très\u2026 *il cherche la couleur* \u2026bon.',
 invite:'Odile fait sa tarte. Moi, je choisis la nappe. Viens, et donne-moi ton avis avant elle : un hochement de tête pour « bleu », deux pour « danger ».',table:`
*Il t\u2019attend à la porte, une nappe sur chaque bras.* Vite. Laquelle est la bleue ?
> Celle de gauche. | *Il la met. Odile entre, s\u2019arrête, sourit.* Il te souffle, en passant : « Je te dois une nappe. »
> Les deux sont belles. | Tu es d\u2019une prudence remarquable. *Il met les deux. C\u2019est très réussi.*
*Il raconte comment il a rencontré Odile. Elle corrige les couleurs. Il les garde comme elles étaient.*`,coeur:`
*Il plie une étoffe. Il la déplie. Il la replie.* Je vais te dire une chose que je n\u2019ai dite à personne. Je sais.
> Tu sais quoi ? | Pour le rouge. Pour le vert. Depuis toujours. *Il baisse la voix.* C\u2019est elle qui ne sait pas que je sais.
> Je m\u2019en doutais. | Évidemment. Toi, tu regardes les gens. *Il baisse la voix.* Elle, elle croit que je ne sais pas. Depuis vingt et un ans.
Chaque matin, elle range mes bobines dans le bon ordre, en cachette. Si je lui disais que je sais, elle n\u2019aurait plus à le faire. \u2026 Et moi, je n\u2019aurais plus la preuve.
> La preuve de quoi ? | *Il te regarde comme si tu demandais de quelle couleur est le ciel.* Eh bien. Qu\u2019elle m\u2019aime.
> Je ne dirai rien. | Je sais. C\u2019est pour ça que c\u2019est à toi que je le dis.`})

lien12('garin',{aime:'tomme',indice:'À midi, il mange toujours la même chose, sans lever les yeux. Ça vient d\u2019une cave.',
 oh:'*Il s\u2019arrête. Il pose le marteau. Il ne pose jamais le marteau.* Bien.',merci:'Hm. *Il le range. Il a dit merci avec le sourcil.*',
 invite:'Soupe. Ce soir. Ou demain. Viens.',table:`
*On dîne sur l\u2019enclume. Jehanne parle, Milo parle, Garin coupe le pain.*
> C\u2019est bon. | Hm. *Milo traduit : « Il est très content. »*
> *Couper le pain à ton tour.* | *Il regarde comment tu tiens le couteau. Il déplace ton pouce de trois millimètres. C\u2019est tout. C\u2019est énorme.*
*À la fin, il range les bols. Il laisse le tien dehors, pour la prochaine fois.*`,coeur:`
*Il te montre un tabouret. Il s\u2019assoit aussi. Le feu parle un moment.* Mon père a dit onze phrases dans sa vie.
> Lesquelles ? | « Passe-moi ça. » « Pas comme ça. » « Comme ça. » \u2026 Je les ai toutes. *Il compte sur ses doigts. Il s\u2019arrête au dernier.*
> *Attendre.* | *Le feu reparle un peu.* Tu sais attendre. Lui aussi, il savait.
La dernière, c\u2019était : « C\u2019est bien. » J\u2019ai remis la pièce au feu, pour qu\u2019il voie pas ma tête.
> Tu aurais aimé qu\u2019il le dise avant ? | Non. \u2026 *C\u2019est long.* Si.
> Tu parles plus que lui. | Douze phrases, là. *Il a presque souri.* C\u2019est à cause de toi.
C\u2019est bien. *Il a dit ça en te regardant. Puis il est retourné au feu, très vite.*`})

lien12('jehanne',{aime:'tarte',indice:'Quand elle casse une croûte, ce n\u2019est pas de la colère. C\u2019est de la gourmandise.',
 oh:'Une tarte. *Elle la goûte. Elle te fixe.* Ne dis surtout pas ce que tu penses. \u2026 Elle est magnifique.',merci:'Pose ça là. Loin du four, sinon je le cuis.',
 invite:'Dîner chez nous. J\u2019ai fait cinq bols neufs. Le tien, tu le choisis. Mais si tu dis « pas mal », tu manges dans la casserole de Milo.',table:`
*Cinq bols sur l\u2019enclume. Aucun n\u2019est pareil.* Alors. Lequel ?
> Celui qui penche. | *Elle le tourne vers toi sans un mot. C\u2019était le sien. Elle prend l\u2019autre.*
> Celui avec le pouce. | Ah non. Celui-là, c\u2019est Milo à trois ans. *Elle te regarde de biais.* Mais tu as l\u2019\u0153il.
*On mange. Personne ne dit « pas mal ». Garin a failli. Il a toussé.*`,coeur:`
*Elle a de l\u2019argile jusqu\u2019aux coudes. Elle ne s\u2019arrête pas de tourner.* Tu sais pourquoi je casse ?
> Quand c\u2019est raté ? | Non. Quand c\u2019est presque réussi. Le raté, ça m\u2019est égal.
> Parce qu\u2019on a dit « pas mal ». | « Pas mal », ça veut dire « je n\u2019ai pas regardé ». Ça, je ne pardonne pas.
Quand le père de Milo est parti, tout le monde m\u2019a dit : « Tu ne t\u2019en sors pas mal. » *Le tour s\u2019arrête.* J\u2019ai cassé toute une étagère.
> Tu t\u2019en sors comment ? | \u2026 *Elle regarde ses mains.* Avec des mains. Un gamin. Un frère qui fait « hm ». Et quelqu\u2019un qui pose la bonne question.
> *Lui tendre un chiffon.* | *Elle s\u2019essuie. Un doigt après l\u2019autre.* Voilà. Toi, tu regardes.`})

lien12('milo',{aime:'nougat',indice:'Quand il en mange, on ne l\u2019entend plus pendant dix minutes.',
 oh:'DU NOUG\u2026 *Il ne peut plus ouvrir la bouche. Il fait des gestes. Ils veulent dire « merci », ou « dragon ».*',merci:'Merci ! *Il le range dans sa casserole. La casserole est sur sa tête.*',
 invite:'Invitassion ofissielle ! Vien manjé chez nous ! Y a de la soupe, mé y a aussi mon chato ! Le mot de passe é « saucisson ». Le di a personne !!!',table:`
Mot de passe ?
> Saucisson. | *Le pont-levis s\u2019abaisse. C\u2019est une planche.* Passe, ami ! \u2026 Attention, y a un trou.
> Fromage. | C\u2019était celui d\u2019hier ! *Il réfléchit.* Bon, tu passes quand même. T\u2019as une tête à avoir faim.
*Il te fait visiter le château : une salle des gardes, un cachot et un pyjama. Vous mangez dedans, à deux, sous la couverture.*`,coeur:`
*Il a enlevé sa casserole. C\u2019est sérieux.* Toi, quand t\u2019as peur, tu fais quoi ?
> Je respire. | Moi aussi. Mais dans la casserole, ça fait du bruit. Alors on m\u2019entend avoir peur.
> J\u2019ai peur aussi, tu sais. | TOI ? \u2026 *Il s\u2019assoit tout près.* Faut pas le dire trop fort. Y a des petits, ici.
Des fois, j\u2019ai peur que mon papa revienne et qu\u2019il me reconnaisse pas. Parce que j\u2019ai grandi. Alors je mets toujours la casserole. Comme ça, il saura.
> Il te reconnaîtra. | Comment tu sais ? *Il attend vraiment la réponse.* \u2026 D\u2019accord. Je te crois. T\u2019as pas besoin d\u2019expliquer.
> Et s\u2019il ne vient pas ? | *Il réfléchit longtemps.* Ben y a toi. Et Oncle Garin. Et Maman. Ça fait déjà beaucoup de gens à protéger.`})

lien12('isaure',{aime:'tisane',indice:'Le soir, elle souffle sur quelque chose de chaud avant de parler aux heaumes.',
 oh:'De la tisane de tilleul. *Elle souffle dessus, sans bruit.* Les heaumes te remercient. Moi aussi, un peu plus fort.',merci:'C\u2019est doux de ta part. Je le partagerai avec Bernard. Il ne mange pas. Il apprécie le geste.',
 invite:'Viens à l\u2019heure du coucher. Celui des heaumes, pas celui du soleil. Il y aura du pain, du silence et vingt témoins. Frappe doucement : le dernier de la rangée a le sommeil léger.',table:`
*Vingt heaumes, vingt couvertures. Elle te tend la vingt et unième.* Celui-là est nouveau. Il s\u2019endort mal.
> *Le border.* | *Elle regarde tes gestes.* Un peu plus haut, sous la visière. \u2026 Voilà. Il dort. Tu as la main.
> Comment s\u2019appelle-t-il ? | Il n\u2019a pas encore de nom. *Elle attend.* Quand tu en auras un, tu me le diras.
*Vous mangez du pain et du miel sans parler. C\u2019est le plus long silence de ta vie. On en redemanderait.*`,coeur:`
*Elle pousse vers toi un tabouret, tout près de l\u2019établi.* Celle qui m\u2019a appris le métier ne m\u2019a jamais dit pourquoi elle m\u2019avait gardée. Je le lui ai demandé, le dernier hiver.
> Qu\u2019a-t-elle répondu ? | « Parce que tu étais vivante, et que c\u2019était mon ouvrage. On ne jette pas son meilleur ouvrage. »
> *Attendre.* | *Elle polit une fente qui brille déjà.* Elle a dit : « Parce que tu étais vivante, et que c\u2019était mon ouvrage. »
Quand tu pars te battre, je ne prie pas. Je compte les rivets. Il y en a quarante et un sur ton heaume. Je les ai tous posés deux fois.
> Pourquoi deux fois ? | La première, pour le heaume. La deuxième, pour toi.
> Je reviendrai toujours. | Ne promets pas. *Elle ajuste ta mentonnière d\u2019un doigt.* Attache-la. C\u2019est la même chose, en plus solide.`})

lien12('aubin',{aime:'reglisse',indice:'Il en suce un petit bâton noir avant chaque annonce. Pour la voix.',
 oh:'DE LA RÉGL\u2026 *il se reprend* \u2026de la réglisse. Ma gorge te remercie. Elle le dira officiellement à midi.',merci:'MERCI ! \u2026 Pardon. C\u2019est sorti en grand.',
 invite:'AVIS À UNE SEULE PERSONNE ! Un dîner aura lieu chez moi. Il y aura une soupe. La soupe sera annoncée. Cet avis n\u2019a été tiré qu\u2019à un exemplaire. C\u2019est celui-ci.',table:`
OYEZ ! *Tu sursautes. Il baisse d\u2019un ton.* \u2026Oyez, donc. Voici la soupe.
> Annonce le reste. | *Il se lève. Il annonce le pain, le sel, et toi. Toi, il t\u2019annonce en dernier, avec un petit silence avant.*
> Assieds-toi, Aubin. | *Il s\u2019assoit. Il ne sait pas quoi faire de ses mains. Tu lui donnes une cuillère.* Ah. Oui. C\u2019est bien, ça, une cuillère.
*Au mur, onze trompes et une place vide. Il a mis ton couvert en face.*`,coeur:`
*Il parle bas. On l\u2019entend à peine. C\u2019est impressionnant.* Tu sais pourquoi je crie ?
> Pour qu\u2019on t\u2019entende. | Pour qu\u2019on m\u2019entende de loin. *Il regarde vers l\u2019ouest.* De très loin.
> C\u2019est ton métier. | C\u2019est mon métier depuis trente ans. *Il regarde vers l\u2019ouest.* Ça tombait bien.
Mon père a dit : « Je reviens demain. » J\u2019étais petit. Alors, le lendemain, je l\u2019ai appelé. Et le lendemain aussi. *Il sourit un peu.* On a trouvé que j\u2019avais de la voix.
> Il t\u2019entend peut-être. | Peut-être. Mais l\u2019autre soir, j\u2019ai crié, et c\u2019est toi qui as tourné la tête. J\u2019ai trouvé ça\u2026 très bien.
> Tu peux arrêter, tu sais. | Oh non. *Il secoue la tête, tout doucement.* Maintenant, je crie pour ceux qui sont là. Ça porte beaucoup mieux.`})

lien12('basile',{aime:'miche',indice:'Il en garde toujours la moitié dans sa poche. Ses oiseaux connaissent la poche.',
 oh:'*Il la coupe en deux. Il coupe sa moitié en deux. Il coupe encore.* Voilà. Tout le monde en a. Même moi.',merci:'Chut\u2026 merci. *Il le met dans sa poche. La poche bouge.*',
 invite:'(Tout bas.) Viens dîner. Ce sera debout : la Générale a pris la chaise. Elle a aussi pris le lit et le bon fauteuil. Il reste le hamac, et moi.',table:`
*La Générale préside. Elle a une serviette.* Elle a accepté que tu viennes. J\u2019ai plaidé.
> Bonsoir, Générale. | *Elle te regarde de l\u2019\u0153il gauche. Puis du droit.* Oh. Tu as eu les deux yeux. Moi, je n\u2019ai jamais eu que le gauche.
> Où est-ce que je m\u2019assois ? | *Il regarde la chaise. La poule regarde Basile.* \u2026 Le sol est très bien. C\u2019est de là qu\u2019on voit le mieux les oiseaux.
*Vous mangez sous les perchoirs. Rien ne tombe dans la soupe. Basile appelle ça un miracle.*`,coeur:`
*Il ne chuchote pas. C\u2019est la première fois. Sa voix est toute neuve.* Je voulais te montrer quelque chose. Ferme les yeux.
> *Fermer les yeux.* | *Rien. Puis un battement, tout près. Puis un autre. Puis cent.* Ils sont tous là. Ils ne viennent que si on ne les regarde pas venir.
> Pourquoi ? | Parce qu\u2019ils sont timides. Comme tout ce qui est important. *Tu fermes les yeux. Cent battements d\u2019ailes se posent autour de toi.*
Je ne ferme aucune cage. On croit que c\u2019est pour les oiseaux. *Un temps.* C\u2019est pour moi. Si quelqu\u2019un reste alors que la porte est ouverte, ça veut dire quelque chose.
> Je reste encore un peu. | *Il ne répond pas. Il siffle. Une note. Deux.* Deux ! Tu as entendu ? \u2026 Deux !
> Et quand ils partent ? | On laisse ouvert. C\u2019est tout le métier. On laisse ouvert, et on remet des graines.`})

lien12('garde1',{aime:'dragees',indice:'Elle n\u2019en mange que par neuf. Elle les aligne avant.',
 oh:'*Elle les compte. Neuf.* Le bon nombre. *Elle en mange une. Elle recompte. Huit. Elle a l\u2019air de trouver ça très osé.*',merci:'Reçu : une denrée. Signé : moi. *Elle découpe le reçu et te le donne.*',
 invite:'CONVOCATION. Objet : dîner. Lieu : chez nous, moitié gauche. Couverts : trois. Petits pois : le même nombre par assiette. Retard toléré : aucun. Bon. Un peu.',table:`
*Une ligne à la craie coupe la table en deux. À gauche, tout est droit. À droite, il y a Eudes.* Ta chaise est sur la frontière. C\u2019est une faveur.
> *S\u2019asseoir bien au milieu.* | *Eudes te passe le pain par la droite. Hermine te passe le sel par la gauche. Grâce à toi, ils se sont passé le sel.*
> Il y a un pois de plus, ici. | *Elle blêmit. Elle compte. Elle rougit.* \u2026 C\u2019est exact. *Elle te donne le pois. On ne t\u2019a jamais rien donné de plus solennel.*
*À la fin, une miette d\u2019Eudes a passé la ligne. Elle l\u2019a vue. Elle n\u2019a rien dit. Elle l\u2019a comptée.*`,coeur:`
*Elle a effacé un bout de la ligne de craie. De la largeur d\u2019une chaise.* Assieds-toi. J\u2019ai une déclaration.
> Je t\u2019écoute. | Petite, je me suis perdue à la foire. J\u2019ai compté mes pas pour rentrer. Je n\u2019ai jamais osé arrêter. Tu comprends : ça avait marché.
> C\u2019est grave ? | C\u2019est ancien. Petite, je me suis perdue à la foire. J\u2019ai compté mes pas pour rentrer. Je n\u2019ai jamais osé arrêter.
Hier, je suis allée de l\u2019hôtel de ville jusqu\u2019à ta porte. En arrivant, je me suis aperçue que je n\u2019avais pas compté. *Elle te regarde, presque inquiète.* Pas un seul pas.
> Tu pensais à quoi ? | À ce que j\u2019allais te dire. \u2026 Je crois que, dans cette direction-là, je ne peux pas me perdre.
> Il y en a combien ? | Je ne sais pas. *Elle sourit. Au moins quatre millimètres.* Et je ne veux pas le savoir.`})

lien12('garde2',{aime:'brioche',indice:'Il suffit de l\u2019écouter : il en parle une fois par minute.',
 oh:'*Il la prend à deux mains. Il ferme les yeux. Il garde la brioche. La brioche est très bien gardée.*',merci:'C\u2019est pas une brioche, mais c\u2019est gentil. *Il mange.* C\u2019est même presque une brioche.',
 invite:'Viens manger chez nous. Moi, je suis à droite de la ligne. C\u2019est le côté où on a le droit de mettre les coudes. Viens tard : c\u2019est là que je suis réveillé.',table:`
*Il est assis dans le noir, la fenêtre ouverte, une couverture sur les genoux.* Viens. C\u2019est l\u2019heure où on garde pour de vrai.
> On garde quoi ? | *Il montre les fenêtres, une par une.* Elle, elle tousse. Lui, il lit trop tard. La petite a peur du volet. *Il montre le volet.* Je l\u2019ai calé hier.
> *S\u2019asseoir à côté.* | *Il partage la couverture. Il partage la brioche. Le silence, il te le laisse entier.*
*Vers deux heures, une lumière bouge à la taverne. Il lève sa brioche. En face, quelqu\u2019un lève un torchon.*`,coeur:`
*Il est réveillé. Complètement. On voit que ce n\u2019est pas la même personne.* Je vais te dire pourquoi je dors debout.
> Parce que tu veilles la nuit. | Tu le sais. *Il hoche la tête.* Personne ne le sait, sauf Hermine. Elle l\u2019a compté.
> Parce que c\u2019est confortable ? | *Il rit sans bruit.* Aussi. Mais surtout parce que la nuit, je ne dors pas.
La nuit, tout le monde a l\u2019âge de sa première peur. J\u2019entends les gens se lever, boire un verre d\u2019eau, se recoucher. Si je passe dehors, ils se recouchent plus vite.
> Et toi, qui te veille ? | *Il réfléchit. Il regarde la ligne de craie.* Quand je rentre, à l\u2019aube, ma couverture est pliée. Je ne la plie jamais.
> Tu es le meilleur garde. | Non. Je suis le plus lent. *Il bâille.* Ça laisse le temps de voir ce qui ne va pas.`})

lien12('perrine',{aime:'datte',indice:'Elle vend du sucré toute la journée, et elle rêve de celui qui a traversé trois mers.',
 oh:'UNE DATTE ! De chez Safiya ! *Elle la mange en trois fois.* C\u2019est comme un voyage, mais avec un noyau !',merci:'OH ! Quelqu\u2019un qui m\u2019apporte à manger, À MOI ! *Elle le raconte déjà à la rue.*',
 invite:'VIENS DÎNER ! À l\u2019heure du pain ! C\u2019est-à-dire à trois heures moins vingt ! Du matin ! Oui ! Mais d\u2019abord, on danse ! Apporte des chaussettes !',table:`
*Trois heures moins vingt. Le four ronfle. Aubry aussi, un peu, debout.* TES CHAUSSETTES ! Bien ! On y va !
> *Danser.* | *On glisse sur la farine. Perrine mène. Aubry suit en dormant. Il n\u2019a jamais marché sur un pied.*
> Je ne sais pas danser. | PERSONNE ne sait danser en chaussettes ! C\u2019est pour ça qu\u2019on n\u2019invite pas n\u2019importe qui !
*Quand le pain sort, vous êtes assis par terre, tous les trois, contre le four. On partage la première miche avec les doigts. Elle brûle. C\u2019est la meilleure.*`,coeur:`
*Elle ne crie pas. Elle essuie le comptoir, qui est propre.* Tu sais, le soir, quand je « perds » mes brioches ?
> Devant les bonnes portes. | *Elle rougit jusqu\u2019à la farine.* Qui te l\u2019a dit ? \u2026 Non. Ne réponds pas. C\u2019est moi. C\u2019est sûrement moi.
> Tu ne perds rien du tout. | Chut ! *Elle regarde autour d\u2019elle.* Officiellement, je suis très distraite.
Le matin, avant d\u2019ouvrir le volet, je compte jusqu\u2019à trois. Et j\u2019ai peur. Chaque matin. Qu\u2019il n\u2019y ait personne. *Elle lisse son tablier.* Toutes ces années, peur d\u2019un volet.
> Un matin, ce sera moi. | *Ses yeux brillent comme une croûte dorée.* Ne me dis pas quel jour. Comme ça, j\u2019y penserai tous les matins.
> Et après « trois » ? | Après, j\u2019ouvre. Et il y a toujours quelqu\u2019un. *Elle rit, elle renifle.* Tu vois que je ne suis pas distraite ! Je suis BÊTE !`})

lien12('aubry',{aime:'tisane',indice:'Il en boit pour ne pas dormir. Ça ne marche pas du tout.',
 oh:'Du tilleul\u2026 *Il respire la vapeur.* C\u2019est exactement ce qu\u2019il me f\u2026 *Il dort. La tasse est droite.*',merci:'Oh\u2026 merci. Je le mange tout de s\u2026 *Tu le rattrapes.*',
 invite:'Viens dîner avec nous. Je ferai du pain, évidemment. Je voulais aussi te dire que j\u2019ai pensé à une recette, très simple, il suffit de prendre un peu de',table:`
*Il pétrit les yeux fermés. Il te tend une boule de pâte sans se retourner.* C\u2019est vivant. Dis-lui bonjour.
> *Pétrir doucement.* | *La pâte respire sous tes mains.* Tu vois\u2026 On ne la force pas. On lui explique.
> *Taper dedans.* | Non, non, non\u2026 *Il pose ses mains sur les tiennes. Elles sont très chaudes.* On la borde.
*Un pain de plus sort du four. Il est pour « personne ». Ce soir, « personne » le mange avec lui, sur le pas de la porte.*`,coeur:`
*Il ne dort pas. Il te regarde arriver. C\u2019est presque inquiétant.* Je me suis levé exprès. Enfin, je ne me suis pas couché. C\u2019est pareil.
> Qu\u2019est-ce qu\u2019il y a ? | Rien. C\u2019est pour ça. *Il s\u2019assoit sur le sac de farine.* Il n\u2019y a rien, et je voulais que tu sois là.
> Tu veux que je te remplace ? | *Il rit. Un petit nuage de farine.* Non. Tiens-moi éveillé cinq minutes. C\u2019est tout ce que je demande.
Quand j\u2019étais apprenti, un homme passait chaque matin. Il n\u2019avait pas un sou. Mon maître disait : « Il y en a un de trop, monsieur. Vous nous rendriez service. » Chaque matin, il y en avait un de trop.
> Et tu continues. | L\u2019homme ne vient plus. Mais le pain ne le sait p\u2026 *Ses yeux se ferment. Il les rouvre, très fort.* \u2026pas.
> C\u2019est pour ça que tu te lèves. | Perrine croit que c\u2019est le beurre. *Il pose sa tête sur ton épaule.* Ne lui dis rien. C\u2019est aussi le b\u2026
*Il dort. Tu ne bouges pas. Le pain lève.*`})

lien12('colas',{aime:'tourte',indice:'Pour lui, le poireau mérite mieux que la soupe. Une croûte, par exemple.',
 oh:'De la tourte aux poireaux ! *Il la pèse dans sa main. Sans le pouce.* Voilà des poireaux qui ont réussi.',merci:'Ah, c\u2019est gentil. *Il renifle.* Ça ne vient pas de mon jardin. Je pardonne.',
 invite:'Soupe à la maison. Il y en a trois, parce qu\u2019on n\u2019est pas d\u2019accord. Tu goûteras les trois et tu ne diras rien. C\u2019est ce qu\u2019on appelle la paix.',table:`
*Trois marmites. Trois louches. Trois regards.* Goûte. Et surtout, garde un visage de pierre.
> *Goûter les trois, sans ciller.* | *Colas, Thibaud et Martin te fixent. Rien. Pas un cil.* \u2026 C\u2019est du grand art. On ne saura jamais. C\u2019est parfait.
> *Les mélanger dans ton bol.* | *Un silence terrible. Colas trempe sa cuillère dans ton bol. Thibaud aussi. Martin aussi.* \u2026 Faut pas que ça se sache. C\u2019est très bon.
*Avant que tu partes, il te montre Marguerite. Elle a une petite couverture.* C\u2019est pour le principe.`,coeur:`
*Il a planté sa pelle à côté de toi. Il s\u2019appuie dessus.* J\u2019ai lu la pelle.
> Le poème ? | « J\u2019ai chauffé la nuit »\u2026 Je l\u2019ai appris par c\u0153ur. Je le dis aux poireaux. Ils poussent mal, mais ils ont de la conversation.
> Toute la pelle ? | Les deux côtés. *Il tapote le manche.* Dix ans que je bêche avec un poème. Personne ne me l\u2019avait dit.
Tu vois, mon père parlait aux choux. Moi, je trouvais ça bête. *Il remet une motte bien à plat.* C\u2019est à nous qu\u2019il parlait. On était derrière les choux, c\u2019est tout.
> Qu\u2019est-ce qu\u2019il disait ? | « Poussez pas trop vite. » *Il se mouche.* C\u2019est la poussière.
> Tu lui parles, toi ? | Tous les jours. Le long de la troisième rangée. *Il baisse la voix.* C\u2019est lui qui me dit quand arroser.`})

lien12('thibaud',{aime:'bretzel',indice:'Il choisit ce qu\u2019il mange à l\u2019oreille.',
 oh:'*Il le casse près de son oreille. Crac.* Ah ! Ça, ça s\u2019entend. C\u2019est le meilleur goût que je connaisse.',merci:'Merci ! Ça sent\u2026 *Il te regarde.* Dis-moi. Ça sent quoi ?',
 invite:'Viens goûter. J\u2019ai un nouveau fromage. Il s\u2019appelle Maurice. Il est très timide, il faut être plusieurs. On me dit qu\u2019il sent la noisette. « On », ce sera toi.',table:`
*Maurice est sur la table, sous une cloche. Thibaud soulève la cloche. Colas sort.* Alors ? Raconte-moi.
> La noisette. Et un peu la pluie. | *Il ferme les yeux.* La pluie sur quoi ? \u2026 Sur de la paille. Oui. Je le vois. Merci.
> C\u2019est\u2026 puissant. | Puissant comme un orage ou comme un oncle ? *Tu réfléchis : comme un oncle.* Ah ! Formidable ! C\u2019est Maurice tout craché !
*Tu lui racontes les odeurs, une par une. Il mange lentement. On dirait qu\u2019il écoute de la musique.*`,coeur:`
*Il coupe deux parts. Il te donne la grande.* Tu ne m\u2019as jamais demandé comment c\u2019était arrivé.
> Comment c\u2019est arrivé ? | Un rhume. Un rhume tout bête. En partant, il a tout emporté. La cave, le beurre, et le savon de ma mère.
> Je n\u2019osais pas. | Personne n\u2019ose. *Il sourit.* C\u2019était un rhume. En partant, il a tout emporté. La cave, le beurre, le savon de ma mère.
Le plus dur, ce n\u2019est pas le fromage. C\u2019est que je ne sentais plus venir la pluie. *Il rit.* Je sortais toujours sans capuche.
> Et maintenant ? | Maintenant, Martin frappe deux coups sur la cloison. Il croit que je crois que c\u2019est la maison qui craque.
> Je te dirai, moi. | Tu me le dis déjà. Quand tu entres, tu racontes l\u2019air sans t\u2019en rendre compte. \u2026 Aujourd\u2019hui, par exemple, il fait grand bleu.`})

lien12('martin',{aime:'pomme',indice:'Il en demande toujours deux. « Une pour moi, une pour\u2026 moi aussi. »',
 oh:'*Il la coupe en deux. Il hésite. Il te tend une moitié.* Orage dit\u2026 que c\u2019est mieux à trois.',merci:'Oh. Pour moi ? \u2026 Vraiment ? \u2026 *Il vérifie qu\u2019il n\u2019y a personne derrière lui.*',
 invite:'Je voulais te demander si tu. Enfin, si tu n\u2019as rien de. Il y aura de la soupe. Voilà. (C\u2019est une invitation. J\u2019ai relu, on ne voit pas bien.)',table:`
*Il a préparé une phrase. Il l\u2019a écrite dans sa main. Il a transpiré. Elle s\u2019est effacée.*
> Bonsoir, Martin. | *Il souffle.* Bonsoir. Voilà. C\u2019était ça, la phrase. Tu l\u2019as dite mieux que moi.
> *Attendre tranquillement.* | *Une minute. Deux.* \u2026 Bonsoir. *Il l\u2019a retrouvée tout seul. Il a l\u2019air d\u2019avoir sauté une haie.*
*Après la soupe, vous allez dire bonne nuit à Orage. Martin le dit à voix haute. Devant toi. Sans rougir. Presque.*`,coeur:`
*Il brosse un cheval qui n\u2019est pas là. C\u2019est plus facile, les mains prises.* Avant, je préparais tout. Les bonjours. Les mercis. J\u2019en avais un cahier.
> Et maintenant ? | Maintenant, le cahier cale la porte de l\u2019écurie. *Sa main s\u2019arrête.* C\u2019est toi qui as fait ça. Je voulais que tu le saches.
> Un cahier de bonjours ? | Trente pages. « Bonjour, beau temps. » « Bonjour, moins beau temps. » *Il rit. Il s\u2019arrête, surpris de rire.*
Les chevaux, ils savent quand on a peur. Ils se moquent pas. Ils attendent que ça passe. *Il te regarde en face.* Toi aussi, tu attendais. J\u2019avais cru que c\u2019était un truc de cheval.
> C\u2019est un compliment ? | C\u2019est\u2026 oui. C\u2019est le plus gros que j\u2019aie.
> Tu n\u2019as plus besoin de cahier. | *Il te serre la main. Trois fois de suite, pour être sûr.* Voilà. Ça, c\u2019était pas dedans.`})

lien12('mahaut',{aime:'epices',indice:'Elle adore ce qui vient des fleurs, une fois que les abeilles ont fait le travail.',
 oh:'Du pain d\u2019épices ! Du miel ! *Elle croque. Le poivre arrive.* A\u2026 a\u2026 *Elle rit et elle éternue en même temps.*',merci:'C\u2019est pour m\u2026 a\u2026 *Elle lève un doigt. Tu attends.* \u2026merci.',
 invite:'Viens dîner ! Florimond chantera la première moitié de quelque chose. La table est couverte de fl\u2026 de fleurs. Pardon pour les taches.',table:`
*La table est couverte de fleurs. Elle s\u2019assoit à l\u2019autre bout, un mouchoir par main.* Elles sont belles, hein ? De près ?
> *Lui en décrire une.* | *Tu racontes la pivoine. « Froissée comme un lit du dimanche. » Elle écoute comme on respire.* Oh\u2026 C\u2019est ça. C\u2019est exactement ça.
> On pourrait les enlever. | Jamais ! *Elle attend. Ça passe.* On n\u2019enlève pas ce qu\u2019on aime parce que ça pique.
*Florimond chante jusqu\u2019au milieu du couplet. Mahaut éternue la fin. C\u2019est en rythme.*`,coeur:`
*Elle a posé la rose noire entre vous. Elle se tient tout près.* Regarde. *Elle y met le nez. Rien. Pas un éternuement.*
> Elle sent quoi ? | *Elle ne répond pas tout de suite. Elle a six ans.* Elle sent\u2026 comme quand on ouvre une fenêtre. J\u2019avais bonne mémoire.
> Onze ans pour ça. | Onze ans, et quarante-trois roses qui m\u2019ont fait pleurer. *Elle rit.* De deux façons.
Tout le monde me demande : « Pourquoi fleuriste, si ça te fait mal ? » *Elle hausse les épaules.* On ne demande jamais aux marins pourquoi la mer.
> Parce que c\u2019est beau. | Parce que c\u2019est beau. Voilà. Il fallait juste quelqu\u2019un pour le dire sans point d\u2019interrogation.
> Parce que ça vaut le coup. | *Elle éternue. Une seule fois. Très fort.* Largement.`})

lien12('florimond',{aime:'sureau',indice:'Pour la voix, dit-il. Il en boit surtout entre deux couplets. Il a beaucoup d\u2019entre-deux.',
 oh:'\u266a Ô doux sirop, ô violet br\u2026 \u266a *Il boit avant de trouver la rime.*',merci:'Un présent ! J\u2019en ferai un couplet. Enfin, j\u2019en ferai un début.',
 invite:'\u266a Viens-t\u2019en ce soir à la maison, on y mangera du jambon, et si la lune est en visite, nous lui dirons \u266a (La suite au dessert.)',table:`
*Il a mis la table en rimes : assiette et fourchette, pichet et buffet.* Assieds-toi là. En face, c\u2019est la gouttière. Nous sommes un duo.
> *Écouter la gouttière.* | *Plic. Ploc. Plic.* Elle tient la mesure mieux que moi. Quand il ne pleut pas, je ne sais plus où j\u2019en suis.
> Et la suite de la chanson ? | Au dessert ! *Au dessert, il dit : « Au café. » Au café, il dit : « Quelle belle soirée. »*
*Dans l\u2019escalier, en partant, tu entends la suite. Il la chante tout bas, pour la gouttière.*`,coeur:`
*Son luth est sur ses genoux. Il ne joue pas.* On me demande toujours la fin. Toi, tu écoutes le début comme si c\u2019était fini.
> J\u2019aime bien les débuts. | *Il gratte une corde, une seule.* Alors tu es la personne idéale.
> Je me suis posé la question. | *Il sourit.* C\u2019est honnête. C\u2019est même mieux.
J\u2019ai fini une chanson, une fois. Elle disait au revoir à quelqu\u2019un. Je l\u2019ai très bien finie. *La corde s\u2019éteint.* Et la personne est partie. Depuis, tant que je ne finis pas, personne ne s\u2019en va.
> Je ne m\u2019en vais pas. | *Il joue. Il arrive à l\u2019endroit où il s\u2019arrête toujours. Il te regarde. Il joue une note de plus.* \u2026 Voilà. Une. Demain, peut-être deux.
> On part quand même, parfois. | Oui. *Il hoche la tête.* Mais on revient pour savoir la suite. J\u2019ai remarqué ça.`})

lien12('ysee',{aime:'miche',indice:'N\u2019importe quoi, pourvu que ça se mange en regardant en l\u2019air.',
 oh:'Du pain ! *Elle mord dedans. Elle a l\u2019air surprise.* J\u2019avais faim ! C\u2019était donc ça ! Je cherchais depuis mardi.',merci:'Merci. Je le mets là pour ne pas l\u2019oublier. *Elle le pose sur sa tête. Elle l\u2019oublie.*',
 invite:'Viens dîner hier. Non, demain. Attends, je regarde. \u2026 Viens quand Jupiter sera au-dessus de la cheminée. S\u2019il y a des nuages, viens quand même : on l\u2019imaginera.',table:`
*La soupe est froide. Elle est de mardi. On n\u2019est pas mardi.* Assieds-toi ! Pas là, c\u2019est Saturne.
> *Pousser Saturne avec précaution.* | Merci ! La dernière fois, quelqu\u2019un s\u2019est assis dessus. J\u2019ai dû recalculer tout l\u2019hiver.
> C\u2019est de la soupe ou de l\u2019encre ? | *Elle goûte les deux bols.* \u2026 Celui-ci. Presque sûr. *Elle a la langue bleue.*
*Vous montez sur le toit avec les cuillères. Elle nomme les étoiles. Tu nommes celles qui restent.*`,coeur:`
*Elle a soufflé toutes les chandelles. Elle ne se cogne nulle part. Dans le noir, elle sait où sont les choses.* Viens. Regarde par là.
> *Regarder.* | *Une étoile. Pas plus grosse qu\u2019une autre.* C\u2019est elle. Celle que mon grand-père avait dessinée sur mon berceau.
> Qu\u2019est-ce que je dois voir ? | Rien d\u2019extraordinaire. C\u2019est ça qui est extraordinaire. C\u2019est celle que mon grand-père avait dessinée sur mon berceau.
Plus de quatre mille étoiles, pour en retrouver une. Et tu sais ce que j\u2019ai fait ? *Elle rit tout bas.* J\u2019ai couru le dire à quelqu\u2019un. Je me suis cognée dans ta porte.
> C\u2019était toi, le bruit ! | C\u2019était moi. Et le réverbère. Et un seau.
> Et maintenant, tu cherches quoi ? | *Elle cherche ta main dans le noir. Elle la trouve du premier coup.* Rien. Je regarde.`})

lien12('tibere',{aime:'epices',indice:'Page trois cent deux : « On lui apporta ce qu\u2019il aimait, et cela piquait un peu. »',
 oh:'« On lui apporta du pain d\u2019épices. » Page trois cent deux. *Il vérifie. Il mange la preuve.*',merci:'« Et ce geste le toucha. » Ce n\u2019était pas écrit. J\u2019ajoute.',
 invite:'« Ce soir-là, quelqu\u2019un vint dîner. » Je l\u2019ai écrit hier. Il faut donc que tu viennes, sinon je dois tout barrer. Il y aura de la soupe (voir chapitre neuf).',table:`
*Il lit à voix haute pendant que tu fais.* « On s\u2019assit, et l\u2019on prit la cuillère de la main droite. »
> *Prendre la cuillère de la main gauche.* | *Il barre. Il récrit. Il barre encore.* Oh, j\u2019adore ça. On n\u2019avait pas fait mieux depuis l\u2019an vingt.
> *Prendre la cuillère de la main droite.* | *Il ferme le livre, ému.* À mon âge, qu\u2019une seule chose se passe comme prévu, c\u2019est un dessert.
*À la fin, il écrit une ligne. Il souffle dessus. « Il y avait de la soupe. Et quelqu\u2019un. »*`,coeur:`
*Le grand livre est fermé. Tu ne l\u2019avais jamais vu fermé.* Assieds-toi. Je vais te lire une page que je n\u2019ai pas écrite.
> Comment fais-tu ? | *Il ouvre une page blanche.* Comme ça. On la regarde. Elle attend. C\u2019est demain.
> *Regarder la page blanche.* | *Il suit ton regard.* Tu la vois ? C\u2019est demain. Elle est belle, hein ? Je n\u2019ai pas encore mis de taches.
Toute ma vie, j\u2019ai écrit d\u2019avance pour ne pas avoir peur. *Il caresse le papier.* Et puis il y a eu toi, page six cent. Tu ne fais jamais ce que j\u2019écris. \u2026 C\u2019est reposant.
> Pardon pour les ratures. | Ne demande pas pardon. Ce sont mes plus belles pages. On voit qu\u2019il y avait quelqu\u2019un en face.
> Qu\u2019est-ce qui vient après ? | Je ne sais pas. *Il le dit comme on dit « il neige ».* Je ne sais pas du tout.`})

lien12('nine',{aime:'bretzel',indice:'« Noué trois fois, comme une bonne histoire. » C\u2019est elle qui le dit. À tout le monde.',
 oh:'Un bretzel ! *Elle cherche où ça commence.* C\u2019est comme une rumeur ! Sauf que celle-là, on peut la manger !',merci:'Merci ! Je ne le dirai à personne. *Elle regarde déjà qui passe.*',
 invite:'Viens dîner chez nous ! Bertrande dit que non, mais elle a sorti trois assiettes. Ne dis pas que je te l\u2019ai dit. Je ne te l\u2019ai pas dit. C\u2019est ce soir.',table:`
*Elle ouvre la porte avant que tu frappes.* Je savais que c\u2019était toi ! Entre, j\u2019ai une nouvelle. Une VRAIE.
> Raconte. | Bertrande a ri. *Bertrande, au fond, ne rit pas.* Mardi. À dix heures. Deux secondes. J\u2019ai un témoin : c\u2019est moi.
> Je sais garder un secret. | Moi aussi ! \u2026 Bon. Moi, non. Mais toi, oui. *Elle te chuchote quelque chose. C\u2019est une recette. Elle est bouleversée.*
*On mange. Bertrande sert. Nine parle. Personne n\u2019écoute vraiment. Tout le monde est bien.*`,coeur:`
*Elle ne dit rien. Rien du tout. Depuis au moins une minute. Tu commences à t\u2019inquiéter.*
> Nine ? | Chut. J\u2019essaie. *Elle tient encore dix secondes.* \u2026 Voilà. C\u2019est pour ça que je parle. Quand je me tais, j\u2019entends le lavoir.
> *Te taire aussi.* | *Vous vous taisez ensemble. Elle respire.* D\u2019habitude, quand c\u2019est silencieux, j\u2019entends le lavoir. Là, j\u2019entends juste toi.
On m\u2019a trouvée là-bas, dans un panier. Personne n\u2019a su me dire qui m\u2019avait laissée. Alors j\u2019ai demandé à tout le monde. *Elle hausse les épaules.* C\u2019est comme ça que ça a commencé. Je cherchais une nouvelle.
> Tu l\u2019as trouvée ? | Non. J\u2019en ai trouvé des milliers d\u2019autres. *Elle compte les fenêtres allumées.* Je sais ce que mangent tous ces gens. C\u2019est un peu comme une famille, non ?
> Mathurine t\u2019a gardée. | Oui. *Tout bas.* Elle a dit : « Tiens, celle-là n\u2019est pas sale. » C\u2019est la plus belle nouvelle que j\u2019aie jamais répétée.`})

lien12('bertrande',{aime:'sardine',indice:'Elle a passé sa vie dans l\u2019eau douce. Elle rêve de l\u2019autre.',
 oh:'Sardine. *Elle la regarde dans les yeux. Elle la mange.* Elle savait nager, elle.',merci:'Bon. C\u2019est sec. C\u2019est un bon début.',
 invite:'Dîner. Chez nous. J\u2019ai prévu large : Nine parle beaucoup, ça creuse. Essuie tes pieds.',table:`
*Tout est propre. Même l\u2019air est propre.* Assis. *Elle te sert. C\u2019est trop. Elle rajoute une louche.*
> Merci, c\u2019est assez. | *Elle te regarde. Elle regarde l\u2019assiette. Elle rajoute une louche.* Voilà. C\u2019est assez.
> *Finir l\u2019assiette.* | *Elle hoche la tête, une fois. Nine te fait signe que c\u2019est une ovation.*
*En partant, tu trouves tes gants dans ta poche. Ils sont lavés. Ils sont même recousus. Elle nie.*`,coeur:`
*Elle a les pieds dans un baquet d\u2019eau froide. À côté, il y a un deuxième baquet.* Enlève tes bottes.
> *Les enlever.* | *L\u2019eau est glacée. Elle, elle ne bouge pas.* On s\u2019habitue. C\u2019est comme les gens.
> Elle est froide ? | Oui. *Un temps.* Enlève-les quand même.
Trente ans que je tords le linge des autres. Je connais toutes les taches. Le vin, c\u2019est la joie. La terre, c\u2019est les genoux. Le sel, on croit que c\u2019est la mer. C\u2019est pas toujours la mer.
> Et sur mes affaires ? | De l\u2019herbe. De la poussière. Un peu de sel. *Elle regarde l\u2019eau.* Je l\u2019ai enlevé. J\u2019ai rien dit.
> Tu gardes tous ces secrets ? | Je les rince. *C\u2019est une évidence.* Après, c\u2019est propre. On peut remettre.`})

lien12('anselme',{aime:'tourte',indice:'« À la Grande Coupe, on en mangeait des comme ça ! » Il écarte les bras. Ils ne suffisent pas.',
 oh:'Une tourte ! *Il la mesure.* Elle est petite. Dans dix ans, je dirai qu\u2019il fallait deux chevaux pour la porter.',merci:'Ah ! De mon temps, on n\u2019offrait pas. On lançait !',
 invite:'Ce soir, dîner de champions ! Clarisse arbitre, Lison triche, et moi je raconte la finale. Mon récit dure deux heures. C\u2019est plus long que la vraie.',table:`
*Coup de sifflet. On s\u2019assoit.* Donc ! La finale ! Il y avait un géant !
> Grand comment ? | Trois mètres ! *Clarisse lève un sourcil.* Deux mètres soixante ! *L\u2019autre sourcil.* \u2026 Deux mètres dix. Assis.
> Il faisait beau ? | *Il te fixe.* C\u2019est la première fois qu\u2019on me le demande. \u2026 Il pleuvait. Un peu. On a ri.
*Au dessert, Lison raconte la finale à son tour. Dans sa version, c\u2019est le chat qui gagne. Anselme prend des notes.*`,coeur:`
*Gustave dort sur son genou. Il parle bas pour ne pas le réveiller. Il n\u2019exagère rien.* Elle riait très fort, ma femme.
> Pendant la finale ? | Quand j\u2019ai ôté mon heaume. J\u2019étais troisième, la bouche pleine de sable. Et toute l\u2019arène s\u2019est retournée vers ce rire. Je me suis dit : « Voilà. J\u2019ai gagné. »
> Raconte-moi. | J\u2019étais troisième, la bouche pleine de sable. J\u2019ai ôté mon heaume. Et elle a ri si fort que toute l\u2019arène s\u2019est retournée. Je me suis dit : « Voilà. J\u2019ai gagné. »
Si j\u2019invente des géants, c\u2019est qu\u2019avec une histoire trop vraie, les gens baissent les yeux. *Il caresse l\u2019oiseau.* Alors je mets trois mètres. Ils rient. Et moi, pendant qu\u2019ils rient\u2026 je l\u2019entends un peu.
> Raconte encore la finale. | *Il se redresse. Ses yeux s\u2019allument.* Il faisait QUATRE mètres !
> *Rire très fort.* | *Gustave s\u2019envole. Anselme ne bouge plus. Il te prend la main.* Voilà. Voilà. C\u2019est ça.`})

lien12('clarisse',{aime:'pomme',indice:'Elle la coupe en quatre parts égales. Elle a un instrument pour ça.',
 oh:'Une pomme. *Elle la coupe en quatre. Elle pèse les quarts.* Équitable. *Elle te donne le plus gros. Elle croit que tu ne l\u2019as pas vu.*',merci:'Cadeau recevable. *Elle l\u2019inscrit.*',
 invite:'Art. 1 : dîner. Art. 2 : le récit de la finale est limité à deux heures. Art. 3 : Lison peut tricher jusqu\u2019au fromage. Art. 4 : viens.',table:`
*Elle siffle la fin de l\u2019entrée. Elle hésite. Elle pose son sifflet à côté de ton verre.* Garde-le. Je voudrais essayer un repas sans.
> Je le garde. | *Lison met les coudes sur la table. Anselme parle la bouche pleine. Clarisse tient bon. Son \u0153il gauche clignote un peu.*
> *Le mettre dans ta poche.* | *Elle suit le sifflet des yeux. Puis elle se ressert. Deux fois. Sans noter.*
*Au fromage, Lison gagne une partie en trichant comme jamais. Clarisse applaudit. Tout le monde se fige.* Quoi ? C\u2019était très beau.`,coeur:`
*Elle a sorti le règlement. Elle l\u2019ouvre à la dernière page.* Il y a un article que je n\u2019ai jamais lu à personne. C\u2019est moi qui l\u2019ai ajouté. Au crayon.
> Lis-le. | *Elle s\u2019éclaircit la voix. Deux fois.* « Article dernier. L\u2019arbitre est une personne. »
> Tu as changé le règlement ?! | Je sais. *Elle est presque pâle.* « Article dernier. L\u2019arbitre est une personne. » Voilà. C\u2019est fait.
Quand on juge, on se tient au bord. On voit très bien. Mais on n\u2019est jamais dedans. *Elle referme le livre.* Toi, tu m\u2019as parlé comme si j\u2019étais dedans.
> Tu y es. | *Elle regarde ses pieds. Elle avance d\u2019un pas. Un seul.* \u2026 Exact.
> Tu peux rester au bord, aussi. | Oui. Mais maintenant, c\u2019est moi qui décide. *Elle souffle.* C\u2019est vertigineux.`})

lien12('lison',{aime:'dragees',indice:'Elle les prend pour jouer aux billes. Ensuite, elle perd exprès, et elle mange les billes.',
 oh:'DES DRAGÉES ! *Elle en cache trois, elle en mange deux, elle en pose une devant Moustique.* Lui, il fait semblant.',merci:'Merci ! Moustique aussi, il dit merci. *Moustique n\u2019a rien dit.*',
 invite:'Chapitre mille et un ! Le chevalié {nom} vien manjé chez nous ! Y a des nouilles ! C\u2019est écri, donc sa ce passe pour de vrai !',table:`
*Elle a écrit un menu. « Entrée : des nouilles. Plat : des nouilles. Dessert : surprise. »*
> C\u2019est quoi, la surprise ? | *Elle regarde à gauche. À droite.* \u2026 Des nouilles. Avec du sucre. Le dis pas à Maman.
> J\u2019adore les nouilles. | *Elle raye « nouilles » et elle écrit « FESTIN ».* T\u2019es mon personnage préféré. Après Moustique.
*Elle te lit le chapitre mille. C\u2019est très long. Moustique meurt quatre fois. Il s\u2019en remet toujours.*`,coeur:`
*Elle a rangé son épée de bois. Elle a mis un vrai ruban. C\u2019est important.* J\u2019ai une question de grande.
> Vas-y. | Quand tu gagnes\u2026 l\u2019autre, il est triste ? *Elle a l\u2019air d\u2019avoir attendu longtemps avant de la poser.*
> Je t\u2019écoute. | Quand on gagne\u2026 l\u2019autre, il pleure, après ? Dans son lit ?
Parce que moi, je triche. Tout le temps. Mais des fois, je triche à l\u2019envers. Pour que Milo gagne. *Elle tord son ruban.* C\u2019est quand même tricher ?
> Non. C\u2019est autre chose. | C\u2019est quoi, alors ? \u2026 *Elle n\u2019attend pas la réponse. Elle l\u2019a trouvée.* C\u2019est quand on aime bien la tête qu\u2019il fait.
> Oui. C\u2019est de la belle triche. | DE LA BELLE TRICHE ! *Elle court l\u2019écrire. Elle revient.* Merci. Tu seras dans le chapitre deux mille.`})

lien12('guilhem',{aime:'datte',indice:'Il en achète une, il en revend la moitié, il garde le noyau. « On ne sait jamais. »',
 oh:'Une datte ! Je te la rachète le double ! \u2026 *Il l\u2019a déjà mangée.* Je te dois le double.',merci:'Gratuit ? *Il retourne l\u2019objet, il cherche le piège.* Tu es redoutable en affaires.',
 invite:'OFFRE EXCEPTIONNELLE ! Un dîner complet, zéro pièce, repris si l\u2019on n\u2019est pas content ! Il ne reste qu\u2019une place ! (Il n\u2019y en avait qu\u2019une.)',table:`
*La table penche. La soupe aussi. Pernelle la trouve très droite.* Admire ! Table inclinée, vue plongeante ! Ça se paie, ça !
> *Caler la table avec ta cuillère.* | *Pernelle et Guilhem se regardent.* \u2026 On n\u2019y avait jamais pensé. *Ils ont l\u2019air un peu déçus.*
> C\u2019est combien ? | Pour toi ? *Il ouvre la bouche. Il la referme.* \u2026 Rien. C\u2019est affreux. Je n\u2019arrive pas à trouver un prix.
*Après manger, il passe trois fois devant le clou où il accroche son sac, pour que tu le voies bien. Un clou à lui. Dans un mur.*`,coeur:`
*Le sac « pas à vendre » est ouvert sur la table. Il ne l\u2019ouvre jamais.* Approche. On regarde, on ne touche pas. \u2026 Si. Touche.
> Qu\u2019est-ce que c\u2019est ? | Un bouton. Une clef. Un bout de nappe. *Il les range dans l\u2019ordre.* Des endroits où on m\u2019a dit « reste ».
> *Toucher doucement.* | *Un bouton. Une clef. Un bout de nappe.* À chaque fois qu\u2019on m\u2019a dit « reste », j\u2019ai pris un petit quelque chose. Et je suis parti.
Un marchand, ça ne reste pas. Si on reste, les gens voient qu\u2019on n\u2019a rien à vendre. *Il rit. Il s\u2019arrête.* Et ici, ils ont vu. Et ils m\u2019ont redonné de la soupe.
> Alors reste. | *Il cherche quelque chose à prendre. Il regarde la maison tout entière.* \u2026 C\u2019est trop gros pour le sac.
> Tu as planté un clou. | Un clou ! Moi ! *Il baisse la voix.* J\u2019en ai acheté un deuxième. Il est pour ton chapeau.`})

lien12('pernelle',{aime:'tomme',indice:'Elle la taille au ciseau à bois. Ça fait des parts intéressantes.',
 oh:'De la tomme ! *Elle en coupe un coin. Elle le glisse sous le pied de la table. Elle mange le reste.* Les deux sont parfaits.',merci:'C\u2019est droit, ça. *Elle le regarde de tous les côtés.* C\u2019est trop droit. Qui a fait ça ?',
 invite:'Viens dîner. J\u2019ai fait une chaise pour toi. Elle a quatre pieds. Trois touchent le sol, mais jamais les mêmes. C\u2019est plus vivant.',table:`
*Ta chaise est prête. Elle a même un dossier. Des deux côtés.* Essaie. Franchement.
> *S\u2019asseoir en toute confiance.* | *Elle craque. Elle tangue. Elle tient.* Tu vois ! Il suffisait d\u2019y croire ! *Elle, elle n\u2019y croyait pas du tout.*
> *S\u2019asseoir tout doucement.* | *La chaise bascule d\u2019un côté, de l\u2019autre, et s\u2019arrête.* C\u2019est elle qui choisit. Elle t\u2019aime bien.
*Elle te sert dans l\u2019assiette du haut. Il n\u2019y a pas d\u2019assiette du haut. C\u2019est la table.*`,coeur:`
*Elle a posé sa règle devant toi. La vieille. Celle qui est trop courte.* Tu sais d\u2019où elle vient ?
> De ton père ? | *Elle ne demande pas comment tu le sais.* Il l\u2019avait cassée. Il m\u2019a dit : « Elle est encore bonne. » Il n\u2019a jamais su dire qu\u2019il avait cassé quelque chose.
> Non. Raconte. | De mon père. Il l\u2019avait cassée sur son genou, un jour de colère. Il me l\u2019a donnée en disant : « Elle est encore bonne. »
On m\u2019a proposé des règles neuves. Cent fois. *Elle passe le pouce sur le bout cassé.* Avec une règle neuve, je ferais des tables droites. Et plus rien ne pencherait vers lui.
> Garde-la. | Je la garde. *Elle renifle.* Tout ce que je fais est un peu trop court. C\u2019est pour ça que les gens se rapprochent.
> Tes tables sont très bien. | Elles sont affreuses. *Elle sourit de travers.* Mais on y met les coudes. C\u2019est obligé, sinon on glisse.`})

lien12('safiya',{aime:'tarte',indice:'Elle a goûté à tout ce qui vient de loin. Ce qui l\u2019étonne, c\u2019est ce qui vient d\u2019à côté.',
 oh:'Une tarte aux pommes. *Elle la respire avant de la toucher.* Le verger, la pluie, un couteau de grand-mère. Tu viens de m\u2019offrir un pays.',merci:'Merci. Je te dois une histoire. *Elle la cherche.* « Quelqu\u2019un donna, sans qu\u2019on lui demande. » Voilà.',
 invite:'Ce soir, je cuisine la fenêtre ouverte. Si tu sens la cannelle, c\u2019est prêt. Si tu sens le brûlé, c\u2019est que je lisais. Viens dans les deux cas.',table:`
*On mange autour d\u2019un seul plat. Elle te montre : on prend devant soi.* Ce qui est au milieu, on le laisse à celui qui arrive.
> Qui arrive ? | *On frappe. C\u2019est Yann, avec du pain, et l\u2019air de s\u2019excuser d\u2019exister.* Voilà.
> *Laisser le milieu.* | *Elle pousse vers toi le meilleur morceau.* Celui qui laisse, on le sert. C\u2019est la vraie règle.
*Au thé, elle te demande une histoire. N\u2019importe laquelle. Elle l\u2019écrit au crayon, très vite, la tête penchée.*`,coeur:`
*Le grand livre est ouvert sur ses genoux. Il ne reste qu\u2019une page blanche.* J\u2019ai toujours dit que la plus belle histoire serait la suivante.
> Et maintenant ? | Maintenant, j\u2019ai peur de l\u2019écrire. *Elle referme à moitié.* Après la dernière page, il faudra bien que je défasse mes valises.
> Il faut un autre livre. | *Elle rit.* Tu parles comme un marchand de papier. \u2026 Non. Après la dernière page, il faudra bien que je défasse mes valises.
J\u2019ai traversé trois mers pour retrouver une odeur. Elle était derrière mon propre volet, un soir de soupe. *Elle te tend la plume.* Écris-la, toi. Une ligne suffit.
> « Elle est arrivée. » | *Elle lit. Elle relit. Elle souffle sur l\u2019encre, longtemps, pour que ça sèche, ou pour ne rien dire.*
> « Elle a ouvert la fenêtre. » | *Elle pose la main sur la page.* \u2026 C\u2019est la plus courte du livre. C\u2019est la seule que je ne vendrai pas.`})

lien12('goulven',{aime:'tarte',indice:'On lui en laisse parfois une part sur la fenêtre. Il dit que ce sont les mouettes.',
 oh:'*Il regarde la tarte. Il regarde la mer. Il coupe la tarte en deux avec son couteau à poisson.* Hmpf. *C\u2019est un très grand « hmpf ».*',merci:'Hmpf.',
 invite:'Soupe. Six heures.',table:`
*Deux bols. Un banc. La mer fait la conversation.*
> *Manger sans rien dire.* | *Il te ressert. Sans rien dire. Vous êtes d\u2019accord sur tout.*
> C\u2019est bon. | *Il lève sa cuillère. Il la baisse.* \u2026 Rozenn. *Il veut dire que c\u2019est sa recette.*
*Trois coups, de l\u2019autre côté du mur. Il répond : deux. Il te montre le mur du menton. Tu frappes un coup. On te répond, très fort.*`,coeur:`
*Il répare un filet. Il te donne l\u2019autre bout. Vous tirez chacun de votre côté. C\u2019est long.* \u2026 La corde a pas cassé.
> Je sais. | *Il hoche la tête. Il n\u2019a pas l\u2019air surpris. Il a l\u2019air plus léger.*
> Laquelle ? | *Il montre le large du menton.* Celle-là. *Tu comprends. Il voit que tu comprends. Il refait un n\u0153ud.*
Trente ans qu\u2019on le cherchait. Je l\u2019ai eu. Là. *Il ouvre la main.* Il m\u2019a regardé. J\u2019ai pensé : si je le remonte, demain, on cherche quoi ?
> Tu l\u2019as relâché. | Hmpf. *Un temps.* Et j\u2019ai menti. *Il tire sur le fil.* Ça m\u2019a coûté cher, pour un poisson.
> Tu as eu peur. | *Il regarde ses mains.* Ouais. \u2026 Pas du poisson.
*C\u2019est la plus longue conversation de sa vie. Il en est tout essoufflé.*`})

lien12('rozenn',{aime:'nougat',indice:'C\u2019est la seule chose au monde qui l\u2019empêche de crier.',
 oh:'DU NOUG\u2026 *Elle mord. Le quai devient silencieux. Au loin, on entend une mouette étonnée.*',merci:'C\u2019EST POUR MOI ?! MERCI ! T\u2019AS MANGÉ, TOI, AU MOINS ?!',
 invite:'TU ES MAIGRE COMME UN HARENG ! VIENS DÎNER ! IL Y A DE LA SOUPE DE POISSON, DU POISSON, ET POUR CEUX QUI N\u2019AIMENT PAS LE POISSON, LA PORTE !',table:`
ASSIEDS-TOI ! MANGE ! *L\u2019assiette arrive avant toi.* C\u2019EST BON ? DIS QUE C\u2019EST BON !
> C\u2019EST BON !!! | *Un silence. Yann a lâché sa fourchette. Rozenn te regarde, les yeux humides.* \u2026 Enfin quelqu\u2019un qui parle normalement.
> C\u2019est très bon. | QUOI ?! *Yann répète, un tout petit peu plus fort.* AH ! BIEN SÛR QUE C\u2019EST BON !
*À vingt et une heures vingt, elle frappe trois coups au mur. On lui en répond deux. Elle finit sa soupe. Elle ne crie plus de la soirée.*`,coeur:`
*Elle chuchote. Tu dois te pencher.* Approche. Je ne sais pas faire ça longtemps.
> Qu\u2019est-ce qui se passe ? | Rien. Je voulais voir si tu m\u2019entendais quand même. *Elle a une toute petite voix. Elle est jolie.*
> *Te pencher.* | *Elle a une toute petite voix. Elle est jolie. On dirait qu\u2019elle l\u2019a gardée dans du papier.*
Chez nous, on était neuf. Pour avoir du pain, fallait crier. Après, il y a eu le quai, le vent, les bateaux. *Elle lisse son tablier.* À force, j\u2019ai cru que c\u2019était ma voix.
> J\u2019entends les deux. | *Elle serre ta main dans les siennes.* \u2026 MANGE QUELQUE CHOSE AVANT DE PARTIR ! *Ça lui a échappé. Vous riez tous les deux.*
> Crie, si tu veux. | *Elle prend son souffle. Elle s\u2019arrête.* Non. Là, j\u2019ai pas besoin. T\u2019es tout près.`})

lien12('yann',{aime:'dragees',indice:'De toutes petites choses, qu\u2019il tient comme des \u0153ufs.',
 oh:'Oh. C\u2019est\u2026 *Il en prend une entre deux doigts énormes. Il la regarde.* C\u2019est trop joli. Pardon. Je vais la garder un peu.',merci:'Merci. Pardon. \u2026 Merci.',
 invite:'Viens manger. Pardon pour le point de croix. J\u2019ai commencé par « Viens », et après j\u2019étais lancé. Rozenn fait la soupe. Je fais la serviette.',table:`
*Il y a ton nom sur la serviette. Brodé. Avec une petite vague.* C\u2019est\u2026 Si tu t\u2019essuies, c\u2019est pas grave. Pardon. Je préfère pas regarder.
> *S\u2019essuyer sur ta manche.* | *Il rougit jusqu\u2019aux oreilles. Rozenn crie que c\u2019est sale. Il sourit dans sa soupe.*
> C\u2019est magnifique, Yann. | *Il se lève. Il se cogne la tête. Il se rassoit.* Pardon. Merci. C\u2019est\u2026 le plafond.
*Il range les chaises, la table, et Rozenn, qui ne voulait pas se lever. Il s\u2019excuse auprès des trois.*`,coeur:`
*Il a sorti son ouvrage. Il ne le cache pas sous la table. C\u2019est nouveau.* Je peux\u2026 continuer pendant qu\u2019on parle ?
> Bien sûr. | *L\u2019aiguille est minuscule. Sa main est énorme. Elle ne tremble pas.* C\u2019est le seul moment où je casse rien.
> Montre-moi. | *Une barque. Deux personnes dedans. Au milieu, un tout petit point.* C\u2019est moi, le point. Pardon. C\u2019est pas prétentieux, un point ?
Toute ma vie, j\u2019ai demandé pardon avant. Avant d\u2019entrer, avant de parler. Comme ça, si je dérangeais, c\u2019était déjà fait. *Il coupe le fil.* L\u2019autre jour, j\u2019ai oublié. Et personne s\u2019est fâché.
> Tu ne déranges pas. | *Il compte dans sa tête.* Ça fait un moment que je l\u2019ai pas dit. *Il réfléchit.* Pard\u2026 *Il se mord la lèvre. Il rit.*
> Oublie plus souvent. | D\u2019accord. *Il respire en grand. On dirait qu\u2019on ouvre une porte de hangar.* D\u2019accord.`})

lien12('maelle',{aime:'reglisse',indice:'Elle en mâche à terre, jamais en mer. Elle dit que c\u2019est pour le style.',
 oh:'De la réglisse ! *Elle en mord un bout. Le sol se calme.* Ah. Voilà. On vogue.',merci:'À la cale ! *Elle le fourre dans son chapeau.* Merci, moussaillon.',
 invite:'JOURNAL DE BORD. Vent nul. Plancher immobile. Dîner prévu à la maison. Brune tient la barre, moi la louche. Monte par bâbord (c\u2019est la porte).',table:`
*La table pend au plafond par quatre cordes. Elle se balance. Brune mange droit, sans une goutte à côté.* Bienvenue à bord ! Attrape ta soupe au passage !
> *La viser et l\u2019attraper.* | *Hop ! Pas une goutte.* Ha ! Le pied marin jusque dans les poignets !
> Ça bouge beaucoup. | ENFIN quelqu\u2019un qui le remarque ! *Elle a les joues roses. C\u2019est la première fois qu\u2019elle a bonne mine à terre.*
*Au dessert, Brune donne un petit coup de pied dans la corde, sans avoir l\u2019air de rien, pour que ça ne s\u2019arrête pas.*`,coeur:`
*Elle a déplié une carte. Les routes partent de tous les bouts du monde. Elles finissent toutes ici.* Regarde ça. Je ne m\u2019en étais jamais aperçue.
> Tu reviens toujours. | *Elle suit une ligne du doigt.* Vingt-deux fois. Je croyais que j\u2019étais partie vingt-deux fois. C\u2019est une question de sens de lecture.
> C\u2019est une belle carte. | C\u2019est une carte idiote. Une vraie capitaine devrait avoir des routes partout. *Elle suit une ligne du doigt.* Moi, je n\u2019ai que des retours.
La nuit, quand ça souffle, l\u2019équipage regarde les étoiles. Moi, je pense à un crochet dans un plafond. *Elle replie la carte.* N\u2019en parle à personne. Surtout pas au crochet.
> Brune le sait ? | Brune sait tout. Elle attend que je le dise pour avoir l\u2019air surprise. *Elle rit. Elle ne s\u2019accroche à rien. Elle tient debout toute seule.*
> Reste un peu plus, cette fois. | J\u2019ai mis « réparations » dans le journal. Sans préciser de quoi. *Elle te pose son chapeau sur la tête.* Ça peut durer très longtemps, des réparations.`})

lien12('brune',{aime:'coing',indice:'Elle en mange un carré par jour, debout. Elle appelle ça « l\u2019exercice de la mâchoire ».',
 oh:'De la pâte de coing. *Elle sort son registre. Elle le range. Elle le ressort. Elle le range.* \u2026 Merci. Sans écrire.',merci:'Noté. *Elle n\u2019a rien noté.*',
 invite:'Convocation à un dîner. Dos droit. Maëlle a pendu la table au plafond, je n\u2019ai rien pu faire. Si tu renverses, on dira que c\u2019est le roulis.',table:`
*Elle t\u2019attend devant la table qui se balance.* Avant de manger. Leçon deux. On tombe.
> *Tomber.* | *Tu tombes. Elle te regarde tomber. Elle tombe aussi. Exprès. À côté de toi.* \u2026 Voilà. Vu d\u2019ici, le plafond est très bien.
> Sur le plancher ? | Justement. *Elle s\u2019allonge par terre, bien droite, les mains sur le ventre.* Viens. C\u2019est beaucoup moins dur quand on l\u2019a décidé.
*Maëlle vous trouve par terre. Elle pose la soupe entre vous et s\u2019allonge aussi. « Enfin un sol qui sert à quelque chose », dit-elle.*`,coeur:`
*Elle est assise. Assise ! Son dos touche même un peu la chaise.* J\u2019ai quelque chose à te dire. Je me suis entraînée sur un poteau.
> Dis-le au poteau. | *Elle regarde le mur, très digne.* Poteau. Tu te bats bien. Tu te relèves encore mieux. C\u2019est un honneur de te voir faire. *Un temps.* L\u2019autre non plus ne m\u2019avait rien répondu.
> Je t\u2019écoute. | Tu te bats bien. *Elle souffle.* Tu te relèves encore mieux. Voilà. C\u2019est sorti. Ne dis rien, je risquerais de compter.
Mon père disait qu\u2019un compliment, c\u2019est une lame : si on te la tend, c\u2019est qu\u2019on veut que tu la rendes. *Elle ouvre les mains. Elles sont vides.* J\u2019ai mis trente ans à comprendre qu\u2019on pouvait juste la garder.
> Merci, Brune. | *Elle pose son registre par terre, et met ses pieds dessus.* \u2026 De rien. *Elle a l\u2019air de trouver ces deux mots très bien équilibrés.*
> *Lui tendre la main.* | *Elle la serre. Elle la lâche. Elle la reprend, une seconde de plus.* Ceci n\u2019est pas un échange.`})

lien12('ondine',{aime:'sureau',indice:'Elle devine ce que boit tout le monde. À toi de deviner ce qu\u2019elle boit.',
 oh:'ATTENDS ! Ne dis rien ! C\u2019est\u2026 du cidre ! \u2026 *Elle goûte.* Du sureau ! C\u2019est MA boisson ! TU AS DEVINÉ !',merci:'Pour moi ? D\u2019habitude, c\u2019est moi qui sers. *Elle ne sait pas où le poser. Elle s\u2019assoit. C\u2019est rare.*',
 invite:'Ce soir, je ferme pour de vrai ! Enfin, je ferme la porte. Toi, tu es dedans. Gros-Louis fait son plat. C\u2019est le seul qu\u2019il connaisse, mais il le connaît bien. Devine !',table:`
*Les chaises sont sur les tables. Sauf trois.* Ce soir, personne ne commande. On s\u2019assoit. *Elle se relève aussitôt.* Tu veux quelque chose ?
> Que tu t\u2019assoies. | *Elle s\u2019assoit. Elle regarde la salle d\u2019en bas. Elle ne l\u2019avait jamais vue d\u2019ici.* \u2026 Elle est belle, ma taverne.
> *Te lever et la servir.* | *Tu poses un verre devant elle.* « De l\u2019eau ! » *Elle rit aux larmes.* Raté ! C\u2019est merveilleux ! Continue !
*Gros-Louis apporte la marmite à deux doigts. Il a mis un n\u0153ud rouge à l\u2019anse.*`,coeur:`
*Elle frotte un verre qui brille.* Tu sais ce que j\u2019aurais aimé, moi ? Qu\u2019un jour, quelqu\u2019un entre et me demande : « Et toi ? »
> Et toi ? | *Elle pose le verre. Elle pose le torchon. Elle ne sait plus quoi faire de ses mains.* \u2026 Oh. C\u2019est pour de vrai ?
> Et toi, Ondine, qu\u2019est-ce que tu bois ? | *Elle cherche. Elle cherche vraiment.* Dix-neuf ans que je devine les autres. Je ne me suis jamais regardée une seconde de plus.
Je suis fatiguée, des fois. Pas des gens. D\u2019être celle qui est contente. *Elle rit, un tout petit rire.* Voilà. Je l\u2019ai dit. Il ne s\u2019est rien passé. Le plafond tient.
> Ici, tu peux être fatiguée. | *Elle pose la tête sur ses bras, sur le comptoir. Dans sa propre taverne.* Cinq minutes. Tu gardes la salle ?
> C\u2019est moi qui sers, ce soir. | *Elle ouvre la bouche pour dire non. Elle la ferme. Elle te tend le torchon. Celui de laine.*`})

lien12('groslouis',{aime:'brioche',indice:'Il la tient comme un oiseau tombé du nid. Puis il l\u2019avale.',
 oh:'*Il la prend dans ses deux mains. On ne la voit plus.* \u2026 C\u2019est doux. *Il attend longtemps avant d\u2019oser.*',merci:'*Une main sur ton épaule. Tu perds quatre centimètres.* Merci.',
 invite:'VIENS. J\u2019AI FAIT MON PLAT. IL FAUT DES GENS POUR LE PLAT ET DES MAINS POUR LA LAINE. TOI, C\u2019EST LES DEUX.',table:`
*Il soulève le couvercle. C\u2019est une potée. Elle pourrait nourrir un quai.* J\u2019sais faire que ça. Pour douze. J\u2019sais pas diviser.
> On va inviter des gens. | *Il réfléchit. Il ouvre la porte. Dehors, ils sont neuf. Ils attendaient.* \u2026 Ça tombe juste.
> Ça tombe bien, j\u2019ai faim. | *Il te sert. C\u2019est un tonneau avec des carottes.* Bien. Faut nourrir ses mains.
*À la fin, il te mesure le tour de tête avec un brin de laine. « Pour rien », dit-il. Il fait un n\u0153ud au brin.*`,coeur:`
*Il a posé ses aiguilles. Toutes. Il a les mains vides, et il ne sait pas où les mettre.* J\u2019ai fait un truc. Faut que tu me dises.
> Montre. | *Il ouvre un paquet. C\u2019est tout petit, tout blanc. Un châle, fin comme de la buée.* C\u2019est pour Ondine. Huit mille mailles. J\u2019ai pas respiré.
> C\u2019est grave ? | *Il devient rouge du cou aux oreilles.* C\u2019est un châle. Pour Ondine. Huit mille mailles. J\u2019ai pas respiré.
Avant, quand j\u2019entrais quelque part, les gens comptaient les portes. *Il lisse le châle d\u2019un doigt.* Elle, la première fois, elle m\u2019a regardé une seconde de plus que les autres. Et elle a dit : « Grenadine. »
> Donne-le-lui. | Ouais. *Il se lève. Il se rassoit.* Demain. \u2026 *Il se relève.* T\u2019as raison. Y a toujours un demain. C\u2019est ça, le problème.
> C\u2019est très beau, Gros-Louis. | *Il souffle enfin. La lampe vacille.* Bon. Si c\u2019est toi qui le dis. Bon.`})

lien12('sibylle',{aime:'tarte',indice:'Elle interdit le beurre à toute la ville. Regarde sa manche.',
 oh:'Une tarte. C\u2019est très mauvais pour la santé. *Elle ferme la porte à clef. Elle en mange deux parts.* Théophraste n\u2019a rien vu.',merci:'Deux fois par jour, à la cuillère. \u2026 Pardon. L\u2019habitude. Merci.',
 invite:'ORDONNANCE. À prendre ce soir, à table : un bol de bouillon, une croûte de pain, de la compagnie (à volonté). Ne pas monter à cheval après le dessert.',table:`
*Elle t\u2019installe sous le crocodile. Elle mesure la soupe dans un flacon.* Cent vingt gouttes. C\u2019est la dose pour un estomac de champion.
> Et le sel ? | *Elle lève les yeux vers Théophraste. Ils se consultent.* Trois grains. Il dit quatre. Il est vieux.
> *Boire d\u2019un trait.* | Imprudence ! *Elle prend ton pouls.* \u2026 Rien. C\u2019était de la soupe. J\u2019oublie toujours que ce n\u2019est pas un remède. Enfin, si.
*Vous parlez tard. Sur la balance, elle a posé deux dragées. Une de chaque côté.*`,coeur:`
*Deux tabourets. Deux tasses. Pas une seule étiquette.* Aujourd\u2019hui, ce n\u2019est pas une consultation.
> C\u2019est quoi, alors ? | *Elle lève la tête vers le crocodile. Elle la redescend.* Je crois que c\u2019est une visite. J\u2019en ai entendu parler.
> Tant mieux. | *Elle souffle sur sa tasse.* On vient toujours me voir avec un endroit qui fait mal. Toi, tu t\u2019assois, et tu ne montres rien. J\u2019ai mis du temps à comprendre.
Mon maître disait : « On ne guérit personne. On tient la lampe. » *Elle tourne sa cuillère.* Quarante ans que je tiens la lampe. J\u2019ai un peu mal au bras.
> Passe-la-moi. | *Elle rit. Elle a un rire de très jeune fille, un peu rouillé.* Tiens. *Elle te donne vraiment la lampe. Vous restez là. On y voit aussi bien.*
> Dix gouttes ? | *Elle compte tout haut. Toi aussi. À dix, elle a les yeux qui brillent.* \u2026 Ça marche. Bon sang. Ça marche vraiment.`})
//@@ courrier.js
'use strict'
const cires12={odile:0x7a2a8c,aldric:0x2f7a3e,garin:0x3d4350,jehanne:0xb5593a,milo:0xcf3a2c,isaure:0x2a5f9e,aubin:0xb52a2a,basile:0x2f8f6a,garde1:0x24407e,garde2:0xd9a02c,perrine:0xd9622e,aubry:0xd8c49a,colas:0xd9741e,thibaud:0xc98a24,martin:0x7a5230,mahaut:0xd05a86,florimond:0x8a4a9e,ysee:0x1f2f66,tibere:0x2c2a33,nine:0x2f97a8,bertrande:0x5a7488,anselme:0xc99a2a,clarisse:0xd8b422,lison:0xe07a2c,guilhem:0xa8762a,pernelle:0xd46a26,safiya:0xdc9322,goulven:0x2f7391,rozenn:0xd03a26,yann:0x3a6fb0,maelle:0x1f2f55,brune:0x6e1f2c,ondine:0xa82a4e,groslouis:0x5e3a28,sibylle:0x2f8078,ville:0xa8241e,personne:0x9c1712},papiers12={parchemin:0xf6e6c2,sac:0xe2c490,copeau:0xe6bd83,marin:0xeadfc2,cahier:0xfaf0d8}
const courrier12={on:typeof setTimeout==='function',max:3,etat:null,affection:4}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,P=plis12
 const neuf=()=>({v:1,l:{},k:1,j:0,q:0,g:{},d:[],p:[]}),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a
 C.lire=s=>{const o=neuf();if(!s||typeof s!=='object'||Array.isArray(s))return o
  for(const [id,l] of Object.entries(s.l&&typeof s.l==='object'?s.l:{})){const q=P[id];if(!q||!l||typeof l!=='object')continue;const n=(q.pas||[]).length,m={e:entier(l.e,0,3),s:entier(l.s,0,n),n:entier(l.n,0,99),j:entier(l.j,0,1e6),q:entier(l.q,0,9999)};if(m.e===2&&m.s>=n)m.e=n?3:1;if(m.e===3)m.s=n;if(Array.isArray(l.v))m.v=l.v.filter(v=>Number.isInteger(v)&&v>=0&&v<120).slice(0,60);if(q.rep&&Number.isInteger(l.r)&&l.r>=0&&l.r<q.rep.length)m.r=l.r;o.l[id]=m}
  o.k=entier(s.k,0,4);o.j=entier(s.j,0,1e6);o.q=entier(s.q,0,9999);for(const [id,g] of Object.entries(s.g&&typeof s.g==='object'?s.g:{}))if(liens12[id]&&g&&typeof g==='object')o.g[id]={o:entier(g.o,0,1e6),n:entier(g.n,0,999),t:entier(g.t,0,1),u:entier(g.u,0,1),c:entier(g.c,0,1),d:entier(g.d,0,1e6)}
  const L=v=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&dons12[k]))]:[];o.d=L(s.d);o.p=L(s.p);return o}
 C.etat=C.lire(keep.get('courrier',null));partie.volet('courrier',v=>{C.etat=C.lire(v);fermer();refaire()},()=>C.etat)
 const garder=C.garder=()=>keep.set('courrier',C.etat)
 const dort=C.dort=()=>!C.on||partie.courante==='visite'||typeof recit==='object'&&recit.on&&!recit.etat?.clef
 C.finie=id=>C.etat.l[id]?.e===3;C.reponse=id=>C.etat.l[id]?.r;C.lue=id=>(C.etat.l[id]?.e||0)>0
 const boite=C.boite=()=>suite12.filter(id=>C.etat.l[id]?.e===0),ouverts=C.ouverts=()=>suite12.filter(id=>C.etat.l[id]?.e===2),pas=C.pas=id=>C.etat.l[id]?.e===2?P[id].pas[C.etat.l[id].s]:null
 const texte=C.texte=(v,...q)=>typeof v==='function'?v(C,...q):v||''
 const aimer=C.aimer=(id,n)=>{if(!liens12[id])return;const m=memoire7(id),k=C.coeurs?.(id);m.a=min(60,m.a+n);garde7();C.palier?.(id,k)}
 const lues=C.lues=()=>suite12.filter(C.lue).sort((p,q)=>(C.etat.l[q].q||0)-(C.etat.l[p].q||0));C.rangees=()=>lues().map(id=>({papier:papiers12[P[id].papier]||0xf6e6c2,cire:cires12[P[id].de]||0x9c1712}))
 const accorder=C.accorder=()=>{if(typeof calendrier12!=='object')return;let neuve=false;for(const id of suite12){const i=P[id].calendrier;if(i===undefined)continue;const n=calendrier12.portes.findIndex(([g,,v])=>g==='mot'&&v===i),la=n>=0&&n<calendrier12.ouvertes;if(la&&!C.etat.l[id]){poster(id);C.etat.l[id].e=3;neuve=true}else if(!la&&C.etat.l[id]){delete C.etat.l[id];neuve=true}}if(neuve){garder();afficher()}}
 const terreau12=o=>typeof potager12==='object'||!(o.pas||[]).some(p=>p.seme||p.arrose||p.cueille||p.bonjour),marmite12=o=>typeof fourneaux12==='object'||!(o.pas||[]).some(p=>p.cuisine)
 const peut=id=>{const o=P[id];return !C.etat.l[id]&&!o.avec&&terreau12(o)&&marmite12(o)&&[].concat(o.apres||[]).every(C.finie)&&(!o.si||!!o.si(C))}
 const suivante=C.suivante=()=>{if(boite().length>=C.max||ouverts().length>=4)return null;const der=suite12.filter(id=>C.etat.l[id]).sort((p,q)=>C.etat.l[q].q-C.etat.l[p].q)[0],inv=suite12.find(id=>P[id].invitation&&peut(id)),autre=suite12.find(id=>!P[id].invitation&&peut(id));return inv&&(!autre||!P[der]?.invitation)?inv:autre||null}
 const poster=id=>{C.etat.l[id]={e:0,s:0,n:0,j:jour7(),q:++C.etat.q}}
 C.envoyer=id=>{if(!P[id]||C.etat.l[id])return false;poster(id);for(const q of suite12)if(P[q].avec===id&&!C.etat.l[q])poster(q);C.etat.k=max(0,C.etat.k-1);garder();dire12=true;afficher();return true}
 let dire12=false
 const elan=(n=1)=>{C.etat.k=min(3,C.etat.k+n);garder()}
 listeners.push((name,e)=>{
  if(name==='end'&&!dort()){elan();if(!roam.active&&C.etat.k>0){const id=suivante();if(id)C.envoyer(id)}}
  else if(name==='town'&&e.open){attente=3.2;arrivee=boite().length?1.6:0;semer();afficher()}
  else if(name==='room'){if(e.k==='logis'&&C.etat.p.length)later(installer,700)}
  else if(name==='calendrier'||name==='partie'||name==='ready')accorder()
 })
 const nomDe=id=>typeof personne==='function'&&personne(id)?.name||'',but=C.but=id=>{const p=pas(id),l=C.etat.l[id];if(!p)return '';return texte(p.manque&&!pret(p)?p.manque:p.but)+(p.salue||p.n>1||p.gagne>1||p.peche>1?' · '+(l.n||0)+' sur '+(p.salue||p.n||p.gagne||p.peche):'')}
 const pains12=['miche','bretzel','brioche','tourte','tarte','epices','bonhomme12'],besoin=p=>p.miette?pains12:p.apporte||null,tenu=p=>besoin(p)?.find(k=>bag[k]>0),pret=p=>!besoin(p)||!!tenu(p)
 const prendre=k=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}
 const avancer=C.avancer=id=>{const l=C.etat.l[id],o=P[id];if(!l||l.e!==2)return;l.s++;l.n=0;delete l.v;if(l.s>=o.pas.length){finir(id);return}garder();semer();afficher();say(but(id),3.4);tone(523,659,.16,'triangle',.06)}
 const finir=id=>{const l=C.etat.l[id],o=P[id];l.e=3;l.s=(o.pas||[]).length;elan();aimer(o.de,C.affection);garder();semer();afficher();signal('courrier',{id,finie:true});a.cheerful=2.4;if(o.don)C.donner(o.don)}
 const compter=(quoi,n=1,tag)=>{if(dort())return;for(const id of ouverts()){const p=pas(id),l=C.etat.l[id],voulu=p[{wave:'salue',fish:'peche',win:'gagne',quintain:'quintaine'}[quoi]];if(!voulu)continue
   if(quoi==='quintain'){if(n>=voulu)avancer(id);return}if(tag!==undefined){const i=folk.findIndex(q=>q.id===tag);if(i<0||l.v?.includes(i))continue;(l.v??=[]).push(i)}
   l.n=(l.n||0)+1;if(l.n>=voulu)avancer(id);else{garder();say(but(id),2.2)}return}}
 {const avant=tally;tally=(quoi,n=1,tag)=>{avant(quoi,n,tag);compter(quoi,n,tag)}}
 C.noter=(quoi,k,n=1)=>{if(dort())return false;for(const id of ouverts()){const p=pas(id),v=p[quoi],l=C.etat.l[id];if(!v||v!==1&&v!==k&&!(Array.isArray(v)&&v.includes(k)))continue;l.n=(l.n||0)+n;if(l.n>=(p.n||1))avancer(id);else{garder();say(but(id),2.2)}return true}return false}
 const porteDe=k=>{const F=foyers[k];if(F){const p=F.at(F.u,F.ou[0]==='descente'?-1.75:-1.0);return {name:F.nom,x:p.x,z:p.z,reach:1.5}}const d=doors.find(d=>d.id===k);return d&&{name:d.name,x:d.x,z:d.z,reach:1.5}}
 C.porteDe=porteDe;const lieuDe=C.lieuDe=id=>{const n=personne(id);if(!n)return null;if(n.absent||n.jour?.dedans)return porteDe(foyerDe(id));if(n.x<-60){const r=Object.values(rooms).find(r=>inside(r,n.x,n.z,.6)),d=r&&doors.find(d=>d.id===r.k&&!d.inside);if(d)return {name:n.name,x:d.x,z:d.z,reach:1.6}}return {name:n.name,reach:2.6,get x(){return n.x},get z(){return n.z}}}
 const ou=C.ou=id=>{const p=pas(id);if(!p)return null;if(p.miette)return pret(p)?porte12:porteDe('boulangerie');if(p.apporte&&!pret(p))return porteDe(p.chez||'boulangerie');if(p.chez)return porteDe(foyerDe(p.parle));if(p.parle||p.a)return lieuDe(p.parle||p.a);if((p.seme||p.arrose||p.cueille||p.bonjour)&&typeof potager12==='object')return potager12.ou(p);if(p.cuisine&&typeof fourneaux12==='object')return fourneaux12.ou(p);if(p.va)return {name:texte(p.but),x:p.va[0],z:p.va[1],reach:p.va[2]||1.6};if(p.trouve){const o=trouves.find(o=>o.id===id);return o&&{name:texte(p.but),x:o.x,z:o.z,reach:1}}const d=doors.find(d=>d.id===(p.peche?'peche':p.quintaine?'quintaine':''));return d?{name:d.name,x:d.x,z:d.z,reach:1.4}:p.ou?.()||null}
 const guider=C.guider=id=>{const o=ou(id),p=pas(id);if(!o){if(p)say(but(id),3);return false}if(roomNow&&(p.parle||p.a)){const n=personne(p.parle||p.a);if(n&&!n.absent&&inside(roomNow,n.x,n.z,.6)){say(n.name+' est ici',2);return true}}guideTo(o);return true}
 const lireScene=C.lireScene=src=>{const L=[];for(let l of texte(src).split('\n')){l=l.trim();if(!l)continue;if(l[0]==='>'){const i=l.indexOf('|');L.at(-1)?.r.push([l.slice(1,i<0?undefined:i).trim(),i<0?'':l.slice(i+1).trim()])}else L.push({t:l,r:[]})}return L}
 const conte=(qui,s,o,vue)=>{speak(qui||'',s,o);if(speech&&vue)Object.assign(speech,vue());if(dom){$('#talk').classList?.toggle?.('conteur9',!qui);gestes7($('#talkText'),s);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}}
 C.scene=(n,src,fin,{qui='',vue=null,mot='Merci'}={})=>{const L=lireScene(src);let i=0;const parle=(s,o)=>n?dit7(n,dore7(s),o):conte(qui,dore7(s),o,vue),suite=()=>{const q=L[i++];if(!q){hush();fin?.();return}const der=i>=L.length;parle(q.t,q.r.length?q.r.map(([r,v],k)=>[dore7(r),()=>{C.dit=k;v?parle(v,[[der?mot:'Suite',suite]]):suite()}]):[[der?mot:'Suite',suite]])};suite()}
 const attend=C.attend=id=>{if(dort())return null;for(const q of ouverts()){const p=pas(q);if((p.parle||p.a)===id&&(!p.chez||C.chezLui?.(personne(id))))return [q,p]}return null}
 {const avant=talk;talk=n=>{const q=attend(n.id);if(!q){avant(n);return}const [id,p]=q;n.hop=.5;n.wave=.7;if(n.cause)finit(n.cause)
  if(p.apporte){const k=tenu(p);if(!k){if(n.faim12===id){avant(n);return}n.faim12=id;dit7(n,texte(p.faim)||'\u2026',[['J\u2019y vais',()=>guider(id)],['Parler d\u2019autre chose',()=>avant(n)]]);return}
   C.scene(n,p.dit,()=>{prendre(k);avancer(id)});return}
  const clore=assis=>{p.fin?.(assis===true);avancer(id)};if(!(p.table&&C.tablee?.(n,p.dit,clore)))C.scene(n,p.dit,()=>clore())}}
 const boutiques12={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'}
 {const avant=findAction;findAction=()=>{avant();if(!nearShop||pastime||dort())return;for(const id of ouverts()){const q=pas(id),k=q.parle||q.a;if(!k||boutiques12[k]!==nearShop.id)continue;const n=personne(k);if(n&&!n.absent&&n.close<4.2){nearShop=null;talkTo=n;return}}}}
 C.donner=(k,mot)=>{const G=dons12[k];if(!G||C.etat.d.includes(k))return false;C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1;garder();nidSave();coinSound();cheer(.5);if(dom&&roam.active)later(()=>montrer(k,mot),380);return true}
 const installer=()=>{if(roomNow!==rooms.logis||pastime||sheet||!den){if(C.etat.p.length&&roomNow===rooms.logis)later(installer,900);return}const r=nidR,L=[];nidR=home;for(const k of C.etat.p.splice(0)){if(!(nid.stock[k]>0))continue;const o=nidTake(k);if(o)L.push(dons12[k].name)}nidR=r;garder();if(L.length){say((L.length>1?L.length+' cadeaux sont en place':L[0]+' est en place')+' chez toi',3.2);tone(659,988,.2,'triangle',.06)}}
 const montrer=(k,mot)=>{if(ouvert||!dom)return;const G=dons12[k];ecran('cadeau12',G.name);const boite=make('div','don12'),photo=nidPic(k);boite.append(make('small','','Pour toi'),photo,make('strong','',G.name),make('p','',mot||G.mot));vue.append(boite);actes([['Le mettre chez moi',()=>{if(!C.etat.p.includes(k))C.etat.p.push(k);garder();fermer();if(roomNow===rooms.logis)installer();else say('Il t\u2019attend chez toi, en place',2.8)}],['Le garder pour plus tard',()=>{fermer();say('Dans « Aménager », au rayon « À toi »',3)}]]);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06)}

 C.montrerSouvenir=(id,titre)=>{if(ouvert||!dom||pastime)return;ecran('cadeau12',titre);const e=make('div','don12');e.append(make('small','','De la part de '+nomDe(id)),R.software?make('i','meuble'):still('souvenir12',id),make('strong','',titre),make('p','','Il a sa place sur l\u2019étagère aux souvenirs, chez toi.'));vue.append(e);actes([['Le garder',fermer]])}

 const phi=-.84,U=-.42,Z=-.60,pied=devant(phi,U,Z),pose9=devant(phi,U+.32,Z-.80),porte12={id:'boite12',facing:phi,reach:.76,x:pose9.x,z:pose9.z,get sol(){},set sol(v){},get name(){const p=miette();return p&&pret(pas(p))?'Donner une miette à Gustave':boite().length?'Ouvrir ta boîte aux lettres':'Ta boîte aux lettres'},open(){if(partie.courante==='visite'){say('On ne lit pas le courrier des autres',2.6);return}relever()}}
 const miette=()=>ouverts().find(id=>pas(id).miette)
 doors.push(porte12);post(pied.x,pied.z,.2);C.porte=porte12;C.pied=pied
 const FAITE=1.465,mat={box:null}
 const chantier12=()=>{const M=new Mason(),r=dice(612),bleu=0x2b5674,blanc=0xf3e6c8,bois=0x7a5236,ferraille=0xd9a441
  M.at(pied.x,0,pied.z,phi,()=>{
   M.box(0,.04,0,.36,.12,.34,0xb7a688,2,{fade:.7,soft:.2});for(const [x,z,q] of [[-.17,-.13,.10],[.18,-.09,.085],[-.10,.16,.09],[.15,.15,.10]])futaie.touffe(M,x,.02,z,q,{graine:floor(x*90)+71,n:5,nf:x>0?3:0,fleurs:x>0?[0xffffff]:null,c:0x6f9f45})
   M.at(0,0,0,0,()=>{
    M.box(0,.54,0,.105,1.0,.105,bois,3,{fade:.72});for(const s of [-1,1])M.box(s*.092,.90,0,.05,.26,.07,bois,3,{rz:s*.72});M.box(0,1.01,0,.50,.045,.40,bois,3)
    M.box(0,1.165,.0,.42,.27,.33,bleu,11,{fade:.86});for(const s of [-1,1])for(const f of [-1,1])M.box(s*.205,1.165,f*.162,.036,.28,.036,blanc,3)
    for(const f of [-1,1]){const A=[-.21,1.295],B=[.21,1.295],D=[0,1.435],z=f*.158;craft.face?craft.face(M,[[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],[0,0,f],bleu,11):M.sheet([[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],bleu,11)}
    for(const s of [-1,1])for(let j=0;j<4;j++)for(let i=0;i<4;i++)M.at(s*(.262-j*.066),1.287+j*.0425+.004*((i+j)%2),-.158+i*.105+(j%2)*.012,0,()=>M.box(0,0,0,.088,.013,.101,mixColor(pick([0x9a4a3a,0xa8543f,0x8a4032],i*3+j*5+s),0x5a2a20,r(0,.2)),3,{soft:.3}),{rz:-s*.585})
    M.box(0,1.452,0,.052,.026,.44,0x6a3226,3,{soft:.4});for(const f of [-1,1])for(const s of [-1,1])M.box(s*.128,1.372,f*.222,.300,.030,.018,blanc,3,{rz:-s*.585})
    M.box(0,1.145,-.170,.315,.205,.014,mixColor(bleu,0xffffff,.13),11);for(const [x,y,w,h] of [[0,1.252,.33,.018],[0,1.038,.33,.018],[-.158,1.145,.018,.23],[.158,1.145,.018,.23]])M.box(x,y,-.176,w,h,.014,blanc,3)
    M.box(0,1.222,-.180,.205,.034,.010,ferraille,0);M.box(0,1.222,-.186,.165,.013,.006,0x140c0a,0);M.box(.0,1.120,-.180,.128,.084,.006,0xfaf0d6,0);for(const s of [-1,1])M.box(s*.031,1.140,-.1845,.074,.006,.003,0xb09870,0,{rz:-s*.56});M.ball(0,1.122,-.186,.015,.015,.007,0xb3231c,0,9);M.ball(-.128,1.140,-.186,.012,.012,.012,ferraille,0,8)
    for(const y of [1.215,1.075])M.box(.155,y,-.184,.030,.034,.008,0x34313f,0)
    M.box(-.268,1.10,-.02,.115,.026,.030,0x34313f,0);M.box(-.216,1.10,-.02,.014,.085,.060,0x34313f,0);M.box(0,.60,-.115,.26,.020,.17,bois,3);for(const s of [-1,1])M.box(s*.10,.555,-.085,.022,.085,.10,bois,3,{rx:.5})
   },{rz:.040,rx:-.012})})
  const m=M.build(town);m.userData.boite12=true;return m}
 let drapeau=null,leve=0,leveBut=0,bati=false,fac=null
 const quartier0=quarter;quarter='ouest';works.push(()=>{if(bati)return;bati=true;mat.box=chantier12()
  const M=new Mason();M.cyl(0,.19,0,.012,.011,.40,0x5a3a26,3,6);M.ball(0,.402,0,.019,.019,.019,brass,0,8);M.ball(0,0,0,.022,.022,.026,0x34313f,0,8);M.sheet([[-.010,.388,-.004],[-.010,.232,-.004],[-.130,.238,-.010,.004],[-.205,.226,-.004,.008],[-.158,.310,-.010,.006],[-.222,.392,-.004,.009],[-.110,.380,-.010,.004]],0xd12f24,9);M.lathe(-.070,.310,-.010,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:-PI/2});M.lathe(-.070,.310,-.002,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:PI/2})
  const p=pied,g=group(town,p.x,0,p.z);g.rotation.y=phi;const k=group(g,0,0,0);k.rotation.z=.040;drapeau=group(k,-.322,1.10,-.02);M.build(drapeau);g.userData.q='ouest'});quarter=quartier0
 const E12=1.26,perche=(()=>{const c=cos(phi),s=sin(phi),o=[-.056,FAITE,.03];return [pied.x+o[0]*c+o[2]*s,o[1],pied.z-o[0]*s+o[2]*c]})()
 const naitre=()=>{if(fac||!nuee||!builtTown)return fac;const n=nuee.geometry,g=new T.BufferGeometry();for(const k of ['position','normal','pl','replie','aile'])g.setAttribute(k,n.attributes[k]);g.setIndex(n.index);const brosse=k=>{const b=new T.InstancedBufferAttribute(new Float32Array(4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b},A=brosse('vol'),B=brosse('geste9'),D=brosse('pas9'),m=new T.InstancedMesh(g,nuee.material,1);D.setXYZW(0,0,.4,0,0);m.frustumCulled=false;town.add(m)
  const corps=new T.Group(),tete=new T.Group();corps.matrixAutoUpdate=tete.matrixAutoUpdate=false;town.add(corps);corps.add(tete)
  const cuir=0x7a4524,sangles=[1,0].map(pliees=>{const S=new Mason(),n=46,peau=plumage.peau,croix=(A,B)=>[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],moins=(A,B)=>A.map((v,k)=>v-B[k]),unit=A=>{const l=hypot(...A)||1;return A.map(v=>v/l)},lis=(a,b,x)=>ease(clamp((x-a)/(b-a)))
   const L=Array.from({length:n+1},(_,i)=>{const h=i*tau/n,u=.425+.125*sin(h)-.075*cos(h),p=peau(u,h),c=plumage.fil(u);let N=unit(croix(moins(peau(u+.012,h),p),moins(peau(u,h+.05),p)));if(N[0]*p[0]+N[1]*(p[1]-c[1])+N[2]*(p[2]-c[0])<0)N=N.map(v=>-v);const e=.0012+(pliees?.0118*lis(-.088,-.056,p[2])*lis(.174,.158,p[1])*lis(.066,.080,p[1])*lis(.018,.036,abs(p[0])):0);return {p:p.map((v,k)=>v+N[k]*e),N}})
   S.color(cuir);const q=S.n;L.forEach((o,i)=>{const t9=unit(moins(L[(i+1)%n].p,L[(i+n-1)%n].p)),b=unit(croix(o.N,t9));o.t=t9;o.b=b;for(const [x,y,nx,ny,k] of [[-.0054,-.0010,-1,.1,.70],[-.0046,.0026,-.45,1,.96],[0,.0030,0,1,1.16],[.0046,.0026,.45,1,.96],[.0054,-.0010,1,.1,.70]])S.vert(...o.p.map((v,j)=>v+b[j]*x+o.N[j]*y),...[0,1,2].map(j=>b[j]*nx+o.N[j]*ny),i*.02,x,0,0,0,k)});for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a9=q+i*5+j,A=[a9,a9+1,a9+6,a9+5],P=k=>[S.P[k*3],S.P[k*3+1],S.P[k*3+2]],w=croix(moins(P(A[1]),P(A[0])),moins(P(A[3]),P(A[0])));w[0]*S.N[A[0]*3]+w[1]*S.N[A[0]*3+1]+w[2]*S.N[A[0]*3+2]>0?S.quad(...A):S.quad(A[3],A[2],A[1],A[0])}
   for(let i=0;i<n;i+=1)for(const f of [-1,1]){const o=L[i];S.ball(...o.p.map((v,j)=>v+o.b[j]*f*.0036+o.N[j]*.0029),.0009,.0008,.0009,0xe2bd86,0,4)}
   {const o=L[Math.round(n*.50)],c=(x,y)=>o.p.map((v,j)=>v+o.b[j]*x+o.t[j]*y+o.N[j]*.0042);S.strand([c(-.0080,-.0062),c(.0080,-.0062),c(.0080,.0062),c(-.0080,.0062),c(-.0080,-.0062)],()=>.0013,brass,0,5);S.strand([c(0,-.0064),c(0,.0058)],()=>.0011,brass,0,4)}
   S.at(-.0838,.0790,.006,0,()=>{S.box(0,0,0,.027,.050,.074,cuir,0,{soft:.5});S.box(-.0150,.0085,0,.0048,.036,.079,0x99602f,0,{soft:.45});S.box(-.002,.0262,0,.030,.0046,.079,0x99602f,0,{soft:.45});S.lathe(-.0172,-.0065,0,[[0,0],[.0062,.0004],[.0056,.0022],[.0024,.0034],[0,.0036]],brass,0,10,{rz:PI/2});for(const f of [-1,1]){S.box(-.0158,-.004,f*.0245,.0052,.013,.0085,mixColor(cuir,0x140a04,.35),0,{soft:.3});for(let k=0;k<5;k++)S.ball(-.0176,.022-k*.0068,f*.0362,.0008,.0011,.0011,0xe2bd86,0,4)}S.box(.0015,.0330,.010,.0030,.022,.040,0xfaf0d6,0,{rx:.12});S.box(.0050,.0315,-.012,.0030,.020,.036,0xbfd4e8,0,{rx:-.16})},{rz:.42,ry:.06})
   return S.build(corps,{cast:false})})
  const K=new Mason();K.lathe(0,.2505,-.146,[[.0305,0],[.0345,.0055],[.0400,.0150],[.0370,.0215],[0,.0265]],0x24407e,0,14,{rx:-.10});K.lathe(0,.2500,-.146,[[.0318,0],[.0326,.0035],[.0318,.0070]],0xb52a2a,0,14,{rx:-.10});K.box(0,.2505,-.184,.050,.0040,.026,0x15161e,0,{soft:.5,rx:.20});K.ball(0,.2640,-.1845,.0060,.0060,.0030,brass,0,7);K.build(tete,{cast:false})
  const pli=group(tete,0,.2170,-.1950),L=new Mason();L.at(0,.0055,0,0,()=>{L.box(.041,-.026,0,.088,.056,.0026,0xfaf0d6,0,{soft:.2});for(const f of [-1,1]){for(const s of [-1,1])L.box(.041+s*.0215,-.0150,f*.0017,.0515,.0014,.0010,0xb09870,0,{rz:-s*.50});L.lathe(.041,-.0270,f*.0012,[[0,0],[.0088,.0002],[.0094,.0014],[.0070,.0026],[.0052,.0022],[0,.0024]],0xb3231c,0,12,{rx:f*PI/2});L.box(.041,-.0525,f*.0016,.084,.0008,.0006,0xd8c8a4,0)}},{rz:-.86});L.build(pli,{cast:false});pli.rotation.order='YXZ';pli.rotation.set(.05,.62,0)
  return fac={m,A,B,corps,tete,pli,sangles,etat:'absent',x:0,y:0,z:0,h:0,p:null,u:0,T:1,f:0,ph:0,amp:0,diedre:0,incl:0,roul:0,cou:[0,0,0,0],oeil:0,guet:0,mime:'',mt:0,t:0}}
 C.facteur=()=>fac
 const versPlace=atan2(perche[0]-square.x,perche[2]-square.z)
 const venir=(vite=false)=>{const q=naitre();if(!q||q.etat==='pose'||q.etat==='vole')return;if(vite){Object.assign(q,{etat:'pose',x:perche[0],y:perche[1],z:perche[2],h:versPlace,f:0,amp:0,t:0});q.pli.visible=false;return}
  const D9=(u,y,z)=>{const p=devant(phi,U+u,Z+z);return [p.x,y,p.z]};q.etat='vole';q.u=0;q.T=4.4;q.p=[D9(12,9.6,-10),D9(6.4,7.6,-6.4),D9(1.9,3.7,-3.4),perche];q.f=1;q.x=q.p[0][0];q.y=q.p[0][1];q.z=q.p[0][2];q.h=atan2(q.x-perche[0],q.z-perche[2]);q.pli.visible=true;foley(1500,2600,.22,.03)}
 const partir12=()=>{const q=fac;if(!q||q.etat!=='pose')return;q.etat='part';q.u=0;q.T=3.8;{const D9=(u,y,z)=>{const p=devant(phi,U+u,Z+z);return [p.x,y,p.z]};q.p=[[q.x,q.y,q.z],D9(1.8,3.9,-2.8),D9(6.6,8.2,-7),D9(13,12,-13)]}q.pli.visible=false;foley(1500,2600,.22,.04);foley(900,1700,.12,.03)}
 const roucoule=()=>{tone(330,294,.20,'sine',.035);later(()=>tone(349,277,.34,'sine',.03),210)}
 const m4=new T.Matrix4(),m5=new T.Matrix4(),mt=new T.Matrix4(),o12=new T.Object3D();o12.rotation.order='YXZ'
 const pivot=(M,rot,x,y,z)=>M.premultiply(mt.makeTranslation(-x,-y,-z)).premultiply(rot).premultiply(mt.makeTranslation(x,y,z))
 const voler=d=>{const q=fac;if(!q)return;const w14=toWorld(q.x,q.z),vu=q.etat!=='absent'&&!roomNow&&hypot(here.x-q.x,here.z-q.z)<62&&oeil14.voit(w14.x,q.y+.2,w14.z,.8);q.m.visible=q.corps.visible=vu;if(q.etat==='absent')return
  if(q.etat==='vole'||q.etat==='part'){
   q.u=min(1,q.u+d/q.T*(q.u>.84&&q.etat==='vole'?.62:1.05));const x=courbe(q.p,q.u,0),y=courbe(q.p,q.u,1),z=courbe(q.p,q.u,2),vx=x-q.x,vz=z-q.z,vy=(y-q.y)/max(d,.001),t0=angleDiff(atan2(-vx,-vz),q.h);if(hypot(vx,vz)>1e-4)q.h+=t0*min(1,d*7);q.x=x;q.y=y;q.z=z
   const monte=q.etat==='part'&&q.u<.45,freine=q.etat==='vole'&&q.u>.76,plane=!monte&&!freine&&sin(q.u*15)>-.1;q.f+=(1-q.f)*min(1,d*13);q.ph+=d*(monte?62:freine?52:plane?14:42);q.amp+=((monte?.95:freine?.8:plane?.07:.62)-q.amp)*min(1,d*9);q.diedre+=((plane?.2:.1)-q.diedre)*min(1,d*6);q.incl+=((monte?.5:freine?.6:-.06-.03*clamp(vy,-3,2))-q.incl)*min(1,d*7);q.roul+=(clamp(-t0*2.4,-.7,.7)*(freine?.2:1)-q.roul)*min(1,d*5)
   if(q.u>=1){if(q.etat==='part'){q.etat='absent';return}q.etat='pose';q.t=0;q.x=perche[0];q.y=perche[1];q.z=perche[2];later(()=>{if(q.etat==='pose'){q.pli.visible=false;roucoule();foley(320,180,.12,.10)}},650)}}
  else{q.t+=d;q.f+=(0-q.f)*min(1,d*6.5);q.amp+=(0-q.amp)*min(1,d*9);q.diedre*=1-min(1,d*8);q.incl+=(0-q.incl)*min(1,d*8);q.roul*=1-min(1,d*8);q.ph+=d*20*q.f;q.h+=angleDiff(versPlace,q.h)*min(1,d*4);q.mt+=d
   const L=hypot(here.x-q.x,here.z-q.z);if((q.guet-=d)<0){q.guet=.6+rand()*1.6;q.mime=L<3.2?'regarde':rand()<.16?'lisse':rand()<.2?'gonfle':'';q.mt=0;q.sens=rand()<.5?-1:1;q.oeil=(rand()-.5)*1.7}
   const vers=q.mime==='regarde'?clamp(angleDiff(atan2(q.x-here.x,q.z-here.z),q.h),-1.3,1.3):q.oeil,v=q.mime==='lisse'?[0,.85+.12*sin(q.mt*17),2.4*q.sens,0]:q.mime==='gonfle'?[0,.18+.12*sin(q.mt*7),0,1]:[0,q.mime==='regarde'&&L<1.7?.42:0,vers,0];for(let i=0;i<4;i++)q.cou[i]+=(v[i]-q.cou[i])*min(1,d*(i===1?18:i===3?6:10));if(boite().length===0&&!miette()&&q.t>2.2&&!ouvert&&!speech&&!arrivee)partir12()}
  if(!vu)return
  o12.position.set(q.x,q.y,q.z);o12.rotation.set(q.incl,q.h,q.roul);o12.scale.setScalar(E12);o12.updateMatrix();q.m.setMatrixAt(0,o12.matrix);q.m.instanceMatrix.needsUpdate=true;q.A.setXYZW(0,q.f,q.ph%tau,q.amp,q.diedre);q.B.setXYZW(0,...q.cou);q.A.needsUpdate=q.B.needsUpdate=true;q.corps.matrix.copy(o12.matrix);q.corps.matrixWorldNeedsUpdate=true;q.sangles[0].visible=q.f<.5;q.sangles[1].visible=q.f>=.5;if(q.pli.visible)q.pli.rotation.set((.30+.10*sin(t*15))*q.f+.05*sin(t*2.1),.62+.10*sin(t*9)*q.f,.10*sin(t*2.7)+.12*sin(t*13)*q.f)
  const G=q.cou,y=clamp(G[2],-1,1);m4.identity();pivot(m4,m5.makeRotationY(y),0,0,-.122);pivot(m4,m5.makeRotationX(-G[1]*.45),0,.196,-.118);pivot(m4,m5.makeRotationX(-G[1]*.55),0,.140,-.078);pivot(m4,m5.makeRotationY(G[2]-y),0,0,-.070);m4.premultiply(mt.makeTranslation(0,0,-G[0]));q.tete.matrix.copy(m4)}
 const charges={
  lettre:M=>{M.box(0,-.07,0,.012,.15,.22,0xfaf0d6,0,{soft:.2});M.ball(.008,-.07,0,.006,.022,.022,0xb3231c,0,8)},
  ruban:M=>{M.box(0,-.135,0,.19,.13,.24,0xe9d3a4,0,{soft:.2});M.box(0,-.135,0,.197,.137,.034,0x2f8a4a,9);M.box(0,-.135,0,.034,.137,.247,0x2f8a4a,9);for(const s of [-1,1])M.ball(s*.036,-.054,0,.040,.020,.020,0x2f8a4a,9,8,{rz:s*.5});M.strand([[0,-.055,0],[0,-.01,0]],()=>.006,0x2f8a4a,9,4)},
  poisson:M=>craft.fish(M,0,-.20,0,0,.36,0x6f9fb8,{rz:PI/2}),
  tournesols:M=>{for(const [x,z,h,r] of [[-.05,.02,.5,.10],[.05,.0,-.4,-.12],[0,-.05,0,.02]])M.at(x,.02,z,h,()=>cueilli12.tournesol(M),{s:.92,rz:r})},
  oeufs:M=>{M.strand([[0,-.215,-.150],[0,-.120,-.146],[0,-.040,-.088],[0,-.012,0],[0,-.040,.088],[0,-.120,.146],[0,-.215,.150]],()=>.0095,0xb98a4c,3,8);craft.basket(M,0,-.34,0,dice(4),(x,y,z)=>{for(let i=0;i<9;i++)M.ball(x+.09*sin(i*2.4)*(i?1:0),y-.02,z+.09*cos(i*2.4)*(i?1:0),.06,.03,.06,0xe0c070,9,6);for(let i=0;i<3;i++)M.ball(x+.055*sin(i*2.1),y+.035,z+.055*cos(i*2.1),.038,.048,.038,[0xfaf0e0,0xf0dcc0,0xfaf0e0][i],0,9)})}}
 C.charges=charges
 let main12=null;const vMain=V(),porter=()=>{const id=dort()?null:ouverts().find(id=>charges[pas(id).porte]),k=id&&pas(id).porte,vu=!!k&&!a.ride&&!a.armed&&!(pastime&&['repas','peche','quintaine','nid'].includes(pastime.kind))&&a.root.visible;if(!k){C.tenu=null;if(main12)main12.g.visible=false;return}
  if(main12?.k!==k){if(main12){world.remove(main12.g);main12.g.traverse(o=>o.geometry?.dispose())}const g=group(world),M=new Mason();charges[k](M);M.build(g,{material:archerie12.matiere()});main12={k,g,b:0}}
  const g=main12.g;C.tenu=vu?k:null;g.visible=vu;if(!vu)return;const v=hypot(a.x-a.prevX,a.z-a.prevZ);main12.b=mix(main12.b,min(.35,v*4),.08);C.suivre()}
 C.suivre=()=>{const g=main12?.g;if(!g?.visible)return;g.position.copy(paumes27.place(a,0,vMain));g.position.y-=.05;g.rotation.set(main12.b*sin(t*8),a.h,main12.b*.3*sin(t*4+1))}
 const lieux12={oeuf:[[4.75,32.4],[-33.2,60.4],[33.4,71.6]]},trouves=[],formes12={oeuf(M,i){const al=dice(i+3);for(let k=0;k<34;k++){const h=k*2.4,r=al(.13,.21);M.strand([[r*sin(h),.02+al(0,.05),r*cos(h)],[r*1.05*sin(h+.5),.03+al(0,.05),r*1.05*cos(h+.5)],[r*sin(h+1),.02+al(0,.04),r*cos(h+1)]],()=>.007,pick([0xd9b76a,0xc9a04e,0xe6cc86],k),9,3)}M.lathe(0,.03,0,[[0,-.01],[.065,.01],[.098,.075],[.090,.14],[.055,.20],[0,.225]],0xfaf0e0,0,15,{rz:.16});for(let k=0;k<5;k++)M.ball(.09*sin(k*2.2),.10+.02*(k%3),.085*cos(k*2.2),.012,.014,.012,0xc9a884,0,5)}}
 C.lieux=lieux12;const semer=C.semer=()=>{for(const o of trouves)town.remove(o.g);trouves.length=0;if(dort()||!builtTown)return;for(const id of ouverts()){const p=pas(id),L=lieux12[p.trouve];if(!L)continue;L.forEach(([x,z],i)=>{if(C.etat.l[id].v?.includes(i))return;const g=group(town,x,ground(x,z),z),M=new Mason();formes12[p.trouve](M,i);M.build(g);ring(g,0,0,.42,.05,0xfff3d0,.05);trouves.push({id,i,x,z,g})})}}
 const ramasser=()=>{for(const o of [...trouves]){if(hypot(here.x-o.x,here.z-o.z)>1.1)continue;const l=C.etat.l[o.id],p=pas(o.id);town.remove(o.g);trouves.splice(trouves.indexOf(o),1);burst(a,a.h,'block');tone(1046,1568,.25,'triangle',.08);tone(1568,2093,.3,'sine',.05);a.cheerful=1.6;if(!l||!p)continue;(l.v??=[]).push(o.i);l.n=l.v.length;if(l.n>=p.n)avancer(o.id);else{garder();say(but(o.id),2.6)}return}}
 let parti=null;const arriver=()=>{for(const id of ouverts()){const p=pas(id);if(!p.va)continue;const [x,z,r=1.6]=p.va,L=hypot(here.x-x,here.z-z);if(parti===id){if(L>r+1.4)parti=null;continue}if(L>r)continue;if(a.ride)dismount(a);parti=id;goal=null;const w=toWorld(x,z);C.scene(null,p.dit,()=>{parti=null;avancer(id)},{qui:p.qui,vue:()=>({face:atan2(a.x-w.x,a.z-w.z)}),mot:p.mot||'Bien'});return}}
 let attente=3.2,arrivee=0,promenade=0
 const vivre=d=>{
  const non=dort();leveBut=!non&&boite().length?1:0;if(drapeau){const v=leveBut-leve;if(abs(v)>.002){const avant=leve;leve=clamp(leve+clamp(v,-1.7*d,1.7*d));if(avant<.5&&leve>=.5&&!roomNow&&hypot(here.x-pied.x,here.z-pied.z)<14)foley(1500,2100,.10,.06)}drapeau.rotation.x=mix(1.62,.0,ease(leve))+.03*sin(t*2.3)*leve}
  porter();if(non){if(fac)fac.m.visible=fac.corps.visible=false;return}
  if(arrivee>0&&!roomNow&&!veiled&&(arrivee-=d)<=0){arrivee=0;const pres=hypot(here.x-pied.x,here.z-pied.z)<34;venir(!pres);dire12=false}
  if(dire12&&!roomNow&&!veiled&&!speech&&!sheet&&!ouvert){dire12=false;venir();const L=boite();say(L.length>1?L.length+' lettres t\u2019attendent dans ta boîte':'Une lettre de '+(nomDe(P[L[0]]?.de)||'quelqu\u2019un')+' t\u2019attend dans ta boîte',3.6)}
  else if((boite().length||miette())&&(!fac||fac.etat==='absent')&&!arrivee&&!roomNow)venir(hypot(here.x-pied.x,here.z-pied.z)>34)
  voler(d);if(sheet||pastime||speech||veiled||ouvert||film12())return
  if(!roomNow){ramasser();if(speech)return;arriver();if(speech)return}
  if(C.etat.j!==jour7()){C.etat.j=jour7();elan()}if((promenade+=d)>150){promenade=0;elan()}
  if((attente-=d)<=0){attente=2.4;const id=C.etat.k>0?suivante():null;if(id)C.envoyer(id)}}
 const film12=()=>typeof recit==='object'&&recit.on&&!!recit.film?.()
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}C.vivre=vivre

 let ouvert=null,vue=null,pied12=null,boutonHaut=null,visee=false
 const ecran=(genre,titre)=>{clearInput();hush();if(!visee&&typeof manette==='object'){visee=true;manette.plans.unshift(()=>ouvert&&!ouvert.hidden?ouvert:null)}
  if(!ouvert){ouvert=make('div','');ouvert.id='pli12';ouvert.setAttribute('role','dialog');ouvert.setAttribute('aria-modal','true');vue=make('div','vue12c');ouvert.addEventListener?.('wheel',e=>e.stopPropagation(),{passive:true});pied12=make('div','actes12');ouvert.append(vue,pied12);document.body.append(ouvert)}
  ouvert.className=genre;ouvert.hidden=false;ouvert.setAttribute('aria-label',titre);vue.replaceChildren();pied12.replaceChildren();document.body.classList.add('pli12c');pastime={kind:'lettre',label:'',step(){},key(k){if(k==='leave')quitter();else pied12.firstChild?.click?.()},end(){fermer()}};hudKey='';return vue}
 const fermer=C.fermer=()=>{if(!ouvert)return;ouvert.remove();ouvert=null;document.body.classList.remove('pli12c');if(pastime?.kind==='lettre')pastime=null;hudKey=''}
 let retour=null;const quitter=()=>{const f=retour;retour=null;fermer();if(f)f()}
 const actes=(L,mise=true)=>{pied12.replaceChildren(...L.map(([l,fn],i)=>button(l,fn,i?'':'gold')));if(mise)pied12.firstChild?.focus?.({preventScroll:true})}
 if(dom)document.addEventListener('keydown',e=>{if(!ouvert)return;if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();quitter()}else if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.code)&&vue.classList.contains('long12c')){e.preventDefault();e.stopImmediatePropagation();vue.scrollBy?.({top:(/Down/.test(e.code)?1:-1)*(e.code[0]==='P'?.8*vue.clientHeight:56),behavior:'smooth'})}else if(['Enter','Space'].includes(e.code)&&!ouvert.contains(document.activeElement)){e.preventDefault();e.stopImmediatePropagation();pied12.firstChild?.click?.()||vue.querySelector('.cire12c')?.click?.()}},true)
 C.ecran=ecran;C.actes=(...q)=>actes(...q);C.vue=()=>vue
 const rangCire=Object.keys(cires12),cire12=C.cire=(id,tag='i')=>{const i=max(0,rangCire.indexOf(rangCire.includes(id)?id:'personne')),e=make(tag,'cire12c');e.style.backgroundPosition=(i%7)/6*100+'% '+floor(i/7)/5*100+'%';return e}
 const dansent={lison:[3.2,1.6],milo:[4.2,2.2],perrine:[2.0,1.2],garde2:[.8,1.8],pernelle:[.5,.5]}
 const ecrireLigne=(e,s,de)=>{const D=dansent[de];if(!D){e.append(s);return e}const r=dice(s.length*7+3);s.split(' ').forEach((m,i)=>{if(i)e.append(' ');const b=make('b','',m);b.style.cssText=`transform:rotate(${r(-D[0],D[0]).toFixed(1)}deg) translateY(${r(-D[1],D[1]).toFixed(1)}px)`;e.append(b)});return e}
 const fr12=C.fr=s=>String(s).replace(/ ([:;!?»])/g,' $1').replace(/« /g,'« '),dore12=s=>fr12(dore7(s))
 const patte='<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M13 21v-7M13 14 4 4M13 14V2M13 14l9-10"/></svg>'
 const feuille=id=>{const o=P[id],f=make('article','feuille12 p-'+(o.papier||'parchemin')+' m-'+o.de+(o.regle?' regle':'')+(o.nuit?' nuit':'')+(o.mordue?' mordue':'')+(o.seul?' seul':'')),c=make('div','corps12c')
  for(const [k,x,y,s=1,r=0] of o.taches||[]){const e=make('i','tache12 t-'+k);e.style.cssText=`left:${x}%;top:${y}%;--s:${s};--r:${r}deg`;f.append(e)}
  if(o.haut)f.append(ecrireLigne(make('h2',''),dore12(texte(o.haut)),o.de))
  for(const p of texte(o.t).split('\n\n').map(p=>p.trim()).filter(Boolean)){if(p.startsWith('- ')){const u=make('ul','');for(const l of p.split('\n')){const [x,n='']=l.replace(/^- /,'').split('|'),li=make('li','');li.append(make('span','',dore12(x)),make('em','',fr12(n)));u.append(li)}c.append(u)}else c.append(ecrireLigne(make('p',''),dore12(p),o.de))}
  f.append(c);const b=make('footer',''),g=make('div','');const s=ecrireLigne(make('p','signe12'),dore12(texte(o.sig)),o.de);g.append(s);if(o.poule){const q=make('span','pattes12');q.innerHTML=patte+patte;q.append(make('em','','et la Générale'));g.append(q)}
  if(o.ps)g.append(ecrireLigne(make('p','ps12'),(o.ps[0]==='('?'':'P.-S. : ')+dore12(texte(o.ps)),o.de));b.append(g);if(o.dessin&&encres12[o.dessin]){const d=make('div','dessin12c');d.innerHTML=encre12(o.dessin);b.append(d)}f.append(b);if(o.marge)f.append(make('p','marge12',fr12(o.marge)))
  const w=make('div','sceau12c');w.append(cire12(o.de),cire12(o.de));f.append(w);return f}
 const ajuster=()=>{const f=vue?.querySelector('.feuille12');if(!f)return;vue.classList.remove('long12c');const H=vue.clientHeight,L=vue.clientWidth,bas=innerHeight<=520,mini=bas?15.5:14.5;let t9=bas?18.5:min(26,max(19,L/24));for(let i=0;i<34;i++){f.style.setProperty('--t',t9+'px');if(f.scrollHeight<=H+1&&f.offsetHeight<=H+1)break;if(t9<=mini){vue.classList.add('long12c');vue.scrollTop=0;break}t9=max(mini,t9-.5)}}
 C.ajuster=ajuster;if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(ouvert)ajuster()})
 const lire12=id=>{const o=P[id],l=C.etat.l[id];if(l.e===0){l.e=o.pas?2:o.rep?1:3;aimer(o.de,1);if(!o.pas&&!o.rep){elan()}garder();semer();afficher();signal('courrier',{id,lue:true})}
  ouvert.className='lettre12c lue12';vue.replaceChildren();const f=feuille(id);vue.append(f);foley(2600,1400,.16,.05)
  const L=[],rest=boite();if(o.rep&&l.r===undefined)o.rep.forEach(([r],i)=>L.push([r,()=>repondre(id,i)]));else if(l.e===2){L.push([ou(id)?'J\u2019y vais':'C\u2019est noté',()=>{retour=null;fermer();if(!guider(id))say(but(id),3.4)}])}
  if(rest.length&&C.duTas&&!(o.rep&&l.r===undefined))L.push(['Lettre suivante',()=>{const n=boite()[0];if(n)C.ouvrir(n);else quitter()}]);if(!L.length||l.e===2||o.rep&&l.r===undefined)L.push([l.e===3||l.e===1&&l.r!==undefined?'Ranger la lettre':'Plus tard',quitter]);else if(rest.length)L.push(['Fermer',quitter]);actes(L);ajuster()}
 const repondre=(id,i)=>{const o=P[id],l=C.etat.l[id];l.r=i;l.e=3;aimer(o.de,2);elan();garder();afficher();signal('courrier',{id,reponse:i});roucoule();const s=o.rep[i][1];quitter();if(s){say(s.replace(/\*/g,''),4.2);if(fac?.etat==='pose'&&!boite().length)later(partir12,500)}}
 C.ouvrir=(id,{relire=false,retour:apres=null}={})=>{if(!dom||!C.etat.l[id])return false;if(sheet){closeSheet()}const o=P[id];ecran('lettre12c','Lettre de '+(nomDe(o.de)||'la ville'));retour=apres;if(relire||C.lue(id)){lire12(id);return true}
  const e=make('div','enveloppe12 p-'+(o.papier||'parchemin')+' m-'+o.de),ad=make('p','adresse12'),de=make('p','expe12');ad.append('Pour ',make('b','',o.a||prenom7()),make('small','',o.a?'troisième stalle, aux Lices':'la porte bleue, sur la place'));de.append(nomDe(o.de));const s=make('button','sceau12c');s.type='button';s.setAttribute('aria-label','Briser le cachet de '+nomDe(o.de));s.append(cire12(o.de),cire12(o.de));const pan=make('i','pan12');pan.append(make('i','rabat12'));e.append(make('i','dos12c'),pan,ad,de,s);vue.append(e);let fait=false
  const briser=()=>{if(fait||!ouvert)return;fait=true;e.classList.add('brise12');foley(900,240,.09,.22);foley(2400,900,.12,.08);tone(180,120,.05,'triangle',.05);later(()=>{if(ouvert?.contains(e))foley(3000,1500,.22,.05)},260);later(()=>{if(ouvert?.contains(e))lire12(id)},globalThis.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches?60:820)}
  s.onclick=e.onclick=briser;if(o.avant)vue.append(make('p','avant12',o.avant));actes([['Briser le cachet',briser],['Plus tard',quitter]]);foley(1800,1200,.14,.05);return true}
 const vueBoite=()=>{const p=toWorld(pied.x,pied.z),dx=p.x-a.x,dz=p.z-a.z,h=gateAngle+phi+PI-.62;return {face:atan2(-dx,-dz),shot:{yaw:h,zoom:3.5,pitch:.06,x:dx*.72,z:dz*.72,y:.02}}}
 const relever=C.relever=()=>{if(a.ride)dismount(a);const m=miette();if(m&&pret(pas(m))){const p=pas(m);venir(true);C.scene(null,p.dit,()=>{const k=tenu(p);if(k)prendre(k);avancer(m)},{qui:'Gustave',vue:vueBoite});return}
  const id=boite()[0];if(id){C.duTas=true;foley(520,300,.10,.12);tone(660,520,.06,'triangle',.05);if(dom)C.ouvrir(id);else{C.etat.l[id].e=P[id].pas?2:P[id].rep?1:3;garder();semer()}return}C.liste()}

 C.liste=()=>openSheet({id:'courrier',name:'Ton courrier',who:'Gustave, pigeon postal',tabs:['courrier'],say:'Rou.',facing:angleDiff(a.h,gateAngle)})
 const tache=(id,fin)=>{const o=P[id],b=button('',()=>{closeSheet();guider(id)},'task tache9 suite12c');b.append(cire12(o.de),make('strong','',(nomDe(o.de)||'La ville')+(o.titre?' · '+o.titre:'')),make('span','',but(id)),make('small','',ou(id)?'M\u2019y conduire':'Quand tu voudras'));return b}
 panes.courrier=(body,cta)=>{C.duTas=false;body.className='pane courrier12';const B=boite(),O=ouverts(),L=lues(),h=[]
  if(B.length){const b=button('',()=>{closeSheet();guideTo(porte12)},'task attend12');b.append(make('strong','',B.length>1?B.length+' lettres t\u2019attendent':'Une lettre t\u2019attend'),make('span','','Dans la boîte, devant chez toi. Gustave la garde.'),make('small','','M\u2019y conduire'));h.push(b)}
  if(O.length)h.push(make('h3','','On compte sur toi'),...O.map(id=>tache(id)));if(L.length){const g=make('div','plis12');for(const id of L){const o=P[id],b=button('',()=>C.ouvrir(id,{relire:true,retour:()=>C.liste()}),'pli9 p-'+(o.papier||'parchemin')+(C.finie(id)?'':' en12'));b.append(cire12(o.de),make('strong','',nomDe(o.de)||'La ville'),make('small','',o.rep&&C.reponse(id)===undefined?'attend ta réponse':dore7(texte(o.haut)).slice(0,34)));g.append(b)}h.push(make('h3','','Tes lettres · '+L.length),g)}
  if(!h.length)h.push(make('p','vide9','Rien encore. Gustave fait sa tournée : le drapeau rouge de ta boîte se lèvera.'));body.replaceChildren(...h);cta.hidden=true;$('#sheetNote').textContent=L.length?'Touche une lettre pour la relire.':''}
 let nb12=null;const afficher=C.afficher=()=>{if(!boutonHaut)return;const n=dort()?0:boite().length,v=n||ouverts().length||suite12.some(C.lue);boutonHaut.hidden=dort()||!v;nb12.textContent=n?String(n):'';nb12.hidden=!n;boutonHaut.classList.toggle('plein12',n>0);boutonHaut.setAttribute('aria-label',n?'Ton courrier : '+n+(n>1?' lettres t\u2019attendent':' lettre t\u2019attend'):'Ton courrier')}
 if(dom)el('#cityTools',o=>{const b=make('button','');b.id='courrierButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M4 8h24v17H4zM4 9l12 9 12-9M4 25l9-9m6 0 9 9"/></svg>';nb12=make('i','nb12');b.append(nb12);b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;C.liste()};o.append(b);boutonHaut=b;afficher()})
 {const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(dort()||!dom)return;const O=ouverts(),n=boite().length;if(!O.length&&!n)return;const L=[make('h3','','Le courrier')];if(n){const b=button('',()=>{closeSheet();guideTo(porte12)},'task');b.append(make('strong','',n>1?n+' lettres t\u2019attendent':'Une lettre t\u2019attend'),make('span','','Dans ta boîte, devant chez toi'),make('small','','M\u2019y conduire'));L.push(b)}L.push(...O.map(id=>tache(id)));body.firstChild?.after?.(...L)}}
 accueil.avis.push(()=>{if(dort())return null;const L=boite();if(!L.length)return null;const q=[...new Set(L.map(id=>nomDe(P[id].de)||'quelqu\u2019un'))];return {petit:'Le courrier',grand:L.length>1?L.length+' lettres t\u2019attendent':'Une lettre t\u2019attend',texte:'De la part de '+(q.length>1?q.slice(0,-1).join(', ')+' et '+q.at(-1):q[0])+'.',bouton:'Aller la chercher',fn:()=>accueil.partir(()=>{const p=devant(phi,U+.5,Z-2.5);accueil.surPlace(p.x,p.z,phi+PI);arrivee=.9})}})
 const refaire=C.refaire=()=>{dire12=false;semer();afficher();if(fac&&fac.etat!=='absent'&&!boite().length)fac.etat='absent'}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{for(const k in dons12)if(!C.etat.d.includes(k)){C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1}garder();nidSave()})})
}
//@@
