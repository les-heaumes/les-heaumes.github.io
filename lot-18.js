// Les Heaumes : 18 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ bientour.js
'use strict'
function tour11(M){
 const r=dice(197),q=quayLevel,bois=0x5d4433,clair=0xb98a5c,ardoise=0x47678a,X=57.9,Z=45.9,i0=M.idx.length,R=2.05
 M.at(X,q,Z,0,()=>{
  M.lathe(0,0,0,[[2.72,-2.4],[2.52,.05],[2.26,.60],[2.12,1.1],[2.04,4.6],[2.02,7.7],[2.16,8.1]],0xd8c09b,2,18);for(const y of [3.15,6.05])M.lathe(0,y,0,[[2.05,-.10],[2.20,.0],[2.05,.10]],limestone,10,18)
  for(let i=0;i<7;i++){const a=.5+i*tau/7;M.box(2.0*sin(a),7.15,-2.0*cos(a),.15,.17,.07,0x4a3d36,0,{ry:-a,skip:'b'})}
  for(const [a,y] of [[-.55,1.95],[.75,4.55],[-2.45,4.55],[-1.02,4.55],[2.35,4.55]])M.at(2.045*sin(a),y,-2.045*cos(a),-a,()=>craft.window(M,0,0,.52,.96,r,{stone:true,cols:2,rows:3}))
  const huit=(k,fn)=>{for(let i=0;i<8;i++)M.at(0,0,0,i*PI/4+k*PI/8,()=>fn(i))};huit(1,()=>{M.box(0,7.92,-2.46,.17,.17,1.10,bois,3,{skip:'b'});M.box(0,7.42,-2.36,.15,1.16,.15,bois,3,{rx:-.72,skip:'tu'})})
  M.lathe(0,8.14,0,[[2.0,-.10],[3.02,-.08],[3.06,.05],[2.98,.12]],bois,3,8,{from:PI/8});M.lathe(0,8.24,0,[[2.90,0],[2.86,1.02]],clair,11,8,{from:PI/8});M.lathe(0,9.26,0,[[2.80,-.05],[2.96,-.03],[2.96,.05],[2.70,.05]],bois,3,8,{from:PI/8});M.disc(0,8.30,0,2.80,0x7a5638,11,8)
  huit(1,()=>{M.box(0,9.42,-2.86,.19,2.36,.19,bois,3,{skip:'tu'});M.ball(0,8.16,-3.02,.10,.12,.10,bois,3,6)});huit(0,()=>{const e=2.86*sin(PI/8);for(const s of [-1,1])M.box(s*(e-.30),10.16,-2.66,.10,.72,.10,bois,3,{rz:s*.80,skip:'tu'});M.box(0,8.76,-2.69,.09,1.0,.07,bois,3,{skip:'tub'})})
  M.lathe(0,10.58,0,[[2.74,-.14],[3.0,-.12],[3.0,.06]],bois,3,8,{from:PI/8})
  M.lathe(0,10.56,0,[[3.52,-.20],[3.16,.12],[2.30,1.02],[1.42,2.35],[.72,3.90]],ardoise,4,8,{from:PI/8});M.lathe(0,10.50,0,[[2.9,.04],[3.50,-.17]],0x4a3026,3,8,{from:PI/8})
  M.lathe(0,14.40,0,[[.78,0],[.84,.10],[.60,.16]],bois,3,8,{from:PI/8});M.lathe(0,14.54,0,[[.40,0],[.44,.62]],0xffdf9a,0,8,{from:PI/8,glow:1.1});huit(1,()=>M.box(0,14.86,-.46,.07,.66,.07,bois,3,{skip:'tu'}));M.lathe(0,15.18,0,[[.66,-.06],[.52,.10],[.24,.60],[.05,1.10]],ardoise,4,8,{from:PI/8})
  M.cyl(0,16.62,0,.018,.018,.8,iron,0,5,{open:true});M.ball(0,16.30,0,.085,.085,.085,brass,0,7);M.at(0,16.84,0,-.7,()=>{M.sheet([[-.52,.0,0],[-.40,-.14,0],[.40,-.14,0],[.56,.04,0]],brass,0);for(const [x,h] of [[-.22,.42],[.08,.56],[.34,.36]]){M.sheet([[x-.14,.03,0],[x+.13,.03,0],[x+.10,h,0],[x-.10,h,0]],brass,0)}})
  {const p=M.point(0,14.84,0);lamps.push([p.x,p.y,p.z])}
  M.at(0,0,0,-PI/2-.55,()=>{M.box(0,5.5,-2.55,.14,.14,1.3,bois,3);M.box(0,5.1,-2.35,.10,.9,.10,bois,3,{rx:.85});M.cyl(0,5.32,-3.08,.13,.13,.08,iron,0,9,{rz:PI/2});M.strand([[0,5.24,-3.20],[0,3.2,-3.20],[.02,1.5,-3.18]],()=>.018,0xc9a56b,9,4);M.lathe(.02,.95,-3.18,[[.16,0],[.21,.30],[.19,.52]],0x9a6a3c,3,9)})
 })
 const F=biens.liste.tour?.F;if(F)M.at(F.X,F.y,F.Z,F.ry,()=>{percer11(M,F,i0);craft.bracketLamp(M,1.12,2.55,.40);M.at(0,3.86,-.15,0,()=>{M.box(0,0,0,.72,.78,.16,limestone,10,{skip:'b'});M.at(0,0,-.09,0,()=>craft.sun(M,.62,0xd9982c))})})
}
{const W1=6.6,W2=7.4,W3=6.9,rond=w=>r=>[{x:r.x,z:r.z,r:w/2-.86}],dans=w=>(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<w/2-.55,socle=(r,c=0xb9a486)=>{const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>M.lathe(0,0,0,[[R0+.24,-1.0],[R0+.20,-.03],[R0-.02,-.012]],c,2,8,{from:PI/8}));M.build(town,{cast:false})}
biens.ajouter('tour',{
 nom:'La tour du Guet',prix:900,q:'mer',lieu:'Au bout du Môle des Voiliers',
 dit:'On y guettait les voiles ennemies. Aujourd\u2019hui on y compte les barques qui rentrent. Du hourd, tout là-haut, tu vois le port entier, la ville et la mer.',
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
  tour3:{titre:'Le hourd',w:W3,d:W3,h:2.7,octo:true,dehors:true,toit:6,zoom:7.4,milieu:[0,-.4],dalle9:dalleRonde11(0),sols9:rond(W3),dedans:dans(W3),origine:{sol:'blanchi',mur:'chaux',bois:'brun'},rai:[-.30,-.50,-.62],lights:[[0,2.3,0,6,true],[0,2.2,1.4,4]],pris:()=>[[-9,9]],
   vue:[57.9,45.9,6.85,PI/2,'mer quai large front hauts sud nord'],plafond:3.5,lustre:.6,
   cotes:Object.fromEntries(huit11.map(c=>[c,Object.assign(panOuvert11(c,W3,{haut:2.40,H:2.7}),c==='sud'?{baies:[{u:0,w:1.2,h:2.12}]}:{})])),fixes:[],libres:[[0,-2.5,1.5,1.5]],
   garnir(r){r.hauts=[];toitRond11(r,{Y:2.72,faite:6.0});bancsRonds11(r,['est','ouest','nord','ne','no','se','so'])
    const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>{
     M.lathe(0,0,0,[[2.6,-7.8],[2.55,-1.05]],0xd8c09b,2,14);M.lathe(0,0,0,[[2.5,-.42],[R0+.14,-.36],[R0+.16,-.05],[R0-.02,-.012]],0x5d4433,3,8,{from:PI/8});for(let i=0;i<8;i++)M.at(0,0,0,i*PI/4+PI/8,()=>M.box(0,-.80,-2.95,.17,1.3,.17,0x5d4433,3,{rx:-.72,skip:'tu'}))
     for(let i=0;i<8;i++){const h=i*PI/4,q=i%2?.62:1.06;for(const s of [-1,1])M.sheet([[0,i%2?.016:.020,0],[s*.13*cos(h)+.26*sin(h),i%2?.016:.020,-s*.13*sin(h)+.26*cos(h)],[q*sin(h),i%2?.016:.020,q*cos(h)]],s>0?0x28506f:0xf0e2c0,3)}M.lathe(0,.004,0,[[1.12,0],[1.14,.014],[1.18,.014],[1.20,0]],brass,0,36)
     M.box(0,5.75,0,.20,.9,.20,0x5d4433,3);M.cyl(0,4.75,0,.016,.016,1.2,iron,0,5);M.lathe(0,3.72,0,[[.34,0],[.33,.05],[.24,.22],[.20,.40],[.10,.50],[.03,.53]],brass,0,16);M.ball(0,3.70,0,.06,.08,.06,iron,0,8);M.strand([[0,3.66,0],[.02,3.2,0],[0,2.62,.02]],()=>.012,0xc9a56b,9,5);M.ball(0,2.58,.02,.035,.06,.035,0xb52a2a,9,7)});M.build(town)}}},
 passages:[['tour','est',0,1.15,2.25,'monte','tour2','sud',0,1.15,2.25,{pierre:true,retour:{pierre:true}}],['tour2','est',0,1.15,2.25,'monte','tour3','sud',0,1.2,2.12,{pierre:true,retour:{pierre:false}}]],
 meubles:{tour:[{k:'ratelier',x:1.72,z:-1.72,h:3*PI/4},{k:'tonneau',x:1.72,z:1.1,h:0},{k:'banc',x:-2.25,z:0,h:-PI/2}],
  tour2:[{k:'lit',x:-.15,z:1.85,h:0},{k:'gueridon',x:1.5,z:1.55,h:0},{k:'coffre',x:1.95,z:-1.95,h:3*PI/4},{k:'tapis_rond',x:0,z:-.2,h:0}],
  tour3:[{k:'lunette',x:-1.1,z:1.0,h:.7}]}
})}
{const i=links.findIndex(l=>l[0]==='quaisud'&&l[1]==='mole');if(i>=0){links.splice(i,1);nodes.coin11=[32.3,47.5];links.push(['quaisud','coin11'],['coin11','mole'])}}
//@@ bienhotel.js
'use strict'
function hotel11(M){let h=0;craft.pose(M,'maison des Colombes',0,0,0,0,()=>{h=facadeHotel11(M)});return h}
function facadeHotel11(M){
 const r=dice(1216),pierre=0xf0e3ca,pale=0xfbf2de,ombre=0xd6c4a2,ardoise=0x43607f,or=0xe0a63c,W=4.9,X=W/2,i0=M.idx.length,U=1.04
 const bande=(y,h,e,c=pale)=>M.box(0,y,2.4-e/2,W+2*e,h,4.8+e,c,10,{skip:'b'}),mur=(x,y,w,h,d,c,o)=>M.box(x,y,-d/2,w,h,d,c,10,{skip:'b',...o})
 M.box(0,1.70,2.4,W,3.60,4.8,ombre,10,{fade:.86,skip:'tu'});for(let j=0;j<6;j++)for(const s of [-1,1])mur(s*(X-.24),.52+j*.56,.50+(j%2)*.12,.52,.07,pale);M.box(0,.16,2.38,W+.16,.34,4.9,0xc4b08c,10,{skip:'bu',fade:.8});M.box(0,6.55,2.4,W,6.10,4.8,pierre,10,{skip:'tu'})
 bande(3.50,.22,.12);bande(7.06,.18,.09);bande(9.44,.16,.10);bande(9.66,.24,.30);for(let i=0;i<13;i++)mur(-2.34+i*.39,9.50,.15,.16,.26,ombre)
 const croisee=(x,y,w,h,f)=>{craft.window(M,x,y,w,h,r,{stone:true,cols:4,rows:5,frame:0x6b5640,sill:false});mur(x,y,.12,h,.09,pale,{skip:'btu'});mur(x,y+h*.16,w,.11,.09,pale,{skip:'blr'});mur(x,y-h/2-.18,w+.44,.10,.20,pale);if(!f)return;const t=y+h/2+.24;mur(x,t,w+.42,.16,.14,pale);if(f===1){craft.face(M,[[x-w/2-.20,t+.08,-.05],[x+w/2+.20,t+.08,-.05],[x,t+.50,-.05]],[0,0,-1],ombre,10);for(const s of [-1,1])M.box(x+s*(w/4+.10),t+.30,-.11,hypot(w/2+.24,.44),.10,.20,pale,10,{rz:s*-atan2(.44,w/2+.24),skip:'b'})}else M.lathe(x,t+.02,-.12,[[w/2+.05,-.09],[w/2+.24,-.09],[w/2+.24,.08],[w/2+.05,.08]],pale,10,10,{rx:PI/2,arc:PI*.62,from:PI*1.19-PI/2-.0,sz:.70})}
 craft.window(M,-1.16,1.86,1.06,1.55,r,{stone:true,cols:2,rows:4,frame:0x6b5640});for(let i=0;i<5;i++)M.box(-1.16-.40+i*.20,1.86,-.13,.026,1.62,.026,iron,0,{skip:'btu'});for(const v of [-.45,.45])M.box(-1.16,1.86+v,-.13,1.12,.03,.03,iron,0,{skip:'b'})
 for(const s of [-1,1]){mur(U+s*1.10,.34,.40,.68,.44,pale);M.lathe(U+s*1.10,.68,-.24,[[.155,0],[.125,.07],[.118,.80],[.104,1.72],[.13,1.76],[.17,1.88]],pale,10,12);mur(U+s*1.10,2.62,.40,.14,.44,pale)}mur(U,2.80,2.74,.22,.46,pierre);mur(U,2.96,2.92,.10,.56,pale)
 croisee(-1.12,5.22,1.06,2.24,1);croisee(1.12,5.22,1.06,2.24,1);for(const x of [-2.26,0,2.26]){mur(x,5.30,.28,3.20,.09,pale,{skip:'btu'});mur(x,3.74,.36,.18,.13,ombre);mur(x,6.86,.38,.16,.15,ombre)}
 mur(.0,3.68,4.30,.14,.78,pale);for(const x of [-1.9,-.64,.64,1.9])M.box(x,3.48,-.32,.18,.28,.56,ombre,10,{skip:'bt',taper:-.10});for(const s of [-1,1]){mur(s*2.10,4.10,.18,.70,.80,pale);M.ball(s*2.10,4.58,-.70,.10,.11,.10,pale,10,7)}
 for(let i=0;i<14;i++){const x=-1.885+i*.29,v=i%2?.055:0;M.strand([[x,3.75,-.66],[x,3.90,-.79-v],[x,4.02,-.80-v],[x,4.24,-.71],[x,4.46,-.70]],()=>.0165,0x2a2630,0,5);if(i%2)M.ball(x,3.965,-.872,.034,.034,.026,or,0,7)}
 for(const s of [-1,1])for(const z of [-.52,-.30])M.strand([[s*2.10,4.46,z],[s*2.10,4.52,z]],()=>.016,0x2a2630,0,4)
 for(const [y,h9,k] of [[3.785,.032,.62],[4.475,.055,.70]])M.box(0,y,-k,4.02,h9,h9>.04?.075:.035,0x2a2630,0,{soft:.3})
 for(const s of [-1,1]){const P=[];for(let i=0;i<=14;i++){const u=i/14,a=.4+u*5.2,r=.155*(1-.62*u);P.push([s*(.165-r*cos(a)),4.155+r*sin(a),-.742])}M.strand(P,()=>.013,0x2a2630,0,4);M.ball(s*.165,4.155,-.745,.030,.030,.022,or,0,7)}
 for(const s of [-1,1]){craft.window(M,s*1.12,8.14,.92,1.28,r,{stone:true,cols:2,rows:3,frame:0x6b5640});mur(s*1.12,8.92,1.36,.10,.15,pale)}M.cyl(0,8.20,-.05,.40,.40,.10,pale,10,16,{rx:-PI/2,flat:true});M.lathe(0,8.20,-.09,[[.33,-.02],[.40,-.02],[.40,.03],[.33,.03]],or,0,16,{rx:PI/2});M.at(0,8.18,-.12,0,()=>{M.ball(0,0,0,.10,.15,.03,0xffffff,0,8,{rz:-.5});M.ball(-.09,.15,0,.055,.055,.03,0xffffff,0,7);for(const s of [-1,1])M.sheet([[0,.04,-.01],[s*.10,.12,-.01],[s*.27,.17,-.01],[s*.20,.03,-.01],[s*.05,-.06,-.01]],0xffffff,0);M.sheet([[.06,-.10,-.01],[.20,-.17,-.01],[.10,-.23,-.01]],0xffffff,0)})
 const E=.42,Y=9.76,H=14.1,k=[[-X-E,Y,-E],[X+E,Y,-E],[X+E,Y,4.8+.2],[-X-E,Y,4.8+.2]],t=[[-1.15,H,2.35],[1.15,H,2.35]];pan11(M,[k[0],k[1],t[1],t[0]],ardoise,[0,1,-1]);pan11(M,[k[2],k[3],t[0],t[1]],ardoise,[0,1,1]);pan11(M,[k[1],k[2],t[1]],ardoise,[1,1,0]);pan11(M,[k[3],k[0],t[0]],ardoise,[-1,1,0])
 for(const [p,q] of [[k[0],t[0]],[k[1],t[1]]])M.strand([p,q],()=>.06,0x5c6f86,0,5);M.box(0,H+.04,2.35,2.42,.14,.18,0x5c6f86,0);for(let i=0;i<7;i++)M.sheet([[-1.05+i*.35-.10,H+.10,2.35],[-1.05+i*.35+.10,H+.10,2.35],[-1.05+i*.35,H+.44,2.35]],or,0);for(const s of [-1,1])M.lathe(s*1.15,H+.06,2.35,[[.09,0],[.13,.12],[.05,.24],[.08,.40],[0,.86]],or,0,7)
 for(const s of [-1,1]){M.box(s*2.02,12.6,3.0,.66,5.0,.86,pierre,10,{skip:'u'});M.box(s*2.02,14.86,3.0,.82,.16,1.02,pale,10);M.box(s*2.02,15.06,3.0,.70,.26,.90,ombre,10,{skip:'u'});const p=M.point(s*2.02,15.3,3.0);if(s>0)chimneys.push([p.x,p.y,p.z])}
 M.at(0,9.78,-.02,0,()=>{M.box(0,.98,.72,1.62,1.96,1.5,pierre,10,{skip:'bu'});craft.window(M,0,.98,.86,1.30,r,{stone:true,cols:2,rows:3,frame:0x6b5640,sill:false});for(const s of [-1,1]){mur(s*.70,.96,.20,1.92,.12,pale,{skip:'btu'});M.lathe(s*.74,2.10,-.04,[[.08,0],[.11,.09],[.04,.20],[0,.42]],pale,10,6)}mur(0,2.0,1.86,.16,.18,pale);craft.face(M,[[-.84,2.08,-.03],[.84,2.08,-.03],[0,2.92,-.03]],[0,0,-1],pierre,10);for(const s of [-1,1])M.box(s*.43,2.52,-.06,1.20,.11,.18,pale,10,{rz:s*-.785,skip:'b'});M.lathe(0,2.94,-.03,[[.07,0],[.10,.09],[.04,.18],[0,.40]],or,0,6);craft.sun(M,.01);pan11(M,[[-.90,2.0,1.45],[-.90,2.0,.02],[0,2.92,.02],[0,2.92,1.9]],ardoise,[-1,1,0]);pan11(M,[[.90,2.0,.02],[.90,2.0,1.45],[0,2.92,1.9],[0,2.92,.02]],ardoise,[1,1,0])})
 M.at(-X,0,0,0,()=>{const R9=.66;M.lathe(0,3.62,0,[[.04,-1.25],[.16,-1.12],[.30,-.72],[.52,-.30],[.74,-.06],[.76,.06]],pale,10,12);M.lathe(0,3.68,0,[[R9,0],[R9,5.86]],pierre,10,12);for(const y of [3.72,6.60,9.50])M.lathe(0,y,0,[[R9+.01,-.08],[R9+.10,-.04],[R9+.10,.06],[R9+.01,.08]],pale,10,12);M.lathe(0,9.56,0,[[R9+.32,-.12],[R9+.16,.06],[.52,1.0],[.26,2.35],[.04,3.75]],ardoise,4,12);M.lathe(0,9.52,0,[[R9,0],[R9+.31,-.10]],0x4a3a30,3,12);M.lathe(0,13.26,0,[[.05,0],[.11,.12],[.04,.24],[0,.80]],or,0,6)
  for(const [a,y] of [[-.15,5.1],[-1.35,5.1],[-.15,8.05],[-1.35,8.05]])M.at((R9+.005)*sin(a),y,-(R9+.005)*cos(a),-a,()=>craft.window(M,0,0,.34,1.02,r,{stone:true,cols:1,rows:4,frame:0x6b5640,sill:false}))})
 for(const s of [-1,1])M.at(s*X,0,2.7,-s*PI/2,()=>{for(const y of [5.2,8.14])craft.window(M,s*.5,y,.86,y>6?1.2:1.9,r,{stone:true,cols:2,rows:3,frame:0x6b5640})})
 craft.bracketLamp(M,-.28,2.72,.40);const F=biens.liste.hotel?.F;if(F)M.at(U,0,0,0,()=>percer11(M,F,i0));return 14.1
}
{const P=2.62,s=sin(P),c=cos(P),D=square.r+.9,lieu=(u,z)=>[D*s+u*c+z*s,square.z+D*c-u*s+z*c],[px,pz]=lieu(1.04,0),[bx,bz]=lieu(0,-.40)
biens.ajouter('hotel',{
 nom:'L\u2019hôtel des Colombes',prix:12000,q:'est',lieu:'Sur la Grande Place, près de l\u2019arche',
 dit:'La plus belle façade de Heaumebourg. Un portail à colonnes, un balcon sur la place, un salon où l\u2019on danserait à trente. Il attend quelqu\u2019un qui le mérite.',
 porte:{x:px,z:pz,ry:P,c:0x1f3f5c},ecriteau:[-1.75,-.95,0],plaque:[0,3.20,-.60],poteau:false,
 banniere:[[lieu(-1.12,-.86)[0],4.36,lieu(-1.12,-.86)[1],P,.74,1.3],[lieu(1.12,-.86)[0],4.36,lieu(1.12,-.86)[1],P,.74,1.3]],
 cadre:{zoom:11.5,pitch:-.12,y:4.2,biais:.24,recul:3.6},
 pieces:{
  hotel:{titre:'Le vestibule de marbre',w:7.6,d:6.8,h:3.8,zoom:7.6,milieu:[0,-.6],plat:true,porte:{w:1.24,h:2.3,arc:true,c:0x1f3f5c},origine:{sol:'cabochonAzur',mur:'marbre',bois:'marbre',plafond:'caissons'},rai:[.72,-.55,.20],lights:[[-1.9,2.7,.6,11],[1.9,2.7,.6,11]],lustre:1.3,plafond:3.55,clou:1.9,
   cotes:{nord:{baies:[{u:0,w:1.9,h:2.65,pierre:true}],maconnerie:F=>arc9(F,0,1.9,2.65)},est:{},ouest:{},sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.5,y:1.95,w:1.1,h:1.6,dehors:false},{u:2.5,y:1.95,w:1.1,h:1.6,dehors:false}]}},
   fixes:[[-2.75,2.55,1.2,1.2],[2.75,2.55,1.2,1.2]],libres:[[0,-2.6,1.7,1.4],[0,2.5,2.1,1.5]],
   garnir(r){r.hauts=[];porche11(r,{mur:0xf0e3ca});plafond9(r);const M=new Mason(),o=livery();M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])M.at(s*2.75,0,2.55,0,()=>{
      M.box(0,.09,0,.86,.18,.86,0xcbb795,10);M.box(0,.60,0,.66,.86,.66,0xf0e3ca,10,{skip:'u'});M.box(0,1.07,0,.82,.10,.82,0xfbf2de,10);M.at(0,1.12,0,s*.5,()=>{M.lathe(0,0,0,[[.20,0],[.23,.05],[.12,.12],[.09,.20]],0xf4ead6,10,12);M.ball(0,.42,0,.17,.24,.20,0xffffff,10,12,{rx:-.5});M.ball(0,.70,-.12,.095,.10,.10,0xffffff,10,10);M.lathe(0,.69,-.22,[[.026,0],[0,.08]],or11,0,6,{rx:-PI/2});for(const q of [-1,1])M.sheet([[q*.12,.55,-.02],[q*.34,.86,.08],[q*.30,.50,.20],[q*.16,.30,.16]],0xffffff,10);M.sheet([[-.10,.24,.18],[.10,.24,.18],[.13,.10,.42],[-.13,.10,.42]],0xffffff,10)})})
     M.box(0,.012,.2,1.16,.016,5.6,o.main,9);for(const s of [-1,1])M.box(s*.52,.017,.2,.07,.012,5.6,o.hem,9)});M.build(town);for(const s of [-1,1])wall(r.x+s*2.75,r.z+2.55,.86,.86,false)}},
  hotel2:{titre:'Le grand salon',w:12.2,d:7.8,h:4.0,zoom:8.6,milieu:[0,-1.0],plat:true,origine:{sol:'hongrie',mur:'lambrisBleu',bois:'roi',plafond:'rinceaux',rideau:'aucun'},rai:[.20,-.56,-.80],lights:[[-3.4,2.9,.2,12],[3.4,2.9,.2,12]],lustre:1.6,plafond:3.75,clou:2.0,
   vue:[lieu(0,2.6)[0],lieu(0,2.6)[1],3.75,P+PI,'hotel coeur nord sud fond'],
   cotes:{nord:{fenetres:[{u:-4.7,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5],soleil:true,force:1.1},{u:-2.2,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5]},{u:4.7,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5]}],masques:[[-.0,3.2,0,1.8]],sansPoteaux:true},sud:{baies:[{u:0,w:1.9,h:2.65,pierre:true}],maconnerie:F=>arc9(F,0,1.9,2.65),sansPoteaux:true},est:{baies:[{u:1.2,w:1.4,h:2.5}],sansPoteaux:true},ouest:{sansPoteaux:true}},
   fixes:[[1.6,3.1,3.0,1.6]],libres:[[0,-3.0,2.1,1.6],[5.2,-1.2,1.5,1.7]],
   garnir(r){r.hauts=[];plafond9(r);cheminee11(r,1.6);wall(r.x+1.6,r.z+r.d/2-.35,2.5,.95,false)}},
  hotel3:{titre:'La chambre d\u2019apparat',w:8.2,d:7.0,h:3.6,zoom:7.8,milieu:[0,-.6],plat:true,origine:{sol:'hongrieNoyer',mur:'millefleursRouge',bois:'roi',plafond:'ciel',rideau:'aucun'},rai:[.24,-.56,-.79],lights:[[-1.9,2.5,.8,11,true],[2.0,2.5,-.2,10]],lustre:1.2,plafond:3.4,clou:1.9,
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
function grange11(M,b){
 const F=b.F,r=dice(533),bois=0x5a3f2c,planche=0xb58450,mur=0xeedcb8,W=9.4,X=W/2,D=9.0,H=3.25,T9=5.35,i0=M.idx.length
 M.at(F.X,0,F.Z,F.ry,()=>{
  M.box(0,.35,D/2,W+.16,1.5,D+.16,0xb7a283,2,{fade:.72,skip:'bu'});M.box(0,2.15,D/2,W,2.25,D,mur,1,{skip:'btu'});M.box(0,1.75,D-.03,W,3.1,.1,mur,1,{skip:'ftlru'})
  const haut=x=>H+T9*(1-abs(x)/X);for(const [z,f] of [[0,-1],[D,1]]){M.at(0,0,z,0,()=>{for(let i=0;i<16;i++){const x=-X+W*(i+.5)/16,l=W/16-.03,a=haut(x-l/2),e=haut(x+l/2);craft.face(M,[[x-l/2,H-.02,f*.02],[x+l/2,H-.02,f*.02],[x+l/2,e-.12,f*.02],[x-l/2,a-.12,f*.02]],[0,0,f],mixColor(planche,i%3?0x8a5f38:0xd0a068,.10*(i%4)),11)}craft.face(M,[[-X,H,f*.01],[X,H,f*.01],[0,H+T9-.1,f*.01]],[0,0,f],0x4a3222,3)})}
  const B=(x,y,w,h,o,z=-.06,d=.18)=>M.box(x,y,z,w,h,d,bois,3,{skip:'b',...o});B(0,H,W+.1,.30,{},-.08,.24);for(const x of [-4.55,-2.75,-1.32,1.32,2.75,4.55])B(x,(1.1+H)/2,.26,H-1.1,{skip:'btu'});B(0,1.16,W,.18);for(const s of [-1,1]){B(s*3.65,2.18,.16,2.35,{rz:s*-.72,skip:'btu'});B(s*2.02,2.2,.15,1.75,{rz:s*.62,skip:'btu'})}
  B(0,(H+H+T9)/2-.4,.22,T9-1.0,{skip:'btu'});B(0,5.35,5.2,.22);B(0,7.05,2.1,.18);for(const s of [-1,1]){B(s*1.5,4.3,.17,2.35,{rz:s*-.55,skip:'btu'});B(s*2.95,4.0,.18,1.3,{skip:'btu'})}
  M.box(0,6.15,-.05,1.35,1.35,.08,0x2c2018,0,{skip:'b'});for(const s of [-1,1])M.at(s*1.0,6.15,-.13,0,()=>{for(let i=0;i<3;i++)M.box((i-1)*.22,0,0,.20,1.30,.05,planche,11,{skip:'b'});M.box(0,0,-.03,.72,.10,.04,bois,3,{rz:s*.9,skip:'b'})},{});for(let i=0;i<7;i++)M.ball(-.52+i*.17+.05*sin(i*3),5.62+.10*(i%3),-.16-.06*(i%2),.22,.17,.20,i%2?0xd9b45a:0xc49a44,9,6,{bump:.12});M.box(0,7.32,-.75,.18,.20,1.9,bois,3);M.box(0,6.98,-.52,.12,.95,.12,bois,3,{rx:-.85,skip:'tu'});M.cyl(0,7.08,-1.52,.14,.14,.09,iron,0,9,{rz:PI/2});M.strand([[0,6.98,-1.64],[.02,5.4,-1.62],[0,3.9,-1.64]],()=>.020,0xc3a878,9,4);M.lathe(0,3.62,-1.64,[[.0,.32],[.22,.16],[.27,-.02],[.20,-.20],[0,-.26]],0xd9bf8e,9,8)
  for(const s of [-1,1]){M.box(s*1.28,1.45,-1.12,.19,2.9,.19,bois,3,{skip:'tu'});M.box(s*1.28,.10,-1.12,.36,.24,.36,limestone,2,{skip:'u'});M.box(s*1.28,2.86,-.58,.17,.18,1.3,bois,3,{skip:'b'});M.box(s*1.02,2.55,-1.12,.12,.72,.12,bois,3,{rz:s*.78,skip:'tu'})}M.box(0,2.92,-1.12,2.66,.18,.20,bois,3);M.at(0,3.02,-.62,0,()=>chaume11(M,2.6,1.15,1.05,{over:.32,front:.24,back:0,ep:.22,n:3}))
  for(const s of [-1,1])craft.window(M,s*3.65,1.98,.86,.92,r,{frame:bois,cols:2,rows:2,shutter:0x3f7d5a});M.at(0,0,D/2,0,()=>{for(const s of [-1,1])for(const z of [-2.4,.4,3.0])M.at(s*X,0,z,-s*PI/2,()=>{craft.window(M,0,2.35,.80,.80,r,{frame:bois,cols:2,rows:2});for(const q of [-1,1])M.box(q*1.25,(1.1+H)/2,-.05,.22,H-1.1,.14,bois,3,{skip:'btu'});M.box(0,H-.02,-.05,2.9,.22,.16,bois,3,{skip:'b'})})})
  M.at(0,H,D/2,0,()=>chaume11(M,W,D,T9,{over:.85,front:.72,back:.5,ep:.42,rive:0x5c3a22}))
  M.at(X,0,3.4,0,()=>{M.box(1.55,1.05,1.6,3.1,2.3,5.2,mur,1,{skip:'lut',fade:.8});M.box(1.55,.20,1.58,3.2,.9,5.3,0xb7a283,2,{skip:'lbu',fade:.7});pan11(M,[[3.5,2.02,-1.4],[3.5,2.02,4.6],[-.1,3.35,4.6],[-.1,3.35,-1.4]],0xa8452d,[1,2,0]);craft.face(M,[[3.5,1.95,-1.4],[3.5,1.95,4.6],[-.1,3.25,4.6],[-.1,3.25,-1.4]],[-1,-2,0],0x4a3026,3);M.box(3.46,1.98,1.6,.10,.14,6.0,bois,3);M.at(1.75,0,-1.02,0,()=>{M.box(0,1.10,-.02,1.24,2.16,.06,0x2c2018,0,{skip:'b'});M.box(0,.62,-.08,1.14,1.12,.07,0x8c5a34,11,{skip:'b'});for(const v of [.22,1.02])M.box(0,v,-.13,1.10,.10,.04,bois,3,{skip:'b'});for(const s of [-1,1])M.box(s*.68,1.12,-.06,.16,2.24,.16,bois,3,{skip:'b'});M.box(0,2.26,-.07,1.6,.16,.18,bois,3,{skip:'b'});M.lathe(-1.05,1.62,-.10,[[.13,-.03],[.17,0],[.13,.03]],0x6a4027,9,10,{rx:PI/2,sz:1.3})})})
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
   garnir(r){r.hauts=[];combles11(r,{genou:1.25,pente:1.0,fermes:[-1.4,1.5],entrait:2.9});const M=new Mason();M.at(r.x-2.55,0,r.z+2.65,0,()=>{
     foire12.meule(M,0,0,0,1.18,.84,{n:440,graine:5});foire12.meule(M,.70,0,-.62,.66,.44,{n:170,graine:12});M.cyl(.35,.95,-.25,.020,.020,1.5,0x9a6a3c,3,6,{rz:-.32,rx:.12});});M.build(town);wall(r.x-2.5,r.z+2.7,1.7,1.7,false)}},
  grange3:{titre:'L\u2019écurie',w:6.4,d:6.6,h:2.9,zoom:6.9,milieu:[0,-.7],plat:true,origine:{sol:'dalles',mur:'chaux',bois:'brun'},rai:[-.70,-.56,-.2],lights:[[-1.6,2.3,.2,10,true],[1.6,2.3,-.6,9]],lustre:.7,plafond:2.75,clou:1.7,
   vue:[-36.2,49.2,.05,PI,'lices arene bourg faubourg'],vues:{ouest:'lices sud coeur'},
   cotes:{nord:{fenetres:[{u:-1.6,y:2.05,w:.9,h:.7},{u:1.6,y:2.05,w:.9,h:.7}]},est:{baies:[{u:.6,w:1.4,h:2.35}]},ouest:{fenetres:[{u:.9,y:1.9,w:1.1,h:.95,soleil:true}]},sud:{}},
   fixes:[[-1.6,2.35,2.4,1.6],[1.6,2.35,2.4,1.6]],libres:[[2.4,-.6,1.4,1.7]],
   garnir(r){r.hauts=[];plafond9(r);const M=new Mason(),b9=0x7a4f2e,c=0xb07a45;M.at(r.x,0,r.z,0,()=>{
     for(const x of [-3.05,0,3.05]){const e=abs(x)>1?.06:.12;M.box(x,.62,2.15,e,1.20,2.2,c,11,{skip:'u'});M.box(x,1.26,2.15,e+.07,.09,2.24,b9,3);M.box(x,.80,1.05,.17,1.60,.17,b9,3,{skip:'u'});M.ball(x,1.68,1.05,.10,.11,.10,brass,0,9)}
     for(const s of [-1,1])M.at(s*1.55,0,3.0,0,()=>{M.box(0,.42,0,2.7,.10,.50,b9,3);M.box(0,.68,-.24,2.7,.46,.07,c,11);M.box(0,.68,.22,2.7,.46,.06,c,11);const g31=dice(7+s),pend=(x,y,z,o,c)=>M.strand([[x,y,z+.10],[x+g31(-.04,.04),y+.055,z-.06],[x+o,y-g31(.02,.15),z-.20-g31(.10)]],[.010,.011,.005],c,0,4),t31=[0xecca78,0xf4dfa0,0xc79a48,0xe0b860];for(let i=0;i<7;i++)M.ball(-1.1+i*.36,.82,0,.27,.13,.21,0xa57c34,0,8,{bump:.10});for(let i=0;i<64;i++)pend(g31(-1.25,1.25),.90,-.02,g31(-.14,.14),t31[i%4]);M.box(0,1.18,.02,2.4,.07,.07,b9,3);M.box(0,1.78,-.26,2.4,.07,.07,b9,3);for(let i=0;i<10;i++)M.box(-1.08+i*.24,1.48,-.12,.03,.66,.03,b9,3,{rx:-.44});for(let i=0;i<6;i++)M.ball(-1.0+i*.4,1.50,.02,.24,.20,.16,0xa57c34,0,8,{bump:.10});for(let i=0;i<78;i++)pend(g31(-1.12,1.12),g31(1.34,1.66),-.02,g31(-.16,.16),t31[i%4]);foire12.litiere(M,0,0,-1.08,1.16,.86,{graine:20+s})})
    });M.build(town);const S9=new Mason();S9.at(r.x-1.6,0,r.z-r.d/2,PI,()=>{const M=S9
     {M.box(0,1.62,-.05,2.1,.13,.07,b9,3);for(let i=0;i<5;i++){M.cyl(-.84+i*.42,1.60,-.14,.018,.018,.16,brass,0,6,{rx:PI/2});if(i%2)M.lathe(-.84+i*.42,1.36,-.13,[[.13,-.012],[.15,0],[.13,.012]],0x6a3a20,9,14,{rx:PI/2,sz:1.6});else M.strand([[-.84+i*.42,1.58,-.18],[-.92+i*.42,1.1,-.12],[-.84+i*.42,.86,-.12],[-.76+i*.42,1.1,-.12],[-.84+i*.42,1.58,-.18]],()=>.014,0x4a2a18,9,5)}M.lathe(0,2.12,-.05,[[.10,-.022],[.155,-.022],[.155,.022],[.10,.022]],0x9aa4b4,0,14,{rx:PI/2,arc:PI*1.55,from:PI*.225})}});S9.build(r.murs.sud);for(const s of [-1,1])wall(r.x+s*1.55,r.z+3.0,2.7,.6,false);for(const x of [-3.05,0,3.05])wall(r.x+x,r.z+2.1,.16,2.2,false)}}},
 passages:[['grange','nord',-3.6,1.2,2.3,'monte','grange2','sud',0,1.2,2.2],['grange','ouest',-1.2,1.4,2.35,'porte','grange3','est',.6,1.4,2.35,{dedans:true}]],
 meubles:{grange:[{k:'banquet',x:2.1,z:.1,h:PI/2},{k:'banc',x:2.1,z:1.3,h:0},{k:'banc',x:2.1,z:-1.1,h:PI},{k:'tonneau',x:4.6,z:3.5,h:0},{k:'tonneau',x:3.7,z:3.6,h:0},{k:'roue_chariot',x:-1.9,z:3.3,h:0}],
  grange2:[{k:'lit',x:1.9,z:1.6,h:0},{k:'coffre',x:-2.4,z:-1.2,h:-PI/2},{k:'tapis_prairie',x:0,z:-.6,h:0}],grange3:[{k:'tonneau',x:-2.5,z:-1.6,h:0}]}
})
//@@ bienhalle.js
'use strict'
{const bouge=(i,x,z,j,a,b)=>{const f=fleet[i],h=shores.hulls.find(q=>q[0]===f[0]&&q[1]===f[1]);if(h){h[0]=x;h[1]=z}f[0]=x;f[1]=z;const q=ties.find(q=>q[0]===i);if(q){q[1]=a;q[2]=b}}
 bouge(3,49.1,79.6,0,50.75,78.3);bouge(5,48.2,83.9,0,46.6,84.6)
 for(const x of [36.7,39.4,41.95,44.5])for(const z of [78.65,83.75])shores.rounds.push([x,z,.19])
 const X=35.56,B=bornage.find(q=>q.nom==='Chaîne du quai'&&q.pts[0][1]===77.5);if(B&&leve9(X,(77.5+B.pts[1][1])/2)){const fin=B.pts[1][1];bornage.splice(bornage.indexOf(B),1);borne9('Chaîne du quai','quai',[[X,77.5],[X,80.1]],.16,.8);borne9('Chaîne du quai','quai',[[X,82.2],[X,fin]],.16,.8)}}
const maison11h={W:5.7,D:8.4,H:2.95,T:3.3}
function halle11(M,b){
 const {W,D,H,T}=maison11h,F=b.F,r=dice(811),bleu=0x3f7593,clair=0xeadfc6,bois=0x6b5238,toit=0x707c88,rouge=0xc5482f,X=W/2,i0=M.idx.length
 M.at(F.X,F.y,F.Z,F.ry,()=>{
  for(const z of [.35,3.0,5.6,8.15]){for(const u of [-2.55,0,2.55])M.cyl(u,-1.45,z,.18,.15,2.7,0x54412f,3,7,{open:true});for(const s of [-1,1])M.box(s*1.27,-.62,z,2.7,.13,.09,0x54412f,3,{rz:s*.33,skip:'lr'})}for(const s of [-1,1])M.box(s*2.55,-.24,D/2,.20,.22,D+.3,0x54412f,3);M.box(0,-.04,D/2,W+.30,.22,D+.30,bois,11,{fade:.8})
  M.box(0,.07+H/2,D/2,W,H,D,bleu,11,{skip:'tu',fade:.84});for(const s of [-1,1])for(const z of [0,D])M.box(s*(X-.04),.07+H/2,z,.22,H,.22,clair,3,{skip:'tu'});for(const [z,k] of [[-.02,'b'],[D+.02,'f']]){M.box(0,H+.02,z,W+.12,.20,.14,clair,3,{skip:k});M.box(0,.16,z,W+.1,.20,.12,clair,3,{skip:k})}
  M.at(0,0,D,PI,()=>{craft.window(M,1.05,1.72,2.35,1.45,r,{frame:clair,cols:5,rows:3});M.box(-1.62,1.24,-.03,1.12,2.22,.06,rouge,11,{skip:'b'});for(const s of [-1,1])M.box(-1.62+s*.62,1.24,-.05,.13,2.3,.12,clair,3,{skip:'b'});M.box(-1.62,2.42,-.05,1.42,.14,.13,clair,3,{skip:'b'});M.box(-1.62,1.72,-.07,.62,.62,.02,0x6f7d92,0,{glow:.8,skip:'b'});M.lathe(0,H+1.35,-.03,[[.40,-.03],[.52,-.03],[.52,.05],[.40,.05]],clair,3,12,{rx:PI/2});M.cyl(0,H+1.35,-.03,.41,.41,.02,0x6f7d92,0,12,{rx:-PI/2,glow:.8,flat:true});for(const v of [0,PI/2])M.box(0,H+1.35,-.06,.80,.05,.03,clair,3,{rz:v,skip:'b'})})
  M.at(0,H+1.08,-.04,0,()=>{for(const s of [-1,1]){M.box(s*.36,0,0,.68,1.34,.07,rouge,11,{skip:'b'});M.box(s*.78,0,-.01,.13,1.56,.11,clair,3,{skip:'b'})}M.box(0,.74,-.01,1.72,.14,.13,clair,3,{skip:'b'});M.box(0,-.74,-.03,1.72,.12,.18,clair,3,{skip:'b'});const c=0xf6ead0;M.box(0,-.05,-.045,.065,.74,.02,c,0,{skip:'b'});M.box(0,.20,-.045,.36,.06,.02,c,0,{skip:'b'});M.lathe(0,.39,-.045,[[.055,-.01],[.09,-.01],[.09,.01],[.055,.01]],c,0,10,{rx:PI/2});M.lathe(0,-.18,-.045,[[.25,-.01],[.31,-.01],[.31,.01],[.25,.01]],c,0,10,{rx:PI/2,arc:PI,from:PI/2});for(const s of [-1,1])M.sheet([[s*.36,-.14,-.056],[s*.20,-.19,-.056],[s*.33,-.30,-.056]],c,0)})
  M.box(0,H+2.16,-.62,.17,.19,1.6,bois,3);M.box(0,H+1.90,-.36,.11,.70,.11,bois,3,{rx:-.80,skip:'tu'});M.cyl(0,H+1.98,-1.24,.13,.13,.09,iron,0,9,{rz:PI/2});M.strand([[0,H+1.90,-1.35],[.02,H+.3,-1.34],[0,1.0+H*.45,-1.35]],()=>.018,0xc3a878,9,4);M.at(0,.78+H*.45,-1.35,0,()=>{M.lathe(0,0,0,[[.0,.24],[.15,.18],[.17,-.12],[.0,-.17]],0xe6d3a8,9,8);M.strand([[-.14,.05,0],[0,.24,.02],[.14,.05,0]],()=>.014,0x9a7a48,9,4)})
  for(const s of [-1,1]){craft.window(M,s*1.86,1.80,.86,1.12,r,{frame:clair,cols:2,rows:3});for(let i=0;i<3;i++){const y=2.62-.05*i;M.ball(s*(2.52),1.05+i*.36,-.17,.10,.13,.10,[0xe9b23a,rouge,0xf6ead0][(i+(s>0))%3],0,7)}M.cyl(s*2.52,1.55,-.12,.010,.010,1.5,0xc3a878,9,3,{open:true})}
  for(const s of [-1,1])M.at(s*X,0,D/2,-s*PI/2,()=>{for(const u of [-2.3,2.0]){craft.window(M,u,1.80,1.0,1.05,r,{frame:clair,cols:2,rows:3});}
    if(s>0){
     M.cyl(-.15,2.74,-.26,.045,.045,2.5,bois,3,6,{rz:PI/2});for(let i=0;i<4;i++){const a=-1.25+i*.55,e=a+.55,k=v=>-.30-.10*sin(PI*(v+1.25)/2.2);M.sheet([[a,2.70,-.27],[e,2.70,-.27],[e,.55+.12*i,k(e)],[a,.43+.12*i,k(a)]],i%2?0xb5542f:0xc0613a,9)}
    }else{craft.net(M,[-1.25,2.62,-.16],[1.15,2.62,-.16],1.55,{belly:.16,c:0x6f8f86});for(let i=0;i<3;i++)M.at(3.35+i*.22,1.45,-.12,0,()=>{M.cyl(0,0,0,.026,.026,2.5,0xd9b77e,3,5,{rz:.03*(i-1)});M.box(.03*(1-i),1.28,0,.15,.55,.03,i%2?0x2f7391:0xe9b23a,3,{skip:'b'})})}})
  M.at(0,H+.10,D/2,0,()=>pignon11(M,W,D,T,toit,{over:.46,front:.60,back:.55,bois:clair,rive:.20,mur:bleu,couche:11,deux:true}));M.at(0,H+T-.12,D*.60,0,()=>{M.box(0,.30,0,.92,.62,1.5,bleu,11,{skip:'u'});for(const s of [-1,1])for(let i=0;i<4;i++)M.box(s*.47,.14+i*.13,0,.04,.05,1.30,clair,3,{rz:s*.5});M.at(0,.62,0,0,()=>pignon11(M,.92,1.5,.52,toit,{over:.18,front:.18,back:.18,bois:clair,mur:bleu,couche:11,rive:.09}))})
  M.cyl(0,H+T+1.45,D*.60,.018,.018,.9,iron,0,5,{open:true});M.at(0,H+T+1.92,D*.60,.7,()=>{M.sheet([[-.42,0,0],[-.18,.14,0],[.12,.13,0],[.34,.02,0],[.12,-.12,0],[-.18,-.11,0]],brass,0);M.sheet([[-.38,0,0],[-.62,.16,0],[-.56,0,0],[-.62,-.16,0]],brass,0)})
  craft.bracketLamp(M,-1.12,2.62,.40);percer11(M,F,i0)})
}
function terrasse11(M,b){
 const {W,D}=maison11h,F=b.F,bois=0x6b5238,X=W/2
 M.at(F.X,F.y,F.Z,F.ry,()=>{M.box(0,-.04,D+1.55,W,.20,3.0,bois,11,{fade:.8});for(const u of [-2.6,0,2.6]){M.cyl(u,-1.45,D+2.8,.17,.15,2.7,0x54412f,3,7,{open:true});M.box(u,.52,D+2.96,.13,1.12,.13,0xeadfc6,3,{skip:'u'})}for(const s of [-1,1]){M.box(s*(X-.06),.52,D+1.5,.12,1.12,.12,0xeadfc6,3,{skip:'u'});for(const y of [.55,1.02])M.box(s*(X-.06),y,D+1.55,.07,.08,2.9,bois,3)}for(const y of [.55,1.02])M.box(0,y,D+2.96,W,.08,.07,bois,3)})
}
biens.ajouter('halle',{
 nom:'La halle aux Voiles',prix:2500,q:'quai',lieu:'Sur pilotis, au quai des Mouettes',
 dit:'On entend l\u2019eau sous le plancher et les drisses qui claquent dehors. Ouvre la porte du fond : il n\u2019y a plus que la terrasse, et la mer.',
 porte:{x:36.35,z:81.2,ry:PI/2,y:quayLevel,c:0xc5482f,arc:false},ecriteau:{u:1.86,y:3.02,z:-.12},plaque:[-1.19,1.98,-.04],
 banniere:[[36.35-.30,quayLevel+3.0+1.62,81.2-1.35,PI/2,.62,1.75],[36.35-.30,quayLevel+3.0+1.62,81.2+1.35,PI/2,.62,1.75]],
 cadre:{zoom:11,pitch:-.03,y:2.3,biais:.38,recul:3.8},facade:halle11,cache:'halle3',sauf:x=>x>44.9,terrasse:terrasse11,cacheTerrasse:'halle3',
 obstacles(b){wall(36.35+4.25,81.2,8.5,5.7,7)},
 pieces:{
  halle:{titre:'La halle aux Voiles',w:8.4,d:10.0,h:3.1,haut:6.3,zoom:8.2,milieu:[0,-1.3],porte:{w:1.24,h:2.3,arc:false,c:0xc5482f},origine:{sol:'blanchi',mur:'lambris',bois:'clair'},rai:[.16,-.52,-.84],lights:[[-2.2,2.7,.8,11],[2.2,2.7,-.4,11]],lustre:2.7,plafond:3.2,clou:1.85,crochet:()=>3.12,
   vue:[41.35,81.2,-1.44,PI/2,'mer quai large front hauts'],vues:{est:'mer quai large front',ouest:'mer quai front hauts',sud:'quai front'},
   cotes:{...cotesCombles11({w:8.4,d:10.0,genou:3.1,pente:.76,sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.6,y:1.85,w:1.0,h:1.15},{u:2.6,y:1.85,w:1.0,h:1.15}]},nord:{fenetres:[{u:-1.55,y:1.85,w:3.3,h:1.75,cols:6,rangs:[-.33,.33],soleil:true,force:1.2},{u:0,y:4.7,w:1.4,h:1.0,cols:3}],baies:[{u:2.55,w:1.3,h:2.3}]}}),est:{fenetres:[{u:-2.6,y:1.9,w:1.2,h:1.1},{u:1.6,y:1.9,w:1.2,h:1.1}]},ouest:{fenetres:[{u:-1.4,y:1.9,w:1.2,h:1.1}],baies:[{u:2.9,w:1.2,h:2.3}]}},
   fixes:[],libres:[[0,-4.2,1.7,1.5],[2.55,4.2,1.6,1.5],[-3.3,2.9,1.5,1.5]],
   garnir(r){r.hauts=[];porche11(r,{mur:0x7fa3b5,couche:11});combles11(r,{genou:3.1,pente:.76,fermes:[-3.0,.4,3.6],entrait:3.32,couche:28})
    const g=group(town);g.userData={plan:[0,-1,0,-3.7]};r.hauts.push(g);const M=new Mason();M.at(r.x+1.9,4.02,r.z-1.2,.06,()=>{buildSmack(M,{L:1.95,W:.60,H:.46,c:0xe9b23a,band:0x2f7391,mast:false,load:0,seed:5});for(const z of [-1.35,1.35])for(const s of [-1,1])M.strand([[s*.52,.32,z],[s*.30,.9,z],[s*.12,1.5,z]],()=>.016,0xc3a878,9,4)});M.build(g)
    const N=new Mason(),D=r.d/2;N.at(r.x+r.w/2,0,r.z,PI/2,()=>{for(let i=0;i<5;i++){const x=-.2-i*.34;N.cyl(x+.35,1.86,-.10,.020,.020,.20,brass,0,6,{rx:PI/2});for(let k=0;k<3;k++)N.lathe(x+.35,1.62,-.07-k*.045,[[.17-.012*k,-.022],[.20-.012*k,0],[.17-.012*k,.022]],i%2?0xcdb081:0xb58f58,9,12,{rx:PI/2,sz:1.25})}});N.build(r.murs.est)}},
  halle2:{titre:'Le grenier à voiles',w:6.8,d:8.4,h:1.2,haut:4.6,zoom:7.5,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[.10,-.56,-.82],lights:[[0,2.7,-1.8,10,true],[0,2.7,2.1,10]],lustre:.9,plafond:2.75,clou:1.6,crochet:()=>2.84,
   vue:[41.0,81.2,2.1,PI/2,'mer quai large front hauts'],vues:{est:'mer quai large front',ouest:'mer quai front hauts'},
   cotes:cotesCombles11({w:6.8,d:8.4,genou:1.2,pente:1.02,lucarnes:[[1,1.4,.66,2.45],[-1,1.4,.66,2.45]],nord:{fenetres:[{u:0,y:1.85,w:2.6,h:1.7,cols:5,soleil:true,force:1.2}]},sud:{baies:[{u:0,w:1.2,h:2.2}]}}),fixes:[],libres:[[0,-3.5,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.2,pente:1.02,lucarnes:[[1,1.4,.66,2.45],[-1,1.4,.66,2.45]],fermes:[-1.6,3.0],entrait:2.9})}},
  halle3:{titre:'La terrasse sur la mer',w:8.4,d:5.2,h:2.95,dehors:true,jardin:true,zoom:7.8,milieu:[0,-.4],origine:{sol:'blanchi',mur:'lambris',bois:'clair'},rai:[0,-1,0],lights:[[-2.4,2.2,-2.2,0],[2.4,2.2,-2.2,0]],libres:[[1.62,-1.8,1.6,1.4]],fixes:[],
   vue:[47.45,81.2,-1.42,PI/2,'mer quai large front hauts'],
   cotes:{nord:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},est:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},ouest:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},sud:{haut:()=>2.95,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-1.62,w:1.3,h:2.3}]}},
   garnir(r){const M=new Mason(),X=r.w/2,Z=r.d/2,clair=0xeadfc6,bois=0x8a6a48,bleu=0x3f7593;M.at(r.x,0,r.z,0,()=>{
      const poteaux=[];for(let i=0;i<=4;i++)poteaux.push([-X+.1+i*(2*X-.2)/4,Z-.1]);for(const s of [-1,1])for(const z of [-Z+.1,-Z/3,Z/3])poteaux.push([s*(X-.1),z]);for(const [x,z] of poteaux){M.box(x,.55,z,.15,1.14,.15,clair,3,{skip:'u'});M.ball(x,1.17,z,.085,.07,.085,clair,3,8);M.cyl(x,-1.4,z,.17,.15,2.6,0x54412f,3,7,{open:true})}
      for(const y of [.50,1.04]){M.box(0,y,Z-.1,2*X-.2,.09,.08,bois,3);for(const s of [-1,1])M.box(s*(X-.1),y,0,.08,.09,2*Z-.2,bois,3)}M.box(0,-.14,0,2*X+.1,.24,2*Z+.1,0x6b5238,3,{skip:'t'})
      M.at(X-1.5,0,Z+.05,0,()=>{for(const s of [-1,1])M.box(s*.24,-.6,.06,.06,1.6,.06,bois,3);for(let i=0;i<5;i++)M.box(0,.02-i*.28,.06,.5,.05,.05,bois,3)});M.lathe(-X+.16,.70,.55,[[.20,-.05],[.28,-.05],[.28,.05],[.20,.05]],0xf6ead0,9,16,{rz:PI/2});for(let i=0;i<4;i++)M.at(-X+.16,.70,.55,0,()=>M.box(0,.24*cos(i*PI/2+.7),.24*sin(i*PI/2+.7),.12,.11,.11,0xc5482f,9,{rx:i*PI/2+.7}));M.box(-X+.1,1.75,Z-.1,.11,1.3,.11,bois,3);M.at(-X+.1,2.55,Z-.1,0,()=>craft.lampBody(M,0,0,0,1.05))});M.build(town)
      const N=new Mason(),r1=dice(77);N.at(r.x,0,r.z-Z,PI,()=>{const u=-1.62,H=2.95;for(const [a,b,y0,y1] of [[-X,u-.65,0,H],[u+.65,X,0,H],[u-.65,u+.65,2.3,H]])N.box((a+b)/2,(y0+y1)/2,.03,b-a,y1-y0,.10,bleu,11,{skip:'b'});for(const x of [-X+.1,X-.1])N.box(x,H/2,-.04,.22,H,.16,clair,3,{skip:'b'});N.box(0,H+.04,-.02,2*X+.1,.18,.24,clair,3);for(const s of [-1,1])N.box(u+s*.74,1.2,-.05,.16,2.4,.12,clair,3,{skip:'b'});N.box(u,2.42,-.05,1.66,.18,.14,clair,3,{skip:'b'});N.at(1.62,1.85,-.03,0,()=>craft.window(N,0,0,3.0,1.6,r1,{frame:clair,cols:6,rows:3}));craft.bracketLamp(N,-.40,2.45,.42)});N.build(r.murs.sud)
      for(const [x,z,w,d] of [[0,Z-.05,2*X,.22],[X-.05,0,.22,2*Z],[-X+.05,0,.22,2*Z]])wall(r.x+x,r.z+z,w,d,false)}}},
 passages:[['halle','ouest',2.9,1.2,2.3,'monte','halle2','sud',0,1.2,2.2],['halle','nord',2.55,1.3,2.3,'porte','halle3','sud',-1.62,1.3,2.3,{retour:{dedans:true}}]],
 meubles:{halle:[{k:'etabli',x:-3.3,z:-.6,h:-PI/2},{k:'grande_table',x:.6,z:1.4,h:0},{k:'banc',x:.6,z:2.5,h:0},{k:'tonneau',x:3.5,z:2.2,h:0},{k:'casier',x:-3.4,z:-3.6,h:-PI/2}],halle2:[{k:'lit',x:-2.1,z:2.6,h:0},{k:'coffre',x:2.4,z:-1.6,h:PI/2},{k:'tapis_lis',x:0,z:1.2,h:0}],halle3:[{k:'banc',x:-1.0,z:-2.0,h:PI}]}
})
{const i=links.findIndex(l=>l[0]==='quainord'&&l[1]==='quaifin');if(i>=0){links.splice(i,1);nodes.halle11=[32.6,81.2];links.push(['quainord','halle11'],['halle11','quaifin'])}}
//@@ bienmoulin.js
'use strict'
const butte11={x:-66,y:3.2,z:92,ry:-.72,moyeu:7.35}
function moulin11(){
 const M=new Mason(),r=dice(607),{x,y,z,ry,moyeu}=butte11,bois=0x6a4a32,clair=0xa97a4c,blanc=0xf6ebd2,pierre=0xc2ae8e
 M.ball(x,-1,z,13,4.6,11,0xa3bf63,8,18,{shade:.12})
 M.at(x,y,z,ry,()=>{
  M.lathe(0,0,0,[[2.86,-1.8],[2.70,0],[2.52,1.45]],pierre,2,16,{fade:.7});M.lathe(0,0,0,[[2.44,1.4],[2.06,4.6],[1.86,6.45]],blanc,1,16);M.lathe(0,1.46,0,[[2.44,-.09],[2.60,-.02],[2.44,.08]],limestone,10,16);M.lathe(0,6.42,0,[[1.86,-.14],[2.04,-.04],[2.04,.10],[1.90,.12]],bois,3,16)
  const v11=PI/4,rampe=(f)=>M.at(0,1.68,0,-v11,f)
  M.lathe(0,1.62,0,[[2.40,-.02],[3.40,-.02],[3.42,.07],[2.40,.08]],clair,11,16);for(let i=0;i<16;i++){const a=i*tau/16;if(i%2===0)M.at(0,0,0,-a,()=>M.box(0,1.12,-2.96,.12,1.15,.12,bois,3,{rx:-.70,skip:'tu'}));if(i===2)continue;M.box(3.30*sin(a),2.16,-3.30*cos(a),.09,1.0,.09,bois,3,{ry:-a,skip:'tu'})}for(const v of [2.18,2.62])M.lathe(0,v,0,[[3.27,-.035],[3.34,-.035],[3.34,.035],[3.27,.035]],clair,3,14,{from:v11+tau/16,arc:tau*14/16})
  rampe(()=>{M.box(0,1.0,-2.36,1.02,2.0,.12,0x2f6f86,11,{skip:'b'});for(const s of [-1,1])M.box(s*.60,1.02,-2.38,.17,2.12,.24,limestone,2,{skip:'b'});M.box(0,2.14,-2.36,1.42,.20,.28,limestone,2,{skip:'b'});for(const v of [.45,1.5])M.box(0,v,-2.44,.92,.07,.03,iron,0,{skip:'b'});M.ball(.32,1.02,-2.46,.045,.045,.045,brass,0,7)
   for(const s of [-1,1]){M.box(s*.43,-.90,-4.05,.08,2.30,.20,bois,3,{rx:.64,skip:'tu'});M.box(s*.43,.02,-3.98,.06,2.05,.06,clair,3,{rx:.64});M.box(s*.43,-.98,-4.72,.08,1.30,.08,bois,3)}for(let i=0;i<7;i++)M.box(0,-.13-i*.25,-3.50-i*.186,.80,.05,.24,clair,3)})
  for(const [a,h] of [[-.62,3.4],[.79,5.1],[2.5,4.4],[-.05,5.1],[2.0,3.3]]){const R=2.44-(h-1.4)*.115;M.at(R*sin(a),h,-R*cos(a),-a,()=>craft.window(M,0,0,.54,.78,r,{frame:bois,cols:2,rows:2,shutter:a<-.5?0x2f6f86:null}))}
  M.lathe(0,6.5,0,[[2.20,-.10],[2.12,.28],[1.86,1.10],[1.30,1.78],[.62,2.18],[.05,2.34]],0x7d6a58,4,16);M.lathe(0,8.80,0,[[.05,0],[.10,.10],[.04,.20],[0,.42]],brass,0,6);M.box(0,moyeu,-1.75,1.10,1.10,.5,bois,3);M.cyl(0,moyeu,-2.35,.20,.17,1.5,bois,3,9,{rx:PI/2});M.lathe(0,moyeu,-3.05,[[.0,-.10],[.24,-.06],[.24,.14],[.10,.18]],iron,0,9,{rx:PI/2})
  M.box(0,4.0,3.36,.17,7.0,.17,bois,3,{rx:-.52,skip:'tu'});for(const s of [-1,1])M.box(s*.42,5.6,2.4,.10,3.2,.10,bois,3,{rx:-.60,rz:s*.24,skip:'tu'});M.lathe(0,.55,5.02,[[.30,-.10],[.34,0],[.30,.10]],bois,3,10,{rx:PI/2})
  M.lathe(1.62,.52,-2.62,[[.10,-.10],[.62,-.10],[.62,.10],[.10,.10]],0xb9ad98,2,18,{rx:PI/2-.24,ry:-.55});for(const [u,v,s] of [[-1.15,-2.95,1],[-.62,-3.08,.86],[-.9,-3.45,.94]])craft.sack(M,u,v,0xe6d6b0,s,-.02)})
 const haut=(X,Z)=>{const w=toWorld(X,Z),e=1-((X-x)/13)**2-((Z-z)/11)**2;return max(lande.sol(w.x,w.z),e>0?-1+4.6*sqrt(e):-9)};for(let i=0;i<17;i++){const v=i/16,X=mix(-53.3,-61.2,v)+1.5*sin(PI*v)+.3*sin(i*2.1),Z=mix(79.4,90.3,v)+.3*cos(i*1.7);M.at(X,haut(X,Z)+.02,Z,i*1.3,()=>M.lathe(0,0,0,[[.46,-.14],[.44,.03],[.36,.06],[0,.07]],i%2?0xc9b898:0xb8a685,2,7,{sx:1.15,sz:.86}))}
 M.build(town,{cast:false})
 const S=new Mason();for(let k=0;k<4;k++)S.at(0,0,0,0,()=>{S.box(0,2.3,0,.13,4.6,.1,oak,3);S.box(.46,2.7,0,.05,3.6,.05,oak,3);S.box(.86,2.7,0,.05,3.6,.05,oak,3);for(let i=0;i<8;i++)S.box(.46,.95+i*.5,0,.86,.05,.05,oak,3);for(let j=0;j<3;j++)S.sheet([[.08,.95+j*1.17,.03,0],[.86,.95+j*1.17,.03,.03],[.86,2.12+j*1.17,.03,.03],[.08,2.12+j*1.17,.03,0]],j%2?0xc4513a:0xf8efdc,9)},{rz:k*PI/2})
 const h=group(town,x,y+moyeu,z);h.rotation.y=ry;const g=group(h,0,0,-3.0);S.build(g,{cast:false});return g
}
function portillon11(M,b){const F=b.F;M.at(F.X,F.y,F.Z,F.ry,()=>{for(const s of [-1,1]){M.box(s*.80,.78,0,.22,1.6,.22,oak,3,{fade:.7});M.ball(s*.80,1.66,0,.13,.13,.13,brass,0,9)}M.at(-.80,1.95,-.02,0,()=>{M.box(0,-.05,0,.10,.7,.10,oak,3);M.box(.36,.26,-.03,.86,.26,.05,0xc99a5c,11);craft.face(M,[[.79,.13,-.056],[.99,.26,-.056],[.79,.39,-.056]],[0,0,-1],0xc99a5c,11)})})}
{const W1=7.8,W2=7.0,rond=w=>r=>[{x:r.x,z:r.z,r:w/2-.86}],dans=w=>(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<w/2-.55,socle=(r,c)=>{const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>M.lathe(0,0,0,[[R0+.26,-1.0],[R0+.20,-.03],[R0-.02,-.012]],c,2,8,{from:PI/8}));M.build(town,{cast:false})}
 const roue=(M,R,n,c=0x8a5f3a)=>{M.lathe(0,0,0,[[R-.20,-.07],[R,-.07],[R,.07],[R-.20,.07],[R-.20,-.07]],c,3,28,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,i%2?.004:0,.15,2*R-.25,.11,c,3,{rz:i*PI/4});M.lathe(0,0,0,[[.0,-.14],[.22,-.14],[.22,.14],[0,.14]],0x5d3f28,3,12,{rx:PI/2});for(let i=0;i<n;i++){const v=i*tau/n;M.box((R+.05)*sin(v),(R+.05)*cos(v),0,.09,.17,.11,0xd1a86c,3,{rz:-v})}}
biens.ajouter('moulin',{
 nom:'Le moulin de la Butte',prix:1800,q:'lices',lieu:'Sur sa butte, au couchant des Lices',
 dit:'De là-haut, la ville tient dans le creux de la main. Les roues grincent un peu la nuit ; on s\u2019y fait, et l\u2019on dort comme un sac de farine.',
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
    const M=new Mason(),b=0x6a4a32,c=0xa97a4c;M.at(r.x,0,r.z+.25,0,()=>{
      M.lathe(0,0,0,[[1.36,0],[1.36,.72]],c,11,18);for(const y of [.14,.60])M.lathe(0,y,0,[[1.36,-.04],[1.40,-.04],[1.40,.04],[1.36,.04]],iron,0,18);M.lathe(0,.72,0,[[1.44,0],[1.44,.09],[0,.09]],b,3,18);M.lathe(0,.81,0,[[1.02,0],[1.02,.20],[0,.20]],0xb7ab96,2,24)
      M.at(0,0,0,2.4,()=>{M.box(0,.70,-1.52,.36,.07,.42,c,3,{rx:-.42});for(const s of [-1,1])M.box(s*.19,.76,-1.52,.03,.12,.42,b,3,{rx:-.42});M.at(0,0,-1.98,0,()=>{craft.sack(M,0,0,0xeadcb8,1.0,0);M.ball(0,.52,0,.17,.07,.17,0xfffaf0,0,10)})})
      for(const s of [-1,1])for(const q of [-1,1])M.box(s*.80,1.42,q*.80,.09,1.26,.09,b,3,{skip:'u'});for(const s of [-1,1]){M.box(0,2.02,s*.80,1.70,.09,.09,b,3);M.box(s*.80,2.02,0,.09,.09,1.70,b,3)}M.lathe(0,1.38,0,[[.13,0],[.74,.62],[.80,.64],[.80,.72]],c,11,4,{from:PI/4});M.disc(0,1.98,0,.66,0xe3bd5e,9,4,1)})
    for(let i=0;i<3;i++)craft.sack(M,r.x-2.35+i*.52,r.z+2.35+.18*(i%2),i%2?0xd9c69a:0xe6d6b0,1-.08*i,0);M.build(town);post(r.x,r.z+.25,1.46);wall(r.x-1.85,r.z+2.4,1.4,.5,false)
    if(R.software)return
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
const pouces={marge:30,course:1.3,rose:''}
{const affiche=updateHud;updateHud=()=>{affiche();const p=paused&&!ended&&!$('#menu').open;if(pouces.pause!==p){pouces.pause=p;document.body?.classList.toggle('pausee',p)}}}
{
 const pad=$('#pad'),dom=typeof document.createElement==='function'&&!!pad?.getBoundingClientRect&&!!document.body
 const libre=()=>!$('#menu').open&&!paused&&!(typeof stage==='object'&&stage)&&$('#finish').hidden!==false&&!(roam.active&&(pastime||sheet||veiled))
 const boutons=()=>[...$('#keys').children].filter(o=>o.offsetParent!==null)
 const proche=(x,y,k)=>{let best=null,d=1e9;for(const o of boutons()){const r=o.getBoundingClientRect(),q=hypot(x-r.left-r.width/2,y-r.top-r.height/2)-r.width/2;if(q<d){d=q;best=o}}return d<k?best:null}
 const deplacer=(dx,dy)=>{pouces.x=dx;pouces.y=dy;pad.style.translate=dx||dy?dx.toFixed(1)+'px '+dy.toFixed(1)+'px':''}
 const poser=(x,y)=>{const r=pad.getBoundingClientRect(),R9=r.width/2,cx=clamp(x,R9*.82,innerWidth*.6),cy=clamp(y,R9,innerHeight-R9*.82);deplacer((pouces.x||0)+cx-r.left-R9,(pouces.y||0)+cy-r.top-R9)}
 if(dom){
  const diriger=steer,lacherDoigt=release
  steer=e=>{const r=pad.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,L=hypot(dx,dy),but=r.width/2*pouces.course;if(L>but)deplacer((pouces.x||0)+dx*(1-but/L),(pouces.y||0)+dy*(1-but/L));diriger(e)}
  release=id=>{const c=stick===id&&id!==null;lacherDoigt(id);if(c){pad.classList.remove('tenu');deplacer(0,0)}}
  document.addEventListener('pointerdown',e=>{
   if(e.button>0||e.target!==C||!libre())return
   const x=e.clientX,y=e.clientY,id=e.pointerId
   if(stick===null&&x<innerWidth*.44&&y>innerHeight*.34&&e.pointerType!=='mouse'){e.preventDefault();e.stopImmediatePropagation();poser(x,y);stick=id;pad.classList.add('tenu');steer(e);pad.setPointerCapture(id);return}
   if(roam.active)return
   const o=proche(x,y,pouces.marge);if(o){e.preventDefault();e.stopImmediatePropagation();o.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:id,pointerType:e.pointerType,clientX:x,clientY:y,button:0,isPrimary:e.isPrimary}))}
  },{capture:true})
  pad.addEventListener('pointerdown',()=>pad.classList.add('tenu'))
  const enfonce=new Map(),hit=$('#hit')
  document.addEventListener('pointerdown',e=>{const o=e.target.closest?.('#keys button');if(!o||paused)return;enfonce.set(e.pointerId,{o,x:e.clientX,y:e.clientY});o.classList.add('presse');if(o===hit&&!a.carry)hit.classList.add('rose');navigator.vibrate?.(7)},{passive:true})
  document.addEventListener('pointermove',e=>{
   const q=enfonce.get(e.pointerId);if(!q)return
   if(q.o===hit){const dx=e.clientX-q.x,dy=e.clientY-q.y,s=hypot(dx,dy)<13?'':abs(dy)>abs(dx)?dy<0?'haut':'bas':dx<0?'gauche':'droite';if(s!==pouces.rose){pouces.rose=s;hit.dataset.sens=s}return}
   if(q.o.id==='guard'&&guard===e.pointerId){const o=proche(e.clientX,e.clientY,-8);if(o&&o!==q.o){release(e.pointerId);q.o.classList.remove('presse');q.o=o;o.classList.add('presse');queueAction(o.id)}}
  },{passive:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{const q=enfonce.get(e.pointerId);if(!q)return;enfonce.delete(e.pointerId);q.o.classList.remove('presse');if(q.o===hit){hit.classList.remove('rose');hit.dataset.sens=pouces.rose=''}},{passive:true})
 }
}
//@@ final.js
'use strict'
const final9={p:null,t:0,duree:2.5,k:0}
{
 const F=final9,pos=V(),but=V(),vers=V()
 const vainqueur=()=>{if(typeof equipe33==='object'&&equipe33.on)return equipe33.heros();const A=fight.tally?.(a)??a.hp,B=fight.tally?.(b)??b.hp;return A===B?null:A>B?a:b}
 const leve=(p,u)=>{p.pose=u>.01?(A,B)=>{(p.gaucher?A:B).lerp(V(p.gaucher?-.72:.72,.98+.02*sin(t*3),-.16),u)}:null;p.point=u>.01&&p.armed?[mix(-.3,p.gaucher?.25:-.25,u),mix(.44,1.36,u)]:null}
 const ranger=()=>{if(F.p){F.p.pose=null;F.p.point=null}F.p=null;F.t=F.k=0;document.body?.classList.remove('fin')}
 F.ceder=()=>{F.p=null;F.t=F.k=0}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){ranger();teteNue(b,false)}
  if(name!=='tick'||roam.active)return
  if(!(closing>0)||!bot){if(F.p&&!ended)ranger();return}
  if(!F.p){const p=vainqueur();if(!p||p.k==='fall'||closing<1)return;F.p=p;F.t=0;F.cote=p.gaucher?1:-1;document.body?.classList.add('fin')
   const h1=angle(p,other(p));F.cap=[1.85,-1.85].map(k=>h1+k).sort((x,y)=>abs(angleDiff(x+PI,yaw))-abs(angleDiff(y+PI,yaw)))[0];F.de=null}
  const p=F.p;F.t+=e.d;if(!p.k)p.h+=angleDiff(F.cap,p.h)*min(1,e.d*7);leve(p,ease((F.t-.55)/.5))
  if(F.t>.42&&p.head.visible&&p.outfit==='armure'&&!p.nue9){if(!R.software&&typeof epilogue==='object'&&epilogue.oter)epilogue.oter({},p);else{teteNue(p,true);p.aPeindre=true;foley(1300,420,.14,.2)}burst(p,p.h,'block',1.7)}
 })
 fight.cadre=()=>{
  const p=F.p;if(!p||roam.active||typeof gentle!=='undefined'&&gentle&&!ended)return
  const k=ease(F.t/1.25);if(k<=0)return
  const large=camera.aspect>1,L=large?3.6:4.3,az=F.cap+PI+F.cote*.3,cx=camera.position.x-p.x,cz=camera.position.z-p.z;F.de??={az:atan2(cx,cz),r:hypot(cx,cz),y:camera.position.y}
  const A9=F.de.az+angleDiff(az,F.de.az)*k,R9=mix(F.de.r,L,k);pos.set(p.x+sin(A9)*R9,0,p.z+cos(A9)*R9);pos.y=mix(F.de.y,max(p.floor+1.5,level(pos.x,pos.z)+.7),k)
  but.set(p.x,p.floor+(large?1.38:.98),p.z);const dx=but.x-pos.x,dz=but.z-pos.z,q=hypot(dx,dz)||1,d=large?.6*camera.aspect:0;but.x+=-dz/q*d;but.z+=dx/q*d
  camera.getWorldDirection(vers).multiplyScalar(camera.position.distanceTo(but)).add(camera.position)
  camera.position.copy(pos);vers.lerp(but,k);camera.lookAt(vers);const f=mix(camera.fov,large?38:44,k);if(abs(camera.fov-f)>.01){camera.fov=f;camera.updateProjectionMatrix()}
 }
}
//@@ lumiere.js
'use strict'
if(!R.software){
 for(const q of [[hemi.color,0xe2e8ff,0xd8e4ff,0xe3c2d6,0x6d84cc],[hemi.groundColor,0xd3a384,0xcca488,0xb98a94,0x544c80],[sunMain.color,0xffdba6,0xffecca,0xffab62,0x9db4f2]])addHour(...q)
 const jourAvant=daylight;let vu=''
 daylight=function(){
  const h48=heures48;jourAvant();const abri=!!shownIn&&abri13.on;if(abri!==R.toneMappingExposure>3&&R.toneMappingExposure>0)R.toneMappingExposure=abri?abri13.expo-abri13.tons.expo*abri13.tiede:1
  const k=[shownGold,shownDusk,shownNight,shownIn,abri].join()+(abri?abri13.cle():'');if(k===vu&&(!abri||hemi.intensity===abri13.pose))return;vu=k;if(abri){abri13.eclairer();abri13.pose=hemi.intensity;R.toneMappingExposure=abri13.expo-abri13.tons.expo*abri13.tiede;return}if(coolSun){coolSun.color.copy(abri13.dehors);coolSun.position.copy(abri13.dou)}if(shownIn||h48===heures48)return
  const n=1-shownNight;hemi.intensity*=mix(1,.72,n);sunMain.intensity*=mix(1,1.46,n);if(coolSun)coolSun.intensity*=mix(1,.55,n)
 }
 shownDusk=-1
}
const abri13={on:true,feu:1,tiede:0,tons:{ciel:.52,soleil:.68,lisere:.80,lampes:1.10,expo:.32,or:.38},expo:5.25,essayage:[.84,1.72],clair:0,force:1,salle:null,lieu:null,pose:0,dehors:coolSun?.color.clone(),dou:coolSun?.position.clone()}
if(!R.software){
 const A=abri13,T3=(...h)=>h.map(x=>new T.Color(x)),heure=(L,o,k,n)=>o.copy(L[0]).lerp(L[1],k).lerp(L[2],n),mi=(L,k,n)=>mix(mix(L[0],L[1],k),L[2],n),c9=new T.Color(),d9=new T.Color()
 const ciel13=T3(0xdce9ff,0xe6cfe0,0x7f93dc),soleil13=T3(0xfff0d8,0xffc78f,0xa9b8f0),lisere13=T3(0xc4dcff,0xb9bdf0,0x7f9cf5),forces13={ciel:[.96,.86,.72],soleil:[1.02,.98,.50],lisere:[.62,.56,.74],lampes:[.94,1.0,1.06]}
 const murs13=new T.Color(0xf2dcc4),sol13=new T.Color(0xcfa487),neige13=new T.Color(0xe4efff),blanc13=new T.Color(0xfff3e2),flammes13={foyer:new T.Color(0xffa65a),lanterne:new T.Color(0xffb870),lustre:new T.Color(0xffc684),rue:new T.Color(0xffad33)}
 const or13=new T.Color(0xffd6a2),vit13=r=>r&&!r.dehors&&(r.k==='logis'||r.k==='chez'||typeof devis9==='object'&&!!devis9[r.k])?1:0
 const temps=()=>typeof saisons12==='object'?saisons12.air:null
 const fenetres13=r=>r?.fen?.length?clamp(r.fen.reduce((s,q)=>s+4*q[5]*q[6]*(q[7]??1),0)/4.2):.4
 let tour=0,clef=''
 A.cle=()=>{const ouverte=typeof sheet==='object'&&!!sheet;if(tour++%6&&!ouverte&&!A.clair&&A.lieu===roomNow)return clef;A.lieu=roomNow;const {k,n}=soleil9(),q=temps(),but=ouverte&&(sheet.mine||sheet.large)?1:0;A.clair=abs(but-A.clair)<.02?but:mix(A.clair,but,.14);return clef=[roomNow?.k,roomNow?.k==='chez'?chez7.k:'',k.toFixed(2),n.toFixed(2),A.clair.toFixed(2),q?Math.round(q.voile*40):0,q?Math.round(q.sol*40):0,interieur.u.uSolA.value.getHex()].join()}
 A.eclairer=()=>{
  const {k,n}=soleil9(),q=temps(),f=fenetres13(roomNow),v=max(q?.voile||0,(q?.brume||0)*.8),g=(q?.sol||0)*f,j=A.clair,v9=vit13(roomNow)*A.feu*(1-j),w9=A.tiede=v9*mix(1,.86,n),o9=v9*mix(1,.45,n)
  heure(ciel13,c9,k,n).lerp(neige13,.45*g*(1-n));hemi.color.copy(murs13).lerp(c9,.35+.55*f).lerp(blanc13,.6*j);hemi.color.lerp(or13,A.tons.or*o9);hemi.intensity=mix(mi(forces13.ciel,k,n)*(1+.14*g),A.essayage[0],j)*mix(1,A.tons.ciel,w9)
  c9.copy(interieur.u.uSolA.value);const m=max(c9.r,c9.g,c9.b,.02);hemi.groundColor.copy(sol13).lerp(c9.multiplyScalar(.62/m),.35)
  heure(soleil13,sunMain.color,k,n).lerp(d9.setHex(0xe8ecf6),.55*v*(1-n));sunMain.intensity=mix(mi(forces13.soleil,k,n)*mix(1,.80,v),A.essayage[1],j);sunMain.color.lerp(or13,A.tons.or*.9*o9);sunMain.intensity*=mix(1,A.tons.soleil,w9);if(j)sunMain.color.lerp(blanc13,.8*j)
  if(coolSun){heure(lisere13,coolSun.color,k,n);coolSun.intensity=mi(forces13.lisere,k,n)*mix(1,A.tons.lisere,w9);const w=toWorld(6.2,2.6);coolSun.position.set(w.x,2.8,w.z)}
  A.force=mi(forces13.lampes,k,n)*mix(1,.45,j)*mix(1,A.tons.lampes,v9)
  if(roomNow&&A.temps!==(A.temps=[roomNow.k,k.toFixed(2),n.toFixed(2),Math.round(v*20)].join()))interieur.regler(roomNow)
 }
 {const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.lights||!A.on)return;A.salle=r;r.lights.forEach(([,y,,,flick],i)=>{const l=(i?b:a).accents.lamp;l.color.copy(y<1.7?flammes13.foyer:flick?flammes13.lanterne:flammes13.lustre);l.decay=3;if(!r.dehors)l.intensity*=A.force})}}
 listeners.push(name=>{if(name==='draw'&&A.salle&&(!roomNow||!A.on)){A.salle=null;for(const p of [a,b]){const l=p.accents.lamp;l.color.copy(flammes13.rue);if(l.decay>2.5)l.decay=2}}})
 {const avant=interieur.regler;interieur.regler=r=>{avant(r);const q=temps(),u=interieur.u;if(!q||!A.on||r?.dehors)return;const v=max(q.voile,q.brume*.8);u.uJourC.value.multiplyScalar(mix(1,.20,v));u.uCielC.value.lerp(d9.setRGB(.92,.97,1.04),.6*v*(1-soleil9().n)).multiplyScalar(1+.18*q.sol)}}
 {const rendre=R.render;R.render=function(s,c){if(s!==world||c===camera||!roam.active||town.visible||R.getRenderTarget())return rendre.call(R,s,c)
  const q=temps()||{},g={dusk:lens.dusk,night:lens.night,indoor:lens.indoor},w={voile:q.voile,sol:q.sol,brume:q.brume};Object.assign(lens,{dusk:.12,night:0,indoor:0});Object.assign(q,{voile:0,sol:0,brume:0});daylight();try{return rendre.call(R,s,c)}finally{Object.assign(lens,g);Object.assign(q,w);daylight()}}}
}
const contact={carte:null,piece:null,cadre:[-62,-34,128,146],fait:'',passes:null}
if(!R.software&&R.capabilities.isWebGL2&&airs.uContact&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=contact,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const trace=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,
  vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:'varying float vY;void main(){float s=gl_FrontFacing?1.:-1.;gl_FragColor=vec4(s>0.&&vY>.2&&vY<1.4?1.:0.,vY>1.4?s:0.,vY>3.1?s:0.,1.);}'})
 const flou=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},larg:{value:V(.7,2.4,6)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D src;uniform vec2 pas;uniform vec3 larg;varying vec2 vUv;void main(){vec3 s=vec3(0.);float w=0.;
   for(int i=-8;i<=8;i++){float k=float(i)/8.,g=exp(-k*k*3.);s+=g*clamp(vec3(texture2D(src,vUv+pas*larg.r*k).r,texture2D(src,vUv+pas*larg.g*k).g,texture2D(src,vUv+pas*larg.b*k).b),0.,1.);w+=g;}
   gl_FragColor=vec4(s/w,1.);}`})
 const toileDe=(w,h,type)=>new T.WebGLRenderTarget(w,h,{type,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,T.HalfFloatType),s=new T.Scene();s.add(new T.Mesh(plein.geometry,trace));plein.material=flou;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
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
  }finally{A.dispose();B.dispose();if(!fait)fin.dispose()}
  return {rt:fin,cadre:c,n:objets.length}
 }
 const montrer=p=>{airs.uContact.value=p.rt.texture;airs.uCadre.value.set(p.cadre[0],p.cadre[1],1/p.cadre[2],1/p.cadre[3])}
 function* refaire(etat){const lieu=roomNow,p=yield* poserContact(lieu||null,etat.endsWith('1'));if(lieu){G.piece?.rt.dispose();G.piece=p}else{G.carte?.rt.dispose();G.carte=p;p.etat=etat}if(roomNow===lieu)montrer(p)}
 G.refaire=etat=>etaler(refaire(etat),'contact')
 let attente=0;airs.uPlan.value.set(gC,gS)
 listeners.push((name,e)=>{
  if(name==='room'||name==='meuble')G.fait=''
  if(name==='draw')G.tenir()
 })
 G.tenir=(presse=false)=>{
  const etat=roomNow?'p'+roomNow.k:'m'+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||!coulisses.pret)return false
  if(!roomNow&&G.carte&&G.carte.etat===etat){montrer(G.carte);G.fait=etat;return false}
  if(!presse&&++attente<3)return false;attente=0;G.fait=etat;G.refaire(etat);return true
 }
}
//@@ parvis.js
'use strict'
const parvis29={m:null,k:null,etages:{chambre:1,armes:0,pont2:1,pont3:2,tour2:1,hotel2:1,hotel3:2,grange2:1,grange3:2,halle2:1,moulin2:1,'grenier-saline':1,'grenier-voilerie':1},pans:/^(tour|moulin)/,sans:['cave']}
if(typeof T.ShaderMaterial==='function'&&typeof town==='object'){
 const P=parvis29,u={uDemi:{value:new T.Vector2(5,4)},uVers:{value:new T.Vector2(0,1)},uFond:{value:new T.Vector3(0x12/255,0x0c/255,0x14/255)},uNeige:{value:0},uForce:{value:1},uJour:{value:0},uPans:{value:0}}
 const matiere=new T.ShaderMaterial({uniforms:u,vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform vec2 uDemi,uVers;uniform vec3 uFond;uniform float uNeige,uForce,uJour,uPans;varying vec2 vP;
float hz(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+1.),f.x),f.y);}
void main(){
 // Le bord de la pièce, sans angle vif : un carré à peine rond, ou les huit pans d'une tour. d : combien l'on s'en éloigne.
 float k=uPans>.5?2.:9.,R=max(length(vP),.01),d=R*(1.-pow(pow(abs(vP.x)/uDemi.x,k)+pow(abs(vP.y)/uDemi.y,k),-1./k)),loin=smoothstep(9.5,1.6,d);vec2 vers=vP/R;
 // Les pavés : des rangs décalés, de largeurs inégales, aux coins ronds, posés à peine de travers.
 vec2 p=vP+.05*vec2(br(vP*.7),br(vP*.7+9.));float rang=floor(p.y/.40),dl=hz(vec2(rang,3.)),W=mix(.50,.72,dl),cx=(p.x+dl*5.)/W,col=floor(cx),px=max(fwidth(vP.x),fwidth(vP.y));
 vec2 S=vec2(W,.40)*.5,f=(vec2(fract(cx),fract(p.y/.40))-.5)*vec2(W,.40),q=abs(f)-S+.07,o=max(q,0.);float b=.07-length(o)-min(max(q.x,q.y),0.);
 float net=smoothstep(.09,.015,px),fin=smoothstep(.012,.003,px),joint=(1.-smoothstep(.007,.012+px*1.2,b))*net,pente=(1.-smoothstep(.012,.036+px,b))*net;
 float id=hz(vec2(col,rang)),grain=br(vP*11.)*.45+br(vP*31.)*.35*net+(fin>.01?br(vP*83.)*.30*fin:0.);
 vec3 c=mix(vec3(.26,.245,.225),vec3(.43,.415,.39),id)*(.66+.62*grain);c*=1.-.86*joint;
 vec2 g=o.x+o.y>1e-4?normalize(o)*sign(f):(q.x>q.y?vec2(sign(f.x),0.):vec2(0.,sign(f.y))),n=g*pente*.62+(vec2(br(vP*13.),br(vP*13.+5.))-.5)*.30*net+(fin>.01?(vec2(br(vP*41.),br(vP*41.+5.))-.5)*.22*fin:vec2(0.))+(vec2(id,hz(vec2(rang,col)))-.5)*.16;
 // La neige : elle couvre presque tout, comme en ville ; quelques pavés percent, là où l'on est passé.
 float tas=br(vP*.42+3.)*.60+br(vP*1.7)*.24+br(vP*7.)*.16,s=uNeige*max(smoothstep(.33,.47,tas+.06*joint-.03*pente),joint*.60);c=mix(c,vec3(.74,.80,.90),s);n*=1.-.75*s;
 // La lumière de la pièce rase le sol et dore ce qui la touche ; au pied du mur, l'ombre.
 float face=.14+.86*smoothstep(-.10,.95,dot(vers,uVers)),I=uForce*face*exp(-d*.62)*smoothstep(-.02,.30,d),l=clamp(.60-dot(n,vers)*1.5,0.,1.7);
 vec3 L=vec3(1.0,.50,.20)*1.05*I*l+mix(vec3(.030,.040,.070),vec3(.085,.105,.145),uJour)*clamp(1.+dot(n,vec2(-.5,.8)),.3,1.7)*smoothstep(-.14,.50,d);
 gl_FragColor=vec4(c*L,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(uFond,gl_FragColor.rgb,loin);
}`,fog:false})
 matiere.name='parvis29';const m=P.m=new T.Mesh(new T.PlaneGeometry(34,32).rotateX(-PI/2),matiere);m.name='parvis29';m.visible=false;m.receiveShadow=m.castShadow=false;m.userData.scenery=false;m.renderOrder=-13;town.add(m)
 const garde=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,fog:false}),rend=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,depthFunc:T.AlwaysDepth,vertexShader:'void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=vec4(p.xy,p.w*.999999,p.w);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'})
 garde.name=rend.name='carreau29'
 if(typeof aisance==='object')aisance.figurants.push(()=>{const g=new T.Group(),q=new T.PlaneGeometry(.1,.1);g.add(new T.Mesh(q,garde),new T.Mesh(q,rend));return g})
 P.garder=r=>{if(!r.murs||typeof alentour9!=='object'||!alentour9.lieux?.[r.k])return;for(const c in r.murs){const mur=r.murs[c];if(!mur||mur.userData.garde29)continue;mur.userData.garde29=true;const W=r.cotes?.[c]||{},A=[],I=[],pan=(x0,x1,y0,y1,z)=>{const n=A.length/3;A.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)}
   for(const f of W.fenetres||[])if(f.dehors!==false)pan(f.u-f.w/2-.02,f.u+f.w/2+.02,f.y-f.h/2-.02,f.y+f.h/2+.02,.215);for(const v of W.vides||[])pan(v[0]-.02,v[1]+.02,v[2]-.02,v[3]+.02,.235);for(const q of r.issues||[])if(q.cote===c&&alentour9.porte?.(r,q))pan(q.u-q.w/2-.12,q.u+q.w/2+.12,-.02,q.h+.14,(q.fond||1.75)+.02)
   if(!A.length)continue;const G=new T.BufferGeometry(),w=murDe(r,c);G.setAttribute('position',new T.Float32BufferAttribute(A,3));G.setIndex(I);[[garde,-14],[rend,-12]].forEach(([x,o])=>{const e=new T.Mesh(G,x);e.position.set(w.x,0,w.z);e.rotation.y=w.ry;e.renderOrder=o;e.userData.ecran=true;mur.add(e)})}}
 P.poser=()=>{
  const r=roam?.active?roomNow:null,va=!!r&&!r.dehors&&!P.sans.includes(r.k)&&!r.parvis;m.visible=va;if(!va){P.k=null;return}
  if(P.k!==r){P.k=r;const n=P.etages[r.k]||0;m.position.set(r.x,-.335-3.35*n,r.z);u.uDemi.value.set(r.w/2+.25,r.d/2+.25);u.uForce.value=n?.42/n:1;u.uPans.value=P.pans.test(r.k)?1:0}
  P.garder(r)
  const v=toTown(camera.position.x,camera.position.z),x=v.x-r.x,z=v.z-r.z,l=hypot(x,z)||1;u.uVers.value.set(x/l,z/l);u.uNeige.value=clamp(airs.uEtat12?.value.x||0);u.uJour.value=({matin:.8,jour:1,soir:.4,nuit:0})[mood]??P.jour()}
 P.jour=()=>{const [d,n]=moodAt(realHour());return clamp((1-n)*(1-.5*d))}
 listeners.push(name=>{if(name==='draw'||name==='room')P.poser()})
}
//@@ figurines.js
'use strict'
const figurines={pret:false,formes:new Map(),nes:[],recettes:new Map(),attendues:new Map()}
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
function retoucher(cle,role,P,I,lod){
 const tire=(j,k)=>{P[j]*=k;P[j+2]*=k},bec=!lod&&cle==='heaume-bec'
 if(role===8){
  const bouts=[];let loin=0;for(let j=0;j<P.length;j+=3)if(abs(hypot(P[j],P[j+2])-.5155)<.0016&&abs(P[j+1])<.115){const a=abs(atan2(P[j],-P[j+2]));bouts.push([j,a]);loin=max(loin,a)}
  for(const [j,a] of bouts)if(a>loin-.02)tire(j,loin<.9?.935:.962)
 }
 if(!bec||role!==0&&role!==8)return
 const pas=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));for(let j=0;j<P.length;j+=3){
  const y=P[j+1],h=hypot(P[j],P[j+2]),a=abs(atan2(P[j],-P[j+2])),vaut=r=>abs(h-r)<.0016
  if(role?y<-.1&&a<1.35&&h>.42&&h<.5:y<-.06&&y>-.3&&a<1.16&&vaut(.519-.03*pas(-.12,-.29,y))||y<-.198&&y>-.292&&a<1.02&&vaut(.47))tire(j,role?.93:.955)
 }
 const n=P.length/3,p=Int32Array.from({length:n},(_,i)=>i),chef=i=>{while(p[i]!==i)i=p[i]=p[p[i]];return i},C=new Map();for(let i=0;i<I.length;i+=3){p[chef(I[i])]=chef(I[i+1]);p[chef(I[i+1])]=chef(I[i+2])}
 for(let i=0;i<n;i++){const k=chef(i),c=C.get(k)||[0,0,0,[]];for(let q=0;q<3;q++)c[q]+=P[i*3+q];c[3].push(i);C.set(k,c)}
 for(const [sx,sy,sz,L] of C.values()){
  const x=sx/L.length,y=sy/L.length,z=sz/L.length;if(L.length>40||z>-.41||y>-.1||y<-.23||abs(x)<.1)continue
  const parti=[[.115,-.151,-.668],[.148,-.135,-.608],[.186,-.121,-.547],[.233,-.112,-.482]].some(q=>hypot(x-q[0],y-q[1],z-q[2])<.006),monte=[[.199,-.141,-.528],[.25,-.131,-.454]].some(q=>hypot(x-q[0],y-q[1],z-q[2])<.006)?.0105:0
  const sort=y<-.2&&z>-.45?.012/hypot(x,z):0;for(const i of L)parti?P.set([x*.8,y-.02,z],i*3):P.set([x*(1+sort)+(P[i*3]-x)*.78-monte*.1,y+(P[i*3+1]-y)*.78+monte,z*(1+sort)+(P[i*3+2]-z)*.78-monte*.3],i*3)
 }
}
function limerBord(P,I){
 const n=P.length/3,cle=new Map(),id=new Int32Array(n),X=[],E=new Map(),V9=new Map(),milieu=v=>abs(X[v][0])<2e-4;for(let i=0;i<n;i++){const k=Math.round(P[i*3]*4e3)+','+Math.round(P[i*3+1]*4e3)+','+Math.round(P[i*3+2]*4e3);let v=cle.get(k);if(v===undefined){v=X.length;cle.set(k,v);X.push([P[i*3],P[i*3+1],P[i*3+2]])}id[i]=v}
 const m=X.length;for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=id[I[i+k]],b=id[I[i+(k+1)%3]];if(a===b)continue;const q=min(a,b)*m+max(a,b);E.set(q,(E.get(q)||0)+1)}
 for(const [q,c] of E){if(c!==1)continue;const a=Math.floor(q/m),b=q%m;if(milieu(a)&&milieu(b))continue;for(const [x,y] of [[a,b],[b,a]]){const L=V9.get(x);L?L.push(y):V9.set(x,[y])}}
 const vus=new Set();let change=false
 for(const s of [...V9.keys()].sort((x,y)=>V9.get(x).length-V9.get(y).length)){if(vus.has(s))continue;const B=[];for(let c=s;c!==undefined;c=V9.get(c).find(x=>!vus.has(x))){vus.add(c);B.push(c)}
  if(B.length<13)continue;let dents=0,l=0;for(let i=1;i<B.length-1;i++){const a=X[B[i-1]],b=X[B[i]],e=X[B[i+1]],u=b.map((v,j)=>v-a[j]),w=e.map((v,j)=>v-b[j]),lu=hypot(...u),lw=hypot(...w);l+=lu;if(u[0]*w[0]+u[1]*w[1]+u[2]*w[2]<.5*lu*lw)dents++}
  if(dents<.28*B.length||l/B.length>.0175)continue;change=true
  for(let tour=0;tour<24;tour++){const f=tour%2?-.57:.55,Y=B.map(c=>{const L=V9.get(c),p=X[c];if(L.length>2)return p;const a=X[L[0]],b=L.length>1?X[L[1]]:milieu(c)?[-a[0],a[1],a[2]]:null;return b?p.map((v,j)=>v+f*((a[j]+b[j])/2-v)):p});B.forEach((c,i)=>{X[c]=Y[i]})}}
 if(change)for(let i=0;i<n;i++)P.set(X[id[i]],i*3)
}
function degorger(P,role){const bas=role===4?.010:0;for(let j=0;j<P.length;j+=3){const x=P[j],y=P[j+1],z=P[j+2];if(y<.688||z>.04||hypot(x,y-.95,z)>.49)continue;P[j+1]=mix(y,.688+(y-.688)*.12-bas,ease(clamp((.04-z)/.20)))}}
function polirDents(P,N,D){const m=new Map(),q=v=>Math.round(v*1e4);for(let i=0;i<P.length/3;i++){const c=Math.round(D[i*3+2]*100);if(c<1||c>9)continue;const k=q(P[i*3])+','+q(P[i*3+1])+','+q(P[i*3+2]),l=m.get(k);if(l)l.push(i);else m.set(k,[i])}
 for(const l of m.values()){if(l.length<2)continue;let x=0,y=0,z=0;for(const i of l){x+=N[i*3];y+=N[i*3+1];z+=N[i*3+2]}const s=hypot(x,y,z);if(s<.3*l.length)continue;for(const i of l){N[i*3]=x/s;N[i*3+1]=y/s;N[i*3+2]=z/s}}}
function* morceler(B,formes){
 const n=B[0]|B[1]<<8|B[2]<<16,h=formes.entete=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),au=[4+n];h.s.forEach((x,i)=>au[i+1]=au[i]+x)
 const nombre=k=>{let v=0,q=0,b;do{b=B[au[k]++];v|=(b&127)<<q;q+=7}while(b>127);return v},ecart=k=>{const z=nombre(k);return z&1?-(z+1)/2:z/2},court=()=>{const v=B[au[0]]|B[au[0]+1]<<8;au[0]+=2;return v}
 for(const [cle,lod,k] of h.p){
  const L=[]
  for(let i=0;i<k;i++){
   const v=court(),f=court(),role=B[au[0]++],os=B[au[0]++],drap=B[au[0]++],P=new Float32Array(v*3),N=new Float32Array(v*3),D=new Float32Array(v*3),I=new Uint32Array(f*3)
   for(let c=0;c<3;c++){let x=0;for(let j=0;j<v;j++)P[j*3+c]=(x+=ecart(1))*h.u}
   for(let c=0;c<2;c++){let x=0;for(let j=0;j<v;j++)N[j*3+c]=(x+=ecart(2))/(h.n||1023)*2-1}
   for(let j=0;j<v*3;j+=3){let x=N[j],y=N[j+1];const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const s=1/hypot(x,y,z);N[j]=x*s;N[j+1]=y*s;N[j+2]=z*s}
   if(drap&4)for(let c=0;c<3;c++)for(let j=0;j<v;j++)D[j*3+c]=B[au[3]++]/140
   else{for(let j=0;j<v;j++){D[j*3]=role;D[j*3+1]=B[au[3]++]/140}if(drap&2)for(let j=0;j<v;j++)D[j*3+2]=B[au[3]++]/200}
   let haut=0;for(let j=0;j<I.length;j++){const a=haut-nombre(4);I[j]=a;if(a===haut)haut++}
   if(drap&1)for(let j=0;j<v*3;j+=3){const x=N[j];if(!x||abs(P[j])>1e-4||role!==4&&role!==5&&abs(x)>.1)continue;const s=1/hypot(N[j+1],N[j+2]);if(s<4){N[j]=0;N[j+1]*=s;N[j+2]*=s}}
   if(os===20&&!h.juste)retoucher(cle,role,P,I,lod)
   if(cle.startsWith('suit')&&(joints[os]==='body'||joints[os]==='plastron'))degorger(P,role)
   if(os===20&&!lod&&cle.startsWith('heaume-')&&!/lion|crane/.test(cle)){limerBord(P,I);polirDents(P,N,D)}
   L.push({P,N,D,I,os,double:!!(drap&1)})
  }
  formes.set(cle+'~'.repeat(lod),L);yield cle
 }
}
async function lireFigurines(B,souffle){let quart=0;const formes=new Map();for(const _ of morceler(B,formes))if(performance.now()>quart){await souffle();quart=performance.now()+7}return formes}
async function deplier(buf){
 const Z=new Uint8Array(buf),taille=new DataView(buf).getUint32(0,true)
 try{const b=new Uint8Array(await new Response(new Blob([Z.subarray(4)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());if(b.length===taille)return b}catch{}
 return degonfler(Z.subarray(4),taille)
}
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
const cintre=(x,y)=>-.05-.105*(1-(x/.45)**2)-.02*(1-(y/.6)**2)
const faceEcu12=(kind,d=.046)=>{const L=[];for(let i=0;i<96;i++){const a=i*tau/96,x=sin(a),y=cos(a),r=(kind==='ecu'?y>0?min(.45/max(.001,abs(x)),(.46+.01925*min(6.6,Math.tan(clamp(a>PI?a-tau:a,-1.2,1.2))**2))/max(.001,y)):1/hypot(x/.45,y/.66):((abs(x)/.42)**7+(abs(y)/.52)**7)**(-1/7)-.135*Math.exp(-(angleDiff(a,.62)**2)/.02))-d;L.push([r*x,r*y])}return L}
function brodees12(kind,art,finesse=132){
 const u=.365,y0=kind==='ecu'?-.015:.01,D=art.dessin,champ=faceEcu12(kind).flatMap(([x,y])=>[-x/u,(y0-y)/u]),plafond=finesse>110?3700:finesse>70?1800:900,tailler=plafond=>brodeur12.relief(D,{pose:(x,y,h)=>{const X=-x*u,Y=y0-y*u;return [X,Y,cintre(X,Y)-h*u]},finesse:Math.round(finesse*(D.figs.length>4?.84:1)),champ,pas:finesse>110?.42:.56,serre:.31,ample:1.8,biseau:.030,hauts:[.014,.026,.028,.050],plafond,rond:finesse>70?.042:0})
 let q;for(let i=0,p=plafond;i<4;i++){q=tailler(p);const trop=q.I.length/3/((finesse>70?1.45:1)*plafond+300);if(trop<=1)break;p*=.86/trop}const n=q.P.length/3,K=new Float32Array(n*3)
 for(let i=0;i<n;i++){const c=q.U[i*4];K[i*3]=c<0?hue.ink:hue.fil0+c;K[i*3+1]=c<0?1:q.U[i*4+1];K[i*3+2]=c<0?0:q.U[i*4+2]*.5}
 return {P:new Float32Array(q.P),N:new Float32Array(q.N),D:K,I:new Uint32Array(q.I),os:joints.indexOf('ecu'),double:false}
}
function armoiries(kind,art,lod=0){
 if(art.dessin)return brodees12(kind,art,[184,84,60][lod]||60)
 const P=[],N=[],D=[],I=[],c=.0625,e=.0125,h=.017,y0=kind==='ecu'?.272:.292,plein=(x,y)=>art[y]?.[x]==='#',pt=(x,y,k,nx,ny,ton)=>{const L=hypot(nx,ny,1),dx=-.4667*x/.45,q=hypot(dx,1);P.push(x,y,cintre(x,y)-k);N.push((nx-dx*.9/q)/L,ny/L,-1/L);D.push(hue.gold,ton,0);return P.length/3-1}
 const tri=(a,b,d)=>{const X=P[b*3]-P[a*3],Y=P[b*3+1]-P[a*3+1],U=P[d*3]-P[a*3],W=P[d*3+1]-P[a*3+1];X*W-Y*U<0?I.push(a,b,d):I.push(a,d,b)}
 art.forEach((row,j)=>[...row].forEach((q,i)=>{
  if(q!=='#')return;const cx=(i-4.5)*c,cy=y0-j*c,k=c/2,plat=[]
  for(const [sx,sy] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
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
const ronds13=new WeakMap()
function arrondirEcu13(q){
 if(ronds13.has(q))return ronds13.get(q);let r=q
 if(q.D[0]===hue.brass){
  const {P,N,D,I}=q,n=P.length/3,p=[...P],m=[...N],d=[...D],f=[],cle=i=>Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4),S=new Map(),K=Array.from({length:n},(_,i)=>cle(i))
  for(let i=0;i<n;i++){const s=S.get(K[i])||[0,0,0];for(let c=0;c<3;c++)s[c]+=N[i*3+c];S.set(K[i],s)}for(const s of S.values()){const l=hypot(...s)||1;for(let c=0;c<3;c++)s[c]/=l}
  const ec=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]),long=(a,b)=>max(P[a*3+1],P[b*3+1])<.02&&ec(a,b)>.05,nom=(a,b)=>a<b?a+'_'+b:b+'_'+a,faits=new Map()
  const milieu=(a,b)=>{const k=nom(a,b);if(faits.has(k))return faits.get(k);const A=S.get(K[a]),B=S.get(K[b]);let u=0,v=0,l=0;for(let c=0;c<3;c++){const e=P[b*3+c]-P[a*3+c];u+=e*A[c];v-=e*B[c];l+=(N[a*3+c]+N[b*3+c])**2}const i=p.length/3;l=sqrt(l)||1;for(let c=0;c<3;c++){p.push((P[a*3+c]+P[b*3+c])/2-(u*A[c]+v*B[c])/8);m.push((N[a*3+c]+N[b*3+c])/l);d.push((D[a*3+c]+D[b*3+c])/2)}faits.set(k,i);return i}
  const pris=new Set()
  for(let t=0;t+5<I.length;t+=6){const A=[I[t],I[t+1],I[t+2]],B=[I[t+3],I[t+4],I[t+5]],k=A.findIndex(i=>!B.includes(i)),y=B.find(i=>!A.includes(i));if(k<0||y===undefined||B.filter(i=>A.includes(i)).length!==2)continue
   const x=A[k],a=A[(k+1)%3],b=A[(k+2)%3]
   if(ec(x,a)+ec(y,b)>ec(a,y)+ec(b,x)){if(!long(x,a)||!long(y,b))continue;const g=milieu(x,a),h=milieu(y,b);f.push(x,g,b,g,h,b,g,a,h,a,y,h)}else{if(!long(a,y)||!long(b,x))continue;const g=milieu(a,y),h=milieu(b,x);f.push(x,a,h,a,g,h,g,y,h,y,b,h)}
   pris.add(t).add(t+3)}
  for(let t=0;t<I.length;t+=3)if(!pris.has(t)){const k=[0,1,2].find(j=>faits.has(nom(I[t+j],I[t+(j+1)%3])));if(k===undefined){f.push(I[t],I[t+1],I[t+2]);continue}const a=I[t+k],b=I[t+(k+1)%3],e=I[t+(k+2)%3],g=milieu(a,b);f.push(a,g,e,g,b,e)}
  if(pris.size)r={...q,P:new Float32Array(p),N:new Float32Array(m),D:new Float32Array(d),I:new Uint32Array(f)}
 }
 ronds13.set(q,r);return r
}
function figurine(base,lod=0){
 const cle=base+'~'.repeat(lod);if(figurines.formes.has(cle))return figurines.formes.get(cle)
 const m=/^ecu-(ecu|targe)-(.+)$/.exec(base),L0=figurines.morceaux?.get(m?'ecu-'+m[1]+'~'.repeat(lod):cle),L=L0&&!lod&&m?.[1]==='ecu'?L0.map(arrondirEcu13):L0,coupe=base.startsWith('suit-')&&base.slice(5);if(!L)return lod&&figurines.morceaux?.has(base)?figurine(base,lod-1):null
 const g=assembler(m?[...L,armoiries(m[1],(blasons[m[2]]||blasons.croix).art,lod)]:coupe?[...L,...emprunter(coupe,lod)]:L,base==='suit'?figurines.reste?.[lod]:coupe&&figurine('suit',lod));figurines.formes.set(cle,g);return g
}
function poserFigurines(morceaux){
 figurines.morceaux=morceaux;if(typeof peau9==='object')lireRelief(morceaux.entete.cartes);if(morceaux.has('suit'))figurines.reste=[0,1,2].map(l=>stock('suit',forgeSuit,l))
 remplacer(()=>true);figurines.pret=true;revoirPhotos()
}
function enAttendant(base,lod=0){
 const m=/^(heaume|ecu)-(.+)$/.exec(base),g=m&&cousine[m[1]][m[2]]&&figurine(m[1]+'-'+cousine[m[1]][m[2]],lod);if(!g)return null
 const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.boundingSphere=g.boundingSphere;return q
}
function remplacer(si){
 const neuf=new Map();for(const [cle,vieux] of forged){const base=cle.replace(/~+$/,'');if(!si(base))continue;const g=figurine(base,cle.length-base.length)||enAttendant(base,cle.length-base.length);if(g&&g!==vieux){neuf.set(vieux,g);forged.set(cle,g)}}
 for(const p of tousLesChevaliers())for(const s in p.worn||{}){const w=p.worn[s],g=forged.get(w.key+(p.light?'~'.repeat(+p.light):''));if(g&&w.m.geometry!==g)w.m.geometry=g}
 world.traverse(o=>{if(o.isMesh&&neuf.has(o.geometry))o.geometry=neuf.get(o.geometry)})
}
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
const torsesNus={gladiateur:true},panoplieDe=k=>{const n=/^(?:suit|heaume|ecu)-(.+)$/.exec(k)?.[1];return cousine.heaume[n]?n:undefined}
async function lireTexte(nom){const r=await fetch(nom+'.txt?v=20');if(!r.ok)throw r.status;const brut=atob((await r.text()).trim()),o=new Uint8Array(brut.length);for(let i=0;i<brut.length;i++)o[i]=brut.charCodeAt(i);return lireFigurines(await deplier(o.buffer),()=>new Promise(f=>setTimeout(f,0)))}
function demander(nom){
 if(R.software||!figurines.pret||figurines.attendues.has(nom))return
 figurines.attendues.set(nom,lireTexte('panoplie-'+nom).then(m=>{
  for(const [k,L] of m)figurines.morceaux.set(k,L);figurines.recettes.set(nom,m.entete)
  remplacer(k=>panoplieDe(k)===nom);for(const p of tousLesChevaliers())couper(p);revoirPhotos()
 }).catch(()=>{setTimeout(()=>figurines.attendues.delete(nom),20000)}))
}
function couper(p){
 if(R.software||!p.suit?.isSkinnedMesh||!figurines.pret)return
 for(const s of ['heaume','ecu']){const n=p.look&&panoplieDe(s+'-'+p.look[s]);if(n)demander(n)}
 const c=wares.armure.items[p.look?.armure]?.coupe||'',prete=figurines.recettes.has(c);if(c&&!prete)demander(c)
 const g=prete&&figurine('suit-'+c,+p.light||0)||stock('suit',forgeSuit,p.light);if(p.suit.geometry!==g)p.suit.geometry=g
 p.coupe=prete?c:'';dyeSuit(p,{peau:[p.skinMat.color.getHex(),.05],camp:p.team===red?red:blue});torseVu(p);coiffer(p)
}
const mariages={viking:'cornes',general:'panache',tonnelier:'panache'}
const frontPris9=new Set(['samourai','oni','general','dragon','lion','crane','lune'])
const cimierMarie=(k,h,n)=>h==='general'?stock('cimier-gerbe',()=>forgeCrest('gerbe'),n):figurines.recettes.has(h)&&figurine('cimier-'+k+'-'+h,n)
function coiffer(p){
 const w=p.worn?.cimier,k=w?.key.slice(7);if(k==='flamme'){if(typeof brasier==='object')brasier.poser(p);return}if(k==='eventail'){const c=frontPris9.has(p.look?.heaume)?'-court':'',g=stock(w.key+c,()=>forgeCrest(k+c),p.light);if(w.m.geometry!==g)w.m.geometry=g;return}if(!Object.values(mariages).includes(k))return
 const h=p.look?.heaume,g=mariages[h]===k&&cimierMarie(k,h,+p.light||0)||stock(w.key,()=>forgeCrest(k),p.light);if(w.m.geometry!==g)w.m.geometry=g
}
function torseVu(p){if(p.outfit!=='armure')return;const nu=!!torsesNus[p.coupe]&&p.chair,cede=p.corps&&p.corps.fer?.torse<=0;p.shorts.visible=nu||!!cede;p.shorts.children.forEach((m,i)=>m.visible=!i)}
const tousLesChevaliers=()=>new Set([...fighters,...(typeof crew==='object'?crew:[]),...(typeof mannequin==='object'&&mannequin?[mannequin]:[]),...figurines.nes])
{const trace=drawAccents;let image=0;drawAccents=(p,d)=>{p.accents.image=image;trace(p,d)}
 listeners.push(name=>{if(name!=='draw')return;image++;if(paused&&!roam?.active)return;for(const p of tousLesChevaliers()){const x=p.accents;if(x&&(x.stars.visible||x.swipe.visible)&&(image-(x.image||0)>6||!p.root.visible||p.root.position.y<-20))x.stars.visible=x.swipe.visible=false}})}
function revoirPhotos(){if(typeof photos!=='object')return;for(const [cle,c] of photos){let [k,id]=cle.split(':');if(k==='tenue')id=cle.slice(6);if(['armure','heaume','ecu','cimier','champion','chevalier','tenue'].includes(k)&&!wishes.some(w=>w[2]===c))wishes.push([k,id,c])}}
{
 const fin=()=>fineness>.7?0:fineness>.4?1:2,ou=(cle,vieux)=>{const n=panoplieDe(cle);if(n)demander(n);const g=figurine(cle,fin())||n&&enAttendant(cle,fin());return g?{suitGeometry:()=>g}:vieux()},suit0=forgeSuit,tete0=forgeHead,ecu0=forgeShield,cimier0=forgeCrest
 forgeSuit=()=>figurines.reste?ou('suit',suit0):suit0();forgeHead=k=>ou('heaume-'+k,()=>tete0(k));forgeCrest=k=>ou('cimier-'+k,()=>cimier0(k))
 forgeShield=(k,art)=>ou('ecu-'+k+(art?'-'+(art.clef||Object.keys(blasons).find(n=>blasons[n].art===art)||'croix'):''),()=>ecu0(k,art))
}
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
  const g=m.garde9??={etat,k:1,de:poQ.clone(),q:poQ.clone()};if(g.etat!==etat){g.etat=etat;g.k=0;g.de.copy(g.q)}
  if(g.k<1){g.k=min(1,g.k+d*7);poQ.copy(g.de.clone().slerp(poQ,ease(g.k)))}g.q.copy(poQ)
  m.b.fist.quaternion.copy(poQ)
 }
}
if(!R.software){const bouger=animate;animate=function(p,d){bouger(p,d);if(figurines.pret){if(typeof ajuster==='function')ajuster(p,d);tenir(p,d);if(p.chair)tournerCorps(p)}}}
const peaux=new Map(),membresNus=[['epaule','bras','avant','coude','poing'],['cuisse','mollet','genou','pied']]
const peauDe=c=>{if(!peaux.has(c)){const m=new T.MeshPhongMaterial({color:c,vertexColors:true,specular:0});m.userData.peau=true;m.customProgramCacheKey=()=>'peau';m.onBeforeCompile=s=>teint.eclairer(s);peaux.set(c,m)}return peaux.get(c)}
function chair(nom,lod,gauche){
 const cle='corps-'+nom+(lod?'~':'')+(gauche?'-':'');if(figurines.formes.has(cle))return figurines.formes.get(cle)
 const q=figurines.morceaux?.get('corps-'+nom+(lod?'~':''))?.[0];if(!q)return null
 const P=q.P.slice(),N=q.N.slice(),I=q.P.length/3>65535?q.I.slice():new Uint16Array(q.I);if(gauche){for(let i=0;i<P.length;i+=3){P[i]*=-1;N[i]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(q.D,3));g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();figurines.formes.set(cle,g);return g
}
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
function lireRelief(c){
 if(!c)return;const q=c.torse,[x0,x1,nx]=q.x,[y0,y1,ny]=q.y,lire=(x,y)=>{const u=clamp((x-x0)/(x1-x0))*(nx-1),v=clamp((y-y0)/(y1-y0))*(ny-1),i=min(nx-2,floor(u)),j=min(ny-2,floor(v)),z=(a,b)=>q.z[b*nx+a]/1000;return mix(mix(z(i,j),z(i+1,j),u-i),mix(z(i,j+1),z(i+1,j+1),u-i),v-j)}
 peau9.torse=(x,y)=>{const e=.02;return [x,y,-lire(x,y),-(lire(x+e,y)-lire(x-e,y))/(2*e),-(lire(x,y+e)-lire(x,y-e))/(2*e),-1]}
 for(const k of ['avant','mollet']){const {n,m,r}=c[k],R0=(a,y)=>{const u=((a/tau*n)%n+n)%n,v=clamp(y+.5)*(m-1),i=floor(u),j=min(m-2,floor(v)),z=(p,o)=>r[o*n+p%n]/1000;return mix(mix(z(i,j),z(i+1,j),u-i),mix(z(i,j+1),z(i+1,j+1),u-i),v-j)}
  peau9[k]=f=>(x,Y)=>{const q=R0(x*f,Y);return [q*sin(x),Y,-q*cos(x),sin(x),0,-cos(x)]}}
}
const rien9=new T.BufferGeometry();rien9.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));rien9.setAttribute('normal',new T.BufferAttribute(new Float32Array(9),3))
const osA=V(),osB=V(),osC=V()
function tourner(m,pli){
 osB.set(0,1,0).applyQuaternion(m.quaternion);osC.copy(pli).addScaledVector(osB,-pli.dot(osB));if(osC.lengthSq()<1e-5)osC.set(0,0,-1).addScaledVector(osB,osB.z);osC.normalize().negate();osA.crossVectors(osB,osC);m.quaternion.setFromRotationMatrix(poM.makeBasis(osA,osB,osC))
}
const pliA=V()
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
 const morceau=pieceOf,ecorces=new Map();pieceOf=function(m,list){
  const g=m.geometry;if(!list||!p9Peau(g))return morceau(m,list)
  if(!ecorces.has(g)){const D=g.attributes.dye,X=g.index.array,idx=[];for(let i=0;i<X.length;i+=3)if(Math.round(D.getX(X[i]))!==hue.peau)idx.push(X[i],X[i+1],X[i+2]);const e=new T.BufferGeometry();for(const k in g.attributes)e.setAttribute(k,g.attributes[k]);e.setIndex(idx);ecorces.set(g,e)}
  return morceau({geometry:ecorces.get(g)},list)
 }
}
const p9Peau=g=>{if(g.userData.peau===undefined){const D=g.attributes.dye;g.userData.peau=false;for(let i=0;i<D.count;i++)if(Math.round(D.getX(i))===hue.peau){g.userData.peau=true;break}}return g.userData.peau}
async function chargerFigurines(){
 poserFigurines(await lireTexte('chevalier'));for(const p of tousLesChevaliers()){incarner(p);couper(p)}
}
if(!R.software&&typeof fetch==='function'&&typeof document.createElement==='function')chargerFigurines().catch(()=>{})
//@@ ajustage.js
'use strict'
const ajustage={on:true,formes:new WeakMap(),n:24,charniere:{'':[.092,.362,.88],gladiateur:[.04,.382,.88],viking:[.078,.368,.88],croise:[.098,.372,.89],noir:[.1,.366,.88],samourai:[.068,.378,.87],general:[.048,.384,.87],tonnelier:[.020,.405,.885]}}
{
 const N=ajustage.n,pasA=tau/N,D0=.045,ND=8,NF=2*N
 const rh=(C,sx,cz)=>C[1]/hypot(sx,cz/C[2])
 const traine=d=>1-.4*ease((d-.27)/.16)
 const semer=(G,k,f)=>{const P=G.attributes.position.array,D=G.attributes.dye.array,J=G.attributes.skinIndex,X=G.index.array;for(let i=0;i<X.length;i+=3)if(J.getX(X[i])===k)for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++){const c=o=>(P[X[i]*3+o]*(4-a-b)+P[X[i+1]*3+o]*a+P[X[i+2]*3+o]*b)/4;f(c(0),c(1),c(2),D[X[i]*3+2])}}
 const ranger14=L=>{
  const O=[],B=[],n=L.length/3,couper=I=>{
   const lo=[9,9,9],hi=[-9,-9,-9];for(const i of I)for(let c=0;c<3;c++){lo[c]=min(lo[c],L[i*3+c]);hi[c]=max(hi[c],L[i*3+c])}
   if(I.length>6){let c=0;for(let k=1;k<3;k++)if(hi[k]-lo[k]>hi[c]-lo[c])c=k;I.sort((x,y)=>L[x*3+c]-L[y*3+c]);const m=I.length>>1;couper(I.slice(0,m));couper(I.slice(m));return}
   const q=lo.map((v,c)=>(v+hi[c])/2);let r=0;for(const i of I)r=max(r,hypot(L[i*3]-q[0],L[i*3+1]-q[1],L[i*3+2]-q[2]));B.push(...q,r+1e-5,O.length*3,(O.length+I.length)*3);O.push(...I)}
  if(n)couper(Array.from({length:n},(_,i)=>i));const S=new Float32Array(n*3);O.forEach((i,k)=>{for(let c=0;c<3;c++)S[k*3+c]=L[i*3+c]});S.blocs14=new Float64Array(B);return S}
 const releves=new WeakMap()
 function* relever(G,coupe){
  let F=null
  const peau=(nom,na,nb,spherique)=>{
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
 ajustage.relever=(G,coupe='')=>{if(!G?.attributes?.dye||!G.attributes.skinIndex||ajustage.formes.has(G))return false;etape(G,coupe);return true}
 ajustage.plier=(v,w,A,C)=>{
  if(w<.7){const R0=rh(C,-.97,.243),a=v.x*-.97+v.z*.243-R0,b=v.y-C[0],c=cos(A[N]),s=sin(A[N]),e=a*c-b*s-a;v.x-=.97*e;v.z+=.243*e;v.y=C[0]+b*c+a*s;return v}
  const r=hypot(v.x,v.z)||1e-6,sx=v.x/r,cz=v.z/r,k=(atan2(sx,-cz)/pasA+N)%N,i=Math.floor(k)%N,f=k-Math.floor(k),b=v.y-C[0],R0=rh(C,sx,cz),a=r-R0,q=(A[i]+(A[(i+1)%N]-A[i])*f)*w*clamp(-b/.012)*traine(hypot(a,b)),c=cos(q),s=sin(q),R1=R0+a*c-b*s
  v.set(sx*R1,C[0]+b*c+a*s,cz*R1);return v
 }
 const inv=new T.Matrix4(),M=new T.Matrix4(),L9=new T.Matrix4(),P1=new T.Matrix4(),H=V(),K=V(),A9=V(),B9=V(),Y=V(),U=V(),X=V()
 const cible=new Float32Array(N)
 const arc14=(y,x)=>{const a=x<0?-x:x,b=y<0?-y:y,m=b>a?a/b:b/a,s=m*m;let r=m*(.999866+s*(-.3302995+s*(.180141+s*(-.085133+s*.0208351))));if(b>a)r=1.5707963267948966-r;if(x<0)r=PI-r;return y<0?-r:r}
 const bornes14=F=>{const Q=F.repos,B=new Float32Array(NF*ND),T9=new Float32Array(ND).fill(9);for(let s=0;s<NF;s++)for(let o=0;o<ND;o++){let v=9;for(let i=-1;i<2;i++)for(let j=max(0,o-1);j<=min(ND-1,o+1);j++)v=min(v,Q[(s+i+NF)%NF*ND+j]);B[s*ND+o]=v;T9[o]=min(T9[o],v)}F.pres14=B;F.tour14=T9;return F}
 let pp=null,ll=null,Sc=null,Sg=null,C14=null,hx=0,hy=0,hz=0,ax=0,ay=0,az=0,haut=2,touche=false
 function poser(bas,ouvre,pourVoir=false){
  const l=ll;H.set(hx,hy,hz).add(U.set(0,-bas,0).applyMatrix4(L9));A9.set(ax,ay,az);Y.copy(A9).sub(H);const q=Y.lengthSq();B9.copy(X).addScaledVector(Y,-X.dot(Y)/q).normalize();if(ouvre)B9.applyAxisAngle(U.copy(Y).normalize(),l.f<0?-ouvre:ouvre);K.copy(H).lerp(A9,.5).addScaledVector(B9,sqrt(max(.002,.34**2-q/4)))
  U.copy(K).sub(H);const n=U.length();U.transformDirection(M);if(Math.acos(clamp(-U.y,-1,1))>haut){
   const h=hypot(U.x,U.z);if(h<.05){U.x=0;U.z=-1}else{U.x/=h;U.z/=h}const v=sin(haut);U.set(U.x*v,-cos(haut),U.z*v).applyMatrix4(L9).multiplyScalar(n);K.copy(H).add(U);Y.copy(A9).sub(K);const e=Y.length();if(e<.34)A9.copy(K).addScaledVector(Y,.34/max(e,.05))}
  if(pourVoir){frame3(l.b.thigh,H,K,B9);frame3(l.b.knee,H,A9,B9,.5,true);l.b.knee.position.copy(K);return}
  jamber13(pp,l,H,K,A9,B9);l.knee.position.copy(K);l.foot.position.copy(A9)
 }
 function saillie(S,o,e){
  o.updateMatrix();const m=P1.multiplyMatrices(M,o.matrix).elements,C=C14,bas=C[0],marge=ajustage.marge,devant=ajustage.devant,w=1/m[15],m0=m[0],m1=m[1],m2=m[2],m4=m[4],m5=m[5],m6=m[6],m8=m[8],m9=m[9],m10=m[10],m12=m[12],m13=m[13],m14=m[14]
  const B=S.blocs14,haute=sqrt(m1*m1+m5*m5+m9*m9)*w
  for(let j=0;j<B.length;j+=6){
   const v0=(m1*B[j]+m5*B[j+1]+m9*B[j+2]+m13)*w-bas+marge,r0=B[j+3]*haute+1e-6;if(v0+r0<e||v0-r0>.45)continue
   for(let k=B[j+4],n=B[j+5];k<n;k+=3){
    const x=S[k],y=S[k+1],z=S[k+2];let v=(m1*x+m5*y+m9*z+m13)*w-bas+marge;if(v<e||v>.45)continue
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
  U.copy(K).applyMatrix4(M);const vif=d?min(12,(t.k??=U.clone()).distanceTo(U)/d):0;(t.k??=V()).copy(U);t.vif=vif
  let bas=0,ouvre=0;U.copy(K).sub(H).transformDirection(M);let e=Math.acos(clamp(-U.y,-1,1))>haut?essai(0,0):(nu&&poser(0,0),depasse())
  for(let i=0;i<6&&e>.004&&bas<fond;i++){bas=min(fond,bas+e*1.1);e=essai(bas,0)}
  if(e>.004){const sens=abs(t.ouvre)>.05?(t.ouvre<0?-1:1):sol14(bas,.35)<=sol14(bas,-.35)?1:-1;ouvre=sens*ajustage.ouvre*ease(e/.08)}
  if(d){t.bas=bas>t.bas?min(bas,t.bas+d*(2.2+.8*vif)):bas+(t.bas-bas)*Math.exp(-d*10);t.ouvre+=clamp(ouvre-t.ouvre,-d*(4+1.5*vif),d*(4+1.5*vif))}else{t.bas=bas;t.ouvre=ouvre}
  if(touche||t.bas>.001||abs(t.ouvre)>.01){poser(t.bas,t.ouvre);e=depasse()}
  return e
 }
 Object.assign(ajustage,{haut:1.55,marge:.017,devant:.10,creux:.265,ouvre:1.25,hausse:.13})
 function pousser(L,mat,F){
  const C=F.C,R=F.repos,B=F.pres14,T9=F.tour14,m=mat.elements,w=1/m[15],m0=m[0],m1=m[1],m2=m[2],m4=m[4],m5=m[5],m6=m[6],m8=m[8],m9=m[9],m10=m[10],m12=m[12],m13=m[13],m14=m[14],bas=C[0],ray=C[1],plat=1/(C[2]*C[2]),loin=F.long+.03,l1=loin+1e-6,l2=l1*l1
  const P9=L.blocs14,ample=sqrt(max(m0*m0+m1*m1+m2*m2,m4*m4+m5*m5+m6*m6,m8*m8+m9*m9+m10*m10))*w*1.001
  for(let j=0;j<P9.length;j+=6){
  if(vif14.on){
   const x=P9[j],y=P9[j+1],z=P9[j+2],e=P9[j+3]*ample*1.15,b=(m1*x+m5*y+m9*z+m13)*w-bas;if(b-e>l1||b+e<-l1)continue
   const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w,x2=ux*ux,z2=uz*uz,r=sqrt(x2+z2)
   if(r>.12+e){const a=r*(1-ray/sqrt(x2+z2*plat)),d=sqrt(a*a+b*b);if(d-e>l1)continue
    if(d>e&&!(a<0&&a+e>=0&&b+e>0)){const s=e/d,q=arc14(a,-b)+s*(1+.5708*s*s);if(q<-.2002)continue
     let bas9=9;for(let o=d-e>=.36?ND-1:(d-e)/D0|0,f=d+e>=.36?ND-1:(d+e)/D0|0;o<=f;o++)if(T9[o]<bas9)bas9=T9[o]
     if(q+.034/max(d-e,.05)+1e-4<=bas9)continue}}
  }
  for(let i=P9[j+4],n9=P9[j+5];i<n9;i+=3){
   const x=L[i],y=L[i+1],z=L[i+2],b=(m1*x+m5*y+m9*z+m13)*w-bas;if(b>l1||b<-l1)continue
   const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w
   if(vif14.on){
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
  const pente=ajustage.pente;for(let n=0;n<2;n++)for(let i=0;i<2*N;i++){const g=(i+N-1)%N,o=i%N,j=N-1-o,h=(j+1)%N;cible[o]=max(cible[o],cible[g]-pente);cible[j]=max(cible[j],cible[h]-pente)}
  const A=p.plis9??=new Float32Array(N+1),k=d?1-Math.exp(-d*ajustage.retombe):1,leve=13+3*vite;for(let i=0;i<N;i++){const c=min(cible[i],2.1);A[i]=c>A[i]?d?min(c,A[i]+d*leve):c:A[i]+(c-A[i])*k}
  A[N]=max(A[16],A[17],A[18])
  return A
 }
 Object.assign(ajustage,{pente:.24,retombe:6})
 globalThis.ajuster=(p,d,G=p.suit?.geometry,coupe=p.coupe||'')=>{
  if(!ajustage.on||p.light>1||p.outfit!=='armure'||!G?.attributes?.dye)return
  if((typeof stage==='object'&&stage||roam.active&&p!==a)&&!R.software&&ajustage.relever(G,coupe))return
  const F=ajustage.gabarit(G,coupe);p.body.updateMatrix();inv.copy(p.body.matrix).invert()
  const lie=p.emp9?.actif&&!ajustage.essai9;let reste=0;for(const l of p.legs){if(lie){l.ajuste9=null;continue}l.leg.updateMatrix();M.multiplyMatrices(inv,l.leg.matrix);L9.copy(l.leg.matrix).invert().multiply(p.body.matrix).setPosition(0,0,0);reste=max(reste,ecarter(p,l,F,d))}
  const h=lie?0:p.souleve9||0,g=p.souleve9=min(ajustage.hausse,d?reste>h?min(reste,h+d*.7):reste+(h-reste)*Math.exp(-d*8):reste);if(g>.001){p.body.position.y+=g;p.body.updateMatrix();inv.copy(p.body.matrix).invert()}
  if(p.outfit!=='armure')return
  const A=ajustage.jupe(p,d,F),u=p.cloak.userData.plis?.value;if(u){for(let i=0;i<N;i+=4){const q=u[i>>2];q.x=A[i];q.y=A[i+1];q.z=A[i+2];q.w=A[i+3]}u[6].set(F.C[0],F.C[1],F.C[2],A[N])}
 }
}
//@@ melee.js
'use strict'
const melee={actif:false,cfg:null,quota:1,delai:.6,large:1,p1:null,p2:null,tiers:false,vol:false,dedans:false,volDe:null,vrai:null,choisi:null,envie:null,enviA:0,tourne:0,vy:0,yaw0:0,prochain:0,donne:0,bal:0,secours:0,partage:-9,compte:[0,0],attaquants:0,alertes:0}
const rival0=b,OFFENSE9=new Set(['hit','kick','rush','grip','plonge'])
{
 const M=melee,reserve={[blue]:[],[red]:[]},alea=(m,n)=>m+(n-m)*Math.random(),dom=typeof document.createElement==='function'&&!!document.body
 const LIENS=new Set(['hold','held','lutte','croise']),enPrise=p=>LIENS.has(p.k)||!!p.sous||!!p.monte
 M.enPrise=enPrise
 const avec=M.avec=(p,q,f)=>{
  const P=M.p1,Q=M.p2,T9=M.tiers,B=b,S=skill,G=manner,W=wire;if(W?.equipe)wire=equipe33.fil(p,q);M.p1=p;M.p2=q;M.tiers=p!==a&&q!==a;b=p===a?(q===a?B:q):p;skill=b.force9??S;manner=b.maniere9===undefined?G:b.maniere9
  try{return f()}finally{wire=W;M.p1=P;M.p2=Q;M.tiers=T9;if(P){b=B;skill=S;manner=G}else{b=M.vrai;reglage(b)}}
 }
 const deux=other
 other=p=>{
  if(!M.actif)return deux(p);if(p===M.p1)return M.p2;if(p===M.p2)return M.p1
  if(M.vol)return M.dedans?M.volDe:(M.volDe=p,victimeDe(p))
  return p.cible||deux(p)
 }
 const presents=()=>fighters,vivant=p=>!p.hors,ennemi=(p,q)=>q!==p&&(M.cfg.solo||p.camp!==q.camp)
 M.alerter=p=>alerter(p);M.ennemis=p=>fighters.filter(q=>ennemi(p,q)&&vivant(q))
 M.debout=c=>{let n=0;for(const p of fighters)if(p.camp===c&&vivant(p))n++;return n}
 function victimeDe(p){
  let o=null,best=null,D=1e9;for(const x of barrels)if(x.state==='air'&&x.owner===p&&!x.spent){o=x;break}
  if(!o)return p.cible||deux(p);for(const q of fighters)if(ennemi(p,q)&&vivant(q)){const d=dist(o,q);if(d<D){D=d;best=q}}
  return best||p.cible||deux(p)
 }
 const cibler=M.cibler=q=>{
  if(!q)return;const vieux=M.vrai;M.vrai=a.cible=q;if(!M.p1){b=q;reglage(q)}if(q===vieux)return
  vieux?.gaze?.(0xffc048);q.lastMeter=-1;q.lastTenue='';mirePing=1;M.tourne=t;signal('cible',{p:q})
 }
 const reglage=q=>{if(!M.actif)return;skill=q.force9??skill;manner=q.maniere9===undefined?null:q.maniere9}
 const lier=(p,q)=>{p.lien9=q;q.lien9=p;p.cible=q;q.cible=p;if(p===a)cibler(q);else if(q===a)cibler(p)},delier=p=>{const q=p.lien9;p.lien9=null;if(q?.lien9===p)q.lien9=null}
 function renfort(team,i){
  const L=reserve[team];if(L[i])return L[i]
  const p=fighter(team,1);Object.assign(p,{x:0,z:0,h:0,k:'',u:0,d:.5,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,loot:null,carry:null,second:false,air:null,look:null,armed:true,act:0,hp:maxHP,tenue:1,extra:true})
  p.accents.lamp.visible=false;p.accents.stars.visible=p.accents.swipe.visible=false
  const fl=p.cape.flush;let tour9=0;p.cape.flush=tout=>{if(!tout&&p.fin9>1&&++tour9%2)return;fl(tout)}
  L[i]=p;cacher(p);return p
 }
 M.renfort=renfort
 function cacher(p){p.root.visible=p.shadow.visible=false;p.accents.stars.visible=p.accents.swipe.visible=p.accents.signal.visible=false}
 const montrer=p=>{p.root.visible=p.shadow.visible=true}
 M.affiner=(p,n)=>{
  if(R.software||!p.extra||p.fin9===n)return;p.fin9=n;p.light=n
  const forme=k=>{const c=k+'~'.repeat(n);return typeof figurine==='function'&&figurines.pret&&figurine(k,n)||forged.get(c)}
  for(const s in p.worn||{}){const g=forme(p.worn[s].key);if(g)p.worn[s].m.geometry=g}
  for(const k in p.weapons){const g=forged.get('arme'+k+'~'.repeat(n));if(g)p.weapons[k].children[0].geometry=g}
  if(typeof couper==='function')couper(p)
  for(const s in p.worn||{})p.worn[s].m.castShadow=n<2&&s!=='cimier';for(const k in p.weapons)p.weapons[k].children[0].castShadow=!n;for(const m of p.cape.children)m.castShadow=n<2
 }
 {const anime=animate;animate=(p,d)=>{if(!p.extra)return anime(p,d);const L=p.light;p.light=0;try{anime(p,d)}finally{p.light=L}}}
 if(!R.software&&typeof later==='function'){const naitre=()=>{const q=[[blue,0],[red,0],[red,1],[blue,1]].find(([c,i])=>!reserve[c][i]);if(!q)return;if((paused||ended)&&!stage&&coulisses.pret&&figurines.pret&&!roam?.active&&!(typeof aisance==='object'&&aisance.calme?.())){renfort(...q);later(naitre,420)}else later(naitre,900)};later(naitre,6000)}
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
 M.poser=(p,x,z,h)=>{Object.assign(p,{x,z,h,prevX:x,prevZ:z,floor:level(x,z)});p.root.position.set(x,p.floor,z);p.root.rotation.y=h;for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();p.fige9=null;p.road=null}
 fight.place=()=>{
  if(!M.actif)return;if(M.cfg.placer){M.cfg.placer();return}const S=fighters.filter(p=>p!==a&&p.camp===0),E=fighters.filter(p=>p.camp!==0),n=E.length,pont=layout==='pont',vers=(p,x,z)=>M.poser(p,x,z,atan2(x,z))
  if(M.cfg.solo){fighters.forEach((p,i)=>{const w=-.96+i*tau/fighters.length,r=pont?4.6:3.9;pont?vers(p,[-4.6,4.6,-1.6,1.6][i],i<2?0:i*1.1-2.7):vers(p,r*sin(w),r*cos(w))});return}
  if(pont){vers(a,-2.4,.3);S.forEach((p,i)=>vers(p,-4.5-1.2*i,i?-.9:.9));E.forEach((p,i)=>vers(p,2.3+1.7*i,[-.3,.9,-.9][i]));return}
  const ux=-.888,uz=.46,px=.46,pz=.888,D=S.length?3.1:2.6,pose=(p,s,c,r)=>vers(p,ux*s*(D+r)+px*c,uz*s*(D+r)+pz*c)
  pose(a,1,0,0);S.forEach((p,i)=>pose(p,1,(i?-1:1)*1.95,.75));E.forEach((p,i)=>pose(p,-1,n===2?(i?-1.35:1.35):n===3?[0,2.15,-2.15][i]:0,i?.55:0))
 }
 const lourd=p=>p.k==='evade'?.15:p.k==='rush'||p.k==='hit'?3:p.guarding?2.6:hypot(p.x,p.z)>radius-.02?5:p.k==='fall'?6:p===a?1.5:1
 function corps(){
  if(typeof glissades9==='function')glissades9()
  for(const p of fighters)if(!(p.hors&&p.pose9))terrain(p)
  if(typeof fatal==='object'&&fatal.S)return
  const n=fighters.length
  for(let k=0;k<4;k++){
   let bouge=false
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const p=fighters[i],q=fighters[j];if(p.absent||q.absent||p.air||q.air||p.lien9===q&&enPrise(p)||p.sous===q||q.sous===p)continue
    const L=dist(p,q);if(L>1.7||abs(p.floor-q.floor)>1.21)continue
    const veille=ennemi(p,q)&&(p.cible===q||q.cible===p),aTerre=p.k==='fall'||q.k==='fall',mort=p.hors||q.hors,need=mort?.8:aTerre?(veille?1.39:1.15):veille?1.66:1.3,over=min(need-L,need-L>.3?ecart14():9);if(over<.0001)continue
    if(p.fil33&&q.fil33)continue
    const P=p.fil33?1e6:q.fil33?1e-6:mort?(p.hors?9:.1):lourd(p),Q=q.fil33?1e6:p.fil33?1e-6:mort?(q.hors?9:.1):lourd(q),r=P/(P+Q),h=L>.001?angle(p,q):i*1.7+j;move(p,h,-over*(1-r));move(q,h,over*r);bouge=true
    if(p.hors)bound(p,radius-.3);else terrain(p);if(q.hors)bound(q,radius-.3);else terrain(q)
   }
   if(!bouge)break
  }
 }
 function attribuer(force){
  if(!force&&t-M.partage<.35)return;M.partage=t
  for(const p of fighters){
   if(p===a||p.hors||p.fil33||enPrise(p)||p.k&&p.k!=='fall'&&p.cible&&vivant(p.cible))continue
   let best=null,C=1e9;const ami=p.camp===0&&!M.cfg.solo
   for(const q of fighters)if(ennemi(p,q)&&vivant(q)){
    let c=dist(p,q)+2.4*abs(p.floor-q.floor);for(const o of fighters)if(o!==p&&o!==q&&vivant(o)&&o.cible===q)c+=o===a?(ami?3.4:0):M.cfg.solo?2.6:3.6
    if(q===p.cible)c-=2.4;if(q===p.vexe&&t-p.vexeA<4)c-=3;if(q===a)c-=M.cfg.solo?0:1.4;if(q.k==='fall')c+=q.sol?4:1;if(enPrise(q)&&q.lien9!==p)c+=3
    if(ami&&(a.k==='fall'||enPrise(a))&&q.cible===a)c-=4.5
    if(c<C){C=c;best=q}
   }
   if(best&&best!==p.cible){p.cible=best;p.assaut=0;p.road=null;p.repli=null;if(ami)M.dire?.(p,best)}
  }
 }
 M.attribuer=attribuer
 const assaille=(p,q)=>p!==a&&!p.fil33&&p.cible===q&&vivant(p)
 function tours(){
  for(const q of fighters){
   if(!vivant(q))continue;let n=0,actifs=0,seul=null;for(const p of fighters)if(assaille(p,q)){n++;seul=p}
   if(!n)continue;const place=q===a?M.quota:2
   if(n===1){if(!(seul.assaut>t+5))seul.assaut=1e9;if(q===a)M.attaquants=1;continue}
   for(const p of fighters)if(assaille(p,q)&&p.assaut){
    if(p.assaut===1e9)p.assaut=t+1.2
    const occupe=OFFENSE9.has(p.k)&&!p.done;if(p.assaut<t+.3&&t-p.dernier9<9&&!p.k&&!p.repli&&(abs(p.floor-q.floor)>.7||dist(p,q)>3.6))p.assaut=t+.7
    if(!occupe&&(p.assaut<t||p.k==='fall'||p.k==='hurt'||p.sous||p.repli||(p.coups9||0)-p.tourN>=p.tourMax)){p.assaut=0;p.souffle9=t+alea(.7,1.5)}else actifs++
   }
   if(q===a)M.attaquants=actifs
   if(actifs>=place||t<M.prochain||q.k==='fall'||enPrise(q)||closing>0)continue
   let best=null,C=1e9;for(const p of fighters)if(assaille(p,q)&&!p.assaut&&!p.k&&!p.sol){let c=dist(p,q)+(p.souffle9>t?3:0)+(q===a&&dehors(p)?2.6:0)+(p.weapon==='hands'?3:0)-.5*min(6,t-(p.dernier9??-9));if(c<C){C=c;best=p}}
   if(best){best.assaut=t+alea(2.4,3.9);best.tourN=best.coups9||0;best.tourMax=2+Math.floor(3*Math.random());best.dernier9=t;best.wait=clamp(best.wait,.1,.32);if(q===a)M.prochain=t+.55}
  }
 }
 const portee=(p,k)=>k==='hit'?.394*weaponStats[p.weapon].duration:k==='rush'?rushStart*moveTimes.rush+.1:k==='kick'?.24:.17
 const reste=p=>p.done?9:p.k==='hit'?((p.geste?gestes[p.geste].at[0]:.394)-p.u)*p.d:p.k==='rush'?(rushStart+.08-p.u)*p.d:p.k==='kick'?(.365-p.u)*p.d:p.k==='grip'?(.5-p.u)*p.d:9
 function permis(p,k){
  const q=other(p);if(enPrise(q)&&q.lien9!==p)return false;if(q!==a)return p.assaut>0
  if(!(p.assaut>t))return false
  const c=portee(p,k);for(const o of fighters)if(o!==p&&o!==a&&o.cible===a&&OFFENSE9.has(o.k)&&abs(reste(o)-c)<.36)return false
  if(dehors(p)){if(!(t-p.alerte<2.2)){p.alerte=t;M.alertes++;p.wait=M.delai;alerter(p);return false}if(t-p.alerte<M.delai)return false}
  return true
 }
 {const agit=act;act=(p,k,...r)=>{if(!M.actif||p===a||p.fil33||!OFFENSE9.has(k))return agit(p,k,...r);if(!permis(p,k)){p.wait=max(p.wait,.07);return}const n=p.act;agit(p,k,...r);if(p.act!==n)p.coups9=(p.coups9||0)+1}}
 const ailes=[.62,.8,1.1,1.5,1.8]
 function ronde(p,q,L,h,d){
  const w=p.pas??={v:0,h:0};if(p.guarding){w.v=0;w.h=h;return true}
  p.wait=max(p.wait,.22);p.jambes=min(recul.reserve,(p.jambes||0)+d*.3);p.haleine=max(0,(p.haleine||0)-d)
  const loin=p.loin9??=alea(3.3,4.1),R0=loin+(enPrise(q)||q.k==='fall'?.5:0)+(p.weapon==='spear'?.3:0);if(L>R0+1.5||abs(p.floor-q.floor)>.7)return false
  const face=q===a?yaw+PI:p.coin??h,large=ailes[M.cfg.cran??1];if(q===a){let g=0;for(const o of fighters)if(o!==p&&vivant(o)&&o.cible===a){const e=angleDiff(angle(o,a),face);g+=e<0?-1:1}const e=angleDiff(h,face);p.cote9=abs(e)>.25?Math.sign(e):g>0?-1:1;p.vise9=face+p.cote9*large}else p.vise9=p.coin??=h
  const e=angleDiff(p.vise9,h),ts=clamp(e*1.7,-1,1),rs=clamp((R0-L)*1.3,-1,1);let X=cos(h)*ts*1.75+sin(h)*rs*1.7,Z=-sin(h)*ts*1.75+cos(h)*rs*1.7
  if(abs(e)<.16&&abs(R0-L)<.35){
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
  if(p.weapon==='hands'&&p.gear&&q.k!=='fall'&&fight.quest?.(p,q))return false
  if(q.k==='fall'||p.carry)return pas0(p,q,L,h,d)
  if(enPrise(q)&&q.lien9!==p||!(p.assaut>t))if(ronde(p,q,L,h,d))return true
  return pas0(p,q,L,h,d)
 }}
 {const s0=fight.step;fight.step=(p,u,d)=>M.actif&&p.held&&p!==a?dist(p,other(p))>1.9?1.1:0:s0(p,u,d)}
 function devant(){
  if(!OFFENSE9.has(a.k)||a.done||enPrise(a))return b
  const P=(a.k==='rush'?2.5:a.k==='hit'?a.geste?fight.reach(a):weaponStats[a.weapon].reach:2.2)+.3,cote=q=>cos(angle(a,q)-a.dir);if(vivant(b)&&dist(a,b)<P&&cote(b)>.45||a.k==='grip'&&b.k==='fall')return b
  let best=null,D=P;for(const q of fighters)if(ennemi(a,q)&&vivant(q)&&q.k!=='fall'&&abs(q.floor-a.floor)<.85){const L=dist(a,q);if(L<D&&cote(q)>.6){D=L;best=q}}
  return best||b
 }
 function balayer(avant){
  if(avant||!a.done||a.k!=='hit'||!a.geste||M.bal===a.act||!(a.geste==='fauche'||a.geste==='revers'||a.geste==='appuye'&&a.weapon==='axe'))return
  M.bal=a.act;const arc=a.geste==='appuye'?-1.1:gestes[a.geste].arc-.1
  for(const q of fighters)if(q!==M.touche&&ennemi(a,q)&&vivant(q)&&q.k!=='fall'&&!evading(q)&&!(enPrise(q))&&abs(q.floor-a.floor)<.85&&dist(a,q)<fight.reach(a)+.12&&cos(angle(a,q)-a.dir)>arc)avec(a,q,()=>impact(q,angle(a,q),weaponStats[a.weapon].force*.8,false,'hit'))
 }
 M.arreter=f=>{const paire=(p,q)=>avec(p,q,()=>{const L=p.light;p.light=0;try{f(p,q)}finally{p.light=L}});paire(a,M.touche||b);for(const p of fighters)if(p!==a&&!p.hors&&(p===b||p.cible===a))paire(p,other(p))}
 function pas(d){
  M.yaw0=yaw;for(const p of fighters){const s=p.sous;if(s&&(s.k!=='lutte'||!s.monte)){s.monte=null;p.sous=null}}
  for(const p of fighters)if(p.lien9&&!enPrise(p)&&!enPrise(p.lien9))delier(p)
  attribuer();tours();viser(d);if(!(b.assaut>t)){b.guet=max(b.guet||0,t+.3);if(b.air&&!b.air.but)b.air.choix=true}
  if(!(a.hors&&a.pose9>1.6)){const q=M.touche=devant(),fait=a.done;avec(a,q,()=>tick(a,q,d));if((a.k==='hold'||a.monte)&&M.vrai!==q)cibler(q);balayer(fait);if(a.hors&&M.cfg.reseau&&a.k==='fall'){a.u=min(a.u,.58);if(a.u>=.57&&!a.air)a.pose9=(a.pose9||0)+d}}
  for(const p of fighters){
   if(p===a)continue
   if(p.hors){if(p.pose9>1.6)continue;if(p.k==='fall'&&p.u>=.57&&!p.air)p.pose9=(p.pose9||0)+d}
   const q=other(p),hs=hitStop;avec(p,q,()=>tick(p,q,d));if(p!==a&&q!==a)hitStop=hs;if(p.hors&&p.k==='fall')p.u=min(p.u,.58)
  }
  corps()
 }
 {const anime=animate;animate=(p,d)=>{if(M.actif&&p.hors&&p.pose9>1.6)return;anime(p,d)}}
 {const frappe=impact;impact=(p,...r)=>{
  if(!M.actif)return frappe(p,...r)
  if(p.hors)return false
  if(M.vol){const q=M.volDe;M.dedans=true;try{if(q&&!ennemi(q,p)||enPrise(p))return false;return avec(q||other(p),p,()=>frappe(p,...r))}finally{M.dedans=false}}
  const q=M.p2?(p===M.p2?M.p1:M.p2):p===b?a:other(p);if(q&&q!==p&&!ennemi(q,p))return false
  if(enPrise(p)&&p.lien9&&p.lien9!==q)return false
  if(p!==a&&q&&q!==p.cible){p.vexe=q;p.vexeA=t}
  return M.p2?frappe(p,...r):avec(q,p,()=>frappe(p,...r))
 }}
 {const vole=barrelTick;barrelTick=d=>{if(!M.actif)return vole(d);M.vol=true;M.dedans=false;try{vole(d)}finally{M.vol=false}}}
 {const lache=releaseHold;releaseHold=p=>{if(!M.actif||!p.lien9||M.p2===p.lien9&&M.p1===p)return lache(p);const q=p.lien9;avec(p,q,()=>lache(p));delier(p)}}
 {const jette=shove;shove=p=>{if(!M.actif||!p.lien9)return jette(p);const q=p.lien9;avec(p,q,()=>jette(p))}}
 const aDeux=f=>{const L=fighters.slice();fighters.length=0;fighters.push(a,b);try{return f()}finally{fighters.length=0;fighters.push(...L)}}
 {const c0=fight.croise;fight.croise=(p,q)=>{if(!M.actif||!c0)return c0?.(p,q);if(M.tiers)return false;const o=p===a?q:p,r=aDeux(()=>c0(p,q));if(r)lier(a,o);return r}}
 if(typeof decroiser==='function'){const d0=decroiser;decroiser=g=>M.actif?aDeux(()=>avec(a,b,()=>d0(g))):d0(g)}
 {const s0=slam;slam=p=>{if(!M.actif)return s0(p);const o=underHammer(p);let q=p===a?b:other(p),D=hypot(q.x-o.x,q.z-o.z);for(const e of fighters)if(ennemi(p,e)&&vivant(e)){const L=hypot(e.x-o.x,e.z-o.z);if(L<D){D=L;q=e}}avec(p,q,()=>s0(p));const w=waves.at(-1);if(w){w.vus=w.hit?[q]:[];w.hit=true}}}
 {const w0=waveStep;waveStep=d=>{w0(d);if(!M.actif)return
  for(const w of waves)if(w.vus)for(const q of fighters)if(ennemi(w.p,q)&&vivant(q)&&!w.vus.includes(q)){const L=hypot(q.x-w.x,q.z-w.z);if(!(w.r>=L-.35&&L<=w.far))continue;w.vus.push(q)
   if(!evading(q)&&!q.air&&q.k!=='fall'&&!enPrise(q)&&abs(q.floor-w.floor)<.45&&!closing)avec(w.p,q,()=>{w.p.wave=Math.round(3+4*w.charge);q.daze=.5+.35*w.charge;if(impact(q,atan2(w.x-q.x,w.z-q.z),4.6,false,'onde')){q.sonne=t+.9+.5*w.charge;q.balance=min(q.balance,3)}else q.daze=0})}}}
 {const dit=say;say=(s,d)=>{if(!M.tiers)dit(s,d)}}
 {const j0=jolt,s0=suspend,c0=cheer;jolt=(h,p)=>{if(!M.tiers)j0(h,p)};suspend=(s,r)=>{if(!M.tiers)s0(s,r)};cheer=i=>c0(M.tiers?i*.4:i)}
 M.reste=()=>{const C=new Set();for(const p of fighters)if(vivant(p))C.add(M.cfg.solo?p:p.camp);return C.size>1}
 fight.hors=p=>{
  if(!M.actif)return false
  if(p===a){
   if(M.secours>0&&M.debout(0)>1){M.secours--;a.souffles=1;const r=fight.rise(a);if(r){a.reserve=max(a.reserve,1);signal('secours',{p:a})}return r}
   p.hors=true;if(M.cfg.reseau){p.pose9=0;p.assaut=0;p.sol=null;drop(p);signal('vaincu',{p,par:other(p)});for(const q of fighters)if(q.cible===p)q.cible=null;attribuer(true);return M.reste()}
   const q=meilleur();if(q)cibler(q);return false
  }
  p.hors=true;p.pose9=0;p.assaut=0;p.sol=null;drop(p);if(enPrise(p)&&p.lien9)releaseHold(p);signal('vaincu',{p,par:other(p)})
  for(const q of fighters)if(q!==a&&q.cible===p)q.cible=null;attribuer(true)
  if(M.cfg.reseau)return M.reste();const reste=M.cfg.solo?M.ennemis(a).length>0:M.debout(0)>0&&fighters.some(q=>q.camp===1&&vivant(q));return reste||!!M.cfg.suite?.(p)
 }
 M.absent=p=>{Object.assign(p,{hors:true,pose9:9,absent:true,x:60,z:60,floor:0,k:'',u:0,cible:null,assaut:0,hp:0});cacher(p);p.root.position.set(60,0,60)}
 M.entrer=(p,fiche,x,z)=>{
  p.fiche9=fiche;Object.assign(p,{absent:false,hors:false,pose9:0,k:'',u:0,d:.5,air:null,sol:null,tapis:0,lien9:null,sous:null,monte:null,cible:null,repli:null,rompt:0,carry:null,loot:null,balance:0,force:0,alt:0,wobble:0,wobbleSpeed:0,tenue:1,rest:0,guarding:false,guardUntil:0,block:0,wait:1.1,attacks:0,assaut:0,tourN:0,rushReady:0,nextThrow:t+4,grace:t+.8,alerte:-9,souffle9:0,dernier9:-9,vexe:null,coin:null,jambes:recul.reserve,held:0,charge:0,geste:null,quest9:null,pas:{v:0,h:0}})
  if(!R.software&&p.root.visible&&p.x<50)burst(p,0,'dust');montrer(p);mend(p);M.equiper(p);p.hp=fiche.vie||maxHP;M.poser(p,x,z,atan2(x-a.x,z-a.z));burst(p,p.h,'dust');foley(500,120,.3,.2);M.partage=-9
 }
 {const compte=fight.tally;fight.tally=p=>{if(!M.actif)return compte?.(p)??p.hp;const moi=!a.hors&&!M.ennemis(a).length;if(moi)return p===a?1:0;if(a.hors)return p===a?0:1
  const S=c=>fighters.reduce((s,q)=>s+((M.cfg.solo?q===a:q.camp===0)===c&&vivant(q)?q.souffles*100+q.hp:0),0),n=c=>fighters.filter(q=>(M.cfg.solo?q===a:q.camp===0)===c&&vivant(q)).length;return p===a?S(true)/max(1,n(true)):S(false)/max(1,n(false))}}
 const menace=q=>dist(a,q)+.75*abs(angleDiff(angle(a,q),yaw))+(q.assaut>t&&q.cible===a?-1.5:0)+(q.cible===a?-.8:.9)+(q.k==='fall'?2.4:0)+(q===b?-1.7:0)+(enPrise(q)&&q.lien9!==a?2:0)+(q===M.choisi?-6:0)
 function viser(d){
  if(b.lien9===a||a.lien9||closing>0||a.hors&&M.cfg.reseau)return
  if(b.hors||!vivant(b)||!ennemi(a,b)){M.envie??=t;if(t-M.enviT>.55||!M.enviT){if(!M.enviT){M.enviT=t;return}const q=meilleur();M.enviT=0;if(q){M.choisi=null;cibler(q)}}return}
  M.enviT=0;if(M.choisi&&(M.choisi.hors||dist(a,M.choisi)>11))M.choisi=null
  if(a.k&&a.k!=='hurt'&&a.k!=='fall'||b.k==='fall'&&dist(a,b)<3.3&&!b.sol)return
  const q=meilleur();if(!q||q===b){M.envie=null;return}
  if(M.envie!==q){M.envie=q;M.enviA=t}else if(t-M.enviA>.3){M.envie=null;cibler(q)}
 }
 const meilleur=()=>{let best=null,C=1e9;for(const q of fighters)if(ennemi(a,q)&&vivant(q)){const c=menace(q);if(c<C){C=c;best=q}}return best}
 M.suivant=()=>{
  const L=M.ennemis(a).filter(q=>q!==b);if(!L.length||a.lien9)return false
  const o=q=>{const e=angleDiff(angle(a,q),yaw);return ((angleDiff(angle(a,b),yaw)-e)%tau+tau)%tau};const q=L.sort((x,y)=>o(x)-o(y))[0];M.choisi=q;cibler(q);tone(880,1320,.08,'sine',.06);return true
 }
 {const l0=fight.lock;fight.lock=()=>{if(M.actif&&!roam.active&&!ended){if(!fight.locked)setMire(true);else M.suivant();return}l0()}}
 M.designer=(dx,dy)=>{
  const w=atan2(-dx,-dy);let best=null,C=.9;for(const q of M.ennemis(a)){if(q===b)continue;const e=abs(angleDiff(angleDiff(angle(b.hors?a:b,q),yaw),w)),f=abs(angleDiff(angleDiff(angle(a,q),yaw),w)),c=min(e,f)+.03*dist(a,q);if(c<C){C=c;best=q}}
  if(best&&!a.lien9){M.choisi=best;cibler(best);tone(880,1320,.08,'sine',.06);return true}return false
 }
 {const pris=new Map()
  document.addEventListener('pointerdown',e=>{if(M.actif&&!paused&&!e.target?.closest?.('button,header,dialog,.sheet,#pad'))pris.set(e.pointerId,[e.clientX,e.clientY,globalThis.performance?.now?.()??0])},{capture:true,passive:true})
  document.addEventListener('pointerup',e=>{const o=pris.get(e.pointerId);if(!o)return;pris.delete(e.pointerId);if(!M.actif||paused||(performance.now()-o[2])>300)return
   const dx=e.clientX-o[0],dy=e.clientY-o[1],L=hypot(dx,dy);if(L>38)M.designer(dx,dy);else if(L<12&&dom){let best=null,D=70;for(const q of M.ennemis(a)){const s=M.ecran(q,1.1);if(s.z<1){const l=hypot(s.x-e.clientX,s.y-e.clientY);if(l<D){D=l;best=q}}}if(best&&best!==b&&!a.lien9){M.choisi=best;cibler(best);tone(880,1320,.08,'sine',.06)}}},{capture:true,passive:true})
  document.addEventListener('pointercancel',e=>pris.delete(e.pointerId),{capture:true,passive:true})}
 const orienter=()=>{
  if(!M.actif||a.k||a.lien9||a.carry)return;const o=controls();if(o.strength<.55)return
  const e0=dist(a,b)<4.4&&!b.hors?abs(angleDiff(angle(a,b),o.dir)):9;if(e0<.62)return
  let best=null,C=.55;for(const q of fighters)if(ennemi(a,q)&&vivant(q)&&q!==b&&q.k!=='fall'&&dist(a,q)<4.2){const e=abs(angleDiff(angle(a,q),o.dir));if(e<C){C=e;best=q}}
  if(best){M.choisi=null;cibler(best)}
 }
 {const f0=queueAction;queueAction=k=>{if(M.actif&&['hit','kick','rush','grip'].includes(k)&&!roam.active)orienter();f0(k)};const c0=fight.call;fight.call=(k,s)=>{orienter();c0(k,s)}}
 const oeil={x:0,z:0,s:0,c:1,tan:1}
 function situer(){
  const w=1-ease((dist(a,b)-7.35)/3.17),k=.5*w,back=zoom*(fight.pres||1)*cos(pitch);oeil.s=sin(yaw);oeil.c=cos(yaw);oeil.x=a.x+(b.x-a.x)*k+oeil.s*back;oeil.z=a.z+(b.z-a.z)*k+oeil.c*back;oeil.tan=.4557*max(.3,camera.aspect||1.4)
 }
 const dehors=M.dehors=p=>{const X=p.x-oeil.x,Z=p.z-oeil.z,z=-(X*oeil.s+Z*oeil.c),x=X*oeil.c-Z*oeil.s;return z<.6||abs(x)>z*oeil.tan*.97}
 function recadrer(d){
  let besoin=0;const s=sin(yaw),c=cos(yaw),w=1-ease((dist(a,b)-7.35)/3.17),fx=a.x+(b.x-a.x)*.5*w,fz=a.z+(b.z-a.z)*.5*w,T9=.4557*max(.3,camera.aspect||1.4)
  for(const q of fighters)if(q!==a&&vivant(q)&&dist(a,q)<8.5){const X=q.x-fx,Z=q.z-fz,x=abs(X*c-Z*s)+.75,z=-(X*s+Z*c);besoin=max(besoin,x/T9-z)}
  const but=a.monte||a.sous?1:min(clamp(besoin/(zoom*cos(pitch)),fighters.length>3?1.12:1,1.5),max(1.04,1.5-.11*max(0,hypot(oeil.x,oeil.z)-radius)));M.large=mix(M.large,but,min(1,d*(but>M.large?1.9:.9)))
 }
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
   recadrer(e.d);if(!roam.active&&!fingers.size&&fight.locked){
    const v=clamp(angleDiff(yaw,M.yaw0)/max(e.d,1e-4),-3.4,3.4);M.vy=mix(M.vy,v,1-Math.exp(-e.d*(t-M.tourne<1?5:11)));yaw=M.yaw0+M.vy*e.d
    const n=fighters.length-1-fighters.filter(p=>p.hors).length,but=n<2?.3:n<3?.43:.52;if(M.pente===undefined)M.pente=pitch;if(abs(pitch-M.pente)<.004||pitch<.26)M.pente=pitch=mix(pitch,but,min(1,e.d*1.5))}else{M.vy=0;if(fingers.size)M.pente=9}
   for(const p of fighters)if(!p.absent&&!p.air)bound(p,radius)
   fight.pres=M.large;situer()
   const F9=typeof fatal==='object'?fatal:null,S9=F9?.S;for(const p of fighters)if(p.extra)M.affiner(p,p===b||p===S9?.p||p===S9?.q||F9?.melee?.soignes.has(p)?0:dist(p,a)<6.5&&!p.hors?1:2)
  }
 })
 M.equiper=p=>{
  const c=p.fiche9;p.force9=c.force;p.maniere9=c.maniere||null;p.nom9=c.nom;p.souffles=p.reserve=c.souffles??0
  if(c.look)dress(p,{...starter,...c.look});else undress(p);equip(p,p.gear?c.arme||'sword':'hands');p.cape.reset?.();if(typeof donnerVisage==='function')donnerVisage(p,visageDe(c.nom,c.visage))
  if(p.extra){p.fin9=undefined;M.affiner(p,1)}
 }
 let eclat9=null;if(!R.software&&typeof softDot==='function'){eclat9=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff3c4,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));eclat9.visible=false;eclat9.renderOrder=5;world.add(eclat9)}
 listeners.push(name=>{if(name!=='tick'||!eclat9)return;let p=null;if(M.actif)for(const q of fighters)if(q!==a&&q!==b&&q.cible===a&&q.k==='hit'&&q.sword.visible&&(q.geste==='plongeant'&&q.u>.3&&q.u<.46||q.geste==='appuye'&&q.u>.24&&(q.held||q.u<.36)))p=q
  eclat9.visible=!!p;if(p){p.sword.localToWorld(eclat9.position.set(0,0,-({spear:2,hammer:1,axe:1.1}[p.weapon]||1.3)));eclat9.scale.setScalar(max(.01,p.held?.3+.5*p.charge+.05*sin(t*40):.55*sin(PI*clamp((p.u-.3)/.16))));eclat9.material.color.setHex(p.held&&p.charge>=1?0xffb23c:0xfff3c4)}})
 const projete=V();M.ecran=(p,h=2.35)=>{projete.set(p.x,p.floor+h,p.z).project(camera);return {x:(projete.x+1)*innerWidth/2,y:(1-projete.y)*innerHeight/2,z:projete.z}}
 let boite=null,compte=null,fleches=[];const fiches=new Map()
 function etiqueter(){
  if(!boite){boite=make('div');boite.id='melee9';boite.setAttribute('aria-hidden','true');for(let i=0;i<3;i++){const f=make('i','fleche9');f.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 3l14 25q-14-7-28 0z"/></svg>';boite.append(f);fleches.push({o:f,p:null,fin:0})}compte=make('div');compte.id='debout9';$('#board').append?.(compte);document.body.append(boite)}
  boite.hidden=compte.hidden=!M.actif;document.body.classList.toggle('melee',M.actif);for(const [p,f] of fiches)f.o.hidden=true;if(!M.actif)return
  for(const p of fighters)if(p!==a){let f=fiches.get(p);if(!f){const o=make('div','tete9'),n=make('b'),j=make('u'),d=make('q');o.append(d,n,el9('i',j));boite.append(o);fiches.set(p,f={o,n,j,d,hp:-1,nom:'',cls:'',x:0,y:0,dit:0})}f.o.hidden=false;f.hp=-1}
 }
 const el9=(tag,...k)=>{const e=make(tag);e.append(...k);return e}
 M.bulle=(p,s,d=1.7)=>{const f=fiches.get(p);M.dernierMot=s;if(!f)return;f.d.textContent=s;f.d.classList.add('on');f.dit=t+d}
 const place9=M.place=(X0,Y,dx,l,L,W,E)=>{const G=L.filter(([,,y0,y1])=>Y>y0-2&&Y-15<y1+2),libre=x=>x>l&&x<W-l&&G.every(([X,h])=>abs(x-X)>=l+h+3);if(libre(X0))return X0;let x=null,C=1e9
  for(const [X,h] of G)for(const c of [X-l-h-4,X+l+h+4])if(abs(c-X0)<=E&&libre(c)){const d=abs(c-X0)+.3*abs(c-X0-dx);if(d<C){C=d;x=c}}return x}
 const ranger9=M.ranger=petit=>{if(!(--M.cale9>0)){M.cale9=90;M.fixes9=['#aBody','#bBody'].map((q,i)=>{const o=$(q)?.getBoundingClientRect?.();return o?.width?[(o.left+o.right)/2+(i?-17:29),o.width/2+(i?19:31),o.top,o.bottom-4]:null}).filter(Boolean)}
  const L=[...M.fixes9],l=clamp(innerWidth*.056,52,70)/2+3,E=petit?118:132,poser=(f,x,h,y0,tu)=>{L.push([x,h,y0,f.Y]);const k=x.toFixed(1)+' '+f.Y.toFixed(1);if(f.k9!==k){f.k9=k;f.o.style.transform=`translate(${x.toFixed(1)}px,${f.Y.toFixed(1)}px) translate(-50%,-100%)`}if(f.tu9!==tu){f.tu9=tu;f.o.style.opacity=tu?'0':''}}
  for(const moi of [true,false])for(const p of fighters){const f=fiches.get(p);if(!f?.vu||(p===b)!==moi)continue
   if(moi){f.dx=0;poser(f,f.X,max(clamp(innerWidth*.066,60,82)/2+3,(p.nom9||'').length*(petit?3.9:4.4)),f.Y-38,false);continue}
   const x=place9(f.X,f.Y,f.dx||0,l,L,innerWidth,E);if(x===null){f.dx=0;f.o.style.opacity='0';f.tu9=true;continue}f.dx=mix(f.dx||0,x-f.X,.22);poser(f,f.X+f.dx,l,f.Y-15,false)}}
 let vuCompte=''
 function peindre9(){
  if(!boite)return;camera.updateMatrixWorld();const on=!stage&&!ended&&!(closing>0)&&!roam.active;if(boite.hidden===on)boite.hidden=!on
  const petit=innerHeight<=520,plafond=petit?108:msg>0?clamp(innerHeight*.17,95,173)+71:144;M.haut9=M.haut9?mix(M.haut9,plafond,.16):plafond
  for(const p of fighters){
   const f=fiches.get(p);if(!f)continue
   const s=M.ecran(p,p.k==='fall'?1.25:p.head.visible&&p.plume.visible?2.62:2.4),vu=on&&!p.hors&&s.z<1&&s.x>-40&&s.x<innerWidth+40&&s.y>0,cls='tete9 '+(p.camp===0?'azur':'gueules')+(p===b?' vise':'')+(p.assaut>t&&p.cible===a?' monte':'')+(p!==b&&s.y<M.haut9-20?' serre':'')
   
   if(f.vu!==vu){f.vu=vu;f.o.style.display=vu?'':'none'}if(!vu)continue
   if(f.cls!==cls){f.cls=cls;f.o.className=cls}if(f.hp!==p.hp){f.hp=p.hp;f.j.style.width=max(0,p.hp)+'%'}if(f.nom!==p.nom9){f.nom=p.nom9;f.n.textContent=p.nom9||''}
   if(f.dit&&t>f.dit){f.dit=0;f.d.classList.remove('on')}
   f.X=s.x;f.Y=max(s.y,p===b?M.haut9:M.haut9-26)
  }
  ranger9(petit)
  for(const f of fleches){
   const p=f.p,oui=on&&p&&t<f.fin&&!p.hors&&dehors(p);if(f.oui!==oui){f.oui=oui;f.o.classList.toggle('on',!!oui)}if(!oui){f.p=null;continue}
   const e=angleDiff(angle(a,p),yaw),X=innerWidth*(.5-.445*sin(e)),Y=innerHeight*(.5-.36*cos(e));f.o.style.transform=`translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%) rotate(${(-e*180/PI).toFixed(0)}deg)`
  }
  const cle=M.cfg.solo?'s'+M.ennemis(a).length:fighters.map(p=>(p.camp===0?'a':'b')+(p.hors?0:1)).join('')
  if(cle!==vuCompte){vuCompte=cle;const rang=(c,L)=>{const o=make('span',c);o.append(...L.map(p=>make('i',p.hors?'':'on')));return o};compte.replaceChildren(rang('azur',fighters.filter(p=>p.camp===0)),rang('gueules',fighters.filter(p=>p.camp!==0)));compte.setAttribute('aria-label',M.cfg.solo?'Encore '+M.ennemis(a).length+' adversaires':'Debout : '+M.debout(0)+' contre '+M.debout(1))}
 }
 {const c0=fight.cadre;fight.cadre=()=>{c0?.();if(M.actif&&dom)peindre9()}}
 {const affiche=updateHud;updateHud=()=>{affiche();if(!M.actif)return;const s=M.cfg.titre?.()||(limitSeconds?$('#modeName').textContent.replace(/^Duel · /,''):'');setText('#modeName',s);if(dom&&M.pastille!==!!s){M.pastille=!!s;$('#board').classList.toggle('nu9',!s)}}}
 function alerter(p){
  const e=angleDiff(angle(a,p),yaw);signal('alerte',{p,cote:sin(e)>0?-1:1,dos:cos(e)<-.3})
  const f=fleches.find(f=>f.p===p)||fleches.find(f=>!f.p||t>=f.fin)||fleches[0];if(f){f.p=p;f.fin=t+1.5}
  if(!audioOn())return;const n=sound.currentTime,g=sound.createGain(),pan=sound.createStereoPanner?.();if(pan){pan.pan.value=clamp(-sin(e)*1.2,-1,1);g.connect(pan);pan.connect(master)}else g.connect(master)
  for(const [k,f0] of [[0,cos(e)<-.3?392:523],[.11,cos(e)<-.3?587:784]]){const o=sound.createOscillator();o.type='triangle';o.frequency.value=f0;o.connect(g);o.start(n+k);o.stop(n+k+.12)}
  g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.16,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+.3)
 }
 listeners.push((name,e)=>{
  if(!M.actif||name!=='tick'||closing>0||msg>0||a.k||stage||t<(M.conseil||0))return;const L=M.ennemis(a).length;if(L<2||(met9.suivant||0)>1){M.conseil=t+5;return}
  if(!M.conseil){M.conseil=t+5;return}learn9('suivant',(met9.suivant||0)+1);M.conseil=t+30;say('La petite cible passe au rival suivant',2.6)})
 let motA=-9
 const parle=(p,s,pause=3.6)=>{if(!p||t-motA<pause||closing>0)return false;motA=t;M.bulle(p,s);return true},allie=()=>fighters.filter(p=>p!==a&&p.camp===0&&vivant(p)&&!M.cfg?.solo&&p.k!=='fall').sort((x,y)=>dist(x,a)-dist(y,a))[0]
 M.dire=(p,q)=>{if(a.k==='fall'||enPrise(a))parle(p,'J\u2019arrive !',2.4);else if(Math.random()<.5)parle(p,un9(['Je le tiens !','Celui-là est pour moi !','Je m\u2019en occupe !']),6)}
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
const esprit9=p=>{const f=forceQui(p);return f>=1.13?2:f>1.005?1:0}
const ruses9={
 patience:'attendre ton coup dans le vide',estoc:'piquer de très loin',enfonce:'briser la garde, puis assommer',feinte:'faire semblant, puis frapper',perchoir:'monter pour te tomber dessus',
 tonnerre:'faire trembler le sol',riposte:'attendre derrière l\u2019écu, puis répondre',tonneau:'lancer tout ce qui roule',glisse:'frapper, puis disparaître',charges:'foncer, et frapper dans la foulée',etreinte:'te ceinturer en pleine course',tournoie:'passer sur ton flanc',toutes:'changer sans cesse de manière'}
const maitre={on:true,compte:{}}
{
 const alea=(m,n)=>m+(n-m)*Math.random(),de=L=>L[Math.floor(Math.random()*L.length)],note=k=>{maitre.compte[k]=(maitre.compte[k]||0)+1}
 const tete=p=>p.tete9??={suite:null,suiteA:0,feinte:null,vu:-1,garde:-1,rythme:null,ruse:null,ruseA:t+alea(3,6),dernier:'',fuit:0,geste:null}
 const oublier=()=>{for(const p of fighters)p.tete9=null}
 const frais=q=>q.essai9&&q.essai9.act===q.act?q.essai9:null,arme9=p=>weaponStats[p.weapon],allonge=p=>arme9(p).reach
 const ruseDe=p=>maniereDe(p)?.ruse||''
 const entrain=p=>clamp(forceQui(p)*1.15-.1,.28,1.25)
 const finContact=q=>q.k==='hit'?q.geste?gestes[q.geste].at[1]:.56:q.k==='kick'?.59:q.k==='rush'?rushEnd:q.k==='grip'?.55:9
 const vide=q=>{const e=frais(q);return !!e&&!e.touche&&!q.air&&q.u>finContact(q)&&q.u<.93}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){oublier();maitre.dit=false;return}
  if(name==='act')e.p.essai9={act:e.p.act,touche:false}
  else if(name==='hit'||name==='guard'||name==='parry'||name==='croise'){for(const p of [e.p,e.q])if(p?.essai9)p.essai9.touche=true
   if(name==='hit'&&e.p!==a&&e.p.tete9){e.p.tete9.suite=null;if(e.p.tete9.feinte)e.p.tete9.feinte=null;if(e.p.tete9.ruse&&e.p.tete9.ruse!=='perchoir')finir(e.p)}
   if(name==='parry'&&e.p!==a&&maitre.on&&bot&&!wire&&(esprit9(e.p)||ruseDe(e.p)==='riposte')){suivre(e.p,[de(['revers1','plongeant'])]);note('réponse')}
   if(name==='guard'&&e.p!==a&&maitre.on&&bot&&!wire&&e.kind==='hit'&&esprit9(e.p)&&Math.random()<.35+.25*esprit9(e.p)){e.p.guardUntil=t+.04;suivre(e.p,[de(['hit','revers1','hit'])]);note('riposte')}}
  else if(name==='break'&&maitre.on&&bot&&!wire){const p=other(e.p);if(p&&p!==a&&p!==e.p&&(esprit9(p)||ruseDe(p)==='enfonce')){suivre(p,[p.weapon==='hammer'||p.weapon==='axe'?'plongeant':de(['plongeant','appuye'])]);note('après garde brisée')}}
 })
 const suivre=(p,L)=>{const T9=tete(p);T9.suite=L;T9.suiteA=t+1.5;p.wait=0}
 const suites={
  sword:[['hit','hit','revers1'],['revers1','revers2'],['hit','fauche','plongeant'],['hit','kick','hit'],['fauche','hit','hit']],
  sun:[['hit','hit','plongeant'],['revers2','revers1'],['fauche','plongeant'],['hit','kick','appuye']],
  spear:[['hit','appuye'],['hit','hit','kick'],['fauche','hit','appuye'],['hit','revers1']],
  axe:[['hit','plongeant'],['fauche','appuye'],['kick','plongeant'],['revers1','hit']],
  hammer:[['hit','kick'],['kick','plongeant'],['fauche','hit']],
  hands:[['hit','hit','revers1'],['hit','kick'],['hit','grip'],['fauche','hit','appuye']]}
 const tenu=(p,x)=>p.letGo=t+arme9(p).duration*gestes.appuye.d*.3+x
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
  if(q.guarding&&Math.random()<.4)return null
  if(E&&!T9.feinte&&Math.random()<.13+.1*E&&!p.corps?.jambe){feinter(p);return 'hit'}
  if(Math.random()<.3+.22*E){const L=suites[p.weapon].filter(s=>s.join()!==T9.dernier),s=de(L);T9.dernier=s.join();T9.suite=s.slice(1);T9.suiteA=t+1.6;note('suite');return jouer(p,s[0])}
  return null
 }
 function feinter(p,n=1){const T9=tete(p);T9.feinte={n,fin:t+arme9(p).duration*gestes.appuye.d*.3+alea(.05,.16)};p.next={k:'appuye'};p.letGo=t+9;note('feinte')}
 function ranger(p){
  const T9=tete(p),f=T9.feinte;if(!f)return
  if(p.k!=='hit'||p.geste!=='appuye'||!p.held){if(t>f.fin+.3||p.k&&p.k!=='hit')T9.feinte=null;return}
  if(t<f.fin)return
  Object.assign(p,{k:'',u:0,held:0,charge:0,geste:null,done:true});if(f.n>1){T9.feinte=null;feinter(p,f.n-1);act(p,'hit');return}
  T9.feinte=null;suivre(p,[de(['hit','revers1','fauche','hit'])]);p.wait=Math.random()<.4?.24:.03
 }
 {const garde0=rivalGuards;rivalGuards=(p,q,L)=>{
  if(!maitre.on)return garde0(p,q,L)
  const T9=tete(p),veille=T9.ruse==='riposte'&&t<T9.fin;if(veille&&!p.k&&L<4){if(q.k==='kick'&&!q.done&&q.u<.2&&T9.garde!==q.act){T9.garde=q.act;if(Math.random()<.25*entrain(p)){finir(p);act(p,'evade');return false}}
   if(q.k==='hit'&&!q.done&&q.act!==T9.garde){const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d;if(reste<.2){T9.garde=q.act;if(Math.random()<.3+.3*entrain(p)){p.guarding=false;p.guardTime=t;p.sharp=true}}}return true}
  const g=garde0(p,q,L),E=esprit9(p);if(g||p.k||!E)return g
  if(q.act===T9.garde||q.done||L>3.1||q.k!=='hit'||q.held)return false;const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d;if(reste>.19||reste<.02)return false
  T9.garde=q.act;if(Math.random()<.1+.18*E){if(Math.random()<.3&&fight.able?.(p,'evade')!==false){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.05;return false}p.sharp=Math.random()<.06+.14*E;p.guardUntil=t+(p.sharp?.26:.4);p.wait=.1;note('vigilance');return true}
  return false
 }}
 function danser(p,q,L,h,d){
  const T9=tete(p),w=p.pas??={v:0,h:0},r=T9.rythme;if(!r||t>r.fin)T9.rythme={vif:!r?.vif,fin:t+alea(1.8,4.2),d:alea(.2,.6)}
  if(!(p.wait>.1)||p.guarding||p.repli||p.rompt>t||p.carry)return false
  p.wait-=d*(T9.rythme.vif?1.9:.8)*(.85+.2*esprit9(p));const but=max(allonge(q)+T9.rythme.d,allonge(p)-.1),R0=clamp((but-L)*1.6,-1,1),s=p.orbit||1;if(L>but+1.6)return false
  let X=sin(h)*R0*2.2+cos(h)*s*(T9.rythme.vif?1.5:.9),Z=cos(h)*R0*2.2-sin(h)*s*(T9.rythme.vif?1.5:.9);const v=hypot(X,Z),k=atan2(-X,-Z),x=p.x-sin(k)*.9,z=p.z-cos(k)*.9
  if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z)){p.orbit=-s;return false}
  w.v=min(2.5,v);w.h=k;return true
 }
 const finir=p=>{const T9=tete(p);T9.ruse=null;T9.ruseA=t+alea(4.5,9)/entrain(p)}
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
   Object.assign(T9,{fin:0,geste:null,tenir:0,suiteR:null,but:null,fuit:false,charge:0,ceinture:false,flanc:0},r);T9.ruse=k;note('ruse '+k);signal('ruse',{p,k});if(!melee.actif&&!maitre.dit&&msg<=0){maitre.dit=true;say('Sa ruse : '+ruses9[ruseDe(p)],2)}
   if(r.suite){suivre(p,r.suite.slice());if(!r.fuit)finir(p);else T9.fin=t+1.8}
   if(r.feinte){feinter(p,r.feinte);act(p,'hit');finir(p);return true}
   if(r.geste){p.next={k:r.geste};act(p,'hit');if(p.k==='hit'){tenu(p,r.tenir)}finir(p);return true}
   if(r.ceinture){act(p,'rush');if(p.k==='rush')p.ceinture=true;finir(p);return true}
  }
  if(t>T9.fin){finir(p);return false}
  switch(T9.ruse){
   case 'patience':{
    p.wait=max(p.wait,.12);const but=allonge(q)+.28,R0=clamp((but-L)*1.9,-1,1),s=p.orbit||1;let X=sin(h)*R0*2.4+cos(h)*s*.8,Z=cos(h)*R0*2.4-sin(h)*s*.8;const k=atan2(-X,-Z),x=p.x-sin(k)*.9,z=p.z-cos(k)*.9;if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z)){p.orbit=-s;if(L<1.9)finir(p);return false}w.v=min(2.6,hypot(X,Z));w.h=k;return true}
   case 'riposte':w.v=L>2.7?1.2:0;w.h=h;p.wait=max(p.wait,.08);return true
   case 'perchoir':{
    if(p.floor-q.floor>1.2){
     if(p.floor-q.floor>=ressorts.reglages.haut&&L>1.7&&L<ressorts.reglages.portee&&Math.random()<d*3.2){if(ressorts.plonger(p)){p.wait=.7;finir(p);return true}}w.v=dist(p,T9.but)>.5?1.6:0;w.h=angle(p,T9.but);return true}
    const o=route(p,T9.but);w.v=2.65*(maniereDe(p)?.speed||1)*1.12;w.h=angle(p,o);if(L<1.7&&p.floor<.5){finir(p);return false}return true}
   case 'tonneau':{const o=T9.but;if(p.carry){finir(p);return false}if(o.state!=='ground'){finir(p);return false}if(dist(p,o)<1.45){grab(p,o);p.wait=.32;p.nextThrow=t+7;finir(p);w.v=0;return true}w.v=2.7*(maniereDe(p)?.speed||1);w.h=angle(p,route(p,o));return true}
   case 'glisse':
    if(!T9.suite?.length&&T9.fuit&&!p.k){const k=issue(p,q,h);if(k!==null){act(p,'evade');if(p.k==='evade'){p.dir=k;p.dodgeSide=sin(k-p.h)>0?1:-1;p.wait=alea(.35,.8)}}finir(p)}return false
   case 'charges':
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
  if(E||T9.ruse==='patience'){if(vide(q)&&T9.vu!==q.act&&L<allonge(p)+.75){T9.vu=q.act;if(Math.random()<(T9.ruse==='patience'?.9:.42+.2*E)){if(T9.ruse)finir(p);suivre(p,[q.k==='rush'||q.geste?de(['hit','plongeant','revers1']):'hit']);p.repli=null;note('punition')}}}
  if(T9.suite?.length&&t<T9.suiteA&&!p.guarding){p.wait=min(p.wait,.03);if(L>allonge(p)-.05&&L<allonge(p)+1.4){const w=p.pas??={v:0,h:0};w.v=3.1;w.h=h;return true}return p.repli?pas0(p,q,L,h,d):false}
  if(fight.las?.(p)){T9.suite=null;return pas0(p,q,L,h,d)}
  if(energie.on&&(E||forceQui(p)>=1)&&q.tenue<.13&&L<allonge(p)+1.7&&T9.presse!==Math.floor(t/1.5)){T9.presse=Math.floor(t/1.5);if(Math.random()<.35+.2*E){suivre(p,[de(['hit','revers1','plongeant','kick'])]);note('à bout')}}
  if(ruser(p,q,L,h,d))return true
  if(E&&!p.k&&danser(p,q,L,h,d))return true
  return pas0(p,q,L,h,d)
 }}
 listeners.push((name,e)=>{if(name==='tick'&&maitre.on&&bot&&!wire&&!roam.active)for(const p of fighters)if(p!==a&&p.tete9?.feinte){if(melee.actif)melee.avec(p,p.cible||a,()=>ranger(p));else ranger(p)}})
}
//@@ varier.js
'use strict'
const variete={on:true,heure:'or',arene:'',defi:null,fait:false}
{
 const V9=variete,de=L=>L[Math.floor(Math.random()*L.length)],autre=(L,x)=>de(L.filter(k=>k!==x))
 const heures={or:[.6,0,1],matin:[.46,0,.8],midi:[.4,0,.7],soir:[.8,0,1],vepres:[.92,.3,1]},H=()=>heures[V9.heure]||heures.or
 V9.heures=heures
 V9.poser=()=>{if(!V9.on||roam.active)return;const [soir,nuit]=H();lens.dusk=max(lens.dusk,soir);lens.night=nuit}
 const choisie=()=>keep.get('arene',null)!==null||wanted!=='all'
 const libre=()=>V9.on&&panoplies.on&&bot&&!wire&&!tour&&!school&&!(typeof gala==='object'&&gala.playing)&&(modeCourant!=='defi')&&(!foeLook||!!foeLook.passant||!!foeLook.melee||!!foeLook.legende)
 const piocher=()=>{
  if(!libre()||!purse.duels)return {arene:'',heure:'or'}
  const L=melee.actif||compositions[modeCourant]?['all','x','z','marche']:['all','x','z','marche','pont'];return {arene:choisie()?'':V9.arene?autre(L,V9.arene):de(L.slice(1)),heure:autre(Object.keys(heures),V9.heure)}
 }
 let promis=null;const contexte=()=>[libre(),!!purse.duels,choisie(),V9.arene,V9.heure,!!(melee.actif||compositions[modeCourant])].join()
 V9.prevoir=()=>{const c=contexte();if(promis?.c!==c)promis={c,...piocher()};return promis}
 V9.tirer=()=>{const p=V9.prevoir();promis=null;V9.arene=p.arene;V9.heure=p.heure}
 {const avant=staging;staging=()=>avant()||(libre()?V9.arene:'')}
 V9.decor=()=>{const a0=V9.arene,p=V9.prevoir();V9.arene=p.arene;try{return staging()||wanted}finally{V9.arene=a0}}
 {const r0=reset;reset=(...x)=>{V9.tirer();r0(...x)}}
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
  heaume:{texte:'Fais voler son heaume d\u2019un coup',prime:8,vu:f=>f.heaumes}}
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
  if(name==='draw'&&V9.on&&!roam.active&&!R.software){const [,nuit,or]=H();lens.gold=or;if(nuit){airs.uNight.value=nuit;airs.uGlow.value=max(airs.uGlow.value,.9)}}
 })
 {const avant=bonus;bonus=e=>{const l=avant(e),d=V9.defi&&petits[V9.defi];if(d){if(!V9.fait&&d.fin?.(faits9,e)){V9.fait=true;ecrire()}if(V9.fait)l.push(['Petit défi',d.prime])}return l}}
}
//@@ modes.js
'use strict'
const nomsNiveaux={ecuyer:'Écuyer',chevalier:'Chevalier',duel:'Champion',maitre:'Maître d\u2019armes',legende:'Légende'},phrasesNiveaux={ecuyer:'Il débute, laisse-toi le temps',chevalier:'Il rend coup pour coup',duel:'Il lit tes habitudes',maitre:'Il feinte, il punit, il change de rythme',legende:'Il ne te laissera rien'}
let modeCourant='duel'
const lireAnnales=s=>{const o=s||{},n=x=>Number.isFinite(+x)?max(0,Math.floor(+x)):0;return {gagnes:{...o.gagnes},lice:{ecuyer:n(o.lice?.ecuyer),chevalier:n(o.lice?.chevalier),duel:n(o.lice?.duel),maitre:n(o.lice?.maitre),legende:n(o.lice?.legende)},legendes:clamp(n(o.legendes),0,8),defi:typeof o.defi==='string'?o.defi:'',defis:n(o.defis)}},annales=lireAnnales(keep.get('modes',null))
const garderAnnales=()=>keep.set('modes',annales)
const tousNiveaux=Object.keys(nomsNiveaux),gagnes9=k=>{const n=annales.gagnes[k]||0;return n?n+(n>1?' victoires':' victoire'):''}
const modes9=[
 {cle:'duel',nom:'Duel',phrase:'Un contre un, jusqu\u2019au dernier souffle.',regles:'Chacun peut se relever. Le duel s\u2019arrête quand l\u2019un des deux reste à terre.',prime:'40 pièces, plus selon la force du rival',camps:[1,1],niveaux:tousNiveaux,image:'mode-duel.webp',progres:()=>gagnes9('duel')||(purse.wins?purse.wins+(purse.wins>1?' victoires':' victoire'):'')},
 {cle:'deux',nom:'Seul contre deux',phrase:'Ils sont deux, et ils se relaient.',regles:'Tes rivaux ne se relèvent pas. Toi, deux fois, et la chute du premier te rend un peu de vie. Une flèche prévient de ce qui vient dans ton dos.',prime:'75 pièces',camps:[1,2],niveaux:tousNiveaux,image:'mode-deux.webp',progres:()=>gagnes9('deux')},
 {cle:'paire',nom:'Deux contre deux',phrase:'Ton allié occupe l\u2019un, l\u2019autre est pour toi.',regles:'Un camp perd quand il n\u2019a plus personne debout. Ton allié te couvre une fois si tu tombes pour de bon.',prime:'50 pièces',camps:[2,2],niveaux:tousNiveaux,image:'mode-paire.webp',progres:()=>gagnes9('paire')},
 {cle:'trois',nom:'Trois contre trois',phrase:'Six chevaliers sur le sable, deux bannières.',regles:'Un camp perd quand il n\u2019a plus personne debout. Un allié te couvre une fois si tu tombes pour de bon.',prime:'60 pièces',camps:[3,3],niveaux:tousNiveaux,image:'mode-trois.webp',progres:()=>gagnes9('trois')},
 {cle:'melee',nom:'Mêlée',phrase:'Quatre chevaliers, chacun pour soi.',regles:'Le dernier debout l\u2019emporte. Chacun se relève une fois.',prime:'70 pièces',camps:[1,1,1,1],niveaux:tousNiveaux,image:'mode-melee.webp',progres:()=>gagnes9('melee')},
 {cle:'lice',nom:'Tenir la lice',phrase:'Ils arrivent par vagues. Combien en tiendras-tu ?',regles:'Chaque vague est plus dure. Entre deux, tu reprends un peu de vie. Ton record est gardé.',prime:'9 pièces par vague, 20 de plus toutes les trois',camps:[1,3],niveaux:['ecuyer','chevalier','duel'],image:'mode-lice.webp',progres:n=>{const r=annales.lice[n||niveau]||0;return r?'Record : '+r+(r>1?' vagues':' vague'):''}},
 {cle:'legendes',nom:'Les Légendes',phrase:'Huit noms qu\u2019on murmure. À battre l\u2019un après l\u2019autre.',regles:'Un seul rival à la fois, toujours redoutable. Vaincu, il te laisse passer au suivant.',prime:'70 à 210 pièces la première fois, 60 ensuite',camps:[1,1],niveaux:[],image:'mode-legendes.webp',progres:()=>annales.legendes>=8?'Les huit sont tombées':annales.legendes?annales.legendes+' sur 8 · '+legendes9[annales.legendes].nom:'La première : '+legendes9[0].nom},
 {cle:'defi',nom:'Défi du jour',phrase:'Une épreuve différente chaque jour.',regles:'Mode, arène, arme et condition changent à minuit. Autant d\u2019essais que tu veux, une récompense par jour.',prime:'90 pièces, une fois par jour',camps:[1,1],niveaux:[],image:'mode-defi.webp',progres:()=>{const d=defiDuJour();return annales.defi===d.jour?'Réussi aujourd\u2019hui':d.titre+' · '+d.texte}}]
for(const m of modes9)Object.defineProperty(m,'etat',{enumerable:true,get(){try{return m.progres()||''}catch{return ''}}})
const modeDe=cle=>modes9.find(m=>m.cle===cle)||modes9[0]
const legendes9=[
 {nom:'Aldemar des Trois Ponts',mot:'Il ne frappe que ceux qui se découvrent',conseil:'Ne frappe pas dans le vide : il attend l\u2019ouverture.',force:1.02,arme:'sword',look:tenue9('argent','droit','blanc','echiquier','ecu','mer','croix'),manner:{speed:1.08,calm:.95,guard:1.1,rush:.4,coeur:.5,wit:.8,ruse:'patience'}},
 {nom:'Ermeline la Pointe',mot:'Tu ne verras que le fer de sa lance',conseil:'Entre dans sa distance, reste collé à elle.',force:1.04,arme:'spear',look:tenue9('jade','bec','eventail','givre','targe','rosee','soleil'),manner:{speed:1.16,calm:.9,guard:1,rush:.35,far:2.78,coeur:.35,wit:.8,ruse:'estoc',gout:{appuye:1.6}}},
 {nom:'Hurlin Brise-Garde',mot:'Aucun écu ne lui a tenu tête',conseil:'Esquive son pied, ne reste pas derrière ton écu.',force:1.06,arme:'axe',look:tenue9('gladiateur','gladiateur','flamme','levant','gladiateur','braise','forge'),manner:{speed:1.1,calm:.92,guard:.9,rush:.7,coeur:.85,wit:.7,ruse:'enfonce',gout:{plongeant:1.8}}},
 {nom:'Les Yeux de Braise',mot:'Deux feintes, puis la vraie',conseil:'Garde l\u2019écu haut une seconde de plus que tu ne crois.',force:1.08,arme:'sword',look:tenue9('dragon','loup','flamme','nuit','rayon','braise','renard'),manner:{speed:1.2,calm:.82,guard:1,rush:.8,coeur:.6,wit:.85,ruse:'feinte'}},
 {nom:'Sire Corbin',mot:'Il tombe du ciel',conseil:'Lève la tête, et roule quand l\u2019ombre arrive.',force:1.1,arme:'sword',look:tenue9('noir','noir','flamme','nuit','noir','obsidienne','renard'),manner:{speed:1.22,calm:.9,guard:1,rush:.6,coeur:.45,wit:.85,ruse:'perchoir'}},
 {nom:'La Mère des Marteaux',mot:'Quand elle lève la masse, la terre attend',conseil:'Écarte-toi au cercle, puis frappe pendant qu\u2019elle relève la masse.',force:1.12,arme:'hammer',look:tenue9('viking','viking','cornes','foret','viking','claire','forge'),manner:{speed:1.02,calm:.95,guard:1,rush:.5,coeur:.9,wit:.8,ruse:'tonnerre',gout:{appuye:1.5}}},
 {nom:'Frère Silence',mot:'Il pare d\u2019abord. Il répond toujours',conseil:'Varie tes coups : il pare ceux que tu répètes.',force:1.14,arme:'sword',look:tenue9('croise','croise','blanc','hermine','croise','rosee','rempart'),manner:{speed:1.1,calm:.86,guard:1.45,rush:.35,coeur:.6,wit:1,ruse:'riposte'}},
 {nom:'Le Heaume sans Nom',mot:'Il a appris de tous les autres',conseil:'Il change de manière en plein combat. Change aussi.',force:1.16,arme:'sun',look:tenue9('or','couronne'in heads?'couronne':'droit','dragon','levant','rayon','braise','soleil'),manner:{speed:1.2,calm:.8,guard:1.25,rush:.6,coeur:.7,wit:1,ruse:'toutes',learns:true}}]
const primesLegende=[70,85,100,115,135,155,180,210]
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
 return defiDuJour.vu={jour,mode,arene,arme,force,condition,graine,titre:modeDe(mode).nom,texte:'gagne '+epreuves9[condition].texte,detail:courtNames[arene]+', '+{sword:'à l\u2019épée',spear:'à la lance',axe:'à la hache',hammer:'au marteau'}[arme]}
}
const crans9={ecuyer:0,chevalier:1,duel:2,maitre:3,legende:4},equipiers9=['Aubin Pied-Léger','Flore Belle-Garde','Garin Tient-Bon','Isaure Clair-Matin','Perrin du Grand-Pré','Oriane C\u0153ur-Franc'],fraterne9=()=>garrison.map(k=>k.look)
let dernierTirage=[]
const fiche9=(r,plus={})=>({nom:r.nom,look:r.look,arme:r.arme||'sword',maniere:{...r.manner,learns:false},force:niveaux[niveau],souffles:0,ruse:r.manner?.ruse,...plus})
function tirerRivaux(n,hasard=Math.random,equipe=false){
 const date=hasard!==Math.random,L=passants.filter(r=>r.look&&!(equipe&&r.look.armure==='email')&&(date||!dernierTirage.includes(r.nom))),out=[]
 for(let i=L.length-1;i>0;i--){const j=Math.floor(hasard()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
 for(const r of L)if(out.length<n&&(n>3||!out.some(o=>(o.arme||'sword')===(r.arme||'sword'))))out.push(r);for(const r of L)if(out.length<n&&!out.includes(r))out.push(r)
 if(!date)dernierTirage=out.map(r=>r.nom);return out
}
const allies9=(n,hasard=Math.random)=>{const noms=[...equipiers9].sort(()=>hasard()-.5),L=[tenue9('acier','droit','blanc','azur','ecu','claire','croix'),tenue9('argent','bec','panache','givre','targe','mer','soleil'),tenue9('email','barbute','ailes','azur','rond','rosee','rempart')].sort(()=>hasard()-.5)
 return Array.from({length:n},(_,i)=>({nom:noms[i],look:L[i],arme:['sword','spear','axe'][Math.floor(hasard()*3)],force:{ecuyer:.55,chevalier:.68,duel:.8,maitre:.95,legende:1}[niveau],souffles:1,maniere:{speed:1.05,calm:1.45,guard:1.25,rush:.35,coeur:.7,wit:.3}}))}
const doux9=()=>niveau==='ecuyer'?{calm:1.5}:{}
const rivaux9=(n,h,equipe)=>tirerRivaux(n,h,equipe).map(r=>{const f=fiche9(r);f.maniere={...f.maniere,calm:(f.maniere.calm||1)*(doux9().calm||1)};return f})
const tenaces9=L=>L.map((f,i)=>({...f,souffles:crans9[niveau]>=(i?2:1)?1:0})),equipe9=(n,h)=>({rivaux:tenaces9(rivaux9(n,h,true)),allies:allies9(n-1,h),souffle:2,secours:1,quota:crans9[niveau]>1?2:1})
const compositions={
 deux:h=>({rivaux:rivaux9(2,h),souffle:2,regain:25,quota:crans9[niveau]>3?2:1}),
 paire:h=>equipe9(2,h),
 trois:h=>equipe9(3,h),
 melee:h=>({rivaux:rivaux9(3,h).map(f=>({...f,souffles:1})),solo:true,souffle:1,quota:1}),
 lice:()=>lice9.monter()}
const delais9={ecuyer:.8,chevalier:.65,duel:.55,maitre:.46,legende:.4}
const vagues9=[[1,.4,80],[2,.4,60],[1,.7,100],[2,.55,75],[3,.4,60],[2,.7,90],[1,1.05,100],[3,.6,75],[2,1,95],[3,.85,90]]
const lice9={n:0,tenues:0,attente:0,equipe:[]}
{
 const L=lice9,decale=()=>({ecuyer:-.12,chevalier:0,duel:.16}[niveau]??0)
 const composer=n=>{const [k,f,v]=vagues9[min(n,vagues9.length)-1],plus=max(0,n-vagues9.length)*.04,force=clamp(f+decale()+plus,.3,1.16);return tirerRivaux(k).map((r,i)=>fiche9(r,{force,vie:Math.min(100,v+(i?0:10)+max(0,n-10)*4),maniere:{...r.manner,learns:false,calm:(r.manner?.calm||1)*(n<4?1.3:1.08)}}))}
 L.monter=()=>{L.n=1;L.tenues=0;L.attente=0;const c=composer(1);while(c.length<3)c.push({nom:'',look:null,arme:'sword',force:.4,souffles:0,absent:true});return {rivaux:c,souffle:2,quota:1,vagues:true,suite:()=>true,titre:()=>'Vague '+L.n}}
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
function lancerMode(cle,{niveau:n}={}){
 const m=modes9.find(m=>m.cle===cle);if(!m)return false
 if(niveaux[n]&&(m.niveaux.includes(n)||m.cle==='defi')){niveau=n;keep.set('niveau',n);const o=$('#rival');if(o)o.value=n}
 if($('#menu')?.open){oldPause=false;$('#menu').close()}
 if(roam?.active)roam.leave()
 bot=true;tour=null;contract=cle==='duel'?contract:null;foeLook=null;manner=null;skill=niveaux[niveau];modeCourant=m.cle;panoplies.garde=false;reset();return true
}
const ruelle9={arene:''}
{const avant=staging;staging=()=>{const s=avant();return s||(wire||foeLook&&!foeLook.passant&&!foeLook.melee&&!foeLook.legende?'':ruelle9.arene)}}
let defiEnCours=null
{const r0=reset;reset=(...x)=>{
 const special=!bot||wire||foeLook&&!foeLook.passant&&!foeLook.melee&&!foeLook.legende;ruelle9.arene='';defiEnCours=null
 if(wire?.equipe){equipe33.former();r0(...x);return}
 if(special){melee.quitter();if(!wire)modeCourant='duel';r0(...x);return}
 let quoi=modeCourant,hasard=Math.random
 if(quoi==='defi'){const d=defiEnCours=defiDuJour();quoi=d.mode;ruelle9.arene=d.arene;niveau9.force=niveau;niveau=d.force;let g=d.graine%2147483646+1;hasard=()=>(g=g*16807%2147483647)/2147483647}
 else if(compositions[quoi]&&wanted==='pont')ruelle9.arene='all'
 if(foeLook&&(foeLook.melee||foeLook.legende))foeLook=null
 if(quoi==='legendes'){const L=legendes9[min(annales.legendes,7)];melee.quitter();foeLook={name:L.nom,look:{...starter,...L.look},legende:L};manner=L.manner}
 else if(compositions[quoi]){const c=compositions[quoi](hasard);c.cran??=crans9[niveau];c.delai??=delais9[niveau];foeLook={name:c.rivaux[0].nom+(suite9[quoi]||''),look:{...starter,...c.rivaux[0].look},melee:true};manner=null;melee.former(c)}
 else{melee.quitter();if(defiEnCours){const q=tirerRivaux(1,hasard)[0];foeLook={name:q.nom,look:{...starter,...q.look},passant:q};panoplies.garde=true}}
 r0(...x);if(niveau9.force){niveau=niveau9.force;niveau9.force=''}
}}
const niveau9={force:''},suite9={deux:' et son acolyte',paire:' et son acolyte',trois:' et les siens',melee:' et deux autres'}
let faits9={gestes:new Set()}
const compteur9=()=>({debut:t,garde:0,tapis:0,parades:0,gestes:new Set(),brise:0,sol:0,tonneaux:0,desarme:0,ecu:true,duree:0,moi:0,recus:0})
listeners.push((name,e)=>{if(name!=='vaincu'||!melee.actif||!melee.cfg.regain||e.p===a||!(a.hp>0)||!melee.ennemis(a).length)return;const v=min(maxHP-a.hp,melee.cfg.regain);a.hp+=v;a.lastMeter=-1;a.tenue=1;say('Plus qu\u2019un !'+(v?'  +'+v+' PV':''),1.8)})
listeners.push((name,e)=>{
 const f=faits9
 if(name==='round'){faits9=compteur9();if(!bot)return
  if(foeLook?.legende){const L=foeLook.legende;skill=L.force;manner={...L.manner};if(b.gear)equip(b,L.arme);say(L.nom,2.6)}
  if(defiEnCours){const d=defiEnCours;if(!melee.actif){skill=niveaux[d.force]}if(a.gear&&a.outfit==='armure')equip(a,d.arme);say('Défi du jour  ·  '+d.texte,3.2)}
  else if(melee.actif&&!wire&&modeCourant!=='lice')say(modeDe(modeCourant).nom,2)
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
 if(modeCourant==='lice'&&melee.actif){v(lice9.tenues?'Tu as tenu '+lice9.tenues+(lice9.tenues>1?' vagues':' vague'):'La lice t\u2019a échappé');encore('Recommencer')}
 else if(L){if(e.win){const suite=legendes9[annales.legendes];v(annales.legendes>=8&&L===legendes9[7]?'Les huit Légendes sont tombées !':L.nom+' est à terre !');encore(suite?'Légende suivante':'Rejouer')}else encore('Retenter')}
 else if(d){const ok=e.win&&epreuves9[d.condition].vrai(faits9);if(e.win)v(ok?'Défi réussi !':'Gagné, mais pas '+epreuves9[d.condition].texte);encore(ok?'Rejouer':'Réessayer')}
 else if(melee.actif){if(e.win)v(modeCourant==='melee'?'Dernier debout !':'Victoire !');encore(e.win?'Rejouer':'Revanche')}
})
{const s0=fight.score;fight.score=()=>{
 if(!melee.actif&&!foeLook?.legende)return s0?.()
 if(foeLook?.legende)return a.hp>0?s0?.()||'':foeLook.legende.conseil
 if(modeCourant==='lice'){const r=annales.lice[niveau];return 'Record : '+max(r,lice9.tenues)+(max(r,lice9.tenues)>1?' vagues':' vague')+' · '+nomsNiveaux[niveau]}
 const n=melee.ennemis(a).length,q=n===1?'un rival':n===2?'deux rivaux':'trois rivaux';if(melee.cfg.solo)return n?'Il reste '+q+' debout':'Les trois autres sont à terre';const amis=melee.debout(0);return n?'Il reste '+q+' debout':a.hors||amis>1?amis+' des tiens debout':'Tous tes rivaux sont à terre'
}}
el('#play',o=>{const usual=o.onclick;o.onclick=(...x)=>{modeCourant='duel';if(foeLook?.melee||foeLook?.legende)foeLook=null;return usual?.(...x)}})
listeners.push((name,e)=>{if(name==='town'&&e.open){modeCourant='duel';defiEnCours=null}})
{const s=$('#rival');if(s?.append&&typeof Option==='function'&&typeof document.createElement==='function')for(const k of ['maitre','legende'])if(![...s.options||[]].some(o=>o.value===k))s.append(new Option(nomsNiveaux[k]+' · '+phrasesNiveaux[k].toLowerCase(),k))}
//@@ presente.js
'use strict'
const presente={vus:'',max:12,portes:{azur:22*PI/20,gueules:12*PI/20}}
const roles9={
 'Le Heaume Rouge':'Rival de toujours|38|61|2','Brune la Faucheuse':'Hache des basses terres|31|44|4','Odon Tête-de-Fer':'Marteau du Nord|27|45|1','Isabeau des Marais':'Lame des roseaux|35|47|3',
 'Le Taureau d\u2019Ambre':'Gladiateur des sables|52|70|6','S\u0153ur Acier':'Gardienne du vieux pont|40|49|5','Perceval Sans-Selle':'Lancier à pied|22|39|1','Mahaut Poing-Dur':'Lutteuse de foire|29|41|2',
 'Renart le Bref':'Ombre des ruelles|33|52|3','La Dame de Braise':'Flamme du Levant|47|58|7','Baudouin Double-Fond':'Tonnelier du port|19|40|1','Le Chevalier d\u2019Ivoire':'Orgueil de la cour|44|51|8',
 'Gisèle Casse-Noix':'Masse de la reine|36|50|2','Thierry des Brumes':'Guetteur du phare|30|42|4','Le Corbeau bleu':'Veilleur des tours|41|55|5','Aude Tout-Droit':'Bannière du roi|48|57|6',
 'Ysoir le Bûcheron':'Champion des forêts|54|78|3','Dame Alizée':'Championne des lances|58|76|5','Barnabé Tonnelet':'Champion du port|46|80|2','Fulmine l\u2019Éclair':'Championne des charges|63|79|7',
 'Gontran la Muraille':'Champion des remparts|66|81|9','Hersende Main-de-Fer':'Championne de lutte|69|84|6','Le Loup de Heaumebourg':'Champion de la ville|91|97|14',
 'Aldemar des Trois Ponts':'Première Légende|74|82|9','Ermeline la Pointe':'Deuxième Légende|80|87|11','Hurlin Brise-Garde':'Troisième Légende|88|95|12','Les Yeux de Braise':'Quatrième Légende|93|99|15',
 'Sire Corbin':'Cinquième Légende|101|106|18','La Mère des Marteaux':'Sixième Légende|112|116|21','Frère Silence':'Septième Légende|120|122|33','Le Heaume sans Nom':'Dernière Légende|144|144|144',
 'Kaede Sang-Froid':'Sabre du silence|42|53|5','Le Démon du Gué':'Terreur des passeurs|45|62|4','Dame Wen':'Générale des lances|51|60|8','Gueule-Ouverte':'Crocs du marais|34|54|2',
 'Le Gardien du Seuil':'Portier des tombeaux|49|56|7','Le Roi d\u2019Autrefois':'Couronne sans royaume|57|73|6','Renarde de Minuit':'Voleuse de victoires|39|59|3',
 'Aubin Pied-Léger':'Éclaireur de ta bannière|18|30|2','Flore Belle-Garde':'Rempart de ta bannière|26|37|3','Garin Tient-Bon':'Roc de ta bannière|24|35|1','Isaure Clair-Matin':'Lance de ta bannière|21|33|2','Perrin du Grand-Pré':'C\u0153ur de ta bannière|15|29|1','Oriane C\u0153ur-Franc':'Élan de ta bannière|28|40|4'}
const lirePalmares=s=>{const o=s||{},n=x=>Number.isFinite(+x)?max(0,Math.floor(+x)):0,L={};for(const [k,v] of Object.entries(o.eux&&typeof o.eux==='object'?o.eux:{}).slice(-90))if(Array.isArray(v))L[k]=[n(v[0]),n(v[1]),v[2]==null?null:n(v[2]),n(v[3]),n(v[4])];return {serie:n(o.serie),mieux:max(n(o.mieux),n(o.serie)),eux:L}},palmares=lirePalmares(keep.get('palmares',null))
{
 const P=presente,dom=typeof document.createElement==='function'&&!!document.body,garder=()=>keep.set('palmares',palmares)
 const brouille=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h}
 P.palme=(nom,gagnes)=>{
  const r=roles9[nom]?.split('|'),h=brouille(nom),e=palmares.eux[nom];let titre=r?.[0]||'',v,d,s
  if(r)[v,d,s]=[+r[1],+r[2],+r[3]];else if(gagnes){v=gagnes;d=0;s=0}else{d=12+h%40;v=Math.round(d*(.35+.003*((h>>>8)%100)));s=min(v,(h>>>16)%4)}
  if(e){v+=e[0];if(d)d+=e[1];s=e[2]??s}return {titre,v,d,s,toi:e?.[3]||0,lui:e?.[4]||0}
 }
 P.noter=(nom,gagne,face)=>{
  if(!nom)return;const L=palmares.eux,e=L[nom]??=[0,0,null,0,0];if(Object.keys(L).length>90)delete L[Object.keys(L)[0]]
  e[1]++;if(gagne){e[2]=(e[2]??+(roles9[nom]?.split('|')[3]||0))+1;e[0]++}else if(gagne===false)e[2]=0;if(face&&gagne!==undefined)e[gagne?4:3]++
 }
 const grades=[[100,'Légende vivante'],[60,'Gloire de Heaumebourg'],[40,'Orgueil des gradins'],[25,'Bras d\u2019acier'],[15,'Garde de fer'],[10,'Fine lame'],[6,'Main sûre'],[3,'Lame de la lice'],[1,'Jeune lame'],[0,'Nouvelle recrue']]
 P.monTitre=()=>annales.legendes>=8?'Fléau des Légendes':gala.book.titres?'Couronne du Grand Tournoi':laurels.titres?'Dragon des Huit Heaumes':grades.find(g=>purse.wins>=g[0])[1]
 P.nom=p=>p===a?knightName(purse.name):melee.actif?p.nom9||'Le Heaume Rouge':!foeLook?'Le Heaume Rouge':typeof foeLook.name==='string'?foeLook.name:knightName(foeLook.name)
 P.qui=p=>{
  const moi=p===a,M=melee.actif,ami=moi||M&&p.camp===0,solo=M&&melee.cfg.solo,F=moi||M?null:foeLook,L=F?.legende,nom=P.nom(p),look=moi?myLook():M?p.fiche9?.look&&{...starter,...p.fiche9.look}:F?.look
  const e=moi?{titre:P.monTitre(),v:purse.wins,d:purse.duels,s:palmares.serie,toi:0,lui:0}:wire&&!M?{...P.palme(nom,1),v:wire.k.wins,d:0,s:0}:P.palme(nom,F?.wins)
  if(!e.titre)e.titre=wire?online.get(wire.peer)?.ti||'En direct':'De passage en lice';const mot=moi?'':F?.champion?.motto||L?.mot||F?.passant?.mot||passants.find(r=>r.nom===nom)?.mot||''
  const role=moi?solo?'Toi':'En azur':ami?'À tes côtés':L?'Légende · '+(legendes9.indexOf(L)+1)+' sur 8':gala.playing?galaRounds[gala.round]:tour&&F?.champion?rounds[tour.at]:solo?'Chacun pour soi':modeCourant==='lice'&&M?'Vague '+lice9.n:'En gueules'
  return {p,moi,nom,...e,mot,role,camp:ami?'azur':'gueules',cape:look&&wares.cape.items[look.cape],blason:blasons[look?.blason]||blasons.croix,teinte:ami?blue:red}
 }
 {const base=payday;payday=e=>{const g=base(e);if(g){try{retenir(e)}catch{}}return g}}
 function retenir(e){
  const lice=modeCourant==='lice'&&melee.actif;if(!lice&&!e.draw){palmares.serie=e.win?palmares.serie+1:0;palmares.mieux=max(palmares.mieux,palmares.serie)}
  for(const p of fighters)if(p!==a&&!p.absent){const n=P.nom(p);if(lice){if(!p.hors)P.noter(n,true,true)}else if(melee.actif&&p.camp===0)P.noter(n,e.draw?undefined:e.win);else P.noter(n,e.draw?undefined:e.win?false:melee.cfg?.solo&&p.hors?undefined:true,!e.draw)}
  garder()
 }
 listeners.push((name,e)=>{if(name==='vaincu'&&modeCourant==='lice'&&melee.actif&&e.p!==a){P.noter(P.nom(e.p),false,true);garder()}
  if(name==='gala'&&e.phase==='resultat'&&!e.bout.p.me&&!e.bout.q.me){const w=e.bout.won,l=w===e.bout.p?e.bout.q:e.bout.p;P.noter(w.name,true);P.noter(l.name,false);garder()}})
 const hexa=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace)
 const champ12=(()=>{const L=[],W=132,H=156,e=12,va=(...P)=>{const n=P.length-1;for(let i=1;i<=8;i++){const u=i/8,v=1-u,c=n===2?[v*v,2*u*v,u*u]:[v*v*v,3*u*v*v,3*u*u*v,u*u*u];L.push([0,1].map(k=>P.reduce((s,p,j)=>s+p[k]*c[j],0)))}};L.push([e,e+4]);va([e,e+4],[W*.25,e-1],[W/2,e+3]);va([W/2,e+3],[W*.75,e-1],[W-e,e+4]);L.push([W-e,H*.5]);va([W-e,H*.5],[W-e,H*.78],[W*.66,H*.92],[W/2,H-e]);va([W/2,H-e],[W*.34,H*.92],[e,H*.78],[e,H*.5]);return L.flatMap(([x,y])=>[(x-66)/41,(y-68)/41])})()
 P.ecu=(g,cape,b,couleur)=>{
  const W=132,H=156,forme=e=>{g.beginPath();g.moveTo(e,e+4);g.quadraticCurveTo(W*.25,e-1,W/2,e+3);g.quadraticCurveTo(W*.75,e-1,W-e,e+4);g.lineTo(W-e,H*.5);g.bezierCurveTo(W-e,H*.78,W*.66,H*.92,W/2,H-e);g.bezierCurveTo(W*.34,H*.92,e,H*.78,e,H*.5);g.closePath()}
  const metal=(a9,b9,c9)=>{const q=g.createLinearGradient(8,0,W-14,H*.9);q.addColorStop(0,a9);q.addColorStop(.48,b9);q.addColorStop(1,c9);return q},plat=(e,c)=>{forme(e);g.fillStyle=c;g.fill()},nuance=(c,k)=>{const q=new T.Color(c);k<0?q.multiplyScalar(1+k):q.lerp(new T.Color(0xffffff),k);return '#'+q.getHexString(T.SRGBColorSpace)}
  g.clearRect(0,0,W,H);plat(1,'#2a1205');plat(3,metal('#fff6c9','#e6a83c','#7c4410'));plat(7.5,metal('#8d5016','#d08c2a','#ffe7a2'));plat(11,'#2a1205')
  const plein=b.art.dessin&&b.art.dessin.champ.p!=='sans'&&armorial12.image(b.art,264,{champ:champ12,cle:'ecu',x:-66/41,y:-68/41,l:132/41,h:156/41}),reflet=()=>{const l=g.createLinearGradient(0,0,W*.8,H);l.addColorStop(0,'#fff7');l.addColorStop(.36,'#fff0');l.addColorStop(1,'#0006');g.fillStyle=l;g.fillRect(0,0,W,H);g.globalAlpha=.16;g.fillStyle='#fff';g.beginPath();g.ellipse(W*.26,H*.10,W*.62,H*.27,-.32,0,tau);g.fill();g.restore()}
  if(plein){g.save();forme(12.5);g.clip();g.drawImage(plein,0,0,W,H);reflet();return}
  g.save();forme(12.5);g.clip();const c1=cape?.main??couleur,c2=cape?.second??c1,champ=(c,x,w)=>{const q=g.createLinearGradient(0,0,W*.4,H);q.addColorStop(0,nuance(c,.16));q.addColorStop(.5,hexa(c));q.addColorStop(1,nuance(c,-.5));g.fillStyle=q;g.fillRect(x,0,w,H)};champ(c1,0,W);if(c2!==c1)champ(c2,W/2,W/2)
  g.strokeStyle='#ffffff14';g.lineWidth=1;for(let i=-H;i<W;i+=9)for(const s of [1,-1]){g.beginPath();g.moveTo(i,s>0?0:H);g.lineTo(i+H,s>0?H:0);g.stroke()}
  parade.embleme(g,b.art,25,27,82,b.color)
  reflet()
 }
 P.broder=function*(b){const D=b?.art?.dessin;if(!D)return;yield* D.champ.p!=='sans'?armorial12.broder(b.art,264,{champ:champ12,cle:'ecu',x:-66/41,y:-68/41,l:132/41,h:156/41}):armorial12.broder(b.art,224);yield* armorial12.broder(b.art,320)}
 const ecuDe=(f,cls)=>{const k=make('canvas',cls),g=k.getContext('2d');k.width=264;k.height=312;g.scale?.(2,2);P.ecu(g,f.cape,f.blason,f.teinte);return k}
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
 const remplir=(q,f,{seul=false,amis=[]}={})=>{
  const corps=el5('div','',make('small','',f.role),make('strong','',f.nom),make('em','',f.titre),el5('p','chiffres9',...chiffres(f).map(([n,mot,k])=>el5('span','',icone(k),n===''?'':make('b','',String(n)),make('u','',mot)))))
  if(seul&&f.mot)corps.append(make('q','',f.mot));if(f.toi+f.lui)corps.append(make('s','','Entre vous : '+f.toi+' à '+f.lui));if(amis.length)corps.append(el5('p','amis9',...amis.map(o=>el5('span','',ecuDe(o),make('u','',o.nom)))))
  q.replaceChildren(ecuDe(f),corps);q.classList.toggle('long9',f.nom.length>18)
 }
 const montre=(i,on)=>plaques[i]?.classList.toggle('on',on),tait=()=>{montre(0,false);montre(1,false);for(const k in lots)lots[k].classList.remove('on')}
 P.tait=tait;P.scene=(oui,bref)=>{for(const p of fighters){const o=p.rond11??=p.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=!oui||!!bref}if(!dom)return;if(oui)dresser();document.body.classList.toggle('scene',oui);document.body.classList.toggle('breve',!!(oui&&bref));if(!oui&&toile)tait()}
 const camps9={1:'',2:'deux',3:'trois',4:'quatre'},ecrireCamp=(L,bleu)=>{if(!dom)return;const v=L.reduce((s,f)=>s+f.v,0);lots.camp.className='camp9 '+(bleu?'azur':'gueules');lots.camp.replaceChildren(...L.map(f=>ecuDe(f)),el5('div','',make('strong','',bleu?'Ton camp':'En face'),make('u','',v+(v>1?' victoires':' victoire')+' à '+(camps9[L.length]||L.length))))}
 const ecrireFace=()=>{if(!dom)return;const L=foeLook?.legende,m=modeDe(modeCourant),s=P.titre?.()||(melee.actif?m.nom:L?'Les Légendes':gala.playing?gala.theme.name:tour?'Tournoi des Huit Heaumes':'Duel');lots.face.replaceChildren(make('strong','',s),make('u','',gala.playing?galaRounds[gala.round]:tour?rounds[tour.at]:layouts[layout]||''))}
 const presents=()=>fighters.filter(p=>!p.absent),amis=()=>presents().filter(p=>p===a||melee.actif&&p.camp===0),eux=()=>presents().filter(p=>p!==a&&!(melee.actif&&p.camp===0))
 P.cle=()=>modeCourant+'|'+presents().map(P.nom).join('|')
 P.poser=(p,x,z,h)=>{Object.assign(p,{x,z,h,prevX:x,prevZ:z,floor:level(x,z)});p.root.position.set(x,p.floor,z);p.root.rotation.y=h;for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.elan9)Object.assign(p.elan9,{neuf:true,cle:null,vx:0,vz:0,lx:x,lz:z})}
 P.place=(camp,s=1,r=14.4)=>{const h=P.portes[camp];return [r*sin(h)+s*cos(h),r*cos(h)-s*sin(h),h]}
 const visibles=L=>{for(const p of fighters){const on=L.includes(p)&&!p.absent;p.root.visible=p.shadow.visible=on;if(!on)p.accents.stars.visible=p.accents.swipe.visible=false}}
 const degager=(x,z)=>{for(const o of barrels)if(o.state==='ground'&&hypot(o.x-x,o.z-z)<6.6){o.state='away';o.ecarte9=true}for(const L of [plinths,strays])for(const o of L)if(hypot(o.x-x,o.z-z)<6.6)o.root.visible=false},remettre=()=>{for(const o of barrels)if(o.ecarte9){o.ecarte9=false;if(o.state==='away')o.state='ground'}for(const L of [plinths,strays])for(const o of L)if(o.model&&!(o.ready>t))o.root.visible=true}
 P.degager=degager;P.remettre=remettre
 const bete=(p,on)=>{const q=pals.get(a);if(p!==a||!q||escorte.acte)return;if(on){q.avant9=[q.x,q.z,q.h,q.g.visible];const h=p.h,s=1.32,f=.38;q.x=p.x-s*cos(h)-f*sin(h);q.z=p.z+s*sin(h)-f*cos(h);q.h=h;q.y=level(q.x,q.z);q.g.visible=a.outfit==='armure'}else if(q.avant9){[q.x,q.z,q.h]=q.avant9;q.g.visible=q.avant9[3];q.avant9=null;q.y=level(q.x,q.z)}q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0)}
 P.bete=bete
 P.cadre=(p,{phi=0,D=4.6,y=.95,vise=1.36,cote=0,f=37}={})=>{const haut=clamp((1.2-camera.aspect)/.75),k=1+.42*haut,h=p.h+phi,o=p.sol9??p.floor,c=cote*(1-haut);return {p:[p.x-sin(h)*D*k,o+y,p.z-cos(h)*D*k],c:[p.x-cos(h)*c,o+vise-.42*haut,p.z+sin(h)*c],f:f+12*haut}}
 P.plans=(kind,avant=0)=>{
  const F=presents(),A=amis(),E=eux(),n=F.length,solo=melee.actif&&melee.cfg.solo,L=[],camps=solo?0:+(A.length>1)+ +(E.length>1);let rang=0
  const T9=L.temps=n>4?.336:.36,tous=floor((P.max-.05-avant)/T9),bout=avant?4.5:n>4?4.5:n===4&&!solo?4:5,libres=tous-bout-3*camps,lui=min(n===2?avant?6:12:8,floor(libres/(n+.1))),moi=min(n===2?avant?6:12:9,libres-lui*(n-1)),fin=bout*T9,dc=3*T9
  const plan=(quoi,d,o)=>{const de=L.length?L.at(-1).a:avant;L.push({quoi,d,de,a:de+d,...o})};L.debut=avant
  const un=p=>{const f=P.qui(p),i=+(f.camp!=='azur'),d0=(p===a?moi:lui)*T9,gros=parade.prises(p,d0,rang++,T9),g=gros.reduce((s,q)=>s+q.d,0),e0=Math.ceil(apparat.duree(p)/T9-.12)*T9,e=apparat.longue(p)?e0:min(d0-g,e0)
   plan('qui',g+e,{p,f,e,debut(){const [x,z,h]=P.place(f.camp);visibles([p]);degager(x,z);P.poser(p,x,z,h);tait();if(dom)remplir(plaques[i],f,{seul:n===2});this.k=-1;this.dit=0;this.H={};parade.ouvrir(p,f);if(i||p!==a)signal('entree',{acte:i&&E[0]===p?'gueules':'nom',p});this.tour(0)},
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
 P.placer=depart=>{remettre();for(const [p,x,z,h] of depart)P.poser(p,x,z,h);for(const p of fighters){p.root.visible=p.shadow.visible=!p.absent}}
 P.face=()=>{ecrireFace();lots.face?.classList.add('on')}
 P.large=(aspect=camera.aspect)=>{
  const L=presents(),n=L.length,moy=f=>L.reduce((s,p)=>s+f(p),0)/n,m=[moy(p=>p.x),1.05+moy(p=>p.floor),moy(p=>p.z)],haut=clamp((1.2-aspect)/.75),f9=45+(n>2?14:8)*haut,ty=Math.tan(f9*PI/360),tx=ty*aspect;let choix=null
  for(let i=0;i<=11;i++)for(const f of i?[1,-1]:[1])for(const y of n>2?[1.5,2.4,3.3]:[.7])for(let D=6.4;D<17.5;D+=.85){
   const h=yaw+f*i*.09,o=[m[0]+sin(h)*D,m[1]+y,m[2]+cos(h)*D];if(hypot(o[0],o[2])>18.4)break;if(level(o[0],o[2])>o[1]-.7)continue
   const V9=L.map(p=>{const dx=p.x-o[0],dz=p.z-o[2],d=max(.1,-dx*sin(h)-dz*cos(h));return {p,d,x:(dx*cos(h)-dz*sin(h))/d/tx,y:(p.floor+1.75-o[1])/d,r:.62/d/tx}});if(V9.some(v=>v.d<2.6))continue
   const bas=atan2(y,D),vu=(v,h9)=>Math.tan(atan2(v.p.floor+h9-o[1],v.d)+bas)/ty
   let gene=0;V9.forEach((v,j)=>{gene+=max(0,abs(v.x)+v.r-.97)*4+max(0,-.9-vu(v,0))*2+max(0,vu(v,2.5)-1)*2;for(const w of V9.slice(j+1)){const e=abs(v.x-w.x)-.85*(v.r+w.r);if(e<0)gene+=min(1,-e/(v.r+w.r))*(abs(v.y-w.y)>.09?.45:1)}})
   const cout=i*.22+D*.16+(n>2?abs(y-2.4)*.12:0);if(choix&&gene*10+cout>=choix.note)continue
   for(const v of V9)for(let k=1;k<9;k++){const w=k/9;if(level(mix(o[0],v.p.x,w),mix(o[2],v.p.z,w))>mix(o[1],v.p.floor+1.4,w)){gene+=1;break}}
   const note=gene*10+cout;if(!choix||note<choix.note)choix={note,gene,p:o,c:m,f:f9,h,D,y}}
  return choix||{p:[m[0]+sin(yaw)*8,m[1]+1,m[2]+cos(yaw)*8],c:m,f:f9}
 }
 P.bref=()=>{if(!dom)return;const [A,B]=[amis().sort((p,q)=>(q===a)-(p===a)),eux()].map(L=>L.map(P.qui));remplir(plaques[0],A[0],{amis:A.slice(1)});if(B[0])remplir(plaques[1],B[0],{amis:B.slice(1)});montre(0,true);montre(1,true)}
 P.brefFin=()=>{montre(0,false);montre(1,false)}
 let pile=null
 listeners.push((name,e)=>{
  if(!dom||name!=='vague'||e.tenue||!melee.actif)return;if(!pile){pile=make('div');pile.id='billets9';pile.setAttribute('role','status');document.body.append(pile)}
  const L=eux().map(P.qui);pile.replaceChildren(...L.map((f,i)=>{const b=el5('div','billet9',ecuDe(f),el5('div','',make('strong','',f.nom),make('u','',f.titre+' · '+f.v+(f.v>1?' victoires':' victoire'))));b.style.setProperty('--i',i);return b}));clearTimeout(P.efface);P.efface=setTimeout(()=>pile.replaceChildren(),3800)
 })
 listeners.push(name=>{if((name==='round'||name==='town')&&pile)pile.replaceChildren();if(name==='round')entree.lever()})
}
//@@ apparat.js
'use strict'
const apparat={en:null,essai:null}
const entreesDe={'Brune la Faucheuse':'corbeaux','Odon Tête-de-Fer':'tambour','Isabeau des Marais':'petales','Le Taureau d\u2019Ambre':'geant','S\u0153ur Acier':'banniere','Perceval Sans-Selle':'foule','Mahaut Poing-Dur':'tambour','Renart le Bref':'cape','La Dame de Braise':'flammes','Baudouin Double-Fond':'foule','Le Chevalier d\u2019Ivoire':'petales','Gisèle Casse-Noix':'geant','Thierry des Brumes':'cape','Le Corbeau bleu':'corbeaux','Aude Tout-Droit':'banniere',
 'Ysoir le Bûcheron':'geant','Dame Alizée':'petales','Barnabé Tonnelet':'tambour','Fulmine l\u2019Éclair':'foudre','Gontran la Muraille':'statue','Hersende Main-de-Fer':'cape','Le Loup de Heaumebourg':'flammes',
 'Aldemar des Trois Ponts':'banniere','Ermeline la Pointe':'petales','Hurlin Brise-Garde':'geant','Les Yeux de Braise':'flammes','Sire Corbin':'ciel','La Mère des Marteaux':'foudre','Frère Silence':'statue','Le Heaume sans Nom':'corbeaux',
 'Kaede Sang-Froid':'petales','Le Démon du Gué':'flammes','Dame Wen':'banniere','Gueule-Ouverte':'foudre','Le Gardien du Seuil':'statue','Le Roi d\u2019Autrefois':'corbeaux','Renarde de Minuit':'cape',
 'Aubin Pied-Léger':'foule','Flore Belle-Garde':'banniere','Isaure Clair-Matin':'petales','Oriane C\u0153ur-Franc':'cape'}
const entrees9={}
{
 const A=apparat,P=presente,etape=(a0,a1,x)=>ease((x-a0)/(a1-a0)),alea=(m=1,n)=>n===undefined?Math.random()*m:m+(n-m)*Math.random(),riche=!R.software
 const neutre={w:0,a:[-.544,.165,-.37],b:[.558,.055,-.292],l:[-.337,.44],c:{},s:null},noms9c=['px','py','pz','rx','ry','rz','tx','ty','tz','bas']
 const film=(...K)=>{let was={...neutre};return K.map(([x,k])=>was={...was,w:1,v:0,...k,c:k.c?{...was.c,...k.c}:was.c,x})}
 const mainA=V(),mainB=V()
 function poser(p,F,X){
  let i=0;while(i<F.length-2&&X>F[i+1].x)i++;const m=F[i],n=F[i+1]||m,q=clamp((X-m.x)/max(.001,n.x-m.x)),u=n.v?q*q*(1.6-.6*q):ease(q),w=mix(m.w,n.w,u),me=p.mise9??={};for(const k of noms9c)me[k]=mix(m.c[k]||0,n.c[k]||0,u)*w
  me.s=w>.5?(u<.5?m.s:n.s)||null:null;const a9=m.a.map((v,j)=>mix(v,n.a[j],u)),b9=m.b.map((v,j)=>mix(v,n.b[j],u));me.a=a9;me.b=b9;me.w=w
  p.pose=w>.01?(A9,B9)=>{A9.lerp(mainA.set(...me.a),me.w);B9.lerp(mainB.set(...me.b),me.w)}:null;p.point=w>.01&&p.armed?[mix(-.337,mix(m.l[0],n.l[0],u),w),mix(.44,mix(m.l[1],n.l[1],u),w)]:null;return me
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 const piste=(K,X)=>{const n=K.length-1;if(X<=K[0][0])return K[0].slice(1);if(X>=K[n][0])return K[n].slice(1);let i=0;while(X>K[i+1][0])i++;const p=K[i],q=K[i+1],h=q[0]-p[0],u=(X-p[0])/h,v=1-u
  const pente=(k,j)=>{if(!k||k===n)return 0;const a9=(K[k][j]-K[k-1][j])/(K[k][0]-K[k-1][0]),b9=(K[k+1][j]-K[k][j])/(K[k+1][0]-K[k][0]);return a9*b9<=0?0:2*a9*b9/(a9+b9)}
  return p.slice(1).map((y,j)=>v*v*(1+2*u)*y+u*u*(3-2*u)*q[j+1]+h*u*v*(v*pente(i,j+1)-u*pente(i+1,j+1)))}
 const tenir=(p,G,X)=>{const m=p.mise9;if(!m)return;if(G.b)m.b=piste(G.b,X);if(G.a)m.a=piste(G.a,X);if(G.l&&p.point)p.point=piste(G.l,X);if(G.c){const c=piste(G.c,X);G.noms.forEach((k,i)=>{m[k]=c[i]})}if(G.s){let q=null;for(const o of G.s)if(X>=o[0])q=o;if(q)m.s=q.slice(1)}}
 {const c0=fight.corps,o9={};fight.corps=(p,d)=>{let o=c0?.(p,d);const m=p.mise9;if(!m)return o;if(!o){o=o9;for(const k of noms9c)o[k]=0}for(const k of noms9c)if(k!=='bas')o[k]+=m[k]||0;return o}}
 {const p0=fight.pieds;fight.pieds=p=>p.mise9?.s||p0?.(p)||null}
 {const an=animate;animate=(p,d)=>{if(p.mise9?.bas)p.bond=(p.bond||0)-p.mise9.bas;an(p,d)}}
 {const an=animate;animate=(p,d)=>{an(p,d);const q=p.cime9;if(q){p.plume.rotation.x+=q[0];p.plume.rotation.z+=q[1]}}}
 const secousse=v=>{A.tremble=max(A.tremble||0,v)},boum=(f=92,v=.34,l=.5)=>{tone(f,f*.42,l,'triangle',v);foley(380,80,l*.8,v*1.1)},clameur=v=>{for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],v)}
 const devant=(o,s=0,f=0)=>[o.x-f*sin(o.h)+s*cos(o.h),o.z-f*cos(o.h)-s*sin(o.h)]
 const poussiere=(x,z,o)=>{if(riche)fumees.poussiere?.(x,level(x,z),z,o)},onde=(x,z,r,f=.6)=>{if(riche)fumees.onde?.(x,level(x,z),z,r,f)}
 const bout=(p,s,v=V())=>p.sword.localToWorld(v.set(0,0,-(allonge9[p.weapon]||1.3)*mix(.22,1,s)))
 const canal=()=>{if(!audioOn())return null;try{const g=sound.createGain();g.gain.value=1;g.connect(master);const vers=(v,d)=>{try{const n=sound.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(max(.0001,g.gain.value),n);g.gain.exponentialRampToValueAtTime(max(.0001,v),n+d)}catch{}};return {g,taire:(d=.15)=>vers(0,d),rendre:(d=.01)=>vers(1,d)}}catch{return null}}
 A.monde=1;A.liste=entrees9;A.portee=()=>entrees9[purse.entree]?purse.entree:'base'
 A.de=p=>p===a?A.portee():entrees9[entreesDe[P.nom(p)]]?entreesDe[P.nom(p)]:'base'
 A.version=(cle,d)=>{const E=entrees9[cle];return E.court&&d<E.T-.2?E.court:E};A.longue=p=>p===a&&!!entrees9[A.de(p)].court;A.duree=p=>{const E=entrees9[A.de(p)];return E.court&&p!==a?E.court.T:E.T}
 A.debut=(p,d,cle=A.de(p))=>{
  A.fin();const E=A.version(cle,d),t0=clamp(E.T-d,0,E.bref),S=A.en={p,cle,E,d,t0,v:clamp((E.T-t0)/d,1,1.5),X:t0,x:p.x,z:p.z,h:p.h,sol:level(p.x,p.z),fait:{},arme:p.armed,bleu:P.qui(p).camp==='azur',look:p.look||(p===a?myLook():null)}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f()}};p.salute=0;p.sol9=p.floor;E.debut?.(p,S);A.pas(p,0,0);return S
 }
 A.pas=(p,x,k)=>{
  const S=A.en;if(!S||S.p!==p)return;const de=S.X;S.X=S.t0+x*S.v;const d=S.X-de;S.de=de;if(S.E.film)poser(p,S.E.film,S.X);S.E.pas?.(p,S,S.X,d);A.monde=S.lent??1;if(stage)stage.lent=A.monde;A.tremble=max(0,(A.tremble||0)-k*2.6);grains.vit(k)
 }
 A.vue=(p,x,cote)=>{
  const S=A.en,X=S?.X||0,T9=S?.E.T||2.6,o=S?{x:S.x,z:S.z,h:S.h,floor:S.sol}:p,u=clamp(X/T9),v=S?.E.vue?.(p,S,X,u)||{},r=P.cadre(o,{phi:-mix(.7,.36,ease(u)),D:mix(4.9,4.2,ease(u)),y:mix(.46,.72,u),f:39,cote,...v}),q=A.tremble||0
  if(v.oeil)r.p=v.oeil;if(v.but)r.c=v.but;if(v.haut)r.c[1]+=v.haut
  if(v.vers){r.c=[mix(r.c[0],v.vers[0],v.poids??1),mix(r.c[1],v.vers[1],v.poids??1),mix(r.c[2],v.vers[2],v.poids??1)]}
  if(q>.002){r.p[0]+=.12*q*sin(t*71);r.p[1]+=.12*q*sin(t*83+1);r.p[2]+=.12*q*sin(t*77+2)}return r
 }
 A.fin=p=>{const S=A.en;if(p)lacher(p);if(!S||p&&S.p!==p)return;S.E.fin?.(S.p,S);lacher(S.p);S.p.armed=S.arme;S.p.floor=level(S.p.x,S.p.z);S.p.cime9=null;A.en=null;A.tremble=0;A.jour=A.monde=1;if(stage)stage.lent=1;grains.fin()}
 const plomb={zenith:0x131a31,milieu:0x2c3757,bas:0x596079,halo:0x4d5980},clair={},teinteP=new T.Color()
 A.peindre=(jour=1,libre=1)=>{
  const n=libre?A.nuit||0:0,U=n>.004?skyDome?.material?.uniforms:null;if(U)for(const q in plomb)if(U[q]){(clair[q]??=new T.Color()).copy(U[q].value);U[q].value.lerp(teinteP.setHex(plomb[q]),n)}
  const nuit0=airs.uNight?.value;if(U)airs.uNight.value=max(nuit0,n*.8)
  const L=[hemi,sunMain,coolSun].filter(Boolean),avant=L.map(l=>l.intensity);L.forEach(l=>l.intensity*=jour*(libre?A.jour??1:1));animateCrowd();if(!parade.image())R.render(world,camera);L.forEach((l,i)=>l.intensity=avant[i]);if(U){airs.uNight.value=nuit0;for(const q in plomb)if(U[q])U[q].value.copy(clair[q])}
 }
 const levee=film([0,{w:0}],[.16,{w:0}],[.46,{a:[-.52,.3,-.34],b:[.46,1.0,-.26],l:[.05,1.36],c:{rx:.1,tx:.12}}],[1,{}])
 A.camp=(p,i)=>{p.retard9=i*.06};A.campPas=(p,x)=>poser(p,levee,x-(p.retard9||0))
 const grains={max:300,libre:0,A:null,m:null,fin(){this.vif=0;if(this.m)this.m.visible=false},vit(d){this.vif=max(0,(this.vif||0)-d);if(this.m)this.m.visible=this.vif>0},naitre(){},jette(){}}
 A.grains=grains
 if(riche){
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
  const liens=[]
  grains.suivre=fn=>{const P9=grains.A[0].array;let n=0;liens.forEach((l,i)=>{if(!l)return;const u=(t-l.de)/l.vie;if(u>=1){liens[i]=null;return}fn(l.s,u,l.x,l.y,l.z,(x,y,z)=>{P9[i*4]=x;P9[i*4+1]=y;P9[i*4+2]=z;n++})});if(n)grains.A[0].needsUpdate=true}
  grains.jette=(k,x,y,z,u,v,w,taille,vie,c=0xffffff,{angle=0,plus=1,dans=0,s}={})=>{const n=grains.libre,i=n*4;grains.libre=(n+1)%N;liens[n]=s===undefined?null:{s,x,y,z,de:t,vie};const L=[[x,y,z,t%3600+dans],[u,v,w,vie],[k,taille,alea(),angle],[...teinte(c),plus]];L.forEach((q,j)=>grains.A[j].array.set(q,i));for(const b of grains.A)b.needsUpdate=true;grains.vif=max(grains.vif||0,vie+dans)}
  grains.vit=d=>{grains.vif=max(0,(grains.vif||0)-d);m.visible=grains.vif>0;matiere.uniforms.uTemps.value=t%3600}
 }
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
{
 const A=apparat,P=presente,L=entrees9,{film,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}=A.outils
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},emblemeDe=p=>blasons[(p===a?myLook():p.look)?.blason]||blasons.croix
 const objets={},cacher=o=>{o.visible=false;return o},hexa9=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace),choc=(x,t0,h=.13,b=.22)=>x<t0?ease(1+(x-t0)/h):1-ease((x-t0)/b)
 const etoffe=(nx,ny,W,H)=>{
  const g=new T.BufferGeometry(),n=(nx+1)*(ny+1),I=[],U=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){U.push(i/nx,1-j/ny);if(i<nx&&j<ny){const q=j*(nx+1)+i;I.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const c=document.createElement('canvas');c.width=W;c.height=H;const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;const m=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide,transparent:true,alphaTest:.5}));m.frustumCulled=false;m.castShadow=true;world.add(cacher(m))
  return {m,g,c,map,nx,ny,pose(fn){const P9=g.attributes.position.array;let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++,k+=3){const q=fn(i/nx,j/ny);P9[k]=q[0];P9[k+1]=q[1];P9[k+2]=q[2]}g.attributes.position.needsUpdate=true;lisser(g)}}
 }
 const peindre=(o,p,{fanion=false,taille=.6,haut=.42}={})=>{
  const g=o.c.getContext('2d'),W=o.c.width,H=o.c.height,c=capeDe(p),b=emblemeDe(p),or=hexa9(c.hem??gold);g.clearRect(0,0,W,H);g.save();g.beginPath();if(fanion){g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*.99);g.lineTo(W/2,H*.8);g.lineTo(0,H*.99)}else g.rect(0,0,W,H);g.clip()
  g.fillStyle=hexa9(c.main);g.fillRect(0,0,W,H);if(c.second!==undefined&&c.second!==c.main){g.fillStyle=hexa9(c.second);if(fanion)g.fillRect(W/2,0,W/2,H);else for(const x of [0,W*.5])g.fillRect(x,0,W*.25,H)}
  const e=W*.045;g.lineWidth=e;g.strokeStyle=or;g.lineJoin='miter';g.beginPath();if(fanion){g.moveTo(e*.9,-e);g.lineTo(e*.9,H*.955);g.lineTo(W/2,H*.755);g.lineTo(W-e*.9,H*.955);g.lineTo(W-e*.9,-e)}else{g.moveTo(-e,H-e*1.2);g.lineTo(W+e,H-e*1.2)}g.stroke()
  const n=b.art.length,q=W*taille*(fanion?1:.36)/n,x0=W/2-q*n/2,y0=H*haut-q*n/2;if(!armorial12.coller(g,b.art,x0-q*.4,y0-q*.4,q*(n+.8),{drap:c.main}))for(const [d,k] of [[q*.18,'#0005'],[0,hexa9(b.color)]]){g.fillStyle=k;for(let y=0;y<n;y++)for(let x=0;x<b.art[y].length;x++)if(b.art[y][x]==='#')g.fillRect(x0+x*q+d-.4,y0+y*q+d-.4,q+.8,q+.8)}
  g.restore();o.map.needsUpdate=true
 }
 A.broder=function*(cle,look){const o=cle==='banniere'?[256,.6]:cle==='cape'?[512,.62*.36]:null,b=blasons[look?.blason]||blasons.croix,c=wares.cape.items[look?.cape],n=b.art.length;if(o&&c&&b.art.dessin)yield* armorial12.broder(b.art,armorial12.finesse(o[0]*o[1]/n*(n+.8)),{drap:c.main})}
 const naitre={
  tambour(){const M=new Mason();M.lathe(0,0,0,[[.30,0],[.36,.05],[.40,.3],[.40,.42],[.36,.68],[.33,.74]],0x9a2a22,0,22);for(let i=0;i<11;i++){const h=i*tau/11,k=h+tau/22;for(const [u,v] of [[h,k],[k,h+tau/11]])M.strand([[.385*sin(u),u===h?.67:.07,.385*cos(u)],[.415*sin((u+v)/2),.37,.415*cos((u+v)/2)],[.385*sin(v),v===k?.07:.67,.385*cos(v)]],[.012,.012,.012],0xf2e2bc,0,4)}
   for(const y of [.05,.69])M.lathe(0,y,0,[[.375,-.045],[.41,-.03],[.41,.03],[.375,.045]],0xe5a93c,4,22);M.lathe(0,.72,0,[[.372,0],[.36,.035],[0,.05]],0xf4e6c8,0,22);M.lathe(0,-.02,0,[[.0,0],[.3,0],[.3,.03]],0x5a3320,3,18);for(let i=0;i<3;i++){const h=i*tau/3+.5;M.cyl(.27*sin(h),-.06,.27*cos(h),.035,.045,.14,0x6a3d24,3,7)}const g=cacher(group(world));M.build(g);objets.tambour=g
   objets.mailloches=[0,1].map(()=>{const N9=new Mason();N9.cyl(0,0,-.17,.017,.021,.44,0xc99a5c,3,7,{rx:PI/2});N9.ball(0,0,-.41,.072,.072,.085,0xf3e4c4,0,10);const q=cacher(new T.Group());N9.build(q);world.add(q);return q})},
  banniere(){const M=new Mason();M.cyl(0,1.64,0,.028,.036,3.3,0x8a5a34,3,9);M.lathe(0,3.28,0,[[.05,-.03],[.062,.02],[.03,.07],[.055,.12],[0,.3]],0xf0b848,4,9);M.cyl(0,3.08,-.02,.02,.02,1.22,0x8a5a34,3,7,{rz:PI/2});for(const f of [-1,1])M.ball(f*.63,3.08,-.02,.045,.045,.045,0xf0b848,4,8);M.lathe(0,0,0,[[0,-.22],[.04,-.02],[.045,.1]],0x5a5866,0,7);const g=cacher(group(world));M.build(g);objets.mat=g;objets.drapeau=etoffe(12,14,256,384)},
  manteau(){objets.manteau=etoffe(26,16,512,320)},
  socle(){const M=new Mason();M.lathe(0,0,0,[[.98,0],[1.0,.07],[.86,.12],[.8,.3],[.9,.36],[.92,.43],[0,.43]],0xcbbf9f,2,16);M.lathe(0,.2,0,[[.832,-.05],[.85,0],[.832,.05]],0xb3a582,2,16);const g=cacher(group(world));M.build(g);objets.socle=g
   const f=new T.IcosahedronGeometry(.1,0),q=f.attributes.position;for(let i=0;i<q.count;i++){const s=1+.5*sin(q.getX(i)*61+q.getY(i)*47+q.getZ(i)*83);q.setXYZ(i,q.getX(i)*s,q.getY(i)*s*.72,q.getZ(i)*s*.9)}f.computeVertexNormals()
   const m=new T.InstancedMesh(f,new T.MeshLambertMaterial({color:0xcdc2a6,flatShading:true}),64);m.frustumCulled=false;m.castShadow=true;m.count=0;world.add(cacher(m));objets.eclats=m},
  corbeaux(){
   const P9=[],N9=[],K9=[],I=[],A9=[],noir=[.020,.022,.036],encre=[.010,.011,.020],corne=[.36,.26,.12],clair9=[1,.80,.36],pt=(x,y,z,n=[0,1,0],c=noir,e=0)=>{const l=hypot(...n)||1;P9.push(x,y,z);N9.push(n[0]/l,n[1]/l,n[2]/l);K9.push(...c);A9.push(e);return P9.length/3-1},tri=(...k)=>I.push(...k)
   const tour9=(L,c)=>{let was=null;for(const [z,r,y=0] of L){const now=[];for(let k=0;k<=9;k++){const h=k*tau/9;now.push(pt(sin(h)*r,y+cos(h)*r*.92,z,[sin(h),cos(h),z<-.18?-.8:z>.1?.5:-.1],typeof c==='function'?c(z,h):c))}if(was)for(let k=0;k<9;k++)tri(was[k],now[k],was[k+1],was[k+1],now[k],now[k+1]);was=now}}
   tour9([[-.238,.036,.034],[-.215,.066,.036],[-.17,.090,.034],[-.12,.086,.022],[-.06,.090,.002],[.01,.106,-.014],[.08,.090,-.008],[.135,.052,.004],[.165,.020,.010]],(z,h)=>cos(h)<-.2?encre:noir);tour9([[-.345,.002,.010],[-.29,.020,.024],[-.225,.036,.032]],corne)
   for(const f of [-1,1]){const c0=pt(f*.080,.060,-.196,[f,.3,-.7],clair9);let was=null;for(let k=0;k<=7;k++){const h=k*tau/7,q=pt(f*(.074-.010*cos(h)),.060+.027*cos(h),-.194-.027*sin(h)+.004,[f,.3,-.7],clair9);if(was!==null)f>0?tri(c0,was,q):tri(c0,q,was);was=q}}
   {const q0=pt(0,.024,.12),L=[-.105,-.054,0,.054,.105].map((x,k)=>pt(x,.012,.335-.03*abs(k-2)));for(let k=0;k<4;k++)tri(q0,L[k],L[k+1]);const b0=pt(0,.012,.12,[0,-1,0],encre),M9=[-.105,-.054,0,.054,.105].map((x,k)=>pt(x,.002,.335-.03*abs(k-2),[0,-1,0],encre));for(let k=0;k<4;k++)tri(b0,M9[k+1],M9[k])}
   for(const f of [-1,1])for(const [dessus,c] of [[1,noir],[0,encre]]){
    const n=[0,dessus?1:-1,0],y=dessus?.030:.020,v=(x,z,e)=>pt(f*x,y,z,[f*.25*(e>1?1:.4),n[1],-.2],c,e),face=(a0,b0,c0)=>(f>0)===!!dessus?tri(a0,c0,b0):tri(a0,b0,c0)
    const a0=v(.045,-.10,1),b0=v(.045,.085,1),a1=v(.15,-.135,1),b1=v(.15,.105,1),a2=v(.26,-.13,1.4),b2=v(.26,.115,1.4),a3=v(.36,-.085,2),b3=v(.33,.10,2);for(const [p0,p1,p2,p3] of [[a0,a1,b0,b1],[a1,a2,b1,b2],[a2,a3,b2,b3]]){face(p0,p1,p2);face(p1,p3,p2)}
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
 L.foule={name:'Salut à la foule',price:60,note:'Un tour sur toi, les bras au ciel, et les gradins lancent des fleurs.',T:3.3,bref:1.1,
  film:film([0,{w:0}],[.34,{a:[-.74,1.04,-.12],b:[.7,1.06,-.14],l:[-.5,1.25],c:{rx:.12,tx:.2}}],[2.2,{}],[2.6,{a:[-.34,.3,-.42],b:[.88,.34,-.06],l:[-1.35,.5],c:{rx:-.32,tx:-.14,py:-.05,bas:.05},s:[-.02,.16,.04,-.2]}],[3,{}],[3.3,{w:0,c:{rx:0,tx:0,py:0,bas:0}}]),
  pas(p,S,X){p.h=S.h+tau*etape(.3,2.2,X);S.une('fleurs',.2,()=>{if(riche)fumees.fleurs?.(S.x,S.z,{n:70,duree:.9,rayon:2.1});cheer(1.3)});S.une('ola',.5,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});clameur(1.4)
   if(p.mise9&&X>.3&&X<2.3){const w=sin(X*11)*.13;p.mise9.a[0]-=w*.7;p.mise9.b[0]+=w*.7;p.mise9.a[1]+=abs(w)*.4;p.mise9.b[1]+=abs(w)*.4}},
  vue:(p,S,X,u)=>({phi:mix(-1.1,-.3,ease(u)),D:mix(5.6,4.6,ease(u)),y:mix(.5,1.5,ease(u)),f:41})}
 const temps=[.5,.92,1.34,1.55,1.76,2.32]
 L.tambour={name:'Tambour de guerre',price:90,note:'Six coups. Au dernier, toute l\u2019arène tape du pied.',T:3.4,bref:.85,
  debut(p,S){p.armed=false;const o=objets.tambour;if(!o)return;const [x,z]=devant(S,0,.86);o.position.set(x,level(x,z)+.1,z);o.visible=true;S.o=[x,z];objets.mailloches.forEach((m,i)=>{m.visible=true;p.hands[i].hand.add(m)})},
  film:film([0,{a:[-.2,.62,-.62],b:[.2,.62,-.62],c:{rx:-.05}}],[2.7,{}],[2.95,{a:[-.62,1.0,-.2],b:[.5,1.04,-.26],l:[0,1.4],c:{rx:.16,tx:.16}}],[3.4,{}]),
  pas(p,S,X,d){let q=[0,0];temps.forEach((k,i)=>{const v=choc(X,k)*(abs(X-k)<.24?1:0);if(i===5)q=q.map(o=>max(o,v));else q[i%2]=max(q[i%2],v)
    S.une('coup'+i,k,()=>{boum(i===5?66:88+(i%2)*10,i===5?.55:.36,i===5?.8:.42);secousse(i===5?1.3:.6);clameur(i===5?1.5:.9);if(S.o){onde(S.o[0],S.o[1],i===5?3.2:1.5,.7);poussiere(S.o[0],S.o[1],{n:i===5?16:6,v:i===5?3:1.6,taille:.3,haut:.4,rayon:.4})}if(i===5)cheer(1.5)})})
   const me=p.mise9;if(me&&X<2.62){me.a[1]-=.36*q[0];me.b[1]-=.36*q[1];me.py=-.04*max(...q);me.rx=-.06-.1*max(...q);me.ry=.1*(q[0]-q[1]);me.tx=.1-.12*max(...q)}objets.mailloches?.forEach((m,i)=>m.rotation.set(mix(.75,-.42,q[i]),i?.12:-.12,0))
   S.une('arme',2.72,()=>{p.armed=S.arme;objets.mailloches?.forEach(cacher);tone(1320,1290,.6,'sine',.05)});S.n=temps.filter(k=>X>=k).length},
  vue:(p,S,X)=>{const n=S.n||0,k=n?choc(X,temps[n-1],.01,.3):0;return {phi:[-.62,-.5,-.66,-.42,-.56,-.34,-.4][n],D:5.4-.16*n-.16*k,y:.62+.06*n,vise:1.26,f:39}},
  fin(p){if(objets.tambour)cacher(objets.tambour);objets.mailloches?.forEach(m=>{cacher(m);world.add(m)})}}
 const appuis=[.5,1.06,1.62,2.18]
 L.geant={name:'Pas de géant',price:120,note:'Vu du sable, chaque pas fait trembler la lice.',T:3.1,bref:1.02,
  debut(p,S){S.la=0;S.allee=0;const n=appuis.filter(k=>S.t0<k-.2).length,[x,z]=devant(S,0,-.86*n);S.n=n;P.poser(p,x,z,S.h)},
  film:film([0,{a:[-.74,.02,-.12],b:[.76,.0,-.1],l:[-1.1,-.42],c:{rx:-.03}}],[2.2,{}],[2.62,{a:[-.86,.52,.06],b:[.88,.52,.04],l:[-.9,.6],c:{rx:.2,tx:.24,py:.03}}],[3.1,{}]),
  pas(p,S,X,d){const L4=appuis.slice(4-S.n),u=L4.reduce((s,k)=>s+etape(k-.34,k,X),0)*.86,g=min(u-S.allee,.86*S.n-S.allee);if(g>0){move(p,S.h,g);S.allee+=g}
   L4.forEach((k,i)=>S.une('pas'+i,k,()=>{boum(58-3*i,.5,.62);secousse(.9+.15*i);onde(p.x,p.z,1.7+.3*i,.7);poussiere(p.x,p.z,{n:12,v:2.4,taille:.42,force:.55,haut:.5,rayon:.3});foley(420,90,.35,.3)}))
   const k=L4.findIndex(q=>X<q),v=L4.reduce((s,q)=>max(s,abs(X-q)<.3?choc(X,q,.2,.28):0),0),me=p.mise9;if(me){me.py-=.06*v;me.rz=(k%2?1:-1)*.09*(X<2.2?1:0)*(1-v);me.bas=.05*v}S.une('cri',2.4,()=>{tone(120,74,.55,'sawtooth',.05);tone(92,60,.6,'triangle',.16);cheer(1.3);clameur(1.4)})},
  vue(p,S,X){const k=S.bleu?1:-1,[x,z]=devant(S,.72*k,2.75),y=level(x,z)+.2,dx=p.x-x,dz=p.z-z,haut=clamp((1.2-camera.aspect)/.75),c=-k*(1-haut)*.36*.577*min(camera.aspect,1.75);return {oeil:[x,y,z],but:[p.x-dz*c,p.floor+mix(1.05,1.62,etape(1,2.6,X)),p.z+dx*c],f:60}}}
 L.petales={name:'Pluie de pétales',price:130,note:'Un tourbillon de pétales, aux couleurs de ta cape.',T:3.1,bref:1,
  film:film([0,{w:0}],[.6,{a:[-.42,.5,-.62],b:[.66,-.08,-.06],l:[-1.0,-.75],c:{ry:.12,tx:-.12,ty:.2}}],[1.75,{}],[2.1,{v:1,a:[-.74,.98,-.18],b:[.68,1.02,-.2],l:[-.15,1.38],c:{ry:0,rx:.16,tx:.2,ty:0}}],[2.75,{}],[3.1,{w:0,c:{rx:0,tx:0}}]),
  debut(p,S){const c=capeDe(p);S.teintes=[c.main,c.second??c.main,0xfff4f2,0xf6b9c8,c.hem??0xffd98a]},
  pas(p,S,X,d){p.h=S.h+.5*sin(PI*clamp(X/2));S.reste=(S.reste||0)+d*64;const y=S.sol;if(X<1.95)while(S.reste>1){S.reste--;grains.jette(2,S.x,y+alea(.05,.5),S.z,alea(.5,1.0),alea(.65,1.35),alea(2.3,3.7),alea(.05,.088),1.75,S.teintes[floor(alea(5))],{angle:alea(tau),plus:alea(1.3,2.5)})}
   [784,988,1175,1568].forEach((f,i)=>S.une('note'+i,.2+.17*i,()=>tone(f,f*.998,.7,'sine',.045)));S.une('gerbe',2.0,()=>{for(let i=0;i<64;i++){const h=alea(tau),v=alea(1.6,4.6);grains.jette(5,S.x,y+alea(.6,2),S.z,sin(h)*v,alea(.4,3.2),cos(h)*v,alea(.05,.09),alea(1.1,2),S.teintes[i%5])}foley(2600,900,.5,.16);tone(1175,1760,.4,'sine',.06);cheer(1.1)});clameur(1.1)},
  vue:(p,S,X,u)=>({phi:mix(-.95,-.3,ease(u)),D:mix(5.2,4.5,ease(u)),y:mix(.9,1.25,u),f:39})}
 L.banniere={name:'Porte-bannière',price:150,note:'Tu plantes ta bannière dans le sable : tes couleurs, ton emblème.',T:3.3,bref:1.05,
  debut(p,S){S.cote=S.bleu?1:-1;p.armed=false;if(!objets.mat)return;peindre(objets.drapeau,p,{fanion:true});const [x,z]=devant(S,S.cote*1.02,.1);S.o=[x,z];objets.mat.visible=objets.drapeau.m.visible=true;objets.mat.rotation.y=S.h},
  film:film([0,{a:[-.54,.1,-.3],b:[.54,.1,-.3]}],[1.6,{}],[1.95,{v:1,a:[-.6,.1,-.3],b:[.24,.9,-.46],l:[.16,1.42],c:{rx:.12,tx:.14}}],[2.75,{}],[3.3,{w:0,c:{rx:0,tx:0}}]),
  pas(p,S,X,d){
   const k=S.cote,leve=.62*ease(X/.4)*(1-ease((X-.52)/.12)),me=p.mise9,m=objets.mat;if(me&&X<1.75){const y=.72+leve*.8,q=k>0?'b':'a';me[q]=[k*.86,y,-.26];if(X<.75)me[k>0?'a':'b']=[k*.62,y-.42,-.36];me.rx=-.1*choc(X,.62,.14,.3);me.bas=.12*choc(X,.62,.14,.3)*(X<1.2?1:0);me.ry=-k*.16}
   S.une('plante',.64,()=>{boum(80,.42,.5);secousse(.9);if(S.o){onde(S.o[0],S.o[1],1.9,.7);poussiere(S.o[0],S.o[1],{n:16,v:2.2,taille:.36,haut:.8})}cheer(1.1)});S.une('claque',.92,()=>{foley(900,240,.34,.3);foley(500,160,.5,.2)});S.une('arme',1.7,()=>{p.armed=S.arme;tone(1320,1290,.6,'sine',.05)});clameur(X>.6?1.3:.6)
   if(!m||!S.o)return;const y0=level(...S.o)+leve+(X<.64?.12:0);m.position.set(S.o[0],y0,S.o[1]);const chute=etape(.72,1.3,X),cx=cos(S.h),sx=sin(S.h);objets.drapeau.pose((u,v)=>{const x=(u-.5)*1.14,w=v*chute,o=((.045+.11*v)*(1+sin(X*5.2-v*3.6+u*2.2))+.08*v*(1+sin(X*3.1)))*chute,y=y0+3.04-1.72*w-.02*sin(u*PI*4)*(1-chute),f=-.075-o-.035*(1-chute)*(1+cos(v*40));return [S.o[0]+x*cx-f*-sx,y,S.o[1]-x*sx+f*cx]})},
  vue:(p,S,X,u)=>({phi:mix(-.5,-.24,ease(u)),D:mix(5.9,5.3,ease(u)),y:mix(.5,.9,u),vise:1.5,cote:(S.bleu?-1:1)*.66,f:43}),
  fin(){if(objets.mat){cacher(objets.mat);cacher(objets.drapeau.m)}}}
 const profil=v=>v<.07?.03+4.4*v:v<.2?.34+.5*(v-.07):v<.3?.405-.4*(v-.2):v<.46?.365+2.1*(v-.3)*(1-.35*(v-.3)/.16):.62+.4*(v-.46)
 L.cape={name:'Le manteau jeté',price:180,note:'Une silhouette sous un grand manteau. Puis le manteau s\u2019envole.',T:3,bref:.55,
  debut(p,S){if(!objets.manteau)return;peindre(objets.manteau,p,{taille:.62,haut:.66});objets.manteau.m.visible=true;S.cache=1},
  film:film([0,{a:[-.62,.08,-.14],b:[.6,.2,-.04],l:[0,1.62],c:{rx:-.1,tx:-.2}}],[1.02,{}],[1.32,{v:1,a:[-.78,.92,-.14],b:[.82,1.0,-.06],l:[-.5,1.2],c:{rx:.18,tx:.18}}],[1.95,{}],[2.35,{a:[-.6,.12,-.3],b:[.6,.2,-.4],l:[-.6,.3],c:{rx:0,tx:0}}],[3,{w:0}]),
  pas(p,S,X,d){
   S.une('leve',.72,()=>foley(700,1700,.24,.3));S.une('parait',.84,()=>{S.cache=0;p.cape.reset?.()});S.une('vole',.95,()=>{foley(1500,260,.5,.34);cheer(1.2);secousse(.4)});clameur(X>.8?1.35:.35);if(riche)p.root.visible=!S.cache||!objets.manteau;p.shadow.visible=true
   const o=objets.manteau;if(!o)return;o.m.visible=X<1.75;if(X>=1.75)return
   const k=ease((X-.72)/.2),m=clamp((X-.8)/.86),M2=m*m*(1.7-.7*m),cx=cos(S.h),sx=sin(S.h),px=1.95*M2,py=1.35+2.5*sin(PI*.62*M2)*M2,pz=-4.7*M2,souffle=1+.018*sin(X*7)
   o.pose((u,v)=>{const w=(u*2-1),h=w*PI,r=profil(v)*souffle*(1+.055*v*cos(h*8+v*3)),x0=sin(h)*r,y0=2.5-2.47*v,z0=-cos(h)*r*(v<.2?1.02:.95)-.02,n=sin(X*13+v*5+w*3),x1=px+w*1.5+.14*n*v,y1=py+(.5-v)*2.3+.16*sin(X*11+w*4),z1=pz-1.15+.22*sin(X*9-v*4+w*2.4)-.3*(1-w*w)*(1-m),x=mix(x0,x1,k),y=max(S.sol+.02-S.sol,mix(y0,y1,k)),z=mix(z0,z1,k);return [S.x+x*cx+z*sx,S.sol+y,S.z-x*sx+z*cx]})},
  vue:(p,S,X,u)=>({phi:mix(-.5,-.38,ease(u)),D:mix(5.2,4.7,ease((X-.7)/1.4)),y:mix(.7,1.05,u)}),
  fin(p){if(objets.manteau)cacher(objets.manteau.m);p.root.visible=true}}
 L.compagnon={name:'À deux',price:200,note:'Ton compagnon bondit par-dessus le sable et te rejoint.',T:3.4,bref:.5,
  debut(p,S){p.armed=false;const q=p===a?pals.get(a):null;S.q=q&&q.kind!=='seul'?q:null;if(S.q)S.q.joy=0},
  film:film([0,{w:0}],[.9,{w:0,c:{ty:0}}],[1.3,{a:[-.6,.05,-.2],b:[.5,-.1,-.42],c:{bas:.26,rx:-.24,ry:-.2,tx:-.02,ty:-.3},s:[-.04,-.26,.06,.3]}],[2.15,{}],[2.6,{a:[-.62,.14,-.3],b:[.46,1.0,-.28],l:[.02,1.36],c:{bas:0,rx:.1,ry:0,tx:.12,ty:0},s:[0,0,0,0]}],[3.4,{}]),
  pas(p,S,X,d){
   S.une('arme',2.3,()=>{p.armed=S.arme;tone(1320,1290,.6,'sine',.05)});clameur(X>1?1.3:.6);const me=p.mise9;if(me&&X>1.3&&X<2.2)me.b[1]+=.04*sin(X*15);const q=S.q;if(!q){S.une('siffle',.3,()=>tone(1400,2100,.22,'sine',.06));return}
   const vole=flyers.includes(q.kind),B=q.bete,cote=S.bleu?-1:1;if(me&&cote<0&&X<2.3){const k=me.a;me.a=[-me.b[0],me.b[1],me.b[2]];me.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])me[j]*=-1;if(me.s)me.s=[me.s[2]*-1,me.s[3],me.s[0]*-1,me.s[1]]}let s,f,y=0;if(X<1.22){const u=clamp((X-.12)/.72),k=ease((X-.62)/.6);s=mix(-cote*3.3,-cote*1.15,u);f=mix(1.7,1.2,u);s=mix(s,cote*.98,k);f=mix(f,.62,k);y=k>0&&k<1?1.05*sin(PI*k):0}else{s=cote*.98;f=.62}
   if(vole){const w=1-ease((X-.2)/1.1);s=cote*mix(.98,2.6*cos(X*4),w);f=.62+2.0*sin(X*4)*w;y=1.7*w}
   const [x,z]=devant(S,s,f),x0=q.x,z0=q.z;q.x=x;q.z=z;q.y=level(x,z)+y;const v=hypot(x-x0,z-z0)/max(d,.001);q.h+=angleDiff(X<1.18?atan2(x0-x,z0-z):X<2.2?angle(q,p):S.h-cote*.2,q.h)*min(1,d*(X<1.18?14:6));S.une('saute',.64,()=>{foley(900,1500,.16,.12)});S.une('pose',1.22,()=>{poussiere(x,z,{n:9,v:1.5,taille:.24});q.joy=1.4;cheer(1.2);S.pattes=2})
   if(S.pattes&&B?.pieds){S.pattes--;B.vol=0;for(const f of B.pieds){f.x=null;f.u=null}}
   if(B){const w=B.veut;w.vol=y>.12?1:0;w.assis=X>1.9&&X<9?1:0;w.couche=w.dodo=0;w.joie=X>1.2&&X<2.4?1:0;B.calme=B.sage=false;B.vise=X>2.3?oeillade9(B,...camera.position):oeillade9(B,p.x,p.floor+1.5,p.z)}
   q.g.visible=true;q.g.position.set(q.x,q.y+(X>1.25&&X<2.1&&!vole?.12*abs(sin(X*11)):0),q.z);q.g.rotation.set(0,q.h,0);q.gait.uGait.value.set((q.step=(q.step||0)+v*d*5),min(.7,v*.2),.4,0)},
  vue:(p,S,X,u)=>({phi:mix(-.42,-.3,ease(u)),D:mix(5.2,4.5,ease(u)),y:mix(.5,.85,u),vise:1.16,cote:(S.bleu?-1:1)*.5,f:41}),fin(){}}
 L.flammes={name:'Lame de feu',price:240,note:'Ton arme s\u2019embrase, de la garde à la pointe.',T:3.4,bref:.75,
  film:film([0,{w:0}],[.42,{a:[-.64,-.02,-.16],b:[.5,.5,-.56],l:[.12,1.3],c:{ry:-.12,tx:.02,ty:-.3}}],[1.24,{c:{tx:.16}}],[1.55,{a:[-.62,.16,-.2],b:[.42,1.04,-.24],l:[.05,1.4],c:{ry:0,rx:.14,tx:.2,ty:-.1}}],[2.05,{}],[2.3,{v:1,b:[.3,.2,-.86],l:[.2,-.3],c:{rx:-.3,ry:.24,bas:.12,tx:.12,ty:0},s:[0,.2,0,-.32]}],[2.75,{}],[3.4,{b:[.6,.3,-.44],l:[-.34,.62],c:{rx:0,ry:0,bas:0,tx:.04},s:[0,0,0,0]}]),
  pas(p,S,X,d){
   const front=etape(.5,1.2,X);if(!p.armed)return;p.flash=front>.02?.13+.04*sin(X*31)+(X>2.2&&X<2.4?.2:0):0
   S.une('siffle',.5,()=>{foley(3400,900,.7,.2);tone(300,900,.6,'sawtooth',.018)});S.une('gerbe',1.5,()=>{foley(600,200,.6,.36);cheer(1.2);for(let i=0;i<34;i++){const q=bout(p,alea(.3,1));grains.jette(1,q.x,q.y,q.z,alea(-1.3,1.3),alea(.6,2.8),alea(-1.3,1.3),alea(.018,.036),alea(.8,1.7),0xff8a2a)}});S.une('fend',2.12,()=>{foley(2600,300,.3,.4);foley(500,160,.5,.3);secousse(.5)});clameur(X>1.4?1.4:.8)
   S.reste=(S.reste||0)+d*(X>2.05&&X<2.45?330:250)*front;while(S.reste>1){S.reste--;S.s=alea(0,front);const q=bout(p,S.s),k=S.reste%5<1;if(k)grains.jette(1,q.x,q.y,q.z,alea(-.35,.35),alea(.5,1.5),alea(-.35,.35),alea(.014,.028),alea(.5,1.1),0xff9a3a);else grains.jette(0,q.x,q.y+.03,q.z,alea(-.1,.1),alea(.35,.95),alea(-.1,.1),alea(.11,.21),alea(.26,.5),0xffffff,{s:S.s})}
   grains.suivre?.((s,u,x0,y0,z0,poser)=>{const q=bout(p,s),k=.45*u;poser(mix(q.x,x0,k),mix(q.y+.03,y0,k),mix(q.z,z0,k))})
   S.lueur=(S.lueur||0)-d;if(front>.1&&S.lueur<0){S.lueur=.07;const q=bout(p,.55);grains.jette(4,q.x,q.y,q.z,0,0,0,.8,.2,0x4a1804)}},
  vue:(p,S,X,u)=>({phi:mix(-.3,-.62,ease(u)),D:X>2.1?5.0-.3*etape(2.1,2.3,X):mix(5.1,4.8,u),y:mix(.95,.7,ease(u)),vise:1.34,f:38}),fin(p){p.flash=0}}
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
 const IMPACT=.82
 L.ciel={name:'Tombé du ciel',price:320,note:'Un point dans le ciel. Puis toi, et le sable tremble.',T:3.2,bref:.2,dit:.98,
  debut(p,S){p.floor=S.sol+16},
  film:film([0,{a:[-.86,.98,.12],b:[.74,1.1,.1],l:[.3,1.2],c:{rx:.06,tx:-.3}}],[IMPACT,{v:1,a:[-.66,.5,.24],b:[.36,-.2,-.5],l:[-.2,-.62],c:{bas:.34,rx:-.5,tx:-.1},s:[-.06,-.26,.08,.3]}],[1.4,{}],[2.0,{a:[-.56,.12,-.3],b:[.6,.1,-.36],l:[-.4,.3],c:{bas:0,rx:.04,tx:.1},s:[0,0,0,0]}],[2.4,{b:[.44,1.02,-.26],l:[.04,1.38],c:{rx:.12,tx:.14}}],[3.2,{}]),
  pas(p,S,X,d){const q=clamp(X/IMPACT);p.floor=X<IMPACT?S.sol+16*(1-q*q):S.sol;S.une('chute',.12,()=>foley(300,2400,.62,.2))
   S.une('choc',IMPACT,()=>{boum(48,.62,.9);boum(96,.4,.4);foley(260,60,.8,.6);secousse(1.7);onde(S.x,S.z,3.6,.9);onde(S.x,S.z,1.7,.8);poussiere(S.x,S.z,{n:30,v:4.6,taille:.62,force:.7,haut:1,rayon:.5,vie:1.4});if(riche)fumees.eclats?.(S.x,S.sol+.1,S.z,0,{n:20,v:3.4,ouvert:tau,taille:.08,teinte:fumees.teintes?.pierre,sol:.1});cheer(1.7);clameur(1.5);const m=cracks[0];if(m){m.visible=true;m.position.set(S.x,S.sol+.036,S.z);m.rotation.set(0,alea(6),0);m.scale.setScalar(1.5);m.material.opacity=.85}});if(X<IMPACT)tribunes.chut=1;else tribunes.chut=0},
  vue(p,S,X,u){const h=X<IMPACT?p.floor-S.sol:0;return {phi:mix(-.66,-.4,ease(u)),D:mix(5.6,4.7,etape(.9,2.6,X)),y:mix(.34,.9,etape(1,2.6,X)),f:mix(46,40,etape(.5,1.2,X)),haut:h*.97}},
  fin(){if(cracks[0])cracks[0].visible=false}}
 const FOUDRE=1.16
 function tracer(x,y,z,X,Y,Z){
  const g=objets.eclair.geometry,Q=g.attributes.position.array,K9=g.attributes.color.array,r=camera.getWorldDirection(V()),dx=-r.z,dz=r.x,L9=hypot(dx,dz)||1,ux=dx/L9,uz=dz/L9;let n=0;Q.fill(0)
  const brin=(a9,b9,k,large,ecart)=>{let p0=a9;for(let i=1;i<=k;i++){const u=i/k,e=i<k?ecart*(1-u*.6):0,q=[mix(a9[0],b9[0],u)+ux*alea(-e,e),mix(a9[1],b9[1],u)+alea(-e,e)*.4,mix(a9[2],b9[2],u)+uz*alea(-e,e)];for(const [w9,c9] of [[large*3.2,[.035,.07,.22]],[large*1.5,[.16,.3,.8]],[large*.62,[1.2,1.25,1.4]]]){const w=w9*(1-.35*u);if(n+18>Q.length)return;for(let j=0;j<18;j++)K9[n+j]=c9[j%3];Q.set([p0[0]-ux*w,p0[1],p0[2]-uz*w,q[0]-ux*w,q[1],q[2]-uz*w,p0[0]+ux*w,p0[1],p0[2]+uz*w,p0[0]+ux*w,p0[1],p0[2]+uz*w,q[0]-ux*w,q[1],q[2]-uz*w,q[0]+ux*w,q[1],q[2]+uz*w],n);n+=18}if(large>.05&&i>2&&i<k-1&&Math.random()<.5)brin(q,[q[0]+ux*alea(-3,3),q[1]-alea(1.2,3.4),q[2]+uz*alea(-3,3)],4,.036,.4);p0=q}}
  brin([x,y,z],[X,Y,Z],14,.1,.72);g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
 }
 L.foudre={name:'L\u2019orage',price:380,note:'Le ciel se ferme. L\u2019éclair choisit ton arme.',T:3.3,bref:.55,
  film:film([0,{w:0}],[.75,{a:[-.7,.3,.02],b:[.42,1.12,-.16],l:[.04,1.46],c:{rx:.18,tx:.3,bas:.04},s:[-.05,.1,.05,-.12]}],[1.75,{}],[2.05,{v:1,a:[-.74,.5,-.1],b:[.62,.3,-.5],l:[-.3,.34],c:{rx:-.14,tx:.06,bas:.12},s:[-.04,-.2,.04,.26]}],[2.8,{}],[3.3,{w:0,c:{rx:0,tx:0,bas:0},s:[0,0,0,0]}]),
  pas(p,S,X,d){
   const n=.86*etape(0,.7,X)*(1-etape(1.8,2.9,X)),e=max(X>FOUDRE&&X<FOUDRE+.09?1:0,X>FOUDRE+.16&&X<FOUDRE+.24?.7:0,X>FOUDRE+.34&&X<FOUDRE+.38?.45:0);A.nuit=n;A.jour=mix(1,.42,n)+1.5*e;S.une('gronde',.15,()=>{tone(58,44,1.1,'sawtooth',.05);foley(130,70,1.1,.34)})
   const q=p.armed?bout(p,1):V(S.x,S.sol+2.5,S.z),m=objets.eclair;if(m){m.visible=e>0;if(e>0){S.i=(S.i||0)-d;if(S.i<=0){S.i=.045;tracer(q.x+alea(-1.6,1.6),q.y+13,q.z+alea(-1.6,1.6),q.x,q.y,q.z)}m.material.opacity=.55+.45*e}}
   S.une('foudre',FOUDRE,()=>{foley(4200,300,.5,.7);boum(70,.6,1);foley(700,90,1.2,.5);secousse(1.4);cheer(1.6);clameur(1.5);if(riche)fumees.etincelles?.(q.x,q.y,q.z,0,{n:34,v:7,ouvert:tau,taille:.024});onde(S.x,S.z,2.6,.8);poussiere(S.x,S.z,{n:14,v:3,taille:.42})});if(X>FOUDRE&&X<2.7&&p.armed){S.reste=(S.reste||0)+d*58;while(S.reste>1){S.reste--;const o=bout(p,alea());grains.jette(alea()<.5?1:0,o.x,o.y,o.z,alea(-.7,.7),alea(-.3,.9),alea(-.7,.7),alea(.02,.06),alea(.1,.26),0x5aa0ff)}S.l=(S.l||0)-d;if(S.l<0){S.l=.08;const o=bout(p,.6);grains.jette(4,o.x,o.y,o.z,0,0,0,.9,.16,0x1c4a9a)}}},
  vue:(p,S,X,u)=>({phi:mix(-.46,-.3,ease(u)),D:mix(6.1,4.6,etape(1.3,2.7,X)),y:mix(.3,.85,etape(1.3,2.7,X)),vise:mix(2.3,1.36,etape(1.4,2.5,X)),f:mix(50,42,etape(1.3,2.7,X))}),
  fin(){if(objets.eclair)cacher(objets.eclair);A.nuit=0;A.jour=1}}
 const REVEIL=1.62,gris=[0xc6bca4,0xb0a68e,0xb9af97,0xc2b89f,0xbdb39b,0xaea48c];let marbre9=null
 L.statue={name:'La statue s\u2019éveille',price:450,note:'Tout le monde a cru à une statue. Elle ouvre les yeux.',T:3.9,bref:1,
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
//@@
