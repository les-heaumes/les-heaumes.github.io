// Les Heaumes : 26 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ batisses.js
'use strict'
// Les bâtisses. Ce que les biens ont en commun une fois la porte passée : un porche, un toit vu du dedans, une voûte, une salle ronde ; et, par leurs fenêtres, la vraie ville.
// Tout se bâtit avec les outils de la maison (etages.js) : une pièce achetée s'aménage donc exactement comme les autres.
// Repère d'une pièce : origine au milieu du plancher, x vers le levant, z vers le nord ; la porte de la rue est toujours au milieu du mur sud.
// ---- Le porche ------------------------------------------------------------------------------------------
// L'épaisseur du mur, le pas de la porte et son vantail, comme dans la salle du bas (etages.js).
function porche11(r,{mur=0xf0cf9a,couche=1}={}){
 const q=r.porte,g=r.murs.sud,m=murDe(r,'sud'),M=new Mason(),R9=q.w/2,b=R9+.3,e=1.62,h=q.h
 M.at(m.x,0,m.z,m.ry,()=>{for(const s of [-1,1]){craft.face(M,[[s*R9,0,.031],[s*R9,0,.28],[s*R9,h,.28],[s*R9,h,.031]],[-s,0,0],couche===2?limestone:oak,couche===2?2:3);craft.face(M,[[s*b,0,.27],[s*b,0,e],[s*b,h+.12,e],[s*b,h+.12,.27]],[-s,0,0],mur,couche,[.62,.95,1.05,.74])}
  craft.face(M,[[-R9,h,.031],[R9,h,.031],[R9,h,.28],[-R9,h,.28]],[0,-1,0],couche===2?limestone:oak,couche===2?2:3,[.7,.7,.9,.9]);craft.face(M,[[-b,h+.12,.27],[b,h+.12,.27],[b,h+.12,e],[-b,h+.12,e]],[0,-1,0],0x6a4430,3,[.6,.6,.9,.9]);craft.face(M,[[-b,0,0],[b,0,0],[b,0,e],[-b,0,e]],[0,1,0],limestone,10,[.7,.7,1.1,1.1])})
 M.build(g,{cast:false});battantDeSalle(r,g,r);ecran13(r,'sud',g,[[0,b+.02,h+.14,e+.02]])
}
// ---- Un toit à deux pans, vu du dedans ---------------------------------------------------------------------
// Faîtage le long de z. genou : hauteur des murs bas ; pente : montée pour un mètre ; lucarnes : [côté, z, demi-largeur, hauteur de l'œil] ; fermes : où passent les charpentes.
const toit11=(W,genou,pente)=>x=>genou+pente*(W-abs(x))
// Les quatre murs de ces combles : deux pignons, deux murs bas relevés devant chaque lucarne. nord, sud : ce qu'on y ajoute.
function cotesCombles11({w,d,genou,pente,lucarnes=[],nord={},sud={},vitre=[.86,1.02]}){
 const haut=toit11(w/2,genou,pente),pignon=o=>({haut,coupes:[0,...o.coupes||[]],sansSabliere:true,sansPoteaux:true,...o,bois:(M,p,l)=>{const Y=haut(0),A=atan2(Y-genou,w/2),L=hypot(w/2,Y-genou);for(const s of [-1,1]){M.box(s*w/4,(genou+Y)/2-.06,-.08,L,.20,.20,p,3,{rz:s*-A});M.box(s*(w/2-.09),genou/2,-.075,.17,genou,.18,p,3,{skip:'tu'})}o.bois?.(M,p,l)}})
 const bas=(c,s)=>{const L=lucarnes.filter(l=>l[0]===s).map(l=>({...l,u:c==='est'?-l[1]:l[1],w:l[2],h:l[3]}));return {haut:x=>{for(const l of L)if(abs(x-l.u)<l.w)return l.h;return genou},coupes:L.flatMap(l=>[l.u-l.w,l.u+l.w]),sansPoteaux:true,sansSabliere:true,soubassement:false,
  fenetres:L.map(l=>({u:l.u,y:genou+(l.h-genou)*.5-.10+.16,w:l.w*2-.26,h:min(vitre[1],l.h-genou+.12)})),bois:(M,p)=>{for(const l of L){for(const e of [-1,1])M.box(l.u+e*(l.w-.02),(genou+l.h)/2-.05,-.05,.11,l.h-genou+.55,.13,p,3,{skip:'tu'});M.box(l.u,l.h-.07,-.05,2*l.w+.08,.11,.15,p,3)}}}}
 return {nord:pignon(nord),sud:pignon(sud),est:bas('est',1),ouest:bas('ouest',-1)}
}
function combles11(r,{genou,pente,lucarnes=[],fermes=[],entrait=2.9,couche=27,pas=.92,lisse=.45}){
 const W=r.w/2,D=r.d/2,haut=toit11(W,genou,pente),Y=haut(0),A=atan2(Y-genou,W),L=hypot(W,Y-genou),teinte=()=>(decors9.bois[r.decor.bois]||decors9.bois.brun).a;r.hauts??=[]
 for(const s of [-1,1]){
  const g=group(town),F=new Parement(),n=[-s*pente,-1,0],q=(x,z)=>[s*x,haut(x),z],T9=lucarnes.filter(l=>l[0]===s).sort((a,b)=>a[1]-b[1]),e=T9.length?W-(T9[0][3]-genou)/pente:W;g.userData={plan:[-s*sin(A),-cos(A),0,-(W*sin(A)+genou*cos(A))+.02],cote:s};r.hauts.push(g)
  F.at(r.x,0,r.z,0,()=>{
   const bande=(a,b,xa,xb,k)=>b-a>.01&&F.face([q(xa,a),q(xa,b),q(xb,b),q(xb,a)],n,couche,{k,t:couche===28?[0,0,1]:undefined});let z0=-D
   if(e<W){for(const [,z,w] of T9){bande(z0,z-w,W,e,[.88,.88,1,1]);z0=z+w}bande(z0,D,W,e,[.88,.88,1,1])}
   bande(-D,D,e,0,[1,1,.82,.82])
   for(const [,z,w,h] of T9){for(const f of [-1,1])F.face([[s*W,genou,z+f*w],[s*W,h,z+f*w],[s*e,h,z+f*w]],[0,0,-f],27,{k:[1,1.2,.95]});F.face([[s*W,h,z-w],[s*W,h,z+w],[s*e,h,z+w],[s*e,h,z-w]],[0,-1,0],27,{k:[1.15,1.15,.9,.9]})}
  });F.build(g,{receive:false})
  const h=group(g);g.userData.charpente=()=>{h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),p=teinte(),N=max(3,Math.round(r.d/pas));M.at(r.x,0,r.z,0,()=>{
    for(let i=0;i<=N;i++){const z=mix(-D+.1,D-.1,i/N),dans=T9.some(l=>abs(z-l[1])<l[2]+.02),X=dans?e:W;M.box(s*X/2,haut(X/2)-.07,z,L*X/W,.13,.11,p,3,{rz:-s*A,skip:'t'})}
    M.box(s*W*(1-lisse),haut(W*(1-lisse))-.17,0,.20,.18,r.d,p,3,{rz:-s*A});for(const [,z,w,hl] of T9){for(const f of [-1,1])M.box(s*(W+e)/2,haut((W+e)/2)-.05,z+f*(w+.04),L*(W-e)/W+.1,.12,.10,p,3,{rz:-s*A});M.box(s*(e+.02),hl-.06,z,.12,.13,2*w+.2,p,3)}
    // La sablière court sur le mur bas, sauf devant les lucarnes.
    let z0=-D;for(const [,z,w] of [...T9,[s,D+auDela11(),0]]){const b=min(D,z-w);if(b-z0>.05)M.box(s*(W-.02),genou,(z0+b)/2,.16,.13,b-z0,p,3);z0=z+w}
    if(s>0)M.box(0,Y-.12,0,.20,.22,r.d,p,3)});M.build(h,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()
 }
 for(const z of fermes){const g=group(town);g.userData={ferme:z};r.hauts.push(g);g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),p=teinte(),y=max(entrait,genou+.2),x=W-(y-genou)/pente;M.at(r.x,0,r.z+z,0,()=>{
   M.box(0,y,0,2*x+.1,.24,.22,p,3);M.box(0,(y+Y)/2,0,.19,Y-y-.2,.19,p,3,{skip:'tu'});for(const s of [-1,1]){M.box(s*x/2,(y+Y)/2-.10,0,hypot(x,Y-y)*.99,.19,s>0?.19:.182,p,3,{rz:-s*atan2(Y-y,x)});if(Y-y>1.4)M.box(s*min(.86,x*.4),y+min(.86,(Y-y)*.38),0,.13,min(1.95,(Y-y)*.9),.13,p,3,{rz:-s*.72});M.box(s*(x-.32),y-.30,0,.12,.80,.12,p,3,{rz:s*.80})}M.ball(0,y-.15,0,.10,.09,.10,p,3,9)});M.build(g)};g.userData.charpente()}
}
const auDela11=()=>99 // plus loin que le bout de la pièce
// ---- Une salle ronde --------------------------------------------------------------------------------------------
// Les tours, le moulin et le phare ont huit pans au-dedans (r.octo) : chaque pan est un mur comme un autre, on y accroche ce que l'on veut.
const pan8de=w=>w*Math.tan(PI/8),huit11=['nord','ne','est','se','sud','so','ouest','no']
const dalleRonde11=g=>function(F){const W=this.w/2,q=pan8de(this.w)/2,L=[[q,-W],[W,-q],[W,q],[q,W],[-q,W],[-W,q],[-W,-q],[-q,-W]];L.forEach((A,i)=>{const B=L[(i+1)%8];F.face([[0,0,0],[A[0],0,A[1]],[B[0],0,B[1]]],[0,1,0],g||0)})}
// Un pan : plein, percé d'une fenêtre (fen) ou d'un passage (baie). bois : une ceinture en haut du mur et un poteau dans chaque angle.
const murRond11=(c,w,{fen=null,baie=null,bois=null,...o}={})=>{const L=pan8de(w);return {sansPoteaux:true,sansSabliere:true,nu:true,...(fen?{fenetres:[{u:0,y:1.80,w:.95,h:1.25,...fen}]}:{}),...(baie?{baies:[{u:0,w:1.15,h:2.25,pierre:true,...baie}],maconnerie:baie.pierre===false?null:F=>arc9(F,0,baie.w||1.15,baie.h||2.25)}:{}),bois(M,p,l){const h=this.haut11||3;M.box(0,h-.10+(c.length===2?.004:0),-.09,L+.05,.20,.24,p,3);for(const s of [-1,1])M.box(s*(L/2-.02),h/2-.1,-.05,.17,h-.2,.17,p,3,{skip:'tu'});bois?.(M,p,l)},...o}}
// Tous les pans d'une salle ; ce qui n'est pas dit reste plein.
const mursRonds11=(w,h,o)=>Object.fromEntries(huit11.map(c=>[c,Object.assign(murRond11(c,w,o[c]||{}),{haut11:h})]))
// Un plafond de planches sur huit solives en étoile. Il s'efface dès que l'œil passe au-dessus.
function plafondRond11(r,{h=r.h,trou=0}={}){
 const g=group(town),W=r.w/2+.06,q=pan8de(r.w)/2+.03;g.userData={plan:[0,-1,0,-(h-.06)]};(r.hauts??=[]).push(g);const F=new Parement();F.at(r.x,0,r.z,0,()=>{for(let i=0;i<8;i++){const a=i*PI/4,k=(x,z)=>[cos(a)*x+sin(a)*z,h+.04,-sin(a)*x+cos(a)*z];F.face([k(-q,W),k(q,W),k(0,0)],[0,-1,0],28,{k:[.92,.92,.66],t:[cos(a),0,-sin(a)]})}});F.build(g,{receive:false})
 const k=group(g);g.userData.charpente=()=>{k.traverse(o=>o.geometry?.dispose());k.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a;M.at(r.x,h,r.z,PI/8,()=>{for(let i=0;i<4;i++)M.box(0,-.07-(i%2)*.004,0,.16,.20,2*W/cos(PI/8)-.1,p,3,{ry:i*PI/4,skip:'tfb'});M.lathe(0,-.24,0,[[0,-.06],[.14,-.03],[.20,.06],[.20,.14]],p,3,8)});M.build(k,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()
}
// Un toit pointu à huit pans vu du dedans, comme celui de la tourelle (annexes.js). Y : départ ; faite : la pointe.
function toitRond11(r,{Y=r.h,faite=Y+2.8,couche=28}={}){
 const W=r.w/2,al=atan2(faite-Y,W),L=hypot(W,faite-Y),q=pan8de(r.w)/2;r.hauts??=[];for(let i=0;i<8;i++){const h=i*PI/4,g=group(town),n=[-sin(h)*sin(al),-cos(al),-cos(h)*sin(al)];r.hauts.push(g);g.userData={plan:[...n,n[1]*faite+.02]}
  g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),F=new Parement(),p=(decors9.bois[r.decor.bois]||decors9.bois.clair).a;F.at(r.x,0,r.z,h,()=>F.face([[-q,Y,W],[q,Y,W],[0,faite,0]],[0,-1,-1],couche,{k:[1.05,1.05,.7]}));M.at(r.x,0,r.z,h+PI/8,()=>{const R0=W/cos(PI/8);M.box(0,(Y+faite)/2-.10,R0/2,.13,.17,hypot(R0,faite-Y),p,3,{rx:atan2(faite-Y,R0)})});M.at(r.x,0,r.z,h,()=>{for(const v of [.22,.5])M.box(0,mix(Y,faite,v)-.07,W*(1-v),2*q*(1-v)+.04,.11,.11,p,3)});F.build(g);M.build(g)};g.userData.charpente()}
}
// Une galerie ouverte : garde-corps, banc et coussins, deux poteaux, et le grand air au-dessus.
const panOuvert11=(c,w,{bas=1.02,haut=2.42,H=2.7,banc=true}={})=>{const L=pan8de(w),e=L/2-.52,o={sansPoteaux:true,sansSabliere:true,soubassement:false,vides:c==='sud'?[]:[[-e,e,bas,haut]],maconnerie:c==='sud'?null:F=>{for(const s of [-1,1])F.face([[s*e,bas,0],[s*e,bas,.26],[s*e,haut,.26],[s*e,haut,0]],[-s,0,0],27);F.face([[-e,bas,0],[e,bas,0],[e,bas,.26],[-e,bas,.26]],[0,1,0],27,{k:1.1});F.face([[-e,haut,0],[e,haut,0],[e,haut,.26],[-e,haut,.26]],[0,-1,0],27,{k:.7})},
 bois:(M,p,l)=>M.at(0,c.length===2?.003:0,0,0,()=>{for(const s of [-1,1])M.box(s*(L/2-.02),H/2,-.05,.19,H,.19,p,3,{skip:'tu'});M.box(0,H-.08,-.09,L+.06,.20,.24,p,3);if(c==='sud')return;for(const s of [-1,1]){M.box(s*(e+.05),(bas+haut)/2,-.061,.10,haut-bas+.1,.12,p,3);M.box(s*(e-.20),haut-.18,-.04,.09,.62,.10,p,3,{rz:s*.78})}M.box(0,haut+.04,-.05,2*e+.2,.10,.14,p,3);M.box(0,bas-.03,-.13,2*e+.3,.07,.36,mixColor(p,0xffffff,.12),3);if(banc)M.at(0,0,-.30,0,()=>{M.box(0,.21,0,L-.24,.38,.42,l,11);M.box(0,.43,-.01,L-.12,.06,.50,mixColor(l,0xffffff,.10),3);const o=livery();for(const s of [-1,1])M.box(s*L*.2,.50,0,L*.36,.09,.42,(c.length+(s>0))%2?o.main:o.two,9,{soft:.33})})})};return o}
const bancsRonds11=(r,liste)=>{for(const c of liste){const m=murDe(r,c),L=m.len,x=m.x-m.nx*.32,z=m.z-m.nz*.32;for(const s of [-1,0,1])post(x+s*cos(m.ry)*L*.3,z-s*sin(m.ry)*L*.3,.36)}}
// ---- Une cheminée d'apparat --------------------------------------------------------------------------------------
// Pierre blanche, deux colonnes, un manteau sculpté et un tableau armorié au-dessus. Contre le mur nord, comme celle de la maison (foyer.js), dont elle reprend le feu.
function cheminee11(r,X,{pierre=0xefe2c8,or=0xe0a63c,haut=r.h}={}){
 const Z=r.d/2,zf=-.74;r.foyer={x:X,y:.13,z:Z-.46,nz:-1}
 works.push(()=>{const g=group(town),F=new Parement(),M=new Mason();g.userData.face=[0,1];r.walls.push(g);r.atre=g
  F.at(r.x+X,0,r.z+Z,0,()=>{F.pave(0,.05,-.70,2.9,.10,1.40,22,'flrt');F.face([[-.62,.10,-.16],[.62,.10,-.16],[.62,1.30,-.16],[-.62,1.30,-.16]],[0,0,-1],21,{z:[.30,.30,1,1]});for(const s of [-1,1])F.face([[s*.72,.10,zf],[s*.62,.10,-.16],[s*.62,1.30,-.16],[s*.72,1.30,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]});F.face([[-.72,.102,zf],[.72,.102,zf],[.62,.102,-.16],[-.62,.102,-.16]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-.72,1.30,zf],[.72,1.30,zf],[.62,1.30,-.16],[-.62,1.30,-.16]],[0,-1,0],20,{z:1,k:.4})
   F.at(0,.105,-.46,0,()=>M.at(r.x+X,.105,r.z+Z-.46,0,()=>lit9(F,M,.98)))})
  M.at(r.x+X,0,r.z+Z,0,()=>{const p=pierre,q=mixColor(p,0x8a6a44,.22)
   for(const s of [-1,1]){M.box(s*.94,.70,zf/2,.40,1.20,-zf,p,10,{skip:'b'});M.box(s*.96,.19,zf-.10,.42,.18,.36,q,10,{skip:'b'});M.lathe(s*.96,.28,zf-.12,[[.13,0],[.105,.06],[.095,.50],[.088,.86],[.12,.92],[.15,.98]],p,10,14);M.box(s*.96,1.31,zf-.10,.40,.10,.36,q,10,{skip:'b'})}
   M.box(0,1.47,zf/2-.06,2.44,.24,-zf+.20,p,10,{skip:'b'});M.box(0,1.63,zf/2-.10,2.66,.09,-zf+.34,q,10,{skip:'b'});for(let i=-5;i<=5;i++)M.box(i*.21,1.47,zf-.17,.11,.11,.03,i%2?p:q,10,{rz:PI/4,skip:'b'})
   // Le trumeau : un cadre doré, l'écu du chevalier entre deux palmes.
   const y0=1.68,h=haut-y0-.12;M.box(0,y0+h/2,-.20,2.02,h,.40,p,10,{skip:'btu'});for(const s of [-1,1])M.box(s*.93,y0+h/2,-.44,.20,h,.10,q,10,{skip:'btu'});M.box(0,haut-.17,-.26,2.30,.16,.56,q,10,{skip:'b'});const cy=y0+h*.48,ch=min(1.05,h*.70);for(const s of [-1,1]){M.box(s*.66,cy,-.43,.07,ch+.14,.06,or,0,{skip:'b'});M.box(0,cy+s*(ch/2+.035),-.43,1.38,.07,.06,or,0,{skip:'b'})}const o=livery();M.box(0,cy,-.405,1.26,ch,.02,mixColor(o.main,0x1a1420,.45),9,{skip:'b'});emblem(M,0,cy,-.425,ch*.74,o)
   for(const s of [-1,1]){M.strand([...Array(7)].map((_,i)=>{const v=i/6*2.5;return [s*(.16+.36*sin(v)),cy-.42*cos(v)*ch/1.05,-.43]}),()=>.012,or,0,5);for(let i=1;i<7;i++){const v=i/6*2.4;M.ball(s*(.18+.38*sin(v)),cy-.42*cos(v)*ch/1.05,-.44,.040,.024,.012,or,0,5,{rz:s*(v-1.2)})}}
   for(const s of [-1,1])M.at(s*.40,.10,-.88,0,()=>{for(const q9 of [-1,1])M.strand([[q9*.10,0,0],[q9*.085,.07,0],[0,.13,0]],()=>.014,brass,0,6);M.lathe(0,.12,0,[[.02,0],[.045,.05],[.018,.10],[.018,.26],[.05,.31],[.055,.36],[.02,.42],[0,.45]],brass,0,10);M.strand([[0,.13,0],[0,.15,.12],[0,.14,.50]],()=>.015,iron,0,6)})})
  F.build(g,{cast:false});M.build(g);if(!R.software)flammes9(g,r.x+X,.135,r.z+Z-.48,1.08,r.x*.01+X*.13);else{const s=flammesSimples(g,r.x+X,.2,r.z+Z-.46);(r.flames??=[]).push(s)}})
}
// ---- Dehors : des toits et des lucarnes légers ----------------------------------------------------------------
// Une façade regarde vers -z, comme partout. Ces formes disent la même chose que celles des maisons avec cinq fois moins de facettes : elles servent là où l'on ne peut rien ajouter sans retirer.
// Un pan de toiture : trois ou quatre coins, l'égout d'abord. La tuile court le long du premier bord et descend la pente.
function pan11(M,P,c,vers=[0,1,0],{couche=4,k=[.86,.86,1,1]}={}){
 const e=(p,q)=>[q[0]-p[0],q[1]-p[1],q[2]-p[2]],pro=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],u=e(P[0],P[1]),v=e(P[0],P.at(-1)),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],L=hypot(...u)||1,N=hypot(...n)||1,s=pro(n,vers)>0?1:-1,w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]].map(q=>q/N/L)
 M.color(c);const f=M.n;P.forEach((p,i)=>{const q=e(P[0],p);M.vert(...p,n[0]*s,n[1]*s,n[2]*s,pro(q,u)/L,-pro(q,w),couche,0,0,k[i]??1)});for(let i=1;i<P.length-1;i++)s>0?M.tri(f,f+i,f+i+1):M.tri(f,f+i+1,f+i);return M
}
// Deux pans sur un mur large de w : faîtage le long de z, coyau au bas de la pente, rives, faîtières, et le triangle du pignon si mur est donné.
function pignon11(M,w,d,h,c,{over=.22,front=.26,back=0,bois=oak,mur=null,couche=1,rive=.17,deux=false}={}){
 const X=w/2,W=X+over,z0=-d/2-front,z1=d/2+back,y1=-over*h/X*.62,xm=X*.62,ym=h*.40;for(const s of [-1,1]){const n=[s*h,X,0]
  pan11(M,[[s*W,y1,z0],[s*W,y1,z1],[s*xm,ym,z1],[s*xm,ym,z0]],c,n,{k:[.84,.84,.97,.97]});pan11(M,[[s*xm,ym,z0],[s*xm,ym,z1],[0,h,z1],[0,h,z0]],c,n,{k:[.97,.97,1,1]});pan11(M,[[s*W,y1-.05,z0],[s*W,y1-.05,-d/2+.02],[0,h-.06,-d/2+.02],[0,h-.06,z0]],0x4a3026,[-s*h,-X,0],{couche:3,k:[.8,.8,.7,.7]});pan11(M,[[s*W,y1-.05,-d/2],[s*W,y1-.05,z1],[s*(X-.02),-.02,z1],[s*(X-.02),-.02,-d/2]],0x4a3026,[0,-1,0],{couche:3,k:[.8,.8,.7,.7]})
  for(const [xa,ya,xb,yb] of [[W,y1,xm,ym],[xm,ym,0,h]])M.box(s*(xa+xb)/2,(ya+yb)/2-rive*.38,z0+.02,hypot(xa-xb,yb-ya)+.03,rive,.06,bois,3,{rz:s*-atan2(yb-ya,xa-xb),skip:'btu'})}
 M.cyl(0,h+.01,(z0+z1)/2,.105,.105,z1-z0,c,0,6,{rx:PI/2,open:true});if(mur!==null)for(const f of deux?[-1,1]:[-1])craft.face(M,[[-X,0,f*d/2],[X,0,f*d/2],[xm,ym-.02,f*d/2],[0,h-.03,f*d/2],[-xm,ym-.02,f*d/2]],[0,0,f],mur,couche,[.92,.92,1,1,1]);if(deux)for(const s of [-1,1])for(const [xa,ya,xb,yb] of [[W,y1,xm,ym],[xm,ym,0,h]])M.box(s*(xa+xb)/2,(ya+yb)/2-rive*.38,z1-.02,hypot(xa-xb,yb-ya)+.03,rive,.06,bois,3,{rz:s*-atan2(yb-ya,xa-xb),skip:'f'});return h
}
// Un toit de chaume, épais et rond : faîtage le long de z, bord en bourrelet, un rang de brins croisés au faîte. Même repère que pignon11.
function chaume11(M,w,d,h,{over=.55,front=.55,back=.45,ep=.34,c=0xc9a55e,n=5}={}){
 const X=w/2,W=X+over,z0=-d/2-front,z1=d/2+back,bas=-over*h/X*.70,P=[];for(let i=0;i<=n;i++){const v=i/n;P.push([W*(1-v),mix(bas,h,v)+.42*sin(PI*v)*min(1,h/4)])}
 for(const s of [-1,1]){
  for(let i=0;i<n;i++){const [a,b]=P[i],[e,f]=P[i+1],N=[s*(f-b),a-e,0];M.color(mixColor(c,0x7d6234,i%2?.10:.02));const g=M.n;for(const [x,y,z,k] of [[a,b,z0,.86],[a,b,z1,.86],[e,f,z1,1],[e,f,z0,1]])M.vert(s*x,y,z,...N,hypot(x-a,y-b)+i*1.7,z,8,0,0,i?1:k);s>0?(M.tri(g,g+2,g+1),M.tri(g,g+3,g+2)):(M.tri(g,g+1,g+2),M.tri(g,g+2,g+3))
   // La tranche, au pignon : on voit l'épaisseur de la paille.
   for(const [z,k] of [[z0,-1],[z1,1]])craft.face(M,[[s*a,b,z],[s*e,f,z],[s*e,f-ep*1.15,z],[s*a,b-ep,z]],[0,0,k],mixColor(c,0x6a4f2a,.30),8,[1,1,.74,.74]);const e0=ep*(i?1.15:1),e1=ep*1.15;craft.face(M,[[s*a,b-e0,z0],[s*a,b-e0,z1],[s*e,f-e1,z1],[s*e,f-e1,z0]],[-s*(f-b),e-a,0],0x7a5f34,3,[.72,.72,.6,.6])}
  M.lathe(s*(W-.02),bas-ep*.46,(z0+z1)/2,[[ep*.5,-(z1-z0)/2],[ep*.5,(z1-z0)/2]],mixColor(c,0x7d6234,.20),8,8,{rx:PI/2});craft.face(M,[[s*W,bas-ep,z0+.02],[s*W,bas-ep,z1-.02],[s*(X-.1),-.10,z1-.02],[s*(X-.1),-.10,z0+.02]],[0,-1,0],0x7a5f34,3,[.7,.7,.6,.6])}
 M.cyl(0,h+.02,(z0+z1)/2,.24,.24,z1-z0+.06,mixColor(c,0x7d6234,.30),8,8,{rx:PI/2});const m=Math.round((z1-z0)/.62);for(let i=0;i<m;i++)for(const s of [-1,1]){const z=z0+(i+.5)*(z1-z0)/m;M.strand([[s*.62,h-.34,z-.24*s],[s*.24,h+.10,z],[s*.02,h+.28,z+.05*s]],()=>.026,0x8a6a38,3,4)}
 return h
}
// Une lucarne : sa façade de bois et d'enduit, ses deux joues, son petit pignon.
const lucarne11=(M,x,y,z,w,r,{toit,mur=0xf6e6c8,bois=oak,h=1.1,fond=1.5,haut=.66,fen=[.56,.70],box=null,ry=0}={})=>M.at(x,y,z,ry,()=>{M.box(0,h/2,fond/2,w,h,fond,mur,1,{skip:'bt'});for(const s of [-1,1])M.box(s*(w/2-.06),h/2,-.02,.13,h,.08,bois,3,{skip:'t'});M.box(0,h-.05,-.025,w,.12,.09,bois,3,{skip:'b'});craft.window(M,0,h*.52,fen[0]*w,fen[1],r,{frame:bois,cols:2,rows:2,box});M.at(0,h,fond/2,0,()=>pignon11(M,w,fond,haut,toit,{bois,mur,front:.22,over:.18,rive:.13}))})
// ---- La vraie ville, telle qu'elle est ----------------------------------------------------------------------
// La maison regarde une copie de la ville taillée pour elle (panorama.js). Un bien, lui, peut être partout : par ses fenêtres c'est la ville même que l'on dessine,
// l'œil porté pour un instant là où la pièce se trouve vraiment. Rien à copier, rien à garder en mémoire ; seuls les quartiers que la fenêtre peut montrer sont dessinés.
if(!R.software&&layered){
 const A=alentour9,G=new T.Matrix4(),P=new T.Matrix4(),N=new T.Matrix4(),tampon=new T.Matrix4(),vue=new T.Matrix4(),plan=new T.Frustum(),etat=[],lieu=V(),gens=[]
 // Quelques passants, pour que la place vive : ils n'existent que vus d'une fenêtre, et ne bougent que lorsqu'on les regarde.
 const tours=[[[-3.4,59.8],[4.4,60.4],[8.6,64.4],[8.2,71],[2.6,74.6],[-5.6,72.6],[-8.4,66.4]],[[1.2,58.6],[-6.6,61.2],[-10.2,66.8],[-5.4,74.2],[5.4,74.4],[10.4,66.6],[6.2,60]],[[11.8,65.8],[5.6,62.2],[-.6,59.2],[-7.4,63.6],[-6.8,70.8],[1.4,75],[8,71.4]],[[-12.4,67.6],[-6.2,63.4],[2.2,60.6],[7,66],[4.2,73.2],[-4.8,72]]]
 function peupler(){
  if(gens.length||typeof voisins9!=='object')return;tours.forEach((L,i)=>{const M=new Mason();voisins9.passant(M,i);const m=new T.Mesh(M.geometry(),stoneWork);m.visible=false;m.castShadow=false;m.userData={q:'passants11',scenery:true};town.add(m);const l=L.map((p,k)=>{const q=L[(k+1)%L.length];return hypot(q[0]-p[0],q[1]-p[1])});gens.push({m,L,l,long:l.reduce((a,b)=>a+b,0),pas:.60+.08*i,dep:i*9.4})})
 }
 function marcher(){for(const q of gens){let s=(t*q.pas+q.dep*3)%q.long,k=0;while(s>q.l[k]){s-=q.l[k];k=(k+1)%q.L.length}const a=q.L[k],b=q.L[(k+1)%q.L.length],c=q.L[(k+2)%q.L.length],u=s/q.l[k],v=(p,o)=>atan2(p[0]-o[0],p[1]-o[1]),h=v(a,b)+angleDiff(v(b,c),v(a,b))*ease(clamp((s-q.l[k]+.8)/.8))*.5,p=t*q.pas*8.2+q.dep;q.m.position.set(mix(a[0],b[0],u),.035*abs(sin(p)),mix(a[1],b[1],u));q.m.rotation.set(0,h,.035*sin(p),'YXZ')}}
 listeners.push((nom,e)=>{if(nom==='room'&&A.lieux[e.k]?.vif)peupler()})
 // q : la place du bien dans la ville et les quartiers que l'on y voit ; F : le rectangle de chaque fenêtre à l'écran ; oeil : déjà posé derrière la vitre.
 A.vif=(q,F,oeil,groupe,dessine)=>{
  G.copy(groupe.matrix).invert();N.copy(town.matrixWorld);P.copy(N).multiply(G).multiply(N.clone().invert());oeil.matrixWorld.premultiply(P);oeil.matrix.copy(oeil.matrixWorld);oeil.matrixWorldInverse.copy(oeil.matrixWorld).invert();lieu.setFromMatrixPosition(oeil.matrixWorld);const ici11=toTown(lieu.x,lieu.z) // l'œil, là où il se trouve vraiment dans la ville
  const on=new Set(('sol passants11 '+q.vif).split(' ')),pv=pays.visible,cache=oeil.layers.mask;vue.multiplyMatrices(oeil.projectionMatrix,oeil.matrixWorldInverse).multiply(N);etat.length=0;marcher()
  for(const o of world.children)if(o!==land&&!o.isLight&&o.visible){etat.push(o,true);o.visible=false} // ni les râteliers ni les tonneaux de l'arène
  for(const o of town.children){etat.push(o,o.visible);const k=o.userData.part||o.userData.q;if(o===groupe)o.visible=false;else if(k)o.visible=on.has(k)&&!(o.userData.cache11&&o.userData.cache11===roomNow?.k&&!o.userData.sauf11?.(ici11.x,ici11.z))}
  // Ce qu'aucune fenêtre ne montre n'est pas dessiné.
  const vus=new Set();for(const [x0,y0,x1,y1] of F){const w=(x1-x0)/2,h=(y1-y0)/2;tampon.set(1/w,0,0,-(x0+x1)/2/w,0,1/h,0,-(y0+y1)/2/h,0,0,1,0,0,0,0,1);plan.setFromProjectionMatrix(P.multiplyMatrices(tampon,vue));for(const [o,B] of boites)if(o.visible&&!vus.has(o)&&plan.intersectsBox(B))vus.add(o)}
  for(const [o] of boites)if(o.visible&&!vus.has(o))o.visible=false
  pays.visible=true;oeil.layers.set(0);vista.position.set(lieu.x,0,lieu.z);if(skyDome)skyDome.position.set(lieu.x,0,lieu.z)
  try{dessine()}finally{for(let i=0;i<etat.length;i+=2)etat[i].visible=etat[i+1];pays.visible=pv;oeil.layers.mask=cache}
 }
}
//@@ facades.js
'use strict'
// Les façades de la ville. Le rez-de-chaussée reste celui de batisse.js ; ici l'on choisit ce qui monte au-dessus : pignon à redents ou à volutes, galerie de bois,
// colombier, oriel, loge ouverte, toit de tuiles vernissées… Chaque maison dit ainsi qui l'habite, et deux voisines ne se ressemblent plus.
// Une façade de plus : hauts11.nom=(M,h)=>{…}, puis haut:'nom' dans la liste des maisons (decor.js). h : largeur w, profondeur d, pied de l'étage y, étages n, hauteur H, teintes.
// Le nu de l'étage est en z=0, un quart de mètre en avant du rez-de-chaussée, comme avant : enseignes et auvents gardent leur place. Aucune n'est plus lourde que la maison qu'elle remplace.
const hauts11={}
function elever11(M,o,k){
 const out=.24,h={...k,o,w:k.w+out*.7,y:k.low,d:k.d+out,n:k.floors-1,H:(k.floors-1)*2.7};let q // même largeur d'étage que buildHouse : les flancs de faubourg.js s'y posent
 M.at(0,0,-out,0,()=>{q=hauts11[o.haut](M,h);if(o.enseigne){const [x,y]=o.enseigne===true?[0,4]:o.enseigne;M.box(x,y+.386,-.036,1.34,.13,.076,k.wood,3,{skip:'b'})}}); // la traverse où l'enseigne se visse, cachée derrière elle
return {W:h.w,out,eave:k.low+h.H,ridge:h.y+h.H+3,...q}
}
{const blond=0xeadcba,vitre=0x6f7d92
 // ---- Ce qui sert à toutes -------------------------------------------------------------------------------
 // L'assise de pierre qui porte l'étage, sur ses corbeaux.
 const assise=(M,w,y,c=0xdcc8a2)=>{M.box(0,y-.03,.13,w+.08,.18,.36,c,10,{skip:'b'});const n=Math.round(w/.72);for(let i=0;i<=n;i++)M.box(-w/2+.14+i*(w-.28)/n,y-.23,.14,.17,.24,.20,c,10,{skip:'bt'})}
 const bandeau=(M,w,y,c=blond,e=.13)=>M.box(0,y,-.035,w+.07,e,.11,c,10,{skip:'b'})
 const chaine=(M,w,y0,y1,c=blond)=>{const n=Math.round((y1-y0)/.45);for(const s of [-1,1])for(let j=0;j<n;j++)M.box(s*(w/2-.13+(j%2)*.045),y0+(y1-y0)*(j+.5)/n,-.02,.30+(j%2)*.14,(y1-y0)/n-.02,.10,c,10)} // elles débordent du coin : dos, lit et dessus se voient de la ruelle et d'en bas
 const corps=(M,h,c,l,o={})=>M.box(0,h.y+h.H/2,h.d/2,h.w,h.H,h.d,c,l,{skip:'t',fade:.97,...o}) // le dessous se voit : l'étage déborde de trois côtés
 const oculus=(M,x,y,R,c=blond,l=10)=>{M.cyl(x,y,-.05,R+.10,R+.10,.08,c,l,12,{rx:-PI/2,flat:true});M.cyl(x,y,-.075,R,R,.06,vitre,0,12,{rx:-PI/2,flat:true,glow:.86});M.box(x,y,-.112,.035,R*2,.02,oak,3,{skip:'btu'});M.box(x,y,-.112,R*2,.035,.02,oak,3,{skip:'blr'})}
 const ancre=(M,x,y)=>{M.box(x,y,-.03,.055,.46,.04,iron,0,{skip:'b'});for(const s of [-1,1])M.box(x,y,-.034-.004*s,.055,.36,.035,iron,0,{rz:s*PI/4,skip:'b'})}
 const epi=(M,x,y,z,c=brass)=>M.lathe(x,y,z,[[.05,-.10],[.10,.06],[.045,.16],[.07,.26],[0,.52]],c,0,7)
 // Un toit de tuiles derrière un pignon de pierre : de z0 à z1, h de haut, posé en Y.
 const derriere=(M,h,Y,z0,z1,F,o={})=>M.at(0,Y,(z0+z1)/2,0,()=>{const q=craft.roof(M,h.w-.10,z1-z0,F,h.tile,h.r,{over:.34,front:0,back:.3,n:4,trim:h.wood,...o});craft.gableWall(M,h.w-.10,F,q,(z1-z0)/2-.02,h.mur,h.grain??1,1)})
 const cheminee=(M,h,x,y,z,H=1.7)=>craft.chimney(M,x,y,z,H,h.r)
 // Les côtés que l'on voit de la rue, et le dos : jamais de mur aveugle.
 const cotes=(M,h,o={})=>{for(const s of h.o.cotes||[])M.at(s*(h.w/2+.005),0,h.d/2,-s*PI/2,()=>{for(let f=0;f<h.n;f++)for(const k of [-1,1])craft.window(M,k*h.d*.22,h.y+f*2.7+1.42,.74,1.2,h.r,{cols:2,rows:3,...o,box:!f&&k===s?h.flower:null})});if(h.o.dos)M.at(0,0,h.d+.005,PI,()=>{for(let f=0;f<h.n;f++)for(const k of [-1,1])craft.window(M,k*h.w*.23,h.y+f*2.7+1.42,.74,1.2,h.r,{cols:2,rows:3,...o})})}
 // Un pignon découpé dans la pierre : P est son bord droit, du bas vers le haut ; e, son épaisseur ; un chaperon suit tout le bord.
 const decoupe=(M,P,e,c,l,p)=>{for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[u,v]=P[i+1];if(v-b>.001)for(const [f,q] of [[0,-1],[1,1],[1,-1]])craft.face(M,[[-a,b,f*e],[a,b,f*e],[u,v,f*e],[-u,v,f*e]],[0,0,q],c,l);for(const s of [-1,1])M.box(s*(a+u)/2,(b+v)/2+.02,e/2-.03,hypot(u-a,v-b)+.08,.10,e+.14,p,10,{rz:atan2(v-b,s*(u-a))})}}
 // ---- Le pignon à redents ------------------------------------------------------------------------------------
 // Brique et pierre blonde, ou pierre seule : on monte au ciel par un escalier de géant.
 hauts11.gradins=(M,h)=>{const {w,d,y,n,H,r,o}=h,b=h.mur=o.mur??0xb5634a,l=h.grain=o.grain??7,p=o.pierre??blond,F=2.2+w*.33,m=o.marches??5,Y=y+H,W=w/2+.05,k=F/m
  assise(M,w,y,p);corps(M,h,b,l);chaine(M,w,y+.08,Y-.12,p)
  for(let f=0;f<n;f++){const v=y+f*2.7;if(f)bandeau(M,w,v+.02,p);for(const x of [-1,1]){craft.window(M,x*w*.235,v+1.44,w*.21,1.42,r,{stone:true,cols:2,rows:3,box:!f?h.flower:null});M.box(x*w*.235,v+2.40,-.05,.20,.26,.13,p,10,{skip:'b'})}if(!o.nu)for(const x of f||n<2?[-1,1]:[0])ancre(M,x*w*.42,v+2.36)}
  M.box(0,Y+.02,.18,w+.62,.26,.46,p,10,{skip:'b'})
  for(let i=0;i<m;i++){const A=W*(1-i/m)+.13,B=i<m-1?W*(1-(i+1)/m)+.13:.13,g=A-B;M.box(0,Y+k*(i+.5)+.08,.18,2*A,k,.36,b,l,{skip:'u'});for(const s of [-1,1])M.box(s*(A-g/2+.02),Y+k*(i+1)+.13,.18,g+.10,.10,.48,p,10)}
  M.box(0,Y+F+.34,.18,.30,.34,.40,p,10);epi(M,0,Y+F+.60,.18)
  craft.window(M,0,Y+k*1.25,w*.17,1.15,r,{stone:true,arch:true,rows:3});oculus(M,0,Y+k*3.05,.20,p);for(const s of [-1,1])if(m>4)ancre(M,s*w*.24,Y+k*.95)
  derriere(M,h,Y,.36,d,F*.88);cheminee(M,h,w*.22*(h.seed%2?1:-1),Y+F*.34,d*.62);cotes(M,h,{stone:true})
  if(o.palan){M.box(0,Y+k*2.32,-.42,.15,.17,1.1,oak,3);M.cyl(0,Y+k*2.32-.17,-.86,.09,.09,.07,iron,0,8,{rz:PI/2});M.cyl(0,Y+k*2.32-.85,-.86,.012,.012,1.3,0xc9a56b,0,4);M.box(0,Y+k*2.32-1.62,-.86,.40,.34,.40,0xb58a55,11)}
  if(o.ecus)o.ecus.forEach((c,i)=>{const L=o.ecus.length,x=(i<L/2?-1:1)*w*(.20+.125*(i<L/2?i:L-1-i)),y9=Y+k*.62,q=(s,z)=>[[-.21*s,.27*s],[.21*s,.27*s],[.21*s,-.04*s],[0,-.30*s],[-.21*s,-.04*s]].map(([a,e])=>[x+a,y9+e,z]);craft.face(M,q(1.36,-.02),[0,0,-1],p,10);craft.face(M,q(1.16,-.035),[0,0,-1],brass,0);craft.face(M,q(1,-.045),[0,0,-1],c,0);craft.face(M,[[x-.21,y9+.12,-.052],[x+.21,y9+.12,-.052],[x+.21,y9+.02,-.052],[x-.21,y9+.02,-.052]],[0,0,-1],0xf6ead0,0)})
  return {ridge:Y+F+.5}}
 // ---- Le pignon à volutes --------------------------------------------------------------------------------------
 // Un enduit clair, et deux vagues de pierre qui montent vers un fronton rond.
 hauts11.volutes=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=h.mur=o.mur??0xf6e6c4,p=o.pierre??0xf3e8cf,F=2.0+w*.33,Y=y+H,W=w/2+.06,P=[[W+.12,.10],[W+.12,.40]],vague=(x0,y0,x1,y1,k)=>{for(let i=0;i<=k;i++){const v=i/k*PI/2;P.push([x0-(x0-x1)*sin(v),y1-(y1-y0)*cos(v)])}}
  assise(M,w,y,p);corps(M,h,c,1);chaine(M,w,y+.08,Y-.10,p)
  for(let f=0;f<n;f++){const v=y+f*2.7;if(f)bandeau(M,w,v+.02,p);for(const x of [-1,0,1]){if(!x&&f===0&&o.enseigne)continue;craft.window(M,x*w*.27,v+1.42,w*.14,1.46,r,{stone:true,cols:2,rows:4,shutter:x?h.shutter:null,box:!f&&!x?h.flower:null})}}
  bandeau(M,w+.16,Y+.02,p,.20);vague(W,.40,W*.54,F*.50,4);P.push([W*.47,F*.50],[W*.47,F*.56]);vague(W*.47,F*.56,W*.27,F*.80,3);P.push([W*.31,F*.80],[W*.31,F*.86]);for(let i=1;i<=4;i++){const v=i/4*PI/2;P.push([W*.31*cos(v),F*.86+W*.31*sin(v)])}
  M.at(0,Y,0,0,()=>{decoupe(M,P,.34,c,1,p);for(const s of [-1,1]){M.cyl(s*(W-.10),.62,.12,.20,.20,.40,p,10,10,{rx:PI/2});M.cyl(s*W*.47,F*.50+.18,.12,.14,.14,.40,p,10,8,{rx:PI/2})}craft.window(M,0,F*.30,w*.19,1.12,r,{stone:true,arch:true,rows:3});oculus(M,0,F*.70,.19,p);epi(M,0,F*.86+W*.31+.12,.14)})
  derriere(M,h,Y,.34,d,F*.78);cheminee(M,h,w*.20*(h.seed%2?1:-1),Y+F*.30,d*.64);cotes(M,h,{stone:true,shutter:h.shutter})
  if(o.balcon){M.box(0,y+.22,-.36,1.7,.14,.78,p,10);for(const s of [-1,1])M.box(s*.6,y+.04,-.26,.16,.26,.5,p,10);for(let i=0;i<9;i++)M.box(-.76+i*.19,y+.68,-.70,.03,.80,.03,iron,0,{skip:'tu'});for(const s of [-1,1])for(const z of [-.5,-.25])M.box(s*.79,y+.68,z,.03,.80,.03,iron,0,{skip:'tu'});M.box(0,y+1.08,-.70,1.64,.05,.06,iron);for(const s of [-1,1])M.box(s*.79,y+1.08,-.36,.05,.05,.72,iron)}
  return {ridge:Y+F}}
 // ---- La maison de moellons, sous sa demi-croupe -------------------------------------------------------------------
 // Le toit rabat son bonnet sur le pignon. Pour qui travaille le feu : de la pierre, de l'ardoise, une cheminée large comme une porte.
 hauts11.croupe=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??0xc3b295,l=o.grain??2,F=1.7+w*.32,Y=y+H,W=w/2,e=W+.42,q=F/W,bas=-.42*q*.7,z0=-.42,z1=d+.25,hk=F*.52,xk=e*(1-(hk-bas)/(F-bas)),zr=z0+(F-hk)*.95,ardoise=o.tile??0x5d6d80
  assise(M,w,y);corps(M,h,c,l);chaine(M,w,y+.08,Y,limestone)
  for(let f=0;f<n;f++){const v=y+f*2.7;for(const x of [-1,1])craft.window(M,x*w*.245,v+1.46,w*.16,1.26,r,{stone:true,cols:2,rows:3,shutter:h.shutter,box:x===(h.seed%2?1:-1)&&!f?h.flower:null})}
  M.at(0,Y,0,0,()=>{for(const s of [-1,1]){pan11(M,[[s*e,bas,z0],[s*e,bas,z1],[0,F,z1],[0,F,zr],[s*xk,hk,z0]],ardoise,[s*F,e,0],{k:[.84,.84,1,1,.95]});craft.face(M,[[s*e,bas-.05,z0],[s*e,bas-.05,z1],[0,F-.08,z1],[0,F-.08,zr],[s*xk,hk-.06,z0]],[-s*F,-e,0],0x4a3026,3,[.8,.8,.6,.6,.7]);const L=hypot(e-xk,hk-bas);M.box(s*(e+xk)/2,(hk+bas)/2-.09,z0+.02,L+.05,.20,.07,h.wood,3,{rz:atan2(hk-bas,s*(xk-e))});M.box(s*(e-.02),bas-.05,(z0+z1)/2,.06,.12,z1-z0,h.wood,3)}
   pan11(M,[[-xk-.06,hk-.05,z0-.08],[xk+.06,hk-.05,z0-.08],[0,F,zr]],ardoise,[0,1,-1],{k:[.86,.86,1]});M.box(0,hk-.12,z0-.02,2*xk+.16,.15,.09,h.wood,3);M.cyl(0,F+.01,(zr+z1)/2,.11,.11,z1-zr,mixColor(ardoise,0x000000,.12),0,6,{rx:PI/2,open:true});for(const s of [-1,1])M.box(s*xk/2,(hk+F)/2,(z0+zr)/2-.02,.13,.10,hypot(xk,F-hk,zr-z0)+.05,mixColor(ardoise,0xffffff,.10),0,{ry:atan2(-s*xk,zr-z0),rx:-atan2(F-hk,hypot(xk,zr-z0))})
   const b=x=>max(0,(1-x/e)*(F-bas)+bas);craft.face(M,[[-W,0,0],[W,0,0],[W,b(W),0],[W*.60,min(hk,b(W*.60)),0],[-W*.60,min(hk,b(W*.60)),0],[-W,b(W),0]],[0,0,-1],c,l,[.9,.9,1,.8,.8,1]);craft.window(M,0,hk*.44,w*.17,.86,r,{stone:true,cols:2,rows:2});craft.face(M,[[-W,0,d],[W,0,d],[0,F-.1,d]],[0,0,1],c,l)
   // La grande cheminée, à deux mitrons et capuchon de fer.
   const s=o.cote??(h.seed%2?1:-1);M.box(s*w*.24,F*.62+.5,d*.52,1.0,3.3,.78,0xb8a78a,2,{skip:'u'});M.box(s*w*.24,F*.62+2.2,d*.52,1.22,.18,1.0,limestone,10);for(const f of [-1,1])M.lathe(s*w*.24+f*.24,F*.62+2.28,d*.52,[[.17,0],[.14,.34],[.18,.40]],0xb9603c,0,9);M.lathe(s*w*.24,F*.62+3.0,d*.52,[[0,0],[.62,0],[.02,.34]],iron,0,4,{from:PI/4});for(const f of [-1,1])for(const g of [-1,1])M.box(s*w*.24+f*.38,F*.62+2.64,d*.52+g*.32,.04,.74,.04,iron,0,{skip:'tu'});const v=M.point(s*w*.24,F*.62+2.7,d*.52);chimneys.push([v.x,v.y,v.z])})
  cotes(M,h,{stone:true});return {ridge:Y+F}}
 // ---- La galerie de bois --------------------------------------------------------------------------------------------
 // Le long de l'étage, un balcon couvert : on y étend le linge, on y arrose ses fleurs, on y regarde passer le monde.
 hauts11.galerie=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,g=.86,Y=y+H,clair=mixColor(b,0xffffff,.16),m=o.travees??4,F=1.35+d*.27
  M.box(0,y-.04,-g/2+.12,w+.12,.17,g+.26,b,3);for(let i=0;i<=m;i++){const x=-w/2+.10+i*(w-.20)/m;M.box(x,y-.22,-g/2+.14,.14,.20,g+.18,b,3,{skip:'b'});M.box(x,y-.52,-.02,.10,.86,.10,b,3,{rx:-.80,skip:'tu'})}
  corps(M,h,c,1,{dim:.62});for(let f=0;f<n;f++){const v=y+f*2.7,u=o.porte??(h.seed%2?1:-1);if(f)M.box(0,v,-g/2,w+.1,.14,g+.06,b,3)
   for(let i=0;i<=m;i++){const x=-w/2+.10+i*(w-.20)/m;M.box(x,v+1.32,-g+.07,.13,2.66,.13,b,3,{skip:'tu'});if(i<m){const X=(w-.20)/m;for(const s of [-1,1])M.box(x+(s<0?.17:X-.17),v+2.34,-g+.07,.085,.56,.10,b,3,{rz:s*.80,skip:'tu'})}}
   M.box(0,v+1.02,-g+.07,w+.02,.09,.17,clair,3);M.box(0,v+.20,-g+.07,w,.08,.10,b,3);const k=Math.round(w/.23);for(let i=0;i<k;i++)M.box(-w/2+(i+.5)*w/k,v+.60,-g+.08,.13,.76,.035,i%2?clair:b,3,{skip:'btu'});M.box(0,v+2.60,-g+.07,w+.10,.16,.17,b,3)
   for(const s of [-1,1])for(const q of [1.02,.20])M.box(s*(w/2-.05),v+q,-g/2,.08,.08,g,b,3)
   M.at(u*w*.27,v+.05,0,0,()=>{M.box(0,1.0,-.02,.86,2.0,.06,h.shutter??0x2f7391,11,{skip:'b'});for(const s of [-1,1])M.box(s*.47,1.03,-.04,.10,2.1,.12,b,3,{skip:'b'});M.box(0,2.08,-.04,1.04,.11,.12,b,3,{skip:'b'})});for(const x of [-.05,-.33])craft.window(M,u*w*x,v+1.42,.72,1.12,r,{frame:b,cols:2,rows:3})
   if(!f)for(const s of [-1,1])craft.flowers(M,s*w*.25,v+1.14,-g+.0,w*.26,r,h.flower??palette.fleur[0],palette.fleur[3])}
  M.at(0,Y,(d-g)/2,PI/2,()=>{const q=craft.roof(M,d+g,w,F,h.tile,r,{trim:b,front:.06,back:.06,over:.34,n:5});for(const s of [-1,1])craft.gableWall(M,d+g,F,q,s*(w/2-.02),c,1,s)})
  if(o.linge){const v=y+1.72,L=[0xf6ead0,0x8fb6d6,0xe9b0a0,0xf6ead0,0xd9c25a];M.box(0,v,-g-.10,w*.9,.014,.014,0xd8c9a4);for(let i=0;i<5;i++){const x=(i-2)*w*.17;M.sheet([[x-.20,v,-g-.10,0],[x+.20,v,-g-.10,0],[x+.19,v-.50-.10*(i%2),-g-.12,.05],[x-.19,v-.50-.10*(i%2),-g-.12,.05]],L[i],9)}}
  if(o.filet)o.filet(M,h,g);cheminee(M,h,w*.34*(h.seed%2?1:-1),Y+F*.62,d*.55,1.5);cotes(M,h,{frame:b});return {ridge:Y+F}}
 // ---- Le colombier --------------------------------------------------------------------------------------------------
 // Tout le haut du pignon est aux oiseaux : trois rangs de niches, leurs perchoirs, et quelques locataires.
 hauts11.colombier=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,F=2.1+w*.34,Y=y+H
  assise(M,w,y);corps(M,h,c,1);for(let f=0;f<n;f++){const v=y+f*2.7;for(const s of [-1,1]){M.box(s*(w/2-.09),v+1.35,-.035,.18,2.7,.09,b,3,{skip:'btu'});M.box(s*w*.40,v+.62,-.018,.10,1.15,.08,b,3,{rz:s*.42,skip:'btu'})}for(const q of [.08,2.62])M.box(0,v+q,-.04,w,.15,.10,b,3,{skip:'b'});for(const x of [-1,1])craft.window(M,x*w*(o.ecart??.19),v+1.46,w*.17,1.26,r,{frame:b,cols:2,rows:3,shutter:h.shutter,box:!f?h.flower:null})}
  M.at(0,Y,d/2,0,()=>{const q=craft.roof(M,w,d,F,h.tile,r,{trim:b,n:5,front:.5});craft.gableWall(M,w,F,q,-d/2+.02,c,1);craft.gableWall(M,w,F,q,d/2-.02,c,1,1)
   M.at(0,0,-d/2+.02,0,()=>{[[.52,5],[1.14,4],[1.76,2]].forEach(([v,k],j)=>{const L=k*.52+.24;M.box(0,v-.13,-.11,L,.05,.24,b,3,{skip:'b'});for(const s of [-1,1])M.box(s*(L/2-.12),v-.24,-.07,.06,.20,.12,b,3,{skip:'bt'});for(let i=0;i<k;i++){const x=(i-(k-1)/2)*.52,q=(R,z,c,l)=>craft.face(M,[[x+R,v-.10,z],[x-R,v-.10,z],[x-R,v+.17,z],[x-R*.7,v+.17+R*.72,z],[x,v+.17+R,z],[x+R*.7,v+.17+R*.72,z],[x+R,v+.17,z]],[0,0,-1],c,l);q(.185,-.03,blond,10);q(.112,-.045,0x2a1c1a,0)}})
    // Les pigeons : un corps, une tête, une queue ; blancs, gris, un roux.
    for(const [x,v,t,k] of [[-1.02,.42,.3,0],[.28,.42,-.5,1],[.80,1.04,.2,2],[-.50,1.04,2.6,0],[.10,1.66,-.2,1]])M.at(x,v,-.17,t,()=>{const e=[0xf8f4ea,0x9aa3b2,0xb98a64][k];M.ball(0,.09,0,.075,.075,.115,e,0,5);M.ball(0,.185,-.075,.045,.048,.05,e,0,4);M.box(0,.08,.14,.07,.03,.13,mixColor(e,0x444455,.35),0,{rx:.3});M.box(0,.18,-.13,.018,.018,.04,0xe0a030)})
    M.box(0,F*.80,-.34,.12,.14,.62,b,3);epi(M,0,F-.10,-.53)})
   cheminee(M,h,w*.24*(h.seed%2?1:-1),F*.46,d*.18)});cotes(M,h,{frame:b,shutter:h.shutter});return {ridge:Y+F}}
 // ---- L'atelier ------------------------------------------------------------------------------------------------------
 // Pour coudre, il faut du jour : tout l'étage est une verrière, au-dessus d'une frise peinte ; un demi-soleil de verre éclaire les combles.
 hauts11.atelier=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,F=1.9+w*.31,Y=y+H,m=o.travees??5,X=(w-.30)/m,t2=o.frise??[0x7a2a8c,0xd9a441]
  assise(M,w,y);corps(M,h,c,1);for(let f=0;f<n;f++){const v=y+f*2.7;for(const [q,e] of [[.09,.17],[.86,.12],[2.58,.20]])M.box(0,v+q,-.045,w+.02,e,.12,b,3,{skip:'b'});for(let i=0;i<=m;i++)M.box(-w/2+.15+i*X,v+1.35,-.05,i%m?.12:.20,2.66,.13,b,3,{skip:'btu'})
   for(let i=0;i<m;i++){const x=-w/2+.15+(i+.5)*X;craft.window(M,x,v+1.70,X-.30,1.40,r,{frame:b,cols:2,rows:4,sill:false});M.box(x,v+.47,-.02,X-.14,.66,.05,t2[i%2],0,{skip:'b'});M.box(x,v+.47,-.05,.26,.26,.02,t2[(i+1)%2],0,{rz:PI/4,skip:'b'});M.box(x,v+.47,-.06,.11,.11,.02,0xf6ead0,0,{rz:PI/4,skip:'b'})}}
  M.at(0,Y,d/2,0,()=>{const q=craft.roof(M,w,d,F,h.tile,r,{trim:b,n:5,front:.55,over:.5});craft.gableWall(M,w,F,q,-d/2+.02,c,1);craft.gableWall(M,w,F,q,d/2-.02,c,1,1)
   M.at(0,.30,-d/2+.02,0,()=>{const R=w*.215,P=[];for(let i=0;i<=8;i++){const v=-PI/2+PI*i/8;P.push([sin(v)*R,cos(v)*R,-.022])}M.sheet(P,vitre,0,{single:true,glow:.86});arc8(M,R-.01,.17,-.115,-.01,0,{n:9,tons:[b,mixColor(b,0xffffff,.07)],couche:3,clef:0,avance:0,jeu:0,joues:false});for(const v of [-.9,-.3,.3,.9])M.box(sin(v)*R/2,cos(v)*R/2,-.04,.04,R,.04,b,3,{rz:-v,skip:'btu'});M.box(0,-.03,-.09,2*R+.4,.10,.24,b,3,{skip:'b'})})
   for(const s of [-1,1])M.box(s*w*.36,F*.13,-d/2-.02,.10,F*.40,.08,b,3,{rz:s*.78,skip:'btu'});cheminee(M,h,w*.23*(h.seed%2?1:-1),F*.46,d*.18)})
  cotes(M,h,{frame:b});return {ridge:Y+F}}
 // ---- L'oriel --------------------------------------------------------------------------------------------------------
 // Une petite tour de fenêtres à trois pans, portée par un cul-de-lampe, qui monte d'étage en étage jusqu'à son chapeau.
 hauts11.oriel=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,p=o.pierre??blond,F=2.1+w*.32,Y=y+H,X=o.x??0,a=.60,e=.52,z=-e,top=Y+(X?-.36:n>1?-.30:.25),hc=X?.62:1,cul=o.cul??1,autres=X?[-Math.sign(X)*w*.12,-Math.sign(X)*w*.355]:[-w*.355,w*.355],t2=o.chapeau??0x4a6d94,A=hypot(.34,e),v9=atan2(e,.34)
  assise(M,w,y,p);corps(M,h,c,1);chaine(M,w,y+.08,Y,p)
  // Le corps de l'oriel : trois pans, ses allèges peintes, ses fenêtres.
  const q=[[a+.34,0],[a,z],[-a,z],[-a-.34,0]];for(let i=0;i<3;i++){const [x0,z0]=q[i],[x1,z1]=q[i+1];craft.face(M,[[X+x0,y+.22,z0],[X+x1,y+.22,z1],[X+x1,top,z1],[X+x0,top,z0]],[(i===1?0:i?-1:1),0,-1],p,10,[.9,.9,1,1])}
  const moulure=(Y9,e9=.12)=>{for(let i=0;i<3;i++){const [x0,z0]=q[i],[x1,z1]=q[i+1],L=hypot(x1-x0,z1-z0);M.at(X+(x0+x1)/2,0,(z0+z1)/2,i===1?0:i?atan2(z1-z0,x0-x1):atan2(z1-z0,x0-x1),()=>M.box(0,Y9,-.025,L+.05,e9,.09,p,10,{skip:'b'}))}}
  M.lathe(X,y+.22,-.02,[[.08,-.98*cul],[.22,-.90*cul],[.52,-.46*cul],[.86,-.10],[.98,-.04],[.98,.05]],p,10,12,{sz:.58});for(let f=0;f<n;f++){const v=y+f*2.7+(f?0:.10)
   M.at(X,0,z-.005,0,()=>{craft.window(M,0,v+1.56,.84,1.42,r,{frame:oak,cols:2,rows:4,sill:false});M.box(0,v+.50,-.02,.92,.46,.05,h.shutter??0x2f7391,0,{skip:'b'});M.box(0,v+.50,-.05,.24,.24,.02,brass,0,{rz:PI/4,skip:'b'})});for(const s of [-1,1])M.at(X+s*(a+.17),0,z/2-.004,-s*(PI/2-(PI/2-v9)),()=>craft.window(M,0,v+1.56,A*.56,1.42,r,{frame:oak,cols:1,rows:4,sill:false}))
   moulure(v+.26);moulure(min(v+2.42,top-.07))
   for(const x of autres)craft.window(M,x,v+1.36,w*.13,1.22,r,{stone:true,cols:2,rows:3,box:!f?h.flower:null})}
  M.lathe(X,top,-.02,[[1.16,-.05],[.98,.14],[.60,.62*hc],[.26,1.16*hc],[.04,1.62*hc]],t2,4,12,{sz:.62});if(!X)epi(M,X,top+1.62,-.02)
  M.at(0,Y,d/2,0,()=>{const g=craft.roof(M,w,d,F,h.tile,r,{trim:h.wood,n:5,front:.30});craft.gableWall(M,w,F,g,-d/2+.02,c,1);craft.gableWall(M,w,F,g,d/2-.02,c,1,1);M.at(0,0,-d/2+.02,0,()=>{if(X)craft.window(M,-Math.sign(X)*w*.09,F*.27,w*.15,1.0,r,{stone:true,cols:2,rows:3});else for(const s of [-1,1])craft.window(M,s*w*.17+(n>1?0:s*.35),F*.22,w*.12,.78,r,{stone:true,cols:2,rows:2});oculus(M,0,F*(X?.64:.60),X?.15:.18,p)});cheminee(M,h,w*.24*(h.seed%2?1:-1),F*.46,d*.18)})
  cotes(M,h,{stone:true,shutter:h.shutter});return {ridge:Y+F}}
 // ---- Le toit vernissé ------------------------------------------------------------------------------------------------
 // De la pierre toute simple, et au-dessus un toit de fête : des losanges de tuiles émaillées, or, vert, rouge et brun.
 hauts11.vernisse=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??0xeedcb8,p=o.pierre??blond,Y=y+H,F=2.5+d*.24,T4=o.email??[0xd8a23c,0x3c7a58,0xa8402c,0x43302e],b=h.wood,over=.40,W=w/2+.34,nx=o.cols??24,ny=12,Yt=t=>F*(1-t)*(1-.30*t)-(F*(1-(d/2)/(d/2+over))*(1-.30*(d/2)/(d/2+over))-.07),Z=t=>d/2-(d/2+over)*t
  assise(M,w,y,p);corps(M,h,c,10);chaine(M,w,y+.08,Y,p);for(let f=0;f<n;f++){const v=y+f*2.7;if(f)bandeau(M,w,v,p);for(const x of [-1,0,1])craft.window(M,x*w*.31,v+1.42,w*.16,1.46,r,{stone:true,cols:2,rows:4,shutter:x?null:h.shutter,box:x&&!f?h.flower:null})}
  M.box(0,Y-.20,.08,w+.20,.20,.40,p,10,{skip:'b'});for(let i=0;i<9;i++)M.box((i-4)*w/9,Y-.37,.0,.16,.16,.18,p,10,{skip:'b'})
  M.at(0,Y,0,0,()=>{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const t0=1-j/ny,t1=1-(j+1)/ny,x0=-W+2*W*i/nx,x1=-W+2*W*(i+1)/nx,k=abs(i%6-3)+abs(j%6-3),g=k===3?0:k===0||k===6?3:k<3?2:1;pan11(M,[[x0,Yt(t0),Z(t0)],[x1,Yt(t0),Z(t0)],[x1,Yt(t1),Z(t1)],[x0,Yt(t1),Z(t1)]],T4[g],[0,1,-.5],{k:[.95,.95,1,1]})}
   const e=Yt(1),z0=Z(1),zb=d+over;for(const [t0,t1] of [[1,.5],[.5,0]])pan11(M,[[-W,Yt(t0),d-Z(t0)],[W,Yt(t0),d-Z(t0)],[W,Yt(t1),d-Z(t1)],[-W,Yt(t1),d-Z(t1)]],T4[2],[0,1,.5]);craft.face(M,[[-W,e-.05,z0],[W,e-.05,z0],[W,.0,0],[-W,.0,0]],[0,-1,0],0x4a3026,3,[.8,.8,.6,.6]);M.box(0,e-.04,z0,2*W,.10,.10,T4[3],0);M.box(0,e-.04,zb,2*W,.10,.10,T4[3],0)
   for(const s of [-1,1]){for(let j=0;j<4;j++)for(const g of [0,1]){const a=1-j/4,u=1-(j+1)/4,za=g?d-Z(a):Z(a),zu=g?d-Z(u):Z(u);M.box(s*W,(Yt(a)+Yt(u))/2-.06,(za+zu)/2,.09,.22,hypot(zu-za,Yt(u)-Yt(a))+.04,b,3,{rx:-atan2(Yt(u)-Yt(a),zu-za)})}{const X=s*w/2,m=Yt(.5)-.08;craft.face(M,[[X,-.05,.02],[X,-.05,d-.02],[X,m,d-Z(.5)],[X,m,Z(.5)]],[s,0,0],c,10);craft.face(M,[[X,m,Z(.5)],[X,m,d-Z(.5)],[X,Yt(0)-.12,d/2]],[s,0,0],c,10)};epi(M,s*(W-.1),Yt(0)+.05,d/2)}
   M.cyl(0,Yt(0)+.02,d/2,.12,.12,2*W,T4[3],0,7,{rz:PI/2,open:true});for(let i=0;i<9;i++)M.ball((i-4)*2*W/9.4,Yt(0)+.17,d/2,.055,.075,.055,T4[0],0,6)
   if(o.lucarne!==false){const t=.62;lucarne11(M,0,Yt(t)-.10,Z(t)-.42,1.25,r,{toit:T4[3],mur:c,bois:b,h:1.15,fond:1.5,haut:.80,box:h.flower})}})
  for(const s of [-1,1])cheminee(M,h,s*w*.37,Y+F*.52,d*.60,1.35);cotes(M,h,{stone:true});return {ridge:Y+F}}
 // ---- La loge ouverte ---------------------------------------------------------------------------------------------------
 // Sous le grand toit, le pignon s'ouvre : un balcon à l'abri, ses arcs de bois, ses fleurs, une chaise au soleil.
 hauts11.loge=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,clair=mixColor(b,0xffffff,.18),F=2.3+w*.34,Y=y+H,g=1.15
  M.box(0,y-.03,.13,w+.10,.19,.36,b,3);for(let i=0;i<=5;i++)M.box(-w/2+.12+i*(w-.24)/5,y-.26,.10,.13,.30,.24,b,3,{skip:'t'})
  corps(M,h,c,1);for(let f=0;f<n;f++){const v=y+f*2.7;M.at(0,0,0,0,()=>craft.frames(M,w,v,2.68,r,{wood:b,shutter:h.shutter,flower:null,style:h.seed}))}
  M.at(0,Y,(d-.1)/2,0,()=>{const D=d+.1,q=craft.roof(M,w,D,F,h.tile,r,{trim:b,n:5,front:.55}),z=-D/2,at=x=>q.at(x/q.W)-.12;craft.gableWall(M,w,F,q,z+g+.1,mixColor(c,0x8a6a4a,.22),1);craft.gableWall(M,w,F,q,D/2-.02,c,1,1);M.box(0,.03,z+g/2,w,.10,g+.1,clair,11,{skip:'u'})
   M.at(0,0,z+.10,0,()=>{const x1=w*.20,x2=w*.385;M.box(0,.05,-.02,w+.02,.18,.16,b,3);for(const s of [-1,1]){M.box(s*x1,at(x1)/2,0,.15,at(x1),.15,b,3,{skip:'tu'});M.box(s*x2,at(x2)/2,0,.13,at(x2),.14,b,3,{skip:'tu'})}
    const A=1.72,arc=(a,e,H9)=>{for(let i=0;i<5;i++){const v0=-PI/2+PI*i/5,v1=-PI/2+PI*(i+1)/5,m=(a+e)/2,R=(e-a)/2,X=(sin(v0)+sin(v1))/2*R+m,V=H9+(cos(v0)+cos(v1))/2*R*.8;M.box(X,V,0,.10,hypot((sin(v1)-sin(v0))*R,(cos(v1)-cos(v0))*R*.8)+.04,.12,b,3,{rz:-atan2((sin(v1)-sin(v0))*R,(cos(v1)-cos(v0))*R*.8),skip:'tu'})}};arc(-x1+.07,x1-.07,A)
    const yT=A+w*.20;let lx=w/2;while(lx>.2&&at(lx)<yT+.10)lx-=.03;M.box(0,yT,0,2*lx,.15,.15,b,3);craft.face(M,[[-lx,yT+.04,.02],[lx,yT+.04,.02],[0,q.at(0)-.14,.02]],[0,0,-1],clair,11,[.86,.86,1]);M.box(0,(yT+q.at(0))/2,-.02,.12,q.at(0)-yT-.1,.08,b,3,{skip:'btu'})
    M.box(0,.98,-.03,w*.80,.09,.18,clair,3);const k=Math.round(w*.77/.22);for(let i=0;i<k;i++)M.box(-w*.385+(i+.5)*w*.77/k,.56,-.03,.13,.80,.035,i%2?b:clair,3,{skip:'btu'});for(const s of [-1,1])craft.flowers(M,s*w*.27,1.08,-.14,w*.20,r,h.flower??palette.fleur[2],palette.fleur[3])})
   M.at(0,.08,z+g+.08,0,()=>{M.box(-.10,.95,-.02,.80,1.86,.06,h.shutter??0x3f7d5a,11,{skip:'b'});for(const s of [-1,1])M.box(-.10+s*.45,.98,-.04,.10,1.96,.12,b,3,{skip:'b'});M.box(-.10,1.96,-.04,1.0,.11,.12,b,3,{skip:'b'});if(!R.software){M.at(.86,0,-.42,.5,()=>{M.box(0,.40,0,.40,.05,.38,clair,3);M.box(0,.72,.18,.40,.56,.05,clair,3);for(const a of [-1,1])for(const e of [-1,1])M.box(a*.16,.19,e*.15,.045,.38,.045,b,3,{skip:'tu'})})}})
   cheminee(M,h,w*.24*(h.seed%2?1:-1),F*.46,d*.20)});cotes(M,h,{frame:b,shutter:h.shutter});return {ridge:Y+F}}
 // ---- La maison de planches ------------------------------------------------------------------------------------------------
 // Celle des gens de mer : un bardage peint, des liserés blancs, un toit qui descend plus bas d'un côté que de l'autre.
 hauts11.planches=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??0x4f86a6,b=o.lisere??0xf6efdd,Y=y+H,F=2.0+w*.30,s=o.cote??(h.seed%2?1:-1),xf=-s*w*.16,W=w/2,z0=-.38,z1=d+.25,pas=.34,fil={frame:b,cols:2,rows:3}
  M.box(0,y-.03,.13,w+.10,.19,.36,h.wood,3);for(let i=0;i<=4;i++)M.box(-w/2+.14+i*(w-.28)/4,y-.26,.10,.13,.30,.24,h.wood,3,{skip:'t'});corps(M,h,c,11);const m=Math.round(w/pas);for(let i=1;i<m;i++)M.box(-W+i*w/m,y+H/2,-.018,.045,H,.035,mixColor(c,0xffffff,.13),3,{skip:'btu'});for(const q of [-1,1])M.box(q*(W-.05),y+H/2,-.03,.16,H,.08,b,3,{skip:'t'});for(let f=0;f<=n;f++)M.box(0,y+f*2.7+(f?-.03:.10),-.035,w+.04,.14,.09,b,3,{skip:'b'})
  for(let f=0;f<n;f++){const v=y+f*2.7;for(const x of [-1,1])craft.window(M,x*w*.25,v+1.42,w*.17,1.2,r,{...fil,shutter:h.shutter,box:!f&&x===-s?h.flower:null})}
  // Le toit : faîtage décalé, une pente courte et raide, une longue qui couvre l'appentis.
  M.at(0,Y,0,0,()=>{const P=[[-W,0],[xf,F],[W,0]],pente=(a,e)=>{const [x0,y0]=P[a],[x1,y1]=P[e],k=.40/hypot(x1-x0,y1-y0),bx=x0-(x1-x0)*k,by=y0-(y1-y0)*k,v=[y0-y1>0?1:(x0<x1?-(y1-y0):(y1-y0)),abs(x1-x0),0],u=[(x0<x1?-1:1)*(y1-y0),abs(x1-x0),0];pan11(M,[[bx,by,z0],[bx,by,z1],[x1,y1,z1],[x1,y1,z0]],h.tile,u,{k:[.86,.86,1,1]});craft.face(M,[[bx,by-.06,z0],[bx,by-.06,z1],[x1,y1-.08,z1],[x1,y1-.08,z0]],u.map(q=>-q),0x4a3026,3,[.8,.8,.6,.6]);for(const z of [z0+.01,z1-.01])M.box((bx+x1)/2,(by+y1)/2-.08,z,hypot(x1-bx,y1-by)+.05,.20,.07,b,3,{rz:atan2(y1-by,x1-bx)});M.box(bx,by-.05,(z0+z1)/2,.07,.11,z1-z0,b,3)};pente(0,1);pente(2,1)
   M.cyl(xf,F+.02,(z0+z1)/2,.11,.11,z1-z0,h.tile,0,6,{rx:PI/2,open:true});for(const [z,f] of [[0,-1],[d,1]])craft.face(M,[[-W,0,z],[W,0,z],[xf,F-.05,z]],[0,0,f],c,11,[.92,.92,1]);craft.window(M,xf,F*.34,w*.17,.86,r,{...fil,rows:2});for(let i=1;i<m;i++){const x=-W+i*w/m,q=x<xf?F*(x+W)/(xf+W):F*(W-x)/(W-xf);if(q>.3&&abs(x-xf)>w*.12)M.box(x,q/2-.05,-.018,.045,q-.12,.035,mixColor(c,0xffffff,.13),3,{skip:'btu'})}
   // Le poisson du faîte tourne avec le vent, ou presque.
   M.cyl(xf,F+.42,z0+.2,.016,.016,.8,iron,0,5);M.at(xf,F+.80,z0+.2,.5,()=>{M.ball(0,0,0,.26,.10,.03,brass,0,8);M.sheet([[-.22,0,0],[-.42,.13,0],[-.37,0,0],[-.42,-.13,0]],brass,0);M.box(.0,.11,0,.14,.06,.02,brass,0,{rz:.3})});cheminee(M,h,s*w*.16,F*.42,d*.5,1.6)})
  cotes(M,h,fil);return {ridge:Y+F}}
}
//@@ cadastre.js
'use strict'
// Le cadastre. L'acte que l'on signe et que l'on scelle, le Livre des biens chez Aubin et chez soi, et la petite fête quand la bannière monte à la façade.
// Rien ici ne se paie autrement qu'en pièces du jeu, gagnées en duel ou en ville.
const enLettres11=n=>{
 const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'],D=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt']
 const cent=(n,fin)=>{if(n<20)return U[n];if(n<100){const d=floor(n/10),u=n%10,dix=d===7||d===9;if(dix)return D[d]+(d===7&&u===1?' et ':'-')+U[10+u];return D[d]+(u?u===1&&d<8?' et un':'-'+U[u]:d===8&&fin?'s':'')}const c=floor(n/100),q=n%100;return (c>1?U[c]+' ':'')+'cent'+(q?' '+cent(q,fin):c>1&&fin?'s':'')}
 if(n<1000)return cent(n,true);const m=floor(n/1000),q=n%1000;return (m>1?cent(m,false)+' ':'')+'mille'+(q?' '+cent(q,true):'')
}
{
 const B=biens,dom=()=>typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'&&!R.software
 // ---- Le sceau ---------------------------------------------------------------------------------------------
 // Une goutte de cire rouge, et l'emblème porté qui s'y imprime en creux.
 function sceau11(c,appuie){
  const g=c.getContext('2d'),S=c.width,r=dice(61),m=S/2;if(!g)return;g.clearRect(0,0,S,S);const bord=k=>{g.beginPath();for(let i=0;i<=60;i++){const v=i*tau/60,q=S*k*(1+.035*sin(v*3+1)+.045*sin(v*5+.4)+.02*sin(v*9));g.lineTo(m+q*sin(v),m+q*cos(v))}g.closePath()}
  g.save();g.shadowColor='#0009';g.shadowBlur=S*.05;g.shadowOffsetY=S*.025;bord(.43);const q=g.createRadialGradient(m*.72,m*.62,S*.04,m,m,S*.48);q.addColorStop(0,'#e2473a');q.addColorStop(.45,'#b3201a');q.addColorStop(1,'#6d0d0c');g.fillStyle=q;g.fill();g.restore()
  if(!appuie){g.save();bord(.43);g.clip();g.globalAlpha=.5;g.fillStyle='#ffb9a8';g.beginPath();g.ellipse(m*.72,m*.60,S*.10,S*.05,-.6,0,7);g.fill();g.restore();return}
  g.beginPath();g.arc(m,m,S*.315,0,7);const f=g.createRadialGradient(m*1.25,m*1.3,S*.05,m,m,S*.33);f.addColorStop(0,'#c22a22');f.addColorStop(1,'#8b1310');g.fillStyle=f;g.fill();g.lineWidth=S*.018;g.strokeStyle='#5b0a09';g.stroke();g.lineWidth=S*.010;g.strokeStyle='#ee6a58';g.beginPath();g.arc(m,m,S*.335,.3,3.4);g.stroke()
  for(let i=0;i<36;i++){const v=i*tau/36;g.fillStyle=i%2?'#7a110f':'#d9402f';g.beginPath();g.arc(m+S*.285*sin(v),m+S*.285*cos(v),S*.010,0,7);g.fill()}
  const art=(blasons[book.worn]||blasons.croix).art,n=art.length,w=max(...art.map(l=>l.length)),p=S*.40/max(n,w);for(const [dx,dy,c2] of [[1,1.1,'#4f0807'],[-.7,-.8,'#f58a75'],[0,0,'#c7302a']]){g.fillStyle=c2;art.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='#')return;g.beginPath();g.roundRect?.(m+(i-w/2)*p+dx*S*.006,m+(j-n/2)*p+dy*S*.006,p*1.04,p*1.04,p*.28);g.fill()}))}
 }
 const clef11='<svg viewBox="0 0 150 52" aria-hidden="true"><defs><linearGradient id="or11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#d79a34"/><stop offset="1" stop-color="#8a5310"/></linearGradient></defs><g fill="none" stroke="#5a3410" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><circle cx="27" cy="26" r="15"/><path d="M43 26H136M116 26V41M130 26V44"/></g><g fill="none" stroke="url(#or11)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="27" cy="26" r="15"/><path d="M43 26H136M116 26V41M130 26V44"/></g></svg>'
 // ---- L'acte -------------------------------------------------------------------------------------------------
 // Trois gestes : signer, presser le sceau, prendre la clef. Le bien n'est à toi, et les pièces ne partent, qu'au moment où le sceau touche la cire.
 let acte=null
 B.proposer=id=>{
  const b=B.liste[id];if(!b||B.aToi(id)||acte)return false;const manque=b.prix-purse.coins
  if(!dom()){speak('Aubin, tabellion',b.dit+'\n'+(manque>0?'Il te manque '+manque+' pièce'+(manque>1?'s':'')+'.':b.nom+' : '+b.prix+' pièces.'),manque>0?[['Je reviendrai',hush]]:[['Signer · '+b.prix+' pièces',()=>{hush();if(B.acheter(id)){coinSound();cheer(.6)}}],['Plus tard',hush]]);return true}
  hush();closeSheet();clearInput();const o=make('div',''),f=make('div','feuille11'),T9=make('h2','','Acte de vente'),p=make('p','corps11'),sig=make('div','signature11'),nom=make('span','',knightName(purse.name)),cire=make('div','cire11'),c=document.createElement('canvas'),clef=make('div','clef11'),row=make('div','row11'),note=make('p','motacte11'),deja=document.activeElement
  o.id='acte11';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Acte de vente : '+b.nom);c.width=c.height=220;sceau11(c,false);cire.append(c);clef.innerHTML=clef11;sig.append(make('small','','Signé'),nom)
  const fort=s=>make('strong','',s);p.append('Moi, Aubin, tabellion de Heaumebourg, je cède à ',fort(knightName(purse.name)),' ',fort(b.nom.replace(/^La /,'la ').replace(/^Le /,'le ').replace(/^L’/,'l’')),', ',(b.lieu[0].toLowerCase()+b.lieu.slice(1))+', ','avec ses murs, son toit et ce qui s’y trouve, contre ',fort(enLettres11(b.prix)+' pièces'),'.')
  const fermer=()=>{if(!acte)return;acte=null;document.removeEventListener('keydown',touche,true);o.classList.remove('la');setTimeout(()=>o.remove(),260);if(pastime?.kind==='acte')pastime=null;hudKey='';deja?.focus?.({preventScroll:true})}
  const touche=e=>{if(e.key==='Escape'&&acte?.etape<2){e.preventDefault();e.stopImmediatePropagation();fermer()}},pose=(...L)=>{row.replaceChildren(...L);L[0]?.focus?.({preventScroll:true})}
  const premier=()=>{note.textContent=manque>0?'Il te manque '+manque+' pièce'+(manque>1?'s':'')+' : un duel, une pêche ou un service, et l’acte t’attendra.':'Ta bourse : '+purse.coins+' pièces.';pose(...manque>0?[button('Je reviendrai',fermer,'gold')]:[button('Signer',signer,'gold'),button('Plus tard',fermer)])}
  const signer=()=>{acte.etape=1;o.classList.add('signe');foley(2300,1500,.5,.05);later(()=>foley(2600,1300,.4,.05),420);later(()=>{if(!acte)return;o.classList.add('coule');foley(420,180,.22,.10);note.textContent='La cire est chaude.';pose(button('Presser le sceau',sceller,'gold'),button('Plus tard',fermer))},1150)}
  const sceller=()=>{if(!acte||acte.etape>1)return;if(!B.acheter(id)){fermer();return}acte.etape=2;row.replaceChildren();o.classList.add('presse');later(()=>{sceau11(c,true);tone(130,82,.16,'sine',.22);foley(300,90,.18,.30);navigator.vibrate?.(18)},190);later(()=>{o.classList.add('scelle');coinSound();note.textContent=b.nom+' est à toi. Voici ta clef.';foley(2600,1900,.22,.10);later(()=>foley(3100,2300,.16,.08),140);pose(button('Prendre la clef',()=>{fermer();feter(b)},'gold'))},720)}
  {const bas=make('div','seing11');bas.append(sig,cire);f.append(T9,p,bas,clef,note,row)}o.append(f);document.body.append(o);acte={etape:0,id};document.addEventListener('keydown',touche,true);pastime={kind:'acte',label:'',shot:null,step(){},key(k){if(k==='leave'&&acte?.etape<2)fermer()},end(){fermer()}};hudKey='';foley(1500,700,.20,.10);void o.offsetWidth;o.classList.add('la');premier();return true
 }
 const later=(fn,ms)=>typeof setTimeout==='function'&&setTimeout(fn,ms)
 // ---- La bannière monte ----------------------------------------------------------------------------------------
 // On se retrouve devant sa porte, la vue sur la façade ; la toile se hisse, les trompettes d'Aubin saluent. Un appui, et l'on reprend la main.
 function feter(b){
  B.liste[b.id].monte=0;const F=b.F,fin=()=>{hisser11(b,1);if(pastime?.kind==='banniere')pastime=null;hudKey=''};if(!vraiJeu||!roam.active){fin();return}
  veil(()=>{const v=veil;veil=f=>f();try{if(roomNow)leaveRoom(true)}finally{veil=v}
   const c=b.cadre||{},p=b.at(c.u||0,F.bord8-(c.recul||2.6)),w=toWorld(p.x,p.z),h=gateAngle+F.ry+PI;passe=null;if(c.recul!==0){a.x=w.x;a.z=w.z;here={x:p.x,z:p.z}}a.h=h;yaw=h+(c.biais??.32);affiche11(b);hisser11(b,0);let T9=0,note=0
   const air=[[.55,523],[.75,659],[.95,784],[1.35,784],[1.55,880],[1.95,1046]];pastime={kind:'banniere',label:'',shot:{yaw:h+(c.biais??.32),zoom:c.zoom||8.6,pitch:c.pitch??-.02,k:9,y:c.y??1.9},key(){if(T9>1)fin()},end:fin,step(d){
    T9+=d;a.h+=angleDiff(h,a.h)*min(1,d*6);hisser11(b,clamp((T9-.5)/2.3));while(note<air.length&&T9>air[note][0]){tone(air[note][1],air[note][1],.17,'triangle',.10);tone(air[note][1]*.5,air[note][1]*.5,.17,'sawtooth',.025);note++}if(note===air.length&&!this.dit){this.dit=true;a.cheerful=3.2;cheer(.9);say(b.nom+' est à toi',3)}if(T9>4.6)fin()}}})
 }
 B.feter=feter
 // Sur le plan de la ville : une maison d'or pour les tiens, une maison blanche pour ceux qui se vendent.
 {const plan=chart;chart=()=>{const q=plan();for(const b of Object.values(B.liste)){const x=b.F.X+58,y=104-b.F.Z,m=B.aToi(b.id);q.s.append(svg('path',{d:`M${x-2.9} ${y-.3}L${x} ${y-3.5}L${x+2.9} ${y-.3}H${x+2}V${y+2.3}H${x-2}V${y-.3}Z`,fill:m?'#f2c14e':'#fff6df',stroke:m?'#6b3410':'#a03c33','stroke-width':.65,'stroke-linejoin':'round'}))}return q}}
 // ---- Le Livre des biens ------------------------------------------------------------------------------------------
 wares.registre??={label:'Registre',items:{}};wares.biens={label:'Biens',items:{}}
 {const s=shops.find(s=>s.id==='registre');if(s&&!s.tabs.includes('biens'))s.tabs=[...s.tabs,'biens']}
 // Chez soi, dans n'importe laquelle de ses maisons, le livre est l'onglet voisin de l'établi.
 {const ouvre=openSheet;openSheet=(shop,...o)=>{if(shop.id==='amenager'&&!shop.tabs.includes('biens')&&B.miens().length)shop={...shop,tabs:[...shop.tabs,'biens']};return ouvre(shop,...o)};wares.amenager??={label:'Aménager',items:{}}}
 const vue=b=>{const i=make('i','vue11');i.style.setProperty?.('--n',b.rang??6);if(b.rang===undefined)i.className+=' chez';return i}
 panes.biens=(body,cta)=>{
  cta.hidden=true;const L=Object.values(B.liste).sort((p,q)=>p.prix-q.prix),miens=L.filter(b=>B.aToi(b.id)),autres=L.filter(b=>!B.aToi(b.id)),ici=roomNow?.bien,refaire=()=>{const h=body.scrollTop;renderSheet();body.scrollTop=h}
  const jour=miens.reduce((s,b)=>s+B.vaut(b.id),0);$('#sheetNote').textContent=miens.length?jour?'Tes biens rapportent '+jour+' pièces par jour, que tu passes ou non.':'Loue un bien ou montres-y tes armures : il rapporte chaque jour.':'On visite avant de payer. Chaque bien s’aménage comme ta maison.'
  const tete=make('div','caisse11');tete.append(make('span','',miens.length?miens.length+' bien'+(miens.length>1?'s':'')+' à ton nom':'Aucun bien à ton nom'));if(B.caisse)tete.append(button('Prendre '+B.caisse+' pièces',()=>{B.vider();refaire()},'gold'))
  const maison=()=>{const c=make('div','bien11 mien'),t=make('div','');t.append(make('strong','','Ta maison'),make('small','','La Grande Place · à toi depuis toujours'));const l=make('div','ligne11');l.append(premier(null));c.append(vue({}),t,l);return c}
  const premier=id=>{const on=B.premier===id&&(id===null||B.aToi(id)),b=button(on?'Tu rentres ici':'Rentrer ici',()=>{B.choisir(id);foley(1300,700,.1,.08);refaire()},on?'on':'');b.setAttribute('aria-pressed',String(on));return b}
  const fiche=b=>{const mien=B.aToi(b.id),c=make('div','bien11'+(mien?' mien':'')),t=make('div',''),l=make('div','ligne11');t.append(make('strong','',b.nom),make('small','',b.lieu));if(!mien)t.append(make('span','prix11',b.prix+' pièces'));else if(B.vaut(b.id))t.append(make('span','prix11',B.vaut(b.id)+' pièces par jour'))
   let bas=null;if(mien){if(ici!==b.id)l.append(button('Y aller',()=>B.aller(b.id),'va11'));l.append(premier(b.id));bas=make('div','usages11');bas.setAttribute('role','group');bas.setAttribute('aria-label','Que faire de '+b.nom);for(const [u,q] of Object.entries(usages11)){const on=B.a[b.id].usage===u,k=button(q.nom,()=>{B.usage(b.id,u);foley(1300,700,.1,.08);refaire()},'usage11'+(on?' on':''));k.setAttribute('aria-pressed',String(on));bas.append(k)}}
   else l.append(button('M’y conduire',()=>{const p=b.at(0,b.F.bord8-.8);guideTo({name:b.nom,x:p.x,z:p.z})}))
   c.append(vue(b),t,l);if(bas)c.append(bas);return c}
  body.replaceChildren(tete,...miens.length?[make('h3','','À toi'),maison(),...miens.map(fiche)]:[],...autres.length?[make('h3','','À vendre'),...autres.map(fiche)]:[])
 }
}
//@@ bienpont.js
'use strict'
// La maison du Pont. Un logis à cheval sur la rue des Bannières : une pile de pierre où l'on entre, une longue salle au-dessus de l'arche, des combles à lucarnes.
// Personne n'y vit depuis que la herse ne descend plus ; le treuil est resté. D'un côté l'on voit la Grande Place, de l'autre toute la rue.
// Dehors : l'arche et les deux piles sont dans decor.js ; ici, tout ce qui les surmonte. Dedans : trois pièces, l'une au-dessus de l'autre.
function pont11(M){
 const r=dice(441),bois=0x4a3226,mur=0xf6e6c8,toit=0x9c4b33,Z=48.4,cote=(f,fn)=>M.at(0,0,Z,f>0?PI:0,fn) // f : 1 vers la place, -1 vers la rue ; -z sort de la façade
 // Un bandeau de pierre, porté par des corbeaux.
 M.box(0,4.70,Z,12.0,.38,3.30,limestone,10,{skip:'t'});M.box(0,4.93,Z,12.16,.10,3.50,0xcbb08a,10)
 for(const f of [-1,1])cote(f,()=>{for(let i=0;i<14;i++){const x=-5.65+i*.869;if(abs(x)>2.2){M.box(x,4.42,-1.60,.30,.19,.36,limestone,10,{skip:'bt'});M.box(x,4.24,-1.54,.25,.20,.22,0xcbb08a,10,{skip:'bt'})}}})
 // L'étage : de l'enduit clair entre des bois sombres, et des fenêtres à la file.
 M.box(0,6.22,Z,11.7,2.52,3.24,mur,1,{skip:'ut'});const Y0=4.99,Y1=7.46
 for(const f of [-1,1])cote(f,()=>{
  const z=-1.655,B=(x,y,w,h,o)=>M.box(x,y,z,w,h,.09,bois,3,{skip:'b',...o});B(0,Y0+.08,11.8,.18);B(0,Y1-.08,11.8,.20);B(0,5.62,11.7,.13);for(const x of [-5.78,-3.44,-1.42,1.42,3.44,5.78])B(x,(Y0+Y1)/2,abs(x)>5?.24:.17,Y1-Y0,{skip:'btu'})
  for(const x of [-4.60,-2.52,2.52,4.60]){M.at(x,6.42,-1.62,0,()=>craft.window(M,0,0,1.34,1.24,r,{frame:bois,cols:3,rows:3,sill:false}));M.box(x,5.735,z-.07,1.66,.07,.24,bois,3,{skip:'b'});for(const q of [-1,1])M.box(x*1.004,5.36,z+(q>0?.004:0),1.66,.085,.07,bois,3,{rz:q*.22,skip:'btulr'})}})
 // Le grand toit, raide, à losanges de tuiles vernissées.
 M.at(0,Y1+.06,Z,PI/2,()=>{const q=craft.roof(M,3.24,11.7,3.35,toit,r,{trim:bois,front:.34,back:.34,over:.36,n:5,caps:false});M.cyl(0,q.top+.0,0,.12,.12,12.38,toit,0,6,{rx:PI/2,open:true});for(const s of [-1,1])craft.gableWall(M,3.24,3.35,q,s*5.84,mur,1,s)
  // Sous le faîte, un rang de losanges vernissés, vert sombre et miel : la même tuile, au même pas, d'une autre couleur.
  const L9=[0];for(let j=1;j<=20;j++)L9.push(L9[j-1]+hypot(q.W/20,q.at((j-1)/20)-q.at(j/20)));for(const s of [-1,1]){const P=(z,t,e)=>{const h=(3.35*(1+.36-2*.36*t))/q.W,L=hypot(1,h);return [s*(q.W*t+e*h/L),q.at(t,(z+6.19)/12.38)+e/L,z,z+6.19,mix(L9[floor(t*20)],L9[min(20,floor(t*20)+1)],t*20%1)]},los=(z,t,a,b,c,e)=>{M.color(c);const f=M.n,h=3.35/q.W;for(const p of [P(z,t-b,e),P(z+a,t,e),P(z,t+b,e),P(z-a,t,e)])M.vert(p[0],p[1],p[2],s*h,1,0,p[3],p[4],4,0,0,1);s<0?(M.tri(f,f+2,f+1),M.tri(f,f+3,f+2)):(M.tri(f,f+1,f+2),M.tri(f,f+2,f+3))};for(let i=0;i<14;i++){const z=-5.79+i*.89;if(abs(z)>5.9||abs(z)<1.4)continue;los(z,.21,.43,.125,0x3d6b4e,.018);los(z,.21,.25,.072,0xd9a046,.028)}}})
 for(const s of [-1,1])for(const f of [-1,1])cote(f,()=>lucarne11(M,s*3.5,Y1+.52,-1.30,1.16,r,{toit,mur,bois,fond:1.4}))
 // Au milieu, un pignon monte dans le toit sur chaque face. Vers la place il s'avance en oriel, vers la rue il porte un cadran solaire.
 const W=2.34;for(const f of [-1,1])cote(f,()=>{const o=f>0?.74:0,z=-1.62-o,B=(y,h=.13)=>M.box(0,y,z-.034,W+.04,h,.10,bois,3,{skip:'b'})
  M.box(0,(o?7.02:8.26),(z-.1)/2,W,o?4.10:1.62,-z-.1,mur,1,{skip:'btu'});for(const s of [-1,1])M.box(s*(W/2-.06),o?7.02:8.26,z-.03,.17,o?4.10:1.62,.10,bois,3,{skip:'btu'});B(7.96);B(9.0);M.at(0,8.48,z,0,()=>craft.window(M,0,0,.94,.84,r,{frame:bois,cols:2,rows:2,sill:false}))
  M.at(0,9.05,(z-.1)/2,0,()=>{pignon11(M,W,-z-.1,1.72,toit,{bois,mur,front:.32,over:.28});M.box(0,.64,(z+.1)/2-.05,.13,1.26,.07,bois,3,{skip:'btu'});M.box(0,.46,(z+.1)/2-.05,1.36,.10,.07,bois,3,{skip:'b'})})
  if(o){for(const [w,d,y] of [[W+.10,.80,4.86],[1.84,.58,4.66],[1.26,.38,4.47]])M.box(0,y,-1.62-d/2,w,.20,d,y>4.8?limestone:0xcbb08a,10,{skip:'b'});M.lathe(0,4.20,-1.70,[[.02,-.12],[.13,-.03],[.24,.17]],limestone,2,8)
   B(5.06);B(5.66);B(7.34,.22);M.at(0,0,z,0,()=>craft.window(M,0,6.50,1.84,1.40,r,{frame:bois,cols:4,rows:3,sill:false}));for(const s of [-1,1]){M.at(s*W/2,6.50,-1.98,-s*PI/2,()=>craft.window(M,0,0,.42,1.40,r,{frame:bois,cols:1,rows:3,sill:false}));for(const [y,h] of [[7.34,.22],[5.66,.13],[5.06,.13]])M.box(s*(W/2+.02),y,-1.98,.09,h,.78,bois,3,{skip:'tu'})}for(const e of [-1,1])M.box(0,5.36,z-.03+(e>0?.004:0),2.1,.085,.08,bois,3,{rz:e*.24,skip:'btulr'})
  }else M.at(0,6.36,-1.66,0,()=>{ // le cadran : azur, chiffres d'or, un style de fer
   M.cyl(0,0,-.03,.84,.84,.06,0xf2dfb4,1,22,{rx:-PI/2,flat:true});M.cyl(0,0,-.075,.68,.68,.03,0x2a5c94,1,22,{rx:-PI/2,flat:true});for(let i=0;i<11;i++){const v=-1.55+i*.31+PI;M.box(.575*sin(v),.575*cos(v),-.097,i%5?.035:.055,i%5?.12:.17,.012,0xf0c04a,0,{rz:-v,skip:'b'})}M.at(0,.14,-.10,0,()=>craft.sun(M,.62,0xffd35a));M.sheet([[0,.20,-.09],[0,-.34,-.09],[0,-.06,-.46]],iron,0)})})
 // Les fenêtres de l'oriel et du pignon sont au nu de leur mur. Au milieu du faîte, un lanterneau : huit poteaux, une cloche, un dôme de cuivre vert, un coq d'or.
 M.at(0,10.62,Z,0,()=>{M.lathe(0,0,0,[[.80,-.66],[.76,.02],[.88,.08],[.72,.18]],bois,3,8,{from:PI/8});for(let i=0;i<8;i++){const h=i*PI/4+PI/8;M.box(.60*sin(h),.66,.60*cos(h),.10,1.02,.10,bois,3,{ry:h,skip:'tu'})}
  M.lathe(0,1.14,0,[[.78,0],[.84,.09],[.62,.26],[.48,.56],[.30,.88],[.09,1.12],[.03,1.72]],0x5f9a86,4,8,{from:PI/8});M.lathe(0,.42,0,[[.27,0],[.18,.18],[.13,.38],[.03,.46]],brass,0,9);M.ball(0,2.90,0,.075,.075,.075,brass,0,7);M.cyl(0,3.14,0,.014,.014,.5,iron,0,4,{open:true})
  M.sheet([[-.32,3.26,0],[-.06,3.18,0],[.10,3.20,0],[.24,3.38,0],[.18,3.54,0],[.09,3.42,0],[-.04,3.40,0],[-.24,3.58,0]],brass,0)})
 // La cheminée de la loge ; aux deux pignons, un œil-de-bœuf.
 craft.chimney(M,-4.95,9.15,Z-.50,2.35,r);for(const s of [-1,1])M.at(s*5.86,8.55,Z,-s*PI/2,()=>{M.lathe(0,0,0,[[.30,-.02],[.41,-.02],[.41,.08],[.30,.08]],limestone,2,10,{rx:PI/2});M.cyl(0,0,-.012,.31,.31,.02,0x6f7d92,0,10,{rx:-PI/2,glow:.86,flat:true});for(const v of [0,PI/2])M.box(0,0,-.04,.60,.035,.03,bois,3,{rz:v,skip:'blr'})})
 // Deux lanternes de chaque côté du passage, comme avant.
 // Quatre lanternes carrées, deux fois plus légères que celles des rues : on n'ajoute rien à la rue des Bannières sans retirer autant.
 const lanterne=(x,y,o)=>{M.box(x,y+.02,-.03,.09,.30,.06,iron,0,{skip:'b'});M.box(x,y+.13,-o/2,.035,.035,o,iron,0,{skip:'b'});M.box(x,y-.03,-o*.38,.026,.026,o*.7,iron,0,{rx:-.62,skip:'b'});M.at(x,y-.24,-o,PI/4,()=>{M.lathe(0,0,0,[[.12,-.14],[.165,.12]],0xffdf9a,0,4,{glow:1.25});M.lathe(0,0,0,[[.21,.12],[.05,.30],[0,.38]],iron,0,4);M.lathe(0,0,0,[[.05,-.21],[.14,-.14]],iron,0,4);for(let i=0;i<4;i++)M.box(.145*sin(i*PI/2),-.01,-.145*cos(i*PI/2),.022,.27,.022,iron,0,{ry:-i*PI/2,rx:-.09,skip:'tu'})});const p=M.point(x,y-.24,-o);lamps.push([p.x,p.y,p.z])}
 for(const f of [-1,1])cote(f,()=>M.at(0,0,-1.45,0,()=>{for(const s of [-1,1])lanterne(s*3.42,3.36,.46)}))
 // La porte de la pile du couchant, percée dans la pierre.
 const F=biens.liste.pont?.F;if(F)M.at(F.X,F.y,F.Z,F.ry,()=>percer11(M,F,0))
}
biens.ajouter('pont',{
 nom:'La maison du Pont',prix:400,q:'pont',lieu:'Au-dessus de l’arche, entre la rue et la Grande Place',
 dit:'On passe dessous tous les jours sans lever la tête. Là-haut, une salle longue comme un navire : la place d’un côté, la rue de l’autre.',
 porte:{x:-4.35,z:49.85,ry:PI,c:0x2f6f73},ecriteau:{u:.20,y:3.94,z:-.10},plaque:[-1.21,1.66],
 banniere:[[1.46,7.32,50.26,PI,.44,1.9],[-1.46,7.32,50.26,PI,.44,1.9],[1.20,7.32,46.54,0,.44,1.9],[-1.20,7.32,46.54,0,.44,1.9]],
 cadre:{zoom:10.5,pitch:-.06,y:2.6,biais:-.42,recul:4.2},
 pieces:{
  // ---- La loge du guet : dans la pile, pierre partout, l'âtre et un guichet sur le passage.
  pont:{titre:'La loge du Pont',w:6.4,d:5.4,h:3.15,zoom:6.9,milieu:[0,-.7],plat:true,porte:{w:1.24,h:2.3,arc:true,c:0x2f6f73},origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[.70,-.55,-.25],lights:[[-1.35,1.1,1.75,10.5,true],[1.6,2.5,-.6,9]],
   vue:[-4.4,48.4,.05,PI,'pont rue ouest arene bourg'],vues:{ouest:'pont'},lustre:.6,plafond:3.0,clou:1.7,
   cotes:{nord:{fenetres:[{u:1.55,y:1.75,w:1.0,h:1.2,soleil:true}],masques:[[-2.75,.05,0,1.7]]},ouest:{fenetres:[{u:-.5,y:1.68,w:.72,h:.70,cols:3,rangs:[]}]},est:{baies:[{u:.95,w:1.2,h:2.3,pierre:true}],maconnerie:F=>arc9(F,.95,1.2,2.3)},sud:{baies:[{u:0,w:1.24,h:2.3}]}},
   fixes:[[-1.35,2.05,2.9,1.5]],libres:[[0,-2.0,1.6,1.5],[2.6,-.95,1.3,1.4]],
   garnir(r){r.hauts=[];porche11(r);plafond9(r);cheminee(r,-1.35);wall(r.x-1.35,r.z+r.d/2-.3,2.4,.9,false)
    const M=new Mason(),N=[[-.9,0xf0b43c],[-.45,0x9fb2cc],[0,0xc23a30],[.45,0x2f8f6a],[.9,0x9fb2cc]];M.at(r.x-r.w/2,0,r.z+1.15,-PI/2,()=>{ // le tableau des clefs de la porte, au couchant
     M.box(0,1.72,-.035,1.30,.72,.05,0x6a4027,11);for(const s of [-1,1]){M.box(0,1.72+s*.36,-.05,1.36,.05,.08,0x4a2c1c,3);M.box(s*.67,1.72,-.05,.05,.76,.08,0x4a2c1c,3)}for(const [i,[x,c]] of N.entries()){M.cyl(x*.62,1.90,-.085,.010,.010,.06,iron,0,5,{rx:PI/2});M.lathe(x*.62,1.83,-.10,[[.030,-.007],[.040,0],[.030,.007]],i%2?iron:brass,0,9,{rx:PI/2});M.box(x*.62,1.70,-.10,.014,.19,.014,i%2?iron:brass);M.box(x*.62+.025,1.63,-.10,.04,.035,.012,i%2?iron:brass);M.box(x*.62,1.48,-.075,.10,.07,.012,c,9)}})
    M.build(r.murs.ouest)}},
  // ---- La grande salle, au-dessus de l'arche : cinq fenêtres sur la place, quatre sur la rue, et le treuil de la herse.
  pont2:{titre:'La salle au-dessus de l’arche',w:11.4,d:5.6,h:3.2,zoom:8.2,milieu:[0,-1.1],plat:true,origine:{sol:'chene',mur:'chaux',bois:'brun'},rai:[.10,-.58,-.80],lights:[[-3.2,2.5,.2,11,true],[3.2,2.5,.2,11]],
   vue:[0,48.4,4.95,0,'hotel coeur nord sud fond mer'],vues:{sud:'rue arene bourg'},plafond:3.05,clou:1.9,
   cotes:{nord:{fenetres:[{u:-4.45,y:1.80,w:1.35,h:1.35,cols:3},{u:-2.45,y:1.80,w:1.35,h:1.35,cols:3},{u:0,y:1.80,w:2.5,h:1.60,cols:4,soleil:true,force:1.2},{u:2.45,y:1.80,w:1.35,h:1.35,cols:3},{u:4.45,y:1.80,w:1.35,h:1.35,cols:3}],soubassement:true},
    sud:{fenetres:[{u:-4.35,y:1.80,w:1.35,h:1.3,cols:3,force:.8},{u:-2.15,y:1.80,w:1.35,h:1.3,cols:3,force:.8},{u:2.15,y:1.80,w:1.35,h:1.3,cols:3,force:.8},{u:4.35,y:1.80,w:1.35,h:1.3,cols:3,force:.8}]},ouest:{baies:[{u:-.55,w:1.2,h:2.25,pierre:true}],maconnerie:F=>arc9(F,-.55,1.2,2.25)},est:{baies:[{u:.55,w:1.2,h:2.25}]}},
   fixes:[[0,-1.95,2.1,1.3],[0,2.42,2.7,.72]],libres:[[4.9,-.55,1.4,1.5],[-4.9,-.55,1.4,1.5]],
   regards:[['Le treuil de la herse',0,-.95,'Deux tours de manivelle et la herse tombait sur la rue. Elle est rouillée dans son logement depuis des années. Les pigeons l’en remercient.']],
   garnir(r){r.hauts=[];plafond9(r);const M=new Mason(),o=livery(),N=r.d/2;M.at(r.x,0,r.z,0,()=>{
     // Le banc de l'oriel et ses coussins : la meilleure place de la ville.
     M.box(0,.22,N-.34,2.56,.40,.60,0x6a4027,11);M.box(0,.44,N-.35,2.68,.06,.68,0xa9713f,3);for(let i=-1;i<=1;i++){M.box(i*.84,.21,N-.655,.68,.28,.03,0x8a5a34,11);M.box(i*.84,.51,N-.34,.78,.10,.52,i?o.main:o.two,9,{soft:.33})}for(const [x,c,v] of [[-1.02,o.hem,.3],[1.05,o.main,-.35]])M.at(x,.72,N-.20,0,()=>M.box(0,0,0,.40,.36,.13,c,9,{soft:.34}),{rx:.28,rz:v})
     // Le treuil : deux chevalets, un tambour de chêne, sa corde, ses deux manivelles et sa roue à cliquet ; les chaînes plongent dans une grille de fer.
     M.at(0,0,-1.95,0,()=>{for(const s of [-1,1]){for(const q of [-1,1])M.box(s*.80,.50,q*.24,.13,1.10,.13,0x5a3626,3,{rx:q*-.34});M.box(s*.80,.06,0,.17,.12,1.10,0x5a3626,3);M.box(s*.80,.98,0,.17,.16,.30,0x6a4027,3);M.lathe(s*.80,.86,0,[[.055,-.10],[.085,-.09],[.085,.09],[.055,.10]],iron,0,10,{rz:PI/2})}
      M.cyl(0,.86,0,.17,.17,1.36,0x9a6a3c,3,14,{rz:PI/2});for(let i=0;i<13;i++){const x=-.36+i*.06;M.lathe(x,.86,0,[[.172,-.028],[.200,0],[.172,.028]],i%2?0xcdb081:0xb9975e,9,12,{rz:PI/2})}M.lathe(.58,.86,0,[[.16,-.03],[.30,-.03],[.30,.03],[.16,.03]],iron,0,16,{rz:PI/2});for(let i=0;i<12;i++){const h=i*tau/12;M.box(.58,.86+.315*cos(h),.315*sin(h),.05,.07,.05,iron,0,{rx:h+.4})}
      for(const s of [-1,1]){M.cyl(s*.98,.86,0,.028,.028,.24,iron,0,7,{rz:PI/2});M.box(s*1.08,.86+s*.15,0,.045,.36,.05,iron);M.cyl(s*1.19,.86+s*.32,0,.024,.024,.24,0xb98350,3,7,{rz:PI/2})}
      for(const s of [-1,1])M.strand([[s*.30,.86,-.19],[s*.30,.44,-.21],[s*.30,.015,-.21]],()=>.020,0xc3a878,9,6)
      M.box(0,.012,-.16,1.30,.024,.74,0x1a1310,0);for(let i=0;i<8;i++)M.box(-.56+i*.16,.030,-.16,.035,.03,.74,iron);for(const z of [-.50,-.16,.18])M.box(0,.034,z,1.34,.03,.04,iron);for(const s of [-1,1]){M.box(s*.68,.03,-.16,.07,.06,.86,limestone,2);M.box(0,.03,-.16+s*.41,1.43,.06,.07,limestone,2)}})});M.build(town);wall(r.x,r.z-1.95,2.0,.95,false);wall(r.x,r.z+N-.36,2.7,.72,false)}},
  // ---- Les combles : la charpente du grand toit, quatre lucarnes, la rue à droite et la place à gauche.
  pont3:{titre:'Les combles du Pont',w:6.6,d:10.2,h:1.3,haut:4.5,zoom:7.6,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[-.72,-.60,.12],lights:[[0,2.7,-2.4,9,true],[0,2.7,2.6,10]],lustre:1.0,plafond:2.75,clou:1.6,crochet:()=>2.86,
   vue:[0,48.4,8.2,PI/2,'coeur sud front mer'],vues:{est:'rue arene bourg sud',ouest:'hotel coeur nord sud fond'},
   cotes:cotesCombles11({w:6.6,d:10.2,genou:1.3,pente:1.02,lucarnes:[[1,-2.4,.66,2.5],[1,2.4,.66,2.5],[-1,-2.4,.66,2.5],[-1,2.4,.66,2.5]],sud:{baies:[{u:0,w:1.2,h:2.2}]},nord:{fenetres:[{u:0,y:1.95,w:1.9,h:1.5,cols:3,soleil:true}]}}),
   fixes:[],libres:[[0,-4.4,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.3,pente:1.02,lucarnes:[[1,-2.4,.66,2.5],[1,2.4,.66,2.5],[-1,-2.4,.66,2.5],[-1,2.4,.66,2.5]],fermes:[-.05,3.9],entrait:2.95})}}},
 passages:[['pont','est',.95,1.2,2.3,'monte','pont2','ouest',-.55,1.2,2.25,{pierre:true,retour:{pierre:true}}],['pont2','est',.55,1.2,2.25,'monte','pont3','sud',0,1.2,2.2]],
 // Ce que l'ancien guetteur a laissé : c'est compris dans le prix.
 meubles:{pont:[{k:'petite_table',x:1.35,z:.25,h:0},{k:'tabouret',x:1.35,z:-.55,h:0},{k:'tabouret',x:2.25,z:.3,h:1.5},{k:'tonneau',x:2.5,z:1.35,h:0},{k:'chandelles',x:-2.75,z:-1.9,h:0}],
  pont2:[{k:'grande_table',x:-2.6,z:.35,h:0},{k:'banc',x:-2.6,z:1.35,h:0},{k:'banc',x:-2.6,z:-.65,h:0},{k:'bibliotheque',x:5.3,z:1.9,h:PI/2},{k:'fauteuil',x:2.6,z:1.1,h:.5},{k:'tapis_rond',x:2.6,z:.5,h:0}],
  pont3:[{k:'lit',x:-1.9,z:-.1,h:-PI/2},{k:'coffre',x:2.35,z:0,h:PI/2},{k:'tapis_lis',x:0,z:.7,h:0},{k:'chandelles',x:-2.4,z:1.6,h:0}]}
})
//@@ bientour.js
'use strict'
// La tour du Guet, au bout du môle. Un fût de pierre rond, et tout en haut un hourd de bois : la galerie couverte d'où l'on guettait les voiles.
// Le guetteur est parti avec le dernier navire de guerre ; il reste son feu, son lit rond et la plus belle vue du port.
// Dehors : quais.js laisse la place, tour11 bâtit, d'un seul tenant : du hourd, on ne la voit pas. Dedans : trois salles à huit pans, l'une sur l'autre.
function tour11(M){
 const r=dice(197),q=quayLevel,bois=0x5d4433,clair=0xb98a5c,ardoise=0x47678a,X=57.9,Z=45.9,i0=M.idx.length,R=2.05
 M.at(X,q,Z,0,()=>{
  // Le fût, son talus dans l'eau, trois cordons et des boulins où nichent les mouettes.
  M.lathe(0,0,0,[[2.72,-2.4],[2.52,.05],[2.26,.60],[2.12,1.1],[2.04,4.6],[2.02,7.7],[2.16,8.1]],0xd8c09b,2,18);for(const y of [3.15,6.05])M.lathe(0,y,0,[[2.05,-.10],[2.20,.0],[2.05,.10]],limestone,10,18)
  for(let i=0;i<7;i++){const a=.5+i*tau/7;M.box(2.0*sin(a),7.15,-2.0*cos(a),.15,.17,.07,0x4a3d36,0,{ry:-a,skip:'b'})}
  // Quatre fenêtres sous des linteaux de pierre, une à chaque vent, en montant.
  for(const [a,y] of [[-.55,1.95],[.75,4.55],[-2.45,4.55],[-1.02,4.55],[2.35,4.55]])M.at(2.045*sin(a),y,-2.045*cos(a),-a,()=>craft.window(M,0,0,.52,.96,r,{stone:true,cols:2,rows:3}))
  // Le hourd : des corbeaux de chêne, un plancher en saillie, huit pans de planches, des baies ouvertes.
  const huit=(k,fn)=>{for(let i=0;i<8;i++)M.at(0,0,0,i*PI/4+k*PI/8,()=>fn(i))};huit(1,()=>{M.box(0,7.92,-2.46,.17,.17,1.10,bois,3,{skip:'b'});M.box(0,7.42,-2.36,.15,1.16,.15,bois,3,{rx:-.72,skip:'tu'})})
  M.lathe(0,8.14,0,[[2.0,-.10],[3.02,-.08],[3.06,.05],[2.98,.12]],bois,3,8,{from:PI/8});M.lathe(0,8.24,0,[[2.90,0],[2.86,1.02]],clair,11,8,{from:PI/8});M.lathe(0,9.26,0,[[2.80,-.05],[2.96,-.03],[2.96,.05],[2.70,.05]],bois,3,8,{from:PI/8});M.disc(0,8.30,0,2.80,0x7a5638,11,8)
  huit(1,()=>{M.box(0,9.42,-2.86,.19,2.36,.19,bois,3,{skip:'tu'});M.ball(0,8.16,-3.02,.10,.12,.10,bois,3,6)});huit(0,()=>{const e=2.86*sin(PI/8);for(const s of [-1,1])M.box(s*(e-.30),10.16,-2.66,.10,.72,.10,bois,3,{rz:s*.80,skip:'tu'});M.box(0,8.76,-2.69,.09,1.0,.07,bois,3,{skip:'tub'})})
  M.lathe(0,10.58,0,[[2.74,-.14],[3.0,-.12],[3.0,.06]],bois,3,8,{from:PI/8})
  // Le toit : huit pans d'ardoise à coyau, et tout en haut le fanal qui guide les barques.
  M.lathe(0,10.56,0,[[3.52,-.20],[3.16,.12],[2.30,1.02],[1.42,2.35],[.72,3.90]],ardoise,4,8,{from:PI/8});M.lathe(0,10.50,0,[[2.9,.04],[3.50,-.17]],0x4a3026,3,8,{from:PI/8})
  M.lathe(0,14.40,0,[[.78,0],[.84,.10],[.60,.16]],bois,3,8,{from:PI/8});M.lathe(0,14.54,0,[[.40,0],[.44,.62]],0xffdf9a,0,8,{from:PI/8,glow:1.1});huit(1,()=>M.box(0,14.86,-.46,.07,.66,.07,bois,3,{skip:'tu'}));M.lathe(0,15.18,0,[[.66,-.06],[.52,.10],[.24,.60],[.05,1.10]],ardoise,4,8,{from:PI/8})
  M.cyl(0,16.62,0,.018,.018,.8,iron,0,5,{open:true});M.ball(0,16.30,0,.085,.085,.085,brass,0,7);M.at(0,16.84,0,-.7,()=>{M.sheet([[-.52,.0,0],[-.40,-.14,0],[.40,-.14,0],[.56,.04,0]],brass,0);for(const [x,h] of [[-.22,.42],[.08,.56],[.34,.36]]){M.sheet([[x-.14,.03,0],[x+.13,.03,0],[x+.10,h,0],[x-.10,h,0]],brass,0)}}) // la girouette : une nef d'or
  {const p=M.point(0,14.84,0);lamps.push([p.x,p.y,p.z])}
  // Le long de la mer : une potence, sa poulie et un filet qui sèche.
  M.at(0,0,0,-PI/2-.55,()=>{M.box(0,5.5,-2.55,.14,.14,1.3,bois,3);M.box(0,5.1,-2.35,.10,.9,.10,bois,3,{rx:.85});M.cyl(0,5.32,-3.08,.13,.13,.08,iron,0,9,{rz:PI/2});M.strand([[0,5.24,-3.20],[0,3.2,-3.20],[.02,1.5,-3.18]],()=>.018,0xc9a56b,9,4);M.lathe(.02,.95,-3.18,[[.16,0],[.21,.30],[.19,.52]],0x9a6a3c,3,9)})
 })
 const F=biens.liste.tour?.F;if(F)M.at(F.X,F.y,F.Z,F.ry,()=>{percer11(M,F,i0);craft.bracketLamp(M,1.12,2.55,.40);M.at(0,3.86,-.15,0,()=>{M.box(0,0,0,.72,.78,.16,limestone,10,{skip:'b'});M.at(0,0,-.09,0,()=>craft.sun(M,.62,0xd9982c))})})
}
{const W1=6.6,W2=7.4,W3=6.9,rond=w=>r=>[{x:r.x,z:r.z,r:w/2-.86}],dans=w=>(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<w/2-.55,socle=(r,c=0xb9a486)=>{const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>M.lathe(0,0,0,[[R0+.24,-1.0],[R0+.20,-.03],[R0-.02,-.012]],c,2,8,{from:PI/8}));M.build(town,{cast:false})}
biens.ajouter('tour',{
 nom:'La tour du Guet',prix:900,q:'mer',lieu:'Au bout du Môle des Voiliers',
 dit:'On y guettait les voiles ennemies. Aujourd’hui on y compte les barques qui rentrent. Du hourd, tout là-haut, tu vois le port entier, la ville et la mer.',
 porte:{x:55.96,z:45.9,ry:PI/2,y:quayLevel,c:0x35566a},ecriteau:[1.85,-1.25,0],plaque:[-1.20,1.70,.02],
 banniere:[[57.9-2.10,quayLevel+7.0,45.9-.62,PI/2+.28,.62,2.5],[57.9-2.10,quayLevel+7.0,45.9+.62,PI/2-.28,.62,2.5]],
 cadre:{zoom:12.5,pitch:-.16,y:4.4,biais:.30,recul:5.4},
 facade:tour11,cache:'tour3',
 pieces:{
  tour:{titre:'Le corps de garde',w:W1,d:W1,h:3.05,octo:true,zoom:6.8,milieu:[0,-.7],dalle9:dalleRonde11(0),sols9:rond(W1),dedans:dans(W1),porte:{w:1.24,h:2.3,arc:true,c:0x35566a},origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[.72,-.52,-.20],lights:[[0,1.1,1.95,11,true],[0,2.4,-.9,8]],
   vue:[57.9,45.9,-1.44,PI/2,'mer quai large front hauts'],plafond:2.9,lustre:.8,clou:1.7,crochet:()=>2.86,
   cotes:mursRonds11(W1,3.05,{sud:{baie:{w:1.24,h:2.3}},est:{baie:{w:1.15,h:2.25}},ouest:{fen:{w:1.0,h:1.2,soleil:true}},no:{fen:{w:.70,h:1.0,y:1.85}},so:{fen:{w:.70,h:1.0,y:1.85}},nord:{masques:[[-1.4,1.4,0,1.7]]}}),
   fixes:[[0,2.55,2.7,1.5]],libres:[[0,-2.3,1.5,1.4],[2.4,0,1.2,1.3]],
   garnir(r){r.hauts=[];socle(r);porche11(r,{mur:0xd8c09b,couche:2});plafondRond11(r);cheminee(r,0);wall(r.x,r.z+r.d/2-.3,2.4,.9,false)}},
  tour2:{titre:'La chambre du guetteur',w:W2,d:W2,h:3.15,octo:true,zoom:7.2,milieu:[0,-.5],dalle9:dalleRonde11(0),sols9:rond(W2),dedans:dans(W2),origine:{sol:'chene',mur:'chaux',bois:'brun'},rai:[.66,-.56,-.35],lights:[[-1.8,2.3,.6,10,true],[1.7,2.3,-.4,10]],
   vue:[57.9,45.9,1.75,PI/2,'mer quai large front hauts sud'],plafond:3.0,lustre:.9,clou:1.75,crochet:()=>2.96,
   cotes:mursRonds11(W2,3.15,{sud:{baie:{w:1.15,h:2.25}},est:{baie:{w:1.15,h:2.25}},ouest:{fen:{w:1.7,h:1.35,cols:3,soleil:true}},no:{fen:{w:1.0,h:1.25}},so:{fen:{w:1.0,h:1.25}},nord:{fen:{w:1.0,h:1.25}},ne:{fen:{w:1.0,h:1.25}}}),
   fixes:[],libres:[[0,-2.7,1.5,1.4],[2.75,0,1.2,1.3]],garnir(r){r.hauts=[];socle(r,0x7a5638);plafondRond11(r)}},
  tour3:{titre:'Le hourd',w:W3,d:W3,h:2.7,octo:true,dehors:true,zoom:7.4,milieu:[0,-.4],dalle9:dalleRonde11(0),sols9:rond(W3),dedans:dans(W3),origine:{sol:'blanchi',mur:'chaux',bois:'brun'},rai:[-.30,-.50,-.62],lights:[[0,2.3,0,6,true],[0,2.2,1.4,4]],pris:()=>[[-9,9]],
   vue:[57.9,45.9,6.85,PI/2,'mer quai large front hauts sud nord'],plafond:3.5,lustre:.6,
   cotes:Object.fromEntries(huit11.map(c=>[c,Object.assign(panOuvert11(c,W3,{haut:2.40,H:2.7}),c==='sud'?{baies:[{u:0,w:1.2,h:2.12}]}:{})])),fixes:[],libres:[[0,-2.5,1.5,1.5]],
   garnir(r){r.hauts=[];toitRond11(r,{Y:2.72,faite:6.0});bancsRonds11(r,['est','ouest','nord','ne','no','se','so'])
    const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>{ // sous le plancher, les corbeaux et le fût de la tour, pour l'œil qui se penche
     M.lathe(0,0,0,[[2.6,-7.8],[2.55,-1.05]],0xd8c09b,2,14);M.lathe(0,0,0,[[2.5,-.42],[R0+.14,-.36],[R0+.16,-.05],[R0-.02,-.012]],0x5d4433,3,8,{from:PI/8});for(let i=0;i<8;i++)M.at(0,0,0,i*PI/4+PI/8,()=>M.box(0,-.80,-2.95,.17,1.3,.17,0x5d4433,3,{rx:-.72,skip:'tu'}))
     // La rose des vents, cloutée dans le plancher, et la cloche d'alarme sous le poinçon.
     for(let i=0;i<8;i++){const h=i*PI/4,q=i%2?.62:1.06;for(const s of [-1,1])M.sheet([[0,i%2?.016:.020,0],[s*.13*cos(h)+.26*sin(h),i%2?.016:.020,-s*.13*sin(h)+.26*cos(h)],[q*sin(h),i%2?.016:.020,q*cos(h)]],s>0?0x28506f:0xf0e2c0,3)}M.lathe(0,.004,0,[[1.12,0],[1.14,.014],[1.18,.014],[1.20,0]],brass,0,36)
     M.box(0,5.75,0,.20,.9,.20,0x5d4433,3);M.cyl(0,4.75,0,.016,.016,1.2,iron,0,5);M.lathe(0,3.72,0,[[.34,0],[.33,.05],[.24,.22],[.20,.40],[.10,.50],[.03,.53]],brass,0,16);M.ball(0,3.70,0,.06,.08,.06,iron,0,8);M.strand([[0,3.66,0],[.02,3.2,0],[0,2.62,.02]],()=>.012,0xc9a56b,9,5);M.ball(0,2.58,.02,.035,.06,.035,0xb52a2a,9,7)});M.build(town)}}},
 passages:[['tour','est',0,1.15,2.25,'monte','tour2','sud',0,1.15,2.25,{pierre:true,retour:{pierre:true}}],['tour2','est',0,1.15,2.25,'monte','tour3','sud',0,1.2,2.12,{pierre:true,retour:{pierre:false}}]],
 meubles:{tour:[{k:'ratelier',x:1.72,z:-1.72,h:3*PI/4},{k:'tonneau',x:1.72,z:1.1,h:0},{k:'banc',x:-2.25,z:0,h:-PI/2}],
  tour2:[{k:'lit',x:-.15,z:1.85,h:0},{k:'gueridon',x:1.5,z:1.55,h:0},{k:'coffre',x:1.95,z:-1.95,h:3*PI/4},{k:'tapis_rond',x:0,z:-.2,h:0}],
  tour3:[{k:'lunette',x:-1.1,z:1.0,h:.7}]}
})}
// Les pas dorés du plan longent le quai jusqu'au coin du môle, au lieu de couper par le bassin.
{const i=links.findIndex(l=>l[0]==='quaisud'&&l[1]==='mole');if(i>=0){links.splice(i,1);nodes.coin11=[32.3,47.5];links.push(['quaisud','coin11'],['coin11','mole'])}}
//@@ bienhotel.js
'use strict'
// L'hôtel des Colombes. Le seul hôtel de pierre de la Grande Place, entre les pans de bois : portail à colonnes, balcon, fenêtres à croisées, comble d'ardoise et tourelle d'angle.
// Son dernier maître est parti marier sa fille au loin et n'est pas revenu. Les housses sont encore sur les fauteuils.
// Dehors, il prend la place d'une maison de la rangée (decor.js, row) sans peser davantage. Dedans : un vestibule de marbre, un grand salon sur la place, une chambre d'apparat.
function hotel11(M){let h=0;craft.pose(M,'maison des Colombes',0,0,0,0,()=>{h=facadeHotel11(M)});return h} // d'un seul tenant, comme une maison de buildHouse
function facadeHotel11(M){
 const r=dice(1216),pierre=0xf0e3ca,pale=0xfbf2de,ombre=0xd6c4a2,ardoise=0x43607f,or=0xe0a63c,W=4.9,X=W/2,i0=M.idx.length,U=1.04
 const bande=(y,h,e,c=pale)=>M.box(0,y,2.4-e/2,W+2*e,h,4.8+e,c,10,{skip:'b'}),mur=(x,y,w,h,d,c,o)=>M.box(x,y,-d/2,w,h,d,c,10,{skip:'b',...o})
 // Le corps : un rez-de-chaussée à refends, l'étage noble, un attique.
 M.box(0,1.70,2.4,W,3.60,4.8,ombre,10,{fade:.86,skip:'tu'});for(let j=0;j<6;j++)for(const s of [-1,1])mur(s*(X-.24),.52+j*.56,.50+(j%2)*.12,.52,.07,pale);M.box(0,.16,2.38,W+.16,.34,4.9,0xc4b08c,10,{skip:'bu',fade:.8});M.box(0,6.55,2.4,W,6.10,4.8,pierre,10,{skip:'tu'})
 bande(3.50,.22,.12);bande(7.06,.18,.09);bande(9.44,.16,.10);bande(9.66,.24,.30);for(let i=0;i<13;i++)mur(-2.34+i*.39,9.50,.15,.16,.26,ombre)
 // Une croisée : meneau et traverse de pierre, chambranle, et son fronton, droit ou cintré.
 const croisee=(x,y,w,h,f)=>{craft.window(M,x,y,w,h,r,{stone:true,cols:4,rows:5,frame:0x6b5640,sill:false});mur(x,y,.12,h,.09,pale,{skip:'btu'});mur(x,y+h*.16,w,.11,.09,pale,{skip:'blr'});mur(x,y-h/2-.18,w+.44,.10,.20,pale);if(!f)return;const t=y+h/2+.24;mur(x,t,w+.42,.16,.14,pale);if(f===1){craft.face(M,[[x-w/2-.20,t+.08,-.05],[x+w/2+.20,t+.08,-.05],[x,t+.50,-.05]],[0,0,-1],ombre,10);for(const s of [-1,1])M.box(x+s*(w/4+.10),t+.30,-.11,hypot(w/2+.24,.44),.10,.20,pale,10,{rz:s*-atan2(.44,w/2+.24),skip:'b'})}else M.lathe(x,t+.02,-.12,[[w/2+.05,-.09],[w/2+.24,-.09],[w/2+.24,.08],[w/2+.05,.08]],pale,10,10,{rx:PI/2,arc:PI*.62,from:PI*1.19-PI/2-.0,sz:.70})}
 // Rez-de-chaussée : une fenêtre grillée ; à droite, le portail entre deux colonnes.
 craft.window(M,-1.16,1.86,1.06,1.55,r,{stone:true,cols:2,rows:4,frame:0x6b5640});for(let i=0;i<5;i++)M.box(-1.16-.40+i*.20,1.86,-.13,.026,1.62,.026,iron,0,{skip:'btu'});for(const v of [-.45,.45])M.box(-1.16,1.86+v,-.13,1.12,.03,.03,iron,0,{skip:'b'})
 for(const s of [-1,1]){mur(U+s*1.10,.34,.40,.68,.44,pale);M.lathe(U+s*1.10,.68,-.24,[[.155,0],[.125,.07],[.118,.80],[.104,1.72],[.13,1.76],[.17,1.88]],pale,10,12);mur(U+s*1.10,2.62,.40,.14,.44,pale)}mur(U,2.80,2.74,.22,.46,pierre);mur(U,2.96,2.92,.10,.56,pale)
 // L'étage noble et son balcon.
 croisee(-1.12,5.22,1.06,2.24,1);croisee(1.12,5.22,1.06,2.24,1);for(const x of [-2.26,0,2.26]){mur(x,5.30,.28,3.20,.09,pale,{skip:'btu'});mur(x,3.74,.36,.18,.13,ombre);mur(x,6.86,.38,.16,.15,ombre)}
 mur(.0,3.68,4.30,.14,.78,pale);for(const x of [-1.9,-.64,.64,1.9])M.box(x,3.48,-.32,.18,.28,.56,ombre,10,{skip:'bt',taper:-.10});mur(0,4.44,4.36,.10,.84,pale,{skip:'b'});M.box(0,4.44,-.36,3.9,.12,.5,pierre,10,{skip:'fblrtu'});for(let i=0;i<15;i++)M.lathe(-1.96+i*.28,3.75,-.70,[[.045,0],[.075,.20],[.035,.42],[.055,.64]],pale,10,5);for(const s of [-1,1]){mur(s*2.10,4.10,.18,.70,.80,pale);M.ball(s*2.10,4.58,-.70,.10,.11,.10,pale,10,7)}
 // L'attique : deux fenêtres à fronton cintré, et la colombe d'or entre les deux.
 for(const s of [-1,1]){craft.window(M,s*1.12,8.14,.92,1.28,r,{stone:true,cols:2,rows:3,frame:0x6b5640});mur(s*1.12,8.92,1.36,.10,.15,pale)}M.cyl(0,8.20,-.05,.40,.40,.10,pale,10,16,{rx:-PI/2,flat:true});M.lathe(0,8.20,-.09,[[.33,-.02],[.40,-.02],[.40,.03],[.33,.03]],or,0,16,{rx:PI/2});M.at(0,8.18,-.12,0,()=>{M.ball(0,0,0,.10,.15,.03,0xffffff,0,8,{rz:-.5});M.ball(-.09,.15,0,.055,.055,.03,0xffffff,0,7);for(const s of [-1,1])M.sheet([[0,.04,-.01],[s*.10,.12,-.01],[s*.27,.17,-.01],[s*.20,.03,-.01],[s*.05,-.06,-.01]],0xffffff,0);M.sheet([[.06,-.10,-.01],[.20,-.17,-.01],[.10,-.23,-.01]],0xffffff,0)})
 // Le comble : quatre pans d'ardoise très raides, une crête dorée, deux souches de pierre et la grande lucarne.
 const E=.42,Y=9.76,H=14.1,k=[[-X-E,Y,-E],[X+E,Y,-E],[X+E,Y,4.8+.2],[-X-E,Y,4.8+.2]],t=[[-1.15,H,2.35],[1.15,H,2.35]];pan11(M,[k[0],k[1],t[1],t[0]],ardoise,[0,1,-1]);pan11(M,[k[2],k[3],t[0],t[1]],ardoise,[0,1,1]);pan11(M,[k[1],k[2],t[1]],ardoise,[1,1,0]);pan11(M,[k[3],k[0],t[0]],ardoise,[-1,1,0])
 for(const [p,q] of [[k[0],t[0]],[k[1],t[1]]])M.strand([p,q],()=>.06,0x5c6f86,0,5);M.box(0,H+.04,2.35,2.42,.14,.18,0x5c6f86,0);for(let i=0;i<7;i++)M.sheet([[-1.05+i*.35-.10,H+.10,2.35],[-1.05+i*.35+.10,H+.10,2.35],[-1.05+i*.35,H+.44,2.35]],or,0);for(const s of [-1,1])M.lathe(s*1.15,H+.06,2.35,[[.09,0],[.13,.12],[.05,.24],[.08,.40],[0,.86]],or,0,7)
 for(const s of [-1,1]){M.box(s*2.02,12.6,3.0,.66,5.0,.86,pierre,10,{skip:'u'});M.box(s*2.02,14.86,3.0,.82,.16,1.02,pale,10);M.box(s*2.02,15.06,3.0,.70,.26,.90,ombre,10,{skip:'u'});const p=M.point(s*2.02,15.3,3.0);if(s>0)chimneys.push([p.x,p.y,p.z])}
 M.at(0,9.78,-.02,0,()=>{M.box(0,.98,.72,1.62,1.96,1.5,pierre,10,{skip:'bu'});craft.window(M,0,.98,.86,1.30,r,{stone:true,cols:2,rows:3,frame:0x6b5640,sill:false});for(const s of [-1,1]){mur(s*.70,.96,.20,1.92,.12,pale,{skip:'btu'});M.lathe(s*.74,2.10,-.04,[[.08,0],[.11,.09],[.04,.20],[0,.42]],pale,10,6)}mur(0,2.0,1.86,.16,.18,pale);craft.face(M,[[-.84,2.08,-.03],[.84,2.08,-.03],[0,2.92,-.03]],[0,0,-1],pierre,10);for(const s of [-1,1])M.box(s*.43,2.52,-.06,1.20,.11,.18,pale,10,{rz:s*-.785,skip:'b'});M.lathe(0,2.94,-.03,[[.07,0],[.10,.09],[.04,.18],[0,.40]],or,0,6);craft.sun(M,.01);pan11(M,[[-.90,2.0,1.45],[-.90,2.0,.02],[0,2.92,.02],[0,2.92,1.9]],ardoise,[-1,1,0]);pan11(M,[[.90,2.0,.02],[.90,2.0,1.45],[0,2.92,1.9],[0,2.92,.02]],ardoise,[1,1,0])})
 // La tourelle d'angle, portée par un cul-de-lampe.
 M.at(-X,0,0,0,()=>{const R9=.66;M.lathe(0,3.62,0,[[.04,-1.25],[.16,-1.12],[.30,-.72],[.52,-.30],[.74,-.06],[.76,.06]],pale,10,12);M.lathe(0,3.68,0,[[R9,0],[R9,5.86]],pierre,10,12);for(const y of [3.72,6.60,9.50])M.lathe(0,y,0,[[R9+.01,-.08],[R9+.10,-.04],[R9+.10,.06],[R9+.01,.08]],pale,10,12);M.lathe(0,9.56,0,[[R9+.32,-.12],[R9+.16,.06],[.52,1.0],[.26,2.35],[.04,3.75]],ardoise,4,12);M.lathe(0,9.52,0,[[R9,0],[R9+.31,-.10]],0x4a3a30,3,12);M.lathe(0,13.26,0,[[.05,0],[.11,.12],[.04,.24],[0,.80]],or,0,6)
  for(const [a,y] of [[-.15,5.1],[-1.35,5.1],[-.15,8.05],[-1.35,8.05]])M.at((R9+.005)*sin(a),y,-(R9+.005)*cos(a),-a,()=>craft.window(M,0,0,.34,1.02,r,{stone:true,cols:1,rows:4,frame:0x6b5640,sill:false}))})
 // Les flancs ne sont pas aveugles.
 for(const s of [-1,1])M.at(s*X,0,2.7,-s*PI/2,()=>{for(const y of [5.2,8.14])craft.window(M,s*.5,y,.86,y>6?1.2:1.9,r,{stone:true,cols:2,rows:3,frame:0x6b5640})})
 craft.bracketLamp(M,-.28,2.72,.40);const F=biens.liste.hotel?.F;if(F)M.at(U,0,0,0,()=>percer11(M,F,i0));return 14.1
}
{const P=2.62,s=sin(P),c=cos(P),D=square.r+.9,lieu=(u,z)=>[D*s+u*c+z*s,square.z+D*c-u*s+z*c],[px,pz]=lieu(1.04,0),[bx,bz]=lieu(0,-.40)
biens.ajouter('hotel',{
 nom:'L’hôtel des Colombes',prix:12000,q:'est',lieu:'Sur la Grande Place, près de l’arche',
 dit:'La plus belle façade de Heaumebourg. Un portail à colonnes, un balcon sur la place, un salon où l’on danserait à trente. Il attend quelqu’un qui le mérite.',
 porte:{x:px,z:pz,ry:P,c:0x1f3f5c},ecriteau:[-1.75,-.95,0],plaque:[0,3.20,-.60],poteau:false,
 banniere:[[lieu(-1.12,-.86)[0],4.36,lieu(-1.12,-.86)[1],P,.74,1.3],[lieu(1.12,-.86)[0],4.36,lieu(1.12,-.86)[1],P,.74,1.3]],
 cadre:{zoom:11.5,pitch:-.12,y:4.2,biais:.24,recul:3.6},
 pieces:{
  hotel:{titre:'Le vestibule de marbre',w:7.6,d:6.8,h:3.8,zoom:7.6,milieu:[0,-.6],plat:true,porte:{w:1.24,h:2.3,arc:true,c:0x1f3f5c},origine:{sol:'cabochonAzur',mur:'lambrisBlanc',bois:'lait',plafond:'caissons'},rai:[.72,-.55,.20],lights:[[-1.9,2.7,.6,11],[1.9,2.7,.6,11]],lustre:1.3,plafond:3.55,clou:1.9,
   cotes:{nord:{baies:[{u:0,w:1.9,h:2.65,pierre:true}],maconnerie:F=>arc9(F,0,1.9,2.65)},est:{},ouest:{},sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.5,y:1.95,w:1.1,h:1.6,dehors:false},{u:2.5,y:1.95,w:1.1,h:1.6,dehors:false}]}},
   fixes:[[-2.75,2.55,1.2,1.2],[2.75,2.55,1.2,1.2]],libres:[[0,-2.6,1.7,1.4],[0,2.5,2.1,1.5]],
   garnir(r){r.hauts=[];porche11(r,{mur:0xf0e3ca});plafond9(r);const M=new Mason(),o=livery();M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])M.at(s*2.75,0,2.55,0,()=>{ // deux colombes de marbre sur leurs piédestaux gardent l'escalier
      M.box(0,.09,0,.86,.18,.86,0xcbb795,10);M.box(0,.60,0,.66,.86,.66,0xf0e3ca,10,{skip:'u'});M.box(0,1.07,0,.82,.10,.82,0xfbf2de,10);M.at(0,1.12,0,s*.5,()=>{M.lathe(0,0,0,[[.20,0],[.23,.05],[.12,.12],[.09,.20]],0xf4ead6,10,12);M.ball(0,.42,0,.17,.24,.20,0xffffff,10,12,{rx:-.5});M.ball(0,.70,-.12,.095,.10,.10,0xffffff,10,10);M.lathe(0,.69,-.22,[[.026,0],[0,.08]],or11,0,6,{rx:-PI/2});for(const q of [-1,1])M.sheet([[q*.12,.55,-.02],[q*.34,.86,.08],[q*.30,.50,.20],[q*.16,.30,.16]],0xffffff,10);M.sheet([[-.10,.24,.18],[.10,.24,.18],[.13,.10,.42],[-.13,.10,.42]],0xffffff,10)})})
     // Un tapis d'escalier mène de la porte à la première marche.
     M.box(0,.012,.2,1.16,.016,5.6,o.main,9);for(const s of [-1,1])M.box(s*.52,.017,.2,.07,.012,5.6,o.hem,9)});M.build(town);for(const s of [-1,1])wall(r.x+s*2.75,r.z+2.55,.86,.86,false)}},
  hotel2:{titre:'Le grand salon',w:12.2,d:7.8,h:4.0,zoom:8.6,milieu:[0,-1.0],plat:true,origine:{sol:'hongrie',mur:'lambrisBleu',bois:'roi',plafond:'rinceaux',rideau:'aucun'},rai:[.20,-.56,-.80],lights:[[-3.4,2.9,.2,12],[3.4,2.9,.2,12]],lustre:1.6,plafond:3.75,clou:2.0,
   vue:[lieu(0,2.6)[0],lieu(0,2.6)[1],3.75,P+PI,'hotel coeur nord sud fond'],
   cotes:{nord:{fenetres:[{u:-4.7,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5],soleil:true,force:1.1},{u:-2.2,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5]},{u:4.7,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5]}],masques:[[-.0,3.2,0,1.8]],sansPoteaux:true},sud:{baies:[{u:0,w:1.9,h:2.65,pierre:true}],maconnerie:F=>arc9(F,0,1.9,2.65),sansPoteaux:true},est:{baies:[{u:1.2,w:1.4,h:2.5}],sansPoteaux:true},ouest:{sansPoteaux:true}},
   fixes:[[1.6,3.1,3.0,1.6]],libres:[[0,-3.0,2.1,1.6],[5.2,-1.2,1.5,1.7]],
   garnir(r){r.hauts=[];plafond9(r);cheminee11(r,1.6);wall(r.x+1.6,r.z+r.d/2-.35,2.5,.95,false)}},
  hotel3:{titre:'La chambre d’apparat',w:8.2,d:7.0,h:3.6,zoom:7.8,milieu:[0,-.6],plat:true,origine:{sol:'hongrieNoyer',mur:'millefleursRouge',bois:'roi',plafond:'ciel',rideau:'aucun'},rai:[.24,-.56,-.79],lights:[[-1.9,2.5,.8,11,true],[2.0,2.5,-.2,10]],lustre:1.2,plafond:3.4,clou:1.9,
   vue:[lieu(3.2,2.6)[0],lieu(3.2,2.6)[1],3.75,P+PI,'hotel coeur nord sud fond'],
   cotes:{nord:{fenetres:[{u:-2.4,y:1.95,w:1.4,h:2.3,cols:2,rangs:[-.4,.3],soleil:true},{u:2.4,y:1.95,w:1.4,h:2.3,cols:2,rangs:[-.4,.3]}]},est:{},ouest:{baies:[{u:-1.2,w:1.4,h:2.5}]},sud:{}},
   fixes:[],libres:[[-3.3,-1.2,1.5,1.7]],garnir(r){r.hauts=[];plafond9(r)}}},
 passages:[['hotel','nord',0,1.9,2.65,'monte','hotel2','sud',0,1.9,2.65,{pierre:true}],['hotel2','est',1.2,1.4,2.5,'porte','hotel3','ouest',-1.2,1.4,2.5,{dedans:true}]],
 meubles:{hotel:[{k:'armure',x:-3.2,z:.2,h:-PI/2},{k:'armure',x:3.2,z:.2,h:PI/2},{k:'candelabre',x:-1.55,z:2.75,h:0},{k:'candelabre',x:1.55,z:2.75,h:0}],
  hotel2:[{k:'tapis_orient',x:1.6,z:.7,h:0},{k:'fauteuil',x:.5,z:1.0,h:-.7},{k:'fauteuil',x:2.7,z:1.0,h:.7},{k:'harpe',x:-4.9,z:1.6,h:.4},{k:'banquette',x:-3.3,z:2.9,h:0},{k:'globe',x:-5.3,z:-2.4,h:0},{k:'table_nappe',x:-2.6,z:-1.0,h:0},{k:'candelabre',x:-.4,z:3.3,h:0},{k:'candelabre',x:3.6,z:3.3,h:0}],
  hotel3:[{k:'lit_dais',x:0,z:2.05,h:0},{k:'tapis_orient',x:0,z:-.7,h:0},{k:'commode',x:3.5,z:-.4,h:PI/2},{k:'gueridon',x:-1.7,z:2.7,h:0},{k:'paravent',x:-3.1,z:1.6,h:-PI/3},{k:'chandelles',x:1.6,z:2.9,h:0}]}
})}
const or11=0xe0a63c
//@@ biengrange.js
'use strict'
// La grange des Lices. Une grande grange dîmière au toit de chaume, juste derrière la clôture : on y serrait le foin des chevaux du tournoi.
// Les palefreniers ont leur écurie neuve de l'autre côté ; celle-ci est vide, sèche et solide. Dehors : au sud des Lices. Dedans : une halle à charpente ouverte, un fenil, une écurie.
function grange11(M,b){
 const F=b.F,r=dice(533),bois=0x5a3f2c,planche=0xb58450,mur=0xeedcb8,W=9.4,X=W/2,D=9.0,H=3.25,T9=5.35,i0=M.idx.length
 M.at(F.X,0,F.Z,F.ry,()=>{
  // Un soubassement de moellons, des murs de torchis entre de gros poteaux, un pignon de planches debout.
  M.box(0,.35,D/2,W+.16,1.5,D+.16,0xb7a283,2,{fade:.72,skip:'bu'});M.box(0,2.15,D/2,W,2.25,D,mur,1,{skip:'btu'});M.box(0,1.75,D-.03,W,3.1,.1,mur,1,{skip:'ftlru'})
  const haut=x=>H+T9*(1-abs(x)/X);for(const [z,f] of [[0,-1],[D,1]]){M.at(0,0,z,0,()=>{for(let i=0;i<16;i++){const x=-X+W*(i+.5)/16,l=W/16-.03,a=haut(x-l/2),e=haut(x+l/2);craft.face(M,[[x-l/2,H-.02,f*.02],[x+l/2,H-.02,f*.02],[x+l/2,e-.12,f*.02],[x-l/2,a-.12,f*.02]],[0,0,f],mixColor(planche,i%3?0x8a5f38:0xd0a068,.10*(i%4)),11)}craft.face(M,[[-X,H,f*.01],[X,H,f*.01],[0,H+T9-.1,f*.01]],[0,0,f],0x4a3222,3)})}
  const B=(x,y,w,h,o,z=-.06,d=.18)=>M.box(x,y,z,w,h,d,bois,3,{skip:'b',...o});B(0,H,W+.1,.30,{},-.08,.24);for(const x of [-4.55,-2.75,-1.32,1.32,2.75,4.55])B(x,(1.1+H)/2,.26,H-1.1,{skip:'btu'});B(0,1.16,W,.18);for(const s of [-1,1]){B(s*3.65,2.18,.16,2.35,{rz:s*-.72,skip:'btu'});B(s*2.02,2.2,.15,1.75,{rz:s*.62,skip:'btu'})}
  B(0,(H+H+T9)/2-.4,.22,T9-1.0,{skip:'btu'});B(0,5.35,5.2,.22);B(0,7.05,2.1,.18);for(const s of [-1,1]){B(s*1.5,4.3,.17,2.35,{rz:s*-.55,skip:'btu'});B(s*2.95,4.0,.18,1.3,{skip:'btu'})}
  // La porte du fenil, sa poutre, sa poulie, et le foin qui déborde.
  M.box(0,6.15,-.05,1.35,1.35,.08,0x2c2018,0,{skip:'b'});for(const s of [-1,1])M.at(s*1.0,6.15,-.13,0,()=>{for(let i=0;i<3;i++)M.box((i-1)*.22,0,0,.20,1.30,.05,planche,11,{skip:'b'});M.box(0,0,-.03,.72,.10,.04,bois,3,{rz:s*.9,skip:'b'})},{});for(let i=0;i<7;i++)M.ball(-.52+i*.17+.05*sin(i*3),5.62+.10*(i%3),-.16-.06*(i%2),.22,.17,.20,i%2?0xd9b45a:0xc49a44,9,6,{bump:.12});M.box(0,7.32,-.75,.18,.20,1.9,bois,3);M.box(0,6.98,-.52,.12,.95,.12,bois,3,{rx:-.85,skip:'tu'});M.cyl(0,7.08,-1.52,.14,.14,.09,iron,0,9,{rz:PI/2});M.strand([[0,6.98,-1.64],[.02,5.4,-1.62],[0,3.9,-1.64]],()=>.020,0xc3a878,9,4);M.lathe(0,3.62,-1.64,[[.0,.32],[.22,.16],[.27,-.02],[.20,-.20],[0,-.26]],0xd9bf8e,9,8)
  // Le porche : deux poteaux, un petit toit de chaume.
  for(const s of [-1,1]){M.box(s*1.28,1.45,-1.12,.19,2.9,.19,bois,3,{skip:'tu'});M.box(s*1.28,.10,-1.12,.36,.24,.36,limestone,2,{skip:'u'});M.box(s*1.28,2.86,-.58,.17,.18,1.3,bois,3,{skip:'b'});M.box(s*1.02,2.55,-1.12,.12,.72,.12,bois,3,{rz:s*.78,skip:'tu'})}M.box(0,2.92,-1.12,2.95,.18,.20,bois,3);M.at(0,3.02,-.62,0,()=>chaume11(M,2.6,1.15,1.05,{over:.32,front:.24,back:0,ep:.22,n:3}))
  // Deux fenêtres basses, des volets, et ce qui traîne autour d'une grange : derrière la clôture, pour que l'on longe la façade sans s'accrocher.
  for(const s of [-1,1])craft.window(M,s*3.65,1.98,.86,.92,r,{frame:bois,cols:2,rows:2,shutter:0x3f7d5a});M.at(0,0,D/2,0,()=>{for(const s of [-1,1])for(const z of [-2.4,.4,3.0])M.at(s*X,0,z,-s*PI/2,()=>{craft.window(M,0,2.35,.80,.80,r,{frame:bois,cols:2,rows:2});for(const q of [-1,1])M.box(q*1.25,(1.1+H)/2,-.05,.22,H-1.1,.14,bois,3,{skip:'btu'});M.box(0,H-.02,-.05,2.9,.22,.16,bois,3,{skip:'b'})})})
  M.at(0,H,D/2,0,()=>chaume11(M,W,D,T9,{over:.85,front:.72,back:.5,ep:.42}))
  // L'appentis de l'écurie, au couchant : tuiles, demi-porte, un crochet à harnais.
  M.at(X,0,3.4,0,()=>{M.box(1.55,1.05,1.6,3.1,2.3,5.2,mur,1,{skip:'lut',fade:.8});M.box(1.55,.20,1.58,3.2,.9,5.3,0xb7a283,2,{skip:'lbu',fade:.7});pan11(M,[[3.5,2.02,-1.4],[3.5,2.02,4.6],[-.1,3.35,4.6],[-.1,3.35,-1.4]],0xa8452d,[1,2,0]);craft.face(M,[[3.5,1.95,-1.4],[3.5,1.95,4.6],[-.1,3.25,4.6],[-.1,3.25,-1.4]],[-1,-2,0],0x4a3026,3);M.box(3.46,1.98,1.6,.10,.14,6.0,bois,3);M.at(1.75,0,-1.02,0,()=>{M.box(0,1.10,-.02,1.24,2.16,.06,0x2c2018,0,{skip:'b'});M.box(0,.62,-.08,1.14,1.12,.07,0x8c5a34,11,{skip:'b'});for(const v of [.22,1.02])M.box(0,v,-.13,1.10,.10,.04,bois,3,{skip:'b'});for(const s of [-1,1])M.box(s*.68,1.12,-.06,.16,2.24,.16,bois,3,{skip:'b'});M.box(0,2.26,-.07,1.6,.16,.18,bois,3,{skip:'b'});M.lathe(-1.05,1.62,-.10,[[.13,-.03],[.17,0],[.13,.03]],0x6a4027,9,10,{rx:PI/2,sz:1.3})})})
  // Au faîte, le pigeonnier et son coq ; un cheval de fer au bout du toit.
  M.at(0,H+T9+.05,D*.58,0,()=>{M.box(0,.42,0,.96,.90,.96,mur,1,{skip:'u'});for(const s of [-1,1])for(const q of [-1,1])M.box(s*.46,.42,q*.46,.13,.94,.13,bois,3,{skip:'tu'});for(const [x,z] of [[0,-.49],[-.49,0],[.49,0]])for(const q of [-.16,.16])M.box(x+(x?0:q),.52,z+(x?q:0),x?.03:.15,.20,x?.15:.03,0x2c2018,0);M.lathe(0,.88,0,[[.92,-.10],[.80,.06],[.42,.62],[.04,1.15]],0xa8452d,4,4,{from:PI/4});M.lathe(0,2.0,0,[[.04,0],[.09,.10],[.03,.20],[0,.42]],brass,0,6)})
  M.at(-5.35,0,.62,.2,()=>{craft.barrel(M,0,0,.95,0);M.disc(0,.86,0,.26,0x7fb0c4,0,12)});for(const [x,z,t] of [[5.35,.70,.1],[6.42,.80,-.2],[5.85,.74,.05]])M.at(x,t===.05?.62:0,z,t,()=>{M.box(0,.31,0,.98,.60,.62,0xdcbb5c,9,{fade:.76});for(const s of [-1,1])M.box(s*.28,.31,0,.035,.62,.64,0x9a6236,9)});M.at(2.75,1.25,-.22,0,()=>{for(let i=0;i<3;i++){const x=i*.20;M.cyl(x,.1,0,.018,.018,1.7,0x9a6a3c,3,5,{rz:.05*(i-1)});if(i<2)for(const q of [-.08,0,.08])M.box(x+q-.05*(i-1),1.08,0,.018,.30,.018,iron);else M.box(x-.05,1.0,0,.30,.10,.03,iron)}})
  percer11(M,F,i0);craft.bracketLamp(M,-1.62,2.30,.40)})
}
biens.ajouter('grange',{
 nom:'La grange des Lices',prix:1200,q:'lices',lieu:'Au sud des Lices, derrière la clôture',
 dit:'Trente pas de charpente sans un clou, un toit de chaume qui tient chaud en hiver et frais en été. Le foin sent encore bon.',
 porte:{x:-41.5,z:54,ry:PI,c:0x3f7d5a,arc:false},ecriteau:[-2.75,-1.25,0],plaque:[-1.18,1.75,-.09],
 banniere:[[-41.5-3.0,5.05,54.28,PI,.95,2.3],[-41.5+3.0,5.05,54.28,PI,.95,2.3]],
 cadre:{zoom:13,pitch:-.05,y:3.0,biais:.35,recul:5.2},
 facade:grange11,obstacles(b){wall(b.F.X,b.F.Z-4.6,9.4,9.0,7);for(const s of [-1,1]){const o=b.F.at(s*1.28,-1.12);post(o.x,o.z,.17)}},
 pieces:{
  grange:{titre:'La halle de la grange',w:10.6,d:8.6,h:3.4,haut:7.2,zoom:8.2,milieu:[0,-1.1],porte:{w:1.24,h:2.3,arc:false,c:0x3f7d5a},origine:{sol:'tomettes',mur:'chaux',bois:'brun'},rai:[.74,-.56,-.12],lights:[[-2.8,2.6,.8,12,true],[2.9,2.6,.3,11]],lustre:3.0,plafond:3.4,clou:1.9,crochet:()=>3.42,
   vue:[-41.5,49.4,.05,PI,'lices arene bourg faubourg'],vues:{est:'lices',ouest:'lices sud'},
   cotes:{...cotesCombles11({w:10.6,d:8.6,genou:3.4,pente:.74,sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-3.4,y:1.85,w:1.0,h:1.0},{u:3.4,y:1.85,w:1.0,h:1.0}],soubassement:true},nord:{fenetres:[{u:3.2,y:1.95,w:1.5,h:1.3,cols:3},{u:0,y:4.9,w:1.7,h:1.3,cols:3,soleil:true}],masques:[[-1.5,1.5,0,1.7]],baies:[{u:-3.6,w:1.2,h:2.3}]}}),est:{fenetres:[{u:-2.0,y:2.0,w:1.1,h:1.0,soleil:true},{u:1.8,y:2.0,w:1.1,h:1.0}]},ouest:{fenetres:[{u:2.4,y:2.0,w:1.1,h:1.0}],baies:[{u:-1.2,w:1.4,h:2.35}]}},
   fixes:[[0,3.65,2.8,1.5]],libres:[[0,-3.5,1.7,1.5],[-3.6,3.4,1.5,1.5],[-4.4,-1.2,1.4,1.7]],
   garnir(r){r.hauts=[];porche11(r,{mur:0xe6cfa8});combles11(r,{genou:3.4,pente:.74,fermes:[-2.5,.35,2.9],entrait:3.62,couche:28});cheminee(r,0);wall(r.x,r.z+r.d/2-.3,2.4,.9,false)}},
  grange2:{titre:'Le fenil',w:7.0,d:8.0,h:1.25,haut:4.6,zoom:7.4,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[.10,-.58,-.80],lights:[[0,2.7,-1.6,10,true],[0,2.6,2.0,9]],lustre:.9,plafond:2.75,clou:1.6,crochet:()=>2.84,
   vue:[-41.5,49.6,4.2,0,'lices sud nord coeur allee est ouest hotel faubourg'],
   cotes:cotesCombles11({w:7.0,d:8.0,genou:1.25,pente:1.0,nord:{fenetres:[{u:0,y:1.75,w:1.8,h:1.7,cols:3,soleil:true}]},sud:{baies:[{u:0,w:1.2,h:2.2}]}}),fixes:[[-2.5,2.6,1.7,1.9]],libres:[[0,-3.3,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.25,pente:1.0,fermes:[-1.4,1.5],entrait:2.9});const M=new Mason();M.at(r.x-2.55,0,r.z+2.65,0,()=>{ // un tas de foin où l'on s'enfonce, la fourche dedans
     M.ball(0,.06,0,1.15,.80,1.15,0xd9b45a,9,16,{bump:.13,cap:PI*.52});M.ball(.62,.02,-.55,.70,.46,.66,0xc9a047,9,12,{bump:.15,cap:PI*.52});for(let i=0;i<26;i++){const v=i*2.4,q=.5+.7*((i*37)%10)/10;M.strand([[q*sin(v),.55-.3*q,q*cos(v)],[q*sin(v)*1.12,.62-.3*q,q*cos(v)*1.12]],()=>.009,i%2?0xe8c870:0xb98f3a,0,3)}M.cyl(.35,.95,-.25,.020,.020,1.5,0x9a6a3c,3,6,{rz:-.32,rx:.12});});M.build(town);wall(r.x-2.5,r.z+2.7,1.7,1.7,false)}},
  grange3:{titre:'L’écurie',w:6.4,d:6.6,h:2.9,zoom:6.9,milieu:[0,-.7],plat:true,origine:{sol:'dalles',mur:'chaux',bois:'brun'},rai:[-.70,-.56,-.2],lights:[[-1.6,2.3,.2,10,true],[1.6,2.3,-.6,9]],lustre:.7,plafond:2.75,clou:1.7,
   vue:[-36.2,49.2,.05,PI,'lices arene bourg faubourg'],vues:{ouest:'lices sud coeur'},
   cotes:{nord:{fenetres:[{u:-1.6,y:2.05,w:.9,h:.7},{u:1.6,y:2.05,w:.9,h:.7}]},est:{baies:[{u:.6,w:1.4,h:2.35}]},ouest:{fenetres:[{u:.9,y:1.9,w:1.1,h:.95,soleil:true}]},sud:{}},
   fixes:[[-1.6,2.35,2.4,1.6],[1.6,2.35,2.4,1.6]],libres:[[2.4,-.6,1.4,1.7]],
   garnir(r){r.hauts=[];plafond9(r);const M=new Mason(),b9=0x7a4f2e,c=0xb07a45;M.at(r.x,0,r.z,0,()=>{ // deux stalles, leurs mangeoires, le foin au râtelier
     for(const x of [-3.05,0,3.05]){const e=abs(x)>1?.06:.12;M.box(x,.62,2.15,e,1.20,2.2,c,11,{skip:'u'});M.box(x,1.26,2.15,e+.07,.09,2.24,b9,3);M.box(x,.80,1.05,.17,1.60,.17,b9,3,{skip:'u'});M.ball(x,1.68,1.05,.10,.11,.10,brass,0,9)}
     for(const s of [-1,1])M.at(s*1.55,0,3.0,0,()=>{M.box(0,.42,0,2.7,.10,.50,b9,3);M.box(0,.68,-.24,2.7,.46,.07,c,11);M.box(0,.68,.22,2.7,.46,.06,c,11);for(let i=0;i<7;i++)M.ball(-1.1+i*.36,.84,0,.27,.14,.22,i%2?0xd9b45a:0xc49a44,9,7,{bump:.12});M.box(0,1.18,.02,2.4,.07,.07,b9,3);M.box(0,1.78,-.26,2.4,.07,.07,b9,3);for(let i=0;i<10;i++)M.box(-1.08+i*.24,1.48,-.12,.03,.66,.03,b9,3,{rx:-.44});for(let i=0;i<6;i++)M.ball(-1.0+i*.4,1.50,.02,.24,.20,.17,i%2?0xd9b45a:0xc9a24c,9,7,{bump:.12});for(let i=0;i<5;i++)M.box(-.9+i*.44,.012,-1.1,.36,.014,1.5,i%2?0xd2ad5a:0xc39c48,9,{ry:.1*(i%3-1)})})
    });M.build(town);const S9=new Mason();S9.at(r.x-1.6,0,r.z-r.d/2,PI,()=>{const M=S9 // la sellerie, au mur du sud : des brides, des colliers, un fer porte-bonheur
     {M.box(0,1.62,-.05,2.1,.13,.07,b9,3);for(let i=0;i<5;i++){M.cyl(-.84+i*.42,1.60,-.14,.018,.018,.16,brass,0,6,{rx:PI/2});if(i%2)M.lathe(-.84+i*.42,1.36,-.13,[[.13,-.012],[.15,0],[.13,.012]],0x6a3a20,9,14,{rx:PI/2,sz:1.6});else M.strand([[-.84+i*.42,1.58,-.18],[-.92+i*.42,1.1,-.12],[-.84+i*.42,.86,-.12],[-.76+i*.42,1.1,-.12],[-.84+i*.42,1.58,-.18]],()=>.014,0x4a2a18,9,5)}M.lathe(0,2.12,-.05,[[.10,-.022],[.155,-.022],[.155,.022],[.10,.022]],0x9aa4b4,0,14,{rx:PI/2,arc:PI*1.55,from:PI*.225})}});S9.build(r.murs.sud);for(const s of [-1,1])wall(r.x+s*1.55,r.z+3.0,2.7,.6,false);for(const x of [-3.05,0,3.05])wall(r.x+x,r.z+2.1,.16,2.2,false)}}},
 passages:[['grange','nord',-3.6,1.2,2.3,'monte','grange2','sud',0,1.2,2.2],['grange','ouest',-1.2,1.4,2.35,'porte','grange3','est',.6,1.4,2.35,{dedans:true}]],
 meubles:{grange:[{k:'banquet',x:2.1,z:.1,h:PI/2},{k:'banc',x:2.1,z:1.3,h:0},{k:'banc',x:2.1,z:-1.1,h:PI},{k:'tonneau',x:4.6,z:3.5,h:0},{k:'tonneau',x:3.7,z:3.6,h:0},{k:'roue_chariot',x:-1.9,z:3.3,h:0}],
  grange2:[{k:'lit',x:1.9,z:1.6,h:0},{k:'coffre',x:-2.4,z:-1.2,h:-PI/2},{k:'tapis_prairie',x:0,z:-.6,h:0}],grange3:[{k:'tonneau',x:-2.5,z:-1.6,h:0}]}
})
//@@ bienhalle.js
'use strict'
// La halle aux Voiles. Une grande maison de bois bleu posée sur l'eau, entre le ponton des pêcheurs et la cale : on y taillait et l'on y séchait les voiles du port.
// Le dernier voilier a déménagé près du chantier naval, plus large. Ici restent une barque pendue aux poutres, l'odeur du goudron, et la mer sous le plancher.
// Deux barques changent d'amarre pour lui laisser la place : on les déplace avant que quais.js ne les bâtisse.
{const bouge=(i,x,z,j,a,b)=>{const f=fleet[i],h=shores.hulls.find(q=>q[0]===f[0]&&q[1]===f[1]);if(h){h[0]=x;h[1]=z}f[0]=x;f[1]=z;const q=ties.find(q=>q[0]===i);if(q){q[1]=a;q[2]=b}}
 bouge(3,49.1,79.6,0,50.75,78.3);bouge(5,48.2,83.9,0,46.6,84.6)
 for(const x of [36.7,39.4,41.95,44.5])for(const z of [78.65,83.75])shores.rounds.push([x,z,.19])
 // La chaîne du quai s'ouvre devant la porte, entre la bitte et la borne.
 const X=35.56,B=bornage.find(q=>q.nom==='Chaîne du quai'&&q.pts[0][1]===77.5);if(B&&leve9(X,(77.5+B.pts[1][1])/2)){const fin=B.pts[1][1];bornage.splice(bornage.indexOf(B),1);borne9('Chaîne du quai','quai',[[X,77.5],[X,80.1]],.16,.8);borne9('Chaîne du quai','quai',[[X,82.2],[X,fin]],.16,.8)}}
const maison11h={W:5.7,D:8.4,H:2.95,T:3.3}
function halle11(M,b){
 const {W,D,H,T}=maison11h,F=b.F,r=dice(811),bleu=0x3f7593,clair=0xeadfc6,bois=0x6b5238,toit=0x707c88,rouge=0xc5482f,X=W/2,i0=M.idx.length
 M.at(F.X,F.y,F.Z,F.ry,()=>{
  // Douze pieux dans l'eau, leurs croix, et le plancher.
  for(const z of [.35,3.0,5.6,8.15]){for(const u of [-2.55,0,2.55])M.cyl(u,-1.45,z,.18,.15,2.7,0x54412f,3,7,{open:true});for(const s of [-1,1])M.box(s*1.27,-.62,z,2.7,.13,.09,0x54412f,3,{rz:s*.33,skip:'lr'})}for(const s of [-1,1])M.box(s*2.55,-.24,D/2,.20,.22,D+.3,0x54412f,3);M.box(0,-.04,D/2,W+.30,.22,D+.30,bois,11,{fade:.8})
  // Des clins bleus passés par le sel, des angles et des lisses blanchis.
  M.box(0,.07+H/2,D/2,W,H,D,bleu,11,{skip:'tu',fade:.84});for(const s of [-1,1])for(const z of [0,D])M.box(s*(X-.04),.07+H/2,z,.22,H,.22,clair,3,{skip:'tu'});for(const [z,k] of [[-.02,'b'],[D+.02,'f']]){M.box(0,H+.02,z,W+.12,.20,.14,clair,3,{skip:k});M.box(0,.16,z,W+.1,.20,.12,clair,3,{skip:k})}
  // Le pignon de la rue : porte de levage, poutre et palan, une ancre blanche peinte sur les vantaux.
  // Sur la mer, une grande baie, la porte de la terrasse, un œil-de-bœuf dans le pignon.
  M.at(0,0,D,PI,()=>{craft.window(M,1.05,1.72,2.35,1.45,r,{frame:clair,cols:5,rows:3});M.box(-1.62,1.24,-.03,1.12,2.22,.06,rouge,11,{skip:'b'});for(const s of [-1,1])M.box(-1.62+s*.62,1.24,-.05,.13,2.3,.12,clair,3,{skip:'b'});M.box(-1.62,2.42,-.05,1.42,.14,.13,clair,3,{skip:'b'});M.box(-1.62,1.72,-.07,.62,.62,.02,0x6f7d92,0,{glow:.8,skip:'b'});M.lathe(0,H+1.35,-.03,[[.40,-.03],[.52,-.03],[.52,.05],[.40,.05]],clair,3,12,{rx:PI/2});M.cyl(0,H+1.35,-.03,.41,.41,.02,0x6f7d92,0,12,{rx:-PI/2,glow:.8,flat:true});for(const v of [0,PI/2])M.box(0,H+1.35,-.06,.80,.05,.03,clair,3,{rz:v,skip:'b'})})
  M.at(0,H+1.08,-.04,0,()=>{for(const s of [-1,1]){M.box(s*.36,0,0,.68,1.34,.07,rouge,11,{skip:'b'});M.box(s*.78,0,-.01,.13,1.56,.11,clair,3,{skip:'b'})}M.box(0,.74,-.01,1.72,.14,.13,clair,3,{skip:'b'});M.box(0,-.74,-.03,1.72,.12,.18,clair,3,{skip:'b'});const c=0xf6ead0;M.box(0,-.05,-.045,.065,.74,.02,c,0,{skip:'b'});M.box(0,.20,-.045,.36,.06,.02,c,0,{skip:'b'});M.lathe(0,.39,-.045,[[.055,-.01],[.09,-.01],[.09,.01],[.055,.01]],c,0,10,{rx:PI/2});M.lathe(0,-.18,-.045,[[.25,-.01],[.31,-.01],[.31,.01],[.25,.01]],c,0,10,{rx:PI/2,arc:PI,from:PI/2});for(const s of [-1,1])M.sheet([[s*.36,-.14,-.056],[s*.20,-.19,-.056],[s*.33,-.30,-.056]],c,0)})
  M.box(0,H+2.16,-.62,.17,.19,1.6,bois,3);M.box(0,H+1.90,-.36,.11,.70,.11,bois,3,{rx:-.80,skip:'tu'});M.cyl(0,H+1.98,-1.24,.13,.13,.09,iron,0,9,{rz:PI/2});M.strand([[0,H+1.90,-1.35],[.02,H+.3,-1.34],[0,1.0+H*.45,-1.35]],()=>.018,0xc3a878,9,4);M.at(0,.78+H*.45,-1.35,0,()=>{M.lathe(0,0,0,[[.0,.24],[.15,.18],[.17,-.12],[.0,-.17]],0xe6d3a8,9,8);M.strand([[-.14,.05,0],[0,.24,.02],[.14,.05,0]],()=>.014,0x9a7a48,9,4)})
  // Deux fenêtres, leurs bouées de liège ; un banc de voilier.
  for(const s of [-1,1]){craft.window(M,s*1.86,1.80,.86,1.12,r,{frame:clair,cols:2,rows:3});for(let i=0;i<3;i++){const y=2.62-.05*i;M.ball(s*(2.52),1.05+i*.36,-.17,.10,.13,.10,[0xe9b23a,rouge,0xf6ead0][(i+(s>0))%3],0,7)}M.cyl(s*2.52,1.55,-.12,.010,.010,1.5,0xc3a878,9,3,{open:true})}
  for(const s of [-1,1])M.at(s*X,0,D/2,-s*PI/2,()=>{for(const u of [-2.3,2.0]){craft.window(M,u,1.80,1.0,1.05,r,{frame:clair,cols:2,rows:3});}
    if(s>0){ // du côté du ponton, une voile rousse sèche sur sa vergue
     M.cyl(-.15,2.74,-.26,.045,.045,2.5,bois,3,6,{rz:PI/2});for(let i=0;i<4;i++){const a=-1.25+i*.55,e=a+.55,k=v=>-.30-.10*sin(PI*(v+1.25)/2.2);M.sheet([[a,2.70,-.27],[e,2.70,-.27],[e,.55+.12*i,k(e)],[a,.43+.12*i,k(a)]],i%2?0xb5542f:0xc0613a,9)}
    }else{craft.net(M,[-1.25,2.62,-.16],[1.15,2.62,-.16],1.55,{belly:.16,c:0x6f8f86});for(let i=0;i<3;i++)M.at(3.35+i*.22,1.45,-.12,0,()=>{M.cyl(0,0,0,.026,.026,2.5,0xd9b77e,3,5,{rz:.03*(i-1)});M.box(.03*(1-i),1.28,0,.15,.55,.03,i%2?0x2f7391:0xe9b23a,3,{skip:'b'})})}})
  // Un toit de bardeaux gris, un lanterneau d'aération, un poisson de laiton au vent.
  M.at(0,H+.10,D/2,0,()=>pignon11(M,W,D,T,toit,{over:.46,front:.60,back:.55,bois:clair,rive:.20,mur:bleu,couche:11,deux:true}));M.at(0,H+T-.12,D*.60,0,()=>{M.box(0,.30,0,.92,.62,1.5,bleu,11,{skip:'u'});for(const s of [-1,1])for(let i=0;i<4;i++)M.box(s*.47,.14+i*.13,0,.04,.05,1.30,clair,3,{rz:s*.5});M.at(0,.62,0,0,()=>pignon11(M,.92,1.5,.52,toit,{over:.18,front:.18,back:.18,bois:clair,mur:bleu,couche:11,rive:.09}))})
  M.cyl(0,H+T+1.45,D*.60,.018,.018,.9,iron,0,5,{open:true});M.at(0,H+T+1.92,D*.60,.7,()=>{M.sheet([[-.42,0,0],[-.18,.14,0],[.12,.13,0],[.34,.02,0],[.12,-.12,0],[-.18,-.11,0]],brass,0);M.sheet([[-.38,0,0],[-.62,.16,0],[-.56,0,0],[-.62,-.16,0]],brass,0)})
  craft.bracketLamp(M,-1.12,2.62,.40);percer11(M,F,i0)})
}
// La terrasse, sur l'arrière : elle se bâtit à part, pour ne pas se voir elle-même quand on s'y tient.
function terrasse11(M,b){
 const {W,D}=maison11h,F=b.F,bois=0x6b5238,X=W/2
 M.at(F.X,F.y,F.Z,F.ry,()=>{M.box(0,-.04,D+1.55,W,.20,3.0,bois,11,{fade:.8});for(const u of [-2.6,0,2.6]){M.cyl(u,-1.45,D+2.8,.17,.15,2.7,0x54412f,3,7,{open:true});M.box(u,.52,D+2.96,.13,1.12,.13,0xeadfc6,3,{skip:'u'})}for(const s of [-1,1]){M.box(s*(X-.06),.52,D+1.5,.12,1.12,.12,0xeadfc6,3,{skip:'u'});for(const y of [.55,1.02])M.box(s*(X-.06),y,D+1.55,.07,.08,2.9,bois,3)}for(const y of [.55,1.02])M.box(0,y,D+2.96,W,.08,.07,bois,3)})
}
biens.ajouter('halle',{
 nom:'La halle aux Voiles',prix:2500,q:'quai',lieu:'Sur pilotis, au quai des Mouettes',
 dit:'On entend l’eau sous le plancher et les drisses qui claquent dehors. Ouvre la porte du fond : il n’y a plus que la terrasse, et la mer.',
 porte:{x:36.35,z:81.2,ry:PI/2,y:quayLevel,c:0xc5482f,arc:false},ecriteau:{u:1.86,y:3.02,z:-.12},plaque:[-1.19,1.98,-.04],
 banniere:[[36.35-.30,quayLevel+3.0+1.62,81.2-1.35,PI/2,.62,1.75],[36.35-.30,quayLevel+3.0+1.62,81.2+1.35,PI/2,.62,1.75]],
 cadre:{zoom:11,pitch:-.03,y:2.3,biais:.38,recul:3.8},facade:halle11,cache:'halle3',sauf:x=>x>44.9,terrasse:terrasse11,cacheTerrasse:'halle3', // de la terrasse, on ne voit la halle que lorsqu'on se retourne vers elle
 obstacles(b){wall(36.35+4.25,81.2,8.5,5.7,7)},
 pieces:{
  halle:{titre:'La halle aux Voiles',w:8.4,d:10.0,h:3.1,haut:6.3,zoom:8.2,milieu:[0,-1.3],porte:{w:1.24,h:2.3,arc:false,c:0xc5482f},origine:{sol:'blanchi',mur:'lambris',bois:'clair'},rai:[.16,-.52,-.84],lights:[[-2.2,2.7,.8,11],[2.2,2.7,-.4,11]],lustre:2.7,plafond:3.2,clou:1.85,crochet:()=>3.12,
   vue:[41.35,81.2,-1.44,PI/2,'mer quai large front hauts'],vues:{est:'mer quai large front',ouest:'mer quai front hauts',sud:'quai front'},
   cotes:{...cotesCombles11({w:8.4,d:10.0,genou:3.1,pente:.76,sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.6,y:1.85,w:1.0,h:1.15},{u:2.6,y:1.85,w:1.0,h:1.15}]},nord:{fenetres:[{u:-1.55,y:1.85,w:3.3,h:1.75,cols:6,rangs:[-.33,.33],soleil:true,force:1.2},{u:0,y:4.7,w:1.4,h:1.0,cols:3}],baies:[{u:2.55,w:1.3,h:2.3}]}}),est:{fenetres:[{u:-2.6,y:1.9,w:1.2,h:1.1},{u:1.6,y:1.9,w:1.2,h:1.1}]},ouest:{fenetres:[{u:-1.4,y:1.9,w:1.2,h:1.1}],baies:[{u:2.9,w:1.2,h:2.3}]}},
   fixes:[],libres:[[0,-4.2,1.7,1.5],[2.55,4.2,1.6,1.5],[-3.3,2.9,1.5,1.5]],
   garnir(r){r.hauts=[];porche11(r,{mur:0x7fa3b5,couche:11});combles11(r,{genou:3.1,pente:.76,fermes:[-3.0,.4,3.6],entrait:3.32,couche:28})
    const g=group(town);g.userData={plan:[0,-1,0,-3.7]};r.hauts.push(g);const M=new Mason();M.at(r.x+1.9,4.02,r.z-1.2,.06,()=>{buildSmack(M,{L:1.95,W:.60,H:.46,c:0xe9b23a,band:0x2f7391,mast:false,load:0,seed:5});for(const z of [-1.35,1.35])for(const s of [-1,1])M.strand([[s*.52,.32,z],[s*.30,.9,z],[s*.12,1.5,z]],()=>.016,0xc3a878,9,4)});M.build(g) // la barque pendue aux entraits
    const N=new Mason(),D=r.d/2;N.at(r.x+r.w/2,0,r.z,PI/2,()=>{for(let i=0;i<5;i++){const x=-.2-i*.34;N.cyl(x+.35,1.86,-.10,.020,.020,.20,brass,0,6,{rx:PI/2});for(let k=0;k<3;k++)N.lathe(x+.35,1.62,-.07-k*.045,[[.17-.012*k,-.022],[.20-.012*k,0],[.17-.012*k,.022]],i%2?0xcdb081:0xb58f58,9,12,{rx:PI/2,sz:1.25})}});N.build(r.murs.est)}},
  halle2:{titre:'Le grenier à voiles',w:6.8,d:8.4,h:1.2,haut:4.6,zoom:7.5,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[.10,-.56,-.82],lights:[[0,2.7,-1.8,10,true],[0,2.7,2.1,10]],lustre:.9,plafond:2.75,clou:1.6,crochet:()=>2.84,
   vue:[41.0,81.2,2.1,PI/2,'mer quai large front hauts'],vues:{est:'mer quai large front',ouest:'mer quai front hauts'},
   cotes:cotesCombles11({w:6.8,d:8.4,genou:1.2,pente:1.02,lucarnes:[[1,1.4,.66,2.45],[-1,1.4,.66,2.45]],nord:{fenetres:[{u:0,y:1.85,w:2.6,h:1.7,cols:5,soleil:true,force:1.2}]},sud:{baies:[{u:0,w:1.2,h:2.2}]}}),fixes:[],libres:[[0,-3.5,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.2,pente:1.02,lucarnes:[[1,1.4,.66,2.45],[-1,1.4,.66,2.45]],fermes:[-1.6,3.0],entrait:2.9})}},
  halle3:{titre:'La terrasse sur la mer',w:8.4,d:5.2,h:2.95,dehors:true,jardin:true,zoom:7.8,milieu:[0,-.4],origine:{sol:'blanchi',mur:'lambris',bois:'clair'},rai:[0,-1,0],lights:[[-2.4,2.2,-2.2,0],[2.4,2.2,-2.2,0]],libres:[[1.62,-1.8,1.6,1.4]],fixes:[],
   vue:[47.45,81.2,-1.42,PI/2,'mer quai large front hauts'],
   cotes:{nord:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},est:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},ouest:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},sud:{haut:()=>2.95,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-1.62,w:1.3,h:2.3}]}}, // là où s'ouvre la porte rouge de la façade, et du même côté que dans la halle
   garnir(r){const M=new Mason(),X=r.w/2,Z=r.d/2,clair=0xeadfc6,bois=0x8a6a48,bleu=0x3f7593;M.at(r.x,0,r.z,0,()=>{ // une main courante, deux lisses, et des cordages entre les poteaux
      const poteaux=[];for(let i=0;i<=4;i++)poteaux.push([-X+.1+i*(2*X-.2)/4,Z-.1]);for(const s of [-1,1])for(const z of [-Z+.1,-Z/3,Z/3])poteaux.push([s*(X-.1),z]);for(const [x,z] of poteaux){M.box(x,.55,z,.15,1.14,.15,clair,3,{skip:'u'});M.ball(x,1.17,z,.085,.07,.085,clair,3,8);M.cyl(x,-1.4,z,.17,.15,2.6,0x54412f,3,7,{open:true})}
      for(const y of [.50,1.04]){M.box(0,y,Z-.1,2*X-.2,.09,.08,bois,3);for(const s of [-1,1])M.box(s*(X-.1),y,0,.08,.09,2*Z-.2,bois,3)}M.box(0,-.14,0,2*X+.1,.24,2*Z+.1,0x6b5238,3,{skip:'t'})
      // Une échelle descend à la barque, une bouée de sauvetage au poteau, un fanal à l'angle.
      M.at(X-1.5,0,Z+.05,0,()=>{for(const s of [-1,1])M.box(s*.24,-.6,.06,.06,1.6,.06,bois,3);for(let i=0;i<5;i++)M.box(0,.02-i*.28,.06,.5,.05,.05,bois,3)});M.lathe(-X+.16,.70,.55,[[.20,-.05],[.28,-.05],[.28,.05],[.20,.05]],0xf6ead0,9,16,{rz:PI/2});for(let i=0;i<4;i++)M.at(-X+.16,.70,.55,0,()=>M.box(0,.24*cos(i*PI/2+.7),.24*sin(i*PI/2+.7),.12,.11,.11,0xc5482f,9,{rx:i*PI/2+.7}));M.box(-X+.1,1.75,Z-.1,.11,1.3,.11,bois,3);M.at(-X+.1,2.55,Z-.1,0,()=>craft.lampBody(M,0,0,0,1.05))});M.build(town)
      // Le mur du fond est celui de la halle : clins bleus, angles blancs, la fenêtre de l'atelier.
      const N=new Mason(),r1=dice(77);N.at(r.x,0,r.z-Z,PI,()=>{const u=-1.62,H=2.95;for(const [a,b,y0,y1] of [[-X,u-.65,0,H],[u+.65,X,0,H],[u-.65,u+.65,2.3,H]])N.box((a+b)/2,(y0+y1)/2,.03,b-a,y1-y0,.10,bleu,11,{skip:'b'});for(const x of [-X+.1,X-.1])N.box(x,H/2,-.04,.22,H,.16,clair,3,{skip:'b'});N.box(0,H+.04,-.02,2*X+.1,.18,.24,clair,3);for(const s of [-1,1])N.box(u+s*.74,1.2,-.05,.16,2.4,.12,clair,3,{skip:'b'});N.box(u,2.42,-.05,1.66,.18,.14,clair,3,{skip:'b'});N.at(1.62,1.85,-.03,0,()=>craft.window(N,0,0,3.0,1.6,r1,{frame:clair,cols:6,rows:3}));craft.bracketLamp(N,-.40,2.45,.42)});N.build(r.murs.sud)
      for(const [x,z,w,d] of [[0,Z-.05,2*X,.22],[X-.05,0,.22,2*Z],[-X+.05,0,.22,2*Z]])wall(r.x+x,r.z+z,w,d,false)}}},
 passages:[['halle','ouest',2.9,1.2,2.3,'monte','halle2','sud',0,1.2,2.2],['halle','nord',2.55,1.3,2.3,'porte','halle3','sud',-1.62,1.3,2.3,{retour:{dedans:true}}]],
 meubles:{halle:[{k:'etabli',x:-3.3,z:-.6,h:-PI/2},{k:'grande_table',x:.6,z:1.4,h:0},{k:'banc',x:.6,z:2.5,h:0},{k:'tonneau',x:3.5,z:2.2,h:0},{k:'casier',x:-3.4,z:-3.6,h:-PI/2}],halle2:[{k:'lit',x:-2.1,z:2.6,h:0},{k:'coffre',x:2.4,z:-1.6,h:PI/2},{k:'tapis_lis',x:0,z:1.2,h:0}],halle3:[{k:'banc',x:-1.0,z:-2.0,h:PI}]}
})
// Les pas dorés du plan s'arrêtent devant la porte, au lieu de couper entre les nasses.
{const i=links.findIndex(l=>l[0]==='quainord'&&l[1]==='quaifin');if(i>=0){links.splice(i,1);nodes.halle11=[32.6,81.2];links.push(['quainord','halle11'],['halle11','quaifin'])}}
//@@ bienmoulin.js
'use strict'
// Le moulin de la Butte. Ses ailes tournaient déjà au-dessus des Lices ; elles regardent maintenant la ville, et l'on peut enfin y monter.
// Le meunier moud désormais au nouveau moulin, de l'autre côté de la colline. Les roues, elles, n'ont jamais cessé de tourner.
// On y va par un portillon dans la barrière du couchant et un chemin de pierres plates : aucun terrain à refaire, la marche se passe derrière le voile.
// Dehors : decor.js laisse la place (moulin11). Dedans : la chambre des meules, puis celle du rouet, sous la calotte ; tout s'y engrène (vivre).
const butte11={x:-66,y:3.2,z:92,ry:-.72,moyeu:7.35} // le sol du moulin ; d'où soufflent les ailes ; hauteur du moyeu
function moulin11(){
 const M=new Mason(),r=dice(607),{x,y,z,ry,moyeu}=butte11,bois=0x6a4a32,clair=0xa97a4c,blanc=0xf6ebd2,pierre=0xc2ae8e
 M.ball(x,-1,z,13,4.6,11,0xa3bf63,8,18,{shade:.12})
 M.at(x,y,z,ry,()=>{
  // Un pied de moellons, un fût blanchi qui se resserre, deux cordons.
  M.lathe(0,0,0,[[2.86,-1.8],[2.70,0],[2.52,1.45]],pierre,2,16,{fade:.7});M.lathe(0,0,0,[[2.44,1.4],[2.06,4.6],[1.86,6.45]],blanc,1,16);M.lathe(0,1.46,0,[[2.44,-.09],[2.60,-.02],[2.44,.08]],limestone,10,16);M.lathe(0,6.42,0,[[1.86,-.14],[2.04,-.04],[2.04,.10],[1.90,.12]],bois,3,16)
  // La galerie, d'où l'on tendait la toile des ailes. Elle s'ouvre devant la porte, à main gauche de qui monte le chemin (v11 : son angle, compté du devant).
  const v11=PI/4,rampe=(f)=>M.at(0,1.68,0,-v11,f)
  M.lathe(0,1.62,0,[[2.40,-.02],[3.40,-.02],[3.42,.07],[2.40,.08]],clair,11,16);for(let i=0;i<16;i++){const a=i*tau/16;if(i%2===0)M.at(0,0,0,-a,()=>M.box(0,1.12,-2.96,.12,1.15,.12,bois,3,{rx:-.70,skip:'tu'}));if(i===2)continue;M.box(3.30*sin(a),2.16,-3.30*cos(a),.09,1.0,.09,bois,3,{ry:-a,skip:'tu'})}for(const v of [2.18,2.62])M.lathe(0,v,0,[[3.27,-.035],[3.34,-.035],[3.34,.035],[3.27,.035]],clair,3,14,{from:v11+tau/16,arc:tau*14/16})
  // La porte, l'échelle de meunier qui y monte, une lanterne éteinte de jour ; cinq fenêtres, dont une au-dessus de la porte.
  rampe(()=>{M.box(0,1.0,-2.36,1.02,2.0,.12,0x2f6f86,11,{skip:'b'});for(const s of [-1,1])M.box(s*.60,1.02,-2.38,.17,2.12,.24,limestone,2,{skip:'b'});M.box(0,2.14,-2.36,1.42,.20,.28,limestone,2,{skip:'b'});for(const v of [.45,1.5])M.box(0,v,-2.44,.92,.07,.03,iron,0,{skip:'b'});M.ball(.32,1.02,-2.46,.045,.045,.045,brass,0,7)
   for(const s of [-1,1]){M.box(s*.43,-.90,-4.05,.08,2.30,.20,bois,3,{rx:.64,skip:'tu'});M.box(s*.43,.02,-3.98,.06,2.05,.06,clair,3,{rx:.64});M.box(s*.43,-.98,-4.72,.08,1.30,.08,bois,3)}for(let i=0;i<7;i++)M.box(0,-.13-i*.25,-3.50-i*.186,.80,.05,.24,clair,3)})
  for(const [a,h] of [[-.62,3.4],[.79,5.1],[2.5,4.4],[-.05,5.1],[2.0,3.3]]){const R=2.44-(h-1.4)*.115;M.at(R*sin(a),h,-R*cos(a),-a,()=>craft.window(M,0,0,.54,.78,r,{frame:bois,cols:2,rows:2,shutter:a<-.5?0x2f6f86:null}))}
  // La calotte de bardeaux, sa lucarne arrière, la queue qui l'orientait au vent.
  M.lathe(0,6.5,0,[[2.20,-.10],[2.12,.28],[1.86,1.10],[1.30,1.78],[.62,2.18],[.05,2.34]],0x7d6a58,4,16);M.lathe(0,8.80,0,[[.05,0],[.10,.10],[.04,.20],[0,.42]],brass,0,6);M.box(0,moyeu,-1.75,1.10,1.10,.5,bois,3);M.cyl(0,moyeu,-2.35,.20,.17,1.5,bois,3,9,{rx:PI/2});M.lathe(0,moyeu,-3.05,[[.0,-.10],[.24,-.06],[.24,.14],[.10,.18]],iron,0,9,{rx:PI/2})
  M.box(0,4.0,3.36,.17,7.0,.17,bois,3,{rx:-.52,skip:'tu'});for(const s of [-1,1])M.box(s*.42,5.6,2.4,.10,3.2,.10,bois,3,{rx:-.60,rz:s*.24,skip:'tu'});M.lathe(0,.55,5.02,[[.30,-.10],[.34,0],[.30,.10]],bois,3,10,{rx:PI/2})
  // Une meule usée contre le mur, des sacs, une charrette à bras.
  M.lathe(1.62,.52,-2.62,[[.10,-.10],[.62,-.10],[.62,.10],[.10,.10]],0xb9ad98,2,18,{rx:PI/2-.24,ry:-.55});for(const [u,v,s] of [[-1.15,-2.95,1],[-.62,-3.08,.86],[-.9,-3.45,.94]])craft.sack(M,u,v,0xe6d6b0,s,-.02)})
 // Le chemin : des pierres plates, du portillon à l'échelle, à la hauteur du pré.
 const haut=(X,Z)=>{const w=toWorld(X,Z),e=1-((X-x)/13)**2-((Z-z)/11)**2;return max(lande.sol(w.x,w.z),e>0?-1+4.6*sqrt(e):-9)};for(let i=0;i<17;i++){const v=i/16,X=mix(-53.3,-61.2,v)+1.5*sin(PI*v)+.3*sin(i*2.1),Z=mix(79.4,90.3,v)+.3*cos(i*1.7);M.at(X,haut(X,Z)+.02,Z,i*1.3,()=>M.lathe(0,0,0,[[.46,-.14],[.44,.03],[.36,.06],[0,.07]],i%2?0xc9b898:0xb8a685,2,7,{sx:1.15,sz:.86}))}
 M.build(town,{cast:false})
 // Les ailes : quatre treillis et leur toile, écrue et rouge.
 const S=new Mason();for(let k=0;k<4;k++)S.at(0,0,0,0,()=>{S.box(0,2.3,0,.13,4.6,.1,oak,3);S.box(.46,2.7,0,.05,3.6,.05,oak,3);S.box(.86,2.7,0,.05,3.6,.05,oak,3);for(let i=0;i<8;i++)S.box(.46,.95+i*.5,0,.86,.05,.05,oak,3);for(let j=0;j<3;j++)S.sheet([[.08,.95+j*1.17,.03,0],[.86,.95+j*1.17,.03,.03],[.86,2.12+j*1.17,.03,.03],[.08,2.12+j*1.17,.03,0]],j%2?0xc4513a:0xf8efdc,9)},{rz:k*PI/2})
 const h=group(town,x,y+moyeu,z);h.rotation.y=ry;const g=group(h,0,0,-3.0);S.build(g,{cast:false});return g
}
// Le portillon : deux montants coiffés d'une boule, une claie blanche et bleue, dans la barrière du couchant.
function portillon11(M,b){const F=b.F;M.at(F.X,F.y,F.Z,F.ry,()=>{for(const s of [-1,1]){M.box(s*.80,.78,0,.22,1.6,.22,oak,3,{fade:.7});M.ball(s*.80,1.66,0,.13,.13,.13,brass,0,9)}M.at(-.80,1.95,-.02,0,()=>{M.box(0,-.05,0,.10,.7,.10,oak,3);M.box(.36,.26,-.03,.86,.26,.05,0xc99a5c,11);craft.face(M,[[.79,.13,-.056],[.99,.26,-.056],[.79,.39,-.056]],[0,0,-1],0xc99a5c,11)})})}
{const W1=7.8,W2=7.0,rond=w=>r=>[{x:r.x,z:r.z,r:w/2-.86}],dans=w=>(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<w/2-.55,socle=(r,c)=>{const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>M.lathe(0,0,0,[[R0+.26,-1.0],[R0+.20,-.03],[R0-.02,-.012]],c,2,8,{from:PI/8}));M.build(town,{cast:false})}
 // Une roue dentée de bois : jante, rais, alluchons. axe : son moyeu suit z ; on la couche ou on la dresse en tournant son groupe.
 const roue=(M,R,n,c=0x8a5f3a)=>{M.lathe(0,0,0,[[R-.20,-.07],[R,-.07],[R,.07],[R-.20,.07],[R-.20,-.07]],c,3,28,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,i%2?.004:0,.15,2*R-.25,.11,c,3,{rz:i*PI/4});M.lathe(0,0,0,[[.0,-.14],[.22,-.14],[.22,.14],[0,.14]],0x5d3f28,3,12,{rx:PI/2});for(let i=0;i<n;i++){const v=i*tau/n;M.box((R+.05)*sin(v),(R+.05)*cos(v),0,.09,.17,.11,0xd1a86c,3,{rz:-v})}}
biens.ajouter('moulin',{
 nom:'Le moulin de la Butte',prix:1800,q:'lices',lieu:'Sur sa butte, au couchant des Lices',
 dit:'De là-haut, la ville tient dans le creux de la main. Les roues grincent un peu la nuit ; on s’y fait, et l’on dort comme un sac de farine.',
 porte:{x:-52.4,z:79.4,ry:-PI/2,c:0x2f6f86,arc:false,haut:.04,z0:-.04,av:-.12},marche:false,ecriteau:[1.55,-.75,0],plaque:[.80,1.12,-.13],
 vantail(M,F){M.at(.10,.12,0,0,()=>{for(let i=0;i<6;i++)M.box(.06+i*.235,.50,0,.19,.98-.05*abs(i-2.5),.05,i%2?0xf6ead0:0x1f4d9c,11);for(const y of [.22,.80])M.box(.65,y,.045,1.36,.10,.05,0x8a5a34,3);M.box(.65,.51,.045,1.42,.09,.045,0x8a5a34,3,{rz:.40});M.ball(1.22,.62,-.05,.04,.04,.04,brass,0,7)})},
 banniere:[[-66+3.46*.98,3.2+2.62,92-3.46*.20,-PI/2+.20,.86,1.9]],
 cadre:{zoom:15,pitch:-.17,y:3.6,biais:.12,recul:3.4},facade:portillon11,
 pieces:{
  moulin:{titre:'La chambre des meules',w:W1,d:W1,h:3.2,octo:true,zoom:7.6,milieu:[0,-2.05],dalle9:dalleRonde11(0),sols9:rond(W1),dedans:dans(W1),porte:{w:1.24,h:2.3,arc:true,c:0x2f6f86},origine:{sol:'tomettes',mur:'chaux',bois:'brun'},rai:[.10,-.56,-.82],lights:[[-1.9,2.5,-.6,10,true],[1.9,2.5,.6,10]],plafond:3.05,lustre:2.2,clou:1.8,crochet:()=>3.02,
   vue:[butte11.x,butte11.z,5.0,2.29,'lices allee faubourg fond hotel'],
   cotes:mursRonds11(W1,3.2,{sud:{baie:{w:1.24,h:2.3}},est:{baie:{w:1.15,h:2.25,pierre:false}},nord:{fen:{w:1.4,h:1.35,cols:3,soleil:true}},ne:{fen:{w:.9,h:1.15}},no:{fen:{w:.9,h:1.15}},ouest:{fen:{w:.9,h:1.15}}}),
   fixes:[[0,.25,3.0,3.0]],libres:[[0,-2.8,1.5,1.4],[2.95,0,1.2,1.3]],
   vivre(r,d){r.tours=(r.tours||0)+d*.42;const g=r.roues;if(g){g[0].rotation.z=r.tours*1.6;g[1].rotation.y=-r.tours*3.0}},
   garnir(r){r.hauts=[];socle(r,0xb9a486);porche11(r,{mur:0xe9dcc0,couche:2});plafondRond11(r)
    const M=new Mason(),b=0x6a4a32,c=0xa97a4c;M.at(r.x,0,r.z+.25,0,()=>{ // la table des meules : un tambour de chêne cerclé, la meule dormante, l'anche d'où coule la farine
      M.lathe(0,0,0,[[1.36,0],[1.36,.72]],c,11,18);for(const y of [.14,.60])M.lathe(0,y,0,[[1.36,-.04],[1.40,-.04],[1.40,.04],[1.36,.04]],iron,0,18);M.lathe(0,.72,0,[[1.44,0],[1.44,.09],[0,.09]],b,3,18);M.lathe(0,.81,0,[[1.02,0],[1.02,.20],[0,.20]],0xb7ab96,2,24)
      M.at(0,0,0,2.4,()=>{M.box(0,.70,-1.52,.36,.07,.42,c,3,{rx:-.42});for(const s of [-1,1])M.box(s*.19,.76,-1.52,.03,.12,.42,b,3,{rx:-.42});M.at(0,0,-1.98,0,()=>{craft.sack(M,0,0,0xeadcb8,1.0,0);M.ball(0,.52,0,.17,.07,.17,0xfffaf0,0,10)})})
      // La trémie, sur ses quatre pieds : le grain y descend au rythme de la meule.
      for(const s of [-1,1])for(const q of [-1,1])M.box(s*.80,1.42,q*.80,.09,1.26,.09,b,3,{skip:'u'});for(const s of [-1,1]){M.box(0,2.02,s*.80,1.70,.09,.09,b,3);M.box(s*.80,2.02,0,.09,.09,1.70,b,3)}M.lathe(0,1.38,0,[[.13,0],[.74,.62],[.80,.64],[.80,.72]],c,11,4,{from:PI/4});M.disc(0,1.98,0,.66,0xe3bd5e,9,4,1)})
    for(let i=0;i<3;i++)craft.sack(M,r.x-2.35+i*.52,r.z+2.35+.18*(i%2),i%2?0xd9c69a:0xe6d6b0,1-.08*i,0);M.build(town);post(r.x,r.z+.25,1.46);wall(r.x-1.85,r.z+2.4,1.4,.5,false)
    if(R.software)return // les roues sont pour l'œil : elles ne pèsent que là où l'on dessine
    const A=group(town,r.x,2.62,r.z+.25),B=group(town,r.x,1.01,r.z+.25),N=new Mason(),P=new Mason();A.rotation.x=PI/2;roue(N,1.12,26);N.cyl(0,0,.05,.13,.13,1.3,b,3,9,{rx:PI/2});N.build(group(A),{cast:true});P.lathe(0,0,0,[[.12,0],[.98,0],[1.0,.05],[1.0,.24],[.96,.28],[.12,.28],[.12,0]],0xc4b8a2,2,24);for(let i=0;i<8;i++)P.box(.56*sin(i*PI/4),.285,.56*cos(i*PI/4),.03,.014,.72,0x8f8472,0,{ry:i*PI/4+.35});P.box(0,.33,0,.62,.06,.10,iron);P.build(group(B));r.roues=[A.children[0],B.children[0]]}},
  moulin2:{titre:'La chambre du rouet',w:W2,d:W2,h:2.5,octo:true,zoom:7.2,milieu:[0,-1.4],dalle9:dalleRonde11(0),sols9:rond(W2),dedans:dans(W2),origine:{sol:'blanchi',mur:'chaux',bois:'brun'},rai:[.10,-.54,-.84],lights:[[-1.7,2.2,-.4,10,true],[1.7,2.2,-.6,9]],plafond:2.9,lustre:1.6,clou:1.6,crochet:()=>2.9,
   vue:[butte11.x,butte11.z,8.0,2.29,'lices allee faubourg fond hotel'],
   cotes:mursRonds11(W2,2.5,{sud:{baie:{w:1.15,h:2.15,pierre:false}},nord:{fen:{y:1.45,w:1.5,h:1.2,cols:3,soleil:true}},ne:{fen:{y:1.5,w:.95,h:1.05}},no:{fen:{y:1.5,w:.95,h:1.05}},est:{fen:{y:1.5,w:.95,h:1.05}},ouest:{fen:{y:1.5,w:.95,h:1.05}}}),
   fixes:[[0,1.62,3.0,.95]],libres:[[0,-2.55,1.5,1.4]],vivre(r,d){r.tours=(r.tours||0)+d*.42;const g=r.roues;if(g){g[0].rotation.z=r.tours;g[1].rotation.z=-r.tours*2.2}},
   garnir(r){r.hauts=[];socle(r,0x7a5638);toitRond11(r,{Y:2.52,faite:5.2});const M=new Mason(),b=0x6a4a32;M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])for(const z of [1.05,2.95])M.box(s*.52,1.0,z,.17,2.0,.17,b,3,{skip:'u'});for(const z of [1.05,2.95])M.box(0,1.98,z,1.4,.20,.24,b,3);M.box(0,.09,2.0,1.3,.16,2.2,b,3)});M.build(town);wall(r.x,r.z+2.0,1.35,2.1,false)
    if(R.software)return
    const A=group(town,r.x,2.22,r.z+1.62),B=group(town,r.x,1.02,r.z+2.42),N=new Mason(),P=new Mason();roue(N,1.02,30);N.cyl(0,0,.55,.17,.17,2.6,b,3,10,{rx:PI/2});for(const z of [-.55,1.35])N.lathe(0,0,z,[[.175,-.05],[.20,-.05],[.20,.05],[.175,.05]],iron,0,10,{rx:PI/2});N.build(group(A));roue(P,.44,12,0x9a6d44);P.build(group(B));r.roues=[A.children[0],B.children[0]]}}},
 passages:[['moulin','est',0,1.15,2.25,'monte','moulin2','sud',0,1.15,2.15]],
 meubles:{moulin:[{k:'tonneau',x:2.53,z:1.18,h:0},{k:'banc',x:-2.12,z:-.94,h:-PI/2}],moulin2:[{k:'lit',x:-1.75,z:-.35,h:-PI/2},{k:'coffre',x:1.26,z:-1.55,h:3*PI/4},{k:'tapis_prairie',x:.4,z:-.5,h:0}]}
})}
//@@ pouces.js
'use strict'
// Les pouces. Le manche vient se placer sous le pouce gauche, où qu'il se pose, et le suit s'il s'éloigne.
// À droite, Frappe est la plus grande ; un doigt posé juste à côté d'un bouton l'atteint quand même, au lieu de faire tourner la vue.
// De Bloquer, on glisse sur un autre bouton : la garde s'ouvre et le geste part. Autour de Frappe, une rose montre où part le coup.
const pouces={marge:30,course:1.3,rose:''}
// En plein duel, deux boutons en haut : Menu et Pause. Recommencer, vitesse et son attendent dans la pause.
{const affiche=updateHud;updateHud=()=>{affiche();const p=paused&&!ended&&!$('#menu').open;if(pouces.pause!==p){pouces.pause=p;document.body?.classList.toggle('pausee',p)}}}
{
 const pad=$('#pad'),dom=typeof document.createElement==='function'&&!!pad?.getBoundingClientRect&&!!document.body
 const libre=()=>!$('#menu').open&&!paused&&!(typeof stage==='object'&&stage)&&$('#finish').hidden!==false&&!(roam.active&&(pastime||sheet||veiled))
 const boutons=()=>[...$('#keys').children].filter(o=>o.offsetParent!==null)
 // Le bouton le plus proche du doigt, s'il est à portée. k : tolérance en pixels autour du cercle.
 const proche=(x,y,k)=>{let best=null,d=1e9;for(const o of boutons()){const r=o.getBoundingClientRect(),q=hypot(x-r.left-r.width/2,y-r.top-r.height/2)-r.width/2;if(q<d){d=q;best=o}}return d<k?best:null}
 const deplacer=(dx,dy)=>{pouces.x=dx;pouces.y=dy;pad.style.translate=dx||dy?dx.toFixed(1)+'px '+dy.toFixed(1)+'px':''}
 // Le doigt posé, la place de repos du manche ne sert plus : son centre vient dessous, sans sortir de l'écran.
 const poser=(x,y)=>{const r=pad.getBoundingClientRect(),R9=r.width/2,cx=clamp(x,R9*.82,innerWidth*.6),cy=clamp(y,R9,innerHeight-R9*.82);deplacer((pouces.x||0)+cx-r.left-R9,(pouces.y||0)+cy-r.top-R9)}
 if(dom){
  const diriger=steer,lacherDoigt=release
  steer=e=>{const r=pad.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,L=hypot(dx,dy),but=r.width/2*pouces.course;if(L>but)deplacer((pouces.x||0)+dx*(1-but/L),(pouces.y||0)+dy*(1-but/L));diriger(e)}
  release=id=>{const c=stick===id&&id!==null;lacherDoigt(id);if(c){pad.classList.remove('tenu');deplacer(0,0)}}
  document.addEventListener('pointerdown',e=>{
   if(e.button>0||e.target!==C||!libre())return
   const x=e.clientX,y=e.clientY,id=e.pointerId
   // Moitié gauche, sous le tiers haut : c'est le pouce qui marche.
   if(stick===null&&x<innerWidth*.44&&y>innerHeight*.34&&e.pointerType!=='mouse'){e.preventDefault();e.stopImmediatePropagation();poser(x,y);stick=id;pad.classList.add('tenu');steer(e);pad.setPointerCapture(id);return}
   if(roam.active)return
   const o=proche(x,y,pouces.marge);if(o){e.preventDefault();e.stopImmediatePropagation();o.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:id,pointerType:e.pointerType,clientX:x,clientY:y,button:0,isPrimary:e.isPrimary}))}
  },{capture:true})
  pad.addEventListener('pointerdown',()=>pad.classList.add('tenu'))
  // ---- Le retour sous le doigt -------------------------------------------------------------------
  const enfonce=new Map(),hit=$('#hit')
  document.addEventListener('pointerdown',e=>{const o=e.target.closest?.('#keys button');if(!o||paused)return;enfonce.set(e.pointerId,{o,x:e.clientX,y:e.clientY});o.classList.add('presse');if(o===hit&&!a.carry)hit.classList.add('rose');navigator.vibrate?.(7)},{passive:true})
  document.addEventListener('pointermove',e=>{
   const q=enfonce.get(e.pointerId);if(!q)return
   if(q.o===hit){const dx=e.clientX-q.x,dy=e.clientY-q.y,s=hypot(dx,dy)<13?'':abs(dy)>abs(dx)?dy<0?'haut':'bas':dx<0?'gauche':'droite';if(s!==pouces.rose){pouces.rose=s;hit.dataset.sens=s}return}
   // De la garde à la riposte, sans lever le doigt.
   if(q.o.id==='guard'&&guard===e.pointerId){const o=proche(e.clientX,e.clientY,-8);if(o&&o!==q.o){release(e.pointerId);q.o.classList.remove('presse');q.o=o;o.classList.add('presse');queueAction(o.id)}}
  },{passive:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{const q=enfonce.get(e.pointerId);if(!q)return;enfonce.delete(e.pointerId);q.o.classList.remove('presse');if(q.o===hit){hit.classList.remove('rose');hit.dataset.sens=pouces.rose=''}},{passive:true})
 }
}
//@@ final.js
'use strict'
// Le plan de fin. Le vaincu reste à terre, le vainqueur ôte son heaume et lève son arme ; la vue vient devant lui,
// et son visage dit ce que le duel a coûté. Le résultat s'affiche à côté, sans rien cacher.
const final9={p:null,t:0,duree:2.5,k:0}
{
 const F=final9,pos=V(),but=V(),vers=V()
 const vainqueur=()=>{const A=fight.tally?.(a)??a.hp,B=fight.tally?.(b)??b.hp;return A===B?null:A>B?a:b}
 const leve=(p,u)=>{p.pose=u>.01?(A,B)=>{(p.gaucher?A:B).lerp(V(p.gaucher?-.72:.72,.98+.02*sin(t*3),-.16),u)}:null;p.point=u>.01&&p.armed?[mix(-.3,p.gaucher?.25:-.25,u),mix(.44,1.36,u)]:null}
 const ranger=()=>{if(F.p){F.p.pose=null;F.p.point=null}F.p=null;F.t=F.k=0;document.body?.classList.remove('fin')}
 F.ceder=()=>{F.p=null;F.t=F.k=0} // l'épilogue prend la suite : la vue et le vainqueur sont à lui
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){ranger();teteNue(b,false)}
  if(name!=='tick'||roam.active)return
  if(!(closing>0)||!bot){if(F.p&&!ended)ranger();return}
  if(!F.p){const p=vainqueur();if(!p||p.k==='fall'||closing<1)return;F.p=p;F.t=0;F.cote=p.gaucher?1:-1;document.body?.classList.add('fin')
   // Il se détourne du vaincu, du côté où la vue a le moins de chemin à faire.
   const h1=angle(p,other(p));F.cap=[1.85,-1.85].map(k=>h1+k).sort((x,y)=>abs(angleDiff(x+PI,yaw))-abs(angleDiff(y+PI,yaw)))[0];F.de=null}
  const p=F.p;F.t+=e.d;if(!p.k)p.h+=angleDiff(F.cap,p.h)*min(1,e.d*7);leve(p,ease((F.t-.55)/.5))
  if(F.t>.42&&p.head.visible&&p.outfit==='armure'&&!p.nue9){if(!R.software&&typeof epilogue==='object'&&epilogue.oter)epilogue.oter({},p);else{teteNue(p,true);p.aPeindre=true;foley(1300,420,.14,.2)}burst(p,p.h,'block',1.7)} // le heaume roule dans le sable (actes.js)
 })
 // Après le calcul de la vue ordinaire : on glisse vers le visage. En large, le vainqueur est à gauche ; en hauteur, il est en haut.
 fight.cadre=()=>{
  const p=F.p;if(!p||roam.active||typeof gentle!=='undefined'&&gentle&&!ended)return
  const k=ease(F.t/1.25);if(k<=0)return
  // La vue tourne autour de lui au lieu de le traverser : angle, distance et hauteur glissent ensemble.
  const large=camera.aspect>1,L=large?3.6:4.3,az=F.cap+PI+F.cote*.3,cx=camera.position.x-p.x,cz=camera.position.z-p.z;F.de??={az:atan2(cx,cz),r:hypot(cx,cz),y:camera.position.y}
  const A9=F.de.az+angleDiff(az,F.de.az)*k,R9=mix(F.de.r,L,k);pos.set(p.x+sin(A9)*R9,0,p.z+cos(A9)*R9);pos.y=mix(F.de.y,max(p.floor+1.5,level(pos.x,pos.z)+.7),k)
  but.set(p.x,p.floor+(large?1.38:.98),p.z);const dx=but.x-pos.x,dz=but.z-pos.z,q=hypot(dx,dz)||1,d=large?.6*camera.aspect:0;but.x+=-dz/q*d;but.z+=dx/q*d
  camera.getWorldDirection(vers).multiplyScalar(camera.position.distanceTo(but)).add(camera.position)
  camera.position.copy(pos);vers.lerp(but,k);camera.lookAt(vers);const f=mix(camera.fov,large?38:44,k);if(abs(camera.fov-f)>.01){camera.fov=f;camera.updateProjectionMatrix()}
 }
}
//@@ lumiere.js
'use strict'
// La lumière. Un soleil plus franc, des ombres fraîches, une courbe de film à la place des blancs brûlés,
// et une ombre de contact au pied de tout ce qui tient debout. Les lampes sont les mêmes, mieux réglées.
if(!R.software){
 // Ciel bleu au-dessus, sable chaud au sol : l'ombre prend la couleur de ce qui l'entoure.
 for(const q of [[hemi.color,0xe2e8ff,0xd8e4ff,0xe3c2d6,0x6d84cc],[hemi.groundColor,0xd3a384,0xcca488,0xb98a94,0x544c80],[sunMain.color,0xffdba6,0xffecca,0xffab62,0x9db4f2]])addHour(...q)
 const jourAvant=daylight;let vu=''
 daylight=function(){
  jourAvant();const abri=!!shownIn&&abri13.on;if(abri!==R.toneMappingExposure>3&&R.toneMappingExposure>0)R.toneMappingExposure=abri?abri13.expo-abri13.tons.expo*abri13.tiede:1 // au-dessus de 4 : la courbe des tons d'un lieu couvert (render.js)
  const k=[shownGold,shownDusk,shownNight,shownIn,abri].join()+(abri?abri13.cle():'');if(k===vu&&(!abri||hemi.intensity===abri13.pose))return;vu=k;if(abri){abri13.eclairer();abri13.pose=hemi.intensity;R.toneMappingExposure=abri13.expo-abri13.tons.expo*abri13.tiede;return}if(coolSun){coolSun.color.copy(abri13.dehors);coolSun.position.copy(abri13.dou)}if(shownIn)return
  const n=1-shownNight;hemi.intensity*=mix(1,.72,n);sunMain.intensity*=mix(1,1.46,n);if(coolSun)coolSun.intensity*=mix(1,.55,n)
 }
 shownDusk=-1
}
// ---- Sous un toit ---------------------------------------------------------------------------------
// Chez soi, dans les échoppes, à la taverne, chez les habitants : le jour froid des fenêtres, le rebond chaud du plancher, et des flammes de leur vraie couleur, un peu de bleu compris,
// pour qu'une étoffe bleue reste bleue. Ce sont les mêmes lumières que dehors, reteintées ; rien de plus à calculer. Tout se règle ici, pour toutes les salles à la fois ; « abri13.on=false;shownDusk=-1 » rend l'ancienne lumière, pour comparer.
// feu : dans une maison où l'on vit (la sienne, celles des habitants), la même lumière un ton plus bas et plus dorée ; les fenêtres, les lampes et l'âtre restent, et c'est l'âtre qui porte. « abri13.feu=0;shownDusk=-1 » la retire.
const abri13={on:true,feu:1,tiede:0,tons:{ciel:.52,soleil:.68,lisere:.80,lampes:1.10,expo:.32,or:.38},expo:5.25,clair:0,force:1,salle:null,lieu:null,pose:0,dehors:coolSun?.color.clone(),dou:coolSun?.position.clone()} // dehors, dou : la couleur et la place du liseré froid hors des salles
if(!R.software){
 const A=abri13,T3=(...h)=>h.map(x=>new T.Color(x)),heure=(L,o,k,n)=>o.copy(L[0]).lerp(L[1],k).lerp(L[2],n),mi=(L,k,n)=>mix(mix(L[0],L[1],k),L[2],n),c9=new T.Color(),d9=new T.Color()
 //            plein jour, soir, nuit
 const ciel13=T3(0xdce9ff,0xe6cfe0,0x7f93dc),soleil13=T3(0xfff0d8,0xffc78f,0xa9b8f0),lisere13=T3(0xc4dcff,0xb9bdf0,0x7f9cf5),forces13={ciel:[.96,.86,.72],soleil:[1.02,.98,.50],lisere:[.62,.56,.74],lampes:[.94,1.0,1.06]}
 const murs13=new T.Color(0xf2dcc4),sol13=new T.Color(0xcfa487),neige13=new T.Color(0xe4efff),blanc13=new T.Color(0xfff3e2),flammes13={foyer:new T.Color(0xffa65a),lanterne:new T.Color(0xffb870),lustre:new T.Color(0xffc684),rue:new T.Color(0xffad33)}
 const or13=new T.Color(0xffd6a2),vit13=r=>r&&!r.dehors&&(r.k==='logis'||r.k==='chez'||typeof devis9==='object'&&!!devis9[r.k])?1:0 // une maison où l'on vit
 const temps=()=>typeof saisons12==='object'?saisons12.air:null
 // Ce que les fenêtres laissent entrer : 0 au fond d'une cave, 1 dans une grande pièce claire.
 const fenetres13=r=>r?.fen?.length?clamp(r.fen.reduce((s,q)=>s+4*q[5]*q[6]*(q[7]??1),0)/4.2):.4
 // Devant la garde-robe, on ouvre les volets : une couleur se juge à la lumière du jour, la même que dans l'arène.
 let tour=0,clef=''
 A.cle=()=>{const ouverte=typeof sheet==='object'&&!!sheet;if(tour++%6&&!ouverte&&!A.clair&&A.lieu===roomNow)return clef;A.lieu=roomNow;const {k,n}=soleil9(),q=temps(),but=ouverte&&(sheet.mine||sheet.large)?1:0;A.clair=abs(but-A.clair)<.02?but:mix(A.clair,but,.14);return clef=[roomNow?.k,roomNow?.k==='chez'?chez7.k:'',k.toFixed(2),n.toFixed(2),A.clair.toFixed(2),q?Math.round(q.voile*40):0,q?Math.round(q.sol*40):0,interieur.u.uSolA.value.getHex()].join()}
 A.eclairer=()=>{
  const {k,n}=soleil9(),q=temps(),f=fenetres13(roomNow),v=max(q?.voile||0,(q?.brume||0)*.8),g=(q?.sol||0)*f,j=A.clair,v9=vit13(roomNow)*A.feu*(1-j),w9=A.tiede=v9*mix(1,.86,n),o9=v9*mix(1,.45,n)
  heure(ciel13,c9,k,n).lerp(neige13,.45*g*(1-n));hemi.color.copy(murs13).lerp(c9,.35+.55*f).lerp(blanc13,.6*j);hemi.color.lerp(or13,A.tons.or*o9);hemi.intensity=mix(mi(forces13.ciel,k,n)*(1+.14*g),1.12,j)*mix(1,A.tons.ciel,w9)
  c9.copy(interieur.u.uSolA.value);const m=max(c9.r,c9.g,c9.b,.02);hemi.groundColor.copy(sol13).lerp(c9.multiplyScalar(.62/m),.35) // le plancher renvoie sa propre couleur
  heure(soleil13,sunMain.color,k,n).lerp(d9.setHex(0xe8ecf6),.55*v*(1-n));sunMain.intensity=mix(mi(forces13.soleil,k,n)*mix(1,.80,v),2.3,j);sunMain.color.lerp(or13,A.tons.or*.9*o9);sunMain.intensity*=mix(1,A.tons.soleil,w9);if(j)sunMain.color.lerp(blanc13,.8*j)
  if(coolSun){heure(lisere13,coolSun.color,k,n);coolSun.intensity=mi(forces13.lisere,k,n)*mix(1,A.tons.lisere,w9);const w=toWorld(6.2,2.6);coolSun.position.set(w.x,2.8,w.z)} // de côté et un peu par derrière : un bord froid détache le chevalier du fond chaud
  A.force=mi(forces13.lampes,k,n)*mix(1,.45,j)*mix(1,A.tons.lampes,v9) // jour et nuit pareil : la nuit, ce sont toujours les flammes qui l'emportent
  if(roomNow&&A.temps!==(A.temps=[roomNow.k,k.toFixed(2),n.toFixed(2),Math.round(v*20)].join()))interieur.regler(roomNow)
 }
 // Les deux lampes de la salle : le foyer au ras du sol, les lanternes, le lustre. En sortant, elles reprennent leur couleur de rue et de combat.
 {const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.lights||!A.on)return;A.salle=r;r.lights.forEach(([,y,,,flick],i)=>{const l=(i?b:a).accents.lamp;l.color.copy(y<1.7?flammes13.foyer:flick?flammes13.lanterne:flammes13.lustre);l.decay=3;if(!r.dehors)l.intensity*=A.force})}}
 listeners.push(name=>{if(name==='draw'&&A.salle&&(!roomNow||!A.on)){A.salle=null;for(const p of [a,b]){const l=p.accents.lamp;l.color.copy(flammes13.rue);if(l.decay>2.5)l.decay=2}}})
 // Un ciel couvert n'envoie plus de tache de soleil par la fenêtre, seulement une clarté blanche ; la neige du dehors la renforce.
 {const avant=interieur.regler;interieur.regler=r=>{avant(r);const q=temps(),u=interieur.u;if(!q||!A.on||r?.dehors)return;const v=max(q.voile,q.brume*.8);u.uJourC.value.multiplyScalar(mix(1,.20,v));u.uCielC.value.lerp(d9.setRGB(.92,.97,1.04),.6*v*(1-soleil9().n)).multiplyScalar(1+.18*q.sol)}}
 // Les vignettes (articles, visages, portrait) se prennent toujours au grand jour, même chez soi, la nuit ou sous la neige : la même teinte partout.
 {const rendre=R.render;R.render=function(s,c){if(s!==world||c===camera||!roam.active||town.visible||R.getRenderTarget())return rendre.call(R,s,c)
  const q=temps()||{},g={dusk:lens.dusk,night:lens.night,indoor:lens.indoor},w={voile:q.voile,sol:q.sol,brume:q.brume};Object.assign(lens,{dusk:.12,night:0,indoor:0});Object.assign(q,{voile:0,sol:0,brume:0});daylight();try{return rendre.call(R,s,c)}finally{Object.assign(lens,g);Object.assign(q,w);daylight()}}}
}
// ---- L'ombre de contact -------------------------------------------------------------------------
// Une vue de dessus, prise une fois, dit pour chaque point du sol ce qui se dresse autour : objets bas, murs, masses hautes.
// Les matières lisent cette carte (batisse.js) : murs assis, étals posés, ruelles plus sombres que la place.
const contact={carte:null,piece:null,cadre:[-62,-34,128,146],fait:'',passes:null}
if(!R.software&&R.capabilities.isWebGL2&&airs.uContact&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=contact,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const trace=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,
  vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',
  // Au-dessus d'une coupe, un volume fermé montre une face de plus vers le ciel que vers le sol : on compte, et l'on sait ce qui est plein.
  fragmentShader:'varying float vY;void main(){float s=gl_FrontFacing?1.:-1.;gl_FragColor=vec4(s>0.&&vY>.2&&vY<1.4?1.:0.,vY>1.4?s:0.,vY>3.1?s:0.,1.);}'})
 const flou=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},larg:{value:V(.7,2.4,6)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D src;uniform vec2 pas;uniform vec3 larg;varying vec2 vUv;void main(){vec3 s=vec3(0.);float w=0.;
   for(int i=-8;i<=8;i++){float k=float(i)/8.,g=exp(-k*k*3.);s+=g*clamp(vec3(texture2D(src,vUv+pas*larg.r*k).r,texture2D(src,vUv+pas*larg.g*k).g,texture2D(src,vUv+pas*larg.b*k).b),0.,1.);w+=g;}
   gl_FragColor=vec4(s/w,1.);}`})
 const toileDe=(w,h,type)=>new T.WebGLRenderTarget(w,h,{type,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,T.HalfFloatType),s=new T.Scene();s.add(new T.Mesh(plein.geometry,trace));plein.material=flou;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}}) // les deux matières s'annoncent derrière le rideau
 // Ce qui tient debout et ne bouge pas : ni habitants, ni bêtes, ni sols.
 const matte=o=>o.isMesh&&!o.isInstancedMesh&&o.geometry?.attributes.normal&&!o.geometry.attributes.joint&&!o.geometry.attributes.mat&&(o.material?.isMeshLambertMaterial||o.material?.isMeshPhongMaterial)&&!o.userData.sand
 function fixes(piece,ville){
  const L=[];town.updateWorldMatrix(true,true)
  if(piece)town.traverse(o=>{if(!matte(o)||!o.visible)return;const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const c=g.boundingSphere.center.clone().applyMatrix4(o.matrixWorld),p=toTown(c.x,c.z);if(p.x>piece.x0-1&&p.x<piece.x1+1&&p.z>piece.z0-1&&p.z<piece.z1+1)L.push(o)})
  else{
   if(ville)for(const o of town.children)if(matte(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o)
   const arene=o=>{if(o===town||o===backdrop||!o.visible)return;if(matte(o)&&o.receiveShadow){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;if(s.radius<34&&hypot(s.center.x,s.center.z)<44)L.push(o)}for(const c of o.children)arene(c)};for(const o of land.children)arene(o)
  }
  return L
 }
 function* poserContact(piece,ville){
  for(const de=t;ville&&!piece&&typeof tas14==='object'&&tas14.vient()&&t-de<40;)yield 'attend'
  const c=piece?[piece.x0-1.2,piece.z0-1.2,piece.x1-piece.x0+2.4,piece.z1-piece.z0+2.4]:G.cadre,[x0,z0,w,d]=c,k=piece?64:8,W=Math.round(w*k),H=Math.round(d*k)
  const objets=fixes(piece,ville),scene=new T.Scene();scene.matrixWorldAutoUpdate=false
  for(const o of objets){const m=new T.Mesh(o.geometry,trace);m.matrixAutoUpdate=false;m.matrixWorld.copy(o.matrixWorld);m.frustumCulled=false;scene.add(m)}
  const mailles=scene.children,cam=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,1,120),m=toWorld(x0+w/2,z0+d/2),h=toWorld(0,-1);cam.position.set(m.x,60,m.z);cam.up.set(h.x,0,h.z);cam.lookAt(m.x,0,m.z);cam.updateMatrixWorld();cam.updateProjectionMatrix()
  const A=toileDe(W,H,T.HalfFloatType),B=toileDe(W,H,T.UnsignedByteType),fin=toileDe(W,H,T.UnsignedByteType)
  const tient=(vers,efface,dessin)=>{const avant=R.getRenderTarget(),fond=R.getClearColor(new T.Color()),voile=R.getClearAlpha(),auto=R.autoClear,ombres=R.shadowMap.autoUpdate;R.autoClear=efface;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(vers);dessin();R.setRenderTarget(avant);R.setClearColor(fond,voile);R.autoClear=auto;R.shadowMap.autoUpdate=ombres}
  let fait=false;try{
  for(let i=0;i<mailles.length||!i;i+=48){tient(A,!i,()=>{scene.children=mailles.slice(i,i+48);R.render(scene,cam)});yield}
  const passe=(de,vers,x,y,L)=>{flou.uniforms.src.value=de.texture;flou.uniforms.pas.value.set(x/w,y/d);flou.uniforms.larg.value.set(...L);plein.material=flou;tient(vers,true,()=>R.render(toile,oeil))},L1=piece?[.3,.8,1.6]:[.55,1.9,6],L2=piece?[.12,.35,.8]:[.2,.8,3.4]
  passe(A,B,1,0,L1);yield;passe(B,fin,0,1,L1);yield;passe(fin,B,1,0,L2);yield;passe(B,fin,0,1,L2);fait=true
  }finally{A.dispose();B.dispose();if(!fait)fin.dispose()} // un travail interrompu rend sa place
  return {rt:fin,cadre:c,n:objets.length}
 }
 const montrer=p=>{airs.uContact.value=p.rt.texture;airs.uCadre.value.set(p.cadre[0],p.cadre[1],1/p.cadre[2],1/p.cadre[3])}
 // L'ancienne carte reste en place jusqu'à la fin de la nouvelle ; si l'on a changé de lieu entre-temps, la nouvelle attend son tour.
 function* refaire(etat){const lieu=roomNow,p=yield* poserContact(lieu||null,etat.endsWith('1'));if(lieu){G.piece?.rt.dispose();G.piece=p}else{G.carte?.rt.dispose();G.carte=p;p.etat=etat}if(roomNow===lieu)montrer(p)}
 G.refaire=etat=>etaler(refaire(etat),'contact')
 let attente=0;airs.uPlan.value.set(gC,gS)
 listeners.push((name,e)=>{
  if(name==='room'||name==='meuble')G.fait=''
  if(name==='draw')G.tenir()
 })
 // Vrai si une nouvelle carte vient de partir au tracé. presse : au menu, sans attendre trois images.
 G.tenir=(presse=false)=>{
  // Une carte par état du monde : l'arène et ses terrasses, la ville quand elle est bâtie, la pièce où l'on entre.
  const etat=roomNow?'p'+roomNow.k:'m'+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||!coulisses.pret)return false
  if(!roomNow&&G.carte&&G.carte.etat===etat){montrer(G.carte);G.fait=etat;return false}
  if(!presse&&++attente<3)return false;attente=0;G.fait=etat;G.refaire(etat);return true
 }
}
//@@ figurines.js
'use strict'
// Les figurines. Le chevalier forgé dans Blender (atelier/chevalier.py), lu dans chevalier.txt : mêmes articulations, mêmes teintes,
// mêmes marques de coups que dans armure.js. Tant que le fichier n'est pas arrivé, ou s'il manque, l'ancien modèle reste en place.
const figurines={pret:false,formes:new Map(),nes:[],recettes:new Map(),attendues:new Map()}
// ---- Lecture --------------------------------------------------------------------------------------
// Le fichier est du texte en base 64, tassé (deflate). On le déplie soi-même : même chemin sur tous les appareils.
function degonfler(src,taille){
 const out=new Uint8Array(taille);let p=0,o=0,mot=0,nb=0
 const lire=n=>{while(nb<n){mot|=src[p++]<<nb;nb+=8}const v=mot&(1<<n)-1;mot>>>=n;nb-=n;return v}
 const arbre=L=>{const c=new Uint16Array(16),d=new Uint16Array(16),q=new Uint16Array(L.length);for(const l of L)c[l]++;c[0]=0;for(let i=1;i<16;i++)d[i]=d[i-1]+c[i-1];for(let i=0;i<L.length;i++)if(L[i])q[d[L[i]]++]=i;return {c,q}}
 const signe=a=>{let code=0,un=0,k=0;for(let l=1;l<16;l++){code|=lire(1);const n=a.c[l];if(code-n<un)return a.q[k+code-un];k+=n;un=un+n<<1;code<<=1}throw Error('fichier abîmé')}
 const L0=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],L1=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],D0=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],rang=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]
 for(let fin=0;!fin;){
  fin=lire(1);const genre=lire(2)
  if(!genre){mot=nb=0;const n=src[p]|src[p+1]<<8;p+=4;out.set(src.subarray(p,p+n),o);p+=n;o+=n;continue}
  let a,b
  if(genre===1){const l=new Uint8Array(288);l.fill(8,0,144);l.fill(9,144,256);l.fill(7,256,280);l.fill(8,280);a=arbre(l);b=arbre(new Uint8Array(30).fill(5))}
  else{
   const nl=lire(5)+257,nd=lire(5)+1,nc=lire(4)+4,l=new Uint8Array(19);for(let i=0;i<nc;i++)l[rang[i]]=lire(3)
   const c=arbre(l),t9=new Uint8Array(nl+nd);for(let i=0;i<nl+nd;){const v=signe(c);if(v<16)t9[i++]=v;else{const x=v===16?t9[i-1]:0,n=v===16?3+lire(2):v===17?3+lire(3):11+lire(7);t9.fill(x,i,i+n);i+=n}}
   a=arbre(t9.subarray(0,nl));b=arbre(t9.subarray(nl))
  }
  for(let v;(v=signe(a))!==256;){
   if(v<256){out[o++]=v;continue}
   const n=L0[v-257]+lire(L1[v-257]),k=signe(b),d=D0[k]+lire(k<2?0:(k>>1)-1);for(let i=0;i<n;i++,o++)out[o]=out[o-d]
  }
 }
 return out
}
// Retouches de modelage, à la lecture : l'atelier (heaumes.py, panoplies.py) les porte aussi, pour la prochaine forge.
function retoucher(cle,role,P,I,lod){
 const tire=(j,k)=>{P[j]*=k;P[j+2]*=k},bec=!lod&&cle==='heaume-bec' // le bec : seulement la forme vue de près
 if(role===8){ // le noir derrière la vue finit sous la visière : ses deux bouts rentrent, sans quoi il perce la tôle ou couvre la maille
  const bouts=[];let loin=0;for(let j=0;j<P.length;j+=3)if(abs(hypot(P[j],P[j+2])-.5155)<.0016&&abs(P[j+1])<.115){const a=abs(atan2(P[j],-P[j+2]));bouts.push([j,a]);loin=max(loin,a)}
  for(const [j,a] of bouts)if(a>loin-.02)tire(j,loin<.9?.935:.962)
 }
 if(!bec||role!==0&&role!==8)return
 // La base du bec s'enfonce dans la joue ; la plaque et le noir de derrière s'effacent d'autant.
 const pas=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));for(let j=0;j<P.length;j+=3){
  const y=P[j+1],h=hypot(P[j],P[j+2]),a=abs(atan2(P[j],-P[j+2])),vaut=r=>abs(h-r)<.0016
  if(role?y<-.1&&a<1.35&&h>.42&&h<.5:y<-.06&&y>-.3&&a<1.16&&vaut(.519-.03*pas(-.12,-.29,y))||y<-.198&&y>-.292&&a<1.02&&vaut(.47))tire(j,role?.93:.955)
 }
 // Les souffles du bec se mordaient : le premier de chaque rang s'en va, les autres rétrécissent et s'écartent.
 const n=P.length/3,p=Int32Array.from({length:n},(_,i)=>i),chef=i=>{while(p[i]!==i)i=p[i]=p[p[i]];return i},C=new Map();for(let i=0;i<I.length;i+=3){p[chef(I[i])]=chef(I[i+1]);p[chef(I[i+1])]=chef(I[i+2])}
 for(let i=0;i<n;i++){const k=chef(i),c=C.get(k)||[0,0,0,[]];for(let q=0;q<3;q++)c[q]+=P[i*3+q];c[3].push(i);C.set(k,c)}
 for(const [sx,sy,sz,L] of C.values()){
  const x=sx/L.length,y=sy/L.length,z=sz/L.length;if(L.length>40||z>-.41||y>-.1||y<-.23||abs(x)<.1)continue
  const parti=[[.115,-.151,-.668],[.148,-.135,-.608],[.186,-.121,-.547],[.233,-.112,-.482]].some(q=>hypot(x-q[0],y-q[1],z-q[2])<.006),monte=[[.199,-.141,-.528],[.25,-.131,-.454]].some(q=>hypot(x-q[0],y-q[1],z-q[2])<.006)?.0105:0
  const sort=y<-.2&&z>-.45?.012/hypot(x,z):0;for(const i of L)parti?P.set([x*.8,y-.02,z],i*3):P.set([x*(1+sort)+(P[i*3]-x)*.78-monte*.1,y+(P[i*3+1]-y)*.78+monte,z*(1+sort)+(P[i*3+2]-z)*.78-monte*.3],i*3)
 }
}
// Entête JSON : unité et liste [clé, finesse, nombre de morceaux], puis cinq suites : fiches, places, normales, tons, faces.
// Un morceau : une teinte, une articulation, une symétrie. Rend une table clé → morceaux.
function* morceler(B,formes){
 const n=B[0]|B[1]<<8|B[2]<<16,h=formes.entete=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),au=[4+n];h.s.forEach((x,i)=>au[i+1]=au[i]+x)
 const nombre=k=>{let v=0,q=0,b;do{b=B[au[k]++];v|=(b&127)<<q;q+=7}while(b>127);return v},ecart=k=>{const z=nombre(k);return z&1?-(z+1)/2:z/2},court=()=>{const v=B[au[0]]|B[au[0]+1]<<8;au[0]+=2;return v}
 for(const [cle,lod,k] of h.p){
  const L=[]
  for(let i=0;i<k;i++){
   const v=court(),f=court(),role=B[au[0]++],os=B[au[0]++],drap=B[au[0]++],P=new Float32Array(v*3),N=new Float32Array(v*3),D=new Float32Array(v*3),I=new Uint32Array(f*3)
   for(let c=0;c<3;c++){let x=0;for(let j=0;j<v;j++)P[j*3+c]=(x+=ecart(1))*h.u}
   for(let c=0;c<2;c++){let x=0;for(let j=0;j<v;j++)N[j*3+c]=(x+=ecart(2))/(h.n||1023)*2-1}
   for(let j=0;j<v*3;j+=3){let x=N[j],y=N[j+1];const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const s=1/hypot(x,y,z);N[j]=x*s;N[j+1]=y*s;N[j+2]=z*s} // normale repliée sur un octaèdre
   if(drap&4)for(let c=0;c<3;c++)for(let j=0;j<v;j++)D[j*3+c]=B[au[3]++]/140
   else{for(let j=0;j<v;j++){D[j*3]=role;D[j*3+1]=B[au[3]++]/140}if(drap&2)for(let j=0;j<v;j++)D[j*3+2]=B[au[3]++]/200}
   let haut=0;for(let j=0;j<I.length;j++){const a=haut-nombre(4);I[j]=a;if(a===haut)haut++}
   if(os===20&&!h.juste)retoucher(cle,role,P,I,lod)
   L.push({P,N,D,I,os,double:!!(drap&1)})
  }
  formes.set(cle+'~'.repeat(lod),L);yield cle
 }
}
// Par petits pas : on rend la main au jeu entre deux formes, aucune image sautée.
async function lireFigurines(B,souffle){let quart=0;const formes=new Map();for(const _ of morceler(B,formes))if(performance.now()>quart){await souffle();quart=performance.now()+7}return formes}
// Le navigateur déplie plus vite que nous quand il sait le faire ; sinon, degonfler s'en charge.
async function deplier(buf){
 const Z=new Uint8Array(buf),taille=new DataView(buf).getUint32(0,true)
 try{const b=new Uint8Array(await new Response(new Blob([Z.subarray(4)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());if(b.length===taille)return b}catch{}
 return degonfler(Z.subarray(4),taille)
}
// Assemble les morceaux ; ceux qui ont leur pareil de l'autre côté se retournent. reste : l'ancienne forme, pour les articulations absentes du fichier.
function assembler(L,reste){
 const faits=new Set();let v=0,f=0;for(const q of L){const k=q.double?2:1;v+=q.P.length/3*k;f+=q.I.length*k;faits.add(q.os);if(q.double&&jumelle(q.os)!==q.os)faits.add(jumelle(q.os))}
 let R9=null;if(reste){const J=reste.attributes.skinIndex,X=reste.index,map=new Map(),idx=[];for(let i=0;i<X.count;i+=3)if(!faits.has(J.getX(X.getX(i))))for(let k=0;k<3;k++){const a=X.getX(i+k);if(!map.has(a))map.set(a,map.size);idx.push(map.get(a))}if(idx.length){R9={map,idx};v+=map.size;f+=idx.length}}
 const P=new Float32Array(v*3),N=new Float32Array(v*3),D=new Float32Array(v*3),J=new Uint16Array(v*4),W=new Float32Array(v*4),I=v>65535?new Uint32Array(f):new Uint16Array(f);let a=0,e=0
 for(const q of L)for(let m=0;m<(q.double?2:1);m++){
  const n=q.P.length/3,os=m?jumelle(q.os):q.os;P.set(q.P,a*3);N.set(q.N,a*3);D.set(q.D,a*3);if(m)for(let i=0;i<n;i++){P[(a+i)*3]*=-1;N[(a+i)*3]*=-1}
  for(let i=0;i<n;i++){J[(a+i)*4]=os;W[(a+i)*4]=1}
  for(let i=0;i<q.I.length;i+=3){I[e++]=a+q.I[i];I[e++]=a+q.I[i+(m?2:1)];I[e++]=a+q.I[i+(m?1:2)]}
  a+=n
 }
 if(R9){const A=reste.attributes;for(const [de,vers] of R9.map){const i=a+vers;for(let c=0;c<3;c++){P[i*3+c]=A.position.array[de*3+c];N[i*3+c]=A.normal.array[de*3+c];D[i*3+c]=A.dye.array[de*3+c]}J[i*4]=A.skinIndex.array[de*4];W[i*4]=1}for(const i of R9.idx)I[e++]=a+i}
 const g=new T.BufferGeometry(),set=(k,x,s)=>g.setAttribute(k,new T.BufferAttribute(x,s));set('position',P,3);set('normal',N,3);set('dye',D,3);set('skinIndex',J,4);set('skinWeight',W,4);g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();return g
}
const jumelle=os=>{const n=joints[os];return n.endsWith('R')&&joints.includes(n.slice(0,-1)+'L')?joints.indexOf(n.slice(0,-1)+'L'):os}
// ---- Écus armoriés : les armes gagnées dans l'arène, en relief doré sur le cintre de l'écu ----------------------
// La même courbure que dans atelier/ecus.py. Une case pleine a un plat ; chaque bord libre, un biseau.
const cintre=(x,y)=>-.05-.105*(1-(x/.45)**2)-.02*(1-(y/.6)**2)
// Un emblème dessiné devient un relief brodé (broderie.js) : ses fils prennent les teintes fil0 à fil7. Quand il a un champ, c'est toute la face de l'écu qui se partage.
const faceEcu12=(kind,d=.046)=>{const L=[];for(let i=0;i<96;i++){const a=i*tau/96,x=sin(a),y=cos(a),r=(kind==='ecu'?y>0?min(.45/max(.001,abs(x)),(.46+.01925*min(6.6,Math.tan(clamp(a>PI?a-tau:a,-1.2,1.2))**2))/max(.001,y)):1/hypot(x/.45,y/.66):min(.42/max(.001,abs(x)),.52/max(.001,abs(y)),.58)-.13*Math.exp(-(angleDiff(a,.62)**2)/.02))-d;L.push([r*x,r*y])}return L}
function brodees12(kind,art,finesse=132){
 // Un dessin chargé se taille un peu moins fin : l'écu le plus chargé garde moins de quatre mille facettes.
 const u=.365,y0=kind==='ecu'?-.015:.01,D=art.dessin,champ=faceEcu12(kind).flatMap(([x,y])=>[-x/u,(y0-y)/u]),plafond=finesse>110?3700:finesse>70?1800:900,tailler=plafond=>brodeur12.relief(D,{pose:(x,y,h)=>{const X=-x*u,Y=y0-y*u;return [X,Y,cintre(X,Y)-h*u]},finesse:Math.round(finesse*(D.figs.length>4?.84:1)),champ,pas:finesse>110?.42:.56,serre:.31,ample:1.8,biseau:.030,hauts:[.014,.026,.028,.050],plafond})
 let q;for(let i=0,p=plafond;i<4;i++){q=tailler(p);const trop=q.I.length/3/(plafond+300);if(trop<=1)break;p*=.86/trop}const n=q.P.length/3,K=new Float32Array(n*3)
 for(let i=0;i<n;i++){const c=q.U[i*4];K[i*3]=c<0?hue.ink:hue.fil0+c;K[i*3+1]=c<0?1:q.U[i*4+1];K[i*3+2]=c<0?0:q.U[i*4+2]*.5}
 return {P:new Float32Array(q.P),N:new Float32Array(q.N),D:K,I:new Uint32Array(q.I),os:joints.indexOf('ecu'),double:false}
}
function armoiries(kind,art,lod=0){
 if(art.dessin)return brodees12(kind,art,[132,84,60][lod]||60)
 const P=[],N=[],D=[],I=[],c=.0625,e=.0125,h=.017,y0=kind==='ecu'?.272:.292,plein=(x,y)=>art[y]?.[x]==='#',pt=(x,y,k,nx,ny,ton)=>{const L=hypot(nx,ny,1),dx=-.4667*x/.45,q=hypot(dx,1);P.push(x,y,cintre(x,y)-k);N.push((nx-dx*.9/q)/L,ny/L,-1/L);D.push(hue.gold,ton,0);return P.length/3-1}
 const tri=(a,b,d)=>{const X=P[b*3]-P[a*3],Y=P[b*3+1]-P[a*3+1],U=P[d*3]-P[a*3],W=P[d*3+1]-P[a*3+1];X*W-Y*U<0?I.push(a,b,d):I.push(a,d,b)}
 art.forEach((row,j)=>[...row].forEach((q,i)=>{
  if(q!=='#')return;const cx=(i-4.5)*c,cy=y0-j*c,k=c/2,plat=[]
  for(const [sx,sy] of [[-1,1],[1,1],[1,-1],[-1,-1]]){ // les quatre coins, dans le sens du tour
   const libreX=!plein(i+sx,j),libreY=!plein(i,j-sy),x=cx+sx*k,y=cy+sy*k,tour=sx*sy<0
   if(libreX||libreY)plat.push([x-(libreX?sx*e:0),y-(libreY?sy*e:0)])
   else if(plein(i+sx,j-sy))plat.push([x,y])
   else{const p=[[x-sx*e,y],[x,y-sy*e]];if(tour)p.reverse();plat.push(...p);const a=pt(...p[0],h,sx,sy,1.1),b=pt(...p[1],h,sx,sy,1.1),d=pt(x,y,-.004,sx,sy,.8);tri(a,b,d)}
  }
  const o=plat.map(p=>pt(...p,h,0,0,1));for(let m=1;m<o.length-1;m++)tri(o[0],o[m],o[m+1])
  for(const [ux,uy] of [[1,0],[-1,0],[0,1],[0,-1]])if(!plein(i+ux,j-uy)){
   const vx=uy,vy=ux,bout=s=>{const libre=!plein(i+vx*s,j-vy*s);return [cx+ux*(k-e)+vx*s*(k-(libre?e:0)),cy+uy*(k-e)+vy*s*(k-(libre?e:0)),cx+ux*k+vx*s*k,cy+uy*k+vy*s*k]},A=bout(-1),B=bout(1),t=uy>0?1.25:uy<0?.72:.96,a=pt(A[0],A[1],h,ux*.9,uy*.9,t),b=pt(B[0],B[1],h,ux*.9,uy*.9,t),d=pt(A[2],A[3],-.004,ux*.9,uy*.9,t*.8),f=pt(B[2],B[3],-.004,ux*.9,uy*.9,t*.8);tri(a,b,d);tri(b,f,d)
  }
 }))
 return {P:new Float32Array(P),N:new Float32Array(N),D:new Float32Array(D),I:new Uint32Array(I),os:joints.indexOf('ecu'),double:false}
}
// Le bas de l'écu se regarde de près : dans l'arrondi, le bourrelet d'or double ses pas, sur la courbe que disent ses normales. La forme ne change pas, ses facettes s'effacent.
const ronds13=new WeakMap()
function arrondirEcu13(q){
 if(ronds13.has(q))return ronds13.get(q);let r=q
 if(q.D[0]===hue.brass){
  const {P,N,D,I}=q,n=P.length/3,p=[...P],m=[...N],d=[...D],f=[],cle=i=>Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4),S=new Map(),K=Array.from({length:n},(_,i)=>cle(i))
  for(let i=0;i<n;i++){const s=S.get(K[i])||[0,0,0];for(let c=0;c<3;c++)s[c]+=N[i*3+c];S.set(K[i],s)}for(const s of S.values()){const l=hypot(...s)||1;for(let c=0;c<3;c++)s[c]/=l} // une place, une normale : deux faces voisines se fendent au même point, sans jour entre elles
  const ec=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]),long=(a,b)=>max(P[a*3+1],P[b*3+1])<.02&&ec(a,b)>.05,nom=(a,b)=>a<b?a+'_'+b:b+'_'+a,faits=new Map()
  const milieu=(a,b)=>{const k=nom(a,b);if(faits.has(k))return faits.get(k);const A=S.get(K[a]),B=S.get(K[b]);let u=0,v=0,l=0;for(let c=0;c<3;c++){const e=P[b*3+c]-P[a*3+c];u+=e*A[c];v-=e*B[c];l+=(N[a*3+c]+N[b*3+c])**2}const i=p.length/3;l=sqrt(l)||1;for(let c=0;c<3;c++){p.push((P[a*3+c]+P[b*3+c])/2-(u*A[c]+v*B[c])/8);m.push((N[a*3+c]+N[b*3+c])/l);d.push((D[a*3+c]+D[b*3+c])/2)}faits.set(k,i);return i}
  // Les faces vont par deux dans le fichier : une maille de quatre points, que l'on coupe en travers du bourrelet. Une face isolée au bord d'une coupe la suit.
  const pris=new Set()
  for(let t=0;t+5<I.length;t+=6){const A=[I[t],I[t+1],I[t+2]],B=[I[t+3],I[t+4],I[t+5]],k=A.findIndex(i=>!B.includes(i)),y=B.find(i=>!A.includes(i));if(k<0||y===undefined||B.filter(i=>A.includes(i)).length!==2)continue
   const x=A[k],a=A[(k+1)%3],b=A[(k+2)%3] // x, a, y, b : le tour de la maille
   if(ec(x,a)+ec(y,b)>ec(a,y)+ec(b,x)){if(!long(x,a)||!long(y,b))continue;const g=milieu(x,a),h=milieu(y,b);f.push(x,g,b,g,h,b,g,a,h,a,y,h)}else{if(!long(a,y)||!long(b,x))continue;const g=milieu(a,y),h=milieu(b,x);f.push(x,a,h,a,g,h,g,y,h,y,b,h)}
   pris.add(t).add(t+3)}
  for(let t=0;t<I.length;t+=3)if(!pris.has(t)){const k=[0,1,2].find(j=>faits.has(nom(I[t+j],I[t+(j+1)%3])));if(k===undefined){f.push(I[t],I[t+1],I[t+2]);continue}const a=I[t+k],b=I[t+(k+1)%3],e=I[t+(k+2)%3],g=milieu(a,b);f.push(a,g,e,g,b,e)}
  if(pris.size)r={...q,P:new Float32Array(p),N:new Float32Array(m),D:new Float32Array(d),I:new Uint32Array(f)}
 }
 ronds13.set(q,r);return r
}
// ---- Mise en place : les anciennes formes déjà portées changent de peau, les suivantes naissent neuves ---------
// Rend la forme d'une clé d'armure.js (suit, heaume-…, ecu-…), ou rien si le fichier ne l'a pas.
function figurine(base,lod=0){
 const cle=base+'~'.repeat(lod);if(figurines.formes.has(cle))return figurines.formes.get(cle)
 const m=/^ecu-(ecu|targe)-(.+)$/.exec(base),L0=figurines.morceaux?.get(m?'ecu-'+m[1]+'~'.repeat(lod):cle),L=L0&&!lod&&m?.[1]==='ecu'?L0.map(arrondirEcu13):L0,coupe=base.startsWith('suit-')&&base.slice(5);if(!L)return lod&&figurines.morceaux?.has(base)?figurine(base,lod-1):null // les panoplies n'ont que deux finesses
 const g=assembler(m?[...L,armoiries(m[1],(blasons[m[2]]||blasons.croix).art,lod)]:coupe?[...L,...emprunter(coupe,lod)]:L,base==='suit'?figurines.reste?.[lod]:coupe&&figurine('suit',lod));figurines.formes.set(cle,g);return g
}
function poserFigurines(morceaux){
 figurines.morceaux=morceaux;if(typeof peau9==='object')lireRelief(morceaux.entete.cartes);if(morceaux.has('suit'))figurines.reste=[0,1,2].map(l=>stock('suit',forgeSuit,l))
 remplacer(()=>true);figurines.pret=true;revoirPhotos()
}
// Une pièce de panoplie dont le fichier voyage encore se montre sous les traits de sa cousine d'aujourd'hui, jamais sous l'ancien modèle.
// Même forme, mais un objet à part : quand la vraie arrive, elle ne prend la place que des siennes.
function enAttendant(base,lod=0){
 const m=/^(heaume|ecu)-(.+)$/.exec(base),g=m&&cousine[m[1]][m[2]]&&figurine(m[1]+'-'+cousine[m[1]][m[2]],lod);if(!g)return null
 const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.boundingSphere=g.boundingSphere;return q
}
function remplacer(si){
 const neuf=new Map();for(const [cle,vieux] of forged){const base=cle.replace(/~+$/,'');if(!si(base))continue;const g=figurine(base,cle.length-base.length)||enAttendant(base,cle.length-base.length);if(g&&g!==vieux){neuf.set(vieux,g);forged.set(cle,g)}}
 // Une cousine provisoire peut servir à deux clés : on se fie à ce que chacun porte, puis aux formes seules.
 for(const p of tousLesChevaliers())for(const s in p.worn||{}){const w=p.worn[s],g=forged.get(w.key+(p.light?'~'.repeat(+p.light):''));if(g&&w.m.geometry!==g)w.m.geometry=g}
 world.traverse(o=>{if(o.isMesh&&neuf.has(o.geometry))o.geometry=neuf.get(o.geometry)})
}
// ---- Panoplies : une autre coupe d'armure, demandée quand quelqu'un la porte -----------------------------------
// La chair que montre une panoplie (bras nu, orteils) vient du corps de chevalier.txt ; elle ne tombe jamais avec les plaques.
function emprunter(coupe,lod){
 const L=[];for(const [nom,ou,role,ton,dy] of figurines.recettes.get(coupe)?.emprunts||[]){
  const q=figurines.morceaux.get('corps-'+nom+(lod?'~':''))?.[0];if(!q)continue
  const deux=ou.endsWith('RL'),os=joints.indexOf(deux?ou.slice(0,-1):ou),gauche=ou.endsWith('L')&&!deux,long=['bras','avant','cuisse','mollet'].includes(nom),P=q.P.slice(),N=q.N.slice(),D=new Float32Array(P.length),I=q.I.slice()
  for(let i=0;i<P.length;i+=3){if(long){P[i]*=-1;P[i+1]*=-.34;let x=-N[i],y=-N[i+1]/.34,z=N[i+2];const s=1/hypot(x,y,z);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}P[i+1]+=dy;if(gauche){P[i]*=-1;N[i]*=-1}D[i]=hue[role];D[i+1]=(q.D[i]+q.D[i+1]+q.D[i+2])/3*ton}
  if(gauche)for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}
  L.push({P,N,D,I,os,double:deux})
 }
 return L
}
const torsesNus={gladiateur:true},panoplieDe=k=>{const n=/^(?:suit|heaume|ecu)-(.+)$/.exec(k)?.[1];return cousine.heaume[n]?n:undefined} // toute pièce qui a une cousine vient d’un fichier à elle
async function lireTexte(nom){const r=await fetch(nom+'.txt?v=52');if(!r.ok)throw r.status;const brut=atob((await r.text()).trim()),o=new Uint8Array(brut.length);for(let i=0;i<brut.length;i++)o[i]=brut.charCodeAt(i);return lireFigurines(await deplier(o.buffer),()=>new Promise(f=>setTimeout(f,0)))}
function demander(nom){
 if(R.software||!figurines.pret||figurines.attendues.has(nom))return
 figurines.attendues.set(nom,lireTexte('panoplie-'+nom).then(m=>{
  for(const [k,L] of m)figurines.morceaux.set(k,L);figurines.recettes.set(nom,m.entete)
  remplacer(k=>panoplieDe(k)===nom);for(const p of tousLesChevaliers())couper(p);revoirPhotos()
 }).catch(()=>{setTimeout(()=>figurines.attendues.delete(nom),20000)})) // réseau perdu : on réessaiera
}
// La coupe suit l'armure portée. Tant que son fichier voyage, l'armure d'acier tient la place.
function couper(p){
 if(R.software||!p.suit?.isSkinnedMesh||!figurines.pret)return
 for(const s of ['heaume','ecu']){const n=p.look&&panoplieDe(s+'-'+p.look[s]);if(n)demander(n)} // un casque du Nord sur une armure d'acier appelle aussi son fichier : sans cela, l'ancien casque restait
 const c=wares.armure.items[p.look?.armure]?.coupe||'',prete=figurines.recettes.has(c);if(c&&!prete)demander(c)
 const g=prete&&figurine('suit-'+c,+p.light||0)||stock('suit',forgeSuit,p.light);if(p.suit.geometry!==g)p.suit.geometry=g
 p.coupe=prete?c:'';dyeSuit(p,{peau:[p.skinMat.color.getHex(),.05],camp:p.team===red?red:blue});torseVu(p);coiffer(p)
}
// Un cimier qui a sa forme propre sur un heaume : les cornes naissent du cercle viking, le panache du général s'ouvre en gerbe, celui du tonnelier est un bouchon de liège à plumes de mouette. La flamme, elle, épouse l'arête de tous les heaumes (brasier.js).
const mariages={viking:'cornes',general:'panache',tonnelier:'panache'}
// L'éventail descend jusqu'au front : là où le heaume porte déjà un visage, une bête ou un croissant, il s'arrête au sommet.
const frontPris9=new Set(['samourai','oni','general','dragon','lion','crane','lune'])
function coiffer(p){
 const w=p.worn?.cimier,k=w?.key.slice(7);if(k==='flamme'){if(typeof brasier==='object')brasier.poser(p);return}if(k==='eventail'){const c=frontPris9.has(p.look?.heaume)?'-court':'',g=stock(w.key+c,()=>forgeCrest(k+c),p.light);if(w.m.geometry!==g)w.m.geometry=g;return}if(!Object.values(mariages).includes(k))return
 const h=p.look?.heaume,g=mariages[h]===k&&figurines.recettes.has(h)&&figurine('cimier-'+k+'-'+h,+p.light||0)||stock(w.key,()=>forgeCrest(k),p.light);if(w.m.geometry!==g)w.m.geometry=g
}
function torseVu(p){if(p.outfit!=='armure')return;const nu=!!torsesNus[p.coupe]&&p.chair,cede=p.corps&&p.corps.fer?.torse<=0;p.shorts.visible=nu||!!cede;p.shorts.children.forEach((m,i)=>m.visible=!i)}
const tousLesChevaliers=()=>new Set([...fighters,...(typeof crew==='object'?crew:[]),...(typeof mannequin==='object'&&mannequin?[mannequin]:[]),...figurines.nes])
// Les étoiles du K.-O. et la traînée de la lame sont à un chevalier que l'on anime. Quand il ne l'est plus (le duel quitté pour la ville, un adversaire parti, un autre tour), elles s'en vont avec lui.
{const trace=drawAccents;let image=0;drawAccents=(p,d)=>{p.accents.image=image;trace(p,d)}
 listeners.push(name=>{if(name!=='draw')return;image++;if(paused&&!roam?.active)return;for(const p of tousLesChevaliers()){const x=p.accents;if(x&&(x.stars.visible||x.swipe.visible)&&(image-(x.image||0)>6||!p.root.visible||p.root.position.y<-20))x.stars.visible=x.swipe.visible=false}})}
// Les vitrines déjà photographiées sont reprises sur place, avec les vraies pièces.
function revoirPhotos(){if(typeof photos!=='object')return;for(const [cle,c] of photos){let [k,id]=cle.split(':');if(k==='tenue')id=cle.slice(6);if(['armure','heaume','ecu','cimier','champion','chevalier','tenue'].includes(k)&&!wishes.some(w=>w[2]===c))wishes.push([k,id,c])}}
// Une forge neuve passe d'abord par le fichier : même clé, même appel, rien d'autre à changer dans le jeu.
{
 const fin=()=>fineness>.7?0:fineness>.4?1:2,ou=(cle,vieux)=>{const n=panoplieDe(cle);if(n)demander(n);const g=figurine(cle,fin())||n&&enAttendant(cle,fin());return g?{suitGeometry:()=>g}:vieux()},suit0=forgeSuit,tete0=forgeHead,ecu0=forgeShield,cimier0=forgeCrest
 forgeSuit=()=>figurines.reste?ou('suit',suit0):suit0();forgeHead=k=>ou('heaume-'+k,()=>tete0(k));forgeCrest=k=>ou('cimier-'+k,()=>cimier0(k))
 forgeShield=(k,art)=>ou('ecu-'+k+(art?'-'+(art.clef||Object.keys(blasons).find(n=>blasons[n].art===art)||'croix'):''),()=>ecu0(k,art))
}
// ---- Les mains tiennent ----------------------------------------------------------------------------
// Le poing tourne autour de l'avant-bras et plie au poignet pour que les doigts entourent la poignée de l'arme ou de l'écu.
// Main vide, la paume regarde le corps. Passe après animate (knight.js), sans rien y changer.
const poX=V(),poY=V(),poZ=V(),poD=V(),poQ=new T.Quaternion(),poM=new T.Matrix4(),plisse=.66
function tenir(p,d){
 for(const m of p.hands){
  if(m.perdu)continue
  const f=m.f,lame=p.sword.visible&&p.sword.parent===m.hand,etat=lame?1:p.shield.visible&&p.shield.parent===m.hand?2:0
  poY.subVectors(m.elbow.position,m.hand.position).normalize()
  if(etat){
   poD.set(0,etat-1,etat-2).applyQuaternion((lame?p.sword:p.shield).quaternion);const s=clamp(poD.dot(poY),-plisse,plisse),c=sqrt(1-s*s)
   poZ.copy(poD).addScaledVector(poY,-poD.dot(poY));if(poZ.lengthSq()<1e-4)poZ.set(-f,0,0);poZ.normalize()
   poX.copy(poZ).multiplyScalar(-f*c).addScaledVector(poY,-f*s);poY.multiplyScalar(c).addScaledVector(poZ,-s)
  }else{
   const salut=p.salute>0&&f>0;poZ.set(salut?0:-f,0,salut?-1:.25);poZ.addScaledVector(poY,-poZ.dot(poY));if(poZ.lengthSq()<1e-3)poZ.set(0,0,1);poZ.normalize();poX.crossVectors(poY,poZ)
  }
  poZ.crossVectors(poX,poY);poQ.setFromRotationMatrix(poM.makeBasis(poX,poY,poZ))
  // On lâche ou l'on reprend une poignée en un demi-geste, jamais d'un coup.
  const g=m.garde9??={etat,k:1,de:poQ.clone(),q:poQ.clone()};if(g.etat!==etat){g.etat=etat;g.k=0;g.de.copy(g.q)}
  if(g.k<1){g.k=min(1,g.k+d*7);poQ.copy(g.de.clone().slerp(poQ,ease(g.k)))}g.q.copy(poQ)
  m.b.fist.quaternion.copy(poQ)
 }
}
if(!R.software){const bouger=animate;animate=function(p,d){bouger(p,d);if(figurines.pret){if(typeof ajuster==='function')ajuster(p,d);tenir(p,d);if(p.chair)tournerCorps(p)}}}
// ---- Le corps nu ---------------------------------------------------------------------------------
// Sous l'armure, un vrai corps : deltoïdes, biceps, rotules, mollets, mains à cinq doigts et pieds à orteils. Les os et les
// échelles restent ceux de knight.js ; chaque segment tourne pour que le coude, le genou et la main soient du bon côté.
const peaux=new Map(),membresNus=[['epaule','bras','avant','coude','poing'],['cuisse','mollet','genou','pied']]
const peauDe=c=>{if(!peaux.has(c)){const m=new T.MeshPhongMaterial({color:c,vertexColors:true,specular:0});m.userData.peau=true;m.customProgramCacheKey=()=>'peau';m.onBeforeCompile=s=>teint.eclairer(s);peaux.set(c,m)}return peaux.get(c)}
function chair(nom,lod,gauche){
 const cle='corps-'+nom+(lod?'~':'')+(gauche?'-':'');if(figurines.formes.has(cle))return figurines.formes.get(cle)
 const q=figurines.morceaux?.get('corps-'+nom+(lod?'~':''))?.[0];if(!q)return null
 const P=q.P.slice(),N=q.N.slice(),I=q.P.length/3>65535?q.I.slice():new Uint16Array(q.I);if(gauche){for(let i=0;i<P.length;i+=3){P[i]*=-1;N[i]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(q.D,3));g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();figurines.formes.set(cle,g);return g
}
// Donne sa chair à un chevalier : formes, matière de peau, caleçon de toile aux couleurs de sa cape.
function incarner(p){
 if(R.software||!p.hands||!figurines.morceaux?.has('corps-torse'))return
 const lod=+p.light||0;if(!p.chair){
  p.chair=true;[p.hands,p.legs].forEach((L,k)=>L.forEach(o=>o.skin.forEach((m,i)=>{m.geometry=chair(membresNus[k][i],lod,o.f<0);const os=k?i<2:i===1||i===2;if(!os){m.scale.setScalar(1);m.position.set(0,0,0)}else m.scale.set(1,m.scale.y,1)})))
  const t=p.shorts.children;t[0].geometry=chair('torse',lod);t[0].scale.setScalar(1);t[0].position.set(0,0,0)
  const g=p.bare.geometry=p.bare.geometry.clone();g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.96),3))
  const b=figurine('braies',lod);if(b){t[1].geometry=b;t[1].material=p.hard;t[1].position.set(0,0,0);t[1].scale.setScalar(1);for(const m of t.slice(2))m.geometry=rien9}
 }
 const avant=p.skinMat,m=avant.userData.peau?avant:peauDe(avant.color.getHex());p.skinMat=m;for(const q of [...[...p.hands,...p.legs].flatMap(o=>o.skin),p.bare,p.shorts.children[0]])if(q.material===avant)q.material=m
}
// Les plaies épousent la peau : profondeur du torse vu de face, rayon des membres selon l'angle et la longueur.
function lireRelief(c){
 if(!c)return;const q=c.torse,[x0,x1,nx]=q.x,[y0,y1,ny]=q.y,lire=(x,y)=>{const u=clamp((x-x0)/(x1-x0))*(nx-1),v=clamp((y-y0)/(y1-y0))*(ny-1),i=min(nx-2,floor(u)),j=min(ny-2,floor(v)),z=(a,b)=>q.z[b*nx+a]/1000;return mix(mix(z(i,j),z(i+1,j),u-i),mix(z(i,j+1),z(i+1,j+1),u-i),v-j)}
 peau9.torse=(x,y)=>{const e=.02;return [x,y,-lire(x,y),-(lire(x+e,y)-lire(x-e,y))/(2*e),-(lire(x,y+e)-lire(x,y-e))/(2*e),-1]}
 for(const k of ['avant','mollet']){const {n,m,r}=c[k],R0=(a,y)=>{const u=((a/tau*n)%n+n)%n,v=clamp(y+.5)*(m-1),i=floor(u),j=min(m-2,floor(v)),z=(p,o)=>r[o*n+p%n]/1000;return mix(mix(z(i,j),z(i+1,j),u-i),mix(z(i,j+1),z(i+1,j+1),u-i),v-j)}
  peau9[k]=f=>(x,Y)=>{const q=R0(x*f,Y);return [q*sin(x),Y,-q*cos(x),sin(x),0,-cos(x)]}}
}
const rien9=new T.BufferGeometry();rien9.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));rien9.setAttribute('normal',new T.BufferAttribute(new Float32Array(9),3))
// Un os nu garde l'axe que lui donne bone(), de l'attache vers le bout ; pli : le dehors de l'articulation.
const osA=V(),osB=V(),osC=V()
function tourner(m,pli){
 osB.set(0,1,0).applyQuaternion(m.quaternion);osC.copy(pli).addScaledVector(osB,-pli.dot(osB));if(osC.lengthSq()<1e-5)osC.set(0,0,-1).addScaledVector(osB,osB.z);osC.normalize().negate();osA.crossVectors(osB,osC);m.quaternion.setFromRotationMatrix(poM.makeBasis(osA,osB,osC))
}
const pliA=V()
// L'articulation regarde entre ses deux os : l'attache en haut, le dehors du pli devant.
function plier(m,haut,bas,pli){
 osB.subVectors(haut.position,bas.position).normalize();osC.copy(pli).addScaledVector(osB,-pli.dot(osB));if(osC.lengthSq()<1e-5)osC.set(0,0,-1);osC.normalize().negate();osA.crossVectors(osB,osC).normalize();m.quaternion.setFromRotationMatrix(poM.makeBasis(osA,osB,osC))
}
function tournerCorps(p){
 const nu=p.outfit!=='armure'
 for(const o of p.hands)if(nu||o.nu){
  const [,haut,bas,coude,main]=o.skin;pliA.addVectors(o.shoulder.position,o.hand.position).multiplyScalar(-.5).add(o.elbow.position);if(o.perdu||pliA.lengthSq()<1e-4)pliA.set(o.f*.4,-.6,.7)
  tourner(haut,pliA);if(!o.perdu){tourner(bas,pliA);plier(coude,haut,bas,pliA);if(o.garde9)main.quaternion.copy(o.garde9.q)}
 }
 for(const o of p.legs)if(nu||o.nu){pliA.set(0,0,-1);tourner(o.thigh,pliA);if(!o.perdu){tourner(o.shin,pliA);plier(o.knee,o.thigh,o.shin,pliA)}}
}
// Le membre qui s'envole garde la même anatomie : avant-bras, coude et poing, ou jambe, genou et pied.
if(!R.software&&typeof limbMesh==='function'){
 const membre0=limbMesh,envols=new Map()
 limbMesh=function(p,z){
  if(!p.chair)return membre0(p,z)
  const bras=z.startsWith('bras'),g=z.endsWith('G'),c=p.skinMat.color.getHex(),cle=(bras?'b':'j')+(g?'-':'')+c;let q=envols.get(cle)
  if(!q){
   const o=new T.Group(),m=(nom,y,s=1,rx=0)=>{const k=new T.Mesh(chair(nom,1,g),material(c));k.position.y=y;k.scale.y=s;k.rotation.z=rx;o.add(k)};if(bras){m('avant',-.03,.34,PI);m('coude',.14);m('poing',-.24)}else{m('mollet',0,.34,PI);m('genou',.17);m('pied',-.19)}
   cyl(o,0,bras?.245:.262,0,.1,.06,redCut,18);cyl(o,0,bras?.255:.273,0,.07,.06,softCut,16);batch(o);q=o.children[0];envols.set(cle,q)
  }
  const m=new T.Mesh(q.geometry,q.material);m.castShadow=true;return m
 }
}
if(!R.software){
 const visage0=donnerVisage;donnerVisage=function(p,v){visage0(p,v);if(p.chair)incarner(p);if(p.suit)dyeSuit(p,{peau:[p.skinMat.color.getHex(),.05]})}
 const naitre=fighter;fighter=function(...r){const p=naitre(...r);figurines.nes.push(p);if(figurines.pret)incarner(p);return p}
 const habiller=dress;dress=function(p,look){habiller(p,look);couper(p)}
 const quitter=undress;undress=function(p){quitter(p);couper(p)}
 const porter=wear;wear=function(p,kind,armed){const r=porter(p,kind,armed);if(p.chair)torseVu(p);return r}
 // Les plaques tombent sans la peau qu'elles couvraient.
 const morceau=pieceOf,ecorces=new Map();pieceOf=function(m,list){
  const g=m.geometry;if(!list||!p9Peau(g))return morceau(m,list)
  if(!ecorces.has(g)){const D=g.attributes.dye,X=g.index.array,idx=[];for(let i=0;i<X.length;i+=3)if(D.getX(X[i])<15.5)idx.push(X[i],X[i+1],X[i+2]);const e=new T.BufferGeometry();for(const k in g.attributes)e.setAttribute(k,g.attributes[k]);e.setIndex(idx);ecorces.set(g,e)}
  return morceau({geometry:ecorces.get(g)},list)
 }
}
const p9Peau=g=>{if(g.userData.peau===undefined){const D=g.attributes.dye;g.userData.peau=false;for(let i=0;i<D.count;i++)if(D.getX(i)>15.5){g.userData.peau=true;break}}return g.userData.peau}
async function chargerFigurines(){
 poserFigurines(await lireTexte('chevalier'));for(const p of tousLesChevaliers()){incarner(p);couper(p)}
}
if(!R.software&&typeof fetch==='function'&&typeof document.createElement==='function')chargerFigurines().catch(()=>{})
//@@ ajustage.js
'use strict'
// L'ajustage : rien de l'armure n'entre dans rien. La hanche et le genou s'écartent du buste quand la cuisse se lève, et la jupe
// (faudes, mailles, étoffe), articulée sous la ceinture, se lève devant elle. Passe après animate (knight.js) : la marche, les
// appuis et le moment des gestes ne changent pas. La jupe est pliée par la matière (armure.js, « plis »), au même calcul que plier().
// Charnière de la jupe, au bas de chaque ceinture : hauteur, rayon, aplatissement.
const ajustage={on:true,formes:new WeakMap(),n:24,charniere:{'':[.092,.362,.88],gladiateur:[.04,.382,.88],viking:[.078,.368,.88],croise:[.098,.372,.89],noir:[.1,.366,.88],samourai:[.068,.378,.87],general:[.048,.384,.87],tonnelier:[.020,.405,.885]}}
{
 const N=ajustage.n,pasA=tau/N,D0=.045,ND=8,NF=2*N
 const rh=(C,sx,cz)=>C[1]/hypot(sx,cz/C[2]) // rayon de la charnière dans la direction (sx, cz)
 const traine=d=>1-.4*ease((d-.27)/.16) // passé la hauteur du genou, l'étoffe traîne
 // Des points semés sur les facettes d'une articulation : f(x, y, z, marque).
 const semer=(G,k,f)=>{const P=G.attributes.position.array,D=G.attributes.dye.array,J=G.attributes.skinIndex,X=G.index.array;for(let i=0;i<X.length;i+=3)if(J.getX(X[i])===k)for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++){const c=o=>(P[X[i]*3+o]*(4-a-b)+P[X[i+1]*3+o]*a+P[X[i+2]*3+o]*b)/4;f(c(0),c(1),c(2),D[X[i]*3+2])}}
 // Les points d'une peau, rangés par petits paquets voisins (six au plus), chaque paquet dans sa boule : quand la boule entière ne peut rien changer, ses points ne sont même pas lus.
 // blocs14 : centre, rayon, premier et dernier point. Le résultat ne dépend pas de l'ordre des points : on ne garde que des maximums.
 const ranger14=L=>{
  const O=[],B=[],n=L.length/3,couper=I=>{
   const lo=[9,9,9],hi=[-9,-9,-9];for(const i of I)for(let c=0;c<3;c++){lo[c]=min(lo[c],L[i*3+c]);hi[c]=max(hi[c],L[i*3+c])}
   if(I.length>6){let c=0;for(let k=1;k<3;k++)if(hi[k]-lo[k]>hi[c]-lo[c])c=k;I.sort((x,y)=>L[x*3+c]-L[y*3+c]);const m=I.length>>1;couper(I.slice(0,m));couper(I.slice(m));return}
   const q=lo.map((v,c)=>(v+hi[c])/2);let r=0;for(const i of I)r=max(r,hypot(L[i*3]-q[0],L[i*3+1]-q[1],L[i*3+2]-q[2]));B.push(...q,r+1e-5,O.length*3,(O.length+I.length)*3);O.push(...I)}
  if(n)couper(Array.from({length:n},(_,i)=>i));const S=new Float32Array(n*3);O.forEach((i,k)=>{for(let c=0;c<3;c++)S[k*3+c]=L[i*3+c]});S.blocs14=new Float64Array(B);return S}
 // Ce qu'il faut savoir d'une armure, relevé une fois : la peau des cuisses et des genoux, la ligne de la jupe au repos.
 // Par étapes : au menu, ou pendant l'entrée des chevaliers, on en fait une par image (ajustage.relever). gabarit() finit d'un trait.
 const releves=new WeakMap()
 function* relever(G,coupe){
  let F=null
  const peau=(nom,na,nb,spherique)=>{ // dans chaque direction, le point le plus saillant
   const R=new Float32Array(na*nb),S=new Float32Array(na*nb*3),L=[]
   semer(G,joints.indexOf(nom),(x,y,z)=>{const r=spherique?hypot(x,y,z):hypot(x,z),A=Math.floor((atan2(x,-z)/tau+1)%1*na)%na,B=spherique?min(nb-1,Math.floor(Math.acos(clamp(y/max(r,1e-6),-1,1))/PI*nb)):clamp(Math.floor((y+.2)/.44*nb),0,nb-1),o=B*na+A;if(r>R[o]){R[o]=r;S[o*3]=x;S[o*3+1]=y;S[o*3+2]=z}})
   R.forEach((r,o)=>{if(r)L.push(S[o*3],S[o*3+1],S[o*3+2])});return ranger14(L)}
  const C=ajustage.charniere[coupe]||ajustage.charniere[''],Q=new Float32Array(NF*ND).fill(-9);F={C,cuisse:{},genou:{},repos:Q,long:.05};for(const c of 'LR'){F.cuisse[c]=peau('thigh'+c,14,8);yield;F.genou[c]=peau('knee'+c,14,7,true);yield}
  semer(G,0,(x,y,z,m)=>{if(m<.4||m>.5)return;const r=hypot(x,z)||1e-6,a=r-rh(C,x/r,z/r),b=y-C[0],d=hypot(a,b);if(d<.02||b>-.004)return;const o=Math.floor((atan2(x,-z)/tau+1)%1*NF)%NF*ND+min(ND-1,Math.floor(d/D0));F.long=max(F.long,d);Q[o]=max(Q[o],atan2(a,-b))})
  yield;const plein=Q.slice(),lit=(s,o)=>o<0||o>=ND?-9:plein[(s+NF)%NF*ND+o]
  for(let s=0;s<NF;s++)for(let o=0;o<ND;o++)if(plein[s*ND+o]<-8){let v=-9;for(let e=1;e<4&&v<-8;e++)v=max(lit(s-e,o),lit(s+e,o));for(let e=1;e<ND&&v<-8;e++)v=max(lit(s,o-e),lit(s,o+e));Q[s*ND+o]=v<-8?.25:v}
  ajustage.formes.set(G,F);releves.delete(G)
 }
 const etape=(G,coupe)=>{let g=releves.get(G);if(!g)releves.set(G,g=relever(G,coupe));g.next()}
 ajustage.gabarit=(G,coupe='')=>{while(!ajustage.formes.has(G))etape(G,coupe);return ajustage.formes.get(G)}
 // Une étape de plus, s'il en reste : vrai tant que l'armure n'est pas entièrement relevée.
 ajustage.relever=(G,coupe='')=>{if(!G?.attributes?.dye||!G.attributes.skinIndex||ajustage.formes.has(G))return false;etape(G,coupe);return true}
 // Un point de la jupe, tourné vers le dehors autour de la charnière ; w : souplesse, de 0 (ceinture) à 1. À .5, le fourreau : il bascule d'un bloc.
 ajustage.plier=(v,w,A,C)=>{
  if(w<.7){const R0=rh(C,-.97,.243),a=v.x*-.97+v.z*.243-R0,b=v.y-C[0],c=cos(A[N]),s=sin(A[N]),e=a*c-b*s-a;v.x-=.97*e;v.z+=.243*e;v.y=C[0]+b*c+a*s;return v}
  const r=hypot(v.x,v.z)||1e-6,sx=v.x/r,cz=v.z/r,k=(atan2(sx,-cz)/pasA+N)%N,i=Math.floor(k)%N,f=k-Math.floor(k),b=v.y-C[0],R0=rh(C,sx,cz),a=r-R0,q=(A[i]+(A[(i+1)%N]-A[i])*f)*w*clamp(-b/.012)*traine(hypot(a,b)),c=cos(q),s=sin(q),R1=R0+a*c-b*s
  v.set(sx*R1,C[0]+b*c+a*s,cz*R1);return v
 }
 const inv=new T.Matrix4(),M=new T.Matrix4(),L9=new T.Matrix4(),P1=new T.Matrix4(),H=V(),K=V(),A9=V(),B9=V(),Y=V(),U=V(),X=V()
 const cible=new Float32Array(N)
 // ---- À chaque pas de jeu, huit cents points à placer : les boucles sont écrites à plat, en nombres, sans un seul objet jetable. ----
 // Aucune formule n'est arrondie pour autant : un calcul rapide écarte les points qui ne peuvent rien changer, et ceux qui restent passent par le vrai calcul, dans le même ordre d'opérations qu'avant.
 // arc14 : atan2 au cent-millième de radian, sans appel.
 const arc14=(y,x)=>{const a=x<0?-x:x,b=y<0?-y:y,m=b>a?a/b:b/a,s=m*m;let r=m*(.999866+s*(-.3302995+s*(.180141+s*(-.085133+s*.0208351))));if(b>a)r=1.5707963267948966-r;if(x<0)r=PI-r;return y<0?-r:r}
 // La ligne de repos la plus basse autour de chaque case (les voisines comprises), et la plus basse de tout le tour : au-dessous, un point ne pousse rien.
 const bornes14=F=>{const Q=F.repos,B=new Float32Array(NF*ND),T9=new Float32Array(ND).fill(9);for(let s=0;s<NF;s++)for(let o=0;o<ND;o++){let v=9;for(let i=-1;i<2;i++)for(let j=max(0,o-1);j<=min(ND-1,o+1);j++)v=min(v,Q[(s+i+NF)%NF*ND+j]);B[s*ND+o]=v;T9[o]=min(T9[o],v)}F.pres14=B;F.tour14=T9;return F}
 // Hanche et genou. On relève la peau de la cuisse et du genou : ce qui dépasse le bas de la ceinture, au ras d'elle ou devant,
 // fait descendre la hanche d'autant (elle est cachée par la jupe), jusqu'à « creux » sous elle. Accroupi plus bas encore, le genou
 // s'ouvre, ou plonge devant si le pied est au large, et le corps se relève de ce qui manque. On vise la pose juste, on y va sans à-coup : le corps ne saute jamais d'une image à l'autre.
 // La jambe du moment : ce que poser() et depasse() partagent.
 let pp=null,ll=null,Sc=null,Sg=null,C14=null,hx=0,hy=0,hz=0,ax=0,ay=0,az=0,haut=2,touche=false
 function poser(bas,ouvre,pourVoir=false){ // l'os plie comme dans gait ; ouvre : le genou tourne vers le dehors autour de la ligne hanche-cheville ; pourVoir : un essai, seules bougent la cuisse et la genouillère que depasse() regarde
  const l=ll;H.set(hx,hy,hz).add(U.set(0,-bas,0).applyMatrix4(L9));A9.set(ax,ay,az);Y.copy(A9).sub(H);const q=Y.lengthSq();B9.copy(X).addScaledVector(Y,-X.dot(Y)/q).normalize();if(ouvre)B9.applyAxisAngle(U.copy(Y).normalize(),l.f<0?-ouvre:ouvre);K.copy(H).lerp(A9,.5).addScaledVector(B9,sqrt(max(.002,.34**2-q/4)))
  U.copy(K).sub(H);const n=U.length();U.transformDirection(M);if(Math.acos(clamp(-U.y,-1,1))>haut){ // pied en l'air, cuisse trop haute : elle redescend dans son plan, le pied suit à la longueur du tibia
   const h=hypot(U.x,U.z);if(h<.05){U.x=0;U.z=-1}else{U.x/=h;U.z/=h}const v=sin(haut);U.set(U.x*v,-cos(haut),U.z*v).applyMatrix4(L9).multiplyScalar(n);K.copy(H).add(U);Y.copy(A9).sub(K);const e=Y.length();if(e<.34)A9.copy(K).addScaledVector(Y,.34/max(e,.05))}
  if(pourVoir){frame3(l.b.thigh,H,K,B9);frame3(l.b.knee,H,A9,B9,.5,true);l.b.knee.position.copy(K);return}
  jamber13(pp,l,H,K,A9,B9);l.knee.position.copy(K);l.foot.position.copy(A9)
 }
 // De combien la peau de la jambe dépasse le bas de la ceinture ; en s'éloignant d'elle, elle compte de moins en moins.
 function saillie(S,o,e){
  o.updateMatrix();const m=P1.multiplyMatrices(M,o.matrix).elements,C=C14,bas=C[0],marge=ajustage.marge,devant=ajustage.devant,w=1/m[15],m0=m[0],m1=m[1],m2=m[2],m4=m[4],m5=m[5],m6=m[6],m8=m[8],m9=m[9],m10=m[10],m12=m[12],m13=m[13],m14=m[14]
  const B=S.blocs14,haute=sqrt(m1*m1+m5*m5+m9*m9)*w // de combien la hauteur peut changer, par mètre
  for(let j=0;j<B.length;j+=6){
   const v0=(m1*B[j]+m5*B[j+1]+m9*B[j+2]+m13)*w-bas+marge,r0=B[j+3]*haute+1e-6;if(v0+r0<e||v0-r0>.45)continue
   for(let k=B[j+4],n=B[j+5];k<n;k+=3){
    const x=S[k],y=S[k+1],z=S[k+2];let v=(m1*x+m5*y+m9*z+m13)*w-bas+marge;if(v<e||v>.45)continue // la hauteur seule en écarte presque tous
    const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w,r=hypot(ux,uz)||1e-6,g=r-rh(C,ux/r,uz/r);v=min(v,(devant-g)*3,(g+.045)*3);if(v>e)e=v}
  }
  return e
 }
 const depasse=()=>saillie(Sg,ll.b.knee,saillie(Sc,ll.b.thigh,0)),essai=(b,o)=>{poser(b,o,vif14.on);touche=true;return depasse()},sol14=(b,o)=>{const e=essai(b,o);return max(e,.14-K.y)}
 function ecarter(p,l,F,d){
  if(l.perdu)return 0
  const nu=p.outfit!=='armure'||l.nu,m=nu?l.thigh:l.b.thigh,demi=nu?-m.scale.y/2:m.scale.y*.17,c=l.f<0?'L':'R',C=F.C,t=l.ajuste9??={bas:0,ouvre:0}
  Y.set(0,1,0).applyQuaternion(m.quaternion);H.copy(m.position).addScaledVector(Y,demi);K.copy(l.knee.position);A9.copy(l.foot.position)
  if(nu)B9.copy(K).sub(U.copy(H).add(A9).multiplyScalar(.5)).normalize();else B9.set(0,0,-1).applyQuaternion(m.quaternion)
  pp=p;ll=l;Sc=F.cuisse[c];Sg=F.genou[c];C14=C;touche=false;hx=H.x;hy=H.y;hz=H.z;ax=A9.x;ay=A9.y;az=A9.z;const fond=max(0,U.copy(H).applyMatrix4(M).y-C[0]+ajustage.creux);haut=mix(2,ajustage.haut,clamp((ay-.17)/.09));X.copy(B9)
  U.copy(K).applyMatrix4(M);const vif=d?min(12,(t.k??=U.clone()).distanceTo(U)/d):0;(t.k??=V()).copy(U);t.vif=vif // plus la jambe va vite devant le buste, plus la correction peut courir
  let bas=0,ouvre=0;U.copy(K).sub(H).transformDirection(M);let e=Math.acos(clamp(-U.y,-1,1))>haut?essai(0,0):(nu&&poser(0,0),depasse())
  for(let i=0;i<6&&e>.004&&bas<fond;i++){bas=min(fond,bas+e*1.1);e=essai(bas,0)}
  if(e>.004){const sens=abs(t.ouvre)>.05?(t.ouvre<0?-1:1):sol14(bas,.35)<=sol14(bas,-.35)?1:-1;ouvre=sens*ajustage.ouvre*ease(e/.08)}
  if(d){t.bas=bas>t.bas?min(bas,t.bas+d*(2.2+.8*vif)):bas+(t.bas-bas)*Math.exp(-d*10);t.ouvre+=clamp(ouvre-t.ouvre,-d*(4+1.5*vif),d*(4+1.5*vif))}else{t.bas=bas;t.ouvre=ouvre}
  if(touche||t.bas>.001||abs(t.ouvre)>.01){poser(t.bas,t.ouvre);e=depasse()}
  return e // ce qui reste, le corps le rend en se relevant d'autant
 }
 Object.assign(ajustage,{haut:1.55,marge:.017,devant:.10,creux:.265,ouvre:1.25,hausse:.13})
 // Les points de la jambe demandent à la jupe de passer au-dessus d'eux ; au ras de la charnière, un rien la ferait claquer : ils pèsent moins.
 function pousser(L,mat,F){
  const C=F.C,R=F.repos,B=F.pres14,T9=F.tour14,m=mat.elements,w=1/m[15],m0=m[0],m1=m[1],m2=m[2],m4=m[4],m5=m[5],m6=m[6],m8=m[8],m9=m[9],m10=m[10],m12=m[12],m13=m[13],m14=m[14],bas=C[0],ray=C[1],plat=1/(C[2]*C[2]),loin=F.long+.03,l1=loin+1e-6,l2=l1*l1
  const P9=L.blocs14,ample=sqrt(max(m0*m0+m1*m1+m2*m2,m4*m4+m5*m5+m6*m6,m8*m8+m9*m9+m10*m10))*w*1.001
  for(let j=0;j<P9.length;j+=6){
  if(vif14.on){ // le paquet entier, vu de loin : a et b, la place de son centre autour de la charnière ; e, l'écart de ses points (la charnière est ovale : quinze pour cent de plus)
   const x=P9[j],y=P9[j+1],z=P9[j+2],e=P9[j+3]*ample*1.15,b=(m1*x+m5*y+m9*z+m13)*w-bas;if(b-e>l1||b+e<-l1)continue
   const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w,x2=ux*ux,z2=uz*uz,r=sqrt(x2+z2)
   if(r>.12+e){const a=r*(1-ray/sqrt(x2+z2*plat)),d=sqrt(a*a+b*b);if(d-e>l1)continue
    if(d>e&&!(a<0&&a+e>=0&&b+e>0)){const s=e/d,q=arc14(a,-b)+s*(1+.5708*s*s);if(q<-.2002)continue // le plus haut que ce paquet puisse monter (sauf à cheval sur le demi-tour, au-dessus de la charnière)
     let bas9=9;for(let o=d-e>=.36?ND-1:(d-e)/D0|0,f=d+e>=.36?ND-1:(d+e)/D0|0;o<=f;o++)if(T9[o]<bas9)bas9=T9[o]
     if(q+.034/max(d-e,.05)+1e-4<=bas9)continue}}
  }
  for(let i=P9[j+4],n9=P9[j+5];i<n9;i+=3){
   const x=L[i],y=L[i+1],z=L[i+2],b=(m1*x+m5*y+m9*z+m13)*w-bas;if(b>l1||b<-l1)continue
   const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w
   if(vif14.on){ // le calcul rapide : si, même en comptant large, ce point ne lève aucun volet plus haut qu'il n'est déjà, on passe
    const x2=ux*ux,z2=uz*uz,r2=x2+z2;if(r2<.0143)continue
    const a9=sqrt(r2)*(1-ray/sqrt(x2+z2*plat)),d2=a9*a9+b*b;if(d2>l2||d2<.0012249)continue
    const q9=arc14(a9,-b);if(q9<-.2001)continue
    const d9=sqrt(d2),g=d9<=.2?0:d9>=.3?1:(d9-.2)*10,e9=q9+(.02+.014*g*g*(3-2*g))/(d9<.05?.05:d9)+4e-5,o9=d9>=.36?ND-1:d9/D0|0;if(e9<=T9[o9])continue
    const k9=(arc14(ux,-uz)/pasA+N)%N,s9=k9|0,f9=k9-s9
    if(f9>2e-4&&f9<.9998){const n=s9*2+(f9<.5?0:1),h=d9<=.27?0:d9>=.43?1:(d9-.27)/.16,c=(d9-.035)/.075,p=c>=1?1:c*c*(3-2*c),v9=(e9-B[n*ND+o9])/(1-.4*h*h*(3-2*h))*p+1e-5;if(v9<=cible[s9]&&v9<=cible[(s9+1)%N])continue}
   }
   const r=hypot(ux,uz);if(r<.12)continue
   const sx=ux/r,cz=uz/r,a=r-rh(C,sx,cz),d=hypot(a,b);if(d>loin)continue
   const q=atan2(a,-b),pres=ease((d-.035)/.075);if(q<-.2||!pres)continue;const k=(atan2(sx,-cz)/pasA+N)%N,s=Math.floor(k)%N,t=(s+1)%N,o=min(ND-1,Math.floor(d/D0)),e=q+(.02+.014*ease((d-.2)/.1))/max(d,.05),tr=traine(d),v=(e-R[Math.floor((atan2(sx,-cz)/tau+1)%1*NF)%NF*ND+o])/tr*pres
   cible[s]=max(cible[s],v);cible[t]=max(cible[t],v)
  }}
 }
 ajustage.jupe=(p,d,F)=>{
  cible.fill(0);if(!F.pres14)bornes14(F);let vite=-1
  for(const l of p.legs){
   const vl=l.ajuste9?l.ajuste9.vif||0:30;if(vl>vite)vite=vl
   if(l.perdu)continue;const c=l.f<0?'L':'R'
   l.leg.updateMatrix();L9.multiplyMatrices(inv,l.leg.matrix)
   l.b.thigh.updateMatrix();pousser(F.cuisse[c],M.multiplyMatrices(L9,l.b.thigh.matrix),F);l.b.knee.updateMatrix();pousser(F.genou[c],M.multiplyMatrices(L9,l.b.knee.matrix),F)
  }
  // la toile est tendue d'un volet à l'autre : pas de pli plus raide que « pente » par volet
  const pente=ajustage.pente;for(let n=0;n<2;n++)for(let i=0;i<2*N;i++){const g=(i+N-1)%N,o=i%N,j=N-1-o,h=(j+1)%N;cible[o]=max(cible[o],cible[g]-pente);cible[j]=max(cible[j],cible[h]-pente)}
  const A=p.plis9??=new Float32Array(N+1),k=d?1-Math.exp(-d*ajustage.retombe):1,leve=13+3*vite;for(let i=0;i<N;i++){const c=min(cible[i],2.1);A[i]=c>A[i]?d?min(c,A[i]+d*leve):c:A[i]+(c-A[i])*k}
  A[N]=max(A[16],A[17],A[18]) // le fourreau suit la jupe, à gauche
  return A
 }
 Object.assign(ajustage,{pente:.24,retombe:6})
 globalThis.ajuster=(p,d,G=p.suit?.geometry,coupe=p.coupe||'')=>{
  if(!ajustage.on||p.light>1||p.outfit!=='armure'||!G?.attributes?.dye)return // au loin, rien ne se voit ; sans armure, rien ne gêne les jambes
  if((typeof stage==='object'&&stage||roam.active&&p!==a)&&!R.software&&ajustage.relever(G,coupe))return // une armure jamais vue : quelques images suffisent, et l'entrée n'accroche pas ; un visiteur que l'on croise en ville non plus
  const F=ajustage.gabarit(G,coupe);p.body.updateMatrix();inv.copy(p.body.matrix).invert()
  const lie=p.emp9?.actif&&!ajustage.essai9;let reste=0;for(const l of p.legs){if(lie){l.ajuste9=null;continue}l.leg.updateMatrix();M.multiplyMatrices(inv,l.leg.matrix);L9.copy(l.leg.matrix).invert().multiply(p.body.matrix).setPosition(0,0,0);reste=max(reste,ecarter(p,l,F,d))} // lie : au sol, empoignade.js place déjà les jambes hors des corps ; la jupe seule se plie
  const h=lie?0:p.souleve9||0,g=p.souleve9=min(ajustage.hausse,d?reste>h?min(reste,h+d*.7):reste+(h-reste)*Math.exp(-d*8):reste);if(g>.001){p.body.position.y+=g;p.body.updateMatrix();inv.copy(p.body.matrix).invert()}
  if(p.outfit!=='armure')return
  const A=ajustage.jupe(p,d,F),u=p.cloak.userData.plis?.value;if(u){for(let i=0;i<N;i+=4){const q=u[i>>2];q.x=A[i];q.y=A[i+1];q.z=A[i+2];q.w=A[i+3]}u[6].set(F.C[0],F.C[1],F.C[2],A[N])}
 }
}
//@@ melee.js
'use strict'
// La mêlée. Le moteur du duel, ouvert à six chevaliers : trois par camp au plus, ou chacun pour soi.
// Chaque chevalier joue « son » duel contre sa cible : le temps de ce duel, b, skill et manner sont les siens, et other() rend l'autre.
// Les règles du combat ne changent donc nulle part. Hors mêlée, rien de ce fichier n'agit : le duel à deux reste le même au pas près.
//  · Des tours d'attaque : un ou deux assaillants à la fois sur toi, les autres tournent, se replacent et menacent.
//  · Un adversaire hors de l'image prévient avant de frapper : une flèche au bord, un son de son côté.
//  · Une prise, une lutte au sol ou un fer croisé se finissent à deux : personne ne s'en mêle. Au tapis, personne ne frappe.
const melee={actif:false,cfg:null,quota:1,delai:.6,large:1,p1:null,p2:null,tiers:false,vol:false,dedans:false,volDe:null,vrai:null,choisi:null,envie:null,enviA:0,tourne:0,vy:0,yaw0:0,prochain:0,donne:0,bal:0,secours:0,partage:-9,compte:[0,0],attaquants:0,alertes:0}
const rival0=b,OFFENSE9=new Set(['hit','kick','rush','grip','plonge'])
{
 const M=melee,reserve={[blue]:[],[red]:[]},alea=(m,n)=>m+(n-m)*Math.random(),dom=typeof document.createElement==='function'&&!!document.body
 const LIENS=new Set(['hold','held','lutte','croise']),enPrise=p=>LIENS.has(p.k)||!!p.sous||!!p.monte
 M.enPrise=enPrise
 // ---- Le duel du moment ----------------------------------------------------------------------------
 // tiers : ni l'un ni l'autre n'est le joueur. Ces duels-là n'arrêtent pas l'image, n'écrivent rien et ne secouent pas la vue.
 const avec=M.avec=(p,q,f)=>{
  const P=M.p1,Q=M.p2,T9=M.tiers,B=b,S=skill,G=manner;M.p1=p;M.p2=q;M.tiers=p!==a&&q!==a;b=p===a?(q===a?B:q):p;skill=b.force9??S;manner=b.maniere9===undefined?G:b.maniere9
  try{return f()}finally{M.p1=P;M.p2=Q;M.tiers=T9;if(P){b=B;skill=S;manner=G}else{b=M.vrai;reglage(b)}} // la cible du joueur a pu changer pendant ce temps
 }
 const deux=other
 other=p=>{
  if(!M.actif)return deux(p);if(p===M.p1)return M.p2;if(p===M.p2)return M.p1
  if(M.vol)return M.dedans?M.volDe:(M.volDe=p,victimeDe(p)) // un tonneau en l'air : celui qu'il va rencontrer
  return p.cible||deux(p)
 }
 const presents=()=>fighters,vivant=p=>!p.hors,ennemi=(p,q)=>q!==p&&(M.cfg.solo||p.camp!==q.camp)
 M.ennemis=p=>fighters.filter(q=>ennemi(p,q)&&vivant(q))
 M.debout=c=>{let n=0;for(const p of fighters)if(p.camp===c&&vivant(p))n++;return n}
 function victimeDe(p){
  let o=null,best=null,D=1e9;for(const x of barrels)if(x.state==='air'&&x.owner===p&&!x.spent){o=x;break}
  if(!o)return p.cible||deux(p);for(const q of fighters)if(ennemi(p,q)&&vivant(q)){const d=dist(o,q);if(d<D){D=d;best=q}}
  return best||p.cible||deux(p)
 }
 // Le joueur regarde quelqu'un d'autre : tout ce qui dit « b » suit, l'écran compris.
 const cibler=M.cibler=q=>{
  if(!q)return;const vieux=M.vrai;M.vrai=a.cible=q;if(!M.p1){b=q;reglage(q)}if(q===vieux)return
  vieux?.gaze?.(0xffc048);q.lastMeter=-1;q.lastTenue='';mirePing=1;M.tourne=t;signal('cible',{p:q})
 }
 const reglage=q=>{if(!M.actif)return;skill=q.force9??skill;manner=q.maniere9===undefined?null:q.maniere9}
 const lier=(p,q)=>{p.lien9=q;q.lien9=p;p.cible=q;q.cible=p;if(p===a)cibler(q);else if(q===a)cibler(p)},delier=p=>{const q=p.lien9;p.lien9=null;if(q?.lien9===p)q.lien9=null}
 // ---- Les réserves ---------------------------------------------------------------------------------
 // Nés une fois, gardés ensuite : cachés, ils ne coûtent rien. Leur lampe reste éteinte : en allumer une recompilerait toutes les matières.
 function renfort(team,i){
  const L=reserve[team];if(L[i])return L[i]
  const p=fighter(team,1);Object.assign(p,{x:0,z:0,h:0,k:'',u:0,d:.5,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,loot:null,carry:null,second:false,air:null,look:null,armed:true,act:0,hp:maxHP,tenue:1,extra:true})
  p.accents.lamp.visible=false;p.accents.stars.visible=p.accents.swipe.visible=false
  // La cape des plus éloignés se redessine une image sur deux : personne ne le voit, le calcul est divisé par deux.
  const fl=p.cape.flush;let tour9=0;p.cape.flush=tout=>{if(!tout&&p.fin9>1&&++tour9%2)return;fl(tout)}
  L[i]=p;cacher(p);return p
 }
 M.renfort=renfort
 function cacher(p){p.root.visible=p.shadow.visible=false;p.accents.stars.visible=p.accents.swipe.visible=p.accents.signal.visible=false}
 const montrer=p=>{p.root.visible=p.shadow.visible=true}
 // Trois finesses de formes : la cible, ceux qui l'entourent, ceux du fond.
 M.affiner=(p,n)=>{
  if(R.software||!p.extra||p.fin9===n)return;p.fin9=n;p.light=n
  const forme=k=>{const c=k+'~'.repeat(n);return typeof figurine==='function'&&figurines.pret&&figurine(k,n)||forged.get(c)}
  for(const s in p.worn||{}){const g=forme(p.worn[s].key);if(g)p.worn[s].m.geometry=g}
  for(const k in p.weapons){const g=forged.get('arme'+k+'~'.repeat(n));if(g)p.weapons[k].children[0].geometry=g}
  if(typeof couper==='function')couper(p)
  // De loin, l'ombre du corps suffit : cimier, écu, arme et cape n'en portent plus, et personne n'y voit de différence.
  for(const s in p.worn||{})p.worn[s].m.castShadow=n<2&&s!=='cimier';for(const k in p.weapons)p.weapons[k].children[0].castShadow=!n;for(const m of p.cape.children)m.castShadow=n<2
 }
 // L'animation, elle, reste entière pour tout le monde : « light » n'allège que les formes.
 {const anime=animate;animate=(p,d)=>{if(!p.extra)return anime(p,d);const L=p.light;p.light=0;try{anime(p,d)}finally{p.light=L}}}
 // Ils naissent d'avance, un à la fois, pendant que le jeu est arrêté : le premier combat à plusieurs s'ouvre sans attendre.
 if(!R.software&&typeof later==='function'){const naitre=()=>{const q=[[blue,0],[red,0],[red,1],[blue,1]].find(([c,i])=>!reserve[c][i]);if(!q)return;if((paused||ended)&&!stage&&coulisses.pret&&figurines.pret&&!roam?.active&&!(typeof aisance==='object'&&aisance.calme?.())){renfort(...q);later(naitre,420)}else later(naitre,900)};later(naitre,6000)}
 // ---- Monter et démonter ---------------------------------------------------------------------------
 // cfg : {allies:[fiche],rivaux:[fiche],solo,quota,delai,souffle,secours}. Fiche : {nom,look,arme,maniere,force,souffles}.
 M.former=cfg=>{
  M.quitter(true);M.cfg=cfg;M.actif=true;M.quota=cfg.quota||1;M.delai=cfg.delai??.6;M.secours=cfg.secours||0;a.camp=0;let n=0
  b=M.vrai=rival0;fighters.length=0;fighters.push(a,rival0);rival0.fiche9=cfg.rivaux[0];rival0.camp=1
  cfg.rivaux.slice(1).forEach((c,i)=>{const p=renfort(red,i);p.fiche9=c;p.camp=cfg.solo?i+2:1;fighters.push(p)})
  cfg.allies?.forEach((c,i)=>{const p=renfort(blue,i);p.fiche9=c;p.camp=0;fighters.push(p)})
  for(const p of fighters){p.hors=p.absent=false;p.lien9=null;p.cible=null;montrer(p)}
  a.cible=rival0;rival0.cible=a;fight.melee=pas;if(dom)etiqueter()
 }
 M.quitter=doux=>{
  if(!M.actif)return;M.actif=false;fight.melee=null;b=M.vrai=rival0;skill=niveaux[niveau];manner=null
  for(const p of fighters){Object.assign(p,{cible:null,lien9:null,hors:false,absent:false,assaut:0,force9:undefined,maniere9:undefined,camp:undefined,coin:null});if(p.extra){drop(p);cacher(p)}}
  fighters.length=0;fighters.push(a,rival0);montrer(a);if(!roam.active)montrer(rival0);b.lastMeter=-1;b.lastTenue='';a.lastMeter=-1;if(dom)etiqueter();M.cfg=null
 }
 // Un chevalier neuf, à sa place : début de manche, ou renfort qui entre en lice.
 M.poser=(p,x,z,h)=>{Object.assign(p,{x,z,h,prevX:x,prevZ:z,floor:level(x,z)});p.root.position.set(x,p.floor,z);p.root.rotation.y=h;for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();p.fige9=null;p.road=null}
 // Où l'on se met : les camps face à face, le joueur devant. Sur la Passerelle, en file sur le tablier.
 fight.place=()=>{
  if(!M.actif)return;const S=fighters.filter(p=>p!==a&&p.camp===0),E=fighters.filter(p=>p.camp!==0),n=E.length,pont=layout==='pont',vers=(p,x,z)=>M.poser(p,x,z,atan2(x,z))
  if(M.cfg.solo){fighters.forEach((p,i)=>{const w=-.96+i*tau/fighters.length,r=pont?4.6:3.9;pont?vers(p,[-4.6,4.6,-1.6,1.6][i],i<2?0:i*1.1-2.7):vers(p,r*sin(w),r*cos(w))});return}
  if(pont){vers(a,-2.4,.3);S.forEach((p,i)=>vers(p,-4.5-1.2*i,i?-.9:.9));E.forEach((p,i)=>vers(p,2.3+1.7*i,[-.3,.9,-.9][i]));return}
  const ux=-.888,uz=.46,px=.46,pz=.888,D=S.length?3.1:2.6,pose=(p,s,c,r)=>vers(p,ux*s*(D+r)+px*c,uz*s*(D+r)+pz*c)
  pose(a,1,0,0);S.forEach((p,i)=>pose(p,1,(i?-1:1)*1.95,.75));E.forEach((p,i)=>pose(p,-1,n===2?(i?-1.35:1.35):n===3?[0,2.15,-2.15][i]:0,i?.55:0))
 }
 // ---- Ce que chacun fait ---------------------------------------------------------------------------
 const lourd=p=>p.k==='evade'?.15:p.k==='rush'||p.k==='hit'?3:p.guarding?2.6:hypot(p.x,p.z)>radius-.02?5:p.k==='fall'?6:p===a?1.5:1
 // Des corps qui ne se traversent pas. Entre adversaires, la distance du duel ; entre voisins, un peu moins. Un vaincu gêne à peine.
 function corps(){
  if(typeof glissades9==='function')glissades9() // l'élan d'un choc (contacts.js)
  for(const p of fighters)if(!(p.hors&&p.pose9))terrain(p)
  const n=fighters.length
  for(let k=0;k<4;k++){
   let bouge=false
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const p=fighters[i],q=fighters[j];if(p.absent||q.absent||p.air||q.air||p.lien9===q&&enPrise(p)||p.sous===q||q.sous===p)continue
    const L=dist(p,q);if(L>1.7||abs(p.floor-q.floor)>1.21)continue
    const veille=ennemi(p,q)&&(p.cible===q||q.cible===p),aTerre=p.k==='fall'||q.k==='fall',mort=p.hors||q.hors,need=mort?.8:aTerre?(veille?1.39:1.15):veille?1.66:1.3,over=min(need-L,need-L>.3?ecart14():9);if(over<.0001)continue
    const P=mort?(p.hors?9:.1):lourd(p),Q=mort?(q.hors?9:.1):lourd(q),r=P/(P+Q),h=L>.001?angle(p,q):i*1.7+j;move(p,h,-over*(1-r));move(q,h,over*r);bouge=true
    if(p.hors)bound(p,radius-.3);else terrain(p);if(q.hors)bound(q,radius-.3);else terrain(q)
   }
   if(!bouge)break
  }
 }
 // À qui s'en prendre. Chacun prend un adversaire que personne n'occupe déjà ; les alliés te laissent le tien.
 function attribuer(force){
  if(!force&&t-M.partage<.35)return;M.partage=t
  for(const p of fighters){
   if(p===a||p.hors||enPrise(p)||p.k&&p.k!=='fall'&&p.cible&&vivant(p.cible))continue
   let best=null,C=1e9;const ami=p.camp===0&&!M.cfg.solo
   for(const q of fighters)if(ennemi(p,q)&&vivant(q)){
    let c=dist(p,q)+2.4*abs(p.floor-q.floor);for(const o of fighters)if(o!==p&&o!==q&&vivant(o)&&o.cible===q)c+=o===a?(ami?3.4:0):M.cfg.solo?2.6:3.6
    if(q===p.cible)c-=2.4;if(q===p.vexe&&t-p.vexeA<4)c-=3;if(q===a)c-=M.cfg.solo?0:1.4;if(q.k==='fall')c+=q.sol?4:1;if(enPrise(q)&&q.lien9!==p)c+=3
    if(ami&&(a.k==='fall'||enPrise(a))&&q.cible===a)c-=4.5 // le joueur est à terre : on couvre
    if(c<C){C=c;best=q}
   }
   if(best&&best!==p.cible){p.cible=best;p.assaut=0;p.road=null;p.repli=null;if(ami)M.dire?.(p,best)}
  }
 }
 M.attribuer=attribuer
 const assaille=(p,q)=>p!==a&&p.cible===q&&vivant(p)
 // Les tours (p.assaut ; p.tour est déjà la rotation du corps, knight.js) : qui a le droit d'entrer dans la distance pour frapper. Celui qui vient de le faire laisse la place.
 function tours(){
  for(const q of fighters){
   if(!vivant(q))continue;let n=0,actifs=0,seul=null;for(const p of fighters)if(assaille(p,q)){n++;seul=p}
   if(!n)continue;const place=q===a?M.quota:2
   if(n===1){if(!(seul.assaut>t+5))seul.assaut=1e9;if(q===a)M.attaquants=1;continue}
   for(const p of fighters)if(assaille(p,q)&&p.assaut){
    if(p.assaut===1e9)p.assaut=t+1.2
    const occupe=OFFENSE9.has(p.k)&&!p.done;if(p.assaut<t+.3&&t-p.dernier9<9&&!p.k&&!p.repli&&(abs(p.floor-q.floor)>.7||dist(p,q)>3.6))p.assaut=t+.7 // le temps du chemin, d'une terrasse à l'autre, ne compte pas
    if(!occupe&&(p.assaut<t||p.k==='fall'||p.k==='hurt'||p.sous||p.repli||(p.coups9||0)-p.tourN>=p.tourMax)){p.assaut=0;p.souffle9=t+alea(.7,1.5)}else actifs++
   }
   if(q===a)M.attaquants=actifs
   if(actifs>=place||t<M.prochain||q.k==='fall'||enPrise(q)||closing>0)continue
   let best=null,C=1e9;for(const p of fighters)if(assaille(p,q)&&!p.assaut&&!p.k&&!p.sol){let c=dist(p,q)+(p.souffle9>t?3:0)+(q===a&&dehors(p)?2.6:0)+(p.weapon==='hands'?3:0)-.5*min(6,t-(p.dernier9??-9));if(c<C){C=c;best=p}}
   if(best){best.assaut=t+alea(2.4,3.9);best.tourN=best.coups9||0;best.tourMax=2+Math.floor(3*Math.random());best.dernier9=t;best.wait=clamp(best.wait,.1,.32);if(q===a)M.prochain=t+.55}
  }
 }
 // Peut-il frapper maintenant ? Deux coups ne tombent jamais ensemble, et qui n'est pas à l'image s'annonce d'abord.
 const portee=(p,k)=>k==='hit'?.394*weaponStats[p.weapon].duration:k==='rush'?rushStart*moveTimes.rush+.1:k==='kick'?.24:.17
 const reste=p=>p.done?9:p.k==='hit'?((p.geste?gestes[p.geste].at[0]:.394)-p.u)*p.d:p.k==='rush'?(rushStart+.08-p.u)*p.d:p.k==='kick'?(.365-p.u)*p.d:p.k==='grip'?(.5-p.u)*p.d:9
 function permis(p,k){
  const q=other(p);if(enPrise(q)&&q.lien9!==p)return false;if(q!==a)return p.assaut>0
  if(!(p.assaut>t))return false
  const c=portee(p,k);for(const o of fighters)if(o!==p&&o!==a&&o.cible===a&&OFFENSE9.has(o.k)&&abs(reste(o)-c)<.36)return false
  if(dehors(p)){if(!(t-p.alerte<2.2)){p.alerte=t;M.alertes++;p.wait=M.delai;alerter(p);return false}if(t-p.alerte<M.delai)return false}
  return true
 }
 // coups9 : les coups vraiment partis pendant son tour ; un refus n'en est pas un.
 {const agit=act;act=(p,k,...r)=>{if(!M.actif||p===a||!OFFENSE9.has(k))return agit(p,k,...r);if(!permis(p,k)){p.wait=max(p.wait,.07);return}const n=p.act;agit(p,k,...r);if(p.act!==n)p.coups9=(p.coups9||0)+1}}
 // Ceux qui attendent : à trois ou quatre pas, chacun sur son quartier du cercle, plutôt devant toi que dans ton dos.
 const ailes=[.62,.8,1.1,1.5,1.8]
 function ronde(p,q,L,h,d){
  const w=p.pas??={v:0,h:0};if(p.guarding){w.v=0;w.h=h;return true}
  p.wait=max(p.wait,.22);p.jambes=min(recul.reserve,(p.jambes||0)+d*.3);p.haleine=max(0,(p.haleine||0)-d)
  const loin=p.loin9??=alea(3.3,4.1),R0=loin+(enPrise(q)||q.k==='fall'?.5:0)+(p.weapon==='spear'?.3:0);if(L>R0+1.5||abs(p.floor-q.floor)>.7)return false // de loin ou d'en bas, il revient par les chemins
  // Sa place sur le cercle : écartée de ceux qui sont déjà là.
  const face=q===a?yaw+PI:p.coin??h,large=ailes[M.cfg.cran??1];if(q===a){let g=0;for(const o of fighters)if(o!==p&&vivant(o)&&o.cible===a){const e=angleDiff(angle(o,a),face);g+=e<0?-1:1}const e=angleDiff(h,face);p.cote9=abs(e)>.25?Math.sign(e):g>0?-1:1;p.vise9=face+p.cote9*large}else p.vise9=p.coin??=h
  const e=angleDiff(p.vise9,h),ts=clamp(e*1.7,-1,1),rs=clamp((R0-L)*1.3,-1,1);let X=cos(h)*ts*1.75+sin(h)*rs*1.7,Z=-sin(h)*ts*1.75+cos(h)*rs*1.7
  if(abs(e)<.16&&abs(R0-L)<.35){ // en place : il pèse d'un pied sur l'autre, et parfois fait mine d'entrer
   p.feint9??=t+alea(.8,2);if(t>p.feint9){const u=(t-p.feint9)/.62;if(u>1){p.feint9=t+alea(1.3,3.2);X=Z=0}else{const s=sin(tau*u)*2.5;X=-sin(h)*s;Z=-cos(h)*s}}else{X=cos(h)*.42*sin(t*.9+p.camp+p.loin9*5);Z=-sin(h)*.42*sin(t*.9+p.camp+p.loin9*5)}
  }
  for(const o of fighters)if(o!==p&&o!==q&&vivant(o)){const D=dist(p,o);if(D<2&&D>.01){const f=(2-D)*1.7;X+=(p.x-o.x)/D*f;Z+=(p.z-o.z)/D*f}}
  let v=hypot(X,Z);if(v<.05){w.v=0;w.h=h;return true}
  let k=atan2(-X,-Z);const x=p.x-sin(k)*.9,z=p.z-cos(k)*.9
  if(hypot(x,z)>radius-.7||!clearWay(p.x,p.z,x,z)){const n=issue(p,q,h);if(n===null||L>R0){w.v=0;w.h=h;return true}k=n;v=1.3}
  w.v=min(2.3,v);w.h=k;return true
 }
 {const pas0=fight.pas;fight.pas=(p,q,L,h,d)=>{
  if(!M.actif)return pas0(p,q,L,h,d)
  if(p.weapon==='hands'&&p.gear&&q.k!=='fall'&&fight.quest?.(p,q))return false // désarmé : son arme d'abord
  if(q.k==='fall'||p.carry)return pas0(p,q,L,h,d)
  if(enPrise(q)&&q.lien9!==p||!(p.assaut>t))if(ronde(p,q,L,h,d))return true
  return pas0(p,q,L,h,d)
 }}
 {const s0=fight.step;fight.step=(p,u,d)=>M.actif&&p.held&&p!==a?dist(p,other(p))>1.9?1.1:0:s0(p,u,d)}
 // ---- Coups qui débordent --------------------------------------------------------------------------
 // Ton coup touche celui qui est devant ta lame, même si tu en regardais un autre.
 function devant(){
  if(!OFFENSE9.has(a.k)||a.done||enPrise(a))return b
  const P=(a.k==='rush'?2.5:a.k==='hit'?a.geste?fight.reach(a):weaponStats[a.weapon].reach:2.2)+.3,cote=q=>cos(angle(a,q)-a.dir);if(vivant(b)&&dist(a,b)<P&&cote(b)>.45||a.k==='grip'&&b.k==='fall')return b
  let best=null,D=P;for(const q of fighters)if(ennemi(a,q)&&vivant(q)&&q.k!=='fall'&&abs(q.floor-a.floor)<.85){const L=dist(a,q);if(L<D&&cote(q)>.6){D=L;best=q}}
  return best||b
 }
 // Fauche, revers et tourbillon balaient : les autres adversaires dans l'arc sont touchés aussi, un peu moins fort.
 function balayer(avant){
  if(avant||!a.done||a.k!=='hit'||!a.geste||M.bal===a.act||!(a.geste==='fauche'||a.geste==='revers'||a.geste==='appuye'&&a.weapon==='axe'))return
  M.bal=a.act;const arc=a.geste==='appuye'?-1.1:gestes[a.geste].arc-.1
  for(const q of fighters)if(q!==M.touche&&ennemi(a,q)&&vivant(q)&&q.k!=='fall'&&!evading(q)&&!(enPrise(q))&&abs(q.floor-a.floor)<.85&&dist(a,q)<fight.reach(a)+.12&&cos(angle(a,q)-a.dir)>arc)avec(a,q,()=>impact(q,angle(a,q),weaponStats[a.weapon].force*.8,false,'hit'))
 }
 // La lame s'arrête où elle touche (contacts.js), pour ton duel et pour ceux qui s'en prennent à toi. Les autres se battent trop loin pour qu'on le voie.
 M.arreter=f=>{const paire=(p,q)=>avec(p,q,()=>{const L=p.light;p.light=0;try{f(p,q)}finally{p.light=L}});paire(a,M.touche||b);for(const p of fighters)if(p!==a&&!p.hors&&(p===b||p.cible===a))paire(p,other(p))}
 // ---- Un pas de mêlée ------------------------------------------------------------------------------
 function pas(d){
  M.yaw0=yaw;for(const p of fighters){const s=p.sous;if(s&&(s.k!=='lutte'||!s.monte)){s.monte=null;p.sous=null}} // une lutte rompue ne laisse personne dessous
  for(const p of fighters)if(p.lien9&&!enPrise(p)&&!enPrise(p.lien9))delier(p)
  attribuer();tours();viser(d);if(!(b.assaut>t)){b.guet=max(b.guet||0,t+.3);if(b.air&&!b.air.but)b.air.choix=true} // un plongeon aussi demande son tour
  {const q=M.touche=devant(),fait=a.done;avec(a,q,()=>tick(a,q,d));if((a.k==='hold'||a.monte)&&M.vrai!==q)cibler(q);balayer(fait)}
  for(const p of fighters){
   if(p===a)continue
   if(p.hors){if(p.pose9>1.6)continue;if(p.k==='fall'&&p.u>=.57&&!p.air)p.pose9=(p.pose9||0)+d}
   const q=other(p),hs=hitStop;avec(p,q,()=>tick(p,q,d));if(p!==a&&q!==a)hitStop=hs;if(p.hors&&p.k==='fall')p.u=min(p.u,.58)
  }
  corps()
 }
 // Une fois couché pour de bon, un vaincu ne demande plus aucun calcul.
 {const anime=animate;animate=(p,d)=>{if(M.actif&&p.hors&&p.pose9>1.6)return;anime(p,d)}}
 // ---- Règles autour des coups ----------------------------------------------------------------------
 {const frappe=impact;impact=(p,...r)=>{
  if(!M.actif)return frappe(p,...r)
  if(p.hors)return false
  if(M.vol){const q=M.volDe;M.dedans=true;try{if(q&&!ennemi(q,p)||enPrise(p))return false;return avec(q||other(p),p,()=>frappe(p,...r))}finally{M.dedans=false}}
  const q=M.p2?(p===M.p2?M.p1:M.p2):p===b?a:other(p);if(q&&q!==p&&!ennemi(q,p))return false
  if(enPrise(p)&&p.lien9&&p.lien9!==q)return false // une prise se finit à deux
  if(p!==a&&q&&q!==p.cible){p.vexe=q;p.vexeA=t}
  return M.p2?frappe(p,...r):avec(q,p,()=>frappe(p,...r))
 }}
 {const vole=barrelTick;barrelTick=d=>{if(!M.actif)return vole(d);M.vol=true;M.dedans=false;try{vole(d)}finally{M.vol=false}}}
 {const lache=releaseHold;releaseHold=p=>{if(!M.actif||!p.lien9||M.p2===p.lien9&&M.p1===p)return lache(p);const q=p.lien9;avec(p,q,()=>lache(p));delier(p)}}
 {const jette=shove;shove=p=>{if(!M.actif||!p.lien9)return jette(p);const q=p.lien9;avec(p,q,()=>jette(p))}}
 // Le fer croisé et sa séparation ne regardent que les deux qui s'y tiennent.
 const aDeux=f=>{const L=fighters.slice();fighters.length=0;fighters.push(a,b);try{return f()}finally{fighters.length=0;fighters.push(...L)}}
 {const c0=fight.croise;fight.croise=(p,q)=>{if(!M.actif||!c0)return c0?.(p,q);if(M.tiers)return false;const o=p===a?q:p,r=aDeux(()=>c0(p,q));if(r)lier(a,o);return r}}
 if(typeof decroiser==='function'){const d0=decroiser;decroiser=g=>M.actif?aDeux(()=>avec(a,b,()=>d0(g))):d0(g)}
 // Le marteau : sous la masse, un seul ; l'onde, elle, court vers tous les adversaires.
 {const s0=slam;slam=p=>{if(!M.actif)return s0(p);const o=underHammer(p);let q=p===a?b:other(p),D=hypot(q.x-o.x,q.z-o.z);for(const e of fighters)if(ennemi(p,e)&&vivant(e)){const L=hypot(e.x-o.x,e.z-o.z);if(L<D){D=L;q=e}}avec(p,q,()=>s0(p));const w=waves.at(-1);if(w){w.vus=w.hit?[q]:[];w.hit=true}}}
 {const w0=waveStep;waveStep=d=>{w0(d);if(!M.actif)return
  for(const w of waves)if(w.vus)for(const q of fighters)if(ennemi(w.p,q)&&vivant(q)&&!w.vus.includes(q)){const L=hypot(q.x-w.x,q.z-w.z);if(!(w.r>=L-.35&&L<=w.far))continue;w.vus.push(q)
   if(!evading(q)&&!q.air&&q.k!=='fall'&&!enPrise(q)&&abs(q.floor-w.floor)<.45&&!closing)avec(w.p,q,()=>{w.p.wave=Math.round(3+4*w.charge);q.daze=.5+.35*w.charge;if(impact(q,atan2(w.x-q.x,w.z-q.z),4.6,false,'onde')){q.sonne=t+.9+.5*w.charge;q.balance=min(q.balance,3)}else q.daze=0})}}}
 // Les duels des autres ne parlent pas, ne secouent pas la vue, et le public les acclame moins fort.
 {const dit=say;say=(s,d)=>{if(!M.tiers)dit(s,d)}}
 {const j0=jolt,s0=suspend,c0=cheer;jolt=(h,p)=>{if(!M.tiers)j0(h,p)};suspend=(s,r)=>{if(!M.tiers)s0(s,r)};cheer=i=>c0(M.tiers?i*.4:i)}
 // Un chevalier à bout de souffle reste à terre. La manche s'arrête quand un camp n'a plus personne debout.
 fight.hors=p=>{
  if(!M.actif)return false
  if(p===a){ // un allié debout te couvre une fois : tu te relèves
   if(M.secours>0&&M.debout(0)>1){M.secours--;a.souffles=1;const r=fight.rise(a);if(r){a.reserve=max(a.reserve,1);signal('secours',{p:a})}return r}
   p.hors=true;const q=meilleur();if(q)cibler(q);return false // le vainqueur se tient en face
  }
  p.hors=true;p.pose9=0;p.assaut=0;p.sol=null;drop(p);if(enPrise(p)&&p.lien9)releaseHold(p);signal('vaincu',{p,par:other(p)})
  for(const q of fighters)if(q!==a&&q.cible===p)q.cible=null;attribuer(true)
  const reste=M.cfg.solo?M.ennemis(a).length>0:M.debout(0)>0&&fighters.some(q=>q.camp===1&&vivant(q));return reste||!!M.cfg.suite?.(p)
 }
 M.absent=p=>{Object.assign(p,{hors:true,pose9:9,absent:true,x:60,z:60,floor:0,k:'',u:0,cible:null,assaut:0,hp:0});cacher(p);p.root.position.set(60,0,60)}
 // Un renfort entre en lice : remis à neuf, à sa place, dans un nuage de sable.
 M.entrer=(p,fiche,x,z)=>{
  p.fiche9=fiche;Object.assign(p,{absent:false,hors:false,pose9:0,k:'',u:0,d:.5,air:null,sol:null,tapis:0,lien9:null,sous:null,monte:null,cible:null,repli:null,rompt:0,carry:null,loot:null,balance:0,force:0,alt:0,wobble:0,wobbleSpeed:0,tenue:1,rest:0,guarding:false,guardUntil:0,block:0,wait:1.1,attacks:0,assaut:0,tourN:0,rushReady:0,nextThrow:t+4,grace:t+.8,alerte:-9,souffle9:0,dernier9:-9,vexe:null,coin:null,jambes:recul.reserve,held:0,charge:0,geste:null,quest9:null,pas:{v:0,h:0}})
  if(!R.software&&p.root.visible&&p.x<50)burst(p,0,'dust');montrer(p);mend(p);M.equiper(p);p.hp=fiche.vie||maxHP;M.poser(p,x,z,atan2(x-a.x,z-a.z));burst(p,p.h,'dust');foley(500,120,.3,.2);M.partage=-9
 }
 {const compte=fight.tally;fight.tally=p=>{if(!M.actif)return compte?.(p)??p.hp;const moi=!a.hors&&!M.ennemis(a).length;if(moi)return p===a?1:0;if(a.hors)return p===a?0:1
  const S=c=>fighters.reduce((s,q)=>s+((M.cfg.solo?q===a:q.camp===0)===c&&vivant(q)?q.souffles*100+q.hp:0),0),n=c=>fighters.filter(q=>(M.cfg.solo?q===a:q.camp===0)===c&&vivant(q)).length;return p===a?S(true)/max(1,n(true)):S(false)/max(1,n(false))}}
 // ---- Qui regarder ---------------------------------------------------------------------------------
 // Le plus menaçant des plus proches : devant, prêt à frapper, debout. On n'en change pas au milieu d'un geste, ni pour un rien.
 const menace=q=>dist(a,q)+.75*abs(angleDiff(angle(a,q),yaw))+(q.assaut>t&&q.cible===a?-1.5:0)+(q.cible===a?-.8:.9)+(q.k==='fall'?2.4:0)+(q===b?-1.7:0)+(enPrise(q)&&q.lien9!==a?2:0)+(q===M.choisi?-6:0)
 function viser(d){
  if(b.lien9===a||a.lien9||closing>0)return
  if(b.hors||!vivant(b)||!ennemi(a,b)){M.envie??=t;if(t-M.enviT>.55||!M.enviT){if(!M.enviT){M.enviT=t;return}const q=meilleur();M.enviT=0;if(q){M.choisi=null;cibler(q)}}return}
  M.enviT=0;if(M.choisi&&(M.choisi.hors||dist(a,M.choisi)>11))M.choisi=null
  if(a.k&&a.k!=='hurt'&&a.k!=='fall'||b.k==='fall'&&dist(a,b)<3.3&&!b.sol)return
  const q=meilleur();if(!q||q===b){M.envie=null;return}
  if(M.envie!==q){M.envie=q;M.enviA=t}else if(t-M.enviA>.3){M.envie=null;cibler(q)}
 }
 const meilleur=()=>{let best=null,C=1e9;for(const q of fighters)if(ennemi(a,q)&&vivant(q)){const c=menace(q);if(c<C){C=c;best=q}}return best}
 // La touche de visée : le suivant, de gauche à droite.
 M.suivant=()=>{
  const L=M.ennemis(a).filter(q=>q!==b);if(!L.length||a.lien9)return false
  const o=q=>{const e=angleDiff(angle(a,q),yaw);return ((angleDiff(angle(a,b),yaw)-e)%tau+tau)%tau};const q=L.sort((x,y)=>o(x)-o(y))[0];M.choisi=q;cibler(q);tone(880,1320,.08,'sine',.06);return true
 }
 {const l0=fight.lock;fight.lock=()=>{if(M.actif&&!roam.active&&!ended){if(!fight.locked)setMire(true);else M.suivant();return}l0()}}
 // Un glissé vif du pouce droit vers un ennemi, ou un doigt posé dessus, le désigne.
 M.designer=(dx,dy)=>{
  const w=atan2(-dx,-dy);let best=null,C=.9;for(const q of M.ennemis(a)){if(q===b)continue;const e=abs(angleDiff(angleDiff(angle(b.hors?a:b,q),yaw),w)),f=abs(angleDiff(angleDiff(angle(a,q),yaw),w)),c=min(e,f)+.03*dist(a,q);if(c<C){C=c;best=q}}
  if(best&&!a.lien9){M.choisi=best;cibler(best);tone(880,1320,.08,'sine',.06);return true}return false
 }
 {const pris=new Map()
  document.addEventListener('pointerdown',e=>{if(M.actif&&!paused&&!e.target?.closest?.('button,header,dialog,.sheet,#pad'))pris.set(e.pointerId,[e.clientX,e.clientY,globalThis.performance?.now?.()??0])},{capture:true,passive:true})
  document.addEventListener('pointerup',e=>{const o=pris.get(e.pointerId);if(!o)return;pris.delete(e.pointerId);if(!M.actif||paused||(performance.now()-o[2])>300)return
   const dx=e.clientX-o[0],dy=e.clientY-o[1],L=hypot(dx,dy);if(L>38)M.designer(dx,dy);else if(L<12&&dom){let best=null,D=70;for(const q of M.ennemis(a)){const s=M.ecran(q,1.1);if(s.z<1){const l=hypot(s.x-e.clientX,s.y-e.clientY);if(l<D){D=l;best=q}}}if(best&&best!==b&&!a.lien9){M.choisi=best;cibler(best);tone(880,1320,.08,'sine',.06)}}},{capture:true,passive:true})
  document.addEventListener('pointercancel',e=>pris.delete(e.pointerId),{capture:true,passive:true})}
 // Le manche poussé franchement vers un autre ennemi tout proche, puis Frappe : c'est lui que l'on veut.
 const orienter=()=>{
  if(!M.actif||a.k||a.lien9||a.carry)return;const o=controls();if(o.strength<.55)return
  const e0=dist(a,b)<4.4&&!b.hors?abs(angleDiff(angle(a,b),o.dir)):9;if(e0<.62)return
  let best=null,C=.55;for(const q of fighters)if(ennemi(a,q)&&vivant(q)&&q!==b&&q.k!=='fall'&&dist(a,q)<4.2){const e=abs(angleDiff(angle(a,q),o.dir));if(e<C){C=e;best=q}}
  if(best){M.choisi=null;cibler(best)}
 }
 {const f0=queueAction;queueAction=k=>{if(M.actif&&['hit','kick','rush','grip'].includes(k)&&!roam.active)orienter();f0(k)};const c0=fight.call;fight.call=(k,s)=>{orienter();c0(k,s)}}
 // ---- La vue ---------------------------------------------------------------------------------------
 // Où est la caméra, sans attendre le dessin : assez juste pour savoir qui est à l'image.
 const oeil={x:0,z:0,s:0,c:1,tan:1}
 function situer(){
  const w=1-ease((dist(a,b)-7.35)/3.17),k=.5*w,back=zoom*(fight.pres||1)*cos(pitch);oeil.s=sin(yaw);oeil.c=cos(yaw);oeil.x=a.x+(b.x-a.x)*k+oeil.s*back;oeil.z=a.z+(b.z-a.z)*k+oeil.c*back;oeil.tan=.4557*max(.3,camera.aspect||1.4)
 }
 const dehors=M.dehors=p=>{const X=p.x-oeil.x,Z=p.z-oeil.z,z=-(X*oeil.s+Z*oeil.c),x=X*oeil.c-Z*oeil.s;return z<.6||abs(x)>z*oeil.tan*.97}
 // Le recul qu'il faut pour garder tout le monde à l'image, sans dépasser la moitié en plus.
 function recadrer(d){
  let besoin=0;const s=sin(yaw),c=cos(yaw),w=1-ease((dist(a,b)-7.35)/3.17),fx=a.x+(b.x-a.x)*.5*w,fz=a.z+(b.z-a.z)*.5*w,T9=.4557*max(.3,camera.aspect||1.4)
  for(const q of fighters)if(q!==a&&vivant(q)&&dist(a,q)<8.5){const X=q.x-fx,Z=q.z-fz,x=abs(X*c-Z*s)+.75,z=-(X*s+Z*c);besoin=max(besoin,x/T9-z)}
  const but=a.monte||a.sous?1:min(clamp(besoin/(zoom*cos(pitch)),fighters.length>3?1.12:1,1.5),max(1.04,1.5-.11*max(0,hypot(oeil.x,oeil.z)-radius)));M.large=mix(M.large,but,min(1,d*(but>M.large?1.9:.9)))
 }
 // ---- À l'écoute -----------------------------------------------------------------------------------
 listeners.push((name,e)=>{
  if(name==='town'&&e.open)M.quitter()
  if(!M.actif)return
  if(name==='grip'||name==='lutte')lier(e.p,e.q)
  else if(name==='round'){
   M.large=1.1;M.pente=undefined;M.choisi=M.envie=null;M.enviT=0;M.tourne=-9;M.vy=0;M.prochain=t+1.1;M.partage=-9;M.alertes=0;M.bal=0;M.secours=M.cfg.secours||0
   for(const p of fighters){
    Object.assign(p,{hors:false,pose9:0,lien9:null,assaut:0,souffle9:0,dernier9:-9,alerte:-9,vexe:null,coin:null,loin9:undefined,feint9:undefined,tourN:0,tourMax:3})
    if(p===a){p.souffles=p.reserve=M.cfg.souffle??2;continue}
    M.equiper(p);p.hp=p.fiche9.vie||maxHP
   }
   reading=null;showReading?.();a.cible=rival0;cibler(rival0);attribuer(true);situer()
  }
  else if(name==='tick'){
   recadrer(e.d);if(!roam.active&&!fingers.size&&fight.locked){ // la vue tourne avec du poids : elle part et s'arrête en douceur quand on change de cible
    const v=clamp(angleDiff(yaw,M.yaw0)/max(e.d,1e-4),-3.4,3.4);M.vy=mix(M.vy,v,1-Math.exp(-e.d*(t-M.tourne<1?5:11)));yaw=M.yaw0+M.vy*e.d
    // Plus on est nombreux, plus la vue monte : on voit par-dessus les heaumes. Si tu la règles toi-même, elle n'y touche plus.
    const n=fighters.length-1-fighters.filter(p=>p.hors).length,but=n<2?.3:n<3?.43:.52;if(M.pente===undefined)M.pente=pitch;if(abs(pitch-M.pente)<.004||pitch<.26)M.pente=pitch=mix(pitch,but,min(1,e.d*1.5))}else{M.vy=0;if(fingers.size)M.pente=9}
   for(const p of fighters)if(!p.absent&&!p.air)bound(p,radius) // les lames croisées contre le mur ne poussent personne dedans
   fight.pres=M.large;situer()
   for(const p of fighters)if(p.extra)M.affiner(p,p===b?0:dist(p,a)<6.5&&!p.hors?1:2)
  }
 })
 // Habille, arme et règle un chevalier selon sa fiche.
 M.equiper=p=>{
  const c=p.fiche9;p.force9=c.force;p.maniere9=c.maniere||null;p.nom9=c.nom;p.souffles=p.reserve=c.souffles??0
  if(c.look)dress(p,{...starter,...c.look});else undress(p);equip(p,p.gear?c.arme||'sword':'hands');p.cape.reset?.();if(typeof donnerVisage==='function')donnerVisage(p,visageDe(c.nom))
  if(p.extra){p.fin9=undefined;M.affiner(p,1)}
 }
 // L'éclat au bout de la lame annonce aussi les gros coups de ceux que tu ne regardes pas (gestes.js le fait pour ta cible).
 let eclat9=null;if(!R.software&&typeof softDot==='function'){eclat9=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff3c4,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));eclat9.visible=false;eclat9.renderOrder=5;world.add(eclat9)}
 listeners.push(name=>{if(name!=='tick'||!eclat9)return;let p=null;if(M.actif)for(const q of fighters)if(q!==a&&q!==b&&q.cible===a&&q.k==='hit'&&q.sword.visible&&(q.geste==='plongeant'&&q.u>.3&&q.u<.46||q.geste==='appuye'&&q.u>.24&&(q.held||q.u<.36)))p=q
  eclat9.visible=!!p;if(p){p.sword.localToWorld(eclat9.position.set(0,0,-({spear:2,hammer:1,axe:1.1}[p.weapon]||1.3)));eclat9.scale.setScalar(max(.01,p.held?.3+.5*p.charge+.05*sin(t*40):.55*sin(PI*clamp((p.u-.3)/.16))));eclat9.material.color.setHex(p.held&&p.charge>=1?0xffb23c:0xfff3c4)}})
 // ---- À l'écran ------------------------------------------------------------------------------------
 const projete=V();M.ecran=(p,h=2.35)=>{projete.set(p.x,p.floor+h,p.z).project(camera);return {x:(projete.x+1)*innerWidth/2,y:(1-projete.y)*innerHeight/2,z:projete.z}}
 let boite=null,compte=null,fleches=[];const fiches=new Map()
 function etiqueter(){
  if(!boite){boite=make('div');boite.id='melee9';boite.setAttribute('aria-hidden','true');for(let i=0;i<3;i++){const f=make('i','fleche9');f.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 3l14 25q-14-7-28 0z"/></svg>';boite.append(f);fleches.push({o:f,p:null,fin:0})}compte=make('div');compte.id='debout9';$('#board').append?.(compte);document.body.append(boite)}
  boite.hidden=compte.hidden=!M.actif;document.body.classList.toggle('melee',M.actif);for(const [p,f] of fiches)f.o.hidden=true;if(!M.actif)return
  for(const p of fighters)if(p!==a){let f=fiches.get(p);if(!f){const o=make('div','tete9'),n=make('b'),j=make('u'),d=make('q');o.append(d,n,el9('i',j));boite.append(o);fiches.set(p,f={o,n,j,d,hp:-1,nom:'',cls:'',x:0,y:0,dit:0})}f.o.hidden=false;f.hp=-1}
 }
 const el9=(tag,...k)=>{const e=make(tag);e.append(...k);return e}
 // Une phrase d'allié, au-dessus de sa tête.
 M.bulle=(p,s,d=1.7)=>{const f=fiches.get(p);M.dernierMot=s;if(!f)return;f.d.textContent=s;f.d.classList.add('on');f.dit=t+d}
 let vuCompte=''
 function peindre9(){
  if(!boite)return;camera.updateMatrixWorld();const on=!stage&&!ended&&!(closing>0)&&!roam.active;if(boite.hidden===on)boite.hidden=!on
  // Une étiquette ne monte ni sur le tableau, ni sur le message du moment.
  const petit=innerHeight<=520,plafond=petit?108:msg>0?clamp(innerHeight*.17,95,173)+71:144;M.haut9=M.haut9?mix(M.haut9,plafond,.16):plafond
  for(const p of fighters){
   const f=fiches.get(p);if(!f)continue
   const s=M.ecran(p,p.k==='fall'?1.25:p.head.visible&&p.plume.visible?2.62:2.4),vu=on&&!p.hors&&s.z<1&&s.x>-40&&s.x<innerWidth+40&&s.y>0,cls='tete9 '+(p.camp===0?'azur':'gueules')+(p===b?' vise':'')+(p.assaut>t&&p.cible===a?' monte':'')
   if(f.vu!==vu){f.vu=vu;f.o.style.display=vu?'':'none'}if(!vu)continue
   if(f.cls!==cls){f.cls=cls;f.o.className=cls}if(f.hp!==p.hp){f.hp=p.hp;f.j.style.width=max(0,p.hp)+'%'}if(f.nom!==p.nom9){f.nom=p.nom9;f.n.textContent=p.nom9||''}
   if(f.dit&&t>f.dit){f.dit=0;f.d.classList.remove('on')}
   f.o.style.transform=`translate(${s.x.toFixed(1)}px,${max(s.y,p===b?M.haut9:M.haut9-26).toFixed(1)}px) translate(-50%,-100%)`
  }
  for(const f of fleches){
   const p=f.p,oui=on&&p&&t<f.fin&&!p.hors&&dehors(p);if(f.oui!==oui){f.oui=oui;f.o.classList.toggle('on',!!oui)}if(!oui){f.p=null;continue}
   const e=angleDiff(angle(a,p),yaw),X=innerWidth*(.5-.445*sin(e)),Y=innerHeight*(.5-.36*cos(e));f.o.style.transform=`translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%) rotate(${(-e*180/PI).toFixed(0)}deg)`
  }
  const cle=M.cfg.solo?'s'+M.ennemis(a).length:fighters.map(p=>(p.camp===0?'a':'b')+(p.hors?0:1)).join('')
  if(cle!==vuCompte){vuCompte=cle;const rang=(c,L)=>{const o=make('span',c);o.append(...L.map(p=>make('i',p.hors?'':'on')));return o};compte.replaceChildren(rang('azur',fighters.filter(p=>p.camp===0)),rang('gueules',fighters.filter(p=>p.camp!==0)));compte.setAttribute('aria-label',M.cfg.solo?'Encore '+M.ennemis(a).length+' adversaires':'Debout : '+M.debout(0)+' contre '+M.debout(1))}
 }
 {const c0=fight.cadre;fight.cadre=()=>{c0?.();if(M.actif&&dom)peindre9()}}
 {const affiche=updateHud;updateHud=()=>{affiche();if(!M.actif)return;const s=M.cfg.titre?.()||(limitSeconds?$('#modeName').textContent.replace(/^Duel · /,''):'');setText('#modeName',s);if(dom&&M.pastille!==!!s){M.pastille=!!s;$('#board').classList.toggle('nu9',!s)}}}
 // L'alerte : une flèche au bord de l'écran et une note qui vient de ce côté-là.
 function alerter(p){
  const e=angleDiff(angle(a,p),yaw);signal('alerte',{p,cote:sin(e)>0?-1:1,dos:cos(e)<-.3})
  const f=fleches.find(f=>f.p===p)||fleches.find(f=>!f.p||t>=f.fin)||fleches[0];if(f){f.p=p;f.fin=t+1.5}
  if(!audioOn())return;const n=sound.currentTime,g=sound.createGain(),pan=sound.createStereoPanner?.();if(pan){pan.pan.value=clamp(-sin(e)*1.2,-1,1);g.connect(pan);pan.connect(master)}else g.connect(master)
  for(const [k,f0] of [[0,cos(e)<-.3?392:523],[.11,cos(e)<-.3?587:784]]){const o=sound.createOscillator();o.type='triangle';o.frequency.value=f0;o.connect(g);o.start(n+k);o.stop(n+k+.12)}
  g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.16,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+.3)
 }
 // La touche de visée se présente d'une phrase, deux fois au plus.
 listeners.push((name,e)=>{
  if(!M.actif||name!=='tick'||closing>0||msg>0||a.k||stage||t<(M.conseil||0))return;const L=M.ennemis(a).length;if(L<2||(met9.suivant||0)>1){M.conseil=t+5;return}
  if(!M.conseil){M.conseil=t+5;return}learn9('suivant',(met9.suivant||0)+1);M.conseil=t+30;say('La petite cible passe au rival suivant',2.6)})
 // ---- Les alliés parlent peu -----------------------------------------------------------------------
 let motA=-9
 const parle=(p,s,pause=3.6)=>{if(!p||t-motA<pause||closing>0)return false;motA=t;M.bulle(p,s);return true},allie=()=>fighters.filter(p=>p!==a&&p.camp===0&&vivant(p)&&!M.cfg?.solo&&p.k!=='fall').sort((x,y)=>dist(x,a)-dist(y,a))[0]
 M.dire=(p,q)=>{if(a.k==='fall'||enPrise(a))parle(p,'J’arrive !',2.4);else if(Math.random()<.5)parle(p,un9(['Je le tiens !','Celui-là est pour moi !','Je m’en occupe !']),6)}
 const un9=L=>L[Math.floor(Math.random()*L.length)]
 listeners.push((name,e)=>{
  if(!M.actif||M.cfg.solo)return
  if(name==='round')motA=t
  else if(name==='alerte')parle(allie(),e.dos?'Derrière toi !':e.cote<0?'À gauche !':'À droite !',1.6)
  else if(name==='secours')parle(allie(),'Relève-toi, je te couvre !',0)
  else if(name==='vaincu'){if(e.p.camp===1)parle(allie(),e.par===a?un9(['Bien joué !','Quel coup !']):'Un de moins !',2)}
  else if(name==='tapis'&&e.p===a)parle(allie(),'Tiens bon !',1.5)
 })
}
//@@ maitre.js
'use strict'
// Les maîtres d'armes. Au-dessus du Champion, un rival ne frappe pas plus fort et n'encaisse pas mieux : il joue mieux.
//  · Il se tient juste hors de portée, et punit le coup qui part dans le vide.   Parade : ne frappe que lorsqu'il est à portée.
//  · Il enchaîne deux ou trois gestes, jamais les mêmes.                          Parade : garde l'écu haut jusqu'au dernier.
//  · Il feinte : la lame se lève, redescend, et le vrai coup suit.                Parade : ne lâche pas ta garde, ou frappe pendant la feinte.
//  · Garde brisée, il suit d'un gros coup ; après sa parade, il répond.           Parade : esquive aussitôt.
//  · Il change de rythme, et relit tes habitudes.                                 Parade : change aussi.
// Chaque coup garde l'élan, le cercle ou l'éclat qui l'annonce. Et chaque rival, à tous les niveaux, a sa ruse : on le reconnaît à elle.
const esprit9=p=>{const f=forceQui(p);return f>=1.13?2:f>1.005?1:0} // 0 : comme avant ; 1 : maître d'armes ; 2 : légende
const ruses9={
 patience:'attendre ton coup dans le vide',estoc:'piquer de très loin',enfonce:'briser la garde, puis assommer',feinte:'faire semblant, puis frapper',perchoir:'monter pour te tomber dessus',
 tonnerre:'faire trembler le sol',riposte:'attendre derrière l’écu, puis répondre',tonneau:'lancer tout ce qui roule',glisse:'frapper, puis disparaître',charges:'foncer, et frapper dans la foulée',etreinte:'te ceinturer en pleine course',tournoie:'passer sur ton flanc',toutes:'changer sans cesse de manière'}
const maitre={on:true,compte:{}} // compte : ce qui a servi, pour les essais
{
 const alea=(m,n)=>m+(n-m)*Math.random(),de=L=>L[Math.floor(Math.random()*L.length)],note=k=>{maitre.compte[k]=(maitre.compte[k]||0)+1}
 const tete=p=>p.tete9??={suite:null,suiteA:0,feinte:null,vu:-1,garde:-1,rythme:null,ruse:null,ruseA:t+alea(3,6),dernier:'',fuit:0,geste:null}
 const oublier=()=>{for(const p of fighters)p.tete9=null}
 const frais=q=>q.essai9&&q.essai9.act===q.act?q.essai9:null,arme9=p=>weaponStats[p.weapon],allonge=p=>arme9(p).reach
 const ruseDe=p=>maniereDe(p)?.ruse||''
 // Combien souvent la ruse revient : rarement chez l'écuyer, souvent chez une légende.
 const entrain=p=>clamp(forceQui(p)*1.15-.1,.28,1.25)
 // ---- Ce qu'il voit ----------------------------------------------------------------------------------
 // Un coup est « dans le vide » quand son moment de contact est passé sans rien toucher : il reste à découvert le temps de revenir.
 const finContact=q=>q.k==='hit'?q.geste?gestes[q.geste].at[1]:.56:q.k==='kick'?.59:q.k==='rush'?rushEnd:q.k==='grip'?.55:9
 const vide=q=>{const e=frais(q);return !!e&&!e.touche&&!q.air&&q.u>finContact(q)&&q.u<.93}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){oublier();maitre.dit=false;return}
  if(name==='act')e.p.essai9={act:e.p.act,touche:false}
  else if(name==='hit'||name==='guard'||name==='parry'||name==='croise'){for(const p of [e.p,e.q])if(p?.essai9)p.essai9.touche=true
   if(name==='hit'&&e.p!==a&&e.p.tete9){e.p.tete9.suite=null;if(e.p.tete9.feinte)e.p.tete9.feinte=null;if(e.p.tete9.ruse&&e.p.tete9.ruse!=='perchoir')finir(e.p)}
   // Sa parade appelle une réponse.
   if(name==='parry'&&e.p!==a&&maitre.on&&bot&&!wire&&(esprit9(e.p)||ruseDe(e.p)==='riposte')){suivre(e.p,[de(['revers1','plongeant'])]);note('réponse')}
   if(name==='guard'&&e.p!==a&&maitre.on&&bot&&!wire&&e.kind==='hit'&&esprit9(e.p)&&Math.random()<.35+.25*esprit9(e.p)){e.p.guardUntil=t+.04;suivre(e.p,[de(['hit','revers1','hit'])]);note('riposte')}}
  // Une garde brisée : le gros coup suit, bien visible.
  else if(name==='break'&&maitre.on&&bot&&!wire){const p=other(e.p);if(p&&p!==a&&p!==e.p&&(esprit9(p)||ruseDe(p)==='enfonce')){suivre(p,[p.weapon==='hammer'||p.weapon==='axe'?'plongeant':de(['plongeant','appuye'])]);note('après garde brisée')}}
 })
 const suivre=(p,L)=>{const T9=tete(p);T9.suite=L;T9.suiteA=t+1.5;p.wait=0}
 // ---- Ses enchaînements --------------------------------------------------------------------------------
 const suites={
  sword:[['hit','hit','revers1'],['revers1','revers2'],['hit','fauche','plongeant'],['hit','kick','hit'],['fauche','hit','hit']],
  sun:[['hit','hit','plongeant'],['revers2','revers1'],['fauche','plongeant'],['hit','kick','appuye']],
  spear:[['hit','appuye'],['hit','hit','kick'],['fauche','hit','appuye'],['hit','revers1']],
  axe:[['hit','plongeant'],['fauche','appuye'],['kick','plongeant'],['revers1','hit']],
  hammer:[['hit','kick'],['kick','plongeant'],['fauche','hit']],
  hands:[['hit','hit','revers1'],['hit','kick'],['hit','grip'],['fauche','hit','appuye']]}
 const tenu=(p,x)=>p.letGo=t+arme9(p).duration*gestes.appuye.d*.3+x // combien de temps la lame reste levée
 // Un mot de la suite devient un geste : ce qui se fait avec « hit » passe par p.next (gestes.js).
 function jouer(p,k){
  if(k==='kick'||k==='grip'||k==='rush')return k
  if(k!=='hit'){p.next=k==='revers1'?{k:'revers',side:1}:k==='revers2'?{k:'revers',side:-1}:{k};if(k==='appuye')tenu(p,alea(.12,.4))}else p.next=null
  return 'hit'
 }
 const plan0=rivalPlan
 rivalPlan=(p,q,when)=>{
  const vieux=plan0?.(p,q,when);if(!maitre.on||when!=='attack')return vieux
  const T9=tete(p),E=esprit9(p);if(T9.suite?.length&&t<T9.suiteA){const k=T9.suite.shift();T9.suiteA=t+1.6;return jouer(p,k)}
  if(vieux||!E&&!(Math.random()<.22*entrain(p)))return vieux
  if(q.guarding&&Math.random()<.4)return null // sur une garde haute, il garde ses vieux tours : le pied, la saisie
  // Une feinte avant le vrai coup.
  if(E&&!T9.feinte&&Math.random()<.13+.1*E&&!p.corps?.jambe){feinter(p);return 'hit'}
  if(Math.random()<.3+.22*E){const L=suites[p.weapon].filter(s=>s.join()!==T9.dernier),s=de(L);T9.dernier=s.join();T9.suite=s.slice(1);T9.suiteA=t+1.6;note('suite');return jouer(p,s[0])}
  return null
 }
 // La lame se lève comme pour un coup appuyé, puis redescend : le vrai coup part juste après.
 function feinter(p,n=1){const T9=tete(p);T9.feinte={n,fin:t+arme9(p).duration*gestes.appuye.d*.3+alea(.05,.16)};p.next={k:'appuye'};p.letGo=t+9;note('feinte')}
 function ranger(p){
  const T9=tete(p),f=T9.feinte;if(!f)return
  if(p.k!=='hit'||p.geste!=='appuye'||!p.held){if(t>f.fin+.3||p.k&&p.k!=='hit')T9.feinte=null;return}
  if(t<f.fin)return
  Object.assign(p,{k:'',u:0,held:0,charge:0,geste:null,done:true});if(f.n>1){T9.feinte=null;feinter(p,f.n-1);act(p,'hit');return}
  T9.feinte=null;suivre(p,[de(['hit','revers1','fauche','hit'])]);p.wait=Math.random()<.4?.24:.03 // parfois un temps de retard, pour qui a baissé sa garde
 }
 // ---- Sa garde -----------------------------------------------------------------------------------------
 {const garde0=rivalGuards;rivalGuards=(p,q,L)=>{
  if(!maitre.on)return garde0(p,q,L)
  const T9=tete(p),veille=T9.ruse==='riposte'&&t<T9.fin;if(veille&&!p.k&&L<4){if(q.k==='kick'&&!q.done&&q.u<.2&&T9.garde!==q.act){T9.garde=q.act;if(Math.random()<.25*entrain(p)){finir(p);act(p,'evade');return false}}
   if(q.k==='hit'&&!q.done&&q.act!==T9.garde){const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d;if(reste<.2){T9.garde=q.act;if(Math.random()<.3+.3*entrain(p)){p.guarding=false;p.guardTime=t;p.sharp=true}}}return true}
  const g=garde0(p,q,L),E=esprit9(p);if(g||p.k||!E)return g
  // Il ne se laisse pas cueillir par le premier coup d'une série.
  if(q.act===T9.garde||q.done||L>3.1||q.k!=='hit'||q.held)return false;const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d;if(reste>.19||reste<.02)return false
  T9.garde=q.act;if(Math.random()<.1+.18*E){if(Math.random()<.3&&fight.able?.(p,'evade')!==false){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.05;return false}p.sharp=Math.random()<.06+.14*E;p.guardUntil=t+(p.sharp?.26:.4);p.wait=.1;note('vigilance');return true}
  return false
 }}
 // ---- Ses pas --------------------------------------------------------------------------------------------
 // Un cercle juste hors de portée ; il entre quand le temps est venu, et ressort.
 function danser(p,q,L,h,d){
  const T9=tete(p),w=p.pas??={v:0,h:0},r=T9.rythme;if(!r||t>r.fin)T9.rythme={vif:!r?.vif,fin:t+alea(1.8,4.2),d:alea(.2,.6)}
  if(!(p.wait>.1)||p.guarding||p.repli||p.rompt>t||p.carry)return false
  p.wait-=d*(T9.rythme.vif?1.9:.8)*(.85+.2*esprit9(p));const but=max(allonge(q)+T9.rythme.d,allonge(p)-.1),R0=clamp((but-L)*1.6,-1,1),s=p.orbit||1;if(L>but+1.6)return false
  let X=sin(h)*R0*2.2+cos(h)*s*(T9.rythme.vif?1.5:.9),Z=cos(h)*R0*2.2-sin(h)*s*(T9.rythme.vif?1.5:.9);const v=hypot(X,Z),k=atan2(-X,-Z),x=p.x-sin(k)*.9,z=p.z-cos(k)*.9
  if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z)){p.orbit=-s;return false}
  w.v=min(2.5,v);w.h=k;return true
 }
 // ---- Les ruses -----------------------------------------------------------------------------------------
 const finir=p=>{const T9=tete(p);T9.ruse=null;T9.ruseA=t+alea(4.5,9)/entrain(p)}
 // Le perchoir le plus proche : le haut d'une terrasse d'où l'on peut fondre sur l'autre.
 function perchoir(p,q){
  let best=null,C=11;for(const g of grounds()){if(g.deck)continue;const u=(g.top+g.end)/2,s=g.side*u;for(const v of [-1,1]){const o=g.axis==='x'?{x:s,z:v*(g.width-.7)}:{x:v*(g.width-.7),z:s},c=dist(p,o)+.6*dist(q,o);if(c<C+6&&dist(q,o)<9){if(!best||c<best.c)best={...o,c}}}}
  return best
 }
 const commencer={
  patience:(p,q,L)=>L<4.2&&{fin:t+alea(2.2,3.6)},
  estoc:(p,q,L)=>L>2.7&&L<allonge(p)+1.5&&abs(p.floor-q.floor)<.4&&{geste:'appuye',tenir:alea(.35,.6),fin:t+1.7},
  tonnerre:(p,q,L)=>p.weapon==='hammer'&&L>1.6&&L<4&&abs(p.floor-q.floor)<.3&&{geste:'appuye',tenir:alea(.45,.85),fin:t+2.2},
  enfonce:(p,q,L)=>q.guarding&&L<2.2&&{suite:['kick','plongeant']},
  feinte:(p,q,L)=>L<allonge(p)+.7&&{feinte:Math.random()<.45?2:1,fin:t+1.6},
  perchoir:(p,q,L)=>{if(q.floor>.6||p.corps?.jambe)return null;const o=perchoir(p,q);return o&&{but:o,fin:t+8}},
  riposte:(p,q,L)=>L<3.2&&!p.carry&&fight.able?.(p,'guard')!==false&&hasShield(p)&&p.tenue>.6*(p.fond??1)&&{fin:t+alea(1.3,2.3)},
  tonneau:(p,q,L)=>{if(L<3.6||L>10||p.carry||fight.able?.(p,'pickup')===false)return null;const o=barrels.filter(o=>o.state==='ground'&&abs(o.y-.48-p.floor)<.55&&dist(o,p)<6&&dist(o,q)>2.4).sort((x,y)=>dist(x,p)-dist(y,p))[0];return o&&{but:o,fin:t+6}},
  glisse:(p,q,L)=>L<allonge(p)+.2&&{suite:['hit'],fuit:true},
  charges:(p,q,L)=>L>3&&L<7&&abs(p.floor-q.floor)<.5&&fight.elance(p)&&{charge:1,fin:t+3},
  etreinte:(p,q,L)=>L>2.6&&L<6&&abs(p.floor-q.floor)<.3&&fight.elance(p)&&fight.able?.(p,'grip')!==false&&{ceinture:true,fin:t+2},
  tournoie:(p,q,L)=>L<3.4&&L>1.7&&{flanc:Math.random()<.5?-1:1,fin:t+1.6}}
 function ruser(p,q,L,h,d){
  const T9=tete(p),w=p.pas??={v:0,h:0}
  if(!T9.ruse){
   if(t<T9.ruseA||q.k==='fall'||p.repli||p.guarding||p.carry||p.weapon==='hands'||!(Math.random()<d*1.6*entrain(p)))return false
   let k=ruseDe(p);if(k==='toutes')k=de(['patience','feinte','riposte','perchoir','charges','tournoie','glisse','enfonce']);const r=commencer[k]?.(p,q,L);if(!r){if(ruseDe(p)==='toutes')T9.ruseA=t+.5;return false}
   Object.assign(T9,{fin:0,geste:null,tenir:0,suiteR:null,but:null,fuit:false,charge:0,ceinture:false,flanc:0},r);T9.ruse=k;note('ruse '+k);signal('ruse',{p,k});if(!melee.actif&&!maitre.dit&&msg<=0){maitre.dit=true;say('Sa ruse : '+ruses9[ruseDe(p)],2)} // une fois par duel, on dit à quoi on a affaire
   if(r.suite){suivre(p,r.suite.slice());if(!r.fuit)finir(p);else T9.fin=t+1.8}
   if(r.feinte){feinter(p,r.feinte);act(p,'hit');finir(p);return true}
   if(r.geste){p.next={k:r.geste};act(p,'hit');if(p.k==='hit'){tenu(p,r.tenir)}finir(p);return true}
   if(r.ceinture){act(p,'rush');if(p.k==='rush')p.ceinture=true;finir(p);return true}
  }
  if(t>T9.fin){finir(p);return false}
  switch(T9.ruse){
   case 'patience':{ // juste hors de portée ; vide() fait le reste
    p.wait=max(p.wait,.12);const but=allonge(q)+.28,R0=clamp((but-L)*1.9,-1,1),s=p.orbit||1;let X=sin(h)*R0*2.4+cos(h)*s*.8,Z=cos(h)*R0*2.4-sin(h)*s*.8;const k=atan2(-X,-Z),x=p.x-sin(k)*.9,z=p.z-cos(k)*.9;if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z)){p.orbit=-s;if(L<1.9)finir(p);return false}w.v=min(2.6,hypot(X,Z));w.h=k;return true}
   case 'riposte':w.v=L>2.7?1.2:0;w.h=h;p.wait=max(p.wait,.08);return true
   case 'perchoir':{
    if(p.floor-q.floor>1.2){ // en haut : il guette, puis fond (ressorts.js)
     if(p.floor-q.floor>=ressorts.reglages.haut&&L>1.7&&L<ressorts.reglages.portee&&Math.random()<d*3.2){if(ressorts.plonger(p)){p.wait=.7;finir(p);return true}}w.v=dist(p,T9.but)>.5?1.6:0;w.h=angle(p,T9.but);return true}
    const o=route(p,T9.but);w.v=2.65*(maniereDe(p)?.speed||1)*1.12;w.h=angle(p,o);if(L<1.7&&p.floor<.5){finir(p);return false}return true}
   case 'tonneau':{const o=T9.but;if(p.carry){finir(p);return false}if(o.state!=='ground'){finir(p);return false}if(dist(p,o)<1.45){grab(p,o);p.wait=.32;p.nextThrow=t+7;finir(p);w.v=0;return true}w.v=2.7*(maniereDe(p)?.speed||1);w.h=angle(p,route(p,o));return true}
   case 'glisse': // il a frappé : d'un bond, il n'est plus là
    if(!T9.suite?.length&&T9.fuit&&!p.k){const k=issue(p,q,h);if(k!==null){act(p,'evade');if(p.k==='evade'){p.dir=k;p.dodgeSide=sin(k-p.h)>0?1:-1;p.wait=alea(.35,.8)}}finir(p)}return false
   case 'charges': // une seule charge, puis la lame dans la foulée s'il est encore près : jamais une seconde
    if(T9.charge){const n=p.act;if(!p.k&&L>1.9&&L<7.5)act(p,'rush');if(p.act===n){finir(p);return false}T9.charge=0;T9.fin=t+2.4;w.v=0;w.h=h;return true}
    if(q.k!=='fall'&&L<allonge(p)+1.2)suivre(p,[de(['revers1','fauche','hit'])]);finir(p);return false
   case 'tournoie':{const k=h+T9.flanc*(PI/2-.25);act(p,'evade');if(p.k==='evade'){p.dir=k;p.dodgeSide=sin(k-p.h)>0?1:-1;suivre(p,[de(['revers1','hit','fauche'])])}finir(p);w.v=0;w.h=h;return true}
  }
  return false
 }
 {const pas0=fight.pas;fight.pas=(p,q,L,h,d)=>{
  if(!maitre.on||p===a||!bot||wire||school||!maniereDe(p)&&!esprit9(p))return pas0(p,q,L,h,d)
  const T9=tete(p),E=esprit9(p),libre=!melee.actif||p.assaut>t&&!(melee.enPrise(q)&&q.lien9!==p)
  if(!libre||q.k==='fall'){if(T9.ruse)finir(p);T9.suite=null;return pas0(p,q,L,h,d)}
  // Un coup dans le vide, à portée : il entre.
  if(E||T9.ruse==='patience'){if(vide(q)&&T9.vu!==q.act&&L<allonge(p)+.75){T9.vu=q.act;if(Math.random()<(T9.ruse==='patience'?.9:.42+.2*E)){if(T9.ruse)finir(p);suivre(p,[q.k==='rush'||q.geste?de(['hit','plongeant','revers1']):'hit']);p.repli=null;note('punition')}}}
  if(T9.suite?.length&&t<T9.suiteA&&!p.guarding){p.wait=min(p.wait,.03);if(L>allonge(p)-.05&&L<allonge(p)+1.4){const w=p.pas??={v:0,h:0};w.v=3.1;w.h=h;return true}return p.repli?pas0(p,q,L,h,d):false}
  if(fight.las?.(p)){T9.suite=null;return pas0(p,q,L,h,d)} // vidé, il laisse là ses tours
  // L'autre n'en peut plus : c'est le moment d'entrer.
  if(energie.on&&(E||forceQui(p)>=1)&&q.tenue<.13&&L<allonge(p)+1.7&&T9.presse!==Math.floor(t/1.5)){T9.presse=Math.floor(t/1.5);if(Math.random()<.35+.2*E){suivre(p,[de(['hit','revers1','plongeant','kick'])]);note('à bout')}}
  if(ruser(p,q,L,h,d))return true
  if(E&&!p.k&&danser(p,q,L,h,d))return true
  return pas0(p,q,L,h,d)
 }}
 listeners.push((name,e)=>{if(name==='tick'&&maitre.on&&bot&&!wire&&!roam.active)for(const p of fighters)if(p!==a&&p.tete9?.feinte){if(melee.actif)melee.avec(p,p.cible||a,()=>ranger(p));else ranger(p)}})
}
//@@ varier.js
'use strict'
// Varier. Deux duels de suite ne se ressemblent pas : l'arène et l'heure changent tant que tu n'as pas choisi l'arène toi-même,
// et un petit défi facultatif attend dans un coin. Le manquer ne coûte rien, le réussir vaut quelques pièces, une seule fois par duel.
const variete={on:true,heure:'or',arene:'',defi:null,fait:false}
{
 const V9=variete,de=L=>L[Math.floor(Math.random()*L.length)],autre=(L,x)=>de(L.filter(k=>k!==x))
 // [soir, nuit, or] : le soleil bas, la nuit, la lumière dorée. Le soir de la fatigue vient toujours par-dessus.
 // Aucune n'est blanche : sable cuivré, ciel qui rosit, ombres franches. C'est l'image du cœur d'un duel, et la présentation la montre dès la première seconde.
 const heures={or:[.6,0,1],matin:[.46,0,.8],midi:[.4,0,.7],soir:[.8,0,1],vepres:[.92,.3,1]},H=()=>heures[V9.heure]||heures.or
 V9.heures=heures
 // L'heure du duel est là dès la première image de la présentation : avant, elle n'arrivait qu'au premier pas du combat, et tout changeait de couleur.
 V9.poser=()=>{if(!V9.on||roam.active)return;const [soir,nuit]=H();lens.dusk=max(lens.dusk,soir);lens.night=nuit}
 // Choisir une arène, au menu ou au tableau de la place, met fin au tirage.
 const choisie=()=>keep.get('arene',null)!==null||wanted!=='all'
 const libre=()=>V9.on&&panoplies.on&&bot&&!wire&&!tour&&!school&&!(typeof gala==='object'&&gala.playing)&&(modeCourant!=='defi')&&(!foeLook||!!foeLook.passant||!!foeLook.melee||!!foeLook.legende)
 const piocher=()=>{
  if(!libre()||!purse.duels)return {arene:'',heure:'or'}
  const L=melee.actif||compositions[modeCourant]?['all','x','z','marche']:['all','x','z','marche','pont'];return {arene:choisie()?'':V9.arene?autre(L,V9.arene):de(L.slice(1)),heure:autre(Object.keys(heures),V9.heure)}
 }
 // Le prochain décor se tire d'avance, avec les mêmes dés et la même règle : avance.js le bâtit pendant le menu. Si quelque chose a changé entre-temps (mode, arène choisie), on retire.
 let promis=null;const contexte=()=>[libre(),!!purse.duels,choisie(),V9.arene,V9.heure,!!(melee.actif||compositions[modeCourant])].join()
 V9.prevoir=()=>{const c=contexte();if(promis?.c!==c)promis={c,...piocher()};return promis}
 V9.tirer=()=>{const p=V9.prevoir();promis=null;V9.arene=p.arene;V9.heure=p.heure}
 {const avant=staging;staging=()=>avant()||(libre()?V9.arene:'')}
 // L'arène où l'on se battra au prochain duel, imposée, tirée ou choisie.
 V9.decor=()=>{const a0=V9.arene,p=V9.prevoir();V9.arene=p.arene;try{return staging()||wanted}finally{V9.arene=a0}}
 {const r0=reset;reset=(...x)=>{V9.tirer();r0(...x)}}
 // ---- Les petits défis ------------------------------------------------------------------------------
 // vu : réussi en plein duel ; fin : jugé à la dernière seconde. n : combien il en faut, pour le compteur.
 const petits={
  ecu:{texte:'Gagne sans perdre ton écu',prime:10,fin:(f,e)=>e.win&&f.ecu},
  desarme:{texte:'Désarme-le',prime:12,vu:f=>f.desarme},
  parades:{texte:'Trois parades parfaites',prime:12,n:3,vu:f=>f.parades},
  gestes:{texte:'Frappe de trois façons',prime:8,n:3,vu:f=>f.gestes.size},
  debout:{texte:'Gagne sans aller au tapis',prime:14,fin:(f,e)=>e.win&&!f.tapis},
  sol:{texte:'Cogne-le deux fois au sol',prime:10,n:2,vu:f=>f.sol},
  brise:{texte:'Brise deux fois sa garde',prime:10,n:2,vu:f=>f.brise},
  tonneau:{texte:'Touche-le avec un tonneau',prime:10,vu:f=>f.tonneaux},
  vif:{texte:'Gagne en moins de 90 secondes',prime:12,fin:(f,e)=>e.win&&f.duree<90},
  heaume:{texte:'Fais voler son heaume d’un coup',prime:8,vu:f=>f.heaumes}}
 V9.petits=petits;let chip=null,dernier='',vuTexte=''
 const dom=typeof document.createElement==='function'&&!!document.body
 function ecrire(){
  if(!dom)return;if(!chip){chip=make('div','chip');chip.id='petit9';chip.setAttribute('role','status');document.body.append(chip)}
  const d=V9.defi&&petits[V9.defi];chip.hidden=!d;if(!d)return;const n=d.n?min(d.n,+d.vu(faits9)||0):0,s=(V9.fait?'Réussi · +'+d.prime+' pièces':d.texte+(d.n&&n?' · '+n+' sur '+d.n:''));if(s!==vuTexte){vuTexte=s;chip.textContent=s;chip.classList.toggle('fait9',V9.fait)}
 }
 listeners.push((name,e)=>{
  if(name==='round'){V9.fait=false;V9.defi=null;faits9.heaumes=0;vuTexte='';if(libre()&&purse.duels&&!contract&&!melee.actif&&!foeLook?.legende){const L=Object.keys(petits).filter(k=>k!=='ecu'||hasShield(a));V9.defi=dernier=autre(L,dernier)}ecrire();V9.poser();return}
  if(name==='town'){V9.defi=null;V9.heure='or';ecrire();return}
  if(name==='bare'&&e.p!==a&&e.z==='tete'&&e.kind!=='sol')faits9.heaumes=(faits9.heaumes||0)+1
  if(name==='tick'&&V9.on&&!roam.active){V9.poser()
   const d=V9.defi&&petits[V9.defi];if(d&&!V9.fait&&d.vu&&!(closing>0)&&(+d.vu(faits9)||0)>=(d.n||1)){V9.fait=true;tone(659,988,.22,'triangle',.09);cheer(.6)}if(d)ecrire()}
  // L'or du soir ou la clarté du matin : ciel.js remet sa valeur à chaque image, la nôtre passe après.
  if(name==='draw'&&V9.on&&!roam.active&&!R.software){const [,nuit,or]=H();lens.gold=or;if(nuit){airs.uNight.value=nuit;airs.uGlow.value=max(airs.uGlow.value,.9)}}
 })
 // La prime s'ajoute à la paie du duel, dans la même fenêtre : jamais une seconde fois.
 {const avant=bonus;bonus=e=>{const l=avant(e),d=V9.defi&&petits[V9.defi];if(d){if(!V9.fait&&d.fin?.(faits9,e)){V9.fait=true;ecrire()}if(V9.fait)l.push(['Petit défi',d.prime])}return l}}
}
//@@ modes.js
'use strict'
// Les modes de jeu. Une liste ordonnée (modes9), une porte d'entrée (lancerMode), le mode en cours (modeCourant).
// Chaque mode a un nom, une phrase, ses règles, sa récompense et ce que l'on en garde. Le menu les lit ici et n'a rien d'autre à savoir.
//   modes9[i]  : {cle, nom, phrase, regles, prime, camps:[toi et tes alliés, tes rivaux], niveaux:[clés permises], image, etat, progres(niveau)}
//                etat : une ligne à jour (record, rang, épreuve du jour), vide s'il n'y a rien à dire. niveaux vide : le mode choisit lui-même.
//   lancerMode(cle,{niveau}) : lance le mode ; niveau vaut 'ecuyer', 'chevalier', 'duel' (Champion), 'maitre' ou 'legende'.
//   nomsNiveaux[cle] : le nom à écrire. defiDuJour() : ce que le jour propose. Aucun mode n'est verrouillé, rien ne s'achète.
const nomsNiveaux={ecuyer:'Écuyer',chevalier:'Chevalier',duel:'Champion',maitre:'Maître d’armes',legende:'Légende'},phrasesNiveaux={ecuyer:'Il débute, laisse-toi le temps',chevalier:'Il rend coup pour coup',duel:'Il lit tes habitudes',maitre:'Il feinte, il punit, il change de rythme',legende:'Il ne te laissera rien'}
let modeCourant='duel'
const lireAnnales=s=>{const o=s||{},n=x=>Number.isFinite(+x)?max(0,Math.floor(+x)):0;return {gagnes:{...o.gagnes},lice:{ecuyer:n(o.lice?.ecuyer),chevalier:n(o.lice?.chevalier),duel:n(o.lice?.duel),maitre:n(o.lice?.maitre),legende:n(o.lice?.legende)},legendes:clamp(n(o.legendes),0,8),defi:typeof o.defi==='string'?o.defi:'',defis:n(o.defis)}},annales=lireAnnales(keep.get('modes',null))
const garderAnnales=()=>keep.set('modes',annales)
const tousNiveaux=Object.keys(nomsNiveaux),gagnes9=k=>{const n=annales.gagnes[k]||0;return n?n+(n>1?' victoires':' victoire'):''}
const modes9=[
 {cle:'duel',nom:'Duel',phrase:'Un contre un, jusqu’au dernier souffle.',regles:'Chacun peut se relever. Le duel s’arrête quand l’un des deux reste à terre.',prime:'40 pièces, plus selon la force du rival',camps:[1,1],niveaux:tousNiveaux,image:'mode-duel.webp',progres:()=>gagnes9('duel')||(purse.wins?purse.wins+(purse.wins>1?' victoires':' victoire'):'')},
 {cle:'deux',nom:'Seul contre deux',phrase:'Ils sont deux, et ils se relaient.',regles:'Tes rivaux ne se relèvent pas. Toi, deux fois, et la chute du premier te rend un peu de vie. Une flèche prévient de ce qui vient dans ton dos.',prime:'75 pièces',camps:[1,2],niveaux:tousNiveaux,image:'mode-deux.webp',progres:()=>gagnes9('deux')},
 {cle:'paire',nom:'Deux contre deux',phrase:'Ton allié occupe l’un, l’autre est pour toi.',regles:'Un camp perd quand il n’a plus personne debout. Ton allié te couvre une fois si tu tombes pour de bon.',prime:'50 pièces',camps:[2,2],niveaux:tousNiveaux,image:'mode-paire.webp',progres:()=>gagnes9('paire')},
 {cle:'trois',nom:'Trois contre trois',phrase:'Six chevaliers sur le sable, deux bannières.',regles:'Un camp perd quand il n’a plus personne debout. Un allié te couvre une fois si tu tombes pour de bon.',prime:'60 pièces',camps:[3,3],niveaux:tousNiveaux,image:'mode-trois.webp',progres:()=>gagnes9('trois')},
 {cle:'melee',nom:'Mêlée',phrase:'Quatre chevaliers, chacun pour soi.',regles:'Le dernier debout l’emporte. Chacun se relève une fois.',prime:'70 pièces',camps:[1,1,1,1],niveaux:tousNiveaux,image:'mode-melee.webp',progres:()=>gagnes9('melee')},
 {cle:'lice',nom:'Tenir la lice',phrase:'Ils arrivent par vagues. Combien en tiendras-tu ?',regles:'Chaque vague est plus dure. Entre deux, tu reprends un peu de vie. Ton record est gardé.',prime:'9 pièces par vague, 20 de plus toutes les trois',camps:[1,3],niveaux:['ecuyer','chevalier','duel'],image:'mode-lice.webp',progres:n=>{const r=annales.lice[n||niveau]||0;return r?'Record : '+r+(r>1?' vagues':' vague'):''}},
 {cle:'legendes',nom:'Les Légendes',phrase:'Huit noms qu’on murmure. À battre l’un après l’autre.',regles:'Un seul rival à la fois, toujours redoutable. Vaincu, il te laisse passer au suivant.',prime:'70 à 210 pièces la première fois, 60 ensuite',camps:[1,1],niveaux:[],image:'mode-legendes.webp',progres:()=>annales.legendes>=8?'Les huit sont tombées':annales.legendes?annales.legendes+' sur 8 · '+legendes9[annales.legendes].nom:'La première : '+legendes9[0].nom},
 {cle:'defi',nom:'Défi du jour',phrase:'Une épreuve différente chaque jour.',regles:'Mode, arène, arme et condition changent à minuit. Autant d’essais que tu veux, une récompense par jour.',prime:'90 pièces, une fois par jour',camps:[1,1],niveaux:[],image:'mode-defi.webp',progres:()=>{const d=defiDuJour();return annales.defi===d.jour?'Réussi aujourd’hui':d.titre+' · '+d.texte}}]
for(const m of modes9)Object.defineProperty(m,'etat',{enumerable:true,get(){try{return m.progres()||''}catch{return ''}}}) // ce que le menu écrit sous le nom : record, rang ou épreuve du jour
const modeDe=cle=>modes9.find(m=>m.cle===cle)||modes9[0]
// ---- Les Légendes -----------------------------------------------------------------------------------
// Huit rivaux qui jouent mieux, sans un point de vie de plus. Chacun a sa ruse (maitre.js) et la parade qui va avec.
const legendes9=[
 {nom:'Aldemar des Trois Ponts',mot:'Il ne frappe que ceux qui se découvrent',conseil:'Ne frappe pas dans le vide : il attend l’ouverture.',force:1.02,arme:'sword',look:tenue9('argent','droit','blanc','echiquier','ecu','mer','croix'),manner:{speed:1.08,calm:.95,guard:1.1,rush:.4,coeur:.5,wit:.8,ruse:'patience'}},
 {nom:'Ermeline la Pointe',mot:'Tu ne verras que le fer de sa lance',conseil:'Entre dans sa distance, reste collé à elle.',force:1.04,arme:'spear',look:tenue9('jade','bec','eventail','givre','targe','rosee','soleil'),manner:{speed:1.16,calm:.9,guard:1,rush:.35,far:2.78,coeur:.35,wit:.8,ruse:'estoc',gout:{appuye:1.6}}},
 {nom:'Hurlin Brise-Garde',mot:'Aucun écu ne lui a tenu tête',conseil:'Esquive son pied, ne reste pas derrière ton écu.',force:1.06,arme:'axe',look:tenue9('gladiateur','gladiateur','flamme','levant','gladiateur','braise','forge'),manner:{speed:1.1,calm:.92,guard:.9,rush:.7,coeur:.85,wit:.7,ruse:'enfonce',gout:{plongeant:1.8}}},
 {nom:'Les Yeux de Braise',mot:'Deux feintes, puis la vraie',conseil:'Garde l’écu haut une seconde de plus que tu ne crois.',force:1.08,arme:'sword',look:tenue9('dragon','loup','flamme','nuit','rayon','braise','renard'),manner:{speed:1.2,calm:.82,guard:1,rush:.8,coeur:.6,wit:.85,ruse:'feinte'}},
 {nom:'Sire Corbin',mot:'Il tombe du ciel',conseil:'Lève la tête, et roule quand l’ombre arrive.',force:1.1,arme:'sword',look:tenue9('noir','noir','flamme','nuit','noir','obsidienne','renard'),manner:{speed:1.22,calm:.9,guard:1,rush:.6,coeur:.45,wit:.85,ruse:'perchoir'}},
 {nom:'La Mère des Marteaux',mot:'Quand elle lève la masse, la terre attend',conseil:'Écarte-toi au cercle, puis frappe pendant qu’elle relève la masse.',force:1.12,arme:'hammer',look:tenue9('viking','viking','cornes','foret','viking','claire','forge'),manner:{speed:1.02,calm:.95,guard:1,rush:.5,coeur:.9,wit:.8,ruse:'tonnerre',gout:{appuye:1.5}}},
 {nom:'Frère Silence',mot:'Il pare d’abord. Il répond toujours',conseil:'Varie tes coups : il pare ceux que tu répètes.',force:1.14,arme:'sword',look:tenue9('croise','croise','blanc','hermine','croise','rosee','rempart'),manner:{speed:1.1,calm:.86,guard:1.45,rush:.35,coeur:.6,wit:1,ruse:'riposte'}},
 {nom:'Le Heaume sans Nom',mot:'Il a appris de tous les autres',conseil:'Il change de manière en plein combat. Change aussi.',force:1.16,arme:'sun',look:tenue9('or','couronne'in heads?'couronne':'droit','dragon','levant','rayon','braise','soleil'),manner:{speed:1.2,calm:.8,guard:1.25,rush:.6,coeur:.7,wit:1,ruse:'toutes',learns:true}}]
const primesLegende=[70,85,100,115,135,155,180,210]
// ---- Le défi du jour --------------------------------------------------------------------------------
// Tout sort de la date : le même pour tout le monde, et rien à rattraper si l'on n'est pas venu.
const epreuves9={
 sansgarde:{texte:'sans jamais bloquer',vrai:f=>!f.garde},
 debout:{texte:'sans aller au tapis',vrai:f=>!f.tapis},
 vif:{texte:'en moins de deux minutes',vrai:f=>f.duree<120},
 parades:{texte:'avec deux parades parfaites',vrai:f=>f.parades>=2},
 gestes:{texte:'avec trois coups différents',vrai:f=>f.gestes.size>=3},
 brise:{texte:'en brisant une garde',vrai:f=>f.brise>0},
 sol:{texte:'en cognant au sol',vrai:f=>f.sol>0},
 tonneau:{texte:'avec un tonneau qui touche',vrai:f=>f.tonneaux>0}}
const jour9=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function defiDuJour(jour=jour9()){
 if(defiDuJour.vu?.jour===jour)return defiDuJour.vu
 let h=2166136261;for(const c of jour)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=n=>{h=Math.imul(h^h>>>15,2246822507)>>>0;h=(h^h>>>13)>>>0;return h%n},de=L=>L[r(L.length)]
 const mode=de(['duel','deux','paire','trois','melee','duel','deux']),arene=mode==='duel'?de(['all','x','z','marche','pont']):de(['all','x','z','marche']),arme=de(['sword','spear','axe','hammer','sword']),force=de(['chevalier','chevalier','duel']),condition=de(Object.keys(epreuves9)),graine=r(1e9)
 return defiDuJour.vu={jour,mode,arene,arme,force,condition,graine,titre:modeDe(mode).nom,texte:'gagne '+epreuves9[condition].texte,detail:courtNames[arene]+', '+{sword:'à l’épée',spear:'à la lance',axe:'à la hache',hammer:'au marteau'}[arme]}
}
// ---- Composer une rencontre -------------------------------------------------------------------------
const crans9={ecuyer:0,chevalier:1,duel:2,maitre:3,legende:4},equipiers9=['Aubin Pied-Léger','Flore Belle-Garde','Garin Tient-Bon','Isaure Clair-Matin','Perrin du Grand-Pré','Oriane Cœur-Franc'],fraterne9=()=>garrison.map(k=>k.look)
let dernierTirage=[]
const fiche9=(r,plus={})=>({nom:r.nom,look:r.look,arme:r.arme||'sword',maniere:{...r.manner,learns:false},force:niveaux[niveau],souffles:0,ruse:r.manner?.ruse,...plus})
// Des rivaux tous différents entre eux, et différents de la fois d'avant : ni la même arme deux fois dans un camp, ni le même visage.
function tirerRivaux(n,hasard=Math.random,equipe=false){ // en équipe, personne en face ne porte le bleu de ton camp
 const date=hasard!==Math.random,L=passants.filter(r=>r.look&&!(equipe&&r.look.armure==='email')&&(date||!dernierTirage.includes(r.nom))),out=[] // tiré de la date : toujours les mêmes
 for(let i=L.length-1;i>0;i--){const j=Math.floor(hasard()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
 for(const r of L)if(out.length<n&&(n>3||!out.some(o=>(o.arme||'sword')===(r.arme||'sword'))))out.push(r);for(const r of L)if(out.length<n&&!out.includes(r))out.push(r)
 if(!date)dernierTirage=out.map(r=>r.nom);return out
}
// Les alliés tiennent leur place sans voler le combat : prudents, un peu moins vifs que ceux d'en face.
const allies9=(n,hasard=Math.random)=>{const noms=[...equipiers9].sort(()=>hasard()-.5),L=[tenue9('acier','droit','blanc','azur','ecu','claire','croix'),tenue9('argent','bec','panache','givre','targe','mer','soleil'),tenue9('email','barbute','ailes','azur','rond','rosee','rempart')].sort(()=>hasard()-.5)
 return Array.from({length:n},(_,i)=>({nom:noms[i],look:L[i],arme:['sword','spear','axe'][Math.floor(hasard()*3)],force:{ecuyer:.55,chevalier:.68,duel:.8,maitre:.95,legende:1}[niveau],souffles:1,maniere:{speed:1.05,calm:1.45,guard:1.25,rush:.35,coeur:.7,wit:.3}}))}
const doux9=()=>niveau==='ecuyer'?{calm:1.5}:{} // l'écuyer laisse de l'air, même à plusieurs
const rivaux9=(n,h,equipe)=>tirerRivaux(n,h,equipe).map(r=>{const f=fiche9(r);f.maniere={...f.maniere,calm:(f.maniere.calm||1)*(doux9().calm||1)};return f})
// En équipe, un rival de Chevalier se relève une fois, tous à partir du Champion.
const tenaces9=L=>L.map((f,i)=>({...f,souffles:crans9[niveau]>=(i?2:1)?1:0})),equipe9=(n,h)=>({rivaux:tenaces9(rivaux9(n,h,true)),allies:allies9(n-1,h),souffle:2,secours:1,quota:crans9[niveau]>1?2:1})
const compositions={
 deux:h=>({rivaux:rivaux9(2,h),souffle:2,regain:25,quota:crans9[niveau]>3?2:1}), // regain : ce que rend la chute du premier
 paire:h=>equipe9(2,h),
 trois:h=>equipe9(3,h),
 melee:h=>({rivaux:rivaux9(3,h).map(f=>({...f,souffles:1})),solo:true,souffle:1,quota:1}),
 lice:()=>lice9.monter()}
const delais9={ecuyer:.8,chevalier:.65,duel:.55,maitre:.46,legende:.4}
// ---- Tenir la lice ------------------------------------------------------------------------------------
// Une vague : combien, de quelle force, avec combien de vie. Après la dixième, tout le monde est redoutable et la lice ne finit plus.
const vagues9=[[1,.4,80],[2,.4,60],[1,.7,100],[2,.55,75],[3,.4,60],[2,.7,90],[1,1.05,100],[3,.6,75],[2,1,95],[3,.85,90]]
const lice9={n:0,tenues:0,attente:0,equipe:[]}
{
 const L=lice9,decale=()=>({ecuyer:-.12,chevalier:0,duel:.16}[niveau]??0)
 const composer=n=>{const [k,f,v]=vagues9[min(n,vagues9.length)-1],plus=max(0,n-vagues9.length)*.04,force=clamp(f+decale()+plus,.3,1.16);return tirerRivaux(k).map((r,i)=>fiche9(r,{force,vie:Math.min(100,v+(i?0:10)+max(0,n-10)*4),maniere:{...r.manner,learns:false,calm:(r.manner?.calm||1)*(n<4?1.3:1.08)}}))}
 L.monter=()=>{L.n=1;L.tenues=0;L.attente=0;const c=composer(1);while(c.length<3)c.push({nom:'',look:null,arme:'sword',force:.4,souffles:0,absent:true});return {rivaux:c,souffle:2,quota:1,vagues:true,suite:()=>true,titre:()=>'Vague '+L.n}}
 // La vague est tombée : on souffle, puis la suivante entre par le fond.
 L.finie=()=>{L.tenues=L.n;L.attente=2.6;const plein=a.hp;a.hp=min(maxHP,a.hp+(L.n%3?22:40));a.lastMeter=-1;a.tenue=1;if(a.corps){a.corps.sang=0;for(const z of spots9)if(a.corps.fer[z]>0)a.corps.fer[z]=min(places[z].fer,a.corps.fer[z]+1)}
  const relief9=L.n%3===0&&a.souffles<2;if(relief9){a.souffles++;a.reserve=max(a.reserve,a.souffles)}say('Vague '+L.n+' tenue'+(a.hp>plein?'  +'+(a.hp-plein)+' PV':'')+(relief9?'  et un souffle':''),2.2);tone(392,784,.3,'triangle',.1);cheer(1.3);signal('vague',{n:L.n,tenue:true})}
 L.entrer=()=>{
  L.n++;const c=composer(L.n),dispo=fighters.filter(p=>p!==a),h0=yaw,M=melee;M.quota=L.n>7?2:1;M.cfg.cran=min(4,1+(L.n>>2));M.delai=max(.42,.7-.03*L.n)
  c.forEach((f,i)=>{let x,z,R9=8.6;for(let k=0;k<14;k++){const w=h0+(i-(c.length-1)/2)*.55+(k%2?1:-1)*k*.22,X=a.x-R9*sin(w),Z=a.z-R9*cos(w),q=max(1,hypot(X,Z)/(radius-1.4));x=X/q;z=Z/q;if(level(x,z)<.05&&!platformAt(x,z,.6)&&hypot(x-a.x,z-a.z)>4)break}M.entrer(dispo[i],f,x,z)})
  M.vrai=null;M.cibler(dispo[0]);say('Vague '+L.n+(c.length>1?'  ·  ils sont '+(c.length===2?'deux':'trois'):''),1.9);tone(196,294,.4,'sawtooth',.05);signal('vague',{n:L.n})}
 listeners.push((name,e)=>{
  if(modeCourant!=='lice'||!melee.actif)return
  if(name==='round'){fighters.filter(p=>p.fiche9?.absent).forEach(melee.absent);say('Vague 1',1.8)}
  if(name==='tick'&&!(closing>0)&&!a.hors){if(L.attente>0){if((L.attente-=e.d)<=0)L.entrer()}else if(!fighters.some(p=>p!==a&&!p.hors))L.finie()}
 })
}
// ---- Lancer -------------------------------------------------------------------------------------------
function lancerMode(cle,{niveau:n}={}){
 const m=modes9.find(m=>m.cle===cle);if(!m)return false
 if(niveaux[n]&&(m.niveaux.includes(n)||m.cle==='defi')){niveau=n;keep.set('niveau',n);const o=$('#rival');if(o)o.value=n}
 if($('#menu')?.open){oldPause=false;$('#menu').close()}
 if(roam?.active)roam.leave()
 bot=true;tour=null;contract=cle==='duel'?contract:null;foeLook=null;manner=null;skill=niveaux[niveau];modeCourant=m.cle;panoplies.garde=false;reset();return true
}
const ruelle9={arene:''} // l'arène qu'un mode impose
{const avant=staging;staging=()=>{const s=avant();return s||(wire||foeLook&&!foeLook.passant&&!foeLook.melee&&!foeLook.legende?'':ruelle9.arene)}}
let defiEnCours=null
{const r0=reset;reset=(...x)=>{
 // Le duel en direct, le tournoi, la leçon, l'entraînement et un rival défié en ville passent avant : ils se jouent à deux.
 const special=!bot||wire||foeLook&&!foeLook.passant&&!foeLook.melee&&!foeLook.legende;ruelle9.arene='';defiEnCours=null
 if(special){melee.quitter();if(!wire)modeCourant='duel';r0(...x);return}
 let quoi=modeCourant,hasard=Math.random
 if(quoi==='defi'){const d=defiEnCours=defiDuJour();quoi=d.mode;ruelle9.arene=d.arene;niveau9.force=niveau;niveau=d.force;let g=d.graine%2147483646+1;hasard=()=>(g=g*16807%2147483647)/2147483647}
 else if(compositions[quoi]&&wanted==='pont')ruelle9.arene='all' // à trois et plus, le tablier est trop étroit
 if(foeLook&&(foeLook.melee||foeLook.legende))foeLook=null
 if(quoi==='legendes'){const L=legendes9[min(annales.legendes,7)];melee.quitter();foeLook={name:L.nom,look:{...starter,...L.look},legende:L};manner=L.manner}
 else if(compositions[quoi]){const c=compositions[quoi](hasard);c.cran??=crans9[niveau];c.delai??=delais9[niveau];foeLook={name:c.rivaux[0].nom+(suite9[quoi]||''),look:{...starter,...c.rivaux[0].look},melee:true};manner=null;melee.former(c)}
 else{melee.quitter();if(defiEnCours){const q=tirerRivaux(1,hasard)[0];foeLook={name:q.nom,look:{...starter,...q.look},passant:q};panoplies.garde=true}} // le rival du jour est le même à chaque essai
 r0(...x);if(niveau9.force){niveau=niveau9.force;niveau9.force=''}
}}
const niveau9={force:''},suite9={deux:' et son acolyte',paire:' et son acolyte',trois:' et les siens',melee:' et deux autres'} // la plaque de l'entrée en lice
// ---- Ce que l'on retient d'une manche -------------------------------------------------------------------
let faits9={gestes:new Set()}
const compteur9=()=>({debut:t,garde:0,tapis:0,parades:0,gestes:new Set(),brise:0,sol:0,tonneaux:0,desarme:0,ecu:true,duree:0,moi:0,recus:0})
// Seul contre deux : le premier qui tombe te laisse reprendre haleine.
listeners.push((name,e)=>{if(name!=='vaincu'||!melee.actif||!melee.cfg.regain||e.p===a||!(a.hp>0)||!melee.ennemis(a).length)return;const v=min(maxHP-a.hp,melee.cfg.regain);a.hp+=v;a.lastMeter=-1;a.tenue=1;say('Plus qu’un !'+(v?'  +'+v+' PV':''),1.8)})
listeners.push((name,e)=>{
 const f=faits9
 if(name==='round'){faits9=compteur9();if(!bot)return
  if(foeLook?.legende){const L=foeLook.legende;skill=L.force;manner={...L.manner};if(b.gear)equip(b,L.arme);say(L.nom,2.6)}
  if(defiEnCours){const d=defiEnCours;if(!melee.actif){skill=niveaux[d.force]}if(a.gear&&a.outfit==='armure')equip(a,d.arme);say('Défi du jour  ·  '+d.texte,3.2)}
  else if(melee.actif&&modeCourant!=='lice')say(modeDe(modeCourant).nom,2)
  el('#again',o=>{if(!tour&&!wire)o.textContent='Rejouer'})
  return}
 if(!bot||roam.active)return
 if(name==='tick'){if(a.guarding)f.garde+=e.d;f.duree=t-f.debut}
 else if(name==='tapis'&&e.p===a)f.tapis++
 else if(name==='parry'&&e.p===a)f.parades++
 else if(name==='style'&&e.p===a)f.gestes.add(e.k)
 else if(name==='break'&&e.q!==a&&e.p!==a&&e.p.cible!==undefined||name==='break'&&e.p===b)f.brise++
 else if(name==='hit'){if(e.q===a){f.moi+=e.points;if(e.kind==='lutte')f.sol++;if(e.kind==='barrel')f.tonneaux++}else if(e.p===a)f.recus+=e.points}
 else if(name==='disarm'&&e.p!==a)f.desarme++
 else if(name==='shield'&&e.p===a)f.ecu=false
})
// ---- La fin et la paie ------------------------------------------------------------------------------------
// Ce que vaut une victoire suit ce qu'elle coûte : mesuré avec des joueurs simulés (voir le tableau du lot). Une seule paie par résultat.
const prix9={deux:75,paire:50,trois:60,melee:70},poidsNiveau={ecuyer:.6,chevalier:1,duel:1.3,maitre:1.6,legende:2}
{const base=payday;payday=e=>{
 if(paid||!bot||wire)return base(e)
 const m=modeCourant,d=defiEnCours,L=foeLook?.legende
 if(!melee.actif&&!L&&!d){const g=base(e);if(g&&e.win&&!tour&&!foeLook?.champion){const plus=niveau==='maitre'?25:niveau==='legende'?55:0;if(plus){purse.coins+=plus;savePurse();g.total+=plus;g.lines.push([nomsNiveaux[niveau],plus])}annales.gagnes.duel=(annales.gagnes.duel||0)+1;garderAnnales()}return g}
 paid=true;const lines=[]
 if(m==='lice'){const n=lice9.tenues;if(n)lines.push([n+(n>1?' vagues tenues':' vague tenue'),Math.round(n*9*(poidsNiveau[niveau]||1))]);if(n>=3)lines.push(['Paliers',20*Math.floor(n/3)]);if(!n)lines.push(['Vaillance',8]);if(n>annales.lice[niveau]){if(annales.lice[niveau])lines.push(['Nouveau record',15]);annales.lice[niveau]=n}}
 else if(L){const i=legendes9.indexOf(L);if(!e.win)lines.push(['Vaillance',20]);else if(i===annales.legendes){lines.push([L.nom,primesLegende[i]]);annales.legendes++}else lines.push(['Victoire',60])}
 else{const p=Math.round((d?prix9[d.mode]||40:prix9[m])*(d?poidsNiveau[d.force]:poidsNiveau[niveau]));lines.push(e.win?['Victoire',p]:e.draw?['Égalité',Math.round(p/2)]:['Vaillance',Math.round(p*.28)])}
 if(d&&e.win&&epreuves9[d.condition].vrai(faits9)&&annales.defi!==d.jour){annales.defi=d.jour;annales.defis++;lines.push(['Défi du jour',90])}
 if(e.win){if(a.hp>=10&&!e.draw)lines.push(['Vie restante',Math.floor(a.hp/10)*2]);annales.gagnes[d?'defi':m]=(annales.gagnes[d?'defi':m]||0)+1}
 garderAnnales();const total=lines.reduce((s,l)=>s+l[1],0);purse.coins+=total;purse.duels++;if(e.win)purse.wins++;savePurse();return lastGain={total,lines}
}}
listeners.push((name,e)=>{
 if(name!=='end'||!bot||wire)return
 const d=defiEnCours,L=foeLook?.legende,v=(s)=>setText('#verdict',s),encore=s=>el('#again',o=>o.textContent=s)
 if(modeCourant==='lice'&&melee.actif){v(lice9.tenues?'Tu as tenu '+lice9.tenues+(lice9.tenues>1?' vagues':' vague'):'La lice t’a échappé');encore('Recommencer')}
 else if(L){if(e.win){const suite=legendes9[annales.legendes];v(annales.legendes>=8&&L===legendes9[7]?'Les huit Légendes sont tombées !':L.nom+' est à terre !');encore(suite?'Légende suivante':'Rejouer')}else encore('Retenter')}
 else if(d){const ok=e.win&&epreuves9[d.condition].vrai(faits9);if(e.win)v(ok?'Défi réussi !':'Gagné, mais pas '+epreuves9[d.condition].texte);encore(ok?'Rejouer':'Réessayer')}
 else if(melee.actif){if(e.win)v(modeCourant==='melee'?'Dernier debout !':'Victoire !');encore(e.win?'Rejouer':'Revanche')}
})
// Le résultat, en mots : qui reste debout.
{const s0=fight.score;fight.score=()=>{
 if(!melee.actif&&!foeLook?.legende)return s0?.()
 if(foeLook?.legende)return a.hp>0?s0?.()||'':foeLook.legende.conseil // battu, on repart avec un conseil
 if(modeCourant==='lice'){const r=annales.lice[niveau];return 'Record : '+max(r,lice9.tenues)+(max(r,lice9.tenues)>1?' vagues':' vague')+' · '+nomsNiveaux[niveau]}
 const n=melee.ennemis(a).length,q=n===1?'un rival':n===2?'deux rivaux':'trois rivaux';if(melee.cfg.solo)return n?'Il reste '+q+' debout':'Les trois autres sont à terre';const amis=melee.debout(0);return n?'Il reste '+q+' debout':a.hors||amis>1?amis+' des tiens debout':'Tous tes rivaux sont à terre'
}}
// Menu d'origine : un duel lancé par « Nouvelle manche » est un duel.
el('#play',o=>{const usual=o.onclick;o.onclick=(...x)=>{modeCourant='duel';if(foeLook?.melee||foeLook?.legende)foeLook=null;return usual?.(...x)}})
listeners.push((name,e)=>{if(name==='town'&&e.open){modeCourant='duel';defiEnCours=null}})
// Les deux forces nouvelles existent aussi dans la liste d'origine.
{const s=$('#rival');if(s?.append&&typeof Option==='function'&&typeof document.createElement==='function')for(const k of ['maitre','legende'])if(![...s.options||[]].some(o=>o.value===k))s.append(new Option(nomsNiveaux[k]+' · '+phrasesNiveaux[k].toLowerCase(),k))}
//@@ presente.js
'use strict'
// La présentation. Avant un combat, chacun a son plan devant le portail de son camp : son entrée (apparat.js), son écu, son nom, son titre
// et son palmarès. Les alliés comme les rivaux, jamais plus de douze secondes, et un toucher passe tout. Seule l'entrée que tu as achetée s'y ajoute : elle se joue en entier. Deux fois de suite le même rival :
// deux secondes, tout le monde nommé d'un coup. À la lice, ceux des vagues suivantes se nomment sur un billet, sans arrêter le combat.
// Le palmarès vit : tes victoires, tes duels, ta série en cours, et ce qui s'est joué entre vous.
const presente={vus:'',max:12,portes:{azur:22*PI/20,gueules:12*PI/20}}
// Titre | victoires | duels | série, avant de te connaître. Le reste s'ajoute à mesure que l'on joue.
const roles9={
 'Le Heaume Rouge':'Rival de toujours|38|61|2','Brune la Faucheuse':'Hache des basses terres|31|44|4','Odon Tête-de-Fer':'Marteau du Nord|27|45|1','Isabeau des Marais':'Lame des roseaux|35|47|3',
 'Le Taureau d’Ambre':'Gladiateur des sables|52|70|6','Sœur Acier':'Gardienne du vieux pont|40|49|5','Perceval Sans-Selle':'Lancier à pied|22|39|1','Mahaut Poing-Dur':'Lutteuse de foire|29|41|2',
 'Renart le Bref':'Ombre des ruelles|33|52|3','La Dame de Braise':'Flamme du Levant|47|58|7','Baudouin Double-Fond':'Tonnelier du port|19|40|1','Le Chevalier d’Ivoire':'Orgueil de la cour|44|51|8',
 'Gisèle Casse-Noix':'Masse de la reine|36|50|2','Thierry des Brumes':'Guetteur du phare|30|42|4','Le Corbeau bleu':'Veilleur des tours|41|55|5','Aude Tout-Droit':'Bannière du roi|48|57|6',
 'Ysoir le Bûcheron':'Champion des forêts|54|78|3','Dame Alizée':'Championne des lances|58|76|5','Barnabé Tonnelet':'Champion du port|46|80|2','Fulmine l’Éclair':'Championne des charges|63|79|7',
 'Gontran la Muraille':'Champion des remparts|66|81|9','Hersende Main-de-Fer':'Championne de lutte|69|84|6','Le Loup de Heaumebourg':'Champion de la ville|91|97|14',
 'Aldemar des Trois Ponts':'Première Légende|74|82|9','Ermeline la Pointe':'Deuxième Légende|80|87|11','Hurlin Brise-Garde':'Troisième Légende|88|95|12','Les Yeux de Braise':'Quatrième Légende|93|99|15',
 'Sire Corbin':'Cinquième Légende|101|106|18','La Mère des Marteaux':'Sixième Légende|112|116|21','Frère Silence':'Septième Légende|120|122|33','Le Heaume sans Nom':'Dernière Légende|144|144|144',
 'Kaede Sang-Froid':'Sabre du silence|42|53|5','Le Démon du Gué':'Terreur des passeurs|45|62|4','Dame Wen':'Générale des lances|51|60|8','Gueule-Ouverte':'Crocs du marais|34|54|2',
 'Le Gardien du Seuil':'Portier des tombeaux|49|56|7','Le Roi d’Autrefois':'Couronne sans royaume|57|73|6','Renarde de Minuit':'Voleuse de victoires|39|59|3',
 'Aubin Pied-Léger':'Éclaireur de ta bannière|18|30|2','Flore Belle-Garde':'Rempart de ta bannière|26|37|3','Garin Tient-Bon':'Roc de ta bannière|24|35|1','Isaure Clair-Matin':'Lance de ta bannière|21|33|2','Perrin du Grand-Pré':'Cœur de ta bannière|15|29|1','Oriane Cœur-Franc':'Élan de ta bannière|28|40|4'}
// Ce que l'on garde : ta série et la meilleure ; pour chaque nom, victoires et duels de plus, série, puis ce que tu lui as pris et ce qu'il t'a pris.
const lirePalmares=s=>{const o=s||{},n=x=>Number.isFinite(+x)?max(0,Math.floor(+x)):0,L={};for(const [k,v] of Object.entries(o.eux&&typeof o.eux==='object'?o.eux:{}).slice(-90))if(Array.isArray(v))L[k]=[n(v[0]),n(v[1]),v[2]==null?null:n(v[2]),n(v[3]),n(v[4])];return {serie:n(o.serie),mieux:max(n(o.mieux),n(o.serie)),eux:L}},palmares=lirePalmares(keep.get('palmares',null))
{
 const P=presente,dom=typeof document.createElement==='function'&&!!document.body,garder=()=>keep.set('palmares',palmares)
 const brouille=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h}
 // ---- Le palmarès ------------------------------------------------------------------------------------
 // gagnes : le seul chiffre connu d'un chevalier venu avec son code. Sans rien savoir, le nom décide, toujours pareil.
 P.palme=(nom,gagnes)=>{
  const r=roles9[nom]?.split('|'),h=brouille(nom),e=palmares.eux[nom];let titre=r?.[0]||'',v,d,s
  if(r)[v,d,s]=[+r[1],+r[2],+r[3]];else if(gagnes){v=gagnes;d=0;s=0}else{d=12+h%40;v=Math.round(d*(.35+.003*((h>>>8)%100)));s=min(v,(h>>>16)%4)}
  if(e){v+=e[0];if(d)d+=e[1];s=e[2]??s}return {titre,v,d,s,toi:e?.[3]||0,lui:e?.[4]||0}
 }
 // Un résultat de plus pour quelqu'un : gagné (vrai, faux, ou rien si l'on ne sait pas), et face à toi ou non.
 P.noter=(nom,gagne,face)=>{
  if(!nom)return;const L=palmares.eux,e=L[nom]??=[0,0,null,0,0];if(Object.keys(L).length>90)delete L[Object.keys(L)[0]]
  e[1]++;if(gagne){e[2]=(e[2]??+(roles9[nom]?.split('|')[3]||0))+1;e[0]++}else if(gagne===false)e[2]=0;if(face&&gagne!==undefined)e[gagne?4:3]++
 }
 const grades=[[100,'Légende vivante'],[60,'Gloire de Heaumebourg'],[40,'Orgueil des gradins'],[25,'Bras d’acier'],[15,'Garde de fer'],[10,'Fine lame'],[6,'Main sûre'],[3,'Lame de la lice'],[1,'Jeune lame'],[0,'Nouvelle recrue']]
 P.monTitre=()=>annales.legendes>=8?'Fléau des Légendes':gala.book.titres?'Couronne du Grand Tournoi':laurels.titres?'Dragon des Huit Heaumes':grades.find(g=>purse.wins>=g[0])[1]
 P.nom=p=>p===a?knightName(purse.name):melee.actif?p.nom9||'Le Heaume Rouge':!foeLook?'Le Heaume Rouge':typeof foeLook.name==='string'?foeLook.name:knightName(foeLook.name)
 // Tout ce qu'il faut savoir de quelqu'un, prêt à écrire.
 P.qui=p=>{
  const moi=p===a,M=melee.actif,ami=moi||M&&p.camp===0,solo=M&&melee.cfg.solo,F=moi||M?null:foeLook,L=F?.legende,nom=P.nom(p),look=moi?myLook():M?p.fiche9?.look&&{...starter,...p.fiche9.look}:F?.look
  const e=moi?{titre:P.monTitre(),v:purse.wins,d:purse.duels,s:palmares.serie,toi:0,lui:0}:wire&&!M?{...P.palme(nom,1),v:wire.k.wins,d:0,s:0}:P.palme(nom,F?.wins) // en direct, ses vraies victoires, même s'il n'en a aucune : jamais un palmarès inventé
  if(!e.titre)e.titre=wire?online.get(wire.peer)?.ti||'En direct':'De passage en lice';const mot=moi?'':F?.champion?.motto||L?.mot||F?.passant?.mot||passants.find(r=>r.nom===nom)?.mot||''
  const role=moi?solo?'Toi':'En azur':ami?'À tes côtés':L?'Légende · '+(legendes9.indexOf(L)+1)+' sur 8':gala.playing?galaRounds[gala.round]:tour&&F?.champion?rounds[tour.at]:solo?'Chacun pour soi':modeCourant==='lice'&&M?'Vague '+lice9.n:'En gueules'
  return {p,moi,nom,...e,mot,role,camp:ami?'azur':'gueules',cape:look&&wares.cape.items[look.cape],blason:blasons[look?.blason]||blasons.croix,teinte:ami?blue:red}
 }
 // Une seule fois par résultat : ce qui est payé est noté.
 {const base=payday;payday=e=>{const g=base(e);if(g){try{retenir(e)}catch{}}return g}}
 function retenir(e){
  const lice=modeCourant==='lice'&&melee.actif;if(!lice&&!e.draw){palmares.serie=e.win?palmares.serie+1:0;palmares.mieux=max(palmares.mieux,palmares.serie)}
  for(const p of fighters)if(p!==a&&!p.absent){const n=P.nom(p);if(lice){if(!p.hors)P.noter(n,true,true)}else if(melee.actif&&p.camp===0)P.noter(n,e.draw?undefined:e.win);else P.noter(n,e.draw?undefined:e.win?false:melee.cfg?.solo&&p.hors?undefined:true,!e.draw)}
  garder()
 }
 listeners.push((name,e)=>{if(name==='vaincu'&&modeCourant==='lice'&&melee.actif&&e.p!==a){P.noter(P.nom(e.p),false,true);garder()}
  if(name==='gala'&&e.phase==='resultat'&&!e.bout.p.me&&!e.bout.q.me){const w=e.bout.won,l=w===e.bout.p?e.bout.q:e.bout.p;P.noter(w.name,true);P.noter(l.name,false);garder()}})
 // ---- Un écu peint : couleurs de la cape, emblème brodé ----------------------------------------------
 const hexa=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace)
 // Le bord intérieur de cet écu, point par point, dans le carré du dessin (centre en 66, 68 ; 41 pixels pour un).
 const champ12=(()=>{const L=[],W=132,H=156,e=12,va=(...P)=>{const n=P.length-1;for(let i=1;i<=8;i++){const u=i/8,v=1-u,c=n===2?[v*v,2*u*v,u*u]:[v*v*v,3*u*v*v,3*u*u*v,u*u*u];L.push([0,1].map(k=>P.reduce((s,p,j)=>s+p[k]*c[j],0)))}};L.push([e,e+4]);va([e,e+4],[W*.25,e-1],[W/2,e+3]);va([W/2,e+3],[W*.75,e-1],[W-e,e+4]);L.push([W-e,H*.5]);va([W-e,H*.5],[W-e,H*.78],[W*.66,H*.92],[W/2,H-e]);va([W/2,H-e],[W*.34,H*.92],[e,H*.78],[e,H*.5]);return L.flatMap(([x,y])=>[(x-66)/41,(y-68)/41])})()
 P.ecu=(g,cape,b,couleur)=>{
  const W=132,H=156,forme=e=>{g.beginPath();g.moveTo(e,e+4);g.quadraticCurveTo(W*.25,e-1,W/2,e+3);g.quadraticCurveTo(W*.75,e-1,W-e,e+4);g.lineTo(W-e,H*.5);g.bezierCurveTo(W-e,H*.78,W*.66,H*.92,W/2,H-e);g.bezierCurveTo(W*.34,H*.92,e,H*.78,e,H*.5);g.closePath()}
  const metal=(a9,b9,c9)=>{const q=g.createLinearGradient(8,0,W-14,H*.9);q.addColorStop(0,a9);q.addColorStop(.48,b9);q.addColorStop(1,c9);return q},plat=(e,c)=>{forme(e);g.fillStyle=c;g.fill()},nuance=(c,k)=>{const q=new T.Color(c);k<0?q.multiplyScalar(1+k):q.lerp(new T.Color(0xffffff),k);return '#'+q.getHexString(T.SRGBColorSpace)}
  g.clearRect(0,0,W,H);plat(1,'#2a1205');plat(3,metal('#fff6c9','#e6a83c','#7c4410'));plat(7.5,metal('#8d5016','#d08c2a','#ffe7a2'));plat(11,'#2a1205')
  // L'emblème du joueur a-t-il son propre champ ? Il remplit l'écu jusqu'au bord.
  const plein=b.art.dessin&&b.art.dessin.champ.p!=='sans'&&armorial12.image(b.art,264,{champ:champ12,cle:'ecu',x:-66/41,y:-68/41,l:132/41,h:156/41}),reflet=()=>{const l=g.createLinearGradient(0,0,W*.8,H);l.addColorStop(0,'#fff7');l.addColorStop(.36,'#fff0');l.addColorStop(1,'#0006');g.fillStyle=l;g.fillRect(0,0,W,H);g.globalAlpha=.16;g.fillStyle='#fff';g.beginPath();g.ellipse(W*.26,H*.10,W*.62,H*.27,-.32,0,tau);g.fill();g.restore()}
  if(plein){g.save();forme(12.5);g.clip();g.drawImage(plein,0,0,W,H);reflet();return}
  g.save();forme(12.5);g.clip();const c1=cape?.main??couleur,c2=cape?.second??c1,champ=(c,x,w)=>{const q=g.createLinearGradient(0,0,W*.4,H);q.addColorStop(0,nuance(c,.16));q.addColorStop(.5,hexa(c));q.addColorStop(1,nuance(c,-.5));g.fillStyle=q;g.fillRect(x,0,w,H)};champ(c1,0,W);if(c2!==c1)champ(c2,W/2,W/2)
  g.strokeStyle='#ffffff14';g.lineWidth=1;for(let i=-H;i<W;i+=9)for(const s of [1,-1]){g.beginPath();g.moveTo(i,s>0?0:H);g.lineTo(i+H,s>0?H:0);g.stroke()}
  parade.embleme(g,b.art,25,27,82,b.color)
  reflet()
 }
 // Ces mêmes emblèmes, brodés d'avance par petits pas : l'écu de l'écriteau, puis le grand étendard (parade.js).
 P.broder=function*(b){const D=b?.art?.dessin;if(!D)return;yield* D.champ.p!=='sans'?armorial12.broder(b.art,264,{champ:champ12,cle:'ecu',x:-66/41,y:-68/41,l:132/41,h:156/41}):armorial12.broder(b.art,224);yield* armorial12.broder(b.art,320)}
 // Peint deux fois plus fin que sa place : net sur un écran de tablette.
 const ecuDe=(f,cls)=>{const k=make('canvas',cls),g=k.getContext('2d');k.width=264;k.height=312;g.scale?.(2,2);P.ecu(g,f.cape,f.blason,f.teinte);return k}
 // ---- Les écriteaux ------------------------------------------------------------------------------------
 const dessins={laurier:'<path d="M12 21.500C5.500 19 3.500 12 5.500 5M12 21.500C18.500 19 20.500 12 18.500 5"/><path class="p" d="M5.300 8.200Q2 7 2.300 3.600q3.300 1 3 4.600zM4.700 12.600Q1.200 12.200.7 8.900q3.600.2 4 3.700zM6.200 17Q2.900 17.600 1.500 14.400q3.500-.6 4.700 2.600zM18.700 8.200Q22 7 21.700 3.600q-3.300 1-3 4.600zM19.300 12.600q3.500-.4 4-3.700-3.600.2-4 3.700zM17.800 17q3.300.6 4.700-2.600-3.500-.6-4.700 2.600z"/>',epees:'<path d="M3.500 2.500l13 14.500M20.500 2.500l-13 14.500M4 14.500l6 6M20 14.500l-6 6M7 17.500L3.500 21M17 17.500l3.500 3.500"/>',flamme:'<path class="p" d="M12.600 1.200c.6 4.600 6.200 6.600 6.200 12.900 0 4.600-3 7.900-6.800 7.900s-6.800-3.200-6.800-7.500c0-3.200 2-4.600 2.300-7.500 1.900.9 2.700 2.300 2.900 4 1.700-2.300 2.800-5.500 2.200-9.800z"/>'}
 const icone=k=>{const s=make('i','ico10');s.innerHTML='<svg viewBox="0 0 24 24">'+dessins[k]+'</svg>';return s},el5=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==''));return e}
 const chiffres=f=>!f.v&&!f.d?[['','Premier combat','epees']]:[[f.v,f.v>1?'victoires':'victoire','laurier'],...(f.d?[[f.d,f.d>1?'duels':'duel','epees']]:[]),...(f.d&&f.v>=f.d&&f.d>2?[['','Aucune défaite','flamme']]:f.s>1?[[f.s,'de suite','flamme']]:[])]
 P.chiffres=chiffres
 let toile=null;const plaques=[],lots={}
 function dresser(){
  if(!dom||toile)return;toile=make('div');toile.id='annonce';toile.setAttribute('aria-hidden','true')
  for(const c of ['azur','gueules']){const e=make('div','plaque '+c);toile.append(e);plaques.push(e)}
  lots.camp=make('div','camp9');lots.face=make('div','face9');toile.append(lots.camp,lots.face,make('i','passe','Touche pour passer'));document.body.append(toile)
 }
 // Un écriteau : écu, rôle, nom, titre, chiffres. Contre un seul rival, sa devise et ce qui s'est joué entre vous.
 const remplir=(q,f,{seul=false,amis=[]}={})=>{
  const corps=el5('div','',make('small','',f.role),make('strong','',f.nom),make('em','',f.titre),el5('p','chiffres9',...chiffres(f).map(([n,mot,k])=>el5('span','',icone(k),n===''?'':make('b','',String(n)),make('u','',mot)))))
  if(seul&&f.mot)corps.append(make('q','',f.mot));if(f.toi+f.lui)corps.append(make('s','','Entre vous : '+f.toi+' à '+f.lui));if(amis.length)corps.append(el5('p','amis9',...amis.map(o=>el5('span','',ecuDe(o),make('u','',o.nom)))))
  q.replaceChildren(ecuDe(f),corps);q.classList.toggle('long9',f.nom.length>18)
 }
 const montre=(i,on)=>plaques[i]?.classList.toggle('on',on),tait=()=>{montre(0,false);montre(1,false);for(const k in lots)lots[k].classList.remove('on')}
 P.tait=tait;P.scene=(oui,bref)=>{for(const p of fighters){const o=p.rond11??=p.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=!oui||!!bref}if(!dom)return;if(oui)dresser();document.body.classList.toggle('scene',oui);document.body.classList.toggle('breve',!!(oui&&bref));if(!oui&&toile)tait()}
 const camps9={1:'',2:'deux',3:'trois',4:'quatre'},ecrireCamp=(L,bleu)=>{if(!dom)return;const v=L.reduce((s,f)=>s+f.v,0);lots.camp.className='camp9 '+(bleu?'azur':'gueules');lots.camp.replaceChildren(...L.map(f=>ecuDe(f)),el5('div','',make('strong','',bleu?'Ton camp':'En face'),make('u','',v+(v>1?' victoires':' victoire')+' à '+(camps9[L.length]||L.length))))}
 const ecrireFace=()=>{if(!dom)return;const L=foeLook?.legende,m=modeDe(modeCourant),s=P.titre?.()||(melee.actif?m.nom:L?'Les Légendes':gala.playing?gala.theme.name:tour?'Tournoi des Huit Heaumes':'Duel');lots.face.replaceChildren(make('strong','',s),make('u','',gala.playing?galaRounds[gala.round]:tour?rounds[tour.at]:layouts[layout]||''))}
 // ---- Qui est là, où il se met ----------------------------------------------------------------------------
 const presents=()=>fighters.filter(p=>!p.absent),amis=()=>presents().filter(p=>p===a||melee.actif&&p.camp===0),eux=()=>presents().filter(p=>p!==a&&!(melee.actif&&p.camp===0))
 P.cle=()=>modeCourant+'|'+presents().map(P.nom).join('|')
 P.poser=(p,x,z,h)=>{Object.assign(p,{x,z,h,prevX:x,prevZ:z,floor:level(x,z)});p.root.position.set(x,p.floor,z);p.root.rotation.y=h;for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.elan9)Object.assign(p.elan9,{neuf:true,cle:null,vx:0,vz:0,lx:x,lz:z})}
 // Devant le portail du camp : s écarte vers le large (loin de la terrasse voisine), r dit la distance au centre.
 P.place=(camp,s=1,r=14.4)=>{const h=P.portes[camp];return [r*sin(h)+s*cos(h),r*cos(h)-s*sin(h),h]}
 const visibles=L=>{for(const p of fighters){const on=L.includes(p)&&!p.absent;p.root.visible=p.shadow.visible=on;if(!on)p.accents.stars.visible=p.accents.swipe.visible=false}}
 // Rien de posé sur le sable ne se met devant : tonneaux et armes du voisinage s'écartent, puis reviennent d'eux-mêmes au premier pas du combat.
 const degager=(x,z)=>{for(const o of barrels)if(o.state==='ground'&&hypot(o.x-x,o.z-z)<6.6){o.state='away';o.ecarte9=true}for(const L of [plinths,strays])for(const o of L)if(hypot(o.x-x,o.z-z)<6.6)o.root.visible=false},remettre=()=>{for(const o of barrels)if(o.ecarte9){o.ecarte9=false;if(o.state==='away')o.state='ground'}for(const L of [plinths,strays])for(const o of L)if(o.model&&!(o.ready>t))o.root.visible=true}
 P.degager=degager;P.remettre=remettre
 // La bête du joueur l'accompagne : assise à son côté le temps de son plan.
 const bete=(p,on)=>{const q=pals.get(a);if(p!==a||!q||escorte.acte)return;if(on){q.avant9=[q.x,q.z,q.h,q.g.visible];const h=p.h,s=1.32,f=.38;q.x=p.x-s*cos(h)-f*sin(h);q.z=p.z+s*sin(h)-f*cos(h);q.h=h;q.y=level(q.x,q.z);q.g.visible=a.outfit==='armure'}else if(q.avant9){[q.x,q.z,q.h]=q.avant9;q.g.visible=q.avant9[3];q.avant9=null;q.y=level(q.x,q.z)}q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0)}
 P.bete=bete
 // Une vue de face : phi tourne autour de lui, D recule, y monte l'œil, vise règle la hauteur, cote le pousse à droite ou à gauche de l'image.
 P.cadre=(p,{phi=0,D=4.6,y=.95,vise=1.36,cote=0,f=37}={})=>{const haut=clamp((1.2-camera.aspect)/.75),k=1+.42*haut,h=p.h+phi,o=p.sol9??p.floor,c=cote*(1-haut);return {p:[p.x-sin(h)*D*k,o+y,p.z-cos(h)*D*k],c:[p.x-cos(h)*c,o+vise-.42*haut,p.z+sin(h)*c],f:f+12*haut}}
 // ---- La suite des plans ------------------------------------------------------------------------------------
 // avant : les secondes que prend déjà la herse. Rend des plans { quoi, de, a, debut, pas, vue, fin }.
 P.plans=(kind,avant=0)=>{
  const F=presents(),A=amis(),E=eux(),n=F.length,solo=melee.actif&&melee.cfg.solo,L=[],camps=solo?0:+(A.length>1)+ +(E.length>1);let rang=0
  // Tout se compte en battements de tambour : chaque plan en dure un nombre entier, et chaque coupe tombe sur un coup. moi, lui : les battements de chacun.
  const T9=L.temps=n>4?.336:.36,tous=floor((P.max-.05-avant)/T9),bout=avant?4.5:n>4?4.5:n===4&&!solo?4:5,libres=tous-bout-3*camps,lui=min(n===2?avant?6:12:8,floor(libres/(n+.1))),moi=min(n===2?avant?6:12:9,libres-lui*(n-1)),fin=bout*T9,dc=3*T9
  const plan=(quoi,d,o)=>{const de=L.length?L.at(-1).a:avant;L.push({quoi,d,de,a:de+d,...o})};L.debut=avant
  // Le plan de quelqu'un : un ou deux gros plans (parade.js), puis son entrée (apparat.js). e : la durée de l'entrée seule.
  // L'entrée que le joueur a payée se joue en entier : son plan s'allonge d'autant, celui des autres et la dernière image ne changent pas.
  const un=p=>{const f=P.qui(p),i=+(f.camp!=='azur'),d0=(p===a?moi:lui)*T9,gros=parade.prises(p,d0,rang++,T9),g=gros.reduce((s,q)=>s+q.d,0),e0=Math.ceil(apparat.duree(p)/T9-.12)*T9,e=apparat.longue(p)?e0:min(d0-g,e0)
   plan('qui',g+e,{p,f,e,debut(){const [x,z,h]=P.place(f.camp);visibles([p]);degager(x,z);P.poser(p,x,z,h);tait();if(dom)remplir(plaques[i],f,{seul:n===2});this.k=-1;this.dit=0;this.H={};parade.ouvrir(p,f);if(i||p!==a)signal('entree',{acte:i&&E[0]===p?'gueules':'nom',p});this.tour(0)},
    // Quel gros plan est en cours, puis l'entrée. x0 : l'instant où il commence.
    tour(x){let j=0,s=0;while(j<gros.length&&x>=s+gros[j].d-1e-6)s+=gros[j++].d;if(j===this.k)return;parade.finir(p);this.k=j;this.x0=s
     if(j<gros.length)parade.tourner(p,gros[j],i);else{const [x,z,h]=P.place(f.camp);P.poser(p,x,z,h);bete(p,true);apparat.debut(p,e);if(!i&&p===a)signal('entree',{acte:'azur',p})}},
    pas(x,k){this.tour(x);const X=x-this.x0,la=this.k>=gros.length;if(la){apparat.pas(p,X,k);parade.heros(p,f,X,k,this.H)}else parade.pas(p,X,k);const S9=la?apparat.en:null
     if(!this.dit&&(la?X>(S9?.E.dit?(S9.E.dit-S9.t0)/S9.v:min(.22,d0*.1)):n>2&&x>.1)){this.dit=1;montre(i,true);if(!S9?.n18)parade.geste('plaque',1,()=>{foley(2400,900,.3,.1);foley(300,90,.18,.3)})}if(this.dit===1&&x>g+e-.14){this.dit=2;montre(i,false)}},
    vue(x){return this.k<gros.length?parade.vue(p,x-this.x0):parade.vueHeros(apparat.vue(p,x-this.x0,i?.92:p===a&&(escorte.avec||pals.get(a)?.g.visible)?escorte.cote:-.92),this.H)},fin(){parade.fermer(p);apparat.fin(p);bete(p,false);montre(i,false)}})}
  const camp=(L9,bleu)=>plan('camp',dc,{p:L9[0],debut(){const c=bleu?'azur':'gueules',M=L9.length,rang=[...L9];if(M>2)[rang[0],rang[1]]=[rang[1],rang[0]];visibles(rang);parade.ouvrir(L9[0],P.qui(L9[0]));parade.etendard.lacher();rang.forEach((p,i)=>{const u=i-(M-1)/2,[x,z,h]=P.place(c,1.1+u*1.62,14.5+.34*abs(u));P.poser(p,x,z,h+u*.1);apparat.camp(p,i)});this.m=rang[M>>1];this.o={x:rang.reduce((s,p)=>s+p.x,0)/M,z:rang.reduce((s,p)=>s+p.z,0)/M,h:P.portes[c],floor:0};degager(this.o.x,this.o.z);ecrireCamp(L9.map(P.qui),bleu);lots.camp?.classList.add('on');parade.geste('camp',1,()=>foley(1500,500,.34,.13));signal('entree',{acte:'camp'})},
   pas(x,k){for(const p of L9)apparat.campPas(p,x)},vue(x){return P.cadre(this.o,{phi:mix(-.36,.12,x/dc),D:mix(6.3,5.6,x/dc)+(L9.length>2?1.3*clamp((1.2-camera.aspect)/.75):0),y:mix(.5,.8,x/dc),vise:1.24,f:44})},fin(){for(const p of L9)apparat.fin(p);parade.fermer(L9[0]);lots.camp?.classList.remove('on')}})
  A.sort((p,q)=>(q===a)-(p===a)).forEach(un);if(A.length>1&&!solo)camp(A,true);E.forEach(un);if(E.length>1&&!solo)camp(E,false)
  plan('salut',fin,{fin(){this.face?.fin()}});return L
 }
 // Tout le monde à sa place, face à face, avant de rendre la vue au joueur.
 P.placer=depart=>{remettre();for(const [p,x,z,h] of depart)P.poser(p,x,z,h);for(const p of fighters){p.root.visible=p.shadow.visible=!p.absent}}
 P.face=()=>{ecrireFace();lots.face?.classList.add('on')}
 // La dernière image : tout le monde dedans. Partant de la vue du jeu, on tourne, on monte et on recule juste assez pour que personne n'en cache un autre.
 P.large=(aspect=camera.aspect)=>{
  const L=presents(),n=L.length,moy=f=>L.reduce((s,p)=>s+f(p),0)/n,m=[moy(p=>p.x),1.05+moy(p=>p.floor),moy(p=>p.z)],haut=clamp((1.2-aspect)/.75),f9=45+(n>2?14:8)*haut,ty=Math.tan(f9*PI/360),tx=ty*aspect;let choix=null
  for(let i=0;i<=11;i++)for(const f of i?[1,-1]:[1])for(const y of n>2?[1.5,2.4,3.3]:[.7])for(let D=6.4;D<17.5;D+=.85){
   const h=yaw+f*i*.09,o=[m[0]+sin(h)*D,m[1]+y,m[2]+cos(h)*D];if(hypot(o[0],o[2])>18.4)break;if(level(o[0],o[2])>o[1]-.7)continue
   const V9=L.map(p=>{const dx=p.x-o[0],dz=p.z-o[2],d=max(.1,-dx*sin(h)-dz*cos(h));return {p,d,x:(dx*cos(h)-dz*sin(h))/d/tx,y:(p.floor+1.75-o[1])/d,r:.62/d/tx}});if(V9.some(v=>v.d<2.6))continue
   const bas=atan2(y,D),vu=(v,h9)=>Math.tan(atan2(v.p.floor+h9-o[1],v.d)+bas)/ty // de la semelle au cimier, tout tient dans la hauteur
   let gene=0;V9.forEach((v,j)=>{gene+=max(0,abs(v.x)+v.r-.97)*4+max(0,-.9-vu(v,0))*2+max(0,vu(v,2.5)-1)*2;for(const w of V9.slice(j+1)){const e=abs(v.x-w.x)-.85*(v.r+w.r);if(e<0)gene+=min(1,-e/(v.r+w.r))*(abs(v.y-w.y)>.09?.45:1)}})
   const cout=i*.22+D*.16+(n>2?abs(y-2.4)*.12:0);if(choix&&gene*10+cout>=choix.note)continue
   for(const v of V9)for(let k=1;k<9;k++){const w=k/9;if(level(mix(o[0],v.p.x,w),mix(o[2],v.p.z,w))>mix(o[1],v.p.floor+1.4,w)){gene+=1;break}} // une terrasse entre l'œil et lui
   const note=gene*10+cout;if(!choix||note<choix.note)choix={note,gene,p:o,c:m,f:f9,h,D,y}}
  return choix||{p:[m[0]+sin(yaw)*8,m[1]+1,m[2]+cos(yaw)*8],c:m,f:f9}
 }
 // La version de deux secondes : les deux écriteaux d'un coup, chacun avec les siens.
 P.bref=()=>{if(!dom)return;const [A,B]=[amis().sort((p,q)=>(q===a)-(p===a)),eux()].map(L=>L.map(P.qui));remplir(plaques[0],A[0],{amis:A.slice(1)});if(B[0])remplir(plaques[1],B[0],{amis:B.slice(1)});montre(0,true);montre(1,true)}
 P.brefFin=()=>{montre(0,false);montre(1,false)}
 // ---- Les vagues de la lice : un billet par arrivant, au bord de l'image -------------------------------------
 let pile=null
 listeners.push((name,e)=>{
  if(!dom||name!=='vague'||e.tenue||!melee.actif)return;if(!pile){pile=make('div');pile.id='billets9';pile.setAttribute('role','status');document.body.append(pile)}
  const L=eux().map(P.qui);pile.replaceChildren(...L.map((f,i)=>{const b=el5('div','billet9',ecuDe(f),el5('div','',make('strong','',f.nom),make('u','',f.titre+' · '+f.v+(f.v>1?' victoires':' victoire'))));b.style.setProperty('--i',i);return b}));clearTimeout(P.efface);P.efface=setTimeout(()=>pile.replaceChildren(),3800)
 })
 // Dernier à entendre l'appel : tenues, noms et armes sont en place, la présentation peut commencer.
 listeners.push(name=>{if((name==='round'||name==='town')&&pile)pile.replaceChildren();if(name==='round')entree.lever()})
}
//@@ apparat.js
'use strict'
// L'apparat. La façon dont chacun se présente : un geste, une vue, un effet, un son. Le salut est à tout le monde ; les autres s'achètent chez
// Aubin, au Registre, et s'y regardent avant d'acheter. Les rivaux, les champions et les Légendes ont la leur. Rien ici ne change un combat.
// Une entrée : { name, price, note, T (durée), bref (ce que l'on saute quand le temps manque), film, debut, pas, vue, fin }.
// court : la même entrée en plus serré, pour un rival ou un plan trop bref. Qui l'a payée la voit toujours en entier, T secondes, sans rien presser ; les autres plans gardent leur durée.
// Tout est compté dans son propre temps X. Les objets naissent une fois, en coulisse, et restent cachés : hors d'une entrée, rien ne se dessine.
const apparat={en:null,essai:null}
const entreesDe={'Brune la Faucheuse':'corbeaux','Odon Tête-de-Fer':'tambour','Isabeau des Marais':'petales','Le Taureau d’Ambre':'geant','Sœur Acier':'banniere','Perceval Sans-Selle':'foule','Mahaut Poing-Dur':'tambour','Renart le Bref':'cape','La Dame de Braise':'flammes','Baudouin Double-Fond':'foule','Le Chevalier d’Ivoire':'petales','Gisèle Casse-Noix':'geant','Thierry des Brumes':'cape','Le Corbeau bleu':'corbeaux','Aude Tout-Droit':'banniere',
 'Ysoir le Bûcheron':'geant','Dame Alizée':'petales','Barnabé Tonnelet':'tambour','Fulmine l’Éclair':'foudre','Gontran la Muraille':'statue','Hersende Main-de-Fer':'cape','Le Loup de Heaumebourg':'flammes',
 'Aldemar des Trois Ponts':'banniere','Ermeline la Pointe':'petales','Hurlin Brise-Garde':'geant','Les Yeux de Braise':'flammes','Sire Corbin':'ciel','La Mère des Marteaux':'foudre','Frère Silence':'statue','Le Heaume sans Nom':'corbeaux',
 'Kaede Sang-Froid':'petales','Le Démon du Gué':'flammes','Dame Wen':'banniere','Gueule-Ouverte':'foudre','Le Gardien du Seuil':'statue','Le Roi d’Autrefois':'corbeaux','Renarde de Minuit':'cape',
 'Aubin Pied-Léger':'foule','Flore Belle-Garde':'banniere','Isaure Clair-Matin':'petales','Oriane Cœur-Franc':'cape'}
const entrees9={}
{
 const A=apparat,P=presente,etape=(a0,a1,x)=>ease((x-a0)/(a1-a0)),alea=(m=1,n)=>n===undefined?Math.random()*m:m+(n-m)*Math.random(),riche=!R.software
 // ---- Poses ------------------------------------------------------------------------------------------------
 // Un petit film : [instant, { a : main gauche, b : main droite, l : lame [cap, hauteur], c : corps, s : pieds, w : part de la pose, v : part vite }].
 // Corps : px py pz déplacent le buste, rx ry rz le penchent, tx ty tz la tête, bas plie les genoux. Ce qui n'est pas dit reste comme avant.
 const neutre={w:0,a:[-.544,.165,-.37],b:[.558,.055,-.292],l:[-.337,.44],c:{},s:null},noms9c=['px','py','pz','rx','ry','rz','tx','ty','tz','bas']
 const film=(...K)=>{let was={...neutre};return K.map(([x,k])=>was={...was,w:1,v:0,...k,c:k.c?{...was.c,...k.c}:was.c,x})}
 const mainA=V(),mainB=V()
 function poser(p,F,X){
  let i=0;while(i<F.length-2&&X>F[i+1].x)i++;const m=F[i],n=F[i+1]||m,q=clamp((X-m.x)/max(.001,n.x-m.x)),u=n.v?q*q*(1.6-.6*q):ease(q),w=mix(m.w,n.w,u),me=p.mise9??={};for(const k of noms9c)me[k]=mix(m.c[k]||0,n.c[k]||0,u)*w
  me.s=w>.5?(u<.5?m.s:n.s)||null:null;const a9=m.a.map((v,j)=>mix(v,n.a[j],u)),b9=m.b.map((v,j)=>mix(v,n.b[j],u));me.a=a9;me.b=b9;me.w=w
  p.pose=w>.01?(A9,B9)=>{A9.lerp(mainA.set(...me.a),me.w);B9.lerp(mainB.set(...me.b),me.w)}:null;p.point=w>.01&&p.armed?[mix(-.337,mix(m.l[0],n.l[0],u),w),mix(.44,mix(m.l[1],n.l[1],u),w)]:null;return me
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 // Une courbe par des repères [instant, valeurs…] : elle les touche tous, ne dépasse jamais, et ne marque l'arrêt que là où deux repères se valent. C'est le geste lent, sans à-coup, qu'un film de poses hache.
 const piste=(K,X)=>{const n=K.length-1;if(X<=K[0][0])return K[0].slice(1);if(X>=K[n][0])return K[n].slice(1);let i=0;while(X>K[i+1][0])i++;const p=K[i],q=K[i+1],h=q[0]-p[0],u=(X-p[0])/h,v=1-u
  const pente=(k,j)=>{if(!k||k===n)return 0;const a9=(K[k][j]-K[k-1][j])/(K[k][0]-K[k-1][0]),b9=(K[k+1][j]-K[k][j])/(K[k+1][0]-K[k][0]);return a9*b9<=0?0:2*a9*b9/(a9+b9)}
  return p.slice(1).map((y,j)=>v*v*(1+2*u)*y+u*u*(3-2*u)*q[j+1]+h*u*v*(v*pente(i,j+1)-u*pente(i+1,j+1)))}
 // Un geste écrit en courbes : G.b et G.a les mains, G.l la lame, G.c le corps (dans l'ordre de G.noms), G.s les appuis [instant, pied gauche x z, pied droit x z]. Il prend la place du film pour l'image en cours.
 const tenir=(p,G,X)=>{const m=p.mise9;if(!m)return;if(G.b)m.b=piste(G.b,X);if(G.a)m.a=piste(G.a,X);if(G.l&&p.point)p.point=piste(G.l,X);if(G.c){const c=piste(G.c,X);G.noms.forEach((k,i)=>{m[k]=c[i]})}if(G.s){let q=null;for(const o of G.s)if(X>=o[0])q=o;if(q)m.s=q.slice(1)}}
 {const c0=fight.corps,o9={};fight.corps=(p,d)=>{let o=c0?.(p,d);const m=p.mise9;if(!m)return o;if(!o){o=o9;for(const k of noms9c)o[k]=0}for(const k of noms9c)if(k!=='bas')o[k]+=m[k]||0;return o}}
 {const p0=fight.pieds;fight.pieds=p=>p.mise9?.s||p0?.(p)||null}
 {const an=animate;animate=(p,d)=>{if(p.mise9?.bas)p.bond=(p.bond||0)-p.mise9.bas;an(p,d)}}
 // Le cimier se couche sous le vent : cime9 = [vers l'arrière, de côté], donné par l'entrée en cours.
 {const an=animate;animate=(p,d)=>{an(p,d);const q=p.cime9;if(q){p.plume.rotation.x+=q[0];p.plume.rotation.z+=q[1]}}}
 // ---- Outils communs -----------------------------------------------------------------------------------------
 const secousse=v=>{A.tremble=max(A.tremble||0,v)},boum=(f=92,v=.34,l=.5)=>{tone(f,f*.42,l,'triangle',v);foley(380,80,l*.8,v*1.1)},clameur=v=>{for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],v)}
 const devant=(o,s=0,f=0)=>[o.x-f*sin(o.h)+s*cos(o.h),o.z-f*cos(o.h)-s*sin(o.h)] // s à sa droite, f devant lui
 const poussiere=(x,z,o)=>{if(riche)fumees.poussiere?.(x,level(x,z),z,o)},onde=(x,z,r,f=.6)=>{if(riche)fumees.onde?.(x,level(x,z),z,r,f)}
 // Les points de la lame, de la garde (0) à la pointe (1).
 const bout=(p,s,v=V())=>p.sword.localToWorld(v.set(0,0,-(allonge9[p.weapon]||1.3)*mix(.22,1,s)))
 // Une table de son : ce qui passe par elle se retire d'un geste, juste avant un coup, puis revient. Rien si le son est coupé.
 const canal=()=>{if(!audioOn())return null;try{const g=sound.createGain();g.gain.value=1;g.connect(master);const vers=(v,d)=>{try{const n=sound.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(max(.0001,g.gain.value),n);g.gain.exponentialRampToValueAtTime(max(.0001,v),n+d)}catch{}};return {g,taire:(d=.15)=>vers(0,d),rendre:(d=.01)=>vers(1,d)}}catch{return null}}
 // ---- Qui entre comment -----------------------------------------------------------------------------------------
 // monde : la vitesse de tout ce qui n'est pas lui (public, étoffes, souffle) ; une entrée la baisse par S.lent, le temps d'un ralenti.
 A.monde=1;A.liste=entrees9;A.portee=()=>entrees9[purse.entree]?purse.entree:'base'
 A.de=p=>p===a?A.portee():entrees9[entreesDe[P.nom(p)]]?entreesDe[P.nom(p)]:'base'
 // La grande version à qui l'a payée ; la serrée aux autres, ou quand le temps donné ne laisse pas jouer la grande.
 A.version=(cle,d)=>{const E=entrees9[cle];return E.court&&d<E.T-.2?E.court:E};A.longue=p=>p===a&&!!entrees9[A.de(p)].court;A.duree=p=>{const E=entrees9[A.de(p)];return E.court&&p!==a?E.court.T:E.T}
 // d : le temps donné. S'il manque, on entre dans le geste en cours de route, au plus à « bref », on presse un peu le pas, et la fin, le retour en garde, se coupe.
 A.debut=(p,d,cle=A.de(p))=>{
  A.fin();const E=A.version(cle,d),t0=clamp(E.T-d,0,E.bref),S=A.en={p,cle,E,d,t0,v:clamp((E.T-t0)/d,1,1.5),X:t0,x:p.x,z:p.z,h:p.h,sol:level(p.x,p.z),fait:{},arme:p.armed,bleu:P.qui(p).camp==='azur',look:p.look||(p===a?myLook():null)}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f()}};p.salute=0;p.sol9=p.floor;E.debut?.(p,S);A.pas(p,0,0);return S
 }
 A.pas=(p,x,k)=>{
  const S=A.en;if(!S||S.p!==p)return;const de=S.X;S.X=S.t0+x*S.v;const d=S.X-de;S.de=de;if(S.E.film)poser(p,S.E.film,S.X);S.E.pas?.(p,S,S.X,d);A.monde=S.lent??1;if(stage)stage.lent=A.monde;A.tremble=max(0,(A.tremble||0)-k*2.6);grains.vit(k)
 }
 // La vue par défaut : on glisse vers lui en tournant un peu, l'œil au ras du sable. C'est lui qui domine.
 A.vue=(p,x,cote)=>{
  const S=A.en,X=S?.X||0,T9=S?.E.T||2.6,o=S?{x:S.x,z:S.z,h:S.h,floor:S.sol}:p,u=clamp(X/T9),v=S?.E.vue?.(p,S,X,u)||{},r=P.cadre(o,{phi:-mix(.7,.36,ease(u)),D:mix(4.9,4.2,ease(u)),y:mix(.46,.72,u),f:39,cote,...v}),q=A.tremble||0
  if(v.oeil)r.p=v.oeil;if(v.but)r.c=v.but;if(v.haut)r.c[1]+=v.haut
  if(v.vers){r.c=[mix(r.c[0],v.vers[0],v.poids??1),mix(r.c[1],v.vers[1],v.poids??1),mix(r.c[2],v.vers[2],v.poids??1)]}
  if(q>.002){r.p[0]+=.12*q*sin(t*71);r.p[1]+=.12*q*sin(t*83+1);r.p[2]+=.12*q*sin(t*77+2)}return r
 }
 A.fin=p=>{const S=A.en;if(p)lacher(p);if(!S||p&&S.p!==p)return;S.E.fin?.(S.p,S);lacher(S.p);S.p.armed=S.arme;S.p.floor=level(S.p.x,S.p.z);S.p.cime9=null;A.en=null;A.tremble=0;A.jour=A.monde=1;if(stage)stage.lent=1;grains.fin()}
 // L'image, avec la lumière que l'entrée demande : l'orage couvre le ciel, l'éclair le rallume. jour : ce que la scène demande elle-même.
 const plomb={zenith:0x131a31,milieu:0x2c3757,bas:0x596079,halo:0x4d5980},clair={},teinteP=new T.Color()
 A.peindre=(jour=1,libre=1)=>{
  const n=libre?A.nuit||0:0,U=n>.004?skyDome?.material?.uniforms:null;if(U)for(const q in plomb)if(U[q]){(clair[q]??=new T.Color()).copy(U[q].value);U[q].value.lerp(teinteP.setHex(plomb[q]),n)}
  const nuit0=airs.uNight?.value;if(U)airs.uNight.value=max(nuit0,n*.8)
  const L=[hemi,sunMain,coolSun].filter(Boolean),avant=L.map(l=>l.intensity);L.forEach(l=>l.intensity*=jour*(libre?A.jour??1:1));animateCrowd();if(!parade.image())R.render(world,camera);L.forEach((l,i)=>l.intensity=avant[i]);if(U){airs.uNight.value=nuit0;for(const q in plomb)if(U[q])U[q].value.copy(clair[q])}
 }
 // Tout un camp : les armes se lèvent ensemble.
 const levee=film([0,{w:0}],[.16,{w:0}],[.46,{a:[-.52,.3,-.34],b:[.46,1.0,-.26],l:[.05,1.36],c:{rx:.1,tx:.12}}],[1,{}])
 A.camp=(p,i)=>{p.retard9=i*.06};A.campPas=(p,x)=>poser(p,levee,x-(p.retard9||0))
 // ---- Les grains : flammèches, braises, pétales, plumes, lueurs, poussière dorée, pastilles, flocons, feuilles. Un seul appel de dessin, et seulement pendant une entrée --------
 const grains={max:300,libre:0,A:null,m:null,fin(){this.vif=0;if(this.m)this.m.visible=false},vit(d){this.vif=max(0,(this.vif||0)-d);if(this.m)this.m.visible=this.vif>0},naitre(){},jette(){}}
 A.grains=grains
 if(riche){
  // Genres : 0 flammèche, 1 braise, 2 pétale qui tourne autour d'un axe, 3 plume qui tombe, 4 lueur, 5 pétale lancé,
  // 6 poussière dorée qui flotte, 7 pastille floue tout près de l'œil, 8 flocon ou cendre, 9 feuille qui tombe.
  const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false,side:T.DoubleSide,uniforms:{uTemps:{value:0}},
   vertexShader:`attribute vec4 lieu,elan,genre,teinte;uniform float uTemps;varying vec2 q;varying vec4 c,m;
   void main(){float k=genre.x,t=genre.y,g=genre.z,vie=elan.w,age=uTemps-lieu.w;q=position.xy;if(age<0.||age>=vie){gl_Position=vec4(2.,2.,2.,1.);return;}
    float u=age/vie,A=1.,tour=g*6.2832;vec3 p=lieu.xyz,D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 e=vec2(t);c=vec4(teinte.rgb,1.);
    if(k<.5){p+=elan.xyz*age;p.y+=.55*age*age;p.xz+=.05*vec2(sin(age*13.+g*30.),cos(age*11.+g*40.))*u;e=t*vec2(.62,1.25)*(.45+.9*sin(3.1416*min(1.,u*.9+.12)));tour=.35*sin(age*9.+g*20.);A=smoothstep(1.,.35,u);}
    else if(k<1.5){p+=elan.xyz*age;p.y+=.2*age*age;p.xz+=.16*vec2(sin(age*3.+g*20.),cos(age*2.6+g*31.))*u;e*=1.-.5*u;tour=0.;A=smoothstep(0.,.1,u)*(1.-u)*(.6+.4*sin(uTemps*23.+g*60.));}
    else if(k<2.5){float a=genre.w+elan.z*age,r=mix(elan.x,elan.x*teinte.w,u*u);p+=vec3(cos(a)*r,elan.y*age+.08*sin(age*3.+g*30.),sin(a)*r);tour+=age*(2.+4.*g);e*=vec2(1.,.35+.65*abs(sin(age*(4.+3.*g)+g*9.)));A=smoothstep(0.,.08,u)*smoothstep(1.,.8,u);}
    else if(k<3.5){p+=elan.xyz*(1.-exp(-age*2.2))/2.2;p.y-=.62*age;p.x+=.2*sin(age*2.3+g*20.);tour=.9*sin(age*2.3+g*20.)+g*6.;e*=vec2(.34,1.2);A=smoothstep(1.,.75,u);}
    else if(k<4.5){e*=.9+.1*sin(uTemps*17.+g*40.);tour=0.;A=smoothstep(0.,.12,u)*smoothstep(1.,.6,u);}
    else if(k>5.5){p+=elan.xyz*age+vec3(.16*sin(age*1.1+g*30.),.07*sin(age*1.7+g*50.),.16*cos(age*.9+g*41.))*(k>7.5?1.8:1.);
     if(k<6.5){tour=0.;A=smoothstep(0.,.25,u)*smoothstep(1.,.6,u)*(.35+.65*pow(.5+.5*sin(uTemps*(1.3+2.*g)+g*60.),2.));}else if(k<7.5){tour=0.;A=smoothstep(0.,.3,u)*smoothstep(1.,.65,u);}
     else if(k<8.5){tour+=age*(.6+g);A=smoothstep(0.,.1,u)*smoothstep(1.,.8,u);}else{tour+=age*(1.6+3.*g);e*=vec2(.62,1.)*vec2(.3+.7*abs(sin(age*(2.6+2.*g)+g*9.)),1.);A=smoothstep(0.,.08,u)*smoothstep(1.,.82,u);}}
    else{p+=elan.xyz*(1.-exp(-age*1.6))/1.6;p.y-=.75*age*age*.6;tour+=age*(2.+4.*g);e*=vec2(1.,.35+.65*abs(sin(age*(4.+3.*g)+g*9.)));A=smoothstep(1.,.75,u);}
    float s=sin(tour),n=cos(tour);vec2 z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);p+=D*z.x+H*z.y;vec4 v=viewMatrix*vec4(p,1.);c.a=A*smoothstep(.3,1.1,-v.z);m=vec4(k,u,g,0.);gl_Position=projectionMatrix*v;}`,
   fragmentShader:`uniform float uTemps;varying vec2 q;varying vec4 c,m;
   float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
   void main(){float k=m.x,u=m.y,g=m.z,r=length(q),a=0.,plein=1.;vec3 o=c.rgb;if(c.a<.004)discard;
    if(k<.5){float y=q.y*.5+.5,n=n2(vec2(q.x*2.2+g*9.,y*3.-uTemps*5.))-.5,l=.86*sqrt(max(0.,sin(3.1416*min(1.,pow(y,.6)*.94+.05))))*(1.-.4*y),d=1.-abs(q.x+n*.5*y)/max(l,.01);a=smoothstep(0.,.3,d)*smoothstep(1.02,.66,y);o=mix(vec3(.86,.07,.0),vec3(1.,.30,.015),smoothstep(.05,.5,d));o=mix(o,vec3(1.,.70,.20),smoothstep(.5,1.,d)*smoothstep(.8,.05,y));o=mix(o,o.bgr*vec3(.8,1.,1.25),c.r<.5?1.:0.);a*=min(1.,c.a*1.25);plein=.8;}
    else if(k<1.5){a=pow(max(0.,1.-r),2.)*c.a;o=mix(o,vec3(1.,.95,.8),smoothstep(.4,.05,r))*1.8;plein=.1;}
    else if(k>3.5&&k<4.5){a=pow(max(0.,1.-r),2.2)*c.a;plein=0.;}
    else if(k>2.5&&k<3.5){float x=abs(q.x),l=.9*sqrt(max(0.,1.-q.y*q.y))*(.72+.28*q.y);a=smoothstep(l,l-.12,x)*c.a;o*=.65+.5*smoothstep(.12,.0,x)+.25*step(.5,fract(q.y*7.+x*3.));}
    else if(k>5.5&&k<6.5){a=pow(max(0.,1.-r),2.4)*c.a;o=mix(o,vec3(1.,.97,.86),smoothstep(.35,.0,r))*1.5;plein=0.;}
    else if(k>6.5&&k<7.5){a=smoothstep(1.,.78,r)*(.7+.3*smoothstep(.45,.9,r))*c.a*.2;plein=.1;}
    else if(k>7.5&&k<8.5){float z=.62+.38*abs(cos(atan(q.y,q.x)*3.));a=smoothstep(z,z-.35,r)*c.a*.95;o*=1.1;}
    else if(k>8.5){float w=.72*sqrt(max(0.,1.-q.y*q.y))*(1.-.35*q.y),x=abs(q.x);a=smoothstep(w,w-.12,x)*c.a;o*=.72+.5*smoothstep(.10,.02,x)+.16*step(.5,fract(q.y*4.+x*3.));}
    else{float w=.62*sqrt(max(0.,1.-q.y*q.y))*(1.12-.42*q.y),x=abs(q.x);a=smoothstep(w,w-.1,x)*step(q.y,.93-.35*smoothstep(.2,0.,x))*c.a;o*=.72+.42*smoothstep(-1.,.7,q.y)-.18*smoothstep(.1,.0,x);}
    if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(o,1.)).rgb*a,a*plein);}`})
  const N=grains.max,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  grains.A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);if(!j)for(let i=0;i<N;i++)d[i*4+3]=1e6;const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  const m=grains.m=new T.Mesh(g,matiere);m.frustumCulled=false;m.renderOrder=5;m.visible=false;world.add(m)
  const lin=new Map(),teinte=c=>{let q=lin.get(c);if(!q){const k=new T.Color(c);lin.set(c,q=[k.r,k.g,k.b])}return q}
  const liens=[] // ceux qui tiennent à un objet : où sur lui (s), d'où ils sont partis
  // fn(s, part de sa vie, départ x y z, poser(x,y,z)) : l'objet a bougé, ses grains le suivent.
  grains.suivre=fn=>{const P9=grains.A[0].array;let n=0;liens.forEach((l,i)=>{if(!l)return;const u=(t-l.de)/l.vie;if(u>=1){liens[i]=null;return}fn(l.s,u,l.x,l.y,l.z,(x,y,z)=>{P9[i*4]=x;P9[i*4+1]=y;P9[i*4+2]=z;n++})});if(n)grains.A[0].needsUpdate=true}
  // Un grain naît : genre, place, élan (ou rayon, montée et tour pour un pétale en ronde), taille, vie, couleur, départ, w.
  grains.jette=(k,x,y,z,u,v,w,taille,vie,c=0xffffff,{angle=0,plus=1,dans=0,s}={})=>{const n=grains.libre,i=n*4;grains.libre=(n+1)%N;liens[n]=s===undefined?null:{s,x,y,z,de:t,vie};const L=[[x,y,z,t%3600+dans],[u,v,w,vie],[k,taille,alea(),angle],[...teinte(c),plus]];L.forEach((q,j)=>grains.A[j].array.set(q,i));for(const b of grains.A)b.needsUpdate=true;grains.vif=max(grains.vif||0,vie+dans)}
  grains.vit=d=>{grains.vif=max(0,(grains.vif||0)-d);m.visible=grains.vif>0;matiere.uniforms.uTemps.value=t%3600}
 }
 // ---- Le salut, celui de tout le monde ------------------------------------------------------------------------------------------------------
 // Deux pas, la lame devant la visière, puis il l'abat d'un trait, se campe sur ses jambes et te regarde.
 entrees9.base={name:'Le salut',price:0,note:'Deux pas, la lame devant la visière, et un regard droit dans les yeux.',T:3.1,bref:1.15,regard:1,
  film:film([0,{a:[-.6,.02,-.2],b:[.62,.0,-.2],l:[-.5,-.36],c:{}}],[.42,{}],[.84,{a:[-.62,.0,-.16],b:[.1,.72,-.5],l:[.02,1.5],c:{rx:.02,tx:-.12}}],[1.2,{c:{rx:-.08,tx:-.26,py:-.02}}],[1.46,{c:{rx:.08,tx:.1,py:.01}}],[1.74,{v:1,a:[-.66,.3,-.4],b:[.9,-.02,-.02],l:[-1.2,-.3],c:{ry:-.14,rx:.09,tx:.05,bas:.05,py:.0},s:[-.07,-.14,.12,.12]}],[3.1,{}]),
  debut(p,S){const [x,z]=devant(S,0,-.86);P.poser(p,x,z,S.h)},
  pas(p,S,X,d){const u=etape(0,.7,X)-etape(0,.7,X-d);if(u>0)move(p,S.h,.86*u);if(X>=.7&&!S.la){S.la=1;p.x=S.x;p.z=S.z}S.une('fer',.86,()=>{tone(1320,1290,.7,'sine',.07);tone(1980,1950,.5,'sine',.03)})
   S.une('fend',1.58,()=>{foley(2500,420,.24,.34);foley(700,1500,.16,.14)});S.une('campe',1.76,()=>{boum(84,.34,.4);secousse(.42);onde(S.x,S.z,1.7,.55);poussiere(S.x,S.z,{n:10,v:2,taille:.34,force:.42,haut:.4,rayon:.34});cheer(.9)});clameur(X>1.7?1.35:.9)},
  vue:(p,S,X,u)=>({phi:-mix(.74,.34,ease(clamp(X/2.7))),D:mix(4.7,4.3,ease(clamp(X/2.4)))-.16*etape(1.66,1.8,X),y:mix(.34,.6,ease(u)),vise:mix(1.32,1.4,u),cote:(S.bleu?-1:1)*(p===a&&escorte.avec?.5:.8),f:40})}
 A.outils={film,poser,piste,tenir,canal,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}
}
//@@ pompes.js
'use strict'
// Les entrées qui s'achètent : douze façons d'arriver. Chacune a son geste, sa vue, son effet et son son, et aucune ne donne d'avantage.
// Les objets (tambour, bannière, corbeaux, manteau, éclats, éclair, socle) naissent en coulisse et dorment cachés entre deux entrées.
{
 const A=apparat,P=presente,L=entrees9,{film,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}=A.outils
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},emblemeDe=p=>blasons[(p===a?myLook():p.look)?.blason]||blasons.croix
 const objets={},cacher=o=>{o.visible=false;return o},hexa9=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace),choc=(x,t0,h=.13,b=.22)=>x<t0?ease(1+(x-t0)/h):1-ease((x-t0)/b)
 // Une étoffe : nx × ny carreaux que l'on déplace à la main, peinte aux couleurs du chevalier.
 const etoffe=(nx,ny,W,H)=>{
  const g=new T.BufferGeometry(),n=(nx+1)*(ny+1),I=[],U=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){U.push(i/nx,1-j/ny);if(i<nx&&j<ny){const q=j*(nx+1)+i;I.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const c=document.createElement('canvas');c.width=W;c.height=H;const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;const m=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide,transparent:true,alphaTest:.5}));m.frustumCulled=false;m.castShadow=true;world.add(cacher(m))
  return {m,g,c,map,nx,ny,pose(fn){const P9=g.attributes.position.array;let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++,k+=3){const q=fn(i/nx,j/ny);P9[k]=q[0];P9[k+1]=q[1];P9[k+2]=q[2]}g.attributes.position.needsUpdate=true;lisser(g)}}
 }
 // Le dessin : fond, seconde couleur, galon, emblème. Fanion : la pointe du bas se découpe.
 const peindre=(o,p,{fanion=false,taille=.6,haut=.42}={})=>{
  const g=o.c.getContext('2d'),W=o.c.width,H=o.c.height,c=capeDe(p),b=emblemeDe(p),or=hexa9(c.hem??gold);g.clearRect(0,0,W,H);g.save();g.beginPath();if(fanion){g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*.99);g.lineTo(W/2,H*.8);g.lineTo(0,H*.99)}else g.rect(0,0,W,H);g.clip()
  g.fillStyle=hexa9(c.main);g.fillRect(0,0,W,H);if(c.second!==undefined&&c.second!==c.main){g.fillStyle=hexa9(c.second);if(fanion)g.fillRect(W/2,0,W/2,H);else for(const x of [0,W*.5])g.fillRect(x,0,W*.25,H)}
  const e=W*.045;g.lineWidth=e;g.strokeStyle=or;g.lineJoin='miter';g.beginPath();if(fanion){g.moveTo(e*.9,-e);g.lineTo(e*.9,H*.955);g.lineTo(W/2,H*.755);g.lineTo(W-e*.9,H*.955);g.lineTo(W-e*.9,-e)}else{g.moveTo(-e,H-e*1.2);g.lineTo(W+e,H-e*1.2)}g.stroke()
  const n=b.art.length,q=W*taille*(fanion?1:.36)/n,x0=W/2-q*n/2,y0=H*haut-q*n/2;if(!armorial12.coller(g,b.art,x0-q*.4,y0-q*.4,q*(n+.8),{drap:c.main}))for(const [d,k] of [[q*.18,'#0005'],[0,hexa9(b.color)]]){g.fillStyle=k;for(let y=0;y<n;y++)for(let x=0;x<b.art[y].length;x++)if(b.art[y][x]==='#')g.fillRect(x0+x*q+d-.4,y0+y*q+d-.4,q+.8,q+.8)}
  g.restore();o.map.needsUpdate=true
 }
 // L'emblème que cette entrée peindra sur son étoffe, brodé d'avance à sa taille et sur sa couleur (avance.js).
 A.broder=function*(cle,look){const o=cle==='banniere'?[256,.6]:cle==='cape'?[512,.62*.36]:null,b=blasons[look?.blason]||blasons.croix,c=wares.cape.items[look?.cape],n=b.art.length;if(o&&c&&b.art.dessin)yield* armorial12.broder(b.art,armorial12.finesse(o[0]*o[1]/n*(n+.8)),{drap:c.main})}
 // ---- Les objets, un par petit pas de coulisse ------------------------------------------------------------------
 const naitre={
  tambour(){const M=new Mason();M.lathe(0,0,0,[[.30,0],[.36,.05],[.40,.3],[.40,.42],[.36,.68],[.33,.74]],0x9a2a22,0,22);for(let i=0;i<11;i++){const h=i*tau/11,k=h+tau/22;for(const [u,v] of [[h,k],[k,h+tau/11]])M.strand([[.385*sin(u),u===h?.67:.07,.385*cos(u)],[.415*sin((u+v)/2),.37,.415*cos((u+v)/2)],[.385*sin(v),v===k?.07:.67,.385*cos(v)]],[.012,.012,.012],0xf2e2bc,0,4)}
   for(const y of [.05,.69])M.lathe(0,y,0,[[.375,-.045],[.41,-.03],[.41,.03],[.375,.045]],0xe5a93c,4,22);M.lathe(0,.72,0,[[.372,0],[.36,.035],[0,.05]],0xf4e6c8,0,22);M.lathe(0,-.02,0,[[.0,0],[.3,0],[.3,.03]],0x5a3320,3,18);for(let i=0;i<3;i++){const h=i*tau/3+.5;M.cyl(.27*sin(h),-.06,.27*cos(h),.035,.045,.14,0x6a3d24,3,7)}const g=cacher(group(world));M.build(g);objets.tambour=g
   objets.mailloches=[0,1].map(()=>{const N9=new Mason();N9.cyl(0,0,-.17,.017,.021,.44,0xc99a5c,3,7,{rx:PI/2});N9.ball(0,0,-.41,.072,.072,.085,0xf3e4c4,0,10);const q=cacher(new T.Group());N9.build(q);world.add(q);return q})},
  banniere(){const M=new Mason();M.cyl(0,1.64,0,.028,.036,3.3,0x8a5a34,3,9);M.lathe(0,3.28,0,[[.05,-.03],[.062,.02],[.03,.07],[.055,.12],[0,.3]],0xf0b848,4,9);M.cyl(0,3.08,-.02,.02,.02,1.22,0x8a5a34,3,7,{rz:PI/2});for(const f of [-1,1])M.ball(f*.63,3.08,-.02,.045,.045,.045,0xf0b848,4,8);M.lathe(0,0,0,[[0,-.22],[.04,-.02],[.045,.1]],0x5a5866,0,7);const g=cacher(group(world));M.build(g);objets.mat=g;objets.drapeau=etoffe(12,14,256,384)},
  manteau(){objets.manteau=etoffe(26,16,512,320)},
  socle(){const M=new Mason();M.lathe(0,0,0,[[.98,0],[1.0,.07],[.86,.12],[.8,.3],[.9,.36],[.92,.43],[0,.43]],0xcbbf9f,2,16);M.lathe(0,.2,0,[[.832,-.05],[.85,0],[.832,.05]],0xb3a582,2,16);const g=cacher(group(world));M.build(g);objets.socle=g
   const f=new T.IcosahedronGeometry(.1,0),q=f.attributes.position;for(let i=0;i<q.count;i++){const s=1+.5*sin(q.getX(i)*61+q.getY(i)*47+q.getZ(i)*83);q.setXYZ(i,q.getX(i)*s,q.getY(i)*s*.72,q.getZ(i)*s*.9)}f.computeVertexNormals()
   const m=new T.InstancedMesh(f,new T.MeshLambertMaterial({color:0xcdc2a6,flatShading:true}),64);m.frustumCulled=false;m.castShadow=true;m.count=0;world.add(cacher(m));objets.eclats=m},
  // Un corbeau rond comme un jouet : corps tourné, bec, deux yeux clairs, ailes à cinq doigts, queue en éventail.
  corbeaux(){
   const P9=[],N9=[],K9=[],I=[],A9=[],noir=[.020,.022,.036],encre=[.010,.011,.020],corne=[.36,.26,.12],clair9=[1,.80,.36],pt=(x,y,z,n=[0,1,0],c=noir,e=0)=>{const l=hypot(...n)||1;P9.push(x,y,z);N9.push(n[0]/l,n[1]/l,n[2]/l);K9.push(...c);A9.push(e);return P9.length/3-1},tri=(...k)=>I.push(...k)
   const tour9=(L,c)=>{let was=null;for(const [z,r,y=0] of L){const now=[];for(let k=0;k<=9;k++){const h=k*tau/9;now.push(pt(sin(h)*r,y+cos(h)*r*.92,z,[sin(h),cos(h),z<-.18?-.8:z>.1?.5:-.1],typeof c==='function'?c(z,h):c))}if(was)for(let k=0;k<9;k++)tri(was[k],now[k],was[k+1],was[k+1],now[k],now[k+1]);was=now}}
   tour9([[-.238,.036,.034],[-.215,.066,.036],[-.17,.090,.034],[-.12,.086,.022],[-.06,.090,.002],[.01,.106,-.014],[.08,.090,-.008],[.135,.052,.004],[.165,.020,.010]],(z,h)=>cos(h)<-.2?encre:noir);tour9([[-.345,.002,.010],[-.29,.020,.024],[-.225,.036,.032]],corne)
   for(const f of [-1,1]){const c0=pt(f*.080,.060,-.196,[f,.3,-.7],clair9);let was=null;for(let k=0;k<=7;k++){const h=k*tau/7,q=pt(f*(.074-.010*cos(h)),.060+.027*cos(h),-.194-.027*sin(h)+.004,[f,.3,-.7],clair9);if(was!==null)f>0?tri(c0,was,q):tri(c0,q,was);was=q}}
   {const q0=pt(0,.024,.12),L=[-.105,-.054,0,.054,.105].map((x,k)=>pt(x,.012,.335-.03*abs(k-2)));for(let k=0;k<4;k++)tri(q0,L[k],L[k+1]);const b0=pt(0,.012,.12,[0,-1,0],encre),M9=[-.105,-.054,0,.054,.105].map((x,k)=>pt(x,.002,.335-.03*abs(k-2),[0,-1,0],encre));for(let k=0;k<4;k++)tri(b0,M9[k+1],M9[k])}
   for(const f of [-1,1])for(const [dessus,c] of [[1,noir],[0,encre]]){
    const n=[0,dessus?1:-1,0],y=dessus?.030:.020,v=(x,z,e)=>pt(f*x,y,z,[f*.25*(e>1?1:.4),n[1],-.2],c,e),face=(a0,b0,c0)=>(f>0)===!!dessus?tri(a0,c0,b0):tri(a0,b0,c0)
    const a0=v(.045,-.10,1),b0=v(.045,.085,1),a1=v(.15,-.135,1),b1=v(.15,.105,1),a2=v(.26,-.13,1.4),b2=v(.26,.115,1.4),a3=v(.36,-.085,2),b3=v(.33,.10,2);for(const [p0,p1,p2,p3] of [[a0,a1,b0,b1],[a1,a2,b1,b2],[a2,a3,b2,b3]]){face(p0,p1,p2);face(p1,p3,p2)}
    // Les doigts : cinq plumes longues au bout de l'aile.
    for(let k=0;k<5;k++){const u=k/4,w=(k+1)/5,x0=mix(.36,.33,k/5),z0=mix(-.085,.10,k/5),x1=mix(.36,.33,w),z1=mix(-.085,.10,w),L=.205-.085*u,cap=.18+1.02*u,tx=(x0+x1)/2+L*cos(cap),tz=(z0+z1)/2+L*sin(cap)*.9,m0=v(x0,z0,2),m1=v(x1,z1,2),m2=v(tx,tz,2),m3=v((x0+x1)/2+L*.72*cos(cap)-.016*sin(cap),(z0+z1)/2+L*.72*sin(cap)+.018,2);face(m0,m2,m1);face(m2,m3,m1)}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K9,3));g.setAttribute('aile',new T.Float32BufferAttribute(A9,1));g.setIndex(I)
   const mat=new T.MeshPhongMaterial({vertexColors:true,specular:0x3f5590,shininess:26,side:T.DoubleSide}),vol=objets.vol={value:0};mat.customProgramCacheKey=()=>'corbeau9';mat.onBeforeCompile=s=>{s.uniforms.uVol=vol;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aile;uniform float uVol;').replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
    {float g=fract(sin(float(gl_InstanceID)*12.98)*43758.5),b=sin(uVol*(15.+5.*g)+g*40.),x=abs(position.x);if(aile>.5){transformed.y+=x*b*1.05+(aile>1.5?(x-.25)*sin(uVol*(15.+5.*g)+g*40.-1.)*1.2:0.);transformed.x*=1.-.22*abs(b);}transformed.y-=.03*b;}
    #endif`)}
   const m=new T.InstancedMesh(g,mat,46);m.frustumCulled=false;m.castShadow=true;m.count=0;world.add(cacher(m));objets.corbeaux=m},
  eclair(){const g=new T.BufferGeometry(),n=6*150;g.setAttribute('position',new T.BufferAttribute(new Float32Array(3*n),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(3*n),3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=6;world.add(cacher(m));objets.eclair=m}
 }
 if(riche)for(const k in naitre)if(k!=='corbeaux'||layered)coulisses.file.push(naitre[k])
 const pret=(...k)=>k.every(q=>objets[q])
 // ---- 1. La foule -------------------------------------------------------------------------------------------------
 L.foule={name:'Salut à la foule',price:60,note:'Un tour sur toi, les bras au ciel, et les gradins lancent des fleurs.',T:3.3,bref:1.1,
  film:film([0,{w:0}],[.34,{a:[-.74,1.04,-.12],b:[.7,1.06,-.14],l:[-.5,1.25],c:{rx:.12,tx:.2}}],[2.2,{}],[2.6,{a:[-.34,.3,-.42],b:[.88,.34,-.06],l:[-1.35,.5],c:{rx:-.32,tx:-.14,py:-.05,bas:.05},s:[-.02,.16,.04,-.2]}],[3,{}],[3.3,{w:0,c:{rx:0,tx:0,py:0,bas:0}}]),
  pas(p,S,X){p.h=S.h+tau*etape(.3,2.2,X);S.une('fleurs',.2,()=>{if(riche)fumees.fleurs?.(S.x,S.z,{n:70,duree:.9,rayon:2.1});cheer(1.3)});S.une('ola',.5,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});clameur(1.4)
   if(p.mise9&&X>.3&&X<2.3){const w=sin(X*11)*.13;p.mise9.a[0]-=w*.7;p.mise9.b[0]+=w*.7;p.mise9.a[1]+=abs(w)*.4;p.mise9.b[1]+=abs(w)*.4}},
  vue:(p,S,X,u)=>({phi:mix(-1.1,-.3,ease(u)),D:mix(5.6,4.6,ease(u)),y:mix(.5,1.5,ease(u)),f:41})}
 // ---- 2. Le tambour -----------------------------------------------------------------------------------------------
 const temps=[.5,.92,1.34,1.55,1.76,2.32]
 L.tambour={name:'Tambour de guerre',price:90,note:'Six coups. Au dernier, toute l’arène tape du pied.',T:3.4,bref:.85,
  debut(p,S){p.armed=false;const o=objets.tambour;if(!o)return;const [x,z]=devant(S,0,.86);o.position.set(x,level(x,z)+.1,z);o.visible=true;S.o=[x,z];objets.mailloches.forEach((m,i)=>{m.visible=true;p.hands[i].hand.add(m)})},
  film:film([0,{a:[-.2,.62,-.62],b:[.2,.62,-.62],c:{rx:-.05}}],[2.7,{}],[2.95,{a:[-.62,1.0,-.2],b:[.5,1.04,-.26],l:[0,1.4],c:{rx:.16,tx:.16}}],[3.4,{}]),
  pas(p,S,X,d){let q=[0,0];temps.forEach((k,i)=>{const v=choc(X,k)*(abs(X-k)<.24?1:0);if(i===5)q=q.map(o=>max(o,v));else q[i%2]=max(q[i%2],v)
    S.une('coup'+i,k,()=>{boum(i===5?66:88+(i%2)*10,i===5?.55:.36,i===5?.8:.42);secousse(i===5?1.3:.6);clameur(i===5?1.5:.9);if(S.o){onde(S.o[0],S.o[1],i===5?3.2:1.5,.7);poussiere(S.o[0],S.o[1],{n:i===5?16:6,v:i===5?3:1.6,taille:.3,haut:.4,rayon:.4})}if(i===5)cheer(1.5)})})
   const me=p.mise9;if(me&&X<2.62){me.a[1]-=.36*q[0];me.b[1]-=.36*q[1];me.py=-.04*max(...q);me.rx=-.06-.1*max(...q);me.ry=.1*(q[0]-q[1]);me.tx=.1-.12*max(...q)}objets.mailloches?.forEach((m,i)=>m.rotation.set(mix(.75,-.42,q[i]),i?.12:-.12,0))
   S.une('arme',2.72,()=>{p.armed=S.arme;objets.mailloches?.forEach(cacher);tone(1320,1290,.6,'sine',.05)});S.n=temps.filter(k=>X>=k).length},
  vue:(p,S,X)=>{const n=S.n||0,k=n?choc(X,temps[n-1],.01,.3):0;return {phi:[-.62,-.5,-.66,-.42,-.56,-.34,-.4][n],D:5.4-.16*n-.16*k,y:.62+.06*n,vise:1.26,f:39}},
  fin(p){if(objets.tambour)cacher(objets.tambour);objets.mailloches?.forEach(m=>{cacher(m);world.add(m)})}}
 // ---- 3. Le géant ---------------------------------------------------------------------------------------------------
 const appuis=[.5,1.06,1.62,2.18]
 L.geant={name:'Pas de géant',price:120,note:'Vu du sable, chaque pas fait trembler la lice.',T:3.1,bref:1.02,
  debut(p,S){S.la=0;S.allee=0;const n=appuis.filter(k=>S.t0<k-.2).length,[x,z]=devant(S,0,-.86*n);S.n=n;P.poser(p,x,z,S.h)},
  film:film([0,{a:[-.74,.02,-.12],b:[.76,.0,-.1],l:[-1.1,-.42],c:{rx:-.03}}],[2.2,{}],[2.62,{a:[-.86,.52,.06],b:[.88,.52,.04],l:[-.9,.6],c:{rx:.2,tx:.24,py:.03}}],[3.1,{}]),
  pas(p,S,X,d){const L4=appuis.slice(4-S.n),u=L4.reduce((s,k)=>s+etape(k-.34,k,X),0)*.86,g=min(u-S.allee,.86*S.n-S.allee);if(g>0){move(p,S.h,g);S.allee+=g}
   L4.forEach((k,i)=>S.une('pas'+i,k,()=>{boum(58-3*i,.5,.62);secousse(.9+.15*i);onde(p.x,p.z,1.7+.3*i,.7);poussiere(p.x,p.z,{n:12,v:2.4,taille:.42,force:.55,haut:.5,rayon:.3});foley(420,90,.35,.3)}))
   const k=L4.findIndex(q=>X<q),v=L4.reduce((s,q)=>max(s,abs(X-q)<.3?choc(X,q,.2,.28):0),0),me=p.mise9;if(me){me.py-=.06*v;me.rz=(k%2?1:-1)*.09*(X<2.2?1:0)*(1-v);me.bas=.05*v}S.une('cri',2.4,()=>{tone(120,74,.55,'sawtooth',.05);tone(92,60,.6,'triangle',.16);cheer(1.3);clameur(1.4)})},
  // L'œil au ras du sable, du côté libre ; le géant se tient au tiers de l'image, l'écriteau a l'autre part.
  vue(p,S,X){const k=S.bleu?1:-1,[x,z]=devant(S,.72*k,2.75),y=level(x,z)+.2,dx=p.x-x,dz=p.z-z,haut=clamp((1.2-camera.aspect)/.75),c=-k*(1-haut)*.36*.577*min(camera.aspect,1.75);return {oeil:[x,y,z],but:[p.x-dz*c,p.floor+mix(1.05,1.62,etape(1,2.6,X)),p.z+dx*c],f:60}}}
 // ---- 4. Les pétales ------------------------------------------------------------------------------------------------
 L.petales={name:'Pluie de pétales',price:130,note:'Un tourbillon de pétales, aux couleurs de ta cape.',T:3.1,bref:1,
  film:film([0,{w:0}],[.6,{a:[-.42,.5,-.62],b:[.66,-.08,-.06],l:[-1.0,-.75],c:{ry:.12,tx:-.12,ty:.2}}],[1.75,{}],[2.1,{v:1,a:[-.74,.98,-.18],b:[.68,1.02,-.2],l:[-.15,1.38],c:{ry:0,rx:.16,tx:.2,ty:0}}],[2.75,{}],[3.1,{w:0,c:{rx:0,tx:0}}]),
  debut(p,S){const c=capeDe(p);S.teintes=[c.main,c.second??c.main,0xfff4f2,0xf6b9c8,c.hem??0xffd98a]},
  pas(p,S,X,d){p.h=S.h+.5*sin(PI*clamp(X/2));S.reste=(S.reste||0)+d*64;const y=S.sol;if(X<1.95)while(S.reste>1){S.reste--;grains.jette(2,S.x,y+alea(.05,.5),S.z,alea(.5,1.0),alea(.65,1.35),alea(2.3,3.7),alea(.05,.088),1.75,S.teintes[floor(alea(5))],{angle:alea(tau),plus:alea(1.3,2.5)})}
   [784,988,1175,1568].forEach((f,i)=>S.une('note'+i,.2+.17*i,()=>tone(f,f*.998,.7,'sine',.045)));S.une('gerbe',2.0,()=>{for(let i=0;i<64;i++){const h=alea(tau),v=alea(1.6,4.6);grains.jette(5,S.x,y+alea(.6,2),S.z,sin(h)*v,alea(.4,3.2),cos(h)*v,alea(.05,.09),alea(1.1,2),S.teintes[i%5])}foley(2600,900,.5,.16);tone(1175,1760,.4,'sine',.06);cheer(1.1)});clameur(1.1)},
  vue:(p,S,X,u)=>({phi:mix(-.95,-.3,ease(u)),D:mix(5.2,4.5,ease(u)),y:mix(.9,1.25,u),f:39})}
 // ---- 5. La bannière --------------------------------------------------------------------------------------------------
 L.banniere={name:'Porte-bannière',price:150,note:'Tu plantes ta bannière dans le sable : tes couleurs, ton emblème.',T:3.3,bref:1.05,
  debut(p,S){S.cote=S.bleu?1:-1;p.armed=false;if(!objets.mat)return;peindre(objets.drapeau,p,{fanion:true});const [x,z]=devant(S,S.cote*1.02,.1);S.o=[x,z];objets.mat.visible=objets.drapeau.m.visible=true;objets.mat.rotation.y=S.h},
  film:film([0,{a:[-.54,.1,-.3],b:[.54,.1,-.3]}],[1.6,{}],[1.95,{v:1,a:[-.6,.1,-.3],b:[.24,.9,-.46],l:[.16,1.42],c:{rx:.12,tx:.14}}],[2.75,{}],[3.3,{w:0,c:{rx:0,tx:0}}]),
  pas(p,S,X,d){
   const k=S.cote,leve=.62*ease(X/.4)*(1-ease((X-.52)/.12)),me=p.mise9,m=objets.mat;if(me&&X<1.75){const y=.72+leve*.8,q=k>0?'b':'a';me[q]=[k*.86,y,-.26];if(X<.75)me[k>0?'a':'b']=[k*.62,y-.42,-.36];me.rx=-.1*choc(X,.62,.14,.3);me.bas=.12*choc(X,.62,.14,.3)*(X<1.2?1:0);me.ry=-k*.16}
   S.une('plante',.64,()=>{boum(80,.42,.5);secousse(.9);if(S.o){onde(S.o[0],S.o[1],1.9,.7);poussiere(S.o[0],S.o[1],{n:16,v:2.2,taille:.36,haut:.8})}cheer(1.1)});S.une('claque',.92,()=>{foley(900,240,.34,.3);foley(500,160,.5,.2)});S.une('arme',1.7,()=>{p.armed=S.arme;tone(1320,1290,.6,'sine',.05)});clameur(X>.6?1.3:.6)
   if(!m||!S.o)return;const y0=level(...S.o)+leve+(X<.64?.12:0);m.position.set(S.o[0],y0,S.o[1]);const chute=etape(.72,1.3,X),cx=cos(S.h),sx=sin(S.h);objets.drapeau.pose((u,v)=>{const x=(u-.5)*1.14,w=v*chute,o=((.045+.11*v)*(1+sin(X*5.2-v*3.6+u*2.2))+.08*v*(1+sin(X*3.1)))*chute,y=y0+3.04-1.72*w-.02*sin(u*PI*4)*(1-chute),f=-.075-o-.035*(1-chute)*(1+cos(v*40));return [S.o[0]+x*cx-f*-sx,y,S.o[1]-x*sx+f*cx]})},
  vue:(p,S,X,u)=>({phi:mix(-.5,-.24,ease(u)),D:mix(5.9,5.3,ease(u)),y:mix(.5,.9,u),vise:1.5,cote:(S.bleu?-1:1)*.66,f:43}),
  fin(){if(objets.mat){cacher(objets.mat);cacher(objets.drapeau.m)}}}
 // ---- 6. Le manteau jeté -------------------------------------------------------------------------------------------------
 // Sous le manteau, une silhouette. Il s'ouvre d'un coup, passe devant l'œil, et te voilà.
 const profil=v=>v<.07?.03+4.4*v:v<.2?.34+.5*(v-.07):v<.3?.405-.4*(v-.2):v<.46?.365+2.1*(v-.3)*(1-.35*(v-.3)/.16):.62+.4*(v-.46)
 L.cape={name:'Le manteau jeté',price:180,note:'Une silhouette sous un grand manteau. Puis le manteau s’envole.',T:3,bref:.55,
  debut(p,S){if(!objets.manteau)return;peindre(objets.manteau,p,{taille:.62,haut:.66});objets.manteau.m.visible=true;S.cache=1},
  film:film([0,{a:[-.62,.08,-.14],b:[.6,.2,-.04],l:[0,1.62],c:{rx:-.1,tx:-.2}}],[1.02,{}],[1.32,{v:1,a:[-.78,.92,-.14],b:[.82,1.0,-.06],l:[-.5,1.2],c:{rx:.18,tx:.18}}],[1.95,{}],[2.35,{a:[-.6,.12,-.3],b:[.6,.2,-.4],l:[-.6,.3],c:{rx:0,tx:0}}],[3,{w:0}]),
  pas(p,S,X,d){
   S.une('leve',.72,()=>foley(700,1700,.24,.3));S.une('parait',.84,()=>{S.cache=0;p.cape.reset?.()});S.une('vole',.95,()=>{foley(1500,260,.5,.34);cheer(1.2);secousse(.4)});clameur(X>.8?1.35:.35);if(riche)p.root.visible=!S.cache||!objets.manteau;p.shadow.visible=true
   const o=objets.manteau;if(!o)return;o.m.visible=X<1.75;if(X>=1.75)return
   // k ouvre le tissu, m l'emporte vers l'œil et au-dessus de lui.
   const k=ease((X-.72)/.2),m=clamp((X-.8)/.86),M2=m*m*(1.7-.7*m),cx=cos(S.h),sx=sin(S.h),px=1.95*M2,py=1.35+2.5*sin(PI*.62*M2)*M2,pz=-4.7*M2,souffle=1+.018*sin(X*7)
   o.pose((u,v)=>{const w=(u*2-1),h=w*PI,r=profil(v)*souffle*(1+.055*v*cos(h*8+v*3)),x0=sin(h)*r,y0=2.5-2.47*v,z0=-cos(h)*r*(v<.2?1.02:.95)-.02,n=sin(X*13+v*5+w*3),x1=px+w*1.5+.14*n*v,y1=py+(.5-v)*2.3+.16*sin(X*11+w*4),z1=pz-1.15+.22*sin(X*9-v*4+w*2.4)-.3*(1-w*w)*(1-m),x=mix(x0,x1,k),y=max(S.sol+.02-S.sol,mix(y0,y1,k)),z=mix(z0,z1,k);return [S.x+x*cx+z*sx,S.sol+y,S.z-x*sx+z*cx]})},
  vue:(p,S,X,u)=>({phi:mix(-.5,-.38,ease(u)),D:mix(5.2,4.7,ease((X-.7)/1.4)),y:mix(.7,1.05,u)}),
  fin(p){if(objets.manteau)cacher(objets.manteau.m);p.root.visible=true}}
 // ---- 7. Avec ta bête -------------------------------------------------------------------------------------------------------
 L.compagnon={name:'À deux',price:200,note:'Ton compagnon bondit par-dessus le sable et te rejoint.',T:3.4,bref:.5,
  debut(p,S){p.armed=false;const q=p===a?pals.get(a):null;S.q=q&&q.kind!=='seul'?q:null;if(S.q)S.q.joy=0},
  film:film([0,{w:0}],[.9,{w:0,c:{ty:0}}],[1.3,{a:[-.6,.05,-.2],b:[.5,-.1,-.42],c:{bas:.26,rx:-.24,ry:-.2,tx:-.02,ty:-.3},s:[-.04,-.26,.06,.3]}],[2.15,{}],[2.6,{a:[-.62,.14,-.3],b:[.46,1.0,-.28],l:[.02,1.36],c:{bas:0,rx:.1,ry:0,tx:.12,ty:0},s:[0,0,0,0]}],[3.4,{}]),
  pas(p,S,X,d){
   S.une('arme',2.3,()=>{p.armed=S.arme;tone(1320,1290,.6,'sine',.05)});clameur(X>1?1.3:.6);const me=p.mise9;if(me&&X>1.3&&X<2.2)me.b[1]+=.04*sin(X*15);const q=S.q;if(!q){S.une('siffle',.3,()=>tone(1400,2100,.22,'sine',.06));return}
   const vole=flyers.includes(q.kind),B=q.bete,cote=S.bleu?-1:1;if(me&&cote<0&&X<2.3){const k=me.a;me.a=[-me.b[0],me.b[1],me.b[2]];me.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])me[j]*=-1;if(me.s)me.s=[me.s[2]*-1,me.s[3],me.s[0]*-1,me.s[1]]}let s,f,y=0;if(X<1.22){const u=clamp((X-.12)/.72),k=ease((X-.62)/.6);s=mix(-cote*3.3,-cote*1.15,u);f=mix(1.7,1.2,u);s=mix(s,cote*.98,k);f=mix(f,.62,k);y=k>0&&k<1?1.05*sin(PI*k):0}else{s=cote*.98;f=.62}
   if(vole){const w=1-ease((X-.2)/1.1);s=cote*mix(.98,2.6*cos(X*4),w);f=.62+2.0*sin(X*4)*w;y=1.7*w}
   const [x,z]=devant(S,s,f),x0=q.x,z0=q.z;q.x=x;q.z=z;q.y=level(x,z)+y;const v=hypot(x-x0,z-z0)/max(d,.001);q.h+=angleDiff(X<1.18?atan2(x0-x,z0-z):X<2.2?angle(q,p):S.h-cote*.2,q.h)*min(1,d*(X<1.18?14:6));S.une('saute',.64,()=>{foley(900,1500,.16,.12)});S.une('pose',1.22,()=>{poussiere(x,z,{n:9,v:1.5,taille:.24});q.joy=1.4;cheer(1.2);S.pattes=2})
   if(S.pattes&&B?.pieds){S.pattes--;B.vol=0;for(const f of B.pieds){f.x=null;f.u=null}} // elle retombe sur ses pattes, pas à la hauteur du bond
   if(B){const w=B.veut;w.vol=y>.12?1:0;w.assis=X>1.9&&X<9?1:0;w.couche=w.dodo=0;w.joie=X>1.2&&X<2.4?1:0;B.calme=B.sage=false;B.vise=X>2.3?oeillade9(B,...camera.position):oeillade9(B,p.x,p.floor+1.5,p.z)}
   q.g.visible=true;q.g.position.set(q.x,q.y+(X>1.25&&X<2.1&&!vole?.12*abs(sin(X*11)):0),q.z);q.g.rotation.set(0,q.h,0);q.gait.uGait.value.set((q.step=(q.step||0)+v*d*5),min(.7,v*.2),.4,0)},
  vue:(p,S,X,u)=>({phi:mix(-.42,-.3,ease(u)),D:mix(5.2,4.5,ease(u)),y:mix(.5,.85,u),vise:1.16,cote:(S.bleu?-1:1)*.5,f:41}),fin(){}}
 // ---- 8. La lame de feu --------------------------------------------------------------------------------------------------------
 L.flammes={name:'Lame de feu',price:240,note:'Ton arme s’embrase, de la garde à la pointe.',T:3.4,bref:.75,
  film:film([0,{w:0}],[.42,{a:[-.64,-.02,-.16],b:[.5,.5,-.56],l:[.12,1.3],c:{ry:-.12,tx:.02,ty:-.3}}],[1.24,{c:{tx:.16}}],[1.55,{a:[-.62,.16,-.2],b:[.42,1.04,-.24],l:[.05,1.4],c:{ry:0,rx:.14,tx:.2,ty:-.1}}],[2.05,{}],[2.3,{v:1,b:[.3,.2,-.86],l:[.2,-.3],c:{rx:-.3,ry:.24,bas:.12,tx:.12,ty:0},s:[0,.2,0,-.32]}],[2.75,{}],[3.4,{b:[.6,.3,-.44],l:[-.34,.62],c:{rx:0,ry:0,bas:0,tx:.04},s:[0,0,0,0]}]),
  pas(p,S,X,d){
   const front=etape(.5,1.2,X);if(!p.armed)return;p.flash=front>.02?.13+.04*sin(X*31)+(X>2.2&&X<2.4?.2:0):0
   S.une('siffle',.5,()=>{foley(3400,900,.7,.2);tone(300,900,.6,'sawtooth',.018)});S.une('gerbe',1.5,()=>{foley(600,200,.6,.36);cheer(1.2);for(let i=0;i<34;i++){const q=bout(p,alea(.3,1));grains.jette(1,q.x,q.y,q.z,alea(-1.3,1.3),alea(.6,2.8),alea(-1.3,1.3),alea(.018,.036),alea(.8,1.7),0xff8a2a)}});S.une('fend',2.12,()=>{foley(2600,300,.3,.4);foley(500,160,.5,.3);secousse(.5)});clameur(X>1.4?1.4:.8)
   S.reste=(S.reste||0)+d*(X>2.05&&X<2.45?330:250)*front;while(S.reste>1){S.reste--;S.s=alea(0,front);const q=bout(p,S.s),k=S.reste%5<1;if(k)grains.jette(1,q.x,q.y,q.z,alea(-.35,.35),alea(.5,1.5),alea(-.35,.35),alea(.014,.028),alea(.5,1.1),0xff9a3a);else grains.jette(0,q.x,q.y+.03,q.z,alea(-.1,.1),alea(.35,.95),alea(-.1,.1),alea(.11,.21),alea(.26,.5),0xffffff,{s:S.s})}
   grains.suivre?.((s,u,x0,y0,z0,poser)=>{const q=bout(p,s),k=.45*u;poser(mix(q.x,x0,k),mix(q.y+.03,y0,k),mix(q.z,z0,k))})
   S.lueur=(S.lueur||0)-d;if(front>.1&&S.lueur<0){S.lueur=.07;const q=bout(p,.55);grains.jette(4,q.x,q.y,q.z,0,0,0,.8,.2,0x4a1804)}},
  vue:(p,S,X,u)=>({phi:mix(-.3,-.62,ease(u)),D:X>2.1?5.0-.3*etape(2.1,2.3,X):mix(5.1,4.8,u),y:mix(.95,.7,ease(u)),vise:1.34,f:38}),fin(p){p.flash=0}}
 // ---- 9. Les corbeaux ------------------------------------------------------------------------------------------------------------
 const oiseau=new T.Object3D()
 L.corbeaux={name:'Vol de corbeaux',price:280,note:'Une nuée noire se pose, tournoie, et se défait sur toi.',T:3.2,bref:.45,
  debut(p,S){S.vols=[];S.nue=!!objets.corbeaux;for(let i=0;i<46;i++)S.vols.push({w:alea(tau),r:alea(.26,.74),y:alea(.1,2.45),v:alea(6.5,9.5)*(i%9?1:-1),d:alea(tau),e:alea(3.4,7.5),m:alea(1.4,5.4),k:alea(.0,.3)});if(objets.corbeaux){objets.corbeaux.visible=true;objets.corbeaux.count=46;objets.vol.value=0}},
  film:film([0,{a:[-.34,.3,-.5],b:[.34,.3,-.5],c:{bas:.24,rx:-.4,tx:-.3},s:[-.04,-.2,.06,.24]}],[1.0,{}],[1.55,{a:[-.86,.6,.1],b:[.86,.66,.06],l:[-.9,.9],c:{bas:0,rx:.16,tx:.12},s:[0,0,0,0]}],[2.3,{}],[3.2,{w:0,c:{rx:0,tx:0}}]),
  pas(p,S,X,d){
   if(riche&&S.nue)p.root.visible=X>.78;for(let i=0;i<7;i++)S.une('cri'+i,.1+i*.2+.05*(i%3),()=>{const f=alea(560,720);tone(f,f*.62,.15,'sawtooth',.035);foley(1700,700,.12,.1)});S.une('parait',.74,()=>{for(let i=0;i<16;i++)grains.jette(3,S.x+alea(-.5,.5),S.sol+alea(.3,2.3),S.z+alea(-.5,.5),alea(-.8,.8),alea(-.2,1),alea(-.8,.8),alea(.14,.24),alea(.5,.9),0x14151f);poussiere(S.x,S.z,{n:16,v:1.3,taille:.6,force:.75,haut:1.6,rayon:.5,vie:.8,teinte:[.05,.052,.075]})});S.une('defait',1.0,()=>{foley(2200,500,.6,.36);cheer(1.1);secousse(.5);for(let i=0;i<30;i++){const h=alea(tau),v=alea(.6,3);grains.jette(3,S.x,S.sol+alea(.6,2.2),S.z,sin(h)*v,alea(.2,2),cos(h)*v,alea(.07,.12),alea(1.6,2.8),0x20222f)}});clameur(X>1?1.2:.2);A.nuit=.32*(1-ease((X-.9)/.9))
   const m=objets.corbeaux;if(!m)return;objets.vol.value+=d;S.vols.forEach((o,i)=>{const e=1-ease((X-o.k)/.42),b=max(0,X-.98-o.k*.25);o.w+=o.v*d*(1-.75*clamp(b*2.2));const w=o.w,r=(o.r+.46*etape(.6,.8,X))*(1+3.4*e)+b*o.e*(1+b),x=S.x+sin(w)*r+sin(o.d)*b*o.e*.7,z=S.z+cos(w)*r+cos(o.d)*b*o.e*.7,y=S.sol+o.y+4.6*e*e+.12*sin(X*9+i)+b*o.m*(1+.5*b);const dx=x-(o.x??x),dy=y-(o.Y??y),dz=z-(o.z??z);o.x=x;o.Y=y;o.z=z
     oiseau.position.set(x,y,z);if(hypot(dx,dz)>1e-5)oiseau.rotation.set(clamp(atan2(dy,hypot(dx,dz)),-.9,.9),atan2(-dx,-dz),-.35*Math.sign(o.v)*(1-clamp(b)),'YXZ');oiseau.scale.setScalar(.72+.14*(i%5)/4);oiseau.updateMatrix();m.setMatrixAt(i,oiseau.matrix)});m.instanceMatrix.needsUpdate=true;m.visible=X<3.1},
  vue:(p,S,X,u)=>({phi:mix(-.7,-.38,ease(u)),D:mix(5.6,4.4,ease((X-.5)/2)),y:mix(.6,1,u),f:40}),
  fin(p){if(objets.corbeaux){objets.corbeaux.count=0;cacher(objets.corbeaux)}p.root.visible=true;A.nuit=0}}
 // ---- 10. Tombé du ciel ----------------------------------------------------------------------------------------------------------------
 const IMPACT=.82
 L.ciel={name:'Tombé du ciel',price:320,note:'Un point dans le ciel. Puis toi, et le sable tremble.',T:3.2,bref:.2,dit:.98,
  debut(p,S){p.floor=S.sol+16},
  film:film([0,{a:[-.86,.98,.12],b:[.74,1.1,.1],l:[.3,1.2],c:{rx:.06,tx:-.3}}],[IMPACT,{v:1,a:[-.66,.5,.24],b:[.36,-.2,-.5],l:[-.2,-.62],c:{bas:.34,rx:-.5,tx:-.1},s:[-.06,-.26,.08,.3]}],[1.4,{}],[2.0,{a:[-.56,.12,-.3],b:[.6,.1,-.36],l:[-.4,.3],c:{bas:0,rx:.04,tx:.1},s:[0,0,0,0]}],[2.4,{b:[.44,1.02,-.26],l:[.04,1.38],c:{rx:.12,tx:.14}}],[3.2,{}]),
  pas(p,S,X,d){const q=clamp(X/IMPACT);p.floor=X<IMPACT?S.sol+16*(1-q*q):S.sol;S.une('chute',.12,()=>foley(300,2400,.62,.2))
   S.une('choc',IMPACT,()=>{boum(48,.62,.9);boum(96,.4,.4);foley(260,60,.8,.6);secousse(1.7);onde(S.x,S.z,3.6,.9);onde(S.x,S.z,1.7,.8);poussiere(S.x,S.z,{n:30,v:4.6,taille:.62,force:.7,haut:1,rayon:.5,vie:1.4});if(riche)fumees.eclats?.(S.x,S.sol+.1,S.z,0,{n:20,v:3.4,ouvert:tau,taille:.08,teinte:fumees.teintes?.pierre,sol:.1});cheer(1.7);clameur(1.5);const m=cracks[0];if(m){m.visible=true;m.position.set(S.x,S.sol+.036,S.z);m.rotation.set(0,alea(6),0);m.scale.setScalar(1.5);m.material.opacity=.85}});if(X<IMPACT)tribunes.chut=1;else tribunes.chut=0},
  vue(p,S,X,u){const h=X<IMPACT?p.floor-S.sol:0;return {phi:mix(-.66,-.4,ease(u)),D:mix(5.6,4.7,etape(.9,2.6,X)),y:mix(.34,.9,etape(1,2.6,X)),f:mix(46,40,etape(.5,1.2,X)),haut:h*.97}},
  fin(){if(cracks[0])cracks[0].visible=false}}
 // ---- 11. L'orage --------------------------------------------------------------------------------------------------------------------------
 const FOUDRE=1.16
 function tracer(x,y,z,X,Y,Z){
  const g=objets.eclair.geometry,Q=g.attributes.position.array,K9=g.attributes.color.array,r=camera.getWorldDirection(V()),dx=-r.z,dz=r.x,L9=hypot(dx,dz)||1,ux=dx/L9,uz=dz/L9;let n=0;Q.fill(0)
  const brin=(a9,b9,k,large,ecart)=>{let p0=a9;for(let i=1;i<=k;i++){const u=i/k,e=i<k?ecart*(1-u*.6):0,q=[mix(a9[0],b9[0],u)+ux*alea(-e,e),mix(a9[1],b9[1],u)+alea(-e,e)*.4,mix(a9[2],b9[2],u)+uz*alea(-e,e)];for(const [w9,c9] of [[large*3.2,[.035,.07,.22]],[large*1.5,[.16,.3,.8]],[large*.62,[1.2,1.25,1.4]]]){const w=w9*(1-.35*u);if(n+18>Q.length)return;for(let j=0;j<18;j++)K9[n+j]=c9[j%3];Q.set([p0[0]-ux*w,p0[1],p0[2]-uz*w,q[0]-ux*w,q[1],q[2]-uz*w,p0[0]+ux*w,p0[1],p0[2]+uz*w,p0[0]+ux*w,p0[1],p0[2]+uz*w,q[0]-ux*w,q[1],q[2]-uz*w,q[0]+ux*w,q[1],q[2]+uz*w],n);n+=18}if(large>.05&&i>2&&i<k-1&&Math.random()<.5)brin(q,[q[0]+ux*alea(-3,3),q[1]-alea(1.2,3.4),q[2]+uz*alea(-3,3)],4,.036,.4);p0=q}}
  brin([x,y,z],[X,Y,Z],14,.1,.72);g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
 }
 L.foudre={name:'L’orage',price:380,note:'Le ciel se ferme. L’éclair choisit ton arme.',T:3.3,bref:.55,
  film:film([0,{w:0}],[.75,{a:[-.7,.3,.02],b:[.42,1.12,-.16],l:[.04,1.46],c:{rx:.18,tx:.3,bas:.04},s:[-.05,.1,.05,-.12]}],[1.75,{}],[2.05,{v:1,a:[-.74,.5,-.1],b:[.62,.3,-.5],l:[-.3,.34],c:{rx:-.14,tx:.06,bas:.12},s:[-.04,-.2,.04,.26]}],[2.8,{}],[3.3,{w:0,c:{rx:0,tx:0,bas:0},s:[0,0,0,0]}]),
  pas(p,S,X,d){
   const n=.86*etape(0,.7,X)*(1-etape(1.8,2.9,X)),e=max(X>FOUDRE&&X<FOUDRE+.09?1:0,X>FOUDRE+.16&&X<FOUDRE+.24?.7:0,X>FOUDRE+.34&&X<FOUDRE+.38?.45:0);A.nuit=n;A.jour=mix(1,.42,n)+1.5*e;S.une('gronde',.15,()=>{tone(58,44,1.1,'sawtooth',.05);foley(130,70,1.1,.34)})
   const q=p.armed?bout(p,1):V(S.x,S.sol+2.5,S.z),m=objets.eclair;if(m){m.visible=e>0;if(e>0){S.i=(S.i||0)-d;if(S.i<=0){S.i=.045;tracer(q.x+alea(-1.6,1.6),q.y+13,q.z+alea(-1.6,1.6),q.x,q.y,q.z)}m.material.opacity=.55+.45*e}}
   S.une('foudre',FOUDRE,()=>{foley(4200,300,.5,.7);boum(70,.6,1);foley(700,90,1.2,.5);secousse(1.4);cheer(1.6);clameur(1.5);if(riche)fumees.etincelles?.(q.x,q.y,q.z,0,{n:34,v:7,ouvert:tau,taille:.024});onde(S.x,S.z,2.6,.8);poussiere(S.x,S.z,{n:14,v:3,taille:.42})});if(X>FOUDRE&&X<2.7&&p.armed){S.reste=(S.reste||0)+d*58;while(S.reste>1){S.reste--;const o=bout(p,alea());grains.jette(alea()<.5?1:0,o.x,o.y,o.z,alea(-.7,.7),alea(-.3,.9),alea(-.7,.7),alea(.02,.06),alea(.1,.26),0x5aa0ff)}S.l=(S.l||0)-d;if(S.l<0){S.l=.08;const o=bout(p,.6);grains.jette(4,o.x,o.y,o.z,0,0,0,.9,.16,0x1c4a9a)}}},
  vue:(p,S,X,u)=>({phi:mix(-.46,-.3,ease(u)),D:mix(6.1,4.6,etape(1.3,2.7,X)),y:mix(.3,.85,etape(1.3,2.7,X)),vise:mix(2.3,1.36,etape(1.4,2.5,X)),f:mix(50,42,etape(1.3,2.7,X))}),
  fin(){if(objets.eclair)cacher(objets.eclair);A.nuit=0;A.jour=1}}
 // ---- 12. La statue --------------------------------------------------------------------------------------------------------------------------
 // De la pierre : la palette entière devient grise et mate, la cape aussi, et rien ne respire. Puis les yeux s'allument.
 const REVEIL=1.62,gris=[0xc6bca4,0xb0a68e,0xb9af97,0xc2b89f,0xbdb39b,0xaea48c];let marbre9=null
 L.statue={name:'La statue s’éveille',price:450,note:'Tout le monde a cru à une statue. Elle ouvre les yeux.',T:3.9,bref:1,
  debut(p,S){const u=p.cloak.userData;S.pal=u.palette.map(v=>v.clone());S.motif=u.motif.value;S.haut=.43;S.pierre=1;const c=new T.Color();u.palette.forEach((v,i)=>{c.setHex(gris[i%6]);v.set(c.r,c.g,c.b,.02)});u.motif.value=1;if(riche){marbre9??=new T.MeshLambertMaterial({color:0xbab097,side:T.DoubleSide});S.cape=p.cape.children.map(m=>[m,m.material]);p.sword?.traverse(m=>{if(m.isMesh)S.cape.push([m,m.material])});for(const [m] of S.cape)m.material=marbre9}if(p.eyes)p.eyes.visible=false
   if(objets.socle){objets.socle.visible=true;objets.socle.position.set(S.x,S.sol,S.z);objets.eclats.count=0}p.floor=S.sol+S.haut},
  film:film([0,{a:[-.62,.02,-.16],b:[.2,.42,-.56],l:[.02,-1.2],c:{rx:-.04,tx:-.16}}],[REVEIL,{}],[1.95,{v:1,a:[-.86,.62,.1],b:[.84,.7,.06],l:[-.8,.9],c:{rx:.22,tx:.24}}],[2.45,{}],[2.75,{a:[-.62,.3,-.2],b:[.6,.3,-.3],l:[-.5,.3],c:{bas:.22,rx:-.26,tx:.1}}],[3.1,{b:[.42,1.02,-.26],l:[.04,1.38],c:{bas:0,rx:.12,tx:.12}}],[3.9,{}]),
  pas(p,S,X,d){
   const m=objets.eclats;p.fige9=S.pierre&&S.n>2;S.n=(S.n||0)+1;if(p.eyes&&X<REVEIL-.42)p.eyes.visible=false;clameur(X>REVEIL?1.4:.15)
   const jaillir=(n,v)=>{if(!m)return;m.visible=true;S.e??=[];for(let i=0;i<n;i++){const h=alea(tau),y=alea(.3,2.3),r=.34;if(S.e.length<64)S.e.push({x:S.x+sin(h)*r,y:S.sol+S.haut+y,z:S.z+cos(h)*r,u:sin(h)*alea(.4,1)*v,v:alea(-.2,1)*v*.8,w:cos(h)*alea(.4,1)*v,s:alea(.45,1.5),a:alea(6),b:alea(-9,9)})}}
   S.une('yeux',REVEIL-.42,()=>{if(p.eyes)p.eyes.visible=true;tone(196,392,.4,'sine',.08);tone(587,1175,.4,'sine',.03)});for(const [i,x] of [[0,.75],[1,1.12],[2,1.4]])S.une('fele'+i,x,()=>{foley(1500,300,.14,.3);foley(420,120,.2,.2);jaillir(3+i,1.1);poussiere(S.x,S.z,{n:4,v:.8,taille:.2,haut:.2,teinte:fumees.teintes?.pierre});secousse(.25)})
   S.une('eveil',REVEIL,()=>{S.pierre=0;p.fige9=null;L.statue.rendre(p,S);jaillir(50,4.6);boum(72,.5,.7);foley(900,120,.6,.6);foley(3000,600,.3,.3);secousse(1.2);cheer(1.6);if(riche)fumees.poussiere?.(S.x,S.sol+1.2,S.z,{n:26,v:3,taille:.5,force:.6,haut:.6,rayon:.4,teinte:fumees.teintes?.pierre,sol:1.2})})
   const u=clamp((X-2.42)/.34);p.floor=S.sol+S.haut*(1-ease(u))+.26*sin(PI*u);S.une('saute',2.76,()=>{boum(84,.34,.4);poussiere(p.x,p.z,{n:12,v:2,taille:.36});secousse(.6)});if(X>2.42&&!S.la){const k=clamp((X-2.42)/.34)-clamp((X-d-2.42)/.34);if(k>0)move(p,S.h,1.02*k);if(X>2.8)S.la=1}
   if(m&&S.e){S.e.forEach((o,i)=>{o.v-=11*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;const g=level(o.x,o.z)+.045*o.s;if(o.y<g){o.y=g;o.v*=-.3;o.u*=.6;o.w*=.6;o.b*=.5}o.a+=o.b*d;oiseau.position.set(o.x,o.y,o.z);oiseau.rotation.set(o.a,o.a*.7,o.a*.4,'XYZ');oiseau.scale.setScalar(o.s);oiseau.updateMatrix();m.setMatrixAt(i,oiseau.matrix)});m.count=S.e.length;m.instanceMatrix.needsUpdate=true}},
  rendre(p,S){if(!S.pal)return;const u=p.cloak.userData;u.palette.forEach((v,i)=>v.copy(S.pal[i]));u.motif.value=S.motif;S.pal=null;if(S.cape)for(const [m,q] of S.cape)m.material=q;S.cape=null},
  vue:(p,S,X,u)=>({phi:X<REVEIL?mix(-.8,-.62,X/REVEIL):mix(-.62,-.36,etape(REVEIL,3,X)),D:X<REVEIL?mix(5.6,4.9,ease(X/REVEIL)):mix(5.4,5.7,etape(REVEIL,3,X)),y:X<REVEIL?mix(1.1,.8,X/REVEIL):mix(.6,.95,etape(REVEIL,3,X)),vise:mix(1.66,1.36,etape(2.4,2.9,X)),f:39}),
  fin(p,S){p.fige9=null;L.statue.rendre(p,S);if(p.eyes)p.eyes.visible=true;if(objets.socle){cacher(objets.socle);cacher(objets.eclats)}}}
 A.objets=objets;A.pret=pret
}
//@@ orages.js
'use strict'
// Les orages. Trois entrées refaites comme des bandes-annonces de trois secondes : l'orage, la lame de feu, tombé du ciel. Une attente, une montée,
// un point d'orgue, une image que l'on garde. Sans carte graphique, celles de pompes.js restent. Tout naît en coulisse et dort caché entre deux entrées ;
// la lumière, le ciel et l'œil sont empruntés le temps d'une image, puis rendus. Jamais plus de trois éclats par seconde, à peine un seul pour qui préfère le calme.
//   orages.feu : ce que demande l'entrée en cours (lumière, ciel, lampes, roulis), lu par apparat.peindre.   orages.temps : l'heure des grains, qui sait ralentir.
const orages={temps:0,rythme:1,pret:0}
if(!R.software){
 const {ceil}=Math,O=orages,A=apparat,P=presente,L=entrees9,{film,piste,tenir,etape,alea,secousse:secoue0,boum,clameur,devant,poussiere,onde,bout,grains}=A.outils
 const doux=gentle,secousse=v=>{if(!doux)secoue0(v)},voile={value:null},uT={value:0},naitre=f=>coulisses.file.push(f),cacher=m=>{m.visible=false;m.frustumCulled=false;m.userData.orage=1;world.add(m);return m}
 naitre(()=>{voile.value=ciel.commun.uVoile.value})
 // Ce qui se calcule longuement (la carte des fêlures, les sons) attend le menu et avance par petits pas : le chargement n'en sait rien.
 const longs=[],suite9=function*(){for(const f of longs.splice(0))yield* f()};O.finir=()=>{for(const _ of suite9());}
 listeners.push(n=>{if(n==='ready'&&longs.length)etaler(suite9(),'orages')})
 const lin=c=>{const k=new T.Color(c);return V(k.r,k.g,k.b)},lisse=(a0,a1,x)=>clamp((x-a0)/(a1-a0)),pulse=(x,x0,m,d)=>x<x0-1e-6?0:x<x0+m?(x-x0)/m:Math.exp(-(x-x0-m)/d)
 const w9=V(),PREMUL={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false}
 // ---- La lumière d'une entrée ---------------------------------------------------------------------------------------
 // F : hemi, soleil, froid (parts des trois lumières), teinte (part des couleurs ci-après) ; de, froidDe : d'où elles viennent ; expo ; reflet ; ciel : part du ciel repeint ; roulis.
 // lampes : au plus deux, [x,y,z,couleur,force,portée]. Tout est remis en place dès que l'image est peinte.
 const teinte9=new T.Color(),lieu9=V(),garde9=[]
 const prend=(c,hex,k)=>{if(!c||!(k>.002))return;garde9.push([c,c.r,c.g,c.b]);c.lerp(teinte9.setHex(hex),k)}
 const CIEL9={zenith:0x141a2c,milieu:0x28324a,bas:0x4a5570,halo:0x39435e}
 const peindre0=A.peindre
 A.peindre=(jour=1,libre=1)=>{
  const S=A.en,F=S&&libre?S.feu9:null;if(!F){peindre0(jour,libre);return}
  S.image9?.(S.d9||0);S.d9=0
  const p=S.p,sol=[hemi,sunMain,coolSun],int0=sol.map(l=>l?.intensity),expo=R.toneMappingExposure,refl=shine.value,pos=sol.slice(1).map(l=>l&&[l.position.x,l.position.y,l.position.z]),nuit=airs.uNight.value,L9=[];garde9.length=0
  hemi.intensity*=F.hemi??1;sunMain.intensity*=F.soleil??1;if(coolSun)coolSun.intensity*=F.froid??1
  const k=F.teinte||0;prend(hemi.color,F.cielC??0x8fa3d8,k);prend(hemi.groundColor,F.solC??0x4a4658,k);prend(sunMain.color,F.soleilC??0xcfe2ff,F.teinteS??k);if(coolSun)prend(coolSun.color,F.froidC??0x9fc4ff,k)
  const c=F.ciel||0,U=skyDome?.material?.uniforms;if(c&&U)for(const q in CIEL9)prend(U[q]?.value,F.palette?.[q]??CIEL9[q],c);prend(ciel.commun.uBrume.value,F.brume??0x4a5570,c);prend(ciel.commun.uFond.value,F.fond??0x323c58,c);prend(world.fog.color,F.brume??0x4a5570,c);if(F.nuit)airs.uNight.value=max(nuit,F.nuit)
  if(F.de)sunMain.position.set(...F.de).multiplyScalar(58/hypot(...F.de));if(F.froidDe&&coolSun)coolSun.position.set(...F.froidDe)
  if(F.expo)R.toneMappingExposure=expo*F.expo;if(F.reflet!==undefined)shine.value*=F.reflet
  const autre=fighters.find(q=>q!==p&&q.root.visible&&q.accents.lamp.visible)?.accents.lamp||world.children.find(o=>o.isPointLight),lampes=[p.accents.lamp,autre]
  ;(F.lampes||[]).slice(0,2).forEach((q,i)=>{const l=lampes[i];if(!l)return;L9.push([l,l.position.clone(),l.color.getHex(),l.intensity,l.distance]);lieu9.set(q[0],q[1],q[2]);if(l.parent&&l.parent!==world){l.parent.updateWorldMatrix(true,false);l.parent.worldToLocal(lieu9)}l.position.copy(lieu9);l.color.setHex(q[3]);l.intensity=q[4];l.distance=q[5]})
  if(F.roulis&&!doux)camera.rotateZ(F.roulis)
  try{peindre0(jour,libre)}finally{
   for(const [c,r,g,b] of garde9)c.setRGB(r,g,b,T.LinearSRGBColorSpace??undefined);sol.forEach((l,i)=>{if(l)l.intensity=int0[i]});sol.slice(1).forEach((l,i)=>{if(l&&pos[i])l.position.set(...pos[i])});R.toneMappingExposure=expo;shine.value=refl;airs.uNight.value=nuit
   for(const [l,q,h,f,d] of L9){l.position.copy(q);l.color.setHex(h);l.intensity=f;l.distance=d}
  }
  if(S.air9)air9.passer(S.air9)
 }
 // ---- L'air qui tremble : autour du feu, l'image finie est relue et décalée d'un souffle. Une copie d'un coin d'écran et un seul dessin ; rien si l'appareil peine ----------
 // L'écran du jeu n'a pas de transparence : la copie doit être au même format (RGB8), sinon elle est refusée et l'on ne relit que du noir. On l'essaie au chargement ; au moindre refus, pas d'effet.
 const air9=O.air={m:null,N:0,coin:new T.Vector2(),taille:new T.Vector2(),passes:0}
 naitre(()=>{const A9=air9;const gl=R.getContext?.();if(typeof R.copyFramebufferToTexture!=='function'||typeof R.getDrawingBufferSize!=='function'||!T.FramebufferTexture||!R.capabilities?.isWebGL2||typeof gl?.getError!=='function')return
  A9.scene=new T.Scene();A9.oeil=new T.OrthographicCamera(-1,1,1,-1,0,1)
  A9.m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,fog:false,toneMapped:false,uniforms:{uImage:{value:null},uVoile:voile,uT,uForce:{value:0},uPart:{value:1},uMetres:{value:1},uCadre:{value:new T.Vector4()}},vertexShader:'varying vec2 q;uniform vec4 uCadre;void main(){q=position.xy;gl_Position=vec4(uCadre.xy+position.xy*uCadre.zw,0.,1.);}',
   fragmentShader:'varying vec2 q;uniform sampler2D uImage,uVoile;uniform float uT,uForce,uPart,uMetres;void main(){float r=length(q);if(r>1.)discard;vec2 p=q*uMetres;vec4 n=texture2D(uVoile,p*vec2(.62,.36)-vec2(0.,uT*.52)),m=texture2D(uVoile,p*vec2(1.7,.95)+vec2(.3,-uT*1.05));vec2 e=vec2(n.r+.45*m.r,n.b+.45*m.b)-.725;gl_FragColor=vec4(texture2D(uImage,(q*.5+.5+e*(.030/uMetres)*smoothstep(1.,.3,r)*smoothstep(-1.,-.25,q.y)*uForce)*uPart).rgb,1.);}'}))
  A9.m.frustumCulled=false;A9.scene.add(A9.m);try{for(let i=0;i<9&&gl.getError();i++);A9.tailler(R.getDrawingBufferSize(A9.taille));if(!A9.N)return;R.copyFramebufferToTexture(A9.coin.set(0,0),A9.tex);if(gl.getError()){A9.m=null;return}R.compile(A9.scene,A9.oeil)}catch{A9.m=null}})
 // La copie : un carré de 768, 512 ou 256 points selon l'écran.
 air9.tailler=({x:W,y:H})=>{const A9=air9,c=min(W,H),N=c>=768?768:c>=512?512:c>=256?256:0;if(A9.N===N)return;A9.tex?.dispose();A9.tex=null;A9.N=N;if(!N)return;const t9=A9.tex=new T.FramebufferTexture(N,N);t9.internalFormat='RGB8';t9.minFilter=t9.magFilter=T.LinearFilter;A9.m.material.uniforms.uImage.value=t9}
 // x, y, z : le milieu de ce qui tremble ; r : son rayon, en mètres. La première place des cartes est rappelée avant la copie : si la nôtre y est déjà, la bibliothèque ne change pas de place et viserait la carte d'à côté.
 air9.passer=({x,y,z,r,force})=>{const A9=air9,m=A9.m;if(!m||doux||!(force>.02)||typeof pace==='object'&&pace.level>1)return
  const q=lieu9.set(x,y,z).applyMatrix4(camera.matrixWorldInverse),p=-q.z,{x:W,y:H}=R.getDrawingBufferSize(A9.taille);if(p<.8)return;A9.tailler(A9.taille);const N=A9.N;if(!N)return
  const u=m.material.uniforms,e=camera.projectionMatrix.elements,c=min(N,floor(r*e[5]/p*H)),x0=clamp(floor((e[0]*q.x/p*.5+.5)*W-c/2),0,W-c),y0=clamp(floor((e[5]*q.y/p*.5+.5)*H-c/2),0,H-c);if(c<48)return
  u.uPart.value=c/N;u.uForce.value=min(1,force);u.uMetres.value=r;u.uCadre.value.set((2*x0+c)/W-1,(2*y0+c)/H-1,c/W,c/H);const auto=R.autoClear;R.autoClear=false;try{R.state.activeTexture(33984);R.copyFramebufferToTexture(A9.coin.set(x0,y0),A9.tex);R.render(A9.scene,A9.oeil);A9.passes++}finally{R.autoClear=auto}}
 // La vue sait de quel côté se tient l'écriteau.
 {const vue0=A.vue;A.vue=(p,x,cote)=>{if(A.en)A.en.cote9=cote;return vue0(p,x,cote)}}
 // ---- La voûte : le ciel qui se bouche. Un plafond de nuages qui tourne, creusé en son milieu d'un puits de lumière ------------------------------
 // uBouche ferme, uOuvre rouvre par le milieu, uPlat : profondeur du puits, uEclair : deux lueurs dans la masse [x,z,étroitesse,force].
 const voute=O.voute={u:{uVoile:voile,uT,uAge:{value:0},uBouche:{value:0},uOuvre:{value:0},uCharge:{value:0},uTour:{value:.9},uPlat:{value:16},uAxe:{value:new T.Vector2()},uNoir:{value:lin(0x10141f)},uGris:{value:lin(0x39445f)},uClair:{value:lin(0x8f9dbd)},uLueur:{value:lin(0xbcd6ff)},uOr:{value:lin(0xffd9a0)},uEclair:{value:[new T.Vector4(),new T.Vector4()]}}}
 voute.sommet='varying vec3 vers;void main(){vers=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+vers,1.);}'
 voute.image=`varying vec3 vers;uniform sampler2D uVoile;uniform float uT,uAge,uBouche,uOuvre,uCharge,uTour,uPlat;uniform vec2 uAxe;uniform vec3 uNoir,uGris,uClair,uLueur,uOr;uniform vec4 uEclair[2];
  const float HC=27.;
  float fond(float r){return HC+uPlat*exp(-r*r*.013);}
  // uAge : depuis le début de l'entrée. Compté depuis l'ouverture du jeu, le tourbillon s'enroulerait à chaque fois davantage, jusqu'aux sillons d'un disque.
  vec3 nuee(vec2 q,float r){float th=uAge*uTour/(.42+.075*r)+2.05*log(1.+.20*r),c=cos(th),s=sin(th);vec2 p=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*vec2(1.,1.12);
   float a=texture2D(uVoile,p*.0105+vec2(.1,.3)).r;vec2 w=vec2(a-.5,texture2D(uVoile,p*.012+.6).r-.5);float b=texture2D(uVoile,p*.0285+vec2(.37,.11)+w*.16).r,e=texture2D(uVoile,p*.083+w*.30).r,h=texture2D(uVoile,p*.23+w*.5).g;return vec3(a*.46+b*.33+e*.21,e,h);}
  void main(){vec3 d=normalize(vers);if(d.y<.006)discard;float y0=cameraPosition.y,k=(HC-y0)/d.y;vec2 o=cameraPosition.xz-uAxe;
   if(uPlat>.1){float k1=(HC+uPlat-y0)/d.y,pas=(k1-k)/10.;for(int i=0;i<10;i++){if(y0+d.y*k>=fond(length(o+d.xz*k)))break;k+=pas;}float a=k-pas,b=k;for(int i=0;i<5;i++){float m=(a+b)*.5;if(y0+d.y*m>=fond(length(o+d.xz*m)))b=m;else a=m;}k=b;}
   vec2 q=o+d.xz*k;float r=length(q);vec2 z=q/max(r,.4);vec3 n=nuee(q,r),m=nuee(q-z*1.5+vec2(-z.y,z.x)*1.1,max(0.,r-1.5));
   float relief=clamp(.46+(n.x-m.x)*6.5+(n.z-.5)*.22,0.,1.),dense=smoothstep(.30,.68,n.x),puits=exp(-r*r*.024),haut=exp(-r*r*.0030);
   vec3 c=mix(uNoir,uGris,dense*.55+.45*relief);c=mix(c,uClair,relief*relief*smoothstep(.34,.64,n.x)*(.22+.62*haut));c*=mix(.62,1.,smoothstep(.36,.60,n.x));
   c+=uLueur*uCharge*(puits*(.35+1.5*n.x*n.x)+haut*.30*relief*relief);
   for(int i=0;i<2;i++){vec2 e=q-uEclair[i].xy;c+=uLueur*uEclair[i].w*exp(-dot(e,e)*uEclair[i].z)*(.12+1.7*relief*relief*n.x+.25*n.x);}
   c=mix(uGris*1.05+uLueur*(uEclair[0].w+uEclair[1].w)*.08,c,exp(-max(0.,k-34.)*.0085));
   float t0=mix(.84,-.06,uBouche),a=smoothstep(t0,t0+.20,n.x+.10*(n.y-.5));
   if(uOuvre>.001){float R0=uOuvre*24.,trou=smoothstep(R0,R0*.45,r+(n.x-.5)*22.+(n.z-.5)*3.);c+=uOr*min(1.,uOuvre*2.)*exp(-pow((r+(n.x-.5)*14.-R0*.9)/(2.5+R0*.30),2.))*(.18+1.5*relief*relief)*.8;a*=1.-trou*min(1.,uOuvre*4.);}
   if(a<.004)discard;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/170.;gl_FragColor=vec4(c,a);
   #include <colorspace_fragment>
  }`
 naitre(()=>{voute.m=cacher(new T.Mesh(new T.SphereGeometry(380,28,14,0,tau,0,PI*.52),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,fog:false,uniforms:voute.u,vertexShader:voute.sommet,fragmentShader:voute.image})));voute.m.renderOrder=-7})
 // ---- Les traits de foudre : un ruban qui regarde l'œil, cœur blanc, gaine bleue, halo -----------------------------------------------------------------
 const trait=O.trait={}
 trait.sommet=`attribute vec3 avant,apres;attribute vec4 tour;varying vec4 q;uniform float uDevant;
  void main(){vec4 a=modelViewMatrix*vec4(avant,1.),b=modelViewMatrix*vec4(position,1.),c=modelViewMatrix*vec4(apres,1.);vec2 pa=a.xy/max(.06,-a.z),pb=b.xy/max(.06,-b.z),pc=c.xy/max(.06,-c.z),u=pb-pa,v=pc-pb;
   u=length(u)>1e-5?normalize(u):normalize(v+1e-6);v=length(v)>1e-5?normalize(v):u;vec2 t=u+v;t=length(t)>.05?normalize(t):u;vec2 n=vec2(-t.y,t.x);float m=1./max(.5,dot(n,vec2(-u.y,u.x)));
   b.xy+=n*tour.x*tour.y*m;q=vec4(tour.x,tour.z,tour.w,tour.y);gl_Position=projectionMatrix*b;if(uDevant>0.){vec4 w=projectionMatrix*vec4(b.xy,min(b.z+uDevant,-.06),1.);gl_Position.z=w.z/w.w*gl_Position.w;}}`
 trait.image=`varying vec4 q;uniform sampler2D uVoile;uniform float uT,uForce,uFront,uFin;uniform vec3 uTeinte;
  void main(){if(q.y<uFront||q.y>uFin)discard;float k=q.y/max(q.w,.02),x=q.x+(texture2D(uVoile,vec2(k*.043+uT*2.3,q.w*3.+.21)).g-.5)*.62*(1.-q.x*q.x),d=abs(x),h=max(0.,1.-abs(q.x)),f=uForce*(q.z>2.?q.z-3.:q.z);if(q.z>2.){vec3 l=uTeinte*h*h*f;gl_FragColor=vec4(linearToOutputTexel(vec4(l,1.)).rgb*min(1.,h*3.),0.);return;}
   float coeur=smoothstep(.19,.05,d),gaine=exp(-d*d*30.),halo=h*h*h;vec3 c=vec3(1.)*coeur*min(1.6,f*1.4)+mix(uTeinte,vec3(.80,.90,1.),.45)*gaine*f*.70+uTeinte*halo*f*.50;if(max(c.r,c.b)<.0004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*min(1.,h*6.),0.);}`
 // Le tableau d'un ruban : chaque point est écrit deux fois, à gauche et à droite.
 const ruban9=(n,seg)=>{const g=new T.BufferGeometry(),B={};for(const [k,w] of [['position',3],['avant',3],['apres',3],['tour',4]]){B[k]=new T.BufferAttribute(new Float32Array(n*2*w),w);B[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,B[k])}g.setIndex(seg);return {g,B}}
 // Poser une ligne brisée à partir du point n0 : [x,y,z], largeur et force en chaque point, longueur parcourue.
 const poser9=(B,n0,Q,large,force,long0=0)=>{let l=long0;for(let i=0;i<Q.length;i++){const p=Q[i],a=Q[max(0,i-1)],b=Q[min(Q.length-1,i+1)],o=(n0+i)*2;if(i)l+=hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2]);for(const s of [0,1]){const k=(o+s)*3;B.position.array.set(p,k);B.avant.array.set(a,k);B.apres.array.set(b,k);B.tour.array.set([s*2-1,typeof large==='function'?large(i,l):large,typeof long0==='function'?long0(i):l,typeof force==='function'?force(i,l):force],(o+s)*4)}}return l}
 const matiereTrait=()=>new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:{uVoile:voile,uT,uForce:{value:1},uFront:{value:-1},uFin:{value:1e4},uDevant:{value:0},uTeinte:{value:lin(0x3d74ff)}},vertexShader:trait.sommet,fragmentShader:trait.image})
 // Une ligne que l'on brise de plus en plus fin.
 const briser=(Q,n,e,r)=>{for(let k=0;k<n;k++){const N9=[Q[0]];for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*e;N9.push([(a[0]+b[0])/2+r(-l,l),(a[1]+b[1])/2+r(-l,l)*.7,(a[2]+b[2])/2+r(-l,l)],b)}Q=N9}return Q}
 // Le grand éclair, dans le repère de qui l'appelle : la pointe de l'arme à l'origine, le ciel derrière et au-dessus. Trois tracés prêts d'avance.
 const PHI=-.5,AXE=25,HAUT=[0,29,25] // l'œil du tourbillon se tient derrière lui, juste dans l'axe de la vue : la foudre tombe droit
 const eclairs=O.eclairs={m:null,morceaux:[]}
 naitre(()=>{
  const lignes=[],I=[];let n=0
  for(let v=0;v<3;v++){
   const r=dice(4021+v*77),deb=I.length,ajoute=(Q,large,force,l0)=>{lignes.push([n,Q,large,force,l0]);for(let i=0;i<Q.length-1;i++){const a=(n+i)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}n+=Q.length}
   // Une courbe : elle part de l'œil, descend, et se redresse au-dessus de la pointe. L'écart grandit avec la distance, pour garder à l'image la même brisure.
   const courbe=u=>[0,2*u*(1-u)*20+u*u*HAUT[1],2*u*(1-u)*4+u*u*HAUT[2]],oeil=q=>6+q[2],K=15,nus=[];for(let i=0;i<=K;i++){const u=(i/K)**1.35,q=courbe(u),e=i&&i<K?.034*oeil(q)*(i<3?.55:1):0;nus.push([q[0]+r(-e,e)*1.25,q[1]+r(-e,e)*.7,q[2]+r(-e,e)*.5])}
   const tronc=briser(nus,2,.15,r),fin=q=>.020*oeil(q)
   ajoute(nus.filter((q,i)=>i%2===0||i===K),i=>.95+.5*i,3+(v===1?.34:.26),0);ajoute(tronc,i=>fin(tronc[i])*(v===1?1.35:1.1),1,0)
   const branche=(o,l0,dx,dy,lon,force,prof)=>{const Q=[o];let q=o,x=dx,y=dy;const M9=5;for(let k=1;k<=M9;k++){x=mix(x,dx*.55,.18)+r(-.42,.42);y=mix(y,-1,.16)+r(-.30,.30);const m=hypot(x,y)||1,s=lon/M9*r(.7,1.25);q=[q[0]+x/m*s,q[1]+y/m*s,q[2]+r(-.12,.12)*s];Q.push(q);if(prof&&k<M9&&r()<.62)branche(q,l0,x/m+r(-1.1,1.1),y/m-.2,lon*r(.28,.55),force*.62,prof-1)}const F9=briser(Q,2,.17,r),nn=F9.length;ajoute(F9,i=>fin(F9[i])*(.85-.55*i/nn),i=>force*(1-.88*(i/nn)**1.4),l0)}
   const nb=[10,3,6][v];for(let b=0;b<nb;b++){const i=5+floor((b+r(.1,.9))/nb*(tronc.length-9)),o=tronc[i],c=(b%2?1:-1)*(v===2?-1:1);branche(o,hypot(...o),c*r(.8,1.5),-r(.25,1.),oeil(o)*r(.16,.34),v===1?.5:.8,2)}
   eclairs.morceaux.push([deb,I.length-deb])
  }
  const {g,B}=ruban9(n,I);for(const [n0,Q,large,force,l0] of lignes)poser9(B,n0,Q,large,force,l0);eclairs.m=cacher(new T.Mesh(g,matiereTrait()));eclairs.m.renderOrder=6;eclairs.points=n
 })
 // Les arcs vifs : des lignes de toutes longueurs, à la suite dans un même tableau ; leurs deux bouts n'ont pas de largeur, si bien que d'une ligne à la suivante rien ne se voit.
 // Une ligne sait où passe chacun de ses points (lieu) : ceux de l'armure sont replacés juste avant l'image, ils tiennent à l'acier quand il bouge.
 const arcs=O.arcs={max:1100,K:9,m:null,B:null,n:0,L:[],X9:new Float32Array(400)}
 naitre(()=>{const I=[];for(let i=0;i<arcs.max-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}const r=ruban9(arcs.max,I);arcs.B=r.B;arcs.m=cacher(new T.Mesh(r.g,matiereTrait()));arcs.m.material.uniforms.uDevant.value=.13;arcs.m.renderOrder=6}) // uDevant : un arc posé sur l'acier passe devant lui ; derrière le corps, il reste caché
 arcs.vide=()=>{arcs.n=0;arcs.L.length=0;if(arcs.m)arcs.m.visible=false}
 arcs.ligne=(n,lieu,W,F)=>{if(arcs.m&&arcs.n+n+2<=arcs.max){arcs.L.push({n,lieu,W,F});arcs.n+=n+2}}
 arcs.montrer=()=>{
  const m=arcs.m,X9=arcs.X9;if(!m)return;m.visible=arcs.n>0;if(!m.visible)return;const P9=arcs.B.position.array,A9=arcs.B.avant.array,Z9=arcs.B.apres.array,T9=arcs.B.tour.array;let o=0
  for(const {n,lieu,W,F} of arcs.L){for(let i=0;i<n;i++){lieu(i,w9);X9[i*3]=w9.x;X9[i*3+1]=w9.y;X9[i*3+2]=w9.z}
   for(let i=-1,l=0;i<=n;i++,o++){const j=clamp(i,0,n-1)*3,a=clamp(i-1,0,n-1)*3,b=clamp(i+1,0,n-1)*3,nu=i<0||i===n;l+=hypot(X9[j]-X9[a],X9[j+1]-X9[a+1],X9[j+2]-X9[a+2])
    for(let c=0;c<2;c++){const q=(o*2+c)*3,k=(o*2+c)*4;for(let d=0;d<3;d++){P9[q+d]=X9[j+d];A9[q+d]=X9[a+d];Z9[q+d]=X9[b+d]}T9[k]=c*2-1;T9[k+1]=nu?0:W[i];T9[k+2]=l;T9[k+3]=nu?0:F[i]}}}
  m.geometry.setDrawRange(0,(o-1)*6);for(const k in arcs.B){const q=arcs.B[k];q.clearUpdateRanges?.();q.addUpdateRange?.(0,o*2*q.itemSize);q.needsUpdate=true}}
 // Un arc de a à b, le long de la lame : il se brise et tremble.
 arcs.tirer=(a,b,{large=.07,force=1,ecart=.13}={})=>{
  const K=arcs.K,l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),Q=[],W=[],F=[];for(let i=0;i<K;i++){const u=i/(K-1),e=ecart*l*(i&&i<K-1?1:0)*(.55+.9*Math.random());Q.push([0,1,2].map(j=>mix(a[j],b[j],u)+alea(-e,e)));W.push(large*(.7+.6*Math.random()));F.push(force*(.75+.5*Math.random())*(i&&i<K-1?1:.12))}
  arcs.ligne(K,(i,o)=>o.set(...Q[i]),W,F)}
 const monde9=(q,o)=>o.set(q[0],q[1],q[2])
 // Un arc fendu : brisé niveau après niveau en morceaux de plus en plus courts, effilé, avec ses fourches et les fourches de ses fourches.
 // Le tracé vit où l'on veut, sur l'armure ou à l'image ; lieu(q,o) en porte un point dans le monde ; pres(q) : de combien l'épaissir là.
 arcs.fendre=(Q,lieu,{large=.04,force=1,niveaux=4,ecart=.17,fourches=2,lon=.36,fin=.12,pres=null}={},rang=0)=>{
  const P9=briser(Q,niveaux,ecart,alea),n=P9.length,W=[],F=[],bout9=Q.at(-1),L9=hypot(bout9[0]-Q[0][0],bout9[1]-Q[0][1],bout9[2]-Q[0][2]);for(let i=0;i<n;i++){const u=i/(n-1);W.push(large*(rang?1-.88*u:min(1,.3+u*8)*(1-(1-fin)*u*u))*(.8+.4*Math.random())*(pres?pres(P9[i]):1));F.push(force*(1-(rang?.7:.4)*u)*(.8+.4*Math.random()))}
  arcs.ligne(n,(i,o)=>lieu(P9[i],o),W,F);if(rang<2)for(let j=0;j<fourches;j++){
   const i=1+floor((j+Math.random())/fourches*(n-3)),q=P9[i],b=P9[min(n-1,i+3)],a=P9[max(0,i-3)],x=b[0]-a[0],y=b[1]-a[1],m9=hypot(x,y)||1,w=(Math.random()<.5?-1:1)*alea(.4,1.05),l=L9*lon*alea(.6,1.25)/m9,c=cos(w)*l,k=sin(w)*l,u=i/(n-1)
   arcs.fendre([q,[q[0]+x*c-y*k,q[1]+x*k+y*c,q[2]+(b[2]-a[2])*l*.6]],lieu,{large:large*(.68-.2*u),force:force*(.85-.25*u),niveaux:max(2,niveaux-1),ecart,fourches:rang?0:1,lon:.5,pres},rang+1)}}
 // ---- L'armure, pièce par pièce : où passe un point à h radians autour d'elle, à la hauteur e (de -1 à 1), à peine décollé de l'acier --------------------------------------
 // 0 heaume, 1 et 2 épaules, 3 plastron, 4 braconnière, 5 et 6 gantelets, 7 et 8 genoux, 9 et 10 solerets.
 const x9=V(),piece9=(p,k)=>k===0?p.head:k<=2?p.hands[k-1].shoulder:k<=4?p.body:k<=6?p.hands[k-5].hand:k<=8?p.legs[k-7].leg:p.legs[k-9].foot
 const surface9=(p,k,h,e,o,d=.03)=>{
  e=clamp(e,-1,1);const c=sqrt(1-e*e),x=sin(h)*c,z=-cos(h)*c
  if(k===0)o.set(x*(.50+d),.06+e*(.47+d),z*(.50+d));else if(k<=2)o.set(x*(.26+d),.03+abs(e)*(.22+d),z*(.26+d));else if(k===3)o.set(sin(h)*(.47+d),.37+.23*e,-cos(h)*(.40+d));else if(k===4)o.set(sin(h)*(.46+d),-.04+.16*e,-cos(h)*(.42+d))
  else if(k<=6)o.set(x*(.19+d),e*(.17+d),z*(.19+d));else if(k<=8)o.set(x*(.18+d),e*(.17+d),z*(.18+d)).add(p.legs[k-7].knee.position);else o.set(x*(.17+d),.05+abs(e)*.1,z*(.24+d)-.05)
  return o.applyMatrix4(piece9(p,k).matrixWorld)}
 const suites9=[[0,1],[0,2],[0,3],[1,3],[2,3],[1,5],[2,6],[3,4],[4,7],[4,8],[7,9],[8,10],[6,3],[5,4]],larges9=[0,3,0,4,3] // d'une pièce à sa voisine ; ou tout autour d'une seule
 // Un arc qui rampe : il vit trois ou quatre tracés, glisse un peu, et suit la forme de ce qu'il parcourt. La face que l'on voit d'abord.
 const ramper9=p=>{const f=atan2(p.x-camera.position.x,p.z-camera.position.z)-p.root.rotation.y,seul=Math.random()<.45,k=larges9[floor(alea(5))],[u,v]=seul?[k,k]:suites9[floor(alea(suites9.length))],h0=alea(-1.3,1.3);return {u,v,h0:f+h0,h1:f+clamp(h0-(h0>0?1:-1)*(seul?alea(.8,1.9):alea(0,.8)),-1.45,1.45),e0:seul?alea(-.8,.85):alea(-.8,.2),e1:seul?alea(-.8,.85):alea(-.2,.8),va:alea(-.09,.09),vie:2+floor(alea(3)),large:alea(.75,1.2)}}
 arcs.courir=(p,S,n,large,force)=>{
  const R9=S.rampe=(S.rampe||[]).filter(a9=>a9.vie-->0);while(R9.length<n)R9.push(ramper9(p));R9.length=min(R9.length,n)
  for(const a9 of R9){a9.h0+=a9.va;a9.h1+=a9.va;const {u,v}=a9;const seul=u===v,A9=[a9.h0,a9.e0,0],B9=[a9.h1,a9.e1,.3];arcs.fendre(seul?[A9,B9]:[A9,[mix(a9.h0,a9.h1,.5)+alea(-.2,.2),mix(a9.e0,a9.e1,.5),.15],B9],(q,o)=>{
   const s=seul?0:lisse(.3,.7,q[2]/.3);surface9(p,u,q[0],q[1],o);if(s>0){o.lerp(surface9(p,v,q[0],q[1],x9),s);const w=.22*s*(1-s);o.x+=w*sin(q[0]*83);o.y+=w*sin(q[1]*97+1);o.z+=w*sin(q[0]*71+q[1]*43)}},{large:large*a9.large,force,niveaux:seul?4:3,fourches:seul?2:1})}}
 // Le dernier arc : trois branches et une plus courte, qui partent du fer et s'ouvrent vers l'œil, de part et d'autre de lui. Tracées à l'image (de côté, en hauteur, inverse de la distance) : les brisures restent fines jusque contre la vitre.
 const ZV=.3,loin9=q=>1/clamp(q[2]/ZV,.12,2),vitre9=(q,o)=>{const z=loin9(q);o.set(q[0]*z,q[1]*z,-z).applyMatrix4(camera.matrixWorld)}
 arcs.jaillir=(p,S,avance,force)=>{
  const J9=S.jet9??=[[.42,1],[-.66,1],[-2.62,1.12],[1.95,.42]].map(([w,l])=>[w+alea(-.2,.2),l*alea(.9,1.1),alea(-.09,.09),alea(.62,.85)]),q=x9.copy(bout(p,1)).applyMatrix4(camera.matrixWorldInverse),z=max(.6,-q.z),A9=[q.x/z,q.y/z,ZV/z],H9=Math.tan(camera.fov*PI/360)*max(1,camera.aspect)*.98
  for(const [w,l,c,b] of J9){const x=cos(w)*l*H9*avance,y=sin(w)*l*H9*.8*avance;arcs.fendre([A9,[A9[0]+x*.5-y*c,A9[1]+y*.5+x*c,mix(A9[2],ZV/b,.4*avance)],[A9[0]+x,A9[1]+y,mix(A9[2],ZV/b,avance)]],vitre9,{large:.0115,force,niveaux:4,ecart:.13,fourches:4,lon:.30,fin:.3,pres:loin9})}}
 // ---- Les grains de l'orage : pluie, étincelles, braises, fumée éclairée, sable, lueurs. Un seul appel de dessin. ----------------------------------------------
 // Genres : 0 goutte qui tombe (sans fin), 1 rond d'eau au sol (sans fin), 2 étincelle qui rebondit, 3 braise qui monte, 4 volute éclairée, 5 grain de sable, 6 lueur, 7 langue de feu, 8 éclat en croix, 9 petite flamme posée, qui danse.
 const poudre=O.poudre={max:760,fixes:200,libre:0,vif:0,m:null,A:null,u:{uVoile:voile,uTemps:{value:0},uPluie:{value:0},uVentP:{value:V(1.6,0,-.7)},uLieu:{value:V(0,0,0)},uLampe:{value:new T.Vector4(0,0,0,1)},uLampeC:{value:V(0,0,0)},uJourC:{value:V(1,1,1)},uOmbreC:{value:V(.4,.4,.5)},uVers:{value:V(0,1,0)}}}
 poudre.sommet=`attribute vec4 lieu,elan,genre,teinte;uniform float uTemps,uPluie;uniform vec3 uVentP,uLieu,uVers;uniform vec4 uLampe;varying vec2 q;varying vec4 c,m;varying vec3 n9;varying float pres;
  void main(){float k=genre.x,t=genre.y,g=genre.z,vie=elan.w,age=uTemps-lieu.w;q=position.xy;c=vec4(teinte.rgb,1.);n9=vec3(0.);pres=0.;
   vec3 D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),p=lieu.xyz,dec=vec3(0.);float u=0.,a=1.,A=1.;
   if(k<1.5){if(g>=uPluie){gl_Position=vec4(2.,2.,2.,1.);return;}
    if(k<.5){float h=7.,y=mod(lieu.y-uTemps*(10.5+3.*g),h);vec3 v=vec3(uVentP.x,-11.,uVentP.z);p=uLieu+vec3(lieu.x,y,lieu.z)-uVentP*(y-3.)*.10;vec3 w=(viewMatrix*vec4(v,0.)).xyz;vec2 d=normalize(w.xy+1e-4);vec2 z=position.y*d*t*7.+position.x*vec2(-d.y,d.x)*t*.42;dec=D*z.x+H*z.y;A=.55;}
    else{float s=fract(uTemps*(1.9+g)+g*7.);u=s;float r=t*(.25+s);p=uLieu+vec3(lieu.x+.7*sin(floor(uTemps*(1.9+g)+g*7.)*3.7),.035,lieu.z+.7*cos(floor(uTemps*(1.9+g)+g*7.)*5.1));dec=vec3(position.x,0.,position.y)*r;A=(1.-s)*.5;}}
   else{if(age<0.||age>=vie){gl_Position=vec4(2.,2.,2.,1.);return;}u=age/vie;
    if(k<2.5){float vy=elan.y,gg=9.8*teinte.w,sol=genre.w+.02,vol=(vy+sqrt(max(0.,vy*vy+2.*gg*(lieu.y-sol))))/gg,s=min(age,vol),r=max(0.,age-vol);vec3 v=elan.xyz*exp(-s*.5);p+=elan.xyz*(1.-exp(-s*.5))*2.;p.y=lieu.y+vy*s-.5*gg*s*s;v.y=vy-gg*s;
     if(r>0.){float v2=(gg*vol-vy)*.38,T2=2.*v2/gg,w=min(r,T2);p.xz+=elan.xz*.45*w;p.y=sol+max(0.,v2*w-.5*gg*w*w);v=vec3(elan.x*.45,v2-gg*w,elan.z*.45);if(r>T2)v*=.02;}
     vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.),z=position.y*d*t*(1.+min(9.,L*1.1))+position.x*vec2(-d.y,d.x)*t*.55;dec=D*z.x+H*z.y;A=1.-u*u*u;}
    else if(k<3.5){p+=elan.xyz*(1.-exp(-age*1.1))/1.1;p.y+=.34*age*age*teinte.w;p.xz+=.20*vec2(sin(age*2.7+g*20.),cos(age*2.3+g*31.))*u;p.xz+=uVentP.xz*.10*age;t*=1.-.55*u;dec=(D*position.x+H*position.y)*t;A=smoothstep(0.,.06,u)*pow(1.-u,.8)*(.62+.38*sin(uTemps*(19.+9.*g)+g*60.));}
    else if(k<4.5){p+=elan.xyz*(1.-exp(-age*2.6))/2.6;p.y+=teinte.w*age*(1.-.3*u);p.xz+=uVentP.xz*.09*age*age;t*=.34+1.25*sqrt(u);float w=g*6.2832+(g-.5)*1.5*age,s=sin(w),n=cos(w);dec=(D*(n*position.x-s*position.y)+H*(s*position.x+n*position.y))*t;A=smoothstep(0.,.07,u)*pow(1.-u,1.25)*genre.w;
     vec3 l=uLampe.xyz-p;float d2=dot(l,l);pres=1./(1.+d2*uLampe.w);n9=(viewMatrix*vec4(l,0.)).xyz/sqrt(d2+.01);n9=vec3(n*n9.x+s*n9.y,n*n9.y-s*n9.x,n9.z);}
    else if(k<5.5){float vy=elan.y,gg=9.8,sol=genre.w+.01,vol=(vy+sqrt(max(0.,vy*vy+2.*gg*(lieu.y-sol))))/gg,s=min(age,vol);p+=elan.xyz*s;p.y=max(sol,lieu.y+vy*s-.5*gg*s*s);dec=(D*position.x+H*position.y)*t*(age>vol?.8:1.);A=smoothstep(1.,.8,u);}
    else if(k<6.5){dec=(D*position.x+H*position.y)*t;A=genre.w*smoothstep(0.,.10,u)*(1.-u)*(1.-u);}
    else if(k<7.5){p+=elan.xyz*(1.-exp(-age*2.))/2.;p.y+=(1.1+.7*g)*age+.7*age*age;p.xz+=.07*vec2(sin(age*11.+g*30.),cos(age*9.+g*40.))*u;float w=.4*sin(age*8.+g*20.),s=sin(w),n=cos(w);vec2 e=t*vec2(.60,1.2)*(.55+.75*sin(3.1416*min(1.,u*.85+.15))),z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);dec=D*z.x+H*z.y;A=smoothstep(1.,.4,u);}
    else if(k<8.5){float w=g*1.5+.3*age,s=sin(w),n=cos(w);dec=(D*(n*position.x-s*position.y)+H*(s*position.x+n*position.y))*t*(.6+.5*u);A=(1.-u)*(1.-u)*genre.w;}
    else{float h=t*(smoothstep(0.,.25,u)*(1.-.45*u*u))*(.86+.14*sin(age*21.+g*50.)),y=position.y*.5+.5;dec=normalize(vec3(D.x,0.,D.z))*position.x*t*.42*(.7+.3*smoothstep(0.,.25,u))+vec3(uVentP.x*.03*y*y*h,y*h,uVentP.z*.03*y*y*h);A=genre.w*smoothstep(0.,.12,u)*smoothstep(1.,.55,u);}}
   vec4 v=viewMatrix*vec4(p+dec,1.);c.a=A*(k>4.5&&k<5.5||k>1.5&&k<2.5?smoothstep(1.1,2.6,-v.z):smoothstep(.12,.55,-v.z));m=vec4(k,u,g,(p+dec).y-uLieu.y-(.04+.25*t)*max(0.,viewMatrix[1][2]));gl_Position=projectionMatrix*v;
   if(k>3.5&&k<4.5){vec4 w=projectionMatrix*(v-vec4(0.,0.,.04+.25*t,0.));gl_Position.z=w.z/w.w*gl_Position.w;}}` /* la fumée se tient derrière ce qu'elle entoure : jamais une jambe coupée d'un trait */
 poudre.image=`uniform sampler2D uVoile;uniform float uTemps;uniform vec3 uLampeC,uJourC,uOmbreC,uVers;varying vec2 q;varying vec4 c,m;varying vec3 n9;varying float pres;
  void main(){float k=m.x,u=m.y,g=m.z,r=length(q),a=0.,plein=0.;vec3 o=c.rgb;if(c.a<.004||r>1.42)discard;
   if(k<.5){a=smoothstep(1.,.2,abs(q.x))*smoothstep(1.,.1,abs(q.y))*c.a;o=uJourC*.55+uOmbreC*.5+uLampeC*.10;plein=.35;}
   else if(k<1.5){a=smoothstep(.22,0.,abs(r-.78))*c.a;o=uJourC*.6+uOmbreC*.5+uLampeC*.08;plein=.3;}
   else if(k<2.5){float x=1.-abs(q.x),y=1.-abs(q.y);a=x*x*smoothstep(0.,.7,y)*c.a;o=mix(vec3(1.),o,smoothstep(.0,.35,u)*.9+.1*abs(q.x));o=mix(o,o*vec3(1.,.42,.12),smoothstep(.45,1.,u));o*=1.8;}
   else if(k<3.5){a=pow(max(0.,1.-r),1.7)*c.a;o=mix(o,vec3(1.,.93,.72),smoothstep(.45,.05,r)*(1.-.6*u))*2.;}
   else if(k<4.5){float w=texture2D(uVoile,q*.17+g*vec2(7.3,3.1)).r,x=texture2D(uVoile,q*.45+g*vec2(2.7,9.1)+uTemps*.03).r,y9=texture2D(uVoile,q*1.1+g*vec2(4.1,1.7)).g,corps=(1.-r*r)*(.18+1.55*w)-.42*(1.-x)-.20*(1.-y9),use=mix(-.05,.34,u);a=smoothstep(use,use+.46,corps)*smoothstep(.0,.34,m.w);if(a<.01)discard;
    vec3 N=normalize(vec3(q+(vec2(w,x)-.5)*1.2,sqrt(max(.10,1.-r*r))));float j=clamp(.5+.62*dot(N.xy,uVers.xy)+.35*(N.z-.5)*uVers.z+(x-.5)*.5,0.,1.);o=o*(uOmbreC*(1.-.55*j)+uJourC*j)+c.rgb*uLampeC*pres*clamp(.35+.75*dot(N,n9),0.,1.6);a*=c.a;plein=1.;}
   else if(k<5.5){a=smoothstep(1.,.7,r)*c.a;o*=(uOmbreC*.7+uJourC*(.5+.5*dot(q,normalize(uVers.xy+1e-3))))+uLampeC*.15;plein=1.;}
   else if(k<6.5){float h=max(0.,1.-r);a=(h*h*.7+h*h*h*h*.8)*c.a;}
   else if(k<7.5){float y=q.y*.5+.5,n=texture2D(uVoile,vec2(q.x*.17+g*9.,y*.22-uTemps*.55)).r-.5,l=.82*sqrt(max(0.,sin(3.1416*min(1.,pow(y,.62)*.94+.05))))*(1.-.45*y),d=1.-abs(q.x+n*1.5*y)/max(l,.01);a=smoothstep(0.,.34,d)*smoothstep(1.02,.60,y-n*.4);o=mix(vec3(.90,.075,.0),vec3(1.,.30,.018),smoothstep(.05,.5,d));o=mix(o,vec3(1.,.72,.22),smoothstep(.45,1.,d)*smoothstep(.85,.05,y));o*=1.15;a*=c.a;plein=.55;}
   else if(k<8.5){float x=abs(q.x),y=abs(q.y);a=(max(0.,1.-x*y*70.-r)*.9+pow(max(0.,1.-r*2.6),2.)*1.4)*c.a;}
   else{float y=q.y*.5+.5,n=texture2D(uVoile,vec2(q.x*.13+g*9.,y*.30-uTemps*.62)).r-.5,n2=texture2D(uVoile,vec2(q.x*.33+g*5.,y*.62-uTemps*1.15)).g-.5,x=q.x+(n*1.7+.20*sin(uTemps*7.+g*40.+y*3.6))*y,l=.60*pow(max(0.,1.-y),.62)*smoothstep(-.12,.26,y)+.03,d=1.-abs(x)/l,h=y+n*.55+n2*.30;
    float corps=smoothstep(0.,.75,d)*smoothstep(1.,.42,h)*smoothstep(.0,.30,y+.10*abs(q.x)),coeur=smoothstep(.35,1.,d)*smoothstep(.70,.12,h)*smoothstep(.04,.24,y);a=corps*c.a;o=mix(vec3(.95,.10,.008),vec3(1.,.36,.035),smoothstep(.10,.65,corps));o=mix(o,vec3(1.,.74,.26),coeur)*(1.05+.35*coeur);plein=.30;}
   if(a<.003)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(max(o,0.),1.)).rgb*a,a*plein);}`
 naitre(()=>{
  const W=poudre,N=W.fixes+W.max,g=new T.InstancedBufferGeometry(),r=dice(911);g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  W.A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);if(!j)for(let i=W.fixes;i<N;i++)d[i*4+3]=1e6;const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  for(let i=0;i<W.fixes;i++){const h=r(tau),R0=6.8*sqrt(r()),rond=i>=150;W.A[0].array.set([R0*sin(h),r(7),R0*cos(h),0],i*4);W.A[1].array.set([0,0,0,1],i*4);W.A[2].array.set([rond?1:0,rond?r(.05,.12):r(.018,.034),(i*.618)%1,0],i*4);W.A[3].array.set([1,1,1,0],i*4)}
  const m=W.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:W.u,vertexShader:W.sommet,fragmentShader:W.image})));m.renderOrder=5
 })
 const couleurs9=new Map(),couleur9=c=>{let q=couleurs9.get(c);if(!q){const k=new T.Color(c);couleurs9.set(c,q=[k.r,k.g,k.b])}return q}
 // Un grain : genre, lieu, élan, taille, vie, couleur ; w : sol (étincelle, sable) ou force (volute, lueur, croix) ; p : poids, ou montée d'une volute ; dans : départ différé.
 const jette=poudre.jette=(k,x,y,z,u,v,w9,taille,vie,c=0xffffff,{w=0,p=1,dans=0,ton=1}={})=>{const W=poudre;if(!W.A)return;const i=(W.fixes+W.libre)*4;W.libre=(W.libre+1)%W.max;const q=couleur9(c);W.A[0].array.set([x,y,z,O.temps+dans],i);W.A[1].array.set([u,v,w9,vie],i);W.A[2].array.set([k,taille,Math.random(),w],i);W.A[3].array.set([q[0]*ton,q[1]*ton,q[2]*ton,p],i);W.sale=true;W.vif=max(W.vif,O.temps+vie+dans)}
 poudre.avance=()=>{const W=poudre;if(!W.m)return;W.u.uTemps.value=O.temps;if(W.sale){for(const b of W.A)b.needsUpdate=true;W.sale=false}W.m.visible=W.vif>O.temps||W.u.uPluie.value>0;W.m.geometry.instanceCount=W.vif>O.temps?W.fixes+W.max:W.fixes}
 poudre.vide=()=>{const W=poudre;if(!W.A)return;W.vif=0;W.u.uPluie.value=0;for(let i=W.fixes;i<W.fixes+W.max;i++)W.A[0].array[i*4+3]=1e6;W.A[0].needsUpdate=true;W.m.visible=false}
 // Le vrai jour, pour éclairer fumée et sable : relu à chaque image d'une entrée.
 const jourGrains=(k=1,o=1)=>{const U=poudre.u,s=sunMain.color,h=hemi.color,i=sunMain.intensity*.30*k,j=hemi.intensity*.42*o;U.uJourC.value.set(s.r*i,s.g*i,s.b*i);U.uOmbreC.value.set(h.r*j,h.g*j,h.b*j);U.uVers.value.copy(ciel.commun.uSoleil.value).transformDirection(camera.matrixWorldInverse)}
 // ---- La trace au sol : un disque peint par le calcul. mode 0 : sable vitrifié en étoile ; 1 : cercle de feu ; 2 : cratère -------------------------------------------
 const trace=O.trace={m:null,reste:0,u:{uVoile:voile,uT,uCarte:{value:null},uMode:{value:0},uFront:{value:0},uChaud:{value:0},uForce:{value:1},uJourC:poudre.u.uJourC,uOmbreC:poudre.u.uOmbreC,uSoleil:airs.uJour,uLueur:{value:V(0,0,0)}},rayon:3.3}
 // v9 : [de 1, tout devant l'œil, à -1, derrière ; 1 si l'œil est au ras du sable, 0 dès qu'il monte]
 trace.sommet='varying vec2 q,v9;varying vec3 l;void main(){q=position.xz;l=(modelMatrix*vec4(position,1.)).xyz;vec3 C=modelMatrix[3].xyz,E=cameraPosition-C;v9=vec2(dot(l.xz-C.xz,normalize(E.xz+1e-4))/length(modelMatrix[0].xyz),1.-smoothstep(.80,1.50,E.y));gl_Position=projectionMatrix*viewMatrix*vec4(l,1.);}'
 trace.image=`varying vec2 q,v9;varying vec3 l;uniform sampler2D uVoile,uCarte;uniform float uT,uMode,uFront,uChaud,uForce;uniform vec3 uJourC,uOmbreC,uSoleil,uLueur;
  void main(){float r=length(q);if(r>.999)discard;vec3 c=vec3(0.),lum=vec3(0.);float a=0.;vec2 e=vec2(.0023,0.);float n=texture2D(uVoile,q*.9).r,g=texture2D(uVoile,q*3.1).g;
   if(uMode<.5){vec4 k=texture2D(uCarte,q*.5+.5);float vu=smoothstep(k.b,k.b+.06,uFront*1.06),fin=mix(1.,smoothstep(.30,.95,k.r),v9.y),h=k.r*fin*vu,suie=smoothstep(.95,.0,r+(n-.5)*.42)*smoothstep(0.,.3,uFront);
    float hx=texture2D(uCarte,(q+e)*.5+.5).r-texture2D(uCarte,(q-e)*.5+.5).r,hy=texture2D(uCarte,(q+e.yx)*.5+.5).r-texture2D(uCarte,(q-e.yx)*.5+.5).r;vec3 N=normalize(vec3(-hx*1.3+(g-.5)*.10,1.,-hy*1.3+(n-.5)*.10)),V9=normalize(cameraPosition-l);
    float verre=clamp(h*1.25+k.g*vu*.55*smoothstep(.75,.1,r),0.,1.),cou=smoothstep(.30,.04,r+(g-.5)*.12)*vu;verre=max(verre,cou);
    c=mix(vec3(.060,.040,.030),vec3(.018,.040,.046),verre);a=clamp(suie*.62+verre*.95,0.,.96);float sp=pow(max(0.,dot(reflect(-V9,N),normalize(uSoleil))),42.),fr=.05+.55*pow(1.-max(0.,dot(N,V9)),4.);c=c*(uJourC*.8+uOmbreC)+verre*(uJourC*sp*1.8+uOmbreC*fr*.9);
    float t9=clamp(uChaud*1.25-k.b*.45,0.,1.),br=.8+.2*sin(uT*31.+k.b*40.);vec3 feu=mix(vec3(.85,.10,.01),vec3(1.,.52,.10),smoothstep(.12,.5,t9));feu=mix(feu,mix(vec3(1.,.84,.52)*1.2,vec3(.66,.84,1.)*1.6,smoothstep(.80,1.05,t9)),smoothstep(.52,.80,t9));vec3 braise=mix(vec3(.95,.20,.02),vec3(.16,.36,1.),smoothstep(.60,.95,t9));lum=mix(feu*(h*1.2+pow(k.g,1.7)*vu*.50+cou*.42*(.5+g)),(feu*h*1.30+braise*(pow(k.g,1.5)*vu*.42+cou*.22))*(1.-.80*smoothstep(.05,.70,v9.x))*(1.-.55*smoothstep(.40,.96,r)),v9.y)*smoothstep(.02,.30,t9)*br+uLueur*(suie*.20+verre*.5);}
   else if(uMode<1.5){float R0=.80,d=(r-R0*uFront+(n-.5)*.05)/.05,trait=exp(-d*d*.55),large=exp(-d*d*.10),bra=smoothstep(.50,.78,texture2D(uVoile,q*7.3+uT*.05).g*.6+g*.55);c=vec3(.030,.020,.016)*(uJourC+uOmbreC);a=clamp(large*.80+smoothstep(R0*uFront,0.,r)*.30*n*1.6,0.,.92);
    vec3 feu=mix(vec3(.75,.06,.0),vec3(1.,.42,.06),bra*uChaud);lum=feu*(trait*(.35+1.5*bra)+large*.16)*smoothstep(0.,.35,uChaud)*(.82+.18*sin(uT*17.+n*30.))*1.4+uLueur*exp(-pow((r-R0*uFront)*3.2,2.))*.6;}
   else{vec4 k=texture2D(uCarte,q*.5+.5);float vu=smoothstep(k.b,k.b+.08,uFront*1.06),bord=.47+(n-.5)*.16,cuve=smoothstep(bord,bord*.35,r),levre=exp(-pow((r-bord*1.08)/.075,2.)),h=cuve;vec2 dir=q/max(r,.001);
    float pente=-(exp(-pow((r-bord*.72)/.17,2.))*1.35)+(r>bord?1.:-1.)*levre*.6;vec3 N=normalize(vec3(dir.x*pente+(g-.5)*.5,1.,dir.y*pente+(n-.5)*.5));float j=max(0.,dot(N,normalize(uSoleil))),fis=k.r*vu*smoothstep(.98,.6,r);
    c=vec3(.52,.34,.19)*(.72+.5*g)*(uOmbreC*(1.-.55*cuve)+uJourC*j*1.25);c=mix(c,vec3(.07,.042,.028)*(uJourC+uOmbreC),fis*.92);a=clamp(max(max(cuve*1.1,levre*.8),fis)*smoothstep(0.,.25,uFront),0.,.97);lum=vec3(1.,.36,.06)*(fis*.9+cuve*.16)*uChaud;}
   a*=uForce*smoothstep(1.,.90,r);gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*a+linearToOutputTexel(vec4(lum*uForce,1.)).rgb*smoothstep(1.,.9,r),a);}`
 naitre(()=>{const vide=new T.DataTexture(new Uint8Array([0,0,255,255]),1,1,T.RGBAFormat);vide.needsUpdate=true;trace.u.uCarte.value=vide
  const g=new T.CircleGeometry(1,40).rotateX(-PI/2);trace.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:trace.u,vertexShader:trace.sommet,fragmentShader:trace.image})));trace.m.renderOrder=1})
 // La carte des fêlures : r le trait, g sa lueur, b le moment où il s'ouvre. Neuf racines qui se ramifient, comme la foudre dans le sable.
 trace.rayons=[];const failles=[]
 {const r=dice(2207),pousse=(x,y,h,lon,w,prof,de)=>{const pas=.040+.012*r(),K=max(2,Math.round(lon/pas));let zig=r()<.5?1:-1,cap=h;for(let k=0;k<K;k++){const u=cap+zig*r(.10,.62),X=x+sin(u)*lon/K,Y=y+cos(u)*lon/K,W=w*(1-.80/K);if(hypot(X,Y)>.95)return;failles.push([x,y,X,Y,w,W,de,de+lon/K]);x=X;y=Y;w=W;de+=lon/K;zig=r()<.8?-zig:zig;cap=mix(cap,h,.35)+r(-.16,.16);if(prof&&k&&r()<(prof>1?.34:.26))pousse(x,y,cap+(r()<.5?-1:1)*r(.45,1.05),(lon-k*lon/K)*r(.35,.75),w*.62,prof-1,de)}}
  for(let i=0;i<9;i++){const h=i/9*tau+r(-.24,.24);trace.rayons.push(h);pousse(.02*sin(h),.02*cos(h),h,r(.58,.95),r(.0085,.0125),2,.02)}}
 longs.push(function*(){
  const N=448,D=new Float32Array(N*N*2),B=new Float32Array(N*N);for(let j=0,o=0;j<N;j++){for(let i=0;i<N;i++,o++)B[o]=min(1,hypot((i+.5)*2/N-1,(j+.5)*2/N-1)*1.05);if((j&31)===31)yield}let n9=0
  for(const [x,y,X,Y,w,W,d0,d1] of failles){const m=.030,c=q=>(q+1)*N/2,x0=max(0,floor(c(min(x,X)-m))),x1=min(N-1,ceil(c(max(x,X)+m))),y0=max(0,floor(c(min(y,Y)-m))),y1=min(N-1,ceil(c(max(y,Y)+m))),dx=X-x,dy=Y-y,l2=dx*dx+dy*dy||1e-9
   for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const px=(i+.5)*2/N-1,py=(j+.5)*2/N-1,u=clamp(((px-x)*dx+(py-y)*dy)/l2),d2=(px-x-dx*u)**2+(py-y-dy*u)**2,e=mix(w,W,u),o=j*N+i,g0=1/(1+d2/(e*e*5.5))**2;if(g0>D[o*2+1]){D[o*2+1]=g0;B[o]=min(1,mix(d0,d1,u))}const t0=clamp((e-sqrt(d2))/(e*.75));if(t0>D[o*2])D[o*2]=t0}
   if(++n9%12===0)yield}
  const T9=new Uint8Array(N*N*4);for(let o=0;o<N*N;o++){T9[o*4]=255*D[o*2];T9[o*4+1]=255*max(0,D[o*2+1]*1.03-.03);T9[o*4+2]=255*B[o];T9[o*4+3]=255;if((o&32767)===32767)yield}yield
  const q=new T.DataTexture(T9,N,N,T.RGBAFormat);q.minFilter=T.LinearMipmapLinearFilter;q.magFilter=T.LinearFilter;q.generateMipmaps=true;q.anisotropy=min(16,R.capabilities?.getMaxAnisotropy?.()||4);q.needsUpdate=true;trace.u.uCarte.value=q
 })
 trace.poser=(mode,x,z,h,R0=trace.rayon)=>{const m=trace.m;if(!m)return;m.visible=true;m.position.set(x,level(x,z)+.022,z);m.rotation.y=h;m.scale.set(R0,1,R0);Object.assign(trace,{reste:0,R0});trace.u.uMode.value=mode;trace.u.uForce.value=1;trace.u.uFront.value=0;trace.u.uChaud.value=0;trace.u.uLueur.value.set(0,0,0)}
 trace.oter=()=>{if(trace.m)trace.m.visible=false;trace.reste=0;for(const m of [verre.m,O.halo?.m,O.blocs?.m])if(m){m.visible=false;m.position.y=0}}
 // Le verre de foudre : l'étoile en relief. Chaque fêlure est une arête de sable fondu, à deux pans francs, hérissée par endroits, qui se dresse quand l'éclair y court.
 const verre=O.verre={m:null,u:{uChaud:{value:0},uFront:trace.u.uFront,uT,uVoile:voile,uJourC:poudre.u.uJourC,uOmbreC:poudre.u.uOmbreC,uSoleil:airs.uJour,uLueur:trace.u.uLueur}},pose9=new T.Object3D()
 naitre(()=>{
  const P9=[],V9=[],r=dice(515),R0=trace.rayon,vu=new Map(),haut=(x,y,w)=>{const k=x.toFixed(4)+y.toFixed(4);let h=vu.get(k);if(h===undefined)vu.set(k,h=[w*R0*r(.35,.95)*1.15,r(-.30,.30)]);return h}
  for(const [x,y,X,Y,w,W,d0,d1] of failles){const l=hypot(X-x,Y-y)||1,nx=-(Y-y)/l,ny=(X-x)/l,[h0,b0]=haut(x,y,w),[h1,b1]=haut(X,Y,W),e0=w*.95,e1=W*.95,p=(a,b,e,s,h,bi)=>[(a+nx*e*s)*R0,h,(b+ny*e*s)*R0],a0=p(x,y,e0,1,-.02),a1=p(x,y,e0,-1,-.02),b2=p(X,Y,e1,1,-.02),b3=p(X,Y,e1,-1,-.02),s0=p(x,y,e0,b0,h0),s1=p(X,Y,e1,b1,h1),m9=.5+r(-.18,.18),sm=[mix(s0[0],s1[0],m9)+nx*r(-.3,.3)*e0*R0,mix(h0,h1,m9)*r(.6,1.2),mix(s0[2],s1[2],m9)+ny*r(-.3,.3)*e0*R0],dm=mix(d0,d1,m9)
   const tri=(q,k)=>{for(let i=0;i<3;i++){P9.push(...q[i]);V9.push(k[i])}};tri([a0,b2,sm],[d0,d1,dm]);tri([a0,sm,s0],[d0,dm,d0]);tri([sm,b2,s1],[dm,d1,d1]);tri([b3,a1,sm],[d1,d0,dm]);tri([a1,s0,sm],[d0,d0,dm]);tri([b3,sm,s1],[d1,dm,d1])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('moment',new T.Float32BufferAttribute(V9,1));g.computeVertexNormals()
  verre.m=cacher(new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:verre.u,fog:false,vertexShader:'attribute float moment;uniform float uFront;varying vec3 n,l;varying vec2 q;void main(){float k=smoothstep(moment,moment+.10,uFront*1.12);vec3 p=position;float haut=smoothstep(.72,1.25,cameraPosition.y-modelMatrix[3][1]);if(haut<.01){gl_Position=vec4(2.,2.,2.,1.);return;}p.y=mix(-.03,p.y,k*(1.+.35*sin(3.1416*k))*haut);q=vec2(position.y,moment);l=(modelMatrix*vec4(p,1.)).xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(l,1.);}',
   fragmentShader:`varying vec3 n,l;varying vec2 q;uniform sampler2D uVoile;uniform float uChaud,uT;uniform vec3 uJourC,uOmbreC,uSoleil,uLueur;void main(){vec3 N=normalize(n),V9=normalize(cameraPosition-l),S9=normalize(uSoleil);if(dot(N,V9)<0.)N=-N;float g=texture2D(uVoile,l.xz*1.7).g;N=normalize(N+(vec3(g,texture2D(uVoile,l.zx*1.3+.4).g,g)-.5)*.35);float f=pow(1.-max(0.,dot(N,V9)),3.),e=reflect(-V9,N).y*.5+.5,sp=pow(max(0.,dot(reflect(-V9,N),S9)),30.),h=clamp(q.x*26.,0.,1.);
    vec3 c=mix(vec3(.030,.034,.036),vec3(.055,.105,.125),h)*(uOmbreC*1.2+uJourC*(.30+.70*max(0.,dot(N,S9))));c+=mix(uOmbreC*.16,uOmbreC*1.25+uJourC*.35,smoothstep(.35,1.,e))*(.13+.70*f)+uJourC*sp*2.6+uLueur*(.30+.9*f);
    float t=clamp(uChaud*1.30-q.y*.42-h*.22,0.,1.),b=.82+.18*sin(uT*29.+q.y*40.+l.x*9.);c+=mix(vec3(.95,.10,.008),mix(vec3(1.,.46,.08),mix(vec3(1.,.86,.55)*1.25,vec3(.80,.91,1.)*1.6,smoothstep(.80,1.05,t)),smoothstep(.50,.80,t)),smoothstep(.18,.62,t))*smoothstep(.0,.40,t)*1.35*b;gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})));verre.points=P9.length/3
 })
 // Vu de ras, ce relief ferait des baguettes : il se couche (haut), et c'est la lumière qui monte des fêlures. Un voile par trait, debout, qui s'éteint en montant ; de haut, on ne le voit plus.
 const halo=O.halo={m:null,u:{uChaud:verre.u.uChaud,uFront:trace.u.uFront,uForce:trace.u.uForce,uT,uVoile:voile}}
 naitre(()=>{
  const P9=[],M9=[],I=[],R0=trace.rayon;let n=0;for(const [x,y,X,Y,w,W,d0,d1] of failles){for(const [a,b,h,d,e] of [[x,y,0,d0,w],[X,Y,0,d1,W],[x,y,1,d0,w],[X,Y,1,d1,W]]){P9.push(a*R0,h,b*R0);M9.push(d,max(0,e-.0016))}I.push(n,n+1,n+2,n+1,n+3,n+2);n+=4}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('moment',new T.Float32BufferAttribute(M9,2));g.setIndex(I)
  halo.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:halo.u,vertexShader:'attribute vec2 moment;uniform float uFront;varying vec4 q;varying vec2 l;void main(){vec3 C=modelMatrix[3].xyz,E=cameraPosition-C;float ras=1.-smoothstep(.72,1.25,E.y),k=smoothstep(moment.x,moment.x+.10,uFront*1.12);if(ras*k<.01){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=(modelMatrix*vec4(position.x,0.,position.z,1.)).xyz;p.y+=position.y*moment.y*24.*(1.+.6*sin(3.1416*k));l=p.xz;vec4 v=viewMatrix*vec4(p,1.);q=vec4(position.y,moment.x,ras*k*smoothstep(1.2,2.8,-v.z)*(1.-.85*smoothstep(0.,2.3,dot(p.xz-C.xz,normalize(E.xz+1e-4)))),clamp(moment.y*110.,0.,1.));gl_Position=projectionMatrix*v;}',
   fragmentShader:'varying vec4 q;varying vec2 l;uniform sampler2D uVoile;uniform float uChaud,uForce,uT;void main(){float t=clamp(uChaud*1.25-q.y*.45,0.,1.),n=texture2D(uVoile,vec2((l.x+l.y)*.55,q.x*.22-uT*.30)).r,a=(1.-q.x)*(1.-q.x)*(1.-q.x)*q.z*q.w*smoothstep(.02,.34,t)*(.3+1.2*n)*uForce*.40;vec3 c=mix(vec3(.95,.17,.02),vec3(1.,.42,.08),smoothstep(.12,.5,t));c=mix(c,vec3(.22,.46,1.),smoothstep(.58,.92,t));gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*a,a*.75);}'})));halo.m.renderOrder=3
 })
 verre.dresser=(x,z,h)=>{for(const m of [verre.m,halo.m])if(m){m.visible=true;m.position.set(x,level(x,z)+.012,z);m.rotation.y=h}}
 // ---- Les rais du soleil : quand le ciel se rouvre (0 : ils partent de l'œil du ciel), ou quand la poussière monte dans la lumière (1 : ils sont parallèles) ----------------
 const rais=O.rais={m:null,morceaux:[],u:{uVoile:voile,uT,uForce:{value:0},uBas9:{value:0},uTeinte:{value:lin(0xffd99a)}}}
 naitre(()=>{
  const L9=[],I=[],r=dice(63);let n=0;for(const genre of [0,1]){const deb=I.length;for(let i=0;i<(genre?13:11);i++){const u=(i+.5)/(genre?13:11)*2-1;let Q,w;if(genre){const x=u*2.1+r(-.25,.25),z=r(-1.3,.5),l=r(.05,.21),y=r(4.2,6.2);Q=[[x,-.3,z],[x*.98,y*.5,z],[x*.96,y,z]];w=[l*1.2,l,l*.8]}else{const x=u*13+r(-.8,.8),z=r(-4,9),l=r(.35,1.05);Q=[0,.33,.66,1].map(k=>[mix(x,HAUT[0]+u*1.6,k),mix(-.2,HAUT[1]+3,k),mix(z-6,HAUT[2],k)]);w=[l*2.3,l*1.7,l*1.1,l*.6]}
    L9.push([n,Q,w,(i*.618)%1]);for(let k=0;k<Q.length-1;k++){const a=(n+k)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}n+=Q.length}rais.morceaux.push([deb,I.length-deb])}
  const {g,B}=ruban9(n,I);for(const [n0,Q,w,f] of L9){poser9(B,n0,Q,i=>w[i],f,0);const l=Q.length-1;for(let i=0;i<=l;i++)for(const s of [0,1])B.tour.array[((n0+i)*2+s)*4+2]=i/l}
  const m=rais.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:rais.u,vertexShader:trait.sommet.replace('varying vec4 q;','varying vec4 q;varying float d9,h9;').replace('gl_Position=','d9=-b.z;h9=(modelMatrix*vec4(position,1.)).y-modelMatrix[3][1];gl_Position='),
   fragmentShader:'varying vec4 q;varying float d9,h9;uniform sampler2D uVoile;uniform float uT,uForce,uBas9;uniform vec3 uTeinte;void main(){float x=1.-abs(q.x),n=texture2D(uVoile,vec2(q.x*.08+q.z*3.1,q.y*.75+uT*.035)).r,b=.5+.5*sin(uT*(1.1+q.z)+q.z*40.),a=x*x*(3.-2.*x)*smoothstep(0.,.16+.26*uBas9,q.y)*mix(smoothstep(1.,.72,q.y),(1.-q.y)*(1.-q.y)*1.5,uBas9)*(.25+1.2*n)*(.45+.55*b)*smoothstep(.6,3.,d9)*mix(1.,smoothstep(.05,1.5,h9),uBas9)*uForce;gl_FragColor=vec4(linearToOutputTexel(vec4(uTeinte*a,1.)).rgb,0.);}'})));m.renderOrder=4
 })
 rais.poser=(genre,x,y,z,h,force,vers)=>{const m=rais.m;if(!m)return;m.visible=force>.004;if(!m.visible)return;rais.u.uForce.value=force;rais.u.uBas9.value=genre;m.geometry.setDrawRange(...rais.morceaux[genre]);m.position.set(x,y,z);if(vers)m.quaternion.setFromUnitVectors(up,w9.set(...vers).normalize());else m.rotation.set(0,h,0)}
 // ---- Ce que l'on emprunte au chevalier et au public, et que l'on rend -----------------------------------------------------------------------------------------------------
 // Le vent : la cape se gonfle et claque, les cheveux volent. p.vent9 = [force, de côté, vitesse].
 const venter=(p,S)=>{if(S.cape9||!p.cape?.pose)return;const f=S.cape9=p.cape.pose;p.vent9=[0,0,1];S.heure9=t;p.cape.pose=(d,v,l,c,...r)=>{S.heure9+=d*(p.vent9?.[2]||1);const w=p.vent9||[0,0,1];f(d,v+w[0]*(1+.22*sin(S.heure9*9)+.13*sin(S.heure9*23)),l+w[1]*(1+.5*sin(S.heure9*7)),w[0]>.02?S.heure9:c,...r)};S.crins9=chevelure.vent}
 // Le regard levé du public, et le souffle qui couche les étoffes de la lice.
 const leve9={value:0},rafale={value:new T.Vector4(0,0,-9,0)} // x, z, rayon, force
 naitre(()=>{
  const faits=new Set(),greffe=(m,f)=>{if(!m||faits.has(m)||!m.onBeforeCompile)return;faits.add(m);const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0.call(m,s,r);f(s)}}
  for(const s of tribunes.secteurs){for(const m of s.peuple||[])greffe(m,s=>{s.uniforms.uLeve9=leve9;const v=s.vertexShader.replace('uniform float uTime,uChut,uFanfare;','uniform float uTime,uChut,uFanfare,uLeve9;');if(v!==s.vertexShader)s.vertexShader=v.replace('.24*lever-.10*uChut','.24*lever-.10*uChut+.62*uLeve9').replace('+.17*sursaut+.05*lever','+.17*sursaut+.13*uLeve9+.05*lever')})
   for(const m of s.murs||[])greffe(m,s=>{s.uniforms.uRafale9=rafale;s.vertexShader=s.vertexShader.replace('attribute float sect;','attribute float sect;uniform vec4 uRafale9;').replace('if(fx.x>0.){','if(fx.x>0.){{vec2 e9=(modelMatrix*vec4(position,1.)).xz-uRafale9.xy;float r9=length(e9),k9=uRafale9.w*exp(-pow((r9-uRafale9.z)/3.4,2.))+uRafale9.w*.35*step(r9,uRafale9.z)*(.6+.4*sin(uTime*17.+position.x*2.));transformed+=vec3(e9.x/r9,.55,e9.y/r9)*k9*min(fx.x*22.,1.);}')})}
 })
 // ---- Des sons forgés d'avance, un par petit pas : le tonnerre, le feu, la chute (gras : on écrase les pointes, le ventre remonte). Joués par le même haut-parleur que tout le reste --------------------------------------------------
 const sonores=O.sons={},HZ=22050,forger=(nom,d,f,gras=0)=>longs.push(function*(){const n=floor(d*HZ),x=new Float32Array(n);let s=nom.length*7919+13;const h=()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;s^=s>>>13;return (s>>>0)/2147483648-1},g=f(x,n,h);for(let i=0;i<n;i++){x[i]=g(i,i/HZ,i/n);if(i%6000===5999)yield}let m=0;for(let i=0;i<n;i++)m=max(m,abs(x[i]));m=m||1;for(let i=0;i<n;i++)x[i]=(gras?Math.tanh(x[i]/m*gras)/Math.tanh(gras):x[i]/m)*.95*min(1,(n-i)/(HZ*.06));sonores[nom]={x,b:null};yield})
 O.jouer=(nom,{gain=1,vitesse=1,dans=0,passe=0,fondu=0}={})=>{const s=sonores[nom];if(!s||!audioOn())return null;try{if(!s.b||s.de!==sound){s.b=sound.createBuffer(1,s.x.length,HZ);s.b.getChannelData(0).set(s.x);s.de=sound}const q=sound.createBufferSource(),g=sound.createGain(),n=sound.currentTime+dans;q.buffer=s.b;q.playbackRate.value=vitesse;g.gain.setValueAtTime(fondu?.0001:gain,n);if(fondu)g.gain.linearRampToValueAtTime(gain,n+fondu);let fin=g;if(passe){const k=sound.createBiquadFilter();k.type='lowpass';k.frequency.value=passe;g.connect(k);fin=k}q.connect(g);fin.connect(master);q.start(n);const o={q,g,taire:(d=.06)=>{try{const m=sound.currentTime;g.gain.cancelScheduledValues(m);g.gain.setValueAtTime(max(.0001,g.gain.value),m);g.gain.exponentialRampToValueAtTime(.0001,m+d);q.stop(m+d+.02)}catch{}}};(O.voix??=[]).push(o);return o}catch{return null}}
 O.taire=(d=.25)=>{for(const o of O.voix||[])o.taire(d);O.voix=[]}
 // Le tonnerre : un craquement sec, déchiré, puis le ventre qui roule en s'éloignant. Le grondement : le même, sans la tête.
 forger('tonnerre',3.4,(x,n,h)=>{let a=0,b=0,c=0;return (i,u)=>{const w=h(),dech=u<.5?Math.exp(-u*9)*(1+.9*sin(u*310+7*sin(u*47)))*(h()>.15-u?1:.25):0,roule=(.55+.45*sin(u*7.3+2*sin(u*3.1)))*(.7+.3*sin(u*17))*min(1,u*14)*Math.exp(-u*.95);a+=(w-a)*.055;b+=(a-b)*.035;c+=(w-c)*.5;return (w-c)*dech*.75+w*dech*.5+a*Math.exp(-u*5)*3.2+b*roule*19}},3)
 forger('gronde',2.4,(x,n,h)=>{let a=0,b=0;return (i,u)=>{const w=h();a+=(w-a)*.03;b+=(a-b)*.03;return b*min(1,u*1.6)*Math.exp(-max(0,u-1.1)*1.5)*(.6+.4*sin(u*9+2*sin(u*4)))}})
 // L'air qui grésille : des claquements serrés, de plus en plus pressés. Le zap : un arc qui saute.
 forger('gresille',1.3,(x,n,h)=>{let k=0,f=0,b=0;return (i,u,v)=>{const w=h();if(h()>1-.006-.02*v*v){k=.5+.5*abs(h());f=.06+.1*abs(h())}k*=1-f*.12;b+=(w-b)*.42;return (w-b)*k+sin(i*.0171*(1+.004*sin(i*.01)))*.10*v*(.6+.4*sin(i*.0854))}})
 forger('zap',.42,(x,n,h)=>{let b=0;return (i,u,v)=>{const w=h(),c=sin(i*(.28-.21*v)+9*sin(i*.013));b+=(w-b)*.5;return ((w-b)*.9*(c>0?1:.2)+c*.32)*(1-v)**2.2*min(1,i/40)}})
 // ---- L'heure et le rangement communs --------------------------------------------------------------------------------------------------------------------------------------------------
 O.debut=(p,S)=>{O.temps=max(O.temps,1);O.rythme=1;voute.u.uAge.value=0;S.feu9={};S.sol9=S.sol;poudre.vide();arcs.vide();trace.oter();poudre.u.uLieu.value.set(S.x,S.sol,S.z);venter(p,S);S.passe9=(k,x,f)=>{if(S.t0>x+.06){S.fait[k]=1;return}S.une(k,x,f)};S.yeux0=p.lids?.tone.value.getHex()}
 O.pas=(p,S,X,d)=>{S.d9=(S.d9||0)+d;O.temps+=d*O.rythme;uT.value=(uT.value+d*O.rythme)%3600;voute.u.uAge.value+=d*O.rythme;poudre.avance()
  // seul : l'heure à partir de laquelle son compagnon n'a plus rien à faire là, ni sous la foudre, ni dans le cercle de feu, ni là où l'on tombe. Il détale par le côté de l'image (escorte.js).
  if(p===a&&X>S.E.seul&&typeof escorte==='object'&&escorte.avec&&escorte.acte==='pose')escorte.duree=min(escorte.duree,escorte.t)}
 O.fin=(p,S)=>{if(S.cape9){p.cape.pose=S.cape9;p.vent9=null;S.cape9=null;chevelure.vent=S.crins9}if(S.yeux0!==undefined)p.gaze?.(S.yeux0);p.flash=0;poudre.vide();arcs.vide();O.taire();O.rythme=1;leve9.value=0;rafale.value.w=0;tribunes.chut=0
  for(const m of [voute.m,eclairs.m,rais.m,halo.m])if(m)m.visible=false;S.feu9=null;if(trace.m?.visible){trace.reste=16;trace.u.uChaud.value=min(.25,trace.u.uChaud.value);trace.u.uLueur.value.set(0,0,0)}}
 // La marque reste sur le sable un moment, tiédit, puis le vent l'efface. En ville, rien.
 listeners.push((name,e)=>{
  if(name==='town'||name==='essai'||name==='round'&&!A.en)trace.oter()
  if(name==='tick'&&trace.reste>0){trace.reste-=e.d;const k=clamp(trace.reste/5);trace.u.uForce.value=k;trace.u.uChaud.value*=Math.exp(-e.d*1.5);verre.u.uChaud.value=trace.u.uChaud.value;jourGrains();for(const m of [verre.m,O.blocs?.m])if(m?.visible)m.position.y=-(1-k)*.55;if(trace.reste<=0)trace.oter()}
 })
 // ================ L'orage ================================================================================================================================================================
 // Le ciel se ferme et tourne. L'arme quitte le sol, monte devant la visière ; l'écu la rejoint, la tête s'incline ; puis tout s'ouvre vers le ciel. Un silence. La foudre choisit l'arme, trois fois.
 // Le sable devient du verre, et le bras chargé se tend vers l'œil.
 // Deux partitions pour un même orage : la grande, près de sept secondes, à qui l'a payé ; la serrée, trois secondes et demie, aux rivaux et aux plans trop brefs. Tous les instants sont dans ces tables, le reste n'en sait rien.
 //   ciel, nuit : il se bouche, le jour baisse ; lueurs : au loin, dans la masse ; tait : tout se retient ; coup : la foudre ; eclats : retard, force et durée des trois éclairs ;
 //   lent : le ralenti d'après [vitesse, s'installe de, à, se lève de, à], compté depuis le coup ; haute, face : les deux plans qui suivent ; jet : le dernier arc ; jour : l'éclaircie ; fils : quand les arcs maigrissent ; verre : ce que le sable perd de chaleur par seconde.
 const SERRE={ciel:[-.16,.80],nuit:[0,.9],lueurs:[.36,.80],penche:1.3,vent:[.05,.8],pluie:[.45,1.1,2.5,3.1],foule:[.15,.7,.5,1.2],charge:[.8,1.45],aigrette:[.95,1.42],traceur:[1.12,1.46],tait:[1.24,1.42],silence:1.41,coup:1.5,eclats:[[0,1,.055],[.17,.62,.05],[.36,.5,.07]],lent:[.42,0,.001,.3,1],haute:2,fils:[2.2,2.9],face:2.5,jet:2.74,retombe:[2.4,3.3],jour:[2.76,3.42],flammes:[2.3,3.25],verre:.52,sons:{gronde:[.06,.74],vent:.3,gresille:[.98,2.3],monte:1}}
 const GRAND={ciel:[-.30,1.42],nuit:[.05,1.60],lueurs:[.80,1.86],penche:1.4,vent:[.10,1.35],pluie:[.85,1.9,5.3,6.0],foule:[.3,1.35,.8,2.0],charge:[2.25,3.70],aigrette:[2.58,3.66],traceur:[3.28,3.74],tait:[3.26,3.48],silence:3.36,coup:3.80,eclats:[[0,1,.06],[.15,.6,.05],[.62,.5,.10]],lent:[.13,.07,.20,.72,1.65],haute:4.52,fils:[4.9,5.5],face:5.12,jet:5.34,retombe:[5.2,6.4],jour:[5.28,6.20],flammes:[5.3,7.6],verre:.25,sons:{gronde:[.05,1.98],vent:.35,gresille:[2.60,1.55],monte:2.48}}
 // Le geste de la grande : chaque main, la lame et le corps ont leur propre courbe. La tête mène, la poitrine suit, le bras vient après et la pointe traîne : c'est ce retard qui donne le poids.
 //   0 : tête basse, lame au ras du sable. 0,85 : une main la lève. 1,3 : l'autre amène l'écu. 2 à 2,4 : le vœu, lame et front l'un contre l'autre. 2,4 à 3,3 : tout s'ouvre. 3,8 : le coup le tasse. 4,7 : il abaisse le fer vers l'œil, puis le rend à son côté.
 const VOEU={noms:['rx','ry','tx','ty','bas','py'],
  b:[[.85,.66,-.06,-.08],[1.98,.05,.37,-.58],[2.36,.05,.35,-.58],[2.72,.45,.68,-.57],[2.98,.66,.92,-.42],[3.30,.68,1.12,-.15],[3.80,.68,1.13,-.15],[3.87,.755,1.03,-.18],[4.52,.755,1.05,-.18],[4.74,.74,1.04,-.22],[5.24,.41,.34,-.64],[5.48,.41,.33,-.64],[5.86,.68,.0,-.14]],
  a:[[1.40,-.68,-.02,-.12],[1.80,-.62,.05,-.50],[2.20,-.18,.17,-.60],[2.38,-.18,.15,-.60],[2.88,-.55,.50,-.40],[3.36,-.87,.67,.0],[3.80,-.87,.68,.02],[3.87,-.80,.50,0],[4.68,-.79,.44,-.04],[5.30,-.76,.36,-.06],[5.88,-.60,.16,-.34]],
  l:[[.90,-1.15,-.62],[2.04,0,1.36],[2.40,0,1.36],[3.10,0,1.50],[4.72,0,1.49],[5.26,-.34,-.10],[5.48,-.34,-.10],[5.90,-1.22,-.55]],
  c:[[.60,-.15,0,-.36,0,.02,0],[1.46,-.06,.04,-.20,0,.03,0],[2.04,-.10,-.03,-.13,0,.10,-.01],[2.32,-.11,-.03,-.18,0,.13,-.02],[2.80,.08,0,.06,0,.03,.01],[3.18,.20,.02,.22,0,0,.03],[3.36,.23,.02,.22,0,0,.03],[3.80,.24,.02,.24,0,.01,.03],[3.87,.13,0,.33,0,.19,-.03],[4.50,.15,0,.29,0,.15,-.02],[4.78,.13,.02,.15,.02,.10,0],[5.26,-.15,.12,.10,.04,.16,0],[5.48,-.16,.12,.10,.04,.16,0],[5.92,.05,0,.02,.12,.03,0]],
  s:[[0,-.03,.06,.03,-.05],[2.48,-.13,.07,.13,-.13],[4.98,-.10,-.20,.12,.26],[5.70,-.14,-.10,.14,.16]]}
 const orage=(Q,{T,bref,dit,seul,film,geste,vue})=>({T,bref,dit,seul,film,Q,vue,
  debut(p,S){
   O.debut(p,S);const x=S.x+AXE*sin(S.h+PHI),z=S.z+AXE*cos(S.h+PHI);S.axe=[x,z];voute.u.uAxe.value.set(x,z);voute.u.uOuvre.value=0;voute.u.uPlat.value=13;voute.u.uTour.value=1.25;voute.u.uNoir.value.copy(lin(0x0c1019));voute.u.uGris.value.copy(lin(0x333d57));voute.u.uClair.value.copy(lin(0x8896b8));voute.u.uLueur.value.copy(lin(0xbcd6ff));if(voute.m)voute.m.visible=true
   S.image9=()=>{if(eclairs.m?.visible&&p.armed)eclairs.m.position.copy(bout(p,1));if(arcs.n){p.root.updateMatrixWorld();camera.updateMatrixWorld();arcs.montrer()}} // juste avant l'image : tout ce qui tient à lui est à sa place
   S.eclat=0;S.flash=0;if(eclairs.m)eclairs.m.rotation.y=S.h+PHI;S.jeu=0;S.arc=0;S.suite=0;if(verre.m)verre.m.position.y=0},
  pas(p,S,X,d){
   const F=S.feu9,U=voute.u,FOUDRE=Q.coup,HAUTE=Q.haute,FACE=Q.face,JET=Q.jet,u=X-FOUDRE,av=etape(...Q.ciel,X),fin9=etape(...Q.jour,X),nuit9=etape(...Q.nuit,X),noir=nuit9*(1-.50*fin9),ombre=geste?nuit9*(1-fin9):noir,apres=X>FOUDRE,tait=etape(...Q.tait,X)*(1-etape(-.01,.02,u));geste?.(p,S,X,d);const q=p.armed?bout(p,1):V(S.x,S.sol+2.4,S.z),tip=[q.x,q.y,q.z]
   // Le temps : juste avant, tout se suspend ; juste après, le coup claque, puis ce qu'il a soulevé retombe au ralenti.
   {const [v,a0,a1,b0,b1]=Q.lent;O.rythme=apres?mix(mix(1.15,v,etape(a0,a1,u)),1,etape(b0,b1,u)):mix(1,.10,tait)}if(apres)S.suite+=d*O.rythme;if(geste)S.lent=apres?max(.22,min(1,O.rythme)):mix(1,.35,tait);const w=geste?S.suite:max(0,u),r9=geste?min(1,O.rythme):1 // w : le temps écoulé depuis le coup, tel que les choses le vivent ; r9 : sa vitesse du moment
   // Les éclats : trois, et pas un de plus. Pour qui préfère le calme, un seul, à peine.
   let e=0,k9=-1;Q.eclats.forEach(([x,f,d9],i)=>{const v=pulse(u,x,0,d9)*f;if(v>e){e=v;k9=i}});if(doux)e=k9===0?e*.35:0;const neg=!doux&&X>=FOUDRE&&u<.036;S.e=e
   const nappe=[[Q.lueurs[0],-9,5,.010,.45],[Q.lueurs[1],8,-4,.012,.65]]; // avec les trois retours de la foudre, aucune seconde ne porte plus de trois éclats ; quand on presse le pas, il n'y a plus que la foudre
   let n9=[0,0,.01,0];for(const [x,a9,b9,s9,f] of nappe){const v=S.v>1.02?0:pulse(X,x,.05,.10)*f*(doux?.4:1);if(v>n9[3])n9=[a9,b9,s9,v]}
   U.uBouche.value=av;U.uOuvre.value=fin9*.9;U.uCharge.value=.10*av+.75*etape(...Q.charge,X)*(1-etape(.1,.6,u))*(.8+.2*sin(X*47));U.uEclair.value[0].set(S.axe[0]*0+n9[0],n9[1],n9[2],n9[3]);U.uEclair.value[1].set(0,0,.0052,e*1.9)
   // La lumière : le jour s'éteint, et baisse encore d'un cran quand tout se tait ; la foudre vient de derrière et découpe sa silhouette. À la fin, le ciel garde son orage, mais le premier soleil tombe sur lui : l'acier redevient de l'argent.
   const s0=sin(S.h),c0=cos(S.h),calme9=apres?tait:etape(...Q.tait,X),sourd=geste?1-.34*calme9:1, // calme9 : la lumière, elle, attend le coup pour remonter
    // Pendant le vœu, une lueur froide descend du puits du ciel, derrière lui : elle ourle le heaume et les épaules, plus fort à chaque lueur des nuages. Une torche réchauffe l'écu et l'autre joue. Tout cela baisse quand tout se tait.
    veille=geste&&!apres&&X>=1.2?1-.62*calme9:0,torche=veille*(X<2.4?1:.6),derriere=veille||e>.04||fin9>.01&&!geste,rayon=geste?fin9:0
   Object.assign(F,{hemi:neg?.10:mix(1,.44,ombre)*sourd+e*.75,soleil:neg?0:mix(1,.07,ombre)*(1-fin9)+1.35*fin9+e*2.6+veille*((X<2.4?.95:.72)+.62*etape(...Q.charge,X)+1.5*n9[3]),froid:neg?.4:mix(1,.55,ombre)*sourd+e*2.2+.30*veille+(geste?.8*n9[3]:0),teinte:.88*ombre,teinteS:e>.04?1:max(ombre*.6*(1-fin9),fin9*(geste?.45:.8)),soleilC:e>.04||fin9<.01?0xcfe2ff:0xffc46a,cielC:0x8398d6,solC:0x55506a,ciel:.94*noir,nuit:.5*noir,expo:(1-.13*ombre)*(neg?.55:1+.22*e)*(geste?1-.10*tait:1),reflet:mix(1,.34,ombre)+e*1.5,de:derriere?[sin(S.h+PHI*(fin9>.01?1.5:1))*26,fin9>.01?25:34,cos(S.h+PHI*(fin9>.01?1.5:1))*26]:null,froidDe:e>.04?[-s0*3+c0*9,9,-c0*3-s0*9]:null,roulis:mix(-.055,.03,etape(0,Q.penche,X))*(1-etape(0,.04,u))+.02*e*sin(X*90)})
   const charge=apres?.45*Math.exp(-w*1.2)+.26:0,vac=.7+.3*sin(X*61)*sin(X*37);F.lampes=[[q.x-s0*.5,q.y-.15,q.z-c0*.5,0x86b6ff,neg?0:(e*26+(apres?5.5*charge*vac:(geste?5:2.6)*etape(...Q.aigrette,X)*vac))*(1-(geste?.75:.35)*fin9),9],
    torche?[S.x-s0*1.8-c0*.7,S.sol+1.05,S.z-c0*1.8+s0*.7,0xffa552,4.6*torche*(.92+.08*sin(X*23)*sin(X*31)),4.6]:rayon>.01?[S.x-s0*mix(1.2,2.2,rayon)+c0*.5*rayon,S.sol+mix(.35,2.3,rayon),S.z-c0*mix(1.2,2.2,rayon)-s0*.5*rayon,mixColor(0x9cc4ff,0xffdcae,rayon),3*charge*(1-rayon)+(5.2+4*rayon*(1-rayon)*4)*rayon,6]:[S.x-s0*1.2,S.sol+.35,S.z-c0*1.2,apres?0x9cc4ff:0x86b6ff,neg?0:e*16+(apres?3*charge:0),7]]
   poudre.u.uLampe.value.set(q.x,q.y-.6,q.z,.35);poudre.u.uLampeC.value.set(.45,.68,1.25).multiplyScalar(e*5+(apres?.8*charge*vac:.25*etape(...Q.aigrette,X)));jourGrains(mix(1,.12,noir),mix(1,.42,noir))
   // Le vent se lève, tombe d'un coup, puis l'onde de la foudre le chasse vers l'œil.
   const vent=etape(...Q.vent,X)*(1-(geste?.94:.75)*tait)*(1-.8*etape(...Q.retombe,X));if(p.vent9){p.vent9[0]=.34*vent+(apres?.95*Math.exp(-w*2.6):0);p.vent9[1]=.55*vent*sin(X*2.3+1);p.vent9[2]=1+2.2*vent;p.cime9=[.42*vent*(1+.35*sin(X*7.1)+.2*sin(X*13))+(apres?.55*Math.exp(-w*3)*cos(w*11):0),.16*vent*sin(X*4.3+1)]}chevelure.vent=S.crins9+2.6*vent;poudre.u.uVentP.value.set(1.6+3.4*vent,0,-.7-1.8*vent);rafale.value.set(S.x,S.z,apres?w*26:30,apres?1.15*Math.exp(-w*1.6):.16*vent)
   poudre.u.uLieu.value.set(S.x-s0*1.5,S.sol,S.z-c0*1.5);poudre.u.uPluie.value=.85*etape(Q.pluie[0],Q.pluie[1],X)*(1-etape(Q.pluie[2],Q.pluie[3],X))
   // Le public : il lève la tête, se tait, puis sursaute et se lève.
   if(apres)clameur(1.5);else clameur(.25);tribunes.chut=apres?0:etape(Q.foule[2],Q.foule[3],X);leve9.value=.9*etape(Q.foule[0],Q.foule[1],X)*(1-etape(.2,.7,u))
   S.passe9('gronde',Q.sons.gronde[0],()=>{O.jouer('gronde',{gain:.85});foley(180,520,.9,.18)});S.passe9('vent',Q.sons.vent,()=>{foley(420,1100,1.1,.2);foley(900,300,.9,.1)});S.passe9('gronde2',Q.sons.gronde[1],()=>O.jouer('gronde',{gain:.55,vitesse:1.35}));S.passe9('gresille',Q.sons.gresille[0],()=>{S.gres=O.jouer('gresille',{gain:.34,vitesse:Q.sons.gresille[1]})});if(!geste)S.passe9('monte',Q.sons.monte,()=>{tone(70,420,.42,'sawtooth',.03);tone(1400,3900,.4,'sine',.018)})
   S.une('tait',Q.silence,()=>geste?O.taire(.16):S.gres?.taire(.03))
   S.une('foudre',FOUDRE,()=>{
    O.jouer('tonnerre',{gain:.95});O.jouer('zap',{gain:.6});boum(52,.6,1.1);tone(2600,240,.22,'sawtooth',.05);secousse(2.1);cheer(1.7);if(typeof cohue==='object'&&cohue.saut)Object.assign(cohue.saut,{t,f:1,h:S.h});p.gaze?.(0xcdeaff)
    trace.poser(0,S.x,S.z,S.h);onde(S.x,S.z,4.2,.9);onde(S.x,S.z,2,.8)
    // Où une racine de l'étoile bute sur une pierre : elle y grimpera. [pied x, z, le long du mur x, z, ce qu'il lui reste de force]
    S.murs=[];if(geste)for(const a9 of trace.rayons){const h=S.h+a9,x9=sin(h),z9=cos(h);for(let r=.7;r<trace.rayon*.97;r+=.06)if(level(S.x+x9*r,S.z+z9*r)>S.sol+.4){S.murs.push([S.x+x9*(r-.09),S.z+z9*(r-.09),-z9,x9,1-r/trace.rayon]);break}}
    jette(6,S.x+s0*1.1,S.sol+1.5,S.z+c0*1.1,0,0,0,6.2,.30,0x9cc6ff,{w:doux?.3:.95});jette(8,q.x,q.y,q.z,0,0,0,2.6,.26,0xd6e8ff,{w:.9})
    for(let i=0;i<64;i++){const h=alea(tau),v=alea(1.5,7);jette(2,q.x,q.y-.05,q.z,sin(h)*v,alea(-1.5,5.5),cos(h)*v,alea(.012,.024),alea(.5,1.25),i%3?0x9cc8ff:0xffd9a0,{w:S.sol})}
    for(let i=0;i<70;i++){const h=alea(tau),v=alea(2,6.5);jette(2,S.x+sin(h)*.3,S.sol+.08,S.z+cos(h)*.3,sin(h)*v,alea(1.5,5.5),cos(h)*v,alea(.014,.028),alea(.6,1.5),i%4?0xffb060:0xdcebff,{w:S.sol})}
    for(let i=0;i<60;i++){const h=alea(tau),v=alea(1.2,4.6);jette(5,S.x+sin(h)*.4,S.sol+.05,S.z+cos(h)*.4,sin(h)*v,alea(2,6),cos(h)*v,alea(.007,.020),alea(.9,1.7),i%3?0xc79a62:0x7a5f45,{w:S.sol})}
    for(let i=0;i<26;i++){const h=i/26*tau+alea(.2),v=alea(3,6.4);jette(4,S.x+sin(h)*.5,S.sol+.22,S.z+cos(h)*.5,sin(h)*v,alea(.1,.7),cos(h)*v,alea(.5,.85),alea(.9,1.5),0xb99a78,{w:.62,p:.25})}})
   // Les retours : chaque éclat retrace le trait, plus maigre, un peu à côté.
   Q.eclats.forEach(([x],i)=>{if(i&&!doux)S.une('retour'+i,FOUDRE+x,()=>{secousse(1.1-.3*i);O.jouer('zap',{gain:.4,vitesse:.8+.3*i});if(i===2)O.jouer('gronde',{gain:.7,vitesse:.9});for(let j=0;j<22;j++){const h=alea(tau),v=alea(1,5);jette(2,q.x,q.y,q.z,sin(h)*v,alea(-1,4),cos(h)*v,alea(.010,.02),alea(.4,.9),0xa8ceff,{w:S.sol})}})})
   const m=eclairs.m;if(m){const avant=!apres&&X>Q.traceur[0]?etape(...Q.traceur,X):0,v=e>.03||avant>0;m.visible=v&&!(doux&&k9>0);if(v){m.position.copy(q);const M9=eclairs.morceaux[apres?max(0,k9):0];m.geometry.setDrawRange(M9[0],M9[1]);const u9=m.material.uniforms;u9.uForce.value=apres?min(1.5,e*1.7)*(neg?1.35:1):.17*avant*(.6+.4*sin(X*140));u9.uFront.value=apres?-1:42*(1-avant)**1.6}}
   // Les arcs : d'abord des aigrettes qui montent de la pointe, puis la foudre qui court sur l'armure et le long de la lame.
   S.arc-=d*mix(1,r9,.72);const reveil=apres||X>Q.aigrette[0];if(reveil&&S.arc<=0){
    S.arc=doux?.11:.042;arcs.vide();const am=arcs.m?.material.uniforms,tard=X>Q.fils[1]
    if(!apres){const k=etape(...Q.aigrette,X),n=2+floor(5*k);for(let i=0;i<n;i++){const h=alea(tau),l=alea(.18,.5+.5*k);arcs.fendre([tip,[tip[0]+sin(h)*l*.7,tip[1]+l,tip[2]+cos(h)*l*.7]],monde9,{large:.036,force:.8*k,ecart:.18,fin:.1,lon:.45})}if(k>.3)for(let i=0;i<2;i++){const s1=alea(.1,.6),b=bout(p,s1),b1=bout(p,s1+.3);arcs.tirer([b.x,b.y,b.z],[b1.x,b1.y,b1.z],{large:.045,force:.5*k,ecart:.16})}}
    else{const k=Math.exp(-w*(geste?.60:.75))*(1-.45*etape(Q.jour[0]+.19,Q.jour[1]-.12,X)),n=ceil((tard?7:13)*k),fil=tard?.45:X>Q.fils[0]?.7:1
     arcs.courir(p,S,n,.052*fil,.7+.6*k)
     for(let i=0;i<(tard?2:4);i++){const s1=alea(0,.65),s2=min(1,s1+alea(.2,.4)),b=bout(p,s1),b1=bout(p,s2),o=()=>alea(-.09,.09);arcs.tirer([b.x+o(),b.y+o(),b.z+o()],[b1.x+o(),b1.y+o(),b1.z+o()],{large:.065*fil,force:.6+.5*k,ecart:.12})}
     if(X<FACE)for(let i=0;i<(X>HAUTE?7:4);i++){const h=S.h+trace.rayons[floor(alea(9))]+alea(-.1,.1);if(X<HAUTE&&sin(h)*(camera.position.x-S.x)+cos(h)*(camera.position.z-S.z)>.1*hypot(camera.position.x-S.x,camera.position.z-S.z))continue;const r0=alea(.3,1.1),r1=r0+alea(.5,1.1);arcs.fendre([[S.x+sin(h)*r0,S.sol+.04,S.z+cos(h)*r0],[S.x+sin(h+.08)*(r0+r1)/2,S.sol+alea(.08,.34),S.z+cos(h+.08)*(r0+r1)/2],[S.x+sin(h+.15)*r1,S.sol+.04,S.z+cos(h+.15)*r1]],monde9,{large:.056,force:.9*k,niveaux:3,ecart:.15,lon:.4,fin:.35})}
     if(X<FACE&&!doux)for(const [x9,z9,u9,v9,f9] of S.murs||[])if(Math.random()<.75){const s9=alea(-.30,.30),H=alea(.40,.85)*(.7+f9);arcs.fendre([[x9,S.sol+.03,z9],[x9+u9*s9*.4,S.sol+H*.5,z9+v9*s9*.4],[x9+u9*s9,S.sol+H,z9+v9*s9]],monde9,{large:.050,force:.85*k,niveaux:3,ecart:.17,lon:.45,fin:.25})}
     if(X>JET&&X<JET+.36)arcs.jaillir(p,S,etape(JET-.03,JET+.06,X),1.25*(1-etape(JET+.16,JET+.36,X)))} // le dernier arc saute vers l'œil, et s'ouvre
    if(am)am.uForce.value=1}else if(!reveil)arcs.vide()
   S.une('jet',JET,()=>{O.jouer('zap',{gain:.75,vitesse:1.25});foley(3800,600,.3,.4);secousse(.7);jette(8,q.x,q.y,q.z,0,0,0,geste?.85:1.5,.3,0xcfe4ff,{w:geste?.6:.8});if(geste)for(const f of [-1,1]){p.head.localToWorld(w9.set(f*.15,.02,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.24,.5,0xe6f1ff,{w:.9})}cheer(1.2)})
   // Le sol : l'étoile s'ouvre, chauffe à blanc, refroidit en verre ; la fumée monte.
   if(apres){const f=etape(0,.34,u),c=clamp(1.02-u*Q.verre);trace.u.uFront.value=f;trace.u.uChaud.value=c;trace.u.uLueur.value.set(.25,.4,.8).multiplyScalar(e*.8);verre.u.uChaud.value=c;verre.dresser(S.x,S.z,S.h)
    S.fume=(S.fume||0)+d*26*r9;while(S.fume>1){S.fume--;const h=S.h+trace.rayons[floor(alea(9))],r=alea(.2,2.1);jette(4,S.x+sin(h)*r,S.sol+.08,S.z+cos(h)*r,alea(-.1,.1),alea(.2,.5),alea(-.1,.1),alea(.22,.42),alea(1.1,1.9),0xa9adba,{w:.34,p:.55})}
    // De petites flammes courent sur les fêlures, molles et courtes, et s'éteignent une à une.
    S.fla=(S.fla||0)+d*(geste?34:64)*r9*etape(.03,.2,u)*(1-etape(...Q.flammes,X));while(S.fla>1){S.fla--;const h=S.h+trace.rayons[floor(alea(9))]+alea(-.09,.09),r=.35+1.75*Math.random()**.8,l=(geste?alea(.13,.33):alea(.20,.50))*(1.15-.26*r);jette(9,S.x+sin(h)*r,S.sol+.01,S.z+cos(h)*r,0,0,0,l,alea(.45,.95),0xffffff,{w:.95})}
    if(X<Q.fils[1])for(let i=0;i<2;i++){const b=bout(p,alea());if(Math.random()<.6*r9)jette(2,b.x,b.y,b.z,alea(-1,1),alea(-.5,1.6),alea(-1,1),alea(.008,.015),alea(.25,.6),0x9fcaff,{w:S.sol})}
    if(p.armed&&(S.lu=(S.lu||0)-d*r9)<0){S.lu=.06;const b=bout(p,.62);jette(6,b.x,b.y,b.z,0,0,0,.95,.14,0x3f7cff,{w:.42*vac});p.head.localToWorld(w9.set(0,.03,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.46,.12,0x9fd0ff,{w:.5})}}
   // L'éclaircie : un rai tombe sur lui.
   rais.poser(0,S.x,S.sol,S.z,S.h+PHI,.42*fin9)
   if(voute.m)voute.m.visible=av>.004;O.pas(p,S,X,d)
  },
  fin(p,S){p.oeil11=undefined;O.fin(p,S)}})
 const PENCHE={axe:[-.12,-.12],hammer:[-.06,-.25]} // un fer large se tient un peu plus loin du front que la lame
 // Ce que la grande ajoute au geste : l'effort qui fait trembler, les yeux clos puis ouverts, les appuis, le fer qui chante, un cœur dans le silence.
 const lever=(p,S,X)=>{
  tenir(p,VOEU,X);{const q=PENCHE[p.weapon],w=q?etape(1.55,1.95,X)*(1-etape(2.55,3.0,X)):0;if(w>0&&p.point){p.point[0]+=q[0]*w;p.point[1]+=q[1]*w}}const m=p.mise9,u=X-GRAND.coup,k=.55*etape(3.05,3.74,X)*(u<0?1:0)+(u>0?Math.exp(-S.suite*1.1):0);if(m){m.b[0]+=.011*k*sin(X*83);m.b[1]+=.008*k*sin(X*97+1);m.a[1]+=.011*k*sin(X*71+2);m.rz=.012*k*sin(X*61)}
  if(p.lids)p.oeil11=u>0?1.15:X<2.18?0:X<2.30?1.9*ease((X-2.18)/.12):1+.9*Math.exp(-(X-2.30)*4)
  S.une('leve',.85,()=>{foley(240,620,1.3,.16);foley(1300,2500,1.0,.05)});S.une('visiere',1.92,()=>{tone(1320,1296,.9,'sine',.05);tone(1980,1950,.7,'sine',.022);foley(2600,900,.16,.10)});S.une('ecu',2.04,()=>boum(96,.14,.28))
  {const k=(X-1.90)/.26;if(k>0&&k<1&&p.armed){const b=bout(p,.14+.86*ease(k));jette(6,b.x,b.y,b.z,0,0,0,.26+.12*k,.075,0xe4edff,{w:.9})}}S.une('pointe',2.15,()=>{const b=bout(p,1);jette(8,b.x,b.y,b.z,0,0,0,.95,.34,0xeaf2ff,{w:.85})}) // un éclat court le long du fer jusqu'à la pointe ; alors les yeux s'ouvrent
  S.une('yeux',2.20,()=>{tone(196,392,.5,'sine',.13);tone(587,1175,.45,'sine',.045);p.head.updateWorldMatrix(true,false);for(const f of [-1,1]){p.head.localToWorld(w9.set(f*.15,.02,-.55));jette(6,w9.x,w9.y,w9.z,0,0,0,.62,.55,0xffc870,{w:.75})}})
  S.une('ouvre',2.46,()=>{parade.son.montee(.90,.12);tone(58,174,.9,'sawtooth',.026);foley(500,1500,.7,.16)});S.une('appui',2.88,()=>{boum(78,.20,.34);poussiere(S.x,S.z,{n:9,v:1.5,taille:.30,force:.4,haut:.3,rayon:.34})});S.une('coeur',GRAND.silence+.05,()=>parade.son.coeur(.62))
  S.une('rend',5.74,()=>{foley(2400,380,.26,.26);tone(1320,1290,.7,'sine',.035)})}
 L.foudre={name:'L’orage',price:380,note:'Le ciel se ferme et tourne. La foudre choisit ton arme.',
  ...orage(GRAND,{T:6.84,bref:.2,dit:GRAND.coup+.30,seul:1.9,geste:lever,film:film([0,{}],[6.84,{}]),
   vue(p,S,X){
    // Un seul mouvement par temps : il approche au ras du sable sous le ciel qui tourne ; il monte le long de la lame, jusqu'aux yeux ; il se couche à ses pieds, le regarde s'ouvrir, puis ne bouge plus ; recul brusque ; d'en haut, l'étoile de verre ; enfin face à lui, jusqu'à l'arrêt.
    const c=S.cote9||0,Q=GRAND;if(X<1.20){const k=mix(X/1.2,ease(X/1.2),.4);return {phi:mix(-.82,-.66,k),D:mix(6.3,5.2,k),y:mix(.18,.24,k),vise:mix(2.30,2.55,k),f:56,cote:c*.3}}
    if(X<2.40){const k=ease((X-1.16)/1.10);return {phi:mix(-.36,-.04,k),D:mix(3.6,3.05,k),y:mix(.55,1.34,k),vise:mix(1.0,1.72,k),f:mix(43,41,k),cote:c*.10}}
    if(X<Q.coup){const k=etape(2.25,3.36,X);return {phi:mix(-.50,-.36,k),D:mix(4.5,3.7,k),y:mix(.30,.16,k),vise:mix(1.8,2.62,k),f:mix(52,60,k),cote:c*.2}}
    if(X<Q.haute){const k=etape(Q.coup,Q.haute,X),r=pulse(X,Q.coup,.02,.12)*(doux?0:1);return {phi:mix(-.58,-.50,k),D:mix(5.9,5.2,k)+.6*r,y:mix(.28,.34,k),vise:mix(2.62,2.40,k),f:mix(57,53,k)+5*r,cote:c*.5}}
    if(X<Q.face){const k=lisse(Q.haute,Q.face,X);return {phi:mix(.14,-.12,k),D:mix(4.5,4.0,k),y:mix(4.5,3.9,k),vise:mix(.55,.62,k),f:mix(50,48,k),cote:c*.42}}
    const j=etape(Q.face-.1,6.1,X);return {phi:mix(-.34,-.48,j),D:mix(4.2,4.7,j),y:mix(.72,.38,j),vise:mix(1.55,1.86,j),f:mix(47,49,j),cote:c*mix(.72,.86,j)}}}),
  court:orage(SERRE,{T:3.6,bref:.7,dit:1.72,seul:.66,
   film:film([0,{w:0}],[.34,{a:[-.68,-.02,-.12],b:[.66,-.06,-.08],l:[-1.15,-.62],c:{rx:-.16,tx:-.34}}],[.62,{}],[1.12,{a:[-.82,.2,.12],b:[.40,1.16,-.1],l:[.03,1.49],c:{rx:.2,tx:.34,bas:.05},s:[-.08,.12,.08,-.16]}],[1.5,{}],[1.55,{c:{rx:.3,tx:.46,bas:.13,py:-.02}}],[2.2,{c:{rx:.22,tx:.3,bas:.07,py:0}}],[2.62,{v:1,a:[-.78,.5,-.02],b:[.30,.46,-.9],l:[-.40,.05],c:{rx:-.2,tx:.12,ry:.12,bas:.18},s:[-.08,-.24,.08,.32]}],[2.98,{}],[3.45,{a:[-.62,.14,-.3],b:[.62,.26,-.42],l:[-.42,.66],c:{rx:0,tx:.02,ry:0,bas:.02},s:[0,-.04,0,.06]}],[3.6,{}]),
   vue(p,S,X){
    // Cinq plans : au ras du sable, la montée ; tout près sous l'arme, l'attente ; le recul brusque ; d'en haut, l'étoile de verre ; puis face à la lame.
    const c=S.cote9||0,{coup:FOUDRE,haute:HAUTE,face:FACE}=SERRE;if(X<1.16){const u=X/1.16,k=ease(u);return {phi:mix(-.74,-.56,k),D:mix(5.7,4.7,k),y:mix(.20,.24,k),vise:mix(2.35,2.95,k),f:mix(56,60,k),cote:c*.25}}
    if(X<FOUDRE){const k=etape(1.16,FOUDRE,X);return {phi:mix(-.40,-.34,k),D:mix(3.5,3.15,k),y:.17,vise:mix(2.35,2.55,k),f:mix(60,58,k),cote:c*.18}}
    if(X<HAUTE){const k=etape(FOUDRE,HAUTE,X),r=pulse(X,FOUDRE,.02,.12)*(doux?0:1);return {phi:mix(-.56,-.52,k),D:mix(5.7,5.3,k)+.5*r,y:mix(.28,.34,k),vise:mix(2.62,2.45,k),f:mix(56,54,k)+5*r,cote:c*.5}}
    if(X<FACE){const k=lisse(HAUTE,FACE,X);return {phi:mix(.10,-.10,k),D:mix(4.3,4.0,k),y:mix(4.3,3.9,k),vise:mix(.55,.62,k),f:mix(50,48,k),cote:c*.42}}
    const j=etape(2.86,3.5,X);return {phi:mix(-.42,-.46,j),D:mix(4.5,4.7,j),y:mix(.62,.40,j),vise:mix(1.62,1.92,j),f:mix(48,50,j),cote:c*mix(.72,.86,j)}}})}
 // ================ La lame de feu ======================================================================================================================================================
 // Elle a son propre fichier, lamefeu.js, qui se sert des outils d'ici : le ciel, les grains, la trace au sol, les bruits calculés.
 O.outils13={lin,lisse,pulse,cacher,naitre,forger,jourGrains,voile,uT,PREMUL,ruban9,AXE,HZ,secousse,doux}
 // ================ Tombé du ciel ===========================================================================================================================================================
 // ---- La traîne : ce qu'il laisse derrière lui en fondant du ciel, et la cloche d'air brûlant sous ses pieds -----------------------------------------------------------------------------------
 const traine=O.traine={m:null,u:{uVoile:voile,uT,uForce:{value:0}}}
 naitre(()=>{
  // tour.z compte la longueur ; la cloche est une calotte, tournée vers le sol, dans la même maille : tour.w = 2.
  const r=ruban9(8*3+0,[]),I=[],Q=[];let n=0;const L9=[];for(const [x,z,w,f,l] of [[0,0,.95,1,46],[.30,-.22,.26,1.3,24],[-.34,.18,.22,1.2,30]]){const P9=[];for(let i=0;i<8;i++){const u=i/7;P9.push([x*(1+u*1.4),.30+l*u*u,z*(1+u*1.4)])}L9.push([n,P9,w,f]);for(let i=0;i<7;i++){const a=(n+i)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}n+=8}
  for(const [n0,P9,w,f] of L9){poser9(r.B,n0,P9,i=>w*(.62+2.1*i/7),f,0);for(let i=0;i<8;i++)for(const k of [0,1])r.B.tour.array[((n0+i)*2+k)*4+2]=i/7}
  // la cloche
  const N=20,M9=6,base=n*2,P9=[...r.B.position.array],V9=[...r.B.avant.array],W9=[...r.B.apres.array],T9=[...r.B.tour.array];for(let j=0;j<=M9;j++)for(let i=0;i<=N;i++){const a=i/N*tau,b=j/M9*1.35,x=sin(b)*sin(a),y=-cos(b),z=sin(b)*cos(a);P9.push(x*.92,y*.92+.62,z*.92);V9.push(x,y,z);W9.push(0,0,0);T9.push(0,0,b/1.35,9);if(i<N&&j<M9){const o=base+j*(N+1)+i;I.push(o,o+1,o+N+1,o+1,o+N+2,o+N+1)}}
  const g=new T.BufferGeometry();for(const [k,d,w] of [['position',P9,3],['avant',V9,3],['apres',W9,3],['tour',T9,4]])g.setAttribute(k,new T.Float32BufferAttribute(d,w));g.setIndex(I)
  traine.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:traine.u,vertexShader:trait.sommet.replace('varying vec4 q;','varying vec4 q;varying float f9;').replace('void main(){','void main(){f9=0.;if(tour.w>5.){vec4 v=modelViewMatrix*vec4(position,1.);vec3 N=normalize(normalMatrix*avant);f9=1.-abs(dot(N,normalize(v.xyz)));q=vec4(position.xz,tour.z,9.);gl_Position=projectionMatrix*v;return;}').replace('q=vec4(tour.x,tour.z,tour.w,tour.y)','q=vec4(tour.x,tour.z,tour.w,0.)'),
   fragmentShader:`varying vec4 q;varying float f9;uniform sampler2D uVoile;uniform float uT,uForce;void main(){vec3 c;float a;if(q.w>5.){float n=texture2D(uVoile,q.xy*.7+vec2(0.,uT*2.1)).r,m=texture2D(uVoile,q.xy*1.9-uT*1.7).g,k=1.-q.z;a=k*k*(1.05-.35*f9)*(.30+1.9*n*m*1.6)*smoothstep(1.,.30,q.z);c=mix(vec3(1.,.26,.03),vec3(1.,.80,.46),clamp(a*1.3,0.,1.))*a*1.25;a=0.;}
    else{float u=q.y,x=abs(q.x),n=texture2D(uVoile,vec2(q.x*.55+q.z*2.7,u*.9+uT*2.6)).r,m=texture2D(uVoile,vec2(q.x*1.6+q.z,u*2.3+uT*5.1)).g,d=1.-x,f=d*d*(3.-2.*d);a=f*(.30+1.25*n*(.4+m))*(1.-u)*(1.-u)*smoothstep(0.,.035,u);float coeur=smoothstep(.42,.05,x)*(1.-u)*(1.-u)*(1.-u);c=mix(vec3(.78,.60,.50),vec3(1.,.50,.14),smoothstep(.85,.10,u))*a+vec3(1.,.90,.66)*coeur*(.6+.7*n)*1.15;a*=.45*smoothstep(.1,.6,u);}
    gl_FragColor=vec4(linearToOutputTexel(vec4(c*uForce,1.)).rgb,a*uForce);}`})));traine.m.renderOrder=6})
 // ---- La couronne : le sable que l'impact soulève d'un bloc, en gerbe dentelée, qui s'ouvre, se déchire et retombe -------------------------------------------------------------------------------
 const couronne=O.couronne={m:null,u:{uVoile:voile,uTau:{value:0},uSable:{value:lin(0xe2bf8c)},uJourC:poudre.u.uJourC,uOmbreC:poudre.u.uOmbreC,uSoleil:airs.uJour}}
 naitre(()=>{const N=168,M9=9,P9=[],I=[];for(let c=0;c<2;c++)for(let j=0;j<=M9;j++)for(let i=0;i<=N;i++){P9.push(i/N*tau,j/M9,c);if(i<N&&j<M9){const o=(c*(M9+1)+j)*(N+1)+i;I.push(o,o+1,o+N+1,o+1,o+N+2,o+N+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setIndex(I)
  const m=couronne.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:couronne.u,vertexShader:`uniform sampler2D uVoile;uniform float uTau;varying vec4 q;varying vec3 l;varying float t9;
    void main(){float a=position.x,v=position.y,c=position.z,t=uTau,k9=a*.1591549;float n=texture2D(uVoile,vec2(k9*3.+c*.4,.31+c*.2)).r,p=texture2D(uVoile,vec2(k9*8.+c*.3,.62)).r,dent=.55+.75*n+.45*(p-.5);
     float R0=.50+(1.65+.50*c)*(1.-exp(-t*3.2)),b=min(t,1.),H=(2.75-1.05*c)*pow(max(0.,4.*b*(1.-b*.96)),.72)*exp(-t*.30),y=H*dent*v*(1.-.12*v*v),r=R0+v*v*(.20+.95*t)*(.6+.8*n)+.12*sin(v*7.+n*20.)*v;
     vec3 k=vec3(sin(a)*r,y-.05,cos(a)*r);q=vec4(k9,v,c,H*dent);vec4 w=modelMatrix*vec4(k,1.);l=w.xyz;vec4 e=viewMatrix*w;t9=abs(dot(normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(sin(a),.25,cos(a))),normalize(e.xyz)));gl_Position=projectionMatrix*e;}`,
   fragmentShader:`varying vec4 q;varying vec3 l;varying float t9;uniform sampler2D uVoile;uniform float uTau;uniform vec3 uSable,uJourC,uOmbreC,uSoleil;
    void main(){float v=q.y,t=uTau,h=v*q.w;float a=texture2D(uVoile,vec2(q.x*7.+q.z*.3,h*.10-t*.16)).r,b=texture2D(uVoile,vec2(q.x*23.+q.z*.5,h*.26-t*.34)).g,g=texture2D(uVoile,vec2(q.x*61.,h*.95-t*.8)).g,f=.46*a+.33*b+mix(.21,.08,min(1.,t*1.4))*g+.06*min(1.,t*1.4);
     float haut=smoothstep(1.,.18,v+(a-.5)*.7),use=.36+.36*smoothstep(.10,1.1,t)*(.55+.8*v)+.10*v,al=smoothstep(use-.06-.10*t,use+.17+.22*t,f+.13*haut)*haut*smoothstep(1.12,.58,t)*mix(.45,1.,smoothstep(.05,.5,t9));al*=mix(.55+.45*smoothstep(.30,.62,g+.25*haut),.8,min(1.,t*1.3))*smoothstep(-.02,.20,v+(a-.5)*.16);if(al<.004)discard;
     vec3 d=vec3(dFdx(f),dFdy(f),0.);vec3 N=normalize(cross(dFdx(l),dFdy(l))),V9=normalize(cameraPosition-l);if(dot(N,V9)<0.)N=-N;N=normalize(N+vec3(b-.5,.35,a-.5)*1.1);float j=dot(N,normalize(uSoleil));
     vec3 c=uSable*(.66+.45*g+.30*a)*(uOmbreC*(1.02+.25*N.y)+uJourC*(.30+.95*max(0.,j)+.55*max(0.,-j)*(1.-al*.6)));c*=mix(.72,1.08,smoothstep(0.,.45,v));gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*al,al*.97);}`})));m.renderOrder=2})
 // ---- Les blocs : vingt-deux plaques de terre battue soulevées autour du creux, puis quarante-quatre débris qui volent et retombent -------------------------------------------------------------------
 const blocs=O.blocs={m:null,dalles:22,vols:44,L:[]}
 naitre(()=>{
  // Une dalle : sept côtés, un dessus plus clair, un dessous de terre.
  const P9=[],K9=[],r=dice(808),n=7,a=[],b=[];for(let i=0;i<n;i++){const u=i/n*tau+r(-.22,.22),q=r(.80,1.12);a.push([q*sin(u),r(.36,.50),q*.82*cos(u)]);b.push([q*.90*sin(u),r(-.62,-.40),q*.74*cos(u)])}const h=[.05,.50,-.04],d=[0,-.62,0],f=(x,y,z,c)=>{P9.push(...x,...y,...z);for(let i=0;i<3;i++)K9.push(...c)}
  for(let i=0;i<n;i++){const j=(i+1)%n;f(a[i],a[j],h,[1,.98,.94]);const k=r(.74,.92);f(b[i],b[j],a[i],[k,k*.92,k*.82]);f(b[j],a[j],a[i],[k,k*.92,k*.82]);f(b[j],b[i],d,[.52,.44,.37])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('color',new T.Float32BufferAttribute(K9,3));g.computeVertexNormals()
  const m=blocs.m=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xbd996e,vertexColors:true}),blocs.dalles+blocs.vols);m.castShadow=m.receiveShadow=true;m.count=0;cacher(m)})
 blocs.naitre=(S,force=1)=>{const L=blocs.L=[],r=alea;for(let i=0;i<blocs.dalles;i++){const h=i/blocs.dalles*tau+r(-.13,.13),d=i%2?r(1.50,1.84):r(1.16,1.40),e=r(.13,.25)*(i%2?.9:1.1);L.push({dalle:1,h,d,e:[e*1.2,e*r(.17,.29),e*r(.95,1.3)],pen:r(.22,.66)*(i%2?.7:1),y:e*r(.02,.16),tw:r(-.6,.6),de:r(0,.07)})}
  for(let i=0;i<blocs.vols;i++){const h=r(tau),v=r(1.6,5.4)*force,e=r(.030,.115)*(i%7?1:1.5);L.push({x:S.x+sin(h)*.7,y:S.sol+.1,z:S.z+cos(h)*.7,u:sin(h)*v,v:r(3.4,8.6),w:cos(h)*v,e:[e*r(.8,1.4),e*r(.30,.75),e*r(.7,1.2)],a:[r(6),r(6),r(6)],b:[r(-7,7),r(-7,7),r(-7,7)]})}}
 blocs.avance=(S,u,d)=>{const m=blocs.m;if(!m||!blocs.L.length)return;m.visible=true;blocs.L.forEach((o,i)=>{
   if(o.dalle){const k=clamp((u-o.de)/.13),s=k<1?ease(k)*1.12:1+.12*Math.exp(-(u-o.de-.13)*9),X=S.x+sin(o.h)*o.d,Z=S.z+cos(o.h)*o.d;pose9.position.set(X,S.sol+(o.y+o.e[1]*.2)*s-(1-k)*.35,Z);pose9.rotation.set(-o.pen*s,o.h,0,'YXZ');pose9.rotateY(o.tw);pose9.scale.set(...o.e)}
   else{if(!o.sol){o.v-=9.8*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;for(let j=0;j<3;j++)o.a[j]+=o.b[j]*d;const g=level(o.x,o.z)+o.e[1]*.5;if(o.y<g&&o.v<0){o.y=g;if(o.v>-1.1){o.sol=1}else{o.v*=-.32;o.u*=.55;o.w*=.55;for(let j=0;j<3;j++)o.b[j]*=.6}}}pose9.position.set(o.x,o.y,o.z);pose9.rotation.set(...o.a,'XYZ');pose9.scale.set(...o.e).multiplyScalar(max(.001,etape(1.3,2.7,camera.position.distanceTo(pose9.position))))}
   pose9.updateMatrix();m.setMatrixAt(i,pose9.matrix)});m.count=blocs.L.length;m.instanceMatrix.needsUpdate=true}
 // L'ombre qui grandit sur le sable avant lui : une tache de plus en plus nette, au ras du sol.
 const ombre9=O.ombre={m:null,u:{uNet:{value:0},uNoirO:{value:0}}}
 naitre(()=>{ombre9.m=cacher(new T.Mesh(new T.CircleGeometry(1,40).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:ombre9.u,vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform float uNet,uNoirO;void main(){float a=atan(q.x,q.y),r=length(q)*(1.+.10*sin(a*2.+.6)+.07*sin(a*5.)*uNet),b=mix(.05,.58,uNet);gl_FragColor=vec4(.10,.045,.05,smoothstep(1.,b,r)*uNoirO);}'})));ombre9.m.renderOrder=1})
 // La chute : l'air qui hurle de plus en plus haut. L'impact : le ventre, le sable qui jaillit, puis la pluie de cailloux.
 forger('chute',1.15,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),c=.03+.30*v*v;a+=(w-a)*c;b+=(a-b)*c;return (b*2.6*(1+.3*sin(u*71))+.16*sin(i*tau/HZ*(1500-820*v)+3*sin(u*39)))*v**1.7}})
 forger('impact',2.6,(x,n,h)=>{let a=0,b=0,c=0,k=0,f=.1,q=0;return (i,u)=>{const w=h();a+=(w-a)*.05;b+=(a-b)*.05;c+=(w-c)*.25;q+=tau*(34+120*Math.exp(-u*16))/HZ;if(h()>.9994-.0009*Math.exp(-(u-.7)*(u-.7)*3)){k=.3+.5*abs(h());f=.012+.03*abs(h())}k*=1-f;return sin(q)*Math.exp(-u*4.2)*1.5+b*Math.exp(-u*3.4)*13+c*Math.exp(-u*7)*.9+a*.75*Math.exp(-u*1.5)*min(1,u*6)+(w-c)*k*.6*min(1,u*3)}},3)
 // Deux partitions, comme pour l'orage. La grande prend son temps : l'ombre grandit, les gradins lèvent la tête, un point brille, fond, et reste suspendu à deux mètres du sable avant de frapper.
 //   ombre : elle se dessine ; regards : le public lève les yeux ; leve : l'œil les suit ; parait : le point brille ; vol : sa hauteur ; tait : le temps se retient ; coup : l'impact ; lent : comme pour l'orage ;
 //   creux, pieds : l'œil monte au-dessus du creux, puis redescend à ses pieds (depuis le coup) ; claque : la cape ; releve, cape, arme, eclat : ce que l'on entend quand il se redresse.
 const NUAGE=64 // à combien de mètres il attend
 const CHUTES={
  serre:{ombre:[0,.30],regards:[.04,.34],leve:[.44,.65],parait:.30,tait:null,coup:1.08,lent:[.30,0,.001,.5,1.32],creux:[.12,1.0],pieds:[.98,1.95],claque:[2.25,2.5,2.6],rais:[2.4,3.1],releve:2.12,cape:2.56,arme:2.72,eclat:2.9,sons:{chute:[.08,1.12],oh:.2},fin:3.5},
  grand:{ombre:[.12,.95],regards:[.35,1.30],leve:[1.06,1.62],parait:1.28,creve:1.79,vol:[[1.28,120],[1.62,84],[1.98,40],[2.24,5.6],[2.36,2.5],[2.77,1.45],[2.84,0]],tait:[2.20,2.36],coup:2.84,lent:[.12,.08,.20,.82,1.75],creux:[.16,1.35],pieds:[1.40,2.85],claque:[5.02,5.22,5.36],rais:[5.16,6.5],releve:4.32,cape:5.10,arme:5.26,eclat:5.58,sons:{chute:[1.26,.98],oh:.62},fin:6.96}}
 // Il tombe bras ouverts, ramène l'écu devant lui au dernier instant et se reçoit derrière, un genou plié, l'arme rejetée en arrière : le bord de l'écu est planté dans le sable, le heaume baissé.
 const FOND={noms:['rx','ry','tx','ty','bas','pz'],
  b:[[2.1,.80,.90,.12],[2.36,.78,.88,.18],[2.78,.80,.80,.24],[2.84,.78,.50,.26],[2.94,.78,.42,.28],[3.14,.78,.50,.26],[4.28,.78,.50,.26],[4.72,.78,.22,.06],[5.14,.70,.04,-.18],[5.62,.62,.50,-.42]],
  a:[[2.1,-1.02,.50,.10],[2.36,-1.02,.52,.06],[2.76,-.76,.48,-.32],[2.84,-.17,.61,-.62],[2.94,-.17,.64,-.63],[3.14,-.17,.61,-.61],[4.3,-.17,.61,-.61],[4.76,-.50,.30,-.48],[5.18,-.66,.16,-.28],[5.66,-.70,.24,-.24]],
  l:[[2.1,-.6,1.1],[2.4,-.7,1.16],[2.84,-2.1,.55],[2.94,-2.14,.44],[3.14,-2.1,.55],[4.28,-2.1,.55],[5.14,-1.06,-.40],[5.66,-.06,1.42]],
  c:[[2.1,-.10,0,-.34,0,0,0],[2.36,-.02,0,-.38,0,0,0],[2.76,.12,.04,-.30,0,0,0],[2.84,-.50,-.06,-.26,0,.385,0],[2.94,-.56,-.06,-.32,0,.42,0],[3.14,-.50,-.06,-.26,0,.385,0],[3.76,-.50,-.06,-.26,0,.385,0],[4.16,-.44,-.06,.30,.10,.38,0],[4.34,-.44,-.06,.30,.10,.38,0],[4.7,-.36,-.03,.22,.08,.27,-.04],[5.14,.01,0,.03,.04,.03,0],[5.5,.13,0,.15,.04,0,0],[5.76,.09,0,.10,.06,.01,0]],
  s:[[0,-.02,-.10,.02,.14],[2.76,-.10,-.30,.10,.34],[4.82,-.07,-.06,.07,.14]]}
 // Ce que la grande ajoute : les yeux qui s'ouvrent sous le heaume baissé, les deux temps du redressement, un cœur pendant que rien ne bouge.
 const tomber=(p,S,X)=>{
  tenir(p,FOND,X);const Q=CHUTES.grand,u=X-Q.coup;if(p.weapon==='axe'&&p.mise9){const w=etape(5.15,5.6,X);p.mise9.b[0]+=.07*w;if(p.point)p.point[0]-=.35*w} // un fer large se tient un peu plus loin du heaume
  if(p.lids)p.oeil11=u<0?1:X<3.96?0:X<4.08?1.8*ease((X-3.96)/.12):1+.8*Math.exp(-(X-4.08)*4)
  S.une('air',.05,()=>foley(700,1150,1.2,.07));S.une('coeur',2.42,()=>parade.son.coeur(.6));S.une('coeur2',3.42,()=>parade.son.coeur(.5));S.une('yeux',3.98,()=>{tone(196,392,.5,'sine',.12);tone(587,1175,.45,'sine',.04)});S.une('genou',4.68,()=>{boum(70,.24,.36);foley(1300,300,.22,.2);poussiere(S.x,S.z,{n:8,v:1.2,taille:.30,force:.4,haut:.25,rayon:.4})})}
 const chute9=(Q,{T,bref,dit,seul,film,geste})=>({T,bref,dit,seul,film,Q,
  debut(p,S){O.debut(p,S);S.suite=0;p.floor=S.sol+70;if(couronne.m){couronne.m.position.set(S.x,S.sol,S.z);couronne.m.rotation.y=alea(tau)}blocs.L=[];if(ombre9.m){ombre9.m.position.set(S.x,S.sol+.024,S.z);ombre9.m.rotation.y=S.h}},
  pas(p,S,X,d){
   const F=S.feu9,q=clamp(X/Q.coup),apres=X>=Q.coup,u=X-Q.coup,vol=apres?0:Q.vol?piste(Q.vol,X)[0]:70*(1-q**1.55),tait=Q.tait?etape(...Q.tait,X)*(apres?0:1):0;geste?.(p,S,X,d)
   {const [v,a0,a1,b0,b1]=Q.lent;O.rythme=apres?mix(mix(1.15,v,etape(a0,a1,u)),1,etape(b0,b1,u)):mix(1,.12,tait)}if(!geste&&apres)O.rythme=mix(Q.lent[0],1,etape(Q.lent[3],Q.lent[4],u));if(apres)S.suite+=d*O.rythme;if(geste)S.lent=apres?max(.22,min(1,O.rythme)):mix(1,.30,tait);const w=geste?S.suite:max(0,u) // w : le temps écoulé depuis le coup, tel que le sable le vit
   p.floor=S.sol+vol;p.root.visible=X>Q.parait;p.shadow.visible=apres
   const k=etape(-.02,.04,u),e=apres?Math.exp(-u*7):0;Object.assign(F,{hemi:mix(.86,.92,k)*(1-.22*tait),soleil:(1.12+.25*e)*(1-.30*tait),froid:.9,teinte:0,expo:1.02+.10*e*(doux?.3:1),reflet:1,roulis:X>Q.parait+.32&&!apres?.05*sin(X*31)*q*(1-tait):(apres?.03*e*sin(X*70):0)})
   F.lampes=[apres?[S.x-.9*sin(S.h),S.sol+.5,S.z-.9*cos(S.h),0xffa860,9*e,7]:[p.x,p.floor-.3,p.z,0xff9a4a,3.5*q,5]]
   poudre.u.uLampe.value.set(S.x,S.sol+.4,S.z,.5);poudre.u.uLampeC.value.set(1.4,.75,.35).multiplyScalar(1.6*e);jourGrains(1.25,.85);poudre.u.uVentP.value.set(1.5,0,-.6)
   // En grand, un nuage l'attend là-haut : sa lueur le dore par-dessus, puis il le crève : sous l'éclat, les volutes du milieu laissent la place à une couronne qui s'ouvre, et le trou reste.
   if(geste&&!apres){
    const la=S.sol+NUAGE;if(vol>4){poudre.u.uLampe.value.set(p.x,max(la-3,p.floor),p.z,.006);poudre.u.uLampeC.value.set(2.3,1.35,.55).multiplyScalar(etape(Q.parait,Q.parait+.3,X)*(1-etape(Q.creve+.10,Q.creve+.42,X)))}
    if(!S.nue16&&X>.5){const W=poudre,L=S.nue16=[];for(let i=0;i<54;i++){const c9=i<20,h=c9?i*2.399:i*2.399+alea(.5),r=c9?6.5*sqrt(i/20):mix(8,25,sqrt((i-20)/33))+alea(-1,1);if(c9&&W.A)L.push((W.fixes+W.libre)*4);jette(4,S.x+sin(h)*r,la+(c9?alea(-.8,.8):alea(-2.6,2.2)),S.z+cos(h)*r*.8,alea(-.4,.4),0,alea(-.4,.4),c9?alea(7,8.5):alea(8,12),c9?7:6.4,0xffffff,{w:1,p:0,dans:-.45,ton:1.3})}}
    S.une('creve',Q.creve,()=>{const W=poudre;if(W.A&&S.nue16){for(const i of S.nue16)W.A[0].array[i+3]=1e6;W.sale=true}jette(6,p.x,la,p.z,0,0,0,15,.34,0xffe2b0,{w:.9});foley(420,1500,.45,.22);foley(1800,300,.35,.12);for(let i=0;i<30;i++){const h=i/30*tau+alea(.2),v=alea(15,34);jette(4,p.x+sin(h)*2.2,la+alea(-1,1),p.z+cos(h)*2.2,sin(h)*v,alea(-7,2),cos(h)*v,alea(2.6,4.4),alea(.9,1.5),0xffffff,{w:.85,p:0,ton:1.2})}for(let i=0;i<14;i++)jette(4,p.x+alea(-1.2,1.2),la-alea(1,3),p.z+alea(-1.2,1.2),alea(-2,2),-alea(18,46),alea(-2,2),alea(1.6,2.8),alea(.5,.9),0xffffff,{w:.7,p:0,ton:1.2})})}
   if(p.vent9){const claque=.62*etape(Q.claque[0],Q.claque[1],X)*Math.exp(-max(0,X-Q.claque[2])*.8);p.vent9[0]=apres?1.15*Math.exp(-w*1.5)+.16+claque:1.25;p.vent9[1]=apres?.35*sin(X*2.4):.3*sin(X*19);p.vent9[2]=apres?1+2.2*Math.exp(-w*1.2)+1.6*claque:3.2;chevelure.vent=S.crins9+(apres?1.6*Math.exp(-w)+claque:3);p.cime9=apres?[.50*Math.exp(-w*2.4)*cos(w*9)+.30*claque*(1+.4*sin(X*8)),.10*claque*sin(X*5)]:[-.42*(1-.5*tait),.08*sin(X*23)*(1-tait)]}
   leve9.value=apres?1-etape(0,.35,u):etape(...Q.regards,X);tribunes.chut=geste?X<Q.arme?1:0:apres?0:1;clameur(geste?X<Q.arme?.15:1.7:apres?1.5:.2);rafale.value.set(S.x,S.z,apres?w*24:-9,apres?1.35*Math.exp(-w*1.5):0)
   S.passe9('chute',Q.sons.chute[0],()=>{S.sif=O.jouer('chute',{gain:.8,vitesse:Q.sons.chute[1]})});S.passe9('oh',Q.sons.oh,()=>{foley(500,900,.5,.12)});if(Q.tait)S.une('tait',Q.tait[0]+.04,()=>S.sif?.taire(.12))
   // L'ombre grandit, le sable frémit et se couche ; un point brille là-haut, puis fond, sa traîne derrière lui.
   if(ombre9.m){ombre9.m.visible=!apres;const s=mix(.50,1.65,q**.8);ombre9.m.scale.set(s,1,s*.86);ombre9.u.uNet.value=q;ombre9.u.uNoirO.value=.86*etape(...Q.ombre,X)}
   if(!apres){S.fr=(S.fr||0)+d*(20+150*q*q)*(1+2.2*tait);while(S.fr>1){S.fr--;const h=alea(tau),r=alea(.2,2.4),v=alea(.2,1.6)*q*(1+tait);jette(5,S.x+sin(h)*r,S.sol+.02,S.z+cos(h)*r,sin(h)*v,alea(.3,1.8)*q,cos(h)*v,alea(.008,.02),alea(.25,.5),0xc99c64,{w:S.sol});if(X>Q.parait+.3&&Math.random()<.16)jette(4,S.x+sin(h)*r,S.sol+.1,S.z+cos(h)*r,sin(h)*2.6*q,.1,cos(h)*2.6*q,alea(.16,.3),alea(.3,.5),0xd9b888,{w:.30,p:.2})}}
   if(traine.m){const f=apres?(doux?.35:.8)*Math.exp(-u*11):etape(Q.parait,Q.parait+.30,X)*(1-.62*tait*(1-etape(Q.coup-.07,Q.coup,X)));traine.m.visible=X>Q.parait&&f>.02;traine.m.position.set(p.x,p.floor,p.z);traine.m.scale.set(1.15,1.05,1.15);traine.u.uForce.value=f}
   if(!apres&&X>Q.parait+.04){S.va=(S.va||0)+d*170*(1-.8*tait);while(S.va>1){S.va--;jette(4,p.x+alea(-.35,.35),p.floor+1.3+alea(0,100*d*(1-tait)),p.z+alea(-.35,.35),alea(-.4,.4),alea(-1.5,.3),alea(-.4,.4),alea(.5,1.05),alea(.8,1.4),0xf2e6d2,{w:.42,p:.08})}}
   if(!apres&&X>Q.parait&&vol>5&&(S.et=(S.et||0)-d)<0){S.et=.05;jette(8,p.x,p.floor+.4,p.z,0,0,0,geste?mix(1.6,5.2,clamp(vol/90)):mix(4.2,1.8,q),.09,0xfff0d0,{w:.55*(1-q*.4)})}
   S.une('choc',Q.coup,()=>{
    S.sif?.taire(.05);O.jouer('impact',{gain:1});boum(44,.6,1.0);foley(1800,240,.5,.35);secousse(2.4);if(typeof cohue==='object'&&cohue.saut)Object.assign(cohue.saut,{t,f:1,h:S.h});if(!geste){cheer(1.9);tribunes.ola.prete=0;tribunes.lancerOla?.()} // dans la grande, ils sursautent, puis se taisent : ils n'éclateront que lorsqu'il lèvera l'arme
    trace.poser(2,S.x,S.z,S.h,2.9);blocs.naitre(S);onde(S.x,S.z,5.2,.95);onde(S.x,S.z,2.6,.9)
    jette(6,S.x,S.sol+.5,S.z,0,0,0,doux?1.6:3.0,.16,0xffd9a0,{w:.75});const sable=[0xe0b880,0xd2a468,0xc4935a,0xb58350]
    for(let i=0;i<230;i++){const h=alea(tau),v=alea(.8,5.6);jette(5,S.x+sin(h)*.8,S.sol+.05,S.z+cos(h)*.8,sin(h)*v,alea(2.2,8.2),cos(h)*v,alea(.006,.017),alea(1.1,1.9),sable[i%4],{w:S.sol})}
    for(let i=0;i<34;i++){const h=i/34*tau+alea(.2),v=alea(4.2,8.2);jette(4,S.x+sin(h)*.9,S.sol+.24,S.z+cos(h)*.9,sin(h)*v,alea(.1,.6),cos(h)*v,alea(.55,1.0),alea(1.1,1.8),0xdcbb8c,{w:.62,p:.25})}
    for(let i=0;i<30;i++){const h=alea(tau),v=alea(.3,1.8);jette(4,S.x+sin(h)*.7,S.sol+alea(.3,1.0),S.z+cos(h)*.7,sin(h)*v,alea(.8,2.6),cos(h)*v,alea(.55,1.05),alea(1.5,2.6),0xe2c69a,{w:.46,p:.30})}
    for(let i=0;i<30;i++){const h=alea(tau),v=alea(2,6.5);jette(2,S.x+sin(h)*.5,S.sol+.06,S.z+cos(h)*.5,sin(h)*v,alea(1,4),cos(h)*v,alea(.010,.018),alea(.35,.8),0xffc27a,{w:S.sol})}})
   if(apres){const s=S.s9=(S.s9||0)+d*O.rythme,r9=geste?min(1,O.rythme):1;trace.u.uFront.value=etape(0,.22,u);trace.u.uChaud.value=.8*Math.exp(-u*(geste?1.1:2.2));trace.u.uLueur.value.set(0,0,0);blocs.avance(S,u,d*O.rythme);if(couronne.m){const c=s*2.1;couronne.m.visible=c<1.2;couronne.u.uTau.value=c}
    if(X<Q.fin){S.po=(S.po||0)+d*34*r9;while(S.po>1){S.po--;const h=alea(tau),r=alea(.7,3.2),loin9=cos(h-S.h)>0?1:.72;jette(4,S.x+sin(h)*r,S.sol+alea(.15,.6)*loin9,S.z+cos(h)*r,alea(-.25,.25),alea(.05,.35)*loin9,alea(-.25,.25),alea(.65,1.25)*loin9,alea(1.4,2.3),0xf4d8aa,{w:.44*loin9*(geste?1-.5*etape(...Q.rais,X):1),p:.14,ton:1.12});jette(3,S.x+sin(h)*r,S.sol+alea(.3,2.2),S.z+cos(h)*r,alea(-.2,.2),alea(-.05,.25),alea(-.2,.2),alea(.008,.016),alea(1,1.8),0xffe2a8,{p:.1})}}
    rais.poser(1,S.x,S.sol,S.z,0,(geste?.16:.13)*etape(.12,.7,u)*(1-.55*etape(...Q.rais,X)),[ciel.commun.uSoleil.value.x,ciel.commun.uSoleil.value.y,ciel.commun.uSoleil.value.z]);
    S.une('releve',Q.releve,()=>{foley(900,260,.34,.26);foley(500,160,.5,.18);tone(110,165,.6,'triangle',.05)});S.une('cape',Q.cape,()=>foley(1100,260,.30,.30));S.une('arme',Q.arme,()=>{foley(2600,420,.24,.24);tone(1320,1290,.6,'sine',.04);cheer(geste?1.9:1.2);if(geste){tribunes.ola.prete=0;tribunes.lancerOla?.()}});S.une('eclat',Q.eclat,()=>{if(p.armed){const b=bout(p,1);jette(8,b.x,b.y,b.z,0,0,0,1.2,.36,0xfff0d0,{w:.8})}})}
   O.pas(p,S,X,d)
  },
  vue(p,S,X){
   // Une seule prise : l'ombre qui grandit sur le sable, la foule au-dessus qui lève la tête ; l'œil la suit vers le ciel, trouve le point qui brille, redescend avec lui jusque dans le choc ;
   // puis il monte à travers la poussière, voit le creux et les plaques soulevées, et finit à ses pieds quand il se redresse.
   const c=S.cote9||0,PH=-.24,o={x:S.x,z:S.z,h:S.h,floor:S.sol},u=X-Q.coup,recul9=geste?7.3:8.1,loin=recul9/(1+.56*clamp((1.2-camera.aspect)/.75));if(u<0){ // écran debout : le cadre recule déjà de lui-même
    const k=ease(X/Q.coup),D=mix(4.5,min(recul9,loin),k),y=mix(1.45,.42,k),leve=max(Q.leve[0],S.t0+.26),m=etape(leve,leve+Q.leve[1]-Q.leve[0],X),pend=Q.tait?etape(Q.tait[0]-.02,Q.tait[1]+.06,X):0,bas=atan2(.98-y,D),haut=atan2(1.05-y+(p.floor-S.sol)*mix(mix(1.05,1,k),.40,pend),D),v=mix(bas,haut,m),r=P.cadre(o,{phi:PH,D,y,vise:1,f:mix(mix(46,38,m),mix(47,52,pend),ease(Q.tait?lisse(Q.tait[0]-.14,Q.tait[0]+.06,X):lisse(Q.coup-.28,Q.coup-.08,X))),cote:c*.35});return {oeil:r.p,but:[r.c[0],S.sol+y+Math.tan(v)*hypot(r.c[0]-r.p[0],r.c[2]-r.p[2]),r.c[2]],f:r.f}}
   const k=etape(...Q.creux,u),j=etape(...Q.pieds,u),r=pulse(u,0,.02,.14)*(doux?0:1);return {phi:mix(mix(PH,-.44,k),-.38,j),D:mix(mix(min(recul9,loin),5.7,k),5.0,j)+.7*r,y:mix(mix(.42,2.05,k),.44,j),vise:mix(mix(1.05,.66,k),1.50,j),f:mix(mix(Q.tait?mix(52,47,etape(0,.3,u)):47,46,k),43,j)+7*r,cote:c*mix(.35,.95,max(k*.7,j))}},
  fin(p,S){p.oeil11=undefined;p.root.visible=true;p.shadow.visible=true;for(const m of [traine.m,couronne.m,ombre9.m])if(m)m.visible=false;O.fin(p,S)}})
 L.ciel={name:'Tombé du ciel',price:320,note:'Ton ombre d’abord. Puis toi, et la lice se soulève.',
  ...chute9(CHUTES.grand,{T:6.84,bref:.2,dit:CHUTES.grand.coup+.42,seul:1.0,geste:tomber,film:film([0,{}],[6.84,{}])}),
  court:chute9(CHUTES.serre,{T:3.4,bref:.34,dit:1.42,seul:.20,
   film:film([0,{a:[-.80,.86,.16],b:[.80,.90,.12],l:[-.6,1.1],c:{rx:-.10,tx:-.34},s:[-.02,-.10,.02,.14]}],[.96,{a:[-.86,.72,.24],b:[.40,.20,-.46],l:[-1.6,.35],c:{rx:-.24,tx:-.30}}],[1.08,{v:1,a:[-.80,.46,.34],b:[.24,-.17,-.60],l:[-2.05,.10],c:{bas:.385,rx:-.56,tx:-.34,ry:-.08},s:[-.10,-.30,.10,.34]}],[1.92,{c:{tx:-.30}}],[2.12,{c:{tx:.26}}],[2.52,{a:[-.66,.16,-.22],b:[.66,.12,-.26],l:[-.95,-.30],c:{bas:.03,rx:.04,tx:.02,ry:0},s:[-.05,-.06,.05,.12]}],[2.88,{a:[-.74,.30,-.06],b:[.50,.96,-.28],l:[.06,1.36],c:{rx:.10,tx:.12,bas:0}}],[3.4,{}])})}
}
//@@ reveils.js
'use strict'
// Les réveils. Trois entrées refaites de zéro, comme des bandes-annonces de trois secondes : l'attente, la montée, le point d'orgue, l'image finale.
// Ici : les outils communs (plans de caméra, lumières, rais, ralenti, sons) et « La statue s'éveille ». La nuée est dans corbeaux.js, le manteau dans manteau.js.
// Tout naît en coulisse et dort caché. Sans carte graphique, les anciennes entrées de pompes.js restent en place.
const reveils={}
{
 let O11=null
 const R9=reveils,A=apparat,L=entrees9,{film,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}=A.outils
 // ---- Le temps ------------------------------------------------------------------------------------------------
 // Un ralenti : liste [instant, vitesse] ; rend le temps écoulé pour ce qui vole. Rangé d'avance, il ne dépend pas du nombre d'images.
 R9.ralenti=(K,fin=6)=>{const n=fin*120,Q=new Float32Array(n+1);for(let i=1;i<=n;i++){const x=(i-.5)/120;let k=0;while(k<K.length-2&&x>K[k+1][0])k++;const [x0,v0]=K[k],[x1,v1]=K[k+1];Q[i]=Q[i-1]+mix(v0,v1,ease((x-x0)/max(1e-4,x1-x0)))/120}return x=>{if(x<=0)return x*K[0][1];const u=min(n-1e-3,x*120),i=floor(u);return mix(Q[i],Q[i+1],u-i)}}
 // ---- Les plans -----------------------------------------------------------------------------------------------
 // De S vers le monde : s à sa droite, f devant lui, y au-dessus du sable.
 R9.la=(S,s,f,y=0)=>[S.x-f*sin(S.h)+s*cos(S.h),S.sol+y,S.z-f*cos(S.h)-s*sin(S.h)]
 // Des plans qui se suivent : [jusqu'à quand, (u, X) => vue]. Une vue : { phi, D, y, vise, cote, f } comme P.cadre, ou { oeil:[s,f,y], vers:[s,f,y], f }.
 // En hauteur (téléphone debout), l'œil recule et le sujet revient au milieu.
 R9.vues=(...K)=>(p,S,X)=>{
  let i=0;while(i<K.length-1&&X>=K[i][0])i++;const de=i?K[i-1][0]:0,v=K[i][1](clamp((X-de)/(K[i][0]-de)),X,p,S);if(!v.de)return v
  const haut=clamp((1.2-camera.aspect)/.75),k=1+(v.large??.42)*haut,[s,f,y]=v.de,[s1,f1,y1]=v.a,c=(v.cote||0)*(1-haut),L9=hypot(s-s1,f-f1)||1,o=R9.la(S,mix(s1,s,k),mix(f1,f,k),mix(y1,y,k)),d=R9.la(S,s1-c*(f-f1)/L9,f1+c*(s-s1)/L9,y1)
  return {oeil:o,but:d,f:v.f}
 }
 // Où sera l'œil pour la vue que l'on vient de choisir. Le jeu a posé sa propre caméra juste avant : c'est celle-ci qui compte, pas l'autre.
 R9.oeil=V();R9.cadrer=(S,r)=>{const q=r.oeil?{p:r.oeil,c:r.but}:presente.cadre({x:S.x,z:S.z,h:S.h,floor:S.sol},{cote:S.cote9??-.6,...r});R9.oeil.set(...q.p);return q}
 // ---- Les lumières --------------------------------------------------------------------------------------------
 // Deux petites lampes déjà comptées par toutes les matières : la sienne, et celle de qui n'est pas à l'image. On les déplace, on n'en ajoute jamais.
 let veille=null;const lampe=(p,k)=>k?b!==p&&b.root.visible?b.accents.lamp:(veille??=world.children.filter(o=>o.isPointLight))[0]:p.accents.lamp
 R9.eclaire=(p,S,k,couleur,force,s,f,y,portee=5)=>{const l=lampe(p,k);if(!l)return;const q=R9.la(S,s,f,y);l.color.setHex(couleur);l.intensity=force;l.distance=portee;l.position.set(...q);if(l.parent!==world){l.parent.updateWorldMatrix(true,false);l.parent.worldToLocal(l.position)}S.lampes=1}
 R9.eteint=(p,S)=>{if(!S.lampes)return;for(const k of [0,1]){const l=lampe(p,k);if(!l)continue;l.intensity=0;if(l.parent===world){l.color.setHex(0);l.distance=1;l.position.set(0,0,0)}else{l.color.setHex(0xffad33);l.distance=3.8;l.position.set(0,1,-1.03)}}}
 // Avec moins d'effets demandés (gentle) : ni secousse ni éclair.
 const doux=typeof gentle!=='undefined'&&!!gentle
 R9.doux=doux;R9.lune=(n,j)=>{A.nuit=n;A.jour=doux?min(j,1.04):j};R9.secoue=v=>secousse(doux?0:v)
 // ---- Les rais ------------------------------------------------------------------------------------------------
 // Des nappes de lumière où danse la poussière : six bandes croisées, un seul appel. De (haut) à (bas), larges de l0 puis l1.
 const rais={value:0},teinteR={value:new T.Color(1,.8,.5)},heure={value:0}
 if(riche)coulisses.file.push(()=>{
  const g=new T.BufferGeometry(),n=6,P=new Float32Array(n*12),U=[],I=[];for(let i=0;i<n;i++){U.push(0,0,1,0,1,1,0,1);const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=R9.rayons=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false,uniforms:{uVoile:ciel.commun.uVoile,t9:heure,force:rais,teinte:teinteR},vertexShader:'varying vec2 q;varying vec3 l;varying float z;void main(){q=uv;l=position;vec4 v=modelViewMatrix*vec4(position,1.);z=-v.z;gl_Position=projectionMatrix*v;}',
   fragmentShader:'varying vec2 q;varying vec3 l;varying float z;uniform sampler2D uVoile;uniform float t9,force;uniform vec3 teinte;void main(){float n=texture2D(uVoile,vec2(l.x*.10+l.z*.08+t9*.02,l.y*.13-t9*.03)).r,r=texture2D(uVoile,vec2(q.x*.30+l.x*.02,.37+t9*.004)).r;float a=smoothstep(0.,.35,q.x)*smoothstep(1.,.65,q.x)*smoothstep(1.,.35,q.y)*smoothstep(0.,.22,q.y)*(.35+.9*n)*smoothstep(.28,.66,r)*smoothstep(.4,1.6,z);gl_FragColor=vec4(teinte*a*force,1.);}'}));m.frustumCulled=false;m.renderOrder=5;m.visible=false;world.add(m)})
 // K : six bandes [haut (s,f,y), bas (s,f,y), demi-largeur en haut, en bas], posées face à l'œil.
 R9.rayonne=(S,K,force,couleur=0xffc878)=>{const m=R9.rayons;if(!m)return;m.visible=force>.004;if(!m.visible)return;rais.value=force;teinteR.value.setHex(couleur);heure.value=t%3600;const P=m.geometry.attributes.position.array,o=R9.oeil;P.fill(0);K.slice(0,6).forEach(([h,d,l0,l1],i)=>{const a=R9.la(S,...h),b9=R9.la(S,...d),v=V(b9[0]-a[0],b9[1]-a[1],b9[2]-a[2]),w=V(o.x-a[0],o.y-a[1],o.z-a[2]).cross(v).normalize();[[a,-l0],[a,l0],[b9,l1],[b9,-l1]].forEach(([q,l],j)=>{P[i*12+j*3]=q[0]+w.x*l;P[i*12+j*3+1]=q[1]+w.y*l;P[i*12+j*3+2]=q[2]+w.z*l})});m.geometry.attributes.position.needsUpdate=true}
 // ---- Qui se cache --------------------------------------------------------------------------------------------
 // Son ombre au sol se retire avec lui : on la réduit, on ne l'éteint pas (la présentation la veut visible).
 // Rien qu'une silhouette : l'armure devient noire et mate, la cape aussi ; puis ses couleurs reviennent.
 const ombreux=new T.MeshLambertMaterial({color:0x06070c,side:T.DoubleSide})
 R9.noircir=(p,S)=>{const u=p.cloak.userData;S.pal=u.palette.map(v=>v.clone());S.motif=u.motif.value;u.palette.forEach(v=>v.set(.0035,.0045,.010,.06));u.motif.value=0;S.mats=[];p.cape.traverse(m=>{if(m.isMesh&&m.visible){S.mats.push([m,m.material]);m.material=ombreux}})}
 R9.eclaircir=(p,S)=>{if(!S.pal)return;const u=p.cloak.userData;u.palette.forEach((v,i)=>v.copy(S.pal[i]));u.motif.value=S.motif;S.pal=null;for(const [m,q] of S.mats)m.material=q;S.mats=[]}
 R9.cache=(p,oui)=>{p.root.visible=!oui;p.shadow.visible=true;p.shadow.scale.setScalar(oui?.001:1)}
 // ---- Les sons, forgés sur place (pas.js) -----------------------------------------------------------------------
 {const {mouler,mode,souffle,masse,al,chance,F}=grenier,tirer=(k,e=.5)=>k*al(1-e,1+e)
  // Le corbeau : une voix pleine d'harmoniques, hachée soixante-dix fois par seconde.
  mouler('croa',.44,.085,4,x=>{const n=floor(al(.27,.36)*F),f0=al(318,372),r=al(60,74),K=[.5,.9,1,.85,.62,.45,.32,.2];let p=0;for(let i=0;i<n;i++){const u=i/n;p+=tau*f0*(1+.17*sin(PI*u)-.14*u)/F;let y=0;for(let k=0;k<8;k++)y+=K[k]*sin((k+1)*p+k*k*.3);x[i]+=min(1,u*16)*Math.pow(1-u,.6)*(.34+.66*(.5+.5*sin(tau*r*i/F+.7*sin(p*.5))))*y*.24}souffle(x,0,{a:.012,d:.10,lo:900,hi:3300,k:.7,rude:r})})
  // Deux cents ailes : une foule de souffles courts, serrés, sans mesure.
  mouler('nuee',1.3,.05,3,x=>{for(let i=0;i<46;i++){const q=al(0,1.12);souffle(x,q,{a:al(.006,.014),d:al(.012,.024),lo:al(160,340),hi:al(900,2100),k:tirer(1)*sin(PI*min(1,.12+q*.8))})}})
  mouler('grondement',1.7,.09,2,x=>{souffle(x,0,{a:.5,d:.32,lo:26,hi:150,k:3.2,rude:11});souffle(x,.1,{a:.4,d:.3,lo:300,hi:1300,k:.35,n:260});masse(x,0,58,40,.5,.8)})
  // La pierre qui se fend : quelques coups secs, très proches, et le grain qui coule derrière.
  mouler('fissure',.4,.085,6,x=>{let q=0;for(let i=0,n=3+floor(al(0,3.9));i<n;i++){const b=al(240,620);mode(x,q,b,al(.008,.02),tirer(1));mode(x,q,b*al(2.3,3.4),al(.004,.01),tirer(.8));mode(x,q,al(2200,4200),al(.002,.004),tirer(.5));souffle(x,q,{a:.0003,d:al(.0016,.004),lo:900,hi:7000,k:tirer(2)});q+=al(.006,.034)}souffle(x,.02,{a:.02,d:.06,lo:1400,hi:5200,k:.8,n:420})})
  mouler('eboulis',1.25,.10,3,x=>{masse(x,0,120,52,.09,1.6);souffle(x,0,{a:.002,d:.05,lo:120,hi:2600,k:2.4});for(let i=0;i<44;i++){const q=1.05*al(0,1)**1.7,k=tirer(.8)*(1-q*.7),b=al(300,1500);mode(x,q,b,al(.004,.013),k);mode(x,q,b*al(1.8,2.7),al(.003,.007),k*.6);souffle(x,q,{a:.0003,d:.002,lo:1200,hi:6000,k:k*.9});if(chance(.18))masse(x,q,al(110,170),70,.03,k)}souffle(x,.1,{a:.1,d:.22,lo:1800,hi:5000,k:.5,n:700})})
  // Le velours : un grand souffle sourd qui bat, puis le claquement du bord.
  mouler('velours',.9,.075,3,x=>{for(let i=0;i<9;i++){const u=i/8;souffle(x,u*.52,{a:.05,d:.05,lo:110+160*sin(PI*u),hi:500+1700*sin(PI*u),k:(.4+1.2*sin(PI*u))*tirer(1,.2),rude:al(15,24)})}})
  mouler('claque11',.3,.085,4,x=>{souffle(x,0,{a:.0012,d:.012,lo:260,hi:4200,k:2.6});masse(x,0,170,80,.02,1);let q=al(.035,.05);for(let i=0;i<3;i++){souffle(x,q,{a:.004,d:.014,lo:240,hi:2400,k:1.1/(1+i)});q+=al(.03,.05)}})
 }
 R9.bruit=(k,o)=>grenier.moules?.[k]?grenier.voix(k,o):null
 // ---- Prêt avant l'heure ----------------------------------------------------------------------------------------
 // Au menu et entre les manches, un petit geste à la fois : les sons se forgent, les blasons se brodent et se gravent.
 // Seulement ce que les deux du prochain duel vont montrer. Vrai tant qu'il reste à faire.
 const sons={corbeaux:['croa','nuee'],statue:['grondement','fissure','eboulis'],cape:['velours','claque11']}
 R9.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9)if(sons[k]){if(sons[k].some(q=>grenier.garnir?.(q)))return true;if(k==='statue'&&O11?.graver(p))return true;if(k==='cape'&&manteau.objets?.peindre(p))return true}return false}
 if(riche&&layered){
  coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&R9.loger()})
  listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(R9.loger())yield})(),'reveils')})
  // À l'étal d'Aubin, tout se fait derrière le voile noir.
  for(const k in sons){const d0=()=>{if(veiled)while(R9.loger([[a,k]]));};R9.voile=Object.assign(R9.voile||{},{[k]:d0})}
 }
 R9.riche=riche
 // Où l'écriteau laisse de la place : la présentation le dit à la vue, les plans d'ici s'en servent aussi.
 {const v0=A.vue;A.vue=(p,x,cote)=>{if(A.en)A.en.cote9=cote;return v0(p,x,cote)}}

 // ---- La pierre ------------------------------------------------------------------------------------------------
 // Un vieux granit, dans la nuance de l'armure qu'il cache (uN) : veines, grain, coulures de pluie, mousse où l'eau dort, ronds de lichen, fêlures. Il se pose dans la matière même de
 // l'armure (et de la cape), avec deux fronts : des fêlures de lumière qui montent, puis la gangue qui saute plaque par plaque et rend la couleur.
 //   uG : x part de pierre, y hauteur où en sont les fêlures, z rayon où en est l'éclatement (depuis la poitrine), w lueur.
 //   uM : x mousse, y salissure, z doigt levé, w enflure de la gangue. uT : couleur de la lumière. decalG : où se tient chaque pièce.
 const uG={value:new T.Vector4(1,-9,-9,0)},uM={value:new T.Vector4(.5,1,0,0)},uT={value:new T.Color(1,.47,.10)},uN={value:V(1,1,1)},uV={value:Array.from({length:6},()=>V(0,-9,0))},uVf={value:new T.Vector2(-1,0)},decalG={value:Array.from({length:24},()=>V())}
 R9.gangue={uG,uM,uT,uN,uV,uVf,decalG}
 const pierreGLSL=`uniform vec4 uG,uM;uniform vec3 uT,uN,uV[6];uniform vec2 uVf;varying vec3 vG,vGn;varying float vGc,vGa;
  float hG(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  vec3 h3G(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
  vec4 nG(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),v=6.*f*(1.-f);float a=hG(i),b=hG(i+vec3(1,0,0)),c=hG(i+vec3(0,1,0)),d=hG(i+vec3(1,1,0)),e=hG(i+vec3(0,0,1)),g=hG(i+vec3(1,0,1)),h=hG(i+vec3(0,1,1)),k=hG(i+vec3(1,1,1));
   float x0=mix(a,b,u.x),x1=mix(c,d,u.x),x2=mix(e,g,u.x),x3=mix(h,k,u.x),y0=mix(x0,x1,u.y),y1=mix(x2,x3,u.y);
   return vec4(v*vec3(mix(mix(b-a,d-c,u.y),mix(g-e,k-h,u.y),u.z),mix(x1-x0,x3-x2,u.z),y1-y0),mix(y0,y1,u.z));}
  // La plaque où l'on est : distance à sa fêlure, hasard, et vers où elle est.
  vec2 plaqueG(vec3 p,out vec3 qui){vec3 b=floor(p-.5);float d1=9.,d2=9.;vec3 m=vec3(0.),n=vec3(0.);qui=vec3(0.);for(int i=0;i<8;i++){vec3 c=b+vec3(mod(float(i),2.),mod(floor(float(i)*.5),2.),floor(float(i)*.25)),o=c+.5+(h3G(c)-.5)*.78,r=o-p;float d=dot(r,r);if(d<d1){d2=d1;n=m;d1=d;m=r;qui=o;}else if(d<d2){d2=d;n=r;}}
   return vec2(d2>8.?.5:dot(.5*(m+n),normalize(n-m+1e-5)),hG(floor(qui*7.+3.)));}
  // Les cristaux du granit : dans quel grain l'on est (son penchant, son hasard).
  vec4 grainG(vec3 p){vec3 b=floor(p-.5),m=vec3(0.),q=vec3(0.);float d1=9.;for(int i=0;i<8;i++){vec3 c=b+vec3(mod(float(i),2.),mod(floor(float(i)*.5),2.),floor(float(i)*.25)),r=c+.5+(h3G(c)-.5)*.95-p;float d=dot(r,r);if(d<d1){d1=d;m=r;q=c;}}return vec4(m,hG(q+7.));}
  // Rend la couleur de la pierre ; pente : son relief ; mouille : ce qui brille.
  vec3 pierreG(vec3 q,vec3 N,float creux,out vec3 pente,out float mouille){
   float pas=length(fwidth(q)),fin=1.-smoothstep(.0016,.006,pas),moyen=1.-smoothstep(.006,.022,pas);vec4 a=nG(q*2.6+3.),b=nG(q*7.3+11.),c=nG(q*21.),d=vec4(0.,0.,0.,.5),g9=d;if(pas<.007)d=nG(q*74.);float ras=1.-smoothstep(.0016,.0042,pas);if(ras>0.)g9=grainG(q*vec3(168.)+.6*c.xyz);
   vec3 col=mix(vec3(.300,.292,.280),vec3(.50,.482,.445),a.w*.55+b.w*.45);col*=.84+.34*c.w;
   float x=dot(q,vec3(9.1,13.7,6.3))+5.2*a.w+2.4*b.w,v1=1.-abs(sin(x)),v2=1.-abs(sin(x*1.7+q.y*9.+4.*b.w));v1=pow(v1,9.)*smoothstep(.35,.7,a.w);v2=pow(v2,22.)*smoothstep(.62,.40,b.w);col=mix(col,vec3(.20,.20,.215),v1*.62);col=mix(col,vec3(.70,.665,.60),v2*.55);
   col*=mix(1.,.72+.58*d.w,fin);col=mix(col,vec3(.12,.12,.125),smoothstep(.80,.90,d.w)*fin*.45);
   {float k9=g9.w;vec3 t9=k9<.13?vec3(.26,.26,.28):k9<.50?vec3(.80,.81,.84)*(.9+.4*fract(k9*17.)):k9<.84?vec3(1.12,1.10,1.06):vec3(1.20,1.08,.98);col*=mix(vec3(1.),t9,ras*.85);}col*=uN; // le grain du granit : quartz clair, mica noir
   pente=(c.xyz*.060+b.xyz*.050)*moyen+d.xyz*.070*fin-g9.xyz*.16*ras;mouille=.05+.22*ras*step(g9.w,.13);
   float cote=1.-abs(N.y),pluie=nG(vec3(q.x*15.,q.y*1.1,q.z*15.)+7.).w*.65+nG(vec3(q.x*41.,q.y*2.3,q.z*41.)).w*.35;col*=1.-uM.y*.62*smoothstep(.52,.74,pluie)*smoothstep(.35,.9,cote)*moyen;col*=mix(.34,1.,smoothstep(.25,.95,creux));
   // Le lichen : des ronds, clairs au bord, qui se rongent.
   {vec3 g=q*6.2;float m=9.;vec3 k=vec3(0.);for(int j=0;j<8;j++){vec3 o=floor(g-.5)+vec3(mod(float(j),2.),mod(floor(float(j)*.5),2.),floor(float(j)*.25)),h=h3G(o+23.);float r=length(g-o-.5-(h-.5)*.7)/(.16+.46*h.y);if(h.x>.56&&r<m){m=r;k=h;}}
    float e=m+(c.w-.5)*.75+(d.w-.5)*.35*fin,l=smoothstep(1.,.90,e)*(1.-.75*smoothstep(.55,.15,e)*step(.5,k.z))*smoothstep(-.5,.3,N.y+.35);vec3 t=k.z>.78?vec3(.52,.33,.12):k.z>.40?vec3(.54,.52,.29):vec3(.55,.59,.52);col=mix(col,t*(.58+.75*c.w),l*(.50+.45*d.w)*moyen);pente+=c.xyz*.045*l*moyen;}
   // La mousse, d'abord où l'eau dort.
   float mo=N.y*.50+.55*(1.-creux)+.85*(b.w-.5)+.45*(c.w-.5)+uM.x-.92-.16*smoothstep(.2,1.9,q.y),mk=smoothstep(.0,.16,mo);if(mk>0.){vec3 u=mix(vec3(.085,.135,.022),vec3(.27,.33,.055),clamp(c.w*.7+d.w*.5*fin+mo*.6-.1,0.,1.));col=mix(col,u,mk*.94);pente=mix(pente,c.xyz*.13+d.xyz*.12*fin-g9.xyz*.10*ras,mk);mouille*=1.-mk;}
   return col;}
  float lueurG=0.,resteG=1.,vifG=0.,arete9=0.;
  // Tout ensemble : pose la pierre sur c, et dit ce qui luit.
  void gangueG(inout vec3 c,vec3 N,float ton,out vec3 pente,out float mouille){
   if(ton<-.5&&uG.x>.5){resteG=step(uG.z,.4);pente=vec3(0.);mouille=0.;if(resteG>.5)c=vec3(.006,.006,.007);return;} // la fente et les trous du heaume : du noir, pour que les yeux s'y voient
   vec3 q=vG,qui;vec4 w=nG(q*5.3);vec2 k=plaqueG(q*4.4+.34*(w.xyz)*.5+.9*(w.w-.5),qui);float e=k.x/4.4,h=k.y,pas=length(fwidth(q));
   float seuil=length((qui/4.4)-vec3(0.,1.72,-.1))*.86+.34*h,parti=step(seuil,uG.z);resteG=uG.x*(1.-parti);pente=vec3(0.);mouille=0.;
   if(resteG>.5){c=pierreG(q,N,ton,pente,mouille);if(vGa>.5)c=c*vec3(1.40,1.32,1.18)+.02; // l'arme : une pierre plus claire, polie par les mains
   
    float m=smoothstep(0.,.16,uG.y-q.y-.40*(h-.5)-.14*(w.w-.5)),fi=mix(.0011,.0046,m)*(.55+.9*w.w),t=smoothstep(max(fi,pas*.7)*1.6,0.,e)*max(m,step(.80,h)*.5);c*=1.-.86*t;arete9=t;lueurG=m*uG.w*(smoothstep(fi*1.15+pas*.6,0.,e)*1.5+.24*exp(-e*70.)+.030*exp(-e*17.));
    // La première fêlure : un trait qui tremble, de l'épaule à la main puis au heaume (l'arme, plus en avant, n'en a pas). uV : son chemin, vu de face, et la longueur parcourue ; uVf : où elle en est, et sa lueur.
    if(uVf.x>0.&&vGa<.5&&q.z<.12&&q.z>-.635){vec2 o9=q.xy+.030*w.xy+.010*nG(q*23.).xy;float b9=9.,s9=0.;for(int i=0;i<5;i++){vec2 a=uV[i].xy,d=uV[i+1].xy-a;float h9=clamp(dot(o9-a,d)/max(dot(d,d),1e-5),0.,1.),l=length(o9-a-d*h9);if(l<b9){b9=l;s9=mix(uV[i].z,uV[i+1].z,h9);}}
     float v9=smoothstep(0.,.05,uVf.x-s9),f9=mix(.0016,.0050,clamp((uVf.x-s9)*.9,0.,1.)),t9=smoothstep(max(f9,pas*.8)*1.5,0.,b9)*v9;c*=1.-.88*t9;arete9=max(arete9,t9);lueurG+=uVf.y*(v9*(smoothstep(f9*1.2+pas*.6,0.,b9)*1.25+.20*exp(-b9*60.))+exp(-pow((uVf.x-s9-.03)*13.,2.))*(.9*exp(-b9*38.)+1.2*smoothstep(f9*2.+pas,0.,b9)));}
    float bord=uG.z-seuil+.30;if(bord>0.){lueurG+=smoothstep(.0,.30,bord)*uG.w*.30*smoothstep(.045,.0,e);} // sur le point de sauter, ses bords rougeoient
   }else if(uG.x>.5){float age=uG.z-seuil;vifG=exp(-age*4.2);} // la couleur vient de renaître : elle garde un instant la lumière
  }`
 // Greffe la pierre dans une matière existante. suit : l'armure, dont l'éclat et la laque s'effacent aussi. ici : une pièce posée n'importe où, repérée depuis la statue (cape, barbe).
 const uIci={value:new T.Matrix4()};R9.gangue.uIci=uIci
 const greffer=(m,cle,{suit=false,ici=false}={})=>{
  const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant?.(s);Object.assign(s.uniforms,{uG,uM,uT,uN,uV,uVf,decalG,uIci})
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nuniform vec4 uG,uM;uniform vec3 decalG[24];uniform mat4 uIci;varying vec3 vG,vGn;varying float vGc,vGa;`)
    .replace('#include <project_vertex>',`vGa=0.;${suit?`int iG=int(skinIndex.x+.5);if(iG==22)vGa=1.;
     if(iG==10&&uM.z>0.&&dye.x<5.5&&position.x>.0505&&(position.z>.040&&position.y<.036||position.y<-.028)){float a9=uM.z*smoothstep(-.088,-.030,position.z),c9=cos(a9),s9=sin(a9);vec2 r9=position.yz-vec2(-.046,-.080);vec3 d9=vec3(0.,c9*r9.x-s9*r9.y,s9*r9.x+c9*r9.y)+vec3(position.x,-.046,-.080)-position;
      #ifdef USE_SKINNING
      transformed+=(skinMatrix*vec4(d9,0.)).xyz;
      #endif
     }
     vG=position+decalG[iG];vGc=abs(dye.x-8.)<.5?-1.:min(dye.y,1.);if(uG.x>.5&&uG.z<-1.)vPlate=0.;`:ici?`vG=(uIci*modelMatrix*vec4(position,1.)).xyz;vGc=1.;`:`vG=position;vGc=1.;`}
     vGn=normalize((vec4(transformedNormal,0.)*viewMatrix).xyz);if(uG.x>.5&&vGc>-.5){float gros=uM.w*(1.-.8*vGa)*(1.-smoothstep(-.1,.25,uG.z-length(vG-vec3(0.,1.72,-.1))*.86));transformed+=objectNormal*gros;}
     #include <project_vertex>`)
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+pierreGLSL).replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
     vec3 penteG=vec3(0.);float mouilleG=0.;if(uG.x>.5){vec3 cG=diffuseColor.rgb;gangueG(cG,normalize(vGn)*(gl_FrontFacing?1.:-1.),vGc,penteG,mouilleG);diffuseColor.rgb=mix(diffuseColor.rgb,cG,resteG);${suit?'if(resteG>.5){gloss=0.;laque=false;fer9=1.;}':''}}else resteG=0.;`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     if(resteG>.5){totalEmissiveRadiance=vec3(0.);float bordG=1.-abs(dot(normal,normalize(vViewPosition)));diffuseColor.rgb*=1.-.45*bordG*bordG*bordG;vec2 dh=vec2(dot(penteG,dFdx(vG)),dot(penteG,dFdy(vG)));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));specularStrength=mouilleG;}
     totalEmissiveRadiance+=uT*(lueurG*2.6+vifG*.55*uG.w)+vec3(1.,.95,.8)*max(0.,lueurG-.75)*1.4;`)}
  m.customProgramCacheKey=()=>cle;return m
 }
 R9.greffer=greffer
 // Une pierre simple, pour ce qui n'est ni armure ni cape (barbe, peau, socle, éclats).
 R9.pierre=(o={},cle='granit11',g={})=>greffer(new T.MeshPhongMaterial({color:0xffffff,specular:0xfff2dc,shininess:14,...o}),cle,g)

 // ---- Les emblèmes, au trait -----------------------------------------------------------------------------------
 // Les cinq figures des blasons, dessinées pour de bon : la broderie du manteau et la gravure du socle s'en servent. Dans un carré de -1 à 1, y vers le bas.
 const emblemes={
  croix(g){const b=(a,l,e)=>{g.save();g.rotate(a);g.moveTo(-.115,0);g.quadraticCurveTo(-.13,-l*.62,-e,-l);g.lineTo(-e*.5,-l*.955);g.lineTo(0,-l*1.03);g.lineTo(e*.5,-l*.955);g.lineTo(e,-l);g.quadraticCurveTo(.13,-l*.62,.115,0);g.closePath();g.restore()};g.translate(0,-.12);b(0,.74,.27);b(PI/2,.68,.25);b(-PI/2,.68,.25);b(PI,1.04,.36);g.translate(0,.12)},
  rempart(g){const T9=[[-.86,.86],[-.86,-.30],[-.94,-.30],[-.94,-.80],[-.70,-.80],[-.70,-.58],[-.56,-.58],[-.56,-.80],[-.32,-.80],[-.32,-.30],[-.40,-.30],[-.40,-.12],[-.24,-.12],[-.24,-.30],[-.08,-.30],[-.08,-.12],[.08,-.12],[.08,-.30],[.24,-.30],[.24,-.12],[.40,-.12],[.40,-.30],[.32,-.30],[.32,-.80],[.56,-.80],[.56,-.58],[.70,-.58],[.70,-.80],[.94,-.80],[.94,-.30],[.86,-.30],[.86,.86]];T9.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.moveTo(.21,.86);g.lineTo(.21,.36);g.arc(0,.36,.21,0,PI,true);g.lineTo(-.21,.86);g.closePath();for(const x of [-.63,.63]){g.moveTo(x-.045,-.18);g.lineTo(x-.045,.16);g.lineTo(x+.045,.16);g.lineTo(x+.045,-.18);g.closePath()}},
  renard(g){g.moveTo(0,.95);g.quadraticCurveTo(-.16,.90,-.26,.66);g.quadraticCurveTo(-.52,.44,-.86,.26);g.quadraticCurveTo(-.74,.02,-.80,-.20);g.quadraticCurveTo(-.98,-.55,-.90,-.98);g.quadraticCurveTo(-.58,-.82,-.36,-.50);g.quadraticCurveTo(0,-.58,.36,-.50);g.quadraticCurveTo(.58,-.82,.90,-.98);g.quadraticCurveTo(.98,-.55,.80,-.20);g.quadraticCurveTo(.74,.02,.86,.26);g.quadraticCurveTo(.52,.44,.26,.66);g.quadraticCurveTo(.16,.90,0,.95);g.closePath();
   for(const f of [-1,1]){g.moveTo(f*.18,.06);g.quadraticCurveTo(f*.34,-.16,f*.56,-.14);g.quadraticCurveTo(f*.44,.08,f*.18,.06);g.closePath();g.moveTo(f*.78,-.72);g.quadraticCurveTo(f*.62,-.56,f*.56,-.36);g.quadraticCurveTo(f*.74,-.30,f*.78,-.72);g.closePath()}g.moveTo(-.13,.68);g.quadraticCurveTo(0,.60,.13,.68);g.quadraticCurveTo(.08,.80,0,.84);g.quadraticCurveTo(-.08,.80,-.13,.68);g.closePath()},
  forge(g){g.moveTo(-.80,-.86);g.lineTo(.58,-.86);g.lineTo(.94,-.54);g.lineTo(.58,-.22);g.lineTo(-.80,-.22);g.quadraticCurveTo(-.90,-.54,-.80,-.86);g.closePath();g.moveTo(-.125,-.16);g.lineTo(.125,-.16);g.lineTo(.155,.80);g.quadraticCurveTo(0,.98,-.155,.80);g.closePath();for(const x of [-.60,-.44]){g.moveTo(x-.028,-.76);g.lineTo(x-.028,-.32);g.lineTo(x+.028,-.32);g.lineTo(x+.028,-.76);g.closePath()}},
  soleil(g){for(let i=0;i<16;i++){const a=i*PI/8,l=i%2?.74:.98,w=i%2?.085:.125,c=(r,b)=>[r*sin(a+b),-r*cos(a+b)];g.moveTo(...c(.50,-w*1.9));if(i%2){g.quadraticCurveTo(...c(.62,-w*.2),...c(l,.10));g.quadraticCurveTo(...c(.60,.22),...c(.50,w*1.9))}else{g.lineTo(...c(l,0));g.lineTo(...c(.50,w*1.9))}g.closePath()}g.moveTo(.42,0);g.arc(0,0,.42,0,tau);g.closePath();for(const f of [-1,1]){g.moveTo(f*.15+.055,-.07);g.arc(f*.15,-.07,.055,0,tau);g.closePath()}g.moveTo(-.20,.09);g.quadraticCurveTo(0,.30,.20,.09);g.quadraticCurveTo(0,.20,-.20,.09);g.closePath()}
 }
 R9.nomBlason=p=>{const k=(p===a?myLook():p.look)?.blason;return emblemes[k]||blasons[k]?.art.dessin?k:'croix'}
 // Trace l'emblème en (x, y), de demi-taille r : on remplit ensuite comme on veut (règle paire : les jours restent ouverts).
 R9.embleme=(g,nom,x,y,r)=>{g.save();g.translate(x,y);g.scale(r,r);g.beginPath();if(emblemes[nom])emblemes[nom](g);else if(blasons[nom]?.art.dessin)for(const L of armorial12.creux(blasons[nom].art)){L.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.closePath()}g.restore()} // un emblème du joueur donne ses contours
 // ---- Le socle, le lierre, les éclats ------------------------------------------------------------------------
 // Un tambour mouluré, taillé en deux moitiés qui se rejoignent sur une cassure : on ne la voit pas, jusqu'à ce qu'il cède. moitie : de quel côté.
 const HAUT=.60,uF={value:new T.Vector4()},uE={value:0} // uF : ouverture, écart, secousse ; uE : l'emblème qui s'allume
 R9.socle={HAUT,uF,uE}
 const FENTE=`uniform vec4 uF;attribute float moitie;vec3 fendre(vec3 p){float a=uF.x*moitie,c=cos(a),s=sin(a);p.xy=vec2(c*p.x+s*p.y,c*p.y-s*p.x);p.x+=moitie*uF.y;p.y-=abs(uF.x)*.05;return p;}`
 function socle11(){
  const prof=[[1.0,0],[1.03,.05],[1.03,.105],[.985,.13],[.94,.135],[.955,.165],[.93,.195],[.86,.205],[.815,.225],[.80,.26],[.795,.40],[.81,.435],[.86,.455],[.90,.47],[.955,.50],[.965,.545],[.95,.575],[.90,.592],[.86,HAUT]],P=[],M9=[],I=[],nA=24,nI=8,casse=(y,z)=>.030*sin(z*7+y*9)+.022*sin(z*17-y*23+1.3)+.012*sin(z*41+y*37)
  for(const f of [-1,1]){const rang=[];for(const [r,y] of prof){const R0=[];for(let i=0;i<=nA;i++){const a=PI*i/nA,x=r*sin(a),z=-r*cos(a),k=i===0||i===nA?1:0;R0.push(P.length/3);P.push(f*x*(1-k)+casse(y,z)*k,y,z);M9.push(f)}for(let i=1;i<nI;i++){const z=r*(1-2*i/nI);R0.push(P.length/3);P.push(casse(y,z)+f*.004,y,z);M9.push(f)}rang.push(R0)}
   const n=rang[0].length,tri=(a9,b9,c9)=>f>0?I.push(a9,c9,b9):I.push(a9,b9,c9);for(let j=1;j<rang.length;j++)for(let i=0;i<n;i++){const k=(i+1)%n,p=rang[j-1],q=rang[j];tri(p[i],p[k],q[i]);tri(p[k],q[k],q[i])}
   const h=rang.at(-1),c=P.length/3;P.push(f*.42,HAUT+.004,0);M9.push(f);for(let i=0;i<n;i++)tri(c,h[i],h[(i+1)%n])}
  // Des arêtes vives : chaque facette du profil garde sa normale, adoucie seulement autour du tambour.
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('moitie',new T.Float32BufferAttribute(M9,1));g.setIndex(I);g.computeVertexNormals();return g
 }
 // Le lierre : des tiges qui montent du sable en se tordant, et des feuilles à cinq pointes couchées contre la pierre.
 function lierre11(){
  const P=[],N=[],K=[],M9=[],G=[],I=[],r=dice(41),rayon=y=>y<.13?1.045:y<.20?.96:y<.44?.82:y<.49?.90:y<.59?.975:.90,vert=(p,n,c,f,g9)=>{P.push(...p);N.push(...n);K.push(...c);M9.push(f);G.push(...g9);return P.length/3-1}
  const feuille=(p,n,h,t,c,g9,f)=>{const T9=V(0,1,0).cross(n).normalize(),B9=n.clone().cross(T9),co=cos(h),si=sin(h),X=(x,y,z)=>p.clone().addScaledVector(T9,(x*co-y*si)*t).addScaledVector(B9,(x*si+y*co)*t).addScaledVector(n,z*t).toArray(),m=vert(X(0,.10,.16),n.toArray(),c.map(v=>v*.72),f,g9),L9=[[0,-.42,.05],[.30,-.40,-.05],[.62,-.10,-.10],[.36,.10,.06],[.52,.52,-.12],[.20,.42,.08],[0,.95,-.10],[-.20,.42,.08],[-.52,.52,-.12],[-.36,.10,.06],[-.62,-.10,-.10],[-.30,-.40,-.05]].map(([x,y,z],i)=>vert(X(x,y,z),[n.x+x*T9.x*.5,n.y+.35,n.z+x*T9.z*.5],c.map(v=>v*(i%2?.92:1.22)),f,g9));for(let i=0;i<12;i++)I.push(m,L9[i],L9[(i+1)%12])}
  for(let k=0;k<9;k++){let a9=k<6?r(.55,2.1):r(-2.4,-1.5),y=0,da=0;const f=sin(a9)>0?1:-1,n=k<6?17:9,pts=[];for(let i=0;i<n;i++){da+=r(-.055,.055);da*=.8;a9+=da;y+=r(.030,.052);const Y=min(y,HAUT+.03),q=rayon(Y)+.012-(y>HAUT+.03?(y-HAUT-.03)*.9:0);pts.push([q*sin(a9),Y,-q*cos(a9)])}
   for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],n9=V(p[0],.2,p[2]).normalize(),t9=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize().cross(n9).multiplyScalar(mix(.011,.005,i/pts.length)),c=[.115,.075,.040],g9=[p[0],p[1],p[2],-1],b=[vert([p[0]-t9.x,p[1]-t9.y,p[2]-t9.z],n9.toArray(),c,f,g9),vert([p[0]+t9.x,p[1]+t9.y,p[2]+t9.z],n9.toArray(),c,f,g9),vert([q[0]-t9.x,q[1]-t9.y,q[2]-t9.z],n9.toArray(),c,f,g9),vert([q[0]+t9.x,q[1]+t9.y,q[2]+t9.z],n9.toArray(),c,f,g9)];I.push(b[0],b[1],b[2],b[2],b[1],b[3])
    for(let j=0;j<(k<6?2:1);j++){const e=V(q[0],q[1],q[2]),n8=V(q[0],q[1]>HAUT?1.6:.28,q[2]).normalize(),s=r(.045,.082),h=r(-1.1,1.1)+(j?1.7:-1.7),t8=r(),c8=t8>.86?[.36,.10,.045]:t8>.68?[.20,.27,.045]:[.055+.05*t8,.155+.12*t8,.030];e.addScaledVector(V(0,1,0).cross(n8).normalize(),(j?1:-1)*r(.02,.055)).addScaledVector(n8,r(.008,.030));feuille(e,n8,h+PI,s,c8,[e.x,e.y,e.z,r()],f)}}}
  const g=new T.BufferGeometry();for(const [k,x,w] of [['position',P,3],['normal',N,3],['color',K,3],['moitie',M9,1],['pied',G,4]])g.setAttribute(k,new T.Float32BufferAttribute(x,w));g.setIndex(I);return g
 }
 // Un éclat de gangue : une plaque irrégulière, bombée, épaisse, à la cassure claire. Chacun est rogné autrement.
 function eclat11(){
  const P=[],K=[],I=[],n=7,an=i=>i*tau/n;for(const [h,r] of [[.16,0],[.10,.74],[.02,1],[-.20,.96],[-.24,0]]){for(let i=0;i<(r?n:1);i++){P.push(r*sin(an(i)),h,r*cos(an(i)));K.push(r?i/n:0,h<0?1:0)}}
  const a1=1,a2=1+n,a3=1+2*n,b=1+3*n;for(let i=0;i<n;i++){const j=(i+1)%n;I.push(0,a1+i,a1+j,a1+i,a2+i,a1+j,a1+j,a2+i,a2+j,a2+i,a3+i,a2+j,a2+j,a3+i,a3+j,b,a3+j,a3+i)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('dessous',new T.Float32BufferAttribute(K,2));g.setIndex(I);g.computeVertexNormals();return g
 }
 R9.formes={socle11,lierre11,eclat11}

 // ---- « La statue s'éveille » -----------------------------------------------------------------------------------
 // La pierre pèse. Deux partitions pour un même éveil : LENTE, sept secondes, à qui l'a payée ; VIVE, quatre, aux rivaux et aux plans trop brefs : moins de choses, pas des choses plus rapides.
 //   grain : un filet de poussière, et rien d'autre ; gronde : la première fêlure part, l'oiseau avec ; veine : de quand à quand elle court, de l'épaule à la main, puis au heaume ;
 //   main, regard : les plans serrés ; doigt : il tremble, se lève, tient, retombe ; oeil : les braises prennent [de, à] ; tait : plus rien ne bouge ; eveil : la poitrine cède ;
 //   plaques : [combien de temps après, rayon gagné] : la gangue lâche par paquets, jamais d'un bloc ; saut, sol : il descend du socle ; cede : le socle s'ouvre [quand, en combien de temps] ;
 //   roule : la dernière plaque glisse de son dos, touche le sable, roule, se couche ; pose : il replante son arme.
 const LENTE={T:7.2,grain:.86,gronde:1.52,main:2.04,regard:2.86,doigt:[2.24,2.36,2.62,2.82],oeil:[3.14,3.56],tait:3.60,eveil:3.88,veine:[1.52,3.40],plaques:[[0,.50],[.26,.76],[.50,1.04],[.72,1.42],[.94,2.1],[1.26,3.4]],saut:5.04,sol:5.62,cede:[5.68,1.10],roule:[5.72,6.10,6.94],pose:6.48,elan:[.9,2.3],vol:[[0,1.1],[.10,.9],[.22,.42],[1.0,.46],[1.5,1],[6,1]]}
 const VIVE={T:4.2,grain:.12,gronde:.50,main:1.06,regard:1.06,doigt:[9,9,9,9],oeil:[1.30,1.62],tait:1.70,eveil:1.92,veine:[.50,1.54],plaques:[[0,.50],[.16,.86],[.32,1.30],[.50,2.1],[.72,3.4]],saut:2.74,sol:3.14,cede:[3.17,.70],roule:[9,9,9],pose:3.70,elan:[1.2,3.2],vol:[[0,1.2],[.10,1],[.20,.36],[.55,.42],[.9,1],[5,1]]}
 const COEUR=1.12
 if(riche&&layered){
  const f={};for(const k in R9.formes)coulisses.file.push(()=>f[k]=R9.formes[k]())
  coulisses.file.push(()=>{
   // Le blason gravé : une image de 256 points, blanche où l'on a creusé, au bord un peu flou pour que le creux ait une pente.
   const plaques=[],uBl={value:null}
   const graver=p=>{const n=p===a?0:1,nom=R9.nomBlason(p);let map=plaques[n];if(!map){const c=document.createElement('canvas');c.width=c.height=256;map=plaques[n]=new T.CanvasTexture(c);map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4}uBl.value=map;if(map.nom===nom)return false;map.nom=nom;const g=map.image.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);g.filter='blur(2.5px)';g.fillStyle='#fff';g.strokeStyle='#fff';R9.embleme(g,nom,128,128,92);g.fill('evenodd');g.lineWidth=5;g.beginPath();g.arc(128,128,117,0,tau);g.stroke();g.filter='none';map.needsUpdate=true;R.initTexture?.(map);return true}
   const mS=R9.pierre({},'socle11'),a0=mS.onBeforeCompile;mS.onBeforeCompile=s=>{a0(s);Object.assign(s.uniforms,{uF,uE,uBlason:uBl})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+FENTE).replace('#include <beginnormal_vertex>','vec3 objectNormal=normal;{float a=uF.x*moitie,c=cos(a),s=sin(a);objectNormal.xy=vec2(c*normal.x+s*normal.y,c*normal.y-s*normal.x);}').replace('#include <begin_vertex>','vec3 transformed=fendre(position);')
    // La gravure, au milieu du tambour, face à qui regarde. Un reste d'or dans le creux.
    s.fragmentShader=s.fragmentShader.replace('vec3 pierreG(vec3 q,vec3 N,float creux,out vec3 pente,out float mouille){',`uniform sampler2D uBlason;uniform float uE;float blasonG=0.;
     vec3 pierreG(vec3 q,vec3 N,float creux,out vec3 pente,out float mouille){`).replace('float cote=1.-abs(N.y)',`vec2 bl=vec2(atan(q.x,-q.z)*.81,q.y-.334)/.30+.5;if(q.z<-.5&&all(greaterThan(bl,vec2(.01)))&&all(lessThan(bl,vec2(.99)))){float e8=1./200.,b0=texture2D(uBlason,bl).r,bx=texture2D(uBlason,bl+vec2(e8,0.)).r-b0,by=texture2D(uBlason,bl+vec2(0.,e8)).r-b0;blasonG=b0;pente+=-vec3(bx,by,0.)*.018/(e8*.30)*smoothstep(-.5,-.6,q.z);col*=1.-.42*b0;col=mix(col,vec3(.60,.40,.10)*(.6+.6*c.w),b0*smoothstep(.40,.62,b.w)*.75);creux*=1.-.45*b0;}
      float cote=1.-abs(N.y)`).replace('float bord=uG.z-seuil+.30;','lueurG=lueurG*.22*min(1.,uE)+blasonG*uE*uG.w;float bord=-1.;').replace('parti=step(seuil,uG.z)','parti=0.')}
   const socle=new T.Mesh(f.socle11,mS);socle.castShadow=true;socle.receiveShadow=true
   const mL=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),uL={uX9:{value:0}};mL.customProgramCacheKey=()=>'lierre11';mL.onBeforeCompile=s=>{Object.assign(s.uniforms,{uF},uL);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 pied;uniform float uX9;\n'+FENTE).replace('#include <begin_vertex>',`vec3 transformed=position;if(pied.w>=0.){vec3 d=position-pied.xyz;float g=pied.w*40.,a=.10*sin(uX9*2.3+g)+.5*uF.z*sin(uX9*47.+g*3.),c=cos(a),s=sin(a);d.xz=vec2(c*d.x-s*d.z,s*d.x+c*d.z);float t9=max(0.,uF.w-pied.w*.7);transformed=pied.xyz+d;transformed.y=max(.02,transformed.y-2.6*t9*t9);transformed.xz+=normalize(pied.xz+1e-4)*t9*.5*pied.w;}transformed=fendre(transformed);`)}
   const lierre=new T.Mesh(f.lierre11,mL);lierre.castShadow=lierre.receiveShadow=true
   // Les éclats : cent plaques qui sautent, rebondissent et restent sur le sable. forme : comment chacun est rogné.
   const nE=128,mE=R9.pierre({side:T.DoubleSide,flatShading:true},'eclat11'),a1=mE.onBeforeCompile,gE=f.eclat11.clone(),forme=new T.InstancedBufferAttribute(new Float32Array(nE*4),4);{const q=dice(9);for(let i=0;i<nE*4;i++)forme.array[i]=q()}gE.setAttribute('forme',forme)
   mE.onBeforeCompile=s=>{a1(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 dessous;attribute vec4 forme;varying float vDes;').replace('#include <begin_vertex>','vec3 transformed=position;{float k=dessous.x*6.2832,r=1.+.34*sin(k*2.+forme.x*30.)+.26*sin(k*3.+forme.y*40.)*step(.01,length(position.xz));transformed.xz*=r*vec2(1.,.62+.38*forme.z);transformed.y=(transformed.y-.09*dot(transformed.xz,transformed.xz))*(.55+.8*forme.w);}').replace('vG=position;','vG=position*.16+forme.xyz*7.;vDes=dessous.y;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vDes;').replace('vec3 q=vG,qui;','vec3 q=vG,qui;if(uG.x>.5){c=pierreG(q,N,1.,pente,mouille);c=mix(c,uN*vec3(.50,.48,.45)*(.66+.6*nG(q*30.).w),smoothstep(.3,.7,vDes));resteG=1.;return;}')}
   const eclats=new T.InstancedMesh(gE,mE,nE);eclats.count=0;eclats.castShadow=true;eclats.instanceMatrix.setUsage(T.DynamicDrawUsage)
   // L'oiseau qui l'a prise pour une vraie statue : un rouge-gorge, taillé comme le corbeau (corbeaux.js), en rond et en couleurs.
   const rouge=typeof corbeaux==='object'&&corbeaux.oiseau?corbeaux.serie(corbeaux.oiseau(2,{ventre:1.22,bec:.42,queue:.62,ailes:.62}),corbeaux.plumage({dos:0x6b5138,ventre:0xe8dcc8,gorge:0xd9541c,corne:0x3a2c22,iris:0x1a1008,moire:.0}),1):null
   for(const m of [socle,lierre,eclats,rouge])if(m){m.frustumCulled=false;m.visible=false;world.add(m)}
   O11=R9.objets={socle,lierre,eclats,rouge,graver,uL,nE}})
  // Une matière de pierre par matière portée, gardée d'une fois à l'autre : le programme, lui, est le même pour tous.
  const nue=R9.pierre({side:T.DoubleSide},'granit11',{ici:true}),deja=new WeakMap()
  const enPierre=(p,m)=>{let q=deja.get(m.material);if(q)return q;const o=m.material;if(o.userData.suit)q=greffer(suitMaterial(p.cloak.userData),'armure+pierre',{suit:true});else if(o===p.cape.toile){q=drap9(o.map);const a0=q.onBeforeCompile,u=o.userData.u;q.onBeforeCompile=s=>{a0(s);Object.assign(s.uniforms,u)};greffer(q,'cape9+pierre',{ici:true})}else q=nue;deja.set(o,q);return q}
  coulisses.file.push(()=>{if(typeof aisance!=='object')return;const H=p=>{const m=new T.SkinnedMesh(p.suit.geometry,enPierre(p,p.suit));m.bind(p.suit.skeleton,new T.Matrix4());m.castShadow=true;return m};aisance.figurants.push(()=>H(a),()=>{const h=a.worn.heaume.m,m=new T.Mesh(h.geometry,enPierre(a,h));m.castShadow=true;return m},()=>{const h=a.cape.children.find(m=>m.material===a.cape.toile);return h&&new T.Mesh(h.geometry,enPierre(a,h))})})
  R9.enPierre=enPierre
  const vue9=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true}
  // Tout ce qu'il montre devient pierre. Rend la liste de ce qu'il faudra remettre.
  R9.petrifier=p=>{const L9=[];p.root.traverse(m=>{if(m.isMesh&&m!==p.eyes&&m.parent!==p.eyes&&vue9(m)&&!Object.values(p.accents).includes(m))L9.push([m,m.material])});for(const [m] of L9)m.material=enPierre(p,m);return L9}
  // Où se tient chaque pièce, dans le repère de la statue : les veines et les fêlures passent d'une pièce à l'autre.
  R9.reperer=(p,S)=>{const v=V(),sh=sin(S.h),ch=cos(S.h),ici=o=>{o.updateWorldMatrix(true,false);v.setFromMatrixPosition(o.matrixWorld);const x=v.x-S.x,z=v.z-S.z;return [x*ch-z*sh,v.y-S.sol,x*sh+z*ch]};joints.forEach((n,i)=>{const o=i<20?p.suit.skeleton?.bones[i]:n==='heaume'?p.head:n==='ecu'?p.shield:n==='arme'?p.sword:p.plume;if(o)decalG.value[i].set(...ici(o))});decalG.value[0].set(...ici(p.body))}
  // Des points de sa surface, avec leur dehors : de là partent les éclats.
  R9.peau=(p,S,n)=>{
   const L9=[],v=V(),w=V(),m4=new T.Matrix4(),G=p.suit.geometry,B9=p.suit.skeleton.bones,prendre=(g,mat,k,os)=>{const P=g.attributes.position,N=g.attributes.normal,X=g.index;let essais=0;while(k>0&&essais++<900){const i=X.getX(floor(Math.random()*X.count));if(os){const o=B9[g.attributes.skinIndex.getX(i)];mat=o.matrixWorld}v.fromBufferAttribute(P,i).applyMatrix4(mat);w.fromBufferAttribute(N,i).transformDirection(mat);const s=v.x-S.x,t9=v.z-S.z;if(hypot(s,t9)<.12)continue;if(L9.some(q=>hypot(q[0]-v.x,q[1]-v.y,q[2]-v.z)<.11))continue;L9.push([v.x,v.y,v.z,w.x,w.y,w.z]);k--}}
   p.root.updateMatrixWorld(true);prendre(G,null,Math.round(n*.62),true);for(const [k,q] of [['heaume',.24],['ecu',.14]]){const m=p.worn?.[k]?.m;if(m&&vue9(m))prendre(m.geometry,m.matrixWorld,Math.round(n*q),false)}return L9
  }
  const pose=new T.Object3D(),or=[1,.47,.10]
  // Comment chaque arme se plante dans la pierre, et la main qui la tient.
  const RAIS=[[[3.3,1.2,6.6],[.1,.1,.2],.30,1.0],[[3.9,.9,6.7],[.75,.2,.1],.16,.5],[[2.7,1.5,6.7],[-.6,.1,.1],.16,.55],[[3.4,1.7,6.8],[.2,.9,0],.12,.45]],PERCE=Array.from({length:6},()=>[[0,-.35,0],[0,-.75,0],.05,.34])
  const plante={spear:{b:[.60,.40,-.34],l:[0,1.53]},axe:{b:[.16,.44,-.54],l:[.02,-1.50]},hammer:{b:[.16,.40,-.54],l:[.02,-1.50]}},parDefaut={b:[.16,.46,-.55],l:[.02,-1.52]}
  const jaillir=(S,q,v)=>{const r=hypot(q[3],q[4],q[5])||1;S.e.push({x:q[0],y:q[1],z:q[2],u:q[3]/r*v*alea(.5,1.1)+alea(-.4,.4),v:q[4]/r*v*.6+alea(.4,2.4)*(v>1?1:.1),w:q[5]/r*v*alea(.5,1.1)+alea(-.4,.4),s:alea(.085,.19),a:alea(tau),b:alea(tau),c:alea(tau),da:alea(-9,9),db:alea(-7,7),n:V(q[3],q[4],q[5]),neuf:1})}
  // Il prend la pose d'un coup, la tête basse, la cape gonflée de côté, puis devient pierre : dès la première image, c'est une statue. Même quand l'entrée commence en route.
  const figer=(p,S)=>{p.floor=S.sol+HAUT;p.fige9=null;for(let i=0;i<8;i++){A.outils.poser(p,S.film,0);A.outils.tenir(p,S.G,0);animate(p,1/60);if(i>1)for(let j=0;j<9;j++)p.cape.pose?.(1/60,.50,-.55,t,.12,0,0)}p.root.updateMatrixWorld(true);S.mats=R9.petrifier(p);if(!S.mats.length){S.mats=null;return}R9.reperer(p,S);S.peau=R9.peau(p,S,86);veiner();S.main=S.nid=null;p.fige9=true}
  // Le chemin de la première fêlure, vu de face : l'épaule du bouclier, le col, la main sur l'arme, puis la gorge, la visière, le front.
  const veiner=()=>{const D=decalG.value,ou=(k,x,y)=>[D[k].x+x,D[k].y+y],L9=[ou(1,-.10,.12),ou(0,-.13,.42),ou(10,.05,-.01),ou(0,.10,.46),ou(20,.07,-.16),ou(20,-.05,.30)];let l=0;L9.forEach(([x,y],i)=>{if(i)l+=hypot(x-L9[i-1][0],y-L9[i-1][1]);uV.value[i].set(x,y,l)});uV.long=l}
  // Le geste. D'abord il force sous la pierre, une épaule puis l'autre, à chaque plaque qui lâche ; il se redresse, arrache son arme, descend de tout son poids, encaisse, et la replante devant lui.
  const NOMS=['rx','ry','rz','tx','ty','bas','py'],gesteDe=(Q,w)=>{
   const E=Q.eveil,J=Q.saut,F=Q.sol,P=Q.pose,k=u=>mix(E,J,u),g=u=>mix(F,P,u),haut=w.l[1]>0,[x,y,z]=w.b
   return {noms:NOMS,
    b:[[E,x,y,z],[k(.42),x+.01,y-.03,z],[k(.74),x+.09,y+.25,z+.01],[J,haut?.60:.56,.46,-.40],[F-.04,.62,.50,-.33],[F+.10,.63,.22,-.38],[g(.45),.62,.26,-.40],[g(.76),haut?.60:.30,haut?.62:.78,-.52],[P,x,y,z],[Q.T,x,y+.01,z]],
    a:[[E,-.60,.05,-.20],[k(.18),-.62,.10,-.20],[k(.42),-.66,.10,-.22],[k(.74),-.76,.30,-.26],[J,-.76,.28,-.26],[F-.04,-.82,.46,-.22],[F+.10,-.81,.39,-.26],[g(.45),-.80,.35,-.28],[g(.80),-.72,.26,-.32],[P,-.68,.20,-.32],[Q.T,-.66,.18,-.32]],
    l:haut?[[k(.42),0,1.53],[J,-.22,1.30],[F+.10,-.45,.95],[g(.45),-.42,1.0],[g(.76),-.05,1.50],[P,...w.l]]:[[k(.42),...w.l],[k(.74),-.12,-1.02],[J,-.56,-.86],[F-.04,-.62,-.72],[F+.10,-.62,-.44],[g(.45),-.55,-.52],[g(.76),-.06,-1.02],[P,...w.l]],
    c:[[E,-.10,0,0,-.30,0,.04,0],[k(.06),-.03,.03,.02,-.24,0,.03,0],[k(.20),-.09,.02,0,-.27,0,.05,0],[k(.27),-.05,-.10,-.04,-.20,.04,.04,0],[k(.44),-.11,-.02,0,-.23,0,.06,0],[k(.51),-.07,.10,.04,-.12,-.04,.05,0],[k(.60),-.08,.04,.01,-.10,0,.05,0],[k(.80),.08,0,0,.08,0,0,.02],[k(.93),-.16,0,0,.02,0,.15,0],[J+.10,-.12,0,0,-.02,0,.03,0],[F-.04,-.05,0,0,-.04,0,0,0],[F+.09,-.32,.05,0,.10,0,.32,0],[g(.50),-.28,.04,0,.02,0,.28,0],[g(.80),.04,0,0,-.08,0,0,.02],[P+.04,-.13,0,0,-.22,0,.11,0],[P+.40,-.04,0,0,.03,0,.03,0],[Q.T,-.03,0,0,.04,0,.03,.01]],
    s:[[0,0,0,0,0],[k(.86),-.04,-.10,.05,.10],[J,-.05,-.36,.06,.22],[F,-.10,-.20,.10,.22],[g(.62),-.05,-.08,.05,.08],[P,0,0,0,0]]}}
  // En combat, une arme s'arrête toujours au-dessus du sol (knight.js). Ici elle doit y entrer : on la remet dans l'axe voulu, et le poing suit.
  const qP=new T.Quaternion(),qW=new T.Quaternion(),eP=new T.Euler();{const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p!==p||!(S.plante>0)||!p.point||!p.sword.visible)return;qP.setFromEuler(eP.set(p.point[1],p.h+p.point[0],0,'YXZ'));p.hands[p.gaucher?0:1].hand.getWorldQuaternion(qW);p.sword.quaternion.slerp(qW.invert().multiply(qP),S.plante);if(figurines.pret)tenir(p,0)}}
  // Où en est l'éclatement : il avance d'un paquet à l'autre, et s'arrête entre deux.
  const front=(Q,x)=>{let z=.02,av=0;for(const [q,r] of Q.plaques){z+=(r-av)*ease((x-q)/.12);av=r}return z}
  // ---- La dernière plaque ------------------------------------------------------------------------------------
  // Elle glisse de son dos quand il touche le sable, tombe sur la tranche, roule en tournant, ralentit et se couche. Elle roule sur son vrai contour, bosse après bosse.
  const contour=f=>{const L9=[];for(let i=0;i<7;i++){const k=i/7*6.2832,r=1+.34*sin(k*2+f[0]*30)+.26*sin(k*3+f[1]*40);L9.push([sin(k)*r,cos(k)*r*(.62+.38*f[2])])}return L9}
  const chemin11=[[-.62,1.34],[-1.10,1.50],[-1.46,2.02],[-1.24,2.62]],bez=(u,j)=>{const v=1-u,P=chemin11;return v*v*v*P[0][j]+3*v*v*u*P[1][j]+3*v*u*u*P[2][j]+u*u*u*P[3][j]},pente=(u,j)=>{const v=1-u,P=chemin11;return 3*(v*v*(P[1][j]-P[0][j])+2*v*u*(P[2][j]-P[1][j])+u*u*(P[3][j]-P[2][j]))}
  const mR=new T.Matrix4(),vX=V(),vY=V(),vZ=V(),vT=V(),vU=V()
  const rouler=(S,o,X)=>{
   const [q0,q1,q2]=S.Q.roule;if(X<q0)return false;const s9=o.s,C9=o.tour??=contour(O11.eclats.geometry.attributes.forme.array.slice(0,4)),chute=clamp((X-q0)/(q1-q0)),u=clamp((X-q1)/(q2-q1)),v=1-(1-u)**1.9,cote=S.cote9>0?-1:1
   const long=1.62,a=.9-chute*.9+v*long/(s9*.98),st=pente(v,0)*cote,ft=pente(v,1),n=hypot(st,ft)||1,sh=sin(S.h),ch=cos(S.h);vT.set((st*ch-ft*sh)/n,0,(-st*sh-ft*ch)/n) // le sens de la marche
   const tombe=clamp((X-q2+.10)/.34),phi=mix(.30*(1-chute),0,chute)+.16*sin(X*13)*v*(1-tombe)+PI/2*(tombe<1?tombe*tombe:1)-(X>q2+.24?.10*Math.exp(-(X-q2-.24)*11)*abs(sin((X-q2-.24)*26)):0),c=cos(phi),s=sin(phi)
   vU.set(vT.z*cote,0,-vT.x*cote).multiplyScalar(s);vU.y+=c;vU.normalize() // le haut de la plaque : droit quand elle roule, couché quand elle tombe
   vY.crossVectors(vU,vT);const ca=cos(a),sa=sin(a);let bas=9;for(const [x,z] of C9)bas=min(bas,z*ca-x*sa);const p=R9.la(S,mix(-.34*cote,bez(v,0)*cote,ease(chute)),mix(1.26,bez(v,1),ease(chute)),0),y0=level(p[0],p[2])-S.sol,h9=-bas*s9*max(0,c)+.16*s9*abs(s)
   vX.copy(vT).multiplyScalar(ca).addScaledVector(vU,-sa);vZ.copy(vU).multiplyScalar(ca).addScaledVector(vT,sa);mR.makeBasis(vX,vY,vZ);pose.quaternion.setFromRotationMatrix(mR);pose.position.set(p[0],S.sol+(chute<1?mix(1.30,y0+h9,chute*chute):y0+h9),p[2]);pose.scale.setScalar(s9);S.plaque=[p[0],S.sol+y0,p[2]];return true}
  // Des miettes : un filet de poussière qui coule d'un point, sans un bruit ou presque.
  const miettes=(S,q,n,ec=.05)=>{for(let i=0;i<n;i++)S.e.push({x:q[0]+alea(-ec,ec),y:q[1]+alea(0,.10),z:q[2]+alea(-ec,ec),u:alea(-.12,.12),v:alea(-.6,0),w:alea(-.12,.12),s:alea(.012,.034),a:alea(tau),b:alea(tau),c:alea(tau),da:alea(-6,6),db:alea(-6,6),n:V(0,1,0),neuf:1});fumees.poussiere?.(q[0],q[1],q[2],{n:1,v:.14,taille:.10,force:.24,haut:.05,rayon:.04,teinte:fumees.teintes?.pierre,sol:q[1]-S.sol})}
  const eveiller=(Q,o)=>({...o,T:Q.T,Q,dit:Q.eveil+.34,film:null,
   debut(p,S){
    S.Q=Q;R9.voile?.statue();const w=plante[p.weapon]||parDefaut;S.G=gesteDe(Q,w);S.film=film([0,{a:[-.60,.05,-.20],b:w.b,l:w.l,c:{rx:-.10,tx:-.30,bas:.04}}],[Q.T,{}])
    S.vol=Q.vol9??=R9.ralenti(Q.vol,8);S.haut=HAUT;S.n=0;S.e=[];S.mats=null;S.crac=0;p.floor=S.sol+HAUT;uG.value.set(1,-9,-9,0);uM.value.set(.50,1,0,.007);uE.value=0;uF.value.set(0,0,0,0);uVf.value.set(-1,0);uT.value.setRGB(...or);{const s=sin(S.h),c=cos(S.h),v=p.cloak.userData.palette[0],l=.3*v.x+.6*v.y+.1*v.z,g=k=>clamp(mix(1,k/max(l,.02),.36)*mix(.58,1,clamp(l/.14)),.4,1.45);uIci.value.set(c,0,-s,-S.x*c+S.z*s,0,1,0,-S.sol,s,0,c,-S.x*s-S.z*c,0,0,0,1);uN.value.set(g(v.x),g(v.y),g(v.z))}
    S.yeux0=p.lids?.tone.value.getHex();if(Q.roule[0]<9)S.e.push({roue:1,s:.30,a:0,b:0,c:0});figer(p,S);if(O11){O11.graver(p);for(const m of [O11.socle,O11.lierre]){m.visible=true;m.position.set(S.x,S.sol,S.z);m.rotation.y=S.h}O11.eclats.count=0}
   },
   pas(p,S,X,d){
    const E=Q.eveil,x=X-E;if(x<0&&!S.mats?.length)figer(p,S) // il n'était pas encore à l'image quand l'entrée a commencé
    const m=O11,u=uG.value,suit=(j,dx=0,dy=0,dz=0)=>{const q=decalG.value[j];return R9.la(S,q.x+dx,-(q.z+dz),q.y+dy)};S.n++;clameur(x>0?1.5:.10);tribunes.chut=x<0?.8:0
    // Les yeux : deux braises qui prennent, tremblent, et ne s'éteignent plus.
    {const [o0,o1]=Q.oeil,k=etape(o0,o1,X)*(X<o1?.72+.28*sin(X*41)*sin(X*23):1);if(p.eyes)p.eyes.visible=X>=o0;if(X>=o0&&S.yeux0!==undefined)p.gaze?.(x>=.2?S.yeux0:teinteE.setHex(0x160802).lerp(teinteF.setHex(S.yeux0),k).getHex())}
    // La première fêlure court par à-coups. Puis toutes les autres montent d'un coup avec la lueur, au dernier souffle.
    const [v0,v1]=Q.veine,av=clamp((X-v0)/(v1-v0)),pas9=av<=0?0:(floor(av*6)+ease(clamp((av*6%1)*1.9)))/6,g=etape(Q.gronde,Q.gronde+.3,X)*(1-etape(E+.1,E+.5,X)),tait=etape(Q.tait,Q.tait+.08,X)*(x<0?1:0);uVf.value.set(av>0&&u.z<1.5?.02+pas9*(uV.long||2):-1,(.55+.35*av+.25*sin(X*9)*sin(X*31))*(1-.55*tait)*(x<0?1:1-ease(x/.3)))
    uF.value.z=g*(1-tait);if(x<0)R9.secoue((.07*g+.16*etape(Q.regard,E,X))*(1-tait));uE.value=1.5*etape(Q.gronde,Q.gronde+.4,X)*(1-etape(E,E+.6,X));u.w=x<0?mix(.30,1,etape(Q.tait,E,X))*etape(Q.regard,Q.tait,X):1-etape(.9,2.0,x)
    u.y=mix(-.25,3.4,etape(Q.regard+.10,E-.02,X)**1.6);u.z=x<0?-9:front(Q,x);uM.value.w=x<0?.007+.006*tait:.012*(1-ease(x/.8));{const [d0,d1,d2,d3]=Q.doigt,k=ease((X-d1)/(d2-d1))*(1-ease((X-d2-.06)/(d3-d2-.06)));uM.value.z=X<d0?0:max(0,.80*k+(X<d1?.07*sin((X-d0)*70)*(X-d0)/(d1-d0):0))}
    S.lent=x<0?1:mix(.40,1,etape(.18,.7,x))
    // La musique de la pierre : un grain, puis des coups de plus en plus lourds.
    S.une('grain',Q.grain,()=>{if(m)miettes(S,suit(1,-.06,.10,-.10),11);foley(3400,2300,.30,.035)})
    S.une('gronde',Q.gronde,()=>{tone(46,40,1.6,'sawtooth',.05);foley(120,62,1.6,.34);R9.bruit('grondement',{g:.7,v:.86})})
    if(av>0&&x<0&&floor(av*6)>=S.crac&&S.crac<6){const i=S.crac++;foley(2300-150*i,380,.09,.20+.02*i);foley(420,110,.20,.18);R9.bruit('fissure',{g:.40+.08*i,v:.92-.03*i});if(m)miettes(S,suit([1,0,10,10,0,20][i],0,.05,-.16),3+i)}
    S.une('doigt',Q.doigt[1],()=>{if(X<E){R9.bruit('fissure',{g:.55,v:.72});foley(700,160,.26,.16);if(m)miettes(S,suit(10,.02,.02,-.08),7,.04)}});S.une('pose9',Q.doigt[3],()=>{if(X<E){foley(480,90,.12,.26);R9.bruit('fissure',{g:.7,v:.7})}})
    S.une('yeux',Q.oeil[0],()=>{tone(110,330,.9,'sine',.08);tone(440,880,.8,'sine',.028)})
    // Chaque paquet de plaques : un coup sourd, du poids, et ce qui tombe.
    Q.plaques.forEach(([q],i)=>{if(i<Q.plaques.length-1)S.une('plaque'+i,E+q,()=>{boum(58-4*i,i?.34:.62,i?.5:.9);foley(1200-120*i,130,.34,.40);R9.bruit(i%2?'fissure':'eboulis',{g:.85-.08*i,v:.78+.03*i});R9.secoue(i?.55:1.5);if(!i){boum(104,.30,.35);foley(3400,600,.35,.30);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.()}
     fumees.poussiere?.(S.x,S.sol+HAUT+.9,S.z,{n:i?7:20,v:i?2.2:3.6,taille:.46,force:.26,haut:.5,rayon:.75,teinte:fumees.teintes?.pierre,sol:HAUT+.9})})})
    S.une('eveil',E,()=>{if(S.peau&&m&&!R9.doux){const o=R9.oeil,d=V(1,0,0).applyQuaternion(camera.quaternion);for(let i=0;i<4;i++){const q=S.peau[floor(alea(S.peau.length))],l=(i%2?1:-1)*alea(.62,1.25),k=alea(1.5,2.0);jaillir(S,q,1);Object.assign(S.e.at(-1),{u:(o.x+d.x*l-q[0])*k,v:(o.y+alea(-.3,.6)-q[1])*k+2.4,w:(o.z+d.z*l-q[2])*k,s:alea(.12,.20)})}}p.fige9=null;p.cape.reset?.()})
    // Chaque éclat part quand le front passe sous lui ; les plus gros ne volent pas, ils tombent.
    if(S.peau&&x>=0){S.peau=S.peau.filter(q=>{const s=hypot(q[0]-S.x,q[1]-S.sol-HAUT-COEUR,q[2]-S.z)*.86+.17;if(u.z<s)return true;const gros=Math.random()<.22;jaillir(S,q,gros?.5:alea(...Q.elan));if(gros){const o=S.e.at(-1);o.s=alea(.20,.28);o.v=min(o.v,.3);o.da*=.3;o.db*=.3}return false})}
    if(S.mats&&u.z>1.1)for(const q of S.mats)if(q[0].material===nue)q[0].material=q[1];if(S.mats&&u.z>2.9)R9.depetrifier(p,S)
    if(m&&S.e.length){const D=x>=0?S.vol(x)-S.vol(max(0,x-d)):d,M9=m.eclats,libre=etape(E+.05,E+.16,X)*(1-etape(Q.saut-.1,Q.saut+.1,X)),cible=libre>0?p.head.getWorldPosition(V()):null;S.e.length=min(S.e.length,m.nE);S.e.forEach((o,i)=>{if(o.roue){if(!rouler(S,o,X)){pose.position.set(S.x,S.sol-3,S.z);pose.scale.setScalar(.001)}pose.updateMatrix();M9.setMatrixAt(i,pose.matrix);return}
      o.v-=11.5*D;o.x+=o.u*D;o.y+=o.v*D;o.z+=o.w*D;const r0=hypot(o.x-S.x,o.z-S.z),sol=(r0<.92&&X<Q.cede[0]?S.sol+HAUT:level(o.x,o.z))+o.s*.20;if(o.y<sol){if(o.v<-1.2&&!o.dit){o.dit=1;if(o.s>.19)foley(alea(240,420),70,.12,.20);else if(i%5===0)foley(alea(600,1200),200,.07,.09)}o.y=sol;o.v*=o.v<-.7?-(o.s>.19?.14:.30):0;o.u*=.58;o.w*=.58;o.da*=.45;o.db*=.45;o.couche=1}o.a+=o.da*D;o.b+=o.db*D;if(o.couche){o.a=mix(o.a,Math.round(o.a/PI)*PI,min(1,D*14));o.c=mix(o.c,Math.round(o.c/PI)*PI,min(1,D*14))}
      let X9=o.x,Y9=o.y,Z9=o.z;if(libre>0){const e=R9.oeil,ax=cible.x-e.x,ay=cible.y-e.y,az=cible.z-e.z,u=((X9-e.x)*ax+(Y9-e.y)*ay+(Z9-e.z)*az)/(ax*ax+ay*ay+az*az);if(u>.05&&u<1.02){const a=X9-e.x-ax*u,b=Y9-e.y-ay*u,c=Z9-e.z-az*u,l=hypot(a,b,c)||1,r9=(.72*u+.10)*libre;if(l<r9){const k=(r9-l)/l;X9+=a*k;Y9+=b*k;Z9+=c*k}}}
      pose.position.set(X9,Y9,Z9);if(o.neuf){pose.quaternion.setFromUnitVectors(up,o.n.clone().normalize());pose.rotation.setFromQuaternion(pose.quaternion);o.a=pose.rotation.x;o.b=pose.rotation.y;o.c=pose.rotation.z;o.neuf=0}else pose.rotation.set(o.a,o.b,o.c);pose.scale.setScalar(o.s);pose.updateMatrix();M9.setMatrixAt(i,pose.matrix)});M9.count=S.e.length;M9.visible=true;M9.instanceMatrix.needsUpdate=true}
    // Il descend, d'un pas, de tout son poids : le socle geint sous l'élan, le sable se soulève, et derrière lui la pierre s'ouvre lentement.
    const J=Q.saut,F=Q.sol,q=clamp((X-J)/(F-J)),f0=clamp((X-d-J)/(F-J));p.floor=S.sol+HAUT*(1-q*q);if(q>f0)move(p,S.h,1.34*(ease(q)-ease(f0)));if(X>=F)p.floor=S.sol
    S.une('elan',J-.10,()=>{foley(260,70,.4,.30);R9.bruit('fissure',{g:.6,v:.66})})
    S.une('sol',F,()=>{boum(46,.70,.8);boum(92,.30,.3);foley(700,90,.4,.36);R9.secoue(1.7);onde(p.x,p.z,2.8,.9);poussiere(p.x,p.z,{n:20,v:3.0,taille:.55,force:.6,haut:.6,rayon:.34})});S.une('cede',Q.cede[0],()=>{foley(520,60,.8,.42);boum(58,.30,.7);R9.bruit('eboulis',{g:.7,v:.7});R9.secoue(.6);poussiere(S.x,S.z,{n:16,v:1.5,taille:.6,force:.6,haut:.9,rayon:.7,teinte:fumees.teintes?.pierre})})
    S.une('plante',Q.pose+.02,()=>{const b=bout(p,1);boum(70,.42,.5);foley(1700,240,.16,.30);tone(1180,1160,.8,'sine',.05);tone(1770,1745,.6,'sine',.025);R9.secoue(.8);poussiere(b.x,b.z,{n:8,v:1.5,taille:.26,force:.45,haut:.3,rayon:.12})})
    if(Q.roule[0]<9){S.une('tranche',Q.roule[1],()=>{foley(300,80,.14,.36);boum(84,.22,.22);const q=S.plaque;if(q)poussiere(q[0],q[2],{n:5,v:1,taille:.22,force:.4,haut:.2,rayon:.1})});S.une('roule',Q.roule[1]+.05,()=>foley(340,130,Q.roule[2]-Q.roule[1],.16));S.une('couche',Q.roule[2]+.24,()=>{foley(420,70,.16,.40);boum(66,.26,.3);const q=S.plaque;if(q)poussiere(q[0],q[2],{n:9,v:1.5,taille:.28,force:.5,haut:.2,rayon:.2,teinte:fumees.teintes?.pierre})})}
    const k=clamp((X-Q.cede[0])/Q.cede[1]);uF.value.x=.155*(k<1?k*k*(2.2-1.2*k):1)*(1+.06*sin(min(1,k)*20)*(1-k));uF.value.y=.05*ease(k);uF.value.w=x>0?x*.85:0
    A.outils.poser(p,S.film,0);A.outils.tenir(p,S.G,max(X,E));S.plante=etape(Q.pose-.10,Q.pose+.02,X)
   },
   vue:(()=>{
    const main=S=>{const m=S.p.hands[1].hand.getWorldPosition(V()),x=m.x-S.x,z=m.z-S.z,sh=sin(S.h),ch=cos(S.h);return [x*ch-z*sh,-x*sh-z*ch,m.y-S.sol]},E=Q.eveil,lente=Q.roule[0]<9
    // De loin, la statue dans son rai de soleil ; l'épaule d'où coule la poussière, et l'oiseau ; la main ; les yeux ; puis on recule à mesure que la pierre lâche, et l'on descend avec lui.
    const v=R9.vues(...[
     [lente?Q.grain-.06:Q.regard,u=>lente?{phi:mix(-.66,-.60,u),D:mix(7.4,6.8,u),y:mix(.72,.80,u),vise:1.62,f:40}:{phi:mix(-.62,-.46,ease(u)),D:mix(6.8,5.4,ease(u)),y:mix(.76,.95,u),vise:1.62,f:40}],
     ...(lente?[[Q.main,u=>({de:[mix(-1.42,-1.12,ease(u)),mix(2.75,2.40,ease(u)),HAUT+1.46],a:[mix(-.42,-.28,u),.16,HAUT+1.22],cote:.0,large:.3,f:37})],
      [Q.regard,(u,X,p,S)=>{const [s,f,y]=S.main??=main(S);return {de:[s+.56-.12*u,f+1.12,y+.12+.05*u],a:[s-.02,f,y-.01],cote:.05,large:.25,f:33}}]]:[]),
     [E-.02,u=>({de:[mix(.58,.34,ease(u)),mix(2.30,1.86,ease(u)),HAUT+mix(1.16,1.24,u)],a:[0,.16,HAUT+1.52],cote:-.10,large:.3,f:35})],
     [Q.saut-.08,(u,X)=>{const x=X-E;return {phi:mix(-.62,-.36,ease(u)),D:mix(2.9,3.9,ease(x/.5))+.25*u,y:mix(.40,.46,u),vise:mix(1.80,1.70,u),f:mix(47,44,u)}}],
     [Q.T,(u,X)=>{const J=Q.saut,F=Q.sol,k=etape(J-.05,F+.05,X),j=etape(F+.4,Q.T-.2,X);return {phi:mix(-.40,-.30,j),D:mix(mix(4.3,5.3,k),4.7,j),y:mix(.62,.46,j),vise:mix(mix(1.62,1.36,k),1.44,j),f:mix(44,42,j),avance:1.34*k*.72}}]])
    return (p,S,X,u)=>{
     const r=v(p,S,X,u);if(r.avance){const c=[-sin(S.h)*r.avance,-cos(S.h)*r.avance],P9=R9.cadrer(S,r);r.oeil=[P9.p[0]+c[0],P9.p[1],P9.p[2]+c[1]];r.but=[P9.c[0]+c[0],P9.c[1],P9.c[2]+c[1]]}R9.cadrer(S,r)
     const x=X-E,L9=uE.value/1.5,n=etape(Q.gronde+.2,E-.12,X);R9.lune(x<0?.14+.50*n:.40*(1-etape(0,.5,x)),x<0?mix(.74,.24,n):mix(1.10,1,etape(.05,.9,x)))
     if(X>Q.main-.04&&X<Q.regard){const [q,f,y]=S.main||[0,.5,1.5];R9.eclaire(p,S,0,0xffdcb4,1.6,q+.62,f+.26,y+.34,3)}else R9.eclaire(p,S,0,0xffa050,x<0?.45*L9+.9*etape(Q.regard,E,X):4.2*Math.exp(-x*1.7)*(1+.35*sin(x*31)*Math.exp(-x*2)),0,.95,x<0?HAUT+.55+.5*etape(Q.main,E,X):HAUT+1.2,5);R9.eclaire(p,S,1,x<0?0x9db8ff:0xffc27a,x<0?7*etape(Q.gronde+.3,Q.regard,X):4*Math.exp(-x*1.6),-1.0,-1.35,HAUT+1.9,6)
     // D'abord un rai de soleil sur elle, où danse la poussière ; puis la lumière qui perce par ses fentes et jaillit avec la gangue.
     if(X<Q.regard)R9.rayonne(S,RAIS,.74*(1-etape(Q.main-.12,Q.main+.1,X)),0xffcf8a);else{const k=x<0?etape(Q.regard+.3,E,X):1;for(let i=0;i<6;i++){const a=i*PI/3+.42+X*.16,l=(i%2?1.9:2.7)*(x<0?mix(.45,.9,k):1.15);PERCE[i][0][0]=cos(a)*.30;PERCE[i][0][2]=HAUT+1.12+sin(a)*.30;PERCE[i][1][0]=cos(a)*l;PERCE[i][1][2]=HAUT+1.12+sin(a)*l}R9.rayonne(S,PERCE,x<0?.40*k*k:1.4*Math.exp(-x*1.5),0xffd070)}
     // Le rouge-gorge, sur le bord de l'écu : il se tourne vers la poussière qui coule, puis s'envole quand la pierre craque sous lui.
     const o=O11?.rouge,G0=Q.gronde;if(o){o.visible=X<G0+.62&&!!S.mats;if(o.visible){const w=S.nid??=(()=>{const m=p.worn?.ecu?.m;if(!m||!p.shield.visible)return p.head.localToWorld(V(0,.62,0));m.geometry.computeBoundingBox();const b9=m.geometry.boundingBox;return m.localToWorld(V(0,b9.max.y,(b9.min.z+b9.max.z)*.5))})(),k=clamp((X-G0-.06)/.56),e=k*k*(1.4-.4*k),q=R9.la(S,-1.9*e,1.2*e,0),q0=R9.la(S,0,0,0),guet=etape(Q.grain+.10,Q.grain+.22,X),tete=k?-.3:mix(.7*sin(X*4.2)*(sin(X*1.9)>0?1:0),-.95,guet)
      pose.position.set(w.x+q[0]-q0[0],w.y+.085+1.9*e+.018*abs(sin(X*6))*(k||guet?0:1),w.z+q[2]-q0[2]);pose.rotation.set(k?mix(.55,.35,k):.55,S.h-.35-.8*k,0,'YXZ');pose.scale.setScalar(.46);pose.updateMatrix();o.setMatrixAt(0,pose.matrix);o.count=1;o.instanceMatrix.needsUpdate=true;const g=o.geometry.attributes;g.vol.array.set([X*30,k?1:0,k?0:1,.1],0);g.port.array.set([0,tete,-.3,k>.4?0:1],0);g.vol.needsUpdate=g.port.needsUpdate=true}}
     if(O11)O11.uL.uX9.value=X;return r}
   })(),
   fin(p,S){p.fige9=null;R9.depetrifier(p,S);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;uG.value.set(1,-9,-9,0);uM.value.z=0;uF.value.set(0,0,0,0);uVf.value.set(-1,0);if(S.yeux0!==undefined)p.gaze?.(S.yeux0);if(p.eyes)p.eyes.visible=true;A.nuit=0;tribunes.chut=0;if(O11)for(const m of [O11.socle,O11.lierre,O11.eclats,O11.rouge])if(m)m.visible=false}})
  const teinteE=new T.Color(),teinteF=new T.Color(),note='Un vieux granit moussu, un oiseau dessus. Puis la pierre se fend, et c’est toi.'
  Object.assign(L.statue,eveiller(LENTE,{bref:1.3}),{note,court:eveiller(VIVE,{bref:1.3})})
  R9.depetrifier=(p,S)=>{if(!S.mats)return;for(const [m,q] of S.mats)m.material=q;S.mats=null}
  const choc9=(x,t0,h=.13,b=.22)=>abs(x-t0)>.5?0:x<t0?ease(1+(x-t0)/h):1-ease((x-t0)/b)
 }
}
//@@ corbeaux.js
'use strict'
// La nuée. « Vol de corbeaux », refait de zéro : la nuée passe par-dessus les gradins, son ombre court sur le sable, elle se noue en colonne,
// deux yeux s'allument dedans, puis elle éclate autour du chevalier. Un dernier corbeau vient se poser sur son arme, croasse, et s'en va.
// Qui l'a payée en voit davantage : un corbeau seul ouvre la scène au milieu du sable, et c'est lui qui revient sur l'arme pour l'image finale.
// Ici : l'oiseau (trois finesses), sa matière, et ce que fait la nuée. Les outils communs aux trois entrées sont dans reveils.js.
const corbeaux={}
{
 const N9=corbeaux,exp9=Math.exp
 // Une courbe douce par une liste de rangées de nombres.
 const spline=(L,u)=>{const n=L.length-1,x=clamp(u)*n,i=min(n-1,floor(x)),f=x-i,p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(n,i+2)];return q.map((_,k)=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-s[k])*f*f+(3*q[k]-p[k]-3*r[k]+s[k])*f*f*f))}
 // ---- L'oiseau ------------------------------------------------------------------------------------------------
 // Bec vers -z, longueur 0,62 m, envergure 1,3 m. Corps plein, bec fort, pattes, éventail de la queue, et deux ailes faites de vraies rémiges.
 // Chaque point connaît trois places : aile ouverte, aile qui remonte à demi pliée, aile rangée sur le flanc. La matière passe de l'une à l'autre.
 // matiere : genre (0 duvet, 1 plume, 2 corne, 3 œil, 4 patte), travers, long, partie (0 corps, 1 aile, 2 queue, 3 bec du bas, 5 pattes).
 const AILE=[.058,.045,.135,.155],DOS=.55 // épaule (x, y), bras, avant-bras ; assiette du corps posé
 function oiseau(fin,{ventre=1,bec=1,queue=1,ailes=1}={}){
  const P=[],Q=[],F=[],K=[],I=[],pt=(p,k,q=p,f=q)=>{P.push(p[0],p[1],p[2]);Q.push(q[0],q[1],q[2]);F.push(f[0],f[1],f[2]);K.push(...k);return P.length/3-1}
  // Le sens des faces se règle après coup : vers le dehors d'un centre, ou vers le haut.
  const tourner=(t0,vers)=>{let s=0;const v=i=>[P[i*3],P[i*3+1],P[i*3+2]];for(let k=t0;k<I.length;k+=3){const [a,b,c]=[v(I[k]),v(I[k+1]),v(I[k+2])],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],d=vers(a);s+=n[0]*d[0]+n[1]*d[1]+n[2]*d[2]}if(s<0)for(let k=t0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}
  const nappe=(L,ferme=false)=>{for(let j=1;j<L.length;j++){const a=L[j-1],b=L[j],n=max(a.length,b.length),m=ferme?n:n-1;for(let i=0;i<m;i++){const i1=ferme?(i+1)%n:i+1,A=k=>a[a.length===1?0:k],B=k=>b[b.length===1?0:k];if(a.length>1)I.push(A(i),B(i),A(i1));if(b.length>1)I.push(A(i1),B(i),B(i1))}}}
  // Le corps : z, demi-largeur, demi-hauteur, milieu.
  const corps=[[.205,.018,.014,.034],[.17,.046,.034,.028],[.11,.074,.064,.012],[.05,.094,.088,-.003],[-.01,.103,.100,-.010],[-.065,.099,.098,-.005],[-.115,.086,.086,.012],[-.16,.078,.079,.032],[-.20,.081,.080,.046],[-.238,.076,.073,.050],[-.272,.056,.053,.045],[-.292,.034,.031,.040]]
  {const t0=I.length,nr=[5,7,14][fin],nc=[5,7,14][fin],L=[];for(let j=0;j<nr;j++){const [z,rx,ry,y]=spline(corps,j/(nr-1)),R9=[];for(let i=0;i<nc;i++){const h=i*tau/nc+(fin?0:PI/4),s=sin(h),c=cos(h),gorge=fin>1?1+.05*max(0,-c)*exp9(-(((z+.20)/.035)**2))*(1+.6*sin(i*2.7+j*1.9)):1;R9.push(pt([s*rx*gorge*ventre,y+c*ry*gorge*ventre,z],[0,h/tau,j/(nr-1),0]))}L.push(R9)}
   L.unshift([pt([0,corps[0][3],corps[0][0]+.012],[0,0,0,0])]);nappe(L,true);tourner(t0,p=>[p[0],p[1]-.01,0])}
  // Le bec : deux mandibules, celle du haut crochue.
  if(fin){const t0=I.length,n=fin>1?5:1,H=[],B=[];for(let j=0;j<=n;j++){const u=j/n,z=-.276-.122*u*bec,w=(.032*(1-u)**.72+.0015)*bec**.5,h=.066-.010*u-.040*u**3.4,y=.036-.006*u-.024*u**4;if(j===n)H.push([pt([0,h-.004,z],[2,0,1,0])]);else H.push((fin>1?[-1,-.62,0,.62,1]:[-1,0,1]).map(v=>pt([v*w,mix(y,h,1-v*v*(abs(v)<1?.86:1)),z],[2,v,u,0])))}
   nappe(H);tourner(t0,p=>[p[0],1,0]);const t1=I.length;for(let j=0;j<=n;j++){const u=j/n,z=-.270-.108*u*bec,w=(.027*(1-u)**.72+.0015)*bec**.5,h=.034-.007*u,y=.008+.014*u;if(j===n)B.push([pt([0,h-.003,z],[2,0,1,3])]);else B.push((fin>1?[-1,-.55,.55,1]:[-1,0,1]).map(v=>pt([v*w,abs(v)<1?y:h,z],[2,v,u,3])))}nappe(B);tourner(t1,p=>[p[0],-1,0])}
  // Les yeux : un disque bombé ; l'iris, la pupille et le point de lumière sont dans la matière.
  if(fin)for(const f of [-1,1]){const t0=I.length,n=fin>1?10:5,c=[f*.0745*ventre,.068,-.234],u9=[.36*f,.0,.93],v9=[-.24*f,.97,.09],r=.0235,m=pt([c[0]+f*.0075,c[1]+.002,c[2]-.003],[3,0,0,0]),R9=[];for(let i=0;i<n;i++){const h=i*tau/n,x=cos(h),y=sin(h);R9.push(pt([c[0]+r*(x*u9[0]+y*v9[0]),c[1]+r*(x*u9[1]+y*v9[1]),c[2]+r*(x*u9[2]+y*v9[2])],[3,x,y,0]))}for(let i=0;i<n;i++)I.push(m,R9[i],R9[(i+1)%n]);tourner(t0,()=>[f,0,0])}
  // Une plume : poses donne, aile ouverte puis à demi pliée, le pied (x, z) et la direction a ; range, sa place sur le flanc [tour, z, longueur, étage].
  // larg(u) : sa largeur au fil de la longueur. Elle penche d'un côté (vrille) : chacune passe sur sa voisine, comme des bardeaux.
  const plume=({f,L,W,n,larg,poses,range,y,vrille=.2,courbe=0,partie=1,pointe=true,tombe=.05})=>{
   const t0=I.length,R9=[],place=(o,u,v,w)=>{const a=o.a+courbe*u*.5,b=o.a+courbe*u,l=L*(o.l||1)*u;return [f*(o.x+cos(a)*l-sin(b)*v*w),(o.y??AILE[1])+y+(1-abs(v))*.0035-vrille*v*w-tombe*u*u*L,o.z+sin(a)*l+cos(b)*v*w]}
   const flanc=(u,v,w)=>{const [th,z0,l,h]=range,z=z0+l*u,k=ease((z-.03)/.30),r=mix(.108,.050,k)*ventre+h+(1-abs(v))*.003,q=mix(.102,.040,k)*ventre+h+(1-abs(v))*.003,yc=mix(-.004,.030,k),e=v*w*.9;return [f*(r*sin(th)+e*cos(th)),yc+q*cos(th)-e*sin(th),z]}
   for(let j=0;j<=n;j++){const u=j/n,w=W*larg(u),bout=j===n&&pointe,V9=bout?[0]:fin>1?[-1,0,1]:[-1,1];R9.push(V9.map(v=>pt(place(poses[0],u,v,w),[1,v,u,partie],place(poses[1]||poses[0],u,v,w),range?flanc(u,v,w):undefined)))}
   nappe(R9);tourner(t0,()=>[0,1,0])}
  const digitee=u=>(u<.12?.55+3.75*u:1)*(1-.42*ease((u-.42)/.18))*(u>.88?sqrt(max(0,1-((u-.88)/.12)**2)):1),ronde=u=>(u<.12?.6+3.3*u:1)*(u>.84?sqrt(max(.0,1-((u-.84)/.17)**2)):1),mi=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]
  // La queue : sept plumes en éventail.
  {const n=fin>1?7:fin?3:1;for(let i=0;i<n;i++){const g=n>1?i/(n-1)*2-1:0,a=PI/2-g*.40;plume({f:1,L:(.235-.022*g*g)*queue,W:n>1?(fin>1?.0235:.040):.062,n:fin>1?4:2,larg:fin?ronde:u=>.35+1.1*u-.5*u*u,pointe:fin>0,poses:[{x:g*.018,z:.165,a,y:.030}],y:-.010*abs(g)-(fin>1?.0012*(i%2):0),vrille:.10*g,partie:2,tombe:.04})}}
  // Les os de l'aile, ouverte (0) ou à demi pliée (1) : épaule, coude, poignet, bout de la main.
  const os=[[.26,-.20,.10],[.66,-.74,.86]].map(([a,b,c])=>{const S=[AILE[0],-.042],E=[S[0]+AILE[2]*cos(a),S[1]+AILE[2]*sin(a)],W=[E[0]+AILE[3]*cos(b),E[1]+AILE[3]*sin(b)];return {S,E,W,H:[W[0]+.105*cos(c),W[1]+.105*sin(c)]}})
  const le=(o,s)=>s<.38?mi(o.S,o.E,s/.38):s<.78?mi(o.E,o.W,(s-.38)/.40):mi(o.W,o.H,(s-.78)/.22)
  for(const f of [-1,1]){
   if(!fin){ // au loin : trois doigts au bout d'une palette
    const t0=I.length,q=(x,z,y=0)=>pt([f*x,AILE[1]+y,z],[1,0,.5,1],[f*(AILE[0]+(x-AILE[0])*.78),AILE[1]+y,z+.05*(x>.3?1:0)]),b=[[.03,-.07],[.03,.13],[.19,-.055],[.17,.17],[.34,-.09],[.30,.165],[.47,-.055],[.67,-.02],[.49,.005],[.655,.075],[.455,.06],[.585,.15],[.40,.105],[.46,.195]].map(o=>q(...o));for(const [i,j,k] of [[0,1,2],[2,1,3],[2,3,4],[4,3,5],[4,5,12],[4,12,10],[4,10,8],[4,8,6],[6,8,7],[8,10,9],[10,12,11],[12,5,13]])I.push(b[i],b[j],b[k]);tourner(t0,()=>[0,1,0]);continue}
   const np=fin>1?10:5,ns=fin>1?8:4,nt=fin>1?3:2,g2=ailes
   for(let i=0;i<np;i++){const g=i/(np-1),L=(.215+.085*sin(PI*min(1,.12+g*.86))-.012*g)*g2,base=k=>mi(os[k].W,os[k].H,g**.9),a0=mix(1.40,.10,g**1.12),a1=mix(1.62,.98,g),[b0,b1]=[base(0),base(1)]
    plume({f,L,W:fin>1?.0215:.036,n:fin>1?5:3,larg:digitee,courbe:.20,poses:[{x:b0[0],z:b0[1],a:a0},{x:b1[0],z:b1[1],a:a1,l:.94}],range:[mix(1.18,1.62,g),mix(.02,-.015,g),L*1.02,mix(.006,.013,g)],y:-.0035*(1-g)-.002,vrille:.16,tombe:.09})}
   for(let i=0;i<ns;i++){const g=(i+.35)/ns,L=mix(.200,.205,g)*g2,b0=mi(os[0].E,os[0].W,g),b1=mi(os[1].E,os[1].W,g);plume({f,L,W:fin>1?.0240:.042,n:fin>1?3:2,larg:ronde,courbe:.06,poses:[{x:b0[0],z:b0[1],a:mix(1.70,1.44,g)},{x:b1[0],z:b1[1],a:mix(1.80,1.64,g)}],range:[mix(.62,1.20,g),-.012,L*.98,mix(.012,.007,g)],y:-.0015+.0018*(i%2),vrille:.14,tombe:.05})}
   for(let i=0;i<nt;i++){const g=(i+.6)/nt,L=mix(.150,.190,g)*g2,b0=mi(os[0].S,os[0].E,g),b1=mi(os[1].S,os[1].E,g);plume({f,L,W:fin>1?.0310:.042,n:fin>1?3:2,larg:ronde,courbe:.05,poses:[{x:b0[0],z:b0[1],a:mix(1.86,1.70,g)},{x:b1[0],z:b1[1],a:mix(1.9,1.8,g)}],range:[mix(.30,.62,g),-.03,L,.014],y:.002+.0015*(i%2),vrille:.10,tombe:.05})}
   // Les couvertures, puis le bras emplumé : une lame bombée, dessus et dessous.
   if(fin>1)for(let i=0;i<10;i++){const g=i/9,s=mix(.16,.97,g),b0=le(os[0],s),b1=le(os[1],s),L=mix(.098,.080,g)*g2;plume({f,L,W:.0255,n:2,larg:ronde,poses:[{x:b0[0],z:b0[1]+.020*(1-g),a:s<.78?mix(1.78,1.42,s/.78):mix(1.42,.62,(s-.78)/.2)},{x:b1[0],z:b1[1]+.020*(1-g),a:s<.78?1.74:mix(1.6,1.2,(s-.78)/.2)}],range:[mix(.42,1.42,g),-.062+.012*g,L*1.05,.019],y:.0085-.001*(i%2),vrille:.12,tombe:.02})}
   const nu=fin>1?7:4,nv=fin>1?3:2;for(const cote of fin>1?[1,-1]:[1]){const t0=I.length,L9=[];for(let j=0;j<=nu;j++){const s=j/nu,c0=le(os[0],s),c1=le(os[1],s),av=mix(.044,.012,s**1.4),ar=mix(.085,.026,s),ep=(cote>0?mix(.022,.007,s):-mix(.010,.004,s));L9.push(Array.from({length:nv+1},(_,i)=>{const c=i/nv,dz=mix(-av,ar,c),h=ep*sqrt(max(0,sin(PI*min(1,.06+c*.90))))+.004,th=mix(.34,1.46,s),z=-.135+.115*c+.012*s,r=.116*ventre+.010*sin(PI*c);return pt([f*c0[0],AILE[1]+h,c0[1]+dz],[1,mix(-.4,.4,c),.18+.3*c,1],[f*c1[0],AILE[1]+h,c1[1]+dz],[f*r*sin(th),-.002+r*.96*cos(th),z])}))}nappe(L9);tourner(t0,()=>[0,cote,0])}
  }
  // Les pattes : elles pendent à la verticale quand le corps se redresse.
  if(fin>1){const c=cos(DOS),s=sin(DOS),bas=(x,y,z)=>[x,y*c-z*s,-(-z*c-y*s)*1],tige=(p,q,r0,r1)=>{const t0=I.length,L9=[p,q].map((o,k)=>Array.from({length:4},(_,i)=>{const h=i*tau/4,r=k?r1:r0;return pt([o[0]+r*cos(h),o[1]+r*sin(h)*.7,o[2]+r*sin(h)*.7],[4,0,k,5])}));nappe(L9,true);tourner(t0,v=>[v[0]-p[0],0,v[2]-p[2]])}
   for(const f of [-1,1]){const h=[f*.040,-.080,.035],d=bas(0,-.075,.004),p=[h[0]+d[0]+f*.008,h[1]+d[1],h[2]+d[2]];tige(h,p,.017,.0085);for(const [x,z] of [[-.026,-.052],[0,-.062],[.026,-.050],[0,.038]]){const e=bas(x,-.004,z);tige(p,[p[0]+e[0],p[1]+e[1],p[2]+e[2]],.0085,.0035)}}}
  // Les normales de l'aile ouverte et de l'aile rangée.
  const g=new T.BufferGeometry(),nI=new T.BufferAttribute(P.length/3>65535?new Uint32Array(I):new Uint16Array(I),1),norme=X=>{const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(X,3));h.setIndex(nI);h.computeVertexNormals();return h.attributes.normal}
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',norme(P));g.setAttribute('demi',new T.Float32BufferAttribute(Q,3));g.setAttribute('plie',new T.Float32BufferAttribute(F,3));g.setAttribute('plieN',norme(F));g.setAttribute('matiere',new T.Float32BufferAttribute(K,4));g.setIndex(nI);g.boundingSphere=new T.Sphere(V(),1);return g
 }
 N9.oiseau=oiseau
 // ---- Sa matière ------------------------------------------------------------------------------------------------
 // vol : phase du battement, ampleur, part pliée, plané ; port : bec ouvert, tête de côté, tête haute, pattes sorties.
 const VOL=`attribute vec3 demi,plie,plieN;attribute vec4 matiere,vol,port;varying vec4 vMat;varying vec3 vCorps;
  void voler(out vec3 p,out vec3 n){
   p=position;n=normal;float q=matiere.w;vMat=matiere;vCorps=position;
   if(q>.5&&q<1.5){float f=sign(p.x),ph=vol.x,am=vol.y;p=mix(p,demi,max(0.,cos(ph))*min(1.,am*1.3)*.9);
    float d=max(0.,abs(p.x)-${AILE[0]}),l1=min(d,.135),l2=clamp(d-.135,0.,.155),l3=max(0.,d-.29),a1=am*sin(ph)+vol.w,a2=am*.92*sin(ph-.75)+vol.w*.45,a3=am*1.18*sin(ph-1.45)-vol.w*.25,a=d<.135?mix(a1,a2,smoothstep(.06,.135,d)*.5):d<.29?mix(a1,mix(a2,a3,smoothstep(.22,.29,d)*.5),.5+.5*smoothstep(.135,.2,d)):mix(a2,a3,.5+.5*smoothstep(.29,.36,d)),h=p.y-${AILE[1]};
    float x=min(abs(p.x),${AILE[0]})+l1*cos(a1)+l2*cos(a2)+l3*cos(a3)-h*sin(a),y=${AILE[1]}+l1*sin(a1)+l2*sin(a2)+l3*sin(a3)+h*cos(a);p=vec3(f*x,y,p.z);float c=cos(f*a),s=sin(f*a);n=vec3(c*n.x-s*n.y,s*n.x+c*n.y,n.z);
    p=mix(p,plie,vol.z);n=normalize(mix(n,plieN,vol.z));}
   else{
    if(q>2.5&&q<3.5){float b=port.x*.62,c=cos(b),s=sin(b);vec3 o=vec3(0.,.026,-.255),d=p-o;d.yz=vec2(c*d.y+s*d.z,c*d.z-s*d.y);p=o+d;n.yz=vec2(c*n.y+s*n.z,c*n.z-s*n.y);}
    if(q>4.5)p=mix(vec3(p.x*.6,-.05,.05),p,port.w);
    else{float w=smoothstep(-.10,-.19,p.z);if(w>0.){vec3 o=vec3(0.,.020,-.135),d=p-o;float a=port.y*w,b=port.z*w,c=cos(b),s=sin(b);d.yz=vec2(c*d.y-s*d.z,c*d.z+s*d.y);n.yz=vec2(c*n.y-s*n.z,c*n.z+s*n.y);c=cos(a);s=sin(a);d.xz=vec2(c*d.x+s*d.z,c*d.z-s*d.x);n.xz=vec2(c*n.x+s*n.z,c*n.z-s*n.x);p=o+d;}
     if(q>1.5&&q<2.5){p.x*=1.+.5*vol.w+.35*port.w*(1.-vol.z);p.y+=.05*port.w*(1.-vol.z)*smoothstep(.16,.4,p.z);}}
   }
   p.y-=.055*vol.y*sin(vol.x)*(1.-vol.z);
  }`
 // Le noir n'est pas noir : bleu au-dessus, violet et vert vus de biais, le ciel dans chaque plume.
 function plumage(robe){
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0x8fa4d8,shininess:42,side:T.DoubleSide,envMap:mirrorSky||null}),u=m.userData.u={uDos:{value:new T.Color(robe?.dos??0x14161f)},uVentre:{value:new T.Color(robe?.ventre??0x101118)},uGorge:{value:new T.Color(robe?.gorge??robe?.ventre??0x15171f)},uCorne:{value:new T.Color(robe?.corne??0x23242c)},uIris:{value:new T.Color(robe?.iris??0xe9a23a)},uMoire:{value:robe?.moire??1}}
  m.customProgramCacheKey=()=>'corbeau11'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>','vec3 pVol,objectNormal;voler(pVol,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=pVol;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying vec4 vMat;varying vec3 vCorps;uniform vec3 uDos,uVentre,uGorge,uCorne,uIris;uniform float uMoire;float lustre=1.,moire=0.,oeil9=0.,ciel9=1.;`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {float k=vMat.x,pas=length(fwidth(vCorps));vec3 c=uDos;
     if(k<.5){ // duvet : des rangs de petites plumes, serrées sur la tête, larges sur le dos
      float r=mix(62.,34.,smoothstep(-.22,.02,vCorps.z)),y=vCorps.z*r,x=vMat.y*mix(16.,18.,step(0.,vCorps.z)),i=floor(y);vec2 f=vec2(fract(x+.5*mod(i,2.))-.5,fract(y));float e=length(f*vec2(1.05,.92)-vec2(0.,.12)),net=clamp(1.4-pas*150.,0.,1.);
      c=mix(uDos,uVentre,smoothstep(.02,-.05,vCorps.y));c=mix(c,uGorge,smoothstep(.0,-.02,vCorps.y-.03)*smoothstep(-.02,-.10,vCorps.z)*smoothstep(-.27,-.24,vCorps.z));c*=mix(1.,.62+.95*smoothstep(.62,.38,e)*(.6+.5*f.y),net);lustre=mix(.75,.45+.9*smoothstep(.55,.2,e),net);moire=1.;}
     else if(k<1.5){ // plume : la hampe claire, les barbes en biais, le bord qui s'effrange
      float v=vMat.y,l=vMat.z,net=clamp(1.3-pas*250.,0.,1.),b=sin((l*3.4-abs(v)*.42)*58.);c=mix(uDos,uDos*1.7,smoothstep(.16,.0,abs(v))*(.35+.65*net));c*=mix(1.,.90+.14*b,net)*(1.06-.62*pow(abs(v),3.));c*=gl_FrontFacing?1.:.80;lustre=(.62+.22*b*net)*(1.-.45*pow(abs(v),4.));moire=.75+.5*l;ciel9=.5;}
     else if(k<2.5){c=uCorne*(.8+.5*(1.-vMat.z));lustre=.85;}
     else if(k<3.5){float r=length(vMat.yz);c=mix(uIris*(.75+.6*smoothstep(-.6,.7,vMat.z)),vec3(.008),smoothstep(.62,.56,r));c=mix(c,vec3(.02),smoothstep(.90,.97,r));oeil9=smoothstep(.17,.11,length(vMat.yz-vec2(-.10,.30)));float cil=smoothstep(-.05,.06,vMat.z-.50-.42*vMat.y);c=mix(c,uDos*.5,cil);oeil9*=1.-cil;c=mix(c,vec3(1.),oeil9);lustre=.35;}
     else{c=uCorne*.85;lustre=.6;}
     diffuseColor.rgb=c;}`)
    .replace('#include <specularmap_fragment>','float specularStrength=lustre;')
    .replace('#include <envmap_fragment>',`
    {float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.),fr=pow(1.-nv,2.6),b=1.-nv;vec3 ir=mix(vec3(.05,.13,.42),mix(vec3(.20,.07,.40),vec3(.03,.24,.24),smoothstep(.55,.95,b)),smoothstep(.15,.6,b));
     float jour=clamp(dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.34))/max(.02,dot(diffuseColor.rgb,vec3(.34)))*.8,0.,1.6);outgoingLight+=ir*moire*uMoire*(.10+.42*b)*jour*lustre;
     #ifdef USE_ENVMAP
     vec3 oe=normalize(vWorldPosition-cameraPosition),wn=inverseTransformDirection(normal,viewMatrix);vec3 ci=textureCube(envMap,vec3(flipEnvMap*reflect(oe,wn).x,reflect(oe,wn).yz),3.6).rgb;outgoingLight+=ci*mix(vec3(.55,.68,1.),vec3(1.),fr)*(.035+.34*fr)*ciel9*lustre*(moire>0.?uMoire:1.);
     #endif
     outgoingLight+=vec3(1.)*oeil9*.8;}`)}
  return m
 }
 N9.plumage=plumage
 // L'ombre au sol suit le même battement.
 N9.ombre=()=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <begin_vertex>','vec3 pVol,nVol;voler(pVol,nVol);vec3 transformed=pVol;')};d.customProgramCacheKey=()=>'corbeau11-ombre';return d}
 // Une série : jusqu'à n oiseaux de la même finesse, un seul appel de dessin.
 N9.serie=(g,mat,n)=>{const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.boundingSphere=g.boundingSphere;for(const k of ['vol','port']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}const m=new T.InstancedMesh(q,mat,n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.count=0;return m}

 // ---- L'entrée --------------------------------------------------------------------------------------------------
 const A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains,canal}=A.outils
 // Deux partitions pour une même nuée. La grande, à qui l'a payée, prend six secondes et demie ; la serrée, quatre, pour les rivaux. Tous les instants sont là.
 //   de, etal, du : quand part le premier oiseau, sur combien de temps ils s'étalent, ce que dure un vol ; serre : la colonne se resserre [de, en] ; tourne : elle s'emballe [de, en, vitesse, vitesse de plus] ;
 //   noue, yeux, eclate, pose, cri, part, fin : les temps forts ; seul : le corbeau du début s'envole ; heure : le temps des oiseaux avant l'éclatement, qui se retient juste avant ; envol, chute : le leur, puis celui des plumes, après.
 const SERREE={de:-.02,etal:.95,du:[.95,1.12],serre:[.75,1.15],tourne:[.55,1.3,3.1,6.4],nuit:[0,.9],noue:1.42,yeux:1.86,eclate:2.28,pose:3.10,cri:3.32,part:3.86,fin:4.2,heure:x=>x,
  // Le temps des oiseaux et des plumes : l'éclatement part comme un coup de fouet, se fige presque, puis s'échappe.
  envol:R9.ralenti([[0,1.5],[.10,1.35],[.20,.10],[.50,.13],[.74,1.25],[4,1.3]]),chute:R9.ralenti([[0,1.2],[.12,1],[.22,.14],[.52,.2],[.9,.62],[4,.62]])}
 const GRANDE={de:.98,etal:.98,du:[1.10,1.28],serre:[1.95,1.25],tourne:[1.75,1.30,2.5,6.8],nuit:[.30,2.0],noue:2.62,yeux:3.28,eclate:3.88,pose:5.04,cri:5.34,part:99,fin:6.48,seul:1.62,heure:R9.ralenti([[0,1],[3.34,1],[3.50,.13],[3.80,.13],[3.88,1.2],[7,1]],7),
  envol:R9.ralenti([[0,1.5],[.10,1.35],[.21,.08],[.76,.10],[1.04,1.2],[4,1.3]]),chute:R9.ralenti([[0,1.2],[.12,1],[.24,.10],[.78,.12],[1.25,.55],[4,.5]])}
 for(const Q of [SERREE,GRANDE])Q.EC=Q.heure(Q.eclate)
 const N=132,PRES=9,LOIN=62,tour=(x,[x0,l,v0,v1])=>{const u=(x-x0)/l,e=u<0?0:u<1?u*u*u-u*u*u*u/2:u-.5;return v0*x+v1*l*e} // la colonne tourne de plus en plus vite
 let B=null
 if(riche&&layered){
  const G=[];for(const f of [0,1,2])coulisses.file.push(()=>G[f]=oiseau(f))
  coulisses.file.push(()=>{
   const mat=plumage(),series=[[2,PRES+1],[1,LOIN],[0,N]].map(([f,n])=>{const m=N9.serie(G[f],mat,n);m.castShadow=false;m.visible=false;world.add(m);return m})
   // L'ombre de toute la nuée, à la plus simple des trois formes : elle n'existe que pour le soleil.
   const o=N9.serie(G[0],mat,N);o.customDepthMaterial=N9.ombre();o.castShadow=true;o.visible=false;o.userData.combien=0;Object.defineProperty(o,'frustumCulled',{get:()=>false,set(){}});o.onBeforeShadow=()=>o.count=o.userData.combien;o.onAfterShadow=()=>o.count=0;world.add(o)
   N9.objets={series,ombre:o,plumes:plumes9(96)}
  })
  // Les plumes : de vraies plumes courbes qui tombent en se balançant et restent sur le sable.
  const plumes9=n=>{
   const P=[],K=[],I=[],m=5;for(let j=0;j<=m;j++){const u=j/m,w=.047*sqrt(max(0,sin(PI*min(1,.08+u*.9))))*(1-.34*u);for(const v of [-1,0,1]){P.push(v*w,.011*sin(PI*u)+(v?0:.004)-.007*v*v,(u-.5)*.22);K.push(v,u)}}for(let j=0;j<m;j++)for(let i=0;i<2;i++){const a=j*3+i;I.push(a,a+3,a+1,a+1,a+3,a+4)}
   const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('ou',new T.Float32BufferAttribute(K,2));g.setIndex(I);g.computeVertexNormals();for(const k of ['nee','jet']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}g.instanceCount=0
   const u={uX:{value:0},uSol:{value:0}},mat=new T.MeshPhongMaterial({color:0x14161f,specular:0x2b3658,shininess:18,side:T.DoubleSide});mat.customProgramCacheKey=()=>'plume11';mat.onBeforeCompile=s=>{Object.assign(s.uniforms,u)
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec2 ou;attribute vec4 nee,jet;uniform float uX,uSol;varying vec2 vOu;
     mat3 tourne(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`)
     .replace('#include <beginnormal_vertex>',`float age=uX-nee.w,g=jet.w;vOu=ou;vec3 p0=nee.xyz+jet.xyz*(1.-exp(-age*3.2))/3.2;float bal=age*(2.6+1.6*g)+g*40.,ch=max(0.,age-.12)*(.42+.30*g);p0.y-=ch+.07*(1.-cos(bal*2.));p0.xz+=.26*sin(bal)*vec2(cos(g*50.),sin(g*50.))*min(1.,age*1.5);
      float pose=smoothstep(.10,.0,p0.y-uSol-.012),taille=(.62+.52*fract(g*7.3))*step(0.,age);p0.y=max(p0.y,uSol+.010+.006*fract(g*31.));mat3 M9=tourne(vec3((1.-pose)*(.85*cos(bal)+.55+g*3.*exp(-age*2.)*6.),g*60.+age*(1.-pose)*.9*(g-.5),(1.-pose)*(.9*sin(bal)+g*5.*exp(-age*2.5)*4.)));
      vec3 objectNormal=M9*normal;`).replace('#include <begin_vertex>','vec3 transformed=M9*(position*taille)+p0;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vOu;').replace('#include <color_fragment>','#include <color_fragment>\n{float v=vOu.x,b=sin((vOu.y*3.-abs(v)*.5)*46.);diffuseColor.rgb*=(1.1-.5*v*v)*(.94+.1*b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.11,.12),smoothstep(.12,.03,abs(v))*.8);}')
     .replace('#include <opaque_fragment>','{float b9=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=mix(vec3(.03,.07,.22),vec3(.12,.05,.22),b9)*(.16+.5*b9)*length(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*9.;}\n#include <opaque_fragment>')}
   const q=new T.Mesh(g,mat);q.frustumCulled=false;q.visible=false;world.add(q);let i=0;return {m:q,u,vider(){g.instanceCount=0;i=0},
    semer(x,y,z,u9,v9,w9,t0){const k=(i++)%n;g.attributes.nee.array.set([x,y,z,t0],k*4);g.attributes.jet.array.set([u9,v9,w9,Math.random()],k*4);g.instanceCount=min(n,i);g.attributes.nee.needsUpdate=g.attributes.jet.needsUpdate=true}}
  }
  // Le vol de chacun, en mètres autour du chevalier (s à sa droite, f devant, y en l'air), en fonction du seul instant.
  const AZ=-.50,VERS=[sin(-AZ),cos(AZ)],DROITE=[-VERS[1],VERS[0]] // d'où l'œil regarde l'éclatement
  const vols=(k,Q)=>{
   const r=dice(k),O=[];for(let i=0;i<N;i++){
    const ruban=i%2,h=clamp((i+.5)/N+r(-.03,.03)),o={i,h,a:ruban*PI+h*7.6+r(-.16,.16),e:r(),y:.20+2.75*h+r(-.17,.17),de:Q.etal*((1-h)*.55+.45*r())+Q.de,du:r(...Q.du),ph:r(tau),fq:r(15,20),t:r(.80,1.02),v:[5.6,8.4,11.5][i%3]*r(.88,1.12),m:r(.10,.95),p:r(),frole:0}
    // Un fleuve : tous passent la balustrade au même endroit, puis glissent dans la lice.
    const g=r(-1.7,1.7);o.P0=[3.2+g*1.3,r(-16.5,-14.5),r(10.2,12)];o.P1=[4.9+g,-7.4,7.9+r(-.8,.9)];O.push(o)}
   // Six passent au ras de l'œil, chacun de son côté de l'image, jamais au milieu.
   if(!R9.doux)[[-1.05,.35],[1.2,.55],[-1.5,-.12],[1.55,-.05],[-.7,.95],[.85,1.0]].forEach((q,k)=>O[k*20+9].frole=q)
   for(const o of O){const x=o.de+o.du,p=colonne(o,x,Q),q=colonne(o,x-.05,Q),l=2.4/(hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])||1);o.P3=p;o.P2=[p[0]-(p[0]-q[0])*l,p[1]-(p[1]-q[1])*l+.8,p[2]-(p[2]-q[2])*l+.4]
    const e=colonne(o,Q.EC,Q);o.al=atan2(e[2]-1.25,e[0]*DROITE[0]+e[1]*DROITE[1]);if(o.al<-PI/2)o.al+=tau}
   // L'éclatement est une couronne : chacun garde son rang autour du chevalier, tous à égale distance l'un de l'autre.
   [...O].sort((p,q)=>p.al-q.al).forEach((o,j)=>{const a=mix(-.20,PI+.20,(j+.5)/N),z=(o.p-.58)*1.15,c=cos(a)*o.v,w=z*o.v;o.D=[c*DROITE[0]+w*VERS[0],c*DROITE[1]+w*VERS[1],(sin(a)*.86+.06)*o.v]})
   return O
  }
  const colonne=(o,x,Q,R=[0,0,0])=>{const k=ease((x-Q.serre[0])/Q.serre[1]),serre=mix(2.6,1.12,k),galbe=.84+.30*((o.h-.42)/.5)**2,r=serre*galbe*(.90+.20*o.e),a=o.a+tour(x,Q.tourne);R[0]=r*cos(a);R[1]=r*sin(a);R[2]=o.y+.05*sin(x*5+o.ph)+.4*(1-k)*o.e;return R}
  const b3=(p,q,r,s,u,R=[0,0,0])=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;for(let k=0;k<3;k++)R[k]=a*p[k]+b*q[k]+c*r[k]+d*s[k];return R}
  const lieu=(o,X,oeil,R,Q)=>{ // X : l'heure de l'entrée ; x : celle des oiseaux
   const x=min(Q.EC,Q.heure(X));if(x<o.de)return null;if(x<o.de+o.du){const u=(x-o.de)/o.du;return b3(o.P0,o.P1,o.P2,o.P3,u*(1.25-.25*u),R)}
   if(X<=Q.eclate)return colonne(o,x,Q,R)
   const T9=Q.envol(X-Q.eclate),p=o.E??=colonne(o,Q.EC,Q),m=.5*T9*T9
   if(o.frole&&!o.F){const [w,y]=o.frole,l=hypot(oeil[0],oeil[1]),n=[oeil[0]/l,oeil[1]/l],but=[oeil[0]*.98-n[1]*w,oeil[1]*.98+n[0]*w,oeil[2]+y];o.F=o.D=but.map((v,k)=>(v-p[k])/.62)}
   R[0]=p[0]+o.D[0]*T9*(1+.2*T9);R[1]=p[1]+o.D[1]*T9*(1+.2*T9);R[2]=p[2]+o.D[2]*T9+(o.frole?1.2:3.0)*m;return R
  }
  const pose=new T.Object3D(),va=V(),vb=V(),ici=[0,0,0],avant9=[0,0,0],n=[0,0,0],ecarts=new Float32Array(N+1),V4=new Float32Array(4),Q4=new Float32Array(4),quatre=(q,a,b,c,d)=>{q[0]=a;q[1]=b;q[2]=c;q[3]=d;return q}
  const placer=(x,y,z,rx,ry,rz,s)=>{pose.position.set(x,y,z);pose.rotation.set(rx,ry,rz,'YXZ');pose.scale.setScalar(s);pose.updateMatrix()},ecrire=(m,i)=>{m.instanceMatrix.array.set(pose.matrix.elements,i*16);const g=m.geometry.attributes;g.vol.array.set(V4,i*4);g.port.array.set(Q4,i*4)}
  // Toute la nuée à l'instant X : chacun prend la finesse que veut sa distance à l'œil.
  function nuer(p,S,X){
   const Q=S.E.Q,{yeux:YEUX,eclate:ECLATE,pose:POSE,cri:CRI,part:PART}=Q;n[0]=n[1]=n[2]=0;const {series,ombre}=N9.objets,sh=sin(S.h),ch=cos(S.h),o9=R9.oeil,ox=o9.x-S.x,oz=o9.z-S.z,oeil=[ox*ch-oz*sh,-ox*sh-oz*ch,o9.y-S.sol],axe=[-oeil[0],-oeil[1],1.62-oeil[2]],l2=axe[0]**2+axe[1]**2+axe[2]**2,ouvre=etape(YEUX-.22,YEUX-.02,X)*(1-etape(ECLATE-.04,ECLATE+.02,X));let na=0,nd=0;S.pres??=3;S.moyen??=11
   for(const o of S.vols){
    const q=lieu(o,X,oeil,ici,Q);if(!q)continue;const w=lieu(o,X-1/90,oeil,avant9,Q)||q
    // Une fenêtre s'ouvre devant son regard : ceux qui passaient là glissent autour.
    if(ouvre>0){const u=((q[0]-oeil[0])*axe[0]+(q[1]-oeil[1])*axe[1]+(q[2]-oeil[2])*axe[2])/l2;if(u>0&&u<.93){const e0=q[0]-oeil[0]-axe[0]*u,e1=q[1]-oeil[1]-axe[1]*u,e2=q[2]-oeil[2]-axe[2]*u,l=hypot(e0,e1,e2)||1,r=(1.42*u+.22)*ouvre;if(l<r){const k=(r-l)/l;q[0]+=e0*k;q[1]+=e1*k;q[2]+=e2*k;w[0]+=e0*k;w[1]+=e1*k;w[2]+=e2*k}}}
    const x=S.x-q[1]*sh+q[0]*ch,z=S.z-q[1]*ch-q[0]*sh,y=S.sol+q[2],dx=q[0]-w[0],df=q[1]-w[1],dy=q[2]-w[2],wx=-df*sh+dx*ch,wz=-df*ch-dx*sh,L9=hypot(dx,df,dy)||1e-6,D=hypot(x-o9.x,y-o9.y,z-o9.z);if(D>24||q[2]>15)continue
    const cap=L9>1e-5?atan2(-wx,-wz):o.cap||0,mont=clamp(atan2(dy,hypot(dx,df)),-1.0,.9),vir=o.cap===undefined?0:angleDiff(cap,o.cap);o.cap=cap;const lent=X>ECLATE?1:0,xo=min(Q.EC,Q.heure(X)),T9=X>ECLATE?Q.EC+Q.envol(X-ECLATE):xo,ph=o.ph+o.fq*T9,col=xo>o.de+o.du&&X<ECLATE;o.rz=mix(o.rz||0,clamp(vir*9,-1.05,1.05),.3)
    const roulis=col?.60:lent?.45*sin(o.ph*2):o.rz,am=lent?mix(.95,.72,o.p):xo<o.de+o.du*.7&&dy<0?.26:.72,plane=xo<o.de+o.du*.7&&dy<0?.22:.05
    ecarts[nd++]=D;const f=D<=S.pres&&n[0]<PRES?0:D<=S.moyen&&n[1]<LOIN?1:2,m=series[f];if(D<(ouvre>.5?.95:.42))continue;quatre(V4,ph,am,0,plane);quatre(Q4,o.p>.7&&lent?.8:0,.12*sin(o.ph*3),-mont*.5,0);placer(x,y,z,mont,cap,roulis,o.t*(o.frole?1.1:1));ecrire(m,n[f]++);if(na<N)ecrire(ombre,na++)
   }
   // Les neuf plus proches de l'œil ont la forme fine, les suivants la moyenne : on le mesure ici, pour l'image d'après.
   if(nd){const E=ecarts.subarray(0,nd).sort();S.pres=min(3.4,E[min(nd,PRES)-1]*1.02);S.moyen=min(11,E[min(nd,PRES+LOIN)-1])}
   // Le premier, dans la grande : il plane depuis les gradins, freine, se pose au milieu du sable, range ses ailes, regarde l'œil, croasse. Puis la nuée arrive, et il la rejoint.
   if(Q.seul&&X<Q.seul+.9){
    const w=X-Q.seul,vol9=ease(w/.8),[s,f,y]=w<0?piste([[0,-2.5,-2.9,2.7],[.30,-1.02,-.72,1.12],[.50,-.16,.38,.44],[.62,0,.56,.198],[9,0,.56,.198]],X):[.95*vol9*vol9,.56-.4*vol9,.198+2.3*vol9*vol9],plie=w<0?ease((X-.64)/.26):0,cri=max(sin(PI*clamp((X-.92)/.17)),.7*sin(PI*clamp((X-1.13)/.13))),freine=ease((X-.30)/.16)*(1-ease((X-.60)/.08)),[x,z]=devant(S,s,f)
    placer(x,S.sol+y-(plie?.014*sin(PI*clamp((X-.62)/.2)):0),z,w<0?mix(mix(-.18,.95,freine),DOS-.24*cri,ease((X-.56)/.14)):mix(DOS,.35,vol9),S.h-mix(.95,.32,ease((X-.28)/.4)),w<0?.32*(1-ease((X-.25)/.3)):0,1.32);quatre(V4,w<0?X*(X<.30?3:24):X*23,w<0?mix(.18,1.05,freine)*(1-plie):1.05,plie,w<0?.14*(1-freine):.05);quatre(Q4,max(0,cri),X<.74?0:X<.86?-.42*ease((X-.74)/.08):mix(-.42,.30,ease((X-.86)/.10)),-.25*plie+.42*cri,w<.3&&X>.34?1:0);ecrire(series[0],n[0]++);if(na<N)ecrire(ombre,na++)
   }
   // Le dernier : il arrive du côté de l'œil, se pose sur l'arme, croasse, puis repart. Dans la grande, il reste, et penche la tête.
   if(X>POSE-.62){
    const but=S.arme||p.armed?bout(p,.40,va):va.copy(p.hands[1].hand.getWorldPosition(vb)),k=X<POSE?clamp((X-POSE+.62)/.62):1,part=clamp((X-PART)/.5),e=ease(k),bx=but.x-S.x,bz=but.z-S.z,P=[bx*ch-bz*sh,-bx*sh-bz*ch,but.y-S.sol+.198]
    const O0=[P[0]+1.9,P[1]+2.5,P[2]+1.7],O1=[P[0]+1.5,P[1]+1.3,P[2]-.35],O2=[P[0]+.25,P[1]+.42,P[2]-.12],q=k<1?b3(O0,O1,O2,P,e):part>0?b3(P,[P[0]+.1,P[1]+.3,P[2]+.35],[P[0]+.7,P[1]+1.3,P[2]+.9],[P[0]+1.7,P[1]+2.6,P[2]+2.3],part*part*(1.6-.6*part)):P
    const plie=k<1?0:part>0?0:ease((X-POSE-.02)/.24),x=S.x-q[1]*sh+q[0]*ch,z=S.z-q[1]*ch-q[0]*sh,cri=max(sin(PI*clamp((X-CRI)/.16)),sin(PI*clamp((X-CRI-.22)/.18))),ph=k<1?X*21:part>0?PART*3+(X-PART)*26:0,am=k<1?mix(.55,1.0,ease((k-.5)/.4)):part>0?1.05:.0
    placer(x,S.sol+q[2]+(plie?-.012*sin(PI*clamp((X-POSE)/.2)):0),z,k<1?mix(-.35,.80,ease((k-.35)/.5)):part>0?mix(DOS,.75,min(1,part*5)):DOS-.22*cri,S.h+(k<1?mix(-.9,-.25,e):-.25+.5*part*2),k<1?.35*(1-e):0,1.32);quatre(V4,ph,am,plie,k<1?.12:.1);quatre(Q4,max(0,cri),X>CRI+.4&&part<=0?Q.seul?mix(-.15,.55,ease((X-CRI-.42)/.12))-.95*ease((X-CRI-.88)/.10):.55:-.15,-.35*plie+.42*cri,k>.45||part>0?(part>.35?0:1):0);ecrire(series[0],n[0]++);if(na<N)ecrire(ombre,na++)
   }
   series.forEach((m,k)=>{m.count=n[k];m.visible=n[k]>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.vol.needsUpdate=m.geometry.attributes.port.needsUpdate=true});ombre.visible=na>0;ombre.userData.combien=na;ombre.count=0;ombre.instanceMatrix.needsUpdate=ombre.geometry.attributes.vol.needsUpdate=ombre.geometry.attributes.port.needsUpdate=true
  }
  const nuee=(Q,{bref,film,geste,plans})=>({T:Q.fin,bref,dit:Q.eclate+.22,film,Q,
   debut(p,S){R9.voile?.corbeaux();S.vols=vols(77,Q);S.nue=!!N9.objets;S.cache=1;S.semees=0;S.son9=canal();N9.objets?.plumes.vider();if(N9.objets)N9.objets.plumes.u.uSol.value=S.sol;R9.noircir(p,S)},
   pas(p,S,X,d){
    const {noue:NOUE,yeux:YEUX,eclate:ECLATE,pose:POSE,cri:CRI,part:PART}=Q,u9=X-ECLATE,O=N9.objets,k=etape(...Q.nuit,X)*(1-etape(ECLATE,ECLATE+.6,X)),bruit=(nom,o)=>R9.bruit(nom,S.son9?{...o,vers:S.son9.g}:o);geste?.(p,S,X,bruit);R9.cache(p,X<NOUE);R9.lune(.50*k,mix(1,.46,k)+.42*etape(ECLATE,ECLATE+.07,X)*(1-etape(ECLATE+.12,ECLATE+.7,X)))
    if(p.eyes)p.eyes.visible=X>YEUX-.02;if(X>=ECLATE+.02)R9.eclaircir(p,S);tribunes.chut=X<ECLATE?.8:0;clameur(X<ECLATE?.15:1.5)
    const u=O?.plumes;if(u){u.m.visible=X>.3;const seme=(n,f)=>{for(let i=0;i<n;i++)f()},M9=(s,f,y)=>R9.la(S,s,f,y)
     if(X<ECLATE){S.reste=(S.reste||0)+d*13*etape(NOUE-.82,NOUE-.02,X);while(S.reste>1){S.reste--;const a=alea(tau),r=alea(.5,1.5),[x,y,z]=M9(r*cos(a),r*sin(a),alea(.6,2.6));u.semer(x,y,z,alea(-1.6,1.6),alea(-.2,1),alea(-1.6,1.6),X)}u.u.uX.value=X}
     else{S.une('plumes',ECLATE,()=>seme(44,()=>{const a=alea(tau),v=alea(1.2,6.5),[x,y,z]=M9(.35*cos(a),.35*sin(a),alea(.4,2.5));u.semer(x,y,z,-sin(a)*v,alea(-.4,3.4),-cos(a)*v,ECLATE)}));u.u.uX.value=ECLATE+Q.chute(u9)}}
    // Au pied de la colonne, le sable tourne ; dedans, l'ombre s'épaissit.
    if(X>NOUE-.72&&X<ECLATE){S.sable=(S.sable||0)+d*46;while(S.sable>1){S.sable--;const a=alea(tau),r=alea(.8,1.7),[x,,z]=R9.la(S,r*cos(a),r*sin(a)),v=alea(1.4,3);fumees.grain?.(0,x,S.sol+.08,z,alea(.3,.7),.34,alea(.6,1.1),-sin(S.h+a+PI/2)*v,alea(.1,.9),-cos(S.h+a+PI/2)*v,[.62,.46,.30],.1)}}
    if(X>NOUE-.25&&X<ECLATE-.1){S.fum=(S.fum||0)+d*40;while(S.fum>1){S.fum--;const [x,,z]=R9.la(S,alea(-.4,.4),alea(-.4,.3));fumees.grain?.(0,x,S.sol+alea(.2,2.1),z,alea(.5,.85),.62,alea(.4,.7),alea(-.5,.5),alea(.1,.8),alea(-.5,.5),[.012,.014,.026],.4)}}
    S.une('defait',ECLATE,()=>{S.son9?.rendre();R9.secoue(1.5);boum(58,.5,.7);foley(2600,420,.7,.4);bruit('nuee',{g:1.3,v:1.1});rumeur?.jouer?.('oh',{gain:.7,plat:true});cheer(1.5);tribunes.ola.prete=0;tribunes.lancerOla?.();onde(S.x,S.z,3.4,.8);poussiere(S.x,S.z,{n:22,v:4.2,taille:.55,force:.55,haut:.9,rayon:.5})})
    S.une('oeil',YEUX,()=>{tone(170,330,.5,'sine',.09);tone(660,990,.35,'sine',.03)});S.une('pose',POSE,()=>{foley(900,300,.14,.16);R9.secoue(.12)})
    if(!geste){for(let i=0;i<9;i++)S.une('cri'+i,.05+i*.24+.07*(i%3),()=>bruit('croa',{g:alea(.16,.42),v:alea(.88,1.25)}));for(let i=0;i<4;i++)S.une('ailes'+i,.15+i*.62,()=>bruit('nuee',{g:.35+.25*i,v:alea(.9,1.15)+.08*i}))}for(const [i,x] of [[0,CRI],[1,CRI+.22]])S.une('croa'+i,x,()=>bruit('croa',{g:1.1,v:.92+.05*i}));S.une('repart',PART,()=>bruit('nuee',{g:.4,v:1.3}))
   },
   vue:(()=>{const v=R9.vues(...plans)
    return (p,S,X,u)=>{const {noue:NOUE,yeux:YEUX,eclate:ECLATE}=Q,r=v(p,S,X,u);R9.cadrer(S,r);if(N9.objets)nuer(p,S,X)
     const e=X>YEUX&&X<ECLATE+.3?sin(PI*clamp((X-YEUX)/.16+.5*(X>YEUX+.08?1:0)))*.6+.55:0,k=etape(NOUE-.2,NOUE+.2,X)*(1-etape(ECLATE,ECLATE+.2,X));R9.eclaire(p,S,0,0xffb648,X>YEUX?.7*(1-etape(ECLATE,ECLATE+.3,X)):0,0,.95,1.62,2.0);R9.eclaire(p,S,1,0x6a8cff,4.5*k,.7,-1.9,2.6,6)
     return r}})(),
   fin(p,S){S.son9?.taire(.4);R9.eclaircir(p,S);R9.eteint(p,S);R9.cache(p,false);p.shadow.scale.setScalar(1);if(p.eyes)p.eyes.visible=true;p.oeil11=undefined;A.nuit=0;tribunes.chut=0;const O=N9.objets;if(O){for(const m of [...O.series,O.ombre]){m.count=0;m.visible=false}O.ombre.userData.combien=0;O.plumes.m.visible=false;O.plumes.vider()}}})
  // Le geste de la grande : recroquevillé dans la colonne, il relève la tête, se ramasse, s'ouvre d'un coup et reste ouvert tant que le temps est arrêté ; puis il tend l'arme comme une branche, encaisse le poids de l'oiseau, tourne la tête vers lui, et revient à l'œil.
  const BRANCHE={noms:['rx','ry','tx','ty','bas','py'],
   b:[[3.66,.66,.06,.04],[3.84,.62,.02,.10],[3.92,.86,.36,.10],[4.00,.96,.80,.0],[4.66,.95,.78,.02],[5.00,.90,.50,-.24],[5.05,.90,.50,-.24],[5.12,.90,.42,-.25],[5.32,.90,.48,-.24]],
   a:[[3.66,-.26,.42,-.54],[3.84,-.22,.46,-.55],[3.92,-.78,.52,-.34],[4.00,-.98,.70,.04],[4.66,-.93,.72,.08],[5.16,-.64,.14,-.26],[5.90,-.62,.12,-.28]],
   l:[[3.66,-1.9,-.22],[3.84,-2.0,-.24],[4.00,-1.05,.85],[4.66,-1.05,.85],[5.02,-1.32,.12],[5.12,-1.32,.03],[5.32,-1.32,.10]],
   c:[[3.08,-.40,0,-.34,0,.27,0],[3.40,-.17,0,.05,0,.20,0],[3.62,-.17,0,.05,0,.20,0],[3.84,-.32,0,-.08,0,.32,-.02],[4.00,.19,0,.15,0,0,.05],[4.66,.15,0,.11,0,0,.04],[5.04,.02,-.10,.03,-.12,0,0],[5.36,.02,-.11,.05,-.48,.01,0],[5.82,.02,-.11,.05,-.48,.01,0],[6.18,.05,-.02,.06,.03,0,.01]],
   s:[[0,-.04,-.2,.06,.24],[3.90,-.1,.05,.1,-.05]]}
  const appeler=(p,S,X,bruit)=>{
   tenir(p,BRANCHE,X);const u=X-GRANDE.eclate;S.lent=u>0?mix(mix(1,.25,etape(.10,.22,u)),1,etape(.76,1.1,u)):mix(1,.35,etape(3.36,3.52,X));if(p.cape)parade.souffler(p,u>0?.9*Math.exp(-u*1.6)+.18:0,1)
   const m=p.mise9;if(m&&u>0&&u<.8){m.b[1]+=.006*sin(X*71);m.a[1]+=.006*sin(X*63+1)}if(p.lids&&X>GRANDE.yeux-.02)p.oeil11=X<GRANDE.yeux+.12?1.9*ease((X-GRANDE.yeux)/.12):1+.9*Math.exp(-(X-GRANDE.yeux-.12)*4)
   S.une('seul0',.34,()=>bruit('nuee',{g:.26,v:1.5}));S.une('seul1',.62,()=>{foley(1500,500,.08,.12);poussiere(...devant(S,0,.56),{n:5,v:.8,taille:.20,force:.35,haut:.2,rayon:.10})});S.une('seul2',.92,()=>bruit('croa',{g:1.15,v:.94}));S.une('seul3',1.13,()=>bruit('croa',{g:.75,v:1.02}))
   for(let i=0;i<11;i++)S.une('cri'+i,1.24+i*.155+.05*(i%3),()=>bruit('croa',{g:alea(.14,.40),v:alea(.86,1.25)}));for(let i=0;i<5;i++)S.une('ailes'+i,1.10+i*.44,()=>bruit('nuee',{g:.28+.26*i,v:alea(.92,1.08)+.05*i}))
   S.une('tait',3.36,()=>S.son9?.taire(.18));S.une('coeur',3.50,()=>parade.son.coeur(.62))}
  Object.assign(L.corbeaux,{note:'La nuée passe les gradins, se noue en colonne, éclate. Tu étais dedans.'},
   nuee(GRANDE,{bref:.2,geste:appeler,film:film([0,{a:[-.26,.42,-.54],b:[.66,.06,.04],l:[-1.9,-.22],c:{bas:.27,rx:-.40,tx:-.34},s:[-.04,-.2,.06,.24]}],[GRANDE.fin,{}]),
    plans:[
     // Au ras du sable, l'oiseau seul. Puis les gradins d'où la nuée déborde, et qu'on suit jusqu'à la colonne ; on s'en approche ; les yeux ; l'éclatement, autour duquel l'œil tourne pendant que le temps est arrêté ; et l'on se pose avec lui.
     [1.26,u=>({de:[mix(.86,.74,u),mix(2.75,2.45,ease(u)),mix(.20,.24,u)],a:[0,.50,mix(.34,.30,u)],f:mix(38,35,ease(u))})],
     [GRANDE.noue,u=>({de:[mix(1.0,1.9,u),mix(6.8,5.4,ease(u)),mix(.34,.56,u)],a:[mix(1.7,.1,ease(u*1.05)),mix(-4.5,-.4,ease(u*1.1)),mix(4.2,1.5,ease(u*1.05))],f:mix(56,46,u)})],
     [GRANDE.yeux-.06,u=>({phi:mix(-.80,-.52,u),D:mix(5.3,4.2,ease(u)),y:mix(.45,.9,u),vise:1.42,cote:-.25,f:42})],
     [GRANDE.eclate-.02,(u,X)=>({phi:mix(-.32,-.18,u),D:mix(3.10,2.55,ease(u)),y:mix(1.22,1.18,u),vise:mix(1.60,1.30,etape(3.56,3.84,X)),cote:-.10,f:36})] /* il se ramasse juste avant d'éclater : l'œil descend avec les yeux */,
     [GRANDE.fin,(u,X)=>{const x=X-GRANDE.eclate;return {phi:mix(mix(-.86,-.20,ease(x/1.05)),-.34,etape(1.0,2.1,x)),D:mix(3.6,6.3,ease(x/.16))-mix(0,1.45,etape(.75,2.0,x)),y:mix(.50,.82,etape(.4,1.6,x)),vise:mix(1.58,1.38,etape(.4,1.4,x)),f:mix(48,40,etape(.5,1.8,x))}}]]}),
   {court:nuee(SERREE,{bref:1.3,film:film([0,{a:[-.26,.42,-.54],b:[.66,.06,.04],l:[-1.9,-.22],c:{bas:.27,rx:-.40,tx:-.34},s:[-.04,-.2,.06,.24]}],[1.74,{}],[1.98,{c:{bas:.20,rx:-.16,tx:.05}}],[2.23,{c:{bas:.25,rx:-.24,tx:0}}],[2.41,{v:1,a:[-.92,.72,.08],b:[.94,.78,.02],l:[-1.05,.85],c:{bas:0,rx:.16,tx:.10,py:.04},s:[-.1,.05,.1,-.05]}],[2.86,{}],[3.06,{a:[-.60,.12,-.28],b:[.86,.46,-.30],l:[-1.30,.10],c:{rx:.02,tx:.03,ry:-.10,ty:-.20,py:0}}],[3.18,{b:[.86,.41,-.30],l:[-1.30,.04]}],[3.34,{b:[.86,.46,-.30],l:[-1.30,.10],c:{ty:-.34}}],[3.86,{}],[4.2,{c:{ty:.04,ry:0,tx:.08}}]),
    plans:[
     [SERREE.noue,u=>({de:[mix(1.0,1.9,u),mix(6.6,5.4,ease(u)),mix(.36,.56,u)],a:[mix(1.7,.1,ease(u*1.1)),mix(-4.5,-.4,ease(u*1.15)),mix(4.1,1.5,ease(u*1.1))],f:mix(56,46,u)})],
     [SERREE.yeux-.10,u=>({phi:mix(-.72,-.52,u),D:mix(5.0,4.3,ease(u)),y:mix(.50,.9,u),vise:1.4,cote:-.25,f:42})],
     [SERREE.eclate-.02,u=>({phi:mix(-.30,-.22,u),D:mix(3.05,2.55,ease(u)),y:mix(1.25,1.36,u),vise:1.62,cote:-.12,f:36})],
     [SERREE.fin,(u,X)=>{const x=X-SERREE.eclate;return {phi:mix(-.62,-.30,etape(0,.9,x)),D:mix(3.6,6.2,ease(x/.16))-mix(0,1.35,etape(.45,1.2,x)),y:mix(.55,.80,etape(.3,1.3,x)),vise:mix(1.55,1.36,etape(.3,1.1,x)),f:mix(48,40,etape(.3,1.2,x))}}]]})})
 }
}
//@@ manteau.js
'use strict'
// Le manteau. « Le manteau jeté », refait de zéro : une silhouette sous une capuche avance, s'arrête, relève la tête ; deux yeux ; puis elle arrache
// son manteau, l'étoffe s'ouvre, balaie l'image et retombe au sol.
// L'étoffe est dessinée à la main d'un bout à l'autre, instant par instant : tuyaux profonds, ourlet qui traîne, genoux qui poussent ; la voile qui se
// déroule ; la cloche qui retombe et s'affaisse en un tas lisible. Rien à calculer d'avance, et aucune couche ne passe à travers une autre.
const manteau={}
{
 const M9=manteau
 // ---- Un sinus rapide -------------------------------------------------------------------------------------------
 const sn=x=>{x-=Math.floor(x/6.283185307179586+.5)*6.283185307179586;if(x>1.5707963267948966)x=3.141592653589793-x;else if(x<-1.5707963267948966)x=-3.141592653589793-x;const y=x*x;return x*(1-y*(1/6-y*(1/120-y*(1/5040-y/362880))))},cs=x=>sn(x+1.5707963267948966)
 const NX=88,NY=44,W=NX+1,H=NY+1,N=W*H // colonnes autour du corps, rangées du sommet de la capuche à l'ourlet
 // Deux partitions. La grande, à qui l'a payée : il vient de plus loin, d'un pas deux fois plus lent, s'arrête, relève la tête sans hâte ; un silence ; puis tout part d'un coup. La serrée, aux rivaux.
 //   stop, route : quand il s'arrête, le chemin fait ; leve, monte : la tête se relève, en combien de temps ; arrache, coupe : l'étoffe part, puis couvre l'image ; passe : ce qu'elle met à découvrir l'œil ; chute : à quelle vitesse elle retombe.
 const SERRE={stop:1.30,route:1.34,leve:1.42,monte:.40,arrache:2.02,coupe:2.54,passe:.24,chute:1,fin:4.2},GRAND={stop:2.32,route:1.62,leve:2.62,monte:.66,arrache:3.70,coupe:4.24,passe:.30,chute:.74,fin:6.7}
 Object.assign(M9,{NX,NY,W,H,N,SERRE,GRAND})
 // Quatre pas lourds : il avance par à-coups et ralentit.
 M9.marche=(x,Q=SERRE)=>{x=clamp(x/Q.stop);return Q.route*(x*(1.32-.32*x*x)+.026*sn(x*8*PI)*(1-x))}
 M9.tete=(x,Q=SERRE)=>-.42*(1-ease((x-Q.leve)/Q.monte))
 // ---- Le patron ---------------------------------------------------------------------------------------------------
 // Hauteur, rayon, recul vers le dos, profondeur des plis, d'une rangée à l'autre : la capuche, le col, les épaules, la chute jusqu'au sable.
 const profil=[[2.52,.020,.30,0],[2.485,.13,.26,0],[2.42,.28,.185,0],[2.30,.435,.10,.008],[2.13,.570,.030,.014],[1.93,.660,-.012,.019],[1.72,.695,-.035,.022],[1.52,.665,-.035,.022],[1.36,.620,-.015,.018],[1.25,.640,.0,.018],[1.14,.745,.0,.024],[1.02,.790,.0,.038],[.84,.800,.0,.058],[.63,.800,.0,.074],[.42,.840,.0,.088],[.21,.890,.0,.098],[.07,.955,.0,.106],[.018,1.05,.0,.112]]
 const courbe=(L,u)=>{const n=L.length-1,x=clamp(u)*n,i=min(n-1,floor(x)),f=x-i,p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(n,i+2)];return q.map((_,k)=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-s[k])*f*f+(3*q[k]-p[k]-3*r[k]+s[k])*f*f*f))}
 const jour=y=>{const k=(y-1.63)/.47;return k>-1&&k<1?.80*Math.pow(1-k*k,.55):0} // demi-angle du jour de la capuche
 // Chaque point du patron, une fois pour toutes : tour, hauteur, rayon, recul, profondeur du pli, bord.
 const B9=(()=>{const T9=new Float32Array(N*8);for(let j=0;j<H;j++){const v=j/NY,[y,r,z,a]=courbe(profil,v),o=jour(y);for(let i=0;i<W;i++){const u=i/NX,e=min(u,1-u),th=o+(tau-2*o)*u,k=(j*W+i)*8
   // Des tuyaux ronds aux creux vifs, inégaux : aucun pli n'a la largeur de son voisin.
   const q=th*11+.9*sn(th*2+.7)+.5*sn(th*5+2.1),fold=(Math.pow(abs(cs(q*.5)),.8)*1.72-1)*(.72+.28*sn(th*3+1.3))+.16*sn(th*27+3*v)
   T9[k]=sn(th);T9[k+1]=y;T9[k+2]=r+(o>0?.045*Math.exp(-e*34)*min(1,o*1.6):0);T9[k+3]=z-(o>0?.135*Math.exp(-e*11)*min(1,o*1.5):0);T9[k+4]=fold*a*(o>0?min(1,.15+e*8):1);T9[k+5]=cs(th);T9[k+6]=e;T9[k+7]=sn(th*2)}}return T9})()
 M9.COL=(()=>{let j=0;while(j<NY&&(B9[j*W*8+1]>1.4||jour(B9[j*W*8+1])>0))j++;return j+1})()
 // Les rangées ne suivent pas toutes à la fois : l'ourlet a du retard, dépasse quand le corps s'arrête, puis revient.
 const NL=9,TT=60,retarder=Q=>{const n=Math.ceil((Q.stop+1.7)*TT),L=Array.from({length:NL},()=>({a:new Float32Array(n+1),l:new Float32Array(n+1)}));for(let k=0;k<NL;k++){const v=k/(NL-1),w=mix(26,7.2,v),z=mix(.9,.34,v);let x=0,s=0,y=0,r=0;for(let i=0;i<=n;i++){L[k].a[i]=x;L[k].l[i]=y;for(let q=0;q<4;q++){const h=1/TT/4,X=(i+q/4)/TT,but=M9.marche(X,Q),cote=.030*sn(clamp(X/Q.stop)*4*PI)*(1-ease((X-Q.stop)/.2));s+=((but-x)*w*w-2*z*w*s)*h;x+=s*h;r+=((cote-y)*w*w-2*z*w*r)*h;y+=r*h}}}return L}
 const lire=(L,k,X)=>{const x=clamp(X*TT,0,L[0].a.length-1.001),i=floor(x),f=x-i,q=clamp(k,0,1)*(NL-1),j=min(NL-2,floor(q)),g=q-j,A=(o,m)=>mix(o[m][i],o[m][i+1],f);return [mix(A(L[j],'a'),A(L[j+1],'a'),g),mix(A(L[j],'l'),A(L[j+1],'l'),g)]}
 // Le manteau porté, à l'instant X. Le repère est celui du chevalier arrivé à sa place : x à sa droite, z vers son dos.
 const porter=(X,P,main=0,Q=SERRE)=>{
  const {stop:STOP,route:ROUTE}=Q,retard=Q.retard??=retarder(Q),a9=M9.tete(X,Q),pas9=clamp(X/STOP)*4*PI,marche=X>0&&X<STOP?1:0,souffle=sn(X*2.6)*.5+.5,g=[max(0,sn(pas9)),max(0,-sn(pas9))].map(v=>v*marche)
  const gonfle=sn(X*3.1),balance=cs(X*3.1)
  for(let j=0;j<H;j++){
   const v=j/NY,y0=B9[j*W*8+1],bas=clamp((1.22-y0)/1.2),[av,la]=lire(retard,bas,X),w=ease((y0-1.12)/.34),c=cs(a9*w),s=sn(a9*w),bob=(.5-.5*cs(pas9*2))*.026*marche*(1-.8*bas),dz=ROUTE-av,y=y0-1.5,sud=bas>.86?(bas-.86)/.14:0,dx=la*(.4+.9*bas),hg=(y0-.44)/.27,gh=marche&&bas>.2?Math.exp(-hg*hg)*.15:0
   for(let i=0;i<W;i++){
    const k=(j*W+i)*8,n=(j*W+i)*3,si=B9[k],co=B9[k+5],d2=B9[k+7],r=B9[k+2]+B9[k+4]*(1+.22*bas*(gonfle*(1-2*si*si)+balance*d2)),x=si*r,z=-co*r*.96+B9[k+3]
    let px=x+dx,py=1.5+c*y-s*z+bob,pz=s*y+c*z+dz
    // Les genoux poussent par-devant, l'un puis l'autre.
    if(gh>.004&&co>.1)for(const f of [0,1])if(g[f]>0){const e=(x-(f?-.21:.21))/.19,q=gh*g[f]*Math.exp(-e*e);pz-=q;py+=q*.12}
    // Au sol, l'ourlet s'étale un peu et ondule.
    if(sud){px+=si*.05*sud*souffle;pz-=co*.05*sud*souffle;py+=.012*sud*(1+B9[k+7])}
    // La main saisit le col : l'étoffe se tend vers elle.
    if(main>0){const e=hypot(px-.10,py-1.16,pz-dz+.60)/.42,q=main*Math.exp(-e*e);px+=q*.10;py+=q*.03;pz-=q*.13}
    P[n]=px;P[n+1]=max(.012,py);P[n+2]=pz}}
 }
 // ---- L'étoffe lâchée ------------------------------------------------------------------------------------------------
 // Une grande voile qui se déroule depuis le poing : le coin part d'abord, le reste suit en claquant. o : l'œil, dans le même repère.
 // k va de 0 (porté) à 1 (l'étoffe couvre l'image), puis à 2 (elle a passé l'œil et file sur le côté).
 const voile=(X,P,o,Q=SERRE)=>{const L9=sqrt(o[0]*o[0]+(o[1]-1.42)*(o[1]-1.42)+o[2]*o[2])||1,n1=1-1.12/L9,but=[o[0]*n1,1.42+(o[1]-1.42)*n1,o[2]*n1] // où elle vient battre, juste devant l'œil
  const s=clamp((X-Q.arrache)/(Q.coupe-Q.arrache)),T9=.60*(1-Math.pow(1-s,2.3))+.55*Math.pow(s,4.2)
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const n=(j*W+i)*3,u=i/NX,v=j/NY,a=2*u-1,d=hypot((1-u)*1.35,v*.85),q=clamp(T9*1.85-d*.44);if(q<=0)continue
   const e=ease(min(1,q*1.35)),w=q*q*(1.6-.6*q)
   // Le milieu de la voile file vers l'œil ; ses bords ondulent, de grands plis partent du poing.
   const cx=mix(.35,but[0],w),cy=mix(1.45,but[1]+.05,w)+.30*sin(PI*w),cz=mix(-.75,but[2],w),g=mix(.62,1.38,w*w),ph=T9*8.5
   const pli=.17*sin(3.4*a+2.6*v-ph)+.095*sin(7.3*a-4.2*v-ph*1.35+1)+.055*cos(atan2(v+.05,1.05-u)*17+ph*.4)*(.25+d)+w*(.034+.026*sin(4.1*a-3*v+1))*sin(31*a+7*v+1.6*sin(3.3*v+ph*.4)-ph*.6),x1=cx+a*1.62*g+.10*sin(5*v+ph),y1=cy+(.52-v)*2.3*g+.16*sin(4.1*a+ph*.8)-.20*a*a,z1=cz+pli*(1.15+.5*w)-.25*(1-a*a)+.35*(v-.5)*(1-w)
   const h=sin(PI*e)*.30;P[n]=mix(P[n],x1,e)+h*.6*(a>0?1:-.3);P[n+1]=max(.02,mix(P[n+1],y1,e)+h*.35);P[n+2]=mix(P[n+2],z1,e)-h*.9}
 }
 // Après la coupe : la voile, tout contre l'œil, glisse de côté et découvre le chevalier. m de 0 à 1.
 const passer=(m,P,R9)=>{ // R9 : { o, d (droite de l'œil), h (haut), f (devant) }
  const ph=m*7;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const n=(j*W+i)*3,u=i/NX,v=j/NY,a=2*u-1,x=R9.cote*(m*m*2.3+.5*m)-a*1.05+.10*sin(5*v+ph)*(1+m),y=(.5-v)*1.55+1.1*m*m+.2*m+.10*sin(4*a+ph),z=.80+.35*m+.09*sin(3.6*a+2.2*v-ph)+.05*sin(8*a-3*v-ph*1.3)+(.020+.012*sin(3*a+2*v))*sin(23*a+5*v+1.4*sin(3*v+ph*.4)-ph*.7)+.35*m*(1-a)*.5
   for(let c=0;c<3;c++)P[n+c]=R9.o[c]+R9.d[c]*x+R9.h[c]*y+R9.f[c]*z}
 }
 // ---- La chute ------------------------------------------------------------------------------------------------------------
 // Il retombe ouvert comme une cloche, la doublure dessous. L'ourlet touche le sable, l'air s'échappe, et il s'affaisse sur lui-même.
 // Le tas est dessiné : partout l'endroit du velours, de gros plis ronds, l'ourlet couché sur le sable ; un seul pan, celui de devant, se rabat et montre
 // son satin. C'est un relief, et le pan se pose par-dessus : aucune couche ne peut en traverser une autre.
 const TOUCHE=.56,PAN=NX-8,ROND=.05,TAS=c=>c<0?[-1.62,-.30,.62]:[1.44,-.36,0],PLI=.22,RX=.90,RZ=.74 // quand l'ourlet touche ; où est le pli du pan, l'épaisseur de son rouleau ; où tombe le tas selon le côté, et de combien il se tourne vers l'œil ; vers où il s'ouvre, ses rayons
 const dos=x=>Math.pow(abs(cs(x*.5)),.8)*1.72-1,rond=(x,z,a,b,c,d)=>Math.exp(-(((x-a)/c)**2)-(((z-b)/d)**2)) // un pli : dos rond, creux vif ; une bosse
 // Les grands plis descendent du sommet jusqu'à l'ourlet, chacun à sa largeur, et l'ourlet ondule avec eux ; d'autres, plus courts, les croisent.
 const tuyau=(h,r)=>11*h+1.2*sn(2*h+1)+.8*sn(3*h+2.5)+1.5*sn(2.8*r+h),ampleur=h=>.80+.34*sn(2*h+1.9)+.26*sn(5*h+.4)
 const bord=h=>(1+.06*sn(3*h+.6)+.04*sn(5*h+2)+.056*ampleur(h)*dos(tuyau(h,1)))/sqrt((sn(h)/RX)**2+(cs(h)/RZ)**2)
 // La hauteur du tas en (x, z) depuis son milieu, x vers le dehors, z vers le fond ; l'enveloppe des plis, où se pose ce qui vient dessus ; creux ou dos.
 const relief=(x,z)=>{
  const h=atan2(x,-z),r=sqrt(x*x+z*z)/bord(h),plat=.016*(r<1?1:1-ease((r-1)/.12));if(r>=1.3)return [0,0,0];const calme=1-.62*rond(x,z,-.20,-.46,.32,.44)
  const masse=.44*rond(x,z,.18,.08,.35,.29)+.27*rond(x,z,-.34,.10,.27,.25)+.09*rond(x,z,-.02,-.30,.52,.22)
  const a1=.052*ease((r-.04)/.24)*(1-ease((r-.60)/.32))*calme,a2=.086*ampleur(h)*ease((r-.12)/.42)*(1-.50*ease((r-.80)/.20))*calme
  const p1=5*h+17*r+1.2*sn(2*h+.6)+.9*sn(3*h-1.1)+.5*sn(7*h+2),d1=dos(p1+.4*sn(p1)),d2=max(-.66,dos(tuyau(h,r)))
  return [max(0,masse+a1*d1+a2*(d2+.28))*(r<1?1-r**9:0)+plat,(masse+a1*.4+a2*.72)*(r<1?1-r**5:0)+plat,clamp((a1*d1+a2*d2)/(.6*(a1+a2)+.012),-1,1)]
 }
 const poseSur=(x,z)=>{const [a,b]=relief(x,z),d=a-b;return .5*(a+b)+sqrt(.25*d*d+.0004)}
 let tas9=null;const tas=()=>{if(tas9)return tas9
  // Ses vraies longueurs : celles du manteau porté, de l'ourlet jusqu'à la pointe, et tout autour.
  const P=new Float32Array(N*3),F=new Float32Array(N*3),A=new Float32Array(N).fill(.6),w=new Float32Array(H),l=new Float32Array(H),L9=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]);porter(9,P)
  for(let j=NY;j>=0;j--)for(let i=0;i<W;i++){if(i)w[j]+=L9(j*W+i-1,j*W+i);if(j<NY)l[j]+=L9(j*W+i,(j+1)*W+i)/W;if(j<NY&&i===NX)l[j]+=l[j+1]}
  for(let j=0;j<H;j++){const r=.52*(1-l[j]/l[0])+.48*Math.exp(-l[j]/.62);for(let i=0;i<=PAN;i++){const n=j*W+i,h=PLI+tau*i/PAN,b=bord(h)*r*.998,x=b*sn(h),z=-b*cs(h),[y,,c]=relief(x,z);F[n*3]=x;F[n*3+1]=y;F[n*3+2]=z;A[n]=c}}
  return tas9={F,A,w,l}}
 // X : les secondes depuis que l'étoffe a quitté l'œil. cote : 1, à sa droite ; -1, à sa gauche.
 const chuter=(X,P,cote=1)=>{
  const {F,w,l}=tas(),s=clamp(X/TOUCHE),haut9=2.45*Math.pow(1-s,1.12),air=1-ease((X-TOUCHE+.10)/.34),va=X*11,penche=.42*air
  for(let j=0;j<H;j++){
   const y0=B9[j*W*8+1],bas=clamp(1-y0/2.5),k=ease((X-TOUCHE+.06-.16*(1-bas))/.46),rr=.50+.13*bas,b2=bas*bas
   for(let i=0;i<=PAN;i++){
    const n=(j*W+i)*3,q=(j*W+i)*8,si=B9[q],co=B9[q+5],h=tau*i/NX,r=B9[q+2]*rr+B9[q+4]*1.15*(1+.5*air*sn(va+4*h))+.05*b2*air*sn(3*h-va*.7)
    let x=si*r,z=-co*r*.96,y=(y0-.018)*.42+b2*air*(.10*sn(3*h+va*.8)+.05*sn(5*h-va*1.2));y+=-z*penche+x*.20*air;z+=(y0*.42)*penche*.8
    P[n]=mix(.10*air+x,F[n],k);P[n+1]=max(.014,mix(haut9+y,F[n+1],k));P[n+2]=mix(z,F[n+2],k)}
   // Le pan de devant : il bâille dans la chute, puis se retourne et se couche sur le tas.
   const f=(j*W+PAN)*3,q=(j*W+PAN)*8,ux=mix(B9[q+5],cs(PLI),k),uz=mix(B9[q],sn(PLI),k),ul=sqrt(ux*ux+uz*uz)||1,nx=B9[q]*(1-k),nz=-B9[q+5]*(1-k),ny=k,nl=sqrt(nx*nx+ny*ny+nz*nz)||1,o=clamp((X-TOUCHE-.02)/.60),a=mix(.35+.25*sn(va*.6+bas*2)*air,PI,o*o*(1.7-.7*o)),ca=cs(a),sa=sn(a),pose=ease((a-2.2)/.94),large=w[j]/NX*(1-(.62*ease((l[j]-.7)/1.1)+.36*ease((l[j]-1.6)/.5))*ease((X-TOUCHE)/.3)) // vers la pointe, froissé, il est plus étroit
   for(let i=PAN+1;i<W;i++){
    const n=(j*W+i)*3,d=large*(i-PAN),e=ROND,c=d/e<a?[e*sn(d/e),e*(1-cs(d/e))]:[e*sa+(d-a*e)*ca,e*(1-ca)+(d-a*e)*sa],x=P[f]+ux/ul*c[0]+nx/nl*c[1],z=P[f+2]+uz/ul*c[0]+nz/nl*c[1],y=P[f+1]+ny/nl*c[1]
    P[n]=x;P[n+2]=z;if(a>1.5){const sol=poseSur(x,z)+min(2*e,c[1])*.42+.012;P[n+1]=max(sol,mix(y,sol,pose))}else P[n+1]=max(.014,y)}
  }
  const [cx,cz,o9]=TAS(cote),co=cs(o9),si=sn(o9);for(let n=0;n<N*3;n+=3){const x=P[n],z=P[n+2];P[n]=cx+x*co-z*si;P[n+2]=cz+x*si+z*co}
 }
 Object.assign(M9,{porter,voile,passer,chuter,tas,PAN,TOUCHE,TAS})

 // ---- L'entrée --------------------------------------------------------------------------------------------------------------
 const A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,clameur,poussiere,onde,riche,grains}=A.outils
 const u9={uFond:{value:new T.Color(0x1742bc)},uDoubl:{value:new T.Color(0xd9b26a)},uOr:{value:new T.Color(0xffcb53)},uClair:{value:new T.Color(0xffe9a8)},uEcusson:{value:null},uGalon:{value:null},uCreux:{value:0},uPorte:{value:0},uBrode:{value:1},uTas:{value:0}};let O11=null
 // Le velours boit la lumière de face et s'allume sur la tranche ; la doublure est de satin ; l'or est du vrai fil, couché point par point.
 function velours(){
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:38,side:T.DoubleSide});m.customProgramCacheKey=()=>'manteau11';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u9)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 patron;attribute float fond;varying vec4 vPat;varying float vFond;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPat=patron;vFond=fond;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying vec4 vPat;varying float vFond;uniform sampler2D uEcusson,uGalon;uniform vec3 uFond,uDoubl,uOr,uClair;uniform float uCreux,uPorte,uBrode,uTas;float orM=0.,envers=0.,filM=0.,poilM=0.;
    float hM(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    float nM(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hM(i),hM(i+vec2(1,0)),f.x),mix(hM(i+vec2(0,1)),hM(i+vec2(1,1)),f.x),f.y);}
    vec2 pM(vec2 p){float a=nM(p);return vec2(nM(p+vec2(.03,0.))-a,nM(p+vec2(0.,.03))-a)/.03;}
    float creux9=0.;`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {envers=gl_FrontFacing?0.:1.;vec2 q=vec2(vPat.z,vPat.y);float pas=length(fwidth(q));poilM=nM(q*3.1)*.6+nM(q*9.+7.)*.4;vec3 c=mix(uFond*(.62+.30*poilM),uDoubl*(.80+.12*sin(vPat.z*210.)*clamp(1.4-pas*150.,0.,1.)),envers);creux9=envers*mix(uPorte,uCreux,smoothstep(1.35,1.75,vPat.y)); // tant qu'il est porté, l'intérieur est noir ; le fond de la capuche s'éclaire avec les yeux
     {float pl=vPat.w;c*=mix(1.,.30+.70*smoothstep(-.85,.45,pl)+.16*smoothstep(.3,.95,pl),uPorte*(1.-envers));c*=mix(1.,.34+.66*smoothstep(-.95,.40,vFond)+.12*smoothstep(.35,1.,vFond),uTas);} // au fond des tuyaux, l'ombre ; sur l'arête, le jour
     // Le galon suit les deux bords et l'ourlet ; un filet le double.
     float bd=min(vPat.x,vPat.y),lg=vPat.x<vPat.y?vPat.y:vPat.z*.62;vec4 g=vec4(0.);float net=1.-uTas*smoothstep(.80,1.05,vPat.y);if(bd<.125){g=texture2D(uGalon,vec2(lg/.30,bd/.118));g.r*=step(bd,.118)*net;}
     float ep=max(.0045,pas*.8),fl=smoothstep(ep,ep*.35,abs(bd-.150))*clamp(.0062/max(pas,1e-5),.30,1.)*net;float o=g.r,l=mix(.5,g.b,step(.25,g.r));if(bd<.118)c=mix(c,uFond*.34,(envers>.5?.80:.75)*net);
     // L'écusson : grand dans le dos, petit sur le cœur, tissé aussi dans la doublure.
     vec2 e1=vec2(-vPat.z,vPat.y-1.18)/1.10+.5,e2=vec2((vPat.z<0.?1.:-1.)*(abs(vPat.x)-.36),vPat.y-1.42)/.36+.5;vec2 e=e1;float on=1.;if(any(lessThan(e1,vec2(.0)))||any(greaterThan(e1,vec2(1.)))){e=e2;on=vPat.z>0.?1.:0.;}
     if(on*uBrode>.5&&all(greaterThan(e,vec2(.0)))&&all(lessThan(e,vec2(1.)))){vec4 k=texture2D(uEcusson,e);if(k.r>o){o=k.r*(1.-.45*envers);l=k.b;}c*=1.-.45*k.g*(1.-k.r);}
     float tr=.5+.5*sin((vPat.z*.8+vPat.y)*640.);filM=tr*clamp(1.5-pas*420.,0.,1.);orM=max(smoothstep(.25,.6,o),fl*.85);c=mix(c,mix(uOr*.62,uClair,l)*(.86+.22*filM),orM);diffuseColor.rgb=c*(1.-.97*creux9);}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    {vec2 q=vec2(vPat.z,vPat.y);float pas=length(fwidth(q)),ras=1.-smoothstep(.0012,.0045,pas);vec2 g=pM(q*4.6)*.062+pM(q*13.+3.)*.036;if(ras>0.)g+=(pM(q*170.)*.05+pM(q*vec2(420.,150.))*.04)*ras*(1.-envers*.7);g*=1.-.6*orM;
     vec2 dh=vec2(dot(g,dFdx(q)),dot(g,dFdy(q)));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
    .replace('#include <specularmap_fragment>','float specularStrength=mix(mix(.015,.30,envers),.75,orM)*(1.-.95*creux9);')
    .replace('#include <opaque_fragment>',`{float nv=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);vec3 li=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));float v=(1.-orM)*(1.-envers);
     outgoingLight=mix(outgoingLight,outgoingLight*(.50+.30*nv)+mix(uFond,vec3(1.),.16)*li*(pow(1.-nv,2.1)*(.55+.5*poilM)+.05),v);outgoingLight+=uDoubl*li*pow(1.-nv,3.)*.35*envers*(1.-orM)*(1.-creux9);}
    #include <opaque_fragment>`)}
  return m
 }
 // La broderie : l'emblème au point de satin, cerné d'un fil clair, dans une couronne de rinceaux. Rouge : le fil d'or ; vert : l'ombre qu'il porte ; bleu : ce qui accroche la lumière.
 function* broder(g,nom){
  const S=512,encre=(r9,v,b9)=>`rgb(${r9},${v},${b9})`;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,S,S)
  g.save();g.filter='blur(7px)';g.fillStyle=g.strokeStyle=encre(0,190,0);R9.embleme(g,nom,S/2+3,S/2+5,150);g.fill('evenodd');g.lineWidth=16;g.beginPath();g.arc(S/2,S/2+3,214,0,tau);g.stroke();g.restore();yield
  // Fil couché : des traits serrés, tous dans le même sens, découpés par la figure.
  g.save();R9.embleme(g,nom,S/2,S/2,150);g.fillStyle=encre(225,60,110);g.fill('evenodd');g.clip('evenodd');for(let i=-S;i<S;i+=5){g.lineWidth=2.4;g.strokeStyle=encre(255,40,205);g.beginPath();g.moveTo(i,0);g.lineTo(i+S*.55,S);g.stroke();g.lineWidth=1.1;g.strokeStyle=encre(215,60,40);g.beginPath();g.moveTo(i+2.6,0);g.lineTo(i+2.6+S*.55,S);g.stroke()}g.restore();yield
  g.lineJoin='round';R9.embleme(g,nom,S/2,S/2,150);g.lineWidth=6.5;g.strokeStyle=encre(235,70,60);g.stroke();g.lineWidth=2.6;g.strokeStyle=encre(255,40,240);g.stroke()
  // La couronne : deux filets, des perles, seize feuilles qui se suivent.
  for(const [r9,w] of [[236,5],[196,3.5]]){g.lineWidth=w;g.strokeStyle=encre(245,60,190);g.beginPath();g.arc(S/2,S/2,r9,0,tau);g.stroke()}yield
  for(let i=0;i<16;i++){const a=i*tau/16;g.save();g.translate(S/2+216*sin(a),S/2-216*cos(a));g.rotate(a);for(const f of [-1,1]){g.fillStyle=encre(240,60,f>0?200:120);g.beginPath();g.moveTo(-30,f*2);g.quadraticCurveTo(-6,f*19,26,f*3);g.quadraticCurveTo(-2,f*4,-30,f*2);g.fill()}g.fillStyle=encre(255,40,250);g.beginPath();g.arc(38,0,5,0,tau);g.fill();g.restore()}
 }
 function galonner(g,nom){
  const G=galons[bordures[souche12(nom)]?.g||'entrelacs']||galons.entrelacs,W9=256,H9=128,D=(e,h)=>{const [r9,b9]={ombre:[90,20],fil:[235,130],clair:[255,235],fond:[60,20],joyau:[255,200],bord:[240,150]}[e]||[200,120];g.fillStyle=g.strokeStyle=`rgb(${r9},60,${b9})`};g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W9,H9)
  for(const [y,h] of [[2,7],[113,7]]){g.fillStyle='rgb(245,60,185)';g.fillRect(0,y,W9,h);g.fillStyle='rgb(255,40,245)';g.fillRect(0,y+2,W9,2)}for(let i=0;i<16;i++){g.fillStyle='rgb(240,60,170)';g.beginPath();g.arc(8+i*16,124,4,0,tau);g.fill()}
  const n=2;for(let k=-1;k<=n;k++){g.save();g.translate((k+.5)*W9/n,61);g.scale(W9/n/G.pas,46);G.trace(g,D);g.restore()}g.setTransform(1,0,0,1,0,0)
 }
 // Sous la capuche, la tête n'est qu'une ombre : ce qui sortirait de l'étoffe (cornes, ailes, cimier) s'efface, sauf ce qui pointe devant, par le jour.
 const uBoule={value:new T.Vector4(0,-99,0,1)},uDevant={value:V(0,0,-1)},sous=new T.MeshLambertMaterial({color:0x06070c,side:T.DoubleSide});sous.customProgramCacheKey=()=>'sous11';sous.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBoule,uDevant})
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMonde;').replace('#include <project_vertex>','#include <project_vertex>\nvMonde=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMonde;uniform vec4 uBoule;uniform vec3 uDevant;').replace('void main() {','void main() {\nvec3 b9=vMonde-uBoule.xyz;float f9=dot(b9,uDevant);if(length(b9)>uBoule.w&&(f9<.2||length(b9-uDevant*f9)>.36))discard;')}
 const encapuchonner=(p,S)=>{const vu=o=>{for(let q=o;q&&q!==p.root;q=q.parent)if(!q.visible)return false;return true};p.head.traverse(m=>{if(m.isMesh&&m!==p.eyes&&m.parent!==p.eyes&&vu(m)&&!Object.values(p.accents).includes(m)){S.mats.push([m,m.material]);m.material=sous}})}
 const boule=p=>{p.head.updateWorldMatrix(true,false);const v=p.head.localToWorld(V(0,M9.TETE,0));uBoule.value.set(v.x,v.y,v.z,.615);uDevant.value.set(0,0,-1).transformDirection(p.head.matrixWorld)}
 M9.TETE=.11
 if(riche&&layered){
  coulisses.file.push(()=>aisance?.figurants?.push(()=>new T.Mesh(new T.BoxGeometry(1,1,1),sous)))
  coulisses.file.push(()=>{
   const toile=(w,h,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=new T.CanvasTexture(c);q.anisotropy=8;q.minFilter=T.LinearMipmapLinearFilter;if(rep)q.wrapS=T.RepeatWrapping;return [c,q]},tiroirs=[] // à chacun des deux sa broderie : l'un n'efface pas l'autre
   const g=new T.BufferGeometry(),I=[],P=new Float32Array(N*3),K=new Float32Array(N*4),U=new Float32Array(N*2);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=j*W+i;U[a*2]=i/NX;U[a*2+1]=1-j/NY;if(j<NY&&i<NX)I.push(a,a+1,a+W,a+1,a+W+1,a+W)}
   // Le patron en mètres : distance au bord de devant, à l'ourlet, au milieu du dos ; puis si l'on est au creux (-1) ou sur l'arête (1) d'un pli.
   porter(9,P);const L9=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]),bas=new Float32Array(N);for(let j=NY-1;j>=0;j--)for(let i=0;i<W;i++)bas[j*W+i]=bas[(j+1)*W+i]+L9(j*W+i,(j+1)*W+i)
   for(let j=0;j<H;j++){let m=0;for(let i=0;i<W;i++)m+=bas[j*W+i]/W;const t9=[0];for(let i=1;i<W;i++)t9.push(t9[i-1]+L9(j*W+i-1,j*W+i));const tot=t9[NX];for(let i=0;i<W;i++){const k=(j*W+i)*4;K[k]=min(t9[i],tot-t9[i]);K[k+1]=m;K[k+2]=t9[i]-tot/2;K[k+3]=clamp(B9[(j*W+i)*8+4]/(.115*max(.12,clamp((2.4-B9[j*W*8+1])/2.2))),-1,1)}}
   for(const [k,x,w] of [['position',P,3],['normal',new Float32Array(N*3),3],['uv',U,2],['patron',K,4],['fond',tas().A,1]])g.setAttribute(k,new T.BufferAttribute(x,w));g.setIndex(I);g.attributes.position.setUsage(T.DynamicDrawUsage);g.attributes.normal.setUsage(T.DynamicDrawUsage)
   const m=new T.Mesh(g,velours());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.visible=false;world.add(m)
   // La fibule : une rosace d'or, sa pierre.
   const F9=new Mason();F9.lathe(0,0,0,[[0,.012],[.062,.010],[.074,-.004],[.070,-.018],[0,-.02]],0xe5a93c,4,20,{rx:-PI/2});for(let i=0;i<10;i++){const a=i*tau/10;F9.ball(.056*sin(a),.056*cos(a),-.012,.013,.013,.010,0xffdc77,4,8)}F9.ball(0,0,-.012,.033,.033,.022,0xb01f2a,0,14);const f=group(world);F9.build(f);f.visible=false
   const cape9=p=>(p===a?myLook():p.look)?.cape||(p===a?'azur':'') // sans tenue à lui, un rival garde les couleurs de son camp
   // Peint ce qui manque à qui va entrer. Vrai s'il restait quelque chose à peindre.
   const peindre=p=>{const n=p===a?0:1,o=tiroirs[n]??={E:toile(512,512),G:toile(256,128,true)},nom=R9.nomBlason(p),k=cape9(p);
    if(o.nom!==nom){o.nom=nom;for(const _ of broder(o.E[0].getContext('2d'),nom));o.E[1].needsUpdate=true;R.initTexture?.(o.E[1]);return true}
    if(o.cape!==k){o.cape=k;galonner(o.G[0].getContext('2d'),k);o.G[1].needsUpdate=true;R.initTexture?.(o.G[1]);return true}return false}
   const habiller=p=>{while(peindre(p));const o=tiroirs[p===a?0:1],k=cape9(p),w=wares.cape.items[k]||{main:p.team,second:p.team,hem:gold},c=new T.Color();u9.uEcusson.value=o.E[1];u9.uGalon.value=o.G[1]
    // Une étoffe claire se fonce un peu : sous la lune, un manteau blanc ne serait plus un mystère.
    c.setHex(w.main);const cl=max(c.r,c.g,c.b);u9.uFond.value.copy(c).multiplyScalar(cl>.55?.62:.9);u9.uDoubl.value.setHex(w.second!==undefined&&w.second!==w.main?w.second:w.hem??gold).multiplyScalar(.75);u9.uOr.value.setHex((w.bord||bordures[k])?.fil??w.hem??gold);u9.uClair.value.copy(u9.uOr.value).lerp(c.setHex(0xffffff),.55)}
   O11=M9.objets={m,g,f,habiller,peindre};M9.couleurs=u9
  })
  const local=(S,p)=>{const x=p[0]-S.x,z=p[2]-S.z,s=sin(S.h),c=cos(S.h);return [x*c-z*s,p[1]-S.sol,x*s+z*c]},dirige=(S,v)=>{const s=sin(S.h),c=cos(S.h);return [v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c]}
  const jeter=(Q,{bref,film,geste,plans})=>({T:Q.fin,bref,dit:Q.coupe+.34,film,Q,
   debut(p,S){R9.voile?.cape();S.vu=[p.suit,p.cape,p.plume].map(o=>o&&[o,o.visible]);S.parti=0;S.arme0=p.armed;p.armed=false;S.son9=canal();O11.habiller(p);O11.m.visible=O11.f.visible=true;O11.m.position.set(S.x,S.sol,S.z);O11.m.rotation.y=S.h;S.fait9=M9.marche(S.t0,Q);const [x,,z]=R9.la(S,0,S.fait9-Q.route);presente.poser(p,x,z,S.h);R9.noircir(p,S);p.cape.visible=p.plume.visible=false;encapuchonner(p,S);if(p.suit)p.suit.visible=false;S.vf=null},
   rendre(S,i,j){for(const q of S.vu?.slice(i,j)||[])if(q)q[0].visible=q[1]},
   pas(p,S,X,d){
    const {stop:STOP,route:ROUTE,leve:LEVE,arrache:ARRACHE,coupe:COUPE}=Q,bruit=(nom,o)=>R9.bruit(nom,S.son9?{...o,vers:S.son9.g}:o),m=M9.marche(X,Q)-S.fait9;if(m>0){move(p,S.h,m);S.fait9+=m}else if(X>STOP&&!S.la){S.la=1;p.x=S.x;p.z=S.z}
    if(X>=ARRACHE)this.rendre(S,0,1);if(p.eyes)p.eyes.visible=X>=LEVE+Q.monte*.75;clameur(X>COUPE?1.5:.12);tribunes.chut=X<ARRACHE?.75:0
    if(X>=COUPE&&!S.parait){S.parait=1;R9.eclaircir(p,S);this.rendre(S,1);p.cape.reset?.();p.armed=S.arme0;p.x=S.x;p.z=S.z}geste?.(p,S,X,bruit)
    if(X<ARRACHE&&fumees.grain){S.brume=(S.brume||0)+d*22;while(S.brume>1){S.brume--;const a9=alea(tau),r9=alea(.7,2.3),[x,,z]=R9.la(S,r9*sin(a9),r9*cos(a9)-ROUTE+S.fait9);fumees.grain(0,x,S.sol+alea(.05,.22),z,alea(.5,.95),.16,alea(1,1.7),alea(-.25,.25),alea(.02,.10),alea(-.25,.25),[.20,.23,.32],.2)}}
    ;[.154,.40,.66,.923].forEach((k,i)=>S.une('pas'+i,k*STOP,()=>{boum(54+4*(i%2),geste?.22:.16,.34);foley(420,110,.22,.16);bruit('velours',{g:geste?.24:.16,v:geste?.58:.7});if(geste)R9.secoue(.16);const [px,,pz]=R9.la(S,i%2?.2:-.2,M9.marche(k*STOP,Q)-ROUTE+.15);poussiere(px,pz,{n:4,v:.8,taille:.26,force:.4,haut:.25})}))
    S.une('yeux',LEVE+Q.monte*.75,()=>{tone(150,300,.6,'sine',.09);tone(604,906,.5,'sine',.03)});S.une('saisit',ARRACHE-.06,()=>{foley(1500,600,.10,.22)});S.une('arrache',ARRACHE+.02,()=>{S.son9?.rendre();bruit('velours',{g:1.4,v:1});bruit('claque11',{g:.9});foley(900,2600,.18,.3);tone(1700,1500,.3,'sine',.05);R9.secoue(.5)});S.une('passe',COUPE-.05,()=>{bruit('velours',{g:1.6,v:1.35});bruit('claque11',{g:1.1,v:.85})})
    S.une('parait',COUPE+.06,()=>{boum(64,.45,.6);cheer(1.6);tribunes.ola.prete=0;tribunes.lancerOla?.();R9.secoue(.7);tone(1320,1290,.7,'sine',.05);onde(S.x,S.z,2.6,.7)});S.une('tombe',COUPE+Q.passe+TOUCHE/Q.chute,()=>{bruit('claque11',{g:.7,v:.6});foley(300,90,.35,.3);const [cx,cz]=TAS(S.tombe),[x,,z]=R9.la(S,cx,-cz);poussiere(x,z,{n:14,v:1.5,taille:.42,force:.45,haut:.25,rayon:.8})})
   },
   vue:(()=>{
    const v=R9.vues(...plans)
    return (p,S,X,u)=>{
     const {route:ROUTE,leve:LEVE,arrache:ARRACHE,coupe:COUPE,monte:MONTE,passe:PASSE}=Q,r=v(p,S,X,u),q=R9.cadrer(S,r),x=X-COUPE,G9=O11.g,P=G9.attributes.position.array,ouvre=etape(LEVE+MONTE*.65,LEVE+MONTE*1.1,X),tait=geste?etape(LEVE+MONTE+.02,LEVE+MONTE+.2,X)*(1-etape(ARRACHE,ARRACHE+.05,X)):0
     u9.uCreux.value=(1-.36*ouvre)*(1-etape(ARRACHE-.02,ARRACHE+.16,X));u9.uPorte.value=1-etape(ARRACHE,ARRACHE+.22,X);u9.uBrode.value=X<COUPE+PASSE?1:0;u9.uTas.value=etape(TOUCHE,TOUCHE+.5,(x-PASSE)*Q.chute);S.tombe=(S.cote9||0)>.05?-1:1;if(X<COUPE)boule(p);const o=local(S,q.p);if(X<COUPE){porter(X,P,etape(ARRACHE-(geste?.30:.12),ARRACHE,X),Q);if(X>ARRACHE)voile(X,P,o,Q)}
     else if(x<PASSE){const f=dirige(S,[q.c[0]-q.p[0],q.c[1]-q.p[1],q.c[2]-q.p[2]]),l=hypot(...f)||1,F=f.map(k=>k/l),D=[-F[2],0,F[0]],n=hypot(D[0],D[2])||1;D[0]/=n;D[2]/=n;const H9=[D[1]*F[2]-D[2]*F[1],D[2]*F[0]-D[0]*F[2],D[0]*F[1]-D[1]*F[0]];passer(clamp(x/PASSE),P,{o,f:F,d:D,h:H9,cote:-S.tombe})} // elle file du côté où elle va retomber
     else chuter((x-PASSE)*Q.chute,P,S.tombe)
     G9.attributes.position.needsUpdate=true;lisser(G9)
     // La fibule ferme le col, puis saute.
     {const f=O11.f,j=M9.COL*W,a9=j*3,b9=(j+NX)*3,vf=S.vf;if(X<ARRACHE){f.position.set(...R9.la(S,(P[a9]+P[b9])/2,-(P[a9+2]+P[b9+2])/2+.045,(P[a9+1]+P[b9+1])/2));f.rotation.set(0,S.h,0)}else{if(!vf)S.vf={x:f.position.x,y:f.position.y,z:f.position.z};const T9=X-ARRACHE,va=min(T9,.78)+.16*(1-Math.exp(-5*max(0,T9-.78))),[dx,,dz]=R9.la(S,1.1*va*S.tombe,1.7*va),y=S.vf.y+2.3*T9-5.2*T9*T9;f.position.set(S.vf.x+dx-S.x,max(S.sol+.03,y),S.vf.z+dz-S.z);f.rotation.set(y>S.sol+.03?T9*17:PI/2,S.h+T9*3,0)}f.visible=X<COUPE||X>COUPE+.3}
     const k=etape(0,geste?.9:.5,X),b9=etape(ARRACHE,COUPE,X);R9.lune(x<0?.74*k*(1-.35*b9):.34*(1-etape(0,.4,x)),x<0?(mix(1,.20,k)+.26*b9)*(1-.25*tait):mix(1.12,1,etape(.05,.8,x)))
     // La lune dans son dos dessine le bord du manteau ; ses yeux éclairent la capuche ; quand l'étoffe s'ouvre, le jour la prend de face.
     const oe=ouvre;if(x<0&&X>ARRACHE+.04)R9.eclaire(p,S,0,0xffe0b0,9*b9,o[0]*.62+.7,-o[2]*.62,2.3,7);else R9.eclaire(p,S,0,0xffa838,x<0?(1.9+.7*tait*(1+.25*sin(X*31)))*oe:3.5*Math.exp(-x*3),0,x<0?.62:1.2,1.62,x<0?1.5:5);R9.eclaire(p,S,1,0xcfdcff,x<0?30*k*(1-.6*b9):3*Math.exp(-x*3),-1.0,x<0?-2.3-ROUTE+M9.marche(X,Q):-1.4,2.9,8)
     const serre9=X>LEVE-.06&&X<ARRACHE-.10;R9.rayonne(S,[[[-3.0,-6.5,6.6],[-.9,1.4,0],.35,1.1],[[-1.6,-6.8,6.8],[.3,1.6,0],.25,.8],[[1.4,-6.6,6.7],[1.7,1.2,0],.3,.9],[[3.0,-6.4,6.5],[2.6,.6,0],.2,.7],[[-.2,-6.8,7],[-.2,1.9,0],.14,.5]],x<0?.26*k*(serre9?.4:1):.30*(1-etape(.1,.9,x)),x<0?0xbfd0ff:0xffd79a)
     return r}
   })(),
   fin(p,S){S.son9?.taire(.4);this.rendre(S,0);R9.eclaircir(p,S);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;p.root.visible=true;p.oeil11=undefined;if(p.cape)parade.souffler(p,0);if(p.eyes)p.eyes.visible=true;A.nuit=0;tribunes.chut=0;O11.m.visible=O11.f.visible=false}})
  // Le geste de la grande : les bras le long du corps sous l'étoffe, la main qui cherche le col, l'arrachement d'un trait, le bras qui finit au ciel, puis l'arme qui se couche sur l'épaule, sans se presser.
  const VOLE={noms:['rx','ry','tx','ty','bas','py'],
   b:[[3.20,.30,.02,-.16],[3.52,.14,.38,-.52],[3.68,.02,.44,-.60],[3.86,.98,.80,-.24],[4.24,.94,.86,-.18],[4.62,.80,1.00,-.16],[5.24,.80,1.00,-.16],[5.58,.82,.66,-.26],[5.92,.64,.34,-.40]],
   a:[[3.40,-.30,.02,-.16],[3.86,-.64,.30,-.18],[4.24,-.76,.40,-.06],[5.24,-.78,.42,-.06],[5.90,-.60,.10,-.30]],
   l:[[4.24,-1.05,1.05],[4.62,-1.15,1.36],[5.24,-1.15,1.36],[5.90,-2.72,.96]],
   c:[[2.62,-.06,0,-.34,0,0,0],[3.28,.02,0,.06,0,0,0],[3.52,-.02,.06,.04,0,.02,0],[3.68,-.10,.18,.00,0,.06,-.01],[3.86,.12,-.26,.04,0,.02,.02],[4.24,.12,-.12,.08,0,0,.02],[4.62,.17,0,.14,0,0,.03],[5.24,.15,0,.12,0,0,.03],[5.90,.05,.05,.03,.04,.01,0]],
   s:[[4.24,-.10,.05,.10,-.08],[5.50,-.12,-.08,.12,.12]]}
  const partir=(p,S,X,bruit)=>{
   if(X>2.4)tenir(p,VOLE,X);if(p.weapon==='hammer'&&p.mise9){const w=etape(5.25,5.8,X);p.mise9.b[0]+=.08*w;if(p.point)p.point[0]+=.42*w}const Q=GRAND,x=X-Q.coupe,yeux=Q.leve+Q.monte*.75;S.lent=x<0?1:mix(.55,1,etape(.25,.7,x));if(x>=0&&p.cape){parade.souffler(p,1.1*Math.exp(-x*1.7)+.16,S.tombe||1);p.cime9=[.45*Math.exp(-x*2.6)*cos(x*8),.05*sin(X*3)]}
   if(p.lids&&X>yeux-.02)p.oeil11=X<yeux+.12?1.8*ease((X-yeux)/.12):1+.8*Math.exp(-(X-yeux-.12)*4)+(x<0?.10*sin(X*23):0)
   S.une('vent',.05,()=>foley(260,520,1.6,.10));S.une('arret',Q.stop+.04,()=>bruit('velours',{g:.30,v:.5}));S.une('leve',Q.leve,()=>{foley(300,180,.7,.10);tone(64,88,.8,'sine',.10)});S.une('tait',Q.leve+Q.monte+.06,()=>S.son9?.taire(.2));S.une('coeur',3.38,()=>parade.son.coeur(.62));S.une('epaule',5.80,()=>{foley(2200,420,.16,.2);tone(980,940,.4,'sine',.03)})}
  Object.assign(L.cape,{note:'Une silhouette sous un grand manteau de velours. Seuls ses yeux brillent. Puis il vole.'},
   jeter(GRAND,{bref:.2,geste:partir,film:film([0,{a:[-.30,.02,-.16],b:[.30,.02,-.16],l:[0,1.5],c:{rx:-.06,tx:-.34}}],[GRAND.fin,{}]),
    plans:[
     // L'ourlet qui passe au ras de l'œil ; la silhouette qui vient, la lune derrière elle ; tout contre la capuche, jusqu'au silence ; l'étoffe qui part ; puis lui, autour de qui l'œil finit de tourner.
     [1.22,(u,X)=>{const f=M9.marche(X,GRAND)-GRAND.route;return {de:[mix(1.62,1.40,u),mix(-.10,.28,ease(u)),mix(.17,.24,u)],a:[0,f+.10,mix(.42,.60,u)],cote:-.12,large:.3,f:44}}],
     [GRAND.leve-.04,u=>({phi:mix(-.36,-.18,u),D:mix(7.0,5.2,ease(u)),y:mix(.44,.68,u),vise:mix(1.42,1.34,u),cote:mix(-.5,-.28,u),f:39})],
     [GRAND.arrache-.10,u=>({de:[mix(.52,.28,ease(u)),mix(2.45,1.88,ease(u)),mix(1.08,1.44,ease(u))],a:[0,.15,1.60],cote:-.10,large:.3,f:34})],
     [GRAND.coupe,u=>({phi:mix(-.38,-.30,u),D:mix(4.4,5.2,ease(u)),y:mix(.80,.70,u),vise:1.44,cote:-.35,f:43})],
     [GRAND.fin,(u,X)=>{const x=X-GRAND.coupe;return {phi:mix(-.74,-.30,etape(0,1.9,x)),D:mix(3.9,4.85,etape(0,1.5,x)),y:mix(.36,.80,etape(0,2.0,x)),vise:mix(1.62,1.34,etape(.5,1.9,x)),f:mix(47,40,etape(0,1.8,x))}}]]}),
   {court:jeter(SERRE,{bref:1.3,film:film([0,{a:[-.30,.02,-.16],b:[.30,.02,-.16],l:[0,1.5],c:{rx:-.06,tx:-.34}}],[1.42,{}],[1.82,{c:{rx:.02,tx:.06}}],[1.86,{b:[.26,.26,-.40]}],[2.00,{b:[.02,.44,-.60],c:{ry:.14}}],[2.16,{v:1,b:[.98,.80,-.26],a:[-.62,.30,-.20],c:{ry:-.24,rx:.10,tx:.04}}],[2.52,{}],[2.54,{a:[-.70,.34,-.10],b:[.62,1.0,-.20],l:[-.42,1.28],c:{ry:0,rx:.10,tx:.08},s:[-.08,.04,.08,-.06]}],[3.0,{}],[3.55,{a:[-.60,.13,-.30],b:[.66,.30,-.40],l:[-.55,.62],c:{rx:.02,tx:.04}}],[4.2,{}]),
    plans:[
     [.66,u=>({de:[mix(1.75,1.35,u),mix(.55,.75,u),mix(.20,.30,u)],a:[0,mix(-1.05,-.55,u),mix(.50,.62,u)],cote:-.15,large:.3,f:42})],
     [SERRE.leve-.06,u=>({phi:mix(-.30,-.20,u),D:mix(6.2,5.2,ease(u)),y:mix(.52,.66,u),vise:1.34,cote:mix(-.5,-.3,u),f:39})],
     [SERRE.arrache-.10,u=>({de:[mix(.46,.30,ease(u)),mix(2.35,1.95,ease(u)),mix(1.16,1.40,u)],a:[0,.15,1.60],cote:-.10,large:.3,f:34})],
     [SERRE.coupe,u=>({phi:mix(-.36,-.30,u),D:mix(4.5,5.1,ease(u)),y:mix(.80,.72,u),vise:1.42,cote:-.35,f:43})],
     [SERRE.fin,(u,X)=>{const x=X-SERRE.coupe;return {phi:mix(-.62,-.32,etape(0,1.1,x)),D:mix(4.0,4.75,etape(0,.9,x)),y:mix(.42,.82,etape(0,1.2,x)),vise:mix(1.52,1.32,etape(.2,1.2,x)),f:mix(46,40,etape(0,1.1,x))}}]]})})
 }
}
//@@ coiffe.js
'use strict'
// La coiffe de mailles. Quand un chevalier renverse la tête pendant son entrée, l'œil posé à ses pieds regardait dans un heaume vide. Une cloche de mailles y descend, de la visière jusque dans le col :
// le haut suit la tête, le bas suit le buste, et la maille s'étire entre les deux. Elle ne vit que le temps d'une entrée où l'on lève les yeux ; en combat, rien de neuf ne se dessine.
// pour : les entrées qui la demandent. C'est l'étoffe de l'armure portée (même matière, mêmes teintes), un seul dessin de moins de cinq cents facettes.
const coiffe13={pour:new Set(['foudre','ciel','corbeaux','cape'])}
if(!R.software){
 const C=coiffe13,{atan2,floor}=Math,N=40,RAB=.17,TETE=.943,coupes=new Map()
 // Sous ce heaume-là, jusqu'où aller sans toucher la tôle ? On lit la paroi secteur par secteur, juste au-dessus de son bord.
 const paroi=g=>{const P=g.attributes.position.array,I=g.index?.array,n=I?I.length:P.length/3,L=new Float32Array(N).fill(9)
  for(let i=0;i<n;i+=3){const a0=(I?I[i]:i)*3,a1=(I?I[i+1]:i+1)*3,a2=(I?I[i+2]:i+2)*3,y0=P[a0+1],y1=P[a1+1],y2=P[a2+1];if(min(y0,y1,y2)>-.13||max(y0,y1,y2)<-.215)continue
   for(let j=0;j<=4;j++)for(let k=0;k<=4-j;k++){const u=j/4,v=k/4,w=1-u-v,y=y0*u+y1*v+y2*w;if(y>-.13||y<-.215)continue;const x=P[a0]*u+P[a1]*v+P[a2]*w,z=P[a0+2]*u+P[a1+2]*v+P[a2+2]*w,r=hypot(x,z);if(r<.24)continue;const s=floor(((atan2(x,-z)/tau+1)%1)*N)%N;L[s]=min(L[s],r)}}
  const pres=L.map((_,s)=>min(.46,L[s],L[(s+1)%N],L[(s+N-1)%N])) // un secteur ouvert prend la mesure de ses voisins
  return pres.map((_,s)=>.5*pres[s]+.25*(pres[(s+1)%N]+pres[(s+N-1)%N])-.03)}
 // Rangs : [rayon, part du rayon de la tôle, hauteur debout, part de la tête, ovale, ombre]. Le tissage se compte sur la hauteur au repos : RAB en donne d'avance aux rangs du haut, pour que l'anneau reste rond quand la maille s'étire.
 const RANGS=[[.285,0,.585,0,.84,.45],[.322,0,.652,0,.86,.80],[.350,.10,.690,.28,.88,1.05],[.372,.45,.712,.55,.93,1.15],[.388,.80,.732,.80,.97,1.10],[.40,1,.750,.95,1,.90],[.40,1,.768,1,1,.55]]
 const tailler=g=>{let q=coupes.get(g);if(q)return q;const W=paroi(g),M=new Smith();M.on('body')
  M.patch((u,v,i,j)=>{const [r0,k,y,w,sz,o]=RANGS[j],a=tau*u,r=mix(r0,W[i%N],k);return [r*sin(a),y+w*RAB,-r*sz*cos(a),o]},N,RANGS.length-1,7,{out:[0,.72,0]})
  q=M.suitGeometry();const S=q.attributes.skinIndex.array,P=q.attributes.skinWeight.array;for(let j=0,n=0;j<RANGS.length;j++)for(let i=0;i<=N;i++,n++){S[n*4]=0;S[n*4+1]=1;P[n*4]=1-RANGS[j][3];P[n*4+1]=RANGS[j][3]}
  coupes.set(g,q);return q}
 C.mettre=p=>{if(!p.suit?.isSkinnedMesh||!p.head.visible||!p.worn?.heaume)return;const g=tailler(p.worn.heaume.m.geometry);let m=p.coiffe13
  if(!m){m=p.coiffe13=new T.SkinnedMesh(g,p.cloak);m.bind(new T.Skeleton([p.body,p.head],[new T.Matrix4(),new T.Matrix4().makeTranslation(0,-TETE-RAB,0)]),new T.Matrix4());m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.userData.suit=true;m.name='coiffe13'}
  m.geometry=g;m.material=p.cloak;m.visible=p.suit.visible;p.root.add(m)}
 C.oter=p=>{const m=p?.coiffe13;if(m){m.visible=false;m.removeFromParent()}} // elle quitte le chevalier, qui redevient tel qu'il était
 // Sous le grand manteau, l'armure est cachée : la coiffe attend avec elle.
 {const A=apparat,d0=A.debut,p0=A.pas,f0=A.fin;A.pas=(p,x,k)=>{p0(p,x,k);const q=A.en?.p,m=q?.coiffe13;if(m?.parent)m.visible=q.suit.visible&&q.head.visible};A.debut=(p,d,cle)=>{const S=d0(p,d,cle);if(C.pour.has(S.cle))C.mettre(p);return S};A.fin=p=>{const S=A.en;if(S&&(!p||S.p===p))C.oter(S.p);f0(p)}}
}
//@@
