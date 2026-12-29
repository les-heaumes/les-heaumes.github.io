'use strict'
const arrivee={acte:'',jouer:null,ecoute:null,frapper:()=>0,passer(){},finir(){}}
{
 const P9= {"affiche":[0,-120,1680,1155],"fond":[-780,-620,2900,2200],"croix":[1111,321],"large":235,"compte":{"face":3,"garde":2,"arme":8,"ruee":14},"a":{"x":[389,388,388,356,363,396,390,384,376,370,364,358,357,381,454,542,584,619,647,670,691,709,724,736,745,752,758],"y":[909,909,909,909,909,909,909,909,909,909,909,909,909,909,907,906,905,904,903,903,902,902,902,901,901,901,901],"loin":755,"pres":353,"pose":{"w":915,"h":695,"col":5,"e":0.8,"pied":[503,668]},"geste":{"w":566,"h":494,"col":6,"e":0.5,"pied":[314,475]}},"b":{"x":[1814,1815,1815,1840,1835,1808,1813,1818,1824,1830,1834,1839,1840,1820,1761,1688,1652,1622,1599,1578,1560,1544,1531,1520,1513,1506,1501],"y":[878,878,878,878,878,878,878,878,878,878,878,878,878,878,880,881,882,882,883,883,884,884,884,885,885,885,885],"loin":729,"pres":390,"pose":{"w":678,"h":602,"col":5,"e":0.8,"pied":[431,581]},"geste":{"w":434,"h":434,"col":6,"e":0.5,"pied":[263,419]}},"loin":755}
 const A=arrivee,borne=(x,a,b)=>Math.min(b,Math.max(a,x)),doux=u=>u*u*(3-2*u)
 A.prises=P9;A.zoom={face:1.1,arme:1.2,garde:1.27};A.temps={face:1.7,arme:.74,garde:.62,ruee:.987}
 A.attente=7000
 A.duree={face:.74,arme:.74,garde:.493,ruee:.987}
 A.suite=(acte,dit)=>dit<A.duree[acte]?acte:{face:'arme',arme:'garde',garde:'ruee'}[acte]||acte
 A.vignettes=(acte,C=P9.compte)=>{const N=['face','garde','arme','ruee'];let i0=0;for(const n of N){if(n===acte)break;i0+=C[n]}const L=Array.from({length:C[acte]},(_,i)=>i0+i);return acte==='face'||acte==='garde'?[...L,...L.slice(1,-1).reverse()]:L}
 A.cadre=(r,W,H,p=P9)=>{
  const k=r.width/p.affiche[2],x=r.left-p.affiche[0]*k,y=r.top-p.affiche[1]*k,[cx,cy]=p.croix,[fx,fy,fw,fh]=p.fond,sx=x+cx*k,sy=y+cy*k,bas=W<=H?H*.6:H
  const z=Math.min(1,Math.max(.5,sx/(k*(cx-fx)),(W-sx)/(k*(fx+fw-cx)),sy/(k*(cy-fy)),(bas-sy)/(k*(fy+fh-cy)))*1.01),place=Math.min(W-sx,sx-(W>H?W*.15:0))/(k*z)
  return {k,x,y,sx,sy,z,ecart:borne((place-p.large)/p.loin,.45,1),pres:borne((place/A.zoom.garde-p.large)/p.loin,.42,1),vue:z=>`translate3d(${(sx-cx*k*z).toFixed(2)}px,${(sy-cy*k*z).toFixed(2)}px,0) scale(${(k*z).toFixed(5)})`}
 }
 A.place=(x,ecart,p=P9)=>{const c=p.croix[0],d=Math.abs(x-c),{pres,loin}=x<c?p.a:p.b,L=Math.max(pres+1,loin*ecart);return c+Math.sign(x-c)*(pres+(d-pres)*(L-pres)/(loin-pres))}

 const rideau=document.querySelector('#rideau'),calme=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches
 if(calme)A.zoom={face:1,arme:1,garde:1}
 if(P9&&typeof document.createElement==='function'&&rideau?.animate&&document.body)try{
  const el=(cls,...k)=>{const e=document.createElement('b');e.className=cls;e.append(...k);return e},lien=(k,f='arrivee-'+k)=>document.querySelector(`link[href^="${f}"]`)?.href||f+'.webp'
  const img=(cls,src)=>{const i=new Image();i.className=cls;i.alt='';i.draggable=false;i.src=src;return i},prete=i=>i.complete&&i.naturalWidth>0
  const fond=img('fond10',lien('fond')),affiche=img('affiche10',lien('','menu-affiche')),cale=el('cale10'),lueur=el('lueur10'),monde=el('monde10',fond),scene=el('scene10',monde),duo={}
  for(const q of 'ab'){
   const s=P9[q],trait=el('traits10'),poudre=el('poudre10'),oeil=el('oeil16'),films={pose:img('',lien('pose-'+q)),fondu:img('',lien('pose-'+q)),geste:img('',lien(q))},boites={}
   for(const g in films){const m=s[g]||s.pose,b=boites[g]=el('case10',films[g]);b.style.cssText=`left:${-m.pied[0]/m.e}px;top:${-m.pied[1]/m.e}px;width:${m.w}px;height:${m.h}px;transform:scale(${1/m.e})`}
   const ombre=el('sombre10'),o=el('jouteur10 '+q,ombre,el('dos10',trait),boites.pose,boites.fondu,boites.geste,el('dos10',poudre));duo[q]={s,o,films,boites,trait,poudre,ombre,oeil};monde.append(o)
  }
  for(const [o,r] of [[fond,P9.fond],[affiche,P9.affiche]])o.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`
  const nuit=el('nuit10'),voile=el('voile10'),eclat=el('eclat10'),onde=el('onde10'),sol=el('onde10 sol10'),grains=el('grains10',el(''),el('')),aube=el('aube16');monde.append(affiche,sol,onde,eclat);scene.append(aube,duo.a.oeil,duo.b.oeil,grains);const toile=el('');toile.id='arrivee10';toile.setAttribute('aria-hidden','true');toile.append(cale,nuit,scene,voile,lueur);toile.style.visibility='hidden';rideau.before(toile)
  const cumul=Object.values(A.duree).reduce((L,s)=>[...L,(L.at(-1)||0)+1000*s],[]),[T1,T2,T3,T4]=cumul,FIN=T4+760,heure=()=>performance.now()
  let S=null,lignes=[],debut=0,joue=false,la=false,pret=false,clos=false,presse9=false,ouvrir=null,minutes=[],dim=[innerWidth,innerHeight]
  A.choc=T4;A.sourd=1100
  const mesurer=()=>{S=A.cadre(cale.getBoundingClientRect(),innerWidth,innerHeight)}
  const ligne=(o,P,tranche=false)=>{const K=[];P.forEach(([t,v],i)=>{const u=borne(t/FIN,K.at(-1)?.offset||0,1);if(tranche&&i)K.push({...P[i-1][1],offset:Math.max(K.at(-1).offset,u-2e-5)});K.push({...v,offset:u})});if(K[0].offset>0)K.unshift({...K[0],offset:0});if(K.at(-1).offset<1)K.push({...K.at(-1),offset:1});lignes.push(o.animate(K,{duration:FIN,fill:'both',easing:'linear'}))}
  const bout=(o,de,ms,K)=>ligne(o,K.map(({offset,...v},i)=>[de+(offset??i/(K.length-1))*ms,v])),o9=(...L)=>L.map(([t,opacity])=>[t,{opacity}])
  const sort=u=>1-(1-u)**2,oeil=(()=>{const vers=(a,b,f,u)=>a+(b-a)*f(borne(u,0,1));return t=>{const f=t=>vers(S.z,S.z*A.zoom.face,sort,t/3600),g=t=>vers(f(T1),S.z*A.zoom.arme,doux,(t-T1)/900),h=t=>vers(g(T2),S.z*A.zoom.garde,sort,(t-T2)/6000);return t<T1?f(t):t<T2?g(t):t<T3?h(t):vers(h(T3),1,u=>u*u,(t-T3)/(T4-T3))}})()
  const vues=(q,g)=>{const m=duo[q].s[g],de=g==='geste'?P9.compte.face+P9.compte.garde:0;return c=>({transform:`translate3d(${-((c-de)%m.col)*m.w}px,${-Math.floor((c-de)/m.col)*m.h}px,0)`})}
  const chevalier=q=>{
   const {s,o,films,boites,trait,poudre,ombre}=duo[q],T9=A.temps,lent=q==='a'?1:1.12,Vp=vues(q,'pose'),Vg=vues(q,'geste'),face=A.vignettes('face'),arme=A.vignettes('arme'),garde=A.vignettes('garde'),ruee=A.vignettes('ruee')
   const pas=(c,e,k=1)=>({transform:`translate3d(${A.place(s.x[c],e).toFixed(1)}px,${s.y[c]}px,0) scale(${(1+.002*(k-1)/.009).toFixed(5)},${k.toFixed(5)})`}),marche=(L,de,a,e0,e1)=>L.map((c,i)=>{const u=i/(L.length-1);return [de+u*(a-de),pas(c,e0+(e1-e0)*doux(u))]}),souffle=(c,de,a,e,ms)=>Array.from({length:7},(_,i)=>{const t=de+i/6*(a-de);return [t,pas(c,e,1+.009*(.5-.5*Math.cos(Math.PI*(t-de)/ms)))]})
   ligne(o,[...souffle(face[0],0,T1-1,S.ecart,850*lent),...marche(arme,T1,T2-1,S.ecart,S.pres),...souffle(garde[0],T2,T3-1,S.pres,310*lent),...marche(ruee,T3,T4,S.pres,S.pres)])
   ligne(films.geste,[...arme.map((c,i)=>[T1+i*(T2-T1)/arme.length,Vg(c)]),...ruee.map((c,i)=>[T3+i*(T4-T3)/ruee.length,Vg(c)])],true)
   const dessous=[],dessus=[],voir=[];for(const [L,de,a,ms] of [[face,0,T1,1000*T9.face*lent],[garde,T2,T3,1000*T9.garde*lent]]){const p=ms/L.length;for(let j=0;de+(j-1)*p<a;j++){(j%2?dessus:dessous).push([Math.max(de,de+(j-1)*p),Vp(L[j%L.length])]);const t=de+j*p;voir.push([Math.min(t,a-1),{opacity:t<=a-1?j%2:(j%2?1-(t-a+1)/p:(t-a+1)/p)}])}voir.push([a,{opacity:0}])}
   ligne(films.pose,dessous,true);ligne(films.fondu,dessus,true);ligne(boites.fondu,voir)
   ligne(boites.pose,o9([0,0],[240,1],[T1-1,1],[T1,0],[T2-1,0],[T2,1],[T3-1,1],[T3,0]));ligne(boites.geste,o9([0,.012],[T1-1,.012],[T1,1],[T2-1,1],[T2,.012],[T3-1,.012],[T3,1],[T4+20,1],[T4+50,0]));ligne(ombre,o9([0,0],[240,1],[T4+20,1],[T4+50,0]))
   bout(trait,T3,T4-T3+160,[{opacity:0,transform:'scaleX(.15)'},{opacity:.95,transform:'scaleX(.7)',offset:.45},{opacity:.9,transform:'scaleX(1)'}]);bout(poudre,T3,T4-T3+160,[{opacity:0,transform:'translate(0,0) scale(.3)'},{opacity:.95,transform:'translate(-14px,-4px) scale(.8)',offset:.3},{opacity:0,transform:'translate(-60px,-16px) scale(1.5)'}])
  }
  const ecran16=(x,y,t)=>{const k=S.k*oeil(1000*t);return [S.sx+(x-P9.croix[0])*k,S.sy+(y-P9.croix[1])*k,k]},yeux16={a:[145,-523],b:[-127,-465]}
  const regard=()=>{
   const [x,y,k]=ecran16(1120,139,.4);for(const [n,v] of [['--x16',x],['--y16',y],['--k16',1000*k]])aube.style.setProperty(n,v.toFixed(1)+'px');ligne(aube,o9([0,1],[470,.96],[742,.4],[940,0]))
   if(!calme)for(const [q,delay] of [['a',148],['b',394]]){
    const {s:c,oeil:o}=duo[q],[u,v,f]=ecran16(A.place(c.x[0],S.ecart)+yeux16[q][0],c.y[0]+yeux16[q][1],(delay+99)/1000),e=n=>`scale(${(n*f*1.5).toFixed(3)})`;o.style.left=u.toFixed(1)+'px';o.style.top=v.toFixed(1)+'px'
    bout(o,delay,330,[{opacity:0,transform:e(.15)+' rotate(-25deg)'},{opacity:1,transform:e(1)+' rotate(0deg)',offset:.3},{opacity:.85,transform:e(.8)+' rotate(12deg)',offset:.5},{opacity:0,transform:e(.2)+' rotate(34deg)'}])
   }
  }
  const heurt=()=>{
   const c=P9.croix,X=(x,y,s,r=0)=>`translate3d(${x}px,${y}px,0) scale(${s}) rotate(${r}deg)`,X2=(u,v)=>`translate3d(${c[0]}px,${P9.a.y.at(-1)}px,0) scale(${u},${v})`
   ligne(affiche,o9([0,.012],[T4-1,.012],[T4,1]));ligne(voile,o9([0,voile0],[T4,voile0],[T4+240,1]));ligne(nuit,o9([0,0],[T4,0],[T4+240,1]));ligne(fond,o9([0,0],[220,1],[T4+20,1],[T4+50,0]));ligne(grains,o9([0,grains0],[T4+20,grains0],[T4+50,0]))
   bout(lueur,T4-45,330,[{opacity:0},{opacity:calme?.3:.96,offset:.16},{opacity:calme?.2:.7,offset:.3},{opacity:0}])
   bout(eclat,T4-25,340,[{opacity:0,transform:X(c[0],c[1],.2)},{opacity:1,transform:X(c[0],c[1],1.5,8),offset:.22},{opacity:1,transform:X(c[0],c[1],1.75,13),offset:.5},{opacity:0,transform:X(c[0],c[1],2.05,18)}])
   bout(onde,T4,460,[{opacity:0,transform:X(c[0],c[1],.1)},{opacity:.95,transform:X(c[0],c[1],.18),offset:.03},{opacity:0,transform:X(c[0],c[1],2.6)}]);bout(sol,T4,620,[{opacity:0,transform:X2(.2,.05)},{opacity:.9,transform:X2(.3,.07),offset:.03},{opacity:0,transform:X2(3.4,.8)}])
   scene.style.transformOrigin=`${S.sx}px ${S.sy}px`;if(!calme){const s=(x,y,s,r)=>({transform:`translate3d(${x}px,${y}px,0) scale(${s}) rotate(${r}deg)`});ligne(scene,[[0,s(0,0,1,0)],[T4-1,s(0,0,1,0)],...[[0,0,1.045,0],[-13,8,1.045,-.5],[11,-9,1.038,.42],[-9,-5,1.03,-.3],[7,6,1.022,.2],[-5,3,1.014,-.12],[3,-2,1.007,.06],[0,0,1,0]].map((v,i)=>[T4+i/7*470,s(...v)])])}
  }
  let voile0=1,grains0=1
  const monter=(t=0)=>{const vieux=lignes;lignes=[];ligne(monde,Array.from({length:81},(_,i)=>[i/80*T4,{transform:S.vue(oeil(i/80*T4))}]));for(const q of 'ab')chevalier(q);regard();heurt();for(const x of lignes)if(t)x.currentTime=t;for(const x of vieux)x.cancel()}
  mesurer();monde.style.transform=S.vue(S.z);for(const q of 'ab')duo[q].o.style.transform=`translate3d(${A.place(duo[q].s.x[0],S.ecart).toFixed(1)}px,${duo[q].s.y[0]}px,0)`
  const vu=(i,f=()=>{})=>{const la9=()=>{if(!clos)f();return !clos};return (i.decode?i.decode():new Promise((r,x)=>{i.onload=r;i.onerror=x})).then(la9,()=>prete(i)&&la9())},deux=(...G)=>Promise.all(G.flatMap(g=>['a','b'].map(q=>vu(duo[q].films[g])))).then(r=>r.every(Boolean))
  const pose16=()=>new Promise(ok=>{if(clos)return ok();voile0=+getComputedStyle(voile).opacity;grains0=+getComputedStyle(grains).opacity;for(const o of [fond,affiche])o.style.opacity=.012;for(const q of 'ab')for(const k of ['pose','fondu','geste'])duo[q].boites[k].style.opacity=.012;toile.style.visibility='visible';requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(ok)))})
  const images=Promise.all([vu(fond),vu(affiche),deux('pose','fondu').then(ok=>{la=ok}),deux('geste').then(ok=>{pret=ok})]).then(pose16)
  const lancer=()=>{const f=ouvrir;ouvrir=null;f?.()},noter=a=>()=>{if(!clos&&A.acte!=='choc')A.acte=a}
  A.jouer=(menu,leve)=>{
   ouvrir=menu;Promise.race([images,new Promise(ok=>setTimeout(ok,A.attente))]).then(()=>{
    if(clos||!ouvrir)return;if(!la||!pret||!prete(fond)||!prete(affiche)){A.finir();lancer();return}
    toile.style.visibility='visible';mesurer();dim=[innerWidth,innerHeight];A.acte='face';joue=true;monter();debut=heure();A.ecoute?.('film',T4);minutes=[[T1,noter('arme')],[T2,noter('garde')],[T3,lancer],[FIN,()=>A.finir()]].map(([t,f])=>setTimeout(f,t));requestAnimationFrame(()=>leve?.())
    for(const n of ['pointerdown','keydown'])document.addEventListener(n,A.passer,{capture:true,passive:true})})
  }
  const tourne=()=>{const n=[innerWidth,innerHeight];if(clos||n[0]===dim[0]&&n[1]===dim[1])return;dim=n;mesurer();if(joue)monter(borne(heure()-debut,1,FIN-1));else monde.style.transform=S.vue(S.z)};window.addEventListener('resize',tourne)
  A.frapper=()=>{if(clos||!joue)return 0;const ms=Math.max(0,Math.round(debut+T4-heure()));if(A.acte!=='choc'){A.acte='choc';if(ms)A.ecoute?.('choc',ms,presse9)}return ms}
  A.passer=()=>{
   if(clos||!joue)return;const t=heure()-debut;if(t<A.sourd)return
   if(t>=T4){A.finir();document.querySelector('#menu')?.classList.add('pose9');return}
   if(presse9)return;presse9=true;const d=T4-170-t;if(d>0){debut-=d;for(const x of lignes)x.currentTime=t+d;for(const m of minutes)clearTimeout(m);minutes=[setTimeout(()=>A.finir(),930)];if(!ouvrir)A.ecoute?.('choc',170,true)}if(ouvrir)lancer()
  }
  A.finir=()=>{
   if(clos)return;clos=true;A.acte='fini';for(const m of minutes)clearTimeout(m);A.ecoute?.('fini');window.removeEventListener('resize',tourne);for(const n of ['pointerdown','keydown'])document.removeEventListener(n,A.passer,{capture:true});document.querySelector('#menu')?.classList.remove('arrive10')
   requestAnimationFrame(()=>requestAnimationFrame(()=>{toile.remove();for(const x of lignes)x.cancel();lignes=[];for(const q of 'ab')for(const i of Object.values(duo[q].films))i.removeAttribute('src');fond.removeAttribute('src');affiche.removeAttribute('src')}))
  }
 }catch(e){
  A.jouer=null;A.frapper=()=>0;A.passer=A.finir=()=>{};document.querySelector('#arrivee10')?.remove()
 }
}
