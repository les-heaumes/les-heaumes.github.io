// Les Heaumes : 22 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ valets.js
'use strict'
// Les valets. Deux petits aides de lice, une civière et une brouette : ils arrivent au trot, emportent le vaincu, ramassent les morceaux, ressortent par la grande porte.
// Et les scènes où l'on se tend la main, ou à plusieurs : tout ce qui, dans l'épilogue, demande que deux personnes se touchent.
// Rien ne naît en jeu : ils sont taillés en coulisse, une pièce à la fois, et restent cachés tant qu'aucune scène ne les appelle.
const valets={L:[],civiere:null,brouette:null,pret:false}
{
 const E=epilogue,Va=valets,{auSol,debout,deposer,poserEcu,face,marcher,plat,place,jouer,lacher,plans:Vu,present9,but,ecart,nuage,film:FL}=E.outils,{alea,poussiere,clameur,boum}=apparat.outils,A9=E.actes,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion()
 const TAILLE=.8,paire=S=>S.inv?[Va.L[1],Va.L[0]]:Va.L // un valet fait les quatre cinquièmes d'un habitant ; paire : celui qui mène, celui qui suit
 // ---- Naître, en coulisse ---------------------------------------------------------------------------------------------------------------------------
 const specs=[{id:'valet1',skin:0xf0bf98,hair:0xc9863a,style:'meches',hat:'beret',hatColor:0xb8362c,top:0xb8362c,coupe:'tabard',c2:0xf0c04a,c3:0xfdf4e2,basque:'devant',b2:0xf0c04a,b3:0xfdf4e2,sleeves:0xfdf4e2,manche:'uni',low:0x3f5f8a,trim:0xf0c04a,belt:0x5a3a22,crane:1.1,oeil:1.12,rousseur:11,nez:[.036,.034,.045],iris:0x4a7a3a,bouche:{w:.06,dy:.02}},
  {id:'valet2',skin:0x8a5636,hair:0x2c1f20,style:'ras',hat:'bonnet',hatColor:0x2f5fa8,top:0x2f5fa8,coupe:'tabard',c2:0xf0c04a,c3:0xfdf4e2,basque:'devant',b2:0xf0c04a,b3:0xfdf4e2,sleeves:0xfdf4e2,manche:'uni',low:0x8a4a30,trim:0xf0c04a,belt:0x5a3a22,crane:1.08,oeil:1.1,nez:[.042,.036,.045],iris:0x5a3a22,bouche:{w:.054}}]
 function naitre(i){
  const M=taille7(specs[i],false),os=new Float32Array(osN*12),u=minois19.uniformes({uOs:{value:os},uFondu:{value:1}},M),g=group(world),m=M.build(g,{material:matiereHabit7(u),receive:false});m.customDepthMaterial=ombreVivante(u);m.geometry.boundingSphere.radius*=1.5
  g.scale.setScalar(TAILLE);g.visible=false;const v={g,m,os,u,P:poseNeutre(),Q:poseNeutre(),x:0,z:0,h:0,floor:0,phase:i*2,pas:0,vit:0,clin:2+i,haut:0,carry:true};charpente(v.P,os);Va.L[i]=v
 }
 // Une toile qui pend un peu entre ses deux bâtons, ourlée, rayée aux couleurs de la lice.
 function civiere(){
  const M=new Mason(),G9=grain,bois=0x8a5a34,L0=1.02,X=.39
  for(const s of [-1,1]){M.cyl(s*X,0,0,.030,.030,3.0,bois,G9.bois,9,{rx:PI/2});for(const z of [-1.5,1.5])M.ball(s*X,0,z,.040,.040,.05,0x6b3f24,G9.bois,8);for(const z of [-1.27,1.27])M.cyl(s*X,0,z,.037,.037,.24,0x5a2f22,G9.toile,9,{rx:PI/2})}
  for(const z of [-L0,L0]){M.cyl(0,-.012,z,.022,.022,X*2,bois,G9.bois,8,{rz:PI/2})}
  const toile=(z0,z1,c)=>{const n=3,k=8,f=(u,z)=>{const x=(u*2-1)*X;return [x,-.115*(1-(u*2-1)**2)*(1-.55*(z/L0)**4)-.004,z]};for(const s of [1,-1]){M.color(c);const a0=M.n;for(let j=0;j<=n;j++)for(let i=0;i<=k;i++){const z=mix(z0,z1,j/n),p=f(i/k,z),q=f(min(1,i/k+.02),z),r=f(max(0,i/k-.02),z),nx=-(q[1]-r[1]),ny=q[0]-r[0];M.vert(p[0],p[1]-(s<0?.012:0),p[2],nx*s,ny*s,0,p[0]*1.4,p[2]*1.4,G9.toile,0,0,s<0?.7:1)}for(let j=0;j<n;j++)for(let i=0;i<k;i++){const a=a0+j*(k+1)+i,b=a+k+1;if(s>0){M.tri(a,b,a+1);M.tri(a+1,b,b+1)}else{M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}}}
  const Z=[-L0,-.82,-.66,.66,.82,L0],C9=[0xf4ead2,0xb8362c,0xf4ead2,0x2f5fa8,0xf4ead2];C9.forEach((c,i)=>toile(Z[i],Z[i+1],c))
  for(const s of [-1,1])for(let i=0;i<9;i++)M.box(s*X,.006,-.9+i*.225,.075,.05,.05,0xd9c39a,G9.toile) // les lacets qui tiennent la toile
  const g=group(world);M.build(g);g.visible=false;Va.civiere=g
 }
 // La brouette : un bac de planches évasé, deux brancards, deux pieds, une grosse roue cerclée devant.
 function brouette(){
  const M=new Mason(),G9=grain,B=[0x9a6638,0x8a5a30,0xa87240],fer=0x4a4652,g=group(world),b=.33,h=.36
  for(let i=0;i<5;i++)M.box(-.30+i*.15,.44,-.04,.142,.045,1.06,B[i%3],G9.planche)
  for(const s of [-1,1]){for(let i=0;i<3;i++)M.at(s*(.40+i*.045),.50+i*.115,-.04,0,()=>M.box(0,0,0,.04,.118,1.14+i*.05,B[(i+1)%3],G9.planche),{rz:-s*.37});M.box(s*.33,.40,.42,.065,.07,2.05,0x7a4c2a,G9.bois);M.cyl(s*.33,.40,1.46,.042,.036,.22,0x5a2f22,G9.toile,9,{rx:PI/2});M.box(s*.31,.20,.36,.07,.40,.07,0x7a4c2a,G9.bois,{rx:.12});M.box(s*.31,.02,.39,.11,.04,.14,0x6b3f24,G9.bois);M.box(s*.27,.385,-.72,.055,.06,.42,0x7a4c2a,G9.bois);for(const z of [-.52,.44])M.box(s*.455,.60,z,.03,.36,.05,fer,0,{rz:-s*.37})}
  for(let i=0;i<3;i++){M.box(0,.50+i*.115,-.59-i*.03,.74+i*.09,.118,.04,B[i%3],G9.planche,{rx:.24});M.box(0,.50+i*.115,.50+i*.03,.74+i*.09,.118,.04,B[(i+2)%3],G9.planche,{rx:-.24})}
  M.build(g);const R9=new Mason(),r=.31;R9.lathe(0,0,0,[[r-.055,-.045],[r,-.045],[r+.012,-.03],[r+.012,.03],[r,.045],[r-.055,.045],[r-.055,-.045]],0x7a4c2a,G9.bois,20,{rz:PI/2});R9.lathe(0,0,0,[[r+.010,-.032],[r+.022,-.03],[r+.022,.03],[r+.010,.032]],fer,0,20,{rz:PI/2});for(let i=0;i<6;i++)R9.at(0,0,0,0,()=>R9.box(0,(r-.05)/2,0,.045,r-.05,.05,0x9a6638,G9.bois),{rx:i*PI/3});R9.cyl(0,0,0,.065,.065,.13,fer,0,12,{rz:PI/2});R9.cyl(0,0,0,.022,.022,.50,fer,0,8,{rz:PI/2})
  const roue=group(g,0,.33,-.90);R9.build(roue);g.userData.roue=roue;g.visible=false;Va.brouette=g
 }
 if(!R.software)coulisses.file.push(()=>naitre(0),()=>naitre(1),civiere,()=>{brouette();Va.pret=true})
 // ---- Marcher, porter --------------------------------------------------------------------------------------------------------------------------------------
 const Q0=poseNeutre(),lents={assis:5}
 // La pose glisse vers celle que l'on veut ; le pied posé recule à la vitesse du corps.
 function vivre(v,d,Q={}){
  const P=v.P;v.clin-=d;const c=v.clin<0?(v.clin<-.13?(v.clin=alea(1.6,4),0):1):0;for(const k in Q0)P[k]=mix(P[k],k==='clin'?max(c,Q.clin||0):Q[k]??Q0[k],min(1,d*(k==='clin'?40:k[0]==='m'?13:lents[k]||9)))
  const f=v.foulee||.36;v.phase+=v.vit*d/TAILLE/(2*f)*tau;v.pas=mix(v.pas,v.vit>.08?1:0,min(1,d*10));v.floor=mix(v.floor,level(v.x,v.z),min(1,d*12));charpente(P,v.os,{phase:v.phase,pas:v.pas,foulee:f,haut:.06+.05*clamp(v.vit-1.5)});if(v.u.uVif19)minois19.vivre(v.u,P)
  v.g.position.set(v.x,v.floor+v.haut,v.z);v.g.rotation.set(0,v.h,v.roulis||0)
 }
 // Il va vers un point, par les rampes s'il le faut.
 function aller(v,x,z,vit,d,h){
  const L=hypot(x-v.x,z-v.z);if(L<.06){v.vit=mix(v.vit,0,min(1,d*14));if(h!==undefined)v.h+=angleDiff(h,v.h)*min(1,d*9);return true}
  let X=x,Z=z;if(L>1.6){v.but9??={floor:0};Object.assign(v.but9,{x,z,floor:level(x,z)});const o=route(v,v.but9);if(o){X=o.x;Z=o.z}}
  const c=atan2(v.x-X,v.z-Z);v.h+=angleDiff(c,v.h)*min(1,d*9);v.vit=mix(v.vit,vit*(L<.7?max(.35,L/.7):1),min(1,d*7));const l=min(L,v.vit*d);v.x-=sin(c)*l;v.z-=cos(c)*l;return false
 }
 // Avec une brouette, on ne pivote pas sur place : on tourne en marchant, d'autant plus lentement que l'on tourne court.
 function pousser(v,x,z,vit,d){
  const L=hypot(x-v.x,z-v.z);if(L<.12){v.vit=mix(v.vit,0,min(1,d*14));return true}let X=x,Z=z;if(L>1.6){v.but9??={floor:0};Object.assign(v.but9,{x,z,floor:level(x,z)});const o=route(v,v.but9);if(o){X=o.x;Z=o.z}}
  const e=angleDiff(atan2(v.x-X,v.z-Z),v.h);v.h+=clamp(e*3,-1.7,1.7)*d;v.vit=mix(v.vit,vit*max(.34,cos(e))*(L<.9?max(.35,L/.9):1),min(1,d*5));const l=min(L,v.vit*d);v.x-=sin(v.h)*l;v.z-=cos(v.h)*l;return false
 }
 // La grande porte, celle de la ville : d'où l'on vient et où l'on s'en va.
 const PORTAIL=gateAngle,porte=(r,s=0)=>({x:r*sin(PORTAIL)+s*cos(PORTAIL),z:r*cos(PORTAIL)-s*sin(PORTAIL)})
 const ouvrir=(S,d,on)=>{S.porte=mix(S.porte||0,on?1:0,min(1,d*3));if(abs((S.vantail??-1)-S.porte)>.002){S.vantail=S.porte;gate=S.porte;swingGate()}}
 // ---- Voler : ce que l'on jette dans la brouette, celui qui saute sur la civière ------------------------------------------------------------------------------
 const bonds9=(S,X)=>{for(let i=S.vols.length-1;i>=0;i--){const o=S.vols[i],u=clamp((X-o.t)/o.T);if(X<o.t)continue;o.pas(u);if(u>=1){S.vols.splice(i,1);o.fin?.()}}}
 // Un chevalier saute vers une place qui peut bouger ; il s'y pose avec un petit rebond.
 function sauter(S,p,ou,T0,haut,fin){const x0=p.x,z0=p.z,y0=p.floor,h0=p.h;S.vols.push({t:S.X,T:T0,pas(u){const o=ou();p.x=mix(x0,o.x,u);p.z=mix(z0,o.z,u);p.floor=mix(y0,o.y,u)+haut*4*u*(1-u);p.h=h0+angleDiff(o.h,h0)*ease(u)},fin})}
 // ---- La civière ---------------------------------------------------------------------------------------------------------------------------------------------------
 // F : le valet de devant mène, la civière suit comme une remorque, celui de derrière la tient.
 function menerCiviere(S,d,haut){
  const [f,r]=paire(S),C=S.civ,LG=1.36;C.haut=mix(C.haut,haut,min(1,d*7));const dx=f.x-C.rx,dz=f.z-C.rz,L=hypot(dx,dz)||1,k=2*LG;if(L>k-.02||C.libre){C.rx=f.x-dx/L*k;C.rz=f.z-dz/L*k}
  C.h=atan2(C.rx-f.x,C.rz-f.z);C.x=(f.x+C.rx)/2;C.z=(f.z+C.rz)/2;r.x=C.rx;r.z=C.rz;r.h+=angleDiff(C.h,r.h)*min(1,d*12);r.vit=f.vit
  const ya=level(f.x,f.z),yb=level(r.x,r.z),g=Va.civiere,b=.012*abs(sin(f.phase))*f.pas;C.y=(ya+yb)/2+C.haut+b;g.position.set(C.x,C.y,C.z);g.rotation.set(Math.atan2(ya-yb,k),C.h,.012*sin(f.phase)*f.pas,'YXZ');return C
 }
 const poseCiv=(C,dev,bas=0)=>{const y=(C.haut+.0)/TAILLE,w=dev?-1:1;return {fixe:1,mgx:-.47,mdx:.47,mgy:y,mdy:y,mgz:w*-.04,mdz:w*-.04,cgx:-.5,cdx:.5,cgy:-.4,cdy:-.4,cgz:.7,cdz:.7,py:-.03-bas,urx:.05+bas*1.2,brx:0}}
 // ouF : où se met le vaincu sur la toile ; ses pieds vers l'avant.
 const surToile=S=>()=>{const C=S.civ,h=C.h+(S.inv?PI:0);return {x:C.x-.34*sin(h),z:C.z-.34*cos(h),y:C.y-.07,h}}
 function debutCiviere(S){
  S.vols=[];S.gens=Va.L;const p=S.p,g=porte(21),[f,r]=Va.L,h=atan2(g.x-p.x,g.z-p.z);S.civ={haut:.42,x:0,z:0,rx:0,rz:0,h:0,y:0};S.objets.push(Va.civiere,f.g,r.g)
  // Ils entrent de la porte, déjà à mi-chemin quand la scène commence : personne n'attend.
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1),X=p.x+sin(h)*L,Z=p.z+cos(h)*L;Object.assign(f,{x:X,z:Z,h:atan2(sin(h),cos(h)),vit:3,pas:1,floor:level(X,Z),haut:0});S.civ.rx=X+sin(h)*2.72;S.civ.rz=Z+cos(h)*2.72;Object.assign(r,{x:S.civ.rx,z:S.civ.rz,h:f.h,vit:3,pas:1,floor:level(S.civ.rx,S.civ.rz),haut:0});S.etat='vient';garer(S,f);S.ira=(v,u)=>S.etat==='part'?enRoute(S,v,u):S.etat!=='vient'?null:v===f?S.arr:v===r?S.arr2:v===S.civ||v===p&&u>.7?{x:(S.arr.x+S.arr2.x)/2,z:(S.arr.z+S.arr2.z)/2}:null;for(const o of [f.g,r.g,Va.civiere])o.visible=true
 }
 // Quand ils s'en vont, l'œil prévoit leur chemin jusqu'à la porte : il choisit un côté d'où aucune rampe ne passera devant eux.
 const enRoute=(S,v,u)=>{const p=S.lui||S.p;if(v!==p&&v!==S.bro&&v!==S.civ&&!Va.L.includes(v))return null;const g=porte(23),dx=g.x-p.x,dz=g.z-p.z;let k=min(1,1.8*(S.duree||5)*u/(hypot(dx,dz)||1));while(k>0&&hypot(p.x+dx*k,p.z+dz*k)>16.2)k-=.05;k=max(0,k);return {x:v.x+dx*k,z:v.z+dz*k}}
 // Une place où s'arrêter, à la hauteur du vaincu : il est peut-être tombé sur une terrasse.
 const deNiveau=(p,x,z,m=.07)=>hypot(x,z)<17.2&&abs(level(x,z)-level(p.x,p.z))<m
 // Le long du corps, à un pas de côté : du côté d'où l'on vient, ou de l'autre si le premier est dans le vide.
 function garer(S,f){const p=S.p,c=cos(p.h),n=sin(p.h),s9=(f.x-p.x)*c-(f.z-p.z)*n>0?1:-1,sens=cos(angleDiff(atan2(f.x-p.x,f.z-p.z),p.h+PI))>0?1:-1,ou=(s,k,e)=>[{x:p.x+(.35+e)*n+s*1.18*c+k*1.36*n,z:p.z+(.35+e)*c-s*1.18*n+k*1.36*c,h:0},{x:p.x+(.35+e)*n+s*1.18*c-k*1.36*n,z:p.z+(.35+e)*c-s*1.18*n-k*1.36*c,h:0}]
  let L=null;for(const e of [0,-.5,.5,-1,1])for(const [s,k] of [[s9,sens],[-s9,sens]]){const q=ou(s,k,e);if(!L&&q.every(o=>deNiveau(p,o.x,o.z)))L=q}[S.arr,S.arr2]=L||ou(s9,sens,0)}
 function pasCiviere(S,X,d){
  const p=S.lui??=S.p,[f,r]=paire(S),C=S.civ,e=S.etat,dep=()=>S.X-S.quand;let haut=.44,Qf={},Qr={},bas=0
  if(e==='vient'){
   if(aller(f,S.arr.x,S.arr.z,3.3,d)||X>9.5){S.etat='pose';S.quand=S.X}menerCiviere(S,d,haut)
  }else if(e==='pose'){f.vit=0;bas=.16*ease(dep()/.3);menerCiviere(S,d,mix(.44,.13,ease(dep()/.4)));if(dep()>.55){S.etat='saute';S.quand=S.X;S.roleP='porte';S.role(p,[['porte',99]]);foley(500,200,.2,.12)
    sauter(S,p,surToile(S),.62,.75,()=>{S.surciv=true;nuage(C,10,1.8,.34);boum(92,.3,.3);foley(300,80,.2,.3);S.quand=S.X;S.etat='leve';clameur(1)})}}
  else if(e==='saute'){f.vit=0;bas=.16;menerCiviere(S,d,.13)}
  else if(e==='leve'){f.vit=0;const u=dep();bas=.16*(1-ease((u-.35)/.5));C.haut=max(C.haut,.05);menerCiviere(S,d,u<.35?.07:.46);Qf.bouche=Qr.bouche=u<.9?.6:0;Qf.sourcil=Qr.sourcil=u<.9?-.4:0;if(u>1.15){S.etat='part';S.quand=S.X;const g=porte(21);if(hypot(r.x-g.x,r.z-g.z)<hypot(f.x-g.x,f.z-g.z)){S.inv=!S.inv;C.rx=f.x;C.rz=f.z;return}}} // celui qui est du côté de la porte passe devant
  else if(e==='part'){const g=porte(25);aller(f,g.x,g.z,1.75,d); // assez loin pour que l'arrière de la civière passe la porte, lui aussi
   menerCiviere(S,d,.46);const rr=hypot(C.x,C.z);S.ouvre=hypot(f.x,f.z)>9;if(rr>20.6)S.cache??=S.X;if(hypot(C.rx,C.rz)>21.4){S.etat='fini';S.ouvre=false;for(const o of [f.g,r.g,Va.civiere])o.visible=false;p.root.visible=p.shadow.visible=false;S.p=S.g}}
  if(S.etat==='fini'){p.accents.stars.visible=false;ouvrir(S,d,false);return}
  ouvrir(S,d,S.ouvre||S.X<2.5&&hypot(r.x,r.z)>17);bonds9(S,S.X)
  if(S.surciv&&S.etat!=='fini'){const o=surToile(S)();p.x=o.x;p.z=o.z;p.floor=o.y+(S.etat==='leve'&&dep()<.35?-.05*sin(PI*dep()/.35):0);p.h=o.h}
  f.foulee=r.foulee=S.etat==='part'?.30:.42;Object.assign(Qf,{...poseCiv(C,1,bas),...Qf});Object.assign(Qr,{...poseCiv(C,0,bas),...Qr});if(S.etat==='part'){Qr.try=.35*sin(X*.8);Qf.try=.3*sin(X*.7+1);Qf.trx=.05}vivre(f,d,Qf);vivre(r,d,Qr)
 }
 A9.porte={debut(S,p){deposer(p);E.oter(S,p);auSol(p,'civiere',.45);p.sonne=0},pas(S,p,x,d,A,une){p.mine9=x%6.5<1?'sonne':x%6.5<5?'rire':'sourire'}}
 // ---- La brouette ------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le premier pousse, le second ramasse ; elle suit le cap de celui qui la pousse, la roue devant.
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
 // Ce qui lui appartient et traîne encore : les gros morceaux d'abord, un par un ; puis le reste, plaques, écu et arme, d'une seule brassée.
 const tas=p=>[...heap.filter(o=>o.owner===p&&!o.pris11&&o.kind!=='arme'),...strays.filter(q=>q.owner===p&&q.model&&!q.flying&&q.model.parent===q.blade).map(q=>({g:q.model,arme:q,kind:'arme'}))],lieu9=o=>o.g.getWorldPosition(v1)
 const gros=p=>tas(p).filter(o=>(o.kind==='membre'||o.quoi==='heaume'||o.quoi==='plastron')&&hypot(o.g.position.x-p.x,o.g.position.z-p.z)<7).sort((A,B)=>(B.kind==='membre')-(A.kind==='membre')||hypot(A.g.position.x-p.x,A.g.position.z-p.z)-hypot(B.g.position.x-p.x,B.g.position.z-p.z)).slice(0,4)
 // Un objet quitte la physique : il suit la main du valet, vole vers le bac, puis fait corps avec la brouette.
 function saisir(o){const i=heap.indexOf(o);if(i>=0)heap.splice(i,1);o.pris11=true;if(o.arme)world.attach(o.g)}
 const coins=[[0,.60,-.34],[-.25,.60,.30],[.25,.60,.30],[-.27,.64,-.06],[.27,.64,-.06],[0,.66,.42],[-.16,.72,-.42],[.18,.72,-.40]] // les premiers se voient autour de lui ; les suivants tombent au fond du bac
 function jeter(S,o,n,apres=0,T=.55){const g=o.g,x0=g.position.x,y0=g.position.y,z0=g.position.z,q0=g.quaternion.clone(),w=alea(tau);S.vols.push({t:S.X+apres,T,pas(u){const c=dansBac(S,...coins[n%8]);g.position.set(mix(x0,c.x,u),mix(y0,c.y,u)+1.0*4*u*(1-u),mix(z0,c.z,u));g.quaternion.copy(q0);g.rotateX(u*7);g.rotateZ(u*w)},fin(){Va.brouette.attach(g);S.charge.push(o);if(n>7)g.visible=false;foley(420,140,.1,.24);fight.clink?.(.6,o.kind);tone(150,90,.08,'triangle',.1);S.choc=1}})}
 function pasBrouette(S,X,d){
  const p=S.lui??=S.p,[f,r]=Va.L,B=S.bro,e=S.etat,dep=()=>S.X-S.quand;let Qf={},Qr={},leve=1
  if(e==='vient'){if(pousser(f,S.arr.x,S.arr.z,3.1,d)||X>9.5){S.etat='pose';S.quand=S.X}}
  else if(e==='pose'){f.vit=mix(f.vit,0,min(1,d*12));leve=0;if(dep()>.5){S.etat='ramasse';S.quand=S.X;S.n=0;S.butin=gros(p);foley(260,90,.12,.25)}}
  else if(e==='ramasse'||e==='saute'){f.vit=0;leve=0}
  else if(e==='part'){const g=porte(23.4);pousser(f,g.x,g.z,dep()<.5?.5:1.9,d);S.ouvre=hypot(f.x,f.z)>7.5;if(hypot(f.x,f.z)>21.6){S.etat='fini';for(const o of [f.g,r.g,Va.brouette])o.visible=false;p.root.visible=p.shadow.visible=false;S.p=S.g}}
  if(S.etat==='fini'){p.accents.stars.visible=false;ouvrir(S,d,false);return}
  ouvrir(S,d,S.ouvre||S.X<2.2);menerBrouette(S,d,leve);S.choc=max(0,(S.choc||0)-d*5)
  // Le second : il découvre le tas, se prend la tête, puis ramasse, morceau par morceau.
  if(S.etat==='vient'){aller(r,B.x+1.0*cos(B.h),B.z-1.0*sin(B.h),3.6,d);Qr.bouche=.2}
  else if(S.etat==='pose'||S.etat==='ramasse'&&!S.vu9){const k=S.etat==='ramasse'?1:0;r.vit=0;r.h+=angleDiff(atan2(r.x-p.x,r.z-p.z),r.h)*min(1,d*8);Object.assign(Qr,{mgx:-.21,mgy:1.30,mgz:-.12,mdx:.21,mdy:1.30,mdz:-.12,cgx:-1,cdx:1,cgy:0,cdy:0,bouche:.9,sourcil:1,trx:.1});if(k&&dep()>.7)S.vu9=1}
  else if(S.etat==='ramasse'){
   const o=S.butin[S.n];if(o){const G=o.g.position;if(!S.main9){const w=atan2(r.x-G.x,r.z-G.z);if(aller(r,G.x+.34*sin(w),G.z+.34*cos(w),3.9,d)||S.X-(S.pris9??=S.X)>2.6){r.vit=0;saisir(o);S.main9=S.X}else Qr.urx=.12}
     else{const u=S.X-S.main9;r.vit=0;if(u<.30)Object.assign(Qr,{urx:.95,brx:.25,py:-.10,mgx:-.14,mgy:.42,mgz:-.42,mdx:.14,mdy:.42,mdz:-.42});else{r.h+=angleDiff(atan2(r.x-B.x,r.z-B.z),r.h)*min(1,d*14);Object.assign(Qr,{mgx:-.14,mgy:1.16,mgz:-.30,mdx:.14,mdy:1.16,mdz:-.30,urx:-.12,bouche:.3})
       if(u<.62){v1.set(r.x-.34*sin(r.h),r.floor+1.05,r.z-.34*cos(r.h));G.lerp(v1,min(1,d*13))}else{jeter(S,o,S.nb++);S.n++;S.main9=0;S.pris9=undefined}}}}
   else if(!S.brassee){ // il ouvre grand les bras et envoie tout le reste
    const R=S.reste9??=tas(p),pres=R.filter(q=>{lieu9(q);return hypot(v1.x-p.x,v1.z-p.z)<3.4});if(!R.length)S.brassee=-1;else{const c=S.milieu9??=pres.length?(()=>{let x=0,z=0;for(const q of pres){lieu9(q);x+=v1.x/pres.length;z+=v1.z/pres.length}return {x,z}})():{x:r.x,z:r.z}
     if(!S.bras9){const w=atan2(r.x-c.x,r.z-c.z);if(aller(r,c.x+.4*sin(w),c.z+.4*cos(w),4,d)||S.X-(S.pris9??=S.X)>1.7){r.vit=0;S.bras9=S.X}else Qr.urx=.12}
     else{const u=S.X-S.bras9;r.vit=0;if(u<.38)Object.assign(Qr,{urx:.9,brx:.2,py:-.12,mgx:-.46,mgy:.40,mgz:-.34,mdx:.46,mdy:.40,mdz:-.34});else{R.forEach((q,i)=>{lieu9(q);const L=hypot(v1.x-S.bro.x,v1.z-S.bro.z);saisir(q);jeter(S,q,S.nb++,i*.06,.5+.05*L)});foley(700,200,.3,.3);clameur(.8);S.brassee=S.X}}}}
   else if(S.X-S.brassee<.5)Object.assign(Qr,{mgx:-.34,mgy:1.5,mgz:-.1,mdx:.34,mdy:1.5,mdz:-.1,bouche:.6})
   else if(!S.vols.length){S.etat='saute';S.quand=S.X;S.surbro=false;S.role(p,[['panier',99]]);sauter(S,p,auBac(S),.62,.85,()=>{S.surbro=true;S.choc=1;S.quand=S.X;boum(88,.34,.32);foley(300,80,.2,.34);clameur(1);nuage(B,8,1.4,.3)})}}
  else if(S.etat==='saute'){r.vit=0;r.h+=angleDiff(atan2(r.x-B.x,r.z-B.z),r.h)*min(1,d*9);Object.assign(Qr,{mgx:-.2,mgy:.95,mgz:-.3,mdx:.2,mdy:.95,mdz:-.3,bouche:.5});if(S.surbro&&dep()>.75){S.etat='part';S.quand=S.X}}
  else{aller(r,B.x-1.15*cos(B.h)+.5*sin(B.h),B.z+1.15*sin(B.h)+.5*cos(B.h),2.6,d);const k=(X*.5)%3;if(k>1.2)Object.assign(Qr,{mdx:.42,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})} // il salue la foule en trottinant
  bonds9(S,S.X);if(S.surbro){const o=auBac(S)();p.x=o.x;p.z=o.z;p.floor=o.y-.05*S.choc;p.h=o.h}
  const mains=(S.etat==='pose'?mix(.62,.42,ease(dep()/.3)):leve?.62:.42)/TAILLE;if(leve||S.etat==='pose')Object.assign(Qf,{fixe:1,mgx:-.40,mdx:.40,mgy:mains,mdy:mains,mgz:-.16,mdz:-.16,cgx:-.6,cdx:.6,cgy:-.3,cdy:-.3,cgz:.8,cdz:.8,urx:.16,trx:-.06});else Object.assign(Qf,{mgx:-.30,mgy:.66,mgz:.02,mdx:.30,mdy:.66,mdz:.02,cgx:-1,cdx:1,cgz:.2,cdz:.2,try:.4*sin(X*.9),bouche:S.choc>.3?.6:0})
  f.foulee=.40;r.foulee=.42;vivre(f,d,Qf);vivre(r,d,Qr)
 }
 function finBrouette(S){for(const o of [...S.charge||[],...S.butin||[],...S.reste9||[]])if(o.pris11){o.g.visible=true;o.g.removeFromParent()}}
 const finPorte=S=>{if(S.vantail){gate=0;swingGate()}}
 A9.panier={debut(S,p){E.oter(S,p);deposer(p);if(p.agonie?.tronc)p.agonie.tronc=p.agonie.tronc;auSol(p,'panier',.45);p.sonne=0},pas(S,p,x){p.mine9=x<1?'surpris':x%5.6<4?'furieux':'triste'}}
 // ---- Se tendre la main ---------------------------------------------------------------------------------------------------------------------------------------------------
 // g relève p : il pose ses armes, tend la main, tire ; puis ils se serrent la main et lèvent le bras ensemble.
 Object.assign(FL,{
  donne:apparat.outils.film([0,{w:0}],[.45,{a:[-.62,.06,-.22],b:[.10,-.10,-.88],c:{rx:-.40,bas:.16,tx:.18}}],[9,{}]),
  serre:apparat.outils.film([0,{w:.5}],[.35,{w:1,a:[-.60,.06,-.24],b:[.10,.34,-.84],c:{rx:-.06,tx:.08}}],[9,{}])})
 const monde=(p,i,v)=>p.hands[i].hand.getWorldPosition(v)
 const mainDans=(p,i,v,k)=>{const m=p.mise9,cle=i?'b':'a';if(!m)return;p.body.updateWorldMatrix(true,false);v2.copy(v);p.body.worldToLocal(v2);m[cle]=[mix(m[cle][0],v2.x,k),mix(m[cle][1],v2.y,k),mix(m[cle][2],v2.z,k)]}
 function debutMain(S){const g=S.g,p=S.p;S.etat='vient';S.vols=[];const h=p.h;S.pointe=V();S.bouge=0
  // Face à lui, à portée de main ; s'il est tombé contre un bord, on vient du côté libre.
  let o=null;for(const w of [0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,PI]){const x=p.x-1.42*sin(h+w),z=p.z-1.42*cos(h+w);if(plat(x,z,level(p.x,p.z))){o={x,z,w};break}}o??={x:g.x,z:g.z,w:0};S.face9=h+o.w;S.role(p,[['couche',.9],['tete',99]]);but(S,g,o.x,o.z,S.face9+PI,2.2);S.role(g,[['va',6],['attend',99]])}
 function pasMain(S,X,d){
  const g=S.g,p=S.p,s=S.suites.get(g),dep=()=>S.X-S.quand,e=S.etat,M=S.pointe
  if(e==='vient'){if(s.i>0&&X>2.2){S.etat='tend';S.quand=S.X;deposer(g);S.role(g,[['donne',99]]);S.role(p,[['tendre9',99]])}}
  else if(e==='tend'){p.h+=angleDiff(S.face9,p.h)*min(1,d*5);monde(g,1,M);if(p.agonie){p.agonie.cotemain=1;const k=ease((dep()-.55)/.5);p.body.updateWorldMatrix(true,false);v1.set(.24,.80,-.5);p.body.localToWorld(v1);(p.agonie.vise??=V()).copy(v1).lerp(M,k)}if(dep()>1.9){S.etat='tire';S.quand=S.X;foley(420,160,.12,.14)}}
  else if(e==='tire'){const u=dep();monde(g,1,M);if(p.agonie?.vise)p.agonie.vise.copy(M);if(g.mise9){g.mise9.rx+=.34*ease(u/.4);g.mise9.pz=.10*ease(u/.4)}if(u>.42&&p.k==='agonie'){debout(p);S.role(p,[['serre',99]]);nuage(p,8);cheer(1.1);clameur(1.3);tribunes.ola.prete=0;tribunes.lancerOla?.()}if(u>.95){S.etat='serre';S.quand=S.X;S.role(g,[['serre',99]])}}
  else if(e==='serre'){const u=dep();for(const [q,o] of [[g,p],[p,g]]){face(q,angle(q,o),d,7)}M.set((g.x+p.x)/2,level(g.x,g.z)+1.12+.07*sin(u*11)*clamp(2.2-u),(g.z+p.z)/2);const k=ease(u/.4);mainDans(g,1,M,k);mainDans(p,1,M,k);S.une('poigne',0,()=>{foley(700,260,.08,.2);fight.clink?.(.4,'plaque')});if(u>2.7){S.etat='leve';S.quand=S.X;S.cap9=S.face()
     // Côte à côte, face à l'œil : chacun d'un côté selon où il est déjà.
     const c=cos(S.cap9),n=sin(S.cap9),mx=(g.x+p.x)/2,mz=(g.z+p.z)/2,s9=(g.x-p.x)*c-(g.z-p.z)*n>0?1:-1;S.ordre=s9;but(S,g,mx+s9*.80*c,mz-s9*.80*n,S.cap9,1.7);but(S,p,mx-s9*.80*c,mz+s9*.80*n,S.cap9,1.7);S.role(g,[['va',1.6],['bras9',3.8],['repos',99]]);S.role(p,[['va',1.6],['bras9',3.8],['reverence',3],['repos',99]])}}
  else if(e==='leve'){const u=dep()-1.0;if(u>0&&u<4.2){const k=ease(u/.5)*(1-ease((u-3.6)/.5));M.set((g.x+p.x)/2,level(g.x,g.z)+2.06+.05*sin(u*8),(g.z+p.z)/2);const s9=S.ordre,ig=s9>0?0:1;for(const [q,i] of [[g,ig],[p,1-ig]])if(q.mise9)mainDans(q,i,M,k);S.une('haut',S.quand+1.5,()=>{cheer(1.3);clameur(1.5);fumees.fleurs?.(M.x,M.z,{n:46,duree:1.4});tribunes.ola.prete=0;tribunes.lancerOla?.()})}}
 }
 Object.assign(A9,{
  donne:{libre:1,pas(S,p,x){jouer(p,FL.donne,x);p.mine9='sourire'}},serre:{libre:1,pas(S,p,x){jouer(p,FL.serre,x);p.mine9=x>.8?'rire':'sourire'}},
  tendre9:{debut(S,p,A){deposer(p);E.oter(S,p);auSol(p,'tend',.6);p.sonne=0},pas(S,p,x){p.mine9=x<.7?'surpris':'sourire'}},
  bras9:{pas(S,p,x){const m=jouer(p,FL.repos,.6);m.rx=.08;m.tx=.14;m.ty=0;m.rz=0;p.mine9='rire'}}})
 // ---- À plusieurs --------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Les compagnons d'armes se regroupent autour du vainqueur, croisent leurs fers au-dessus de lui, puis se tapent dans le dos.
 function debutBande(S){const g=S.g,h=S.cap+PI,c=cos(h),n=sin(h);S.role(g,[['va',4],['repos',1.4],['brandir',5.4],['tape',4],['danse',6],['repos',99]]);const o=place(g,angle(g,S.p)+PI,.9);but(S,g,o.x,o.z,h);S.C.amis.forEach((q,i)=>{const s=i?-1:1;but(S,q,o.x+s*1.12*c+.22*n,o.z-s*1.12*n+.22*c,h,3.1);S.role(q,[['va',5],['croise9',max(5.4,0)],[i?'danse':'tape',4],['danse',6],['repos',99]]);q.h11=s});if(S.p.k==='fall'||S.p.k==='agonie')E.vaincu(S,'moue')}
 A9.croise9={pas(S,p,x,d,A,une){const m=jouer(p,FL.brandir,x),s=p.h11||1;m.b=[mix(.30,.30-.18*s,1),1.10,-.34];if(p.point)p.point=[s*.55,1.12];p.floor=level(p.x,p.z)+[1.2,1.9,4.2].reduce((q,t0)=>{const u=(x-t0)/.46;return q+(u>0&&u<1?.32*4*u*(1-u):0)},0);une('clac',.55,()=>{fight.clink?.(1,'arme');foley(1500,500,.08,.2)});p.mine9='rire'},fin:p=>{p.floor=level(p.x,p.z)}}
 // ---- Les scènes -----------------------------------------------------------------------------------------------------------------------------------------------------------------
 // La troupe : le vaincu, les valets et leur charge dans la même image, dès qu'ils sont assez près ; en attendant, la place où ils vont s'arrêter.
 // Pendant qu'il ramasse, le second court partout : l'image ne le suit pas.
 const charge=S=>[...Va.L.filter((v,i)=>v.g.visible&&!(i&&S.bro&&/^(pose|ramasse|saute)$/.test(S.etat))),Va.L[0].g.visible&&(S.bro||S.civ)].filter(Boolean),troupe=(o={})=>(S,u)=>{const p=S.lui||S.p,L=[[p]];if(S.etat==='vient')for(const o of [S.arr,S.arr2])L.push([{...o,floor:level(o.x,o.z),os:1}]);else for(const v of charge(S))if(hypot(v.x-p.x,v.z-p.z)<4.2)L.push([v]);if(p!==S.g&&present9(S.g)&&hypot(S.g.x-p.x,S.g.z-p.z)<5.2)L.push([S.g]);return {L,fin:hypot(p.x,p.z)>16.4,az:(S.capv??S.cap)+mix(o.a0??-.2,o.a1??.25,u),D:mix(o.D??5,o.D1??4.6,u),y:o.y??1.7,vise:o.vise??.72,f:40}}
 // Adieu : le vainqueur devant, eux qui s'en vont au loin. Suivre : on les accompagne vers la porte.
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
  brouette:{pour:'v',titre:'On ramasse les morceaux',quand:C=>porte9(C)&&(C.morceaux||C.tronc)?14:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['repos',7.4],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutBrouette(S)},pas:pasBrouette,fin(S){finPorte(S);finBrouette(S)},
   plans:[[7.4,troupe()],[5.4,suit({D:5.2,D1:4.8,y:1.5,vise:.7})],[5.6,adieu()],[5.5,Vu.heros({fixe:1})],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  // ---- Défaites ----
  main:{pour:'d',titre:'Une main tendue',quand:C=>!C.melee&&!C.debout&&C.bras&&C.mains&&!C.tronc&&!C.morceaux?1:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3,k:.6})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1,k:.6})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.heros({de:S=>S.p})],[6,Vu.large()]],boucle:3},
  porte:{pour:'d',titre:'Aux bons soins des valets',quand:C=>porte9(C)&&!C.tronc&&!C.p.sanstete11?1:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['quatre',10.8],['repos',99]]);S.role(S.p,[['couche',99]]);debutCiviere(S)},pas:pasCiviere,fin:finPorte,
   plans:[[6.2,troupe()],[5.8,suit({D:5,D1:4.4,y:1.35})],[5.4,suit({a0:2.2,a1:1.8,D:4.6,D1:4.2,y:1.4})],[5.5,Vu.heros()],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  morceaux:{pour:'d',titre:'En pièces détachées',quand:C=>porte9(C)&&(C.morceaux||C.tronc)?14:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutBrouette(S)},pas:pasBrouette,fin(S){finPorte(S);finBrouette(S)},
   plans:[[7.4,troupe()],[5.6,suit({D:5.2,D1:4.8,y:1.5,vise:.7})],[5.4,suit({a0:2.2,a1:1.8,D:4.8,D1:4.4,y:1.4,vise:.7})],[5.5,Vu.heros()],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  leurbande:{pour:'d',titre:'Trop nombreux…',quand:C=>C.amis.length?8:0,debut(S){debutBande(S)},plans:[[6,Vu.bas({a0:-.6,a1:0})],[6,Vu.large({k:.4,D:6.8,D1:6})],[5.5,Vu.heros({tous:1,fixe:1,D:4.8,D1:4.3})],[5.5,Vu.bas({a0:.5,a1:.1})],[6.5,Vu.haut()],[6,Vu.dos({D:5.2,D1:4.8})]],boucle:4}
 })
 // L'œil regarde la scène de côté : les valets entrent par un bord de l'image, le vaincu est au milieu, le vainqueur leur laisse la place et se tient derrière lui.
 function ecarter9(S){
  const p=S.p,g=porte(21),h=atan2(g.x-p.x,g.z-p.z),libre=k=>{let n=0;for(const e of [2.5,4.5]){const x=p.x+e*sin(k),z=p.z+e*cos(k);n+=hypot(x,z)>18?2:level(x,z)-level(p.x,p.z)>.1?1:0}return n},[k]=[h+PI/2,h-PI/2].sort((u,v)=>libre(u)-libre(v)||abs(angleDiff(u,S.cap))-abs(angleDiff(v,S.cap))),e=angleDiff(h+PI,k+PI)>0?1:-1;S.capv=k
  let o=null;for(const w of [.5,.85,.15,1.25,-.25,1.7]){const x=p.x+sin(k+PI+e*w)*2.1,z=p.z+cos(k+PI+e*w)*2.1;if(plat(x,z,level(p.x,p.z))){o={x,z};break}}o??=S.g;but(S,S.g,o.x,o.z,null,2.4)}
}
//@@ acharne.js
'use strict'
// L'acharnement. Le rival est K.-O. : la victoire est jugée, notée et payée une seule fois, tout de suite. Mais la main reste au joueur : il peut frapper encore,
// sauter, tourner autour. Le corps tressaute, l'armure vole, une lame tranche là où elle tombe : bras, jambes, tête, puis le buste en deux ; le marteau aplatit ;
// le pied et le poing secouent, sans jamais rien couper. Tout reste jouet : coupes nettes, morceaux ronds que l'on pousse (debris.js), aucune entraille.
// « Sang et membres » coupé : ni sang ni coupure, seulement l'armure, la poussière, des étoiles et des plumes.
// Un bandeau le dit, avec « Terminer » ; sans coup pendant six secondes, la fin vient d'elle-même. Jamais tant que l'on frappe.
// Ni récompense ni pénalité : aucun signal de coup ne part d'ici. Pas en leçon, pas à deux joueurs, pas au gala ; à plusieurs, pour le dernier tombé.
const acharne={on:true,actif:false,p:null,n:0,vide:0,attente:6,debut:5,t:0,z:{},tete:null,voile:0}
{
 const A=acharne,{repere,ici,vers,tourne,duCorps,etatDe,cote9:cote11}=empoigne.outils,P=agonie.poses,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),alea=(a,b)=>a+(b-a)*Math.random(),dom=typeof document.createElement==='function'&&!!document.body
 lourds10.tete11=[3.4,.7] // une tête roule longtemps
 const peut=p=>A.on&&!R.software&&bot&&!wire&&p!==a&&a.hp>0&&!a.hors&&!roam?.active&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)&&!agonie.epargne
 // ---- Entrer, sortir --------------------------------------------------------------------------------------------------------------------------
 // game.js demande au moment du K.-O. : si l'on prend la suite, la manche ne se ferme pas.
 fight.acheve=p=>{if(!peut(p))return false;Object.assign(A,{actif:true,p,n:0,vide:0,t:0,z:{},voile:0,vise:null,dit:0,nus:new Map(),coup:-1});A.S={y:0,vy:0,r:0,vr:0,f:0,ph:Math.random()*9,vx:0,vz:0,vh:0,plat:0,ecrase:0,ve:0};if(melee.actif)melee.cibler(p);bandeau();return true}
 fight.gisant=p=>A.actif&&p===A.p
 const couche=p=>p.k==='agonie'&&p.agonie?.phase==='acharne'
 function finir(){if(!A.actif)return;A.actif=false;A.vise=null;bandeau();closing=max(closing,1e-4)} // l'horloge de la manche fait le reste : résultat, puis épilogue
 A.finir=finir
 // Fini sans fermer la manche : nouveau duel, ville, menu.
 function oublier(){A.actif=false;A.p=null;A.S=null;A.voile=0;bandeau()}
 // ---- Le corps, en morceaux nommés ----------------------------------------------------------------------------------------------------------------
 // Chaque partie est un segment dans le monde, lu sur la pose affichée. perdu : il n'y a plus rien là.
 const L9=['tete','torse','brasG','brasD','jambeG','jambeD'],segs=Object.fromEntries(L9.map(z=>[z,{z,a:V(),b:V(),r:.2}]))
 const parti=z=>z==='tete'?!!A.p.sanstete11:z.startsWith('jambe')&&A.p.tronc10||A.p.corps?.perdu.has(z)
 function relever(){
  const p=A.p,o=etatDe(p).vu,S=segs;duCorps(S.tete.a,o,0,.86,0);duCorps(S.tete.b,o,0,1.0,0);S.tete.r=.44;duCorps(S.torse.a,o,0,p.tronc10?.28:.0,0);duCorps(S.torse.b,o,0,.52,0);S.torse.r=.34
  for(const i of [0,1]){const s=cote11(i),b=S[i?'brasD':'brasG'],j=S[i?'jambeD':'jambeG'];duCorps(b.a,o,s*.46,.45,0);b.b.copy(o.M[i]);b.r=.17;duCorps(j.a,o,s*.222,-.06,0);j.b.copy(o.P[i]);j.r=.19}
  return Object.values(S).filter(s=>!parti(s.z))
 }
 const proche=(s,x,z,v)=>{const ax=s.b.x-s.a.x,az=s.b.z-s.a.z,k=clamp(((x-s.a.x)*ax+(z-s.a.z)*az)/(ax*ax+az*az||1));v.copy(s.a).lerp(s.b,k);return hypot(v.x-x,v.z-z)-s.r}
 // La partie que l'on vise : la plus proche de l'endroit où tombera le coup, devant soi, du côté où pousse le pouce. Le buste passe après les membres.
 function viser(k){
  const c=controls(),h=c.strength>.35?c.dir:a.h,l=k==='kick'?.8:1.15,x=a.x-l*sin(h),z=a.z-l*cos(h);let m=9,o=null
  for(const s of relever()){let e=proche(s,x,z,v1)+.12*proche(s,a.x,a.z,v2);if(s.z==='torse')e+=.34;if(s.z==='tete')e+=.05;if(e<m){m=e;o={z:s.z,P:v1.clone()};o.P.y=v1.y}}
  return o
 }
 // ---- Couché : une pose à nous, qui rebondit, roule et s'aplatit --------------------------------------------------------------------------------------
 // S : y et vy le rebond, r et vr le roulis, f le fouet des membres, vx vz vh la glissade, ecrase le choc de la masse, plat ce qu'il en reste.
 P.gisant=(p,o,G9,d)=>{const S=G9.ach||A.S;(G9.ventre?P.ventre:P.dos)(p,o,G9,d||.016);if(!S)return
  const h=p.h,x=S.ph,bas=S.plat*.10;o.b.y+=S.y-bas*.4;if(abs(S.r)>.001){q1.setFromAxisAngle(v3.set(sin(h),0,cos(h)),S.r);o.q.premultiply(q1);o.k.premultiply(q1)}
  for(const i of [0,1]){const s=cote11(i),f=S.f;o.M[i].y+=S.y+f*abs(sin(x*1.1+i*1.9))*.55;ici(v1,s*.12*f*sin(x*1.7),0,-.22*f*abs(sin(x+i)));ici(v2,0,0,0);o.M[i].add(v1.sub(v2));o.P[i].y+=S.y*.8+f*abs(sin(x*1.3+i*2.3))*.38}}
 const etat0=()=>({phase:'acharne',quoi:'acharne',pose:'gisant',i:0,passe:.3,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9})
 function etendre(){ // la chute est finie : le corps est à nous
  const p=A.p,G9=p.agonie;if(couche(p))return true
  if(p.k==='fall'){if(p.u<.56||p.air||p.alt>.02)return false;p.agonie=etat0();p.agonie.ach=A.S;Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null});return true}
  if(p.k==='agonie'&&G9){if(G9.phase==='mort'&&G9.t>.5||G9.phase!=='mort'&&G9.phase!=='tronc'&&G9.phase!=='vit'){G9.ventre=G9.pose==='ventre';G9.pose='gisant';G9.i=(G9.i||0)+1;G9.passe=.25;G9.phase='acharne';G9.ach=A.S;return true}return G9.phase==='tronc'&&G9.pose!=='glisse'?(G9.ventre=true,G9.pose='gisant',G9.i++,G9.passe=.3,G9.phase='acharne',G9.ach=A.S,true):false}
  return false
 }
 function bouger(d){
  const p=A.p,S=A.S;S.ph+=d*21*(.3+S.f);S.f*=Math.exp(-d*4.2);S.vy-=17*d;S.y+=S.vy*d;if(S.y<0){S.y=0;if(S.vy<-1.5){poussiere11(p.x+.4*sin(p.h),p.z+.4*cos(p.h),{n:7,v:1.6,taille:.3,force:.5,haut:.5,rayon:.4});foley(300,80,.12,.18);S.vy*=-.33;S.f=max(S.f,.25)}else S.vy=0}
  S.vr+=(-S.r*70-S.vr*8)*d;S.r+=S.vr*d;S.ve+=((S.plat-S.ecrase)*190-S.ve*13)*d;S.ecrase+=S.ve*d;p.body.scale.set(1+.20*S.ecrase,1+.05*S.ecrase,1-.44*S.ecrase)
  const l=hypot(S.vx,S.vz);if(l>.05){const x=p.x+S.vx*d,z=p.z+S.vz*d;if(hypot(x,z)<radius-1&&abs(level(x+.7*sin(p.h),z+.7*cos(p.h))-p.floor)<.12&&abs(level(x-.5*sin(p.h),z-.5*cos(p.h))-p.floor)<.12){p.x=x;p.z=z}else S.vx=S.vz=0;const f=Math.exp(-d*4.6);S.vx*=f;S.vz*=f;if((S.tr=(S.tr||0)+l*d)>.3){S.tr=0;poussiere11(p.x,p.z,{n:2,v:.8,taille:.3,force:.4,haut:.3})}}
  p.h+=S.vh*d;S.vh*=Math.exp(-d*5)
 }
 const poussiere11=(x,z,o)=>fumees.poussiere?.(x,level(x,z),z,o)
 // ---- Frapper ---------------------------------------------------------------------------------------------------------------------------------------------
 const voisines={tete:['torse'],torse:['brasG','brasD'],brasG:['torse'],brasD:['torse'],jambeG:['jambeD','torse'],jambeD:['jambeG','torse']}
 const milieu=(z,v)=>{relever();const s=segs[z];return v.copy(s.a).lerp(s.b,z.startsWith('bras')?.6:.5)}
 function frapper(kind,h=a.dir){
  const p=A.p;if(!couche(p)||A.coup===a.act&&kind!=='onde')return false;A.coup=a.act
  const o=A.vise&&!parti(A.vise.z)?A.vise:viser(kind)||{z:'torse',P:milieu('torse',v1).clone()},S=A.S,c=p.corps,arme=kind==='hit'?(a.armed?a.weapon:'hands'):kind,lame=kind==='hit'&&a.armed&&(blades.has(arme)||arme==='spear'),masse=arme==='hammer'||kind==='slam'||kind==='onde',G9=a.k==='hit'&&a.geste
  let z=o.z;const X=o.P,fort=masse?1.6:kind==='kick'?1.05:kind==='rush'?1.3:kind==='barrel'?1.4:arme==='hands'?.62:arme==='axe'?1.2:.9,info={q:a,kind:'acharne',h,weapon:arme,geste:G9||null,cote:a.cote||1};A.n++;A.vide=0
  // Le corps répond : il saute, les membres fouettent, il roule du côté du coup ; le pied le fait glisser et tourner.
  const lat=(X.x-p.x)*cos(p.h)-(X.z-p.z)*sin(p.h),lon=-(X.x-p.x)*sin(p.h)-(X.z-p.z)*cos(p.h);S.vy=max(S.vy,1.5+1.15*fort);S.f=min(1.2,S.f+.45*fort);S.vr+=clamp(-lat*3-sin(h-p.h)*1.4,-4,4)*fort
  const pousse=kind==='kick'?3.1:kind==='rush'?3.8:kind==='barrel'?2.6:masse?.5:.7;S.vx-=sin(h)*pousse;S.vz-=cos(h)*pousse;S.vh+=clamp(lon*cos(h-p.h+PI/2)*1.5,-3.4,3.4)*(kind==='kick'||kind==='rush'?1:.35)
  const k=A.z[z]=(A.z[z]||0)+1,fer=c&&c.fer[z]>0
  if(masse){S.ve+=7.5;S.plat=min(.62,S.plat+.13)}
  // Ce qui saute, ce qui se coupe.
  let fait='';const tombe=q=>{if(c&&c.fer[q]>0){c.fer[q]=0;signal('bare',{p,z:q,...info,kind:'sol'});fait='fer'}}
  if(fer){if(masse||lame||k>1||kind==='rush'||kind==='barrel')tombe(z);else cabosser(p,z,X,arme==='hands'?'hands':arme,{force:1,h});if(masse)for(const q of voisines[z])if(!parti(q)&&Math.random()<.75)tombe(q)}
  else if(lame&&gore)fait=trancher(z,k,h,info,arme)
  else if(z==='tete'&&!parti('tete')){marquer(p,'choc',a.cote||1,1);if(k%2===0)sauterDent(p)}
  else if(typeof marquerCorps==='function'&&z!=='tete')marquerCorps(p,z,'choc')
  effets(X,h,kind,arme,{lame,masse,fait,fort,z});reagir();A.vise=null;return true
 }
 A.frapper=frapper
 // Les conseils du combat n'ont plus lieu d'être : seuls le « K.-O. » et le héraut parlent encore.
 {const s0=say;say=(...x)=>{if(!A.actif||A.parle||!A.t)s0(...x)}}const dire=(...x)=>{A.parle=1;try{say(...x)}finally{A.parle=0}}
 // Une lame, sur la peau nue : le membre part au premier coup ; la tête aussi ; le buste au troisième, et seulement s'il manque déjà deux morceaux. La lance, plus fine, demande un coup de plus.
 function trancher(z,k,h,info,arme){
  const p=A.p,c=p.corps,m=(A.nus.get(z)||0)+1,faut=arme==='spear'?2:1;A.nus.set(z,m)
  if(z==='torse'){const manque=c.perdu.size+(p.sanstete11?1:0);if(m>=3&&manque>1&&!p.tronc10&&tronc10.fendre){fendre11(h);return 'buste'}c.coups.torse=min(2,c.coups.torse+1);signal('cut',{p,z,n:c.coups.torse,...info,kind:'sol'});return 'plaie'}
  if(m<faut){signal('cut',{p,z,n:1,...info,kind:'sol'});return 'plaie'}
  if(z==='tete'){decapiter(h);return 'tete'}
  c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;if(z==='brasG'&&hasShield(p)){p.ecu=false;signal('shield',{p,...info})}if(z==='brasD'&&p.armed)fight.unhand?.(p,h,2.4)
  signal('lost',{p,z,...info});const o=[...heap].reverse().find(x=>x.kind==='membre'&&x.owner===p&&!x.vu11);if(o){o.vu11=true;const M=milieu(z,v2);o.g.position.set(M.x,max(o.g.position.y,p.floor+.4),M.z);o.v.set(-sin(h)*1.5+alea(-.9,.9),alea(3.2,4.3),-cos(h)*1.5+alea(-.9,.9))}return 'membre'
 }
 // ---- La tête ---------------------------------------------------------------------------------------------------------------------------------------------------
 // Elle quitte le corps avec ses cheveux, sa barbe et sa mine : un objet comme un autre, qui roule. Le vrai cou garde une coupe nette, elle aussi.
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
 // ---- Le buste en deux : les mêmes moitiés que le coup de grâce debout (tronc.js), séparées au sol --------------------------------------------------------------
 function fendre11(h){
  const p=A.p,s=a.cote||1,{G9,cb,ch,haut9}=tronc10.fendre(p,h,s,true);if(p.agonie)p.agonie.tronc=true
  const o=toss(G9,[.4,.45,.3],G9.position.clone(),G9.quaternion.clone(),[-sin(p.h)*1.5-sin(h)*.5,2.6,-cos(p.h)*1.5-cos(h)*.5],{owner:p,kind:'membre',spin:1.2,quoi:'bas'});o.droit10=haut9.clone();o.vu11=true;A.S.vx+=sin(p.h)*2.1;A.S.vz+=cos(p.h)*2.1
  for(let i=0;i<2;i++)saignee.ouvrir({p,o,noeud:cb,y:.03,quoi:'tronc',leve:.7,force:1.1,dehors:[alea(-.3,.3),alea(-.3,.3)],fixe:true});saignee.ouvrir({p,noeud:ch,y:.03,quoi:'bout',leve:.05,force:1})
 }
 // ---- Ce que l'on voit, ce que l'on entend ------------------------------------------------------------------------------------------------------------------------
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
 // Le public suit : il scande, puis certains se cachent les yeux ; le héraut finit par soupirer.
 const mots=[[3,'La victoire est déjà à toi !'],[6,'Il a compris.'],[9,'Le héraut soupire…'],[12,'Je crois qu’il a VRAIMENT compris.'],[16,'Un enfant demande quand ça finit.'],[20,'Même les corbeaux regardent ailleurs.'],[26,'Le sable porte plainte.'],[34,'On va manquer de brouettes.'],[45,'Le héraut est parti dîner.']]
 function reagir(){
  const n=A.n;tribunes.joie[0]=min(1.5,tribunes.joie[0]+(n<7?.5:.16));cheer(n<7?.75:.35);if(n===2){tribunes.ola.prete=0;tribunes.lancerOla?.()}Object.assign(cohue.saut,{t,f:n<5?.5:.8,h:atan2(A.p.x,A.p.z),k:0});A.voile=clamp((n-4)/7)*.8
  const m=mots.find(x=>x[0]===n);if(m){A.dit=t+.55;A.mot=m[1]}bandeau()
 }
 // ---- L'horloge ------------------------------------------------------------------------------------------------------------------------------------------------------------
 listeners.push((name,e)=>{
  if(name==='mend'){recoller(e.p);e.p.body.scale.set(1,1,1);return}
  if(name==='round'||name==='town'){for(const p of fighters){recoller(p);p.body.scale.set(1,1,1)}oublier();return}
  if(name==='gore'&&!e.on){for(const p of fighters)recoller(p);return}
  if(A.tete)A.tete.life=1e9 // les vieux débris s'effacent, pas elle
  if(name==='act'&&A.actif&&e.p===a&&couche(A.p)){
   if(!['hit','kick','rush'].includes(e.k))return;const o=A.vise=viser(e.k);if(!o)return;const L=hypot(o.P.x-a.x,o.P.z-a.z);if(L<3.4){a.dir=atan2(a.x-o.P.x,a.z-o.P.z);if(e.k==='kick')a.tir10={vers10:a.dir,frappe10:''}}return}
  if(name!=='tick')return
  if(!A.actif){if(A.p?.agonie?.phase==='acharne'&&A.S&&!roam.active)bouger(e.d);return}
  const p=A.p,d=e.d;A.t+=d;if(A.t>.1)juger();apparat.outils.grains.vit(d);if(!p||p.hp>0||p.absent){finir();return}
  p.pose9=0;a.tenue=1;a.rushReady=min(a.rushReady,t);if(typeof recul==='object')a.jambes=recul.reserve;for(const q of fighters)if(q!==a&&q!==p&&!q.hors){q.wait=9;q.guarding=false;q.mine9='rire'}
  if(typeof hintIn==='number'&&hintIn>0)hintIn=max(hintIn,.5);if(A.dit&&t>A.dit){A.dit=0;dire(A.mot,2.2);if(A.n===9){tone(330,196,.7,'sine',.06);foley(500,220,.6,.05)}}
  if(!fingers.size){const k=min(1,d*1.7);pitch=mix(pitch,max(pitch,.62),k);if(camera.aspect>1)zoom=mix(zoom,min(zoom,6.5),k);if(fight.locked)yaw+=1.9*d} // l'œil monte et s'écarte un peu plus que la vue verrouillée : le corps couché se voit à côté de l'épaule
  if(!etendre()){A.vide=0;return}bouger(d);p.mine9=p.sanstete11?'sonne':A.S.f>.3?'aie':'ko';toucher()
  // Le temps sans coup : il s'arrête pendant un geste, un saut, un tonneau levé.
  if(a.k&&a.k!=='fall'||a.air||a.carry||aiming)return;A.vide+=d;const T0=A.n?A.attente:A.debut;if(dom){const k=clamp(1-A.vide/T0);if(abs(k-A.montre)>.02){A.montre=k;boite?.style.setProperty('--reste',k.toFixed(3))}}if(A.vide>=T0&&a.k!=='fall')finir()
 })
 // La lame tombe : la partie qu'elle touche vraiment, sinon celle que l'on visait au moment où le geste arrive au sol.
 function toucher(){
  if(a.done||!['hit','kick','rush'].includes(a.k)||!A.vise)return;const u=a.u,g=a.geste?gestes[a.geste]:null,tot=a.k==='hit'?(g?g.at[0]-.05:.30):a.k==='kick'?.34:rushStart,tard=a.k==='hit'?(a.geste==='plongeant'?.64:g?mix(g.at[0],g.at[1],.7):.50):a.k==='kick'?.47:.70;if(u<tot)return
  const L=proche(segs[A.vise.z],a.x,a.z,v3),portee=a.k==='hit'?fight.reach(a)+.25:a.k==='kick'?1.5:.75
  if(a.k==='hit'&&a.armed&&a.sword.visible){const S=relever(),l=allonge9[a.weapon]||1.3;a.sword.updateWorldMatrix(true,false);let m=.10,o=null;for(let i=1;i<8;i++){a.sword.localToWorld(v1.set(0,0,-mix(.3,l,i/7)));for(const s of S){const ax=v2.subVectors(s.b,s.a),k=clamp(v3.subVectors(v1,s.a).dot(ax)/(ax.lengthSq()||1)),e=v3.copy(s.a).addScaledVector(ax,k).distanceTo(v1)-s.r;if(e<m){m=e;o={z:s.z,P:v3.clone()}}}}if(o){if(o.z!=='torse'||A.vise.z==='torse')A.vise=o;a.done=true;frapper('hit');return}}
  if(u>=tard&&L<portee){a.done=true;frapper(a.k)}
 }
 // Tout ce qui viendrait frapper le corps par une autre voie (onde du marteau, plongeon, tonneau) passe par ici ; aucune règle du combat ne s'en mêle.
 {const i0=impact;impact=(p,h,force,objet=false,kind=objet?'barrel':'hit')=>{if(A.actif&&p===A.p){if(objet||kind==='onde'||kind==='slam'){A.coup=-1;A.vise=null}frapper(kind,h);return true}if(A.actif&&p===a)return false;return i0(p,h,force,objet,kind)}}
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>A.actif&&q===A.p?false:t0(p,q,u,L)}
 {const f0=fight.able;fight.able=(p,k,ask)=>A.actif&&p===a&&k==='grip'?false:f0?f0(p,k,ask):true}
 {const s0=fight.strike;fight.strike=p=>{if(A.actif&&p===a&&couche(A.p)&&!p.next&&!armless(p)&&(!touch||touch.done))p.next={k:'plongeant'};s0(p)}} // sans geste choisi, le coup tombe de haut
 {const c0=agonie.clore;agonie.clore=d=>{if(!A.actif)c0(d)}} // coupé en deux d'un coup de grâce : la main reste au joueur, ici aussi
 // On marche tout contre le corps, de la tête aux pieds, sans jamais le traverser ; on peut sauter par-dessus.
 {const c0=contacts;contacts=(...r)=>{
  const p=A.p;if(!A.actif||!p||!couche(p))return c0(...r);terrain(a);if(a.air||abs(a.floor-p.floor)>.5)return
  const s=sin(p.h),c=cos(p.h),l0=p.tronc10?-.1:-.72,l1=p.sanstete11?.75:1.05,u=clamp((a.x-p.x)*s+(a.z-p.z)*c,l0,l1),x=p.x+u*s,z=p.z+u*c,dx=a.x-x,dz=a.z-z,L=hypot(dx,dz)||.001,need=.74;if(L<need){a.x+=dx/L*min(need-L,.06);a.z+=dz/L*min(need-L,.06);terrain(a)}}}
 {const l0=fight.label;fight.label=()=>A.actif&&couche(A.p)&&!a.k?'Frappe':l0?.()||''}
 // ---- Le bandeau --------------------------------------------------------------------------------------------------------------------------------------------------------------------
 let boite=null,ecrit='',mots11=null
 if(dom){boite=make('div','triomphe');boite.id='triomphe';boite.hidden=true;boite.setAttribute('role','status');const m=make('div','mots'),h=make('b'),s=make('small'),q=make('button','fini');q.type='button';q.id='terminer';q.textContent='Terminer';h.textContent='Victoire !';mots11=s;m.append(h,s);boite.append(m,q);document.body.append(boite)
  q.addEventListener('click',()=>{if(A.actif&&!paused){tone(660,990,.1,'triangle',.07);finir()}})}
 function bandeau(){
  if(!boite)return;const on=A.actif;if(boite.hidden===on){boite.hidden=!on;document.body.classList.toggle('acharne',on);A.montre=1;boite.style.setProperty('--reste',1)}if(!on)return
  const n=A.n,x=n?(n>1?n+' coups de plus':'Un coup de plus'):'Frappe encore, si tu veux';if(x!==ecrit){ecrit=x;mots11.textContent=x;boite.classList.remove('tape');void boite.offsetWidth;if(n)boite.classList.add('tape')}
 }
 A.bandeau=bandeau
 // Un tonneau lancé sur lui le touche aussi : le jeu, lui, ne vise plus un corps couché.
 listeners.push((name,e)=>{if(name==='tick'&&A.actif&&couche(A.p))for(const o of barrels)if(o.state==='air'&&!o.spent&&o.y<A.p.floor+1.1&&hypot(o.x-A.p.x-.3*sin(A.p.h),o.z-A.p.z-.3*cos(A.p.h))<1.05){o.spent=true;o.vy=2.2;o.vx*=-.2;o.vz*=-.2;A.coup=-1;A.vise=null;frapper('barrel',o.dir??a.h)}})
}
//@@ effigie.js
'use strict'
// L'effigie. Ton chevalier pris au jeu lui-même, figé dans une pose, puis taillé dans le calcaire ou coulé dans le bronze : ton heaume, ton cimier, ton écu, ta lame,
// les gravures de ton armure, et ta cape sculptée à part, en vrais plis épais, ta broderie en relief dans le drapé.
//   effigie12.poses            { clef : { nom, note, faire(o), cape, veut } } : ce que font le corps, les mains, les pieds, la lame et l'écu ; repère : pieds en y=0, face vers -z, x à sa droite
//   effigie12.fondre(spec)     suite de petits pas qui rend { pres, loin, haut, boite } : la statue d'un seul tenant, en deux finesses ; spec : { look, pose, nu, sansarme }
//   effigie12.matiere()        la matière commune : pierre, bronze, bronze doré, d'après uFonte ; chaque point porte son creux, son arête et la part de ciel qu'il voit
//   effigie12.patine(k)        règle la matière : 'pierre', 'bronze', 'dore'
// Rien ici ne touche au combat ; rien ne bouge : une fois fondue, la statue est un seul appel de dessin.
const effigie12={poses:{},toile:null,u:null,mat:null,rangs:{pierre:0,bronze:1,dore:2}}
{
 const E=effigie12,Q=()=>new T.Quaternion(),e1=new T.Euler(),q1=Q(),q2=Q(),q3=Q(),v1=V(),v2=V(),v3=V(),v4=V(),m1=new T.Matrix4(),m3=new T.Matrix3(),ax=V(),pl=V(),mi=V(),ha=V(),cote=i=>i?1:-1
 // ---- Le modèle : un chevalier de coulisse. Il n'est dans la scène que le temps d'une pose ------------------------------------------------
 let modele=null
 const appeler=look=>{const p=modele??=Object.assign(fighter(blue),{light:1});Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,geste:null,cote:0,armed:true,air:null,ride:null,pose:null,point:null})
  if(!p.root.parent)world.add(p.root);p.root.visible=true;p.root.position.set(0,0,0);p.root.rotation.set(0,0,0);if(p.outfit!=='armure')wear(p,'armure',true);dress(p,{...starter,...look});return p}
 const congedier=p=>{p.root.visible=false;for(const o of [p.root,p.shadow,p.accents.stars,p.accents.swipe])o?.parent?.remove(o)}
 // ---- La pose ------------------------------------------------------------------------------------------------------------------------------
 // o : b bassin, q buste, k hanches, h tête ; M mains, C coudes (vers où), P chevilles, G genoux (vers où), F pieds ; lame, ecu, objets.
 const neuf=()=>({b:V(0,.712,0),q:Q(),k:Q(),h:Q(),M:[V(),V()],C:[V(),V()],P:[V(),V()],G:[V(),V()],F:[Q(),Q()],lame:null,ecu:null,objets:[],terrasse:1,arme:'sword'})
 const outils=o=>({
  corps(x,y,z,rx=0,ry=0,rz=0,part=.35){o.b.set(x,y,z);o.q.setFromEuler(e1.set(rx,ry,rz,'YXZ'));o.k.setFromEuler(e1.set(rx*part,ry*.5,rz*.3,'YXZ'));return this},
  tete(rx=0,ry=0,rz=0){o.h.setFromEuler(e1.set(rx,ry,rz,'YXZ'));return this},
  // La main i (0 gauche, 1 droite), dans le repère du buste, ou du sol si « sol ». Le coude va vers c.
  main(i,x,y,z,c=[cote(i)*.8,-.6,.5],sol=false){const M=o.M[i].set(x,y,z);if(!sol)M.applyQuaternion(o.q).add(o.b);o.C[i].set(...c);if(!sol)o.C[i].applyQuaternion(o.q);return this},
  pied(i,x,z,{y=0,g=[cote(i)*.15,.05,-1],rx=0,ry=-cote(i)*.16}={}){o.P[i].set(x,.151+y,z);o.G[i].set(...g).normalize();o.F[i].setFromEuler(e1.set(rx,ry,0,'YXZ'));return this},
  // La lame : vers où elle pointe, vers où regarde son tranchant. L'écu au bras : sa face et son haut.
  lame(d,t9=[-1,0,0]){o.lame={d:V(...d).normalize(),t:V(...t9)};return this},
  ecu(face,haut=[0,1,0]){o.ecu={f:V(...face).normalize(),h:V(...haut)};return this},
  // Ce que l'on pose à part : l'épée plantée, l'écu appuyé contre une pierre.
  posee(quoi,p,d,t9){o[quoi+'0']={p:V(...p),d:V(...d).normalize(),t:V(...t9)};return this},
  objet(f){o.objets.push(f);return this}})
 // Le bras et la jambe : deux os de trente-quatre centimètres, un pli du côté voulu. Mêmes articulations que knight.js et empoignade.js.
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
  // L'arme en main, l'écu au bras : le poing se ferme autour de la poignée (tenir, figurines.js).
  p.sword.visible=!!o.lame;if(o.lame)p.sword.quaternion.copy(inv).multiply(viser(q2,o.lame.d,o.lame.t));p.shield.visible=!!o.ecu
  if(o.ecu){v3.copy(o.ecu.f).negate();v1.crossVectors(o.ecu.h,v3).normalize();v2.crossVectors(v3,v1);p.shield.quaternion.copy(inv).multiply(q2.setFromRotationMatrix(m1.makeBasis(v1,v2,v3)));p.shield.position.set(0,0,-.129).applyQuaternion(p.shield.quaternion)}
  p.sheath.visible=!o.lame&&!o.lame0&&o.arme==='sword';for(const m of p.hands)m.garde9=null;if(figurines.pret&&!R.software)tenir(p,1)
  // La jupe se plie devant les cuisses levées ; les jambes, elles, restent où la pose les met.
  if(typeof ajuster==='function'){const e=p.emp9;p.emp9={actif:true};p.plis9=null;ajuster(p,0);p.emp9=e}
  r.updateMatrixWorld(true)
 }
 // ---- Les formes d'une pièce, en trois finesses, et l'arête de chaque point ------------------------------------------------------------------
 const formes={heaume:(k,n)=>stock('heaume-'+k,()=>forgeHead(k),n),
  ecu:(k,b9,n)=>{const arme=k==='ecu'||k==='targe',e=blasons[b9]?b9:'croix';return stock('ecu-'+k+(arme?'-'+e:''),()=>forgeShield(k,arme&&blasons[e].art),n)},
  cimier:(k,h,n)=>{const c=k==='eventail'&&frontPris9.has(h)?'-court':'',m=mariages[h]===k&&figurines.recettes.has(h)&&figurine('cimier-'+k+'-'+h,n);return m||stock('cimier-'+k+c,()=>forgeCrest(k+c),n)},
  arme:(p,k,n)=>{const f=facon9(p,k);return stock('arme'+k+(f?'-'+f:''),()=>forgeWeapon(k,f),n)},
  garde:(p,n)=>{const f=facon9(p,'sword');return stock('poignee'+(f?'-'+f:''),()=>poignee9(f),n)},
  corps:(p,n)=>p.coupe&&figurine('suit-'+p.coupe,n)||stock('suit',forgeSuit,n)}
 E.formes=formes
 // La part d'arête de chaque point, de 0 (creux) à 1 (bosse) : le bronze s'y polit, la pierre s'y éclaircit. Relevée une fois par forme.
 const aretes=new WeakMap()
 function arete(g){
  let A=aretes.get(g);if(A)return A;const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,n=P.length/3,J=g.attributes.skinIndex,ch=new Int32Array(n),vu=new Map();let k=0
  for(let i=0;i<n;i++){const c=((Math.round((P[i*3]+3)*2200)*16384+Math.round((P[i*3+1]+3)*2200))*16384+Math.round((P[i*3+2]+3)*2200))*32+(J?J.getX(i):0);let q=vu.get(c);if(q===undefined)vu.set(c,q=k++);ch[i]=q}
  const NX=new Float32Array(k*3),S=new Float32Array(k),W=new Float32Array(k);for(let i=0;i<n;i++)for(let c=0;c<3;c++)NX[ch[i]*3+c]+=N[i*3+c];for(let i=0;i<k;i++){const l=hypot(NX[i*3],NX[i*3+1],NX[i*3+2])||1;for(let c=0;c<3;c++)NX[i*3+c]/=l}
  for(let t9=0;t9<I.length;t9+=3)for(let e=0;e<3;e++){const a9=I[t9+e],b9=I[t9+(e+1)%3],p=ch[a9],q=ch[b9];if(p===q)continue;const x=P[b9*3]-P[a9*3],y=P[b9*3+1]-P[a9*3+1],z=P[b9*3+2]-P[a9*3+2],l=hypot(x,y,z)||1;S[p]+=(NX[p*3]*x+NX[p*3+1]*y+NX[p*3+2]*z)/l;W[p]++;S[q]-=(NX[q*3]*x+NX[q*3+1]*y+NX[q*3+2]*z)/l;W[q]++}
  A=new Float32Array(n);for(let i=0;i<n;i++)A[i]=clamp(.5-1.15*S[ch[i]]/max(1,W[ch[i]]));aretes.set(g,A);return A}
 // ---- Ce qui ramasse les pièces ---------------------------------------------------------------------------------------------------------------
 class Coulee{
  constructor(){this.L=[]}
  // g : une forme ; W : sa place ; os : les matrices des articulations ; role : une teinte pour toute la pièce ; matiere : 0 celle de la statue, 1 bronze, 2 doré, 3 pierre, quoi que devienne la statue.
  pose(g,W,{os=null,role=null,ton=1,matiere=0,plis=null,uv=null,plaque=false,roles=null}={}){if(g?.attributes?.position?.count>3)this.L.push({g,W:W.clone(),os:os&&os.map(b=>b.clone()),role,ton,matiere,plis,uv,plaque,roles});return this}
  forme(){let r;const g=this.couler();while(!(r=g.next()).done);return r.value}
  // La même, par petits pas : quelques milliers de points à la fois.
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
 // Deux coulées n'en font qu'une : la statue, et ce qui orne son socle (dont l'ombre des creux vient de la seule courbure).
 const souder=(A,B)=>{if(!B)return A;const n=A.attributes.position.count,m=B.attributes.position.count,G=new T.BufferGeometry();for(const k in A.attributes){const a9=A.attributes[k],b9=B.attributes[k],x=new Float32Array((n+m)*a9.itemSize);x.set(a9.array);x.set(b9.array,n*a9.itemSize);G.setAttribute(k,new T.BufferAttribute(x,a9.itemSize))}const a9=A.index.array,b9=B.index.array,I=n+m>65535?new Uint32Array(a9.length+b9.length):new Uint16Array(a9.length+b9.length);I.set(a9);for(let i=0;i<b9.length;i++)I[a9.length+i]=b9[i]+n;G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingSphere();G.computeBoundingBox();A.dispose();B.dispose();return G}
 E.souder=souder
 // Une partie seulement de la forme, triée par teinte : ce qui est mince et découpé (les plumes) ne s'allège pas, il se trouerait.
 const partage=(G,choix)=>{const D=G.attributes.dye.array,X=G.index.array,L=[[],[]];for(let i=0;i<X.length;i+=3)L[choix(D[X[i]*3])?1:0].push(X[i],X[i+1],X[i+2]);return L.map(I=>{const vu=new Map(),R9=[],J=I.map(i=>{let k=vu.get(i);if(k===undefined){vu.set(i,k=R9.length);R9.push(i)}return k}),g=new T.BufferGeometry();for(const k in G.attributes){const o=G.attributes[k],s=o.itemSize,x=new Float32Array(R9.length*s);R9.forEach((i,q)=>{for(let c=0;c<s;c++)x[q*s+c]=o.array[i*s+c]});g.setAttribute(k,new T.BufferAttribute(x,s))}g.setIndex(new T.BufferAttribute(R9.length>65535?new Uint32Array(J):new Uint16Array(J),1));return g})}
 const plume=k=>k===hue.plumeA||k===hue.plumeB
 function* alleger(G,but){
  if(typeof alleger11!=='function'||G.index.count/3<=but)return G;const [A,B]=partage(G,plume);let b9=B.index.count/3,P=B;if(b9>but*.34){P=yield* alleger11(B,floor(but*.34));if(P!==B)B.dispose();b9=P.index.count/3}
  const C=yield* alleger11(A,but-b9);if(C!==A)A.dispose();G.dispose();return b9?souder(C,P):(C.computeBoundingBox(),C)}
 // ---- L'ombre des creux : le volume est rangé dans une grille, et chaque point regarde vingt-huit directions ------------------------------------
 // Rend par petits pas ; écrit dans « fonte » : x ce qui reste de lumière, z la part du ciel (où la pluie coule).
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
 // ---- La cape : un drapé sculpté ------------------------------------------------------------------------------------------------------------------
 // vent : vers où il chasse l'étoffe (à sa droite si positif) ; souffle : 0 elle tombe, 1 elle claque derrière ; plis : combien ; long : sa longueur ; sol : la hauteur où elle se pose.
 function drape(p,{vent=.3,souffle=.5,plis=5,creux=1,long=1,phase=.4,sol=-9,serre=0,ouvre=0}={},nu,nv){
  const W=p.cape.matrixWorld,L0=.985*long,dos=[];let y=0,z=0,x=0;for(let j=0;j<=nv;j++){const v=j/nv,th=mix(.06,1.18*souffle,ease(v*1.12))+.26*souffle*sin(v*5.6+phase*2)*ease(v*2);dos.push([x,y,z]);const s=L0/nv;y-=cos(th)*s;z+=sin(th)*s;x+=vent*(.2+1.35*v)*s*(.55+.45*sin(v*3.1+.4))}
  const larg=v=>(.32+.168*v)*(1+(.30*souffle+ouvre)*v*v-serre*v),garde=v=>.118+.095*ease(v/.46)+.115*ease((v-.46)/.33),au=(u,v,out)=>{ // u de -1 à 1, v de 0 (col) à 1 (ourlet)
   const j=min(nv-1,floor(v*nv)),k=v*nv-j,A=dos[j],B=dos[j+1],l=larg(v),ph=u*PI*plis*.5*(1+.10*v*sin(u*1.7+phase))+phase+.9*v*vent,c=cos(ph),pli=abs(c)*1.9-.95+.30*cos(ph*2+1.1*u+phase),am=(.014+.074*v**1.25)*creux*(1-.35*u*u),ourlet=.020*sin(ph*2+.7)*v**3
   const X=mix(A[0],B[0],k)+u*l+.030*v*sin(ph*2)*creux,Y=mix(A[1],B[1],k)+.114*u*u*v*.9-.030*v*c+ourlet,Z=.044+.05*v+mix(A[2],B[2],k)+pli*am-.092*u*u*(1-.2*v)-.10*souffle*v*u*u;return out.set(X,Y,max(Z,garde(v)-.092*u*u+pli*.012*v))}
  const e=.013,nb=(nu+1)*(nv+1),Po=[],Ni=[],a9=V(),b9=V(),c9=V(),d9=V(),n9=V(),P=[],N=[],U=[],I=[],K=[],mettre=(q,n,u,v,k)=>{P.push(q.x,q.y,q.z);N.push(n.x,n.y,n.z);U.push(u,v);K.push(4,k,0)}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv;au(u,v,a9);au(min(1,u+.012),v,b9);au(max(-1,u-.012),v,c9);b9.sub(c9);au(u,min(1,v+.012),c9);au(u,max(0,v-.012),d9);c9.sub(d9);n9.crossVectors(c9,b9).normalize();Po.push(a9.clone().applyMatrix4(W));Ni.push(n9.clone().transformDirection(W))}
  // Sur ce qui la porte (un sol, une croupe), l'étoffe se pose et s'étale au lieu de traverser.
  for(let q=0;q<nb;q++){const w=Po[q],S=typeof sol==='function'?sol(w.x,w.z):sol,d=S+.018-w.y;if(d>0){w.y=S+.018+.010*sin(w.x*21+w.z*13);if(typeof sol!=='function')w.z+=d*.55;Ni[q].lerp(up,clamp(d*9)).normalize()}}
  for(const f of [1,-1])for(let q=0;q<nb;q++){const n=Ni[q];mettre(v1.copy(Po[q]).addScaledVector(n,f*e),v2.copy(n).multiplyScalar(f),f>0?(q%(nu+1))/nu:-1,f>0?floor(q/(nu+1))/nv*metier.haut:-1,f>0?1:.86)}
  const S=(i,j)=>j*(nu+1)+i;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=S(i,j),b=S(i,j+1),c=S(i+1,j),d=S(i+1,j+1);I.push(a,b,c,c,b,d,nb+a,nb+c,nb+b,nb+c,nb+d,nb+b)}
  // L'ourlet : un vrai bord épais, un bourrelet tout du long.
  const bord=[];for(let j=0;j<=nv;j++)bord.push([0,j]);for(let i=1;i<=nu;i++)bord.push([i,nv]);for(let j=nv-1;j>=0;j--)bord.push([nu,j]);const o=P.length/3;bord.forEach(([i,j])=>{const q=S(i,j),n=Ni[q],d=v3.copy(Po[q]).sub(Po[S(clamp(i,1,nu-1),min(j,nv-1))]);if(d.lengthSq()<1e-8)d.set(0,-1,0);d.addScaledVector(n,-d.dot(n)).normalize();for(let k=0;k<5;k++){const h=PI*(k/4-.5),s=sin(h),c=cos(h);mettre(v1.copy(Po[q]).addScaledVector(n,-s*e*1.7).addScaledVector(d,c*e*1.9),v2.copy(n).multiplyScalar(-s).addScaledVector(d,c),-1,-1,1.1)}})
  for(let r=0;r<bord.length-1;r++)for(let k=0;k<4;k++){const a=o+r*5+k,b=a+5;I.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('dye',new T.Float32BufferAttribute(K,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g
 }
 E.drape=drape
 // ---- Ce qui monte sur le socle avec toi : la monture, la bête, la prise --------------------------------------------------------------------------------------------
 const roleCheval=[hue.peau,hue.crin,hue.os,hue.leather,hue.brass,hue.metal,hue.cloth,hue.trim,hue.bright],roleBete=Object.assign([hue.peau,hue.lining,hue.os,hue.bright,hue.gold,hue.cloth,hue.plumeB,hue.plumeA,hue.plumeA,hue.leather],{ech:255,ton:1.275})
 const osDe=m=>m.skeleton.bones.map((b,i)=>new T.Matrix4().multiplyMatrices(b.matrixWorld,m.skeleton.boneInverses[i])),rendre=(g,m)=>{world.remove(g);m.material.dispose();m.skeleton.dispose()}
 // Le cheval se cabre. Le tronc bascule, les jambes sont résolues depuis leurs sabots (leg, haras.js), et le cavalier suit le dos : R est sa place.
 function cabrer(look){
  const kind=look.monture&&look.monture!=='pied'?look.monture:purse.owned.monture.find(k=>k!=='pied')||'bai',g=new T.Group();world.add(g);const s=new Steed(kind,g,{cape:look.cape,blason:look.blason});s.place(0,0,0,0);s.still();const b=s.b,F=mountScale,repos=new T.Matrix4().makeScale(F,F,F).multiply(new T.Matrix4().makeTranslation(b.tronc.rest.x,b.tronc.rest.y,b.tronc.rest.z))
  b.tronc.position.set(0,1.34,.12);b.tronc.rotation.set(.62,0,0);b.bassin.rotation.set(-.16,0,0);b.encolure.rotation.set(-.42,.10,0);b.nuque.rotation.set(-.34,.12,.04);b.tete.rotation.set(.10,.06,0);b.machoire.rotation.x=.24;b.oreilleG.rotation.set(-.3,0,0);b.oreilleD.rotation.set(-.3,0,0);for(let i=1;i<6;i++)b['queue'+i].rotation.set([.55,.30,.02,-.22,-.30][i-1],0,.09*sin(i*1.3));b.drapeAv.rotation.x=.55;b.drapeAr.rotation.x=-.30
  b.tronc.updateMatrix();b.bassin.updateMatrix();trunkInv.copy(b.tronc.matrix).invert();rumpInv.copy(b.bassin.matrix).invert();[[-.16,1.16,-.90,1.25,1],[.17,1.44,-1.02,.95,1],[-.21,0,.20,0,0],[.21,0,.46,0,0]].forEach(([x,y,z,c,air],i)=>s.leg(legSet[i],x,y,z,c,air));g.updateMatrixWorld(true)
  return {s,g,R:b.tronc.matrixWorld.clone().multiply(repos.invert())}}
 function percher(kind,x,z,h,cible,k=1.12){
  const F=menagerie9.formes.get(kind);if(!F)return null;const g=new T.Group();g.position.set(x,0,z);g.rotation.y=h;g.scale.setScalar(k);world.add(g);g.updateMatrixWorld(true);const B=new (estDragon10(kind)&&typeof Dragon==='function'?Dragon:Bete)(F,g,{cape:'azur'});B.suite=99;B.vise={x:cible[0],y:cible[1],z:cible[2]};B.veut.assis=1;for(let i=0;i<90;i++){B.suite=99;B.veut.assis=1;B.clin=3;g.updateMatrixWorld(true);B.vivre(1/60);B.pose()}g.updateMatrixWorld(true);return {g,B}}
 // La plus belle prise de l'album, à sa vraie taille, ou presque : le bronze aussi exagère un peu.
 const prise=()=>{const L=typeof album==='object'?Object.entries(album).filter(([k])=>k!=='botte').sort((p,q)=>q[1].best-p[1].best)[0]:null;return L?{id:L[0],long:clamp(L[1].best/100*1.15,.62,1.75)}:{id:'sardine',long:.62}}
 const poissonner=(C,W)=>{const {id,long}=prise(),A=forme9(id,2),n=A.n??A.P.length/3,g=new T.BufferGeometry(),K=new Float32Array(n*3);for(let i=0;i<n;i++){K[i*3]=hue.bright;K[i*3+1]=clamp(.55+.6*(A.K[i*3+1]||0),.5,1.1)}let a9=9,b9=-9;for(let i=2;i<A.P.length;i+=3){a9=min(a9,A.P[i]);b9=max(b9,A.P[i])}
  g.setAttribute('position',new T.Float32BufferAttribute(A.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.N,3));g.setAttribute('dye',new T.BufferAttribute(K,3));const I=[...A.I];for(let i=0;i<A.I.length;i+=3)if(A.Q[A.I[i]*4+2]===1)I.push(A.I[i],A.I[i+2],A.I[i+1]);g.setIndex(I);const k=long/max(.05,b9-a9);C.pose(g,W.clone().multiply(new T.Matrix4().makeScale(k,k,k)).multiply(new T.Matrix4().makeTranslation(0,0,-(a9+b9)/2)))}
 // ---- La terrasse : le rocher sous ses pieds, sur sa plinthe ------------------------------------------------------------------------------------------
 // De la pierre taillée : des pans plats et francs, chacun ses trois sommets. tas : des couronnes de points empilées, de comptes différents, cousues pan par pan.
 const roche=(M,graine)=>{
  const r9=dice(graine*7+1),al=k=>(r9()-.5)*k;M.color(hue.wood)
  const pan=(A,B,D,o)=>{let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=hypot(x,y,z);if(l<1e-7)return;let s=1/l,L=[A,B,D];if(x*o[0]+y*o[1]+z*o[2]<0){s=-s;L=[A,D,B]}const q=M.n;for(const p of L)M.vert(p[0],p[1],p[2],x*s,y*s,z*s,0,0,0,0,0,1);M.tri(q,q+1,q+2)}
  const coudre=(A,B,o)=>{const a9=A.length,b9=B.length;if(a9<2){for(let j=0;j<b9;j++)pan(A[0],B[j],B[(j+1)%b9],[0,1,0]);return}const hA=k=>A[k%a9][3]+tau*floor(k/a9),hB=k=>B[k%b9][3]+tau*floor(k/b9);let i=0,j=0;while(i<a9||j<b9)if(j>=b9||i<a9&&hA(i+1)<hB(j+1)){pan(A[i%a9],A[(i+1)%a9],B[j%b9],o(A[i%a9]));i++}else{pan(A[i%a9],B[j%b9],B[(j+1)%b9],o(B[j%b9]));j++}}
  // forme : le contour, 1 pour un rond ; plat : combien de couronnes, en partant du haut, regardent le ciel plutôt que le dehors.
  const tas=(X0,Z0,RX,RZ,Q,C,haut,{forme=()=>1,plat=Q.length-3,jeu=.08}={})=>{const K=Q.map((q,k)=>Array.from({length:C[k]},(_,i)=>{const h=(i+(k%2)*.5+al(.55))*tau/C[k],b=k?q*forme(h)*(1+.05*sin(h*5+graine)+.035*sin(h*9-graine*1.7))*(1+al(jeu)):0,x=X0+RX*b*sin(h),z=Z0-RZ*b*cos(h);return [x,haut(k,x,z),z,h]}));for(let k=0;k<K.length-1;k++)coudre(K[k],K[k+1],p=>[(p[0]-X0)*2,k<plat?1.6:.3,(p[2]-Z0)*2])}
  return {al,tas}}
 // Le bloc tel qu'il arrive de la carrière, déjà dégrossi : des épaules commencent à venir sous le heaume.
 const brut=(M,{w=1.2,h=1.1,d=1.3,graine=11}={})=>{const {al,tas}=roche(M,graine),e=.62,carre=a9=>1/(abs(sin(a9))**(2/e)+abs(cos(a9))**(2/e))**(e/2),Y=[1,.985,.93,.80,.62,.42,.22,.06,-.02],Q=[0,.40,.74,.93,1.0,.97,1.02,1.04,1.05];tas(0,0,w/2,d/2,Q,[1,7,14,19,22,22,24,24,24],k=>h*Y[k]+(k&&k<8?al(h*(k<3?.035:.10)):0),{forme:carre,plat:2,jeu:.075})}
 // plats : [x, z], sous les bottes, le roc est à fleur ; bosses : [x, z, rayon, hauteur], une pierre qui se dresse (où planter l'épée, où poser le pied).
 function rocher(M,{rx=.92,rz=.92,bosses=[],plats=[],n=40,ep=.17,graine=3}={}){
  const fin=n>30,{al,tas}=roche(M,graine)
  const libre=(x,z)=>{let w=1;for(const [a9,b9] of plats)w=min(w,ease((hypot(x-a9,z-b9)-.16)/.20));return w},bas=fin?[-.034,-ep*.55,-ep]:[-.05,-ep],Q=fin?[0,.19,.37,.54,.70,.84,.955,1.02,1.04]:[0,.36,.70,.94,1.03],C=fin?[1,6,11,16,20,25,30,30,30]:[1,6,11,16,16],t9=Q.length-bas.length
  tas(0,0,rx,rz,Q,C,(k,x,z)=>k<t9?-.005+libre(x,z)*(al(.062)-.004):bas[k-t9]+(k<Q.length-1?al(.045):0))
  for(const [x,z,r,h] of bosses)tas(x,z,r*.92,r*.92,[0,.55,.82,1.05],fin?[1,7,10,12]:[1,5,7,7],k=>[h,h-.006,h*.66,-.03][k]+(k===2?al(.05):k===1?al(.012):0))
  M.lathe(0,-ep-.115,0,[[1.075,0],[1.095,.012],[1.095,.050],[1.075,.062],[1.040,.074],[1.030,.092],[1.045,.104],[1.050,.120],[.99,.128],[.86,.130]],hue.trim,0,n,{sx:rx*1.03,sz:rz*1.03});return M
 }
 E.rocher=rocher
 // Ce qui accompagne une pose, taillé avec les outils de l'armurier.
 const tonneau=(M,x,z,{r=.25,h=.44,y=0,ry=0,couche=false}={})=>M.at(x,y+(couche?r*1.06:0),z,ry,()=>{const T9=()=>{const n=12,prof=[[.84,0],[.97,.24],[1.03,.5],[.97,.76],[.84,1]];for(let i=0;i<n;i++)M.lathe(0,0,0,prof.map(([a,b])=>[a*r,b*h]),hue.wood,0,2,{from:tau*(i+.04)/n,arc:tau*.92/n});M.lathe(0,0,0,prof.map(([a,b])=>[a*r*.965,b*h]),hue.ink,0,16);for(const k of [.10,.30,.70,.90]){const b=(1.03-.76*(k-.5)**2)*r;M.lathe(0,k*h,0,[[b,-.024],[b+.013,-.020],[b+.013,.020],[b,.024]],hue.trim,0,18)}M.lathe(0,h*.955,0,[[.82*r,0],[0,.002]],hue.wood,0,16);M.lathe(0,.03*h,0,[[0,-.002],[.82*r,0]],hue.wood,0,16);for(const q of [-.45,0,.45])M.box(q*r,h*.962,0,.012,.010,1.5*r*sqrt(max(0,1-q*q)),hue.ink)};couche?M.at(0,0,-h/2,0,T9,{rx:PI/2}):T9()})
 const bloc=(M,x,y,z,w,h,d,{ry=0,c=hue.wood}={})=>M.at(x,y,z,ry,()=>M.patch((u,v)=>{const a=tau*u,q=(1+.06*sin(a*3+1)+.03*sin(a*7)),e=.72,s=sin(a),k=cos(a),X=Math.sign(s)*abs(s)**e*w/2*q,Z=-Math.sign(k)*abs(k)**e*d/2*q,t9=v<.12?mix(1.04,1,v/.12):v<.80?1:v<.92?mix(1,.93,(v-.80)/.12):mix(.93,0,(v-.92)/.08),Y=v<.12?0:v<.80?mix(.02,h*.93,(v-.12)/.68):v<.92?mix(h*.93,h,(v-.80)/.12):h;return [X*t9,Y+.012*sin(X*17+Z*13)*(v>.1?1:0),Z*t9,v<.1?.7:1]},24,11,c,{out:[0,h/2,0]}))
 E.tailler={tonneau,bloc,brut}
 const pointe=(o,p,d)=>v1.copy(p).addScaledVector(d,allonge9.sword) // où finit la lame
 // ---- Les poses -------------------------------------------------------------------------------------------------------------------------------------------
 const P12=E.poses,rien=[];Object.assign(P12,{
  ciel:{nom:'L’épée au ciel',note:'Le bras levé, la cape au vent. On te voit de loin.',cape:{vent:.42,souffle:.62,plis:6,phase:.5},
   faire(o,q){q.corps(.02,.716,.01,.07,.16,-.05).tete(.16,-.20,.04).main(1,.64,1.05,-.17,[.9,-.25,.35]).lame([.10,1,-.13],[-1,0,.2]).main(0,-.60,.20,-.36,[-.9,-.5,.45]).ecu([-.46,.05,-.88]).pied(0,-.27,-.26,{ry:.10}).pied(1,.31,.19,{ry:-.46,g:[.35,0,-1]})}},
  tonneau:{nom:'Un pied sur le tonneau',note:'La lame sur l’épaule, comme après une bonne journée.',cape:{vent:-.18,souffle:.34,plis:5,phase:1.2},
   faire(o,q){q.corps(.03,.712,.10,-.06,-.14,.03).tete(.07,.30,-.03).pied(0,-.23,-.40,{y:.43,ry:.12,g:[-.42,.25,-1]}).pied(1,.29,.22,{ry:-.42,g:[.35,0,-1]}).main(0,-.36,.99,-.40,[-.9,.1,.3],true).main(1,.55,.20,-.36,[.9,-.5,.3]).lame([.17,.86,.50],[-1,.1,.1]).objet(M=>tonneau(M,-.24,-.42,{r:.27,h:.43}))}},
  pensif:{nom:'Assis, pensif',note:'Tu réfléchis à quelque chose. Personne n’ose demander à quoi.',cape:{vent:.10,souffle:.16,plis:5,phase:.2,sol:.02,ouvre:.25,creux:.8},
   faire(o,q){q.corps(0,.70,.20,-.40,.10,.02,.12).tete(-.06,-.14,.10).pied(1,.25,-.24,{ry:-.12,g:[.25,.5,-1]}).pied(0,-.27,-.44,{ry:.20,g:[-.3,.5,-1],rx:.10}).main(1,.21,.53,-.50,[.55,-.85,.2]).main(0,-.33,.86,-.22,[-.9,.1,.5],true)
    q.posee('lame',[-.66,1.18,.12],[.16,-.98,.10],[.2,0,1]).posee('ecu',[.72,.44,.20],[.86,.26,-.42],[-.25,1,.12]).objet(M=>{bloc(M,0,-.01,.26,.98,.47,.74);bloc(M,.16,-.02,-.62,.42,.10,.26,{ry:.3})})}},
  garde:{nom:'Appui sur l’épée',note:'Les deux mains sur le pommeau. La ville peut dormir.',cape:{vent:.06,souffle:.12,plis:6,phase:0,creux:1.1},
   faire(o,q){q.corps(0,.716,.05,-.02,0,0).tete(-.02,.12,0).pied(0,-.29,-.06,{ry:.34,g:[-.35,0,-1]}).pied(1,.29,-.02,{ry:-.34,g:[.35,0,-1]}).main(1,.045,1.12,-.56,[.9,-.6,.2],true).main(0,-.05,1.18,-.55,[-.9,-.6,.2],true).lame([.0,-1,-.03],[-1,0,0]).posee('ecu',[-.62,.42,-.30],[-.62,.22,-.76],[.20,1,-.10])},bosses:[[0,-.58,.34,.17]]},
  genou:{nom:'Un genou à terre',note:'Derrière l’épée plantée, le salut des preux.',cape:{vent:.12,souffle:.22,plis:6,phase:.8,sol:.0,ouvre:.30},
   faire(o,q){q.corps(0,.50,.10,-.13,0,0,.4).tete(-.10,.05,0).pied(1,.27,.52,{y:.01,rx:-1.25,ry:-.04,g:[.25,-.5,-1]}).pied(0,-.27,-.26,{ry:.12,g:[-.25,.5,-1]}).main(1,.05,.97,-.50,[.9,-.35,.3],true).main(0,-.055,1.03,-.50,[-.9,-.35,.3],true).lame([0,-1,-.05],[-1,0,0])},bosses:[[0,-.55,.36,.30]]},
  salut:{nom:'Le salut',note:'La lame devant la visière, droit dans les yeux.',cape:{vent:-.30,souffle:.44,plis:6,phase:.9},
   faire(o,q){q.corps(0,.716,.02,.04,-.10,0).tete(.05,.10,0).main(1,.27,.56,-.60,[.8,-.75,.2]).lame([-.06,1,-.05],[-1,0,.3]).main(0,-.60,.06,-.24,[-.9,-.5,.5]).ecu([-.74,.04,-.66]).pied(0,-.24,-.14,{ry:.22}).pied(1,.28,.12,{ry:-.40,g:[.3,0,-1]})}},
  combat:{nom:'En garde',note:'L’écu devant, la lame prête. Avis aux amateurs.',cape:{vent:-.34,souffle:.58,plis:6,phase:.1},
   faire(o,q){q.corps(.0,.645,.04,-.16,-.42,.02).tete(.10,.38,0).main(0,-.24,.42,-.60,[-.8,-.7,.2]).ecu([-.05,.08,-1]).main(1,.72,.72,.16,[.8,-.3,.8]).lame([-.10,.62,-.78],[-1,.2,0]).pied(0,-.24,-.44,{ry:.06,g:[-.2,.1,-1]}).pied(1,.36,.36,{ry:-.66,g:[.6,.1,-1]})}},
  triomphe:{nom:'Le triomphe',note:'Un pied sur le heaume de quelqu’un. Tu ne diras pas de qui.',cape:{vent:.30,souffle:.70,plis:6,phase:1.5},
   faire(o,q){q.corps(.02,.716,.08,.12,-.06,.03).tete(.22,.10,0).pied(0,-.24,-.38,{y:.40,ry:.10,g:[-.40,.25,-1]}).pied(1,.30,.20,{ry:-.42,g:[.35,0,-1]}).main(1,.70,1.03,-.10,[.9,-.2,.4]).lame([.24,1,-.05],[-1,0,.2]).main(0,-.72,.98,-.14,[-.9,-.2,.4]).objet((M,C)=>C.pose(formes.heaume('bec',1),m1.compose(V(-.25,.235,-.42),q1.setFromEuler(e1.set(.36,.55,-.30,'YXZ')),V(.62,.62,.62)).clone(),{ton:.96}))}},
  charge:{nom:'La charge',note:'Un pas de plus, et tu descendais du socle.',cape:{vent:.10,souffle:.98,plis:6,phase:.6,creux:1.1},
   faire(o,q){q.corps(0,.735,-.12,-.46,.20,.02).tete(.34,-.16,0).main(0,-.34,.44,-.50,[-.9,-.5,.2]).ecu([-.10,-.12,-1],[0,1,-.35]).main(1,.68,.40,.10,[.7,.1,.9]).lame([-.02,.30,-1],[-1,.3,0]).pied(0,-.22,-.50,{y:.20,rx:.30,ry:.05,g:[-.12,.55,-1]}).pied(1,.25,.46,{y:.055,rx:-.62,ry:-.12,g:[.12,.1,-1]})},bosses:[[-.22,-.56,.34,.205]]},
  croises:{nom:'Les bras croisés',note:'Tu attends. Longtemps s’il le faut.',cape:{vent:-.10,souffle:.20,plis:5,phase:.3},
   faire(o,q){q.corps(0,.716,.02,.08,.10,.02).tete(.10,.20,.03).main(1,-.12,.38,-.56,[.95,-.42,-.05]).main(0,.10,.29,-.62,[-.95,-.42,-.05]).pied(0,-.27,-.12,{ry:.30,g:[-.3,0,-1]}).pied(1,.29,.08,{ry:-.40,g:[.3,0,-1]})}},
  main:{nom:'La main tendue',note:'Pour relever quelqu’un, ou pour demander une tartine.',cape:{vent:.24,souffle:.30,plis:5,phase:1.0},
   faire(o,q){q.corps(0,.69,-.02,-.20,.06,-.03).tete(.04,.0,.06).main(0,-.24,.24,-.70,[-.7,-.8,.2]).main(1,.60,.02,-.10,[.8,-.4,.7]).lame([.45,-.55,.55],[-1,0,.3]).pied(0,-.24,-.36,{ry:.06,g:[-.2,.1,-1]}).pied(1,.30,.24,{ry:-.40,g:[.3,0,-1]})}},
  dormeur:{nom:'La sieste',note:'Même les héros. Surtout les héros.',cape:{vent:-.12,souffle:.10,plis:4,phase:.7,sol:.0,ouvre:.4,creux:.7},
   faire(o,q){q.corps(0,.275,.10,.20,.06,.05,.0).tete(-.30,.20,.24).pied(0,-.28,-.60,{rx:.55,ry:.42,g:[-.3,1,-.2]}).pied(1,.26,-.40,{ry:-.14,g:[.3,.9,-.6]}).main(0,-.30,.07,-.44,[-.95,-.3,.3]).main(1,.36,.50,-.32,[.9,-.3,.6],true).posee('lame',[.62,.30,.06],[-.25,.10,-1],[0,1,0]).objet(M=>{tonneau(M,0,.60,{r:.33,h:.62,ry:.3});bloc(M,-.62,-.02,.34,.40,.18,.36,{ry:.5})})}}
 })
 // Celles-là demandent d'avoir de la compagnie, ou d'avoir pêché.
 Object.assign(P12,{
  cheval:{nom:'Le grand cabré',note:'Ta monture a exigé d’être dessus aussi. Enfin, dessous.',cape:{vent:.22,souffle:1.0,plis:6,phase:.4,creux:1.1},k:.80,dz:-.02,tour:.62,roc:{rz:.84,rx:.84},veut:()=>purse.owned.monture.length>1,
   faire(o,q){q.corps(0,1.665,.02,-.16,.10,-.04).tete(.12,-.10,.03).pied(0,-.235,-.10,{y:.995,rx:.10,ry:.14,g:[-.42,.12,-1]}).pied(1,.235,-.10,{y:.995,rx:.10,ry:-.14,g:[.42,.12,-1]}).main(1,.62,1.02,-.20,[.9,-.25,.35]).lame([.16,1,-.22],[-1,0,.2]).main(0,-.20,.20,-.56,[-.9,-.7,.2]);o.selle=true}},
  compagnon:{nom:'Avec ton compagnon',note:'De vous deux, c’est lui que l’on vient voir.',cape:{vent:-.20,souffle:.30,plis:5,phase:.9},veut:()=>purse.owned.compagnon.length>1,
   faire(o,q){q.corps(.10,.70,.06,-.04,.22,.03).tete(-.10,.34,.06).pied(0,-.10,-.12,{ry:.20,g:[-.2,.1,-1]}).pied(1,.40,.10,{ry:-.40,g:[.35,0,-1]}).main(0,-.42,.05,-.34,[-.9,-.3,.4]).main(1,.50,.42,-.32,[.9,-.45,.3]).lame([.05,-1,-.04],[-1,0,.2]);o.bete=[-.52,-.34,.10]},bosses:[[.64,-.34,.25,.14]]},
  prise:{nom:'La plus belle prise',note:'Elle était grande comme ça. La preuve, en bronze.',cape:{vent:.14,souffle:.24,plis:5,phase:.3},veut:()=>typeof album==='object'&&Object.keys(album).some(k=>k!=='botte'),
   faire(o,q){q.corps(0,.712,.08,.10,.06,0).tete(.10,-.10,.05).pied(0,-.27,-.12,{ry:.26,g:[-.3,0,-1]}).pied(1,.28,.10,{ry:-.36,g:[.3,0,-1]}).main(0,-.36,.24,-.50,[-.9,-.7,.2]).main(1,.36,.24,-.50,[.9,-.7,.2]).objet((M,C)=>poissonner(C,m1.compose(V(0,1.06,-.66),q1.setFromEuler(e1.set(0,PI/2,.05,'YXZ')),V(1,1,1)).clone()))}}
 })
 for(const k in P12)P12[k].cle=k
 // ---- Fondre : le chevalier, ce qui l'accompagne et son rocher, d'un seul tenant ------------------------------------------------------------------------------
 // Les yeux d'un heaume : deux amandes en relief au fond de la fente, sans quoi la statue serait aveugle.
 const regard=(()=>{let g=null;return ()=>{if(g)return g;const M=new Smith();for(const f of [-1,1])M.patch((u,v)=>{const a=tau*u,h=f*.286+.108*v*cos(a),y=.014+(.046*v*sin(a))*(sin(a)>0?.82:1),r=.505+.020*(1-v*v);return [r*sin(h),y,-r*cos(h),1.25]},16,3,hue.bright,{out:[0,0,.6]});return g=M.suitGeometry()}})()
 // Ce qu'il faut avoir lu avant de fondre : une panoplie voyage encore ? on attend.
 E.prete=(look,pose)=>{if(R.software)return true;if(!figurines.pret)return false;let oui=true;for(const n of [wares.armure.items[look.armure]?.coupe,panoplieDe('heaume-'+look.heaume),panoplieDe('ecu-'+look.ecu)])if(n&&!figurines.recettes.has(n)){demander(n);if(figurines.attendues.has(n))oui=false}
  if(pose==='cheval'&&!yard.ready)oui=false;if(pose==='compagnon'){const k=look.compagnon&&look.compagnon!=='seul'?look.compagnon:purse.owned.compagnon.find(q=>q!=='seul');if(k&&!menagerie9.formes.has(k)){vouloirBete(k);oui=false}}return oui}
 function assemblage(spec,n,pas=false){ // n : finesse, 0 la plus fine ; pas : rend la coulée, à finir par petits pas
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
   if(S.tour){const K=new T.Matrix4().makeRotationY(S.tour);for(const q of C.L)q.W.premultiply(K)} // une monture se regarde de trois quarts
   const M=new Smith(),f0=fineness;fineness=n>1?.5:.8;try{if(!spec.nu)rocher(M,{bosses:S.bosses||rien,plats:o.selle?rien:o.P.filter(p=>p.y<.26).map(p=>[p.x,p.z-.05]),n:n>1?22:44,...S.roc});for(const f of o.objets)f(M,C,{p,o,n})}finally{fineness=f0}if(M.n)C.pose(M.suitGeometry(),Id)
  }finally{congedier(p);if(H)rendre(H.g,H.s.m);if(A9)rendre(A9.g,A9.B.m)}
  return pas?C:C.forme()
 }
 E.assemblage=assemblage
 // Les pièces se forgent une à une avant la pose : l'assemblage n'a plus qu'à les réunir.
 function* forger13(l){
  const look={...starter,...l},p={look,coupe:wares.armure.items[look.armure]?.coupe||''},ci=wares.cimier.items[look.cimier];if(!modele){congedier(appeler(look));yield}
  for(const n of [1,2])for(const f of [()=>formes.heaume(look.heaume,n),()=>ci&&formes.cimier(ci.kind,look.heaume,n),()=>formes.ecu(look.ecu,look.blason,n),()=>formes.corps(p,n),()=>formes.arme(p,'sword',n)]){const g=f();yield;if(g?.index){arete(g);yield}}}
 // spec.orner(C,finesse,look) : ce que le socle porte de métal ; spec.sol : la hauteur du sol sous la statue, pour l'ombre des creux.
 E.fondre=function*(spec){
  const R0=[];if(!R.software)yield* forger13(spec.look);for(const n of [1,2]){const C9=assemblage(spec,n,true);yield;const G=yield* C9.couler();yield;yield* ombrer(G);yield;let O=null;if(spec.orner){const C=new Coulee();spec.orner(C,n,{...starter,...spec.look});if(C.L.length){O=yield* C.couler();const F=O.attributes.fonte.array;for(let i=0;i<F.length;i+=4){F[i]=.34+.62*F[i+1];F[i+2]=.5}}yield}let F9=souder(G,O);yield;F9=yield* alleger(F9,n>1?spec.loin||13000:spec.pres||33000);R0.push(F9);yield}
  if(typeof document==='object'&&!R.software)yield* broder(spec.look);const [pres,loin]=R0;return {pres,loin,haut:pres.boundingBox.max.y,boite:pres.boundingBox}
 }
 // Un ouvrage sans chevalier : le bloc qui attend, dont seul un heaume sort.
 E.couler=function*(faire,{ombre=true}={}){const C=new Coulee();faire(C);const G=C.forme();yield;if(ombre)yield* ombrer(G);return G}
 // Une seule image de relief, en un seul canal : en haut la plaque (1024 sur 512), dessous la broderie de la cape (256 sur 256).
 const toiler=()=>{if(E.toile)return E.toile;const q=E.toile=new T.DataTexture(new Uint8Array(1024*768),1024,768,T.RedFormat);Object.assign(q,{magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:8});if(E.u)E.u.uDrap12.value=q;return q}
 // L : 1024 sur 512 valeurs, une par point : 255 là où le métal est en relief.
 E.graver=L=>{const q=toiler();q.image.data.set(L.subarray(0,1024*512));q.needsUpdate=true}
 // La broderie : la toile de la cape (capes.js) garde son relief dans son quatrième canal. La statue n'en prend que cela.
 E.broder=broder
 function* broder(look){
  const c=wares.cape.items[look.cape]||wares.cape.items.azur,B=blasons[look.blason]||blasons.croix,S=256,D=new Uint8Array(S*S*4);if(typeof tisser!=='function')return
  yield* tisser(S,{main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif||'uni',bord:c.bord||bordures[souche12(look.cape)]||null,art:B.art,or:B.color},D);const t9=toiler(),X=t9.image.data;for(let j=0;j<S;j++)for(let i=0;i<S;i++)X[(512+j)*1024+i]=D[(j*S+i)*4+3];t9.needsUpdate=true}

 // ---- La matière ---------------------------------------------------------------------------------------------------------------------------------------------------
 // Celle des armures (mailles, gravures, écailles gardent leur relief), dont la couleur est reprise de zéro. fonte : lumière du creux, arête, ciel, matière imposée.
 const fonteGLSL=`
  uniform vec4 uFonte,uPoli12,uFanal[2];uniform sampler2D uDrap12;varying vec3 vFig,vMonde12;varying vec4 vFonte;varying vec2 vDrap12;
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
  if(E.mat)return E.mat;const vide=new T.DataTexture(new Uint8Array([70]),1,1,T.RedFormat);vide.needsUpdate=true;const u=E.u={uFonte:{value:new T.Vector4(1,1,.55,0)},uDrap12:{value:E.toile||vide},uPoli12:{value:new T.Vector4(.14,1.25,1.2,.75)},uFanal:{value:[new T.Vector4(0,-9,0,0),new T.Vector4(0,-9,0,0)]}},m=suitMaterial(),avant=m.onBeforeCompile;E.mat=m;m.customProgramCacheKey=()=>'effigie12';m.envMap=mirrorSky||a.cloak?.envMap||null;teindre(m.userData.palette)
  m.onBeforeCompile=S=>{avant(S);Object.assign(S.uniforms,u)
   // Quand il neige (neige.js), le heaume, les épaules et le rocher blanchissent ; ce que le ciel ne voit pas reste nu. Sous la pluie, la pierre fonce.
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
      if(gen12>.5){float p9=dor12*lis12,f=pow(1.-nv,4.),so=smoothstep(.10,.85,ao);vec3 r=reflect(-o,w),m=textureCube(envMap,vec3(flipEnvMap*r.x,r.yz),mix(mix(4.6,2.5,lis12),uPoli12.z,p9)).rgb,q9=m*mix(diffuseColor.rgb*1.55,vec3(1.,.95,.86)*(.35+.65*max(diffuseColor.r,.25)),f*.55)*(.62+.55*f)*mix(.30,1.,so);
       // uPoli12 : ce qui reste de sa couleur propre, la force du reflet, son flou, la part du vrai décor.
       if(p9>.01){float e9=mix(mix(.26,.60,smoothstep(-.75,-.02,r.y)),1.06,smoothstep(.02,.62,r.y));
        #if NUM_DIR_LIGHTS > 0
        float c9=max(0.,dot(r,inverseTransformDirection(directionalLights[0].direction,viewMatrix)));e9+=.55*pow(c9,7.)+1.5*pow(c9,60.);
        #endif
        e9*=mix(1.,.45+1.35*dot(m,vec3(.34,.46,.20)),uPoli12.w)*mix(.30,1.,so);
        q9=mix(q9,e9*mix(mix(vec3(.86,.36,.07),vec3(1.05,.74,.31),smoothstep(.12,.80,e9)),vec3(1.,.93,.74),smoothstep(.95,2.1,e9))*(.86+.40*f)*uPoli12.y,p9);}
       outgoingLight=outgoingLight*mix(mix(1.,.60,lis12),uPoli12.x,p9)+q9*lis12*shine*uFonte.y;}
      #endif
      for(int i=0;i<2;i++){vec3 L=uFanal[i].xyz-vMonde12;float d=dot(L,L);L*=inversesqrt(d);float e=max(0.,dot(w,L)),k=uFanal[i].w*uFonte.w/(.35+d);outgoingLight+=diffuseColor.rgb*vec3(1.,.62,.27)*k*(.12+.88*e)*(.35+.65*ao)+vec3(1.,.72,.38)*k*lis12*pow(max(0.,dot(w,normalize(L+o))),mix(10.,60.,lis12))*e*1.3*ao;}
      float h=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(h>1.05)outgoingLight*=(1.05+(1.-exp(-(h-1.05)*.8))*.5)/h;}
     #include <opaque_fragment>`)}
  return m
 }
 // La valeur de chaque teinte (combien elle renvoie de lumière) et ce que l'or y tient : l'armure, le cimier, les galons se dorent ; le drap et le cuir gardent leur brun.
 const teindre=(pal,tout=0)=>{const g=(k,v,d)=>pal[hue[k]].set(v,v,v,d);for(const k in hue)g(k,1,tout);for(const [k,v,d] of [['metal',1,1],['trim',.86,1],['brass',1.12,1],['gold',1.18,1],['cloth',.92,0],['lining',.84,0],['leather',.70,0],['mail',.92,.35],['ink',.30,0],['bright',1.2,1],['plumeA',1.02,1],['plumeB',.94,1],['ivory',1.1,1],['wood',.80,0],['edge',1.15,1],['core',.98,1],['peau',1,0],['camp',.9,0],['lin',.95,0],['laque',.95,1],['noire',.86,1],['crin',.96,.6],['os',1.04,1],['blanche',1.06,1],['ecaille',1,1],['cuir',1,1],['iris',1.2,1]])g(k,v,max(d,tout))}
 E.teindre=teindre
 // k : 'pierre', 'bronze', 'dore'. plein : l'or partout, même sur la cape. motif : ce qui est gravé dans l'armure.
 E.patine=(k,{plein=0,age,motif}={})=>{const m=E.matiere(),r=E.rangs[k]??1;E.u.uFonte.value.x=r;E.u.uFonte.value.z=age??[.62,.62,.34][r];E.u.uFonte.value.y=[1,1.05,1.12][r];teindre(m.userData.palette,plein);if(motif!==undefined)m.userData.motif.value=motif||0;return m}
}
//@@ visite.js
'use strict'
// La visite. Montrer sa ville à un ami : sur le même appareil, par un code à coller, ou depuis la liste des villes laissées par les autres joueurs.
// C'est une troisième partie (parties.js), tenue en mémoire seulement : l'ami marche, achète, joue, change tout s'il veut ; rien de ce qu'il fait ne s'écrit, et la partie d'avant revient intacte.
//   visite.decrire()             ce que ta ville a de personnel, en un objet
//   visite.code()                le même, en texte à coller (promesse)      visite.lire(texte)  l'inverse (promesse ; rien si le code ne vaut rien)
//   visite.ouvrir(v,{film,soi})  v : une ville décrite ; soi : c'est la tienne, l'ami tient ton chevalier       visite.finir()
//   visite.sujets                ce qui fait une ville : visite.sujets.add('biens') pour un module qui garde quelque chose de visible
//   visite.etapes                les plans du film : visite.etapes.push(()=>[{…}]) pour en ajouter ; un plan : {titre,sous,note,t,lieu,oeil,but}
const visite={active:false,soi:false,hote:null,nom:'',film:null,etapes:[],sujets:new Set(['nid','etages','achats','plumes','lauriers','grandtournoi','album']),pecule:100}
{
 const V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',copie=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),de=n=>(/^[AEIOUYÉÈH]/i.test(n)?'d’':'de ')+n
 V.de=de
 // ---- Une ville en un objet, un objet en un code --------------------------------------------------------------
 V.decrire=()=>{
  const p={};for(const k of V.sujets){const v=partie.volets[k]?.tenir?partie.volets[k].tenir():keep.get(k,null);if(v!==null&&v!==undefined)p[k]=copie(v)}
  const s=p.exploits?.statue;if(s?.look)s.look=armorial12.montre(s.look) // la statue aussi : une figure toute faite, jamais le dessin
  return {v:1,nom:[...purse.name],look:armorial12.montre(myLook()),visage:typeof codeVisage==='function'?codeVisage(visage):'',wins:purse.wins,duels:purse.duels,titre:typeof presente==='object'?presente.monTitre():'',monture:purse.worn.monture,compagnon:purse.worn.compagnon,p}}
 const long=60000,gros=600000 // un code plus long, ou qui se déplie trop, n'est pas lu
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
 // Relue avec méfiance : le chevalier passe par le même contrôle que les codes d'ami, et chaque sujet par celui de sa partie, à l'ouverture.
 function propre(o){
  if(!o||typeof o!=='object'||o.v!==1||!o.p||typeof o.p!=='object'||!Array.isArray(o.nom))return null
  const i=n=>clamp(floor(+n||0),0,31),q={name:[i(o.nom[0]),i(o.nom[1])],look:{},wins:clamp(floor(+o.wins||0),0,1023)};for(const k in starter)q.look[k]=wares[k]?.items[o.look?.[k]]?o.look[k]:starter[k];q.look.blason=blasons[o.look?.blason]&&armorial12.sien(o.look.blason)<0?o.look.blason:'croix' // jamais un dessin à la main : seulement une figure toute faite
  if(typeof o.visage==='string'&&o.visage.length<200&&typeof lireVisage==='function')try{const f=lireVisage(o.visage.toUpperCase().replace(/[^0-9A-Z]/g,''));if(f)q.visage=f}catch{}
  const p={};for(const k of V.sujets)if(o.p[k]!==undefined&&o.p[k]!==null)p[k]=copie(o.p[k]);const s=p.exploits?.statue;if(s?.look&&/^mien/.test(s.look.blason))s.look.blason='croix'
  return {v:1,hote:q,duels:max(0,floor(+o.duels||0)),titre:typeof o.titre==='string'?o.titre.slice(0,40):'',p}}
 V.propre=propre
 // ---- Entrer, sortir -------------------------------------------------------------------------------------------
 V.ouvrir=(o,{film=true,soi=false}={})=>{
  const v=o?.hote?o:propre(o);if(!v||V.active||typeof wire==='object'&&wire)return false
  const avant=partie.courante;partie.garder();carnet.oublier()
  const b=copie(purse);b.coins=V.pecule;delete b.reel;carnet.ecrire('v_bourse',b);carnet.ecrire('v_visage',copie(visage))
  if(v.p.biens&&typeof v.p.biens==='object')v.p.biens={...v.p.biens,caisse:0,jour:typeof jour11==='function'?jour11():0} // chez un hôte, aucun loyer à toucher
  for(const [k,t9] of Object.entries(partie.volets))if(!partie.communs.has(k)&&k!=='bourse'){const x=V.sujets.has(k)?v.p[k]:t9.tenir?.();if(x!==undefined&&x!==null)carnet.ecrire('v_'+k,x)}
  Object.assign(V,{active:true,soi,hote:v.hote,nom:knightName(v.hote.name),prenom:firstNames[v.hote.name[0]],titre:v.titre,duels:v.duels,avant})
  partie.entrer('visite');document.body?.classList?.add('visite11');if(typeof nidFetch==='function')nidFetch()
  if(!roam.active)roam.enter();enseigner(true);signal('visite',{ouverte:true,soi});V.placer({devant:true});if(film)V.tourner(V.plans());else V.accueillir()
  bandeau();return true}
 V.finir=()=>{
  if(!V.active)return false
  if(V.film)V.film.fin(true);V.active=false;enseigner(false);document.body?.classList?.remove('visite11')
  if(V.avant==='libre')partie.sortir();else partie.entrer(V.avant)
  const touches=carnet.oublier().filter(k=>partie.communs.has(k));if(touches.length)partie.relire(touches) // un réglage essayé par l'ami reprend sa place
  bandeau();signal('visite',{ouverte:false});return true}
 // Retour au menu, avec un duel tout prêt derrière, comme à l'ouverture du jeu.
 V.rentrer=()=>veil(()=>{if(!V.finir())return;reset();if(dom&&$('#kit')?.onclick){$('#kit').onclick();accueil.neuf=true;accueil.redire()}})
 // La maison change d'enseigne : ce n'est plus « ta » maison.
 const enseignes=new Map(),sienne=n=>/^Ta maison$/i.test(n)?'Chez '+V.prenom:n.replace(/\b(ta|ton|tes)\b/gi,m=>({ta:'sa',ton:'son',tes:'ses'})[m.toLowerCase()]).replace(/^s/,'S')
 // Une porte dont le nom change tout seul (boîte aux lettres, bâtiment à vendre) garde ce qu'elle dit, tourné pour l'ami.
 function enseigner(oui){
  if(!oui){for(const [d,n] of enseignes)Object.defineProperty(d,'name',n);enseignes.clear();hudKey='';return}
  for(const d of [...doors,...Object.values(rooms),...zones]){const n=Object.getOwnPropertyDescriptor(d,'name');if(!n||enseignes.has(d)||!n.get&&!/\b(ta|ton|tes)\b/i.test(n.value))continue;enseignes.set(d,n);Object.defineProperty(d,'name',n.get?{...n,get(){return sienne(n.get.call(this))}}:{...n,value:sienne(n.value)})}
  hudKey=''}
 // ---- Regarder sans toucher ------------------------------------------------------------------------------------
 const nonTouche=()=>{say(V.soi?'C’est à '+V.prenom+' : on regarde, on ne déplace rien':'Tu es chez '+V.prenom+' : on regarde, on ne déplace rien',2.6);tone(330,247,.16,'triangle',.05)}
 {const avant=openSheet;openSheet=s=>{if(V.active&&s?.mine){nonTouche();return}avant(s)}}
 if(typeof proposer9==='function'){const avant=proposer9;proposer9=q=>{if(V.active){say('Cette porte est encore clouée',2);return}avant(q)}}
 // ---- Se placer --------------------------------------------------------------------------------------------------
 const porte=()=>doors.find(d=>d.id==='logis'),versPlace=d=>{const x=square.x-d.x,z=square.z-d.z,L=hypot(x,z)||1;return [x/L,z/L]}
 V.placer=l=>{
  const sans=f=>{const v=veil;veil=g=>g();try{f()}finally{veil=v}}
  if(l.salle){const k=l.salle,chez=['logis',...Object.keys(devis9)].includes(k),R9=rooms[k];if(roomNow===R9)return
   sans(()=>{if(R9?.bien){if(roomNow)leaveRoom(true);passe=null;const q=biens.liste[R9.bien],p=q.at(0,q.F.bord8-.9);accueil.surPlace(p.x,p.z,q.F.ry+PI);biens.entrer(R9.bien,true);if(k!==q.salle){const o=etages.ouvert;o.push(k);try{etages.aller(k)}finally{o.splice(o.lastIndexOf(k),1)}}}else if(chez){if(!roomNow||!(roomNow===rooms.logis||etages.ouvert.includes(roomNow.k))){if(roomNow)leaveRoom(true);const d=porte();accueil.surPlace(d.x,d.z);enterRoom('logis')}if(k!=='logis')etages.aller(k)}else{if(roomNow)leaveRoom(true);const d=doors.find(o=>o.id===k);if(d)accueil.surPlace(d.x,d.z);enterRoom(k)}})
   if(l.coin){const r=roomNow,q=coinLibre(r);if(q){const w=toWorld(q.x,q.z);a.x=w.x;a.z=w.z;here={x:q.x,z:q.z};l.h=atan2(q.x-r.x,q.z-(r.z-(r.zoom||7.4)*.9));for(const g of a.legs){g.px=null;g.swing=null}a.cape.reset?.()}else l.h=0;a.h=gateAngle+l.h}else a.h=gateAngle+PI;return}
  if(roomNow){sans(()=>leaveRoom(true));passe=null} // sans quoi il marcherait encore vers la porte qu'il vient de passer
  if(l.devant){const d=porte(),[nx,nz]=versPlace(d);if(l.coin){const c=l.cote||1,q=settle({x:d.x+nx*1.25-nz*1.9*c,z:d.z+nz*1.25+nx*1.9*c});l.h=atan2(-nx,-nz);accueil.surPlace(q.x,q.z,l.h)}else{accueil.surPlace(d.x+nx*2.6-nz*1.5,d.z+nz*2.6+nx*1.5,atan2(nx,nz));yaw=gateAngle+atan2(nx,nz);pitch=.14;zoom=7.06}return}
  accueil.surPlace(l.x,l.z,l.h??PI)}
 // Un coin de la salle où il tient sans rien toucher, sur le côté : la pièce passe avant lui.
 const coinLibre=r=>{for(const [u,v] of [...(r.bien?[[.16,-.06],[-.16,-.06],[0,.04]]:[]),[.31,-.2],[-.31,-.2],[.33,.02],[-.33,.02],[.24,-.3],[-.24,-.3],[0,-.3],[0,-.1]]){const p={x:r.x+u*r.w,z:r.z+v*r.d},q=settle({...p},.55);if(hypot(q.x-p.x,q.z-p.z)<.03)return p}return null}
 // Le cercle à ses pieds sert au jeu, pas au film.
 const cercle=oui=>{const o=a.rond11??=a.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 // ---- Le film : ce que la ville a de personnel, plan après plan ---------------------------------------------------
 const doux=u=>u*u*(3-2*u),large=()=>clamp(1.34/max(.4,camera.aspect),1,1.85)
 // Tour d'une salle : l'œil glisse d'un côté à l'autre, du côté où le mur s'efface.
 V.tourSalle=(r,{p=r.dehors?.86:.47,R=r.dehors?9.4:(r.zoom||7.4)*1.16,de:h0=-.55,a:h1=.5,y=.95}={})=>({oeil:u=>{const h=PI+mix(h0,h1,doux(u)),q=R*large()*(1.04-.12*u);return [r.x+sin(h)*cos(p)*q,y+sin(p)*q,r.z+cos(h)*cos(p)*q]},but:()=>[r.x,y,r.z]})
 // Une façade : on cherche d'où elle se voit vraiment. Un arbre, un étal ou le mur d'en face peuvent être devant ; l'œil prend alors le biais, au ras des branches.
 V.facade=(x,z,nx,nz,{loin=8.8,pres=5.4,haut=2.5,y0=2.1,y1=1.75}={})=>{
  const tx=-nz,tz=nx,arbre=(X,Z,Y)=>Y>2.3&&typeof tilleul==='object'&&hypot(X-tilleul.x,Z-tilleul.z)<5.4,point=(f,L)=>[x+(nx*cos(f)+tx*sin(f))*L,z+(nz*cos(f)+tz*sin(f))*L]
  const vues9=[[0,1.3],[-1.9,1.5],[1.9,1.5],[0,2.9],[-1.4,3.6],[1.4,3.6]],note=(f,L,y)=>{const [X,Z]=point(f,L);if(!clearView(X,Z,y,.25))return -9;let n=0;for(const [c,h] of vues9){const BX=x+tx*c+nx*.7,BZ=z+tz*c+nz*.7;let ok=1;for(let i=1;i<14&&ok;i++){const k=i/14,a9=mix(X,BX,k),c9=mix(Z,BZ,k),e=mix(y,h,k);if(k<.86&&!clearView(a9,c9,e)||arbre(a9,c9,e))ok=0}n+=ok}
   // Un tronc en plein cadre gâte la vue, même s'il ne cache pas la porte.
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
  // Sa monture, puis sa maison. Chez un autre, la monture resterait la tienne : on passe.
  if(V.soi&&w.monture&&w.monture!=='pied'&&wares.monture.items[w.monture])L.push({titre:wares.monture.items[w.monture].name,sous:'Sa monture',t:4.8,lieu:{x:-5.4,z:60.6,h:.55},qui:true,debut(){mountUp(a,w.monture,true)},fin(){dismount(a,true)},
   oeil:u=>{const h=PI+mix(.95,.1,doux(u)),q=mix(6.4,5.3,doux(u))*mix(1,large(),.7);return [-5.4+sin(h)*q,mix(1.3,1.9,u),60.6+cos(h)*q]},but:()=>[-5.4,1.65,60.6]})
  // Il se tient à sa porte, du côté où l'œil ne passe pas : sinon son heaume emplit l'image.
  const F9=V.facade(d.x,d.z,nx,nz),loin9=c=>min(...[0,.5,1].map(u=>{const e=F9.oeil(u);return hypot(e[0]-d.x-nx*1.25+nz*1.9*c,e[2]-d.z-nz*1.25-nx*1.9*c)}))
  // Tablette et téléphone couché : le pignon entier, la porte bleue, le grand arbre au bord. Debout, l'image est trop étroite : l'œil cherche sa place.
  const G9=camera.aspect>1.15?{oeil:u=>{const k=doux(u),q=mix(1,large(),.35),x=mix(3.5,2.3,k)*q,z=mix(7.3,5.9,k)*q;return [d.x-nz*x+nx*z,mix(1.75,1.1,k),d.z+nx*x+nz*z]},but:()=>[d.x+nz*.3+nx*.2,3,d.z-nx*.3+nz*.2]}:F9
  L.push({titre:'Sa maison',sous:compte(pieces.length,'pièce','pièces')+(total?' · '+compte(total,'meuble','meubles'):''),t:4.8,lieu:{devant:true,coin:true,cote:G9!==F9?-1:loin9(1)>=loin9(-1)?1:-1},geste:'salut',devant:true,...G9})
  const titres={logis:'La grande salle',cour:'La cour close'};for(const k of pieces){const r=rooms[k],n=pose9(k);L.push({titre:titres[k]||devis9[k]?.titre||r.name,sous:n?compte(n,'objet choisi','objets choisis'):'Une page encore blanche',t:5.2,lieu:{salle:k,coin:true},geste:'salut',...V.tourSalle(r)})}
  for(const f of V.etapes)try{L.push(...f()||[])}catch(e){if(!dom)throw e;console.error('visite',e)}
  return L}
 // ---- Les bâtiments (biens.js) : la façade à ses couleurs, puis la pièce la plus garnie -----------------------------
 if(typeof biens==='object'){
  const recul12={pont:[13,3.9],tour:[17,3.7],hotel:[13.5,4.1],grange:[13,3.2],halle:[14,3.4],moulin:[12,4.6]} // d'où l'on voit chacun en entier, et où porter les yeux
  V.sujets.add('biens');const vente=biens.proposer,achat=biens.acheter;biens.proposer=id=>{if(V.active){nonTouche();return}return vente(id)};biens.acheter=id=>V.active?false:achat(id)
  V.etapes.push(()=>{
   const L=[];for(const id of biens.miens()){
    const b=biens.liste[id],F=b.F,n=F.at(0,-1),nx=n.x-F.X,nz=n.z-F.Z,[loin,haut]=recul12[id]||[12.5,3.6],vue=V.facade(F.X,F.Z,nx,nz,{loin,pres:loin*.62,haut,y0:2.6,y1:2.2}),pose9=k=>(nid.salles?.[k]||[]).length,k=Object.keys(b.pieces).sort((x,y)=>pose9(y)-pose9(x)||(y===b.salle)-(x===b.salle))[0]
    const c=[1,-1].map(c=>[c,min(...[0,.5,1].map(u=>{const e=vue.oeil(u);return hypot(e[0]-F.X-nx*1.6+nz*1.9*c,e[2]-F.Z-nz*1.6-nx*1.9*c)}))]).sort((x,y)=>y[1]-x[1])[0][0]*(id==='grange'?-1:1),q=b.at(1.9*c,-1.6) 
    L.push( // devant la grange, l'autre côté est pris par les cibles
     {titre:b.nom,sous:b.lieu||'Un bâtiment à '+V.prenom,note:usages11[biens.a[id].usage]?.nom==='Chez toi'?'':usages11[biens.a[id].usage]?.nom||'',t:4.4,lieu:{x:q.x,z:q.z,h:F.ry},devant:true,...vue},
     {titre:rooms[k].name||b.nom,sous:b.nom,t:4.8,lieu:{salle:k,coin:true},geste:'salut',...V.tourSalle(rooms[k])})}
   return L})
 }
 // ---- L'écran du film --------------------------------------------------------------------------------------------
 let E=null
 const ecran=()=>{
  if(E||!dom)return E;const o=make('div','');o.id='film11';o.hidden=true;const carton=make('div','carton11'),petit=make('small','',''),grand=make('strong','',''),note=make('p','','');carton.append(petit,grand,note)
  const points=make('div','points11'),suivant=button('Suivant',()=>V.film?.suivant(),'gold'),passer=button('Se promener',()=>V.film?.fin());const bas=make('div','bas11');bas.append(points,passer,suivant);o.append(make('i','bande11 haut'),make('i','bande11 bas'),make('i','noir11'),carton,bas);o.setAttribute('role','region');o.setAttribute('aria-label','Visite guidée')
  document.body.append(o);o.addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')V.film?.suivant()});if(typeof manette==='object')manette.plans.unshift(()=>V.film&&!o.hidden?o:null);return E={o,petit,grand,note,points,carton}}
 V.tourner=L=>{
  if(!L.length)return V.accueillir();ecran();let i=-1,p=null,s=0,change=false
  const fondu=f=>{if(!E||typeof setTimeout!=='function'){f();return}change=true;E.o.classList.add('fondu11');setTimeout(()=>{if(!V.film)return;f();setTimeout(()=>{E.o.classList.remove('fondu11');change=false},140)},i<0?0:300)}
  // Personne ne passe entre l'œil et ce qu'il regarde : un habitant sur le trajet s'efface le temps du plan.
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
 V.accueillir=()=>say(V.soi?'À toi de te promener. Rien de ce que tu fais ne change la partie '+de(V.prenom):'Te voilà en visite. Entre, c’est ouvert',4.2)
 // ---- Le bandeau : où l'on est, et la sortie ---------------------------------------------------------------------
 let B=null
 function bandeau(){
  if(!dom)return;if(!B){B=make('div','');B.id='chez11';const t9=make('span','','');B.append(t9,button('Terminer',()=>V.rentrer()));document.body.append(B)}
  B.hidden=!V.active;if(V.active)B.firstChild.textContent='En visite chez '+V.prenom}
 // ---- L'hôte t'attend devant sa porte ------------------------------------------------------------------------------
 label.hote='ton hôte'
 {const avant=roster;roster=()=>{const L=avant();if(!V.active||V.soi)return L;L.unshift({id:'hote',kind:'hote',k:V.hote,code:encodeKnight(V.hote)});return L.slice(0,5)}}
 {const avant=seat;seat=d=>{avant(d);if(!V.active||V.soi)return;const p=crew.find(p=>p.id==='hote');if(p&&p.chez11!==V.hote){p.chez11=V.hote;const q=porte(),[nx,nz]=versPlace(q);p.home=[q.x+nx*2.2+nz*1.7,q.z+nz*2.2-nx*1.7,atan2(nx,nz)];const w=toWorld(p.home[0],p.home[1]);Object.assign(p,{x:w.x,z:w.z,h:gateAngle+p.home[2]});p.root.position.set(p.x,0,p.z);for(const l of p.legs){l.px=null;l.swing=null}}}}
 const mots=['Bienvenue chez moi ! Entre, la porte est ouverte.','Fais le tour. J’ai tout posé moi-même.','Tu as vu la grande salle ? J’y ai passé des heures.']
 {const avant=roam.meet;let n=0;roam.meet=p=>{if(p?.kind!=='hote')return avant(p);p.salute=a.salute=1.1;greeted=t;signal('salute',{});speak(p.name,mots[n++%mots.length],[['Faire le tour de la maison',()=>V.tourner(V.plans().slice(2))],['Défier sa copie',()=>challenge(p.knight)],['Merci',null]])}}
 // Un duel commencé pendant la visite, une page qui se ferme : la visite reste une visite, et ne laisse rien derrière elle.
 listeners.push(name=>{if(name==='round'&&V.film)V.film.fin(true);if(name==='town'||name==='round')bandeau()})
}
//@@ amis.js
'use strict'
// Avec un ami : la page du menu qui réunit tout ce qui se partage.
//   · Jouer en ligne : es-tu relié, oui ou non, et pourquoi ; qui a le jeu ouvert en ce moment, un défi en direct d'un toucher ; et l'invitation, en trois étapes.
//   · Montrer sa ville, ici : l'appareil passe de main en main, un petit film guide, puis l'ami se promène (visite.js).
//   · Visiter la ville d'un autre : celles que les joueurs ont laissées, ou un code à coller.
// Et, dans les Réglages, la sauvegarde : où elle est gardée, et un code pour la reprendre ailleurs.
const amis={note:'',tape:'',code:'',partage:null,etatPartage:null,editeur:false,renomme:false}
// Le bandeau : tout ce qui vient des autres se lit au même endroit, partout dans le jeu. on : la page sait l'afficher (sinon, la question passe par la conversation : direct.js).
const bandeau15={on:false,mot:null,arrives:new Map(),plustard:new Set(),peindre(){}} // plustard : ceux que l'on ne veut pas défier maintenant
{
 // Le jeu a sa propre adresse (site19) : pas de compte, un lien suffit, et chacun arrive dans le salon que ce lien nomme (salon19).
 const seul19=globalThis.site19===true,salon19=()=>globalThis.salonSite19?.ici?.code||''
 const A=amis,V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const etats={menu:'au menu',ville:'en ville',duel:'en plein duel',visite:'en visite',fin:'sort d’un duel',cote:'a posé son appareil'},ou=o=>o.absent?'sa liaison saute':etats[o.etat]||(o.town?'en ville':'dans le jeu')
 const copier=async(texte,bien)=>{try{await navigator.clipboard.writeText(texte);A.note=bien;A.code=''}catch{A.note='Garde le doigt sur le code pour le copier.';A.code=texte}accueil.redire()}
 // Le menu se ferme, le rideau tombe, et l'on est ailleurs.
 const partirVers=fn=>{oldPause=false;$('#menu').close();veil(fn)}
 A.montrer=()=>partirVers(()=>{if(!V.ouvrir(V.decrire(),{soi:true}))say('Termine d’abord ce duel',2)})
 A.visiter=async code=>{const v=await V.lire(code);if(!v){A.note='Ce code de ville n’est pas entier. Demande-lui de le copier encore.';accueil.redire();return false}partirVers(()=>V.ouvrir(v,{soi:false}));return true}
 A.ouvre='';A.ville=async id=>{if(A.ouvre)return false;A.ouvre=id;accueil.redire();const c=await colis15.demander(id);A.ouvre='';if(wire||call?.s==='oui')return false;if(!c){A.note='Sa ville n’a pas répondu. Essaie encore dans un instant.';accueil.redire();return false}return A.visiter(c)}
 // On reste où l'on est : le bandeau attend sa réponse, et le duel part dès qu'il dit oui.
 A.defier=(peer,k)=>{if(online.has(peer)&&!(call?.s==='ask'&&call.to===peer))invite(peer,k)}
 // Es-tu relié ? Se voir demande d'être invité par son adresse et connecté à son compte ; un lien public laisse jouer, mais seul. feu : la lanterne (vert, orange, rouge, éteint).
 // Sur le site, les appareils se parlent directement. Certains réseaux ne laissent entrer personne : les deux pages se voient par le relais, puis la liaison échoue (ici.refus). On le dit, au lieu de laisser attendre.
 const bloque19=()=>seul19&&!online.size&&Date.now()-(globalThis.salonSite19?.ici?.refus||0)<12e4
 const lent=()=>Date.now()-liaison13.de>7000,relie15=()=>bloque19()?['orange','Vos réseaux ne se parlent pas','Ton ami a bien ouvert le lien. Passez tous les deux en wifi, puis rouvrez le jeu.']:seul19&&Date.now()-(A.copie19||0)<25000&&!online.size?['vert','Ton lien est copié !','Colle-le dans un message : ton ami l’ouvre, et il est là.']:({
  ouverte:seul19&&!salon19()?['','Personne n’est relié','Envoie ton lien : ton ami l’ouvre, et il est là.']:['vert','Tu es relié',online.size?'':presents15.moi.size?'Tes amis te verront dès qu’ils ouvriront le jeu.':seul19?'Ton ami apparaît ici dès qu’il ouvre ton lien.':'Il n’y a personne d’autre pour l’instant.'],
  attente:['orange','Le jeu cherche les autres…',lent()?seul19?'C’est long. Vérifie ton réseau.':'C’est long. Si tu es venu par un lien ouvert à tous, ou sans compte Claude, tu joues de ton côté.':''],
  coupee:['orange','La liaison a sauté','Le jeu la rattrape tout seul. Vérifie ton wifi si cela dure.'],
  fermee:liaison13.code==='revoked'?['rouge','Tu n’es plus relié','Ton accès vient de changer. Ferme le jeu et rouvre-le.']:['rouge','Tu joues de ton côté',seul19?'La liaison entre joueurs n’a pas pu s’ouvrir. Recharge la page quand tu as du réseau.':'Tu es venu par un lien ouvert à tous, ou sans compte Claude : les autres ne te voient pas.'],
  absente:['','Pas de joueurs ici','Pour jouer à deux, va à l’adresse du jeu.']})[liaison13.etat]
 const peutInviter=()=>!!A.partage&&A.etatPartage?.action!=='copy'&&A.etatPartage?.action!=='export'
 // Trois étapes, trois images. Les mêmes mots pour qui invite et pour qui voudrait l'être.
 const etapes15=()=>seul19?peutInviter()?[['lettre','Envoie ton lien','Touche le bouton : il part par message, comme tu veux.'],['ecran','Il ouvre le lien','Rien à installer, aucun compte. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]:[]
  :liaison13.etat==='fermee'&&liaison13.code!=='revoked'?[['lettre','Donne ton adresse','Envoie à ton ami l’adresse mail de ton compte Claude.'],['ecran','Il t’invite','Dans son jeu : « Avec un ami », puis « Inviter un ami ».'],['duel','Ouvre son message','Ce lien-là vous relie. Son nom s’allume ici.']]
  :peutInviter()?[['lettre','Invite-le','Touche le bouton et écris son adresse mail. Un simple lien ne suffit pas.'],['ecran','Il ouvre le jeu','Avec le message qu’il reçoit et son compte Claude. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]
  :A.editeur?[['lettre','Invite-le','Avec le bouton « Partager » de Claude, autour du jeu : écris son adresse mail. Un simple lien ne suffit pas.'],['ecran','Il ouvre le jeu','Avec le message qu’il reçoit et son compte Claude. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]
  :liaison13.etat==='ouverte'?[['ecran','Donnez-vous rendez-vous','Ton ami ouvre le jeu en même temps que toi, chacun chez soi.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]:[]
 // Les deux rangées de noms viennent en vue, sans chasser la ligne qui les coiffe.
 const voirNom15=()=>{const L=[...document.querySelectorAll('.dit11 .rang9')],l=L[0]?.closest('.defile9');if(!l)return;const z=l.getBoundingClientRect(),bas=L.at(-1).getBoundingClientRect().bottom-z.bottom+44,haut=L[0].previousElementSibling.getBoundingClientRect().top-z.top-18;if(bas>0)l.scrollBy({top:min(bas,haut),behavior:'smooth'})}
 // ---- La page ---------------------------------------------------------------------------------------------------
 accueil.medailles.push(['amis','Avec un ami'])
 accueil.vues.amis={titre:'Avec un ami',corps(o){
  const {el2,bouton,bruit}=o,carte=(k,titre,texte,...suite)=>el2('section','carte11 '+k,make('i','image11'),el2('div','dit11',make('h3','',titre),make('p','',texte),...suite)),rang=(nom,sous,...b)=>el2('div','rang11',el2('span','',make('strong','',nom),make('small','',sous)),...b)
  // Ceux qui sont là : le nom de leur chevalier, où ils en sont, et le défi.
  const enLigne=[...online].map(([id,q])=>{const demande=call?.s==='ask'&&call.to===id,b=bouton('puce or11 defier15',()=>{bruit('combattre');A.defier(id,q.k)},demande?'On attend…':'Défier');b.disabled=demande||!libre15(q)
   return rang(knightName(q.k.name),[ou(q),q.k.wins?q.k.wins+(q.k.wins>1?' victoires':' victoire'):''].filter(Boolean).join(' · '),b)})
  if(presents15.moi.size)enLigne.push(rang('Toi, sur un autre appareil',seul19?'La liaison marche. Pour un duel, il faut un autre joueur.':'La liaison marche. Pour un duel, il faut deux comptes.'))
  if(!shareMe&&liaison13.etat!=='fermee'&&liaison13.etat!=='absente')enLigne.push(rang('Ton chevalier est caché','Tes amis ne te voient pas arriver.',bouton('puce or11',()=>{bruit('reglage');shareMe=true;keep.set('partage',true);announce();accueil.redire()},'Me montrer')))
  const [feu,titre15,suite15]=relie15(),lanterne=el2('div','relie15 '+feu,make('i',''),el2('div','',make('strong','',titre15),suite15?make('small','',suite15):null));lanterne.setAttribute('role','status')
  const E15=online.size?[]:etapes15(),marches=E15.length?el2('ol','etapes15',...E15.map(([image,quoi,comment],i)=>el2('li',image,make('i',''),el2('div','',make('b','',(i+1)+'. '+quoi),make('span','',comment))))):null
  // Le nom sous lequel les autres me voient : un prénom et un surnom, chacun dans sa rangée (« rang9 » : onglets.js la fait glisser, et garde en vue celui qui est choisi). Chacun prend le sien ; le jeu ne lit ni ne montre jamais celui du compte.
  const rangee15=k=>{const r=el2('div','rang9',...(k?epithets:firstNames).map((n,i)=>{const ici=purse.name[k]===i,b=bouton('puce'+(ici?' or11':''),()=>{bruit('reglage');purse.name[k]=i;savePurse();announce();accueil.redire()},n);b.setAttribute('aria-pressed',ici);return b}));r.setAttribute('role','group');r.setAttribute('aria-label',k?'Surnom':'Prénom');return r}
  const monNom=liaison13.etat==='absente'?[]:[rang('Ton nom : '+knightName(purse.name),A.renomme?'Un prénom, un surnom : fais glisser, et touche.':'Donne à ton chevalier un nom que tes amis reconnaîtront.',bouton('puce or11',()=>{bruit('reglage');A.renomme=!A.renomme;accueil.redire();if(A.renomme)later(voirNom15,60)},A.renomme?'C’est bon':'Changer')),...(A.renomme?[rangee15(0),rangee15(1)]:[])]
  const depuis=at=>{const j=floor((Date.now()-at)/864e5);return !at||j<0?'':j?'il y a '+j+(j>1?' jours':' jour'):'aujourd’hui'}
  const L=[...villes.values()].sort((x,y)=>y.at-x.at).slice(0,8).map(q=>rang('La ville '+V.de(firstNames[q.k.name[0]]),['laissée '+depuis(q.at),q.k.wins?q.k.wins+(q.k.wins>1?' victoires':' victoire'):''].filter(Boolean).join(' · '),bouton('puce or11',()=>{bruit('destination');A.visiter(q.code)},'Visiter')))
  // Ceux qui jouent en ce moment et dont la ville n'est pas en ligne : elle se demande à eux.
  for(const [id,q] of online)if(q.ville&&!(q.by&&villes.has(q.by))){const prend=A.ouvre===id,b=bouton('puce or11',()=>{bruit('destination');A.ville(id)},prend?'On y va…':'Visiter');b.disabled=!!A.ouvre||!!q.absent||['visite','cote'].includes(q.etat)||q.vers?.s==='go';L.unshift(rang('La ville '+V.de(firstNames[q.k.name[0]]),'joue en ce moment'+(q.k.wins?' · '+q.k.wins+(q.k.wins>1?' victoires':' victoire'):''),b))}
  const champ=make('input','');champ.type='text';champ.placeholder='Colle ici le code de sa ville';champ.autocomplete='off';champ.spellcheck=false;champ.setAttribute('aria-label','Code de la ville d’un ami');champ.value=A.tape;champ.oninput=()=>A.tape=champ.value
  const lien=peutInviter()?bouton('gold11 inviter',()=>{bruit('ouvre');A.partage.set({open:!A.ouvert})},online.size?'Inviter un autre ami':'Inviter un ami'):!seul19&&liaison13.etat==='fermee'&&liaison13.code!=='revoked'?bouton('gold11 inviter',()=>{bruit('choix');copier('Invite-moi dans Les Heaumes avec mon adresse mail : … (celle de mon compte Claude). Dans ton jeu, touche « Avec un ami », puis « Inviter un ami ». Un simple lien ne suffit pas pour jouer ensemble.','Le message est copié. Colle-le à ton ami, avec ton adresse.')},'Copier un message pour lui'):null
  // Dans la page de Claude, il faut un compte et une adresse mail. À l'adresse du jeu, un lien suffit.
  if(!seul19&&!online.size&&typeof plein19==='object'&&plein19.adresse)monNom.unshift(rang('Plus simple : l’adresse du jeu','Là-bas, un lien suffit pour jouer à deux. Ta partie te suit.',plein19.aller('puce or11','Y aller')))
  // Le salon où l'on est entré par un lien se garde d'un jour à l'autre ; on en sort d'un geste.
  if(seul19&&salon19()&&liaison13.etat!=='fermee')monNom.push(rang('Ton salon','Tous ceux qui ont ce lien s’y retrouvent, aujourd’hui comme demain.',bouton('puce',()=>{bruit('retour');globalThis.salonSite19.ici.quitter();accueil.redire()},'Quitter')))
  const E11=peutInviter()?A.etatPartage:{},attend=E11.badge?rang(E11.badge,'Quelqu’un t’attend peut-être.',bouton('puce or11',()=>{bruit('ouvre');A.partage.set({open:true})},'Voir')):null,frein=E11.disabled?make('p','note11',E11.disabled):null;if(lien&&frein)lien.disabled=true
  const note=A.note?make('p','note11',A.note):null,code=A.code?el2('textarea','code11'):null;if(code){code.readOnly=true;code.value=A.code;code.onclick=()=>code.select()}
  return el2('div','amis11',
   el2('section','carte11 ligne'+(enLigne.length?' monde15':''),make('i','image11'),el2('div','dit11',make('h3','','Jouez ensemble, chacun chez soi'),lanterne,...enLigne,attend,marches,lien,frein,...monNom,A.code?null:note)),
   carte('montrer','Montre-lui ta ville','Passe-lui l’appareil. Un petit film lui fait voir ta maison pièce par pièce, puis il se promène avec ton chevalier. Rien de ce qu’il touche ne change ta partie.',bouton('gold11',()=>{bruit('destination');A.montrer()},'Commencer la visite')),
   carte('ailleurs','Visite la sienne',L.length?'Les villes laissées ouvertes par les autres joueurs :':'Il te donne le code de sa ville, tu le colles ici. Et le tien s’envoie comme un message.',...L,el2('div','coller11',champ,bouton('puce or11',async()=>{bruit('choix');if(await A.visiter(A.tape))A.tape=''},'Visiter')),el2('div','coller11',bouton('puce',async()=>{bruit('choix');copier(await V.code(),'Le code de ta ville est copié. Colle-le dans un message.')},'Copier le code de ma ville')),A.code?note:null,code))}}
 accueil.avis.push(()=>V.active?{petit:'En visite',grand:'Chez '+V.prenom,texte:'Rien de ce qui se passe ici ne change la partie d’avant.',bouton:'Terminer la visite',fn:()=>{oldPause=false;$('#menu').close();V.rentrer()}}:null)
 // Au menu, une fois le bandeau parti, l'ami présent garde sa place sur le billet du bas, avant les autres annonces.
 const present15=()=>[...online].find(([id,o])=>libre15(o)&&!B15.plustard.has(id)&&!(B15.arrives.has(id)&&quoi15()?.cle==='arrive'+id));let ici15=''
 accueil.avis.unshift(()=>{if(wire||call)return null;const q=present15();if(!q)return null;const [id,o]=q;return {petit:'En ligne avec toi',grand:knightName(o.k.name),texte:ou(o).replace(/^./,c=>c.toUpperCase())+'.',bouton:'Défier',fn:()=>invite(id,o.k)}})
 // ---- Le bandeau ------------------------------------------------------------------------------------------------------
 // Un ami arrive, un défi reçu ou lancé, un duel qui attend sa liaison : une planche en bas de l'écran, sous le pouce, au menu comme en ville ou devant un résultat. Elle ne bloque rien, et une mèche y brûle quand le temps compte.
 {const avant=begin;begin=(...x)=>{if(accueil.ouvert){oldPause=false;$('#menu').close()}avant(...x)}}
 const B15=bandeau15,quoi15=()=>{
  const w=wire,c=call,q=Date.now(),nomW=w?.k?nameOf(w.k):'',nomC=c?nameOf(c.k):''
  if(w?.k&&!ended){
   if($('#menu')?.open)return {cle:'menu',titre:nomW+' t’attend',texte:'Le duel est figé tant que ton menu est ouvert.',boutons:[['Arrêter',()=>interrupt('Tu as arrêté le duel')],['Reprendre le duel',()=>$('#menu').close(),'oui15']]}
   if(!w.attente||q-w.attente.de<450&&w.attente.cause!=='ailleurs')return null
   const [titre,texte]={pret:[nomW+' entre en lice…','Encore un instant.'],silence:['La liaison a sauté','On attend '+nomW+'. Rien n’est perdu.'],lui:[nomW+' ne te reçoit plus','On attend que sa liaison revienne.'],ailleurs:w.attente.quoi===3?[nomW+' regarde son menu','Le duel reprend dès son retour.']:[nomW+' a posé son appareil','Le duel vous attend tous les deux.']}[w.attente.cause]
   return {cle:'attente'+w.attente.cause+w.attente.quoi,titre,texte,de:w.attente.de,duree:reste15(w),boutons:[['Arrêter le duel',()=>interrupt('Tu as arrêté le duel')]],pris:true}}
  if(c?.s==='asked')return {cle:'recu'+c.n,titre:nomC+' te défie !',texte:'Un duel en direct, l’un contre l’autre.',de:c.at,duree:delais15.relever,boutons:[['Pas maintenant',()=>answer(false)],['Relever le défi',()=>answer(true),'oui15']],pris:true,ton:'defi'}
  if(c?.s==='oui')return {cle:'oui'+c.n,titre:'On sable la lice…',texte:nomC+' t’attend.'}
  if(c)return c.oui?{cle:'dit'+c.n,titre:nomC+' a dit oui !',texte:'Ses armes arrivent…'}:{cle:'lance'+c.n,titre:'Défi lancé à '+nomC,texte:'Vingt secondes pour le relever.',de:c.at,duree:delais15.relever,boutons:[['Annuler',()=>dismiss('no')]]}
  if(B15.mot){if(q-B15.mot.de<4600)return {cle:'mot'+B15.mot.de,titre:B15.mot.texte,ton:B15.mot.ton};B15.mot=null}
  if(!recevable15()||accueil.ouvert&&accueil.vue==='amis'&&!(document.querySelector('.corps.amis .defile9')?.scrollTop>30))return null // sur sa page, la liste le montre déjà, tant que l'on n'est pas descendu plus bas
  for(const [id,x] of B15.arrives){const o=online.get(id);if(!o||x.vu&&q-x.vu>15000){B15.arrives.delete(id);continue}if(!libre15(o))continue;x.vu||=q
   return {cle:'arrive'+id,titre:knightName(o.k.name)+(x.deja?' est là':' arrive !'),texte:ou(o).replace(/^./,c=>c.toUpperCase()),de:x.vu,duree:15000,boutons:[['Plus tard',()=>{B15.arrives.delete(id);B15.plustard.add(id);B15.peindre()}],['Défier',()=>{B15.arrives.delete(id);invite(id,o.k)},'oui15']]}}
  return null}
 let boite15=null,cle15='',secondes15=null
 // Un surnom ne se coupe pas à son trait d'union, ni une phrase avant son point d'exclamation.
 const entier15=(k,texte)=>{const e=make(k,'');e.append(...texte.replace(/ ([!?;:»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').split(/(\S+-\S+)/).filter(Boolean).map(m=>/\S-\S/.test(m)?make('span','',m):m));return e}
 B15.on=dom
 B15.peindre=()=>{
  if(!dom)return;const o=quoi15();if(!o){if(boite15&&!boite15.hidden)boite15.hidden=true;cle15='';return}
  // Dans la fenêtre ouverte la plus haute s'il y en a une : ce qui est dessous ne se touche pas.
  const lieu=[...document.querySelectorAll?.('dialog[open]')||[]].at(-1)||($('#menu')?.open?$('#menu'):document.body);if(!boite15){boite15=make('div','');boite15.id='defi15';boite15.setAttribute('role','status');boite15.setAttribute('aria-live','assertive')}if(boite15.parentNode!==lieu)lieu.append(boite15)
  if(o.cle!==cle15){cle15=o.cle;secondes15=make('em','');boite15.pris=!!o.pris
   const dit=make('div','');dit.append(entier15('strong',o.titre),...(o.texte?[entier15('small',o.texte)]:[]));const rang15=make('div','row15');rang15.append(...(o.boutons||[]).map(([l,f,k])=>button(l,()=>{if(typeof sonMenu==='function')sonMenu(k?'combattre':'retour');f();B15.peindre()},k||'')))
   const meche=make('b','');if(o.duree){meche.style.animationDuration=o.duree+'ms';meche.style.animationDelay=-max(0,Date.now()-o.de)+'ms'}boite15.replaceChildren(make('i',''),dit,secondes15,...(o.boutons?.length?[rang15]:[]),...(o.duree?[meche]:[]))}
  const classe=(o.ton||'')+(accueil.ouvert?'':wire&&!ended?' duel15':roam.active?' ville15':' fin15');if(boite15.className!==classe)boite15.className=classe
  if(o.duree){const r=max(0,Math.ceil((o.de+o.duree-Date.now())/1000))+' s';if(secondes15.textContent!==r)secondes15.textContent=r}
  if(boite15.hidden)boite15.hidden=false}
 if(typeof manette==='object')manette.plans.unshift(()=>boite15&&!boite15.hidden&&boite15.pris?boite15:null);else if(typeof setTimeout==='function')setTimeout(()=>{if(typeof manette==='object')manette.plans.unshift(()=>boite15&&!boite15.hidden&&boite15.pris?boite15:null)},0)
 const ouverture15=Date.now();let vu='';for(const id of online.keys())B15.arrives.set(id,{de:Date.now(),deja:true,vu:0}) // ils étaient là avant que cette page-ci soit lue
 listeners.push((name,e)=>{
  if(name==='direct'){if(e.texte)B15.mot={texte:e.texte,ton:e.ton,de:Date.now()};if(accueil.ouvert&&accueil.vue==='amis')accueil.redire();B15.peindre()}
  // Quelqu'un ouvre le jeu : trois notes, son nom, et de quoi le défier. Ceux qui étaient là avant nous sont « déjà là ».
  else if(name==='ami'){if(!B15.arrives.has(e.peer)){B15.arrives.set(e.peer,{de:Date.now(),deja:Date.now()-ouverture15<9000,vu:0});if(!wire){tone(523,523,.16,'triangle',.09);later(()=>tone(659,659,.16,'triangle',.09),130);later(()=>tone(784,1046,.34,'triangle',.1),260)}
    if(!wire&&!recevable15()&&!roam.active)say(nameOf(e.o.k)+' est dans le jeu',2.4)}B15.peindre()}
  else if(name==='joueurs'&&accueil.ouvert&&accueil.vue==='amis'&&document.activeElement?.tagName!=='INPUT'){const k=liaison13.etat+presents15.cle+villes.size;if(k!==vu){vu=k;accueil.redire()}}
  else if(name==='round'||name==='town'||name==='end')B15.peindre()})
 if(dom){let tard=false,bloc19=false;setInterval(()=>{B15.peindre();if(bloque19()!==bloc19){bloc19=!bloc19;if(accueil.ouvert&&accueil.vue==='amis')accueil.redire();else if(bloc19&&!wire)dire15('Ton ami est là, mais vos réseaux ne se parlent pas.','non')}if(accueil.ouvert&&accueil.vue==='jeu'){const q=wire||call?null:present15(),k=q?q[0]+q[1].etat:'';if(k!==ici15){ici15=k;accueil.pose9=true;accueil.redire()}}if(accueil.ouvert&&accueil.vue==='amis'&&liaison13.etat==='attente'&&lent()!==tard){tard=lent();accueil.redire()}},300)}
 // ---- Inviter : le bouton de partage de la page, là où elle en propose un ------------------------------------------
 // change est appelé tout de suite, avant même que la commande nous soit rendue, puis à chaque changement ; rien : la page ne le propose pas en ce moment. Sans « at » : notre bouton renaît à chaque page redessinée.
 // Il dit aussi, dans la langue du joueur, pourquoi il ne sert pas (disabled) et ce qui attend derrière lui (badge : quelqu'un demande à entrer).
 if(dom&&typeof globalThis.claude?.use==='function')Promise.resolve(globalThis.claude.use('ui')).then(async ui=>{
  if(!ui?.share)return;let commande=null;let dit15='';const poser=()=>{A.partage=A.etatPartage?commande:null;const e=A.etatPartage||{},k=[peutInviter(),e.disabled,e.badge].join();if(k!==dit15){dit15=k;if(accueil.ouvert&&accueil.vue==='amis')accueil.redire()}}
  commande=await ui.share({change(e){A.etatPartage=e||null;A.ouvert=!!e?.open;poser()}});poser()}).catch(()=>{})
 // Le propriétaire sait inviter même quand la page ne lui prête pas le bouton : on lui dit où il est.
 if(dom&&typeof globalThis.claude?.use==='function')Promise.resolve(globalThis.claude.use('user')).then(async u=>{A.editeur=await u?.canEdit?.()===true;if(A.editeur&&accueil.ouvert&&accueil.vue==='amis')accueil.redire()}).catch(()=>{})
 // ---- La sauvegarde, dans les Réglages ------------------------------------------------------------------------------
 const colis19=sans=>V.enCode('PARTIE',{v:1,le:Date.now(),p:Object.fromEntries(carnet.clefs().filter(k=>!sans?.test(k)).map(k=>[k,carnet.lire(k)]).filter(([,v])=>v!==undefined&&v!==null))})
 A.sauver=()=>colis19()
 // La même, pour partir jouer à l'adresse du jeu (plein.js) : les mesures de cet appareil-ci restent, le lien en serait plus long pour rien.
 A.emporter=()=>colis19(/^(mesure|temoin|etalon)\d/)
 A.reprendre=async texte=>{const o=await V.deCode('PARTIE',texte);if(!o||o.v!==1||!o.p||typeof o.p!=='object'||V.active)return false
  for(const [k,v] of Object.entries(o.p))if(/^[\w~]{1,40}$/.test(k)&&!k.startsWith('v_')&&k!=='finesse')carnet.ecrire(k,v)
  partie.relire(Object.keys(partie.volets));announce();return true}
 let ouvert=false,colle='',dit=''
 accueil.rayons.push(o=>{
  const {rayon,geste,inter,bouton,bruit,peindre,el2}=o,ligne=carnet.etat==='en ligne',champ=make('input','');champ.type='text';champ.placeholder='Colle ici ton code de sauvegarde';champ.autocomplete='off';champ.spellcheck=false;champ.setAttribute('aria-label','Code de sauvegarde');champ.value=colle;champ.oninput=()=>colle=champ.value
  const etat=el2('div','etat11'+(ligne?' bon':''),make('strong','',ligne?'Gardée en ligne':'Gardée sur cet appareil seulement'),make('small','',ligne?'Ton chevalier, tes pièces et ta maison te suivent.':'Copie ton code de temps en temps : il rend tout, même si l’appareil efface sa mémoire.')),zone=A.codeS?make('textarea','code11'):null;if(zone){zone.readOnly=true;zone.value=A.codeS;zone.onclick=()=>zone.select()}
  return rayon('Ta sauvegarde','confort sauve11',etat,
   ...(link==='local'?[]:[inter('Laisser visiter ma ville',keep.get('villeOuverte',true)!==false?'Les autres joueurs peuvent s’y promener, sans rien toucher':'Personne ne peut y entrer',keep.get('villeOuverte',true)!==false,()=>{keep.set('villeOuverte',keep.get('villeOuverte',true)===false);announce()})]),
   geste('Copier ma sauvegarde',dit||'Un long code, à garder dans tes notes',async()=>{const c=await A.sauver();try{await navigator.clipboard.writeText(c);dit='Copiée. Colle-la dans tes notes.';A.codeS=''}catch{dit='Garde le doigt sur le code pour le copier';A.codeS=c}bruit('reglage');peindre()}),zone,
   geste('Reprendre une sauvegarde',ouvert?'Elle remplace la partie de cet appareil':'Avec un code copié plus tôt',()=>{ouvert=!ouvert;bruit('choix');peindre()}),
   ouvert?el2('div','coller11',champ,bouton('puce or11',async()=>{const oui=await A.reprendre(colle);bruit(oui?'choix':'refus');if(oui){ouvert=false;colle=''}peindre();o.mot(oui?'Ta partie est revenue.':'Ce code n’est pas entier.')},'Reprendre')):null)})
 partie.communs.add('villeOuverte')
 // On arrive de l'autre page avec sa partie dans le lien (#partie=…). Rien de commencé ici : elle prend sa place tout de suite. Sinon, on demande : elle remplacerait celle d'ici.
 A.arrivee=globalThis.location?.hash?.match(/^#partie=(PARTIE1[zt]\.[\w-]{16,60000})$/)?.[1]||''
 A.neuve=()=>!purse.duels&&!purse.wins
 A.accueillir=async()=>{const c=A.arrivee;A.arrivee='';if(!c)return false;const oui=await A.reprendre(c);dire15(oui?'Ta partie t’a suivi.':'Ta partie n’a pas pu suivre. Copie ta sauvegarde dans l’autre page, puis reprends-la ici.',oui?'':'non');A.pose19=true;if(accueil.ouvert){accueil.pose9=true;accueil.redire()}return oui}
 if(dom&&seul19&&A.arrivee){
  for(const w of new Set([globalThis,parent]))try{w.history.replaceState(null,'',w.location.pathname+w.location.search)}catch{}
  const voir=()=>{if(!accueil.ouvert)return setTimeout(voir,250);if(A.neuve())A.accueillir();else{accueil.pose9=true;accueil.redire()}};voir()
  accueil.avis.unshift(()=>A.arrivee&&!A.neuve()?{petit:'Dans ton lien',grand:'Reprends ta partie',texte:'Elle vient de l’autre page. Elle remplacera celle d’ici.',bouton:'Reprendre',fn:A.accueillir,ferme:()=>A.arrivee=''}:null)}
}
//@@ nippes.js
'use strict'
// Les nippes. Dans l'histoire (recit.js), on arrive en braies et l'armure vient morceau par morceau : des gants, un plastron, des jambes, un casque, un écu,
// une cape, un cimier. Les rivaux aussi s'habillent comme ils peuvent. L'arme du début est rouillée, ébréchée, bandée de linge ; la forge la remet à neuf.
// Rien ici ne rend plus fort : un membre nu ne protège pas, un membre couvert protège comme en duel, et une vieille lame frappe comme une neuve. Elle ne tranche pas, c'est tout.
//   p.nippes            {gants,plastron,jambes,casque,ecu,cape,cimier} ce que porte ce chevalier ; rien : l'armure entière, comme partout ailleurs
//                       apparence:1 en plus : il encaisse comme en armure, seul l'habit change, et des chausses couvrent les jambes nues (debuts.js)
//   nippes.mettre(p,o)  change sa tenue et la montre tout de suite
//   p.etatArme          0 rouillée, 1 affûtée, 2 remise à neuf (ou rien), 3 en bois ; nippes.armer(p,type,etat) la lui met en main
//   nippes.rateliers    l'état des armes qui traînent dans l'arène
const nippes={rateliers:2}
{
 const N=nippes
 // Ce que chaque pièce couvre : ses articulations, et ce qu'elle apporte à la tenue de chaque zone (blessures.js).
 const pieces9={
  gants:{os:['foreL','foreR','fistL','fistR'],fer:{brasG:2,brasD:2}},
  plastron:{os:['body','plastron','shoulderL','shoulderR','upperL','upperR','elbowL','elbowR'],fer:{torse:6,brasG:1,brasD:1}},
  jambes:{os:['thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR'],fer:{jambeG:3,jambeD:3}},
  casque:{os:[],fer:{tete:5}}}
 const pieceDe=Object.fromEntries(Object.entries(pieces9).flatMap(([k,o])=>o.os.map(j=>[j,k])))
 N.pieces=pieces9;N.noms={gants:'les gants',plastron:'le plastron',jambes:'les jambières',casque:'le casque',ecu:'l’écu',cape:'la cape',cimier:'le cimier'}
 N.tout=()=>({gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1})
 const manche13=.44 // sous la manche de la chemise, le bras ne se dessine qu'à partir d'ici (0 à l'épaule, 1 au coude) ; elle finit à .6
 const porte=(p,j)=>!p.nippes||!pieceDe[j]||!!p.nippes[pieceDe[j]],tient=(n,z)=>min(places[z].fer,Object.entries(pieces9).reduce((s,[k,o])=>s+(n[k]?o.fer[z]||0:0),0))
 N.tient=tient
 // Ce que l'armure entière cache, et que la demi-tenue montre. En braies, la doublure des cuissardes et des genouillères est de toile, pas de mailles.
 // Au-dessus d'un bras nu, la manchette du gantelet tourne bien rond (chaque pan en fait deux, sur le vrai cercle), et elle est doublée de cuir, plus sombre au fond.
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
   // Le dedans du canon, jusqu'au poignet, et le fond autour du bras : on ne voit pas à travers.
   const coupe=[[.1175,.121,.95,-1,0],[.111,.055,.66,-1,.1],[.106,.004,.40,-1,.2],[.106,.004,.36,0,1],[.050,-.010,.22,0,1]],n=28;for(const o of os){const a=P.length/3;for(const [r,y,c,x,z] of coupe)for(let k=0;k<n;k++){const h=tau*k/n;P.push(r*sin(h),y,-r*cos(h));N.push(x*sin(h),z,-x*cos(h));D.push(hue.leather,c,0);J.push(o,0,0,0);W.push(1,0,0,0)}
    for(const e of [0,1,3])for(let k=0;k<n;k++){const b=(k+1)%n,u=a+e*n,v=u+n;X.push(u+k,v+k,u+b,u+b,v+k,v+b)}}
   I=X}
  const q=new T.BufferGeometry(),v=P.length/3,met=(k,a,n)=>q.setAttribute(k,new T.BufferAttribute(a,n));met('position',new Float32Array(P),3);met('normal',new Float32Array(N),3);met('dye',new Float32Array(D),3);met('skinIndex',new Uint16Array(J),4);met('skinWeight',new Float32Array(W),4)
  q.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(I):new Uint16Array(I),1));q.boundingSphere=G.boundingSphere;q.boundingBox=G.boundingBox;Object.assign(q.userData,G.userData,{mailles13:G});if(ajustage.formes.has(G))ajustage.formes.set(q,ajustage.formes.get(G));return q}
 const doublures=new WeakMap(),doubler=(p,toile,cuir)=>{
  if(!p.suit?.isSkinnedMesh)return;const g=p.suit.geometry,nue=g.userData.mailles13||g,k=(toile?1:0)+(cuir?2:0);if(!nue.attributes.dye)return
  let q=nue;if(k){let L=doublures.get(nue);if(!L)doublures.set(nue,L=[]);q=L[k]??=retailler(nue,toile,cuir)}if(g!==q)p.suit.geometry=q}
 // Montre la tenue telle qu'elle est : ce qui manque disparaît sans bruit, la peau et les braies prennent la place.
 N.poser=p=>{
  const n=p.nippes,c=p.corps;if(!n){p.enBraies=false;return}if(p.outfit!=='armure'||!p.suit)return
  p.enBraies=!n.plastron;for(const j of joints.slice(0,boned))if(!porte(p,j))setJoint(p,j,null)
  if(c&&!n.apparence)for(const z of spots9)c.fer[z]=min(c.fer[z],tient(n,z))
  if(!n.plastron){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}
  const nu=(l,oui)=>{if(oui){l.nu=true;l.skin.forEach(m=>m.visible=true)}};for(const l of p.hands){nu(l,!n.gants||!n.plastron);l.decouvert=n.gants&&n.plastron?null:[n.plastron?1:manche13,n.gants?1.46:9]}for(const l of p.legs)nu(l,!n.jambes) // de la chemise ou des mailles jusqu'au gant ou au bout des doigts : la peau paraît entre les deux, jamais à travers
  if(p.enBraies)vetir9(p)
  doubler(p,p.enBraies&&!!n.jambes,!!n.gants&&!n.plastron)
  if(!n.casque)teteNue(p,true);p.plume.visible=!!n.cimier;p.cape.visible=!!n.cape;if(!n.ecu)p.ecu=false
 }
 // ---- La chemise --------------------------------------------------------------------------------------
 // Qui n'a pas encore de plastron porte une chemise de lin rentrée dans la ceinture. On la taille dans le corps sculpté (corpsnu.js) : le torse et le haut des bras, décollés
 // de la peau, ouverts en pointe sous le menton, avec un ourlet au col et aux manches. Elle plie avec le corps, boit la terre et le sang comme les braies, et sa manche part avec le bras.
 // La taille se fait une fois par finesse, sous le voile ; sans un bras, c'est la même toile, moins la manche : rien ne se retaille en plein combat.
 const patrons=new Map(),MANCHE=.205,doux=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 // Le col : combien de toile il y a jusqu'au tour du cou et à la pointe de devant. Négatif : la peau est dehors.
 const col13=(x,y,z)=>min(hypot(x,z-.01)-.255*doux(.50,.62,y),z<.02?abs(x)-(y-.40)*.60:9)
 // Sous la chemise, la peau ne se dessine qu'autour du col : ailleurs elle percerait la toile dès que les bras se lèvent.
 N.gorge=lod=>{const cle='g'+lod;let g=patrons.get(cle);if(g)return g;const B=corpsNu.forme('sous-torse',lod)||corpsNu.forme('torse',lod),P=B.attributes.position,I=B.index.array,X=[],h=i=>col13(P.getX(i),P.getY(i),P.getZ(i));for(let i=0;i<I.length;i+=3)if(min(h(I[i]),h(I[i+1]),h(I[i+2]))<.075)X.push(I[i],I[i+1],I[i+2])
  g=new T.BufferGeometry();for(const k in B.attributes)g.setAttribute(k,B.attributes[k]);g.setIndex(X);g.boundingSphere=B.boundingSphere;patrons.set(cle,g);return g}
 const patron=(lod,D,G)=>{
  const cle=lod*4+(D?2:0)+(G?1:0);let g=patrons.get(cle);if(g)return g;let o=patrons.get('t'+lod);if(!o)patrons.set('t'+lod,o=tailler(lod));g=o.g
  if(!D||!G){const I=o.g.index.array,X=[];for(let i=0;i<I.length;i+=3){const c=o.cote[i/3];if(c===1&&!D||c===2&&!G)continue;X.push(I[i],I[i+1],I[i+2])}g=new T.BufferGeometry();for(const k in o.g.attributes)g.setAttribute(k,o.g.attributes[k]);g.setIndex(X)}
  patrons.set(cle,g);return g}
 function tailler(lod){
  const S=[],fente=new Map();let F=[]
  // Jusqu'au bord le plus proche, en mètres : la ceinture, le tour du cou, la pointe devant, le bout de la manche. Négatif : à couper.
  const bord=(x,y,z,t)=>min(y-.150,col13(x,y,z),t>-1?MANCHE-t:9)
  const lire9=(g,bras)=>{const {position:A,normal:B,skinWeight:W9,skinIndex:J9}=g.attributes,n0=S.length,I=g.index;for(let i=0;i<A.count;i++){const q=[A.getX(i),A.getY(i),A.getZ(i)],w=new Map();for(let k=0;k<4;k++){const v=W9.getComponent(i,k);if(v>.001){const j=J9.getComponent(i,k);w.set(j,(w.get(j)||0)+v)}}
    const t=bras?(abs(q[0])-.435)*.6428-(q[1]-.47)*.766:-1;S.push({p:q,n:[B.getX(i),B.getY(i),B.getZ(i)],w,t,h:bord(...q,bras?t:-1)})}for(let i=0;i<I.count;i+=3)F.push([n0+I.getX(i),n0+I.getX(i+1),n0+I.getX(i+2)])}
  lire9(corpsNu.forme('torse',lod),false);lire9(corpsNu.forme('bras',lod,false),true);lire9(corpsNu.forme('bras',lod,true),true)
  // Couper au ciseau : le long d'une ligne de niveau, un sommet neuf sur chaque arête traversée.
  const mel=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
  const entre=(i,j,l)=>{const k=(min(i,j)*65536+max(i,j))*2+(l>.01?1:0);let n=fente.get(k);if(n===undefined){const a=S[i],b=S[j],u=(l-a.h)/(b.h-a.h),w=new Map();for(const [z,v] of a.w)w.set(z,v*(1-u));for(const [z,v] of b.w)w.set(z,(w.get(z)||0)+v*u);n=S.push({p:mel(a.p,b.p,u),n:mel(a.n,b.n,u),w,t:mix(a.t,b.t,u),h:l})-1;fente.set(k,n)}return n}
  const ciseau=(l,garde)=>{const N=[];for(const f of F){const e=[S[f[0]].h-l,S[f[1]].h-l,S[f[2]].h-l];if(e[0]>=0&&e[1]>=0&&e[2]>=0){N.push(f);continue}if(e[0]<=0&&e[1]<=0&&e[2]<=0){if(!garde)N.push(f);continue}
    for(const s of garde?[1]:[1,-1]){const P=[];for(let k=0;k<3;k++){const a=e[k]*s,b=e[(k+1)%3]*s;if(a>=0)P.push(f[k]);if(a>0&&b<0||a<0&&b>0)P.push(entre(f[k],f[(k+1)%3],l))}for(let k=1;k+1<P.length;k++)if(P[0]!==P[k]&&P[k]!==P[k+1]&&P[0]!==P[k+1])N.push([P[0],P[k],P[k+1]])}}F=N}
  ciseau(0,true);ciseau(.017,false)
  // Décoller : l'aisance du torse, le blousant au-dessus de la ceinture, des fronces, la manche qui s'évase ; l'ourlet fait un bourrelet.
  const pli=(x,z)=>sin(atan2(x,-z)*11+.8);for(const v of S){const [x,y,z]=v.p,b=v.t>0?1:0,d=.021+(1-b)*(.024*Math.exp(-(((y-.262)/.07)**2))-.020*doux(.215,.158,y)+.0065*pli(x,z)*doux(.36,.21,y)*doux(.158,.20,y))+.021*doux(.03,MANCHE,v.t)+(v.h<.0165?.0045:0);v.q=[x+v.n[0]*d,y+v.n[1]*d,z+v.n[2]*d];v.a=min(d,.013)}
  // Les endroits : les sommets qui se touchent (les coutures) ne font qu'un. lieu : le premier de chacun ; v.k : son rang.
  const rangs=new Map(),lieu=[];for(const v of S){const c=(Math.round((v.p[0]+2)*5e3)*4e4+Math.round((v.p[1]+2)*5e3))*4e4+Math.round((v.p[2]+2)*5e3);let k=rangs.get(c);if(k===undefined){rangs.set(c,k=lieu.length);lieu.push(v);v.V=new Set()}v.k=k}
  // Le buste et la manche se touchent à l'emmanchure : même place et mêmes os des deux côtés, sinon la couture s'ouvre dès que le bras bouge et sème des points clairs.
  for(const v of S)(lieu[v.k].freres??=[]).push(v)
  for(const L of lieu){const F9=L.freres,n=F9.length;if(n<2)continue;const q=[0,0,0],w=new Map();for(const v of F9){for(let i=0;i<3;i++)q[i]+=v.q[i]/n;for(const [z,p] of v.w)w.set(z,(w.get(z)||0)+p/n)}for(const v of F9){v.q=q.slice();v.w=w}}
  for(const f of F)for(let k=0;k<3;k++){const a=S[f[k]].k,b=S[f[(k+1)%3]].k;if(a!==b){lieu[a].V.add(b);lieu[b].V.add(a)}}
  // La toile est tendue, pas moulée : chaque point se rapproche de ses voisins, sans jamais toucher la peau. Les ourlets et la ceinture ne bougent pas.
  const mous=[];lieu.forEach((v,k)=>{if(v.V.size&&v.h>=.03)mous.push([v,Uint16Array.from(v.V),new Float64Array(3)])})
  for(let tour=0;tour<7;tour++){for(const [v,L,m] of mous){let x=0,y=0,z=0;for(let i=0;i<L.length;i++){const q=lieu[L[i]].q;x+=q[0];y+=q[1];z+=q[2]}const c=L.length;m[0]=mix(v.q[0],x/c,.55);m[1]=mix(v.q[1],y/c,.55);m[2]=mix(v.q[2],z/c,.55);const e=(m[0]-v.p[0])*v.n[0]+(m[1]-v.p[1])*v.n[1]+(m[2]-v.p[2])*v.n[2];if(e<v.a)for(let i=0;i<3;i++)m[i]+=v.n[i]*(v.a-e)}for(const [v,,m] of mous){v.q[0]=m[0];v.q[1]=m[1];v.q[2]=m[2]}}
  for(const [v] of mous)v.mou=true;for(const v of S)if(lieu[v.k].mou)v.q=lieu[v.k].q
  const somme=new Float64Array(lieu.length*3);for(const f of F){const A=S[f[0]],B=S[f[1]],C9=S[f[2]],a=A.q,b=B.q,c=C9.q,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const v of [A,B,C9]){const k=v.k*3;somme[k]+=x;somme[k+1]+=y;somme[k+2]+=z}}
  const P=[],N=[],K=[],J=[],W=[],X=[],LL=[],cote=[],rang9=i=>{const v=S[i];if(v.r!==undefined)return v.r;const [x,y,z]=v.p,k=v.k*3,l=hypot(somme[k],somme[k+1],somme[k+2])||1,L=[...v.w].sort((p,q)=>q[1]-p[1]).slice(0,4),s=L.reduce((e,q)=>e+q[1],0)||1;while(L.length<4)L.push([0,0]);v.r=P.length/3;LL.push(v.h>.07?-1:0);P.push(v.q[0],v.q[1],v.q[2]);N.push(somme[k]/l,somme[k+1]/l,somme[k+2]/l)
   const o=(1-.34*doux(.40,.60,y)*(v.t>0?1-doux(-.02,.1,v.t):1))*(1-.30*doux(.20,.155,y))*(abs(v.h-.017)<.0006?.66:v.h<.017?1.07:1)*(v.t<0?1-.022*pli(x,z)*doux(.36,.21,y):1);K.push(o,o,o);for(const [j,w] of L){J.push(j);W.push(w/s)}return v.r}
  for(const f of F){const v=S[f[0]];X.push(rang9(f[0]),rang9(f[1]),rang9(f[2]));cote.push(v.t>-.99?v.p[0]>0?1:2:0)} // lin9 à -1 : loin d'un bord, où l'envers n'est qu'un pli retourné (corpsnu.js)
  // Un point de la toile, devant, à l'aplomb de (x,y) : sa place, son sens, ses os. On ne cherche que parmi les facettes du devant.
  const devants=[];for(let k=0;k<X.length;k+=3){const i=X[k]*3,j=X[k+1]*3,l=X[k+2]*3;if(N[i+2]<=0&&max(P[i],P[j],P[l])>-.14&&min(P[i],P[j],P[l])<.24&&max(P[i+1],P[j+1],P[l+1])>.20&&min(P[i+1],P[j+1],P[l+1])<.56)devants.push(i,j,l)}
  const sonder=(x,y)=>{let r9=null,z0=9;for(let k=0;k<devants.length;k+=3){const i=devants[k],j=devants[k+1],l=devants[k+2],cx=P[l],cy=P[l+1],D9=(P[j+1]-cy)*(P[i]-cx)+(cx-P[j])*(P[i+1]-cy);if(abs(D9)<1e-9)continue
    const u=((P[j+1]-cy)*(x-cx)+(cx-P[j])*(y-cy))/D9,v=((cy-P[i+1])*(x-cx)+(P[i]-cx)*(y-cy))/D9,w=1-u-v;if(u<-.001||v<-.001||w<-.001)continue;const z=P[i+2]*u+P[j+2]*v+P[l+2]*w;if(z>z0)continue;z0=z;r9=[i,j,l,u,v,w]}
   if(!r9)return null;const [i,j,l,u,v,w]=r9,m=c=>[0,1,2].map(q=>c[i+q]*u+c[j+q]*v+c[l+q]*w),os=(u>v&&u>w?i:v>w?j:l)/3*4;return {p:m(P),n:m(N),J:J.slice(os,os+4),W:W.slice(os,os+4)}}
  const pose9=(p,n,c,l,o)=>{P.push(...p);N.push(...n);K.push(...c);LL.push(l);J.push(...o.J);W.push(...o.W);return P.length/3-1}
  // Une pièce plus sombre, cousue à gros points sur le ventre.
  const piece=(cx,cy,l,h,a)=>{const n=lod?3:6,G9=[];for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=(i/n-.5)*l,v=(j/n-.5)*h,o=sonder(cx+u*cos(a)-v*sin(a),cy+u*sin(a)+v*cos(a));if(!o)return;const b=i%n&&j%n,k=b?1:i%2^j%2?1.25:.55;G9.push(pose9(o.p.map((c,q)=>c+o.n[q]*(b?.0065:.002)),o.n,[.74*k,.66*k,.62*k],0,o))}for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=G9[i*(n+1)+j],s9=G9[i*(n+1)+j+1],r=G9[(i+1)*(n+1)+j],w=G9[(i+1)*(n+1)+j+1];X.push(q,s9,r,s9,w,r)}}
  piece(.135,.30,.105,.095,.16)
  // Le lacet, croisé dans la pointe du col, de la couleur de la ceinture.
  if(!lod)for(const [y0,y1,f] of [[.455,.520,1],[.455,.520,-1]]){const A9=sonder(-f*((y0-.40)*.60+.012),y0),B9=sonder(f*((y1-.40)*.60+.012),y1);if(!A9||!B9)continue;const L=[];for(let i=0;i<=5;i++){const u=i/5,c=A9.p.map((v,q)=>mix(v,B9.p[q],u)+(q===2?-.010-.008*sin(u*PI):0));for(let k=0;k<5;k++){const h=k/5*tau,n=[0,cos(h),sin(h)];L.push(pose9(c.map((v,q)=>v+n[q]*.0062),n,[1,1,1],1,A9))}}for(let i=0;i<5;i++)for(let k=0;k<5;k++){const q=L[i*5+k],w=L[i*5+(k+1)%5],r=L[(i+1)*5+k],z=L[(i+1)*5+(k+1)%5];f>0?X.push(q,r,w,w,r,z):X.push(q,w,r,w,z,r)}}
  const g=new T.BufferGeometry(),set=(k,A9,n)=>g.setAttribute(k,new T.BufferAttribute(A9,n));set('position',new Float32Array(P),3);set('normal',new Float32Array(N),3);set('color',new Float32Array(K),3);set('lin9',new Float32Array(LL),1);set('skinIndex',new Uint16Array(J),4);set('skinWeight',new Float32Array(W),4);g.setIndex(new T.BufferAttribute(new Uint16Array(X),1));return {g,cote}}
 N.chemise=patron
 const vetir9=p=>{const K=p.corps9;if(!K?.braies||p.chemise9)return;const bras=s=>p.hands.some(o=>o.f*s>0&&!o.perdu),m=p.chemise9=new T.SkinnedMesh(patron(K.lod,true,true),K.braies.material);m.bind(K.sq,new T.Matrix4());m.boundingSphere=K.torse.boundingSphere;m.castShadow=true;m.name='chemise'
  Object.defineProperty(m,'visible',{get:()=>!!p.enBraies&&p.shorts.visible&&!p.tronc10,set(){}});Object.defineProperty(m,'geometry',{get:()=>patron(K.lod,bras(1),bras(-1)),set(){}});p.root.add(m)}
 {const i0=incarner;incarner=function(p){i0(p);if(p.enBraies)vetir9(p)}}
 // Changer de tenue : l'armure se rebâtit entière, puis perd ce qui manque.
 N.mettre=(p,o)=>{p.nippes=o?{...o}:null;p.enBraies=false;for(const l of p.legs||[])l.chausse13=!!o?.apparence&&!o.jambes;if(R.software&&!p.suit)return;doubler(p,false);const e=p.etatArme,arme=p.armed;mend(p);p.armed=arme;p.etatArme=e;p.cloak?.userData.scars?.sali?.value.set(0,0);N.teinter(p)} // la toile est propre tout de suite
 {const t0=teteNue;teteNue=(p,on)=>t0(p,on||!!p.nippes&&!p.nippes.casque)}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.nippes)N.poser(p);return r}}
 // Une panoplie qui arrive du réseau retaille tout le monde (couper, figurines.js) : la chemise et les braies restent sur qui n'a pas de plastron.
 if(typeof torseVu==='function'){const t0=torseVu;torseVu=function(p){t0(p);if(p.nippes&&!p.nippes.plastron&&p.outfit==='armure'){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}}}
 {const d0=dress;dress=function(p,look){d0(p,look);if(p.nippes)N.poser(p)}}
 listeners.push((name,e)=>{if(name==='mend'&&(e.p.nippes||e.p.enBraies))N.poser(e.p);else if(name==='bare'&&e.p.enBraies&&e.z.startsWith('bras'))e.p.hands[e.z.endsWith('G')?0:1].decouvert=[manche13,9]}) // le gant a cédé : la main revient, la manche reste
 // Une plaque que l'on n'a pas ne pend pas à sa lanière et ne tombe pas non plus.
 {const h0=hangPlate;hangPlate=function(p,z){if(porte(p,platesOf(z).hang))h0(p,z)}}
 {const s0=shed;shed=function(p,mesh,list,...r){if(!list||porte(p,list[0]))s0(p,mesh,list,...r)}}
 // ---- Les vieilles armes -------------------------------------------------------------------------------
 // Des brèches d'un seul côté à la fois, là où le fil a rencontré plus dur que lui : [place le long de la lame, largeur, profondeur, côté].
 const ronge=L=>(u,w,f)=>{let k=1;for(const [c,l,h,s] of L)if(!s||s===f){const q=abs(u-c)/l;if(q<1)k-=h*(1-q)**.8}return w*max(.2,k)},serre=L=>[...new Set([0,.06,.12,.2,.28,.36,.44,.52,.6,.68,.76,.82,.87,.91,.945,.97,.988,1,...L.flatMap(([c,l])=>[c-l,c-l*.5,c-l*.12,c+l*.12,c+l*.5,c+l])])].filter(u=>u>=0&&u<=1).sort((x,y)=>x-y)
 const breches=[[.17,.034,.36,1],[.29,.022,.26,-1],[.43,.04,.44,-1],[.5,.018,.2,1],[.63,.036,.5,1],[.77,.028,.4,-1],[.86,.022,.42,1]]
 // Le linge noué autour d'une prise : des tours qui se chevauchent, et un bout qui pend.
 const linge=(M,z0,z1,r,{x=()=>0,sy=.92,n=6,bout=1}={})=>{const l=(z1-z0)/n;for(let i=0;i<n;i++){const z=z0+i*l;M.fut([[z,r],[z+l*.12,r+.008],[z+l*.86,r+.0045],[z+l*1.02,r-.002]],11,hue.lin,{x:x(z+l/2),sy,orne:orne9.toile})}
  if(bout)for(const s of [-1,1])M.nappe((u,v)=>[x(z1)+(r+.004)*cos(.5)+.012*sin(u*4),-(r*.6)-.10*u,z1-.03-.03*v+.03*u*u+s*.0012,mix(1,.8,u)],5,1,hue.lin,{dehors:[0,-.05,z1-s],orne:orne9.toile})}
 // L'épée : plus de gouttière, une pointe mouchée, un rien de travers ; une barre de fer pour garde, un écrou pour pommeau.
 forges9['vieille-sword']=(M,h)=>{
  M.lame(-.165,-allonge9.sword,u=>u<.84?mix(.094,.072,u/.84):.072*sqrt(max(0,1-((u-.84)/.16)**2.6)),u=>.034*mix(1,.7,u)*(u>.86?mix(1,.4,(u-.86)/.14):1),{gorge:[.05,.5,.26,.4],arete:.7,crans:[0,.1,.22,.34,.46,.58,.7,.8,.88,.94,.98,1],fin:serre(breches),denture:ronge(breches),onde:u=>.026*u*u-.012*sin(u*5),plat:h.metal,ame:h.metal,fil:h.metal})
  M.bras(u=>[mix(-.205,.175,u),-.158+.045*(u-.5)-.018*sin(u*5.4),mix(.026,.03,sin(u*PI)),.034],6,6,h.trim,{pans:true,orne:orne9.noir});M.pave(0,0,-.152,.09,.082,.062,.012,h.trim,{orne:orne9.noir})
  M.fut([[-.12,.036],[.16,.037]],9,h.leather,{sy:.88,orne:orne9.cuir});linge(M,-.112,.118,.0415,{n:7});M.fut([[.142,.03],[.15,.05],[.196,.054],[.222,.043],[.232,0]],6,h.trim,{pans:true,vif:true,orne:orne9.noir})
 }
 // La hache : un fer de bûcheron, un seul coin mangé, le manche fendu et ficelé.
 {const crans=[.12,.22,.3,.34,.38,.46,.58,.66,.7,.74,.82,.9],mange=u=>.055*max(0,1-abs(u-.34)/.075)+.035*max(0,1-abs(u-.7)/.06)+.05*max(0,1-u/.1)
 forges9['vieille-axe']=(M,h)=>{forges9.axe(M,h,{fer:M=>taillant9(M,-1,[[.06,-1.095],[.2,-1.09],[.36,-1.26]],[[.06,-.915],[.24,-.94],[.31,-.63]],.095,{bande:orne9.plat,joue:h.trim,ame:h.trim,fil:h.metal,rive:h.trim,ton:.94,pas:[0,.04,.08,...crans,1],denture:mange}),dos:(M,f)=>M.pave(f*.09,0,-1,.06,.1,.15,.014,h.trim,{orne:orne9.noir}),cuir:h.leather,bague:h.trim,or:h.trim,oeil:h.trim,email:0,coiffe:0})
  linge(M,-.2,.2,.0585,{x:z=>manche9(z,-1),n:8,sy:.86});linge(M,-.6,-.47,.05,{x:z=>manche9(z,-1),n:4,sy:.86,bout:0})}}
 // La lance : une perche, une feuille usée tenue par deux rivets, un chiffon à la place du fanion.
 {const L=[[.36,.05,.4,1],[.52,.04,.34,-1],[.7,.05,.44,1]],D=ronge(L)
 forges9['vieille-spear']=(M,h)=>{forges9.spear(M,h,{fanion:null,cuir:h.leather,bague:h.trim,or:h.trim,tete:(M,h,c,or)=>{douille9(M,c,or);M.lame(-1.8,-allonge9.spear,u=>.118*(u<.3?mix(.3,1,ease(u/.3)):max(0,1-((u-.3)/.7)**1.9)**.8),u=>.036*mix(1,.4,u),{gorge:[0,1,0,0],arete:.5,crans:[0,.1,.2,.3,.4,.5,.6,.7,.8,.88,.94,.98,1],fin:serre(L),plat:h.metal,fil:h.metal,denture:D});M.bras(u=>[0,mix(-1.8,-allonge9.spear+.03,u),mix(.022,.002,u),mix(.046,.012,u)],5,4,h.metal,{pans:true,orne:orne9.plat})}})
  linge(M,-.17,.17,.049,{n:9,sy:1});linge(M,-1.5,-1.36,.041,{n:5,sy:1})}}
 // Le marteau : une masse d'atelier, son coin de bois, un éclat en moins.
 forges9['vieille-hammer']=(M,h)=>{const Z=-.915
  M.bras(u=>[.006*sin(u*7),mix(.36,-1.03,u),mix(.055,.049,u),mix(.05,.045,u)],14,10,h.wood,{orne:orne9.noyer});linge(M,-.2,.24,.057,{n:9});linge(M,-.62,-.52,.051,{n:3,bout:0})
  M.pave(-.03,0,Z,.5,.235,.255,.032,h.trim,{orne:orne9.noir});for(const [x,l,k] of [[-.262,.06,1.09],[.205,.055,1.06]])M.pave(x,0,Z,l,.235*k,.255*k,.024,h.metal,{orne:orne9.noir});for(const s of [-1,1]){M.pave(-.03,s*.112,Z,.13,.03,.2,.01,h.trim,{orne:orne9.noir});for(const q of [-.07,.07])M.clou(-.03,s*.126,Z+q,.017,h.metal,s,.6,8)}
  M.pave(0,0,-1.07,.085,.082,.07,.012,h.wood,{orne:orne9.noyer});M.pave(.006,0,-(allonge9.hammer-.02),.05,.07,.04,.008,h.trim,{orne:orne9.noir});for(const q of [-.77,-.7])M.virole(q,.049,.03,h.trim,{sy:.92,h:.009})}
 // ---- L'état d'une arme : la rouille, les entailles, la façon ------------------------------------------------
 const rouille9=[1,.36,0,0],usure9=[.5,.16,0,0],facon13=e=>e===3?'bois':e<2?'vieille':''
 N.facon=facon13
 N.teinter=p=>{const e=p.etatArme??2,u=p.cloak?.userData;p.vieille=facon13(e);if(u?.trempe)u.trempe.value.w=rouille9[e];if(typeof remanier==='function')remanier(p);if(p.sheath)p.sheath.scale.setScalar(1)}
 const marquer=p=>{const W=p.cloak?.userData.scars?.wear.value,i=joints.indexOf('arme');if(W)W[i]=max(W[i],usure9[p.etatArme??2])}
 N.armer=(p,type,etat=2)=>{p.etatArme=type==='hands'?undefined:etat;N.teinter(p);equip(p,type);marquer(p)}
 // Les armes posées dans l'arène partagent une matière : tout le râtelier rouille ensemble.
 N.ranger=(etat=2)=>{N.rateliers=etat;armoury.vieille=etat<2?'vieille':'';const u=armoury.cloak.userData.trempe;if(u)u.value.w=rouille9[etat];for(const o of plinths)if(o.model)rackDisplay(o,o.type)}
 // Qui ramasse une arme la prend comme elle est ; qui la lâche la laisse comme elle était.
 {const u0=fight.unhand;fight.unhand=(p,h,power)=>{const e=p.etatArme,pad=u0(p,h,power);if(pad)pad.etat=e;return pad}}
 listeners.push((name,e)=>{if(name!=='take')return;const {p,pad}=e,avant=p.etatArme;p.etatArme=pad.etat??(pad.stray?avant:N.rateliers);pad.etat=avant;if(p.etatArme!==avant)N.teinter(p);marquer(p)})
 // Une lame rouillée ou une lame de bois marque, elle ne tranche pas : au début, personne ne perd un bras.
 {const g0=gash;gash=function(p,z,info={}){if((info.q?.etatArme===0||info.q?.etatArme===3)&&p.corps&&p.corps.coups[z]>=1){if(z==='tete')p.daze=max(p.daze||0,.5);return}g0(p,z,info)}}
 // ---- L'arme dans le dos, en ville ------------------------------------------------------------------------------
 // La poignée au fourreau va avec la ceinture du plastron ; sans lui, ou pour une autre arme que l'épée, on la porte en travers du dos.
 // Le fer en bas, contre les reins : rien ne touche la tête ni le casque. La lance passe à côté. Sous une cape, le marteau et la hache ne gardent que leur fer dehors.
 const dos9={sword:[[.19,.66,.375],[-.50,-.86,-.03]],axe:[[.27,.58,.385],[-.55,-.83,-.01]],hammer:[[.27,.54,.43],[-.56,-.82,-.01]],spear:[[.29,.04,.37],[.27,.96,.02]]},haut9={axe:[[-.19,.12,.40],[.60,.80,.02],-1],hammer:[[-.17,.10,.42],[.60,.80,.02]]},q9=[V(),V(),V(),new T.Matrix4()]
 N.dos=(p,type)=>{
  if(R.software)return;const place=p.cape.visible&&haut9[type]||dos9[type]||dos9.sword,f=type&&type!=='hands'?type+facon9(p,type)+place[0][1]:'';if((p.dos9?.cle||'')===f){if(p.dos9)p.dos9.g.visible=true;return}
  if(p.dos9){p.dos9.g.removeFromParent();p.dos9=null}if(!f)return
  const g=group(p.body),[at,vers,cote=1]=place,[x,y,z,M]=q9;weaponModel(g,type,p);z.set(...vers).normalize().negate();y.set(0,.08,1).addScaledVector(z,-z.z-.08*z.y).normalize();x.crossVectors(y,z);if(cote<0){x.negate();y.negate()} // le tranchant vers l'extérieur, pas dans les cheveux
  g.quaternion.setFromRotationMatrix(M.makeBasis(x,y,z));g.position.set(...at);g.scale.setScalar(type==='spear'?.9:.94);g.traverse(m=>{if(m.isMesh)m.castShadow=!p.light});p.dos9={g,cle:f}
 }
 // p.armeVille : ce qu'il porte en ville. Sans arme, ni fourreau ni poignée.
 {const a0=animate;animate=function(p,d){a0(p,d);if(!p.nippes&&!p.dos9)return
  const v=p.nippes&&roam?.active&&!p.sword.visible&&!pastime?.nu9?p.armeVille||'':'',cote=v==='sword'&&p.nippes?.plastron;if(p.nippes)p.sheath.visible=!!cote&&p.weapon==='sword';const veut=cote||p.nippes?.cape&&(v==='sword'||v==='spear'||p.nippes.casque)?'':v;if(veut)N.dos(p,veut);else if(p.dos9)p.dos9.g.visible=false}}
 // ---- Les photos : une pièce sur un mannequin en braies, une vieille arme sur l'établi --------------------------------
 const vues9={gants:[.98,2.2,.62,1.22],plastron:[1.12,2.35,.5,1.3],jambes:[.5,2.35,.55,.85],casque:[1.6,2.0,.55,1.75],ecu:[.82,2.0,-.35,1.0],cape:[1.0,3.0,PI-.35,1.35],cimier:[1.86,2.4,.8,2.05],tenue:[1.02,3.5,.42,1.35]}
 {const s0=stagePhoto;stagePhoto=function(k,id){
  if(k!=='nippe'&&k!=='vieille'){const p=mannequin;if(p&&(p.nippes||p.etatArme!=null)){p.etatArme=undefined;N.mettre(p,null)}return s0(k,id)}
  const p=habillerMannequin()
  if(k==='vieille'){const [type,e]=id.split('.');p.etatArme=+e||0;p.nippes=null;p.vieille=facon13(p.etatArme);const o0=weaponModel;weaponModel=function(parent,t9,owner,x){return o0(parent,t9,{...owner,vieille:p.vieille},x)};try{const r=s0('arme',type);p.hard.userData.trempe.value.w=rouille9[p.etatArme];return r}finally{weaponModel=o0;p.vieille=''}}
  p.etatArme=undefined;if(p.hard.userData.trempe)p.hard.userData.trempe.value.w=0;booth.clear();dress(p,myLook());donnerVisage(p,teintesDe(visage));N.mettre(p,id==='tenue'?{...a.nippes}:{[id]:1,...(id==='cimier'?{casque:1}:id==='cape'?{plastron:1}:{})});p.root.traverse(m=>{m.castShadow=false});p.armed=id==='ecu';equip(p,id==='ecu'?'sword':'hands');p.armed=id==='ecu';p.calm=p.armed?0:1;p.root.visible=true;for(let i=0;i<14;i++)animate(p,1/30);p.cape.flush(true);p.accents.stars.visible=p.accents.swipe.visible=false
  const [y,far,turn,h]=vues9[id]||vues9.tenue;return [[-far*sin(turn),h,-far*cos(turn)],[id==='ecu'?-.42:0,y,id==='ecu'?-.4:0]]}}
 // Une photo d'une pièce ou d'une vieille arme : nippes.photo('gants'), nippes.photo('axe',0).
 N.photo=(id,etat)=>{if(etat===undefined&&a.nippes)photos.delete('nippe:tenue');return etat===undefined?still('nippe',id):etat!==2?still('vieille',id+'.'+etat):still('arme',id)}
}
//@@ encres.js
'use strict'
// Les petits dessins au bas des lettres, à la plume, dans l'encre de celui qui écrit. Une vue de 120 sur 100 ; .a : l'encre de couleur, .l : un lavis léger, .f : un trait fin.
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
// Les lettres des habitants. Chacun écrit avec sa main, son papier, ses taches et ses fautes ; la boîte, le pigeon et l'écran sont dans courrier.js.
//   pli12(id,{…})   de : qui écrit          papier : parchemin, sac, copeau, marin, cahier        haut : ce qui est écrit au-dessus
//     t : la lettre, un paragraphe par ligne vide ; « - objet|prix » fait une ligne de facture ; {nom} est ton prénom ; t peut être une fonction qui rend le texte
//     sig, ps : la signature, le post-scriptum     marge : un mot griffonné à côté       avant : ce que l'on remarque avant d'ouvrir
//     dessin, taches : ce qui est dessiné (encres.js), ce qui a coulé      rep : les réponses que l'on peut donner, que la suite retient
//     apres : la lettre dont il faut avoir fini le service       avec : elle arrive en même temps qu'une autre        si : une condition
//     pas : le service, étape par étape         don : le cadeau (dons.js)
//   Une étape : but (ce qu'il faut faire), puis parle:'id' | apporte:[mets],a:'id' | miette | salue:n | trouve:'quoi',n | peche:n | gagne:n | va:[x,z,rayon] | …
//     dit : la petite scène. Une réplique par ligne ; « > réponse | ce qu'il répond » sous la réplique ; entre deux étoiles, un geste.
// Une lettre tient sur un écran de téléphone. On la relit à voix haute ; ce qui est plat s'en va.
const plis12={},suite12=[],pli12=(id,o)=>{o.id=id;plis12[id]=o;const i=o.place?suite12.indexOf(o.place):-1;i<0?suite12.push(id):suite12.splice(i+1,0,id)} // place : juste après telle autre

pli12('boite',{memo:'Tu as donné ton avis sur sa boîte. Elle a surtout retenu le mot « penche ».',de:'pernelle',papier:'copeau',haut:'Ce matin, vite',t:`Salut {nom},

Voilà ta boîte aux lettres. Je l’ai taillée à l’aube. Le toit est droit. C’est la rue qui penche.

Quand tu as du courrier, le drapeau se lève. S’il ne se lève pas, tape dessus. S’il se lève tout seul, tape aussi.

Passe me voir à la taverne. Dis-moi comment tu la trouves. Mais dis-le gentiment : j’ai rangé la scie.`,sig:'Pernelle',ps:'J’ai coupé la feuille à ma règle. Elle est un peu courte. Alors si la fin de la phr',dessin:'boite',
 pas:[{parle:'pernelle',but:'Dire à Pernelle ce que tu penses de sa boîte. Elle est à la taverne',dit:`
Ah ! Ma boîte. *Elle pose sa chope bien droite. La chope glisse.* Alors ?
> Elle est parfaite. | Parfaite ? *Elle se lève d’un bond.* Il y a un piège. Je vais vérifier. … Non. Elle est juste bien. Ça fait drôle.
> Elle penche un peu. | À gauche ? … À gauche, c’est voulu. C’est pour la pluie. À droite, tu m’aurais fait peur.
*Elle tire un paquet de dessous le banc.* Avec les chutes, j’ai fait un porte-lettres. Cinq fentes. J’en voulais six. C’est la règle qui a décidé.`}],don:'porte_lettres'})

pli12('gustave',{memo:'Il t’a prêté Gustave. Gustave trouve qu’il t’a prêté Anselme.',de:'anselme',papier:'parchemin',haut:'À {nom}, salut et gloire !',t:`On t’a donné une boîte. Il te manque une poste. Je te prête Gustave.

Gustave a porté mille lettres. Il a passé la mer, deux orages et une soupe. Un jour, un faucon l’a regardé de travers. On n’a jamais revu le faucon.

Il ne demande pas de salaire. Une miette, c’est tout. Mais de ta main : il est très à cheval là-dessus. Ce qui est rare, pour un pigeon.`,sig:'Anselme, qui a tout vu',ps:'S’il te raconte l’histoire de la soupe, elle est vraie.',dessin:'gustave',taches:[['miettes',62,88,.8,20]],
 pas:[{miette:1,but:'Offrir une miette à Gustave, sur ta boîte',manque:'Trouver de quoi faire une miette : la boulangerie est sur la place',dit:`
*Gustave regarde la miette. Il te regarde. Il regarde la miette.*
> Elle est pour toi. | *Il la prend du bout du bec. On jurerait qu’il a dit merci. On jurerait qu’il ne recommencera pas.*
> C’est de la bonne. | *Il goûte. Il ferme un œil. C’est de la bonne.*
*Il ajuste sa sacoche et claque des talons. Sous la boîte, Anselme a laissé un paquet : « Un perchoir. Gustave dort où il veut. Mais il aime qu’on l’invite. »*`}],don:'perchoir'})

pli12('bonjour',{memo:'Tout a commencé par un bonjour à un chat.',de:'nine',papier:'parchemin',haut:'Pour toi seulement',t:`{nom} !

Je ne répète jamais rien. C’est pour ça que je t’écris.

Il paraît que tu as dit bonjour à un chat. Un bonjour très long. Avec la main.

Moi, je trouve ça très bien. Je ne l’ai dit à personne. Enfin, à Perrine, mais elle avait deviné. Et à Florimond, parce qu’il passait. Et au lavoir, mais tout bas.

Réponds-moi juste : c’est vrai ?`,sig:'Nine',ps:'Dépêche-toi. Florimond cherche déjà une rime.',dessin:'chat',taches:[['eau',90,52,1,0]],
 rep:[['C’est vrai.','« C’est vrai. » Gustave emporte ta réponse. Il marche très vite, pour un pigeon.'],['C’est faux.','« C’est faux. » Gustave emporte ta réponse. Il a l’air déçu.']]})

pli12('sieste',{memo:'Tu lui as gardé une brioche. Il l’a gardée après toi.',de:'garde2',papier:'sac',haut:'De mon poste, debout',t:`Salut {nom},

Je t’écris en gardant. Je garde même les yeux fermés, pour mieux entendre.

Hermine compte mes siestes. Elle en a noté quatre. Moi, je n’en ai senti que trois.

Il me faudrait une brioche. Pas pour la manger : pour rester éveillé. Bon, un peu pour la manger. Mais après, je reste éveillé.`,sig:'Eudes, bien réveillé',ps:'On dit que tu parles aux chats. Demande-leur leur secret, pour les siestes.',marge:'Ça, ce n’est pas moi.',mordue:true,taches:[['beurre',62,30,1.1,0],['miettes',84,14,.8,40]],
 pas:[{apporte:['brioche'],a:'garde2',but:'Apporter une brioche à Eudes, devant l’hôtel de ville',manque:'Acheter une brioche pour Eudes : la boulangerie est sur la place',faim:'*Il renifle l’air autour de toi. Il est très poli. Il ne dit rien. Son ventre, si.*',dit:`
*Il voit la brioche. Il se redresse. Tout le bâtiment a l’air mieux gardé.* Elle est pour moi ?
> Elle est pour le garde. | Alors je la garde. *Il la garde trois secondes. Il mord.* Voilà. Bien gardée.
> C’est contre le sommeil. | *Il mord. Ses yeux s’ouvrent en entier. On ne les avait jamais vus en entier.*
Prends mon coussin de ronde. Il a fait toutes les nuits avec moi. Maintenant, je m’assois à côté, pour ne pas dormir. *Il s’assoit à côté. Il dort.*`}],don:'coussin_ronde'})

pli12('proces',{memo:'Cinq bonjours, dûment constatés.',de:'garde1',papier:'parchemin',regle:true,haut:'PROCÈS-VERBAL Nº 118',t:`Art. 1. Ce matin, {nom} a marché sur le pavé 412. Pied gauche.

Art. 2. Le pavé va bien.

Art. 3. Entre le pavé 412 et le pavé 506, aucun bonjour n’a été relevé. Or il y avait du monde.

Art. 4. {nom} saluera cinq habitants. Tous différents. J’ai vérifié : il y en a assez.`,sig:'Hermine, garde',ps:'On me signale des fiançailles avec un chat. Merci de déclarer le chat.',dessin:'pave',
 pas:[{salue:5,but:'Saluer cinq habitants, tous différents'},{parle:'garde1',but:'Rendre compte à Hermine, devant l’hôtel de ville',dit:`
Cinq bonjours. *Elle trace cinq petits traits, à la règle.* J’en avais compté cinq. C’est agréable, quand le monde tombe juste.
> J’aurais pu en faire six. | Six n’était pas demandé. *Elle note : « A proposé un sixième. » Elle souligne. Deux fois.*
> Et le chat ? | Le chat n’a rien voulu signer.
Voici ton certificat. Article unique. Accroche-le droit. Je passerai.`}],don:'certificat'})

pli12('orage',{memo:'Tu as porté une lettre à un cheval. Il l’a mangée. Vous vous êtes compris.',de:'martin',papier:'cahier',avant:'Sur l’enveloppe : « Pour Orage, troisième stalle ». Gustave s’est trompé de cheval.',a:'Orage',haut:'Mardi soir, à l’écurie',t:`Cher Orage,

Aujourd’hui, il y a eu du vent. Tu as eu peur d’un sac. Moi, d’un monsieur. On a bien travaillé.

J’ai dit bonjour à Dame Brune. Elle n’a pas entendu. Mais je l’ai dit.

Je voudrais parler à {nom}, un jour. Je n’ose pas. Toi, tu pourrais ? Un petit signe de tête. Tu fais ça très bien.`,sig:'Ton Martin',ps:'Mange le trèfle, cette fois. Pas la lettre.',dessin:'trefle',
 pas:[{va:[-35.1,79.1,2.1],but:'Porter la lettre à son vrai destinataire : Orage, aux Lices',porte:'lettre',dit:`
*Orage renifle l’enveloppe. Il la lit, sans doute. Puis il la mange.*
> Il avait dit : pas la lettre. | *Orage te regarde. Il te fait un petit signe de tête. Il fait ça très bien.*
> C’est bien ce que je pensais. | *Il mâche. C’était pour lui. Il en fait ce qu’il veut.*`},{parle:'martin',but:'Trouver Martin, le palefrenier',dit:`
*Son balai s’arrête.* Tu… tu l’as lue ?
> Un petit peu. | *Il devient très rouge.* Alors tu sais. … Alors c’est dit. … C’était plus facile que prévu.
> Orage l’a mangée. | *Il sourit à ses bottes.* Il garde tout. C’est sa façon. … Bonjour, au fait. Voilà. Je l’ai dit.
Il t’a… il t’a répondu. *Il te tend une feuille. Il y a un sabot dessus.* C’est long, pour lui.`}],don:'reponse_orage'})

pli12('mille',{memo:'Un poisson pour le plus grand acteur du monde.',de:'lison',papier:'cahier',haut:'CHAPITRE MILLE',t:`Le chevalié {nom} arriva à minuit et demi. Il fesait noir. Le dragon tenait Moustique dans sa grande gueule !!! (Moustique, c’est mon chat. Il joue son propre rôle.)

Et là…

Et là c’est tout. Moustique veut plus jouer. Il dit qu’un acteur, sa mange. Il lui faut un poisson. Un vrai. Après, il fera semblant d’avoir peur. Il a promi.`,sig:'Lison, hauteur',ps:'Moustique é pas au courant pour le mariage. Il veut bien si y a du poisson.',dessin:'dragon',taches:[['confiture',95,88,.72,30]],
 pas:[{peche:1,but:'Pêcher un poisson pour Moustique, au bout du ponton'},{parle:'lison',porte:'poisson',but:'Porter le poisson à Lison. Elle court autour de la fontaine',dit:`
UN POISSON ! *Moustique sort de nulle part. Il y retourne, avec le poisson.*
> Et le dragon ? | Il attend. … Ça y est ! Moustique a fait semblant d’avoir peur ! Il a même fermé les yeux ! … Il dort. C’est encore mieux.
> Il joue bien ? | C’est le plus grand acteur du monde. Il fait le chat. On y croit TOUT LE TEMPS.
Tiens, c’est la couverture du livre. Toi, t’es à gauche. À droite aussi, parce que j’ai raté la première fois.`}],don:'chapitre_mille'})

pli12('rouge',{memo:'Tu as porté un ruban rouge, qui était vert, et tu n’as rien dit de trop.',de:'aldric',papier:'parchemin',haut:'De mon étal, en confidence',t:`Cher {nom},

Odile et moi, cela fera vingt et un ans jeudi. J’ai choisi pour elle un ruban rouge. Un rouge profond. Un rouge de laitue au printemps.

Je voudrais qu’elle l’ait sans façon. Si je le lui donne moi-même, j’aurai l’air de lui demander s’il est bien rouge. Or il est rouge.

Passe le prendre à mon étal, veux-tu ? Et porte-le-lui comme une chose toute simple.`,sig:'Ton Aldric',ps:'Pour ton mariage, j’ai un très beau voile blanc. Je l’ai fait vérifier.',dessin:'ruban',
 pas:[{parle:'aldric',but:'Prendre le ruban à l’étal d’Aldric',dit:`
Le voici. *Il le tient comme un oiseau. Il est vert.* Rouge, n’est-ce pas ?
> Très rouge. | *Il respire.* Je le savais. Il m’a paru rouge dès le premier jour.
> Il est magnifique. | Ce n’était pas ma question. … *Il sourit.* C’est très délicat de ta part.
Va vite. Et ne lui dis pas que je tremblais.`},{parle:'odile',porte:'ruban',but:'Porter le ruban à Odile, Au Fil d’Or',dit:`
*Elle ferme les yeux. Elle le touche du bout des doigts.* Rouge.
> Il est vert. | Chut. *Elle le noue à son poignet.* Il est rouge depuis vingt et un ans. On ne change pas une couleur qui marche.
> Parfaitement rouge. | *Elle te regarde longtemps.* Toi, tu sais tenir un secret. Une aiguille, on verra.
Dis-lui que je l’ai reconnu les yeux fermés. Et prends le reste du rouleau : j’en ai fait un nœud, pour chez toi.`}],don:'noeud_rouge'})

pli12('oeufs',{memo:'Trois œufs retrouvés. Et un pouce.',de:'basile',papier:'parchemin',haut:'(Lis tout bas, elle écoute.)',t:`{nom}, la Générale a pondu. Trois fois. Nulle part où il fallait.

Elle cache ses œufs pour voir si je tiens à elle. Un vers l’arène, un aux Lices, un au port. Moi, je cherche. Elle me suit, et elle compte les points.

Si tu les trouves, porte-les à deux mains. Et si elle te croise, marche droit. Elle juge les démarches.`,sig:'Basile',poule:true,ps:'Elle est vexée. Elle pensait être invitée au mariage.',dessin:'poule',
 pas:[{trouve:'oeuf',n:3,but:'Retrouver les œufs de la Générale : vers l’arène, aux Lices, au port'},{parle:'basile',porte:'oeufs',but:'Rapporter les œufs à Basile, à la Ménagerie',dit:`
*Il compte à voix basse.* Un. Deux. Trois. … Quatre ? *Il regarde mieux.* Ah non. Ça, c’est mon pouce.
> Elle doit être contente. | *La Générale passe. Elle ne regarde personne.* Elle est folle de joie.
> Et si elle recommence ? | Elle recommencera. C’est comme ça qu’elle dit bonjour.
J’en ai peint un, dur, pour toi. C’est elle, de profil. Elle a posé. Enfin, elle est passée.`}],don:'oeuf_generale'})

pli12('merci',{memo:'Un fil coupé à ta manche. C’était l’autre manche.',de:'odile',apres:'rouge',papier:'parchemin',haut:'Entre deux ourlets',t:`{nom},

Aldric m’a demandé si le ruban m’avait plu. J’ai répondu : « Il est d’un rouge rare. » Il a sifflé jusqu’au soir.

Tu aurais pu lui dire. Tu ne l’as pas fait. En couture, on appelle ça un point invisible. Ce sont les plus solides.

Il y a un fil qui dépasse à ta manche. Passe, je te le coupe. On fera semblant que c’est pour le fil.`,sig:'Odile',ps:'Non. L’autre manche.',dessin:'aiguille'})

pli12('facture',{memo:'Une victoire, propre, versée sur une vieille facture.',de:'brune',papier:'parchemin',regle:true,haut:'FACTURE',t:`Doit : {nom}.

- Un compliment : « Pas si mal, ta garde »|1
- Un hochement de tête|1
- Un demi-sourire (erreur de ma part)|offert

À rendre : une victoire. N’importe laquelle, mais propre.

Délai : aucun. Je ne cours pas après les gens. Je les attends.`,sig:'Dame Brune',ps:'Vœux de mariage : compris dans le prix.',dessin:'epee',
 pas:[{gagne:1,but:'Gagner un duel, proprement, pour Dame Brune'},{parle:'brune',but:'Faire solder ta facture par Dame Brune, aux Lices',dit:`
J’ai regardé. *Elle ouvre son carnet. Elle raye une ligne, lentement.* Soldé.
> C’était propre ? | C’était… *Elle cherche un mot moins gentil. Elle n’en trouve pas.* Oui.
> On est quittes. | Non. *Elle écrit une nouvelle ligne.* Ça, c’était un très beau duel. Tu me dois encore quelque chose.
Prends ce heaume. Il est trop petit pour une tête. Il tiendra tes factures. *Elle a l’air de penser qu’il y en aura d’autres.*`}],don:'presse_papier'})

pli12('poisson',{memo:'Un quart d’heure de silence, au bout du ponton. Vous avez beaucoup parlé.',de:'goulven',papier:'marin',seul:true,t:'Poisson. Toi. Ponton.',sig:'G.',ps:'Un chat. Bon.',dessin:'hamecon',taches:[['eau',70,72,1.4,0]],
 pas:[{peche:1,but:'Pêcher au bout du ponton, à côté de Goulven'},{parle:'goulven',but:'Dire bonjour à Goulven. Ou ne rien dire',dit:`
Hmpf. *Il pousse son seau de la largeur d’une main. C’est pour que tu t’assoies.*
> *S’asseoir.* | *La mer passe. Un quart d’heure aussi. Il hoche la tête. Vous avez beaucoup parlé.*
> Il fait beau. | … *Il réfléchit.* Hmpf. *C’était un oui.*
*Il décroche une ficelle de vieux flotteurs et te la pose dans les bras.* Fenêtre. *Il veut dire : ça fera joli à ta fenêtre.*`}],don:'flotteurs'})

pli12('traduction',{memo:'Elle t’a appris à lire entre « toi » et « ponton ».',de:'rozenn',avec:'poisson',papier:'marin',haut:'{nom} !',t:`GOULVEN T’A ÉCRIT ! TROIS MOTS ! JE NE L’AI PAS VU SI BAVARD DEPUIS LA GRANDE MARÉE !

JE TE TRADUIS : « Il fait doux, ça mord, viens t’asseoir près de moi. Ta compagnie me ferait grand plaisir. »

C’EST ÉCRIT LÀ, ENTRE « TOI » ET « PONTON » ! IL FAUT SAVOIR LIRE !`,sig:'ROZENN',ps:'(Vas-y, s’il te plaît. Il a repassé sa chemise.)',dessin:'homard',taches:[['eau',14,20,.9,0]]})

pli12('etoile',{memo:'Une étoile de plus, là-haut. Elle porte ton nom, à côté de la soupe.',de:'ysee',papier:'parchemin',nuit:true,haut:'Le 32, très tard ou très tôt',t:`{nom},

J’en ai trouvé une que personne n’avait comptée. Elle est petite. Elle clignote, comme quelqu’un qu’on dérange.

Va la voir au bout du quai. S’il fait jour, vas-y quand même : elle y est aussi. C’est juste qu’on ne la voit pas.

J’ai oublié de dîner, je crois. Ou alors j’ai dîné deux fois.`,sig:'Ysée',ps:'J’ai regardé pour le mariage : les astres sont d’accord. Le chat, je n’ai pas osé lui demander.',dessin:'etoiles',taches:[['tasse',84,58,1.25,0]],
 pas:[{va:[48.6,76,2.4],but:'Regarder l’étoile d’Ysée, au bout du quai',dit:()=>(moment7()==='nuit'||moment7()==='soir'?'*Là-haut, toute seule, elle clignote. Elle a l’air gênée qu’on la regarde.*':'*Du bleu. Rien que du bleu. Mais tu sais qu’elle est derrière. Elle aussi, sans doute.*')+`
> *Lui faire un signe.* | *Elle a clignoté deux fois. Ça ne prouve rien. Ça fait plaisir quand même.*
> *Ne pas bouger.* | *Vous restez là, toi et elle, sans vous déranger.*`},{parle:'ysee',but:'Dire à Ysée que tu l’as vue',dit:`
Alors ? *Elle recule pour mieux t’entendre. Elle heurte un réverbère. Elle lui demande pardon.*
> Elle est toute petite. | De loin, oui. De près, c’est nous qui devons lui paraître minuscules.
> Elle s’appelle comment ? | C’est bien le problème. Il fallait écrire quelque chose dans la colonne.
Alors j’ai écrit ton nom. C’était la seule chose que j’avais en tête. *Elle te tend la carte.* Le point doré. À côté, c’est de la soupe.`}],don:'carte_ciel'})

pli12('piece',{memo:'Quarante brioches pour un bonjour.',de:'perrine',papier:'sac',haut:'{nom} !!!',t:`LA PIÈCE MONTÉE EST PRÊTE ! Quatre étages ! Quarante brioches ! Et tout en haut, un petit chat en sucre !

Aubry a pleuré dans la pâte. Elle est encore meilleure.

Viens vite ! Et amène le chat ! Est-ce qu’il danse ? J’ai prévenu toute la rue, mais c’est une SURPRISE !`,sig:'Perrine',ps:'C’était un secret jusqu’à midi ! Il est midi une !',dessin:'gateau',taches:[['farine',24,66,1.5,0],['farine',82,24,1.1,60],['beurre',70,82,.8,0]],
 pas:[{parle:'perrine',but:'Dire la vérité à Perrine, devant sa boulangerie',dit:`
ALORS ! C’est pour quand ? *Elle a de la farine jusque dans les cils.*
> Il n’y a pas de mariage. | Pas de… *Elle regarde les quatre étages. Les quatre étages la regardent.* Pas du tout ?
> J’ai juste dit bonjour à un chat. | Bonjour ? … Juste bonjour ? *Elle s’assoit sur un sac.* J’ai fait quarante brioches pour un bonjour.
Mais c’est Florimond qui me l’a dit ! Il l’a même chanté !`},{parle:'florimond',but:'Demander à Florimond d’où vient l’histoire',dit:`
♪ Le chat dit oui au chevalier en h… ♪ Ah. C’est toi.
> D’où tiens-tu ça ? | De Milo. Il m’a dit « amoureux ». J’ai mis « mariage ». « Amoureux », avec « heaume », ça ne va pas du tout.
> Il n’y a pas de mariage. | Pas de… Mais j’ai neuf couplets ! *Il compte sur ses cordes.* Huit et demi.
Vois avec Milo. Moi, je ne fais que la musique.`},{parle:'milo',but:'Interroger Milo. Il court autour de la fontaine',dit:`
*Il freine. Sa casserole continue un peu.* C’est pas moi !
> Je n’ai encore rien dit. | Ah. … Bon, c’est un peu moi. J’ai dit « amoureux ». Parce que Nine a dit « un bonjour très très long ».
> Qui t’a parlé du chat ? | Nine ! Elle le dit à personne. Elle me l’a dit deux fois.
Alors y a plus de mariage ? Et les brioches ? *Il réfléchit très vite.* Je peux aider. Pour les brioches.`},{parle:'perrine',but:'Tout raconter à Perrine',dit:`
Nine ! *Elle éclate de rire. La pièce montée tremble.* Quarante brioches pour un bonjour ! C’est le plus beau bonjour de l’année !
> Qu’est-ce qu’on en fait ? | On les mange ! On dira que c’est la fête du bonjour. J’ai déjà prévenu la rue !
> Pardon pour les brioches. | Pardon ? Mais Aubry n’avait pas pleuré comme ça depuis notre premier four ! Il est RAVI !
Et ça, c’est pour toi. *Elle cueille le petit chat en sucre.* Ne le mange pas. Enfin, pas devant lui.`}],don:'chat_sucre'})

pli12('aveu',{memo:'C’était elle. Tu t’en doutais. Elle aussi.',de:'nine',apres:'piece',papier:'parchemin',haut:'Cette fois, vraiment pour toi seulement',t:C=>`{nom},

C’est moi. Je ne répète jamais rien, sauf cette fois.

${C.reponse('bonjour')===1?'Tu m’avais dit que c’était faux. J’ai répété que tu disais que c’était faux. Ça n’a rien arrangé.':'J’avais dit : « un bonjour très long ». Il m’est revenu : « un mariage, quatre étages, et le chat est riche ».'}

J’ai appris une chose : les gens n’ajoutent que ce qu’ils aimeraient. Tout le monde avait envie d’un mariage.

Viens me voir. Je serai dans la rue, je n’écoute personne. J’ai un objet pour toi. Il ne répète rien. Je l’ai essayé : c’est insupportable.`,sig:'Nine',ps:'Les brioches étaient très bonnes.',dessin:'coquillage',
 pas:[{parle:'nine',but:'Retrouver Nine, rue des Bannières',dit:`
*Elle regarde à gauche. Elle regarde à droite. Il n’y a personne. Elle a l’air déçue.* Tu m’en veux ?
> Un peu. | C’est juste. *Elle baisse la tête. Elle la relève.* C’était quand même une très belle pièce montée.
> C’était drôle. | *Elle te serre la main. Elle la garde un peu.* Bon. Maintenant, je ne dirai de toi que du vrai. Ça va me changer.
C’est un coquillage. Tu lui dis quelque chose, il répond toujours « chhh ». J’ai tenu deux jours. *Elle te le donne.* Avec toi, il sera bien.`}],don:'coquillage'})

// Les quatre mots que Perrine a cachés derrière les portes du calendrier de l'hiver. Leur texte est dans calendrier.js ; ici, ils prennent son papier et sa main.
// Ils ne passent pas par la boîte : ouvrir la porte, c'est recevoir le mot (courrier.js, accorder).
;[[1,'miettes'],[7,'farine'],[13,'beurre'],[20,'farine']].forEach(([porte,tache],i)=>pli12('hiver'+(i+1),{de:'perrine',papier:'sac',calendrier:i,titre:'le calendrier de l’hiver',haut:'Derrière la porte '+porte,si:()=>false,t:()=>typeof calendrier12==='object'?calendrier12.mots[i].replace(/\s*Perrine\s*$/,''):'',sig:'Perrine',dessin:'houx',taches:[[tache,80,[62,18,70,24][i],1,i*40]]}))
//@@ lettres-jardin.js
'use strict'
// Les lettres du jardin : chacune apporte ses graines (potager.js), et repart avec ce qui a poussé. Même notation que lettres.js.
//   Étapes de plus : seme:'plante' | arrose:1,n | cueille:'plante' (ou une liste),n | bonjour:1.      place : la lettre après laquelle elle se range dans la suite.
// Rien n'y presse : ce qui est semé attend, ce qui est mûr aussi.

pli12('graines',{memo:'Quatre carrés de terre. Et une carotte heureuse.',de:'colas',papier:'sac',place:'gustave',avant:'L’enveloppe fait un petit bruit de maracas.',haut:'Du fond du champ',t:`Salut {nom},

Derrière l’arène, sur le pré, il y a quatre carrés de terre. Ils sont à moi. Enfin, ils sont à qui les arrose.

Voilà deux sachets : carottes et choux. Tu sèmes, tu arroses, tu vas te battre un peu. Quand tu reviens, ça a poussé. C’est le seul travail que je connaisse qui se fait tout seul.

Et rien ne se perd. Un légume, ça attend. Il n’a que ça à faire.`,sig:'Colas',ps:'Tu peux leur parler. Mais pas de soupe : ils sont susceptibles.',dessin:'carotte',taches:[['miettes',86,90,.7,10]],
 pas:[{seme:['carotte','chou'],but:'Semer les graines de Colas : quatre carrés, sur le pré, à gauche en sortant de l’arène'},{arrose:1,but:'Arroser ce que tu as semé. L’arrosoir t’attend sur place'},{cueille:['carotte','chou'],n:3,but:'Laisser pousser, te battre un peu, puis cueillir'},{parle:'colas',but:'Montrer ta récolte à Colas, à son étal',dit:`
*Il prend une carotte. Il la renifle. Il la met à son oreille.* Elle est heureuse. Ça s’entend.
> Qu’est-ce qu’elle dit ? | Rien. C’est à ça qu’on le reconnaît. Une carotte malheureuse, ça n’arrête pas.
> Elle est un peu tordue. | Évidemment ! Une carotte toute droite, c’est une carotte qui n’a rien vécu.
Garde tout. C’est toi qui as su attendre. *Il te tend un panier.* Il était à mon père. Il n’a jamais été vide. Enfin, si. Mais on disait qu’il était grand.`}],don:'panier_recolte'})

pli12('arrosoir',{memo:'Une courge et un seau, exactement du même poids.',de:'bertrande',papier:'parchemin',place:'proces',apres:'graines',haut:'En posant mes seaux',t:`{nom}.

Tu arroses, sur le pré. Je t’observe en passant.

L’eau, ça se porte à deux mains et ça se verse sans parler. Toi, tu fais la conversation aux choux.

Je t’envoie un sachet de courges. Ça boit beaucoup. Et ça dit merci en grossissant. C’est ma façon préférée de dire merci.`,sig:'Bertrande',ps:'Ne renverse pas. C’est moi qui monte la suivante.',dessin:'arrosoir',taches:[['eau',84,20,1.1,0]],
 pas:[{arrose:1,n:2,but:'Arroser deux carrés sans rien renverser, ou presque'},{cueille:'courge',n:3,but:'Semer les courges de Bertrande, puis les cueillir'},{parle:'bertrande',but:'Apporter une courge à Bertrande',dit:`
*Elle soupèse la courge. Elle soupèse son seau.* Pareil. Mais la courge, elle, ne déborde pas.
> C’est grâce à ton eau. | L’eau ne fait rien. Elle passe. *Elle regarde ses mains.* C’est déjà beaucoup, de passer au bon endroit.
> Tu veux la goûter ? | Je préfère la regarder. *Elle la regarde trois secondes. Pour elle, c’est très long.*
Prends mon vieil arrosoir. Il fuit un peu. Comme ça, il sert même quand on ne s’en sert pas.`}],don:'arrosoir_cuivre'})

pli12('fraises',{memo:'Tu as vu un traité de paix. Il était délicieux.',de:'milo',papier:'cahier',place:'mille',apres:'graines',haut:'C’est la guère !!!',t:`Chevalié {nom}, Lison a prit le rocher de la fontaine. Moi j’ai le banc. Moustique é neutre.

On veut bien faire la paix, mais y faut un trété. Et un trété, sa se signe avec du rouge. Du vrai. Du qui se mange.

Voilà des graines de fraises. Je les é trouvé dans ma poche. Y avait aussi un escargot. Y va bien.`,sig:'Milo, générale en chef',ps:'Lison dit que cé elle, la chef. On a mis sa dans le trété aussi.',dessin:'traite',taches:[['confiture',93,57,.5,80]],
 pas:[{seme:'fraise',but:'Semer les fraises de la paix, sur le pré'},{cueille:'fraise',n:6,but:'Cueillir les fraises quand elles sont rouges'},{parle:'milo',but:'Porter les fraises à Milo, qui court autour de la fontaine',dit:`
*Il compte les fraises. Il en mange une. Il recompte.* Y en a sept. C’est parfait.
> Il y en avait huit. | C’était un espion. *Il a du rouge jusqu’aux oreilles.*
> Et Lison ? | Elle a la moitié ! C’est écrit ! Article deux : « Moitié-moitié, sauf la grosse. »
On a signé avec les doigts. Tiens, c’est ta copie. T’es le témoin. Si y a encore la guerre, faut la montrer très fort.`}],don:'traite_paix'})

pli12('herbier',{memo:'Un bouquet de lavande, porté de dos, sans courir.',de:'mahaut',papier:'parchemin',place:'merci',apres:'graines',haut:'Avec un mouchoir',t:`{nom},

Je commence un herbier. Page un : la lavanTCHOUM. Pardon. La lavande.

Je la connais très bien. De loin. Dès que j’approche, je pleure, et les clients croient que quelqu’un est mort.

Voudrais-tu en faire pousser pour moi ? Tu me l’apporterais de dos, sans courir. Voici le sachet. Je l’ai fermé avec trois nœuds et une pince à lin

TCHOUM.`,sig:'Mahaut',ps:'La tache, ce n’est pas une larme. Enfin, si. Mais une larme de rhume.',dessin:'lavande',taches:[['eau',78,70,.9,20]],
 pas:[{seme:'lavande',but:'Semer la lavande de Mahaut'},{cueille:'lavande',n:4,but:'Cueillir la lavande. Les abeilles prêtent volontiers'},{parle:'mahaut',but:'Porter la lavande à Mahaut. De dos, sans courir',dit:`
*Elle tend la main sans regarder. Elle retient son souffle. Elle devient mauve, comme la lavande.*
> À tes souhaits. | Pas encorATCHOUM ! *Elle rit et elle pleure en même temps.* C’est la plus belle que j’aie jamais vue. Enfin… devinée.
> Je la pose là. | Doucement. *Elle l’admire par-dessus son mouchoir.* Les plus belles choses du monde, je les ai toutes vues floues.
Elle ira page un. Page deux, j’ai laissé un blanc : c’est l’éternuement. *Elle te tend un cadre.* Celui-ci, c’est le double. Avec une vitre. J’ai pensé à moi.`}],don:'herbier'})

pli12('soleils',{memo:'Trois soleils tordus. Le plus tordu, c’est lui.',de:'aubry',papier:'sac',place:'aveu',apres:['piece','graines'],haut:'Trois heures du matin. Ou du soir.',t:`{nom},

Bientôt, c’est la fête de Perrine. Tu connais son soleil, sur les brioches ? Il est tordu. C’est moi qui ai taillé le tampon, la nuit de nos fiançailles. J’étais amoureux et je dormais debout.

Je voudrais lui en offrir un vrai. Un qui pousse. Tu aurais la place ? Je te mets les grai

nes. Pardon. J’ai fermé les yeux entre les deux.`,sig:'Aubry',ps:'Pas un mot avant midi. Après midi, elle aura deviné.',dessin:'soleils',taches:[['farine',72,56,1.6,0],['beurre',18,84,.8,0]],
 pas:[{seme:'tournesol',but:'Semer les tournesols d’Aubry'},{cueille:'tournesol',n:3,but:'Attendre qu’ils soient plus grands que toi, puis les cueillir'},{parle:'perrine',porte:'tournesols',but:'Offrir les tournesols à Perrine, de la part d’Aubry',dit:`
POUR MOI ? *Elle disparaît derrière. On ne voit plus que la farine.*
> De la part d’Aubry. | AUBRY ! … Il dort ? Il dort. *Elle baisse la voix. C’est encore très fort.* Regarde-le. Il a de la pâte dans l’oreille. Je l’épouserais tout de suite. ENFIN, ENCORE !
> Il y en a un de tordu. | C’est le plus beau ! *Elle le redresse. Il se penche. Elle le redresse. Il se penche.* Voilà. Celui-là, c’est lui.
On en garde un pour la boutique ! Les deux autres sont pour toi. Ils se tiennent l’un à l’autre. Ne les sépare JAMAIS !`}],don:'soleils'})

pli12('geante',{memo:'Marguerite a une cousine. On ne l’a pas pesée.',de:'colas',papier:'sac',place:'soleils',apres:'arrosoir',haut:'À lire assis',t:`{nom},

Marguerite s’ennuie. Tu sais, ma courge. Elle ne passe plus la porte, alors les visites, forcément, ça se fait rare.

Je voudrais lui donner une cousine. Une grande. Une énorme. Je t’ai mis la graine. Il n’y en a qu’une. Elle a déjà l’air d’avoir faim.

Ça prendra des jours, ou beaucoup de duels. N’aie pas peur si elle grossit la nuit. N’aie pas peur non plus si elle grossit le jour.`,sig:'Colas',ps:'Devant Marguerite, ne dis pas « citrouille ». On dit « la cousine ».',dessin:'citrouille',taches:[['miettes',14,92,.6,0]],
 pas:[{seme:'citrouille',but:'Semer la graine de la cousine. Elle prendra un carré à elle toute seule'},{cueille:'citrouille',but:'Laisser la cousine grossir autant qu’elle veut, puis la soulever'},{parle:'colas',but:'Annoncer la nouvelle à Colas',dit:`
*Il enlève son chapeau.* Elle est… *Il fait le tour avec les bras. Ses bras ne suffisent pas.* Elle est d’une rondeur.
> On la pèse ? | Jamais. On ne pèse pas la famille. *Il lui tapote le flanc, dans le vide.* Et ma balance a peur.
> Marguerite va l’aimer ? | Je les ai présentées par la fenêtre. Elles n’ont rien dit. Pendant une heure. Elles s’adorent.
Garde-la près de chez toi. Un jour de pluie, va lui parler. Elles écoutent mieux que les maigres.`}],don:'cousine'})

pli12('sansnom',{memo:'Le père de Colas disait bonjour à tout. Il en restait une graine.',de:'colas',papier:'sac',si:C=>C.etat.g.colas?.c===1,haut:'À propos de la graine',t:`{nom},

La graine que je t’ai donnée, celle qui n’a pas d’étiquette. Plante-la.

J’ai cherché dans les papiers. J’ai retrouvé son sachet, vide, avec l’écriture de mon père. Il avait marqué : « Attendre de voir. »

Donc je ne sais toujours pas ce que c’est. Mais maintenant, je sais de qui elle vient.`,sig:'Colas',ps:'Si ça mord, dis-lui que tu viens de ma part.',dessin:'fleur',
 pas:[{seme:'mystere',but:'Semer la graine sans étiquette'},{bonjour:1,but:'Attendre de voir. Et quand on voit, dire bonjour'},{parle:'colas',but:'Dire à Colas ce que c’était',dit:`
Alors ? C’est quoi ?
> Une fleur qui dit bonjour. | *Il ne rit pas. Il s’assoit sur une cagette.* … Mon père disait bonjour à tout. Aux poireaux. À la pluie. À la charrette.
> Viens la voir. | J’y suis allé ce matin. *Il tourne son chapeau entre ses doigts.* Elle m’a salué. Personne ne m’avait salué comme ça depuis mon père.
Mets-la près de ta porte. Une maison où quelqu’un dit bonjour, ce n’est jamais une maison vide.`}],don:'fleur_bonjour'})
//@@ liens.js
'use strict'
// L'amitié, habitant par habitant : ce qu'il aime, ce que l'on devine de ce qu'il aime, ce qu'il dit quand on lui offre quelque chose,
// son invitation à trois cœurs, le repas chez lui, et la vraie conversation des cinq cœurs, au bout de laquelle il donne son souvenir (cadeaux7).
//   lien12(id,{aime, indice, oh, merci, invite, table, coeur})      même notation que les scènes de lettres.js
// Rien n'est jamais repris : un cœur gagné reste gagné. Relire à voix haute, couper ce qui est plat.
const liens12={},lien12=(id,o)=>{liens12[id]=o}

lien12('odile',{aime:'coing',indice:'Elle garde un petit carré doré dans sa boîte à boutons. Ce n’est pas un bouton.',
 oh:'*Elle le tient entre deux doigts, comme un bouton rare.* De la pâte de coing. Tu as fouillé dans ma boîte, toi.',merci:'C’est gentil. Je le pose loin du velours. Très loin.',
 invite:'Viens dîner, un soir où tu n’as rien de mieux. Aldric met la table. Il est très fier des serviettes : elles sont « toutes rouges ». Dis comme moi.',table:`
*La table est mise. Une serviette rouge, une verte, une verte, une rouge.* Aldric les a assorties. N’est-ce pas ?
> Parfaitement assorties. | *Aldric gagne deux centimètres. Odile te sert en premier. C’est une décoration.*
> Elles sont… joyeuses. | Joyeuses ! *Elle rit derrière sa main.* C’est le mot que je cherchais depuis vingt et un ans.
*On mange sans se presser. Sous la table, elle te recoud un bouton. Tu ne t’en aperçois qu’au dessert.*`,coeur:`
Assieds-toi là. *Elle enfile une aiguille. Elle la repose.* Je voulais te dire quelque chose, et je couds depuis une heure pour l’éviter.
> Je t’écoute. | Voilà. Quand tu te bats, maintenant, je garde les yeux ouverts. Ce n’est pas du courage. C’est au cas où tu regarderais de mon côté.
> Tu peux coudre en parlant. | *Elle reprend l’aiguille, soulagée.* C’est plus facile, les mains prises. Quand tu te bats, maintenant, je garde les yeux ouverts. Au cas où tu regarderais.
Je n’ai pas eu d’enfant à qui coudre des ourlets. J’ai eu une ville. *Elle coupe le fil avec les dents.* Et puis toi, avec ta manche qui s’effiloche toujours du même côté.
> Je ferai attention à ma manche. | Surtout pas.
> Merci, Odile. | *Elle hoche la tête, très vite, plusieurs fois.*`})

lien12('aldric',{aime:'sureau',indice:'Il dit que sa boisson préférée est rouge. Elle est violette.',
 oh:'Du sirop de sureau ! *Il le lève vers la lumière.* Quel beau rouge. … Ne dis rien. Je sais qu’on en parle.',merci:'Oh, merci. C’est très… *il cherche la couleur* …bon.',
 invite:'Odile fait sa tarte. Moi, je choisis la nappe. Viens, et donne-moi ton avis avant elle : un hochement de tête pour « bleu », deux pour « danger ».',table:`
*Il t’attend à la porte, une nappe sur chaque bras.* Vite. Laquelle est la bleue ?
> Celle de gauche. | *Il la met. Odile entre, s’arrête, sourit.* Il te souffle, en passant : « Je te dois une nappe. »
> Les deux sont belles. | Tu es d’une prudence remarquable. *Il met les deux. C’est très réussi.*
*Il raconte comment il a rencontré Odile. Elle corrige les couleurs. Il les garde comme elles étaient.*`,coeur:`
*Il plie une étoffe. Il la déplie. Il la replie.* Je vais te dire une chose que je n’ai dite à personne. Je sais.
> Tu sais quoi ? | Pour le rouge. Pour le vert. Depuis toujours. *Il baisse la voix.* C’est elle qui ne sait pas que je sais.
> Je m’en doutais. | Évidemment. Toi, tu regardes les gens. *Il baisse la voix.* Elle, elle croit que je ne sais pas. Depuis vingt et un ans.
Chaque matin, elle range mes bobines dans le bon ordre, en cachette. Si je lui disais que je sais, elle n’aurait plus à le faire. … Et moi, je n’aurais plus la preuve.
> La preuve de quoi ? | *Il te regarde comme si tu demandais de quelle couleur est le ciel.* Eh bien. Qu’elle m’aime.
> Je ne dirai rien. | Je sais. C’est pour ça que c’est à toi que je le dis.`})

lien12('garin',{aime:'tomme',indice:'À midi, il mange toujours la même chose, sans lever les yeux. Ça vient d’une cave.',
 oh:'*Il s’arrête. Il pose le marteau. Il ne pose jamais le marteau.* Bien.',merci:'Hm. *Il le range. Il a dit merci avec le sourcil.*',
 invite:'Soupe. Ce soir. Ou demain. Viens.',table:`
*On dîne sur l’enclume. Jehanne parle, Milo parle, Garin coupe le pain.*
> C’est bon. | Hm. *Milo traduit : « Il est très content. »*
> *Couper le pain à ton tour.* | *Il regarde comment tu tiens le couteau. Il déplace ton pouce de trois millimètres. C’est tout. C’est énorme.*
*À la fin, il range les bols. Il laisse le tien dehors, pour la prochaine fois.*`,coeur:`
*Il te montre un tabouret. Il s’assoit aussi. Le feu parle un moment.* Mon père a dit onze phrases dans sa vie.
> Lesquelles ? | « Passe-moi ça. » « Pas comme ça. » « Comme ça. » … Je les ai toutes. *Il compte sur ses doigts. Il s’arrête au dernier.*
> *Attendre.* | *Le feu reparle un peu.* Tu sais attendre. Lui aussi, il savait.
La dernière, c’était : « C’est bien. » J’ai remis la pièce au feu, pour qu’il voie pas ma tête.
> Tu aurais aimé qu’il le dise avant ? | Non. … *C’est long.* Si.
> Tu parles plus que lui. | Douze phrases, là. *Il a presque souri.* C’est à cause de toi.
C’est bien. *Il a dit ça en te regardant. Puis il est retourné au feu, très vite.*`})

lien12('jehanne',{aime:'tarte',indice:'Quand elle casse une croûte, ce n’est pas de la colère. C’est de la gourmandise.',
 oh:'Une tarte. *Elle la goûte. Elle te fixe.* Ne dis surtout pas ce que tu penses. … Elle est magnifique.',merci:'Pose ça là. Loin du four, sinon je le cuis.',
 invite:'Dîner chez nous. J’ai fait cinq bols neufs. Le tien, tu le choisis. Mais si tu dis « pas mal », tu manges dans la casserole de Milo.',table:`
*Cinq bols sur l’enclume. Aucun n’est pareil.* Alors. Lequel ?
> Celui qui penche. | *Elle le tourne vers toi sans un mot. C’était le sien. Elle prend l’autre.*
> Celui avec le pouce. | Ah non. Celui-là, c’est Milo à trois ans. *Elle te regarde de biais.* Mais tu as l’œil.
*On mange. Personne ne dit « pas mal ». Garin a failli. Il a toussé.*`,coeur:`
*Elle a de l’argile jusqu’aux coudes. Elle ne s’arrête pas de tourner.* Tu sais pourquoi je casse ?
> Quand c’est raté ? | Non. Quand c’est presque réussi. Le raté, ça m’est égal.
> Parce qu’on a dit « pas mal ». | « Pas mal », ça veut dire « je n’ai pas regardé ». Ça, je ne pardonne pas.
Quand le père de Milo est parti, tout le monde m’a dit : « Tu ne t’en sors pas mal. » *Le tour s’arrête.* J’ai cassé toute une étagère.
> Tu t’en sors comment ? | … *Elle regarde ses mains.* Avec des mains. Un gamin. Un frère qui fait « hm ». Et quelqu’un qui pose la bonne question.
> *Lui tendre un chiffon.* | *Elle s’essuie. Un doigt après l’autre.* Voilà. Toi, tu regardes.`})

lien12('milo',{aime:'nougat',indice:'Quand il en mange, on ne l’entend plus pendant dix minutes.',
 oh:'DU NOUG… *Il ne peut plus ouvrir la bouche. Il fait des gestes. Ils veulent dire « merci », ou « dragon ».*',merci:'Merci ! *Il le range dans sa casserole. La casserole est sur sa tête.*',
 invite:'Invitassion ofissielle ! Vien manjé chez nous ! Y a de la soupe, mé y a aussi mon chato ! Le mot de passe é « saucisson ». Le di a personne !!!',table:`
Mot de passe ?
> Saucisson. | *Le pont-levis s’abaisse. C’est une planche.* Passe, ami ! … Attention, y a un trou.
> Fromage. | C’était celui d’hier ! *Il réfléchit.* Bon, tu passes quand même. T’as une tête à avoir faim.
*Il te fait visiter le château : une salle des gardes, un cachot et un pyjama. Vous mangez dedans, à deux, sous la couverture.*`,coeur:`
*Il a enlevé sa casserole. C’est sérieux.* Toi, quand t’as peur, tu fais quoi ?
> Je respire. | Moi aussi. Mais dans la casserole, ça fait du bruit. Alors on m’entend avoir peur.
> J’ai peur aussi, tu sais. | TOI ? … *Il s’assoit tout près.* Faut pas le dire trop fort. Y a des petits, ici.
Des fois, j’ai peur que mon papa revienne et qu’il me reconnaisse pas. Parce que j’ai grandi. Alors je mets toujours la casserole. Comme ça, il saura.
> Il te reconnaîtra. | Comment tu sais ? *Il attend vraiment la réponse.* … D’accord. Je te crois. T’as pas besoin d’expliquer.
> Et s’il ne vient pas ? | *Il réfléchit longtemps.* Ben y a toi. Et Oncle Garin. Et Maman. Ça fait déjà beaucoup de gens à protéger.`})

lien12('isaure',{aime:'tisane',indice:'Le soir, elle souffle sur quelque chose de chaud avant de parler aux heaumes.',
 oh:'De la tisane de tilleul. *Elle souffle dessus, sans bruit.* Les heaumes te remercient. Moi aussi, un peu plus fort.',merci:'C’est doux de ta part. Je le partagerai avec Bernard. Il ne mange pas. Il apprécie le geste.',
 invite:'Viens à l’heure du coucher. Celui des heaumes, pas celui du soleil. Il y aura du pain, du silence et vingt témoins. Frappe doucement : le dernier de la rangée a le sommeil léger.',table:`
*Vingt heaumes, vingt couvertures. Elle te tend la vingt et unième.* Celui-là est nouveau. Il s’endort mal.
> *Le border.* | *Elle regarde tes gestes.* Un peu plus haut, sous la visière. … Voilà. Il dort. Tu as la main.
> Comment s’appelle-t-il ? | Il n’a pas encore de nom. *Elle attend.* Quand tu en auras un, tu me le diras.
*Vous mangez du pain et du miel sans parler. C’est le plus long silence de ta vie. On en redemanderait.*`,coeur:`
*Elle pousse vers toi un tabouret, tout près de l’établi.* Celle qui m’a appris le métier ne m’a jamais dit pourquoi elle m’avait gardée. Je le lui ai demandé, le dernier hiver.
> Qu’a-t-elle répondu ? | « Parce que tu étais vivante, et que c’était mon ouvrage. On ne jette pas son meilleur ouvrage. »
> *Attendre.* | *Elle polit une fente qui brille déjà.* Elle a dit : « Parce que tu étais vivante, et que c’était mon ouvrage. »
Quand tu pars te battre, je ne prie pas. Je compte les rivets. Il y en a quarante et un sur ton heaume. Je les ai tous posés deux fois.
> Pourquoi deux fois ? | La première, pour le heaume. La deuxième, pour toi.
> Je reviendrai toujours. | Ne promets pas. *Elle ajuste ta mentonnière d’un doigt.* Attache-la. C’est la même chose, en plus solide.`})

lien12('aubin',{aime:'reglisse',indice:'Il en suce un petit bâton noir avant chaque annonce. Pour la voix.',
 oh:'DE LA RÉGL… *il se reprend* …de la réglisse. Ma gorge te remercie. Elle le dira officiellement à midi.',merci:'MERCI ! … Pardon. C’est sorti en grand.',
 invite:'AVIS À UNE SEULE PERSONNE ! Un dîner aura lieu chez moi. Il y aura une soupe. La soupe sera annoncée. Cet avis n’a été tiré qu’à un exemplaire. C’est celui-ci.',table:`
OYEZ ! *Tu sursautes. Il baisse d’un ton.* …Oyez, donc. Voici la soupe.
> Annonce le reste. | *Il se lève. Il annonce le pain, le sel, et toi. Toi, il t’annonce en dernier, avec un petit silence avant.*
> Assieds-toi, Aubin. | *Il s’assoit. Il ne sait pas quoi faire de ses mains. Tu lui donnes une cuillère.* Ah. Oui. C’est bien, ça, une cuillère.
*Au mur, onze trompes et une place vide. Il a mis ton couvert en face.*`,coeur:`
*Il parle bas. On l’entend à peine. C’est impressionnant.* Tu sais pourquoi je crie ?
> Pour qu’on t’entende. | Pour qu’on m’entende de loin. *Il regarde vers l’ouest.* De très loin.
> C’est ton métier. | C’est mon métier depuis trente ans. *Il regarde vers l’ouest.* Ça tombait bien.
Mon père a dit : « Je reviens demain. » J’étais petit. Alors, le lendemain, je l’ai appelé. Et le lendemain aussi. *Il sourit un peu.* On a trouvé que j’avais de la voix.
> Il t’entend peut-être. | Peut-être. Mais l’autre soir, j’ai crié, et c’est toi qui as tourné la tête. J’ai trouvé ça… très bien.
> Tu peux arrêter, tu sais. | Oh non. *Il secoue la tête, tout doucement.* Maintenant, je crie pour ceux qui sont là. Ça porte beaucoup mieux.`})

lien12('basile',{aime:'miche',indice:'Il en garde toujours la moitié dans sa poche. Ses oiseaux connaissent la poche.',
 oh:'*Il la coupe en deux. Il coupe sa moitié en deux. Il coupe encore.* Voilà. Tout le monde en a. Même moi.',merci:'Chut… merci. *Il le met dans sa poche. La poche bouge.*',
 invite:'(Tout bas.) Viens dîner. Ce sera debout : la Générale a pris la chaise. Elle a aussi pris le lit et le bon fauteuil. Il reste le hamac, et moi.',table:`
*La Générale préside. Elle a une serviette.* Elle a accepté que tu viennes. J’ai plaidé.
> Bonsoir, Générale. | *Elle te regarde de l’œil gauche. Puis du droit.* Oh. Tu as eu les deux yeux. Moi, je n’ai jamais eu que le gauche.
> Où est-ce que je m’assois ? | *Il regarde la chaise. La poule regarde Basile.* … Le sol est très bien. C’est de là qu’on voit le mieux les oiseaux.
*Vous mangez sous les perchoirs. Rien ne tombe dans la soupe. Basile appelle ça un miracle.*`,coeur:`
*Il ne chuchote pas. C’est la première fois. Sa voix est toute neuve.* Je voulais te montrer quelque chose. Ferme les yeux.
> *Fermer les yeux.* | *Rien. Puis un battement, tout près. Puis un autre. Puis cent.* Ils sont tous là. Ils ne viennent que si on ne les regarde pas venir.
> Pourquoi ? | Parce qu’ils sont timides. Comme tout ce qui est important. *Tu fermes les yeux. Cent battements d’ailes se posent autour de toi.*
Je ne ferme aucune cage. On croit que c’est pour les oiseaux. *Un temps.* C’est pour moi. Si quelqu’un reste alors que la porte est ouverte, ça veut dire quelque chose.
> Je reste encore un peu. | *Il ne répond pas. Il siffle. Une note. Deux.* Deux ! Tu as entendu ? … Deux !
> Et quand ils partent ? | On laisse ouvert. C’est tout le métier. On laisse ouvert, et on remet des graines.`})

lien12('garde1',{aime:'dragees',indice:'Elle n’en mange que par neuf. Elle les aligne avant.',
 oh:'*Elle les compte. Neuf.* Le bon nombre. *Elle en mange une. Elle recompte. Huit. Elle a l’air de trouver ça très osé.*',merci:'Reçu : une denrée. Signé : moi. *Elle découpe le reçu et te le donne.*',
 invite:'CONVOCATION. Objet : dîner. Lieu : chez nous, moitié gauche. Couverts : trois. Petits pois : le même nombre par assiette. Retard toléré : aucun. Bon. Un peu.',table:`
*Une ligne à la craie coupe la table en deux. À gauche, tout est droit. À droite, il y a Eudes.* Ta chaise est sur la frontière. C’est une faveur.
> *S’asseoir bien au milieu.* | *Eudes te passe le pain par la droite. Hermine te passe le sel par la gauche. Grâce à toi, ils se sont passé le sel.*
> Il y a un pois de plus, ici. | *Elle blêmit. Elle compte. Elle rougit.* … C’est exact. *Elle te donne le pois. On ne t’a jamais rien donné de plus solennel.*
*À la fin, une miette d’Eudes a passé la ligne. Elle l’a vue. Elle n’a rien dit. Elle l’a comptée.*`,coeur:`
*Elle a effacé un bout de la ligne de craie. De la largeur d’une chaise.* Assieds-toi. J’ai une déclaration.
> Je t’écoute. | Petite, je me suis perdue à la foire. J’ai compté mes pas pour rentrer. Je n’ai jamais osé arrêter. Tu comprends : ça avait marché.
> C’est grave ? | C’est ancien. Petite, je me suis perdue à la foire. J’ai compté mes pas pour rentrer. Je n’ai jamais osé arrêter.
Hier, je suis allée de l’hôtel de ville jusqu’à ta porte. En arrivant, je me suis aperçue que je n’avais pas compté. *Elle te regarde, presque inquiète.* Pas un seul pas.
> Tu pensais à quoi ? | À ce que j’allais te dire. … Je crois que, dans cette direction-là, je ne peux pas me perdre.
> Il y en a combien ? | Je ne sais pas. *Elle sourit. Au moins quatre millimètres.* Et je ne veux pas le savoir.`})

lien12('garde2',{aime:'brioche',indice:'Il suffit de l’écouter : il en parle une fois par minute.',
 oh:'*Il la prend à deux mains. Il ferme les yeux. Il garde la brioche. La brioche est très bien gardée.*',merci:'C’est pas une brioche, mais c’est gentil. *Il mange.* C’est même presque une brioche.',
 invite:'Viens manger chez nous. Moi, je suis à droite de la ligne. C’est le côté où on a le droit de mettre les coudes. Viens tard : c’est là que je suis réveillé.',table:`
*Il est assis dans le noir, la fenêtre ouverte, une couverture sur les genoux.* Viens. C’est l’heure où on garde pour de vrai.
> On garde quoi ? | *Il montre les fenêtres, une par une.* Elle, elle tousse. Lui, il lit trop tard. La petite a peur du volet. *Il montre le volet.* Je l’ai calé hier.
> *S’asseoir à côté.* | *Il partage la couverture. Il partage la brioche. Le silence, il te le laisse entier.*
*Vers deux heures, une lumière bouge à la taverne. Il lève sa brioche. En face, quelqu’un lève un torchon.*`,coeur:`
*Il est réveillé. Complètement. On voit que ce n’est pas la même personne.* Je vais te dire pourquoi je dors debout.
> Parce que tu veilles la nuit. | Tu le sais. *Il hoche la tête.* Personne ne le sait, sauf Hermine. Elle l’a compté.
> Parce que c’est confortable ? | *Il rit sans bruit.* Aussi. Mais surtout parce que la nuit, je ne dors pas.
La nuit, tout le monde a l’âge de sa première peur. J’entends les gens se lever, boire un verre d’eau, se recoucher. Si je passe dehors, ils se recouchent plus vite.
> Et toi, qui te veille ? | *Il réfléchit. Il regarde la ligne de craie.* Quand je rentre, à l’aube, ma couverture est pliée. Je ne la plie jamais.
> Tu es le meilleur garde. | Non. Je suis le plus lent. *Il bâille.* Ça laisse le temps de voir ce qui ne va pas.`})

lien12('perrine',{aime:'datte',indice:'Elle vend du sucré toute la journée, et elle rêve de celui qui a traversé trois mers.',
 oh:'UNE DATTE ! De chez Safiya ! *Elle la mange en trois fois.* C’est comme un voyage, mais avec un noyau !',merci:'OH ! Quelqu’un qui m’apporte à manger, À MOI ! *Elle le raconte déjà à la rue.*',
 invite:'VIENS DÎNER ! À l’heure du pain ! C’est-à-dire à trois heures moins vingt ! Du matin ! Oui ! Mais d’abord, on danse ! Apporte des chaussettes !',table:`
*Trois heures moins vingt. Le four ronfle. Aubry aussi, un peu, debout.* TES CHAUSSETTES ! Bien ! On y va !
> *Danser.* | *On glisse sur la farine. Perrine mène. Aubry suit en dormant. Il n’a jamais marché sur un pied.*
> Je ne sais pas danser. | PERSONNE ne sait danser en chaussettes ! C’est pour ça qu’on n’invite pas n’importe qui !
*Quand le pain sort, vous êtes assis par terre, tous les trois, contre le four. On partage la première miche avec les doigts. Elle brûle. C’est la meilleure.*`,coeur:`
*Elle ne crie pas. Elle essuie le comptoir, qui est propre.* Tu sais, le soir, quand je « perds » mes brioches ?
> Devant les bonnes portes. | *Elle rougit jusqu’à la farine.* Qui te l’a dit ? … Non. Ne réponds pas. C’est moi. C’est sûrement moi.
> Tu ne perds rien du tout. | Chut ! *Elle regarde autour d’elle.* Officiellement, je suis très distraite.
Le matin, avant d’ouvrir le volet, je compte jusqu’à trois. Et j’ai peur. Chaque matin. Qu’il n’y ait personne. *Elle lisse son tablier.* Toutes ces années, peur d’un volet.
> Un matin, ce sera moi. | *Ses yeux brillent comme une croûte dorée.* Ne me dis pas quel jour. Comme ça, j’y penserai tous les matins.
> Et après « trois » ? | Après, j’ouvre. Et il y a toujours quelqu’un. *Elle rit, elle renifle.* Tu vois que je ne suis pas distraite ! Je suis BÊTE !`})

lien12('aubry',{aime:'tisane',indice:'Il en boit pour ne pas dormir. Ça ne marche pas du tout.',
 oh:'Du tilleul… *Il respire la vapeur.* C’est exactement ce qu’il me f… *Il dort. La tasse est droite.*',merci:'Oh… merci. Je le mange tout de s… *Tu le rattrapes.*',
 invite:'Viens dîner avec nous. Je ferai du pain, évidemment. Je voulais aussi te dire que j’ai pensé à une recette, très simple, il suffit de prendre un peu de',table:`
*Il pétrit les yeux fermés. Il te tend une boule de pâte sans se retourner.* C’est vivant. Dis-lui bonjour.
> *Pétrir doucement.* | *La pâte respire sous tes mains.* Tu vois… On ne la force pas. On lui explique.
> *Taper dedans.* | Non, non, non… *Il pose ses mains sur les tiennes. Elles sont très chaudes.* On la borde.
*Un pain de plus sort du four. Il est pour « personne ». Ce soir, « personne » le mange avec lui, sur le pas de la porte.*`,coeur:`
*Il ne dort pas. Il te regarde arriver. C’est presque inquiétant.* Je me suis levé exprès. Enfin, je ne me suis pas couché. C’est pareil.
> Qu’est-ce qu’il y a ? | Rien. C’est pour ça. *Il s’assoit sur le sac de farine.* Il n’y a rien, et je voulais que tu sois là.
> Tu veux que je te remplace ? | *Il rit. Un petit nuage de farine.* Non. Tiens-moi éveillé cinq minutes. C’est tout ce que je demande.
Quand j’étais apprenti, un homme passait chaque matin. Il n’avait pas un sou. Mon maître disait : « Il y en a un de trop, monsieur. Vous nous rendriez service. » Chaque matin, il y en avait un de trop.
> Et tu continues. | L’homme ne vient plus. Mais le pain ne le sait p… *Ses yeux se ferment. Il les rouvre, très fort.* …pas.
> C’est pour ça que tu te lèves. | Perrine croit que c’est le beurre. *Il pose sa tête sur ton épaule.* Ne lui dis rien. C’est aussi le b…
*Il dort. Tu ne bouges pas. Le pain lève.*`})

lien12('colas',{aime:'tourte',indice:'Pour lui, le poireau mérite mieux que la soupe. Une croûte, par exemple.',
 oh:'De la tourte aux poireaux ! *Il la pèse dans sa main. Sans le pouce.* Voilà des poireaux qui ont réussi.',merci:'Ah, c’est gentil. *Il renifle.* Ça ne vient pas de mon jardin. Je pardonne.',
 invite:'Soupe à la maison. Il y en a trois, parce qu’on n’est pas d’accord. Tu goûteras les trois et tu ne diras rien. C’est ce qu’on appelle la paix.',table:`
*Trois marmites. Trois louches. Trois regards.* Goûte. Et surtout, garde un visage de pierre.
> *Goûter les trois, sans ciller.* | *Colas, Thibaud et Martin te fixent. Rien. Pas un cil.* … C’est du grand art. On ne saura jamais. C’est parfait.
> *Les mélanger dans ton bol.* | *Un silence terrible. Colas trempe sa cuillère dans ton bol. Thibaud aussi. Martin aussi.* … Faut pas que ça se sache. C’est très bon.
*Avant que tu partes, il te montre Marguerite. Elle a une petite couverture.* C’est pour le principe.`,coeur:`
*Il a planté sa pelle à côté de toi. Il s’appuie dessus.* J’ai lu la pelle.
> Le poème ? | « J’ai chauffé la nuit »… Je l’ai appris par cœur. Je le dis aux poireaux. Ils poussent mal, mais ils ont de la conversation.
> Toute la pelle ? | Les deux côtés. *Il tapote le manche.* Dix ans que je bêche avec un poème. Personne ne me l’avait dit.
Tu vois, mon père parlait aux choux. Moi, je trouvais ça bête. *Il remet une motte bien à plat.* C’est à nous qu’il parlait. On était derrière les choux, c’est tout.
> Qu’est-ce qu’il disait ? | « Poussez pas trop vite. » *Il se mouche.* C’est la poussière.
> Tu lui parles, toi ? | Tous les jours. Le long de la troisième rangée. *Il baisse la voix.* C’est lui qui me dit quand arroser.`})

lien12('thibaud',{aime:'bretzel',indice:'Il choisit ce qu’il mange à l’oreille.',
 oh:'*Il le casse près de son oreille. Crac.* Ah ! Ça, ça s’entend. C’est le meilleur goût que je connaisse.',merci:'Merci ! Ça sent… *Il te regarde.* Dis-moi. Ça sent quoi ?',
 invite:'Viens goûter. J’ai un nouveau fromage. Il s’appelle Maurice. Il est très timide, il faut être plusieurs. On me dit qu’il sent la noisette. « On », ce sera toi.',table:`
*Maurice est sur la table, sous une cloche. Thibaud soulève la cloche. Colas sort.* Alors ? Raconte-moi.
> La noisette. Et un peu la pluie. | *Il ferme les yeux.* La pluie sur quoi ? … Sur de la paille. Oui. Je le vois. Merci.
> C’est… puissant. | Puissant comme un orage ou comme un oncle ? *Tu réfléchis : comme un oncle.* Ah ! Formidable ! C’est Maurice tout craché !
*Tu lui racontes les odeurs, une par une. Il mange lentement. On dirait qu’il écoute de la musique.*`,coeur:`
*Il coupe deux parts. Il te donne la grande.* Tu ne m’as jamais demandé comment c’était arrivé.
> Comment c’est arrivé ? | Un rhume. Un rhume tout bête. En partant, il a tout emporté. La cave, le beurre, et le savon de ma mère.
> Je n’osais pas. | Personne n’ose. *Il sourit.* C’était un rhume. En partant, il a tout emporté. La cave, le beurre, le savon de ma mère.
Le plus dur, ce n’est pas le fromage. C’est que je ne sentais plus venir la pluie. *Il rit.* Je sortais toujours sans capuche.
> Et maintenant ? | Maintenant, Martin frappe deux coups sur la cloison. Il croit que je crois que c’est la maison qui craque.
> Je te dirai, moi. | Tu me le dis déjà. Quand tu entres, tu racontes l’air sans t’en rendre compte. … Aujourd’hui, par exemple, il fait grand bleu.`})

lien12('martin',{aime:'pomme',indice:'Il en demande toujours deux. « Une pour moi, une pour… moi aussi. »',
 oh:'*Il la coupe en deux. Il hésite. Il te tend une moitié.* Orage dit… que c’est mieux à trois.',merci:'Oh. Pour moi ? … Vraiment ? … *Il vérifie qu’il n’y a personne derrière lui.*',
 invite:'Je voulais te demander si tu. Enfin, si tu n’as rien de. Il y aura de la soupe. Voilà. (C’est une invitation. J’ai relu, on ne voit pas bien.)',table:`
*Il a préparé une phrase. Il l’a écrite dans sa main. Il a transpiré. Elle s’est effacée.*
> Bonsoir, Martin. | *Il souffle.* Bonsoir. Voilà. C’était ça, la phrase. Tu l’as dite mieux que moi.
> *Attendre tranquillement.* | *Une minute. Deux.* … Bonsoir. *Il l’a retrouvée tout seul. Il a l’air d’avoir sauté une haie.*
*Après la soupe, vous allez dire bonne nuit à Orage. Martin le dit à voix haute. Devant toi. Sans rougir. Presque.*`,coeur:`
*Il brosse un cheval qui n’est pas là. C’est plus facile, les mains prises.* Avant, je préparais tout. Les bonjours. Les mercis. J’en avais un cahier.
> Et maintenant ? | Maintenant, le cahier cale la porte de l’écurie. *Sa main s’arrête.* C’est toi qui as fait ça. Je voulais que tu le saches.
> Un cahier de bonjours ? | Trente pages. « Bonjour, beau temps. » « Bonjour, moins beau temps. » *Il rit. Il s’arrête, surpris de rire.*
Les chevaux, ils savent quand on a peur. Ils se moquent pas. Ils attendent que ça passe. *Il te regarde en face.* Toi aussi, tu attendais. J’avais cru que c’était un truc de cheval.
> C’est un compliment ? | C’est… oui. C’est le plus gros que j’aie.
> Tu n’as plus besoin de cahier. | *Il te serre la main. Trois fois de suite, pour être sûr.* Voilà. Ça, c’était pas dedans.`})

lien12('mahaut',{aime:'epices',indice:'Elle adore ce qui vient des fleurs, une fois que les abeilles ont fait le travail.',
 oh:'Du pain d’épices ! Du miel ! *Elle croque. Le poivre arrive.* A… a… *Elle rit et elle éternue en même temps.*',merci:'C’est pour m… a… *Elle lève un doigt. Tu attends.* …merci.',
 invite:'Viens dîner ! Florimond chantera la première moitié de quelque chose. La table est couverte de fl… de fleurs. Pardon pour les taches.',table:`
*La table est couverte de fleurs. Elle s’assoit à l’autre bout, un mouchoir par main.* Elles sont belles, hein ? De près ?
> *Lui en décrire une.* | *Tu racontes la pivoine. « Froissée comme un lit du dimanche. » Elle écoute comme on respire.* Oh… C’est ça. C’est exactement ça.
> On pourrait les enlever. | Jamais ! *Elle attend. Ça passe.* On n’enlève pas ce qu’on aime parce que ça pique.
*Florimond chante jusqu’au milieu du couplet. Mahaut éternue la fin. C’est en rythme.*`,coeur:`
*Elle a posé la rose noire entre vous. Elle se tient tout près.* Regarde. *Elle y met le nez. Rien. Pas un éternuement.*
> Elle sent quoi ? | *Elle ne répond pas tout de suite. Elle a six ans.* Elle sent… comme quand on ouvre une fenêtre. J’avais bonne mémoire.
> Onze ans pour ça. | Onze ans, et quarante-trois roses qui m’ont fait pleurer. *Elle rit.* De deux façons.
Tout le monde me demande : « Pourquoi fleuriste, si ça te fait mal ? » *Elle hausse les épaules.* On ne demande jamais aux marins pourquoi la mer.
> Parce que c’est beau. | Parce que c’est beau. Voilà. Il fallait juste quelqu’un pour le dire sans point d’interrogation.
> Parce que ça vaut le coup. | *Elle éternue. Une seule fois. Très fort.* Largement.`})

lien12('florimond',{aime:'sureau',indice:'Pour la voix, dit-il. Il en boit surtout entre deux couplets. Il a beaucoup d’entre-deux.',
 oh:'♪ Ô doux sirop, ô violet br… ♪ *Il boit avant de trouver la rime.*',merci:'Un présent ! J’en ferai un couplet. Enfin, j’en ferai un début.',
 invite:'♪ Viens-t’en ce soir à la maison, on y mangera du jambon, et si la lune est en visite, nous lui dirons ♪ (La suite au dessert.)',table:`
*Il a mis la table en rimes : assiette et fourchette, pichet et buffet.* Assieds-toi là. En face, c’est la gouttière. Nous sommes un duo.
> *Écouter la gouttière.* | *Plic. Ploc. Plic.* Elle tient la mesure mieux que moi. Quand il ne pleut pas, je ne sais plus où j’en suis.
> Et la suite de la chanson ? | Au dessert ! *Au dessert, il dit : « Au café. » Au café, il dit : « Quelle belle soirée. »*
*Dans l’escalier, en partant, tu entends la suite. Il la chante tout bas, pour la gouttière.*`,coeur:`
*Son luth est sur ses genoux. Il ne joue pas.* On me demande toujours la fin. Toi, tu écoutes le début comme si c’était fini.
> J’aime bien les débuts. | *Il gratte une corde, une seule.* Alors tu es la personne idéale.
> Je me suis posé la question. | *Il sourit.* C’est honnête. C’est même mieux.
J’ai fini une chanson, une fois. Elle disait au revoir à quelqu’un. Je l’ai très bien finie. *La corde s’éteint.* Et la personne est partie. Depuis, tant que je ne finis pas, personne ne s’en va.
> Je ne m’en vais pas. | *Il joue. Il arrive à l’endroit où il s’arrête toujours. Il te regarde. Il joue une note de plus.* … Voilà. Une. Demain, peut-être deux.
> On part quand même, parfois. | Oui. *Il hoche la tête.* Mais on revient pour savoir la suite. J’ai remarqué ça.`})

lien12('ysee',{aime:'miche',indice:'N’importe quoi, pourvu que ça se mange en regardant en l’air.',
 oh:'Du pain ! *Elle mord dedans. Elle a l’air surprise.* J’avais faim ! C’était donc ça ! Je cherchais depuis mardi.',merci:'Merci. Je le mets là pour ne pas l’oublier. *Elle le pose sur sa tête. Elle l’oublie.*',
 invite:'Viens dîner hier. Non, demain. Attends, je regarde. … Viens quand Jupiter sera au-dessus de la cheminée. S’il y a des nuages, viens quand même : on l’imaginera.',table:`
*La soupe est froide. Elle est de mardi. On n’est pas mardi.* Assieds-toi ! Pas là, c’est Saturne.
> *Pousser Saturne avec précaution.* | Merci ! La dernière fois, quelqu’un s’est assis dessus. J’ai dû recalculer tout l’hiver.
> C’est de la soupe ou de l’encre ? | *Elle goûte les deux bols.* … Celui-ci. Presque sûr. *Elle a la langue bleue.*
*Vous montez sur le toit avec les cuillères. Elle nomme les étoiles. Tu nommes celles qui restent.*`,coeur:`
*Elle a soufflé toutes les chandelles. Elle ne se cogne nulle part. Dans le noir, elle sait où sont les choses.* Viens. Regarde par là.
> *Regarder.* | *Une étoile. Pas plus grosse qu’une autre.* C’est elle. Celle que mon grand-père avait dessinée sur mon berceau.
> Qu’est-ce que je dois voir ? | Rien d’extraordinaire. C’est ça qui est extraordinaire. C’est celle que mon grand-père avait dessinée sur mon berceau.
Plus de quatre mille étoiles, pour en retrouver une. Et tu sais ce que j’ai fait ? *Elle rit tout bas.* J’ai couru le dire à quelqu’un. Je me suis cognée dans ta porte.
> C’était toi, le bruit ! | C’était moi. Et le réverbère. Et un seau.
> Et maintenant, tu cherches quoi ? | *Elle cherche ta main dans le noir. Elle la trouve du premier coup.* Rien. Je regarde.`})

lien12('tibere',{aime:'epices',indice:'Page trois cent deux : « On lui apporta ce qu’il aimait, et cela piquait un peu. »',
 oh:'« On lui apporta du pain d’épices. » Page trois cent deux. *Il vérifie. Il mange la preuve.*',merci:'« Et ce geste le toucha. » Ce n’était pas écrit. J’ajoute.',
 invite:'« Ce soir-là, quelqu’un vint dîner. » Je l’ai écrit hier. Il faut donc que tu viennes, sinon je dois tout barrer. Il y aura de la soupe (voir chapitre neuf).',table:`
*Il lit à voix haute pendant que tu fais.* « On s’assit, et l’on prit la cuillère de la main droite. »
> *Prendre la cuillère de la main gauche.* | *Il barre. Il récrit. Il barre encore.* Oh, j’adore ça. On n’avait pas fait mieux depuis l’an vingt.
> *Prendre la cuillère de la main droite.* | *Il ferme le livre, ému.* À mon âge, qu’une seule chose se passe comme prévu, c’est un dessert.
*À la fin, il écrit une ligne. Il souffle dessus. « Il y avait de la soupe. Et quelqu’un. »*`,coeur:`
*Le grand livre est fermé. Tu ne l’avais jamais vu fermé.* Assieds-toi. Je vais te lire une page que je n’ai pas écrite.
> Comment fais-tu ? | *Il ouvre une page blanche.* Comme ça. On la regarde. Elle attend. C’est demain.
> *Regarder la page blanche.* | *Il suit ton regard.* Tu la vois ? C’est demain. Elle est belle, hein ? Je n’ai pas encore mis de taches.
Toute ma vie, j’ai écrit d’avance pour ne pas avoir peur. *Il caresse le papier.* Et puis il y a eu toi, page six cent. Tu ne fais jamais ce que j’écris. … C’est reposant.
> Pardon pour les ratures. | Ne demande pas pardon. Ce sont mes plus belles pages. On voit qu’il y avait quelqu’un en face.
> Qu’est-ce qui vient après ? | Je ne sais pas. *Il le dit comme on dit « il neige ».* Je ne sais pas du tout.`})

lien12('nine',{aime:'bretzel',indice:'« Noué trois fois, comme une bonne histoire. » C’est elle qui le dit. À tout le monde.',
 oh:'Un bretzel ! *Elle cherche où ça commence.* C’est comme une rumeur ! Sauf que celle-là, on peut la manger !',merci:'Merci ! Je ne le dirai à personne. *Elle regarde déjà qui passe.*',
 invite:'Viens dîner chez nous ! Bertrande dit que non, mais elle a sorti trois assiettes. Ne dis pas que je te l’ai dit. Je ne te l’ai pas dit. C’est ce soir.',table:`
*Elle ouvre la porte avant que tu frappes.* Je savais que c’était toi ! Entre, j’ai une nouvelle. Une VRAIE.
> Raconte. | Bertrande a ri. *Bertrande, au fond, ne rit pas.* Mardi. À dix heures. Deux secondes. J’ai un témoin : c’est moi.
> Je sais garder un secret. | Moi aussi ! … Bon. Moi, non. Mais toi, oui. *Elle te chuchote quelque chose. C’est une recette. Elle est bouleversée.*
*On mange. Bertrande sert. Nine parle. Personne n’écoute vraiment. Tout le monde est bien.*`,coeur:`
*Elle ne dit rien. Rien du tout. Depuis au moins une minute. Tu commences à t’inquiéter.*
> Nine ? | Chut. J’essaie. *Elle tient encore dix secondes.* … Voilà. C’est pour ça que je parle. Quand je me tais, j’entends le lavoir.
> *Te taire aussi.* | *Vous vous taisez ensemble. Elle respire.* D’habitude, quand c’est silencieux, j’entends le lavoir. Là, j’entends juste toi.
On m’a trouvée là-bas, dans un panier. Personne n’a su me dire qui m’avait laissée. Alors j’ai demandé à tout le monde. *Elle hausse les épaules.* C’est comme ça que ça a commencé. Je cherchais une nouvelle.
> Tu l’as trouvée ? | Non. J’en ai trouvé des milliers d’autres. *Elle compte les fenêtres allumées.* Je sais ce que mangent tous ces gens. C’est un peu comme une famille, non ?
> Mathurine t’a gardée. | Oui. *Tout bas.* Elle a dit : « Tiens, celle-là n’est pas sale. » C’est la plus belle nouvelle que j’aie jamais répétée.`})

lien12('bertrande',{aime:'sardine',indice:'Elle a passé sa vie dans l’eau douce. Elle rêve de l’autre.',
 oh:'Sardine. *Elle la regarde dans les yeux. Elle la mange.* Elle savait nager, elle.',merci:'Bon. C’est sec. C’est un bon début.',
 invite:'Dîner. Chez nous. J’ai prévu large : Nine parle beaucoup, ça creuse. Essuie tes pieds.',table:`
*Tout est propre. Même l’air est propre.* Assis. *Elle te sert. C’est trop. Elle rajoute une louche.*
> Merci, c’est assez. | *Elle te regarde. Elle regarde l’assiette. Elle rajoute une louche.* Voilà. C’est assez.
> *Finir l’assiette.* | *Elle hoche la tête, une fois. Nine te fait signe que c’est une ovation.*
*En partant, tu trouves tes gants dans ta poche. Ils sont lavés. Ils sont même recousus. Elle nie.*`,coeur:`
*Elle a les pieds dans un baquet d’eau froide. À côté, il y a un deuxième baquet.* Enlève tes bottes.
> *Les enlever.* | *L’eau est glacée. Elle, elle ne bouge pas.* On s’habitue. C’est comme les gens.
> Elle est froide ? | Oui. *Un temps.* Enlève-les quand même.
Trente ans que je tords le linge des autres. Je connais toutes les taches. Le vin, c’est la joie. La terre, c’est les genoux. Le sel, on croit que c’est la mer. C’est pas toujours la mer.
> Et sur mes affaires ? | De l’herbe. De la poussière. Un peu de sel. *Elle regarde l’eau.* Je l’ai enlevé. J’ai rien dit.
> Tu gardes tous ces secrets ? | Je les rince. *C’est une évidence.* Après, c’est propre. On peut remettre.`})

lien12('anselme',{aime:'tourte',indice:'« À la Grande Coupe, on en mangeait des comme ça ! » Il écarte les bras. Ils ne suffisent pas.',
 oh:'Une tourte ! *Il la mesure.* Elle est petite. Dans dix ans, je dirai qu’il fallait deux chevaux pour la porter.',merci:'Ah ! De mon temps, on n’offrait pas. On lançait !',
 invite:'Ce soir, dîner de champions ! Clarisse arbitre, Lison triche, et moi je raconte la finale. Mon récit dure deux heures. C’est plus long que la vraie.',table:`
*Coup de sifflet. On s’assoit.* Donc ! La finale ! Il y avait un géant !
> Grand comment ? | Trois mètres ! *Clarisse lève un sourcil.* Deux mètres soixante ! *L’autre sourcil.* … Deux mètres dix. Assis.
> Il faisait beau ? | *Il te fixe.* C’est la première fois qu’on me le demande. … Il pleuvait. Un peu. On a ri.
*Au dessert, Lison raconte la finale à son tour. Dans sa version, c’est le chat qui gagne. Anselme prend des notes.*`,coeur:`
*Gustave dort sur son genou. Il parle bas pour ne pas le réveiller. Il n’exagère rien.* Elle riait très fort, ma femme.
> Pendant la finale ? | Quand j’ai ôté mon heaume. J’étais troisième, la bouche pleine de sable. Et toute l’arène s’est retournée vers ce rire. Je me suis dit : « Voilà. J’ai gagné. »
> Raconte-moi. | J’étais troisième, la bouche pleine de sable. J’ai ôté mon heaume. Et elle a ri si fort que toute l’arène s’est retournée. Je me suis dit : « Voilà. J’ai gagné. »
Si j’invente des géants, c’est qu’avec une histoire trop vraie, les gens baissent les yeux. *Il caresse l’oiseau.* Alors je mets trois mètres. Ils rient. Et moi, pendant qu’ils rient… je l’entends un peu.
> Raconte encore la finale. | *Il se redresse. Ses yeux s’allument.* Il faisait QUATRE mètres !
> *Rire très fort.* | *Gustave s’envole. Anselme ne bouge plus. Il te prend la main.* Voilà. Voilà. C’est ça.`})

lien12('clarisse',{aime:'pomme',indice:'Elle la coupe en quatre parts égales. Elle a un instrument pour ça.',
 oh:'Une pomme. *Elle la coupe en quatre. Elle pèse les quarts.* Équitable. *Elle te donne le plus gros. Elle croit que tu ne l’as pas vu.*',merci:'Cadeau recevable. *Elle l’inscrit.*',
 invite:'Art. 1 : dîner. Art. 2 : le récit de la finale est limité à deux heures. Art. 3 : Lison peut tricher jusqu’au fromage. Art. 4 : viens.',table:`
*Elle siffle la fin de l’entrée. Elle hésite. Elle pose son sifflet à côté de ton verre.* Garde-le. Je voudrais essayer un repas sans.
> Je le garde. | *Lison met les coudes sur la table. Anselme parle la bouche pleine. Clarisse tient bon. Son œil gauche clignote un peu.*
> *Le mettre dans ta poche.* | *Elle suit le sifflet des yeux. Puis elle se ressert. Deux fois. Sans noter.*
*Au fromage, Lison gagne une partie en trichant comme jamais. Clarisse applaudit. Tout le monde se fige.* Quoi ? C’était très beau.`,coeur:`
*Elle a sorti le règlement. Elle l’ouvre à la dernière page.* Il y a un article que je n’ai jamais lu à personne. C’est moi qui l’ai ajouté. Au crayon.
> Lis-le. | *Elle s’éclaircit la voix. Deux fois.* « Article dernier. L’arbitre est une personne. »
> Tu as changé le règlement ?! | Je sais. *Elle est presque pâle.* « Article dernier. L’arbitre est une personne. » Voilà. C’est fait.
Quand on juge, on se tient au bord. On voit très bien. Mais on n’est jamais dedans. *Elle referme le livre.* Toi, tu m’as parlé comme si j’étais dedans.
> Tu y es. | *Elle regarde ses pieds. Elle avance d’un pas. Un seul.* … Exact.
> Tu peux rester au bord, aussi. | Oui. Mais maintenant, c’est moi qui décide. *Elle souffle.* C’est vertigineux.`})

lien12('lison',{aime:'dragees',indice:'Elle les prend pour jouer aux billes. Ensuite, elle perd exprès, et elle mange les billes.',
 oh:'DES DRAGÉES ! *Elle en cache trois, elle en mange deux, elle en pose une devant Moustique.* Lui, il fait semblant.',merci:'Merci ! Moustique aussi, il dit merci. *Moustique n’a rien dit.*',
 invite:'Chapitre mille et un ! Le chevalié {nom} vien manjé chez nous ! Y a des nouilles ! C’est écri, donc sa ce passe pour de vrai !',table:`
*Elle a écrit un menu. « Entrée : des nouilles. Plat : des nouilles. Dessert : surprise. »*
> C’est quoi, la surprise ? | *Elle regarde à gauche. À droite.* … Des nouilles. Avec du sucre. Le dis pas à Maman.
> J’adore les nouilles. | *Elle raye « nouilles » et elle écrit « FESTIN ».* T’es mon personnage préféré. Après Moustique.
*Elle te lit le chapitre mille. C’est très long. Moustique meurt quatre fois. Il s’en remet toujours.*`,coeur:`
*Elle a rangé son épée de bois. Elle a mis un vrai ruban. C’est important.* J’ai une question de grande.
> Vas-y. | Quand tu gagnes… l’autre, il est triste ? *Elle a l’air d’avoir attendu longtemps avant de la poser.*
> Je t’écoute. | Quand on gagne… l’autre, il pleure, après ? Dans son lit ?
Parce que moi, je triche. Tout le temps. Mais des fois, je triche à l’envers. Pour que Milo gagne. *Elle tord son ruban.* C’est quand même tricher ?
> Non. C’est autre chose. | C’est quoi, alors ? … *Elle n’attend pas la réponse. Elle l’a trouvée.* C’est quand on aime bien la tête qu’il fait.
> Oui. C’est de la belle triche. | DE LA BELLE TRICHE ! *Elle court l’écrire. Elle revient.* Merci. Tu seras dans le chapitre deux mille.`})

lien12('guilhem',{aime:'datte',indice:'Il en achète une, il en revend la moitié, il garde le noyau. « On ne sait jamais. »',
 oh:'Une datte ! Je te la rachète le double ! … *Il l’a déjà mangée.* Je te dois le double.',merci:'Gratuit ? *Il retourne l’objet, il cherche le piège.* Tu es redoutable en affaires.',
 invite:'OFFRE EXCEPTIONNELLE ! Un dîner complet, zéro pièce, repris si l’on n’est pas content ! Il ne reste qu’une place ! (Il n’y en avait qu’une.)',table:`
*La table penche. La soupe aussi. Pernelle la trouve très droite.* Admire ! Table inclinée, vue plongeante ! Ça se paie, ça !
> *Caler la table avec ta cuillère.* | *Pernelle et Guilhem se regardent.* … On n’y avait jamais pensé. *Ils ont l’air un peu déçus.*
> C’est combien ? | Pour toi ? *Il ouvre la bouche. Il la referme.* … Rien. C’est affreux. Je n’arrive pas à trouver un prix.
*Après manger, il passe trois fois devant le clou où il accroche son sac, pour que tu le voies bien. Un clou à lui. Dans un mur.*`,coeur:`
*Le sac « pas à vendre » est ouvert sur la table. Il ne l’ouvre jamais.* Approche. On regarde, on ne touche pas. … Si. Touche.
> Qu’est-ce que c’est ? | Un bouton. Une clef. Un bout de nappe. *Il les range dans l’ordre.* Des endroits où on m’a dit « reste ».
> *Toucher doucement.* | *Un bouton. Une clef. Un bout de nappe.* À chaque fois qu’on m’a dit « reste », j’ai pris un petit quelque chose. Et je suis parti.
Un marchand, ça ne reste pas. Si on reste, les gens voient qu’on n’a rien à vendre. *Il rit. Il s’arrête.* Et ici, ils ont vu. Et ils m’ont redonné de la soupe.
> Alors reste. | *Il cherche quelque chose à prendre. Il regarde la maison tout entière.* … C’est trop gros pour le sac.
> Tu as planté un clou. | Un clou ! Moi ! *Il baisse la voix.* J’en ai acheté un deuxième. Il est pour ton chapeau.`})

lien12('pernelle',{aime:'tomme',indice:'Elle la taille au ciseau à bois. Ça fait des parts intéressantes.',
 oh:'De la tomme ! *Elle en coupe un coin. Elle le glisse sous le pied de la table. Elle mange le reste.* Les deux sont parfaits.',merci:'C’est droit, ça. *Elle le regarde de tous les côtés.* C’est trop droit. Qui a fait ça ?',
 invite:'Viens dîner. J’ai fait une chaise pour toi. Elle a quatre pieds. Trois touchent le sol, mais jamais les mêmes. C’est plus vivant.',table:`
*Ta chaise est prête. Elle a même un dossier. Des deux côtés.* Essaie. Franchement.
> *S’asseoir en toute confiance.* | *Elle craque. Elle tangue. Elle tient.* Tu vois ! Il suffisait d’y croire ! *Elle, elle n’y croyait pas du tout.*
> *S’asseoir tout doucement.* | *La chaise bascule d’un côté, de l’autre, et s’arrête.* C’est elle qui choisit. Elle t’aime bien.
*Elle te sert dans l’assiette du haut. Il n’y a pas d’assiette du haut. C’est la table.*`,coeur:`
*Elle a posé sa règle devant toi. La vieille. Celle qui est trop courte.* Tu sais d’où elle vient ?
> De ton père ? | *Elle ne demande pas comment tu le sais.* Il l’avait cassée. Il m’a dit : « Elle est encore bonne. » Il n’a jamais su dire qu’il avait cassé quelque chose.
> Non. Raconte. | De mon père. Il l’avait cassée sur son genou, un jour de colère. Il me l’a donnée en disant : « Elle est encore bonne. »
On m’a proposé des règles neuves. Cent fois. *Elle passe le pouce sur le bout cassé.* Avec une règle neuve, je ferais des tables droites. Et plus rien ne pencherait vers lui.
> Garde-la. | Je la garde. *Elle renifle.* Tout ce que je fais est un peu trop court. C’est pour ça que les gens se rapprochent.
> Tes tables sont très bien. | Elles sont affreuses. *Elle sourit de travers.* Mais on y met les coudes. C’est obligé, sinon on glisse.`})

lien12('safiya',{aime:'tarte',indice:'Elle a goûté à tout ce qui vient de loin. Ce qui l’étonne, c’est ce qui vient d’à côté.',
 oh:'Une tarte aux pommes. *Elle la respire avant de la toucher.* Le verger, la pluie, un couteau de grand-mère. Tu viens de m’offrir un pays.',merci:'Merci. Je te dois une histoire. *Elle la cherche.* « Quelqu’un donna, sans qu’on lui demande. » Voilà.',
 invite:'Ce soir, je cuisine la fenêtre ouverte. Si tu sens la cannelle, c’est prêt. Si tu sens le brûlé, c’est que je lisais. Viens dans les deux cas.',table:`
*On mange autour d’un seul plat. Elle te montre : on prend devant soi.* Ce qui est au milieu, on le laisse à celui qui arrive.
> Qui arrive ? | *On frappe. C’est Yann, avec du pain, et l’air de s’excuser d’exister.* Voilà.
> *Laisser le milieu.* | *Elle pousse vers toi le meilleur morceau.* Celui qui laisse, on le sert. C’est la vraie règle.
*Au thé, elle te demande une histoire. N’importe laquelle. Elle l’écrit au crayon, très vite, la tête penchée.*`,coeur:`
*Le grand livre est ouvert sur ses genoux. Il ne reste qu’une page blanche.* J’ai toujours dit que la plus belle histoire serait la suivante.
> Et maintenant ? | Maintenant, j’ai peur de l’écrire. *Elle referme à moitié.* Après la dernière page, il faudra bien que je défasse mes valises.
> Il faut un autre livre. | *Elle rit.* Tu parles comme un marchand de papier. … Non. Après la dernière page, il faudra bien que je défasse mes valises.
J’ai traversé trois mers pour retrouver une odeur. Elle était derrière mon propre volet, un soir de soupe. *Elle te tend la plume.* Écris-la, toi. Une ligne suffit.
> « Elle est arrivée. » | *Elle lit. Elle relit. Elle souffle sur l’encre, longtemps, pour que ça sèche, ou pour ne rien dire.*
> « Elle a ouvert la fenêtre. » | *Elle pose la main sur la page.* … C’est la plus courte du livre. C’est la seule que je ne vendrai pas.`})

lien12('goulven',{aime:'tarte',indice:'On lui en laisse parfois une part sur la fenêtre. Il dit que ce sont les mouettes.',
 oh:'*Il regarde la tarte. Il regarde la mer. Il coupe la tarte en deux avec son couteau à poisson.* Hmpf. *C’est un très grand « hmpf ».*',merci:'Hmpf.',
 invite:'Soupe. Six heures.',table:`
*Deux bols. Un banc. La mer fait la conversation.*
> *Manger sans rien dire.* | *Il te ressert. Sans rien dire. Vous êtes d’accord sur tout.*
> C’est bon. | *Il lève sa cuillère. Il la baisse.* … Rozenn. *Il veut dire que c’est sa recette.*
*Trois coups, de l’autre côté du mur. Il répond : deux. Il te montre le mur du menton. Tu frappes un coup. On te répond, très fort.*`,coeur:`
*Il répare un filet. Il te donne l’autre bout. Vous tirez chacun de votre côté. C’est long.* … La corde a pas cassé.
> Je sais. | *Il hoche la tête. Il n’a pas l’air surpris. Il a l’air plus léger.*
> Laquelle ? | *Il montre le large du menton.* Celle-là. *Tu comprends. Il voit que tu comprends. Il refait un nœud.*
Trente ans qu’on le cherchait. Je l’ai eu. Là. *Il ouvre la main.* Il m’a regardé. J’ai pensé : si je le remonte, demain, on cherche quoi ?
> Tu l’as relâché. | Hmpf. *Un temps.* Et j’ai menti. *Il tire sur le fil.* Ça m’a coûté cher, pour un poisson.
> Tu as eu peur. | *Il regarde ses mains.* Ouais. … Pas du poisson.
*C’est la plus longue conversation de sa vie. Il en est tout essoufflé.*`})

lien12('rozenn',{aime:'nougat',indice:'C’est la seule chose au monde qui l’empêche de crier.',
 oh:'DU NOUG… *Elle mord. Le quai devient silencieux. Au loin, on entend une mouette étonnée.*',merci:'C’EST POUR MOI ?! MERCI ! T’AS MANGÉ, TOI, AU MOINS ?!',
 invite:'TU ES MAIGRE COMME UN HARENG ! VIENS DÎNER ! IL Y A DE LA SOUPE DE POISSON, DU POISSON, ET POUR CEUX QUI N’AIMENT PAS LE POISSON, LA PORTE !',table:`
ASSIEDS-TOI ! MANGE ! *L’assiette arrive avant toi.* C’EST BON ? DIS QUE C’EST BON !
> C’EST BON !!! | *Un silence. Yann a lâché sa fourchette. Rozenn te regarde, les yeux humides.* … Enfin quelqu’un qui parle normalement.
> C’est très bon. | QUOI ?! *Yann répète, un tout petit peu plus fort.* AH ! BIEN SÛR QUE C’EST BON !
*À vingt et une heures vingt, elle frappe trois coups au mur. On lui en répond deux. Elle finit sa soupe. Elle ne crie plus de la soirée.*`,coeur:`
*Elle chuchote. Tu dois te pencher.* Approche. Je ne sais pas faire ça longtemps.
> Qu’est-ce qui se passe ? | Rien. Je voulais voir si tu m’entendais quand même. *Elle a une toute petite voix. Elle est jolie.*
> *Te pencher.* | *Elle a une toute petite voix. Elle est jolie. On dirait qu’elle l’a gardée dans du papier.*
Chez nous, on était neuf. Pour avoir du pain, fallait crier. Après, il y a eu le quai, le vent, les bateaux. *Elle lisse son tablier.* À force, j’ai cru que c’était ma voix.
> J’entends les deux. | *Elle serre ta main dans les siennes.* … MANGE QUELQUE CHOSE AVANT DE PARTIR ! *Ça lui a échappé. Vous riez tous les deux.*
> Crie, si tu veux. | *Elle prend son souffle. Elle s’arrête.* Non. Là, j’ai pas besoin. T’es tout près.`})

lien12('yann',{aime:'dragees',indice:'De toutes petites choses, qu’il tient comme des œufs.',
 oh:'Oh. C’est… *Il en prend une entre deux doigts énormes. Il la regarde.* C’est trop joli. Pardon. Je vais la garder un peu.',merci:'Merci. Pardon. … Merci.',
 invite:'Viens manger. Pardon pour le point de croix. J’ai commencé par « Viens », et après j’étais lancé. Rozenn fait la soupe. Je fais la serviette.',table:`
*Il y a ton nom sur la serviette. Brodé. Avec une petite vague.* C’est… Si tu t’essuies, c’est pas grave. Pardon. Je préfère pas regarder.
> *S’essuyer sur ta manche.* | *Il rougit jusqu’aux oreilles. Rozenn crie que c’est sale. Il sourit dans sa soupe.*
> C’est magnifique, Yann. | *Il se lève. Il se cogne la tête. Il se rassoit.* Pardon. Merci. C’est… le plafond.
*Il range les chaises, la table, et Rozenn, qui ne voulait pas se lever. Il s’excuse auprès des trois.*`,coeur:`
*Il a sorti son ouvrage. Il ne le cache pas sous la table. C’est nouveau.* Je peux… continuer pendant qu’on parle ?
> Bien sûr. | *L’aiguille est minuscule. Sa main est énorme. Elle ne tremble pas.* C’est le seul moment où je casse rien.
> Montre-moi. | *Une barque. Deux personnes dedans. Au milieu, un tout petit point.* C’est moi, le point. Pardon. C’est pas prétentieux, un point ?
Toute ma vie, j’ai demandé pardon avant. Avant d’entrer, avant de parler. Comme ça, si je dérangeais, c’était déjà fait. *Il coupe le fil.* L’autre jour, j’ai oublié. Et personne s’est fâché.
> Tu ne déranges pas. | *Il compte dans sa tête.* Ça fait un moment que je l’ai pas dit. *Il réfléchit.* Pard… *Il se mord la lèvre. Il rit.*
> Oublie plus souvent. | D’accord. *Il respire en grand. On dirait qu’on ouvre une porte de hangar.* D’accord.`})

lien12('maelle',{aime:'reglisse',indice:'Elle en mâche à terre, jamais en mer. Elle dit que c’est pour le style.',
 oh:'De la réglisse ! *Elle en mord un bout. Le sol se calme.* Ah. Voilà. On vogue.',merci:'À la cale ! *Elle le fourre dans son chapeau.* Merci, moussaillon.',
 invite:'JOURNAL DE BORD. Vent nul. Plancher immobile. Dîner prévu à la maison. Brune tient la barre, moi la louche. Monte par bâbord (c’est la porte).',table:`
*La table pend au plafond par quatre cordes. Elle se balance. Brune mange droit, sans une goutte à côté.* Bienvenue à bord ! Attrape ta soupe au passage !
> *La viser et l’attraper.* | *Hop ! Pas une goutte.* Ha ! Le pied marin jusque dans les poignets !
> Ça bouge beaucoup. | ENFIN quelqu’un qui le remarque ! *Elle a les joues roses. C’est la première fois qu’elle a bonne mine à terre.*
*Au dessert, Brune donne un petit coup de pied dans la corde, sans avoir l’air de rien, pour que ça ne s’arrête pas.*`,coeur:`
*Elle a déplié une carte. Les routes partent de tous les bouts du monde. Elles finissent toutes ici.* Regarde ça. Je ne m’en étais jamais aperçue.
> Tu reviens toujours. | *Elle suit une ligne du doigt.* Vingt-deux fois. Je croyais que j’étais partie vingt-deux fois. C’est une question de sens de lecture.
> C’est une belle carte. | C’est une carte idiote. Une vraie capitaine devrait avoir des routes partout. *Elle suit une ligne du doigt.* Moi, je n’ai que des retours.
La nuit, quand ça souffle, l’équipage regarde les étoiles. Moi, je pense à un crochet dans un plafond. *Elle replie la carte.* N’en parle à personne. Surtout pas au crochet.
> Brune le sait ? | Brune sait tout. Elle attend que je le dise pour avoir l’air surprise. *Elle rit. Elle ne s’accroche à rien. Elle tient debout toute seule.*
> Reste un peu plus, cette fois. | J’ai mis « réparations » dans le journal. Sans préciser de quoi. *Elle te pose son chapeau sur la tête.* Ça peut durer très longtemps, des réparations.`})

lien12('brune',{aime:'coing',indice:'Elle en mange un carré par jour, debout. Elle appelle ça « l’exercice de la mâchoire ».',
 oh:'De la pâte de coing. *Elle sort son registre. Elle le range. Elle le ressort. Elle le range.* … Merci. Sans écrire.',merci:'Noté. *Elle n’a rien noté.*',
 invite:'Convocation à un dîner. Dos droit. Maëlle a pendu la table au plafond, je n’ai rien pu faire. Si tu renverses, on dira que c’est le roulis.',table:`
*Elle t’attend devant la table qui se balance.* Avant de manger. Leçon deux. On tombe.
> *Tomber.* | *Tu tombes. Elle te regarde tomber. Elle tombe aussi. Exprès. À côté de toi.* … Voilà. Vu d’ici, le plafond est très bien.
> Sur le plancher ? | Justement. *Elle s’allonge par terre, bien droite, les mains sur le ventre.* Viens. C’est beaucoup moins dur quand on l’a décidé.
*Maëlle vous trouve par terre. Elle pose la soupe entre vous et s’allonge aussi. « Enfin un sol qui sert à quelque chose », dit-elle.*`,coeur:`
*Elle est assise. Assise ! Son dos touche même un peu la chaise.* J’ai quelque chose à te dire. Je me suis entraînée sur un poteau.
> Dis-le au poteau. | *Elle regarde le mur, très digne.* Poteau. Tu te bats bien. Tu te relèves encore mieux. C’est un honneur de te voir faire. *Un temps.* L’autre non plus ne m’avait rien répondu.
> Je t’écoute. | Tu te bats bien. *Elle souffle.* Tu te relèves encore mieux. Voilà. C’est sorti. Ne dis rien, je risquerais de compter.
Mon père disait qu’un compliment, c’est une lame : si on te la tend, c’est qu’on veut que tu la rendes. *Elle ouvre les mains. Elles sont vides.* J’ai mis trente ans à comprendre qu’on pouvait juste la garder.
> Merci, Brune. | *Elle pose son registre par terre, et met ses pieds dessus.* … De rien. *Elle a l’air de trouver ces deux mots très bien équilibrés.*
> *Lui tendre la main.* | *Elle la serre. Elle la lâche. Elle la reprend, une seconde de plus.* Ceci n’est pas un échange.`})

lien12('ondine',{aime:'sureau',indice:'Elle devine ce que boit tout le monde. À toi de deviner ce qu’elle boit.',
 oh:'ATTENDS ! Ne dis rien ! C’est… du cidre ! … *Elle goûte.* Du sureau ! C’est MA boisson ! TU AS DEVINÉ !',merci:'Pour moi ? D’habitude, c’est moi qui sers. *Elle ne sait pas où le poser. Elle s’assoit. C’est rare.*',
 invite:'Ce soir, je ferme pour de vrai ! Enfin, je ferme la porte. Toi, tu es dedans. Gros-Louis fait son plat. C’est le seul qu’il connaisse, mais il le connaît bien. Devine !',table:`
*Les chaises sont sur les tables. Sauf trois.* Ce soir, personne ne commande. On s’assoit. *Elle se relève aussitôt.* Tu veux quelque chose ?
> Que tu t’assoies. | *Elle s’assoit. Elle regarde la salle d’en bas. Elle ne l’avait jamais vue d’ici.* … Elle est belle, ma taverne.
> *Te lever et la servir.* | *Tu poses un verre devant elle.* « De l’eau ! » *Elle rit aux larmes.* Raté ! C’est merveilleux ! Continue !
*Gros-Louis apporte la marmite à deux doigts. Il a mis un nœud rouge à l’anse.*`,coeur:`
*Elle frotte un verre qui brille.* Tu sais ce que j’aurais aimé, moi ? Qu’un jour, quelqu’un entre et me demande : « Et toi ? »
> Et toi ? | *Elle pose le verre. Elle pose le torchon. Elle ne sait plus quoi faire de ses mains.* … Oh. C’est pour de vrai ?
> Et toi, Ondine, qu’est-ce que tu bois ? | *Elle cherche. Elle cherche vraiment.* Dix-neuf ans que je devine les autres. Je ne me suis jamais regardée une seconde de plus.
Je suis fatiguée, des fois. Pas des gens. D’être celle qui est contente. *Elle rit, un tout petit rire.* Voilà. Je l’ai dit. Il ne s’est rien passé. Le plafond tient.
> Ici, tu peux être fatiguée. | *Elle pose la tête sur ses bras, sur le comptoir. Dans sa propre taverne.* Cinq minutes. Tu gardes la salle ?
> C’est moi qui sers, ce soir. | *Elle ouvre la bouche pour dire non. Elle la ferme. Elle te tend le torchon. Celui de laine.*`})

lien12('groslouis',{aime:'brioche',indice:'Il la tient comme un oiseau tombé du nid. Puis il l’avale.',
 oh:'*Il la prend dans ses deux mains. On ne la voit plus.* … C’est doux. *Il attend longtemps avant d’oser.*',merci:'*Une main sur ton épaule. Tu perds quatre centimètres.* Merci.',
 invite:'VIENS. J’AI FAIT MON PLAT. IL FAUT DES GENS POUR LE PLAT ET DES MAINS POUR LA LAINE. TOI, C’EST LES DEUX.',table:`
*Il soulève le couvercle. C’est une potée. Elle pourrait nourrir un quai.* J’sais faire que ça. Pour douze. J’sais pas diviser.
> On va inviter des gens. | *Il réfléchit. Il ouvre la porte. Dehors, ils sont neuf. Ils attendaient.* … Ça tombe juste.
> Ça tombe bien, j’ai faim. | *Il te sert. C’est un tonneau avec des carottes.* Bien. Faut nourrir ses mains.
*À la fin, il te mesure le tour de tête avec un brin de laine. « Pour rien », dit-il. Il fait un nœud au brin.*`,coeur:`
*Il a posé ses aiguilles. Toutes. Il a les mains vides, et il ne sait pas où les mettre.* J’ai fait un truc. Faut que tu me dises.
> Montre. | *Il ouvre un paquet. C’est tout petit, tout blanc. Un châle, fin comme de la buée.* C’est pour Ondine. Huit mille mailles. J’ai pas respiré.
> C’est grave ? | *Il devient rouge du cou aux oreilles.* C’est un châle. Pour Ondine. Huit mille mailles. J’ai pas respiré.
Avant, quand j’entrais quelque part, les gens comptaient les portes. *Il lisse le châle d’un doigt.* Elle, la première fois, elle m’a regardé une seconde de plus que les autres. Et elle a dit : « Grenadine. »
> Donne-le-lui. | Ouais. *Il se lève. Il se rassoit.* Demain. … *Il se relève.* T’as raison. Y a toujours un demain. C’est ça, le problème.
> C’est très beau, Gros-Louis. | *Il souffle enfin. La lampe vacille.* Bon. Si c’est toi qui le dis. Bon.`})

lien12('sibylle',{aime:'tarte',indice:'Elle interdit le beurre à toute la ville. Regarde sa manche.',
 oh:'Une tarte. C’est très mauvais pour la santé. *Elle ferme la porte à clef. Elle en mange deux parts.* Théophraste n’a rien vu.',merci:'Deux fois par jour, à la cuillère. … Pardon. L’habitude. Merci.',
 invite:'ORDONNANCE. À prendre ce soir, à table : un bol de bouillon, une croûte de pain, de la compagnie (à volonté). Ne pas monter à cheval après le dessert.',table:`
*Elle t’installe sous le crocodile. Elle mesure la soupe dans un flacon.* Cent vingt gouttes. C’est la dose pour un estomac de champion.
> Et le sel ? | *Elle lève les yeux vers Théophraste. Ils se consultent.* Trois grains. Il dit quatre. Il est vieux.
> *Boire d’un trait.* | Imprudence ! *Elle prend ton pouls.* … Rien. C’était de la soupe. J’oublie toujours que ce n’est pas un remède. Enfin, si.
*Vous parlez tard. Sur la balance, elle a posé deux dragées. Une de chaque côté.*`,coeur:`
*Deux tabourets. Deux tasses. Pas une seule étiquette.* Aujourd’hui, ce n’est pas une consultation.
> C’est quoi, alors ? | *Elle lève la tête vers le crocodile. Elle la redescend.* Je crois que c’est une visite. J’en ai entendu parler.
> Tant mieux. | *Elle souffle sur sa tasse.* On vient toujours me voir avec un endroit qui fait mal. Toi, tu t’assois, et tu ne montres rien. J’ai mis du temps à comprendre.
Mon maître disait : « On ne guérit personne. On tient la lampe. » *Elle tourne sa cuillère.* Quarante ans que je tiens la lampe. J’ai un peu mal au bras.
> Passe-la-moi. | *Elle rit. Elle a un rire de très jeune fille, un peu rouillé.* Tiens. *Elle te donne vraiment la lampe. Vous restez là. On y voit aussi bien.*
> Dix gouttes ? | *Elle compte tout haut. Toi aussi. À dix, elle a les yeux qui brillent.* … Ça marche. Bon sang. Ça marche vraiment.`})
//@@ courrier.js
'use strict'
// Le courrier. Une boîte aux lettres devant ta maison, un drapeau qui se lève, Gustave le pigeon qui apporte le pli, et une vraie lettre à l'écran.
// Une lettre lue ouvre son service, sans date et sans rappel : on la rend quand on veut, dans l'ordre que l'on veut. Rien n'expire, rien ne se perd, aucun gain ne sert en duel.
// Les textes sont dans lettres.js, les petits dessins dans encres.js, les cadeaux dans dons.js, l'habillage dans courrier.css.
//   courrier12.etat          ce que l'on garde : l[id]={e:0 dans la boîte · 1 lue · 2 service ouvert · 3 finie, s:étape, n:compte, v:trouvés, r:réponse, j:jour, q:rang}, k:l'élan, g:l'amitié (amitie.js), d:les cadeaux reçus, p:ceux à poser
//   courrier12.envoyer(id)   la met dans la boîte              courrier12.ouvrir(id)     l'écran de la lettre
//   courrier12.pas(id)       l'étape en cours, ou rien         courrier12.finie(id)      vrai quand son service est rendu
//   courrier12.scene(n,texte,fin)   une petite scène, avec quelqu'un ou racontée       courrier12.donner(k)   un cadeau, une seule fois
// Le rythme : un duel fini, un service rendu, un jour nouveau ou une promenade donnent un peu d'élan ; la lettre suivante part quand il y en a.
const cires12={odile:0x7a2a8c,aldric:0x2f7a3e,garin:0x3d4350,jehanne:0xb5593a,milo:0xcf3a2c,isaure:0x2a5f9e,aubin:0xb52a2a,basile:0x2f8f6a,garde1:0x24407e,garde2:0xd9a02c,perrine:0xd9622e,aubry:0xd8c49a,colas:0xd9741e,thibaud:0xc98a24,martin:0x7a5230,mahaut:0xd05a86,florimond:0x8a4a9e,ysee:0x1f2f66,tibere:0x2c2a33,nine:0x2f97a8,bertrande:0x5a7488,anselme:0xc99a2a,clarisse:0xd8b422,lison:0xe07a2c,guilhem:0xa8762a,pernelle:0xd46a26,safiya:0xdc9322,goulven:0x2f7391,rozenn:0xd03a26,yann:0x3a6fb0,maelle:0x1f2f55,brune:0x6e1f2c,ondine:0xa82a4e,groslouis:0x5e3a28,sibylle:0x2f8078,ville:0xa8241e,personne:0x9c1712},papiers12={parchemin:0xf6e6c2,sac:0xe2c490,copeau:0xe6bd83,marin:0xeadfc2,cahier:0xfaf0d8}
const courrier12={on:typeof setTimeout==='function',max:3,etat:null,affection:4}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,P=plis12
 // ---- Ce que l'on garde -------------------------------------------------------------------------------------
 const neuf=()=>({v:1,l:{},k:1,j:0,q:0,g:{},d:[],p:[]}),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a
 C.lire=s=>{const o=neuf();if(!s||typeof s!=='object'||Array.isArray(s))return o
  for(const [id,l] of Object.entries(s.l&&typeof s.l==='object'?s.l:{})){const q=P[id];if(!q||!l||typeof l!=='object')continue;const n=(q.pas||[]).length,m={e:entier(l.e,0,3),s:entier(l.s,0,n),n:entier(l.n,0,99),j:entier(l.j,0,1e6),q:entier(l.q,0,9999)};if(m.e===2&&m.s>=n)m.e=n?3:1;if(m.e===3)m.s=n;if(Array.isArray(l.v))m.v=l.v.filter(v=>Number.isInteger(v)&&v>=0&&v<120).slice(0,60);if(q.rep&&Number.isInteger(l.r)&&l.r>=0&&l.r<q.rep.length)m.r=l.r;o.l[id]=m}
  o.k=entier(s.k,0,4);o.j=entier(s.j,0,1e6);o.q=entier(s.q,0,9999);for(const [id,g] of Object.entries(s.g&&typeof s.g==='object'?s.g:{}))if(liens12[id]&&g&&typeof g==='object')o.g[id]={o:entier(g.o,0,1e6),n:entier(g.n,0,999),t:entier(g.t,0,1),u:entier(g.u,0,1),c:entier(g.c,0,1),d:entier(g.d,0,1e6)}
  const L=v=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&dons12[k]))]:[];o.d=L(s.d);o.p=L(s.p);return o}
 C.etat=C.lire(keep.get('courrier',null));partie.volet('courrier',v=>{C.etat=C.lire(v);fermer();refaire()},()=>C.etat)
 const garder=C.garder=()=>keep.set('courrier',C.etat)
 // En histoire, la boîte attend que la maison soit à toi ; chez un ami que l'on visite, elle ne bouge pas.
 const dort=C.dort=()=>!C.on||partie.courante==='visite'||typeof recit==='object'&&recit.on&&!recit.etat?.clef
 C.finie=id=>C.etat.l[id]?.e===3;C.reponse=id=>C.etat.l[id]?.r;C.lue=id=>(C.etat.l[id]?.e||0)>0
 const boite=C.boite=()=>suite12.filter(id=>C.etat.l[id]?.e===0),ouverts=C.ouverts=()=>suite12.filter(id=>C.etat.l[id]?.e===2),pas=C.pas=id=>C.etat.l[id]?.e===2?P[id].pas[C.etat.l[id].s]:null
 const texte=C.texte=(v,...q)=>typeof v==='function'?v(C,...q):v||''
 const aimer=C.aimer=(id,n)=>{if(!liens12[id])return;const m=memoire7(id),k=C.coeurs?.(id);m.a=min(60,m.a+n);garde7();C.palier?.(id,k)}
 // Les lettres rangées, les plus récentes d'abord : le porte-lettres de la maison les montre (dons.js).
 const lues=C.lues=()=>suite12.filter(C.lue).sort((p,q)=>(C.etat.l[q].q||0)-(C.etat.l[p].q||0));C.rangees=()=>lues().map(id=>({papier:papiers12[P[id].papier]||0xf6e6c2,cire:cires12[P[id].de]||0x9c1712}))
 // Les mots du calendrier de l'hiver (calendrier.js) se rangent avec les autres lettres de Perrine : une porte ouverte là-bas, une lettre ici. Une seule vérité : le nombre de portes ouvertes.
 const accorder=C.accorder=()=>{if(typeof calendrier12!=='object')return;let neuve=false;for(const id of suite12){const i=P[id].calendrier;if(i===undefined)continue;const n=calendrier12.portes.findIndex(([g,,v])=>g==='mot'&&v===i),la=n>=0&&n<calendrier12.ouvertes;if(la&&!C.etat.l[id]){poster(id);C.etat.l[id].e=3;neuve=true}else if(!la&&C.etat.l[id]){delete C.etat.l[id];neuve=true}}if(neuve){garder();afficher()}}
 // ---- La lettre suivante --------------------------------------------------------------------------------------
 const terreau12=o=>typeof potager12==='object'||!(o.pas||[]).some(p=>p.seme||p.arrose||p.cueille||p.bonjour),marmite12=o=>typeof fourneaux12==='object'||!(o.pas||[]).some(p=>p.cuisine)
 const peut=id=>{const o=P[id];return !C.etat.l[id]&&!o.avec&&terreau12(o)&&marmite12(o)&&[].concat(o.apres||[]).every(C.finie)&&(!o.si||!!o.si(C))}
 // Une invitation passe devant, jamais deux de suite.
 const suivante=C.suivante=()=>{if(boite().length>=C.max||ouverts().length>=4)return null;const der=suite12.filter(id=>C.etat.l[id]).sort((p,q)=>C.etat.l[q].q-C.etat.l[p].q)[0],inv=suite12.find(id=>P[id].invitation&&peut(id)),autre=suite12.find(id=>!P[id].invitation&&peut(id));return inv&&(!autre||!P[der]?.invitation)?inv:autre||null}
 const poster=id=>{C.etat.l[id]={e:0,s:0,n:0,j:jour7(),q:++C.etat.q}}
 C.envoyer=id=>{if(!P[id]||C.etat.l[id])return false;poster(id);for(const q of suite12)if(P[q].avec===id&&!C.etat.l[q])poster(q);C.etat.k=max(0,C.etat.k-1);garder();dire12=true;afficher();return true}
 let dire12=false // un pli vient d'arriver : Gustave doit encore le montrer
 const elan=(n=1)=>{C.etat.k=min(3,C.etat.k+n);garder()}
 listeners.push((name,e)=>{
  if(name==='end'&&!dort()){elan();if(!roam.active&&C.etat.k>0){const id=suivante();if(id)C.envoyer(id)}}
  else if(name==='town'&&e.open){attente=3.2;arrivee=boite().length?1.6:0;semer();afficher()}
  else if(name==='room'){if(e.k==='logis'&&C.etat.p.length)later(installer,700)}
  else if(name==='calendrier'||name==='partie'||name==='ready')accorder()
 })
 // ---- Le service : une étape après l'autre -------------------------------------------------------------------------
 const nomDe=id=>typeof personne==='function'&&personne(id)?.name||'',but=C.but=id=>{const p=pas(id),l=C.etat.l[id];if(!p)return '';return texte(p.manque&&!pret(p)?p.manque:p.but)+(p.salue||p.n>1||p.gagne>1||p.peche>1?' · '+(l.n||0)+' sur '+(p.salue||p.n||p.gagne||p.peche):'')}
 // A-t-on ce qu'il faut sur soi ? Du pain pour une miette, la bonne chose pour qui l'attend.
 const pains12=['miche','bretzel','brioche','tourte','tarte','epices','bonhomme12'],besoin=p=>p.miette?pains12:p.apporte||null,tenu=p=>besoin(p)?.find(k=>bag[k]>0),pret=p=>!besoin(p)||!!tenu(p)
 const prendre=k=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}
 const avancer=C.avancer=id=>{const l=C.etat.l[id],o=P[id];if(!l||l.e!==2)return;l.s++;l.n=0;delete l.v;if(l.s>=o.pas.length){finir(id);return}garder();semer();afficher();say(but(id),3.4);tone(523,659,.16,'triangle',.06)}
 const finir=id=>{const l=C.etat.l[id],o=P[id];l.e=3;l.s=(o.pas||[]).length;elan();aimer(o.de,C.affection);garder();semer();afficher();signal('courrier',{id,finie:true});a.cheerful=2.4;if(o.don)C.donner(o.don)}
 // Compter : un salut, une prise, une victoire ne servent qu'à une lettre à la fois, la plus ancienne.
 const compter=(quoi,n=1,tag)=>{if(dort())return;for(const id of ouverts()){const p=pas(id),l=C.etat.l[id],voulu=p[{wave:'salue',fish:'peche',win:'gagne',quintain:'quintaine'}[quoi]];if(!voulu)continue
   if(quoi==='quintain'){if(n>=voulu)avancer(id);return}if(tag!==undefined){const i=folk.findIndex(q=>q.id===tag);if(i<0||l.v?.includes(i))continue;(l.v??=[]).push(i)}
   l.n=(l.n||0)+1;if(l.n>=voulu)avancer(id);else{garder();say(but(id),2.2)}return}}
 {const avant=tally;tally=(quoi,n=1,tag)=>{avant(quoi,n,tag);compter(quoi,n,tag)}}
 // Le jardin et la cuisine : semer, arroser, cueillir, dire bonjour à une fleur, cuisiner. Une étape veut une sorte, plusieurs, ou n'importe laquelle (1).
 C.noter=(quoi,k,n=1)=>{if(dort())return false;for(const id of ouverts()){const p=pas(id),v=p[quoi],l=C.etat.l[id];if(!v||v!==1&&v!==k&&!(Array.isArray(v)&&v.includes(k)))continue;l.n=(l.n||0)+n;if(l.n>=(p.n||1))avancer(id);else{garder();say(but(id),2.2)}return true}return false}
 // Où cela se passe : quelqu'un, chez lui s'il est rentré, à l'auberge s'il s'y tient ; un lieu ; ma boîte.
 const porteDe=k=>{const F=foyers[k];if(F){const p=F.at(F.u,F.ou[0]==='descente'?-1.75:-1.0);return {name:F.nom,x:p.x,z:p.z,reach:1.5}}const d=doors.find(d=>d.id===k);return d&&{name:d.name,x:d.x,z:d.z,reach:1.5}}
 C.porteDe=porteDe;const lieuDe=C.lieuDe=id=>{const n=personne(id);if(!n)return null;if(n.absent||n.jour?.dedans)return porteDe(foyerDe(id));if(n.x<-60){const r=Object.values(rooms).find(r=>inside(r,n.x,n.z,.6)),d=r&&doors.find(d=>d.id===r.k&&!d.inside);if(d)return {name:n.name,x:d.x,z:d.z,reach:1.6}}return {name:n.name,reach:2.6,get x(){return n.x},get z(){return n.z}}}
 const ou=C.ou=id=>{const p=pas(id);if(!p)return null;if(p.miette)return pret(p)?porte12:porteDe('boulangerie');if(p.apporte&&!pret(p))return porteDe(p.chez||'boulangerie');if(p.chez)return porteDe(foyerDe(p.parle));if(p.parle||p.a)return lieuDe(p.parle||p.a);if((p.seme||p.arrose||p.cueille||p.bonjour)&&typeof potager12==='object')return potager12.ou(p);if(p.cuisine&&typeof fourneaux12==='object')return fourneaux12.ou(p);if(p.va)return {name:texte(p.but),x:p.va[0],z:p.va[1],reach:p.va[2]||1.6};if(p.trouve){const o=trouves.find(o=>o.id===id);return o&&{name:texte(p.but),x:o.x,z:o.z,reach:1}}const d=doors.find(d=>d.id===(p.peche?'peche':p.quintaine?'quintaine':''));return d?{name:d.name,x:d.x,z:d.z,reach:1.4}:p.ou?.()||null}
 const guider=C.guider=id=>{const o=ou(id),p=pas(id);if(!o){if(p)say(but(id),3);return false}if(roomNow&&(p.parle||p.a)){const n=personne(p.parle||p.a);if(n&&!n.absent&&inside(roomNow,n.x,n.z,.6)){say(n.name+' est ici',2);return true}}guideTo(o);return true}
 // ---- Les petites scènes ---------------------------------------------------------------------------------------------
 // « > réponse | suite » sous une réplique ; entre deux étoiles, un geste. Fermée en route, elle se rejoue : rien n'est compté avant la fin.
 const lireScene=C.lireScene=src=>{const L=[];for(let l of texte(src).split('\n')){l=l.trim();if(!l)continue;if(l[0]==='>'){const i=l.indexOf('|');L.at(-1)?.r.push([l.slice(1,i<0?undefined:i).trim(),i<0?'':l.slice(i+1).trim()])}else L.push({t:l,r:[]})}return L}
 const conte=(qui,s,o,vue)=>{speak(qui||'',s,o);if(speech&&vue)Object.assign(speech,vue());if(dom){$('#talk').classList?.toggle?.('conteur9',!qui);gestes7($('#talkText'),s);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}}
 C.scene=(n,src,fin,{qui='',vue=null,mot='Merci'}={})=>{const L=lireScene(src);let i=0;const parle=(s,o)=>n?dit7(n,dore7(s),o):conte(qui,dore7(s),o,vue),suite=()=>{const q=L[i++];if(!q){hush();fin?.();return}const der=i>=L.length;parle(q.t,q.r.length?q.r.map(([r,v],k)=>[dore7(r),()=>{C.dit=k;v?parle(v,[[der?mot:'Suite',suite]]):suite()}]):[[der?mot:'Suite',suite]])};suite()}
 // Celui que l'on attend. Une lettre passe avant ses bavardages ; ce qu'il manque, il le dit une fois.
 const attend=C.attend=id=>{if(dort())return null;for(const q of ouverts()){const p=pas(q);if((p.parle||p.a)===id&&(!p.chez||C.chezLui?.(personne(id))))return [q,p]}return null}
 {const avant=talk;talk=n=>{const q=attend(n.id);if(!q){avant(n);return}const [id,p]=q;n.hop=.5;n.wave=.7;if(n.cause)finit(n.cause)
  if(p.apporte){const k=tenu(p);if(!k){if(n.faim12===id){avant(n);return}n.faim12=id;dit7(n,texte(p.faim)||'…',[['J’y vais',()=>guider(id)],['Parler d’autre chose',()=>avant(n)]]);return}
   C.scene(n,p.dit,()=>{prendre(k);avancer(id)});return}
  const clore=assis=>{p.fin?.(assis===true);avancer(id)};if(!(p.table&&C.tablee?.(n,p.dit,clore)))C.scene(n,p.dit,()=>clore())}}
 // Un marchand attendu passe devant son échoppe.
 const boutiques12={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'}
 {const avant=findAction;findAction=()=>{avant();if(!nearShop||pastime||dort())return;for(const id of ouverts()){const q=pas(id),k=q.parle||q.a;if(!k||boutiques12[k]!==nearShop.id)continue;const n=personne(k);if(n&&!n.absent&&n.close<4.2){nearShop=null;talkTo=n;return}}}}
 // ---- Les cadeaux ---------------------------------------------------------------------------------------------------------
 C.donner=(k,mot)=>{const G=dons12[k];if(!G||C.etat.d.includes(k))return false;C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1;garder();nidSave();coinSound();cheer(.5);if(dom&&roam.active)later(()=>montrer(k,mot),380);return true}
 // Il trouve sa place tout seul quand on rentre ; on le déplace ensuite comme tout le reste.
 const installer=()=>{if(roomNow!==rooms.logis||pastime||sheet||!den){if(C.etat.p.length&&roomNow===rooms.logis)later(installer,900);return}const r=nidR,L=[];nidR=home;for(const k of C.etat.p.splice(0)){if(!(nid.stock[k]>0))continue;const o=nidTake(k);if(o)L.push(dons12[k].name)}nidR=r;garder();if(L.length){say((L.length>1?L.length+' cadeaux sont en place':L[0]+' est en place')+' chez toi',3.2);tone(659,988,.2,'triangle',.06)}}
 const montrer=(k,mot)=>{if(ouvert||!dom)return;const G=dons12[k];ecran('cadeau12',G.name);const boite=make('div','don12'),photo=nidPic(k);boite.append(make('small','','Pour toi'),photo,make('strong','',G.name),make('p','',mot||G.mot));vue.append(boite);actes([['Le mettre chez moi',()=>{if(!C.etat.p.includes(k))C.etat.p.push(k);garder();fermer();if(roomNow===rooms.logis)installer();else say('Il t’attend chez toi, en place',2.8)}],['Le garder pour plus tard',()=>{fermer();say('Dans « Aménager », au rayon « À toi »',3)}]]);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06)}

 C.montrerSouvenir=(id,titre)=>{if(ouvert||!dom||pastime)return;ecran('cadeau12',titre);const e=make('div','don12');e.append(make('small','','De la part de '+nomDe(id)),R.software?make('i','meuble'):still('souvenir12',id),make('strong','',titre),make('p','','Il a sa place sur l’étagère aux souvenirs, chez toi.'));vue.append(e);actes([['Le garder',fermer]])}

 // ==== La boîte, dehors =======================================================================================================
 // Son point d'action est du côté de la porte, et court : au bout du banc, juste à gauche, c'est « S'asseoir » qui répond.
 const phi=-.84,U=-.42,Z=-.60,pied=devant(phi,U,Z),pose9=devant(phi,U+.32,Z-.80),porte12={id:'boite12',facing:phi,reach:.76,x:pose9.x,z:pose9.z,get sol(){},set sol(v){},get name(){const p=miette();return p&&pret(pas(p))?'Donner une miette à Gustave':boite().length?'Ouvrir ta boîte aux lettres':'Ta boîte aux lettres'},open(){if(partie.courante==='visite'){say('On ne lit pas le courrier des autres',2.6);return}relever()}}
 const miette=()=>ouverts().find(id=>pas(id).miette)
 doors.push(porte12);post(pied.x,pied.z,.2);C.porte=porte12;C.pied=pied
 const FAITE=1.465,mat={box:null}
 // Le meuble de Pernelle : un pilier, une petite maison à fronton, une fente de laiton, un toit de bardeaux. L'ensemble penche un peu, et c'est la rue.
 const chantier12=()=>{const M=new Mason(),r=dice(612),bleu=0x2b5674,blanc=0xf3e6c8,bois=0x7a5236,ferraille=0xd9a441
  M.at(pied.x,0,pied.z,phi,()=>{
   M.box(0,.04,0,.36,.12,.34,0xb7a688,2,{fade:.7,soft:.2});for(const [x,z,q] of [[-.17,-.13,.10],[.18,-.09,.085],[-.10,.16,.09],[.15,.15,.10]])futaie.touffe(M,x,.02,z,q,{graine:floor(x*90)+71,n:5,nf:x>0?3:0,fleurs:x>0?[0xffffff]:null,c:0x6f9f45})
   M.at(0,0,0,0,()=>{
    M.box(0,.54,0,.105,1.0,.105,bois,3,{fade:.72});for(const s of [-1,1])M.box(s*.092,.90,0,.05,.26,.07,bois,3,{rz:s*.72});M.box(0,1.01,0,.50,.045,.40,bois,3)
    M.box(0,1.165,.0,.42,.27,.33,bleu,11,{fade:.86});for(const s of [-1,1])for(const f of [-1,1])M.box(s*.205,1.165,f*.162,.036,.28,.036,blanc,3)
    for(const f of [-1,1]){const A=[-.21,1.295],B=[.21,1.295],D=[0,1.435],z=f*.158;craft.face?craft.face(M,[[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],[0,0,f],bleu,11):M.sheet([[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],bleu,11)}
    // Le toit : deux pans de bardeaux, un faîtage où l'on se pose.
    for(const s of [-1,1])for(let j=0;j<4;j++)for(let i=0;i<4;i++)M.at(s*(.262-j*.066),1.287+j*.0425+.004*((i+j)%2),-.158+i*.105+(j%2)*.012,0,()=>M.box(0,0,0,.088,.013,.101,mixColor(pick([0x9a4a3a,0xa8543f,0x8a4032],i*3+j*5+s),0x5a2a20,r(0,.2)),3,{soft:.3}),{rz:-s*.585})
    M.box(0,1.452,0,.052,.026,.44,0x6a3226,3,{soft:.4});for(const f of [-1,1])for(const s of [-1,1])M.box(s*.128,1.372,f*.222,.300,.030,.018,blanc,3,{rz:-s*.585})
    // La façade : la porte, la fente et son volet, une petite enveloppe peinte, un bouton.
    M.box(0,1.145,-.170,.315,.205,.014,mixColor(bleu,0xffffff,.13),11);for(const [x,y,w,h] of [[0,1.252,.33,.018],[0,1.038,.33,.018],[-.158,1.145,.018,.23],[.158,1.145,.018,.23]])M.box(x,y,-.176,w,h,.014,blanc,3)
    M.box(0,1.222,-.180,.205,.034,.010,ferraille,0);M.box(0,1.222,-.186,.165,.013,.006,0x140c0a,0);M.box(.0,1.120,-.180,.128,.084,.006,0xfaf0d6,0);for(const s of [-1,1])M.box(s*.031,1.140,-.1845,.074,.006,.003,0xb09870,0,{rz:-s*.56});M.ball(0,1.122,-.186,.015,.015,.007,0xb3231c,0,9);M.ball(-.128,1.140,-.186,.012,.012,.012,ferraille,0,8)
    for(const y of [1.215,1.075])M.box(.155,y,-.184,.030,.034,.008,0x34313f,0)
    // Le support du drapeau, et dessous la tablette aux paquets.
    M.box(-.268,1.10,-.02,.115,.026,.030,0x34313f,0);M.box(-.216,1.10,-.02,.014,.085,.060,0x34313f,0);M.box(0,.60,-.115,.26,.020,.17,bois,3);for(const s of [-1,1])M.box(s*.10,.555,-.085,.022,.085,.10,bois,3,{rx:.5})
   },{rz:.040,rx:-.012})})
  const m=M.build(town);m.userData.boite12=true;return m}
 let drapeau=null,leve=0,leveBut=0,bati=false,fac=null
 const quartier0=quarter;quarter='ouest';works.push(()=>{if(bati)return;bati=true;mat.box=chantier12()
  // Le drapeau : une tige, une flamme rouge à deux pointes, un disque d'or. Il pivote sur le flanc de la boîte.
  const M=new Mason();M.cyl(0,.19,0,.012,.011,.40,0x5a3a26,3,6);M.ball(0,.402,0,.019,.019,.019,brass,0,8);M.ball(0,0,0,.022,.022,.026,0x34313f,0,8);M.sheet([[-.010,.388,-.004],[-.010,.232,-.004],[-.130,.238,-.010,.004],[-.205,.226,-.004,.008],[-.158,.310,-.010,.006],[-.222,.392,-.004,.009],[-.110,.380,-.010,.004]],0xd12f24,9);M.lathe(-.070,.310,-.010,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:-PI/2});M.lathe(-.070,.310,-.002,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:PI/2})
  const p=pied,g=group(town,p.x,0,p.z);g.rotation.y=phi;const k=group(g,0,0,0);k.rotation.z=.040;drapeau=group(k,-.322,1.10,-.02);M.build(drapeau);g.userData.q='ouest'});quarter=quartier0
 // ---- Gustave ------------------------------------------------------------------------------------------------------------------
 // Le même oiseau que ceux de la place (pigeons.js), un peu plus gros, avec une casquette, une sacoche et le pli au bec. Il se tient sur le faîte tant que quelque chose attend.
 const E12=1.26,perche=(()=>{const c=cos(phi),s=sin(phi),o=[-.056,FAITE,.03];return [pied.x+o[0]*c+o[2]*s,o[1],pied.z-o[0]*s+o[2]*c]})()
 const naitre=()=>{if(fac||!nuee||!builtTown)return fac;const n=nuee.geometry,g=new T.BufferGeometry();for(const k of ['position','normal','pl','replie','aile'])g.setAttribute(k,n.attributes[k]);g.setIndex(n.index);const brosse=k=>{const b=new T.InstancedBufferAttribute(new Float32Array(4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b},A=brosse('vol'),B=brosse('geste9'),D=brosse('pas9'),m=new T.InstancedMesh(g,nuee.material,1);D.setXYZW(0,0,.4,0,0);m.frustumCulled=false;town.add(m) // sans quartier : la ville cache d'elle-même ce qui en a un
  const corps=new T.Group(),tete=new T.Group();corps.matrixAutoUpdate=tete.matrixAutoUpdate=false;town.add(corps);corps.add(tete)
  // La courroie suit la peau, de l'épaule droite au flanc gauche, en travers de la poitrine ; ailes fermées, elle passe par-dessus l'aile. La gibecière repose là où elle descend.
  const cuir=0x7a4524,sangles=[1,0].map(pliees=>{const S=new Mason(),n=46,peau=plumage.peau,croix=(A,B)=>[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],moins=(A,B)=>A.map((v,k)=>v-B[k]),unit=A=>{const l=hypot(...A)||1;return A.map(v=>v/l)},lis=(a,b,x)=>ease(clamp((x-a)/(b-a)))
   const L=Array.from({length:n+1},(_,i)=>{const h=i*tau/n,u=.425+.125*sin(h)-.075*cos(h),p=peau(u,h),c=plumage.fil(u);let N=unit(croix(moins(peau(u+.012,h),p),moins(peau(u,h+.05),p)));if(N[0]*p[0]+N[1]*(p[1]-c[1])+N[2]*(p[2]-c[0])<0)N=N.map(v=>-v);const e=.0012+(pliees?.0118*lis(-.088,-.056,p[2])*lis(.174,.158,p[1])*lis(.066,.080,p[1])*lis(.018,.036,abs(p[0])):0);return {p:p.map((v,k)=>v+N[k]*e),N}})
   S.color(cuir);const q=S.n;L.forEach((o,i)=>{const t9=unit(moins(L[(i+1)%n].p,L[(i+n-1)%n].p)),b=unit(croix(o.N,t9));o.t=t9;o.b=b;for(const [x,y,nx,ny,k] of [[-.0054,-.0010,-1,.1,.70],[-.0046,.0026,-.45,1,.96],[0,.0030,0,1,1.16],[.0046,.0026,.45,1,.96],[.0054,-.0010,1,.1,.70]])S.vert(...o.p.map((v,j)=>v+b[j]*x+o.N[j]*y),...[0,1,2].map(j=>b[j]*nx+o.N[j]*ny),i*.02,x,0,0,0,k)});for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a9=q+i*5+j,A=[a9,a9+1,a9+6,a9+5],P=k=>[S.P[k*3],S.P[k*3+1],S.P[k*3+2]],w=croix(moins(P(A[1]),P(A[0])),moins(P(A[3]),P(A[0])));w[0]*S.N[A[0]*3]+w[1]*S.N[A[0]*3+1]+w[2]*S.N[A[0]*3+2]>0?S.quad(...A):S.quad(A[3],A[2],A[1],A[0])}
   // Les points de couture, et la boucle de laiton au milieu de la poitrine.
   for(let i=0;i<n;i+=1)for(const f of [-1,1]){const o=L[i];S.ball(...o.p.map((v,j)=>v+o.b[j]*f*.0036+o.N[j]*.0029),.0009,.0008,.0009,0xe2bd86,0,4)}
   {const o=L[Math.round(n*.50)],c=(x,y)=>o.p.map((v,j)=>v+o.b[j]*x+o.t[j]*y+o.N[j]*.0042);S.strand([c(-.0080,-.0062),c(.0080,-.0062),c(.0080,.0062),c(-.0080,.0062),c(-.0080,-.0062)],()=>.0013,brass,0,5);S.strand([c(0,-.0064),c(0,.0058)],()=>.0011,brass,0,4)}
   // La gibecière : un ventre de cuir, un rabat, son bouton, deux plis qui dépassent.
   S.at(-.0838,.0790,.006,0,()=>{S.box(0,0,0,.027,.050,.074,cuir,0,{soft:.5});S.box(-.0150,.0085,0,.0048,.036,.079,0x99602f,0,{soft:.45});S.box(-.002,.0262,0,.030,.0046,.079,0x99602f,0,{soft:.45});S.lathe(-.0172,-.0065,0,[[0,0],[.0062,.0004],[.0056,.0022],[.0024,.0034],[0,.0036]],brass,0,10,{rz:PI/2});for(const f of [-1,1]){S.box(-.0158,-.004,f*.0245,.0052,.013,.0085,mixColor(cuir,0x140a04,.35),0,{soft:.3});for(let k=0;k<5;k++)S.ball(-.0176,.022-k*.0068,f*.0362,.0008,.0011,.0011,0xe2bd86,0,4)}S.box(.0015,.0330,.010,.0030,.022,.040,0xfaf0d6,0,{rx:.12});S.box(.0050,.0315,-.012,.0030,.020,.036,0xbfd4e8,0,{rx:-.16})},{rz:.42,ry:.06})
   return S.build(corps,{cast:false})})
  const K=new Mason();K.lathe(0,.2505,-.146,[[.0305,0],[.0345,.0055],[.0400,.0150],[.0370,.0215],[0,.0265]],0x24407e,0,14,{rx:-.10});K.lathe(0,.2500,-.146,[[.0318,0],[.0326,.0035],[.0318,.0070]],0xb52a2a,0,14,{rx:-.10});K.box(0,.2505,-.184,.050,.0040,.026,0x15161e,0,{soft:.5,rx:.20});K.ball(0,.2640,-.1845,.0060,.0060,.0030,brass,0,7);K.build(tete,{cast:false})
  // Le pli : pincé par un coin au bout du bec, il pend par sa diagonale et se balance.
  const pli=group(tete,0,.2170,-.1950),L=new Mason();L.at(0,.0055,0,0,()=>{L.box(.041,-.026,0,.088,.056,.0026,0xfaf0d6,0,{soft:.2});for(const f of [-1,1]){for(const s of [-1,1])L.box(.041+s*.0215,-.0150,f*.0017,.0515,.0014,.0010,0xb09870,0,{rz:-s*.50});L.lathe(.041,-.0270,f*.0012,[[0,0],[.0088,.0002],[.0094,.0014],[.0070,.0026],[.0052,.0022],[0,.0024]],0xb3231c,0,12,{rx:f*PI/2});L.box(.041,-.0525,f*.0016,.084,.0008,.0006,0xd8c8a4,0)}},{rz:-.86});L.build(pli,{cast:false});pli.rotation.order='YXZ';pli.rotation.set(.05,.62,0)
  return fac={m,A,B,corps,tete,pli,sangles,etat:'absent',x:0,y:0,z:0,h:0,p:null,u:0,T:1,f:0,ph:0,amp:0,diedre:0,incl:0,roul:0,cou:[0,0,0,0],oeil:0,guet:0,mime:'',mt:0,t:0}}
 C.facteur=()=>fac
 const versPlace=atan2(perche[0]-square.x,perche[2]-square.z) // il tourne le dos au mur : il regarde la fontaine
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
  if(!vu)return // hors de l'image, il vit sa vie sans plumes à ranger
  o12.position.set(q.x,q.y,q.z);o12.rotation.set(q.incl,q.h,q.roul);o12.scale.setScalar(E12);o12.updateMatrix();q.m.setMatrixAt(0,o12.matrix);q.m.instanceMatrix.needsUpdate=true;q.A.setXYZW(0,q.f,q.ph%tau,q.amp,q.diedre);q.B.setXYZW(0,...q.cou);q.A.needsUpdate=q.B.needsUpdate=true;q.corps.matrix.copy(o12.matrix);q.corps.matrixWorldNeedsUpdate=true;q.sangles[0].visible=q.f<.5;q.sangles[1].visible=q.f>=.5;if(q.pli.visible)q.pli.rotation.set((.30+.10*sin(t*15))*q.f+.05*sin(t*2.1),.62+.10*sin(t*9)*q.f,.10*sin(t*2.7)+.12*sin(t*13)*q.f)
  // La casquette et le pli suivent la tête : mêmes pivots que le cou (pigeonVertex).
  const G=q.cou,y=clamp(G[2],-1,1);m4.identity();pivot(m4,m5.makeRotationY(y),0,0,-.122);pivot(m4,m5.makeRotationX(-G[1]*.45),0,.196,-.118);pivot(m4,m5.makeRotationX(-G[1]*.55),0,.140,-.078);pivot(m4,m5.makeRotationY(G[2]-y),0,0,-.070);m4.premultiply(mt.makeTranslation(0,0,-G[0]));q.tete.matrix.copy(m4)}
 // ---- Ce que l'on porte : un paquet, un panier. Il pend droit de la main gauche. ------------------------------------------------------------
 const charges={
  lettre:M=>{M.box(0,-.07,0,.012,.15,.22,0xfaf0d6,0,{soft:.2});M.ball(.008,-.07,0,.006,.022,.022,0xb3231c,0,8)},
  ruban:M=>{M.box(0,-.135,0,.19,.13,.24,0xe9d3a4,0,{soft:.2});M.box(0,-.135,0,.197,.137,.034,0x2f8a4a,9);M.box(0,-.135,0,.034,.137,.247,0x2f8a4a,9);for(const s of [-1,1])M.ball(s*.036,-.054,0,.040,.020,.020,0x2f8a4a,9,8,{rz:s*.5});M.strand([[0,-.055,0],[0,-.01,0]],()=>.006,0x2f8a4a,9,4)},
  poisson:M=>craft.fish(M,0,-.20,0,0,.36,0x6f9fb8,{rz:PI/2}),
  tournesols:M=>{for(const [x,z,h,r] of [[-.05,.02,.5,.10],[.05,.0,-.4,-.12],[0,-.05,0,.02]])M.at(x,.02,z,h,()=>cueilli12.tournesol(M),{s:.92,rz:r})},
  oeufs:M=>{craft.basket(M,0,-.34,0,dice(4),(x,y,z)=>{for(let i=0;i<9;i++)M.ball(x+.09*sin(i*2.4)*(i?1:0),y-.02,z+.09*cos(i*2.4)*(i?1:0),.06,.03,.06,0xe0c070,9,6);for(let i=0;i<3;i++)M.ball(x+.055*sin(i*2.1),y+.035,z+.055*cos(i*2.1),.038,.048,.038,[0xfaf0e0,0xf0dcc0,0xfaf0e0][i],0,9)})}}
 C.charges=charges
 let main12=null;const vMain=V(),porter=()=>{const id=dort()?null:ouverts().find(id=>charges[pas(id).porte]),k=id&&pas(id).porte,vu=!!k&&!a.ride&&!a.armed&&!(pastime&&['repas','peche','quintaine','nid'].includes(pastime.kind))&&a.root.visible;if(!k){if(main12)main12.g.visible=false;return}
  if(main12?.k!==k){if(main12){world.remove(main12.g);main12.g.traverse(o=>o.geometry?.dispose())}const g=group(world),M=new Mason();charges[k](M);M.build(g);main12={k,g,b:0}}
  const g=main12.g;g.visible=vu;if(!vu)return;a.root.updateMatrixWorld(true);a.hands[0].hand.getWorldPosition(vMain);const v=hypot(a.x-a.prevX,a.z-a.prevZ);main12.b=mix(main12.b,min(.35,v*4),.08);g.position.copy(vMain);g.position.y-=.05;g.rotation.set(main12.b*sin(t*8),a.h,main12.b*.3*sin(t*4+1))}
 // ---- Ce que l'on cherche par terre ---------------------------------------------------------------------------------------------------------------
 const lieux12={oeuf:[[4.75,32.4],[-33.2,60.4],[33.4,71.6]]},trouves=[],formes12={oeuf(M,i){const al=dice(i+3);for(let k=0;k<34;k++){const h=k*2.4,r=al(.13,.21);M.strand([[r*sin(h),.02+al(0,.05),r*cos(h)],[r*1.05*sin(h+.5),.03+al(0,.05),r*1.05*cos(h+.5)],[r*sin(h+1),.02+al(0,.04),r*cos(h+1)]],()=>.007,pick([0xd9b76a,0xc9a04e,0xe6cc86],k),9,3)}M.lathe(0,.03,0,[[0,-.01],[.065,.01],[.098,.075],[.090,.14],[.055,.20],[0,.225]],0xfaf0e0,0,15,{rz:.16});for(let k=0;k<5;k++)M.ball(.09*sin(k*2.2),.10+.02*(k%3),.085*cos(k*2.2),.012,.014,.012,0xc9a884,0,5)}}
 C.lieux=lieux12;const semer=C.semer=()=>{for(const o of trouves)town.remove(o.g);trouves.length=0;if(dort()||!builtTown)return;for(const id of ouverts()){const p=pas(id),L=lieux12[p.trouve];if(!L)continue;L.forEach(([x,z],i)=>{if(C.etat.l[id].v?.includes(i))return;const g=group(town,x,ground(x,z),z),M=new Mason();formes12[p.trouve](M,i);M.build(g);ring(g,0,0,.42,.05,0xfff3d0,.05);trouves.push({id,i,x,z,g})})}}
 const ramasser=()=>{for(const o of [...trouves]){if(hypot(here.x-o.x,here.z-o.z)>1.1)continue;const l=C.etat.l[o.id],p=pas(o.id);town.remove(o.g);trouves.splice(trouves.indexOf(o),1);burst(a,a.h,'block');tone(1046,1568,.25,'triangle',.08);tone(1568,2093,.3,'sine',.05);a.cheerful=1.6;if(!l||!p)continue;(l.v??=[]).push(o.i);l.n=l.v.length;if(l.n>=p.n)avancer(o.id);else{garder();say(but(o.id),2.6)}return}}
 // Arriver quelque part : la scène commence toute seule. Fermée, elle attend que l'on s'éloigne et que l'on revienne.
 let parti=null;const arriver=()=>{for(const id of ouverts()){const p=pas(id);if(!p.va)continue;const [x,z,r=1.6]=p.va,L=hypot(here.x-x,here.z-z);if(parti===id){if(L>r+1.4)parti=null;continue}if(L>r)continue;if(a.ride)dismount(a);parti=id;goal=null;const w=toWorld(x,z);C.scene(null,p.dit,()=>{parti=null;avancer(id)},{qui:p.qui,vue:()=>({face:atan2(a.x-w.x,a.z-w.z)}),mot:p.mot||'Bien'});return}}
 // ---- Une image après l'autre -------------------------------------------------------------------------------------------------------------------------
 let attente=3.2,arrivee=0,promenade=0
 const vivre=d=>{
  const non=dort();leveBut=!non&&boite().length?1:0;if(drapeau){const v=leveBut-leve;if(abs(v)>.002){const avant=leve;leve=clamp(leve+clamp(v,-1.7*d,1.7*d));if(avant<.5&&leve>=.5&&!roomNow&&hypot(here.x-pied.x,here.z-pied.z)<14)foley(1500,2100,.10,.06)}drapeau.rotation.x=mix(1.62,.0,ease(leve))+.03*sin(t*2.3)*leve}
  porter();if(non){if(fac)fac.m.visible=fac.corps.visible=false;return}
  if(arrivee>0&&!roomNow&&!veiled&&(arrivee-=d)<=0){arrivee=0;const pres=hypot(here.x-pied.x,here.z-pied.z)<34;venir(!pres);dire12=false}
  if(dire12&&!roomNow&&!veiled&&!speech&&!sheet&&!ouvert){dire12=false;venir();const L=boite();say(L.length>1?'Gustave apporte '+L.length+' lettres. Elles t’attendent dans ta boîte':'Gustave apporte une lettre de '+(nomDe(P[L[0]]?.de)||'quelqu’un')+'. Elle t’attend dans ta boîte',3.6)}
  else if((boite().length||miette())&&(!fac||fac.etat==='absent')&&!arrivee&&!roomNow)venir(hypot(here.x-pied.x,here.z-pied.z)>34)
  voler(d);if(sheet||pastime||speech||veiled||ouvert||film12())return
  if(!roomNow){ramasser();if(speech)return;arriver();if(speech)return}
  if(C.etat.j!==jour7()){C.etat.j=jour7();elan()}if((promenade+=d)>150){promenade=0;elan()}
  if((attente-=d)<=0){attente=2.4;const id=C.etat.k>0?suivante():null;if(id)C.envoyer(id)}}
 const film12=()=>typeof recit==='object'&&recit.on&&!!recit.film?.()
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}C.vivre=vivre

 // ==== L'écran =====================================================================================================================================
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
 // Le trait de chacun : les mots un par un quand la main danse, sinon le paragraphe tel quel.
 const dansent={lison:[3.2,1.6],milo:[4.2,2.2],perrine:[2.0,1.2],garde2:[.8,1.8],pernelle:[.5,.5]}
 const ecrireLigne=(e,s,de)=>{const D=dansent[de];if(!D){e.append(s);return e}const r=dice(s.length*7+3);s.split(' ').forEach((m,i)=>{if(i)e.append(' ');const b=make('b','',m);b.style.cssText=`transform:rotate(${r(-D[0],D[0]).toFixed(1)}deg) translateY(${r(-D[1],D[1]).toFixed(1)}px)`;e.append(b)});return e}
 // Les espaces de la ponctuation ne se coupent pas : jamais un « ? » tout seul au début d'une ligne.
 const fr12=C.fr=s=>String(s).replace(/ ([:;!?»])/g,' $1').replace(/« /g,'« '),dore12=s=>fr12(dore7(s))
 const patte='<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M13 21v-7M13 14 4 4M13 14V2M13 14l9-10"/></svg>'
 // La feuille : ce qu'il y a au-dessus, la lettre, la signature, le post-scriptum, le dessin, ce qui a coulé.
 const feuille=id=>{const o=P[id],f=make('article','feuille12 p-'+(o.papier||'parchemin')+' m-'+o.de+(o.regle?' regle':'')+(o.nuit?' nuit':'')+(o.mordue?' mordue':'')+(o.seul?' seul':'')),c=make('div','corps12c')
  for(const [k,x,y,s=1,r=0] of o.taches||[]){const e=make('i','tache12 t-'+k);e.style.cssText=`left:${x}%;top:${y}%;--s:${s};--r:${r}deg`;f.append(e)}
  if(o.haut)f.append(ecrireLigne(make('h2',''),dore12(texte(o.haut)),o.de))
  for(const p of texte(o.t).split('\n\n').map(p=>p.trim()).filter(Boolean)){if(p.startsWith('- ')){const u=make('ul','');for(const l of p.split('\n')){const [x,n='']=l.replace(/^- /,'').split('|'),li=make('li','');li.append(make('span','',dore12(x)),make('em','',fr12(n)));u.append(li)}c.append(u)}else c.append(ecrireLigne(make('p',''),dore12(p),o.de))}
  f.append(c);const b=make('footer',''),g=make('div','');const s=ecrireLigne(make('p','signe12'),dore12(texte(o.sig)),o.de);g.append(s);if(o.poule){const q=make('span','pattes12');q.innerHTML=patte+patte;q.append(make('em','','et la Générale'));g.append(q)}
  if(o.ps)g.append(ecrireLigne(make('p','ps12'),(o.ps[0]==='('?'':'P.-S. : ')+dore12(texte(o.ps)),o.de));b.append(g);if(o.dessin&&encres12[o.dessin]){const d=make('div','dessin12c');d.innerHTML=encre12(o.dessin);b.append(d)}f.append(b);if(o.marge)f.append(make('p','marge12',fr12(o.marge)))
  const w=make('div','sceau12c');w.append(cire12(o.de),cire12(o.de));f.append(w);return f}
 // Elle tient sur l'écran : le caractère descend d'un demi-point jusqu'à ce que tout entre. S'il devenait trop petit, il s'arrête là et la feuille se déroule.
 const ajuster=()=>{const f=vue?.querySelector('.feuille12');if(!f)return;vue.classList.remove('long12c');const H=vue.clientHeight,L=vue.clientWidth,bas=innerHeight<=520,mini=bas?15.5:14.5;let t9=bas?18.5:min(26,max(19,L/24));for(let i=0;i<34;i++){f.style.setProperty('--t',t9+'px');if(f.scrollHeight<=H+1&&f.offsetHeight<=H+1)break;if(t9<=mini){vue.classList.add('long12c');vue.scrollTop=0;break}t9=max(mini,t9-.5)}}
 C.ajuster=ajuster;if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(ouvert)ajuster()})
 const lire12=id=>{const o=P[id],l=C.etat.l[id];if(l.e===0){l.e=o.pas?2:o.rep?1:3;aimer(o.de,1);if(!o.pas&&!o.rep){elan()}garder();semer();afficher();signal('courrier',{id,lue:true})}
  ouvert.className='lettre12c lue12';vue.replaceChildren();const f=feuille(id);vue.append(f);foley(2600,1400,.16,.05)
  const L=[],rest=boite();if(o.rep&&l.r===undefined)o.rep.forEach(([r],i)=>L.push([r,()=>repondre(id,i)]));else if(l.e===2){L.push([ou(id)?'J’y vais':'C’est noté',()=>{retour=null;fermer();if(!guider(id))say(but(id),3.4)}])}
  if(rest.length&&C.duTas&&!(o.rep&&l.r===undefined))L.push(['Lettre suivante',()=>{const n=boite()[0];if(n)C.ouvrir(n);else quitter()}]);if(!L.length||l.e===2||o.rep&&l.r===undefined)L.push([l.e===3||l.e===1&&l.r!==undefined?'Ranger la lettre':'Plus tard',quitter]);else if(rest.length)L.push(['Fermer',quitter]);actes(L);ajuster()}
 const repondre=(id,i)=>{const o=P[id],l=C.etat.l[id];l.r=i;l.e=3;aimer(o.de,2);elan();garder();afficher();signal('courrier',{id,reponse:i});roucoule();const s=o.rep[i][1];quitter();if(s){say(s.replace(/\*/g,''),4.2);if(fac?.etat==='pose'&&!boite().length)later(partir12,500)}}
 // Le pli fermé : on brise le cachet, le rabat se lève, la feuille sort.
 C.ouvrir=(id,{relire=false,retour:apres=null}={})=>{if(!dom||!C.etat.l[id])return false;if(sheet){closeSheet()}const o=P[id];ecran('lettre12c','Lettre de '+(nomDe(o.de)||'la ville'));retour=apres;if(relire||C.lue(id)){lire12(id);return true}
  const e=make('div','enveloppe12 p-'+(o.papier||'parchemin')+' m-'+o.de),ad=make('p','adresse12'),de=make('p','expe12');ad.append('Pour ',make('b','',o.a||prenom7()),make('small','',o.a?'troisième stalle, aux Lices':'la porte bleue, sur la place'));de.append(nomDe(o.de));const s=make('button','sceau12c');s.type='button';s.setAttribute('aria-label','Briser le cachet de '+nomDe(o.de));s.append(cire12(o.de),cire12(o.de));const pan=make('i','pan12');pan.append(make('i','rabat12'));e.append(make('i','dos12c'),pan,ad,de,s);vue.append(e);let fait=false
  const briser=()=>{if(fait||!ouvert)return;fait=true;e.classList.add('brise12');foley(900,240,.09,.22);foley(2400,900,.12,.08);tone(180,120,.05,'triangle',.05);later(()=>{if(ouvert?.contains(e))foley(3000,1500,.22,.05)},260);later(()=>{if(ouvert?.contains(e))lire12(id)},globalThis.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches?60:820)}
  s.onclick=e.onclick=briser;if(o.avant)vue.append(make('p','avant12',o.avant));actes([['Briser le cachet',briser],['Plus tard',quitter]]);foley(1800,1200,.14,.05);return true}
 // À la boîte : la miette de Gustave d'abord, puis les plis, un par un ; vide, elle montre tes lettres.
 const vueBoite=()=>{const p=toWorld(pied.x,pied.z),dx=p.x-a.x,dz=p.z-a.z,h=gateAngle+phi+PI-.62;return {face:atan2(-dx,-dz),shot:{yaw:h,zoom:3.5,pitch:.06,x:dx*.72,z:dz*.72,y:.02}}}
 const relever=C.relever=()=>{if(a.ride)dismount(a);const m=miette();if(m&&pret(pas(m))){const p=pas(m);venir(true);C.scene(null,p.dit,()=>{const k=tenu(p);if(k)prendre(k);avancer(m)},{qui:'Gustave',vue:vueBoite});return}
  const id=boite()[0];if(id){C.duTas=true;foley(520,300,.10,.12);tone(660,520,.06,'triangle',.05);if(dom)C.ouvrir(id);else{C.etat.l[id].e=P[id].pas?2:P[id].rep?1:3;garder();semer()}return}C.liste()}

 // ==== La liste, le bouton, le plan, le menu ================================================================================================================
 C.liste=()=>openSheet({id:'courrier',name:'Ton courrier',who:'Gustave, pigeon postal',tabs:['courrier'],say:'Rou.',facing:angleDiff(a.h,gateAngle)})
 const tache=(id,fin)=>{const o=P[id],b=button('',()=>{closeSheet();guider(id)},'task tache9 suite12c');b.append(cire12(o.de),make('strong','',(nomDe(o.de)||'La ville')+(o.titre?' · '+o.titre:'')),make('span','',but(id)),make('small','',ou(id)?'M’y conduire':'Quand tu voudras'));return b}
 panes.courrier=(body,cta)=>{C.duTas=false;body.className='pane courrier12';const B=boite(),O=ouverts(),L=lues(),h=[]
  if(B.length){const b=button('',()=>{closeSheet();guideTo(porte12)},'task attend12');b.append(make('strong','',B.length>1?B.length+' lettres t’attendent':'Une lettre t’attend'),make('span','','Dans la boîte, devant chez toi. Gustave la garde.'),make('small','','M’y conduire'));h.push(b)}
  if(O.length)h.push(make('h3','','On compte sur toi'),...O.map(id=>tache(id)));if(L.length){const g=make('div','plis12');for(const id of L){const o=P[id],b=button('',()=>C.ouvrir(id,{relire:true,retour:()=>C.liste()}),'pli9 p-'+(o.papier||'parchemin')+(C.finie(id)?'':' en12'));b.append(cire12(o.de),make('strong','',nomDe(o.de)||'La ville'),make('small','',o.rep&&C.reponse(id)===undefined?'attend ta réponse':dore7(texte(o.haut)).slice(0,34)));g.append(b)}h.push(make('h3','','Tes lettres · '+L.length),g)}
  if(!h.length)h.push(make('p','vide9','Rien encore. Gustave fait sa tournée : le drapeau rouge de ta boîte se lèvera.'));body.replaceChildren(...h);cta.hidden=true;$('#sheetNote').textContent=L.length?'Touche une lettre pour la relire.':''}
 let nb12=null;const afficher=C.afficher=()=>{if(!boutonHaut)return;const n=dort()?0:boite().length,v=n||ouverts().length||suite12.some(C.lue);boutonHaut.hidden=dort()||!v;nb12.textContent=n?String(n):'';nb12.hidden=!n;boutonHaut.classList.toggle('plein12',n>0);boutonHaut.setAttribute('aria-label',n?'Ton courrier : '+n+(n>1?' lettres t’attendent':' lettre t’attend'):'Ton courrier')}
 if(dom)el('#cityTools',o=>{const b=make('button','');b.id='courrierButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M4 8h24v17H4zM4 9l12 9 12-9M4 25l9-9m6 0 9 9"/></svg>';nb12=make('i','nb12');b.append(nb12);b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;C.liste()};o.append(b);boutonHaut=b;afficher()})
 {const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(dort()||!dom)return;const O=ouverts(),n=boite().length;if(!O.length&&!n)return;const L=[make('h3','','Le courrier')];if(n){const b=button('',()=>{closeSheet();guideTo(porte12)},'task');b.append(make('strong','',n>1?n+' lettres t’attendent':'Une lettre t’attend'),make('span','','Dans ta boîte, devant chez toi'),make('small','','M’y conduire'));L.push(b)}L.push(...O.map(id=>tache(id)));body.firstChild?.after?.(...L)}}
 accueil.avis.push(()=>{if(dort())return null;const L=boite();if(!L.length)return null;const q=[...new Set(L.map(id=>nomDe(P[id].de)||'quelqu’un'))];return {petit:'Le courrier',grand:L.length>1?L.length+' lettres t’attendent':'Une lettre t’attend',texte:'De la part de '+(q.length>1?q.slice(0,-1).join(', ')+' et '+q.at(-1):q[0])+'.',bouton:'Aller la chercher',fn:()=>accueil.partir(()=>{const p=devant(phi,U+.5,Z-2.5);accueil.surPlace(p.x,p.z,phi+PI);arrivee=.9})}})
 // Le jeu a changé de partie, ou la ville vient d'être bâtie : tout se remet à sa place.
 const refaire=C.refaire=()=>{dire12=false;semer();afficher();if(fac&&fac.etat!=='absent'&&!boite().length)fac.etat='absent'}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{for(const k in dons12)if(!C.etat.d.includes(k)){C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1}garder();nidSave()})})
}
//@@ amitie.js
'use strict'
// L'amitié. Une seule mesure pour toute la ville, celle des causeries (souvenirs7) : parler, rendre service, offrir quelque chose, dîner. Elle ne fait que monter.
// Trois cœurs : une invitation arrive par la boîte, et l'on dîne chez lui. Cinq cœurs : une vraie conversation, et son souvenir rejoint l'étagère de la maison.
// Le carnet d'adresses tient tout cela : le portrait, les cœurs, ce qu'il aime quand on l'a découvert, les souvenirs, ses lettres. Rien de tout cela ne sert en duel.
//   coeurs12(id)             0 à 5                       courrier12.carnet(id)     ouvre le carnet, à sa page
//   courrier12.offrir(n,k)   lui donner un mets          courrier12.etat.g[id]     {o:jour du dernier cadeau compté, n:cadeaux, t:goût trouvé, c:grande conversation, d:jour du dîner}
// Les textes sont dans liens.js, les souvenirs en volume dans souvenirs.js.
const paliers12=[3,8,15,24,36],liensDe12=['Une tête nouvelle','On se salue','On s’apprécie','De l’amitié','Presque de la famille','De la famille'],coeurs12=id=>{const p=souvenirs7.g[id]?.a||0;let k=0;for(const n of paliers12)if(p>=n)k++;return k}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,G=id=>C.etat.g[id]??={o:0,n:0,t:0,u:0,c:0,d:0},nom=id=>personne(id)?.name||'',chezQui=id=>foyers[foyerDe(id)]?.nom||({taverne:'À la taverne',boulangerie:'À la boulangerie',apothicaire:'À la Sauge d’Argent'})[foyerDe(id)]||''
 C.coeurs=coeurs12;C.fiche=G
 // Un cœur de plus : on le dit, une fois. Les causeries annoncent déjà les quatre premiers quand ils viennent d'une réponse.
 C.palier=(id,k0)=>{const k=coeurs12(id);if(k>k0){later(()=>{if(!pastime)say(nom(id)+' · '+liensDe12[k].toLowerCase(),2.8);tone(523,784,.18,'triangle',.05)},900);signal('amitie',{id,k})}}
 const vus=new Map();listeners.push((name,e)=>{if(name!=='causerie'||C.dort())return;const id=e.n.id,k=coeurs12(id);if((vus.get(id)??k)<k&&k===5)later(()=>say(nom(id)+' · '+liensDe12[5].toLowerCase(),2.8),900);if(vus.get(id)!==k&&k>=1)signal('amitie',{id,k});vus.set(id,k)})
 // L'invitation et le souvenir d'avant passent par ici : une lettre pour l'une, une vraie conversation pour l'autre.
 {const avant=promesse7;promesse7=function(n,m,k){return C.dort()?avant(n,m,k):null}}
 // ---- Trois cœurs : l'invitation --------------------------------------------------------------------------------------
 const papier12={garin:'sac',jehanne:'sac',milo:'cahier',lison:'cahier',perrine:'sac',aubry:'sac',colas:'sac',thibaud:'sac',martin:'cahier',pernelle:'copeau',goulven:'marin',rozenn:'marin',yann:'marin',maelle:'marin',ondine:'sac',groslouis:'sac'},signe12={aldric:'Ton Aldric',milo:'Milo, chevalier en second',lison:'Lison, hauteur',aubin:'AUBIN, HÉRAUT',garde1:'Hermine, garde',garde2:'Eudes, éveillé',goulven:'G.',rozenn:'ROZENN',brune:'Dame Brune',anselme:'Anselme',groslouis:'GROS-LOUIS',maelle:'Maëlle, capitaine',isaure:'Isaure',sibylle:'Dame Sibylle',basile:'Basile'},ajout12={garin:'(Il l’a recommencé trois fois. Jehanne)',goulven:'(IL A ÉCRIT « SOUPE » TOUT SEUL ! R.)',aubry:'(Il s’est endormi. C’est OUI ! Perrine)',rozenn:'(Yann brode les serviettes. On n’ose plus s’essuyer.)',nine:'Mets quelque chose de propre. C’est pour Bertrande.',yann:'La serviette est à toi. Pardon si c’est trop.',pernelle:'Si tu arrives et que ça penche, c’est là.'}
 const ouDine=id=>{const F=foyers[foyerDe(id)];return F?F.nom.startsWith('Chez')?F.nom.replace('Chez','chez'):'dans '+F.nom[0].toLowerCase()+F.nom.slice(1):({taverne:'à la taverne',boulangerie:'à la boulangerie',apothicaire:'sous le crocodile'})[foyerDe(id)]||'en ville'}
 for(const id in liens12)pli12('inv_'+id,{de:id,papier:papier12[id]||'parchemin',invitation:true,vite:true,titre:'invitation',haut:'Invitation',t:liens12[id].invite,sig:signe12[id]||'',ps:ajout12[id],dessin:'couverts',nuit:id==='ysee',si:()=>C.lue('bonjour')&&coeurs12(id)>=3,memo:'Un soir, tu as dîné '+ouDine(id)+'.',pas:[{parle:id,chez:true,table:true,but:()=>'Dîner avec '+nom(id)+' · '+chezQui(id),dit:liens12[id].table,fin:assis=>{G(id).d=jour7();if(!assis&&typeof repas9==='object')later(()=>{if(roomNow&&!pastime&&!speech&&!sheet&&vraiJeu)eat('soupe')},520)}}]})
 for(const id in liens12){const o=plis12['inv_'+id];if(!o.sig)o.sig=()=>nom(id)}
 // On frappe : ceux qui t'ont écrit sont rentrés. C'est eux qui invitent.
 C.chezLui=n=>!!n.jour?.dedans||!foyers[foyerDe(n.id)]&&roomNow?.k===foyerDe(n.id)
 const attendus=k=>C.dort()?[]:C.ouverts().map(C.pas).filter(p=>p.chez&&foyerDe(p.parle)===k).map(p=>personne(p.parle)).filter(Boolean)
 {const avant=frappe7;frappe7=function(k){for(const n of attendus(k))if(n.jour&&!n.jour.dedans){if(n.guet)veille7(n,false);if(n.cause)finit(n.cause);arrive7(n,k);n.jour.reste=120;n.jour.dort=false}avant(k)}}
 {const avant=installe7;installe7=function(k){for(const n of attendus(k))if(n.jour)n.jour.dort=false;avant(k)}} // il t'a invité : il ne s'est pas couché
 // ---- Offrir --------------------------------------------------------------------------------------------------------------
 // Un cadeau par jour compte pour l'amitié ; les suivants font plaisir, c'est tout. Ce qu'il préfère se découvre en essayant.
 C.offrables=()=>Object.keys(bag).filter(k=>bag[k]>0&&foods[k]).map(k=>({k,nom:foods[k].name,n:bag[k],prendre:()=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}}))
 C.aime=(id,k)=>liens12[id]?.aime===k||liens12[id]?.plat===k
 C.offrir=(n,q)=>{const L=liens12[n.id],g=G(n.id),fort=C.aime(n.id,q.k),premier=fort&&!(liens12[n.id].plat===q.k?g.u:g.t),compte=g.o!==jour7(),vert=C.motVert?.(n,q)||'';q.prendre();g.n=min(999,g.n+1);let s=fort?q.k===L.plat&&L.ohplat||L.oh:vert||L.merci
  if(fort){if(q.k===L.plat)g.u=1;else g.t=1}if(fort||vert){n.sourire=2.2;n.hop=.6}if(compte){g.o=jour7();C.garder();C.aimer(n.id,fort?premier?4:2:vert?2:1)}else{C.garder();if(!fort&&!vert)s=s+' Tu me gâtes.'}signal('cadeau',{id:n.id,k:q.k,aime:fort||!!vert});coinSound?.();return s}
 const proposer=n=>{const L=C.offrables().slice(0,5);dit7(n,'*Tu ouvres ta besace.*',[...L.map(q=>[q.nom+(q.n>1?' × '+q.n:''),()=>menu7(n,dore7(C.offrir(n,q)))]),['Rien, finalement',()=>menu7(n,'…')]])}
 {const avant=menu7;menu7=function(n,texte){avant(n,texte);if(C.dort()||!liens12[n.id]||!speech?.options?.length||!C.offrables().length)return;const o=[...speech.options];o.splice(-1,0,['J’ai quelque chose pour toi',()=>proposer(n)]);dit7(n,texte,o)}}
 // ---- Cinq cœurs : la grande conversation ----------------------------------------------------------------------------------------
 const moment12={garin:'Hm. *Il pousse un tabouret du pied.* Reste.',goulven:'… *Il se décale sur le banc. D’une place entière.*',groslouis:'*Il range ses pelotes. Toutes.* T’as cinq minutes ?',garde1:'J’ai réservé onze minutes. Pour toi. Elles commencent quand tu veux.',brune:'Tu tombes bien. J’allais parler à un poteau.',aubin:'*Tout bas.* Tu as un moment ? Un vrai ?',rozenn:'VIENS LÀ ! … *Elle baisse la voix.* Viens là.',milo:'Faut que je te parle. Entre chevaliers.',lison:'Moustique, laisse-nous. *Moustique reste.*',aubry:'Je suis réveillé. Il faut en profiter.',nine:'*Elle ne dit rien. Elle te fait signe d’approcher.*',tibere:'« Et ce jour-là, il parla sans livre. » Tu as un moment ?'}
 C.grande=(n,sinon)=>{const g=G(n.id),L=liens12[n.id];if(!L?.coeur||g.c||coeurs12(n.id)<5||t-(n.grand12??-99)<40)return false;n.grand12=t;if(n.cause)finit(n.cause);dit7(n,moment12[n.id]||'Tu as un moment ? Un vrai ?',[['J’ai tout mon temps',()=>C.scene(n,L.coeur,()=>souvenir(n),{mot:'…'})],['Une autre fois',()=>sinon()]]);return true}
 const souvenir=n=>{const id=n.id,g=G(id),m=memoire7(id),[titre,phrase]=cadeaux7[id]||['Un souvenir','Tiens. C’est pour toi.'];g.c=1;m.c|=2;garde7();C.garder();signal('amitie',{id,grande:true});dit7(n,phrase,[['Merci',()=>{hush();const neuve=!C.etat.d.includes('etagere_souvenirs');if(neuve)C.donner('etagere_souvenirs');a.cheerful=2;if(dom)later(()=>C.montrerSouvenir?.(id,titre,neuve),neuve?0:300)}]])}
 {const avant=talk;talk=n=>{if(!C.dort()&&!C.attend(n.id)&&!service7(n)&&C.grande(n,()=>avant(n)))return;avant(n)}}
 // ==== Le carnet d'adresses ============================================================================================================
 let page=null;const connus=()=>Object.keys(liens12).filter(id=>personne(id)&&((souvenirs7.g[id]?.n||0)>0||(souvenirs7.g[id]?.a||0)>0||C.lues().some(q=>plis12[q].de===id)))
 C.carnet=(id=null)=>{page=id&&liens12[id]?id:null;openSheet({id:'adresses',name:'Carnet d’adresses',who:'Tes amis',tabs:['adresses'],say:'Un cœur gagné ne se perd jamais.',facing:angleDiff(a.h,gateAngle)});if(sheet?.tab==='adresses')Object.assign(sheet,{zoom:2.35,pitch:.06})} // le chevalier en buste, à deux mètres
 const coeursVus=C.coeursVus=(k,cls='')=>{const e=make('span','coeurs12 '+cls);e.setAttribute('role','img');e.setAttribute('aria-label',k+' cœur'+(k>1?'s':'')+' sur 5');for(let i=0;i<5;i++)e.append(make('i',i<k?'':'vide12'));return e}
 // Ce que l'on se rappelle : le premier pli, les services, le dîner, les cadeaux, la grande conversation. Du plus ancien au plus récent.
 const quand=j=>{const d=jour7()-j;return !j||d<0?'':d<1?'aujourd’hui':d<2?'hier':'il y a '+d+' jours'}
 const memoires=id=>{const g=C.etat.g[id],L=C.lues().reverse().filter(q=>plis12[q].de===id&&C.finie(q)&&plis12[q].memo).map(q=>[C.texte(plis12[q].memo),C.etat.l[q].j,plis12[q].don&&C.etat.d.includes(plis12[q].don)?dons12[plis12[q].don].name:'']);if(g?.c&&cadeaux7[id])L.push(['Vous avez parlé longtemps.',0,cadeaux7[id][0]]);return L}
 C.memoires=memoires
 panes.adresses=(body,cta)=>{cta.hidden=true;body.className='pane adresses12';const L=connus().sort((p,q)=>coeurs12(q)-coeurs12(p)||(souvenirs7.g[q]?.a||0)-(souvenirs7.g[p]?.a||0))
  if(!page||!L.includes(page)){$('#sheetNote').textContent=L.length?L.length+' personne'+(L.length>1?'s':'')+' sur '+Object.keys(liens12).length+'. Parle, rends service, offre quelque chose : les cœurs viennent.':'Parle à quelqu’un : sa page s’ouvrira ici.';const g=make('div','gens12');for(const id of L){const n=personne(id),b=button('',()=>{page=id;renderSheet();$('#sheetBody').scrollTop=0},'ami12');b.append(photo7(id),make('strong','',n.name),coeursVus(coeurs12(id)));g.append(b)}body.replaceChildren(g);return}
  const id=page,n=personne(id),k=coeurs12(id),g=C.etat.g[id]||{},I=liens12[id],F=foyers[foyerDe(id)],tete=make('div','fiche12'),box=make('div','');box.append(make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),coeursVus(k,'grand12'),make('em','',liensDe12[k]));tete.append(photo7(id),box)
  const gout=make('div','gout12');if(g.t)gout.append(R.software||typeof HTMLCanvasElement!=='function'?make('i','meuble'):still('mets',I.aime),make('p','',''));else gout.append(make('i','mystere12','?'),make('p','',''));gout.lastChild.append(make('strong','',g.t?foods[I.aime].name:'Ce qui lui ferait plaisir'),make('span','',g.t?'Son petit bonheur. Tu l’as trouvé.':I.indice));const plat=I.plat&&C.ligneGout?.(id)
  const row=make('div','places');row.append(button('Tout le carnet',()=>{page=null;renderSheet()}),button('M’y conduire',()=>{const o=C.lieuDe(id);closeSheet();if(o)guideTo(o)}));if(souvenirs7.g[id]?.h.length)row.append(button('Vos discussions',()=>{closeSheet();ouvreCarnet(id)}))
  const M=memoires(id),fil=make('div','memoires12');for(const [s,j,d] of M){const p=make('p','',s);if(d)p.append(make('b','',d));if(quand(j))p.append(make('small','',quand(j)));fil.append(p)}
  const P=C.lues().filter(q=>plis12[q].de===id),plis=make('div','plis12');for(const q of P){const o=plis12[q],b=button('',()=>{C.ouvrir(q,{relire:true,retour:()=>C.carnet(id)})},'pli9 p-'+(o.papier||'parchemin')+(C.finie(q)?'':' en12'));b.append(C.cire(id),make('small','',dore7(C.texte(o.haut)||'Sans titre').slice(0,30)));plis.append(b)}
  $('#sheetNote').textContent=k>=5?'De la famille. C’est écrit ici, et ça ne s’efface pas.':k===2?'Encore un peu, et une invitation arrivera par ta boîte.':'Prochain cœur : '+liensDe12[k+1].toLowerCase()+'.'
  body.replaceChildren(tete,row,make('h3','','Ce qui lui plaît'),gout,...(plat?[plat]:[]),...(M.length?[make('h3','','Vos souvenirs'),fil]:[]),...(P.length?[make('h3','','Ses lettres'),plis]:[]))}
 // Pendant une discussion, la ligne du haut montre les cinq cœurs et mène à sa page ; la liste du courrier et le plan aussi.
 {const avant=cadre7;cadre7=function(n){avant(n);if(!dom||typeof ligne7!=='object'||!ligne7||C.dort()||!liens12[n.id])return;const k=coeurs12(n.id);ligne7.firstChild.replaceChildren(coeursVus(k,'ligne12c'),liensDe12[k]);ligne7.lastChild.onclick=()=>{hush();C.carnet(n.id)}}}
 {const avant=panes.courrier;panes.courrier=(body,cta)=>{avant(body,cta);if(!dom)return;const L=connus(),b=button('',()=>{closeSheet();C.carnet()},'task carnet12');b.append(make('strong','','Carnet d’adresses'),make('span','',L.length?L.length+' visage'+(L.length>1?'s':'')+', et ce que tu sais d’eux':'Encore vide'),make('small','','L’ouvrir'));body.prepend(b)}}
}
//@@ tablee.js
'use strict'
// La tablée. À trois cœurs, on dîne chez lui pour de bon : un banc, une table, deux bols qui fument, une lanterne, la nuit bleue par la porte ouverte, et vos deux visages dans l'image.
// La place se cherche toute seule dans la salle où l'on est ; tout ce qui est posé pour le dîner repart avec lui. Rien n'est gardé ici : la lettre, les cœurs et le souvenir restent à courrier.js et amitie.js.
//   tablee13.diner(n,texte,fin)   n reçoit, texte est la scène (la notation de lettres.js), fin ce que le dîner laisse. Rend faux s'il n'y a ni place ni image : on parle alors debout, comme avant.
//   tablee13.place(r,combien)     où poser la table dans la salle r : {x,z,cote,cam}
//   tablee13.on                   le dîner en cours : {n, gens, t, phase}
const tablee13={on:null}
{
 const D=tablee13,C=courrier12,SIEGE=.475,TABLE=.74,v1=V(),v2=V(),v3=V(),v4=V()
 // Repère du dîner : l'origine au milieu du banc, au sol ; chacun regarde vers -z, où sont la table, puis l'œil. La salle est vue tournée d'un demi-tour : le banc est dos au mur de la porte.
 const PLACE={toi:-.56,hote:.54,bout:1.40,table:-.70}
 // ---- Où poser la table ------------------------------------------------------------------------------------------------------------------
 // Au plus près du mur de la porte, un peu de côté pour que la porte reste dans l'image ; rien dessous, et l'œil au large.
 D.place=(r,combien=2)=>{
  const large=combien>2?1.72:1.18,S=solids.filter(s=>s.x>r.x0-1&&s.x<r.x1+1&&s.z>r.z0-1&&s.z<r.z1+1&&!folk.some(n=>n.jour?.solide===s)),pris=(x,z,m)=>S.some(s=>horsDe(s,{x,z},m)),libre=(X,Z)=>{let k=0;for(let i=0;i<=6;i++)for(let j=0;j<=5;j++)if(pris(X+mix(-large,large,i/6),Z+mix(-.30,1.12,j/5),.02))k++;return k}
  let best=null;for(let z=r.z0+.78;z<r.z0+2.5;z+=.12)for(let x=r.x0+large+.30;x<=r.x1-large-.30;x+=.12){
   const u=x-r.x;if(r.octo&&abs(u)+(r.z0+2.2-z)*.9>1.5)continue;const k=libre(x,z);if(k>1)continue
   const n=k*2.5+(z-r.z0-.78)*1.1+abs(abs(u)-1.35)*.85+(u>0?0:.02);if(!best||n<best.n)best={n,x,z,cote:abs(u)<.2?1:Math.sign(u)}}
  return best}
 // ---- Ce que l'on pose -----------------------------------------------------------------------------------------------------------------------
 // Le bol est celui des repas (mets.js), pour qu'il soit le même sur la table et dans la main. s : sa taille ; celui du chevalier est à l'échelle du chevalier.
 const bol=(M,s)=>M.at(0,.066*s,0,0,()=>{M.brillant=true;mets.F.bol(M);M.brillant=false;M.at(0,.044,0,0,()=>mets.F.liquide(M,.124,0xd8742a))},{s})
 const pain=M=>{M.box(0,.012,0,.30,.024,.20,0xb98350,3);M.lathe(.165,.012,.0,[[.020,-.010],[.024,0],[.020,.010]],0xa8703f,3,10,{rx:PI/2});M.ball(-.01,.072,0,.108,.058,.082,0xb8722e,0,22,{shade:.35});for(let i=-1;i<=1;i++)M.strand([[-.062+i*.046,.116-.010*abs(i),-.052],[-.012+i*.046,.129-.012*abs(i),0],[.036+i*.046,.116-.010*abs(i),.052]],()=>.0062,0xf0d49a,0,5,{flat:.5});M.at(.115,.030,.055,.7,()=>{M.ball(0,.014,0,.048,.011,.040,0xf6e6c0,0,14);M.lathe(0,.013,0,[[.047,-.008],[.052,0],[.047,.008]],0xb8722e,0,18,{sz:.84})})}
 const pichet=(M,c)=>{M.brillant=true;M.lathe(0,0,0,[[.044,0],[.050,.006],[.068,.040],[.072,.078],[.056,.130],[.042,.160],[.047,.184],[.052,.190],[.046,.190],[.038,.166],[0,.160]],c,0,24);M.lathe(0,.082,0,[[.0725,-.012],[.0745,0],[.0725,.012]],0xf3e6cc,0,24);M.strand(courbe29([[.050,.166,0],[.098,.150,0],[.106,.098,0],[.066,.056,0]]),()=>.0085,c,0,7);M.sheet([[-.040,.188,-.022],[-.066,.200,0],[-.040,.188,.022]],c,0);M.brillant=false}
 // La lanterne : un socle, quatre montants, des vitres de corne, une flamme. C'est elle qui éclaire les visages.
 const lanterne=M=>{const l=0xd9962f;M.lathe(0,0,0,[[.064,0],[.068,.008],[.054,.018],[.050,.030]],l,0,16);for(let i=0;i<6;i++){const h=i*tau/6;M.strand([[.047*sin(h),.026,.047*cos(h)],[.050*sin(h),.100,.050*cos(h)],[.043*sin(h),.172,.043*cos(h)]],()=>.0040,l,0,5)}M.lathe(0,.168,0,[[.054,0],[.058,.008],[.034,.034],[.016,.046],[.018,.058],[0,.064]],l,0,16);M.strand(Array.from({length:11},(_,i)=>{const h=i*PI/10;return [.026*cos(h),.226+.030*sin(h),0]}),()=>.0034,l,0,5);M.cyl(0,.052,0,.017,.016,.050,0xfff0cf,0,12);M.lathe(0,.076,0,[[.004,0],[.0105,.012],[.0080,.028],[0,.052]],0xffc869,g9.lueur,10,{glow:-2.2});M.ball(0,.092,0,.0065,.013,.0065,0xfff3c8,g9.lueur,8,{glow:-3})}
 const mobilier=(M,o)=>{
  const {c,s,autres}=o,W=autres.length?1.02:.94,bois=0x9a6236,r=dice(o.graine)
  // Le banc : un madrier poli par les gens, deux pieds chantournés, une traverse.
  M.box(0,SIEGE-.030,.02,2.24,.058,.38,0xa9713f,g9.bois,{soft:.30});for(const f of [-1,1])M.at(f*.84,0,.02,0,()=>{M.box(0,.225,0,.070,.40,.26,0x8a5632,g9.bois,{taper:.16});M.box(0,.026,0,.085,.052,.36,0x7a4a2c,g9.bois,{soft:.3})});M.box(0,.17,.02,1.62,.050,.050,0x7a4a2c,g9.bois,{soft:.3})
  // La table : trois planches, une ceinture, deux tréteaux en X.
  const Z=PLACE.table;for(let i=-1;i<=1;i++)M.box(0,TABLE-.022,Z+i*.226,W*2,.044,.221,[0xb07a45,0xa9713f,0xb98350][i+1],g9.bois,{soft:.22});M.box(0,TABLE-.075,Z,W*1.76,.060,.46,0x7a4a2c,g9.bois);for(const f of [-1,1]){for(const q of [-1,1])M.box(f*W*.74,.345,Z,.060,.80,.066,0x7a4a2c,g9.bois,{rx:q*.62});M.lathe(f*W*.74,.345,Z,[[.020,-.050],[.024,-.044],[.024,.044],[.020,.050]],0x4a4652,g9.metal,8,{rz:PI/2})}
  // Le chemin de table aux couleurs de la maison retombe du côté de l'œil, avec sa frange.
  const L=.62,clair=mixColor(c,0xfff2d8,.72),devant=Z-.342,pli=(u,v)=>.010*sin(u*19+1)*v;M.nappe((u,v)=>{const x=(u-.5)*2*L;return v<.62?[x,TABLE+.0030+.0015*sin(x*9)*sin(v*17),mix(Z+.30,devant-.004,v/.62)]:[x+.012*sin(v*7+u*9)*(v-.62),TABLE+.003-.27*(v-.62)/.38,devant-.010-pli(u,(v-.62)/.38)-.004]},22,12,clair,g9.etoffe,{double:true})
  for(const [k,e] of [[.060,.012],[.092,.004]])M.nappe((u,v)=>{const x=(u-.5)*2*L,y=TABLE+.003-.27+k+(v-.5)*2*e;return [x+.004*sin(u*9),y,devant-.0135-pli(u,.8)-.004]},22,1,c,g9.etoffe,{double:true})
  for(let i=0;i<46;i++){const u=(i+.5)/46,x=(u-.5)*2*L;M.strand([[x,TABLE-.266,devant-.014-pli(u,1)],[x+r(-.004,.004),TABLE-.300,devant-.015-pli(u,1)]],()=>.0022,i%4?clair:c,g9.etoffe,3)}
  const pose=(x,z,ry,fn,k=1)=>M.at(x,TABLE+.0045,z,ry,()=>fn(M),{s:k});pose(-.17,Z-.05,.5,pain);pose(.20,Z-.13,-.6,m=>pichet(m,c));pose(.015,Z+.17,0,lanterne)
  // Un brin de quelque chose dans un gobelet : il a fait un effort.
  pose(.40,Z-.16,0,()=>{M.brillant=true;M.lathe(0,0,0,[[.024,0],[.030,.010],[.032,.058],[.028,.058],[.026,.014],[0,.012]],0x7fa6b8,0,14);M.brillant=false;for(let i=0;i<5;i++){const h=i*2.39996,x=.030*sin(h),z=.030*cos(h);M.strand([[x*.2,.03,z*.2],[x*.7,.10,z*.7],[x*1.5,.150+.012*(i%3),z*1.5]],()=>.0026,0x6f9a45,0,4);for(let k=0;k<6;k++){const a=k*tau/6;M.ball(x*1.5+.0115*sin(a),.153+.012*(i%3),z*1.5+.0115*cos(a),.0080,.0032,.0080,i%2?0xffffff:0xf6c244,0,6)}M.ball(x*1.5,.156+.012*(i%3),z*1.5,.0058,.0045,.0058,0xe0962a,0,7)}})
  // Une cuillère de bois près de chaque bol absent de la main, et deux tabourets pour la famille.
  for(const q of autres)M.at(q.lx,0,PLACE.table,0,()=>{M.lathe(0,SIEGE-.050,0,[[.150,0],[.178,.010],[.180,.036],[.168,.050],[0,.052]],0xa9713f,g9.bois,20);for(let i=0;i<3;i++){const h=i*tau/3+.4;M.strand([[.10*sin(h),SIEGE-.05,.10*cos(h)],[.165*sin(h),0,.165*cos(h)]],()=>.021,0x7a4a2c,g9.bois,7)}})}
 // La vapeur : une bande qui tourne vers l'œil, tissée de volutes qui montent et se défont. fumet(parent,x,y,z,large,haut,graine) ; sert aussi aux marmites.
 const fumet=D.fumet=(parent,x,y,z,w,h,graine=0,force=.62)=>{if(R.software||!layered)return null;const G=new T.PlaneGeometry(1,1,1,1);G.translate(0,.5,0);const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:airs.uTime,uT:{value:new T.Vector4(w,h,graine,force)}},
   vertexShader:'varying vec2 q;uniform vec4 uT;void main(){q=uv;vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,r=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)+vec3(1e-5,0.,0.));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x*uT.x+vec3(0.,position.y*uT.y,0.),1.);}',
   fragmentShader:'varying vec2 q;uniform vec4 uT;uniform float uTime;float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}void main(){float t=uTime+uT.z*7.,y=q.y,x=(q.x-.5)*2.;x+=(b9(vec2(y*2.3-t*.50,uT.z))-.5)*1.5*y;float l=mix(.34,.80,y),m=smoothstep(l,0.,abs(x)),f=b9(vec2(x*2.1+uT.z,y*2.6-t*.80))*.62+b9(vec2(x*5.2+uT.z*3.,y*5.6-t*1.45))*.38,a=m*smoothstep(.30,.74,f)*smoothstep(0.,.12,y)*smoothstep(1.,.28,y)*uT.w;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(1.,.975,.94,1.)).rgb,a);}'});const o=new T.Mesh(G,m);o.position.set(x,y,z);o.frustumCulled=false;o.renderOrder=6;o.userData.scenery=true;parent.add(o);return o}
 // La cuillère : un manche, un creux. Origine au bout du creux, le manche monte vers +y.
 const cuillere=M=>{M.ball(0,.018,0,.0165,.024,.0070,0xb98350,g9.bois,12,{shade:.25});M.strand([[0,.036,0],[0,.100,.004],[0,.175,0]],u=>.0062-.0014*sin(u*PI),0xb98350,g9.bois,6);M.ball(0,.178,0,.0072,.0090,.0062,0xa8703f,g9.bois,7)}
 // La nuit, dans l'embrasure : un ciel qui s'éclaircit au ras des toits, des étoiles, la lune, trois fenêtres encore allumées.
 const nuit=(P,r)=>{const M=new Mason(),L=1.02,H=2.72,rangs=[[0,0x2b4f8e],[.30,0x3c69ad],[.46,0x2c5296],[.72,0x17336e],[1,0x0c1c48]],q=M.n;for(const [v,c] of rangs)for(const x of [-L,L]){M.color(c);M.vert(x,v*H,0,0,0,1,0,0,0)}for(let i=0;i<rangs.length-1;i++){const a=q+i*2;M.idx.push(a,a+1,a+2,a+1,a+3,a+2)}
  const plat=(X,z,c)=>{const o=M.n;M.color(c);for(const [x,y] of X)M.vert(x,y,z,0,0,1,0,0,0);for(let i=1;i<X.length-1;i++)M.idx.push(o,o+i,o+i+1)},rond=(x,y,z,R9,c,n=20)=>plat(Array.from({length:n},(_,i)=>[x+R9*cos(i*tau/n),y+R9*sin(i*tau/n)]),z,c),h=dice(r.graine||29)
  rond(.30,2.02,.004,.205,0x34609f,28);rond(.30,2.02,.006,.150,0x6f98cc,28);rond(.30,2.02,.008,.108,0xfdf3d2,28);rond(.262,2.05,.010,.018,0xe6dcb6,9);rond(.336,1.985,.010,.013,0xe6dcb6,8)
  for(let i=0;i<34;i++){const x=h(-L,L),y=h(1.12,2.68),s=h(.0045,.0125);if(hypot(x-.30,y-2.02)<.24)continue;plat([[x-s,y],[x,y-s*.42],[x+s,y],[x,y+s*.42]],.012,0xf4f1dc);plat([[x-s*.42,y],[x,y-s],[x+s*.42,y],[x,y+s]],.013,0xfffbe8)}
  for(const [z,c,T9] of [[.016,0x1b356c,[[-1.02,.98],[-.80,1.20],[-.52,.92],[-.40,.92],[-.40,1.34],[-.34,1.42],[-.28,1.34],[-.28,.90],[.02,1.12],[.34,.86],[.62,1.10],[1.02,.88]]],[.022,0x0f2047,[[-1.02,.66],[-.70,.92],[-.36,.62],[-.10,.62],[.18,.88],[.44,.64],[.44,.80],[.52,.80],[.52,.66],[.80,.84],[1.02,.70]]]]){const o=M.n;M.color(c);for(const [x,y] of T9){M.vert(x,0,z,0,0,1,0,0,0);M.vert(x,y,z,0,0,1,0,0,0)}for(let i=0;i<T9.length-1;i++){const a=o+i*2;M.idx.push(a,a+2,a+1,a+1,a+2,a+3)}}
  for(const [x,y] of [[-.62,.56],[.22,.60],[.86,.52]])plat([[x-.036,y-.05],[x+.036,y-.05],[x+.036,y+.04],[x,y+.07],[x-.036,y+.04]],.026,0xffc464)
  const m=new T.Mesh(M.geometry(),D.encre??=new T.MeshBasicMaterial({vertexColors:true,fog:false}));P.add(m);return m}
 // ---- Mettre la table, tout rendre ------------------------------------------------------------------------------------------------------------------------------------------------------------
 const regler=(r,feu=null)=>interieur.regler({...r,foyer:feu||(r.foyer&&typeof r.foyer==='object'?r.foyer:null)}),garde=['x','z','h','turn','haut','fixe','assis','siege','pieds','action','T0','fin','absent','voile','but','cible','phaseBut','glisse','cause','couche','wave','sourire','prises'],vers=(q,x,z)=>[q.x-x,q.z-z] // un demi-tour : x et z changent de signe
 const mettre=(n,texte,fin)=>{
  const r=roomNow,k=foyerDe(n.id),famille=(foyers[k]?.gens||[]).map(personne).filter(m=>m&&m!==n&&m.jour?.dedans).slice(0,1),P=D.place(r,2+famille.length)||(famille.length?D.place(r,2):null);if(!P)return false
  const s=P.cote,autres=(famille.length&&D.place(r,2+famille.length)?famille:[]).map(m=>({n:m,lx:-s*PLACE.bout})),toiX=PLACE.toi*-s,hoteX=PLACE.hote*-s
  const g=group(town,P.x,0,P.z);g.rotation.y=PI;g.userData.scenery=true;const gens=[{n,lx:hoteX,lz:.02,cap:-.20*Math.sign(hoteX),bol:[hoteX*.88,PLACE.table+.13]},...autres.map(q=>({...q,lz:PLACE.table,cap:PI/2*Math.sign(q.lx)*.86,bol:[q.lx*.60,PLACE.table]}))]
  const c=foyers[k]?.c??({taverne:0xa03c33,boulangerie:0xd98a2c,apothicaire:0x2f7f6a})[k]??0x2f6f8f,M=metier9();mobilier(M,{c,s,autres,graine:n.id.length*31+7});for(const q of gens)M.at(q.bol[0],TABLE+.0045,q.bol[1],q.lx,()=>bol(M,.80))
  M.build(g);const B=metier9();bol(B,.94);const mien=group(g,toiX*.86,TABLE+.0045,PLACE.table+.13);B.build(mien);for(const q of [...gens.map(q=>q.bol),[toiX*.86,PLACE.table+.13]])fumet(g,q[0],TABLE+.085,q[1],.36,.58,q[0]*7,1);for(const q of gens){q.cuil=group(town);const K=metier9();cuillere(K);K.build(q.cuil,{cast:false})}
  // Ton heaume t'attend au bout du banc, tourné vers la table.
  let casque=null;if(a.outfit==='armure'&&a.head.children.length){const G9=group(g),inv=a.head.matrixWorld.clone().invert(),m1=new T.Matrix4();let bas=9;a.head.updateWorldMatrix(true,true);a.head.traverse(o=>{if(!o.isMesh||o===a.eyes||o.geometry===undefined)return;for(let q=o;q&&q!==a.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=!R.software;m.userData.bare=true;G9.add(m)});const h=a.worn?.heaume?.m?.geometry;if(h){h.boundingBox||h.computeBoundingBox();bas=max(-.85,h.boundingBox.min.y)}else bas=-.45;G9.position.set(Math.sign(toiX)*1.52,-bas*.96,.10);G9.rotation.set(0,-Math.sign(toiX)*.55,Math.sign(toiX)*.10,'YXZ');G9.scale.setScalar(.96);casque=G9}
  const ciel9=group(town,r.x,0,r.z0-.44),vue=r.porte?.vue;nuit(ciel9,r);if(vue)vue.visible=false
  const avant={gens:gens.map(q=>({n:q.n,o:Object.fromEntries(garde.map(k=>[k,q.n[k]]))})),moi:{x:a.x,z:a.z,h:a.h,anneau:a.shadow.children[2]?.visible},yaw,pitch,mood,dusk:lens.dusk,night:lens.night,lights:r.lights,lampes:[a,b].map(p=>p.accents.lamp.color.getHex()),porte:r.porte?.but,calme:a.calm}
  mood='nuit';lens.dusk=.9;lens.night=1;regler(r,{x:P.x-r.x-.015,y:TABLE+.10,z:P.z-r.z+.53,nx:0,nz:1,force:.16});r.lights=[[P.x-r.x-s*.50,2.15,P.z-r.z+2.25,10.5],[P.x-r.x,1.02,P.z-r.z+.74,.62,true]];a.accents.lamp.color.setHex(0xffeed8);b.accents.lamp.color.setHex(0xffdcb4);if(r.porte){r.porte.but=1.45;r.porte.ang=1.45}
  for(const q of gens){finit7(q.n);Object.assign(q.n,{absent:false,voile:1,haut:0,fixe:true,assis:true,siege:SIEGE,pieds:0,but:null,cible:null,phaseBut:null,glisse:null,cause:null,vx:0,vz:0,reel:0,action:'mange13',couche:null,wave:0,prises:[true,true],T0:q.n.T-3*Math.random()});if(q.n.jour)Object.assign(q.n.jour,{pose9:null,va:null});q.n.P.assis=1}
  D.on={n,gens,P,s,g,ciel9,mien,vue,r,avant,texte,fin,t:0,u:0,phase:'parle',toi:{lx:toiX,lz:.02},casque,cam:null};asseoirTous(true);if(a.shadow.children[2])a.shadow.children[2].visible=false;a.mine9='sourire'
  pastime={kind:'diner',label:'',step:suivre,oeil:regarder,key(q){if(q==='leave'){finir(false);return}if(D.on?.phase==='mange')repas9.passer();else if(speech)$('#talkRow')?.firstChild?.click?.()},end(){rendre()}};a.pose=mains;hudKey='';document.body?.classList.add('diner13');return true}
 const finit7=n=>{if(n.cause&&typeof finit==='function')finit(n.cause);n.cause=null}
 const rendre=()=>{const o=D.on;if(!o)return;D.on=null;if(meal.k)endMeal(false);a.siege=0;if(a.pose===mains)a.pose=null;if(pastime?.kind==='diner')pastime=null;hudKey='';document.body?.classList.remove('diner13')
  for(const q of o.gens){q.cuil.traverse(m=>m.geometry?.dispose());town.remove(q.cuil)}for(const {n,o:v} of o.avant.gens){Object.assign(n,v,{couche:null,wave:0});n.P.assis=v.assis?1:0;if(n.jour?.dedans){n.jour.pose9=null;n.jour.va=null;n.jour.dort=false;if(v.couche){n.action='repos';const p=toTown(o.avant.moi.x,o.avant.moi.z);n.x=p.x+.7;n.z=p.z+.9;n.jour.p??=[n.x-o.r.x,n.z-o.r.z,n.h,'repos'];n.jour.rang??=0}n.fin=4;if(n.jour.solide){n.jour.solide.x=n.x;n.jour.solide.z=n.z}}}
  if(o.casque)for(const m of [...o.casque.children])o.casque.remove(m);for(const g of [o.g,o.ciel9]){town.remove(g);g.traverse(m=>m.geometry?.dispose())}if(o.vue)o.vue.visible=true
  o.r.lights=o.avant.lights;mood=o.avant.mood;lens.dusk=o.avant.dusk;lens.night=o.avant.night;regler(o.r);[a,b].forEach((p,i)=>p.accents.lamp.color.setHex(o.avant.lampes[i]));if(o.r.porte){o.r.porte.but=0}
  const w=o.avant.moi;a.mine9=null;if(a.shadow.children[2])a.shadow.children[2].visible=w.anneau;a.x=w.x;a.z=w.z;a.h=w.h;yaw=o.avant.yaw;pitch=o.avant.pitch;here=toTown(a.x,a.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape?.reset?.();rangs.n=-1;repas9.volutes.vide()}
 // ---- Assis, chacun à sa place -----------------------------------------------------------------------------------------------------------------------------------------------------------------
 const asseoirTous=vite=>{const o=D.on,d=vite?9:1/60,[x,z]=vers(o.P,o.toi.lx,o.toi.lz),w=toWorld(x,z);a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here={x,z};a.floor=ground(x,z);a.siege=1;a.v=0;const cap=gateAngle+PI-.32*Math.sign(o.toi.lx)*(o.phase==='mange'?.35:1);a.h=vite?cap:a.h+angleDiff(cap,a.h)*min(1,d*5)
  for(const q of o.gens){const [X,Z]=vers(o.P,q.lx,q.lz),n=q.n;n.x=X;n.z=Z;n.h=PI+q.cap;n.turn=n.h;n.assis=true;n.siege=SIEGE;n.reel=0;if(n.jour?.solide){n.jour.solide.x=X;n.jour.solide.z=Z}}if(vite){rangs.n=-1;a.cape?.reset?.();for(const l of a.legs){l.px=null;l.swing=null}}}
 // Les tiens : la gauche au bord de la table, la droite près du bol ; un geste de temps en temps.
 const mains=(A,B)=>{const o=D.on;if(!o)return;const k=.5+.5*sin(t*.9),r9=max(0,sin(t*.63))**6;A.lerp(v3.set(-.27,.170+.006*k,-.47),.96);B.lerp(v3.set(.25,.172+.10*r9,-.49-.05*r9),.96)}
 // Manger : la cuillère puise, monte, se vide ; on souffle dessus une fois sur trois. Les objets du métier restent rangés.
 const tour=T9=>{const u=cadence(T9,3.3),monte=ease(clamp((u-.14)/.20))*(1-ease(clamp((u-.52)/.18)));return {u,monte,plonge:sin(PI*clamp(u/.16))*(1-monte),plein:u>.10&&u<.46}}
 metiers.mange13=(Q,n,T9)=>{const {u,monte,plonge}=tour(T9),b=u>.40&&u<.50;fixes?.(Q,0);mainG(Q,-.15,.72,-.30);mainD(Q,mix(.13,.13,monte),mix(.86-.05*plonge,1.06,monte),mix(-.36,-.30,monte));coudes(Q,1,-.35,.35);Q.odx=.2;Q.trx=mix(-.24,-.02,monte);Q.urx=mix(-.10,-.03,monte);Q.bouche=b?.55:u>=.50&&u<.80?.10+.12*abs(sin(T9*9)):.05;Q.clin=max(Q.clin,b?.5:0);Q.sourcil=.25+.35*monte;Q.try=.16*sin(T9*.5+n.graine)*(1-monte);Q.tientG=Q.tientD=0}
 const suivreCuilleres=()=>{for(const q of D.on.gens){const n=q.n,parle=n.auJoueur>0,T9=n.T-(n.T0||0),{monte,plonge,plein}=tour(T9),P=n.P,[bx,bz]=vers(D.on.P,...q.bol),bouche=toTownPoint(n,0,1.205+P.py,-.285),bas=[bx,TABLE+.082-.020*plonge,bz],k=parle?0:monte,X=[0,1,2].map(i=>mix(bas[i],bouche[i],k));if(k>0&&k<1)X[1]+=.05*sin(PI*k)
   const M9=parle?[bx+.10*cos(n.h),TABLE+.16,bz-.10*sin(n.h)]:toTownPoint(n,P.mdx,P.mdy+P.py+.03,P.mdz);q.cuil.position.set(...X);v1.set(M9[0]-X[0],M9[1]-X[1],M9[2]-X[2]).normalize();q.cuil.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}}
 const suivre=d=>{const o=D.on;if(!o)return;if(roomNow!==o.r){rendre();return}o.t+=d;o.u+=d;o.d=d;for(const q of o.gens)if(o.phase!=='parle'||q.n!==o.n)q.n.auJoueur=0;asseoirTous(false);suivreCuilleres()
  if(o.phase==='mange'){meal.time+=d;if(repas9.suivre(d)){endMeal(true);a.mine9='sourire';a.pose=mains;o.phase='fin';o.u=0;for(const q of o.gens){q.n.action='rire';q.n.sourire=2}}}
  else if(o.phase==='fin'&&o.u>1.5&&!o.sort){o.sort=true;finir(true)}}
 const finir=bien=>{const o=D.on;if(!o)return;hush();veil(()=>{rendre();a.cheerful=3;if(bien){const f=()=>o.fin?.(true);if(typeof setTimeout==='function')later(f,500);else f()}})}
 // ---- L'œil : de trois quarts, du côté de la porte, à hauteur d'épaule. Pendant qu'on parle, les visages restent au-dessus du parchemin ; au téléphone couché, à sa gauche ; debout, l'œil recule. ----
 const regarder=()=>{const o=D.on;if(!o||sheet)return false;const A9=camera.aspect||1.4,q=clamp((1.30-A9)/.80),large=clamp((A9-1.70)/.40),bout=o.gens.length>1?.35:0;o.m=(o.m||0)+((o.phase==='parle'?0:1)-(o.m||0))*min(1,(o.d||.016)*1.7);const m=ease(o.m),z=mix(3.05,2.86,m)+bout+2.30*q,x=o.s*(1.05+.10*sin(o.t*.11))*(1-.35*q),y=1.50+.35*q
  const cx=o.toi.lx*.26+(o.gens.length>1?-o.s*.16:0)-.62*large*(1-m),cy=mix(mix(1.20,1.12,large)-.70*q,mix(.98,1.04,large)-.40*q,m),[X,Z]=vers(o.P,x,-z),[U,W9]=vers(o.P,cx,-.10),e=toWorld(X,Z),c=toWorld(U,W9);camera.position.set(e.x,y,e.z);camera.lookAt(c.x,cy,c.z);return true}
 // Il regarde celui qui parle, et la table entre deux.
 if(typeof figure==='object'&&figure.cible){const avant=figure.cible;figure.cible=p=>{const o=p===a&&D.on;if(!o||repas9.k)return avant(p);const q=o.gens[floor(t/7)%3===2&&o.gens[1]?1:0].n,w=toWorld(q.x,q.z);return sin(t*.5)>.86?[a.x-sin(a.h)*.8,.8,a.z-cos(a.h)*.8]:[w.x,1.30,w.z]}}
 {const v0=vieDuJour;vieDuJour=function(n,d){return D.on?.gens.some(q=>q.n===n)?true:v0(n,d)}}
 // ---- Le dîner : on passe à table, on parle, on mange, on se relève ----------------------------------------------------------------------------------------------------------------------------------------
 D.diner=(n,texte,fin)=>{if(R.software||!layered||!roomNow||roomNow.dehors||D.on||pastime||typeof repas9!=='object'||!D.place(roomNow,2))return false;hush();if(typeof clearInput==='function')clearInput()
  veil(()=>{if(mettre(n,texte,fin))later(D.parler,720);else C.scene(n,texte,()=>fin(false))});return true}
 // Le rideau s'est rouvert : il parle. Quand il a fini, on mange, chacun son bol.
 D.parler=()=>{const o=D.on;if(!o||o.phase!=='parle'||speech)return;C.scene(o.n,o.texte,()=>{if(D.on!==o)return;o.phase='mange';o.u=0;const e=toWorld(...vers(o.P,o.s*1.02,-3)),y=atan2(e.x-a.x,e.z-a.z);Object.assign(meal,{k:'soupe',time:0,bites:0,turn:a.h,oeil:angleDiff(y,a.h+PI)});a.mine9=null;repas9.servir('soupe')
   {const E=repas9.E,q=a.body.worldToLocal(o.mien.getWorldPosition(v4).add(v3.set(0,.062,0)));E.fx.x=q.x;E.fy.x=q.y;E.fz.x=q.z;E.fs.x=.95} // son bol part de la table, pas de la besace
   o.mien.visible=false;a.pose=dinePose;pastime.label='Passer';hudKey=''},{mot:'On mange'})}
 listeners.push(name=>{if((name==='round'||name==='town')&&D.on)rendre()})
 C.tablee=D.diner
}
//@@ potager.js
'use strict'
// Le potager. Quatre carrés de terre sur le pré, contre la clôture de la grève, et dans la cour chaque « Carré potager » que l'on a posé : on sème, on arrose, on va se battre, on revient, ça a poussé.
// Le temps qui passe fait pousser, jeu fermé compris ; un duel aussi ; un peu d'eau double tout. Rien ne fane, rien ne meurt, rien n'attend au point de se gâter : ce qui est mûr reste mûr.
// Ce que l'on cueille va dans un panier à part de la besace : on l'offre (amitie.js), on le cuisine (fourneaux.js), on le rend dans une lettre. Rien de tout cela ne sert en duel.
//   potager12.etat           {l:{lit:{k:plante, p:minutes gagnées, e:minutes d'eau, t:dernier regard, b:dernier mot}}, r:le panier, c:tout ce que l'on a cueilli, n:récoltes, q:dernier lit de la cour}
//   potager12.agir(lit)      semer, arroser, cueillir ou regarder, selon ce que le lit demande          potager12.graines()    ce que l'on a le droit de semer
//   potager12.prendre(k,n)   retire du panier ; faux s'il n'y en a pas assez                            potager12.ou(étape)    le lit qui convient à l'étape d'une lettre
// Les formes, âge par âge, sont dans pousses.js.
const carres12=[[18.32,35.20,.257],[20.12,34.72,.257],[21.62,34.14,.503],[23.36,33.18,.503]]
const potager12={etat:null,lits:[],verse:null,ici:null,DUEL:6,EAU:14}
{
 const P=potager12,C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,{DUEL,EAU}=P,NIV=14,maintenant=()=>Date.now(),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a,vrai=(v,d)=>Number.isFinite(+v)?+v:d
 // ---- Ce que l'on garde --------------------------------------------------------------------------------------------------
 const neuf=()=>({v:1,l:{},r:{},c:{},n:0,q:0,a:0})
 P.lire=s=>{const o=neuf(),objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};s=objet(s)
  for(const [id,l] of Object.entries(objet(s.l))){const q=plantes12[l?.k];if(!/^[pc]\d{1,3}$/.test(id)||!q)continue;o.l[id]={k:l.k,p:clamp(vrai(l.p,0),0,q.besoin),e:clamp(vrai(l.e,0),0,EAU),t:vrai(l.t,maintenant()),b:entier(l.b,0,9)}}
  for(const [z,m] of [['r',99],['c',9999]])for(const [k,n] of Object.entries(objet(s[z])))if(plantes12[k]&&entier(n,0,m))o[z][k]=entier(n,0,m);o.n=entier(s.n,0,99999);o.q=entier(s.q,0,999);o.a=entier(s.a,0,1);return o}
 P.etat=P.lire(keep.get('potager',null));partie.volet('potager',v=>{P.etat=P.lire(v);P.refaire()},()=>P.etat);const garder=P.garder=()=>keep.set('potager',P.etat)
 // ---- Le temps. Une minute compte pour une, deux quand la terre est mouillée ; la toute première récolte va quatre fois plus vite. ----------------------
 const pas12=()=>P.etat.n?1:4,pousser=(l,T9)=>{const b=plantes12[l.k].besoin,dt=clamp((T9-l.t)/60000,0,1e6);l.t=T9;const w=min(l.e,dt);l.e=max(0,l.e-dt);if(l.p<b)l.p=min(b,l.p+(dt+w)*pas12())}
 P.tic=(T9=maintenant())=>{for(const l of Object.values(P.etat.l))pousser(l,T9)};P.age=l=>l?clamp(l.p/plantes12[l.k].besoin):0;P.mur=l=>!!l&&l.p>=plantes12[l.k].besoin
 P.duel=()=>{P.tic();let n=0;for(const l of Object.values(P.etat.l))if(!P.mur(l)){l.p=min(plantes12[l.k].besoin,l.p+DUEL*(l.e>0?1.5:1)*(P.etat.n?1:2));n++}if(n)garder();return n}
 if(typeof futaie==='object')futaie.large=()=>!roomNow&&P.tous().some(b=>hypot(here.x-b.x,here.z-b.z)<3.4)?6:0 // devant un carré, aucun arbre ne passe entre l'œil et ce que l'on fait
 listeners.push((name,e)=>{if(name==='end'&&!e?.essai)P.duel();else if(name==='town'){if(e.open){P.tic();ordonner(true)}else reposer()}else if(name==='salute')saluee();else if(name==='courrier'&&e.id==='sansnom'&&e.finie)empoter()})
 // Colas a parlé : la fleur quitte le carré pour son pot, et le carré est de nouveau libre.
 const empoter=()=>{for(const [id,l] of Object.entries(P.etat.l))if(l.k==='mystere')delete P.etat.l[id];for(let i=tetes.length-1;i>=0;i--){jeter(tetes[i].g);tetes.splice(i,1)}garder();ordonner()}
 // ---- Les graines que l'on a : chacune arrive avec la lettre de quelqu'un, et le sachet ne se vide jamais. ---------------------------------------------------
 const source12={carotte:'graines',chou:'graines',courge:'arrosoir',fraise:'fraises',lavande:'herbier',tournesol:'soleils',citrouille:'geante',mystere:'sansnom'},indices12={fraise:'Deux chevaliers en ont plein les poches',courge:'La porteuse d’eau garde un sachet',lavande:'La fleuriste en rêve. De loin',tournesol:'On en grave sur les brioches',citrouille:'Colas la garde pour plus tard'}
 P.connue=k=>k==='mystere'?C.lue('sansnom')&&!C.etat.d.includes('fleur_bonjour'):!!P.etat.a||C.lue(source12[k]);P.graines=()=>Object.keys(plantes12).filter(P.connue)
 // ---- Le panier -------------------------------------------------------------------------------------------------------------------------------------------------
 P.combien=k=>P.etat.r[k]||0;P.prendre=(k,n=1)=>{if(P.combien(k)<n)return false;P.etat.r[k]-=n;if(!P.etat.r[k])delete P.etat.r[k];garder();return true}
 P.ranger=(k,n)=>{P.etat.r[k]=min(99,P.combien(k)+n);P.etat.c[k]=(P.etat.c[k]||0)+n;P.etat.n++;garder()}
 const compte=P.compte=(k,n)=>n>1?n+' '+plantes12[k].des:plantes12[k].un;P.contenu=()=>Object.keys(plantes12).filter(P.combien).map(k=>compte(k,P.combien(k)))
 // ---- Les lits --------------------------------------------------------------------------------------------------------------------------------------------------
 const fabrique=(id,x,z,h,w,d,y,site,o)=>({id,x,z,h,w,d,y,site,o,get l(){return P.etat.l[id]||null}}),duPre=carres12.map(([x,z,h],i)=>fabrique('p'+i,x,z,h,1.36,1.36,ground(x,z)+.17,'pre')),deCour=[];P.lits=duPre;const tous=()=>[...duPre,...deCour]
 P.tous=tous;const art=k=>({carotte:'les carottes',fraise:'les fraises',lavande:'la lavande',chou:'les choux',tournesol:'les tournesols',courge:'les courges',citrouille:'la citrouille',mystere:'la fleur'})[k]
 P.action=b=>{const l=b.l;if(P.verse)return 'Poser l’arrosoir';if(!l)return P.graines().length?'Semer':'Lire l’écriteau';if(P.mur(l))return l.k==='mystere'?'Dire bonjour':'Cueillir '+art(l.k);return l.e<=0?'Arroser':'Regarder pousser'}
 P.agir=b=>{if(pastime||speech)return;if(a.ride)dismount(a);P.tic();if(P.verse){reposer();return}const l=b.l;if(!l){P.graines().length?P.ouvrir(b):ecriteau();return}if(P.mur(l)){l.k==='mystere'?bonjour(b):cueillir(b);return}if(l.e<=0)arroser();else regarder(b)}
 const ecriteau=()=>speak('Un écriteau','« Terre à prendre. Sérieux, s’abstenir. Rigolos, bienvenue. » C’est signé Colas. Il y a aussi un pouce, en terre.',[['Ça m’intéresse',()=>{hush();if(!C.dort()&&!C.etat.l.graines&&plis12.graines&&C.lue('boite'))C.envoyer('graines');else say(C.dort()?'Quand tu auras ta maison, Colas saura où t’écrire':'Colas t’écrira. Il cherche encore son crayon',3)}],['Bonne journée, le pouce',hush]])
 // Sur le pré, on répond devant le carré, du côté du chemin : derrière, c'est la clôture ; et le chevalier fait le dernier pas tout seul (jouer).
 const seuil=b=>b.site==='pre'?{x:b.x-.95*sin(b.h),z:b.z-.95*cos(b.h),reach:1.25}:{x:b.x,z:b.z,reach:1.62}
 // Le dernier carré a aussi un flanc libre, du côté de la paille.
 const flanc=b=>({x:b.x+.95*cos(b.h),z:b.z-.95*sin(b.h),reach:.95})
 const porteLit=(b,dedans,q=seuil(b))=>({id:'lit12_'+b.id,facing:0,reach:q.reach,inside:dedans||'pre',lit12:true,get x(){return partie.courante==='visite'&&dedans?-9999:q.x},z:q.z,get sol(){},set sol(v){},get name(){return P.action(b)},open(){P.agir(b)}})
 for(const b of duPre){doors.push(porteLit(b,false));meuble(b.x,b.z,1.52,1.52,b.h)}doors.push(porteLit(duPre.at(-1),false,flanc(duPre.at(-1))))
 // Sur le plan de la ville, un seul lieu pour les quatre carrés (inside : hors du plan), sur l'herbe devant eux. Rien à y ouvrir : on y arrive.
 doors.push({id:'potager12',name:'Le potager',x:20,z:32.3,facing:PI,reach:.01,lit12:true,get sol(){},set sol(v){},open(){}})
 // Dans la cour, un lit suit son meuble : le numéro est écrit sur le meuble, et ce qui y pousse l'attend si on le range.
 const numero=o=>{const pris=new Set(nidTous().flat().map(q=>q.c12).filter(Boolean));if(!o.c12){let n=1;while(pris.has(n))n++;o.c12=n;P.etat.q=max(P.etat.q,n)}return 'c'+o.c12}
 const recenser=()=>{for(let i=doors.length-1;i>=0;i--)if(doors[i].lit12&&doors[i].inside===true)doors.splice(i,1);deCour.length=0;for(let i=tetes.length-1;i>=0;i--)if(tetes[i].b.site!=='pre'){jeter(tetes[i].g);tetes.splice(i,1)}if(partie.courante==='visite'||!nidR||!layered)return;for(const o of nidP())if(o.k==='potager'){const b=fabrique(numero(o),nidR.x+o.x,nidR.z+o.z,o.h,1.70,1.06,.262,nidR.k,o);deCour.push(b);doors.push(porteLit(b,true))}coin12=null}
 {const avant=nidAncres;nidAncres=()=>{avant?.();recenser()}}
 // Au magasin et chez un ami, le carré se montre plein ; chez soi, ce n'est que son cadre : la terre et les plantes viennent d'ici.
 let photo12=0;{const avant=stagePhoto;stagePhoto=(k,id)=>{photo12++;try{return avant(k,id)}finally{photo12--}}}
 if(furnishings.potager){const plein=furnishings.potager.make;furnishings.potager.make=M=>{if(photo12||!layered||partie.courante==='visite')return plein(M);for(const z of [-.58,.58])for(let j=0;j<2;j++)M.box(0,.10+j*.15,z,1.82,.14,.055,[0x8a5a34,0xb98350][j],3);for(const x of [-.90,.90])for(let j=0;j<2;j++)M.box(x,.10+j*.15,0,.055,.14,1.14,[0xb98350,0x8a5a34][j],3);for(const x of [-.90,.90])for(const z of [-.58,.58])M.box(x,.20,z,.09,.42,.09,0x5a3420,3)};nidGoods.potager.vivant='potager12'}
 const cleDe=l=>l?l.k+floor(P.age(l)*NIV)+(l.e>0?'e':''):'-',jeter=g=>{g.parent?.remove(g);g.traverse(o=>o.geometry?.dispose())},grainesDe=id=>{let n=7;for(const c of id)n=n*31+c.charCodeAt(0)&1023;return n+1}
 vivants29.potager12=g=>{const o=g.userData.nid;if(!o||partie.courante==='visite')return null;const id=numero(o);let vu='',G=null,b0=null;return ()=>{const l=P.etat.l[id]||null,cle=cleDe(l);if(cle!==vu){vu=cle;if(G)jeter(G);G=group(g,0,0,0);G.userData.scenery=true;const M=new Mason(),F=planter12(M,l?.k,P.age(l),1.70,1.06,{y:.262,graine:grainesDe(id),mouille:l?.e>0?1:0,sansTete:true});if(l)etiquette12(M,-.74,.27,-.47,0,l.k);M.build(G);b0=deCour.find(b=>b.id===id);if(b0){const c=cos(o.h),s=sin(o.h);b0.F=F.map(([x,y,z])=>[b0.x+x*c+z*s,y,b0.z-x*s+z*c]);tete12(b0)}}}}
 // Sur le pré, les quatre carrés ne font qu'un dessin, refait quand l'un d'eux a grandi.
 let pre12=null,vuPre='';const ordonner=(force=false)=>{if(!builtTown||!layered)return;const cle=duPre.map(b=>cleDe(b.l)).join('|');if(cle===vuPre&&!force||cle===vuPre&&pre12)return;vuPre=cle;if(pre12)jeter(pre12);pre12=group(town,0,0,0);pre12.userData.q='rue';const M=new Mason();for(const b of duPre)M.at(b.x,b.y,b.z,b.h,()=>{const l=b.l;b.F=planter12(M,l?.k,P.age(l),b.w,b.d,{graine:grainesDe(b.id),mouille:l?.e>0?1:0,sansTete:true});if(l)etiquette12(M,-.58,.0,-.60,0,l.k)});M.build(pre12);for(const b of duPre)tete12(b)}
 P.refaire=()=>{vuPre='';ordonner(true);if(roomNow&&nidR===roomNow)nidBuild()};P.ordonner=ordonner
 // ---- Autour des carrés du pré : l'osier tressé, le tonneau d'eau, l'épouvantail au vieux heaume, un bout de clôture bleue, et la paille où dort le compagnon. ----
 const paille12={x:25.20,z:32.15}
 const plessis=(M,w,d,h=.27,creux=()=>0)=>{const r=dice(w*31+7),tons=[0x8a6238,0xa07a48,0x74502c],Q=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];Q.forEach(([x0,z0],k)=>{const [x1,z1]=Q[(k+1)%4],n=6,nx=(z1-z0)/w,nz=-(x1-x0)/w;for(let i=0;i<n;i++){const u=i/n;M.cyl(mix(x0,x1,u),h/2-.05,mix(z0,z1,u),.019,.014,h+.18+r(-.02,.03),tons[i%3],3,5)}
   for(let j=-Math.ceil(max(creux(x0,z0),creux(x1,z1),0)/.062);j<4;j++)M.strand(Array.from({length:n*2+1},(_,i)=>{const s=i%2?0:(i/2+j)%2?1:-1;return [mix(x0,x1,i/n/2)+nx*s*.024,.005+j*.062+r(-.006,.006),mix(z0,z1,i/n/2)+nz*s*.024]}),()=>.021,tons[(j+k+9)%3],3,4)})}
 const decor12=M=>{for(const b of duPre)M.at(b.x,b.y-.17,b.z,b.h,()=>{M.box(0,.02,0,1.46,.16,1.46,0x4a3222,12,{skip:'u'});const c=cos(b.h),s=sin(b.h),y0=ground(b.x,b.z);plessis(M,1.52,1.52,.27,(x,z)=>y0-ground(b.x+x*c+z*s,b.z-x*s+z*c)-.01)})
  const la=(x,z,h,fn,o)=>M.at(x,ground(x,z),z,h,fn,o)
  la(16.92,35.98,.2,()=>{craft.barrelOuvert?craft.barrelOuvert(M,.92):craft.barrel(M,0,0,.92,0);M.disc(0,.74,0,.27,0x3f7f96,0,18);M.lathe(.06,.745,.04,[[.05,0],[.06,.003]],0x9fd0dc,0,14)});M.at(17.42,ground(17.42,35.55)+.30,35.55,-.6,()=>arrosoir12(M))
  la(21.02,35.16,.40,()=>{furnishings.epouvantail?.make(M)})
  // Le heaume qu'il porte a servi. Une plume de Gustave y est restée.
  la(16.18,35.05,-1.32,()=>{for(let i=0;i<5;i++){const x=-.72+i*.36,t9=i===3?.13:.02*sin(i*2);M.at(x,0,0,0,()=>{M.box(0,.40,0,.13,.90,.035,0x3f7fc0,11,{fade:.72});M.sheet([[-.065,.85,-.0175],[.065,.85,-.0175],[0,.93,-.0175]].reverse(),0x3f7fc0,11,{single:true});M.sheet([[-.065,.85,.0175],[.065,.85,.0175],[0,.93,.0175]],0x3f7fc0,11,{single:true})},{rz:t9})}for(const y of [.26,.62])M.box(-.02,y,.030,1.72,.07,.030,0x35699f,3)})
  la(17.55,34.02,.35,()=>{M.box(0,.52,0,.075,1.14,.075,0x7a5236,3,{fade:.7});M.box(0,.98,-.05,.62,.40,.035,0x8a5a34,11);M.box(0,.98,-.072,.54,.32,.010,0xf0dfb4,11);M.at(-.12,.975,-.085,0,()=>enseigne12.carotte(M),{s:4.4,rz:.5});M.at(.12,.985,-.085,0,()=>enseigne12.chou(M),{s:4.2})})
  // La natte suit la pente du pré : un cordon de paille roulé en colimaçon, un bourrelet au bord où poser le menton, et des brins qui s'échappent. Le bord plonge d'un coup dans l'herbe : à fleur de sol, il scintillerait de loin.
  {const {x,z}=paille12;la(x,z,0,()=>{const r=dice(77),T9=[0xd9b45c,0xe4c472,0xcda44c,0xdcba66];M.lathe(0,0,0,[[.625,-.06],[.60,.026],[.50,.040],[0,.034]],0xb98d3c,9,26)
   for(let k=0;k<7;k++){const R9=.575-k*.082,n=max(10,26-k*2),h0=k*1.1,h9=k?.040:.050;M.strand(Array.from({length:n+1},(_,i)=>{const h=h0+i/n*tau,q=R9+.0045*sin(h*7+k*2);return [q*sin(h),h9+.004*sin(h*5+k),q*cos(h)]}),()=>k?.0385:.047,T9[k%4],9,k?5:7,{flat:1})}M.lathe(0,.052,0,[[.050,0],[.030,.018],[0,.022]],T9[1],9,10)
   for(let k=0;k<7;k++){const R9=.575-k*.082,n=Math.round(R9*34);for(let i=0;i<n;i++){const h=i/n*tau+k*.3,c=cos(h),s=sin(h),t9=.030*(k?1:1.2),y=k?.0785:.0965;M.strand([[(R9-t9)*s-.016*c,y-.012,(R9-t9)*c+.016*s],[R9*s,y,R9*c],[(R9+t9)*s+.016*c,y-.012,(R9+t9)*c-.016*s]],()=>.0042,0x9a7430,9,3,{flat:.7})}}
   for(let i=0;i<26;i++){const h=r(tau),q=r(.44,.63),k=h+r(-.9,.9),l=r(.09,.19),y=q>.53?.095:.080;M.strand([[sin(h)*q,y,cos(h)*q],[sin(h)*q+sin(k)*l*.6,y+r(.010,.040),cos(h)*q+cos(k)*l*.6],[sin(h)*q+sin(k)*l,q+l>.62?r(.03,.07):y+.004,cos(h)*q+cos(k)*l]],()=>.0048,i%3?0xf0d488:0xc79a48,9,3)}},{rx:-atan2(ground(x,z+.5)-ground(x,z-.5),1),rz:atan2(ground(x+.5,z)-ground(x-.5,z),1)})}
  for(const [x,z,q] of [[17.35,34.55,.15],[19.25,35.9,.17],[22.65,34.95,.16],[24.55,33.4,.15],[21.35,33.2,.12]])futaie.touffe(M,x,ground(x,z)+.04,z,q,{graine:floor(x*37),n:6,nf:4,fleurs:x>22?[0xf6c244]:[0xffffff],c:0x6f9f45})}
 {const q=quarter;quarter='rue';chantier(M=>decor12(M));post(16.92,35.98,.30);post(21.02,35.16,.22);meuble(16.18,35.05,1.74,.16,-1.32);post(17.55,34.02,.10);quarter=q}
 // ---- Les gestes. Un petit film du corps (apparat.js) ; « Passer » mène à la fin sans rien perdre. --------------------------------------------------------------------
 const outils=apparat.outils,vG=V(),vD=V(),v12=V(),bas12={rx:-.70,bas:.30,tx:.14,py:-.03}
 const F12={semer:outils.film([0,{w:0}],[.34,{c:{rx:-.52,bas:.20,tx:.16},a:[-.40,.12,-.44],b:[.06,-.12,-.80]}],[.72,{b:[.44,-.10,-.76]}],[1.06,{b:[-.06,-.12,-.80]}],[1.40,{b:[.40,-.08,-.78]}],[1.90,{w:0,c:{rx:0,bas:0,tx:0}}]),
  cueillir:outils.film([0,{w:0}],[.40,{c:bas12,a:[-.17,-.10,-.84],b:[.17,-.10,-.84]}],[.56,{c:{rx:-.60,py:.02}}],[.70,{c:{rx:-.74,py:-.05}}],[.92,{v:1,c:{rx:-.20,bas:.08,tx:0,py:.02},a:[-.20,.30,-.66],b:[.20,.30,-.66]}],[1.24,{c:{rx:.08,bas:0,tx:-.14,py:.03,rz:.05},a:[-.47,.04,-.12],b:[.57,1.00,-.26]}],[1.62,{b:[.57,1.06,-.26]}],[2.05,{c:{rx:.06,tx:-.12},b:[.57,1.00,-.26]}],[2.50,{w:0,c:{rx:0,tx:0,py:0,rz:0}}]),
  soulever:outils.film([0,{w:0}],[.45,{c:{...bas12,rx:-.80},a:[-.46,-.12,-.80],b:[.46,-.12,-.80]}],[.80,{c:{rx:-.66,py:.03}}],[1.05,{c:{rx:-.84,py:-.06}}],[1.45,{c:{rx:-.60,py:.04}}],[1.70,{c:{rx:-.86,py:-.07}}],[2.25,{c:{rx:-.10,bas:.16,tx:-.10,py:-.02},a:[-.44,.62,-.52],b:[.44,.62,-.52]}],[2.65,{c:{rx:.13,bas:.06,tx:-.12},a:[-.52,1.06,-.10],b:[.52,1.06,-.10]}],[3.75,{c:{rx:.13}}],[4.05,{v:1,c:{rx:-.60,bas:.26,tx:.1},a:[-.46,.10,-.80],b:[.46,.10,-.80]}],[4.70,{w:0,c:{rx:0,bas:0,tx:0,py:0}}])}
 const ecrans=b=>b.site!=='pre'?[]:[[21.02,35.16,.62],[21.2,35.9,.5],[27,35,.5],[15.6,29.8,.5],[17.55,34.02,.42],...duPre.filter(q=>q!==b&&q.l?.k==='tournesol'&&P.age(q.l)>.45).map(q=>[q.x,q.z,.85])],degage12=(b,h1)=>{const L=ecrans(b),de=toTown(a.x,a.z),note=o=>{const c=h1+PI+o,p=toTown(a.x+sin(c)*4.6,a.z+cos(c)*4.6),dx=p.x-de.x,dz=p.z-de.z,n=dx*dx+dz*dz;return abs(o)*.35+.12*abs(angleDiff(c,yaw))+L.reduce((s,[x,z,r])=>{const u=clamp(((x-de.x)*dx+(z-de.z)*dz)/n,.12,1),e=hypot(x-de.x-dx*u,z-de.z-dz*u);return s+4*max(0,r+.30-e)},0)};return h1+PI+[-.68,.68,-.38,.38,-1.05,1.05,-1.4,1.4].sort((p,q)=>note(p)-note(q))[0]}
 const jouer=(film9,T9,b,{marques=[],suivre=null,face=false,fin=null}={})=>{clearInput();const w=toWorld(b.x,b.z),h1=atan2(a.x-w.x,a.z-w.z),c=degage12(b,h1);let x=0,i=0,fait=false,reste=b.site==='pre'?max(0,hypot(a.x-w.x,a.z-w.z)-1.30):0
  const finir=()=>{if(fait)return;fait=true;while(i<marques.length)marques[i++][1]();a.pose=a.point=a.mise9=null;lacher();if(pastime?.kind==='jardin')pastime=null;hudKey='';fin?.()}
  pastime={kind:'jardin',label:'Passer',shot:face?{yaw:c,zoom:5.0,pitch:.17,x:0,z:0,y:.12,k:3.4}:{yaw,zoom:5.4,pitch:max(pitch,.24),x:0,z:0,y:-.10,k:3.2},step(d){x+=d;if(reste>0){const v=min(reste,d*1.9);reste-=v;a.x-=sin(h1)*v;a.z-=cos(h1)*v}a.h+=angleDiff(h1,a.h)*min(1,d*8);outils.poser(a,film9,x);suivre?.(x,d);while(i<marques.length&&x>=marques[i][0])marques[i++][1]();el('#leavePlay',o=>o.hidden=true);if(x>=T9)finir()},key(k){if(k==='act'||k==='leave')finir()},end(){finir()}};hudKey=''}
 // Ce que l'on tient : entre les deux mains, ou posé dessus.
 let prise=null;const lacher=()=>{if(prise){jeter(prise.g);prise=null}},tenir=(fn,dy=0,s=1)=>{lacher();const g=group(world),M=new Mason();fn(M);M.build(g);g.scale.setScalar(s);prise={g,dy};suivreMains()},suivreMains=(x=0,d=0,une=false)=>{if(!prise)return;a.root.updateMatrixWorld(true);a.hands[0].hand.getWorldPosition(vG);a.hands[1].hand.getWorldPosition(vD);const k=une?.5+.5*ease((x-.94)/.26):.5;prise.g.position.set(mix(vG.x,vD.x,k),mix(vG.y,vD.y,k)+prise.dy,mix(vG.z,vD.z,k));prise.g.rotation.set(0,a.h+PI,0)}
 // ---- Les gouttes et les graines : une seule petite troupe, qui tombe. -------------------------------------------------------------------------------------------------
 const gouttes=(()=>{const N9=56,o=new T.Object3D(),K=new T.Color();let m=null,L=[];return {jeter(p,v,sol,c,s=1){if(R.software)return;if(!m){const g=new T.OctahedronGeometry(.011,0);g.scale(1,1.9,1);m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffffff}),N9);m.frustumCulled=false;m.count=0;for(let i=0;i<N9;i++)m.setColorAt(i,K.setHex(c));world.add(m)}if(L.length>=N9)L.shift();L.push({p:[...p],v:[...v],sol,c,s})},
   pas(d){if(!m||!L.length&&!m.count)return;L=L.filter(q=>q.p[1]>q.sol);L.forEach((q,i)=>{q.v[1]-=9.8*d;for(let k=0;k<3;k++)q.p[k]+=q.v[k]*d;o.position.set(...q.p);o.scale.setScalar(q.s);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,K.setHex(q.c))});m.count=L.length;m.visible=L.length>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}})()
 const hasard=(q=1)=>(rand()-.5)*2*q
 // ---- Semer -------------------------------------------------------------------------------------------------------------------------------------------------------------------
 P.ouvrir=b=>{P.ici=b;P.choisie=null;openSheet({id:'graines12',name:'Que semer ?',who:'Colas, maraîcher',tabs:['graines'],say:'Choisis avec le ventre. C’est lui qui attendra.',facing:angleDiff(a.h,gateAngle)})}
 const vignette=k=>R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',plantes12[k].nom[0]):still('plante12',k)
 panes.graines=(body,cta)=>{const G=P.graines(),L=Object.keys(plantes12).filter(k=>k!=='mystere'||P.connue(k));if(!G.includes(P.choisie))P.choisie=G[0];body.className='grid';body.replaceChildren(...L.map(k=>{const ok=G.includes(k),q=plantes12[k],b=make('button','ware graine12'+(k===P.choisie?' on':'')+(ok?'':' vide12'));b.type='button';b.setAttribute('aria-pressed',String(k===P.choisie));b.append(ok?vignette(k):make('i','mystere12','?'),make('span','',ok?q.nom:'Pas encore'),make('small','',ok?q.duree:indices12[k]||''));b.onclick=()=>{if(!ok){foley(400,300,.06,.05);return}P.choisie=k;foley(1300,700,.1,.08);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b}))
  const k=P.choisie,q=plantes12[k],P9=P.contenu();$('#sheetNote').textContent=q?'« '+q.mot+' »'+(P9.length?' Dans ton panier : '+P9.join(', ')+'.':''):'';cta.hidden=!q;cta.disabled=!q;cta.textContent=q?'Semer'+(q.seule?' la graine':' '+q.nom.replace(/^De la /,'de la ').replace(/^Des /,'des ')):'';cta.onclick=()=>{const b=P.ici;closeSheet();P.semer(b,k)}}
 P.planter=(b,k)=>{if(b.l||!P.connue(k))return false;P.etat.l[b.id]={k,p:0,e:0,t:maintenant(),b:0};garder();ordonner();C.noter?.('seme',k);signal('potager',{seme:k});return true}
 P.semer=(b,k)=>{if(!b||b.l||!P.connue(k))return;const grain12=()=>{a.root.updateMatrixWorld(true);a.hands[1].hand.getWorldPosition(vD);const y=(b.site==='pre'?level(a.x,a.z):a.floor)+.2;for(let i=0;i<5;i++)gouttes.jeter([vD.x+hasard(.04),vD.y-.04,vD.z+hasard(.04)],[-sin(a.h)*.5+hasard(.4),-.2,-cos(a.h)*.5+hasard(.4)],y,k==='mystere'?0x9fe0ff:0xd8b070,.7);foley(2200,1500,.05,.04)}
  jouer(F12.semer,1.9,b,{face:true,marques:[[.42,grain12],[.60,grain12],[.86,grain12],[1.12,grain12],[1.30,grain12],[1.42,()=>{P.planter(b,k);foley(240,130,.16,.12)}]],fin:()=>say(P.etat.n?'C’est semé. Un peu d’eau, et laisse faire':'C’est semé. Un peu d’eau, un duel ou deux, et reviens voir',3.2)})}
 // ---- Arroser : on prend l'arrosoir en main, on marche, et l'eau coule d'elle-même devant chaque carré qui a soif. ------------------------------------------------------------------
 let outil=null;const soif=()=>tous().filter(b=>b.l&&!P.mur(b.l)&&b.l.e<=0&&(b.site==='pre')===!roomNow)
 const poseEau=(A9,B9)=>{const k=P.verse?.k||0;B9.lerp(v12.set(.30,.12+.12*k,-.56),.94);A9.lerp(vG.set(-.13,.08+.10*k,-.50),.30+.55*k)}
 const arroser=P.arroser=()=>{if(P.verse||!soif().length)return;if(!outil){outil=group(world);outil.rotation.order='YXZ';const M=new Mason();arrosoir12(M);M.build(outil)}outil.visible=true;P.verse={k:0,t:0,rien:0,b:null,q:0};a.pose=poseEau;foley(700,420,.10,.12);tone(520,390,.10,'triangle',.05);say(soif().length>1?'Passe devant chaque carré : l’eau coule toute seule':'Approche-toi : l’eau coule toute seule',2.8)}
 const reposer=()=>{if(!P.verse)return;P.verse=null;if(outil)outil.visible=false;if(a.pose===poseEau)a.pose=null;hudKey='';foley(420,240,.10,.12)}
 P.mouiller=b=>{const l=b.l;if(!l)return;l.e=EAU;l.t=maintenant();garder();ordonner();C.noter?.('arrose',l.k);signal('potager',{arrose:l.k});tone(784,1046,.14,'triangle',.05)}
 const verser=d=>{const q=P.verse;if(!q)return;if(sheet||speech||pastime||a.ride||veiled||!a.root.visible){reposer();return}if(a.pose!==poseEau)a.pose=poseEau;q.t+=d;const S=soif(),b=S.map(b=>[hypot(here.x-b.x,here.z-b.z),b]).sort((x,y)=>x[0]-y[0])[0],la=b&&b[0]<1.75?b[1]:null
  if(!S.length||b[0]>10){if((q.rien+=d)>.7){const n=q.q;reposer();if(n)say(n>1?'Ils boivent tous en même temps. On les entend':'Ça boit',2.4)}}else q.rien=0
  q.k+=((la?1:0)-q.k)*min(1,d*7);if(la){if(q.b!==la){q.b=la;q.u=0}q.u+=d*(q.k>.7?1:.2);const w=toWorld(la.x,la.z);if(hypot(a.x-a.prevX,a.z-a.prevZ)<.012)a.h+=angleDiff(atan2(a.x-w.x,a.z-w.z),a.h)*min(1,d*6);if(q.u>1.05){P.mouiller(la);q.q++;q.b=null}}else q.b=null
  a.root.updateMatrixWorld(true);a.hands[1].hand.getWorldPosition(vD);outil.position.copy(vD);outil.rotation.set(-(.06+.66*q.k),a.h,0);if(q.k>.55&&la){outil.updateMatrixWorld(true);const sol=a.floor+(la.site==='pre'?.12:.26);for(let i=0;i<2;i++){v12.set(hasard(.026),-.082,-.318+hasard(.02));outil.localToWorld(v12);gouttes.jeter([v12.x,v12.y,v12.z],[-sin(a.h)*.75+hasard(.22),-.25,-cos(a.h)*.75+hasard(.22)],sol,[0x8fc8e8,0xbfe4f4,0x6fb0dc][i%3])}if((q.bruit=(q.bruit||0)-d)<0){q.bruit=.13;foley(2600+rand()*900,1500,.12,.028)}}}
 // ---- Cueillir : on se penche, on tire, ça vient, et on le montre au ciel. --------------------------------------------------------------------------------------------------------------
 const mains12={carotte:[.10,1.15],fraise:[.08,1.5],lavande:[.14,1.2],chou:[.12,1.25],tournesol:[.20,1.15],courge:[.12,1.3]}
 P.recolter=b=>{const l=b.l;if(!P.mur(l)||l.k==='mystere')return 0;const k=l.k,q=plantes12[k];P.ranger(k,q.donne);if(q.vivace){l.p=q.vivace*q.besoin;l.t=maintenant();l.b=0}else delete P.etat.l[b.id];garder();ordonner();return q.donne}
 const cueillir=b=>{const k=b.l.k,q=plantes12[k],grosse=k==='citrouille';let n=0
  const fin=()=>{if(!n)return;say(compte(k,n)[0].toUpperCase()+compte(k,n).slice(1)+' dans ton panier',3);a.cheerful=max(a.cheerful||0,1.4);C.noter?.('cueille',k,n);signal('potager',{cueille:k,n})}
  if(!grosse){const [dy,s]=mains12[k];jouer(F12.cueillir,2.5,b,{face:true,suivre:(x,d)=>suivreMains(x,d,true),fin,marques:[[.56,()=>foley(180,140,.12,.10)],[.80,()=>{n=P.recolter(b);tenir(cueilli12[k],dy,s);foley(300,900,.09,.22);tone(330,660,.09,'triangle',.09);burst(a,a.h,'block')}],[1.24,()=>{tone(784,1174,.16,'triangle',.08);tone(1174,1568,.26,'sine',.05);cheer(.35)}],[2.20,()=>{lacher();coinSound()}]]});return}
  // La citrouille ne se laisse pas faire : trois essais, puis elle passe au-dessus de la tête, et tout le monde tremble.
  let R9=min(b.w,b.d)/2*.80*.92;jouer(F12.soulever,4.7,b,{face:true,fin,suivre:(x)=>{suivreMains();if(x>2.5&&x<3.9){const m=a.mise9;if(m){m.rz=.055*sin(x*13);m.py+=.012*sin(x*31)}}},marques:[[.80,()=>foley(150,110,.18,.16)],[1.45,()=>foley(160,105,.22,.20)],[2.0,()=>{n=P.recolter(b);tenir(M=>planter12.grosse(M,0,-.02,0,R9,{c:0xec7a1e,h:.3}),.10);tone(196,392,.18,'triangle',.10);foley(220,700,.14,.26);burst(a,a.h,'block')}],[2.65,()=>{tone(523,784,.18,'triangle',.09);tone(784,1046,.3,'triangle',.07);cheer(.9)}],[4.05,()=>{lacher();foley(120,46,.40,.5);tone(72,44,.3,'triangle',.20);burst(a,a.h,'block')}],[4.3,coinSound]]})}
 // ---- Regarder pousser, leur parler, les remettre dans le sachet. ------------------------------------------------------------------------------------------------------------------------
 const ages12=['Rien. Enfin, rien qui se voie. Dessous, ça discute.','Deux petites feuilles. Elles se tiennent par la main.','Ça grandit. Ça ne l’a dit à personne.','Tout est en fleur. Une abeille prend des notes.','C’est presque prêt. « Presque » est le mot le plus long du jardin.'],
  mots12={carotte:['Tu leur racontes le ciel. Elles n’y croient pas.','Tu leur demandes si tout va bien en bas. Le silence est très orange.'],fraise:['Tu en comptes six. Tu recomptes : sept. Personne ne bouge.','Tu leur promets de n’en manger qu’une. Elles rougissent.'],lavande:['Tu parles tout bas. Une abeille te fait « chut » quand même.','Tu respires un grand coup. Tu ne sais plus ce que tu voulais dire.'],chou:['Tu lui dis un secret. Il le range sous une feuille, puis une autre, puis une autre.','Tu l’appelles « mon chou ». Il l’était déjà.'],tournesol:['Tu lui parles. Il regarde ailleurs. Il fait ça à tout le monde.','Tu te tiens bien droit. Lui aussi. Vous vous mesurez du regard.'],courge:['Tu lui demandes de se pousser un peu. Elle s’étale.','Elle fait le silence « oui ». Ou le silence « arrose-moi ».'],citrouille:['Tu jurerais qu’elle a grossi pendant ta phrase.','Tu l’appelles « la cousine ». Elle prend des couleurs.'],mystere:['Tu lui demandes son nom. Elle réfléchit encore.','Tu dis bonjour. Quelque chose a frémi. Le vent, peut-être.']}
 P.attente=l=>{const r9=plantes12[l.k].besoin-l.p,m=r9/pas12(),n=Math.ceil(r9/(DUEL*(P.etat.n?1:2)));return m<1.5?'C’est l’affaire d’une minute.':'Encore '+(n>1?n+' duels':'un duel')+', ou '+(m<9?'quelques minutes':m<24?'un petit quart d’heure':m<48?'une demi-heure':m<100?'une petite heure':'quelques heures')+'.'}
 const regarder=b=>{const l=b.l,q=plantes12[l.k],e=floor(P.age(l)*5),w=toWorld(b.x,b.z);speak(q.les,ages12[min(4,e)]+' '+P.attente(l),[['Leur parler'.replace('Leur',/^Ta |^La /.test(q.les)?'Lui':'Leur'),()=>{const L=mots12[l.k];if(l.b<e+1){l.b=e+1;l.p=min(q.besoin,l.p+q.besoin*.04);garder()}speak(q.les,L[floor(rand()*L.length)],[['À plus tard',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)}],['Dans le sachet',()=>{speak(q.les,'Les graines reviennent dans le sachet, et le carré est libre. Elles ne seront pas fâchées.',[['Oui, dans le sachet',()=>{hush();delete P.etat.l[b.id];garder();ordonner();foley(900,500,.12,.08)}],['Non, qu’elles poussent',hush]])}],['Laisser pousser',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)}
 // ---- La fleur sans étiquette : elle suit des yeux qui passe, et s'incline quand on la salue. ----------------------------------------------------------------------------------------------------
 const tetes=[];const tete12=b=>{for(let i=tetes.length-1;i>=0;i--)if(tetes[i].b.id===b.id){jeter(tetes[i].g);tetes.splice(i,1)}const l=b.l;if(l?.k!=='mystere'||P.age(l)<.10)return;const g=P.age(l),k=ease(clamp((g-.06)/.74)),H=mix(.10,.98,k),c=cos(b.h),s=sin(b.h),X=.05*sin(3)*k,G=group(town,b.x+X*c,b.y+H,b.z-X*s),M=new Mason();G.rotation.order='YXZ';G.userData.q=b.site==='pre'?'rue':b.site;planter12.cloche(M,ease(clamp((g-.55)/.45)));M.build(G);tetes.push({b,g:G,s:0,h:b.h})}
 const tourner=(q,x,z,d,e=1)=>{const L=hypot(here.x-x,here.z-z),but=L<7?atan2(x-here.x,z-here.z):q.b?.h||0;q.h+=angleDiff(but,q.h)*min(1,d*3.2);q.s=max(0,q.s-d*.62);const v=sin(PI*clamp(q.s));q.g.rotation.set(-1.02*v+.05*sin(t*1.3),q.h+.10*sin(t*.7),.05*sin(t*.9)+.08*v)}
 const saluee=()=>{for(const q of [...tetes,...pots12])if(q.g.parent&&hypot(here.x-q.x(),here.z-q.z())<5.5){q.s=1;later(()=>{tone(1046,1318,.16,'sine',.06);tone(1568,1760,.28,'sine',.035)},420)}};const placeTete=q=>{q.x??=()=>q.g.position.x;q.z??=()=>q.g.position.z;return q}
 const bonjours12=['Elle se penche, tout doucement. Elle avait préparé ça.','Elle s’incline. Une abeille s’incline aussi, au cas où.','Elle te rend ton bonjour. Il est un peu plus long que le tien.','Elle attend que tu te redresses, puis elle se redresse. C’est une fleur très polie.','Bonjour. Bonjour. On pourrait continuer longtemps. On continue un peu.']
 const bonjour=b=>{const w=toWorld(b.x,b.z);a.salute=1.1;a.h=atan2(a.x-w.x,a.z-w.z);signal('salute',{});foley(900,1300,.2,.08);C.noter?.('bonjour','mystere');later(()=>{if(pastime||speech||sheet)return;speak('La fleur',bonjours12[P.dit12=((P.dit12??-1)+1)%bonjours12.length],[['Bonjour !',()=>{hush();a.salute=1.1;signal('salute',{})}],['À demain',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)},950)}
 // En pot, chez soi, elle fait pareil (dons.js, fleur_bonjour). Le panier de Colas, lui, montre ce que l'on a vraiment (panier_recolte).
 const pots12=[];vivants29.bonjour12=g=>{const G=group(g,.007,.98,0),M=new Mason();G.rotation.order='YXZ';planter12.cloche(M,1);M.build(G);const q={g:G,s:0,h:0,b:null,x:()=>g.position.x,z:()=>g.position.z};pots12.push(q);return (r,d,o)=>{if(!G.parent)return;const L=hypot(here.x-g.position.x,here.z-g.position.z),but=r&&L<7?atan2(g.position.x-here.x,g.position.z-here.z)-(o?.h||0):0;q.h+=angleDiff(but,q.h)*min(1,(d||1/60)*3.2);q.s=max(0,q.s-(d||1/60)*.62);const v=sin(PI*clamp(q.s));G.rotation.set(-1.02*v+.05*sin(t*1.3),q.h+.10*sin(t*.7),.08*v)}}
 vivants29.recolte12=g=>{let vu='',G=null;return ()=>{const cle=Object.keys(plantes12).map(P.combien).map(n=>min(9,n)).join();if(cle===vu)return;vu=cle;if(G)jeter(G);G=group(g,0,.17,0);const M=new Mason(),r=dice(9);let n=0;for(const k in cueilli12)for(let i=0;i<min(k==='carotte'||k==='fraise'?2:3,P.combien(k));i++){const h=n*2.39996,q=.115*sqrt(min(1,n/7));M.at(sin(h)*q,.02+.040*floor(n/6)+(k==='tournesol'?.03:0),cos(h)*q,h+r(-.5,.5),()=>cueilli12[k](M),{s:k==='chou'||k==='citrouille'?.62:.78,rx:k==='carotte'||k==='tournesol'||k==='lavande'?-.85:-.2});n++}if(n)M.build(G)}}
 // ---- Les abeilles : elles ne viennent que pour les fleurs ouvertes, le jour. ------------------------------------------------------------------------------------------------------------------------------
 let ruche=null;const essaim=[],o12=new T.Object3D();const abeille=()=>{const M=new Mason();M.ball(0,0,-.004,.0075,.0070,.0085,0x2a1c14,0,7);M.ball(0,.0005,.006,.0085,.0080,.0062,0xf2b02c,0,7);M.ball(0,0,.0125,.0080,.0076,.0058,0x2a1c14,0,7);M.ball(0,-.0005,.0185,.0068,.0066,.0056,0xf2b02c,0,7);M.ball(0,-.001,.0238,.0042,.0042,.0044,0x2a1c14,0,5);for(const s of [-1,1]){planter12.losange(M,s*.003,.007,.002,s*1.25,.021,.011,.42,0xe8f2f8,1.1,0);planter12.losange(M,s*.003,.006,.007,s*1.9,.014,.008,.35,0xe8f2f8,1.05,0)}return M.geometry()}
 const butiner=d=>{const F=[];for(const b of tous())if((b.site==='pre')===!roomNow&&b.F?.length&&b.l&&hypot(here.x-b.x,here.z-b.z)<13)for(const p of b.F)F.push(p);const jour=moment7()!=='nuit'&&!R.software&&layered,n=jour?min(7,F.length):0;if(!n){if(ruche)ruche.visible=false;return}
  if(!ruche){ruche=new T.InstancedMesh(abeille(),new T.MeshLambertMaterial({vertexColors:true}),7);ruche.frustumCulled=false;town.add(ruche);for(let i=0;i<7;i++)essaim.push({x:0,y:0,z:0,h:0,i:-1,reste:0,ph:i*1.7})}ruche.visible=true;ruche.count=n
  for(let i=0;i<n;i++){const q=essaim[i];if(!F[q.i]||(q.reste-=d)<0){const neuve=!F[q.i]&&q.i<0;q.i=floor(rand()*F.length);q.reste=2.2+rand()*4;if(neuve||hypot(q.x-F[q.i][0],q.z-F[q.i][2])>14)[q.x,q.y,q.z]=[F[q.i][0]+hasard(1.5),F[q.i][1]+.6,F[q.i][2]+hasard(1.5)]}
   const f=F[q.i],pose=q.reste<1.5,bx=f[0]+(pose?.012:.09)*sin(t*2.3+q.ph),by=f[1]+(pose?.012:.10+.05*sin(t*3.1+q.ph)),bz=f[2]+(pose?.012:.09)*cos(t*1.9+q.ph*2),dx=bx-q.x,dy=by-q.y,dz=bz-q.z,L=hypot(dx,dy,dz)||1,v=min(L,(.35+min(1.5,L*2.4))*d);q.x+=dx/L*v;q.y+=dy/L*v+(L>.2?.010*sin(t*17+q.ph):0);q.z+=dz/L*v;if(hypot(dx,dz)>.02)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9)
   o12.position.set(q.x,q.y,q.z);o12.rotation.set(L>.3?.25:0,q.h,.18*sin(t*23+q.ph));o12.scale.setScalar(1.25);o12.updateMatrix();ruche.setMatrixAt(i,o12.matrix)}ruche.instanceMatrix.needsUpdate=true}
 // ---- Le compagnon : quand on s'attarde près des carrés, il se couche au soleil, sur la paille. -----------------------------------------------------------------------------------------------------------------
 let coin12=null;const coin=()=>{if(!roomNow)return hypot(here.x-21,here.z-34.2)<8?paille12:null;if(!deCour.length)return null;if(!coin12){const b=deCour.find(b=>b.l)||deCour[0];for(const [u,z] of [[1.35,-.1],[-1.35,-.1],[.4,-1.1],[-.4,1.1]]){const x=b.x+u*cos(b.h)+z*sin(b.h),Z=b.z-u*sin(b.h)+z*cos(b.h),q=settle({x,z:Z},.3);if(hypot(q.x-x,q.z-Z)<.12){coin12={x,z:Z};break}}coin12??={x:b.x+1.4,z:b.z}}return coin12}
 const auSoleil=(q,d)=>{const B=q.bete,c=B&&!a.ride?coin():null;if(!c){if(q.soleil){q.soleil=0;if(B)B.socle=false}return false}
  const w=toWorld(c.x,c.z),L0=hypot(a.x-w.x,a.z-w.z),fixe=hypot(a.x-(q.bx??1e9),a.z-(q.bz??1e9))<.02||pastime?.kind==='jardin';q.calme12=fixe?(q.calme12||0)+d:max(0,(q.calme12||0)-d*3);q.bx=a.x;q.bz=a.z;if(!q.soleil&&q.calme12>3&&L0<7.5&&tous().some(b=>b.l))q.soleil=1;if(q.soleil&&(L0>8.5||t-greeted<.1&&L0<2.5)){q.soleil=0;q.calme12=0;B.socle=false}if(!q.soleil)return false
  const dx=w.x-q.x,dz=w.z-q.z,L=hypot(dx,dz),v=min(2.6,L*2.6+.25);q.joy=max(0,q.joy-d);if(L>.02){q.x+=dx/L*min(L,v*d);q.z+=dz/L*min(L,v*d);if(L>.12)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);q.still=0}else{q.still+=d;q.h+=angleDiff(angle(q,a)+.7,q.h)*min(1,d*1.6)}
  const sol=level(q.x,q.z)+(c===paille12?.074:0)*(1-clamp((L-.25)/.4)),W=B.veut;q.y=mix(q.y,sol,min(1,d*12));B.socle=false;W.vol=B.vole&&L>.3?1:0;W.assis=q.still>.4&&q.still<2.4?1:0;W.couche=q.still>=2.4?1:0;W.dodo=q.still>9?1:0;W.joie=0;B.vise=q.still>9?null:oeillade9(B,a.x,a.floor+1.5,a.z);q.tour9=0;q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}
 if(typeof auPanier9==='function'){const avant=auPanier9;auPanier9=function(q,d){return avant(q,d)||auSoleil(q,d)}}
 // ---- Les lettres : semer, arroser, cueillir, dire bonjour. L'étape la plus ancienne d'abord. --------------------------------------------------------------------------------------------------------------------------
 // Ce qui pousse dans la cour compte aussi : de dehors, on mène à la porte de la maison.
 const chezMoi=f=>{if(roomNow||!Object.entries(P.etat.l).some(([id,l])=>id[0]==='c'&&f(l)))return null;const d=doors.find(d=>d.id==='logis');return d?{name:'Ta cour',x:d.x,z:d.z,reach:1.4}:null}
 P.ou=p=>{P.tic();const L=roomNow&&deCour.length?deCour:duPre,pour=k=>k===1||k===undefined?()=>true:Array.isArray(k)?l=>k.includes(l.k):l=>l.k===k,lieu=(b,name)=>b&&{name:L===deCour?'Ton carré potager':name,x:seuil(b).x,z:seuil(b).z,reach:L===deCour?1.7:1.1};if(p.seme)return lieu(L.find(b=>!b.l)||L[0],'Les carrés de terre, sur le pré');if(p.arrose)return lieu(L.find(b=>b.l&&!P.mur(b.l)&&b.l.e<=0)||L.find(b=>b.l)||L[0],'Les carrés de terre, sur le pré');const f=pour(p.cueille||'mystere');return lieu(L.find(b=>b.l&&P.mur(b.l)&&f(b.l)),'Les carrés de terre, sur le pré')||chezMoi(l=>P.mur(l)&&f(l))||lieu(L.find(b=>b.l&&f(b.l)),'Les carrés de terre, sur le pré')||chezMoi(f)||lieu(L.find(b=>!b.l)||L[0],'Les carrés de terre, sur le pré')}
 // ---- Offrir ce que l'on a fait pousser (amitie.js) : certains l'attendaient. ----------------------------------------------------------------------------------------------------------------------------------------------------
 const lots12={carotte:[3,'Une botte de carottes'],fraise:[4,'Une poignée de fraises'],lavande:[2,'Un bouquet de lavande'],chou:[1,'Un beau chou'],tournesol:[1,'Un tournesol'],courge:[1,'Une courge'],citrouille:[2,'Un quartier de citrouille']}
 const verts12={carotte:{martin:'Pour… pour Orage ? *Il en croque une.* Je vérifie. … Il va être fou de joie. Il ne le montrera pas.',jehanne:'Des carottes. *Elle en prend une, elle la tourne comme un pot.* Personne ne l’a faite, celle-là. C’est agaçant de beauté.',groslouis:'*Il sort son couteau. Il s’arrête.* T’as fait pousser ça ? Toi ? *Il range le couteau.* Je les mets entières. Par respect.'},
  fraise:{perrine:'DES FRAISES ! *Elle en mange une. Elle ferme les yeux.* Il me faut de la crème. Il me faut un PLUS GRAND FOUR !',lison:'Le trésor du dragon ! *Elle en donne une à Moustique. Moustique la rend.*',maelle:'*Elle en mange une, debout, face au port.* En mer, on rêve de deux choses : la terre, et ça.',odile:'*Elle les regarde longtemps.* Voilà. ÇA, c’est rouge. *Elle en cache trois pour Aldric.*'},
  lavande:{mahaut:'*Elle prend le bouquet à bout de bras. Elle le regarde comme quelqu’un qui part en bateau.* Tu m’offres des fleurs. À MOI. … TCHOUM. C’est du bonheur.',isaure:'*Elle en glisse un brin sous chaque couverture.* Ils dormiront mieux. *Le vingtième, elle le garde.*',nine:'*Elle le respire, les yeux fermés.* Ça sent le linge d’avant. Celui de Mathurine. … Ne le répète pas. Moi non plus.',sibylle:'De la lavande fraîche. Dix gouttes, et le crocodile ronfle. Moi aussi.'},
  chou:{colas:'*Il le soulève. Il le met contre son oreille.* Il est plein. On entend rien. C’est très bon signe.',bertrande:'Il a de l’eau dedans. *Elle appuie avec un doigt.* C’est la mienne. Ça fait plaisir de la revoir.',tibere:'« Et l’on offrit au vieil homme un chou. » *Il pose sa plume.* Il ne l’avait pas vu venir.'},
  tournesol:{basile:'*La Générale compte les graines. Elle en trouve mille. Elle les veut toutes.* … Merci. Elle dit merci. Elle ne le dit pas, mais elle est assise.',ysee:'Une étoile, avec une tige ! *Elle la plante dans son chapeau.* Celle-là, je ne la perdrai pas. … Où est-elle ?',aubry:'*Il s’endort à moitié contre la tige.* Il est tordu. Comme le nôtre. C’est le plus beau.',safiya:'Chez moi, ils poussent jusqu’aux fenêtres. *Elle le tient contre sa joue.* On s’endort, et le matin, quelqu’un regarde à l’intérieur.'},
  courge:{thibaud:'Une courge ! *Il la renifle. Rien. Il l’écoute.* Mais avec du comté fondu… *Il a une larme.* Ne dis rien à Colas.',goulven:'*Il la soupèse. Il la pose à côté de lui, sur le banc.* Bonne taille. *Il la laisse là. Ils regardent la mer.*',guilhem:'Une courge ? Je te l’achète ! Combien ? … Offerte ? *Il est très troublé.* On ne m’a jamais fait ce prix-là.'},
  citrouille:{milo:'C’EST UN HEAUME ! *Il se la met sur la tête.* On voit rien ! C’est PARFAIT !',garde2:'*Il la regarde. Il la garde. Il a un oreiller, maintenant.*',brune:'*Elle tape dessus. Elle hoche la tête.* Elle encaisse bien. Toi aussi, à propos.',clarisse:'*Elle la mesure.* Conforme. *Elle la remesure.* Très conforme. *Elle sourit, hors règlement.*'}}
 P.verts=verts12;{const avant=C.offrables;C.offrables=()=>[...Object.keys(lots12).filter(k=>P.combien(k)>=lots12[k][0]).map(k=>({k:'jardin:'+k,vert:k,nom:lots12[k][1],n:floor(P.combien(k)/lots12[k][0]),prendre:()=>P.prendre(k,lots12[k][0])})),...avant()]}
 C.motVert=(n,q)=>q.vert?verts12[q.vert]?.[n.id]||'':''
 // ---- Une image après l'autre ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 let veille12=0;const vivre=P.vivre=d=>{if((veille12-=d)<0){veille12=1.2;P.tic();if(!roomNow)ordonner()}verser(d);gouttes.pas(d);butiner(d);for(const q of tetes){placeTete(q);tourner(q,q.g.position.x,q.g.position.z,d)}for(let i=pots12.length-1;i>=0;i--)if(!pots12[i].g.parent?.parent)pots12.splice(i,1)}
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}
 // La plante en photo, mûre, dans une petite motte : pour le panneau des graines.
 {const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='plante12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=new Mason(),grand=id==='tournesol',w=id==='citrouille'?1.3:grand?.9:.92;M.lathe(0,-.10,0,[[w*.50,0],[w*.56,.06],[w*.54,.10]],0x5a3d28,12,22);planter12(M,id,1,w*.84,w*.74,{y:0,graine:11});M.build(g,{cast:false});g.rotation.y=PI-.35+PI;const q=grand?1.15:id==='mystere'?.72:w*.62,cy=grand?.86:id==='mystere'?.52:id==='citrouille'?.26:.10;return [[-.4*q*2.6,1+cy+q*1.25,-q*2.75],[0,1+cy,0]]}}
 for(const k of ['soleils','fleur_bonjour','panier_recolte','cousine'])nidVert.add(k)
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{P.etat.a=1;P.etat.n=max(1,P.etat.n);for(const k in lots12)P.etat.r[k]=12;garder()})})
}
//@@ recit-textes.js
'use strict'
// Le livre de l'histoire : ses cinq chapitres, ses vingt rivaux et tout ce qui s'y dit. Aucun mécanisme ici, recit.js le lit et le joue.
//   recit9.rivaux[id]  nom, titre, mot (sa devise), tenue, pieces portées, arme et son état, force (la même échelle que les niveaux), manner (rival.js, maitre.js), prix, conseil
//   recit9.pas         les pas, dans l'ordre. t : film (une scène), va (rejoindre un lieu), parle, combat, achat, service, jeu, don, miroir. poses : [qui, x, z, cap], ceux que ce pas place quelque part. but : la ligne d'objectif. ou : [x,z,rayon] ou quelqu'un
//   Une réplique : [qui, texte, réglages]. qui : un habitant, 'rival', 'toi', ou '' pour le conteur. Deux phrases au plus, et jamais le genre de qui joue.
//   Réglages : cam ('toi', 'rival', 'large' ou [œil x,y,z, but x,y,z, focale] en repère de ville), choix:[[ta réponse, ce qu'on te répond]], acte (recit.js), geste, marche:[x,z].
const recit9=(()=>{
 const R9={},tenue=(armure,heaume,cimier,cape,ecu,lame,blason)=>({armure,heaume,cimier,cape,ecu,lame,blason})
 R9.chapitres=[
  {nom:'Les mains vides',ou:'Le parvis',fin:'Une arme rouillée, des gants, et un nom dans le registre.'},
  {nom:'L’école de Dame Brune',ou:'Les Lices',fin:'Un plastron, des jambières, une cape. Et des bleus.'},
  {nom:'Le quai des coups bas',ou:'Le port',fin:'Un casque avec une bosse, un couvercle de baril, et un chien.'},
  {nom:'Une porte à soi',ou:'La rue des Bannières',fin:'Une clef. Elle grince, et c’est la tienne.'},
  {nom:'Le tournoi',ou:'La grande arène',fin:'Une coupe, un secret, et une école à tenir.'}]
 // ---- Les rivaux ------------------------------------------------------------------------------------------
 const tout={gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1}
 R9.rivaux={
  colin:{nom:'Colin Paille-au-Nez',titre:'Valet de ferme',mot:'Il voulait venir avec une fourche',tenue:tenue('acier','rond','eventail','aurore','rond','claire','forge'),pieces:{},arme:'hands',etat:0,mains:true,hesite:11,force:.24,manner:{speed:.86,calm:1.75,guard:.5,rush:.12,coeur:.4,wit:0},souffle:1,arene:'all',heure:'or',prix:10,conseil:'Ramasse une arme d’abord. Ensuite, touche Frappe trois fois.'},
  perrette:{nom:'Perrette Manche-à-Balai',titre:'Balayeuse des gradins',mot:'Elle vient de finir le sable',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{gants:1},arme:'spear',etat:0,force:.32,manner:{speed:.9,calm:1.5,guard:.7,rush:.15,far:2.7,coeur:.45,gout:{fauche:2.4}},souffle:1,arene:'all',heure:'midi',prix:15,conseil:'Sa lance est longue. Colle-toi à elle, et elle ne sait plus quoi en faire.'},
  ronce1:{nom:'Ronce',titre:'Vient d’arriver, comme toi',mot:'Même route, mêmes poches vides',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1},arme:'sword',etat:0,force:.4,manner:{speed:1.02,calm:1.35,guard:.75,rush:.35,coeur:.7,gout:{revers:1.6}},souffle:1,arene:'x',heure:'or',prix:15,conseil:'Elle s’emballe. Bloque son premier coup, puis réponds.'},
  josse:{nom:'Josse Trois-Fois',titre:'Élève depuis neuf ans',mot:'Il dit tout trois fois, et le fait aussi',tenue:tenue('bronze','rond','blanc','levant','rond','claire','soleil'),pieces:{gants:1,ecu:1},arme:'sword',etat:1,force:.5,manner:{speed:.98,calm:1.25,guard:.9,rush:.3,coeur:.5},souffle:1,arene:'all',heure:'midi',prix:20,conseil:'Toujours trois coups. Compte, puis frappe.'},
  taloche:{nom:'Mère Taloche',titre:'Paix et ordre à la taverne',mot:'Trente ans de métier, dix doigts',tenue:tenue('rose','rond','eventail','pourpre','rond','claire','forge'),pieces:{gants:1,jambes:1},arme:'hands',etat:1,nue:true,force:.6,manner:{speed:1.06,calm:1.1,guard:1,rush:.3,grapple:.6,ruse:'etreinte',coeur:.95},souffle:2,arene:'all',heure:'soir',prix:20,conseil:'Ne la laisse pas t’attraper. Garde ta distance, et touche Bloquer quand l’anneau s’allume.'},
  adhemar:{nom:'Sire Adhémar de Courte-Bourse',titre:'Noble, à crédit',mot:'Admire le plastron, il n’est pas fini de payer',tenue:tenue('argent','bec','ailes','givre','ecu','mer','croix'),pieces:{gants:1,plastron:1,ecu:1,cape:1},arme:'sword',etat:2,force:.62,manner:{speed:1,calm:1.12,guard:1.2,rush:.3,coeur:.3,ruse:'riposte'},souffle:1,arene:'z',heure:'matin',prix:20,conseil:'Il se cache derrière son écu. Un coup de pied, et il s’ouvre.'},
  ronce2:{nom:'Ronce',titre:'L’autre élève de Dame Brune',mot:'On dirait deux théières',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1,plastron:1,jambes:1},arme:'sword',etat:1,force:.64,manner:{speed:1.08,calm:1.12,guard:.9,rush:.55,coeur:.75,gout:{revers:1.8,plongeant:1.3}},souffle:2,arene:'x',heure:'or',prix:25,conseil:'Elle revient toujours du même côté. Bloque, puis fauche.'},
  loic:{nom:'Loïc Tape-Dur',titre:'Docker du quai',mot:'Il pose les caisses, pas les questions',tenue:tenue('ebene','viking','cornes','foret','viking','claire','forge'),pieces:{gants:1,plastron:1},arme:'hammer',etat:1,force:.78,manner:{speed:.9,calm:1.12,guard:.8,rush:.4,coeur:.85,ruse:'tonnerre',gout:{appuye:1.5}},souffle:2,arene:'marche',heure:'midi',prix:25,conseil:'Son marteau est lent. Écarte-toi, puis frappe pendant qu’il le relève.'},
  riffaud:{nom:'Riffaud',titre:'L’aîné, de trois minutes',mot:'On est deux',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'axe',etat:1,force:.42,manner:{speed:1,calm:1.35,guard:.7,rush:.4,coeur:.6},souffle:0,arene:'marche',heure:'soir',prix:35,camps:['riffaud','raffut'],conseil:'Garde-les tous les deux devant toi. Le premier qui tombe te rend un peu de souffle.'},
  raffut:{nom:'Raffut',titre:'Le cadet, il s’en plaint',mot:'On est plusieurs, même',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'sword',etat:1,force:.38,manner:{speed:1.05,calm:1.45,guard:.6,rush:.5,coeur:.5},souffle:0},
  murene:{nom:'La Murène',titre:'Marchandises sans questions',mot:'Elle n’élève jamais la voix',tenue:tenue('email','loup','flamme','nuit','targe','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,cape:1},arme:'spear',etat:2,force:.8,manner:{speed:1.1,calm:1.02,guard:1,rush:.4,far:2.76,coeur:.4,ruse:'estoc',gout:{appuye:1.4}},souffle:2,arene:'pont',heure:'vepres',prix:30,conseil:'Elle pique de loin. Passe sous la lance, ou pousse-la dans le vide.'},
  ronce3:{nom:'Ronce',titre:'Ta rivale, et elle y tient',mot:'Son casque n’a pas de bosse, lui',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,casque:1,ecu:1},arme:'sword',etat:2,force:.84,manner:{speed:1.12,calm:1,guard:1,rush:.6,coeur:.8,ruse:'glisse',gout:{revers:1.8,fauche:1.3}},souffle:2,arene:'z',heure:'soir',prix:30,conseil:'Elle frappe, puis recule. Avance dès qu’elle recule.'},
  cornebique:{nom:'Père Cornebique',titre:'Gardien de chèvres et de portes',mot:'Pousse-toi, il arrive',tenue:tenue('viking','viking','cornes','foret','viking','claire','forge'),pieces:{...tout,cape:0},arme:'axe',etat:1,force:.84,manner:{speed:1.1,calm:1,guard:.8,rush:1,coeur:1,ruse:'charges'},souffle:2,arene:'all',heure:'matin',prix:30,conseil:'Il fonce tout droit, comme ses chèvres. Bloque de face, ou écarte-toi.'},
  ysengrine:{nom:'Dame Ysengrine',titre:'Fait peur, sur commande',mot:'Elle fait aussi les anniversaires',tenue:tenue('noir','noir','flamme','nuit','noir','obsidienne','renard'),pieces:tout,arme:'axe',etat:2,force:.94,manner:{speed:1.14,calm:.98,guard:1,rush:.7,coeur:.6,ruse:'tournoie',gout:{appuye:1.5,fauche:1.4}},souffle:2,arene:'x',heure:'vepres',prix:35,conseil:'Elle tourne autour de toi. Reste face à elle, et laisse-la venir.'},
  saisie:{nom:'Maître Saisie',titre:'Huissier, le matin',mot:'Il a un papier pour ça',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'hammer',etat:2,force:.84,manner:{speed:1,calm:1.15,guard:1,rush:.4,coeur:.6},souffle:1,arene:'all',heure:'midi',prix:45,camps:['saisie','reprise'],allie:'ronce2v2',conseil:'Laisse Ronce occuper l’un. L’autre est pour toi.'},
  reprise:{nom:'Maître Reprise',titre:'Huissier, l’après-midi',mot:'Il a une copie du papier',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.84,manner:{speed:1.05,calm:1.15,guard:1,rush:.5,coeur:.6},souffle:1},
  grippesou:{nom:'Enguerrand Grippe-Sou',titre:'Propriétaire de presque tout',mot:'Cette rue est à lui. Ce duel aussi',tenue:tenue('or','droit','dore','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.86,manner:{speed:1.06,calm:1,guard:1.2,rush:.35,coeur:.35,wit:.6,ruse:'patience'},souffle:2,arene:'z',heure:'or',prix:50,conseil:'Il attend ton coup dans le vide. Ne frappe que tout près.'},
  blanchefleur:{nom:'Blanchefleur de Haute-Tour',titre:'Première au tableau',mot:'Elle s’excuse avant chaque coup',tenue:tenue('neige','bec','ailes','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.88,manner:{speed:1.1,calm:.98,guard:1.15,rush:.4,coeur:.45,wit:.7,ruse:'riposte',gout:{plongeant:1.4}},souffle:2,arene:'all',heure:'midi',prix:50,conseil:'Après chaque parade, elle répond. Attends sa réponse, puis frappe.'},
  boniface:{nom:'Frère Boniface',titre:'Moine, main lourde',mot:'Que la paix soit avec ton casque',tenue:tenue('croise','croise','blanc','hermine','croise','rosee','rempart'),pieces:tout,arme:'hammer',etat:2,force:1,manner:{speed:.98,calm:1.02,guard:1.1,rush:.4,coeur:.9,wit:.6,ruse:'enfonce',gout:{appuye:1.6}},souffle:2,arene:'z',heure:'or',prix:55,conseil:'Ne reste pas derrière ton écu, il l’enfonce. Esquive son marteau.'},
  ronce4:{nom:'Ronce',titre:'Ta rivale, depuis le premier jour',mot:'Cette fois, elle est prête',tenue:tenue('jade','barbute','eventail','foret','rayon','mer','renard'),pieces:tout,arme:'sword',etat:2,force:.96,manner:{speed:1.16,calm:.94,guard:1.1,rush:.65,coeur:.85,wit:.7,ruse:'feinte',gout:{revers:1.8,plongeant:1.4},learns:true},souffle:2,arene:'x',heure:'or',prix:60,conseil:'Elle connaît tes habitudes. Change-les.'},
  galeran:{nom:'Messire Galéran',titre:'Quarante-deux combats, zéro défaite',mot:'Il a aussi gagné aux dés',tenue:tenue('or','lion','dragon','levant','rayon','braise','soleil'),pieces:tout,arme:'sword',etat:2,force:.91,manner:{speed:1.14,calm:1.04,guard:1.2,rush:.45,coeur:.7,wit:.85,ruse:'toutes'},souffle:2,arene:'all',heure:'or',prix:120,conseil:'Il change de manière au milieu du combat. Change aussi.'},
  veilleur:{nom:'Le Veilleur',titre:'Personne n’a vu son visage',mot:'La nuit, l’arène est à lui',tenue:tenue('ebene','crane','flamme','nuit','noir','obsidienne','rempart'),pieces:tout,arme:'sword',etat:2,force:.99,manner:{speed:1.16,calm:.93,guard:1.15,rush:.55,coeur:.65,wit:1,ruse:'toutes',learns:true},souffle:2,arene:'all',heure:'vepres',prix:0,conseil:'Bloquer, c’est bien. Bloquer au dernier moment, c’est mieux.'},
  nouveau:{nom:'Quelqu’un',titre:'',mot:'',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{},arme:'hands',etat:0,force:.24,manner:{},souffle:1},
  ronce2v2:{nom:'Ronce',titre:'De ton côté, pour une fois',mot:'Sans rancune',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.78,manner:{speed:1.1,calm:1.25,guard:1.15,rush:.45,coeur:.75},souffle:1}}
 // Leurs visages : jamais deux fois la même tête (barbier.js).
 R9.visages={
  'Colin Paille-au-Nez':{peau:.9,ton:-.3,tete:'ronde',joues:.5,nez:'bouton',oeil:'ecarquilles',iris:0x7ac0e8,sourcil:'courts',bouche:'simple',oreilles:'decollees',taches:'rousseur',cheveux:4,coupe:'bol',barbe:'non',cheveuxC:0xe0bd62,parure:'plume',parureC:0xe8cf7a},
  'Perrette Manche-à-Balai':{peau:1.8,tete:'poire',joues:.4,nez:'patate',nezT:-.2,oeil:'plisses',oeilT:.4,iris:0x8a5420,sourcil:'epais',bouche:'boudeuse',taches:'legeres',cheveux:2,coupe:'vagues',barbe:'non',cheveuxC:0x7a4a2a,parure:'bandeau',parureC:0xd85a90},
  'Ronce':{peau:1.3,ton:.2,tete:'coeur',joues:-.2,menton:.2,nez:'retrousse',oeil:'felins',oeilT:.35,iris:0x3f9a52,sourcil:'releves',bouche:'travers',taches:'rousseur',cils:'longs',cicatrices:[['arcade',1,.7]],cheveux:6,coupe:'criniere',barbe:'non',cheveuxC:0x9a3a1c,pointes:0xc8622a},
  'Josse Trois-Fois':{peau:2,tete:'longue',joues:-.4,nez:'long',oeil:'ronds',iris:0x8f8a2c,sourcil:'arques',bouche:'rieuse',oreilles:'decollees',cheveux:2,coupe:'cote',barbe:'moustache',cheveuxC:0x5a3522},
  'Mère Taloche':{peau:1.5,ton:-.6,tete:'large',joues:.9,machoire:.5,nez:'epate',oeil:'plisses',oeilT:.4,iris:0x2f86d4,sourcil:'broussailleux',bouche:'large',rides:'marquees',fard:'joues',fardC:0xd8443a,cheveux:7,coupe:'boucle',barbe:'non',cheveuxC:0xb9b4ae,parure:'bandeau',parureC:0xa82a2a},
  'Sire Adhémar de Courte-Bourse':{peau:.4,tete:'longue',menton:-.4,nez:'aquilin',nezT:.5,oeil:'endormis',oeilT:.4,iris:0x74869c,sourcil:'fins',bouche:'coeur',grain:'levre',cheveux:4,coupe:'anglaises',barbe:'mouche',cheveuxC:0xd9a648},
  'Loïc Tape-Dur':{peau:2.8,tete:'carree',machoire:.8,nez:'casse',oeil:'petits',oeilT:.5,iris:0x2f86d4,sourcil:'mono',bouche:'large',boucles:'anneau',oreilles:'chou',cheveux:0,coupe:'ras',barbe:'favoris',cheveuxC:0x2c1c14},
  'Quelqu’un':{peau:.9,tete:'ronde',joues:.3,nez:'bouton',oeil:'ecarquilles',iris:0x8a5420,sourcil:'courts',bouche:'simple',oreilles:'decollees',cheveux:1,coupe:'ras',barbe:'non',cheveuxC:0x4a2f1c},
  'Riffaud':{peau:1.2,tete:'anguleuse',nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'flammes',bouche:'travers',cicatrices:[['nez',1,.6]],cheveux:3,coupe:'crete',barbe:'guidon',cheveuxC:0xb5401f},
  'Raffut':{peau:1.2,tete:'anguleuse',nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'tombants',bouche:'boudeuse',cicatrices:[['nez',-1,.6]],cheveux:3,coupe:'crete',barbe:'fourchue',cheveuxC:0xb5401f},
  'La Murène':{peau:3.2,tete:'anguleuse',joues:-.6,nez:'droit',oeil:'percants',oeilT:.45,iris:0x9ad0f0,sourcil:'droits',bouche:'fine',levres:0x3a1a22,fard:'ombre',fardC:0x2f7a8a,cils:'ailes',boucles:'anneaux',cheveux:0,coupe:'mouille',barbe:'non',cheveuxC:0x141a2a,meches:0x2aa8d8,partMeches:-.3},
  'Père Cornebique':{peau:1.6,ton:-.4,tete:'poire',joues:.3,nez:'patate',nezT:.4,oeil:'ecarquilles',iris:0xd8b030,pupille:'losange',sourcil:'broussailleux',bouche:'rieuse',oreilles:'pointues',rides:'marquees',cheveux:8,coupe:'chauve',barbe:'bouc',cheveuxC:0xf4f1ea},
  'Dame Ysengrine':{peau:.7,tete:'anguleuse',machoire:.2,nez:'droit',oeil:'farouches',oeilT:.45,iris:0xd8b030,sourcil:'fendus',bouche:'fine',peinture:'griffes',peintureC:0x1c1a1e,cils:'ailes',cicatrices:[['griffes',1,.5]],cheveux:7,coupe:'crete',barbe:'non',cheveuxC:0xb9b4ae,pointes:0x3a3a44},
  'Maître Saisie':{peau:.8,tete:'longue',joues:-.5,nez:'long',oeil:'fatigues',iris:0x74869c,sourcil:'droits',bouche:'fine',cheveux:0,coupe:'bol',barbe:'carree',cheveuxC:0x16120f},
  'Maître Reprise':{peau:.8,tete:'longue',joues:-.5,nez:'long',oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',cheveux:0,coupe:'bol',barbe:'pointue',cheveuxC:0x16120f},
  'Enguerrand Grippe-Sou':{peau:.6,ton:.5,tete:'poire',joues:.7,menton:.5,nez:'aquilin',nezT:.3,oeil:'petits',oeilT:.5,iris:0x1f6a5a,sourcil:'fins',bouche:'fine',rides:'legeres',boucles:'perle',cheveux:7,coupe:'tonsure',barbe:'pointue',cheveuxC:0x6e6a68},
  'Blanchefleur de Haute-Tour':{peau:.1,ton:-.5,tete:'ovale',nez:'petit',oeil:'grands',iris:0x8a4fc4,sourcil:'arques',bouche:'coeur',levres:0xd0506a,cils:'longs',grain:'joue',cheveux:8,coupe:'degrade',barbe:'non',cheveuxC:0xf4f1ea,parure:'perles'},
  'Frère Boniface':{peau:1.9,ton:-.5,tete:'large',joues:1,nez:'patate',nezT:.3,oeil:'doux',iris:0x8a5420,sourcil:'naturels',bouche:'rieuse',cheveux:2,coupe:'tonsure',barbe:'pleine',cheveuxC:0x6b3f22},
  'Messire Galéran':{peau:2.2,tete:'carree',menton:.6,machoire:.3,nez:'droit',oeil:'amande',iris:0xd8b030,sourcil:'droits',bouche:'simple',cheveux:4,coupe:'vagues',barbe:'royale',cheveuxC:0xd9a648,parure:'laurier',metalC:0xd9a441},
  'Le Veilleur':{peau:3,tete:'ovale',nez:'droit',oeil:'amande',oeilT:.2,iris:0x3a2418,sourcil:'droits',bouche:'simple',rides:'legeres',cicatrices:[['arcade',-1,.8]],cheveux:0,coupe:'arriere',barbe:'non',cheveuxC:0x241812,meches:0xb9b4ae,partMeches:-.7}}
 // ---- Les pas ---------------------------------------------------------------------------------------------------
 // La porte : la barrière qui ferme la rue, Eudes d'un côté, Aubin et son registre de l'autre.
 R9.porte={z:36.9,eudes:[1.75,35.9],aubin:[-1.75,35.7]}
 const tableau=[['clarisse',-4.7,72.3,-.5]] // pendant le tournoi, Clarisse et son poignet sont près de l'estrade
 const sentier=[29.6,22.9],camPorte=[.05,2.5,29.9,0,1.5,37],camGarde=[.05,2.2,30.2,0,1.25,36.4]
 R9.pas=[
 // ==== Chapitre 1 ==================================================================================
 {id:'miroir',ch:1,t:'miroir',but:'Choisis ton visage et ton nom'},
 {id:'arrivee',ch:1,t:'film',but:'Arrive à Heaumebourg',place:[...sentier,-2.18],dit:[
  ['','Heaumebourg. On dit qu’ici un nom se gagne en une journée, et se perd en un coup de marteau.',{cam:[33,2.6,17.6,22,1.75,31],marche:[25.4,27]}],
  ['','Toi, tu arrives dans la barque d’un pêcheur, puis à pied. Sans arme, sans casque, et sans une pièce.',{cam:'toi'}],
  ['','Tes affaires sont au fond d’une rivière, avec le cheval du voisin. Le cheval va bien.',{cam:'pieds'}]]},
 {id:'porte',ch:1,t:'va',but:'Suis le sentier jusqu’à la porte de la ville',ou:[.4,34.1,2.6]},
 {id:'garde',ch:1,t:'film',but:'Parle au garde',rival:'colin',poste:[-2.2,31.4],dit:[
  ['garde2','Halte ! … Ah, tu es en braies.',{cam:camGarde,marche:[.05,33.5]}],
  ['garde2','On me dit : « Eudes, surveille la porte. » On ne me dit jamais quoi faire des gens en braies.',{cam:'lui',choix:[['J’ai tout perdu dans la rivière','Même les chaussettes ? … Condoléances.'],['C’est la mode, chez moi','Ah. Il doit faire bon, chez toi.']]}],
  ['garde2','Sans arme et sans nom, la ville reste fermée. Vois ça avec Aubin.',{cam:camGarde}],
  ['aubin','Avis à tous : nul n’entre à Heaumebourg sans un combat gagné ! C’est écrit là, sous la tache de miel.',{cam:'lui'}],
  ['aubin','Colin attend un adversaire depuis ce matin. Il n’a pas d’arme non plus, vous allez bien vous entendre.',{cam:[-4.1,1.5,34.4,-2.2,1.0,31.4]}],
  ['aubin','Sur le sable traînent toujours deux ou trois vieilleries. Ce que tu tiens à la fin est à toi.',{cam:'lui'}]]},
 {id:'colin',ch:1,t:'combat',rival:'colin',but:'Rejoins Colin devant l’arène',ou:[-2.2,31.4,2.7],dit:[
  ['rival','C’est toi, mon adversaire ? Oh non… enfin, oh oui.'],
  ['rival','Je voulais venir avec une fourche. Ma mère en a besoin pour les foins.']],
  perdu:'Pardon, ça va ? On recommence, je ne le dirai à personne.'},
 {id:'arme',ch:1,t:'arme',but:'Garde ta première arme'},
 {id:'ouverte',ch:1,t:'film',but:'Retourne à la porte',place:[.3,33.6,3.14],dit:[
  ['aubin','Avis à tous ! Un nouveau nom au registre : {nom} !',{geste:'joie'}],
  ['garde2','C’est ouvert. Attention à la marche, tout le monde la rate.',{acte:'barriere',cam:camPorte}],
  ['','La ville est à toi. Enfin, la rue, c’est un début.',{cam:[.6,2.6,34,.4,2.3,48,50]}]]},
 {id:'rencontre',ch:1,t:'film',but:'Entre dans la ville',ou:[1.5,41.6,2.8],rival:'ronce1',poste:[.9,44.6],tenue:{pieces:{},arme:'hands'},dit:[
  ['rival','Des braies. Ne dis rien : toi aussi, la rivière ?'],
  ['rival','Moi, c’est Ronce. J’ai fait la même route ce matin, avec les mêmes poches.'],
  ['rival','Le Grand Tournoi arrive, et il n’y a qu’un nom sur la coupe. Ce sera le mien, sans rancune ?',{choix:[['Sans rancune','Parfait, j’ai faim. À plus tard, Braies-au-Vent.'],['On verra bien','Oh, toi, je vais t’aimer. À plus tard, Braies-au-Vent.']]}],
  ['','Elle a faim, et toi aussi. La boulangerie sent très bon.',{acte:'part'}]]},
 {id:'brioche',ch:1,t:'service',quoi:'brioche',a:'perrine',but:'Trouve un coup de main à donner chez Perrine, la boulangère',dit:[
  ['perrine','Des bras libres ! … Et des jambes, à ce que je vois.'],
  ['perrine','Cette brioche doit être sur le quai avant que la capitaine s’impatiente. Tu la portes, tiède ?']],
  apres:[['maelle','Montre tes mains… Aïe. Garin vend des gants, sur la place : dis-lui que je t’envoie.']]},
 {id:'gants',ch:1,t:'achat',quoi:'gants',prix:30,a:'garin',but:'Achète des gants à Garin, le forgeron',dit:[
  ['garin','Hm.'],
  ['garin','Des mains nues, ça finit en doigts perdus.'],
  ['garin','Ces gants ont déjà servi. Leur ancien maître a encore tous ses doigts.']],
  apres:[['garin','Ferme le poing. … Hm.',{cam:'toi',geste:'joie'}],['','De la part de Garin, c’est un discours.',{cam:'toi'}],['garin','Dehors, une dame avec un balai te cherche. Elle n’a pas l’air de rire.']]},
 {id:'perrette',ch:1,t:'combat',rival:'perrette',but:'Perrette te cherche sur la place, balai en main',ou:[8.6,68.7,2.5],dit:[
  ['rival','C’est toi qui m’as laissé toute cette paille sur le sable ?'],
  ['rival','Vingt minutes, j’ai balayé ! On va régler ça à la lance.']],
  perdu:'Et maintenant, tu as des traces de sable partout. Debout, on recommence.',
  gagne:[['rival','Bon. Tu te bats mieux que tu ne ranges.'],['rival','La rousse de la fontaine demande après toi. Elle tient une épée, maintenant.']]},
 {id:'ronce1',ch:1,t:'combat',rival:'ronce1',but:'Ronce t’attend près de la fontaine',ou:[2.4,61.9,2.5],dit:[
  ['rival','Des gants ! On devient chic.'],
  ['rival','Un grand type n’avait plus besoin de son épée, enfin, plus maintenant. On essaie ?']],
  perdu:'Relève-toi. Je ne vais pas raconter que j’ai battu quelqu’un d’assis.',
  gagne:[['rival','Pff, la lumière. J’avais la lumière dans les yeux.'],['rival','Dame Brune prend un élève aux Lices, un seul. Alors moi, j’y vais en courant.',{acte:'part'}]]},
 // ==== Chapitre 2 ==================================================================================
 {id:'brune',ch:2,t:'parle',a:'brune',but:'Va voir Dame Brune, la maîtresse d’armes, aux Lices',dit:[
  ['brune','Des bras en guimauve et des pieds de canard. J’ai vu pire, une fois.'],
  ['brune','Ronce est arrivée avant toi, de trois pas. Je vous prends tous les deux, vous m’userez moins vite.'],
  ['brune','Trois passes à la quintaine. Rapporte-moi trois points, et on parlera d’armes.']]},
 {id:'quintaine',ch:2,t:'jeu',quoi:'quintaine',besoin:3,but:'Marque trois points à la quintaine',ou:[-36.9,78.6,1.6],apres:[
  ['brune','Tu es encore à cheval. C’est déjà mieux que Josse.'],
  ['brune','Justement, le voilà. Il en est à sa neuvième année, sois aimable.']]},
 {id:'josse',ch:2,t:'combat',rival:'josse',but:'Affronte Josse, l’élève le plus ancien',ou:[-31.2,66.4,2.5],dit:[
  ['rival','Bonjour, bonjour, bonjour !'],
  ['rival','Je frappe à droite, à droite, et… non, je ne dis rien, rien, rien.']],
  perdu:'Encore une fois, deux fois, trois fois ?',
  gagne:[['rival','Bravo, bravo, bra… aïe.'],['brune','Un noble traîne près du râtelier. Il cherche un combat, et un peu de monnaie.']]},
 {id:'adhemar',ch:2,t:'combat',rival:'adhemar',but:'Un noble te cherche, aux Lices',ou:[-30.6,68.9,2.5],don:'plastron',dit:[
  ['rival','Admire ce plastron. Je n’ai pas fini de le payer.'],
  ['rival','Je le joue contre toi. D’ailleurs, si on me demande, tu ne m’as pas vu.'],
  ['brune','Il parie toujours, il perd toujours. Concentre-toi.']],
  perdu:'Tiens, j’ai gagné ? Il doit y avoir une erreur, recommençons.',
  gagne:[['rival','Prends-le. De toute façon, il n’était à moi qu’à moitié.'],['brune','Bien. Montre-moi ton arme. … Non, cache-la, et va voir Garin.']]},
 {id:'affute',ch:2,t:'forge',etat:1,prix:40,a:'garin',but:'Fais dérouiller ton arme chez Garin',dit:[
  ['garin','Donne.'],
  ['garin','Hm, elle a dormi dans un étang. Pour quarante pièces, elle coupera autre chose que la conversation.']],
  apres:[['garin','Elle ne sera jamais belle. Elle sera honnête.',{cam:'toi',geste:'joie'}],['garin','Essaie-la à côté, sur Mère Taloche. Elle prête ses joues.']]},
 {id:'taloche',ch:2,t:'combat',rival:'taloche',but:'Mère Taloche t’attend devant la taverne',ou:'taverne',dit:[
  ['rival','Ton arme, tu la gardes. Moi, j’ai mes mains.'],
  ['rival','Trente ans que je mets les gens dehors. Tu verras, on s’y fait.']],
  perdu:'Allez, debout, je te garde une soupe. Après, on recommence.',
  gagne:[['rival','Tu as la joue solide. Passe manger, un de ces soirs.'],['rival','Mais ces genoux tout nus, ça me fait froid. Garin a des jambières, juste à côté.']]},
 {id:'jambes',ch:2,t:'achat',quoi:'jambes',prix:45,a:'garin',but:'Achète des jambières chez Garin',dit:[
  ['garin','Un beau plastron, et des genoux à l’air. Hm.'],
  ['garin','Des jambières. Pas de la même paire, mais de la même famille.']],
  apres:[['garin','Marche, tourne. … Hm, va.',{cam:'toi',geste:'joie'}],['garin','La rousse est passée. Elle t’attend aux Lices, et elle brille.']]},
 {id:'ronce2',ch:2,t:'combat',rival:'ronce2',but:'Ronce veut sa revanche, aux Lices',ou:[-31.4,66.2,2.5],dit:[
  ['rival','Un plastron, toi aussi ! On dirait deux théières.'],
  ['rival','Dame Brune regarde. Alors si je gagne, tu gémis un peu, d’accord ?']],
  perdu:'Tu n’as pas gémi. Allez, encore une.',
  gagne:[['rival','D’accord, d’accord. Je compte très mal, de toute façon.']]},
 {id:'cape',ch:2,t:'don',quoi:'cape',a:'brune',but:'Retrouve Dame Brune',dit:[
  ['brune','Mes élèves portent une cape. Comme ça, je vous repère de loin quand vous tombez.']],
  apres:[['brune','La nuit, quelqu’un s’entraîne dans l’arène. On l’appelle le Veilleur, et personne ne l’a jamais fait plier.'],
  ['brune','Moi, je dors, la nuit. Comme tout le monde.',{choix:[['Vous avez l’air fatiguée','Au travail.'],['Bonne nuit, alors','… Au travail.']]}],
  ['brune','Et fais-toi des amis. À la taverne, Gros-Louis cherche un bras à tordre.']]},
 // ==== Chapitre 3 ==================================================================================
 {id:'bras',ch:3,t:'jeu',quoi:'bras',besoin:1,but:'Bats Gros-Louis au bras de fer, à la taverne',ou:'taverne',apres:[
  ['groslouis','Bon. Tu as des bras, sous tes gants.'],
  ['groslouis','La capitaine Maëlle a perdu trois caisses, au port. Va la voir, dis que je t’envoie.']]},
 {id:'maelle',ch:3,t:'parle',a:'maelle',but:'La capitaine Maëlle cherche quelqu’un de solide, au port',dit:[
  ['maelle','Gros-Louis dit que tu tiens bon. Trois caisses ont quitté mon bateau, sans prévenir.'],
  ['maelle','Sur le quai, personne ne parle aux inconnus. Pêche un peu avec Goulven, et tu n’en seras plus un.']]},
 {id:'peche',ch:3,t:'jeu',quoi:'peche',besoin:1,but:'Pêche une prise au bout du ponton',ou:[50.2,76,1.6],apres:[
  ['goulven','Ça a mordu.'],
  ['goulven','Tu pêches comme tu te tiens : de travers. Je t’aime bien.'],
  ['goulven','Les caisses, demande à Loïc. Il les porte, et il n’a pas l’air fier.']]},
 {id:'loic',ch:3,t:'combat',rival:'loic',but:'Trouve Loïc, le docker, sur le quai',ou:[31.4,58.6,2.5],dit:[
  ['rival','Sur mon quai, on pose des caisses. On ne pose pas de questions.'],
  ['rival','Et là, je sens venir une question.']],
  perdu:'Pas de question, c’est mieux. Si tu insistes, je suis là.',
  gagne:[['rival','Les caisses, c’est Riffaud et Raffut. Moi, je les porte, c’est tout.']]},
 {id:'riffaud',ch:3,t:'combat',rival:'riffaud',but:'Coince Riffaud et Raffut, au bout du quai',ou:[31.6,81.4,2.5],dit:[
  ['rival','On est deux.'],
  ['rival','Raffut dit qu’on est plusieurs, même. Il compte mal, mais il tape bien.']],
  perdu:'Deux contre un, c’est un métier. Reviens quand tu veux.',
  gagne:[['rival','C’est la Murène qui paie ! Et elle paie mal, si tu veux savoir.']]},
 {id:'murene',ch:3,t:'combat',rival:'murene',but:'La Murène attend sur le ponton',ou:[41.5,76,2.4],don:'casque',dit:[
  ['rival','Tu as fait fuir mes porteurs, mes clients et mes mouettes.'],
  ['rival','Les mouettes, je peux pardonner. Viens.']],
  perdu:'Voilà. C’est calme, de nouveau.',
  gagne:[['rival','Reprends tes caisses. La troisième sent le hareng, je te préviens.'],['maelle','Sous la paille, il y a un casque, garde-le. Il a une bosse, elle est d’origine.']]},
 {id:'ronce3',ch:3,t:'combat',rival:'ronce3',but:'Ronce boude au bord du quai',ou:[33.2,71.2,2.5],dit:[
  ['rival','Tu règles les affaires des autres, maintenant ? C’est noble, et c’est agaçant.'],
  ['rival','Moi aussi, j’ai un casque, et il n’a pas de bosse. On remédie à ça ?']],
  perdu:'Et voilà une deuxième bosse, elle te va bien. Encore ?',
  gagne:[['rival','Bon, trois. Je commence à croire que ce n’est pas la lumière.'],['rival','Garde de la place, au tournoi. Je veux que ce soit toi.',{acte:'part'}]]},
 {id:'ecu',ch:3,t:'don',quoi:'ecu',a:'maelle',but:'Maëlle a quelque chose pour toi',dit:[
  ['maelle','Un couvercle de baril, cerclé de fer. Mes marins appellent ça un écu, quand je n’écoute pas.']]},
 {id:'chien',ch:3,t:'don',quoi:'chien',but:'Quelqu’un te suit',dit:[
  ['','Un chien mouillé te suit depuis le ponton. Il a l’air d’avoir pris une décision.',{acte:'chien',cam:'toi'}],
  ['','Il s’appelle Biscuit. C’est écrit sur le biscuit qu’il a volé.',{cam:'toi',geste:'joie'}]]},
 // ==== Chapitre 4 ==================================================================================
 {id:'eudes4',ch:4,t:'parle',a:'garde2',but:'Eudes veut te parler, devant l’hôtel de ville',dit:[
  ['garde2','Tu dors encore sur le banc de la place ? Le banc se plaint.'],
  ['garde2','La maison de la place est vide. Elle est à Grippe-Sou, comme tout ce qui grince par ici.']]},
 {id:'cornebique',ch:4,t:'combat',rival:'cornebique',but:'Va voir la maison à louer, sur la place',ou:'logis',dit:[
  ['rival','Pas de visite ! Maître Grippe-Sou a dit : pas de visite, et surtout pas de chien.'],
  ['rival','Mes chèvres gardent mieux que moi. Mais elles sont en pause.']],
  perdu:'Même mes chèvres tapent plus fort. Reviens quand tu les auras battues.',
  gagne:[['rival','Bon, visite. Mais essuie tes pieds, et ceux du chien.']]},
 {id:'ysengrine',ch:4,t:'combat',rival:'ysengrine',but:'Quelqu’un te suit, sous l’arche de la rue des Bannières',ou:[.5,54.2,2.5],dit:[
  ['rival','On m’a payée pour te faire peur. Bouh.'],
  ['rival','Ça n’a pas l’air de marcher. Passons à la formule complète.']],
  perdu:'Satisfaction garantie. On recommence, c’est le même prix.',
  gagne:[['rival','Je le rembourserai. À moitié.'],['rival','Il envoie les huissiers, demain. Ils sont deux, et ils n’ont pas d’humour.']]},
 {id:'huissiers',ch:4,t:'combat',rival:'saisie',but:'Les huissiers t’attendent, devant le tableau de la place',ou:[-2.6,59.4,2.6],dit:[
  ['rival','Maître Saisie, et mon confrère, Maître Reprise. Nous avons un papier.'],
  ['rival','Il dit que tu nous dois une maison que tu n’as pas.'],
  ['','Deux contre toi, ça ne se fait pas, dit Ronce en arrivant. Sauf si elle vient aussi.',{cam:'toi'}]],
  perdu:'Nous repasserons. Nous repassons toujours.',
  gagne:[['rival','Le papier dit aussi que nous pouvons nous tromper. En bas, en petit.']]},
 {id:'grippesou',ch:4,t:'combat',rival:'grippesou',but:'Affronte Grippe-Sou pour la maison',ou:'logis',don:'clef',dit:[
  ['rival','Cette maison est à moi, et cette place aussi. Ce duel, je l’ai payé d’avance.'],
  ['rival','Si tu gagnes, tu as la clef. Si je gagne, tu repeins mes volets.']],
  perdu:'Bleu ciel, les volets. Ou bien on recommence, si tu préfères.',
  gagne:[['rival','Prends la clef. Le toit fuit, l’escalier grince et la voisine chante, bon courage.']]},
 {id:'maison',ch:4,t:'maison',but:'Ouvre la porte de ta maison',ou:'logis',dit:[
  ['','Une table, un lit, une araignée. C’est chez toi.'],
  ['','L’araignée était là avant. On trouvera un arrangement.'],
  ['','Sur la table, un mot de Sœur Isaure : « C’est prêt. Viens vite, il s’impatiente. »']]},
 {id:'cimier',ch:4,t:'don',quoi:'cimier',a:'isaure',but:'Sœur Isaure t’attend, au Heaume d’Argent',dit:[
  ['isaure','Un casque sans cimier, c’est une soupe sans pain.'],
  ['isaure','Je l’ai cousu cette nuit. Il est un peu fier, tu lui apprendras.'],
  ['isaure','Et passe voir Aubin. Il a une idée. Il en a toujours une.']]},
 {id:'entree',ch:4,t:'don',quoi:'entree',a:'aubin',but:'Aubin a une idée pour ton entrée en lice',dit:[
  ['aubin','Avis à tous ! Euh… avis à toi : on n’entre pas au tournoi en regardant ses pieds.'],
  ['aubin','J’ai prévenu les tambours. Essaie d’arriver en même temps qu’eux.'],
  ['aubin','Et file t’inscrire ! Clarisse a posé son tableau près de l’estrade.']]},
 // ==== Chapitre 5 ==================================================================================
 {id:'clarisse',ch:5,poses:tableau,t:'parle',a:'clarisse',but:'Inscris-toi au Grand Tournoi, auprès de Clarisse',dit:[
  ['clarisse','Les inscriptions sont closes depuis hier. … Ah, c’est toi, alors elles rouvrent.'],
  ['clarisse','Seize noms au tableau. À la fin il n’en reste qu’un, et moi j’ai mal au poignet.'],
  ['clarisse','Ton arme a vu du pays, dis donc. Garin t’attend avant le premier tour.']]},
 {id:'neuve',ch:5,poses:tableau,t:'forge',etat:2,prix:60,a:'garin',but:'Garin veut revoir ton arme avant le tournoi',dit:[
  ['garin','Ta vieille ferraille. Donne.'],
  ['garin','Soixante pièces. J’y passe la nuit, et tu ne la reconnaîtras pas.']],
  apres:[['garin','Voilà, c’est la même. J’ai seulement enlevé ce qui n’était pas elle.',{cam:'toi',geste:'joie'}],['','C’est le plus long discours de Garin. Il s’assoit.',{cam:'toi'}]]},
 {id:'blanchefleur',ch:5,poses:tableau,t:'combat',rival:'blanchefleur',but:'Premier tour : Blanchefleur',ou:[2.2,71.6,2.5],dit:[
  ['rival','Je te prie de bien vouloir tomber. Merci d’avance.'],
  ['clarisse','Premier tour ! Les excuses se font après.']],
  perdu:'Oh, je suis navrée. Veux-tu réessayer ?',
  gagne:[['rival','C’était très bien frappé. Pardon, bravo.']]},
 {id:'boniface',ch:5,poses:tableau,t:'combat',rival:'boniface',but:'Quart de finale : Frère Boniface',ou:[-2.4,71.8,2.5],dit:[
  ['rival','La paix soit avec toi.'],
  ['rival','Le marteau aussi, dans un petit instant.']],
  perdu:'Je prierai pour ton casque. Relève-toi, mon marteau a encore faim.',
  gagne:[['rival','Amen. Quelqu’un a vu ma sandale ?']]},
 {id:'ronce4',ch:5,poses:tableau,t:'combat',rival:'ronce4',but:'Demi-finale : Ronce',ou:[2.4,61.9,2.5],dit:[
  ['rival','On avait dit : sans rancune.'],
  ['rival','Alors fais de ton mieux. Sinon, là, j’en aurai.']],
  perdu:'Non, pas comme ça. Relève-toi, et recommence pour de vrai.',
  gagne:[['rival','J’étais prête, cette fois. Toi, tu l’étais encore plus.'],['rival','Gagne-la, cette coupe. Que je puisse dire que je n’ai perdu que contre elle.']]},
 {id:'galeran',ch:5,poses:tableau,t:'combat',rival:'galeran',but:'La finale : Messire Galéran',ou:[.2,72.4,2.5],don:'coupe',dit:[
  ['rival','Quarante-deux combats, quarante-deux victoires. J’ai aussi gagné aux dés.'],
  ['clarisse','La finale ! Que les tambours tiennent bon, moi je m’assois.']],
  perdu:'Quarante-trois. Mais je t’en prie, essaie encore.',
  gagne:[['rival','Quarante-deux victoires, et une défaite. Tiens, ça fait du bien.'],['aubin','AVIS À TOUS, la coupe est à {nom} ! À tous, à tous, à tous !',{geste:'joie'}],['','Cette nuit-là, la ville dort. Devant l’arène, une lanterne est allumée.',{acte:'nuit',cam:[0,2.2,40,0,2.6,30,55]}]]},
 {id:'veilleur',ch:5,t:'combat',rival:'veilleur',but:'Une lanterne brille devant l’arène',ou:[-1.1,31.7,2.6],don:'ecole',dit:[
  ['rival','…'],
  ['rival','Quelqu’un avec un nom, enfin. Entre.']],
  perdu:'Bloquer, c’est bien. Bloquer au dernier moment, c’est mieux.',
  gagne:[['','Le Veilleur pose un genou à terre. Puis il ôte son casque.',{cam:'rival',acte:'devoile'}],['rival','Je dors, la nuit. Comme tout le monde.',{qui:'Dame Brune, le Veilleur'}],['rival','Vingt ans que j’attends quelqu’un qui me fasse poser un genou. Tu en as mis, du temps.',{qui:'Dame Brune, le Veilleur'}],['rival','Demain, c’est toi qui tiens l’école. Moi, je vais enfin dormir pour de vrai.',{qui:'Dame Brune, le Veilleur'}]]},
 {id:'fin',ch:5,t:'fin',but:'Ton histoire est écrite. La ville est à toi',dit:[
  ['','Un matin, sur le sentier, quelqu’un arrive à pied. En braies.',{cam:[33,2.6,17.6,22,1.75,31],acte:'nouveau'}],
  ['','Eudes ouvre un œil. « Halte… oh non, encore. »',{cam:camPorte}],
  ['','Tu poses ton arme, et tu vas lui montrer où l’on ramasse la première.',{cam:'toi',geste:'joie'}]]}]
 // Ce que l'on écrit sous une première arme.
 R9.armes={
  sword:{nom:['Épée rouillée','Épée dérouillée','Ton épée'],mot:'Ébréchée, un peu tordue, et bandée comme un vieux genou. Mais c’est la tienne.'},
  axe:{nom:['Hache rouillée','Hache dérouillée','Ta hache'],mot:'Elle a surtout coupé du bois. Mal. Avec toi, elle va voir du pays.'},
  spear:{nom:['Lance rouillée','Lance dérouillée','Ta lance'],mot:'Un manche à balai qui a réussi sa vie. Et qui porte loin.'},
  hammer:{nom:['Marteau rouillé','Marteau dérouillé','Ton marteau'],mot:'Il enfonce les clous, les portes et les discussions. Lentement, mais bien.'}}
 // Ce que l'on gagne : nom, phrase.
 R9.dons={
  gants:['Des gants ferrés','Tes mains ne craignent plus grand-chose.'],plastron:['Un beau plastron','À moitié payé. L’autre moitié, c’est le problème d’un autre.'],jambes:['Des jambières','Deux genoux de moins à protéger.'],
  casque:['Un casque, avec sa bosse','La bosse est d’origine.'],ecu:['Un écu','Autrefois, il fermait un baril de harengs.'],cape:['La cape des élèves','Pour qu’on te voie tomber de loin. Ou pas.'],cimier:['Un cimier','Il est un peu fier.'],
  chien:['Biscuit, le chien','Il t’a choisi une bonne fois.'],clef:['La clef de la maison','Elle grince. C’est normal.'],entree:['Une entrée avec tambours','Essaie d’arriver en même temps qu’eux.'],coupe:['La coupe du Grand Tournoi','Ton nom y tient juste. Et une couronne pour ton casque.'],ecole:['L’école d’armes, et le casque du Veilleur','Première leçon demain, à l’aube.']}
 // Ce qu'on te dit quand ce n'est pas encore pour toi.
 R9.refus={ville:['Eudes, garde','La ville reste fermée tant qu’Aubin n’a pas ton nom. Et ton nom, il se gagne.'],logis:['La maison vide','La porte est fermée. Dans la poussière, une araignée a écrit : À LOUER.'],tournoi:['Clarisse, arbitre du Tournoi','Le tournoi, ce sera ton dernier chapitre. Reviens avec un casque et un toit.'],gala:['Aubin, héraut','Le Grand Tournoi se prépare. Tu y auras ta place, au bon moment.'],monture:['Basile, oiseleur','Un cheval, à toi ? Il lui faudrait une écurie. Commence par une maison.']}
 // Pour gagner quelques pièces, quand il en manque.
 R9.manque=['Il te manque {n} pièces. Rends un service en ville, ou va pêcher.','Garin tend la main, la regarde, et la referme. Il manque {n} pièces.']
 return R9
})()
Object.assign(figures9,recit9.visages)
// Titre, victoires, duels et série de chacun, pour les écriteaux (presente.js).
Object.assign(roles9,{'Colin Paille-au-Nez':'Valet de ferme|0|1|0','Perrette Manche-à-Balai':'Balayeuse des gradins|3|9|0','Ronce':'Arrivée ce matin|1|1|1','Josse Trois-Fois':'Élève depuis neuf ans|9|27|0','Mère Taloche':'Ordre et paix à la taverne|212|214|40','Sire Adhémar de Courte-Bourse':'Noble, à crédit|2|31|0',
 'Loïc Tape-Dur':'Docker du quai|18|26|2','Riffaud':'Jumeau, l’aîné|14|22|2','Raffut':'Jumeau, le cadet|14|22|2','La Murène':'Ombre du port|33|37|9','Père Cornebique':'Gardien de chèvres|21|33|1','Dame Ysengrine':'Fait peur, sur commande|39|46|5','Maître Saisie':'Huissier, le matin|51|60|6','Maître Reprise':'Huissier, l’après-midi|51|60|6','Enguerrand Grippe-Sou':'Propriétaire|44|48|11',
 'Blanchefleur de Haute-Tour':'Première au tableau|58|64|8','Frère Boniface':'Moine, main lourde|63|70|7','Messire Galéran':'L’Invaincu|42|42|42','Le Veilleur':'Personne n’a vu son visage|300|300|300'})
//@@ recit.js
'use strict'
// Le mode Histoire. On arrive à Heaumebourg en braies, sans arme et sans une pièce ; vingt combats plus tard, on tient l'école d'armes.
// Le livre (recit-textes.js) dit les pas dans l'ordre ; ce fichier les joue : la ligne d'objectif et le fil d'or, les petites scènes, les rivaux que l'on
// rencontre en ville puis dans l'arène, ce que l'on y gagne. Une seule règle à part : on y porte ce que l'on a (nippes.js). Mêmes coups, même vie, même énergie pour tous.
//   recit.on            la partie en cours est celle de l'histoire (parties.js)      recit.etat      le carnet : pas, pièces, armes, combats gagnés
//   recit.entrer()      depuis le menu ; reprend où l'on en était                     recit.sortir()  rend la partie libre
//   recit.etiquette()   ce que la planche du menu écrit sous « Histoire »             recit.duel      le combat en cours, s'il est de l'histoire
// Perdre ne coûte rien : on retente tout de suite, et après deux défaites le rival baisse un peu sa garde, sans le dire.
const recit={duel:null,etat:null}
{
 const J=recit,N=nippes,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body,rang=id=>PAS.findIndex(p=>p.id===id)
 Object.defineProperty(J,'on',{get:()=>partie.courante==='histoire'})
 // ---- Le carnet de l'histoire --------------------------------------------------------------------------------
 const neuf=()=>({v:1,pas:PAS[0].id,pieces:{},armes:{},arme:'',gagnes:{},echecs:{},dits:{},ouvert:0,clef:0,carte:0,fini:0,reflet:0})
 const lire=v=>{
  const o=neuf();if(!v||typeof v!=='object'||Array.isArray(v))return o
  const table=(q,ok)=>Object.fromEntries(Object.entries(q&&typeof q==='object'&&!Array.isArray(q)?q:{}).filter(([k,n])=>ok(k)&&Number.isFinite(+n)).map(([k,n])=>[k,clamp(floor(+n),0,999)]))
  if(rang(v.pas)>=0)o.pas=v.pas;o.pieces=table(v.pieces,k=>k in N.noms);o.armes=table(v.armes,k=>weaponStats[k]&&k!=='hands');for(const k in o.armes)o.armes[k]=min(2,o.armes[k]);if(o.armes[v.arme]!==undefined)o.arme=v.arme
  o.gagnes=table(v.gagnes,k=>rang(k)>=0);o.echecs=table(v.echecs,k=>rang(k)>=0);o.dits=table(v.dits,k=>rang(k)>=0);for(const k of ['ouvert','clef','carte','fini','reflet'])o[k]=clamp(floor(+v[k]||0),0,9);return o
 }
 let E=J.etat=neuf();partie.volet('recit',v=>{E=J.etat=lire(v)},()=>J.on?E:undefined)
 const garder=()=>keep.set('recit',E),P=()=>PAS[max(0,rang(E.pas))],apres=id=>rang(E.pas)>rang(id)
 const ailleurs=()=>{const ici=partie.courante;partie.courante='histoire';const v=keep.get('recit',null);partie.courante=ici;return lire(v)}
 J.etiquette=()=>{if(!partie.commencee('histoire'))return 'Commencer';const e=J.on?E:ailleurs();return e.fini?'La ville est à toi':'Reprendre · chapitre '+PAS[rang(e.pas)].ch}
 // Les pièces de la bourse et celles du carnet disent la même chose : une arme gagnée est la première que l'on possède, et la seule.
 const accorder=()=>{if(!J.on)return;const L=Object.keys(E.armes);if(E.arme){purse.owned.arme=[...new Set([...L,...purse.owned.arme.filter(k=>k!=='sword'||L.includes('sword'))])];if(!purse.owned.arme.includes(purse.worn.arme))purse.worn.arme=E.arme}}
 // En dehors de l'histoire, tout redevient comme avant : armure entière, râteliers neufs, épée offerte.
 const prixEpee=70,habiller=()=>{
  if(!J.on){if(typeof debut13==='object'&&debut13.actif())return;for(const p of [...fighters,b])if(p.nippes||p.etatArme!=null){p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}if(N.rateliers<2)N.ranger(2);wares.arme.items.sword.price=0;return}
  accorder();wares.arme.items.sword.price=prixEpee;a.armeVille=E.arme;a.etatArme=E.arme?E.armes[E.arme]:undefined;N.mettre(a,E.pieces)}
 // ---- Entrer, sortir ---------------------------------------------------------------------------------------------
 // La manette vise aussi le choix de la première arme (manette.js se charge après nous).
 let visee9=false;const aLaManette=()=>{if(visee9||typeof manette!=='object')return;visee9=true;manette.plans.unshift(()=>butin||null)}
 let attend13=false // la question de la barque est posée : le pas se mettra en route après la réponse
 J.entrer=()=>{aLaManette()
  const neuve=!partie.commencee('histoire');if(neuve)partie.vierge.bourse={coins:0,name:[...purse.name]};
  if(!J.on)partie.entrer('histoire');J.duel=null;foeLook=null;if(!roam.active)roam.enter();mend(a);const p=P();placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));poser();ciel9(cielA,true);
  // Qui a commencé avant la barque garde sa tête ; on lui propose d'y passer, une seule fois (reflet.js).
  if(!neuve&&!E.reflet){E.reflet=1;garder();attend13=true;reflet13.proposer(()=>reflet13.ouvrir({retouche:true,voile:true,fin(){placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));habiller()}}),hush)}else lancer();return neuve}
 J.sortir=()=>{if(!J.on)return false;fermer();J.duel=null;foeLook=null;ranger9();partie.sortir();habiller();mood=keep.get('heure','auto');if(!moods[mood])mood='auto';marquer();return true}
 J.effacer=()=>{if(J.on)J.sortir();partie.effacer('histoire');E=J.etat=neuf()}
 const marquer=()=>{if(!dom)return;const c=document.body.classList;c.toggle('histoire9',J.on);c.toggle('sansville9',J.on&&!E.ouvert);if(!J.on)ecrire('')}
 listeners.push((name,e)=>{if(name==='partie'){habiller();marquer()}})
 const placer=(x,z,h)=>{const w=toWorld(x,z);dismount(a,true);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+(h??PI)});here={x,z};a.floor=here.z>19.4?ground(x,z):level(w.x,w.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;setOutside(z>25);seen=''}
 // ---- Qui est où ----------------------------------------------------------------------------------------------------
 const chez={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'},postes=new Map(),tenus=new Set()
 // Ceux que l'histoire attend ne rentrent pas chez eux : leur journée s'arrête, le temps qu'on leur parle (journees.js).
 {const v0=vieDuJour;vieDuJour=function(n,d){return tenus.has(n.id)?false:v0(n,d)}}
 // Tenir quelqu'un à une place, le temps d'une scène ; il retrouve la sienne ensuite.
 const poster=(id,x,z,h)=>{const n=typeof personne==='function'&&personne(id);if(!n)return null
  if(!postes.has(id))postes.set(id,{x:n.x,z:n.z,h:n.h,turn:n.turn,haut:n.haut,fixe:n.fixe,fixe0:n.fixe0,siege:n.siege,assis:n.assis,poste7:n.poste7&&{...n.poste7}})
  n.poste7={x,z,h,haut:0,siege:0,assis:false};Object.assign(n,{x,z,h,turn:h,haut:0,fixe:true,fixe0:true,siege:0,assis:false,absent:false,voile:1,but:null,cible:null,cause:null,vx:0,vz:0});tenus.add(id);if(n.jour)auPoste7(n);return n}
 const rendre9=id=>{const o=postes.get(id),n=o&&personne(id);if(!n)return;postes.delete(id);tenus.delete(id);const p=o.poste7||{x:o.x,z:o.z,h:o.turn??o.h,haut:o.haut||0,siege:o.siege,assis:o.assis};Object.assign(n,o,{poste7:n.jour?p:undefined,fixe0:n.jour?o.fixe0??o.fixe:undefined,absent:false});if(n.jour)auPoste7(n)}
 // Celui que l'on cherche est à son poste, quelle que soit l'heure.
 const retenir=id=>{const n=typeof personne==='function'&&personne(id);if(!n)return null;tenus.add(id);if(!postes.has(id)&&n.jour&&!n.jour.dedans&&(n.jour.etat!=='poste'||n.absent)){if(n.guet&&typeof veille7==='function')veille7(n,false);auPoste7(n)}return n}
 const lieuDe=k=>{ // un lieu ou quelqu'un, en repère de ville : [x, z, rayon]
  if(Array.isArray(k))return [k[0],k[1],k[2]||2.2];const s=chez[k]&&!postes.has(k)&&shops.find(s=>s.id===chez[k]);if(s)return [s.x,s.z,1.9]
  const D=doors.find(d=>d.id===k);if(D)return [D.x,D.z,k==='logis'?1.8:2.2];const n=typeof personne==='function'&&personne(k);return n?[n.x,n.z,2.4]:null}
 // ---- Le rival, debout en ville : le même chevalier que l'on retrouvera dans l'arène -------------------------------------
 let acteur=null,tag=null
 const lever9=(id,[x,z],h,q)=>{if(!L9.rivaux[id])return;const r={...L9.rivaux[id],...q};b.enVille=true;Object.assign(b,{k:'',u:0,air:null,carry:null,loot:null,alt:0,force:0,block:0,flash:0,wobble:0,tuck:0,balance:0,sol:null,calm:1,salute:0,armed:false,pose:null,point:null})
  mend(b);dress(b,{...starter,...r.tenue});if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom));b.armeVille=r.arme;b.etatArme=r.arme==='hands'?undefined:r.etat;N.mettre(b,r.pieces);b.armed=false;equip(b,'sword');b.armed=false
  const w=toWorld(x,z);Object.assign(b,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,floor:ground(x,z),h:gateAngle+(h??0),v:0,walk:0});for(const l of b.legs){l.px=null;l.swing=null}b.cape.reset?.();b.root.traverse(o=>{if(!o.isLight)o.layers.enable(0)});b.root.visible=true;b.shadow.visible=true
  acteur={id,r,x,z,h:h??null,va:null};b.root.position.set(b.x,b.floor,b.z);if(!film)anneaux(true)}
 const coucher=()=>{if(!acteur)return;acteur=null;if(!film)anneaux(true);b.enVille=false;b.shadow.visible=false;if(roam.active){Object.assign(b,{x:-60*gS,z:-60*gC,floor:0});b.root.position.set(b.x,-40,b.z);b.root.traverse(o=>{if(!o.isLight)o.layers.disable(0)})}if(tag)tag.style.display='none'}
 const jouerActeur=d=>{const o=acteur;if(!o)return;b.prevX=b.x;b.prevZ=b.z;b.salute=max(0,(b.salute||0)-d)
  if(o.va){const [X,Z,v,fin]=o.va,dx=X-o.x,dz=Z-o.z,L=hypot(dx,dz);if(L<.12){o.va=null;fin?.()}else{const s=min(L,v*d);o.x+=dx/L*s;o.z+=dz/L*s;const w=toWorld(o.x,o.z);b.x=w.x;b.z=w.z;b.floor=ground(o.x,o.z);b.h+=angleDiff(gateAngle+atan2(-dx,-dz),b.h)*min(1,d*8)}}
  if(!acteur)return;if(!o.va){const L=dist(a,b),vers=L<9?angle(b,a):o.h!==null?gateAngle+o.h:b.h;b.h+=angleDiff(vers,b.h)*min(1,d*3.4)
   const manque=1.15-L;if(manque>0&&!film){const h=angle(b,a);a.x-=sin(h)*manque*.6;a.z-=cos(h)*manque*.6}}
  animate(b,d);b.root.updateMatrixWorld(true)}
 J.acteur=()=>acteur
 // Le nom, au-dessus de sa tête, tant que l'on ne se parle pas.
 const nommer=()=>{if(!dom)return;const o=acteur,on=o&&!speech&&!sheet&&!pastime&&!roomNow&&dist(a,b)<16;if(!on){if(tag)tag.style.display='none';return}
  if(!tag){tag=make('div','tag recit9');$('#tags').append?.(tag)}if(tag.nom9!==o.r.nom){tag.nom9=o.r.nom;tag.replaceChildren(o.r.nom,make('small','',o.r.titre))}
  vue9.set(b.x,b.floor+(b.nippes?.casque?2.5:2.32),b.z).project(camera);const vu=vue9.z<1&&abs(vue9.x)<1.1&&abs(vue9.y)<1.1;tag.style.display=vu?'block':'none';if(vu)tag.style.transform=`translate(${((vue9.x+1)*innerWidth/2).toFixed(1)}px,${((1-vue9.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`}
 const vue9=V()
 // ---- La barrière de la rue ---------------------------------------------------------------------------------------------
 let barriere=null
 const batirBarriere=()=>{if(barriere||!builtTown)return;const z=L9.porte.z,x0=mid(z),g=group(town,x0,ground(x0,z),z),M=new Mason(),bois=0x7a4a2c,fer=0x3a3f4a
  // Un poteau de chaque côté, un contrepoids de pierre, une perche rayée ; à gauche, le pupitre d'Aubin et son registre ouvert.
  for(const f of [-1,1]){M.box(f*2.18,.62,0,.17,1.24,.17,bois,11);M.box(f*2.18,1.27,0,.23,.07,.23,fer);M.ball(f*2.18,1.37,0,.075,.075,.075,brass,0,9);M.box(f*2.18,.06,0,.3,.12,.3,0x9a8a72,3)}
  const ax=L9.porte.aubin[0]-x0,az=L9.porte.aubin[1]-z-.62;M.at(ax,0,az,.15,()=>{M.box(0,.42,0,.1,.84,.1,bois,11);M.box(0,.03,0,.42,.06,.36,bois,11);M.at(0,.92,0,0,()=>{M.box(0,0,0,.62,.05,.44,bois,11);M.box(0,-.02,-.2,.62,.09,.03,bois,11);for(const f of [-1,1])M.at(f*.135,.05,0,0,()=>M.box(0,0,0,.26,.05,.34,0xf6ead0,9),{rz:f*.09});M.box(0,.045,0,.03,.04,.36,0x7a1f1c,9)},{rx:.42})})
  post(x0+ax,z+az,.34);M.build(g);const pivot=group(g,-2.18,1.06,-.13),B=new Mason();for(let i=0;i<11;i++)B.cyl(.12+i*.42,0,0,.052,.052,.42,i%2?0xf6ead0:0xb52a2a,0,10,{rz:PI/2});B.box(-.34,0,0,.5,.1,.1,bois,11);B.box(-.58,-.02,0,.26,.34,.3,0x8f8577,3);B.cyl(-.0,0,0,.09,.09,.2,fer,0,10,{rx:PI/2});B.box(2.3,-.24,.0,.62,.34,.035,0xead6a6,9);for(const q of [-.24,.24])B.box(2.3+q,-.05,0,.02,.1,.02,fer)
  B.build(pivot);barriere={g,pivot,ouvre:0,but:0,mur:null,pupitre:{x:x0+ax,z:z+az}};g.traverse(o=>{if(o.isMesh)o.userData.scenery=true})}
 const fermerRue=oui=>{batirBarriere();const o=barriere;if(!o)return;o.but=oui?0:1;if(oui&&!o.mur){wall(mid(L9.porte.z),L9.porte.z,4.9,.26,false);o.mur=solids.at(-1)}else if(!oui&&o.mur){const i=solids.indexOf(o.mur);if(i>=0)solids.splice(i,1);o.mur=null}}
 const bougerBarriere=d=>{const o=barriere;if(!o)return;const v=o.but>o.ouvre?.75:1.6;o.ouvre=clamp(o.ouvre+clamp(o.but-o.ouvre,-v*d,v*d));o.pivot.rotation.z=1.36*ease(o.ouvre);o.g.visible=J.on&&!roomNow}
 // ---- Mettre la ville à l'heure de l'histoire --------------------------------------------------------------------------------
 const heures9=['','matin','jour','soir','jour','jour'],heureDe=p=>p.id==='veilleur'?'nuit':p.id==='fin'?'matin':p.id==='murene'||p.id==='huissiers'?'soir':heures9[p.ch]
 let heureA=''
 // Le ciel de l'histoire passe avant celui des saisons : l'arrivée, le dernier combat et la dernière image se jouent par temps clair, jamais sous la pluie ni dans la brume.
 // Entre les deux, la ville suit son calendrier. Pendant la fête de l'hiver, la neige reste au sol sous ce ciel clair (saisons.js).
 const clairs=new Set(['arrivee','miroir','porte','garde','colin','arme','ouverte','rencontre','veilleur','fin']);let cielA=null
 const ciel9=(k,net)=>{if(typeof saisons12!=='object')return;if(k!==cielA){if(k||saisons12.force===cielA)saisons12.force=k;cielA=k}if(net)saisons12.poser?.()}
 const poser=()=>{
  habiller();marquer();if(!J.on||!roam.active)return;const p=P(),ferme=!E.ouvert,h=E.fini?'':heureDe(p);if(h&&h!==heureA){heureA=h;mood=h;if(typeof journees==='object'){journees.humeur=h;journees.derive=300}}
  ciel9(!E.fini&&clairs.has(p.id)?'soleil':null)
  fermerRue(ferme);if(barriere&&ferme)barriere.ouvre=0
  if(ferme){poster('garde2',...L9.porte.eudes,.25);poster('aubin',...L9.porte.aubin,-.2)}else{if(p.id==='fin'&&!E.fini)poster('garde2',...L9.porte.eudes,.25);else rendre9('garde2');rendre9('aubin')}
  {const L=p.poses||[];for(const id of [...postes.keys()])if(!['garde2','aubin'].includes(id)&&!L.some(q=>q[0]===id))rendre9(id);if(!ferme&&!E.fini)for(const q of L)poster(...q)} // pour la dernière image, Eudes est revenu à la porte
  tenus.clear();for(const id of postes.keys())tenus.add(id);const s=p.t==='service'&&errands[p.quoi]?.steps||[];for(const id of [p.a,PAS[rang(p.id)+1]?.a,...s.map(q=>q.talk),...[p.dit,p.gagne,p.apres].flatMap(L=>(L||[]).map(l=>l[0]))])if(id&&id!=='rival'&&id!=='toi')retenir(id)
  coucher();if(p.rival&&!E.fini){const o=ouRival(p);if(o)lever9(p.rival,o,o[2],p.tenue)}}
 J.poser=poser
 // Où se tient le rival : à l'endroit dit, ou devant la porte dont on parle.
 const ouRival=p=>{if(p.poste)return p.poste;if(Array.isArray(p.ou))return [p.ou[0],p.ou[1]];const D=doors.find(d=>d.id===p.ou);if(!D)return null;const h=atan2(-D.x,-(D.z-67)),k=1.5;return [D.x+sin(h)*k+.6*cos(h),D.z+cos(h)*k-.6*sin(h)]}
 // ---- La ligne d'objectif --------------------------------------------------------------------------------------------------------
 let ligne=null,ecrit=''
 const ecrire=s=>{if(s===ecrit)return;ecrit=s;J.objectif=s;if(!dom)return;if(!ligne){ligne=make('button','');ligne.id='objectif9';ligne.type='button';ligne.setAttribute('aria-live','polite');ligne.append(make('i',''),make('span',''));ligne.onclick=()=>{if(roam.active&&J.on)J.toucher?J.toucher():guider(true)};document.body.append(ligne)}
  ligne.hidden=!s;if(J.peindre)J.peindre(ligne,s);else ligne.lastChild.textContent=s;ligne.classList.remove('neuf9');void ligne.offsetWidth;if(s)ligne.classList.add('neuf9')}
 const but=p=>E.fini?'':p.t==='service'&&duty.open[p.quoi]?stepOf(p.quoi).hint:p.but
 // Le fil d'or (guide.js) mène tout seul au prochain endroit ; si l'on en demande un autre sur le plan, on le laisse.
 const cible=p=>{if(p.t==='combat'&&acteur?.id===p.rival&&!acteur.va)return [acteur.x,acteur.z,2.5];if(p.t==='service'&&duty.open[p.quoi]){const n=stepOf(p.quoi)?.talk&&personne(stepOf(p.quoi).talk),o=n?null:whereIs(p.quoi);return n?[n.x,n.z,2.4]:o&&[o.x,o.z,o.reach||1.6]}return p.ou||p.a?lieuDe(p.ou||p.a):null}
 const guider=dit=>{const p=P(),c=E.fini?null:cible(p);if(!c)return;if(roomNow){if(dit)say(p.t==='jeu'?'C’est ici':'Sors d’abord : la suite est dehors',2);return}goal={name:but(p),x:c[0],z:c[1],reach:max(1.2,c[2]-.2),recit:true,quoi:J.signe?.(p)};if(dit)say('Suis le fil d’or',1.8)}
 // Pour qui montre le chemin et tient le carnet (guide.js, quete.js) : le pas en cours, où il se passe, et ce qu'il dit.
 J.pas=P;J.cible=()=>E.fini?null:cible(P());J.but=()=>but(P());J.guider=guider;J.rang=rang
 // ---- Les petites scènes -------------------------------------------------------------------------------------------------------------
 // Une suite de répliques ; un toucher passe à la suivante, « Passer » saute tout. L'œil : celui des causeries quand quelqu'un parle, ou un plan dit par le livre.
 let film=null
 const nomme=s=>s.replace(/\{nom\}/g,knightName(purse.name)).replace(/\{n\}/g,String(film?.n??'')).replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')
 // Les plans : 'toi' de face, 'pieds' de plus bas, 'dos', 'rival' (son portrait), 'duo' (les deux, de trois quarts), 'lui' (qui parle), ou [œil, but] en repère de ville.
 // Le parchemin prend le bas de l'image : chaque plan dit la hauteur que l'on vise, et le corps tient au-dessus.
 const haut9=()=>camera.aspect<.8,deFace=(q,D,y,vise,phi=.32)=>{const h=q.h+phi;return {p:[q.x-sin(h)*D,q.floor+y,q.z-cos(h)*D],c:[q.x,q.floor+vise,q.z],net:true}}
 // La vue est-elle dégagée de l'œil au but ? Ni mur, ni étal, ni pupitre, ni passant, ni rival : il se voilerait pour laisser voir, ou cacherait celui que l'on montre. 1 : rien ne gêne.
 const dedans9=(o,x,z)=>o.c!==undefined?horsDe(o,{x,z},.12):o.r?hypot(x-o.x,z-o.z)<o.r+.12:abs(x-o.x)<o.w+.12&&abs(z-o.z)<o.d+.12
 const vue3=(x,z,y,X,Z,sauf,large)=>{const p=toTown(x,z),q=toTown(X,Z),dx=q.x-p.x,dz=q.z-p.z,L=dx*dx+dz*dz||1;let n=1;for(let i=0;i<9;i++){const u=i/9,x9=mix(p.x,q.x,u),z9=mix(p.z,q.z,u);if(!clearView(x9,z9,y))return u*.5;if(i<8&&pres(x9,z9).some(o=>!o.tall&&dedans9(o,x9,z9)))n=.7}
  for(const o of [...folk,...(barriere?.g.visible?[barriere.pupitre]:[]),...(acteur&&sauf!==acteur?[acteur]:[])]){if(o===sauf||o.absent)continue;const u=((o.x-p.x)*dx+(o.z-p.z)*dz)/L;const cote=hypot(p.x+dx*u-o.x,p.z+dz*u-o.z);if(u>-.12&&u<.93&&cote<.66)return .3;if(large&&u>-.1&&u<.75&&cote<.6+.62*max(0,u)*sqrt(L))n=min(n,.55)}return n} // large : quelqu'un au premier plan, même de côté, mangerait un tiers de l'image
 // Un seul trait, de l'œil au heaume, contre les vraies formes de la ville : quelques millisecondes, une fois par réplique.
 let trait17=null;const libre17=p=>{if(R.software||!T.Raycaster)return true;const r=trait17??=new T.Raycaster(),A=V(...p),B=V(a.x,a.floor+1.42,a.z),H=[],L=A.distanceTo(B);r.set(A,B.sub(A).normalize());r.near=.05;r.far=max(.1,L-.75)
  const voir=m=>{if(!m.visible)return false;if(m.isMesh&&!m.isInstancedMesh&&!m.isSkinnedMesh&&m.geometry?.index&&!m.material.transparent&&m.material.visible!==false){m.raycast(r,H);if(H.length)return true}for(const c of m.children)if(voir(c))return true;return false}
  for(const o of town.children)if(voir(o))return false;return true};J.libre=libre17
 // Des deux côtés d'un visage, celui d'où rien ne gêne, ni un mur ni toi.
 const portrait=(q,D,y,vise,phi,sauf)=>{let best=null,note=-9;for(const f of [phi,-phi]){const o=deFace(q,D,y,vise,f),d=hypot(o.p[0]-a.x,o.p[2]-a.z),n=vue3(o.p[0],o.p[2],o.p[1],q.x,q.z,sauf)*2+min(1.5,d)*.5;if(n>note+.01){note=n;best=o}}return best}
 const duo=()=>{const dx=b.x-a.x,dz=b.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,D=3.5+L*.4,mx=a.x+dx*.6,mz=a.z+dz*.6;let best=null,note=-9
  const A0=a.nippes?.casque?.84:.66;for(const A of [A0,A0+.2,A0-.18,A0+.42])for(const f of [1,-1]){const X=-ux*cos(A)+uz*f*sin(A),Z=-uz*cos(A)-ux*f*sin(A),e=[mx+X*D,a.floor+1.5,mz+Z*D],n=min(vue3(e[0],e[2],e[1],mx,mz,acteur),vue3(e[0],e[2],e[1],b.x,b.z,acteur))-abs(A-A0)*.3;if(n>note+.01){note=n;best=e}}
  return {p:best,c:[mx,a.floor+.94,mz],net:true}}
 const plan9=(cam,n)=>{
  if(Array.isArray(cam)){const [x,y,z,X,Y,Z]=cam,p=toWorld(x,z),q=toWorld(X,Z);return {p:[p.x,ground(x,z)+y,p.z],c:[q.x,ground(X,Z)+Y,q.z]}}
  const k=haut9()?1.1:1,P9={toi:[3.95,1.3,.86,.32],dos:[3.95,1.55,.86,PI-.55],pieds:[3.7,.34,.98,-.5],...J.cadres}[cam]
  if(P9){ // le chevalier se tourne vers le côté d'où rien ne gêne, le plus près de son cap ; trop à l'étroit, l'œil s'approche. Le plan est choisi une fois pour toute la réplique.
   // Les meilleurs d'abord ; et parmi eux, le premier d'où l'on voit vraiment son heaume : un poteau, une voile ferlée que le plan de la ville ne connaît pas se découvrent en visant.
   const L=[];for(const d of [1,.8,.62]){let note=-9;for(const h of [0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.3,-2.3,2.8,-2.8]){const o=deFace({x:a.x,z:a.z,floor:a.floor,h:a.h+h},P9[0]*k*d,P9[1],P9[2],P9[3]),n=vue3(o.p[0],o.p[2],max(o.p[1],a.floor+1.1),a.x,a.z,undefined,true)-abs(h)*.05-(1-d)*.6;note=max(note,n);L.push({n,o:{...o,fixe:true,cap:a.h+h}})}if(note>.72)break}
   L.sort((p,q)=>q.n-p.n);return (L.slice(0,7).find(q=>libre17(q.o.p))||L[0]).o}
  if(cam==='rival')return portrait(b,2.9*k,1.62,1.32,.62,acteur);if(cam==='duo')return haut9()?portrait(b,3.2,1.62,1.2,.62,acteur):duo()
  if(cam==='lui'&&n){const w=toWorld(n.x,n.z),t9=1.62*(n.size||1)*(n.hauteur||1);return portrait({x:w.x,z:w.z,floor:ground(n.x,n.z)+(n.haut||0),h:gateAngle+n.h},2.5*k,t9*.9,t9*.6,.42,n)}return null}
 const quiParle=k=>k==='rival'?acteur&&{g:{position:V(acteur.x,b.floor,acteur.z),scale:V(1,1,1)},x:acteur.x,z:acteur.z,size:1.06,hauteur:1,haut:0,fixe:false,spec:{},rival:true}:k&&k!=='toi'?personne(k):null
 const jouer=(L,fin,o={})=>{
  if(!L?.length){fin?.();return}clearInput();hush();goal=null;const rode=a.ride?.kind;if(rode)dismount(a,true);a.calm=1
  film={L:[...L],i:-1,fin,t:0,vue:null,...o};pastime={kind:'recit',label:'',step:pasFilm,key:k=>k==='leave'?sauter():appuyer(),oeil:oeilFilm,end(){finFilm(false)}};if(dom){const q=$('#leavePlay');q.textContent='Passer';document.body.classList.add('film9')}anneaux(false)
  if(carteOn>0){const q=L[0][2]?.cam;if(q)film.vue={...plan9(q,quiParle(L[0][0])),t:0,cam:q};if(L[0][2]?.marche)film.marche=L[0][2].marche}else suite()}
 // Les cercles de couleur sous les pieds : ils aident à se battre, pas à se parler.
 const anneaux=v=>{for(const p of [a,b])for(const o of p.shadow.children)if(o.geometry?.type==='RingGeometry')o.visible=v&&(p===a||!acteur)} // en ville, le rival n'est encore qu'un passant
 J.film=()=>film
 const finFilm=fait=>{const f=film;if(!f)return;film=null;pastime=null;hush();a.pose=null;hudKey='';anneaux(true);a.root.visible=a.shadow.visible=true;if(dom){$('#leavePlay').textContent='Quitter';document.body.classList.remove('film9');$('#talk').classList.remove('conteur9')}if(fait)f.fin?.()}
 // Ce que la réplique déclenche se fait aussi quand on la saute.
 const actes={
  barriere(){E.ouvert=1;garder();fermerRue(false);marquer();foley(320,140,.9,.2);tone(147,110,.7,'sawtooth',.03);later(()=>tone(523,784,.3,'triangle',.08),900)},
  part(){const o=acteur;if(!o)return;b.salute=.9;o.va=[...(here.z<50?[1.4,50.6]:o.x>20?[31.6,52]:[0,56]),4.6,()=>coucher()]},
  chien(){offrir('chien');if(film)film.chien=1},nouveau(){mood=heureA='matin';lever9('nouveau',[31.2,20.6],-2.2);if(acteur)acteur.va=[24.6,28,1.7,null]},nuit(){mood=heureA='nuit'},matin(){mood=heureA='matin'},
  devoile(){N.mettre(b,{...b.nippes,casque:0,cimier:0});burst(b,b.h,'block',1.7);foley(1300,420,.14,.2)}}
 const gestes9l={joie(){a.cheerful=2.4;a.salute=.7;cheer(.5)},salut(){a.salute=1.1}}
 const suite=()=>{const f=film;if(!f)return;f.i++;f.t=0;const l=f.L[f.i];if(!l){finFilm(true);return}
  const [qui,texte,o={}]=l,n=quiParle(qui);if(o.acte&&!o.fait){actes[o.acte]?.();}if(o.geste)gestes9l[o.geste]?.();f.marche=o.marche||null;f.vers=n?n.rival?acteur:n:f.vers
  // Quelqu'un de loin a son propre portrait ; tout près, on se parle face à face. Un rival : tous les deux, puis lui, puis tous les deux.
  const dernier=f.i===f.L.length-1
  const loin=n&&!n.rival&&hypot(here.x-n.x,here.z-n.z)>4.2,cam=o.cam||(n?.rival?dernier||f.i%2===0?'duo':'rival':loin?'lui':null);f.vue=cam?{...(plan9(cam,n)||{}),t:0,cam,n}:null;if(f.vue&&!f.vue.p)f.vue=null;f.cap=f.vue?.cap;if(n&&!n.rival&&n.g){n.g.position.x=n.x;n.g.position.z=n.z}
  const nom=o.qui||(qui==='rival'?acteur?.r.nom||b.nom||'':n?n.name+', '+n.job:qui==='toi'?knightName(purse.name):'')
  const boutons=o.choix?o.choix.map(([r,rep])=>[r,()=>{if(rep&&film===f)f.L.splice(f.i+1,0,[qui,rep,{cam:o.cam}]);suite()}]):dernier&&f.boutons?f.boutons.map(([r,fn])=>[r,()=>{finFilm(false);fn?.()}]):[['Suite',()=>suite()]]
  if(n&&!n.rival){n.hop=.4;n.wave=.5}if(n?.rival)b.salute=max(b.salute,.35);tone(qui?300+floorMod(nom.length*37,160):392,qui?290:523,.1,'triangle',.035)
  speak(nom,nomme(texte),boutons,f.vue?null:n);if(dom){$('#talk').classList.toggle('conteur9',!qui);if(f.vue)speech.shot=undefined}if(n&&typeof babil7==='function'&&!n.rival)babil7(n,texte);hudKey=''}
 const appuyer=()=>{const o=speech?.options?.[0];if(o){speech=null;o[1]?.()}else suite()} // le bouton d'action, le clavier : la première réponse
 const sauter=()=>{const f=film;if(!f)return;for(let i=f.i+1;i<f.L.length;i++){const o=f.L[i][2];if(o?.acte)actes[o.acte]?.()}if(f.boutons){f.i=f.L.length-2;suite();return}finFilm(true)}
 // Le temps qu'on le présente, Biscuit reste assis à côté de toi, face à l'œil, du côté où la place est libre.
 {const m0=menerIci;menerIci=(q,d)=>{const f=film;if(!f?.chien)return m0(q,d)
  if(f.chien===1){const h=(f.cap??a.h)+.32;for(const c of [1,-1]){const x=a.x+cos(h)*1.04*c-sin(h)*.42,z=a.z-sin(h)*1.04*c-cos(h)*.42,p=toTown(x,z),bon=clearView(p.x,p.z,a.floor+1)&&!pres(p.x,p.z).some(o=>dedans9(o,p.x,p.z))&&![...folk,...(acteur?[acteur]:[])].some(n=>!n.absent&&hypot(n.x-p.x,n.z-p.z)<.6);if(bon||c===1)f.chien={x,z,h:h+.3*c};if(bon)break}}
  Object.assign(q,f.chien,{y:level(f.chien.x,f.chien.z),pace:0,still:clamp(q.still+d,2,9)});const w=q.bete?.veut;if(w){Object.assign(w,{vol:0,assis:1,couche:0,dodo:0,joie:0});q.bete.vise=regarde9(q,a)}
  q.gait.uGait.value.set(q.step,0,.12,0);q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}}
 const pasFilm=d=>{const f=film;if(!f)return;if(carteOn>0){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte();suite()}}else f.t+=d;if(f.vue)f.vue.t+=d
  if(f.marche){const w=toWorld(...f.marche),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz);if(L>.15){const s=min(L,2.3*d);a.x+=dx/L*s;a.z+=dz/L*s;a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*7);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);yaw=a.h}else f.marche=null}
  else if(f.cap!==undefined)a.h+=angleDiff(f.cap,a.h)*min(1,d*6)
  else if(f.vers){const w=toWorld(f.vers.x,f.vers.z),dx=w.x-a.x,dz=w.z-a.z;if(hypot(dx,dz)<7)a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*4)}}
 const oeilFilm=()=>{const v=film?.vue;if(!v||sheet){a.root.visible=a.shadow.visible=true;return false}const o=typeof v.cam==='string'&&!v.fixe?plan9(v.cam,v.n)||v:v,k=ease(min(1,v.t/7))*.07,m=V(...o.p).lerp(V(...o.c),k);const q=toTown(m.x,m.z),g=q.z>19.4?ground(q.x,q.z):level(m.x,m.z);if(m.y<g+.3)m.y=g+.3
  // Les visages montent un peu : le parchemin prend le bas de l'image. Dans un portrait, on s'écarte de l'œil.
  const c=V(...o.c),D=m.distanceTo(c);camera.position.copy(m);camera.lookAt(c.x,c.y-(o.net?0:D*(camera.aspect<.8?.13:innerHeight<=520?0:.10)),c.z);yaw=a.h
  a.root.visible=a.shadow.visible=!((v.cam==='rival'||v.cam==='lui'||v.cam==='duo'&&haut9())&&hypot(m.x-a.x,m.z-a.z)<2.5);return true}
 if(dom)document.addEventListener('pointerdown',e=>{if(!film||carteOn>0||film.t<.3||e.target?.closest?.('button,dialog,.sheet,#butin9,header'))return;const o=film.L[film.i]?.[2];if(o?.choix||film.i===film.L.length-1&&film.boutons)return;e.preventDefault();e.stopImmediatePropagation();suite()},{capture:true})
 // ---- Ce que l'on reçoit -----------------------------------------------------------------------------------------------------------------
 const posseder=(k,id)=>{if(!purse.owned[k].includes(id))purse.owned[k].push(id);purse.worn[k]=id;savePurse()}
 const offrir=q=>{
  if(q in N.noms){E.pieces[q]=1;if(q==='ecu')posseder('ecu','viking')}else if(q==='chien')posseder('compagnon','chien');else if(q==='clef')E.clef=1;else if(q==='entree'){if(typeof entrees9==='object'&&entrees9.tambour){purse.entrees=[...new Set([...(purse.entrees||['base']),'tambour'])];purse.entree='tambour';savePurse()}}
  else if(q==='coupe'){posseder('cimier','couronne');laurels.titres=max(1,laurels.titres||0)}else if(q==='ecole')posseder('heaume','crane')
  garder();redress();habiller();if(typeof burst==='function'&&roam.active)burst(a,a.h+PI,'block',1.2);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06);a.cheerful=2.4;signal('recit',{don:q})}
 J.offrir=offrir
 const annoncer=(q,fin)=>{const [n,s]=L9.dons[q]||['',''];offrir(q);jouer(J.montrer?J.montrer(q,n,s):[['',s,{cam:q==='cape'?'dos':'toi',geste:'joie',qui:n}]],fin)}
 // ---- Avancer --------------------------------------------------------------------------------------------------------------------------------
 let cours=null // cours : le pas mis en route ; vu : on y est déjà venu, il faut s'éloigner puis revenir, ou toucher le bouton
 const finir=()=>{const p=P(),i=rang(p.id);delete E.echecs[p.id];signal('recit',{fini:p.id})
  if(i+1<PAS.length){E.pas=PAS[i+1].id;garder();poser9();lancer()}else{E.fini=1;garder();poser9();lancer()}}
 // Changer de pas sans faire sauter la scène : le rival du pas suivant prend sa place quand l'ancien est parti.
 const poser9=()=>{const o=acteur;if(o?.va){const f=o.va[3];o.va[3]=()=>{f?.();poser()};const q=P();habiller();marquer();if(q.a)retenir(q.a);return}poser()}
 const lancer=()=>{const p=P();cours={p,vu:false,attend:0,fait:false};ecrire(but(p));if(!roam.active)return;if(E.carte<p.ch&&!E.fini){E.carte=p.ch;garder();carte(p.ch)}
  if(E.fini){ecrire('');return}if(p.t==='film'&&!p.ou){if(p.place&&!near(p.place,9))placer(...p.place);jouer(p.dit,finir);return}if(p.t==='combat'&&E.gagnes[p.id]){const c=lieuDe(p.ou);if(c&&!near(c,4))placer(c[0],c[1]+2,0);conclure(p);return}if(p.t==='miroir'){E.reflet=1;garder();reflet13.ouvrir({fin:finir});return}if(p.t==='arme'){if(E.arme)finir();else armer9(finir);return}
  if(p.t==='fin'){jouer(p.dit,finir);return}if(p.t==='don'&&!p.ou&&!p.a){arriver(p);return}guider()}
 J.lancer=lancer
 const near=(o,r)=>hypot(here.x-o[0],here.z-o[1])<r
 const commencerService=p=>{if(duty.done.includes(p.quoi)){finir();return}duty.open[p.quoi]??={s:0,n:0};saveDuty();scatter();ecrire(but(p));guider()}
 const payer=(p,fin)=>{purse.coins-=p.prix;savePurse();coinSound();hudKey='';fin()}
 const manque=(p,n)=>{const e=p.a==='garin'?1:0,qui=personne(p.a),L=Object.keys(errands).filter(k=>!duty.done.includes(k)&&!duty.open[k]),k=L[0];speak(e?'Garin, forgeron':'',L9.manque[e].replace('{n}',n),[...(k?[['Trouver un service',()=>{const o=personne(errands[k].from);if(o)guideTo({name:o.name,reach:2.4,get x(){return o.x},get z(){return o.z}})}]]:[]),['Aller pêcher',()=>{const d=doors.find(d=>d.id==='peche');if(d)guideTo(d)}],['Plus tard',hush]],qui)}
 const arriver=p=>{ // on y est
  cours.vu=true;if(p.t==='va'){finir();return}if(p.t==='film'){jouer(p.dit,finir);return}
  if(p.t==='parle'){jouer(p.dit,finir);return}if(p.t==='don'){jouer(p.dit,()=>p.quoi==='chien'?finir():annoncer(p.quoi,()=>p.apres?jouer(p.apres,finir):finir()));return}
  if(p.t==='service'){if(!duty.open[p.quoi])jouer(p.dit,()=>commencerService(p));return}
  if(p.t==='achat'||p.t==='forge'){const court=p.prix-purse.coins,deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:court>0?[['Il me manque '+court+(court>1?' pièces':' pièce'),()=>manque(p,court)]]:[[(p.t==='forge'?'Répare-la':'Je les prends')+' · '+p.prix,()=>payer(p,()=>{if(p.t==='forge'){E.armes[E.arme]=p.etat;garder();habiller();burst(a,a.h+PI,'block',1.4);clangue()}else offrir(p.quoi);jouer(J.remis?J.remis(p.t==='forge'?'arme':p.quoi,p.apres):p.apres,finir)})],['Plus tard',null]]});return}
  if(p.t==='combat'){const deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:[['En lice !',()=>combattre(p)],['Pas encore',null]]});return}
  if(p.t==='maison'){entrerChezToi(p);return}}
 const clangue=()=>{for(let i=0;i<3;i++)later(()=>{tone(1240,1180,.22,'triangle',.06);foley(3000,900,.08,.12)},i*260)}
 const entrerChezToi=p=>{if(roomNow)return;tone(440,392,.2,'triangle',.05);foley(500,180,.5,.2);const attendre=()=>{if(roomNow===rooms.logis&&!veiled)jouer(p.dit,finir);else later(attendre,120)};enterRoom('logis');if(roomNow===rooms.logis)jouer(p.dit,finir);else later(attendre,300)}
 // Chaque pas en ville : la barrière, le rival, le fil d'or, l'arrivée.
 const vivre=d=>{
  bougerBarriere(d);jouerActeur(d);if(attend13&&J.on){if(speech||reflet13.on||veiled)return;attend13=false;lancer();return}
  if(!J.on||!cours||E.fini)return;const p=cours.p;if(p!==P()){lancer();return}
  if(carteOn>0&&!film){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte()}}if(film||pastime||speech||sheet||veiled||typeof passe!=='undefined'&&passe)return
  ecrire(but(p))
  if(p.t==='jeu'){if(p.quoi==='bras'&&strength>=1)cours.fait=true;if(cours.fait&&!cours.suite){cours.suite=1;const n=personne(p.apres?.[0]?.[0]);if(n&&n.jour&&n.x>-60)retenir(n.id);jouer(p.apres,finir);return}}
  if(roomNow)return;const c=cible(p);if(!c)return;if(!goal)guider();else if(goal.recit){goal.x=c[0];goal.z=c[1]} // il bouge, le fil le suit
  const L=hypot(here.x-c[0],here.z-c[1]);if(p.t==='service'&&duty.open[p.quoi]||p.t==='jeu')return
  if(L>c[2]+1.6){cours.vu=false;cours.attend=0}if(!cours.vu&&L<c[2])arriver(p)}
 {const s0=roam.step;roam.step=function(d){s0.call(roam,d);if(J.on||acteur||barriere)vivre(d)}}
 // Le bouton d'action, tout près de quelqu'un que le pas attend : la même scène, à la demande.
 const attendu=()=>{const p=cours?.p;if(!J.on||!p||E.fini||film||roomNow||p.t==='jeu'||p.t==='service'&&duty.open[p.quoi]||p.t==='va')return null;const c=cible(p);return c&&hypot(here.x-c[0],here.z-c[1])<c[2]+.5?p:null}
 {const k0=roam.key;roam.key=function(k){if(!J.on||pastime||sheet||speech){k0.call(roam,k);return}if(k==='arena'){versLArene();return}
  if(['act','take','hit'].includes(k)){const p=attendu();if(p){arriver(p);return}}k0.call(roam,k)}}
 {const h0=townHud;townHud=function(){h0();const p=!sheet&&!speech&&!pastime&&attendu();if(!p)return;const s=p.t==='combat'?'Défier '+L9.rivaux[p.rival].nom.split(' ')[0]:p.t==='maison'?'Ouvrir la porte':p.a&&personne(p.a)?'Parler à '+personne(p.a).name:'';if(!s||nearShop&&chez[p.a]!==nearShop.id&&p.a)return;const o=$('#act');if(o.hidden||o.textContent!==s){o.hidden=false;setText('#act',s)}}}
 // La porte de l'arène : le combat du moment s'il y en a un, sinon un petit combat pour la main et quelques pièces.
 const versLArene=()=>{const p=P();if(p.t==='combat'&&!E.fini&&E.dits[p.id]){combattre(p);return}if(p.t==='combat'&&!E.fini){guider(true);say(p.but,2.6);return}if(!E.arme){say('Il te faut d’abord un adversaire',2.2);guider();return}amical()}
 // Un combat sans enjeu : un passant, à ta force, avec aussi peu d'armure que toi.
 const amical=()=>{const L=passants.filter(r=>r.look),r=L[floor(Math.random()*L.length)],f=clamp((L9.rivaux[P().rival]||prochain()).force-.05,.24,1.05);J.duel={r:{nom:r.nom,mot:r.mot,tenue:r.look,pieces:{...E.pieces},arme:r.arme||'sword',etat:max(1,E.armes[E.arme]||0),force:f,manner:{...r.manner,learns:false},souffle:f<.5?1:2,prix:round9(8+14*f),conseil:'Varie tes coups, et garde un peu de souffle.'},amical:true,essais:0};preparer()}
 const prochain=()=>{for(let i=max(0,rang(E.pas));i<PAS.length;i++)if(PAS[i].rival)return L9.rivaux[PAS[i].rival];return L9.rivaux.veilleur}
 const combattre=p=>{J.duel={p,r:L9.rivaux[p.rival],essais:E.echecs[p.id]||0};preparer()}
 const preparer=()=>{goal=null;bot=true;tour=null;veil(()=>reset())}
 J.combattre=id=>{const p=PAS.find(q=>q.id===id);if(p)combattre(p)}
 // ---- Le combat ----------------------------------------------------------------------------------------------------------------------------------
 // Après deux défaites, le rival baisse un peu sa garde et prend son temps. Il ne le dit pas, et il frappe toujours aussi fort.
 const force9=D=>{const k=min(3,max(0,D.essais-1));return D.r.force-.06*k},maniere9=D=>{const k=min(3,max(0,D.essais-1)),m=D.r.manner;return {...m,guard:(m.guard??1)*(1-.15*k),calm:(m.calm??1)*(1+.12*k),souffle:D.r.souffle}}
 const ficheDe=id=>{const r=L9.rivaux[id];return {nom:r.nom,look:r.tenue,arme:r.arme,maniere:{...r.manner,learns:false},force:r.force-.06*min(3,max(0,(J.duel?.essais||0)-1)),souffles:r.souffle,ruse:r.manner?.ruse,pieces:r.pieces,etat:r.etat}}
 compositions.recit=()=>{const r=J.duel.r,c={rivaux:r.camps.map(ficheDe),quota:1,cran:J.duel.p.ch>3?2:1,delai:.7};return r.allie?{...c,allies:[ficheDe(r.allie)],souffle:2,secours:1}:{...c,souffle:2,regain:25}}
 prix9.recit=30;suite9.recit=' et l’autre'
 {const s0=staging;staging=()=>J.duel?.r.arene||s0?.()||''}
 {const r0=reset;reset=(...x)=>{
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson){if(J.duel&&!J.on)J.duel=null;if(!J.on||foeLook?.lesson){depouiller();ranger9()}r0(...x);return}
  if(!D){r0(...x);return}coucher();a.nippes={...E.pieces};if(b)b.nippes=D.r.camps?null:{...D.r.pieces};modeCourant=D.r.camps?'recit':'duel'
  foeLook=D.r.camps?{melee:true,recit:true}:{name:D.r.nom,look:{...starter,...D.r.tenue},recit:true};if(D.r.camps)panoplies.garde=false;if(D.p?.id==='colin'&&!D.essais&&typeof entree==='object')entree.faite=false;r0(...x)}}
 // Un duel ordinaire pendant l'histoire (un habitué de la place) : lui s'équipe comme il veut, toi tu gardes ce que tu as.
 const depouiller=()=>{const moi=typeof debut13==='object'&&debut13.actif();for(const p of fighters)if(!(moi&&p===a)&&(p.nippes||p.etatArme!=null)){p.nippes=null;p.etatArme=undefined;p.enBraies=false;N.teinter(p)}if(N.rateliers<2)N.ranger(2)}
 // Les armes du sable : quatre vieilleries à trois pas, à égale distance des deux. Le reste du râtelier attend son heure.
 const places9=[],sable=[['sword',-1.62,-2.1,2.2],['axe',1.62,2.1,-.9],['hammer',-3.5,2.9,.7],['spear',3.4,-3.1,2.6]]
 const semer=D=>{const premier=D.p?.id==='colin'
  if(!places9.length)for(const o of plinths)places9.push([o,o.x,o.z,o.turn])
  for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)
  if(premier)plinths.forEach((o,i)=>{const s=sable[i];if(s){settlePad(o,s[1],s[2],s[3]);rackDisplay(o,s[0])}else rackDisplay(o,'hands')});else for(const o of plinths)if(o.type==='sun'&&(D.p?.ch||1)<5)rackDisplay(o,'hands')}
 const ranger9=()=>{for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)}
 const regler=()=>{ // juste avant l'entrée en lice, quand tout le monde est habillé
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson)return
  if(!D){a.etatArme=E.arme?E.armes[E.arme]:undefined;if(a.nippes!==E.pieces)N.mettre(a,E.pieces);N.armer(a,E.arme||'hands',a.etatArme??0);ranger9();return}
  const r=D.r,vieux=r.mains||(D.p?.ch||1)<3;N.ranger(vieux?0:(D.p?.ch||5)<5?1:2);semer(D)
  if(!r.camps){skill=force9(D);manner=maniere9(D);N.mettre(b,r.pieces);N.armer(b,r.arme,r.etat);b.souffles=b.reserve=r.souffle;if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom))}
  N.mettre(a,E.pieces);if(r.mains)N.armer(a,'hands');else N.armer(a,E.arme||'hands',E.armes[E.arme]??0);a.souffles=a.reserve=2
  if(typeof variete==='object'){variete.heure=r.heure||'or';variete.poser?.()}D.depuis=0;D.tenu=false;b.lastMeter=a.lastMeter=-1;flammesNeuves()}
 const flammesNeuves=()=>{if(typeof flammes==='function')flammes()}
 {const l0=entree.lever;entree.lever=(...x)=>{regler();l0(...x)}}
 {const q0=melee.equiper;melee.equiper=p=>{q0(p);const c=p.fiche9;if(c?.pieces){N.mettre(p,c.pieces);N.armer(p,c.arme||'sword',c.etat??2)}else if(p.nippes){p.etatArme=undefined;N.mettre(p,null)}}}
 // Qui n'a pas d'arme en cherche une. Colin, lui, hésite : il regarde d'abord où sont les gens. Et Mère Taloche n'en veut pas.
 {const q0=fight.quest;fight.quest=(p,q)=>{const D=J.duel;if(D&&p!==a&&(p===b||!D.r.camps)){if(D.r.nue)return p.quest9=null;if(D.r.hesite&&D.depuis<D.r.hesite+(a.weapon==='hands'?6:0))return p.quest9=null}return q0(p,q)}}
 // L'écriteau du rival dit son rôle dans l'histoire.
 {const q0=presente.qui;presente.qui=p=>{const f=q0(p),D=J.duel;if(!D||!J.on)return f;const r=p===b&&!D.r.camps?D.r:p!==a?Object.values(L9.rivaux).find(o=>o.nom===f.nom):null;if(r){f.mot=r.mot;f.titre=r.titre||f.titre}f.role=D.amical?p===a?'Toi':'De passage':p===a?'Chapitre '+D.p.ch:r&&D.r.allie&&r===L9.rivaux[D.r.allie]?'À tes côtés':'Combat '+numero(D.p)+' sur '+total;return f}}
 presente.titre=()=>{const D=J.on&&J.duel;return !D?'':D.amical?'Pour la main':D.p.id==='colin'?'Premier combat':D.p.id==='galeran'?'La finale':D.p.id==='veilleur'?'Le dernier combat':'Combat '+numero(D.p)}
 const total=PAS.filter(p=>p.t==='combat').length,numero=p=>PAS.filter(q=>q.t==='combat').indexOf(p)+1
 listeners.push((name,e)=>{
  const D=J.duel;if(name==='town'&&e.open){J.duel=null;ranger9();if(J.on){say('',.01);poser()}else depouiller();return}
  if(!J.on)return
  if(name==='round'){if(!D)return;if(D.r.nom)say(D.amical?D.r.nom:D.r.camps?'Deux contre '+(D.r.allie?'deux':'toi'):D.r.nom,2.4);el('#again',o=>o.textContent='Retenter');objectifDuel();return}
  if(name==='tick'&&D&&!roam.active){D.depuis+=e.d;if(a.weapon!=='hands')D.tenu=true;if(!a.k&&a.weapon==='hands'&&!D.dit&&D.r.mains&&D.depuis>7){D.dit=1;say('Les armes par terre sont à qui les ramasse',2.6)}if((D.vuA=(D.vuA||0)-e.d)<0){D.vuA=.4;objectifDuel()}return}
  if(name==='service'&&cours?.p.t==='service'&&cours.p.quoi===e.k){const p=cours.p;if(p.apres)jouer(p.apres,finir);else finir();return}
  if(name==='end'&&D)verdict(D,e)})
 const objectifDuel=()=>{const D=J.duel;if(!D)return;ecrire(ended?'':D.r.mains&&a.weapon==='hands'?'Ramasse une arme sur le sable':D.amical?'Un petit combat, pour la main':'Bats '+(D.r.camps?D.r.allie?'les huissiers, avec Ronce':'Riffaud et Raffut':D.r.nom))}
 // Les jeux de la ville (quintaine, pêche) disent leur score ici.
 {const t0=tally;tally=function(what,n=1,tag){t0(what,n,tag);const p=cours?.p;if(!J.on||p?.t!=='jeu')return;if(p.quoi==='quintaine'&&what==='quintain'){if(n>=p.besoin)cours.fait=true;else say('Dame Brune en veut '+p.besoin,2.4)}if(p.quoi==='peche'&&what==='fish')cours.fait=true}}
 // ---- La fin d'un combat : une accroche dans l'écran ordinaire, rien de plus (final.js et sa suite restent maîtres de l'image) ---------------------------
 const verdict=(D,e)=>{
  D.fini=true;D.gagne=!!e.win;D.arme=a.weapon;D.etat=a.etatArme;ecrire('')
  if(e.win){if(D.p){E.gagnes[D.p.id]=1;E.echecs[D.p.id]=0;D.sable=armesDuSable();if(D.p.id==='colin')E.pas='arme';garder();setText('#verdict',D.p.id==='colin'?'Ta première victoire !':'Victoire !')}el('#again',o=>o.textContent=D.amical?'Encore un':D.p.id==='colin'?'Ta première arme':'Continuer');el('#toTown',o=>{o.hidden=!D.amical;o.textContent='En ville'})}
  else{if(D.p){E.echecs[D.p.id]=(E.echecs[D.p.id]||0)+1;D.essais=E.echecs[D.p.id];garder();setText('#verdict',e.draw?'Égalité':'Presque !')}el('#again',o=>o.textContent='Retenter');el('#toTown',o=>{o.hidden=false;o.textContent='En ville'})}
  const g=$('#gain');if(g&&!e.win&&D.r.conseil)g.textContent=(g.textContent||'')+'\n'+D.r.conseil;el('#finish',o=>o.classList?.add?.('recit9'))}
 {const s0=fight.score;fight.score=()=>{const D=J.duel;if(D?.fini&&D.p)return D.gagne?D.p.t==='combat'&&D.r.camps?'Ils sont à terre, et tu tiens debout':s0?.()||D.r.nom+' est à terre':'« '+D.p.perdu+' »';return s0?.()}}
 listeners.push(name=>{if(name==='round')el('#finish',o=>o.classList?.remove?.('recit9')),el('#toTown',o=>{if(!J.duel)o.hidden=false})})
 el('#again',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);return}if(!D.gagne||D.amical){if(D.amical)amical();else combattre(D.p);return}apresVictoire(D)}})
 el('#toTown',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);if(J.on&&roam.active){placer(0,33.6,PI);poser();lancer()}return}rentrer(D.p)}})
 // Retour en ville, là où l'on avait laissé le rival ; on repart de là.
 const rentrer=(p,suite)=>{veil(()=>{J.duel=null;foeLook=null;manner=null;$('#finish').hidden=true;roam.enter();const c=p&&lieuDe(p.ou||p.a);if(c&&c[1]>27){const o=ouRival(p)||c,dx=33.6-c[1],n=[o[0]+(o[0]>8?-1.9:o[0]<-20?1.9:0),o[1]+(abs(o[0])>8?.5:o[1]<34?2.1:-2)];placer(n[0],n[1],atan2(n[0]-o[0],n[1]-o[1]))}else placer(0,33.6,PI);poser();if(suite)suite();else{lancer();if(cours)cours.vu=true}})}
 const apresVictoire=D=>{const p=D.p;if(a.weapon!=='hands'&&weaponStats[a.weapon])D.arme=a.weapon // il a pu en changer après la victoire (acharne.js)
  if(p.id==='colin'){armer9(()=>rentrer(p,finir),D);return}rentrer(p,()=>conclure(p))}
 // Le vaincu a son mot, puis ce qu'il laisse, puis la suite.
 const conclure=p=>jouer(p.gagne,()=>p.don?annoncer(p.don,finir):finir())
 // La paie : ce que dit le livre quand on gagne, un petit quelque chose quand on perd. Jamais deux fois pour un même résultat.
 {const base=payday;payday=e=>{const D=J.duel;if(paid||!bot||wire||!J.on||!D)return base(e)
  const avant=purse.coins,g=base(e);if(!g)return g;const lignes=[[e.win?'Victoire':e.draw?'Égalité':'Courage',e.win?D.r.prix:e.draw?6:4],...g.lines.filter(l=>/^Contrat/.test(l[0]))].filter(l=>l[1]>0);g.lines=lignes;g.total=lignes.reduce((s,l)=>s+l[1],0);purse.coins=avant+g.total;savePurse();return g}}
 // ---- La première arme ------------------------------------------------------------------------------------------------------------------------------------
 const armesDuSable=()=>{const L=[...new Set([...plinths,...strays].filter(o=>o.model&&o.type!=='sun'&&o.type!=='hands').map(o=>o.type))];return L.length?L:['sword','axe','hammer','spear']}
 let butin=null
 const prendreArme=k=>{E.armes={[k]:0};E.arme=k;purse.owned.arme=[k];purse.worn.arme=k;savePurse();garder();accorder();a.armeVille=k;tone(523,784,.16,'triangle',.09);tone(784,1174,.3,'triangle',.07);foley(1800,700,.2,.2);signal('recit',{arme:k})}
 const armer9=(fin,D)=>{
  const tenue=D?.arme&&D.arme!=='hands'&&D.arme!=='sun'?D.arme:'',L=tenue?[tenue]:D?.sable||['sword','axe','hammer','spear'];let choix=L[0]
  const garde=()=>{butin?.remove?.();butin=null;prendreArme(choix);if(dom)document.body.classList.remove('butin9');fin()}
  if(!dom||typeof $('#finish').append!=='function'){speak('Ta première arme',tenue?L9.armes[choix].nom[0]+'. '+L9.armes[choix].mot:'Tu as gagné à mains nues. Laquelle gardes-tu ?',L.map(k=>[tenue?'La garder':L9.armes[k].nom[0],()=>{choix=k;garde()}]));return}
  butin?.remove();butin=make('div','');butin.id='butin9';butin.setAttribute('role','dialog');const boite=make('div','panel'),photo=make('div','photos9'),nom=make('strong',''),mot=make('p',''),usage=make('small','',typeof quete13t==='object'?quete13t.usage.arme:''),b9=make('button','gold','La garder');b9.type='button';b9.onclick=garde
  const montre=()=>{nom.textContent=L9.armes[choix].nom[0];mot.textContent=L9.armes[choix].mot;for(const e of photo.children)e.classList.toggle('on',e.dataset.k===choix)}
  photo.append(...L.map(k=>{const e=make('button','');e.type='button';e.dataset.k=k;e.setAttribute('aria-label',L9.armes[k].nom[0]);e.append(N.photo(k,0));e.disabled=L.length<2;e.onclick=()=>{choix=k;foley(1300,700,.12,.1);montre()};return e}));photo.classList.toggle('seule9',L.length<2)
  boite.append(make('div','kicker',tenue?'Elle est à toi':'Tu as gagné à mains nues'),make('h2','','Ta première arme'),photo,nom,mot,usage,b9);butin.append(boite);document.body.append(butin);document.body.classList.add('butin9');montre();b9.focus?.({preventScroll:true})
  // Le jeu est arrêté : les photos se tirent ici, puis l'image du combat reprend sa place.
  later(()=>{for(let i=0;i<wishes.length*2+2;i++)develop();if(!roam.active)draw()},60)}
 // ---- La carte d'un chapitre ----------------------------------------------------------------------------------------------------------------------------------------
 let carteOn=0,carteE=null
 const carte=ch=>{const c=L9.chapitres[ch-1],av=L9.chapitres[ch-2];J.carte=ch;if(!dom)return;carteOn=2.9;document.body.classList.add('carte9');if(!carteE){carteE=make('div','');carteE.id='chapitre9';carteE.setAttribute('role','status');carteE.onclick=()=>{if(carteOn>0)carteOn=.001;else fermerCarte()};document.body.append(carteE)}
  const q=make('div','');q.append(...(av?[make('em','',av.fin)]:[]),make('small','','Chapitre '+ch),make('strong','',c.nom),make('span','',c.ou));carteE.replaceChildren(q);carteE.classList.remove('on');void carteE.offsetWidth;carteE.classList.add('on');tone(392,587,.5,'triangle',.07);later(()=>tone(587,784,.7,'triangle',.05),260);}
 const fermerCarte=()=>{carteE?.classList.remove('on');document.body?.classList?.remove('carte9')}
 const fermer=()=>{if(film)finFilm(false);butin?.remove?.();butin=null;coucher();for(const id of [...postes.keys()])rendre9(id);tenus.clear();if(barriere){fermerRue(false);barriere.ouvre=1;barriere.g.visible=false}cours=null;heureA='';ciel9(null);if(dom){document.body.classList.remove('butin9');fermerCarte()}carteOn=0;goal=null}
 // ---- Ce que la ville refuse ou propose tant que l'histoire n'y est pas ------------------------------------------------------------------------------------------------
 const non=k=>{const [q,s]=L9.refus[k];speak(q,s,[['D’accord',hush]])}
 {const o0=openSheet;openSheet=(shop,...x)=>{
  if(!J.on||E.fini){o0(shop,...x);return}const p=attendu();if(p&&p.a&&chez[p.a]===shop.id){arriver(p);return}
  const T9={forge:apres('neuve')?null:['etabli9'],heaumier:[...(E.pieces.casque?['heaume']:[]),...(E.pieces.cimier?['cimier']:[]),...(E.pieces.ecu?['ecu']:[]),...(E.pieces.plastron&&E.pieces.jambes?['armure']:[])],tailleur:E.pieces.cape?null:[],menagerie:[...(apres('chien')?['compagnon']:[]),...(E.clef?['monture']:[])],registre:null}[shop.id]
  if(Array.isArray(T9)&&!T9.length){const n=personne(Object.keys(chez).find(k=>chez[k]===shop.id));speak(n?n.name+', '+n.job:shop.who,{heaumier:'Reviens avec quelque chose à mettre dessus. Une armure, par exemple.',tailleur:'Une cape, sur des braies ? Non. J’ai une réputation.',menagerie:L9.refus.monture[1]}[shop.id]||shop.say,[['D’accord',hush]],n);return}
  o0(T9?{...shop,tabs:T9}:shop,...x)}}
 // L'établi de Garin : ton arme, son état, et ce qu'il peut en faire plus tard.
 panes.etabli9=(body,cta)=>{cta.hidden=true;body.className='pane etabli9';const k=E.arme,e=E.armes[k]??0;$('#sheetNote').textContent='Garin répare et vend au bon moment. L’histoire te dira quand.';const c=make('div','arme9');c.append(k?N.photo(k,e):make('i','meuble','?'),make('strong','',k?L9.armes[k].nom[e]:'Pas encore d’arme'),make('span','',k?L9.armes[k].mot:'Elle se gagne sur le sable.'));body.replaceChildren(c)}
 for(const D of doors)garderPorte(D);Object.defineProperty(doors,'push',{configurable:true,writable:true,value(...L){for(const D of L)garderPorte(D);return Array.prototype.push.apply(doors,L)}})
 function garderPorte(D){if(D.recit9)return;const k={logis:'logis',tournoi:'tournoi',galascene:'gala',galalice:'gala'}[D.id];if(!k)return;D.recit9=1;const o0=D.open;D.open=(...x)=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.ou===D.id){arriver(p);return}if(k==='logis'?!E.clef:true){non(k);return}}o0?.(...x)}}
 // Chacun a son mot à dire quand l'histoire l'attend.
 {const t0=talk;talk=n=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.a===n.id){arriver(p);return}if(!E.ouvert&&n.id==='garde2'){speak(n.name+', '+n.job,L9.refus.ville[1],[['J’y vais',hush]],n);return}}t0(n)}}
 // La monture se gagne avec la maison ; d'ici là, le bouton n'y est pas.
 {const r0=ride;ride=function(){if(J.on&&!E.clef&&!E.fini&&purse.worn.monture==='pied'){say(L9.refus.monture[1],3);return}r0()}}
 // Changer d'arme à la forge, à la fin : celle que l'on porte devient la sienne, neuve.
 listeners.push(name=>{if(name==='look'&&J.on&&E.arme){const k=purse.worn.arme;if(weaponStats[k]&&k!==E.arme){E.armes[k]??=2;E.arme=k;garder()}habiller()}if(name==='draw'&&roam.active)nommer()})
 // Lancer autre chose depuis le menu, c'est quitter l'histoire : la partie libre revient telle qu'elle était.
 {const l0=lancerMode;lancerMode=function(...x){J.sortir();return l0(...x)}}
 el('#play',o=>{const was=o.onclick;o.onclick=(...x)=>{J.sortir();return was?.(...x)}})
 // Dans les Réglages : tout recommencer, en deux touchers.
 let sur9=0
 accueil.rayons?.push(o=>{if(!partie.commencee('histoire'))return null
  const g=o.geste(sur9?'Appuie encore pour effacer':'Recommencer l’histoire',sur9?'Ton arme, ton armure et ta maison de l’histoire':'Depuis le premier pas, en braies et sans une pièce',()=>{
   if(!sur9){sur9=setTimeout(()=>{sur9=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur9);sur9=0;J.effacer();o.peindre();o.mot('Une nouvelle histoire t’attend.');o.bruit('destination')})
  if(sur9)g.classList.add('sur10');return o.rayon('Histoire','confort',g)})
}
//@@ neige.js
'use strict'
// La neige et l'eau sur les choses. Rien n'est posé en double : chaque matière du jeu sait blanchir ce qui regarde le ciel, et mouiller ce que la pluie touche.
// Une vue de dessus dit la hauteur de ce qui abrite (toits, auvents, tribunes) : sous un porche, il ne neige pas et les pavés restent secs.
// Une seconde carte dit la lumière d'or que les fenêtres et les lampes versent dans la rue, le soir.
const horloge12=()=>(typeof performance==='object'?performance.now():Date.now())/1000 // en secondes ; le banc d'essai n'a pas toujours la première
const neige12={
 etat:new T.Vector4(0,0,0,0),      // neige déposée, poudre sur les gens, mouillé, pluie qui tombe
 cadre:contact.cadre,              // le même cadre que l'ombre de contact
 abri:null,lueur:null,fait:'',besoin:()=>roam.active||saisons12.air.sol>.02||saisons12.air.pluie>.02, // dans l'arène, la carte ne se refait que s'il neige ou s'il pleut
 grains:{k:12,rayon:.26,lueur:2.5},
 glsl:{}
}
Object.assign(airs,{uEtat12:{value:neige12.etat},uCadre12:{value:new T.Vector4(0,0,0,0)},uAbri12:{value:null},uLueur12:{value:null},uVoile12:ciel.commun.uVoile,uTrace12:{value:null},uFoulee12:{value:new T.Vector4(0,0,0,0)},uGel12:{value:0},uSec18:{value:new T.Vector4()}})
// ---- Ce que toutes les matières se partagent ------------------------------------------------------
neige12.glsl.outils=`uniform sampler2D uAbri12,uLueur12;uniform vec4 uSec18;uniform vec4 uCadre12,uEtat12;float neigeux=0.;
 // 1 à ciel ouvert, 0 sous un toit. P : lieu de la ville ; y : hauteur du point.
 // uSec18 : un rond sec [lieu de la ville, hauteur, rayon au carré]. Ce que l'on vient d'apporter pour une présentation n'a pas eu le temps de blanchir (tambour.js).
 float libre12(vec2 P,float y){if(uSec18.w>0.){vec2 z18=P-uSec18.xy;if(y<uSec18.z&&dot(z18,z18)<uSec18.w)return 0.;}if(uCadre12.z<=0.)return 1.;vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return 1.;float h=textureLod(uAbri12,vec2(q.x,1.-q.y),0.).r;return mix(1.,smoothstep(-.46,-.13,y-h),smoothstep(.01,.22,abs(h)));} // zéro : rien au-dessus. Le quai est plus bas que zéro, il n'est pas couvert pour autant
 // L'or des fenêtres et des lampes : fort au ras de la rue, nul au-dessus des toits.
 vec3 lueur12(vec2 P,float y){if(uCadre12.z<=0.)return vec3(0.);vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return vec3(0.);float l=textureLod(uLueur12,vec2(q.x,1.-q.y),0.).r;l*=l;return mix(vec3(1.,.47,.15),vec3(1.,.70,.36),min(1.,l*1.4))*l*(1.-smoothstep(2.6,7.5,y));}
`
// ---- Murs, toits, étals, statue, habitants ---------------------------------------------------------
// D'abord, avant même de calculer la pierre ou le bois : y en a-t-il ici ? Un mur droit, au-dessus du bourrelet de son pied, n'en porte pas et ne lit rien. Là où elle est épaisse, elle cache tout ce qu'elle couvre.
neige12.glsl.avant=`
 #ifndef GENS
 vec3 dPx9=dFdx(vSol),dPy9=dFdy(vSol);vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float ville9=smoothstep(38.,44.,P9.y),y9=ville9>0.?vSol.y+1.6*smoothstep(18.,29.2,P9.x)*ville9:vSol.y,up9=0.,L9=1.,e9=0.;vec3 s9=nMonde;bool vif9=false;
 if(uAbri<.5&&uEtat12.x+uEtat12.z>.004&&(abs(nMonde.y)>.1||y9<.34||uEtat12.z>.004||vCode.x==6.)){
  vec3 g9=cross(dPx9,dPy9),v9=cameraPosition+vec3(0.,uHausse,0.)-vSol;if(dot(g9,v9)<0.)g9=-g9;g9*=inversesqrt(dot(g9,g9)+1e-18); // la facette telle qu'on la voit, quel que soit son sens
  if(dot(nMonde,g9)<0.)s9=-nMonde;up9=(g9.y+s9.y)*.5;vif9=up9>.155||y9<.34||uEtat12.z>.004||vCode.x==6.;
  if(vif9){L9=libre12(P9+vec2(s9.x*uPlan.x-s9.z*uPlan.y,s9.x*uPlan.y+s9.z*uPlan.x)*.24,vSol.y+.03);e9=uEtat12.x*L9*smoothstep(.16,.62,up9);couvert=e9>.615&&vCode.x!=6.&&vCode.y!=3.&&vGlow==0.;}}
 #endif
`
neige12.glsl.murs=`
 #ifdef GENS
 if(uAbri<.5&&uEtat12.x+uEtat12.y+uEtat12.z>.004){
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);
  float L9=libre12(P9,vSol.y+.12),n9=texture2D(uVoile12,vec2(P9.x+vSol.y*.4,P9.y)*1.9+vUvw.xy*.7).g,k9=uEtat12.y*L9*smoothstep(.40,.86,nMonde.y)*1.35-.52*n9;k9=smoothstep(0.,.18,k9);
  diffuseColor.rgb*=1.-.26*uEtat12.z*L9*smoothstep(-.3,.6,nMonde.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.66,.74),k9);weave.a=mix(weave.a,.5+.6*k9,k9);neigeux=k9;lustre*=1.-k9;}
 #else
 if(vif9||uEtat12.x>.004&&uAbri<.5&&weave.a<.28){ // sur un mur droit, un peu de givre se prend quand même dans les creux
  // Sur un mur, le grain suit le mur ; à plat, il suit le sol.
  bool plat9=abs(s9.y)>.72;vec2 h9=plat9?P9:vec2(abs(s9.x)>abs(s9.z)?vSol.z:vSol.x,vSol.y*1.2),hx9=plat9?vec2(dPx9.x*uPlan.x-dPx9.z*uPlan.y,dPx9.x*uPlan.y+dPx9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPx9.z:dPx9.x,dPx9.y*1.2),hy9=plat9?vec2(dPy9.x*uPlan.x-dPy9.z*uPlan.y,dPy9.x*uPlan.y+dPy9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPy9.z:dPy9.x,dPy9.y*1.2);
  vec4 n9=textureGrad(uVoile12,h9/3.1,hx9/3.1,hy9/3.1),m9=textureGrad(uVoile12,h9/.71+.4,hx9/.71,hy9/.71);float D9=uEtat12.x;
  // Mouillé : la pierre fonce, les coulures brillent.
  if(uEtat12.z>.004){float eau9=uEtat12.z*L9*(.34+.66*smoothstep(-.1,.7,up9))*mix(.6,1.,m9.b);diffuseColor.rgb*=1.-vec3(.36,.33,.29)*eau9;lustre=max(lustre,.85*eau9*smoothstep(.05,.8,up9));}
  // Les feuilles d'été s'en vont : sous le givre, le cœur des arbres redevient brindilles.
  if(vCode.x==6.&&vColor.b<vColor.r*1.05)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.085,.066)*(.6+1.1*dot(diffuseColor.rgb,vec3(1.8))),D9*.85);
  // Épaisseur : pleine à plat, encore bonne sur un toit raide, nulle sur un mur ; un bourrelet au pied des façades.
  float pied9=y9<.33&&y9>-.3?D9*L9*(1.-smoothstep(.02,.16+.26*n9.r,y9+.1))*(1.-smoothstep(.2,.5,abs(up9))):0.;
  float a9=e9*1.30-.50*(n9.r*.55+m9.g*.45)-(weave.a-.45)*.42*(1.-e9),k9=max(smoothstep(0.,.20,a9),smoothstep(.10,.60,pied9));
  if(k9>.002&&D9>.004){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.585,.66,.79),vec3(.735,.785,.85),clamp(n9.g*.5+m9.r*.6,0.,1.)),k9);
   weave.a=mix(weave.a,.34+(m9.a-.5)*.50+(n9.r-.5)*1.3+k9*.66,k9);moule*=1.-k9;lustre*=1.-k9;poli*=1.-k9;filtre*=1.-k9;mince*=1.-k9;vitre*=1.-k9*.85;neigeux=k9;}
 }
 #endif
 `
// Mille points de givre, et l'or des fenêtres sur tout ce qui les entoure.
neige12.glsl.eclat=`{
  #ifdef GENS
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float y9=vSol.y+1.6*smoothstep(18.,29.2,P9.x)*smoothstep(38.,44.,P9.y);
  #endif
  if(uAbri<.5&&uGlow>.01)outgoingLight+=diffuseColor.rgb*lueur12(P9,y9)*uGlow*3.2;
  #ifndef GENS
  if(neigeux>.5){float d9=length(vViewPosition);if(d9<11.){vec3 c9=floor(vSol*130.);float h9=al(dot(c9,vec3(1.,37.,71.)));h9=fract(h9*9.+dot(normalize(vViewPosition),vec3(5.,3.,4.)));outgoingLight+=reflectedLight.directDiffuse*step(.990,h9)*2.4*(1.-smoothstep(4.,11.,d9))*neigeux;}}
  #endif
  }
 `
// ---- Le sol --------------------------------------------------------------------------------------
// Neige fraîche, neige foulée, pierres qui percent là où l'on passe, empreintes ; ou bien flaques, ronds de pluie, pavés qui luisent.
neige12.glsl.sol={
 debut:`float L12=uEtat12.x+uEtat12.z>.004?libre12(vPlan,vSol.y+.06):1.,eau12=uEtat12.z*L12*.40,patin12=0.;
 `,
 // Ce que la neige sait déjà avant les pierres : là où elle les couvre de toute façon, on ne les lit pas. La patinoire, elle, laisse voir le fond.
 avant:`
  float passe12=0.,p12=0.,pas12=0.,anneau12=9.;vec4 a12=vec4(0.),b12=vec4(0.);
  if(uEtat12.x>.004){a12=texture2D(uVoile,vPlan/2.7);b12=texture2D(uVoile,vPlan/.62+.3);
   if(uFoulee12.w>.0){vec2 u12=abs(vPlan-uFoulee12.xy)*uFoulee12.z;float in12=smoothstep(.5,.45,max(u12.x,u12.y));if(in12>.0)pas12=(textureLod(uTrace12,vPlan*uFoulee12.z,0.).r*255.-128.)/127.*in12*(1.-smoothstep(9.,24.,loin)*.75);}
   // Là où l'on marche, la neige se tasse ; contre les murs, elle s'amoncelle.
   passe12=smoothstep(.40,.66,n1.b*.6+n2.r*.4)*(1.-vRim)*.55;p12=uEtat12.x*L12*1.46-.36*a12.r-passe12*.34+vRim*.30;if(uGel12>.003)anneau12=abs(length(vPlan-vec2(0.,67.))-6.2);
   couvert=anneau12>2.7&&p12-.87*(.44+.70*passe12)-max(0.,pas12)*.34>.27;}
 `,
 neige:`
  float k12=0.;
  if(uEtat12.x>.004){
   k12=couvert?1.:smoothstep(.02,.26,p12-(1.-turf*.5)*(ground0.h-.30)*(.44+.70*passe12)-max(0.,pas12)*.34*(1.-turf));
   float haut12=.110*a12.r+.030*b12.r-.055*pas12+.016*k12,f12=1.-.16*vRim;vec2 d12=vec2(dFdx(haut12),dFdy(haut12)); // la pente se lit d'un point à son voisin : aucune image de plus
   if(pas12!=0.)f12*=(1.-.40*smoothstep(.05,.9,pas12))*(1.+.20*max(0.,-pas12));
   vec3 c12=mix(mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(.15+a12.r*.55+b12.g*.40,0.,1.)),vec3(.50,.56,.665),passe12*.5)*f12;
   // Autour de la fontaine, l'eau a débordé et tout a pris : un anneau de glace, lisse sous un peu de poudre, rayé par les lames.
   if(anneau12<2.7){vec2 g12=vPlan-vec2(0.,67.);float r12=length(g12),o12=.16*(a12.r-.5)+.05*(b12.r-.5);patin12=uGel12*smoothstep(4.02,4.16,r12+o12*.6)*(1.-smoothstep(8.20,8.38,r12+o12));
    if(patin12>.003){float v12=atan(g12.x,g12.y),n12=texture2D(uVoile,vec2(v12*1.9,r12*.92)).b,m12=texture2D(uVoile,vec2(v12*3.1+.4,r12*1.7+v12*.35)).b,l12=1.-smoothstep(10.,20.,loin);
     float raie12=(smoothstep(.040,.0,abs(fract(n12*7.)-.5))+smoothstep(.034,.0,abs(fract(m12*6.)-.5)))*.5*l12,fis12=smoothstep(.022,.0,abs(texture2D(uVoile,vPlan/4.3).b-.5))*l12,poudre12=smoothstep(.53,.76,a12.r*.62+b12.g*.38);
     vec3 i12=mix(diffuseColor.rgb*vec3(.66,.92,1.10),vec3(.52,.73,.86),.76)*mix(.88,1.14,a12.g);i12=mix(i12,vec3(.74,.84,.91),clamp(raie12*.55+fis12*.75,0.,.9));i12=mix(i12,vec3(.66,.79,.88),smoothstep(.52,.72,b12.r)*.45);
     k12=mix(k12,poudre12*.70,patin12);diffuseColor.rgb=mix(diffuseColor.rgb,i12,patin12);ground0.d*=1.-patin12;ground0.h=mix(ground0.h,.55,patin12);d12*=1.-patin12*.7;pool=max(pool*(1.-patin12),patin12*.93);calme=patin12;}}
   diffuseColor.rgb=mix(diffuseColor.rgb,c12,k12);
   ground0.d=mix(ground0.d,d12,k12);ground0.h=mix(ground0.h,.55,k12);pool*=1.-k12;damp*=1.-k12;sec=1.-k12;}`,
 air:`if(uGlow>.003)outgoingLight+=diffuseColor.rgb*lueur12(vPlan,vSol.y+1.6*smoothstep(18.,29.2,vPlan.x)*smoothstep(38.,44.,vPlan.y))*uGlow*3.2;
`,
 ronds:`
   rip*=1.-calme;
   // La pluie : des ronds qui s'ouvrent dans les flaques, une goutte par case et par instant.
   if(uEtat12.w>.01&&pool>.05&&loin<17.){for(int i=0;i<2;i++){vec2 r12=vPlan*(i==0?3.1:4.7)+float(i)*7.3,c12=floor(r12),f12=fract(r12)-.5;vec3 h12=fract(sin(vec3(dot(c12,vec2(12.9,78.2)),dot(c12,vec2(39.3,11.1)),dot(c12,vec2(73.1,52.2))))*4375.5);float u12=fract(uTime*(.8+.5*h12.z)+h12.x);if(fract(h12.z*7.+floor(uTime*(.8+.5*h12.z)+h12.x)*.37)<uEtat12.w){vec2 v12=f12-(h12.xy-.5)*.4;float R12=length(v12)+1e-4,o12=(R12-u12*.46)*30.;rip+=v12/R12*sin(o12)*exp(-o12*o12*.10)*(1.-u12)*.16*(1.-smoothstep(9.,17.,loin));}}}
  `
}
// Les arbres : l'été s'en va des feuilles rondes, il reste des brindilles et du givre ; les sapins gardent leur vert sous la charge.
neige12.glsl.feuilles=`if(uEtat12.x>.004){vec3 n12=(vec4(normalize(vNormal),0.)*viewMatrix).xyz;vec2 P12=vec2(vLieu.x*uPlan.x-vLieu.z*uPlan.y,vLieu.x*uPlan.y+vLieu.z*uPlan.x);float sapin12=step(vCase.x,.5)*step(.5,vCase.y),q12=texture2D(uVoile,P12/1.3+vLieu.y*.6).g,D12=uEtat12.x;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.105,.078,.062),vec3(.21,.165,.135),brin.a)*(.7+.6*q12),D12*.94*(1.-sapin12));
    float k12=smoothstep(.02,.40,D12*(.30+1.05*smoothstep(-.75,.70,n12.y))-.62*q12-(.55-brin.a)*.62-sapin12*(1.06-.52*brin.a));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.50,.585,.74),vec3(.735,.785,.85),clamp(brin.a*1.2,0.,1.)),k12*mix(1.,.90,sapin12));}
    diffuseColor.rgb*=1.-.22*uEtat12.z;
    `
// Le sable de la lice : une poudre légère, plus épaisse au bord. Les traces, la mosaïque et les chevaliers restent bien lisibles.
neige12.glsl.sable=`
   if(uEtat12.x>.004){float e12=uEtat12.x*(.70+.62*smoothstep(8.,19.,rayon))-inc*.12,k12=smoothstep(.0,.26,e12-.74*bru.r-.36*bru2.r-(.5-sol.r)*1.5-max(0.,-foulee)*.30-mouille*.35);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.47,.55,.70),vec3(.735,.785,.85),clamp(fin*.9+bru.g*.55+foulee*.5,0.,1.)),k12*.94);relief=mix(relief,relief*.8+bru.r*.16+bru2.r*.30,k12)+k12*.022;mouille*=1.-k12;flaque*=1.-k12;inc*=1.-k12;}`
neige12.glsl.cour=`if(uAbri<.5&&uEtat12.x+uEtat12.z>.004){vec3 n12=normalize(vNo);vec4 q12=texture2D(uVoile,vLieu.xz/2.7),r12=texture2D(uVoile,vec2(vLieu.x+vLieu.z*.4,vLieu.y+vLieu.z)/.71);float h12=smoothstep(.30,.75,n12.y),k12=smoothstep(.02,.30,uEtat12.x*h12*1.35-.50*q12.r-.22*r12.g);vec3 l12=outgoingLight/max(diffuseColor.rgb,vec3(.03));
    outgoingLight*=1.-uEtat12.z*(.16+.22*h12)*(1.-k12);outgoingLight=mix(outgoingLight,min(l12,vec3(2.2))*mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(q12.g*.6+r12.r*.5,0.,1.)),k12);}
   `
// Sur les heaumes et les épaules de ceux qui restent dehors.
neige12.glsl.fer=`if(uEtat12.y>.004&&uAbri<.5){float haut12=dot(normalize(vNormal),viewMatrix[1].xyz);if(haut12>.52){float k12=smoothstep(.02,.24,uEtat12.y*smoothstep(.52,.95,haut12)*1.1-.48*grit(vRest*21.));if(k12>.004){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.66,.74),k12);gloss*=1.-k12;}}} // rien ne tient sur ce qui penche : le grain ne se calcule que là-haut
 `
if(layered){
 const G=neige12,avant=parements.assembler,partages=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uSec18','uPlan','uAbri'])u[k]=airs[k];return u}
 // Une matière déjà écrite reçoit sa neige à la fin de sa propre recette, une seule fois.
 const reprises=new WeakSet(),blanchir=(m,fn)=>{if(!m||reprises.has(m))return m;reprises.add(m);const base=m.onBeforeCompile,cle=m.customProgramCacheKey();m.onBeforeCompile=function(s,r){base?.call(this,s,r);Object.assign(s.uniforms,partages());fn(s)};m.customProgramCacheKey=()=>cle+'-12';return m}
 G.blanchir=blanchir
 {const F=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec2 uPlan;uniform vec4 uEtat12;').replace('#include <normal_fragment_begin>',G.glsl.feuilles+'#include <normal_fragment_begin>')},faire=futaie.matiere;for(const m of futaie.matieres.values())blanchir(m,F);futaie.matiere=(...q)=>blanchir(faire(...q),F)}
 if(piste.sol)blanchir(piste.sol.material,s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;').replace('float mouille=clamp(','float mouille=clamp(uEtat12.z*(.36+.62*bru2.r)+').replace('relief=mix(relief,(sol.r-.5)*.01,flaque);','relief=mix(relief,(sol.r-.5)*.01,flaque);'+G.glsl.sable)})
 {const F=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;uniform float uAbri;').replace('#include <specularmap_fragment>',G.glsl.fer+'#include <specularmap_fragment>')},tailler9=suitMaterial;suitMaterial=function(...q){return blanchir(tailler9(...q),F)};for(const p of [a,b])for(const m of [p?.cloak,p?.hard])if(m)blanchir(m,F)}
 // La cour et le haut de la tour ont leur propre maçonnerie (matieres.js) : à ciel ouvert, elle blanchit et se mouille aussi.
 if(typeof matiereInterieure==='function'){const F=s=>{const dit=/uniform[^;]*\buAbri\b/.test(s.fragmentShader);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;'+(dit?'':'uniform float uAbri;')).replace('#include <opaque_fragment>',G.glsl.cour+'#include <opaque_fragment>')},faire=matiereInterieure;matiereInterieure=function(...q){return blanchir(faire(...q),F)};if(typeof interieur==='object'&&interieur.matiere)blanchir(interieur.matiere,F)}
 // La matière commune : on ajoute à la fin de ce qu'elle assemble, au moment où elle se compile.
 parements.assembler=()=>{const a=avant();if(!a.teinte.includes('//avant'))console.warn('neige : la pierre a changé de recette')
  return {tete:a.tete+G.glsl.outils+'uniform sampler2D uVoile12;',teinte:a.teinte.replace('//avant',G.glsl.avant)+G.glsl.murs,eclat:G.glsl.eclat+a.eclat}}
 // Les sols.
 soilGLSL.head+=G.glsl.outils+'uniform sampler2D uTrace12;uniform vec4 uFoulee12;uniform float uGel12,uGlow;'
 soilGLSL.color=G.glsl.sol.debut+soilGLSL.color.replace('nn.z-.67+vMat.w+','nn.z-.67+vMat.w+eau12+').replace('//avant',G.glsl.sol.avant)+'\n'+G.glsl.sol.neige
 soilGLSL.normal=soilGLSL.normal.replace('vec3 wave=',G.glsl.sol.ronds+'vec3 wave=')
 soilGLSL.air=G.glsl.sol.air+soilGLSL.air
 const miens=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uTrace12','uFoulee12','uGel12','uGlow'])u[k]=airs[k];return u},peauAvant=soilMaterial
 soilMaterial=function(...a){const m=peauAvant(...a);Object.assign(soils.uniforms,miens());return m};if(soils.uniforms)Object.assign(soils.uniforms,miens())
}
// ---- La vue de dessus : à quelle hauteur le ciel s'arrête -----------------------------------------
if(!R.software&&R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=neige12,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const haut=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float vY;void main(){gl_FragColor=vec4(vY,0.,0.,1.);}'})
 // Une corde, un fanion, une branche n'abritent personne : on efface ce qui est plus étroit qu'une main, sans toucher au bord des toits.
 const creuse=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},sens:{value:1}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D src;uniform vec2 pas;uniform float sens;varying vec2 vUv;void main(){float h=texture2D(src,vUv).r*sens;for(int i=1;i<=3;i++){float k=float(i)/3.;h=max(h,max(texture2D(src,vUv+pas*k).r*sens,texture2D(src,vUv-pas*k).r*sens));}gl_FragColor=vec4(h*sens,0.,0.,1.);}'})
 const toileDe=(w,h,fond)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RedFormat,depthBuffer:!!fond,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 // Deux matières de plus, nées pendant la présentation du premier duel d'hiver : elles s'annoncent derrière le rideau, dans une image du même format.
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,true),s=new T.Scene();s.add(new T.Mesh(plein.geometry,haut));plein.material=creuse;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 const matte=o=>o.isMesh&&!o.isInstancedMesh&&o.geometry?.attributes.normal&&!o.geometry.attributes.joint&&!o.geometry.attributes.mat&&(o.material?.isMeshLambertMaterial||o.material?.isMeshPhongMaterial)&&!o.userData.sand&&!o.userData.sansAbri&&(!o.userData.fete||o.userData.la&&o.userData.abrite)
 function fixes(){
  const L=[];town.updateWorldMatrix(true,true)
  if(builtTown)for(const o of town.children)if(matte(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o)
  const arene=o=>{if(o===town||o===backdrop||!o.visible)return;if(matte(o)&&o.receiveShadow){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;if(s.radius<34&&hypot(s.center.x,s.center.z)<44)L.push(o)}for(const c of o.children)arene(c)};for(const o of land.children)arene(o)
  return L
 }
 G.fixes=fixes;const feteOn=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 G.lueurAFaire=()=>{if(G.abri)etaler(poserLueur(fixes()),'lueur')}
 function* poserAbri(){
  const [x0,z0,w,d]=G.cadre,W=Math.round(w*G.grains.k),H=Math.round(d*G.grains.k),objets=fixes(),scene=new T.Scene();scene.matrixWorldAutoUpdate=false
  for(const o of objets){const m=new T.Mesh(o.geometry,haut);m.matrixAutoUpdate=false;m.matrixWorld.copy(o.matrixWorld);m.frustumCulled=false;scene.add(m)}
  const mailles=scene.children,cam=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,1,120),m=toWorld(x0+w/2,z0+d/2),h=toWorld(0,-1);cam.position.set(m.x,60,m.z);cam.up.set(h.x,0,h.z);cam.lookAt(m.x,0,m.z);cam.updateMatrixWorld();cam.updateProjectionMatrix()
  const A=toileDe(W,H,true),B=toileDe(W,H);let fait=false
  const tient=(vers,efface,dessin)=>{const la=R.getRenderTarget(),fond=R.getClearColor(new T.Color()),voile=R.getClearAlpha(),auto=R.autoClear,ombres=R.shadowMap.autoUpdate;R.autoClear=efface;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(vers);dessin();R.setRenderTarget(la);R.setClearColor(fond,voile);R.autoClear=auto;R.shadowMap.autoUpdate=ombres}
  try{
   for(let i=0;i<mailles.length||!i;i+=48){tient(A,!i,()=>{scene.children=mailles.slice(i,i+48);R.render(scene,cam)});yield}
   const passe=(de,vers,x,y,sens)=>{creuse.uniforms.src.value=de.texture;creuse.uniforms.pas.value.set(x*G.grains.rayon/w,y*G.grains.rayon/d);creuse.uniforms.sens.value=sens;plein.material=creuse;tient(vers,true,()=>R.render(toile,oeil))}
   passe(A,B,1,0,-1);yield;passe(B,A,0,1,-1);yield;passe(A,B,1,0,1);yield;passe(B,A,0,1,1);fait=true
  }finally{B.dispose();if(!fait)A.dispose()}
  G.abri?.dispose();G.abri=A;airs.uAbri12.value=A.texture;airs.uCadre12.value.set(x0,z0,1/w,1/d)
  if(!G.lueur||G.lueur.objets!==objets.length||G.lueur.fete!==feteOn())yield* poserLueur(objets)
 }
 // Chaque vitre allumée, chaque lanterne verse sa part ; deux flous, l'un près du mur, l'autre au milieu de la rue.
 function* poserLueur(objets){
  const [x0,z0,w,d]=G.cadre,k=G.grains.lueur,W=Math.round(w*k),H=Math.round(d*k),S=new Float32Array(W*H),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),n9=new T.Vector3()
  const verse=(X,Z,q)=>{const p=toTown(X,Z),i=(p.x-x0)*k-.5,j=(p.z-z0)*k-.5,I=Math.floor(i),J=Math.floor(j),u=i-I,t9=j-J;if(I<0||J<0||I>=W-1||J>=H-1)return;const o=J*W+I;S[o]+=q*(1-u)*(1-t9);S[o+1]+=q*u*(1-t9);S[o+W]+=q*(1-u)*t9;S[o+W+1]+=q*u*t9}
  let vus=0,lus9=0
  for(const o of objets){const g=o.geometry,F=g.attributes.fx,P=g.attributes.position,I=g.index?.array;if(!F||!I||o.material.alphaToCoverage)continue;const e=F.array,pas=F.itemSize
   for(let i=0;i<I.length;i+=3){if(++lus9%9000===0)yield;const q=e[I[i]*pas+1];if(q<.35)continue // seulement ce qui s'allume avec le soir
    v.fromBufferAttribute(P,I[i]);a.fromBufferAttribute(P,I[i+1]);b.fromBufferAttribute(P,I[i+2]);const X=(v.x+a.x+b.x)/3,Y=(v.y+a.y+b.y)/3,Z=(v.z+a.z+b.z)/3;if(Y>8.5)continue
    a.sub(v);b.sub(v);n9.crossVectors(a,b);const s=n9.length()/2;if(s<1e-5)continue;n9.multiplyScalar(.5/(s||1)) // la lumière part devant la vitre
    v.set(X+n9.x*.55,Y,Z+n9.z*.55).applyMatrix4(o.matrixWorld);verse(v.x,v.z,min(s,.5)*q*(Y<4.6?1:.45))}
   if(++vus%6===0)yield}
  for(const l of lamps){const p=l?.p||l;if(!p||!Number.isFinite(p.x??p[0]))continue;const x=p.x??p[0],z=p.z??p[2],q=toWorld(x,z);verse(q.x,q.z,.55)}
  if(feteOn())for(const [x,y,z,q] of fete12.feux){const p=toWorld(x,z);verse(p.x,p.z,q*(y<4.6?1:.7))}
  yield
  const flou=(A,r)=>{const n=Math.ceil(r*k*2.6),N=Array.from({length:n+1},(_,i)=>Math.exp(-i*i/(2*r*r*k*k)));const B=new Float32Array(W*H),C=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=A[j*W+i];if(!q)continue;for(let t9=-n;t9<=n;t9++){const x=i+t9;if(x>=0&&x<W)B[j*W+x]+=q*N[abs(t9)]}}for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=B[j*W+i];if(q<1e-6)continue;for(let t9=-n;t9<=n;t9++){const y=j+t9;if(y>=0&&y<H)C[y*W+i]+=q*N[abs(t9)]}}return C}
  const F1=flou(S,.62);yield;const F2=flou(S,2.1);yield
  const D=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=F1[j*W+i]*.105+F2[j*W+i]*.034;D[(H-1-j)*W+i]=255*Math.sqrt(1-Math.exp(-q))}
  const t9=new T.DataTexture(D,W,H,T.RedFormat,T.UnsignedByteType);t9.minFilter=t9.magFilter=T.LinearFilter;t9.unpackAlignment=1;t9.needsUpdate=true;G.lueur?.texture.dispose();G.lueur={texture:t9,objets:objets.length,fete:feteOn()};airs.uLueur12.value=t9
 }
 // La carte graphique a été reprise puis rendue (relance.js) : la vue de dessus n'existait que chez elle, on la refait. Les traces de pas et les lueurs, gardées en mémoire, repartent d'elles-mêmes.
 G.reprendre=()=>{G.fait='';airs.uCadre12.value.set(0,0,0,0)}
 if(typeof C.addEventListener==='function')C.addEventListener('webglcontextrestored',G.reprendre)
 let attente=0
 G.tenir=()=>{
  const etat='m'+(typeof fete12==='object'&&fete12.on&&fete12.posee?'f':'')+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||roomNow||!coulisses.pret||!G.besoin())return false
  if(++attente<4)return false;attente=0;G.fait=etat;etaler(poserAbri(),'abri');return true
 }
 listeners.push(name=>{if(name==='draw')G.tenir();if(name==='meuble')G.fait=''})
}
// Ce que soulève un pas, une chute ou un coup sur la neige est de la poudreuse, pas du sable. Dans une salle, rien ne change.
listeners.push(name=>{if(name==='draw'&&fumees.blanc)fumees.blanc.value=roomNow?0:clamp((neige12.etat.x-.25)/.4)})
//@@ saisons.js
'use strict'
// Les saisons. Le temps qu'il fait sur Heaumebourg : il passe d'un état à l'autre en douceur, jamais d'un coup.
// Tout tient dans « air », des valeurs de 0 à 1 qui glissent vers leur but ; les matières (neige.js), la lumière et ce qui tombe du ciel les lisent.
// « Selon le jour » : la même date donne le même temps à tout le monde. Aucune règle du duel n'en dépend : ni la prise au sol, ni la vitesse, ni les coups.
const saisons12={
 temps:{jour:['Selon le jour','Il suit la saison'],soleil:['Grand soleil','Un ciel tout bleu'],nuages:['Nuages','Leurs ombres traversent la place'],pluie:['Pluie','Flaques et parapluies'],brume:['Brume','La mer disparaît'],vent:['Grand vent','Feuilles et bannières'],neige:['Neige','Elle recouvre tout']},
 fetes:{date:['À sa date','De la mi-décembre à la mi-janvier'],oui:['Toute l’année','Quand tu veux'],non:['Jamais','La ville reste comme avant']},
 //          nuages    flocons  au sol  gouttes  mouillé   brume     vent
 etats:{soleil:[0,      0,      0,      0,       0,        0,        .25],
        nuages:[.42,    0,      0,      0,       0,        0,        .45],
        pluie: [1,      0,      0,      1,       1,        .16,      .5],
        brume: [.5,     0,      0,      0,       .22,      1,        .06],
        vent:  [.26,    0,      0,      0,       0,        0,        1],
        neige: [.78,    1,      1,      0,       0,        .14,      .22],
        gel:   [.10,    0,      .94,    0,       0,        .05,      .12]},
 noms:['voile','neige','sol','pluie','mouille','brume','vent'],
 //  par seconde : monter, descendre
 pas:{voile:[.055,.045],neige:[.07,.06],sol:[.022,.013],pluie:[.07,.09],mouille:[.05,.012],brume:[.035,.03],vent:[.09,.07]},
 air:{voile:0,neige:0,sol:0,pluie:0,mouille:0,brume:0,vent:.25,arc:0},
 choix:'jour',fete:'date',quel:'soleil',presse:0,force:null,suivants:[]
}
{
 const S=saisons12,A=S.air
 // ---- Quel temps, aujourd'hui ? ---------------------------------------------------------------------
 const sort9=n=>{n=Math.imul(n^61^n>>>16,9);n^=n>>>4;n=Math.imul(n,668265261);return ((n^n>>>15)>>>0)/4294967296}
 const ciels={hiver:{neige:.30,gel:.18,nuages:.22,pluie:.12,brume:.10,soleil:.08},printemps:{soleil:.34,nuages:.26,pluie:.20,vent:.12,brume:.08},ete:{soleil:.58,nuages:.27,pluie:.08,vent:.07},automne:{soleil:.22,nuages:.22,pluie:.20,brume:.17,vent:.19},fete:{neige:.62,gel:.38}}
 const tirage=(table,x)=>{for(const k in table){if((x-=table[k])<0)return k}return Object.keys(table)[0]}
 S.dateFete=d=>{const m=d.getMonth(),j=d.getDate();return m===11&&j>=15||m===0&&j<=15}
 // L'Histoire a son heure et son ciel à elle (recit.js) : ni neige ni fête n'y entrent, quels que soient la date et les réglages.
 S.enHistoire=()=>typeof partie==='object'&&partie.courante==='histoire'
 S.enFete=(d=S.maintenant())=>!S.enHistoire()&&(S.fete==='oui'||S.fete!=='non'&&S.dateFete(d))
 S.maintenant=()=>new Date()
 // Un temps pour la journée, et des passages d'une demi-heure. La brume ne vient que le matin.
 S.duJour=(d=S.maintenant())=>{const m=d.getMonth(),jour=d.getFullYear()*372+m*31+d.getDate(),h=d.getHours()+d.getMinutes()/60,tr=Math.floor(h*2),table=S.enFete(d)?ciels.fete:ciels[m<2||m===11?'hiver':m<5?'printemps':m<8?'ete':'automne'];let k=tirage(table,sort9(jour*97));if(sort9(jour*97+tr*13+5)>.58)k=tirage(table,sort9(jour*31+tr*7+1));if(k==='brume'&&(h<5||h>11))k='nuages';return k}
 S.voulu=(d=S.maintenant())=>S.force||(S.enHistoire()?'soleil':S.choix==='jour'?S.duJour(d):S.choix)
 // Pendant la fête, la neige reste au sol quel que soit le ciel ; seule la pluie l'entame.
 S.but=(k=S.voulu(),fete=S.enFete())=>{const o={},v=S.etats[k]||S.etats.soleil;S.noms.forEach((n,i)=>o[n]=v[i]);if(fete&&k!=='neige')o.sol=k==='pluie'?.5:max(o.sol,.9);return o}
 S.poser=(k=S.voulu())=>{Object.assign(A,S.but(k),{arc:0});S.quel=k;S.appliquer?.();return A}
 let vu=0,avant=0
 // Ce que le temps ou la fête fait paraître : hors saison, l'objet n'appartient à aucun quartier, donc aucune vue ne le dessine.
 S.montrer=(m,zone,v)=>{if(!m||m.userData.la===v)return;m.userData.la=v;m.traverse(o=>{o.userData.q=v?zone:'sans12'});m.visible=false;seen=''}
 // Les obstacles de saison se posent et se retirent d'un bloc : ils n'existent pas hors de leur saison, et les habitants refont alors leur plan, petit à petit.
 S.obstacles=(L,v)=>{if(!!L.la===v)return;L.la=v;const T9=[[solids,L.filter(s=>!s.toile)],[auvents,L.filter(s=>s.toile)]];for(const [tas,l] of T9)if(v)tas.push(...l);else for(const s of l){const i=tas.indexOf(s);if(i>=0)tas.splice(i,1)}
  rangs.n=-1;if(plan.libre)etaler(dresseur(),'plan12')}
 S.avancer=d=>{
  if((vu-=d)<=0){vu=1;const k=S.voulu();if(k!==S.quel){const de=S.quel;S.quel=k;if(de==='pluie'&&k!=='pluie')S.apres=t+14;signal('temps',{de,vers:k})}}
  const B=S.but(S.quel),v=S.presse>0?3.2:1;S.presse=max(0,S.presse-d)
  for(const n of S.noms){const [m,b]=S.pas[n],e=B[n]-A[n];A[n]+=clamp(e,-b*v*d,m*v*d)}
  // L'arc-en-ciel : quand la pluie cesse et que le soleil revient, de jour seulement.
  const arc=S.apres&&t>S.apres&&t<S.apres+150&&A.pluie<.35?1:0;A.arc+=clamp(arc*(1-(lens.night||0))-A.arc,-.05*d,.08*d);S.appliquer()
 }
 S.appliquer=()=>{airs.uEtat12.value.set(A.sol,A.sol*(.35+.65*A.neige),A.mouille,A.pluie)}
 // ---- La lumière ------------------------------------------------------------------------------------
 // Sous les nuages, le soleil se voile et le ciel éclaire davantage ; la neige renvoie du bleu par en dessous.
 if(!R.software&&skyDome?.material?.uniforms?.zenith){
  const U=skyDome.material.uniforms,C=(...h)=>h.map(x=>new T.Color(x)),gris={zenith:C(0x8296b4,0x3f5690,0x111b44),milieu:C(0xaebdd2,0x7088ba,0x1c2f66),bas:C(0xdbe3ec,0xb3b6d2,0x33498a),halo:C(0xd8dce4,0xd0b4c0,0x6f86cc),brume:C(0xdfe7ee,0xaab2d4,0x2a3d74),fond:C(0xb9c9da,0x8595c4,0x22346a)}
  // L'heure bleue, quand la neige tient : tout le dehors vire au bleu, seules les fenêtres et les lampions restent d'or.
  const bleu={zenith:0x2f4d97,milieu:0x5f82c6,bas:0xc7b3d0,halo:0xf0b69c,brume:0x9fb0dc,fond:0x7a92cc},c9=new T.Color(),heure=(L,o)=>o.copy(L[0]).lerp(L[1],shownDusk).lerp(L[2],shownNight),vers=(but,L,k)=>but.lerp(heure(L,c9),k),cible=k=>k==='brume'?ciel.commun.uBrume.value:k==='fond'?ciel.commun.uFond.value:U[k].value
  const sousNeige=C(0xb9c6e6,0x8d9cd8,0x4a5ea8),jourAvant=daylight;let cle='',saut=1e-6,mien=-1
  daylight=function(){
   const q=[A.voile,A.sol,A.brume].map(v=>Math.round(v*160)).join();if(q!==cle){cle=q;shownDusk=-1;lens.dusk+=saut=-saut}
   jourAvant();if(hemi.intensity===mien)return
   if(!shownIn){const v=max(A.voile,A.brume*.8),s=A.sol,u=s*ease((shownDusk-.35)/.55)*(1-.55*shownNight)
    sunMain.intensity*=mix(1,.40,v)*mix(1,.62,u);hemi.intensity*=mix(1,1.20,v)*mix(1,1.10,s)*mix(1,.80,u);if(coolSun)coolSun.intensity*=mix(1,.8,v)
    vers(hemi.groundColor,sousNeige,s*.78);vers(hemi.color,gris.milieu,v*.45);hemi.color.lerp(c9.setHex(0x6f8ee6),u*.62);sunMain.color.lerp(c9.setHex(0x93a9f0),u*.80)
    const b=A.brume;for(const k in gris){cible(k).lerp(c9.setHex(bleu[k]),u*.85);vers(cible(k),gris[k],clamp(v*.86+b*.2))}vers(world.fog.color,gris.brume,clamp(v*.8+s*.35))
   }
   mien=hemi.intensity
  }
 }
 // L'heure bleue : en hiver le soir tombe tôt. Dehors le bleu, aux fenêtres l'or.
 S.heureBleue=()=>{if(roomNow&&!roomNow.dehors||typeof sheet==='object'&&sheet?.large)return null;const n=max(S.air.sol,S.enFete()?1:0);if(n<.05)return null;const [d,k]=moodGoal();let D=d,N=k;if(mood==='soir')N=.56;else if(mood==='auto'){const h=S.maintenant().getHours()+S.maintenant().getMinutes()/60;if(h>=15.5&&h<21){const u=ease((h-15.5)/1.7);D=max(d,mix(d,.95,u));N=max(k,.60*ease((h-16.2)/1.6))}else if(h>=6&&h<9.2){N=max(k,.5*(1-ease((h-7.4)/1.6)));D=max(d,mix(.92,d,ease((h-7.4)/1.8)))}}return [mix(d,D,n),mix(k,N,n)]}
 if(typeof breathe==='function'){const souffle=breathe;breathe=function(d){const D=lens.dusk,N=lens.night||0;souffle(d);const q=S.heureBleue();if(!q)return;const k=min(1,d*.7);lens.dusk=mix(D,q[0],k);lens.night=mix(N,q[1],k);airs.uDusk.value=lens.dusk;airs.uNight.value=lens.night;airs.uGlow.value=(clamp(lens.dusk*1.5-.62)*.8+lens.night*.3)*(1+.22*S.air.sol);shine.value=1-.5*lens.night}}
 // ---- Ce qui tombe du ciel ----------------------------------------------------------------------------
 // Un seul appel de dessin : une boîte de flocons (ou de gouttes) suit la caméra. Rien ne tombe sous un toit. En duel, tout reste derrière les chevaliers.
 if(!R.software){
  const n=1700,P=new Float32Array(n*3),G=new Float32Array(n*2),r=dice(1212);for(let i=0;i<n;i++){P.set([r(1),r(1),r(1)],i*3);G[i*2]=r(1);G[i*2+1]=(i+.5)/n}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('sort',new T.BufferAttribute(G,2))
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uGlow:airs.uGlow,uLueur12:airs.uLueur12,echelle:{value:400},force:{value:0},boite:{value:new T.Vector3(24,11,24)},vent:{value:new T.Vector2()},devant:{value:0}}
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:u,
   vertexShader:`attribute vec2 sort;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 boite;uniform float uTime,uNight,uDusk,uGlow,echelle,force,devant;varying vec4 teinte;
   void main(){float s=sort.x,v=.62+.75*s;vec3 p=position*boite;p.y-=uTime*v;p.xz+=vent*uTime*(.8+.4*s)+vec2(sin(uTime*(.7+s)+position.z*40.),cos(uTime*(.55+.8*s)+position.x*37.))*(.16+.22*s);
    vec3 o=cameraPosition-boite*vec3(.5,.42,.5);p=o+mod(p-o,boite);teinte=vec4(0.);gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;
    if(sort.y>force)return;vec2 q=vec2(p.x*uPlan.x-p.z*uPlan.y,p.x*uPlan.y+p.z*uPlan.x),c=(q-uCadre12.xy)*uCadre12.zw;float or=0.;
    if(uCadre12.z>0.&&c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.){c.y=1.-c.y;if(p.y<textureLod(uAbri12,c,0.).r-.05)return;or=textureLod(uLueur12,c,0.).r;or*=or*(1.-smoothstep(2.5,6.5,p.y))*uGlow;}
    vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.5||-w.z<devant)return;gl_Position=projectionMatrix*w;float d=-w.z,t=(.026+.034*s*s)*echelle/d;gl_PointSize=clamp(t,1.6,devant>0.?7.:20.);
    vec3 j=mix(mix(vec3(.96,.98,1.),vec3(.98,.86,.84),uDusk*.7),vec3(.50,.60,.90),uNight);teinte=vec4(j+vec3(1.,.56,.20)*or*1.3,min(1.,t/1.6)*smoothstep(.5,1.6,d)*(1.-smoothstep(boite.x*.34,boite.x*.5,length(p.xz-cameraPosition.xz)))*mix(.92,.70,uNight));}`,
   fragmentShader:`varying vec4 teinte;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.12,length(q))*teinte.a;if(a<.01)discard;gl_FragColor=vec4(teinte.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='flocons';world.add(m);S.flocons=m
  S.tomber=()=>{const duel=!roam.active,k=A.neige*(duel?.42:1);m.visible=k>.01&&!(roomNow&&!roomNow.dehors);if(!m.visible)return;u.force.value=k;u.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360);const w=.25+A.vent*1.2;u.vent.value.set(ciel.vent.x*.05*w,ciel.vent.z*.05*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
 }else S.tomber=()=>{}
 // ---- Chaque image -----------------------------------------------------------------------------------
 listeners.push(name=>{
  if(name==='ready')S.poser()
  if(name==='partie'){S.lire();vu=0;S.poser()} // d'une partie à l'autre, sous le voile : le temps change d'un coup
  if(name!=='draw')return
  const n=horloge12(),d=clamp(n-avant,0,.25);avant=n;S.avancer(d);S.tomber()
 })
 // ---- Les réglages ------------------------------------------------------------------------------------
 S.lire=()=>{const c=keep.get('temps','jour'),f=keep.get('fete','date');S.choix=Object.hasOwn(S.temps,c)?c:'jour';S.fete=Object.hasOwn(S.fetes,f)?f:'date'}
 S.lire();S.poser()
 S.choisir=(quoi,k)=>{if(quoi==='temps')S.choix=k;else S.fete=k;keep.set(quoi,k);vu=0;S.presse=45;signal('temps',{choisi:quoi})}
 if(typeof partie==='object'&&partie.communs){partie.communs.add('temps');partie.communs.add('fete')}
 if(typeof accueil==='object'&&accueil.rayons)accueil.rayons.push(o=>{
  const {rayon,bouton,coche,bruit,peindre}=o,carte=(quoi,k,[n,d],on)=>coche(bouton('carte',()=>{S.choisir(quoi,k);bruit('choix');peindre()},make('strong','',n),make('small','',d)),on)
  return o.el2('div','saisons12',rayon('Le temps','qui',...Object.entries(S.temps).map(([k,v])=>carte('temps',k,v,S.choix===k))),rayon('Fête de l’hiver','qui',...Object.entries(S.fetes).map(([k,v])=>carte('fete',k,v,S.fete===k))),...S.enHistoire()?[make('p','note12','Dans l’Histoire, le ciel suit le récit.')]:[])
 })
}
//@@ foulees.js
'use strict'
// Les foulées. La neige garde les pas : bottes, sabots, pattes, boules qui s'écrasent. Une carte de quarante mètres suit le promeneur ;
// un octet par point : 128 est la neige intacte, au-dessus c'est creux, en dessous c'est le bourrelet que le pied a poussé.
// Quand la carte avance, seules les cases neuves sont écrites ; quand il neige, les creux se comblent, case après case.
const foulees12={cote:40,k:32,case:4,octets:null,carte:null,centre:null,passants:[],sales:new Set(),neuves:new Set()}
if(layered){
 const F=foulees12,N=F.cote*F.k,C=F.case*F.k,Q9=32,nc=F.cote/F.case,nq=N/Q9,D=F.octets=new Uint8Array(N*N).fill(128)
 const carte=F.carte=new T.DataTexture(D,N,N,T.RedFormat,T.UnsignedByteType);carte.wrapS=carte.wrapT=T.RepeatWrapping;carte.minFilter=carte.magFilter=T.LinearFilter;carte.unpackAlignment=1;carte.needsUpdate=true
 airs.uTrace12.value=carte
 const grande=new T.DataTexture(new Uint8Array(C*C),C,C,T.RedFormat,T.UnsignedByteType),petite=new T.DataTexture(new Uint8Array(Q9*Q9),Q9,Q9,T.RedFormat,T.UnsignedByteType),coin=new T.Vector2();for(const q of [grande,petite])q.unpackAlignment=1
 const envoie=(x,y,n,q)=>{const d=q.image.data;for(let j=0;j<n;j++)d.set(D.subarray((y+j)*N+x,(y+j)*N+x+n),j*n);R.copyTextureToTexture?.(coin.set(x,y),q,carte)},mod=(i,n)=>((i%n)+n)%n
 // ---- Une empreinte ---------------------------------------------------------------------------------
 // d : distance au bord de la forme (1 au bord). La semelle a une pointe et un talon ; le sabot, un arc ouvert vers l'arrière.
 const formes={
  pied:{L:.150,W:.078,d:(u,v)=>min(hypot((u-.22)/.74,v/(1-.10*u)),hypot((u+.66)/.36,v/.80))},
  sabot:{L:.075,W:.070,d:(u,v)=>{const r=hypot(u,v);return abs(r-.68)/.34+(u<-.55?(-.55-u)*3:0)}},
  patte:{L:.045,W:.040,d:(u,v)=>min(hypot((u+.35)/.55,v/.62),hypot((u-.55)/.32,(v-.5)/.30),hypot((u-.70)/.32,v/.28),hypot((u-.55)/.32,(v+.5)/.30))},
  boule:{L:.17,W:.17,d:(u,v)=>hypot(u,v)*(1+.16*sin(atan2(u,v)*7))}
 }
 F.marque=(x,z,h,forme='pied',force=1,ecran=true)=>{
  const f=formes[forme],k=F.k,R9=max(f.L,f.W)*1.75,s=sin(h),c=cos(h),x0=Math.floor((x-R9)*k),x1=Math.ceil((x+R9)*k),z0=Math.floor((z-R9)*k),z1=Math.ceil((z+R9)*k)
  if(F.centre&&(abs(x-F.centre.x)>F.cote/2-.5||abs(z-F.centre.z)>F.cote/2-.5))return
  for(let j=z0;j<=z1;j++){const J=mod(j,N);for(let i=x0;i<=x1;i++){const dx=(i+.5)/k-x,dz=(j+.5)/k-z,d=f.d((dx*s+dz*c)/f.L,(dx*c-dz*s)/f.W);if(d>1.7)continue
   const o=J*N+mod(i,N),creux=1-ease((d-.70)/.44),bord=ease((d-1)/.22)*(1-ease((d-1.22)/.46));D[o]=creux>.02?max(D[o],128+127*force*creux):D[o]<=130?min(D[o],128-64*force*bord):D[o]}}
  if(ecran)for(let j=Math.floor(z0/Q9);j<=Math.floor(z1/Q9);j++)for(let i=Math.floor(x0/Q9);i<=Math.floor(x1/Q9);i++)F.sales.add(mod(j,nq)*nq+mod(i,nq))
 }
 // ---- Les allées et venues d'avant ton arrivée ---------------------------------------------------------
 // Des chemins d'une porte à l'autre, toujours les mêmes : la place n'est jamais une page blanche.
 let anciens=null;const bande=[] // les cases neuves dont les vieilles traces attendent leur tour
 function preparer(){
  anciens=new Map();const r=dice(2412),buts=[...doors.map(d=>[d.x??d[0],d.z??d[1]]),[0,63],[3.4,69],[-3.4,65.6],[-5,60.4],[1.2,71.6],[-8,72],[6,72.4],[0,52],[0,45],[0,38],[15,67],[-16,67],[-22,67]].filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>31&&p[1]<92&&abs(p[0])<30)
  const pose=(x,z,h,forme,f)=>{const k=Math.floor(x/F.case)+','+Math.floor(z/F.case);let L=anciens.get(k);if(!L)anciens.set(k,L=[]);L.push([x,z,h,forme,f])}
  for(let n=0;n<96;n++){const A9=buts[r()*buts.length|0],B9=buts[r()*buts.length|0],L=hypot(B9[0]-A9[0],B9[1]-A9[1]);if(L<4||L>34)continue
   const w=r(-1.6,1.6),bete=n%11===7,pas=bete?.62:r(.34,.42),h0=atan2(B9[0]-A9[0],B9[1]-A9[1]),f=r(.45,.95),m=Math.floor(L/pas);let x=A9[0],z=A9[1]
   for(let i=0;i<m;i++){const u=i/m,v=u+.02,P=u=>{const X=mix(A9[0],B9[0],u)+cos(h0)*w*sin(PI*u),Z=mix(A9[1],B9[1],u)-sin(h0)*w*sin(PI*u),q=hypot(X,Z-67),e=q<4.3?4.3/max(q,.1):1;return [X*e,67+(Z-67)*e]},[X,Z]=P(u),[X1,Z1]=P(v),h=atan2(X1-X,Z1-Z),c=(i&1?1:-1)*(bete?.10:.085);x=X+cos(h)*c;z=Z-sin(h)*c;pose(x,z,h+(i&1?.12:-.12)+r(-.08,.08),bete?'sabot':'pied',f*r(.75,1))
    if(bete)pose(x-sin(h)*.34,z-cos(h)*.34,h,'sabot',f)}}
  for(let n=0;n<26;n++){let x=r(-13,13),z=r(55,80),h=r(tau);for(let i=0,m=r(9,30);i<m;i++){h+=r(-.22,.22);x+=sin(h)*.13;z+=cos(h)*.13;if(hypot(x,z-67)>4)pose(x+cos(h)*(i&1?.04:-.04),z-sin(h)*(i&1?.04:-.04),h,'patte',.8)}}
 }
 // ---- La fenêtre avance --------------------------------------------------------------------------------
 F.suivre=(x,z)=>{
  const X=Math.round(x/F.case)*F.case,Z=Math.round(z/F.case)*F.case,c=F.centre;if(c&&c.x===X&&c.z===Z)return;if(!anciens)preparer()
  const avant=c;F.centre={x:X,z:Z};airs.uFoulee12.value.set(X,Z,1/F.cote,1);const i0=X/F.case-nc/2,j0=Z/F.case-nc/2
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}
   const x0=mod(i,nc)*C,y0=mod(j,nc)*C;for(let y=0;y<C;y++)D.fill(128,(y0+y)*N+x0,(y0+y)*N+x0+C);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}for(const L of [anciens.get(i+','+j)||[]])if(L.length){if(avant&&!F.presse)bande.push([i,j,L]);else for(const q of L)F.marque(...q,false)}}
  if(!avant||F.neuves.size>nc*4){carte.needsUpdate=true;F.neuves.clear();F.sales.clear()}
 }
 // ---- Qui marche ? --------------------------------------------------------------------------------------
 // Le chevalier pose le pied quand sa jambe touche terre ; les habitants et les bêtes laissent une trace à chaque longueur de pas.
 const suivi=new WeakMap(),chemine=(o,x,z,pas,ecart,forme,force)=>{let s=suivi.get(o);if(!s){suivi.set(o,s={x,z,g:1});return}const dx=x-s.x,dz=z-s.z,L=hypot(dx,dz);if(L>1.4){s.x=x;s.z=z;return}if(L<pas)return;const h=atan2(dx,dz);s.g=-s.g;s.x=x;s.z=z;F.marque(x+cos(h)*ecart*s.g,z-sin(h)*ecart*s.g,h+.12*s.g,forme,force)}
 let tour=0,reste=0
 F.avancer=d=>{
  const neige=saisons12.air;if(!roam.active||roomNow||neige.sol<.03){if(neige.sol<.03&&F.centre){F.centre=null;D.fill(128);carte.needsUpdate=true;airs.uFoulee12.value.w=0}return}
  F.suivre(here.x,here.z)
  for(const n of folk){if(n.absent||n.x<-60||abs(n.x-here.x)>19||abs(n.z-here.z)>19||n.haut>.1)continue;chemine(n,n.x,n.z,.36,.085,'pied',.85)}
  // Il neige : un creux sur cent se comble à chaque passage, une case à la fois.
  if(neige.neige>.1&&(reste-=d)<0){reste=.22;const i=tour%nc,j=(tour/nc|0)%nc;tour++;const x0=i*C,y0=j*C,k=.90;let vu=false;for(let y=y0;y<y0+C;y++)for(let o=y*N+x0,e=o+C;o<e;o++){const v=D[o];if(v!==128){D[o]=128+((v-128)*k|0);vu=true}}if(vu)F.neuves.add(j*nc+i)}
  // Une bande de quatre mètres porte des centaines de vieilles traces : une case par image, à vingt mètres du promeneur, là où l'œil ne va pas encore.
  for(let k=0;k<1&&bande.length;k++){const [i,j,L]=bande.shift(),c=F.centre,i0=c.x/F.case-nc/2,j0=c.z/F.case-nc/2;if(i<i0||i>=i0+nc||j<j0||j>=j0+nc)continue;for(const q of L)F.marque(...q,false);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  // Deux grandes cases et huit petites par image, pas davantage.
  let g=2;for(const c of F.neuves){envoie(c%nc*C,(c/nc|0)*C,C,grande);F.neuves.delete(c);if(!--g)break}
  g=8;for(const c of F.sales){envoie(c%nq*Q9,(c/nq|0)*Q9,Q9,petite);F.sales.delete(c);if(!--g)break}
 }
 // Quatre fers, quatre arcs dans la neige.
 if(typeof hoofBeat==='function'){const h0=hoofBeat;hoofBeat=function(i,s){h0(i,s);const f=a.ride?.horse?.feet?.[i];if(f&&F.centre&&roam.active&&!roomNow&&saisons12.air.sol>.05){const q=toTown(f.x,f.z);F.marque(q.x,q.z,a.h-gateAngle,'sabot',1)}}}
 let avant=0
 listeners.push((name,e)=>{
  if(name==='step'&&roam.active&&!roomNow&&F.centre&&saisons12.air.sol>.05&&e?.p&&e.l){const p=e.p,l=e.l;if(!p.ride&&(p.y||0)<.1&&l.px!=null){const q=toTown(l.px,l.pz);F.marque(q.x,q.z,l.heading-gateAngle,'pied',1)}}
  if(name==='draw'){const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;F.avancer(d)}
 })
}
// ---- La neige sous le pied ---------------------------------------------------------------------------
// Elle crisse : des milliers de cristaux qui cassent, puis le tassement, un grincement court. Sur la glace, la semelle claque clair. Le sabot, lui, s'étouffe.
{
 const {mouler,souffle,masse,al,choisir}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('neigeT',.30,.040,8,x=>{masse(x,0,al(86,100),56,.022,va(.3));souffle(x,0,{a:al(.018,.040),d:al(.030,.055),lo:al(480,820),hi:al(2500,3900),k:va(2,.35),n:al(3400,6500)});souffle(x,al(.010,.032),{a:al(.028,.055),d:al(.020,.040),lo:al(300,480),hi:al(1150,1950),k:va(1.3,.5),rude:al(56,98)})})
 mouler('neigeP',.32,.034,8,x=>{souffle(x,0,{a:al(.016,.044),d:al(.032,.066),lo:al(700,1150),hi:al(2900,4700),k:va(1.7,.4),n:al(2400,5200)});souffle(x,al(.018,.05),{a:al(.02,.042),d:al(.018,.034),lo:al(420,660),hi:al(1450,2350),k:va(.9,.6),rude:al(68,122)})})
 sols9.neige={f:1.05,h:'neige'};sols9.glace={m:'dalle',f:.7,v:1.2,h:'glace'}
 // Où l'on foule la neige : dehors, à ciel ouvert, dès qu'elle tient. L'arène garde son sable.
 const sol=semelle.sol,sabot=semelle.sabot,tient=()=>saisons12.air.sol>.3&&roam?.active&&!roomNow
 semelle.sol=function(X,Z,salle=null){const r=sol.call(this,X,Z,salle);if(salle||!tient()||r.k==='creux'||r.echo)return r;const p=toTown(X,Z);if(!horsLice9(p))return r;const q=hypot(p.x-square.x,p.z-square.z),F=typeof fete12==='object'?fete12:null;return {...r,k:F?.on&&F.glace&&q>F.glace.r0&&q<F.glace.r1?'glace':'neige',k2:undefined,eau:0}}
 semelle.sabot=function(i,s){const o=sabot.call(this,i,s);if(o.sol==='neige'){const c=o.couches[0];o.mou=true;o.couches=[{...c,k:'sabotM',i:choisir('sabotM')},{k:'neigeP',i:choisir('neigeP'),g:c.g*.8,v:al(.86,1.05),q:.006}]}return o}
 // Ce que le pied soulève est blanc ; et par ce froid, chaque souffle se voit.
 if(typeof fumees==='object'&&fumees.poussiere){const leve=fumees.poussiere;fumees.poussiere=(x,y,z,o={})=>leve(x,y,z,o.teinte||!tient()?o:{...o,teinte:[.80,.86,.97]})
  const haleine=(x,y,z,h,k=1)=>{for(let i=0;i<2;i++)fumees.grain?.(0,x-sin(h)*.40*k,y,z-cos(h)*.40*k,al(.10,.17)*k,al(.13,.22),al(.9,1.5),-sin(h)*al(.18,.42),al(.05,.20),-cos(h)*al(.18,.42),[.88,.93,1],0)};let quand=0,rang=0
  listeners.push(name=>{if(name!=='draw'||t<quand&&t>quand-4||!tient()||R.software)return;quand=t+al(.45,.8);const L=folk.filter(n=>n.id&&!n.absent&&!n.dedans&&n.close<8&&n.x>-60);const k=rang++%(L.length+2);if(k>=L.length){if(k===L.length)haleine(a.x,a.floor+1.42,a.z,a.h);return}const n=L[k],w=toWorld(n.x,n.z);haleine(w.x,ground(n.x,n.z)+(n.haut||0)+1.28*n.size,w.z,n.h+gateAngle,n.size)})}
}
//@@ pluie.js
'use strict'
// Le ciel qui bouge : la pluie et ses éclaboussures, l'arc-en-ciel d'après, les feuilles que le vent emporte, la brume du matin au port,
// les bonnets et les écharpes de l'hiver, les parapluies et les capuches des jours de pluie. Rien n'est ajouté tant que le temps n'en demande pas.
const pluie12={gouttes:null,arc:null,coiffes:null,etoffes:null,tenue:''}
{
 const W=pluie12,A=saisons12.air
 // ---- L'ombre des nuages, le vent -------------------------------------------------------------------------
 airs.uNue12={value:0};airs.uVent12={value:ciel.commun.uVent.value}
 if(layered){
  const nue='if(uNue12>.004){float n12=uNue12*smoothstep(.46,.60,texture2D(VOILE,(vSol.xz-uVent12)*.0125).r);outgoingLight-=reflectedLight.directDiffuse*n12*.86;}\n',G=neige12.glsl
  G.nue=nue;G.outils+=' uniform vec2 uVent12;uniform float uNue12;\n';const p0=parements.assembler;parements.assembler=()=>{const o=p0();return {...o,eclat:nue.replace('VOILE','uVoile12')+o.eclat}}
  soilGLSL.head=soilGLSL.head.replace('uniform vec4 uCadre12,uEtat12;float neigeux=0.;','uniform vec4 uCadre12,uEtat12;uniform vec2 uVent12;uniform float uNue12;float neigeux=0.;');soilGLSL.air=nue.replace('VOILE','uVoile')+soilGLSL.air
  const s0=soilMaterial,mes=()=>Object.assign(soils.uniforms,{uNue12:airs.uNue12,uVent12:airs.uVent12});soilMaterial=function(...q){const m=s0(...q);mes();return m};if(soils.uniforms)mes()
 }
 // ---- Gouttes, éclaboussures, feuilles : un seul maillage de petites cartes ----------------------------------
 // sorte 0 : un trait de pluie ; 1 : la couronne qui saute là où la goutte touche, au sol ou sur un toit ; 2 : une feuille en plein vent.
 if(!R.software){
  const nG=950,nE=420,nF=90,n=nG+nE+nF,r=dice(3131),P=[],K9=[],I=[];for(let i=0;i<n;i++){const s=i<nG?0:i<nG+nE?1:2,q=[r(1),r(1),r(1)],o=s===0?i/nG:s===1?(i-nG)/nE:(i-nG-nE)/nF,g=r(1);for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(...q);K9.push(u,v,s+o*.98,g)}const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('carte',new T.Float32BufferAttribute(K9,4));g.setIndex(I)
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uGlow:airs.uGlow,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uLueur12:airs.uLueur12,force:{value:new T.Vector3()},boite:{value:new T.Vector3(20,9,20)},vent:{value:new T.Vector2()},devant:{value:0},roux:{value:1}}
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:u,
   vertexShader:`attribute vec4 carte;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 force,boite;uniform float uTime,uNight,uDusk,uGlow,devant,roux;varying vec4 c;varying vec3 q;
   float abri(vec2 X,out float or){vec2 p=vec2(X.x*uPlan.x-X.y*uPlan.y,X.x*uPlan.y+X.y*uPlan.x),k=(p-uCadre12.xy)*uCadre12.zw;or=0.;if(uCadre12.z<=0.||k.x<0.||k.x>1.||k.y<0.||k.y>1.)return 0.;k.y=1.-k.y;or=textureLod(uLueur12,k,0.).r;or*=or*uGlow;float h=textureLod(uAbri12,k,0.).r;return h<-3.?(p.x>17.?-1.6*smoothstep(18.,29.2,p.x):0.):h;}
   void main(){float s=floor(carte.z),o=fract(carte.z)/.98,g=carte.w;gl_Position=vec4(2.,2.,2.,1.);c=vec4(0.);q=vec3(carte.xy,s);float or;vec3 coin=cameraPosition-boite*vec3(.5,.40,.5);
    if(s<.5){if(o>=force.x)return;vec3 v=vec3(vent.x,-8.6-2.*g,vent.y),p=position*boite+v*uTime;p=coin+mod(p-coin,boite);if(p.y<abri(p.xz,or))return;vec4 w=viewMatrix*vec4(p,1.),w2=viewMatrix*vec4(p-v*(.030+.012*g),1.);if(w.z>-.6||-w.z<devant)return;vec2 d=normalize(w2.xy-w.xy+1e-5),e=vec2(-d.y,d.x)*max(.0042,-w.z*.00055);vec4 f=mix(w,w2,carte.y*.5+.5);f.xy+=e*carte.x;gl_Position=projectionMatrix*f;
     vec3 j=mix(mix(vec3(.84,.90,.96),vec3(.86,.78,.82),uDusk*.6),vec3(.42,.52,.80),uNight);c=vec4(j+vec3(1.,.6,.25)*or*1.2,(.34+.22*g)*smoothstep(.6,2.2,-w.z)*(1.-smoothstep(boite.x*.32,boite.x*.5,length(p.xz-cameraPosition.xz))));}
    else if(s<1.5){if(o>=force.x)return;float T=.34+.16*g,k=floor(uTime/T+g*17.),a=fract(uTime/T+g*17.);vec2 X=fract(position.xz+vec2(k*.381,k*.617)+g*3.)*boite.xz;X=coin.xz+mod(X-coin.xz,boite.xz);float h=abri(X,or);vec3 p=vec3(X.x,h+.012+.05*a,X.y);vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.8||-w.z<devant||p.y>cameraPosition.y+3.)return;float t=(.020+.050*a)*(.7+.6*g);w.xy+=carte.xy*vec2(t,t*.62);gl_Position=projectionMatrix*w;q.z=1.+a*.9;
     c=vec4(mix(vec3(.88,.93,.98),vec3(.46,.56,.84),uNight)+vec3(1.,.6,.25)*or,(1.-a)*.62*(1.-smoothstep(9.,16.,-w.z)));}
    else{if(o>=force.y)return;float v=1.6+1.8*g;vec3 p=position*boite*vec3(1.5,.62,1.5)+vec3(vent.x*v*uTime+sin(uTime*(1.1+g)+g*40.)*.7,sin(uTime*(1.7+g*1.3)+g*60.)*.55-uTime*.35,vent.y*v*uTime+cos(uTime*(1.3+g)+g*23.)*.7),L=boite*vec3(1.5,.62,1.5);vec3 b=cameraPosition-L*vec3(.5,.45,.5);p=b+mod(p-b,L);float h=abri(p.xz,or);if(p.y<h+.02){if(h>1.)return;p.y=h+.03+.05*g;}
     vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.9||-w.z<devant)return;float a=uTime*(3.+4.*g)+g*50.,k=cos(a*1.3+g*9.);vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*(carte.xy*vec2(.052,.034*max(.22,abs(k))));w.xy+=e*(.8+.6*g);gl_Position=projectionMatrix*w;vec3 t=g<.3?vec3(.78,.34,.10):g<.6?vec3(.88,.62,.16):g<.82?vec3(.55,.24,.10):vec3(.42,.52,.18);t=mix(vec3(.36,.52,.16),t,roux);c=vec4(t*(.62+.5*abs(k))*mix(1.,.34,uNight)*mix(vec3(1.),vec3(1.1,.86,.80),uDusk),smoothstep(.9,2.4,-w.z));}}`,
   fragmentShader:`varying vec4 c;varying vec3 q;void main(){float a;if(q.z<.5)a=(1.-q.x*q.x)*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y);else if(q.z<1.95){float d=length(q.xy),k=q.z-1.;a=smoothstep(.30,.10,abs(d-.62))*step(-.35,q.y)+.5*smoothstep(.35,.0,d)*(1.-k);}else{float d=abs(q.y)+q.x*q.x*.95;a=smoothstep(1.,.86,d);}a*=c.a;if(a<.012)discard;gl_FragColor=vec4(c.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='averse';world.add(m);W.gouttes=m
  W.tomber=()=>{const duel=!roam.active,dehors=!roomNow||roomNow.dehors,k=A.pluie*(duel?.5:1),mois=saisons12.maintenant().getMonth(),f=(duel?.25:1)*clamp((A.vent-.55)*2.4)*(1-A.sol);m.visible=dehors&&(k>.01||f>.02);if(!m.visible)return;u.force.value.set(k,f,0);u.roux.value=mois>7&&mois<11?1:.28;const w=.3+A.vent;u.vent.value.set(ciel.vent.x*.16*w,ciel.vent.z*.16*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
  // ---- L'arc-en-ciel ------------------------------------------------------------------------------------------
  // Un grand demi-cercle au loin, du côté opposé au soleil, qui naît quand la pluie s'éloigne et s'efface en quelques minutes.
  const ga=new T.RingGeometry(.86,1,72,1,-.05,PI+.1),arc=new T.Mesh(ga,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{force:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform float force;void main(){float r=(length(q)-.86)/.14,x=1.-r;vec3 c=clamp(abs(fract(vec3(0.,.667,.333)+x*.80)*6.-3.)-1.,0.,1.);c=mix(c,vec3(1.),.24);float a=smoothstep(0.,.22,r)*smoothstep(1.,.80,r)*force*(.55+.45*smoothstep(0.,.5,q.y));gl_FragColor=vec4(c*a*.62,a);}'}))
  arc.name='arc12';arc.visible=false;arc.renderOrder=-7;arc.frustumCulled=false;world.add(arc);W.arc=arc
  W.courber=()=>{const f=A.arc*(1-(lens.night||0))*(1-.5*A.brume);arc.visible=f>.01&&!roomNow;if(!arc.visible)return;arc.material.uniforms.force.value=f;const s=ciel.commun.uSoleil.value,h=atan2(-s.x,-s.z),D=250;arc.position.set(camera.position.x+sin(h)*D,-46,camera.position.z+cos(h)*D);arc.rotation.y=h+PI;arc.scale.setScalar(150)}
 }else{W.tomber=()=>{};W.courber=()=>{}}
 // ---- Ce que portent les habitants ------------------------------------------------------------------------------
 // Deux maillages pour toute la ville : ce qui couvre la tête (bonnet l'hiver, capuche sous l'averse), ce qui se porte autour (écharpe, ou parapluie tenu à la main).
 const teintes=[0xc22a2f,0x2f6fb4,0x2f8f6a,0xe0a03a,0x7a3f8c,0xd0563c,0x3f7f8c,0xb5486a],place=new T.Matrix4(),local=new T.Matrix4(),couleur=new T.Color()
 const formes={
  bonnet:M=>{const c=0xffffff,b=0xf2e6d2,y=1.34;M.lathe(0,y+.045,.012,[[.262,0],[.296,.012],[.300,.062],[.286,.082],[.272,.100],[.262,.155],[.205,.232],[.110,.285],[.030,.302],[0,.303]],c,9,15,{sz:.98});M.lathe(0,y+.045,.012,[[.290,.006],[.306,.018],[.309,.062],[.290,.084]],b,9,15,{sz:.98});M.ball(0,y+.385,.012,.066,.060,.066,b,9,8,{bump:.22})},
  capuche:M=>{const y=1.34;M.lathe(0,y-.17,.02,[[.215,-.10],[.265,-.02],[.318,.10],[.325,.21],[.290,.33],[.190,.43],[.075,.485],[.02,.50]],0xffffff,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05});M.lathe(0,y-.17,.02,[[.205,-.10],[.255,-.02],[.308,.10],[.315,.21],[.280,.33],[.180,.42]].reverse(),0x8a8078,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05})},
  echarpe:M=>{M.lathe(0,1.0,0,[[.115,-.02],[.182,-.010],[.200,.028],[.186,.074],[.120,.092]],0xffffff,9,15,{sz:.94});for(const [k,x] of [[0,.055],[1,.105]]){M.strand([[x-.02,1.02,-.175],[x,.90,-.225],[x+.012,.76,-.243],[x+.006,.66,-.240]],()=>.040,k?0xf2e6d2:0xffffff,9,5,{flat:.32});for(let i=0;i<3;i++)M.box(x-.018+i*.018,.622,-.240,.009,.040,.010,0xf2e6d2,9)}},
  parapluie:M=>{ // toile cirée à huit pans, manche de frêne, pommeau de laiton : tenu à main droite
   const n=8,R9=.66;M.at(.30,.50,-.10,0,()=>{M.cyl(0,.62,0,.013,.013,1.52,0x8a5a34,3,6);M.ball(0,-.15,0,.026,.026,.026,0xb9803a,0,7);M.cyl(0,1.43,0,.006,.012,.10,0xb9803a,0,5);const P=[[.02,1.385],[R9*.40,1.335],[R9*.76,1.205],[R9,1.030]];for(const f of [1,-1])for(let i=0;i<n;i++){const a9=i*tau/n,b9=(i+1)*tau/n;M.color(f>0?(i%2?0xffffff:0xe6dcc8):0x9a8f84);const o=M.n;P.forEach(([r,y],j)=>{for(const u of [0,.5,1]){const h=mix(a9,b9,u),k=u===.5?.955:1,yy=y-(u===.5?.012*j:0);M.vert(sin(h)*r*k,yy-(f<0?.006:0),-cos(h)*r*k,f*sin(h)*.5,f,-f*cos(h)*.5,h*r,r,9,0,0,1)}});for(let j=0;j<3;j++)for(let u=0;u<2;u++){const q=o+j*3+u,p=q+3;f>0?(M.tri(q,p,q+1),M.tri(q+1,p,p+1)):(M.tri(q,q+1,p),M.tri(q+1,p+1,p))}}for(let i=0;i<n;i++){const h=i*tau/n;M.ball(sin(h)*R9,1.026,-cos(h)*R9,.012,.012,.012,0xb9803a,0,4)}})}}
 const maille={},prendre=k=>maille[k]??=(()=>{const M=new Mason();formes[k](M);return M.geometry()})()
 let tissu=null // leur propre matière : ces séries ont des couleurs, les autres (voiliers, tonneaux) n'en ont pas, et la matière commune changeait de programme de l'une à l'autre (programmes.js)
 const instances=k=>{const m=new T.InstancedMesh(prendre(k),tissu??=cityMaterial(),24);m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.count=0;m.setColorAt(0,couleur.setHex(0xffffff));town.add(m);m.userData.q='peuple';m.userData.sansAbri=true;return m}
 const os=(n,k,s)=>{const o=n.os,i=k*12;local.set(o[i],o[i+1],o[i+2],o[i+3],o[i+4],o[i+5],o[i+6],o[i+7],o[i+8],o[i+9],o[i+10],o[i+11],0,0,0,1);place.multiplyMatrices(n.g.matrix,local);if(s!==1){local.makeScale(s,s,s);place.multiply(local)}return place}
 W.habiller=()=>{
  if(R.software||!builtTown||!roam.active||roomNow){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  const hiver=saisons12.enFete()||A.sol>.5,mouille=A.pluie>.25,tenue=mouille?'averse':hiver?'hiver':'';if(tenue!==W.tenue){W.tenue=tenue;if(tenue){W.coiffes??=instances('bonnet');W.etoffes??=instances('echarpe');W.coiffes.geometry=prendre(mouille?'capuche':'bonnet');W.etoffes.geometry=prendre(mouille?'parapluie':'echarpe')}for(const n of folk)delete n.pluie12}
  if(!tenue){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  let i=0,j=0,ci=mouille?1:0,cj=ci;const C9=W.coiffes.instanceColor,E9=W.etoffes.instanceColor;for(const n of folk){if(n.absent||!n.g?.visible||n.x<-60||n.close>30||!n.os)continue;const k=Math.floor((n.graine??n.name.length)*3.7)%teintes.length;n.g.updateMatrix()
   if(mouille){const tient=[].concat(n.spec?.held||[]).length>0,assis=n.assis||n.fixe&&n.haut,para=n.size>=1&&!tient&&!assis&&k%4!==0;n.pluie12=para&&libre12js(n);if(n.pluie12){W.etoffes.setMatrixAt(j,os(n,OS.objetD,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[k]))}else if(tete12(n)&&libre12js(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(mixColor(teintes[k],0x4a3a33,.45)))}}
   else{if(tete12(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(teintes[k]))}if(!n.spec?.scarf){W.etoffes.setMatrixAt(j,os(n,OS.buste,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[(k+3)%teintes.length]))}}
   if(i>23||j>23)break}
  // Les mêmes gens dans le même ordre ont les mêmes couleurs : elles sont déjà sur la carte.
  for(const [m,q,c,C] of [[W.coiffes,i,ci,C9],[W.etoffes,j,cj,E9]]){m.count=q;m.visible=q>0;if(q){m.instanceMatrix.needsUpdate=true;if(C&&m.suite14!==c){m.suite14=c;C.needsUpdate=true}}}
 }
 // Ni chapeau, ni coiffe, ni grande chevelure : on mesure la tête une fois, et le bonnet ne se pose que là où il tient.
 const tete12=n=>n.nue12??=(()=>{const M=n.peau;if(!M?.P||!M.W)return !n.spec?.hat;for(let i=0;i<M.n;i++){if(M.W[i*4]<.9||M.J[i*4]!==OS.tete)continue;const x=M.P[i*3],y=M.P[i*3+1],z=M.P[i*3+2];if(y>1.715||y>1.42&&hypot(x,z)>.335)return false}return true})()
 // Sous un auvent, on ferme son parapluie : la même carte que les matières, relue ici au plus simple.
 const libre12js=n=>clearView(n.x,n.z,3.4)
 // La main qui tient le manche se lève.
 if(typeof poser==='function'){const p0=poser;poser=function(n,d,v){const P9=n.port;if(n.pluie12)n.port={...P9,mdx:(P9?.mdx||0)-.06,mdy:(P9?.mdy||0)+.40,mdz:(P9?.mdz||0)-.18,cdx:.4};p0(n,d,v);n.port=P9}}
 // ---- La brume et l'air ---------------------------------------------------------------------------------------------
 // Le lointain a son propre air (ciel.js) : la brume y dort en bas, au pied des collines, et les sommets en sortent. Rien n'est encore compilé quand on lit ceci.
 ciel.commun.uEpais12={value:0};ciel.glsl=ciel.glsl.replace('uniform vec3 uSoleil,uBrume,uFond;','uniform vec3 uSoleil,uBrume,uFond;uniform float uEpais12;').replace('exp(-L*force*(.55+.75*bas))','exp(-L*(force*(.55+.75*bas)+uEpais12*exp(-max(0.,lieu.y)*.055)))')
 W.air=()=>{
  airs.uNue12.value=clamp((A.voile-.12)/.2)*(1-ease((A.voile-.55)/.3))*(1-(lens.night||0))*(1-A.brume);airs.uBrise.value=.55+A.vent*1.15
  ciel.commun.uEpais12.value=A.brume*.021+A.neige*.0035+A.pluie*.002
  if(!world.fog)return;const B=A.brume;if(roam.active&&!roomNow){if(!outside)return;const port=glide(12,30,here.x);world.fog.near=mix(30,mix(9,1,port),B)-6*A.neige;world.fog.far=mix(104,mix(58,30,port),B)*(1-.22*A.neige-.16*A.pluie)}
  else if(!roam.active&&(B>.02||A.neige>.02||A.pluie>.02)){world.fog.near=30-14*B-5*A.neige;world.fog.far=190-75*B-40*A.neige-28*A.pluie}
 }
 // ---- Le bruit du temps ----------------------------------------------------------------------------------------------
 // Un souffle continu, taillé en averse ou en rafales : une seule boucle de bruit, deux filtres.
 let son=null
 W.bruire=()=>{
  if(typeof audioOn!=='function'||!audioOn()||!sound?.createBufferSource){return}
  const dehors=roam.active?(roomNow&&!roomNow.dehors?.22:1):.5,pl=A.pluie*dehors*.060,ve=clamp((A.vent-.4)/.6)*dehors*.050;if(!son&&pl+ve<.002)return
  if(!son){const F=sound.sampleRate,b=sound.createBuffer(1,F*3,F),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const v=Math.random()*2-1;l=.72*l+.28*v;d[i]=v*.55+l*.9}for(let i=0;i<2000;i++){const k=i/2000;d[i]=d[i]*k+d[d.length-2000+i]*(1-k)}const s=sound.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=3-2000/F
   const voie=(type,f,q)=>{const x=sound.createBiquadFilter(),g=sound.createGain();x.type=type;x.frequency.value=f;x.Q.value=q;g.gain.value=0;s.connect(x);x.connect(g);g.connect(master);return {x,g}};son={s,pluie:voie('bandpass',2600,.45),vent:voie('bandpass',420,1.1)};s.start()}
  const n=sound.currentTime,raf=.62+.38*sin(t*.41)*sin(t*.173+1);son.pluie.g.gain.setTargetAtTime(pl,n,.5);son.vent.g.gain.setTargetAtTime(ve*raf,n,.4);son.vent.x.frequency.setTargetAtTime(330+260*raf,n,.5)
 }
 listeners.push(name=>{if(name==='draw'){W.air();W.tomber();W.courber();W.bruire()}else if(name==='view')W.habiller()})
}
//@@ fete.js
'use strict'
// La fête de l'hiver. De la mi-décembre à la mi-janvier, ou quand on veut par les Réglages : lampions d'une maison à l'autre, grand sapin,
// couronnes aux portes, trois étals, bonshommes de neige, fontaine gelée. Tout est bâti d'un coup, en peu de morceaux, dans les matières du jeu ;
// hors de la fête, rien n'est dessiné. Aucune lumière n'est ajoutée au monde : les lampions versent leur or dans la carte des lueurs (neige.js).
const fete12={morceaux:[],posee:false,feux:[],halos:[],sapin:{x:9.95,z:71.6,h:8.6},glace:{r0:4.05,r1:8.35},etals:[],bonshommes:[],solides:[],portes:[]}
// ---- Les pièces --------------------------------------------------------------------------------------
Object.assign(craft,{
 // Un lampion de papier plissé : le cœur brille, les bouts s'assombrissent, un gland pend dessous. c : sa couleur ; forme : tonneau, long ou ventru.
 lampion12(M,x,y,z,s,c,forme=0){M.at(x,y,z,x*7+z*3,()=>{
  const n=6,P=forme===1?[[.045,-.165],[.098,-.10],[.086,-.04],[.104,.03],[.090,.09],[.050,.150]]:forme===2?[[.045,-.12],[.132,-.04],[.146,.015],[.106,.07],[.050,.125]]:[[.045,-.125],[.112,-.085],[.146,-.01],[.114,.07],[.050,.125]],K=P.length;M.color(c);const a=M.n
  P.forEach(([r,h],j)=>{const u=j/(K-1),v=sin(PI*u),q=.52+.62*v+(j%2?.10:-.06);for(let i=0;i<=n;i++){const t9=tau*i/n,o=sin(t9),k=-cos(t9);M.vert(o*r,h,k*r,o,.2-u*.4,k,i*.1,h,0,0,-(1.02+.55*v+(j%2?.12:0)),q)}})
  for(let j=0;j<K-1;j++)for(let i=0;i<n;i++){const q=a+j*(n+1)+i,b=q+n+1;M.tri(q,b,q+1);M.tri(q+1,b,b+1)}
  const h1=P[K-1][1],h0=P[0][1];M.lathe(0,h1,0,[[.058,-.010],[.012,.022]],0x7a5228,0,6);M.lathe(0,h0-.125,0,[[.024,0],[.012,.125]],0xf0c04a,9,3)},{s})},
 // Une guirlande de lampions entre deux points, qui pend. Chaque lampion donne sa part de lumière à la rue.
 guirlande12(M,a,b,{creux=.9,n=9,s=1,tons=[0xe8483f,0xf6b944,0x2f9a6a,0xf08a3c,0x3f7fc4,0xd8569a],decale=0}={}){
  const P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-creux*4*u*(1-u),mix(a[2],b[2],u)],K=max(8,n*2);M.strand(Array.from({length:K+1},(_,i)=>P(i/K)),()=>.011,0x3a2a22,0,4)
  for(let i=0;i<n;i++){const [x,y,z]=P((i+.5)/n);craft.lampion12(M,x,y-.24*s,z,s,tons[(i+decale)%tons.length],(i+decale)%3);const p=M.point(x,y-.24*s,z);fete12.feux.push([p.x,p.y,p.z,.34*s]);fete12.halos.push([p.x,p.y,p.z,.95*s,tons[(i+decale)%tons.length]])}},
 // Un rameau de houx : feuilles à piquants, luisantes, et trois baies.
 houx12(M,x,y,z,s,rz=0,n=3,baies=3){M.at(x,y,z,0,()=>{for(let i=0;i<n;i++){const h=(i-(n-1)/2)*.95,L=.17,c=i%2?0x2f6b3a:0x245a34;M.at(0,0,0,0,()=>{const B=baies<3?[[0,0],[.044,.04],[.026,.07],[.050,.10],[0,L]]:[[0,0],[.042,.03],[.026,.055],[.052,.085],[.028,.108],[.034,.14],[0,L]];M.sheet([...B.map(([u,v])=>[u,v,-.012-.10*u]),...B.slice(1,-1).reverse().map(([u,v])=>[-u,v,-.012-.10*u])].reverse(),c,0,{single:true})},{rz:-h})}for(const [u,v] of [[-.022,.012],[.022,.008],[0,-.024]].slice(0,baies))M.ball(u,v,-.03,.021,.021,.021,0xd42a2a,0,baies<3?4:6)},{s,rz})},
 // Une couronne : un tore de branches bosselé, des feuilles de houx, des baies et un nœud rouge.
 couronne12(M,x,y,z,s=1){M.at(x,y,z,0,()=>{
  const n=12,R=.205,P=[];for(let i=0;i<=n;i++){const a9=tau*i/n;P.push([sin(a9)*R,cos(a9)*R,-.035-.012*(i%2)])}M.strand(P,u=>.066+.018*sin(u*n*PI*2.7)+.010*sin(u*n*PI*5.1),0x2f6a3c,6,5,{shade:.35})
  for(let i=0;i<5;i++){const a9=i*tau/5+.35,X=sin(a9)*R,Y=cos(a9)*R;for(const f of [-1,1]){const h=a9+f*1.05,o=(u,v)=>[X+u*cos(h)+v*sin(h),Y-u*sin(h)+v*cos(h),-.092-.35*abs(u)];M.sheet([o(0,-.01),o(-.036,.035),o(-.030,.080),o(0,.125),o(.030,.080),o(.036,.035)],f>0?0x3f7d48:0x2a6038,0,{single:true})}for(const [u,v] of [[-.018,.010],[.020,-.006]])M.lathe(X+u,Y+v,-.112,[[0,-.020],[.021,0],[0,.020]],0xd42a2a,0,5)}
  for(const f of [-1,1]){const tour9=L=>f>0?L:L.reverse();M.sheet(tour9([[0,-R+.012,-.115],[f*.075,-R+.062,-.118],[f*.125,-R+.012,-.104],[f*.070,-R-.036,-.112]]),0xc22a2f,9,{single:true});M.sheet(tour9([[0,-R,-.112],[f*.085,-R-.19,-.075],[f*.052,-R-.21,-.080],[f*.030,-R-.10,-.098]]),0xa82026,9,{single:true})}M.ball(0,-R,-.116,.03,.026,.020,0xd8383a,9,5)},{s})},
 // Bonhomme de neige : trois boules pas tout à fait rondes, un nez, des bras de branche ; coiffe au choix.
 bonhomme12(M,x,z,ry,s,{coiffe='heaume',c=0xc22a2f,c2=0xf6ead0}={}){M.at(x,ground(x,z),z,ry,()=>{const B=0xe9eef6;
  M.ball(0,.33,0,.46,.40,.45,B,0,13,{bump:.022});M.ball(0,.90,0,.335,.31,.33,B,0,11,{bump:.02});M.ball(0,1.38,0,.255,.25,.25,B,0,11,{bump:.016});M.lathe(0,-.03,0,[[.64,0],[.60,.06],[.50,.11],[.40,.15]],B,0,12)
  for(const f of [-1,1])M.ball(f*.085,1.435,-.225,.028,.034,.022,0x1f1a1e,0,5);for(let i=0;i<5;i++){const a=(i-2)*.34;M.ball(sin(a)*.115,1.315-.028*cos(a)+.02*a*a,-.238+.012*a*a,.0145,.0145,.012,0x1f1a1e,0,4)}
  M.lathe(0,1.385,-.235,[[.036,0],[.034,.05],[.020,.16],[0,.26]],0xe8842c,0,6,{rx:-PI/2-.06});for(const [y,q] of [[1.03,.326],[.90,.336],[.77,.325]])M.ball(0,y,-q,.024,.024,.018,0x2a2226,0,5)
  for(const f of [-1,1]){M.strand([[f*.29,.98,0],[f*.52,1.10,-.05],[f*.70,1.30,-.08]],u=>.021-.009*u,0x5a3f2c,3,5);for(const [u,v] of [[.62,1.36],[.78,1.32]])M.strand([[f*.62,1.21,-.07],[f*u,v,-.10-(u-.6)*.2]],()=>.009,0x5a3f2c,3,4)}
  // L'écharpe fait le tour du cou, un pan devant.
  M.lathe(0,1.135,0,[[.205,-.02],[.262,-.005],[.275,.035],[.262,.075],[.20,.09]],c,9,13);for(const [k,X] of [[0,.10],[1,.155]])M.strand([[X-.03,1.14,-.255],[X,1.0,-.31],[X+.03,.84,-.335],[X+.02,.72,-.33]],()=>.052,k?mixColor(c,c2,.75):c,9,6,{flat:.3})
  if(coiffe==='heaume'){const f=0x9fb2cc;M.lathe(0,1.47,0,[[.272,0],[.285,.02],[.272,.05],[.255,.13],[.19,.235],[.08,.29],[0,.30]],f,0,13);M.lathe(0,1.49,0,[[.282,-.012],[.296,.004],[.282,.02]],0xf5ab39,0,13);M.box(0,1.45,-.283,.035,.17,.02,f);for(let i=0;i<7;i++){const a=-.9+i*.3;M.strand([[0,1.77+.03*cos(a),.02+a*.10],[0,1.93+.05*cos(a),.07+a*.17]],u=>.03*(1-.5*u),i%2?c:c2,9,4,{flat:.5})}}
  else if(coiffe==='seau')M.at(0,1.585,0,.2,()=>{M.lathe(0,0,0,[[.215,0],[.17,.27],[0,.275]],0xb06a3a,3,14);for(const y of [.04,.22])M.lathe(0,y,0,[[.21-.165*y/.27*.27,-.012],[.219-.165*y/.27*.27,0],[.21-.165*y/.27*.27,.012]],iron,0,14)},{rz:.16})
  else{M.lathe(0,1.50,0,[[.258,0],[.283,.02],[.283,.075],[.255,.09],[.235,.17],[.15,.27],[.06,.315],[0,.32]],c,9,12);M.lathe(0,1.50,0,[[.27,-.004],[.292,.02],[.292,.07],[.268,.092]],c2,9,12);M.ball(0,1.85,0,.062,.058,.062,c2,9,7,{bump:.2})}
 },{s});fete12.bonshommes.push({x,z,h:ry,s});fete12.solides.push({x,z,r:.42*s,tall:false})}
})
// ---- Le grand sapin ----------------------------------------------------------------------------------
// Treize étages de branches couchées, des boules soufflées, une spirale de petites flammes et une étoile qui veille.
Object.assign(craft,{
 grandSapin12(M,x,z,h,{l=2.32,graine=24}={}){M.at(x,ground(x,z),z,.6,()=>{
  const g=dice(graine),bois=0x7a5a42,n=13,vert=0x35704a,sombre=0x18331f,haut=0x6fa35c,R=t=>l*((1-t)**.90*.95+.05),Y=t=>h*mix(.125,.90,t**.96)
  M.lathe(0,0,0,[[.36,-.05],[.25,.10],[.21,.34],[.19,.95],[.12,h*.55],[.05,h*.93]],bois,grain.ecaille,11,{fade:.7})
  // Le pied : une cuve de bois cerclée, bourrée de paille et de neige.
  M.lathe(0,0,0,[[.60,0],[.68,.30],[.70,.52],[.64,.53]],0x8a5632,3,16);for(const y of [.10,.42])M.lathe(0,y,0,[[.615+.12*y,-.03],[.640+.12*y,0],[.625+.12*y,.03]],iron,0,16);M.disc(0,.50,0,.65,0xe9eef6,0,14)
  for(let i=0;i<n;i++){
   const t9=i/(n-1),y=Y(t9),r=R(t9),dh=h*mix(.105,.075,t9),m=Math.round(mix(15,5,t9)),a0=g(tau)
   M.lathe(0,y,0,[[r*.74,-dh*.42],[r*.34,dh*.20],[0,dh*.70]],sombre,grain.feuille,10,{sway:.006,fade:.7})
   if(layered)for(let j=0;j<m;j++){const a9=a0+(j+g(-.16,.16))*tau/m,s=sin(a9),k=cos(a9),q=r*g(.94,1.12),w=(r*tau/m*.86+.13)*g(.95,1.12),y1=y+dh*.52,y2=y-dh*g(.40,.72),v=g(.86,1.12),c=futaie.teint(futaie.teint(vert,sombre,.18),haut,clamp(.18+.30*t9+g(-.16,.22)));futaie.carte(M,[[-k*w,y1,s*w],[k*w,y1,-s*w],[s*q+k*w,y2,k*q-s*w],[s*q-k*w,y2,k*q+s*w]],futaie.unit(s*.62,.80,k*.62),2,c,{k:[.50*v,.50*v,1.10*v,1.10*v],sway:.010})}}
  if(layered)for(let j=0;j<4;j++){const a9=j*tau/8,s=sin(a9)*l*.12,k=cos(a9)*l*.12;futaie.carte(M,[[-s,h*.90,-k],[s,h*.90,k],[s,h*1.0,k],[-s,h*1.0,-k]],[0,1,0],2,haut,{k:1.05,sway:.008})}
  // Un point de la robe de l'arbre : u de bas en haut, a autour.
  const peau=(u,a9,e=0)=>{const r=R(u)*1.03+e;return [sin(a9)*r,Y(u)-h*.030,cos(a9)*r]}
  const L=[];for(let i=0;i<=74;i++){const u=.015+.93*i/74,a9=i/74*tau*6.2,[X,V9,Z]=peau(u,a9,.03);L.push([X,V9-.05*abs(sin(i*.65)),Z])}M.strand(L,()=>.021,0xe9b23a,0,3)
  for(let i=0;i<116;i++){const u=.01+.95*(i/116)**.94,a9=i/116*tau*6.2+g(-.14,.14)+.32,[X,V9,Z]=peau(u,a9,g(.0,.10)),q=.030+g(.012);M.lathe(X,V9,Z,[[0,-q*1.3],[q,0],[0,q*1.3]],[0xffe2a0,0xffd27a,0xffc46a,0xff9a5a,0xffe9c0][i%5],0,4,{glow:-1.75});if(i%2){const p=M.point(X,V9,Z);fete12.halos.push([p.x,p.y,p.z,.34,0xffc36a])}}
  const tons=[0xc5262c,0xe8b23a,0x2f6fb4,0xc5262c,0x7a2f8c,0xe8b23a,0x2f8f6a];for(let i=0;i<52;i++){const u=.02+.86*((i+.5)/52)**.92,a9=i*2.39996,[X,V9,Z]=peau(u,a9,.02),q=mix(.150,.075,u)*g(.85,1.12);M.ball(X,V9-q*.9,Z,q,q,q,tons[i%7],0,6);M.lathe(X,V9+q*.12,Z,[[.020,-.022],[.016,.024]],brass,0,4)}
  // L'étoile : cinq branches taillées à facettes, sur sa tige.
  M.cyl(0,h*.985,0,.028,.03,.42,brass,0,6);M.at(0,h+.30,0,.5,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.155:.37;return [sin(a9)*r,cos(a9)*r,0]});for(const f of [-1,1])for(let i=0;i<10;i++){const p=P[i],q=P[(i+1)%10],T9=[[0,0,f*.085],p,q];M.sheet(f<0?T9:T9.reverse(),i%2?0xffd978:0xffc04a,0,{single:true,glow:-1.6})}})
  for(let i=0;i<7;i++){const u=.06+i*.14,q=peau(u,i*2.6);const p=M.point(...q);fete12.feux.push([p.x,p.y,p.z,.55*(1-u*.5)])}const p=M.point(0,h+.3,0);fete12.feux.push([p.x,4,p.z,.8]);fete12.halos.push([p.x,p.y,p.z,1.9,0xffc85a])
 });fete12.solides.push({x,z,r:1.5,tall:true,view:2.05})},
 // Sucre d'orge, bonhomme de pain d'épices, cœur de pain d'épices : de quoi garnir un étal ou un sapin.
 orge12(M,x,y,z,s,rz=0,c=0xd42f35){M.at(x,y,z,0,()=>{const P=[];for(let i=0;i<=4;i++)P.push([0,.15*i/4,0]);for(let i=1;i<=4;i++){const a9=PI*i/4;P.push([.042-.042*cos(a9),.15+.042*sin(a9),0])}for(let i=0;i<P.length-1;i++)M.strand([P[i],P[i+1]],()=>.013,i%2?c:0xfaf3e8,0,4)},{s,rz})},
 epice12(M,x,y,z,s,rz=0,forme='bonhomme'){M.at(x,y,z,0,()=>{const c=0xa9652f,b=0xfff6e6
  if(forme==='coeur'||forme==='simple'){const P=[],k9=12;for(let i=0;i<k9;i++){const a9=tau*i/k9;P.push([.056*1.18*sin(a9)**3,.05*(.8125*cos(a9)-.3125*cos(2*a9)-.125*cos(3*a9)-.0625*cos(4*a9))*1.35,0])}for(const [k,q,d] of [[1,c,0],[.80,0xc9803f,-.004]])M.sheet(P.map(([u,v])=>[u*k,v*k,-.012+d]),q,0,{single:true});if(forme==='coeur')M.sheet(P.map(([u,v])=>[u,v,.006]).reverse(),0x7a4520,0,{single:true});for(let i=0;i<k9;i++){const [u,v]=P[i],[u1,v1]=P[(i+1)%k9];M.sheet([[u,v,-.012],[u1,v1,-.012],[u1,v1,.006],[u,v,.006]],c,0,{single:true});if(i%2===0)M.lathe(u*.88,v*.88,-.014,[[0,-.0055],[.0060,0],[0,.0055]],b,0,3)}}
  else{M.ball(0,.105,0,.034,.034,.012,c,0,8);M.ball(0,.045,0,.032,.042,.012,c,0,7);for(const f of [-1,1]){M.ball(f*.040,.062,0,.030,.015,.011,c,0,5,{rz:-f*.35});M.ball(f*.021,-.002,0,.016,.034,.011,c,0,5,{rz:f*.22});M.ball(f*.012,.112,-.012,.004,.004,.003,b,0,4)}for(const v of [.062,.044,.026])M.ball(0,v,-.013,.0045,.0045,.003,[0xd42f35,b,0x2f8f6a][v*100%3|0],0,4);M.strand([[-.014,.095,-.0125],[0,.090,-.014],[.014,.095,-.0125]],()=>.0025,b,0,3)}
 },{s,rz})}
})
// ---- Les étals de fête -------------------------------------------------------------------------------
// Une charpente légère, un toit de planches, une toile rayée au bord, une rangée de petites flammes. Le marchand se tient derrière.
function etal12(M,x,z,phi,genre){
 const W=2.7,D=1.35,bois=0x7a4c2c,clair=0xa9713f,[c1,c2]={epices:[0xb52a2a,0xf6ead0],marrons:[0x2f6b4a,0xf6ead0],chaud:[0x7a2a4c,0xf4d9a0]}[genre],r=dice(genre.length*31)
 M.at(x,ground(x,z),z,phi,()=>{
  for(const s of [-1,1])for(const [d,h] of [[-D/2,2.12],[D/2,2.46]])M.box(s*(W/2-.05),h/2,d,.10,h,.10,bois,3,{fade:.7})
  for(const s of [-1,1])M.box(s*(W/2-.05),2.29,0,.09,.09,D+.24,bois,3,{rx:.25});M.box(0,2.10,-D/2,W+.1,.10,.09,bois,3);M.box(0,2.46,D/2,W+.1,.10,.09,bois,3)
  // Toit de planches à recouvrement.
  M.at(0,2.40,-.02,0,()=>{const n=8;for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(0,.012*(i%2),mix(-D/2-.34,D/2+.26,u),W+.46,.035,(D+.66)/n+.05,i%2?0x8a5a36:0x7d5030,3,{ry:0,rx:.0,soft:.2})}},{rx:-.25})
  // Lambrequin festonné.
  const n=9,y0=2.235,zb=-D/2-.40;for(let i=0;i<n;i++){const a9=-W/2-.20+(W+.40)*i/n,b9=-W/2-.20+(W+.40)*(i+1)/n,m=(a9+b9)/2;M.sheet([[b9,y0,zb,0],[a9,y0,zb,0],[a9,y0-.20,zb-.02,.010],[mix(a9,m,.4),y0-.265,zb-.03,.014],[m,y0-.285,zb-.03,.014],[mix(b9,m,.4),y0-.265,zb-.03,.014],[b9,y0-.20,zb-.02,.010]],i%2?c1:c2,9)}
  // Comptoir : planches debout, tablette épaisse.
  for(let i=0;i<10;i++)M.box(mix(-W/2+.13,W/2-.13,i/9),.43,-D/2+.02,.268,.86,.045,i%2?0x9a6438:0x8d5a32,3,{fade:.72,soft:.2});for(const s of [-1,1])M.box(s*(W/2-.10),.43,-.12,.05,.86,D*.62,0x8d5a32,11,{fade:.72});M.box(0,.885,-D/2+.18,W+.10,.06,.62,clair,3);M.box(0,.50,.42,W-.24,.05,.36,clair,3)
  // Guirlande de sapin au bord du comptoir, nœuds rouges.
  for(let i=0;i<18;i++){const u=(i+.5)/18,X=mix(-W/2,W/2,u),V9=.80-.11*sin(PI*((u*3)%1));M.ball(X,V9,-D/2-.05,.100,.047,.05,i%2?0x2c5e38:0x3a7446,6,5,{rz:(i%3-1)*.4,bump:.12})}for(let i=0;i<4;i++){const X=mix(-W/2,W/2,i/3);for(const f of [-1,1])M.ball(X+f*.045,.80,-D/2-.095,.045,.03,.018,0xc22a2f,9,4,{rz:f*.5});M.ball(X,.80,-D/2-.105,.02,.02,.016,0xd8383a,9,4)}
  // Petites flammes sous l'avancée.
  for(let i=0;i<13;i++){const u=i/12,X=mix(-W/2-.12,W/2+.12,u),V9=1.985-.055*sin(PI*((u*4)%1));M.lathe(X,V9,-D/2-.34,[[0,-.038],[.028,0],[0,.038]],[0xffe2a0,0xffc46a,0xffd890][i%3],0,5,{glow:-1.8});if(i%2===0){const p=M.point(X,V9,-D/2-.34);fete12.halos.push([p.x,p.y,p.z,.40,0xffc36a])}}M.strand([...Array(25)].map((_,i)=>{const u=i/24;return [mix(-W/2-.12,W/2+.12,u),2.02-.055*sin(PI*((u*4)%1)),-D/2-.34]}),()=>.006,0x3a2a22,0,3)
  craft.lampBody(M,-W/2+.30,1.86,-.30,.8)
  const T9=.915,Zc=-D/2+.12
  if(genre==='epices'){
   for(let i=0;i<5;i++)for(let k=0;k<2;k++)M.at(-1.10+i*.17,T9+.016+k*.017,Zc+(k?.02:-.02)+(i%2)*.12,i*.7+k,()=>craft.epice12(M,0,0,0,1,0,'simple'),{rx:PI/2})
   for(let i=0;i<7;i++)craft.epice12(M,-1.05+i*.35,1.62+.025*(i%2),-D/2+.02,1.35,(i%3-1)*.10,i%2?'coeur':'bonhomme');M.strand([[-W/2+.1,1.86,-D/2+.02],[0,1.80,-D/2+.02],[W/2-.1,1.86,-D/2+.02]],()=>.007,0xc22a2f,9,3)
   for(let k=0;k<3;k++)M.at(.05+(k%2)*.02,T9+.045+k*.082,Zc+.04,.12*k,()=>{const c=[0x8a4c22,0x9a5628,0x7d431e][k];M.lathe(-.155+.012*k,0,0,[[.045,0],[.050,.02],[.050,.29-.024*k],[.045,.31-.024*k]],c,0,9,{rz:-PI/2,sz:1.75});for(let i=0;i<4;i++)M.strand([[-.11+i*.07,.047,-.05],[-.10+i*.07,.052,0],[-.11+i*.07,.044,.05]],()=>.005,0xfff6e6,0,4)});M.at(.52,T9,Zc+.02,0,()=>{M.lathe(0,0,0,[[.085,0],[.10,.02],[.10,.16],[.075,.19]],0xcfe3ea,0,10);for(let i=0;i<6;i++)craft.orge12(M,.05*sin(i*2.4),.10,.05*cos(i*2.4),1.05,(i-2.5)*.15,[0xd42f35,0x2f8f6a,0xd42f35][i%3])})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.085,T9+.035+(i>5?.05:0),Zc-.06+(i/3|0)%2*.09,.040,.032,.040,[0xf0dcc0,0xc98a4a,0xe8c890][i%3],0,5);M.box(1.05,T9+.012,Zc,.34,.02,.28,0x8a5632,3)
  }else if(genre==='marrons'){
   // Le poêle percé, ses braises, la grille et les marrons fendus.
   M.at(-.62,0,-D/2-.62,0,()=>{for(let i=0;i<3;i++){const a9=i*tau/3;M.box(.24*sin(a9),.16,.24*cos(a9),.05,.34,.05,iron,0)}M.lathe(0,.28,0,[[.20,0],[.31,.10],[.33,.34],[.36,.40],[.33,.42]],0x3b3844,0,14);for(let i=0;i<9;i++){const a9=i*tau/9;M.lathe(.325*sin(a9),.50,.325*cos(a9),[[0,-.03],[.03,0],[0,.03]],0xff7a2a,0,4,{glow:-1.7})}M.disc(0,.655,0,.32,0x2a1c1a,0,14);for(let i=0;i<16;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.64,q*cos(a9),.056,.03,.056,[0xff6a1e,0xff9a3c,0x8a2a12][i%3],0,4,{glow:i%3===2?0:-1.5})}M.lathe(0,.70,0,[[.30,0],[.35,.01],[.36,.05]],0x2a2430,0,14);for(let i=0;i<22;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.735+r(.02),q*cos(a9),.036,.027,.032,i%4?0x5a2c18:0x7a3c1e,0,5,{ry:r(3)});if(i%2)M.box(q*sin(a9),.762,q*cos(a9),.030,.004,.006,0xe8c890,0,{ry:r(3),skip:'ulrb'})}M.strand([[.34,.72,0],[.50,.75,.02],[.70,.80,.03]],()=>.018,iron,0,5)});{const p=M.point(-.62,0,-D/2-.62);fete12.solides.push({x:p.x,z:p.z,r:.42,tall:false})};{const p=M.point(-.62,.7,-D/2-.62);fete12.feux.push([p.x,p.y,p.z,.9]);fete12.brasero=p}
   for(let i=0;i<6;i++)M.lathe(.15+i*.15,T9+.09,Zc+(i%2)*.10,[[0,-.09],[.055,.07]],[0xf2e3c2,0xe9d2a4,0xf6ead0][i%3],0,8,{rx:.0}),M.ball(.15+i*.15,T9+.155,Zc+(i%2)*.10,.045,.028,.045,0x5a2c18,0,5)
   craft.sack(M,1.02,.45,0xc9ae7c,.9,0);for(let i=0;i<11;i++)M.ball(1.02+r(-.14,.14),.50+r(.04),.45+r(-.14,.14),.038,.028,.036,0x5a2c18,0,4)
  }else{
   // Le chaudron de cuivre, sa louche, les oranges et la cannelle.
   M.at(-.50,T9,Zc+.06,0,()=>{M.lathe(0,0,0,[[.13,0],[.23,.05],[.275,.16],[.265,.29],[.29,.315],[.275,.33]],0xb9803a,0,15);M.disc(0,.285,0,.262,0x7a1f2c,0,16);for(let i=0;i<5;i++){const a9=i*1.3;M.lathe(.15*sin(a9),.292,.15*cos(a9),[[.045,0],[.043,.010],[0,.011]],0xf08a2a,0,9)}for(const f of [-1,1])M.lathe(f*.285,.24,0,[[.045,-.009],[.062,0],[.045,.009]],0xb9803a,0,10,{rz:PI/2});M.strand([[.10,.30,.02],[.17,.46,.04],[.23,.60,.05]],()=>.012,0x8a5632,3,5)});fete12.vapeur=M.point(-.50,T9+.34,Zc+.06)
   for(let i=0;i<8;i++)M.at(.08+(i%4)*.155,T9,Zc-.06+(i>3?.17:0),0,()=>{M.lathe(0,0,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,8);M.lathe(.066,.052,0,[[.020,-.006],[.031,0],[.020,.006]],i%2?0x9a4a34:0x6d7f8a,0,6,{rx:PI/2});if(i>3)M.disc(0,.085,0,.045,0x7a1f2c,0,8)})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.12,T9+.05+(i>5?.085:0),Zc+(i/3|0)%2*.11,.055,.053,.055,0xf08a2a,0,7);for(let i=0;i<5;i++)M.strand([[.80,T9+.02+i*.016,Zc-.13],[1.12,T9+.02+i*.016,Zc-.12+i*.006]],()=>.011,0x8a4a22,3,5)
   for(let i=0;i<6;i++)M.at(-1.05+i*.42,1.84,.30,0,()=>{M.lathe(0,-.12,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,7)})
  }
  // L'enseigne découpée, au-dessus du toit.
  M.at(0,2.62,-D/2-.20,0,()=>{for(const s of [-1,1])M.box(s*.34,-.10,.02,.045,.34,.045,bois,3);M.box(0,.14,0,1.0,.40,.05,0x5f3a24,3,{soft:.4});M.box(0,.14,-.03,.90,.31,.02,0xf4e2ba,1,{soft:.2});if(genre==='epices'){craft.epice12(M,-.22,.055,-.05,1.5);craft.epice12(M,.04,.13,-.05,1.7,0,'coeur');craft.orge12(M,.28,.03,-.05,1.15)}else if(genre==='marrons')for(let i=0;i<5;i++){M.ball(-.26+i*.13,.12+.045*(i%2),-.055,.062,.054,.03,0x6a341c,0,7);M.ball(-.26+i*.13,.085+.045*(i%2),-.062,.034,.016,.024,0xc99a62,0,5)}else{for(const f of [-1,1])M.at(f*.20,.02,-.055,0,()=>{M.lathe(0,0,0,[[.055,0],[.070,.02],[.066,.13],[.056,.13]],0x9a4a34,0,10,{sz:.4});M.strand([[-.02,.16,0],[.012,.20,0],[-.012,.24,0],[.016,.28,0]],()=>.008,0x8aa0b4,0,4)})}})
  const p=M.point(0,0,-.10),s9=M.point(0,0,.42),v9=M.point(0,0,-1.35);fete12.solides.push({x:p.x,z:p.z,w:W/2+.04,d:.60,c:cos(phi),s:sin(phi),tall:false},{x:p.x,z:p.z,w:1.62,d:1.22,c:cos(phi),s:sin(phi),y0:1.72,y1:3.1,toile:true});fete12.etals.push({genre,x,z,phi,marchand:s9,client:v9});const q=M.point(0,1.9,-D/2-.3);fete12.feux.push([q.x,q.y,q.z,1.0])
 })}

// ---- La fontaine gelée ---------------------------------------------------------------------------------
// Le jet s'est arrêté en l'air ; des glaçons pendent dessous et tout autour de la vasque, des étals et du tableau des contrats.
const glacon12=(M,x,y,z,l,r)=>{M.lathe(x,y-l,z,[[0,0],[r*.52,l*.46],[r*1.15,l]],0xffffff,0,4)}
function glaces12(M){
 const J=puits.jet,r=dice(1224),Z=square.z,vole=u=>{const t9=u*J.T1;return [square.x,J.y0+J.vy*t9-J.g/2*t9*t9,Z+J.z0-J.vh*t9]},L=[];for(let i=0;i<=22;i++){const p=vole(i/22);p[0]+=.010*sin(i*1.9);L.push(p)}M.strand(L,u=>.034+.014*sin(u*31)+.010*sin(u*13+1)+.030*ease((u-.72)/.28),0xffffff,0,8)
 for(let i=2;i<20;i++){const p=vole(i/22);glacon12(M,p[0]+r(-.02,.02),p[1]+.01,p[2],r(.08,.30)*(1-abs(i-9)/16),r(.014,.026))}
 const c=vole(1);for(let i=0;i<13;i++){const a=i*2.4,q=.05+.018*i,h=r(.10,.34)*(1-i/18);M.lathe(c[0]+sin(a)*q,puits.eau,c[2]+cos(a)*q,[[.045,0],[.026,h*.55],[0,h]],0xffffff,0,5,{rx:cos(a)*.3,rz:-sin(a)*.3})}
 for(let i=0;i<58;i++){const a=tau*i/58+r(-.03,.03);glacon12(M,square.x+sin(a)*2.86,.545,Z+cos(a)*2.86,r(.06,.26)*(.55+.45*sin(i*1.7)**2),r(.016,.030))}
 for(let i=0;i<20;i++){const a=tau*i/20+r(-.05,.05);glacon12(M,square.x+sin(a)*.70,1.245,Z+cos(a)*.70,r(.05,.20),r(.012,.022))}
 for(const e of fete12.etals)M.at(e.x,0,e.z,e.phi,()=>{for(let i=0;i<17;i++)if(r()<.72)glacon12(M,mix(-1.5,1.5,i/16)+r(-.04,.04),2.21,-1.02,r(.05,.17),r(.010,.018))})
}
// ---- Où chaque chose se pose ---------------------------------------------------------------------------
{
 const F=fete12
 // Chaque porte que le jeu bâtit retient sa place : une couronne s'y accrochera.
 const porte=craft.door;craft.door=function(M,x,w,h,...q){if(M.s===1&&abs(M.m[5]-1)<.01)F.portes.push({m:[...M.m],x,w,h});return porte.call(this,M,x,w,h,...q)}
 const haut=(phi,y,e=-.15)=>{const p=spotAt(phi,.9+e);return [p.x,y,p.z]}
 // Chaque morceau : son nom, ce qu'il pose, s'il porte ombre.
 // Deux morceaux seulement : ce qui se dresse et se suspend, puis les étals, les bonshommes et le calendrier.
 F.plan=[
  ['sapin',function*(M){craft.grandSapin12(M,F.sapin.x,F.sapin.z,F.sapin.h);yield;const S=[F.sapin.x,F.sapin.h-.35,F.sapin.z]
   for(const [phi,y,n,c] of [[.50,5.7,6,.8],[1.16,5.0,4,.5],[1.97,5.1,8,1.3],[2.62,5.5,11,2.1],[-.17,6.2,7,1.2]])craft.guirlande12(M,S,haut(phi,y),{n,creux:c,decale:n});yield
   for(const [a9,b9,y,n,c] of [[2.62,-2.62,5.3,9,1.1],[-2.62,-1.97,5.0,5,.7],[-1.97,-1.16,5.0,7,1.0]])craft.guirlande12(M,haut(a9,y),haut(b9,y),{n,creux:c,decale:n+2})
   for(const [z,y] of [[39.2,4.5],[42.6,4.7],[45.9,4.4]]){const x=mid(z);craft.guirlande12(M,[x-3.35,y,z-.4],[x+3.35,y+.2,z+.4],{n:5,creux:.55,s:.95,decale:z|0})}yield
   const vu=new Set(),m0=M.m;for(const p of F.portes){M.m=p.m;const q=M.point(p.x,1,-.2),c=Math.round(q.x*2)+','+Math.round(q.z*2);if(vu.has(c)||q.x>18||q.x<-18||q.z<36||q.z>92)continue;vu.add(c);craft.couronne12(M,p.x,min(1.95,p.h*.70),-.135,p.w>1.4?1.15:.95)}M.m=m0}],
  ['etals',function*(M){etal12(M,10.35,60.6,2.13,'epices');yield;etal12(M,-10.3,60.5,-2.13,'chaud');yield;etal12(M,5.55,56.3,2.665,'marrons');yield
   craft.bonhomme12(M,-8.3,71.0,-1.12,1.05,{coiffe:'heaume',c:0xc22a2f});craft.bonhomme12(M,11.7,68.6,1.9,.82,{coiffe:'bonnet',c:0x2f6fb4,c2:0xf6ead0});craft.bonhomme12(M,-3.3,51.9,2.7,.92,{coiffe:'seau',c:0x2f8f6a,c2:0xf0c04a});yield
   if(typeof calendrier12==='object')calendrier12.bois?.(M)}]
 ]
 // La matière de la glace : claire, un peu bleue, et brillante.
 const glace=()=>new T.MeshPhongMaterial({color:0xb4d4e8,specular:0xffffff,shininess:110,emissive:0x1d3d56,emissiveIntensity:.55,transparent:true,opacity:.80})
 // L'eau de la vasque prend : la même image, sans une ride, blanchie et fendue.
 works.push(()=>{for(const m of basins){const q=m.material;if(!q?.uniforms?.uChute||q.uniforms.uGel12)continue;q.uniforms.uGel12=airs.uGel12;q.fragmentShader=q.fragmentShader.replace('uniform float uNight,uDusk;','uniform float uNight,uDusk,uGel12;').replace('col=mix(col,col*vec3(.20,.27,.46)',`if(uGel12>.003){float a9=bruit(q*1.7)*.6+bruit(q*4.3)*.4,f9=smoothstep(.030,.0,abs(bruit(q*2.3+3.)-.5))+.7*smoothstep(.024,.0,abs(bruit(q*3.7-1.)-.5));vec3 z9=reflect(-v,normalize(R*vec3(0.,1.,0.)+vec3(bruit(q*9.)-.5,0.,bruit(q*9.+4.)-.5)*.05)),c9=mix(vec3(.80,.90,.97),vec3(.48,.70,.92),clamp(z9.y*1.3,0.,1.));c9=mix(c9,mix(vec3(.78,.70,.86),vec3(.40,.50,.82),clamp(z9.y*1.3,0.,1.)),uDusk);
     vec3 g9=mix(vec3(.40,.60,.72),vec3(.66,.80,.88),a9);g9=mix(g9,vec3(.86,.93,.97),clamp(f9*.55,0.,.8));g9=mix(g9,vec3(.80,.86,.92),smoothstep(.56,.78,a9)*.55);g9=mix(g9,c9,.10+.62*pow(1.-clamp(v.y,0.,1.),3.));g9=mix(g9,g9*vec3(.72,.74,.92),uDusk*.6);col=mix(col,g9,uGel12);}
    col=mix(col,col*vec3(.20,.27,.46)`)}})
 F.batir=function*(){
  F.feux.length=F.halos.length=F.bonshommes.length=F.etals.length=F.solides.length=0;F.solides.la=false
  for(const [nom,pose] of F.plan){const M=new Mason();yield* pose(M);yield;const m=M.build(town);m.name='fete-'+nom;m.userData.q='sans12';m.userData.fete=true;m.userData.abrite=true;m.visible=false;for(const c of m.children)c.userData.q='sans12';F.morceaux.push(m);yield}
  {const M=new Mason();glaces12(M);const m=new T.Mesh(M.geometry(),F.glaceM??=glace());m.name='fete-glace';m.renderOrder=3;m.castShadow=false;m.receiveShadow=false;Object.assign(m.userData,{q:'sans12',fete:true});m.visible=false;town.add(m);F.morceaux.push(m);yield}
  halos();yield
  F.posee=true;F.montrer();neige12.lueurAFaire?.()
 }
 // Un halo doux autour de chaque flamme : un seul appel de dessin, qui s'éteint avec le jour.
 const halos=()=>{if(R.software)return;const L=F.halos,n=L.length,P=new Float32Array(n*3),K9=new Float32Array(n*4),c=new T.Color();L.forEach(([x,y,z,q,h],i)=>{P.set([x,y,z],i*3);c.setHex(h);K9.set([c.r,c.g,c.b,q],i*4)})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('teinte',new T.BufferAttribute(K9,4));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>airs.uGlow.value<=.12},blending:T.AdditiveBlending,uniforms:{uTime:airs.uTime,uGlow:airs.uGlow,echelle:{value:400}},
   vertexShader:'attribute vec4 teinte;uniform float uTime,uGlow,echelle;varying vec4 c;void main(){vec4 w=modelViewMatrix*vec4(position,1.);w.z+=.12;gl_Position=projectionMatrix*w;float t=.92+.08*sin(uTime*(2.3+fract(position.x*7.))+position.z*9.);gl_PointSize=clamp(teinte.a*echelle/max(.3,-w.z),2.,150.);c=vec4(teinte.rgb,smoothstep(.12,.7,uGlow)*.55*t*(1.-smoothstep(38.,60.,-w.z)));}',
   fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,a=exp(-d*d*5.5)-.004;if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb*a*c.a,a*c.a);\n#include <colorspace_fragment>\n}'}));m.name='fete-halos';m.renderOrder=5;m.visible=false;m.frustumCulled=false;Object.assign(m.userData,{q:'sans12',fete:true});town.add(m);F.lueurs=m;F.morceaux.push(m)}
 F.montrer=()=>{const on=F.on;saisons12.obstacles(F.solides,on&&F.posee);for(const m of F.morceaux)saisons12.montrer(m,'coeur',on);airs.uGel12.value=on?1:0}
 F.on=false
 // Chaque image : la fête commence ou s'arrête quand la ville est debout.
 F.tenir=()=>{if(R.software)return;const v=saisons12.enFete();if(v&&!F.posee&&!F.enCours&&builtTown&&coulisses.pret){F.enCours=true;F.on=true;etaler(F.batir(),'fete')}if(v!==F.on){F.on=v;F.montrer();neige12.lueurAFaire?.();signal('fete',{on:v})}}
 // La première fois que la fête est là, un mot le dit. Une fois par hiver, jamais plus.
 F.annoncer=()=>{const d=saisons12.maintenant(),an=d.getFullYear()-(d.getMonth()<6?1:0);if(!F.on||partie.courante!=='libre'||keep.get('feteVue',0)===an)return false;keep.set('feteVue',an);say('La fête de l’hiver est sur la place. Cherche la maison aux vingt-quatre portes !',5.5);return true}
 listeners.push((name,e)=>{if(name==='town'&&e?.open&&F.on)later?.(()=>{if(roam.active&&!roomNow&&!speech&&!sheet&&!pastime)F.annoncer()},4200)
  if(name!=='draw')return;F.tenir()
  if(!F.on||!F.posee)return;if(F.lueurs)F.lueurs.material.uniforms.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360)
  if(typeof jetVu!=='undefined'&&jetVu){jetVu.visible=perles.visible=mirage.visible=false;clapot=t+1} // l'eau s'est tue
 })
}
//@@ congeres.js
'use strict'
// Les congères : l'épaisseur de la neige. Chaque toit, chaque cône de tour et chaque rebord que le maçon pose retient sa forme ;
// quand la neige vient, une couche ronde se pose dessus, déborde un peu à l'égout, et s'affaisse quand elle fond. La ville n'est pas doublée :
// il n'y a que la couche elle-même, rangée par quartiers en quelques maillages, bâtie en petits pas la première fois qu'il neige.
const congeres12={toits:[],cones:[],plats:[],mailles:[],etat:'',pas:null}
if(layered){
 const C=congeres12,loin=q=>/fond|large|bourg|lices|allee/.test(q),droit=M=>abs(M.m[5]-M.s)<.02*M.s
 // ---- Ce que le maçon pose -----------------------------------------------------------------------------
 {const f=craft.roof;craft.roof=function(M,w,d,h,c,r,o={}){const q=f.call(this,M,w,d,h,c,r,o);if(!builtTown&&!loin(quarter)&&droit(M)){const {front=.42,back=.3,k=.36}=o;C.toits.push({m:M.m,s:M.s,W:q.W,L:d+front+back,z0:-front-d/2,h,k,at:q.at,q:quarter})}return q}}
 {const f=Mason.prototype.lathe;Mason.prototype.lathe=function(x,y,z,P,c,layer=0,n=14,o={}){if(layer===4&&!builtTown&&!o.rx&&!o.rz&&!o.arc&&P[0][0]>.32&&P.length>2&&droit(this)&&!loin(quarter)&&this.constructor===Mason)C.cones.push({m:this.m,s:this.s,x,y,z,P:P.map(p=>[...p]),q:quarter});return f.call(this,x,y,z,P,c,layer,n,o)}}
 {const f=Mason.prototype.box;Mason.prototype.box=function(x,y,z,w,h,d,c,layer=0,o={}){if(!builtTown&&!o.rx&&!o.rz&&!o.glow&&this.constructor===Mason&&!this.joints&&w>.16&&d>.10&&w*d*this.s*this.s>.045&&w*d*this.s*this.s<7&&!(o.skip||'').includes('t')&&layer!==4&&layer!==9&&droit(this)&&!loin(quarter))C.plats.push({m:this.m,s:this.s,x,y:y+h/2,z,w,d,ry:o.ry||0,q:quarter});return f.call(this,x,y,z,w,h,d,c,layer,o)}}
 // ---- La hauteur du ciel, au plus simple ------------------------------------------------------------------
 // Une grille de huit points par mètre : la plus haute surface retenue en chaque lieu. Elle dit ce qui est à découvert.
 const X0=-34,Z0=26,LX=68,LZ=72,K=6,GX=LX*K,GZ=LZ*K;let haut=null
 const place=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
 const triangle=(a,b,c)=>{const i0=max(0,Math.floor((min(a[0],b[0],c[0])-X0)*K)),i1=min(GX-1,Math.ceil((max(a[0],b[0],c[0])-X0)*K)),j0=max(0,Math.floor((min(a[2],b[2],c[2])-Z0)*K)),j1=min(GZ-1,Math.ceil((max(a[2],b[2],c[2])-Z0)*K)),D=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(abs(D)<1e-6)return
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+(i+.5)/K,z=Z0+(j+.5)/K,u=((x-a[0])*(c[2]-a[2])-(c[0]-a[0])*(z-a[2]))/D,v=((b[0]-a[0])*(z-a[2])-(x-a[0])*(b[2]-a[2]))/D;if(u<-.02||v<-.02||u+v>1.02)continue;const y=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]),o=j*GX+i;if(y>haut[o])haut[o]=y}}
 const lire=(x,z)=>{const i=Math.floor((x-X0)*K),j=Math.floor((z-Z0)*K);return i<0||j<0||i>=GX||j>=GZ?-9:haut[j*GX+i]}
 // ---- La couche ----------------------------------------------------------------------------------------------
 // Une nappe de points : la normale se déduit des voisins, et chaque point sait de combien il s'affaisse quand la neige s'en va.
 const bruit=(x,z)=>.5+.25*sin(x*2.1+z*1.3)+.25*sin(x*.9-z*2.7+1.4)
 class Couche{
  constructor(){this.P=[];this.N=[];this.F=[];this.I=[]}
  nappe(L,m,sens){ // L : rangées de [point, affaissement] ; m : repère
   const r=L.length,c=L[0].length,o=this.P.length/3,W=L.map(q=>q.map(([p,f])=>[place(m,...p),[m[0]*f[0]+m[1]*f[1]+m[2]*f[2],m[4]*f[0]+m[5]*f[1]+m[6]*f[2],m[8]*f[0]+m[9]*f[1]+m[10]*f[2]]]))
   for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=W[j][i][0],a=W[j][max(0,i-1)][0],b=W[j][min(c-1,i+1)][0],d=W[max(0,j-1)][i][0],e=W[min(r-1,j+1)][i][0],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=(hypot(...n)||1)*sens;this.P.push(...p);this.N.push(n[0]/l,n[1]/l,n[2]/l);this.F.push(...W[j][i][1])}
   for(let j=0;j<r-1;j++)for(let i=0;i<c-1;i++){const a=o+j*c+i,b=a+c;sens>0?this.I.push(a,a+1,b,a+1,b+1,b):this.I.push(a,b,a+1,a+1,b,b+1)}
  }
 }
 // Un pan : de la crête à l'égout, puis un bourrelet rond qui passe le bord ; les rives s'arrondissent aussi.
 const toit=(M,T9)=>{const {W,L,z0,h,k,at,m}=T9,n=3,c=max(2,Math.round(L/1.7));for(const s of [-1,1]){const R9=[]
  for(let j=0;j<=n+2;j++){const t9=min(1,j/n),lip=j>n?(j-n)/2:0,sl=h*(-1-k+2*k*t9),q=hypot(sl,W),nx=-sl*s/q,ny=W/q,dx=ny*s,dy=-abs(nx),Q=[]
   for(let i=-2;i<=c+2;i++){const u=clamp(i/c),bord=i<0?-i:i>c?i-c:0,z=z0+L*u+(i<0?-1:1)*(bord?.045+.012*(bord-1):0),e0=.105*(.70+.55*bruit(m[3]+s*W*t9*2,m[11]+z*1.3))*(1+.40*t9*t9)*(j===0?1.12:1),e=bord===2?-.05:bord===1?e0*.55:e0,A9=lip*PI*.80,a9=e*cos(A9),b9=max(0,e)*sin(A9)*1.05
    Q.push([[s*W*t9+nx*a9+dx*b9,at(t9,u)+ny*a9+dy*b9-(lip===1?.02:0),z],[-nx*(e0+.03),-ny*(e0+.03)-lip*.05,0]])}
   R9.push(Q)}
  M.nappe(R9,m,s)}}
 const cone=(M,T9)=>{const {P,x,y,z,m}=T9,n=12,R9=[],K9=P.length,plein=i=>1-.92*i/(K9-1)
  const Q=[[P[0][0]+.005,P[0][1]-.055,.08],[P[0][0]+.050,P[0][1]-.030,.09],[P[0][0]+.075,P[0][1]+.030,.10]];for(let i=0;i<K9-1;i++){const a=P[i],b=P[i+1],d=hypot(b[0]-a[0],b[1]-a[1])||1,e=.10*plein(i)+.012,nx=(b[1]-a[1])/d,ny=(a[0]-b[0])/d;if(i===0)Q.push([a[0]+nx*e*.8,a[1]+ny*e+.02,e]);else Q.push([a[0]+nx*e,a[1]+ny*e,e]);if(i===K9-2)Q.push([mix(a[0],b[0],.55)+nx*.02,mix(a[1],b[1],.55)+ny*.02,.03])}
  for(const [r,h,e] of Q){const q=[];for(let i=0;i<=n;i++){const a=tau*i/n,g=1+(e>.07?.10*(bruit(sin(a)*3+m[3],cos(a)*3)-.5):0);q.push([[x+sin(a)*r*g,y+h,z-cos(a)*r*g],[-sin(a)*e*.8,-e*.9,cos(a)*e*.8]])}R9.push(q)}M.nappe(R9,m,-1)}
 // Un coussin sur un rebord : trois anneaux de huit points et un sommet.
 const coussin=(M,T9,e)=>{const {x,y,z,w,d,ry,m}=T9,s=1/T9.s,c=cos(ry),o=sin(ry),X=w/2,Z=d/2,R9=[];e*=s;e=min(e,min(w,d)*.55);for(const [g,h] of [[.018*s,-.012*s],[.020*s,e*.52],[-e*.42,e*.95]]){const q=[],A=X+g,B=Z+g,r=min(A,B)*.34;for(const [u,v] of [[-A+r,-B],[A-r,-B],[A,-B+r],[A,B-r],[A-r,B],[-A+r,B],[-A,B-r],[-A,-B+r],[-A+r,-B]])q.push([[x+u*c+v*o,y+h*(1+.22*(bruit(m[3]+u*3,m[11]+v*3)-.5)),z-u*o+v*c],[0,-e*1.1-.012*s,0]]);R9.push(q)}
  R9.push(R9[2].map(()=>[[x,y+e*1.05,z],[0,-e*1.1,0]]));M.nappe(R9,m,1)}
 // ---- Bâtir, une fois ------------------------------------------------------------------------------------------
 const peau=()=>{const m=cityMaterial(),b=m.onBeforeCompile;m.customProgramCacheKey=()=>'congeres12';m.onBeforeCompile=s=>{b(s);s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec3 fonte;uniform vec4 uEtat12;').replace('#include <project_vertex>','transformed+=fonte*(1.-smoothstep(.30,.92,uEtat12.x));\n#include <project_vertex>')};return m}
 function* batir(){
  haut=new Float32Array(GX*GZ).fill(-9);const zone=(x,z)=>z<51?'rue':x>18.5?'mer':x<0?'O':'E',S={},dans=k=>S[k]??=new Couche();let pas9=0
  for(const T9 of C.toits){const {W,L,z0,at,m}=T9;for(const s of [-1,1])for(let j=0;j<3;j++){const p=(t9,u)=>place(m,s*W*t9,at(t9,u),z0+L*u);const a=p(j/3,0),b=p(j/3,1),c=p((j+1)/3,1),d=p((j+1)/3,0);triangle(a,b,c);triangle(a,c,d)}if(++pas9%4===0)yield}yield
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z),r=T9.P[0][0]*T9.s;if(++pas9%12===0)yield;for(let i=0;i<8;i++){const a=i*tau/8,b=a+tau/8;triangle([p[0],p[1]+T9.P.at(-1)[1],p[2]],[p[0]+r*sin(a),p[1],p[2]+r*cos(a)],[p[0]+r*sin(b),p[1],p[2]+r*cos(b)])}}yield
  const coins=q=>{const c=cos(q.ry),o=sin(q.ry);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>place(q.m,q.x+u*q.w/2*c+v*q.d/2*o,q.y,q.z-u*q.w/2*o+v*q.d/2*c))}
  for(const q of C.plats){const [a,b,c,d]=q.P4=coins(q);triangle(a,b,c);triangle(a,c,d);if(++pas9%90===0)yield}yield
  let n=0;for(const T9 of C.toits){const p=place(T9.m,0,0,0);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;toit(dans(zone(p[0],p[2])),T9);if(++n%3===0)yield}
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;cone(dans(zone(p[0],p[2])),T9);if(++n%6===0)yield}yield
  // Les rebords : à ciel ouvert, ou tout au bord d'un abri ; les plus utiles d'abord.
  const L=[];for(const q of C.plats){if(++pas9%220===0)yield;const y=q.P4[0][1],cx=(q.P4[0][0]+q.P4[2][0])/2,cz=(q.P4[0][2]+q.P4[2][2])/2;if(y<.12||y>13||cz<36||cz>92||abs(cx)>30)continue
   if(lire(cx,cz)>y+.03&&lire(cx,cz)<y+.5)continue // quelque chose est posé dessus
   let libre=0;for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=cos(q.ry),o=sin(q.ry),p=place(q.m,q.x+u*(q.w/2+.14/q.s)*c+v*(q.d/2+.14/q.s)*o,q.y,q.z-u*(q.w/2+.14/q.s)*o+v*(q.d/2+.14/q.s)*c);if(lire(p[0],p[2])<y+.12)libre++}
   if(!libre)continue;const A9=q.w*q.d*q.s*q.s;L.push([min(A9,1.2)*(libre/5)/(1+max(0,hypot(cx,cz-67)-14)*.12),q,libre])}
  L.sort((a,b)=>b[0]-a[0]);C.compte=[C.toits.length,C.cones.length,C.plats.length,L.length];let k=0;for(const [,q,libre] of L.slice(0,C.max||230)){coussin(dans(zone(q.P4[0][0],q.P4[0][2])),q,libre<3?.045:.075);if(++k%24===0)yield}
  const mat=peau(),blanc=new T.Color(0xe9eef6);for(const z in S){const q=S[z],v=q.P.length/3,g=new T.BufferGeometry(),K9=new Float32Array(v*3),U=new Float32Array(v*3);for(let i=0,j=0;i<v;i++){K9[j++]=blanc.r;K9[j++]=blanc.g;K9[j++]=blanc.b}for(let i=0;i<v*3;i+=3)if(abs(q.N[i])+abs(q.N[i+1])+abs(q.N[i+2])<1e-5)q.N[i+1]=1e-3 // jamais de normale nulle : son point n'aurait pas de couleur
   g.setAttribute('position',new T.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));g.setAttribute('color',new T.BufferAttribute(K9,3));g.setAttribute('uvw',new T.BufferAttribute(U,3));g.setAttribute('fx',new T.BufferAttribute(new Float32Array(v*2),2));g.setAttribute('fonte',new T.Float32BufferAttribute(q.F,3));g.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(q.I):new Uint16Array(q.I),1));g.computeBoundingSphere()
   const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;m.name='congere-'+z;Object.assign(m.userData,{scenery:true,q:'sans12',zone:z==='rue'?'rue':z==='mer'?'mer':'coeur',sansAbri:true});m.visible=false;town.add(m);C.mailles.push(m);yield}
  haut=null;C.plats.length=C.toits.length=C.cones.length=0;C.etat='pret';C.montrer()
 }
 // La rue et le port n'ont leur épaisseur que de près : de la place, on n'en voit que la couleur.
 C.montrer=()=>{const v=saisons12.air.sol>.28;for(const m of C.mailles){const k=m.userData.zone;saisons12.montrer(m,k,v&&(k==='rue'?here.z<54:k==='mer'?here.x>11.5:here.z>44&&here.x<24))}}
 // Au menu si la ville est déjà bâtie (avance.js), sinon en y entrant. Vrai si le chantier vient de s'ouvrir.
 C.commencer=()=>{if(C.etat||!builtTown||!coulisses.pret||!(saisons12.but().sol>.3))return false;C.etat='chantier';etaler(batir(),'congeres');return true}
 listeners.push(name=>{if(name!=='draw')return;if(roam.active)C.commencer();if(C.etat==='pret')C.montrer()})
}
//@@
