// Les Heaumes : 41 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ chevalet.js
'use strict'
{
 const Z=peintre12,M=manieres12,P=poses12,K=cadres12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',bruit=k=>{if(typeof sonMenu==='function')sonMenu(k)}
 Z.signature=()=>({nom:knightName(purse.name),titre:typeof presente==='object'?presente.monTitre():'',blason:book.worn,cape:purse.worn.cape})
 Z.habits=o=>{const b=blasons[o.blason]||blasons[book.worn]||blasons.croix,c=wares.cape.items[o.cape]||wares.cape.items[purse.worn.cape];return {cadre:o.cadre,bandeau:o.bandeau,nom:o.nom||'',titre:o.titre||'',blason:b,cape:c,couleur:0x1c4a92}}
 if(dom&&M.pret){
  const svg=(d,n=32)=>{const s=make('i','ico12p');s.innerHTML='<svg viewBox="0 0 '+n+' '+n+'" aria-hidden="true">'+d+'</svg>';return s},el9=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==undefined&&x!==''));return e},bouton=(cls,fn,...k)=>{const b=el9('button',cls,...k);b.type='button';b.onclick=fn;return b},coche=(b,on)=>{b.classList.toggle('on',!!on);b.setAttribute('aria-pressed',String(!!on));return b}
  const dessins={pose:'<circle cx="16" cy="7" r="4.6"/><path d="M16 12v9M16 14l-7 4 2 4M16 14l7-3 1-6M16 21l-5 8M16 21l5 8"/>',visage:'<path d="M7 8q9-6 18 0v8q0 9-9 12-9-3-9-12z"/><path d="M11.500 14.500h2M18.500 14.500h2M12 20q4 3 8 0"/>',cadrage:'<path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7"/><circle cx="16" cy="13" r="3.600"/><path d="M9.500 24q.5-6 6.500-6t6.500 6"/>',ambiance:'<circle cx="16" cy="16" r="5.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/>',maniere:'<path d="M27 4L15 17M12 16l5 5q-2 7-12 7 4-3 3-7 1-4 4-5z"/>',cadre:'<path d="M4 5h24v22H4zM9 10h14v12H9zM4 5l5 5M28 5l-5 5M28 27l-5-5M4 27l5-5"/>',peindre:'<path d="M27 4L15 17M12 16l5 5q-2 7-12 7 4-3 3-7 1-4 4-5z"/>'}
  const O=make('div','');O.id='oeil12';O.hidden=true;O.setAttribute('role','dialog');O.setAttribute('aria-label','L\u2019atelier du peintre')
  const toile=make('div','toile12p'),cadre=make('canvas','cadre12p'),fermer=bouton('fermer12p',()=>{bruit('retour');Z.fermer()},'\u2715'),aide=make('p','aide12p'),palette=make('div','palette12p'),onglets=make('div','onglets12p'),tiroir=make('div','tiroir12p'),peindre=bouton('gold peindre12p',()=>commencer(),svg(dessins.peindre),make('span','','Peindre')),oeuvre=make('div','oeuvre12p'),pinceau=make('i','pinceau12p')
  toile.tabIndex=0;toile.setAttribute('role','img');toile.setAttribute('aria-label','Ton tableau. Les flèches tournent autour de toi, plus et moins t\u2019approchent.');cadre.setAttribute('aria-hidden','true');fermer.setAttribute('aria-label','Fermer');onglets.setAttribute('role','tablist');oeuvre.hidden=true;pinceau.hidden=true;pinceau.setAttribute('aria-hidden','true')
  pinceau.innerHTML='<svg viewBox="0 0 60 150"><path d="M30 2q9 10 6 52l-1 20h-10l-1-20Q21 12 30 2z" fill="#7a3f1c" stroke="#2b1408" stroke-width="2"/><path d="M24 74h12l2 24H22z" fill="#d9a441" stroke="#5c360c" stroke-width="2"/><path d="M22 98h16q5 22-8 48-13-26-8-48z" fill="#3a2418" stroke="#1a0c06" stroke-width="2"/></svg>'
  palette.append(onglets,tiroir,peindre);O.append(toile,cadre,pinceau,aide,fermer,palette,oeuvre);document.body.append(O)
  for(const n of ['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','wheel','touchstart','touchmove'])O.addEventListener(n,e=>e.stopPropagation(),{passive:n!=='wheel'})
  const e9=new T.Euler(),q9=new T.Quaternion(),dessiner=(c,nom)=>{
   const D=P.liste[nom],g=c.getContext('2d'),W=c.width,L=[],figure=(D,dx,dz,cap,coul)=>{
    const h=.36+cap,rot=v=>{const x=v.x+dx,z=v.z+dz,c0=cos(h),s0=sin(h),X=v.x*c0+v.z*s0+dx*cos(.36)+dz*sin(.36),Zz=-v.x*s0+v.z*c0-dx*sin(.36)+dz*cos(.36);return [X,v.y,Zz]},b=V(D.b[0],D.couche?.42:D.b[1],D.b[2]);q9.setFromEuler(e9.set(D.d[0]+(D.couche?1.2:0),D.d[1],D.d[2],'YXZ'));const du=(x,y,z)=>V(x,y,z).applyQuaternion(q9).add(b),coude=(A,B,p,l=.34)=>{const ax=B.clone().sub(A),n=ax.length();if(n>l*2)B=A.clone().addScaledVector(ax,l*2/n);ax.normalize();const pl=p.clone().addScaledVector(ax,-p.dot(ax)).normalize();return A.clone().lerp(B,.5).addScaledVector(pl,sqrt(max(.0004,l*l-min(n,l*2)**2/4)))},os=(A,B,w,k,z=0)=>{const a9=rot(A),b9=rot(B);L.push({a:a9,b:b9,w,k,z:(a9[2]+b9[2])/2+z})}
    const main=D.m||[[-.05,.50,-.52],[.05,.50,-.52]],B0=du(0,.02,0),B1=du(0,.50,0),tete=du(0,.97,0)
    for(const j of [0,1]){const s=j?1:-1,A=du(s*.40,.47,0),m=main[j],H=m[3]?V(m[0],m[1],m[2]):du(m[0],m[1],m[2]),C=coude(A,H,V(...D.c[j]).applyQuaternion(q9));os(A,C,.20,coul);os(C,H,.17,coul);const p=(D.p||[])[j]||[s*.28,0,0],F=V(p[0],p[3]??.151,p[1]),I=V(b.x+s*.2,b.y+.03,b.z),kn=coude(I,F,V(...(D.g?.[j]||[s*.2,.1,-1])));os(I,kn,.23,coul);os(kn,F,.20,coul);const y=-(p[2]||0),t9=V(F.x+sin(y)*.18,F.y-.04-(p[4]?.12*sin(-p[4]*.6):0),F.z-cos(y)*.18);os(F,t9,.17,coul)}
    os(B0,B1,.62,coul,.02);if(D.arme){const m=main[1],H=D.canne?V(.03,D.canne*1.2,-.54):du(m[0],m[1],m[2]),d9=D.canne?V(0,-1,-.25):V(...D.l).normalize();L.push({a:rot(H),b:rot(H.clone().addScaledVector(d9,1.15)),w:.085,k:'#dfe7f0',z:rot(H)[2]-.2});}
    const t9=rot(tete);L.push({tete:t9,k:coul,w:.98,z:t9[2]-.05,ry:D.t[1]+D.d[1]+cap*0+(D.cap?-.7:0)})}
   figure(D,0,0,D.cap||0,'#f0cf8c');if(D.duo&&D.ou){const E=P.liste[D.lui]||D;figure({...E,cap:0},D.ou[0],D.ou[1],D.ou[2],'#86a7cf')}
   let x0=9,x1=-9,y0=9,y1=-9;for(const o of L)for(const p of o.tete?[o.tete]:[o.a,o.b]){const w=o.w/2;x0=min(x0,p[0]-w);x1=max(x1,p[0]+w);y0=min(y0,p[1]-w);y1=max(y1,p[1]+w)}if(D.ami){x1=max(x1,.95);y0=min(y0,0)}const k=min((W-10)/(x1-x0),(W-10)/(y1-y0),W/2.3),X=x=>W/2+(x-(x0+x1)/2)*k,Y=y=>W-6-(y-y0)*k;g.clearRect(0,0,W,W);g.lineCap=g.lineJoin='round'
   L.sort((p,q)=>q.z-p.z);for(const o of L){if(o.tete){const [x,y]=[X(o.tete[0]),Y(o.tete[1])],r=o.w/2*k;g.fillStyle='#2b1509';g.beginPath();g.arc(x,y,r+2.4,0,7);g.fill();g.fillStyle=o.k;g.beginPath();g.arc(x,y,r,0,7);g.fill();if(!(abs(o.ry)>1.6)){const d=-clamp(o.ry-.10,-.8,.8)*r*.7;g.save();g.clip();g.fillStyle='#2b1509';g.fillRect(x+d-r*.68,y-r*.10,r*1.36,r*.26);g.fillStyle='#ffe9a8';for(const s of [-1,1]){g.beginPath();g.arc(x+d+s*r*.32,y+r*.02,r*.09,0,7);g.fill()}g.restore()}continue}
    for(const [c9,p] of [['#2b1509',4.6],[o.k,0]]){g.strokeStyle=c9;g.lineWidth=o.w*k+p;g.beginPath();g.moveTo(X(o.a[0]),Y(o.a[1]));g.lineTo(X(o.b[0]),Y(o.b[1]));g.stroke()}}
   if(D.ami){const x=X(nom==='calin'?.05:.72),y=Y(nom==='calin'?.92:.24),r=.24*k;g.fillStyle='#2b1509';g.beginPath();g.arc(x,y,r+2,0,7);g.fill();g.fillStyle='#d98a4a';for(const s of [-1,1]){g.beginPath();g.moveTo(x+s*r*.9,y-r*.3);g.lineTo(x+s*r*.75,y-r*1.45);g.lineTo(x+s*r*.1,y-r*.85);g.fill()}g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#2b1509';for(const s of [-1,1]){g.beginPath();g.arc(x+s*r*.38,y-r*.05,r*.13,0,7);g.fill()}}}
  let tab='pose',genre='debout',suivis=[];const pages={pose:'Pose',visage:'Visage',cadrage:'Cadrage',ambiance:'Ambiance',maniere:'Manière',cadre:'Cadre'}
  const groupe=(titre,cls,...k)=>el9('section','groupe12p '+cls,make('h3','',titre),el9('div','rang12p',...k)),puces=(titre,cle,L,cls='')=>{const S=Z.actif;return groupe(titre,cls,...Object.entries(L).map(([k,v])=>coche(bouton('puce12p',()=>{if(Z.changer(cle,k)===false)return bruit('refus');bruit('choix');montrer()},v.nom||v),S[cle]===k)))}
  const reglette=(titre,lire,ecrire,{min:m=0,max:n=1,pas=.05}={})=>{const r=make('input','');r.type='range';r.min=m;r.max=n;r.step=pas;r.value=lire();suivis.push([r,lire]);r.setAttribute('aria-label',titre);r.oninput=()=>{ecrire(+r.value);if(Z.actif)Z.actif.sale=8};r.onchange=()=>bruit('reglage');return el9('label','reglette12p',make('span','',titre),r)}
  const contenus={
   pose(S){const ami=Z.ami(),qui=Z.proche(),L=Object.entries(P.liste).filter(([k,D])=>D.genre===genre&&(!D.ami||ami&&!a.ride)&&(!D.duo||qui&&!a.ride)),grille=el9('div','poses12p',...L.map(([k,D])=>{const c=make('canvas','');c.width=c.height=112;dessiner(c,k);const b=coche(bouton('pose12p',()=>{if(Z.changer('pose',k)===false)return bruit('refus');bruit('choix');montrer()},c,make('span','',D.nom)),S.pose===k);b.dataset.pose=k;return b}))
    const arme=a.outfit==='armure'&&purse.worn.arme!=='hands',monte=purse.worn.monture&&purse.worn.monture!=='pied'&&S.lieu==='ville'
    return [el9('div','rang12p genres12p',...P.genres.map(([k,n])=>coche(bouton('puce12p',()=>{genre=k;bruit('survol');montrer()},n),genre===k))),grille,genre==='deux'?make('p','note12p',qui?'Avec '+qui+(ami?', ou avec ton compagnon.':'.'):ami?'Personne d\u2019autre dans les parages.':'Personne dans les parages. Approche-toi de quelqu\u2019un.'):null,
     reglette('Le tourner',()=>S.cap||0,v=>Z.changer('cap',v),{min:-3.1,max:3.1,pas:.05}),
     arme?groupe('Ses armes','',...['Rangées','En main','Avec l\u2019écu'].map((n,i)=>coche(bouton('puce12p',()=>{Z.changer('arme',i);bruit('choix');montrer()},n),S.arme===i))):null,
     monte?groupe('Sa monture','',coche(bouton('puce12p',()=>{Z.changer('monte',false);bruit('choix');montrer()},'À pied'),!a.ride),coche(bouton('puce12p',()=>{Z.changer('monte',true);bruit('choix');montrer()},'En selle'),!!a.ride)):null]},
   visage(S){return [puces('Il regarde','regard',Z.regards),a.outfit==='armure'?puces('Son heaume','casque',Z.casques):null,puces('Son humeur','mine',Z.mines),S.casque==='mis'?make('p','note12p','Ôte-lui son heaume pour voir sa mine.'):null]},
   cadrage(S){const loin=S.lieu==='salle'?9:16,pres=1.15,k=Math.log(loin/pres);return [groupe('Le plan','',...Object.entries(Z.plans).map(([k,v])=>bouton('puce12p',()=>{Z.changer('plan',k);bruit('choix')},v.nom))),
    reglette('Tourner autour',()=>angleDiff(S.but.h,S.h0),v=>{S.but.h=S.h0+v},{min:-3.14,max:3.14,pas:.02}),reglette('Monter',()=>S.but.p,v=>{S.but.p=v},{min:-.5,max:1.3,pas:.02}),reglette('S\u2019approcher',()=>1-Math.log(max(pres,S.but.d)/pres)/k,v=>{S.but.d=pres*Math.exp((1-v)*k)},{pas:.01}),
    puces('La toile','format',Z.formats),bouton('puce12p autre12p',()=>{Object.assign(S.but,{h:S.h0,p:.06,x:0,y:Z.plans.pied.y,d:Z.plans.pied.d*(a.ride?1.25:1)});S.sale=9;bruit('choix')},'Se remettre en face')]},
   ambiance(S){return [S.lieu==='salle'?null:puces('L\u2019heure','heure',Z.heures),puces('La lampe','lampe',Z.lampes),S.lampe!=='telle'?reglette('Tourner la lampe',()=>S.tour,v=>{S.tour=v},{min:-1,max:1}):null,reglette('Flou du fond',()=>S.flou,v=>{S.flou=v}),
    groupe('Dans l\u2019air','',...Object.entries(Z.airs).map(([k,n])=>coche(bouton('puce12p',()=>{Z.changer('air',k);bruit('choix');montrer()},n),S.air.includes(k)))),reglette('Brume',()=>S.brume,v=>{S.brume=v}),reglette('Vent dans la cape',()=>S.vent,v=>{S.vent=v}),puces('Autour de lui','vie',{fige:'Tout s\u2019arrête',ralenti:'La vie, au ralenti'})]},
   maniere(S){const m=M.liste[S.maniere];return [el9('div','manieres12p',...Object.entries(M.liste).map(([k,v])=>{const b=coche(bouton('maniere12p '+k,()=>{Z.changer('maniere',k);bruit('choix');montrer()},make('i',''),make('strong','',v.nom),make('small','',v.mot)),S.maniere===k);return b})),...m.r.map(([k,n,d])=>reglette(n,()=>S.reglages[S.maniere+'.'+k]??d,v=>{S.reglages[S.maniere+'.'+k]=v})),S.maniere==='nette'?null:bouton('puce12p autre12p',()=>{S.graine=1+Math.floor(Math.random()*90);S.sale=8;bruit('choix')},'D\u2019autres coups de pinceau')]},
   cadre(S){return [puces('Le cadre','cadre',K.liste,'cadres12p'),puces('Le bandeau','bandeau',K.bandeaux),make('p','note12p','Ton nom, ton titre et ton emblème signent le tableau.')]}}
  function montrer(garde=true){
   const S=Z.actif;if(!S)return;const y=garde?tiroir.scrollTop:0,vise=document.activeElement,cle=vise?.dataset?.pose||vise?.textContent,dedans=!!vise&&!!tiroir.contains?.(vise);
   onglets.replaceChildren(...Object.entries(pages).map(([k,n])=>{const b=bouton('onglet12p'+(k===tab?' on':''),()=>{tab=k;bruit('survol');montrer(false);onglets.querySelector('.on')?.scrollIntoView?.({inline:'center',block:'nearest'})},svg(dessins[k]),make('span','',n));b.setAttribute('role','tab');b.setAttribute('aria-selected',String(k===tab));return b}))
   tiroir.dataset.page=tab;suivis=[];tiroir.replaceChildren(...contenus[tab](S).filter(Boolean));tiroir.scrollTop=y;if(dedans&&cle){const b=[...tiroir.querySelectorAll('button')].find(b=>(b.dataset.pose||b.textContent)===cle);b?.focus({preventScroll:true})}placer()
  }
  Z.montrer=montrer
  let place=null,cleCadre='';Z.placeDe=()=>place
  function placer(){
   const S=Z.actif;if(!S)return;const W=innerWidth,H=innerHeight,cote=W>H*1.02&&W>=620;O.classList.toggle('cote12p',cote);const p=S.oeuvre?{left:W,top:H}:palette.getBoundingClientRect(),R9={x:0,y:0,l:cote?p.left:W,h:cote?H:p.top},
    r=Z.formats[S.format].r,m=K.marge(S.cadre),pad=min(R9.l,R9.h)*.045+6,haut=cote?pad:max(pad,8),bas=S.bandeau==='ruban'?.030:0,h=min((R9.l-2*pad)/(r+2*m*min(r,1)),(R9.h-haut-pad)/(1+2*m*min(r,1)+bas)),l=h*r,w=m*min(l,h)
   const x=Math.round(R9.x+(R9.l-l)/2),y=Math.round(R9.y+haut+(R9.h-haut-pad-h-2*w-bas*h)/2+w);for(const [k,v] of [['--milieux12p',x+l/2],['--milieuy12p',y+h/2],['--large12p',min(240,l*.6)]])$('#veil').style?.setProperty?.(k,Math.round(v)+'px');
   {const g=(fermer.getBoundingClientRect?.().right||64)+10,d=R9.x+R9.l-10;let c=R9.x+R9.l/2,l9=2*min(c-g,d-c);if(l9<260){c=(g+d)/2;l9=d-g}aide.style.left=c+'px';aide.style.maxWidth=min(400,l9)+'px'}
   place={x,y,l:Math.round(l),h:Math.round(h),dehors:{x:x-w,y:y-w,l:l+2*w,h:h+2*w}};S.sale=max(S.sale,3)
   Object.assign(toile.style,{left:R9.x+'px',top:R9.y+'px',width:R9.l+'px',height:R9.h+'px'});encadrer()
  }
  function encadrer(){
   const S=Z.actif;if(!S||!place)return;const f=Z.formats[S.format],n=620,L=f.r<1?n:Math.round(n*f.r),H=f.r<1?Math.round(n/f.r):n,pose=pret=>{
    if(!Z.actif||S!==Z.actif||!place)return;const {l,h}=place,k=min(2,devicePixelRatio||1),w=K.marge(S.cadre)*min(l,h),bas=Math.round(min(l,h)*.10);cadre.width=Math.round((l+2*w)*k);cadre.height=Math.round((h+2*w+bas)*k);Object.assign(cadre.style,{left:place.x-w+'px',top:place.y-w+'px',width:l+2*w+'px',height:h+2*w+bas+'px'});const g=cadre.getContext('2d');g.imageSmoothingQuality='high'
    if(K.liste[S.cadre].m){const c=pret?K.moulure(S.cadre,L,H):null;if(c)g.drawImage(c,0,0,(l+2*w)*k,(h+2*w)*k);else K.ebauche(g,S.cadre,l*k,h*k,w*k)}if(!S.oeuvre)K.habiller(g,{x:w*k,y:w*k,l:l*k,h:h*k},Z.habits({...Z.signature(),cadre:S.cadre,bandeau:S.bandeau}),w*k)}
   const cle=[S.cadre,S.format,S.bandeau,place.x,place.y,place.l,place.h,!!S.oeuvre].join();if(cle===cleCadre)return;cleCadre=cle;pose(K.prete(S.cadre,L,H));if(K.liste[S.cadre].m)K.douce(S.cadre,L,H).then(()=>{if(cleCadre===cle)pose(true)})
  }
  globalThis.addEventListener?.('resize',()=>{if(Z.actif){cleCadre='';placer()}});document.fonts?.ready?.then(()=>{cleCadre='';if(Z.actif)encadrer()})
  const doigts=new Map();let tape=0
  toile.addEventListener('pointerdown',e=>{if(e.button>1)return;e.preventDefault();toile.setPointerCapture?.(e.pointerId);doigts.set(e.pointerId,[e.clientX,e.clientY,e.button||e.shiftKey?1:0]);if(Z.actif)Z.actif.doigts=doigts.size;cacherAide();if(Z.actif?.oeuvre)finirVite()})
  toile.addEventListener('pointermove',e=>{const p=doigts.get(e.pointerId);if(!p||!place||Z.actif?.oeuvre)return;const x=e.clientX,y=e.clientY,dx=(x-p[0])/place.l,dy=(y-p[1])/place.h;if(doigts.size===1)p[2]?Z.glisser(dx,dy):Z.tourner(dx,dy);else{const q=[...doigts].find(([k])=>k!==e.pointerId)?.[1];if(q){const a0=hypot(p[0]-q[0],p[1]-q[1]),a1=hypot(x-q[0],y-q[1]);if(a0>12&&a1>12)Z.approcher(a0/a1);Z.glisser(dx/2,dy/2)}}p[0]=x;p[1]=y})
  for(const n of ['pointerup','pointercancel','lostpointercapture'])toile.addEventListener(n,e=>{doigts.delete(e.pointerId);if(Z.actif)Z.actif.doigts=doigts.size})
  O.addEventListener('wheel',e=>{if(e.target.closest?.('.palette12p,.oeuvre12p'))return;e.preventDefault();if(!Z.actif?.oeuvre)Z.approcher(Math.exp(e.deltaY*.0011))},{passive:false})
  document.addEventListener('keydown',e=>{
   if(!Z.actif)return;const k=e.key,S=Z.actif,range=e.target?.type==='range';if(k==='Tab')return;if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(S.oeuvre)reprendre();else Z.fermer();return}
   const F={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(F&&!range&&!S.oeuvre){e.preventDefault();e.shiftKey?Z.glisser(F[0]*.04,F[1]*.04):Z.tourner(-F[0]*.05,-F[1]*.05)}else if((k==='+'||k==='=')&&!S.oeuvre)Z.approcher(.92);else if(k==='-'&&!S.oeuvre)Z.approcher(1.09)
   e.stopImmediatePropagation()},{capture:true});document.addEventListener('keyup',e=>{if(Z.actif)e.stopImmediatePropagation()},{capture:true})
  const baton=d=>{const L=navigator.getGamepads?.()||[];for(const p of L){if(!p?.connected)continue;const z=v=>abs(v||0)<.16?0:v,x=z(p.axes[2]),y=z(p.axes[3]),g=p.buttons[6]?.value||0,r=p.buttons[7]?.value||0;if(x||y)Z.tourner(-x*d*.55,-y*d*.5);if(g>.1||r>.1)Z.approcher(Math.exp((g-r)*d*1.3))}}
  if(typeof manette==='object')manette.plans.unshift(()=>Z.actif?O:null)
  const cacherAide=()=>{if(aide.classList.contains('vu'))return;aide.classList.add('vu')}
  const durees={nette:1.3,huile:3.2,aquarelle:3.0,gravure:2.8,enluminure:3.8};let grand=null
  function commencer(){
   const S=Z.actif;if(!S||S.oeuvre)return;enableAudio?.();const o=Z.saisir();if(!o)return;S.oeuvre={...o,t:0,T:durees[o.maniere]||2.4,...Z.signature(),cadre:S.cadre,bandeau:S.bandeau,lieu:roomNow?roomNow.name:roam.active?placeName():'L\u2019arène',quand:Date.now()};O.classList.add('peint12p');S.glisse={de:{...place},t:0};cleCadre='';placer();enChemin(S,0);pinceau.hidden=o.maniere==='nette';tone(523,784,.22,'triangle',.05);cacherAide()
   if(K.liste[S.cadre].m)K.douce(S.cadre,o.L,o.H);signal('portrait',{maniere:o.maniere,lieu:S.lieu,pose:S.pose})
  }
  const enChemin=(S,d)=>{const g=S.glisse;if(!g)return place;g.t+=S.oeuvre?.t>=S.oeuvre?.T?9:d;const k=ease(clamp(g.t/.75)),q=place,w=q.x-q.dehors.x,l=mix(g.de.l,q.l,k),s=l/q.l,x=mix(g.de.x,q.x,k),y=mix(g.de.y,q.y,k);if(k>=1){S.glisse=null;cadre.style.transform='';return q}
   cadre.style.transform=`translate(${(x-w*s-q.x+w).toFixed(2)}px,${(y-w*s-q.y+w).toFixed(2)}px) scale(${s.toFixed(5)})`;return {x,y,l,h:q.h*s,dehors:{x:x-w*s,y:y-w*s,l:l+2*w*s,h:(q.h+2*w)*s}}}
  const finirVite=()=>{const o=Z.actif?.oeuvre;if(o&&!o.fini&&o.t>.35)o.t=max(o.t,o.T*.97)}
  let rayure=0;function couvrir(S,d){
   const o=S.oeuvre;if(o.fini)return;o.t+=d;const u=min(1,o.t/o.T),k=u<.98?mix(u,ease(u),.35):1,W=innerWidth,H=innerHeight,pr=R.getPixelRatio(),q=enChemin(S,d);S.depuis=(S.depuis||0)+d*1000;if(S.depuis<(o.maniere==='nette'||S.glisse?0:S.pas)&&u<1)return;S.depuis=0
   const a9=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.setViewport(0,0,W,H);M.ambiance(o.vue.texture,q,W,H);R.setViewport(q.x,H-q.y-q.h,q.l,q.h);R.setScissor(q.x,H-q.y-q.h,q.l,q.h);R.setScissorTest(true);try{M.peindre(o.vue.texture,o.recette,null,{L:Math.round(place.l*pr),H:Math.round(place.h*pr),h0:Math.round(place.h*pr),vite:true,avance:k})}finally{R.setScissorTest(false);R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.autoClear=a9}
   if(!pinceau.hidden){const w=o.t*(o.maniere==='gravure'?9:6.5),y=o.maniere==='gravure'?k:.5+.42*sin(w*.31)*(1-k*.3),x=.5+.40*sin(w);pinceau.style.transform=`translate(${q.x+q.l*x-15}px,${q.y+q.h*y-q.h*.02}px) rotate(${28+14*cos(w)}deg)`;pinceau.style.setProperty('--h',q.h*.24+'px');if((rayure-=d)<0){rayure=.085+.05*Math.random();if(o.maniere==='gravure')foley(3600,2500,.07,.035);else foley(o.maniere==='huile'?1500:2300,o.maniere==='huile'?520:1100,.13,.045)}}
   if(u>=1){o.fini=true;pinceau.hidden=true;finir(S,o)}
  }
  Z.lire=(rt,L,H)=>{const b=new Uint8Array(L*H*4);R.readRenderTargetPixels(rt,0,0,L,H,b);const c=make('canvas');c.width=L;c.height=H;const g=c.getContext('2d'),d=g.createImageData(L,H),l=L*4;for(let y=0;y<H;y++)d.data.set(b.subarray((H-1-y)*l,(H-y)*l),y*l);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;g.putImageData(d,0,0);return c}
  Z.tirer=(texture,recette,L,H)=>{const f=Z.toileNette('finale',L,H),a9=R.autoClear;M.peindre(texture,recette,f,{L,H,h0:H});const c=Z.lire(f,L,H);R.autoClear=a9;return c}
  async function finir(S,o){
   const c=Z.tirer(o.vue.texture,o.recette,o.L,o.H);if(K.liste[o.cadre].m)await K.douce(o.cadre,o.L,o.H);if(Z.actif!==S||S.oeuvre!==o)return
   const fini=K.composer(c,o.L,o.H,Z.habits(o)),blob=await new Promise(f=>fini.toBlob?fini.toBlob(f,'image/jpeg',.93):f(null));if(Z.actif!==S||S.oeuvre!==o)return;o.blob=blob;o.toile=fini;let range=null;try{range=await oeuvres12.ajouter(o)}catch(e){console.error('album',e)}if(Z.actif!==S||S.oeuvre!==o)return;o.range=range
   for(const [f,q] of [[523,0],[659,90],[784,180],[1047,290]])later(()=>tone(f,f*1.002,.5,'triangle',.05),q);exposer(o)
  }
  Z.fichiers=null;Z.guetteurs=new Set();const dire=()=>{for(const f of Z.guetteurs)f()}
  if(typeof globalThis.claude?.use==='function')Promise.resolve().then(()=>globalThis.claude.use('downloads')).then(d=>{if(typeof d?.save==='function'){Z.fichiers=d;dire()}}).catch(()=>{})
  Z.nomFichier=o=>'heaumes-'+(String(o.nom||'chevalier').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,' ').trim().toLowerCase().replace(/ /g,'-').slice(0,40)||'chevalier')+'-'+({nette:'image'}[o.maniere]||o.maniere||'tableau')+'.jpg'
  Z.consigne=()=>Z.fichiers?'':'Pour l\u2019avoir dans tes photos : laisse le doigt dessus, puis « Enregistrer ».'
  Z.enregistrer=async o=>{
   const d=Z.fichiers;if(!d||!o.blob)return Z.consigne();try{await d.save({filename:Z.nomFichier(o),data:o.blob});return 'C\u2019est gardé dans ton appareil.'}
   catch(e){const c=e?.code;if(c==='declined')return 'D\u2019accord, rien n\u2019est parti. Il reste dans ton album.';if(c==='rate_limited')return 'Un instant : une demande est déjà ouverte. Recommence dans un moment.';if(c==='too_large'||c==='bad_request')return 'Cette image n\u2019a pas pu partir. Laisse le doigt dessus, puis « Enregistrer ».';Z.fichiers=null;dire();return Z.consigne()}}
  Z.exposition=(o,actes)=>{const im=make('img','');im.alt='Ton tableau'+(o.nom?' : '+o.nom:'');im.decoding='async';if(grand)URL.revokeObjectURL?.(grand);grand=null;im.src=o.blob?grand=URL.createObjectURL(o.blob):o.toile.toDataURL('image/jpeg',.92);im.draggable=true;const mot=make('p','consigne12p',Z.consigne());mot.setAttribute('role','status');const e=el9('div','vitrine12p',el9('div','cimaise12p',im),mot,el9('div','actes12p',...actes));e.mot=mot;return e}
  const etats=q=>!q||q.refus?'L\u2019album n\u2019a pas pu le garder.':q.plein?'Ton album est plein : choisis le tableau dont il prendra la place.':q.visite?'Il entrera dans ton album à la fin de la visite.':q.abri||carnet.etat==='en ligne'?'Il est dans ton album.':'Il est dans ton album, mais cet appareil n\u2019a plus de place : il s\u2019effacera avec le jeu. Garde-le ailleurs.'
  function exposer(o){
   const S=Z.actif,q=o.range,la=q&&(q.i>=0||q.id),actes=e=>{const garder=Z.fichiers?bouton('',async()=>{bruit('choix');garder.disabled=true;const m=await Z.enregistrer(o);garder.disabled=false;e.mot.textContent=m},'Garder sur mon appareil'):null,jeter=la?bouton('ote12p',()=>{if(!jeter.sur){jeter.sur=true;jeter.textContent='Oui, le jeter';jeter.classList.add('sur');bruit('refus');return}bruit('retour');if(q.i>=0)oeuvres12.retirer(q.i);else oeuvres12.renoncer(q.id);reprendre()},'Jeter'):null
     return [bouton('',()=>{bruit('choix');reprendre()},'Une autre'),garder,q?.i>=0&&partie.courante!=='visite'?bouton('',()=>{bruit('destination');Z.fermer();galerie12.accrocher(q.i)},'L\u2019accrocher chez moi'):q?.plein?bouton('',()=>{bruit('ouvre');Z.fermer();galerie12.placer(q.id)},'Lui faire une place'):null,jeter,bouton('gold',()=>{bruit('retour');Z.fermer()},'C\u2019est fini')].filter(Boolean)}
   const e=Z.exposition(o,[]),ligne=e.lastChild,remplir=()=>{if(!e.isConnected||Z.actif!==S){Z.guetteurs.delete(remplir);return}ligne.replaceChildren(...actes(e));if(!e.mot.textContent||!Z.fichiers)e.mot.textContent=Z.consigne();else if(Z.fichiers&&e.mot.textContent.startsWith('Pour l\u2019avoir'))e.mot.textContent=''}
   e.prepend(make('p','titre12p',etats(q)));oeuvre.replaceChildren(e);oeuvre.hidden=false;O.classList.add('expose12p');Z.guetteurs.add(remplir);remplir();ligne.querySelector('.gold')?.focus?.({preventScroll:true})
  }
  function reprendre(){const S=Z.actif;if(!S)return;S.oeuvre=S.glisse=null;cadre.style.transform='';S.graine=1+Math.floor(Math.random()*90);S.sale=9;oeuvre.hidden=true;oeuvre.replaceChildren();pinceau.hidden=true;O.classList.remove('peint12p','expose12p');cleCadre='';montrer()}
  Z.suites.push((quoi,S,d)=>{
   if(quoi==='ouvre'){tab='pose';genre=P.liste[S.pose]?.genre||'debout';O.hidden=false;O.classList.remove('peint12p','expose12p');oeuvre.hidden=true;cleCadre='';const n=keep.get('aide12',0);aide.textContent=globalThis.matchMedia?.('(pointer:coarse)').matches?'Un doigt pour tourner, deux pour t\u2019approcher.':'Glisse pour tourner autour de toi, la molette pour t\u2019approcher, Maj pour déplacer.';aide.classList.toggle('vu',n>=3);if(n<3)keep.set('aide12',n+1);montrer(false);later(()=>aide.classList.add('vu'),7000)}
   else if(quoi==='ferme'){O.hidden=true;cadre.style.transform='';doigts.clear();place=null;oeuvre.replaceChildren();O.classList.remove('peint12p','expose12p');if(grand){URL.revokeObjectURL?.(grand);grand=null}}
   else if(quoi==='image'){baton(d);if(S.oeuvre){couvrir(S,d);return}if(!M.chaud&&S.t>.8&&!(S.pasM=(S.pasM||0)+1&3)){M.suite??=M.preparer();try{M.suite.next()}catch(e){M.chaud=true}}
    if(tab==='cadrage'&&S.sale>0)for(const [r,lire] of suivis)if(r!==document.activeElement)r.value=lire()}})
  const rond=bouton('peindre9',()=>{bruit('ouvre');Z.ouvrir()},svg(dessins.peindre));rond.id='peindreButton';rond.setAttribute('aria-label','Peindre');rond.title='Peindre';$('#cityTools')?.append(rond)
  const apresDuel=bouton('',()=>{bruit('ouvre');Z.ouvrir({pose:ended9&&!ended9.win&&!ended9.draw?'boude':'victoire'})},'Peindre');apresDuel.id='peindreFin';$('#finish .row')?.insertBefore?.(apresDuel,$('#again'))
 }
}
//@@ galerie.js
'use strict'
const galerie12={honneur:null,cases:new Map(),n:0,texture:null,matiere:null,vu:-1,attend:''}
{
 const A=galerie12,O=oeuvres12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',nn=i=>String(i).padStart(2,'0'),mien=k=>typeof k==='string'&&k.startsWith('oeuvre12_'),riche=!R.software&&manieres12.pret&&dom&&typeof Image==='function',plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):0
 const cles=i=>Object.keys(O.tailles).map(t9=>'oeuvre12_'+t9+'_'+nn(i)),oublier=i=>{for(const k of cles(i)){boites9.delete(k);teignable9?.delete?.(k);etude29.places.delete(k);photos.delete('meuble:'+k)}}
 for(let i=0;i<O.max;i++)for(const k of cles(i)){const G=nidGoods[k],t9=k[9];if(!G)continue;Object.defineProperty(G,'size',{get:()=>[O.large(i,t9),.12],configurable:true})}
 const COTE=2048;let suite=0
 const preparer=()=>{
  if(!riche)return;const L=O.auMur();if(!L.length){for(const i of A.cases.keys()){delete peints9['oeuvre12-'+i];oublier(i)}A.cases.clear();return}
  const n=L.length<=4?2:L.length<=9?3:L.length<=16?4:5;if(n!==A.n){A.n=n;for(const i of A.cases.keys())delete peints9['oeuvre12-'+i];A.cases.clear()}
  for(const [i,c] of [...A.cases])if(!L.includes(i)||c.id!==O.de(i)?.id){A.cases.delete(i);delete peints9['oeuvre12-'+i];oublier(i)}
  const c=COTE/n,pris=new Set([...A.cases.values()].map(q=>q.p));for(const i of L)if(!A.cases.has(i)){let p=0;while(pris.has(p))p++;pris.add(p);const e=O.de(i),[w,h]=O.dimensions(e,c-16),x=(p%n)*c+8,y=Math.floor(p/n)*c+8;A.cases.set(i,{p,id:e.id,x,y,w,h,fait:false});peints9['oeuvre12-'+i]=[x,y,w,h];oublier(i)}
  if(!A.toile){A.toile=make('canvas');A.toile.width=A.toile.height=COTE;const g=A.toile.getContext('2d');g.fillStyle='#8d7a5e';g.fillRect(0,0,COTE,COTE);const t=A.texture=new T.CanvasTexture(A.toile);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());A.u={...interieur.u,uTableaux:{value:t},uPretes:{value:new T.Vector3(1,0,0)}};A.matiere=matiereInterieure(A.u)}
  peindre()
 }
 const peindre=()=>{const moi=++suite,pas=async()=>{for(const [i,c] of A.cases){if(moi!==suite)return;if(c.fait)continue;c.fait=true;const k=await O.peindre(i,max(c.w,c.h));if(moi!==suite){c.fait=false;return}if(k&&A.cases.get(i)===c){const g=A.toile.getContext('2d');g.drawImage(k,c.x-6,c.y-6,c.w+12,c.h+12);g.drawImage(k,c.x,c.y,c.w,c.h);A.texture.needsUpdate=true;R.invalidate?.()}await new Promise(f=>plusTard(f,70))}};pas().catch(e=>console.error('galerie',e))}
 A.prete=()=>[...A.cases.values()].every(c=>c.fait)
 listeners.push((n,e)=>{if(n==='draw'&&A.texture){const ici=!!roomNow;if(ici)A.la=true;else if(A.la){A.la=false;A.texture.dispose()}}
  if(n==='oeuvres'&&riche){for(const [i,c] of [...A.cases])if(e?.i===i||!O.de(i)||c.id!==O.de(i).id)oublier(i);clearTimeout(A.tard);A.tard=plusTard(()=>{if(roomNow&&roomNow===nidR&&!A.occupe)nidBuild()},300)}})
 const habiller=g=>g.traverse(m=>{if(m.isMesh&&A.matiere&&m.material===interieur.matiere)m.material=A.matiere})
 const poserHonneur=()=>{
  if(A.honneur){const g=A.honneur;town.remove(g);g.traverse(m=>m.geometry?.dispose());A.honneur=null;if(home.hung)home.hung=home.hung.filter(q=>q!==g)}const i=O.expo.h,e=i>=0?O.de(i):null;if(!e||!builtTown||!home.foyer)return
  const r=O.ratio(e),[w,h]=r<1?[.70,.70/r]:r>1?[1.04,1.04/r]:[.80,.80],q=large9(O.cadre3(e)),g=group(town,home.x+home.foyer.x,1.668+q+h/2,home.z+home.d/2-.845),M=metier9();g.rotation.x=.135;O.forme(M,i,w,h,{cordon:0});M.build(g);g.userData={q:home.k,face:[0,1],honneur12:true};habiller(g);(home.hung??=[]).push(g);A.honneur=g;g.visible=roomNow===home;R.invalidate?.()
 }
 {const b0=nidBuild;nidBuild=function(){A.occupe=true;try{preparer();b0();for(const g of nidMeshes)if(mien(g.userData.nid?.k))habiller(g);if(nidR===home)poserHonneur()}finally{A.occupe=false}}}
 {const s0=stagePhoto;stagePhoto=(k,cle)=>{const r=s0(k,cle);if(k==='meuble'&&mien(cle)&&riche)later(()=>vignette(cle),40);return r}}
 const vignette=async cle=>{const c=photos.get('meuble:'+cle),i=+cle.slice(-2);if(!c?.getContext)return;const k=await O.encadree(i,170);if(!k)return;const g=c.getContext('2d'),q=min(190/k.width,190/k.height);g.clearRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(k,(c.width-k.width*q)/2,(c.height-k.height*q)/2,k.width*q,k.height*q)}
 const ouEst=i=>{const L=[];if(O.expo.h===i)L.push('h');for(const P of nidTous())for(const o of P||[])if(mien(o.k)&&+o.k.slice(-2)===i&&!L.includes(o.k[9]))L.push(o.k[9]);return L};A.ouEst=ouEst
 const ouvrir=()=>{const k=$('#kit');if(k&&!$('#menu').open)k.click();accueil.vue='tableaux';accueil.redire()}
 A.placer=id=>{A.vu=-1;A.attend=id||'';ouvrir()}
 A.accrocher=(i,ou)=>{
  if(!ou){A.vu=i;A.attend='';ouvrir();return true}
  if(!O.liste[i]||partie.courante==='visite')return false
  const chezMoi=roomNow&&(roomNow===nidR)&&!pastime&&(ou!=='h'||roomNow===home),poser=()=>{
   if(ou==='h'){O.honorer(i);const w=toWorld(home.x+1.5,home.z+home.d/2-3.1);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+PI-.35});here=toTown(a.x,a.z);yaw=gateAngle-.30;pitch=.02;zoom=5.2;for(const l of a.legs){l.px=null;l.swing=null}say('Au-dessus de ta cheminée',2.4);tone(523,784,.3,'triangle',.06);return}
   const k='oeuvre12_'+ou+'_'+nn(i);nid.stock[k]=(nid.stock[k]||0)+1;const q=nidTake(k);if(q){nidStart(q);say('Fais-le glisser le long du mur',2.6)}else nidSave()}
  if(chezMoi){oldPause=false;if($('#menu').open)$('#menu').close();later(poser,60)}
  else if(roam.active&&(roomNow===home||etages.ouvert.includes(roomNow?.k))&&ou==='h'){oldPause=false;$('#menu').close();veil(()=>{etages.aller('logis');poser()})}
  else accueil.partir(()=>{const d=doors.find(o=>o.id==='logis');accueil.surPlace(d.x,d.z,atan2(-d.x,-(d.z-67))+PI);accueil.entrer('logis');later(poser,80)})
  return true}
 A.decrocher=i=>{let n=0;if(O.expo.h===i){O.honorer(-1);n++}for(const P of nidTous())for(let j=(P||[]).length-1;j>=0;j--)if(mien(P[j].k)&&+P[j].k.slice(-2)===i){P.splice(j,1);n++}for(const k of cles(i))if(nid.stock[k]){delete nid.stock[k];n++}if(n){nidSave();if(roomNow&&roomNow===nidR)nidBuild()}return n}
 if(typeof visite==='object')visite.etapes.push(()=>{
  if(!visite.soi)return [];const n=O.auMur().length;if(!n)return [];const d=u=>ease(clamp(u)),L=[]
  if(O.expo.h>=0&&O.de(O.expo.h)&&home.foyer){const x=home.x+home.foyer.x,z=home.z+home.d/2;L.push({titre:'Son portrait',sous:'Au-dessus de la cheminée',t:5.2,lieu:{salle:'logis',coin:true},oeil:u=>[x-mix(1.7,.5,d(u)),mix(1.55,1.95,d(u)),z-mix(4.4,2.7,d(u))],but:()=>[x,2.12,z-.7]})}
  const P=(nid.pose||[]).filter(o=>mien(o.k)&&O.de(+o.k.slice(-2))).sort((p,q)=>q.k[9].localeCompare(p.k[9]))[0];if(P){const nx=-sin(P.h),nz=-cos(P.h),X=home.x+P.x,W=home.z+P.z,tx=nz,tz=-nx;L.push({titre:'Peint par Maître Lucas',sous:n>1?n+' tableaux au mur':'Un tableau au mur',t:4.8,lieu:{salle:'logis',coin:true},oeil:u=>{const q=mix(3.2,2.0,d(u)),s=mix(.9,-.15,d(u));return [clamp(X+nx*q+tx*s,home.x-home.w/2+.4,home.x+home.w/2-.4),P.y,clamp(W+nz*q+tz*s,home.z-home.d/2+.4,home.z+home.d/2-.4)]},but:()=>[X,P.y,W]})}
  return L})
 if(dom&&riche&&typeof accueil==='object'){
  let ote=-1,choix=-1,grand=null,dit='';const mois=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],date=q=>{if(!q)return '';const d=new Date(q);return d.getDate()+' '+mois[d.getMonth()]},K=cadres12
  const revenir=o=>{A.vu=-1;ote=-1;dit='';o.bruit('retour');accueil.redire()}
  let montree='';const montrer=async(i,cadre)=>{const e=O.liste[i],cle=e.id+e.c+e.b;if(montree!==cle)A.blob=null;const c=await O.encadree(i,e.f==='paysage'?1200:1100);if(A.vu!==i||!cadre.isConnected)return;if(!c){cadre.replaceChildren(make('p','note12p','Cette image n\u2019est pas revenue sur cet appareil.'));return}
   c.toBlob(b=>{if(A.vu!==i||!cadre.isConnected||!b)return;if(grand)URL.revokeObjectURL(grand);const im=make('img','');im.alt='Ton tableau';im.src=grand=URL.createObjectURL(b);A.blob=b;montree=cle;cadre.replaceChildren(im);cadre.classList.add('la12p')},'image/jpeg',.92)}
  const offrir=(o,i)=>{if(typeof offerts12!=='object')return null;const {el2,bouton,bruit,rayon,coche}=o,e=O.liste[i],L=offerts12.connus().slice(0,12),q=e.o&&personne(e.o);if(q&&!L.includes(e.o))L[min(L.length,11)]=e.o;return rayon('L\u2019offrir','',...L.map(id=>coche(bouton('puce',()=>{const deja=e.o===id;bruit(offerts12.offrir(i,deja?'':id)?deja?'choix':'destination':'refus');accueil.redire()},personne(id).name),e.o===id)),make('p','note12p',q?offerts12.recu(e.o)?'Ta copie est au mur, chez '+q.name+'.':'Une copie attend '+q.name+'. Passe lui dire bonjour.':L.length?'Maître Lucas en peindra une copie : celui-ci reste à toi.':roam.active?'Parle d\u2019abord à quelqu\u2019un, en ville.':'En ville, tu pourras le donner à ceux que tu connais.'))}
  const seul=(o,i)=>{
   const {el2,bouton,bruit,rayon,coche}=o,e=O.liste[i],L=ouEst(i),cadre=el2('div','tableau12p'),puce=(on,fn,nom)=>coche(bouton('puce',fn,nom),on);cadre.append(make('i','attend12p'));if(grand&&montree){const im=make('img','');im.alt='Ton tableau';im.src=grand;cadre.replaceChildren(im);cadre.classList.add('la12p')}montrer(i,cadre).catch(e=>console.error('galerie',e))
   const regle=(k,v)=>()=>{O.changer(i,{[k]:v});bruit('choix');accueil.redire()},garder=peintre12.fichiers?bouton('puce',async()=>{bruit('choix');if(!A.blob)return;dit=await peintre12.enregistrer({blob:A.blob,nom:e.n,maniere:e.m});accueil.redire()},'Garder sur mon appareil'):null
   const fiche=el2('div','fiche12p',el2('p','plaque12p',make('strong','',manieres12.liste[e.m].nom),make('span','',[e.l,date(e.q)].filter(Boolean).join(' · '))),
    O.abri(i)?null:make('p','note12p alerte12p','Cet appareil n\u2019a plus de place : cette image s\u2019effacera avec le jeu. Garde-la ailleurs, ou jettes-en une autre.'),
    rayon('L\u2019accrocher chez toi','',puce(L.includes('h'),()=>{bruit('destination');A.accrocher(i,'h')},'Sur la cheminée'),...Object.entries(O.tailles).map(([k,t9])=>puce(L.includes(k),()=>{bruit('destination');A.accrocher(i,k)},t9.nom)),L.length?bouton('puce ote12p',()=>{A.decrocher(i);bruit('choix');accueil.redire()},'Le décrocher'):null),
    rayon('Son cadre','',...Object.entries(K.liste).map(([k,q])=>puce(e.c===k,regle('c',k),q.nom))),rayon('Son bandeau','',...Object.entries(K.bandeaux).map(([k,q])=>puce(e.b===k,regle('b',k),q.nom))),
    rayon('Le garder ailleurs','',garder,make('p','note12p',dit||(garder?'Une belle image de lui, dans son cadre.':peintre12.consigne()))),
    offrir(o,i),
    rayon('Le jeter','',bouton('puce ote12p'+(ote===i?' sur':''),()=>{if(ote!==i){ote=i;bruit('refus');accueil.redire();return}O.retirer(i);revenir(o)},ote===i?'Oui, le jeter pour de bon':'Le jeter'),ote===i?make('p','note12p',L.length?'Il quittera aussi tes murs.':'On ne pourra pas le reprendre.'):null))
   return el2('div','galerie12p seul12p',cadre,fiche)}
  const mur=o=>{
   const {el2,bouton,bruit}=o,visite9=partie.courante==='visite',n=O.nombre(),page9=el2('div','galerie12p'),attend=!visite9&&O.attente.length&&n>=O.max?O.attente.find(([e])=>e.id===A.attend)||O.attente[0]:null,peu=visite9?[]:O.fragiles()
   page9.append(make('p','note12p',visite9?'Tu es en visite : ton album t\u2019attend chez toi.':attend?'Ton album est plein. Touche le tableau dont le nouveau prendra la place.':n?n+(n>1?' tableaux':' tableau')+' sur '+O.max+'. Touche une toile pour la voir de près.':'Ton mur est nu. Prends la pose : le tableau se peint sous tes yeux.'))
   if(peu.length)page9.append(make('p','note12p alerte12p',peu.length>1?'Cet appareil n\u2019a plus de place : '+peu.length+' tableaux s\u2019effaceront avec le jeu. Garde-les ailleurs, ou jettes-en d\u2019autres.':'Cet appareil n\u2019a plus de place : un tableau s\u2019effacera avec le jeu. Garde-le ailleurs, ou jettes-en un autre.'))
   if(visite9)return page9;const g=el2('div','mur12p');for(let i=0;i<O.max;i++){const q=O.liste[i];if(!q){if(i<max(8,Math.ceil((n+1)/4)*4)&&i<O.max)g.append(make('div','vide12p',''));continue}
    const b=bouton('oeuvrette12p '+q.f+(choix===i?' choix12p':''),()=>{if(attend){if(choix!==i){choix=i;bruit('choix');accueil.redire();return}O.remplacer(i,attend[0].id);A.attend='';choix=-1;bruit('destination');accueil.redire();return}A.vu=i;ote=-1;dit='';montree='';bruit('ouvre');accueil.redire()});b.setAttribute('aria-label',(attend?'Prendre la place du tableau ':'Tableau ')+(i+1)+(q.l?', '+q.l:''));const s=make('span','');b.append(s,make('small','',choix===i&&attend?'Prendre sa place ?':ouEst(i).length?'Au mur':q.o&&typeof personne==='function'&&personne(q.o)?(typeof offerts12==='object'&&offerts12.recu(q.o)?'Chez ':'Pour ')+personne(q.o).name:q.l||'Tableau '+(i+1)));g.append(b);attente.push([i,s])}
   page9.append(g);avancer();return page9}
  accueil.vues.tableaux={titre:'Tes tableaux',
   corps(o){if(A.vu>=0&&(partie.courante==='visite'||!O.liste[A.vu]))A.vu=-1;return A.vu>=0?seul(o,A.vu):mur(o)},
   pied(o){const {bouton,bruit,el2}=o;if(A.vu>=0)return [bouton('large',()=>revenir(o),'Tous les tableaux')];const peut=peintre12.peut(),b=bouton('gold large',()=>{bruit('destination');oldPause=false;$('#menu').close();later(()=>peintre12.ouvrir(),30)},'Prendre la pose ici');b.disabled=!peut;return peut?[b]:[el2('p','note12p',peintre12.pourquoi())]}}
  const attente=[];let enRoute=false;const avancer=async()=>{if(enRoute)return;enRoute=true;try{while(attente.length){const [i,s]=attente.shift();await new Promise(f=>plusTard(f,16));if(!s.isConnected)continue;const c=await O.encadree(i,260);if(!s.isConnected)continue;if(!c){s.replaceChildren(make('i','perdue12p'));continue}const k=make('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);s.replaceChildren(k)}}catch(e){console.error('galerie',e)}finally{enRoute=false}}
  accueil.medailles.push(['tableaux','Tes tableaux']);peintre12.guetteurs?.add(()=>{if(accueil.ouvert&&accueil.vue==='tableaux'&&A.vu>=0)accueil.redire()})
 }
}
//@@ lucas.js
'use strict'
const lucas12={x:-11.5,z:59.5,cap:-2.085,rayon:1.6,modele:null,toile:null,vu:0}
if(typeof auComptoir==='object')auComptoir.lucas='taverne'
{
 const L=lucas12,s=sin(L.cap),c=cos(L.cap),ici=(x,z)=>[L.x+c*x+s*z,L.z-s*x+c*z]
 L.modele={x:ici(0,-5.2)[0],z:ici(0,-5.2)[1],h:L.cap+PI}
 const bleu=0x2c5fc4,taches=[0xd8483c,0xf0b43c,0x3f8f4a,bleu,0xf6f0e2,0x7a3fa0]
 if(typeof outils==='object'){
  outils.palette12=(M,on)=>{on(2);M.at(-HX-.02,HY+.045,-.10,0,()=>{M.lathe(0,0,0,[[0,-.008],[.165,-.008],[.172,0],[.165,.008],[0,.008]],0xb07a45,3,28);M.box(.06,.004,.13,.12,.02,.08,0xb07a45,3,{ry:.4});for(let i=0;i<6;i++){const a=-1.9+i*.62;M.ball(.112*sin(a),.016,-.112*cos(a),.030,.014,.026,taches[i],0,10)}M.ball(.02,.013,.02,.045,.008,.035,0x6f8fd0,0,10)})}
  outils.pinceau12=(M,on)=>{on(3);M.cyl(HX,HY,-.10,.0085,.011,.36,0x8a4a22,3,9,{rx:PI/2-.10});M.cyl(HX,HY+.021,-.300,.013,.012,.05,0xd9a441,0,11,{rx:PI/2-.10});M.ball(HX,HY+.027,-.345,.017,.017,.036,bleu,0,10)}}
 if(typeof metiers==='object')metiers.peint12=(Q,n,T9)=>{
  const u=cadence(T9,6.4),k=ease(clamp((u-.50)/.07))-ease(clamp((u-.62)/.07)),m=ease(clamp((u-.74)/.07))-ease(clamp((u-.95)/.05)),p=1-max(k,m),v=T9*5.4
  mainG(Q,-.20,.80+.01*sin(T9*1.7),-.24);Q.ogx=.14;Q.ogz=.10
  mainD(Q,mix(mix(.14+.085*sin(v*.5)*p,-.10,k),.20,m),mix(mix(1.03+.10*sin(v*.31)+.018*sin(v),.93,k),1.26,m),mix(mix(-.37-.02*sin(v),-.30,k),-.44,m));Q.odx=mix(mix(.25,-.55,k),1.2,m);coudes(Q,.75,-.5,.35)
  Q.urx=mix(-.05,.10,m);Q.ury=.06*p;Q.trx=mix(mix(-.02,-.24,k),.10,m);Q.try=mix(-.05,.10,m);Q.trz=.05+.13*m;Q.clin=max(Q.clin,.55*m);Q.sourcil=.25+.5*m;Q.bouche=.12*p*(.5+.5*sin(v*.23));Q.py=.004*sin(T9*2.1)}
 if(coupes.boucles)coupes.sousberet12=(M,o,c,y)=>{const a_lui=Object.hasOwn(M,'nappe'),n0=M.nappe,H=y+.115;M.nappe=function(f,...r){return n0.call(this,(u,v)=>{const p=f(u,v);if(p[1]>H){p[1]=H+(p[1]-H)*.2;const q=hypot(p[0],p[2]);if(q>.25){p[0]*=.25/q;p[2]*=.25/q}}return p},...r)};try{coupes.boucles(M,o,c,y)}finally{if(a_lui)M.nappe=n0;else delete M.nappe}}
 mises.lucas={taille:[1.05,1.0],port:{urx:-.03,trz:.05,sourcil:.3},spec:{style:coupes.boucles?'sousberet12':'boucles',hair:0x7a4a26,hat:null,beard:'crocs',beardColor:0x6a3e20,top:0xf4ead2,coupe:'sobre',c3:0xf4ead2,sleeves:0xf4ead2,manche:'revers',m2:0xe6d6b4,m3:0xe6d6b4,basque:'plis',b3:0xe6d6b4,low:0x3d4f73,trim:0xe6d6b4,col:'rabat',colC:0xffffff,belly:.03,belt:0x7a4a2c,held:['palette12','pinceau12'],nez:[.040,.038,.052],iris:0x3a6aa0,cils:true,bouche:{biais:1,w:.05}}}
 parures.lucas=(M,os)=>{
  os('tete')
  const neuf=typeof peau19!=='undefined'&&peau19;if(neuf)minois19.beret(M,0x24468c,{av:37,co:31,ar:25,k:.026,cote:62,R:.415,tire:.070,bande:0x18305f,mou:.011})
  else{M.at(-.055,YT+.200,.015,0,()=>{matiere5(M,'feutre',4);M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.262],[.22,.385],[.48,.372],[.78,.21],[1,0]])(v),y=courbe7([[0,-.045],[.2,.0],[.45,.055],[.78,.098],[1,.104]])(v)-.030*max(0,-sin(h))*(1-v);return [r*sin(h),y,-r*cos(h),.88+.12*v]},M.fin?36:14,M.fin?9:5,0x24468c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe();M.cyl(.0,.118,0,.010,.014,.042,0x24468c,9,6)},{rz:.27});M.lathe(0,YT+.128,0,[[.262,-.012],[.282,-.002],[.284,.026],[.268,.036]],0x18305f,9,16,{rz:.05});for(const f of [-1,1])M.ball(f*.176,YT-.052,-.232,.024,.021,.019,bleu,0,7)}
  if(M.fin){const P=neuf?[minois19.sur(124,17,.040),minois19.sur(88,15,.050),minois19.sur(56,13,.074)]:[[.262,YT+.075,.10],[.292,YT+.060,-.06],[.300,YT+.052,-.20]],[p,q]=[P[1],P[2]],e=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize(),L=(k,r)=>[q[0]+e.x*k,q[1]+e.y*k,q[2]+e.z*k];tube5(M,P,()=>.0075,0x8a4a22,3,6);M.strand([L(-.004),L(.026)],()=>.0095,0xd9a441,0,7);M.strand([L(.024),L(.042),L(.066)],u=>.0105*(1-.8*u*u),0xf0b43c,0,7)}
  os('buste');M.lathe(0,0,0,[[.108,.985],[.158,1.005],[.150,1.062],[.098,1.082]],0xc23b2e,9,14,{sz:.93});M.ball(.03,1.0,-.165,.032,.030,.024,0xc23b2e,9,7);M.sheet([[.02,1.0,-.175],[.075,.90,-.205],[.015,.87,-.205]],0xc23b2e,9);M.sheet([[.03,1.0,-.172],[.0,.89,-.208],[-.045,.91,-.205]],0xa8302a,9)
  if(M.fin){const r=dice(23);for(let i=0;i<13;i++){const x=r(-.15,.15),y=r(.62,.92),k=r(.010,.024);M.ball(x,y,-.176-.030*cos(x*9)-.004,k*1.2,k,.006,taches[i%6],0,5)}}}
 lodge({id:'lucas',name:'Maître Lucas',job:'peintre',at:[L.x,L.z],turn:L.cap,do:'peint12',spec:{skin:skins[1],hair:hairs[1],style:'court',beard:'moustache',top:0xf4ead2,low:0x3d4f73,hat:'beret',hatColor:0x24468c,scarf:0xc23b2e,laugh:true},lines:['Ne bouge plus ! \u2026 Trop tard, tu as bougé.','J\u2019ai du bleu dans la moustache ? C\u2019est du ciel. Il en reste toujours un peu.','Un chevalier, un cadre, et plus personne ne t\u2019oublie.']})
 works.push(()=>{
  const g=L.coin=group(town,L.x,0,L.z),M=new Mason();g.rotation.y=L.cap;g.userData.q='coeur';const b=0xa9713f,b2=0x7a4a2c
  const E=[-.34,-.94,.42]
  M.at(E[0],0,E[1],E[2],()=>{
   for(const f of [-1,1])M.strand([[f*.42,0,.12],[f*.22,.95,-.02],[f*.05,1.94,-.15]],()=>.021,b,3,10);M.strand([[0,0,-.62],[0,1.0,-.33],[0,1.86,-.15]],()=>.018,b2,3,9);M.box(0,.56,.06,.62,.035,.05,b,3);M.box(0,.735,.075,.70,.040,.115,b,3);M.box(0,.755,.128,.70,.022,.016,b2,3);M.box(0,1.90,-.115,.13,.07,.06,b2,3)
   for(let i=0;i<4;i++)M.cyl(-.22+i*.15,.770,.095,.007,.009,.15,[0xc23b2e,0x2c5fc4,0xf0b43c,0x3f8f4a][i],0,8,{rz:PI/2,ry:.1*i})
   M.box(0,1.27,-.062,.80,1.0,.026,0xd9c49a,3,{rx:-.10})})
  M.at(.62,0,-.42,.3,()=>{M.lathe(0,.4775,0,[[0,0],[.182,0],[.197,.012],[.201,.028],[.194,.042],[.18,.047],[0,.045]],b,3,24);for(let i=0;i<3;i++){const h=i*2.1+.4;M.cyl(.13*sin(h),.24,.13*cos(h),.018,.022,.50,b2,3,9,{rx:-.10*cos(h),rz:.10*sin(h)})}
   for(const [x,z,q,k] of [[-.08,-.05,0xd8483c,1],[.07,-.08,bleu,1.1],[.02,.08,0xf0b43c,.9],[-.10,.07,0x3f8f4a,.8]]){M.lathe(x,.522,z,[[.040*k,0],[.048*k,.02],[.046*k,.085*k],[.050*k,.092*k],[.044*k,.094*k],[.042*k,.080*k]],0xe8dcc2,0,18);M.disc(x,.522+.080*k,z,.043*k,q,0,18);M.strand([[x+.046*k*sin(k*9),.522+.088*k,z+.046*k*cos(k*9)],[x+.052*k*sin(k*9),.522+.070*k,z+.052*k*cos(k*9)],[x+.050*k*sin(k*9),.522+.030*k,z+.050*k*cos(k*9)]],u=>.009*k*(1-.55*u),q,0,7)}
   M.lathe(.12,.522,.06,[[.034,0],[.042,.02],[.036,.12],[.042,.135],[.036,.136],[.031,.118],[0,.112]],0x9a6a3c,0,16);for(let i=0;i<4;i++)M.cyl(.12+.02*cos(i*1.7),.72,.06+.02*sin(i*1.7),.005,.007,.22,[b,b2,0xc23b2e,0x24468c][i],0,7,{rx:.12*cos(i*2.1),rz:.14*sin(i*2.1)})})
  M.at(.98,0,.28,-.4,()=>{M.box(0,.16,0,.52,.30,.34,b,11);for(const y of [.05,.27])M.box(0,y,-.176,.54,.035,.012,b2,3);M.box(0,.309,0,.45,.006,.27,0x24150c,0);for(const f of [-1,1]){M.box(f*.243,.316,0,.034,.020,.34,b2,3);M.box(0,.316,f*.153,.452,.020,.034,b2,3)}for(let i=0;i<5;i++)M.lathe(-.17+i*.085,.24+.03*(i%2),.02*(i%3),[[.030,0],[.030,.52],[.0245,.521],[.0225,.40],[.016,.40],[.0145,.515],[.010,.515],[.009,.40],[0,.40]],[0xf3e6c8,0xe6d2a4,0xf6eed8,0xead9b4,0xf3e6c8][i],9,14,{rx:[.05,-.06,.04,-.05,.03][i],rz:[.10,.04,-.02,-.05,-.11][i]})})
  const petite=(x,z,ry,w,h,C)=>M.at(x,0,z,ry,()=>M.at(0,h/2+.05,0,0,()=>{M.box(0,0,0,w,h,.02,0xf6ecd4,0);M.box(0,h*.22,-.012,w*.92,h*.46,.006,C[0],0);M.box(0,-h*.24,-.012,w*.92,h*.42,.006,C[1],0);M.ball(w*.20,h*.24,-.015,w*.09,w*.09,.005,C[2],0,8);for(let i=0;i<5;i++)M.ball(-w*.34+i*w*.15,-h*.03+.02*(i%2),-.017,w*.08,h*.09,.006,C[3],0,6);for(const s of [-1,1]){M.box(s*w*.5,0,-.006,.030,h+.05,.036,0xe0a03c,0);M.box(0,s*h*.5,-.006,w+.05,.030,.036,0xe0a03c,0)}},{rx:.20}))
  petite(-1.02,.10,.75,.40,.32,[0x8fc0ea,0x6fa04a,0xffe08a,0x3f7a44]);petite(-.86,.52,1.0,.30,.38,[0xf0a878,0x2f5f8f,0xffd070,0x24468c])
  M.at(.52,0,.62,0,()=>{M.lathe(0,0,0,[[.21,0],[.205,.05],[.07,.085],[.045,.13]],0x8a8478,2,24);M.lathe(0,0,0,[[.030,.08],[.027,1.2],[.037,1.25],[.037,1.31],[.026,1.36],[.021,2.42]],b2,3,13)
   const n=10,R1=1.30,rim=u=>{const h=u*tau;return [R1*sin(h),2.05+.032*cos(h*n/2)**2,R1*cos(h)]},teintes=[0x2f5f9f,0xf4ead2],de=M.n;craft.cloth(M,(u,v)=>{const e=rim(u);return [e[0]*v,mix(2.50,e[1],v)+.085*sin(PI*v),e[2]*v]},{lanes:n,down:5,colors:teintes,sway:(u,v)=>.02*v*v});craft.valance(M,u=>rim(u),{lanes:n,colors:teintes,drop:.17,sway:.03});craft.translucide(M,de,.09)
   for(let i=0;i<n;i++){const e=rim(i/n);craft.rope(M,[0,2.27,0],[e[0]*.97,e[1]-.035,e[2]*.97],-.03,.011,b2,2)}M.ball(0,2.56,0,.042,.055,.042,0xe0a03c,0,13)},{rz:.07,rx:-.05})
  const r=dice(9);for(let i=0;i<12;i++){const a=r(0,tau),d=r(.35,1.2);M.disc(d*sin(a)-.2,.011+.0006*i,d*cos(a)-.45,r(.018,.055),taches[i%6],0,13)}
  M.build(g)
  if(typeof document.createElement==='function'&&!R.software){
   const k=make('canvas');k.width=192;k.height=240;const q=k.getContext('2d');if(q?.fillRect){esquisse(q);const t9=new T.CanvasTexture(k);t9.colorSpace=T.SRGBColorSpace;const G=new T.PlaneGeometry(.76,.95),m=L.toile=new T.Mesh(G,new T.MeshLambertMaterial({map:t9})),e=new T.Object3D();e.position.set(E[0],0,E[1]);e.rotation.y=E[2];e.updateMatrix();const h=new T.Object3D();h.position.set(0,1.27,-.047);h.rotation.x=-.10;h.updateMatrix();m.applyMatrix4(h.matrix.premultiply(e.matrix));m.receiveShadow=true;g.add(m);L.dessin=k;L.texture=t9}}
  const o=(x,z,r9)=>{const [X,Z]=ici(x,z);post(X,Z,r9)};o(E[0],E[1]-.10,.40);o(.62,-.42,.24);o(1.0,.28,.32);o(-.95,.30,.26);auvents.push({x:ici(.52,.62)[0],z:ici(.52,.62)[1],c:1,s:0,w:1.2,d:1.2,y0:1.9,y1:2.7})
 })
 function esquisse(q){
  const W=192,H=240,f=(c,...p)=>{q.fillStyle=c;q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.fill()};q.fillStyle='#f3e8cf';q.fillRect(0,0,W,H);const r=dice(5);for(let i=0;i<70;i++){q.fillStyle=['#8fbfe6','#a8cdea','#cfe2ee','#7fb2e0'][i%4];q.fillRect(r(-10,W),r(4,120),r(18,46),r(5,11))}
  f('#d9c49a',[24,150],[24,84],[50,84],[50,150]);f('#3f6aa8',[20,86],[37,44],[54,86]);f('#e2cda2',[66,158],[66,96],[150,96],[150,158]);f('#4a76b4',[60,98],[78,72],[138,72],[156,98]);f('#c8553d',[150,152],[150,108],[184,108],[184,152]);f('#8f3a2a',[146,110],[167,84],[188,110]);for(let i=0;i<5;i++)f('#4a3a30',[74+i*15,112],[80+i*15,112],[80+i*15,128],[74+i*15,128])
  for(let i=0;i<60;i++){q.fillStyle=['#d8b684','#c9a06a','#e6cda0','#b98d5a'][i%4];q.fillRect(r(-10,W),r(156,H),r(16,40),r(4,9))}f('#8fa7b8',[52,206],[62,190],[132,190],[142,206],[130,218],[64,218]);f('#cfe6f2',[62,200],[132,200],[126,192],[68,192]);f('#e8eef2',[92,194],[96,164],[100,164],[104,194])}
 let montre='';const accorder=async()=>{if(!L.dessin||partie.courante==='visite'||!manieres12.pret)return;let i=-1,q=0;oeuvres12.liste.forEach((e,j)=>{if(e&&e.q>q){q=e.q;i=j}});const e=i>=0?oeuvres12.liste[i]:null,cle=e?e.id:'';if(cle===montre)return;montre=cle;const g=L.dessin.getContext('2d');if(!e){esquisse(g);L.texture.needsUpdate=true;return}const k=await oeuvres12.peindre(i,320);if(!k||montre!==cle)return;const r=max(192/k.width,240/k.height);g.fillStyle='#f3e8cf';g.fillRect(0,0,192,240);g.drawImage(k,(192-k.width*r)/2,(240-k.height*r)/2,k.width*r,k.height*r);L.texture.needsUpdate=true;R.invalidate?.()}
 listeners.push((n,e)=>{if(n==='oeuvres'&&roam.active||n==='town'&&e.open)later(()=>accorder().catch(()=>{}),n==='town'?2600:500)})
 const jour=()=>{const h=new Date().getHours();return h<6||h>21?'nuit':h<10?'matin':h>17?'soir':'jour'},mots={
  bienvenue:'Ne bouge plus ! \u2026 Trop tard, tu as bougé. Je suis Lucas. Maître Lucas, les jours de grand bleu. Approche : je peins les chevaliers, et je ne fais pas payer. Le bleu est cher, mais les chevaliers sont rares.',
  jour:['Cette lumière ! Elle ne durera pas. Toi non plus, si tu gigotes. Une image de ce moment ?','J\u2019ai du bleu dans la moustache ? C\u2019est du ciel. Il en reste toujours un peu.','Au théâtre du visage, le heaume est un rideau. Lève-le, pour voir.','Le roi voulait un portrait flatteur. J\u2019ai peint son cheval. Il était ravi. Le cheval aussi.','Tiens-toi comme si personne ne te regardait. Moi, je te regarde.','Un tableau, c\u2019est un duel : on avance, on recule, et il ne faut jamais frapper deux fois au même endroit.','Ton compagnon pose mieux que toi. Ne lui dis pas.'],
  matin:['Le matin, tout est à l\u2019eau. Même l\u2019huile. Une image de ce moment ?','Regarde les toits : du rose, et personne n\u2019est levé pour le voir. Sauf toi, moi et le boulanger.'],
  soir:['L\u2019heure dorée ! Vite, mets-toi là. Même un âne aurait l\u2019air d\u2019un prince.','Le soir allonge les ombres et raccourcit les discours. Ton portrait ?'],
  nuit:['La nuit, je peins au bruit. C\u2019est pour ça que mes hiboux sont si ressemblants.','Une bougie, un visage, le noir autour : il ne faut rien de plus.'],
  neige:['La neige : du blanc sur du blanc. Mon tableau le moins cher. Mets-toi devant, qu\u2019on voie quelque chose.','J\u2019ai les doigts gelés. Mes traits tremblent. Les critiques vont adorer.'],
  nu:['Ta cheminée est toute nue. Je dis ça, je ne dis rien.','J\u2019ai rêvé d\u2019un mur vide. Je me suis réveillé en sueur. C\u2019était le tien ?'],
  riche:n=>n+' tableaux ! Bientôt, il faudra une maison pour tes murs.',
  fini:['Regarde-moi ça. On dirait toi, en plus calme.','Hm. \u2026 Hm ! Je signe où ? Non : signe, toi.','Voilà. Dans cent ans, un enfant demandera qui c\u2019était.','Je n\u2019ai rien inventé. Un peu le menton. Rien d\u2019autre.'],
  presque:['Tu t\u2019en vas ? Bon. Je finirai de mémoire. J\u2019ai une très mauvaise mémoire.']},tire=L9=>{let i;do i=Math.floor(Math.random()*L9.length);while(L9.length>1&&L9[i]===L.dit);return L.dit=L9[i]}
 let causer=null
 const quoiDire=()=>{
  if(!keep.get('lucas12',0)){keep.set('lucas12',1);return mots.bienvenue}const n=oeuvres12.nombre(),r=Math.random();if(n&&!oeuvres12.auMur().length&&r<.35)return tire(mots.nu);if(n>8&&r<.12)return mots.riche(n)
  if(typeof saisons12==='object'&&saisons12.air?.sol>.4&&r<.55)return tire(mots.neige);const h=jour();return tire(h!=='jour'&&r<.6?mots[h]:mots.jour)}
 const lieuLibre=()=>{const m=L.modele,p=settle({x:m.x,z:m.z},.45);return hypot(p.x-m.x,p.z-m.z)<.9?{...p,h:m.h}:null}
 L.poser=()=>{
  const go=()=>{const m=lieuLibre();if(m){accueil.surPlace(m.x,m.z,m.h);for(const n of folk)if(n.id!=='lucas'&&hypot(n.x-m.x,n.z-m.z)<1.3&&!n.fixe){n.x+=1.8;n.z+=1.2}}if(peintre12.ouvrir({pose:'fiere',voile:true})){const S=peintre12.actif;S.lucas=true;if(m){const h=gateAngle+m.h+PI;Object.assign(S.but,{h,d:3.9,f:40,p:.05,x:0,y:.05});Object.assign(S.cam,S.but);peintre12.changer('pose','fiere')}}};veil(go)}
 const surPlace=(u,v)=>ici(u,-v)
 L.cadrer=()=>{
  if(!speech||!roam.active||roomNow)return null;const X=here.x-L.x,Z=here.z-L.z,ju=X*c-Z*s,jv=-X*s-Z*c,g=clamp(atan2(ju,jv),-1.1,1.1),debout=camera.aspect<.8,D=debout?3.5:2.9,K=[-.34,.94],N9=[sin(.42),-cos(.42)];let mieux=-99,pris=0,toile=0
  for(let i=-26;i<=26;i++){const h=i*.1,C=[D*sin(h),D*cos(h)],e=angleDiff(h,g),w=hypot(C[0]-K[0],C[1]-K[1]),vue=((C[0]-K[0])*N9[0]+(C[1]-K[1])*N9[1])/w,q=clamp((K[0]*C[0]+K[1]*C[1])/D/D),cache=hypot(C[0]*q-K[0],C[1]*q-K[1])<.62&&q>.02;let S=1.35*cos(e)-(abs(e)<.2?.12:0)+.95*max(0,vue)-(cache?2.2:0)
   for(let k=3;k<=9;k++){const [x,z]=surPlace(C[0]*k/9,C[1]*k/9);if(!clearView(x,z,a.floor+1.55,.05)&&hypot(C[0]*k/9-K[0],C[1]*k/9-K[1])>.7){S-=.9;break}}
   const m=clamp((ju*C[0]+jv*C[1])/D/D);if(hypot(C[0]*m-ju,C[1]*m-jv)<.75&&m>.12&&hypot(C[0]-ju,C[1]-jv)>2.05)S-=2;if(S>mieux){mieux=S;pris=h;toile=vue}}
  const haut=debout&&$('#talk').getBoundingClientRect?.().top||innerHeight;const V9=toile>.25&&!debout?[-.15,.36]:[-.03,.10],T9=surPlace(...V9),C9=surPlace(V9[0]+D*sin(pris),V9[1]+D*cos(pris)),p=toWorld(...T9),o=toWorld(...C9);speech.shot={yaw:atan2(o.x-p.x,o.z-p.z),zoom:D,pitch:.05,k:5,libre:true,x:p.x-a.x,z:p.z-a.z,y:debout?.02-2.8*clamp(.55-haut/innerHeight,0,.2):-.02};return {angle:pris,score:mieux,toile}}
 const dire=(texte,options,n)=>{if(n)n.auJoueur=.01;speak('Maître Lucas, peintre',texte,options,n);L.cadrer();if(n&&typeof babil7==='function')babil7(n,texte)}
 let d0=0;listeners.push(q=>{if(q!=='draw'||!roam.active||roomNow||hypot(here.x-L.x,here.z-L.z)>18)return;const d=clamp(t-d0,0,.05);d0=t;for(const n of folk){if(n.id==='lucas'||n.fixe||n.absent||n.hors11)continue;const x=n.x-L.x,z=n.z-L.z,q9=hypot(x,z);if(q9<L.rayon+.55&&q9>.05){const k=min(d*1.1,L.rayon+.55-q9)/q9;n.x+=x*k;n.z+=z*k}}})
 L.parler=n=>{
  const O=[['Mon portrait',()=>{hush();L.poser()}],['Ce moment',()=>{hush();if(peintre12.ouvrir())peintre12.actif.lucas=true}],...(partie.courante!=='visite'&&oeuvres12.nombre()?[['Mes tableaux',()=>{hush();galerie12.placer('')}]]:[]),...(causer?[['On cause ?',()=>causer(n)]]:[]),['Une autre fois',hush]]
  dire(quoiDire(),manieres12.pret&&!R.software?O:[['Une autre fois',hush]],n)}
 if(typeof cadre7==='function'){const c0=cadre7;cadre7=function(n){c0(n);if(n?.id==='lucas')L.cadrer()}}
 {const t0=talk;causer=t0;talk=n=>{if(n?.id==='lucas'){if(n.cause&&typeof finit==='function')finit(n.cause);tone(170,150,.12,'triangle',.05);L.parler(n);return}t0(n)}}
 peintre12.suites?.push((quoi,S)=>{if(quoi==='image'&&S.oeuvre?.range)S.peintAvecLui=S.oeuvre.range.i;if(quoi!=='ferme'||!S.lucas)return;const i=S.peintAvecLui,n=folk.find(n=>n.id==='lucas');later(()=>{if(!roam.active||roomNow||speech||pastime||sheet||$('#menu').open||!n||hypot(n.x-here.x,n.z-here.z)>9)return;dire(tire(i===undefined?mots.presque:mots.fini),i>=0&&partie.courante!=='visite'?[['L\u2019accrocher chez moi',()=>{hush();galerie12.accrocher(i)}],['Merci, Maître',hush]]:[['À bientôt',hush]],n)},500)})
}
if(typeof textes7==='object'){
conges7.lucas=['Le soleil tourne. Je tourne avec.','File, tu me fais de l\u2019ombre. \u2026 Non, reste. \u2026 Non, file.','J\u2019ai un ciel qui sèche.']
cadeaux7.lucas=['Un coquillage plein de bleu','C\u2019est le fond du pot. Il y a juste assez de ciel dedans, si tu le fais petit. Garde-le pour un jour gris.']
voix7.lucas=[215,1.15]
textes7.lucas=`
* [neuf] Tourne la tête. L\u2019autre côté. \u2026 Bonjour, pardon. Je commence toujours par la lumière.
* [compagnon] {compagnon} tient la pose mieux que toi. Ne le prends pas mal.
* [cheval] Descends ou reste, mais décide-toi : un cheval, c\u2019est deux fois plus de bleu.
* [gagne] Une victoire ? Ne souris pas si fort, je n\u2019ai plus de blanc.
* [perdu] Une bosse ? Parfait. Une bosse, ça prend très bien la lumière.
* [matin] Le matin, tout le monde a un beau profil. À midi, c\u2019est fini.
* [soir] Encore une heure de doré. Après, je ne réponds plus des visages.
* [nuit] À la lanterne, tout le monde a l\u2019air important. Même mon tabouret.
* [n2] {nom} ! J\u2019ai gardé un fond de bleu. Pour ton heaume, pas pour ma moustache.
* On cause ? Bien. Mais ne bouge pas en causant.
* Je mélange, je mélange. Un jour, je peindrai avec.
* Ce béret ? Il est grand, oui. Il fait de l\u2019ombre à mes idées. Elles poussent mieux.
~ basile Les oiseaux de Basile m\u2019ont pris deux pinceaux. Leur nid est superbe, remarque.
~ aubin Aubin annonce mes tableaux avant que je les finisse. Je cours après sa trompette.
~ odile Odile veut que je peigne des rayures droites. Sur un drap qui bouge ! Je l\u2019admire beaucoup.
= Le bleu
? Pourquoi le bleu est-il si cher ?
Il vient d\u2019une pierre, la pierre d\u2019une montagne, et la montagne de très loin. Moi, je viens de l\u2019auberge.
> Alors garde-le pour le ciel. #doux + | Le ciel en a déjà. Un heaume, lui, n\u2019en reçoit qu\u2019une fois.
> Peins en gris, c\u2019est moins cher. #dur | J\u2019ai essayé tout un hiver. Les gens me demandaient ce que j\u2019avais perdu.
! Son bleu vient d\u2019une pierre, au bout d\u2019une très longue route.
? Et ta moustache, alors ?
Je me penche, elle trempe. En deux ans, j\u2019ai perdu un ciel entier, comme ça.
> Tu pourrais la couper. #direct | Couper la\u2026 ? Assieds-toi. Non, toi, ça va. C\u2019est moi qui dois m\u2019asseoir.
> Elle te va bien, en bleu. + | C\u2019est la première fois qu\u2019on me le dit sans rire. \u2026 Tu ris un peu, là.
? [n2] Il t\u2019en reste beaucoup ?
Un fond de pot. Je le garde pour le jour où tu verras quelque chose qui en vaut la peine.
> Je vais chercher ce jour-là. #patient + | Prends ton temps. J\u2019ai mis un bouchon.
> Et si on l\u2019ouvrait maintenant ? #curieux | *Il ouvre le pot, puis le referme.* Voilà. Tu as vu. Je ne peux pas faire mieux.
= Le portrait du roi
? Le roi t\u2019a vraiment commandé un portrait ?
Commandé, oui. Il a payé le cheval. C\u2019était juste : c\u2019est le cheval qui était sur la toile.
> Et depuis, tu ne fais plus payer ? #curieux + | Depuis, je choisis qui je peins. Ça ne coûte rien, et ça vaut très cher.
> Tu aurais dû flatter le roi. #ruse | J\u2019ai essayé. Le pinceau n\u2019a pas voulu. C\u2019est du poil d\u2019âne, il a son caractère.
! Le roi lui a payé le portrait de son cheval. Depuis, il choisit qui il peint.
? De quoi vis-tu, alors ?
De soupe. Ondine m\u2019en garde un bol, et je repeins l\u2019enseigne de l\u2019auberge.
> Elle est belle, cette enseigne. + | Elle grossit chaque hiver. Au printemps, il faudra élargir la rue.
> Et quand elle sera finie ? #direct | *Il pose son pinceau.* On ne dit pas ça à un peintre qui a faim.
= Bien poser
? Comment fait-on pour bien poser ?
On fait semblant de ne pas poser. C\u2019est très difficile. Le mieux, c\u2019est de penser à son dîner.
> Je penserai à mon dernier duel. #direct | Alors je peindrai des dents serrées. C\u2019est vivant, remarque.
> Au pain de Jehanne ? + | Voilà ! Ne bouge plus ! \u2026 Trop tard. Mais c\u2019était ça, exactement.
! Pour bien poser, il faut penser à son dîner.
? Et si je garde mon heaume ?
Alors je peins le reflet. Dans un beau heaume, il y a toute la place, et moi dedans, tout petit, avec mon béret.
> Tu te peins dans mon casque ? #curieux + | Chut. Personne n\u2019a jamais regardé d\u2019assez près. Toi, maintenant, tu regarderas.
> Je préfère qu\u2019on me voie, moi. | Alors ôte-le. Un visage, ça ne se loue pas, ça se prête.
? [compagnon] Et {compagnon}, ça pose, un compagnon ?
Mieux que personne : ça ne sait pas que ça pose. Je commence par lui, et je t\u2019ajoute après.
> C\u2019est vexant. | Oui. Mais c\u2019est ressemblant.
> Fais-le plus grand que moi. + | Avec plaisir. Je vais manquer de toile, pas d\u2019idées.
= La toile retournée [n1]
? Et cette toile-là, tournée contre la caisse ?
Rien. Un portrait. Je ne l\u2019ai pas fini. Elle a bougé.
> Qui ça, elle ? #curieux + | Quelqu\u2019un qui partait. Elle a tourné la tête pour dire au revoir, et moi, je cherchais mon rouge.
> Je ne demande rien. #doux + | Merci. \u2026 C\u2019est le rouge de son écharpe qui me manquait. Juste ce rouge-là.
! Un portrait attend dans son coin, tourné contre la caisse. Il lui manque un rouge.
? Ce rouge, tu l\u2019as trouvé depuis ?
@doux Tu t\u2019en souviens. \u2026 Odile m\u2019en a montré trente et un. C\u2019était le trente-deuxième.
Odile m\u2019en a montré trente et un. C\u2019était le trente-deuxième.
> On le reconnaîtra en le voyant. #patient + | C\u2019est ce que je me dis tous les matins. Ça fait un beau métier, finalement.
> Finis-la avec un autre rouge. #direct | Ce serait quelqu\u2019un d\u2019autre, alors. Il y a déjà beaucoup de monde qui n\u2019est pas elle.
? [n3] Et si elle revenait ?
Je lui dirais : ne bouge plus. Et cette fois, je serais prêt.
> Tu auras ton rouge. #doux + | *Il hoche la tête.* Et toi, tu tiendras la palette. J\u2019ai confiance en toi. Pas en ma moustache.
> Et si elle bouge encore ? | Alors je peindrai le mouvement. J\u2019ai eu le temps d\u2019apprendre.
`
}
//@@ offerts.js
'use strict'
const offerts12={mots:{
 odile:'*Elle regarde la cape avant le visage.* Le tombé est juste. Qui a peint ça ? Je l\u2019embauche.',
 aldric:'Que c\u2019est beau, tout ce\u2026 *il cherche la couleur* \u2026ce relief !',
 garin:'*Il décroche un marteau. Il accroche le tableau. Le marteau reste par terre.* Hm.',
 jehanne:'Ça ne casse pas, ça, au moins. *Elle le pose très haut quand même.*',
 milo:'C\u2019EST TOI ! T\u2019es chez moi ! T\u2019es au mur ! *Il te montre à toi-même.*',
 isaure:'*Elle le tourne vers l\u2019étagère, pour que les heaumes le voient.* Ils disent que le peintre a triché sur les reflets. Ils sont ravis.',
 aubin:'UN PORTR\u2026 *il se reprend* \u2026un portrait. Je l\u2019annoncerai à midi. Tout bas. Enfin, j\u2019essaierai.',
 basile:'*Il le penche vers la cage.* Regarde qui est là. \u2026 Elle a cligné. Deux fois ! C\u2019est immense.',
 garde1:'Un visage. Deux yeux. Conforme. *Elle le met droit. Elle recule. Elle le remet droit.*',
 garde2:'Comme ça, tu montes la garde à ma place. *Il a déjà l\u2019air plus reposé.*',
 perrine:'OH ! *Elle le montre à toute la rue.* C\u2019est à MOI qu\u2019on l\u2019a donné ! À MOI !',
 aubry:'Qu\u2019est-ce que c\u2019est be\u2026 *Il s\u2019endort debout. Il sourit au tableau.*',
 colas:'Au-dessus des poireaux. C\u2019est la meilleure place. Ils poussent mieux quand on les regarde.',
 thibaud:'*Il s\u2019approche tout près. Il renifle la peinture.* Alors, dis-moi. Ça sent comment ?',
 martin:'Je le mets en face d\u2019Orage. *Il réfléchit.* Il aime bien avoir quelqu\u2019un à regarder de travers.',
 mahaut:'Il est magnif\u2026 a\u2026 a\u2026 *Elle éternue. Le tableau a tenu.*',
 florimond:'\u266a Ô portrait, ô beau portr\u2026 \u266a Ça rime déjà ! Avec lui-même !',
 ysee:'Je l\u2019accroche là où je me cogne, d\u2019habitude. Comme ça, je te dirai bonjour.',
 tibere:'« Et l\u2019on mit son portrait au mur, et le mur en fut content. » Voilà. C\u2019est écrit, maintenant.',
 nine:'Je ne dirai à personne que c\u2019est moi qui l\u2019ai. *Elle ouvre déjà la fenêtre.*',
 bertrande:'Enfin quelque chose de sec. *Elle l\u2019accroche loin des seaux.*',
 anselme:'Quelle allure ! On dirait moi. *Il compte sur ses doigts.* Il y a soixante ans. Ou soixante-dix.',
 clarisse:'*Elle mesure le cadre, de chaque côté.* Égal. Je l\u2019accepte. Cela n\u2019influencera pas mes arbitrages.',
 lison:'Moustique veut dormir dessous. *Moustique dort déjà dessus.*',
 guilhem:'Je ne le vendrai jamais ! \u2026 Même si on m\u2019en offre trente. *Il attend. Personne n\u2019offre trente.*',
 pernelle:'*Elle l\u2019accroche. Elle penche la tête. Elle penche le tableau.* Là. Maintenant, il est droit.',
 safiya:'Un visage que l\u2019on connaît, sur un mur que l\u2019on aime. C\u2019est comme ça qu\u2019un pays commence.',
 goulven:'Hmpf. *Il ôte un filet du mur. Il met le tableau à la place.* \u2026 Hmpf.',
 rozenn:'QUELLE ALLURE ! YANN ! VIENS VOIR ! *Au large, un bateau change de cap.*',
 yann:'*Il le tient du bout des doigts, loin de tout.* J\u2019ai peur de respirer dessus. Pardon. Merci.',
 maelle:'Au-dessus de ma couchette ! *Elle le suspend à un bout. Il tangue.* Ah. Là, il est bien.',
 brune:'La garde est un peu basse. \u2026 *Elle l\u2019accroche en face de la porte.* Ça fera réfléchir les élèves.',
 ondine:'Au-dessus du comptoir ! Comme ça, quelqu\u2019un surveille la caisse. *Elle lui sert un verre.*',
 groslouis:'*Il le garde contre lui un long moment. On ne voit plus que le cadre.* \u2026 Je vais le mettre très haut. Là où je ne peux pas le casser.',
 sibylle:'Théophraste, salue. *Le crocodile ne bouge pas.* Il est bouleversé.'},
 vus:{},poses:[]}
{
 const X=offerts12,O=oeuvres12,A=galerie12,riche=!R.software&&manieres12.pret&&typeof document.createElement==='function'&&typeof Image==='function'
 X.vus=(v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k,s])=>X.mots[k]&&typeof s==='string'&&s.length<20)):{})(keep.get('offerts12',null))
 partie.volet('offerts12',v=>{X.vus=v&&typeof v==='object'?{...v}:{}})
 X.de=id=>partie.courante==='visite'?-1:O.liste.findIndex(e=>e?.o===id)
 X.connus=()=>typeof souvenirs7!=='object'?[]:Object.keys(X.mots).filter(id=>(souvenirs7.g[id]?.n||0)+(souvenirs7.g[id]?.a||0)>0&&personne(id)).sort((p,q)=>(souvenirs7.g[q]?.a||0)-(souvenirs7.g[p]?.a||0))
 X.recu=id=>{const i=X.de(id);return i>=0&&X.vus[id]===O.liste[i].id}
 X.offrir=(i,id)=>{if(id?!X.mots[id]:X.recu(O.liste[i]?.o))return false;if(!O.offrir(i,id))return false;if(id){delete X.vus[id];keep.set('offerts12',X.vus)}return true}
 {const t0=talk;talk=n=>{const i=n?X.de(n.id):-1,e=i>=0?O.liste[i]:null;if(!e||X.vus[n.id]===e.id||typeof dit7!=='function'||typeof service7==='function'&&service7(n))return t0(n)
  X.vus[n.id]=e.id;keep.set('offerts12',X.vus);if(n.cause&&typeof finit==='function')finit(n.cause);n.sourire=2.6;n.hop=.6;if(typeof courrier12==='object')courrier12.aimer?.(n.id,2);tone(392,523,.16,'triangle',.05);dit7(n,X.mots[n.id],[['C\u2019est de bon c\u0153ur',()=>t0(n)],['À bientôt',hush]]);X.accrocheur=n.id}}
 const pans=r=>[[r.w,(s,e)=>[r.x+s,r.z+r.d/2-e],0,[0,1]],[r.d,(s,e)=>[r.x+r.w/2-e,r.z+s],PI/2,[1,0]],[r.d,(s,e)=>[r.x-r.w/2+e,r.z+s],-PI/2,[-1,0]]]
 X.relever=(r,formes)=>{
  const v=V(),K=new T.Matrix4(),A9=new T.Matrix4(),W=r.w/2,D=r.d/2,B=[[],[],[]],note=(k,s0,s1,y0,y1,e0,e1)=>{if(e0<.62&&e1>-.02)B[k].push(s0,s1,y0,y1,e0,e1)};town.updateWorldMatrix?.(true,false);A9.copy(town.matrixWorld).invert()
  for(const m of formes){
   const g=m.geometry,P=g?.attributes?.position;if(!P)continue;m.updateMatrixWorld?.(true);K.multiplyMatrices(A9,m.matrixWorld);const n=P.count,I=g.index,N=I?I.count:n,x=new Float32Array(n),y=new Float32Array(n),z=new Float32Array(n)
   for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(K);x[i]=v.x-r.x;y[i]=v.y;z[i]=v.z-r.z}
   for(let i=0;i<N;i+=3){const a9=I?I.getX(i):i,b9=I?I.getX(i+1):i+1,c9=I?I.getX(i+2):i+2,y0=min(y[a9],y[b9],y[c9]),y1=max(y[a9],y[b9],y[c9]);if(y1<.9||y0>3.1)continue
    const x0=min(x[a9],x[b9],x[c9]),x1=max(x[a9],x[b9],x[c9]),z0=min(z[a9],z[b9],z[c9]),z1=max(z[a9],z[b9],z[c9]);note(0,x0,x1,y0,y1,D-z1,D-z0);note(1,z0,z1,y0,y1,W-x1,W-x0);note(2,z0,z1,y0,y1,x0+W,x1+W)}}
  return {r,B:B.map(L=>Float32Array.from(L))}}
 X.mur=({r,B},l,h,pris=[],creux=.17)=>{
  let best=null;const L=pans(r)
  for(const [k,[len]] of L.entries()){
   const F=B[k],n=F.length,gene=[],porte=[];for(let i=0;i<n;i+=6)(F[i+4]<creux-.02&&F[i+5]<=creux?porte:gene).push(i);const touche=(i,a0,a1,b0,b1)=>F[i+1]>a0&&F[i]<a1&&F[i+3]>b0&&F[i+2]<b1
   for(const y of [1.74,1.62,1.88,2.02])for(let s=0;s<=len/2-l/2-.16;s+=.11)for(const q of s?[-s,s]:[0]){
    const base=abs(q)*.22+abs(y-1.74)*1.1+(k?.35:0);if(best&&base>=best.note)continue
    const a0=q-l/2-.05,a1=q+l/2+.05,b0=y-h/2-.05,b1=y+h/2+.05+.16*l;if(pris.some(p=>p.k===k&&p.s+p.l/2>a0&&p.s-p.l/2<a1&&p.y+p.h/2>b0&&p.y-p.h/2<b1)||gene.some(i=>touche(i,a0,a1,b0,b1)))continue
    let relief=0;for(const i of porte)if(F[i+5]>relief&&touche(i,a0,a1,b0,b1))relief=F[i+5];const note=base+relief*2;if(!best||note<best.note)best={k,s:q,y,l,h,relief,note}}}
  if(!best)return null;const [,ou,ry,face]=L[best.k],[x,z]=ou(best.s,best.relief+.004);return {...best,x,z,ry,face}}
 let toile=null;const rendre=()=>{if(!toile)return;const q=toile;toile=null;if(q.r.hung)q.r.hung=q.r.hung.filter(g=>!X.poses.includes(g));for(const g of X.poses){g.parent?.remove(g);g.traverse(m=>m.geometry?.dispose?.())}X.poses=[];for(const k of q.noms)delete peints9[k];q.t.dispose();q.m.dispose()}
 X.garnir=(r,gens,formes)=>{
  rendre();if(!riche||partie.courante==='visite')return 0;const L=gens.filter(X.recu).map(id=>[id,X.de(id)]).slice(0,4);if(!L.length)return 0
  const COTE=1024,k9=make('canvas');k9.width=k9.height=COTE;const g9c=k9.getContext('2d');g9c.fillStyle='#8d7a5e';g9c.fillRect(0,0,COTE,COTE);const t9=new T.CanvasTexture(k9);t9.colorSpace=T.SRGBColorSpace;t9.generateMipmaps=true;t9.minFilter=T.LinearMipmapLinearFilter;t9.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
  const moi=toile={r,t:t9,noms:[],m:matiereInterieure({...interieur.u,uTableaux:{value:t9},uPretes:{value:new T.Vector3(1,0,0)}})},murs=X.relever(r,formes),pris=[],aPeindre=[];let n=0
  for(const [id,i] of L){const e=O.de(i),ra=O.ratio(e),style=O.cadre3(e),bord=large9(style)
   for(const [K,creux] of [[.78,.17],[.62,.17],[.48,.17],[.70,.41],[.52,.41]]){const l=ra<1?K*ra:K,h=ra<1?K:K/ra,q=X.mur(murs,l+2*bord,h+2*bord,pris,creux);if(!q)continue
    const c=COTE/2,X0=(n%2)*c,Y0=(n>>1)*c,[w9,h9]=O.dimensions(e,c-12),nom='offert12-'+n;peints9[nom]=[(X0+6)*2,(Y0+6)*2,w9*2,h9*2];moi.noms.push(nom)
    const g=group(town,q.x,q.y,q.z),M=metier9();g.rotation.y=q.ry;tableau9(M,nom,l,h,style,{coins:false,cordon:.16,penche:.03,c:0xa83a34,plaque:null});M.build(g);g.traverse(m=>{if(m.isMesh&&m.material===interieur.matiere)m.material=moi.m});g.userData={q:r.k,face:q.face,offert12:id};(r.hung??=[]).push(g);X.poses.push(g);pris.push(q);aPeindre.push([i,X0+6,Y0+6,w9,h9]);n++;break}}
  (async()=>{for(const [i,x,y,w,h] of aPeindre){const c=await O.peindre(i,max(w,h));if(toile!==moi)return;if(c){g9c.drawImage(c,x-5,y-5,w+10,h+10);g9c.drawImage(c,x,y,w,h);t9.needsUpdate=true;R.invalidate?.()}}})().catch(e=>console.error('offerts',e))
  return n}
 const maillesDe=L=>L.flatMap(o=>{const M=[];o.traverse?.(m=>{if(m.isMesh)M.push(m)});return M});
 const ici=()=>{const k=roomNow?.k,chez=k==='chez',gens=!k?[]:chez?foyers[chez7.k]?.gens||[]:typeof auComptoir==='object'?Object.keys(auComptoir).filter(id=>auComptoir[id]===k):[];if(gens.length)try{X.garnir(roomNow,gens,maillesDe(chez?chez7.objets:town.children.filter(o=>o.userData.q===k)))}catch(x){console.error('offerts',x)}return gens}
 listeners.push((n,e)=>{if(n==='room'&&roomNow?.k===e?.k&&e.k!=='chez')ici()
  if(n!=='draw')return;if(toile&&!veiled&&roomNow!==toile.r)rendre()
  if(X.accrocheur&&!speech){const id=X.accrocheur;X.accrocheur='';if(roomNow&&foyerDe(id)===(roomNow.k==='chez'?chez7.k:roomNow.k)){ici();foley(420,260,.10,.05)}}})
 {const b0=batir7;batir7=function(k){const r=b0(k);try{X.garnir(r,foyers[k].gens,maillesDe(chez7.objets))}catch(e){console.error('offerts',e)}return r}
  const d0=defait7;defait7=function(){rendre();return d0()}}
}
//@@ relance.js
'use strict'
const relance13={perdue:false,fois:0,at:0,vu:0}
if(!R.software&&typeof C.addEventListener==='function'&&typeof document.createElement==='function'){
 const Q=relance13,voile=$('#veil');let mot=null
 const dire=(texte,secours)=>{
  mot?.remove();mot=null;if(!texte)return
  mot=document.createElement('div');mot.className='relance13';mot.setAttribute('role','status');const p=document.createElement('p');p.textContent=texte;mot.append(p)
  if(secours){const b=document.createElement('button');b.type='button';b.textContent='Relancer le jeu';b.onclick=()=>{b.disabled=true;location.reload()};mot.append(b)}
  ;($('#menu')?.open?$('#menu'):document.body).append(mot)
 }
 const patience=()=>{
  if(!Q.perdue)return;if(document.hidden)Q.vu=performance.now();else if(performance.now()-max(Q.at,Q.vu)>7e3){dire('L\u2019image s\u2019est arrêtée. Ta partie est gardée.',true);return}
  setTimeout(patience,500)}
 C.addEventListener('webglcontextlost',()=>{Q.perdue=true;Q.fois++;Q.at=Q.vu=performance.now();blurGame();if(coulisses.pret){veiled=true;voile?.classList.add('on');dire('Le décor revient\u2026')}setTimeout(patience,500)})
 const refleter=()=>{if(!miroir.target)return;const v=land.visible,w=town.visible;land.visible=true;town.visible=false;try{reflect(true)}finally{land.visible=v;town.visible=w}}
 C.addEventListener('webglcontextrestored',()=>{
  Q.perdue=false;if(typeof aisance!=='object')return;aisance.oublier?.()
  if(typeof echoes==='object'){echoes.face=-1;echoes.spot=null;if(soils.uniforms)soils.uniforms.uClear.value=0}
  if(typeof rue8==='object')rue8.lieu=''
  if(typeof pace==='object')pace.last=0
  let grains=false;planches.relire().then(()=>{grains=true},()=>{grains=true})
  if(!coulisses.pret){miroir.face=0;return}
  const de=performance.now();let vus=false;aisance.voile=true;aisance.recense()
  const suite=()=>{
   if(Q.perdue)return
   const tard=performance.now()-de>12e3;if(!tard&&aisance.file.length)aisance.pendant()
   if(!tard&&(!grains||soute29.occupee||aisance.file.length)){setTimeout(suite,aisance.attend?30:8);return}
   if(typeof tas14==='object'&&tas14.lots.some(l=>l.absent)){dire('L\u2019image s\u2019est arrêtée. Ta partie est gardée.',true);return}
   if(!vus){vus=true;try{refleter()}catch(e){console.error('relance',e)}setTimeout(suite,20);return}
   aisance.voile=aisance.noir=false;dire('');draw();draw();finir14();setTimeout(()=>{if(!Q.perdue){voile?.classList.remove('on');veiled=false}},60)
  }
  setTimeout(suite,30)
 })
}
//@@ reserves.js
'use strict'
const reserves12={liste:{},pris:{coffre:false,vu:0},ms:0}
{
 const R9=reserves12,m=magasin11,G=grenier12,E=m.escalier,mi=(m.d+m.g)/2,file=(E.x0+E.x1)/2-.03,HAUT=1.75,BAS=1.42,cale=60,saut=15
 const lire=v=>{v=v&&typeof v==='object'?v:{};R9.pris={coffre:v.coffre===true,vu:Number.isInteger(v.vu)?clamp(v.vu,0,3):0};for(const k in R9.liste)R9.liste[k].couvercle?.rotation.set(R9.pris.coffre?1.9:0,0,0)},sauver=()=>keep.set('reserves',R9.pris)
 for(const S of [{g:'saline',k:'saline',nom:'La saline',titre:'Le grenier aux filets',x:36.7,w:6,ox:-300,porte:0x7a4a34,pierre:0xcbb18c},{g:'voiles',k:'voilerie',nom:'La voilerie',titre:'Le grenier aux voiles',x:48,w:6.2,ox:-330,porte:0x35566a,pierre:0xc6ad8c}]){
  S.px=S.x+S.w*.13;S.pz=44.2;S.ouv=S.but=0;R9.liste[S.k]=S;const [h0,h1]=G.trappe[S.g]
  const fiche=(k,name,etage,z0,z1,o)=>{const oz=cale+saut*etage,zc=(z0+z1)/2,r=rooms[k]={k,reserve:S,etage,name,ox:S.ox,oz,x:S.ox+mi,z:oz+zc,w:m.g-m.d,d:z1-z0,zoom:7.2,walls:[],hauts:[],murs:{},...o};Object.assign(r,{x0:r.x-r.w/2,x1:r.x+r.w/2,z0:oz+z0,z1:oz+z1,enter:()=>paraitre(r)});r.lights=o.lights.map(([x,y,z,...q])=>[x-mi,y,z-zc,...q]);alentour9.lieux[k]={x:S.px-mi,z:S.pz-zc,h:quayLevel,cap:PI,vif:'quai large front hauts mer'};return r}
  S.bas=fiche(S.k,S.nom,0,m.mur,m.fond,{h:m.haut,lights:[[.92,2.2,2.0,6.5,true],[2.42,2.0,3.4,5]],cotes:{sud:{vides:[[mi-m.demi,mi+m.demi,0,m.naissance+m.fleche]],fenetres:[{u:mi-2.70,y:1.85,w:.8,h:.86}]}}})
  S.haut=fiche('grenier-'+S.k,S.titre,1,G.av,m.fond,{h:4.2,lights:[[1.6,5.1,3.6,9,true],[.78,4.7,.95,6]],cotes:{sud:{vides:[[mi-h1,mi-h0,G.bas,G.haut]]}},rai:[.22,-.60,.77]});S.haut.fen=[[(h0+h1)/2-mi,(G.bas+G.haut)/2,G.av-(G.av+m.fond)/2,0,1,(h1-h0)/2,.90,.6]]
  const {ox}=S;for(const r of [S.bas,S.haut])zones.push({k:r.k,m:9,room:true,name:r.name,x0:ox+m.d+.42,x1:ox+m.g-.42,z0:r.oz+(r.etage?.66:.80),z1:r.oz+m.fond-(r.etage?.36:.42)});zones.push({k:S.k,m:9,room:true,seuil:true,name:S.nom,x0:ox-.66,x1:ox+.66,z0:cale-.4,z1:cale+1.2})
  const pose=oz=>[(x,z,w,d,ry)=>ry===undefined?wall(ox+x,oz+z,w,d,false):meuble(ox+x,oz+z,w,d,ry),(x,z,r)=>post(ox+x,oz+z,r)],[mur,rond]=pose(cale),[mur2,rond2]=pose(cale+saut)
  mur(-.60,(1.66+m.fond)/2,.10,m.fond-1.66);rond(-.60,1.50,.07);mur(-1.47,.847,1.10,.10,-2.18)
  if(S.g==='saline'){mur(1.86,4.62,1.46,.94);rond(2.94,4.74,.32);mur(2.90,2.62,.70,1.82);rond(2.66,1.22,.34);mur(2.98,.70,.50,.50);rond(3.02,3.86,.25);rond(.92,4.86,.27)}
  else{mur(1.95,4.88,1.54,.56);mur(2.88,2.66,.76,2.08);rond(2.12,2.44,.19);rond(2.56,.98,.40);rond(2.98,4.72,.32);mur(.36,4.94,.80,.34)}
  const zg=m.tremie.z0-.09;mur2(-.60,2.92,.10,2.40);rond2(-.62,E.fin+.03,.03);rond2(-.44,E.fin-.06,.03);mur2(-.44,(zg+E.fin-.1)/2,.07,E.fin-.1-zg);mur2((m.d-.44)/2,zg,-.44-m.d,.08)
  if(S.g==='saline'){mur2((G.hamac.x0+G.hamac.x1)/2,G.hamac.z,2.1,.62);mur2(-1.20,.90,1.30,.56);rond2(2.68,.98,.44);mur2(2.55,4.86,1.3,.5);rond2(-.44,.56,.24);rond2(1.98,.46,.18)}
  else{mur2(...G.coffre,.98,.56);mur2(2.72,4.52,.80,.62);mur2(2.80,2.02,.30,2.9);rond2(-.52,.58,.24)}
  doors.push({id:'magasin-'+S.k,name:'Entrer · '+S.nom,x:S.px,z:S.pz+.98,facing:PI,reach:1.45,open:()=>aller(S)},{id:'sortir',name:'Sortir',x:ox+.12,z:cale+.92,facing:0,reach:.80,inside:true,open:()=>sortir(S)},{id:'monter-'+S.k,name:'Monter au grenier',x:ox-1.02,z:cale+1.12,facing:PI,reach:.80,inside:true,open:()=>monter(S)},{id:'descendre-'+S.k,name:'Descendre',x:ox-.10,z:cale+saut+4.74,facing:0,reach:.62,inside:true,open:()=>descendre(S)})
 }
 const L=Object.values(R9.liste),dela=(r,x,z)=>toWorld(r.ox+x,r.oz+z)
 for(const S of L)zones.push({k:'mole',x0:S.px-.70,x1:S.px+.70,z0:S.pz-1.5,z1:45.6,m:0,roof:2.2,sea:true,name:'Môle des Voiliers'})
 {const avant=marches9;marches9=(x,z)=>{for(const S of L){const X=x-S.ox;if(abs(X-mi)<4){const e=z>cale+saut/2+1,Z=z-cale-(e?saut:0);return e?X<-.50&&Z>m.tremie.z0-.05&&Z<E.fin?m.montee(Z):G.sol:X<-.62&&Z>E.z-E.pas?m.montee(Z):.05}}return avant(x,z)}}
 const lot=(S,nom)=>{const V=m.vues[S.g],g0=V.m.geometry,g=new T.BufferGeometry(),[a,b]=V.lots[nom];for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);g.setDrawRange(a,b-a);g.boundingSphere=g0.boundingSphere;const o=new T.Mesh(g,V.m.material);o.rotation.y=PI;o.position.set(S.ox+S.px,-quayLevel,cale+S.pz);if(nom==='socle'&&S.g==='saline')for(const c of V.m.children){const k=new T.Mesh(c.geometry,c.material);k.receiveShadow=true;o.add(k)}o.traverse(q=>{q.frustumCulled=false;q.receiveShadow=true;q.userData.scenery=true});return o}
 const face=(o,x,z)=>{o.userData.face=[x,z];return o},faces={nord:[0,1],sud:[0,-1],est:[1,0],ouest:[-1,0]}
 function ouvrir(S){
  if(S.groupe)return;for(const Q of L)if(Q!==S)fermer(Q);const de=heure9(),g=S.groupe=group(town),P=S.P={},monte=(M,o)=>{const k=M.build(o,{cast:false});k.frustumCulled=false;return k}
  g.userData.q=S.k;for(const nom of ['socle','nord','est','ouest','sud','haut']){const o=P[nom]=group(g);if(nom!=='sud')o.add(S.lots?.[nom]??((S.lots??={})[nom]=lot(S,nom)));const M=new Mason();M.at(S.ox,0,cale,0,()=>{if(nom==='sud')devant12(M,S);if(nom==='socle')dalle12(M);if(faces[nom])chaperon12(M,nom,m.mur,m.fond,m.haut)});if(M.n)monte(M,o)}
  alentour9.vitrer?.(S.bas,'sud',P.sud)
  S.bas.walls=Object.entries(faces).map(([k,q])=>face(P[k],...q));S.bas.murs={sud:P.sud};P.haut.userData.plan=[0,-1,0,-(m.haut-.06)];S.bas.hauts=[P.haut];S.bas.jours9=S.haut.jours9=null
  R9.ms=heure9()-de;S.suite=t+.25
 }
 function* charpenter(S){
  const Q={},C=yield* coque12(S.g),A=G.pente
  for(const k in C){const M=C[k],[x,y,z]=M.place12||[0,0,0],o=Q[k]=group(S.groupe,S.ox+x,y,cale+z),n=M.build(o,{cast:false});n.frustumCulled=false;if(faces[k])face(o,...faces[k]);o.visible=false;yield}
  S.Q=Q
  S.haut.walls=['nord','est','ouest','sud'].flatMap(k=>[Q[k],S.P[k]]);S.haut.murs={sud:Q.sud};for(const s of [-1,1])Q['toit'+s].userData.plan=[-s*sin(A),-cos(A),0,-(G.dx*sin(A)+G.genou*cos(A))+.02];G.fermes.forEach((z,i)=>Q['ferme'+i].userData.ferme=cale+saut+z-S.haut.z);S.haut.hauts=[Q.toit1,Q['toit-1'],Q.ferme0,Q.ferme1]
  if(Q.couvercle){S.couvercle=Q.couvercle;Q.couvercle.rotation.x=R9.pris.coffre?1.9:0}S.hamac=Q.hamac;S.chat=Q.chat
  if(typeof rayons9==='function'){rayons9(S.haut);if(S.haut.rayon)S.haut.rayon.userData.q=S.haut.k}
  if(roomNow?.reserve===S)placer(S,roomNow)
 }
 const heure9=()=>typeof performance==='object'?performance.now():0
 function hisser(S,ms=0){
  if(S.Q||!S.groupe)return;S.chantier??=charpenter(S);const de=heure9();while(!S.chantier.next().done)if(ms&&heure9()-de>ms){R9.pire=max(R9.pire||0,heure9()-de);return}S.chantier=null;R9.msHaut=heure9()-de
 }
 function fermer(S){
  if(!S.groupe)return;for(const nom in S.lots)S.lots[nom].removeFromParent();town.remove(S.groupe);S.groupe.traverse(o=>o.geometry?.dispose?.());const y=S.haut.rayon;if(y){town.remove(y);y.geometry.dispose()}Object.assign(S,{groupe:null,P:null,Q:null,chantier:null,suite:0,couvercle:null,hamac:null,chat:null});for(const r of [S.bas,S.haut])Object.assign(r,{walls:[],hauts:[],murs:{},rayon:null});seen=''
 }
 function placer(S,r){
  const h=r.etage,g=S.groupe;g.userData.q=r.k;g.position.z=h*saut;for(const k in S.P)S.P[k].visible=!h||k!=='haut';for(const k in S.Q||{})S.Q[k].visible=!!h;seen=''
 }
 const paraitre=r=>{const S=r.reserve;ouvrir(S);if(r.etage)hisser(S);placer(S,r);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);if(S.biais){yaw=gateAngle+PI+S.biais;S.biais=0}}
 const cle=S=>'magasin-'+S.k,libreIci=()=>!passe&&!veiled&&!sheet&&!speech&&!pastime
 function entrer(S){if(roomNow||!roam.active)return;hush();closeSheet();S.monture??=a.ride?.kind;if(a.ride)dismount(a);goal=null;S.vient=true;if(vraiJeu)mene([[S.px,S.pz-1.3]],0,null,2.8);enterRoom(S.k)}
 function aller(S){if(vraiJeu&&!libreIci())return;S.monture=a.ride?.kind;if(a.ride)dismount(a);S.appel=2.4;if(vraiJeu)mene([[S.px,S.pz+.80],[S.px,S.pz-.34]],0,()=>entrer(S),3.0);else entrer(S)}
 {const venir=arrive;arrive=r=>{const S=r.reserve;if(!S)return venir(r);garderElan8(gateAngle+PI);S.biais=S.vient?clamp(angleDiff(yaw,gateAngle),-.6,.6):0;S.vient=false;S.tour=null;r.monte=S.monture;S.monture=undefined
  if(r.etage)return {x:S.ox+.20,z:r.oz+4.30};if(vraiJeu)mene([[S.ox,cale+1.62]],PI,null,2.8);return {x:S.ox,z:cale+(vraiJeu?.62:1.5)}}}
 function sortir(S){if(roomNow!==S.bas||vraiJeu&&(passe||veiled))return;if(vraiJeu)mene([[S.ox,cale+.5],[S.ox,cale-.38]],0,null,2.8);leaveRoom()}
 {const rendre=ressort;ressort=r=>{const S=r.reserve;if(!S)return rendre(r);const at=(v,u=0)=>({x:S.px+u,z:S.pz-v}),monte=r.monte,q=pied8(at,monte?-2.9:-2.5,-1.15),p=vraiJeu?at(-.12):q;S.bas.monte=S.haut.monte=null;passe=null;muette=t+1.1;laisser8(cle(S),S.px,S.pz);garderElan8(gateAngle+PI);if(vraiJeu)mene([[S.px,S.pz+.8],[q.x,q.z]],PI,monte?()=>{if(!a.ride)mountUp(a,monte)}:null,3.1);else if(monte)mountUp(a,monte,true);return {x:p.x,z:p.z,h:PI,vue:PI+vueLibre(q.x,q.z,PI)}}}
 function changer(S,haut){
  const r=roomNow,v=haut?S.haut:S.bas;if(S.passage||r!==(haut?S.bas:S.haut))return;S.passage=true;hisser(S);const suite=haut?[[file,4.76],[-.02,4.79],[.20,4.20]]:[[file,1.02],[-.62,.92]]
  if(vraiJeu)mene([[S.ox+file,here.z+(haut?1.4:-1.4)]],0,()=>{},2.1)
  clin9(()=>{S.passage=false;if(roomNow!==r)return;roomNow=v;for(const k of ['sky','back','monte'])v[k]=r[k];const w=toWorld(here.x,here.z+v.oz-r.oz),pal=pals.get(a);if(pal){pal.x+=w.x-a.x;pal.z+=w.z-a.z}a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.()
   passe=null;kept=null;hudKey='';placer(S,v);garderElan8(gateAngle,true);if(vraiJeu)mene(suite.map(([x,z])=>[v.ox+x,v.oz+z]),0,null,haut?2.5:2.3);say(v.name,1.8);signal('room',{k:v.k})
   const q=angleDiff(gateAngle,yaw);S.tour=haut?{t:0,de:yaw,vers:yaw+(q<-2.4?q+tau:q),pente:pitch,vise:.25}:pitch<.36?{t:0,de:yaw,vers:yaw,pente:pitch,vise:.42}:null})
 }
 function monter(S){if(roomNow!==S.bas||vraiJeu&&!libreIci())return;if(vraiJeu)mene([[S.ox+file+.06,cale+1.06],[S.ox+file,cale+1.62],[S.ox+file,cale+3.7]],PI,()=>{},2.6);else changer(S,true)}
 function descendre(S){if(roomNow!==S.haut||vraiJeu&&!libreIci())return;garderElan8(gateAngle,true);if(vraiJeu)mene([[S.ox-.02,S.haut.oz+4.79],[S.ox+file,S.haut.oz+4.75],[S.ox+file,S.haut.oz+2.2]],0,()=>{},2.6);else changer(S,false)}
 {let entrain=roam.pep;Object.defineProperty(roam,'pep',{configurable:true,enumerable:true,get:()=>{const r=roomNow;return (entrain||1)*(r?.reserve&&!passe&&surMarches(r)?.56:1)},set:v=>{entrain=v}})}
 const surMarches=r=>{const X=here.x-r.ox,Z=here.z-r.oz;return X<-.62&&Z>1.3&&Z<E.fin}
 {const avant=pousse;let vers=0;pousse=d=>{
  avant(d);const r=roomNow,S=r?.reserve;for(const Q of L){if(Q.groupe&&Q!==S&&!veiled)fermer(Q);if(!r)guetter(Q,d);mouvoir(Q,d)}
  if(!r){
   if(!libreIci()||t<muette){vers=0;return}for(const Q of L){const u=here.x-Q.px,v=Q.pz-here.z;if(abs(u)>.95||v<-1.5||v>1.4||quitte8?.id===cle(Q))continue;const va=manche8();if(v>.28)entrer(Q);else if(a.ride&&va.strength>.3&&cos(angleDiff(va.dir-gateAngle,0))>.86){vers+=d;if(vers>.3){vers=0;aller(Q)}}}return}
  if(!S)return;if(!S.Q&&!veiled&&t>S.suite)hisser(S,3)
  if(r.etage&&!R.software&&!pastime&&typeof liveSails==='function'){liveSails(d);liveHoist()}
  if(S.chat){const c=clamp((R9.caline||0)-t),f=1.7+2.2*ease(c);S.souffle=(S.souffle||0)+d*f;S.chat.scale.set(1+.010*sin(S.souffle),1+(.030+.022*c)*sin(S.souffle)+.006*c*sin(t*62),1+.012*sin(S.souffle+.4));S.chat.rotation.y=.16*ease(c)*sin(t*1.3)}
  tourner(S,d);balancer(S,d);if(veiled||S.passage||pastime||sheet||speech)return
  const X=here.x-r.ox,Z=here.z-r.oz,va=manche8(),sens=(x,z)=>va.strength>.3?cos(angleDiff(va.dir-gateAngle,atan2(X-x,Z-z))):-1
  if(!r.etage){
   if(a.floor>HAUT&&X<-.62){changer(S,true);return}
   if(!passe&&Z<.34&&abs(X)<.75){sortir(S);return}
   if(!passe&&Z>.80&&Z<2.3&&X<-.42&&sens(file,Z+1.2)>.6){const w=dela(r,mix(X,file,1-Math.exp(-d*6.5)),Z),q=toTown(w.x,w.z);if(enfonce(q.x,q.z,.40)<.05){a.x=w.x;a.z=w.z;here=q}}}
  else if(a.floor<BAS&&X<-.50)changer(S,false)
  else if(!passe&&Z>4.28&&X<.34&&sens(file,4.75)>.72)descendre(S)}}
 function tourner(S,d){const T9=S.tour;if(!T9)return;if(fingers.size||pastime||speech){S.tour=null;return}T9.t+=d/1.7;const k=ease(min(1,T9.t));yaw=mix(T9.de,T9.vers,k);pitch=mix(T9.pente,T9.vise,k);if(T9.t>=1)S.tour=null}
 listeners.push(name=>{if(name==='round'||name==='town'){for(const S of L){fermer(S);Object.assign(S,{passage:false,tour:null,ouv:0,but:0,appel:0});S.repose?.()}a.siege=0;R9.berce=null;oeilleton(false)}})
 function guetter(S,d){const D=hypot(here.x-S.px,here.z-S.pz-.4);S.appel=max(0,(S.appel||0)-d);const but=S.appel>0||D<(S.but?4.4:3.4)?1:0;if(but!==S.but){S.but=but;S.bruit=0;S.reveil=t+3}}
 const EC=entree11.chaine,EB=entree11.barre,sonne=(S,k)=>{const D=hypot(here.x-S.px,here.z-S.pz);return roomNow||D>11?0:k*(1-D/14)}
 {const q=quarter;quarter='quai';works.push(()=>{const S=R9.liste.saline,M=new Mason(),g=S.mobile=group(town,S.px-EB.x,quayLevel+EB.y,S.pz-EB.z);g.userData.q='quai';M.sec=true;barreMobile11(M);M.build(g,{cast:false});S.angle=S.elan=0;S.repose=()=>{S.angle=S.elan=0;g.rotation.set(0,PI,0)};S.repose()})
  works.push(()=>{
   const S=R9.liste.voilerie,n=EC.n,l=EC.long/n,M=new Mason(),N=new Mason(),g=S.mobile=group(town,S.px,quayLevel,S.pz);g.userData.q='quai';g.rotation.y=PI
   {const P=[],X=l*.66,Y=.030;for(let i=0;i<=12;i++){const v=tau*i/12,c=cos(v),s=sin(v);P.push([Math.sign(c)*min(X,abs(c)*X*1.18),s*Y,0])}M.strand(P,()=>.0088,0x6d6a78,0,4)}const C=S.maillons=new T.InstancedMesh(M.geometry(),stoneWork??=cityMaterial(),n);C.frustumCulled=false;C.receiveShadow=true;g.add(C)
   N.sec=true;ecriteau11(N);const E9=S.ecriteau=group(g);N.build(E9,{cast:false})
   const A=[EC.x,EC.y-.035],ferme=[-EC.x+.018,EC.y-.035],ouvert=[EC.x-.018,EC.haut-.035],X=new Float64Array(n+1),Y=new Float64Array(n+1),U=new Float64Array(n+1),V=new Float64Array(n+1),o=new T.Object3D();S.bout=0;S.pend=S.vpend=0
   const bout=u=>{const e=ease(u);return [mix(ferme[0],ouvert[0],e),mix(ferme[1],ouvert[1],e*e)-.42*sin(PI*e)*(1-.35*e)+.05*sin(PI*min(1,u*7))]}
   const dessine=()=>{for(let i=0;i<n;i++){const dx=X[i+1]-X[i],dy=Y[i+1]-Y[i];o.position.set((X[i]+X[i+1])/2,(Y[i]+Y[i+1])/2,EC.z);o.rotation.set(0,0,atan2(dy,dx));o.rotateX(i%2?PI/2:.12);o.updateMatrix();C.setMatrixAt(i,o.matrix)}C.instanceMatrix.needsUpdate=true;const k=n>>1;E9.position.set(X[k],Y[k],EC.z-.004);E9.rotation.z=S.pend}
   S.chaine=d=>{const h=min(d,.05)/3,ax0=X[n>>1];for(let q=0;q<3;q++){for(let i=1;i<n;i++){const x=X[i],y=Y[i];X[i]+=(x-U[i])*.985;Y[i]+=(y-V[i])*.985-9.8*h*h;U[i]=x;V[i]=y}
     const [bx,by]=bout(S.bout);for(let k=0;k<14;k++){X[0]=A[0];Y[0]=A[1];X[n]=bx;Y[n]=by;for(let i=0;i<n;i++){const dx=X[i+1]-X[i],dy=Y[i+1]-Y[i],D=hypot(dx,dy)||1e-6,e=(D-l)/D*.5,p=i?i<n-1?1:2:0,w=i+1<n?i?1:2:0;X[i]+=dx*e*(i?p:0);Y[i]+=dy*e*(i?p:0);X[i+1]-=dx*e*w;Y[i+1]-=dy*e*w}for(let i=1;i<n;i++){if(Y[i]<.075)Y[i]=.075;if(X[i]>EC.x+.006)X[i]=EC.x+.006}}}
    const acc=(X[n>>1]-ax0)/max(d,1e-3);S.vpend+=(-S.pend*46-S.vpend*4.2-acc*1.9)*min(d,.04);S.pend=clamp(S.pend+S.vpend*min(d,.04),-.7,.7);dessine()}
   S.repose=()=>{S.bout=S.pend=S.vpend=0;for(let i=0;i<=n;i++){const u=i/n;X[i]=U[i]=mix(A[0],ferme[0],u);Y[i]=V[i]=mix(A[1],ferme[1],u)-.42*4*u*(1-u)*.55}for(let k=0;k<90;k++)S.chaine(1/60);S.calme=true};S.repose();S.noeuds=()=>[X,Y]});quarter=q}
 function mouvoir(S,d){
  if(!S.mobile)return;const ouvre=S.but;S.bruit??=0
  if(S.g==='saline'){
   const but=ouvre?1.466:0;if(abs(but-S.angle)<.0006&&abs(S.elan)<.002)return;S.elan+=((but-S.angle)*(ouvre?44:17)-S.elan*(ouvre?9.2:6.6))*min(d,.04);S.angle+=S.elan*min(d,.04);if(S.angle<0){S.angle=0;S.elan=abs(S.elan)>.3?-S.elan*.22:0}S.mobile.rotation.set(0,PI,-S.angle)
   const f=S.angle/1.466;if(S.bruit===0){S.bruit=1;foley(260,430,.42,sonne(S,.07));tone(118,176,.40,'sawtooth',sonne(S,.018))}else if(S.bruit===1&&(ouvre?f>.95:f<.03)){S.bruit=2;foley(190,90,.12,sonne(S,.12));tone(ouvre?210:150,ouvre?170:96,.10,'triangle',sonne(S,.09))}
   return}
  if(!ouvre&&S.bout===0&&S.calme||ouvre&&S.bout===1&&t>(S.reveil||0))return;S.bout=clamp(S.bout+(ouvre?d/.62:-d/1.05));if(S.bout===0&&t>(S.reveil||0))S.calme=true;else S.calme=false;S.chaine(d)
  if(S.bruit===0){S.bruit=.001;tone(2300,1700,.05,'square',sonne(S,.022));foley(5200,2600,.07,sonne(S,.07))}else if(S.bruit<8){const k=Math.floor(S.bruit);S.bruit+=d*9;if(Math.floor(S.bruit)>k)foley(4200+600*(k%3),2300,.045,sonne(S,.055-.005*k)),k%2&&tone(1500+170*(k%4),1240,.035,'square',sonne(S,.010))}
 }
 const cibles=[{p:()=>[38.75,3.2,55.9],cherche:'Cherche la voile rayée',nom:'La voile rayée',dit:'La Belle-Mouette, sa voile rouge et blanche à demi ferlée. Un mousse dort dans la hune.'},{p:()=>[50.6,-1.7,63.4],cherche:'Cherche la barque prune',nom:'La barque prune',dit:'La barque prune, ses deux rames croisées. Son pêcheur est à terre : il compte ses sardines, et recompte.'},{p:()=>[73.2,-.2,78.7],cherche:'Cherche un navire au large',nom:'Le navire au large',dit:'Là-bas, le Cormoran attend la marée. On jurerait qu\u2019un marin te fait signe.'}]
 let verre=null;const oeilleton=oui=>{if(!oui){if(verre)verre.visible=false;return}if(!verre){if(R.software)return;verre=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false,uniforms:{uA:{value:1}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'varying vec2 q;uniform float uA;void main(){vec2 p=q*vec2(max(uA,1.),max(1./uA,1.));float r=length(p)/.93,w=fwidth(r)*1.5,b=smoothstep(1.-w,1.+w,r),o=smoothstep(1.075-w,1.075+w,r),a=atan(p.y,p.x);vec3 laiton=mix(vec3(.30,.17,.05),vec3(.95,.70,.30),pow(.5+.5*sin(a*2.+.7),2.)*.8+.2*(1.-abs((r-1.037)/.038)));vec3 c=mix(laiton,vec3(.012,.010,.012),o);float v=.55*smoothstep(.55,1.,r)*(1.-b)+.10*smoothstep(.0,1.,r)*(1.-b);gl_FragColor=vec4(mix(vec3(.02,.02,.03),c,b),max(b,v));\n#include <colorspace_fragment>\n}'}));verre.frustumCulled=false;verre.renderOrder=999;world.add(verre)}verre.visible=true;verre.material.uniforms.uA.value=innerWidth/max(1,innerHeight)}
 const oeil9=S=>({x:S.ox+G.lunette[0],y:G.lunette[1]+.04,z:S.haut.oz-.68}),loupe=V(),versCible=(S,q)=>{const [X,Y,Z]=q.p(),o=oeil9(S),dx=S.ox+S.px-X-o.x,dz=S.haut.oz+S.pz-Z-o.z,dy=Y-quayLevel-o.y;return [atan2(-dx,-dz),atan2(dy,hypot(dx,dz))]}
 R9.cibles=cibles;R9.versCible=versCible
 function viser(S){
  if(pastime)return;hush();goal=null;const garde=[yaw,pitch],r=S.haut,cadre9=()=>{const q=cibles[R9.pris.vu];p.label=q?q.cherche:'Ranger la longue-vue';hudKey=''}
  const p={kind:'lunette12',label:'',time:0,cap:-.12,site:-.05,tient:0,aide:0,yaw0:yaw,pitch0:pitch,
   step(d){this.time+=d;a.v=0;const c=controls(),s=angleDiff(c.dir,yaw),k=c.strength>.12?c.strength:0,dy=angleDiff(yaw,this.yaw0),dp=pitch-this.pitch0;yaw=this.yaw0;pitch=this.pitch0
    this.cap=clamp(this.cap+(k?sin(s)*k*.55*d:0)+dy*.30,-.42,1.22);this.site=clamp(this.site+(k?cos(s)*k*.32*d:0)-dp*.42,-.46,.30);a.h+=angleDiff(gateAngle,a.h)*min(1,d*8);const q=cibles[R9.pris.vu];if(typeof liveSails==='function'&&!R.software){liveSails(d);liveHoist()}
    if(!q||this.time<.5)return;const [u,v]=versCible(S,q),e=hypot(angleDiff(u,this.cap)*cos(v),v-this.site);this.ecart=e;this.tient=e<.062?this.tient+d:0;this.aide+=d
    if(this.tient>.55){this.tient=this.aide=0;R9.pris.vu++;sauver();tone(660,990,.22,'triangle',.06);say(q.dit,5.2);if(R9.pris.vu===3){this.paie=t+3.2}cadre9()}
    else if(this.aide>6.5){this.aide=1.5;const x=angleDiff(u,this.cap),y=v-this.site;say(abs(x)>abs(y)*1.2?x>0?'Plus à gauche\u2026':'Plus à droite\u2026':y>0?'Un peu plus haut\u2026':'Un peu plus bas\u2026',1.8)}},
   oeil(){const o=oeil9(S),w=toWorld(o.x,o.z),h=gateAngle+this.cap+.0016*sin(t*1.9),v=this.site+.0013*sin(t*2.3+1);camera.position.set(w.x,o.y,w.z);camera.lookAt(loupe.set(w.x-sin(h)*cos(v)*9,o.y+sin(v)*9,w.z-cos(h)*cos(v)*9));return true},
   key(k){if(k==='leave'||k==='act'&&(R9.pris.vu>=3||this.time>.5&&k==='leave'))this.end();else if(k==='act'){const q=cibles[R9.pris.vu];if(q)say(q.cherche,2)}},
   end(){pastime=null;r.dehors=false;oeilleton(false);[yaw,pitch]=garde;camera.fov=49;camera.updateProjectionMatrix();hudKey='';for(const l of a.legs){l.px=null;l.swing=null}if(this.paie){this.paie=0;gain(25,'le guetteur du port')}}}
  clin9(()=>{if(roomNow!==r)return;pastime=p;r.dehors=!R.software;oeilleton(true);cadre9();foley(900,500,.12,.05);say(cibles[R9.pris.vu]?cibles[R9.pris.vu].cherche:'Le port est à toi',2.4)})
 }
 listeners.unshift(name=>{if(name!=='view'||pastime?.kind!=='lunette12')return;camera.fov=15;camera.updateProjectionMatrix();camera.updateMatrixWorld()})
 function bercer(S){
  if(pastime)return;hush();goal=null;const H=G.hamac,r=S.haut,x=(H.x0+H.x1)/2,assise=.86,siege=.47,de=[here.x-r.ox,here.z-r.oz];S.ang=0;S.vang=0
  pastime={kind:'hamac12',label:'Se lever',time:0,leve:0,tours:0,cote:1,shot:{yaw:gateAngle+.62,zoom:5.6,pitch:.20,x:0,y:.12,z:0,k:1.6},
   step(d){this.time+=d;if(!this.leve&&this.time>.9&&controls().strength>.35)this.leve=.001;if(this.leve)this.leve+=d;const k=this.leve?1-ease(this.leve/.55):ease((this.time-.15)/.55),h=min(d,.04),pousse9=this.leve?0:.62*ease((this.time-.8)/1.5)
    S.vang+=(-9.6*sin(S.ang)-S.vang*(this.leve?2.6:.10)+pousse9*Math.sign(S.vang||1)*(hypot(S.ang,S.vang/3.1)<.27?1:0))*h;S.ang+=S.vang*h;if(S.vang*this.cote<0){this.cote*=-1;if(!this.leve){foley(240,170,.20,.028);tone(96,88,.16,'sawtooth',.006);if(++this.tours===7)say('La corde grince. En bas, la mer respire',3.6)}}
    const X=x,Z=H.z+assise*sin(S.ang)*-1,Y=H.y-assise*cos(S.ang),pied=[x-.02,H.z-.62],q=this.leve?pied:de,w=dela(r,mix(q[0],X,k),mix(q[1],Z,k));a.x=w.x;a.z=w.z;here=toTown(w.x,w.z);a.floor=mix(G.sol,Y-siege,k);a.v=0;a.siege=k;a.h+=angleDiff(gateAngle,a.h)*min(1,d*8);R9.berce={ang:S.ang*k,k};if(this.leve>=.55)this.end()},
   key(){if(!this.leve&&this.time>.4)this.leve=.001},end(){a.siege=0;R9.berce=null;pastime=null;hudKey='';for(const l of a.legs){l.px=null;l.swing=null}}};hudKey=''
 }
 function balancer(S,d){if(!S.hamac)return;if(pastime?.kind!=='hamac12'){S.vang=(S.vang||0)+(-9.6*sin(S.ang||0)-(S.vang||0)*.55)*min(d,.04);S.ang=(S.ang||0)+S.vang*min(d,.04)}S.hamac.rotation.x=S.ang||0}
 {const anime=animate;animate=function(p,d){anime(p,d);const B=p===a&&R9.berce;if(B){p.rig.rotation.x+=B.ang;p.rig.position.z-=.42*sin(B.ang)*B.k}}}
 const lettre='« À qui montera jusqu\u2019ici. La bourse est pour toi : je n\u2019en ai plus besoin, j\u2019ai trouvé une île. Laisse la bouteille et le compas, le chat y tient. Il garde la place jusqu\u2019à mon retour. \u2014 Corentin, gabier de la Belle-Mouette »'
 function coffre(S){
  if(pastime||speech)return;const neuf=!R9.pris.coffre,lire9=()=>{speak('Le coffre du marin',neuf?lettre:'Une vareuse pliée, un compas qui montre toujours le large, un petit bateau en bouteille. La lettre de Corentin est à sa place. Le chat aussi.',[[neuf?'Merci, Corentin':'Refermer les yeux un instant',hush]]);if(speech)speech.shot={yaw:gateAngle+PI-.42,zoom:4.6,pitch:.40,x:0,y:-.25,z:0,k:3}}
  a.h=gateAngle+PI;if(!neuf){lire9();return}R9.pris.coffre=true;sauver();S.leve={t:0};foley(210,340,.7,.07);tone(140,190,.6,'sawtooth',.012);
  const C9=S.couvercle,prises=[V(),V()],Y9=V(),Z9=V(),v9=V();pastime={kind:'coffre12',label:'',time:0,prises,Y:Y9,Z:Z9,tient:0,shot:{yaw:gateAngle+PI-.42,zoom:4.6,pitch:.40,x:0,y:-.25,z:0,k:3},step(d){this.time+=d;a.v=0;a.h+=angleDiff(gateAngle+PI,a.h)*min(1,d*8);const u=ease(clamp((this.time-.32)/1.0));if(C9)C9.rotation.x=1.9*u+.10*sin(PI*clamp((this.time-1.27)/.35))*(this.time>1.27?1:0)
    if(C9){C9.updateWorldMatrix(true,false);for(const i of [0,1])C9.localToWorld(prises[i].set(i?-.19:.19,-.052,-.535));Y9.setFromMatrixColumn(C9.matrixWorld,1).normalize();Z9.setFromMatrixColumn(C9.matrixWorld,2).normalize();const e=this.tient=ease(this.time/.26)*(1-ease((this.time-.92)/.36)),m=a.mise9??={},h=ease(clamp(u*1.5));m.rx=mix(-.62,-.40,h)*e;m.bas=mix(.26,.02,h)*e;m.tx=mix(.22,.10,h)*e;m.pz=-.04*e;a.pose??=lever9}
    if(this.time>1.17&&!this.boum){this.boum=true;foley(160,90,.10,.08)}if(this.time>1.65){this.end();gain(50,'la bourse de Corentin');lire9()}},key(){},end(){if(a.pose===lever9)a.pose=null;a.mise9=null;if(S.couvercle)S.couvercle.rotation.x=1.9;pastime=null;hudKey=''}};hudKey='';function lever9(A9,B9){const p=pastime;if(p?.kind!=='coffre12')return;a.body.worldToLocal(v9.copy(prises[0]));A9.lerp(v9,p.tient);a.body.worldToLocal(v9.copy(prises[1]));B9.lerp(v9,p.tient)}
 }
 const ronrons=['Le chat ouvre un \u0153il, te juge, et se rendort.','Ronron. Il a le ventre tiède du soleil et des poissons d\u2019hier.','Il s\u2019étire, sort une griffe, la range. Tu es adopté.','Il rêve de sardines : ses moustaches tremblent.'];let ronron=0
 function chat(S){R9.caline=t+3;for(let i=0;i<3;i++)tone(52+i,48,.55,'sawtooth',.020-.004*i);foley(150,120,.9,.03);a.cheerful=2;say(ronrons[ronron++%ronrons.length],3.4)}
 for(const S of L){const oz=cale+saut,q=(id,nom,x,z,open,reach=.85)=>({id,name:nom,x:S.ox+x,z:oz+z,facing:PI,reach,inside:true,open:()=>open(S)});if(S.g==='saline')doors.push(q('longuevue12','Regarder à la longue-vue',G.lunette[0],.86,viser,.80),q('hamac12','Se balancer dans le hamac',2.02,3.30,bercer,.80));else{const o=q('coffre12','',G.coffre[0],G.coffre[1]-.66,coffre,.85);Object.defineProperty(o,'name',{enumerable:true,configurable:true,get:()=>R9.pris.coffre?'Regarder dans le coffre':'Ouvrir le coffre du marin'});doors.push(o,q('chat12','Caresser le chat',1.10,.86,chat,.80))}}
 lire(keep.get('reserves',null));partie.volet('reserves',lire,()=>R9.pris)
 Object.assign(R9,{entrer,sortir,monter,descendre,changer,ouvrir,hisser,fermer,viser,bercer,coffre,chat,aller,file})
}
//@@ frottoir.js
'use strict'
const frottoir13={}
{
 const F=frottoir13,CASE=.045,PAS=.024,FIN=.0075,toles=new Map(),fers=new Map(),garder=(m,k,f)=>{let o=m.get(k);if(!o){if(m.size>14)m.delete(m.keys().next().value);m.set(k,o=f())}return o}
 F.tole=g=>garder(toles,g.uuid,()=>{
  const P=g.attributes.position.array,I=g.index?g.index.array:null,n=(I?I.length:P.length/3)/3,A=new Float32Array(n*9),lo=[9,9,9],hi=[-9,-9,-9]
  for(let i=0;i<n;i++){const a=(I?I[i*3]:i*3)*3,b=(I?I[i*3+1]:i*3+1)*3,c=(I?I[i*3+2]:i*3+2)*3;for(let k=0;k<3;k++){A[i*9+k]=P[a+k];A[i*9+3+k]=P[b+k]-P[a+k];A[i*9+6+k]=P[c+k]-P[a+k];for(const q of [a,b,c]){if(P[q+k]<lo[k])lo[k]=P[q+k];if(P[q+k]>hi[k])hi[k]=P[q+k]}}}
  const N=[0,1,2].map(k=>Math.floor((hi[k]-lo[k])/CASE)+1),L=new Array(N[0]*N[1]*N[2])
  for(let i=0;i<n;i++){const o=i*9,r=[0,1,2].map(k=>{const a=A[o+k],b=a+A[o+3+k],c=a+A[o+6+k];return [Math.floor((Math.min(a,b,c)-lo[k])/CASE),Math.floor((Math.max(a,b,c)-lo[k])/CASE)]});for(let z=r[2][0];z<=r[2][1];z++)for(let y=r[1][0];y<=r[1][1];y++)for(let x=r[0][0];x<=r[0][1];x++)(L[(z*N[1]+y)*N[0]+x]??=[]).push(i)}
  return {A,N,L,lo,hi}})
 F.pret=g=>toles.has(g.uuid)||fers.has(g.uuid)
 F.viser=(s,ox,oy,oz,dx,dy,dz,loin=9)=>{
  const {A,N,L,lo,hi}=s;let t0=0,t1=loin;for(let k=0;k<3;k++){const o=k?k>1?oz:oy:ox,d=k?k>1?dz:dy:dx;if(d<1e-9&&d>-1e-9){if(o<lo[k]||o>hi[k])return 9;continue}let a=(lo[k]-o)/d,b=(hi[k]-o)/d;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b}if(t0>t1)return 9
  const px=ox+dx*(t0+1e-6),py=oy+dy*(t0+1e-6),pz=oz+dz*(t0+1e-6);let x=Math.min(N[0]-1,Math.max(0,Math.floor((px-lo[0])/CASE))),y=Math.min(N[1]-1,Math.max(0,Math.floor((py-lo[1])/CASE))),z=Math.min(N[2]-1,Math.max(0,Math.floor((pz-lo[2])/CASE)))
  const sx=dx>0?1:-1,sy=dy>0?1:-1,sz=dz>0?1:-1,ix=Math.abs(dx)<1e-9?99:CASE/Math.abs(dx),iy=Math.abs(dy)<1e-9?99:CASE/Math.abs(dy),iz=Math.abs(dz)<1e-9?99:CASE/Math.abs(dz)
  let tx=ix>98?99:(lo[0]+(x+(sx>0?1:0))*CASE-ox)/dx,ty=iy>98?99:(lo[1]+(y+(sy>0?1:0))*CASE-oy)/dy,tz=iz>98?99:(lo[2]+(z+(sz>0?1:0))*CASE-oz)/dz,mieux=9
  for(;;){
   const C=L[(z*N[1]+y)*N[0]+x];if(C)for(let j=0;j<C.length;j++){const o=C[j]*9,ax=A[o+3],ay=A[o+4],az=A[o+5],bx=A[o+6],by=A[o+7],bz=A[o+8],qx=dy*bz-dz*by,qy=dz*bx-dx*bz,qz=dx*by-dy*bx,D=ax*qx+ay*qy+az*qz;if(D<1e-10&&D>-1e-10)continue
     const e=1/D,wx=ox-A[o],wy=oy-A[o+1],wz=oz-A[o+2],u=(wx*qx+wy*qy+wz*qz)*e;if(u<-1e-5||u>1.00001)continue;const rx=wy*az-wz*ay,ry=wz*ax-wx*az,rz=wx*ay-wy*ax,v=(dx*rx+dy*ry+dz*rz)*e;if(v<-1e-5||u+v>1.00001)continue;const h=(bx*rx+by*ry+bz*rz)*e;if(h>0&&h<mieux)mieux=h}
   const fin=tx<ty?tx<tz?tx:tz:ty<tz?ty:tz;if(mieux<=fin+1e-6)return mieux;if(fin>t1)return mieux;if(tx<=ty&&tx<=tz){x+=sx;tx+=ix;if(x<0||x>=N[0])return mieux}else if(ty<=tz){y+=sy;ty+=iy;if(y<0||y>=N[1])return mieux}else{z+=sz;tz+=iz;if(z<0||z>=N[2])return mieux}}}
 F.fer=g=>garder(fers,g.uuid,()=>{
  const P=g.attributes.position.array,D=g.attributes.dye,I=g.index?g.index.array:null,n=(I?I.length:P.length/3)/3,mou=new Set([hue.cloth,hue.lining,hue.camp,hue.lin,hue.plumeA]),cases=new Map(),vus=new Set(),X=[],cle=(x,y,z,p)=>(Math.round(x/p)*2003+Math.round(y/p))*2003+Math.round(z/p)
  for(let i=0;i<n;i++){const a=(I?I[i*3]:i*3),b=(I?I[i*3+1]:i*3+1)*3,c=(I?I[i*3+2]:i*3+2)*3,o=a*3;if(P[o+2]>-.12||D&&mou.has(D.getX(a))&&Math.hypot(P[o],P[o+1])>.06)continue
   const l=Math.max(Math.hypot(P[b]-P[o],P[b+1]-P[o+1],P[b+2]-P[o+2]),Math.hypot(P[c]-P[o],P[c+1]-P[o+1],P[c+2]-P[o+2]),Math.hypot(P[c]-P[b],P[c+1]-P[b+1],P[c+2]-P[b+2])),m=Math.min(60,Math.max(1,Math.ceil(l/FIN)))
   for(let j=0;j<=m;j++)for(let k=0;k<=m-j;k++){const u=j/m,v=k/m,w=1-u-v,x=P[o]*w+P[b]*u+P[c]*v,y=P[o+1]*w+P[b+1]*u+P[c+1]*v,z=P[o+2]*w+P[b+2]*u+P[c+2]*v,f=cle(x,y,z,FIN);if(vus.has(f))continue;vus.add(f);const q=cle(x,y,z,PAS);let C=cases.get(q);if(!C)cases.set(q,C=[]);C.push(X.length);X.push(x,y,z)}}
  const W=new Float32Array(X),larges=[];for(const [q,C] of cases)larges.push([C[C.length>>1],q]);return {W,larges,cases}})
 F.bord=(s,c,q)=>{let a=.12,b=.9;for(let i=0;i<11;i++){const r=(a+b)/2;if(F.viser(s,r*c,r*q,-1,0,0,1,1.03)<8)a=r;else b=r}return a}
 F.face=(s,x,y)=>{const h=F.viser(s,x,y,-1,0,0,1,1.05);return h>8?null:h-1}
 F.saillie=(f,s)=>{if(!f.fil){const L=f.fil=new Float32Array(132),W=f.W;for(let i=0;i<W.length;i+=3){const k=Math.round(-W[i+2]/.02);if(k>=0&&k<132&&-W[i]>L[k])L[k]=-W[i]}}const k=Math.min(130,Math.max(0,s/.02)),i=Math.floor(k);return f.fil[i]+(f.fil[i+1]-f.fil[i])*(k-i)}
 const VOISINS=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)VOISINS.push((x*2003+y)*2003+z)
 const RECUL=.9,O={d:9,x:0,y:0,z:0,l:[0,0,0],n:0},proches=[]
 F.buter=(s,f,M,n)=>{
  const e=M.elements,W=f.W,nx=n.x,ny=n.y,nz=n.z,un=i=>{const a=W[i],b=W[i+1],c=W[i+2],x=e[0]*a+e[4]*b+e[8]*c+e[12],y=e[1]*a+e[5]*b+e[9]*c+e[13],z=e[2]*a+e[6]*b+e[10]*c+e[14],h=F.viser(s,x+nx*RECUL,y+ny*RECUL,z+nz*RECUL,-nx,-ny,-nz,RECUL+.5);if(h>8)return 9;const d=h-RECUL;if(d<O.d){O.d=d;O.x=x-nx*d;O.y=y-ny*d;O.z=z-nz*d;O.l[0]=a;O.l[1]=b;O.l[2]=c}return d}
  O.d=9;proches.length=0;for(const q of f.larges){const d=un(q[0]);if(d<O.d+.03)proches.push(d,q[1])}
  const bas=O.d;if(bas>8)return O;const faits=new Set();for(let i=0;i<proches.length;i+=2)if(proches[i]<bas+.022)for(const v of VOISINS){const q=proches[i+1]+v;if(faits.has(q))continue;faits.add(q);const C=f.cases.get(q);if(C)for(const j of C)un(j)}
  return O}
 F.sol=(f,M,hauteur)=>{const e=M.elements,W=f.W;O.d=9;for(const [i] of f.larges){const a=W[i],b=W[i+1],c=W[i+2],x=e[0]*a+e[4]*b+e[8]*c+e[12],y=e[1]*a+e[5]*b+e[9]*c+e[13],z=e[2]*a+e[6]*b+e[10]*c+e[14],d=y-hauteur(x,z);if(d<O.d){O.d=d;O.x=x;O.y=y;O.z=z;O.l[0]=a;O.l[1]=b;O.l[2]=c}}return O}
}
//@@ lamefeu.js
'use strict'
const lamefeu13={contact:null,brasier:null,ruban:null,cercle:null,fil:null}
if(!R.software){
 const L13=lamefeu13,O=orages,A=apparat,L=entrees9,{film,piste,etape,alea,boum,clameur,onde,poussiere}=A.outils,{lin,lisse,pulse,cacher,naitre,forger,jourGrains,voile,uT,PREMUL,ruban9,AXE,HZ,secousse,doux}=O.outils13,{poudre,trace,trait}=O,jette=(...q)=>poudre.jette(...q),{ceil}=Math,w9=V()
 const brasier=L13.brasier={m:null,u:{uVoile:voile,uT,uA:{value:V()},uB:{value:V()},uVa:{value:V()},uVb:{value:V()},uForme:{value:new T.Vector4(.09,.08,.42,1)},uFront:{value:0},uRayon:{value:1.2}}}
 brasier.sommet=`uniform vec3 uA,uB;uniform vec4 uForme;uniform float uRayon;varying vec3 vP;void main(){vec3 C=(uA+uB)*.5+vec3(0.,uForme.z*.42,0.),E=normalize(cameraPosition-C),D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);C+=E*.22;vP=C+(D*position.x+H*position.y)*uRayon;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`
 brasier.image=`uniform sampler2D uVoile;uniform float uT,uFront,uRayon;
  // La carte de bruit est lue à une finesse choisie : dans une marche, celle que devine la carte graphique change d'un appareil à l'autre.
  #if __VERSION__>=300
  #define LU(c,n) textureLod(uVoile,c,n)
  #else
  #define LU(c,n) texture2D(uVoile,c)
  #endif
  uniform vec3 uA,uB,uVa,uVb;uniform vec4 uForme;uniform mat4 projectionMatrix;varying vec3 vP;
  vec3 B9;float BB,L9;
  // Combien ça brûle au point p, et à quelle hauteur de la langue. s : où sur le fer ; h : de combien la flamme s'en est élevée.
  vec2 feu(vec3 p){vec3 w=p-uA;float s0=clamp(dot(w,B9)/BB,0.,1.);vec3 vit=mix(uVa,uVb,s0),U=normalize(vec3(0.,1.,0.)-vit*.22);float BU=dot(B9,U),Bw=dot(B9,w),Uw=dot(U,w),det=BB*1.12-BU*BU,s=clamp((1.12*Bw-BU*Uw)/det,0.,1.),h=max(0.,dot(U,w-B9*s));vec3 r=w-B9*s-U*h;
   float al=s*L9,vif=smoothstep(uFront+.02,uFront-.14,s);if(vif<=0.)return vec2(0.);float T=uT,mont=abs(B9.y)/L9;
   float H=uForme.z*vif*(.42+1.25*LU(vec2(al*.62+.17,T*.33),1.).r)*(.55+.45*smoothstep(-.03,.22,s+.02))*(1.+.35*mont*s),v=h/max(H,.02);if(v>1.25)return vec2(0.);
   float R9=mix(uForme.x,uForme.y,s)*vif*(1.+.65*v)*(1.+.75*mont*s);if(dot(r,r)>pow(2.5*R9+.06+.45*h,2.))return vec2(0.); // trop loin du fer pour brûler : rien à lire
   float X=p.x*.82+p.z*.57,Z=p.z*.82-p.x*.57;vec4 n=LU(vec2(X*1.10+Z*.35,p.y*.50-T*.80),1.5),m=LU(vec2(Z*2.3+X*.9+.37,p.y*1.10-T*1.75),2.),k=LU(vec2(X*3.9-Z*1.7,p.y*1.9-T*2.7),2.5);
   r+=vec3(n.r-.5+.3*(m.b-.5),0.,m.r-.5+.3*(n.b-.5))*(.07+.55*h);float N=.44*n.r+.30*m.r+.26*k.g;return vec2(1.14-length(r)/max(R9,.004)-.10*v-.92*v*v+(N-.51)*(2.3+1.6*v),v);}
  void main(){B9=uB-uA;BB=max(dot(B9,B9),1e-4);L9=sqrt(BB);vec3 d=normalize(vP-cameraPosition),C=(uA+uB)*.5+vec3(0.,uForme.z*.42,0.),c=cameraPosition-C;float b=dot(c,d),q=b*b-dot(c,c)+uRayon*uRayon*.92;if(q<=0.)discard;q=sqrt(q);
   // Où le regard passe au plus près du fer : on ne marche qu'autour de là.
   vec3 w0=uA-cameraPosition;float bd=dot(B9,d),dd=dot(d,w0),sm=clamp((bd*dd-dot(B9,w0))/max(BB-bd*bd,.03*BB),0.,1.),tm=dd+bd*sm,demi=.17+max(uForme.x,uForme.y)*1.5+.30*uForme.z+.5*abs(bd)*abs(bd)/L9+.02*length(uVb),t0=max(.05,tm-demi),t1=tm+demi;
   const float N=32.;float pas=(t1-t0)/N,t=t0+pas*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uT*37.7);vec3 S=vec3(0.);float A=0.,z=0.,zw=0.;
   for(int i=0;i<32;i++){vec2 f=feu(cameraPosition+d*t);float D=f.x;if(D>0.){float coeur=smoothstep(.50,1.15,D)*(1.-.80*smoothstep(.08,.80,f.y));vec3 e=mix(vec3(.90,.045,.002),vec3(1.,.20,.014),smoothstep(.02,.30,D));e=mix(e,vec3(1.,.43,.06),smoothstep(.30,.80,D));e=mix(e,vec3(1.,.80,.36),coeur);
     float a=min(.7,smoothstep(0.,.46,D)*pas*7.2);S+=(1.-A)*e*a*(1.2+1.1*coeur);z+=(1.-A)*a*t;zw+=(1.-A)*a;A+=(1.-A)*a*.78;if(A>.97)break;}t+=pas;}
   vec3 w=cameraPosition+d*tm-uA;float s=clamp(dot(w,B9)/BB,0.,min(1.,uFront)),g=length(w-B9*s-vec3(0.,.07,0.)),halo=exp(-g*g*10.)*smoothstep(0.,.2,uFront)*smoothstep(0.,.55,q/uRayon);
   S+=vec3(1.,.26,.04)*halo*.20;S*=uForme.w;A*=uForme.w;S=S/(1.+.10*max(S.r,S.g));if(max(S.r,A)<.0004)discard;
   gl_FragColor=vec4(linearToOutputTexel(vec4(S,1.)).rgb,A*.82);
   #if __VERSION__>=300
   {float k=zw>.001?z/zw:max(.05,tm);vec4 u=viewMatrix*vec4(cameraPosition+d*k,1.);gl_FragDepth=clamp((projectionMatrix[2][2]*u.z+projectionMatrix[3][2])/-u.z*.5+.5,0.,1.);}
   #endif
  }`
 naitre(()=>{brasier.m=cacher(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({...PREMUL,uniforms:brasier.u,vertexShader:brasier.sommet,fragmentShader:brasier.image})));brasier.m.renderOrder=6})
 const brule9={hands:[.0,.2,0,.12,.12,.35],sword:[.20,1,0,.125,.105,.66],sun:[.20,1,0,.130,.110,.68],spear:[.64,1,0,.100,.130,.66],axe:[.50,.93,-.10,.100,.195,.62],hammer:[.48,.86,0,.100,.255,.64]},A9=V(),B9=V()
 brasier.suivre=(p,S,d,force,front)=>{
  const m=brasier.m,U=brasier.u;if(!m)return;const [s0,s1,cote,r0,r1,h]=brule9[p.weapon]||brule9.sword,l=allonge9[p.weapon]||1.3,w=p.weapons?.[p.weapon]?.rotation.z||0,x=cote*cos(w),y=cote*sin(w),g=S.prise||0;p.sword.updateWorldMatrix(true,false);p.sword.localToWorld(A9.set(0,0,g-l*s0));p.sword.localToWorld(B9.set(x,y,g-l*s1))
  if(S.fA&&d>0){const k=1-Math.exp(-d*16);U.uVa.value.lerp(w9.subVectors(A9,S.fA).divideScalar(d).clampLength(0,9),k);U.uVb.value.lerp(w9.subVectors(B9,S.fB).divideScalar(d).clampLength(0,14),k)}else{U.uVa.value.set(0,0,0);U.uVb.value.set(0,0,0)}
  (S.fA??=V()).copy(A9);(S.fB??=V()).copy(B9);U.uA.value.copy(A9);U.uB.value.copy(B9);U.uForme.value.set(r0,r1,h,force);U.uFront.value=front*1.2;U.uRayon.value=A9.distanceTo(B9)*.5+h*1.15+.22;m.visible=force>.01&&front>.01
 }
 const ruban=L13.ruban={n:72,m:null,t:[],u:{uVoile:voile,uT,uVie:{value:.62},uForce:{value:1}}}
 ruban.sommet='attribute vec3 fil;varying vec3 q;varying float d9;uniform sampler2D uVoile;uniform float uT,uVie;void main(){q=fil;float u=clamp((uT-fil.x)/uVie,0.,1.);vec3 p=position;vec4 n=texture2D(uVoile,vec2(fil.z*.21,fil.y*.4-uT*.3));p.y+=u*(.16+.40*fil.y)+u*(n.r-.5)*.45;p.xz+=(n.gb-.5)*.35*u;vec4 v=viewMatrix*vec4(p,1.);d9=-v.z;gl_Position=projectionMatrix*v;}'
 ruban.image=`varying vec3 q;varying float d9;uniform sampler2D uVoile;uniform float uT,uVie,uForce;void main(){float u=(uT-q.x)/uVie;if(u<0.||u>=1.)discard;vec4 n=texture2D(uVoile,vec2(q.z*.115,q.y*.30+u*.16-uT*.10)),m=texture2D(uVoile,vec2(q.z*.36+.3,q.y*.85-uT*.42));
   float y=q.y,nait=smoothstep(0.,.9,q.z),y9=y+(m.r-.5)*.20+(n.g-.5)*.16,bord=smoothstep(.02,.34,y9)*smoothstep(1.04,.82,y9),f=.40*n.r+.36*m.r+.24*m.g,D=f*1.62+.30*(1.-u)*y*y-u*1.0-.36+.16*(1.-u);D*=bord*nait;float a=smoothstep(.02,.24,D);if(a<.01)discard;
   vec3 e=mix(vec3(.80,.045,.002),vec3(1.,.21,.016),smoothstep(.03,.22,D));e=mix(e,vec3(1.,.47,.075),smoothstep(.20,.42,D));e=mix(e,vec3(1.,.86,.50),smoothstep(.46,.86,D+.12*(1.-u)*y));a*=uForce*smoothstep(.3,1.,d9);
   gl_FragColor=vec4(linearToOutputTexel(vec4(e*(1.05+.6*smoothstep(.4,.8,D)),1.)).rgb*a,a*.62);}`
 naitre(()=>{const N=ruban.n,K=5,g=new T.BufferGeometry(),I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*K*3),3));g.setAttribute('fil',new T.BufferAttribute(new Float32Array(N*K*3).fill(-1e4),3));for(let i=0;i<N-1;i++)for(let j=0;j<K-1;j++){const a=i*K+j;I.push(a,a+K,a+1,a+1,a+K,a+K+1)}g.setIndex(I);for(const k in g.attributes)g.attributes[k].setUsage(T.DynamicDrawUsage)
  ruban.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:ruban.u,vertexShader:ruban.sommet,fragmentShader:ruban.image})));ruban.m.renderOrder=5;ruban.K=K})
 ruban.vide=()=>{ruban.t.length=0;ruban.long=0;if(ruban.m)ruban.m.visible=false}
 ruban.trace=(A,B,oui)=>{
  const R9=ruban,L=R9.t,now=uT.value;if(oui){const q=L[0];if(q){const l=B.distanceTo(q.B),n=min(6,ceil(l/.16)),c0=S9(q),c1=S9({A,B});for(let i=1;i<=n;i++){const u=i/n;R9.long+=l/n;L.unshift({A:q.A.clone().lerp(A,u),B:arc9(q.B,B,c0,c1,u),t:mix(q.t,now,u),l:R9.long})}}else L.unshift({A:A.clone(),B:B.clone(),t:now,l:0});while(L.length>R9.n)L.pop()}
  while(L.length&&now-L.at(-1).t>R9.u.uVie.value)L.pop();const m=R9.m;if(!m)return;m.visible=L.length>1;if(!m.visible)return;const P9=m.geometry.attributes.position.array,F9=m.geometry.attributes.fil.array,K=R9.K;L.forEach((q,i)=>{for(let j=0;j<K;j++){const v=j/(K-1),o=(i*K+j)*3;P9[o]=mix(q.A.x,q.B.x,v);P9[o+1]=mix(q.A.y,q.B.y,v);P9[o+2]=mix(q.A.z,q.B.z,v);F9[o]=q.t;F9[o+1]=v;F9[o+2]=q.l}})
  m.geometry.setDrawRange(0,(L.length-1)*(K-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.fil.needsUpdate=true}
 const S9=q=>q.A,arc9=(b0,b1,c0,c1,u)=>{const c=c0.clone().lerp(c1,u),x=b0.clone().sub(c0),y=b1.clone().sub(c1),l=mix(x.length(),y.length(),u);return x.lerp(y,u).normalize().multiplyScalar(l).add(c)}
 const cercle=L13.cercle={m:null,u:{uVoile:voile,uT,uRayonC:{value:2},uHaut:{value:0},uForce:{value:1},uArc:{value:new T.Vector2(0,2)}}}
 naitre(()=>{const N=72,M9=4,P9=[],F9=[],I=[];for(let c=0;c<3;c++)for(let i=0;i<=N;i++)for(let j=0;j<=M9;j++){P9.push(i/N*tau,j/M9,c);if(i<N&&j<M9){const a=(c*(N+1)+i)*(M9+1)+j;I.push(a,a+M9+1,a+1,a+1,a+M9+1,a+M9+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setIndex(I)
  cercle.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:cercle.u,
   vertexShader:'uniform sampler2D uVoile;uniform float uT,uRayonC,uHaut;uniform vec2 uArc;varying vec4 q;varying float t9;void main(){float a=position.x,y=position.y,c=position.z,t=a*.1591549,k=texture2D(uVoile,vec2(t*3.+c*.3,uT*.16)).r,dev=dot(normalize(cameraPosition.xz-modelMatrix[3].xz),normalize((modelMatrix*vec4(sin(a),0.,cos(a),0.)).xz)),loin=abs(fract(t-uArc.x+.5)-.5)*2.,nait=smoothstep(uArc.y+.015,uArc.y-.10,loin),tete=exp(-pow((uArc.y-.07-loin)*10.,2.))*step(uArc.y,1.05),h=uHaut*(.80+.75*k)*(1.-.14*c)*mix(1.30,.52,smoothstep(-.35,.75,dev))*nait*(1.+.55*tete),r=uRayonC+(c-1.)*.15-y*h*.10+.16*(texture2D(uVoile,vec2(t*5.+c*.2,y*.35-uT*.4)).g-.5)*(.4+y*2.);q=vec4(t,y,c,h);vec4 v=modelViewMatrix*vec4(sin(a)*r,y*h,cos(a)*r,1.);t9=abs(dot(normalize((viewMatrix*modelMatrix*vec4(sin(a),0.,cos(a),0.)).xyz),normalize(v.xyz)));gl_Position=projectionMatrix*v;}',
   fragmentShader:`varying vec4 q;varying float t9;uniform sampler2D uVoile;uniform float uT,uForce;void main(){float y=q.y,c=q.z;vec4 n=texture2D(uVoile,vec2(q.x*3.+c*.37,y*q.w*.34-uT*.42+c*.2)),m=texture2D(uVoile,vec2(q.x*9.+c*.11,y*q.w*.80-uT*1.02));float w=texture2D(uVoile,vec2(q.x*19.-c*.3,y*q.w*1.30-uT*1.8)).g,f=.46*n.r+.31*m.r+.23*w,D=f*1.95-.42-y*(.50+.30*n.b)-.95*y*y;float a=smoothstep(.0,.34,D)*smoothstep(-.02,.30,y+.10*(m.g-.5));if(a<.004)discard;
    vec3 e=mix(vec3(.80,.035,.001),vec3(1.,.19,.012),smoothstep(.03,.30,D));e=mix(e,vec3(1.,.40,.05),smoothstep(.30,.62,D));e=mix(e,vec3(1.,.74,.30),smoothstep(.62,1.0,D)*(1.-.7*y));a*=uForce*mix(.18,1.,smoothstep(.02,.34,t9));gl_FragColor=vec4(linearToOutputTexel(vec4(e*.92,1.)).rgb*a*.80,a*.62);}`})));cercle.m.renderOrder=5})
 forger('feu',2.6,(x,n,h)=>{let a=0,b=0,k=0,f=.1;return (i,u,v)=>{const w=h();a+=(w-a)*.05;b+=(a-b)*.09;if(h()>.9988){k=.4+.6*abs(h());f=.02+.05*abs(h())}k*=1-f;return b*(5.2+1.6*sin(u*11+3*sin(u*4.7)))*min(1,u*5)*min(1,(1-v)*4)+(w-a)*k*.55}})
 forger('embrase',1.0,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),c=.02+.20*sin(PI*min(1,v*1.25))**2;a+=(w-a)*c;b+=(a-b)*c;return b*sin(PI*v**.55)**1.4*(1+.35*sin(u*63))*3+(w-a)*.05*(1-v)}})
 forger('crisse',.72,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),g=2700+900*v+260*sin(u*41),p=i*tau/HZ;a+=(w-a)*.6;return ((w-a)*.8+.28*sin(p*g+3*sin(p*331))+.16*sin(p*g*1.53+2*sin(p*517)))*sin(PI*min(1,v*1.02))**.6*(.55+.45*sin(u*260+4*sin(u*37)))}})
 const gestes=L13.gestes={
  sword:{A:[[0,-.335,.335,-.54],[.5,-.40,.335,-.605],[1,-.48,.36,-.64],[1.2,-.52,.37,-.65]],R:[[0,.02,.02,-.04],[.5,0,.10,.04],[1,-.04,.18,.12],[1.2,-.05,.20,.14]],phi:[[0,-.30,.97],[.5,.30,.97],[1,.95,.97],[1.2,1.12,.97]],s:[[0,.46],[.5,.82],[1,1.27],[1.2,1.55]],D:[[0,-.88,.04,-.46],[.5,-.85,.22,-.47],[1,-.76,.42,-.50],[1.2,-.70,.48,-.52]],t:[[0,.55,.35],[1.2,.55,.55]],sens:1},
  axe:{face:2.36,cap:-.60,pieds:[-.20,.02,.18,.24],A:[[0,-.43,.15,-.59],[1,-.56,.21,-.59],[1.2,-.59,.22,-.58]],R:[[0,.0,-.08,-.16],[1,.02,.05,-.05],[1.2,.02,.07,-.03]],phi:[[0,1.44,.48],[.45,.35,.42],[.75,-.50,.97],[1,-.75,.97],[1.2,-.90,.97]],s:[[0,.80],[1,.98],[1.2,1.0]],D:[[0,-.72,-.62,-.32],[1,-.22,-.88,-.42],[1.2,-.10,-.90,-.44]],t:[[0,.32,0],[1,.50,.45],[1.2,.52,.5]],sens:-1},
  hammer:{face:2.20,cap:-.60,pieds:[-.20,.02,.18,.24],A:[[0,-.44,.20,-.58],[1,-.57,.23,-.59],[1.2,-.59,.24,-.58]],R:[[0,-.02,-.05,-.20],[1,.0,.02,-.02],[1.2,.0,.04,0]],phi:[[0,1.19,.48],[.45,.30,.45],[.75,-.35,.97],[1,-.62,.97],[1.2,-.78,.97]],s:[[0,.80],[1,.92],[1.2,.94]],D:[[0,-.60,-.58,-.55],[1,-.40,-.74,-.54],[1.2,-.30,-.78,-.55]],t:[[0,.36,0],[1,.62,.25],[1.2,.64,.3]],sens:-1}}
 gestes.sun=gestes.sword;gestes.spear={...gestes.sword,prise:.95,cap:-.42,large:.15,s:[[0,1.45],[.5,1.80],[1,2.24],[1.2,2.52]],D:[[0,-.88,.04,-.46],[.5,-.86,.18,-.47],[1,-.80,.32,-.51],[1.2,-.76,.36,-.54]]}
 const AIR=.004,OUVRE=.95,BRAS=.67
 const un9=V(1,1,1),Me=new T.Matrix4(),Mi=new T.Matrix4(),Ma=new T.Matrix4(),e9=new T.Euler(),n9=V(),d9=V(),np=V(),f9=V(),b9=V(),h9=V(),x9=V(),y9=V(),z9=V(),q9=new T.Quaternion(),K={H:V(),q:new T.Quaternion(),D:V(),n:V(),ecu:V(),arme:V(),d:9}
 const placer=(p,M)=>{const h=p.hands[0].hand,o=p.shield;return M.compose(x9.copy(h.position).add(o.position),o.quaternion,un9)}
 const resoudre=(p,Q,u,ouvre=0,prise=0)=>{
  const tole=frottoir13.tole(p.worn.ecu.m.geometry),fer=frottoir13.fer(p.weapons[p.weapon].children[0].geometry),[phi,part]=piste(Q.phi,u),c=cos(phi),s=sin(phi),r=frottoir13.bord(tole,c,s)*part,[sl]=piste(Q.s,u),[tau9,pousse]=piste(Q.t,u),e=frottoir13.saillie(fer,sl),x=r*c,y=r*s
  placer(p,Me);Mi.copy(Me).invert();K.D.set(...piste(Q.D,u)).normalize();n9.set(c*sin(pousse),s*sin(pousse),-cos(pousse));d9.copy(K.D).transformDirection(Mi)
  np.copy(n9).addScaledVector(d9,-n9.dot(d9)).normalize();f9.copy(np).multiplyScalar(cos(tau9)).addScaledVector(b9.crossVectors(d9,np),sin(tau9)*Q.sens);b9.crossVectors(d9,f9);if(b9.dot(np)>0)b9.negate()
  h9.set(x,y,frottoir13.face(tole,x,y)??-.07).addScaledVector(d9,-sl).addScaledVector(b9,-e);x9.copy(b9).negate();z9.copy(d9).negate();y9.crossVectors(z9,x9);Ma.makeBasis(x9,y9,z9).setPosition(h9)
  const o=frottoir13.buter(tole,fer,Ma,n9);K.d=o.d;if(o.d<8)h9.addScaledVector(n9,AIR-o.d);K.ecu.set(o.x,o.y,o.z);K.arme.set(...o.l);if(prise)h9.addScaledVector(d9,prise)
  q9.setFromRotationMatrix(Ma);if(ouvre)q9.premultiply(q8.setFromAxisAngle(b9.crossVectors(d9,np).normalize(),ouvre));K.n.copy(n9);K.H.copy(h9).applyMatrix4(Me);K.q.setFromRotationMatrix(Me).multiply(q9);return K}
 const q8=new T.Quaternion(),q7=new T.Quaternion(),m9=new T.Matrix4()
 const garder=(p,H,q,prise)=>{const tole=frottoir13.tole(p.worn.ecu.m.geometry),fer=frottoir13.fer(p.weapons[p.weapon].children[0].geometry);Ma.compose(z9.copy(H).addScaledVector(y9.set(0,0,1).applyQuaternion(q),prise),q,un9).premultiply(Mi.copy(placer(p,Me)).invert());const o=frottoir13.buter(tole,fer,Ma,n9);if(o.d<AIR&&o.d>-.5)H.addScaledVector(z9.copy(n9).transformDirection(Me),AIR-o.d);return o.d}
 const tenirBras=(p,H,q)=>{const m=p.hands[1];poseArm(m,H.clone(),.25,p.outfit!=='armure');p.sword.quaternion.copy(q);p.body.updateWorldMatrix(true,false);m.hand.updateWorldMatrix(false,true);p.lame?.set(0,0,-1).transformDirection(p.sword.matrixWorld);const e=p.elan9;if(e){e.q.copy(q);const v=m.hand.position;e.fin[12]=v.x;e.fin[13]=v.y;e.fin[14]=v.z}if(figurines.pret)tenir(p,0)}
 const accrocs=[[0,.045],[.13,.115],[.25,.150],[.36,.27],[.55,.52],[.64,.575],[.82,.82],[1,1],[1.14,1.2]]
 const chemin=(Q,X)=>X<Q.tire?.045*ease((X-Q.touche)/(Q.tire-Q.touche))**1.6:piste(accrocs,(X-Q.tire)/(Q.lache-Q.tire))[0]
 const rebond=x=>x<=0?0:Math.exp(-x*8)*sin(x*25)
 const labour={b:[[0,.18,.02,-.50],[.5,.52,-.02,-.44],[1,.74,.02,-.16],[1.2,.78,.10,-.06]],l:[[0,.95,-.40],[.5,.05,-.44],[1,-1.05,-.40],[1.2,-1.35,-.20]]}
 const noter=(p,S,ou,u,d,sol)=>{const C=S.contact??={ecu:V(),arme:V(),monde:V(),n:V(),D:V(),u:0,v:0,sol};C.v=mix(C.v,d>1e-4&&S.la?min(2.4,ou.distanceTo(sol?C.monde:C.ecu)/d*.6+(sol?0:C.arme.distanceTo(K.arme)/d*.6)):0,part14(.35));S.la=1;C.u=u;C.D.copy(p.lame||C.D);L13.contact=C;return C}
 const frotterEcu=(p,S,Q,X,G)=>{
  const w9b=p.weapons[p.weapon],prise=G.prise||0,tard=G.face?.10:0,u=chemin(Q,X),kE=etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache+.10,Q.lache+.55,X))
  if(kE>0){const o=p.shield.rotation,[rx,ry,rz]=piste(G.R,clamp(u,0,1.2)),c=.10*rebond(X-Q.touche)-.16*rebond(X-Q.lache);o.set(mix(o.x,rx,kE)+.5*c*kE,mix(o.y,ry,kE)+c*kE,mix(o.z,rz,kE))}
  S.prise=prise*etape(Q.vient,mix(Q.vient,Q.touche,.7),X)*(1-etape(Q.lache+.02,Q.lache+.26,X));w9b.position.z=S.prise
  const k=etape(Q.vient,mix(Q.vient,Q.touche,.66),X)*(1-etape(Q.lache+.02+tard,Q.lache+.20+tard,X));if(k<=0&&!(X>Q.vient&&X<Q.haut+.1))return kE>0
  const pose=X<Q.touche?1-lisse(mix(Q.vient,Q.touche,.35),Q.touche,X)**2.4:0,quitte=max(0,(X-Q.lache-tard)/.16),ouvre=OUVRE*pose+1.1*quitte*quitte;if(k>0)w9b.rotation.z*=1-k
  placer(p,Me);n9.set(0,0,-1);const H=S.H??=V(),q=S.q??=new T.Quaternion();H.copy(p.hands[1].hand.position);q.copy(p.sword.quaternion);if(k>0){resoudre(p,G,u,ouvre,S.prise);if(tard)K.H.x+=.30*ease((X-Q.lache)/.16)
   const A9=p.hands[1].shoulder.position,trop=K.H.distanceTo(A9)-BRAS;if(trop>0){x9.subVectors(A9,K.H).setLength(trop);x9.y-=.35*trop;y9.copy(K.H).add(x9);const t2=y9.distanceTo(A9)-BRAS;if(t2>0)x9.add(y9.subVectors(A9,y9).setLength(t2));K.H.add(x9);const g=p.hands[0];poseArm(g,g.hand.position.clone().addScaledVector(x9,k),0,p.outfit!=='armure')}
   H.lerp(K.H,k);q.slerp(K.q,k)}
  const vrai=X>=Q.touche&&X<=Q.lache;if(!vrai)S.air=garder(p,H,q,S.prise);tenirBras(p,H,q)
  if(vrai){p.shield.updateWorldMatrix(true,true);const C=noter(p,S,K.ecu,u,S.dX||0,false);C.ecu.copy(K.ecu);C.arme.copy(K.arme);C.monde.copy(K.ecu).applyMatrix4(p.worn.ecu.m.matrixWorld);C.n.copy(K.n).transformDirection(p.shield.matrixWorld);frotter(p,S,C,S.dX||0)}
  return true}
 const labourer=(p,S,Q,X)=>{
  const k=etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache,Q.lache+.2,X));if(k<=0)return false;const m=p.weapons[p.weapon].children[0],fer=frottoir13.fer(m.geometry),u=chemin(Q,X),H=S.H??=V();m.updateWorldMatrix(true,false)
  H.copy(p.hands[1].hand.position);H.y+=(AIR+.05*(1-lisse(Q.vient,Q.touche,X))-frottoir13.sol(fer,m.matrixWorld,level).d)*k;tenirBras(p,H,(S.q??=new T.Quaternion()).copy(p.sword.quaternion))
  if(X>=Q.touche&&X<=Q.lache){m.updateWorldMatrix(true,false);const o=frottoir13.sol(fer,m.matrixWorld,level),C=noter(p,S,w9.set(o.x,o.y,o.z),u,S.dX||0,true);C.monde.copy(w9);C.ecu.copy(w9);C.arme.set(...o.l);C.n.set(0,1,0);frotter(p,S,C,S.dX||0)}
  return true}
 const raser=(p,S,haut,k)=>{
  const m=p.weapons[p.weapon].children[0],fer=frottoir13.fer(m.geometry),q=S.q??=new T.Quaternion();q.copy(p.sword.quaternion);p.body.getWorldQuaternion(q7).invert();let but=null,bouge=false
  for(let i=0;i<4;i++){p.sword.quaternion.copy(q);p.sword.updateWorldMatrix(true,true);const o=frottoir13.sol(fer,m.matrixWorld,level);but??=max(.012,mix(o.d,haut,k));const e=but-o.d;if(abs(e)<.002||e<0&&k<=0)break;p.sword.getWorldPosition(x9);const dx=o.x-x9.x,dz=o.z-x9.z,l=max(.25,hypot(dx,dz));q.premultiply(q8.setFromAxisAngle(y9.set(-dz/l,0,dx/l).normalize().applyQuaternion(q7),clamp(e/l,-.6,.6)));bouge=true}
  if(bouge)tenirBras(p,(S.H??=V()).copy(p.hands[1].hand.position),q);return bouge}
 L13.apres=(p,S)=>{
  const Q=S.Q,X=S.X,G=S.geste,ecu=S.quoi==='ecu'&&p.shield.visible&&!!p.worn?.ecu;L13.contact=null;if(!G||!p.armed||!p.sword.visible)return
  let fait=false;const o=S.tourne;if(ecu&&o?.[0]>0){const r=p.shield.rotation;r.set(mix(r.x,o[1],o[0]),mix(r.y,o[2],o[0]),mix(r.z,o[3],o[0]));fait=true}
  if(G.face){const w=p.weapons[p.weapon].rotation;w.z=mix(w.z,G.face,etape(Q.lache+.04,Q.lache+.34,X))}
  if(ecu?frotterEcu(p,S,Q,X,G):S.quoi==='sol'&&labourer(p,S,Q,X))fait=false
  if(X>Q.tour[0]-.15&&X<Q.releve[1]+.1&&raser(p,S,.012,etape(Q.tour[1]-.20,Q.tour[1]-.03,X)*(1-etape(Q.releve[0],Q.releve[0]+.22,X))))fait=false
  if(fait&&figurines.pret)tenir(p,0)}
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.cle==='flammes')L13.apres(p,S)}}
 const fil=L13.fil={max:72,m:null,B:null,L:[[],[]],u:{uVoile:voile,uT,uForce:{value:1},uDevant:{value:.035}}}
 naitre(()=>{
  const N=(fil.max+2)*2,I=[];for(let i=0;i<N-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}const r=ruban9(N,I);fil.B=r.B
  fil.m=cacher(new T.Mesh(r.g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:fil.u,vertexShader:trait.sommet,fragmentShader:`varying vec4 q;uniform sampler2D uVoile;uniform float uT,uForce;
   void main(){float c=min(1.25,q.z*uForce);if(c<.012||q.w<.0005)discard;float n=texture2D(uVoile,vec2(q.y*2.3,q.x*.13+uT*.05)).r-.5,x=abs(q.x)+n*.40,h=max(0.,1.-abs(q.x)),coeur=smoothstep(.62,.16,x),halo=h*h*h;
    vec3 k=mix(vec3(.30,.010,.0),vec3(1.,.10,.006),smoothstep(.04,.36,c));k=mix(k,vec3(1.,.36,.04),smoothstep(.34,.64,c));k=mix(k,vec3(1.,.80,.44),smoothstep(.62,.95,c));
    vec3 l=k*(coeur*(.30+1.55*c)+halo*.34*c);gl_FragColor=vec4(linearToOutputTexel(vec4(l,1.)).rgb,coeur*min(1.,c*1.8)*.6);}`})));fil.m.renderOrder=5})
 fil.vide=()=>{for(const l of fil.L)l.length=0;if(fil.m)fil.m.visible=false}
 fil.point=(i,v,n,now,pas=.008,force=1)=>{const l=fil.L[i],q=l.at(-1),x=v.x+n.x*.003,y=v.y+n.y*.003,z=v.z+n.z*.003,e=q?hypot(x-q[0],y-q[1],z-q[2]):9;if(e<pas){q[3]=now;q[5]=max(q[5],force);return}l.push([x,y,z,now,e>.09,force]);if(l.length>fil.max)l.shift()}
 const v8=V();fil.montrer=(p,now,froid)=>{const m=fil.m;if(!m)return;m.visible=fil.L.some(l=>l.length>1);if(!m.visible)return;const {position:P9,avant:A8,apres:Z8,tour:T8}=fil.B;let o=0;const X8=fil.X??=new Float32Array((fil.max+2)*3)
  fil.L.forEach((l,i)=>{const Mw=(i?p.weapons[p.weapon]?.children[0]:p.worn?.ecu?.m)?.matrixWorld;if(!l.length||!Mw)return;const n=l.length;l.forEach((q,j)=>{v8.set(q[0],q[1],q[2]).applyMatrix4(Mw);X8[j*3]=v8.x;X8[j*3+1]=v8.y;X8[j*3+2]=v8.z})
   for(let j=-1,lon=0;j<=n;j++,o++){const c=clamp(j,0,n-1),a=j<1||l[c][4]?c:c-1,b=j<0||j>=n-1||l[c+1]?.[4]?c:c+1,nu=j<0||j===n;if(c!==a)lon+=hypot(X8[c*3]-X8[a*3],X8[c*3+1]-X8[a*3+1],X8[c*3+2]-X8[a*3+2]);const age=now-l[c][3],ch=nu?0:l[c][5]*Math.exp(-age*froid[i])*(1+.10*sin(now*31+c*2.1)),bout9=min(1,min(c,n-1-c)/2+.35)
    for(let k=0;k<2;k++){const s=(o*2+k)*3,t9=(o*2+k)*4;for(let e=0;e<3;e++){P9.array[s+e]=X8[c*3+e];A8.array[s+e]=X8[a*3+e];Z8.array[s+e]=X8[b*3+e]}T8.array[t9]=k*2-1;T8.array[t9+1]=nu||l[c][4]?0:(i?.021:.026)*bout9;T8.array[t9+2]=lon;T8.array[t9+3]=ch}}})
  m.geometry.setDrawRange(0,max(0,(o-1)*6));for(const k in fil.B){const q=fil.B[k];q.clearUpdateRanges?.();q.addUpdateRange?.(0,o*2*q.itemSize);q.needsUpdate=true}}
 const gerbe=(S,C,n,{v0=2.2,v1=7.2,ouvert=.40,taille=1,vie=1}={})=>{const {x,y,z}=C.monde,{n:N,D}=C;for(let i=0;i<n;i++){const v=alea(v0,v1),t9=alea(.15,.85),e=()=>alea(-ouvert,ouvert),k=alea(.25,.95);jette(2,x,y,z,(N.x*k-D.x*t9+e())*v,(N.y*k-D.y*t9+alea(-.12,.62))*v,(N.z*k-D.z*t9+e())*v,alea(.009,.019)*taille,alea(.30,.95)*vie,Math.random()<.28?0xfff0d0:0xffb04a,{w:S.sol,dans:-alea(S.dX||.016)})}}
 const frotter=(p,S,C,d)=>{
  const Q=S.Q,X=S.X,now=uT.value,tire=X>Q.tire,v=C.v,{x,y,z}=C.monde;S.frotte=now;S.tire13=tire
  if(!S.choc){S.choc=1;gerbe(S,C,doux?8:26,{v0:1.2,v1:5.4,ouvert:.85,taille:.95,vie:.8});jette(6,x+C.n.x*.04,y+C.n.y*.04,z+C.n.z*.04,0,0,0,.72,.13,0xff9c48,{w:doux?.18:.5});jette(8,x+C.n.x*.06,y+C.n.y*.06,z+C.n.z*.06,0,0,0,.46,.09,0xffecc4,{w:doux?.4:.95})}
  if(!C.sol)fil.point(0,C.ecu,b9.copy(K.n),now,.008,tire?1:.55);fil.point(1,C.arme,b9.set(-1,0,0),now,.012,tire?1:.5)
  S.gr=(S.gr||0)+d*(tire?90+430*min(1,v/1.0):46*lisse(Q.touche+.12,Q.tire,X))*(doux?.4:1);{const n=floor(S.gr);S.gr-=n;gerbe(S,C,n,tire?{}:{v0:1,v1:3.2,vie:.7})}
  if((S.ec=(S.ec||0)-d)<0){S.ec=.034;const f=tire?.5+.5*min(1,v):.35*lisse(Q.touche,Q.tire,X);if(f>.05){jette(6,x+C.n.x*.03,y+C.n.y*.03,z+C.n.z*.03,0,0,0,alea(.34,.52)*(.5+f*.5),.085,0xff9436,{w:.55*f});jette(8,x+C.n.x*.05,y+C.n.y*.05,z+C.n.z*.05,0,0,0,alea(.26,.44)*(.5+f*.5),.065,0xffe2a8,{w:.8*f})}}
  if(tire&&(S.fu=(S.fu||0)-d)<0){S.fu=.055;jette(9,x,y-.015,z,0,0,0,alea(.09,.17),alea(.22,.40),0xffffff,{w:.8});if(Math.random()<.45)jette(4,x,y+.05,z,alea(-.1,.1),alea(.3,.6),alea(-.1,.1),alea(.08,.14),alea(.7,1.2),0x5a5250,{w:.22,p:.7});jette(3,x,y,z,alea(-.5,.5)-C.D.x*.5,alea(.1,.9),alea(-.5,.5)-C.D.z*.5,alea(.010,.020),alea(.6,1.3),0xff8a2e,{p:.5})}}
 const GRAND={jour:[.05,1.30],vient:.80,touche:1.30,tire:1.76,lache:3.02,haut:3.62,tour:[4.16,4.94],releve:[5.42,6.02],ralenti:[.30,.55],retombe:[.62,1.60],court:.46,T:6.5}
 const SERRE={jour:[0,.36],vient:.06,touche:.34,tire:.44,lache:1.10,haut:1.34,tour:[1.46,2.02],releve:[2.42,2.95],ralenti:[.6,.2],retombe:[.42,1.17],court:.34,T:3.6}
 const NOMS=['rx','ry','rz','tx','ty','bas','py'],pose9={
  grand:Q=>{const [T0,T1]=Q.tour,L9=Q.lache,H=Q.haut,[R0,R1]=Q.releve;return {
   b:[[0,.558,.055,-.292],[.46,.68,-.06,-.24],[.92,.58,.34,-.50],[Q.touche-.06,.64,.28,-.55],[Q.tire,.70,.26,-.54],[L9,.76,.34,-.32],[L9+.14,.84,.40,-.38],[L9+.32,.84,.50,-.42],[H,.66,.50,-.47],[T0-.20,.62,.54,-.45],[T0,.90,.44,-.02],[T1,.80,.10,-.28],[T1+.16,.70,-.04,-.30],[R0,.70,-.03,-.29],[R1,.62,.33,-.50],[Q.T,.62,.35,-.50]],
   a:[[0,-.544,.165,-.37],[.50,-.56,.06,-.30],[L9,-.50,.36,-.60],[L9+.22,-.74,.34,-.42],[H,-.78,.20,-.16],[T0-.18,-.78,.18,-.14],[T0,-.72,.14,-.24],[T1-.16,-.88,.30,.04],[T1+.16,-.90,.24,.08],[R0,-.88,.24,.04],[mix(R0,R1,.45),-.84,.42,-.22],[R1,-.66,.24,-.38],[Q.T,-.63,.21,-.38]],
   l:[[0,-.337,.44],[.46,-.74,-.34],[.92,-.26,1.16],[Q.touche-.08,.90,.12],[Q.tire,1.06,.10],[L9,.96,.44],[L9+.18,.18,.88],[H,-.06,1.46],[T0-.20,-.06,1.48],[T0,-1.70,.42],[T1,-1.05,-.24],[T1+.16,-.92,-.40],[R0,-.92,-.40],[R0+.32,-.70,.50],[R1,-.10,1.38],[Q.T,-.10,1.42]],
   o:[[L9+.55,0,0,.36,0],[T0-.10,0,0,.36,0],[T1-.22,1,.05,1.12,.10],[R0,1,.05,1.08,.12],[R1-.06,0,0,.36,0]],
   c:[[0,0,0,0,-.04,0,0,0],[.50,-.08,.02,0,-.30,.02,.03,0],[.92,.02,.10,.0,-.10,-.04,.0,.01],[Q.touche-.08,-.07,.22,.02,-.20,-.10,.05,0],[Q.touche+.06,-.15,.25,.03,-.18,-.14,.11,-.01],[Q.tire-.10,-.23,.27,.04,-.02,-.16,.16,-.02],[mix(Q.tire,L9,.5),-.10,.02,.0,.02,-.04,.13,0],[L9,.05,-.32,-.05,.08,.16,.07,.01],[L9+.16,.11,-.38,-.05,.16,.14,.03,.02],[H,.10,-.10,-.01,.06,-.10,0,.03],[T0-.20,.07,.0,0,.0,-.12,.02,.02],[T0,.02,-.42,0,.04,.10,.13,0],[T1,-.16,.10,0,.04,0,.24,0],[T1+.16,-.25,.0,0,.03,-.04,.31,0],[R0,-.23,0,0,.08,-.02,.30,0],[R1,.05,0,0,-.04,0,.05,.01],[Q.T,.04,0,0,.02,0,.04,.01]],
   s:[[0,-.02,.04,.04,-.02],[.42,-.10,-.10,.12,.14],[Q.tire-.30,-.12,-.18,.14,.24],[L9+.14,-.12,-.04,.14,.20],[T1-.02,-.12,-.20,.12,.26],[R0+.10,-.08,-.10,.10,.16]]}},
  serre:Q=>{const [T0,T1]=Q.tour,L9=Q.lache,H=Q.haut,[R0,R1]=Q.releve;return {
   b:[[0,.58,.30,-.46],[Q.touche-.03,.64,.28,-.55],[Q.tire,.70,.26,-.54],[L9,.76,.34,-.32],[L9+.12,.84,.44,-.40],[H,.68,.50,-.45],[T0,.90,.44,-.02],[T1,.80,.10,-.28],[T1+.12,.70,-.04,-.30],[R0,.70,-.03,-.29],[R1,.62,.33,-.50],[Q.T,.62,.34,-.50]],
   a:[[0,-.50,.18,-.40],[L9,-.50,.36,-.60],[L9+.12,-.68,.34,-.46],[H,-.74,.20,-.22],[T0,-.72,.14,-.24],[T1-.12,-.88,.30,.04],[T1+.12,-.90,.24,.08],[R0,-.88,.24,.04],[mix(R0,R1,.45),-.84,.42,-.22],[R1,-.68,.24,-.34],[Q.T,-.66,.22,-.35]],
   l:[[0,.10,.90],[Q.touche-.05,.90,.12],[Q.tire,1.06,.10],[L9,.96,.44],[L9+.10,.18,.92],[H,-.25,1.30],[T0,-1.70,.42],[T1,-1.05,-.24],[T1+.12,-.92,-.40],[R0,-.92,-.40],[R0+.22,-.70,.50],[R1,-.06,1.36],[Q.T,-.06,1.38]],
   o:[[L9+.30,0,0,.36,0],[T0-.02,0,0,.36,0],[T1-.16,1,.05,1.12,.10],[R0,1,.05,1.08,.12],[R1-.04,0,0,.36,0]],
   c:[[0,-.02,.10,0,-.10,0,.04,0],[Q.tire-.04,-.20,.26,.04,-.04,-.14,.14,-.02],[L9,.04,-.28,-.05,.08,.14,.07,.01],[H,.08,-.12,0,.06,-.04,.02,.02],[T0,.02,-.42,0,.04,.08,.12,0],[T1,-.16,.10,0,.04,0,.24,0],[T1+.12,-.25,0,0,.02,-.03,.30,0],[R0,-.23,0,0,.06,0,.29,0],[R1,.05,0,0,-.05,0,.05,0],[Q.T,.04,0,0,0,0,.05,0]],
   s:[[0,-.08,-.06,.10,.08],[Q.tire-.06,-.12,-.18,.14,.24],[T1-.02,-.12,-.20,.12,.26],[R0+.06,-.06,-.06,.06,.12]]}}}
 const tetes13=new WeakMap(),teteDe=p=>{const g=p.worn?.heaume?.m?.geometry;if(!g)return {devant:0,gueule:false};let o=tetes13.get(g);if(!o){const P=g.attributes.position;let v=0,b=0;for(let i=0;i<P.count;i++){const y=P.getY(i),z=-P.getZ(i);if(y>-.45&&y<.15&&z>v)v=z;if(y<-.45&&z>b)b=z}tetes13.set(g,o={devant:clamp(v-.60,0,.30),gueule:b>.70})}return o}
 const poses=new Map(),poseDe=Q=>{let q=poses.get(Q);if(!q)poses.set(Q,q=pose9[Q===GRAND?'grand':'serre'](Q));return q}
 const mener=(p,S,X)=>{
  const m=p.mise9,Q=S.Q,G=poseDe(Q);if(!m)return;m.b=piste(G.b,X);m.a=piste(G.a,X);let l=piste(G.l,X);const c=piste(G.c,X);NOMS.forEach((k,i)=>{m[k]=c[i]});for(const o of G.s)if(X>=o[0])m.s=o.slice(1);if(S.geste?.pieds&&S.quoi==='ecu'&&X>Q.vient-.2&&X<Q.lache+.14)m.s=S.geste.pieds.slice()
  const kE=S.geste?etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache,Q.lache+.24,X)):0
  if(kE>0){const u=clamp(chemin(Q,X),0,1.2);if(S.quoi==='ecu'){const a9=piste(S.geste.A,u),t9=min(1,S.tete.devant/.2)*(1-ease(u/.4)),r=.055*rebond(X-Q.touche)-.075*rebond(X-Q.lache);a9[1]-=.06*t9;a9[2]-=.02*t9;m.a=m.a.map((v,i)=>mix(v,a9[i],kE));m.a[2]+=r*kE}else{const b=piste(labour.b,u),w=piste(labour.l,u);m.b=m.b.map((v,i)=>mix(v,b[i],kE));l=l.map((v,i)=>mix(v,w[i],kE))}}
  if(S.tete.devant>0&&S.quoi==='ecu')m.tx=mix(m.tx,max(m.tx,.95*S.tete.devant),min(1,S.tete.devant*4)*etape(mix(Q.vient,Q.touche,.2),Q.touche-.04,X)*(1-etape(Q.lache+.08,Q.lache+.40,X)))
  const pese=S.geste?etape(Q.touche,Q.tire,X)*(1-etape(Q.lache-.1,Q.lache+.05,X)):0,tient=etape(Q.haut-.1,Q.haut+.1,X)*(1-etape(Q.tour[0]-.2,Q.tour[0],X))+etape(Q.releve[1]-.1,Q.releve[1]+.2,X);if(pese>0){m.rz+=.010*pese*sin(X*47);m.a[1]+=.004*pese*sin(X*53+1)}if(tient>0){const s=sin(X*3.4);m.py+=.010*tient*s;m.rx+=.016*tient*s;m.b[1]+=.012*tient*sin(X*3.4-.5);l=[l[0]+.03*tient*sin(X*2.1),l[1]+.02*tient*sin(X*2.7+1)]}
  {const r=etape(Q.tour[1]-.1,Q.tour[1]+.06,X)*(1-etape(Q.releve[0]+.08,Q.releve[1],X));m.b[0]+=.10*r+(S.geste?.large||0)*sin(PI*etape(Q.releve[0]-.05,Q.releve[1]+.12,X));m.b[1]+=.08*r;m.b[2]-=.05*r}
  if(S.geste?.face){const k=etape(Q.lache+.1,Q.haut,X)*(1-etape(Q.tour[0]-.1,Q.tour[0],X))+etape(Q.releve[0],Q.releve[1],X);m.b[0]+=.07*k}
  if(S.geste?.cap){const k=etape(Q.tour[0]-.3,Q.tour[0],X)*(1-etape(Q.releve[0],Q.releve[1],X));l[0]=mix(l[0],max(l[0],S.geste.cap),k)}
  S.tourne=piste(G.o,X);if(p.point)p.point=l}
 const bout13=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||1.3)*mix(.22,1,s)))
 const la=(S,s,f,y)=>[S.x-f*sin(S.h)+s*cos(S.h),S.sol+y,S.z-f*cos(S.h)-s*sin(S.h)]
 const teinte13=new T.Color(),chaleur13=new T.Color(0xff9c5c)
 const flamber=(Q,o)=>({...o,T:Q.T,Q,film:film([0,{w:0}],[Q===GRAND?.24:.10,{}],[Q.T,{}]),
  debut(p,S){O.debut(p,S);const U=O.voute.u;U.uAxe.value.set(S.x+AXE*sin(S.h),S.z+AXE*cos(S.h));U.uOuvre.value=0;U.uPlat.value=0;U.uTour.value=.16;U.uCharge.value=0;for(const e of U.uEclair.value)e.set(0,0,.01,0);U.uNoir.value.copy(lin(0x0d0912));U.uGris.value.copy(lin(0x2f2030));U.uClair.value.copy(lin(0x8a5a4c));if(O.voute.m)O.voute.m.visible=true
   S.Q=Q;S.dX=0;S.prise=0;S.tete=teteDe(p);S.contact=null;S.la=S.choc=0;S.quoi=!p.armed?'':hasShield(p)&&p.worn?.ecu&&!S.tete.gueule?'ecu':'sol';S.geste=S.quoi?gestes[p.weapon]||gestes.sword:null;while(S.geste&&L13.loger([[p,'flammes']]));
   ruban.vide();fil.vide();S.fA=S.fB=null;S.rayon9=clamp((allonge9[p.weapon]||1.3)*.62+1.12,1.75,2.55);S.trempe0=p.cloak.userData.trempe?.value.x;if(cercle.m){cercle.m.position.set(S.x,S.sol+.01,S.z);cercle.m.rotation.y=S.h}},
  pas(p,S,X,d){
   S.dX=d;const F=S.feu9,U=O.voute.u,[TOUR0,TOUR1]=Q.tour,LACHE=Q.lache,noir=etape(...Q.jour,X),tourne=X>TOUR0&&X<TOUR1,sol9=X>TOUR1-.05,s0=sin(S.h),c0=cos(S.h),vac=.82+.13*sin(X*37)+.09*sin(X*61+1),[f0,f1,cote]=brule9[p.weapon]||brule9.sword,l=allonge9[p.weapon]||1.3,C=S.contact
   const passe=C&&!C.sol?clamp((-C.arme.z/l-f0)/(f1-f0)):1,gerbe9=etape(LACHE,LACHE+.24,X);S.front=X<LACHE?max(S.front||0,min(.80*lisse(Q.tire+.14*(LACHE-Q.tire),LACHE,X),max(0,passe-.05))):mix(S.front||0,1,etape(LACHE,LACHE+.30,X));if(X<Q.tire)S.front=0;const front=S.front
   mener(p,S,X)
   const tour9=etape(TOUR0,TOUR1,X);p.h=S.h-tau*tour9;if(tourne&&p.point){const k=sin(PI*tour9),h=cos(p.h+p.point[0]-S.h+.25);p.point[1]=mix(p.point[1],.16-.62*min(1,1.4/l)*h,min(1,k*1.8));if(p.mise9)p.mise9.b[1]+=.10*k-.22*k*h}
   O.rythme=sol9?mix(.50,1,etape(TOUR1+.1,TOUR1+.9,X)):X>LACHE?mix(Q.ralenti[0],1,etape(LACHE+.06,LACHE+.06+Q.ralenti[1],X)):1
   const b=bout13(p,S,.7),R9=S.rayon9,jaillit=sol9?etape(TOUR1-.05,TOUR1+.13,X)*(1-.93*etape(TOUR1+Q.retombe[0],TOUR1+Q.retombe[1],X)):0,chaud=front*.55+.45*gerbe9+jaillit,eclat=doux?0:pulse(X,LACHE,.02,.11),choc=doux?0:pulse(X,Q.touche+.01,.015,.13),kF=X>LACHE?1:min(1,front*2.2);U.uBouche.value=.98*noir
   F.lampes=[[b.x-s0*.80,max(b.y+.02,S.sol+.85),b.z-c0*.80,0xff7a30,(2.9*front+3.7*gerbe9)*(1-.5*sin(PI*tour9))*(1-.55*min(1,jaillit))*vac,6.5],[S.x-s0*1.55,S.sol+.90,S.z-c0*1.55,0xff6420,jaillit*12*vac,8]]
   if(C&&X>=Q.touche&&X<LACHE+.30){const q=C.monde,k=1-etape(LACHE+.06,LACHE+.30,X),f=X<Q.tire?.55*lisse(Q.touche,Q.tire,X):X<LACHE?1.25+1.9*min(1,C.v):3.2,B9=F.lampes[0],n=C.n;F.lampes[0]=[mix(B9[0],q.x+n.x*.62-s0*.12,k),mix(B9[1],q.y+n.y*.4+.10,k),mix(B9[2],q.z+n.z*.62-c0*.12,k),0xff9a4c,mix(B9[4],f*(doux?1:alea(.82,1.12)),k)+5*eclat+3.4*choc,6]}
   Object.assign(F,{hemi:mix(1,.58-.14*kF,noir)+.25*eclat+.08*choc,soleil:mix(1,.12,noir),froid:mix(1,mix(.70,.30,kF),noir)+chaud*.36*vac,teinte:.80*noir,teinteS:.5*noir,cielC:0x7a6a9c,solC:0x7a4a38,soleilC:0xffb27a,froidC:teinte13.setHex(0x9fb6e8).lerp(chaleur13,kF).getHex(),ciel:.95*noir,palette:{zenith:0x120d1a,milieu:0x261a2a,bas:0x4a2f34,halo:0x5a3630},brume:0x3a2630,fond:0x241a2a,nuit:.55*noir,expo:mix(1,.98-.06*kF,noir),reflet:mix(1,.36,noir)+.10*chaud,froidDe:[mix(s0*6+c0*6,-s0*9,kF),mix(6,2.4,kF),mix(c0*6-s0*6,-c0*9,kF)],roulis:X<LACHE?mix(.035,-.035,etape(0,LACHE,X)):X<TOUR0?mix(-.05,.02,etape(LACHE,TOUR0,X)):-.03*Math.exp(-(X-TOUR1)*4)*(X>TOUR1?1:0)})
   S.air9=sol9&&X<TOUR1+Q.retombe[0]+.3?{x:S.x,y:S.sol+1.4,z:S.z,r:1.95,force:.78*min(1,jaillit*1.3)*(1-etape(TOUR1+Q.retombe[0]+.05,TOUR1+Q.retombe[0]+.3,X))}:{x:b.x,y:b.y+.85,z:b.z,r:1,force:.55*(X<TOUR0?gerbe9*(1-etape(TOUR0-.1,TOUR0,X)):etape(TOUR1+Q.retombe[0]+.3,TOUR1+Q.retombe[0]+.7,X))}
   poudre.u.uLampe.value.set(b.x,b.y,b.z,.6);poudre.u.uLampeC.value.set(1.5,.55,.14).multiplyScalar((.7*front+jaillit*1.6)*vac);jourGrains(mix(1,.14,noir),mix(1,.34,noir));poudre.u.uVentP.value.set(.9,0,-.4)
   if(p.vent9){p.vent9[0]=.08+.08*noir+.26*gerbe9*Math.exp(-max(0,X-LACHE)*1.1)+(sol9?.55*Math.exp(-(X-TOUR1)*1.6)+.10*etape(TOUR1+.8,TOUR1+1.5,X):0);p.vent9[1]=.25*sin(X*2.1);p.vent9[2]=1+gerbe9}chevelure.vent=S.crins9+.8*gerbe9;clameur(X>LACHE?1.4:.3);tribunes.chut=.85*etape(.1,Q.touche,X)*(1-etape(LACHE,LACHE+.15,X))
   if(p.cloak.userData.trempe&&front>.2)p.cloak.userData.trempe.value.x=trempes.braise
   S.passe9('nuit',.02,()=>foley(320,120,.6,.16));S.passe9('vient',Q.vient,()=>foley(700,1500,.34,.12));S.passe9('touche',Q.touche-.01,()=>{foley(3400,900,.06,.42);tone(1560,1320,.20,'triangle',.10);tone(2410,2380,.35,'sine',.035);boum(120,.16,.22);secousse(.55)})
   if(Q.tire-Q.touche>.2)S.passe9('pese',Q.touche+.10,()=>{S.pese=O.jouer('crisse',{gain:.20,vitesse:.62,fondu:.12});foley(190,90,.5,.22)})
   S.passe9('racle',Q.tire-.02,()=>{S.pese?.taire(.08);S.racle=O.jouer('racle',{gain:.60,vitesse:1.34/(LACHE-Q.tire+.06)});O.jouer('embrase',{gain:.34,vitesse:.72,dans:.3})})
   S.une('lache',LACHE,()=>{S.racle?.taire(.05);O.jouer('embrase',{gain:1.0,vitesse:.95});S.bruit=O.jouer('feu',{gain:.75,fondu:.25});tone(2380,2350,1.1,'sine',.075);tone(3570,3530,.8,'sine',.04);tone(1210,1190,.7,'triangle',.05);foley(5200,1400,.10,.40);boum(88,.34,.45);secousse(.9);cheer(1.2)
    if(C){const {x,y,z}=C.monde;gerbe(S,C,doux?26:84,{v0:2.6,v1:9,ouvert:.62,taille:1.1,vie:1.25});jette(6,x+C.n.x*.05,y+C.n.y*.05,z+C.n.z*.05,0,0,0,1.2,.20,0xffa040,{w:doux?.2:.55});jette(8,x+C.n.x*.08,y+C.n.y*.08,z+C.n.z*.08,0,0,0,.88,.17,0xffe8bc,{w:.90});for(let i=0;i<16;i++)jette(3,x,y,z,alea(-1.2,1.2),alea(.2,2),alea(-1.2,1.2),alea(.012,.026),alea(.9,1.9),i%2?0xff7a22:0xffb347,{p:.6})}})
   S.passe9('tour',TOUR0,()=>{O.jouer('embrase',{gain:.85,vitesse:1.1});foley(1500,300,.6,.3);secousse(.4)})
   S.une('cercle',TOUR1-.04,()=>{const q=bout13(p,S,1);S.arc=Math.atan2(q.x-S.x,q.z-S.z);S.rayon9=clamp(hypot(q.x-S.x,q.z-S.z)-.06,1.70,2.55);S.cours=0;boum(74,.5,.7);foley(2600,300,.22,.34);O.jouer('embrase',{gain:1.15,vitesse:.8});O.jouer('feu',{gain:.8,vitesse:.86,dans:.25,fondu:.2});secousse(1.3);cheer(1.6);trace.poser(1,S.x,S.z,S.h,S.rayon9/.80);onde(S.x,S.z,S.rayon9*1.5,.6)
    const x=S.x+sin(S.arc)*S.rayon9,z=S.z+cos(S.arc)*S.rayon9;poussiere(x,z,{n:9,v:1.6,taille:.30,force:.40,haut:.35,rayon:.22});for(let i=0;i<(doux?14:44);i++){const h=S.arc+alea(-1.1,1.1),v=alea(1.2,5);jette(2,x,S.sol+.05,z,sin(h)*v,alea(1,5),cos(h)*v,alea(.010,.022),alea(.4,1.0),i%4?0xffb04a:0xfff0d0,{w:S.sol})}})
   if(S.cours!==undefined){const u=clamp((X-TOUR1+.04)/Q.court),f1=1-(1-u)**1.7,R1=S.rayon9;if(f1>S.cours){S.nc=(S.nc||0)+(f1-S.cours)*130;while(S.nc>1){S.nc--;const h=S.arc+(Math.random()<.5?-1:1)*PI*mix(S.cours,f1,alea()),r=R1*alea(.94,1.04),v=alea(.2,1.5),e=Math.random();jette(3,S.x+sin(h)*r,S.sol+alea(.05,.5),S.z+cos(h)*r,sin(h)*v,alea(1.2,4.2),cos(h)*v,alea(.016,.036),alea(1.1,2.3),e<.33?0xffb347:0xff7a22,{p:.5});if(e<.36)jette(2,S.x+sin(h)*R1,S.sol+.08,S.z+cos(h)*R1,sin(h)*v*2.6,alea(1,4.5),cos(h)*v*2.6,alea(.012,.024),alea(.5,1.1),0xffb35a,{w:S.sol});if(e>.89)jette(4,S.x+sin(h)*R1,S.sol+.45,S.z+cos(h)*R1,sin(h)*.5,alea(.4,.9),cos(h)*.5,alea(.4,.7),alea(1.3,2.1),0x57504e,{w:.42,p:.9})}S.cours=f1}}
   S.une('releve',Q.releve[0]+.05,()=>{foley(900,260,.40,.22);foley(420,150,.5,.14)})
   S.image9=e=>{const f=X<LACHE?.78*etape(Q.tire+.10,Q.tire+.5*(LACHE-Q.tire),X):mix(.78,1,gerbe9);brasier.suivre(p,S,e,p.armed||X>LACHE?f:0,front);brasier.u.uForme.value.z*=X<LACHE?.46:.46+.26*gerbe9+.44*etape(LACHE+.05,LACHE+.5,X)+(tourne?.12:0);fil.u.uForce.value=1-etape(TOUR0-.2,TOUR0+.2,X);fil.montrer(p,uT.value,[X<LACHE?.55:1.15,X<LACHE?.9:2.6]);ruban.trace(brasier.u.uA.value,brasier.u.uB.value,X>TOUR0+.02&&X<TOUR1+.12)}
   if(front>.05&&p.armed){const k9=X<LACHE?.55:1,q=V(),pris=(z,c=cote)=>p.sword.localToWorld(q.set(c,0,(S.prise||0)-l*z));S.br=(S.br||0)+d*(tourne?150:46)*front*k9;while(S.br>1){S.br--;pris(mix(f0,mix(f0,f1,front),alea()),cote*alea(.6,1.2));const vb=brasier.u.uVb.value;jette(3,q.x+alea(-.05,.05),q.y+alea(.02,.2),q.z+alea(-.05,.05),alea(-.35,.35)+vb.x*.10,alea(.5,1.5),alea(-.35,.35)+vb.z*.10,alea(.012,.026),alea(.7,1.6),Math.random()<.4?0xffb347:0xff7a22,{p:.8})}
    S.fl=(S.fl||0)+d*7*front*k9;while(S.fl>1){S.fl--;pris(mix(f0,mix(f0,f1,front),alea(.3,1)));jette(4,q.x,q.y+.5,q.z,alea(-.1,.1),alea(.4,.7),alea(-.1,.1),alea(.13,.24),alea(.9,1.5),0x4d4644,{w:.26,p:.8})}}
   const m=cercle.m,r9=etape(TOUR1-.05,TOUR1+.22,X),cours=S.cours||0;if(m){m.visible=jaillit>.02&&cours>0&&X<TOUR1+Q.retombe[1]+.15;cercle.u.uArc.value.set((S.arc-S.h)/tau,cours*1.16);cercle.u.uRayonC.value=S.rayon9;cercle.u.uHaut.value=1.15*jaillit*(1+.35*Math.exp(-max(0,X-TOUR1)*6));cercle.u.uForce.value=min(1,jaillit*2.2)}
   if(sol9){trace.u.uFront.value=.72+.28*r9;trace.u.uChaud.value=clamp(1.25-(X-TOUR1)*.42)*min(1,cours*1.4);trace.u.uLueur.value.set(.9,.26,.05).multiplyScalar(jaillit*.7*vac*cours);if(cours>.9&&X<Q.T-.3){S.bs=(S.bs||0)+d*34;while(S.bs>1){S.bs--;const h=alea(tau),R9=S.rayon9;jette(3,S.x+sin(h)*R9,S.sol+.06,S.z+cos(h)*R9,alea(-.2,.2),alea(.3,1.2),alea(-.2,.2),alea(.010,.022),alea(.8,1.7),0xff8a2e,{p:.7})}}}
   p.gaze?.(X>LACHE-.05||front>.5?0xffa62e:S.yeux0??0xffc048);if(X>LACHE&&(S.lu=(S.lu||0)-d)<0){S.lu=.07;p.head.localToWorld(w9.set(0,.03,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.42,.13,0xff8a2a,{w:.36})}
   O.pas(p,S,X,d)
  },
  vue(p,S,X){
   const c=S.cote9||0,[TOUR0,TOUR1]=Q.tour,LACHE=Q.lache,haut=clamp((1.2-camera.aspect)/.75)
   if(X<Q.touche-.10){const k=ease(X/Q.touche);return {phi:mix(.34,.20,k),D:mix(4.3,3.5,k),y:mix(.46,.62,k),vise:mix(1.20,1.12,k),f:mix(43,41,k),cote:c*.14}}
   if(X<LACHE+.04){const k=lisse(Q.touche-.10,LACHE+.04,X),e=ease(k),q=S.quoi==='sol'?[.10,.35,.62]:[mix(-.10,-.14,e),.45,mix(1.14,1.24,e)],D=mix(2.55,2.15,e)*(1+.42*haut),w=mix(.30,-.20,k);return {oeil:la(S,q[0]-D*sin(w),q[1]+D*cos(w),mix(.86,.98,e)),but:la(S,...q),f:mix(37,36,k)+12*haut}}
   if(X<TOUR0){const k=etape(LACHE+.04,TOUR0,X),r=doux?0:Math.exp(-(X-LACHE)*7);return {phi:mix(-.12,-.24,k),D:mix(3.7,4.5,k)-.25*r,y:mix(.30,.40,k),vise:mix(1.72,1.62,k),f:mix(51,49,k)+3*r,cote:c*.12}}
   const k=etape(TOUR0,TOUR1+.2,X),j=etape(TOUR1+Q.retombe[0]-.1,Q.T-.1,X),r=pulse(X,TOUR1,.02,.12)*(doux?0:1);return {phi:mix(mix(-.12,-.34,k),-.48,j),D:mix(mix(5.6,6.0,k),4.7,j)+.35*r,y:mix(mix(.85,.62,k),.36,j),vise:mix(mix(1.22,1.25,k),1.55,j),f:mix(mix(47,46,k),44,j)+4*r,cote:c*mix(.4,.9,j)}},
  fin(p,S){p.h=S.h;L13.contact=null;for(const k in p.weapons)p.weapons[k].position.z=0;if(S.trempe0!==undefined&&p.cloak.userData.trempe)p.cloak.userData.trempe.value.x=S.trempe0;for(const m of [brasier.m,cercle.m])if(m)m.visible=false;ruban.vide();fil.vide();O.fin(p,S)}})
 {const pas9=[];for(let i=0;i<=64;i++)pas9.push(max(0,(piste(accrocs,(i+.5)/65)[0]-piste(accrocs,(i-.5)/65)[0])*65));const fort=max(...pas9);forger('racle',1.34,(x,n,h)=>{let a=0,b=0,q=0,s=0;return (i,u,v)=>{const w=h(),k=v*64,j=floor(k),e=mix(pas9[j],pas9[min(64,j+1)],k-j)/fort;s+=(e-s)*.004;a+=(w-a)*(.25+.45*s);b+=(a-b)*.06;q+=tau*(1500+1500*s+160*sin(u*37))/HZ;return ((a-b)*(.55+.45*sin(u*230+5*sin(u*41)))*1.1+.24*sin(q+3*sin(q*.137))+.15*sin(q*1.51+2*sin(q*.211))+.09*sin(q*2.33))*(.10+.95*s)*min(1,i/500)*min(1,(1-v)*30)}})}
 L.flammes=Object.assign(flamber(GRAND,{bref:.7,dit:5.10,seul:3.10}),{name:'Lame de feu',price:240,note:'Le fer mord le bord de l\u2019écu, s\u2019embrase, et trace un cercle de feu.',court:flamber(SERRE,{bref:.7,dit:2.12,seul:.52})})
 L13.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9)if(k==='flammes'&&p.worn?.ecu&&p.weapons?.[p.weapon]){const e=p.worn.ecu.m.geometry,g=p.weapons[p.weapon].children[0].geometry;if(!frottoir13.pret(e)){frottoir13.tole(e);return true}if(p.armed&&!frottoir13.pret(g)){frottoir13.fer(g);return true}}return false}
 naitre(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&L13.loger()})
}
//@@ tournette.js
'use strict'
const tournette13={la:false,seance:false,salle:'',v:null,but:null,depart:null,doigts:new Map(),elan:null,doux:.17,t:0,leve:false,
 tour:3.4,montee:1.7,
 pres:3.4,sol:.55,
 degage:{cour:7.8}}
{
 const T9=tournette13,D9=T9.doigts,horloge=()=>typeof performance==='object'?performance.now():0
 T9.ouverte=()=>!!roomNow&&(sheet?.tab==='amenager'||pastime?.kind==='nid')
 T9.actif=()=>T9.ouverte()&&!(pastime?.kind==='nid'&&accrocher9.plan==='mur')
 const borne=p=>T9.leve?clamp(p,-.34,.30):clamp(p,.24,1.36)
 const rayon=(c,x,z)=>{const G=T9.degage[roomNow.k]??roomNow.degage13;if(!G)return 1e9;const s=sin(c),k=cos(c),e=x*k-z*s;return sqrt(max(1,G*G-e*e))-x*s-z*k}
 const longueur=q=>max(T9.pres,min(q.l,rayon(q.c,q.x,q.z)/max(.08,cos(q.p))))
 T9.longueur=longueur
 T9.sous=(q,X,Y)=>{
  const u=camera.view?.enabled?camera.view:null,s=innerWidth/innerHeight,h=Math.tan(camera.fov*PI/360),nx=(2*(X+(u?.offsetX||0))/innerWidth-1)*h*s,ny=(1-2*(Y+(u?.offsetY||0))/innerHeight)*h,l=longueur(q),sc=sin(q.c),cc=cos(q.c),sp=sin(q.p),cp=cos(q.p)
  const dx=-sc*cp+nx*cc-ny*sc*sp,dy=-sp+ny*cp,dz=-cc*cp-nx*sc-ny*cc*sp;if(dy>-.03)return null;const k=(q.y+l*sp)/-dy;return [q.x+l*sc*cp+dx*k,q.z+l*cc*cp+dz*k]}
 T9.mesurer=()=>{
  const r=roomNow,s=max(.25,innerWidth/innerHeight),debout=(innerWidth<=680&&innerHeight>innerWidth*.8),h=Math.tan(49*PI/360),X=h*s*(sheet&&!debout?.6:1),Y=h*(sheet&&debout?.54:1),c=PI-(s<1?.22:.40),W=r.w/2,D=r.d/2,q={c,p:.92,l:12,x:0,y:T9.sol,z:0}
  for(const p of [.92,.98,1.04,1.10,1.16,1.22]){
   const sc=sin(c),cc=cos(c),sp=sin(p),cp=cos(p);let l=0;for(const [x,z] of [[-W,-D],[W,-D],[W,D],[-W,D]])l=max(l,x*sc*cp-q.y*sp+z*cc*cp+max(abs(x*cc-z*sc)/X,abs(-x*sc*sp-q.y*cp-z*cc*sp)/Y))
   l=clamp(l*(sheet?.76:.90),6.5,19);q.p=p;q.l=l;if(longueur(q)>=l*.93)break}
  q.l=longueur(q);return q}
 const loin=()=>T9.depart.l*1.3
 const tenir=q=>{const r=roomNow,l=longueur(q),m=clamp((T9.depart.l-l)/(T9.depart.l-T9.pres)*1.7),X=m*(r.w/2-.5),Z=m*(r.d/2-.5);q.x=clamp(q.x,-X,X);q.z=clamp(q.z,-Z,Z)}
 const approcher=(k,m0,m1=m0)=>{const q=T9.but,g=m0&&T9.sous(q,...m0);q.l=clamp(longueur(q)*k,T9.pres,loin());const n=m1&&T9.sous(q,...m1);if(g&&n){q.x+=g[0]-n[0];q.z+=g[1]-n[1]}tenir(q)}
 T9.remettre=()=>{if(!T9.but)return;const d=T9.depart,c=T9.but.c;Object.assign(T9.but,d,{c:c+angleDiff(d.c,c),y:T9.but.y});T9.elan=null;T9.doux=.20;foley(520,300,.05,.07)}
 T9.regarder=haut=>{if(!T9.ouverte()||!!haut===T9.leve||!T9.but)return;T9.leve=!!haut;T9.elan=null;T9.doux=.20;if(haut){T9.avant={...T9.but};Object.assign(T9.but,{p:-.16,l:max(4.6,roomNow.d*.62),x:0,z:roomNow.d*.10,y:min(2.5,roomNow.h*.74)})}else Object.assign(T9.but,T9.avant)}
 T9.viser=plan=>{if(T9.but){T9.but.y=plan==='plafond'?1.75:T9.sol;if(plan==='plafond')T9.but.p=min(T9.but.p,.86)}}
 T9.placer=()=>{
  if(!T9.ouverte()){if(T9.seance)fermer();return}
  const cle=roomNow.k+(innerWidth>innerHeight?' ':'|');if(!T9.seance||T9.salle!==cle){T9.seance=true;T9.salle=cle;T9.la=T9.leve=false;T9.depart=T9.mesurer();T9.but={...T9.depart};T9.elan=null;D9.clear()}
  if(!T9.actif()){T9.la=false;D9.clear();montrer(false);return}
  const q=T9.but,f=voulu()/zoom
  if(!T9.la){const p=toTown(a.x+focus.x,a.z+focus.z);T9.v={c:q.c+angleDiff(yaw-gateAngle,q.c),p:pitch,l:reach,x:p.x-roomNow.x,y:a.floor+1.217+focus.y+.62*high,z:p.z-roomNow.z};T9.la=true;T9.doux=.17;T9.t=t}
  const d=T9.d=clamp(t-T9.t,0,.1),v=T9.v,e=T9.elan;T9.t=t
  if(e&&!D9.size){q.c+=e.c*d;q.p=borne(q.p+e.p*d);const k=Math.exp(-d/.15);e.c*=k;e.p*=k;if(abs(e.c)+abs(e.p)<.02)T9.elan=null}
  T9.doux=D9.size?min(T9.doux,.05):T9.doux+(.05-T9.doux)*min(1,d*1.1);const k=1-Math.exp(-d/T9.doux);for(const n of ['c','p','x','y','z'])v[n]+=(q[n]-v[n])*k;v.l*=(longueur(q)/v.l)**k
  const l=T9.leve?v.l:min(v.l,max(T9.pres,rayon(v.c,v.x,v.z)/max(.08,cos(v.p)))),w=toWorld(roomNow.x+v.x,roomNow.z+v.z)
  yaw=gateAngle+v.c;pitch=v.p;reach=l;zoom=l/f;focus.x=w.x-a.x;focus.z=w.z-a.z;focus.y=v.y-a.floor-1.217-.62*high
  if(sheet)Object.assign(sheet,{yaw,zoom,pitch});else if(pastime.shot)Object.assign(pastime.shot,{yaw,pitch,zoom,x:focus.x,y:focus.y,z:focus.z})
  montrer(abs(q.c-T9.depart.c)>.05||abs(q.p-T9.depart.p)>.04||abs(longueur(q)/T9.depart.l-1)>.04||hypot(q.x,q.z)>.1)
 }
 function fermer(){const v=T9.v;if(T9.la&&v&&roomNow&&!sheet&&!speech&&!pastime){pitch=v.p;zoom=v.l/(voulu()/zoom);kept={zoom:roomNow.zoom||7.06,pitch:.30}}T9.seance=T9.la=T9.leve=false;T9.fin=t+1.5;T9.elan=null;D9.clear();montrer(false)}
 {const image=roam.draw;roam.draw=function(){T9.placer();return image.call(this)}}
 T9.pose=(e,tapis=null)=>{D9.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:horloge(),franc:D9.size>0,seul:!D9.size,tapis,L:[]});for(const q of D9.values())if(D9.size>1){q.franc=true;q.seul=false}T9.elan=null;try{C.setPointerCapture(e.pointerId)}catch{}}
 T9.glisse=e=>{
  const q=D9.get(e.pointerId);if(!q)return false;const X=e.clientX,Y=e.clientY,L=[...D9.values()],b=T9.but;if(!b||L.indexOf(q)>1)return true
  if(L.length>1){const o=L[q===L[0]?1:0];approcher(hypot(q.x-o.x,q.y-o.y)/max(24,hypot(X-o.x,Y-o.y)),[(q.x+o.x)/2,(q.y+o.y)/2],[(X+o.x)/2,(Y+o.y)/2])}
  else if(!q.franc){if(hypot(X-q.x0,Y-q.y0)<6)return true;q.franc=true}
  else{const c=-(X-q.x)*T9.tour/max(700,innerWidth),p=(Y-q.y)*T9.montee/max(560,innerHeight),n=horloge();b.c+=c;b.p=borne(b.p+p);q.L.push([n,c,p]);while(q.L.length&&n-q.L[0][0]>90)q.L.shift()}
  q.x=X;q.y=Y;return true}
 T9.lacher=e=>{
  const q=D9.get(e.pointerId);if(!q)return false;D9.delete(e.pointerId);if(D9.size||e.type==='pointercancel')return true
  const n=horloge(),L=q.L.filter(o=>n-o[0]<90);if(q.franc){if(L.length>1&&!(typeof gentle!=='undefined'&&gentle)){const s=max(24,n-L[0][0])/1000,som=i=>L.reduce((m,o)=>m+o[i],0)/s*.5;T9.elan={c:clamp(som(1),-1.3,1.3),p:clamp(som(2),-.5,.5)}}}
  else if(q.seul&&n-q.t0<500)toucher(e,q);return true}
 function toucher(e,q){if(pastime?.kind==='nid'){nidMark(q.tapis);return}const o=sheet&&nidR===roomNow?nidPouce9(e):null;if(o){closeSheet();nidStart(o)}}
 T9.manche=(x,y,d)=>{const b=T9.but;if(!b||!T9.la)return;b.c-=x*d*2.1;b.p=borne(b.p+y*d*1.1);T9.elan=null}
 T9.loupe=k=>{if(T9.but&&T9.la)approcher(k,null)}
 if(typeof document.createElement==='function'&&nidRay){
  document.addEventListener('pointerdown',e=>{if(sheet?.tab!=='amenager'||!roomNow||e.target!==C||e.button>0)return;e.stopImmediatePropagation();e.preventDefault();T9.pose(e)},true)
  document.addEventListener('pointermove',e=>{if(D9.has(e.pointerId)){e.stopImmediatePropagation();T9.glisse(e)}},true)
  for(const k of ['pointerup','pointercancel'])document.addEventListener(k,e=>{if(T9.lacher(e))e.stopImmediatePropagation()},true)
  document.addEventListener('wheel',e=>{if(!T9.la||e.target!==C)return;e.preventDefault();e.stopImmediatePropagation();T9.doux=min(T9.doux,.07);approcher(Math.exp(clamp(e.deltaY,-140,140)*.0015),[e.clientX,e.clientY])},{capture:true,passive:false})
 }
 const calque=13,voiles=new Map(),fondus=[],hauts={cour:{nord:2.4,ouest:2}};let lampes=false
 {const avant=drawRoom;drawRoom=()=>{
  avant();fondus.length=sombres.length=0;const r=roomNow,u=typeof soils==='object'&&soils.uniforms?.uReflet13;if(u)u.value=mix(u.value,T9.la?0:1,.15)
  ;if(!r||R.software||!T9.la&&t>(T9.fin??-1)){if(voiles.size)voiles.clear();return}if(voiles.salle!==r){voiles.clear();voiles.salle=r}
  const e=max(T9.d||0,1/120)/.24,o=toTown(camera.position.x,camera.position.z);for(const m of [...r.walls,...(r.hung||[])]){const haut=T9.la&&hauts[r.k]?.[m.userData.cote],[nx,nz]=m.userData.face,but=m.visible&&!(haut&&(o.x-r.x)*nx+(o.z-r.z)*nz>(nx?r.w:r.d)/2-haut)?1:0,v0=voiles.get(m)??but,v=v0+clamp(but-v0,-e,e);voiles.set(m,v);m.visible=v>=1;if(v>0&&v<1)fondus.push([m,v]);if(v<1&&r.dehors)sombres.push(m)}
  pieds(r)}}
 const traits={cour:{sud:[[-6.5,.22,-4.95,.22],[-3.45,.22,6.5,.22]],est:[[-5.5,.22,5.5,.22]],nord:[[-6.3,.2,-2.5,.2],[-2.5,.2,.3,.2],[2.1,.2,6.6,.2],[-2.3,.42,-2.3,5.6],[5.2,.42,5.2,5.6],[-2.5,5.72,5.4,5.72]],ouest:[[-5.3,.18,-2.23,.18],[-.97,.18,5.3,.18],[-5.12,.4,-5.12,5.4],[5.12,.4,5.12,5.4],[-5.3,5.5,5.3,5.5]]}}
 function pieds(r){
  const L9=traits[r.k];if(!L9||!T9.la){for(const k in traits)for(const c in rooms[k]?.pieds13||{})rooms[k].pieds13[c].visible=false;return}
  if(!r.pieds13){r.pieds13={};const n=town.children.length;for(const c in L9){const m=murDe(r,c),M=new Mason(),al=dice(613+c.length);M.at(m.x,0,m.z,m.ry,()=>{
    for(const [a,b,e,f] of L9[c])M.at((a+e)/2,0,(b+f)/2,atan2(b-f,e-a),()=>{const l=hypot(e-a,f-b)/2;craft.muret(M,-l,l,.30,.32,al,{fruit:.02})})
    if(r.k==='cour'&&c==='nord'){for(const [x,y,z,h,g] of [[-1.55,.02,4.9,.06,1],[-.46,.02,4.98,-.05,2],[-1.02,.485,4.94,.12,3],[4.45,.02,1.35,1.5,4]])M.at(x,y,z,h,()=>craft.botte13(M,{graine:g,l:1.02}));M.at(3.85,.02,4.4,0,()=>craft.meule13(M,1.0,.80,5));craft.jonchee13(M,1.2,3.0,2.6,2.2,70,8,()=>.03);M.lathe(-1.75,0,1.1,[[.30,0],[.37,.38],[.30,.78],[.27,.78],[.27,.70],[0,.70]],0x9a6a3c,3,14);for(const y of [.17,.62])M.cyl(-1.75,y,1.1,.365,.365,.05,iron,0,14)}})
    r.pieds13[c]=M.build(town,{cast:false})}for(const o of town.children.slice(n))o.userData.q=r.k}
  for(const c in r.pieds13)r.pieds13[c].visible=(voiles.get(r.murs[c])??1)<1}
 const sombres=[];{const S=R.shadowMap,rendre=S?.render;if(rendre)S.render=function(...x){if(!sombres.length||!S.autoUpdate&&!S.needsUpdate)return rendre.apply(this,x);const la=sombres.map(m=>m.visible);for(const m of sombres)m.visible=true;try{return rendre.apply(this,x)}finally{sombres.forEach((m,i)=>m.visible=la[i])}}}
 function fondre(oeil,L,v){
  const gl=R.getContext?.(),S=R.state;if(!gl||!S?.setBlending)return;if(!lampes){lampes=true;world.traverse(o=>{if(o.isLight)o.layers.enable(calque)})}
  const garde=[oeil.layers.mask,world.background,R.autoClear,R.shadowMap.autoUpdate],formes=[];for(const m of L){m.visible=true;m.traverse(o=>{if((o.isMesh||o.isPoints)&&!o.material.transparent){o.layers.enable(calque);formes.push(o)}})}
  oeil.layers.set(calque);world.background=null;R.autoClear=R.shadowMap.autoUpdate=false
  try{S.buffers.color.setMask(true);S.buffers.color.setLocked(true);gl.colorMask(false,false,false,false);R.render(world,oeil);S.buffers.color.setLocked(false);gl.colorMask(true,true,true,true)
   S.setBlending(T.NoBlending);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendColor(v,v,v,v);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);R.render(world,oeil)}
  finally{S.buffers.color.setLocked(false);gl.colorMask(true,true,true,true);gl.disable(gl.BLEND);S.setBlending(T.MultiplyBlending);S.setBlending(T.NoBlending);[oeil.layers.mask,world.background,R.autoClear,R.shadowMap.autoUpdate]=garde;for(const o of formes)o.layers.disable(calque);for(const m of L)m.visible=false}}
 T9.toits=(oeil,jumeaux)=>{const v=roomNow?.k==='cour'&&voiles.get(roomNow.murs.ouest);if(v>0&&v<1)fondre(oeil,jumeaux.filter(j=>j.q==='cour-toit').map(j=>j.m),ease(v))}
 {const image=roam.draw;roam.draw=function(){const r=image.call(this);if(fondus.length)fin27(()=>{for(const [m,v] of fondus)fondre(camera,[m],ease(v));fondus.length=0});return r}}
 let bouton=null,vu=false
 function montrer(on){if(on&&bouton){const o=pastime?.kind==='nid'?$('#nidBar'):document.body;if(o&&bouton.parentNode!==o)o.append(bouton)}if(on===vu)return;vu=on;if(!bouton){if(!on||typeof document.createElement!=='function'||!document.body?.append)return;bouton=make('button','');bouton.id='vue13';bouton.type='button';bouton.append(make('i','ico9 i-view'),make('span','','Vue de départ'));bouton.onclick=()=>T9.remettre();document.body.append(bouton)}bouton.hidden=!on}
}
//@@ onglets.js
'use strict'
const onglets13={zones:'#sheetTabs,.kinds,.miroir .rayons,.rayons12a,.bases12a,.genres12a,.rang9,#nidStock',voir(){}}
{
 const O=onglets13,dom=typeof document.createElement==='function'&&!!document.body&&typeof getComputedStyle==='function'&&typeof WeakMap==='function'
 O.marge=(E,i)=>E.j+(E.k>=0&&E.L[i][0]>E.L[E.k][0]+1?E.L[E.k][1]+E.e:E.L[i][0]>E.j+1?E.f:0)
 O.arrets=E=>[...new Set([0,...E.L.map(([p],i)=>clamp(p-O.marge(E,i),0,E.M)),E.M])].sort((p,q)=>p-q)
 O.lire=(E,x)=>{const {L,G,W,M,k,j,f}=E,c=L[k],u0=c?c[0]-x:0,gauche=!!c&&u0<j-.5,droite=!!c&&!gauche&&u0+c[1]>W-j+.5,avant=x>3,apres=x<M-3
  const vus=L.map(([p,l],i)=>{if(i===k)return 1;const ici=!G||G[i]===G[k],a=gauche&&ici?j+c[1]:avant?f:0,b=droite&&ici?W-j-c[1]:apres?W-f:W,u=p-x,v=u+l;return v<=(gauche&&ici?a:0)+1||u>=(droite&&ici?b:W)-1?-1:u<a-2||v>b+2?0:1});return {vus,avant,apres,gauche,droite}}
 O.placer=(E,i,x)=>{let s=x,m=1e9;for(const q of O.arrets(E)){const r=O.lire(E,q);if(r.vus[i]!==1||i===E.k&&(r.gauche||r.droite))continue;const c=abs(E.L[i][0]+E.L[i][1]/2-q-E.W/2)+abs(q-x)*.02;if(c<m){m=c;s=q}}return s}
 O.suite=(E,x,sens)=>{const P=O.arrets(E).filter(q=>sens>0?q>x+1:q<x-1);if(!P.length)return x;const loin=E.L.map(([p,l],i)=>[i,p,l]).filter(([,p,l])=>sens>0?p+l>x+E.W-(x<E.M-3?E.f:0)+2:p<x+(x>3?E.f:0)-2),p9=(sens>0?loin[0]:loin.at(-1))?.[1]
  const B=P.filter(q=>{const r=O.lire(E,q);return loin.every(([i,p])=>abs(p-p9)>1||r.vus[i]===1&&(i!==E.k||!r.gauche&&!r.droite))});return sens>0?B.at(-1)??P[0]:B[0]??P.at(-1)}
 if(dom){
  const etats=new WeakMap(),places=new Map(),attentes=new WeakMap(),calme=()=>typeof gentle!=='undefined'&&!!gentle,choisi='.on,[aria-pressed=true],[aria-selected=true]'
  const poser=(o,n,v)=>{if(o.style.getPropertyValue(n)!==v)o.style.setProperty(n,v)}
  const bords=(o,E)=>{const r=O.lire(E,o.scrollLeft);o.classList.toggle('av13',r.avant&&!r.gauche);o.classList.toggle('ap13',r.apres&&!r.droite);return r}
  const arret=o=>{const E=etats.get(o);if(!E||!o.isConnected)return;const r=bords(o,E);E.B.forEach((b,i)=>b.classList.toggle('hors13',r.vus[i]===0));o.classList.add('repos13');places.set(E.cle,E.x=o.scrollLeft)}
  const aller=(o,x,doux)=>{if(abs(o.scrollLeft-x)<1.5)arret(o);else if(doux&&!calme()){o.classList.remove('repos13');o.scrollTo({left:x,behavior:'smooth'})}else{o.scrollLeft=x;arret(o)}}
  const regler=o=>{
   const B=[...o.children].filter(b=>b.offsetWidth>0),k=B.findIndex(b=>b.matches(choisi)),W=o.clientWidth;if(!B.length||!W)return;const deux=o.id==='sheetTabs'&&B.length>7&&innerHeight>=600&&W>300;o.classList.toggle('deux13',deux)
   const l=B.map(b=>b.getBoundingClientRect().width),sig=[W,k,deux,...l.map(v=>Math.round(v*4))].join(),avant=etats.get(o),neuf=avant?.B[0]!==B[0];if(!neuf&&avant.sig===sig)return
   const S=getComputedStyle(o),e=parseFloat(S.columnGap)||0,j=parseFloat(S.paddingLeft)||0;let p=j;const L=l.map((v,i)=>{const q=[p,v];if(!deux||i%2||i===l.length-1)p+=v+e;return q}),M=max(0,o.scrollWidth-W),file=M>2&&(deux||S.display==='flex'&&S.flexWrap==='nowrap')
   if(neuf)o.classList.add('net13')
   const E={sig,B,L,G:deux?B.map((_,i)=>i%2):null,W,M,e,j,f:17,k,cle:(o.id||o.className.replace(/ ?(file13|repos13|av13|ap13|deux13)/g,''))+'|'+B.map(b=>b.textContent).join('|')};etats.set(o,E);o.classList.toggle('file13',file);poser(o,'--j13',j+'px')
   B.forEach((b,i)=>{b.classList.remove('hors13');b.style.scrollMarginLeft=file?O.marge(E,i)+'px':''});if(!file){o.classList.remove('repos13','av13','ap13');return}
   const la=places.get(E.cle);if(neuf&&la!==undefined&&abs(o.scrollLeft-la)>1)o.scrollLeft=min(la,M);const x=o.scrollLeft;aller(o,k<0?x:O.placer(E,k,x),la!==undefined);if(neuf)requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.remove('net13')))}
  O.voir=()=>{for(const o of document.querySelectorAll(O.zones))if(o.offsetParent)regler(o)}
  O.caler=o=>{const E=etats.get(o),x=o.scrollLeft;if(!E||E.M<=2)return false;aller(o,O.arrets(E).sort((p,q)=>abs(p-x)-abs(q-x))[0],true);return true}
  document.addEventListener('scroll',e=>{const o=e.target,E=o.nodeType===1&&etats.get(o);if(!E||E.M<=2||E.x!==undefined&&abs(o.scrollLeft-E.x)<1)return;E.x=undefined;o.classList.remove('repos13');bords(o,E);clearTimeout(attentes.get(o));attentes.set(o,setTimeout(()=>arret(o),130))},{capture:true,passive:true})
  document.addEventListener('click',e=>{const o=e.target,E=o.nodeType===1&&etats.get(o);if(!E||!o.classList.contains('file13'))return;const r=o.getBoundingClientRect(),sens=e.clientX>r.left+r.width/2?1:-1;aller(o,O.suite(E,o.scrollLeft,sens),true)})
  document.addEventListener('focusin',e=>{const b=e.target,o=b.parentNode,E=o?.nodeType===1&&etats.get(o);if(!E||E.M<=2)return;const i=E.B.indexOf(b);if(i>=0&&O.lire(E,o.scrollLeft).vus[i]!==1)aller(o,O.placer(E,i,o.scrollLeft),true)})
  {const avant=glisse.voir;glisse.voir=()=>{avant();O.voir()}}
  if(typeof MutationObserver==='function')for(const k of ['#boutique','#nidBar']){const n=$(k);if(n?.nodeType===1)new MutationObserver(L=>{if(L.some(m=>m.addedNodes.length))O.voir()}).observe(n,{childList:true,subtree:true})}
  document.fonts?.ready?.then?.(()=>O.voir())
 }
}
//@@ caisses.js
'use strict'
Object.assign(craft,{
 brins13(M,n,graine,lieu,{l=[.10,.28],e=.0036,droit=false,tons=[0xe9c870,0xd2a94e,0xb98f3a,0xf0d68a,0xc79c46]}={}){
  const r=dice(graine*131+7);for(let i=0;i<n;i++){const q=lieu(r,i),[x,y,z]=q,a=q[3]??r(tau),v=q[4]??r(-.10,.30),L=r(...l),c=cos(a),s=sin(a),m=L*(.45+r(.2)),p=r(-.05,.05)-L*.18;M.strand(droit?[[x,y,z],[x+c*L,y+L*v,z+s*L]]:[[x,y,z],[x+c*m-s*p,y+m*v,z+s*m+c*p],[x+c*L,y+L*v*.55-L*.10,z+s*L]],u=>e*(1-.45*u),tons[i%tons.length],9,3)}},
 lit13(M,l,p,b,graine,c=0xcfa650){const r=dice(graine*17+3),n=9,m=7,f=M.n,q=r(9);M.color(c);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/m*2-1,h=(1-u**4)*(1-v**4)*b+.022*sin(u*7+q)*cos(v*6-q)+r(.012);M.vert(u*l/2,h,v*p/2,-u*.5,1,-v*.5,u*l/2,v*p/2,8,0,0,r(.78,1.06))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,d=a+n+1;M.tri(a,d,a+1);M.tri(a+1,d,d+1)}},
 pochoir13(M,z,forme,c,H,r){
  const coupe=(P,k,y,sens)=>{const Q=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],u=(a[1]-y)*sens>=0,v=(b[1]-y)*sens>=0;if(u)Q.push(a);if(u!==v){const t9=(y-a[1])/(b[1]-a[1]);Q.push([mix(a[0],b[0],t9),y])}});return Q}
  H.forEach(([y0,y1],k)=>{let P=coupe(coupe(forme,k,y0+.004,1),k,y1-.004,-1);if(P.length<3)return;let aire=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length];aire+=a[0]*b[1]-b[0]*a[1]});if(abs(aire)<1e-5)return;if(aire>0)P=P.reverse();M.sheet(P.map(([x,y])=>[x,y,z]),mixColor(c,r()<.5?0x7a5a3a:0xf3e2c0,r(.02,.16)),11,{single:true})})},
 rose13(M,z,x,y,R0,H,r,a=0x8f2a20,b=0xead9b2){
  const P=(q,h)=>[x+q*sin(h),y+q*cos(h)];for(let i=0;i<20;i++){const h=i*tau/20,k=h+tau/20;craft.pochoir13(M,z,[P(R0*.98,h),P(R0*.98,k),P(R0*.84,k),P(R0*.84,h)],b,H,r)}
  for(const [d,l] of [[PI/4,.60],[0,.80]])for(let i=0;i<4;i++){const h=d+i*PI/2;for(const s of [-1,1])craft.pochoir13(M,z-.0006*(d?1:2),[P(0,0),P(R0*l,h),P(R0*l*.30,h+s*PI/4)],s>0?a:b,H,r)}},
 couvercle13(M,l,p,graine,ton){
  const r=dice(graine*53+3),n=4,w=(p+.03)/n,fonce=mixColor(ton,0x5a3420,.42);for(let k=0;k<n;k++){const z=-(p+.03)/2+w*(k+.5);M.box(r(-.007,.007),.014+r(-.0015,.0015),z,l+.03+r(-.012,.012),.028,w-.007,mixColor(ton,r()<.5?0x7a4a28:0xdcaa6c,r(.04,.26)),3);for(const s of [-1,1])for(const q of [-.25,.25])craft.tete13(M,s*(l/2-.14)+r(-.004,.004),.0275,z+q*w,1,1,.0095)}
  for(const s of [-1,1])M.box(s*(l/2-.14),-.014,0,.085,.026,p-.10,fonce,3)},
 caisse13(M,{l=1.1,h=.62,p=.62,graine=1,ton=0xb0743f,rangs=4,ouverte=false,fers=true,corde=0,ou=0,marque=null}={}){
  const r=dice(graine*97+11),e=.030,y0=.05,H=h-y0,hi=H/rangs,fonce=mixColor(ton,0x5a3420,.42),teinte=()=>mixColor(ton,r()<.5?0x74462a:0xdcaa6c,r(.03,.30)),clou=(x,y,z,n)=>craft.tete13(M,x,y,z,n?2:0,Math.sign(n?z:x),.0095),rangees=Array.from({length:rangs},(_,k)=>[y0+hi*k+.0035,y0+hi*(k+1)-.0035]),from=M.n
  for(const s of [-1,1])M.box(0,y0/2,s*(p/2-.10),l-.05,y0,.075,fonce,3);if(ouverte)M.box(0,y0+.012,0,l-.05,.024,p-.05,fonce,11,{skip:'u'})
  for(let k=0;k<rangs;k++){const [a,b]=rangees[k],y=(a+b)/2,q=b-a
   for(const s of [-1,1]){M.box(r(-.005,.005),y,s*(p/2-e/2),l-r(.012),q,e-r(.004),teinte(),3,{rz:r(-.004,.004)});M.box(s*(l/2-e/2),y,0,e-r(.004),q,p-2*e-.004,teinte(),3)}}
  for(const s of [-1,1]){for(const x of [-1,1]){const X=x*(l/2-(l>.7?.215:.045));M.box(X,y0+H/2,s*(p/2+.012),.082,H-.012,.026,mixColor(fonce,ton,r(.35)),3,{rz:r(-.006,.006)});for(const [a,b] of rangees)for(const q of [-.021,.021])clou(X+q+r(-.003,.003),mix(a,b,.5)+r(-.012,.012),s*(p/2+.0262),1)}
   M.box(s*(l/2+.012),y0+H*.70,0,.026,.075,p-.13,mixColor(fonce,ton,r(.35)),3);for(const q of [-1,1])clou(s*(l/2+.0262),y0+H*.70+r(-.01,.01),q*(p/2-.105),0)
   cordage11(M,souple11([[s*(l/2+.026),y0+H*.70,-.085],[s*(l/2+.046),y0+H*.68,-.080],[s*(l/2+.052),y0+H*.56,-.045],[s*(l/2+.053),y0+H*.52,0],[s*(l/2+.052),y0+H*.56,.045],[s*(l/2+.046),y0+H*.68,.080],[s*(l/2+.026),y0+H*.70,.085]],14),.021,0xc9a56b,10,4)
   for(const q of [-1,1])M.ball(s*(l/2+.032),y0+H*.70,q*.085,.017,.017,.017,0xb98f55,9,6)}
  if(fers)for(const sx of [-1,1])for(const sz of [-1,1])for(const [y,b] of [[y0+.058,0],[h-.058,1]]){const f=.106,t9=.0045,ia=0x4a4652;M.box(sx*(l/2-f/2+t9),y,sz*(p/2+t9/2),f,f,t9,ia,0);M.box(sx*(l/2+t9/2),y,sz*(p/2-f/2),t9,f,f,ia,0);for(const [u,v] of [[.030,-.028],[.080,.028]]){craft.tete13(M,sx*(l/2-u),y+v*(b?1:-1),sz*(p/2+t9),2,sz,.0105,0x6d6877);craft.tete13(M,sx*(l/2+t9),y+v*(b?1:-1),sz*(p/2-u),0,sx,.0105,0x6d6877)}}
  if(!ouverte){M.at(0,h,0,0,()=>craft.couvercle13(M,l,p,graine,ton));if(fers)for(const sx of [-1,1])for(const sz of [-1,1]){M.box(sx*(l/2-.040),h+.0305,sz*(p/2-.036),.106,.0045,.100,0x4a4652,0);for(const [u,v] of [[.018,.012],[.068,.060]])craft.tete13(M,sx*(l/2-u),h+.0325,sz*(p/2-v),1,1,.0105,0x6d6877)}}
  if(marque==='rose')craft.rose13(M,-p/2-.0015,0,y0+H*.50,H*.40,rangees,r)
  if(marque==='fleches')for(const x of [-.085,.085]){const Y=y0+H*.24,k=H*.52,c=0x24365e;craft.pochoir13(M,-p/2-.0015,[[x-.016,Y],[x+.016,Y],[x+.016,Y+k*.52],[x+.052,Y+k*.52],[x,Y+k],[x-.052,Y+k*.52],[x-.016,Y+k*.52]].map(q=>q),c,rangees,r)}
  if(marque==='mont')for(const [P9,c] of [[[[-.20,.20],[-.06,.72],[.02,.50],[.08,.60],[.20,.20]],0x2f5a48],[[[-.105,.55],[-.06,.72],[-.012,.59],[-.05,.52],[-.075,.60]],0xead9b2]])craft.pochoir13(M,-p/2-.0015-(c===0xead9b2?.0008:0),P9.map(([x,y])=>[x,y0+H*y]),c,rangees,r)
  for(let i=0;i<corde;i++){const x=ou+(corde>1?(i-.5)*.20:0),z=p/2+.016,Y=h+.028+.012,P=souple11([[x,Y+.002,0],[x,Y,z*.55],[x+.002,Y-.003,z-.03],[x,Y-.030,z+.004],[x-.003,h*.5,z+.001],[x,.045,z+.001],[x,.012,z-.045],[x,.010,0],[x,.012,-z+.045],[x,.045,-z-.001],[x+.004,h*.5,-z-.001],[x,Y-.030,-z-.004],[x,Y-.003,-z+.03],[x,Y,-z*.55],[x,Y+.002,0]],50);cordage11(M,P,.024,0xcaa468,6,4)
   for(const s of [-1,1])cordage11(M,souple11([[x,Y+.012,0],[x+s*.050,Y+.030,.030*s],[x+s*.105,Y+.020,.050*s],[x+s*.120,Y+.008,.010*s],[x+s*.060,Y+.012,-.022*s],[x,Y+.014,0]],12),.020,0xcaa468,9,3);for(const s of [-1,1])cordage11(M,souple11([[x,Y+.014,0],[x+s*.030,Y+.012,-.060],[x+s*.055,Y+.005,-.120+.02*s]],8),.020,0xcaa468,9,4);M.ball(x,Y+.014,0,.022,.018,.024,0xb98f55,9,7)}
  const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.62,1,ease((Y-bas)/.30)))
 },
 caisseOuverte13(M,o={}){
  const {l=1,h=.58,p=.62,graine=2,ton=0xb0743f}=o;craft.caisse13(M,{...o,ouverte:true});const y=h-.075
  M.at(0,y-.035,0,0,()=>craft.lit13(M,l-.062,p-.062,.085,graine))
  craft.brins13(M,150,graine,r=>{const a=r(tau),q=sqrt(r()),x=q*cos(a)*(l/2-.05),z=q*sin(a)*(p/2-.05);return [x,y+.05*(1-q*q)+r(-.01,.02),z,r(tau),r(-.05,.55)]})
  craft.brins13(M,42,graine+1,(r,i)=>{const s=i%3,u=r(-1,1);return s<2?[u*(l/2-.08),h-.012,(s?1:-1)*(p/2-.045),(s?1:-1)*PI/2+r(-.7,.7),r(.0,.5)]:[-(l/2-.045),h-.012,u*(p/2-.08),PI+r(-.7,.7),r(.0,.5)]},{l:[.10,.20]})
  for(const [x,z,t9,k,ru] of [[-.20,-.06,.55,.10,0xa8322c],[-.08,.10,.28,.05,0x2f5f8a],[-.24,.13,.90,-.04,0xa8322c]])M.at(x,y+.085,z,t9,()=>{M.cyl(0,0,0,.030,.030,.46,0xf1e2bd,1,12);M.cyl(0,0,0,.0325,.0325,.030,ru,9,12);for(const s of [-1,1])for(const q of [.022,.013])M.lathe(0,s*.2305,0,[[q,0],[q-.005,.0004*s]],0x9a8458,0,10)},{rz:PI/2-k})
  M.at(.20,y+.085,.02,-.75,()=>{M.cyl(0,-.10,0,.034,.034,.20,0x5a2f22,9,12);M.cyl(0,.07,0,.027,.027,.15,brass,0,12);M.cyl(0,.20,0,.021,.021,.12,brass,0,12);for(const [q,b] of [[-.205,.040],[0,.038],[.145,.031],[.258,.026]])M.lathe(0,q,0,[[b-.004,-.012],[b,0],[b-.004,.012]],brass,0,12);M.disc(0,-.216,0,.032,0xbfe0ee,0,12,-1)},{rz:PI/2-.12})},
 botte13(M,{l=1.05,h=.48,p=.52,graine=5}={}){
  const r=dice(graine*71+5),from=M.n,n=12,K=Array.from({length:n},(_,i)=>{const u=(i+.5)/n*2-1;return (1-.13*u**6-(abs(abs(u)-.46)<.09?.055:0))*r(.965,1.02)}),kx=x=>K[clamp(floor((x/l+.5)*n),0,n-1)],H9=i=>h*K[i],ton=()=>mixColor(0xcfa650,r()<.5?0x9a742a:0xecd083,r(.05,.45))
  const anneau=k=>{const H=h*k,P=p*k/2,c=.062;return [[c,-P],[H-c,-P],[H,-P+c],[H,P-c],[H-c,P],[c,P],[0,P-c],[0,-P+c]]},d=l/n/2,X9=i=>(i+.5)/n*l-l/2
  for(let i=0;i<n;i++){const Q=anneau(K[i]),x=X9(i),q=r(-.008,.008);M.color(ton());Q.forEach(([y,z],a)=>{const [y2,z2]=Q[(a+1)%8],ny=z2-z,nz=-(y2-y),f=M.n;for(const [X,Y,Z,v] of [[x-d,y,z,0],[x+d,y,z,0],[x+d,y2,z2,1],[x-d,y2,z2,1]])M.vert(X,Y,Z,0,ny,nz,(X+q)*3.2,((a+v)*.17+q*9)*3.2,8,0,0,.9+.16*(Y/h));M.quad(f,f+3,f+2,f+1)})
   for(const s of [-1,1]){const w=K[i+s];if(w!==undefined&&w>=K[i])continue;const B=w===undefined?null:anneau(w),f=M.n;if(!B){M.vert(x+s*d,H9(i)/2,0,s,0,0,H9(i)*1.6,0,8,0,0,.86);Q.forEach(([y,z])=>M.vert(x+s*d,y,z,s,0,0,y*3.2,z*3.2,8,0,0,.92));for(let a=0;a<8;a++)s>0?M.tri(f,f+1+a,f+1+(a+1)%8):M.tri(f,f+1+(a+1)%8,f+1+a);continue}
    Q.forEach(([y,z],a)=>{M.vert(x+s*d,y,z,s,0,0,y,z,8,0,0,.80);M.vert(x+s*d,B[a][0],B[a][1],s,0,0,y,z,8,0,0,.62)});for(let a=0;a<8;a++){const u=f+a*2,v=f+(a+1)%8*2;s>0?M.quad(u,v,v+1,u+1):M.quad(u,u+1,v+1,v)}}}
  const T9=[0xe9c870,0xd2a94e,0xb98f3a,0xf0d68a,0xa88030,0xdcb75c]
  craft.brins13(M,200,graine,(r,i)=>{const s=i%3,x=r(-.49,.44)*l,k=kx(x),d=r()<.5?0:PI;return s===0?[x,h*k+r(-.004,.006),r(-.42,.42)*p*k,r()<.7?d+r(-.35,.35):r(tau),r(-.02,.07)]:[x,h*k*r(.08,.92),(s===1?1:-1)*(p*k/2+r(-.003,.006)),d+(s===1?1:-1)*(d?-1:1)*r(-.01,.12),r(-.55,.55)]},{l:[.07,.21],e:.0040,droit:true,tons:T9})
  craft.brins13(M,64,graine+9,(r,i)=>{const s=i%2?1:-1;return [s*l*.485,h*r(.08,.86),r(-.42,.42)*p,(s>0?0:PI)+r(-.6,.6),r(-.45,.30)]},{l:[.05,.15],tons:T9})
  for(const s of [-1,1]){const x=s*l*.23,k=kx(x),Y=h*k+.004,z=p*k/2+.004;cordage11(M,souple11([[x,Y,0],[x,Y-.002,z*.72],[x,Y-.045,z-.008],[x,h*.5,z],[x,.045,z-.008],[x,.004,0],[x,.045,-z+.008],[x,h*.5,-z],[x,Y-.045,-z+.008],[x,Y-.002,-z*.72],[x,Y,0]],26),.013,0x7d5230,9,3);M.ball(x,Y+.006,.02,.012,.010,.016,0x6d4428,9,6)}
  const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-bas)/.26)))},
 meule13(M,R0,h,graine){const from=M.n;M.ball(0,-.02,0,R0,h,R0*.92,0xcfa650,8,15,{bump:.12,cap:PI*.52,shade:.3});M.ball(R0*.55,-.02,R0*.42,R0*.55,h*.5,R0*.5,0xc39a44,8,11,{bump:.14,cap:PI*.52,shade:.3})
  craft.brins13(M,190,graine,r=>{const a=r(tau),q=sqrt(r())*.98,y=h*sqrt(max(0,1-q*q));return [q*R0*sin(a),y*.98,q*R0*.92*cos(a),PI/2-a+r(-.9,.9),r(-.35,.25)-q*.45]},{l:[.10,.30],e:.0042});craft.jonchee13(M,0,0,R0*1.5,R0*1.4,50,graine+3);const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-bas)/.4)))},
 jonchee13(M,x0,z0,rx,rz,n,graine,sol=()=>0){craft.brins13(M,n,graine,r=>{const a=r(tau),q=sqrt(r())*(.35+.65*r()),x=x0+q*rx*cos(a),z=z0+q*rz*sin(a);return [x,sol(x,z)+.008+r(.012),z,r(tau),r(-.02,.05)]},{l:[.08,.24]})}
})
//@@ plumes.js
'use strict'
const plumes13={haut:.34,vol:.33}
{
 const G=plumes13,U={uT:{value:0}};let forme=null,peau=null
 const batir=()=>{const P=[],N=[],Q=[],I=[],H=G.haut,m=(x,y,z,nx,ny,nz,q,f,o)=>{const l=hypot(nx,ny,nz)||1;P.push(x,y,z);N.push(nx/l,ny/l,nz/l);Q.push(q,f,o);return P.length/3-1}
  const R=q=>[.030*sin(PI*q*.95),q*H,.028*q-.055*q*q],large=q=>sin(PI*clamp((q-.19)/.81*.92+.055))**.60
  const NB=20,fente={'1/6':.05,'1/7':.02,'-1/10':.055,'-1/11':.02,'-1/3':.03};for(const s of [1,-1])for(let i=0;i<NB;i++){const q0=.19+.785*i/NB,e=.785/NB,W=(s>0?.060:.047)*large(min(.985,q0+.09)),bas=fente[s+'/'+i]||0,rang=[]
   for(let k=0;k<=3;k++){const u=k/3,q=q0+(.165-.055*u)*u-bas*u,[x,y,z]=R(min(1,q)),w=W*u,l=e*(k===3?.62:1.55)*H,creux=-.26*w*w/.060+(i%2?.0009:-.0009)*u,n=[s*(.50*u+.08),(i%2?.17:-.07)-1.6*bas,-1];const a=m(x+s*w,y+(i%3===1?.002*u:0),z+creux,...n,q,s*u,0),b=m(x+s*w*.985,y+l,z+creux-.0012,...n,q+e,s*u,0);rang.push([a,b])}
   for(let k=0;k<3;k++){const [a,b]=rang[k],[c,d]=rang[k+1];I.push(a,c,b,b,c,d)}}
  {const n=9,c=5;let avant=null;for(let i=0;i<=n;i++){const q=i/n*1.0,[x,y,z]=R(q),r=mix(.0062,.0010,q**.8)*(i===0?.5:1),L=[];for(let j=0;j<c;j++){const h=j*tau/c;L.push(m(x+r*cos(h),y,z+r*sin(h),cos(h),.05,sin(h),q,0,1))}if(avant)for(let j=0;j<c;j++){const k=(j+1)%c;I.push(avant[j],L[j],avant[k],avant[k],L[j],L[k])}avant=L}}
  const n0=I.length;for(const o of [2,3]){const b=P.length/3;for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])m(x,y,0,0,1,0,x,y,o);I.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new T.BufferGeometry(),pose=(k,A9,n)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(A9),n));pose('position',P,3);pose('normal',N,3);pose('quoi',Q,3);g.setIndex(I);g.addGroup(0,n0,0);g.addGroup(n0,I.length-n0,1);g.boundingSphere=new T.Sphere(V(0,.45,0),.8);G.facettes=I.length/3;return g}
 const sommet=`attribute vec3 quoi;uniform float uT;varying vec3 vQ,vN,vO;varying float vPh;
void main(){vQ=quoi;vec3 o=modelMatrix[3].xyz;float ph=fract(sin(dot(o.xz,vec2(12.9,78.2)))*43758.5)*6.283;vPh=ph;vec3 p=position,n=normal;float vol=${G.vol.toFixed(2)}+.035*sin(uT*2.1+ph);
 if(quoi.z<1.5){float c=cos(.30),s=sin(.30);p=vec3(p.x*c-(p.y-.15)*s,p.x*s+(p.y-.15)*c+.15,p.z);n=vec3(n.x*c-n.y*s,n.x*s+n.y*c,n.z);float a=uT*1.05+ph;c=cos(a);s=sin(a);p=vec3(p.x*c+p.z*s,p.y+vol,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);vec4 w=modelMatrix*vec4(p,1.);vN=mat3(modelMatrix)*n;vO=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
 else if(quoi.z<2.5){vec4 w=modelMatrix*vec4(p.x*.30,.034,p.y*.30,1.);vN=vec3(0.,1.,0.);vO=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
 else{vec4 w=viewMatrix*(modelMatrix*vec4(0.,vol+.15,0.,1.));w.xy+=p.xy*.32;vN=vec3(0.,0.,1.);vO=-w.xyz;gl_Position=projectionMatrix*w;}}`
 const matieres=()=>{const m=new T.ShaderMaterial({uniforms:U,vertexShader:sommet,side:T.DoubleSide,fog:false,toneMapped:false,fragmentShader:`precision highp float;uniform float uT;varying vec3 vQ,vN,vO;varying float vPh;
void main(){vec3 n=normalize(vN),o=normalize(vO);if(dot(n,o)<0.)n=-n;vec3 r=reflect(-o,n);float h=r.y,f=abs(vQ.y);vec3 e=mix(vec3(.46,.27,.12),vec3(.86,.62,.34),smoothstep(-1.,-.05,h));e=mix(e,mix(vec3(1.16,1.02,.76),vec3(1.,.98,.94),smoothstep(.1,1.,h)),smoothstep(-.05,.34,h));
 vec3 c=vQ.z>.5?vec3(1.,.80,.40):mix(vec3(1.,.75,.27),vec3(1.,.96,.72),f*.80+.20*vQ.x);float s=pow(max(dot(r,normalize(vec3(-.45,.75,-.48))),0.),18.),g=exp(-pow((vQ.x-fract(uT*.21+vPh)*2.2+.5)*6.5,2.));gl_FragColor=vec4(c*e*(.94+.10*f)+vec3(1.,.93,.68)*(s*.55+g*.55),1.);}`})
  const l=new T.ShaderMaterial({uniforms:U,vertexShader:sommet,side:T.DoubleSide,transparent:true,depthWrite:false,premultipliedAlpha:true,fog:false,toneMapped:false,fragmentShader:`precision highp float;uniform float uT;varying vec3 vQ;varying float vPh;
void main(){float r=length(vQ.xy);if(r>1.)discard;float k=vQ.z<2.5?(exp(-r*r*5.)*.30+exp(-pow((r-.80)*15.,2.))*.24):exp(-r*r*6.)*.19;k*=(1.-r)*1.25*(.86+.14*sin(uT*2.1+vPh));gl_FragColor=vec4(vec3(1.,.74,.28)*k,k*.10);}`});return [m,l]}
 G.poser=g=>{const m=new T.Mesh(forme??=batir(),peau??=matieres());m.renderOrder=1;g.add(m);return m}
 listeners.push(name=>{if(name==='draw')U.uT.value=t%4096})
}
//@@ trace.js
'use strict'
const trace13={on:true,x0:-54,z0:17,pas:.4,nx:288,nz:186,pret:false,refaits:0,corps:.5}
{
 const X=trace13,{x0,z0,pas,nx,nz,corps}=X,N=nx*nz,LOIN=65535,D3=2.2
 const dk=[1,-1,nx,-nx,nx+1,nx-1,1-nx,-nx-1]
 X.douces=[{x:square.x,z:square.z,r:3.5}]
 let D=new Float32Array(N),D2=new Float32Array(N)
 const dedans=new Uint8Array(N),lot=new Int32Array(N),pile=new Int32Array(N)
 let vuN=-1,vuDer=null,vuZ=-1
 const change=()=>solids.length!==vuN||solids[solids.length-1]!==vuDer||zones.length!==vuZ
 const distance=(s,x,z)=>{let dx=x-s.x,dz=z-s.z;if(s.r)return hypot(dx,dz)-s.r;if(s.c!==undefined){const u=dx*s.c-dz*s.s;dz=dx*s.s+dz*s.c;dx=u}dx=abs(dx)-s.w;dz=abs(dz)-s.d;return dx>0&&dz>0?hypot(dx,dz):max(dx,dz)}
 const boite=q=>{if(q.poly){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const [x,z] of q.poly){a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}return [a,b,c,d]}if(q.c!==undefined){const r=hypot(q.w,q.d);return [q.x-r,q.x+r,q.z-r,q.z+r]}if(q.r)return [q.x-q.r,q.x+q.r,q.z-q.r,q.z+q.r];if(q.curve)return [-q.w,1.5+q.w,q.z0,q.z1];return [q.x0,q.x1,q.z0,q.z1]}
 function* dessiner(){
  const n0=solids.length,d0=solids[n0-1],z9=zones.length;let k9=0;D2.fill(D3);dedans.fill(0)
  for(const q of zones){if(q.seuil||q.room)continue;const [a,b,c,d]=boite(q),i0=max(0,floor((a-x0)/pas)),i1=min(nx-1,floor((b-x0)/pas)),j0=max(0,floor((c-z0)/pas)),j1=min(nz-1,floor((d-z0)/pas))
   for(let j=j0;j<=j1;j++){for(let i=i0;i<=i1;i++){const k=j*nx+i;if(!dedans[k]&&inside(q,x0+(i+.5)*pas,z0+(j+.5)*pas,0))dedans[k]=1}if((k9+=i1-i0)>900){k9=0;yield}}}
  const poser=(s,doux=-9)=>{if(s.x<-62)return;const R=(s.r||hypot(s.w,s.d))+D3,i0=max(0,floor((s.x-R-x0)/pas)),i1=min(nx-1,floor((s.x+R-x0)/pas)),j0=max(0,floor((s.z-R-z0)/pas)),j1=min(nz-1,floor((s.z+R-z0)/pas))
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*nx+i;if(!dedans[k])continue;const e=max(doux,distance(s,x0+(i+.5)*pas,z0+(j+.5)*pas));if(e<D2[k])D2[k]=e}k9+=(i1-i0)*(j1-j0)}
  for(let i=0;i<n0&&i<solids.length;i++){poser(solids[i]);if(k9>2600){k9=0;yield}}
  spots.forEach(([x,z],k)=>poser({x,z,r:k===2?1.16:.56}))
  for(const q of X.douces)poser(q,corps+.02)
  for(let k=0;k<N;k++)if(!dedans[k])D2[k]=0;yield
  lot.fill(0);let num=0;for(let k=0;k<N;k++)if(D2[k]>=corps&&!lot[k]){let h=0;pile[h++]=k;lot[k]=++num;while(h){const c=pile[--h];for(let j=0;j<4;j++){const m=c+dk[j];if(m>=0&&m<N&&!lot[m]&&D2[m]>=corps){lot[m]=num;pile[h++]=m}}}if((k9+=1)%40===39)yield}
  const D9=D;D=D2;D2=D9;X.pret=true;X.refaits++;vuN=n0;vuDer=d0;vuZ=z9
 }
 const caseEn=(x,z)=>{const i=floor((x-x0)/pas),j=floor((z-z0)/pas);return i<0||j<0||i>=nx||j>=nz?-1:j*nx+i},cx=k=>x0+(k%nx+.5)*pas,cz=k=>z0+(floor(k/nx)+.5)*pas
 X.caseEn=caseEn;X.lotDe=k=>k<0?0:lot[k];X.centre=k=>[cx(k),cz(k)]
 const large=X.large=(x,z)=>{const u=(x-x0)/pas-.5,v=(z-z0)/pas-.5,i=floor(u),j=floor(v);if(z<17.6)return hypot(x,z)<19?D3:0;if(i<0||j<0||i>=nx-1||j>=nz-1)return 0;const k=j*nx+i,a9=u-i,b9=v-j;return (D[k]*(1-a9)+D[k+1]*a9)*(1-b9)+(D[k+nx]*(1-a9)+D[k+nx+1]*a9)*b9}
 const F=X.pasDe=new Uint16Array(N).fill(LOIN),suite=new Int32Array(N),avant=new Int32Array(N),seau=new Int32Array(64)
 let buts=null,compte=null
 const peine=d=>d<.62?2.6:d<.85?1.7:d<1.15?.8:d<1.5?.3:0
 const franchie=k=>k>=0&&k<N&&D[k]>=corps
 const proche=(x,z,ok)=>{const i0=floor((x-x0)/pas),j0=floor((z-z0)/pas);let best=1e9,out=-1;for(let b9=-9;b9<=9;b9++)for(let a9=-9;a9<=9;a9++){const i=i0+a9,j=j0+b9;if(i<0||j<0||i>=nx||j>=nz)continue;const k=j*nx+i;if(D[k]<corps||ok&&!ok(k))continue;const X9=cx(k),Z9=cz(k),d=hypot(X9-x,Z9-z);if(d>=best)continue;const n=d+(d>.7&&!degage(x,z,X9,Z9)?2.4:0);if(n<best){best=n;out=k}}return out}
 const degage=(ax,az,bx,bz)=>{const L=hypot(bx-ax,bz-az),n=Math.ceil(L/.3);for(let i=1;i<n;i++)if(large(mix(ax,bx,i/n),mix(az,bz,i/n))<.06)return false;return true}
 const loin13=(x,z,l)=>{let best=1e9,out=-1;for(let k=0;k<N;k++)if(lot[k]===l){const d=hypot(cx(k)-x,cz(k)-z);if(d<best){best=d;out=k}}return out}
 function* compter(g){
  F.fill(LOIN);seau.fill(-1);if(g<0){X.but=-1;return}
  const mettre=(k,c)=>{const s=c&63,h=seau[s];suite[k]=h;avant[k]=-1-s;if(h>=0)avant[h]=k;seau[s]=k},oter=k=>{const p=avant[k],n=suite[k];if(p<0)seau[-1-p]=n;else suite[p]=n;if(n>=0)avant[n]=p}
  F[g]=0;mettre(g,0);let c=0,vide=0,k9=0;while(vide<64){const k=seau[c&63];if(k<0){c++;vide++;continue}vide=0;oter(k)
   for(let j=0;j<8;j++){const d=dk[j],m=k+d;if(!franchie(m))continue;if(j>3){const e=d>0?nx:-nx;if(D[k+e]<corps*.8||D[m-e]<corps*.8)continue}const v=c+Math.round((j>3?14:10)*(1+peine(D[m])));if(v<F[m]){if(F[m]!==LOIN)oter(m);F[m]=v;mettre(m,v)}}
   if(++k9>2200){k9=0;yield}}
  X.but=g}
 X.but=-1
 X.viser=(x,z,ici=null)=>{const l=ici&&X.pret?lot[proche(ici.x,ici.z)]||0:buts?.[3]||0;if(!buts||hypot(x-buts[0],z-buts[1])>.5||buts[2]!==X.refaits||l&&l!==buts[3]){buts=[x,z,X.refaits,l,ici?[ici.x,ici.z]:null];compte=null;X.sait=false;X.demande=true}}
 function* oeuvre(){
  if(change()||!X.pret)yield* dessiner()
  if(X.demande&&buts){X.demande=false;buts[2]=X.refaits;if(buts[4]){const k=proche(...buts[4]);buts[3]=k<0?0:lot[k]}const l=buts[3];let g=proche(buts[0],buts[1],l?k=>lot[k]===l:null);if(g<0&&l)g=loin13(buts[0],buts[1],l);yield* compter(g);X.sait=true;X.tours=(X.tours||0)+1}
 }
 X.avancer=(ms=1.2)=>{if(!builtTown)return false;if(!compte&&(change()||!X.pret||X.demande)){if(change()&&buts&&X.pret)X.demande=true;compte=oeuvre()}
  if(compte){const de=performance.now();while(compte){if(compte.next().done){compte=null;break}if(performance.now()-de>ms)break}}
  return !!X.sait&&!X.demande}
 X.finir=()=>{for(let i=0;i<4&&!X.avancer(1e9);i++);return !!X.sait}
 X.reste=(x,z)=>{const k=proche(x,z,q=>F[q]<LOIN);return k<0?-1:F[k]/10*pas}
 const MAX=620,bx=new Float32Array(MAX),bz=new Float32Array(MAX),qx=new Float32Array(MAX),qz=new Float32Array(MAX)
 const voit=(ax,az,X9,Z9,r)=>{const L=hypot(X9-ax,Z9-az),n=Math.ceil(L/.3);for(let i=1;i<=n;i++)if(large(mix(ax,X9,i/n),mix(az,Z9,i/n))<r)return false;return true}
 X.suivre=(x,z,L,fin=null,serre=0)=>{
  const lice=z<17.6,vers13=fin&&fin[1]<17.6;if(lice&&vers13){L.x[0]=x;L.z[0]=z;L.x[1]=fin[0];L.z[1]=fin[1];L.n=2;L.long=hypot(fin[0]-x,fin[1]-z);return true}
  let k=lice?caseEn(0,18.4):caseEn(x,z);if(k<0||F[k]===LOIN||!franchie(k))k=proche(x,z,q=>F[q]<LOIN);if(k<0)return false
  let n=0;bx[n]=x;bz[n++]=z;if(lice){if(z<8.6){bx[n]=0;bz[n++]=9.6}for(let u=max(10.2,z+.6);u<18;u+=.6){bx[n]=0;bz[n++]=u}}if(hypot(cx(k)-x,cz(k)-z)>.35){bx[n]=cx(k);bz[n++]=cz(k)}
  for(let i=0;i<MAX-4&&F[k]>0;i++){let m=k,v=F[k];for(let j=0;j<8;j++){const q=k+dk[j];if(q<0||q>=N||F[q]>=v)continue;if(j>3){const d=dk[j],e=d>0?nx:-nx;if(D[k+e]<corps*.8||D[q-e]<corps*.8)continue}v=F[q];m=q}if(m===k)break;k=m;bx[n]=cx(k);bz[n++]=cz(k)}
  if(vers13)for(let u=17.6;u>max(9.6,fin[1]+.3);u-=.6){bx[n]=0;bz[n++]=u}
  if(fin&&hypot(bx[n-1]-fin[0],bz[n-1]-fin[1])>.25){bx[n]=fin[0];bz[n++]=fin[1]}else if(fin){bx[n-1]=fin[0];bz[n-1]=fin[1]}
  let m=0,i=0;qx[m]=bx[0];qz[m++]=bz[0];while(i<n-1){let j=i+1,bon=i+1,mince=9;for(;j<n&&j<i+140;j++){mince=min(mince,large(bx[j],bz[j]));if(j>i+1&&!voit(bx[i],bz[i],bx[j],bz[j],min(1.02,max(corps*.96,mince-.03))))break;bon=j}i=bon;qx[m]=bx[i];qz[m++]=bz[i]}
  let s=0,r=0;L.x[0]=qx[0];L.z[0]=qz[0];r=1;const pas9=.5,CAP=L.x.length;let reste=pas9;for(let j=1;j<m;j++){const ax=qx[j-1],az=qz[j-1],l=hypot(qx[j]-ax,qz[j]-az);let u=reste;while(u<=l&&r<CAP-1){L.x[r]=ax+(qx[j]-ax)*u/l;L.z[r++]=az+(qz[j]-az)*u/l;u+=pas9}reste=u-l;s+=l}
  if(hypot(L.x[r-1]-qx[m-1],L.z[r-1]-qz[m-1])>.18&&r<CAP)r++;L.x[r-1]=qx[m-1];L.z[r-1]=qz[m-1];L.n=r;L.long=s
  X.assouplir(L,serre||26);egaliser(L,CAP);return true}
 const egaliser=(L,CAP)=>{const x=L.x,z=L.z,n=min(L.n,MAX);for(let i=0;i<n;i++){bx[i]=x[i];bz[i]=z[i]}let r=1,reste=.5,s=0;for(let i=1;i<n;i++){const dx=bx[i]-bx[i-1],dz=bz[i]-bz[i-1],l=hypot(dx,dz);let u=reste;while(u<=l&&r<CAP-1){x[r]=bx[i-1]+dx*u/l;z[r++]=bz[i-1]+dz*u/l;u+=.5}reste=u-l;s+=l}
  if(hypot(x[r-1]-bx[n-1],z[r-1]-bz[n-1])>.18&&r<CAP)r++;x[r-1]=bx[n-1];z[r-1]=bz[n-1];L.n=r;L.long=s
  L.net=r-1;for(let i=max(2,r-10);i<r;i++)if(z[i]>18&&large(x[i],z[i])<corps*.86){L.net=i-1;break}}
 X.assouplir=(L,tours,de=1,a9=L.n-1)=>{const x=L.x,z=L.z;for(let q=0;q<tours;q++)for(let i=max(1,de);i<min(a9,L.n-1);i++){
   let u=(x[i-1]+x[i+1])/2-x[i],v=(z[i-1]+z[i+1])/2-z[i],X9=x[i]+u*.72,Z9=z[i]+v*.72;const d=large(X9,Z9)
   if(d<1.2){const e=.3;let gx=large(X9+e,Z9)-large(X9-e,Z9),gz=large(X9,Z9+e)-large(X9,Z9-e);const g=hypot(gx,gz);if(g>.02){const p=(1.2-d)*.34/g;X9+=gx*p;Z9+=gz*p}}
   if(large(X9,Z9)>=min(corps,large(x[i],z[i]))){x[i]=X9;z[i]=Z9}}}
 const L9={x:new Float32Array(560),z:new Float32Array(560),n:0},carrefours=way
 X.ancien=carrefours
 way=(de,vers9)=>{
  if(roomNow||!builtTown||vers9.x<-60||!X.on)return carrefours(de,vers9)
  X.viser(vers9.x,max(17.8,vers9.z),de);if(!X.finir()||!X.suivre(de.x,de.z,L9,[vers9.x,vers9.z]))return carrefours(de,vers9)
  const P=[[de.x,de.z]];let i=0;while(i<L9.n-1){let j=i+1;while(j+1<L9.n&&j-i<40&&voit(L9.x[i],L9.z[i],L9.x[j+1],L9.z[j+1],corps*.98)&&ecart(L9,i,j+1)<.32)j++;P.push([L9.x[j],L9.z[j]]);i=j}
  return P}
 const ecart=(L,i,j)=>{const ax=L.x[i],az=L.z[i],dx=L.x[j]-ax,dz=L.z[j]-az,l=hypot(dx,dz)||1;let e=0;for(let k=i+1;k<j;k++)e=max(e,abs((L.x[k]-ax)*dz-(L.z[k]-az)*dx)/l);return e}
}
//@@ guide.js
'use strict'
const guide13={on:true,pas:-1,vu:false,pret:false,fil:null,marque:null,presence:0,nuit:0,
 dessins:'lys combat parole bourse forge brioche quintaine poisson poing don clef coupe porte patte lanterne heaume cape mortier chope plume fer laurier livre lettre pousse ancre maison parchemin epee tambour main gant plastron jambes ecu cimier arc feuille'.split(' '),
 emaux:{lys:0x23479a,combat:0x9c1f19,parole:0x23479a,bourse:0x2f6b3c,forge:0x3d3a56,brioche:0x8a4a16,quintaine:0x1f6a72,poisson:0x1f5a8a,poing:0x9c4a16,don:0x5d2f7c,clef:0x2f6b3c,coupe:0x9c1f19,porte:0x23479a,patte:0x8a4a16,lanterne:0x2a2450,heaume:0x23479a,cape:0x5d2f7c,mortier:0x2f6b3c,chope:0x8a4a16,plume:0x23479a,fer:0x8a4a16,laurier:0x9c1f19,livre:0x5d2f7c,lettre:0x1f6a72,pousse:0x2f6b3c,ancre:0x1f5a8a,maison:0x2f6b3c,parchemin:0x9c1f19,epee:0x9c1f19,tambour:0x9c4a16,main:0x1f6a72,gant:0x3d3a56,plastron:0x3d3a56,jambes:0x3d3a56,ecu:0x9c1f19,cimier:0x9c1f19,arc:0x2f6b3c,feuille:0x8a4a16}}
{
 const G=guide13,X=trace13,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const lieux13={forge:'forge',heaumier:'heaume',tailleur:'cape',menagerie:'patte',registre:'plume',boulangerie:'brioche',apothicaire:'mortier',taverne:'chope',contrats:'parchemin',logis:'clef',tournoi:'coupe',galascene:'coupe',galalice:'coupe',peche:'poisson',quintaine:'quintaine',lecon:'epee',honneur:'laurier',livre12:'livre',statue12:'laurier',boite12:'lettre',terres:'porte'}
 const dessinDe=o=>lieux13[o.id]||(/^bien-|^chez-/.test(o.id)?'maison':/^magasin-/.test(o.id)?'ancre':/^lit12/.test(o.id)?'pousse':'')
 let devine=null,devineQuoi=''
 G.devine=o=>{if(o.quoi)return o.quoi;if(o===devine)return devineQuoi;devine=o;devineQuoi='lys'
  for(const L of [shops,doors])for(const s of L)if(abs(s.x-o.x)<.3&&abs(s.z-o.z)<.3){const q=dessinDe(s);if(q)return devineQuoi=q}
  if(folk.some(n=>n.name===o.name))return devineQuoi='parole';const b=typeof biens11==='object'&&/moulin|hôtel|tour|grange|halle|pont/i.test(o.name||'')?'maison':'';return devineQuoi=b||devineQuoi}
 const CAP=560,neuf=()=>({x:new Float32Array(CAP),z:new Float32Array(CAP),n:0,long:0,net:0,i:0,s:0,s0:0,base:0,front:0,force:0,ecart:0,fin:0,vit:0})
 let vif=neuf(),vieux=neuf(),but=null,butX=0,butZ=0,tours=-1,perdu=0,arret=0,calme13=0,instant=0
 G.vif=()=>vif
 const situer=F=>{let best=1e9,s=F.s,k9=F.i;const a9=max(0,F.i-8),b9=min(F.n-2,F.i+16);for(let i=a9;i<=b9;i++){const x=F.x[i],z=F.z[i],dx=F.x[i+1]-x,dz=F.z[i+1]-z,l=dx*dx+dz*dz||1e-6,u=clamp(((here.x-x)*dx+(here.z-z)*dz)/l),d=hypot(x+dx*u-here.x,z+dz*u-here.z);if(d<best-1e-4){best=d;s=(i+u)*.5;k9=i}}F.i=k9;F.s=s;F.ecart=best}
 const bout=F=>max(.4,min((F.net??F.n-1)*.5,F.long-(goal&&goal.pres!==undefined?goal.pres:.95)))
 const chercher=(force)=>{
  const N=vieux;if(!X.suivre(here.x,here.z,N,[goal.x,goal.z]))return false
  let pareil=!force&&vif.n>2&&vif.force>.05;if(pareil){const d=round13(vif.s/.5);for(let k=4;k<26&&pareil;k+=3){const i=min(N.n-1,k),j=min(vif.n-1,d+k);if(hypot(N.x[i]-vif.x[j],N.z[i]-vif.z[j])>.9)pareil=false}}
  const M=vif;vif=N;vieux=M;Object.assign(vif,{i:0,s:0,s0:0,ecart:0,vit:M.vit});if(pareil){vif.base=M.base+M.s0;vif.front=M.front;vif.force=M.force;vieux.force=0}else{vif.base=0;vif.front=0;vif.force=0}
  if(pareil)epouser(vif,vieux);for(let q=pareil?5:18;q--;)onduler(vif,.1)
  vif.fin=bout(vif);perdu=0;return true}
 const round13=v=>floor(v+.5)
 const epouser=(N,M)=>{const d=round13(M.s/.5);for(let i=1;i<min(N.n-2,60);i++){let best=1.4,X9=0,Z9=0;for(let j=max(0,d+i-5);j<min(M.n-1,d+i+5);j++){const x=M.x[j],z=M.z[j],dx=M.x[j+1]-x,dz=M.z[j+1]-z,u=clamp(((N.x[i]-x)*dx+(N.z[i]-z)*dz)/(dx*dx+dz*dz||1e-6)),e=hypot(x+dx*u-N.x[i],z+dz*u-N.z[i]);if(e<best){best=e;X9=x+dx*u;Z9=z+dz*u}}
  if(best>=1.4)return;const w=1-ease(clamp((i-44)/14)),x=mix(N.x[i],X9,w),z=mix(N.z[i],Z9,w);if(X.large(x,z)>=X.corps*.9||z<17.6){N.x[i]=x;N.z[i]=z}}}
 const gx=new Float32Array(28),gz=new Float32Array(28),gr=new Float32Array(28);let ng=0
 const passants13=()=>{ng=0;const mettre=(x,z,r)=>{if(ng>27||abs(x-here.x)>17||abs(z-here.z)>17||hypot(x-goal.x,z-goal.z)<1.3||hypot(x-here.x,z-here.z)<.8)return;gx[ng]=x;gz[ng]=z;gr[ng++]=r}
  for(let i=0;i<folk.length;i++){const n=folk[i];if(!n.absent&&n.x>-60)mettre(n.x,n.z,(n.r||.34)+.72)}for(let i=0;i<invites.length;i++)mettre(invites[i][0],invites[i][1],invites[i][2]+.62)
  if(typeof recit==='object'){const o=recit.acteur?.();if(o)mettre(o.x,o.z,1.1)}}
 const onduler=(F,dt)=>{const k=min(1,dt*5.5),a9=F.i+3,b9=min(F.n-4,F.i+58);passants13()
  for(let i=a9;i<b9;i++){let x=F.x[i],z=F.z[i],u=((F.x[i-1]+F.x[i+1])/2-x)*.6*k,v=((F.z[i-1]+F.z[i+1])/2-z)*.6*k
   for(let q=0;q<ng;q++){const dx=x-gx[q],dz=z-gz[q],R9=gr[q];if(abs(dx)>=R9||abs(dz)>=R9)continue;const d=hypot(dx,dz);if(d>=R9)continue;if(d<.05){u+=(F.z[i+1]-F.z[i-1])*k*.4;v-=(F.x[i+1]-F.x[i-1])*k*.4}else{u+=dx/d*(R9-d)*.55*k;v+=dz/d*(R9-d)*.55*k}}
   const d=X.large(x,z);if(d<1.1&&z>17.6){const e=.3,p=X.large(x+e,z)-X.large(x-e,z),q=X.large(x,z+e)-X.large(x,z-e),g=hypot(p,q);if(g>.02){u+=p/g*(1.1-d)*.25*k;v+=q/g*(1.1-d)*.25*k}}
   const l=hypot(u,v),m=2.2*dt;if(l>m){u*=m/l;v*=m/l}x+=u;z+=v;if(X.large(x,z)>=min(X.corps*.95,d)||z<17.6){F.x[i]=x;F.z[i]=z}}}
 const NS=132,NL=5,NE=26,NV=NS*NL*2+NE*4,LARGE=[-1,-.5,0,.5,1],pasDe=k=>k*.19+.0011*k*k-1.1,OUVRE=1.0,FERME0=4.4,FERME1=12.6
 const glsl={}
 G.glsl=glsl
 glsl.filV=`attribute vec4 quoi;attribute vec2 coin;uniform vec4 uFil[2];varying vec4 vQ;varying vec2 vC;varying vec4 vF;
void main(){vQ=quoi;vC=coin;vF=quoi.w>.5&&quoi.w<1.5?uFil[1]:uFil[0];vec4 mv=modelViewMatrix*vec4(position,1.);
 if(quoi.w>1.5)mv.xy+=coin*quoi.y;
 gl_Position=vF.y<.004?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`
 glsl.filF=`precision highp float;varying vec4 vQ;varying vec2 vC;varying vec4 vF;uniform float uT,uPres,uNeige,uNuit,uDeb;
#define S(a,b,x) smoothstep(a,b,x)
const vec3 OR=vec3(1.,.76,.27),CLAIR=vec3(1.,.95,.70),AMBRE=vec3(.74,.36,.05),ENCRE=vec3(.17,.065,.012);
float net(float d){return clamp(.5-d/(fwidth(d)*1.15+1e-5),0.,1.);}
// Une paire de feuilles en pointe de flèche : L longueur, W demi-largeur, E épaisseur. Rend la distance au bord, et la place dans la feuille.
vec2 feuille(float f,float y,float L,float W,float E){float u=clamp(y/W,0.,1.),c=-L*(.72*u+.28*u*u),e=E*(1.-pow(u,1.7))*(1.-.35*exp(-u*u*39.))+.004,p=L*(.72+.56*u)/W;
 return vec2(y<W?(abs(f-c)-e)/sqrt(1.+p*p):length(vec2(y-W,f+L)),(f-c)/max(e,.001));}
void main(){
 if(vQ.w>1.5){ // un grain de poussière d'or : un éclat à quatre branches
  float r=length(vC),k=exp(-r*r*7.)*.8+exp(-abs(vC.x*vC.y)*90.)*(1.-r)*step(r,1.);k*=vQ.z;if(k<.006)discard;gl_FragColor=vec4(mix(OR,CLAIR,k)*k,k*.25);return;}
 float s=vQ.x,t=vQ.y,u=vQ.z,g=vC.x,y=abs(abs(t)-g),serre=1.-.24*S(.06,.5,g),flot=s-uT*1.15,front=vF.x,force=vF.y,fin=vF.z;
 float G=S(front,front-1.5,u)*S(uDeb,uDeb+.75,u)*(1.-S(25.,37.,u))*S(fin,fin-.7,u)*force;if(G<.004)discard;
 // Trois finesses : plus c'est loin, plus les feuilles s'allongent et s'espacent ; l'\u0153il rasant les voit toutes pareilles.
 float D=9.,nv=0.;for(int i=0;i<3;i++){float n=float(i),L=i==0?1.5:i==1?3.:6.,k=(i==0?1.-S(7.,11.,u):i==1?S(7.,11.,u)*(1.-S(17.,24.,u)):S(17.,24.,u));if(k<.02)continue;
  float f=(fract(flot/L)-.86)*L;if(f>.14*L)f-=L;vec2 q=feuille(f,y,(i==0?.66*serre:i==1?1.25:2.5)*(.55+.45*k),(i==0?.46*serre:i==1?.54:.62)*k,(i==0?.27*serre:i==1?.52:1.1)*k);if(q.x<D){D=q.x;nv=q.y;}}
 float ph=flot*4.18879,ech=1.+u*.05,am=.066*ech*(1.-S(9.,16.,u)),ep=.0165*ech,o=abs(sin(ph)*am);
 float tige=abs(y-o)-ep,d=min(D,tige),fo=D<=tige?1.:0.;
 float onde=exp(-pow((fract((s-uT*6.)/11.)-.5)*8.5,2.)),nait=exp(-pow((u-front+.8)*1.3,2.));onde=max(onde*(.35+.65*uPres),nait*1.4);
 float lisse=max(d,0.),halo=exp(-lisse*lisse/(.030*ech)),lit=(1.-S(g*.6,g+.12,abs(t)))*S(.02,.30,g),pres=uPres;
 vec3 c=mix(AMBRE,OR,S(.010,-.040,d));float haut=S(-.25,1.,nv)*fo;c=mix(c,CLAIR,clamp(haut*.80+onde*.50+(1.-fo)*.25,0.,1.));c*=1.-.34*exp(-pow((nv+.12)/.15,2.))*fo;
 // Du fond vers l'\u0153il : l'ombre qui détache la feuille du pavé, le cerne d'encre, la feuille d'or ; puis la lumière qui passe.
 float A=exp(-lisse*lisse/(.010*ech))*(.30+.16*uNeige)*G*(.55+.45*pres);vec3 q=ENCRE*.5*A;
 float e=net(d-.030*sqrt(ech))*(.72+.18*uNeige)*G*(.72+.28*pres);q=ENCRE*e+q*(1.-e);A=e+A*(1.-e);
 e=net(d)*G*(.74+.26*pres);q=c*e+q*(1.-e);A=e+A*(1.-e);
 q+=OR*(halo*(.20+.46*onde)+lit*(.045+.14*onde))*G*(.35+.65*pres)*(.62+.50*uNuit);
 gl_FragColor=vec4(q,A);}`
 glsl.marV=`attribute vec4 part;uniform float uT,uR,uH,uBan,uTour,uVoit,uGros,uPsi,uVoile;uniform vec3 uSwing;varying vec4 vP;varying vec3 vN,vO;varying float vTon;
void main(){vP=part;vec3 p=position,n=normal;float g=part.x;vTon=1.;
 if(g<.5){float c=cos(uPsi),s=sin(uPsi);p=vec3((p.x*c-p.z*s)*uGros,p.y,(p.x*s+p.z*c)*uGros);} // la rosace ne tourne pas avec l'\u0153il
 else if(g<1.5){float y0=uH-uR*(1.+3.6*uBan);p=vec3(p.x*uR*(.35+.65*uBan),mix(.05,max(.1,y0),p.y),0.);}
 else if(g<2.5){float v=-p.y,a=sin(uT*1.7-v*4.2)*.5+sin(uT*2.9-v*7.+p.x*2.)*.22;vTon=.5+.5*cos(uT*1.7-v*4.2+p.x*1.6);p=vec3((p.x+a*.10*v)*uR*(1.-.10*v),uH-uR*(.35+4.1*v*uBan),a*uR*.5*v-uR*.12);}
 else{float c=cos(uSwing.x),s=sin(uSwing.x);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);c=cos(uSwing.y);s=sin(uSwing.y);p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);p=p*uR*uSwing.z+vec3(0.,uH,0.);}
 vec4 mv=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vO=-mv.xyz;gl_Position=uVoit<.004||(g>.5&&g<2.5&&uBan<.01)||(uVoile<.99&&g<1.5)?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`
 glsl.marF=`precision highp float;varying vec4 vP;varying vec3 vN,vO;varying float vTon;uniform sampler2D uRelief;uniform vec4 uCase;uniform vec3 uEmail;uniform float uT,uVoit,uBan,uNuit,uPouls,uLong,uVoile;
#define S(a,b,x) smoothstep(a,b,x)
const vec3 OR=vec3(1.,.79,.33),CLAIR=vec3(1.,.955,.74),AMBRE=vec3(.78,.40,.07),ENCRE=vec3(.16,.06,.02);
float net(float d){return clamp(.5-d/(fwidth(d)*1.15+1e-5),0.,1.);}
// L'or voit le monde : terre brune en bas, un trait sombre à l'horizon, le ciel chaud au-dessus, et le soleil en haut à gauche.
vec3 or9(vec3 n,vec3 v,float mat){vec3 r=reflect(-v,n);float h=r.y*.5+.5;vec3 c=mix(vec3(.42,.21,.06),vec3(.74,.44,.13),S(.0,.30,h));c=mix(c,vec3(.50,.27,.07),exp(-pow((h-.36)/.06,2.))*.75);c=mix(c,vec3(1.,.76,.31),S(.38,.52,h));c=mix(c,vec3(1.,.94,.70),S(.64,.92,h));
 vec3 L=normalize(vec3(-.45,.62,.64));c*=.70+.46*max(0.,dot(n,L));c+=vec3(1.,.93,.74)*pow(max(0.,dot(r,L)),mix(60.,16.,mat))*.80;return c*(1.-.18*uNuit);}
void main(){float g=vP.x;vec3 c;float a;
 if(g<.5){ // la rosace : un anneau d'or, quatre feuilles qui montrent le centre
  vec2 p=vP.yz;float r=length(p),k=atan(p.y,p.x)+uT*.22,q=(fract(k*.63662)-.5)*1.5708,f=.98-r;vec2 z=vec2(r*cos(q),r*sin(q));float y=abs(z.y),x=1.06-z.x,W=.21,u=clamp(y/W,0.,1.),m=-.30*(.72*u+.28*u*u)+.34,e=.12*(1.-pow(u,1.7))+.004,d=y<W?(abs(x-m)-e)*.58:9.;
  float an=abs(r-.98)-.022,an2=abs(r-.90)-.009;d=min(d,min(an,an2));float l=exp(-pow((r-.94)/.22,2.));a=net(d-.020)*.60;c=ENCRE*a;float b=net(d);c=mix(AMBRE,mix(OR,CLAIR,.35+.35*sin(uT*3.)),S(.01,-.03,d))*b+c*(1.-b);a=b+a*(1.-b);c+=OR*l*(.16+.30*uPouls)*(.7+.5*uNuit);float w=uVoit*(1.-S(1.06,1.22,r));gl_FragColor=vec4(c*w,a*w);return;}
 if(g<1.5){float x=abs(vP.y),v=vP.z,k=exp(-x*x*16.)*.30+exp(-x*x*420.)*.75;k*=S(0.,.05,v)*(.55+.45*v)*(.85+.15*sin(uT*2.3-v*9.));k*=uVoit*uBan;gl_FragColor=vec4(mix(OR,CLAIR,exp(-x*x*300.))*k,k*.55);return;}
 if(g<2.5){ // l'étoffe : une soie de lumière à la couleur de l'émail, bordée d'or, la queue fendue
  float x=vP.y,v=vP.z,y=abs(x),d=-min((1.-.20*(1.-y*1.9)-v)*uLong,.5-y);a=net(d);if(a<.004)discard;float bo=net(-(d+.075)),fi=net(abs(d+.120)-.013),li=net(abs(fract(v*3.4+.5*y*1.6)-.5)*.29-.022)*S(.06,.16,v);
  vec3 em=uEmail*(1.05+.9*vTon)+vec3(.05,.04,.02);c=mix(em,OR*(.72+.46*vTon),max(max(bo,fi*.9),li*.42));c=mix(ENCRE,c,S(-.0,-.028,d));c+=OR*.10*vTon;float w=uVoit*uBan*a*uVoile;gl_FragColor=vec4(c*w*(.92+.10*uNuit),w*.94);return;}
 vec3 n=normalize(vN),v=normalize(vO);float m=vP.w;a=uVoit*uVoile;
 if(m<.5)c=or9(n,v,.2); // la jante, les perles, la bélière
 else{ // l'émail et le dessin en relief
  vec2 uv=vP.yz,k=uv*.5*.98+.5;vec2 o=uCase.xy+k*uCase.zw,e=vec2(uCase.z*.012,0.),f=vec2(0.,uCase.w*.012);float h=texture2D(uRelief,o).r,hx=texture2D(uRelief,o+e).r-texture2D(uRelief,o-e).r,hy=texture2D(uRelief,o+f).r-texture2D(uRelief,o-f).r;
  float r=length(uv),t=atan(uv.y,uv.x),ray=abs(fract(t*3.50141)*2.-1.)-.5;vec3 l=normalize(vec3(-.45,.62,.64));vec3 b=uEmail*(1.08+.55*(1.-S(.1,1.,length(uv-vec2(-.28,.34)))))*(1.+.16*ray*S(.05,.3,r));b*=.78+.34*max(0.,dot(n,l));vec3 rf=reflect(-v,n);b+=vec3(1.,.96,.88)*pow(max(0.,dot(rf,l)),26.)*.45+vec3(.75,.85,1.)*S(.55,1.,rf.y*.5+.5)*.10;b*=1.-.55*S(.86,1.,r);
  vec3 g9=or9(normalize(n+vec3(-hx,-hy,0.)*1.9),v,.55)*1.06;c=mix(b,ENCRE,S(.05,.15,h)*(1.-S(.25,.34,h))*.95);c=mix(c,g9,S(.25,.34,h));}
 c+=OR*uPouls*.22;gl_FragColor=vec4(c*a,a);}`
 const uFil=[new T.Vector4(0,0,0,0),new T.Vector4(0,0,0,0)],U=G.uniformes={uT:{value:0},uPres:{value:1},uNeige:{value:0},uNuit:{value:0},uDeb:{value:-1},uFil:{value:uFil}},UM={uT:U.uT,uNuit:U.uNuit,uR:{value:.3},uH:{value:3},uBan:{value:0},uTour:{value:0},uVoit:{value:0},uGros:{value:1},uPsi:{value:0},uSwing:{value:V(0,0,1)},uRelief:{value:null},uCase:{value:new T.Vector4(0,0,.125,.2)},uEmail:{value:new T.Color(0x23479a)},uPouls:{value:0},uLong:{value:4},uVoile:{value:1}},UV={...UM,uVoile:{value:.42}};G.marques=UM
 let P=null,Q=null,C=null
 const matiere=(v,f,u)=>new T.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:u,transparent:true,premultipliedAlpha:true,depthWrite:false,fog:false,toneMapped:false,side:T.DoubleSide})
 const tisserFil=()=>{
  P=new Float32Array(NV*3);Q=new Float32Array(NV*4);C=new Float32Array(NV*2);const I=[];for(let f=0;f<2;f++){const o=f*NS*NL;for(let k=0;k<NS;k++)for(let j=0;j<NL;j++){Q[(o+k*NL+j)*4+2]=pasDe(k);Q[(o+k*NL+j)*4+3]=f}for(let k=0;k<NS-1;k++)for(let j=0;j<NL-1;j++){const q=o+k*NL+j;I.push(q,q+1,q+NL,q+1,q+NL+1,q+NL)}}
  const o=NS*NL*2;for(let e=0;e<NE;e++){const q=o+e*4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y],i)=>{C[(q+i)*2]=x;C[(q+i)*2+1]=y;Q[(q+i)*4+3]=2});I.push(q,q+1,q+2,q,q+2,q+3)}
  const g=new T.BufferGeometry(),dyn=(A,n)=>{const b=new T.BufferAttribute(A,n);b.setUsage?.(T.DynamicDrawUsage);return b};g.setAttribute('position',dyn(P,3));g.setAttribute('quoi',dyn(Q,4));g.setAttribute('coin',dyn(C,2));g.setIndex(I)
  const m=new T.Mesh(g,matiere(glsl.filV,glsl.filF,U));m.frustumCulled=false;m.renderOrder=2;m.visible=false;m.userData.scenery=true;return m}
 const NR=11;let rosace=null
 const forgerMarque=()=>{
  const p=[],n=[],a9=[],I=[],pt=(x,y,z,nx,ny,nz,g,u,v,w)=>{p.push(x,y,z);n.push(nx,ny,nz);a9.push(g,u,v,w);return p.length/3-1}
  for(let j=0;j<NR;j++)for(let i=0;i<NR;i++){const x=(i/(NR-1)*2-1)*1.24,z=(j/(NR-1)*2-1)*1.24;pt(x,0,z,0,1,0,0,x,z,0)}for(let j=0;j<NR-1;j++)for(let i=0;i<NR-1;i++){const q=j*NR+i;I.push(q,q+NR,q+1,q+1,q+NR,q+NR+1)}rosace=p.length/3
  for(let i=0;i<9;i++)for(const x of [-1,1])pt(x*.55,i/8,0,0,0,1,1,x,i/8,0);for(let i=0;i<8;i++){const q=rosace+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}
  {const o=p.length/3,nx=7,ny=19;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i/(nx-1)-.5,v=j/(ny-1);pt(x*1.62,-v,0,0,0,1,2,x,v,0)}for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const q=o+j*nx+i;I.push(q,q+nx,q+1,q+1,q+nx,q+nx+1)}}
  const nr=44,tour=(L,m)=>{for(let k=0;k<L.length-1;k++){const [r0,z0]=L[k],[r1,z1]=L[k+1],l=hypot(r1-r0,z1-z0)||1,sr=-(z1-z0)/l,sz=(r1-r0)/l,o=p.length/3;const N9=(k0,k1)=>{const A=L[k0],B=L[k1],q=hypot(B[0]-A[0],B[1]-A[1])||1;return [-(B[1]-A[1])/q,(B[0]-A[0])/q]},doux=(i,i0)=>{if(i<1||i>L.length-2)return N9(i0,i0+1);const [a,b]=N9(i-1,i),[c,d]=N9(i,i+1);if(a*c+b*d<.55)return N9(i0,i0+1);const q=hypot(a+c,b+d);return [(a+c)/q,(b+d)/q]},A=doux(k,k),B=doux(k+1,k)
   for(let i=0;i<=nr;i++){const h=tau*i/nr,c=sin(h),s=cos(h);pt(r0*c,r0*s,z0,A[0]*c,A[0]*s,A[1],3,r0*c/.80,r0*s/.80,m);pt(r1*c,r1*s,z1,B[0]*c,B[0]*s,B[1],3,r1*c/.80,r1*s/.80,m)}
   for(let i=0;i<nr;i++){const q=o+i*2;I.push(q,q+2,q+1,q+1,q+2,q+3)}}}
  tour([[.985,-.070],[.60,-.085],[.02,-.085]],0)
  {const o=pt(0,0,.085,0,0,1,3,0,0,1);for(let i=0;i<=nr;i++){const h=tau*i/nr;pt(.80*sin(h),.80*cos(h),.085,0,0,1,3,sin(h),cos(h),1)}for(let i=0;i<nr;i++)I.push(o,o+i+2,o+i+1)}
  tour([[.795,.080],[.800,.135],[.822,.176],[.860,.200],[.900,.208],[.940,.200],[.985,.170],[1.012,.115],[1.018,.050],[1.005,-.030],[.985,-.070]],0)
  const perle=(x,y,z,r,nt=7,np=3)=>{const o=p.length/3;for(let j=0;j<=np;j++)for(let i=0;i<nt;i++){const h=tau*i/nt,f=PI/2*j/np,c=cos(f);pt(x+r*c*sin(h),y+r*c*cos(h),z+r*sin(f),c*sin(h),c*cos(h),sin(f),3,0,0,0)}for(let j=0;j<np;j++)for(let i=0;i<nt;i++){const q=o+j*nt+i,s=o+j*nt+(i+1)%nt;I.push(q,q+nt,s,s,q+nt,s+nt)}}
  for(let i=0;i<20;i++){const h=tau*(i+.5)/20;perle(.905*sin(h),.905*cos(h),.200,.050)}
  {const o=p.length/3,A=14,B=6;for(let i=0;i<A;i++)for(let j=0;j<B;j++){const h=tau*i/A,f=tau*j/B,r=.125+.040*cos(f);pt(r*sin(h),1.115+r*cos(h),.05+.040*sin(f),cos(f)*sin(h),cos(f)*cos(h),sin(f),3,0,0,0)}for(let i=0;i<A;i++)for(let j=0;j<B;j++){const q=o+i*B+j,s=o+((i+1)%A)*B+j,q2=o+i*B+(j+1)%B,s2=o+((i+1)%A)*B+(j+1)%B;I.push(q,q2,s,s,q2,s2)}}
  const g=new T.BufferGeometry(),b=new T.BufferAttribute(new Float32Array(p),3);b.setUsage?.(T.DynamicDrawUsage);g.setAttribute('position',b);g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('part',new T.Float32BufferAttribute(a9,4));g.setIndex(I)
  g.addGroup(0,I.length,1);g.addGroup(0,I.length,0);const net9=matiere(glsl.marV,glsl.marF,UM),voile9=matiere(glsl.marV,glsl.marF,UV),m=new T.Mesh(g,[net9,voile9]);net9.side=voile9.side=T.FrontSide;voile9.depthFunc=T.GreaterDepth;m.frustumCulled=false;m.renderOrder=3;m.visible=false;m.userData.scenery=true;return m}
 G.batir=()=>{if(R.software||G.fil)return;G.fil=tisserFil();G.marque=forgerMarque();G.facettes=(G.fil.geometry.index.count+G.marque.geometry.index.count)/3;town.add(G.fil,G.marque)
  if(dom&&T.TextureLoader)new T.TextureLoader().load('jalons-relief.webp?v=70',t=>{t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.flipY=true;t.needsUpdate=true;UM.uRelief.value=t;G.pret=true;R.initTexture?.(t)})}
 const lit={x:0,z:0,tx:0,tz:1}
 const lire=(F,s)=>{const v=s/.5,i=floor(v),u=v-i,n=F.n-1,a=min(n,max(0,i-1)),b=min(n,max(0,i)),c=min(n,i+1),d=min(n,i+2),u2=u*u,u3=u2*u,w0=(1-3*u+3*u2-u3)/6,w1=(4-6*u2+3*u3)/6,w2=(1+3*u+3*u2-3*u3)/6,w3=u3/6;lit.x=F.x[a]*w0+F.x[b]*w1+F.x[c]*w2+F.x[d]*w3;lit.z=F.z[a]*w0+F.z[b]*w1+F.z[c]*w2+F.z[d]*w3
  const e0=(-1+2*u-u2)/2,e1=(-4*u+3*u2)/2,e2=(1+2*u-3*u2)/2,e3=u2/2;let tx=F.x[a]*e0+F.x[b]*e1+F.x[c]*e2+F.x[d]*e3,tz=F.z[a]*e0+F.z[b]*e1+F.z[c]*e2+F.z[d]*e3;const l=hypot(tx,tz);if(l>1e-4){lit.tx=tx/l;lit.tz=tz/l}return lit}
 G.lire=lire
 const pw={x:0,z:0},sol13=(x,z)=>{pw.x=x;pw.z=z;return horsLice9(pw)?ground(x,z):level(x*gC+z*gS,-x*gS+z*gC)}
 const OU=[new Float32Array(NS),new Float32Array(NS)],place13=new Float32Array(NS*4)
 const ecrireFil=(F,f)=>{const o=f*NS*NL,G9=OU[f],reste=F.fin-F.s0;lire(F,F.s0);const ox=f?0:here.x-lit.x,oz=f?0:here.z-lit.z,L=min(F.fin+.6,F.long)
  let tx=0,tz=0,u0=0;for(let k=0;k<NS;k++){const u=pasDe(k),s=min(L,F.s0+u);lire(F,max(0,s));const w=f?0:1-ease(clamp(u/3.4)),q=k*4,x=lit.x+ox*w+lit.tx*min(0,s),z=lit.z+oz*w+lit.tz*min(0,s);place13[q]=x;place13[q+1]=z;place13[q+2]=lit.tz;place13[q+3]=-lit.tx
   let g=OUVRE*(1-ease(clamp((u-FERME0)/(FERME1-FERME0))))*ease(clamp((reste-u-.2)/1.6));if(g>.01){if(z>18)g=min(g,X.large(x,z)-.30);for(let i=0;i<ng;i++){const e=hypot(x-gx[i],z-gz[i])-gr[i]+.34;if(e<g)g=e}if(k){const tour=abs(tx*lit.tz-tz*lit.tx)/(u-u0);if(tour>.05)g=min(g,.62/tour)}g=max(0,g)}
   G9[k]=k?min(g,G9[k-1]+(u-u0)*.42):g;tx=lit.tx;tz=lit.tz;u0=u}
  for(let k=NS-2;k>=0;k--)G9[k]=min(G9[k],G9[k+1]+(pasDe(k+1)-pasDe(k))*.42)
  for(let k=0;k<NS;k++){const u=pasDe(k),q=k*4,g=G9[k];for(let j=0;j<NL;j++){const v=o+k*NL+j,l=LARGE[j]*(.72+g),X9=place13[q]+place13[q+2]*l,Z9=place13[q+1]+place13[q+3]*l;P[v*3]=X9;P[v*3+1]=sol13(X9,Z9)+.034;P[v*3+2]=Z9;Q[v*4]=F.base+F.s0+u;Q[v*4+1]=l;C[v*2]=g}}
  uFil[f].set(F.front,F.force,reste,0)}
 const eclats=(F,force)=>{const o=NS*NL*2,B9=min(15,F.fin-F.s0-.4,F.front);for(let e=0;e<NE;e++){const g=e*.61803%1,h=e*.38197%1,s=((g*15+instant*(.55+.5*h))%15)-.2,vie=sin(PI*((s+.2)/15)),y=.10+.62*h+.10*sin(instant*1.3+e*2.1);let k=s<B9?force*vie*(.35+.65*pow13(.5+.5*sin(instant*(2.1+1.7*h)+e*1.9))):0;lire(F,max(0,min(F.long,F.s0+s)));const c=(e%2?1:-1)*OU[0][min(NS-1,max(0,floor((sqrt(.0361+.0044*(s+1.1))-.19)/.0022)))]+.30*sin(e*2.4+instant*.5),x=lit.x+lit.tz*c,z=lit.z-lit.tx*c,Y=sol13(x,z)+y,T9=.045+.05*g;for(let i=0;i<4;i++){const v=o+e*4+i;P[v*3]=x;P[v*3+1]=Y;P[v*3+2]=z;Q[v*4+1]=T9;Q[v*4+2]=k}}}
 const pow13=v=>v*v*v
 const ici={x:0,z:0,y:0,haut:2.9,k:0},vue=V();let rx=1e9,rz=1e9,quoiVu=''
 const auRival=(x,z)=>{const o=typeof recit==='object'&&recit.acteur?.();return !!o&&hypot(o.x-x,o.z-z)<.8}
 const poserMarque=(x,z,haut,quoi,dt,voit)=>{
  const m=G.marque,y=sol13(x,z);if(hypot(x-rx,z-rz)>.02){rx=x;rz=z;const A=m.geometry.attributes.position,B9=A.array;for(let i=0;i<rosace;i++){const v=i*3;B9[v+1]=0}for(let i=0;i<rosace;i++){const v=i*3;B9[v+1]=sol13(x+B9[v],z+B9[v+2])-y+.036}A.needsUpdate=true}
  m.position.set(x,y,z);const CX=camera.position.x,CZ=camera.position.z,dx=CX*gC-CZ*gS-x,dz=CX*gS+CZ*gC-z,D9=hypot(dx,dz),psi=atan2(dx,dz),D=hypot(here.x-x,here.z-z),loin=ease((D-9.5)/7);ici.k=mix(ici.k,loin,min(1,dt*4));const k=ici.k
  m.rotation.y=psi;UM.uPsi.value=psi;const r=clamp(.0275*(D9+2),.24,k>.02?2.1:.60),pixel=2*D9/(camera.projectionMatrix.elements[5]*innerHeight),nomme13=quoi==='combat'||quoi==='lanterne'||auRival(x,z),pres9=nomme13?2.44+54*pixel+r:max(haut,2.42+r*1.25),h=mix(pres9+.05*sin(instant*1.9),max(pres9,2.5+.135*D),k);UM.uR.value=r*(1+.05*sin(instant*3)*(1-k));UM.uH.value=h;UM.uBan.value=ease(k);UM.uVoit.value=voit;UM.uLong.value=4.1/1.62*1.0
  UM.uSwing.value.set(.42*sin(instant*.9)*(1-k*.6),-.10+.05*sin(instant*1.3),1);UM.uPouls.value=max(0,UM.uPouls.value-dt*1.4);UM.uGros.value=1
  if(quoi!==quoiVu){quoiVu=quoi;const i=max(0,G.dessins.indexOf(quoi)),C9=8,L9=5;UM.uCase.value.set((i%C9)/C9,1-(floor(i/C9)+1)/L9,1/C9,1/L9);UM.uEmail.value.set(G.emaux[quoi]??0x23479a);const e=UM.uEmail.value;e.convertLinearToSRGB?.()}
  vue.set(x*gC+z*gS,y+h,-x*gS+z*gC)}
 const oriente={o:null,x:0,z:0,haut:2.9}
 const lieuDuBut=o=>{const n=o.qui13;if(oriente.o===o&&!n&&abs(o.x-oriente.bx)<.05&&abs(o.z-oriente.bz)<.05)return oriente
  const q=G.devine(o),corps=q==='combat'||q==='parole'||q==='lanterne';oriente.o=o;oriente.bx=o.x;oriente.bz=o.z;let x=o.x,z=o.z
  if(!corps&&!roomNow&&z>18){const e=.45;let p=X.large(x+e,z)-X.large(x-e,z),r=X.large(x,z+e)-X.large(x,z-e);const l=hypot(p,r);if(l>.12){x-=p/l*.75;z-=r/l*.75}}
  oriente.x=x;oriente.z=z;oriente.haut=o.haut??(corps?3.15:q==='poisson'||q==='quintaine'||q==='lys'?2.35:2.9);return oriente}
 let fleche=null,texte9='',cote9=0
 const batirFleche=()=>{fleche=make('div','');fleche.id='fleche13';fleche.setAttribute('aria-hidden','true');const s=make('div','tourne13');s.innerHTML='<svg viewBox="0 0 120 120"><defs><linearGradient id="laiton13" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bd"/><stop offset=".38" stop-color="#f0b440"/><stop offset=".62" stop-color="#b87414"/><stop offset="1" stop-color="#7a4408"/></linearGradient></defs><path d="M60 3C64 14 74 25 87 32C80 31 74 32 70 36C67 33 63 31.500 60 31.500C57 31.500 53 33 50 36C46 32 40 31 33 32C46 25 56 14 60 3Z" fill="url(#laiton13)" stroke="#1c0b06" stroke-width="3.200" stroke-linejoin="round"/><path d="M60 10V28" stroke="#6b3a0c" stroke-width="2" stroke-linecap="round"/><path d="M59 11C54 20 47 26 41 29" stroke="#fffbe2" stroke-width="1.700" fill="none" stroke-linecap="round"/></svg>';const i=make('i','jalon13'),b=make('b','');fleche.append(s,i,b);fleche.tourne=s;fleche.icone=i;fleche.mot=b;document.body.append(fleche)}
 G.jalon=(e,quoi)=>{const i=max(0,G.dessins.indexOf(quoi));e.style.backgroundPosition=`${(i%8)/7*100}% ${floor(i/8)/4*100}%`}
 const montrerFleche=(quoi,oui)=>{if(!dom)return;if(!oui){if(fleche&&cote9){cote9=0;fleche.className=''}return}if(!fleche)batirFleche()
  vue.project(camera);const W=innerWidth,H=innerHeight,bas=H<=520,etroit=W<H,derriere=vue.z>1;let nx=vue.x,ny=vue.y;const dedans=!derriere&&abs(nx)<(etroit?.80:.90)&&ny<.86&&ny>-.72;G.vu=dedans;if(dedans){if(cote9){cote9=0;fleche.className=''}return}
  if(derriere){nx=-nx;ny=-ny;if(abs(nx)<.35&&abs(ny)<.9)nx=nx<0?-.35:.35;ny=min(ny,-.2)}
  const x0=etroit?44:bas?64:58,x1=W-x0,y0=etroit?.26*H:bas?96:.27*H,y1=etroit?.60*H:bas?.52*H:.60*H,cx=W/2,cy=(y0+y1)/2;let dx=nx*W/2,dy=-ny*H/2;const l=hypot(dx,dy)||1;dx/=l;dy/=l;const k=min(dx?((dx>0?x1:x0)-cx)/dx:1e9,dy?((dy>0?y1:y0)-cy)/dy:1e9),x=cx+dx*k,y=cy+dy*k,a9=atan2(dx,-dy)
  if(!cote9){cote9=1;fleche.className='la';G.jalon(fleche.icone,quoi);fleche.quoi=quoi}if(fleche.quoi!==quoi){fleche.quoi=quoi;G.jalon(fleche.icone,quoi)}
  fleche.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;fleche.tourne.style.transform=`rotate(${a9.toFixed(3)}rad)`;const s=G.pas>0?G.pas+(G.pas>1?' pas':' pas'):'';if(s!==texte9){texte9=s;fleche.mot.textContent=s}}
 let montre=0,arrive9=0,guette=0,viseX=1e9,viseZ=1e9
 const occupe=()=>!!(sheet||pastime||speech||typeof passe!=='undefined'&&passe||veiled||(typeof visite==='object'&&visite.film))
 const cible={name:'',x:0,z:0,quoi:'porte',haut:2.75,pres:.5}
 G.montrer=()=>{
  const dt=clamp(t-instant,0,.1);instant=t;if(!G.on)return
  if(!G.fil)G.batir()
  let o=goal,dedans=false;if(roomNow){o=G.dansLaSalle?.()||null;dedans=true}
  if(!o){but=null;tours=-1;vif.force=max(0,vif.force-dt*3.2);vieux.force=max(0,vieux.force-dt*4);montre=max(0,montre-dt*3.5);G.pas=-1;G.vu=false;montrerFleche('',false);dessiner(dt,null,dedans);return}
  if(!dedans){
   const L=hypot(here.x-o.x,here.z-o.z),R9=o.reach||1.3,auBout=o===but&&vif.n>1&&vif.force>.5&&vif.fin-vif.s0<.4&&L<R9+1
   if(L<R9||auBout){if(!o.recit){goal=null;tone(784,1174,.2,'triangle',.06);UM.uPouls.value=1;return}if(!arrive9){arrive9=1;tone(784,1174,.2,'triangle',.05);UM.uPouls.value=1}}else if(L>R9+1.4)arrive9=0
   if(o!==but&&!(but&&o.recit&&but.recit&&hypot(o.x-butX,o.z-butZ)<.6)){tours=-1;ici.k=ease((L-9.5)/7);arrive9=L<R9?1:0;oriente.o=null}but=o;butX=o.x;butZ=o.z
   if(tours<0||instant>guette||hypot(o.x-viseX,o.z-viseZ)>.5){guette=instant+.5;viseX=o.x;viseZ=o.z;X.viser(o.x,max(17.8,o.z),here)}
   const su=X.avancer(vif.n>1&&tours>=0?1:clamp(dt*180,3,14))
   if(su){if(tours!==X.tours){const neuf9=tours<0;if(chercher(neuf9))tours=X.tours}else if(vif.n>1){situer(vif);perdu=vif.ecart>1.9?perdu+dt:0;if(perdu>.35||vif.ecart>4)chercher(false)}}else if(vif.n>1)situer(vif)
   if(vif.n>1){const v=(vif.s-vif.s0);vif.s0+=v*min(1,dt*12);vif.vit=mix(vif.vit,dt>0?v*12:0,min(1,dt*5));vif.front=min(80,vif.front+dt*(9+vif.front*.9));vif.force=clamp(vif.force+(arrive9?-dt*3:dt*4));onduler(vif,dt)
    const allant=clamp(vif.vit/2.6);arret=vif.vit<.5?arret+dt:0;const veut=vif.ecart>1.3||vif.vit<-.8||arret>.7?1:1-.58*allant;G.presence=mix(G.presence,veut,min(1,dt*(veut>G.presence?3.2:1.1)))
    const reste=max(0,vif.long-vif.s0);G.pas=max(1,round13(reste/.75))}
  }else{vif.force=max(0,vif.force-dt*4);G.pas=max(1,round13(hypot(here.x-o.x,here.z-o.z)/.75));G.presence=mix(G.presence,1,min(1,dt*3))}
  vieux.force=max(0,vieux.force-dt*3.6);montre=min(1,montre+dt*3);dessiner(dt,o,dedans)}
 const dessiner=(dt,o,dedans)=>{
  if(R.software){secours(o&&!dedans);return}if(!G.fil)return
  const cache=occupe(),F=G.fil,M=G.marque;U.uT.value=instant%4096;U.uPres.value=G.presence;U.uDeb.value=a.ride?-1.1:-1;U.uNeige.value=typeof neige12==='object'?neige12.etat.x:0;U.uNuit.value=max(lens.night||0,(lens.dusk||0)*.35)
  F.visible=!cache&&!dedans&&(vif.force>.004||vieux.force>.004)&&vif.n>1
  if(F.visible){ecrireFil(vif,0);if(vieux.force>.004&&vieux.n>1)ecrireFil(vieux,1);else uFil[1].set(0,0,0,0);eclats(vif,vif.force*(.35+.65*G.presence));F.geometry.attributes.position.needsUpdate=true;F.geometry.attributes.quoi.needsUpdate=F.geometry.attributes.coin.needsUpdate=true}
  const voit=o&&!cache;M.visible=montre>.004&&!!UM.uRelief.value&&!cache&&(!!o||montre>.01)
  if(o){const q=G.devine(o),L=lieuDuBut(o);poserMarque(L.x,L.z,L.haut,q,dt,montre);montrerFleche(q,voit&&G.pas>5&&!document.body?.classList?.contains?.('film9'))}else{UM.uVoit.value=montre;montrerFleche('',false)}}
 const secours=oui=>{if(!trail){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.27,.19,0,.13,0,0,.03,-.19,0,.13],3));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();trail=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffd36a,transparent:true,opacity:.92,side:T.DoubleSide}),26);trail.frustumCulled=false;trail.renderOrder=2;town.add(trail)}
  trail.visible=!!oui&&!occupe()&&vif.n>1;if(!trail.visible)return;let k=0;for(let u=.9+(instant*1.2%1.1);k<26&&vif.s0+u<vif.fin;u+=1.1){lire(vif,vif.s0+u);place4.position.set(lit.x,ground(lit.x,lit.z)+.07,lit.z);place4.rotation.set(0,atan2(-lit.tx,-lit.tz),0);place4.scale.setScalar(1.25*(1-k/34));place4.updateMatrix();trail.setMatrixAt(k++,place4.matrix)}trail.count=k;trail.instanceMatrix.needsUpdate=true}
 drawTrail=()=>G.montrer()
 G.dansLaSalle=()=>{const r=roomNow;if(!r||!r.porte&&!r.issues)return null;const v=G.suite?.();if(!v)return null;if(inside(r,v.x,v.z,.6))return v;const d=sortie13(r);cible.x=d?d.x:r.x;cible.z=(d?d.z:r.z0+.5)-.35;cible.quoi='porte';cible.name='Sortir';return cible}
 let sortieDe=null,sortieLa=null;const sortie13=r=>{if(sortieDe!==r){sortieDe=r;sortieLa=doors.find(d=>d.id==='sortir'&&inside(r,d.x,d.z,.6))||null}return sortieLa}
 let allant13=0,mene=0;const chef={x:0,z:0,h:0,floor:0,look:null,ride:null,k:null}
 const veutMener=(q,d)=>{const F=vif,reste=F.fin-F.s0;allant13=F.vit>1.4&&F.ecart<1.2?min(2,allant13+d):F.vit<-.7||F.ecart>2.2?0:max(mene?.3:0,allant13-d*.5)
  return mene=!!(G.on&&goal&&!roomNow&&F.n>1&&F.force>.5&&!a.ride&&!a.k&&!occupe()&&(allant13>.45||mene&&allant13>.05)&&(reste>5||mene&&reste>.6))}
 {const m0=menerIci;menerIci=(q,d)=>{if(m0(q,d)){q.mene13=0;return true}if(!veutMener(q,d)){if(q.mene13){q.mene13=0;q.still=0}return false}
  const F=vif,B=q.bete,s=min(F.fin-.35,F.s0+2.5+.32*max(0,F.vit));if(!q.mene13){lire(F,F.s0);const u=q.x*gC-q.z*gS,w=q.x*gS+q.z*gC;q.cote13=(u-lit.x)*lit.tz-(w-lit.z)*lit.tx<0?-1:1}lire(F,s);const c=q.cote13*min(1.15,max(.3,X.large(lit.x,lit.z)-.35)),x=lit.x+lit.tz*c,z=lit.z-lit.tx*c,X9=x*gC+z*gS,Z9=-x*gS+z*gC,cap=gateAngle+atan2(-lit.tx,-lit.tz)
  if(B instanceof Dragon){chef.x=X9-sin(cap)*.9;chef.z=Z9-cos(cap)*.9;chef.h=cap;chef.floor=a.floor;chef.look=a.look;q.mene13=1;suivre10(q,chef,d);B.vise=oeillade9(B,a.x,a.floor+1.5,a.z);return true}
  if(!q.mene13){q.mene13=1;q.joy=max(q.joy,.5)}
  const vole=flyers.includes(q.kind),dx=X9-q.x,dz=Z9-q.z,L=hypot(dx,dz);if(L>12)return false
  const go=L>(q.still>.6?.9:.22),v=go?min(max(7.4,F.vit+5.4),L*2.6+max(0,F.vit)*.55):0;q.pace=mix(q.pace||0,v,min(1,d*7));q.joy=max(0,q.joy-d)
  if(go){const m=min(L,q.pace*d);q.x+=dx/L*m;q.z+=dz/L*m;q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9);q.still=0}else{q.still+=d;q.h+=angleDiff(q.still>.35?angle(q,a):q.h,q.h)*min(1,d*4)}
  ecarter(q,a,.66);{const u=q.x*gC-q.z*gS,w=q.x*gS+q.z*gC;if(w>19.4){pw.x=u;pw.z=w;const o=settle(pw,.2);q.x=o.x*gC+o.z*gS;q.z=-o.x*gS+o.z*gC}}
  const base=level(q.x,q.z);q.y=mix(q.y,base+(vole?1.28+.09*sin(t*2.3):0),min(1,d*(vole?2.4:14)));q.step+=q.pace*d*5.2;q.next-=d;if(q.next<-.12)q.next=1.8+((q.step*7+t*9)%30)/10
  q.look=mix(q.look,0,min(1,d*4));q.gait.uGait.value.set(q.step,min(.75,q.pace*.2),vole?1:q.joy>0?1:clamp(q.pace*.2,.12,.6),q.next<0?1:0);q.gait.uLook.value.set(0,q.still>.6?-.16:0,0,0)
  let saut=0;if(B){const w=B.veut;w.vol=vole?1:0;w.assis=!vole&&q.still>1.1?1:0;w.couche=w.dodo=0;w.joie=q.joy>.2?1:0;B.vise=q.still>.3?oeillade9(B,a.x,a.floor+1.5,a.z):null;saut=feter(q,d,base)}
  q.g.position.set(q.x,q.y+saut,q.z);q.g.rotation.set(0,q.h+(q.tour9||0),0);return true}}
 G.mene=()=>mene
 finitions.push(()=>{G.batir();if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(function*(){for(let i=0;i<400&&!X.pret;i++){X.avancer(1.5);yield}}(),'carte des passages')})
 listeners.push((name,e)=>{if(name==='town'){vif.force=vieux.force=0;vif.n=0;tours=-1;but=null;montre=0;if(!e.open)montrerFleche('',false)}else if(name==='room'){vif.force=vieux.force=0;montre=0;tours=-1}})
}
//@@ quete-textes.js
'use strict'
const quete13t={
 petits:['miroir','arrivee','garde','ouverte'],
 butins:{arme:'Ta première arme',bourse:'Tes premières pièces',gants:'Les gants ferrés',plastron:'Le plastron',jambes:'Les jambières',cape:'La cape des élèves',casque:'Le casque',ecu:'L\u2019écu',chien:'Biscuit',clef:'La clef',cimier:'Le cimier',entree:'Les tambours',neuve:'Ton arme, neuve',coupe:'La coupe',ecole:'L\u2019école d\u2019armes'},
 noms:{grippesou:'Grippe-Sou',riffaud:'les jumeaux',saisie:'les huissiers'},
 butin:[[['arme','arme'],['brioche','bourse'],['gants','gants']],[['adhemar','plastron'],['jambes','jambes'],['cape','cape']],[['murene','casque'],['ecu','ecu'],['chien','chien']],[['grippesou','clef'],['cimier','cimier'],['entree','entree']],[['neuve','neuve'],['galeran','coupe'],['veilleur','ecole']]],
 pas:{
  miroir:['Choisis ton visage','C\u2019est bien toi. On te reconnaîtra.'],
  arrivee:['Arrive à Heaumebourg','Heaumebourg. Les pieds mouillés, mais tu y es.'],
  porte:['Va jusqu\u2019à la porte','La porte de la ville. Enfin, une barrière.'],
  garde:['Parle à Eudes','Un combat gagné, et la ville s\u2019ouvrira.'],
  colin:['Colin, devant l\u2019arène','Ton premier combat, et ta première victoire.'],
  arme:['Ta première arme','Elle est rouillée, et elle est à toi.'],
  ouverte:['Retourne à la porte','Ton nom est au registre. La rue est ouverte.'],
  rencontre:['Entre dans la ville','Elle s\u2019appelle Ronce. Vous allez vous revoir.'],
  brioche:['Un coup de main à Perrine','Livrée tiède. Tes premières pièces tintent.'],
  gants:['Des gants, chez Garin','Tes mains disent merci.'],
  perrette:['Perrette et son balai','Perrette range sa lance et reprend son balai.'],
  ronce1:['Ronce, à la fontaine','Ronce avait la lumière dans les yeux. Bien sûr.'],
  brune:['Dame Brune, aux Lices','Dame Brune te prend dans son école.'],
  quintaine:['Trois points à la quintaine','Trois points, et toujours en selle.'],
  josse:['Josse, le plus ancien','Josse a perdu. Il l\u2019a dit trois fois.'],
  adhemar:['Sire Adhémar, aux Lices','Un plastron de plus, un noble plus léger.'],
  affute:['Dérouille ton arme','Ton arme coupe autre chose que l\u2019air.'],
  taloche:['Mère Taloche, à la taverne','Mère Taloche te garde une soupe. C\u2019est une médaille.'],
  jambes:['Des jambières, chez Garin','Tes genoux sont à l\u2019abri.'],
  ronce2:['Ronce veut sa revanche','Deux à zéro. Ronce compte très mal.'],
  cape:['Retrouve Dame Brune','La cape des élèves flotte dans ton dos.'],
  bras:['Gros-Louis, à la taverne','Gros-Louis a plié. La table aussi.'],
  maelle:['Maëlle, la capitaine','Trois caisses envolées. Te voilà sur l\u2019affaire.'],
  peche:['Pêche avec Goulven','Une prise ! Sur le quai, on commence à te parler.'],
  loic:['Loïc, sur le quai','Loïc a posé ses caisses, et lâché deux noms.'],
  riffaud:['Riffaud et Raffut','Ils étaient deux. Ils recomptent.'],
  murene:['La Murène, sur le ponton','Les caisses sont là. La troisième sent le hareng.'],
  ronce3:['Ronce boude, sur le quai','Trois à zéro. Ce n\u2019était pas la lumière.'],
  ecu:['Maëlle a un cadeau','Un couvercle de baril, et un vrai écu.'],
  chien:['Quelqu\u2019un te suit','Biscuit te suit partout, maintenant.'],
  eudes4:['Eudes, à l\u2019hôtel de ville','Une maison vide, sur la place. Tiens, tiens.'],
  cornebique:['La maison à louer','Cornebique recule. Ses chèvres applaudissent.'],
  ysengrine:['Quelqu\u2019un dans ton dos','Même pas peur.'],
  huissiers:['Les deux huissiers','Deux contre deux, avec Ronce. Ça change tout.'],
  grippesou:['Grippe-Sou, à la maison','La clef est à toi. Elle grince.'],
  maison:['Ouvre ta porte','Chez toi. Et chez l\u2019araignée.'],
  cimier:['S\u0153ur Isaure t\u2019attend','Ton casque a fière allure.'],
  entree:['Aubin a une idée','Quand tu entreras, les tambours joueront.'],
  clarisse:['Clarisse, près de l\u2019estrade','Ton nom est au tableau. Quinze autres aussi.'],
  neuve:['Ton arme, chez Garin','La même arme, comme neuve. Garin s\u2019est assis.'],
  blanchefleur:['Premier tour du tournoi','Blanchefleur s\u2019excuse encore. Au suivant !'],
  boniface:['Quart de finale','Amen. Et la sandale est retrouvée.'],
  ronce4:['Demi-finale : Ronce','Ronce n\u2019a perdu que contre toi.'],
  galeran:['La finale !','La coupe est à toi. Toute la ville l\u2019a crié.'],
  veilleur:['Une lanterne, à l\u2019arène','Le Veilleur a posé un genou à terre.'],
  fin:['À toi d\u2019ouvrir l\u2019école','Ton histoire est écrite. La ville est à toi.']},
 usage:{
  arme:'Elle va dans ton dos en ville, et dans ta main sur le sable. Garin saura la réparer.',
  bourse:'De quoi payer Garin. Les services en ville en rapportent d\u2019autres.',
  neuve:'Garin a enlevé tout ce qui n\u2019était pas elle.',
  gants:'Ils se portent tout seuls, en ville comme au combat.',
  plastron:'Il te manque des jambières. Avec les deux, Isaure t\u2019ouvrira ses armures.',
  jambes:'S\u0153ur Isaure te montre maintenant ses armures, au Heaume d\u2019Argent.',
  cape:'Dame Odile t\u2019ouvre sa boutique : des capes de toutes les couleurs.',
  casque:'S\u0153ur Isaure a d\u2019autres heaumes, si la bosse te lasse.',
  ecu:'Touche Bloquer, et tu te caches derrière.',
  cimier:'S\u0153ur Isaure en a des plumes, des cornes et des ailes.',
  chien:'Il court devant quand tu suis le fil d\u2019or. Basile a de quoi l\u2019habiller.',
  clef:'Ta maison est sur la place. Basile peut maintenant te trouver une monture.',
  entree:'Elle se joue chaque fois que tu entres dans l\u2019arène.',
  coupe:'Une couronne t\u2019attend dans ta garde-robe, à la maison.',
  ecole:'Le heaume du Veilleur est dans ta garde-robe. La ville n\u2019a plus de porte fermée.'}}
//@@ quete.js
'use strict'
const quete13={ouvert:false}
{
 const Q=quete13,J=recit,G=guide13,W=quete13t,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const pasDe=id=>PAS.find(p=>p.id===id),rang=id=>PAS.findIndex(p=>p.id===id),plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):f()
 const services={brioche:'brioche',moustique:'patte',pages:'parchemin',sardines:'poisson',lance:'quintaine',refrain:'main',recit:'combat'},propres={arrivee:'porte',miroir:'heaume',arme:'epee',clarisse:'coupe',veilleur:'lanterne',fin:'laurier',entree:'tambour',chien:'patte',casque:'heaume',ecole:'laurier',gants:'gant'}
 const signeService=k=>{const s=duty.open[k]&&stepOf(k);return s?.talk&&['lance','refrain','recit'].includes(k)?'parole':services[k]||'parole'}
 const parType={film:()=>'parole',va:()=>'porte',parle:()=>'parole',combat:()=>'combat',achat:p=>propres[p.quoi]||p.quoi,forge:()=>'forge',service:p=>signeService(p.quoi),jeu:p=>({quintaine:'quintaine',peche:'poisson',bras:'poing'})[p.quoi]||'lys',don:p=>propres[p.quoi]||p.quoi,maison:()=>'clef'}
 J.signe=p=>!p?'lys':propres[p.id]||parType[p.t]?.(p)||'lys'
 {const w0=whereIs;whereIs=k=>{const o=w0(k);if(o&&!o.quoi)o.quoi=signeService(k);return o}}
 const suite13={name:'',x:0,z:0,quoi:'lys',haut:2.6};let demande13=-9,rendu=null
 G.suite=()=>{if(t-demande13<.3&&t>=demande13)return rendu;demande13=t;rendu=null;const p=J.on&&!J.etat.fini&&!J.film()?J.pas():null;if(!p||p.t==='miroir'||p.t==='arme')return null
  const d=p.t==='jeu'&&roomNow&&doors.find(d=>d.id===p.quoi&&d.inside&&inside(roomNow,d.x,d.z,.6)),c=d?null:J.cible();if(!d&&!c)return null;suite13.name=J.but();suite13.x=d?d.x:c[0];suite13.z=d?d.z:c[1];suite13.quoi=J.signe(p);return rendu=suite13}
 const nomDe=k=>{const n=typeof personne==='function'&&personne(k);return n?n.name.replace(/^(Dame|S\u0153ur|Maître|Capitaine) /,m=>m):''}
 Q.etapes=p=>{const E=J.etat,o=(dit,fait)=>({dit,fait:!!fait});if(!p)return []
  if(p.t==='combat'){const r=L9.rivaux[p.rival],n='Trouver '+(W.noms[p.rival]||r.nom.replace(/^(Dame|Père|Mère|Sire|Frère|Messire|Le|La) (\S+).*$/,'$1 $2').replace(/^(?!Dame|Père|Mère|Sire|Frère|Messire|Le |La )(\S+).*$/,'$1').replace(/^L([ea]) /,'l$1 '));return [o(n,E.dits[p.id]||J.duel?.p===p),o('Gagner le combat',E.gagnes[p.id])]}
  if(p.t==='achat'||p.t==='forge')return [o(p.prix+' pièces',purse.coins>=p.prix),o('Voir Garin')]
  if(p.t==='service'){const e=errands[p.quoi],d=duty.open[p.quoi],n=d?d.s:-1;return [o('Voir '+nomDe(p.a),d),...e.steps.map((s,i)=>o(s.hint.split(',')[0],n>i))]}
  if(p.t==='jeu')return p.quoi==='bras'?[o('Entrer à la taverne',roomNow?.k==='taverne'),o('Le battre au bras de fer',strength>=1)]:p.quoi==='quintaine'?[o('Se mettre en selle',pastime?.kind==='quintaine'),o('Trois points')]:[o('Aller au bout du ponton',pastime?.kind==='peche'),o('Une prise')]
  return []}
 let E9=null,vuS='',vuP=-1,vuQ=''
 J.peindre=(e,s)=>{
  if(!E9){const i=make('i','jalon13'),t9=make('b',''),r=make('span','suite13'),d=make('u','');e.replaceChildren(i,make('span','corps13'),d);e.children[1].append(t9,r);E9={e,i,t9,r,d}}vuS=s;vuQ='';refaire()}
 J.toucher=()=>{if(J.on&&!J.film()&&!J.duel)Q.ouvrir()}
 const refaire=()=>{if(!E9||!vuS)return;const p=J.on&&!J.etat.fini?J.pas():null,D=J.duel,enVille=roam.active&&!D,S=enVille&&p&&vuS===J.but()?Q.etapes(p):[],titre=S.length||enVille&&p&&vuS===J.but()?W.pas[p.id]?.[0]||vuS:vuS,q=D?'combat':J.signe(p),cle=titre+'|'+q+'|'+S.map(o=>o.dit+(o.fait?1:0)).join()
  if(cle!==vuQ){vuQ=cle;G.jalon(E9.i,q);E9.t9.textContent=titre;const n=S.findIndex(o=>!o.fait);E9.r.replaceChildren(...S.map((o,i)=>make('em',o.fait?'fait13':i===n?'ici13':'',o.dit)));E9.r.hidden=!S.length;E9.e.setAttribute('aria-label',titre+(n>=0?', '+S[n].dit:''))}
  const v=enVille&&!roomNow&&G.pas>2&&goal?.recit?G.pas:0;if(v!==vuP){vuP=v;E9.d.textContent=v?v+' pas':'';E9.d.hidden=!v}}
 let chauffe13=false;const tiedes13=[],chauffer=()=>{if(chauffe13||!J.on||!roam.active||typeof Image!=='function')return;chauffe13=true;const n=J.etat.fini?5:PAS[max(0,rang(J.etat.pas))].ch,L=['fond',n,n+'e','visages','butin','images'];for(let k=1;k<6;k++)if(k!==n)L.push(k,k+'e')
  const suite=()=>{const q=L.shift();if(q===undefined)return;const i=new Image();i.onload=i.onerror=()=>setTimeout(suite,180);i.fetchPriority='low';i.src=`route-${q}.webp?v=70`;tiedes13.push(i)};setTimeout(suite,6000)}
 let battre13=0;listeners.push(name=>{if(name!=='draw'||!E9||t-battre13<.25&&t>=battre13)return;battre13=t;chauffer();refaire()})
 const muets=new Set(['miroir','arrivee','garde','ouverte','arme','fin']);let file13=[],bande=null,libre=0
 const frapper=()=>{tone(120,58,.16,'sine',.18);foley(420,110,.12,.20);foley(1800,500,.05,.07)}
 Q.sceller=id=>{const p=pasDe(id);if(!p||!W.pas[id])return false;if(!dom)return true
  if(!bande){bande=make('div','');bande.id='sceau13';bande.setAttribute('role','status');bande.append(make('span',''),make('i','cire13'));document.body.append(bande)}
  bande.firstChild.textContent=W.pas[id][1];poserCire(bande.lastChild,J.signe(p));bande.classList.remove('la');void bande.offsetWidth;bande.classList.add('la');foley(2600,900,.18,.06);tone(523,784,.14,'triangle',.05);plusTard(()=>{frapper();plusTard(()=>tone(784,1174,.26,'triangle',.05),90)},520);plusTard(()=>bande.classList.remove('la'),3300);return true}
 const poserCire=(e,quoi)=>{const i=max(0,G.dessins.indexOf(quoi));e.style.backgroundPosition=`${(i%8)/7*100}% ${floor(i/8)/4*100}%`}
 const occupe=()=>!!(J.film()||pastime||speech||sheet||veiled||Q.ouvert||paused||!roam.active||dom&&document.body.classList.contains('carte9'))
 listeners.push((name,e)=>{if(name==='recit'&&e.fini&&!muets.has(e.fini))file13.push({id:e.fini,t})
  else if(name==='draw'&&file13.length){if(occupe()){libre=t;return}if(t<libre)libre=t;if(t-libre<.35)return;const o=file13.pop();file13.length=0;if(t-o.t<40&&t>=o.t)Q.sceller(o.id)}})
 J.cadres={d_arme:[3.05,1.25,.96,.46],d_gants:[3.0,1.16,.93,.50],d_plastron:[2.7,1.16,.92,.42],d_jambes:[2.55,.72,.50,.48],d_casque:[2.35,1.62,1.42,.42],d_ecu:[2.7,1.16,.86,-.46],d_cape:[3.3,1.5,.92,PI-.52],d_cimier:[2.55,1.86,1.72,.62],d_chien:[3.0,1.0,.52,.40],d_clef:[2.3,1.22,1.05,.46],d_coupe:[3.0,1.35,1.30,.40],d_entree:[3.6,1.3,.92,.32],d_ecole:[2.5,1.66,1.46,.42]}
 const gestes={gants:(A,B)=>{const u=.5+.5*sin(t*2.6);A.lerp(V(-.20,.30+.05*u,-.60),.94);B.lerp(V(.20,.34-.05*u,-.58),.94)},clef:(A,B)=>{B.lerp(V(.16,.50+.02*sin(t*2),-.56),.95);A.lerp(V(-.30,.02,-.30),.6)},coupe:(A,B)=>{const u=ease(clamp((t-montre0)/.9));B.lerp(V(.135,.02+.20*u,-.60),.95);A.lerp(V(-.135,.02+.20*u,-.60),.95)}}
 let montre0=0,tenu=null,gloire=null,gloire0=0
 let or13=null;const OR13=['varying vec3 vN,vO,vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vO=cameraPosition-w.xyz;vK=color;gl_Position=projectionMatrix*viewMatrix*w;}',
  'precision highp float;varying vec3 vN,vO,vK;void main(){vec3 n=normalize(vN),o=normalize(vO),r=reflect(-o,n);float h=r.y;vec3 e=mix(vec3(.44,.27,.11),vec3(.90,.68,.36),smoothstep(-1.,-.05,h));e=mix(e,vec3(.30,.15,.05),exp(-pow((h+.03)/.10,2.))*.7);e=mix(e,mix(vec3(1.18,1.02,.74),vec3(.92,.96,1.05),smoothstep(.1,1.,h)),smoothstep(.02,.24,h));float s=pow(max(dot(r,normalize(vec3(-.5,.72,-.48))),0.),48.)+pow(max(dot(r,normalize(vec3(.62,.50,.60))),0.),30.)*.45,f=pow(1.-max(dot(n,o),0.),3.);gl_FragColor=vec4(pow(vK,vec3(.4545))*e*1.12+vec3(1.,.95,.78)*(s*.95+f*.16),1.);}']
 const galbe=(P,n=5)=>{const o=[],k9=P[0].length;for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)],u=j/n,q=[];for(let k=0;k<k9;k++)q.push(.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3));o.push(q)}o.push(P[P.length-1]);return o}
 const forger=q=>{const g=group(world),M=new Mason();if(q==='clef')M.at(0,0,0,0,()=>{const an=[];for(let i=0;i<=28;i++)an.push([.062*sin(i*tau/28),.20+.062*cos(i*tau/28),0]);M.strand(an,()=>.013,0xd9a441,0,10);for(const s of [-1,0,1])M.ball(.080*sin(s*1.9),.20+.080*cos(s*1.9),0,.018,.018,.016,0xffdc77,0,12);M.cyl(0,.03,0,.013,.013,.24,0xd9a441,0,14);M.lathe(0,.110,0,galbe([[.013,0],[.022,.006],[.027,.018],[.022,.030],[.013,.036]],4),0xffdc77,0,18);M.lathe(0,.085,0,galbe([[.013,0],[.019,.006],[.019,.012],[.013,.018]],3),0xffdc77,0,18);M.box(.036,-.070,0,.060,.017,.017,0xd9a441,0);M.box(.030,-.036,0,.048,.017,.017,0xd9a441,0);M.box(.060,-.056,0,.014,.044,.017,0xd9a441,0);M.ball(0,-.092,0,.016,.014,.016,0xffdc77,0,10)})
  else{M.lathe(0,-.16,0,galbe([[.105,0],[.111,.012],[.092,.026],[.046,.044],[.022,.078],[.021,.096],[.032,.112],[.021,.128],[.026,.156],[.066,.186],[.106,.226],[.124,.276],[.130,.334],[.139,.344],[.138,.354],[.126,.352],[.118,.290],[.092,.236],[0,.222]],3),0xf5ab39,0,32);for(const s of [-1,1])M.strand(galbe([[s*.124,.156,0],[s*.178,.164,0],[s*.212,.126,0],[s*.190,.074,0],[s*.146,.050,0],[s*.098,.048,0]],4),()=>.011,0xf0b445,0,9);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(sin(h)*.128,.138,cos(h)*.128,.012,.012,.009,i%2?0xb52a2a:0x23479a,0,9)}}
  M.build(g);or13??=new T.ShaderMaterial({vertexColors:true,fog:false,toneMapped:false,vertexShader:OR13[0],fragmentShader:OR13[1]});g.traverse(m=>{m.castShadow=false;if(m.isMesh)m.material=or13});return g}
 const batirGloire=()=>{const m=new T.Mesh(new T.PlaneGeometry(5.2,5.2),new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,premultipliedAlpha:true,side:T.DoubleSide,uniforms:{uT:{value:0},uK:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 v;uniform float uT,uK;void main(){float r=length(v),a=atan(v.y,v.x),k=smoothstep(.10,.75,.5+.5*sin(a*14.+uT*.5))*.55+smoothstep(.3,.9,.5+.5*sin(a*9.-uT*.33))*.45;k*=smoothstep(1.,.18,r)*smoothstep(.04,.26,r);float h=exp(-r*r*7.)*.55;vec3 c=mix(vec3(1.,.70,.22),vec3(1.,.95,.72),h);float e=(k*.50+h)*uK;gl_FragColor=vec4(c*e,e*.35);}'}));m.frustumCulled=false;m.renderOrder=1;m.visible=false;world.add(m);return m}
 const degainer=oui=>{const k=J.etat.arme;if(!k)return;a.armed=oui;equip(a,oui?k:'sword');a.armed=oui;a.calm=oui?0:1}
 J.montrer=(q,n,s)=>{
  const cam='d_'+q;montre0=t;const u=q==='arme'?'':W.usage[q];if(tenu){tenu.removeFromParent();tenu=null}if((q==='clef'||q==='coupe')&&!R.software)tenu=forger(q)
  if(gestes[q])a.pose=gestes[q];if(!gloire&&!R.software)gloire=batirGloire();Q.montre=q
  return [['',s,{cam:J.cadres[cam]?cam:'toi',geste:q==='gants'||q==='clef'||q==='coupe'?'':'joie',qui:n}],...(u?[['',u,{cam:J.cadres[cam]?cam:'toi',qui:'À quoi ça sert ?'}]]:[])]}
 J.remis=(q,apres)=>{const [un,...suite]=J.montrer(q,'',''),[d,...reste]=apres;return [[d[0],d[1],{...d[2],cam:un[2].cam,geste:un[2].geste}],...suite,...reste]}
 Q.cacher=()=>{if(!Q.montre)return;if(Q.montre==='arme')degainer(false);Q.montre='';if(a.pose&&Object.values(gestes).includes(a.pose))a.pose=null;if(tenu){tenu.removeFromParent();tenu.traverse(m=>m.geometry?.dispose());tenu=null}}
 const main13=V(),la13=(i,v)=>{const q=a.mains27?.[i]?.voulu27;return q?a.body.localToWorld(v.copy(q)):a.hands[i].hand.getWorldPosition(v)}
 Q.placer=()=>{if(!tenu)return null;a.root.updateMatrixWorld(true);la13(1,main13);tenu.position.copy(main13);tenu.position.y+=Q.montre==='coupe'?.12:.205;tenu.rotation.set(0,a.h+(Q.montre==='clef'?.46+sin(t*1.4)*.38:0),Q.montre==='clef'?PI+.12:0);tenu.scale.setScalar(Q.montre==='coupe'?.86:1.12)
  if(Q.montre==='coupe'){la13(0,main13);tenu.position.x=(tenu.position.x+main13.x)/2;tenu.position.z=(tenu.position.z+main13.z)/2}tenu.updateMatrixWorld(true);return tenu}
 listeners.push(name=>{if(name!=='draw')return;if(Q.montre&&!J.film())Q.cacher();if(Q.montre==='arme'&&!a.armed)degainer(true)
  Q.placer()
  if(gloire){const k=gloire.material.uniforms,d=clamp(t-gloire0,0,.1);gloire0=t;k.uK.value=clamp(k.uK.value+(Q.montre?d*1.5:-d*3));k.uT.value=t%900;gloire.visible=k.uK.value>.01;if(gloire.visible){const dx=a.x-camera.position.x,dz=a.z-camera.position.z,L=hypot(dx,dz)||1;gloire.position.set(a.x+dx/L*.85,a.floor+1.02,a.z+dz/L*.85);gloire.quaternion.copy(camera.quaternion)}}})
 const LARGE=1500,HAUT=560,PLACES={8:[[452,423],[591,287],[747,208],[895,333],[1050,409],[1191,276],[1341,217],[1452,375]],9:[[452,423],[574,305],[701,196],[841,284],[962,403],[1104,361],[1223,239],[1357,235],[1452,375]]},BUTIN=[[712,398],[1008,216],[1292,398]],BUTINS5=[BUTIN[0],BUTIN[1],[1326,388]]
 const visages=['colin','perrette','ronce1','josse','taloche','adhemar','loic','riffaud','raffut','murene','cornebique','ysengrine','saisie','reprise','grippesou','blanchefleur','boniface','ronce4','galeran','veilleur'],choses=['sword','axe','spear','hammer','bourse','gants','plastron','jambes','cape','casque','ecu','chien','clef','cimier','entree','coupe','ecole','neuve']
 Q.bornes=[1,2,3,4,5].map(ch=>PAS.filter(p=>p.ch===ch&&!W.petits.includes(p.id)))
 const visageDe13=p=>visages.indexOf(p.rival)>=0?p.rival:/^ronce/.test(p.rival)?'ronce1':p.rival,etatDe=p=>{const E=J.etat;if(E.fini)return 'fait';const i=rang(p.id),n=rang(E.pas);return i<n?'fait':i===n?'ici':'loin'}
 let D=null,R9=null,choisi=null,avant=null,u13=1
 const carreau=(e,i,c,l)=>{e.style.backgroundPosition=`${(i%c)/(c-1)*100}% ${floor(i/c)/(l-1)*100}%`;return e}
 const dessinPas=p=>p.t==='combat'?carreau(make('i','visage13'),max(0,visages.indexOf(visageDe13(p))),5,4):(e=>{G.jalon(e,J.signe(p));return e})(make('i','jalon13'))
 const choix=(e,titre,dit,quoi,p)=>{if(choisi)choisi.classList.remove('choisi13');choisi=e;e?.classList.add('choisi13');const L=D.legende;L.image.replaceChildren(quoi);L.titre.textContent=titre;L.mot.textContent=dit;const ici=p&&etatDe(p)==='ici';L.aller.hidden=!ici;L.cire.hidden=!(p&&etatDe(p)==='fait');if(!L.cire.hidden)poserCire(L.cire,J.signe(p))}
 const batir=()=>{D=make('div','');D.id='route13';D.setAttribute('role','dialog');D.setAttribute('aria-label','Le carnet de ton histoire');const tete=make('div','tete13'),h=make('h2',''),c=make('small',''),x=make('button','','');x.type='button';x.className='ferme13';x.setAttribute('aria-label','Fermer');x.onclick=()=>Q.fermer();tete.append(h,c,x)
  R9=make('div','rouleau13');const peau=make('div','peau13');R9.append(peau);const pied=make('footer','legende13'),im=make('span','image13'),bloc=make('span','mots13'),ti=make('strong',''),mo=make('p',''),ci=make('i','cire13'),al=make('button','gold','M\u2019y conduire');al.type='button';al.onclick=()=>{Q.fermer();if(roam.active)J.guider(true)};bloc.append(ti,mo);pied.append(im,bloc,ci,al);D.append(tete,R9,pied);D.peau=peau;D.titre=h;D.compte=c;D.legende={image:im,titre:ti,mot:mo,cire:ci,aller:al};document.body.append(D);if(typeof glisse==='object')glisse.zones+=',.rouleau13';R9.addEventListener('wheel',e=>{if(abs(e.deltaY)>abs(e.deltaX))R9.scrollLeft+=e.deltaY},{passive:true})}
 const dresser=()=>{const E=J.etat,n=E.fini?PAS.length:rang(E.pas),nom=knightName(purse.name);const de=/^[aeiouyéèêàâîôûh]/i.test(nom);D.titre.textContent='La route '+(de?'':'de ');D.titre.append(make('span','nom13',(de?'d\u2019':'')+nom));
  D.compte.textContent=E.fini?'Ton histoire est écrite':'Chapitre '+PAS[n].ch+' · '+L9.chapitres[PAS[n].ch-1].nom
  D.peau.replaceChildren(...Q.bornes.map((B,k)=>{const ch=k+1,P9=PLACES[B.length],q=make('section','bande13');q.style.setProperty('--ch',k);q.dataset.ch=ch
   const j=B.findIndex(p=>etatDe(p)!=='fait'),X=j<0?LARGE+60:j===0?(ch===1||etatDe(B[0])==='ici'?P9[0][0]:-60):(P9[j-1][0]+P9[j][0])/2+(etatDe(B[j])==='ici'?(P9[j][0]-P9[j-1][0])/2:0),vu=E.fini||PAS[n].ch>=ch;q.style.setProperty('--x',X);q.classList.toggle('pas13',!vu)
   const trait=make('i','trait13'),peint=make('i','peint13'),mini=make('i','mini13'),h3=make('h3','',L9.chapitres[k].nom),sm=make('small','','Chapitre '+ch);trait.style.backgroundImage=`url(route-${ch}e.webp?v=70)`;peint.style.backgroundImage=`url(route-${ch}.webp?v=70)`;mini.style.backgroundPosition=`${k*25}% 0`;const ruban=make('div','ruban13');ruban.append(sm,h3);q.append(trait,peint,mini,ruban)
   for(const [i,p] of B.entries()){const e=make('button','borne13 '+etatDe(p));e.type='button';e.style.left=`calc(${P9[i][0]}*var(--u))`;e.style.top=`calc(${P9[i][1]}*var(--u))`;const s=etatDe(p);e.append(dessinPas(p));if(s==='fait')e.append(poserCire2(p));const [ti,fa]=W.pas[p.id];e.setAttribute('aria-label',s==='loin'?'Pas encore':ti);e.onclick=()=>choix(e,s==='loin'?'Plus loin sur la route':ti,s==='fait'?fa:s==='ici'?J.but():'Une chose après l\u2019autre. Suis le fil d\u2019or.',dessinPas(p),p);e.dataset.id=p.id;q.append(e)}
   for(const [i,[id,don]] of (W.butin[k]||[]).entries()){const p=pasDe(id),eu=etatDe(p)==='fait',e=make('button','butin13'+(eu?' eu13':'')),im=()=>carreau(make('i','chose13'),max(0,choses.indexOf(don==='arme'||don==='neuve'?E.arme||'sword':don)),5,4);e.type='button';const lieu9=(ch===5?BUTINS5:BUTIN)[i];e.style.left=`calc(${lieu9[0]}*var(--u))`;e.style.top=`calc(${lieu9[1]}*var(--u))`;const nom9=(don==='arme'||don==='neuve')&&E.arme?L9.armes[E.arme].nom[don==='arme'?0:2]:W.butins[don];e.append(im(),make('b','',eu?nom9:'?'));e.setAttribute('aria-label',eu?nom9:'À débloquer');e.onclick=()=>choix(e,eu?nom9:'À débloquer',eu?W.usage[don]||'':'Quelque chose t\u2019attend ici.',im(),null);q.append(e)}
   return q}));mesurer()}
 const poserCire2=p=>{const e=make('i','cire13');poserCire(e,J.signe(p));return e}
 const mesurer=()=>{if(!D||!Q.ouvert)return;const h=R9.clientHeight;u13=max(.36,h/HAUT);D.style.setProperty('--u',u13.toFixed(4)+'px')}
 const viser=(id,doux)=>{const e=D.querySelector('[data-id="'+id+'"]');if(!e)return;const q=e.closest('.bande13'),x=(+q.dataset.ch-1)*LARGE*u13+parseFloat(PLACES[Q.bornes[+q.dataset.ch-1].length][Q.bornes[+q.dataset.ch-1].findIndex(p=>p.id===id)][0])*u13;R9.scrollTo({left:x-R9.clientWidth/2,behavior:doux?'smooth':'instant'});e.click()}
 Q.ouvrir=()=>{if(!dom||Q.ouvert||!J.on)return false;if(!D)batir();Q.ouvert=true;avant=paused;paused=true;clearInput();D.classList.add('la');document.body.classList.add('route13');dresser();const E=J.etat;let k=rang(E.pas);while(k>0&&W.petits.includes(PAS[k].id))k--;if(W.petits.includes(PAS[k].id))k=PAS.findIndex(p=>!W.petits.includes(p.id));viser(E.fini?'fin':PAS[k].id,false);foley(2200,700,.22,.10);tone(196,147,.20,'triangle',.05);D.legende.aller.focus?.({preventScroll:true});return true}
 Q.fermer=()=>{if(!Q.ouvert)return;Q.ouvert=false;D.classList.remove('la');document.body.classList.remove('route13');if(avant!==null)paused=avant;avant=null;foley(1500,500,.16,.08)}
 if(dom){const c0=chart;chart=function(){const r=c0(),F=G.vif(),o=goal;if(!o||roomNow||F.n<2)return r;const X=x=>(x+58).toFixed(1),Y=z=>(104-max(19.5,z)).toFixed(1);let d=`M${X(here.x)} ${Y(here.z)}`;for(let i=F.i+2;i<F.n;i+=2)d+=`L${X(F.x[i])} ${Y(F.z[i])}`;d+=`L${X(o.x)} ${Y(o.z)}`
   const trait=(c,l,p)=>svg('path',{d,fill:'none',stroke:c,'stroke-width':l,'stroke-linecap':'round','stroke-linejoin':'round',...p}),i=max(0,G.dessins.indexOf(G.devine(o))),m=svg('svg',{x:+X(o.x)-4.6,y:+Y(o.z)-9.6,width:9.2,height:9.2,viewBox:`${i%8} ${floor(i/8)} 1 1`},svg('image',{href:'jalons.webp?v=70',width:8,height:5}));for(const e of [trait('#3a1f10',2.2),trait('#ffcb55',1.3,{'stroke-dasharray':'2.4 1.9'})])r.s.insertBefore(e,r.s.lastChild);r.s.append(m);return r}
  const p0=panes.carte;panes.carte=(body,cta)=>{p0(body,cta);if(!J.on||!body.firstChild?.after)return;const p=J.etat.fini?null:J.pas(),b=button('',()=>{closeSheet();Q.ouvrir()},'task route13');b.append(make('strong','',p?W.pas[p.id]?.[0]||'Ton histoire':'Ton histoire est écrite'),make('span','',p?J.but():'Relis-la quand tu veux.'),make('small','','Ouvrir ta route'));if(p){const q=make('i','jalon13');G.jalon(q,J.signe(p));b.prepend(q)}body.firstChild.after(make('h3','','Ton histoire'),b)}}
 if(dom){window.addEventListener?.('resize',mesurer);document.addEventListener('keydown',e=>{if(Q.ouvert&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();Q.fermer()}},{capture:true});if(typeof manette==='object')manette.plans.unshift(()=>Q.ouvert?D:null);else if(typeof depart==='object')depart.quand?.(()=>{if(typeof manette==='object')manette.plans.unshift(()=>Q.ouvert?D:null)})}
}
//@@ verslaville.js
'use strict'
const versVille={on:true,fois:2,mene:false,place:{name:'La Grande Place',x:0,z:57.4,reach:5.5,quoi:'porte'},
 mots:{fiche:'Tes pièces se dépensent en ville, derrière la grande porte.',amis:'Touchez tous les deux « En ville » : vous vous y retrouvez.',porte:'Suis le fil d\u2019or : la ville est derrière la grande porte',la:'La Grande Place ! Va vers une porte ou vers quelqu\u2019un, puis touche le bouton doré'}}
{
 const V9=versVille,ailleurs=()=>typeof recit==='object'&&recit.on||typeof visite==='object'&&visite.active||typeof school!=='undefined'&&school||typeof tour!=='undefined'&&tour||typeof gala==='object'&&gala.playing
 V9.libre=()=>V9.on&&(met9.ville||0)<V9.fois&&!ailleurs()
 const fiche=()=>{const oui=V9.libre(),ami=typeof rematch!=='undefined'&&rematch||wire;el('#versVille',o=>{o.hidden=!oui;const s=oui?ami?V9.mots.amis:V9.mots.fiche:'';if(o.textContent!==s)o.textContent=s});el('#toTown',o=>o.classList?.toggle?.('appel9',!!oui))}
 let dit=0,attend=0
 const clos=()=>typeof aisance==='object'&&(aisance.porte22||aisance.clos22||aisance.voile)
 listeners.push((name,e)=>{
  if(name==='end')fiche()
  else if(name==='town'){V9.mene=!!e.open&&V9.libre()&&!goal;dit=0;attend=0;if(V9.mene)goal={...V9.place};else if(e.open)dit=9}
  else if(name==='draw'&&V9.mene){
   if(!roam.active||roomNow||here.x<-60){V9.mene=false;return}
   if(here.z>49&&abs(here.x)<16){V9.mene=false;learn9('ville',(met9.ville||0)+1);if(goal?.name===V9.place.name)goal=null;say(V9.mots.la,4.6);return}
   if(!goal&&here.z<44&&!sheet&&!speech)goal={...V9.place}
   if(clos()){attend=t;return}
   if(dit<2&&here.z<17.6&&t-attend>(dit?7:.5)){dit++;attend=t;say(V9.mots.porte,4.2)}
  }
 })
}
//@@ reflet.js
'use strict'
const reflet13={on:false,lieu:[52.5,19.5],barque:null,mer:null}
{
 const R9=reflet13,{floor}=Math,riche=!R.software,dom=()=>riche&&typeof document.createElement==='function'&&!!document.body&&typeof $('#sheetBody')?.append==='function'
 const [X0,Z0]=R9.lieu,eau=seaLevel,L=1.92,W=.68,H=.44,GITE=-.17
 const POSE={recul:.17,haut:.372,rx:-.80,tx:.64},bord=[[W-.005,H+.118,.47],[W+.010,H+.120,.125]]
 let S=null
 if(riche&&typeof seaMaterial==='function'){const s0=seaMaterial;seaMaterial=function(){
  const m=s0(),met=(de,par)=>{if(!m.fragmentShader.includes(de)){R9.manque=de;return}m.fragmentShader=m.fragmentShader.replace(de,par)}
  Object.assign(m.uniforms,{uCalme:{value:new T.Vector4(X0,Z0,7,0)},uRond:{value:new T.Vector4(X0,Z0,0,0)}});R9.mer=m.uniforms
  met('uniform vec4 uBox;','uniform vec4 uBox,uCalme,uRond;')
  met('vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x)*amp;',`float calme=uCalme.w*smoothstep(uCalme.z,uCalme.z*.4,distance(q,uCalme.xy));vec2 o9=q-uRond.xy;float r9=length(o9),f9=r9-uRond.z;g=g*amp*(1.-.93*calme)+o9/max(r9,.06)*uRond.w*exp(-f9*f9*7.)*sin(f9*19.)/(.6+r9);vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x);`)
  met(',F=.035+.965*pow(graze,mix(4.2,3.4,open));',',F=mix(.035+.965*pow(graze,mix(4.2,3.4,open)),.26+.66*graze,calme);')
  met('k*1.5+vec2(0.,.010)','k*1.5+vec2(0.,.010)*(1.-.9*calme)');met('k*2.1+vec2(0.,.026)','k*2.1+vec2(0.,.026)*(1.-.9*calme)');return m}}
 const ronds={t:9,x:0,z:0,k:0},rond=(k=1,x=X0,z=Z0-1.02)=>{Object.assign(ronds,{t:0,x,z,k})}
 const seMire=oui=>a.root.traverse(o=>{if(!o.isLight)oui?o.layers.enable(mirrored):o.layers.disable(mirrored)})
 if(riche&&typeof drawMirror==='function'){const d0=drawMirror;drawMirror=function(){if(!R9.on||!R9.barque){d0();return}const z=here.z,m=camera.projectionMatrix.elements,v=m[9];seMire(true);here.z=60;m[9]=-v;try{d0()}finally{here.z=z;m[9]=v}}}
 const coque=M=>{const h=buildHull(M,{L,W,H,draft:.26,c:0xa8402c,band:0xf3e3bd,n:18,k:5,stern:.56,sheer:.62,deck:.28,rake:.2}),pont=h.deckAt(0)
  for(const u of [-.58,.54])M.box(0,H*.72+(h.rim(u)-H)*.6,u*L,h.wide(u)*1.86,.05,.23,0xa97f52,3)
  for(let i=0;i<5;i++){const u=-.40+i*.2,w=h.wide(u);M.box(0,h.deckAt(u)+.012,u*L,w*1.7,.035,.05,0x7a5a3a,3)}
  for(const [x,y] of [[-.47,.035],[-.55,.075]]){M.cyl(x,H*.76+y,.06,.02,.024,L*1.32,0xc9a06a,3,6,{rx:PI/2,ry:.02});M.box(x-.02,H*.76+y,L*.76,.15,.024,.46,0xd9b684,3)}
  M.box(.30,pont+.035,0,.62,.055,.92,0x2f5f8a,9,{ry:.05,rz:-.02});M.box(.31,pont+.075,.02,.56,.035,.80,0x3f77a6,9,{ry:-.03,rz:-.02});for(const s of [-1,1])M.box(.31,pont+.095,s*.30,.55,.006,.045,0xf3e3bd,9,{ry:-.03,rz:-.02})
  craft.basket(M,-.08,h.deckAt(-.36),-.70,null,(x,y,z)=>{for(let i=0;i<5;i++)M.ball(x-.09+.045*i,y-.005+.012*(i%2),z+.03*(i%3-1),.15,.032,.042,i%2?0x6f8f9c:0x8fa7ad,9,8,{ry:.35+i*.22})})
  craft.coil(M,-.12,h.deckAt(.62),1.30,.17,hemp,3,.6)
  const bout=h.rim(.86);M.cyl(0,bout+.20,L*.90,.018,.024,.52,0x7a5236,3,7);craft.lampBody(M,0,bout+.44,L*.90,.55)
  for(let i=0;i<9;i++)M.ball(-.20+.05*sin(i*2.1),h.deckAt(-.7)+.05+.015*(i%3),-1.34+.055*i,.12,.045,.07,i%3?0x5f7f78:0x6f8f86,9,7);for(let i=0;i<5;i++)M.ball(-.02+.10*cos(i*1.9),h.deckAt(-.7)+.10,-1.30+.10*i,.035,.03,.03,i%2?0xc5452f:0xb98a58,0,7)
  return {h,pont}}
 const batir=()=>{
  if(R9.barque)return R9.barque;const g=group(town,X0,eau,Z0),M=new Mason(),feux=lamps.length,{h,pont}=coque(M);lamps.length=feux;g.userData.q='large';g.rotation.order='YXZ'
  craft.rope(M,[0,h.rim(1)+.02,L*1.16],[.35,-.42,L*1.16+1.5],-.10,.012,hemp,8)
  M.build(g);g.rotation.set(0,PI/2,GITE);g.visible=false;return R9.barque={g,h,pont}}
 const debatir=()=>{const B=R9.barque;if(!B)return;R9.barque=null;town.remove(B.g);B.g.traverse(o=>o.geometry?.dispose?.())}
 const corps={px:0,py:0,pz:0,rx:POSE.rx,ry:0,rz:0,tx:POSE.tx,ty:0,tz:0,bas:0,s:null,w:1},p9=V(),e9=V(),m9=V(),pli9=V(0,-.3,1),paume9=V(0,-.842,.54),x9=V(),y9=V(),z9=V(),b9=new T.Matrix4()
 const auCorps=([x,y,z],f,v)=>a.body.worldToLocal(R9.barque.g.localToWorld(v.set(x,y,z*f)))
 {const p0=poseArm;poseArm=function(arm,cible,ecart,peau){p0(arm,cible,ecart,peau);if(!a.barque13||arm.perdu||arm!==a.hands[0]&&arm!==a.hands[1])return
  const A=arm.shoulder.position,f=arm.f;auCorps(bord[0],f,e9).sub(A).setLength(.34).add(A);auCorps(bord[1],f,m9).sub(e9).setLength(.34).add(e9)
  arm.elbow.position.copy(e9);arm.hand.position.copy(m9);if(peau||arm.nu){bone(arm.upper,A,e9);bone(arm.fore,e9,m9)}ferrer13(arm.b,A,e9,m9,pli9)}}
 {const t0=tenir;tenir=function(p,d){t0(p,d);if(p.barque13)for(const m of p.hands){if(m.perdu)continue;y9.subVectors(m.elbow.position,m.hand.position).normalize();z9.copy(paume9).addScaledVector(y9,-paume9.dot(y9)).normalize();const q=m.b.fist.quaternion.setFromRotationMatrix(b9.makeBasis(x9.crossVectors(y9,z9),y9,z9));m.garde9?.q.copy(q)}}}
 {const g0=gait;gait=function(p,d,X,Z,height,flop){if(!p.barque13||p.corps?.jambe){g0(p,d,X,Z,height,flop);return}
  p.pelvis=mix(p.pelvis,0,.2);for(const l of p.legs){const {leg,knee,foot,f}=l;leg.rotation.y=0;leg.position.set(f*.2,0,0)
   const hanche=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),sol=R9.barque.pont+.19-POSE.haut+.733,dy=hanche.y-sol,genou=V(f*.05,sol,hanche.z-sqrt(max(.01,.3067**2-dy*dy))),pied=V(f*-.02,sol-.012,genou.z+.3)
   knee.position.copy(genou);l.b.knee.position.copy(genou);foot.position.copy(pied);foot.rotation.set(-2.62,.12*f,0);jamber13(p,l,hanche,genou,pied,V(0,-.35,-1));l.px=null;l.swing=null}}}
 if(riche&&typeof figure==='object'&&figure.cible){const c0=figure.cible;figure.cible=p=>{if(p!==a||!S||!R9.on)return c0(p);if(S.phase==='atelier')return [camera.position.x,camera.position.y,camera.position.z];const w=toWorld(X0,Z0-1.5);return [w.x,eau-.2,w.z]}}
 if(typeof rumeur==='object'&&rumeur.respirer){const r0=rumeur.respirer;rumeur.respirer=d=>{if(!R9.on)return r0(d);const h=here;here={x:h.x,z:99};try{r0(d)}finally{here=h}}}
 const vues={large:[3.35,.24,.08],nom:[3.35,.24,.08],loin:[11.5,1.5,.10],base:[3.05,.30,.085],mi:[2.45,.60,.06],pres:[1.50,.90,.05]},fins=new Set(['yeux','sourcils','nez','bouche']),mi9=new Set(['cheveux','barbe','boucle','marques','peintures']),coeur=[X0,Z0-.86]
 const vueDe=()=>S.phase!=='atelier'?vues.large:fins.has(psyche.vu)?vues.pres:mi9.has(psyche.vu)?vues.mi:vues[psyche.vu]||vues.base
 const voir=d=>{const v=vueDe(),q=S.q,k=min(1,d*(S.phase==='atelier'?3.6:2.2));for(let i=0;i<3;i++)q[i]=mix(q[i],v[i],k)
  const tourne=sheet?angleDiff(sheet.turn??gateAngle,gateAngle):0;S.tour+=clamp(tourne-S.tour,-4.2*d,4.2*d)}
 let clef9='',haut9=1.7,attend9=0;const cadre9=new T.Box3(),cime=()=>{const k=[visage.coupe,visage.parure,visage.tete].join();if(k!==clef9){clef9=k;attend9=4}if(attend9&&!--attend9){a.head.updateWorldMatrix(true,true);cadre9.setFromObject(a.head,true);if(!cadre9.isEmpty())haut9=clamp(cadre9.max.y-eau,1.4,2.6)}return haut9}
 const part26=()=>{const q=typeof cabine19==='object'&&cabine19.libre;return q&&q[2]<innerWidth*.98?clamp(q[2]/innerWidth,.2,.9):.55}
 const oeil=()=>{if(!S)return false
  let [D,y,el]=S.q,az=angleDiff(yaw,gateAngle+PI)-S.tour;if(S.phase==='vient'){const k=1-ease(clamp(S.t/3.3));D=mix(D,vues.loin[0],k*k);y=mix(y,vues.loin[1],k);el=mix(el,vues.loin[2],k);az=mix(az,.62,k)}
  if(sheet){const tel=(innerWidth<=680&&innerHeight>innerWidth*.8);D=max(D,(fins.has(psyche.vu)&&S.phase==='atelier'?.66:.80)/(.911*innerWidth/innerHeight*(tel?1:part26()))+.09);if(tel){y=1.02;el=.05}
   else if(S.phase==='atelier'&&!fins.has(psyche.vu)){const m=cime()+.07-(y+.4557*D);if(m>0){const f=S.haut=mix(S.haut??m,m,.12);D+=f*.9;y+=f*.6}}
   el+=clamp(pitch-(sheet.pitch??.03),0,1.1)}
  const dos=(1-cos(az))/2;el=mix(el,max(el,.36),dos);y=mix(y,max(y,.92),dos);const cy=max(y+D*sin(el),.17),c=toWorld(coeur[0]+D*cos(el)*sin(az),coeur[1]-D*cos(el)*cos(az)),w=toWorld(coeur[0],coeur[1]+.34*dos)
  camera.position.set(c.x,eau+cy,c.z);camera.lookAt(w.x,eau+y,w.z);return true}
 const zone={k:'barque13',x:X0,z:Z0,r:3,m:9,name:'La baie'},fiche={id:'reflet13',name:'Ton reflet',who:'',say:'',tabs:['visage'],facing:0,mine:true}
 if(typeof sight==='object')sight.barque13='fond large mer front quai hauts sente'
 const placer=()=>{const w=toWorld(X0,Z0-POSE.recul);Object.assign(a,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,h:gateAngle,v:0,walk:0,floor:eau+POSE.haut-.733});here={x:X0,z:Z0-POSE.recul};a.root.position.set(a.x,a.floor,a.z);for(const l of a.legs){l.px=null;l.swing=null}}
 const pas=d=>{const B=R9.barque;if(!S||!B)return;if(!veiled)S.t+=d;const g=B.g,flot=.012*sin(t*.9)+.006*sin(t*1.7);g.visible=true
  g.position.y=eau+flot;g.rotation.z=GITE+.016*sin(t*.8+1);g.rotation.x=.010*sin(t*.62);g.updateMatrixWorld(true)
  const w=toWorld(X0,Z0-POSE.recul);a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here={x:X0,z:Z0-POSE.recul};a.h=gateAngle;a.v=0;a.floor=eau+POSE.haut-.733+flot;a.shadow.visible=false;a.calm=1;a.armed=false
  S.elan=max(0,S.elan-d*1.6);const e=sin(PI*S.elan);corps.ry=.035*sin(t*.47);corps.rx=POSE.rx-.05*e;corps.tx=POSE.tx+.03*sin(t*.61);corps.tz=.05*sin(t*.53)+.07*e*S.cote;corps.ty=.05*sin(t*.37);a.mise9=corps;a.barque13=true
  if(world.fog){world.fog.near=7;world.fog.far=66}
  const U=R9.mer;if(U){S.calme=min(1,S.calme+d*.8);U.uCalme.value.w=S.calme;ronds.t+=d;U.uRond.value.set(ronds.x,ronds.z,ronds.t*.62,ronds.k*.34*clamp(ronds.t*8)*Math.exp(-ronds.t*1.25))}
  if((S.goutte-=d)<0){S.goutte=5+Math.random()*5;if(ronds.t>2.4)rond(.5)}
  if(a.traitsVus!==S.vu){if(S.vu!==undefined&&S.phase==='atelier'&&ronds.t>.35){rond(1);S.elan=1;S.cote*=-1;foley(760,260,.28,.035)}S.vu=a.traitsVus}
  if(S.phase==='vient'&&S.t>S.duree){S.phase='atelier';ouvrirFiche()}
  else if(S.phase==='atelier'&&!sheet)valider()
  else if(S.phase==='part'&&S.t>1.9&&!S.clos){S.clos=true;const f=S.fin;veil(()=>{quitter();f()})}
  if(S)voir(d)}
 const ouvrirFiche=()=>{psyche.vu='tete';psyche.tenue=null;openSheet(fiche);yaw=sheet?.yaw??yaw;S.tour=.1}
 const nommer=()=>{setText('#sheetTitle',knightName(purse.name));setText('#sheetWho',S?.retouche?'La barque est encore là. Penche-toi.':'Une mer toute plate. C\u2019est toi, là, dans l\u2019eau ?')}
 const rayon={id:'nom',nom:'Nom',contenu:A=>[0,1].map(k=>{const L9=k?epithets:firstNames,B=[],r=A.rang();L9.forEach((n,i)=>{const b=A.bouton('',n,()=>{purse.name[k]=i;savePurse();foley(900,600,.04,.06);for(const [q,j] of B)A.choisi(q,j===i);nommer()});A.choisi(b,purse.name[k]===i);B.push([b,i]);r.append(b)});return A.section(k?'Surnom':'Prénom',r)})}
 {const p0=panes.visage;panes.visage=(body,cta)=>{p0(body,cta);if(!R9.on||!S)return;nommer();const pied=body.lastElementChild,[retour,hasard,nue]=pied?.children||[];nue?.remove()
  if(psyche.vu==='nom'&&hasard){retour?.remove();hasard.onclick=()=>{purse.name[0]=floor(Math.random()*firstNames.length);purse.name[1]=floor(Math.random()*epithets.length);savePurse();rond(.6);tone(520,780,.12,'triangle',.06);renderSheet()}}
  $('#sheetNote').textContent='La barque restera au port : reviens quand tu veux.';cta.hidden=false;cta.disabled=false;cta.textContent='C\u2019est moi';cta.onclick=valider}}
 const garder=()=>{const p=partie.parent(partie.clef('visage'));if(p&&carnet.lire(p)===undefined)carnet.ecrire(p,visage);keep.set('visage',visage);savePurse()}
 const valider=()=>{if(!S||S.phase!=='atelier')return;S.phase='part';S.t=0;garder();if(sheet)closeSheet();a.cheerful=1.6;rond(.8);tone(659,988,.2,'triangle',.07);later(()=>tone(784,1174,.3,'triangle',.05),160);say(knightName(purse.name),2)}
 {const c0=closeSheet;closeSheet=function(...x){if(R9.on&&S?.phase==='atelier'&&sheet?.shop===fiche){valider();return}return c0(...x)}}
 const entrer=o=>{
  clearInput();hush();if(sheet)closeSheet();goal=null;if(roomNow)leaveRoom(true);if(a.ride)dismount(a,true);batir()
  S={...o,phase:'vient',t:0,duree:o.retouche?1.6:3.1,q:[...vues.large],tour:0,calme:0,elan:0,cote:1,goutte:6,vu:undefined,rayons:[...psyche.rayons],vuAvant:psyche.vu,mood,arme:a.armeVille,habit:a.nippes?{...a.nippes}:null,clos:false}
  R9.on=true;brine.fin=1280;zones.push(zone);mood='matin';psyche.rayons.splice(0,psyche.rayons.length,rayon,...S.rayons.filter(r=>r.id!=='corps'));psyche.pile.length=0
  if(typeof nippes==='object')nippes.mettre(a,{});a.armeVille='';placer();setOutside(true);seen='';yaw=gateAngle+PI;pitch=.03;a.barque13=true;a.mise9=corps;a.pose=()=>a.body.updateWorldMatrix(true,false)
  pastime={kind:'reflet13',label:'',step:pas,oeil,key(k){if(k==='leave')return;if(S?.phase==='vient')S.t=max(S.t,S.duree-.05)},end(){quitter()}};hudKey='';document.body.classList.add('reflet13');ronds.t=9;signal('reflet',{ouvre:true})}
 const quitter=()=>{if(!R9.on)return;const q=S;R9.on=false;brine.fin=0;S=null;if(sheet?.shop===fiche)closeSheet();if(pastime?.kind==='reflet13')pastime=null;hudKey=''
  const i=zones.indexOf(zone);if(i>=0)zones.splice(i,1);psyche.rayons.splice(0,psyche.rayons.length,...q.rayons);psyche.vu=q.vuAvant;mood=q.mood;a.armeVille=q.arme;a.barque13=a.mise9=a.pose=null;if(typeof nippes==='object')nippes.mettre(a,q.habit);a.shadow.visible=true;for(const l of a.legs){l.px=null;l.swing=null}
  if(R9.mer){R9.mer.uCalme.value.w=0;R9.mer.uRond.value.w=0}seMire(false);debatir();document.body.classList.remove('reflet13');kept=null;zoom=7.06;pitch=.16;seen='';setOutside(outside);signal('reflet',{ouvre:false})}
 R9.quitter=quitter;R9.scene=()=>S;R9.valider=valider
 R9.ouvrir=(o={})=>{const q={fin(){},retouche:false,voile:false,...o};if(R9.on)return true
  if(!dom()||!roam.active||!builtTown){speak('Ton reflet','C\u2019est bien toi, '+knightName(purse.name)+' ?',[['C\u2019est moi',()=>{garder();a.cheerful=1.4;q.fin()}]]);return false}
  q.voile?veil(()=>entrer(q)):entrer(q);return true}
 R9.proposer=(oui,non)=>speak('','Une barque attend au bord de l\u2019eau. Tu peux t\u2019y regarder, et changer de tête ou de nom.',[['Me regarder',oui],['Je me plais comme ça',non]])
 {const q=R9.quai={x:53.8,z:47.75,h:PI,eau:[54.9,50.15]},f=typeof fleet==='object'&&fleet[5];if(f){const h=shores.hulls.find(k=>k[0]===f[0]&&k[1]===f[1]),n=ties.find(k=>k[0]===5);f.splice(0,6,...q.eau,PI/2,L,W,coque);h?.splice(0,5,...q.eau,L,W,PI/2);n?.splice(1,5,54.6,48.22,.35,.52,-1.5)}
  doors.push({id:'barque13',name:'Se mirer dans l\u2019eau',get x(){return partie.courante==='visite'?-999:q.x},z:q.z,facing:q.h,reach:1.5,open(){R9.ouvrir({retouche:true,voile:true,fin:()=>accueil.surPlace(q.x,q.z,q.h)})}})}
 if(typeof document.addEventListener==='function')document.addEventListener('pointerdown',()=>{if(S?.phase==='vient'&&S.t>.5)S.t=max(S.t,S.duree-.05)},{passive:true})
}
//@@ boiseries.js
'use strict'
{
 const O=orne9,anneau=(M,z,r,l=.026,h=.006,c=hue.lin,o=O.toile)=>M.fut([[z,r],[z+l*.18,r+h],[z+l*.82,r+h*.8],[z+l,r]],12,c,{sy:.94,orne:o})
 const coup=(u,c,l,p)=>p*max(0,1-abs(u-c)/l)**.7
 forges9['bois-sword']=(M,h)=>{
  const L=allonge9.sword,z=u=>mix(-.12,-L,u),bout=u=>u<.87?1:sqrt(max(.015,1-((u-.87)/.13)**2.3))
  const large=u=>mix(.060,.050,u)*bout(u)-coup(u,.47,.022,.012)-coup(u,.66,.016,.009),mince=u=>.0215*mix(1,.76,u)*(u>.92?mix(1,.55,(u-.92)/.08):1)
  M.bras(u=>[.011*sin(u*3.3)-.003,z(u),large(u),mince(u),1+.05*sin(u*37)-coup(u,.47,.03,.25)-coup(u,.66,.024,.2)],40,12,h.ivory,{orne:O.frene,e:.55})
  for(const s of [-1,1])M.pave(.002,s*.0205,-.52,.013,.005,.56,.002,h.wood,{ton:.62,orne:O.noyer})
  M.bras(u=>[mix(-.19,.19,u),-.135+.018*sin(PI*u)+.006*sin(u*11),mix(.022,.030,sin(PI*u)),mix(.020,.028,sin(PI*u))],10,9,h.wood,{orne:O.noyer})
  for(const q of [-.186,-.166,-.100,-.080])anneau(M,q,.040,.017,.007)
  M.fut([[-.09,.030],[.02,.034],[.15,.031]],10,h.wood,{sy:.9,orne:O.noyer});for(let i=0;i<6;i++)anneau(M,-.062+i*.030,.0335,.029,.0055)
  M.fut([[.140,.030],[.152,.047],[.180,.053],[.207,.045],[.222,0]],10,h.wood,{orne:O.noyer})}
 forges9['bois-spear']=(M,h)=>{
  const L=allonge9.spear,z=u=>mix(.62,-L,u),noeuds=[.10,.33,.52,.71,.86],r=u=>mix(.034,.040,u)*(1+.035*sin(u*31))+noeuds.reduce((s,c)=>s+.009*Math.exp(-(((u-c)/.011)**2)),0)+(u>.955?.012*sqrt(max(0,1-((u-.985)/.03)**2)):0)
  const x=u=>.016*sin(u*5.2)+.006*sin(u*17)-.012,fin=u=>u>.985?sqrt(max(.02,1-((u-.985)/.015)**2)):u<.012?mix(.55,1,u/.012):1
  M.bras(u=>[x(u),z(u),r(u)*fin(u),r(u)*.96*fin(u),1+.06*sin(u*57)-noeuds.reduce((s,c)=>s+.26*Math.exp(-(((u-c)/.007)**2)),0)],64,10,h.wood,{orne:O.noyer})
  for(let i=0;i<9;i++)anneau(M,-.15+i*.033,.041,.032,.005);for(let i=0;i<4;i++)anneau(M,-1.02+i*.032,.0405,.031,.005)
  for(let i=0;i<3;i++)anneau(M,-L+.40+i*.020,.0425,.019,.007,h.cloth);for(const s of [-1,1])M.nappe((u,v)=>[.045+.012*sin(u*5+s),-.03-.17*u,-L+.43+s*.018+(v-.5)*.036*(1-.3*u)+s*.03*u,mix(1,.82,u)],6,1,h.cloth,{dehors:[-.4,-.1,-L+.43],orne:O.toile,deux:true})}
 const couvercle=()=>{
  const M=new Smith().on('ecu'),h=hue,G=.475,R=G-.014,n=6,F=[0,1,2,3,4,5].map(i=>-.060-.0032*((i*7)%3)),T9=[2.55,2.05,2.75,2.30,2.90,2.15],U=[0,.045,.09,.27,.45,.62,.80,.91,.955,1]
  const devant=x=>{const q=(x+G)/(2*G)*n,i=clamp(floor(q),0,n-1),u=q-i,e=min(u,1-u);return e<.09?mix(-.047,F[i],ease(e/.09)):F[i]-.002*sin(PI*u)}
  const veine=(i,u,y)=>1+.13*sin(u*19+i*2.7+1.4*sin(y*5+i))+.07*sin(u*43+i+2.2*sin(y*3.1))-.34*Math.exp(-(((u-.36-.05*i)/.11)**2+((y-.17+.085*i)/.030)**2))
  for(let i=0;i<n;i++)M.patch((_,v,k)=>{const u=U[k],x=clamp(-G+2*G*(i+u)/n,-R+.001,R-.001),Y=sqrt(max(0,R*R-x*x)),y=mix(-Y,Y,v),e=min(u,1-u);return [x,y,devant(x),T9[i]*veine(i,u,y)*(e<.03?.22:e<.07?.62:1)*(1-.30*ease((hypot(x,y)-.40)/.06))]},9,14,h.wood,{out:[0,0,.6]})
  M.patch((u,v)=>{const a=tau*u,r=(G-.01)*v;return [r*sin(a),r*cos(a),.014,1.15+.25*sin(r*sin(a)*38)]},seg(40),5,h.wood,{out:[0,0,-.8]})
  M.patch((u,v)=>{const a=tau*u,[r,z,k]=[[G-.036,-.066,.6],[G-.022,-.082,1],[G+.004,-.080,1],[G+.012,-.060,1],[G+.012,.004,.9],[G-.012,.020,.7]][Math.round(v*5)];return [r*sin(a),r*cos(a),z,k]},seg(48),5,h.trim,{out:[0,0,.3]})
  for(const y of [.225,-.225]){const l=2*sqrt((G-.05)**2-y*y);M.tone=1.62;M.box(0,y,-.080,l,.078,.030,h.wood,0,{soft:.12});M.tone=1;for(const x of [-.33,-.12,.12,.33])for(const q of [-.018,.018])M.stud(x,y+q,-.097,.0105,h.trim,.7,6)}
  for(let i=0;i<8;i++){const a=tau*(i+.5)/8;M.stud((G-.012)*sin(a),(G-.012)*cos(a),-.084,.012,h.trim,.7,6)}
  M.patch((u,v)=>{const a=tau*u,r=mix(.092,.134,v)+.004*sin(a*5)+.003*sin(a*11),x=r*sin(a);return [x,r*cos(a),min(devant(x-.007),devant(x),devant(x+.007))-.0022,.9+.1*sin(a*7)]},seg(72),1,h.cloth,{out:[0,0,.6]})
  M.lathe(0,0,-.062,[[.040,0],[.038,.016],[.029,.025],[0,.027]],h.leather,0,seg(14),{rx:-PI/2})
  for(const y of [.1,-.1])M.box(0,y,.036,.3,.05,.018,h.leather);M.cyl(0,0,.09,.022,.022,.22,h.leather,0,8);return M}
 {const f0=forgeShield;forgeShield=(k,art)=>k==='couvercle'?couvercle():f0(k,art)}
 Object.defineProperty(wares.ecu.items,'couvercle',{enumerable:false,value:{name:'Couvercle de baril',price:0}})
}
//@@ debuts.js
'use strict'
const debut13={etat:null}
{
 const D=debut13,N=nippes,{floor,tan}=Math,riche=!R.software,dom=()=>riche&&typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 D.bourse=25;D.prix={gants:30,plastron:90,jambes:60,casque:60,ecu:50,cape:40,cimier:35,epee:60}
 const rangs={heaume:'casque',ecu:'ecu',cape:'cape',cimier:'cimier'},fer=['gants','plastron','jambes'],tout=[...fer,'casque','ecu','cape','cimier'],ordreDon=['plastron','casque','jambes','gants','ecu','cape','cimier']
 const noms={gants:['Les gants','Des doigts de fer. On tient mieux sa chope.'],plastron:['Le plastron','Il brille devant. Derrière, il y a une bosse.'],jambes:['Les jambières','Genoux compris.'],epee:['Une vraie épée','En fer. Elle ne prend pas feu.']}
 D.noms=noms
 const neuf=()=>({v:1,pieces:{},bois:'',don:0,fini:0})
 const lire=v=>{if(!v||typeof v!=='object'||Array.isArray(v))return null;const o=neuf(),p=v.pieces&&typeof v.pieces==='object'?v.pieces:{};for(const k of tout)if(p[k])o.pieces[k]=1;o.bois=['sword','spear','non'].includes(v.bois)?v.bois:'';o.don=v.don?1:0;o.fini=v.fini?1:0;return o}
 const banc=()=>!partie.monde&&(typeof banc10==='object'?banc10.on:dom()&&keep.get('essai',true)!==false)
 D.actif=()=>!!D.etat&&!D.etat.fini&&partie.courante==='libre'
 const garder=()=>keep.set('debut',D.etat),manque=k=>!D.etat.pieces[k],bois=()=>D.etat.bois!=='non'
 D.reste=()=>D.actif()?tout.filter(manque).length+(bois()?1:0):0
 let frais=false;const sansBourse=()=>partie.vus&&'bourse' in partie.vus?(partie.vus.bourse??null)===null:keep.get('bourse',null)===null
 const ouvrir=v=>{D.etat=null;frais=false;if(partie.courante!=='libre')return;D.etat=lire(v);if(!D.etat&&(partie.monde||dom()&&!banc())&&sansBourse()){D.etat=neuf();frais=true}}
 const troisSous=()=>{if(frais){frais=false;purse.coins=max(purse.coins,D.bourse)}}
 partie.volet('debut',ouvrir,()=>partie.courante==='libre'&&D.etat||undefined)
 let mis=false
 const accorder=()=>{
  const oui=D.actif();if(!oui&&!mis)return;mis=oui
  for(const [k,q] of Object.entries(rangs)){const s=starter[k],libre=!oui||!manque(q);wares[k].items[s].price=libre?0:D.prix[q];purse.owned[k]=libre?[...new Set([s,...purse.owned[k]])]:purse.owned[k].filter(x=>x!==s)}
  {const L=oui?fer.filter(manque):[];wares.armure.items.acier.price=L.reduce((s,k)=>s+D.prix[k],0);purse.owned.armure=L.length?purse.owned.armure.filter(x=>x!=='acier'):[...new Set(['acier',...purse.owned.armure])]}
  if(!oui){if(!recit.on)wares.arme.items.sword.price=0;return}
  const b=bois();wares.arme.items.sword.price=b?D.prix.epee:0;purse.owned.arme=b?purse.owned.arme.filter(x=>x!=='sword'):[...new Set(['sword',...purse.owned.arme])];if(b)purse.worn.arme=D.etat.bois||'sword'}
 const tenue=(plus={})=>{const o={...D.etat.pieces,...plus,ecu:1,apparence:1};if(!o.casque)delete o.cimier;return o}
 D.habiller=()=>{accorder();if(!D.actif())return false;a.armeVille=purse.worn.arme;a.etatArme=bois()?3:undefined;if((a.look?.ecu==='couvercle')!==manque('ecu'))dress(a,myLook());N.mettre(a,tenue());return true}
 {const d0=dress;dress=function(p,look){return d0(p,p===a&&D.actif()&&manque('ecu')&&!(sheet?.tab==='ecu'&&trying)?{...look,ecu:'couvercle'}:look)}}
 let muet=false
 {const l0=entree.lever;entree.lever=(...x)=>{
  if(!D.actif()||school){if(!muet)l0(...x);return}
  const armer=()=>{D.habiller();N.armer(a,purse.worn.arme,bois()?3:2)},suite=()=>{if(D.actif()){armer();rival13()}l0(...x)}
  if(!D.etat.bois&&dom()&&!wire){D.habiller();if(!muet)choisir(suite)}else if(muet)armer();else suite()}}
 listeners.push((name,e)=>{
  if(name==='partie'){troisSous()
   if(D.etat&&e?.sujets?.includes('bourse')&&!e.sujets.includes('debut')&&keep.get('bourse',null)){D.etat=null;keep.set('debut',null)}
   if(!D.actif())ranger();if(!D.habiller()&&!recit.on&&a.nippes?.apparence)nu(a)}
  else if(name==='look'&&D.actif())D.habiller()
  else if(name==='town'&&e.open&&D.actif()){apres=null;D.habiller();if(!D.etat.bois&&dom())later(()=>{if(roam.active&&D.actif()&&!D.etat.bois&&!speech&&!sheet)choisir()},700)}
  else if(name==='end'&&e.win&&D.actif()&&!wire&&bot&&!school&&!D.etat.don)offrir()})
 const nu=p=>{p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}
 const finir=()=>{if(!D.etat||bois()||tout.some(manque))return;D.etat.fini=1;garder();accorder();nu(a);redress();say('Ton armure est complète',3.2);cheer(1);tone(523,1046,.4,'triangle',.08)}
 D.recevoir=(...L)=>{if(!D.actif())return;for(const k of L)if(k==='epee')D.etat.bois='non';else D.etat.pieces[k]=1;garder();accorder();savePurse();D.habiller();signal('debut',{recu:L});finir()}
 {const b0=buy;buy=function(k,id){const ok=b0(k,id);if(ok&&D.actif()){if(k==='armure')D.recevoir(...fer);else if(rangs[k])D.recevoir(rangs[k]);else if(k==='arme')D.recevoir('epee')}return ok}}
 D.acheter=k=>{const n=D.prix[k];if(!D.actif()||!n||(k==='epee'?!bois():!manque(k))||purse.coins<n)return false;purse.coins-=n;if(k==='epee')purse.worn.arme='sword';D.recevoir(k);return true}
 const offrir=()=>{const k=ordreDon.find(manque);D.etat.don=1;garder();if(!k)return;D.offert=k;D.etat.pieces[k]=1;garder();savePurse()
  const voir=()=>{const box=$('#gain');if(!box)return;box.textContent+='\nPremière victoire : '+N.noms[k]+(k==='jambes'||k==='gants'?' sont à toi':' est à toi');if(dom()){$('#don13')?.remove();const f=make('div','');f.id='don13';f.append(N.photo(k));box.before?.(f)}accorder();D.habiller();burst(a,a.h+PI,'block',1.4);foley(1800,700,.2,.16);tone(784,1174,.3,'triangle',.06);finir()}
  typeof setTimeout==='function'?later(voir,1500):voir()}
 listeners.push(name=>{if(name==='round')el('#don13',o=>o.remove?.())})
 const rival13=()=>{if(!bot||wire||foeLook?.legende||foeLook?.lesson||typeof gala==='object'&&gala.playing||melee?.actif)return
  const n=tout.length-tout.filter(manque).length,voulu=['gants','jambes','casque','plastron','ecu','cimier','cape'].slice(0,min(7,n+1));N.mettre(b,{...Object.fromEntries(voulu.map(k=>[k,1])),ecu:1,apparence:1});N.armer(b,b.weapon==='hands'?'sword':b.weapon,bois()?0:2)}
 const armes={sword:['L\u2019épée de bois','Deux planches, de la ficelle, et beaucoup d\u2019espoir.'],spear:['Le bâton','Long et simple. Il servait à garder des oies.']};D.armes=armes
 D.prendre=k=>{if(!D.actif())return;D.etat.bois=k in armes?k:'sword';purse.worn.arme=D.etat.bois;garder();accorder();savePurse();D.habiller();signal('debut',{bois:D.etat.bois})}
 let boite=null,apres=null,vue13=null
 const ranger=()=>{if(!boite)return;boite.remove?.();boite=apres=null;document.body.classList.remove('butin9');oldPause=false;vue13?.finir()}
 const devant=()=>{
  const s={t:0,de:.35,court:true,caches:[],passer(){},finir(){if(stage===s)stage=null;if(vue13===s)vue13=null;a.salute=0;for(const p of s.caches.splice(0))p.root.visible=true},
   step(d){s.t+=d;a.salute=ease(clamp((s.t-s.de)/.45));for(const p of fighters){p.prevX=p.x;p.prevZ=p.z;if(p.root.visible)animate(p,d)}fx(d)},
   draw(){stage=null;try{draw()}finally{stage=s}},
   oeil(){
    const large=camera.aspect>1,W=innerWidth,H=innerHeight;if(s.W!==W||s.H!==H){s.W=W;s.H=H;const q=boite?.firstChild?.getBoundingClientRect?.();s.x=q&&large?q.left/W-1:0;s.y=q&&!large?1-q.top/H:0}
    const k=1-.16*(1-ease(min(1,s.t/1.4))),f=large?34:40,D=(large?5.1:6.2)*k,u=a.h-.62+.06*sin(s.t*.35),y=D*tan(f*PI/360),x=y*camera.aspect,rx=-cos(u),rz=sin(u)
    const ex=-sin(u),ez=-cos(u),lx=s.x*x,ly=-s.y*y,cx=a.x-rx*lx,cz=a.z-rz*lx,cy=a.floor+1.02+ly
    camera.position.set(cx+ex*D*.985,max(level(cx+ex*D,cz+ez*D)+.25,cy+D*.17),cz+ez*D*.985);camera.lookAt(cx,cy,cz);for(const w of walls)w.visible=true;for(const p of fighters)if(p!==a&&p.root.visible){p.root.visible=false;s.caches.push(p)}
    if(abs(camera.fov-f)>.01){camera.fov=f;camera.updateProjectionMatrix()}}}
  stage?.finir();stage=vue13=s}
 {const c0=fight.cadre;fight.cadre=()=>{if(vue13&&!roam.active){vue13.oeil();return}c0?.()}}
 const choisir=fin=>{
  if(!D.actif()){fin?.();return}apres=fin;if(boite){if(roam.active)paused=oldPause=true;else devant();return}let k='sword'
  boite=make('div','');boite.id='butin9';boite.setAttribute('role','dialog');const panneau=make('div','panel'),photo=make('div','photos9 deux13'),nom=make('strong',''),mot=make('p',''),b9=make('button','gold','La prendre');b9.type='button'
  const montre=()=>{N.armer(a,k,3);if(!roam.active)a.armed=true;if(vue13)vue13.de=vue13.t;nom.textContent=armes[k][0];mot.textContent=armes[k][1];for(const e of photo.children)e.classList.toggle('on',e.dataset.k===k)}
  photo.append(...Object.keys(armes).map(q=>{const e=make('button','');e.type='button';e.dataset.k=q;e.setAttribute('aria-label',armes[q][0]);e.append(N.photo(q,3));e.onclick=()=>{k=q;foley(700,300,.10,.1);montre()};return e}))
  b9.onclick=()=>{const f=apres;ranger();paused=false;D.prendre(k);tone(523,784,.16,'triangle',.09);f?.()}
  panneau.append(make('div','kicker','Une chemise, des chausses, et ceci'),make('h2','','Ta première arme'),photo,nom,mot,b9);boite.append(panneau);document.body.append(boite);document.body.classList.add('butin9');montre();b9.focus?.({preventScroll:true});if(roam.active)paused=oldPause=true;else devant()
  later(()=>{for(let i=0;i<wishes.length*2+2;i++)develop()},60)}
 D.choisir=choisir
 if(typeof setTimeout==='function')later(()=>{if(typeof manette==='object')manette.plans.unshift(()=>boite&&!$('#menu')?.open?boite:null)},0)
 const echarpe=()=>{const M=new Smith().on('body'),h=hue
  for(const [y,r,t9,k] of [[.572,.335,.066,0],[.640,.305,.062,1.4]])M.patch((u,v)=>{const a=tau*u,q=tau*v,w=t9*(1+.16*sin(a*7+k+q)),R0=r+.016*sin(a*3+k);return [(R0+w*cos(q)*1.1)*sin(a),y+w*.82*sin(q)+.014*cos(a*2)-.030*(.5+.5*cos(a)),-(R0*.86+w*cos(q))*cos(a),.82+.18*cos(q-.9)]},seg(38),seg(9),k?h.lining:h.cloth,{out:[0,y,0]})
  for(const f of [-1,1]){M.cyl(.240*f,.530,-.262,.060,.060,.045,h.brass,0,seg(18),{rx:PI/2+.24,ry:-f*.62});M.stud(.256*f,.533,-.285,.032,h.gold,.8,10)}return M}
 if(riche){const p0=N.poser;N.poser=p=>{p0(p);if(p.nippes?.cape&&!p.nippes.plastron&&p.suit&&!p.echarpe13){const m=p.echarpe13=plate(p,p.body,'echarpe13',echarpe);Object.defineProperty(m,'visible',{get:()=>!!p.nippes?.cape&&!p.nippes.plastron&&p.outfit==='armure'&&!p.tronc10,set(){}})}}}
 wares.pieces13={label:'Pièce par pièce',items:{}}
 {const o0=openSheet;openSheet=function(shop,...x){if(shop&&D.actif()&&shop.id==='forge'&&(fer.some(manque)||bois()))shop={...shop,tabs:['pieces13',...shop.tabs]};return o0(shop,...x)}}
 let choix='',montre13=''
 const essayer=(cle,plus)=>{if(montre13===cle)return;montre13=cle;N.mettre(a,tenue(plus))}
 panes.pieces13=(body,cta)=>{
  const L=[...fer,'epee'],reste=L.filter(k=>k==='epee'?bois():manque(k));if(!reste.includes(choix))choix=reste[0]||L[0];const fini=!reste.length||!reste.includes(choix),court=D.prix[choix]-purse.coins
  essayer(fini?'':'p-'+choix,fini||choix==='epee'?{}:{[choix]:1});body.className='grid'
  body.replaceChildren(...L.map(k=>{const mien=!reste.includes(k),b=make('button','ware'+(k===choix?' on':'')+(mien?' mine':''));b.type='button';b.append(k==='epee'?N.photo('sword',2):N.photo(k),make('span','',noms[k][0]),make('small','',mien?'À toi':D.prix[k]+' pièces'));b.setAttribute('aria-pressed',String(k===choix));b.onclick=()=>{choix=k;burst(a,a.h+PI,'block');foley(1300,700,.12,.1);renderSheet()};return b}))
  $('#sheetNote').textContent=fini?'C\u2019est à toi.':noms[choix][1];cta.hidden=false;cta.disabled=fini||court>0;cta.textContent=fini?'À toi':court>0?'Il te manque '+court+' pièces':'Acheter · '+D.prix[choix]
  cta.onclick=()=>{if(!D.acheter(choix))return;montre13='';cheer(.6);coinSound();burst(a,a.h+PI,'block');renderSheet()}}
 {const r0=renderSheet;renderSheet=function(...x){
  if(!sheet||!D.actif()||sheet.tab==='pieces13'){r0(...x);return}const k=sheet.tab,q=rangs[k],absent=!panes[k]&&(q?manque(q):k==='arme'?bois():k==='armure'&&fer.some(manque))
  if(!absent){if(montre13){montre13='';N.mettre(a,tenue())}r0(...x);return}
  trying??=k==='arme'?'sword':starter[k];essayer(k,q?{[q]:1,...(q==='cimier'?{casque:1}:{})}:k==='armure'?{gants:1,plastron:1,jambes:1}:{});const w=purse.worn[k];purse.worn[k]='';try{r0(...x)}finally{purse.worn[k]=w}}}
 listeners.push(name=>{if(name==='look'||name==='town'||name==='partie')montre13=''})
 tells.push(o=>{if(D.actif()&&a.nippes?.apparence)o.t=tout.reduce((n,k,i)=>n|(D.etat.pieces[k]?1<<i:0),0)|(a.etatArme===3?128:0)})
 hears.push((d,w)=>{const n=Number.isInteger(d.t)&&d.t>=0&&d.t<256?d.t:-1;if((w.t13??-1)===n)return;w.t13=n;if(n<0){if(b.nippes)nu(b);return}
  const o=Object.fromEntries(tout.flatMap((k,i)=>n>>i&1?[[k,1]]:[])),k=weaponStats[d.w]?d.w:b.weapon;dress(b,{...starter,...b.look,...(o.ecu?{}:{ecu:'couvercle'})});b.etatArme=n&128?3:undefined;N.mettre(b,{...o,ecu:1,apparence:1});N.armer(b,k,n&128?3:2)})
 D.monde=(oui,neuve=false)=>veil(()=>{if(recit.on)recit.sortir();if(typeof visite==='object'&&visite.active)visite.finir();partie.monder(oui?'n':'',oui&&neuve);muet=true;try{reset()}finally{muet=false}ruban();if(dom()&&$('#kit')?.onclick){accueil.vu=false;$('#kit').onclick();accueil.neuf=true;accueil.redire()}})
 const ruban=()=>{if(!dom()||typeof accueil!=='object'||!accueil.reprise?.before)return;let e=$('#retour13');if(!e){if(!partie.monde)return;e=make('button','reprise','Revenir à ma partie');e.id='retour13';e.type='button';e.onclick=()=>D.monde(false);accueil.reprise.before(e)}e.hidden=!partie.monde}
 if(typeof accueil==='object'&&accueil.avis)accueil.avis.push(()=>partie.monde&&partie.courante==='libre'&&purse.duels?{petit:'Comme un nouveau joueur',grand:D.actif()&&D.reste()?'Il te manque '+D.reste()+(D.reste()>1?' pièces':' pièce'):'Ton armure est complète',texte:'Ta vraie partie t\u2019attend à côté, intacte.',bouton:'Y revenir',fn:()=>D.monde(false)}:null)
 ouvrir(keep.get('debut',null));troisSous();if(D.actif())D.habiller()
}
//@@ rail14.js
'use strict'
const rail14={on:true,partout:false,ville:false,vite:0,lent:0,dire:null,refus:0}
if(layered&&typeof R.renderBufferDirect==='function'&&typeof R.properties?.get==='function'&&typeof R.state?.useProgram==='function'&&typeof R.getContext?.()?.bindVertexArray==='function'){
 const O=rail14,gl=R.getContext(),lentement=R.renderBufferDirect,rien=T.Object3D.prototype.onBeforeRender,rienM=T.Material.prototype.onBeforeRender,V9=V()
 let props=R.properties,etat=R.state
 const lier=gl.bindVertexArray;let selon3=null,vrai=null,leger=false,epoque=0
 gl.bindVertexArray=function(v){selon3=vrai=v;lier.call(gl,v)}
 R.domElement?.addEventListener?.('webglcontextrestored',()=>{epoque++;props=R.properties;etat=R.state;selon3=vrai=null;leger=false;textures=faux=courant=null;pf=-1})
 const rendreMain=()=>{if(!leger)return;leger=false;courant=null;if(vrai!==selon3){lier.call(gl,selon3);vrai=selon3}etat.useProgram(null)}
 let textures=null,faux=null,prise=0;const prises=new Map(),usage=new Int32Array(64),nPrises=min(32,R.capabilities?.maxTextures||16)
 const espion={id:'',setValue(g,v,x){textures=x;faux={allocateTextureUnit:()=>prise++,setTexture2D:x.setTexture2D,setTexture2DArray:x.setTexture2DArray,setTexture3D:x.setTexture3D,setTextureCube:x.setTextureCube}}}
 const parTrois=(c,s,g,m,o,gr)=>{const L=textures?null:props.get(m).uniformsList;if(!L?.length){lentement.call(R,c,s,g,m,o,gr);return}espion.id=L[0].id;L.unshift(espion);try{lentement.call(R,c,s,g,m,o,gr)}finally{L.shift()}}
 const image=new Set([35678,36198,36298,36306,35682,35679,36299,36307,35680,36300,36308,36293,36289,36303,36311,36292]),lampes=/^(ambientLightColor|lightProbe|(directional|spot|point|rectArea|hemisphere)(Light|Shadow)\w*|ltc_\d|fog(Color|Near|Far|Density))$/
 const ficheP=P=>{let F=P.rail14;if(F&&F.e===epoque)return F
  const u=P.getUniforms(),m=u.map;F=P.rail14={e:epoque,p:P.program,seq:u.seq,passe:-1,U:null,recoit:undefined,listes:new WeakMap(),ecarts:new WeakMap(),prises:new Map(),pm:m.projectionMatrix,vm:m.viewMatrix,cp:m.cameraPosition,ortho:m.isOrthographic,expo:m.toneMappingExposure,rs:m.receiveShadow,mv:m.modelViewMatrix,nm:m.normalMatrix,mm:m.modelMatrix,bm:m.bindMatrix,bi:m.bindMatrixInverse,bt:m.boneTexture}
  const pris=new Set(),S=F.seq.filter(q=>image.has(q.type)).sort((a,b)=>(prises.has(b.id)?1:0)-(prises.has(a.id)?1:0));for(const q of S){const n=q.size||1;let k=prises.get(q.id);const libre=k=>{for(let i=0;i<n;i++)if(k+i>=nPrises||pris.has(k+i))return false;return true}
   if(k===undefined||!libre(k)){let mieux=-1,moins=1e9;for(let i=0;i+n<=nPrises;i++)if(libre(i)){let s=0;for(let j=0;j<n;j++)s+=usage[i+j];if(s<moins){moins=s;mieux=i}}if(mieux<0){F.trop=true;break}if(k===undefined)prises.set(q.id,mieux);k=mieux}
   for(let i=0;i<n;i++){pris.add(k+i);usage[k+i]++}F.prises.set(q,k)}
  return F}
 const liste=(F,U)=>{let L=F.listes.get(U);if(!L){L={I:[],N:[]};for(const q of F.seq){if(!(q.id in U))continue;image.has(q.type)?L.I.push(q,F.prises.get(q)):L.N.push(q)}F.listes.set(U,L)}return L}
 const ecart=(F,A,B)=>{let M=F.ecarts.get(A);if(!M)F.ecarts.set(A,M=new WeakMap());let L=M.get(B);if(!L){L=[];for(const q of liste(F,B).N)if(A[q.id]!==B[q.id]&&!lampes.test(q.id))L.push(q);M.set(B,L)}return L}
 const image9=(c,U,k,t)=>{const q=c[k];if(!q)return;U[k].value=q;if(q.matrixAutoUpdate===true)q.updateMatrix();U[t].value.copy(q.matrix)}
 const rafraichir=(m,U,s,q)=>{
  if(s&&m.fog===true&&s.fog){const f=s.fog;if(brume&&U.fogColor!==brume)U.fogColor.value.copy(brume.value);if(f.isFog){U.fogNear.value=f.near;U.fogFar.value=f.far}else if(f.isFogExp2)U.fogDensity.value=f.density}
  if(m.isShaderMaterial)return
  U.opacity.value=m.opacity;if(m.color)U.diffuse.value.copy(m.color);if(m.emissive)U.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);image9(m,U,'map','mapTransform');image9(m,U,'alphaMap','alphaMapTransform');image9(m,U,'emissiveMap','emissiveMapTransform');if(m.alphaTest>0)U.alphaTest.value=m.alphaTest
  if(m.bumpMap){image9(m,U,'bumpMap','bumpMapTransform');U.bumpScale.value=m.side===T.BackSide?-m.bumpScale:m.bumpScale}
  const e=q.envMap;if(e){U.envMap.value=e;U.flipEnvMap.value=e.isCubeTexture&&e.isRenderTargetTexture===false?-1:1;U.reflectivity.value=m.reflectivity;U.ior.value=m.ior;U.refractionRatio.value=m.refractionRatio}
  if(m.isMeshPhongMaterial){U.specular.value.copy(m.specular);U.shininess.value=max(m.shininess,1e-4)}}
 const simple=m=>(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial||m.isMeshDepthMaterial||m.isShaderMaterial&&!m.isRawShaderMaterial&&!m.uniformsGroups?.length)&&!m.wireframe&&!m.lightMap&&!m.aoMap&&!m.normalMap&&!m.displacementMap&&!m.specularMap&&!m.gradientMap&&m.onBeforeRender===rienM
 let passe=0,pf=-1,pc=null,pt=null,a0=0,a1=0,a2=0,a3=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,lumieres=-1,brume=null,courant=null,ctx=0
 const situer=c=>{const f=R.info.render.frame,e=c.matrixWorldInverse.elements,p=c.projectionMatrix.elements,t=R.getRenderTarget()
  if(f===pf&&c===pc&&t===pt&&e[12]===a0&&e[13]===a1&&e[14]===a2&&e[0]===a3&&p[0]===b0&&p[5]===b1&&p[12]===b2&&p[13]===b3&&p[8]===b4&&p[9]===b5)return
  pf=f;pc=c;pt=t;a0=e[12];a1=e[13];a2=e[14];a3=e[0];b0=p[0];b1=p[5];b2=p[12];b3=p[13];b4=p[8];b5=p[9];passe++;lumieres=-1;brume=null;courant=null
  ctx=t===null?0:t.isXRRenderTarget===true?t.texture.colorSpace===R.outputColorSpace?0:2:1}
 const memes=(r,g)=>{const A=r.A,G=g.attributes;for(let i=0;i<A.length;i+=2)if(G[A[i]]!==A[i+1])return false;return true}
 const cherche=(g,m,k)=>{const L=g.rail14;if(L===undefined)return null;for(let i=0;i<L.length;i++){const r=L[i];if(r.m===m&&r.k===k)return r}return null}
 const vaut=(r,s,g,m,o)=>{const q=r.q,I=g.index
  return r.e===epoque&&r.v===m.version&&q.__version===m.version&&props.get(m)===q&&q.uniforms===r.U&&q.currentProgram===r.P&&r.expo===R.toneMapping&&(!q.needsLights||q.lightsStateVersion===lumieres)&&(m.fog!==true||r.fog===(s?s.fog:null)&&(!r.fog||brume!==null))&&(m.envMap||null)===r.env&&I===r.I&&(I===null||I.version===r.iv)&&(!o.isInstancedMesh||o.instanceMatrix===r.im&&o.instanceColor===r.ic)&&m.uniformsNeedUpdate!==true&&memes(r,g)}
 const noter=(r,s,g,m,o,k)=>{const q=props.get(m),P=q.currentProgram;if(!P||selon3===null)return
  if(q.needsLights)lumieres=q.lightsStateVersion;if(s?.fog&&m.fog===true&&q.uniforms.fogColor)brume=q.uniforms.fogColor
  m.prog14=P.id;const F=ficheP(P);F.passe=passe;F.U=q.uniforms;F.recoit=o.receiveShadow;F.neuf=true;if(F.trop)return
  if(!r){const L=g.rail14||(g.rail14=[],g.addEventListener('dispose',jeter),g.rail14);if(L.length>7)L.shift();L.push(r={m,k})}
  const A=[];for(const n in g.attributes)A.push(n,g.attributes[n])
  const I=g.index;Object.assign(r,{e:epoque,q,U:q.uniforms,P,F,v:m.version,vao:selon3,A,I,iv:I?I.version:0,t:I?I.isGLBufferAttribute?I.type:I.array instanceof Uint32Array?5125:I.array instanceof Uint16Array?5123:5121:0,pas:I?I.isGLBufferAttribute?I.elementSize:I.array.BYTES_PER_ELEMENT:0,im:o.instanceMatrix,ic:o.instanceColor,fog:s?s.fog:null,env:m.envMap||null,expo:R.toneMapping})}
 const jeter=e=>{e.target.rail14=[]}
 const envoyer=(L,U)=>{for(let i=0;i<L.length;i++){const q=L[i];q.setValue(gl,U[q.id].value,faux)}}
 const brancher=(I,U)=>{for(let i=0;i<I.length;i+=2){const q=I[i];prise=I[i+1];q.setValue(gl,U[q.id].value,faux)}}
 R.renderBufferDirect=function(c,s,g,m,o,gr){
  if(!O.on||!O.partout&&!O.ville){if(leger)rendreMain();lentement.call(R,c,s,g,m,o,gr);return}
  if(!(o.isMesh||o.isPoints)||o.onBeforeRender!==rien||g.morphAttributes.position||R.localClippingEnabled||!simple(m)){rendreMain();O.lent++;O.dire?.(o,m,'à part');parTrois(c,s,g,m,o,gr);return}
  situer(c);const k=ctx|(o.isInstancedMesh?o.instanceColor!==null?12:4:0)|(o.isSkinnedMesh?16:0)|(o.isPoints?32:0),r=cherche(g,m,k)
  if(r===null||!faux||!vaut(r,s,g,m,o)){rendreMain();O.lent++;O.dire?.(o,m,r===null?'première fois':!faux?'sans outil':r.v!==m.version?'matière retouchée':r.q.needsLights&&r.q.lightsStateVersion!==lumieres?'lampes à lire':r.fog&&!brume?'brume à lire':r.I!==g.index||r.I&&r.I.version!==r.iv?'triangles':!memes(r,g)?'sommets':r.e!==epoque||props.get(m)!==r.q||r.q.uniforms!==r.U?'tiroirs':'autre');parTrois(c,s,g,m,o,gr);if(!patience28.tenu)noter(r,s,g,m,o,k);return}
  O.vite++;leger=true
  const F=r.F,U=r.U,q=r.q;let brancheTout=etat.useProgram(F.p)||courant!==F
  if(F.passe!==passe){
   F.passe=passe;F.pm?.setValue(gl,c.projectionMatrix);F.vm?.setValue(gl,c.matrixWorldInverse);F.cp?.setValue(gl,V9.setFromMatrixPosition(c.matrixWorld));F.ortho?.setValue(gl,c.isOrthographicCamera===true);F.expo?.setValue(gl,R.toneMappingExposure)
   rafraichir(m,U,s,q);envoyer(liste(F,U).N,U);F.U=U;brancheTout=true;F.recoit=undefined}
  else if(F.U!==U){rafraichir(m,U,s,q);envoyer(ecart(F,F.U,U),U);F.U=U;brancheTout=true}
  if(brancheTout||F.neuf){F.neuf=false;brancher(liste(F,U).I,U)}
  courant=F
  if(F.recoit!==o.receiveShadow){F.recoit=q.receiveShadow=o.receiveShadow;F.rs?.setValue(gl,o.receiveShadow)}
  if(o.isSkinnedMesh){F.bm?.setValue(gl,o.bindMatrix);F.bi?.setValue(gl,o.bindMatrixInverse);const S=o.skeleton;if(S&&F.bt){if(S.boneTexture===null)S.computeBoneTexture();prise=F.prises.get(F.bt);F.bt.setValue(gl,S.boneTexture,faux)}}
  F.mv?.setValue(gl,o.modelViewMatrix);F.nm?.setValue(gl,o.normalMatrix);F.mm?.setValue(gl,o.matrixWorld)
  etat.setMaterial(m,o.isMesh&&o.matrixWorld.determinant()<0)
  if(vrai!==r.vao){lier.call(gl,r.vao);vrai=r.vao}
  const D=g.drawRange,I=r.I;let d=D.start,f=D.start+D.count;if(gr){d=max(d,gr.start);f=min(f,gr.start+gr.count)}const plein=I?I.count:g.attributes.position.count;d=max(d,0);f=min(f,plein);const n=f-d;if(!(n>0))return
  const mode=o.isPoints?0:4,x=o.isInstancedMesh?o.count:g.isInstancedBufferGeometry?min(g.instanceCount,g._maxInstanceCount??Infinity):0
  if(o.isInstancedMesh||g.isInstancedBufferGeometry){if(!(x>0))return;I?gl.drawElementsInstanced(mode,n,r.t,d*r.pas,x):gl.drawArraysInstanced(mode,d,n,x);R.info.update(n,mode,x)}
  else{I?gl.drawElements(mode,n,r.t,d*r.pas):gl.drawArrays(mode,d,n);R.info.update(n,mode,1)}}
 let veille=0;const refus=()=>{let n=0;for(let i=0;i<8&&!gl.isContextLost();i++){const e=gl.getError();if(!e)break;if(e!==37442)n=e}return n}
 const rendre=R.render;R.render=function(s,c){try{return rendre.call(R,s,c)}finally{rendreMain();if(O.on&&O.vite&&veille<600){veille++;if(veille===1)refus();else if(veille===90||veille===600){O.refus=refus();if(O.refus)O.on=false}}}}
 O.rendreMain=rendreMain
 O.purger=()=>{if(!veille){veille=1;refus()}}
}
//@@ degrossir.js
'use strict'
const rabot14=(()=>{
 const NQ=11,sqrt=Math.sqrt,abs=Math.abs,max=Math.max,min=Math.min
 let libre=null,place=[0,0]
 const plein=q=>{if(!q.isInterleavedBufferAttribute)return q.array;const A=new Float32Array(q.count*q.itemSize);for(let i=0;i<q.count;i++)for(let k=0;k<q.itemSize;k++)A[i*q.itemSize+k]=q.array[i*q.data.stride+q.offset+k];return A}
 function* prendre(geo,formes,traits,autre){const E=libre||{fonds:{}};libre=null
  const n=E.n=geo.attributes.position.count,X=E.X=[plein(geo.attributes.position),...formes],I0=E.I0=geo.index?.array||null,m0=E.m0=I0?I0.length:n,N0=max(n,place[0]),M0=max(m0,place[1]);E.nf=X.length;E.bits=X.map(A=>new Int32Array(A.buffer,A.byteOffset,n*3));E.m=E.ne=0;E.heure=1;E.DV=[]
  const L=[],W=[];for(const [A,l,p] of traits)for(let k=0;k<l;k++)if(p[k]!==0){L.push([A,l,k]);W.push(p[k])}E.colonnes=L;E.l=L.length;E.W=Float64Array.from(W);E.autre=autre;E.nuance=!!(traits.length||autre);E.taille=1<<Math.ceil(Math.log2(n*2+2));E.cases=1<<Math.ceil(Math.log2(m0*1.4+2))
  const court=L.every(([A])=>A instanceof Float32Array||A.BYTES_PER_ELEMENT<3),petit=Int32Array,grand=Float64Array
  let neuf=0;for(const [noms,N,C] of [['table ta',max(E.taille,E.cases),petit],['point',N0,petit],['suite',N0,petit],['I',M0,petit],['P',M0,petit],['NO cher',M0,grand],['N2',M0/3,grand],['DE ea',M0,petit],['A9 eb',M0,petit],['CO ev',M0,petit],['coins',M0,petit],['rang',M0,petit],['cout',M0,Float32Array],['prix',M0,Float32Array],['juge',M0,petit],['refus',M0,petit],
   ['tete',N0+1,petit],['ou pere',N0+1,petit],['vers',N0,petit],['va',N0,petit],['mue',N0,petit],['dette',N0,Float32Array],['pris',N0,Uint8Array],['servis garde',N0,Uint8Array],['T',n*L.length,court?Float32Array:grand],['casiers',4098,petit],...X.flatMap((A,f)=>[['q'+f,N0*NQ,grand],['soi'+f,N0,grand]])]){
   const k=noms.split(' ')[0];let A=E.fonds[k];if(!A||A.length<N||!(A instanceof C)){A=E.fonds[k]=new C(Math.ceil(N*1.1));neuf+=A.byteLength}for(const q of noms.split(' '))E[q]=A;if(neuf>4e5){neuf=0;yield}}
  E.Q=X.map((A,f)=>E['q'+f]);E.soi=X.map((A,f)=>E['soi'+f]);E.chiffres=new Int32Array(E.cout.buffer)
  if(!(E.fonds.meme?.length>=n)){const A=E.fonds.meme=new Int32Array(E.vers.length);for(let v=0;v<A.length;v++)A[v]=v}E.meme=E.fonds.meme.subarray(0,n);return E}
 const rendre=E=>{E.X=E.bits=E.I0=E.colonnes=E.autre=null;libre=E}
 const prevoir=(n,m)=>{place=[n,m]},vider=()=>{libre=null;place=[0,0]}
 const points=(E,v0,v1)=>{const {bits,point,suite,table}=E,nf=bits.length,masque=E.taille-1;if(!v0)table.fill(-1,0,E.taille)
  for(let v=v0;v<v1;v++){let h=0;for(let f=0;f<nf;f++){const B=bits[f];for(let k=0;k<3;k++)h=Math.imul(h^B[v*3+k],0x5bd1e995)^h>>>13}h=(h^h>>>15)&masque
   for(;;){const q=table[h];if(q<0){table[h]=v;point[v]=v;suite[v]=v;break}let meme=true;for(let f=0;f<nf&&meme;f++){const B=bits[f];if(B[v*3]!==B[q*3]||B[v*3+1]!==B[q*3+1]||B[v*3+2]!==B[q*3+2])meme=false}if(meme){point[v]=q;suite[v]=suite[q];suite[q]=v;break}h=h+1&masque}}}
 const colonne=(E,v0,v1,c)=>{const [A,l,k]=E.colonnes[c],T=E.T,L=E.l;for(let v=v0,i=v0*l+k,o=v0*L+c;v<v1;v++,i+=l,o+=L)T[o]=A[i]}
 const facettes=(E,k0,k1)=>{const {I0,point,I,P}=E;let m=E.m;for(let k=k0;k<k1;k+=3){const a=I0?I0[k]:k,b=I0?I0[k+1]:k+1,c=I0?I0[k+2]:k+2,p=point[a],q=point[b],r=point[c];if(p!==q&&q!==r&&p!==r){I[m]=a;I[m+1]=b;I[m+2]=c;P[m]=p;P[m+1]=q;P[m+2]=r;m+=3}}E.m=m}
 const sens=(E,k0,k1)=>{const {P,NO,N2}=E,A=E.X[0];for(let k=k0;k<k1;k+=3){const a=P[k]*3,b=P[k+1]*3,c=P[k+2]*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;NO[k]=x;NO[k+1]=y;NO[k+2]=z;N2[k/3]=x*x+y*y+z*z}}
 const aretes=(E,k0,k1)=>{const {P,NO,N2,ta,ea,eb,ev}=E,masque=E.cases-1;let ne=E.ne
  for(let k=k0;k<k1;k+=3)for(let e=0;e<3;e++){const p=P[k+e],q=P[e===2?k:k+e+1],a=p<q?p:q,b=p<q?q:p;let h=Math.imul(a,0x9e3779b1)^Math.imul(b,0x85ebca6b);h=(h^h>>>15)&masque
   for(;;){const i=ta[h]-1;if(i<0){ta[h]=ne+1;ea[ne]=a;eb[ne]=b;ev[ne++]=k*4+e;break}
    if(ea[i]===a&&eb[i]===b){const la=ev[i];let v=-1;if(la>=0){const j=(la>>2);if(NO[k]*NO[j]+NO[k+1]*NO[j+1]+NO[k+2]*NO[j+2]<-.9*sqrt(N2[k/3]*N2[j/3]))v=-2-la}ev[i]=v;break}
    h=h+1&masque}}
  E.ne=ne}
 const plan=(q,o,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,w)=>{q[o]+=p0;q[o+1]+=p1;q[o+2]+=p2;q[o+3]+=p3;q[o+4]+=p4;q[o+5]+=p5;q[o+6]+=p6;q[o+7]+=p7;q[o+8]+=p8;q[o+9]+=p9;q[o+10]+=w}
 const plans=(E,k0,k1,f)=>{const {P,NO,N2}=E,A=E.X[f],q=E.Q[f]
  for(let k=k0;k<k1;k+=3){const pa=P[k],pb=P[k+1],pc=P[k+2],a=pa*3;let x,y,z,l
   if(f){const b=pb*3,c=pc*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2];x=uy*vz-uz*vy;y=uz*vx-ux*vz;z=ux*vy-uy*vx;l=sqrt(x*x+y*y+z*z)}else{x=NO[k];y=NO[k+1];z=NO[k+2];l=sqrt(N2[k/3])}
   if(l<1e-14)continue;x/=l;y/=l;z/=l;const d=-(x*A[a]+y*A[a+1]+z*A[a+2]),p0=l*x*x,p1=l*x*y,p2=l*x*z,p3=l*x*d,p4=l*y*y,p5=l*y*z,p6=l*y*d,p7=l*z*z,p8=l*z*d,p9=l*d*d
   plan(q,pa*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,l);plan(q,pb*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,l);plan(q,pc*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,l)}}
 const bordures=(E,i0,i1,f,bords)=>{const {P,ev}=E,A=E.X[f],q=E.Q[f]
  for(let i=i0;i<i1;i++){const s=ev[i];if(s===-1)continue;const s1=s<0?-2-s:s,k=s1>>2,e=s1&3,pa=P[k+e],pb=P[k+(e+1)%3],a=pa*3,b=pb*3,c=P[k+(e+2)%3]*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2],L=ux*ux+uy*uy+uz*uz;if(L<1e-14)continue
   const t=(ux*vx+uy*vy+uz*vz)/L;let x=vx-t*ux,y=vy-t*uy,z=vz-t*uz;const l=sqrt(x*x+y*y+z*z);if(l<1e-9)continue;x/=l;y/=l;z/=l;const d=-(x*A[a]+y*A[a+1]+z*A[a+2]),w=L*bords,p0=w*x*x,p1=w*x*y,p2=w*x*z,p3=w*x*d,p4=w*y*y,p5=w*y*z,p6=w*y*d,p7=w*z*z,p8=w*z*d,p9=w*d*d
   plan(q,pa*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,w);plan(q,pb*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,w)}}
 const juger=(q,o,x,y,z)=>x*(q[o]*x+2*(q[o+1]*y+q[o+2]*z+q[o+3]))+y*(q[o+4]*y+2*(q[o+5]*z+q[o+6]))+z*(q[o+7]*z+2*q[o+8])+q[o+9]
 const chezSoi=(E,p0,p1,f)=>{const A=E.X[f],q=E.Q[f],soi=E.soi[f];for(let p=p0;p<p1;p++)soi[p]=juger(q,p*NQ,A[p*3],A[p*3+1],A[p*3+2])}
 const ouvrir=(E,i0,i1)=>{E.ta.fill(0,i0,i1);E.ne=0},vierge=(E,p0,p1,f)=>{E.Q[f].fill(0,p0*NQ,p1*NQ)},oublier=(E,k0,k1)=>{if(!k0){E.dette.fill(0,0,E.n);E.mue.fill(1,0,E.n)}E.juge.fill(0,k0,k1);E.refus.fill(0,k0,k1)}
 const compter=(E,k0,k1)=>{const {P,I,tete,servis}=E;for(let k=k0;k<k1;k++){tete[P[k]+1]++;servis[I[k]]=1}}
 const cumuler=(E,i0,i1)=>{const {tete,ou}=E;let s=tete[i0];for(let i=i0;i<i1;i++){ou[i]=s;s+=tete[i+1];tete[i+1]=s}}
 const ranger=(E,k0,k1)=>{const {P,ou,coins}=E;for(let k=k0;k<k1;k+=3){coins[ou[P[k]]++]=k*4;coins[ou[P[k+1]]++]=k*4+1;coins[ou[P[k+2]]++]=k*4+2}}
 const couts=(E,k0,k1)=>{const {P,tete,coins,X,Q,soi,DE,A9,CO,cout,nf,mue,juge,prix,refus,heure}=E,A0=X[0],q0=Q[0],s0=soi[0];let nc=E.nc
  for(let k=k0;k<k1;k+=3)for(let e=0;e<3;e++){const n9=k+e,a=P[n9],b=P[e===2?k:n9+1],su=juge[n9],de=su>>2;let sens=su&3
   if(de<mue[a]||de<mue[b]){let u=0,v=0,neuf=0
    if(a>b)for(let i=tete[b],i1=tete[b+1];i<i1;i++){const c=coins[i],r=c&3,j=c>>2;if(P[r===2?j:j+r+1]===a){neuf=2;break}}
    if(neuf===0){const oa=a*NQ,ob=b*NQ;let w=q0[oa+10]+q0[ob+10]||1,s=abs(juger(q0,oa,A0[b*3],A0[b*3+1],A0[b*3+2])+s0[b])/w;u=s>0?s:0;s=abs(juger(q0,ob,A0[a*3],A0[a*3+1],A0[a*3+2])+s0[a])/w;v=s>0?s:0
     for(let f=1;f<nf;f++){const q=Q[f],A=X[f],S=soi[f];w=q[oa+10]+q[ob+10]||1;s=abs(juger(q,oa,A[b*3],A[b*3+1],A[b*3+2])+S[b])/w;if(s>u)u=s;s=abs(juger(q,ob,A[a*3],A[a*3+1],A[a*3+2])+S[a])/w;if(s>v)v=s}
     if(u<=v)prix[n9]=u;else{neuf=1;prix[n9]=v}}
    if(neuf!==sens)refus[n9]=0;sens=neuf;juge[n9]=heure*4+neuf}
   if(sens===2)continue;if(sens===0){DE[nc]=a;A9[nc]=b}else{DE[nc]=b;A9[nc]=a}CO[nc]=n9;cout[nc++]=prix[n9]}
  E.nc=nc}
 const trier=(E,i0,i1)=>{const {casiers,chiffres}=E;for(let i=i0;i<i1;i++)casiers[(chiffres[i]>>>19)+1]++}
 const classer=(E,i0,i1)=>{const {casiers,chiffres,rang}=E;for(let i=i0;i<i1;i++)rang[casiers[chiffres[i]>>>19]++]=i}
 const teinte=(T,L,W,autre,v,w)=>{let s=autre===null?0:autre(v,w);v*=L;w*=L;for(let k=0;k<L;k++){const d=(T[v+k]-T[w+k])*W[k];s+=d*d}return s}
 const jumeau=(E,v,a,b)=>{const {tete,coins,I,P,suite,T,W,l,autre}=E;let best=-1,B=1e18
  for(let i=tete[a],i1=tete[a+1];i<i1;i++){const c=coins[i],e=c&3,k=c>>2;if(I[k+e]!==v)continue;const x=e===2?k:k+e+1,y=e===0?k+2:k+e-1,j=P[x]===b?x:P[y]===b?y:-1;if(j<0)continue;const s=teinte(T,l,W,autre,v,I[j])*.25;if(s<B){B=s;best=I[j]}}
  if(best<0){let w=b;do{const s=teinte(T,l,W,autre,v,w);if(s<B){B=s;best=w}w=suite[w]}while(w!==b)}return best}
 const perte=(E,v,w,a,b)=>{const {tete,coins,I,P,vers,va,T,W,l,autre}=E,A=E.X[0],bx=A[b*3],by=A[b*3+1],bz=A[b*3+2],gx=A[a*3]-bx,gy=A[a*3+1]-by,gz=A[a*3+2]-bz;let best=-9,x1=0,x2=0,p9=-1,q9=-1
  for(let j=tete[a],j1=tete[a+1];j<j1;j++){const c=coins[j],e=c&3,k=c>>2;if(I[k+e]!==v)continue;const x=e===2?k:k+e+1,y=e===0?k+2:k+e-1,p=va[P[x]],q=va[P[y]];if(p===b||q===b||p===q)continue
   const ex=A[p*3]-bx,ey=A[p*3+1]-by,ez=A[p*3+2]-bz,fx=A[q*3]-bx,fy=A[q*3+1]-by,fz=A[q*3+2]-bz,ee=ex*ex+ey*ey+ez*ez,ef=ex*fx+ey*fy+ez*fz,ff=fx*fx+fy*fy+fz*fz,D9=ee*ff-ef*ef;if(D9<1e-18)continue
   const ge=gx*ex+gy*ey+gz*ez,gf=gx*fx+gy*fy+gz*fz,m1=(ff*ge-ef*gf)/D9,m2=(ee*gf-ef*ge)/D9,dans=min(m1,m2,1-m1-m2);if(dans>best){best=dans;x1=m1;x2=m2;p9=vers[I[x]];q9=vers[I[y]]}}
  let s=autre===null?0:autre(v,w)*.36;const V9=v*l,W9=w*l;if(p9<0||best<-.4){for(let k=0;k<l;k++){const d=(T[V9+k]-T[W9+k])*W[k]*.6;s+=d*d}return sqrt(s)}
  x1=max(0,x1);x2=max(0,x2);let x0=max(0,1-x1-x2);const t=x0+x1+x2;x0/=t;x1/=t;x2/=t;const p=p9*l,q=q9*l;for(let k=0;k<l;k++){const d=(T[V9+k]-x0*T[W9+k]-x1*T[p+k]-x2*T[q+k])*W[k];s+=d*d}return sqrt(s)}
 const fondre=(E,permis,assez)=>{const {P,tete,coins,X,Q,soi,DE,A9,CO,cout,rang,vers,va,pris,servis,suite,dette,DV,nf,nuance,nc,faut,seuil,mue,refus,cher:cher9,debut}=E,X0=X[0];let i=E.i,ote=E.ote,faits=E.faits,heure=E.heure,peine=0,fini=false
  for(;;i++){if(i>=nc||ote>=faut){fini=true;break}if(peine>assez)break;const c=rang[i];if(cout[c]>seuil){fini=true;break}const a=DE[c],b=A9[c];peine++;if(pris[a]||pris[b])continue
   const n9c=CO[c];if(refus[n9c]>=mue[a]&&cher9[n9c]>permis)continue
   let net=true,n9=0;const j0=tete[a],j1=tete[a+1];peine+=j1-j0;for(let j=j0;j<j1&&net;j++){const c=coins[j],e=c&3,k=c>>2,p=va[P[e===2?k:k+e+1]],q=va[P[e===0?k+2:k+e-1]];if(p===b||q===b){n9++;continue}if(p===q||p===a||q===a)continue
    for(let f=0;f<nf&&net;f++){const A=f?X[f]:X0,px=A[p*3],py=A[p*3+1],pz=A[p*3+2],ex=A[q*3]-px,ey=A[q*3+1]-py,ez=A[q*3+2]-pz,ax=A[a*3]-px,ay=A[a*3+1]-py,az=A[a*3+2]-pz,bx=A[b*3]-px,by=A[b*3+1]-py,bz=A[b*3+2]-pz,x=ey*az-ez*ay,y=ez*ax-ex*az,z=ex*ay-ey*ax,X9=ey*bz-ez*by,Y9=ez*bx-ex*bz,Z9=ex*by-ey*bx,d=x*X9+y*Y9+z*Z9;if(d<.2*sqrt((x*x+y*y+z*z)*(X9*X9+Y9*Y9+Z9*Z9)))net=false}}
   if(!net){refus[n9c]=mue[a]<=debut?heure:0;cher9[n9c]=Infinity;continue}
   let v=a,cher=0,nd=0;do{if(servis[v]){const w=jumeau(E,v,a,b);if(nuance)cher=max(cher,perte(E,v,w,a,b));DV[nd]=v;DV[nd+1]=w;nd+=2;peine+=2*(j1-j0)}v=suite[v]}while(v!==a);if(cher){cher+=dette[a]*.7;if(cher>permis){refus[n9c]=mue[a]<=debut?heure:0;cher9[n9c]=cher;continue}}
   if(nuance)dette[b]=max(dette[b],cher,dette[a]*.7)
   for(let j=0;j<nd;j+=2)vers[DV[j]]=DV[j+1];heure++;mue[b]=heure;for(let j=j0;j<j1;j++){const c=coins[j],e=c&3,k=c>>2;mue[va[P[e===2?k:k+e+1]]]=heure;mue[va[P[e===0?k+2:k+e-1]]]=heure}
   va[a]=b;pris[a]=pris[b]=1;faits++;ote+=max(1,n9);for(let f=0;f<nf;f++){const q=Q[f],A=X[f],oa=a*NQ,ob=b*NQ;for(let k=0;k<NQ;k++)q[ob+k]+=q[oa+k];soi[f][b]=juger(q,ob,A[b*3],A[b*3+1],A[b*3+2])}}
  E.i=i;E.ote=ote;E.faits=faits;E.heure=heure;return fini}
 const suivre=(E,k,o)=>{const {juge,prix,refus,cher}=E;for(let e=0;e<3;e++){juge[o+e]=juge[k+e];prix[o+e]=prix[k+e];refus[o+e]=refus[k+e];cher[o+e]=cher[k+e]}}
 const reecrire=(E,k0,k1)=>{const {I,P,vers,va}=E;let o=E.o;for(let k=k0;k<k1;k+=3){const p=va[P[k]],q=va[P[k+1]],r=va[P[k+2]];if(p!==q&&q!==r&&p!==r){const a=vers[I[k]],b=vers[I[k+1]],c=vers[I[k+2]];I[o]=a;I[o+1]=b;I[o+2]=c;P[o]=p;P[o+1]=q;P[o+2]=r;if(o!==k)suivre(E,k,o);o+=3}}E.o=o}
 const chef=(pere,i)=>{while(pere[i]!==i){pere[i]=pere[pere[i]];i=pere[i]}return i}
 const lier=(E,k0,k1)=>{const {P,pere}=E;for(let k=k0;k<k1;k+=3){const a=chef(pere,P[k]);pere[chef(pere,P[k+1])]=a;pere[chef(pere,P[k+2])]=chef(pere,a)}}
 const emboiter=(E,k0,k1)=>{const {P,pere,garde,boite,vers}=E,A=E.X[0];for(let k=k0;k<k1;k++){const p=P[k]*3,c=chef(pere,P[k]);if(!garde[c]){garde[c]=1;vers[c]=boite.length/6;boite.push(1e9,1e9,1e9,-1e9,-1e9,-1e9)}const o=vers[c]*6;for(let r=0;r<3;r++){const w=A[p+r];if(w<boite[o+r])boite[o+r]=w;if(w>boite[o+r+3])boite[o+r+3]=w}}}
 const mesurer=(E,p0,p1,permis)=>{const {garde,boite,vers}=E;for(let c=p0;c<p1;c++)if(garde[c]){const o=vers[c]*6,x=boite[o+3]-boite[o],y=boite[o+4]-boite[o+1],z=boite[o+5]-boite[o+2],grand=max(x,y,z),moyen=max(min(x,y),min(max(x,y),z));garde[c]=grand>1.5*permis&&moyen>.5*permis?2:1}}
 const garder=(E,k0,k1)=>{const {I,P,pere,garde}=E;let o=E.o;for(let k=k0;k<k1;k+=3)if(garde[chef(pere,P[k])]===2){I[o]=I[k];I[o+1]=I[k+1];I[o+2]=I[k+2];P[o]=P[k];P[o+1]=P[k+1];P[o+2]=P[k+2];if(o!==k)suivre(E,k,o);o+=3}E.o=o}
 return {prendre,rendre,prevoir,vider,points,colonne,facettes,sens,ouvrir,aretes,vierge,plans,bordures,chezSoi,oublier,compter,cumuler,ranger,couts,trier,classer,fondre,reecrire,lier,emboiter,mesurer,garder}
})()
function* degrossir14(geo,paliers,{formes=[],traits=[],autre=null,bords=10}={}){
 const r=rabot14,E=yield* r.prendre(geo,formes,traits,autre),{n,m0,nf}=E,sorties=[]
 const elan={},allure=(nom,c)=>{const q=elan[nom]||c>>4;elan[nom]=Math.min(c,q*2);return q},tranches=function*(nom,N,c,...o){for(let i=0;i<N;){const j=Math.min(N,i+allure(nom,c));r[nom](E,i,j,...o);i=j;yield}}
 try{
  yield* tranches('points',n,2048);for(let c=0;c<E.l;c++)yield* tranches('colonne',n,16384,c);yield* tranches('facettes',m0,12288);let m=E.m
  yield* tranches('sens',m,6144);yield* tranches('ouvrir',E.cases,65536);yield* tranches('aretes',m,3072)
  for(let f=0;f<nf;f++){yield* tranches('vierge',n,6144,f);yield* tranches('plans',m,3072,f);yield* tranches('bordures',E.ne,4096,f,bords);yield* tranches('chezSoi',n,8192,f)}
  yield* tranches('oublier',m,32768)
  for(const [but,permis] of paliers){const E2=permis*permis
   for(let tour=0;tour<40&&m/3>but;tour++){
    E.tete.fill(0,0,n+1);E.servis.fill(0,0,n);yield* tranches('compter',m,12288);yield* tranches('cumuler',n,16384);yield* tranches('ranger',m,12288)
    E.nc=0;yield* tranches('couts',m,3072);const nc=E.nc
    E.casiers.fill(0,0,4098);yield* tranches('trier',nc,16384);for(let i=0;i<4097;i++)E.casiers[i+1]+=E.casiers[i];yield* tranches('classer',nc,16384)
    const faut=E.faut=m/3-but;E.seuil=nc?Math.min(E2,Math.max(1e-12,E.cout[E.rang[Math.min(nc-1,faut>>1)]]*1.6)):0;E.vers.set(E.meme);E.va.set(E.meme);E.pris.fill(0,0,n);E.i=E.ote=E.faits=0;E.debut=E.heure
    while(!r.fondre(E,permis,allure('fondre',2048)))yield
    if(!E.faits)break;E.o=0;yield;yield* tranches('reecrire',m,6144);m=E.o}
   E.pere.set(E.meme);E.garde.fill(0,0,n);E.boite=[];yield* tranches('lier',m,6144);yield* tranches('emboiter',m,6144);yield* tranches('mesurer',n,8192,permis);E.o=0;yield* tranches('garder',m,6144);m=E.o
   const L=n>65535?new Uint32Array(m):new Uint16Array(m);L.set(E.I.subarray(0,m));sorties.push(L);yield}
 }finally{r.rendre(E)}
 return sorties}
const ombreCourte=(o,court,bout=null)=>{const g=o.geometry;let q=g.userData.ombre14
 if(!q){const n=g.index.count;if(bout)q={n,d:bout[0],m:bout[1]};else{const A=g.index.array,B=new A.constructor(n+court.length);B.set(A);B.set(court,n);g.setIndex(new T.BufferAttribute(B,1));q={n,d:n,m:court.length}}g.userData.ombre14=q;g.setDrawRange(0,n)}
 o.onBeforeShadow=()=>g.setDrawRange(q.d,q.m);o.onAfterShadow=()=>g.setDrawRange(0,q.n);return o}
//@@ auloin.js
'use strict'
const oeil14={f:new T.Frustum(),m:new T.Matrix4(),s:new T.Sphere(),x:0,y:0,z:0,
 lire(){camera.updateMatrixWorld();this.f.setFromProjectionMatrix(this.m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));const p=camera.position;this.x=p.x;this.y=p.y;this.z=p.z},
 voit(x,y,z,r){const s=this.s,D=hypot(x-this.x,z-this.z);s.center.set(x,y,z);s.radius=r+.06*D;return this.f.intersectsSphere(s)},
 loin(x,z){return hypot(x-this.x,z-this.z)},
 repos:(D,vu)=>!vu?.16:D<9?0:D<16?1/36:D<28?1/23:1/16}
const fins14={on:true,ecarts:[.0018,.0045,.011,.026],mini:2400,lots:new WeakMap(),file:[],faites:0,gagne:0,pour:()=>null,choisir:(m,D)=>m.geometry,prendre:m=>m.geometry,ombre:m=>m.geometry}
if(layered){
 const O=fins14,tol=()=>2*Math.tan((camera.fov||49)*PI/360)/max(400,R.domElement.height)
 const poids={normal:[.006,.006,.006,0],color:[.2,.2,.2,0],uv:[.05,.05],uv1:[.05,.05],uvw:[.004,.004,1],fx:[.06,.06],dye:[1,.06,.06,.06],lock:[.02,.02,.02,.02],et:[.3,.3,.02,.02],d2:[.1,.1,.1,0],d3:[.1,.1,.1,0],pl:[.03,.03,1,.03],aile:[1]}
 const bouge=/^(joint|skinIndex|skinWeight|position|tangent)$/
 const os14=g=>{const J=g.attributes.joint,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(J){const A=J.array;return (v,w)=>{v*=4;w*=4;let s=0;if(A[v]!==A[w]||A[v+2]!==A[w+2])s=.012;else s=.01*abs(A[v+1]-A[w+1]);return s*s}}
  if(!I||!W)return null;const n=I.itemSize,A=I.array,B=W.array,k9=W.normalized?1/(B instanceof Uint8Array?255:65535):1;return (v,w)=>{let s=0;for(let a=0;a<n;a++){const p=B[v*n+a];if(!p)continue;let q=0;for(let b=0;b<n;b++)if(A[w*n+b]===A[v*n+a])q+=B[w*n+b];s+=max(0,p-q)}s*=k9*.014;return s*s}}
 const traitsDe=g=>{const L=[];for(const k in g.attributes){const q=g.attributes[k];if(bouge.test(k)||q.isInstancedBufferAttribute||q.isInterleavedBufferAttribute)continue;const e=q.normalized?1/({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[q.array.constructor.name]||1):1,p=poids[k]||[.03,.03,.03,.03];L.push([q.array,q.itemSize,Array.from({length:q.itemSize},(_,i)=>(p[i]??0)*e)])}return L}
 const tenable=g=>g.index&&g.index.count>=O.mini*3&&g.drawRange.count===Infinity&&g.groups.length<2&&!Object.keys(g.morphAttributes).length&&g.attributes.position.usage===T.StaticDrawUsage&&!g.isInstancedBufferGeometry&&g.attributes.position.array instanceof Float32Array&&!g.attributes.position.isInterleavedBufferAttribute
 O.outils={tenable,traitsDe,os14,variante:(g,I)=>variante(g,I)}
 O.pour=g=>{let f=O.lots.get(g);if(f===undefined){if(!tenable(g)){O.lots.set(g,null);return null}O.lots.set(g,f={g,L:null,v:g.attributes.position.version,i:g.index,iv:g.index.version,t,demande:false,mort:false});return f}
  if(f&&(f.v!==g.attributes.position.version||f.i!==g.index||f.iv!==g.index.version)){f.mort=true;O.lots.set(g,null);return null}
  if(f&&!f.demande&&t-f.t>.8){demander(f);O.reprendre()}
  return f}
 const demander=f=>{f.demande=true;O.file.push(f)}
 const variante=(g,I)=>{const v=new T.BufferGeometry();for(const k in g.attributes)v.setAttribute(k,g.attributes[k]);v.setIndex(new T.BufferAttribute(I,1));if(!g.boundingSphere)g.computeBoundingSphere();v.boundingSphere=g.boundingSphere;v.boundingBox=g.boundingBox;v.userData.de14=g;return v}
 function* tailler(){let it=null;try{while(O.file.length){O.file.sort((p,q)=>(q.vu||0)-(p.vu||0));let n9=0,m9=0;for(const q of O.file)if(!q.mort){n9=max(n9,q.g.attributes.position.count);m9=max(m9,q.g.index.count)}rabot14.prevoir(n9,m9);const f=O.file.shift(),g=f.g;if(f.mort)continue
   it=degrossir14(g,O.ecarts.map(e=>[60,e]),{traits:traitsDe(g),autre:os14(g)});let r;while(!(r=it.next()).done&&!f.mort)yield souffle();if(!r.done)it.return();if(f.mort)continue
   let n=g.index.count;f.L=r.value.map(I=>{if(I.length>n*.86)return null;n=I.length;return variante(g,I)});O.faites++;yield souffle()}}finally{O.enCours=false;it?.return();rabot14.vider()}}
 let image=0,vue=-1,debut=0,mienne=0,depense=0,large=2,suite=null,gens=false,faites=''
 listeners.push(nom=>{if(nom==='draw'){image++;mienne+=(depense-mienne)*.05;depense=0;large=clamp(.7*pace.cible()-(pace.script-mienne),.25,2)}else if(nom==='round'&&!roam.active)O.suspendre();else if(nom==='town'&&roam.active)O.reprendre()})
 const souffle=()=>{if(paused||veiled||!roam.active)return;const h=performance.now();if(vue!==image){vue=image;debut=h;return}depense=h-debut;if(depense>=large)return 'attend'}
 O.suspendre=()=>{const i=aisance.travaux?.findIndex(o=>o.nom==='finesses')??-1;if(i>=0)suite=aisance.travaux.splice(i,1)[0].suite}
 O.reprendre=()=>{if(suite){const s=suite;suite=null;etaler(s,'finesses');return true}if(O.enCours||!O.file.length)return false;O.enCours=true;etaler(tailler(),'finesses');return true}
 O.devancer=()=>{const cle=town.children.length+'|'+world.children.length;if(cle!==faites){faites=cle;const voir=o=>{if(o.parent===town&&rooms[o.userData.q])return;const g=o.geometry;if(o.isMesh&&!o.isInstancedMesh&&g.index?.count>=O.mini*3&&!tas14.tient(o)){const f=O.pour(g);if(f&&!f.demande)demander(f)}for(const c of o.children)voir(c)};voir(land);for(const o of world.children)if(o===a.root||o.userData.vivant&&o!==b.root)voir(o)}return O.reprendre()}
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge||!aisance.naitre)return;const n0=aisance.naitre,l0=aisance.loge;aisance.naitre=()=>{const v=n0();gens=!v;return v};aisance.loge=()=>l0()||paused&&gens&&!aisance.file.length&&!roam.active&&O.devancer()})
 O.oublier=g=>{const f=O.lots.get(g);if(f){f.mort=true;f.L?.forEach(v=>v?.dispose())}O.lots.delete(g)}
 const PRES=3.4;let point=0;O.regler=()=>{point=tol()}
 O.choisir=(m,D,large=1)=>{const g=m.geometry;if(!g.index||g.index.count<O.mini*3)return g;const f=O.pour(g);if(!f)return g;f.vu=t;if(!f.L||D<PRES){m.userData.fin14=-1;return g}const e=D*point*large,E=O.ecarts;let k=-1;for(let i=0;i<4;i++)if(f.L[i]&&E[i]<=e*(m.userData.fin14>=i?1.08:1))k=i;m.userData.fin14=k;return k<0?g:f.L[k]}
 O.ombre=m=>{const f=O.lots.get(m.geometry.userData.de14||m.geometry);return f?.L&&(f.L[2]||f.L[1]||f.L[0])||m.geometry}
 const boule=new T.Sphere(),oeilLa=V(),envers14=new T.Matrix4()
 const cadres=new WeakMap(),cadre=g=>{let B=cadres.get(g);if(!B){const P=g.attributes.position.array;let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];if(x!==x||y!==y||z!==z)continue;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}cadres.set(g,B=new T.Box3(V(x0,y0,z0),V(x1,y1,z1)))}return B}
 const bord=(g,m)=>{const B=cadre(g);return max(.6,B.distanceToPoint(oeilLa.copy(camera.position).applyMatrix4(envers14.copy(m.matrixWorld).invert())))}
 O.prendre=m=>{const g=m.geometry;if(!g.index||g.index.count<O.mini*3)return g;const s=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);boule.copy(s).applyMatrix4(m.matrixWorld);const p=camera.position;return O.choisir(m,boule.radius>2.5?bord(g,m):max(.6,hypot(boule.center.x-p.x,boule.center.y-p.y,boule.center.z-p.z)-boule.radius*.7))}
}
const series14={lots:new Map(),n:0,recevoir:()=>false,commencer(){},finir(){}}
if(layered){
 const O=series14,noms=new WeakMap(),M=new T.Matrix4()
 const cle=m=>{const q=m.material;let k=noms.get(q);if(k===undefined){k=q.onBeforeCompile!==T.Material.prototype.onBeforeCompile||q.map?q.uuid:[q.opacity,q.type,q.color?.getHex(),q.emissive?.getHex(),q.specular?.getHex(),q.shininess,q.transparent,q.depthWrite,q.side,q.blending].join();noms.set(q,k)}return m.geometry.uuid+'|'+k+'|'+m.renderOrder+(m.receiveShadow?'o':'')}
 O.bonne=m=>m.isMesh&&!m.isSkinnedMesh&&!m.isInstancedMesh&&!Array.isArray(m.material)&&!m.children.length&&(m.geometry.type==='RingGeometry'||m.geometry.type==='CircleGeometry')&&!m.castShadow
 O.commencer=()=>{for(const S of O.lots.values())S.n=0}
 O.recevoir=m=>{const k=cle(m);let S=O.lots.get(k);if(!S){const g=new T.BufferGeometry(),q=m.material.clone(),im=new T.InstancedMesh(g.copy(m.geometry),q,16);im.name='serie14';im.frustumCulled=false;im.castShadow=false;im.receiveShadow=m.receiveShadow;im.renderOrder=m.renderOrder;im.matrixAutoUpdate=im.matrixWorldAutoUpdate=false;im.layers.enableAll();im.userData.serie14=true;O.lots.set(k,S={im,n:0,x:0,z:0,D:1e9})}
  if(S.n>=16||m.material.opacity!==S.im.material.opacity)return false
  const e=m.matrixWorld.elements,A=S.im.instanceMatrix.array,o=S.n*16;for(let i=0;i<16;i++)A[o+i]=e[i];const D=hypot(e[12]-camera.position.x,e[14]-camera.position.z);if(!S.n||D<S.D){S.D=D;S.x=e[12];S.z=e[14]}S.n++;return true}
 O.finir=L=>{for(const S of O.lots.values()){const im=S.im;im.count=S.n;if(!S.n)continue;const A=im.instanceMatrix.array;for(let i=0;i<S.n;i++){A[i*16+12]-=S.x;A[i*16+14]-=S.z}im.instanceMatrix.needsUpdate=true;im.matrixWorld.makeTranslation(S.x,0,S.z);L.push(im)}}
}
//@@ soute.js
'use strict'
const soute29={fil:null,dedans:new Map(),n:0,pris:0,plies:0,occupee:false,perdu:'',retour:null,sait:typeof Worker==='function'&&typeof CompressionStream==='function'&&typeof DecompressionStream==='function'&&typeof document!=='undefined'&&!!document.baseURI&&!R.software}
{
 const S=soute29,attente=new Map()
 const rater=mot=>{S.perdu=String(mot||'soute');S.sait=false;S.fil?.terminate?.();S.fil=null;for(const ok of [...attente.values()])ok(null);attente.clear()}
 const ouvrir=()=>{if(S.fil||!S.sait)return S.fil;try{
  const f=new Worker('soutier.js?v=70');f.onerror=e=>rater(e?.message||'fil');f.onmessage=e=>{const d=e.data,non=d.quoi==='non',c=d.k+(non?attente.has(d.k+'plie')?'plie':'rend':d.quoi),ok=attente.get(c);attente.delete(c);if(non)S.perdu=d.mot;ok?.(non?null:d)};S.fil=f
 }catch(e){S.sait=false}return S.fil}
 const demander=(d,envoi)=>new Promise(ok=>{attente.set(d.k+d.quoi,ok);S.fil.postMessage(d,envoi||[])})
 let essai=null;const eprouver=()=>essai??=(async()=>{if(!ouvrir())return false
  const A=Float32Array.from({length:3000},(_,i)=>i%7?sin(i)*40:-i),B=A.slice(),k='essai',r=await Promise.race([demander({k,quoi:'plie',tampon:B.buffer,pas:3},[B.buffer]).then(r=>r&&demander({k,quoi:'rend'})),new Promise(ok=>later(()=>ok(null),2e4))])
  const C=r&&new Float32Array(r.tampon);if(!C||C.length!==A.length||C.some((v,i)=>v!==A[i])){rater('essai');return false}return true})()
 S.descendre=async(o,cle='array',pas=1)=>{
  const A=o[cle];if(!S.sait||!A||A.BYTES_PER_ELEMENT!==4||A.byteOffset||A.byteLength!==A.buffer.byteLength||A.length<1e5||S.occupee)return false
  if(!await eprouver()||o[cle]!==A||S.occupee||relance13.perdue)return false
  const k=++S.n,octets=A.byteLength;S.dedans.set(k,{o,cle,Sorte:A.constructor});S.pris+=octets;o[cle]=new A.constructor(0)
  const r=await demander({k,quoi:'plie',tampon:A.buffer,pas},[A.buffer]);if(r)S.plies+=r.octets;return !!r}
 S.remonter=()=>S.retour??=(async()=>{
  if(!S.dedans.size){S.retour=null;return true}S.occupee=true;let entier=true
  await Promise.all([...S.dedans].map(async([k,{o,cle,Sorte}])=>{const r=S.fil?await demander({k,quoi:'rend'}):null;if(r){const A=new Sorte(r.tampon);o[cle]=A;S.pris-=A.byteLength}else entier=false;S.dedans.delete(k)}))
  if(!S.dedans.size)S.pris=S.plies=0;later(()=>{S.occupee=false;S.retour=null},0);return entier})()
}
//@@ maconnerie.js
'use strict'
const tas14={on:true,pret:false,vient:()=>false,plate:false,lots:[],enfants:null,dits:{},tient:()=>false,commun:()=>false,refaire:()=>{},pourOmbre:()=>[]}
if(layered&&typeof R.renderBufferDirect==='function'){
 let plusieurs=R.getContext().getExtension?.('WEBGL_multi_draw');R.domElement.addEventListener?.('webglcontextrestored',()=>{plusieurs=gl.getExtension('WEBGL_multi_draw')})
 const O=tas14,gl=R.getContext(),PAS=10,NB=10,NF=5,ROLES=[['position',3],['normal',3],['color',3],['uvw',3],['fx',2]]
 const seuils=[0,10.5,19,33,72],ecarts=[0,.0095,.0175,.031,.068]
 const tenus=new WeakMap(),clos=new WeakSet()
 O.tient=o=>tenus.has(o)
 const communs=new WeakSet();O.commun=o=>communs.has(o)
 const saison=o=>o.userData.part||o.userData.q,dedans9=new Set(['taverne','logis','chez','gradins','passants11'])
 const recevable=q=>q&&!dedans9.has(q)&&(!rooms[q]||q==='hotel'||q==='pont')
 const forme=(o,m)=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.material===m&&o.renderOrder===0&&o.receiveShadow&&!!o.geometry.index&&o.geometry.index.count>0&&!Object.keys(o.geometry.morphAttributes).length&&Object.keys(o.geometry.attributes).length===5&&ROLES.every(([k])=>o.geometry.attributes[k])
 const seuls=()=>{const S=new Set();for(const q of montres9)S.add(q.m);if(typeof maisonnee==='object'&&maisonnee?.mesh)S.add(maisonnee.mesh);if(typeof combles9==='object'&&combles9)S.add(combles9);return S}
 const restes=new Map();O.reste=o=>restes.get(o);const feuillage=c=>!!c.customDepthMaterial&&c.customDepthMaterial===futaie.ombre&&Object.keys(c.geometry.attributes).length===5&&!c.children.length
 const recueillir=()=>{const L=[],S=seuls(),inv=new T.Matrix4().copy(town.matrixWorld).invert()
  const pivots=new Set(Object.values(foyers).map(F=>F.m))
  for(const o of town.children){if(!forme(o,stoneWork)||!recevable(o.userData.q)||tenus.has(o)||clos.has(o)||pivots.has(o))continue
   o.updateMatrixWorld(true);const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);if(abs(M.determinant()-1)>1e-3){clos.add(o);continue}
   const u=o.userData,seul=S.has(o)||u.fete||u.cache11||u.sauf11||u.boite12||u.portant||u.dry||u.reperes9||u.sansAbri,propre=seul||rooms[u.q],fam=(seul?'seul '+o.id:saison(o))+(o.castShadow?'':' sans ombre');L.push({o,racine:o,fam,M,mat:false,propre:!!propre})
   for(const c of o.children)if(feuillage(c))L.push({o:c,racine:o,propre:!!propre,fam:fam+' feuilles '+c.material.id,M:new T.Matrix4().multiplyMatrices(inv,c.matrixWorld),mat:c.material,feuille:true})
   const R9=o.children.filter(c=>!feuillage(c));if(R9.length)restes.set(o,R9)}
  if(typeof pays==='object'&&pays)for(const o of pays.children){if(!o.isMesh||tenus.has(o)||o.isInstancedMesh||Object.keys(o.geometry.attributes).length!==5||!ROLES.every(([k])=>o.geometry.attributes[k])||!o.geometry.index||o.renderOrder)continue;o.updateMatrixWorld(true)
   const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);if(abs(M.determinant()-1)>1e-3)continue;L.push({o,racine:o,propre:true,garde:true,fam:'pays '+o.id,M,mat:o.material})
   for(const c of o.children)if(feuillage(c))L.push({o:c,racine:o,propre:true,garde:true,fam:'pays '+o.id+' feuilles',M:new T.Matrix4().multiplyMatrices(inv,c.matrixWorld),mat:c.material,feuille:true})}
  return L}
 let P=null,K9=null
 const loin2=(a,b)=>{const x=P[a*3]-P[b*3],y=P[a*3+1]-P[b*3+1],z=P[a*3+2]-P[b*3+2];return x*x+y*y+z*z}
 const fleche=(v,a,b)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],dx=P[b*3]-ax,dy=P[b*3+1]-ay,dz=P[b*3+2]-az,x=P[v*3]-ax,y=P[v*3+1]-ay,z=P[v*3+2]-az,L=dx*dx+dy*dy+dz*dz,u=L>1e-12?clamp((x*dx+y*dy+z*dz)/L):0;let c=0;if(K9)for(let k=0;k<3;k++)c=max(c,abs(K9[v*3+k]-K9[a*3+k]-u*(K9[b*3+k]-K9[a*3+k])));return max(hypot(x-u*dx,y-u*dy,z-u*dz),c*.3)}
 class Liste{constructor(n=4096){this.a=new Uint32Array(n);this.n=0} tri(a,b,c){if(this.n+3>this.a.length){const q=new Uint32Array(this.a.length*2);q.set(this.a);this.a=q}const A=this.a;let n=this.n;A[n++]=a;A[n++]=b;A[n++]=c;this.n=n} vue(){return this.a.subarray(0,this.n)}}
 function pieces(I0,v0,v1){
  const n=v1-v0,nt9=I0.length/3,pere=new Int32Array(n),rang=new Int32Array(n).fill(-1),qui=new Int32Array(nt9),comptes=[],tete=i=>{while(pere[i]!==i){pere[i]=pere[pere[i]];i=pere[i]}return i},unir=(a,b)=>{a=tete(a);b=tete(b);if(a<b)pere[b]=a;else if(b<a)pere[a]=b}
  for(let i=0;i<n;i++)pere[i]=i;for(let k=0;k<I0.length;k+=3){unir(I0[k]-v0,I0[k+1]-v0);unir(I0[k]-v0,I0[k+2]-v0)}
  for(let k=0;k<nt9;k++){const r=tete(I0[k*3]-v0);let g=rang[r];if(g<0){g=rang[r]=comptes.length;comptes.push(0)}qui[k]=g;comptes[g]++}
  const ou=new Int32Array(comptes.length),I=new Uint32Array(I0.length),L=[];for(let g=1;g<ou.length;g++)ou[g]=ou[g-1]+comptes[g-1]
  const de=ou.slice();for(let k=0;k<nt9;k++){const o=ou[qui[k]]++*3;I[o]=I0[k*3];I[o+1]=I0[k*3+1];I[o+2]=I0[k*3+2]}
  for(let g=0;g<comptes.length;g++){const i=de[g]*3,nt=comptes[g],j=i+nt*3;let lo=1e9,hi=-1,s=0,egal=true
   for(let k=i;k<j;k+=3){const m=min(I[k],I[k+1],I[k+2]),M=max(I[k],I[k+1],I[k+2]);if(!s)s=M-m;else if(M-m!==s)egal=false;if(M>hi)hi=M;if(m<lo)lo=m}
   let q=null;if(egal&&s>=3&&nt>=3)for(let d=0;d<4&&!q;d++){const b=lo-(d&1),h=hi+(d>>1);if(b>=v0&&h<v1&&(h-b+1)%s===0)q=trame(I,i,j,b,h,s,nt)}
   L.push(q||[i,j,lo,hi,0,0,0,0])}
  return [I,L]}
 function trame(I,i,j,lo,hi,s,nt){
  const R9=(hi-lo+1)/s;if(R9<2)return null
  const plein=2*(R9-1)*(s-1),pole=r=>{for(let k=1;k<s;k++)if(loin2(lo+r*s,lo+r*s+k)>1e-8)return 0;return 1},p0=pole(0),p1=pole(R9-1);let sens=0
  for(let q=i;q<j;q+=3){const m=min(I[q],I[q+1],I[q+2]),c=(m-lo)%s;let k=q;while(I[k]!==m)k++;const b=I[q+(k-q+1)%3]-m,d=I[q+(k-q+2)%3]-m;let w
   if(c<s-1&&(b===s&&d===1||b===1&&d===s))w=b===1?1:-1;else if(c&&(b===s-1&&d===s||b===s&&d===s-1))w=b===s?1:-1;else return null
   if(!sens)sens=w;else if(sens!==w)return null}
  if(nt===plein)return [i,j,lo,hi,s,sens,0,0];const q0=p0?s-1:0,q1=p1?s-1:0;return nt===plein-q0-q1?[i,j,lo,hi,s,sens,p0,p1]:q0&&nt===plein-q0?[i,j,lo,hi,s,sens,1,0]:q1&&nt===plein-q1?[i,j,lo,hi,s,sens,0,1]:null}
 const essais14=[1,2,3,4,5,6,7,8,10,12,14,16,20,24,32],lignes=[],colonnes=[]
 const facette14=(v,a,b,c)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],ex=P[b*3]-ax,ey=P[b*3+1]-ay,ez=P[b*3+2]-az,fx=P[c*3]-ax,fy=P[c*3+1]-ay,fz=P[c*3+2]-az,gx=P[v*3]-ax,gy=P[v*3+1]-ay,gz=P[v*3+2]-az,ee=ex*ex+ey*ey+ez*ez,ef=ex*fx+ey*fy+ez*fz,ff=fx*fx+fy*fy+fz*fz,ge=gx*ex+gy*ey+gz*ez,gf=gx*fx+gy*fy+gz*fz,D=ee*ff-ef*ef
  if(D>1e-14){const m=(ff*ge-ef*gf)/D,n=(ee*gf-ef*ge)/D;if(m>=0&&n>=0&&m+n<=1)return hypot(gx-m*ex-n*fx,gy-m*ey-n*fy,gz-m*ez-n*fz)}return min(corde14(v,a,b),corde14(v,b,c),corde14(v,a,c))}
 const corde14=(v,a,b)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],dx=P[b*3]-ax,dy=P[b*3+1]-ay,dz=P[b*3+2]-az,x=P[v*3]-ax,y=P[v*3+1]-ay,z=P[v*3+2]-az,L=dx*dx+dy*dy+dz*dz,u=L>1e-12?clamp((x*dx+y*dy+z*dz)/L):0;return hypot(x-u*dx,y-u*dy,z-u*dz)}
 function verifier14(lo,s,R9,sens,e){
  for(let tour=0;tour<24;tour++){let pire=e*1.15,pr=-1,pc=-1
   for(let y=0;y<lignes.length-1;y++)for(let x=0;x<colonnes.length-1;x++){const r0=lignes[y],r1=lignes[y+1],c0=colonnes[x],c1=colonnes[x+1];if(r1-r0<2&&c1-c0<2)continue;const a=lo+r0*s+c0,b=lo+r0*s+c1,c=lo+r1*s+c0,d=lo+r1*s+c1
    for(let r=r0;r<=r1;r++)for(let k=c0;k<=c1;k++){if((r===r0||r===r1)&&(k===c0||k===c1))continue;const v=lo+r*s+k,q=min(facette14(v,a,b,c),facette14(v,b,d,c));if(q>pire){pire=q;pr=r;pc=k}}}
   if(pr<0)return
   const l=lignes.includes(pr),c=colonnes.includes(pc);if(!l){lignes.push(pr);lignes.sort((p,q)=>p-q)}if(!c&&(l||pc>0&&pc<s-1)){colonnes.push(pc);colonnes.sort((p,q)=>p-q)}if(l&&c)return}}
 function garder14(lo,s,R9,e){
  const n=s-1,ferme=loin2(lo+s*(R9>>1),lo+s*(R9>>1)+n)<1e-7;let pris=n
  for(const k of essais14){if(ferme&&k<4)continue;if(k>=n)break;let ok=true;for(let q=0;q<4&&ok;q++){const r=lo+s*Math.round(q*(R9-1)/3);for(let j=0;j<k&&ok;j++){const a=Math.round(j*n/k),b=Math.round((j+1)*n/k);for(let c=a+1;c<b;c++)if(fleche(r+c,r+a,r+b)>e){ok=false;break}}}if(ok){pris=k;break}}
  colonnes.length=0;for(let j=0;j<=pris;j++)colonnes.push(Math.round(j*n/pris))
  lignes.length=0;const couper=(a,b)=>{let D=e,m=-1;for(let r=a+1;r<b;r++)for(let q=0;q<4;q++){const c=Math.round(q*n/4),d=fleche(lo+r*s+c,lo+a*s+c,lo+b*s+c);if(d>D){D=d;m=r}}if(m<0)return;couper(a,m);lignes.push(m);couper(m,b)}
  lignes.push(0);couper(0,R9-1);lignes.push(R9-1)}
 function poser14(I,q,e,F,out){
  const [i,j,lo,hi,s,sens,p0,p1]=q
  if(!e){for(let k=i;k<j;k+=3)out(I[k],I[k+1],I[k+2]);return}
  let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9,A,B;const brille=abs(F[lo*2+1])>.01
  if(j-i===6&&hi-lo===3){A=sqrt(loin2(I[i],I[i+1]));B=sqrt(loin2(I[i+1],I[i+2]));if(A<B){const w=A;A=B;B=w}}
  else{for(let v=lo;v<=hi;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}const a=x1-x0,b=y1-y0,c=z1-z0;A=max(a,b,c);B=a+b+c-A-min(a,b,c)}
  if(!brille&&(A<1.5*e||B<.42*e))return
  if(!s){
   const n=(j-i)/3,c=I[i];let rond=n>=6&&hi-lo===n+1&&c===lo;const haut=rond&&I[i+1]>I[i+2];for(let k=0;rond&&k<n;k++){const p=lo+1+k;rond=I[i+k*3]===c&&I[i+k*3+(haut?2:1)]===p&&I[i+k*3+(haut?1:2)]===p+1}
   if(rond)for(let k=3;k<n;k++){let ok=true;for(let m=0;m<k&&ok;m++){const a=lo+1+Math.round(m*n/k),b=lo+1+Math.round((m+1)*n/k);for(let v=a+1;v<b&&ok;v++)if(corde14(v,a,b)>e)ok=false}if(!ok)continue
    for(let m=0;m<k;m++){const a=lo+1+Math.round(m*n/k),b=lo+1+Math.round((m+1)*n/k);haut?out(c,b,a):out(c,a,b)}return}
   for(let k=i;k<j;k+=3)out(I[k],I[k+1],I[k+2]);return}
  const R9=(hi-lo+1)/s,e9=brille?e*.6:A>.9?min(e*.2,.003):A>.35?e*.45:e;garder14(lo,s,R9,e9);verifier14(lo,s,R9,sens,e9)
  for(let y=0;y<lignes.length-1;y++)for(let x=0;x<colonnes.length-1;x++){const a=lo+lignes[y]*s+colonnes[x],b=lo+lignes[y]*s+colonnes[x+1],c=lo+lignes[y+1]*s+colonnes[x],d=lo+lignes[y+1]*s+colonnes[x+1]
   if(!(p0&&!y))sens>0?out(a,b,c):out(a,c,b);if(!(p1&&y===lignes.length-2))sens>0?out(b,d,c):out(b,c,d)}
 }
 O.outils={pieces,poser14,lire:(q,k)=>{P=q;K9=k||null},lignes,colonnes,ecarts}
 const cote14=(x,y,z)=>y>.8?9:y<-.8?8:floor((atan2(x,z)/tau+1.0625)*8)&7
 function* batir(L){
  const de=performance.now();let V9=0;for(const m of L){m.v0=V9;V9+=m.o.geometry.attributes.position.count}
  const tab=ROLES.map(([k,w])=>new Float32Array(V9*w)),[Pp,N,Cc,,F]=tab;P=Pp;K9=Cc;const nm=new T.Matrix3(),v=V()
  for(const m of L){const A=m.o.geometry.attributes,n=A.position.count;ROLES.forEach(([k,w],i)=>tab[i].set(A[k].array.subarray(0,n*w),m.v0*w))
   const e=m.M.elements,droit=abs(e[0]-1)+abs(e[5]-1)+abs(e[10]-1)+abs(e[12])+abs(e[13])+abs(e[14])<1e-7;m.droit=droit
   if(!droit){nm.setFromMatrix4(m.M);for(let i=m.v0*3;i<(m.v0+n)*3;i+=3){v.fromArray(Pp,i).applyMatrix4(m.M).toArray(Pp,i);v.fromArray(N,i).applyMatrix3(nm).toArray(N,i)}}
   yield}
  const cases=new Map(),familles=new Map(),sortes=[],sorte=m=>{const r=!!m.o.receiveShadow;let i=sortes.findIndex(s=>s.mat===m.mat&&s.recoit===r);if(i<0)i=sortes.push({mat:m.mat,recoit:r,feuille:!!m.feuille})-1;return i}
  for(const m of L){P=Pp;K9=Cc;const I0=Uint32Array.from(m.o.geometry.index.array);for(let k=0;k<I0.length;k++)I0[k]+=m.v0;const [I,L9]=pieces(I0,m.v0,m.v0+m.o.geometry.attributes.position.count)
   let f=familles.get(m.fam);if(!f)familles.set(m.fam,f={nom:m.fam,rang:familles.size,mat:sorte(m),L:[],ombre:m.racine.castShadow,seul:m.propre?1:0,vu:false,la:true});f.L.push(m)
   for(const q of L9){const lo=q[2],hi=q[3];let x=0,z=0,n=0;for(let i=lo;i<=hi;i+=max(1,(hi-lo)>>2)){x+=P[i*3];z+=P[i*3+2];n++}x/=n;z/=n
    const g=abs(x)>62||z<8||z>112?40:PAS,k=f.rang+'|'+g+'|'+floor(x/g)+'|'+floor(z/g);let c=cases.get(k);if(!c)cases.set(k,c={f,L:[]});c.L.push([I,q])}
   yield}
  const C=[...cases.values()].sort((p,q)=>p.f.mat-q.f.mat||p.f.seul-q.f.seul),n=C.length,boites=new Float32Array(n*6),plages=new Int32Array(n*NF*NB*2),cones=new Float32Array(n*NF*NB*4),fam=new Uint16Array(n),sortie=new Liste(1<<21),bacs=Array.from({length:NB},()=>new Liste(3072)),nor=[]
  for(let i=0;i<n;i++){const c=C[i];fam[i]=c.f.rang;let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9
   for(const [,q] of c.L)for(let v=q[2];v<=q[3];v++){const x=Pp[v*3],y=Pp[v*3+1],z=Pp[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
   boites.set([x0-.03,y0-.03,z0-.03,x1+.03,y1+.03,z1+.03],i*6);if(i%24===23)yield}
  let entier=0
  for(let f=0;f<NF;f++){for(let i=0;i<n;i++){const c=C[i];P=Pp;K9=Cc;if(!f&&!sortes[c.f.mat].mat&&!c.f.seul)entier=-1;else if(entier<0)entier=sortie.n;for(const b of bacs)b.n=0;for(let b=0;b<NB;b++)nor[b]=[0,0,0]
    const plat=sortes[c.f.mat].feuille
    if(plat&&f){for(let b=0;b<NB*2;b++)plages[(i*NF+f)*NB*2+b]=plages[i*NF*NB*2+b];cones.fill(2,(i*NF+f)*NB*4,(i*NF+f+1)*NB*4);continue}
    const out=(a,b,d)=>{if(plat){bacs[0].tri(a,b,d);return}const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[d*3]-P[a*3],vy=P[d*3+1]-P[a*3+1],vz=P[d*3+2]-P[a*3+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)return;nx/=l;ny/=l;nz/=l;const k=cote14(nx,ny,nz);bacs[k].tri(a,b,d);const s=nor[k];s[0]+=nx;s[1]+=ny;s[2]+=nz}
    for(const [I,q] of c.L)poser14(I,q,ecarts[f],F,out)
    for(let b=0;b<NB;b++){const B=bacs[b],o=(i*NF+f)*NB+b,l=hypot(...nor[b])||1,ax=nor[b][0]/l,ay=nor[b][1]/l,az=nor[b][2]/l;let m=1;if(plat)m=-1;else for(let k=0;k<B.n;k+=3){const a=B.a[k],p=B.a[k+1],d=B.a[k+2],ux=P[p*3]-P[a*3],uy=P[p*3+1]-P[a*3+1],uz=P[p*3+2]-P[a*3+2],vx=P[d*3]-P[a*3],vy=P[d*3+1]-P[a*3+1],vz=P[d*3+2]-P[a*3+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,w=(nx*ax+ny*ay+nz*az)/(sqrt(nx*nx+ny*ny+nz*nz)||1);if(w<m)m=w}
     cones.set([ax,ay,az,m<=0?2:sqrt(1-m*m)],o*4);plages[o*2]=sortie.n;plages[o*2+1]=B.n;for(let k=0;k<B.n;k+=3)sortie.tri(B.a[k],B.a[k+1],B.a[k+2])}
    if(i%4===3)yield}
   if(entier<0)entier=sortie.n}
  const index=new T.BufferAttribute(sortie.a.slice(0,sortie.n),1),attr=ROLES.map(([k,w],i)=>new T.BufferAttribute(tab[i],w)),lot={L,C:n,sortes,boites,plages,cones,fam,familles:[...familles.values()],debut:[],mailles:[],triangles:sortie.n/3,sommets:V9,masque:new Uint16Array(n),vuDe:new Float32Array(n*3).fill(1e9),fin:new Uint8Array(n),attr,index,cartes:[],livre:false,ombres:[],entier:null,ms:0}
  const maille=(mat,i,L9)=>{const g=new T.BufferGeometry();ROLES.forEach(([k],r)=>g.setAttribute(k,attr[r]));g.setIndex(index);g.boundingSphere=new T.Sphere(V(0,0,67),400);g.boundingBox=new T.Box3(V(-400,-50,-400),V(400,90,400));g.drawRange.count=0
   const m=new T.Mesh(g,mat||stoneWork);m.name='tas14';m.castShadow=true;m.receiveShadow=sortes[i].recoit;m.frustumCulled=false;m.matrixAutoUpdate=m.matrixWorldAutoUpdate=false;m.matrixWorld=town.matrixWorld;m.layers.enableAll();if(sortes[i].feuille)m.customDepthMaterial=futaie.ombre
   const T9={m,lot,mat:sortes[i].feuille,de:C.findIndex(c=>c.f.mat===i),a:n-[...C].reverse().findIndex(c=>c.f.mat===i),n:0,debuts:new Int32Array(1024),comptes:new Int32Array(1024)};m.userData.tas14=T9;L9.push(T9);return m}
  sortes.forEach(({mat},i)=>{maille(mat,i,lot.mailles);maille(mat,i,lot.ombres)})
  {const g=new T.BufferGeometry();g.setAttribute('position',attr[0]);g.setAttribute('normal',attr[1]);g.setIndex(index);g.setDrawRange(0,entier);g.boundingSphere=new T.Sphere(V(0,0,67),400);g.boundingBox=new T.Box3(V(-400,-50,-400),V(400,90,400));const m=lot.entier=new T.Mesh(g,stoneWork);m.receiveShadow=true;m.visible=false;m.layers.muet=true;Object.assign(m.userData,{q:'bourg14',scenery:true})}
  lot.ms=performance.now()-de;return lot}
 O.morceau=1<<20
 function* livrer(lot){
  if(typeof gl.isContextLost!=='function'||typeof gl.bufferSubData!=='function')return
  const sources=[...lot.attr,lot.index]
  for(const [i,q] of sources.entries()){
   const A9=q.array;let B=null
   for(let k=0;k<A9.length;){
    if(gl.isContextLost()){B=null;k=0;yield 'attend';continue}
    if(!B){B=gl.createBuffer();if(q===lot.index){const v=gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,v)}
     gl.bindBuffer(gl.COPY_WRITE_BUFFER,B);gl.bufferData(gl.COPY_WRITE_BUFFER,A9.byteLength,gl.STATIC_DRAW)}
    const n=min((O.morceau>>2)*(veiled?4:A14.porte22?2:roam.active||paused?1:.5),A9.length-k);gl.bindBuffer(gl.COPY_WRITE_BUFFER,B);gl.bufferSubData(gl.COPY_WRITE_BUFFER,k*4,A9,k,n);gl.bindBuffer(gl.COPY_WRITE_BUFFER,null);k+=n;yield 'attend'}
   const c=lot.cartes[i];if(c){c.buffer=B;c.needsUpdate=true}else lot.cartes[i]=new T.GLBufferAttribute(B,q===lot.index?gl.UNSIGNED_INT:gl.FLOAT,q.itemSize,4,q.count)}
  if(lot.livre)return;lot.livre=true
  const poser=g=>{ROLES.forEach(([k],i)=>{if(g.attributes[k])g.setAttribute(k,lot.cartes[i])});g.setIndex(lot.cartes[sources.length-1])};for(const T9 of [...lot.mailles,...lot.ombres])poser(T9.m.geometry);if(lot.entier)poser(lot.entier.geometry)}
 const descendre=ms=>later(()=>{for(const lot of O.lots)if(!lot.absent)soute29.descendre(lot.index,'array',3)},ms),relivrer=()=>{for(const lot of O.lots){lot.absent=!lot.index.array.length&&lot.index.count>0;if(!lot.absent)for(const _ of livrer(lot));}descendre(9e3)}
 R.domElement.addEventListener?.('webglcontextlost',()=>{if(!soute29.dedans.size)return;for(const lot of O.lots)lot.absent=true;soute29.remonter()})
 R.domElement.addEventListener?.('webglcontextrestored',()=>{if(soute29.retour||soute29.dedans.size)soute29.remonter().then(relivrer);else relivrer()})
 const plans=new Float32Array(24),fr=new T.Frustum(),M4=new T.Matrix4(),ordre=new Int32Array(4096),dist=new Float32Array(4096),godets=new Int32Array(130),visibles=new Int32Array(4096)
 const familleVue=(f,calques)=>{for(const m of f.L){const r=m.racine;if(r.visible&&(r.parent===town||r.parent===pays&&pays.visible&&land.visible)&&(r.layers.mask&calques)!==0&&(m.o===r||m.o.visible))return true}return false}
 const portails=[{x0:-2.9,x1:2.9,y1:4.5,z:49.9}]
 const portes14=new Float32Array(12);let parArche=false
 function choisir(lot,c,mult){
  const {boites,plages,cones,fam,familles,masque,vuDe,fin}=lot,calques=c.layers.mask;for(const f of familles)f.vu=familleVue(f,calques)
  M4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(town.matrixWorld);fr.setFromProjectionMatrix(M4);for(let i=0;i<6;i++){const p=fr.planes[i];plans[i*4]=p.normal.x;plans[i*4+1]=p.normal.y;plans[i*4+2]=p.normal.z;plans[i*4+3]=p.constant}
  const q9=toTown(c.position.x,c.position.z),cx=q9.x,cy=c.position.y,cz=q9.z,guet=c===camera&&peep.on
  parArche=c===camera&&abs(cx-mid(clamp(cz,35.5,49.5)))<3&&cz>34&&cz<46.4&&cy<4.2
  if(parArche){const A=portails[0],dz=A.z-cz,P4=[[dz,0,-(A.x0-cx)],[-dz,0,A.x1-cx],[0,-dz,A.y1-cy]];P4.forEach(([x,y,z],i)=>portes14.set([x,y,z,-(x*cx+y*cy+z*cz)],i*4))}
  const s1=seuils[1]*mult,s2=seuils[2]*mult,s3=seuils[3]*mult,s4=seuils[4]*mult,haut9=[0,s1,s2,s3,s4]
  for(const T9 of lot.mailles){
   let nv=0;godets.fill(0)
   suite:for(let i=T9.de;i<T9.a;i++){
    if(!familles[fam[i]].vu)continue
    const b=i*6,x0=boites[b],y0=boites[b+1],z0=boites[b+2],x1=boites[b+3],y1=boites[b+4],z1=boites[b+5]
    for(let p=0;p<20;p+=4){const X=plans[p],Y=plans[p+1],Z=plans[p+2];if(X*(X>0?x1:x0)+Y*(Y>0?y1:y0)+Z*(Z>0?z1:z0)+plans[p+3]<0)continue suite}
    if(guet)for(const g of gates)if(derriere(g,cx,cy,cz,x0,x1,y1,z0,z1))continue suite
    if(parArche&&z0>50.3)for(let p=0;p<12;p+=4){const X=portes14[p],Y=portes14[p+1],Z=portes14[p+2];if(X*(X>0?x1:x0)+Y*(Y>0?y1:y0)+Z*(Z>0?z1:z0)+portes14[p+3]<0)continue suite}
    const dx=cx<x0?x0-cx:cx>x1?cx-x1:0,dy=cy<y0?y0-cy:cy>y1?cy-y1:0,dz=cz<z0?z0-cz:cz>z1?cz-z1:0,d=sqrt(dx*dx+dy*dy+dz*dz);dist[nv]=d;visibles[nv++]=i;godets[min(127,d*1.6|0)+1]++}
   for(let k=1;k<129;k++)godets[k]+=godets[k-1];for(let k=0;k<nv;k++)ordre[godets[min(127,dist[k]*1.6|0)]++]=k
   let n=0,bout=-1,total=0,D=T9.debuts,K=T9.comptes
   for(let k=0;k<nv;k++){
    const i=visibles[ordre[k]],d=dist[ordre[k]];let f=d<s1?0:d<s2?1:d<s3?2:d<s4?3:4;const la=fin[i];if(la!==f&&abs(la-f)===1&&abs(d-haut9[max(f,la)])<.35)f=la;fin[i]=f
    const base=(i*NF+f)*NB;let m=masque[i]
    if(T9.mat)m=1023
    else{const v=i*3;if(abs(cx-vuDe[v])+abs(cy-vuDe[v+1])+abs(cz-vuDe[v+2])>.8||m>>12!==f){vuDe[v]=cx;vuDe[v+1]=cy;vuDe[v+2]=cz;m=f<<12
      const b=i*6;for(let s=0;s<NB;s++){const o=base+s;if(!plages[o*2+1])continue;const e=o*4,ax=cones[e],ay=cones[e+1],az=cones[e+2],sa=cones[e+3];let vu=sa>1;for(let p=0;p<8&&!vu;p++){const x=cx-boites[b+(p&1?3:0)],y=cy-boites[b+(p&2?4:1)],z=cz-boites[b+(p&4?5:2)];if(ax*x+ay*y+az*z>-sa*sqrt(x*x+y*y+z*z)-1)vu=true}if(vu)m|=1<<s}masque[i]=m}}
    for(let s=0;s<NB;s++){const o=(base+s)*2,q=plages[o+1];if(!q||!(m&1<<s)&&(q>240||bout!==plages[o]||!(m>>s+1&1)))continue;const a=plages[o];total+=q;if(a===bout)K[n-1]+=q;else{if(n>=D.length)break;D[n]=a;K[n++]=q}bout=a+q}}
   ranger(T9,n,total)}
 }
 const ranger=(T9,n,total)=>{for(let k=0;k<n;k++)T9.debuts[k]*=4;T9.n=n;const D=T9.m.geometry.drawRange;D.start=0;D.count=total}
 O.pourOmbre=(X,Y,u0,u1,v0,v1)=>{const L9=[];if(!O.pret)return L9;const gx=X.x*gC-X.z*gS,gz=X.x*gS+X.z*gC,hx=Y.x*gC-Y.z*gS,hz=Y.x*gS+Y.z*gC
  for(const lot of O.lots){const {boites,plages,fam,familles}=lot;for(const T9 of lot.ombres){let n=0,bout=-1,total=0;const D=T9.debuts,K=T9.comptes
   for(let i=T9.de;i<T9.a;i++){const F9=familles[fam[i]];if(!F9.ombre||!F9.la)continue;const b=i*6,x=(boites[b]+boites[b+3])/2,y=(boites[b+1]+boites[b+4])/2,z=(boites[b+2]+boites[b+5])/2,X9=boites[b+3]-x,Y9=boites[b+4]-y,Z9=boites[b+5]-z
    const u=x*gx+y*X.y+z*gz,U=X9*abs(gx)+Y9*abs(X.y)+Z9*abs(gz);if(u+U<u0||u-U>u1)continue;const v=x*hx+y*Y.y+z*hz,W=X9*abs(hx)+Y9*abs(Y.y)+Z9*abs(hz);if(v+W<v0||v-W>v1)continue
    const o=i*NF*NB*2,a=plages[o];let q=0;for(let s=0;s<NB;s++)q+=plages[o+s*2+1];if(!q)continue;total+=q;if(a===bout)K[n-1]+=q;else{if(n>=D.length)break;D[n]=a;K[n++]=q}bout=a+q}
   ranger(T9,n,total);if(n)L9.push(T9.m)}}
  return L9}
 const direct=R.renderBufferDirect
 R.renderBufferDirect=function(c,s,g,m,o,gr){
  const T9=o.userData.tas14;if(!T9){direct.call(R,c,s,g,m,o,gr);return}if(T9.lot.absent)return
  const D=g.drawRange,n=D.count;D.count=0;direct.call(R,c,s,g,m,o,gr);D.count=n;if(!T9.n||patience28.tenu)return
  if(plusieurs)plusieurs.multiDrawElementsWEBGL(gl.TRIANGLES,T9.comptes,0,gl.UNSIGNED_INT,T9.debuts,0,T9.n);else for(let k=0;k<T9.n;k++)gl.drawElements(gl.TRIANGLES,T9.comptes[k],gl.UNSIGNED_INT,T9.debuts[k])
  R.info.render.triangles+=n/3}
 O.choisir=choisir
 const A14=aisance
 let enCours=false
 function* travail(){enCours=true;try{const L=recueillir();if(!L.length)return;const lot=yield* batir(L);yield* livrer(lot)
   for(const m of L){tenus.set(m.o,lot);if(m.garde)continue;if(!m.propre&&!m.feuille){communs.add(m.o);m.o.userData.sand=true}const g=m.o.geometry;g.dispose();if(m.droit)ROLES.forEach(([k,w],i)=>{const q=g.attributes[k];q.array=lot.attr[i].array.subarray(m.v0*w,(m.v0+q.count)*w)});m.o.layers.muet=true}
   town.add(lot.entier);lot.entier.updateMatrixWorld(true);O.lots.push(lot);O.pret=true;{const file=A14.file.filter(o=>!tenus.has(o)),L9=[];for(const T9 of [...lot.mailles,...lot.ombres]){A14.recense(T9.m);L9.push(...A14.file)}A14.file=[...L9,...file]}
   O.dits={lots:O.lots.length,triangles:O.lots.reduce((n,l)=>n+l.triangles,0),sommets:O.lots.reduce((n,l)=>n+l.sommets,0),carres:O.lots.reduce((n,l)=>n+l.C,0),ms:Math.round(lot.ms)};signal('tas',{lot});descendre(4e3)}finally{enCours=false}}
 O.refaire=()=>{if(!enCours&&builtTown)etaler(travail(),'tas')}
 const fetePrete=()=>typeof saisons12!=='object'||!saisons12.enFete()||typeof fete12!=='object'||!!fete12.posee
 const presente=f=>{const r=f.L[0].racine;return r.parent===town?saison(r)!=='sans12':r.visible}
 O.saisons=salir=>{for(const lot of O.lots)for(const f of lot.familles){const la=presente(f);if(la===f.la)continue;f.la=la;for(let i=0;i<lot.C;i++)if(lot.fam[i]===f.rang)salir(lot.boites,i*6)}}
 O.vient=()=>O.on&&builtTown&&!O.pret&&!gl.isContextLost?.()
 let guette=0;O.veiller=()=>{if(enCours||!O.on||!builtTown||!fetePrete())return;if(!O.pret||++guette%40===0&&recueillir().length>3)O.refaire()}
 listeners.push(nom=>{if(nom==='fete'||nom==='town')guette=39})
 if(typeof setTimeout==='function'){const tour=()=>{O.veiller();later(tour,500)};later(tour,1200)}
}
//@@ aplat.js
'use strict'
const plat14={direct:true,notes:0,confies:0,poser:S=>Object.getPrototypeOf(S).update.call(S)}
if(tas14.choisir){
 const O=tas14,NT=10,M4=new T.Matrix4(),fr=new T.Frustum(),boule=new T.Sphere(),boule2=new T.Sphere(),rien=()=>{},trois=[],aucun=[]
 let image=0,calques=1,rang=0,epoque=0,moiX=0,moiZ=0,aLEcran=false
 R.domElement.addEventListener?.('webglcontextrestored',()=>{epoque++})
 class Fiche{
  constructor(o){this.o=o;this.x=this.z=this.r=0;this.vu=-9;this.vif=0;this.calme=0;this.change=0;this.tour=rang++&7;this.refaire()}
  refaire(){const L=this.L=[];this.o.traverse(q=>L.push(q));this.n=L.length;this.E=L.map(q=>q.children.length);this.F=L.map(q=>q.children[q.children.length-1]);this.T=new Float64Array(L.length*NT).fill(NaN);this.boule=null;this.mailles=L.filter(q=>q.isMesh&&!q.isInstancedMesh);this.D=L.filter(q=>q.isMesh||q.isPoints||q.isLine||q.isSprite).map(o=>({o,p:null,im:null,iv:-1,iw:-1}));this.feux=L.filter(q=>q.isLight)
   this.marque=layered&&this.mailles.length>0&&this.D.length===this.mailles.length&&this.mailles.every(q=>q.parent===this.o&&series14.bonne(q))}
  bouge(){const {L,T:A,E,F}=this;let oui=false;for(let i=0,k=0;i<L.length;i++,k+=NT){const o=L[i],p=o.position,q=o.quaternion,s=o.scale;if(o.children.length!==E[i]||E[i]&&o.children[E[i]-1]!==F[i]){this.refaire();this.bouge();return true}
    if(p.x!==A[k]||p.y!==A[k+1]||p.z!==A[k+2]||q._x!==A[k+3]||q._y!==A[k+4]||q._z!==A[k+5]||q._w!==A[k+6]||s.x!==A[k+7]||s.y!==A[k+8]||s.z!==A[k+9]||o.matrixWorldNeedsUpdate){oui=true;A[k]=p.x;A[k+1]=p.y;A[k+2]=p.z;A[k+3]=q._x;A[k+4]=q._y;A[k+5]=q._z;A[k+6]=q._w;A[k+7]=s.x;A[k+8]=s.y;A[k+9]=s.z}}
   return oui}
  mettre(){if(this.vu===image)return;if(this.vif>4&&!(image+this.n&31)&&!this.o.userData.vivant)this.boule=null
   const neuf=this.vu!==image-1;this.vu=image;if(!neuf&&this.calme>24&&(image+this.tour&7)&&!this.o.userData.vivant&&max(abs(this.x-moiX),abs(this.z-moiZ))-this.r>16)return
   if(this.bouge()||neuf){this.o.updateMatrixWorld(true);this.change=image;this.calme=0;this.vif=min(60,this.vif+2);boule2.copy(this.sphere()).applyMatrix4(this.o.matrixWorld);this.x=boule2.center.x;this.z=boule2.center.z;this.r=boule2.radius}else{this.calme++;if(this.vif)this.vif--}}
  sphere(){if(this.boule)return this.boule;if(this.o.userData.vivant)return this.boule=new T.Sphere(V(0,1.15,0),2.3)
   const B=new T.Box3(),b=new T.Box3(),i=new T.Matrix4().copy(this.o.matrixWorld).invert(),m=new T.Matrix4();let large=false;for(const q of this.L){if(q.isPoints||q.isSprite||q.isInstancedMesh||q.isMesh&&!q.frustumCulled){large=true;break}if(!q.isMesh||!q.geometry?.attributes.position)continue;q.geometry.boundingSphere||q.geometry.computeBoundingSphere();q.geometry.boundingSphere.getBoundingBox(b);B.union(b.applyMatrix4(m.multiplyMatrices(i,q.matrixWorld)))}
   const S=B.isEmpty()?new T.Sphere(V(),large?1e6:0):B.getBoundingSphere(new T.Sphere());if(large)S.radius=1e6;else S.radius=S.radius*1.15+.4;return this.boule=S}
 }
 const fiches=new WeakMap(),fiche=o=>{let f=fiches.get(o);if(!f)fiches.set(o,f=new Fiche(o));return f}
 const montre=(o,r)=>{for(let p=o;;p=p.parent){if(!p||!p.visible)return false;if(p===r)return true}}
 O.mailles=o=>fiche(o).D;O.montre=montre
 const notes=[];let nn=0
 const noter=(o,g,m,go,z)=>{const q=notes[nn]||(notes[nn]={o:null,g:null,m:null,go:0,z:0});nn++;q.o=o;q.g=g;q.m=m;q.go=go;q.z=z}
 const crochet=new T.LOD();crochet.matrixAutoUpdate=crochet.matrixWorldAutoUpdate=false;crochet.layers.enableAll();crochet.name='plat14'
 let casier=null,ouverte=null;const guetter=()=>{const C=R.renderLists;if(C===casier||typeof C?.get!=='function')return;casier=C;const g=C.get;C.get=(s,n)=>ouverte=g.call(C,s,n)}
 crochet.update=()=>{const L=ouverte||R.renderLists.get(world,0);for(let i=0;i<nn;i++){const q=notes[i];L.push(q.o,q.g,q.m,q.go,q.z,null)}}
 const seul=(d,g)=>{const o=d.o,p=d.p||(d.p=coquille14(o));p.geometry=g;p.material=o.material;p.renderOrder=o.renderOrder;p.receiveShadow=o.receiveShadow;p.frustumCulled=o.isSprite&&o.frustumCulled;p.onBeforeRender=o.onBeforeRender;p.onAfterRender=o.onAfterRender;if(o.isSkinnedMesh)p.boundingSphere=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere)
  if(o.isInstancedMesh){p.count=o.count;p.instanceMatrix=o.instanceMatrix;p.instanceColor=o.instanceColor;p.boundingSphere=o.boundingSphere}return p}
 const oubli=e=>{e.target.sus14=null}
 const relever=(g)=>{const s=g.sus14;if(!s)g.hasEventListener('dispose',oubli)||g.addEventListener('dispose',oubli);const K=Object.keys(g.attributes),A=K.map(k=>g.attributes[k]);g.sus14={e:epoque,K,A,V:A.map(a=>a.version??a.data?.version??0),bon:!K.some(k=>g.attributes[k].isInterleavedBufferAttribute)&&!Object.keys(g.morphAttributes).length}}
 const aJour=(d,g)=>{const s=g.sus14;if(!s||s.e!==epoque){relever(g);return false}if(!s.bon)return false
  const {K,A,V:W}=s,G=g.attributes;for(let i=0;i<A.length;i++)if(G[K[i]]!==A[i]||A[i].version!==W[i]){relever(g);return false}
  if(d.o.isInstancedMesh){const i=d.o.instanceMatrix,c=d.o.instanceColor,v=i.version,w=c?c.version:-1;if(d.im!==i||d.iv!==v||d.iw!==w){d.im=i;d.iv=v;d.iw=w;return false}}
  return true}
 const profondeur=(o,g)=>{const c=(o.isSkinnedMesh?null:o.boundingSphere)||g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere),{x:X,y:Y,z:Z}=c.center,e=o.matrixWorld.elements,m=M4.elements,x=e[0]*X+e[4]*Y+e[8]*Z+e[12],y=e[1]*X+e[5]*Y+e[9]*Z+e[13],z=e[2]*X+e[6]*Y+e[10]*Z+e[14];return (m[2]*x+m[6]*y+m[10]*z+m[14])/(m[3]*x+m[7]*y+m[11]*z+m[15])}
 plat14.neuve=()=>{image++}
 const majOs=function(){if(O.plate&&this.sur14===image)return;plat14.poser(this);this.sur14=image}
 const squelette=(S,f)=>{if(S.update!==majOs){S.update=majOs;S.pose14=-1}if(S.pose14!==f.change||S.fiche14!==f){plat14.poser(S);S.pose14=f.change;S.fiche14=f}S.sur14=image}
 const entier=()=>{const P=fr.planes;for(let i=0;i<6;i++)if(P[i].distanceToPoint(boule.center)<boule.radius)return false;return true}
 const verser=(f,petit)=>{
  const D=f.D,r=f.o
  for(let i=0;i<f.feux.length;i++)if(montre(f.feux[i],r))trois.push(f.feux[i])
  if(f.marque){for(let i=0;i<D.length;i++)if(D[i].o.visible&&!series14.recevoir(D[i].o))ligne(f,D[i],r,petit);return}
  for(let i=0;i<D.length;i++)ligne(f,D[i],r,petit)}
 const forme=(o,r)=>{if(!o.isMesh)return o.geometry;if(r!==a.root)return fins14.prendre(o);fins14.pour(o.geometry);return o.geometry}
 const ligne=(f,d,r,petit)=>{const o=d.o
  if((o.layers.mask&calques)===0||!montre(o,r))return
  const m=o.material,os=o.isSkinnedMesh;if(!petit&&!os&&o.frustumCulled&&!(o.isSprite||fr.intersectsObject(o)))return
  if(os)squelette(o.skeleton,f)
  if(o.isSprite||Array.isArray(m)||!plat14.direct){plat14.confies++;trois.push(seul(d,forme(o,r)));return}
  if(!m.visible)return
  if(aLEcran&&m.transparent&&programmes14.nul?.(m)){programmes14.eteints++;return}
  const g=forme(o,r);if(o.isInstancedMesh&&o.boundingSphere===null)o.computeBoundingSphere()
  if(!aJour(d,g)){plat14.confies++;trois.push(seul(d,g));return}
  let go=0;for(let p=o;;p=p.parent){if(p.isGroup){go=p.renderOrder;break}if(p===r)break}
  plat14.notes++;noter(o,g,m,go,m.transparent?profondeur(o,g):0)}
 const suivre=(o,enVille)=>{const w=o.matrixWorld.elements,q=o.matrixAutoUpdate?null:o.matrix.elements,x=q?q[12]:o.position.x,z=q?q[14]:o.position.z,la=enVille?toWorld(x,z):null;boule.center.x+=(la?la.x:x)-w[12];boule.center.z+=(la?la.z:z)-w[14]}
 const aPlat=c=>{
  const L=trois,principal=aLEcran=c===camera&&!R.getRenderTarget(),X=moiX=a.x,Z=moiZ=a.z;L.length=0;nn=0;plat14.notes=plat14.confies=0;calques=c.layers.mask;if(principal)image++
  M4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);fr.setFromProjectionMatrix(M4);fins14.regler?.();series14.commencer()
  const E=O.enfants
  for(let i=0;i<E.length;i++){const o=E[i]
   if(o===land)continue
   if(o===b.root&&!b.enVille){const l=b.accents.lamp;if(o.visible){l.updateWorldMatrix(true,false);L.push(l)}continue}
   if(o.isLight){o.updateMatrixWorld();L.push(o);continue}
   if(!o.visible)continue;const f=fiche(o)
   if(o.isGroup&&o!==a.root&&f.vu>=0&&(image+f.n&31)){boule.copy(f.sphere()).applyMatrix4(o.matrixWorld);suivre(o,false);boule.radius+=1.2;const vu=fr.intersectsSphere(boule);if(!vu&&(!principal||hypot(o.position.x-X,o.position.z-Z)>17))continue;f.mettre();if(vu)verser(f,entier())}
   else{f.mettre();verser(f,o===a.root)}}
  if(land.visible){
   for(const o of land.children){if(o===town||!o.visible)continue;if(o===pays){for(const c of o.children)if(c.visible&&!O.tient(c)){const f=fiche(c);f.mettre();verser(f,false)}continue}const f=fiche(o);f.mettre();verser(f,false)}
   if(town.visible){const K=town.children
    for(let i=0;i<K.length;i++){const o=K[i];if(!o.visible)continue
     if(O.tient(o)){const R9=O.reste(o);if(R9)for(const c of R9)if(c.visible){const f=fiche(c);boule.copy(f.sphere()).applyMatrix4(c.matrixWorld);if(fr.intersectsSphere(boule)){f.mettre();verser(f,false)}}continue}
     const f=fiche(o);if(o.isGroup&&f.vu>=0&&(image+f.n&31)){
      boule.copy(f.sphere()).applyMatrix4(o.matrixWorld);if(f.vif>4){suivre(o,true);boule.radius+=.6}
      const pres=abs(boule.center.x-X)-boule.radius<17&&abs(boule.center.z-Z)-boule.radius<17,vu=fr.intersectsSphere(boule);if(!pres&&!vu)continue;f.mettre();if(vu)verser(f,entier())}
     else{f.mettre();verser(f,false)}}
    for(const lot of O.lots){O.choisir(lot,c,O.finesse);for(const T9 of lot.mailles)if(T9.n){const m=T9.m;if(plat14.direct&&aJour(T9.d14||(T9.d14={o:m}),m.geometry))noter(m,m.geometry,m.material,0,0);else L.push(m)}}}}
  series14.finir(L);L.push(crochet);return L}
 const parProgramme=(p,q)=>p.groupOrder-q.groupOrder||p.renderOrder-q.renderOrder||(p.material.prog14|0)-(q.material.prog14|0)||p.material.id-q.material.id||p.z-q.z||p.id-q.id
 O.finesse=1
 let perdues=0;const veiller=()=>{if(nn<24||!plat14.direct||R.getContext().isContextLost())return;if(R.info.render.calls>=nn*.6){perdues=0;return}if(++perdues<3)return;plat14.direct=false;plat14.panne=nn+' tendus, '+R.info.render.calls+' dessinés';noterFaute15('scène à plat',plat14.panne)}
 const rendre=R.render
 R.render=function(s,c){
  if(s!==world||!O.on||!O.pret||!roam.active||roomNow||!town.visible||O.plate)return rendre.call(R,s,c)
  if(aisance.voile&&c===camera&&!R.getRenderTarget()&&(aisance.file.length||aisance.reste()))return rendre.call(R,s,c)
  if(c.parent===null)c.updateMatrixWorld()
  guetter();O.finesse=clamp(R.domElement.height/1536*.4557/Math.tan((c.fov||49)*PI/360),.45,1.25)*(c===camera?1:.5)
  const auto=world.matrixWorldAutoUpdate,av=world.onBeforeRender,ap=world.onAfterRender;O.enfants=world.children;O.plate=rail14.ville=true
  try{world.children=aPlat(c);world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=rien;R.setOpaqueSort(parProgramme);const r=rendre.call(R,s,c);if(aLEcran)veiller();return r}
  finally{R.setOpaqueSort(null);world.children=O.enfants;world.matrixWorldAutoUpdate=auto;world.onBeforeRender=av;world.onAfterRender=ap;O.plate=rail14.ville=false}}
}
//@@ ombreville.js
'use strict'
const ombres14={on:true,refaits:0,fixes:[],vifs:[],recenser:()=>{},oublier:()=>{}}
if(!R.software&&layered&&shadowSun&&R.shadowMap?.render){
 const O=ombres14,S=R.shadowMap,gl=R.getContext(),N=512,LX=4,LY=6,sol=shadowSun,rendre=S.render,haut=V(0,1,0),M=new T.Matrix4(),v9=V(),tous=new T.Layers();tous.enableAll()
 let D=1024,pas=0,serie=null,neuve=null,rangS=0,atlas=null,places=[],tient=false,image=9
 const oeilT=new T.OrthographicCamera(-1,1,1,-1,.5,62),lampe=new T.DirectionalLight(),abri=lampe.shadow,partout={intersectsObject:()=>true};lampe.name='ombre14';abri.camera=oeilT;abri.mapSize.set(N,N);abri.updateMatrices=()=>{};abri.getFrustum=()=>partout
 const rienVu={layers:tous},scene=o=>({visible:true,layers:tous,children:o})
 const u={atlas:{value:null},coin:{value:new T.Vector2()},base:{value:new T.Vector2()},cases:{value:Array.from({length:9},()=>new T.Vector4(0,0,0,0))},ech:{value:1}}
 const pose=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({shadowSide:T.DoubleSide}));pose.castShadow=true;pose.frustumCulled=false;pose.layers=tous;pose.customDepthMaterial=new T.ShaderMaterial({uniforms:u,
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform highp sampler2D atlas;uniform vec2 coin,base;uniform vec4 cases[9];uniform float ech;
  #include <packing>
  void main(){ivec2 p=ivec2(gl_FragCoord.xy)+ivec2(coin),q=(p>>9)-ivec2(base);float d=1.;
   if(q.x>=0&&q.y>=0&&q.x<3&&q.y<3){vec4 c=cases[q.y*3+q.x];if(c.w>.5){float e=unpackRGBAToDepth(texelFetch(atlas,ivec2(c.xy)+(p&511),0));if(e<.9999)d=clamp(e*ech+c.z,0.,.9999);}}
   gl_FragColor=vec4(1.);
   #ifndef SEULE_PROFONDEUR
   if(d<1.)gl_FragColor=packDepthToRGBA(d);
   #endif
   gl_FragDepth=d;}`})
 if(ombre14.on)pose.customDepthMaterial.defines={SEULE_PROFONDEUR:1}
 const quartiers=new Set();for(const k in sight)for(const q of String(sight[k]).split(' '))quartiers.add(q);for(const q of ['nord','sud','sente','front','quai','hauts','faubourg','bourg','mer','arene','rue','coeur','est','ouest'])quartiers.add(q)
 const connus=new WeakMap(),recus=new WeakSet()
 const inerte=o=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!!o.geometry?.attributes.position&&!o.geometry.attributes.joint&&!Array.isArray(o.material)&&(!o.customDepthMaterial||o.customDepthMaterial===futaie.ombre)
 const demeureLa=r=>{
  for(let o=r.o;o;o=o.parent){if(o===town||o===land)return true;if(o.parent===town){const q=o.userData.part||o.userData.q;if(q)return quartiers.has(q)}if(!o.visible)return false}return false}
 const inscrire=o=>{o.updateWorldMatrix(true,false);const r={o,p:null,g:o.geometry,la:false,mobile:false,calme:0,el:new Float32Array(16),bas:V(),dem:V(),n:-1,u0:0,u1:0,v0:0,v1:0};const p=r.p=coquille14(o);p.castShadow=true;p.frustumCulled=false;p.layers=tous;placer(r);connus.set(o,r);O.fixes.push(r);return r}
 const tenue=r=>{const p=r.p,o=r.o;p.geometry=o.geometry;p.material=o.material;if(o.customDepthMaterial!==p.customDepthMaterial)p.customDepthMaterial=o.customDepthMaterial;return p}
 const placer=r=>{const g=r.g=r.o.geometry;g.boundingBox||g.computeBoundingBox();const B=g.boundingBox;B.getCenter(r.bas);B.getSize(r.dem).multiplyScalar(.5);r.el.set(r.o.matrixWorld.elements);r.n=-1}
 const emprise=(r,s)=>{if(r.n===s.n)return r;r.n=s.n;const e=r.el,{x,y,z}=r.bas,c=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]
  const sur=A=>{const m=c[0]*A.x+c[1]*A.y+c[2]*A.z,d=abs(e[0]*A.x+e[1]*A.y+e[2]*A.z)*r.dem.x+abs(e[4]*A.x+e[5]*A.y+e[6]*A.z)*r.dem.y+abs(e[8]*A.x+e[9]*A.y+e[10]*A.z)*r.dem.z;return [m-d,m+d]};[r.u0,r.u1]=sur(s.X);[r.v0,r.v1]=sur(s.Y);return r}
 function classer(o){
  if(o.isLight||o===backdrop||o===vista||o.userData.sand)return
  if(tas14.tient(o)){for(const c of o.children)if(!tas14.tient(c))classer(c);return}
  if(inerte(o)){if(o.castShadow&&!connus.has(o))inscrire(o)}
  else if(o.isMesh||o.isPoints||o.isSprite){if(o.isMesh&&!recus.has(o)){recus.add(o);O.vifs.push(o)}return}
  for(const c of o.children)classer(c)}
 let rang=0,racines=null
 O.recenser=()=>{world.updateMatrixWorld();for(const o of land.children)if(o!==town&&o!==backdrop)classer(o);for(const o of town.children)classer(o);racines=null;verifier(O.fixes.length)}
 const verifier=n=>{for(let k=0;k<n&&O.fixes.length;k++){const i=O.fixes.length-1-(rang++%O.fixes.length),r=O.fixes[i];if(!r)continue
   let p=r.o;while(p&&p!==land)p=p.parent
   if(!p){salir(r);connus.delete(r.o);O.fixes.splice(i,1);continue}
   if(r.g!==r.o.geometry&&!r.o.userData.fine14){salir(r);placer(r);salir(r)}
   const la=r.o.castShadow&&demeureLa(r);if(la!==r.la){r.la=la;salir(r)}}}
 const nouvelle=W=>{const s={n:++rangS,W:W.clone(),X:V(),Y:V(),q:new T.Quaternion(),cot:0,m:new Map()};s.X.crossVectors(haut,s.W).normalize();s.Y.crossVectors(s.W,s.X);s.q.setFromRotationMatrix(M.makeBasis(s.X,s.Y,s.W));s.cot=-s.Y.y/s.W.y;return s}
 const cle=(i,j)=>(i+4096)*8192+j+4096
 const salir=r=>{for(const s of [serie,neuve])if(s){emprise(r,s);const c=N*pas;for(let j=floor(r.v0/c);j<=floor(r.v1/c);j++)for(let i=floor(r.u0/c);i<=floor(r.u1/c);i++){const k=s.m.get(cle(i,j));if(k)k.frais=false}}}
 const salirBoite=(B,i)=>{for(const s of [serie,neuve])if(s){let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let k=0;k<8;k++){const w=toWorld(B[i+(k&1?3:0)],B[i+(k&4?5:2)]),y=B[i+(k&2?4:1)],u=w.x*s.X.x+y*s.X.y+w.z*s.X.z,v=w.x*s.Y.x+y*s.Y.y+w.z*s.Y.z;u0=min(u0,u);u1=max(u1,u);v0=min(v0,v);v1=max(v1,v)}const c=N*pas;for(let j=floor(v0/c);j<=floor(v1/c);j++)for(let q=floor(u0/c);q<=floor(u1/c);q++){const k=s.m.get(cle(q,j));if(k)k.frais=false}}}
 const rendrePlace=k=>{places.push(k.place)}
 const vider=()=>{places=[];for(let i=LX*LY-1;i>=0;i--)places.push(i);serie=neuve=null}
 O.oublier=()=>{atlas?.dispose();atlas=null;vider()}
 const preparer=(taille=ombre14.taille)=>{const c=sol.shadow.camera;D=taille;const p=(c.right-c.left)/D;if(!atlas){atlas=new T.FramebufferTexture(N*LX,N*LY);atlas.minFilter=atlas.magFilter=T.NearestFilter;atlas.generateMipmaps=false;R.initTexture(atlas);u.atlas.value=atlas;vider()}
  if(p!==pas){pas=p;vider();const h=N*pas/2;Object.assign(oeilT,{left:-h,right:h,top:h,bottom:-h});oeilT.updateProjectionMatrix()}}
 const placeLibre=(s,ci,cj)=>{if(places.length)return places.pop();let pire=null,ou=null,D=-1;for(const q of [serie,neuve])if(q)for(const [n,k] of q.m){if(k.vu>=image-1)continue;const d=(q===s?0:1e3)+hypot(k.i-ci,k.j-cj);if(d>D){D=d;pire=n;ou=q}}if(!ou)return -1;const k=ou.m.get(pire);ou.m.delete(pire);return k.place}
 const tirer=(s,i,j,ci,cj)=>{
  let k=s.m.get(cle(i,j));if(!k){const p=placeLibre(s,ci,cj);if(p<0)return null;k={i,j,place:p,frais:false,vu:image,w:0};s.m.set(cle(i,j),k)}
  const c=N*pas,u0=i*c,v0=j*c,L=[];for(const r of O.fixes)if(r.la&&!r.mobile){emprise(r,s);if(r.u1>u0&&r.u0<u0+c&&r.v1>v0&&r.v0<v0+c)L.push(tenue(r))}
  L.push(...tas14.pourOmbre(s.X,s.Y,u0,u0+c,v0,v0+c))
  k.w=(v0+c/2)*s.cot+27;oeilT.position.set(0,0,0).addScaledVector(s.X,u0+c/2).addScaledVector(s.Y,v0+c/2).addScaledVector(s.W,k.w);oeilT.quaternion.copy(s.q);oeilT.updateMatrixWorld()
  const avant=R.getRenderTarget();try{rendre.call(S,[lampe],scene(L),rienVu);R.setRenderTarget(abri.map);R.state.bindTexture(gl.TEXTURE_2D,R.properties.get(atlas).__webglTexture);gl.copyTexSubImage2D(gl.TEXTURE_2D,0,k.place%LX*N,floor(k.place/LX)*N,0,0,N,N);R.state.unbindTexture()}finally{R.setRenderTarget(avant)}
  k.frais=true;O.refaits++;return k}
 const faux=scene([pose]),W=V(),cible=V(),avantC=V(),ombre=sol.shadow,matrices=ombre.updateMatrices
 ombre.updateMatrices=function(l){if(!tient)return matrices.call(this,l);M.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);this._frustum.setFromProjectionMatrix(M);this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(M)}
 const vivant=(o,X,Z)=>{
  if(o.isInstancedMesh){if(o.userData.partout&&!o.userData.q&&hypot(X,Z)>36)return false}else{const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const {center:{x,y,z},radius}=g.boundingSphere,e=o.matrixWorld.elements,L=15+min(radius,40);if(abs(e[0]*x+e[4]*y+e[8]*z+e[12]-X)>L||abs(e[2]*x+e[6]*y+e[10]*z+e[14]-Z)>L)return false}
  let q=o;for(;q&&q!==land;q=q.parent)if(!q.visible)return false;return !!q}
 const morceaux=new WeakMap(),ombrer=(m,g)=>{let p=morceaux.get(m);if(!p){p=coquille14(m);if(m.isSkinnedMesh)p.frustumCulled=false;morceaux.set(m,p)}p.geometry=g;p.material=m.material;p.castShadow=true;if(m.isInstancedMesh){p.count=m.count;p.instanceMatrix=m.instanceMatrix;p.boundingSphere=m.boundingSphere}if(m.customDepthMaterial!==p.customDepthMaterial)p.customDepthMaterial=m.customDepthMaterial;return p}
 const alleger14=o=>{if(!O.gens||O.gens.size!==folk.length)O.gens=new Map(folk.map(n=>[n.m,n]));if(o.children.length)return o;const n=O.gens.get(o);return ombrer(o,n?.leger||fins14.ombre(o))}
 O.dessiner=(lampes,camera9)=>{const auto=S.autoUpdate;S.autoUpdate=true;try{peindre(lampes,camera9)}finally{S.autoUpdate=auto}}
 const peindre=(lampes,camera9)=>{
  image++;preparer();const X=cible.setFromMatrixPosition(sol.target.matrixWorld).x,Z=cible.z;W.setFromMatrixPosition(sol.matrixWorld).sub(cible);const loin=W.length();W.multiplyScalar(1/loin)
  if(!O.fixes.length||O.arecenser){O.arecenser=false;O.recenser()}
  if(!serie)serie=nouvelle(W)
  const ecart=1-serie.W.dot(W),bouge=1-avantC.dot(W);avantC.copy(W)
  if(ecart<2e-6){if(neuve){for(const k of neuve.m.values())rendrePlace(k);neuve=null}}
  else if(!neuve&&(bouge<1e-9||ecart>3e-4)||neuve&&1-neuve.W.dot(W)>3e-4){if(neuve)for(const k of neuve.m.values())rendrePlace(k);neuve=nouvelle(W)}
  const c=N,fenetre=(s,f)=>{const a9=Math.round(cible.dot(s.X)/pas)-D/2,b9=Math.round(cible.dot(s.Y)/pas)-D/2;return f(a9,b9,floor(a9/c),floor(b9/c))}
  let tires=0;const complet=(s,force)=>fenetre(s,(a9,b9,i0,j0)=>{let ok=true;for(let j=j0;j<=j0+2;j++)for(let i=i0;i<=i0+2;i++){if(i*c>=a9+D||j*c>=b9+D)continue;let k=s.m.get(cle(i,j));if(k)k.vu=image;if(!k&&s===serie||(!k||!k.frais)&&(force||tires<1)){k=tirer(s,i,j,i0+1,j0+1)||k;tires++;if(k)k.vu=image}if(!k||!k.frais)ok=false}return ok})
  const c9=N*pas,U=cible.dot(serie.X),V9=cible.dot(serie.Y),R9=D*pas/2+2,mobiles=[]
  for(const r of O.fixes){if(r.n!==serie.n)emprise(r,serie);if(r.u1<U-R9||r.u0>U+R9||r.v1<V9-R9||r.v0>V9+R9){if(r.mobile&&t-r.calme>2){r.mobile=false;placer(r);salir(r)}continue}
   const e=r.o.matrixWorld.elements,w=r.el;if(abs(e[12]-w[12])+abs(e[13]-w[13])+abs(e[14]-w[14])+abs(e[0]-w[0])+abs(e[8]-w[8])+abs(e[5]-w[5])+abs(e[1]-w[1])>4e-4){if(!r.mobile){r.mobile=true;salir(r)}placer(r);r.calme=t}
   else if(r.mobile&&t-r.calme>1.5){r.mobile=false;salir(r);if(r.la)O.presse=image}
   if(r.mobile&&r.la)mobiles.push(tenue(r))}
  tas14.saisons?.(salirBoite);verifier(12);if(racines===null||image%3===0){const L=town.children;racines=((racines??-1)+1)%max(1,L.length);const o=L[racines];if(o&&!connus.has(o)&&!recus.has(o))classer(o)}
  if(neuve&&complet(neuve)){for(const k of serie.m.values())rendrePlace(k);serie=neuve;neuve=null}
  complet(serie,O.presse===image)
  if(!tires&&!neuve)fenetre(serie,(a9,b9,i0,j0)=>{const vx=a.x-a.prevX,vz=a.z-a.prevZ,su=(vx*serie.X.x+vz*serie.X.z)*90/pas,sv=(vx*serie.Y.x+vz*serie.Y.z)*90/pas,mu=(a9+D/2+su)/c,mv=(b9+D/2+sv)/c;let best=null,B=2.1;for(let j=j0-1;j<=j0+3;j++)for(let i=i0-1;i<=i0+3;i++){const k=serie.m.get(cle(i,j));if(k&&k.frais)continue;const d=hypot(i+.5-mu,j+.5-mv);if(d<B){B=d;best=[i,j]}}if(best)tirer(serie,best[0],best[1],i0+1,j0+1)})
  fenetre(serie,(a9,b9,i0,j0)=>{
   const C9=ombre.camera,w=cible.dot(serie.W)+loin,portee9=C9.far-C9.near,T9=oeilT.far-oeilT.near;C9.position.set(0,0,0).addScaledVector(serie.X,(a9+D/2)*pas).addScaledVector(serie.Y,(b9+D/2)*pas).addScaledVector(serie.W,w);C9.quaternion.copy(serie.q);C9.updateMatrixWorld()
   u.coin.value.set(a9,b9);u.base.value.set(i0,j0);u.ech.value=T9/portee9
   for(let j=0;j<3;j++)for(let i=0;i<3;i++){const k=serie.m.get(cle(i0+i,j0+j)),q=u.cases.value[j*3+i];if(k&&k.frais!==undefined&&k.w)q.set(k.place%LX*N,floor(k.place/LX)*N,(w-k.w+oeilT.near-C9.near)/portee9,1);else q.set(0,0,0,0)}})
  const L=faux.children;L.length=1;for(const o of tas14.plate?tas14.enfants:world.children)if(o!==land&&o.visible&&!o.isLight&&(o!==b.root||b.enVille)){
   if(!tas14.plate){L.push(o);continue}
   if(o.isGroup&&hypot(o.position.x-X,o.position.z-Z)>19)continue
   for(const {o:m} of tas14.mailles(o))if(m.isMesh&&m.castShadow&&tas14.montre(m,o))L.push(ombrer(m,fins14.ombre(m)))}
  for(const o of O.vifs)if(o.castShadow&&vivant(o,X,Z))L.push(alleger14(o))
  for(const p of mobiles)L.push(p)
  tient=true;try{rendre.call(S,lampes,faux,camera9)}finally{tient=false}
 }
 let repetee=false,hote=null;O.avance=()=>{
  if(!O.on||S.type===T.VSMShadowMap||gl.isContextLost()||!aisance.jouer)return false
  if(!O.fixes.length||O.arecenser){O.arecenser=false;O.recenser();return true}
  let reste=false;hote=()=>{reste=avancer()};try{aisance.jouer(pose,true)}finally{hote=null}return reste}
 const avancer=()=>{
  image++;preparer(min(1024,ombre14.taille));sol.updateWorldMatrix(true,false);sol.target.updateWorldMatrix(true,false);cible.setFromMatrixPosition(sol.target.matrixWorld);W.setFromMatrixPosition(sol.matrixWorld).sub(cible).normalize()
  if(serie&&1-serie.W.dot(W)>3e-4)vider();if(!serie)serie=nouvelle(W)
  const a9=Math.round(cible.dot(serie.X)/pas),b9=Math.round(cible.dot(serie.Y)/pas),i0=floor((a9-D/2)/N),j0=floor((b9-D/2)/N);let best=null,B=1e9
  for(let j=j0;j<=j0+2;j++)for(let i=i0;i<=i0+2;i++){if(i*N>=a9+D/2||j*N>=b9+D/2)continue;const k=serie.m.get(cle(i,j));if(k){k.vu=image;if(k.frais)continue}const d=hypot((i+.5)*N-a9,(j+.5)*N-b9);if(d<B){B=d;best=[i,j]}}
  if(best){tirer(serie,best[0],best[1],i0+1,j0+1);return true}
  if(repetee)return false
  repetee=true;changer(true);try{O.dessiner([sol],camera)}finally{changer(false)}return true}
 const regler=ombre14.regler;let sienne=0;ombre14.regler=n=>{if(!sienne){regler(n);return}sienne=n;regler(min(1024,n))}
 const changer=chezNous=>{if(chezNous===!!sienne)return;const n=ombre14.taille;if(chezNous){sienne=n;if(n>1024)regler(1024)}else{const q=sienne;sienne=0;if(q!==n)regler(q)}}
 const confier=()=>{if(nettete.on&&!gl.isContextLost()){gl.flush();O.confiees=(O.confiees||0)+1}}
 S.render=function(lampes,s,c){
  if(hote){const f=hote;hote=null;f();return}
  if(O.on&&s===world&&c===camera&&roam.active&&!roomNow&&town.visible&&lampes.length===1&&lampes[0]===sol&&(S.autoUpdate||S.needsUpdate)&&S.type!==T.VSMShadowMap){changer(true);O.dessiner(lampes,c);confier();return}
  if(s===world&&c===camera&&(S.autoUpdate||S.needsUpdate)){changer(false);if(typeof formesduel==='object')formesduel.ombre(()=>rendre.call(this,lampes,s,c));else rendre.call(this,lampes,s,c);confier();return}
  return rendre.call(this,lampes,s,c)}
 aisance.figurants?.push(pose)
 listeners.push((nom,e)=>{if(nom==='tas'){O.fixes=O.fixes.filter(r=>!tas14.tient(r.o));return}
  if(nom==='town'){O.arecenser=true;O.gens=null}else if(nom==='fete'||nom==='meuble'||nom==='temps')O.arecenser=true})
 C.addEventListener?.('webglcontextrestored',()=>{atlas=null;u.atlas.value=null;abri.map?.dispose();abri.map=null;vider()})
}
//@@ arrondi.js
'use strict'
const arrondi={on:true,faites:0,file:[],fines:new Map()}
{
 const Z=arrondi,FINES=Z.fines,PAR=new WeakMap(),VAR=new WeakMap(),COIN=.26,DROIT=.80,BOMBE=.12,ENCRE=8
 Z.faire=function*(g){
  const I=g.index.array,nT=min(g.index.count,g.drawRange.count),nI=nT-nT%3,A=g.attributes;if(!A.normal||A.position.itemSize!==3||A.position.isInterleavedBufferAttribute)return null
  const P=A.position.array,N=A.normal.array,D9=A.dye?.array,Np=A.normal.normalized?1/127:1,n=A.position.count,W=new Int32Array(n);let w=0
  {const m=new Map(),q=v=>Math.round(v*8192)+65536;for(let i=0;i<n;i++){const k=(q(P[i*3])*131072+q(P[i*3+1]))*131072+q(P[i*3+2]);let r=m.get(k);if(r===undefined)m.set(k,r=w++);W[i]=r;if(i%3000===2999)yield}}
  const E=new Map(),G=new Map(),T=new Int32Array(nI),ea=[],eb=[],eg=[],en=[],gc=[];
  for(let i=0;i<nI;i+=3){for(let j=0;j<3;j++){const a=I[i+j],b=I[i+(j+1)%3],x=min(a,b),y=max(a,b),k=x*n+y;let e=E.get(k);if(e===undefined){E.set(k,e=ea.length);const wa=W[a],wb=W[b],s=wa<wb;ea.push(s?a:b);eb.push(s?b:a);en.push(0);const K=min(wa,wb)*w+max(wa,wb);let r=G.get(K);if(r===undefined){G.set(K,r=gc.length);gc.push([e])}else gc[r].push(e);eg.push(r)}en[e]++;T[i+j]=e}if(i%6000===5997)yield}
  const nG=gc.length,vive=new Uint8Array(nG),T0=new Int32Array(w).fill(-1),Tn=[],Tv=[],Cn=new Uint8Array(w),mx=new Float32Array(nG*3),ou=new Int32Array(w);for(let i=0;i<n;i++)ou[W[i]]=i
  const cote=(e,o)=>{const a=ea[e]*3,b=eb[e]*3;o[0]=(N[a]+N[b])*Np;o[1]=(N[a+1]+N[b+1])*Np;o[2]=(N[a+2]+N[b+2])*Np;const l=hypot(o[0],o[1],o[2])||1;o[0]/=l;o[1]/=l;o[2]/=l;return o},n1=[0,0,0],n2=[0,0,0]
  for(let r=0;r<nG;r++){if(r%3000===2999)yield;const L=gc[r],e0=L[0],a=ea[e0]*3,b=eb[e0]*3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],l=hypot(dx,dy,dz);mx[r*3]=(P[a]+P[b])/2;mx[r*3+1]=(P[a+1]+P[b+1])/2;mx[r*3+2]=(P[a+2]+P[b+2])/2
   let lisse=false;for(const e of L)if(en[e]>1){lisse=true;break}
   if(!lisse&&L.length>1)for(let i=0;i<L.length&&!lisse;i++){cote(L[i],n1);for(let j=i+1;j<L.length;j++){cote(L[j],n2);if(n1[0]*n2[0]+n1[1]*n2[1]+n1[2]*n2[2]>.90){lisse=true;break}}}
   if(D9&&D9[ea[e0]*3]===ENCRE)continue
   if(l>1e-6&&lisse){let X=0,Y=0,H=0,c=0;for(const e of L){const p=ea[e]*3,q=eb[e]*3,w0=(dx*N[p]+dy*N[p+1]+dz*N[p+2])*Np*Np,w1=-(dx*N[q]+dy*N[q+1]+dz*N[q+2])*Np*Np;X-=w0*N[p]+w1*N[q];Y-=w0*N[p+1]+w1*N[q+1];H-=w0*N[p+2]+w1*N[q+2];c++}
    const k=1/(8*c);X*=k;Y*=k;H*=k;const d=hypot(X,Y,H),z=d>BOMBE*l?BOMBE*l/d:1;mx[r*3]+=X*z;mx[r*3+1]+=Y*z;mx[r*3+2]+=H*z}
   else if(l>1e-6){vive[r]=1;const wa=W[ea[e0]],wb=W[eb[e0]];for(const [u,v] of [[wa,wb],[wb,wa]]){Tn.push(T0[u]);Tv.push(v);T0[u]=Tn.length-1;if(Cn[u]<200)Cn[u]++}}}
  const tan=(u,v,o)=>{const p=ou[u]*3,q=ou[v]*3;let x=P[q]-P[p],y=P[q+1]-P[p+1],z=P[q+2]-P[p+2];const l=hypot(x,y,z)||1;x/=l;y/=l;z/=l;o[0]=x;o[1]=y;o[2]=z;if(Cn[u]<2)return o;let c=Cn[u]===2?COIN:DROIT,X=0,Y=0,H=0,m=0
   for(let k=T0[u];k>=0;k=Tn[k]){if(Tv[k]===v)continue;const t=ou[Tv[k]]*3,a=P[p]-P[t],b=P[p+1]-P[t+1],d=P[p+2]-P[t+2],n=hypot(a,b,d)||1,e=(x*a+y*b+z*d)/n;if(e>c){c=e;X=a/n;Y=b/n;H=d/n;m=n}}if(!m)return o
   x=x*m+X*l;y=y*m+Y*l;z=z*m+H*l;const k=hypot(x,y,z)||1;o[0]=x/k;o[1]=y/k;o[2]=z/k;return o}
  for(let r=0;r<nG;r++){if(!vive[r])continue;const e=gc[r][0],u=W[ea[e]],v=W[eb[e]],a=ou[u]*3,b=ou[v]*3,l=hypot(P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2])/8;tan(u,v,n1);tan(v,u,n2);let X=(n1[0]+n2[0])*l,Y=(n1[1]+n2[1])*l,H=(n1[2]+n2[2])*l;const d=hypot(X,Y,H),z=d>BOMBE*l*8?BOMBE*l*8/d:1;mx[r*3]+=X*z;mx[r*3+1]+=Y*z;mx[r*3+2]+=H*z;if(r%3000===2999)yield}
  const nE=ea.length,n9=n+nE,F=new T_BufferGeometry()
  for(const k in A){const B=A[k],s=B.itemSize,S=B.array,D=new S.constructor(n9*s);D.set(S.subarray(0,n*s));const entier=!(S instanceof Float32Array);F.setAttribute(k,new T_BufferAttribute(D,s,B.normalized));if(k==='skinIndex'||k==='skinWeight')continue
   for(let e=0;e<nE;e++){const a=ea[e],b=eb[e],o=(n+e)*s
    if(k==='position'){const r=eg[e]*3;D[o]=mx[r];D[o+1]=mx[r+1];D[o+2]=mx[r+2]}
    else if(k==='normal'){const X=S[a*3]+S[b*3],Y=S[a*3+1]+S[b*3+1],H=S[a*3+2]+S[b*3+2],f=(entier?127:1)/(hypot(X,Y,H)||1);D[o]=X*f;D[o+1]=Y*f;D[o+2]=H*f}
    else for(let c=0;c<s;c++){const x=S[a*s+c],y=S[b*s+c];D[o+c]=x===y||k==='dye'&&c===0?x:entier?Math.round((x+y)/2):(x+y)/2}
    if(e%6000===5999)yield}}
  if(A.skinIndex&&A.skinWeight){const si=A.skinIndex.array,sw=A.skinWeight.array,di=F.attributes.skinIndex.array,dw=F.attributes.skinWeight.array,L=[];for(let e=0;e<nE;e++){const a=ea[e]*4,b=eb[e]*4,o=(n+e)*4;let pareil=true;for(let c=0;c<4;c++)if(si[a+c]!==si[b+c]||sw[a+c]!==sw[b+c]){pareil=false;break}
    if(pareil){for(let c=0;c<4;c++){di[o+c]=si[a+c];dw[o+c]=sw[a+c]}continue}
    L.length=0;for(const q of [a,b])for(let c=0;c<4;c++){const p=sw[q+c];if(!p)continue;const x=L.find(x=>x[0]===si[q+c]);if(x)x[1]+=p;else L.push([si[q+c],p])}L.sort((x,y)=>y[1]-x[1]);L.length=min(L.length,4);const t9=L.reduce((x,y)=>x+y[1],0)||1,un=sw instanceof Float32Array?1:255;for(let c=0;c<4;c++){di[o+c]=L[c]?L[c][0]:0;dw[o+c]=L[c]?L[c][1]/t9*un:0}}yield}
  else if(A.skinIndex){const si=A.skinIndex.array,s=A.skinIndex.itemSize,di=F.attributes.skinIndex.array;for(let e=0;e<nE;e++)for(let c=0;c<s;c++)di[(n+e)*s+c]=si[ea[e]*s+c]}
  const J=new (n9>65535?Uint32Array:Uint16Array)(nI*4);for(let i=0;i<nI;i+=3){const a=I[i],b=I[i+1],c=I[i+2],x=n+T[i],y=n+T[i+1],z=n+T[i+2],o=i*4;J[o]=a;J[o+1]=x;J[o+2]=z;J[o+3]=x;J[o+4]=b;J[o+5]=y;J[o+6]=z;J[o+7]=y;J[o+8]=c;J[o+9]=x;J[o+10]=y;J[o+11]=z}
  F.setIndex(new T_BufferAttribute(J,1));for(const q of g.groups)F.addGroup(q.start*4,q.count*4,q.materialIndex);F.boundingSphere=g.boundingSphere?.clone()||null;if(F.boundingSphere)F.boundingSphere.radius*=1.02;F.name=g.name;Object.assign(F.userData,g.userData,{arrondi:true});return F
 }
 const T_BufferGeometry=THREE.BufferGeometry,T_BufferAttribute=THREE.BufferAttribute
 const intacts=new Set(['lion','crane']),laisses=new WeakSet(),porte=g=>g.attributes.dye||g.attributes.fil
 Z.inscrire=(calme=()=>true)=>{if(!Z.on||!layered||fineness<=.6)return;const portees=new Set();for(const p of fighters)p.root.traverse(o=>{if(o.isMesh){portees.add(o.geometry);portees.add(o.geometry.attributes.position)}});Z.purger(portees);Z.libres.length=0;for(const p of fighters){const h=intacts.has(p.look?.heaume)?p.worn?.heaume?.m:null;if(h)laisses.add(h.geometry);const armes=new Set(Object.values(p.weapons||{}).flatMap(w=>w?.children||[]));p.root.traverseVisible(o=>{if(!o.isMesh||o===h||armes.has(o)||o.isInstancedMesh||Array.isArray(o.material))return;const g=o.geometry;if(!g.index||g.index.count<240||g.index.count>1.2e5||!porte(g)||Z.de(g)||Z.file.some(e=>e[0]===g))return;Z.file.push([g,o.material,o.isSkinnedMesh?o:null])})}
  if(Z.file.length&&!Z.enCours){Z.enCours=true;etaler(travail(calme),'arrondi')}}
 function* travail(calme){try{while(Z.file.length){const [g,mat]=Z.file.shift();if(Z.de(g))continue;const it=Z.faire(g);let r;for(;;){while(!calme())yield 'attend';r=it.next();if(r.done)break;yield}if(r.value){Z.garder(g,r.value);aisance?.envoyer?.(new THREE.Mesh(r.value,mat))}yield}}finally{Z.enCours=false}}
 Z.garder=(g,F)=>{FINES.set(g,F);const p=g.attributes.position,B=PAR.get(p)||[];B.push({g,F});PAR.set(p,B);Z.faites++;return F}
 Z.purger=portees=>{for(const [g,F] of FINES)if(!portees.has(g)&&!portees.has(g.attributes.position)){F.dispose();FINES.delete(g);PAR.delete(g.attributes.position)}}
 Z.libres=[];Z.vifs=[];let film=null,prochain=0,enMain=null
 const bon=o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return false;const g=o.geometry,n=g.index?.count;return n>=240&&n<=1.2e5&&!!porte(g)&&!!g.attributes.normal&&!laisses.has(g)&&!(typeof formesduel==='object'&&formesduel.fine?.(g))},noter=o=>{const g=o.geometry;if(enMain?.g!==g&&!Z.vifs.some(e=>e[0]===g)&&!Z.de(g))Z.vifs.push([g,o.material])}
 Z.eparpiller=()=>{const miens=new Set();for(const p of fighters){const armes=new Set(Object.values(p.weapons||{}).flatMap(w=>w?.children||[]));p.root.traverseVisible(o=>{miens.add(o);if(!armes.has(o)&&bon(o))noter(o)})}world.traverseVisible(o=>{if(miens.has(o)||Z.libres.includes(o)||!bon(o))return;Z.libres.push(o);noter(o)})}
 Z.avancer=ms=>{const h=performance.now();while(enMain||Z.vifs.length){if(!enMain){const [g,mat]=Z.vifs.shift();if(Z.de(g))continue;enMain={g,mat,it:Z.faire(g)}}const r=enMain.it.next();if(r.done){if(r.value){Z.garder(enMain.g,r.value);aisance?.envoyer?.(new THREE.Mesh(r.value,enMain.mat))}else laisses.add(enMain.g);enMain=null}if(performance.now()-h>ms)return}}
 listeners.push(name=>{if(name!=='draw'||!Z.on||!layered||fineness<=.6)return;const S=typeof fatal==='object'?fatal.S:null,E=!S&&typeof epilogue==='object'?epilogue.en:null,F=S||E;if(F!==film){film=F;prochain=.30;Z.vifs.length=0;enMain=null;if(S)for(const p of [S.q,S.p])for(const g of [p.crin?.film,p.crin?.pres])if(g?.index?.count>=240&&g.attributes.normal&&!Z.de(g)&&!Z.vifs.some(e=>e[0]===g))Z.vifs.push([g,p.crin.m])}if(!F)return;const u=S?S.u:E.X+.30;if(u<.30){if(S&&u<0)Z.avancer(2);return}if(u>=prochain){prochain=u+.5;Z.eparpiller()}else Z.avancer(2)})
 const dedans=(b,g,c)=>{const X=b.g.index.array,Y=g.index.array,n=b.g.index.count,L=[];let j=0;for(let i=0;i<n&&j<c;i+=3)if(X[i]===Y[j]&&X[i+1]===Y[j+1]&&X[i+2]===Y[j+2]){L.push(i*4);j+=3}else if(!L.length&&i>n*.6)return null;return j<c?null:L}
 Z.de=g=>{if(!Z.on)return null;const F=FINES.get(g);if(F)return F;const B=PAR.get(g.attributes.position);if(!B||!g.index)return null;const c=min(g.index.count,g.drawRange.count);let v=VAR.get(g);if(v&&v.i===g.index&&v.iv===g.index.version&&v.c===c&&v.n===B.length)return v.F
  if(!v)VAR.set(g,v={H:null});v.i=g.index;v.iv=g.index.version;v.c=c;v.n=B.length;v.F=null
  for(const b of B){const L=dedans(b,g,c);if(!L)continue;const J=b.F.index.array;if(!v.H||v.b!==b){v.H?.dispose();const H=v.H=new T_BufferGeometry();v.b=b;for(const k in b.F.attributes)H.setAttribute(k,b.F.attributes[k]);H.setIndex(new T_BufferAttribute(new J.constructor(J.length),1));H.boundingSphere=b.F.boundingSphere}
   const D=v.H.index.array;let o=0;for(const i of L)for(let q=0;q<12;q++)D[o++]=J[i+q];v.H.setDrawRange(0,o);v.H.index.needsUpdate=true;return v.F=v.H}
  return null}
}
//@@ formes-duel.js
'use strict'
const formesduel={on:true,ecarts:[.0045,.011],lots:new WeakMap(),file:[],faites:0,gagne:[0,0],prendre:g=>g,ombre:f=>f(),inscrire(){},fine:()=>null}
if(layered&&fins14.outils){
 const O=formesduel,F=fins14,{tenable,traitsDe,os14,variante}=F.outils,MINI=F.mini*3
 const vaut=(f,g)=>f&&f.L&&f.i===g.index&&f.iv===g.index.version
 O.prendre=(g,e)=>{let f=F.lots.get(g),E=F.ecarts;if(!vaut(f,g)){f=O.lots.get(g);E=O.ecarts;if(!vaut(f,g))return g}let v=g;for(let i=0;i<E.length;i++)if(f.L[i]&&E[i]<=e)v=f.L[i];return v}
 const calme=()=>!coulisses.pret||paused||!!stage||!!veiled
 function* tailler(){try{while(O.file.length){const g=O.file.shift(),f=O.lots.get(g);if(!f||!g.attributes.position||f.i!==g.index)continue
   const it=degrossir14(g,O.ecarts.map(e=>[60,e]),{traits:traitsDe(g),autre:os14(g)});let r;for(;;){while(!calme())yield 'attend';r=it.next();if(r.done)break;yield}
   let n=g.index.count;f.L=r.value.map(I=>{if(I.length>n*.86)return null;n=I.length;return variante(g,I)});O.faites++;yield}}finally{O.enCours=false}}
 const voir=(o,f)=>{if(!o.visible)return;const g=o.geometry;if(o.isMesh&&!o.isInstancedMesh&&g.index&&g.index.count>=MINI)f(o,g);const C9=o.children;for(let i=0;i<C9.length;i++)voir(C9[i],f)}
 O.inscrire=()=>{for(const p of fighters)voir(p.root,(o,g)=>{if(O.lots.has(g)||vaut(F.lots.get(g),g)||!tenable(g))return;O.lots.set(g,{g,i:g.index,iv:g.index.version,L:null});O.file.push(g)});if(O.file.length&&!O.enCours){O.enCours=true;etaler(tailler(),'formes du duel')}if(typeof arrondi==='object')arrondi.inscrire(calme)}
 let attendre=0;listeners.push(nom=>{if(nom==='round')attendre=3;else if(nom==='draw'&&attendre&&!roam.active&&!--attendre)O.inscrire()})
 const ciselees=new Map(),fine30=new WeakMap();O.fine=g=>fine30.get(g)||null;O.ciselees=ciselees
 const oisif30=()=>paused||!!veiled||ended&&!stage;O.armer=function*(liste,matiere){for(const [type,facon] of liste){if(!forges9[type])continue;if(!oisif30())return
   const cle='arme'+type+(facon?'-'+facon:''),g=stock(cle,()=>forgeWeapon(type,facon));yield;if(fine30.has(g))continue
   const it=forger13(type,facon);let r;for(;;){while(!paused&&ended&&aisance.regarde?.())yield 'attend';if(!oisif30())return;r=it.next();if(r.done)break;yield}
   const G=r.value;fine30.set(g,G);ciselees.set(cle,[g,G]);aisance.envoyer?.(new T.Mesh(G,matiere));yield
   for(const [k,[g0,G0]] of ciselees){if(ciselees.size<7)break;if(fighters.some(p=>p.weapons?.[p.weapon]?.children[0]?.geometry===g0))continue;ciselees.delete(k);fine30.delete(g0);G0.dispose()}}}
 const L=[];let n9=0
 const milieu=V(),poser=()=>{n9=0;const point=2*Math.tan((camera.fov||49)*PI/360)/max(400,R.domElement?.height||0),chez=!!roam.active,x=camera.position.x,y=camera.position.y,z=camera.position.z;let g0=0,g1=0
  for(const p of fighters){if(chez&&p!==a)continue;const reel=hypot(p.root.position.x-x,p.root.position.y+.9-y,p.root.position.z-z)-1.1,D=chez?0:reel,fin9=typeof arrondi==='object'&&(typeof pace!=='object'||pace.leger<2),pres=fin9&&reel*point<.0013;const un=(o,g)=>{let v=g;const G=fine30.get(g);if(G){const e=o.matrixWorld.elements;if((hypot(e[12]-x,e[13]-y,e[14]-z)-.8)*point<.0017)v=G}
   if(pres&&v===g){const F9=arrondi.de(g);if(F9)v=F9}
   if(v===g){v=D>2.4?O.prendre(g,D*point*(o.userData.court29?1.42:1.3)):g;o.userData.court29=v!==g}const w=L[n9]||(L[n9]=[null,null,null]);w[0]=o;w[1]=g;w[2]=v;n9++;if(v!==g){o.geometry=v;g0+=g.index.count-v.index.count}};voir(p.root,un);if(p.sword?.parent===world)voir(p.sword,un)}O.gagne[0]=g0/3
  if(typeof arrondi==='object'&&(typeof pace!=='object'||pace.leger<2))for(const o of arrondi.libres){if(!o.visible||!o.parent)continue;const e=o.matrixWorld.elements;if((hypot(e[12]-x,e[13]-y,e[14]-z)-1.1)*point>.0013)continue;const g=o.geometry,F9=arrondi.de(g);if(!F9)continue;const w=L[n9]||(L[n9]=[null,null,null]);w[0]=o;w[1]=g;w[2]=F9;n9++;o.geometry=F9}}
 const rendreV=()=>{for(let i=0;i<n9;i++){const w=L[i];w[0].geometry=w[1];w[0]=w[1]=w[2]=null}n9=0}
 O.avec=f=>{poser();try{return f()}finally{rendreV()}};O.sombre=o=>{for(let i=0;i<n9;i++)if(L[i][0]===o)return O.prendre(L[i][1],.0111);return o.geometry}
 O.ombre=f=>{if(!n9)return f();let g1=0;for(let i=0;i<n9;i++){const [o,g]=L[i];if(o.castShadow){const v=O.prendre(g,.0111);o.geometry=v;if(v!==g)g1+=g.index.count-v.index.count}}O.gagne[1]=g1/3;try{return f()}finally{for(let i=0;i<n9;i++)L[i][0].geometry=L[i][2]}}
 const dessine=R.render;R.render=function(s,c){if(s!==world||c!==camera||!O.on||roam.active&&!roomNow)return dessine.apply(this,arguments);poser();try{return dessine.apply(this,arguments)}finally{rendreV()}}
}
//@@ trousseau.js
'use strict'
const refaites15=new Set(['pont2','gradins']),refaite15=r=>!!r&&refaites15.has(r.k==='chez'?r.foyer:r.k)
const peau15=(w,d,e,creux=.16,carre=5)=>{const f=(a,b)=>{const q=hypot(a,b),h=(max(0,1-abs(a)**carre)*max(0,1-abs(b)**carre))**.42,r=.020*sin(atan2(b,a)*4)**2*q*q*(1-q*.5);return [a*w/2*(1-.05*(1-b*b)),e*.42+e*.58*h*(1-creux*Math.exp(-(a*a+b*b)*3.2))+r*e,b*d/2*(1-.05*(1-a*a))]};return (a,b)=>{const h=.02,p=f(a,b);return {p,n:v13.un(v13.croix(v13.moins(f(a,b+h),f(a,b-h)),v13.moins(f(a+h,b),f(a-h,b))))}}}
const plat15=(x,y,z,s,ry=0)=>{const c=cos(ry),q=sin(ry);return (a,b)=>({p:[x+(c*a+q*b)*s,y,z+(-q*a+c*b)*s],n:[0,1,0]})}
const mur15=(x,y,z,s)=>(a,b)=>({p:[x+a*s,y+b*s,z],n:[0,0,-1]})
let brode15=g9.etoffe
const marque15=(l,fn)=>{const a=brode15;brode15=l;try{fn()}finally{brode15=a}}
const tache15=(M,L,p,c,{l=brode15,k=1,o=null,dz=.0028}={})=>{const n=L.length,q=o||[L.reduce((s,v)=>s+v[0],0)/n,L.reduce((s,v)=>s+v[1],0)/n],m=M.n,v=(a,b,k)=>{const {p:P,n:N}=p(a,b);M.vert(...v13.plus(P,N,dz),...N,a*.2,b*.2,l,0,0,k)};M.color(c);v(q[0],q[1],k*1.08);for(const [a,b] of L)v(a,b,k*.92);for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const fil15=(M,L,p,w,c,{l=brode15,o=0,dz=.0034}={})=>{const R9=L.map(q=>p(q[0],q[1]));galon13(M,R9.map(r=>r.p),w,R9.map(r=>r.n),c,l,{o,dz})}
const tour15=(n,r,x=0,y=0,h=0)=>Array.from({length:n+1},(_,i)=>[x+sin(h+i*tau/n)*r,y+cos(h+i*tau/n)*r])
const ourlet15=(M,p,r,w,c,o=0,n=4)=>{const L=[],K=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++)for(let j=0;j<n;j++)L.push([mix(K[i][0],K[(i+1)%4][0],j/n)*r,mix(K[i][1],K[(i+1)%4][1],j/n)*r]);L.push(L[0]);fil15(M,L,p,w,c,{o})}
const folle15=(M,p,x,y,h,L,W,c)=>{const s=sin(h),k=cos(h),q=(u,v)=>[x+s*u+k*v,y+k*u-s*v];tache15(M,[q(0,0),q(L*.45,W),q(L,0),q(L*.45,-W)],p,c)}
const motifs15={
 rose(M,p,c,c2,s=1){for(const h of [.55,2.65,4.72]){folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h+.35,.36*s,.10*s,0x5f8a4a);folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h-.45,.30*s,.09*s,0x79a35c)}for(let i=0;i<6;i++){const h=i*tau/6,q=(u,r)=>[sin(h+u)*r*s,cos(h+u)*r*s];tache15(M,[q(0,.08),q(-.46,.32),q(-.34,.54),q(0,.60),q(.34,.54),q(.46,.32)],p,i%2?c:mixColor(c,0xffffff,.22),{dz:.0036})}tache15(M,rond13(0,0,.17*s,8),p,c2,{dz:.0050})},
 etoile(M,p,c,c2,s=1){for(const [P,q] of etoile13(.70*s,c,mixColor(c,0,.28),{n:8,r2:.42}))tache15(M,P,p,q,{o:P[0]});tache15(M,rond13(0,0,.13*s,7),p,c2,{dz:.0045});for(let i=0;i<8;i++){const h=(i+.5)*tau/8;tache15(M,rond13(sin(h)*.62*s,cos(h)*.62*s,.055*s,5),p,c2)}},
 coeur(M,p,c,c2,s=1){const L=Array.from({length:14},(_,i)=>{const h=i*tau/14;return [sin(h)**3*.52*s,(.45*cos(h)-.18*cos(2*h)-.07*cos(3*h)-.03*cos(4*h)+.02)*s]});tache15(M,L,p,c,{o:[0,.06*s]});for(const q of [-1,1]){folle15(M,p,q*.10*s,-.50*s,q*1.15,.46*s,.09*s,0x5f8a4a);folle15(M,p,q*.62*s,-.10*s,q*.35,.40*s,.08*s,0x79a35c)}tache15(M,rond13(0,.10*s,.10*s,6),p,c2,{dz:.0045})},
 pont(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]),arc=[];for(let i=0;i<=8;i++){const h=-PI/2+PI*i/8;arc.push([sin(h)*.40*s,(cos(h)*.44-.32)*s])}fil15(M,arc,p,.030,c);tache15(M,q([[-.86,.12],[.86,.12],[.86,.26],[-.86,.26]]),p,c);for(const u of [-1,1]){tache15(M,q([[u*.52,-.34],[u*.80,-.34],[u*.80,.60],[u*.52,.60]]),p,c);tache15(M,q([[u*.45,.58],[u*.87,.58],[u*.66,.92]]),p,c2,{dz:.0038});tache15(M,q([[u*.61,.34],[u*.71,.34],[u*.71,.48],[u*.61,.48]]),p,0x2a2430,{dz:.0045})}for(const y of [-.52,-.70])fil15(M,Array.from({length:9},(_,i)=>[(-.80+i*.20)*s,(y+.05*(i%2))*s]),p,.012,c2)},
 clef(M,p,c,c2,s=1){fil15(M,tour15(10,.22*s,0,.46*s),p,.022,c);tache15(M,[[-.05*s,.26*s],[.05*s,.26*s],[.05*s,-.66*s],[-.05*s,-.66*s]],p,c);for(const y of [-.38,-.58])tache15(M,[[.05*s,(y-.06)*s],[.28*s,(y-.06)*s],[.28*s,(y+.06)*s],[.05*s,(y+.06)*s]],p,c);for(const u of [-1,1])for(const y of [-.30,.05])folle15(M,p,u*.14*s,y*s,u*1.0,.40*s,.09*s,c2)},
 oiseau(M,p,c,c2,s=1){tache15(M,Array.from({length:12},(_,i)=>{const h=i*tau/12;return [(sin(h)*.42-.02)*s,(cos(h)*.26-.06)*s]}),p,c);tache15(M,rond13(.34*s,.26*s,.19*s,9),p,c,{dz:.0034});tache15(M,[[-.36*s,.02*s],[-.82*s,.26*s],[-.78*s,-.02*s],[-.40*s,-.16*s]],p,mixColor(c,0,.22));tache15(M,[[.50*s,.32*s],[.72*s,.24*s],[.50*s,.18*s]],p,0xe8a23c);tache15(M,[[.18*s,.02*s],[-.10*s,.12*s],[-.42*s,-.04*s],[-.10*s,-.18*s]],p,c2,{dz:.0045});tache15(M,rond13(.39*s,.31*s,.035*s,5),p,0x1c1820,{dz:.0050});fil15(M,[[-.70,-.50],[-.30,-.40],[.20,-.48],[.70,-.40]].map(q=>q.map(v=>v*s)),p,.014,0x7a5a34);for(const [x,h] of [[-.45,.6],[.05,-.5],[.42,.5]])folle15(M,p,x*s,-.44*s,h,.28*s,.08*s,0x5f8a4a)},
 heaume(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]);tache15(M,q([[-.38,-.50],[.38,-.50],[.46,.05],[.34,.36],[0,.48],[-.34,.36],[-.46,.05]]),p,c,{o:[0,0]});tache15(M,q([[-.32,-.02],[.32,-.02],[.32,.10],[-.32,.10]]),p,0x1c1820,{dz:.0042});tache15(M,q([[-.045,-.50],[.045,-.50],[.045,.46],[-.045,.46]]),p,c2,{dz:.0038});for(let i=0;i<4;i++)folle15(M,p,.02*s,.44*s,-.25-i*.42,(.62-.06*i)*s,.10*s,i%2?0xb8332c:0xd8503c)},
 raies(M,p,c,c2){for(const [a,q] of [[-.60,c],[-.30,c2],[0,c],[.30,c2],[.60,c]])fil15(M,Array.from({length:6},(_,i)=>[a,-.88+i*.352]),p,q===c?.040:.016,q)},
 lacis(M,p,c,c2){for(const s of [-1,1])for(const o of [-.8,0,.8])fil15(M,Array.from({length:7},(_,i)=>{const u=-.86+i*.2867;return [u,clamp(s*u+o,-.86,.86)]}).filter(([u,v])=>abs(v)<.86||abs(s*u+o)<.95),p,.009,c);for(const [x,y] of [[0,0],[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4],[.8,0],[-.8,0],[0,.8],[0,-.8]])if(max(abs(x),abs(y))<.7||x*y===0)tache15(M,rond13(x*.98,y*.98,.075,6),p,c2,{dz:.0045})}}
const coussin15=(M,x,y,z,w,d,e,c,{ry=0,rx=0,rz=0,motif=null,c2=0xf3e2b8,c3=0xd8a23c,passe=orvif13,gland=null,creux=.16,n=7,dessous=false,l=g9.velours,galon=true,s=.92,carre=2.5}={})=>{coussin13(M,x,y,z,w,d,e,c,{ry,rx,rz,l,passe,gland,creux,n,dessous,carre,coins4:gland!==null});if(!motif&&!galon)return;M.at(x,y,z,ry,()=>{const p=peau15(w,d,e,creux,carre);if(galon)ourlet15(M,p,.82,.010,c3);if(motif)motifs15[motif](M,p,c2,c3,s*.86)},{rx,rz})}
const souple15=(P,k=2)=>fil13(P,k).map(p=>[p[0],p[1]])
const miroir15=P=>[...P,...P.slice().reverse().filter(p=>abs(p[0])>1e-4).map(([x,y])=>[-x,y])]
const fut15=(M,x,y,z,P,c,n=9,l=g9.bois)=>M.lathe(x,y,z,P,c,l,n)
const pomme15=(M,x,y,z,r,c,l=g9.bois,n=8)=>M.lathe(x,y,z,[[r*.50,0],[r*.62,r*.22],[r*.46,r*.42],[r*.92,r*.86],[r,r*1.30],[r*.84,r*1.78],[r*.36,r*2.10],[0,r*2.16]],c,l,n)
function vantail15(M,w,h,arc,c,{n=5,fer=0x4a4652}={}){
 const R9=w/2+.02,H=x=>arc?h-R9+sqrt(max(0,R9*R9-(x-w/2)**2)):h,e=.030,X=w*.80,fleur=[[0,-.034],[X*.55,-.024],[X-.090,-.016],[X-.074,-.048],[X-.034,-.042],[X-.036,-.014],[X,0],[X-.036,.014],[X-.034,.042],[X-.074,.048],[X-.090,.016],[X*.55,.024],[0,.034]]
 for(let i=0;i<n;i++){const x0=w*i/n+(i?.0025:0),x1=w*(i+1)/n-(i<n-1?.0025:0),P=[[x0,.02],[x1,.02]];for(let j=0,m=arc?3:1;j<=m;j++){const x=mix(x1,x0,j/m);P.push([x,H(x)])}M.at(0,0,-e,0,()=>decoupe13(M,P,2*e,mixColor(c,i%2?0x1c0f0a:0xffe2b0,[.05,.12,.02,.09,.07][i%5]),{b:.007}))}
 for(const f of [0,1])M.at(f*w,0,0,f*PI,()=>M.at(0,0,-e-.009,0,()=>{const q=x=>f?w-x:x
  for(const y of [h*.19,h*.68]){decoupe13(M,fleur.map(([a,b])=>[q(a),y+b]),.009,fer,{l:g9.metal,b:.003,dos:false});for(const x of [.05,w*.22,w*.40,w*.57])clou13(M,[q(x),y,0],[0,0,-1],.012,fer,g9.metal,6)}
  const x=q(w-.115),y=h*.455;decoupe13(M,[[0,.085],[.030,.062],[.026,-.050],[0,-.078],[-.026,-.050],[-.030,.062]].map(([a,b])=>[x+a,y+b]),.008,0xb8862f,{l:g9.metal,b:.003,dos:false});M.ball(x,y+.030,-.012,.015,.015,.014,0xd9a441,g9.metal,8);ring3(M,x,y-.022,-.016,.046,.0065,0xd9a441,g9.metal,14,{rx:PI/2})}))
}
const listel15=(M,x,y,z,L,h,d,c,{k=1,l=g9.bois,bouts=true}={})=>{const P=[[0,0],[d*.35,0],[d*.50,h*.22],[d*.95,h*.46],[d,h*.62],[d*.86,h*.80],[d*.86,h],[0,h]],X=L/2;for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[e,f]=P[i+1],D=hypot(e-a,f-b);if(D<1e-4)continue;face13(M,[[x-X,y+b,z-a],[x+X,y+b,z-a],[x+X,y+f,z-e],[x-X,y+f,z-e]],[0,-(e-a)/D,-(f-b)/D],[[-X,-D/2],[X,-D/2],[X,D/2],[-X,D/2]],c,l,{mes:[X,D/2],k})}if(bouts)for(const s of [-1,1]){M.color(c);const m=M.n;for(const [a,b] of P)M.vert(x+s*X,y+b,z-a,s,0,0,a,b,l,0,0,.86*k);for(let i=1;i<P.length-1;i++)facette13(M,m,m+i,m+i+1)}}
function banc15(M,{w=1.72,h=1.42,bois=noyer13,clair=chene13,galette=0x1f3f7a,coussins=[[0x1f3f7a,'pont'],[0xd8a23c,'clef'],[0x1f3f7a,'pont']],fond=.62,dos=true}={}){
 const X=w/2-.045,F=fond/2,P=[[-F,0],[-F*.62,0],...souple15([[-F*.52,.035],[0,.080],[F*.52,.035]],3),[F*.62,0],[F,0],...souple15([[F*1.02,.10],[F*.90,.26],[F*.96,.44],[F*1.04,.58],[F*1.03,.68],[F*.84,.735],[F*.52,.715],[F*.12,.735],[-F*.22,.82],[-F*.40,.98],[-F*.46,h*.82],[-F*.60,h*.95],[-F*.84,h],[-F,h*.965]],2)]
 for(const s of [-1,1]){M.at(s*X-.035,0,0,PI/2,()=>decoupe13(M,P,.070,bois,{b:.007}));for(const u of [-1,1])M.at(s*X+u*.0362,.44,-.02,0,()=>M.at(0,0,0,-u*PI/2,()=>incruste13(M,etoile13(.085,poirier13,loupe13,{n:8,r2:.40}),(a,b)=>[a,b,0],[0,0,-1])));clou13(M,[s*X,.655,-F*1.045],[0,0,-1],.020,or13b,g9.metal,8)}
 const L=2*X-.07,n=max(2,Math.round(L/.52)),b=L/n
 M.box(0,.235,.02,L,.36,fond-.12,mixColor(bois,0,.30),g9.bois,{skip:'tuf'});for(let i=0;i<n;i++)panneau13(M,-L/2+b*(i+.5),.245,-fond/2+.055,b,.33,{c:bois,c2:clair,b:.045,chevilles:false});listel15(M,0,.050,-fond/2+.060,L,.050,.022,mixColor(bois,0,.16));listel15(M,0,.396,-fond/2+.058,L,.022,.018,bois)
 plateau13(M,rect13(L,fond+.02),.418,.036,clair,{lt:g9.planche})
 const zd=fond/2-.055,Y0=.47,Y1=h-.20,m=max(3,Math.round(L/.42)),e=L/m;M.at(0,0,zd,0,()=>{for(let i=0;i<m;i++){const x=-L/2+e*(i+.5);panneau13(M,x,(Y0+Y1)/2,0,e,Y1-Y0,{c:bois,c2:clair,b:.040,chevilles:false});const p=mur15(x,Y1-.19,.0008,.105);marque15(g9.bois,()=>motifs15[i%2?'clef':'etoile'](M,p,poirier13,loupe13,.9))}
  frise12(M,0,Y1+.045,-.004,L,.075,orn9.entrelacs,clair,g9.bois);listel15(M,0,Y1+.085,0,L,.030,.034,bois,{bouts:false});listel15(M,0,Y1-.004,0,L,.014,.012,bois,{bouts:false})
  if(dos){M.at(0,0,.052,PI,()=>{for(let i=0;i<m;i++)panneau13(M,-L/2+e*(i+.5),(Y0+Y1)/2-.02,0,e,Y1-Y0+.04,{c:bois,c2:mixColor(clair,bois,.4),b:.050,chevilles:false});M.box(0,Y1+.065,0,L,.13,.002,bois,g9.bois,{skip:'lrtub'})})}
  M.at(0,Y1+.110,-.016,0,()=>decoupe13(M,miroir15([[0,.150],...souple15([[.10,.138],[.17,.086],[.30,.070],[L*.36,.052],[L/2-.03,.070],[L/2+.02,.046]],2),[L/2+.02,0]]).reverse(),.064,bois,{b:.007}));coquille13(M,0,Y1+.150,-.020,.074,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.155,Y1+.150,-.018,.026,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})})
 if(galette!==null)coussin13(M,0,.452,-.030,L-.03,fond-.12,.078,galette,{creux:.05,n:7,coins:.02})
 coussins.forEach(([c,motif,c2,c3],i)=>{const k=coussins.length,x=(i-(k-1)/2)*min(.50,(L-.44)/max(1,k-1)),r=[.10,-.07,.05,-.12][i%4];coussin15(M,x,.51+.180,zd-.020-.012*(i%2),.41,.41,.215,c,{rx:-PI/2+.27,rz:r,motif,c2:c2??0xf3e2b8,c3:c3??0xe0b04c,creux:.10,dessous:true})})}
const treteau15=(M,x,h,d,bois,clair)=>{const D=d*.40;M.at(x-.027,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.085],[.10,.085],...souple15([[.125,.13],[.085,.20],[.050,.27],[.075,.33],[.135,.40],[.150,.47],[.105,.54],[.090,h-.115],[.150,h-.085]],2),[.150,h-.07],[0,h-.07]]).filter((p,i,L)=>!i||p[0]!==L[i-1][0]||p[1]!==L[i-1][1]).reverse(),.054,clair,{b:.007}))
 M.at(x-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.030],[D*.55,.030],[D*.70,0],...souple15([[D+.02,0],[D+.05,.028],[D+.035,.062],[D*.80,.080],[D*.45,.100]],2),[0,.105]]).reverse(),.090,bois,{b:.007}))
 pave13(M,x,h-.045,0,.10,.075,d*.80,bois);for(const s of [-1,1])clou13(M,[x+s*.029,h*.52,0],[s,0,0],.026,poirier13,g9.bois,8)}
function chemin15(M,{w=1.8,y=.785,l=.36,L9=.20,c=0x7a2430,c2=0xe0b04c,motif='losange'}={}){
 const T9=w+2*L9,X=w/2+.012,S=u=>(u-.5)*T9,f=(u,v)=>{const s=S(u),a=abs(s),q=Math.sign(s),b=(v-.5)*l;if(a<X-.02)return [s,y+.004,b];const t9=clamp((a-X+.02)/.04),d=max(0,a-X);return [q*(X-.012+.016*t9+.010*sin(b*26+q)*clamp(d/.16)),y+.004-max(0,a-X+.012)*(t9>.99?1:t9*.7),b*(1+.05*clamp(d/L9))]}
 nappe13(M,22,4,f,c,g9.etoffe,{vers:[0,1,0],uv:[T9,l],k:(u,v)=>(abs(S(u))>X?.90+.12*sin((v-.5)*l*26+1):1)})
 const p=(a,b)=>{const u=.5+a/2,v=.5+b/2,P=f(u,v),n=abs(S(u))>X?[Math.sign(a),.12,0]:[0,1,0];return {p:P,n:v13.un(n)}},M9=22,bord=b=>Array.from({length:M9+1},(_,i)=>[i/M9*2-1,b])
 for(const b of [-.84,.84])fil15(M,bord(b),p,.013,c2,{dz:.0022});for(let i=0;i<9;i++){const a=(i-4)*.205,s=.075;if(motif==='losange'){tache15(M,[[a-s,0],[a,-.42],[a+s,0],[a,.42]],p,i%2?c2:0xf3e2b8,{dz:.0020});tache15(M,[[a-s*.45,0],[a,-.19],[a+s*.45,0],[a,.19]],p,i%2?c:0x2a4a7c,{dz:.0034})}}
 for(const s of [-1,1])frange13(M,[[s*(X+.006),y-L9+.020,-l*.52],[s*(X+.006),y-L9+.020,l*.52]],.052,{c:c2,c2:0xf3e2b8,N:[s,0,0],pas:.020})}
function table15(M,{w=1.8,d=.9,h=.785,bois=noyer13,clair=chene13,dessus=0xa9743c,chemin=null}={}){
 const e=.052;plateau13(M,rect13(w-.17,d-.006),h-e+.001,e-.001,dessus,{lt:g9.planche,P:[[-.004,0],[0,.008],[0,e-.012],[-.005,e-.001]]});for(const s of [-1,1]){pave13(M,s*(w/2-.045),h-e/2,0,.090,e+.003,d,mixColor(dessus,bois,.30),g9.bois,{b:.009});for(const q of [-.30,0,.30])cheville13b15(M,s*(w/2-.045),h+.0016,q*d,.007,bois)}
 const X=w/2-.20,Z=d/2-.10;for(const s of [-1,1]){M.at(0,0,0,s>0?PI:0,()=>{pave13(M,0,h-e-.045,-Z,2*X+.10,.088,.028,bois,g9.bois,{skip:'t'});frise12(M,0,h-e-.046,-Z-.0146,2*X-.02,.052,orn9.feuilles,clair,g9.bois)});pave13(M,s*(X+.05),h-e-.045,0,.028,.088,2*Z,bois,g9.bois,{skip:'t'})}
 for(const s of [-1,1])treteau15(M,s*(w/2-.32),h-e,d,bois,clair);pave13(M,0,.300,0,w-.42,.092,.040,bois);for(const s of [-1,1]){pave13(M,s*(w/2-.235),.300,0,.026,.150,.060,clair,g9.bois,{rz:s*.08})}
 if(chemin)chemin15(M,{w,y:h,...chemin})}
const cheville13b15=(M,x,y,z,r,c)=>M.at(x,y,z,0,()=>cheville13(M,0,0,0,r,c),{rx:PI/2})
const pied15=(M,x,z,h,r,c,n=9)=>M.lathe(x,0,z,[[r*.62,0],[r*.86,.010],[r*.80,.040],[r*.50,.062],[r*.62,.085],[r*.78,h*.34],[r*.92,h*.46],[r*.60,h*.56],[r*.98,h*.62],[r*.98,h*.66],[r*.56,h*.70],[r*.70,h*.84],[r,h*.90],[r,h]],c,g9.bois,n)
function lit15(M,{w=1.05,l=1.95,tete=1.15,pied=.62,bois=noyer13,clair=chene13,motif='rose',...o}={}){
 const X=w/2,Z=l/2,poteau=(x,z,h)=>{M.lathe(x,0,z,[[.030,0],[.046,.030],[.030,.085],[.041,.24],[.030,.415],[.047,.450],[.029,.490],[.036,mix(.49,h,.55)],[.026,h-.045],[.043,h-.018],[.022,h]],bois,g9.bois,8);pomme15(M,x,h,z,.044,clair,g9.bois,7)}
 for(const s of [-1,1]){poteau(s*X,Z,tete);poteau(s*X,-Z,pied);pave13(M,s*(X-.004),.335,0,.040,.150,l-.06,bois,g9.bois)}
 const chevet=(z,H,bas,e)=>{const A=souple15([[0,H+.075],[w*.10,H+.060],[w*.20,H-.030],[w*.32,H-.075],[X-.030,H-.130]],2);M.at(0,0,z,0,()=>{decoupe13(M,miroir15([...A,[X-.030,bas],[0,bas]]),e,clair,{b:.006,cf:clair});galon13(M,[...A.slice().reverse().map(([x,y])=>[-x*.94,y-.040,-.001]),...A.slice(1).map(([x,y])=>[x*.94,y-.040,-.001])],.024,[0,0,-1],bois,g9.bois,{dz:.0016,o:orn9.corde})})}
 chevet(Z-.018,tete,.34,.036);chevet(-Z-.018,pied,.26,.036);marque15(g9.bois,()=>{motifs15[motif](M,mur15(0,tete-.185,Z-.0190,.135),poirier13,loupe13);motifs15[motif](M,mur15(0,pied-.135,-Z-.0190,.095),poirier13,loupe13)});literie15(M,{w,l,...o})}
function literie15(M,{w=1.05,l=1.95,C=[0x8a2a2a,0xe9d7b0,0xb8683c],c2=0xe0b04c,drap=0xf4ecdc,lisere=null,carres='fleurs',oreillers=1,defait=0,couette=.50}={}){
 const X=w/2,Z=l/2
 M.box(0,.395,0,w-.05,.21,l-.07,drap,g9.etoffe,{soft:.22,skip:'u'});nappe13(M,8,4,(u,v)=>{const a=(u-.5)*(w-.05),b=mix(Z-couette-.06,Z-.045,v);return [a,.503+.022*(1-(u*2-1)**4)+.006*sin(a*19+b*31)*sin(b*23),b]},drap,g9.etoffe,{k:(u,v)=>.90+.12*v})
 const W=X+.024,R9=.055,T9=W-R9+R9*PI/2+.175,z0=Z-couette,z1=-Z+.052,nz=max(5,Math.round((z0-z1)/.195)),nx=max(6,Math.round(2*T9/.190)),nap=(s,z,off=0)=>{const a=abs(s),g=s<0?-1:1,t9=(a-W+R9)/R9,pli=sin(z*17+g*1.3)*.5+sin(z*31+g)*.3;let p,n;if(t9<=0){p=[s,.560+.020*(1-(s/W)**2)+(defait?.034*sin(s*7+z*3)*sin(z*5+1):0),z];n=[s*.08,1,0]}else if(t9<PI/2){p=[g*(W-R9+R9*sin(t9)),.560-R9*(1-cos(t9)),z];n=[g*sin(t9),cos(t9),0]}else{const d=a-(W-R9)-R9*PI/2;p=[g*(W+.016*d/.175+.020*pli*d/.175),.560-R9-d*(1+.05*pli),z];n=[g,.10,0]}
  const f=clamp((z1+.10-z)/.10);if(f>0&&t9<PI/2)p[1]-=.085*f*f;return {p:v13.plus(p,v13.un(n),off),n:v13.un(n)}}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const S=u=>((i+u)/nx*2-1)*T9,ZZ=v=>mix(z0,z1,(j+v)/nz),c=C[carres==='damier'?(i+j)%2:carres==='raies'?i%C.length:(i+j*2)%C.length],m=nap(S(.5),ZZ(.5)).n;nappe13(M,2,2,(u,v)=>nap(S(u),ZZ(v),.013*(sin(PI*u)*sin(PI*v))**.6).p,c,g9.etoffe,{vers:m,uv:[2*T9/nx,(z0-z1)/nz],k:(u,v)=>.72+.36*(sin(PI*u)*sin(PI*v))**.5})
  if(carres!=='raies'&&(i+j)%2===0){const P=(a,b)=>{const q=nap(S(.5+a*.5),ZZ(.5-b*.5),.0135);return q};if(carres==='fleurs'){for(let k=0;k<4;k++){const h=k*PI/2+PI/4;tache15(M,[[sin(h-.5)*.18,cos(h-.5)*.18],[sin(h-.42)*.52,cos(h-.42)*.52],[sin(h)*.64,cos(h)*.64],[sin(h+.42)*.52,cos(h+.42)*.52],[sin(h+.5)*.18,cos(h+.5)*.18]],P,c2,{dz:.0016})}tache15(M,rond13(0,0,.17,6),P,C[(i+j*2+1)%C.length],{dz:.0030})}else tache15(M,[[0,.48],[.48,0],[0,-.48],[-.48,0]],P,c2,{dz:.0016})}}
 for(const s of [-1,1])galon13(M,Array.from({length:nz*2+1},(_,i)=>nap(s*(T9-.010),mix(z0,z1,i/nz/2),.002).p),.022,[s,.1,0],c2,g9.etoffe,{o:orn9.corde})
 const zr=z=>mix(z0+.030,z0-.165,z),li=lisere??C[0];nappe13(M,18,4,(u,v)=>{const s=(u*2-1)*(T9-.03),r=v<.18?.030*sin(v/.18*PI/2):.030-.012*(v-.18);return nap(s,zr(v)+(v>.9?.006*sin(s*23):0),r-(v<.02?.018:0)).p},drap,g9.etoffe,{vers:[0,1,0],k:(u,v)=>.88+.16*sin(PI*min(1,v*1.4))})
 for(const [v,q,o] of [[.70,.012,0],[.86,.022,orn9.losanges]])galon13(M,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v),.030-.012*(v-.18)+.0024).p),q,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v)).n),li,g9.etoffe,{o})
 for(let i=0;i<oreillers;i++){const q=oreillers>1?(i-.5)*w*.44:.0,W9=oreillers>1?w*.44:w*.80;coussin13(M,q,.500,Z-.245,W9,.40,.185,0xfbf6ea,{l:g9.etoffe,passe:null,creux:.36,n:9,carre:2.6,coins:.09,rx:.16,ry:oreillers>1?(i?.05:-.06):.03,pli:2.2});M.at(q,.500,Z-.245,oreillers>1?(i?.05:-.06):.03,()=>{const p=peau15(W9,.40,.185,.36,2.6);ourlet15(M,p,.86,.010,li)},{rx:.16})}}
const tabouret15=(M,x,z,{h=.46,r=.185,c=chene13,p=noyer13,coussin=null,motif='etoile',ry=0}={})=>M.at(x,0,z,ry,()=>{M.lathe(0,0,0,[[r*.80,h-.048],[r*.98,h-.040],[r*1.04,h-.022],[r*1.02,h-.006],[r*.94,h],[r*.55,h-.010],[0,h-.013]],c,g9.bois,16);for(let i=0;i<3;i++){const a=i*tau/3+.4,s=sin(a),k=cos(a);M.strand([[s*r*.56,h-.040,k*r*.56],[s*r*.70,h*.72,k*r*.70],[s*r*.80,h*.52,k*r*.80],[s*r*.86,h*.44,k*r*.86],[s*r*1.05,h*.12,k*r*1.05],[s*r*1.12,0,k*r*1.12]],[.017,.021,.026,.017,.021,.014],p,g9.bois,7)}for(let i=0;i<3;i++){const a=i*tau/3+.4,b=a+tau/3;M.strand([[sin(a)*r*.88,h*.38,cos(a)*r*.88],[sin(b)*r*.88,h*.38,cos(b)*r*.88]],()=>.009,p,g9.bois,5)}if(coussin!==null)coussin15(M,0,h-.014,0,r*1.75,r*1.75,.075,coussin,{motif,creux:.12,n:6,ry:.3,dessous:true})})
function chaise15(M,{h=.47,w=.42,d=.40,H=1.02,c=chene13,p=noyer13,coussin=null,motif='rose',c2=0xf3e2b8}={}){
 const X=w/2-.02,Z=d/2-.02;for(const s of [-1,1]){pied15(M,s*X,-Z,h-.020,.024,p,8);M.lathe(s*X,0,Z,[[.014,0],[.022,.012],[.018,.10],[.024,h*.5],[.018,h*.62],[.024,h-.03],[.022,h+.05],[.017,h+.16],[.023,h+.30],[.018,H-.05],[.026,H-.03],[.012,H]],p,g9.bois,8);pomme15(M,s*X,H-.004,Z,.026,c)
  M.strand([[s*X,h*.30,-Z],[s*X,h*.30,Z]],()=>.010,p,g9.bois,5)}M.strand([[-X,h*.30,0],[X,h*.30,0]],()=>.010,p,g9.bois,5)
 for(const [q,z] of [[-1,-Z],[1,Z]])pave13(M,0,h-.045,z,2*X-.03,.048,.022,p,g9.bois);for(const s of [-1,1])pave13(M,s*X,h-.045,0,.022,.048,2*Z-.03,p,g9.bois)
 {const y=h-.016,b=.020,A=[[-X-.012,-Z-.012],[X+.012,-Z-.012],[X+.012,Z+.012],[-X-.012,Z+.012]];for(let i=0;i<4;i++){const [a,e]=[A[i],A[(i+1)%4]];for(let j=0;j<5;j++){const u=j/5,v=(j+1)/5,m=(q,k)=>[mix(q[0],0,k),y+b*sin(k*1.4)*.6-(j%2?.001:0),mix(q[1],0,k)];M.color(j%2?0xc9a35a:0xdab872);facette9(M,j<4?[m(a,u),m(e,u),m(e,v),m(a,v)]:[m(a,u),m(e,u),m(e,1)],[0,1,0],[[0,u],[1,u],[1,v],[0,v]].slice(0,j<4?4:3),g9.etoffe)}}}
 for(const [y,e] of [[h+.22,.070],[H-.115,.085]])M.at(0,y,Z-.010,0,()=>decoupe13(M,miroir15([...souple15([[0,e*.62],[X*.35,e*.48],[X*.75,e*.30],[X-.012,e*.36]],2),[X-.012,-e*.36],...souple15([[X*.75,-e*.30],[X*.35,-e*.44],[0,-e*.30]],2)]),.018,c,{b:.004}));marque15(g9.bois,()=>motifs15.coeur(M,mur15(0,H-.110,Z-.0110,.052),poirier13,loupe13))
 if(coussin!==null)coussin15(M,0,h-.008,-.005,w-.01,d-.01,.080,coussin,{motif,c2,creux:.14,n:6,dessous:true})}
function fauteuil15(M,{c=0x8a2a2a,bois=noyer13,c2=0xe0b04c,motif=null,plaid=null}={}){
 const v=g9.velours;for(const s of [-1,1]){galbe13(M,s*.335,-.300,.285,bois,{r:.036,n:7,a:s*.55});M.strand([[s*.315,.30,.290],[s*.325,.14,.330],[s*.335,0,.385]],[.030,.024,.017],bois,g9.bois,7)}
 M.at(0,0,-.342,0,()=>decoupe13(M,miroir15([[0,.345],[.345,.345],[.345,.255],...souple15([[.300,.235],[.190,.250],[.105,.215],[0,.190]],2)]),.030,bois,{b:.006}));coquille13(M,0,.262,-.346,.050,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])pave13(M,s*.350,.295,0,.034,.095,.640,bois,g9.bois);pave13(M,0,.295,.318,.68,.095,.034,bois,g9.bois)
 M.box(0,.372,-.010,.665,.070,.625,c,v,{soft:.24});coussin13(M,0,.388,-.030,.640,.600,.150,c,{creux:.20,n:9,carre:3.2,coins:.03});if(motif)M.at(0,.388,-.030,0,()=>motifs15[motif](M,peau15(.64,.60,.15,.20,3.2),c2,0xf3e2b8,.62))
 const W=.315,H=.74,y0=.44,F=(u,q)=>{const a=(u*2-1),y=q*H*(1+.055*(1-a*a)*q),x=a*W*(1-.07*q);return {p:[x,y0+y,.215+.150*q-.045*a*a*(1-q*.4)],n:v13.un([a*.22,.18,-1])}};capiton13(M,(u,q)=>F(u,q),6,6,.050,c,{f:2,bouton:c2,rb:.0095});nappe13(M,6,4,(u,q)=>{const {p,n}=F(u,q);return v13.plus(p,n,-.050)},c,v,{vers:[0,0,1]})
 {const B=[];for(let i=0;i<=4;i++)B.push(F(0,i/4).p);for(let i=1;i<=8;i++)B.push(F(i/8,1).p);for(let i=3;i>=0;i--)B.push(F(1,i/4).p);membre13(M,B.map(p=>[p[0]*1.055,p[1]+.004,p[2]+.018]),.024,.032,bois,g9.bois,7,{p:2.6,S:[0,0,1],bouts:'ab'});clous13(M,B.map(p=>[p[0]*.985,p[1]-.012,p[2]-.004]),[0,.12,-1],{pas:.046,r:.0070})}
 const t9=F(.5,1).p;coquille13(M,0,t9[1]+.030,t9[2]+.002,.062,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.100,t9[1]+.026,t9[2]+.002,.024,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})
 for(const s of [-1,1]){const A=courbe29([[s*.318,.735,.255],[s*.365,.715,.100],[s*.385,.690,-.120],[s*.372,.668,-.285]],4);membre13(M,A,u=>.024+.006*sin(PI*u),.020,bois,g9.bois,7,{p:2.8,S:[1,0,0],bouts:'b'});M.lathe(s*.370,.652,-.300,[[.012,-.030],[.034,-.026],[.038,0],[.034,.026],[.012,.030]],bois,g9.bois,10,{rz:PI/2});for(const u of [-1,1])clou13(M,[s*.370+u*.030,.652,-.300],[u,0,0],.012,or13b,g9.metal,7);M.strand(courbe29([[s*.368,.650,-.275],[s*.378,.540,-.215],[s*.352,.430,-.250],[s*.345,.335,-.290]],3),u=>.024-.004*sin(PI*u),bois,g9.bois,7)
  nappe13(M,6,4,(u,q)=>{const i=mix(.16,.72,u),P=long13(A,i).p,h=(q-.5)*PI*.92;return [P[0]+sin(h)*.040,P[1]+.014+cos(h)*.030*sin(PI*clamp(u*1.0,.06,.94))**.35,P[2]]},c,v,{vers:[0,1,0],k:(u,q)=>.80+.26*sin(PI*q)})}
 if(plaid)plaid15(M,plaid)}
const plaid15=(M,{c=0x3f5f7a,c2=0xe9d7b0,x=.10,w=.34,y=1.245,z=.355,av=.52,ar=.40}={})=>{const L9=av+ar,f=(u,v)=>{const s=v*L9-av,a=(u-.5)*w,o=.012*sin(a*34+v*3);if(s<-.05)return [x+a*(1+.10*(-s)),y+s*.985,z-.115+(s+.05)*.165-.010+o];if(s>.05)return [x+a*(1+.06*s),y-s,z+.055+o*.8];const h=s/.05*PI/2;return [x+a,y+.024+.012*cos(h),z-.030+.085*sin(h)*1.0]};nappe13(M,8,16,f,c,g9.etoffe,{vers:[0,.6,-1],dos:.004,cdos:mixColor(c,0,.2)});for(const u of [.12,.30,.70,.88]){const P=[],N=[];for(let i=0;i<=16;i++){const p=f(u,i/16),q=f(min(1,u+.03),i/16),r=f(u,min(1,i/16+.03)),o=f(u,max(0,i/16-.03)),n=v13.un(v13.croix(v13.moins(q,p),v13.moins(r,o))),s=i/16*L9-av;P.push(p);N.push(v13.dot(n,[0,.4,s<.02?-1:1])<0?n.map(v=>-v):n)}galon13(M,P,u<.2||u>.8?.026:.011,N,c2,g9.etoffe,{dz:.0024})}frange13(M,[f(0,0),f(.5,0),f(1,0)],.045,{c:c2,c2:c,N:[0,.1,-1],pas:.018,tete:0})}
const bougie15=(M,x,y,z,{h=.13,r=.016,pied='laiton',c=0xd9a441,n=1}={})=>{if(pied==='laiton'){M.lathe(x,y,z,[[.066,0],[.068,.006],[.058,.012],[.026,.018],[.014,.032],[.020,.046],[.012,.060],[.024,.070],[.046,.074],[.050,.082],[.030,.080],[.022,.100],[.019,.100]],c,g9.metal,12);M.strand(courbe29([[x+.052,y+.010,z],[x+.096,y+.016,z],[x+.098,y+.046,z],[x+.050,y+.014,z]],3),()=>.0048,c,g9.metal,5);return feu15(M,x,cire13(M,x,y+.088,z,h,r,n),z)}
 if(pied==='terre'){M.lathe(x,y,z,[[.050,0],[.070,.008],[.074,.024],[.064,.022],[.030,.012],[r,.012]],c,g9.email,12);return feu15(M,x,cire13(M,x,y+.012,z,h,r,n),z)}return feu15(M,x,cire13(M,x,y,z,h,r,n),z)}
function lustre15(M,x,y,z,{r=.55,n=6,bois=noyer13,fer=0x4a4652,haut=y+.9,bob=0xd9a441}={}){
 const F=[];M.lathe(x,y,z,[[r-.052,-.030],[r+.010,-.030],[r+.018,-.018],[r+.018,.018],[r+.010,.030],[r-.052,.030],[r-.058,0],[r-.052,-.030]],bois,g9.bois,28);for(const q of [-.017,.017])M.lathe(x,y+q,z,[[r+.019,-.006],[r+.024,0],[r+.019,.006]],fer,g9.metal,28);for(let i=0;i<16;i++){const a=(i+.5)*tau/16;clou13(M,[x+sin(a)*(r+.018),y,z+cos(a)*(r+.018)],[sin(a),0,cos(a)],.0085,bob,g9.metal,5)}
 for(let i=0;i<2;i++)pave13(M,x,y-.004*i,z,2*r-.07,.040,.050,bois,g9.bois,{ry:i*PI/2+PI/4});M.lathe(x,y,z,[[0,-.120],[.018,-.112],[.046,-.070],[.026,-.044],[.078,-.026],[.082,.020],[.040,.036],[.026,.090],[.034,.120],[.014,.150]],bois,g9.bois,12);M.lathe(x,y,z,[[.016,.146],[.024,.156],[.016,.168]],fer,g9.metal,9)
 const Y=min(haut-.10,y+.46);for(let i=0;i<4;i++){const a=i*PI/2,s=sin(a),k=cos(a);M.strand([[x+s*(r-.02),y+.028,z+k*(r-.02)],[x+s*r*.52,mix(y,Y,.44),z+k*r*.52],[x+s*.022,Y,z+k*.022]],()=>.0065,fer,g9.metal,5);M.ball(x+s*(r-.02),y+.036,z+k*(r-.02),.015,.015,.015,fer,g9.metal,6)}M.lathe(x,Y+.004,z,[[.026,-.010],[.034,0],[.026,.010],[.018,0],[.026,-.010]],fer,g9.metal,12);if(haut-Y>.06)chaine9b(M,x,Y+.01,haut,z,fer,.030)
 for(let i=0;i<n;i++){const a=(i+.5)*tau/n,X=x+sin(a)*(r-.022),Z=z+cos(a)*(r-.022);M.lathe(X,y,Z,[[.014,.028],[.012,.040],[.034,.050],[.048,.060],[.044,.064],[.022,.058],[.022,.074],[.019,.074]],bob,g9.metal,7);F.push(feu15(M,X,cire13(M,X,y+.062,Z,.088+.022*((i*5)%3),.0185,i+1),Z))}return F}
function lanterne15(M,x,y,z,{s=1,c=0x3a3640,ry=0,vitre=0xe8a24a,laiton=0xc98f3c}={}){let f=null;M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.088,0],[.092,.010],[.080,.022],[.074,.026],[0,.026]],c,g9.metal,8,{from:PI/8});for(let i=0;i<4;i++){const a=i*PI/2+PI/4,X=sin(a)*.074,Z=cos(a)*.074;M.strand([[X,.022,Z],[X,.214,Z]],()=>.0068,c,g9.metal,5)}for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{face13(M,[[-.050,.030,-.0505],[.050,.030,-.0505],[.050,.206,-.0505],[-.050,.206,-.0505]],[0,0,-1],[[-.05,-.09],[.05,-.09],[.05,.09],[-.05,.09]],vitre,g9.lueur,{k:[.62,.62,.30,.30]});M.strand([[-.050,.118,-.054],[.050,.118,-.054]],()=>.0032,c,g9.metal,4)})
  M.lathe(0,.206,0,[[.094,0],[.098,.010],[.070,.040],[.036,.072],[.030,.094],[.040,.104],[.022,.126],[0,.132]],laiton,g9.metal,8,{from:PI/8});M.lathe(0,.362,0,[[.026,0],[.031,-.0045],[.036,0],[.031,.0045],[.026,0]],c,g9.metal,10,{rx:PI/2});M.lathe(0,.026,0,[[.026,0],[.024,.014],[.020,.060],[.012,.064],[0,.062]],0xf6e6c4,g9.corne,8);f=feu15(M,0,.092,0,.8)},{s});return f}
const feux15=(g,F,h=.050)=>{if(F.length)flammes12(g,F,h)}
const anneau15=(M,r0,r1,y,c,n=36,l=g9.etoffe,o=0)=>{if(!o)return M.lathe(0,0,0,[[r0,y],[r1,y]],c,l,n);const R9=(r0+r1)/2,w=abs(r0-r1),P=Array.from({length:n+1},(_,i)=>[sin(i*tau/n)*R9,y,cos(i*tau/n)*R9]);galon13(M,P,w,[0,1,0],c,l,{o,ferme:true})}
function rond15(M,x,z,r,{fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,clair=0xf0dfb8,motif='rose',ronde='coeur',n=9,y=0,ry=0}={}){M.at(x,y,z,ry,()=>{
 M.lathe(0,0,0,[[r,0],[r+.004,.007],[r-.008,.016]],bord,g9.etoffe,36);anneau15(M,r-.006,r*.90,.0162,bord);anneau15(M,r*.905,r*.875,.0174,fil);anneau15(M,r*.876,r*.52,.0180,fond);anneau15(M,r*.535,r*.50,.0192,fil,36,g9.etoffe);anneau15(M,r*.502,.001,.0200,bord);for(let i=0;i<40;i++){const a=(i+.5)*tau/40;tache15(M,[[sin(a-.045)*r*.950,cos(a-.045)*r*.950],[sin(a)*r*.978,cos(a)*r*.978],[sin(a+.045)*r*.950,cos(a+.045)*r*.950],[sin(a)*r*.922,cos(a)*r*.922]],plat15(0,.0166,0,1),i%2?fil:clair,{dz:.0010})}
 for(let i=0;i<n;i++){const a=i*tau/n,p=plat15(sin(a)*r*.70,.0186,cos(a)*r*.70,r*.150,a);motifs15[ronde](M,p,i%2?clair:fil,i%2?fil:0xb8483a,.92);const b=a+PI/n;tache15(M,[[0,-.045],[.026,0],[0,.045],[-.026,0]].map(([u,v])=>[u*cos(b)+v*sin(b)+sin(b)*.70,-u*sin(b)+v*cos(b)+cos(b)*.70]),plat15(0,.0186,0,r),fil,{dz:.0012})}
 motifs15[motif](M,plat15(0,.0206,0,r*.46),clair,fil,.95);M.color(clair);for(let i=0;i<96;i++){const a=(i+.5)*tau/96,s=sin(a),k=cos(a),q=.018+.007*((i*7)%3),t9=.012*sin(i*3.1);facette9(M,[[(r-.004)*s-.022*k,.009,(r-.004)*k+.022*s],[(r-.004)*s+.022*k,.009,(r-.004)*k-.022*s],[(r+q+.030)*sin(a+t9)+.015*k,.004,(r+q+.030)*cos(a+t9)-.015*s],[(r+q+.030)*sin(a+t9)-.015*k,.004,(r+q+.030)*cos(a+t9)+.015*s]],[0,1,0],[[-.01,0],[.01,0],[.01,.07],[-.01,.07]],g9.etoffe,i%3?1:.86)}})}
const tapis15=(M,x,z,w,d,{ry=0,fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,frange=0xf0dfb8,motifs=[],y=0,c=0xf0dfb8,c2=0xe0b04c,s=.24,semis=true}={})=>M.at(x,y,z,ry,()=>tapis29(M,w,d,{fond,bord,fil,frange,semis:(M,X,Z)=>{motifs.forEach((m,i)=>motifs15[m](M,plat15((i-(motifs.length-1)/2)*2*X/motifs.length,.0236,0,s),c,c2,1));if(semis){const nx=max(3,Math.round(X*2/.26));for(let i=0;i<nx;i++)for(const q of [-1,1])losange29(M,-X+(i+.5)*2*X/nx,q*(Z-.055),.030,.040,.0245,i%2?fil:frange)}}}))
function cercle15(M,x,z,R9,{c=0xefe2c4,c2=0xa8382c,c3=0xd9a441,bois=0xa9743c,ry=0,graine=5,etoile=true}={}){const r=dice(graine),l=g9.mat,y=.0045,B=tons13(bois),trait=(P,w,c9,use=.18)=>{const n=P.length,A=tons13(c9),ph=r(tau),U=P.map((p,i)=>clamp(use+.20*sin(i*.55+ph)*sin(i*.23+ph*2)+r(-.10,.16))),m=M.n;M.color(c9);for(let i=0;i<n;i++){const a=P[max(0,i-1)],b=P[min(n-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,q=w*(1-.55*U[i]*U[i]+r(-.05,.05));for(const s of [-1,1]){peindre13(M,A,B,min(.92,U[i]*(s>0?1.25:.9)),s>0?.95:1.03);M.vert(P[i][0]+nx*q*s,y,P[i][1]+nz*q*s,0,1,0,i*.05,s*w,l)}}for(let i=0;i<n-1;i++){if(min(U[i],U[i+1])>.60)continue;const e=m+i*2;facette13(M,e,e+1,e+3);facette13(M,e,e+3,e+2)}},rond=(q,n,a0=0,a1=tau)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return [sin(a)*q,cos(a)*q]})
 M.at(x,0,z,ry,()=>{trait(rond(R9,80),.034,c,.20);trait(rond(R9-.105,72),.012,c2,.26);
  for(const s of [-1,1]){trait([[-.40,s*.46],[-.14,s*.46],[.14,s*.46],[.40,s*.46]],.022,c,.20);for(const q of [-1,1])trait([[q*.10,s*.60],[q*.13,s*.68],[q*.15,s*.80]],.030,c2,.30)}
  for(let i=0;i<8;i++){const a=i*PI/4,s=sin(a),k=cos(a),q=i%2?.10:.17;M.color(mixColor(i%2?c3:c2,bois,r(.05,.30)));facette9(M,[[s*(R9-.17-q),y+.0008,k*(R9-.17-q)],[s*(R9-.145)+k*.050,y+.0008,k*(R9-.145)-s*.050],[s*(R9-.145)-k*.050,y+.0008,k*(R9-.145)+s*.050]],[0,1,0],[[0,q],[.05,0],[-.05,0]],l)}
  if(etoile)for(let i=0;i<8;i++){const a=i*PI/4,q=(h,R0)=>[sin(h)*R0,y+.0004,cos(h)*R0],L=i%2?.17:.27;for(const s of [-1,1]){M.color(mixColor(s>0?c:c3,bois,r(.10,.42)));facette9(M,[q(0,0),q(a,L),q(a+s*PI/8,.085)],[0,1,0],[[0,0],[.1,.1],[.1,0]],l)}}
  for(let i=0;i<9;i++){const a=r(tau),q=r(.3,R9*.85),b=r(tau),L=r(.06,.15);trait([[sin(a)*q,cos(a)*q],[sin(a)*q+sin(b)*L*.5,cos(a)*q+cos(b)*L*.5],[sin(a)*q+sin(b+.4)*L,cos(a)*q+cos(b+.4)*L]],.010,0x4a3022,.45)}})}
const alphabet15={A:'00 26 40|13 33',B:'00 06 36 45 33 03|33 42 40 00',C:'45 26 04 02 20 41',D:'00 06 26 44 42 20 00',E:'46 06 00 40|03 33',F:'46 06 00|03 33',G:'45 26 04 02 20 41 43 23',H:'00 06|40 46|03 43',I:'20 26',J:'36 32 10 01',K:'00 06|46 03 40',L:'06 00 40',M:'00 06 23 46 40',N:'00 06 40 46',O:'20 02 04 26 44 42 20',P:'00 06 36 45 44 33 03',Q:'20 02 04 26 44 42 20|22 40',R:'00 06 36 45 44 33 03|23 40',S:'45 26 05 04 42 41 20 01',T:'06 46|26 20',U:'06 02 20 42 46',V:'06 20 46',W:'06 10 23 30 46',X:'00 46|06 40',Y:'06 23 46|23 20',Z:'06 46 00 40',0:'20 02 04 26 44 42 20',1:'04 26 20',2:'05 26 45 44 00 40',3:'05 26 45 33 42 20 01',4:'30 36 02 42',5:'46 06 04 33 42 20 01',6:'45 26 03 02 20 42 33 03',7:'06 46 20',8:'23 04 26 44 23 02 20 42 23',9:'01 20 43 44 26 04 13 43','!':'26 22|20 21','?':'05 26 45 44 23 22|20 21','+':'22 24|13 33','-':'13 33',':':'21 22|24 25','.':'20 21','\u2019':'26 14',',':'21 10'}
const craie15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P.length>2?souple15(P,2):P,u=>w*(.66+.34*sin(u*21+P[0][0]*47+P[0][1]*31)),c,z,{g:l,k:1})
const trait15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P,u=>w*(.72+.28*sin(u*19+P[0][0]*53)),c,z,{g:l})
const ecrit15=(M,T9,x,y,h,z,{w=h*.055,c=0xf2eee2,l=g9.mat,pas=.86,penche=.06,tremble=.05}={})=>{let X=x;const u=h/6;for(const ch of T9.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')){const G=alphabet15[ch];if(G)G.split('|').forEach((t9,j)=>trait15(M,t9.split(' ').map((q,i)=>{const a=+q[0],b=+q[1];return [X-(a+b*penche+tremble*sin(a*5+b*3+X*40+i))*u,y+(b+tremble*2*sin(a*3+b*7+X*31))*u]}),z,w,c,l));X-=(ch===' '?3:'I1!:.,\u2019'.includes(ch)?3.2:5.4)*u*pas+(ch==='M'||ch==='W'?.4*u:0)}return x-X}
const baton15=(M,x,y,h,z,n,{c=0xf2eee2,w=.006}={})=>{for(let i=0;i<n;i++){const g=floor(i/5),k=i%5,X=x-g*h*1.02-k*h*.17;if(k<4)trait15(M,[[X+.006*sin(i*3),y],[X-.004*sin(i*5),y+h]],z,w,c);else trait15(M,[[X+h*.80,y+h*.14],[X-h*.02,y+h*.84]],z,w,c)}}
function tableau15(M,x,y,z,w,h,fn,{bois=noyer13,ardoise=0x26332f}={}){M.at(x,y,z,0,()=>{const X=w/2,Y=h/2;face13(M,[[-X,-Y,-.012],[X,-Y,-.012],[X,Y,-.012],[-X,Y,-.012]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],ardoise,g9.mat);const r=dice(17);for(let i=0;i<7;i++){const a=r(-X*.72,X*.72),b=r(-Y*.66,Y*.66),q=r(.10,.24),e=r(.35,.6),t9=r(-.5,.5);aplat13(M,Array.from({length:12},(_,j)=>{const v=j*tau/12,u=sin(v)*q*1.7,k=cos(v)*q*e;return [clamp(a+u*cos(t9)-k*sin(t9),-X,X),clamp(b+u*sin(t9)+k*cos(t9),-Y,Y)]}),mixColor(ardoise,0xffffff,.075),-.0124-.0001*i,{g:g9.mat,c2:ardoise})}
 cadre13(M,0,0,0,rect13(w,h),[[.062,0],{c:bois,l:g9.bois},[.062,.020],{c:bois,l:g9.bois,k:1.08},[.050,.034],[.022,.034],{c:mixColor(bois,0xffe2b0,.22),l:g9.bois,o:orn9.corde},[.008,.026],{c:bois,l:g9.bois,k:.8},[-.004,.010]]);for(const s of [-1,1])for(const q of [-1,1])clou13(M,[s*(X+.036),q*(Y+.036),-.034],[0,0,-1],.012,or13b,g9.metal,6)
 pave13(M,0,-Y-.066,-.050,w*.72,.016,.076,bois);listel15(M,0,-Y-.058,-.086,w*.72,.018,.008,bois);[[.20,0xf6f2e6,.075],[.13,0xe8a0a0,.050],[.075,0xf0d070,.062],[-.24,0x9cc4e0,.040]].forEach(([u,c,L],i)=>M.lathe(u*w,-Y-.050,-.048+.012*(i%2),[[.0085,-L/2],[.0092,L/2-.004],[.006,L/2]],c,g9.mat,7,{rz:PI/2,ry:.2*sin(i*2)}));coussin13(M,-w*.10,-Y-.058,-.046,.115,.055,.036,0x9a8a74,{passe:null,l:g9.etoffe,n:4})
 fn?.(M,-.0145)})}
function livre15(M,x,y,z,{ry=0,rx=0,rz=0,w=.20,d=.27,cuir=0x7a2420,page=0xf4e8cc,encre=0x4a3a34,lettre=0xb8332c,signet=0xc52323,lignes=9,image=null}={}){M.at(x,y,z,ry,()=>{
 for(const s of [-1,1])pave13(M,s*(w*.5+.006),.005,0,w+.016,.010,d+.024,cuir,g9.cuir,{b:.003});M.lathe(0,.006,0,[[.013,-d/2-.010],[.015,0],[.013,d/2+.010]],cuir,g9.cuir,8,{rx:PI/2})
 const Y=u=>.012+.030*sin(PI*min(1,u*.86+.10))**.75;for(const s of [-1,1]){const f=(u,v)=>[s*u*w,Y(u)+.0015*sin(v*9+s)*u,(v-.5)*d];nappe13(M,7,2,f,page,g9.mat,{k:(u,v)=>.70+.34*min(1,u*3)});for(const q of [0,1])face13(M,[0,.18,.42,.70,1].map(u=>f(u,q)).concat([[s*w,.010,(q-.5)*d],[0,.010,(q-.5)*d]]),[0,0,q?1:-1],[[0,0],[.03,.03],[.08,.03],[.14,.03],[.2,.02],[.2,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat);face13(M,[f(1,0),f(1,1),[s*w,.010,d/2],[s*w,.010,-d/2]],[s,0,0],[[0,.02],[.27,.02],[.27,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat)
  const p=(a,b)=>{const u=clamp(s>0?1-a:a),v=clamp(1-b),P=f(u,v),e=.03,t9=v13.moins(f(min(1,u+e),v),f(max(0,u-e),v));return {p:P,n:v13.un([-t9[1]*Math.sign(t9[0]||1),abs(t9[0]),0])}},g=s>0;if(image&&!g){image(M,(a,b)=>p(.5+a*.42,.5+b*.42))}else for(let i=0;i<lignes;i++){const b=.10+.82*i/lignes,a0=g&&i<3?.36:.12,a1=.88-((i*37+(g?5:11))%7)*.035;fil15(M,[0,1,2,3].map(k=>[mix(a0,a1,k/3),b]),p,.0034,encre,{l:g9.mat,dz:.0012})}
  if(g){tache15(M,[[.12,.07],[.31,.07],[.31,.30],[.12,.30]],p,lettre,{l:g9.mat,dz:.0014});tache15(M,[[.165,.12],[.265,.12],[.215,.26]],p,0xf0c65a,{l:g9.metal,dz:.0022})}}
 galon13(M,[[.004,Y(.02)+.004,d*.46],[.008,Y(.05)+.004,0],[.012,Y(.05)+.004,-d*.48],[.018,.010,-d*.56],[.022,-.012,-d*.62]],.010,[0,1,-.1],signet,g9.etoffe,{dz:.001})},{rx,rz})}
function lutrin15(M,x,z,ry,{h=1.06,bois=noyer13,clair=chene13,livre={}}={}){let f=null;M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.at(0,0,0,i*tau/3+PI,()=>M.at(-.020,0,0,PI/2,()=>decoupe13(M,[[.020,.20],...souple15([[.075,.150],[.130,.075],[.205,.050],[.245,.030]],2),[.262,.012],[.255,0],[.190,0],...souple15([[.150,.030],[.090,.060],[.020,.070]],2)],.040,bois,{b:.005})));M.lathe(0,0,0,[[.030,.055],[.046,.075],[.046,.20],[.030,.225],[.050,.250],[.050,.268],[.026,.290]],bois,g9.bois,12);M.lathe(0,0,0,[[.024,.285],[.034,.325],[.040,.385],[.036,.450],[.024,.530],[.018,.600],[.030,.612],[.030,.630],[.018,.642],[.021,.720],[.018,h-.172]],clair,g9.bois,11);M.lathe(0,h-.185,0,[[.026,0],[.046,.020],[.030,.036],[.036,.060],[.058,.090],[.030,.110],[.030,.150]],bois,g9.bois,12)
  M.at(0,h,-.010,0,()=>{pave13(M,0,0,0,.56,.026,.40,bois,g9.bois);for(const s of [-1,1])pave13(M,s*.272,.012,0,.020,.018,.40,clair,g9.bois);pave13(M,0,.026,-.196,.56,.052,.022,clair,g9.bois);frise12(M,0,.022,-.2076,.50,.030,orn9.feuilles,clair,g9.bois);livre15(M,0,.014,.006,{w:.225,d:.315,...livre})},{rx:-.52});
  M.strand(courbe29([[.250,h-.050,-.05],[.330,h-.060,-.04],[.365,h-.010,-.03],[.360,h+.040,-.03]],3),()=>.0055,0xd9a441,g9.metal,5);const [X,Y,Z]=[.360,h+.044,-.03];M.lathe(X,Y,Z,[[.010,0],[.036,.010],[.040,.016],[.018,.014],[.017,.030],[.014,.030]],0xd9a441,g9.metal,10);f=feu15(M,X,cire13(M,X,Y+.020,Z,.115,.0145,3),Z)});return f}
const patere15=(M,x,y,z,w,L,{bois=noyer13,clair=chene13}={})=>M.at(x,y,z,0,()=>{decoupe13b15(M,w,bois);for(const u of L){M.lathe(u,-.010,-.024,[[.020,0],[.024,.008],[.012,.016],[.010,.055],[.013,.066],[.024,.078],[.026,.090],[.018,.104],[0,.110]],clair,g9.bois,7,{rx:-PI/2})}})
const decoupe13b15=(M,w,c)=>{M.at(0,0,-.024,0,()=>decoupe13(M,miroir15([...souple15([[0,.085],[w*.10,.074],[w*.22,.056],[w*.40,.060],[w/2-.03,.052]],2),[w/2,.040],[w/2,-.052],[0,-.060]]),.024,c,{b:.005,dos:false}))}
const cape15=(M,x,y,z,{w=.44,h=1.0,c=0x2f5f7a,d=0xe0b04c,plis=4,col=true,biais=0}={})=>{const f=(u,v)=>{const a=u*2-1,W=mix(.050,w/2,min(1,v*1.5)**.62)*(1-.10*v*v),e=.012+.034*min(1,v*1.8),k=cos(a*PI*plis+v*1.1);return [x+a*W+biais*v*.12+.012*sin(v*5+a*2),y+.012-v*h*(1-.05*a*a),z-.030-.020*(1-v)*(1-a*a)-e*(.5+.5*k)*(1-.55*abs(a))]};nappe13(M,plis*5,7,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.70+.34*(.5+.5*cos((u*2-1)*PI*plis+v*1.1))});galon13(M,Array.from({length:plis*5+1},(_,i)=>f(i/plis/5,.965)),.040,Array.from({length:plis*5+1},()=>[0,0,-1]),d,g9.etoffe,{dz:.005});if(col){M.lathe(x,y-.012,z-.052,[[.030,-.030],[.050,-.012],[.054,.010],[.040,.026]],d,g9.velours,10,{sz:.55});clou13(M,[x,y-.030,z-.086],[0,0,-1],.012,or13b,g9.metal,7)}}
const chapeau15=(M,x,y,z,{c=0x5a4632,ruban=0xa8322c,plume=0xf0e2c0,rx=0,ry=0,rz=0,s=1}={})=>M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.196,.018],[.206,.022],[.200,.030],[.150,.018],[.108,.016],[.106,.040],[.102,.090],[.086,.122],[.050,.128],[.030,.112],[0,.108]],c,g9.velours,16,{sx:1.02,sz:.94});M.lathe(0,0,0,[[.1095,.022],[.1105,.034],[.1075,.052]],ruban,g9.etoffe,16,{sx:1.02,sz:.94});if(plume!==null&&typeof plume13==='function')plume13(M,[[.100,.034,-.030],[.140,.110,.020],[.130,.190,.090],[.060,.230,.160]],.030,plume)},{rx,rz,s})
const panier15=(M,x,y,z,{r=.20,h=.20,c=0xb98a4c,c2=0x8f6534,anse=false,n=16}={})=>{for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>r*mix(.76,1,q**.7);for(let i=0;i<n;i++){const a=i*tau/n,b=(i+1)*tau/n,k=(i+j)%2,e=k?.010:.002,P=(h9,q,o)=>[x+sin(h9)*(R9(q)+o),y+q*h,z+cos(h9)*(R9(q)+o)],m=(a+b)/2;M.color(k?c:c2);facette9(M,[P(a,u,.001),P(m,u,e),P(m,v,e),P(a,v,.001)],[sin(a-.1),-.1,cos(a-.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.72,.86,1.04,.90]);facette9(M,[P(m,u,e),P(b,u,.001),P(b,v,.001),P(m,v,e)],[sin(b+.1),-.1,cos(b+.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.86,.72,.90,1.04])}}M.lathe(x,y+h,z,[[r-.012,-.004],[r+.014,-.010],[r+.018,.004],[r+.002,.016],[r-.014,.006],[r-.012,-.004]],c,g9.etoffe,n);M.lathe(x,y+h,z,[[r-.012,0],[r*.76,-h+.010],[0,-h+.012]],c2,g9.etoffe,n);if(anse)M.strand(Array.from({length:9},(_,i)=>{const a=PI*i/8;return [x+cos(a)*r,y+h+sin(a)*r*1.15,z]}),()=>.013,c,g9.etoffe,6)}
const corde15=(M,x,y,z,{r=.17,e=.021,n=5,c=0xc7a56c}={})=>{for(let i=0;i<n;i++){const q=r-(i%2)*.014-.006*((i*3)%4),Y=y+e*(1+i*1.52);M.lathe(x+.008*sin(i*2),Y,z+.008*cos(i*3),[[q-e,0],[q,-e],[q+e,0],[q,e],[q-e,0]],i%2?c:mixColor(c,0x6a4a24,.22),g9.etoffe,20)}M.strand(courbe29([[x+r,y+e*(1+(n-1)*1.52),z],[x+r+.05,y+e*3,z-.09],[x+r+.02,y+e,z-.20],[x+r-.12,y+e*.9,z-.27]],3),()=>e*.92,c,g9.etoffe,6)}
function coffre15(M,{w=.9,d=.48,h=.62,c=chene13,bois=noyer13,fer=0x4a4652}={}){const X=w/2,Z=d/2,Hb=h-Z*.72;M.box(0,.045,0,w+.02,.09,d+.02,bois,g9.bois);listel15(M,0,.078,-Z-.008,w+.02,.026,.018,bois);M.box(0,(Hb+.115)/2,.012,w-.012,Hb-.065,d-.030,bois,g9.bois,{skip:'tuf'});const n=max(2,Math.round(w/.34));for(let i=0;i<n;i++)panneau13(M,-X+w*(i+.5)/n,(Hb+.10)/2,-Z+.004,w/n,Hb-.10,{c:bois,c2:c,b:.044,chevilles:false})
 for(const s of [-1,1])M.at(s*(X-.004),0,0,s*-PI/2,()=>panneau13(M,0,(Hb+.10)/2,0,d-.02,Hb-.10,{c:bois,c2:c,b:.05,chevilles:false}));const L=(u,e=0)=>{const a=-PI/2+u*PI;return [0,Hb+.018+cos(a)*(Z*.72+e),sin(a)*(Z+.012+e)]};nappe13(M,2,12,(u,v)=>{const p=L(v);return [(u-.5)*(w+.030),p[1],p[2]]},c,g9.planche,{centre:[0,Hb-.1,0],mes:[X,d*.75]});for(const s of [-1,1])plein13(M,Array.from({length:13},(_,i)=>{const p=L(i/12);return [p[2],p[1]]}),0,bois,g9.bois,{pose:(a,b)=>[s*(X+.015),b,a],N:[s,0,0]})
 listel15(M,0,Hb-.006,-Z-.010,w+.036,.026,.014,bois);for(const s of [-.62,.62]){const P=Array.from({length:9},(_,i)=>{const p=L(i/8,.003);return [s*X,p[1],p[2]]}),N=P.map(p=>v13.un([0,(p[1]-Hb)/(Z*.72)**2,p[2]/Z**2]));galon13(M,P,.052,N,fer,g9.metal,{dz:.0010});for(let i=1;i<8;i+=2)clou13(M,v13.plus(P[i],N[i],.002),N[i],.0085,0xb8862f,g9.metal,6);galon13(M,[[s*X,Hb-.01,-Z-.002],[s*X,.10,-Z-.002]],.052,[0,0,-1],fer,g9.metal,{dz:.0012});for(const y of [.14,Hb*.55,Hb-.05])clou13(M,[s*X,y,-Z-.004],[0,0,-1],.0085,0xb8862f,g9.metal,6)}
 M.at(0,Hb-.035,-Z-.020,0,()=>{decoupe13(M,miroir15([[0,.062],[.040,.050],[.044,-.010],[.030,-.044],[0,-.062]]),.010,0xc98f3c,{l:g9.metal,b:.003,dos:false});aplat13(M,rond13(0,-.008,.0085,7),0x1c1414,-.0016,{g:g9.mat});aplat13(M,[[-.004,-.010],[.004,-.010],[.006,-.032],[-.006,-.032]],0x1c1414,-.0016,{g:g9.mat})});for(const s of [-1,1])M.strand(courbe29([[s*(X+.006),Hb*.72,-.075],[s*(X+.034),Hb*.62,-.055],[s*(X+.036),Hb*.58,0],[s*(X+.034),Hb*.62,.055],[s*(X+.006),Hb*.72,.075]],3),()=>.0085,fer,g9.metal,6)}
const tablette15=(M,x,y,z,w,d=.20,{c=chene13,bois=noyer13,n=2}={})=>M.at(x,y,z,0,()=>{plateau13(M,[[-w/2,-d],[w/2,-d],[w/2,0],[-w/2,0]],-.026,.026,c,{});for(let i=0;i<n;i++){const u=n===1?0:(i/(n-1)-.5)*(w-.20);M.at(u-.014,-.026,0,PI/2,()=>decoupe13(M,[[0,0],[d*.86,0],...souple15([[d*.80,-.030],[d*.50,-.052],[d*.30,-.095],[.030,-.150]],2),[0,-.165]],.028,bois,{b:.004}))}})
const coupe15=(M,x,y,z,s=1,c=0xd9a441,{cabosse=0,ry=0}={})=>M.at(x,y,z,ry,()=>{tour13(M,[[.052,0,c],[.056,.008,c],[.030,.022,c],[.012,.040,c],[.019,.058,c],[.012,.074,c],[.040,.098,c]],9,{g:g9.metal});tour13(M,[[.040,.098,c],[.066,.140,c],[.074,.190,c],[.080,.232,c],[.086,.240,c],[.074,.236,c],[.050,.130,c]],12,{g:g9.metal,cotes:6,creux:.05+cabosse*.09});for(const k of [-1,1])M.strand(courbe29([[k*.068,.215,0],[k*.108,.222,0],[k*.106,.165,0],[k*.058,.128,0]],2),()=>.0068,c,g9.metal,5)},{s})
const banniere15=(M,x,y,z,w,h,c,motif='heaume',c2=0xf0dfb8,c3=0xe0b04c)=>{const f=(u,v)=>{const a=u-.5;return [x+a*w,y-v*h+(v>.8?-(v-.8)*h*.55*(1-abs(a)*2):0),z-.030-.016*sin(u*9.4+v*1.2)*(.3+v)]};nappe13(M,10,6,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.88+.16*sin(u*9.4+v*1.2+1.4)});const p=(a,b)=>{const u=clamp(.5+a*.5),v=clamp(.44-b*.40*w/h*1.05);const q=f(u,v);return {p:[q[0],q[1],q[2]-.002],n:[0,0,-1]}};motifs15[motif](M,p,c2,c3,.80);for(const s of [.035,.965])galon13(M,Array.from({length:7},(_,i)=>f(s,i/6)),.022,[0,0,-1],c3,g9.etoffe,{dz:.003});frange13(M,Array.from({length:7},(_,i)=>f(i/6,1)),.055,{c:c3,c2,pas:.022,tete:.018});M.cyl(x,y+.012,z-.032,.013,.013,w+.16,noyer13,g9.bois,8,{rz:PI/2});for(const s of [-1,1])M.lathe(x+s*(w/2+.08),y+.012,z-.032,[[.013,0],[.026,.012],[.014,.026],[.022,.042],[0,.062]],0xd9a441,g9.metal,8,{rz:-s*PI/2})}
const fanions15=(M,P,C,{pas=.17,h=.17}={})=>{const L=courbe29(P,5),Q=pas13(L,pas);M.strand(L,()=>.0045,0xc9a870,g9.etoffe,4);Q.forEach((q,i)=>{const n=Q[min(Q.length-1,i+1)],p=Q[max(0,i-1)],d=v13.un(v13.moins(n,p)),e=pas*.40;M.color(C[i%C.length]);for(const s of [-1,1])facette9(M,[v13.plus(q,d,-e),v13.plus(q,d,e),[q[0]+.012*sin(i*2),q[1]-h,q[2]-.012*cos(i*2.3)]].map(t9=>[t9[0],t9[1],t9[2]+s*.0012]),[0,.1,s],[[0,0],[pas*.8,0],[pas*.4,h]],g9.etoffe,[1.05,1.05,.85])})}
const toise15=(M,x,y,z,h,N,{c=0xe9d9b4,bois=noyer13}={})=>M.at(x,y,z,0,()=>{decoupe13(M,miroir15([...souple15([[0,h+.10],[.05,h+.085],[.09,h+.02]],2),[.095,h],[.095,.02],[.075,0],[0,0]]),.020,c,{b:.004,dos:false});marque15(g9.mat,()=>motifs15.coeur(M,mur15(0,h+.015,-.0212,.050),0xb8483a,0xe0b04c));for(let i=1;i<h/.05;i++)trait15(M,[[.090,i*.05],[.090-(i%2?.018:.034),i*.05]],-.0212,.0018,0x5a3a28);N.forEach(([v,t9],i)=>{trait15(M,[[.050,v],[-.080,v+.002]],-.0214,.0030,i===N.length-1?0xb8332c:0x3a4a7a);ecrit15(M,t9,.030,v+.008,.030,-.0214,{c:0x3a2a24,w:.0020})});for(const v of [.05,h-.04])clou13(M,[0,v,-.021],[0,0,-1],.008,or13b,g9.metal,6)})
const tonneau15=(M,x,y,z,{r=.26,h=.62,c=chene13,plein=0x3a2418,fer=0x4a4652}={})=>{const n=14,B=v=>r*(.86+.14*sin(PI*(.10+.80*v)))/.98;for(let i=0;i<n;i++)M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v),v*h]),mixColor(c,i%3?0x5a3420:0xd9a468,.10+.10*((i*5)%3)),g9.bois,1,{from:tau*(i+.03)/n,arc:tau*.94/n});M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v)-.010,v*h]),mixColor(c,0x1a0e08,.72),g9.mat,n);M.lathe(x,y,z,[[B(1),h],[B(1)-.022,h+.002],[B(1)-.024,h-.05],[0,h-.052]],plein,g9.mat,n);for(const v of [.10,.50,.90])M.lathe(x,y+v*h,z,[[B(v)-.004,-.020],[B(v)+.007,-.018],[B(v)+.007,.018],[B(v)-.004,.020]],fer,g9.metal,n)}
const fichee15=(M,x,y,z,{rx=0,rz=0,ry=0,c=0xc99a62,fil=0x24406f}={})=>M.at(x,y,z,ry,()=>{M.box(0,-.13,0,.046,.26,.014,c,g9.bois,{skip:'b'});pave13(M,0,.012,0,.170,.028,.034,mixColor(c,0x5a3420,.35),g9.bois,{b:.006});M.lathe(0,.024,0,[[.015,0],[.018,.045],[.014,.100],[.013,.112]],fil,g9.cuir,6);M.ball(0,.150,0,.024,.024,.024,mixColor(c,0x5a3420,.25),g9.bois,7)},{rx,rz})
const bottes15=(M,x,z,ry,{c=0x4a3024,s=1,revers=0x8a5a38}={})=>M.at(x,0,z,ry,()=>{for(const q of [-1,1])M.at(q*.085,0,q*.022,q*-.12,()=>{M.lathe(0,0,0,[[.052,.020],[.056,.075],[.050,.150],[.058,.250],[.066,.300]],c,g9.cuir,8,{sz:1.12});M.lathe(0,0,0,[[.066,.255],[.074,.262],[.076,.305],[.066,.310],[0,.250]],revers,g9.cuir,8,{sz:1.12});M.ball(0,.046,-.058,.050,.044,.100,c,g9.cuir,8);M.box(0,.010,-.035,.092,.020,.215,0x2a1c16,g9.cuir,{soft:.3})},{rz:q*(q>0?.05:.02)})},{s})
const gueridon15=(M,x,z,{r=.26,h=.60,c=chene13,p=noyer13}={})=>{M.lathe(x,0,z,[[r*.90,h-.034],[r*.98,h-.026],[r,h-.012],[r*.985,h-.002],[r*.93,h],[r*.90,h-.006],[0,h-.006]],c,g9.bois,20);M.lathe(x,0,z,[[.030,.10],[.052,.13],[.030,.18],[.040,.26],[.026,.36],[.022,.44],[.038,h-.09],[.070,h-.034]],p,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.5,s=sin(a),k=cos(a);M.strand(courbe29([[x+s*.020,.150,z+k*.020],[x+s*.090,.135,z+k*.090],[x+s*.150,.055,z+k*.150],[x+s*.195,.014,z+k*.195]],2),u=>.024-.009*u,p,g9.bois,6)}}
function dais15(M,x,z,w,d,y0,y1,c=0xa8343a,c2=0xf0e2c2,{bois=noyer13,faite=.42,n=8,coins='1111'}={}){const X=w/2,Z=d/2;for(let i=0;i<4;i++){if(coins[i]!=='1')continue;const sx=i%2?1:-1,sz=i<2?-1:1;M.lathe(x+sx*X,0,z+sz*Z,[[.024,y0],[.030,y0+.03],[.018,y0+.06],[.018,y1-.05],[.028,y1-.03],[.016,y1]],bois,g9.bois,7);M.lathe(x+sx*X,y1,z+sz*Z,[[.012,0],[.026,.024],[.012,.052],[0,.070]],0xd9a441,g9.metal,7);if(sz<0){const c9=i%2?c:0x24406f;M.strand([[x+sx*X,y1+.06,z+sz*Z],[x+sx*X,y1+.30,z+sz*Z]],()=>.0045,bois,g9.bois,4);M.color(c9);for(const s of [-1,1])facette9(M,[[x+sx*X,y1+.29,z+sz*Z+s*.001],[x+sx*X,y1+.17,z+sz*Z+s*.001],[x+sx*X-sx*.19,y1+.225,z+sz*Z+.03+s*.001]],[0,0,s],[[0,0],[0,.12],[.19,.06]],g9.etoffe)}}
 for(let i=0;i<n;i++)for(const s of [-1,1])nappe13(M,1,3,(u,v)=>{const a=(i+u)/n,e=1-v;return [x-X-.03+(w+.06)*a,y1+faite*v-.045*sin(PI*v)-.022*sin(PI*a)*(1-v),z+s*(Z+.03)*e]},i%2?c2:c,g9.etoffe,{vers:[0,.6,s*.6],k:(u,v)=>.88+.16*v});
 for(const s of [-1,1])for(let i=0;i<n;i++){const a=x-X-.03+(w+.06)*i/n,b=a+(w+.06)/n,zz=z+s*(Z+.032),q=[[a,y1+.004,zz],[b,y1+.004,zz],[b,y1-.10,zz],[(a+b)/2,y1-.155,zz],[a,y1-.10,zz]];for(const k of [-1,1]){M.color(i%2?c2:c);facette9(M,q.map(p=>[p[0],p[1],p[2]+k*.0015]),[0,0,k],q.map(p=>[p[0]-a,p[1]-y1]),g9.etoffe,[1.05,1.05,.92,.86,.92])}}
 galon13(M,[[x-X-.03,y1-.004,z-Z-.036],[x+X+.03,y1-.004,z-Z-.036]],.022,[0,0,-1],0xe0b04c,g9.etoffe,{o:orn9.corde});for(const s of [-1,1]){M.color(c);for(const k of [-1,1])facette9(M,[[x+s*(X+.03)+k*.001,y1,z-Z-.03],[x+s*(X+.03)+k*.001,y1,z+Z+.03],[x+s*(X+.03)+k*.001,y1+faite,z]],[k,0,0],[[0,0],[d,0],[d/2,faite]],g9.etoffe,[.9,.9,1.1])}}
//@@ chezeux.js
'use strict'
class Huchier15 extends Orfevre{
 constructor(r=null){super();this.feux=[];this.atres=[];this.salle=r}
 cyl(x,y,z,a,b,h,c,l,n,o){if(c===0xfff4dc&&a===.026&&h===.12){feu15(this,x,cire13(this,x,y-.06,z,.118,.0185,this.feux.length+1),z);return this}return super.cyl(x,y,z,a,b,h,c,l,n,o)}
 ball(x,y,z,a,b,d,c,l,n,o){if(c===0xffa94a&&b===.038&&o?.glow)return this;return super.ball(x,y,z,a,b,d,c,l,n,o)}
 box(x,y,z,w,h,d,c,l=0,o={}){const m=min(w,h,d);if((l===3||l===11)&&m>=.030&&w*h+h*d+w*d>.075&&!o.taper&&!o.glow&&!o.skip&&!o.sway)return pave13(this,x,y,z,w,h,d,c,l===11&&m<.20?g9.planche:g9.bois,{rx:o.rx||0,ry:o.ry||0,rz:o.rz||0});return super.box(x,y,z,w,h,d,c,l,o)}
}
const feu15=(M,x,y,z,k=1)=>{if(M.feux){const p=M.point(x,y,z);M.feux.push([p.x,p.y,p.z,k])}return [x,y,z]}
function atre15(r,cote,u,{l=.98,d=.72,hotte=27,jambe=20,bois=0x5a3626,clair=0x9a6a3c,manteau=1.30,chaudron=0xc9713c,s=.86}={}){
 const m=murDe(r,cote),c=cos(m.ry),q=sin(m.ry),X=m.x+c*u,Z=m.z-q*u,zf=-d,o=l*.60,zc=-d*.56,H=r.h+.12,g=group(town),F=new Parement(),M=new Mason();g.userData.face=[m.nx,m.nz];r.walls.push(g);r.atre=g;r[r.k==='chez'?'feu15':'foyer']={x:X-r.x+q*zc,y:.13,z:Z-r.z+c*zc,nx:-m.nx,nz:-m.nz}
 F.at(X,0,Z,m.ry,()=>{const L=l+.24,D=d+.40
  F.face([[-L,.08,-D+.03],[L,.08,-D+.03],[L,.08,zf],[-L,.08,zf]],[0,1,0],22,{k:[.92,.92,1,1]});F.face([[-L,0,-D],[L,0,-D],[L,.08,-D+.03],[-L,.08,-D+.03]],[0,0,-1],22,{k:[.6,.6,.95,.95]});for(const s of [-1,1]){F.face([[s*(L+.03),0,-D],[s*(L+.03),0,0],[s*L,.08,0],[s*L,.08,-D+.03]],[s,0,0],22,{k:[.6,.6,.95,.95]});F.face([[s*l,.08,zf],[s*L,.08,zf],[s*L,.08,0],[s*l,.08,0]],[0,1,0],22,{k:.8})}
  F.face([[-o*.82,.08,-.12],[o*.82,.08,-.12],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,0,-1],21,{z:[.30,.30,1,1]});for(const s of [-1,1])F.face([[s*o,.08,zf],[s*o*.82,.08,-.12],[s*o*.82,manteau,-.12],[s*o,manteau,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]})
  F.face([[-o,.082,zf],[o,.082,zf],[o*.82,.082,-.12],[-o*.82,.082,-.12]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-o,manteau-.04,zf],[o,manteau-.04,zf],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,-1,0],20,{z:1,k:.4})
  for(const s of [-1,1]){const w=l-o,x=s*(o+w/2);F.pave(x,manteau*.53,zf/2,w,manteau*.92,-zf,jambe,'flr',{z:[.12,.12,.30,.30]});F.pave(x,.17,zf/2-.03,w+.07,.18,-zf+.06,26,'flrt');for(const [y,e,h] of [[manteau-.30,.10,.08],[manteau-.215,.17,.08],[manteau-.13,.24,.09]])F.pave(x,y,zf-e/2,w+.05,h,e,26,'flrtu')}
  F.face([[-o,manteau-.09,zf],[o,manteau-.09,zf],[o,manteau,zf],[-o,manteau,zf]],[0,0,-1],20,{z:.9})
  const y0=manteau+.31,w0=l*.94,w1=l*.58,z0=zf*.90,z1=zf*.46,n=5;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,W=v=>mix(w0,w1,v**.8),E=v=>mix(z0,z1,v**.8),Y=v=>mix(y0,H,v),k=v=>.5*max(0,1-v*2.8);for(let i=0;i<4;i++){const e=(t9,v)=>[mix(-W(v),W(v),t9),Y(v),E(v)],f=(t9,v)=>k(v)*(1-(2*t9-1)**2);F.face([e(i/4,a),e((i+1)/4,a),e((i+1)/4,b),e(i/4,b)],[0,.2,-1],hotte,{z:hotte===20?[f(i/4,a),f((i+1)/4,a),f((i+1)/4,b),f(i/4,b)]:0,k:hotte===20?1:[1-.5*f(i/4,a),1-.5*f((i+1)/4,a),1-.4*f((i+1)/4,b),1-.4*f(i/4,b)]})}for(const s of [-1,1])F.face([[s*W(a),Y(a),E(a)],[s*W(a),Y(a),0],[s*W(b),Y(b),0],[s*W(b),Y(b),E(b)]],[s,.2,0],hotte,{k:.86})}
  F.pave(0,y0-.03,zf*.50,l*2.02,.10,-zf*1.0,26,'flrt');F.pave(0,H-.10,z1*.6,l*1.3,.11,-z1*1.2,26,'flrtu')
  F.at(0,.085,zc,0,()=>M.at(X,0,Z,m.ry,()=>M.at(0,.085,zc,0,()=>lit9(F,M,s*.92))))})
 M.at(X,0,Z,m.ry,()=>{const y=manteau+.10;M.box(0,y,zf-.055,l*2.26,.19,.34,bois,3);M.box(0,y-.125,zf-.02,l*1.44,.05,.24,mixColor(bois,0,.25),3);M.box(0,y+.125,zf*.62-.08,l*2.42,.07,-zf*.98,clair,3);M.box(0,y+.082,zf-.075,l*2.34,.035,.37,mixColor(bois,0,.2),3);for(let i=-3;i<=3;i++){M.ball(i*l*.33,y,zf-.232,.028,.028,.016,brass,0,8);if(i%2)M.at(i*l*.33,y,zf-.228,0,()=>{for(let k=0;k<4;k++)M.box(0,0,0,.085,.014,.007,brass,0,{rz:k*PI/4})})}
  for(const s of [-1,1])M.at(s*o*.62,.08,zf-.02,0,()=>{for(const k of [-1,1])M.strand([[k*.08,0,0],[k*.07,.055,0],[k*.02,.10,0],[0,.105,0]],()=>.012,iron,0,6);M.strand([[0,.10,0],[0,.25,-.01],[0,.37,0]],v=>.016-.004*v,iron,0,7);M.lathe(0,.365,0,[[.010,0],[.030,.010],[.034,.040],[.022,.070],[0,.082]],brass,0,11);M.strand([[0,.11,0],[0,.12,.10],[0,.11,-zf*.55],[0,.02,-zf*.62]],()=>.013,iron,0,6)})
  for(const [z,k] of [[zf*.66,0],[zf*.40,1]]){const x=-l-.06;M.cyl(x+.02,.90,z,.007,.007,.05,iron,0,5,{rz:PI/2});M.cyl(x,.58,z,.0078,.0078,.60,iron,0,6);M.ball(x,.89,z,.015,.020,.015,brass,0,8);if(k)M.box(x,.27,z,.011,.13,.10,iron,0);else M.strand([[x,.30,z],[x,.24,z+.005],[x,.23,z+.045]],()=>.008,iron,0,5)}})
 F.build(g,{cast:false});M.build(g)
 if(chaudron!==null&&!R.software){const [cx,cz]=[l+.02,zf-.22],k=metier9();k.at(X+c*cx+q*cz,.08,Z-q*cx+c*cz,m.ry,()=>{k.lathe(0,0,0,[[0,.010],[.085,.010],[.140,.045],[.165,.112],[.154,.185],[.134,.214],[.143,.230],[.136,.235],[.127,.215],[.145,.170],[.150,.110],[.122,.052],[0,.036]],chaudron,g9.metal,18);k.strand(Array.from({length:9},(_,i)=>{const v=PI*i/8;return [.148*cos(v),.20+.045*sin(v),.13*sin(v)]}),()=>.0065,0x4a4652,g9.metal,5)});k.build(g,{cast:false})}
 if(!R.software)flammes9(g,X+q*zc,.11,Z+c*zc,s,u*.37+X*.13);else (r.flames??=[]).push(flammesSimples(g,X+q*zc,.18,Z+c*zc));return g}
{
 const neuf=(k,fn)=>{const a=meubler[k];meubler[k]=(M,...q)=>M instanceof Huchier15?fn(M,...q):a(M,...q)},fonce=(c,k=.25)=>mixColor(c,0x1c0f0a,k),pale=(c,k=.25)=>mixColor(c,0xffe2b0,k)
 neuf('lit',(M,x,z,ry,{w=1.05,l=1.95,c=0x7a2a8c,drap=0xfdf8ee,bois=0x7a4a2c,tete=1.15,pied=.62,defait=false,...o}={})=>M.at(x,0,z,ry,()=>lit15(M,{w,l,tete,pied,bois:fonce(bois,.18),clair:pale(bois,.10),C:[c,pale(c,.62),mixColor(c,0xd99a4a,.42)],drap,defait:defait?1:0,...o})))
 neuf('table',(M,x,z,ry,w,d,h=.76,c=0xb07a45,c2=0x6a4027)=>M.at(x,0,z,ry,()=>{if(w>=1.25)table15(M,{w,d,h,bois:fonce(c2,.10),clair:pale(c2,.12),dessus:c});else{const X=w/2-.09,Z=d/2-.09;plateau13(M,rect13(w,d,.02),h-.045,.045,c,{lt:g9.planche});for(const s of [-1,1]){for(const q of [-1,1])pied15(M,s*X,q*Z,h-.045,.036,fonce(c2,.10));pave13(M,s*X,h-.095,0,.024,.085,2*Z-.04,c2,g9.bois);pave13(M,0,h-.095,s*Z,2*X-.04,.085,.024,c2,g9.bois)}}}))
 neuf('chaise',(M,x,z,ry,c=0x8a5a34,coussin=null,h=.47)=>M.at(x,0,z,ry,()=>chaise15(M,{h,c:pale(c,.08),p:fonce(c,.22),coussin,motif:['rose','etoile','coeur','lacis'][floor(abs(x*3+z*5))%4]})))
 neuf('tabouret',(M,x,z,c=0xa9713f,h=.46)=>tabouret15(M,x,z,{h,c,p:fonce(c,.35),ry:x*2+z}))
 neuf('fauteuil',(M,x,z,ry,c,bois=0x5a3626)=>M.at(x,0,z,ry,()=>fauteuil15(M,{c,bois,plaid:{c:mixColor(c,0x2a3a5a,.55)}})))
 neuf('etagere',(M,x,y,z,ry,w,n,pas,fn,c=0x8a5a34,p=.3)=>M.at(x,y,z,ry,()=>{for(let k=0;k<n;k++){M.at(0,k*pas-.0225,0,0,()=>plateau13(M,rect13(w,p),0,.045,c,{}));fn(k,k*pas+.024)}const H=(n-1)*pas+.12;for(const s of [-1,1])M.at(s*(w/2+.02)-.0225,-.06,0,PI/2,()=>decoupe13(M,[[-p/2,0],...souple15([[p*.34,0],[p*.46,.05],[p*.40,H*.30],[p*.48,H*.55],[p*.38,H*.86],[p*.44,H+.02]],2),[p*.30,H+.07],[-p/2,H+.10]],.045,fonce(c),{b:.005}))}))
 neuf('tapis',(M,x,z,w,d,L,ry=0)=>tapis15(M,x,z,w-.08,d,{ry,fond:L[0],bord:L[1]??fonce(L[0]),fil:L[2]??0xe0b04c,frange:L[3]??0xf0dfb8,motifs:w>2.2?['etoile','rose','etoile']:['rose'],c:L[2]??0xf0dfb8,c2:L[1]??0xe0b04c,s:min(.30,d*.16)}))
 neuf('rond',(M,x,z,r,L)=>rond15(M,x,z,r-.05,{bord:L[0],fil:L[1],fond:L[2]??fonce(L[0],-.2),clair:pale(L[1],.4)}))
 neuf('rideau',(M,x,y,z,ry,w,h,L,vent=0)=>M.at(x,y,z,ry,()=>rideau15(M,w,h,L)))
 neuf('atre',(M,x,z,ry,o={})=>{M.atres.push([x,z,ry,o])})
 neuf('poele',(M,x,z,ry,c=0x3f7f8f,h=3.4)=>M.at(x,0,z,ry,()=>poele15(M,c,h)))
 neuf('armoire',(M,x,z,ry,{w=1.4,h=2.1,c=0x6a4027,p=0x8a5a34,panneau=0x4a6d94}={})=>M.at(x,0,z,ry,()=>armoire15(M,{w,h,bois:c,clair:p,panneau})))
 neuf('coffre',(M,x,z,ry,w=.9,c=0x8a5a34,fer=0x4a4652)=>M.at(x,0,z,ry,()=>coffre15(M,{w,d:.48,h:.66,c,bois:fonce(c,.28),fer:fer===iron?0x4a4652:fer})))
 neuf('cadre',(M,x,y,z,w,h,c,fond,fn)=>{cadre13(M,x,y,z,rect13(w,h),[[.060,0],{c,l:g9.bois},[.060,.018],{c,l:g9.bois,k:1.08},[.046,.032],[.018,.030],{c:pale(c,.35),l:g9.bois,o:orn9.perles},[.004,.022],{c,l:g9.bois,k:.8},[-.004,.010]]);face13(M,[[x-w/2,y-h/2,z-.010],[x+w/2,y-h/2,z-.010],[x+w/2,y+h/2,z-.010],[x-w/2,y+h/2,z-.010]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],fond,g9.etoffe);fn?.(z-.013)})
 neuf('lustre',(M,x,y,z,r=.55,n=6,c=0x7a4a2c)=>lustre15(M,x,y,z,{r,n,bois:fonce(c,.12),haut:(M.salle?.h??y+.8)-.02}))
 neuf('falot',(M,x,y,z,s=1)=>{lanterne15(M,x,y,z,{s:1.25*s});const h=(M.salle?.h??y+1)-.02,b=y+.49*s;if(h>b+.05&&h-b<2.4)chaine9b(M,x,b,h,z,0x4a4652,.017)})
 neuf('poutres',()=>{})
 const tome=(M,x,y,z,e,h,p,c,rz,or)=>M.at(x,y,z,0,()=>{const Z=-p/2,a=e/2,l=g9.cuir;M.color(c);const m=M.n;for(const [u,w,n,v] of [[-a,Z+.012,-.8,-.6],[-a*.5,Z,-.3,-.95],[a*.5,Z,.3,-.95],[a,Z+.012,.8,-.6]])for(const [q,k] of [[0,.72],[h,1.04]])M.vert(u,q,w,n,0,v,q,u,l,0,0,k);for(let i=0;i<3;i++){facette13(M,m+i*2,m+i*2+1,m+i*2+3);facette13(M,m+i*2,m+i*2+3,m+i*2+2)}M.box(0,h/2,.004,e,h,p-.016,c,l,{skip:'fbu'});if(or)for(const q of [.20,.80])face13(M,[[-a*.7,h*q-.004,Z-.0012],[a*.7,h*q-.004,Z-.0012],[a*.7,h*q+.004,Z-.0012],[-a*.7,h*q+.004,Z-.0012]],[0,0,-1],[[0,0],[e,0],[e,.008],[0,.008]],0xd9a441,g9.metal)},{rz})
 neuf('livres',(M,x,y,z,w,r,{L=[0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],h=[.24,.36],p=.2}={})=>{let X=x-w/2;while(X<x+w/2-.05){const e=r(.036,.072),H=r(...h);tome(M,X+e/2,y,z,e*.95,H,p,L[floor(r(L.length))],r()<.09?.13:0,r()<.6);X+=e+.003}})
 neuf('oiseau',(M,x,y,z,ry,c,s=1,c2=0xf6ead0)=>M.at(x,y,z,ry,()=>oiseau15(M,c,c2,s)))
 neuf('affaires',(M,x,y,z,r,L)=>{L.forEach(([dx,dz,c,h,R0])=>M.lathe(x+dx,y,z+dz,[[R0*.62,0],[R0*.86,h*.08],[R0,h*.36],[R0*.80,h*.62],[R0*.46,h*.80],[R0*.50,h*.90],[R0*.66,h],[R0*.54,h*.98],[R0*.40,h*.86]],c,g9.email,12))})
}
const oiseau15=(M,c=0x9aa4b4,c2=0x7a8a9a,s=1)=>M.at(0,0,0,0,()=>{sculpte13(M,'oiseau',0,0,0,{s:1.15,c,l:g9.velours,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075||abs(x)>.043?c2:y>.115?mixColor(c,c2,.45):c});for(const e of [-1,1]){M.ball(e*.0280,.162,-.0785,.0058,.0064,.0050,0x140e12,g9.email,5);M.strand([[e*.018,.036,0],[e*.019,.006,-.002],[e*.021,.001,-.024]],()=>.0034,0xe07a52,g9.mat,4)}},{s})
const rideau15=(M,w,h,L)=>{const n=max(3,Math.round(w/.085)),f=(u,v)=>{const x=(u-.5)*w*(1-.05*sin(PI*v)),k=cos(u*n*PI);return [x,-v*h,.018-(.020+.014*v)*(.5+.5*k)]};if(L.length<2)nappe13(M,n*2,4,f,L[0],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos(u*n*PI))});else{const m=max(2,Math.round(w/.17));for(let i=0;i<m;i++)nappe13(M,4,4,(u,v)=>f((i+u)/m,v),L[i%L.length],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos((i+u)/m*n*PI))})}galon13(M,Array.from({length:n*2+1},(_,i)=>f(i/n/2,.985)),.030,[0,0,-1],mixColor(L[0],0xffe2a0,.5),g9.etoffe,{dz:.003});M.cyl(0,.03,0,.013,.013,w+.18,0xb98a3c,g9.metal,8,{rz:PI/2});for(const s of [-1,1])M.lathe(s*(w/2+.09),.03,0,[[.013,0],[.026,.010],[.016,.022],[.024,.040],[0,.056]],0xd9a441,g9.metal,9,{rz:-s*PI/2});for(let i=0;i<=min(n,9);i++)ring3(M,(i/min(n,9)-.5)*(w-.04),.018,0,.020,.0030,0xb98a3c,g9.metal,8,{rz:PI/2})}
function poele15(M,c=0x3f7f8f,h=3.4){const k=mixColor(c,0xffffff,.55),d=mixColor(c,0x101820,.30);plateau13(M,rect13(.92,.80,.03),0,.10,0xb9ab90,{l:g9.pierre});for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*.34,.10,q*.28,[[.030,0],[.046,.012],[.040,.050],[.050,.070]],d,g9.email,8);plateau13(M,rect13(.82,.72,.02),.165,.055,d,{l:g9.email});M.box(0,.72,0,.74,1.02,.64,c,g9.email,{skip:'tu',soft:.04})
 for(const [ry,W,D] of [[0,.74,.32],[PI/2,.64,.37],[-PI/2,.64,.37]])M.at(0,0,0,ry,()=>{const n=3,e=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){if(!ry&&i===1&&j<2)continue;const x=-W/2+e*(i+.5),y=.225+.255*(j+.5),q=(i+j)%2?c:k;panneau13(M,x,y,-D-.004,e-.006,.248,{c:q,c2:mixColor(q,0xffffff,.12),b:.018,g:.008,ch:.024,chevilles:false,l:g9.email});marque15(g9.email,()=>motifs15[(i+j)%2?'etoile':'rose'](M,mur15(x,y,-D-.0055,.082),(i+j)%2?k:c,0xe0b04c,.9))}})
 plateau13(M,rect13(.86,.76,.03),1.225,.075,d,{l:g9.email,P:[[-.030,0],{c:d,l:g9.email},[0,.022],{c:k,l:g9.email,o:orn9.oves},[0,.052],{c:d,l:g9.email},[-.020,.075]]});M.lathe(0,1.30,0,[[.30,0],[.31,.030],[.25,.085],[.26,.110],[.16,.200],[.17,.225],[.09,.290],[.085,.310]],c,g9.email,16);const H=h-1.6;if(H>.06){M.cyl(0,1.6+H/2,0,.066,.066,H,0x4a4652,g9.metal,11);for(const y of [1.62,1.6+H*.55])M.lathe(0,y,0,[[.067,-.018],[.075,0],[.067,.018]],0x3a3640,g9.metal,11)}
 M.at(0,.475,-.330,0,()=>{decoupe13(M,miroir15([...souple15([[0,.170],[.07,.160],[.12,.110]],2),[.125,-.150],[0,-.150]]),.020,0x3a3640,{l:g9.metal,b:.004,dos:false});for(let i=-1;i<=1;i++)face13(M,[[i*.062-.020,-.090,-.0022],[i*.062+.020,-.090,-.0022],[i*.062+.020,.060,-.0022],[i*.062,.092,-.0022],[i*.062-.020,.060,-.0022]],[0,0,-1],[[-.02,-.08],[.02,-.08],[.02,.06],[0,.08],[-.02,.06]],0xff8a2a,g9.lueur,{k:[1.25,1.25,.70,.45,.70]});M.ball(.098,-.02,-.012,.012,.012,.010,0xd9a441,g9.metal,7)})}
function armoire15(M,{w=1.4,h=2.1,bois=0x6a4027,clair=0x8a5a34,panneau=0x4a6d94}={}){const X=w/2,d=.55,z=-.225;for(const s of [-1,1])for(const q of [-.20,.27])M.lathe(s*(X-.09),0,q,[[.030,0],[.056,.018],[.060,.050],[.040,.080]],bois,g9.bois,9);M.box(0,(h+.08)/2,.05,w,h-.08,d,bois,g9.bois,{skip:'tuf'});M.box(0,h*.5,-.212,w,h-.10,.012,mixColor(bois,0,.3),g9.bois,{skip:'b'})
 for(const s of [-1,1]){const x=s*w*.246,W=w*.462;for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]]){panneau13(M,x,y,z,W,H,{c:bois,c2:clair,b:.060,milieu:mixColor(panneau,clair,.25),chevilles:false});M.mesure?.(0,0);M.demi=0;marque15(g9.mat,()=>{motifs15[H>h*.4?'rose':'coeur'](M,mur15(x,y,z+.0002,min(W,H)*.30),0xf0dfb8,0xd9a23c,.95)})}clou13(M,[s*.040,h*.50,z-.004],[0,0,-1],.016,or13b,g9.metal,8);M.at(s*.040,h*.50-.040,z-.006,0,()=>M.lathe(0,0,0,[[.016,-.003],[.021,0],[.016,.003]],or13b,g9.metal,9,{rx:PI/2}))}
 for(const s of [-1,1])M.at(s*(X+.001),0,.05,s*-PI/2,()=>{for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.070,chevilles:false})});listel15(M,0,.075,z-.004,w+.02,.050,.026,bois);plateau13(M,rect13(w+.02,d+.04).map(([a,b])=>[a,b+.045]),h-.02,.125,bois,{P:[[-.010,0],[.004,.018],{o:orn9.oves,c:clair,l:g9.bois},[.020,.052],{c:bois,l:g9.bois},[.062,.082],[.066,.108],[.050,.125]]});M.at(0,h+.095,z-.018,0,()=>decoupe13(M,miroir15([...souple15([[0,.170],[.09,.155],[.17,.085],[.30,.060],[X*.72,.045],[X-.02,.006]],2),[X-.02,0],[0,0]]),.030,bois,{b:.005}));coquille13(M,0,h+.170,z-.022,.056,{c:poirier13,l:g9.bois,n:7})}
for(const [g,L] of [['mur',{violette15:{name:'Tenture violette',price:0,s:16,a:0x5c2f6c,b:0xe0b45a},safranee15:{name:'Chaux safran, filet grenat',price:0,s:11,a:0xefcd8e,b:0x8a2444}}],['bois',{lavoir15:{name:'Bleu de lessive',price:0,a:0x6f97a3,b:0x7fb0bf},grenat15:{name:'Grenat',price:0,a:0x4e2420,b:0x7c2440},mer15:{name:'Bleu de mer',price:0,a:0xd9d2c0,b:0x2f7c9c},marine15:{name:'Bleu marine',price:0,a:0x4c2c1c,b:0x223459}}]])for(const k in L)Object.defineProperty(decors9[g],k,{value:L[k],enumerable:false})
const fiches15={
 gradins:{sol:'chene',mur:'creme',bois:'boeuf',rai:[-.62,-.62,.22],masques:{nord:[[-1.5,.72],[-4.65,-4.2],[-2.85,-2.4]],est:[[1.0,2.85],[-.75,.55]],ouest:[[-2.2,-.2],[.25,2.15]],sud:[[1.0,2.42],[-1.75,-1.5]]}},
 fil:{sol:'batons',mur:'violette15',bois:'prune'},craie:{sol:'ardoises',mur:'pierre',bois:'fumee'},plumes:{sol:'jonc',mur:'pochoirVert',bois:'foret'},feu:{sol:'tomettesNuit',mur:'brique',bois:'fumee'},veille:{sol:'azur',mur:'chaux',bois:'roi'},trompe:{sol:'safran',mur:'ocre',bois:'boeuf'},
 serre:{sol:'tomettes',mur:'sinople',bois:'sauge'},etoiles:{sol:'noyer',mur:'nuit',bois:'prune'},lavoir:{sol:'blanc',mur:'faience',bois:'lavoir15'},soupe:{sol:'tomettes',mur:'creme',bois:'sauge'},epices:{sol:'cabochonRouge',mur:'safranee15',bois:'grenat15'},cabane:{sol:'grise',mur:'lambrisBleu',bois:'origine'},
 tablee:{sol:'azur',mur:'chaux',bois:'mer15'},cabine:{sol:'noyer',mur:'lambris',bois:'marine15'},copeaux:{sol:'hongrie',mur:'creme',bois:'clair'}}
const faire15=fn=>{const n=works.length;fn();for(const w of works.splice(n))w()}
const planches15=(r,c)=>{const p=r.porte;if(!p?.pivot)return;p.pivot.traverse(o=>o.geometry?.dispose());p.pivot.clear();const M=new Huchier15(r);vantail15(M,p.w-.055,p.h-.02,false,mixColor(c,0x7a4a2c,.22));M.build(p.pivot,{cast:false})}
function batirFin15(k){
 if(chez7.salle)defait7();const de=typeof performance==='object'?performance.now():0,S=fiches15[k],I=interieurs7[k],o={porte:{w:1.24,h:2.3,arc:false,c:foyers[k].c},graine:k.length*13+5,...I,...S,...chez7.ou},avant=[solids.length,zones.length,doors.length],n0=town.children.length
 const cotes=o.octo?huit11:['nord','est','sud','ouest'],r=chez7.salle={k:'chez',foyer:k,walls:[],hung:[],hauts:[],flames:[],issues:[],lights:o.lampes,...o,name:foyers[k].nom,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2,enter:()=>installe7(k),objets:[]};delete r.sol;delete r.mur;delete r.bois
 r.decor={sol:S.sol,mur:S.mur,bois:S.bois,porte:'assortie',rideau:'aucun',plafond:'solives'};if(o.octo)r.dalle9=dalleRonde11(0);r.rai=S.rai||[.30,-.58,-.60]
 const murs=cotes.map((c,i)=>[c,o.murs?.[o.octo?i:c],i]),len=c=>murDe(r,c).len,fen0=craft.window;r.cotes=o.octo?mursRonds11(o.w,o.h,{}):{nord:{},est:{},sud:{},ouest:{}};for(const [c,fn] of murs){const L=[];if(fn){craft.window=(M,x,y,w,h)=>{L.push({u:x,y,w,h})};try{fn(new Huchier15(r),len(c),dice(7))}finally{craft.window=fen0}}const W=r.cotes[c];if(L.length)W.fenetres=L.map(f=>({cols:f.w>1.15?3:2,force:.55,...f,soleil:c===(S.soleil||'est')}))}
 for(const c in S.masques||{})(r.cotes[c].masques??=[]).push(...S.masques[c].map(([a,b])=>[a,b,1.3,3]))
 Object.assign(r.cotes.sud,{baies:[{u:0,w:r.porte.w,h:r.porte.h}]})
 r.garnir=()=>{porche11(r,{mur:0xe9d2a8});planches15(r,o.porte.c);if(o.octo)plafondRond11(r);else plafond9(r)
  for(const [c,fn,i] of murs){if(!fn)continue;const W=new Huchier15(r),m=murDe(r,c);craft.window=()=>{};try{W.at(m.x,0,m.z,m.ry,()=>fn(W,m.len,dice(o.graine+i*3)))}finally{craft.window=fen0}if(W.n)W.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}
  const M=new Huchier15(r);M.at(o.x,0,o.z,0,()=>o.meuble(M,r,dice(o.graine)));for(const [x,z,ry,q] of M.atres){const c=abs(sin(ry))<.5?cos(ry)>0?'nord':'sud':sin(ry)>0?'est':'ouest',m=murDe(r,c),u=cos(m.ry)*(o.x+x-m.x)-sin(m.ry)*(o.z+z-m.z);atre15(r,c,u,{l:min(1.05,(q.manteau||2.2)*.445),bois:q.linteau&&q.linteau!==oak?q.linteau:0x5a3626,...S.atre})}
  M.build(town,{cast:true});const g=group(town);feux15(g,M.feux);S.plus?.(r,M)}
 r.bati=false;batir9(r)
 if(!r.feu15)for(const [x,y,z,s] of o.feux||[]){const g=group(town);if(!R.software)flammes9(g,o.x+x,y-.04,o.z+z,(s||1)*.72,x*.31);else r.flames.push(flammesSimples(g,o.x+x,y,o.z+z));r.feu15??={x,y,z,nz:-1}}
 for(const m of town.children.slice(n0)){m.userData.q='chez';chez7.objets.push(m)}
 for(const [x,z,w,d] of o.blocs||[])wall(o.x+x,o.z+z,w,d,false);for(const [x,z,q] of o.ronds||[])post(o.x+x,o.z+z,q)
 if(o.octo)for(const s of [-1,1])for(const q of [-1,1])solids.push({x:o.x+s*o.w*.5,z:o.z+q*o.d*.5,w:o.w*.29,d:.6,c:cos(s*q*PI/4),s:sin(s*q*PI/4),tall:false})
 zones.push({k:'chez',x0:r.x0+.5,x1:r.x1-.5,z0:r.z0+.5,z1:r.z1-.5,m:9,room:true,name:r.name},{k:'chez',room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()});for(const [name,x,z,texte] of o.regards||[])doors.push({id:'regard',name,x:o.x+x,z:o.z+z,reach:1.0,facing:0,inside:true,open:()=>regarde7(name,texte)})
 chez7.solides=solids.slice(avant[0]);chez7.zones=zones.slice(avant[1]);chez7.portes=doors.slice(avant[2]);chez7.entrees++;r.dormeurs=[];chez7.ms=(typeof performance==='object'?performance.now():0)-de;return r}
{const avant=interieur.regler;interieur.regler=r=>avant(r.k==='chez'?Object.assign(Object.create(r),{foyer:r.feu15||null}):r)}
{const avant=batir7;batir7=k=>fiches15[k]&&refaites15.has(k)&&layered&&!R.software?batirFin15(k):avant(k)}
//@@ maisons.js
'use strict'
{
 const F=interieurs7.gradins,VIN=0x7a2630,NUIT=0x24406f,OR=0xd9a441,LIN=0xf0e2c2,VERT=0x3f7050,ROSE=0xc8687a,bois=0x4e2a20,clair=0x8f5836
 F.lampes=[[-3.5,1.4,-1.2,10,true],[.6,2.9,.0,14]]
 F.regards=[['La coupe cabossée',-3.5,-2.5,'Trois ans qu\u2019Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,-2.2,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d\u2019une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['Le cercle d\u2019entraînement',.4,-1.1,'Un vrai cercle, peint par Anselme et repeint par Lison. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l\u2019hiver dernier.'],['La toise',1.6,-3.0,'Un trait par anniversaire. Le dernier est tout en haut du ruban rouge. À côté, minuscule : « Dans deux ans, je bats Papi. »']]
 F.ronds=[[2.85,-2.75,.45],[-2.4,-2.7,.34],[-3.42,.20,.26]]
 const dessin=(M,x0,y0,s,z)=>{const p=L=>L.map(([a,b])=>[x0-a*s,y0+b*s]),t9=(L,c,w=.0075)=>craie15(M,p(L),z,w,c),rond=(x,y,r,c,w)=>craie15(M,p(tour15(9,r,x,y)),z,w,c),b=0xf2eee2,j=0xf0d070,r=0xe89a90,v=0x9cc4e0
  rond(-.62,.62,.13,j);for(let i=0;i<8;i++){const a=i*tau/8;t9([[-.62+sin(a)*.18,.62+cos(a)*.18],[-.62+sin(a)*.27,.62+cos(a)*.27]],j,.006)}
  t9([[-.16,.28],[-.20,.60],[-.02,.74],[.16,.60],[.12,.28]],b);t9([[-.16,.28],[.12,.28]],b);t9([[-.12,.50],[.09,.50]],b,.011);t9([[-.02,.74],[-.10,.96],[.10,1.0],[.24,.88]],r,.010);t9([[-.14,.26],[-.24,-.18],[.20,-.18],[.10,.26]],b);t9([[-.10,-.18],[-.12,-.50],[-.22,-.52]],b);t9([[.08,-.18],[.10,-.50],[.20,-.52]],b);t9([[.13,.12],[.36,.20]],b);t9([[.36,.02],[.40,.86]],v,.011);t9([[.27,.24],[.49,.20]],v,.009);t9([[-.18,.12],[-.36,.02]],b);rond(-.44,-.04,.15,r)
  t9([[.74,-.50],[.70,-.22],[.92,-.18],[1.02,-.50]],b);rond(.70,-.08,.115,b);t9([[.61,-.01],[.59,.13],[.68,.03]],b);t9([[.74,.03],[.82,.12],[.81,-.03]],b);t9([[1.02,-.46],[1.18,-.30],[1.12,-.12]],b);for(const q of [-1,1])t9([[.60,-.08+q*.015],[.46,-.08+q*.055]],b,.0035);for(const q of [-.04,.05])t9([[.70+q,-.05],[.70+q,-.08]],b,.009)
  t9([[-.90,-.56],[-.30,-.53],[.30,-.57],[1.20,-.54]],0x9ad0a0,.006)}
 F.murs={
  nord(M){craft.window(M,-3.6,2.25,1.0,1.35);craft.window(M,4.02,2.25,.86,1.35);banniere15(M,-.98,3.42,-.02,.86,1.42,VIN,'heaume');banniere15(M,.22,3.42,-.02,.86,1.42,NUIT,'etoile');fanions15(M,[[-3.0,3.42,-.06],[-2.35,3.24,-.08],[-1.62,3.40,-.06]],[OR,ROSE,NUIT,LIN,VERT]);
   for(const [x,c,m] of [[-4.42,VIN,'lacis'],[-2.62,NUIT,'coeur']])M.at(x,1.72,-.02,0,()=>{decoupe13(M,miroir15([...souple15([[0,.22],[.10,.205],[.185,.215],[.190,.05],[.140,-.12],[0,-.25]],2)]),.030,c,{l:g9.email,b:.010,dos:false});M.at(0,0,-.001,0,()=>motifs15[m](M,mur15(0,0,0,.140),LIN,OR,.9));clous13(M,[[-.16,.19,-.002],[0,.198,-.002],[.16,.19,-.002]],[0,0,-1],{pas:.075})})},
  est(M){craft.window(M,-1.9,2.25,1.05,1.4)
   tableau15(M,1.92,2.12,-.035,1.72,1.06,(M,z)=>{ecrit15(M,'Vaisselle',.76,.335,.105,z);trait15(M,[[.76,.300],[.40,.306],[.10,.298]],z,.004);ecrit15(M,'Papi 41',.76,.165,.078,z);baton15(M,.745,.070,.058,z,41,{w:.0032});ecrit15(M,'Lison 43',.76,-.070,.078,z,{c:0xf0d070});baton15(M,.745,-.165,.058,z,43,{w:.0032,c:0xf0d070});ecrit15(M,'Conteste !',.70,-.315,.060,z,{c:0x9cc4e0,penche:.18});ecrit15(M,'Rejete. C.',.60,-.425,.060,z,{c:0xe89a90});dessin(M,-.42,-.02,.36,z)},{bois})
   M.at(.28,2.12,-.030,0,()=>{cadre13(M,0,0,0,rect13(.46,.60),[[.045,0],{c:bois,l:g9.bois},[.045,.016],[.034,.028],{c:OR,l:g9.metal,o:orn9.perles},[.010,.022],{c:bois,l:g9.bois},[-.002,.008]]);face13(M,[[-.23,-.30,-.008],[.23,-.30,-.008],[.23,.30,-.008],[-.23,.30,-.008]],[0,0,-1],[[-.23,-.3],[.23,-.3],[.23,.3],[-.23,.3]],0xeeddb4,g9.mat);ecrit15(M,'Regles',.165,.185,.062,-.0092,{c:0x7a2a24});for(let i=0;i<6;i++){ecrit15(M,String(i+1),.185,.105-i*.072,.034,-.0092,{c:0x7a2a24});trait15(M,[[.140,.120-i*.072],[0,.122-i*.072],[-.18+.05*((i*3)%4),.119-i*.072]],-.0092,.0042,0x4a3a34)}tache15(M,rond13(-.13,-.235,.035,9),mur15(0,0,-.0092,1),0xa82a2a,{l:g9.email})})
   for(const [s,c] of [[-1,0xb8434a],[1,0x24406f]])M.at(-.42+s*.02,1.98,-.055,0,()=>{M.cyl(0,.0,0,.009,.009,.86,bois,g9.bois,6);M.lathe(0,.43,0,[[.009,0],[.018,.012],[0,.032]],OR,g9.metal,7);nappe13(M,4,3,(u,v)=>[-s*(.008+u*.30),.40-v*.24-.02*sin(u*5),-.012*sin(u*6)],c,g9.etoffe,{vers:[0,0,-1],dos:.003})},{rz:s*.38})},
  ouest(M){
   tablette15(M,1.15,2.02,-.02,1.75,.24,{c:clair,bois});[[-.68,.95,OR,0],[-.34,1.18,0xc3ccdb,0],[.02,.84,0xc98a4a,1],[.36,1.08,0xc3ccdb,0],[.70,.98,OR,0]].forEach(([u,s,c,k],i)=>coupe15(M,1.15+u,2.02,-.14,s,c,{cabosse:k,ry:i*.7}));patere15(M,1.15,1.62,-.02,1.75,[-.66,-.36,0,.36,.66],{bois,clair});for(const u of [-.51,.18])arme9(M,'bois-sword',1.15+u,1.63,-.085,0,.62,{fin:.16});M.at(1.90,1.47,-.09,0,()=>{for(let q=0;q<4;q++)M.lathe(0,0,0,[[.235,-.004],[.210,.012],[.130,.034],[.050,.050],[0,.054]],q%2?VIN:LIN,g9.email,5,{rx:-PI/2,from:q*PI/2,arc:PI/2});ring3(M,0,0,-.004,.236,.015,0x4a4652,g9.metal,22,{rx:PI/2});M.lathe(0,0,0,[[.070,.040],[.050,.070],[.018,.082],[0,.084]],0xb8862f,g9.metal,12,{rx:-PI/2})})},
  sud(M){for(const s of [-1,1])craft.window(M,s*3.15,2.2,1.05,1.4)
   patere15(M,1.72,1.78,-.02,1.36,[-.50,-.17,.17,.50],{bois,clair});cape15(M,1.22,1.72,-.09,{w:.50,h:1.24,c:VIN,d:OR});cape15(M,1.55,1.72,-.09,{w:.40,h:1.06,c:0x2a2632,d:LIN,plis:3});patere15(M,2.24,1.18,-.02,.30,[0],{bois,clair});cape15(M,2.24,1.13,-.09,{w:.30,h:.62,c:ROSE,d:LIN,plis:3});chapeau15(M,1.89,1.79,-.125,{c:0x4a3a2c,ruban:VIN,plume:LIN,rx:-1.36,rz:.25});bottes15(M,1.30,-.24,.1,{});bottes15(M,1.66,-.22,-.1,{c:0x2a2224,revers:0x5a5260,s:.92});bottes15(M,2.20,-.20,.2,{c:0x7a4a30,revers:ROSE,s:.62})
   toise15(M,-1.62,.40,-.02,1.32,[[.38,'2 ans'],[.52,'3 ans'],[.67,'4 ans'],[.80,'5 ans'],[.93,'6 ans'],[1.06,'7 ans']],{bois,c:0xb98a56})}}
 F.meuble=(M,r,g)=>{
  const P9=[[VIN,'heaume'],[LIN,'lacis'],[NUIT,'etoile'],[LIN,'coeur'],[VIN,'heaume']];for(let k=0;k<3;k++){const y=.49+k*.46,z=2.40+k*.5;M.at(.80,0,0,0,()=>{M.box(0,y-.27,z+.30,4.60,.44,.56,bois,g9.bois,{skip:'tuf'});P9.forEach(([c],i)=>{const [q,m]=P9[(i+k)%5];panneau13(M,-1.84+i*.92,y-.255,z,.92,.40,{c:bois,c2:clair,b:.050,milieu:mixColor(q,clair,.18),chevilles:false});marque15(g9.mat,()=>motifs15[m](M,mur15(-1.84+i*.92,y-.255,z+.0010,.115),q===LIN?VIN:LIN,OR,.95))});M.at(0,y-.046,z+.265,0,()=>plateau13(M,rect13(4.70,.62),0,.046,clair,{lt:g9.planche}))})}
  for(const s of [-1,1])for(let k=0;k<3;k++)M.lathe(.80+s*2.30,.49+k*.46-.02,2.42+k*.5,[[.034,-.46],[.034,-.05],[.046,-.02],[.046,.02],[.026,.045],[.042,.085],[.030,.120],[0,.130]],bois,g9.bois,6)
  for(let i=0;i<5;i++){const y=.235*(i+1),z=2.42+i*.29;M.at(-1.80,0,z,0,()=>{pave13(M,0,y-.020,.13,.50,.040,.32,clair,g9.bois);pave13(M,0,y-.130,.0,.46,.180,.024,mixColor(bois,clair,.3),g9.bois,{skip:'btu'})})}for(const s of [-1,1])M.at(-1.80+s*.235,0,0,PI/2,()=>decoupe13(M,[[-3.88,0],[-2.40,0],[-2.40,.20],[-3.60,1.17],[-3.88,1.17]],.022,bois,{b:.004}))
  ;[[-.95,0,VIN,'etoile',.2],[.80,0,OR,'heaume',-.05],[2.35,0,NUIT,'coeur',-.2],[-.10,1,ROSE,'rose',.1],[1.55,1,VERT,'lacis',-.15]].forEach(([x,k,c,m,ry],i)=>coussin15(M,x,.49+k*.46,2.645+k*.5,.46,.42,.115,c,{ry,motif:m,c2:c===OR?VIN:LIN,c3:c===OR?VIN:0xe0b04c,creux:.22,n:6,dessous:true}))
  M.at(1.90,.98,3.37,PI/2,()=>literie15(M,{w:.76,l:1.84,C:[ROSE,LIN,0xe0a0a8],c2:OR,carres:'damier',lisere:ROSE,defait:1}));dais15(M,1.90,3.36,2.02,.90,1.41,2.98,ROSE,LIN,{bois});M.at(1.90,1.41,2.92,0,()=>{for(let i=0;i<9;i++)M.lathe(-.88+i*.22,0,0,[[.016,0],[.024,.05],[.013,.12],[.022,.20],[.013,.28],[.018,.34]],clair,g9.bois,5);pave13(M,0,.360,0,1.98,.036,.056,bois,g9.bois)})
  M.at(-1.02,1.41,3.62,.5,()=>{coussin13(M,0,0,0,.50,.46,.10,0x5a6a8a,{creux:.30,n:6});sculpte13(M,'chat',0,.062,0,{s:1.12,c:0xd08a3c,l:g9.velours,patine:.7,teinte:(x,y,z)=>sin(z*62+x*22)>.55?0xa8622a:y<.045&&z<-.06?0xf0dcc0:0xd08a3c})})
  cercle15(M,.5,-.5,1.45,{bois:0xa8743e,ry:.3})
  meubler.atre(M,-4.6,-1.2,-PI/2,{linteau:0x5a3020,manteau:2.1});rond15(M,-2.62,-1.0,.92,{fond:VIN,bord:0x3a1c22,fil:OR,clair:LIN,motif:'heaume',ronde:'coeur'});M.at(-2.95,0,-1.0,PI/2,()=>fauteuil15(M,{c:VIN,bois:noyer13,plaid:{c:0x3f5a52,c2:LIN}}));gueridon15(M,-3.42,.20,{r:.25,h:.58});bougie15(M,-3.50,.58,.12,{h:.085,n:2});M.at(-3.33,.58,.27,.5,()=>{livre15(M,0,0,0,{w:.105,d:.145,cuir:0x3a5a48,lignes:6})});M.at(-3.52,.58,.32,0,()=>{tour13(M,[[.036,0,0xc98a5a],[.044,.020,0xc98a5a],[.040,.075,0xc98a5a],[.043,.090,0xc98a5a],[.036,.086,0xc98a5a],[.030,.050,0x4a2a1c]],10);M.strand(courbe29([[.040,.074,0],[.070,.066,0],[.066,.030,0],[.040,.026,0]],2),()=>.006,0xc98a5a,g9.email,5)})
  tabouret15(M,-3.5,-2.78,{h:.44,c:clair,p:bois});M.at(-3.5,.432,-2.78,.6,()=>{coupe15(M,0,0,0,1.5,OR,{cabosse:1});M.lathe(0,0,0,[[.098,.330],[0,.338]],0x3a2418,g9.mat,10);const T9=courbe29([[0,.33,0],[.02,.47,-.01],[.05,.60,-.03]],3);tige13(M,T9,.0060);for(const [h,a] of [[.42,1.2],[.48,-1.4]])feuille13(M,[.014,h,-.005],[sin(a),.6,cos(a)],[0,1,.2],.085,.030);const F9=repere13([.05,.603,-.03],[.25,.75,-.6]);for(let i=0;i<11;i++)petale13(M,F9,i*tau/11,{r:.012,L:.050,W:.018,e:.10,ouvre:.25,creux:.15,A:tons13(0xf0e6dc),B:tons13(0xffffff),faces:2,mince:true,rangs:forme13.ovale});coeur13(M,F9,.019,.012,{A:tons13(0xd8902c),B:tons13(0xf6cc50)})})
  M.at(-3.4,0,2.85,PI/2,()=>lit15(M,{w:1.12,l:1.92,C:[VIN,LIN,0xb87a48],c2:OR,bois,clair,motif:'heaume',lisere:VIN}));M.at(-2.62,0,2.02,0,()=>bottes15(M,0,0,2.4,{c:0x6a4a38,revers:0xd9c8a8,s:.62}))
  M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.20,0],[.215,.016],[.17,.036],[.060,.052],[.038,.085],[.046,.14],[.026,.30],[.034,.62],[.022,.86],[.036,1.02],[.028,1.10]],bois,g9.bois,11);M.lathe(0,1.10,0,[[.028,0],[.13,.018],[.185,.050],[.190,.066],[.165,.052],[0,.030]],clair,g9.bois,14);for(let i=0;i<22;i++){const a=i*2.4,q=.150+.012*sin(i*3);M.strand([[sin(a)*q,1.150+.006*(i%4),cos(a)*q],[sin(a+.55)*(q+.008),1.158+.007*(i%3),cos(a+.55)*(q+.008)],[sin(a+1.05)*q,1.150+.005*(i%2),cos(a+1.05)*q]],()=>.0052,i%3?0xc9a055:0x9a7434,g9.etoffe,3)}M.at(0,1.150,0,.6,()=>oiseau15(M,0xa9b2c2,0x707c90,1.25))})
  M.at(4.1,0,-.6,PI,()=>lit15(M,{w:1.05,l:1.95,C:[0x2a2632,0xf0e8d8],c2:OR,carres:'damier',bois:0xb8ab94,clair:0xe6dfcf,motif:'etoile',lisere:0x2a2632,drap:0xfaf6ec}));tapis15(M,3.02,-.6,.74,1.40,{fond:0xe6dcc4,bord:0x2a2632,fil:OR,motifs:['etoile'],c:0x2a2632,s:.20,semis:false});lutrin15(M,3.88,1.02,PI/2,{bois:0x3a2c30,clair:0x6a4a3c,livre:{cuir:0x24406f}})
  tonneau15(M,3.02,0,-2.92,{r:.25,h:.56});for(let i=0;i<4;i++){const a=i*1.6+.3,s=sin(a),k=cos(a);fichee15(M,3.02+s*.09,.66+.03*(i%2),-2.92+k*.09,{ry:a,rx:.15+.03*i,c:i%2?0xc99a62:0xb98350,fil:[VIN,NUIT,VERT,OR][i]})}panier15(M,2.62,0,-2.50,{r:.21,h:.19,n:12});[[0,0,VIN],[.11,.03,NUIT],[-.10,.05,OR],[.02,-.11,ROSE],[-.04,.11,LIN],[.04,.02,VERT,.11]].forEach(([a,b,c,h=0],i)=>{M.ball(2.62+a,.165+h,-2.50+b,.066,.064,.066,c,g9.cuir,8);M.lathe(2.62+a,.165+h,-2.50+b,[[.0655,-.007],[.0675,.007]],LIN,g9.etoffe,8,{rx:i,rz:i*.7})})
  meubler.lustre(M,.6,2.98,.2,.56,6,bois)}
}
//@@ biensneufs.js
'use strict'
{
 const F=furnishings,ici=()=>nidR?.bien==='pont'?['pont','clef','pont']:['heaume','etoile','heaume']
 F.banc.make=M=>{const o=livery(),m=ici();banc15(M,{w:1.70,h:1.40,fond:.60,galette:o.main,coussins:[[o.main,m[0],o.hem,o.hem],[o.two,m[1],o.main,o.hem],[o.main,m[2],o.hem,o.hem]]})}
 F.grande_table.make=M=>{const o=livery();table15(M,{w:1.8,d:.88,h:.783,chemin:{c:o.main,c2:o.hem,l:.34,L9:.17}})}
 F.tapis_rond.make=M=>{const o=livery();rond15(M,0,0,.85,{fond:mixColor(o.main,0x301018,.12),bord:mixColor(o.two,0x1c1a2a,.45),fil:o.hem,clair:0xf0dfb8})}
 F.bibliotheque.make=M=>biblio15(M)
 const cires=[[-.052,.018,.150,.0165],[.042,-.030,.105,.0165],[.040,.048,.068,.0175]]
 const neuf=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant)G.vivant=vivant;furnishings[k]=G}
 neuf('chandelles',M=>{M.lathe(0,0,0,[[.086,0],[.108,.004],[.116,.016],[.110,.018],[.100,.008],[0,.006]],0xd9a441,g9.metal,20,{sz:.80});for(const [x,z,h,r] of cires)cire13(M,x,.008,z,h,r,floor(h*90));for(const s of [-1,1])M.strand(courbe29([[s*.106,.012,-.026],[s*.128,.026,-.014],[s*.128,.026,.014],[s*.106,.012,.026]],3),()=>.0042,0xd9a441,g9.metal,5)},'cires15')
 vivants29.cires15=g=>{flammes12(g,cires.map(([x,z,h,r])=>[x,.008+h+r*.30,z]),.046);return ()=>{}}
 F.pichet.make=M=>{const c=0xb9693c,c2=0xe9d8b4;tour13(M,[[.058,0,c],[.078,.012,c],[.092,.060,c],[.090,.105,c2],[.074,.140,c2],[.050,.168,c],[.044,.192,c],[.056,.222,c],[.052,.226,c],[.040,.196,0x5a2e1c],[.030,.150,0x5a2e1c]],18,{x:-.10});for(let i=0;i<9;i++){const h=i*tau/9;tache15(M,[[-.012,.106],[.012,.106],[.007,.126],[-.007,.126]],(u,v)=>{const R9=mix(.0905,.079,(v-.105)/.035)+.0008,a=h+u/R9;return {p:[-.10+sin(a)*R9,v,-cos(a)*R9],n:[sin(a),.3,-cos(a)]}},0x2f5f7a,{l:g9.email})}M.strand(courbe29([[-.148,.204,0],[-.200,.196,0],[-.208,.130,0],[-.186,.072,0]],3),u=>.0100-.002*u,c,g9.email,7);M.lathe(-.10,.196,0,[[.040,0],[0,.002]],0x7a1f2a,g9.verre,14);for(const [x,z] of [[.075,-.045],[.115,.055]]){tour13(M,[[.024,0,0xb7bdc9],[.030,.006,0xb7bdc9],[.022,.016,0xb7bdc9],[.032,.050,0xb7bdc9],[.036,.088,0xb7bdc9],[.032,.088,0xb7bdc9],[.026,.040,0x8a8f9c]],13,{g:g9.metal,x,z});M.lathe(x,.064,z,[[.0318,0],[0,.001]],0x7a1f2a,g9.verre,11)}}
 F.fruits.make=M=>{tour13(M,[[.070,0,0x7a4a2c],[.080,.010,0x7a4a2c],[.050,.026,0x7a4a2c],[.120,.056,0x9a6238],[.172,.092,0x9a6238],[.180,.100,0xb87a48],[.168,.098,0x8a5530],[.100,.060,0x6a3e24],[0,.046,0x6a3e24]],20,{g:g9.bois});const fruit=(x,y,z,r,c,k=.92)=>{M.ball(x,y,z,r,r*k,r,c,g9.email,11);M.strand([[x,y+r*k*.86,z],[x+.004,y+r*k+.016,z+.002]],()=>.0022,0x4a3020,g9.bois,3)};fruit(-.070,.112,-.045,.052,0xc23a2c);fruit(.050,.114,-.062,.050,0x9ab83c);fruit(.082,.112,.040,.052,0xd8902c);fruit(-.030,.112,.070,.050,0xc8452c);fruit(.004,.172,-.006,.050,0xd04a34);M.lathe(-.098,.092,.040,[[0,0],[.034,.012],[.040,.034],[.026,.062],[.014,.082],[0,.088]],0xc8c04c,g9.email,11,{rz:.5});for(let i=0;i<17;i++){const a=i*2.4,q=.010+.0068*i**.7,t9=i/17;baie13(M,[.118+sin(a)*q*.8+t9*.030,.118-t9*.030+.010*cos(i),-.026+cos(a)*q],.0145,i%3?0x4a2a5e:0x5e3a78)}feuille13(M,[.10,.142,-.01],[.4,.4,.5],[0,1,0],.070,.034,{})}
 F.grimoire.make=M=>livre15(M,0,0,.005,{w:.200,d:.275,cuir:0x5a1f2a,lignes:11,image:(M,p)=>{tache15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]],p,0x24406f,{l:g9.mat,dz:.0012});marque15(g9.mat,()=>motifs15.heaume(M,p,0xe8dcc0,0xd9a441,.95));fil15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9],[-.9,-.9]],p,.007,0xd9a441,{l:g9.metal,dz:.0020})}})
}
function biblio15(M,{w=1.50,d=.38,h=2.16,bois=noyer13,clair=chene13}={}){
 const X=w/2,Z=d/2,r=dice(29),b=g9.bois;M.box(0,h/2+.02,Z-.020,w-.02,h-.02,.028,mixColor(bois,0,.35),g9.planche,{skip:'tu'});for(const s of [-1,1]){pave13(M,s*(X-.020),h/2+.03,0,.040,h-.06,d,bois);M.at(s*(X+.0005),0,0,s*-PI/2,()=>{for(const [y,H] of [[.355,.52],[1.36,1.42]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.045,chevilles:false})})}
 plateau13(M,rect13(w+.05,d+.03),0,.085,bois,{P:[[0,0],[0,.050],[-.010,.062],[-.022,.066],[-.026,.085]]});plateau13(M,rect13(w+.03,d+.03),.640,.036,clair,{});for(const s of [-1,1]){panneau13(M,s*w*.243,.362,-Z-.002,w*.462,.530,{c:bois,c2:clair,b:.052,chevilles:false});marque15(b,()=>motifs15.rose(M,mur15(s*w*.243,.362,-Z-.0018,.125),poirier13,loupe13,.9));clou13(M,[s*.034,.40,-Z-.004],[0,0,-1],.013,or13b,g9.metal,7)}
 const Y=[.676,1.060,1.425,1.780];for(const y of Y.slice(1)){pave13(M,0,y-.013,.012,w-.08,.026,d-.045,clair);listel15(M,0,y-.024,-Z+.034,w-.08,.022,.010,bois,{bouts:false})}
 const x0=-X+.048,x1=X-.048;rang13(M,x0,x0+.62,Y[0],.030,r,.33);rang13(M,x0+.92,x1,Y[0],.030,r,.33);M.lathe(x0+.77,Y[0],-.01,[[.070,0],[.074,.010],[.030,.026],[.022,.050],[.070,.085],[.082,.135],[.066,.190],[.036,.225],[.046,.250]],0x2f6f7a,g9.email,14);M.lathe(x0+.77,Y[0]+.118,-.01,[[.0815,-.012],[.0845,0],[.0815,.012]],0xe0b04c,g9.metal,14)
 rang13(M,x0,x0+.30,Y[1],.030,r,.30);for(const [a,e] of [[0,0],[.066,0],[.033,.056],[.132,0],[.099,.056]]){const x=x0+.40+a;M.lathe(x,Y[1]+.033+e,.02,[[.012,-.13],[.0300,-.131],[.0300,.125],[0,.125]],0xf0e0b8,g9.mat,7,{rx:PI/2});M.lathe(x,Y[1]+.033+e,-.06,[[.0312,-.008],[.0312,.008]],[0xb01f2e,0x1f4f8a,0x2f7a50][(a*100|0)%3],g9.etoffe,7,{rx:PI/2})}rang13(M,x0+.60,x1,Y[1],.030,r,.30)
 rang13(M,x0,x0+.72,Y[2],.030,r,.29);M.at(x0+.95,Y[2],-.01,0,()=>sculpte13(M,'crane',0,0,0,{s:.52,c:0xeadfc4,l:g9.corne,patine:.9}));rang13(M,x0+1.14,x1,Y[2],.030,r,.29)
 rang13(M,x0,x0+.24,Y[3],.030,r,.29);for(const [e,h9,c,q] of [[.24,.040,0x7a2420,.10],[.21,.034,0x1f3f6c,-.14],[.185,.036,0x2f5a40,.20]].reduce((L,[a,k,c,q])=>{L.push([a,k,c,q]);return L},[]))M.at(x0+.42,Y[3]+[0,.040,.074][[.24,.21,.185].indexOf(e)],.01,q,()=>{pave13(M,0,h9/2,0,e,h9,e*.70,c,g9.cuir,{b:.004});M.box(0,h9/2,-.004,e*.96,h9*.66,e*.71,0xf0e4c4,g9.mat,{skip:'tub'})});rang13(M,x0+.60,x1,Y[3],.030,r,.29)
 plateau13(M,rect13(w+.03,d+.02),h-.02,.110,bois,{P:[[-.012,0],[0,.016],{o:orn9.oves,c:clair},[.012,.046],{c:bois},[.044,.074],[.048,.096],[.036,.110]]});M.at(0,h+.088,-Z+.010,0,()=>decoupe13(M,miroir15([...souple15([[0,.135],[.10,.120],[.18,.070],[.32,.052],[X*.76,.036],[X-.01,.004]],2),[X-.01,0],[0,0]]),.028,bois,{b:.005}));coquille13(M,0,h+.150,-Z+.006,.048,{c:poirier13,l:b,n:7})
 M.lathe(-.42,h+.090,.03,[[.075,0],[.078,.010],[.026,.024],[.018,.050],[.030,.060]],bois,b,11);M.ball(-.42,h+.235,.03,.092,.092,.092,0x3f7fa0,g9.email,13);ring3(M,-.42,h+.235,.03,.104,.0055,0xd9a441,g9.metal,16,{rz:.42,rx:PI/2});for(const [a,u] of [[.4,.2],[2.2,-.3],[3.9,.35],[5.2,-.1]]){const c=sqrt(1-u*u);M.ball(-.42+sin(a)*c*.084,h+.235+u*.084,.03+cos(a)*c*.084,.030,.024,.030,0xb7c878,g9.email,6)}}
{let hier=0;const avant=drawRoom;drawRoom=()=>{avant();const L=roomNow?.vantaux15,d=clamp(t-hier,0,.1);hier=t;if(L)for(const p of L){const but=hypot(here.x-p.x,here.z-p.z)<p.pres?p.ouvre:0;if(!but&&!p.ang)continue;if(but&&abs(p.ang)<.04&&!p.bruit){p.bruit=true;foley(300,140,.28,.045)}if(!but&&abs(p.ang)<.04)p.bruit=false;p.ang+=(but-p.ang)*(1-Math.exp(-d*(but?7:3.2)));if(!but&&abs(p.ang)<.003)p.ang=0;p.pivot.rotation.y=p.ang}}}
{
 const R9=rooms.pont2,BOIS=0x4a2c1e,CLAIR=0x8f5f36,FER=0x4a4652,OR=0xd9a441,CORDE=0xc9ab74
 for(const f of [...R9.cotes.nord.fenetres,...R9.cotes.sud.fenetres])f.force=f.soleil?.52:.34
 R9.cotes.ouest.masques=[[-2.75,-1.45,1.3,3]];R9.cotes.est.masques=[[1.42,2.75,1.3,3]]
 fixes29.pont2={...fixes29.pont2,ouest:()=>[[-2.75,-1.15,1.0,2.5],[1.42,2.62,1.2,2.5]],est:()=>[[1.42,2.75,1.2,2.6],[-.42,-.12,1.4,2.4]],sud:()=>[[-1.3,1.3,1.2,2.6]]}
 const base=R9.fixes.map(q=>q.slice()),pose=r=>nidDe9(r)||[],libre=(r,x,z,w,d)=>!pose(r).some(o=>{const G=nidGoods[o.k];if(!G||['mur','plafond','tapis'].includes(G.kind))return false;const [a,b]=nidHalf(o),c=abs(cos(o.h)),s=abs(sin(o.h)),X=a*c+b*s,Z=a*s+b*c;return abs(o.x-x)<X+w/2&&abs(o.z-z)<Z+d/2})
 const oriel=(M,N,o)=>{M.at(0,0,N,0,()=>{M.box(0,.22,-.31,2.56,.40,.56,BOIS,g9.bois,{skip:'tufb'});for(let i=0;i<4;i++){const x=-.96+i*.64;panneau13(M,x,.235,-.602,.64,.37,{c:BOIS,c2:CLAIR,b:.050,chevilles:false});marque15(g9.bois,()=>motifs15[i%3?'pont':'clef'](M,mur15(x,.235,-.6010,.095),poirier13,loupe13,.95))}listel15(M,0,.02,-.598,2.60,.045,.020,BOIS);M.at(0,.418,-.335,0,()=>plateau13(M,rect13(2.68,.66),0,.040,CLAIR,{lt:g9.planche}));for(const s of [-1,1])M.at(s*1.300-.028,0,-.335,PI/2,()=>decoupe13(M,[[-.33,.44],[.30,.44],...souple15([[.325,.52],[.30,.62],[.20,.66],[.05,.64],[-.10,.70],[-.20,.82],[-.33,.86]],2)],.056,BOIS,{b:.006}))
   for(let i=-1;i<=1;i++)coussin13(M,i*.825,.458,-.335,.81,.60,.125,i?o.main:o.two,{creux:.14,n:7,carre:3.4,coins:.03,passe:o.hem});coussin15(M,-1.05,.735,-.140,.42,.42,.20,o.two,{rx:-1.20,rz:.10,ry:-.10,motif:'pont',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});coussin15(M,.98,.730,-.150,.40,.40,.20,o.main,{rx:-1.16,rz:-.14,ry:.16,motif:'rose',c2:o.hem,c3:o.hem,creux:.12,n:6,dessous:true});livre15(M,.36,.572,-.36,{ry:.5,rx:-.03,w:.135,d:.185,cuir:0x2f5a40,lignes:7})})}
 const treuil=(M)=>M.at(0,0,-1.95,0,()=>{
  for(const s of [-1,1]){M.at(s*.80-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,1.10],...souple15([[.085,1.09],[.115,1.02],[.095,.93],[.105,.80],[.170,.50],[.250,.22]],2),[.300,.10],[.340,0],[.220,0],...souple15([[.150,.20],[.080,.34],[0,.38]],2)]),.090,BOIS,{b:.010}));pave13(M,s*.80,.045,0,.150,.090,1.04,BOIS,g9.bois,{b:.012});M.lathe(s*.80,.86,0,[[.050,-.062],[.088,-.058],[.088,.058],[.050,.062]],FER,g9.metal,12,{rz:PI/2});for(const q of [-.36,.36])clou13(M,[s*.80,.092,q],[0,1,0],.020,FER,g9.metal,6)}
  pave13(M,0,.150,0,1.52,.090,.075,BOIS);M.lathe(0,.86,0,[[.120,-.700],[.176,-.695],[.176,-.500],[.150,-.480],[.150,.420],[.176,.440],[.176,.695],[.120,.700]],CLAIR,g9.bois,14,{rz:PI/2});for(const x of [-.60,.56])M.lathe(x,.86,0,[[.177,-.020],[.183,-.016],[.183,.016],[.177,.020]],FER,g9.metal,16,{rz:PI/2})
  for(let i=0;i<11;i++){const x=-.36+i*.066;M.lathe(x,.86,0,[[.150,-.032],[.176,-.024],[.187,0],[.176,.024],[.150,.032]],i%3?CORDE:mixColor(CORDE,0x5a3f20,.22),g9.etoffe,14,{rz:PI/2})}for(const s of [-1,1])M.strand([[s*.30,.88,-.186],[s*.30,.44,-.204],[s*.30,.02,-.20]],()=>.020,CORDE,g9.etoffe,6)
  M.at(-.665,.86,0,PI/2,()=>decoupe13(M,Array.from({length:32},(_,i)=>{const a=-i*tau/32,q=[.285,.300,.335,.262][i%4];return [sin(a)*q,cos(a)*q]}),.040,FER,{l:g9.metal,b:.004}));M.strand(courbe29([[-.655,1.24,.16],[-.655,1.21,.05],[-.655,1.17,-.02]],3),u=>.022-.008*u,FER,g9.metal,6);M.strand([[-.655,1.24,.16],[-.80,1.24,.16]],()=>.014,FER,g9.metal,6)
  for(const s of [-1,1]){M.cyl(s*.98,.86,0,.026,.026,.26,FER,g9.metal,9,{rz:PI/2});M.at(s*1.085,.86,0,0,()=>{M.strand(courbe29([[0,-.03,0],[0,.10,.03],[0,.24,.02],[0,.34,0]],3),()=>.021,FER,g9.metal,7);M.ball(0,0,0,.040,.040,.040,FER,g9.metal,8)},{rx:s*.5});const y=.86+.34*cos(.5),z=s*.34*sin(.5);M.lathe(s*1.085,y,z,[[.012,0],[.026,.020],[.030,.090],[.024,.160],[.030,.215],[.016,.235],[0,.237]],0xb98350,g9.bois,9,{rz:-s*PI/2})}
  M.box(0,.012,-.16,1.30,.020,.74,0x140e0c,g9.mat,{skip:'u'});for(let i=0;i<8;i++)pave13(M,-.56+i*.16,.032,-.16,.030,.026,.74,FER,g9.metal,{b:.005});for(const z of [-.50,-.16,.18])pave13(M,0,.036,z,1.34,.026,.034,FER,g9.metal,{b:.005});for(const s of [-1,1]){pave13(M,s*.69,.030,-.16,.085,.060,.88,0xc8b896,g9.pierre,{b:.012});pave13(M,0,.030,-.16+s*.425,1.46,.060,.085,0xc8b896,g9.pierre,{b:.012})}
  M.at(.14,1.030,.01,0,()=>{M.lathe(0,0,0,[[.075,-.010],[.128,.010],[.150,.050],[.138,.078],[.112,.070],[.080,.036],[0,.026]],0xa9803c,g9.etoffe,14);for(let i=0;i<26;i++){const a=i*2.4,q=.128+.018*sin(i*3.1),y=.022+.013*(i%5);M.strand([[sin(a)*q,y,cos(a)*q],[sin(a+.55)*(q+.014),y+.012,cos(a+.55)*(q+.014)],[sin(a+1.1)*(q+.004),y+.002,cos(a+1.1)*(q+.004)]],()=>.0050,i%3?0xc9a055:0x8f6c30,g9.etoffe,3)}M.at(-.012,.040,.004,.9,()=>oiseau15(M,0xb4bccb,0x7c88a0,1.25));M.ball(.066,.062,-.050,.022,.028,.022,0xf6f0e2,g9.email,7)})
  M.at(-.80,1.098,.0,-.7,()=>oiseau15(M,0x8f9ab2,0x5c6784,1.15))})
 const murs={
  ouest(M){
   M.strand(courbe29([[-.02,1.44,1.02],[-.10,1.50,1.02],[-.17,1.47,1.02],[-.17,1.41,1.02]],3),()=>.011,FER,g9.metal,6);lanterne15(M,-.17,1.02,1.02,{s:1.0,ry:.4})
   patere15(M,-2.10,1.80,-.02,1.14,[-.40,0,.40],{bois:BOIS,clair:CLAIR});cape15(M,-2.50,1.74,-.09,{w:.48,h:1.18,c:0x2f4a5e,d:OR,plis:4});chapeau15(M,-2.10,1.80,-.13,{c:0x54402c,ruban:0x2f4a5e,plume:0xe8dcc0,rx:-1.36,rz:-.2});M.at(-1.70,1.775,-.125,0,()=>{ring3(M,0,-.075,0,.062,.0065,FER,g9.metal,16,{rx:PI/2});for(let i=0;i<4;i++)M.at(0,-.135,0,0,()=>{M.box(0,-.085,0,.014,.17,.012,i%2?OR:FER,g9.metal);ring3(M,0,.012,0,.024,.006,i%2?OR:FER,g9.metal,9,{rx:PI/2});M.box(.020,-.150,0,.032,.030,.010,i%2?OR:FER,g9.metal)},{rz:(i-1.5)*.20})});bottes15(M,-2.42,-.20,.12,{c:0x3a2a20})
   for(const [u,y] of [[-1.31,1.92],[1.62,1.92]]){M.strand(courbe29([[u,y+.30,-.01],[u,y+.36,-.10],[u,y+.32,-.22],[u,y+.24,-.24]],3),()=>.012,FER,g9.metal,6);M.lathe(u,y+.26,-.012,[[.012,-.05],[.030,-.045],[.030,.045],[.012,.05]],FER,g9.metal,8);lanterne15(M,u,y-.17,-.24,{s:1.12})}
   M.at(2.20,1.84,-.03,0,()=>{decoupe13(M,miroir15([...souple15([[0,.33],[.14,.315],[.27,.325],[.275,.08],[.205,-.17],[0,-.36]],2)]),.034,0x24406f,{l:g9.email,b:.012,dos:false});motifs15.pont(M,mur15(0,.02,-.0010,.205),0xf0e2c2,OR,.95);clous13(M,[[-.24,.285,-.003],[0,.295,-.003],[.24,.285,-.003]],[0,0,-1],{pas:.08})})},
  est(M){tablette15(M,2.08,1.46,-.02,1.20,.24,{c:CLAIR,bois:BOIS});M.at(1.86,1.50,-.14,0,()=>M.at(0,0,0,.35,()=>{M.lathe(0,.040,0,[[.036,-.27],[.040,-.26],[.040,-.06],[.036,-.05]],0x6a3a26,g9.cuir,12,{rz:PI/2});M.lathe(0,.040,0,[[.030,-.05],[.031,.12],[.036,.125],[.036,.140],[.026,.142],[.026,.27],[.032,.275],[.032,.290],[.018,.292],[0,.288]],OR,g9.metal,12,{rz:PI/2});M.lathe(0,.040,0,[[.041,-.275],[.044,-.262],[.041,-.250]],OR,g9.metal,12,{rz:PI/2})}));M.at(2.38,1.46,-.13,0,()=>{for(const y of [0,.185])M.lathe(0,y,0,[[.060,0],[.064,.008],[.060,.018],[0,.018]],BOIS,g9.bois,11);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(sin(a)*.050,.10,cos(a)*.050,.0055,.0055,.17,OR,g9.metal,6)}M.lathe(0,.018,0,[[.034,0],[.042,.030],[.030,.066],[.006,.084],[.030,.102],[.042,.138],[.034,.168]],0xd4e6ea,g9.verre,11);M.lathe(0,.020,0,[[.030,0],[.020,.026],[0,.042]],0xe0bc74,g9.mat,9)});for(const [x,e,c] of [[2.58,0,0xb01f2e],[2.63,.058,0x1f4f8a]]){M.lathe(x-.02,1.495+e,-.13,[[.012,-.11],[.034,-.112],[.034,.11],[0,.11]],0xf0e0b8,g9.mat,8,{rx:PI/2});M.lathe(x-.02,1.495+e,-.17,[[.0352,-.008],[.0352,.008]],c,g9.etoffe,8,{rx:PI/2})}
   M.at(2.08,2.13,-.030,0,()=>{cadre13(M,0,0,0,rect13(.98,.60),[[.050,0],{c:BOIS,l:g9.bois},[.050,.018],[.038,.030],{c:OR,l:g9.metal,o:orn9.corde},[.012,.022],{c:BOIS,l:g9.bois},[-.002,.008]]);face13(M,[[-.49,-.30,-.008],[.49,-.30,-.008],[.49,.30,-.008],[-.49,.30,-.008]],[0,0,-1],[[-.49,-.3],[.49,-.3],[.49,.3],[-.49,.3]],0xeeddb4,g9.mat);marque15(g9.mat,()=>motifs15.pont(M,(a,b)=>({p:[a*.36,b*.24+.010,-.0092],n:[0,0,-1]}),0x7a4a34,0x9a3a2c,.95));ecrit15(M,'Le Pont',.16,.215,.058,-.0094,{c:0x5a3024});for(const [x,y,l] of [[.42,.06,.10],[.42,.02,.07],[-.32,.10,.11],[-.32,.06,.08],[-.32,-.12,.10]])trait15(M,[[x,y],[x-l,y+.002]],-.0094,.0035,0x6a5648)})
   M.strand(courbe29([[-.27,2.22,-.01],[-.27,2.28,-.10],[-.27,2.24,-.20],[-.27,2.17,-.22]],3),()=>.012,FER,g9.metal,6);lanterne15(M,-.27,1.75,-.22,{s:1.12})},
  sud(M){tableau15(M,.10,1.90,-.03,1.24,.70,(M,z)=>{ecrit15(M,'Passages',.55,.215,.088,z);baton15(M,.54,.095,.070,z,38,{w:.0038});ecrit15(M,'Herse',.55,-.075,.066,z,{c:0x9cc4e0});ecrit15(M,'0 fois',.14,-.075,.066,z,{c:0xf0d070});trait15(M,[[.55,-.115],[.10,-.110],[-.22,-.117]],z,.0035,0x9cc4e0);ecrit15(M,'Pigeons',.55,-.235,.066,z,{c:0xe89a90});baton15(M,.06,-.232,.062,z,7,{w:.0036,c:0xe89a90})},{bois:BOIS})
   M.at(-.86,2.20,-.02,0,()=>{M.strand(courbe29([[0,-.10,-.01],[0,.12,-.05],[0,.20,-.16],[0,.17,-.27]],3),()=>.015,FER,g9.metal,6);M.strand([[0,.02,-.02],[0,.15,-.20]],()=>.009,FER,g9.metal,5);tour13(M,[[.018,.150,OR],[.050,.140,OR],[.070,.100,OR],[.078,.030,OR],[.108,-.040,OR],[.120,-.055,OR],[.108,-.060,OR],[.085,-.020,OR]],16,{g:g9.metal,z:-.27});M.ball(0,-.062,-.27,.022,.026,.022,FER,g9.metal,7);M.strand(courbe29([[0,-.085,-.27],[.012,-.30,-.262],[-.008,-.55,-.268],[0,-.74,-.262]],3),()=>.0085,CORDE,g9.etoffe,5);M.ball(0,-.755,-.262,.022,.026,.022,CORDE,g9.etoffe,7)})
   M.at(.98,1.92,-.075,0,()=>{M.strand(courbe29([[-.10,.17,0],[-.13,.02,-.01],[-.05,-.12,-.02],[.09,-.10,-.02],[.15,.05,-.01]],4),u=>.012+.040*u*u,0xd8c49a,g9.corne,9);M.lathe(.158,.075,-.008,[[.050,0],[.060,.010],[.058,.024],[.044,.020]],OR,g9.metal,11,{rz:-.35});M.strand(courbe29([[-.10,.17,0],[.02,.30,.02],[.15,.10,0]],3),()=>.0055,0x7a2a30,g9.etoffe,4);clou13(M,[.02,.28,.012],[0,0,-1],.012,FER,g9.metal,6)})}}
 const couchette=M=>M.at(3.90,0,-2.45,0,()=>{M.box(0,.20,.02,2.08,.36,.60,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<3;i++){panneau13(M,-.69+i*.69,.215,-.322,.67,.31,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});ring3(M,-.69+i*.69,.205,-.335,.028,.005,OR,g9.metal,10,{rx:PI/2});clou13(M,[-.69+i*.69,.236,-.324],[0,0,-1],.010,OR,g9.metal,6)}listel15(M,0,.010,-.318,2.10,.040,.018,BOIS);listel15(M,0,.378,-.318,2.10,.030,.020,CLAIR)});for(const s of [-1,1])M.at(s*1.050-.026,0,0,PI/2,()=>decoupe13(M,[[-.33,0],[.33,0],...souple15([[.33,.40],[.315,.54],[.22,.60],[.02,.58],[-.16,.66],[-.33,s>0?.92:.74]],2)],.052,BOIS,{b:.007}));M.at(0,-.115,0,PI/2,()=>literie15(M,{w:.60,l:2.02,C:[0x2f4a5e,0xe6dac0,0xa8583c],c2:OR,lisere:0x2f4a5e,carres:'fleurs',couette:.56}))})
 const cordages=(M,o)=>M.at(-3.90,0,-2.46,0,()=>{M.box(0,.21,.02,2.40,.38,.56,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<4;i++)panneau13(M,-.90+i*.60,.225,-.302,.60,.33,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});listel15(M,0,.010,-.298,2.44,.040,.018,BOIS)});M.at(0,.405,0,0,()=>plateau13(M,rect13(2.50,.64),0,.036,CLAIR,{lt:g9.planche}));for(const s of [-1,1])pave13(M,s*1.215,.21,.02,.040,.38,.57,BOIS)
   coussin13(M,.62,.441,-.01,1.10,.54,.105,o.main,{creux:.10,n:7,carre:3.2,coins:.03,passe:o.hem});coussin15(M,1.00,.690,-.12,.38,.38,.19,o.two,{rx:PI-1.95,ry:PI,rz:.12,motif:'clef',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});corde15(M,-.86,.441,.02,{r:.155,e:.019,n:5});M.at(-.36,.441,.05,.5,()=>{for(const [i,c] of [0xb8332c,0xf0e2c2,0x24406f].entries())M.at(.012*i,.022+i*.040,0,.10*(i-1),()=>coussin13(M,0,-.02,0,.30,.22,.044,c,{passe:null,l:g9.etoffe,n:4,creux:0}))});lanterne15(M,-.14,.441,.16,{s:.95});M.at(-.62,.441,-.16,0,()=>{for(let i=0;i<3;i++)M.lathe(-.10+i*.012,.026+i*.046,0,[[.010,-.17],[.025,-.172],[.025,.17],[0,.17]],[0xf0e0b8,0xe6d2a4,0xf0e0b8][i],g9.mat,7,{rz:PI/2,ry:.1*i})})})
 const vieux=R9.garnir;R9.garnir=r=>{
  if(!layered||R.software){r.fixes=base;vieux.call(r,r);return}
  r.hauts=[];plafond9(r);const o=livery(),N=r.d/2,M=new Huchier15(r);r.fixes=base.map(q=>q.slice());M.at(r.x,0,r.z,0,()=>{oriel(M,N,o);treuil(M);if(libre(r,3.90,-2.45,2.2,.72)){couchette(M);r.fixes.push([3.90,-2.47,2.2,.66]);r.couchette15=true}if(libre(r,-3.90,-2.46,2.56,.72)){cordages(M,o);r.fixes.push([-3.90,-2.47,2.56,.66]);r.cordages15=true}})
  {const m=murDe(r,'ouest'),c=cos(m.ry),q=sin(m.ry),u=-.55,g=group(r.murs.ouest,m.x+c*(u-.585)+q*.115,0,m.z-q*(u-.585)+c*.115),V9=new Huchier15(r);g.rotation.y=m.ry;const p=group(g);vantail15(V9,1.17,2.235,true,0x6a4128);V9.build(p,{cast:false});r.vantaux15=[{pivot:p,x:m.x+c*u,z:m.z-q*u,pres:1.75,ouvre:-1.60,ang:0}]}
  M.build(town);feux15(group(town),M.feux);for(const [x,z,w,d] of r.fixes)wall(r.x+x,r.z+z+(z===base[0][1]?0:.0),w-.1,d-.04,false)
  for(const c in murs){const m=murDe(r,c),W=new Huchier15(r),B=new Mason();W.at(m.x,0,m.z,m.ry,()=>B.at(m.x,0,m.z,m.ry,()=>murs[c](W,B)));if(W.n)W.build(r.murs[c],{cast:false});if(B.n)B.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}}
}
{
 const avant=biens.liste.pont.meubles.pont2.map(o=>({...o})),neuf=[{k:'grande_table',x:-2.6,z:.35,h:0},{k:'banc',x:-2.6,z:1.35,h:0},{k:'banc',x:-2.6,z:-.65,h:PI},...avant.filter(o=>!['grande_table','banc'].includes(o.k)),{k:'chandelles',x:-2.62,z:.55,h:0},{k:'pichet',x:-3.12,z:.38,h:.2},{k:'fruits',x:-2.02,z:.36,h:0},{k:'grimoire',x:-2.60,z:.14,h:PI}]
 biens.liste.pont.meubles.pont2=neuf;const pareil=(A,B)=>A.length===B.length&&A.every((o,i)=>['k','x','z','h'].every(c=>typeof o[c]==='number'?abs(o[c]-(B[i][c]||0))<.02:o[c]===B[i][c]))
 const ouvrir=biens.ouvrir;biens.ouvrir=function(id,...q){if(id==='pont'&&nid.salles?.pont2&&pareil(nid.salles.pont2,avant))nid.salles.pont2=neuf.map(o=>({...o}));return ouvrir.call(this,id,...q)}
}
//@@ premiers.js
'use strict'
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,fer=0x4a4652,laiton=0xd9a441,etain=0xb7bdc9,lin=0xf4ecda,mie=0xf2d49a,croute=0xc07c34
 const cires={},feu=(M,k,q)=>{const p=M.point(...q);(cires[k]??=[]).push([p.x,p.y,p.z,1])}
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=M=>{cires[k]=[];make(M)};if(vivant){vivants29['premier_'+k]=vivant===true?g=>{if(cires[k]?.length)flammes12(g,cires[k],.046);return ()=>{}}:vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const assiette=(M,x,y,z,r=.105,c=etain,g=F)=>tour13(M,[[r*.55,0,c],[r*.62,.004,c],[r*.95,.014,c],[r,.018,c],[r*.97,.021,c],[r*.62,.009,c],[0,.007,c]],18,{g,x,y,z})
 const gobelet=(M,x,y,z,c=etain,vin=0x7a1f2a)=>{tour13(M,[[.024,0,c],[.030,.006,c],[.022,.016,c],[.031,.048,c],[.036,.086,c],[.032,.086,c],[.026,.040,0x8a8f9c]],13,{g:F,x,y,z});M.lathe(x,y+.064,z,[[.0318,0],[0,.001]],vin,g9.verre,11)}
 const cruche=(M,x,y,z,s=1,c=0x3f6f9a,c2=0xf0ead8,ry=0)=>M.at(x,y,z,ry,()=>{tour13(M,[[.046,0,c],[.056,.010,c],[.074,.058,c],[.076,.098,c],[.056,.142,c],[.038,.170,c],[.038,.190,c],[.048,.218,c],[.043,.219,c],[.031,.186,mixColor(c,0,.4)]],18,{g:E});for(const [r,h] of [[.0772,.080],[.0392,.180]])M.lathe(0,0,0,[[r,h-.006],[r+.0014,h],[r,h+.006]],c2,E,18);for(let i=0;i<8;i++){const a=i*tau/8;tache15(M,[[-.011,.092],[0,.078],[.011,.092],[0,.112]],(u,v)=>{const R9=mix(.0768,.0735,clamp((v-.078)/.034))+.0006,h=a+u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),.15,-cos(h)]}},c2,{l:E})}M.strand(courbe29([[-.040,.196,0],[-.092,.198,0],[-.108,.142,0],[-.082,.082,0],[-.066,.070,0]],3),u=>.0092-.002*u,c,E,7)},{s})
 const miche=(M,x,y,z,s=1,ry=0)=>M.at(x,y,z,ry,()=>{M.ball(0,.034,0,.100,.050,.078,croute,g9.mat,14,{shade:.42});for(const q of [-.045,0,.045])nappe13(M,4,1,(u,v)=>{const Z=(u-.5)*.096,X=q+(v-.5)*.015*(1-abs(u*2-1)**2)+Z*.30;return [X,.0352+.0496*sqrt(max(0,1-(X/.100)**2-(Z/.078)**2)),Z]},mie,g9.mat)},{s})
 const petitpain=(M,x,y,z,h=0)=>{M.ball(x,y+.026,z,.044,.030,.036,0xcf8a40,g9.mat,10,{ry:h,shade:.35});M.strand([[x-.024*cos(h),y+.0540,z+.024*sin(h)],[x+.024*cos(h),y+.0540,z-.024*sin(h)]],()=>.0032,mie,g9.mat,3)}
 const pomme=(M,x,y,z,c,r=.040)=>{M.ball(x,y+r*.9,z,r,r*.92,r,c,E,12);M.strand([[x,y+r*1.72,z],[x+.004,y+r*2.1,z+.002]],()=>.0022,0x4a3020,B,3)}
 const fromage=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{const a0=.5,arc=tau*.80;M.lathe(0,0,0,[[.086,0],[.092,.008],[.092,.046],[.084,.056]],0xd8463a,g9.mat,20,{arc,from:a0});M.lathe(0,0,0,[[.084,.0562],[0,.0562]],0xf6d060,g9.mat,20,{arc,from:a0});for(const h of [a0,a0+arc])face13(M,[[0,.002,0],[sin(h)*.089,.002,-cos(h)*.089],[sin(h)*.086,.056,-cos(h)*.086],[0,.056,0]],[h<1?-cos(h):cos(h),0,h<1?-sin(h):sin(h)],[[0,0],[.09,0],[.09,.05],[0,.05]],0xf2c650,g9.mat);for(const [r,q] of [[.034,.030],[.062,.018]])for(const h of [a0,a0+arc])M.ball(sin(h)*r,q,-cos(h)*r,.0075,.0075,.0075,0xd9a83a,g9.mat,6)})
 const planche=(M,x,y,z,w,d,ry=0)=>M.at(x,y,z,ry,()=>{plateau13(M,rect13(w,d,.03,3),0,.018,0xb98350,{});M.lathe(w/2-.03,.0184,0,[[.010,0],[.013,.0012],[.010,.0016]],0x5a3a22,B,10)})
 const couteau=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{M.box(0,.003,-.045,.013,.003,.100,etain,F);pave13(M,0,.006,.040,.015,.011,.075,0x5a3420,B,{b:.003})})
 const couvert=(M,x,y,z,ry=0,{pain=false}={})=>M.at(x,y,z,ry,()=>{assiette(M,0,0,0);gobelet(M,-.135,0,.050);couteau(M,.125,0,-.005);if(pain)petitpain(M,-.135,0,-.060,.6)})
 const nappe26=(M,X,Z,y,H,c,ourlet,{plis=24,coin=.10}={})=>{const C=rect13(2*X,2*Z,.05,3),L=ligne13([...C,C[0]].map(p=>[p[0],0,p[1]])),k9=(x,z)=>Math.exp(-(((X-abs(x))**2+(Z-abs(z))**2)/.010)),f=(u,v)=>{const [x,,z]=L(u),a=L((u+.004)%1),q=L((u+.996)%1),l=hypot(a[0]-q[0],a[2]-q[2])||1,nx=(a[2]-q[2])/l,nz=-(a[0]-q[0])/l,k=k9(x,z),pli=(sin(u*tau*plis)+.35*sin(u*tau*11+1.3))*(1-k),h=H+coin*k+.006*sin(u*tau*plis+.8),w=v**.62*(.022+.020*pli*(.45+.55*v)+.030*k);return [x+nx*w,y-h*v,z+nz*w]},ton=(u,v)=>.84+.25*sin(u*tau*plis)*min(1,v*2.2)
  for(const [v0,v1,nv,cc] of [[0,.76,3,c],[.76,.90,1,ourlet],[.90,1,1,c]])nappe13(M,96,nv,(u,v)=>f(u,mix(v0,v1,v)),cc,D,{centre:[0,y-.3,0],boucle:true,e:.0015,k:(u,v)=>ton(u,mix(v0,v1,v)),uv:(u,v)=>[u*5,-mix(v0,v1,v)*.25]});nappe13(M,40,1,(u,v)=>{const p=f(u,v);return [p[0]*.992,p[1],p[2]*.992]},mixColor(c,0x8a7a60,.3),D,{centre:[0,y-.3,0],boucle:true,dedans:true,k:()=>.62});fond13(M,C,y+.0015,c,D)}
 refait('chaise',M=>chaise15(M,{h:.48,w:.52,d:.50,H:1.08}))
 refait('tabouret',M=>tabouret15(M,0,0,{h:.42,r:.225}))
 refait('lit',M=>{const o=livery();M.at(-.38,0,.03,0,()=>lit15(M,{w:1.06,l:2.02,tete:1.14,pied:.62,motif:'etoile',C:[o.main,0xf0e2c2,o.two],c2:o.hem,lisere:o.main}))
  tapis15(M,.58,-.12,.62,1.02,{motifs:['etoile'],fond:o.two,bord:o.main,fil:o.hem,s:.20,semis:false});gueridon15(M,.60,.80,{r:.205,h:.56});M.at(.60,.5545,.80,0,()=>{feu(M,'lit',bougie15(M,-.055,0,.045,{h:.105}));M.at(.060,0,-.050,.45,()=>{for(const s of [0,1])pave13(M,0,.004+s*.030,0,.130,.006,.180,0x7a2420,g9.cuir,{b:.002});M.box(.003,.019,0,.120,.025,.170,0xf0e4c4,g9.mat,{skip:'ub'});pave13(M,-.064,.019,0,.006,.034,.180,0x6a1e1c,g9.cuir,{b:.002});M.lathe(0,.0375,0,[[.018,0],[.020,.0015],[.014,.003]],laiton,F,10)})});bottes15(M,.52,-.68,.35,{c:0x5a3a28,revers:0xa8693c})},true)
 refait('gueridon',M=>{gueridon15(M,0,0,{r:.31,h:.70});M.at(0,.6945,0,0,()=>{feu(M,'gueridon',bougie15(M,.055,0,.080,{h:.165,r:.019}))
  M.at(-.105,0,-.060,.38,()=>{pave13(M,0,.0035,0,.165,.005,.105,0xf4e8cc,g9.mat,{b:.001});for(const s of [-1,1])trait15m(M,[[s*.080,.0068,-.050],[0,.0070,.012]]);tour13(M,[[.016,0,0xa8282c],[.017,.003,0xb8333a],[.012,.005,0xc9454a],[0,.0044,0xb8333a]],12,{g:E,x:0,y:.0062,z:.010})})
  M.at(.130,0,-.115,-.5,()=>{ring3(M,0,.005,0,.030,.0036,fer,F,16);for(const [a,l,c] of [[.5,.085,laiton],[1.1,.070,fer]])M.at(0,.0045,0,a,()=>{M.strand([[.028,0,0],[.028+l,0,0]],()=>.0042,c,F,6);ring3(M,.022,.001,0,.0120,.0034,c,F,10);for(const q of [0,.014])M.box(.022+l-q,0,.010,.005,.004,.014,c,F)})})})},true)
 const trait15m=(M,P)=>M.strand(P,()=>.0009,0xb8a27a,g9.mat,3)
 refait('table_nappe',M=>{const o=livery(),X=.66,y=.770;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*(X-.09),k*(X-.09),y-.03,.036,noyer13,10);nappe26(M,X,X,y,.27,0xf6f0e2,o.main,{plis:26,coin:.11})
  {const r=.60,P=[[0,-r],[r,0],[0,r],[-r,0]];M.color(o.main);facette9(M,P.map(p=>[p[0],y+.0032,p[1]]),[0,1,0],P,g9.velours);for(const [q,w,c] of [[.93,.016,o.hem],[.80,.006,o.hem]])galon13(M,[...P,P[0]].map(p=>[p[0]*q,y+.0035,p[1]*q]),w,[0,1,0],c,D,{dz:.0012,o:w>.01?orn9.corde:0});marque15(D,()=>motifs15.etoile(M,plat15(0,y+.0040,0,.17),o.hem,0xf6f0e2))}
  M.at(0,y+.003,0,0,()=>{for(let i=0;i<4;i++){const a=i*PI/2;M.at(sin(a)*.475,0,-cos(a)*.475,-a,()=>couvert(M,0,0,0,0,{pain:i%2===0}))}
   tour13(M,[[.070,0,etain],[.076,.008,etain],[.026,.022,etain],[.022,.060,etain],[.095,.086,etain],[.150,.112,etain],[.157,.118,etain],[.145,.116,etain],[.080,.094,0x8a8f9c],[0,.088,0x8a8f9c]],22,{g:F});for(const [x,z,h,c] of [[-.055,-.035,.098,0xc23a2c],[.050,-.050,.098,0x9ab83c],[.062,.040,.098,0xd8902c],[-.035,.060,.098,0xc8452c],[.004,-.002,.150,0xd04a34]])pomme(M,x,h,z,c,.042)
   cruche(M,-.250,0,.115,1.0,0x3f6f9a,0xf0ead8,.6);for(const s of [-1,1])feu(M,'table_nappe',bougie15(M,s*.215,0,-.150,{h:.150}))})},true)
 refait('banquet',M=>{const o=livery(),y=.785;M.at(0,0,0,PI/2,()=>{table15(M,{w:2.56,d:.78,h:y,chemin:{c:o.main,c2:o.hem,l:.26,L9:.17}})
   for(const s of [-1,1])M.at(0,0,s*.555,0,()=>{plateau13(M,rect13(2.20,.235,.02,2),.405,.045,chene13,{});for(const q of [-1,1])M.at(q*.86-.025,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.405],[.095,.405],...souple15([[.085,.300],[.060,.210],[.085,.110]],2),[.112,0],[.060,0],...souple15([[.040,.050],[0,.072]],2)]).reverse(),.050,noyer13,{b:.006}));pave13(M,0,.250,0,1.76,.060,.030,noyer13)})
   M.at(0,y+.005,0,0,()=>{
    planche(M,-.02,0,0,.52,.29);M.at(-.02,.018,0,.12,()=>sculpte13(M,'roti',0,0,0,{s:1.28,c:0xb8642a,l:E,patine:.9,teinte:(x,q,z,k)=>q>.135?0x8f4318:q>.09?0xa9551f:q<.045||k<.45?0xd08a3c:0xbd6a28}));for(const [x,z,c] of [[-.235,-.085,0xc8452c],[-.225,.080,0x9ab83c],[.190,.095,0xd8902c],[.200,-.090,0xc23a2c]])pomme(M,x,.018,z,c,.034)
    miche(M,.560,0,.075,1.15,.4);miche(M,.720,0,-.060,1.0,-.5);fromage(M,-.560,0,-.050,.8);planche(M,-.560,-.002,-.050,.26,.24,.2);cruche(M,.420,0,-.135,1.15,0xa8573a,0xf0dfb8,2.4);cruche(M,-.830,0,.090,1.15,0xa8573a,0xf0dfb8,-.5)
    for(const [x,s] of [[.300,1],[-.350,-1]])feu(M,'banquet',bougie15(M,x,0,s*.055,{h:.170}))
    for(const s of [-1,1])for(const [i,x] of [-.92,-.32,.30,.90].entries())M.at(x,0,s*.285,s>0?PI:0,()=>{tour13(M,[[.040,0,0x9a6238],[.048,.006,0x9a6238],[.080,.036,0x9a6238],[.086,.050,0xb87a48],[.079,.050,0x8a5530],[.040,.016,0x6a3e24],[0,.012,0x6a3e24]],16,{g:B});M.lathe(0,.034,0,[[.072,0],[0,.002]],[0xc8863a,0xa8482c,0x9aa04a][(i+(s>0?1:0))%3],E,14);gobelet(M,-.130,0,.030,i%2?laiton:etain);M.strand(courbe29([[.020,.046,.010],[.070,.066,-.020],[.115,.074,-.050]],3),()=>.0046,0xb98350,B,5)})})})},true)
 refait('commode',M=>{const X=.285,Z=.245,h=.560;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*X,k*Z,h,.027,noyer13,9);for(const s of [-1,1])pave13(M,s*X,.115,0,.030,.036,2*Z,noyer13);pave13(M,0,.115,0,2*X,.036,.030,noyer13);M.lathe(0,.134,0,[[.020,0],[.030,.012],[.018,.030],[0,.036]],chene13,B,9)
  M.box(0,h+.070,.004,2*X+.044,.140,2*Z+.030,mixColor(noyer13,0,.25),B,{skip:'uf'});panneau13(M,0,h+.070,-Z-.026,2*X+.056,.140,{c:noyer13,c2:chene13,b:.028,chevilles:false});for(const s of [-1,1]){M.at(s*(X+.0285),0,0,s*-PI/2,()=>panneau13(M,0,h+.070,0,2*Z+.052,.140,{c:noyer13,c2:chene13,b:.030,chevilles:false}));clou13(M,[s*.110,h+.070,-Z-.024],[0,0,-1],.015,laiton,F,9)}listel15(M,0,h-.010,-Z-.026,2*X+.060,.022,.014,noyer13)
  plateau13(M,rect13(2*X+.090,2*Z+.090,.012,2),h+.140,.028,chene13,{})
  M.at(0,h+.214,-.075,0,()=>{pave13(M,0,0,0,.560,.022,.375,chene13);pave13(M,0,.020,-.184,.560,.030,.018,noyer13);livre15(M,.010,.012,.005,{w:.165,d:.235,cuir:0x24406f,lignes:9})},{rx:-.30});for(const s of [-1,1])M.at(s*.272-.008,h+.168,-.075,PI/2,()=>decoupe13(M,[[-.180,0],[.180,0],[.180,.090],[-.180,-.004+.012]],.016,noyer13,{b:.003}))
  M.at(0,h+.168,.195,0,()=>{for(const x of [-.292,0,.292])pave13(M,x,.075,.010,.016,.150,.120,noyer13);pave13(M,0,.156,.010,.620,.018,.136,chene13);M.box(0,.075,.066,.590,.150,.010,mixColor(noyer13,0,.3),B);for(let i=0;i<4;i++)M.box(-.235+i*.026,.055,.005,.018,.105-.012*(i%3),.085,[0x7a2420,0x2f5a40,0xb0862c,0x2a4a7c][i],g9.cuir);for(const [x,y,c] of [[.085,.022,0xf0e4c4],[.150,.022,0xe6d2a4],[.118,.062,0xf0e4c4]]){M.lathe(x,y,.010,[[0,-.060],[.0205,-.060],[.0205,.050],[0,.050]],c,g9.mat,9,{rx:PI/2});M.lathe(x,y,-.030,[[.0212,-.004],[.0212,.004]],0xa8282c,D,9,{rx:PI/2})}
   M.at(0,.165,.004,0,()=>{tour13(M,[[.032,0,0x2f5f7a],[.036,.006,0x2f5f7a],[.034,.028,0x2f5f7a],[.016,.040,0x2f5f7a],[.018,.046,0x2f5f7a],[.012,.045,0x15131c],[0,.040,0x15131c]],14,{g:E,x:.170});if(typeof plume13==='function')plume13(M,[[.170,.042,0],[.190,.115,-.010],[.225,.190,-.012],[.290,.245,.004]],.026,0xf4ecda);feu(M,'commode',bougie15(M,-.200,0,0,{h:.120}))})})},true)
 refait('coffre',M=>coffre15(M,{w:.88,d:.62,h:.70}))
 const rond=(r,n=20)=>Array.from({length:n},(_,i)=>[sin(i*tau/n)*r,-cos(i*tau/n)*r]),robinet=(M,x,y,z)=>{M.lathe(x,y,z,[[.020,0],[.024,.008],[.013,.016],[.012,.060],[.020,.068],[.020,.078],[.011,.084],[.011,.110]],laiton,F,10,{rx:-PI/2});M.strand(courbe29([[x,y,z-.092],[x,y-.002,z-.112],[x,y-.034,z-.116]],3),()=>.0095,laiton,F,7);M.strand([[x,y+.012,z-.074],[x,y+.044,z-.074]],()=>.0050,laiton,F,6);M.strand([[x-.022,y+.046,z-.074],[x+.022,y+.046,z-.074]],()=>.0062,laiton,F,6)}
 refait('tonneau',M=>{tonneau15(M,0,0,0,{r:.42,h:.92,plein:chene13});M.at(0,.868,0,.4,()=>{plein13(M,rond(.362,22),.003,0xa9743c,g9.planche);pave13(M,0,.014,0,.60,.022,.070,noyer13)});M.lathe(0,.10,0,[[.395,-.02],[0,-.02]],0x4a3020,g9.mat,20)
  M.at(.120,.895,-.110,0,()=>{gobelet(M,0,0,0,laiton,0xc8862a);for(const [x,z,h] of [[-.110,.030,.3],[-.075,-.035,1.1]])pave13(M,x,.012,z,.024,.024,.024,0xf6efe0,g9.corne,{b:.004,ry:h})});M.at(-.160,.8745,.040,.8,()=>{for(let i=0;i<3;i++)pave13(M,.012*i,.003+i*.0022,.010*i,.085,.0016,.120,[0xf2e4c4,0xe8d4a8,0xf6ecd4][i],g9.mat,{b:.0005,ry:.24*i})})})
 refait('futs',M=>{const corps=(x,y,r,l,k)=>M.at(x,y,0,0,()=>{M.at(0,0,l/2,0,()=>{tonneau15(M,0,0,0,{r,h:l,plein:0xa9743c,c:k?0x9a6238:chene13});M.lathe(0,.045,0,[[r*.84,0],[0,.001]].reverse(),0x6a4426,g9.mat,14)},{rx:-PI/2});M.lathe(0,0,-l/2+.050,[[r*.80,0],[r*.12,-.002]],0xa9743c,B,14,{rx:-PI/2})})
  const y0=.300,l=.62;for(const [x,k] of [[-.290,0],[.290,1]]){corps(x,y0,.268,l,k);robinet(M,x,y0-.110,-l/2+.052)}corps(0,y0+.452,.225,.54,0)
  for(const s of [-1,1]){pave13(M,0,.045,s*.215,1.20,.090,.075,noyer13);for(const x of [-.560,-.020,.020,.560])M.at(x,.090,s*.215,0,()=>pave13(M,0,.030,0,.085,.055,.070,chene13,B,{rz:x<-.5||x===.020?-.45:.45}))}
  M.at(0,y0+.452,-.27+.048,0,()=>ecrit15(M,'Cidre',.128,-.028,.058,-.001,{c:0x3a2014,w:.0050}));for(const x of [-.290,.290])M.lathe(x,y0+.262,0,[[.020,0],[.024,.012],[.018,.022],[0,.024]],0xb98350,B,9)
  cruche(M,-.290,0,-l/2-.075,.95,0xa8573a,0xf0dfb8,2.2)})
}
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,P9=g9.pierre,T9=g9.mat,laiton=0xd9a441,CREPI=0xf1e6cc,PIERRE=0xcabfa8,HERBE=0x6f9a48
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const toit=(M,x,y,z,r,h,c,{n=14,rangs=5,l=E,creux=.10}={})=>{const L=[];for(let j=0;j<rangs;j++){const u=j/rangs,v=(j+1)/rangs,R9=q=>r*(1-q)**(1+creux*2)*(1-creux*sin(PI*q));L.push([R9(u)*1.05+.0012,h*u-.003],[R9(v)+.0004,h*v-.002])}L.push([0,h+.004]);for(let j=0;j<rangs;j++)M.lathe(x,y,z,[[max(0,L[j*2][0]-.006),L[j*2][1]-.001],L[j*2],L[j*2+1]],mixColor(c,j%2?0xffffff:0x101828,j%2?.10:.08),l,n);M.lathe(x,y+h-.012,z,[[.005,0],[.007,.006],[.003,.012],[.0075,.021],[0,.030]],laiton,F,8)}
 const fanion=(M,x,y,z,c,h=.075,s=1)=>{M.strand([[x,y,z],[x,y+h,z]],()=>.0020,0x6a4a2c,B,5);for(const k of [-1,1]){M.color(c);facette9(M,[[x,y+h-.002,z+k*.0006],[x+s*.024,y+h-.007,z+.004+k*.0006],[x+s*.050,y+h-.012,z-.002+k*.0006],[x+s*.024,y+h-.020,z+.003+k*.0006],[x,y+h-.026,z+k*.0006]],[0,0,k],[[0,0],[.02,0],[.05,.01],[.02,.02],[0,.02]],D,[1.05,1,.9,.95,1])}}
 const buisson=(M,x,y,z,r,c=0x5f8f3e)=>{for(const [a,b,h,k] of [[0,0,.75,1],[.8,.3,.5,.72],[-.7,.4,.48,.70],[.1,-.8,.46,.66]])M.ball(x+a*r*.7,y+h*r,z+b*r*.7,r*k,r*k*.86,r*k,mixColor(c,k<.7?0x2f5a2a:0xb8d46a,.14),T9,8,{shade:.4})}
 const fenetre=(M,x,y,z,ry,w=.018,h=.030)=>M.at(x,y,z,ry,()=>{decoupe13(M,[[-w/2-.004,-h/2-.004],[w/2+.004,-h/2-.004],[w/2+.004,h*.2],...[1,2,3,4].map(i=>{const a=i/5*PI;return [cos(a)*(w/2+.004),h*.2+sin(a)*(w/2+.006)]}),[-w/2-.004,h*.2]],.004,0x5a3a24,{b:.001,dos:false});face13(M,[[-w/2,-h/2,-.0006],[w/2,-h/2,-.0006],[w/2,h*.2,-.0006],[0,h*.2+w/2+.002,-.0006],[-w/2,h*.2,-.0006]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h*.2],[0,h/2],[-w/2,h*.2]],0xf0b45a,g9.lueur,{k:.62});M.box(0,-.002,-.0012,.0016,h,.0012,0x4a3020,B,{skip:'b'});M.box(0,-.002,-.0012,w,.0016,.0012,0x4a3020,B,{skip:'b'})})
 const socle=(M,w,d,h)=>{plateau13(M,rect13(w,d,.04,3),0,h,noyer13,{P:[[-.010,0],[0,.004],[0,h*.36],{c:chene13},[-.004,h*.44],[-.004,h*.62],{c:noyer13},[-.010,h*.70],[-.013,h]]})}
 const AXE=[0,.455,-.108]
 refait('moulin',M=>{const o=livery();socle(M,.60,.43,.046);M.at(0,.046,0,0,()=>{
   nappe13(M,18,12,(u,v)=>{const x=(u-.5)*.560,z=(v-.5)*.390,q=clamp(1-hypot(x/.27,(z-.02)/.19));return [x,.002+.044*ease(q)+.003*sin(x*61+z*43)*sin(z*71),z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.20*abs(sin(u*37)*sin(v*29))});
   for(let i=0;i<7;i++){const u=i/6,x=.005+.030*sin(u*4),z=-.080-.105*u;tache15(M,rond13(0,0,1,9,.8),plat15(x,.0445-.040*ease(u*1.05)+.0025,z,.024-.004*u),mixColor(0xe0c890,0xb8955a,.12*(i%3)),{l:T9,dz:.0008+.0002*i})}
   for(const [x,z,r] of [[-.215,.120,.038],[-.170,.150,.027],[.225,.125,.034],[.235,-.120,.024]])buisson(M,x,.004,z,r);for(let i=0;i<5;i++)M.box(.118+i*.034,.024,-.158,.008,.040,.006,0xb98a58,B);for(const y of [.018,.032])M.box(.186,y,-.158,.150,.005,.004,0xa87848,B)
   const tour=[[.128,.030],[.118,.085],[.082,.350]],R8=y=>y<.085?mix(.128,.118,clamp((y-.03)/.055)):mix(.118,.082,(y-.085)/.265),coin=(i,y,e=0)=>{const a=(i+.5)*tau/8;return [sin(a)*(R8(y)+e),y,.02-cos(a)*(R8(y)+e)]};M.lathe(0,0,.02,[[.134,.026],[.136,.040],[.128,.080],[.122,.086]],PIERRE,P9,8,{from:PI/8});M.lathe(0,0,.02,[[R8(.085),.085],[R8(.350),.350]],CREPI,T9,8,{from:PI/8})
   for(let i=0;i<8;i++){M.strand([coin(i,.086),coin(i,.350)],()=>.0052,noyer13,B,5);for(const y of [.200,.300])M.strand([coin(i,y),coin(i+1,y)],()=>.0040,noyer13,B,4)}
   M.at(0,.030,.02-R8(.075)*cos(PI/8)-.004,0,()=>{decoupe13(M,miroir15([[0,.094],...[1,2,3].map(i=>{const a=PI/2-i*PI/6;return [cos(a)*.026,.068+sin(a)*.026]}),[.026,0],[0,0]]).reverse(),.012,0x7a4a2c,{b:.002});for(const x of [-.011,0,.011])M.box(x,.036,-.0008,.0012,.070,.001,0x4a2c1a,B,{skip:'b'});clou13(M,[.016,.042,-.001],[0,0,-1],.0032,laiton,F,6);for(const [y,w] of [[-.004,.070],[-.012,.086]])pave13(M,0,y,-.012-(w-.070)*.8,w,.010,.030,PIERRE,P9,{b:.002})});for(const [i,y] of [[0,.250],[2,.255],[6,.255]]){const a=i*tau/8;fenetre(M,sin(a)*(R8(y)*cos(PI/8)+.0008),y,.02-cos(a)*(R8(y)*cos(PI/8)+.0008),-a)}
   M.lathe(0,.150,.02,[[.090,0],[.156,0],[.158,.004],[.156,.008],[.090,.008]],0xa9743c,g9.planche,24);for(let i=0;i<8;i++){const a=(i+.5)*tau/8,s=sin(a),k=-cos(a);M.strand([[s*R8(.112),.112,.02+k*R8(.112)],[s*.146,.150,.02+k*.146]],()=>.0042,noyer13,B,4)}for(let i=0;i<20;i++){const a=(i+.5)*tau/20;M.strand([[sin(a)*.151,.158,.02-cos(a)*.151],[sin(a)*.151,.186,.02-cos(a)*.151]],()=>.0024,noyer13,B,4)}ring3(M,0,.187,.02,.151,.0036,0xa9743c,B,24)
   M.lathe(0,.350,.02,[[.086,-.002],[.098,.004],[.098,.012],[.090,.016]],noyer13,B,16);toit(M,0,.364,.02,.093,.128,0xa8483a,{n:16,rangs:6,creux:-.16});M.strand([[0,.409,.040],[0,.409,-.100]],()=>.0095,noyer13,B,8);M.at(0,.497,.02,.5,()=>{M.strand([[0,-.012,0],[0,.048,0]],()=>.0020,laiton,F,5);M.box(0,.040,0,.062,.0022,.0022,laiton,F);for(const k of [-1,1]){M.color(laiton);facette9(M,[[-.034,.030,k*.0005],[-.014,.040,k*.0005],[-.034,.052,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F);facette9(M,[[.026,.034,k*.0005],[.044,.040,k*.0005],[.026,.047,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F)}});
   souris13(M,-.105,.026,-.128,.35,{s:.62});for(const [x,z,h] of [[-.160,-.095,.3],[-.142,-.140,1.4],[-.186,-.132,2.2]])M.at(x,.018,z,h,()=>{M.lathe(0,0,0,[[.018,0],[.024,.008],[.024,.028],[.012,.038],[.007,.042],[.013,.050],[0,.047]],0xe9dcc0,D,9);M.lathe(0,.0385,0,[[.0085,-.002],[.0095,0],[.0085,.002]],0xa8583c,D,8)})})
  },g=>{const o=livery(),M=metier9();for(let i=0;i<4;i++)M.at(0,0,0,0,()=>{M.strand([[0,.010,0],[0,.262,0]],u=>.0056-.0020*u,noyer13,B,6);const L=.036;for(let j=0;j<7;j++)M.box(L/2-.002,.072+j*.030,.0005,L+.006,.0030,.0030,0xa9743c,B);for(const x of [L*.48,L])M.box(x,.162,.0005,.0026,.186,.0026,0xa9743c,B)
    nappe13(M,2,8,(u,v)=>[.002+u*(L-.003),.074+v*.176,-.0030-.0065*sin(PI*v)*sin(PI*u)],i%2?0xf4ead2:o.main,D,{vers:[0,0,-1],dos:.0016,k:(u,v)=>.90+.14*sin(PI*v)});for(const v of [.08,.92])galon13(M,[0,.5,1].map(u=>[.002+u*(L-.003),.074+v*.176,-.0036-.0065*sin(PI*v)*sin(PI*u)]),.007,[0,0,-1],o.hem,D,{dz:.0008})},{rz:i*PI/2+.35});
   M.lathe(0,0,0,[[0,.004],[.012,.002],[.014,-.008],[.008,-.018],[.004,-.022],[0,-.023]].map(([r,y])=>[r,y]),laiton,F,10,{rx:PI/2});const h=group(g,...AXE);M.build(h);let v=.35;return (r,d,q)=>{const e=d||0,p=r&&q?clamp(1.6-hypot(here.x-r.x-q.x,here.z-r.z-q.z)*.35):0;v+=(.35+1.5*p-v)*min(1,e*1.5);h.rotation.z-=v*e}})
 refait('chateau',M=>{const o=livery(),bleu=o.main;socle(M,.485,.535,.044);M.at(0,.044,0,0,()=>{
   nappe13(M,14,14,(u,v)=>{const x=(u-.5)*.450,z=(v-.5)*.500;return [x,.004+.0006*sin(x*90+z*30)*sin(z*80),z]},0x3f86a8,g9.verre,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*31)*sin(v*23))});const H0=.050,bosse=(h,r)=>1+.05*sin(h*5+r*9)+.035*sin(h*9+1.3);const pente=(L,v)=>{const i=min(L.length-2,floor(v*(L.length-1))),k=v*(L.length-1)-i;return mix(L[i],L[i+1],k)};nappe13(M,44,5,(u,v)=>{const h=u*tau,r=pente([.214,.204,.196,.184,.174,.166],v)*mix(bosse(h,.4),bosse(h,1),v)*(1-(1-v)*.17*Math.exp(-((atan2(sin(h),cos(h))/.42)**2)));return [sin(h)*r,pente([-.004,.012,.024,.036,.046,H0],v),-cos(h)*r*1.1]},0x8d8272,P9,{centre:[0,-.10,0],boucle:true,k:(u,v)=>.70+.34*v+.12*abs(sin(u*47))});nappe13(M,28,2,(u,v)=>{const h=u*tau,r=v*.168*bosse(h,1);return [sin(h)*r,H0+.001,-cos(h)*r*1.1]},HERBE,T9,{vers:[0,1,0],boucle:true})
   nappe13(M,16,8,(u,v)=>{const w=min(1,v*8/7),x=(u-.5)*.200,z=mix(-.198,-.2480,w),q=min(clamp((1-abs(u-.5)*2)*2.6),clamp(w*3.2+.02));return [x,v>.99?.001:.001+.0465*ease(q),v>.99?-.2500:z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*29)*sin(v*17))});for(let i=0;i<4;i++)tache15(M,rond13(0,0,1,9,.8),plat15(.004*(i%2?1:-1),.0478,-.216-i*.009,.0105),mixColor(0xe0c890,0xb8955a,.12*i),{l:T9,dz:.0008+.0002*i})
   M.at(0,H0,0,0,()=>{
    const creneaux=(x0,z0,x1,z1,y,n,e=.012)=>{for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(mix(x0,x1,u),y+.0065,mix(z0,z1,u),abs(x1-x0)>abs(z1-z0)?abs(x1-x0)/n*.56:e,.013,abs(x1-x0)>abs(z1-z0)?e:abs(z1-z0)/n*.56,PIERRE,P9)}},W=.122,h=.092
    for(const s of [-1,1]){pave13(M,s*W,h/2,0,.022,h,2*W,PIERRE,P9,{b:.002});creneaux(s*(W+.005),-W+.03,s*(W+.005),W-.03,h,7)}pave13(M,0,h/2,W,2*W,h,.022,PIERRE,P9,{b:.002});creneaux(-W+.03,W+.005,W-.03,W+.005,h,7);for(const s of [-1,1]){pave13(M,s*.078,h/2,-W,.080,h,.022,PIERRE,P9,{b:.002});creneaux(s*.056,-W-.005,s*.100,-W-.005,h,2)}
    const ronde=(x,z,r,H,t9,{c=bleu,flag=o.hem,s=1,fen=[]}={})=>{M.lathe(x,0,z,[[r*1.14,0],[r*1.03,H*.14],[r,H*.86],[r*1.02,H*.88],[r*1.24,H*.93],[r*1.24,H]],PIERRE,P9,16);M.lathe(x,H,z,[[r*1.24,0],[r*1.24,.003],[r*1.05,.003]],PIERRE,P9,16);for(let i=0;i<8;i++){const a=(i+.5)*tau/8;M.at(x,H+.002,z,a,()=>M.box(0,.0065,-r*1.14,r*.50,.013,r*.22,PIERRE,P9))}for(let i=0;i<10;i++){const a=(i+.5)*tau/10;M.at(x,H*.905,z,a,()=>M.box(0,0,-r*1.10,r*.20,H*.035+.004,r*.20,mixColor(PIERRE,0x6a5a48,.25),P9))}if(t9){M.lathe(x,H,z,[[r*.90,.002],[r*.90,.018]],PIERRE,P9,14);toit(M,x,H+.018,z,r*1.10,t9,c);fanion(M,x,H+.018+t9+.010,z,flag,.052,s)}for(const [a,y] of fen)fenetre(M,x+sin(a)*r*1.005,y,z-cos(a)*r*1.005,-a,.012,.022)}
    ronde(-W,-W,.034,.140,.090,{s:-1,fen:[[0,.085],[-.8,.060]]});ronde(W,-W,.034,.140,.090,{fen:[[0,.085],[.8,.060]]});ronde(-W,W,.034,.150,.095,{s:-1,flag:o.two,fen:[[-1.2,.090]]});ronde(W,W,.034,.150,.095,{flag:o.two,fen:[[1.2,.090]]})
    for(const s of [-1,1])ronde(s*.040,-W-.006,.019,.128,.052,{c:o.two,s});M.at(0,0,-W-.014,0,()=>{decoupe13(M,[[-.034,0],[-.034,.122],[.034,.122],[.034,0],[.018,0],[.018,.042],...[1,2,3,4,5].map(i=>{const a=i*PI/6;return [cos(a)*.018,.042+sin(a)*.018]}),[-.018,.042],[-.018,0]].reverse(),.030,PIERRE,{l:P9,b:.0015});for(const x of [-.012,-.004,.004,.012])M.box(x,.050,.012,.0018,.022,.0018,0x3a3640,F);M.box(0,.045,.012,.030,.0018,.0018,0x3a3640,F);M.box(0,.030,.020,.036,.060,.002,0x2a1c18,T9,{skip:'b'});marque15(D,()=>{tache15(M,[[-.013,.114],[.013,.114],[.013,.090],[0,.078],[-.013,.090]],(a,b)=>({p:[a,b,-.0004],n:[0,0,-1]}),bleu,{dz:.0008});motifs15.etoile(M,mur15(0,.099,-.0012,.011),o.hem,o.hem,.9)})})
    M.at(0,-.001,-W-.016,0,()=>{for(let i=0;i<5;i++)M.box(-.016+i*.008,-.002,-.040,.0072,.004,.086,i%2?0xa9743c:0x9a6632,B);for(const z of [-.016,-.066])M.box(0,-.0055,z,.042,.004,.006,noyer13,B);for(const s of [-1,1])M.strand([[s*.021,.072,.000],[s*.0195,.038,-.034],[s*.0185,.002,-.072]],()=>.0013,0x4a4652,F,4)})
    M.at(.018,0,.030,0,()=>{pave13(M,0,.130,0,.104,.260,.104,PIERRE,P9,{b:.004});pave13(M,0,.262,0,.122,.018,.122,PIERRE,P9,{b:.003});for(const s of [-1,1]){creneaux(s*.055,-.055,s*.055,.055,.270,4,.011);creneaux(-.055,s*.055,.055,s*.055,.270,4,.011)}M.lathe(0,.270,0,[[.066,.001],[.066,.014]],PIERRE,P9,4,{from:PI/4});for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>.070*(1-q)**1.12;M.lathe(0,.284,0,[[R9(u)*1.06,.110*u-.002],[R9(v),.110*v-.001]],mixColor(bleu,j%2?0xffffff:0x101828,.09),E,4,{from:PI/4})}M.lathe(0,.388,0,[[.004,0],[.007,.008],[.003,.014],[0,.026]],laiton,F,8)
     for(const [x,y] of [[-.026,.205],[.026,.205],[0,.140]])fenetre(M,x,y,-.0525,0,.016,.028);for(const y of [.120,.200])fenetre(M,.0525,y,0,-PI/2,.014,.026);M.at(0,.176,-.0535,0,()=>{for(const s of [-1,1])M.box(s*.032,.004,-.002,.0016,.074,.0016,laiton,F);nappe13(M,3,4,(u,v)=>[(u-.5)*.030,-.004-v*.052+(v>.8?-(v-.8)*.05*(1-abs(u-.5)*2):0),-.0045-.0016*sin(u*7+v*3)],o.main,D,{vers:[0,0,-1]});galon13(M,[0,.5,1].map(u=>[(u-.5)*.030,-.004,-.0055]),.005,[0,0,-1],o.hem,D,{dz:.0006})})})
    ronde(-.046,.066,.030,.400,.150,{flag:o.hem,s:-1,fen:[[0,.340],[-.5,.255],[-1.3,.330]]})
    for(const [x,z,w,d,q] of [[-.074,-.020,.052,.092,0],[.088,-.046,.036,.070,0]])M.at(x,0,z,q,()=>{pave13(M,0,.026,0,w,.052,d,CREPI,T9,{b:.001});for(const s of [-1,1]){const n=[s*.80,.60,0];face13(M,[[s*(w/2+.006),.050,-d/2-.004],[s*(w/2+.006),.050,d/2+.004],[0,.050+w*.62,d/2+.004],[0,.050+w*.62,-d/2-.004]],n,[[0,0],[d,0],[d,w*.7],[0,w*.7]],0xb4573f,g9.brique)}for(const s of [-1,1])face13(M,[[-w/2,.050,s*d/2],[w/2,.050,s*d/2],[0,.050+w*.58,s*d/2]],[0,0,s],[[0,0],[w,0],[w/2,w*.6]],CREPI,T9);for(const k of [-1,1])M.box(k*w*.5,.026,-d/2-.0006,.003,.052,.002,noyer13,B);fenetre(M,0,.030,-d/2-.0014,0,.012,.022)})
    M.at(.018,.283,-.026,.30,()=>sculpte13(M,'braisou',0,0,0,{s:.27,c:0x3f9a5a,l:E,patine:.8}));for(const [x,z,c] of [[-.150,-.004,0],[.152,.050,1],[-.146,.060,0]].map(q=>[q[0],q[1],q[2]]))for(let j=0;j<3;j++)M.lathe(x,.004+j*.017,z,[[.017-j*.004,0],[.006,.024],[0,.026]],j%2?0x3f7f3f:0x35703a,T9,8)})
   for(const [x,c,p] of [[-.018,bleu,0xe9d9a0],[.020,0xb8332c,0xf4ead2]])M.at(x*1.7,.0670,-.2330,x*8,()=>{M.lathe(0,-.0195,0,[[.0060,0],[.0062,.010],[.0078,.016],[.0040,.020]],0xa9b4c4,F,8);M.lathe(0,-.0195,0,[[.0064,.004],[.0072,.012]],c,D,8);M.ball(0,.0065,0,.0070,.0074,.0070,0xb7c0ce,F,9);M.box(0,.0070,-.0064,.0090,.0018,.0020,0x1c1820,T9);M.ball(0,.0148,.0015,.0022,.0042,.0040,p,D,6)})})})
}
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,laiton=0xd9a441,fer=0x4a4652
 const HOUX=[[0,.10],[.13,.76],[.25,.42],[.41,1],[.55,.52],[.69,.80],[.81,.34],[1,0]],cires={}
 const refait=(k,make,vivant,plus={})=>{const G=nidGoods[k];if(!G)return;Object.assign(G,plus,{make});if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const pin26=(M,p,d,s=1,h=0)=>{const A=tons13(0x5a3420),C=tons13(0xc49a64);for(let j=0;j<5;j++){const u=j/4,F9=repere13(plus13(p,unit13(d),(.004+.036*u)*s),d,h+j*.6);for(let i=0;i<7-j;i++)petale13(M,F9,i*tau/(7-j),{r:(.010-.006*u)*s,L:(.017-.008*u)*s,W:(.017-.008*u)*s,e:.35+.85*u,ouvre:-.3,creux:.15,rangs:forme13.rond,A,B:C,g:g9.mat,faces:1,mince:true})}}
 const couronne26=(M,R9,{q=1,graine=3,n=13,baies=7,pins=3,trous=[]}={})=>{const r=dice(90+graine),cer=(a,b,e)=>{const s=sin(a),c=cos(a),N=[s*sin(b),c*sin(b),-cos(b)];return {p:[s*R9+N[0]*e,c*R9+N[1]*e,-.032*q+N[2]*e],t:[c,-s,0],N}},libre=a=>trous.every(([h,w])=>abs(atan2(sin(a-h),cos(a-h)))>w)
  M.strand([...Array(29)].map((_,i)=>{const a=i*tau/28;return [sin(a)*R9,cos(a)*R9,-.030*q]}),()=>.027*q,0x23401f,g9.feuille,6,{shade:.35})
  for(let i=0;i<64;i++){const a=(i+r(-.4,.4))*tau/64,b=r(-1.75,1.75),{p,t,N}=cer(a,b,.016*q);feuille13(M,p,t.map((v,j)=>v*.8+N[j]*r(.5,.95)),N,r(.060,.090)*q,.011*q,{c:0x2c5a38,c2:0x5c8f4e,courbe:.3,rangs:forme13.dard,faces:3,mince:true,k:r(.85,1.1)})}
  for(const [b,m,e,L] of [[1.45,n+3,.018,.098],[-1.35,n-3,.018,.086],[.72,n+1,.026,.094],[-.62,n-1,.026,.090],[0,n,.030,.092]])for(let i=0;i<m;i++){const a=(i+r(-.2,.2))*tau/m,{p,t,N}=cer(a,b+r(-.2,.2),e*q),s=i%2?1:-1,cote=[0,1,2].map(j=>t[(j+1)%3]*N[(j+2)%3]-t[(j+2)%3]*N[(j+1)%3]);feuille13(M,p,t.map((v,j)=>v*.80+N[j]*r(.22,.5)+cote[j]*s*r(.25,.6)),N,L*q*r(.88,1.1),.056*q,{c:[0x2a6a38,0x357a42,0x22562f][i%3],c2:[0x5f9f4e,0x76b056,0x4b8a44][i%3],courbe:.75,creux:.34,rangs:HOUX,faces:3,mince:false,k:r(.9,1.12)})}
  for(let i=0;i<baies;i++){const a=(i+.35+r(-.2,.2))*tau/baies;if(!libre(a))continue;const {p,t,N}=cer(a,r(-.5,.5),.044*q);for(const [u,v,w] of [[0,.012,0],[-.012,-.007,.003],[.012,-.006,-.002]])baie13(M,[0,1,2].map(j=>p[j]+t[j]*u*q+(j===0?-t[1]:j===1?t[0]:0)*v*q+N[j]*w*q),.0112*q,i%4===3?0xb01c24:0xd8262c,N)}
  for(let i=0;i<pins;i++){const a=(i+.80)*tau/pins;if(!libre(a))continue;const {p,t,N}=cer(a,.15,.026*q);pin26(M,p,N.map((v,j)=>v+t[j]*(i%2?.7:-.6)),1.12*q,i)}}
 const noeud26=(M,x,y,z,s,c,ourlet)=>M.at(x,y,z,0,()=>{for(const f of [-1,1]){const O=v=>[f*(.006+.098*sin(PI*v)**.85),.030*sin(PI*v)**1.4,-.010-.024*cos(PI*v)-.012*sin(PI*v)];
   for(const [w0,w1,cc,dz] of [[-.5,.5,c,0]])nappe13(M,2,10,(u,v)=>{const p=O(v),w=.024+.034*sin(PI*v);return [p[0],p[1]+mix(w0,w1,u)*w,p[2]-dz]},cc,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.70+.42*sin(PI*min(1,v*1.15))});for(const k of [-1,1])galon13(M,[...Array(7)].map((_,i)=>{const v=.03+.47*i/6,p=O(v),w=(.024+.034*sin(PI*v))*.40*k;return [p[0],p[1]+w,p[2]-.0016]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})
   const P9=(u,v)=>[f*(.008+.052*v+.012*sin(v*5))+(u-.5)*(.030+.018*v),-.010-.150*v+(v>.99?.020*(1-2*abs(u-.5)):0)+f*(u-.5)*.012,-.020-.010*sin(v*6.5+f)-.006*v];nappe13(M,2,8,P9,c,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.78+.30*abs(sin(v*6.5+f))});for(const u of [.12,.88])galon13(M,[0,.2,.4,.6,.8,.97].map(v=>{const p=P9(u,v);return [p[0],p[1],p[2]-.0014]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})}
  M.ball(0,.002,-.026,.019,.023,.015,mixColor(c,0xffffff,.06),g9.velours,9);for(const k of [-1,1])M.strand([[k*.006,.020,-.034],[k*.0075,.002,-.0415],[k*.006,-.016,-.034]],()=>.0019,ourlet,D,4)},{s})
 const grelot26=(M,x,y,z,r)=>{M.ball(x,y,z,r,r,r,laiton,F,10);M.lathe(x,y,z,[[r*1.01,-r*.10],[r*1.08,0],[r*1.01,r*.10]],0xf0c868,F,11);M.box(x,y-r*.62,z-r*.70,r*.16,r*.55,r*.30,0x3a2414,g9.mat);M.lathe(x,y+r*.94,z,[[r*.18,0],[r*.26,r*.12],[r*.14,r*.30]],laiton,F,7)}
 refait('couronne12',M=>{M.ball(0,.335,-.012,.013,.013,.013,laiton,F,8);M.strand([[0,.332,-.018],[0,.285,-.030],[0,.225,-.036]],()=>.0068,0xc22a2f,g9.velours,4,{flat:.4});M.at(0,.004,0,0,()=>{couronne26(M,.225,{q:1.10,graine:3,n:14,baies:9,pins:4,trous:[[PI,.42]]});noeud26(M,0,-.216,-.062,1.12,0xc22a2f,0xf0c868);for(const [x,y] of [[-.021,-.262],[.020,-.270]])grelot26(M,x,y,-.098,.0135)})})
 refait('bougies12',M=>{cires.bougies12=[];M.lathe(0,0,0,[[.172,0],[.178,.004],[.176,.010],[.120,.012],[.116,.006]],0x7a4a2a,B,22);M.at(0,.010,0,0,()=>couronne26(M,.146,{q:.80,graine:9,n:11,baies:8,pins:4}),{rx:PI/2});const o=[[.45,.092],[2.02,.112],[3.59,.076],[5.16,.100]];o.forEach(([a,h],i)=>{const x=.146*sin(a),z=.146*cos(a),y=.056;tour13(M,[[.012,-.012,laiton],[.030,0,laiton],[.034,.004,laiton],[.032,.009,laiton],[.023,.006,laiton],[.0225,.018,laiton],[.0195,.018,laiton]],13,{g:F,x,y,z});const p=bougie15(M,x,y+.006,z,{h,r:.0185,pied:'',n:i+1}),q=M.point(...p);cires.bougies12.push([q.x,q.y,q.z,1])})},g=>{if(cires.bougies12?.length)flammes12(g,cires.bougies12,.046);return ()=>{}})
 refait('brasero',M=>{const r=dice(8);for(let i=0;i<3;i++){const h=i*tau/3+PI/3,s=sin(h),c=cos(h);M.strand(courbe29([[s*.150,.430,c*.150],[s*.275,.360,c*.275],[s*.215,.190,c*.215],[s*.235,.070,c*.235],[s*.300,.026,c*.300]],4),u=>.0225-.0075*sin(PI*u)+.004*u,fer,F,8);M.ball(s*.305,.026,c*.305,.034,.026,.034,fer,F,9);for(const k of [-.45,0,.45])M.ball(s*.335+c*k*.050,.016,c*.335-s*k*.050,.013,.016,.018,fer,F,7,{ry:h});M.ball(s*.268,.372,c*.268,.026,.026,.026,laiton,F,9);M.strand(courbe29([[s*.224,.196,c*.224],[s*.150,.240,c*.150],[s*.110,.180,c*.110],[s*.150,.150,c*.150]],3),()=>.0090,fer,F,6)}ring3(M,0,.185,0,.212,.0095,fer,F,24)
  tour13(M,[[.040,.372,fer],[.052,.388,laiton],[.040,.402,fer],[.150,.428,fer],[.262,.492,fer],[.300,.560,fer],[.306,.600,fer],[.322,.610,laiton],[.326,.622,laiton],[.314,.632,laiton],[.294,.626,fer],[.280,.560,0x2a2428],[.180,.500,0x2a2428],[0,.492,0x2a2428]],26,{g:F});for(let i=0;i<16;i++){const a=i*tau/16;M.at(0,.556,0,a,()=>{tache15(M,[[-.017,-.024],[.017,-.024],[.017,.006],[.010,.020],[0,.026],[-.010,.020],[-.017,.006]],(u,v)=>{const R9=.2985+.10*v,h=u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),-.25,-cos(h)]}},0xff8a2e,{l:g9.lueur,k:1.15,dz:.0024})})}for(const s of [-1,1]){M.ball(s*.318,.585,0,.020,.022,.020,laiton,F,9);ring3(M,s*.336,.548,0,.036,.0060,laiton,F,16,{rz:PI/2})}
  M.lathe(0,.575,0,[[.285,0],[.20,.020],[0,.030]],0xd8481c,g9.lueur,18);for(let i=0;i<34;i++){const a=i*2.4,q=.262*sqrt((i+.5)/34),e=r(.026,.044);M.ball(q*sin(a),.594+.030*(1-q/.27)+r(.010),q*cos(a),e,e*.72,e*.92,i%3?0x2a1e1c:0xff7a2a,i%3?g9.mat:g9.lueur,6,{ry:a,shade:.3})}for(let i=0;i<5;i++){const a=i*tau/5+.3,s=sin(a),c=cos(a);M.strand([[s*.215,.600,c*.215],[s*.120,.665,c*.120],[s*.030,.735,c*.030]],u=>.029-.010*u,i%2?0x4a3020:0x3a2418,B,8,{shade:.4});M.ball(s*.030,.738,c*.030,.017,.012,.017,0xffa23a,g9.lueur,7)}},null,{feu:[0,.610,0,.46]})
 refait('plante',M=>{const T9=0xb9603c,T2=0xcf7a50,l=0;M.lathe(0,0,0,[[.300,0],[.312,.012],[.296,.030],[.240,.032]],mixColor(T9,0,.12),l,22);M.lathe(0,.030,0,[[.205,0],[.222,.010],[.268,.180],[.300,.300],[.296,.318],[.322,.330],[.336,.352],[.336,.392],[.322,.410],[.296,.410],[.286,.372],[0,.372]],T9,l,24);for(const [y,q] of [[.228,.279],[.240,.284]])M.lathe(0,y,0,[[q,-.003],[q+.007,0],[q,.003]],T2,l,24);for(let i=0;i<9;i++){const a=i*tau/9,b=(i+1)*tau/9,P=[0,.25,.5,.75,1].map(u=>{const h=mix(a,b,u),y=.330-.062*4*u*(1-u),R9=mix(.262,.303,clamp((y-.20)/.13))+.006;return [sin(h)*R9,y,cos(h)*R9]});M.strand(P,u=>.0085+.007*sin(PI*u),T2,l,5);M.ball(sin(a)*.309,.334,cos(a)*.309,.018,.018,.018,T2,l,7)}
  M.lathe(0,.386,0,[[.288,0],[.15,.020],[0,.026]],0x4a3222,l,14);for(let i=0;i<9;i++){const a=i*2.4+.4,q=.09+.018*i;M.ball(q*sin(a),.404,q*cos(a),.022,.012,.019,i%3?0x6f8f45:0x8a7458,l,6)}
  M.strand([[0,.39,0],[.022,.60,.012],[-.012,.82,-.010],[.010,1.02,0]],u=>.050-.018*u,0x7a5236,3,9);for(const [x,y,z] of [[.20,1.12,.10],[-.22,1.16,-.08],[.02,1.24,-.18]])M.strand([[0,.90,0],[x*.5,1.0,z*.5],[x,y,z]],u=>.026-.014*u,0x7a5236,3,6)
  const V=[[0,1.36,0,.40],[.22,1.15,.12,.28],[-.22,1.20,-.10,.30],[.02,1.16,-.24,.25],[-.08,1.12,.24,.24]];for(const [x,y,z,q] of V)futaie.boule(M,x,y,z,q,q*.88,q,0x5f8f3f,11)
  for(let i=0;i<17;i++){const a=i*2.4,e=-.55+1.45*((i*.618)%1),d=[cos(e)*sin(a),sin(e),cos(e)*cos(a)];let u=.1;while(u<.7&&V.some(([x,y,z,q])=>hypot(d[0]*u-x,(1.22+d[1]*u-y)/.88,d[2]*u-z)<q*1.22))u+=.01;const p=[d[0]*u,1.22+d[1]*u-.012,d[2]*u];M.ball(...p,.056,.053,.056,i%4===3?0xf2b23a:0xf58a22,l,10,{shade:.25});M.ball(p[0],p[1]+.052,p[2],.009,.006,.009,0x4a6a2c,l,5)}})
}
//@@ chaperon.js
'use strict'
{
 const pierre=0xcdbd9e
 const dalle=(M,x0,x1,y,h,z0,z1,c,bouts=0)=>{const b=.035,X=(x0+x1)/2,w=x1-x0-.010,P=[[z0,y],[z0,y+h-b],[z0+b,y+h],[(z0+z1)/2,y+h+.012],[z1-b,y+h],[z1,y+h-b],[z1,y]];for(let i=0;i<P.length-1;i++){const [a,e]=P[i],[f,g]=P[i+1],D=hypot(f-a,g-e);M.color(c);M.mesure(w/2,D/2);const n=[0,(f-a)/D,-(g-e)/D],m=M.n;for(const [s,q,t9] of [[-1,0,-1],[1,0,-1],[1,1,1],[-1,1,1]])M.vert(X+s*w/2,q?g:e,q?f:a,...n,s*w/2,t9*D/2,10,0,0,i===0||i===5?.86:1);M.demi=0;M.quad(m,m+3,m+2,m+1)}
  for(const s of [-1,1]){if(!(bouts&(s<0?1:2)))continue;M.color(c);M.mesure((z1-z0)/2,h/2);const m=M.n;for(const [z,v] of P)M.vert(X+s*w/2,v,z,s,0,0,z-(z0+z1)/2,v-y-h/2,10,0,0,.9);M.demi=0;for(let i=1;i<P.length-1;i++)s>0?M.tri(m,m+i,m+i+1):M.tri(m,m+i+1,m+i)}}
 function couronner(M,r,c,len){
  const h=r.h+.092,cote=c==='est'||c==='ouest'||c.length===2,al=dice(Math.round(len*13)+c.length),z0=-.125,z1=.315,e=cote?-.004:.0,X=len/2+(r.octo?.06:.30),n=max(2,Math.round(2*X/.86));let x=-X;for(let i=0;i<n;i++){const v=i===n-1?X:-X+2*X*(i+1)/n+al(-.09,.09);dalle(M,x,v,h+e,.105,z0,z1,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.16)),(i?0:1)|(i===n-1?2:0));x=v}
  if(r.octo)return;const k=8,H=(r.h+.09+.02)/k;for(const s of [-1,1])for(let j=0;j<k;j++){const w=j%2?.30:.225;M.box(s*(len/2+w/2+.002),H*(j+.5)-.02,.150,w,H-.010,.30,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.18)),10,{skip:s>0?'ltu':'rtu',fade:j?1:.8})}}
 const socler=r=>{const M=new Mason();M.at(r.x,0,r.z,0,()=>{for(const [ry,L,D] of [[0,r.w,r.d],[PI/2,r.d,r.w],[PI,r.w,r.d],[-PI/2,r.d,r.w]])M.at(0,0,0,ry,()=>{const z=D/2+.045,al=dice(Math.round(L*7)),n=max(3,Math.round(L/.92));for(let i=0;i<n;i++)M.box(-L/2-.045+(L+.09)*(i+.5)/n,-.435,z-.02,(L+.09)/n-.012,.215,.20,mixColor(pierre,al()<.5?0xffffff:0x6a5a48,al(.05,.24)),10,{skip:'fu'});M.box(0,-.335,z,L+.24,.045,.28,mixColor(pierre,0xffffff,.14),10,{skip:'fu'})})});return M}
 {const avant=boiser9;boiser9=(r,c,M)=>{avant(r,c,M);if(!refaite15(r))return;const W=r.cotes[c];if(!W.sansSabliere&&!r.dehors&&!r.jardin)couronner(M,r,c,murDe(r,c).len);else if(r.octo&&W.haut11&&!r.dehors)couronner(M,r,c,murDe(r,c).len)}}
 {const avant=sol9;sol9=r=>{avant(r);if(refaite15(r)&&!r.dalle9&&!r.dehors&&!r.jardin&&!R.software)socler(r).build(town,{cast:false})}}
}
const dehors15={on:true,o:null,m:null,k:-9,n:-9,creux:{}}
{
 const O=dehors15
 O.creux={cave:false,cour:false,tourelle:false,tour3:false,chambre:3.4,armes:.62,pont2:4.4,pont3:7.4,tour2:4.2,hotel2:4.2,hotel3:7.6,grange2:3.6,grange3:.62,halle2:4,halle3:.62,moulin2:3.8,boulangerie:.62,'grenier-saline':false,'grenier-voilerie':false,saline:false,voilerie:false}
 function peindre(){
  const P=[],C=[[],[],[]],I=[],al=dice(151),k=new T.Color(),BRUME=[0x93a5ac,0x84596e,0x1c2342],JOUR=[[.80,.80,.78],[.78,.50,.45],[.15,.18,.32]],rvb=h=>{k.setHex(h);return [k.r,k.g,k.b]},voile=BRUME.map(rvb)
  const trois=(c,l=0)=>Array.isArray(c)?c.map(rvb):JOUR.map((L,h)=>rvb(c).map((v,i)=>mix(v*L[i],voile[h][i],l)))
  const poser=(L,c,q=1,envers=false)=>{const n=P.length/3,m=L.length,un=!Array.isArray(c[0][0]);for(let j=0;j<m;j++){const i=envers?m-1-j:j,e=Array.isArray(q)?q[i]:q,t9=un?c:c[i];P.push(...L[i]);for(let h=0;h<3;h++)C[h].push(t9[h][0]*e,t9[h][1]*e,t9[h][2]*e)}for(let i=1;i<m-1;i++)I.push(n,n+i,n+i+1)}
  const normale=L=>{const u=[0,1,2].map(i=>L[1][i]-L[0][i]),v=[0,1,2].map(i=>L[2][i]-L[0][i]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
  const face=(L,c,q)=>{const n=normale(L);poser(L,c,q,-n[0]*L[0][0]+n[1]*(6-L[0][1])-n[2]*L[0][2]<0)}
  const S=[[51,[0x40628c,0x2a2a52,0x090d20]],[31,[0x5b80a4,0x4a3866,0x0f1530]],[17,[0x7c9cb4,0x7a4c72,0x171f42]],[8.4,[0xa0b6be,0xb06a72,0x202a52]],[2.6,[0xc4c8bc,0xd89a78,0x2e3a66]],[-8,[0x9aa69c,0x8a5a66,0x1c2342]]].map(([y,c])=>[y,trois(c)]),R9=53,n=40
  for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const p=(a,[y])=>{const e=sqrt(max(.01,R9*R9-y*y));return [sin(a)*e,y,cos(a)*e]},a=i*tau/n,b=(i+1)*tau/n;face([p(a,S[j+1]),p(b,S[j+1]),p(b,S[j]),p(a,S[j])],[S[j+1][1],S[j+1][1],S[j][1],S[j][1]])}
  face(Array.from({length:12},(_,i)=>[sin(i*tau/12)*15,50.6,cos(i*tau/12)*15]),S[0][1])
  const ciel9=y=>{let j=0;while(j<S.length-2&&y<S[j+1][0])j++;const u=clamp((S[j][0]-y)/(S[j][0]-S[j+1][0]));return S[j][1].map((a,h)=>a.map((v,i)=>mix(v,S[j+1][1][h][i],u)))}
  for(let i=0;i<70;i++){const a=al(tau),y=al(16,48),e=sqrt(max(4,R9*R9-y*y))*.985,q=al(.06,.14),s=sin(a),c=cos(a),f=ciel9(y+q*.5),N=rvb(0xdfe4ff),b=al(.45,1);face([[s*e-c*q,y,c*e+s*q],[s*e+c*q,y,c*e-s*q],[s*e,y+q*1.7,c*e]],[f[0],f[1].map((v,j)=>mix(v,N[j],.22*b)),N.map(v=>v*b)])}
  for(const [r,h,c,c2,l,ph] of [[50,6.0,0x6f8f86,0x86a08c,.78,0],[42,3.9,0x5f8460,0x7a9a6c,.60,2]])for(let i=0;i<48;i++){const H=q=>h*(.45+.35*sin(q*3+ph)+.25*sin(q*7+ph*2)),a=i*tau/48,b=(i+1)*tau/48,A=trois(c,l),B=trois(c2,l);face([[sin(a)*r,-8,cos(a)*r],[sin(b)*r,-8,cos(b)*r],[sin(b)*r,H(b),cos(b)*r],[sin(a)*r,H(a),cos(a)*r]],[B,B,A,A])}
  const L=[0,5,8,11,15,21,30,44],T9=[[0x6d655e,0],[0x6d655e,0],[0x6f6a5e,0],[0x6f7a58,.06],[0x6e8456,.14],[0x708a5c,.26],[0x76906a,.44],[0x86a08c,.60]].map(([c,l])=>trois(c,l));for(let j=0;j<L.length-1;j++)for(let i=0;i<36;i++){const a=i*tau/36,b=(i+1)*tau/36,p=(q,e)=>[sin(q)*e,0,cos(q)*e],g=q=>j<2?1:.95+.09*sin(q*5+j)*sin(q*3+j*2);j?face([p(a,L[j]),p(a,L[j+1]),p(b,L[j+1]),p(b,L[j])],[T9[j],T9[j+1],T9[j+1],T9[j]],[g(a),g(a),g(b),g(b)]):face([p(0,0),p(a,L[1]),p(b,L[1])],T9[0])}
  for(let i=-13;i<=13;i++)for(let j=-14;j<=14;j++){const x=(i+.5*(j&1))*.92+al(-.04,.04),z=j*.72+al(-.03,.03),r=max(abs(x)*.92,abs(z)*1.05);if(r>10.4||al()<clamp((r-7.4)/3.2))continue;const w=al(.40,.445),d=al(.30,.342),q=al(-.035,.035),c=trois(mixColor(0x857b70,0x9f9486,al()));face((r>2.8&&r<7.6?[[-w+.05,-d],[w-.05,-d],[w,-d+.05],[w,d-.05],[w-.05,d],[-w+.05,d],[-w,d-.05],[-w,-d+.05]]:[[-w,-d],[w,-d],[w,d],[-w,d]]).map(([u,v])=>[x+u*cos(q)+v*sin(q),.012,z-u*sin(q)+v*cos(q)]),c,1-.05*max(0,r-6))}
  const M9=[];for(const [r,m,s] of [[37,30,1.08],[30.5,27,1.0],[24.5,22,.94],[19,17,.88]])for(let i=0;i<m;i++)M9.push([r+al(-1.7,1.7),(i+al(-.28,.28))*tau/m,s*al(.85,1.15)]);M9.sort((p,q)=>q[0]-p[0])
  for(const [r,a,s] of M9){const x=sin(a)*r,z=cos(a)*r,loin=clamp((r-18)/20),b9=mix(.10,.62,loin),teint=c=>trois(c,b9)
   if(al()<.18){const h=al(1.5,2.6)*s,e=1.25*s,v0=al(tau),fonce=[0x48693e,0x40603c,0x56703c][floor(al(3))],clair=mixColor(fonce,0xc0d080,.34);for(const [u,v,q,c] of [[-.62,.55,.80,fonce],[.66,.62,.76,fonce],[.05,.98,.94,fonce],[-.20,1.12,.60,clair],[.42,.86,.46,clair]]){const T8=trois(c,b9),B8=trois(mixColor(c,0x1c2a24,.30),b9),n8=12;face(Array.from({length:n8},(_,i)=>{const b=i*tau/n8,g=(sin(b)*(1+.07*sin(b*5+v0))*q+u)*e;return [x+g*cos(a),h*(v*.75+.35)+cos(b)*q*e*.86,z-g*sin(a)]}),Array.from({length:n8},(_,i)=>i<3||i>9?T8:B8))}continue}
   const w=al(3.0,4.6)*s,d=al(3.4,5.2)*s,h=al(2.1,3.4)*s,t9=al(1.5,2.3)*s,ry=a+(al()<.5?0:PI/2)+al(-.22,.22),c=cos(ry),q=sin(ry),pt=(u,y,v)=>[x+c*u+q*v,y,z-q*u+c*v],mur=[0xcdb592,0xc79f6c,0xb9b2a6,0xd9c7a2][floor(al(4))],toit=[0x9c4a34,0xa85a38,0x5c6c80,0x86443a,0x66758a][floor(al(5))],W=w/2,D=d/2,o=.28,Mu=teint(mur),haut=(e,i)=>teint(mixColor(toit,i&1?0x2a1a18:0xffd8b0,i&1?.16:.06))
   const vers=(L,m,c9,e)=>{const n9=[0,1,2].map(i=>(L[0][i]+L[2][i])/2-m[i]);if(n9[0]*L[0][0]+n9[2]*L[0][2]>0&&abs(n9[1])<.4)return;const k9=normale(L);poser(L,c9,e,k9[0]*n9[0]+k9[1]*n9[1]+k9[2]*n9[2]<0)},m=pt(0,h*.5,0)
   for(const f of [-1,1]){vers([pt(f*W,0,-D),pt(f*W,0,D),pt(f*W,h,D),pt(f*W,h,-D)],m,Mu,[.66,.66,1,1]);vers([pt(-W,0,f*D),pt(W,0,f*D),pt(W,h,f*D),pt(0,h+t9,f*D),pt(-W,h,f*D)],m,Mu,[.66,.66,1,1.05,1])}
   for(const f of [-1,1]){const n8=r<34?6:3,E=f*(W+o),y0=h-.20,y1=h+t9+.10;for(let i=0;i<n8;i++){const u0=i/n8,u1=(i+1)/n8,V8=v=>[E*(1-v),mix(y0,y1,v)],[a0,b0]=V8(u0),[a1,b1]=V8(u1);vers([pt(a0,b0,-D-o),pt(a0,b0,D+o),pt(a1,b1,D+o),pt(a1,b1,-D-o)],pt(0,h-.6,0),haut(f,i),[.84,.84,1.04,1.04])}}
   {const y=h+t9+.10;poser([pt(-.16,y-.09,-D-o),pt(.16,y-.09,-D-o),pt(.16,y-.09,D+o),pt(-.16,y-.09,D+o)],teint(mixColor(toit,0xffd8b0,.30)),1.02,normale([pt(-.16,0,-D),pt(.16,0,-D),pt(.16,0,D)])[1]<0)}
   const V9=[0x55666e,0xf2b45c,0xffc772].map(rvb).map((v,h)=>v.map((q,i)=>mix(q,voile[h][i],b9*(h?.35:.8))));for(let j=0;j<4;j++){const cote=j<2,f=j%2?1:-1,N=cote?[c*f,-q*f]:[q*f,c*f];if(N[0]*x+N[1]*z>-.35*r||al()<.30)continue;const e=al(-.22,.22)*(cote?d:w),y=h*al(.42,.62),g=.24*s,u9=.012,veille=al()<.55?1:.38;face(cote?[pt(f*(W+u9),y-g,e-g*.8),pt(f*(W+u9),y-g,e+g*.8),pt(f*(W+u9),y+g,e+g*.8),pt(f*(W+u9),y+g,e-g*.8)]:[pt(e-g*.8,y-g,f*(D+u9)),pt(e+g*.8,y-g,f*(D+u9)),pt(e+g*.8,y+g,f*(D+u9)),pt(e-g*.8,y+g,f*(D+u9))],[V9[0],V9[1].map(v=>v*mix(.6,1,veille)),V9[2].map(v=>v*veille)])}
   if(al()<.6){const u=al(-.2,.2)*w,v=al(-.3,.3)*d,e=.24*s,y=h+t9*.75,Ch=teint(mixColor(mur,0x7a5a4c,.45));for(const f of [-1,1]){vers([pt(u+f*e,y,v-e),pt(u+f*e,y,v+e),pt(u+f*e,y+1.0*s,v+e),pt(u+f*e,y+1.0*s,v-e)],pt(u,y+.5*s,v),Ch,.9);vers([pt(u-e,y,v+f*e),pt(u+e,y,v+f*e),pt(u+e,y+1.0*s,v+f*e),pt(u-e,y+1.0*s,v+f*e)],pt(u,y+.5*s,v),Ch,.8)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(P.length),3));G.setIndex(I);G.computeBoundingSphere();O.heures=C.map(L=>new Float32Array(L));return G}
 O.teinter=()=>{const {k,n}=soleil9();if(abs(k-O.k)+abs(n-O.n)<.02)return;O.k=k;O.n=n;const A=O.o.geometry.attributes.color,c=A.array,[J,S,N]=O.heures;for(let i=0;i<c.length;i++)c[i]=mix(mix(J[i],S[i],k),N[i],n);A.needsUpdate=true}
 const ranger=()=>{O.o?.parent?.remove(O.o)};{const rendre=ressort;ressort=r=>{ranger();return rendre(r)}}
 O.suivre=r=>{
  if(!O.on||R.software)return;const c=refaite15(r)?O.creux[r.k]:false;if(c===false){ranger();return}if(!O.o){O.m=new T.MeshBasicMaterial({vertexColors:true,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:1e8});O.o=new T.Mesh(peindre(),O.m);O.o.renderOrder=-9;O.o.frustumCulled=false;O.o.userData.scenery=true;O.o.userData.dehors15=true}
  if(O.o.parent!==town)town.add(O.o);O.o.userData.q=r.k;O.o.visible=true;O.o.rotation.y=floor(abs(r.x*.37+r.z*.11)%4)*PI/2;O.ou=[r.x,-(c??.62),r.z];O.teinter();O.placer()}
 const pres=.60;O.placer=()=>{const o=O.o;if(!o?.visible||!O.ou)return;O.teinter();const c=toTown(camera.position.x,camera.position.z);o.position.set(mix(c.x,O.ou[0],pres),mix(camera.position.y,O.ou[1],pres),mix(c.z,O.ou[2],pres));o.scale.setScalar(pres)}
 {const avant=drawRoom;drawRoom=()=>{avant();O.placer()}}
 const garder=r=>{if(!refaite15(r)||!r.murs||typeof alentour9!=='object'||!alentour9.lieux?.[r.k])return;for(const c in r.murs){const u=r.murs[c].userData;if(u.garde15)continue;u.garde15=true;const W=r.cotes?.[c]||{},P=[],I=[],pan=(x0,x1,y0,y1,z)=>{const n=P.length/3;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)}
   for(const f of W.fenetres||[])if(f.dehors!==false)pan(f.u-f.w/2-.02,f.u+f.w/2+.02,f.y-f.h/2-.02,f.y+f.h/2+.02,.215);for(const v of W.vides||[])pan(v[0]-.02,v[1]+.02,v[2]-.02,v[3]+.02,.235);for(const q of r.issues||[])if(q.cote===c&&alentour9.porte?.(r,q))pan(q.u-q.w/2-.12,q.u+q.w/2+.12,-.02,q.h+.14,(q.fond||1.75)+.02)
   if(!P.length)continue;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);const m=murDe(r,c),o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-10;o.userData.ecran=true;r.murs[c].add(o)}}
 listeners.push(name=>{if(name==='room'&&roomNow&&!R.software){garder(roomNow);O.suivre(roomNow)}})
}
//@@ visiere.js
'use strict'
const visiere15={on:true,partout:true,haut:1.25,lots:11,ms:0,caches:0}
{
 const O=visiere15,M4=new T.Matrix4(),v=V(),E=[0,0,0]
 const place=o=>{const M=new T.Matrix4();for(let q=o;q&&q!==town;q=q.parent){q.updateMatrix();M.premultiply(q.matrix)}return M}
 function pieces(g,M,vers=null){
  const I=g.index.array,P=g.attributes.position,L=[],Z=min(I.length,g.drawRange.start+g.drawRange.count);let i=g.drawRange.start;while(i<Z){let fin=-1,k=i,bas=1e9;for(;k<Z;k+=3){const u=min(I[k],I[k+1],I[k+2]);if(u>fin&&k>i)break;bas=min(bas,u);fin=max(fin,I[k],I[k+1],I[k+2])}
   const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let n=bas;n<=fin;n++){v.fromBufferAttribute(P,n).applyMatrix4(M);const q=vers?vers(v.x,v.y,v.z):[v.x,v.y,v.z];for(let c=0;c<3;c++){if(q[c]<b[c])b[c]=q[c];if(q[c]>b[c+3])b[c+3]=q[c]}}L.push({i,k,b});i=k}
  return L}
 const touche=(a,b,e)=>a[0]-e<b[3]&&a[3]+e>b[0]&&a[1]-e<b[4]&&a[4]+e>b[1]&&a[2]-e<b[5]&&a[5]+e>b[2],unir=(a,b)=>{for(let c=0;c<3;c++){a[c]=min(a[c],b[c]);a[c+3]=max(a[c+3],b[c+3])}return a}
 const plancher=r=>r.etage?ground(r.x1-.6,(r.z0+r.z1)/2):0
 const poutre=(b,s)=>b[1]>s+1.9&&max(b[3]-b[0],b[5]-b[2])>2.4&&min(b[3]-b[0],b[5]-b[2],b[4]-b[1])<.7
 const menu=b=>max(b[3]-b[0],b[4]-b[1],b[5]-b[2])<.16
 const plat=(b,s)=>b[4]<s+.12||b[4]<s+1&&(b[3]-b[0])*(b[5]-b[2])>9||max(b[3]-b[0],b[5]-b[2])>60
 const ecart=(a,b)=>hypot(max(0,a[0]-b[3],b[0]-a[3]),max(0,a[1]-b[4],b[1]-a[4]),max(0,a[2]-b[5],b[2]-a[5]))
 const serrer=B=>{if(B.length<48)return B;const m=new Map();for(const b of B){const k=[0,1,2].map(c=>floor((b[c]+b[c+3])*1.67)).join(),q=m.get(k);if(q)unir(q,b);else m.set(k,b.slice())}return [...m.values()]}
 const solide=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.index&&!o.renderOrder&&!o.material.transparent&&o.material.colorWrite!==false
 const formes=(r,deja)=>{const regles=new Set([...r.walls||[],...r.hung||[],...r.hauts||[]]),L=[],voir=m=>{if(m.userData.visiere){deja.push(m);return}if(regles.has(m)||m.userData.nid||m.userData.rayon||m.userData.plan||m.userData.face||m.userData.dehors15)return;if(solide(m)&&m.geometry.index.count>=36)L.push(m);for(const c of m.children)voir(c)};for(const o of town.children)if(o.userData.q===r.k)voir(o);return L}
 const versMur=(r,[nx,nz],p,o)=>{const x=p[0]-r.x,z=p[2]-r.z;o[0]=z*nx-x*nz;o[1]=p[1];o[2]=(nx?r.w:r.d)/2-x*nx-z*nz;return o}
 function saillies(r){const s=plancher(r);for(const m of [...r.walls||[],...r.hung||[]]){const u=m.userData;if(!u.face||u.boites15)continue;const vers=(x,y,z)=>versMur(r,u.face,[x,y,z],[0,0,0]),B=[];m.traverse(o=>{if(o!==m&&o.userData.nid)return;if(solide(o))for(const {b} of pieces(o.geometry,place(o),vers))if(b[4]>s+1.35&&b[5]>.10&&b[2]<2.4&&b[3]-b[0]<60)B.push(b)});u.boites15=serrer(B);u.large15=B.length?B.reduce((a,b)=>unir(a,b),B[0].slice()):null}}
 const flammes=r=>{const L=[];if(!chandelle12)return L;for(const o of town.children)if(o.userData.q===r.k&&!o.userData.nid)o.traverse(m=>{if(m.isMesh&&m.material===chandelle12&&!m.userData.visiere&&!m.userData.vu15)L.push(m)});return L}
 let tour=0;const debout=m=>{while(m.parent)m=m.parent;return m===world}
 function preparer(r){
  if(R.software)return;const chantier=r.reserve?.groupe||r.murs||r,neuf=!r.visiere15||r.visiere15.de!==chantier;if(!neuf&&++tour%24)return
  const de=typeof performance==='object'?performance.now():0,s=plancher(r),S=[],deja=[];saillies(r);const F9=formes(r,deja).filter(m=>!m.userData.vu15);if(!neuf&&!F9.length)return
  r.visiere15=neuf?[]:r.visiere15.filter(l=>l.M.some(debout));r.visiere15.de=chantier
  for(const m of F9){m.userData.vu15=true;const M=place(m);for(const q of pieces(m.geometry,M))if(q.k>q.i){q.m=m;S.push(q)}}
  const pere=S.map((_,i)=>i),tete=i=>{while(pere[i]!==i)i=pere[i]=pere[pere[i]];return i},cases=new Map(),G=S.map(q=>poutre(q.b,s)?1:plat(q.b,s)?2:0)
  S.forEach((q,i)=>{if(G[i])return;const b=q.b;for(let x=floor(b[0]*2);x<=floor(b[3]*2);x++)for(let z=floor(b[2]*2);z<=floor(b[5]*2);z++){const k=x*4099+z,c=cases.get(k);if(!c){cases.set(k,[i]);continue}for(const j of c){const p=tete(i),n=tete(j);if(p!==n&&touche(b,S[j].b,menu(b)||menu(S[j].b)?.045:.012))pere[max(p,n)]=min(p,n)}c.push(i)}})
  const lots=new Map();S.forEach((q,i)=>{if(G[i]===2)return;const k=G[i]===1?'p'+floor(q.b[1]):tete(i),l=lots.get(k);if(l){unir(l.b,q.b);l.L.push(q)}else lots.set(k,{b:q.b.slice(),L:[q],p:G[i]===1})})
  const pese=l=>(l.b[4]-s-1)*hypot(l.b[3]-l.b[0]+.1,l.b[5]-l.b[2]+.1)*(l.b[1]>s+1.5?3:1),H=[...lots.values()].filter(l=>l.b[4]>s+O.haut),W=H.filter(l=>l.p),L=H.filter(l=>!l.p).sort((p,q)=>pese(q)-pese(p)),T9=L.splice(0,O.lots)
  const coins=new Map();for(const l of L){const g=T9.find(g=>ecart(g.b,l.b)<.22);if(g){unir(g.b,l.b);g.L.push(...l.L);continue}const k=(l.b[0]+l.b[3]>2*r.x?1:0)+(l.b[2]+l.b[5]>2*r.z?2:0)+(l.b[1]>s+1.6?4:0),c=coins.get(k);if(c){unir(c.b,l.b);c.L.push(...l.L)}else coins.set(k,l)}
  if(neuf)for(const m of deja){const q=m.userData.lot15;m.visible=true;if(q)r.visiere15.push({...q,M:[m],cache:false})}
  const tous=[...W,...T9,...coins.values()];if(!tous.length)return;const pris=new Map();tous.forEach((l,n)=>{for(const q of l.L)pris.set(q,n);l.M=[];l.B=serrer(l.L.map(q=>q.b))})
  const par=new Map();for(const q of S){let e=par.get(q.m);if(!e)par.set(q.m,e=new Map());const n=pris.get(q)??-1;let l=e.get(n);if(!l)e.set(n,l=[]);l.push(q)}
  for(const [o,e] of par){const g=o.geometry,I=g.index.array;if(e.size===1&&e.has(-1))continue
   const liste=L9=>{const J=new I.constructor(L9.reduce((n,q)=>n+q.k-q.i,0));let n=0;for(const q of L9){J.set(I.subarray(q.i,q.k),n);n+=q.k-q.i}return new T.BufferAttribute(J,1)}
   for(const [n,L9] of e){if(n<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(liste(L9));G9.computeBoundingSphere();const m=new T.Mesh(G9,o.material);Object.assign(m,{castShadow:o.castShadow,receiveShadow:o.receiveShadow,customDepthMaterial:o.customDepthMaterial});Object.assign(m.userData,{visiere:true,sand:o.userData.sand,scenery:o.userData.scenery});m.userData.lot15={b:tous[n].b,B:tous[n].B,p:tous[n].p};o.add(m);tous[n].M.push(m)}
   g.setIndex(liste(e.get(-1)||[]));g.setDrawRange(0,Infinity);g.computeBoundingSphere()}
  for(const o of flammes(r)){o.userData.vu15=true;const g=o.geometry,P=g.attributes.position,Mo=place(o),par=new Map();for(let n=0;n<P.count;n+=4){v.fromBufferAttribute(P,n).applyMatrix4(Mo);const q=[v.x-.03,v.y-.07,v.z-.03,v.x+.03,v.y+.01,v.z+.03],l=tous.findIndex(l=>touche(l.b,q,.01)&&(l.B||[l.b]).some(b=>touche(b,q,.02)));let e=par.get(l);if(!e)par.set(l,e=[]);e.push(n,n+1,n+2,n,n+2,n+3)}
   if(par.size===1&&par.has(-1))continue;for(const [l,I] of par){if(l<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(I);G9.boundingSphere=g.boundingSphere;const m=new T.Mesh(G9,o.material);m.renderOrder=o.renderOrder;m.userData.visiere=true;m.userData.lot15={b:tous[l].b,B:tous[l].B,p:tous[l].p};o.add(m);tous[l].M.push(m)}g.setIndex(par.get(-1)||[])}
  r.visiere15.push(...tous.map(({b,B,M,p})=>({b,B,M,p,cache:false})));O.ms=(typeof performance==='object'?performance.now():0)-de}
 O.preparer=preparer
 const fond=(g,r,p)=>{let e=0;g.traverse(o=>{const P=o.isMesh&&o.geometry?.attributes.position;if(!P)return;const M=place(o);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);e=max(e,(v.x-r.x)*p[0]+v.y*p[1]+(v.z-r.z)*p[2]-p[3])}});return min(e,1.1)}
 const coupe=(b,o,q,e,fin)=>{let u=0,w=fin;for(let c=0;c<3;c++){const d=q[c]-o[c],lo=b[c]-e-o[c],hi=b[c+3]+e-o[c];if(abs(d)<1e-6){if(lo>0||hi<0)return false;continue}const s=lo/d,r=hi/d;u=max(u,min(s,r));w=min(w,max(s,r));if(u>=w)return false}return true}
 const vises=[[0,1.66],[0,2.02],[-.34,1.62],[.34,1.62],[-.24,1.94],[.24,1.94],[0,1.28]],Q=vises.map(()=>[0,0,0]),oeil=[0,0,0],K=vises.map(()=>[0,0,0])
 const loin=(b,o)=>{let d=0;for(let c=0;c<3;c++)d+=max(0,b[c]-o[c],o[c]-b[c+3])**2;return d}
 function gene(b,B,cache,pres,combien,o=E,L=Q){
  const e=cache?.16:.05,p=(pres+(cache?.15:0))**2,large=loin(b,o)<p;let vu=false;if(!large){for(let i=0;i<combien&&!vu;i++)vu=coupe(b,o,L[i],e,1);if(!vu)return false}
  for(const q of B||[b]){if(large&&loin(q,o)<p)return true;for(let i=0;i<combien;i++){const c=L[i],d=hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2]);if(coupe(q,o,c,e,max(0,1-.42/d)))return true}}
  return false}
 O.viser=()=>{const c=toTown(camera.position.x,camera.position.z);E[0]=c.x;E[1]=camera.position.y;E[2]=c.z;const dx=here.x-c.x,dz=here.z-c.z,l=hypot(dx,dz)||1,y=a.floor;vises.forEach(([s,h],i)=>{Q[i][0]=here.x-dz/l*s;Q[i][1]=y+h;Q[i][2]=here.z+dx/l*s})}
 const boitesNid=g=>g.userData.boites15??=(()=>{const L=[];g.traverse(o=>{if(solide(o))for(const {b} of pieces(o.geometry,place(o)))if(b[3]>=b[0])L.push(b)});return {B:serrer(L),b:L.length?L.reduce((a,b)=>unir(a,b),L[0].slice()):null}})()
 const libre=()=>pastime?.kind==='nid'||!!sheet?.fixe
 {const avant=drawRoom;drawRoom=()=>{
  avant();const r=roomNow;if(!r||!O.on||!O.partout&&!refaite15(r))return;preparer(r);const tout=libre();O.viser();let n=0
  for(const q of r.visiere15||[]){const c=!tout&&(q.p&&E[1]>q.b[1]-.25||gene(q.b,q.B,q.cache,q.b[1]>a.floor+1.5?.85:.5,7));if(c)n++;if(c!==q.cache){q.cache=c;for(const m of q.M)m.visible=!c}}
  if(!tout)for(const L of [r.walls,r.hung])for(const m of L||[]){const u=m.userData;if(!m.visible||!u.large15)continue;versMur(r,u.face,E,oeil);for(let i=0;i<6;i++)versMur(r,u.face,Q[i],K[i]);const c=gene(u.large15,u.boites15,u.cache15,.45,6,oeil,K);u.cache15=c;if(c){m.visible=false;n++}}
  if(!tout)for(const g of r.hauts||[]){const u=g.userData,p=u.plan;if(p&&g.visible&&(E[0]-r.x)*p[0]+E[1]*p[1]+(E[2]-r.z)*p[2]-p[3]<(u.fond15??=fond(g,r,p))+.32)g.visible=false}
  for(const g of nidMeshes){const o=g.userData.nid;if(!o||o===pastime?.objet)continue;const k=nidGoods[o.k]?.kind;if(k==='mur'||k==='tapis'||k==='petit')continue;const {b,B}=boitesNid(g);if(!b||b[4]<a.floor+1.45&&k!=='plafond')continue;const c=!tout&&gene(b,B,g.userData.cache15,.45,6);g.userData.cache15=c;if(k==='plafond')g.visible=!c;else if(c)g.visible=false;if(c)n++}
  O.caches=n}}
 listeners.push(name=>{if(name==='room'&&roomNow&&(O.partout||refaite15(roomNow)))preparer(roomNow)})
}
//@@ ouverture.js
'use strict'
// Un seul fichier, ouverture.mp3, fait de six petits MP3 bout à bout : le film (montée et choc), puis les cinq parties du thème. Partition, outils et sources dans atelier/ouverture, licences dans ouverture-LICENSE.txt.
const ouverture16={repere: {"tranches":{"film":[0,159347],"defi":[159347,280449],"camp":[439796,280449],"serment":[720245,280449],"chevauchee":[1000694,280449],"tous":[1281143,280449]},"debut":0.1,"montee":[0.1,2.96],"choc":[3.105,4.728254],"avant":0.246667,"tour":15.786667,"queue":1.2499} ,mesure:4*2.96/6,volume:.74,page:.46,tranches:{},suite:null,etat:'silence',passees:[]}
{
 const O=ouverture16,D=typeof depart==='object'?depart:{},box=typeof $==='function'?$('#menu'):null,ici=()=>sound?.currentTime||0,airs=k=>k.split('+'),prete=k=>airs(k).every(q=>O.tranches[q])
 let octets=null,poste=null,choc=0,film=false,joue=false,terme=0,apres=0,coups={},theme=null,garde=0,baisse=0
 const enRoute={},rates={},calme=O.calme=()=>!film&&performance.now()>apres
 O.lire=nom=>{
  if(O.tranches[nom])return Promise.resolve(O.tranches[nom]);if(enRoute[nom])return enRoute[nom];if(!calme()||rates[nom]>2)return Promise.resolve(null)
  return enRoute[nom]=(async()=>{
   if(D.lu!==false)D.demander?.();octets??=await D.musique;const s=D.ecouter?.()||sound,[de,l]=O.repere.tranches[nom];if(!octets||!s||!calme())return null
   const b=await new Promise((ok,non)=>{const p=s.decodeAudioData(octets.slice(de,de+l),ok,non);p?.catch?.(non)});return O.recevoir(nom,b)
  })().catch(()=>{rates[nom]=(rates[nom]||0)+1;return null}).finally(()=>{delete enRoute[nom]})
 }
 O.recevoir=(nom,b)=>{const n=min(b.length,floor(b.sampleRate*.085)),x=new Float32Array(n);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,n));let haut=0,i=0;for(let k=0;k<n;k++)haut=max(haut,abs(x[k]));while(i<n&&abs(x[i])<haut*.35)i++;return O.tranches[nom]={b,clap:i/b.sampleRate}}
 const menage=()=>{const {tour,queue}=O.repere,G=new Set([...(theme?.U||[]).filter(u=>u[1]+tour+queue>ici()-.2).flatMap(u=>airs(u[0])),...airs(O.suite||'')]);if(!joue||ici()<choc+O.repere.choc[1]+.3)G.add('film');for(const q in O.tranches)if(!G.has(q))delete O.tranches[q]}
 const gain=(v,vers)=>{const g=sound.createGain();g.gain.value=v;g.connect(vers);return g}
 const table=()=>{
  if(poste?.s===sound)return poste
  const V=gain(O.volume,sound.sortie||sound.destination),F=sound.createBiquadFilter();F.type='lowpass';F.frequency.value=19000;F.Q.value=.3;F.connect(V);coups={};theme=null;return poste={s:sound,V,F}
 }
 const source=(g,nom,quand,de,duree)=>{const q=sound.createBufferSource(),t9=O.tranches[nom];q.buffer=t9.b;q.connect(g);q.start(max(ici(),quand),t9.clap+de,duree);return q}
 const poser=(nom,quand,{de=0,fondu=0}={})=>{
  const P=table(),[d0,l]=O.repere[nom],t0=max(ici(),quand),g=gain(fondu?.0001:1,P.V);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  const e={g,t0,nom,L:[source(g,'film',t0,d0+de,max(.01,l-de))]};e.L[0].onended=()=>{try{g.disconnect()}catch{}if(coups[nom]===e)delete coups[nom]};return coups[nom]=e
 }
 const eteindre=(e,d=.05)=>{
  if(!e)return;const n=ici();if(coups[e.nom]===e)delete coups[e.nom]
  if(theme===e){theme=null;while(e.U.length&&e.U.at(-1)[1]>n-2){O.suite=e.U.pop()[0];O.passees.pop()}}
  try{if(e.t0>n+.002){for(const q of e.L)q.stop(0);return}const v=e.g.gain.value;e.g.gain.cancelScheduledValues?.(n);e.g.gain.setValueAtTime(v,n);e.g.gain.linearRampToValueAtTime(0,n+d);for(const q of e.L)q.stop(n+d+.02)}catch{}
 }
 O.ordre=['defi','camp','serment','chevauchee','tous'];O.poids={defi:1,camp:1.2,serment:1,chevauchee:1.1,tous:.5,'camp+defi':.7,'camp+serment':.7,'camp+tous':.5,'defi+tous':.6,'serment+defi':.6,'serment+tous':.5}
 O.suivante=(L,hasard=Math.random)=>{
  if(L.length<O.ordre.length)return O.ordre[L.length]
  const fin=L.at(-1),grande=airs(fin).at(-1)==='tous',choix=n=>Object.keys(O.poids).filter(k=>!airs(k).some(q=>airs(fin).includes(q))&&!L.slice(-n).includes(k)&&!(grande&&(airs(k).includes('tous')||!['camp','serment'].includes(airs(k)[0])))),C=[4,2,1].map(choix).find(c=>c.length)||['camp']
  let q=hasard()*C.reduce((s,k)=>s+O.poids[k],0);for(const k of C)if((q-=O.poids[k])<0)return k;return C.at(-1)
 }
 const apresCela=()=>O.suite??=O.suivante(O.passees)
 const partie16=(k,quand)=>{
  const {debut,avant,tour,queue}=O.repere,[p,q]=airs(k),m=tour/2,u=quand+m-avant;if(!q)return [source(theme.g,p,quand-avant,debut,avant+tour+queue)]
  const g1=gain(1,theme.g),g2=gain(0,theme.g);g1.gain.setValueAtTime(1,u-.02);g1.gain.linearRampToValueAtTime(0,u+.08);g2.gain.setValueAtTime(0,u-.02);g2.gain.linearRampToValueAtTime(1,u+.02)
  return [source(g1,p,quand-avant,debut,m+.1),source(g2,q,u-.02,debut+m-.02,avant+m+queue+.02)]
 }
 const jouerTheme=(quand,fondu=0)=>{
  const P=table(),g=gain(fondu?.0001:1,P.F),t0=max(ici(),quand-O.repere.avant);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  theme={g,t0,nom:'theme',L:[],U:[],prochaine:quand};enchainer()
 }
 const enchainer=()=>{
  const {tour}=O.repere,reste=()=>theme.prochaine-ici();if(!film)menage()
  if(theme.U.length&&reste()<13&&!prete(apresCela()))for(const q of airs(O.suite))O.lire(q)
  while(reste()<10){
   let k=apresCela();if(prete(k))O.suite=null;else{if(!theme.U.length||reste()>.9)break;k=airs(theme.U.at(-1)[0]).at(-1)}
   O.passees.push(k);theme.U.push([k,theme.prochaine]);theme.L=[...theme.L.slice(-4),...partie16(k,theme.prochaine)];theme.prochaine+=tour
  }
 }
 const retard=()=>min(.12,max(0,(sound.outputLatency||sound.baseLatency||0)-.012))
 const armer=q=>{eteindre(coups.choc);eteindre(theme);choc=q;poser('choc',q);if(prete(apresCela()))jouerTheme(q+O.mesure);O.etat='film'}
 const peut=()=>!!O.tranches.film&&typeof sound==='object'&&!!sound&&audioOn()&&!muted
 const rejoindre=()=>{
  if(!film||coups.montee||O.etat==='film'||!peut())return false;const n=ici(),l=O.repere.montee[1],reste=(terme-performance.now())/1000;if(reste<.15)return false
  rumeur?.taire?.(.05);const de=l-reste;poser('montee',n+.012,de<.05?{}:{de,fondu:.03});armer(n+.012+reste-retard());return true
 }
 O.ecoute=(quoi,ms=0,presse=false)=>{
  const n=ici()
  if(quoi==='film'){film=true;terme=performance.now()+ms;apres=terme+2500;return rejoindre()}
  if(quoi==='choc')apres=performance.now()+ms+2500;if(quoi==='fini')joue=true
  if(!film||!peut()){film=film&&quoi!=='fini';return false}
  if(quoi==='choc'){
   const q=n+ms/1000-retard();if(O.etat==='silence'){armer(q);return true}
   if(presse){const [,l]=O.repere.montee,de=max(0,l-ms/1000);eteindre(coups.montee,.05);poser('montee',n+.004,{de,fondu:.045})}
   if(abs(q-choc)>.004)armer(q);return true
  }
  if(quoi==='fini'){film=false;if(n<choc-.03){eteindre(coups.montee,.03);armer(n+.016)}return true}
  return false
 }
 const cache=()=>typeof document==='object'&&!!document.hidden,enPage=()=>typeof accueil==='object'&&accueil.vue!=='jeu'||document.querySelector?.('dialog[open]:not(#menu)')?.open===true||$('#boutique')?.hidden===false
 O.sonne=()=>!!(theme||coups.choc||coups.montee)
 O.ceder=(d=.09)=>{for(const e of [theme,...Object.values(coups)])eteindre(e,d);film=false;baisse=0;O.etat='silence'}
 O.regler=()=>{
  if(!poste&&!octets&&!Object.keys(O.tranches).length&&!D.musique)return
  const la=!!box?.open;if(la)joue=true;if(theme)enchainer();else if(film)rejoindre();if(film&&!la&&ici()<choc+.6)return
  if(film&&la&&ici()>choc)film=false
  if(!la||muted||cache()){
   if(O.sonne())O.ceder(muted?.03:cache()?.2:.6);if(joue&&!film&&!garde&&Object.keys(O.tranches).length&&typeof setTimeout==='function')garde=setTimeout(()=>{garde=0;if(!O.sonne()&&!film)O.tranches={}},20000);return
  }
  if(garde){clearTimeout(garde);garde=0}
  if(!audioOn())return
  if(!theme&&!film){
   if(!prete(apresCela())){for(const q of airs(O.suite))O.lire(q);return}
   rumeur?.taire?.(.05);jouerTheme(ici()+.02+O.repere.avant,.3);O.etat='menu';O.vise=0
  }
  if(baisse&&ici()-baisse>1.4){baisse=0;const g=theme?.g.gain,n=ici();try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(1,n+.4)}catch{}}
  const v=(enPage()?O.page:1)*(1-.24*min(1,max(0,(theme?.U.length||0)-9)/16)),n=ici()
  if(abs((O.vise||0)-v)>.004&&n>choc+.4){O.vise=v;try{poste.V.gain.setTargetAtTime(O.volume*v,n,.16);poste.F.frequency.setTargetAtTime(enPage()?1500:19000,n,enPage()?.12:.3)}catch{}}
 }
 O.porte=()=>{const s=D.oreille;return !!s&&!muted&&!!D.musique&&s.state!=='running'&&!(globalThis.navigator?.webdriver&&!globalThis.porteEssai16)}
 O.ouvrir=()=>{
  O.muetBip=true;try{enableAudio()}catch{}confirmSound=false
  return new Promise(ok=>{const de=performance.now(),voir=()=>{if(audioOn()||performance.now()-de>110){O.muetBip=false;ok(audioOn())}else setTimeout(voir,12)};voir()})
 }
 {const prets=audioReady;audioReady=()=>{if(O.muetBip||box?.open||film)confirmSound=false;prets();O.regler()}}
 {const dit=audioStatus;audioStatus=()=>{dit();if(poste)O.regler()}}
 if(typeof arrivee==='object')arrivee.ecoute=(...x)=>{try{return O.ecoute(...x)}catch(e){console.error('ouverture',e);return false}}
 if(typeof keep==='object'&&keep.get('muet',false)===true)muted=true
 {const bascule=toggleAudio;toggleAudio=()=>{bascule();keep.set('muet',!!muted)};const b=$('#audio');if(b)b.onclick=toggleAudio}
 if(typeof setInterval==='function'&&box?.addEventListener&&typeof document.createElement==='function'){
  if(!muted)O.lire('film').then(()=>O.lire(airs(apresCela())[0]))
  setInterval(()=>{try{O.regler()}catch{}},100);box.addEventListener('close',()=>O.regler());document.addEventListener('visibilitychange',()=>O.regler())
  box.addEventListener('click',e=>{if(theme&&e.target?.closest?.('.combattre,.gold.large')&&coulisses.pret){const g=theme.g.gain,n=ici();baisse=n;try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(.22,n+.25)}catch{}}},true)
 }
}
//@@ repit.js
'use strict'
const repit15={vif:0,mot:null,sautes:0,refus:0,coups:0,forts:new Set(['hit','bare','cut','lost','shield','break','parry','block','smash','smashed','tronc','delie','disarm','brise','slam','bond'])}
if(!R.software){
 const P=repit15,duel=()=>!roam?.active&&!paused
 listeners.unshift(name=>{if(P.forts.has(name)&&duel()){if(P.vif<3)P.coups++;P.vif=3}})
 listeners.push(name=>{if(name==='ready')brouiller15()})
 const dire=billets.dire,rendre=()=>{const [s,d]=P.mot;P.mot=null;if(!billets.annonce())dire(s,d)};billets.dire=(s,d)=>{if(s&&duel()&&!ended){P.mot=[s,d,P.vif>2?3:2,0];msg=max(msg,.05)}else{P.mot=null;dire(s,d)}}
 const due=pageDue14;pageDue14=now=>{if(P.vif>2&&P.sautes<3){P.sautes++;return false}P.sautes=0;return due(now)}
 listeners.push(name=>{if(name==='tick'){if(P.mot&&++P.mot[3]>8)rendre();return}if(name!=='draw')return;if(P.vif>0)P.vif--;if(P.mot&&--P.mot[2]<=0)rendre()})
}
{
 const P=repit15
 P.apprets=function*(q){
  if(R.software||!q?.chair||!q.corps9||typeof corpsNu!=='object'||!corpsNu.pret)return
  const C=corpsNu,lod=q.corps9.lod||0,peau=q.skinMat.color.getHex(),nus=(q.outfit!=='armure'||q.enBraies)&&!q.tronc10
  for(const [d,g] of [[true,true],[true,false],[false,true]]){C.retroussees(lod,d,g);yield}
  if(typeof gore!=='undefined'&&!gore)return
  for(const n of ['bras','jambe'])for(const g of [false,true]){C.moignon(n,g,lod,peau,nus);yield;limbMesh(q,n+(g?'G':'D'));yield}
  if(typeof tronc10==='object'&&tronc10.decouper&&q.suit)yield* tronc10.decouper(q)
  if(q.crin&&fighters.includes(q)&&typeof filmCrin9==='function')yield* filmCrin9(q)
 }
 P.figurant=(suit,v)=>({chair:true,corps9:{lod:0},light:0,outfit:'armure',suit:{geometry:suit},skinMat:material(v.peau)})
 if(!R.software&&typeof aisance==='object')listeners.push(name=>{if(name==='round'&&!roam?.active&&!wire)aisance.etaler?.((function*(){yield* P.apprets(a);yield* P.apprets(b)})(),'apprets')})
}
//@@ plateau.js
'use strict'
const plateau19={pret:false,cles:new Set(),sons:{},appret:{}}
if(typeof reveils==='object'&&reveils.riche&&layered){
 const P=plateau19,A=apparat,L=entrees9,R9=reveils,neuves=S=>!!S&&!!S.E.tout19
 {const a0=parade.aide;parade.aide=(...q)=>neuves(A.en)?!q.length&&A.en.flou19>.02:a0(...q)}
 {const p0=parade.prises;parade.prises=(p,...q)=>p===a&&P.cles.has(A.de(p))?[]:p0(p,...q)}
 {const p0=parade.pouls;if(p0)parade.pouls=(...q)=>{if(!neuves(A.en))p0(...q)}}
 const ici=V(),reste={rais:1,brume:.16,lisere:1}
 {const d0=A.peindre;A.peindre=(...q)=>{
  const S=A.en;if(!neuves(S)||!parade.sujet||q[1]===0){d0(...q);return}
  parade.flou=S.flou19||0;const o=S.point19;parade.sujet={x:S.x,z:S.z,y:S.sol,r:S.large19||4.6,d:o?camera.position.distanceTo(ici.set(o[0],o[1],o[2])):0};for(const k in reste)parade[k]=S[k+'19']??reste[k]
  try{d0(...q)}finally{for(const k in reste)parade[k]=reste[k]}}}
 P.hausser=o=>{if(o.oeil){const y=level(o.oeil[0],o.oeil[2])+.15;if(o.oeil[1]<y)o.oeil[1]=y}return o}
 P.loger=(cle=A.de(a))=>!!P.sons[cle]?.some(q=>grenier.garnir?.(q))||!!P.appret[cle]?.(a)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&P.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(P.loger())yield})(),'plateau')})
 P.bruit=(S,nom,o={})=>R9.bruit(nom,S.son9?{...o,vers:S.son9.g}:o)
 const RUBAN=48,FIN=3,RANGS=[[0,0],[.55,.30],[.96,1],[1.05,0]],ruban=P.ruban={m:null,L:[],vie:.30,force:1,teinte:new T.Color(1,.96,.86)},r1=V(),r2=V()
 coulisses.file.push(()=>{
  const g=new T.BufferGeometry(),I=[],n=RANGS.length;for(const k of ['position','color'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(RUBAN*n*3),3).setUsage(T.DynamicDrawUsage));for(let i=0;i<RUBAN-1;i++)for(let k=0;k<n-1;k++){const q=i*n+k;I.push(q,q+n,q+1,q+1,q+n,q+n+1)}g.setIndex(I)
  const m=ruban.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;world.add(m)})
 ruban.vide=()=>{ruban.L.length=0;if(ruban.m)ruban.m.visible=false}
 const courbe=(v,q,i,u,c)=>{const p0=q[max(0,i-1)][c],p1=q[i][c],p2=q[min(q.length-1,i+1)][c],p3=q[min(q.length-1,i+2)][c],f=(a9,b9,d9,e9)=>.5*(2*b9+(d9-a9)*u+(2*a9-5*b9+4*d9-e9)*u*u+(3*b9-a9-3*d9+e9)*u*u*u);return v.set(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z))}
 ruban.suivre=(x,A9,B9)=>{
  const q=ruban.L,m=ruban.m;if(!m)return;if(A9&&(!q.length||x>q[0].x+.004))q.unshift({x,a:A9.clone(),b:B9.clone()});while(q.length&&(q.length*FIN>RUBAN||x-q.at(-1).x>ruban.vie))q.pop();m.visible=q.length>1;if(!m.visible)return
  const P9=m.geometry.attributes.position.array,K9=m.geometry.attributes.color.array,c=ruban.teinte;let n=0,rangs=0;for(let i=0;i<q.length;i++)for(let s=0;s<(i<q.length-1?FIN:1);s++,rangs++){const w=s/FIN,o=courbe(r1,q,i,w,'a'),h=courbe(r2,q,i,w,'b'),x9=mix(q[i].x,q[min(q.length-1,i+1)].x,w),u=clamp(1-(x-x9)/ruban.vie),f=u*u*ruban.force*(i+s?1:.4)
   for(const [k,v] of RANGS){P9[n]=mix(o.x,h.x,k);P9[n+1]=mix(o.y,h.y,k);P9[n+2]=mix(o.z,h.z,k);K9[n]=c.r*f*v;K9[n+1]=c.g*f*v;K9[n+2]=c.b*f*v;n+=3}}
  m.geometry.setDrawRange(0,(rangs-1)*(RANGS.length-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.color.needsUpdate=true}
 P.jouer=(cle,grande,note)=>{const courte={...L[cle]};P.cles.add(cle);Object.assign(L[cle],{film:null,debut:null,pas:null,vue:null,fin:null},grande,{tout19:true,note:note||L[cle].note,court:courte});return courte}
 P.ouvrir=(p,S)=>{while(veiled&&P.loger(S.cle));S.son9=A.outils.canal()}
 P.fermer=(p,S)=>{S.son9?.taire(.4);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;ruban.vide();p.root.visible=true;p.oeil11=undefined;if(p.eyes)p.eyes.visible=true;if(p.cape)parade.souffler(p,0);A.nuit=0;tribunes.chut=0;for(const k in p.weapons)p.weapons[k].position.z=0}
 P.objets=()=>[typeof petales19==='object'&&petales19.objets,typeof banniere19==='object'&&banniere19.objets,typeof adeux19==='object'&&adeux19.objets].filter(Boolean).flatMap(o=>Object.values(o).filter(m=>m?.isObject3D&&m.parent===world))
 P.pret=true
}
//@@ petales.js
'use strict'
const petales19={}
if(plateau19.pret){
 const P19=petales19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=P19.Q={T:6.8,pose:1.14,large:1.36,vent:[1.42,2.0],monte:[2.26,3.22],tait:[3.26,3.46],lame:3.60,coupe:3.84,eclate:4.44,droit:[4.92,5.44],dernier:5.98}
 const RONDE=R9.ralenti([[0,0],[Q.vent[0],0],[Q.vent[0]+.30,1.5],[Q.tait[0],1.5],[Q.tait[1],.05],[9,.05]],9),ENVOL=R9.ralenti([[0,1.8],[.10,1.5],[.27,.16],[.60,.20],[1.02,1.14],[6,1.14]],6)
 const large=v=>{v=clamp(v);return v<.64?.05*sqrt(min(1,v/.05))+.38*Math.pow(sin(PI/2*v/.64),1.35):.43*Math.pow(max(0,1-((v-.64)/.36)**2),.46)}
 const forme=(nx,ny)=>{
  const M=[],O=[],I=[];for(let j=0;j<=ny;j++){const v=j/ny,l=max(large(v),large(clamp(v-.5/ny)),large(clamp(v+.5/ny)))*1.03+.012,bout=ease((v-.62)/.38);for(let i=0;i<=nx;i++){const u=i/nx*2-1,x=u*l,e=min(1.2,(x/.43)**2);M.push(x,.15*e*ease(v/.5)+.34*(v-.46)**2-.17*bout*bout*(.45+.55*e),v-.5);O.push(x,v);if(i<nx&&j<ny){const a=j*(nx+1)+i;I.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(M,3));g.setAttribute('ou',new T.Float32BufferAttribute(O,2));g.setIndex(I);g.computeVertexNormals();return g}
 const u19=P19.u={uLieu:{value:V()},uRonde:{value:0},uEclat:{value:0},uLueur:{value:0},uPerce:{value:.6},uQui:{value:[0,1,2,3].map(()=>new T.Vector4())},uHaut:{value:2.4},uCap:{value:0},uBas:{value:0},uCoeur:{value:new T.Vector4()},uTete:{value:new T.Vector4()}}
 const VOL=`attribute vec2 ou;attribute vec4 nee,jet,robe;uniform vec3 uLieu;uniform float uRonde,uEclat,uHaut,uCap,uBas;uniform vec4 uQui[4],uTete;varying vec2 vOu;varying vec4 vRobe;
  mat3 tourne19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
  // La ronde : ils arrivent de loin, au ras du sable, par bonds, de derrière l'\u0153il et le long du mur ; ils tournent autour de lui, puis montent. Avant leur heure, personne.
  vec3 ronde19(float s,out vec3 a,out float la){float g=nee.w,h=fract(g*17.31),de=.95*fract(g*7.77),t=max(0.,s-de),q=clamp(t/(1.05+.25*h),0.,1.),k=smoothstep(.35,1.5,t);la=step(.0005,s-de);
   float galbe=1.26+.70*pow(abs(nee.z-.28)/.72,1.5)+.40*(h-.5),r=galbe+(nee.x-galbe)*pow(1.-q,1.9),th=nee.y+uCap+2.9*q*q*q+(1.9+2.9*fract(g*5.31))*max(0.,t-.50)*smoothstep(.4,1.1,t);
   vec3 p=uLieu+vec3(cos(th)*r,.03+(.06+.26*g)*abs(sin(t*6.5+g*30.))*(1.-k)+nee.z*2.80*smoothstep(.70,2.05,t)+k*.07*sin(t*3.1+g*40.),sin(th)*r);
   a=vec3(1.3*sin(t*(3.4+2.*h)+g*50.)+h*2.,g*40.+t*(1.6+h),1.1*sin(t*(2.6+g)+g*70.)+.5);return p;}
  void voler19(out vec3 p,out mat3 M9,out float taille){
   float g=nee.w,h=fract(g*17.31),la;vec3 a,c=ronde19(uRonde,a,la);p=c;taille=robe.w*la;vOu=ou;vRobe=vec4(robe.rgb,g);
   if(uEclat>0.){vec3 d;if(jet.w>.5){d=vec3(cos(nee.y),0.,sin(nee.y));c=uLieu+vec3(d.x*nee.x,nee.z,d.z*nee.x);a=vec3(g*7.,g*40.,g*5.);}else{d=vec3(c.x-uLieu.x,0.,c.z-uLieu.z);d/=max(length(d),1e-3);}
    // Lancé, freiné par l'air, puis il tombe en se balançant ; à terre il se couche et ne bouge plus.
    float K=2.4,vt=jet.w>.5?.50+.48*h:1.15+.85*h,Tl=max(.02,(c.y-uLieu.y+(jet.y+vt)/K-.016)/vt),t=min(uEclat,Tl),f=(1.-exp(-K*t))/K,b=t*(2.2+1.9*g)+g*40.,fou=exp(-t*2.1),pose=smoothstep(Tl-.30,Tl,uEclat);
    vec3 v=d*jet.x+vec3(-d.z,0.,d.x)*jet.z;v.y=jet.y;p=c+v*f;p.y-=vt*(t-f);p.xz+=.21*min(1.,t*1.5)*sin(b)*vec2(cos(g*50.),sin(g*50.));p.y=max(p.y,uLieu.y+.014+.010*g);
    a=vec3((1.-pose)*mix(.95*cos(b)+.35,a.x+t*(14.*g-7.),fou),g*40.+t*1.6*(h-.5),(1.-pose)*mix(.85*sin(b*.9+g*9.),a.z+t*(12.*h-6.),fou));}
   else if(jet.w>.5)taille=0.;
   // Il glisse autour du corps, de l'écu, de la bête : il ne les traverse pas.
   {vec2 e=p.xz-uQui[0].xz;float R=uQui[0].w*smoothstep(uHaut+.35,uHaut-.05,p.y),l=length(e);p.xz=uQui[0].xz+e*sqrt(l*l+R*R)/max(l,1e-3);}
   for(int i=1;i<4;i++){vec3 e=p-uQui[i].xyz;float l=length(e);p=uQui[i].xyz+e*sqrt(l*l+uQui[i].w*uQui[i].w)/max(l,1e-3);}p.y=max(p.y,uLieu.y+.012);
   #ifndef OMBRE19
   // Rien devant son regard ; et contre la vitre, ils s'effacent.
   if(uTete.w>0.){vec3 x=uTete.xyz-cameraPosition;float u=dot(p-cameraPosition,x)/dot(x,x);if(u>0.&&u<1.){vec3 e=p-cameraPosition-x*u;e.y-=clamp(e.y,-uBas*u,.12*u);float l=length(e),r=(.36*u+.05)*uTete.w*smoothstep(0.,.14,u)*smoothstep(1.,.86,u);p+=e*(sqrt(l*l+r*r)/max(l,1e-3)-1.);}}
   taille*=smoothstep(.45,2.3,distance(p,cameraPosition));
   #endif
   M9=tourne19(a);}`
 const PEAU=`varying vec2 vOu;varying vec4 vRobe;uniform float uLueur,uPerce;uniform vec4 uCoeur;float net19=1.,fil19=0.;
  float large19(float v){v=clamp(v,0.,1.);float q=(v-.64)/.36;return v<.64?.05*sqrt(min(1.,v/.05))+.38*pow(sin(1.5708*v/.64),1.35):.43*pow(max(0.,1.-q*q),.46);}
  float dedans19(vec2 o){return min(large19(o.y)-abs(o.x),(1.-.115*exp(-abs(o.x)/.062)-o.y)*.8);}`
 const COULEUR=`#include <color_fragment>
  {float v=vOu.y,l=large19(v),u=vOu.x/max(l,.03),d=dedans19(vOu),w=max(fwidth(d),1e-4);net19=clamp(d/w+.5,0.,1.);
   #ifdef VEDETTE19
   {float s=vOu.x*vCoupe.y+(v-.5)*vCoupe.z,q=s*vCoupe.x;if(vCoupe.x!=0.){net19*=clamp(q/max(fwidth(s),1e-4)+.5,0.,1.);fil19=exp(-abs(s)*46.)*vCoupe.w;}}
   #endif
   if(net19<.02)discard;vec3 c=vRobe.rgb,k=mix(mix(c*.70,uCoeur.rgb,uCoeur.a),c,smoothstep(.04,.52,v));k=mix(k,mix(c,vec3(.98,.97,.96),.40),.80*smoothstep(.45,1.0,v+.12*u*u));k=mix(mix(c,vec3(1.,.93,.76),.62),k,smoothstep(.0,.13,v));
   #ifdef VEDETTE19
   {float f=u*4.5*(1.+.5*v)+.22*sin(v*11.+u*3.)+.10*sin(v*29.),m=smoothstep(.13,.0,abs(fract(f)-.5))*(1.-smoothstep(.62,.95,v)),g=u*21.+1.4*sin(v*15.+u*5.),n=smoothstep(.5,.0,abs(fract(g)-.5));k*=1.-(.085*m+.04*n)*clamp(1.4-fwidth(g)*1.2,0.,1.);} // des veines fines, à peine
   #endif
   diffuseColor.rgb=k*(.93+.14*fract(vRobe.w*7.7));}`
 const LUMIERE=`#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
  for(int i=0;i<NUM_DIR_LIGHTS;i++){float dos=max(0.,-dot(normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*mix(vec3(1.),diffuseColor.rgb,.35)*directionalLights[i].color*dos*uPerce;}
  #endif`
 const matiere=vedette=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0x3a3230,shininess:22,side:T.DoubleSide});m.alphaToCoverage=true;if(vedette)m.defines={VEDETTE19:1};m.customProgramCacheKey=()=>'petale19'+(vedette?'v':'')
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u19)
   s.vertexShader=vedette?s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 ou;attribute vec4 coupe,robe;varying vec2 vOu;varying vec4 vRobe,vCoupe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOu=ou;vRobe=robe;vCoupe=coupe;')
    :s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 objectNormal=sens19*normal;').replace('#include <begin_vertex>','vec3 transformed=sens19*(position*long19)+lieu19;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+(vedette?'varying vec4 vCoupe;':'')+PEAU).replace('#include <color_fragment>',COULEUR).replace('#include <lights_fragment_end>',LUMIERE)
    .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*uLueur+vec3(1.,.97,.88)*fil19;\n#include <opaque_fragment>\ngl_FragColor.a=net19;')}
  return m}
 const N=1060,TOUR=720;let O19=null
 {const f={};coulisses.file.push(()=>{f.fin=forme(2,4);f.gros=forme(12,14);f.ombre=forme(1,2)})
  coulisses.file.push(()=>{
   const r=dice(1907),nee=new Float32Array(N*4),jet=new Float32Array(N*4),robe=new Float32Array(N*4)
   for(let i=0;i<N;i++){const tour=i<TOUR,g=r(),k=i*4;nee.set(tour?[r(8.6,12.5),(i%5<3?-.72:1.10)+r(-.42,.42),r()**1.05,g]:[r(.05,.5),r(tau),r(.9,2.3),g],k);jet.set(tour?[r(1.2,6.6),r(-.6,3.4)+(i%7?0:2.2),r(.5,1.9),0]:[7.2*sqrt(r()),r(4.6,11.5),r(-.6,.6),1],k);robe[k+3]=r(.105,.190)}
   const inst=(g0,n)=>{const g=new T.InstancedBufferGeometry();for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);for(const [k,x] of [['nee',nee],['jet',jet]])g.setAttribute(k,new T.InstancedBufferAttribute(x,4));g.instanceCount=n;return g},teinte=new T.InstancedBufferAttribute(robe,4)
   const g=inst(f.fin,N);g.setAttribute('robe',teinte);const nuee=new T.Mesh(g,matiere(false));nuee.castShadow=false;nuee.receiveShadow=false
   const go=inst(f.ombre,0);go.setAttribute('robe',teinte);const ombre=new T.Mesh(go,nuee.material),d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.defines={OMBRE19:1};d.customProgramCacheKey=()=>'petale19-ombre'
   d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <begin_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 transformed=sens19*(position*long19*.9)+lieu19;')};ombre.customDepthMaterial=d;ombre.castShadow=true
   Object.defineProperty(ombre,'frustumCulled',{get:()=>false,set(){}});ombre.onBeforeShadow=()=>go.instanceCount=N;ombre.onAfterShadow=()=>go.instanceCount=0
   const gv=f.gros;gv.setAttribute('coupe',new T.InstancedBufferAttribute(new Float32Array(12),4));gv.setAttribute('robe',new T.InstancedBufferAttribute(new Float32Array(12),4));for(const k of ['coupe','robe'])gv.attributes[k].setUsage(T.DynamicDrawUsage)
   const vedettes=new T.InstancedMesh(gv,matiere(true),3);vedettes.instanceMatrix.setUsage(T.DynamicDrawUsage);vedettes.count=0;vedettes.castShadow=true
   for(const m of [nuee,ombre,vedettes]){m.frustumCulled=false;m.visible=false;world.add(m)}O19=P19.objets={nuee,ombre,vedettes,robe,teinte,N}})}
 const habiller=p=>{
  const l=wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,hem:gold},c=h=>new T.Color(h),blanc=c(0xfffaf2),vif=h=>{const q=c(h),n=max(q.r,q.g,q.b);return n<.42?q.multiplyScalar(.42/max(.012,n)).lerp(blanc,.05):q},doser=q=>{const n=max(q.r,q.g,q.b);return n>.50?q.multiplyScalar(.50/n):q},m=doser(vif(l.main)),s=doser(vif(l.second??l.main))
  const clair=k=>m.clone().lerp(blanc,k).multiplyScalar(1-.16*k),K=[[.44,m],[.72,clair(.16)],[.88,clair(.34)],[.97,l.second!==undefined?s:clair(.52)],[1,clair(.72)]],r=dice(77);for(let i=0;i<N;i++){const u=r(),q=K.find(k=>u<=k[0])[1];O19.robe[i*4]=q.r;O19.robe[i*4+1]=q.g;O19.robe[i*4+2]=q.b}O19.teinte.needsUpdate=true
  {const force=h=>{const q=c(h),n=max(q.r,q.g,q.b),b9=min(q.r,q.g,q.b);return n<.03?0:(n-b9)/n*(1-.6*n)},k=[l.hem,l.second].filter(h=>h!==undefined).sort((x,y)=>force(y)-force(x))[0],q=c(l.main),pale=clamp((min(q.r,q.g,q.b)-.18)/.25),v=c(k??l.main).lerp(blanc,.10);u19.uCoeur.value.set(v.r,v.g,v.b,.70*pale)}
  P19.vif=m.clone().lerp(blanc,.07);P19.pale=m.clone().lerp(blanc,.45)}
 {const {mouler,mode,souffle,al}=grenier
  mouler('ronde19',1.5,.05,2,x=>{souffle(x,0,{a:.5,d:.34,lo:500,hi:2600,k:1.1,rude:7});for(let i=0;i<70;i++){const q=al(.05,1.25);souffle(x,q,{a:al(.004,.012),d:al(.010,.026),lo:al(900,1700),hi:al(2600,5200),k:al(.2,1)*sin(PI*min(1,.1+q*.7))})}})
  mouler('taille19',.9,.085,2,x=>{souffle(x,0,{a:.018,d:.035,lo:900,hi:7000,k:2.2});for(const [f,k] of [[2093,1],[3140,.6],[4186,.42],[5274,.25]])mode(x,.022,f*al(.997,1.003),.16,k*.5)})
  mouler('gerbe19',1.4,.09,2,x=>{souffle(x,0,{a:.006,d:.11,lo:140,hi:3600,k:2.2});for(let i=0;i<120;i++){const q=1.15*al(0,1)**1.6;souffle(x,q,{a:al(.003,.01),d:al(.010,.030),lo:al(700,1500),hi:al(2600,5600),k:al(.3,1.1)*(1-q*.6)})}})
  S19.sons.petales=['ronde19','taille19','gerbe19']}
 const goutte=(f,v=.05,l=1.4)=>{tone(f,f*.999,l,'sine',v);tone(f*2.01,f*2,l*.55,'sine',v*.34);tone(f*3.02,f*3,l*.3,'sine',v*.14)}
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  b:[[0,.60,.12,-.34],[2.30,.60,.12,-.34],[2.80,.70,.50,-.30],[3.20,.60,1.00,-.10],[3.60,.60,1.02,-.06],[3.72,.64,.90,-.36],[3.84,.62,.60,-.54],[4.00,.44,.30,-.58],[4.18,.14,.04,-.54],[4.44,-.10,-.02,-.46],[4.92,-.12,-.02,-.44],[5.18,.38,.22,-.54],[5.44,.66,.36,-.40],[5.98,.66,.36,-.40],[6.07,.66,.342,-.40],[6.5,.66,.36,-.40],[6.8,.66,.36,-.40]],
  a:[[0,-.58,.02,-.18],[2.30,-.58,.02,-.18],[3.20,-.62,.16,-.36],[3.60,-.62,.18,-.38],[3.84,-.72,.10,-.14],[4.44,-.84,.10,.16],[4.92,-.84,.10,.16],[5.44,-.64,.20,-.36],[6.8,-.64,.20,-.36]],
  l:[[0,-1.12,-.30],[2.30,-1.12,-.30],[2.80,-.80,.62],[3.20,.10,1.40],[3.60,.20,1.45],[3.84,.70,.10],[4.18,1.0,-.70],[4.44,1.42,-.40],[4.92,1.42,-.40],[5.18,.12,.24],[5.44,-1.0,1.20],[5.98,-1.0,1.20],[6.07,-1.0,1.17],[6.5,-1.0,1.20],[6.8,-1.0,1.20]],
  c:[[0,-.16,-.04,-.56,.04,.05,0],[2.30,-.16,-.04,-.56,.04,.05,0],[3.20,-.02,-.30,-.30,.26,.10,.01],[3.60,-.01,-.34,-.28,.30,.12,.01],[3.84,-.10,.06,-.16,-.04,.14,0],[4.18,-.20,.26,-.02,-.20,.18,-.01],[4.44,-.24,.30,.10,-.58,.27,-.02],[4.92,-.23,.28,.10,-.56,.26,-.02],[5.44,.04,-.05,.02,.04,.02,.02],[6.8,.03,-.05,.04,.04,.02,.02]],
  s:[[0,-.06,-.04,.08,.06],[2.75,-.12,-.18,.14,.22],[4.38,-.16,.24,.20,-.34],[5.10,-.10,-.04,.12,.04]]}
 const PRISE={spear:1.12},vX=V(),vY=V(),vZ=V(),qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),mA=new T.Matrix4(),un=V(1,1,1)
 const fer=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||.5)*mix(.18,1,s)))
 const perchoir=(p,S)=>{
  if(!p.armed||!p.sword.visible)return p.hands[1].hand.localToWorld(V(0,.17,-.03));const m=p.weapons[p.weapon].children[0],g=m.geometry,L9=allonge9[p.weapon];m.updateWorldMatrix(true,false)
  if(S.perche?.g!==g||S.perche.quand!==S.scene){const Z=g.attributes.position;let y=-9,k=0;for(let i=0;i<Z.count;i++){if(Z.getZ(i)>-L9+.17||Z.getZ(i)<-L9+.03)continue;vX.fromBufferAttribute(Z,i).applyMatrix4(m.matrixWorld);if(vX.y>y){y=vX.y;k=i}}S.perche={g,quand:S.scene,v:V().fromBufferAttribute(Z,k)}}
  return S.perche.v.clone().applyMatrix4(m.matrixWorld)}
 Object.assign(P19,{fer,perchoir,habiller});const DEVANT=P19.DEVANT=[.0,1.12,1.49]
 const LONG=.235,montrer=(S,p9,q9,taille,moitie=0,fil=0,c=P19.vif)=>{const m=O19.vedettes,n=m.count++,g=m.geometry.attributes;m.setMatrixAt(n,mA.compose(p9,q9,vZ.setScalar(taille)));g.coupe.array.set([moitie,S.trait[0],S.trait[1],fil],n*4);g.robe.array.set([c.r,c.g,c.b,.4],n*4)}
 const vedettes=(p,S,X)=>{
  const m=O19.vedettes;m.count=0;const T9=X<Q.monte[0]||X>Q.dernier-1.3?perchoir(p,S):null
  if(X<Q.monte[0]){
   const u=clamp(X/Q.pose),r=1-u,ph=X*4.3+.6,x=X-Q.pose,pend=x>0?Math.exp(-x*4.2)*cos(x*15):0,frisson=etape(Q.vent[0]-.1,Q.vent[0]+.4,X);S.ou=vY.copy(T9);const [dx,,dz]=R9.la(S,.30*cos(ph)*r**.8,.24*sin(ph*.8)*r**.8)
   vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.02*r**1.25-.05*sin(ph*2)*r;eA.set(.95*sin(ph)*min(1,r*2.4)+.42*pend+.10+.16*frisson*sin(X*31),S.h+1.9+X*.9*r,.70*cos(ph*.9)*min(1,r*2.4)+.20*pend+.10*frisson*sin(X*37),'YXZ');montrer(S,S.p19=vY.clone(),S.q19=qA.setFromEuler(eA).clone(),LONG)}
  else if(X<Q.eclate){
   const u=ease((X-Q.monte[0])/(Q.monte[1]-Q.monte[0])),H=V(...R9.la(S,...DEVANT)),cap=S.h+PI+(S.phi19||0),x=X-Q.coupe;eA.set(PI/2-.10+.05*sin(X*1.7),cap,.16+.05*sin(X*2.1),'YXZ');qB.setFromEuler(eA)
   vY.copy(S.p19).lerp(H,u);vY.y+=.34*sin(PI*u)*(1-u)+.012*sin(X*2.3);const w=(1-u)*u*4;eA.set(3.1*w,2.4*w,1.2*w);qA.copy(S.q19).slerp(qB,u).multiply(new T.Quaternion().setFromEuler(eA))
   if(x<0)montrer(S,vY,qA,LONG*mix(1,1.12,u))
   else{
    const e=.115*(1-Math.exp(-x*8))+.13*x,l=.055*(1-Math.exp(-x*7)),[rx,,rz]=R9.la(S,-1,0);for(const f of [1,-1]){const o=vY.clone();o.y+=f*(f>0?e*1.02:e*.92)-.05*x*x;o.x+=(rx-S.x)*l*(f>0?1.25:.65);o.z+=(rz-S.z)*l*(f>0?1.25:.65);{const k=f*.045*(1-Math.exp(-x*16)),[fx,,fz]=R9.la(S,0,1);o.x+=(fx-S.x)*k;o.z+=(fz-S.z)*k}eA.set(-f*.95*(1-Math.exp(-max(0,x-.03)*3.4)),f*.35*(1-Math.exp(-x*3)),f*.30*(1-Math.exp(-x*4)));montrer(S,o,qA.clone().multiply(qB.setFromEuler(eA)),LONG*1.12,f,1.6*Math.exp(-x*4.5))}}}
  if(X>Q.dernier-1.3){
   const x=X-Q.dernier,u=clamp(1+x/1.3),r=1-u,ph=X*3.7+1.2,pend=x>0?Math.exp(-x*4.2)*cos(x*14):0,[dx,,dz]=R9.la(S,.34*cos(ph)*r**.8,.26*sin(ph)*r**.8);vY.copy(T9);vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.25*r**1.15-.05*sin(ph*2)*r
   eA.set(.9*sin(ph)*min(1,r*2.4)+.38*pend+.10,S.h+1.2+X*.7*r,.65*cos(ph*.9)*min(1,r*2.4)+.18*pend,'YXZ');montrer(S,vY,qA.setFromEuler(eA),LONG*1.42,0,0,P19.pale)}
  m.visible=m.count>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.coupe.needsUpdate=m.geometry.attributes.robe.needsUpdate=true}
 P19.pluie=(p,S,x)=>{
  const vu=x!==undefined;for(const m of [O19.nuee,O19.ombre])m.visible=vu;if(!vu)return;if(S.pluie9!==1){S.pluie9=1;habiller(p);u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=1.5;u19.uLueur.value=.05;u19.uPerce.value=.70;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0)}
  const E9=u19.uQui.value;u19.uEclat.value=max(.001,x);E9[0].set(p.x,0,p.z,.56);u19.uHaut.value=S.sol+2.15;u19.uBas.value=1.5;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,1.7)}
 const film19=film([0,{a:GESTE.a[0].slice(1),b:GESTE.b[0].slice(1),l:GESTE.l[0].slice(1),c:{rx:-.12,tx:-.40,bas:.05}}],[Q.T,{}])
 S19.jouer('petales',{T:Q.T,bref:.3,dit:Q.eclate+.34,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.trait=[sin(.62),cos(.62)];S.scene=0;S.p19=V(S.x,S.sol+.4,S.z);S.q19=new T.Quaternion();S.prise0=PRISE[p.weapon]||0;const e=a===p&&typeof escorte==='object'&&escorte.avec?pals.get(a):null;S.bete=e
   u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=u19.uEclat.value=0;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0);for(const m of [O19.nuee,O19.ombre])m.visible=true},
  pas(p,S,X,d){
   const m=p.mise9,u=X-Q.eclate,bruit=(k,o)=>S19.bruit(S,k,o);S.scene=X<Q.monte[0]?0:1;tenir(p,GESTE,X)
   S.prise=S.prise0*etape(2.35,3.05,X)*(1-.30*etape(4.98,5.40,X));const w=p.weapons?.[p.weapon];if(w)w.position.z=S.prise
   if(X>Q.lame&&X<Q.eclate+.10&&p.point&&p.armed){const H=vX.set(...R9.la(S,...DEVANT)).sub(p.hands[1].hand.getWorldPosition(vY)),cap=angleDiff(atan2(-H.x,-H.z),p.h),el=Math.asin(clamp(H.y/H.length(),-1,1)),[de]=piste([[Q.lame,1.36],[Q.lame+.12,.92],[Q.coupe-.04,.17],[Q.coupe,.03],[Q.coupe+.07,-.10],[Q.coupe+.17,-.36],[Q.coupe+.30,-.95],[Q.eclate,-1.0]],X),k=etape(Q.lame,Q.lame+.10,X)*(1-etape(Q.coupe+.20,Q.eclate-.04,X));p.point=[mix(p.point[0],cap,k),mix(p.point[1],el+de,k)]}
   if(m&&X>Q.droit[1]){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait[0]?1:X<Q.eclate?mix(1,.16,etape(...Q.tait,X)):mix(mix(1,.30,etape(.10,.24,u)),1,etape(.62,1.05,u))
   if(p.cape){const v=etape(...Q.vent,X)*(1-etape(...Q.tait,X));parade.souffler(p,u<0?.05+.46*v:1.0*Math.exp(-u*1.7)+.34,u<0?1:-1);p.cime9=[u<0?.22*v*(1+.3*sin(X*9)):.48*Math.exp(-u*2.4)*cos(u*8),(u<0?.12*v:.10*Math.exp(-u))*sin(X*5)]}
   const y=X-Q.coupe-.05;if(p.eyes)p.eyes.visible=y>0;if(p.lids)p.oeil11=y<=0?0:y<.12?2.0*ease(y/.12):1+1.0*Math.exp(-(y-.12)*3.2)
   tribunes.chut=X<Q.eclate?max(.85-.25*etape(Q.large-.2,Q.large+.4,X),etape(Q.tait[0]-.35,Q.tait[0],X)):0;clameur(X<Q.eclate?.10:1.5)
   u19.uRonde.value=RONDE(X);u19.uEclat.value=u>0?ENVOL(u):0
   if(grains.m&&!doux){S.po=(S.po||0)+d*20*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.6),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   if(X<.04&&grains.m&&!doux&&!S.fait.or){S.fait.or=1;for(let i=0;i<34;i++){const h=alea(tau),r=alea(.4,2.4);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.1,1.8),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.14),alea(-.1,.1),alea(.010,.022),alea(2,3.4),0xffe2ae,{dans:-alea(.3,1.5)})}}
   S.une('air',.04,()=>foley(420,760,1.3,.035));S.une('pose',Q.pose,()=>goutte(1568,.060,1.8))
   S.une('vent',Q.vent[0],()=>{foley(300,900,1.2,.12);bruit('ronde19',{g:.55,v:.9})});S.une('vent2',2.25,()=>{foley(500,1500,1.0,.13);bruit('ronde19',{g:.85,v:1.05})});[[1.86,784],[2.12,988],[2.40,1175],[2.70,1480],[2.98,1568]].forEach(([x,f],i)=>S.une('note'+i,x,()=>goutte(f,.030,1.1)))
   S.une('tait',Q.tait[0]+.02,()=>S.son9?.taire(.16));S.une('coeur',3.30,()=>parade.son.coeur(.55))
   S.une('taille',Q.coupe-.05,()=>{S.son9?.rendre();bruit('taille19',{g:2.8,v:.94});foley(4200,1300,.16,.55);rumeur.jouer?.('acier1',{gain:.30,vitesse:1.62,plat:true});tone(2349,2330,.75,'sine',.10);tone(3520,3496,.5,'sine',.06);tone(5274,5230,.3,'sine',.03)})
   S.une('yeux',Q.coupe+.06,()=>{tone(147,294,.42,'sine',.13);tone(587,1175,.40,'sine',.035)})
   S.une('eclate',Q.eclate,()=>{boum(56,.50,.75);boum(112,.24,.30);foley(1900,300,.5,.40);bruit('gerbe19',{g:1.5,v:.95});R9.secoue(1.5);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.();onde(S.x,S.z,3.6,.7);poussiere(S.x,S.z,{n:14,v:3.4,taille:.42,force:.35,haut:.4,rayon:.5});});[784,988,1175,1568].forEach((f,i)=>S.une('gerbe'+i,Q.eclate+.10+.09*i,()=>goutte(f,.038,1.6)))
   S.une('essuie',5.10,()=>{foley(2300,480,.24,.18);tone(1320,1296,.6,'sine',.030)});S.une('dernier',Q.dernier,()=>{goutte(1568,.055,1.8);if(grains.m&&!doux){const q=perchoir(p,S);for(let i=0;i<9;i++){const h=alea(tau),k=alea(.12,.5);grains.jette(4,q.x,q.y+.03,q.z,sin(h)*k,alea(.05,.5),cos(h)*k,alea(.018,.034),alea(.4,.9),0xfff0d0)}}})
  },
  vue:(()=>{
   const pointe=S=>{const q=S.p19,x=q.x-S.x,z=q.z-S.z,s=sin(S.h),c=cos(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]},E=Q.eclate
   const v=R9.vues(
    [Q.large,(u,X,p,S)=>{const [s,f,y]=pointe(S),k=ease(u);return {de:[s-mix(1.02,.80,k),f+mix(.84,.74,k),mix(y,y+.02,k)+mix(.10,.16,k)],a:[s+.02,f,y+mix(.02,.05,k)],large:.25,f:mix(31,28,k)}}],
    [Q.coupe-.16,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.large,1.20,5.85,.24,-.05,0,1.14,38],[2.20,.86,5.25,.32,-.04,0,1.16,38],[2.88,.48,4.50,.62,-.02,.04,1.30,38],[3.44,-.03,2.36,1.49,0,.26,1.50,33],[Q.coupe-.16,-.02,2.28,1.53,0,.30,1.505,33]],X);return {de:[s,f,y],a:[as,af,ay],large:.32,f:o}}],
    [E,u=>({de:[mix(-.02,-.05,u),mix(2.24,2.04,ease(u)),mix(1.53,1.50,u)],a:[0,.30,mix(1.50,1.475,u)],large:.32,f:33})],
    [Q.T,(u,X)=>{const x=X-E;return {phi:mix(-.52,-.20,etape(.1,1.7,x)),D:mix(3.1,5.5,ease(x/.19))-mix(0,.75,etape(.45,1.8,x)),y:mix(.34,.74,etape(.3,1.6,x)),vise:mix(1.55,1.34,etape(.4,1.5,x)),f:mix(48,40,etape(.4,1.7,x))}}])
   return (p,S,X,U)=>{
    if(X<Q.large)vedettes(p,S,X)
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-E;S.phi19=X>2.5?clamp(atan2(q.p[0]-S.x,q.p[2]-S.z)-S.h-PI,-9,9):0;S.phi19=angleDiff(S.phi19,0)*.6;camera.position.set(...q.p);vedettes(p,S,X)
    const E9=u19.uQui.value;E9[0].set(p.x,0,p.z,X<Q.eclate?.30:.58);u19.uHaut.value=S.sol+2.15;u19.uBas.value=X<Q.large||x>0?1.5:0;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}else E9[1].w=0;const b9=S.bete;if(b9?.g.visible)E9[2].set(b9.x,b9.y+.32,b9.z,.40);else E9[2].w=0;fer(p,S,1,vX);E9[3].set(vX.x,vX.y+.06,vX.z,.80*etape(Q.droit[1]-.3,Q.dernier-.3,X))
    p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,x<0?.95*etape(2.3,3.1,X):mix(1.0,1.75,etape(.35,1.1,x)))
    const k=etape(Q.large-.1,Q.tait[0],X)*(x<0?1:0),y9=etape(Q.coupe,Q.coupe+.10,X),fend=x<0?etape(Q.coupe-.10,Q.coupe-.03,X)*(1-etape(Q.coupe+.06,Q.coupe+.26,X)):0;R9.lune(.80*k,x<0?mix(1,.24,k):mix(1.08,1,etape(.05,.9,x)));u19.uLueur.value=x<0?mix(.05,.24,k):mix(.26,.04,etape(0,.8,x));u19.uPerce.value=.70
    if(x<0)R9.eclaire(p,S,0,0xffe6c4,.10*etape(2.4,3.3,X)+.16*y9+.55*fend,mix(.95,-.05,fend),mix(.95,1.62,fend),mix(1.15,1.74,fend),2.4);else R9.eclaire(p,S,0,0xffd9a0,1.1*Math.exp(-x*2.2),.5,1.5,1.9,5)
    R9.eclaire(p,S,1,0xffb978,x<0?8*k:3*Math.exp(-x*2),-1.1,-1.7,2.5,6.5)
    S.flou19=X<Q.large?1:x<0?mix(.40,1,etape(2.2,3.3,X)):mix(.26,.44,etape(.4,1.6,x));S.point19=X<Q.large?[S.p19.x,S.p19.y,S.p19.z]:null;S.rais19=X<Q.large?.8:x<0?.9:1;S.brume19=.14
    S19.ruban.force=.30;S19.ruban.vie=.20;S19.ruban.teinte.copy(P19.pale);if(p.armed&&X>Q.lame+.02&&X<E-.10)S19.ruban.suivre(X,X<Q.coupe+.24?fer(p,S,.55,vX):null,X<Q.coupe+.24?fer(p,S,1,vZ):null);else S19.ruban.vide()
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(O19)for(const m of [O19.nuee,O19.ombre,O19.vedettes])m.visible=false;O19.vedettes.count=0}
 },'Un pétale se pose sur ton arme. Tu le tranches, et mille autres pleuvent.')
}
//@@ banniere.js
'use strict'
const banniere19={}
if(plateau19.pret){
 const B19=banniere19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=B19.Q={T:6.8,main:1.24,leve:[1.40,2.00],terre:2.30,plante:2.40,pres:2.76,delie:2.86,devide:[2.90,3.56],tait:3.46,claque:3.76,recule:[4.18,4.98],fanions:[4.40,5.16],lache:5.04,tire:5.27,droit:5.52}
 const HAMPE=3.26,BAS=1.76,HAUT=1.26,LONG=2.0,QUEUE=.36,RAYON=.036,EPAIS=.012,GRIP=1.06,TENUE=1.28,FICHE=.17
 let O19=null
 const tailler=()=>{const M=new Mason(),bois=0x5e3a22,or=0xf0b848,cuir=0x4a2318
  M.lathe(0,0,0,[[0,0],[.010,.03],[.026,.13],[.037,.17],[.040,.19]],0x8f98a6,0,16);M.lathe(0,0,0,[[.046,.17],[.052,.19],[.046,.22],[.040,.235]],or,0,18)
  M.lathe(0,0,0,[[.034,.22],[.036,.8],[.034,1.7],[.031,HAMPE]],bois,3,16)
  M.lathe(0,0,0,[[.0385,.92],[.0395,1.0],[.0395,1.40],[.0385,1.48]],cuir,0,18);{const P=[],n=96;for(let i=0;i<=n;i++){const h=i/n*tau*9;P.push([.0405*sin(h),.93+.54*i/n,.0405*cos(h)])}M.strand(P,P.map(()=>.0048),0x7a4028,0,5)}
  for(const [y,k] of [[.90,1],[1.50,1],[BAS-.05,1.15],[BAS+HAUT+.05,1.15]])M.lathe(0,y,0,[[.034,-.032],[.044*k,-.026],[.050*k,-.010],[.050*k,.010],[.044*k,.026],[.034,.032]],or,0,20)
  for(const [y0,y1,t9] of [[.25,.86,3],[1.54,BAS-.10,1]]){const P=[],n=t9*18;for(let i=0;i<=n;i++){const h=i/n*tau*t9;P.push([.0355*sin(h),y0+(y1-y0)*i/n,.0355*cos(h)])}M.strand(P,P.map(()=>.0042),0xd99a34,0,5)}
  M.lathe(0,HAMPE,0,[[.030,-.04],[.050,-.02],[.058,.01],[.046,.04],[.026,.06]],or,0,20);M.ball(0,HAMPE+.095,0,.050,.044,.050,or,0,16);M.lathe(0,HAMPE+.12,0,[[.024,0],[.030,.015],[.022,.04]],or,0,16);M.at(0,HAMPE+.14,0,PI/4,()=>M.lathe(0,0,0,[[.012,0],[.034,.03],[.062,.12],[.046,.21],[0,.34]],0xffd27a,0,4))
  for(const f of [-1,1])M.strand([...Array(9)].map((_,i)=>{const a=i/8*4.3;return [f*(.030+.052*sin(a)*(1-i*.035)),HAMPE+.13+.050*(1-cos(a))*(1-i*.04),0]}),[...Array(9)].map((_,i)=>.013*(1-i*.07)),or,0,7)
  for(const [x,z,l] of [[-.05,-.030,.62],[-.045,.034,.78]]){
   const y=BAS+HAUT+.12,n=Math.round(l*92),C=u=>[x-.10*sin(u*2.6),y-l*u,z*(1+.7*u)],[ex,ey,ez]=C(1);for(const f of [0,PI]){const P=[];for(let i=0;i<=n;i++){const [px,py,pz]=C(i/n),h=f+i/n*tau*l/.078;P.push([px+.0054*cos(h),py,pz+.0054*sin(h)])}M.strand(P,P.map(()=>.0060),0xe5ac3e,0,5)}
   M.lathe(ex,ey,ez,[[.007,.012],[.016,.004],[.0205,-.012],[.017,-.026],[.0115,-.032],[.0150,-.038]],0xf0b848,0,12);M.lathe(ex,ey,ez,[[.0118,-.033],[.018,-.070],[.0185,-.132]],0x8a5a1c,0,9);for(let i=0;i<11;i++){const h=i/11*tau,c=cos(h),q=sin(h),k=.004*sin(i*7.1);M.strand([[ex+.0125*c,ey-.034,ez+.0125*q],[ex+.0205*c,ey-.066,ez+.0205*q],[ex+.0225*c,ey-.138+k,ez+.0225*q]],[.0044,.0056,.0050],i%2?0xe5ac3e:0xd39a30,0,4)}}
  return M}
 const u19=B19.u={uToile:{value:null},uFilets:{value:null},uFil:{value:LONG},uSens:{value:new T.Vector2(1,0)},uChute:{value:1},uVent:{value:0},uGonfle:{value:0},uClaque:{value:-1},uHeure:{value:0},uLacs:{value:-1},uOr:{value:new T.Color(0xffcb53)},uPerce:{value:.5},uLueur:{value:.03}}
 const DRAP=`attribute vec4 lien;uniform float uFil,uChute,uVent,uGonfle,uClaque,uHeure,uLacs;uniform vec2 uSens;varying vec2 vOu;varying float vLien;
  const float L19=${LONG.toFixed(3)},H19=${HAUT.toFixed(3)},R19=${RAYON.toFixed(4)},E19=${EPAIS.toFixed(4)};
  float rayon19(float a){return sqrt(R19*R19+a*E19*.31831);}
  vec3 drap19(vec2 q){float a=q.x*L19,m=min(a,uFil),r=rayon19(m),th=6.28319/E19*(r-rayon19(uFil)),y=q.y*H19;vec2 d=uSens,n=vec2(-d.y,d.x),p=r*(-n*cos(th)+d*sin(th));float b=a-m;
   if(b>0.){float w=b/L19,A=uVent*pow(w,.85),o=uHeure;
    // Elle vole : des ondes qui filent vers le bout, un ventre, et le fouet quand elle claque.
    float z=A*(.215*sin(4.5*b-o*5.2+.9*y)+.085*sin(9.3*b-o*8.6-1.8*y+.7)+.022*sin(17.*b-o*13.+3.3*y))+uGonfle*b*(1.-.50*w)*sin(2.5*q.y+.3)*.34,yy=y-.05*w*w-A*.05*sin(4.5*b-o*5.2+1.2),x=b*(1.-.080*uVent*w-.05*uGonfle);
    if(uClaque>=0.){float c=uClaque,g=(b-7.6*c)/.30;z+=.36*exp(-g*g-c*1.4)*(.75+.25*cos(3.*y));z+=.17*exp(-c*2.3)*w*w*sin(c*30.-b*5.5+1.4*y);yy+=.05*exp(-c*2.6)*w*sin(c*24.-b*4.);}
    // Elle pend. Tout tombe du coin d'en haut : chaque fil garde sa distance à ce coin, l'éventail se referme et l'étoffe de trop fait des plis qui en rayonnent. Le long du bois, rien ne bouge ; le bas quitte la hampe à plat, puis s'arrondit.
    if(uChute>0.){float t9=(1.-q.y)*H19,ro=length(vec2(b,t9)),al=atan(b,t9+1e-4),r9=smoothstep(0.,.42,al),k=uChute,ph=al*9.2+ro*1.5+.35*sin(ro*3.7+al*2.+o*.5),be=al*(.235+.012*sin(o*.9))+.030*sin(ph+1.5)*r9;
     z=mix(z,ro*r9*(.098*sin(ph)+.026*sin(ph*2.2+1.+ro*2.))+.020*sin(o*1.1+ro)*w,k);yy=mix(yy,H19-ro*cos(be),k);x=mix(x,ro*sin(be),k);}
    p+=d*x+n*z;y=yy;}
   return vec3(p.x,y,p.y);}
  vec3 lacs19(out vec3 nn){float r=rayon19(L19)+lien.y,f=lien.x,t=max(0.,uLacs),k=floor(lien.w)-1.5;vec2 e=vec2(cos(f),sin(f));r*=(1.+t*(2.0+k))*(1.-smoothstep(.16,.34,t));vec2 n=vec2(-uSens.y,uSens.x);vec3 p=vec3(e*r,lien.z).xzy;p.y+=t*(.7+.5*k)-6.5*t*t+.22*t*sin(f*2.+t*20.);p.xz-=n*(2.2*t);p.xz-=uSens*(.9*t*(1.+.5*k));
   nn=vec3(e.x*position.x-e.y*position.y,position.z,e.y*position.x+e.x*position.y);return p;}
  vec3 place19(out vec3 nn){vOu=position.xy;vLien=lien.w;if(lien.w>.5)return lacs19(nn);const float h=.004;vec2 q=position.xy;vec3 dx=drap19(q+vec2(h,0.))-drap19(q-vec2(h,0.)),dy=drap19(q+vec2(0.,h))-drap19(q-vec2(0.,h));nn=normalize(cross(dx,dy)+1e-7);return drap19(q);}`
 const COUPE=`varying vec2 vOu;varying float vLien;float bord19=0.;
  float net19(){if(vLien>.5)return 1.;float fin=${LONG.toFixed(3)}-${QUEUE.toFixed(3)}*(1.-abs(2.*vOu.y-1.));bord19=(fin-vOu.x*${LONG.toFixed(3)})*.87;return bord19;}`
 const matiere=()=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:20,side:T.DoubleSide});m.alphaToCoverage=true;m.customProgramCacheKey=()=>'banniere19'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u19)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DRAP).replace('#include <beginnormal_vertex>','vec3 objectNormal;vec3 lieu19=place19(objectNormal);').replace('#include <begin_vertex>','vec3 transformed=lieu19;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${COUPE}
    uniform sampler2D uToile,uFilets;uniform vec3 uOr;uniform float uPerce,uLueur;float orF=0.,ombreF=0.,reliefF=0.,franF=0.,alpha19=1.;
    float hB(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    float nB(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hB(i),hB(i+vec2(1,0)),f.x),mix(hB(i+vec2(0,1)),hB(i+vec2(1,1)),f.x),f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {float d=net19(),e=max(fwidth(d),1e-4);if(vLien<.5){alpha19=clamp(d/e+.5,0.,1.);vec2 q=vec2(1.-vOu.x,vOu.y);vec4 k=texture2D(uToile,q),f=texture2D(uFilets,q);orF=f.r;reliefF=f.b;vec2 fil=vOu*vec2(${LONG.toFixed(3)},${HAUT.toFixed(3)});
      // La frange : des fils serrés, au-delà du galon.
      franF=smoothstep(.052,.046,d);float s=vOu.y*${HAUT.toFixed(3)}/.0105,pas=fwidth(s),brin=.5+.5*sin(s*6.28319+1.5*sin(floor(s)*7.));if(franF>.5){alpha19*=mix(smoothstep(.10,.42,brin+(.03-d)*3.),.8,clamp(pas*1.4-.5,0.,1.));k.rgb=uOr*(.50+.55*brin)*(.72+6.*d);orF=.8;reliefF=brin;}
      if(alpha19<.02)discard;float pas2=length(fwidth(fil)),loupe=clamp(1.5-pas2*420.,0.,1.),trame=.5+.5*sin(fil.x*2300.)*sin(fil.y*2300.);diffuseColor.rgb=k.rgb*(1.-.14*loupe*trame*(1.-orF))*(.95+.10*nB(fil*7.));}
     else{orF=.8;diffuseColor.rgb=uOr*mix(.92,.30,min(1.,fract(vLien)*2.));}}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(vLien<.5){vec2 q=vOu*vec2(${LONG.toFixed(3)},${HAUT.toFixed(3)});float pas=length(fwidth(q)),h=reliefF*.0042*orF+.00035*nB(q*34.)*(1.-orF)+.0004*nB(q*vec2(330.,210.))*clamp(1.5-pas*380.,0.,1.);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);vec2 dh=vec2(dFdx(h),dFdy(h));normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
    .replace('#include <specularmap_fragment>','float specularStrength=.07+.55*orF*orF;')
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){float dos=max(0.,-dot(normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[i].color*dos*uPerce*(1.-.72*orF)*(1.-.4*vLien);}
    #endif`)
    .replace('#include <opaque_fragment>',`{float nv=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);vec3 li=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));outgoingLight*=mix(1.,.40+.66*nv,1.-.35*orF);outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.24)*li*pow(1.-nv,2.6)*.55*(1.-orF)+diffuseColor.rgb*uLueur;}
    #include <opaque_fragment>\ngl_FragColor.a=alpha19;`)}
  return m}
 const sombre=()=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.customProgramCacheKey=()=>'banniere19-ombre';d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DRAP).replace('#include <begin_vertex>','vec3 sans19;vec3 transformed=place19(sans19);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+COUPE).replace('void main() {','void main() {\nif(net19()<0.)discard;')};return d}
 const nappe=()=>{
  const NX=120,NY=20,P=[],K=[],I=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){P.push(i/NX,j/NY,0);K.push(0,0,0,0);if(i<NX&&j<NY){const q=j*(NX+1)+i;I.push(q,q+1,q+NX+1,q+1,q+NX+2,q+NX+1)}}
  const RT=.112,CORDE=[],ROND=[],JUPE=[];for(let j=0;j<=12;j++){const h=j/12*tau,c=cos(h),q=sin(h),r=.50*abs(c)+sqrt(.3844-.25*q*q),n=atan2(r*q,abs(c)<.02?0:r*c-.50*Math.sign(c));CORDE.push([r,h,n,.47*(1-abs(c))**1.5]);ROND.push([1,h,h,0])}
  for(let i=0;i<11;i++)for(const [e,r,n,o] of [[-1,.82,-1.15,.45],[-.38,1,-.35,0],[.38,1,.35,0],[1,.82,1.15,.45]]){const h=(i+.5+e/2)/11*tau;JUPE.push([r,h,(i+.5)/11*tau+n,o,sin(i*7.1)])}
  const cordon=(n,S9,id,ou,R9,tours=0,dent=0)=>{const de=P.length/3,m=S9.length-1;for(let i=0;i<=n;i++){const u=i/n,[f,o,y,k=1]=ou(u),A=ou(min(1,u+.004)),B9=ou(max(0,u-.004)),dt=(A[0]-B9[0])*RT,dy=A[2]-B9[2],L=hypot(dt,dy)||1,tx=dt/L,ty=dy/L,tord=tours*u*tau,file=tours*tau*R9*k/(abs(L)/(min(1,u+.004)-max(0,u-.004)))
    for(let j=0;j<=m;j++){const [r,h,nn,ao,d=0]=S9[j],a9=h+tord,b9=nn+tord,c=R9*k*r*cos(a9),q=R9*k*r*sin(a9),av=S9[(j-1+m)%m],ap=S9[(j+1)%m],al=tours?clamp((ap[0]-av[0])/(2*tau/m)*file,-1.2,1.2)*cos(nn-h):0,l=1/hypot(1,al)
     P.push(cos(b9)*l,(tx*al-ty*sin(b9))*l,(ty*al+tx*sin(b9))*l);K.push(f-ty*q/RT,o+c,y+tx*q+dent*d*u*u,id+ao);if(i<n&&j<m){const q9=de+i*(m+1)+j;I.push(q9,q9+1,q9+m+1,q9+1,q9+m+2,q9+m+1)}}}}
  ;[.20,.79].forEach((v,c)=>{const y=v*HAUT,id=c+1
   for(const e of [-1,1])cordon(62,CORDE,id,u=>[-PI/2+u*tau,.0135+.0026*sin(2*u*tau+c+e),y+e*.0142+.0075*sin(u*tau+.4+c*1.3)+.0022*sin(3*u*tau+e*1.1)],.0118,8)
   cordon(34,CORDE,id,u=>{const h=u*2.2*tau+.6;return [-PI/2+.30*(u-.5),.0120+.0225*cos(h),y+.0350*sin(h)]},.0098,5)
   for(const f of [-1,1]){const l=.165+.035*f,q=u=>[-PI/2+f*(.05+.27*(1-(1-u)**2.6)),.018+.012*sin(PI*u),y-.026-l*(.35*u+.65*u*u)],[ef,eo,ey]=q(1);cordon(16,CORDE,id,q,.0084,3)
    cordon(8,ROND,id,u=>[ef,eo,ey+.006-.040*u,[.7,1.25,1.72,1.95,1.95,1.72,1.35,1.12,1.25][Math.round(u*8)]],.0100);cordon(5,JUPE,id,u=>[ef,eo,ey-.032-.074*u,[1.18,1.62,1.92,2.08,2.14,2.12][Math.round(u*5)]],.0102,0,.007)}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('lien',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const NAPPE=120*20*6
 const PM=640,W19=LONG*PM,H19=Math.round(HAUT*PM),capeDe=p=>(p===a?myLook():p.look)?.cape||(p===a?'azur':''),blasonDe=p=>(p===a?myLook():p.look)?.blason||'croix'
 function* peindre(C,F,k,camp,art){
  const w=wares.cape.items[k]||{main:camp,hem:gold},B=w.bord||bordures[k]||bordures.azur,G=galons[B.g]||galons.entrelacs,second=w.second??w.main,pale=luisance9(w.main)>.6,fil=B.fil??w.hem??gold,drapU=pale?fondre(w.main,0x9a8c80,.30):w.main,H=H19,W=W19,q=QUEUE*PM,xe=W*.545,ye=H/2
  const encres={fil,clair:fondre(fil,0xffffff,.55),ombre:fondre(B.fond??w.main,0x120a10,.68),fond:B.fond??fondre(w.main,pale?0x3a2a20:0x080a18,pale?.62:.5),joyau:second!==w.main?second:fondre(w.main,0xffffff,.3),bord:fondre(fil,0x5a3410,.12)},dor=new Set(['fil','clair','bord'])
  const deux=f=>{f(C,(e,h=.3)=>{C.fillStyle=C.strokeStyle=pleine(encres[e]??e)});F.save();F.scale(.5,.5);f(F,(e,h=.3)=>{F.fillStyle=F.strokeStyle=`rgb(${dor.has(e)?235:0},0,${Math.round(h*255)})`});F.restore()}
  const contour=g=>{g.beginPath();g.moveTo(W,0);g.lineTo(0,0);g.lineTo(q,ye);g.lineTo(0,H);g.lineTo(W,H);g.closePath()}
  for(const g of [C,F]){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  deux((g,d)=>{d(drapU);g.fillRect(0,0,W,H)});yield
  if(second!==w.main)deux((g,d)=>{const m=w.motif;d(luisance9(second)>.72?fondre(second,0x9a8c80,.22):second,.34);if(m==='parti')g.fillRect(0,ye,W,ye);else if(m==='raies')for(const i of [0,2,4])g.fillRect(0,H*(i+.5)/5.5,W,H/5.5);else if(m==='damier'){const n=H/4;for(let i=0;i*n<W;i++)for(let j=0;j<4;j++)if((i+j)%2)g.fillRect(W-(i+1)*n,j*n,n,n)}
   else if(m==='pointe'){for(const [x0,x1] of [[W*.02,W*.16],[W*.20,W*.23],[W*.86,W*1.3]]){g.beginPath();g.moveTo(x0,0);g.lineTo(x0+W*.16,ye);g.lineTo(x0,H);g.lineTo(x1,H);g.lineTo(x1+W*.16,ye);g.lineTo(x1,0);g.fill()}}
   else if(m==='rayons'){for(let i=0;i<16;i++){const a9=i*tau/16,b9=a9+PI/16;g.beginPath();g.moveTo(xe,ye);g.lineTo(xe+cos(a9)*2*W,ye+sin(a9)*2*W);g.lineTo(xe+cos(b9)*2*W,ye+sin(b9)*2*W);g.fill()}}
   else if(m==='losange'){const n=H/5;g.save();g.translate(W,0);for(let i=0;i<14;i++)for(let j=0;j<=5;j++){g.beginPath();g.moveTo(-i*n-n/2,j*n);g.lineTo(-i*n,j*n-n/2);g.lineTo(-i*n+n/2,j*n);g.lineTo(-i*n,j*n+n/2);g.fill()}g.restore()}
   else if(m==='semis'){for(let i=0;i<13;i++)for(let j=0;j<7;j++){const x=W-40-i*102-(j%2)*51,y=36+j*(H-72)/6;if(hypot(x-xe,y-ye)>330){etoile9(g,x,y,17,7,5);g.fill()}}}
   else g.fillRect(0,ye,W,ye)});yield
  deux((g,d)=>{const n=84;d(fondre(w.main,pale?0x5a4a3a:0xffffff,pale?.10:.13),.62);if(g===C)g.globalAlpha=.55;for(let i=0;i*n<W+n;i++)for(let j=0;j*n<H+n;j++)for(const o of [0,.5]){const x=(i+o)*n,y=(j+o)*n;for(let e=0;e<4;e++){g.save();g.translate(x,y);g.rotate(e*PI/2);g.beginPath();g.ellipse(0,-n*.20,n*.075,n*.15,0,0,tau);g.fill();g.restore()}g.beginPath();g.arc(x,y,n*.045,0,tau);g.fill()}g.globalAlpha=1});yield
  const e=.074*PM,bande=(x0,y0,x1,y1,dedans=0)=>deux((g,d)=>{const l=hypot(x1-x0,y1-y0),n=max(1,Math.round(l/(G.pas*e*.42)));g.save();contour(g);g.clip();g.translate(x0,y0);g.rotate(atan2(y1-y0,x1-x0));if(dedans){d(drapU);g.fillRect(-e,-2,l+2*e,dedans+4);g.translate(0,dedans)}d('fond',.12);g.fillRect(-e,-2,l+2*e,e+2);for(let i=-1;i<=n;i++){g.save();g.translate((i+.5)*l/n,e*.5);g.scale(l/n/G.pas,e*.40);G.trace(g,d);g.restore()}
   d('bord',.75);g.fillRect(-e,0,l+2*e,e*.09);g.fillRect(-e,e*.91,l+2*e,e*.09);d('clair',1);g.fillRect(-e,e*.03,l+2*e,2);g.fillRect(-e,e*.94,l+2*e,2);d('fil',.7);g.fillRect(-e,e*1.12,l+2*e,3);g.restore()})
  bande(W,H,0,H);yield;bande(0,0,W,0);yield;{const f=.050*PM;bande(q,ye,0,0,f);bande(0,H,q,ye,f);yield;deux((g,d)=>{const x=q+f*1.15+e*.55;d('fond',.12);g.beginPath();g.moveTo(x-e*1.05,ye);g.lineTo(x,ye-e*.95);g.lineTo(x+e*1.05,ye);g.lineTo(x,ye+e*.95);g.fill();d('fil',.9);g.beginPath();g.moveTo(x-e*.8,ye);g.lineTo(x,ye-e*.72);g.lineTo(x+e*.8,ye);g.lineTo(x,ye+e*.72);g.fill();d('joyau',.95);g.beginPath();g.moveTo(x-e*.5,ye);g.lineTo(x,ye-e*.45);g.lineTo(x+e*.5,ye);g.lineTo(x,ye+e*.45);g.fill();perle9(g,d,x,ye,e*.16)})}yield;bande(W,0,W,H);yield
  deux((g,d)=>{for(const [x,y] of [[W-e*.5,e*.5],[W-e*.5,H-e*.5]]){d('fond',.12);g.fillRect(x-e*.5,y-e*.5,e,e);d('fil',.9);g.save();g.translate(x,y);g.rotate(PI/4);g.fillRect(-e*.27,-e*.27,e*.54,e*.54);g.restore();perle9(g,d,x,y,e*.15)}});yield
  const R0=.455*PM,m0=.352*PM
  deux((g,d)=>{if(g===C){d(encres.ombre);g.globalAlpha=.20;g.beginPath();g.arc(xe,ye+5,R0+26,0,tau);g.fill();g.globalAlpha=1}d('fond',.10);if(g===C)g.globalAlpha=.42;g.beginPath();g.arc(xe,ye,R0-26,0,tau);g.fill();g.globalAlpha=1;for(const [r,l] of [[R0-26,5],[R0+27,4]]){d('ombre',.2);g.lineWidth=l+5;g.beginPath();g.arc(xe,ye+2,r,0,tau);g.stroke();d('fil',.85);g.lineWidth=l;g.beginPath();g.arc(xe,ye,r,0,tau);g.stroke()}});yield
  deux((g,d)=>{const n=28;for(const f of [-1,1])for(let i=0;i<n/2;i++){const a9=PI/2+f*(.17+i*(PI-.30)/(n/2)),x=xe+R0*cos(a9),y=ye+R0*sin(a9);for(const s of [-1,1]){g.save();g.translate(x,y);g.rotate(a9+f*PI/2+s*f*.50);for(const [en,kk,h] of [['ombre',1.22,.3],['fil',1,.8],['clair',.42,1]]){d(en,h);g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(18*kk,-15*kk,47*kk,0);g.quadraticCurveTo(18*kk,15*kk,-4,0);g.fill()}g.restore()}perle9(g,d,xe+(R0+s9(i))*cos(a9+f*.05),ye+(R0+s9(i))*sin(a9+f*.05),4.6)}
   perle9(g,d,xe,ye+R0,11);perle9(g,d,xe,ye-R0,9)});yield
  const im=art.dessin?yield* armorial12.broder(art,Math.round(m0*2*armorial12.marge),{drap:B.fond??w.main}):null
  if(im){const c=m0*2*armorial12.marge;C.save();C.shadowColor='rgba(0,0,0,.55)';C.shadowBlur=16;C.shadowOffsetY=6;C.drawImage(im,xe-c/2,ye-c/2,c,c);C.restore();yield;const t9=document.createElement('canvas');t9.width=t9.height=Math.round(c/2);const g=t9.getContext('2d');g.drawImage(im,0,0,t9.width,t9.height);g.globalCompositeOperation='source-in';g.fillStyle='rgb(48,0,215)';g.fillRect(0,0,t9.width,t9.height);F.drawImage(t9,(xe-c/2)/2,(ye-c/2)/2)}
 }
 const s9=i=>i%2?17:-17
 const tiroirs=new Map(),toile=(w,h,couleur)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=new T.CanvasTexture(c);q.anisotropy=8;if(couleur)q.colorSpace=T.SRGBColorSpace;return [c,q]}
 const avancer=p=>{const cle=p===a?'a':'b',o=tiroirs.get(cle)??tiroirs.set(cle,{C:toile(W19,H19,true),F:toile(W19/2,Math.round(H19/2))}).get(cle),k=capeDe(p),n=blasonDe(p),nom=k+'|'+n+'|'+(blasons[n]?.art.clef||'')+'|'+(k?'':p.team);if(o.nom===nom)return false
  if(o.cours!==nom){o.cours=nom;o.g=peindre(o.C[0].getContext('2d'),o.F[0].getContext('2d'),k,p.team,(blasons[n]||blasons.croix).art)}
  if(o.g.next().done){o.nom=nom;o.g=null;for(const q of [o.C[1],o.F[1]]){q.needsUpdate=true;R.initTexture?.(q)}}return true}
 S19.appret.banniere=avancer
 const habiller=p=>{while(avancer(p));const o=tiroirs.get(p===a?'a':'b'),k=capeDe(p),w=wares.cape.items[k]||{main:p.team,hem:gold};u19.uToile.value=o.C[1];u19.uFilets.value=o.F[1];u19.uOr.value.setHex((w.bord||bordures[k])?.fil??w.hem??gold);u19.uOr.value.lerp(new T.Color(0xffc850),.25)
  const c=h=>new T.Color(h),f=fan19;f.uUn.value.copy(c(w.main));f.uDeux.value.copy(c(w.second??w.hem??gold));f.uTrois.value.copy(c(w.hem??gold));for(const q of [f.uUn,f.uDeux])if(max(q.value.r,q.value.g,q.value.b)<.12)q.value.lerp(c(0xffffff),.08).multiplyScalar(1.6)}
 const fan19=B19.fanions={uUn:{value:new T.Color(1,1,1)},uDeux:{value:new T.Color(1,1,1)},uTrois:{value:new T.Color(1,1,1)},uHeure:u19.uHeure,uLeve:{value:0},uVers:{value:new T.Vector2(1,0)}}
 const fanionner=()=>{
  const {rang,haut,estPassage}=tribunes.outils,r=dice(319),lieu=[],humeur=[],P=[],K=[],I=[],PAS=tribunes.pas,portail=i=>i%10===2,loge=i=>i>=16&&i<=18
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){const h=i*tau/3;P.push(.016*cos(h),j,.016*sin(h));K.push(0)}for(let i=0;i<3;i++){const q=(i+1)%3;I.push(i,q,i+3,q,q+3,i+3)}
  const N=7,de=P.length/3;for(let i=0;i<=N;i++)for(const s of [-1,1]){P.push(i/N,s*(1-i/N),0);K.push(1);if(i<N&&s<0){const q=de+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}
  for(let i=12;i<=32;i++){if(portail(i)||loge(i)||estPassage(i))continue;for(let k=0;k<4;k++)for(let n=0;n<5;n++){if(r()<.16)continue;const h=(i-.5+(n+.15+.7*r())/5)*PAS,q=rang(k)+.50+.28*r();lieu.push(q*sin(h),haut(k)+.1,q*cos(h),r());humeur.push(clamp(abs(i-22)/10)*.62+.10*r()+k*.035,1.50+.42*r()+.05*k,r(),.62+.24*r())}}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('genre',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.setAttribute('lieu',new T.InstancedBufferAttribute(new Float32Array(lieu),4));g.setAttribute('humeur',new T.InstancedBufferAttribute(new Float32Array(humeur),4));g.instanceCount=lieu.length/4
  const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'fanions19';m.onBeforeCompile=s=>{Object.assign(s.uniforms,fan19)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute float genre;attribute vec4 lieu,humeur;uniform vec3 uUn,uDeux,uTrois;uniform float uHeure,uLeve;uniform vec2 uVers;varying vec3 vTeinte19;
    vec3 fanion19(out vec3 nn){float k=clamp((uLeve-humeur.x)/.30,0.,1.),e=k*k*(3.-2.*k)+.16*sin(k*3.14159)*k,o=uHeure*(3.1+humeur.z)+lieu.w*40.,H=humeur.y,l=humeur.w;vec3 d=vec3(uVers.x,0.,uVers.y),n=vec3(-uVers.y,0.,uVers.x);vec3 p;
     if(genre<.5){p=vec3(position.x,position.y*(H+.34)-.34,position.z);nn=normalize(vec3(position.x,0.,position.z));}else{float b=position.x*l,z=position.x*.095*sin(b*11.-o*3.2)+position.x*position.x*.03*sin(o*1.7);p=vec3(0.,H-.20+position.y*.195-.07*position.x*position.x,0.)+d*b+n*z;nn=n+d*.60*cos(b*11.-o*3.2);nn=normalize(nn);}
     float a=.14*sin(o)+.05*sin(o*2.3);p.xz+=d.xz*a*p.y;p.y+=mix(-1.25,.07*sin(o*2.)*step(.98,k),e);return p*step(.001,k)+lieu.xyz;}`)
    .replace('#include <beginnormal_vertex>','vec3 objectNormal;vec3 lieu19=fanion19(objectNormal);').replace('#include <begin_vertex>','vec3 transformed=lieu19;vTeinte19=genre<.5?vec3(.30,.17,.09):humeur.z<.62?mix(uUn,uTrois,smoothstep(.42,.40,position.x)*step(.24,position.x)):humeur.z<.88?uDeux:mix(uTrois,uUn,step(.5,position.x));')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTeinte19;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vTeinte19;')}
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;return o}
 const mot19=B19.mottes={uChoc:{value:-1},uPied:{value:V()}},MOTTES=150
 const emietter=()=>{
  const r=dice(733),b9=new T.OctahedronGeometry(1,0),g=new T.InstancedBufferGeometry(),E9=[],F9=[];g.setAttribute('position',b9.attributes.position);g.setAttribute('normal',b9.attributes.normal);if(b9.index)g.setIndex(b9.index)
  for(let i=0;i<MOTTES;i++){const h=r()*tau,k=r(),haute=i%3===0,v=haute?.30+1.2*k:1.3+3.0*k;E9.push(v*sin(h),haute?2.6+2.8*r():.9+2.2*r(),v*cos(h),haute?.012+.020*r():.012+.032*r()*r());F9.push(r(),r(),r(),.55+.45*r())}
  g.setAttribute('elan',new T.InstancedBufferAttribute(new Float32Array(E9),4));g.setAttribute('grain',new T.InstancedBufferAttribute(new Float32Array(F9),4));g.instanceCount=MOTTES
  const m=new T.MeshLambertMaterial({color:0xffffff});m.customProgramCacheKey=()=>'mottes19';m.onBeforeCompile=s=>{Object.assign(s.uniforms,mot19)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute vec4 elan,grain;uniform float uChoc;uniform vec3 uPied;varying float vGrain;
    mat3 roule19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`)
    .replace('#include <beginnormal_vertex>',`float t19=max(0.,uChoc),sol19=(elan.y+sqrt(elan.y*elan.y+19.6*.05))/9.8,vol19=min(t19,sol19),glisse19=.10*(1.-exp(-6.*max(0.,t19-sol19)));mat3 M19=roule19(grain.xyz*6.28+vol19*(grain.zxy*22.-8.));vec3 objectNormal=M19*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M19*(position*vec3(1.,.72,.86)*elan.w)*smoothstep(0.,.03,t19)+uPied+vec3(elan.x*(vol19+glisse19)*.86,.05+elan.y*vol19-4.9*vol19*vol19-.045*step(sol19,t19),elan.z*(vol19+glisse19)*.86);vGrain=grain.w;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGrain;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vec3(.58,.33,.155)*vGrain;')}
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;return o}
 coulisses.file.push(()=>{O19=B19.objets={mat:group(world)};O19.mat.visible=false;O19.mat.rotation.order='YXZ';tailler().build(O19.mat)})
 coulisses.file.push(()=>{const m=O19.drap=new T.Mesh(nappe(),matiere());m.position.y=BAS;m.customDepthMaterial=sombre();m.castShadow=true;m.receiveShadow=false;m.frustumCulled=false;m.onBeforeShadow=()=>{m.lacs=m.geometry.drawRange.count;m.geometry.setDrawRange(0,NAPPE)};m.onAfterShadow=()=>m.geometry.setDrawRange(0,m.lacs);O19.mat.add(m)})
 coulisses.file.push(()=>{world.add(O19.fanions=fanionner());world.add(O19.mottes=emietter())})
 {const {mouler,mode,souffle,masse,al}=grenier
  mouler('devide19',1.0,.07,2,x=>{let q=.02;for(let i=0;i<9;i++){souffle(x,q,{a:.05,d:.045,lo:120+14*i,hi:620+130*i,k:.5+.10*i,rude:al(14,22)});q+=.075+.007*i}souffle(x,.0,{a:.6,d:.25,lo:300,hi:1500,k:.5,rude:9})})
  mouler('claque19',1.1,.11,2,x=>{souffle(x,0,{a:.0010,d:.010,lo:500,hi:7500,k:3.4});masse(x,.001,150,62,.040,1.5);souffle(x,.012,{a:.004,d:.05,lo:160,hi:2400,k:1.8});let q=.11;for(let i=0;i<6;i++){souffle(x,q,{a:.012,d:.030,lo:150,hi:al(1100,1900),k:1.25*Math.pow(.72,i)});q+=.105+.012*i}})
  mouler('fanions19',1.4,.05,2,x=>{for(let i=0;i<90;i++){const q=1.15*al(0,1);souffle(x,q,{a:al(.004,.014),d:al(.012,.03),lo:al(350,800),hi:al(1500,3600),k:al(.3,1)*sin(PI*min(1,q/1.15+.08))})}})
  mouler('plante19',.7,.12,2,x=>{masse(x,0,96,38,.10,2.2);mode(x,0,118,.09,1.3);mode(x,0,286,.05,.9);mode(x,.001,640,.022,.6);souffle(x,0,{a:.0006,d:.006,lo:300,hi:3800,k:2.2});souffle(x,.02,{a:.02,d:.10,lo:160,hi:1500,k:1.1})})
  S19.sons.banniere=['devide19','claque19','fanions19','plante19','velours']}
 const commun=[[0,.50,.40,-.50],[1.24,.50,.40,-.50],[1.50,.55,.28,-.50],[2.02,.64,1.03,-.24],[2.26,.66,1.07,-.20],[2.33,.74,.80,-.42],[2.40,.84,.40,-.42],[2.62,.86,.36,-.40],[5.04,.86,.42,-.36]],FIN=[[5.52,.56,.46,-.42],[6.8,.56,.46,-.42]]
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  a:[[0,-.56,.10,-.30],[1.24,-.56,.10,-.30],[2.02,-.76,.02,.0],[2.26,-.78,.00,.04],[2.40,-.66,.30,-.34],[2.9,-.60,.16,-.38],[5.04,-.62,.18,-.38],[5.29,-.74,.26,-.16],[5.52,-.64,.20,-.38],[6.8,-.64,.20,-.38]],
  c:[[0,-.04,0,-.36,0,.05,0],[1.24,-.04,0,-.32,0,.05,0],[1.50,-.13,-.05,-.20,0,.15,0],[2.02,.15,-.12,.18,.05,0,.02],[2.26,.19,-.14,.24,.05,0,.03],[2.40,-.30,-.10,-.16,0,.30,0],[2.62,-.27,-.10,-.22,0,.28,0],[3.4,-.10,-.05,-.05,0,.14,0],[4.3,.02,-.05,.02,.05,.04,.01],[5.04,.02,-.05,.03,.05,.04,.01],[5.29,-.07,.26,.02,-.16,.11,0],[5.41,0,-.10,.02,.10,.06,.01],[5.54,.05,-.06,.03,.05,.02,.02],[6.8,.04,-.06,.04,.05,.02,.02]],
  s:[[0,-.08,-.06,.10,.06],[1.44,-.10,-.02,.16,-.04],[2.34,-.18,.18,.20,-.26],[3.9,-.12,-.02,.14,.04]]}
 const HANCHE={...GESTE,b:[...commun,[5.17,.34,.08,-.52],[5.27,-.16,-.06,-.38],[5.40,.40,.10,-.62],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.17,1.6,.2],[5.27,2.35,-.36],[5.34,1.5,-.30],[5.42,-.10,.06],[5.52,-.42,1.30],[6.8,-.30,1.32]]}
 const DOS={...GESTE,b:[...commun,[5.17,.68,.66,-.06],[5.27,.52,.86,.10],[5.40,.64,.98,-.12],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.07,PI,1.55],[5.17,PI,-.6],[5.27,PI,-1.20],[5.40,PI,.55],[5.52,PI,1.80],[6.8,PI,1.80]]}
 const PRISE={spear:1.12},TOUR={axe:PI/2+.55,hammer:PI/2+.35},v1=V(),v2=V(),HAUTV=V(0,1,0),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler()
 const porter=(p,S,X)=>{
  const m=O19.mat,grip=mix(GRIP,TENUE,etape(1.30,2.20,X));if(X<Q.plante){p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(v1);v2.set(0,0,-1).transformDirection(p.sword.matrixWorld);q1.setFromUnitVectors(HAUTV,v2);q2.setFromAxisAngle(HAUTV,S.h+.10);m.quaternion.copy(q1).multiply(q2);m.position.copy(v1).addScaledVector(v2,-grip);S.ou=[v1.x,v1.z]}
  else{if(!S.la)S.la={x:m.position.x+v2.x*0,z:m.position.z};const x=X-Q.plante,f=.045*Math.exp(-x*5)*cos(x*26)+.010*sin(X*1.7)*etape(3,4,X);e1.set(f*.6,S.h+.10*(1-etape(0,.12,x)),f,'YXZ');m.quaternion.setFromEuler(e1);m.position.set(S.la.x,S.sol-FICHE,S.la.z)}
  if(S.tour&&S.outil)S.outil.rotation.z=S.tour
  m.updateMatrixWorld(true)}
 const SABLE=[.80,.58,.35],jaillir=(x,y,z)=>{if(!A.outils.riche)return;if(fumees.grain){for(let i=0;i<30;i++){const h=i/30*tau+alea(-.08,.08),v=alea(1.5,3.1);fumees.grain(0,x+.10*sin(h),y+.08,z+.10*cos(h),alea(.42,.70),alea(.75,.98),alea(.45,.95),sin(h)*v,alea(.10,.50),cos(h)*v,SABLE,.10)}for(let i=0;i<14;i++){const h=alea(tau),v=alea(.15,.8);fumees.grain(0,x,y+.06,z,alea(.24,.44),alea(.7,.98),alea(.35,.70),sin(h)*v,alea(.9,2.4),cos(h)*v,SABLE,.10)}}
  if(grains.m&&!doux)for(let i=0;i<70;i++){const h=alea(tau),k=alea(.4,2.8);grains.jette(6,x+.05*sin(h),y+.04,z+.05*cos(h),sin(h)*k,alea(.8,4.2),cos(h)*k,alea(.010,.030),alea(.5,1.2),i%3?0xd9a566:0xffdca0)}}
 Object.assign(B19,{LONG,TENUE,FICHE,avancer})
 const film19=film([0,{a:GESTE.a[0].slice(1),b:commun[0].slice(1),l:[0,1.5],c:{rx:-.04,tx:-.36,bas:.05}}],[Q.T,{}])
 S19.jouer('banniere',{T:Q.T,bref:.3,dit:4.86,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.geste=p.weapon==='sword'||p.weapon==='sun'?HANCHE:DOS;S.outil=p.weapons?.[p.weapon]||null;if(S.outil)S.outil.visible=false;S.arme0=p.armed;S.prise0=PRISE[p.weapon]||0;S.tour=TOUR[p.weapon]||0;S.corr=[0,0,0]
   u19.uFil.value=LONG;u19.uClaque.value=u19.uLacs.value=-1;fan19.uLeve.value=0;O19.mat.visible=true;O19.drap.visible=true;O19.fanions.visible=O19.mottes.visible=false;const [x,,z]=R9.la(S,1,0);fan19.uVers.value.set(x-S.x,z-S.z)},
  pas(p,S,X,d){
   const m=p.mise9,x=X-Q.claque,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,S.geste,X)
   if(m&&S.la&&X<Q.lache+.12){const h=p.hands[1].hand.getWorldPosition(v1),y=S.sol-FICHE+TENUE,dx=S.la.x-h.x,dz=S.la.z-h.z,s=sin(S.h),c=cos(S.h),k=1-etape(Q.lache-.04,Q.lache+.12,X),w=min(1,d*22);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.3,.3);S.corr[1]=clamp(S.corr[1]+(y-h.y)*w,-.3,.3);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.3,.3);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k}
   if(S.outil){S.outil.visible=X>=Q.tire;S.outil.position.z=S.prise0*(1-.25*etape(5.34,5.62,X))}
   if(m&&X>Q.droit){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait?1:x<0?.30:mix(mix(.42,.34,etape(0,.25,x)),1,etape(.42,.85,x))
   if(p.cape){const v=X<Q.leve[0]?.08:X<Q.plante?.22*etape(...Q.leve,X):x<0?.10+.5*Math.exp(-(X-Q.plante)*3):.34+.60*Math.exp(-x*1.4);parade.souffler(p,v,-1);p.cime9=[X<Q.plante?.04:x<0?.30*Math.exp(-(X-Q.plante)*4)*cos((X-Q.plante)*13):.34*Math.exp(-x*1.8)*cos(x*7),.06*sin(X*4)]}
   if(p.eyes)p.eyes.visible=X>1.46;if(p.lids)p.oeil11=X<1.46?0:X<Q.plante?1.25*etape(1.46,1.75,X):1+.6*Math.exp(-max(0,X-4.7)*2.2)*etape(4.5,4.7,X)
   tribunes.chut=X<Q.claque?max(.85-.35*etape(1.1,1.5,X),.9*etape(2.05,2.2,X)*(1-etape(Q.plante,Q.plante+.05,X)),etape(Q.tait-.2,Q.tait,X)):0;clameur(X<Q.plante?.10:X<Q.claque?.35:1.5)
   const u=u19,S9=S.lent;S.heure=(S.heure||0)+d*(x<0?1:mix(.55,1,etape(.4,.9,x)));u.uHeure.value=S.heure
   u.uFil.value=LONG*(1-piste([[Q.devide[0],0],[Q.devide[0]+.22,.16],[Q.devide[1]-.10,.94],[Q.devide[1]+.04,1]],X)[0]);u.uLacs.value=X<Q.delie?-1:X-Q.delie;O19.drap.geometry.setDrawRange(0,X>Q.delie+.40?NAPPE:Infinity)
   u.uChute.value=x<0?piste([[Q.devide[0],1],[3.58,1],[Q.claque-.02,.90]],X)[0]:.90*Math.exp(-x*17)*(1-etape(.18,.30,x));u.uVent.value=x<0?.4:.78+.20*Math.exp(-x*1.2)+.08*sin(X*1.9);u.uGonfle.value=x<0?.4:-.30*Math.exp(-x*5)+.12;u.uClaque.value=x<0?-1:x*mix(.46,1,etape(.35,.9,x))
   {const h=x<0?-.10:mix(-.02,.20,etape(.5,1.6,x));u.uSens.value.set(cos(h),sin(h))}
   fan19.uLeve.value=etape(...Q.fanions,X)*1.15+(X>Q.fanions[1]?X-Q.fanions[1]:0);O19.fanions.visible=X>Q.fanions[0]-.02;O19.mottes.visible=!!S.la;mot19.uChoc.value=S.la?mot19.uChoc.value+d*S9:0;if(S.la)mot19.uPied.value.set(S.la.x,S.sol,S.la.z)
   if(grains.m&&!doux){S.po=(S.po||0)+d*16*S9;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,3),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   const sol=S.la||{x:S.x,z:S.z}
   S.une('cuir',.10,()=>{foley(900,380,.5,.05);grenier.voix?.('grince',{g:.7,v:.72})});S.une('air',.04,()=>foley(300,620,1.6,.05));S.une('serre',.86,()=>{foley(1300,520,.18,.10);grenier.voix?.('grince',{g:.9,v:.9})})
   S.une('leve',Q.leve[0]-.10,()=>{bruit('velours',{g:.8,v:.7});foley(260,520,.7,.14)});[1.50,1.74,1.96].forEach((q,i)=>S.une('t'+i,q,()=>parade.son.tambour(.17+.08*i)));S.une('haut',2.02,()=>{S.son9?.taire(.12)})
   S.une('plante',Q.plante-.01,()=>{S.son9?.rendre();bruit('plante19',{g:2.2,v:.9});boum(46,.55,.9);boum(92,.26,.4);rumeur.jouer?.('bois',{gain:.9,vitesse:.62,plat:true});R9.secoue(1.5);onde(sol.x,sol.z,3.4,.8);jaillir(sol.x,S.sol,sol.z);poussiere(sol.x,sol.z,{n:14,v:3.0,taille:.40,force:.40,haut:.5,rayon:.2});})
   S.une('delie',Q.delie,()=>{bruit('claque19',{g:.45,v:1.9});foley(2600,900,.08,.20)});S.une('devide',Q.devide[0]+.02,()=>bruit('devide19',{g:1.7,v:1.12}));S.une('tait',Q.tait,()=>S.son9?.taire(.18))
   S.une('claque',Q.claque-.01,()=>{S.son9?.rendre();bruit('claque19',{g:3.0,v:.92});boum(58,.52,.7);boum(116,.24,.3);foley(2200,320,.42,.40);R9.secoue(1.2);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.();if(grains.m&&!doux)for(let i=0;i<46;i++){const w=alea(.1,1.9),[qx,,qz]=R9.la(S,w,alea(-.1,.2));grains.jette(i%3?6:4,sol.x+qx-S.x,S.sol+alea(1.6,2.85),sol.z+qz-S.z,(qx-S.x)/w*alea(.6,3.2),alea(-.3,.9),(qz-S.z)/w*alea(.6,3.2),alea(.010,.026),alea(.5,1.4),0xffe6a8)}});[392,523,659,784].forEach((f,i)=>S.une('or'+i,Q.claque+.10+.07*i,()=>{tone(f,f,1.3,'triangle',.045);tone(f*2,f*2,.9,'sine',.022)}))
   S.une('fanions',Q.fanions[0]+.04,()=>{bruit('fanions19',{g:2.2});cheer(1.2)});S.une('bat1',4.60,()=>bruit('velours',{g:.7,v:.8}));S.une('bat2',5.62,()=>bruit('velours',{g:.55,v:.72}));S.une('bat3',6.30,()=>bruit('velours',{g:.45,v:.78}))
   S.une('tire',Q.tire,()=>{rumeur.jouer?.('acier2',{gain:.55,vitesse:1.18,plat:true});foley(5200,1500,.22,.42);tone(1760,1746,.9,'sine',.07);tone(2637,2620,.6,'sine',.04)});S.une('droit',Q.droit-.02,()=>{foley(520,160,.16,.20);boum(74,.16,.3)})
  },
  vue:(()=>{
   const v=R9.vues(
    [Q.main,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,.10,1.44,1.05,.50,.50,1.10,27],[.50,.12,1.40,1.12,.50,.50,1.17,27],[Q.main,.20,1.36,1.98,.52,.50,2.16,31]],X);return {de:[s,f,y],a:[as,af,ay],large:.25,f:o}}],
    [Q.terre,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.main,1.30,4.75,.24,.26,1.42,43],[2.0,.95,4.20,.22,.30,1.92,47],[Q.terre,.86,4.05,.22,.32,2.02,48]],X);return {de:[s,f,y],a:[as,0,ay],large:.32,f:o}}],
    [Q.pres,(u,X)=>({de:[mix(1.86,1.94,u),mix(1.86,1.96,ease(u)),mix(.25,.31,u)],a:[.84,.42,mix(.42,.48,etape(Q.plante,Q.pres,X))],large:.30,f:38})],
    [Q.claque,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.pres,1.62,2.62,1.62,1.00,2.44,36],[3.18,1.72,2.92,1.40,1.06,2.16,39],[Q.claque,1.80,3.05,1.30,1.14,1.94,40]],X);return {de:[s,f,y],a:[as,.42,ay],large:.36,f:o}}],
    [Q.T,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.claque,1.86,2.16,2.20,1.78,.42,2.25,36],[Q.recule[0],1.78,2.36,2.10,1.78,.42,2.25,36],[4.56,1.30,3.86,1.52,1.08,.20,1.92,39],[Q.recule[1],.92,5.42,.98,.70,.10,1.66,41],[Q.T,.70,5.16,.92,.68,.10,1.64,41]],X);return {de:[s,f,y],a:[as,af,ay],large:.30,f:o}}])
   return (p,S,X,U)=>{
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.claque;camera.position.set(...q.p);porter(p,S,X)
    const sombre9=X<Q.main?.70:X<Q.plante?mix(.50,.86,etape(...Q.leve,X)):x<0?mix(.52,.86,etape(3.0,Q.tait,X)):0,choc=X<Q.plante?0:Math.exp(-(X-Q.plante)*7);R9.lune(.78*sombre9*(1-choc),x<0?mix(1-.80*sombre9,1.05,choc*.7):mix(1.10,1,etape(.05,.9,x)));u19.uPerce.value=x<0?.95:.70;u19.uLueur.value=x<0?.10*sombre9:.05
    const [ms,mf]=S.la?[.95,-.9]:[.9,-1.3];R9.eclaire(p,S,1,0xffc07a,x<0?mix(5,11,etape(Q.pres-.05,Q.pres+.1,X))*max(.4,sombre9):3*Math.exp(-x*2),X>Q.pres&&x<0?1.9:-.9,X>Q.pres&&x<0?-.9:-1.7,2.7,6.5);R9.eclaire(p,S,0,0xffdcb0,X<Q.main?.16:X<Q.terre?.30:X<Q.pres?.5+1.6*choc*(X>Q.plante?1:0):x<0?.12:.9*etape(.6,1.3,x),X<Q.main?1.30:X<Q.pres&&X>Q.terre?1.6:.6,X<Q.main?.95:X<Q.pres&&X>Q.terre?1.2:1.7,X<Q.main?1.5:X<Q.pres&&X>Q.terre?.7:2.0,X<Q.main?2.4:4.5)
    S.flou19=X<Q.main?1:X<Q.terre?.36:X<Q.pres?1:x<0?.85:mix(.95,.26,etape(.55,1.3,x));S.large19=5.2;const w=O19.mat.position;S.point19=X<Q.main?[w.x,S.sol+mix(1.1,2.1,etape(.4,Q.main,X)),w.z]:X>Q.terre&&X<Q.pres?[w.x,S.sol+.2,w.z]:X>Q.pres&&X<Q.recule[0]?[w.x,S.sol+2.2,w.z]:null;S.rais19=X<Q.main?.8:x<0?.9:1;S.brume19=.14
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(S.outil)S.outil.visible=true;if(O19){O19.mat.visible=O19.drap.visible=O19.fanions.visible=O19.mottes.visible=false}}
 },'Tu plantes ta bannière, elle claque au vent, et tes couleurs se lèvent dans les gradins.')
}
//@@
