// Les Heaumes : 6 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ jambes-folles.js
'use strict'
const folles={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof coupCote==='object'&&coupCote.poserBas){
 const Z=folles,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne,etatDe}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),e9=new T.Euler(),Y9=tronc10.y,DEBOUT=.70,RAYON=1.5
 const neuves=(x,z,h)=>({x,z,h,floor:level(x,z),y:.235,Y:.235,rx:-1.36,RX:-1.36,rz:0,RZ:0,saut:0,vit:0,ph:0,amp:.36,lift:.24,court:0,vif:16,pieds:[[-.25,.17,.74,-1.75],[.25,.17,.80,-1.75]],but9:[[-.25,.17,.74,-1.75],[.25,.17,.80,-1.75]]})
 function marcher(J,d){const k=1-Math.exp(-d*J.vif);J.y+=(J.Y-J.y)*k;J.rx+=(J.RX-J.rx)*k;J.rz+=(J.RZ-J.rz)*k;J.floor=mix(J.floor,level(J.x,J.z),min(1,d*14));if(J.court>.01){const p0=J.ph;J.ph+=PI*J.vit/(2*J.amp)*d;for(const i of [0,1])if(Math.floor((p0+i*PI)/PI)!==Math.floor((J.ph+i*PI)/PI)&&Math.floor((J.ph+i*PI)/PI)%2)foley(alea(300,420),130,.05,.16)}
  for(const i of [0,1]){const s=cote9(i),f=J.ph+i*PI,c=J.pieds[i],b=J.but9[i];let q=b;if(J.court>.01){const l=max(0,sin(f));q=[s*.19,.151+J.lift*l,J.amp*cos(f)-.02,-.75*l*(cos(f)>0?1:.25)].map((v,j)=>mix(b[j],v,J.court))}const k9=J.court>.5?1-Math.exp(-d*40):k;for(let j=0;j<4;j++)c[j]+=(q[j]-c[j])*k9}}
 agonie.poses.folles38=(p,o,A9,d)=>{const N=A9.folles,J=N.J,T8=p.tronc10;d=min(d||0,.05);N.x+=d;marcher(J,d);for(let i=0;i<3;i++)N.t[i]+=(N.T[i]-N.t[i])*min(1,d*9)
  const pris=ease(clamp(N.x/.7)),bob=J.court*.045*abs(sin(J.ph)),leve=J.saut
  repere(J,J.h);const C=T8?.bassin,B=C?C.b:v4,K=C?C.q:q1;ici(B,0,J.y+bob+leve,0);tourne(K,J.rx,0,J.rz+J.court*.05*sin(J.ph));if(C){if(pris<1){B.lerpVectors(N.b0,v1.copy(B),pris);K.copy(q1.copy(K)).slerp(N.q0,1-pris)}coupCote.poserBas(C)}o.k.copy(K)
  for(const i of [0,1]){const s=cote9(i),f=J.pieds[i],u=clamp((J.y-.455)/.245);ici(o.P[i],f[0],f[1]+leve,f[2]);vers(o.G[i],s*mix(.24,.14,u),mix(-.55,.34,u),-1);tourne(o.F[i],f[3],-s*.14,0)}
  if(N.entier){tourne(o.q,J.rx*.5+N.rx,0,N.rz);o.b.copy(B)}else{repere(N.siege,p.h+N.yaw);ici(o.b,0,N.haut-Y9+.012,0);tourne(o.q,N.rx+.02*sin(N.x*2.2),0,N.rz+.02*sin(N.x*1.7))}
  o.h.setFromEuler(e9.set(N.t[0],N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);if(p.hands[i].perdu)continue;const m=N.m[i],M=N.M[i],k=1-Math.exp(-d*N.vif);if(N.monde[i]){v2.copy(N.monde[i])}else{for(let c=0;c<3;c++)m[c]+=(M[c]-m[c])*k;v2.set(...m).applyQuaternion(o.q).add(o.b)}
   v1.set(s*.435,.47,0).applyQuaternion(o.q).add(o.b);v3.subVectors(v2,v1);const L9=v3.length();if(L9>.655)v2.copy(v1).addScaledVector(v3,.655/L9);v2.y=max(v2.y,level(v2.x,v2.z)+.11);o.M[i].copy(v2);v3.set(s*.9,N.entier?-.25:-.3,.35).applyQuaternion(o.q);o.C[i].copy(v3)}}
 const appui=i=>[cote9(i)*.52,.13+Y9,-.12]
 E.actes.folles38={debut(S,p){const A=p.agonie,C=p.tronc10?.bassin;if(A&&C&&!A.folles){const o=S.fo;A.folles={x:0,J:o.J,siege:o.siege,yaw:0,haut:0,rx:.06,rz:0,t:[0,0,0],T:[0,0,0],vif:10,entier:false,monde:[null,null],M:[appui(0),appui(1)],m:[appui(0),appui(1)],b0:C.b.clone(),q0:C.q.clone()}}auSol(p,'folles38',.8);p.sonne=0},pas(S,p){p.mine9=S.fo?.mine||'surpris'}};E.actes.folles38.nom='folles38'
 const T0={eveil:2.9,voit:1.05,fuite:3.9,stop:1.15,danse:2.05,tient:1.65,pose:1.75,entier:1.75,repart:9}
 function debut(S){
  const p=S.lui=S.p,h=p.h,e=p.agonie.sens31||1,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),C=p.tronc10.bassin,o=S.fo={de:0,mine:'sonne'};S.gens=Va.L;S.etat='eveil';const c=cos(h),n=sin(h),P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c]
  o.J=neuves(C.b.x,C.b.z,h);{const [x,z]=P(e*.66,-.24);o.siege={x,z,floor:level(x,z)}}o.sg=1
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['folles38',99]]);if(coupCote.cordes?.m)coupCote.cordes.m.visible=false;S.depart=null
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const A9=atan2(o.J.x-o.siege.x,o.J.z-o.siege.z);
  const av=atan2(S.g.x-o.siege.x,S.g.z-o.siege.z);S.capv=[A9+PI/2,A9-PI/2].sort((u,w)=>abs(angleDiff(w,av))-abs(angleDiff(u,av)))[0];S.cap=S.capv;S.chute=[o.siege.x+sin(S.capv)*1.4,o.siege.z+cos(S.capv)*1.4,3.4]
  const fond=-Math.sign(angleDiff(S.capv,A9)||1),loin=[0,1].map(i=>{const a=A9+fond*(i?.62:.12),r=i?2.35:2.6;return {x:o.siege.x+sin(a)*r,z:o.siege.z+cos(a)*r}});o.place=loin.map(q=>({...q,h:atan2(q.x-o.J.x,q.z-o.J.z)}));o.duo=[Va.L[0],Va.L[1]];S.ira=v=>S.etat==='eveil'?o.place[o.duo.indexOf(v)]:null
  let b=null;for(const w of [0,.4,-.4,.8,-.8,1.2,-1.2]){const x=o.siege.x-sin(S.capv+w)*3.1,z=o.siege.z-cos(S.capv+w)*3.1;if(hypot(x,z)<16.5&&abs(level(x,z)-o.siege.floor)<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  S.degage9=()=>{for(const q of heap){const G=q?.g?.position;if(!G)continue;const x=G.x-o.siege.x,z=G.z-o.siege.z,l=hypot(x,z)||.01,r=2.5+(q.f?.r||.3);if(l<r){const X=o.siege.x+x/l*r,Z9=o.siege.z+z/l*r;if(hypot(X,Z9)<18){G.y+=level(X,Z9)-level(G.x,G.z);G.x=X;G.z=Z9}}}champ(o.siege.x,o.siege.z,S.capv,5.4,2.8)};S.degage9()
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.fo.de=S.X;if(coupe){S.reste=0;S.degage9()}}
 const rond=(o,a,r)=>[o.siege.x+sin(a)*r,o.siege.z+cos(a)*r],cap9=(a,sg)=>atan2(-cos(a)*sg,sin(a)*sg)
 const tendre=(Q,y,z,k=1)=>Object.assign(Q,{mgx:-.18*k-.30*(1-k),mdx:.18*k+.30*(1-k),mgy:mix(.62,y,k),mdy:mix(.62,y,k),mgz:mix(-.05,z,k),mdz:mix(-.05,z,k),cgx:-.8,cdx:.8,cgy:-.3,cdy:-.3})
 function pas(S,X,d){
  const p=S.lui,o=S.fo,N=p.agonie?.folles,J=o.J,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<26)S.palA=26;ouvrir(S,d,S.X<2.4||e==='repart'&&u>2);if(!N)return
  const suivre9=(vers9=.5,az=S.capv)=>{const c=atan2(o.siege.x-J.x,o.siege.z-J.z),w=angleDiff(c+angleDiff(az+PI,c)*vers9,p.h+N.yaw);N.yaw+=w*min(1,d*6);return w},pied=(i,...f)=>{J.but9[i]=f},repos=(l=.21)=>{pied(0,-l,.151,.02,0);pied(1,l,.151,-.02,0)};for(const v of duo)if(e!=='stop'&&e!=='fuite')v.haut=0
  J.saut=0;N.monde[0]=N.monde[1]=null
  if(e==='eveil'){
   J.vif=14;const kick=u<.55?.10*abs(sin(u*17)):0;if(u<.55){J.Y=.235+kick*.4;J.RX=-1.36;pied(0,-.25,.17+kick,.74,-1.75);pied(1,.25,.17+.10*abs(cos(u*17))*(u<.5?1:0),.80,-1.75)}
   else if(u<1.05){J.Y=.455;J.RX=0;pied(0,-.24,.17,.40,-1.75);pied(1,.24,.17,.40,-1.75)}else if(u<1.40){J.Y=.52;pied(0,-.22,.17,.34,-1.45);pied(1,.24,.151,-.16,0)}else if(u<1.75){J.Y=DEBOUT;repos()}
   else{const k=u<2.2?0:1,a=u<2.2?u-1.75:u-2.2;J.Y=DEBOUT-.01;const l=etape(0,.10,a)*(1-etape(.34,.44,a)),s=cote9(k);J.RZ=-s*.10*l;pied(1-k,-s*.20,.151,0,0);pied(k,s*(.24+.10*sin(X*46)*l),.151+.20*l,-.12*l,-.4*l)}
   for(const [k,x] of [[0,.12],[1,1.08],[2,1.42],[3,1.80],[4,2.25]])if(u>x)S.une('e'+k,S.X,()=>{foley(260,90,.10,.2);if(k>2)son('froisse',p)});if(u>1.45)S.une('debout',S.X,()=>{clameur(1);voix(p,'han',.6)})
   suivre9(.62);N.T=[-.06,.5*sin(u*2.4),0];o.mine=u<.7?'sonne':'surpris';N.M=[appui(0),u>1.5&&u<2.6?[.50,.58+.03*sin(u*9),-.46]:appui(1)];let la=0;duo.forEach((v,i)=>{if(aller(v,o.place[i].x,o.place[i].z,3.4,d,o.place[i].h))la++;v.foulee=.42});if(u>T0.eveil&&la===2||u>7)suite(S,'voit')}
  else if(e==='voit'){
   const cible=atan2(J.x-(duo[0].x+duo[1].x)/2,J.z-(duo[0].z+duo[1].z)/2);J.h+=angleDiff(cible,J.h)*min(1,d*12);J.RZ=0;J.saut=.17*4*clamp((u-.22)/.26)*(1-clamp((u-.22)/.26));J.Y=DEBOUT-.10*etape(.5,.7,u);const w=.02*sin(X*52)*etape(.5,.6,u);pied(0,-.17+w,.151,.03,0);pied(1,.17+w,.151,-.03,0);if(u>.24)S.une('sursaut',S.X,()=>{fight.remue?.('envol',p,1);foley(900,300,.05,.2)});if(u>.5)S.une('trem',S.X,()=>{fight.remue?.('racle',p,.4)})
   duo.forEach((v,i)=>{aller(v,o.place[i].x,o.place[i].z,1,d,atan2(o.place[i].x-J.x,o.place[i].z-J.z));const k=etape(.1,.3,u);tendre(Q[i],1.30,-.24,k);Object.assign(Q[i],{bouche:.7*k,sourcil:1})});suivre9(.62);N.T=[.05,0,0];o.mine='surpris';N.M=[appui(0),appui(1)];if(u>T0.voit){const a=atan2(J.x-o.siege.x,J.z-o.siege.z),v=duo[0],w=angleDiff(atan2(v.x-o.siege.x,v.z-o.siege.z),a);o.a0=o.a=a;o.r=hypot(J.x-o.siege.x,J.z-o.siege.z);o.sg=w>0?-1:1;{
     const G=S.buts?.get?.(S.g),W=atan2((G?.x??S.g.x)-o.siege.x,(G?.z??S.g.z)-o.siege.z),fin9=W+PI+o.sg*1.45;let D=o.sg*angleDiff(fin9,a);while(D<5.4)D+=tau;o.reste=D-.18;o.allant=clamp(D/3.7,1.8,2.9)}o.v0=duo.map(v=>({a:atan2(v.x-o.siege.x,v.z-o.siege.z),r:hypot(v.x-o.siege.x,v.z-o.siege.z)}));o.w=0;suite(S,'fuite',true)}}
  else if(e==='fuite'){
   o.w=mix(o.w,o.allant,min(1,d*5));o.a+=o.sg*o.w*d;o.reste-=o.w*d;o.r=mix(o.r,RAYON,min(1,d*3));[J.x,J.z]=rond(o,o.a,o.r);J.h+=angleDiff(cap9(o.a,o.sg),J.h)*min(1,d*14);J.vit=o.w*o.r;J.court=etape(0,.15,u);J.Y=DEBOUT-.03;J.RX=-.17;J.RZ=-o.sg*.10
   duo.forEach((v,i)=>{const q=o.v0[i],k=ease(clamp(u/.7)),rec=o.sg*(.80+i*.52),but9=o.a-rec,a=q.a+angleDiff(but9,q.a)*k,r=mix(q.r,1.62+.12*i,k),A8=k<1?a:but9,[x,z]=rond(o,A8,r);v.vit=hypot(x-v.x,z-v.z)/max(d,.004);v.vit=min(v.vit,4.2);v.x=x;v.z=z;v.h+=angleDiff(cap9(A8,o.sg),v.h)*min(1,d*12);v.haut=0;v.foulee=.40;tendre(Q[i],1.02+.05*sin(X*9+i),-.62);Object.assign(Q[i],{urx:.26,bouche:.6,sourcil:-.5})})
   const w=suivre9(.18);N.vif=12;N.T=[.02,clamp(w*.5,-.6,.6),0];N.M=[appui(0),[.70,.98+.12*sin(X*11),-.06]];o.mine=u%2<1.2?'furieux':'surpris';if(u%.32<d)poussiere(J.x,J.z,{n:3,v:1.2,taille:.16,force:.45,haut:.12,rayon:.12});if(u>.4)S.une('course',S.X,()=>{clameur(1.4);cheer(1.2)});if(u>2.2)S.une('ola',S.X,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});if(o.reste<=0||u>8){o.v1=duo.map((v,i)=>o.a-o.sg*(.80+i*.52));suite(S,'stop')}}
  else if(e==='stop'){
   const f=etape(0,.22,u);o.w=mix(o.w,0,min(1,d*13));o.a+=o.sg*o.w*d;[J.x,J.z]=rond(o,o.a,RAYON);J.h+=angleDiff(cap9(o.a,o.sg),J.h)*min(1,d*14);J.court=max(0,1-u/.10);J.vit=o.w*RAYON;J.vif=20;J.RX=u<.25?.30:-.10;J.RZ=0;J.Y=mix(DEBOUT-.05,.44,f)+.26*etape(.85,1.1,u);if(u<.8){pied(0,-.24,.151,-.24,.10);pied(1,.24,.151,-.18,.10)}else repos();if(u<.25)S.une('frein',S.X,()=>{fight.remue?.('racle',p,1);poussiere(J.x,J.z,{n:9,v:1.8,taille:.22,force:.55,haut:.15,rayon:.2})})
   duo.forEach((v,i)=>{const t1=.10+i*.17,t2=t1+.52,k=clamp((u-t1)/(t2-t1)),a0=o.v1[i],a1=o.a+o.sg*(.62+.46*(1-i)),A8=u<t1?a0+o.sg*2.0*u:mix(a0+o.sg*2.0*t1,a0+o.sg*2.0*t1+angleDiff(a1,a0+o.sg*2.0*t1),k),[x,z]=rond(o,A8,1.62+.10*i);v.x=x;v.z=z;v.h+=angleDiff(cap9(A8,o.sg),v.h)*min(1,d*12);v.vit=u<t1?3.2:0;v.haut=k>0&&k<1?.95*4*k*(1-k):0;if(k>=1)S.une('chute'+i,S.X,()=>{foley(280,80,.16,.3);boum(170,.12,.3);nuage(v,7,1.5,.28);S.trem=.4;clameur(1.2)});if(k>0)S.une('vole'+i,S.X,()=>fight.remue?.('envol',p,1))
    const b=etape(.82,1,k);Object.assign(Q[i],k<=0?{mgx:-.18,mdx:.18,mgy:1.02,mdy:1.02,mgz:-.62,mdz:-.62,bouche:.8,sourcil:1}:{mgx:-.50,mdx:.50,mgy:mix(1.15+.12*sin(u*24),.42,b),mdy:mix(1.15-.12*sin(u*24),.42,b),mgz:mix(-.40,.16,b),mdz:mix(-.40,.16,b),urx:.55*(1-b)-.10*b,pgz:mix(.42,-.2,b),pdz:mix(.42,-.2,b),assis:b,py:-.31*b,bouche:.8,sourcil:1,clin:b>.8?.8:0})})
   suivre9(.4);N.T=[.02,0,0];N.M=[appui(0),appui(1)];o.mine='surpris';if(u>T0.stop){o.h0=J.h;suite(S,'danse',true)}}
  else if(e==='danse'){
   const face=o.a+PI;J.h+=angleDiff(face,J.h)*min(1,d*9);const r=mix(RAYON,.92,etape(.5,1.7,u));[J.x,J.z]=rond(o,o.a,r);J.court=0;J.vif=26;const b=u/.24,k=Math.floor(b)%2,f=b%1,l=sin(PI*f),s=cote9(k);J.Y=DEBOUT-.05*l+.03;J.RX=.08*sin(b*PI);J.RZ=-s*.14*l;J.saut=.05*l;pied(k,s*.20,.151+.30*l,-.26*l,-.5*l);pied(1-k,-s*.20,.151,.02,0);if(f<d/.24)foley(k?520:640,220,.05,.2)
   duo.forEach((v,i)=>{v.vit=0;v.haut=0;Object.assign(Q[i],{assis:1,py:-.31,pgz:-.2,pdz:-.2,urx:-.06,try:clamp(angleDiff(atan2(v.x-J.x,v.z-J.z),v.h),-1,1)*.8,trz:.12*sin(X*6+i),mgx:-.36,mdx:.36,mgy:.40,mdy:.40,mgz:.16,mdz:.16,bouche:.2,sourcil:-.6,clin:0})})
   suivre9(.42,o.azd=o.a-o.sg*1.45);const m=etape(1.35,1.62,u);N.vif=14;N.T=[-.14,0,.05];o.mine=u>.8?'sourire':'furieux';N.M=[appui(0),u<.9?appui(1):[.10,.46,-.42]];N.rx=mix(.06,-.22,etape(1.1,1.5,u));if(m>0){ici9(J,1,v2);N.monde[1]=(o.main??=V()).copy(o.main1??=main9(p,1,V())).lerp(v2,m)}if(u>T0.danse){o.pa=J.pieds[1].slice();suite(S,'tient');son('saisit',p);foley(700,240,.06,.35);clameur(1.5);S.trem=.4}}
  else if(e==='tient'){
   const l=1-etape(1.25,1.5,u);J.court=0;J.vif=30;J.RX=-.42*l;J.Y=DEBOUT-.07;J.RZ=.06*sin(X*37)*l;const f=X*24;pied(1,.20,.20+.03*sin(X*31)*l,.30*l,-.55*l);pied(0,-.20,.151+.20*max(0,sin(f))*l,-.10+.34*cos(f)*l,-.6*max(0,sin(f))*l);[J.x,J.z]=rond(o,o.a,.92+.03*sin(X*29)*l);if(u%.14<d&&l>.5){foley(alea(300,420),130,.05,.2);poussiere(J.x,J.z,{n:3,v:1.6,taille:.18,force:.5,haut:.12,rayon:.15})}
   ici9(J,1,v2);N.monde[1]=(o.main??=V()).copy(v2);N.rx=-.26;N.T=[-.10,0,.06*sin(X*30)*l];o.mine='dents';N.M=[[-.50,.13+Y9,.10],appui(1)];suivre9(.36,o.azd);duo.forEach((v,i)=>{const k=1-etape(.15+i*.1,.65+i*.1,u);v.vit=0;v.haut=0;Object.assign(Q[i],{assis:k,py:-.31*k,pgz:-.2*k,pdz:-.2*k,urx:.30*k*(1-k)*4,mgx:-.36,mdx:.36,mgy:mix(.62,.40,k),mdy:mix(.62,.40,k),mgz:.1*k,mdz:.1*k,bouche:.4,sourcil:.7})});if(u>T0.tient){
     o.cap=S.capv+PI;const a=o.cap;p.x=o.siege.x;p.z=o.siege.z;N.yaw=0;p.h=o.cap;duo.forEach((v,i)=>{const s=i?1:-1;v.x=o.siege.x+s*.72*cos(a)+.10*sin(a);v.z=o.siege.z-s*.72*sin(a)+.10*cos(a);v.h=atan2(v.x-o.siege.x,v.z-o.siege.z);v.haut=0});J.x=o.siege.x+sin(a)*.62;J.z=o.siege.z+cos(a)*.62;J.h=a;J.RX=J.rx=0;N.rx=.04;suite(S,'pose',true)}}
  else if(e==='pose'){
   const k=etape(.28,.92,u),bas=etape(1.05,1.20,u);N.haut=mix(0,DEBOUT+.20,k)-.20*bas+(k>.5?.012*sin(X*33)*(1-bas):0);N.vif=10;N.rx=.05*sin(u*9)*k*(1-bas);N.rz=.05*sin(u*7)*k*(1-bas);N.T=[-.20*k,.3*sin(u*4)*k,0];o.mine='surpris';N.M=[0,1].map(i=>k>.05?[cote9(i)*.66,.62+.05*sin(u*13+i*2),-.10]:appui(i));J.court=0;J.vif=16;J.Y=DEBOUT;J.RX=0;const g=etape(.55,1.0,u);J.x=o.siege.x+sin(o.cap)*.62*(1-g);J.z=o.siege.z+cos(o.cap)*.62*(1-g);{const w=sin(u*22)*(g>0&&g<1?1:0);pied(0,-.21,.151+.08*max(0,w),.02,0);pied(1,.21,.151+.08*max(0,-w),-.02,0)}
   duo.forEach((v,i)=>{const y=(N.haut+.62-.12)/TAILLE,t9=min(1.40,max(.66,y)),b=etape(.05,.28,u);v.haut=max(0,(y-1.40)*TAILLE)*.6;Object.assign(Q[i],{mgx:-.14,mdx:.14,mgy:mix(.62,t9,b),mdy:mix(.62,t9,b),mgz:-.42,mdz:-.42,cgx:-.8,cdx:.8,urx:.30*b*(1-k),brx:.12*b*(1-k),py:-.10*b*(1-k),clin:k>.1&&k<.95?.9:0,bouche:.3,sourcil:-.6})});if(u>.3)S.une('hisse',S.X,()=>{voix(p,'han',.6);son('succion',p,1);fight.remue?.('charge',p,.6)})
   if(u>1.18)S.une('emboite',S.X,()=>{coupCote.recoller(p);N.entier=true;p.x=J.x=o.siege.x;p.z=J.z=o.siege.z;p.floor=level(p.x,p.z);son('cueille',p);boum(180,.14,.4);foley(900,220,.09,.35);S.trem=.6;secousse(.5);clameur(1.5);cheer(1.2);poussiere(p.x,p.z,{n:8,v:1.5,taille:.18,force:.5,haut:.2,rayon:.3})});if(u>T0.pose){suite(S,'entier');S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
  else if(e==='entier'){
   repos();J.Y=DEBOUT;N.haut=0;N.rx=.02;N.rz=0;const k=etape(.05,.3,u),t9=etape(.95,1.2,u);N.T=[-.34*etape(.1,.35,u)*(1-t9),.30*sin(u*5)*(1-t9),0];o.mine=u<.95?'surpris':'sourire';N.M=[0,1].map(i=>{const s=cote9(i);return t9>.5?[s*.62,.86+.04*sin(u*12),-.16]:[s*.20,.20+.02*sin(u*16),-.46]});if(u>.9)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4)})
   duo.forEach((v,i)=>{const s=i?1:-1,a=o.cap,x=o.siege.x+s*1.02*cos(a)-.05*sin(a),z=o.siege.z-s*1.02*sin(a)-.05*cos(a),L9=hypot(x-v.x,z-v.z),m=min(L9,2.4*d);v.haut=0;if(L9>1e-3){v.x+=(x-v.x)/L9*m;v.z+=(z-v.z)/L9*m}v.vit=L9>.05?1.5:0;v.h+=angleDiff(o.cap+(i?-.2:.2),v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});if(u>T0.entier){o.guide={x:p.x,z:p.z,h:p.h,vit:0,floor:p.floor};suite(S,'repart')}}
  else if(e==='repart'){
   const part=.75,g=porte(24);if(S.plan>4)S.p=S.g;if(u<part){const w=.03*sin(X*48)*etape(.1,.3,u);pied(0,-.19+w,.151,.02,0);pied(1,.19+w,.151,-.02,0);J.Y=DEBOUT-.07*etape(.2,.6,u);N.T=[-.40*etape(.15,.4,u),0,0];o.mine='surpris';N.M=[0,1].map(i=>[cote9(i)*.50,.34,-.22]);duo.forEach((v,i)=>{v.vit=0;Object.assign(Q[i],{sourcil:1,bouche:.4*etape(.3,.5,u)})});if(u>.1)S.une('retrem',S.X,()=>fight.remue?.('racle',p,.5))}
   else if(!o.sorti){const G=o.guide,w=u-part;aller(G,g.x,g.z,mix(1.5,3.9,etape(0,.5,w)),d);J.x=p.x=G.x;J.z=p.z=G.z;p.floor=level(p.x,p.z);J.h=p.h=G.h;J.vit=G.vit;J.court=etape(0,.12,w);J.Y=DEBOUT-.03;J.RX=-.10;N.rx=.26+.05*sin(X*12);N.rz=.08*sin(X*9);N.T=[.16,.4*sin(X*5),0];o.mine='furieux';N.vif=12;N.M=[0,1].map(i=>[cote9(i)*(.44+.14*sin(X*14+i*2)),1.02+.08*sin(X*17+i),.12]);S.une('fuit',S.X,()=>{S.reste=0;voix(p,'aie',1);clameur(1.8);cheer(1.5);tribunes.ola.prete=0;tribunes.lancerOla?.();fight.remue?.('envol',p,1)});if(u%.3<d)poussiere(p.x,p.z,{n:3,v:1.3,taille:.18,force:.45,haut:.12,rayon:.12});if(hypot(p.x,p.z)>21.6){o.sorti=1;p.root.visible=p.shadow.visible=false;S.p=S.g}}
   if(u>=part)duo.forEach((v,i)=>{if(!v.g.visible)return;const w=u-part-.75-i*.45;if(w<0){
     const dx=g.x-o.siege.x,dz=g.z-o.siege.z,l=hypot(dx,dz)||1,lat=((v.x-o.siege.x)*dz-(v.z-o.siege.z)*dx)/l,s=Math.sign(lat)||(i?1:-1),m=max(0,1.35-abs(lat))*min(1,d*9)*s,b=clamp((u-part)/.32);v.x+=dz/l*m;v.z-=dx/l*m;v.haut=.22*4*b*(1-b);v.h+=angleDiff(atan2(v.x-p.x,v.z-p.z),v.h)*min(1,d*9);Object.assign(Q[i],{bouche:.8,sourcil:1,mgx:-.50,mdx:.50,mgy:1.05,mdy:1.05,mgz:-.16,mdz:-.16,urx:-.20});return}v.haut=0;const s=(hypot(v.x,v.z)<16?1.5:.5)*(v.cote9??=((v.x-o.siege.x)*(g.z-o.siege.z)-(v.z-o.siege.z)*(g.x-o.siege.x)>0?1:-1));aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),3.6,d);v.foulee=.42;tendre(Q[i],1.20+.08*sin(X*11+i),-.55);Object.assign(Q[i],{urx:.20,bouche:.7,sourcil:1});if(hypot(v.x,v.z)>21.5)v.g.visible=false})}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const ici9=(J,i,o)=>{const f=J.pieds[i],c=cos(J.h),n=sin(J.h);return o.set(J.x+f[0]*c+f[2]*n,J.floor+f[1]+.10,J.z-f[0]*n+f[2]*c)},main9=(p,i,o)=>o.copy(etatDe(p).vu.M[i])
 const large=(k,f)=>{f.ecart=k;return f},faux=(x,z,y=0)=>[{x,z,h:0,floor:level(x,z)+y,os:1}],R9=(S,r)=>{const o=S.fo.siege,a=S.capv+PI/2;return [faux(o.x+sin(a)*r,o.z+cos(a)*r),faux(o.x-sin(a)*r,o.z-cos(a)*r)]},eux=S=>S.fo.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<4).map(v=>[v])
 const plans=[[9,large(.7,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.J.x,S.fo.J.z),...(S.etat==='voit'?eux(S):[])],az:S.capv+mix(-.12,.14,u),D:mix(4.2,3.6,u),y:.95,vise:.55,f:40}))],[9,large(.5,(S,u,x)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),...(S.etat==='stop'?[faux(S.fo.J.x,S.fo.J.z),...eux(S)]:R9(S,1.75))],az:S.capv+.12*sin(x*.6),D:mix(5.2,4.7,u),y:1.75,vise:.45,f:42}))],[9,large(.7,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.J.x,S.fo.J.z),...eux(S)],az:S.fo.a-S.fo.sg*(1.45+mix(-.08,.10,u)),D:mix(3.9,3.3,u),y:.95,vise:.55,f:40}))],[9,large(.6,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.siege.x,S.fo.siege.z,.75),...R9(S,.85)],az:S.capv+mix(-.14,.10,u),D:mix(4.1,3.7,u),y:1.15,vise:.95,f:40}))],[2.8,large(.7,(S,u,x)=>{const p=S.lui,g=porte(24),dos=atan2(p.x-g.x,p.z-g.z);return {L:[S.fo.sorti?[S.g]:[p],...(S.fo.sorti?[]:eux(S))],az:dos+angleDiff(S.capv,dos)*mix(.62,-.02,ease(clamp(x/2.0))),D:mix(3.8,4.4,u),y:mix(1.35,2.05,ease(clamp(x/2.4))),vise:.95,f:44}})],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);for(const v of Va.L){v.haut=0;v.roulis=0;v.cote9=undefined}},veut=C=>{const T8=C.p.tronc10,o=C.p.agonie;if(!Z.on||!valets.pret||!C.p.root.visible||!T8?.bassin||o?.pose!=='cote31'||C.p.sanstete11||C.p.corps?.perdu?.has?.('jambeG')||C.p.corps?.perdu?.has?.('jambeD'))return 0;const e=o.sens31||1;return remede.libre({x:C.p.x+e*.66*cos(C.p.h),z:C.p.z-e*.66*sin(C.p.h)},C.p.h,[0,1,2,3,4,5,6,7].map(i=>[1.75*sin(i*PI/4),1.75*cos(i*PI/4)]))?40:0}
 Object.assign(E.scenes,{folles:{pour:'v',titre:'Ses jambes n’en font qu’à leur tête',quand:veut,debut,pas,fin,plans,boucle:3},cou:{pour:'d',titre:'Prendre ses jambes à son cou',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ parties.js
'use strict'
{
 const P=partie,rempli=(o,v)=>{for(const k of Object.keys(o))if(!(k in v))delete o[k];return Object.assign(o,v)}
 const nb=(x,n=0)=>Number.isFinite(+x)&&x!==null?max(0,floor(+x)):n,objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},liste=v=>Array.isArray(v)?v:[],tri=(v,ok)=>Object.fromEntries(Object.entries(objet(v)).filter(([k])=>ok[k])),refaire=(L,N)=>{L.splice(0,L.length,...N)}
 P.volet('bourse',v=>ouvrirBourse(v),()=>purse)
 P.volet('emblemes',v=>armorial12.ouvrir(v),()=>armorial12.tenir())
 P.volet('blasons',v=>ouvrirBlasons(v),()=>book)
 P.volet('penderie',v=>penderie12.ouvrir(v),()=>penderie12.tenues)
 P.volet('achats',v=>refaire(bought,liste(v).filter(k=>furnishings[k])),()=>bought)
 P.volet('meubles',v=>{meubles=liste(v).filter(k=>furnishings[k])})
 P.volet('nid',v=>{rempli(nid,lireNid(v));meubles=[];nidRevoir()},()=>nid)
 P.volet('etages',v=>{Object.assign(etages,lireEtages(v));revoirPieces()},()=>({ouvert:etages.ouvert,acquis:etages.acquis,decor:etages.decor}))
 P.volet('bras',v=>{strength=clamp(nb(v),0,2)},()=>strength)
 P.volet('services',v=>{const d=objet(v);duty.open=tri(d.open,errands);duty.done=liste(d.done).filter(k=>errands[k])},()=>duty)
 P.volet('plumes',v=>{refaire(treasure,liste(v).filter(i=>feathers[i]));if(builtTown)scatter()},()=>treasure)
 P.volet('album',v=>rempli(album,tri(v,fishes)),()=>album)
 P.volet('quintaine',v=>{jousted=nb(v)},()=>jousted)
 P.volet('lauriers',v=>rempli(laurels,{titres:0,vaincus:[],...objet(v)}),()=>laurels)
 P.volet('contrat',v=>{contract=contracts[v]?v:null},()=>contract)
 P.volet('besace',v=>rempli(bag,Object.fromEntries(Object.entries(tri(v,foods)).filter(([,n])=>n>0).map(([k,n])=>[k,min(bagRoom,floor(n))]))),()=>bag)
 P.volet('gouts',v=>{tasted.clear();for(const k of liste(v))if(foods[k])tasted.add(k)},()=>[...tasted])
 P.volet('palmares',v=>rempli(palmares,lirePalmares(objet(v))),()=>palmares)
 P.volet('grandtournoi',v=>rempli(gala.book,{titres:0,editions:0,...objet(v)}),()=>gala.book)
 P.volet('renom',v=>{auxGradins.renom=clamp(nb(v,20),0,999)},()=>auxGradins.renom)
 P.volet('causeries',v=>rempli(souvenirs7,relit7(v)),()=>souvenirs7)
 P.volet('modes',v=>rempli(annales,lireAnnales(objet(v))),()=>annales)
 P.volet('rivaux',v=>refaire(panoplies.vus,liste(v).filter(n=>typeof n==='string')),()=>panoplies.vus)
 P.volet('visage',v=>rempli(visage,visagePropre(v||{})))
 P.volet('appris',v=>rempli(met9,objet(v)));P.volet('lecon',v=>{learned=!!v});P.volet('amis',v=>refaire(friends,liste(v).filter(c=>typeof c==='string'&&decodeKnight(c)).slice(0,12)));P.volet('partage',v=>{shareMe=v!==false&&v!==0})
 P.volet('habits',v=>{habits={...freshHabits(),...objet(v)}});P.volet('niveau',v=>{if(niveaux[v]){niveau=v;skill=niveaux[v];const o=$('#rival');if(o&&o.value!=='passif')o.value=v}});P.volet('sang',v=>{gore=v!==false});P.volet('vise',v=>setMire(v!==false,true));P.volet('dirigee',v=>{escrime.option=v===true})
 P.volet('heure',v=>{if(moods[v])mood=v});P.volet('taille',v=>{if(+v)document.documentElement?.style?.setProperty('--taille',+v)});P.volet('agres',v=>v===null?rempli(ressorts.vus,{}):Object.assign(ressorts.vus,objet(v)))
 function nidRevoir(){if(roomNow&&roomNow===nidR){roomNow.enter?.();nidBuild()}}
 function revoirPieces(){
  for(const [k,r] of Object.entries(rooms)){
   if(r.origine||etages.decor[k]){const voulu={...r.origine,...etages.decor[k]},change=JSON.stringify(voulu)!==JSON.stringify(r.decor);r.decor=voulu;if(change&&r.bati&&r.murs)try{habiller9(r,'mur')}catch(e){console.error('decor',e)}}
   for(const q of r.issues||[])if(q.clef){
    const oui=ouvert9(q),i=zones.indexOf(q.zone);if(oui&&i<0)zones.push(q.zone);else if(!oui&&i>=0)zones.splice(i,1)
    if(k===devis9[q.clef].de){
     if(!oui&&!q.achat){const D=devis9[q.clef],v=dansVille(r,q,0,-.72);q.achat={id:'achat-'+q.clef,name:D.nom+' · '+D.prix,x:v.x,z:v.z,facing:cotes9[q.cote][2],inside:true,reach:1.2,open(){proposer9(q)}}}
     const d=q.achat?doors.indexOf(q.achat):-1;if(!oui&&d<0)doors.push(q.achat);else if(oui&&d>=0)doors.splice(d,1)
     if(oui&&q.barre){q.barre.parent?.remove(q.barre);q.barre.traverse(o=>o.geometry?.dispose());q.barre=null;bois9b(r,q.cote)}else if(!oui&&!q.barre&&r.bati&&r.murs?.[q.cote]){bois9b(r,q.cote);barrer9(r,q)}}
    if(oui&&k===q.clef&&!r.bati&&builtTown)batir9(r)}}
  if(builtTown&&typeof facade9==='function'&&revoirPieces.toit!==etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length)facade9()
  revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 }
 revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 const propre=k=>!P.communs.has(k)
 P.garder=()=>{for(const [k,v] of Object.entries(P.volets))if(propre(k)&&v.tenir){const x=v.tenir();if(x!==undefined)keep.set(k,x)}}
 P.relire=sujets=>{
  const nom=P.prefixe(),L=(sujets||Object.keys(P.volets).filter(propre)).filter(k=>!sujets||(P.communs.has(k)?true:nom?k.startsWith(nom):!/^[a-z]{1,2}_/.test(k))).map(k=>nom&&k.startsWith(nom)?k.slice(nom.length):k)
  const vus=P.vus=Object.fromEntries(L.map(k=>[k,keep.get(k,undefined)]))
  for(const k of Object.keys(P.volets))if(L.includes(k)){const v=vus[k];try{P.volets[k].relire(v===undefined&&nom?structure(P.vierge[k]):v??null)}catch(e){if(!document.body)throw e;console.error('partie',k,e)}}
  redress();if(typeof donnerVisage==='function')donnerVisage(a,teintesDe(visage))
  hudKey='';seen='';updateHud();if(roam.active)townHud?.();if(typeof showBag==='function')showBag();if(typeof showContract==='function')showContract()
  signal('partie',{courante:P.courante,sujets:L})
 }
 const structure=v=>v===undefined?null:JSON.parse(JSON.stringify(v))
 const changer=nom=>{
  if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder();P.courante=nom;const neuve=keep.get('bourse',null)===null;P.relire();return neuve}
 P.entrer=(nom='histoire')=>{if(P.courante===nom)return false;const neuve=changer(nom);if(neuve)P.garder();return neuve}
 P.sortir=()=>{if(P.courante!=='libre')changer('libre')}
 P.effacer=(nom=P.courante)=>{const ici=P.courante;P.courante=nom;for(const k of Object.keys(P.volets))if(propre(k)&&k!=='visage'&&(P.volets[k].tenir||keep.get(k,null)!==null))keep.set(k,null);if(nom===ici)P.relire();P.courante=ici}
 P.monder=(m='',neuf=false)=>{
  if(m===P.monde&&!neuf||neuf&&!m)return false;if(P.courante!=='libre')changer('libre');if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder()
  if(neuf)for(const k of carnet.clefs())if(k.startsWith(m+'_')||k.startsWith(m+'h_'))carnet.ecrire(k,null)
  P.monde=m;if(m&&!niveaux[keep.get('niveau',null)])keep.set('niveau','ecuyer');P.relire();for(const k of P.experience)P.volets[k]?.relire(keep.get(k,null));if(P.courante==='libre'&&keep.get('bourse',null)===null)P.garder();return true}
 P.commencee=(nom='histoire')=>{const ici=P.courante;P.courante=nom;const oui=keep.get('bourse',null)!==null;P.courante=ici;return oui}
 const mis13=ici=>Object.fromEntries(kinds.filter(k=>typeof ici.worn?.[k]==='string'&&ici.worn[k]!==starter[k]).map(k=>[k,ici.worn[k]])),libre13=(la,ici)=>{const t9=[...(la.t||[])],n=[...(la.n||[1,1,1])],vu=[...(la.vu||[])];(ici.t||[]).forEach((D,i)=>{const j=D?[i,0,1,2].find(q=>!t9[q]):-1;if(j>=0){t9[j]=D;vu[j]=ici.vu?.[i]??null;n[j]=max(n[j]||1,ici.n?.[i]||1)}});return {...la,t:t9,n,vu}}
 carnet.fondre={bourse:(ici,la)=>({...la,coins:max(la.coins||0,ici.coins||0),wins:(la.wins||0)+(ici.wins||0),duels:(la.duels||0)+(ici.duels||0),owned:Object.fromEntries(kinds.map(k=>[k,[...new Set([...(la.owned?.[k]||[]),...(ici.owned?.[k]||[])])]])),
   worn:{...la.worn,...mis13(ici)},teints:Object.fromEntries([...new Set([...Object.keys(la.teints||{}),...Object.keys(ici.teints||{})])].map(k=>[k,{...la.teints?.[k],...ici.teints?.[k]}])),flacons:[...new Set([...(la.flacons||[]),...(ici.flacons||[])])],harnais:ici.harnais||la.harnais||'',collier:ici.collier||la.collier||''}),
  blasons:(ici,la)=>({...la,worn:ici.worn&&ici.worn!=='croix'?ici.worn:la.worn,won:[...new Set([...(la.won||[]),...(ici.won||[])])]}),
  emblemes:(ici,la)=>libre13(la,ici),penderie:(ici,la)=>Array.isArray(la)&&Array.isArray(ici)?[...la,...ici]:la}
}
//@@ plein.js
'use strict'
const plein19={refus:false,voulu:false,adresse:'https://les-heaumes.github.io/',site:globalThis.site19===true}
{
 const P=plein19,E=document.documentElement,dom=typeof document.createElement==='function'&&!!document.body&&!!E&&typeof document.body.append==='function',nav=globalThis.navigator||{},ua=String(nav.userAgent||'')
 const prendre=E?.requestFullscreen||E?.webkitRequestFullscreen,rendre=document.exitFullscreen||document.webkitExitFullscreen
 P.iphone=/iPhone|iPod/.test(ua);P.ipad=/iPad/.test(ua)||/Macintosh/.test(ua)&&(nav.maxTouchPoints||0)>1
 P.app=nav.standalone===true||!!globalThis.matchMedia?.('(display-mode: standalone),(display-mode: fullscreen),(display-mode: minimal-ui)')?.matches
 P.permis=()=>!!prendre&&(document.fullscreenEnabled??document.webkitFullscreenEnabled)===true
 P.plein=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
 P.auto=()=>keep.get('plein',!P.ipad)!==false
 P.entrer=()=>{if(!P.permis()||P.plein())return false;P.voulu=true;try{prendre.call(E,{navigationUI:'hide'})?.catch?.(()=>{P.refus=true})}catch{P.refus=true}if(dom)guetter();return true}
 P.remonter=()=>{
  for(const d of document.querySelectorAll?.('dialog[open]')||[]){
   const z=d.getBoundingClientRect(),e=document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);if(!e||e.closest('dialog[open]')||!d.matches(':modal'))continue
   const lieu=d.parentNode,apres=d.nextSibling,foyer=d.contains(document.activeElement)?document.activeElement:null,defile=[...d.querySelectorAll('*')].filter(e=>e.scrollTop||e.scrollLeft).map(e=>[e,e.scrollTop,e.scrollLeft])
   d.remove();d.removeAttribute('open');lieu.insertBefore(d,apres);d.showModal()
   try{for(const n of d.getAnimations({subtree:true}))if(n.effect?.getTiming().iterations!==Infinity)n.finish()}catch{}
   for(const [e,y,x] of defile){e.scrollTop=y;e.scrollLeft=x}foyer?.focus?.({preventScroll:true})}}
 const guetter=()=>{let n=0;const voir=()=>{if(P.plein())P.remonter();if(++n<100)requestAnimationFrame(voir)};requestAnimationFrame(voir)}
 P.sortir=()=>{P.voulu=false;try{rendre?.call(document)?.catch?.(()=>{})}catch{}}
 P.seuil=suite=>{
  if(!P.amorcer())return false;let parti=false;const noms=['fullscreenchange','webkitfullscreenchange','fullscreenerror','webkitfullscreenerror'],va=e=>{if(parti)return;parti=true;setTimeout(()=>{if(e&&!P.plein())P.refus=P.voulu=false;suite()},e?90:0)}
  for(const n of noms)document.addEventListener(n,va,{once:true});setTimeout(va,900);return true}
 P.amorcer=()=>{if(P.refus||P.app||!P.auto()||!P.permis()||P.plein()||globalThis.innerHeight>=(globalThis.screen?.height||1e9)-4)return false;return P.entrer()}
 if(dom){
  const change=()=>{const la=P.plein();document.body.classList.toggle('plein19',la);if(la){P.remonter();setTimeout(P.remonter,120)}if(!la){if(P.voulu){P.refus=true;if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu').open)togglePause()}P.voulu=false}if(typeof accueil==='object'&&accueil.ouvert){accueil.pose9=true;accueil.redire()}boutonner()}
  for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,change)
  $('#menu')?.addEventListener('click',e=>{if(e.isTrusted!==false&&e.target?.closest?.('.fleche,.medaille,.gold,.avis9 button:not(.ferme9)'))P.amorcer()},true)
  const dessin=on=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+(on?'M12 5v7H5M27 12h-7V5M20 27v-7h7M5 20h7v7':'M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7')+'"/></svg>'
  const rond=make('button','rond19');rond.type='button'
  const boutonner=()=>{const on=P.plein(),utile=!P.app&&(P.permis()||P.iphone);rond.hidden=!utile;const n=on?'Quitter le plein écran':'Plein écran';if(rond.title!==n){rond.title=n;rond.setAttribute('aria-label',n);rond.innerHTML=dessin(on)}}
  rond.onclick=()=>{if(typeof sonMenu==='function')sonMenu('reglage');if(P.iphone&&!P.permis())P.carte();else if(P.plein()){P.sortir();P.refus=true}else{P.refus=false;P.entrer()}}
  if(P.site)globalThis.pause19=()=>P.pause()
  P.pause=()=>{if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu')?.open)togglePause()}
  boutonner();const tete=$('#menu')?.querySelector?.('.tete');tete?.append(rond)
  let colis='',colisDe=0;const lien=()=>P.adresse+(colis?'#partie='+colis:'')
  const preparer=()=>{if(P.site||!P.adresse||typeof amis!=='object'||!amis.emporter||Date.now()-colisDe<2500)return;colisDe=Date.now();amis.emporter().then(c=>{colis=c||'';for(const l of document.querySelectorAll('.aller19'))l.href=lien()}).catch(()=>{})}
  P.aller=(classe,...dedans)=>{preparer();const l=make('a',classe+' aller19');l.append(...dedans);l.href=lien();l.target='_blank';l.rel='noopener';l.addEventListener('pointerdown',()=>{colisDe=0;preparer()});l.addEventListener('click',()=>keep.set('adresse19vu',true));return l}
  P.partir=()=>{const l=P.aller('');l.hidden=true;($('#menu')?.open?$('#menu'):document.body).append(l);l.click();setTimeout(()=>l.remove(),900)}
  const icones={page:'<path d="M6 5h20v13H6z"/><path d="M6 23h20M6 28h13"/>',points:'<circle cx="7" cy="16" r="2.6"/><circle cx="16" cy="16" r="2.6"/><circle cx="25" cy="16" r="2.6"/>',partage:'<path d="M11 12H7v16h18V12h-4M16 21V4M10.500 9 16 3.500 21.500 9"/>',plus:'<path d="M6 6h20v20H6zM16 11v10M11 16h10"/>'}
  const touche=(k,mot)=>{const s=make('span','touche19'+(k==='points'?' pleine19':''));s.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+icones[k]+'</svg>';if(mot)s.append(make('b','',mot));return s}
  const pas=(titre,...L)=>{const a=make('article',''),d=make('div','suite19');L.forEach((o,i)=>{if(i)d.append(make('i','','›'));d.append(typeof o==='string'?make('b','',o):o)});a.append(make('h3','',titre),d);return a}
  let carte=null
  P.carte=()=>{
   if(!carte){
    carte=make('dialog','');carte.id='carte19';const fermer=button('J’ai compris',()=>carte.close(),'gold');const boite=make('div','boite19');boite.append(make('h2','','Tout l’écran pour le jeu'))
    if(P.adresse&&!P.site)boite.append(P.aller('gold ouvrir19','Ouvrir le jeu seul'))
    const un=pas('Le mieux : comme une application',touche('partage','Partager'),touche('plus','Sur l’écran d’accueil'));if(P.site)un.append(make('small','','Fais-le avant de commencer : l’application garde sa propre partie.'))
    const glisser=button('Cacher les barres',()=>{carte.close();try{parent.postMessage('glisse19',location.origin)}catch{}},'puce');glisser.type='button'
    boite.append(un,P.site&&parent!==globalThis?pas('Ou tout de suite',glisser):pas('Ou tout de suite, dans Safari',touche('page'),touche('points'),'Masquer la barre d’outils'),fermer)
    carte.append(boite);carte.addEventListener('click',e=>{if(e.target===carte)carte.close()});document.body.append(carte)}
   if(!carte.open)carte.showModal();keep.set('plein19vu',true)}
  if(typeof accueil==='object'){
   const seul=o=>P.site||!P.adresse?null:P.aller('inter geste10',o.el2('span','',make('strong','','Le jeu à son adresse'),make('small','','Sans rien autour, et ta partie te suit')),make('i',''))
   accueil.rayons.unshift(o=>P.app?null:P.permis()?o.rayon('Écran','confort',o.inter('Plein écran',P.ipad?'Un geste vers le bas en fait sortir':'Le jeu prend tout l’écran dès que tu joues',P.plein()||P.auto()&&!P.ipad,()=>{const on=!(P.plein()||P.auto()&&!P.ipad);keep.set('plein',on);if(on){P.refus=false;P.entrer()}else P.sortir()}),seul(o)):P.iphone?o.rayon('Écran','confort',o.geste('Plein écran','Les gestes qui marchent sur un iPhone',P.carte),seul(o)):P.site?null:o.rayon('Écran','confort',seul(o)))
   accueil.avis.unshift(()=>{if(P.site||!P.adresse||keep.get('adresse19vu',false)||online.size||visite.active)return null;preparer();return {petit:'Le jeu a son adresse',grand:'Joue sans rien autour',texte:'Un simple lien pour tes amis, et ta partie te suit.',bouton:'Y aller',fn:P.partir,ferme:()=>keep.set('adresse19vu',true)}})
   accueil.avis.push(()=>P.iphone&&!P.app&&!P.permis()&&!keep.get('plein19vu',false)?{petit:'Sur ton iPhone',grand:'Joue en plein écran',texte:'Deux gestes, et les barres s’en vont.',bouton:'Montre-moi',fn:P.carte}:null)}
 }
}
//@@ essai.js
'use strict'
const banc10={on:false,plein:99999,bas:30000,suites:[]}
{
 const E=banc10,dom=typeof document.createElement==='function'&&!!document.body
 E.on=dom&&keep.get('essai',true)!==false
 E.remplir=()=>{if(!E.on||partie.monde||partie.courante!=='libre'||purse.coins>=E.bas)return false;purse.reel??=purse.coins;purse.coins=E.plein;savePurse();hudKey='';updateHud();if(typeof accueil==='object'&&accueil.ouvert)setText('#purseMenu',String(purse.coins));return true}
 E.regler=v=>{E.on=!!v;keep.set('essai',E.on);if(E.on)E.remplir();else if(partie.courante==='libre'&&purse.reel!==undefined){purse.coins=purse.reel;delete purse.reel;savePurse()}hudKey='';updateHud()}
 E.tout=()=>{
  for(const k of kinds)purse.owned[k]=Object.keys(wares[k].items)
  if(typeof entrees9==='object')purse.entrees=Object.keys(entrees9);if(typeof robes9==='object')for(const k in robes9)purse.betes[k]={r:robes9[k].map(o=>o.id),p:parures9[k].map(o=>o.id)}
  for(const k in blasons)if(!book.won.includes(k))book.won.push(k);keep.set('blasons',book)
  partie.volets.etages.relire({ouvert:Object.keys(devis9),acquis:Object.fromEntries(Object.entries(decors9).map(([g,L])=>[g,Object.keys(L)])),decor:etages.decor});sauver9()
  for(const [k,G] of Object.entries(nidGoods))if(!G.gift&&!(nid.stock[k]>0)&&!ouPose9(k).length)nid.stock[k]=1;nidSave()
  for(const f of E.suites)try{f()}catch(e){if(!dom)throw e;console.error('essai',e)}
  savePurse();hudKey='';updateHud();return true
 }
 E.zero=()=>{partie.effacer('libre');E.remplir()}
 let n=0;listeners.push(name=>{if(name==='partie'||name==='round'||name==='town'||name==='ready'||name==='draw'&&!(++n%240))E.remplir()});E.remplir()
 let sur=0
 accueil.rayons.push(o=>{
  if(partie.courante!=='libre')return null
  if(partie.monde)return o.rayon('À l’essai','confort',o.geste('Revenir à ma partie','Ton chevalier, ta bourse et ta maison t’attendent',()=>{o.bruit('destination');debut13.monde(false)}),o.geste('Recommencer à neuf','Une chemise, trois sous, tout à refaire',()=>{o.bruit('destination');debut13.monde(true,true)}))
  const fait=(s,k='reglage')=>{o.peindre();o.mot(s);o.bruit(k)},efface=o.geste(sur?'Appuie encore pour effacer':'Repartir de zéro',sur?'Tenues, pièces, maison et victoires de la partie libre':'Pour essayer le jeu comme la première fois',()=>{
   if(!sur){sur=setTimeout(()=>{sur=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur);sur=0;E.zero();fait('La partie libre repart de zéro.')})
  if(sur)efface.classList.add('sur10')
  return o.rayon('À l’essai','confort',
   o.inter('Bourse pleine',E.on?'Toujours de quoi tout acheter, sauf dans l’histoire':'Tu comptes tes vraies pièces',E.on,()=>E.regler(!E.on)),
   o.geste('Voir comme un nouveau joueur','En chemise et sans armure. Ta partie reste à côté, intacte',()=>{o.bruit('destination');debut13.monde(true)}),
   o.geste('Tout débloquer','Tenues, armes, bêtes, broderies, meubles et pièces de la maison',()=>{E.tout();fait('Tout est à toi. Passe au miroir de ta maison.')}),efface)})
}
//@@ manette.js
'use strict'
const manette={actif:false,nom:'',famille:'xbox',cible:null,vibre:true,inverse:false,plans:[],x:.5,y:.45}
{
 const M=manette,dom=typeof document.createElement==='function'&&!!document.body,nav=globalThis.navigator
 {const o=keep.get('manette',null);if(o&&typeof o==='object'){M.vibre=o.vibre!==false;M.inverse=o.inverse===true}}
 const garder=()=>keep.set('manette',{vibre:M.vibre,inverse:M.inverse})
 const noms={xbox:['A','B','X','Y','LB','RB','LT','RT'],sony:['✕','○','□','△','L1','R1','L2','R2'],nintendo:['B','A','Y','X','L','R','ZL','ZR']}
 M.bouton=i=>noms[M.famille][i]
 M.deviner=id=>/dual|playstation|sony|054c/i.test(id)?'sony':/nintendo|joy-?con|switch|057e/i.test(id)?'nintendo':'xbox'
 M.envoyer=(code,bas)=>{document.dispatchEvent(new KeyboardEvent(bas?'keydown':'keyup',{code,key:{Enter:'Enter',Escape:'Escape',Space:' '}[code]||code,bubbles:true,cancelable:true}))}
 const coup=code=>{M.envoyer(code,true);M.envoyer(code,false)}
 const tenus=new Map()
 const appuyer=(i,code)=>{if(tenus.has(i))relacher(i);tenus.set(i,code);M.envoyer(code,true)},relacher=i=>{const c=tenus.get(i);if(c===undefined)return;tenus.delete(i);M.envoyer(c,false)}
 const piloter=(x,y)=>{if(stick===null||stick==='manette'){stick='manette';stickX=x;stickZ=y}},rendre=()=>{if(stick==='manette'){stick=null;stickX=stickZ=0}}
 const val=(g,i)=>{const b=g.buttons?.[i];return b===undefined||b===null?0:typeof b==='number'?b:max(+b.value||0,b.pressed?1:0)}
 const manche=(x,y,mort)=>{x=+x||0;y=+y||0;const L=hypot(x,y);if(L<mort)return {x:0,y:0,L:0};const k=min(1,(L-mort)/(.93-mort));return {x:x/L*k,y:y/L*k,L:k}}
 const prises=()=>{try{return [...(nav?.getGamepads?.()||[])].filter(g=>g&&g.connected!==false&&g.buttons?.length>3)}catch{return []}}
 const remue=g=>[...g.buttons].some((b,i)=>val(g,i)>.4)||[...g.axes||[]].slice(0,4).some(v=>abs(v)>.45)
 const ouvert=o=>!!o&&!o.hidden&&o.isConnected!==false
 M.plans.push(()=>dom&&document.querySelector('dialog[open]'),()=>$('#talk'),()=>$('#boutique'),()=>$('#finish'))
 const plan=()=>{if(!dom)return null;for(const f of M.plans){const o=f();if(ouvert(o))return o}return paused&&!ended?document.body:null}
 const visible=o=>!o.disabled&&o.getClientRects().length>0&&!o.closest('[hidden],[inert]')&&getComputedStyle(o).visibility!=='hidden'
 const prenables=P=>[...(P===document.body?document.querySelectorAll('#pauseLabel,header button'):P.querySelectorAll('button,select,input,summary')),...(P.id==='boutique'?[$('#cabine19')].filter(Boolean):[])].filter(visible)
 let dernier=null,ou={x:0,y:0,texte:''},lieu=null
 M.viser=(o,bruit=true)=>{
  if(M.cible===o)return;M.cible?.classList?.remove('vise10');M.cible=o;if(!o)return
  o.classList.add('vise10');o.scrollIntoView?.({block:'nearest',inline:'nearest'});const r=o.getBoundingClientRect();ou={x:(r.left+r.right)/2,y:(r.top+r.bottom)/2,texte:o.textContent};if(bruit&&typeof sonMenu==='function')sonMenu('survol')}
 const retrouver=L=>L.find(o=>o.textContent===ou.texte&&ou.texte)||L.map(o=>{const r=o.getBoundingClientRect();return [hypot((r.left+r.right)/2-ou.x,(r.top+r.bottom)/2-ou.y),o]}).sort((p,q)=>p[0]-q[0])[0]?.[1]
 const premier=(P,L)=>L.find(o=>o.matches('.combattre,#again,#pauseLabel'))||(P.id==='talk'?L[0]:null)||L.find(o=>o.closest('#sheetBody')&&o.matches('.on'))||L.find(o=>o.closest('#sheetBody,.corps')&&!o.matches('.retour'))||L.find(o=>o.matches('.gold'))||L[0]
 M.suivre=P=>{const L=prenables(P);if(!L.length){M.viser(null);return L}const page=P.id+'/'+(P.id==='menu'?accueil.vue:P.id==='boutique'?sheet?.shop?.id:P.id==='talk'?$('#talkText').textContent:'');if(lieu!==page){lieu=page;M.viser(premier(P,L),false)}else if(!M.cible||!M.cible.isConnected||!L.includes(M.cible))M.viser(retrouver(L),false);return L}
 M.aller=(P,dx,dy)=>{
  const L=M.suivre(P),o=M.cible;if(!o)return false
  if(dx&&o.matches('input[type=range]')){o.value=+o.value+dx*(+o.step||1)*(((+o.max||100)-(+o.min||0))/(+o.step||1)>40?4:1);for(const n of ['input','change'])o.dispatchEvent(new Event(n,{bubbles:true}));return true}
  if(dx&&o.tagName==='SELECT'){const i=clamp(o.selectedIndex+dx,0,o.options.length-1);if(i!==o.selectedIndex){o.selectedIndex=i;o.dispatchEvent(new Event('change',{bubbles:true}))}return true}
  const c=o.getBoundingClientRect(),cx=(c.left+c.right)/2,cy=(c.top+c.bottom)/2;let best=null,s=1e9
  for(const q of L){if(q===o||q.contains(o)||o.contains(q))continue;const r=q.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;if((dx?dx*(x-cx):dy*(y-cy))<7)continue
   const devant=max(0,dx?dx>0?r.left-c.right:c.left-r.right:dy>0?r.top-c.bottom:c.top-r.bottom),ecart=dx?max(0,r.top-c.bottom,c.top-r.bottom):max(0,r.left-c.right,c.left-r.right),n=devant+ecart*3.2+(dx?abs(y-cy):abs(x-cx))*.34;if(n<s){s=n;best=q}}
  if(best){M.viser(best);return true}return false}
 M.choisir=P=>{M.suivre(P);const o=M.cible;if(!o)return;enableAudio();if(o.tagName==='SELECT'){o.selectedIndex=(o.selectedIndex+1)%o.options.length;o.dispatchEvent(new Event('change',{bubbles:true}))}else o.click()}
 M.revenir=P=>{
  if(P===document.body){togglePause();return}
  const q=s=>[...P.querySelectorAll(s)].find(visible)
  if(P.id==='talk')hush();else if(P.id==='boutique')$('#sheetClose').click();else{const o=q('.retour,.fermer,[aria-label="Fermer"],[data-retour]')||q('.reprise');o?.click()}}
 M.onglet=(P,s)=>{
  if(accueil.touches&&P.id==='menu'){accueil.touches(s);return}
  const L=[...P.querySelectorAll(P.id==='boutique'?'#sheetTabs button':'[role=tab],.onglets button')].filter(o=>!o.disabled),i=L.findIndex(o=>o.matches('.on,[aria-selected=true]'));if(L.length<2)return
  const o=L[(max(0,i)+s+L.length)%L.length];o.click();o.scrollIntoView?.({block:'nearest',inline:'center'});ou.texte=''}
 const defilant=P=>{for(let e=M.cible;e&&e!==P.parentNode;e=e.parentElement)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return [...P.querySelectorAll('#sheetBody,.defile9,.liste9,.long12c')].find(e=>e.scrollHeight>e.clientHeight+4)||null}
 const ID=4242;let main=null,tient=null
 if(dom&&globalThis.Element?.prototype?.setPointerCapture)for(const n of ['setPointerCapture','releasePointerCapture']){const f=Element.prototype[n];Element.prototype[n]=function(id){if(id!==ID)return f.call(this,id)}}
 const doigt=(type,o)=>o?.dispatchEvent(new PointerEvent(type,{pointerId:ID,pointerType:'touch',isPrimary:true,button:0,buttons:type==='pointerup'?0:1,clientX:M.x*innerWidth,clientY:M.y*innerHeight,bubbles:true,cancelable:true}))
 const sous=()=>document.elementFromPoint(M.x*innerWidth,M.y*innerHeight)||C
 const montrerMain=on=>{if(!dom)return;if(!main){if(!on)return;main=make('div','');main.id='main10';main.innerHTML='<svg viewBox="0 0 40 44"><path d="M13 3c2.300 0 3.600 1.700 3.600 4v10l1-.200c1-1.700 4.700-1.500 5.200.500 1.600-1.200 4.600-.500 4.800 1.700 1.900-.600 4.400.600 4.400 3.200v7.800c0 6.300-3.800 10.500-10.200 10.500-5.200 0-7.700-2-10-6L6.600 25c-1.200-2.100.300-4.500 2.700-4.300V7c0-2.300 1.400-4 3.700-4z"/></svg>';document.body.append(main)}main.hidden=!on;if(on)main.style.transform=`translate(${(M.x*innerWidth).toFixed(1)}px,${(M.y*innerHeight).toFixed(1)}px) scale(${tient?.88:1})`}
 const lacherMain=()=>{if(!tient)return;const q=tient;tient=null;doigt('pointerup',q.o===C?C:sous())}
 const bas=[];let repete=0,sens='',fouet=false,visee='',vivant=0
 const sensDe=(m,g)=>{const x=(val(g,15)>.5?1:0)-(val(g,14)>.5?1:0),y=(val(g,13)>.5?1:0)-(val(g,12)>.5?1:0);if(x||y)return [x,x?0:y];if(m.L<.5)return [0,0];return abs(m.x)>abs(m.y)?[Math.sign(m.x),0]:[0,Math.sign(m.y)]}
 const flotte=()=>a.sol||a.sous||typeof fer9==='object'&&fer9.actif
 M.pas=(g,d)=>{
  const neuf=i=>val(g,i)>.5&&!bas[i],fini=i=>val(g,i)<=.5&&!!bas[i],mg=manche(g.axes?.[0],g.axes?.[1],.2),md=manche(g.axes?.[2],g.axes?.[3],.22)
  const scene=typeof stage==='object'&&stage,film=dom&&(depart.encours||!!arrivee.acte&&arrivee.acte!=='fini'),P=film?null:plan(),nid=!P&&pastime?.kind==='nid',assis=!P&&typeof auxGradins==='object'&&auxGradins.assis,apercu=typeof essayage==='object'&&essayage.actif
  for(const i of [...tenus.keys()])if(fini(i)||P&&i<8)relacher(i)
  if(nid||P||assis||film||apercu)rendre()
  montrerMain(nid&&M.actif);if(!nid)lacherMain()
  if(!P){if(M.cible)M.viser(null);lieu=null}
  const [sx,sy]=sensDe(mg,g),cle=sx+','+sy;let pousse=false;if(!sx&&!sy){sens='';repete=0}else if(cle!==sens){sens=cle;repete=.36;pousse=true}else if((repete-=d)<=0){repete=.13;pousse=true}
  const un=[0,1,2,3].some(neuf)
  if(film||apercu||scene&&!paused&&!P){if(un||neuf(9))coup('Enter')}
  else if(P){
   M.suivre(P);if(pousse&&!M.aller(P,sx,sy)&&sy){const e=defilant(P);if(e)e.scrollTop+=sy*90}
   if(neuf(0))M.choisir(P);else if(neuf(1))M.revenir(P);else if(neuf(4))M.onglet(P,-1);else if(neuf(5))M.onglet(P,1);else if(neuf(9)&&P===document.body)togglePause()
   else if((neuf(8)||neuf(9))&&P.id==='menu')M.revenir(P)
   if(md.L){const e=defilant(P);if(e&&abs(md.y)>.1)e.scrollTop+=md.y*d*1000;if(P.id==='boutique'&&sheet?.turn!==undefined&&abs(md.x)>abs(md.y)){if(sheet.fixe)tournette13.manche(md.x,0,d);else if(cabine19.solo){cabine19.tour+=md.x*d*3.2;cabine19.oisif=0}else sheet.turn+=md.x*d*3.2}}
  }
  else if(assis){if(un&&!neuf(1))coup('Enter');if(neuf(1))coup('Escape');const x=abs(md.x)>abs(mg.x)?md.x:mg.x;if(abs(x)>.3){auxGradins.cap=clamp(auxGradins.cap-x*d*1.6,-1.5,1.5);auxGradins.repos=0}if(neuf(9))coup('KeyP')}
  else if(nid){
   const v=tient?.38:.62,k=min(innerWidth,innerHeight);M.x=clamp(M.x+mg.x*d*v*k/innerWidth*1.5,.01,.99);M.y=clamp(M.y+mg.y*d*v*k/innerHeight*1.5,.01,.99)
   if(neuf(0)){const o=sous();tient={o,x:M.x,y:M.y};doigt('pointerdown',o)}else if(tient&&mg.L)doigt('pointermove',tient.o)
   if(fini(0)&&tient){const q=tient,b=q.o.closest?.('button');lacherMain();if(b&&sous().closest?.('button')===b)b.click()}
   if(md.L)tournette13.manche(md.x,md.y*(M.inverse?-1:1),d);if(neuf(10)||neuf(11))tournette13.remettre()
   {const z=val(g,7)-val(g,6);if(abs(z)>.1){if(accrocher9.plan==='mur')pastime.shot.zoom=clamp(pastime.shot.zoom*Math.exp(-z*d),4.5,16);else tournette13.loupe(Math.exp(-z*d))}}
   if(neuf(2)||neuf(5))nidTurn();if(neuf(4))nidStow();if(neuf(3)){const L=[...document.querySelectorAll('#nidVues button')].filter(visible),i=L.findIndex(o=>o.matches('.on')||o.dataset.plan===accrocher9.plan);L[(i+1)%max(1,L.length)]?.click()}if(neuf(1)||neuf(9))$('#nidDone').click()
  }
  else if(!paused&&!veiled9()){
   piloter(mg.x,mg.y)
   if(roam.active){
    yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27);const z=val(g,7)-val(g,6)+(val(g,12)>.5?1:0)-(val(g,13)>.5?1:0);if(abs(z)>.1&&!pastime)zoom=clamp(zoom*Math.exp(-z*d*.9),3.3,14)
    if(neuf(0))appuyer(0,'Enter');if(neuf(1)&&pastime)pastime.key('leave');if(neuf(3)&&!pastime)coup('KeyG');if(neuf(2)&&!pastime)$('#rideButton').onclick?.();if(neuf(4)&&!pastime)openMap();if(neuf(10)||neuf(11))resetCamera()
   }else if(flotte()){for(const i of [0,1,2,3,4,5,7])if(neuf(i))coup('Space');if(neuf(6))appuyer(6,'ShiftLeft')}
   else{
    if(neuf(0))coup('KeyC');if(neuf(1))coup('KeyK');if(neuf(3))coup('KeyG');if(neuf(5))coup('KeyR')
    if(neuf(2))appuyer(2,'Space');if(neuf(7))appuyer(7,'KeyF');if(neuf(4))appuyer(4,'KeyE');if(neuf(6))appuyer(6,'ShiftLeft')
    if(neuf(11))fight.lock?.();if(neuf(10))resetCamera()
    const s=md.L>.72?abs(md.x)>abs(md.y)?md.x<0?'KeyU':'KeyO':md.y<0?'KeyI':'KeyJ':'',garde=pointerGuard()
    if(fight.locked||garde){if(s&&!fouet){fouet=true;visee=s;garde?M.envoyer(s,true):coup(s)}else if(!s&&md.L<.45){if(visee&&garde)M.envoyer(visee,false);visee='';fouet=false}}
    else{yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27)}
    for(const [i,c] of [[12,'KeyI'],[13,'KeyJ'],[14,'KeyU'],[15,'KeyO']])if(neuf(i))appuyer(i,c)
   }
   if(neuf(9))coup('KeyP');if(neuf(8)){if(acharne.actif)acharne.finir();else $('#kit').onclick?.()}
  }
  for(let i=0;i<17;i++)bas[i]=val(g,i)>.5
 }
 const veiled9=()=>roam.active&&typeof veiled!=='undefined'&&!!veiled
 M.poser=()=>{for(const i of [...tenus.keys()])relacher(i);lacherMain();bas.length=0;rendre();if(M.cible)M.viser(null);lieu=null;fouet=false;visee=''}
 M.prendre=on=>{if(M.actif===on)return;M.actif=on;if(dom){document.body.classList.toggle('manette10',on);document.body.dataset.manette=M.famille;for(const [k,i] of [['A',0],['B',1],['X',2],['Y',3],['G',4],['D',5]])document.body.style.setProperty('--b'+k,'"'+M.bouton(i)+'"')}if(!on)M.poser();hudKey=''}
 M.secouer=(fort,doux,ms)=>{if(!M.vibre||!M.actif||!dernier)return;try{const v=dernier.vibrationActuator;const p=v?.playEffect?v.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(fort),weakMagnitude:clamp(doux)}):dernier.hapticActuators?.[0]?.pulse?.(clamp(max(fort,doux)),ms);p?.catch?.(()=>{})}catch{}}
 listeners.push((name,e)=>{
  if(!M.actif||roam.active&&name!=='smash')return
  if(name==='hit'){if(e.q===a)M.secouer(.45+.05*min(10,e.points||0),.6,150);else if(e.p===a)M.secouer(.1,.38,70)}
  else if(name==='block'){if(e.p===a||e.q===a)M.secouer(.2,.5,80)}else if(name==='parry'){if(e.p===a)M.secouer(.7,.7,120)}else if(name==='land'){if(e.p===a&&e.loss)M.secouer(.8,.4,180)}else if(name==='end')M.secouer(.6,.8,420)
 })
 M.nommer=g=>{dernier=g;const f=M.deviner(g.id||'');if(f!==M.famille){M.famille=f;if(M.actif){M.actif=false;M.prendre(true)}}M.nom=String(g.id||'Manette').replace(/\s*\(.*?\)\s*|extended gamepad|wireless controller/gi,' ').replace(/\s+/g,' ').trim()||'Manette'}
 M.saluer=()=>{if(M.salue)return;M.salue=true;say(`Manette · ${M.bouton(2)} frappe, ${M.bouton(0)} esquive, ${M.bouton(6)} garde`,4.6)}
 if(dom&&typeof nav?.getGamepads==='function'){
  let avant=0;const tour=(now,seul)=>{
   const L=prises();if(!L.length){if(M.actif)M.prendre(false);M.la=false;if(seul!==true)setTimeout(()=>requestAnimationFrame(tour),500);return}
   M.la=true;const d=min(.05,max(0,(now-avant)/1000));avant=now;const g=L.find(q=>q.index===dernier?.index&&q.id===dernier?.id)&&(!L.some(q=>q.index!==dernier.index&&remue(q)))?L.find(q=>q.index===dernier.index):L.find(remue)||L[0]
   if(!dernier||g.index!==dernier.index||g.id!==dernier.id){M.nommer(g);if(accueil.ouvert&&accueil.vue==='duel')accueil.redire?.()}dernier=g;if(remue(g))M.vive=now
   if(!M.actif&&remue(g)){enableAudio();M.prendre(true);M.saluer();for(let i=0;i<17;i++)bas[i]=val(g,i)>.5;if(!plan()&&!paused){}}
   else if(M.actif&&!document.hidden)M.pas(g,d)
   if(seul!==true)requestAnimationFrame(tour)}
  M.relire=now=>{if(M.la)tour(now,true)}
  requestAnimationFrame(tour);window.addEventListener('gamepaddisconnected',()=>{if(!prises().length&&M.actif){M.prendre(false);if(!roam.active&&!paused&&!ended&&!$('#menu').open)togglePause();say('La manette s’est éteinte',2.6)}})
  document.addEventListener('pointerdown',e=>{if(M.actif&&e.isTrusted)M.prendre(false)},{capture:true,passive:true})
 }
 M.legende=()=>[[M.bouton(2),'Frapper, tenir pour un coup appuyé'],['Manche droit','Plongeant, fauche, revers'],[M.bouton(0),'Esquiver'],[M.bouton(6),'Garder'],[M.bouton(5),'Charger'],[M.bouton(3),'Saisir'],[M.bouton(1),'Pied'],[M.bouton(4),'Ramasser, viser, lancer']]
 accueil.rayons.push(o=>{
  const la=M.la,l=make('div','legende10');for(const [b,s] of M.legende())l.append(o.el2('span','',make('b','',b),document.createTextNode(s)))
  const etat=o.el2('div','etat10',make('strong','',la?(M.nom||'Manette')+' est prête':'Aucune manette pour l’instant'),make('small','',la?'Elle mène aussi la ville, les boutiques et les menus.':'Allume-la, associe-la dans les réglages Bluetooth de ta tablette, reviens ici et appuie sur un de ses boutons.'))
  return o.rayon('Manette','confort manette9',etat,o.inter('Vibrations','Elle tremble quand un coup porte',M.vibre,()=>{M.vibre=!M.vibre;garder();M.secouer(.5,.5,160)}),o.inter('Vue inversée','Manche droit vers le haut : regarder en bas',M.inverse,()=>{M.inverse=!M.inverse;garder()}),l)})
}
//@@ repetition.js
'use strict'
const repet26={on:true,etat:'',pas:0,ms:0,fin:0,limite:900,minuteries:0,avancer:()=>false,finir(){},auMenu:()=>false}
{
 const Q=repet26,GESTES='hit hit kick hit evade grip hit shove rush hit slam hit evade kick'.split(' '),NATIFS=['setTimeout','setInterval','requestAnimationFrame','requestIdleCallback'];let reel=null,vrais=null,tete=null,doigt=-9999
 const tenus=()=>{const T9={appris:()=>met9,habits:()=>habits,lecon:()=>learned,agres:()=>ressorts.vus,visage:()=>visage};for(const [k,v] of Object.entries(partie.volets))if(v.tenir)T9[k]=v.tenir;return T9},dire=f=>JSON.stringify(f()??null)
 const entrer=()=>{
  const {on,garde,dernier,suivant}=panoplies;reel={v:{bot,skill,free,limitSeconds,muted,yaw,pitch,zoom,foeLook,manner,paused},rival:{on,garde,dernier,suivant},courante:partie.courante,suite:typeof avance13==='object'?avance13.suite:null,mouler:donnerVisage,pret:coulisses.pret,reflet:reflect}
  if(reel.suite)avance13.suite=null
  partie.courante='visite';muted=bot=free=true;limitSeconds=0;skill=.65;paused=false;if(foeLook)panoplies.garde=true;else panoplies.on=false
  coulisses.pret=true
  reflect=()=>{}
  const mouler=donnerVisage;donnerVisage=(p,v)=>{if(p!==b)mouler(p,v)}
  vrais={};for(const k of NATIFS)if(typeof globalThis[k]==='function'){vrais[k]=globalThis[k];globalThis[k]=()=>{Q.minuteries++;return 0}}}
 const sortir=()=>{for(const k in vrais)globalThis[k]=vrais[k];stick=null;stickX=stickZ=0;({bot,skill,free,limitSeconds,muted,yaw,pitch,zoom,foeLook,manner,paused}=reel.v);Object.assign(panoplies,reel.rival);partie.courante=reel.courante;donnerVisage=reel.mouler;coulisses.pret=reel.pret;reflect=reel.reflet;if(reel.suite)avance13.suite=reel.suite;reel=vrais=null}
 const faute=e=>{if(!document.body)throw e;noterFaute15('répétition',e);Q.limite=0}
 const unPas=()=>{
  const n=Q.pas++;if(n%24===12&&!a.k)queueAction(GESTES[(n/24|0)%GESTES.length])
  const h=n/70;stick=n%210<150?1:null;stickX=stick?sin(h):0;stickZ=stick?-.8+.5*cos(h*1.7):0
  for(const p of [a,b])if(p.hp<55)p.hp=maxHP
  step(1/60)}
 Q.avancer=(ms=12)=>{
  if(!Q.on||Q.etat==='faite')return false;const de=performance.now();entrer()
  try{if(Q.etat!=='joue'){tete=Object.fromEntries(Object.entries(tenus()).map(([k,f])=>[k,dire(f)]));Q.etat='joue';reset();if(typeof stage==='object')stage?.finir?.()}while(Q.pas<Q.limite&&performance.now()-de<ms)unPas()}catch(e){faute(e)}finally{sortir()}
  Q.ms+=performance.now()-de;if(Q.pas>=Q.limite)Q.finir();return Q.etat==='joue'}
 Q.finir=()=>{
  if(Q.etat!=='joue')return
  Q.etat=Q.pas<Q.limite?'pause':'faite';const de=performance.now();entrer()
  try{reset();if(typeof stage==='object')stage?.finir?.();say('');msg=0}catch(e){faute(e)}finally{sortir()}
  try{carnet.oublier();const T9=tenus();for(const k in tete)if(T9[k]&&dire(T9[k])!==tete[k])partie.volets[k]?.relire(JSON.parse(tete[k]))}catch(e){faute(e)}
  tete=null;Q.fin=Math.round(performance.now()-de)}
 const libre=()=>typeof accueil==='object'&&accueil.ouvert&&accueil.neuf&&accueil.vue==='jeu'&&paused&&!stage&&!roam.active&&!wire&&!ended&&!sheet&&(typeof arrivee!=='object'||!arrivee.acte||arrivee.acte==='fini')
 Q.auMenu=()=>{if(Q.etat==='faite'||!Q.on)return false;if(!libre()||performance.now()-doigt<900){Q.finir();return false}Q.avancer(12);return true}
 if(typeof aisance==='object'&&aisance.loge){const loge=aisance.loge;aisance.loge=()=>loge()||Q.auMenu()}
 if(typeof document.addEventListener==='function')for(const n of ['pointerdown','keydown','click'])document.addEventListener(n,()=>{doigt=performance.now();if(!reel)Q.finir()},true)
 {const r=reset,g=partie.garder;reset=(...x)=>{if(!reel)Q.finir();return r(...x)};if(g)partie.garder=(...x)=>{if(!reel)Q.finir();return g(...x)}}
 listeners.push(name=>{if(name==='end'&&!reel)Q.etat='faite'})
}
//@@
