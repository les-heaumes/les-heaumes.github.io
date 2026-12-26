// Les Heaumes : 24 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ interieurs.js
'use strict'
// Les intérieurs. Un par foyer, et chacun raconte ses gens : le plan, la hauteur, les matières, les manies. Rien n'est bâti ici :
// logements.js appelle « meuble » quand on pousse la porte. Repère : milieu de la salle, la porte au sud (z négatif), l'œil au sud.
// places : où se tient chacun quand il est là [x, z, cap, geste, assise]. lits : [x, z, cap, hauteur]. regards : ce que l'on peut examiner.
const interieurs7={}
const meubler={
 lit(M,x,z,ry,{w=1.05,l=1.95,c=0x7a2a8c,drap=0xfdf8ee,bois=0x7a4a2c,tete=1.15,pied=.62,defait=false}={}){M.at(x,0,z,ry,()=>{M.box(0,.26,0,w,.26,l,bois,11);M.box(0,.45,0,w-.08,.16,l-.1,drap,9,{soft:.3});for(const s of [-1,1]){M.box(s*w/2,tete/2,l/2,.09,tete,.09,mixColor(bois,0,.2),3);M.ball(s*w/2,tete+.04,l/2,.06,.06,.06,mixColor(bois,0xffffff,.15),3,7);M.box(s*w/2,pied/2,-l/2,.09,pied,.09,mixColor(bois,0,.2),3)}M.box(0,tete*.62,l/2,w,tete*.5,.06,bois,11);M.box(0,pied*.6,-l/2,w,pied*.4,.06,bois,11);M.ball(0,.58,l/2-.3,w*.36,.11,.2,0xffffff,9,12);if(defait){M.ball(-.1,.56,-.3,w*.42,.16,.5,c,9,11,{bump:.16});M.sheet([[w/2-.02,.52,-.2],[w/2+.12,.2,-.35],[w/2+.1,.05,.3],[w/2-.02,.52,.35]],c,9)}else{M.box(0,.545,-.22,w+.02,.07,l*.68,c,9,{soft:.3});M.box(0,.575,.4,w+.03,.05,.2,drap,9)}})},
 couche:(x,z,ry,y=.74)=>[x-.72*sin(ry),z-.72*cos(ry),ry,y],
 table(M,x,z,ry,w,d,h=.76,c=0xb07a45,c2=0x6a4027){M.at(x,0,z,ry,()=>{M.box(0,h-.035,0,w,.07,d,c,11);M.box(0,h-.12,0,w-.18,.1,d-.18,c2,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*(w/2-.11),(h-.07)/2,q*(d/2-.11),.09,h-.07,.09,c2,3,{taper:-.15})})},
 chaise(M,x,z,ry,c=0x8a5a34,coussin=null,h=.47){M.at(x,0,z,ry,()=>{M.box(0,h-.03,0,.44,.055,.42,c,11);for(const s of [-1,1]){M.box(s*.18,h/2,-.17,.05,h,.05,mixColor(c,0,.25),3);M.box(s*.18,.52,.18,.05,1.04,.05,mixColor(c,0,.25),3)}for(const y of [.68,.86])M.box(0,y,.18,.38,.09,.035,c,3);if(coussin!==null)M.box(0,h+.03,-.01,.4,.07,.38,coussin,9,{soft:.4})})},
 tabouret(M,x,z,c=0xa9713f,h=.46){stool(M,x,z,c)},
 fauteuil(M,x,z,ry,c,bois=0x5a3626){M.at(x,0,z,ry,()=>{M.box(0,.27,0,.86,.26,.8,c,9,{soft:.4});M.box(0,.46,-.04,.66,.13,.62,mixColor(c,0xffffff,.12),9,{soft:.5});M.box(0,.84,.34,.84,.86,.17,c,9,{rx:.12,soft:.4});for(const s of [-1,1]){M.box(s*.43,.5,.0,.15,.4,.78,mixColor(c,0,.12),9,{soft:.4});M.ball(s*.43,.71,-.36,.085,.085,.08,mixColor(c,0,.12),9,8);M.cyl(s*.34,.07,-.3,.04,.03,.14,bois,3,6)}})},
 etagere(M,x,y,z,ry,w,n,pas,fn,c=0x8a5a34,p=.3){M.at(x,y,z,ry,()=>{for(let k=0;k<n;k++){M.box(0,k*pas,0,w,.045,p,c,3);fn(k,k*pas+.024)}for(const s of [-1,1])M.box(s*(w/2+.02),(n-1)*pas/2,0,.045,(n-1)*pas+.12,p,mixColor(c,0,.22),3)})},
 tapis(M,x,z,w,d,L,ry=0){tapis8(M,x,z,w,d,L,{ry,ep:.034})}, // portes.js
 rond(M,x,z,r,L){rond8(M,x,z,r,L,{ep:.034})},
 rideau(M,x,y,z,ry,w,h,L,vent=.0){const n=Math.round(w/.11);M.at(x,y,z,ry,()=>{for(let i=0;i<n;i++){const a=-w/2+w*i/n,b=a+w/n,e=i%2?.05:-.02,f=i%2?-.02:.05,c=L[i%L.length];M.sheet([[b,0,f,0],[a,0,e,0],[a*1.03,-h,e*1.5,vent],[b*1.03,-h,f*1.5,vent]],c,9)}M.cyl(0,.03,0,.024,.024,w+.16,brass,4,7,{rz:PI/2});for(const s of [-1,1])M.ball(s*(w/2+.1),.03,0,.045,.045,.045,brass,4,7)})},
 atre(M,x,z,ry,{c=0xcdb594,h=3.5,linteau=oak,manteau=2.2}={}){M.at(x,0,z,ry,()=>{M.box(0,h/2,.25,1.6,h,.5,c,2,{fade:.8,taper:.1});for(const s of [-1,1])M.box(s*.86,.6,-.1,.32,1.2,.6,mixColor(c,0,.1),2,{fade:.8});M.box(0,1.3,-.14,manteau,.22,.74,linteau,3);M.box(0,.05,-.35,2.2,.1,1.0,0x9b8a7a,10);M.box(0,.58,.02,1.4,1.06,.12,0x2a2024,2);for(const [a1,b1] of [[-.22,.4],[.2,-.35],[0,.05]])M.cyl(a1,.17,-.16,.07,.07,.82,0x6a4027,3,8,{rz:PI/2,ry:b1});M.box(0,.09,-.16,.9,.06,.46,0xff8a3a,0,{glow:-.9})})},
 poele(M,x,z,ry,c=0x3f7f8f,h=3.4){M.at(x,0,z,ry,()=>{M.box(0,.1,0,.9,.2,.8,limestone,10);M.box(0,.72,0,.78,1.04,.7,c,4,{soft:.14});for(let j=0;j<4;j++)for(let i=0;i<3;i++)M.box(-.25+i*.25,.32+j*.26,-.355,.21,.22,.02,(i+j)%2?mixColor(c,0xffffff,.5):mixColor(c,0xffffff,.12),4);M.box(0,1.27,0,.86,.08,.78,mixColor(c,0,.2),4);M.lathe(0,1.3,0,[[.32,0],[.28,.28],[.12,.38]],c,4,14);M.cyl(0,(1.6+h)/2,0,.075,.075,h-1.6,iron,4,9);M.box(0,.42,-.37,.3,.24,.03,iron,4);M.box(0,.42,-.388,.22,.14,.01,0xff8a2a,0,{glow:-1.2})})},
 armoire(M,x,z,ry,{w=1.4,h=2.1,c=0x6a4027,p=0x8a5a34,panneau=0x4a6d94}={}){M.at(x,0,z,ry,()=>{M.box(0,h/2,.05,w,h,.55,c,11);for(const s of [-1,1]){M.box(s*w*.245,h*.51,-.245,w*.45,h*.88,.045,p,11);M.box(s*w*.245,h*.68,-.272,w*.31,h*.36,.02,panneau,0);M.box(s*w*.245,h*.27,-.272,w*.31,h*.28,.02,panneau,0);M.ball(s*.055,h*.49,-.29,.028,.028,.028,brass,4,7)}M.box(0,h+.04,.02,w+.18,.09,.7,mixColor(c,0,.2),3)})},
 coffre(M,x,z,ry,w=.9,c=0x8a5a34,fer=iron){M.at(x,0,z,ry,()=>{M.box(0,.22,0,w,.42,.48,c,11);M.lathe(0,.43,0,[[.24,-w/2],[.24,w/2]],mixColor(c,0,.12),11,11,{rz:PI/2,arc:PI,from:0});for(const s of [-.34,.34]){M.box(s*w,.22,-.245,.06,.44,.02,fer,4);M.lathe(s*w,.43,0,[[.25,-.03],[.25,.03]],fer,4,11,{rz:PI/2,arc:PI,from:0})}M.box(0,.4,-.255,.11,.13,.03,brass,4)})},
 cadre(M,x,y,z,w,h,c,fond,fn){M.box(x,y,z,w+.12,h+.12,.05,c,3);M.box(x,y,z-.022,w,h,.03,fond,9);fn?.(z-.045)},
 lustre(M,x,y,z,r=.55,n=6,c=0x7a4a2c){M.cyl(x,y+.35,z,.014,.014,.7,iron,4,5);M.lathe(x,y,z,[[r-.06,-.04],[r,0],[r-.06,.04]],c,3,18);for(let i=0;i<3;i++)M.box(x,y,z,r*1.9,.035,.035,c,3,{ry:i*PI/3});for(let i=0;i<n;i++)candle(M,x+(r-.03)*sin(i*tau/n),y+.03,z+(r-.03)*cos(i*tau/n))},
 falot(M,x,y,z,s=1){M.cyl(x,y+.42*s,z,.006,.006,.3*s,iron,4,4);M.lathe(x,y,z,[[.08*s,0],[.1*s,.22*s]],0xffdf9a,0,7,{glow:-.75});M.lathe(x,y+.22*s,z,[[.125*s,0],[.03*s,.09*s],[0,.13*s]],iron,4,7);M.lathe(x,y-.03*s,z,[[.06*s,0],[.1*s,.03*s]],iron,4,7)},
 poutres(M,L,h,w,c=oak){for(const z of L)M.box(0,h-.12,z,w,.22,.26,c,3)},
 livres(M,x,y,z,w,r,{L=[0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],h=[.24,.36],p=.2}={}){let X=x-w/2;while(X<x+w/2-.05){const e=r(.04,.085),H=r(...h);M.box(X+e/2,y+H/2,z,e*.92,H,p,pick(L,floor(r(L.length))),3,{rz:r()<.09?.13:0});X+=e+.004}},
 oiseau(M,x,y,z,ry,c,s=1,c2=0xf6ead0){M.at(x,y,z,ry,()=>{M.ball(0,.07,0,.055,.065,.085,c,0,8);M.ball(0,.045,-.03,.042,.045,.055,c2,0,7);M.ball(0,.15,-.05,.044,.044,.044,c,0,8);M.lathe(0,.145,-.085,[[.013,0],[0,.035]],0xf0a03c,0,5,{rx:-PI/2});M.box(0,.075,.1,.042,.013,.1,mixColor(c,0,.25),0,{rx:.35});for(const q of [-1,1]){M.ball(q*.03,.16,-.075,.008,.009,.006,ink,0,4);M.ball(q*.05,.075,.012,.018,.045,.06,mixColor(c,0,.15),0,6)}},{s})},
 affaires(M,x,y,z,r,L){L.forEach(([dx,dz,c,h,R0])=>M.lathe(x+dx,y,z+dz,[[R0*.7,0],[R0,h*.4],[R0*.5,h*.85],[R0*.62,h]],c,0,10))}}
// ---- Chez Odile et Aldric : on y vit dans l'étoffe ----------------------------------------------------------
interieurs7.fil={w:9.6,d:7.2,h:3.6,zoom:7.4,sol:['lames',0xb98a5a,.46],lampes:[[2.9,1.2,1.9,12,true],[-.6,2.6,-.2,14]],feux:[[3.2,.2,2.72,.95]],
 mur:{fond:[0xe9d8c4,1],genre:'tentures',lés:[0x7a2a8c,0x8c3f9e,0xe9c46a,0x5f1f70,0xf0e2cc],bois:0x4a2a3a,porche:0x4a2a3a},
 blocs:[[-.7,-.1,3.0,1.3],[3.2,3.05,2.3,1.1],[-3.7,2.35,1.5,2.0],[-.4,3.2,3.2,.7],[-4.2,-1.4,.9,1.7]],ronds:[[1.75,-1.9,.34],[2.7,-1.35,.34],[-2.5,-2.4,.32],[4.05,-.9,.4],[1.35,1.45,.25]],
 places:{odile:[[-.55,.92,0,'coud'],[1.0,.3,PI/2+.5,'polit']],aldric:[[-3.2,-1.35,PI/2,'cherche'],[-1.9,-.95,PI-.4,'range']]},lits:{odile:meubler.couche(-3.45,2.35,0,.76),aldric:meubler.couche(-4.0,2.35,0,.76)},drap:{odile:0x8a35a0,aldric:0xe2572f},
 regards:[['Le mur de bobines',-.4,2.35,'Deux cent quarante fils, rangés par couleur. Quelqu’un a glissé un vert parmi les rouges. Une étiquette dit : « Rouge. Fais-moi confiance. A. »'],['La cape sur le mannequin',1.9,-1.15,()=>'Une cape presque finie. Au dos, à la craie : « '+knightName(purse.name)+', si l’on gagne encore. »'],['La courtepointe',-2.6,1.5,'Un carré par année de mariage. Vingt et un carrés. Le septième est à l’envers : « On ne se parlait plus. On l’a gardé. »']],
 murs:{est:(M,L)=>{craft.window(M,1.5,2.0,1.1,1.5,dice(41),{lit:true,frame:0x4a2a3a});M.at(-1.5,1.9,-.12,0,()=>{M.box(0,0,0,1.5,1.7,.05,0xf6ead0,9);const C=[0xc52323,0x2f8f6a,0x1f4d9c,0xf0b43c,0x7a2a8c,0xe0702f];C.forEach((c,i)=>{const x=-.46+(i%3)*.46,y=.42-floor(i/3)*.78;M.box(x,y,-.03,.36,.42,.02,c,9);M.box(x,y-.3,-.03,.32,.09,.012,0xffffff,9);for(let k=0;k<3;k++)M.box(x-.08+k*.08,y-.3,-.04,.05,.03,.004,0x3a2a30)})})},
  ouest:(M,L)=>{craft.window(M,-.1,2.1,.9,1.2,dice(42),{lit:true,frame:0x4a2a3a})},sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.0,1.95,1.2,1.4,dice(43+s),{lit:true,cols:3,frame:0x4a2a3a})}},
 meuble(M,r,g){
  // La table de coupe : une rivière d'étoffe qui tombe jusqu'au sol, patrons, craies, grands ciseaux.
  meubler.table(M,-.7,-.1,0,2.9,1.2,.82,0xc99a5f,0x5a3626);craft.cloth(M,(u,v)=>{const x=mix(-1.7,.35,u),d=v<.62?mix(.42,-.62,v/.62):-.64-.02*sin(u*14),y=v<.62?.832+.012*sin(u*9+v*7):mix(.83,.05,(v-.62)/.38);return [x,y,d-.1+(v>.95?-.12*(v-.95)*20:0)]},{lanes:8,down:9,colors:[0x1f4d9c,0x24559f],sway:()=>0});craft.cloth(M,(u,v)=>[mix(-1.45,.1,u),v<.62?.838:mix(.836,.12,(v-.62)/.38),(v<.62?mix(.4,-.62,v/.62):-.655)-.1],{lanes:1,down:5,colors:[0xf0c04a],sway:()=>0})
  M.at(.5,.83,-.05,.5,()=>{for(const s of [-1,1]){M.box(s*.03,.012,-.12,.035,.014,.34,0xdfe8f4,4,{ry:s*.13});rond5(M,s*.06,.012,.13,.05,.012,0x3a2a30,9)}});for(let i=0;i<5;i++)M.cyl(.35+i*.1,.86,.32-.03*(i%2),.018,.018,.09,[0xffffff,0xf0b43c,0xe0608a,0x8fc7e8,0xffffff][i],0,6,{rx:PI/2,ry:i});M.lathe(.62,.83,.3,[[.09,0],[.11,.05],[.08,.06]],0xc52323,9,10);for(let i=0;i<8;i++)M.cyl(.62+.05*sin(i),.92,.3+.05*cos(i),.003,.003,.09,0xd8e2f0,4,3);M.box(-.35,.845,.34,.5,.01,.36,0xf3e2bd,0,{ry:.2})
  // Le mur de bobines : deux cent quarante fils, du violet au jaune.
  M.box(-.4,1.55,3.42,3.3,2.5,.1,0x5a3040,11);for(let j=0;j<8;j++){M.box(-.4,.5+j*.29,3.34,3.2,.02,.12,0x7a4a5a,3);for(let i=0;i<20;i++){const u=i/19,c=new T.Color().setHSL((.76+u*.92+j*.012)%1,.62,.3+.045*j).getHex();M.cyl(-1.87+i*.155,.58+j*.29,3.31,.046,.046,.15,i===14&&j===3?0x2f8f6a:c,9,6)}}M.box(-.4,.3,3.2,3.3,.5,.55,0x6a3a4a,11);for(let i=0;i<4;i++){M.box(-1.6+i*.8,.3,2.91,.7,.36,.03,0x8a5464,11);M.ball(-1.6+i*.8,.32,2.88,.03,.03,.03,brass,4,6)}
  // Le métier à tisser d'Aldric, une bande de trois rouges qu'il croit pareils.
  M.at(-4.15,0,-1.4,-PI/2,()=>{for(const s of [-1,1]){M.box(s*.72,.95,.28,.1,1.9,.1,0x6a4027,3);M.box(s*.72,.48,-.3,.1,.96,.1,0x6a4027,3);M.box(s*.72,.92,0,.08,.08,.72,0xb07a45,3)}M.box(0,1.85,.28,1.6,.11,.11,0xb07a45,3);M.cyl(0,.92,-.3,.065,.065,1.4,0xb07a45,3,9,{rz:PI/2});for(let i=0;i<22;i++)M.strand([[-.58+i*.055,1.8,.28],[-.58+i*.055,.95,-.28]],()=>.005,0xf6ead0,0,3);for(let i=0;i<8;i++)M.box(0,.98+i*.058,-.255+i*.046,1.22,.066,.012,[0xc52323,0xe2572f,0x9a2a4a][i%3],9,{rx:.68});M.box(0,1.45,.1,1.34,.07,.05,0x6a4027,3);M.box(0,.7,-.32,1.22,.36,.014,0xe2572f,9)})
  // Lit clos à rideaux, courtepointe de vingt et un carrés.
  meubler.lit(M,-3.72,2.35,0,{w:1.55,l:2.0,c:0xf0e2cc,bois:0x5a3040,tete:1.3,pied:.7});for(let j=0;j<4;j++)for(let i=0;i<5;i++)M.box(-4.32+i*.3,.592,1.62+j*.3,.28,.02,.28,i===1&&j===1?0xd9cfc0:pick([0x7a2a8c,0xf0b43c,0xe2572f,0x2f7391,0xf6ead0,0x2f8f6a],i*3+j*2),9);for(const s of [-1,1])for(const q of [-1,1])M.box(-3.72+s*.8,1.35,2.35+q*1.0,.07,2.7,.07,0x5a3040,3);M.box(-3.72,2.7,2.35,1.75,.08,2.15,0x5a3040,3);meubler.rideau(M,-2.92,2.64,2.85,-PI/2,.9,2.3,[0x8c3f9e,0x7a2a8c]);for(let i=0;i<8;i++)M.sheet([[-4.55+i*.21,2.66,1.27],[-4.34+i*.21,2.66,1.27],[-4.445+i*.21,2.45,1.26]],i%2?0xf0c04a:0x7a2a8c,9)
  // Âtre, fers à repasser au chaud, mannequins, arbre à chapeaux.
  meubler.atre(M,3.2,3.2,0,{c:0xd9c0b0,linteau:0x4a2a3a});for(let i=0;i<3;i++)M.at(2.6+i*.42,1.41,2.98,0,()=>{M.box(0,.045,0,.14,.09,.24,iron,4,{taper:.2});tube5(M,[[0,.09,.08],[0,.17,.05],[0,.17,-.06],[0,.09,-.08]],.014,0x8a5a34,3,5)});const buste=(x,z,ry,c,c2,h=1)=>M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.strand([[0,.3,0],[.2*sin(i*2.1),.02,.2*cos(i*2.1)]],()=>.02,0x5a3626,3,5);M.cyl(0,.5,0,.025,.025,.6,0x5a3626,3,6);M.lathe(0,.78*h,0,[[.12,0],[.2,.06],[.16,.24],[.21,.46],[.12,.6],[.055,.66]],0xe9d7b0,9,13);M.ball(0,1.5*h,0,.045,.045,.045,0x5a3626,3,7);M.lathe(0,.42*h,0,[[.4,0],[.33,.42],[.25,.8],[.12,.98]],c,9,14,{arc:PI*1.35,from:PI*.33});M.lathe(0,.41*h,0,[[.408,0],[.398,.07]],c2,9,14,{arc:PI*1.35,from:PI*.33})})
  buste(1.75,-1.9,PI-.5,wares.cape.items[purse.worn.cape].main,0xf0c04a);buste(2.7,-1.35,PI-.9,0x2f8f6a,0xf6ead0,.96);buste(-2.5,-2.4,PI+.6,0xe0608a,0xffffff,.9);M.at(4.05,0,-.9,0,()=>{M.cyl(0,.95,0,.03,.04,1.9,0x5a3626,3,7);for(let i=0;i<5;i++){const v=i*1.3,y=1.05+i*.2;tube5(M,[[0,y,0],[.28*sin(v),y+.12,.28*cos(v)]],.018,0x5a3626,3,5);M.ball(.3*sin(v),y+.2,.3*cos(v),.15,.08,.15,[0xc52323,0x7a2a8c,0xf0b43c,0x2f7391,0x2f8f6a][i],9,9)}})
  // Trois longueurs d'étoffe pendues aux poutres, une corbeille de chutes et le chat des chutes.
  meubler.poutres(M,[-1.4,1.3],3.6,9.5,0x4a2a3a);[[-1.2,0xf0c04a,0xe9d8a0],[.6,0x8c3f9e,0xb06fc0],[2.3,0xe2572f,0xf08a5a]].forEach(([x,c,c2])=>craft.cloth(M,(u,v)=>[x+mix(-.32,.32,u),3.42-.55*sin(PI*v),mix(-1.4,1.3,v)],{lanes:2,down:9,colors:[c,c2],sway:()=>.006}));craft.basket(M,1.35,0,1.45,g,(x,y,z)=>{for(let i=0;i<8;i++)M.ball(x+.1*sin(i*2.4),y+.04*(i%3),z+.1*cos(i*2.4),.09,.07,.09,pick([0x7a2a8c,0xf0b43c,0xe2572f,0x2f7391,0xf6ead0],i),9,7)});meubler.tapis(M,1.6,.2,2.5,1.7,[0xf0c04a,0x7a2a8c,0xf0e2cc],.12);meubler.chaise(M,.55,1.15,.3,0x5a3040,0xf0c04a);meubler.falot(M,-.7,2.55,-.1,1.1)}}
// ---- Chez Hermine et Eudes : une ligne de craie coupe tout en deux ---------------------------------------------
interieurs7.craie={w:9.0,d:6.6,h:3.2,zoom:7.1,sol:['dalles',0xb9ada0,.9,0xa99c90],lampes:[[0,2.4,.2,15],[-3.1,1.2,2.3,9,true]],
 mur:{fond:[0xc9bcaa,2],genre:'pierres',bois:0x5a4a44,porche:0x5a4a44},
 blocs:[[0,1.0,2.6,1.1],[3.6,1.75,1.2,2.2],[-3.55,1.65,1.4,2.3],[3.2,-2.6,1.8,.6],[-.05,2.95,1.1,.7]],ronds:[[-2.6,-2.3,.4],[-1.5,2.7,.35]],
 places:{garde1:[[1.35,.02,PI*.12,'garde'],[2.5,-1.75,PI,'consigneDebout']],garde2:[[-1.05,.12,.25,'accoude'],[-2.4,.6,-PI/2,'somnoleDebout']]},lits:{garde1:meubler.couche(3.6,1.75,0,.74),garde2:meubler.couche(-3.55,1.65,0,.76)},drap:{garde1:0x2f66c4,garde2:0xb52a2a},
 regards:[['La ligne de craie',.0,-1.6,'Une ligne blanche, tracée au cordeau. Elle monte sur la table, sur le mur et sur le pain. À droite, quelqu’un a dessiné une petite porte, et écrit : « Toc toc. »'],['Le mur des pavés',2.5,-1.7,'Mille deux cent six bâtons, par paquets de cinq. En dessous, d’une autre main : « Mille deux cent sept. Je t’aime bien quand tu recomptes. E. »'],['L’étagère d’Eudes',-2.6,-1.55,'Un casque, une fougère dans le casque, une chaussette, une demi-brioche datée d’avant-hier. Et une médaille de bravoure, qui sert à caler le tout.']],
 murs:{nord:(M,L)=>{M.box(0,1.6,-.03,.07,3.0,.02,0xffffff);M.at(2.3,1.95,-.06,0,()=>{for(let i=0;i<5;i++){M.box(-.9+i*.45,0,0,.4,.05,.26,0x6a5a50,3);M.ball(-.9+i*.45,.17,-.04,.13,.15,.13,0xc3ccdb,4,11);M.lathe(-.9+i*.45,.06,-.04,[[.2,-.02],[.19,0],[.13,.03]],0xc3ccdb,4,13)}});craft.banner(M,-1.2,2.7,.7,1.0,0xb52a2a,m=>craft.sun(m,.42));M.at(-2.4,1.75,-.05,0,()=>meubler.cadre(M,0,0,0,.8,.62,0x8a5a34,0xe9d8a8,z=>{craft.brioche(M,0,-.22,z-.02,2.0)}),{rz:.16})},
  est:(M,L)=>{craft.window(M,-1.7,2.0,.9,1.2,dice(52),{lit:true,stone:true});for(let j=0;j<4;j++)for(let i=0;i<9;i++){const x=.2+i*.27,y=2.35-j*.3;for(let k=0;k<4;k++)M.box(x+k*.04,y,-.05,.012,.17,.01,0xffffff);M.box(x+.06,y,-.055,.19,.012,.01,0xffffff,0,{rz:.6})}},
  ouest:(M,L)=>{craft.window(M,1.6,2.0,.9,1.2,dice(53),{lit:true,stone:true});M.at(-1.2,1.7,-.12,0,()=>{for(let i=0;i<3;i++)M.at(-.5+i*.5,.3-.05*i,0,0,()=>{M.cyl(0,0,-.05,.02,.02,.14,oak,3,5,{rx:PI/2});M.sheet([[-.14,.02,-.1],[.14,.02,-.1],[.17,-.5,-.12],[-.12,-.62,-.12]],[0xb52a2a,0xf6ead0,0x7a8a5a][i],9)})})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.8,1.95,1.0,1.2,dice(54+s),{lit:true,stone:true})}},
 meuble(M,r,g){
  const bleu=0x2f66c4,rouge=0xb52a2a
  M.box(0,.018,-.95,.075,.02,4.6,0xffffff);M.box(0,.018,2.75,.075,.02,1.0,0xffffff)
  // La table : à gauche un couvert à l'équerre, à droite un champ de miettes.
  meubler.table(M,0,1.0,0,2.5,1.0,.78,0xb98a58,0x5a4a44);M.box(0,.787,1.0,.07,.012,1.0,0xffffff);M.lathe(.75,.785,.85,[[.04,0],[.13,.01],[.15,.03]],0xf6ead0,4,14);M.box(1.0,.795,.85,.025,.012,.26,0xd8e2f0,4);M.box(.52,.795,.85,.025,.012,.26,0xd8e2f0,4);M.box(.75,.8,.6,.24,.02,.12,bleu,9);M.lathe(.4,.785,1.25,[[.05,0],[.055,.12],[.05,.12]],0x8a94ab,4,10);craft.loaf(M,.0,.785,1.2,0,1.2);M.box(0,.97,1.2,.022,.03,.24,0xffffff)
  M.lathe(-.6,.785,.8,[[.04,0],[.16,.02],[.19,.05]],0xd9b795,4,14,{rz:.05});craft.brioche(M,-.62,.8,.8,1.0);craft.brioche(M,-.95,.785,1.15,.85);const m=dice(9);for(let i=0;i<26;i++)M.box(-.2-m(.95),.79,.62+m(.72),.018,.012,.016,i%2?0xf2dcae:0xc98a48,0,{ry:i});M.lathe(-1.05,.785,.75,[[.06,0],[.065,.15],[.06,.15]],0xb98350,3,9,{rz:1.35});M.sheet([[-1.1,.79,1.42],[-.7,.79,1.45],[-.75,.5,1.53],[-1.15,.42,1.53]],0xf6ead0,9)
  // Côté Hermine : le lit au carré, les bottes au cordeau, les hallebardes droites, le coffre ciré.
  meubler.lit(M,3.6,1.75,0,{w:1.0,l:2.0,c:bleu,bois:0x5a5a68,tete:1.05,pied:.6});M.box(3.6,.59,.95,.34,.05,.34,0xf6ead0,9);for(let i=0;i<4;i++)for(const s of [-1,1])M.lathe(2.55+i*.0+s*.09,0,2.95-i*.28,[[.055,0],[.05,.12],[.062,.27]],0x2f2622,4,9);meubler.coffre(M,3.6,.35,0,.86,0x3a5a8a,0xc3ccdb);M.at(3.2,0,-2.75,PI,()=>{M.box(0,.25,.06,1.7,.1,.16,oak,3);M.box(0,1.5,.06,1.7,.1,.12,oak,3);for(let i=0;i<4;i++){const x=-.6+i*.4;M.cyl(x,1.15,-.02,.022,.022,2.2,0x7a4d2c,3,7);M.lathe(x,2.24,-.02,[[.05,0],[.04,.1],[0,.36]],0xd6e2f0,4,4);M.sheet([[x+.01,2.26,-.05],[x+.01,2.12,-.33],[x+.01,1.9,-.31],[x+.01,2.02,-.05]],0xd6e2f0,4)}});meubler.tapis(M,2.3,.3,.9,1.4,[bleu,0xf6ead0,bleu]);M.at(2.55,0,-.55,0,()=>{M.box(0,.02,0,.5,.03,.5,0xf6ead0,9)})
  // Côté Eudes : le lit défait, le casque aux fougères, une montagne de linge, la chaise renversée.
  meubler.lit(M,-3.55,1.65,.05,{w:1.15,l:2.0,c:rouge,bois:0x8a5a34,tete:1.05,pied:.6,defait:true});M.at(-2.6,0,-2.3,0,()=>{M.box(0,.4,0,.62,.05,.5,0xa9713f,3,{rz:.06});for(const s of [-1,1])for(const q of [-1,1])M.box(s*.25,.2,q*.18,.05,.4,.05,0x8a5a34,3);M.lathe(-.08,.44,0,[[.05,.0],[.14,.07],[.16,.17],[.25,.2]],0x9aa4b2,4,13);for(let i=0;i<9;i++){const v=i*.7;tube5(M,[[-.08,.58,0],[-.08+.2*sin(v),.82+.05*(i%2),.2*cos(v)],[-.08+.34*sin(v),.72,.34*cos(v)]],u=>.03*(1-.9*u),i%2?0x5f8f3f:0x7dab49,6,4)}M.ball(.2,.46,.08,.05,.06,.012,0xffc84a,4,8)});M.at(-1.5,0,2.7,0,()=>{for(let i=0;i<9;i++)M.ball(.2*sin(i*2.4),.1+.09*(i%4),.18*cos(i*2.4),.2,.11,.18,[0xb52a2a,0xf6ead0,0x7a8a5a,0x5a4a3a][i%4],9,8,{bump:.12})});meubler.chaise(M,1.0,1.85,0,0x8a5a34,bleu);M.at(-1.2,.24,2.0,.5,()=>meubler.chaise(M,0,-.24,0,0x8a5a34,rouge),{rz:1.5});for(const [x,z,q] of [[-2.2,-.4,.3],[-1.7,.2,1.6],[-2.9,-.9,2.4]])M.at(x,.03,z,q,()=>{M.ball(0,.02,0,.055,.03,.13,0x7a8a5a,9,7);M.ball(.05,.02,-.11,.05,.03,.07,0x7a8a5a,9,6)});M.at(-2.1,.0,-1.2,.7,()=>{M.lathe(0,.05,0,[[.05,-.02],[.048,.12],[.06,.22]],0x3a2a22,4,9,{rz:1.45})});for(let i=0;i<14;i++)M.box(-2.8+m(1.9),.02,-.2-m(1.7),.03,.012,.024,0xe9cf9c,0,{ry:i})
  // La porte dessinée à la craie, le poêle partagé : tuyau bleu d'un côté, rouge de l'autre.
  for(const s of [-1,1])M.box(-.16+s*.12,.02,-1.35,.02,.012,.42,0xffffff);M.box(-.16,.02,-1.56,.26,.012,.02,0xffffff);M.ball(-.09,.022,-1.3,.02,.006,.02,0xffffff,0,6)
  M.at(-.05,0,2.95,0,()=>{M.box(0,.1,0,.9,.2,.62,limestone,10);for(const s of [-1,1])M.box(s*.2+.05,.72,0,.4,1.04,.52,s>0?bleu:rouge,4,{soft:.1});M.cyl(.05,2.2,0,.08,.08,1.9,iron,4,9);M.box(.05,.5,-.27,.34,.28,.03,iron,4);M.box(.05,.5,-.29,.26,.18,.01,0xff8a2a,0,{glow:-1.3});M.box(.05,1.27,0,.92,.07,.62,iron,4)})
  meubler.poutres(M,[-1.6,1.5],3.2,8.9,0x5a4a44);meubler.lustre(M,0,2.42,.2,.5,6,0x5a4a44)}}
// ---- Chez Basile : un arbre au milieu du salon, et la Générale dans le lit ------------------------------------
interieurs7.plumes={w:7.8,d:7.6,h:4.6,zoom:8.0,sol:['tomettes',0xc98a5a],lampes:[[-2.6,1.2,2.2,11,true],[.6,3.2,-.6,16]],
 mur:{fond:[0xdfe6c4,1],genre:'planches',bas:[0x6d9a78,11,1.1],bois:0x6a7f4a,bois2:0xe8e2b0,pas:.46,porche:0x5a6a3a},
 blocs:[[-2.75,2.95,1.1,1.0],[2.85,2.35,1.5,2.1],[-3.3,-1.0,.8,1.8]],ronds:[[.55,1.5,.62],[-1.35,-1.75,.42],[2.55,-2.1,.4],[.6,-.55,.3],[-1.9,1.5,.4]],
 places:{basile:[[-.5,.55,-.5,'oiseau'],[-2.35,-1.0,PI/2,'range'],[1.45,-1.2,PI-.4,'regardeHaut']]},lits:{basile:meubler.couche(-1.2,2.5,-PI/2-.0,1.92)},drap:{basile:0x2f8f6a},
 regards:[['La Générale',2.2,.95,'Une poule rousse, énorme, au milieu du lit. Elle te regarde comme on regarde un locataire. Basile dort dans le hamac depuis trois ans.'],['Les cages ouvertes',-1.2,-1.1,'Douze cages, douze portes décrochées. Sur chacune, une étiquette : « Sorti. Rentre pour la soupe. »'],['La couveuse',-2.1,2.2,'Un œuf bleu sur un coussin, près du poêle. Une pancarte : « Ne pas parler fort. Ne pas parler politique. »']],
 murs:{nord:(M,L)=>{craft.window(M,-2.2,2.5,1.1,1.6,dice(61),{lit:true,frame:0x5a6a3a,arch:true});for(let i=0;i<5;i++){const x=.1+(i%3)*.95,y=2.1+floor(i/3)*1.0+.15*(i%2);M.at(x,y,-.2,0,()=>{M.box(0,0,0,.34,.36,.3,[0xb98a5a,0x2f8f6a,0xf0a03c,0xe2572f,0x4f9fd8][i],11);for(const s of [-1,1])M.box(s*.12,.24,0,.32,.04,.38,0x7a4a2c,3,{rz:-s*.7});M.cyl(0,-.02,-.155,.07,.07,.01,0x1c1418,0,10,{rx:PI/2});M.cyl(0,-.14,-.2,.012,.012,.12,oak,3,5,{rx:PI/2});if(i%2===0)meubler.oiseau(M,0,-.13,-.22,0,[0x4f9fd8,0,0xd8587a,0,0xf0b43c][i],.8)})}},
  est:(M,L)=>{craft.window(M,1.7,2.4,1.0,1.4,dice(62),{lit:true,frame:0x5a6a3a});M.at(-1.4,2.6,-.1,0,()=>meubler.cadre(M,0,0,0,1.0,.76,0xc98a3c,0xcfe3ee,z=>{meubler.oiseau(M,-.18,-.28,z-.06,.8,0xe2572f,1.5);meubler.oiseau(M,.24,-.3,z-.06,-.7,0x4f9fd8,1.3)}))},
  ouest:(M,L)=>{craft.window(M,-1.9,2.4,1.0,1.4,dice(63),{lit:true,frame:0x5a6a3a});meubler.etagere(M,1.1,1.55,-.18,0,1.7,3,.46,(k,y)=>{for(let i=0;i<6;i++)M.lathe(-.68+i*.27,y,0,[[.085,0],[.095,.05],[.09,.22],[.06,.26]],[0xf0d27a,0xc98a4a,0xe8e2b0,0x8a5a34,0xd9b05a,0x6a4a3a][(i+k*2)%6],4,10)},0x8a6a3a,.26)},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.6,2.1,.95,1.4,dice(64+s),{lit:true,frame:0x5a6a3a})}},
 meuble(M,r,g){
  const B=(x,y,z,ry,c,s)=>meubler.oiseau(M,x,y,z,ry,c,s)
  // L'arbre : il était là avant la maison. Il traverse la table, porte les perchoirs, les nids et le hamac.
  const x0=.55,z0=1.5,br=(P,r0,c=0x7a5a3a)=>M.strand(P,u=>r0*(1-.72*u),c,grain.ecorce,8);M.strand([[x0,-.05,z0],[x0-.05,1.1,z0+.05],[x0+.12,2.2,z0],[x0,3.3,z0-.1],[x0+.1,4.5,z0-.15]],u=>.34-.18*u,0x7a5a3a,grain.ecorce,10);for(let i=0;i<5;i++){const v=i*1.26;M.strand([[x0+.2*sin(v),.32,z0+.2*cos(v)],[x0+.42*sin(v),.08,z0+.42*cos(v)],[x0+.7*sin(v),-.02,z0+.7*cos(v)]],u=>.12*(1-.8*u),0x7a5a3a,grain.ecorce,6)}
  br([[x0,1.9,z0],[-.7,2.5,1.9],[-1.9,2.75,2.3],[-2.9,3.1,2.4]],.15);br([[x0+.05,2.3,z0],[1.4,2.9,.9],[2.5,3.1,.2],[3.1,3.5,-.5]],.14);br([[x0,2.7,z0-.05],[.1,3.2,.2],[-.5,3.45,-1.2],[-1.2,3.7,-2.2]],.12);br([[x0+.05,3.1,z0],[1.5,3.7,1.9],[2.5,4.1,2.4]],.1);for(const [x,y,z,q] of [[-2.7,3.35,2.3,.62],[-1.4,3.1,2.4,.5],[2.9,3.65,-.3,.66],[1.8,3.35,.5,.52],[-1.0,3.85,-1.9,.6],[-.1,3.65,-.5,.5],[2.3,4.15,2.2,.62],[.6,4.35,1.2,.7],[-.5,4.2,1.5,.5]])futaie.boule(M,x,y,z,q,q*.62,q,x>0?0x7dab49:0x6d9a48,12)
  B(-1.7,2.86,2.22,.6,0x4f9fd8);B(-2.2,2.95,2.3,-.4,0xf0b43c);B(1.5,3.0,.82,-.9,0xd8587a);B(2.2,3.13,.36,-.4,0x2f8f6a);B(-.4,3.5,-1.0,.2,0xe2572f);B(-.75,3.58,-1.5,.9,0xf6ead0,.9);for(const [x,y,z] of [[1.0,2.72,1.1],[-1.1,2.75,2.05]]){M.lathe(x,y,z,[[.08,-.02],[.17,.03],[.18,.08],[.14,.08],[.08,.03]],0x9a7a48,9,11);for(let i=0;i<3;i++)M.ball(x+.05*sin(i*2.1),y+.08,z+.05*cos(i*2.1),.032,.042,.032,i%2?0xf6ead0:0x9fd0d8,0,6)}
  // La chouette, tout en haut, sur la poutre.
  M.at(-2.0,3.98,-1.35,.4,()=>{const n=M.n;M.ball(0,.2,0,.15,.21,.14,0xa9835a,6,10);M.grain(n,3);M.ball(0,.46,-.02,.15,.14,.13,0xc9a274,0,10);for(const f of [-1,1]){M.ball(f*.06,.47,-.13,.045,.045,.02,0xffc83c,0,8);M.ball(f*.06,.47,-.145,.018,.022,.01,ink,0,6);M.lathe(f*.1,.55,-.02,[[.035,0],[0,.09]],0xa9835a,0,5)}M.lathe(0,.43,-.14,[[.02,0],[0,.04]],0xe0a03c,0,5,{rx:-PI/2-.5})});for(const z of [-1.35,.9])M.box(0,4.2,z,7.7,.22,.24,0x5a6a3a,3)
  // Le hamac de Basile, l'échelle, et le grand lit, réquisitionné par la Générale.
  craft.cloth(M,(u,v)=>[mix(-2.35,-.1,v),2.32-.62*sin(PI*v)+.16*abs(u*2-1)*sin(PI*v),2.5+mix(-.46,.46,u)*(.3+.7*sin(PI*v))],{lanes:7,down:12,colors:[0x2f8f6a,0xf6ead0],sway:()=>0});for(const [a,b] of [[[-2.35,2.32,2.5],[-2.75,3.0,2.42]],[[-.1,2.32,2.5],[.4,2.7,1.7]]])tube5(M,[a,b],.018,0xd9bf8e,9,5);M.at(-1.3,0,1.85,0,()=>{for(const s of [-1,1])M.box(s*.2,1.0,0,.05,2.05,.05,0xa9713f,3,{rx:.0});for(let i=0;i<6;i++)M.cyl(0,.25+i*.32,0,.018,.018,.42,0xb98350,3,5,{rz:PI/2})},{rx:.22})
  meubler.lit(M,2.85,2.35,0,{w:1.35,l:2.05,c:0xf0a03c,bois:0x7a5a34,tete:1.35});M.at(2.75,.6,2.0,.35,()=>{const c=0xb5542a;M.ball(0,.24,.05,.3,.26,.36,c,0,14,{bump:.05});M.ball(0,.5,-.24,.13,.17,.13,c,0,11);M.ball(0,.62,-.27,.1,.1,.1,0xc9683a,0,10);for(let i=0;i<4;i++)M.ball(0,.72+.02*(i%2),-.33+.05*i,.022,.045,.03,0xd8322a,0,6);M.lathe(0,.6,-.36,[[.03,0],[0,.08]],0xf0b43c,0,6,{rx:-PI/2-.15});M.ball(0,.53,-.37,.025,.045,.02,0xd8322a,0,6);for(const s of [-1,1]){M.ball(s*.07,.64,-.34,.018,.02,.012,ink,0,6);M.ball(s*.27,.26,.06,.07,.16,.24,0x9a4422,0,9);M.box(s*.065,.675,-.345,.06,.012,.02,0x5a2410,0,{rz:-s*.35})}for(let i=0;i<5;i++)M.ball((i-2)*.05,.42+.03*(i%2),.4,.05,.16,.05,i%2?0x7a3418:0x4a2a22,0,6,{rx:.5});M.ball(0,.05,.03,.38,.09,.42,0xf6ead0,9,11)})
  // Poêle et couveuse, volière ouverte, bain d'oiseaux, balançoire, fauteuil criblé de graines.
  meubler.poele(M,-2.75,3.05,0,0x6d9a78,4.6);M.at(-1.95,0,2.75,0,()=>{});M.at(-1.9,0,1.5,0,()=>{M.cyl(0,.3,0,.26,.3,.6,0xa9713f,3,12);M.ball(0,.64,0,.28,.09,.28,0xc52323,9,12);M.ball(0,.76,0,.085,.115,.085,0x7fc4e8,4,11);for(let i=0;i<6;i++)M.ball(.05*sin(i*2.2),.74+.03*(i%3),-.06+.01*i,.012,.012,.006,0x5f8fb0,0,4)});for(let k=0;k<2;k++)M.at(-1.35,k*.82,-1.75,.3+k*.5,()=>{const c=k?0xf0c04a:0xc98a3c;M.lathe(0,.42,0,[[.36,0],[.37,.05]],oak,3,14);for(let i=0;i<13;i++){const v=i*tau/13;if(i===3||i===4)continue;M.cyl(.34*sin(v),.75,.34*cos(v),.009,.009,.62,c,4,4)}M.lathe(0,1.05,0,[[.35,0],[.26,.16],[.03,.28]],c,4,13);M.sheet([[.2,.5,-.42],[.46,.5,-.62],[.46,1.0,-.62],[.2,1.0,-.42]],c,4);if(!k){M.cyl(0,.2,0,.05,.07,.42,oak,3,7);M.lathe(0,0,0,[[.3,0],[.1,.08]],oak,3,10)}})
  M.at(2.55,0,-2.1,0,()=>{M.lathe(0,0,0,[[.26,0],[.1,.08],[.07,.55],[.12,.66]],0xd9c3a2,2,12);M.lathe(0,.66,0,[[.1,0],[.4,.1],[.42,.16],[.36,.13]],0xe6d2b0,2,16);M.disc(0,.79,0,.37,0x7fc4dc,0,16);B(.3,.8,.12,-1.2,0xf0b43c,.9);B(-.16,.77,-.1,.6,0x4f9fd8,.9)});tube5(M,[[.6,4.2,-.65],[.45,1.75,-.55]],.01,0xd9bf8e,9,3);tube5(M,[[.6,4.2,-.65],[.78,1.75,-.55]],.01,0xd9bf8e,9,3);M.cyl(.61,1.74,-.55,.022,.022,.46,oak,3,6,{rz:PI/2});B(.52,1.76,-.55,.2,0xe2572f);B(.72,1.76,-.55,-.3,0xd8587a);M.lathe(.6,0,-.55,[[.24,0],[.27,.04],[.25,.05]],0xb9603c,0,13);for(let i=0;i<16;i++)M.ball(.6+.17*sin(i*2.4),.055,-.55+.17*cos(i*2.4),.018,.012,.018,i%3?0xf0d27a:0x6a4a3a,0,4)
  M.at(-3.3,0,-1.0,-PI/2,()=>{meubler.table(M,0,0,0,1.7,.7,.8,0xb98a4c,0x5a6a3a);craft.basket(M,-.5,.8,0,g,(x,y,z)=>{for(let i=0;i<10;i++)M.ball(x+.1*sin(i*2.4),y,z+.1*cos(i*2.4),.035,.03,.035,0xe8762c,0,5)});for(let i=0;i<4;i++)plume5(M,[.1+i*.05,.86,.0],.3,-.2+.1*i,.3-.2*i,[0x2f8f6a,0xe2572f,0x4f9fd8,0xf0b43c][i],0xffffff,.035);M.lathe(.18,.8,0,[[.05,0],[.07,.05],[.05,.13]],0x3f7f8f,4,10);M.box(.52,.82,-.05,.34,.03,.26,0x7d2b25,9,{ry:.2});M.box(.52,.84,-.05,.3,.02,.23,0xfff3d6,0,{ry:.2})});meubler.rond(M,-.2,-.6,1.5,[0xc9a05a,0xe8e2b0,0x6d9a78]);const w=dice(15);for(let i=0;i<22;i++)plume5(M,[w(-3,3),.03,w(-3,1)],.14,-PI/2+.1,w(tau),[0x4f9fd8,0xf0b43c,0xe2572f,0xf6ead0,0x2f8f6a][i%5],0xffffff,.02)}}
metiers.consigneDebout=(Q,n,T)=>{mainG(Q,-.12,1.15,-.36);mainD(Q,mix(.02,.2,cadence(T,1.4)),1.2,-.42);coudes(Q,.8,-.5,.3);Q.trx=.02;Q.try=.12;Q.sourcil=-.2}
//@@ foyers.js
'use strict'
// Suite des intérieurs (la règle du jeu est en tête d'interieurs.js). Treize autres foyers, treize plans.
const L8=meubler.couche
// ---- Garin, Jehanne et Milo : le fer d'un côté, l'argile de l'autre, un château au milieu ----------------------
interieurs7.feu={w:9.8,d:7.6,h:3.5,zoom:7.6,sol:['tomettes',0xb5684a],lampes:[[.2,1.3,2.0,15,true],[-.4,2.6,-.6,12]],feux:[[.2,.3,2.75,1.35],[-.25,.3,2.85,.8]],
 mur:{fond:[0xc98a68,7],genre:'pierres',bas:[0x8a7a72,2,.9],bois:0x4a3630,porche:0x4a3630},
 blocs:[[.2,3.1,2.9,1.3],[1.6,-.35,2.0,1.0],[4.35,1.6,.9,2.1],[-4.4,.9,.8,2.6],[-3.6,2.9,1.7,1.4],[3.4,2.95,1.6,1.2]],ronds:[[-2.6,-1.1,.55],[-3.7,-2.6,.55],[3.6,-2.4,.7]],
 places:{garin:[[2.95,-.35,PI/2,'consigne',.495],[1.45,1.75,PI-.1,'souffle']],jehanne:[[-2.6,-.2,.0,'cruche'],[-3.55,.9,-PI/2,'range']],milo:[[-.6,-1.3,PI-.5,'danse'],[.1,.3,.2,'cloche']]},lits:{garin:L8(3.3,2.95,-PI/2,.74),jehanne:L8(-3.5,2.95,PI/2,.74),milo:L8(3.7,-2.35,PI/2,.62)},drap:{garin:0x4a4f60,jehanne:0xb9603c,milo:0xd8322a},
 regards:[['La table-enclume',1.5,-1.35,'On dîne sur une enclume. Le pain rebondit un peu. Dessous, gravé tout petit : « Le fer refroidit, la soupe aussi. Reste. » C’est l’écriture de Garin.'],['Le tour de Jehanne',-1.6,-1.2,'Un bol en cours. Deux empreintes de pouce au fond : un grand, un petit. L’étiquette dit : « Milo, trois ans. »'],['Le château de Milo',2.7,-1.7,()=>'Un lit fortifié. Sur le pont-levis : « Entrée interdite, sauf '+prenom7()+' et les gâteaux. »']],
 murs:{ouest:(M,L)=>{for(let j=0;j<3;j++)for(let i=0;i<7;i++)M.at(-1.9+i*.5+(j%2)*.2,1.5+j*.5,-.1,0,()=>craft.plate(M,0,0,0,.17+.02*((i+j)%2),pick([0x3f7f8f,0xd9b04a,0xb9603c,0x4f8f6a,0xf0dcb4],i+j*2),pick([0xf6ead0,0x5a3020,0x2f5f8a],i+j),{rx:-PI/2+.1}))},
  est:(M,L)=>{M.box(-.2,2.2,-.12,3.4,.1,.12,0x4a3630,3);for(let i=0;i<9;i++){const x=-1.7+i*.4;M.cyl(x,1.85,-.16,.018,.018,.62,i%3?0x7a4d2c:iron,3,5);if(i%3===0)for(const s of [-1,1])M.box(x+s*.035,1.5,-.16,.022,.2,.02,iron,4,{rz:s*.3});else M.box(x,1.54,-.16,.16,.1,.1,i%2?0x6b7590:0x8a94ab,4)}for(let i=0;i<5;i++)M.at(-1.4+i*.75,2.75,-.12,0,()=>{const p=[];for(let k=0;k<=9;k++){const v=-2.3+4.6*k/9;p.push([.13*sin(v),.13*cos(v),0])}tube5(M,p,.024,0x6b7389,4,5)})},
  nord:(M,L)=>{craft.window(M,-3.4,2.15,1.0,1.2,dice(71),{lit:true,stone:true});craft.window(M,3.6,2.15,1.0,1.2,dice(72),{lit:true,stone:true})},
  sud:(M,L)=>{craft.window(M,-3.0,1.95,1.0,1.2,dice(73),{lit:true,stone:true});for(let i=0;i<6;i++)M.at(2.0+(i%3)*.7,2.35-floor(i/3)*.6,-.06,0,()=>{M.box(0,0,0,.5,.4,.012,0xfff6e0,0,{rz:.06*(i%3-1)});M.ball(-.06,-.02,-.012,.09,.11,.006,i%2?0x285ce1:0xc52323,0,8);M.box(.1,.0,-.012,.02,.26,.006,0x6b7590,0,{rz:-.5});M.ball(-.06,.12,-.014,.03,.05,.006,0xf0b43c,0,6)})}},
 meuble(M,r,g){
  // Le grand foyer double : forge d'un côté, four à poterie de l'autre, une seule hotte.
  M.at(.2,0,3.1,0,()=>{M.box(0,.42,0,2.8,.84,1.2,0x9a6a52,7,{fade:.6});M.box(0,.86,-.02,2.95,.09,1.3,0x7a6a62,10);for(const s of [-1,1])M.box(s*1.3,1.4,.05,.26,1.1,1.1,0x9a6a52,7);M.lathe(0,1.9,.06,[[2.05,0],[1.8,.14],[.85,.95],[.62,1.6]],0x9a6a52,7,4,{from:PI/4,sz:.42});M.box(0,1.86,-.55,2.9,.2,.2,0x4a3630,3);M.ball(-.35,.9,-.1,.5,.12,.34,0xff7a2a,0,12,{glow:-1.4});for(let i=0;i<12;i++)M.ball(-.35+.4*sin(i*2.4),.95,-.1+.26*cos(i*2.4),.075,.055,.07,i%3?0x3a2a2a:0xffb04a,0,6,{glow:i%3?0:-1.6});M.ball(.75,.86,.05,.5,.62,.5,0xb5684a,7,13,{cap:PI*.52});M.ball(.75,1.02,-.44,.17,.16,.05,0x1c1012,0,9);M.ball(.75,.98,-.47,.12,.07,.03,0xff8a2a,0,8,{glow:-1.5});for(let i=0;i<3;i++)craft.jug(M,-1.05+i*.3,1.97,-.5,.5,[0x3f7f8f,0xd9b04a,0xb9603c][i],0xf6ead0)})
  // La table-enclume.
  M.at(1.6,0,-.35,0,()=>{M.lathe(0,0,0,[[.42,0],[.38,.07],[.34,.42],[.33,.46]],0x7a5236,3,13);M.box(0,.52,0,.5,.12,.34,0x565e72,4,{soft:.2});M.box(0,.64,0,1.95,.13,.62,0x6b7389,4,{soft:.12});M.lathe(-.98,.64,0,[[.2,0],[.17,.12],[.05,.4],[0,.44]],0x6b7389,4,10,{rz:PI/2,sx:.33});M.box(0,.712,0,1.9,.012,.9,0xb07a45,11);for(const [x,z,c] of [[-.55,.14,0x3f7f8f],[.1,-.2,0xd9b04a],[.62,.12,0xb9603c]]){M.lathe(x,.72,z,[[.05,0],[.12,.03],[.14,.08],[.12,.08]],c,4,12);M.disc(x,.775,z,.12,0xc98a3c,0,11)}craft.loaf(M,.35,.72,.25,.4,.95);M.lathe(-.2,.72,.24,[[.06,0],[.07,.13],[.06,.13]],0x8a94ab,4,9)});meubler.tabouret(M,2.95,-.35,0x7a5236);meubler.tabouret(M,.35,-.9,0x9a6a3c);M.at(1.5,0,-1.2,.2,()=>stool(M,0,0,0xb98350))
  // Le coin de Jehanne : tour, étagère de bols, jarres, lit et couverture de laine.
  M.at(-2.6,0,-1.1,0,()=>{M.lathe(0,.14,0,[[.46,-.05],[.5,0],[.46,.05]],0x9a7a52,3,16);M.disc(0,.19,0,.46,0xa98a5a,3,16);M.cyl(0,.42,0,.05,.06,.5,0x8a6240,3,7);M.cyl(0,.7,0,.27,.27,.06,0xb98a58,3,15);M.lathe(0,.73,0,[[.1,0],[.18,.07],[.2,.16],[.17,.17],[.14,.07]],0xa58a78,0,14);for(const f of [-1,1])M.box(f*.5,.34,0,.07,.68,.07,0x8a6240,3);M.box(-.5,.7,0,.3,.05,.6,0xb98350,3);M.lathe(-.5,.73,-.1,[[.07,0],[.1,.05],[.09,.08]],0xb9603c,0,10);M.ball(-.5,.79,.16,.09,.08,.09,0xa58a78,0,8)});meubler.etagere(M,-4.55,.55,.9,-PI/2,2.5,3,.46,(k,y)=>{for(let i=0;i<7;i++)M.lathe(-1.05+i*.35,y,0,[[.05,0],[.1+.02*(i%2),.05],[.11,.12+.05*(k%2)],[.07,.2],[.09,.24]],pick([0xb9603c,0x3f7f8f,0xd9b04a,0x4f8f6a,0xa85436,0xf0dcb4],i*2+k),i%2?4:0,10)});for(const [x,z,s,c] of [[-3.75,-2.75,1,0xb9603c],[-3.2,-3.05,.75,0x3f7f8f],[-4.2,-2.2,.7,0xc97a4c]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.16,0],[.3,.2],[.36,.55],[.28,.85],[.15,1.0],[.2,1.1],[.17,1.1]],c,0,14);for(const k of [.4,.55])M.lathe(0,k,0,[[.345,-.014],[.36,0],[.345,.014]],0x5a3020,0,14)},{s})
  meubler.lit(M,-3.6,2.95,PI/2,{w:1.15,l:1.9,c:0xb9603c,bois:0x7a4a34});meubler.lit(M,3.4,2.95,-PI/2,{w:1.15,l:1.9,c:0x4a4f60,bois:0x3f3a40});M.box(2.85,.66,2.7,.26,.05,.2,0x7d2b25,9,{ry:.4});M.box(2.85,.69,2.7,.22,.012,.17,0xfff3d6,0,{ry:.4});tube5(M,[[2.7,.7,2.62],[2.92,.74,2.75]],.007,0xf6ead0,0,3)
  // Le château de Milo : quatre tours, un pont-levis, des fanions.
  M.at(3.75,0,-2.35,PI/2,()=>{M.box(0,.22,0,1.0,.4,1.6,0xa9713f,11);M.box(0,.44,0,.9,.1,1.5,0xf6ead0,9);M.box(0,.5,-.2,.92,.08,1.0,0xd8322a,9);M.ball(0,.55,.6,.3,.09,.16,0xffffff,9,10);for(const s of [-1,1])for(const q of [-1,1]){M.cyl(s*.52,.55,q*.82,.15,.15,1.1,0xd9b27a,11,11);for(let i=0;i<5;i++){const v=i*tau/5;M.box(s*.52+.13*sin(v),1.15,q*.82+.13*cos(v),.08,.11,.06,0xd9b27a,11,{ry:v})}M.cyl(s*.52,1.45,q*.82,.008,.008,.6,oak,3,4);M.sheet([[s*.52,1.72,q*.82],[s*.52+.26,1.66,q*.82,.01],[s*.52,1.58,q*.82]],s*q>0?0x285ce1:0xc52323,9)}for(const s of [-1,1]){M.box(s*.52,.5,0,.05,.5,1.4,0xc99a5f,11);for(let i=0;i<5;i++)M.box(s*.52,.8,-.56+i*.28,.055,.12,.14,0xc99a5f,11)}M.box(0,.05,-1.2,.6,.05,.7,0x8a5a34,11,{rx:.05});for(const s of [-1,1])tube5(M,[[s*.28,.07,-1.5],[s*.3,.72,-.85]],.01,iron,4,3)});M.at(1.0,0,-2.6,.7,()=>{M.box(0,.5,0,.18,.2,.6,0xd9b27a,11);for(const s of [-1,1])for(const q of [-1,1])M.cyl(s*.07,.24,q*.22,.022,.026,.42,0xb98350,3,5);M.ball(0,.72,-.36,.075,.1,.16,0xd9b27a,11,8);M.box(0,.6,-.28,.1,.26,.12,0xd9b27a,11,{rx:.4});for(const s of [-1,1])M.strand([[s*.12,.03,-.45],[s*.12,.0,0],[s*.12,.03,.45]],()=>.024,0x8a5a34,3,5);for(let i=0;i<4;i++)M.ball(0,.74-.07*i,-.24+.05*i,.03,.05,.03,0xc52323,9,5)})
  meubler.tapis(M,.2,.9,3.0,1.5,[0x5a2f22,0xe0a050,0x8a3a2a]);meubler.poutres(M,[-1.9,.6],3.5,9.7,0x4a3630);M.at(-.4,2.62,-.6,0,()=>{M.cyl(0,.5,0,.015,.015,.7,iron,4,5);M.lathe(0,0,0,[[.52,-.04],[.58,0],[.52,.04]],iron,4,18);for(let i=0;i<6;i++){const v=i*tau/6,p=[];for(let k=0;k<=7;k++){const q=-2.2+4.4*k/7;p.push([.55*sin(v)+.1*sin(q)*cos(v),-.02+.1*cos(q),.55*cos(v)-.1*sin(q)*sin(v)])}tube5(M,p,.016,0x8a94ab,4,4);candle(M,.55*sin(v),.04,.55*cos(v))}})}}
// ---- Sœur Isaure : une tour ronde, des niches, et vingt heaumes qui dorment ------------------------------------
interieurs7.veille={w:7.4,d:7.4,h:5.2,octo:true,zoom:7.9,sol:['dalles',0xdfe3ea,.8,0x8fa8cc],lampes:[[0,3.0,.3,15],[-1.9,1.2,1.7,8,true]],feux:[],
 mur:{fond:[0xdfe6f2,1],genre:'lisse',bas:[0x2a5a98,11,1.05],bois:0x33507a,porche:0x33507a},
 blocs:[[0,2.75,1.7,.9],[2.75,.3,1.0,2.0],[-2.8,.2,.8,1.8]],ronds:[[1.75,-2.05,.35],[-1.6,-2.2,.35]],
 places:{isaure:[[.0,1.95,0,'polit'],[-1.95,.2,PI/2,'accoude'],[1.3,-.9,-2.2,'contemple']]},lits:{isaure:L8(2.75,.3,PI,.74)},drap:{isaure:0x2a6fb0},
 regards:[['Le dortoir des heaumes',1.55,1.45,'Vingt niches, vingt heaumes, vingt petites couvertures. Sur chacune, un prénom brodé. Le bassinet du fond s’appelle Bernard.'],['La lettre sur l’établi',-.7,1.75,'« Au chevalier qui viendra : regarde par la fente avant de regarder par l’épée. » Elle est datée d’il y a dix ans. Elle n’a pas trouvé à qui la donner.'],['Le heaume fêlé',-1.7,1.05,'Un vieux heaume, seul sur un coussin. Il a sauvé quelqu’un. Elle ne le vend pas, ne le répare pas, et ne dit pas qui.']],
 murs:(()=>{const niches=(n,y0)=>(M,L)=>{for(let j=0;j<n;j++)for(let i=0;i<2;i++){const x=-.62+i*1.24,y=y0+j*.92,c=[0xd9e4f2,0xf2b83c,0x3f9c82,0xb0302c,0x9fb2cc,0x4a5270,0xdc8c80][(i+j*2+n*3)%7],pts=[[x+.42,y-.3,-.012],[x-.42,y-.3,-.012]];for(let k=0;k<=8;k++){const v=-PI/2+PI*k/8;pts.push([x+sin(v)*.42,y+.1+cos(v)*.36,-.012])}M.sheet(pts,0x22365a,0,{single:true});M.at(x,y+.1,0,0,()=>arc8(M,.41,.13,-.11,-.01,0,{n:7,haut:.857,tons:[0xb7c3da,0xc9d3e6],clef:.025,avance:.012,jeu:0,joues:false}));M.box(x,y-.33,-.12,1.0,.07,.34,0xc9d3e6,10);M.ball(x,y-.04,-.15,.17,.19,.16,c,4,13);M.lathe(x,y-.24,-.15,[[.14,0],[.17,.08]],c,4,13);M.box(x,y-.02,-.305,.22,.032,.03,ink);M.ball(x,y-.15,-.2,.25,.13,.16,pick([0x8a35a0,0xf0b43c,0xe2572f,0x2f7391,0x2f8f6a,0xe0608a],i*2+j+n),9,10);M.box(x,y-.07,-.33,.26,.05,.03,0xffffff,9)}};
  return {1:niches(3,1.75),7:niches(3,1.75),2:niches(2,2.4),6:(M,L)=>{niches(1,3.6)(M,L);craft.window(M,0,2.15,.8,1.5,dice(75),{lit:true,arch:true,stone:true})},
  0:(M,L)=>{const c=[0x4f8fd0,0xe0b43a,0xd9582c,0xf6ead0,0x2a5a98,0x8fc7e8];M.box(0,3.1,-.03,1.4,2.0,.03,0x22365a);for(let j=0;j<7;j++)for(let i=0;i<5;i++){const x=-.54+i*.27,y=2.28+j*.27,q=hypot(x,y-3.1);M.box(x,y,-.05,.245,.245,.02,q<.32?0xe0b43a:q<.6?0xd9582c:c[(i*2+j*3)%6],0,{glow:-.6})}for(const s of [-1,1])M.box(s*.77,3.1,-.07,.14,2.3,.16,0xc9d3e6,10);for(const y of [2.02,4.18])M.box(0,y,-.07,1.7,.14,.2,0xc9d3e6,10)},
  3:(M,L)=>craft.window(M,0,2.4,.7,1.5,dice(76),{lit:true,arch:true,stone:true}),5:(M,L)=>craft.window(M,0,2.4,.7,1.5,dice(77),{lit:true,arch:true,stone:true})}})(),
 meuble(M,r,g){
  meubler.table(M,0,2.75,0,1.7,.85,.84,0xb9c4d8,0x33507a);M.ball(.35,1.02,2.7,.17,.19,.16,0xd9e4f2,4,14);M.lathe(.35,.84,2.7,[[.14,0],[.17,.08]],0xd9e4f2,4,14);M.box(.35,1.03,2.55,.22,.03,.03,ink);M.box(-.4,.855,2.65,.4,.01,.3,0xf3e2bd,0,{ry:.2});tube5(M,[[-.3,.87,2.6],[-.16,1.05,2.7]],.007,0xffffff,0,3);for(let i=0;i<4;i++)M.lathe(-.7+i*.16,.84,2.98,[[.035,0],[.045,.05],[.03,.1]],[0x4f8fd0,0xf6ead0,0xe0b43a,0xffffff][i],4,8);candle(M,.72,.84,2.9)
  // Le lit étroit, la veilleuse, la chaise au milieu d'où l'on raconte une histoire.
  meubler.lit(M,2.75,.3,PI,{w:.95,l:1.95,c:0x2a6fb0,bois:0x33507a});meubler.rond(M,-.1,-.35,1.75,[0x2a5a98,0xf6ead0,0x4f8fd0,0xf6ead0]);meubler.chaise(M,-.1,.35,.0,0x33507a,0xf6ead0);M.box(-.1,.56,.33,.26,.04,.2,0x7d2b25,9);M.box(-.1,.58,.33,.22,.02,.17,0xfff3d6)
  // L'autel de laiton : cire, chiffons, un heaume fêlé sur son coussin.
  M.at(-2.8,0,.2,-PI/2,()=>{M.box(0,.42,0,1.8,.84,.55,0x33507a,11);M.box(0,.87,-.02,1.9,.06,.65,0xb9c4d8,3);for(let i=0;i<3;i++){M.box(-.6+i*.6,.45,-.285,.5,.56,.03,0x4a6d9a,11);M.ball(-.6+i*.6,.5,-.31,.028,.028,.028,brass,4,6)}M.ball(.45,.95,0,.27,.07,.22,0x8a262e,9,12);M.ball(.45,1.12,0,.17,.19,.16,0x8a94a8,4,13);M.box(.45,1.13,-.155,.22,.03,.03,ink);tube5(M,[[.52,1.3,-.06],[.47,1.2,-.15],[.54,1.12,-.155],[.5,1.02,-.15]],.008,0x1c1418,0,3);for(let i=0;i<5;i++)M.box(-.6+.12*i,.91,.05,.14,.02,.12,[0xf6ead0,0x9fc4dd,0xffffff,0xe9d8a8,0xf6ead0][i],9,{ry:i*.5});M.lathe(-.15,.9,-.1,[[.07,0],[.08,.06],[.06,.09]],0xe0b43a,4,10)})
  for(const [x,z] of [[1.75,-2.05],[-1.6,-2.2]])M.at(x,0,z,0,()=>{for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[0,.3,0],[.16*sin(v),.2,.16*cos(v)],[.27*sin(v),0,.27*cos(v)]],()=>.022,iron,4,5)}M.cyl(0,.85,0,.022,.022,1.15,iron,4,7);M.lathe(0,1.42,0,[[.03,0],[.2,.03],[.21,.06]],brass,4,12);for(let i=0;i<5;i++)candle(M,.14*sin(i*1.26),1.46,.14*cos(i*1.26));candle(M,0,1.46,0)});M.cyl(0,4.1,.3,.014,.014,1.7,iron,4,5);for(const [q,y] of [[.95,3.25],[.55,3.55]]){M.lathe(0,y,.3,[[q-.05,-.035],[q,0],[q-.05,.035]],brass,4,22);for(let i=0;i<10;i++)candle(M,(q-.02)*sin(i*tau/10),y+.03,.3+(q-.02)*cos(i*tau/10))}tube5(M,[[1.1,5.1,-1.4],[1.1,1.35,-1.4]],.014,0xc9a870,9,4);M.ball(1.1,1.3,-1.4,.04,.07,.04,0x2a6fb0,9,7)}}
// ---- Aubin : une cage d'escalier pleine d'échos ------------------------------------------------------------------
interieurs7.trompe={w:7.4,d:7.4,h:5.6,octo:true,zoom:8.1,sol:['lames',0xa9713f,.42],lampes:[[.3,3.1,.2,16],[-1.8,1.1,1.6,8,true]],
 mur:{fond:[0xf0dcb4,2],genre:'lisse',bas:[0x9a2a2a,11,1.0],bois:0x6a3026,porche:0x6a3026},
 blocs:[[.1,2.6,1.2,.9],[-2.75,.2,1.0,2.0]],ronds:[[2.55,-1.2,.45],[2.4,1.0,.5],[-1.55,-2.2,.4],[1.3,-2.45,.3]],
 places:{aubin:[[.1,1.75,0,'appelle'],[1.0,-.2,PI*.8,'ecritDebout'],[-1.35,1.1,PI/2,'contemple']]},lits:{aubin:L8(-2.75,.2,PI,.74)},drap:{aubin:0xc02a2a},
 regards:[['Le miroir du héraut',1.5,1.3,'Un grand miroir, et à la craie, sur le bord : « Plus fort. Moins fort. Souris. Pas comme ça. »'],['Le mur des trompes',-1.3,1.6,'Onze trompes, de la plus grave à la plus aiguë. La douzième place est vide. « Prêtée à mon père », dit l’étiquette. La date a trente ans.'],['Le cornet acoustique',1.75,-1.05,'Un tuyau descend du toit jusqu’à l’oreiller. On y entend toute la place. Quelqu’un, en bas, commande une brioche.']],
 murs:{0:(M,L)=>{craft.banner(M,0,4.6,1.7,2.4,0xb52a2a,m=>craft.sun(m,1.1));},1:(M,L)=>{for(let i=0;i<4;i++)M.at(.0,1.6+i*.62,-.16,0,()=>{const k=1.15-.17*i;tube5(M,[[-.6*k,0,0],[.2*k,.03,0],[.5*k,.05,0]],.02,brass,4,6);M.lathe(.5*k,.05,0,[[.02,0],[.045,.1*k],[.17*k,.3*k]],brass,4,12,{rz:-PI/2});if(i%2===0)M.sheet([[-.4*k,0,0],[.1*k,.01,0],[.1*k,-.3,0,.01],[-.15*k,-.36,0,.012],[-.4*k,-.3,0,.01]],i?0x1f4d9c:0xb52a2a,9)})},
  7:(M,L)=>{craft.window(M,0,3.3,.9,1.8,dice(81),{lit:true,arch:true,stone:true});for(let i=0;i<5;i++)M.cyl(-.7+i*.35,1.4,-.14,.05,.05,.62,[0xf6ead0,0xe0c890][i%2],0,8,{rz:.05*(i-2)});M.box(0,1.12,-.16,2.0,.06,.26,0x6a3026,3)},
  2:(M,L)=>{M.box(0,2.0,-.06,1.0,2.1,.08,0xc9982c,4);M.box(0,2.0,-.11,.84,1.92,.02,0xbfd6e6,4,{glow:-.12});M.sheet([[.3,2.8,-.125],[.1,2.8,-.125],[-.3,1.4,-.125],[-.1,1.4,-.125]],0xffffff,0);M.lathe(0,3.12,-.06,[[0,-.03],[.24,-.03],[.24,.03],[0,.03]],0xc9982c,4,12,{rx:PI/2,arc:PI,from:-PI/2})},
  6:(M,L)=>{for(let j=0;j<4;j++)for(let i=0;i<5;i++){M.box(-.8+i*.4,1.5+j*.36,-.14,.36,.32,.3,0x6a3026,11);M.cyl(-.8+i*.4,1.5+j*.36,-.31,.08,.08,.14,(i+j)%3?0xf6ead0:0xe0c890,0,7,{rx:PI/2});if((i*3+j)%4===0)M.ball(-.8+i*.4,1.44+j*.36,-.37,.03,.03,.012,0xc52323,0,6)}},3:(M,L)=>craft.window(M,0,2.6,.7,1.5,dice(82),{lit:true,arch:true,stone:true}),5:(M,L)=>craft.banner(M,0,4.2,1.0,1.9,0xf0b43c,null)},
 meuble(M,r,g){
  // L'escalier en vis : les marches sortent du mur et montent vers la tribune.
  for(let i=0;i<17;i++){const v=2.35-i*.29,q=2.85,y=.22+i*.235;if(y>4.6)break;M.at(q*sin(v),y,q*cos(v),v,()=>{M.box(0,0,.1,.92,.09,.95,i%2?0xb98350:0xa9713f,3);M.box(0,-.12,.3,.1,.2,.4,0x6a3026,3)});if(i%2===0)M.cyl((q-.4)*sin(v),y+.4,(q-.4)*cos(v),.016,.016,.8,brass,4,4)}{const p=[];for(let i=0;i<17;i++){const v=2.35-i*.29;p.push([2.45*sin(v),1.05+i*.235,2.45*cos(v)])}tube5(M,p,.03,0x6a3026,3,6)}
  // La chaire où l'on répète, le pot de miel, la petite estrade.
  M.at(.1,0,2.6,0,()=>{M.box(0,.09,-.55,1.5,.18,1.3,0x9a2a2a,11);M.box(0,.7,0,1.0,1.05,.55,0x6a3026,11);for(const s of [-1,0,1])M.box(s*.33,.72,-.29,.28,.8,.03,0x8a4434,11);M.box(0,1.28,-.06,1.15,.07,.66,0xc9982c,4,{rx:-.28});M.box(0,1.34,-.08,.66,.02,.42,0xf6ead0,0,{rx:-.28});M.at(0,.75,-.315,0,()=>craft.sun(M,.4,0xf0b43c));M.lathe(.42,1.36,.16,[[.05,0],[.08,.05],[.07,.13],[.05,.15]],0xe0a02c,4,10);M.cyl(.46,1.56,.16,.008,.008,.2,0xb98350,3,4,{rz:-.3})})
  meubler.lit(M,-2.75,.2,PI,{w:1.0,l:1.95,c:0xc02a2a,bois:0x6a3026});tube5(M,[[-3.1,5.4,-.5],[-3.1,1.6,-.5],[-2.95,1.2,-.62]],.05,brass,4,8);M.lathe(-2.95,1.2,-.62,[[.05,0],[.09,.05],[.2,.2]],brass,4,13,{rx:-2.4});meubler.rond(M,-.1,-.4,1.6,[0x9a2a2a,0xf0c04a,0xf6ead0,0x9a2a2a]);M.at(2.55,0,-1.2,0,()=>{M.cyl(0,.33,0,.42,.42,.6,0xc02a2a,9,16);for(const y of [.05,.62])M.lathe(0,y,0,[[.42,-.03],[.45,0],[.42,.03]],0xf0c04a,4,16);for(let i=0;i<8;i++){const v=i*PI/4;tube5(M,[[.44*sin(v),.06,.44*cos(v)],[.44*sin(v+.39),.6,.44*cos(v+.39)],[.44*sin(v+.78),.06,.44*cos(v+.78)]],.009,0xfff2dc,9,3)}M.disc(0,.645,0,.41,0xf6ead0,9,16);for(const s of [-1,1])tube5(M,[[s*.1,.67,.15],[s*.2,.67,-.25]],.014,0xd9b27a,3,4)})
  M.at(-1.55,0,-2.2,0,()=>{for(let i=0;i<7;i++)M.cyl(.13*sin(i*.9),.45,.13*cos(i*.9),.03,.03,.9+.1*(i%3),[0xf6ead0,0xe0c890,0xf6ead0][i%3],0,7,{rx:.08*cos(i),rz:.08*sin(i)});M.lathe(0,0,0,[[.24,0],[.27,.35],[.25,.36]],0x8a5a34,3,13)});M.at(1.3,0,-2.45,0,()=>{for(let i=0;i<5;i++)M.lathe(.12*sin(i*1.26),0,.12*cos(i*1.26),[[.06,0],[.085,.06],[.08,.15],[.055,.18]],i%2?0xe0a02c:0xc98a1c,4,9)});M.cyl(.3,4.6,.2,.014,.014,1.6,iron,4,5);meubler.lustre(M,.3,3.4,.2,.75,8,0xc9982c);for(let i=0;i<12;i++){const x=-1.2+.7*sin(i*2.1)*1.6,z=-.3+.8*cos(i*2.7)*1.3;M.box(x,hypot(x+.1,z+.4)<1.72?.046:.02,z,.17,.008,.12,0xfdf6e4,0,{ry:i*1.1})}}}
metiers.ecritDebout=(Q,n,T)=>{mainG(Q,-.14,.92,-.28);mainD(Q,mix(-.02,.12,cadence(T,1.8)),.98+.012*sin(T*22),-.32);coudes(Q,.9,-.6,.3);Q.trx=-.2;Q.urx=-.03}
// ---- Mahaut et Florimond : la serre en bas, le grenier aux rimes en haut ----------------------------------------
interieurs7.serre={w:9.4,d:7.8,h:4.5,zoom:8.1,sol:['dalles',0xd9cdb4,1.0,0xc4b594],lampes:[[.4,3.0,-.2,17],[-2.9,1.2,1.9,9,true]],
 mur:{fond:[0xe6efdc,1],genre:'colombes',croix:false,pas:1.6,bas:[0xb5684a,7,.95],bois:0x6f8f7a,porche:0x6f8f7a},
 blocs:[[2.0,1.05,2.4,1.0],[-3.3,2.9,2.4,1.6],[4.2,-.9,.9,3.4],[-4.35,-1.2,.8,2.6]],ronds:[[-.6,-.9,.95],[1.0,3.25,.4],[2.6,3.2,.4],[-1.4,1.6,.22],[-2.0,2.6,.22],[3.0,-2.9,.4]],
 places:{mahaut:[[2.0,.2,PI,'bouquet'],[3.35,-.9,-PI/2,'range']],florimond:[[-2.4,.3,-.4,'joue'],[-3.4,-1.2,PI/2,'cherche']]},lits:{mahaut:L8(-3.3,2.85,PI/2,.76),florimond:L8(-3.2,2.85,PI/2,2.75)},drap:{mahaut:0xe0608a,florimond:0x6a2f9a},
 regards:[['Les boulettes de papier',-2.2,-.6,'Vingt-six essais. « Heaume, pomme, chrome, baume… » Le dernier dit : « Heaume, homme. Non. Heaume, fantôme ! » C’est souligné trois fois, puis barré.'],['Le rosier noir',1.9,2.1,'Une rose presque noire, sous cloche. « Pour le jour où je n’éternuerai plus », a écrit Mahaut. Il y a une date de naissance.'],['Le bassin',-.6,-2.1,'Trois carpes. L’une suit les pas de Florimond et bat la mesure avec la queue. Elle est toujours en avance.']],
 murs:(()=>{const verre=(x,y,w,h)=>(M)=>{M.box(x,y,-.015,w,h,.02,0x8fc3d0,0,{glow:.55});M.sheet([[x+w*.4,y+h*.45,-.03],[x+w*.1,y+h*.45,-.03],[x-w*.4,y-h*.3,-.03],[x-w*.4,y-h*.05,-.03]].reverse(),0xdff2f6,0,{single:true,glow:.5});for(let i=0;i<=3;i++)M.box(x-w/2+i*w/3,y,-.05,.05,h,.07,0x6f8f7a,3);for(let j=0;j<=3;j++)M.box(x,y-h/2+j*h/3,-.05,w,.05,.07,0x6f8f7a,3)};
  return {nord:(M,L)=>{for(const x of [-.4,1.75,3.6])verre(x,2.65,1.5,2.9)(M)},est:(M,L)=>{for(const x of [-2.3,-.4,1.6])verre(x,2.65,1.5,2.9)(M)},ouest:(M,L)=>{verre(-2.4,2.2,1.4,2.0)(M);M.at(.6,1.7,-.12,0,()=>{M.ball(0,0,0,.24,.31,.12,0xb9762f,11,14);M.cyl(0,.02,-.12,.065,.065,.012,0x4a2c1c,0,12,{rx:PI/2});M.box(0,.5,0,.07,.55,.05,0x5a3626,3)});M.at(1.3,1.75,-.1,0,()=>{M.box(0,0,0,.26,.5,.07,0x8a4a26,11,{taper:.2});M.box(0,.45,0,.05,.5,.04,0x3a2218,3);for(const s of [-1,1])M.ball(s*.07,0,-.05,.02,.06,.01,ink,0,6)});M.at(2.0,1.7,-.1,0,()=>{for(let i=0;i<6;i++)M.cyl(-.15+i*.06,-.03*i,0,.022,.022,.5-.06*i,0xd9a86a,3,6);M.box(0,.08,-.03,.38,.05,.02,0x6a2f9a,9)})},sud:(M,L)=>{for(const s of [-1,1])verre(s*2.9,2.4,1.9,2.3)(M)}}})(),
 meuble(M,r,g){
  const vert=(x,y,z,q,c=0x6d9a48)=>futaie.boule(M,x,y,z,q,q*.85,q,c,7),fleur=(x,y,z,q,c)=>{for(let k=0;k<5;k++){const e=k*tau/5+x;M.ball(x+q*.62*sin(e),y,z+q*.62*cos(e),q*.46,q*.3,q*.46,c,0,5)}M.ball(x,y+q*.12,z,q*.32,q*.3,q*.32,c===0xf6c244?0x8a4a20:0xf6c244,0,5)},pot=(x,y,z,s,c,fl,h=.5)=>{M.lathe(x,y,z,[[.12*s,0],[.17*s,.2*s],[.19*s,.26*s],[.16*s,.27*s]],c,0,11);vert(x,y+(.26+h*.4)*s,z,.24*s,0x7dab49);if(fl!==null)for(let i=0;i<5;i++)fleur(x+.2*s*sin(i*2.4),y+(.3+h*.5)*s+.08*s*(i%3),z+.2*s*cos(i*2.4),.085*s,fl)}
  // Bassin aux carpes, au milieu, et son nénuphar.
  M.lathe(-.6,0,-.9,[[.98,0],[1.0,.34],[.86,.36],[.84,.1]],0xc9b594,2,22);M.lathe(-.6,.34,-.9,[[1.03,0],[1.03,.07],[.82,.07],[.82,0]],0xe6d9bc,10,22);M.disc(-.6,.27,-.9,.85,0x5fb0b8,0,22);for(const [x,z,c] of [[-.85,-.75,0xe2572f],[-.35,-1.1,0xf6ead0],[-.5,-.5,0xf0a03c]])craft.fish(M,x,.27,z,x*7,.32,c);for(const [x,z] of [[-.25,-.65],[-1.05,-1.15],[-.75,-1.4]])M.cyl(x,.285,z,.14,.14,.012,0x5f9a45,0,12);fleur(-.25,.33,-.65,.13,0xf6d0dc)
  // Table de rempotage, bouquets, rose sous cloche.
  meubler.table(M,2.0,1.05,0,2.4,.95,.86,0xa9b394,0x6f8f7a);for(let i=0;i<4;i++)craft.bouquet(M,1.05+i*.42,.98,1.15,.95,[0xe8483f,0xf6c244,0xffffff,0xb565c9][i],[0xf59ab8,0xff9a3d,0xf59ab8,0x8a5fc9][i],g,i%3);for(let i=0;i<4;i++)M.lathe(1.05+i*.42,.86,1.15,[[.07,0],[.09,.15],[.085,.18]],[0x9fb0b8,0xb9603c,0x7f97a8,0xd9b795][i],4,10);M.at(2.85,.86,.95,0,()=>{M.cyl(0,.02,0,.17,.17,.04,0x5a3626,3,14);tube5(M,[[0,.04,0],[.02,.2,0],[0,.32,0]],.008,0x3f5f2f,0,4);M.ball(0,.36,0,.06,.055,.06,0x3a0f1c,0,9);M.lathe(0,.04,0,[[.15,0],[.155,.28],[.1,.44],[0,.5]],0xdff2f6,4,14,{glow:-.06})});for(const [x,q] of [[1.3,.3],[2.2,.7]])M.at(x,.875,.8,q,()=>{M.box(0,0,0,.03,.012,.2,0xd8e2f0,4);M.box(0,.01,.14,.035,.025,.12,0xb98350,3)})
  // Gradins de pots le long de la verrière, agrumes, glycine sur les poutres.
  for(let k=0;k<3;k++){M.box(4.35-k*.32,.34+k*-.0+(2-k)*.34,-.9,.36,.05,3.3,0x8aa392,3);for(const z of [-2.3,.5])M.box(4.35-k*.32,(.34+(2-k)*.34)/2,z,.3,.34+(2-k)*.34,.06,0x6f8f7a,3)}for(let k=0;k<3;k++)for(let i=0;i<5;i++)pot(4.35-k*.32,.37+(2-k)*.34,-2.2+i*.65,.72,pick([0xb9603c,0x3f7f8f,0xd9b795],i+k),pick([0xe8483f,0xffffff,0xf6c244,0xb565c9,0xf59ab8,null],i*2+k),.5)
  for(const [x,z,c] of [[1.0,3.25,0xff9a2e],[2.6,3.2,0xf4d03c],[3.0,-2.9,0xff9a2e]]){M.lathe(x,0,z,[[.22,0],[.32,.32],[.36,.44],[.3,.45]],0xb9603c,0,14);M.cyl(x,.85,z,.05,.04,.85,0x7a5236,3,7);for(const [a1,b1,c1,q] of [[0,1.55,0,.5],[.28,1.3,.14,.34],[-.26,1.34,-.1,.36]])futaie.boule(M,x+a1,b1,z+c1,q,q*.85,q,0x4f8a3a,9);for(let i=0;i<9;i++)M.ball(x+.44*sin(i*2.4),1.2+.08*i,z+.44*cos(i*2.4),.07,.07,.07,c,0,7)}
  meubler.poutres(M,[-2.4,0,2.3],4.5,9.3,0x6f8f7a);for(const z of [-2.4,0])for(let i=0;i<9;i++){const x=-3.9+i*.98+.2*(z<0);vert(x,4.18,z,.3,0x7dab49);for(let k=0;k<5;k++)M.ball(x+.05*sin(k*2),3.92-.13*k,z+.05*cos(k*2),.115-.018*k,.08,.115-.018*k,k%2?0xb58ae0:0x9a6fd0,0,6)}
  // Le grand lit de Mahaut sous la mezzanine ; au-dessus, l'antre de Florimond, son échelle et ses papiers.
  meubler.lit(M,-3.35,2.85,PI/2,{w:1.3,l:2.0,c:0xe0608a,bois:0x6f8f7a});for(const [x,z] of [[-2.0,2.05],[-2.0,3.6],[-4.5,2.05]])M.box(x,1.2,z,.12,2.4,.12,0x6f8f7a,3);M.box(-3.25,2.42,2.85,2.7,.1,1.75,0xb98350,11);for(let i=0;i<9;i++)M.cyl(-4.5+i*.31,2.72,2.0,.018,.018,.5,0x6f8f7a,3,5);M.box(-3.25,2.98,2.0,2.7,.05,.06,0x6f8f7a,3);M.box(-3.2,2.53,2.85,1.95,.14,.95,0xf6ead0,9);M.box(-3.0,2.62,2.85,1.5,.07,1.0,0x6a2f9a,9);M.ball(-4.05,2.68,2.85,.16,.09,.36,0xffffff,9,10);M.at(-1.72,0,2.5,PI/2,()=>{for(const s of [-1,1])M.box(s*.2,1.25,0,.05,2.6,.05,0xa9713f,3);for(let i=0;i<8;i++)M.cyl(0,.25+i*.3,0,.018,.018,.42,0xb98350,3,5,{rz:PI/2})},{rx:-.2})
  M.at(-4.35,0,-1.2,-PI/2,()=>{meubler.table(M,0,0,0,2.5,.75,.8,0xb98350,0x5a2488);const w=dice(26);for(let i=0;i<14;i++)M.box(w(-1.1,1.1),.808+.004*i,w(-.25,.25),.24,.004,.32,0xfdf6e4,0,{ry:w(-1,1)});M.lathe(.8,.8,.1,[[.03,0],[.05,.03],[.03,.07]],0x26304f,4,8);tube5(M,[[.8,.86,.1],[.9,1.1,.05]],.008,0xffffff,0,3);candle(M,-.9,.81,.15);meubler.chaise(M,-.1,-.75,PI,0x5a2488,0xf6c244)});{const w=dice(27);for(let i=0;i<26;i++)M.ball(w(-3.8,-1.2),.06,w(-2.6,1.2),w(.05,.085),w(.045,.07),w(.05,.085),0xfdf6e4,0,6,{bump:.2})}meubler.fauteuil(M,-1.4,1.35,.5,0x7a3fae)}}
// ---- Ysée et Tibère : deux bureaux dos à dos au fond d'un puits de livres ----------------------------------------
interieurs7.etoiles={w:8.4,d:8.2,h:5.8,zoom:8.4,sol:['lames',0x5a4a5a,.5],lampes:[[-.2,3.4,.1,17],[2.9,1.3,1.6,8]],
 mur:{fond:[0x2a3158,1],genre:'lisse',bois:0x4a3040,porche:0x4a3040},
 blocs:[[0,.3,2.6,1.9],[3.3,2.9,1.7,1.7],[-3.4,2.9,1.6,1.6]],ronds:[[2.5,-2.2,.6],[-3.1,-1.7,.6],[-1.6,3.2,.4]],
 places:{ysee:[[1.75,.7,PI/2,'consigneDebout'],[1.6,-2.3,-PI/2-.3,'contemple'],[2.2,1.3,-2.4,'lit']],tibere:[[-1.75,.0,-PI/2,'ecritDebout'],[-2.4,1.3,.9,'lit']]},lits:{ysee:L8(3.3,2.8,-PI/2,.72),tibere:L8(-3.35,2.8,PI/2,.72)},drap:{ysee:0x1d2a5c,tibere:0x5a3f5f},
 regards:[['Le ciel suspendu',.0,-1.6,'Sept astres de laiton tournent autour d’une lampe. L’un d’eux porte des moustaches. « Hypothèse », dit une note d’Ysée. « Portrait », dit une note de Tibère.'],['Le parchemin sans fin',-2.6,-.9,()=>'Il fait trois fois le tour de la pièce. Vers la fin, on lit : « Et ce soir-là, '+prenom7()+' poussa la porte. » L’encre est encore fraîche.'],['La marmite oubliée',2.9,-1.2,'Une soupe, froide depuis longtemps. Dedans, une plume, un compas et un marque-page. Ysée a noté le niveau du liquide chaque jour.']],
 murs:(()=>{const R=(s,trou)=>(M,L)=>{const r=dice(s),n=9;for(let k=0;k<=n;k++)M.box(0,.12+k*.58,-.17,L-.1,.05,.36,0x6a4a4a,3);const m=Math.round(L/1.35);for(let i=0;i<=m;i++)M.box(-L/2+.06+i*(L-.12)/m,2.75,-.17,.07,5.3,.36,0x5a3a40,3);for(let k=0;k<n;k++)for(let i=0;i<m;i++){const x=-L/2+.06+(i+.5)*(L-.12)/m,w=(L-.12)/m-.12;if(trou?.(x,.4+k*.58))continue;if((i*3+k*2)%7===3){M.ball(x-.25,.27+k*.58,-.2,.12,.12,.12,[0xf0c860,0x7fb0c8,0xd9d4cc][(i+k)%3],4,9);for(let q=0;q<3;q++)M.box(x+.2,.18+k*.58+q*.07,-.2,.36,.06,.24,pick([0x7a2a2a,0x3f7d5a,0xd59a38],q+k),3)}else meubler.livres(M,x,.146+k*.58,-.19,w,r,{h:[.3,.48],p:.24,L:[0x7a2a2a,0x28406f,0x2f6f5a,0xc98a3c,0x5a3f7a,0x8a5a34,0x3f4f8a,0xb9a184]})}};
  return {nord:R(91,(x,y)=>abs(x)<1.0&&y>2.2&&y<4.7),ouest:R(92),est:R(93,(x,y)=>abs(x+1.9)<.9&&y>1.2&&y<3.6),sud:(M,L)=>{for(const s of [-1,1])R(94+s,(x,y)=>false)&&craft.window(M,s*2.7,2.4,1.0,2.0,dice(95+s),{lit:true,arch:true,frame:0x4a3040});craft.banner(M,0,5.2,1.5,1.4,0x1d2a5c,m=>{for(let i=0;i<7;i++)m.ball(-.5+i*.17,.25*sin(i*2),-.02,.035,.035,.01,0xffe08a,4,5)})}}})(),
 meuble(M,r,g){
  // La grande fenêtre du nord et sa lunette ; un œil-de-bœuf à l'est.
  M.at(0,0,4.1,0,()=>{craft.window(M,0,3.45,1.7,2.3,dice(97),{lit:true,arch:true,frame:0x6a4a4a,cols:3,rows:4});for(let i=0;i<9;i++)M.ball(-.7+i*.18,2.6+.9*abs(sin(i*2.3)),-.05,.018,.018,.008,0xfff2c0,0,4,{glow:-.6})});M.at(4.2,2.4,-1.9,PI/2,()=>{M.cyl(0,0,-.04,.72,.72,.04,0x8fb0d8,0,22,{rx:PI/2,glow:.6});ring3(M,0,0,-.08,.74,.06,brass,4,24,{rx:PI/2});for(let i=0;i<3;i++)M.box(0,0,-.07,.03,1.4,.03,0x6a4a4a,3,{rz:i*PI/3})})
  M.at(2.5,0,-2.2,-.7,()=>{for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[0,1.2,0],[.5*sin(v),0,.5*cos(v)]],()=>.03,0x8a5a34,3,6)}M.ball(0,1.24,0,.09,.09,.09,brass,4,9);M.at(0,1.34,0,0,()=>{M.cyl(0,0,-.3,.12,.09,1.2,0x7a2a2a,9,14,{rx:-PI/2});for(const [z,q] of [[-.9,.135],[-.3,.115],[.3,.1]])M.lathe(0,0,z,[[q-.01,-.03],[q+.012,0],[q-.01,.03]],brass,4,14,{rx:-PI/2});M.cyl(0,0,.42,.055,.05,.24,brass,4,10,{rx:-PI/2})},{rx:.62})})
  // Deux bureaux dos à dos : cartes du ciel d'un côté, l'histoire du Tournoi de l'autre.
  for(const [s,c] of [[1,0x4a5a8a],[-1,0x7a5a4a]])meubler.table(M,s*.65,.3,PI/2,1.9,1.25,.8,c===0x4a5a8a?0x8a7a9a:0xa9805a,0x4a3040);M.box(.7,.812,.35,.85,.01,1.2,0x1d2a5c,0);for(let i=0;i<24;i++){const w=i*2.4,q=.12+.022*i;M.ball(.7+q*sin(w)*.8,.82,.35+q*cos(w),.014,.006,.014,0xffe08a,0,4,{glow:-.4})}rond5(M,.7,.822,.35,.001,.001,brass,4);M.at(1.05,.81,-.35,.4,()=>{meubler.livres(M,0,0,0,.4,dice(98),{h:[.2,.3]})});M.at(.35,.81,.95,0,()=>{for(let i=0;i<3;i++)M.box(0,.03+i*.06,0,.34,.055,.24,[0x7a2a2a,0x3f7d5a,0xc98a3c][i],3,{ry:.2*i})});for(let i=0;i<9;i++)M.box(-.7+.12*sin(i*2),.812+.004*i,.3+.4*cos(i*1.7),.3,.004,.22,0xf3e2bd,0,{ry:i*.7});M.lathe(-1.0,.8,-.3,[[.04,0],[.065,.04],[.04,.09]],0x26304f,4,9);tube5(M,[[-1.0,.88,-.3],[-.88,1.2,-.36]],.009,0xffffff,0,3);candle(M,-.4,.8,.95);candle(M,.4,.8,-.45)
  meubler.chaise(M,1.55,.0,-PI/2,0x4a3040,0x1d2a5c);
  // Le parchemin qui fait trois fois le tour, l'échelle sur son rail, les nids où l'on dort.
  for(let i=0;i<54;i++){const v=i*.24,q=2.15+.55*sin(i*.21)+.012*i,x=-.1+q*sin(v)*1.12,z=-.15+q*cos(v),b=v+.24,q2=2.15+.55*sin((i+1)*.21)+.012*(i+1),x2=-.1+q2*sin(b)*1.12,z2=-.15+q2*cos(b),w=.17,e=.02+.0009*i;M.sheet([[x*(1-w/q),e,z*(1-w/q)],[x*(1+w/q),e,z*(1+w/q)],[x2*(1+w/q2),e+.001,z2*(1+w/q2)],[x2*(1-w/q2),e+.001,z2*(1-w/q2)]].reverse(),i%2?0xf3e2bd:0xeed9ae,0,{single:true});if(i%2)M.box((x+x2)/2,e+.006,(z+z2)/2,.18,.002,.012,0x5a4a58,0,{ry:v})}
  M.at(-3.75,0,-.6,-PI/2,()=>{for(const s of [-1,1])M.box(s*.22,2.2,0,.055,4.5,.055,0x8a5a34,3);for(let i=0;i<13;i++)M.cyl(0,.3+i*.33,0,.019,.019,.46,0xb98350,3,5,{rz:PI/2})},{rx:-.13});M.cyl(-3.95,4.35,0,.025,.025,7.6,brass,4,6,{rx:PI/2})
  for(const [x,c,c2] of [[3.3,0x1d2a5c,0xffe08a],[-3.4,0x5a3f5f,0xc9a040]]){for(let i=0;i<3;i++)M.box(x,.09+i*.12,2.9,1.65-.05*i,.12,1.6-.05*i,pick([0x7a2a2a,0x3f7d5a,0x28406f],i),3);M.box(x,.47,2.9,1.55,.16,1.3,0xf0e6d2,9,{soft:.3});M.box(x-Math.sign(x)*.2,.55,2.85,1.15,.07,1.25,c,9,{soft:.3});for(let i=0;i<7;i++)M.ball(x-Math.sign(x)*.2+.45*sin(i*2.4),.59,2.85+.45*cos(i*2.4),.03,.01,.03,c2,4,5);M.ball(x+Math.sign(x)*.6,.6,2.85,.16,.09,.34,0xffffff,9,10)}
  // Les astres.
  M.cyl(-.1,4.7,.1,.012,.012,2.1,brass,4,5);M.ball(-.1,3.6,.1,.26,.26,.26,0xffdf8a,4,15,{glow:-1.1});[[.55,0xc9713c,.075],[.85,0x7fb0c8,.1],[1.15,0x5f8f6a,.095],[1.45,0xd9582c,.085],[1.8,0xe0b45a,.18]].forEach(([q,c,e],i)=>{const v=i*1.9+.4;ring3(M,-.1,3.6,.1,q,.01,brass,4,30,{rx:.12*(i-2),rz:.1*(2-i)});M.ball(-.1+q*sin(v),3.6+.1*(i-2)*sin(v)*.0,.1+q*cos(v),e,e,e,c,4,12);if(i===4){ring3(M,-.1+q*sin(v),3.6,.1+q*cos(v),e*1.6,.018,0xf6ead0,4,18,{rx:.3})}if(i===1)for(const s of [-1,1])tube5(M,[[-.1+q*sin(v),3.57,.1+q*cos(v)-.1],[-.1+q*sin(v)+s*.09,3.6,.1+q*cos(v)-.09]],.012,0x3a2418,0,4)})
  M.at(-3.1,0,-1.7,0,()=>{M.lathe(0,0,0,[[.24,0],[.06,.06],[.05,.4]],0x5a3a40,3,9);M.ball(0,.86,0,.4,.4,.4,0x3f6f9a,4,18);for(const [a1,b1,q] of [[.4,.3,.19],[2.2,-.1,.22],[3.9,.4,.16],[5.2,-.3,.15]])M.ball(.35*sin(a1)*cos(b1),.86+.35*sin(b1),.35*cos(a1)*cos(b1),q,q*.8,q,0xc9a85a,0,9);ring3(M,0,.86,0,.46,.02,brass,4,24,{rx:.4})});M.at(-1.6,0,3.2,0,()=>{for(let i=0;i<9;i++)M.box(.05*sin(i*2),.05+i*.1,.04*cos(i*2),.44,.095,.32,pick([0x7a2a2a,0x3f7d5a,0x28406f,0xc98a3c,0x5a3f7a],i),3,{ry:i*.6});M.lathe(0,.95,0,[[.09,0],[.11,.08],[.09,.1]],0x3b3f55,4,10)})}}
// ---- Nine et Bertrande : un bassin, des cordes, du linge et des secrets ----------------------------------------------
interieurs7.lavoir={w:9.4,d:7.2,h:3.5,zoom:7.6,sol:['dalles',0xe6edf0,.75,0x9fc4dd],lampes:[[-3.2,1.2,1.9,11,true],[.8,2.6,-.4,15]],feux:[[-3.25,.2,2.75,.95]],
 mur:{fond:[0xf4f8f6,1],genre:'carreaux',carreau:0x5fa8c4,filet:0x2f7391,haut:1.4,bois:0x8fb0b8,porche:0x6f97a3},
 blocs:[[.7,.5,2.7,1.9],[-3.25,3.05,2.3,1.0],[3.7,2.75,1.8,1.3],[.6,3.15,1.9,.8],[-4.3,-.9,.7,2.6]],ronds:[[3.9,-.4,.4],[3.6,-2.4,.55],[-2.0,-2.6,.4]],
 places:{nine:[[.7,-.75,PI,'lave'],[-1.9,.4,PI/2+.4,'regardeHaut']],bertrande:[[2.6,.3,PI/2,'puise'],[-2.9,1.6,PI,'essuieChope']]},lits:{nine:L8(3.7,3.0,-PI/2,.74),bertrande:L8(3.7,3.0,-PI/2,1.62)},drap:{nine:0xe0702f,bertrande:0x3f7257},
 regards:[['Les bocaux à secrets',-3.4,-.9,'Quarante bocaux, quarante papiers pliés. « Le héraut », « La brioche », « Qui a volé le tabouret ». Celui qui porte ton nom est vide. Une étiquette dit : « Bientôt. »'],['Les vingt seaux',2.7,-1.7,'Numérotés de un à vingt. Le treize a un nœud. « C’est lui qui a éteint le four de Jehanne », dit une plaque de cuivre.'],['Le linge du dessus',-1.2,-1.2,'Une tunique minuscule, propre comme un sou neuf, repassée chaque semaine. Personne ne la porte. Nine change de sujet.']],
 murs:{nord:(M,L)=>{craft.window(M,.7,2.4,1.5,1.2,dice(101),{lit:true,cols:3,frame:0x6f97a3})},est:(M,L)=>{craft.window(M,-1.4,2.3,1.0,1.2,dice(102),{lit:true,frame:0x6f97a3})},sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.9,2.1,1.2,1.3,dice(103+s),{lit:true,frame:0x6f97a3,cols:3})},ouest:(M,L)=>{M.box(-.9,2.6,-.05,2.6,.05,.04,0x6f97a3,3)}},
 meuble(M,r,g){
  // Le bassin : margelle, eau, mousse, planche à laver.
  M.at(.7,0,.5,0,()=>{for(const [x,z,w,d] of [[0,.86,2.7,.22],[0,-.86,2.7,.22],[1.24,0,.22,1.5],[-1.24,0,.22,1.5]]){M.box(x,.3,z,w,.6,d,0xc9d6da,10,{fade:.8});M.box(x,.62,z,w+.06,.07,d+.06,0xf2f6f6,10)}M.box(0,.48,0,2.3,.02,1.55,0x7fc4dc,0);for(let i=0;i<30;i++){const x=-.95+(i*.37%1)*1.9,z=-.6+(i*.61%1)*1.2;M.ball(x,.5,z,.07+.05*(i%3),.05+.03*(i%3),.07+.05*(i%3),0xffffff,0,7)}M.at(-.5,.62,-.72,0,()=>{M.box(0,.1,.1,.5,.05,.6,0xc99a5f,3,{rx:-.5});for(let i=0;i<6;i++)M.box(0,.17+i*.028,-.06+i*.05,.42,.02,.03,0x8a5a34,3)});for(const [x,z,c] of [[.4,.1,0xe8a08a],[.8,-.3,0x9fc4dd],[-.7,.35,0xf0d27a]])M.ball(x,.5,z,.2,.07,.15,c,9,9,{bump:.2});tube5(M,[[0,1.35,1.0],[0,1.42,.75],[0,1.28,.62]],.045,0xc9713c,4,8);M.cyl(0,.95,1.02,.055,.055,.9,0xc9713c,4,9);M.box(.14,1.2,1.02,.3,.03,.03,brass,4)})
  // Les cordes à linge : trois travées, du drap au bas dépareillé.
  const etend=(x0,z0,x1,z1,y,s)=>{const w=dice(s),L=hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;tube5(M,[[x0,y,z0],[(x0+x1)/2,y-.12,(z0+z1)/2],[x1,y,z1]],.009,0xc9b594,9,3);for(let u=.35;u<L-.4;){const l=w(.3,.75),h=w(.4,.95),c=pick([0xffffff,0xf4e6c8,0x9fc4dd,0xe8a08a,0xf0d27a,0xffffff,0xb9d8c4],floor(w(7))),k=q=>[x0+ux*q,z0+uz*q],e=y-.12*sin(PI*(u+l/2)/L);const A=k(u),B=k(u+l);M.sheet([[A[0],e,A[1]],[B[0],e,B[1]],[B[0]+.02,e-h,B[1]+.03,.02,.9],[A[0]-.02,e-h,A[1]+.03,.02,.9]],c,9);for(const q of [u+.04,u+l-.04]){const P=k(q);M.box(P[0],e+.01,P[1],.014,.07,.022,0xd9a86a,3)}u+=l+w(.06,.2)}};etend(-4.5,-1.7,4.5,-1.3,3.05,7);etend(-4.5,1.2,-.4,2.9,2.95,9);etend(1.0,2.0,4.5,1.2,2.95,11);M.at(-1.2,2.72,-1.6,0,()=>{M.sheet([[-.13,.12,0],[.13,.12,0],[.16,-.2,.01,.01],[-.16,-.2,.01,.01]],0xf6c244,9);for(const s of [-1,1])M.sheet([[s*.12,.12,0],[s*.24,.0,0],[s*.19,-.05,0],[s*.12,.03,0]],0xf6c244,9)})
  // Âtre à lessive, chaudron, fers ; bocaux ; seaux ; lits superposés aux draps tirés.
  meubler.atre(M,-3.25,3.2,0,{c:0xd3dde0,linteau:0x6f97a3});M.at(-3.25,.62,2.75,0,()=>{M.lathe(0,-.18,0,[[.14,0],[.32,.12],[.34,.3],[.3,.34],[.31,.38]],0x3b3f55,4,15);M.disc(0,.17,0,.3,0xdff2f6,0,14);for(let i=0;i<5;i++)M.ball(.14*sin(i*1.3),.19,.14*cos(i*1.3),.07,.05,.07,0xffffff,0,6)});meubler.etagere(M,-4.45,.7,-.9,-PI/2,2.5,4,.42,(k,y)=>{for(let i=0;i<10;i++){const c=pick([0xe0702f,0x9fc4dd,0xf0d27a,0xffffff,0xb9d8c4],i*3+k);M.lathe(-1.1+i*.245,y,0,[[.075,0],[.085,.03],[.085,.17],[.055,.21]],0xdff2f6,4,9);M.box(-1.1+i*.245,y+.09,0,.07,.1,.05,c,0,{rz:.3*(i%3-1)});M.cyl(-1.1+i*.245,y+.225,0,.058,.058,.03,c,9,8)}},0x8fb0b8,.26)
  for(let i=0;i<20;i++){const k=i<10?0:i<16?1:2,j=i<10?i:i<16?i-10:i-16,n=[4,3,2][k],x=3.05+(j%n)*.36+.18*k,z=-2.85+floor(j/n)*.36+.18*k;M.at(x,k*.3,z,i,()=>{M.lathe(0,0,0,[[.12,0],[.16,.27],[.145,.27],[.11,.03]],0x9a6a3c,3,11);M.lathe(0,.2,0,[[.146,-.012],[.158,0],[.146,.012]],iron,4,11)})}
  for(const y of [0,.9])M.at(3.7,y,3.0,-PI/2,()=>{M.box(0,.42,0,1.0,.16,1.95,0xffffff,9,{soft:.25});M.box(0,.3,0,1.06,.1,2.0,0x8fb0b8,11);M.box(0,.525,-.2,1.02,.05,1.35,y?0x3f7257:0xe0702f,9);M.ball(0,.55,.7,.34,.09,.17,0xffffff,9,10)});for(const x of [2.72,4.62])for(const z of [2.45,3.52])M.box(x,1.0,z,.09,2.0,.09,0x6f97a3,3);M.at(3.9,0,-.4,0,()=>{M.lathe(0,0,0,[[.34,0],[.4,.55],[.38,.56]],0x9a6a3c,3,15);for(const k of [.12,.42])M.lathe(0,k,0,[[.355+.09*k,-.02],[.372+.09*k,0],[.355+.09*k,.02]],iron,4,15);M.disc(0,.5,0,.37,0x7fc4dc,0,14)})
  M.at(.6,0,3.15,0,()=>{M.box(0,.84,0,1.9,.06,.62,0xf6ead0,9);for(const s of [-1,1])for(const q of [-1,1])M.strand([[s*.8,0,q*.24],[-s*.0+s*.35,.45,-q*.0],[s*.75,.82,-q*.2]],()=>.026,0x8a5a34,3,5);for(let i=0;i<4;i++)M.box(-.6+i*.32,.91+.05*(i%2),0,.28,.08+.05*(i%2),.3,[0xffffff,0x9fc4dd,0xf4e6c8,0xe8a08a][i],9);M.at(.65,.87,0,.4,()=>{M.box(0,.05,0,.15,.1,.26,iron,4,{taper:.2});tube5(M,[[0,.1,.08],[0,.18,.05],[0,.18,-.06],[0,.1,-.08]],.015,0x8a5a34,3,5)})});M.at(-2.0,0,-2.6,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<7;i++)M.ball(x+.1*sin(i*2.4),y+.06*(i%3),z+.1*cos(i*2.4),.13,.06,.12,pick([0xffffff,0x9fc4dd,0xe8a08a,0xf0d27a],i),9,7)}),{s:1.4});meubler.lustre(M,.8,2.75,-.4,.5,6,0x8fb0b8)}}
// ---- Anselme, Clarisse et Lison : une arène de poche, des gradins de coussins, le tableau de la vaisselle --------------
interieurs7.gradins={w:9.6,d:7.8,h:3.9,zoom:7.9,sol:['lames',0xc79a5e,.5],lampes:[[-3.6,1.3,-1.2,11,true],[.6,3.0,.2,16]],feux:[[-4.1,.25,-1.2,1.0]],
 mur:{fond:[0xf4e6c4,1],genre:'planches',bas:[0x9a2a2a,11,1.0],bois:0x7a4a30,porche:0x9a2a2a},
 blocs:[[.8,3.1,4.6,1.5],[-4.35,-1.2,.9,2.1],[4.15,-.6,1.1,2.2],[-3.4,2.9,1.9,1.3]],ronds:[[2.9,-2.7,.45],[-2.4,-2.7,.4]],
 places:{anselme:[[-3.1,-1.0,PI/2,'raconte',.525,.1],[.8,2.57,0,'assisMains',.6,.1]],clarisse:[[3.0,.9,-PI/2,'lit'],[1.4,-1.5,2.6,'regarde2']],lison:[[.5,-.4,PI,'danse'],[1.9,1.9,.2,'cloche']]},lits:{anselme:L8(-3.4,2.85,PI/2,.74),clarisse:L8(4.1,-.6,PI,.74),lison:L8(1.9,3.35,PI/2,1.5)},drap:{anselme:0x8a2a2a,clarisse:0x23202c,lison:0xd8587a},
 regards:[['La coupe cabossée',-3.5,-2.5,'Trois ans qu’Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,1.7,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d’une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['L’arène de craie',.4,-1.1,'Un cercle à la craie, avec la ligne de touche. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l’hiver dernier.']],
 murs:{nord:(M,L)=>{craft.banner(M,-.9,3.6,1.1,1.5,0xb52a2a,m=>craft.sun(m,.7));craft.banner(M,.8,3.6,1.1,1.5,0x1f4d9c,m=>craft.sun(m,.7));craft.window(M,-3.6,2.3,1.0,1.3,dice(111),{lit:true,frame:0x7a4a30});for(let i=0;i<9;i++){const x=1.9+i*.33;M.sheet([[x,3.25,-.05],[x+.26,3.25,-.05],[x+.13,2.95,-.06]],[0xf6c244,0xd8587a,0x4f8fd0][i%3],9)}tube5(M,[[1.8,3.27,-.05],[3.2,3.2,-.05],[4.9,3.27,-.05]],.008,0xc9a870,9,3)},
  est:(M,L)=>{M.box(1.9,2.15,-.06,1.7,1.1,.05,0x23302c,0);for(const s of [-1,1])M.box(1.9+s*.88,2.15,-.07,.07,1.2,.08,0x7a4a30,3);for(const y of [1.56,2.74])M.box(1.9,y,-.07,1.83,.07,.08,0x7a4a30,3);for(let j=0;j<2;j++)for(let i=0;i<9;i++)M.box(1.25+i*.15+(floor(i/5)*.05),2.35-j*.42,-.095,.022,.24,.004,0xf6f0e2,0,{rz:i%5===4?1.1:.04});craft.window(M,-1.9,2.3,1.0,1.3,dice(112),{lit:true,frame:0x7a4a30})},
  ouest:(M,L)=>{M.box(-2.35,1.5,-.16,1.9,.05,.3,0x7a4a30,3);for(let i=0;i<5;i++)M.at(-3.1+i*.38,1.53,-.16,0,()=>{const s=[.9,1.2,.7,1.05,.8][i],c=[brass,0xc9d3e6,brass,0xc98a4a,0xc9d3e6][i];M.lathe(0,0,0,[[.09*s,0],[.09*s,.03],[.025*s,.06],[.025*s,.13],[.09*s,.2],[.12*s,.32],[.1*s,.32]],c,0,12);for(const f of [-1,1])tube5(M,[[f*.1*s,.3*s,0],[f*.18*s,.26*s,0],[f*.07*s,.17*s,0]],.011,c,0,4)});for(let i=0;i<4;i++)M.at(1.0+i*.55,2.3,-.08,0,()=>{for(const s of [-1,1]){M.box(0,0,-.01*s,.04,1.0,.02,0xc9d3e6,0,{rz:s*.7});M.box(-s*.3,-.36,-.01*s,.17,.03,.03,brass,0,{rz:s*.7})}M.ball(0,0,-.04,.13,.15,.05,[0xb52a2a,0x1f4d9c,0xf6c244,0x2f8f6a][i],0,11)})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.2,1.1,1.4,dice(113+s),{lit:true,frame:0x7a4a30,cols:3})}},
 meuble(M,r,g){
  // Les gradins : trois marches de coussins contre le mur du nord ; Lison dort tout en haut.
  const C=[0xb52a2a,0x1f4d9c,0xf6c244,0xf6ead0,0x2f8f6a,0xd8587a];for(let k=0;k<3;k++){M.box(.8,.23+k*.46,2.68+k*.5,4.6,.46,.56,0xb98350,11);M.box(.8,.465+k*.46,2.62+k*.5,4.7,.05,.62,0x9a6a3c,3);if(k<2)for(let i=0;i<5;i++)M.ball(-1.0+i*.9+(k%2)*.3,.54+k*.46,2.66+k*.5,.27,.075,.2,C[(i*2+k)%6],9,11)}for(let i=0;i<4;i++)M.box(-1.75,.1+i*.23+.0,2.35+i*.35,.5,.2+i*.0,.36,0x9a6a3c,11);M.box(1.9,1.46,3.38,1.95,.12,.75,0xf6ead0,9,{soft:.3});M.box(2.1,1.54,3.38,1.5,.06,.78,0xd8587a,9,{soft:.3});M.ball(1.1,1.58,3.38,.16,.08,.3,0xffffff,9,10);for(let i=0;i<9;i++)M.cyl(.95+i*.24,1.62,2.98,.016,.016,.42,0x7a4a30,3,5);M.box(1.9,1.84,2.98,2.05,.045,.06,0x7a4a30,3);M.at(-.2,1.45,3.6,.4,()=>{M.ball(0,.1,0,.13,.11,.2,0xd99a4a,9,11);M.ball(.0,.2,-.17,.09,.085,.085,0xd99a4a,9,10);for(const s of [-1,1])M.sheet([[s*.03,.26,-.17],[s*.085,.27,-.16],[s*.075,.35,-.165]],0xb9762f,9);tube5(M,[[0,.06,.18],[.14,.04,.26],[.2,.06,.14]],.028,0xd99a4a,9,6);for(const s of [-1,1])M.box(s*.035,.21,-.25,.03,.006,.006,ink)})
  // L'arène à la craie, le tapis de touche, deux épées de bois.
  rond5(M,0,0,0,.001,.001,brass,3);{const p=[];for(let i=0;i<=40;i++){const v=i/40*tau;p.push([.5+1.45*sin(v),.012,-.5+1.45*cos(v)])}M.strand(p,()=>.018,0xfdfaf2,0,4,{flat:1})}M.box(.5,.01,-.5,2.86,.006,.03,0xfdfaf2,0,{ry:.3});for(const [x,z,q] of [[-.8,.6,.7],[1.6,-1.7,-.9]])M.at(x,.03,z,q,()=>{M.box(0,0,.1,.05,.02,.62,0xd9b27a,3);M.box(0,0,-.24,.2,.026,.035,0xa9713f,3);M.box(0,0,-.34,.03,.026,.16,0x8a5a34,3)})
  // Coin du feu d'Anselme : âtre, fauteuil, la coupe fleurie ; Gustave a son étagère.
  meubler.atre(M,-4.25,-1.2,-PI/2,{c:0xc98a68,linteau:0x7a4a30});meubler.fauteuil(M,-2.95,-1.0,PI/2,0x8a2a2a);meubler.rond(M,-2.7,-1.0,.95,[0x5a1f22,0xf6c244,0x8a2a2a]);M.at(-3.5,0,-2.75,0,()=>{meubler.tabouret(M,0,0,0x9a6a3c);M.lathe(0,.47,0,[[.09,0],[.09,.03],[.03,.06],[.03,.14],[.1,.2],[.14,.36],[.12,.37]],0xc9ab5a,0,13);tube5(M,[[0,.8,0],[.02,1.02,0],[.05,1.1,0]],.008,0x5f8f3f,0,4);for(let k=0;k<8;k++){const e=k*tau/8;M.ball(.06+.05*sin(e),1.12+.05*cos(e),-.02,.02,.034,.012,0xffffff,0,5,{rz:-e})}M.ball(.06,1.12,-.035,.026,.026,.014,0xf6c244,0,7)})
  meubler.lit(M,-3.4,2.85,PI/2,{w:1.15,l:1.95,c:0x8a2a2a,bois:0x7a4a30});M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.24,0],[.06,.05],[.05,1.15]],0x7a4a30,3,10);M.lathe(0,1.15,0,[[.0,0],[.17,.02],[.2,.06],[.18,.07]],0x9a6a3c,3,12);for(let i=0;i<16;i++)tube5(M,[[.15*sin(i*2.4),1.2,.15*cos(i*2.4)],[.17*sin(i*2.4+.8),1.23+.02*(i%2),.17*cos(i*2.4+.8)]],.007,0xd9b05a,9,3);M.at(0,1.2,0,.6,()=>{M.ball(0,.09,0,.06,.066,.1,0x9aa4b4,0,9);M.ball(0,.17,-.065,.04,.04,.042,0x7a8a9a,0,8);M.lathe(0,.166,-.1,[[.011,0],[0,.03]],0xf0a03c,0,5,{rx:-PI/2})})})
  // Clarisse : lit au carré, noir et blanc, livre des règles sur un lutrin, balance et sifflets.
  meubler.lit(M,4.1,-.6,PI,{w:1.05,l:1.95,c:0x23202c,bois:0xf0e6d2});for(let i=0;i<4;i++)M.box(4.1,.77,-1.15+i*.36,1.08,.012,.16,0xf8f4ea,9);M.at(3.95,0,1.0,-PI/2,()=>{M.lathe(0,0,0,[[.24,0],[.05,.05],[.04,.95]],0x3a3040,3,10);M.box(0,1.05,-.02,.56,.04,.42,0x3a3040,3,{rx:-.45});M.box(0,1.1,-.03,.5,.05,.36,0xfff8e6,0,{rx:-.45});M.box(0,1.128,-.035,.01,.01,.36,0xc52323,0,{rx:-.45})});M.at(2.9,0,-2.7,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<8;i++)M.ball(x+.1*sin(i*2.4),y+.05*(i%3),z+.1*cos(i*2.4),.09,.08,.09,C[i%6],9,8)}),{s:1.3});meubler.poutres(M,[-1.6,1.0],3.9,9.5,0x7a4a30);meubler.lustre(M,.6,3.05,.2,.6,7)}}
// ---- Colas, Thibaud et Martin : une cuisine, trois soupes, trois lits clos ------------------------------------------------
interieurs7.soupe={w:9.8,d:7.4,h:3.4,zoom:7.6,sol:['tomettes',0xc47850],lampes:[[-.2,1.2,1.9,14,true],[.2,2.5,-.7,14]],feux:[[-1.25,.3,2.95,.8],[.0,.3,2.95,.9],[1.25,.3,2.95,.8]],
 mur:{fond:[0xf0e0b0,1],genre:'colombes',croix:true,pas:1.7,bas:[0x6d9a48,11,.95],bois:0x6a5a34,porche:0x6a5a34},
 blocs:[[0,3.15,4.4,1.0],[0,-.2,1.7,1.7],[4.35,1.0,.95,4.4],[-4.4,-1.6,.8,2.2]],ronds:[[-3.6,2.8,.6],[-3.9,.9,.45],[3.2,-2.7,.5]],
 places:{colas:[[-1.25,2.1,0,'sert'],[-3.2,1.2,PI/2,'range']],thibaud:[[.0,2.1,0,'coupe'],[1.3,-.2,PI/2,'assisTable',.54]],martin:[[1.25,2.1,0,'sert'],[-1.3,-.4,-PI/2,'assisTable',.54]]},lits:{colas:L8(4.3,2.35,PI,.62),thibaud:L8(4.3,.95,PI,.62),martin:L8(4.3,-.45,PI,.62)},drap:{colas:0x6d9a48,thibaud:0x28406f,martin:0x9a6a44},
 regards:[['Les trois soupes',.0,1.75,'Trois marmites, trois cuillères, trois silences. Goûter la soupe d’un autre est interdit depuis « l’affaire du poireau ». Personne n’ose la raconter.'],['La règle au mur',-2.6,1.3,'« 1. Chacun sa casserole. 2. Pas de fromage dans les bottes. 3. Colas range ses légumes DEHORS. » Le trois est souligné. Un radis pousse sous la ligne.'],['La lettre pliée',3.0,-1.6,'« Cher Orage, tu as des yeux très… » C’est l’écriture de Martin. Orage est un cheval. La lettre a huit pages.']],
 murs:{nord:(M,L)=>{for(let i=0;i<3;i++)M.at(-1.25+i*1.25,2.4,-.1,0,()=>{for(let k=0;k<4;k++){const c=[0xc9713c,0x6b7590,0xc98a4a][i];M.cyl(-.3+k*.2,.0-.03*k,-.03,.1-.012*k,.1-.012*k,.05,c,0,12,{rx:PI/2});M.box(-.3+k*.2,.2-.03*k,-.03,.02,.24,.015,iron,0)}});M.box(0,2.66,-.1,4.3,.05,.1,0x6a5a34,3);craft.window(M,-3.6,2.0,1.0,1.1,dice(121),{lit:true,frame:0x6a5a34,box:true});craft.window(M,3.3,2.0,.9,1.1,dice(122),{lit:true,frame:0x6a5a34})},
  ouest:(M,L)=>{for(const y of [1.35,1.85,2.35])M.box(1.6,y,-.2,2.1,.05,.38,0x8a6a3e,3);for(let k=0;k<3;k++)for(let i=0;i<4;i++)M.at(.85+i*.5,1.38+k*.5,-.2,0,()=>{const c=[[0xd99a3a,0xf6d778],[0xe8d9a8,0xfdf6e0],[0xb5502a,0xf6c868]][(i+k)%3];M.lathe(0,0,0,[[.16,0],[.19,.03],[.19,.13],[.16,.16],[0,.165]],c[0],0,14);if((i+k)%2)M.box(.08,.085,-.14,.16,.12,.1,c[1],0)});for(let i=0;i<5;i++)M.at(-1.4+i*.34,2.6,-.12,0,()=>craft.herbs(M,0,0,0,.8,[0x5f7f45,0x8a9a5a][i%2],[0xe0b43a,0xd8587a,0x8a5fc9][i%3]))},
  sud:(M,L)=>{craft.window(M,-3.1,1.95,1.1,1.2,dice(123),{lit:true,frame:0x6a5a34,cols:3});M.at(3.0,1.9,-.1,0,()=>{for(let i=0;i<3;i++)rond5(M,-.5+i*.5,0,-.04,.17,.022,[0x8a5a34,0x5a3a22,0xb98a4c][i],14,{l:9});M.box(0,.3,-.03,1.6,.08,.05,0x6a5a34,3)});M.at(3.0,1.15,-.08,0,()=>{M.box(0,0,0,.62,.46,.03,0x6a5a34,3);M.box(0,0,-.018,.52,.36,.01,0xbfe0e8,0);M.ball(.02,-.02,-.024,.16,.09,.006,0x7a4a2c,0,12);M.ball(-.13,.07,-.026,.06,.08,.006,0x7a4a2c,0,9);for(let i=0;i<4;i++)M.box(-.09+i*.07,-.13,-.024,.018,.12,.006,0x7a4a2c,0)})},est:(M,L)=>{}},
 meuble(M,r,g){
  // Un fourneau à trois feux, trois marmites, trois tabliers.
  M.at(0,0,3.2,0,()=>{M.box(0,.42,0,4.4,.84,.95,0xd8b48a,7,{fade:.7});M.box(0,.87,-.02,4.55,.07,1.05,0x8a7a6a,10);for(let i=0;i<3;i++){const x=-1.25+i*1.25;M.box(x,.36,-.47,.62,.44,.04,0x1c1012);M.lathe(x,.58,-.49,[[.31,0],[.35,.0],[.35,.06],[.31,.06]],0x8a7a6a,2,10,{rx:PI/2,arc:PI,from:-PI/2,sz:1});M.at(x,.9,-.12,0,()=>{const c=[0x5f8f3f,0x3b3f55,0xc9713c][i];M.lathe(0,0,0,[[.18,0],[.29,.06],[.3,.24],[.27,.3],[.29,.33]],c,0,16);M.disc(0,.27,0,.265,[0x9fc46a,0xf6e2a0,0xe0803a][i],0,15);for(let k=0;k<4;k++)M.ball(.12*sin(k*1.7),.28,.12*cos(k*1.7),.045,.03,.045,[[0xe8762c,0x5f8f3f],[0xffffff,0xf0c04a],[0xd8483c,0xf0dcb4]][i][k%2],0,7);tube5(M,[[.1,.24,-.05],[.26,.52,-.12]],.014,0xb98350,3,5);for(const f of [-1,1])M.lathe(f*.31,.2,0,[[.02,-.03],[.035,0],[.02,.03]],c,0,7,{rz:PI/2})})}M.lathe(0,1.95,.2,[[2.1,0],[1.8,.16],[.7,.8],[.5,1.5]],0xf0e0b0,1,4,{from:PI/4,sz:.36})})
  // La table ronde, trois chaises qui ne vont pas ensemble, trois serviettes nouées.
  M.lathe(0,0,-.2,[[.5,0],[.42,.05],[.12,.12],[.1,.7]],0x7a5a30,3,14);M.cyl(0,.75,-.2,.84,.84,.07,0xb98350,3,20);meubler.chaise(M,1.35,-.2,PI/2,0x28406f,0xf0b43c,.475);meubler.chaise(M,-1.35,-.4,-PI/2,0x7a5230,0x6d9a48,.475);M.at(-.1,0,-1.45,.1,()=>{craft.crate(M,0,0,.55,0,0)});for(let i=0;i<3;i++){const v=i*tau/3+.4,x=.5*sin(v),z=-.2+.5*cos(v);M.lathe(x,.785,z,[[.05,0],[.13,.04],[.15,.09],[.13,.09]],[0x6d9a48,0x28406f,0x9a6a44][i],0,13);M.disc(x,.86,z,.13,[0x9fc46a,0xf6e2a0,0xe0803a][i],0,12);M.box(x*.55,.79,z*.55-.1,.03,.01,.2,0xc9d3e6,0,{ry:v})}craft.loaf(M,.05,.79,-.2,.5,1.0)
  // Trois lits clos bout à bout, chacun son rideau.
  M.box(4.35,1.05,.95,1.0,.05,4.35,0x8a6a3e,3);M.box(4.35,2.2,.95,1.05,.09,4.45,0x6a5a34,3);for(let i=0;i<4;i++)M.box(4.35,1.1,-1.18+i*1.42,1.0,2.2,.09,0x7a5f38,11);for(let i=0;i<3;i++){const z=-.47+i*1.42,c=[0x9a6a44,0x28406f,0x6d9a48][i];M.box(4.38,.42,z,.92,.4,1.32,0x7a5f38,11);M.box(4.36,.66,z,.88,.12,1.3,0xf6ead0,9,{soft:.3});M.box(4.34,.735,z-.12,.9,.06,1.02,c,9,{soft:.3});M.ball(4.36,.76,z+.5,.32,.08,.14,0xffffff,9,9);for(const s of [-1,1])meubler.rideau(M,3.84,2.12,z+s*.52,PI/2,.32,1.9,[c,mixColor(c,0xffffff,.3)]);M.ball(4.7,1.3,z,.05,.05,.05,brass,0,7)}
  // Les légumes qui auraient dû rester dehors ; la sellerie de Martin ; les bottes au fromage.
  for(let i=0;i<3;i++)craft.pumpkin(M,-3.85+i*.42,0,2.95-.2*(i%2),.24-.03*i,i===1?0xcfa040:0xe8762c);for(let i=0;i<4;i++)craft.cabbage(M,-4.3+.3*(i%2),.02,2.1-.3*i,.17,i%2?0x8a5a8a:0x9fc46a);M.at(-3.9,0,.9,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<9;i++)craft.carrot(M,x+.09*sin(i*2.4),y+.08,z+.09*cos(i*2.4),i,0xe8762c,.16)}),{s:1.3});M.at(-4.4,0,-1.6,PI/2,()=>{M.box(0,.75,0,2.1,.09,.12,0x7a5230,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.85,.37,q*.2,.08,.76,.08,0x7a5230,3,{rx:-q*.26});for(let i=0;i<2;i++)M.at(-.5+i,.8,0,0,()=>{M.ball(0,.05,0,.3,.1,.26,i?0x8a4a26:0x5a2f1c,9,13);M.ball(0,.16,.2,.18,.08,.06,i?0x8a4a26:0x5a2f1c,9,9);for(const s of [-1,1])M.sheet([[-.16,.02,s*.24],[.16,.02,s*.24],[.1,-.32,s*.32],[-.1,-.32,s*.32]],0x6a3a22,9)})});M.at(3.2,0,-2.7,.5,()=>{for(const s of [-1,1]){M.lathe(s*.13,.05,0,[[.075,0],[.08,.2],[.1,.34],[.09,.35]],0x4a2f22,0,11);M.ball(s*.13,.05,-.07,.075,.055,.14,0x4a2f22,0,10)}M.lathe(.13,.36,0,[[.07,0],[.075,.07],[0,.09]],0xf0b43c,0,10)});meubler.poutres(M,[-1.8,.7],3.4,9.7,0x6a5a34);for(let i=0;i<8;i++){const x=-3.2+i*.9;tube5(M,[[x,3.2,-1.8],[x,2.95,-1.8]],.007,0xc9a870,9,3);for(let k=0;k<4;k++)M.ball(x+.04*sin(k*2),2.92-.07*k,-1.8+.04*cos(k*2),.05,.045,.05,i%3===0?0xf6f0e2:i%3===1?0xd8483c:0xd9a04a,0,6)}meubler.lustre(M,.2,2.65,-.7,.5,6)}}
// ---- Safiya : soixante bocaux rangés comme un arc-en-ciel, et des histoires contre du poivre -----------------------------
interieurs7.epices={w:9.0,d:8.0,h:4.3,zoom:8.0,sol:['dalles',0xe8d2a8,.9,0xb5684a],lampes:[[1.4,2.7,.3,16],[-2.4,1.1,1.6,9,true]],
 mur:{fond:[0xf6dca4,1],genre:'lisse',bas:[0x8a2444,1,1.2],bois:0x7a4a2c,porche:0x8a2444},
 blocs:[[.2,3.4,5.4,.8],[-3.5,.6,1.3,1.4],[3.6,2.7,1.5,2.1],[4.05,-1.5,.8,2.0]],ronds:[[-.4,-.4,.62],[-3.6,-2.6,.5],[2.6,-3.0,.4]],
 places:{safiya:[[.8,2.6,0,'pese'],[-2.55,.6,PI/2,'consigneDebout'],[-.4,.75,PI,'offre']]},lits:{safiya:L8(3.6,2.6,PI,.62)},drap:{safiya:0x8a2444},
 regards:[['Le grand livre',-3.1,1.7,()=>'Colonne de gauche : « poivre, une livre ». Colonne de droite : « l’histoire du puits ». Sous ton nom : « '+prenom7()+' : une victoire racontée, avec les gestes. » Payé.'],['L’arc-en-ciel',.2,2.3,'Du blanc au noir, soixante bocaux. Un seul est vide, entre le safran et le curcuma. L’étiquette dit : « Celui que je cherche encore. »'],['La carte aux punaises',3.3,-.6,'Chaque punaise est une histoire achetée. Il y en a plus que de villes.']],
 murs:{nord:(M,L)=>{const N=[0xfdf6e4,0xf6e2a0,0xf6c868,0xf0b43c,0xf09a2c,0xe8762c,0xd8582c,0xc9402c,0xa82a2a,0x8a2444,0x7a3a5a,0x5f8f3f,0x4a7a4a,0x7a5a34,0x5a3a24,0x3a2a24];for(let k=0;k<4;k++){M.box(-.1,1.42+k*.6,-.2,5.6,.05,.36,0x8a5a34,3);for(let i=0;i<15;i++){const c=N[(i+k)%16];if(i===4&&k===1){M.lathe(-2.7+i*.372,1.45+k*.6,-.2,[[.1,0],[.115,.04],[.115,.24],[.08,.3],[.09,.33]],0xdff2f6,0,10);continue}M.lathe(-2.7+i*.372,1.45+k*.6,-.2,[[.1,0],[.115,.04],[.115,.24],[.08,.3]],c,0,10);M.lathe(-2.7+i*.372,1.75+k*.6,-.2,[[.09,0],[.095,.03],[.05,.05],[.02,.08],[0,.085]],0xb98a58,3,9)}}for(const s of [-1,1])M.box(-.1+s*2.82,2.45,-.2,.08,2.6,.4,0x7a4a2c,3);craft.window(M,-3.7,2.4,.9,1.5,dice(131),{lit:true,arch:true,stone:true})},
  est:(M,L)=>{M.box(1.5,2.5,-.04,2.3,1.6,.03,0xf0dcae,0);for(const s of [-1,1])M.cyl(1.5,2.5+s*.83,-.06,.035,.035,2.5,0x7a4a2c,3,8,{rz:PI/2});for(const [x,y,w,h] of [[.95,2.7,.42,.3],[1.8,2.75,.5,.34],[1.45,2.2,.34,.24],[2.2,2.15,.28,.2]])M.ball(x,y,-.055,w,h,.006,0xc9b06a,0,12,{bump:.12});for(let i=0;i<22;i++)M.ball(.6+(i*.37%1)*1.8,2.0+(i*.61%1)*1.0,-.07,.022,.022,.014,[0xc52323,0x2f7391,0xf0b43c][i%3],0,5);tube5(M,[[.8,2.6,-.065],[1.3,2.4,-.065],[1.9,2.8,-.065],[2.3,2.2,-.065]],.006,0xc52323,0,3);craft.window(M,-2.3,2.4,1.0,1.6,dice(132),{lit:true,arch:true,stone:true})},
  ouest:(M,L)=>{craft.window(M,-.5,2.5,1.2,1.7,dice(133),{lit:true,arch:true,stone:true});for(const s of [-1,1])meubler.rideau(M,-.5+s*.85,3.5,-.12,0,.4,2.2,[0x8a2444,0xe8a83c]);for(let i=0;i<7;i++)M.at(-3.1+i*.28,2.6-.12*(i%2),-.1,0,()=>{for(let k=0;k<5;k++)M.ball(.02*sin(k),-.09*k,-.02,.04,.055,.035,i%2?0xc52323:0xd8582c,0,6);tube5(M,[[0,.5,0],[0,0,0]],.005,0xc9a870,9,3)})},
  sud:(M,L)=>{craft.window(M,-3.0,2.3,1.0,1.5,dice(134),{lit:true,arch:true,stone:true});for(let j=0;j<3;j++)for(let i=0;i<4;i++)craft.plate(M,2.3+i*.5,1.6+j*.5,-.05,.19,pick([0x2f7391,0x8a2444,0xe8a83c,0x2f8f6a],i+j),pick([0xf6ead0,0xf6c868],i+j),{rx:-PI/2+.08})}},
 meuble(M,r,g){
  // Le comptoir à cônes d'épices et la balance.
  M.at(.2,0,3.3,0,()=>{M.box(0,.45,0,5.4,.9,.62,0x8a5a34,11);M.box(0,.93,-.03,5.6,.06,.78,0xe8d2a8,10);for(let i=0;i<7;i++)M.at(-2.3+i*.55,.96,-.1,0,()=>craft.spice(M,0,0,0,.2,[0xf0b43c,0xc9402c,0x6d9a48,0xe8762c,0x7a3a24,0xf6e2a0,0x8a2444][i],{h:.85}));craft.scales(M,1.95,.96,-.02,1,.2,.1)})
  // Le tapis, les coussins et la table basse où l'on paie en histoires.
  meubler.tapis(M,-.4,-.4,3.6,3.0,[0x8a2444,0xe8a83c,0x2f5f6f,0xf6dca4]);M.lathe(-.4,0,-.4,[[.42,0],[.34,.04],[.12,.1],[.12,.3]],0x7a4a2c,3,12);M.cyl(-.4,.33,-.4,.6,.6,.05,0xc98a4a,0,20);M.lathe(-.4,.355,-.4,[[.6,0],[.62,.02],[.58,.03]],0xe8a83c,0,20);M.lathe(-.55,.36,-.45,[[.07,0],[.13,.06],[.12,.16],[.06,.22],[.07,.24],[0,.27]],0xc9d3e6,0,13);tube5(M,[[-.44,.48,-.45],[-.34,.52,-.45],[-.31,.6,-.45]],.014,0xc9d3e6,0,5);for(const [x,z] of [[-.2,-.2],[-.15,-.55]])M.lathe(x,.36,z,[[.03,0],[.045,.04],[.045,.08]],0x2f7391,0,9);for(let i=0;i<6;i++){const v=i*tau/6+.3;M.ball(-.4+1.25*sin(v),.13,-.4+1.1*cos(v),.34,.13,.3,[0x8a2444,0xe8a83c,0x2f5f6f,0xd8582c,0x5f8f3f,0x7a3a5a][i],9,13);M.ball(-.4+1.25*sin(v),.25,-.4+1.1*cos(v),.03,.02,.03,0xf6c868,9,5)}
  // Le pupitre des comptes, les sacs, le lit dans son alcôve de voiles.
  M.at(-3.5,0,.6,-PI/2,()=>{M.box(0,.42,0,1.3,.84,.9,0x7a4a2c,11);M.box(0,.95,-.04,1.4,.06,1.0,0x8a5a34,3,{rx:-.2});M.box(-.1,1.02,-.06,.8,.05,.55,0xfff3d6,0,{rx:-.2});M.box(-.1,1.05,-.06,.012,.012,.55,0x8a2444,0,{rx:-.2});for(let i=0;i<6;i++)M.box(-.3+.4*(i%2),1.052+.012*floor(i/2),.08-.14*floor(i/2)-.06,.28,.003,.012,0x5a4a58,0,{rx:-.2});candle(M,.5,1.05,.2);M.lathe(.45,.98,-.3,[[.04,0],[.055,.03],[.03,.08]],0x26304f,0,8)})
  for(const [x,z,c,s] of [[-3.9,-2.5,0xc9402c,1],[-3.35,-2.85,0xf0b43c,.85],[-3.95,-3.2,0x5a3a24,.9]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.22,0],[.29,.1],[.28,.36],[.22,.46],[.27,.5],[.24,.51]],0xd9bf8e,9,13);M.ball(0,.44,0,.22,.12,.22,c,12,12)},{s});M.at(3.6,0,2.65,PI,()=>{M.box(0,.28,0,1.35,.5,2.0,0x8a5a34,11);M.box(0,.58,0,1.3,.14,1.95,0xf6ead0,9,{soft:.3});M.box(0,.665,-.2,1.32,.06,1.45,0x8a2444,9,{soft:.3});for(let i=0;i<3;i++)M.ball(-.4+i*.4,.75,.72,.24,.12,.17,[0xe8a83c,0x2f5f6f,0xd8582c][i],9,10)});for(const [x,z] of [[2.9,1.65],[4.35,1.65],[2.9,3.75]])M.box(x,1.6,z,.08,3.2,.08,0x7a4a2c,3);for(const [x0,z0,x1,z1] of [[2.9,1.65,4.35,1.65],[2.9,1.65,2.9,3.75]])M.box((x0+x1)/2,3.2,(z0+z1)/2,abs(x1-x0)+.1,.08,abs(z1-z0)+.1,0x7a4a2c,3);meubler.rideau(M,3.1,3.15,1.68,0,.5,2.9,[0xe8a83c,0xf6dca4]);meubler.rideau(M,2.92,3.15,3.4,PI/2,.6,2.9,[0xe8a83c,0xf6dca4]);meubler.coffre(M,4.0,-1.5,-PI/2,1.5,0x8a2444);meubler.livres(M,4.0,.62,-1.5,.7,dice(136),{L:[0x8a2444,0xe8a83c,0x2f5f6f,0x5f8f3f]})
  for(const [x,y,z,c] of [[1.4,2.9,.3,0xe8a83c],[-1.4,3.2,-1.0,0xc9402c],[.2,3.3,1.5,0x2f8f8a],[-2.6,3.1,1.0,0x8a5fc9]]){tube5(M,[[x,4.3,z],[x,y+.22,z]],.009,iron,0,4);M.lathe(x,y-.2,z,[[.03,0],[.12,.06],[.17,.18],[.12,.32],[.05,.4]],c,0,10,{glow:-.8});for(const k of [.05,.18,.33])M.lathe(x,y-.2+k,z,[[.125+.05*(k===.18),-.01],[.14+.05*(k===.18),0],[.125+.05*(k===.18),.01]],brass,0,10)}}}
// ---- Goulven : une barque retournée, une assiette, deux tasses ----------------------------------------------------------
interieurs7.cabane={w:7.2,d:6.4,h:2.9,zoom:6.9,sol:['lames',0x9a8468,.34],lampes:[[-2.0,1.1,1.7,11,true],[.4,2.1,-.6,11]],feux:[[-2.55,.25,2.35,.8]],
 mur:{fond:[0x5a7f8a,11],genre:'bordages',bois:0x4a5a5f,porche:0x3a4f58},
 blocs:[[.3,1.6,1.3,.8],[2.9,.3,1.0,2.4],[-2.55,2.7,1.0,.9]],ronds:[[-2.7,-.6,.45],[2.3,-2.4,.45],[-2.5,-2.3,.4]],
 places:{goulven:[[.3,.85,PI,'assisTable',.54],[-1.7,2.0,PI/2+.4,'chauffe'],[1.6,-1.2,.6,'contemple']]},lits:{goulven:L8(2.85,.3,PI,.66)},drap:{goulven:0x28506f},
 regards:[['Le dessin du Grand Bleu',1.4,2.0,'Un poisson immense, dessiné cent fois. Sur le dernier, il nage vers le large. En bas, tout petit : « Je ne pouvais pas. Pardon, R. »'],['Le mur mitoyen',2.2,-.9,'Trois coups secs, de l’autre côté. Goulven en rend deux. « C’est comme ça qu’on se dit bonsoir », grogne-t-il. « Depuis trente ans, on est presque bavards. »'],['La seconde tasse',.3,.3,'Une assiette, deux tasses. La seconde n’a pas une trace de café. Elle est lavée tous les matins.']],
 murs:{nord:(M,L)=>{M.at(.9,1.85,-.06,0,()=>{M.box(0,0,0,1.9,.95,.02,0xf0e6cc,0);M.ball(0,0,-.018,.66,.25,.008,0x2f6fa8,0,18);M.sheet([[.55,0,-.02],[.88,.22,-.02],[.8,0,-.02],[.88,-.22,-.02]],0x2f6fa8,0);M.sheet([[-.1,.2,-.02],[.2,.36,-.02],[.24,.18,-.02]],0x24588a,0);M.ball(-.4,.06,-.028,.035,.035,.006,0xffffff,0,8);M.ball(-.41,.06,-.034,.016,.016,.004,ink,0,6);for(let i=0;i<4;i++)M.box(-.5+i*.34,-.36,-.014,.2,.008,.004,0x5a4a58,0,{rz:.04*(i%2)})});for(let i=0;i<5;i++)M.box(.0+i*.42,1.28,-.05,.3,.22,.01,0xf0e6cc,0,{rz:.08*(i%3-1)});for(let i=0;i<5;i++)M.ball(.0+i*.42,1.28,-.058,.1,.04,.005,0x4f8fd0,0,8)},
  est:(M,L)=>{craft.window(M,1.8,1.7,.8,.8,dice(141),{lit:true,frame:0x3a4f58});for(let i=0;i<4;i++)tube5(M,[[-2.6+i*.16,.05,-.12],[-2.5+i*.17,2.5,-.1]],u=>.018*(1-.7*u),[0xb98350,0xd9a86a,0x8a5a34,0xb98350][i],3,5)},
  ouest:(M,L)=>{for(let i=0;i<8;i++)for(let k=0;k<2;k++)tube5(M,k?[[-2.3+i*.34,2.4,-.06],[-2.0+i*.34,1.0,-.1]]:[[-2.0+i*.34,2.4,-.07],[-2.3+i*.34,1.0,-.1]],.007,0x7fa8a0,9,3);for(let i=0;i<7;i++)M.ball(-2.2+i*.38,2.42-.05*(i%2),-.09,.07,.055,.055,i%2?0xf6ead0:0xe2572f,0,8)},
  sud:(M,L)=>{craft.window(M,-2.2,1.6,.9,.9,dice(142),{lit:true,frame:0x3a4f58});M.at(2.2,1.75,-.07,0,()=>{M.ball(0,0,-.05,.42,.17,.05,0x7f98a8,0,14);M.sheet([[.36,0,-.05],[.6,.17,-.05],[.54,0,-.05],[.6,-.17,-.05]],0x6a8494,0);M.box(0,0,.0,1.2,.5,.03,0x4a3a30,3);M.ball(-.26,.04,-.1,.022,.022,.01,0xffffff,0,6)})}},
 meuble(M,r,g){
  // Le toit est une coque retournée : membrures courbes, quille au milieu.
  for(let k=0;k<7;k++){const z=-2.8+k*.93,p=[];for(let i=0;i<=10;i++){const v=(i/10*2-1);p.push([v*3.55,2.95+.85*(1-v*v)-.0,z])}M.strand(p,()=>.055,0x6a5a48,3,5)}M.box(0,3.78,0,.16,.2,6.2,0x4a3a30,3);for(const s of [-1,1])for(let i=0;i<4;i++){const v=(i+.5)/4,x=s*v*3.4;M.box(x,3.06+.85*(1-(v*.96)**2),0,.8,.03,6.1,i%2?0x5a7f8a:0x54767f,11,{rz:-s*v*.48})}
  meubler.poele(M,-2.55,2.65,0,0x3b3f55,1.0);M.at(-2.55,1.05,2.6,0,()=>{M.lathe(0,0,0,[[.08,0],[.13,.05],[.12,.15],[.05,.2],[0,.21]],0x8a94ab,0,12);tube5(M,[[-.1,.14,0],[0,.3,0],[.1,.14,0]],.01,iron,0,4)})
  meubler.table(M,.3,1.6,0,1.3,.8,.76,0x9a8468,0x6a5a48);meubler.chaise(M,.3,.85,PI,0x6a5a48,0x28506f,.475);craft.plate(M,.15,.785,1.45,.14,0xf6ead0,0x28506f);for(const x of [.5,.72])M.lathe(x,.78,1.5,[[.045,0],[.055,.03],[.055,.11],[.048,.11]],x<.6?0x6a8fa8:0xf6c868,0,10);M.at(-.1,.78,1.75,.3,()=>{M.lathe(0,0,0,[[.09,0],[.1,.02],[.03,.05],[.02,.2],[.07,.24]],brass,0,10);M.lathe(0,.24,0,[[.05,0],[.06,.1],[.045,.2]],0xffe2a0,0,9,{glow:-.9})})
  // La couchette, la couverture tricotée, le coffre à hameçons, la barque-jouet.
  M.at(2.85,0,.3,PI,()=>{M.box(0,.28,0,.98,.5,2.1,0x4a5a5f,11);M.box(0,.58,0,.94,.12,2.0,0xf0e6d0,9,{soft:.3});for(let i=0;i<8;i++)M.box(0,.655,-.85+i*.19,.98,.05,.18,i%2?0xf0e6d0:0x28506f,9,{soft:.2});M.ball(0,.7,.82,.32,.09,.16,0xffffff,9,9)});M.at(-2.7,0,-.6,0,()=>craft.barrel(M,0,0,1,0),{s:.9});M.at(-2.7,.95,-.6,0,()=>{M.lathe(0,0,0,[[0,0],[.1,.01],[.16,.08],[.15,.09]],0x7a5a34,3,4,{sz:2.0});M.cyl(0,.2,0,.01,.01,.36,0xd9b27a,3,4);M.sheet([[0,.36,0],[0,.1,0],[0,.12,.22]],0xf6ead0,9)});for(const [x,z] of [[-2.55,-2.35],[-2.2,-2.6]]){tube5(M,Array.from({length:22},(_,i)=>[x+.17*sin(i*.9),.04+.013*i,z+.17*cos(i*.9)]),.024,0xc9a870,9,5)}M.at(2.3,0,-2.4,.4,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<5;i++)craft.fish(M,x+.08*sin(i*2),y+.05*i,z+.08*cos(i*2),i,.26,i%2?0x8fb0c4:0x6a8fa8)}),{s:1.3});meubler.tapis(M,.2,-.9,2.2,1.4,[0x3a4f58,0x7fa8a0,0xf0e6d0]);tube5(M,[[.4,3.75,-.6],[.4,2.3,-.6]],.01,iron,0,4);meubler.falot(M,.4,2.05,-.6,1)}}
// ---- Rozenn et Yann : la grande table, huit couverts, un tambour à broder --------------------------------------------------
interieurs7.tablee={w:9.6,d:7.0,h:3.3,zoom:7.6,sol:['dalles',0xdfe8ea,.8,0x4f93b4],lampes:[[-3.4,1.2,1.8,12,true],[.2,2.4,-.1,15]],feux:[[-3.4,.25,2.7,1.0]],
 mur:{fond:[0xeef6f6,1],genre:'planches',bas:[0x2f8fb0,11,1.1],bois:0xf6f2e6,porche:0x2f7391},
 blocs:[[.2,.0,4.4,1.15],[-3.4,2.95,2.0,1.0],[1.0,3.05,3.2,.8],[4.1,2.6,1.2,1.5],[4.2,-1.4,1.0,1.9]],ronds:[[-4.2,-1.0,.4],[-3.8,-2.5,.5]],
 places:{rozenn:[[.8,2.35,0,'coupe'],[-1.2,1.0,0,'accoude']],yann:[[2.0,-.85,PI,'coud',.475],[-3.2,.9,PI/2,'contemple']]},lits:{rozenn:L8(4.1,2.55,PI,.74),yann:L8(4.15,-1.4,PI,.74)},drap:{rozenn:0x2f8fb0,yann:0xc52323},
 regards:[['Le huitième couvert',-1.75,-.95,'Sept chaises pour les amis. À la huitième place, une assiette bleue et une serviette pliée en bateau. Rozenn dit que c’est « pour l’équilibre de la table ».'],['Le tambour à broder',2.9,-1.0,'Un phare, au point de croix, et une vague pas finie. « C’est à un collègue », dit Yann. Son dé à coudre est encore sur son doigt.'],['Le mur mitoyen',-3.9,.3,'Une louche est pendue juste à la bonne hauteur. L’enduit porte une marque ronde : trois coups par soir, trente ans.']],
 murs:{nord:(M,L)=>{craft.window(M,1.0,2.2,1.3,1.1,dice(151),{lit:true,cols:3,frame:0xf6f2e6,box:true});for(let i=0;i<8;i++)craft.plate(M,-1.0+(i%4)*.42-.4,1.75+floor(i/4)*.45,-.05,.17,i%2?0x2f8fb0:0xf6ead0,i%2?0xf6ead0:0xf6c244,{rx:-PI/2+.1});for(let i=0;i<5;i++)M.at(2.3+i*.3,2.45,-.1,0,()=>{M.ball(0,-.18,-.02,.05,.17,.03,i%2?0xb0906a:0x9a7a58,0,9);M.sheet([[-.05,-.36,-.02],[.05,-.36,-.02],[0,-.28,-.02]],0x9a7a58,0);tube5(M,[[0,.1,0],[0,0,0]],.005,0xc9a870,9,3)})},
  ouest:(M,L)=>{craft.window(M,-1.8,2.0,1.0,1.1,dice(152),{lit:true,frame:0xf6f2e6});M.at(1.1,1.7,-.08,0,()=>{M.cyl(0,0,-.03,.012,.012,.7,0xc9d3e6,0,5);M.ball(0,-.36,-.05,.09,.09,.06,0xc9d3e6,0,10);M.lathe(.0,.05,-.005,[[.0,0],[.1,.0],[.1,.006]],0xc9d8da,0,12,{rx:-PI/2})})},
  est:(M,L)=>{for(let j=0;j<2;j++)for(let i=0;i<4;i++)M.at(-2.5+i*.62,2.55-j*.58,-.05,0,()=>{rond5(M,0,0,-.02,.23,.02,0xd9a86a,18,{l:3});M.ball(0,0,-.01,.22,.22,.008,0xfdf8ee,9,14);[()=>{M.box(0,.02,-.02,.06,.2,.004,0xf6f0e2,0);M.box(0,.0,-.024,.06,.04,.004,0xc52323,0);M.box(0,-.09,-.02,.3,.03,.004,0x2f8fb0,0)},()=>{for(let k=0;k<5;k++)M.ball(.05*sin(k*1.257),.05*cos(k*1.257),-.02,.03,.03,.004,0xe0608a,0,6);M.ball(0,0,-.026,.022,.022,.004,0xf6c244,0,6)},()=>{M.ball(0,0,-.02,.12,.05,.004,0x4f8fd0,0,9);M.sheet([[.1,0,-.022],[.17,.05,-.022],[.17,-.05,-.022]],0x4f8fd0,0)},()=>{M.box(0,-.01,-.02,.02,.16,.004,0x28506f,0);M.box(0,.05,-.02,.09,.018,.004,0x28506f,0);tube5(M,[[-.07,-.05,-.02],[0,-.1,-.02],[.07,-.05,-.02]],.009,0x28506f,0,4)}][(i+j*2)%4]()})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.0,1.1,1.2,dice(153+s),{lit:true,frame:0xf6f2e6,cols:3})}},
 meuble(M,r,g){
  meubler.atre(M,-3.4,3.1,0,{c:0xd3dde0,linteau:0x2f7391});M.at(-3.4,.66,2.62,0,()=>{M.lathe(0,-.2,0,[[.15,0],[.36,.14],[.38,.34],[.33,.38],[.35,.42]],0x3b3f55,0,16);M.disc(0,.18,0,.33,0xe8a05a,0,15);for(let i=0;i<5;i++)M.ball(.18*sin(i*1.4),.19,.18*cos(i*1.4),.055,.035,.055,i%2?0xe2572f:0x3a3f55,0,7)})
  // La grande table : huit places, deux bancs, le huitième couvert.
  meubler.table(M,.2,0,0,4.4,1.1,.78,0xb98350,0x2f7391);M.box(.2,.785,0,4.0,.012,.42,0xf6ead0,9);for(const s of [-1,1]){M.box(.45,.44,s*.86,3.4,.06,.32,0x9a6a3c,3);for(const x of [-1.0,.45,1.9])M.box(x,.21,s*.86,.08,.42,.26,0x2f7391,3)}meubler.chaise(M,-2.35,0,-PI/2,0x2f7391,0x2f8fb0,.475);for(let i=0;i<7;i++){const x=-1.3+floor(i/2)*1.0+(i%2)*.0,z=i%2?.36:-.36;craft.plate(M,x,.79,z,.14,0xf6ead0,0xf6c244);M.lathe(x+.24,.785,z*.7,[[.035,0],[.045,.09],[.04,.09]],0x9fd0e0,0,9)}craft.plate(M,-1.75,.79,0,.15,0x2f6fa8,0xf6ead0);M.at(-1.75,.81,0,.4,()=>{M.sheet([[-.09,0,0],[.09,0,0],[.12,.05,0],[-.12,.05,0]],0xffffff,9);M.sheet([[0,.05,0],[.0,.17,0],[.08,.05,0]],0xffffff,9)});M.at(.4,.79,0,0,()=>{M.lathe(0,0,0,[[.2,0],[.27,.06],[.25,.07]],0x2f8fb0,0,15);for(let i=0;i<5;i++)craft.fish(M,.08*sin(i*2),.05+.02*i,.07*cos(i*2),i*.8,.3,i%2?0x8fb0c4:0xd98a7a)});craft.loaf(M,1.5,.79,.02,.4,1.0)
  // L'évier de pierre, les lits, les paniers.
  M.at(1.0,0,3.1,0,()=>{M.box(0,.42,0,3.2,.84,.75,0x2f7391,11);M.box(0,.87,-.02,3.3,.07,.85,0xc9d6da,10);M.box(-.8,.905,-.02,.9,.02,.5,0x7fc4dc,0);for(let i=0;i<3;i++)craft.fish(M,.3+i*.3,.92,-.1,.3,.34,0x8fb0c4);M.box(1.2,.93,-.1,.5,.04,.34,0xb98350,3);M.box(1.2,.965,-.1,.3,.012,.05,0xc9d3e6,0)});meubler.lit(M,4.1,2.55,PI,{w:1.15,l:1.95,c:0x2f8fb0,bois:0xf0ead8});meubler.lit(M,4.15,-1.4,PI,{w:1.05,l:2.0,c:0xc52323,bois:0x3a4a6a});M.at(-4.2,0,-1.0,0,()=>craft.barrel(M,0,0,1,0),{s:.9});M.at(-3.8,0,-2.5,0,()=>{for(let i=0;i<30;i++){const v=i*.7,q=.34-.0*i;M.ball(q*sin(v),.03+.012*i,q*cos(v),.05,.03,.05,0xd9bf8e,9,5)}});meubler.poutres(M,[-1.7,.8],3.3,9.5,0xf0ead8);for(const x of [-1.2,.2,1.6]){tube5(M,[[x,3.2,-.1],[x,2.45,-.1]],.009,iron,0,4);meubler.falot(M,x,2.2,-.1,.8)}}}
// ---- Maëlle et Brune : une cabine de navire et une chambrée, séparées par un ruban ------------------------------------------
interieurs7.cabine={w:9.6,d:7.2,h:3.5,zoom:7.7,sol:['lames',0x8a5a38,.36],lampes:[[-2.6,2.3,.6,13],[2.6,2.3,-.2,13]],
 mur:{fond:[0x7a4a30,11],genre:'planches',bas:[0x16223f,11,.8],bois:0x5a3422,porche:0x5a3422},
 blocs:[[-3.0,2.9,2.4,1.0],[2.7,3.1,2.6,.7],[4.1,-.9,1.1,2.1]],ronds:[[-4.1,.6,.5],[-3.7,-2.5,.55],[1.6,-2.5,.4],[4.2,1.7,.35]],
 places:{maelle:[[-3.0,2.0,0,'consigneDebout'],[-1.9,-.6,-1.2,'contemple']],brune:[[2.5,1.7,0,'polit'],[1.6,-.3,2.4,'croises']]},lits:{maelle:L8(-2.2,-1.0,PI/2,1.02),brune:L8(4.05,-.9,PI,.66)},drap:{maelle:0xf6ead0,brune:0x5a1f2a},
 regards:[['Le hublot peint',-3.0,2.2,'Un hublot sur un mur sans dehors. Maëlle y a peint l’horizon, un peu penché, pour que la terre bouge moins.'],['Le registre des compliments',2.6,2.2,()=>'« Reçu de Maëlle : belle garde. À rendre. Reçu de Perrine : beaux yeux. À rendre avec intérêts. Reçu de '+prenom7()+' : à vérifier. »'],['Le ruban rouge',.1,-1.6,'Il coupe la pièce en deux depuis l’enfance. Côté mer, tout se balance. Côté terre, tout est droit. Une paire de pantoufles dort à cheval dessus.']],
 murs:{nord:(M,L)=>{for(const x of [-3.9,-2.9,-1.9]){M.cyl(x,2.05,-.03,.34,.34,.04,0x4f93b4,0,20,{rx:PI/2,glow:-.35});M.sheet([[x+.33,2.0,-.06],[x-.33,2.08,-.06],[x-.3,1.86,-.06],[x+.0,1.72,-.06],[x+.3,1.84,-.06]],0x2f6f9a,0,{single:true});for(let i=0;i<8;i++)M.ball(x+.385*sin(i*PI/4),2.05+.385*cos(i*PI/4),-.075,.02,.02,.014,brass,0,5);rond5(M,x,2.05,-.06,.37,.035,brass,20)}for(let i=0;i<6;i++)M.at(1.3+i*.52,2.2,-.12,0,()=>{M.box(0,0,0,.05,1.15,.018,0xc9d3e6,0);M.box(0,-.62,0,.24,.04,.04,i%2?brass:0x8a94ab,0);M.box(0,-.74,0,.036,.2,.036,0x3a2418,3);M.ball(0,-.86,0,.035,.035,.035,i%2?brass:0x8a94ab,0,7)});for(const y of [1.75,2.6])M.box(2.6,y,-.08,3.1,.07,.08,0x5a3422,3)},
  ouest:(M,L)=>{M.at(-.4,1.9,-.1,0,()=>{rond5(M,0,0,-.03,.62,.045,0x8a5a34,24,{l:3});for(let i=0;i<8;i++){const v=i*PI/4;tube5(M,[[.08*sin(v),.08*cos(v),-.03],[.8*sin(v),.8*cos(v),-.03]],.026,0xa9713f,3,6)}M.ball(0,0,-.05,.12,.12,.06,brass,0,12)});M.at(-2.5,1.9,-.05,0,()=>{M.box(0,0,0,1.3,.95,.02,0xf0dcae,0);for(const [x,y,w,h] of [[-.3,.15,.22,.14],[.25,.1,.26,.18],[.0,-.24,.18,.1]])M.ball(x,y,-.016,w,h,.005,0x9ab06a,0,11,{bump:.1});tube5(M,[[-.5,-.3,-.018],[-.1,0,-.018],[.45,-.2,-.018]],.007,0xc52323,0,3)})},
  est:(M,L)=>{craft.window(M,1.6,2.1,.9,1.2,dice(161),{lit:true,frame:0x5a3422});for(let i=0;i<4;i++)M.at(-2.6+i*.6,2.0,-.1,0,()=>{M.ball(0,.12,-.04,.15,.17,.14,[0xaeb8ca,0x5a1f2a,0xaeb8ca,0x8a94ab][i],0,12);M.box(0,.12,-.185,.2,.03,.02,ink);M.lathe(0,-.09,-.04,[[.13,0],[.16,.06]],[0xaeb8ca,0x5a1f2a,0xaeb8ca,0x8a94ab][i],0,12)});M.box(-1.7,1.85,-.12,2.6,.05,.26,0x5a3422,3)},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.1,1.0,1.2,dice(162+s),{lit:true,frame:0x5a3422})}},
 meuble(M,r,g){
  // Le ruban, et chaque moitié sa loi : rien d'aplomb à bâbord, tout au carré à tribord.
  M.box(0,.014,-.1,.09,.008,6.9,0xc52323,9);for(let i=0;i<2;i++)M.ball(-.06+.16*i,.05,-1.9+.08*i,.06,.045,.13,0x2f7391,9,9);
  M.at(-3.0,0,2.95,0,()=>{M.box(0,.4,0,2.4,.8,.85,0x5a3422,11);M.box(0,.84,-.03,2.5,.07,.98,0x8a5a34,3);M.box(-.3,.885,-.05,1.2,.012,.7,0xf0dcae,0,{ry:.08});M.lathe(.7,.88,-.1,[[.1,0],[.12,.03],[.12,.07]],brass,0,14);M.ball(.7,.95,-.1,.1,.03,.1,0xdff2f6,0,12);M.at(-.95,.88,.05,.5,()=>{M.cyl(0,.05,0,.045,.035,.42,0x7a4a2c,9,10,{rx:PI/2});M.lathe(0,.05,-.21,[[.05,-.012],[.056,0],[.05,.012]],brass,0,10,{rx:PI/2})});for(let i=0;i<3;i++)M.cyl(.2+.1*i,.93,.3,.03,.03,.5,0xf0dcae,0,8,{rz:PI/2+.1*i});candle(M,1.05,.88,.25)})
  // Le hamac tendu entre deux montants, la malle, le perroquet empaillé qui n'est pas empaillé.
  for(const x of [-3.6,-.75])M.cyl(x,1.4,-1.0,.06,.075,2.8,0x5a3422,3,9);{const fn=(u,v)=>{const s=2*u-1;return [mix(-3.5,-.85,u),1.55-.62*(1-s**2)-.16*(1-(2*v-1)**2)*(1-s**4),-1.0+(v-.5)*.95*(1-s**6)]};M.nappe(fn,18,8,0xf6ead0,9,{double:true,sens:1});M.nappe((u,v)=>{const p=fn(mix(.3,.8,u),mix(.08,.92,v));return [p[0],p[1]+.05,p[2]]},10,6,0x16223f,9,{double:true,sens:-1});for(const s of [0,1])for(let i=0;i<5;i++){const p=fn(s?.96:.04,.1+i*.2);tube5(M,[[s?-.78:-3.57,1.75,-1.0],p],.007,0xc9a870,9,3)}M.ball(-3.0,1.2,-1.0,.16,.09,.26,0xffffff,9,9)}
  M.at(-3.7,0,-2.5,.6,()=>{M.box(0,.3,0,.95,.56,.6,0x3a5a6a,11);M.lathe(0,.58,0,[[.48,0],[.4,.16],[.2,.25],[0,.27]],0x3a5a6a,11,4,{from:PI/4,sz:.63});for(const x of [-.34,.34])M.box(x,.4,0,.07,.78,.64,brass,0);M.box(0,.52,-.32,.13,.16,.04,brass,0)});M.at(-4.1,0,.6,0,()=>{M.lathe(0,0,0,[[.25,0],[.05,.05],[.035,1.2]],0x5a3422,3,9);M.cyl(0,1.2,0,.022,.022,.5,0xa9713f,3,6,{rz:PI/2});meubler.oiseau(M,.05,1.32,0,-.8,0xc52323,1.5,0xf6c244)})
  // Côté Brune : lit de camp tiré au cordeau, établi, mannequin d'entraînement, une seule fleur cachée derrière le mannequin.
  meubler.lit(M,4.05,-.9,PI,{w:1.0,l:2.0,c:0x5a1f2a,bois:0x3a3040});M.box(4.05,.79,-1.5,1.02,.05,.3,0xc9d3e6,9);M.at(2.7,0,3.1,0,()=>{M.box(0,.42,0,2.6,.84,.6,0x3a3040,11);M.box(0,.87,-.02,2.7,.06,.7,0x8a94ab,3);M.box(-.6,.915,-.05,.5,.04,.36,0x5a1f2a,9);M.box(-.6,.94,-.05,.45,.03,.32,0xfff3d6);for(let i=0;i<4;i++)M.lathe(.2+i*.22,.9,.02,[[.04,0],[.05,.06],[.03,.12]],[0x8a94ab,0xf0b43c,0x5a1f2a,0xf6ead0][i],0,9);M.box(1.05,.92,-.1,.34,.02,.24,0xf6ead0,9)});M.at(1.6,0,-2.5,0,()=>{M.lathe(0,0,0,[[.3,0],[.28,.06],[.06,.09],[.05,.9]],0x5a3422,3,11);M.lathe(0,.85,0,[[.16,0],[.24,.16],[.26,.42],[.14,.58],[.06,.62]],0xc9a870,9,13);M.ball(0,1.62,0,.17,.19,.17,0xc9a870,9,12);M.cyl(0,1.25,0,.035,.035,1.1,0x8a5a34,3,7,{rz:PI/2});for(let i=0;i<5;i++)M.box(-.1+.06*i,1.15+.05*(i%3),-.25,.012,.16,.006,0x5a3422,0,{rz:.6*(i%2?1:-1)});for(const s of [-1,1])M.box(s*.06,1.64,-.165,.045,.012,.01,ink,0,{rz:.7})});M.at(4.2,0,1.7,0,()=>{meubler.tabouret(M,0,0,0x3a3040);M.lathe(0,.47,0,[[.05,0],[.07,.1],[.045,.2],[.055,.22]],0xc9d3e6,0,10);tube5(M,[[0,.65,0],[.03,.86,0],[.0,.98,.02]],.007,0x5f8f3f,0,4);M.ball(0,1.0,.02,.055,.05,.055,0xc52f4a,0,9)});meubler.tapis(M,2.4,.5,2.4,1.5,[0x3a3040,0xc9d3e6,0x5a1f2a]);meubler.poutres(M,[-1.6,.9],3.5,9.5,0x5a3422);for(const [x,z] of [[-2.6,.6],[2.6,-.2]]){tube5(M,[[x,3.4,z],[x,2.6,z]],.01,iron,0,4);meubler.falot(M,x+(x<0?.04:0),2.32,z,1)}}}
// ---- Pernelle et Guilhem : un atelier mesuré deux fois, et ce que le colporteur ne vend pas ----------------------------------
interieurs7.copeaux={w:9.8,d:7.6,h:3.7,zoom:7.8,sol:['lames',0xd9a86a,.46],lampes:[[-1.6,2.5,.9,15],[3.0,1.4,1.2,10,true]],feux:[[3.55,.25,2.7,.8]],
 mur:{fond:[0xe9c894,11],genre:'planches',bois:0x9a6a3c,porche:0x9a6a3c},
 blocs:[[-1.7,1.0,2.9,1.05],[-4.4,1.6,.8,3.0],[3.55,3.1,1.2,.9],[4.1,-.7,1.2,2.1],[-3.4,-2.7,1.9,1.1]],ronds:[[1.6,-2.4,.7],[2.7,.9,.45]],
 places:{pernelle:[[-1.7,.2,PI,'rabote'],[-3.7,1.6,PI/2,'range']],guilhem:[[1.7,-1.3,-.3,'cherche'],[2.75,1.63,PI*.95,'assisMains',.535]]},lits:{pernelle:L8(-3.4,-2.7,PI/2,.72),guilhem:L8(4.1,-.7,PI,.7)},drap:{pernelle:0xe0702f,guilhem:0x3f7f8f},
 regards:[['Les cuillères presque droites',-2.4,2.6,'Quarante-deux cuillères de bois. Aucune n’est droite. Le loyer de Guilhem est de trois par semaine. Pernelle s’en sert pour caler les tables.'],['La table du premier jour',-.1,.9,'Un pied est plus court. Dessous, au crayon : « Mesuré deux fois. Coupé une fois de trop. » Elle n’a jamais voulu la refaire.'],['Le sac « pas à vendre »',1.3,-1.5,'Une toupie, un gant, une boîte à musique sans musique. Guilhem dit que ça ne vaut rien. Il a mis un cadenas.']],
 murs:{nord:(M,L)=>{craft.window(M,-3.4,2.2,1.2,1.3,dice(171),{lit:true,cols:3,frame:0x9a6a3c});M.box(-.6,2.35,-.05,3.4,1.5,.04,0xc99a5f,11);for(let j=0;j<3;j++)for(let i=0;i<9;i++)M.at(-2.1+i*.37,2.85-j*.5,-.1,0,()=>{tube5(M,[[0,.14,0],[.03*sin(i*2+j),0,0],[.02,-.12,0]],.012,0xd9b27a,3,5);M.ball(0,.18,-.01,.05,.07,.022,0xd9b27a,3,8)},{rz:.3*sin(i*1.7+j*2.3)});for(let i=0;i<5;i++)M.box(1.5+.0*i,1.4+i*.35,-.1,1.0-.12*i,.02,.02,0x8a6a3e,3)},
  ouest:(M,L)=>{for(let k=0;k<4;k++)M.box(0,1.0+k*.55,-.26,3.6,.06,.5,0x9a6a3c,3,{rz:.012*(k%2?1:-1)});for(let k=0;k<4;k++)for(let i=0;i<8;i++)M.box(-1.5+i*.42,1.07+k*.55+.02*(i%3),-.28,.3,.09+.05*(i%3),.44,[0xc99a5f,0xa9713f,0xd9b27a,0x8a5a34][(i+k)%4],3)},
  est:(M,L)=>{for(let i=0;i<7;i++)M.at(-2.7+i*.36,2.35,-.1,0,()=>[()=>{M.box(0,0,0,.16,.42,.012,0xc9d3e6,0);M.box(0,.27,0,.12,.16,.03,0x8a5a34,3)},()=>{M.box(0,-.1,0,.03,.5,.03,0xa9713f,3);M.box(0,.18,0,.2,.1,.08,0x6b7590,0)},()=>{M.box(0,0,0,.035,.46,.018,0xc9d3e6,0);M.box(0,.3,0,.05,.18,.05,0xc52323,3)}][i%3]());M.box(-1.6,2.72,-.06,2.8,.06,.06,0x7a4d2c,3);craft.window(M,1.8,2.2,1.0,1.2,dice(172),{lit:true,frame:0x9a6a3c})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.2,2.1,1.1,1.3,dice(173+s),{lit:true,frame:0x9a6a3c,cols:3})}},
 meuble(M,r,g){
  // L'établi, l'étau, le rabot et des vagues de copeaux.
  M.at(-1.7,0,1.0,.02,()=>{M.box(0,.86,0,2.9,.12,.95,0xc99a5f,3);for(const x of [-1.25,1.25])for(const z of [-.34,.34])M.box(x,.4,z,.13,.8,.13,0x9a6a3c,3);M.box(0,.22,0,2.6,.05,.7,0x9a6a3c,3);M.box(-.5,.95,-.1,1.5,.07,.3,0xe9c894,3);M.at(.1,1.02,-.1,0,()=>{M.box(0,.03,0,.42,.08,.12,0x8a5a34,3);M.box(-.05,.1,0,.03,.12,.07,0xc9d3e6,0,{rz:.5});M.ball(.14,.11,0,.03,.045,.03,0x8a5a34,3,7)});M.box(1.1,1.0,-.42,.3,.2,.14,0x6b7590,0);M.cyl(1.1,.98,-.58,.02,.02,.34,iron,0,6,{rz:PI/2})});{const w=dice(77);for(let i=0;i<34;i++){const x=w(-3.2,.3),z=w(-.9,.5),p=[],q=w(.035,.07),a=w(tau);for(let k=0;k<=8;k++){const v=k*.95;p.push([x+q*cos(v)*cos(a)+.012*k*sin(a),q+q*sin(v),z+q*cos(v)*sin(a)-.012*k*cos(a)])}M.strand(p,()=>.014,i%3?0xf0cf96:0xe0b070,0,4,{flat:.3})}}
  // La table de travers, ses cales en cuillères, trois chaises qui penchent.
  M.at(2.7,0,.9,.3,()=>{M.cyl(0,.72,0,.55,.55,.06,0xd9a86a,3,16,{rz:.05});for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[.34*sin(v),0,.34*cos(v)],[.24*sin(v),.7,.24*cos(v)]],()=>.035,0x9a6a3c,3,6)}M.lathe(.1,.77,.05,[[.06,0],[.08,.09],[.07,.09]],0x3f7f8f,0,10);M.box(.3,.02,.18,.22,.02,.05,0xd9b27a,3,{ry:.7})});meubler.chaise(M,2.75,1.65,PI*.95,0x9a6a3c,0x3f7f8f)
  // Le poêle, le lit de copeaux de Pernelle, le nid de Guilhem sous son ballot.
  meubler.poele(M,3.55,3.05,0,0x3b3f55,1.1);meubler.lit(M,-3.4,-2.7,PI/2,{w:1.05,l:1.9,c:0xe0702f,bois:0xd9a86a});M.at(4.1,0,-.7,PI,()=>{for(const x of [-.5,.5])for(const z of [-.95,.95])M.box(x,.35,z,.09,.7,.09,0x9a6a3c,3);M.box(0,.5,0,1.1,.1,2.0,0x8a5a34,3);M.box(0,.62,0,1.04,.14,1.95,0xf0dcb4,9,{soft:.3});for(let j=0;j<4;j++)for(let i=0;i<3;i++)M.box(-.35+i*.35,.705,-.72+j*.36,.345,.045,.35,[0x3f7f8f,0xc9482f,0xe8c23c,0x5f8f3f,0x8a5fc9][(i*2+j)%5],9);M.ball(0,.75,.82,.34,.09,.16,0xffffff,9,9)})
  M.at(1.6,0,-2.4,.4,()=>{M.box(0,.42,0,.9,.82,.7,0xa9713f,9,{soft:.4});M.box(0,.86,0,.95,.12,.75,0x8a5a34,9,{soft:.3});for(const s of [-1,1])M.box(s*.26,.46,0,.07,.9,.74,0x5a3a22,9);M.box(0,.62,-.38,.14,.16,.05,brass,0);M.cyl(0,1.02,0,.11,.11,.9,0x3f7f8f,9,12,{rz:PI/2});M.lathe(.55,.3,-.1,[[0,-.02],[.15,-.015],[.16,.03],[.14,.03]],0xc9713c,0,12,{rz:-PI/2});tube5(M,[[-.5,.7,.1],[-.62,1.25,.1]],.02,0xb98350,3,5);M.lathe(-.6,.9,.1,[[.03,0],[.08,.14],[.03,.34]],0xc9482f,9,8)});for(let i=0;i<4;i++)M.at(.45+.32*i,0,-3.3,0,()=>{const q=i;q%2?M.lathe(0,0,0,[[.02,0],[.1,.12],[.03,.2],[.015,.28]],0xc52323,0,10):M.box(0,.11,0,.22,.2,.18,[0x2f7391,0,0xe8c23c][q]||0x8a5a34,3)});meubler.poutres(M,[-1.9,.8],3.7,9.7,0x9a6a3c);meubler.lustre(M,-1.6,2.7,.9,.55,6);meubler.tapis(M,2.4,-.6,1.9,1.4,[0x3f7f8f,0xc9482f,0xf0dcb4])}}
//@@ journees.js
'use strict'
// Les journées. Chacun a ses heures : il sort de chez lui le matin, travaille, rentre manger, va bavarder chez un voisin, et le soir
// il rentre à pied, ouvre sa porte ; sa fenêtre s'éclaire, puis s'éteint quand il dort. Quelques-uns veillent.
// En plus des heures, il y a les envies : on rentre chercher du fil, une louche, un chat. La ville bouge donc à toute heure.
const journees={pluie:false,on:true,derive:0,humeur:null,sorties:0}
// L'heure de la ville : la vraie, ou celle que la personne a choisie ; choisie, elle avance doucement dans sa plage.
const plages7={matin:[6.9,10.4],jour:[14.17,17.83],soir:[18.4,21.8],nuit:[22.2,25.4]}
const heureVille=()=>{if(mood==='auto')return realHour();const [x,y]=plages7[mood]||[12,12];return mix(x,y,clamp(journees.derive/780))%24}
// Heure, puis ce que l'on fait : poste (son ouvrage), chez (à la maison, éveillé), dort, veille (dehors la nuit, à flâner), visite (chez un ami
// du quartier) ; ~ marque le repas, une demi-heure chez soi. Les repas se suivent (`tablees7`) et les nuits se relaient : couche-tard jusque vers
// trois ou quatre heures, lève-tôt dès une heure et demie. Il reste donc toujours du monde dehors : 22 personnes au moins de 8 h à 20 h 30, 9 au moins la nuit.
const emplois={
 odile:'6.2 poste|~|17.3 visite|17.8 poste|21.6 chez|23.1 dort',aldric:'7.2 poste|~|21.2 chez|22.8 dort',
 garin:'4.8 poste|~|21.1 chez|21.9 dort',jehanne:'4.3 poste|~|20.9 chez|21.7 dort',milo:'7.6 poste|~|20.8 chez|21.5 dort',
 isaure:'3.8 poste|~|21.0 chez|21.8 dort',aubin:'7.7 poste|~|18.1 visite|18.7 poste|21.3 veille|3.1 dort',basile:'4.0 poste|~|20.9 chez|21.6 dort',
 perrine:'1.5 poste|~|14.8 chez|16.2 poste|20.8 chez|21.1 dort',colas:'2.7 poste|~|17.0 visite|17.5 poste|20.8 chez|21.3 dort',thibaud:'7.7 poste|~|21.4 veille|3.0 dort',martin:'2.2 poste|~|20.8 chez|21.1 dort',
 mahaut:'4.6 poste|~|21.0 chez|22.0 dort',florimond:'9.8 poste|4.0 dort',ysee:'9.4 poste|21.2 veille|4.0 dort',tibere:'9.5 poste|22.3 chez|23.7 dort',
 nine:'3.3 poste|~|20.9 chez|21.6 dort',bertrande:'2.5 poste|~|20.8 chez|21.2 dort',anselme:'7.7 poste|~|21.0 chez|22.4 dort',clarisse:'7.4 poste|~|21.3 chez|23.0 dort',lison:'7.7 poste|~|20.8 chez|21.4 dort',
 garde1:'2.9 poste|~|20.9 chez|21.3 dort',garde2:'11.2 poste|20.2 veille|5.2 dort',safiya:'6.8 poste|~|21.4 chez|23.2 dort',goulven:'8.6 poste|~|4.4 dort',
 rozenn:'3.0 poste|~|20.8 chez|21.5 dort',yann:'7.7 poste|~|2.9 dort',maelle:'8.6 poste|~|3.3 dort',brune:'7.6 poste|~|1.4 dort',
 pernelle:'8.0 chez|11.0 poste|22.2 chez|23.3 dort',guilhem:'8.9 poste|~|3.2 dort'}
// L'ordre des repas : les familles se suivent, la place et le quai alternent, et jamais plus de six couverts à la fois.
const tablees7='goulven garin jehanne milo rozenn yann colas martin thibaud safiya nine bertrande garde1 odile aldric maelle brune anselme clarisse lison guilhem isaure basile mahaut aubin perrine'.split(' ')
for(const k in emplois)emplois[k]=emplois[k].split('|').flatMap(s=>{const [h,f]=s.split(' '),r=11.5+2.22*tablees7.indexOf(k)/(tablees7.length-1);return s==='~'?[[r,'chez',1],[r+.5,'poste',1]]:[[+h,f]]})
// Allure de chacun, quand il rentre ou qu'il flâne : vitesse, foulée, roulis.
const allures7={odile:[1.2,.28,.9],aldric:[1.15,.36,.6],garin:[1.05,.38,1.9],jehanne:[1.25,.3,1.3],isaure:[.95,.24,.3],aubin:[1.35,.46,.5],basile:[1.3,.22,1.5],perrine:[1.2,.27,1.6],colas:[1.15,.36,1.3],thibaud:[1.0,.3,2.0],martin:[1.3,.44,1.1],mahaut:[1.15,.32,1.4],florimond:[1.2,.4,1.6],ysee:[1.0,.38,.4],tibere:[.8,.24,.8],nine:[1.35,.28,1.4],bertrande:[1.05,.34,.7],anselme:[.72,.22,1.4],clarisse:[1.3,.38,.3],guilhem:[1.0,.3,2.2],garde1:[1.25,.4,.2],garde2:[.85,.3,2.1],goulven:[.95,.32,2.0],rozenn:[1.25,.34,1.8],maelle:[1.2,.4,2.4],yann:[1.15,.38,1.6],brune:[1.35,.42,.5],pernelle:[1.2,.36,1.0],safiya:[1.1,.3,1.0]}
// Chez qui l'on va bavarder.
const amis7={odile:['basile','aubin'],aldric:['colas','mahaut'],jehanne:['garin','perrine'],isaure:['perrine','garin'],aubin:['basile','isaure'],basile:['odile','aubin'],perrine:['garin','jehanne','isaure'],colas:['jehanne','aldric'],thibaud:['mahaut'],mahaut:['thibaud','aldric'],rozenn:['safiya','maelle'],safiya:['rozenn','maelle'],maelle:['rozenn','safiya'],clarisse:['brune','martin'],martin:['brune'],brune:['clarisse','martin']}
// Pourquoi il s'en va, dit tout haut en quittant son poste.
const pretextes={odile:['Plus de fil violet. Une minute.','J’ai laissé le fer au feu !'],aldric:['Je rentre vérifier une couleur.','Rouge ou vert ? Je rentre demander.'],garin:['Hm. Soupe.','Oublié mon gant.'],jehanne:['Mon four ! Mon four !','Je reviens. Ne touchez à rien.'],isaure:['Je vais border les petits.','Ils ont besoin de moi, là-haut.'],aubin:['Avis à tous : je rentre boire un miel !','Le héraut se retire !'],basile:['C’est l’heure du ver.','L’œuf ! J’ai oublié l’œuf !'],colas:['J’ai une soupe sur le feu.','Gardez mes choux !'],thibaud:['Je rentre retourner le vieux.','Une petite faim. Une moyenne.'],martin:['Je reviens, Farine !','Oublié la brosse.'],mahaut:['A… atchoum ! Un mouchoir !','Je rentre arroser.'],rozenn:['Ma marmite !','Je reviens, surveillez-les !'],safiya:['Je rentre goûter un mélange.','Une minute. Le safran attend.'],maelle:['Je rentre à bord.','Trop de terre, d’un coup.'],brune:['Pause. Une seule.','Gardez votre garde.'],clarisse:['Mi-temps !','Pause réglementaire.'],nine:['J’ai un secret sur le feu.'],bertrande:['Deux seaux pour la maison.'],anselme:['Je rentre faire une sieste. Deux.'],milo:['Maman appelle !'],lison:['Je vais voir si Moustique est rentré !'],guilhem:['Je rentre réparer l’échelle. Et la cuillère.'],ysee:['Ma marmite ! Depuis hier !'],florimond:['Une rime ! Vite, du papier !'],garde1:['Relève. Trois cent dix pas.'],garde2:['Je vais voir si la soupe va bien.'],goulven:['J’ai faim. Le poisson attendra.'],yann:['Je rentre. Maman a crié.']}
const personne=id=>folk.find(n=>n.id===id)
function segment7(n,h){const L=emplois[n.id];if(!L)return null;const x=(n.graine%1-.5)*.24;let best=null,gap=99;for(const s of L){const e=(h+(s[2]?0:x)-s[0]+48)%24;if(e<gap){gap=e;best=s}}return {quoi:best[1],depuis:gap}}
const auLogis7=s=>s==='chez'||s==='dort',enVille7=n=>!n.absent&&n.x>-60
// Combien sont dehors : maintenant, ou à l'heure dite selon l'emploi du temps.
const dehors7=h=>folk.filter(n=>h===undefined?enVille7(n):(n.poste7||n).x>-60&&!auLogis7(segment7(n,h)?.quoi)).length
// ---- Sortir de son poste ----------------------------------------------------------------------------
// Derrière un comptoir, on passe par l'arrière-boutique ; au bout du ponton, on suit les planches ; ailleurs, on marche.
function issue7(n){
 if(n.issue)return n.issue;const p=n.poste7,o={saut:null,rail:[]}
 if(n.id==='goulven'){o.rail=[[47.4,76],[36,76],[33.4,75.6]];return n.issue=o}
 if(!n.fixe0){return n.issue=o}
 const C=champ(0,60);let best=null;const shop=['odile','isaure','aubin','basile'].includes(n.id)
 for(let r=shop?2.6:.5;r<5&&!best;r+=.15)for(let i=0;i<40;i++){const v=i*tau/40,x=p.x+r*sin(v),z=p.z+r*cos(v),q=caseDe(x,z);if(q>=0&&plan.libre[q]&&C&&C[q]<65535&&plan.large[q]>1){const e=shop?-hypot(x,z-square.z)*.3+r:r;if(!best||e<best[0])best=[e,...centre(q)]}}
 if(best&&hypot(best[1]-p.x,best[2]-p.z)>.75)o.saut=[best[1],best[2]];return n.issue=o
}
// Le pas de la porte : la case libre la plus proche, un peu de côté pour laisser passer le vantail.
function seuil7(F){
 if(F.pas!==undefined)return F.pas;const C=champ(0,60);let best=null;for(const [u,z] of [[.3,F.ou[0]==='descente'?-1.75:-1.25],[0,-1.1]]){const o=F.at(F.u+u,z);for(let r=0;r<2.6;r+=.12)for(let i=0;i<(r?24:1);i++){const x=o.x+r*sin(i*tau/24),y=o.z+r*cos(i*tau/24),q=caseDe(x,y);if(q>=0&&plan.libre[q]&&C&&C[q]<65535&&(!best||r<best[0]))best=[r,...centre(q)]}if(best&&best[0]<.3)break}
 return F.pas=best?[best[1],best[2]]:null
}
const fondu7=(n,d,X,Z)=>{ // s'effacer ici, reparaître là
 const e=n.jour;e.f=(e.f||0)+d;if(e.f<.42){n.voile=max(0,1-e.f/.32);n.reel=0;return false}
 if(!e.pose){if(!placeLibre(X,Z,n.r,n)){e.f=.42;n.voile=0;e.att=(e.att||0)+d;if(e.att<6)return false}n.x=X;n.z=Z;n.haut=0;e.pose=true;e.att=0}
 n.voile=min(1,(e.f-.42)/.32);if(e.f<.8)return false;e.f=0;e.pose=false;n.voile=1;return true
}
const file7=(n,pts,v,d)=>{ // suivre une ligne, sans bousculer personne
 const e=n.jour,p=pts[e.i||0];if(!p)return true;const L=hypot(p[0]-n.x,p[1]-n.z);if(L<.08){e.i=(e.i||0)+1;return e.i>=pts.length}
 const s=min(L,v*d),x=n.x+(p[0]-n.x)/L*s,z=n.z+(p[1]-n.z)/L*s;tourneVers(n,atan2(n.x-p[0],n.z-p[1]),d,7);if(chevauche(x+(p[0]-n.x)/L*.3,z+(p[1]-n.z)/L*.3,n.r,disques)){n.reel=0;return false}n.x=x;n.z=z;n.reel=v;n.action='marche';return false
}
const quitte7=(n,motif)=>{ // il lâche son ouvrage
 const e=n.jour;if(n.lieu?.pris===n)n.lieu.pris=null;Object.assign(n,{but:null,cible:null,phaseBut:null,lieu:null,glisse:null,assis:false,siege:0,fixe:false,vx:0,vz:0,bute:0,coup:undefined});Object.assign(e,{etat:'part',i:0,f:0,pose:false,motif,bloque:0})
 if(n.close<13&&silence<=0){const L=pretextes[n.id];if(motif!=='heure'||rand()<.5)if(L&&dire(n,motif==='heure'?auHasard(['Bonne soirée !','À demain !','Je rentre.',...L]):auHasard(L),2.4))silence=3}
}
const arrive7=(n,k)=>{const F=foyers[k],o=F?F.at(F.u,-.1):null;if(o){n.x=o.x;n.z=o.z}n.haut=0;n.absent=true;n.voile=0;n.reel=0;n.fixe=false;Object.assign(n.jour,{etat:'chez',reste:n.jour.motif==='heure'?20:entre2(40,85),motif:null,t:0,i:0,f:0,pose:false});if(F&&rand()<.4)F.accueil=t}
const auPoste7=n=>{const p=n.poste7;Object.assign(n,{x:p.x,z:p.z,h:p.h,haut:p.haut,fixe:n.fixe0,siege:p.siege,assis:p.assis,absent:false,voile:1,reel:0,but:null,cible:null,phaseBut:null,action:'repos',fin:0,coup:undefined});Object.assign(n.jour,{etat:'poste',pause:entre2(380,900),i:0,f:0,pose:false,dort:false})}
// Remettre chacun à sa place selon l'heure, sans marcher : à l'arrivée en ville.
function cale7(tous){
 if(!journees.on||!plan.libre)return;const h=heureVille();let partants=0
 for(const n of folk){if(n.jour?.dedans)continue;const s=segment7(n,h);if(!n.jour){n.jour={etat:'poste',pause:entre2(60,700)};n.poste7={x:n.x,z:n.z,h:n.turn??n.h,haut:n.haut||0,siege:n.siege,assis:n.assis};n.fixe0=n.fixe;if(allures7[n.id]&&!n.vie.pas)n.vie={...n.vie,pas:allures7[n.id]};else if(allures7[n.id])n.vie={...n.vie,pas:allures7[n.id]};n.vie0=n.vie}
  if(!s||!foyerDe(n.id))continue;const e=n.jour;if(e.etat!=='poste'&&!tous)continue
  // Quelques-uns s'en vont à peine : on les verra rentrer.
  const juste=s.depuis<.45&&partants<5&&n.x>-60;if(auLogis7(s.quoi)&&!juste){e.motif='heure';if(n.x>-60)arrive7(n,foyerDe(n.id));else{n.absent=true;e.etat='chez'}e.dort=s.quoi==='dort'}
  else{if(auLogis7(s.quoi)){partants++;e.retard=2+rand()*22}if(e.etat!=='poste'||n.absent&&!n.dedans){if(n.guet)veille7(n,false);auPoste7(n)}if(s.quoi==='veille'){if(!n.guet)flaneur7(n)}else veille7(n,false)}}
}
// La nuit dehors : Eudes fait sa ronde, lanterne à la main ; Ysée lit le ciel ; Thibaud et Aubin refont le monde sur les bancs.
const rondes7={garde2:{pas:[.85,.3,2.1],lampe:true,tour:[['fontaine','contemple',7],['horloge','contemple',9],['banc','sasseoir',12],['tilleul','etire',5],['tableau','lit',6],['rue','cherche',6]]},
 ysee:{tour:[['horloge','regardeHaut',14],['tilleul','regardeHaut',12],['banc','sasseoir',14],['fontaine','regardeHaut',12],['tableau','lit',7]]},thibaud:{tour:[['banc','sasseoir',24],['terrasse','etire',6],['fontaine','contemple',10],['banc','sasseoir',18]]},
 aubin:{tour:[['fontaine','contemple',9],['terrasse','etire',5],['banc','sasseoir',18],['tilleul','contemple',8],['marche','regardeHaut',7]]}}
function veille7(n,oui){if(!!n.guet===oui)return;const o=rondes7[n.id]||rondes7.garde2;n.guet=oui;if(oui){n.vie={...n.vie0,...o,forge:null};n.fixe=false;n.haut=0;n.assis=false;n.siege=0;n.etape=0}else{n.vie=n.vie0;n.fixe=n.fixe0}n.but=null;n.phaseBut=null;if(o.lampe)lanterne7(n,oui)}
// À l'arrivée en ville, le promeneur est déjà quelque part sur son chemin.
function flaneur7(n){veille7(n,true);if(!lieux)return;const L=n.vie.tour.flatMap(q=>q[1]==='sasseoir'?lieux[q[0]].map(p=>p[4]):lieux[q[0]]).filter(p=>placeLibre(p[0],p[1],n.r+.1,n)&&!folk.some(m=>m!==n&&!m.absent&&hypot(m.x-p[0],m.z-p[1])<1.2));if(L.length){const p=auHasard(L);n.x=p[0];n.z=p[1];n.h=p[2]??n.h}}
// Sa lanterne : une petite flamme accrochée à la ceinture, allumée le temps de la ronde.
function lanterne7(n,oui){
 if(oui&&!n.lampe7&&layered){const M=new Mason();M.lathe(0,.09,0,[[.05,0],[.042,.02],[.012,.05],[.02,.065]],iron,0,8);M.lathe(0,-.07,0,[[.05,-.012],[.052,0],[.04,.004]],iron,0,8);M.lathe(0,-.065,0,[[.036,0],[.042,.08],[.036,.155]],0xffcf7a,0,8,{glow:-1.9});for(let i=0;i<4;i++){const v=i*PI/2;M.box(.043*sin(v),.012,.043*cos(v),.007,.16,.007,iron)}n.lampe7=M.build(n.g,{cast:false,receive:false});n.lampe7.position.set(-.33,.5,-.12)}
 if(n.lampe7)n.lampe7.visible=oui
}
// Une journée, un pas après l'autre. Rend vrai quand il s'en occupe : le reste (l'ouvrage) est dans moeurs.js.
const comptoir7=k=>doors.find(q=>q.id===k&&!q.inside),couvert7=n=>n.guet||n.haut>0||n.poste7.haut>0||n.x<-60||['garde1','garde2','goulven'].includes(n.id)||etalages.some(q=>q[3]===n.id)
function vieDuJour(n,d){
 const e=n.jour;if(!e||!emplois[n.id])return false;if(e.dedans){vieDedans(n,d);return true}
 const k=foyerDe(n.id),s=segment7(n,journees.h),v=n.vie.pas?.[0]||1.1,F=foyers[k]
 if(e.etat==='poste'){
  if(n.dedans||n.glisse||n.cause||n.phaseBut==='assis')return false
  if((s.quoi==='veille')!==!!n.guet){if(n.guet){veille7(n,false);quitte7(n,'heure');e.saute=true;return true}if(n.fixe0){quitte7(n,'veille');return true}veille7(n,true)}
  e.retard=max(0,(e.retard||0)-d);if(e.retard>0)return false
  if(auLogis7(s.quoi)){quitte7(n,'heure');return true}
  // Sous la pluie, ceux qui n'ont ni auvent ni guérite rentrent, et ressortent quand elle cesse.
  if(journees.pluie&&!couvert7(n)){quitte7(n,'pluie');return true}
  if(s.quoi==='visite'&&!e.vu){e.vu=true;quitte7(n,'visite');return true}if(s.quoi!=='visite')e.vu=false
  // Les envies : jamais plus de trois à la fois, jamais quand on lui parle.
  if(n.guet||n.vie.jeu)return false;e.pause-=d;if(e.pause<=0){e.pause=entre2(380,900);if(journees.sorties<3&&!(n.close<2.6)){const v=amis7[n.id]&&rand()<.45;if(v||dehors7()>(journees.h>8&&journees.h<20.5?23:10)){quitte7(n,v?'visite':'envie');return true}}}
  return false
 }
 if(['part','va','seuil','revient','visite','rentre','sort'].includes(e.etat))journees.compte++
 if(e.etat==='part'){
  const o=issue7(n);if(o.saut&&!e.saute){n.action='repos';if(!fondu7(n,d,...o.saut))return true;e.saute=true}
  if(o.rail.length&&!file7(n,o.rail,v,d))return true
  e.saute=false;e.i=0;n.haut=0;n.cible=null;if(e.motif==='veille'){auPosteLibre7(n);veille7(n,true);return true}e.etat=e.motif==='visite'?'visite':'va';return true
 }
 if(e.etat==='visite'){
  const m=e.ami||(e.ami=personne(auHasard((amis7[n.id]||[]).filter(q=>{const m=personne(q);return m&&!m.absent&&m.jour?.etat==='poste'&&!m.cause}))||''));if(!m||m.absent){e.ami=null;e.etat='revient';return true}
  if(!e.pres){let best=null;for(let r=.95;r<2.7;r+=.2)for(let i=0;i<24;i++){const x=m.x+r*sin(i*tau/24),z=m.z+r*cos(i*tau/24),q=caseDe(x,z);if(q>=0&&plan.libre[q]&&(!best||r+hypot(x-n.x,z-n.z)*.02<best[0]))best=[r+hypot(x-n.x,z-n.z)*.02,...centre(q)]}if(!best){e.ami=null;e.etat='revient';return true}e.pres=[best[1],best[2]]}
  n.action='marche';avance7(n,d);if(marche(n,...e.pres,v,d,.3)||hypot(n.x-m.x,n.z-m.z)<2.2&&n.bute>.8){n.reel=0;if(!m.cause&&!n.cause&&!speech&&hypot(m.x-n.x,m.z-n.z)<3.3)bavardage(n,m);Object.assign(e,{ami:null,pres:null,etat:'revient'})}return true
 }
 if(e.etat==='va'){
  if(!F){ // elle loge derrière sa boutique : la porte est celle du comptoir
   const p=comptoir7(k);if(!p){e.etat='chez';n.absent=true;return true}n.action='marche';avance7(n,d);if(marche(n,p.x,p.z,v,d,.4)||hypot(n.x-p.x,n.z-p.z)<.95&&n.bute>.7){n.reel=0;e.etat='fond';e.t=0}return true}
  const p=seuil7(F);if(!p){arrive7(n,k);return true}n.action='marche';avance7(n,d);if(marche(n,...p,v,d,.22)||hypot(n.x-p[0],n.z-p[1])<.75&&n.bute>.7){n.reel=0;e.etat='seuil';e.t=0}return true
 }
 if(e.etat==='fond'){e.t+=d;n.reel=0;n.action='repos';n.voile=1-clamp(e.t/.6);if(e.t>.65){n.absent=true;e.etat='chez';e.reste=e.motif==='heure'?0:entre2(25,70)}return true}
 if(e.etat==='seuil'){ // la porte s'ouvre, il passe, elle se referme
  e.t+=d;ouvrePorte(k,.5);const o=F.at(F.u,-.12);tourneVers(n,F.ry+PI,d,7);if(e.t<.55){n.reel=0;e.x=n.x;e.z=n.z;n.action='repos';return true}
  const u=clamp((e.t-.55)/1.0),x=mix(e.x,o.x,u),z=mix(e.z,o.z,u);if(u<.35&&chevauche(x,z,n.r*.7,disques)){e.t-=d;n.reel=0;return true}n.x=x;n.z=z;n.reel=1.0;n.action='marche';n.voile=1-clamp((u-.5)/.45);if(u>=1)arrive7(n,k);return true
 }
 if(e.etat==='chez'){
  n.absent=true;e.reste-=d;e.dort=s.quoi==='dort';if(auLogis7(s.quoi)||e.reste>0||journees.pluie&&e.motif==='pluie')return true
  if(n.x<-60){auPoste7(n);return true}
  if(!F){const p=comptoir7(k);if(!p||!placeLibre(p.x,p.z,n.r,n)){auPoste7(n);return true}Object.assign(n,{x:p.x,z:p.z,absent:false,voile:0,fixe:false,cible:null});e.etat='revient';return true}
  const p=seuil7(F);if(!p){auPoste7(n);return true}
  if(F.sort&&F.sort!==n&&F.sort.jour.etat==='sort'||!placeLibre(p[0],p[1],n.r,n)||hypot(here.x-p[0],here.z-p[1])<1.3)return true // le pas de la porte n'est pas libre
  F.sort=n;const o=F.at(F.u,-.12);n.x=o.x;n.z=o.z;n.h=F.ry;n.absent=false;n.voile=0;n.fixe=false;e.etat='sort';e.t=0;return true
 }
 if(e.etat==='sort'){
  e.t+=d;ouvrePorte(k,.5);const p=seuil7(F),o=F.at(F.u,-.12),u=clamp((e.t-.5)/1.1);if(u>.25&&u<1&&(chevauche(mix(o.x,p[0],u),mix(o.z,p[1],u),n.r,disques)||folk.some(q=>q!==n&&!q.absent&&hypot(q.x-p[0],q.z-p[1])<q.r+n.r))){e.t-=d;n.reel=0;n.action='repos';e.b=(e.b||0)+d;if(e.b>7){e.b=0;n.absent=true;e.etat='chez';e.reste=4}return true}
  n.voile=clamp((e.t-.35)/.4);tourneVers(n,F.ry,d,7);n.x=mix(o.x,p[0],u);n.z=mix(o.z,p[1],u);n.reel=u>0&&u<1?1:0;n.action='marche';if(u>=1){n.voile=1;e.etat='revient';e.b=0;n.cible=null;n.wave=n.close<7?1.4:0;if(n.close<9&&rand()<.6)dire(n,mot(n,lens.night>.6?'nuit':lens.dusk>.6?'soir':'salut'))}return true
 }
 if(e.etat==='revient'){
  if(auLogis7(s.quoi)&&e.motif!=='heure'){e.motif='heure';e.etat='va';return true}
  if(!n.fixe0&&!n.poste7.assis){auPosteLibre7(n);return false}
  const o=issue7(n),q=o.rail.length?o.rail.at(-1):o.saut||[n.poste7.x,n.poste7.z];n.action='marche';avance7(n,d);if(marche(n,...q,v,d,.2)||hypot(n.x-q[0],n.z-q[1])<.8&&n.bute>.8){e.etat='rentre';e.i=0;e.f=0;e.pose=false}return true
 }
 if(e.etat==='rentre'){
  const o=issue7(n),p=n.poste7;if(o.rail.length){if(!file7(n,[...o.rail].reverse().concat([[p.x,p.z]]),v,d))return true;auPoste7(n);return true}
  if(o.saut){e.f+=d;n.reel=0;if(e.f<.42)n.voile=max(0,1-e.f/.32);else{if(!e.pose){e.pose=true;Object.assign(n,{x:p.x,z:p.z,h:p.h,haut:p.haut})}n.voile=min(1,(e.f-.42)/.32)}if(e.f>.8)auPoste7(n);return true}
  if(file7(n,[[p.x,p.z]],v,d))auPoste7(n);return true
 }
 return false
}
const auPosteLibre7=n=>{Object.assign(n,{fixe:false,but:null,cible:null,phaseBut:null,voile:1,absent:false});Object.assign(n.jour,{etat:'poste',pause:entre2(380,900),i:0,f:0,dort:false})}
// Coincé dans la foule : il se fait tout petit, puis passe ; au pire, il disparaît un instant et reparaît plus loin sur son chemin.
function avance7(n,d){const e=n.jour;if(n.bute>1.4)e.bloque=(e.bloque||0)+d;else e.bloque=max(0,(e.bloque||0)-d*.5);n.r=e.bloque>.8?.22:rayonDe(n);if(e.bloque>5){e.bloque=0;n.bute=0;const F=e.etat==='va'&&foyers[foyerDe(n.id)],q=F?seuil7(F):null,c=cap(n,...(q||[n.x,n.z]));for(const [x,z] of [c,q||c])if(placeLibre(x,z,.3,n)){n.x=x;n.z=z;n.voile=0;break}}else if(n.voile<1)n.voile=min(1,n.voile+d*2.5)}
// Au début de chaque image de vie : l'heure, puis les portes.
let attable7=0
function minute7(d){
 if(journees.humeur!==mood){journees.humeur=mood;journees.derive=0}journees.derive+=d;journees.h=heureVille();journees.sorties=journees.compte||0;journees.compte=0
 if(!folk[0]?.jour)cale7(true);animePortes(d);veilleSalle(d)
 // Les habitués de la taverne : leur chaise se vide à l'heure, dès que personne ne les regarde partir.
 if((attable7-=d)<0){attable7=2;for(const n of folk){const e=n.jour;if(!e||n.x>-60||e.dedans||roomNow||!foyers[foyerDe(n.id)])continue;const s=segment7(n,journees.h);if(auLogis7(s.quoi)){if(e.etat==='poste'){e.etat='chez';n.absent=true}e.dort=s.quoi==='dort'}else if(e.etat==='chez')auPoste7(n)}}
}
listeners.push((name,e)=>{if(name==='town'&&e?.open&&journees.on)cale7(true)})
const presents7=k=>(foyers[k]?.gens||[]).map(personne).filter(n=>n?.jour?.etat==='chez'),eveilles7=k=>presents7(k).some(n=>!n.jour.dort)
// ---- Chez eux ---------------------------------------------------------------------------------------
const couche7=(n,L)=>{const r=chez7.salle;n.couche={y:L[3]};n.assis=false;n.siege=0;n.x=r.x+L[0];n.z=r.z+L[1];n.h=L[2];n.action='dort'}
// D'une place à l'autre, on contourne les meubles : une petite grille de la salle, vingt centimètres la case, gardée tant qu'on y est.
function grille7(r){
 if(r.grille)return r.grille;const pas=.2,nx=Math.ceil(r.w/pas),nz=Math.ceil(r.d/pas),L=new Uint8Array(nx*nz),S=chez7.solides.filter(s=>!folk.some(m=>m.jour?.solide===s)),xz=k=>[r.x0+(k%nx+.5)*pas,r.z0+(floor(k/nx)+.5)*pas]
 for(let k=0;k<L.length;k++){const [x,z]=xz(k);if(x>r.x0+.3&&x<r.x1-.3&&z>r.z0+.3&&z<r.z1-.3&&!S.some(s=>horsDe(s,{x,z},.24)))L[k]=1}
 return r.grille={L,nx,xz,en:(x,z)=>clamp(floor((x-r.x0)/pas),0,nx-1)+nx*clamp(floor((z-r.z0)/pas),0,nz-1)}
}
function detour7(x0,z0,x1,z1){
 const {L,nx,xz,en}=grille7(chez7.salle),pres=(x,z)=>{let k=en(x,z),b=k,D=9;if(L[k])return k;for(let i=0;i<L.length;i++)if(L[i]){const p=xz(i),q=hypot(p[0]-x,p[1]-z);if(q<D){D=q;b=i}}return b},s=pres(x0,z0),g=pres(x1,z1),C=new Float32Array(L.length).fill(1e9),de=new Int32Array(L.length).fill(-1),file=[g];C[g]=0
 while(file.length){let m=0;for(let i=1;i<file.length;i++)if(C[file[i]]<C[file[m]])m=i;const k=file.splice(m,1)[0];if(k===s)break;for(const [d,c] of [[1,1],[-1,1],[nx,1],[-nx,1],[nx+1,1.42],[nx-1,1.42],[1-nx,1.42],[-nx-1,1.42]]){const q=k+d;if(!L[q]||c>1&&!(L[k+(d>0?nx:-nx)]&&L[q-(d>0?nx:-nx)])||C[k]+c>=C[q])continue;C[q]=C[k]+c;de[q]=k;if(!file.includes(q))file.push(q)}}
 const P=[];for(let k=s;k>=0&&k!==g&&P.length<200;k=de[k])P.push(xz(k));if(s!==g&&de[s]<0)return [[x1,z1]];P.push(xz(g),[x1,z1]);
 // On coupe les angles là où le passage est libre.
 const vu=(p,q)=>{const n=Math.ceil(hypot(q[0]-p[0],q[1]-p[1])/.1);for(let i=0;i<=n;i++)if(!L[en(mix(p[0],q[0],i/n),mix(p[1],q[1],i/n))])return false;return true},R=[];let i=0;while(i<P.length-1){let j=P.length-2;while(j>i+1&&!vu(P[i],P[j]))j--;R.push(P[j=max(j,i+1)]);i=j}return R.length?R:[[x1,z1]]
}
// Le côté par où l'on s'assied : devant le siège, sinon à droite ou à gauche, là où l'on tient debout.
function abord7(p){const r=chez7.salle,{L,en}=grille7(r),s=sin(p[2]),c=cos(p[2]),x=r.x+p[0],z=r.z+p[1];for(const [u,w] of [[0,.58],[.56,0],[-.56,0],[.5,.4],[-.5,.4],[0,-.6]]){const X=x+u*c-w*s,Z=z-u*s-w*c;if(L[en(X,Z)])return [X,Z]}return [x,z]}
function place7(n,i,vite){const r=chez7.salle,L=interieurs7[r.foyer].places[n.id],p=L[i%L.length],e=n.jour,x=r.x+p[0],z=r.z+p[1];e.rang=i%L.length;e.p=p;e.pose9=null;if(vite){n.x=x;n.z=z;n.h=p[2];pose7(n);return}e.va=p[4]?abord7(p):[x,z];e.route=detour7(n.x,n.z,...e.va)}
const pose7=n=>{const p=n.jour.p;n.jour.va=null;n.action=p[3];n.T0=n.T;n.fin=entre2(9,19);n.siege=p[4]||0;n.pieds=p[5]||0;n.assis=!!p[4];if(n.assis)n.P.assis=1}
// S'asseoir ou se relever : trois quarts de seconde, du pied du siège à l'assise.
const glisse7=(n,debout)=>{const r=chez7.salle,e=n.jour,p=e.p,s=[r.x+p[0],r.z+p[1]],b=debout?abord7(p):[n.x,n.z];e.pose9={de:debout?s:b,a:debout?b:s,t:0,debout};n.siege=p[4];n.pieds=p[5]||0}
function dedans7(n){const e=n.jour;e.hors={x:n.x,z:n.z,h:n.h,haut:n.haut,absent:n.absent};Object.assign(n,{absent:false,voile:1,haut:0,fixe:true,assis:false,siege:0,pieds:0,couche:null,vx:0,vz:0,reel:0,cause:null,but:null,wave:0});e.dedans=true;e.solide={x:0,z:0,r:.34,tall:false};solids.push(e.solide);chez7.solides.push(e.solide)}
function installe7(k){
 const r=chez7.salle,la=presents7(k);r.arrive=null;for(const n of la){dedans7(n);if(n.jour.dort&&!chez7.reveil){const L=interieurs7[k].lits?.[n.id];if(L){couche7(n,L);r.dormeurs.push(n);bonnet7(n,L);continue}}place7(n,0,true)}chez7.reveil=false
 // Personne ? Le premier qui l'apprend rentre en courant.
 if(!la.length){const n=foyers[k].gens.map(personne).filter(n=>n?.jour&&!n.dedans).sort((p,q)=>p.close-q.close)[0];if(n)r.arrive={n,t:3.2}}
 for(const n of la)n.jour.solide&&Object.assign(n.jour.solide,{x:n.x,z:n.z})
}
function range7(){for(const n of folk){const e=n.jour;if(!e?.dedans)continue;const o=e.hors;e.dedans=false;e.solide=null;Object.assign(n,{couche:null,assis:false,siege:0,h:o.h,reel:0,cause:null});if(o.x<-60){n.x=o.x;n.z=o.z;n.haut=o.haut;n.fixe=true;n.siege=n.poste7.siege;n.assis=n.poste7.assis;n.h=n.poste7.h;n.absent=!!o.absent;if(!o.absent){e.etat='poste'}}else{e.motif='envie';const p=e.etat;arrive7(n,foyerDe(n.id));e.reste=6+rand()*10}}}
function vieDedans(n,d){
 const r=chez7.salle,e=n.jour;if(!r)return;n.r=.34
 if(n.couche){if(n.close<1.6&&!e.reveil&&(n.cd.reveil||0)<t){n.cd.reveil=t+9;dire(n,auHasard(['Zzz…','Hm… cinq minutes…','…pas les moutons…','Rrrr…']),1.8)}return}
 const suit=()=>{if(e.solide){e.solide.x=n.x;e.solide.z=n.z;rangs.n=-1}}
 if(e.pose9){const g=e.pose9;if(!g.t&&!g.debout&&abs(angleDiff(e.p[2],n.h))>.5&&(g.tour=(g.tour||0)+d)<.7){n.reel=0;n.action='repos';tourneVers(n,e.p[2],d,6);return}g.t=min(1,g.t+d/.75);const k=ease(g.t);n.x=mix(g.de[0],g.a[0],k);n.z=mix(g.de[1],g.a[1],k);n.assis=g.debout?g.t<.45:g.t>.35;n.reel=0;n.action=g.debout||!n.assis?'repos':e.p[3];tourneVers(n,e.p[2],d,7);suit();if(g.t>=1){e.pose9=null;if(g.debout){n.assis=false;place7(n,e.rang+1)}else pose7(n)}return}
 if(e.va){if(e.route?.length>1&&hypot(e.route[0][0]-n.x,e.route[0][1]-n.z)<.12)e.route.shift();const fin=!(e.route?.length>1),[x,z]=fin?e.va:e.route[0],L=hypot(x-n.x,z-n.z);if(fin&&L<.05){if(e.p[4]){e.va=null;glisse7(n,false)}else pose7(n);suit();return}n.assis=false;const s=min(L,.95*d),X=n.x+(x-n.x)/L*s,Z=n.z+(z-n.z)/L*s;tourneVers(n,atan2(n.x-x,n.z-z),d,7);if(hypot(here.x-X,here.z-Z)<.8){n.reel=0;n.action='repos';return}n.x=X;n.z=Z;n.reel=.95;n.action='marche';if(e.solide){e.solide.x=n.x;e.solide.z=n.z}return}
 n.reel=0;if(!n.assis)tourneVers(n,e.p[2],d,4);n.fin-=d;if(n.fin<=0){const L=interieurs7[r.foyer].places[n.id];n.fin=entre2(9,19);if(L.length>1&&!speech){if(n.assis)glisse7(n,true);else place7(n,e.rang+1)}}
}
// L'arrivée de celui qu'on attendait : la porte s'ouvre derrière toi.
function attente7(d){const r=chez7.salle,q=r?.arrive;if(!q||roomNow!==r||veiled)return;q.t-=d;if(q.t>0)return;const n=q.n;r.arrive=null;dedans7(n);n.x=r.x;n.z=r.z0+.25;n.h=PI;n.voile=1;n.jour.etat='chez';if(r.porte){r.porte.ang=1.6}n.wave=1.5;place7(n,0);dire(n,auHasard(['Oh ! De la visite !','Tiens ! Tu es là !','Fais comme chez toi !','On m’a dit que tu étais là.']),2.4,true)}
function bonnet7(n,L){const r=chez7.salle,M=new Mason(),c=n.mise?.spec?.trim??0xc52323;M.at(r.x+L[0],L[3]+.02,r.z+L[1],L[2],()=>M.at(0,.0,1.5,0,()=>{M.ball(0,.02,.06,.27,.26,.24,c,9,12,{cap:1.5,rx:1.35});tube5(M,[[0,.05,.22],[.12,.0,.38],[.26,-.1,.4]],u=>.12*(1-.85*u),c,9,7);M.ball(.28,-.12,.4,.05,.05,.05,0xffffff,9,7)}));
 // La couverture, posée sur lui et sur le lit.
 const q=interieurs7[r.foyer].drap?.[n.id]??mixColor(c,0xffffff,.3);M.at(r.x+L[0],L[3],r.z+L[1],L[2],()=>{const H=.34,w=.44,P=(u,v)=>{const X=mix(-w,w,u),z=mix(-.18,1.02*(n.size||1),v),e=Math.pow(sin(PI*u),.55);return [X,-.1+H*e*(.72+.28*sin(PI*clamp(v*1.05))),z]};craft.cloth(M,P,{lanes:6,down:6,colors:[q,mixColor(q,0,.12)],sway:()=>0});M.box(0,H-.1,1.0*(n.size||1),w*1.7,.05,.16,0xfdf8ee,9)})
 const m=M.build(town,{cast:false});m.userData.q='chez';chez7.objets.push(m)}
metiers.dort=(Q,n,T)=>{Q.clin=1;mainG(Q,-.12,.72,-.2);mainD(Q,.12,.7,-.2);Q.bouche=.12+.12*sin(T*1.6);Q.urx=.02*sin(T*1.6);Q.trz=.1}
// ---- Frapper ------------------------------------------------------------------------------------------
const reponses7={ // à la porte : quand il est là, quand c'est l'heure de dormir
 odile:['Entre, mais essuie ta cape.','On ne coud plus. On rêve de coudre.'],aldric:['Entre ! C’est vert, chez nous. Enfin, je crois.','Il est tard, même pour du velours.'],garin:['Hm. Entre.','Hm. Demain.'],jehanne:['Entre, et garde les mains dans les poches.','Le four dort. Moi aussi.'],milo:['Mot de passe ? … Allez, entre !','Je dors ! C’est vrai !'],
 isaure:['Entre sur la pointe des fers.','Chut. Ils viennent de s’endormir.'],aubin:['OYEZ ! Entre donc.','oyez… (il chuchote) …demain.'],basile:['Entre vite, le jaune s’échappe !','La chouette reçoit. Moi, je dors.'],mahaut:['Entre ! Attention à la glycine.','Les fleurs sont fermées. Moi aussi.'],florimond:['♪ Entre, entre, ô mon… ♪ zut, la rime.','Je compose. Enfin, je ronfle en mesure.'],
 ysee:['Entre, et marche où il n’y a pas de livre.','Il est tard ? Depuis quand ?'],tibere:['Entre. J’écrivais justement ton arrivée.','« … et l’on frappa de nouveau, le lendemain. » C’est déjà écrit.'],nine:['Entre vite, que je te raconte !','Demain ! Le secret sera encore meilleur.'],bertrande:['Entre, c’est mouillé.','Je dors. Vingt seaux, ça pèse.'],
 anselme:['Entre ! J’en étais au troisième assaut.','Rrr… troisième assaut… rrr…'],clarisse:['Entrée autorisée.','Hors-jeu. Reviens au matin.'],lison:['C’est qui ? C’est toi ! Entre !','Maman dit que je dors.'],colas:['Entre, il y a de la soupe. Trois, même.','La soupe dort.'],thibaud:['Entre ! Ça sent ? Dis-moi si ça sent.','Trop tard pour le fromage. Presque.'],martin:['Euh. Entre. Si tu veux.','Tu… demain ? Pardon.'],
 safiya:['Entre. Le thé n’attend que toi.','La nuit, je ne vends que du silence.'],goulven:['C’est ouvert. C’est toujours ouvert.','Le poisson dort. Fais pareil.'],rozenn:['Entre et assieds-toi, tu es maigre !','À cette heure ? Mange quelque chose et file.'],yann:['Entre. Baisse la tête. Ah non, ça c’est moi.','Je dors debout. Ou couché.'],maelle:['Permission de monter à bord.','Quart de nuit. Personne sur le pont.'],brune:['Entre. Dos droit.','La nuit aussi, c’est de l’entraînement.'],
 pernelle:['Pousse fort, la porte est neuve.','J’ai scié tard. Reviens.'],guilhem:['Entre, regarde, touche, achète !','Fermé. Sauf si tu achètes.'],garde1:['Identité ? … Bon. Entre.','Extinction des feux depuis six minutes.'],garde2:['Entre. À droite, c’est chez moi. Désolé.','Qui va là ? … Zzz.']}
const vueDePorte=F=>{const p=F.at(F.u,-.4),w=toWorld(p.x,p.z);return {yaw:gateAngle+F.ry+PI+(F.u>0?-.5:.5),zoom:4.9,pitch:.13,x:(w.x-a.x)*.5,z:(w.z-a.z)*.5,y:-.05}}
function frappe7(k){
 const F=foyers[k];if(!F||veiled||roomNow||speech)return;if(a.ride)dismount(a);const tard=journees.h>=22.75||journees.h<6.3
 for(let i=0;i<3;i++)later(()=>foley(250-15*i,120,.08,.17),i*165);a.salute=.55;tone(180,120,.05,'triangle',.05)
 const dit=(who,text,opts)=>{speak(who,text,opts);if(speech){speech.shot=vueDePorte(F);speech.face=gateAngle+F.ry+PI}},ouvre=()=>{const la=presents7(k),v=la.filter(n=>!n.jour.dort),ami=F.gens.some(id=>typeof amitie7==='function'&&amitie7(id)>=2),n=v[0]||la[0],R7=n&&reponses7[n.id]
  if(v.length){ouvrePorte(k,3);dit(n.name+', à la porte',tard&&!ami?'Tu as vu l’heure ? Bon. '+R7[0]:R7[0],[['Entrer',()=>entreChez(k)],['Plus tard',hush]]);return}
  if(la.length){dit(n.name+', de l’autre côté',R7[1],[['Juste un instant',()=>{chez7.reveil=true;for(const q of la)q.jour.dort=false;entreChez(k)}],['Entrer sans bruit',()=>entreChez(k)],['Dors bien',hush]]);return}
  const q=F.gens.map(personne).filter(n=>n&&!n.absent&&n.x>-60)[0];dit('Personne ne répond','La porte n’est jamais fermée, ici. On entre, et l’on attend.',[['Entrer',()=>entreChez(k)],...q?[['Aller voir '+q.name,()=>guideTo({name:q.name,reach:2.6,get x(){return q.x},get z(){return q.z}})]]:[],['Plus tard',hush]])}
 dit('Toc, toc, toc','…',[['Attendre',hush]]);if(vraiJeu)later(()=>{if(speech?.text==='…')ouvre()},720);else ouvre()
}
// Quelqu'un devant sa porte passe avant la porte : on lui parle. Pas celui qui est en train de la passer : il attend que la marche soit libre, et nous que la porte se propose.
{const avant=findAction;findAction=()=>{avant();if(!nearDoor?.foyer)return;const n=folk.filter(n=>!n.absent&&n.close<1.7&&n.jour?.etat!=='seuil'&&n.jour?.etat!=='sort').sort((p,q)=>p.close-q.close)[0];if(n&&n.close<hypot(here.x-nearDoor.x,here.z-nearDoor.z)+.5){nearDoor=null;talkTo=n}}}
//@@ causeries.js
'use strict'
// Les causeries. Chaque habitant a plusieurs sujets, qui avancent d'une visite à l'autre. On choisit ses réponses, il s'en souvient :
// ton nom, ce que tu as dit, tes duels, ta tenue, ton compagnon, l'heure, et ce que les voisins racontent. L'amitié grandit par paliers
// et ouvre des confidences, une invitation, un petit souvenir. Rien de tout cela ne sert en combat. Le carnet garde les derniers échanges.
// Les textes sont dans repliques.js, écrits ainsi :
//   * [conditions] phrase      il t'accueille          ~ voisin[.trait] phrase   un voisin a parlé de toi
//   = sujet [conditions]       un sujet                ? ta question             une étape du sujet
//   @conditions phrase         la même étape, dite autrement si…                 phrase   sinon
//   > ta réponse [#trait] [+] | ce qu'il répond        ! ce que tu apprends de lui
const causeries={on:true,patience:3},textes7={},paliers7=[0,3,8,15,24],liens7=['Une tête nouvelle','On se salue','On s’apprécie','De l’amitié','Presque de la famille']
const lire7=src=>{ // du texte aux sujets
 const o={accueil:[],echos:[],sujets:[]};let S=null,E=null
 for(let l of src.split('\n')){l=l.trim();if(!l)continue;const c=l[0],r=l.slice(1).trim(),cond=s=>{const m=s.match(/^\[([^\]]*)\]\s*/);return m?[m[1].split(' ').filter(Boolean),s.slice(m[0].length)]:[[],s]}
  if(c==='*'&&l[1]===' '){const [k,t]=cond(r);o.accueil.push({k,t})}
  else if(c==='~'){const m=r.match(/^(\w+)(?:\.(\w+))?\s+(.*)$/);if(m)o.echos.push({de:m[1],trait:m[2],t:m[3]})}
  else if(c==='='){const m=r.match(/^([^[]*)(?:\[([^\]]*)\])?/);S={nom:m[1].trim(),k:(m[2]||'').split(' ').filter(Boolean),e:[]};o.sujets.push(S);E=null}
  else if(c==='?'&&S){const [k,t]=cond(r);E={k,q:t,dit:[],r:[],su:null};S.e.push(E)}
  else if(c==='>'&&E){const i=r.indexOf('|'),g=(i<0?r:r.slice(0,i)).trim(),m=g.match(/^(.*?)((?:\s+(?:#\w+|\+))*)$/);E.r.push({q:m[1],trait:(m[2].match(/#(\w+)/)||[])[1],plus:/\+/.test(m[2]),t:i<0?'':r.slice(i+1).trim()})}
  else if(c==='!'&&E)E.su=r
  else if(c==='@'&&E){const i=r.indexOf(' ');E.dit.push({k:r.slice(0,i).split('&'),t:r.slice(i+1)})}
  else if(E)E.dit.push({k:[],t:l})}
 return o
}
const livres7={},livre7=id=>livres7[id]??=textes7[id]?lire7(textes7[id]):null
// ---- Mémoire : petite, contrôlée à la lecture, jamais plus de dix échanges par personne -------------------
const HMAX=10,relit7=s=>{
 const o={g:{},duels:[]};if(!s||typeof s!=='object')return o
 if(Array.isArray(s.duels))o.duels=s.duels.slice(-6).map(v=>v?1:0)
 for(const [id,m] of Object.entries(s.g||{}).slice(0,60)){if(!/^\w{2,14}$/.test(id)||!m||typeof m!=='object')continue
  const n=v=>Number.isFinite(+v)?clamp(floor(+v),0,99999):0;o.g[id]={a:min(60,n(m.a)),n:n(m.n),j:n(m.j),c:n(m.c)&15,r:Array.isArray(m.r)?m.r.slice(0,14).map(v=>typeof v==='string'&&/^[0-3]{0,16}$/.test(v)?v:''):[],h:Array.isArray(m.h)?m.h.filter(e=>Array.isArray(e)&&e.length===4&&e.every(v=>Number.isInteger(v)&&v>=0&&v<1e5)).slice(-HMAX):[],o:n(m.o)}}
 return o},souvenirs7=relit7(keep.get('causeries',null))
const jour7=()=>floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),garde7=()=>keep.set('causeries',souvenirs7),memoire7=id=>souvenirs7.g[id]??={a:0,n:0,j:0,c:0,r:[],h:[],o:0}
const palier7=p=>{let k=0;for(let i=1;i<paliers7.length;i++)if(p>=paliers7[i])k=i;return k},amitie7=id=>palier7(souvenirs7.g[id]?.a||0)
// Les traits que tes réponses ont laissés chez quelqu'un.
function traits7(id){const B=livre7(id),m=souvenirs7.g[id],o=new Set();if(!B||!m)return o;B.sujets.forEach((S,i)=>[...m.r[i]||''].forEach((c,j)=>{const t=S.e[j]?.r[+c]?.trait;if(t)o.add(t)}));return o}
const moment7=()=>{const h=journees.h??heureVille();return h<5.5||h>=21.8?'nuit':h<10.5?'matin':h<18?'jour':'soir'}
function vrai7(k,n,m){
 if(k[0]==='!')return !vrai7(k.slice(1),n,m);const [a7,b7]=k.split(':'),D=souvenirs7.duels
 if(['matin','jour','soir','nuit'].includes(k))return moment7()===k;if(k==='chez')return !!n.jour?.dedans;if(k==='poste')return !n.jour?.dedans
 if(k==='gagne')return D.at(-1)===1&&m.o!==purse.duels;if(k==='perdu')return D.at(-1)===0&&m.o!==purse.duels;if(k==='serie')return D.length>=3&&D.slice(-3).every(v=>v)
 if(/^n\d$/.test(k))return palier7(m.a)>=+k[1];if(/^v\d+$/.test(k))return purse.wins>=+k.slice(1);if(k==='cheval')return !!a.ride;if(k==='compagnon')return purse.worn.compagnon!=='seul'
 if(a7==='porte')return Object.values(purse.worn).some(id=>souche12(id)===b7)||book.worn===b7;if(a7==='lu')return (souvenirs7.g[b7]?.h.length||0)>0;if(k==='rendu')return duty.done.some(q=>errands[q]?.from===n.id);if(k==='revoir')return m.n>1;if(k==='neuf')return m.n<=1
 if(k==='longtemps')return m.j>0&&jour7()-m.j>=3;if(k==='seul')return purse.worn.compagnon==='seul';return traits7(n.id).has(k)
}
const compagnon7=()=>{const w=wares.compagnon.items[purse.worn.compagnon];return purse.worn.compagnon==='seul'?'personne':w.name.split(',')[0]},prenom7=()=>firstNames[purse.name[0]]
const dore7=s=>s.replace(/\{(\w+)\}/g,(_,k)=>k==='nom'?prenom7():k==='titre'?knightName(purse.name):k==='victoires'?String(purse.wins):k==='compagnon'?compagnon7():k==='cape'?wares.cape.items[purse.worn.cape].name.toLowerCase():k==='heure'?floor(journees.h??12)+' h':'')
// ---- Choisir ce qu'il dit --------------------------------------------------------------------------------
function accueil7(n,B,m){
 n.dits7??=new Set();const ok=o=>!n.dits7.has(o.t)&&o.k.every(k=>vrai7(k,n,m)),E=B.echos.filter(e=>!n.dits7.has(e.t)&&souvenirs7.g[e.de]?.h.length&&(!e.trait||traits7(e.de).has(e.trait)))
 let L=B.accueil.filter(ok);const fort=L.filter(o=>o.k.some(k=>['gagne','perdu','serie','longtemps','neuf','rendu'].includes(k)));let o=fort.length?auHasard(fort):E.length&&rand()<.6?auHasard(E):null
 // Tout a été dit : on repart du début, sauf la dernière phrase. De temps en temps, une de ses vieilles formules (paroles.js).
 if(!o&&!L.length){n.dits7=new Set([n.der7]);L=B.accueil.filter(ok)}if(!o)o=L.length&&rand()<.8?auHasard(L):{t:replique(n),k:[]};n.der7=o.t
 n.dits7.add(o.t);if(o.k?.some(k=>['gagne','perdu'].includes(k)))m.o=purse.duels;return dore7(o.t)
}
const etape7=(m,i)=>(m.r[i]||'').length
function sujets7(n,B,m){ // les sujets ouverts, le moins avancé d'abord
 const L=[];B.sujets.forEach((S,i)=>{const e=S.e[etape7(m,i)];if(!e||n.vus7?.has(i)||!S.k.every(k=>vrai7(k,n,m))||!e.k.every(k=>vrai7(k,n,m)))return;L.push([etape7(m,i)/S.e.length+(m.h.at(-1)?.[0]===i?.4:0)+(S.k.includes('chez')?-.5:0),i,e])})
 return L.sort((p,q)=>p[0]-q[0]).slice(0,2)
}
const service7=n=>Object.keys(duty.open).some(k=>stepOf(k)?.talk===n.id)||Object.keys(errands).some(k=>errands[k].from===n.id&&!duty.done.includes(k)&&!duty.open[k])
// ---- Parler ----------------------------------------------------------------------------------------------
const qui7=n=>n.name+', '+n.job
// Entre deux étoiles : un geste, écrit en italique.
const gestes7=(e,s)=>{if(!e||typeof e.replaceChildren!=='function'||!/\*/.test(s))return e;e.replaceChildren(...s.split('*').map((m,i)=>i%2?make('i','geste7',m):m).filter(m=>m!==''));return e}
function dit7(n,texte,options){n.auJoueur=.01;speak(qui7(n),texte,options,n);cadre7(n);if(typeof document.createElement==='function'){gestes7($('#talkText'),texte);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}babil7(n,texte)}
function menu7(n,texte){
 const B=livre7(n.id),m=memoire7(n.id),O=n.patience7>0?sujets7(n,B,m).map(([,i,e])=>[dore7(e.q),()=>ouvre7(n,i)]):[],k=Object.keys(duty.open).find(k=>errands[k].from===n.id)
 if(k)O.push(['Et ton service ?',()=>dit7(n,'Alors ? '+stepOf(k).hint+'.',[['J’y vais',hush],['Me guider',()=>guideTo(k)]])]);const p=peddle?.[n.id];if(p&&O.length<3)O.push([foods[p[0]].name+' · '+foods[p[0]].price,()=>serve(p[0],qui7(n),n)])
 dit7(n,texte,[...O,[n.patience7>0||!O.length?auHasard(['Bonne journée','À bientôt','Je file'])+(moment7()==='nuit'?' et bonne nuit':''):'À bientôt',()=>hush()]])
}
function ouvre7(n,i){
 const B=livre7(n.id),m=memoire7(n.id),S=B.sujets[i],j=etape7(m,i),e=S.e[j];(n.vus7??=new Set()).add(i);const v=e.dit.find(o=>o.k.length&&o.k.every(k=>vrai7(k,n,m)))||e.dit.find(o=>!o.k.length)||e.dit[0]
 dit7(n,dore7(v.t),e.r.map((r,q)=>[dore7(r.q),()=>repond7(n,i,j,q)]))
}
function repond7(n,i,j,q){
 const B=livre7(n.id),m=memoire7(n.id),e=B.sujets[i].e[j],r=e.r[q],avant=palier7(m.a);while(m.r.length<=i)m.r.push('');if(m.r[i].length===j){m.r[i]+=q;m.a=min(60,m.a+(r.plus?2:1));m.h.push([i,j,q,jour7()]);while(m.h.length>HMAX)m.h.shift()}
 n.patience7--;n.wave=0;const apres=palier7(m.a);if(r.plus)n.sourire=1.6;garde7();signal('causerie',{n,i,j,q})
 const suite=dore7(r.t||'Hm.'),fin=n.patience7<=0?'\n'+auHasard(conges7[n.id]||['Allez, j’ai de l’ouvrage.']):'';if(apres>avant){later(()=>{say(n.name+' · '+liens7[apres].toLowerCase(),2.6);tone(523,784,.18,'triangle',.05)},500);const c=promesse7(n,m,apres);if(c){dit7(n,suite,[['…',()=>dit7(n,c[0],c[1])]]);return}}
 menu7(n,suite+fin)
}
// Ce qu'ouvre un palier : l'invitation, puis un souvenir. Des objets pour le carnet et un en-cas : rien qui serve en duel.
function promesse7(n,m,k){
 const F=foyers[foyerDe(n.id)],cadeau=cadeaux7[n.id];if(k===2&&!(m.c&1)){m.c|=1;garde7();if(F)return ['Passe donc à la maison, un de ces soirs. '+F.nom.replace('Chez ','C’est chez ')+(F.gens.length>1?'. Les autres ne mordent pas.':'. Frappe fort.'),[['Avec joie',hush],['Tu me montres où ?',()=>{const p=F.at(F.u,-1.2);guideTo({name:F.nom,x:p.x,z:p.z})}]]]}
 if(k===4&&!(m.c&2)&&cadeau){m.c|=2;garde7();return [cadeau[1],[['Merci, '+n.name.replace(/^(Dame|Maître|Sœur) /,''),()=>{coinSound?.();say(cadeau[0]+' · dans ton carnet',3)}]]]}return null
}
const conges7={},cadeaux7={}
{const avant=talk;talk=n=>{
 if(!causeries.on||!livre7(n.id)||service7(n)){avant(n);return}
 if(n.cause)finit(n.cause);const m=memoire7(n.id);if(!(t-(n.vu7??-99)<50)){m.n=min(9999,m.n+1);n.patience7=causeries.patience;n.vus7=new Set()}n.vu7=t;n.hop=.5;n.wave=.7
 const txt=accueil7(n,livre7(n.id),m);m.j=jour7();garde7();menu7(n,txt)}}
listeners.push((name,e)=>{if(name==='end'){souvenirs7.duels.push(e.win?1:0);while(souvenirs7.duels.length>6)souvenirs7.duels.shift();garde7()}})
// Une voix pour chacun : quelques syllabes, plus graves ou plus vives, qui suivent la phrase.
const voix7={odile:[330,1.0,'triangle'],aldric:[190,.9],garin:[110,.7,'sine'],jehanne:[270,1.1],milo:[480,1.5],isaure:[290,.8,'sine'],aubin:[240,1.2,'sawtooth'],basile:[260,1.3],perrine:[340,1.35],aubry:[150,.6,'sine'],colas:[210,1.0],thibaud:[160,.9],martin:[230,.8,'sine'],mahaut:[360,1.1],florimond:[280,1.2],ysee:[300,1.1],tibere:[170,.7],nine:[380,1.5],bertrande:[220,.8],anselme:[150,.8],clarisse:[310,1.0],lison:[520,1.5],guilhem:[200,1.3],pernelle:[260,1.0],safiya:[290,1.0],goulven:[130,.7,'sine'],rozenn:[320,1.3],yann:[140,.8],maelle:[230,.9],brune:[210,.8],garde1:[260,1.0],garde2:[150,.65,'sine'],ondine:[300,1.1],groslouis:[95,.7,'sine'],sibylle:[250,.8,'sine']}
function babil7(n,texte){if(!vraiJeu)return;const [f,v,o='triangle']=voix7[n.id]||[240,1],N=min(11,3+floor(texte.length/11)),tour=n.tour7=(n.tour7||0)+1;for(let i=0;i<N;i++){const c=texte.charCodeAt((i*7)%texte.length);later(()=>{if(speech&&n.tour7===tour)tone(f*(.86+(c%9)*.035),f*(.8+(c%5)*.05),.055/v,o,o==='sawtooth'?.012:.028)},70+i*92/v)}}
// ---- Le cadrage --------------------------------------------------------------------------------------------
// Par-dessus l'épaule : le visage de l'autre d'abord, le chevalier au bord de l'image. L'œil prend le côté le plus dégagé ; devant un comptoir,
// il reste dans la rue.
const barre7=(x,z)=>{for(const s of pres(x,z))if(s.tall&&(s.c!==undefined?horsDe(s,{x,z},.1):s.r?hypot(x-s.x,z-s.z)<(s.view||s.r)+.1:abs(x-s.x)<s.w+.1&&abs(z-s.z)<s.d+.1))return true;return false}
{const avant=twoShot;twoShot=n=>{
 const r=avant(n),q=toWorld(n.g.position.x,n.g.position.z),dx=q.x-a.x,dz=q.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,debout=camera.aspect<.8,D=clamp((n.fixe?2.6:3)+L*.6,3.3,4.6),part=debout?n.fixe?.96:.5:n.fixe?.66:.7,tete=(n.assis?1.3:1.78)*(n.size||1)*(n.hauteur||1);let best=r.shot.yaw,note=-9
 if(!roomNow&&!clearView(n.x,n.z,a.floor+1.5)){ // derrière un comptoir : son portrait, vu de la rue, entre deux poteaux
  const D9=2.3,bas=!debout&&innerHeight<=520,c=debout?0:bas?.24:.36,y9=(n.haut||0)+1.01*(n.size||1)*(n.hauteur||1)-(n.assis?.35:0);
  for(const A of [.42,.26,.6,.1])for(const s of [1,-1]){const X=-ux*cos(A)+uz*s*sin(A),Z=-uz*cos(A)-ux*s*sin(A),E=D9*(debout?1.29:1),p=toTown(q.x+X*E,q.z+Z*E);let v=-abs(A-.4)*.3-(clearView(p.x,p.z,a.floor+1.7)?0:.6);for(let i=2;i<10;i++){const m=toTown(q.x+X*E*i/10,q.z+Z*E*i/10);if(barre7(m.x,m.z))v-=.15}if(v>note+.02){note=v;best=atan2(X,Z)}}
  return {face:r.face,shot:{yaw:best,zoom:D9,pitch:.06,libre:true,x:dx+cos(best)*c,z:dz-sin(best)*c,y:y9-(debout?.54:bas?.13:.18)-1.217}}
 }
 for(const A of n.fixe?[.52,.36,.68]:[.66,.84,.5,1.05])for(const s of [1,-1]){const h=atan2(-ux*cos(A)+uz*s*sin(A),-uz*cos(A)-ux*s*sin(A)),v=portee(h,.08,D,a.x+dx*part,a.floor+1.15,a.z+dz*part,12)/D-abs(A-.6)*.22;if(v>note+.02){note=v;best=h}}
 return {face:r.face,shot:{yaw:best,zoom:D,pitch:.08,x:dx*part,z:dz*part,y:clamp((tete-1.78)*.55,-.4,.1)-.06}}}}
// ---- Le panneau de parole ----------------------------------------------------------------------------------
let ligne7=null
function cadre7(n){
 const box=$('#talk');if(!box||typeof box.append!=='function'||typeof document.createElement!=='function')return;box.classList.add('causerie')
 if(!ligne7){ligne7=make('div','lien7');const p=make('span','coeurs7'),b=button('Carnet',()=>{const id=ligne7.dataset.id;hush();ouvreCarnet(id)},'carnet7');b.setAttribute('aria-label','Ouvrir le carnet des discussions');ligne7.append(p,b);$('#talkWho').after(ligne7)}
 const k=amitie7(n.id);ligne7.dataset.id=n.id;ligne7.hidden=!textes7[n.id];ligne7.firstChild.replaceChildren(sceaux7(k),liens7[k])
}
{const avant=speak;speak=(who,text,options=[],n=null)=>{const box=$('#talk');box?.classList?.remove?.('causerie');if(ligne7)ligne7.hidden=true;avant(who,text,options,n)}}
// ---- Le carnet ---------------------------------------------------------------------------------------------
const sceaux7=k=>make('span','sceaux7','●'.repeat(k)+'○'.repeat(4-k)),lien9=(k,court)=>{const e=make('em','');e.append(sceaux7(k),...(court?[]:[liens7[k]]));return e}
let page7=null;const connus7=()=>Object.keys(souvenirs7.g).filter(id=>souvenirs7.g[id].n>0&&personne(id)&&textes7[id])
const ouvreCarnet=(id=null)=>{page7=id&&souvenirs7.g[id]?id:null;openSheet({id:'carnet',name:'Carnet des discussions',who:'Tes notes',tabs:['carnet'],say:'Ce qu’on t’a dit, ce que tu as répondu.',facing:angleDiff(a.h,gateAngle)})}
const lieu7=n=>{const e=n.jour?.etat;return e==='chez'?n.jour.dort?'Dort, chez '+(n.id==='lison'||n.id==='milo'?'ses parents':'soi'):'À la maison':e==='poste'?n.absent?'À la taverne':n.guet?'De garde, quelque part':'À son ouvrage':'En chemin'}
const photo7=id=>R.software||typeof HTMLCanvasElement!=='function'?make('i','meuble',personne(id).name[0]):still('habitant',id)
function su7(id){const B=livre7(id),m=souvenirs7.g[id],L=[];B.sujets.forEach((S,i)=>S.e.slice(0,etape7(m,i)).forEach(e=>{if(e.su)L.push(dore7(e.su))}));return L}
panes.carnet=(body,cta)=>{
 cta.hidden=true;body.className='pane carnet';const L=connus7()
 if(!page7){$('#sheetNote').textContent=L.length?L.length+' personne'+(L.length>1?'s':'')+' sur '+Object.keys(textes7).length+' dans ton carnet.':'Parle à quelqu’un : ses mots s’écriront ici.'
  body.replaceChildren(...L.sort((p,q)=>souvenirs7.g[q].a-souvenirs7.g[p].a).map(id=>{const n=personne(id),m=souvenirs7.g[id],k=amitie7(id),b=button('',()=>{page7=id;renderSheet();body.scrollTop=0},'fiche7');b.append(photo7(id),make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),lien9(k,true));return b}));return}
 const id=page7,n=personne(id),m=souvenirs7.g[id],k=amitie7(id),B=livre7(id),S=su7(id),F=foyers[foyerDe(id)],t0=make('div','tete7'),box=make('div','');box.append(make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),lien9(k));t0.append(photo7(id),box)
 const fil=make('div','fil7');let der=-1;for(const [i,j,q,d] of m.h){const e=B.sujets[i]?.e[j],r=e?.r[q];if(!r)continue;if(d!==der){der=d;const ago=jour7()-d;fil.append(make('i','',ago<1?'Aujourd’hui':ago<2?'Hier':'Il y a '+ago+' jours'))}const v=e.dit.find(o=>!o.k.length)||e.dit[0];fil.append(make('b','',B.sujets[i].nom),...[['moi',e.q],['lui',v.t],['moi',r.q],['lui',r.t]].map(([c,x])=>gestes7(make('p',c,dore7(x)),dore7(x))))}
 $('#sheetNote').textContent=(k<4?'Prochain palier : '+liens7[k+1].toLowerCase()+'.':'Tu fais presque partie de la maison.')+(m.c&2&&cadeaux7[id]?' Souvenir : '+cadeaux7[id][0].toLowerCase()+'.':'')
 const row=make('div','places');row.append(button('Tout le carnet',()=>{page7=null;renderSheet()}));if(F)row.append(button('Aller à sa porte',()=>{const p=F.at(F.u,-1.2);guideTo({name:F.nom,x:p.x,z:p.z})}))
 body.replaceChildren(t0,row,...(S.length?[make('h3','','Ce que tu sais'),...S.map(s=>make('p','su7',s))]:[]),make('h3','','Derniers échanges'),m.h.length?fil:make('p','','Vous n’avez encore échangé que des bonjours.'))
}
// Le plan mène aussi au carnet et aux portes de ceux qu'on connaît.
{const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(typeof body.append!=='function'||!body.lastChild)return;const L=connus7(),l=make('div','places');for(const k in foyers){const F=foyers[k];if(!F.gens.some(id=>L.includes(id)))continue;const p=F.at(F.u,-1.2);l.append(button(F.nom,()=>guideTo({name:F.nom,x:p.x,z:p.z})))}
 const b=button('Carnet des discussions',()=>{sheet.tab='carnet';page7=null;setText('#sheetTitle','Carnet des discussions');renderSheet()},'task');b.append(make('small','',L.length?L.length+' personne'+(L.length>1?'s':'')+' rencontrée'+(L.length>1?'s':''):'Encore vide'));body.append(make('h3','','Les habitants'),b,...(L.length?[l]:[]))}}
// Le portrait : le vrai corps, prêté le temps d'une photo (dessineFolk le rend à son maître).
{const avant=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='habitant')return avant(k,id);avant('monture','pied');const n=personne(id);if(!n)return [[0,1.2,-3],[0,1.1,0]];if(layered&&n.leger)affine7(n);const g=group(booth),[L,H]=n.mise?.taille||[1,1],dormait=n.couche;g.scale.set(L,H,L);n.couche=null
 const P={...n.P},Q=n.Q;for(let i=0;i<cles.length;i++)n.P[cles[i]]=poseNeutre()[cles[i]];const A=n.action,W=n.wave,s=n.assis;n.action='repos';n.assis=false;const f=new Float32Array(cles.length).fill(.6);for(let i=0;i<9;i++)poser(n,1/60,f);n.action=A;n.assis=s;n.wave=W;Object.assign(n.P,P);n.couche=dormait;g.add(n.m);n.u.uFondu.value=1;n.m.castShadow=false
 return [[-.62*L,1.5*H,-1.9*H],[0,1.3*H,0]]}}
//@@ repliques.js
'use strict'
// Ce que l'on se dit. Une voix par personne, des sujets qui avancent d'une visite à l'autre (l'écriture est expliquée dans causeries.js).
Object.assign(conges7,{
 odile:['L’aiguille m’appelle.','Allez, file. Et tiens-toi droit dans ta cape.','Je te laisse : l’ourlet refroidit.'],
 basile:['Chut. Il est l’heure du bain. Le leur.','Je te laisse, le bleu boude.','File doucement. Sans courir. Merci.'],
 garde1:['Entretien terminé. Quatre minutes douze.','Je reprends mon poste. Un, deux.','Rompez. Gentiment.'],
 garde2:['Bon. Je retourne ne rien voir.','Parler, ça creuse. Pause.','Si on te demande : j’étais debout.']})
Object.assign(cadeaux7,{
 odile:['Un bouton cousu de ta main','Tiens. Ton premier bouton. Celui de travers. Je l’avais gardé.'],
 basile:['Une plume bleue','Il l’a laissée tomber exprès. Lui ou moi, peu importe. Elle est pour toi.'],
 garde1:['Le pavé numéro mille deux cent sept','Il était descellé. Je l’ai déclaré. Puis je l’ai volé. C’est ma seule infraction. Prends-le.'],
 garde2:['Une demi-brioche d’honneur','La moitié de ma dernière. Je n’ai jamais fait ça. Pour personne. Ne pleure pas, c’est moi qui pleure.']})
textes7.odile=`
* [neuf] Ne bouge plus. … Voilà. Un fil. Je ne pouvais pas te parler avec ce fil.
* [gagne] Tu as gagné. Ça se voit : la cape tombe comme une phrase bien finie.
* [perdu] Tu as perdu ? La couture a tenu, elle. Appuie-toi dessus.
* [serie] Trois victoires de suite ! Je vais devoir élargir les épaules.
* [longtemps] Te revoilà ! J’ai fait et défait trois manteaux en t’attendant.
* [soir] À cette heure-ci, je couds au toucher. Parle, je t’écoute avec les doigts.
* [porte:nuit] La Nuit semée… J’ai compté chaque étoile. Il en manque une, je sais laquelle.
* [porte:hermine] L’Hermine te va. Ne mange rien de rouge avec.
* [porte:azur] L’azur des débuts. On y revient toujours, tu verras.
* [compagnon] {compagnon} laisse des poils sur mon ourlet. Je pardonne. Une fois.
* [cheval] Descends de là, {nom}. Je couds pour des gens, pas pour des statues.
* [n2] {nom} ! J’ai mis de côté une chute de velours en pensant à toi.
* [n3] Assieds-toi. Avec toi, je n’ai pas besoin de sourire en parlant.
~ aubin Le héraut a crié ton nom si fort que j’en ai piqué mon pouce.
~ garde1.compte Hermine dit que tu sais compter les étoiles. Compte donc mes épingles.
~ basile.siffle Il paraît que tu apprends à siffler à Basile ? Ne le dis pas à ses oiseaux.
= La cape dans le tiroir
? Tu caches quoi, là ?
Une cape. Pour quelqu’un qui ne sait pas encore qu’il la mérite.
> C’est pour moi ? #vaniteux | Tout le monde demande ça. Tout le monde. Même le chat.
> Il ou elle le saura quand ? #patient + | Bonne question. Quand je saurai finir le col.
> Montre-moi un coin. | Un coin. Là. Referme les yeux, maintenant.
! Elle coud en secret une cape sans dire pour qui.
? Et la cape, elle avance ?
@vaniteux Elle n’est toujours pas pour toi. Mais elle demande de tes nouvelles.
J’ai décousu le col onze fois. Il est trop fier. Je voudrais un col qui s’excuse un peu.
> Mets de la fourrure. | Pour cacher une faute ? Ça, c’est ce que ferait Aldric.
> Laisse-le fier. + | … Fier, alors. Tu viens de me faire gagner une nuit de sommeil.
? Tu l’as finie ?
Finie. Pliée. Elle est lourde de tout ce que je n’ai pas dit.
> Dis-le, alors. #direct + | « Vingt et un ans, et tu confonds toujours le rouge et le vert. » Voilà. C’est pour lui.
> Offre-la sans un mot. #muet + | Avec toi, au moins, on ne gaspille pas le fil.
! La cape secrète est pour Aldric, son mari.
? Aldric a eu sa cape ?
@direct Je lui ai tout dit. Il a pleuré, puis il a demandé : « Elle est bien bleue ? » Elle est verte.
Il l’a mise à l’envers. Il a dit que la doublure était plus gaie. Il a raison, l’animal.
> Et toi, tu as pleuré ? + | J’ai toussé. À notre âge, on tousse.
> Tu lui diras la couleur ? | Jamais. Il croit que je suis la seule à porter du bleu.
= Un mari dans les couleurs
? Aldric choisit les tissus ?
Il choisit au toucher. Et il a l’œil… Enfin. Il a deux yeux.
> Il voit mal ? #ruse | Il voit très bien. Il nomme mal. Tu ne sais rien, d’accord ?
> Ses rouges sont superbes. + | N’est-ce pas ? L’un des trois est un vert. Chut.
! Aldric confond le rouge et le vert. Elle fait semblant de ne pas le savoir.
? Il ne l’a jamais avoué ?
Un soir, il a dit : « Tes yeux ont la couleur du feu. » J’ai les yeux verts. J’ai compris, et je l’ai épousé.
> C’est beau. + | C’est surtout commode : je peux rater une teinture par an.
> Tu devrais lui dire. | Pour quoi faire ? Il est heureux dans un monde où tout est assorti.
? Des nouvelles du drapier ?
Il a vendu à Colas un tablier « rouge pomme ». Colas a dit merci. Il est poli, Colas. Il ressemble à un concombre.
> Pauvre Colas ! | Pauvre concombre, surtout.
> Tu l’as repris ? + | La nuit. J’ai teint en douce. Le mariage, c’est ça : corriger sans réveiller.
? [n3] Tu regrettes, parfois ?
Une fois l’an, en triant les boutons. Puis il éternue dans la pièce d’à côté, et je me rappelle que je suis chez moi.
> Vingt et un ans… + | Vingt-deux au printemps. Il faudra un carré de plus à la courtepointe.
> Il éternue fort ? | À décoiffer un mannequin.
= Les yeux fermés
? Tu regardes mes duels ?
Bien sûr. Toujours. Enfin… jusqu’au premier accroc.
> Et après ? #curieux + | Après, je ferme les yeux. J’écoute. Une cape qui se déchire, ça crie, tu sais.
> C’est qu’un bout de tissu. #dur | Et toi, tu n’es qu’un bout de viande. On tient à ses ouvrages.
! Elle n’a jamais vu la fin d’un duel : elle ferme les yeux au premier accroc.
? Tu as ouvert les yeux ?
@gagne J’ai ouvert un œil. Tu levais ton arme. J’ai refermé vite, pour garder ça.
Pas encore. Nine me raconte. D’après elle, tu voles et tu craches du feu.
> C’est presque ça. | Alors je couds en cuir, la prochaine fois.
> Viens, je me battrai proprement. + | Proprement ! Voilà un mot de tailleuse.
? [v3] Cette fois, tu viendras ?
Je viendrai. Je m’assiérai à côté d’Aldric. Il me décrira les couleurs. Ce sera n’importe quoi. Ce sera parfait.
> Je garderai ma cape entière. #promesse + | Ne promets pas ça. Promets de te relever.
> Prends un mouchoir. | J’en ai cent douze. Brodés.
? Alors, ce duel, les yeux ouverts ?
@promesse Tu avais promis de te relever. Tu l’as fait. J’ai tout vu. Tout.
J’ai tenu jusqu’au bout. J’ai planté mes ongles dans Aldric. Il a cru que c’était de la tendresse.
> C’en était. + | … Oui. Ne le répète pas à Nine.
> Et la cape ? | Trois accrocs, une brûlure. Je ne l’ai jamais trouvée aussi belle.
! Elle a regardé un duel jusqu’au bout, pour la première fois.
= Le bouton
? Tu m’apprends à coudre ?
Prends ça. Un bouton. Le fil passe quatre fois. Si tu comptes tout haut, je te mets dehors.
> Un, deux… aïe. + | Le métier rentre. Par le pouce, comme chez tout le monde.
> Avec des gantelets ? | Avec des excuses, tu iras moins loin encore.
? On reprend le bouton ?
Montre. Il tient. Il est de travers, mais il tient. C’est toute ta façon de te battre, ça.
> Je peux le redresser. | Surtout pas. Une faute honnête, ça tient chaud.
> De travers, c’est mon style. #style + | Enfin quelqu’un qui a compris la mode.
? [n2] Et après le bouton ?
@style Puisque de travers est ton style : l’ourlet. Il faut beaucoup de travers pour faire un droit.
L’ourlet. C’est comme une garde : personne ne la remarque, sauf quand elle lâche.
> Montre-moi. + | Petits points. Plus petits. Encore. Voilà : là, on ne te voit plus. C’est réussi.
> C’est long… | Trois heures. Une seconde pour le déchirer. Penses-y en sautant du pont.
! Elle t’a appris le bouton et l’ourlet.
= Sœur Isaure
? Tu connais bien Isaure ?
Elle fait des casques. Très beaux. Ça écrase les cols, ça décoiffe, ça cache les visages. Très beaux.
> Vous êtes fâchées ? | Nous sommes voisines. C’est plus long.
> Tu es jalouse ? #piquant + | D’une femme qui berce des casseroles ? … Un peu.
! Elle trouve que les heaumes gâchent ses cols.
? Toujours brouillée avec Isaure ?
@piquant Tu m’as dit jalouse. J’y ai pensé. J’ai cousu douze petites couvertures. Pour ses casques. Ne dis rien.
Elle m’a envoyé un heaume « pour protéger mes épingles ». C’est méchant ou c’est gentil ?
> Gentil. + | Alors il faut que je réponde. Quelle barbe, la paix.
> Méchant. | C’est ce que j’espérais. Merci.
? [lu:isaure] J’ai vu Isaure, tu sais.
Elle t’a montré les couvertures ? Elle a dit quoi ? Non. Oui. Dis.
> Qu’ils dorment mieux. + | … Bon. Bon ! Je vais en faire des plus épaisses, pour l’hiver.
> Rien. Elle souriait. + | Elle ne sourit jamais. Tu mens très bien, ou je couds mieux que je ne crois.
= Dans la maison [chez]
? C’est ici que tu couds, la nuit ?
Ici, je répare. À la boutique, je vends. Il ne faut jamais mélanger les deux tables.
> Tu répares quoi ? + | Des doudous, des voiles, une dispute. Ce soir, le tapis de la dispute.
> On se croirait dans une robe. | C’est l’idée. J’ai toujours eu froid aux murs.
? C’est quoi, ce carré à l’envers ?
Le septième. L’année où l’on ne se parlait plus. J’allais le découdre. Aldric a dit : « Laisse. On l’a traversé. »
> Vous l’avez gardé. + | Le plus solide des vingt et un. Tire dessus, tu verras.
> Il gâche un peu l’ensemble. | Il le tient, l’ensemble. Tout le reste est cousu autour.
? Le mannequin porte mes couleurs ?
Il s’appelle Toi. Je lui parle quand tu n’es pas là. Il écoute mieux, mais il ne gagne jamais.
> Il a l’air en forme. + | Il se tient droit, lui. Prends exemple.
> C’est un peu inquiétant. | Tu trouves ? Attends de voir où je plante les épingles.
`
textes7.basile=`
* [neuf] Doucement… Là. Tu ne bouges pas comme un prédateur. C’est bon signe.
* [gagne] Le bleu a chanté juste avant ta victoire. Il parie, je crois.
* [perdu] Un oiseau tombe quarante fois avant de voler. Tu en es à combien ?
* [longtemps] Tu avais migré ? On se demandait. Enfin, surtout la mésange.
* [matin] Tu tombes bien : c’est l’heure du concert. Première partie, les râleurs.
* [soir] On rentre les ailes. Parle bas, le jaune compte ses moutons.
* [nuit] La nuit, c’est la chouette qui tient la boutique. Moi, j’obéis.
* [porte:hibou] Minerve ! Elle a pris du plumage. Tu la laisses gagner aux échecs, j’espère.
* [porte:dragonnet] Braisou va bien ? Il a roussi quoi, cette semaine ?
* [porte:chien] Un chien ! Bonjour, le chien. Les oiseaux, on reste polis.
* [porte:chat] Tu… viens avec un chat. Chez moi. Très bien. Respirons.
* [n2] {nom} ! Tends la main. Il veut se poser. C’est un honneur, ne tousse pas.
* [n3] Je t’ai gardé la chaise sans fiente. C’est de l’amitié, ça.
~ odile Odile demande si l’on peut broder avec du duvet. J’ai dit : demande au canard.
~ goulven Goulven prétend que ses mouettes sont mieux élevées. Des mouettes !
~ garde2.courage Eudes dit que tu lui as parlé du courage. Il est venu caresser un moineau. Il tremblait. Le moineau aussi.
= L’œuf bleu
? C’est quoi, cet œuf ?
Je l’ai trouvé dans la barbe de la statue. Bleu, tiède, et personne pour le réclamer.
> C’est un œuf de quoi ? #science | J’ai huit livres. Ils disent huit choses. J’attends l’avis de l’œuf.
> Il a besoin de chaleur. #tendre + | Je le porte sous mon bonnet le matin. Ne le dis pas, on me croit déjà bizarre.
! Il couve un œuf bleu trouvé dans la barbe de la statue.
? L’œuf a bougé ?
@tendre Il a bougé quand j’ai dit ton nom. Ou quand j’ai éternué. Je préfère ton nom.
Il roule vers la lumière. Et il déteste la flûte de Florimond. Donc il a du goût.
> Parle-lui. + | Je lui raconte tes duels. J’enlève les morceaux tristes.
> Et si c’était une pierre ? | Alors c’est la pierre la mieux aimée de la côte.
? Du neuf, sous le coussin ?
Une fêlure. Fine comme un cheveu. Je n’ai pas dormi. La Générale non plus, elle fait semblant de s’en moquer.
> Je viendrai le voir naître. #parrain + | Alors tu seras de la famille. Il faudra apprendre à cracher des graines.
> Ne le touche surtout pas. + | Je me suis attaché les mains avec une écharpe. C’est pour ça que je mange si mal.
? [n2] Il est né ?
@parrain Il est né ! Il est laid ! Il est gris, fripé, furieux ! Il s’appelle {nom}, comme toi. Pardon. Bravo.
Il est né ce matin. Minuscule. Il a regardé le monde, et il a crié : non.
> Il deviendra bleu ? + | Ils deviennent tous la couleur qu’on leur promet. J’ai promis le ciel.
> Et ses parents ? | La Générale l’a mis sous son aile. Sans un mot. J’ai dû sortir un moment.
! L’œuf a éclos. La Générale a adopté le petit.
? Comment va le petit ?
Il a sauté du lit. Tout droit. Il a volé… vers le bas. On est très fiers.
> Quarante fois, tu disais ? + | Tu te souviens ! Trente-neuf, alors. Il a le temps.
> Mets des coussins. | J’ai mis Eudes. Il passait, il dormait, c’était parfait.
= La Générale
? Pourquoi « la Générale » ?
C’est une poule. Elle est entrée un jeudi. Depuis, je dors dans un hamac.
> Tu as peur d’une poule ? #moqueur + | Je n’ai pas peur. Je la respecte. De loin. Du plafond.
> Mets-la dehors. | On voit que tu n’as jamais croisé son regard.
! Il a peur des poules. La sienne a pris son lit.
? La Générale est toujours là ?
@moqueur Tu as ri. Elle l’a su. Elle m’a pondu dans la chaussure. La gauche. En signe.
Elle a pris l’oreiller. Je crois qu’elle négocie la couverture.
> Négocie aussi. + | J’ai offert du maïs. Elle a offert le silence. C’est un début.
> Donne-lui un titre. | Elle en a un. Elle attend une statue.
? Un traité de paix ?
Hier, elle m’a laissé m’asseoir au bord du lit. Un quart d’heure. Je sentais mon cœur comme un colibri.
> Elle t’aime bien. + | Tu crois ? Elle a caqueté doucement. Comme une porte bien huilée.
> Attention à tes chaussures. | Je vis en chaussettes. J’ai compris la leçon.
? [n3] Tu as eu peur des poules petit ?
Mon père en avait cent. J’étais le plus petit. Elles couraient, je tombais. J’ai voulu des oiseaux qui s’en vont vers le haut.
> Et celle-là est restée. + | … Oui. Elle est restée. C’est peut-être la même, d’ailleurs, qui vient s’excuser.
> Cent poules ! | Et un coq. On ne parle pas du coq.
= Siffler
? Tu siffles avec eux ?
Moi ? Bien sûr. Tout le temps. Seulement… pas là. Il y a du vent.
> Vas-y, siffle. | Fff… fffff… Tu vois ? Le vent.
> Tu ne sais pas siffler ? #siffle + | Un oiseleur ! Qui ne siffle pas ! Parle moins fort, ils pourraient t’entendre.
! Il ne sait pas siffler, et ses oiseaux l’ignorent.
? On s’entraîne à siffler ?
Mouille tes lèvres. Fais un petit rond. Pense à quelque chose de pointu. Fff…
> Un peu plus rond. + | Fffuuu… Ça a fait « u » ! Tu as entendu le « u » ?
> Avec les doigts ? | J’ai essayé. J’ai mordu.
? Et ce sifflet ?
Hier, dans le hamac, un son est sorti. Tout petit. Le bleu a tourné la tête. Puis il a eu pitié.
> C’est gagné ! + | Trente-quatre ans que j’attends que l’un d’eux me réponde.
> Recommence devant moi. | Fff… Le public m’intimide.
? [n2] Siffle, pour voir.
… ♪ … Oh. Oh ! C’était moi ? C’était MOI ?
> C’était toi. #temoin + | Il a répondu ! Le bleu a répondu ! Il a dit… je crois qu’il a dit : « enfin ».
> Tu as fait peur au pigeon. + | Tant mieux ! C’est Gustave, il a besoin d’humilité.
! Il a enfin sifflé. Une note. Le bleu a répondu.
= Les cages
? Pourquoi les cages sont ouvertes ?
Une cage, c’est une chambre. On ne ferme pas une chambre. On frappe.
> Ils reviennent toujours ? + | Presque. Le « presque » a des ailes. Je lui souhaite du beau temps.
> Tu perds de l’argent. #compteur | Je vends des amis. Les amis, ça ne se livre pas, ça suit.
! Il ne ferme jamais une cage.
? Quelqu’un n’est pas rentré ?
Le grand bleu. Celui d’avant. Il est parti un matin de mars, il y a neuf ans. Je laisse la fenêtre.
> Il reviendra. #espoir + | On me dit de fermer. À cause des courants d’air. Je mets un gilet.
> Neuf ans, Basile… | Je sais compter. Je sais aussi ne pas compter.
? [n3] La fenêtre est encore ouverte ?
@espoir Tu avais dit qu’il reviendrait. Regarde le petit gris. Regarde sous l’aile. Une plume. Bleue.
J’ai bien réfléchi. L’œuf était bleu. Les œufs ne tombent pas du ciel… sauf quand on les y pose.
> Il est revenu, alors. + | Il est passé. Il m’a laissé quelqu’un. Les oiseaux n’écrivent pas de lettres.
> Ferme la fenêtre, maintenant. | Oui. … À moitié.
= Ton compagnon
? [compagnon] Tu trouves {compagnon} comment ?
En forme. Un peu trop de confidences, peut-être. Tu lui dis tout ?
> Tout. #confident + | Bien. Eux, ils ne répètent qu’en rêvant.
> C’est juste un animal. | Il t’a entendu. Regarde ses oreilles. Présente des excuses.
? [seul] Je devrais prendre un compagnon ?
On ne prend pas. On se fait choisir. Viens t’asseoir. Ne regarde personne. C’est comme un bal.
> Je m’assieds. + | Voilà. Le renard t’a vu. Il fait semblant que non. C’est très bien parti.
> Et si personne ne vient ? | Alors c’est moi. J’ai l’habitude d’être choisi en dernier.
? Ils savent, quand je me bats ?
Ils se taisent. Tous. D’un coup. C’est comme ça que je sais que ton duel commence.
> Et quand ça finit ? + | Le premier qui chante a gagné. En général, il a raison sur toi.
> Tu paries avec eux ? | Des graines. Je suis ruiné en tournesol.
= Chez lui [chez]
? Un arbre dans le salon ?
L’arbre était là. J’ai construit autour. On ne demande pas à quelqu’un de se pousser quand on arrive.
> Il perd ses feuilles ? + | En octobre. On balaie jusqu’à Noël. Les mésanges adorent.
> Et la pluie, là-haut ? | Il y a un trou. Tout petit. C’est la porte des martinets.
? Je peux m’asseoir où ?
Pas là, c’est à la mésange. Là, c’est au jaune. Là… c’est la Générale. Reste debout, c’est plus sûr.
> Je reste debout. + | Regarde : la chouette t’a cligné de l’œil. Un seul. C’est énorme.
> Et toi, tu t’assieds où ? | Sur l’échelle. Troisième barreau. Bail à vie.
? Tu dors bien, dans ce hamac ?
Comme dans une aile. Ça balance, ça respire, on m’a déjà recouvert de paille, une nuit. Quelqu’un s’inquiétait.
> Tu as une belle famille. + | … Deux cent onze. Deux cent douze, avec toi, si tu veux bien.
> Deux cent onze ?! | Je compte les araignées. Par politesse.
`
textes7.garde1=`
* [neuf] Halte. Nom ? Motif ? … C’est bon. Je dois demander. J’aime demander.
* [gagne] Victoire homologuée. Tu as frappé juste une fois sur deux. C’est au-dessus de la moyenne.
* [perdu] Défaite. J’ai compté : tu t’es relevé une fois de plus que tu n’es tombé. Ça compte double.
* [longtemps] Absence non justifiée. J’ai rayé des bâtons. Ne recommence pas.
* [matin] Relève à six heures. Rosée : modérée. Pigeons : quatorze.
* [soir] Lanternes : vingt-deux allumées sur vingt-trois. Je sais laquelle. Elle le sait aussi.
* [nuit] Qui va là ? Ah. Tu brilles de loin, tu sais.
* [porte:or] L’or se voit à trois cents pas. Trois cent douze, par temps clair.
* [cheval] Au pas, dans l’enceinte. Il est beau. Au pas quand même.
* [v10] {victoires} victoires. Je tiens le compte à part, dans la couverture.
* [n2] Repos, {nom}. Avec toi, je pose le talon.
* [n3] Tu arrives toujours trois minutes après que j’y pense.
~ garde2 Eudes m’a dit du bien de toi. En dormant. C’est là qu’il est le plus fiable.
~ basile Basile a compté deux cent douze pensionnaires. Il compte les araignées. C’est irrégulier.
~ odile Odile a recousu mon tabard. Vingt-deux points au pouce. J’ai failli lui serrer la main.
= Le compte
? Tu comptes quoi ?
Les pavés. Mille deux cent six, de la marche au beffroi. Il y en a un qui bouge. Je le surveille.
> Tu comptes tout ? #compte + | Tout ce qui tient tranquille. Eudes, par exemple. Un.
> Ça sert à quoi ? #doute | À savoir s’il en manque. On ne remarque jamais ce qui manque. Moi, si.
! Elle compte tout, à commencer par les pavés : 1 206.
? Toujours 1 206 ?
@doute Tu demandais à quoi ça sert. Ce matin : mille deux cent sept. Quelqu’un a ajouté un pavé.
Mille deux cent sept. Un pavé de plus. Impossible. J’ai recompté à genoux.
> C’est une farce d’Eudes. + | … Il a peint une brique. Il a fait les ombres. C’est très bien fait. Je suis furieuse.
> Tu t’es trompée. | Pardon ? Répète ça lentement, que je compte les mots.
? Et combien de pas jusqu’ici ?
De chez moi : trois cent dix. Trois cent quatorze quand il pleut. Trois cents, si j’ai rêvé.
> Et avec moi ? + | On n’a pas mesuré. On peut. Un jour. Si tu marches droit.
> Trois cents, c’était quand ? #reve | Mardi. J’ai rêvé que tout tombait juste.
? Tu as compté les étoiles ?
Quatre mille cent douze. Ysée en trouve quatre mille cent quinze. On ne se parle plus, sauf pour en parler.
> Il y a peut-être des nuages. | Elle a dit ça aussi. Vous vous êtes concertés.
> Comptez-les ensemble. #ensemble + | Ensemble. À deux colonnes. … C’est une bonne méthode. Je déteste ne pas y avoir pensé.
! Elle et Ysée ne sont pas d’accord sur trois étoiles.
? Et ces trois étoiles ?
@ensemble On a compté à deux, sur le toit. Elle clignait des yeux, je tenais le registre. Les trois étoiles… c’étaient des lucioles.
Ysée maintient. Je maintiens. On maintient très bien toutes les deux.
> Tu as une amie, on dirait. + | Une. J’ai vérifié.
> Match nul ? | Je ne connais pas ce résultat.
= Eudes
? Ton collègue dort debout ?
Il « ferme les yeux pour mieux entendre ». Il ronfle pour brouiller l’ennemi.
> Dénonce-le. | On ne dénonce pas un Eudes. On le redresse, toutes les heures, de deux centimètres.
> C’est un bon garde ? #juste + | Le meilleur. Ne lui dis jamais. Il s’arrêterait pour savourer.
! Elle trouve qu’Eudes est le meilleur garde. Elle ne le lui dira pas.
? Vous partagez la maison ?
Une ligne de craie au milieu. Son côté, mon côté. La craie est réglementaire. Je la retrace le dimanche.
> Et s’il dépasse ? + | Il dépasse. D’une chaussette par semaine. Je la lui rends pliée.
> C’est triste, une ligne. | C’est rassurant. On sait exactement où l’autre commence.
? La craie tient toujours ?
Il a dessiné une porte dessus. Une petite porte, avec une poignée. Il a écrit « toc toc ».
> Tu as répondu ? #reponse + | J’ai écrit : « Entrez. » En majuscules. Je ne sais pas ce qui m’a pris.
> Efface-la. | J’ai pris le chiffon. J’ai compté jusqu’à dix. J’ai reposé le chiffon.
? [n2] Et derrière la petite porte ?
@reponse Il a frappé. Pour de vrai, sur la craie. J’ai dit « entrez ». On a dîné au milieu, un pied chacun de l’autre côté.
Maintenant il s’essuie les pieds avant de passer. Sur son côté. Le mien reste propre.
> Vous êtes une famille. + | De deux. Trois, le dimanche, s’il invite une brioche.
> Et la ligne ? | Je la retrace. En pointillé.
= Le règlement
? Il y a un règlement ?
Quarante articles. Je les ai écrits. Article premier : on ne touche pas aux coupes. Article deux : on ne souffle pas dessus.
> Et l’article quarante ? #quarante + | « En cas de doute, être gentil. » Je l’ai ajouté tard. Il pleuvait.
> C’est beaucoup. | Eudes en connaît un. Il croit que c’est l’article brioche.
? J’ai enfreint un article ?
Trois. Courir sur la place, sauter la barrière, et sourire à un garde en service.
> C’est interdit de sourire ? + | Non. Ce n’est pas interdit. C’est… noté.
> Je plaide coupable. | Peine : revenir demain. Même heure.
? Tu ajouterais quel article ?
@quarante J’en ai rayé un. Le onze : « ne pas s’attacher ». Il faisait double emploi avec rien.
Le quarante et un : « Raccompagner ceux qui se perdent. » Il a l’air simple. Il ne l’est pas.
> Je signe. + | Ici. Là. Et ici. En trois exemplaires. L’un est pour moi.
> Tu te perds, toi ? #perdue | … Question irrecevable. Repose-la quand la nuit sera tombée.
? Le règlement a bougé ?
Eudes a proposé l’article quarante-deux : « La sieste est un poste avancé. » Adopté à l’unanimité moins moi.
> Tu as voté contre ? | J’ai voté en dormant. C’est une faille.
> C’est un bon article. + | Il est mal écrit. Il est bon. Les deux arrivent.
= Les coupes du Tournoi
? Je peux voir les coupes ?
De loin. Sept mètres. Elles sont vingt-huit. Je les astique le lundi, dans l’ordre des défaites.
> Des défaites ? + | Sous chaque coupe, il y a le nom de l’autre. Personne ne lit dessous. Moi, je lis.
> La plus belle ? | La plus cabossée. Celle d’Anselme. Il a bu dedans pendant trois ans.
! Sous chaque coupe, il y a le nom de celui qui a perdu. Elle les connaît tous.
? Tu lis encore les noms du dessous ?
Tous les lundis. À voix haute. Ça prend quatre minutes. Il faut bien que quelqu’un les prononce.
> Lis-les avec moi. #noms + | … Lundi. Huit heures. Apporte un chiffon doux.
> Et si le mien y est ? | Alors je le dirai bien. Je m’exercerai.
? [v5] Une coupe avec mon nom ?
@noms Il y a une place, sur l’étagère du haut. Je l’ai mesurée. Elle fait exactement ta taille de coupe.
Tu la gagneras dessus ou dessous. Dans les deux cas, elle brillera.
> Dessus, promis. + | Noté. Je ne vérifie pas les promesses. Je les compte.
> Dessous, ça me va. + | C’est la réponse la plus courageuse qu’on m’ait faite. J’en ai reçu neuf.
= Une petite fille qui comptait [n3 soir]
? Pourquoi compter, au fond ?
J’avais six ans. La foire. J’ai lâché une main. Il y avait mille personnes et pas la bonne.
> Tu as eu peur. + | J’ai compté mes pas pour ne pas pleurer. Quatre cent huit. Au quatre cent huitième, il y avait ma mère.
> Et alors ? | Alors j’ai continué. On ne sait jamais au combien le prochain sera.
! Petite, elle s’est perdue à la foire. Compter ses pas l’a ramenée.
? Tu comptes encore pour rentrer ?
Moins. Ces temps-ci, j’arrive devant la porte, et je me rends compte que je n’ai rien compté.
> C’est grave ? | C’est vertigineux. C’est agréable. Je l’ai déclaré nulle part.
> C’est que tu es rentrée. + | … Trois cent dix pas. Et une phrase. Merci, {nom}.
= De l’autre côté de la craie [chez]
? C’est ton côté ?
Celui de gauche. Tout est à sa place. Même la poussière a un horaire.
> Impressionnant. + | Les bottes sont à deux doigts du mur. Pas trois. Trois, c’est le désordre.
> Et si je décale une botte ? | Tu ne ferais pas ça. … Remets-la. Merci. Je respire.
? Ces bâtons au mur, c’est quoi ?
Un par jour sans incident. Je ne compte pas les pavés, là. Je compte les jours où tout le monde est rentré.
> Il y en a beaucoup. + | Oui. C’est pour ça que je ne dors pas beaucoup. J’aime en ajouter un.
> Et les jours avec incident ? | Il n’y a pas de bâton. Il y a un petit trou. Ils sont derrière le banc.
? Tu veux bien que je m’assoie ?
Côté bleu : la chaise. Côté rouge : quelque part sous le linge, il y en a une aussi.
> Sur la ligne, alors. + | Ça ne s’est jamais fait. … C’est confortable ?
> Côté rouge. | Bonne chance. Emporte une corde.
`
textes7.garde2=`
* [neuf] Mmh ? Je dormais p… je veillais. Bonjour. On se connaît ? On va se connaître.
* [gagne] Tu as gagné ? J’ai tout entendu. Les yeux fermés, on entend mieux qui se relève.
* [perdu] Perdu, hein. Assieds-toi. Perdre, c’est comme dormir : on a le droit de recommencer.
* [longtemps] Tiens ! J’ai gardé ta part. Puis je l’ai mangée. Puis j’en ai gardé une autre.
* [matin] Chut. Le matin n’est pas encore sûr de lui.
* [jour] Rien à signaler. Une brioche est passée. Vite. J’ai pas pu la suivre.
* [soir] C’est l’heure où ça sent la soupe dans toute la rue. Mon heure préférée.
* [nuit] Ah, c’est toi. J’ai reconnu ton pas : talon, talon, clic.
* [porte:noir] Tout en noir… J’ai failli te saluer comme on salue le lit.
* [cheval] Il dort debout, lui aussi. On se comprend.
* [n2] {nom} ! Pose-toi. J’ai chauffé la marche.
* [n3] Si je m’endors, continue de parler. J’aime bien le bruit que ça fait, toi.
~ garde1 Hermine t’a compté dans les bons. Il n’y a pas beaucoup de bâtons, dans cette colonne.
~ garde1.reponse Elle a écrit « ENTREZ ». Sur ma porte en craie. J’ai relu le mot six fois. J’ai bien dormi.
~ perrine Perrine m’a dit que tu portais vite les brioches. Trop vite, si tu veux mon avis.
~ basile Basile m’a mis un oiseau sur le casque. Il est resté deux heures. Moi aussi.
= La brioche
? Tu as faim ?
Je n’ai pas faim. J’ai un vide, en forme de brioche. C’est différent. C’est plus précis.
> Va chez Perrine. | J’y suis allé. Elle m’a dit : « Encore ? » C’était de l’amitié.
> On partage ? #partage + | On… partage. Tu es quelqu’un de grave, toi. Je veux dire : d’important.
! Il pense à la brioche environ une fois par minute.
? Et cette brioche ?
@partage La moitié que tu m’as laissée, je l’ai gardée. Pour l’odeur. Elle est dans mon casque.
J’ai mangé celle du héraut. Il l’avait posée. Il criait. Les deux mains prises. La nature décide.
> Rembourse-le. + | J’ai mis une brioche à la place. J’ai mangé celle-là aussi. Je tourne en rond, mais c’est moelleux.
> Bien joué. | Ne m’encourage pas. J’ai peu de garde-fous. J’en suis un, d’ailleurs.
? Tu ferais une bonne brioche, toi ?
J’ai une recette. Quarante œufs, du beurre, du silence. Il faut trois siestes entre les levées.
> Montre-moi un jour. #atelier + | Le dimanche, quand Hermine compte la vaisselle. On fera du bruit pour couvrir.
> C’est surtout la sieste, ta recette. | La pâte se repose. Le boulanger aussi. C’est écrit nulle part, mais c’est vrai.
? [n2] Alors, la recette ?
@atelier Je l’ai faite. Sans toi, pour m’entraîner. Elle a débordé du four. Hermine l’a mesurée : un mètre deux.
Perrine a goûté. Elle n’a rien dit. Elle a mis son tablier autour de mes épaules. J’ai mal dormi de joie.
> Ouvre une échoppe ! + | Et qui garderait la porte ? … Une échoppe avec une porte. Il faut que j’y pense. Couché.
> Un mètre deux ! | On en mange encore. On dort dessus, aussi.
! Il rêve d’ouvrir une échoppe de brioches. Avec une porte à garder.
= Hermine
? Hermine est sévère avec toi ?
Hermine ? C’est la seule qui me redresse sans me réveiller. Tu sais comme c’est rare ?
> Tu le fais exprès ? #expres + | De pencher ? … Un peu. Vers la gauche. Elle est à gauche.
> Elle compte tes siestes. | Je sais. Je fais des chiffres ronds, pour lui faire plaisir.
! Il penche exprès, pour qu’Hermine le redresse.
? Tu lui joues encore des tours ?
J’ai peint un pavé de plus. Elle a compté mille deux cent sept. Elle a eu un petit sourire de fureur. J’ai cru voir le printemps.
> Tu devrais l’inviter à danser. | À compter, plutôt. Trois temps. Elle ne pourra pas refuser.
> Tu l’aimes bien. + | Comme on aime un mur quand il y a du vent. Exactement comme ça.
? La porte à la craie, c’est toi ?
C’est moi. Une ligne, c’est long. J’ai pensé qu’une porte, ça l’aérerait.
> Elle va la garder. #garde + | Tu crois ? J’ai pas mis de serrure. Exprès.
> Et si elle l’efface ? | J’en ai dessiné une autre. Plus petite. Au plafond.
? [n3] Tu lui diras, un jour ?
Lui dire quoi ? Que je ne dors jamais avant d’avoir entendu sa botte gauche toucher le sol ? Elle sait. Elle fait exprès de la poser fort.
> C’est beau, chez vous. + | C’est coupé en deux, et c’est entier. Je ne sais pas expliquer mieux. J’ai sommeil.
> La gauche seulement ? | La droite, elle la pose doucement. Au cas où je dormirais.
= La ronde [soir]
? Tu veilles, cette nuit ?
Toute la nuit. Les gens croient que je dors le jour par paresse. Chut. Laisse-leur ça.
> Tu dors le jour parce que… #secret + | Parce que la nuit, je marche. Quelqu’un doit bien vérifier que tout le monde dort.
> Tu as peur du noir ? | Le noir a peur de moi. Il me trouve trop calme.
! Il dort le jour parce qu’il veille la nuit, et ne s’en vante pas.
? Tu passes par où ?
Le fournil : Aubry ronfle en sol. La potière : trois chouettes, un tour qui grince. Le port. Et la fenêtre de Clarisse, au cas où la petite tousse.
> Tu connais chaque bruit ? + | Chaque. S’il en manque un, je m’arrête. S’il y en a un de trop, je cours. Oui. Je cours.
> Tu cours, toi ? | Une fois. Il y avait de la fumée chez Jehanne. J’ai couru. C’était affreux. Ils vont bien.
? Rien d’anormal, cette nuit ?
@secret Une lanterne éteinte. Je l’ai rallumée. Hermine dira « vingt-trois sur vingt-trois » demain, et elle sera contente sans savoir pourquoi.
Un hérisson. Je l’ai raccompagné. Il marchait mal. On a mis une heure.
> Tu es un héros, Eudes. + | Non. Je suis réveillé. C’est moins joli, mais ça sert plus souvent.
> Je viens avec toi. #ronde + | Alors on marche sans parler. C’est la règle. … La lune est bien, hein ?
? On fait la ronde ensemble ?
@ronde Tu marches bien. Tu ne remplis pas le silence. Tiens, prends la lanterne, elle réchauffe la main.
Écoute. Là. Tu n’entends rien ? C’est ça que je garde. Ce rien-là.
> Il est précieux. + | Mille deux cent six pavés, et rien qui dépasse. Bonne nuit, la ville.
> J’entends un ronflement. | C’est Thibaud. Il est à deux rues. Il a du coffre.
= Le courage
? Cette médaille, c’est pour quoi ?
Pour rien. J’étais assis. Un taureau a voulu passer. J’étais trop fatigué pour me lever. Il a renoncé.
> C’est du courage. #courage + | C’est de la flemme. De près, ça se ressemble beaucoup.
> Tu as eu de la chance. | Le taureau aussi. J’allais m’appuyer dessus.
! Il a arrêté un taureau en restant assis.
? Tu as déjà eu peur ?
Tous les soirs, un peu. Quand j’ouvre le volet pour partir. Je me dis : et si c’est cette nuit-là ?
> Et tu y vas. #yva + | Ben oui. Si j’attends de ne plus avoir peur, il fera jour.
> Reste au lit. | C’est ce que dit le lit. Il a de bons arguments. On en parle tous les soirs.
? Le courage, ça s’apprend ?
@yva Tu m’as dit « et tu y vas ». J’y repense, en y allant. C’est plus court, le trajet, avec une phrase.
Milo m’a demandé ça. J’ai dit : c’est comme se lever le matin, mais en pire. Il a compris.
> Bien répondu. + | Il m’a offert une bille. Je la garde dans le gantelet. C’est elle, ma vraie médaille.
> Il va t’imiter. | Il s’est assis devant une chèvre. Elle a renoncé.
? [v3] Toi, tu te battrais ?
En arène ? Avec des gens qui regardent ? J’ai ma fierté. Je me battrais mal, très lentement, et on me lancerait des coussins. … Des coussins ?
> Je t’inscris. | Non. Attends. Des coussins de quelle taille ?
> Tu te bats déjà, la nuit. + | … Personne ne me l’avait dit comme ça. Je vais m’asseoir. Debout.
= Les rêves
? Tu rêves de quoi ?
D’un lit. Je suis couché dedans, et je rêve que je dors. C’est très reposant, deux étages.
> Et au réveil ? + | Je suis debout, avec une hallebarde. Il y a toujours une petite déception.
> C’est un peu vide. | Il y a une couverture. Tu ne l’as pas vue ? Regarde mieux.
? Un rêve, cette nuit ?
J’ai rêvé que tout le monde gardait la ville, et que moi, on me gardait. Il y avait toi. Tu tenais mal la hallebarde.
> Je m’entraînerai. #hallebarde + | Le poids à gauche, la tête à droite. Le reste, c’est de l’attente.
> C’est toi qui rêves mal. | C’est possible. Je suis autodidacte.
? Tu crois aux présages ?
@hallebarde J’ai rêvé que tu la tenais bien, cette fois. Je l’ai dit à Hermine. Elle l’a noté.
Quand la brioche tombe côté beurre, il y aura une surprise. Quand elle tombe côté croûte, je la mange pareil.
> Et si elle ne tombe pas ? + | Alors c’est une bonne journée. On en a eu trois, ce mois-ci.
> Ça ne prédit rien. | Ça prédit que je vais manger. C’est arrivé à chaque fois.
= Côté rouge [chez]
? C’est… ton côté ?
Celui où il y a de la vie. Attention à la chaussette. Pas celle-là. Celle-là, oui. Elle a un nom.
> Comment elle s’appelle ? + | Gauche. L’autre s’appelle Gauche aussi. Il n’y a jamais eu de droite.
> Tu ranges, parfois ? | Le jour des inspections. J’empile. Hermine appelle ça « le rempart ».
? Une fougère dans ton casque ?
Elle a poussé pendant un congé. J’ai pris l’autre casque. On ne réveille pas quelqu’un qui pousse.
> Tu lui parles ? + | Je lui raconte la ronde. Elle fait des feuilles aux bons moments.
> Et ton casque ? | Il protège toujours une tête. Regarde : elle est très bien, là-dessous.
? [nuit] Tu ne sors pas, ce soir ?
Dans une minute. J’attends que sa respiration soit régulière. Hermine fait semblant de dormir pour que je parte tranquille.
> Bonne ronde, Eudes. + | Bonne nuit, {nom}. S’il y a un bruit, c’est moi. S’il n’y en a pas, c’est moi aussi.
> Mets un foulard. | J’ai une couverture entière en bandoulière. Tu me prends pour un débutant ?
`
//@@ bavards.js
'use strict'
// Suite des causeries (l'écriture est expliquée dans causeries.js) : le forgeron, la heaumière, la boulangère, le maraîcher, les deux du quai.
Object.assign(conges7,{
 garin:['Hm.','Le fer refroidit.','Assez. J’ai parlé pour la semaine.'],
 isaure:['Va. Et rentre la tête sur les épaules.','Chut. Le petit bassinet s’endort.','Que ton heaume te garde. Et toi, garde-le.'],
 perrine:['Oh, la fournée ! Je file, je file !','Je t’ai rien dit, hein. Enfin, si. Mais non.','Ça brûle ! Pas toi. Le four.'],
 colas:['Mes poireaux s’ennuient.','Allez, file, et mange du vert.','Je te laisse, la courge me fait la tête.'],
 goulven:['Ça mord. Peut-être.','Hmpf. La mer attend.','Silence, maintenant. Les poissons écoutent.'],
 rozenn:['Le poisson, lui, n’attend pas !','File, tu me fais de l’ombre sur les maquereaux.','Allez ! Et marche droit, ça glisse.']})
Object.assign(cadeaux7,{
 garin:['Un clou forgé','Hm. C’est le premier de la journée. Le premier est toujours le meilleur. Tiens.'],
 isaure:['Une petite couverture de heaume','Elle est brodée à ton nom. Pour les nuits où tu poses la tête sans la poser vraiment.'],
 perrine:['Un tampon à brioche','C’était celui de mon tout premier étal. Il fait un soleil un peu tordu. Comme nous !'],
 colas:['Une graine sans étiquette','Je ne sais plus ce que c’est. C’est la plus belle. Plante-la où tu veux qu’il se passe quelque chose.'],
 goulven:['Un bouchon rouge','Il a flotté trente ans. Il n’a jamais coulé. Ça se transmet, ces choses-là.'],
 rozenn:['Une écaille porte-bonheur','Celle du plus gros. Garde-la dans ta botte. Ça ne sent presque pas.']})
textes7.garin=`
* [neuf] Hm. … Tu tiens ton épée comme une cuillère. C’est réparable.
* [gagne] Hm. Gagné. J’ai entendu le bruit d’ici. Bon bruit.
* [perdu] Perdu. Montre la lame. … La lame n’a rien. Donc c’est toi. Ça se redresse aussi.
* [serie] Trois de suite. Je vais finir par sourire. Recule, c’est impressionnant.
* [longtemps] Tiens. J’ai refait la poignée deux fois. Pas pour toi. Pour la poignée.
* [soir] Le feu baisse. C’est l’heure où je parle. Trois mots. Choisis bien.
* [cheval] Quatre fers. Celui de derrière chante faux. Je l’entends d’ici.
* [compagnon] {compagnon} a soufflé sur ma forge. Utile.
* [rendu] Service rendu. Hm. C’est noté. Là. *Il se tapote le front.*
* [n2] {nom}. Assieds-toi. Pas là. C’est rouge.
* [n3] Hm. *Il pousse vers toi un tabouret qu’il a manifestement fabriqué exprès.*
~ jehanne Ma sœur dit que je t’ai adressé la parole. J’ai nié.
~ milo Milo s’est nommé chevalier. J’ai signé. Il avait un document.
~ odile Odile m’a commandé des aiguilles. Des aiguilles ! J’ai cassé trois marteaux de honte.
= Sous la garde
? Il y a quelque chose de gravé, là ?
Non. … Une rayure.
> Une rayure qui rime ? #malin + | Hm. Tu n’as rien vu. Tu as très bien vu. Mais tu n’as rien vu.
> Tu devrais polir. #lisse | Hm. *Il a l’air sincèrement blessé par le mot « polir ».*
! Il grave des poèmes minuscules sous les gardes des épées.
? Et ta rayure ?
@malin « Fer du matin, main de demain. » C’est tout. C’est court. Le fer est petit.
J’en fais une par lame. Personne ne démonte la garde. C’est bien, comme ça.
> Pourquoi les cacher ? + | Parce que celui qui se bat a autre chose à lire.
> Tu les montres à Florimond ? | Hm. Non. Il mettrait une plume dessus.
? Tu en as une nouvelle ?
« J’ai chauffé la nuit pour la plier au jour. Elle a gardé la forme de tes mains. » … C’était pour une pelle.
> Une belle pelle. #pelle + | La plus belle pelle. Colas ne le sait pas. Il plante des poireaux avec un poème.
> Tu vaux mieux qu’une pelle. | Personne ne vaut mieux qu’une pelle. Essaie de creuser avec un sonnet.
! La pelle de Colas porte un poème. Colas l’ignore.
? Et la mienne, d’épée ?
Hm. Démonte la garde. Pas ici. Pas devant moi.
> Je regarderai ce soir. #regarde + | … Il fera sombre. Prends une bougie. Une bonne.
> Tu me la récites ? | Non. Le fer parle mieux. Moi, je tape.
? [n3] J’ai lu ma garde.
Ah.
> C’était très beau. + | Hm. *Il tape sur une enclume où il n’y a rien.*
> Il manque un accent. | … Tu as raison. Je refais l’épée.
= Deux feux
? Tu vis avec ta sœur ?
Elle a son four. J’ai ma forge. Au milieu, il y a la soupe. Et un petit avec une casserole sur la tête.
> Vous vous disputez ? #dispute | Elle dit que mon feu est trop fort. Je dis que le sien est trop lent. On a raison tous les deux.
> Ça doit être doux. #doux + | C’est chaud. Doux, je ne sais pas. Chaud, c’est sûr.
! Garin et Jehanne sont frère et sœur : le fer et l’argile.
? Et Milo ?
Il veut devenir chevalier. Je lui ai fait une épée en bois. C’est ma plus belle lame.
> Pourquoi en bois ? + | Parce que j’ai le temps. Le fer viendra. Rien ne presse. Rien.
> Il me défiera un jour ? #defi | Il te défie déjà. Tous les matins. Il gagne beaucoup, paraît-il.
? Jehanne casse encore ses pots ?
@doux Hier, trois. J’avais dit « pas mal ». Je ne dirai plus jamais « pas mal ».
Une fois, j’ai dit « pas mal ». Le bol est mort sur le coup.
> Dis « beau ». + | J’ai essayé dans la réserve. Le mot est sorti. Il a fait de la fumée.
> Ne dis rien. | C’est ma spécialité. Elle l’a mal pris aussi.
? Tu as dit « beau » à Jehanne ?
Hm. Oui.
> Et alors ? + | Elle a posé le vase. Elle ne l’a pas cassé. On l’a mis au milieu de la table. On mange autour. C’est très gênant. On ne le bougera pas.
> Il était vraiment beau ? | Il penchait. Elle aussi, quand elle rit. Alors oui.
= Le bruit juste
? Comment tu sais qu’une lame est bonne ?
Elle sonne. Une mauvaise lame dit « clac ». Une bonne pose une question.
> Quelle question ? #question + | « Tu es sûr ? » C’est la bonne question, avant de frapper.
> Et la mienne ? | La tienne demande : « On y va ? » Elle est jeune.
? Refais-moi le bruit.
*Il tape une fois. Toute la place se tait. Un pigeon s’excuse.*
> Encore. + | Non. Une fois. Sinon c’est de la musique.
> J’ai entendu « on y va ». #oreille + | Hm. Tu as l’oreille. C’est rare. Les autres entendent « aïe ».
! Il reconnaît chaque lame de la ville au bruit.
? Tu entends mes duels, d’ici ?
Tous. Je sais quand tu pares. Je sais quand tu te vantes : tu tapes trop haut.
> Je tape trop haut ? + | Un doigt. Descends d’un doigt. Voilà. C’était gratuit.
> Tu pourrais venir voir. | Je vois mieux d’ici. Il y a moins de monde dans mes oreilles.
? [gagne] Tu as entendu la fin ?
Le dernier coup était propre. Je n’ai pas dit « pas mal ». J’ai dit « propre ».
> Merci, Garin. + | Hm. *Il se retourne très vite. Le feu était peut-être trop vif.*
> C’est un compliment ? | C’est le plus gros. Il n’y a rien au-dessus. Range-le.
= Le marteau du père
? Il est vieux, ce marteau.
Il était à mon père. Puis à mon silence. Maintenant il est à moi.
> Ton père parlait peu ? #pere + | Il a dit onze phrases. Je les ai toutes. La plus longue, c’était : « Attention, c’est chaud. »
> Tu devrais le changer. | Hm. *Tu viens de perdre deux points d’amitié. Il t’en rend un, par politesse.*
? C’était quoi, les onze phrases ?
La première : « Tape. » La dernière : « C’est bien. » Entre les deux, neuf fois : « Encore. »
> Il était fier de toi. + | Hm. La dernière, il l’a dite à l’enclume. Mais il me regardait.
> C’est un peu sec. | C’était du fer. Ça ne pleure pas, le fer. Ça rouille un peu, le soir.
! Son père n’a dit que onze phrases. La dernière était : « C’est bien. »
? À qui iras-tu le donner, toi ?
Milo le soulève à deux mains. L’an prochain, à une. Je mesure.
> Tu lui diras quoi ? #dire + | … « Tape. » Il faut bien commencer.
> Il préfère les casseroles. | Une casserole, c’est du métal. On est sur la bonne voie.
= L’eau et le fer
? Tu te brûles souvent ?
Tous les jours. Bertrande passe à dix heures. Elle verse. Je ne dis rien. Elle ne dit rien. C’est notre meilleure conversation.
> Tu l’aimes bien. #bertrande + | *Le marteau rate l’enclume. C’est la première fois depuis neuf ans.*
> Mets des gants. | J’en ai un. L’autre main, c’est pour savoir.
? Bertrande est passée ?
@bertrande À dix heures. Elle a dit : « Il fait chaud. » J’ai répondu : « Oui. » On progresse.
À dix heures. Seize seaux. Elle en porte deux à la fois. Le monde devrait être plus reconnaissant.
> Invite-la à dîner. + | Sur l’enclume ? … Il faudrait une nappe. Odile vend des nappes.
> Porte ses seaux. | J’ai proposé. Elle a porté les seaux, et moi avec.
? Et ce dîner ?
J’ai acheté la nappe. J’ai forgé deux fourchettes. Elles se ressemblent. Je ne sais pas quoi en penser.
> C’est très bon signe. + | Hm. Milo aussi l’a dit. Il a demandé s’il pouvait garder la casserole pour la cérémonie.
> Fais-en une troisième. | Pour Milo. C’est vrai. Il mange avec son épée.
! Il a forgé deux fourchettes qui se ressemblent.
= La table-enclume [chez]
? Vous mangez là-dessus ?
Elle ne boite pas. Jehanne a voulu une vraie table. La vraie table a brûlé. L’enclume, non.
> Et le bruit ? + | Quand on pose un verre, ça sonne l’heure. Milo se lève tout le temps.
> C’est froid. | En hiver, je la chauffe. Doucement. Une fois, la soupe a bouilli toute seule.
? C’est ton écriture, dessous ?
Hm. Tu regardes sous les tables, toi. Bien. Les gens importants regardent sous les tables.
> « Reste. » C’est pour qui ? #reste + | Pour celui qui veut se lever trop tôt. Les bonnes choses refroidissent moins vite qu’on croit.
> Jehanne le sait ? | Elle a mis un vernis dessus. Pour que ça tienne. Elle ne m’a rien dit. J’ai vu le pinceau.
`
textes7.isaure=`
* [neuf] Bonsoir, tête nue. N’aie pas peur, je regarde toujours les fronts d’abord.
* [gagne] Ton heaume rit, aujourd’hui. Écoute. Non ? Moi, si.
* [perdu] Il a pris le coup pour toi. Dis-lui merci. Tout haut. Il entend mal d’une oreille.
* [serie] Trois victoires ! Il va falloir agrandir : la tête enfle d’abord, le métal suit.
* [longtemps] Te voilà. J’avais laissé ta niche ouverte.
* [soir] Parle doucement. J’en ai déjà couché six.
* [nuit] Entre. Eux dorment. Moi, je fais semblant, comme toutes les sentinelles.
* [cheval] Il faudra aussi un chapeau pour lui. Je plaisante. … J’ai pris ses mesures.
* [compagnon] {compagnon} a dormi dans le bassinet. Je n’ai pas eu le cœur de le réveiller.
* [n2] {nom}, tu tombes bien : j’hésite entre un silence et une tisane.
* [n3] Assieds-toi sur la chaise du milieu. C’est celle des histoires. Personne n’y a droit.
~ odile Odile a brodé ton prénom sur une petite couverture. Il manque encore le heaume.
~ garin.regarde Garin dit que tu lis sous les gardes. Moi, j’écris dans les fentes.
~ aubin Aubin a répété sous ma fenêtre. Le grand heaume a tremblé d’admiration.
= Le coucher des heaumes
? Tu les bordes ?
Chaque soir. Un heaume reçoit tous les coups qu’on ne voit pas. Il a bien droit à une couverture.
> C’est tendre. #tendre + | C’est technique. L’humidité, tout ça. … Et c’est tendre.
> Ce sont des casques. #metal | Et toi, tu es de l’eau dans une peau. Personne ne te le reproche.
! Chaque soir, elle borde ses vingt heaumes.
? Ils ont tous un nom ?
@tendre Lui, c’est Bernard. Il a peur de l’orage. Elle, Clémence, elle ronfle quand le vent passe par la visière.
Bien sûr. Mais je ne te les dirai que si tu promets de ne pas te moquer de Bernard.
> Bonjour, Bernard. #bernard + | … Il est très touché. Regarde comme il brille.
> Et le mien ? | Le tien n’a pas de nom : il attend de voir ce que tu feras de lui.
? Comment va Bernard ?
@bernard Il t’a réclamé. Enfin, il a grincé dans la direction de la porte.
Il a eu un orage mardi. Je l’ai mis à côté de Clémence. On n’a plus rien entendu.
> Ils s’aiment ? + | Ils se couvrent mutuellement. Je ne sais pas ce qu’il te faut de plus.
> Ils rouillent ? | Pas chez moi. Chez moi, on vieillit poli.
? J’ai trouvé un nom pour le mien.
Dis-le tout bas. Un nom, ça se verse goutte à goutte.
> Courage. #courage + | C’est un nom lourd. Il le portera bien. Il a les épaules.
> Casserole. #casserole + | … Milo sera jaloux. Et Bernard, soulagé.
> Je garde le secret. | Alors c’est un très bon nom.
= Le heaume fêlé
? Et celui-là, tout seul ?
Celui-là ne se vend pas. Celui-là ne se répare pas. Celui-là a fini son travail.
> Il a sauvé quelqu’un ? #sauve + | Oui. Une seule fois. Une fois suffit.
> Il prend la poussière. | Je le lave le premier. Toujours.
! Un vieux heaume fêlé a sauvé quelqu’un. Elle ne dit pas qui.
? Qui le portait ?
@sauve Une enfant de dix-sept ans qui se croyait immortelle. Elle courait plus vite que les autres. Elle regardait moins bien.
Quelqu’un qui a eu beaucoup de chance, et une bonne heaumière.
> C’était toi. #elle + | … Je polis des fentes toute la journée, {nom}. J’aurais dû me douter que tu regarderais au travers.
> Et la heaumière ? | Elle m’a appris le métier le lendemain. Elle disait : « Puisque tu y tiens tant, à cette tête. »
? Tu ne te bats plus ?
@elle J’ai la cicatrice sous la cornette. Elle me prédit la pluie. Le reste du temps, elle me rappelle d’être là.
Je me bats contre la rouille. C’est un adversaire patient. J’aime bien les adversaires patients.
> Ça te manque ? + | Le bruit, non. Le moment juste avant le bruit, oui. Quand on n’entend plus que son souffle.
> Tu ferais peur, encore. | Demande au chaudronnier. Non, ne lui demande pas.
! C’est elle, l’enfant sauvée par le heaume fêlé.
? [n3] Tu me montres la fêlure ?
Mets ton doigt là. Doucement. Tu sens ? C’est la largeur d’une vie. La mienne passe tout juste.
> Merci de me l’avoir montrée. + | Je te l’ai montrée pour une seule raison : attache ta mentonnière.
> J’attacherai ma mentonnière. + | Voilà. Tu es la première personne à comprendre du premier coup.
= Regarder par la fente
? On voit mal, là-dedans.
On voit peu. Ce n’est pas pareil. Quand on voit peu, on choisit.
> Que faut-il regarder ? #regard + | Les épaules. Les yeux mentent. Les épaules n’ont pas appris.
> Moi, je vois tout. | C’est ce que disait l’enfant de dix-sept ans.
? J’ai regardé les épaules.
@regard Et alors ? Elles se baissent avant le coup, n’est-ce pas ? Comme quelqu’un qui va dire une vérité.
Tu ne l’as pas fait. Ce n’est pas grave. Tu as l’air de quelqu’un qui le fera.
> Ça marche ! + | Évidemment. J’ai passé vingt ans derrière une fente. On y apprend la politesse et l’anatomie.
> C’est difficile. | Oui. Sinon, tout le monde s’en sortirait, et je vendrais des chapeaux.
? Une autre leçon ?
Respire par le nez. Dans un heaume, la peur fait de la buée.
> Et si j’ai peur quand même ? #peur + | Alors laisse la buée. On est deux à se cacher derrière. Toi et elle.
> Je n’ai jamais peur. | Quel ennui. Et quel mensonge bien poli.
? La buée ne part pas.
@peur Bien. Ça veut dire que tu respires encore. C’était tout le sujet.
Fais un trou plus grand. Ou une peur plus petite. Le trou, c’est quatre pièces.
> Va pour le courage. + | C’est moins cher. Et ça s’use moins vite.
> Va pour le trou. | Homme ou femme de bon sens. Apporte-le demain.
= Les vœux
? Tu as fait des vœux ?
Trois. Le silence, je l’ai rompu en vendant. La pauvreté, elle s’en charge. La patience, je la tiens encore.
> Et la cornette ? #cornette + | Elle me donne de l’élan. Par grand vent, je prends le virage de la fontaine sans bouger les pieds.
> Tu t’ennuies ? | Avec vingt enfants de fer ? Jamais.
! Elle a rompu le vœu de silence le jour de sa première vente.
? La cornette, par grand vent ?
@cornette La semaine dernière, j’ai décollé d’un pouce. Eudes a vu. Il a cru qu’il rêvait. Je n’ai pas démenti.
Je la plie. Une sœur qui s’envole, ça fait des histoires.
> Je veux voir ça ! + | Reviens un jour de tempête. Apporte une corde. Et de la discrétion.
> C’est dangereux. | C’est surtout vexant : on arrive toujours avant ses pieds.
? Tu pries pour moi ?
Avant chaque duel. Une petite prière, très courte : « Qu’il tienne. » Je parle du rivet.
> Et pour moi ? + | Pour toi aussi. Mais pour toi, je dis : « Qu’elle rentre, cette tête. » Têtue ou pas.
> Prie pour l’autre. | Je le fais aussi. J’ai deux genoux.
= La lettre sans adresse [chez]
? À qui est cette lettre ?
À qui viendra la chercher. Elle a dix ans. Elle attend bien, pour son âge.
> Je peux la lire ? #lettre + | La première ligne. « Regarde par la fente avant de regarder par l’épée. » Le reste, c’est pour quand tu auras vieilli d’un duel.
> Tu devrais l’envoyer. | Où ? À l’adresse de quelqu’un de prudent ? Je n’en connais pas.
? [gagne] J’ai vieilli d’un duel.
@lettre Alors, deuxième ligne : « Si tu gagnes, ôte ton heaume tout de suite. L’autre doit voir que tu n’étais qu’une personne. »
Deuxième ligne, alors : « Une victoire pèse le poids d’un heaume. Pose-la avant de dormir. »
> C’est beau. + | C’est surtout ce qu’on aurait dû me dire. On écrit toujours à soi, avec une autre adresse.
> Et la fin ? | La fin dit : « Reviens boire une tisane. » Tu vois, tu fais déjà les choses dans le désordre.
? La tisane, c’est maintenant ?
C’est de la verveine et un peu de limaille. Je plaisante. … Je crois.
> À Bernard ! #bernard2 + | À Bernard. Et à toi. Et à l’enfant de dix-sept ans. Elle aurait bien ri.
> Je passe mon tour. | Sage décision. Tu vieillis vite.
`
textes7.perrine=`
* [neuf] Oh ! Une tête nouvelle ! Tu fais… attends… une demi-brioche de haut en plus que ma sœur. C’est grand !
* [gagne] TU AS GAGNÉ ! J’ai crié si fort que le levain est monté tout seul !
* [perdu] Oh, pauvre petit chou. Pas de honte. Même la pâte, on lui tape dessus, et regarde comme elle finit.
* [serie] Trois de suite ! Je fais une brioche à trois têtes ! Non ? Trop ? Je la fais quand même !
* [longtemps] Mais où étais-tu ? J’ai compté : deux cent douze brioches ! C’est long, deux cent douze brioches !
* [matin] Tu arrives pile pour les chaudes. Fais semblant d’hésiter, j’adore ça.
* [soir] Il me reste trois croûtons et un secret. Tu veux quoi en premier ?
* [cheval] Il a léché la vitrine. Il a bon goût. La vitrine aussi, maintenant.
* [compagnon] {compagnon} a mangé une miette. J’ai pleuré de joie. Je pleure pour rien, ne t’inquiète pas.
* [rendu] Avec le service que tu m’as rendu, je te dois au moins une demi-fournée de gratitude !
* [n2] {nom} ! Ma tête préférée ! Je dis ça à tout le monde, mais toi, je le pense à treize sur douze !
* [n3] Viens derrière le comptoir. Toi, tu as le droit de voir la vraie recette. Enfin, un tiers.
~ nine Nine m’a dit de ne pas te dire ce qu’elle m’a dit de toi. C’était gentil ! Zut.
~ garde2 Eudes a encore acheté une brioche « pour un ami ». L’ami, c’était l’autre main.
~ basile Basile nourrit ses oiseaux avec mes croûtons. Ils ne chantent plus. Ils font la sieste.
= Un secret par jour
? Tu sais garder un secret ?
Oui ! Jusqu’à midi. Après, j’ai faim, et ça sort.
> Raconte ! #bavard + | Colas parle à une courge. Elle s’appelle Marguerite. OH NON. C’était un secret de demain !
> Garde-le, alors. #discret | Tu… tu veux que je le GARDE ? Dedans ? Tout l’après-midi ? Quel courage tu me demandes.
! Perrine garde un secret jusqu’à midi. Pas au-delà.
? Et mon secret à moi ?
@discret J’ai tenu ! Jusqu’à onze heures cinquante-huit. C’est un record. Aubry m’a serré la main.
Quel secret ? Tu en as un ? Dis-le. Non, ne le dis pas. Si, dis-le. Oh, je transpire.
> J’ai peur des oies. #oies + | … Des OIES ? Je ne dirai rien. Rien. *Elle court vers la fontaine.*
> Je n’en ai pas. | Tout le monde en a un. Le tien est sous le col. Il gratte.
? Tu as parlé des oies ?
@oies À une seule personne ! À Nine. … Donc à toute la ville. Mais avec beaucoup de tendresse !
Non ! Quelles oies ? Il y a des oies ? On ne me dit rien, à moi !
> Je te pardonne. + | Oh, merci ! Tiens, une brioche. Et tiens, une oie. En sucre. J’essaie de t’habituer.
> On ne se parle plus. | D’accord. … Une minute, c’est long. On se reparle ?
! Elle a tout raconté pour les oies. Avec tendresse.
= Aubry, à trois heures du matin
? Ton mari dort, là ?
Debout. Dans la farine. Si tu passes derrière, ne crie pas : il croit que c’est l’aube.
> Il se lève à quelle heure ? #aube + | Trois heures. Il dit bonjour au four. Moi, il me dit bonjour vers midi, quand il me reconnaît.
> Réveille-le. | La dernière fois, il a pétri mon bras. Il était très bien, mon bras. Aéré.
? Comment vous vous êtes connus ?
Il livrait du pain. J’ai ouvert la porte. Il a dit : « Vous sentez la fleur d’oranger. » C’était moi, la brioche. Je veux dire : j’en avais une dans la poche.
> C’est adorable. + | Il m’a demandé ma main. J’avais encore la brioche dedans. Il a eu les deux.
> Tu avais une brioche en poche ? | J’en ai toujours une. En cas de coup de foudre.
? Vous vous voyez quand ?
Entre deux heures quarante et trois heures. Lui se lève, moi je me couche. On se croise dans l’escalier. C’est notre moment.
> Vingt minutes ? #vingt + | On danse. En chaussettes. Si tu le répètes, je… je le répéterai aussi, de toute façon.
> C’est triste. | Triste ? On n’a jamais eu le temps de se disputer !
! Perrine et Aubry dansent en chaussettes, à trois heures moins vingt.
? Vous avez dansé, cette nuit ?
@vingt Une valse. Il s’est endormi au deuxième tour. J’ai continué toute seule. Il suivait très bien.
Il a dormi, j’ai dansé, on a eu chacun ce qu’on voulait.
> Offre-lui une sieste. + | Un dimanche entier ! C’est une idée magnifique. Je lui dirai quand il sera réveillé. Dimanche, donc.
> Apprends-lui à dormir assis. | Il sait déjà. Il sait aussi à genoux, et en équilibre sur un sac.
= La mesure de toute chose
? Tu comptes tout en brioches ?
Évidemment ! Une brioche, c’est une main. Quatre, un bras. L’hôtel de ville fait deux mille cent brioches sans la girouette.
> Et moi ? #mesure + | Onze et demie. Tu te tiens mal : redressé, tu ferais douze.
> Et le mètre ? | Le mètre, c’est froid. Tu as déjà mangé un mètre, toi ?
? Et le temps, en brioches ?
Une heure, trois fournées. Une vie, on ne compte pas : on laisse lever.
> C’est de toi ? + | C’est de ma mère. Elle le disait en se trompant dans la farine.
> Et l’amour ? | Treize à la douzaine. Toujours. Sinon, c’est du commerce.
? Et la distance jusqu’à la mer ?
Quatre mille huit cents. J’ai essayé pour de vrai. Les mouettes ont faussé la fin.
> Il en restait combien ? + | Une. Je l’ai mangée en regardant l’eau. C’était la plus longue brioche de ma vie.
> Tu as perdu des brioches ! | J’ai gagné quarante mouettes. Elles viennent encore le jeudi.
= La recette
? C’est quoi, ton ingrédient secret ?
Il y en a trois. Le beurre, tout le monde le sait. Le deuxième, Aubry croit le savoir. Le troisième, je ne le sais plus.
> Tu l’as oublié ? #oubli + | Je l’avais écrit. Sur un sac. On a vendu le sac. Depuis, je mets un peu de tout ce que j’aime.
> Dis-moi le deuxième. | Du miel. OH ! C’est toi, tu fais des yeux, et hop, ça sort !
! La vraie recette était écrite sur un sac, et le sac a été vendu.
? Tu as retrouvé le sac ?
Guilhem l’avait ! Il s’en servait de chapeau. On ne lit plus qu’un mot : « rire ».
> « Rire » ? #rire + | C’est écrit ! Soit c’est « rire », soit c’est « farine » avec un trou. J’ai essayé les deux.
> C’est « farine ». | Peut-être. Mais la fournée où j’ai ri, on en a vendu le double.
? Alors, tu ris en pétrissant ?
@rire Tous les matins ! Aubry croit que je me moque. Je lui dis que c’est pour la mie.
Quand j’y pense. Quand je n’y pense pas, on obtient du pain. C’est bien aussi, le pain.
> Je peux goûter ? + | Oh oui ! … Alors ? Elle est comment ? Dis « drôle ». Dis « drôle », s’il te plaît.
> Et quand tu es triste ? | Je fais des bretzels. Ils se prennent dans leurs propres bras.
! Quand elle est triste, elle fait des bretzels.
= Les invendus
? Que deviennent les brioches du soir ?
Je les perds. Je suis très distraite. Je les perds devant la porte de gens qui n’ont pas dîné.
> Distraite, hein. #distraite + | Très. C’est terrible. Hier, j’ai perdu un panier entier. Avec un ruban.
> Tu pourrais les vendre. | Oui. Mais je mesure tout en brioches, et ça, ça n’avait plus de mesure.
? Quelqu’un t’a remerciée ?
Une fois. J’ai trouvé une fleur dans le panier vide. J’ai pleuré dedans. Du coup, le panier a fleuri. Non, ça, c’est faux. Mais ça aurait pu.
> Je peux porter le panier ? #panier + | Tu ferais ça ? Il faut marcher sans bruit et partir vite. Comme un voleur, mais à l’envers.
> Qui a mis la fleur ? | Je le sais. Je le garde. Même après midi. Celui-là, je le garde.
! Le soir, elle « perd » ses brioches devant les bonnes portes.
? [soir] On livre, ce soir ?
@panier Trois paniers ! Toi, la rue du haut. Moi, celle du bas. Rendez-vous dans une brioche et demie.
Il en reste deux. Une pour quelqu’un. Et une pour quelqu’un d’autre. Tu vois, j’ai été vague !
> En route. + | Voleuse à l’envers, voleur à l’envers. Voilà, c’est notre nom de bande.
> Je fais le guet. | Parfait. Si Eudes arrive, dis-lui qu’il n’en reste plus. Il fera demi-tour en pleurant.
`
textes7.colas=`
* [neuf] Toi, tu ne manges pas assez de vert. Ça se voit aux oreilles.
* [gagne] Gagné ! J’avais parié un navet. Je suis riche d’un navet !
* [perdu] Perdu ? La terre aussi, l’hiver, on croit qu’elle a perdu.
* [serie] Trois ! Comme mes soupes ! Je les ai prévenues.
* [longtemps] Te voilà ! Les radis ont eu le temps de monter en graine et de se marier.
* [matin] Rosée sur la laitue, chance dans la journée. Touche. Non, celle-là, elle est timide.
* [soir] Il me reste des poireaux et de la mauvaise humeur. Les poireaux sont en promotion.
* [cheval] Il a regardé mes carottes. On s’est compris. Une. Une seule.
* [compagnon] {compagnon} a creusé un trou exactement où j’allais creuser. On l’engage ?
* [n2] {nom} ! J’ai gardé la plus grosse. Ne dis rien aux autres courges.
* [n3] Viens, je te présente à Marguerite. Elle ne reçoit plus grand monde.
~ perrine.bavard Perrine t’a parlé de la courge ? … Je ne lui dis plus jamais rien. Elle est à midi pile, celle-là.
~ thibaud Thibaud dit que ma soupe manque de fromage. Il dirait ça d’un seau d’eau.
~ garin.pelle Garin me demande tous les jours si la pelle va bien. C’est une pelle ! Elle creuse !
= La balance
? Ta balance penche, non ?
C’est le vent.
> On est à l’abri. #oeil + | C’est… un vent de l’intérieur. Bon. Un pouce. J’appuie d’un pouce. Mon père appuyait des deux.
> Ah, le vent. #naif | Voilà quelqu’un de bien élevé. Tiens, un radis. Pesé sans vent.
! Colas appuie sur la balance. D’un seul pouce.
? Le vent est tombé ?
@oeil Depuis que tu m’as regardé comme ça, je n’arrive plus à appuyer. Mon pouce a honte. Je le garde dans la poche.
Tout à fait. Regarde : bien droit. … Pourquoi tu regardes mon pouce ?
> C’est honnête. + | C’est ruineux. J’ai rendu trois poireaux à Bertrande. Elle ne les avait jamais réclamés. C’est ça le pire.
> Il va revenir. | Le vent ? Sûrement. C’est la saison.
? Et le pouce ?
J’ai fait le calcul. En quinze ans, j’ai pris au monde une demi-charrette de légumes. Alors chaque lundi, j’en oublie une brouette devant l’hospice.
> C’est une belle dette. #dette + | Je l’aurai remboursée dans onze ans. J’espère qu’ils aiment la courge.
> Personne ne le savait. | Les carottes le savaient. On ne ment pas devant une carotte.
! Il rembourse ses pouces de balance en brouettes anonymes.
= Marguerite
? Tu parles à qui ?
À personne. À une courge. À Marguerite. C’est venu dans cet ordre-là.
> Bonjour, Marguerite. #marguerite + | Elle est flattée. Regarde, elle a pris des couleurs. Enfin, une. L’orange.
> C’est une courge. | Et toi, tu es quoi ? De l’eau, des os et un chapeau. On ne va pas se vexer pour ça.
? Pourquoi elle, et pas une autre ?
Elle a poussé seule, au milieu des oignons. Personne ne l’avait semée. J’ai trouvé ça poli.
> Elle te répond ? #repond + | Le silence d’une courge, c’est très varié. Il y a le silence « oui », le silence « non », et celui qui veut dire « arrose-moi ».
> Tu vas la manger ? | *Il couvre les flancs de la courge avec ses deux mains.* Pas DEVANT elle !
? Comment va Marguerite ?
@marguerite Elle a demandé si tu avais gagné. Je traduis, hein.
Elle devient grosse. Elle ne passe plus la porte. J’ai commencé à agrandir la porte.
> Inscris-la au concours ! #concours + | Elle ? Au concours de courges ? Devant tout le monde ? … Il lui faudrait un ruban.
> Il y a une limite. | À l’amour ? Ou aux portes ?
? Et ce concours ?
@concours DEUXIÈME ! Derrière une betterave ! Une betterave, au concours de courges ! On a déposé une réclamation. Clarisse examine.
On n’y est pas allés. Elle n’aimait pas l’idée d’être pesée. À cause du vent.
> Pour moi, elle est première. + | Je le lui ai dit. Elle a fait le silence « oui ». Le plus rond de tous.
> Une betterave ? | Une betterave ! Avec un faux papier !
! Marguerite a fini deuxième, derrière une betterave.
= Trois soupes
? Vous vivez à trois, dans la maison ?
Moi, Thibaud, Martin. Trois lits, trois soupes, une seule cuillère en argent. On se la vole.
> Pourquoi trois soupes ? #soupes + | Parce qu’un soir, quelqu’un a mis du fromage bleu dans mon potage de printemps. Je ne dirai pas qui. C’est Thibaud.
> C’est sympathique. | C’est bruyant. Martin parle à son cheval en dormant. Thibaud ronfle en gruyère.
? C’est quoi, « l’affaire du poireau » ?
Chut. Pas ici. … Un poireau a disparu. Un beau. Le lendemain, Martin sentait le poireau.
> Il l’a mangé ? #enquete + | Pire. Il l’avait donné au cheval. Le cheval ne l’a pas aimé. Il l’a RENDU.
> Tu as des preuves ? | J’ai une odeur. Devant un tribunal de légumes, c’est suffisant.
? Vous mangez toujours séparés ?
@enquete Depuis que tu as posé la question, Martin a avoué. Il a pleuré. J’ai pleuré. Thibaud a mis du fromage sur nos larmes.
Trois bols, une table. On ne se regarde pas. On se passe le sel, quand même. On n’est pas des sauvages.
> Faites une soupe ensemble. #ensemble + | … Une seule marmite ? Il faudrait un traité. Avec des annexes.
> Ça finira mal. | Ça finit toujours par la vaisselle.
? Et la soupe commune ?
@ensemble Mes poireaux, son comté, le pain de Martin. On a mangé sans rien dire. Puis Thibaud a dit : « Il en reste ? » C’est la plus belle phrase de ma vie.
Un jour. Peut-être. Quand les poireaux auront des dents.
> J’aimerais goûter. + | Reviens un soir. Frappe trois fois : une par cuisinier. Sinon, il y a des jaloux.
> Il en reste ? + | … Il en reste. Il en restera toujours pour toi. Ne me fais pas renifler dans les oignons.
! Les trois soupes n’en ont fait qu’une, un soir.
= La pelle
? Elle est belle, ta pelle.
Hein ? C’est Garin. Il l’a faite trop bien. J’ose à peine la salir. Du coup, je plante à la main.
> Regarde sous le manche. #manche + | Sous le… Il y a des lettres. Je lis lentement. « J’ai chauffé la nuit »… C’est un mode d’emploi ?
> Salis-la. | Tu as raison. Une pelle propre, c’est une promesse pas tenue.
? Tu as lu la fin ?
@manche Je l’ai lue à Marguerite. Elle n’a rien dit. Moi non plus. On a regardé la pelle pendant une heure.
Quelle fin ? Elle a une fin, une pelle ? C’est le bout, non ?
> Remercie-le. + | J’ai essayé. J’ai dit : « Bonne pelle. » Il a dit : « Hm. » On s’est serré la main très longtemps.
> C’est un poème. | Alors je plante des poèmes. Ça expliquerait les artichauts.
! Il a trouvé le poème, sous le manche de sa pelle.
= Le rêve de Colas
? Tu voudrais faire quoi, plus tard ?
On est plus tard. J’ai soixante et un hivers dans les genoux. … Un champ. À moi. Avec une clôture bleue.
> Pourquoi bleue ? #bleu + | Pour que le ciel sache où s’arrêter.
> C’est grand, un champ. | Je commencerais par un coin. Tous les champs ont commencé par un coin.
? Et ce champ ?
@bleu J’ai acheté la peinture. Je n’ai pas encore le champ. Mais la peinture est superbe.
J’économise. Dans une citrouille. C’est la seule banque qui sent bon.
> Je t’aiderai à planter la clôture. #cloture + | Toi ? Avec tes gants de duel ? … Il faudra des piquets bien droits. Pas ceux de Pernelle.
> La peinture va sécher. | Pas si je la remue tous les soirs. Je la remue tous les soirs.
? [n3] Tu as trouvé ton coin ?
@cloture Derrière les remparts. Trois pas sur quatre. J’ai planté le premier piquet. Il est de travers. Il t’attend.
Derrière les remparts. Trois pas sur quatre. On dirait un mouchoir. C’est mon mouchoir.
> Trois pas, c’est un début. + | Marguerite a déjà choisi sa place. Plein sud. Elle a des goûts de princesse.
> Et la première graine ? + | Je ne sais pas ce que c’est. L’étiquette est partie. C’est mieux. On verra bien qui arrive.
`
textes7.goulven=`
* [neuf] Hmpf. Ton ombre. Elle est sur mon bouchon.
* [gagne] Gagné, à ce qu’on dit. Les poissons s’en moquent. Moi, un peu moins.
* [perdu] Bah. Moi, je perds contre des sardines. Tous les jours. On s’y fait.
* [serie] Trois. Même la mer fait des séries. Après, elle se calme.
* [longtemps] T’étais où. … C’est pas une question. J’ai gardé la place, c’est tout.
* [matin] La mer est plate comme une excuse.
* [soir] C’est l’heure où ça mord. Ou pas. Assieds-toi. Ou pas.
* [nuit] La lune, elle appâte sans payer. Regarde-moi ça.
* [cheval] Il a bu dans mon seau. Y avait un poisson dedans. Ils se sont regardés.
* [compagnon] {compagnon} me fixe. Je le respecte. Il sait attendre.
* [n2] Hmpf. {nom}. *Il pousse son seau. Il y a une place, maintenant.*
* [n3] T’as froid ? Prends l’écharpe. Elle pique. C’est pour ça qu’on s’en souvient.
~ rozenn Elle t’a parlé de moi, la poissonnière ? … Je demande pour savoir. Pour rien.
~ yann Le petit a encore brodé quelque chose. Il l’a caché dans son dos. Il a un grand dos.
~ nine Nine dit que je pleure. C’est les embruns. Il y a des embruns partout.
= Le silence
? Ça mord ?
Ça réfléchit.
> Je peux m’asseoir ? #assis + | Hmpf. *Il ne dit pas non. Chez lui, c’est un tapis rouge.*
> Tu en as pris combien ? | Aujourd’hui ? Aucun. Hier ? Aucun. Mais des beaux.
? On ne parle pas ?
On parle. Écoute. … Là. Ça, c’était une bonne phrase.
> C’était une mouette. #mouette | C’est ce que je dis. Elle va droit au but.
> J’ai entendu. #ecoute + | Bien. La plupart des gens font du bruit pour ne pas entendre qu’ils sont là.
? *S’asseoir sans rien dire*
*Vous regardez le bouchon. Le bouchon vous regarde. Une demi-heure passe, assise, elle aussi.*
> … + | C’était une bonne conversation. On la finira demain.
> Bon, j’y vais. | T’as tenu un moment. Le précédent avait éternué.
! Avec lui, le silence compte comme une conversation.
? *S’asseoir encore*
@ecoute J’ai rien à te dire. C’est bien que tu sois là pour l’entendre.
Le vent a tourné. Toi aussi, un peu. T’as moins de hâte qu’avant.
> C’est grâce à toi. + | Hmpf. C’est grâce au tabouret. Il est inconfortable. Ça oblige à penser à autre chose.
> J’ai mal au dos. | C’est comme ça que ça commence, la sagesse.
= Le Grand Bleu
? C’est vrai, l’histoire du gros poisson ?
Qui en parle ?
> Toute la ville. #ville | Alors toute la ville se trompe. Il était plus gros.
> Personne. Je demande. #demande + | … Il s’appelait pas « gros ». Il s’appelait le Grand Bleu. Trente ans qu’on le cherchait. Elle et moi.
! Pendant trente ans, il a cherché le Grand Bleu avec Rozenn.
? Tu l’as vu, le Grand Bleu ?
@demande Je l’ai tenu. Là, contre la barque. Un œil grand comme une assiette. Il m’a regardé. Pas comme un poisson. Comme quelqu’un.
Je l’ai vu. Il m’a vu aussi. C’est tout.
> Et tu l’as pris ? #pris + | J’avais le couteau. J’avais la corde. J’avais trente ans de promesses. … J’ai coupé la corde.
> Impossible. | C’est ce qu’elle a dit. Avec d’autres mots. Plus salés.
? Pourquoi l’avoir relâché ?
@pris Parce qu’après lui, on aurait cherché quoi ? … Et puis il était vieux. Il avait des vieux hameçons plein la bouche. Personne ne les avait enlevés. Moi, je les ai enlevés.
Parce que. Y a des choses, si tu les attrapes, t’as plus rien.
> Rozenn sait tout ça ? #sait + | Elle sait que je l’ai lâché. Elle sait pas pourquoi. J’ai dit : « La corde a cassé. » Trente ans que je répare des cordes. Elle m’a cru cinq minutes.
> Tu as bien fait. | Hmpf. Va le lui dire. Prends un bouclier.
! Il a relâché le Grand Bleu et menti : « La corde a cassé. »
? Tu ne lui as jamais dit la vérité ?
@sait J’ai écrit. Sur un dessin. En bas. En tout petit. Elle a de mauvais yeux.
Elle dort de l’autre côté du mur. Ça fait loin, un mur.
> Donne-lui le dessin. #dessin + | … Et si elle le lit ? … C’est bien le problème. Elle le lira.
> Frappe au mur. #mur | On frappe. Tous les soirs. Elle trois, moi deux. Ça veut dire bonsoir. Ça ne veut dire que bonsoir.
? Et le dessin ?
@dessin Je l’ai glissé sous sa porte. Il est revenu. Elle avait corrigé la nageoire. … Et elle avait écrit : « Imbécile. » Au crayon. Au crayon, {nom}. Ça s’efface, le crayon.
Il est toujours là. Il jaunit. Moi aussi.
> C’est bon signe. #bonsigne + | Tu crois ? J’ai relu « imbécile » quarante fois. La boucle du « b » est gentille.
> Efface-le. | T’es fou. C’est la première lettre qu’elle m’écrit en neuf ans.
! Rozenn a renvoyé le dessin, corrigé, avec un mot : « Imbécile. »
? [n3] Tu vas aller la voir ?
@bonsigne Elle met un couvert de plus. Le petit me l’a dit. Une assiette bleue. Je me rase. Deux fois. Je me suis coupé. J’y vais pas. J’y vais. Demain.
Demain. Je dis « demain » depuis neuf ans. C’est mon mot le plus propre.
> Je t’accompagne jusqu’à la porte. #porte9 + | … Six pas. Y a six pas entre nos deux portes. J’ai traversé des tempêtes plus courtes.
> Apporte une corde. | … Une corde. Bien solide. Elle rira. Ou elle me pendra avec. Dans les deux cas, on se sera parlé.
? Tu as fait les six pas ?
@porte9 J’ai frappé. Elle a ouvert. Elle a dit : « T’es en retard. » J’ai dit : « Neuf ans. » Elle a dit : « La soupe est chaude. » … Voilà. C’est tout. J’ai mangé trois assiettes.
J’ai frappé. Elle a ouvert. On a regardé nos pieds. Puis la soupe. La soupe était bonne.
> Et le Grand Bleu ? + | Elle a dit : « Moi aussi, je l’aurais lâché. » Trente ans, neuf ans, et une phrase. La mer, à côté, c’est simple.
> Ça me réchauffe. + | Hmpf. C’est les embruns. T’en as aussi, toi. Là, au coin.
! Il a fait les six pas. Elle a dit : « La soupe est chaude. »
= Le petit
? Yann est ton fils ?
À ce qu’il paraît. Il est deux fois plus large. Je ne sais pas où il a pris tout ça.
> Il te ressemble. #fils + | Il parle peu, il tire fort, il fait semblant de rien. Hmpf. Le pauvre.
> Il travaille dur. | Il porte des caisses. Et des messages. Les messages sont plus lourds.
? Il porte des messages ?
« Ton père a froid ? » « Dis à ta mère que non. » « Dis à ton père qu’il ment. » Douze allers-retours par jour. C’est pour ça, les mollets.
> Pauvre Yann. #pauvre + | Je sais. Je lui ai tricoté un bonnet. Il l’a mis en plein été. Il a rien dit. Il est bien, le petit.
> Parlez-vous directement ! | T’as déjà essayé de traverser un mur avec la bouche ?
? Tu sais qu’il brode ?
Évidemment. C’est moi qui laisse les fils de couleur dans son seau. Il croit que c’est sa mère. Elle croit que c’est lui.
> Tu devrais lui dire. #fier + | Quoi donc ? Que ses phares sont plus beaux que les vrais ? Il le verra bien à ma tête. Je travaille ma tête.
> C’est curieux, un docker qui brode. | Pas plus qu’un pêcheur qui relâche.
! Goulven laisse en secret des fils à broder dans le seau de Yann.
? Tu lui as dit, pour ses broderies ?
@fier J’ai dit : « C’est droit. » Il a rougi. Il fait deux têtes de plus que moi et il a rougi. J’ai dû aller regarder la mer.
J’ai accroché son phare au-dessus du poêle. Il est passé. Il l’a vu. Il a posé une caisse. Deux fois la même.
> Bravo, Goulven. + | Hmpf. Chante pas victoire. J’ai encore quarante ans de compliments en retard.
> « C’est droit » ? | Chez nous, c’est une déclaration.
= Pas une tasse, deux [chez]
? Pourquoi deux tasses ?
Une casse, l’autre reste. C’est pratique.
> Elle n’est jamais sale. #tasse + | … Tu regardes les tasses, toi. *Il la remet à sa place, l’anse tournée vers le mur.*
> Bonne idée. | Hmpf. Voilà quelqu’un qui sait ne pas voir.
? Je peux m’en servir ?
@tasse Non. … Prends la mienne. Moi, je boirai dans le seau.
Non. Celle-là attend.
> Elle attend bien. + | Neuf ans. Pas une ébréchure. Elle est plus solide que moi.
> Je bois debout. | Bois assis. Au moins, on sera deux à être mal installés.
? *Boire le café en silence*
*Le poêle craque. Derrière le mur, quelqu’un pose une casserole. Il sourit dans sa barbe, croyant que la vapeur le cache.*
> … + | Hmpf. Reviens quand il pleut. C’est mieux, quand il pleut.
> Elle est tout près. + | Une planche et demie. J’ai mesuré. Pour l’étagère.
`
textes7.rozenn=`
* [neuf] APPROCHE ! Pas si près. Voilà. Regarde cet œil : vif ! Pas le tien, celui du bar !
* [gagne] ON A GAGNÉ ! Oui, « on » ! J’ai crié, ça compte !
* [perdu] Perdu ? Mange du maquereau. Le maquereau n’a jamais perdu, il a juste changé de camp.
* [serie] TROIS ! Je baisse mes prix ! Non. Je les monte ! Non. Je t’embrasse !
* [longtemps] Tu m’as manqué, espèce de courant d’air ! Tiens, porte ça, ça te réchauffera !
* [matin] Tout frais du matin ! Le poisson. Moi, je suis de la semaine.
* [soir] Je n’ai plus de voix et plus de soles. Reste à savoir laquelle je regrette.
* [cheval] Il renifle ma raie. Il a du nez. La raie aussi, d’ailleurs, mais dessous.
* [compagnon] {compagnon} a volé une sardine ! … Avec élégance. Je la mets sur ton compte. Je plaisante. À moitié.
* [n2] {nom} ! Viens là que je te crie dessus un peu, ça fait du bien !
* [n3] Avec toi, je peux parler bas. Attends, je cherche le bouton. … Voilà. Bas.
~ goulven.ecoute Il t’a laissé t’asseoir ? À côté de lui ? … Il parlait de moi ? Je m’en moque. Il parlait de moi ?
~ yann Mon Yann m’a dit que tu étais « bien ». C’est son mot le plus long.
~ colas Colas m’a échangé un turbot contre une courge. Il a pleuré. Moi, j’ai la courge.
= La voix
? Tu cries toujours comme ça ?
CRIER ? Je murmure, là ! Viens un jour de tempête, tu verras quand je m’adresse au large !
> Apprends-moi ! #crier + | Le secret, c’est le ventre. Tu penses à un poisson qu’on t’a volé, et tu laisses SORTIR.
> Un peu moins fort ? #bas | Moins fort. D’accord. MOINS FORT ! C’est mieux ?
? J’ai pensé au poisson volé.
@crier Et ? Ouvre. Vas-y. … Ah oui. Une mouette est tombée. C’est un excellent début.
À quel poisson ? On m’a volé un poisson ?
> Encore ! + | ENCORE ! Voilà ! On nous a entendus à la taverne ! Ondine a cru à une commande !
> J’ai perdu ma voix. | C’est qu’elle est sortie. Elle rentrera. La mienne rentre jamais.
? Tu parles bas, parfois ?
Avec les anguilles. Elles sont sensibles.
> Et avec les gens ? #douce + | Une fois par an. La nuit. Contre le mur. … Oublie ça. MAQUEREAUX FRAIS !
> Montre. | *Elle essaie. Trois passants s’arrêtent, inquiets. On lui demande si elle est malade.*
! Il lui arrive de parler tout bas, contre un mur.
= Le mur mitoyen
? Qui habite à côté ?
PERSONNE. Un pêcheur. C’est pareil.
> Goulven ? #nom + | Ne dis pas ce nom devant le poisson. Il se met à dériver.
> Un voisin calme ? | Calme ? Il tousse à deux heures, il bouge sa chaise à quatre. Je n’écoute pas ! C’est le mur qui raconte.
? Tu frappes au mur, le soir ?
Trois coups. Pour les mites.
> Et les deux coups en réponse ? #coups + | Des mites très bien élevées. … Et ponctuelles. Neuf heures vingt. Si c’est neuf heures vingt et une, je ne dors pas.
> Ça marche ? | Très bien. Je n’ai pas une mite. J’ai autre chose.
! Trois coups au mur chaque soir. Deux coups lui répondent.
? Il s’est passé quoi, avec Goulven ?
@coups Trente ans de mariage, une barque, un seul rêve. Et un soir il rentre, il pose sa casquette, et il me dit : « La corde a cassé. »
Une corde. C’est l’histoire d’une corde. On ne va pas en faire un filet.
> Elle n’avait pas cassé. #coupee + | Évidemment qu’elle n’avait pas cassé ! C’est MOI qui l’avais tressée ! Elle était COUPÉE. Net. Je sais lire une corde, moi.
> Les cordes cassent. | Pas les miennes. PAS. LES. MIENNES.
? Tu lui en veux du poisson ?
@coupee Du poisson ? Bah ! Il pouvait l’épouser, le poisson ! Je lui en veux du mensonge. Une petite phrase de rien. Elle a tenu neuf ans entre nous, celle-là. Plus solide que ma corde.
Je lui en veux de sa casquette. Il l’a posée si doucement. Comme on pose une excuse.
> S’il te disait la vérité ? #verite + | … Je l’engueulerais. Très fort. Très longtemps. Puis je mettrais le couvert.
> Neuf ans, c’est long. | C’est court, à côté de trente. Je fais des soustractions, la nuit.
! Elle ne lui reproche pas le poisson, mais le mensonge.
? Et s’il l’avait écrit quelque part ?
@verite … Un dessin. Sous ma porte. La nageoire était fausse, je l’ai refaite. Et en bas, écrit pour les fourmis : « Je ne pouvais pas. Pardon, R. » Tu le savais, toi. TU LE SAVAIS !
Il écrit mal. Il écrit petit. Il écrit peu. Mais il écrit, tu dis ?
> Tu as répondu quoi ? #repondu + | « Imbécile. » Au crayon. J’avais une plume. J’ai choisi le crayon. Tu comprends ce que ça veut dire, un crayon ?
> Mets une assiette de plus. #assiette + | Elle y est déjà. La bleue. Depuis neuf ans. J’ai toujours dit que c’était pour l’équilibre de la table.
? [n3] Il est venu ?
@assiette Il est venu. Rasé de travers. Avec une CORDE. Il a dit : « Je l’ai coupée. » J’ai dit : « Je sais. » On a mangé. Yann a regardé son assiette pendant tout le repas. Il pleurait dans la soupe. Elle était parfaite.
Il est resté devant la porte un quart d’heure. J’ai compté ses respirations. Puis j’ai ouvert. Il fallait bien que quelqu’un respire normalement.
> Et maintenant ? + | Maintenant, on refrappe au mur. Mais de la même main, du même côté. C’est moins pratique. C’est mieux.
> Vous retournez pêcher ? + | Dimanche. Le Grand Bleu. Juste pour lui dire bonjour. Avec une très, très mauvaise corde.
! Dimanche, ils retournent voir le Grand Bleu. Avec une très mauvaise corde.
= Yann
? Ton fils est costaud.
Il porte un tonneau sous chaque bras, et il rougit si tu lui dis bonjour. J’ai fait un taureau avec une âme de coquelicot !
> Il est gentil. #gentil + | Trop ! Il s’excuse auprès des caisses ! Il les pose, il leur dit pardon !
> Il te craint ? | Tout le monde me craint ! C’est ma façon de tenir chaud !
? Tu sais ce qu’il cache ?
@gentil Ses broderies ? Depuis dix ans ! Je lui achète du fil en douce. Enfin… je croyais. L’autre jour, son seau était déjà plein. Quelqu’un d’autre lui en met.
Lui ? Rien ! Il cache mal, en plus. Il y a des fils bleus dans la soupe.
> Qui, à ton avis ? #qui + | … Un seau. Au bord du quai. Il n’y a qu’un homme assez bête et assez tendre pour… MAQUEREAUX FRAIS ! MAQUEREAUX !
> Laisse-le tranquille. | Je le laisse ! Je mets juste un cadre à chacune. En douce. J’ai trente-deux cadres.
? Il a brodé quelque chose pour toi ?
Un mouchoir. Avec une sardine. Elle sourit. Je ne savais pas qu’elles pouvaient. Maintenant je les regarde autrement. C’est mauvais pour le commerce.
> Garde-le sur toi. + | Là. Côté cœur. Ça sent un peu. Le cœur aussi, chez nous.
> Vends-en ! | Vendre ?! Tu vends ta mère, toi ?!
! Elle garde sur le cœur un mouchoir brodé d’une sardine qui sourit.
= Le marché
? Comment on choisit un poisson ?
L’œil bombé, l’ouïe rouge, et il doit avoir l’air surpris. Un poisson qui n’a pas l’air surpris, méfie-toi : il était au courant.
> Celui-là a l’air surpris. #surpris + | N’est-ce pas ? Il rentrait chez lui !
> Et pour choisir un ami ? | Pareil. Sauf l’ouïe.
? Tu dis toujours vrai, sur la fraîcheur ?
TOUJOURS. Une fois, une seule, j’ai dit « de ce matin » et c’était d’hier. J’ai rattrapé la cliente à la porte de la ville. J’étais en sabots.
> Tu as couru ? + | Couru ! Avec une sole dans chaque main ! Les gens se sont écartés. On aurait dit une procession.
> C’était juste une fois. | Une corde, ça casse aussi « juste une fois ».
? Quel est ton poisson préféré ?
Celui qu’on n’a pas pris. … Il paraît que c’est de famille.
> C’est une belle réponse. + | C’est une réponse qui sent la marée. Les deux se défendent.
> Et à manger ? | La rascasse. Laide, méchante et délicieuse. Je me sens comprise.
= La huitième assiette [chez]
? Tu attends du monde ?
Sept places pour les amis, une pour l’équilibre. Une table à sept, ça tangue !
> L’assiette bleue est belle. #bleue + | Elle vient de mon mariage. Les autres, je les ai cassées. Pas toutes sur lui. Certaines, à côté.
> Je peux m’y mettre ? | PAS LÀ ! … Là. Près du feu. C’est mieux, près du feu.
? La louche au mur, c’est pour quoi ?
Pour servir ! … Trois fois. Le soir. À neuf heures vingt.
> Elle a creusé le mur. + | J’ai la main lourde. Il faudrait refaire l’enduit. Je n’ai pas le temps. Ça fait neuf ans que je n’ai pas le temps.
> C’est l’heure ? #heure9 + | … Tu veux le faire, ce soir ? Trois coups. Pas trop fort. Voilà. … Chut. … … DEUX. Tu as entendu ? Il est là. Bon. MANGE !
? Je peux aider à la cuisine ?
Tiens, un oignon ! Si tu pleures, on dira que c’est lui. C’est à ça qu’ils servent, les oignons, dans les familles.
> *Éplucher l’oignon* + | Voilà. Doucement. … Il est très fort, celui-là. Il est très, très fort. Donne m’en un autre.
> J’ai quelque chose dans l’œil. + | Moi aussi. C’est la saison.
`
//@@ ragots.js
'use strict'
// Suite des causeries : le héraut, la potière, et ceux que l'on croise sur la place.
Object.assign(conges7,{
 aubin:['OYEZ ! … Je m’en vais.','Ma gorge réclame le silence. Elle a perdu un procès, elle s’y connaît.','On m’attend. Enfin, j’espère qu’on m’attend.'],
 jehanne:['L’argile sèche. Moi aussi.','File, avant que je te mette au tour.','Il est temps de rater quelque chose.'],
 florimond:['Une rime passe. Je cours.','Adieu ! … Non, « à bientôt ». Ça rime avec « tantôt ».','Mon luth fait la tête. Il faut que je l’accorde.'],
 nine:['Je n’ai rien dit, tu n’as rien entendu, on est d’accord.','Oh ! Une fenêtre qui s’ouvre ! Pardon !','Le linge n’attend pas. Les nouvelles non plus.'],
 ysee:['Pardon, je viens de penser à quelque chose.','Aïe. … Ce mur n’était pas là hier.','Les étoiles sortent. Moi aussi.'],
 anselme:['Le temps d’une petite sieste. Tactique.','Gustave s’impatiente.','De mon temps, on partait plus lentement.'],
 bertrande:['Deux seaux, ça ne se vide pas tout seul.','J’y vais. Le puits n’a pas de jambes.','À la prochaine soif.'],
 guilhem:['La route me gratte sous les pieds.','Je n’ai rien vendu, mais on a bien parlé.','Allez, je remballe. Ça prend une heure.'],
 mahaut:['A… a… atchoum. Pardon. À bientôt.','Les roses m’appellent. Elles boudent, sinon.','File, avant que je t’offre un bouquet.']})
Object.assign(cadeaux7,{
 aubin:['Un silence de héraut','Je n’ai rien annoncé pendant une minute entière. Pour toi. C’est mon plus beau cri. Prends aussi le ruban.'],
 jehanne:['Un bol qui penche','Je ne l’ai pas cassé. Il penche. Toi aussi, un peu. Vous irez bien ensemble.'],
 florimond:['Une rime en « heaume »','« Baume ». Non. « Royaume ». Non plus. Tiens : « Guillaume ». Garde-la, je n’en ferai rien.'],
 nine:['Un secret propre','Je te le confie plié, repassé, parfumé. Je ne l’ai dit à personne. C’est le premier de ma vie.'],
 ysee:['Une luciole','C’était l’étoile numéro 4 113. Elle clignote quand tu doutes. Ouvre la main, elle reviendra.'],
 anselme:['Une médaille en bronze','La troisième place. C’est la seule que j’aie vraiment gagnée. Les autres, je les ai… racontées.'],
 bertrande:['Un gobelet d’étain','Pour que tu aies toujours soif au bon endroit.'],
 guilhem:['Quelque chose du sac « pas à vendre »','Une toupie. Elle ne tourne pas rond. C’est pour ça que je l’aime. Prends-la vite, avant que je change d’avis.'],
 mahaut:['Une rose sans pollen','Je l’ai choisie pour moi. Je te l’offre. A… non. Rien. Tu vois ? Rien !']})
textes7.aubin=`
* [neuf] OYEZ, OYEZ ! Une personne inconnue ! … Pardon. Bonjour. C’est comme un hoquet.
* [gagne] VICTOIRE DE {titre} ! … Je l’ai annoncée quatre fois. La quatrième, c’était pour moi.
* [perdu] J’ai annoncé ta défaite très bas. J’ai même toussé dessus. Personne n’a compris.
* [serie] Trois victoires ! J’ai dû composer une fanfare. Elle fait « ta-daaa ». Je travaille le « daaa ».
* [longtemps] TE REVOILÀ ! J’avais laissé ton nom en haut de la liste. Il avait froid, là-haut.
* [matin] Le matin, ma voix est un gravier. Écoute : grrr. Superbe, non ?
* [soir] J’ai annoncé le coucher du soleil. Il est parti dans la minute. L’influence, que veux-tu.
* [cheval] {titre}, À CHEVAL ! … Il a eu peur. Pardon, le cheval.
* [compagnon] Et {compagnon} ! Comment dois-je l’annoncer ? « Baron » ? « Baron », c’est bien.
* [rendu] SERVICE RENDU ! … Je l’ai mis au tableau. En lettres rondes.
* [n2] {nom} ! Pour toi, j’ai fait une version courte de ton nom. Et une avec trompette.
* [n3] Avec toi, j’essaie de parler sans annoncer. Je dis juste… « bonjour ». Oh. C’est court !
~ isaure La sœur d’en face dit que mon « daaa » empêche ses heaumes de dormir. C’est mon premier public !
~ garde1 Hermine m’a chronométré. J’annonce plus vite que la garde ne marche. Elle s’entraîne.
~ rozenn.crier Rozenn te donne des leçons de cri ? Sans MOI ? … Elle est bonne ?
= Tout annoncer
? Tu annonces vraiment tout ?
Le duel, le beau temps, la soupe, mes propres éternuements. Une chose qu’on n’annonce pas, est-ce qu’elle arrive vraiment ?
> Annonce-moi ! #annonce + | {titre}… ENTRE EN CONVERSATION ! … Voilà. Maintenant, ça existe.
> Essaie de te taire. #taire | D’accord. … … … SILENCE EN COURS ! Oh non.
! Il annonce tout. Même le silence.
? Tu as réussi à te taire ?
@taire Onze secondes. Puis une feuille est tombée. J’ai craqué. « CHUTE D’UNE FEUILLE. » Elle a rougi. C’est l’automne.
Pourquoi ? Quelqu’un s’est plaint ? C’est Isaure ? C’est la feuille ?
> Onze, c’est beaucoup. + | Tu trouves ? J’ai entendu des choses, dans les onze secondes. Un oiseau. Mon cœur. Il est en avance d’un temps.
> Recommence. | Je préfère m’entraîner la nuit. Il y a moins de feuilles.
? [n2] Tu as déjà annoncé quelque chose de triste ?
Une fois. Le vieux Grégoire, celui qui tenait les écuries. J’ai dit son nom, simplement. Personne n’a applaudi. C’était la première fois que ça me faisait du bien.
> Tu as bien fait. #gregoire + | Je le redis chaque année. Doucement. Tu es la seule personne à le savoir, avec les chevaux.
> Parlons d’autre chose. | Oui. AUTRE CHOSE ! Pardon. Oui.
! Chaque année, il redit doucement le nom du vieux Grégoire.
= La douzième trompe
? Il manque une trompe, à ton mur ?
C’est celle de mon père. Il l’a emportée. Il devait la ramener le lendemain.
> C’était quand ? #trente + | Il y a trente ans. Le lendemain dure un peu.
> Achètes-en une autre. | Ça ne ferait pas le même vide.
! Son père est parti il y a trente ans, avec la douzième trompe.
? Ton père était héraut aussi ?
@trente Le plus grand. Il annonçait le brouillard, et le brouillard se levait. Moi, je l’annonce, et il s’installe.
Oui. Tout ce que je fais fort, il le faisait mieux, et plus bas.
> Il te cherche peut-être. #cherche + | C’est pour ça que je crie. … Tu ne le répètes pas. Si je crie assez fort, il saura où me trouver.
> Tu fais autrement. | C’est gentil. « Autrement ». Je vais l’ajouter à ma signature.
? Tu cries pour qu’il t’entende ?
@cherche Tous les soirs, le dernier « oyez », ce n’est pas pour la ville. Il est plus long. Il va vers l’ouest.
Quoi ? Qui dit ça ? OYEZ ! Rien du tout !
> Je crierai avec toi. #deux + | … À deux, on porterait jusqu’au col. Ce soir ? Prends une écharpe. Et du miel.
> Et s’il n’entend pas ? | Alors quelqu’un d’autre l’aura entendu. Un cri, ce n’est jamais complètement perdu.
? [soir] On crie vers l’ouest ?
@deux À trois. Un… deux… OYEEEEEZ ! … Tu as entendu ? L’écho est revenu un peu en retard. Comme s’il avait dû passer un col.
Tu viens ? Alors respire. Le ventre. L’ouest, c’est par là. OYEEEEZ !
> C’était peut-être lui. + | Peut-être. Ou une vache. Une vache avec beaucoup de métier. … Demain, je recommence.
> Encore ! + | ENCORE ! … J’ai la gorge en feu et le cœur tout frais. Merci, {nom}. Je ne l’annoncerai pas.
! Le dernier cri du soir est pour son père. À l’ouest.
? [n3] Une réponse, de l’ouest ?
Une caisse. Sans lettre. Dedans, une embouchure en cuivre. Toute polie, à force. Je connais ce creux. Il y a mes dents de lait dedans : je l’avais mordue à quatre ans.
> Il t’a entendu. + | Il m’a entendu. Il M’A ENTENDU ! … Non. Celle-là, je la dis tout bas. Il m’a entendu.
> Tu vas y aller ? + | Au printemps. Je ne préviendrai personne. … Bon. Je préviendrai TOUT LE MONDE.
= Mon nom
? Tu dis bien mon nom ?
{titre} ! Je l’ai répété devant la glace, le poing sur la hanche. Il faut trois respirations. C’est un nom de sportif.
> Plus majestueux. #majeste + | {titre} ! … J’ai ajouté un silence au milieu. Le silence, c’est la dentelle du cri.
> Dis juste {nom}. #simple | {nom}. … C’est tout nu. Ça tient debout tout seul. J’en ai la chair de poule.
? Tu t’entraînes encore ?
@simple Oui. Juste {nom}. Je n’y arrive qu’à voix basse. C’est très reposant, un nom qui n’a pas besoin de moi.
Le silence du milieu fait maintenant deux secondes. Hier, quelqu’un a applaudi au mauvais endroit. J’étais fou de joie.
> Garde le silence. + | C’est la première fois qu’on me le demande gentiment.
> Et avec trompette ? | J’ai essayé. Trois pigeons ont changé de quartier.
? Quel est le nom le plus difficile ?
« Eudes ». Ça tombe comme une chaussette. On ne peut rien en faire. J’ai essayé « EUUUDES ». Il s’est réveillé, il a dit « présent ».
> Et le plus beau ? + | Celui qu’on attend. … Ne me demande pas lequel. Demande-moi autre chose, vite.
> Essaie « Hermine ». | Je n’ose pas. Elle me corrigerait la virgule.
= Le miel
? Ta gorge va mieux ?
J’ai pris du miel, du thym et une décision : ne plus parler le mardi. On est mardi ?
> Oui. #mardi + | … *Il pose les deux mains sur sa bouche. Ses yeux annoncent quelque chose.*
> Non. | Ouf. OUF ! OYEZ, ON N’EST PAS MARDI !
? Et ce mardi ?
@mardi J’ai tenu jusqu’à dix heures ! Puis Perrine m’a demandé si ça allait. J’ai répondu. Longtemps.
Je l’ai passé dans une cave. Il y a un écho magnifique, dans une cave. J’ai rechuté.
> Écris ce que tu veux crier. #ecrire + | … ÉCRIRE ? Avec des lettres ? Des grandes ?
> Prends plus de miel. | L’apiculteur m’a demandé si j’étais un ours. J’ai dû l’annoncer aussi.
? Tu écris, maintenant ?
@ecrire Des affiches ! Il n’y a que des majuscules ! Tibère a pleuré. Il a dit que mes points d’exclamation « traversaient le papier ». C’était au sens propre.
Non. Le papier ne résonne pas. J’ai mis l’oreille dessus. Rien.
> Je peux en avoir une ? + | « {nom} EST PASSÉ PAR ICI, ET C’ÉTAIT BIEN. » Voilà. C’est ma préférée.
> Use du fusain. | J’en use. J’en ai plein la fraise. On dirait que j’ai annoncé un incendie.
= Le miroir [chez]
? Tu répètes devant ce miroir ?
« Plus fort. Moins fort. Souris. Pas comme ça. » C’est moi qui me l’écris. Je suis très sévère avec moi. Et je ne m’écoute pas.
> Souris comme maintenant. #sourire + | Là ? Comme ça ? … Oh. C’est un sourire sans public. Je ne l’avais jamais vu.
> Le miroir est sale. | C’est l’enthousiasme.
? Et ce sourire ?
@sourire J’ai barré « pas comme ça ». J’ai écrit « voilà ».
Il est rangé. Je le sors pour les finales.
> Garde-le. + | Je l’ai montré à l’escalier. Il a craqué. C’est bon signe : d’habitude, il grince.
> Montre-moi le cri du matin. | À MON SIGNAL, COUVRE TES OREILLES. … Non ? Plus tard ? D’accord. Plus tard.
? On entend toute la place, dans ton oreiller ?
C’est le cornet du toit. Je m’endors avec les conversations des autres. C’est comme avoir une famille qui parle dans la pièce d’à côté.
> Qui parle le plus ? + | Perrine. Même en dormant. Hier : « Pas les oies. » Je n’ai pas compris.
> C’est indiscret. | C’est vrai. J’ai mis un bouchon. J’ai tenu une nuit. Il faisait un silence à réveiller les morts.
`
textes7.jehanne=`
* [neuf] Attention où tu poses les pieds. Et les yeux. Tout est frais.
* [gagne] Gagné ? Bien. … J’ai dit « bien ». Pas « pas mal ». Je connais le poids des mots.
* [perdu] Perdu ? Viens, je te montre le tas des ratés. C’est là que je prends mes meilleures idées.
* [serie] Trois ! Attention. À la quatrième, on se met à soigner sa posture.
* [longtemps] J’ai cassé quatorze vases en t’attendant. Aucun rapport. Ils étaient « pas mal ».
* [matin] Le four a bien dormi. Pas moi. On échangera nos places.
* [soir] Le soir, l’argile devient honnête. Moi aussi. Profites-en.
* [cheval] Ses sabots font de beaux creux. J’en ai moulé un. Il fait une très bonne tasse.
* [compagnon] {compagnon} a marché dans mon engobe. C’est la plus jolie frise de l’année.
* [n2] {nom}, tiens, tiens-moi ça. Voilà. Maintenant tu es de la maison : tu as de la terre partout.
* [n3] Je t’ai fait un bol. Il penche. Ne dis RIEN.
~ garin Mon frère t’a parlé ? Combien de mots ? … QUATRE ? Il a de la fièvre.
~ bertrande Bertrande a éteint mon four avec un seau. Le treizième. Depuis, il porte un nœud. Le seau.
~ thibaud Thibaud a mis un fromage dans mon plus beau plat. Le plat a l’air soulagé.
= Pas mal
? Il est pas mal, ce vase.
*Un bruit de vase cassé.*
> Oh. #oh + | Voilà. « Pas mal. » C’est ce qu’on dit d’un rhume qui passe. Je préfère un tesson à un « pas mal ».
> Tu es folle ! #folle | Je suis libre. Ça fait le même bruit.
! Ne jamais dire « pas mal » à Jehanne. Jamais.
? Que faut-il dire, alors ?
La vérité. « Il est affreux », très bien. « Il me fait peur », encore mieux. Un bol qui fait peur, c’est un bol qui a quelque chose à dire.
> Celui-là me fait peur. #peur + | N’est-ce pas ? Il me suit du regard. Je le garde. Je ne lui tourne pas le dos.
> Celui-là est beau. | … *Elle s’assied.* Tu ne peux pas dire ça comme ça, sans prévenir, à une femme qui tient de la terre.
? Le bol qui fait peur va bien ?
@peur Il a fait fuir un voleur. Enfin, Guilhem. Il voulait l’échanger contre une louche. Il a posé la louche et il est parti sans parler.
Il est sur l’étagère du fond. La nuit, les autres se poussent un peu.
> Il lui faut un ami. + | J’en ai fait un. Il fait rire. Ensemble, ils sont tout à fait convenables.
> Vends-le. | À qui ? À quelqu’un qui l’aura mérité. Je tiens une liste. Elle est vide. C’est une belle liste.
? [n2] Qui t’a dit « pas mal », la première fois ?
Mon maître. J’avais seize ans, et un vase qui m’avait pris une lune entière. Il l’a tourné dans ses mains. « Pas mal. » Et il est allé dîner.
> Et le vase ? #vase + | Je l’ai cassé. C’est la seule fois où j’ai regretté. J’ai gardé un morceau. Il est au fond de ma poche. Il a les bords doux, maintenant.
> Quel imbécile. | Non. C’était un homme fatigué. Il avait faim. J’ai mis quinze ans à le comprendre.
! Elle garde dans sa poche un morceau du vase « pas mal ».
? [n3] Tu me montres le morceau ?
Tiens. Il est petit. Il est bleu. … Tu sais, quand je le regarde aujourd’hui, je me dis : « Il était beau, ce vase. »
> Refais-le. #refais + | Le même ? Avec des mains de trente-huit ans ? … Il sera différent. Il sera mieux. Il sera… Donne-moi cette terre.
> C’est toi qui avais raison. + | J’avais raison et j’ai tout cassé. C’est l’histoire de ma vie. Il me reste une très jolie collection de raisons.
? Et le vase bleu ?
@refais Il est au milieu de la table. Garin a dit « beau ». BEAU. Il l’a dit à la salière, mais je sais viser.
Il est dans ma tête. Il tourne. Ça suffit pour l’instant.
> Il est beau. + | Dis-le encore une fois. … Non, une seule, ça suffit. Il ne faut pas gâcher. J’en garderai un peu pour l’hiver.
> Il penche. | Évidemment qu’il penche. Il écoute.
! Le vase bleu est refait. Garin a dit : « Beau. »
= La terre
? C’est difficile, le tour ?
Non. La terre sait ce qu’elle veut. Le difficile, c’est de ne pas la contrarier.
> Je peux essayer ? #tour + | Mouille tes mains. Ferme les yeux. Appuie… moins. … Encore moins. Voilà. Tu as fait… un chapeau.
> Ça salit. | C’est la terre qui nous trouve sales. Elle est là depuis plus longtemps.
? Mon chapeau est cuit ?
@tour Il est cuit ! Je l’ai émaillé. Milo l’a porté toute la journée. Il le préfère à la casserole. Tu as inventé quelque chose.
Quel chapeau ? Ah, tu veux essayer ? Mouille tes mains.
> Je recommence. #tour2 + | Bien. La deuxième fois, on sait ce qu’on rate. C’est un progrès immense.
> Je m’en tiens là. | Sage. Certains s’arrêtent sur un chapeau et vivent très heureux.
? Tu fais quoi des ratés ?
Je les écrase, je les mouille, ils redeviennent terre. Rien n’est raté longtemps, chez moi.
> Ça marche avec les gens ? #gens + | Il faut les mouiller beaucoup. Mais oui.
> C’est triste. | C’est le contraire. C’est la seule matière qui te laisse recommencer sans faire la tête.
? Quelle est ta plus belle pièce ?
*Elle montre un petit bol avec deux empreintes de pouce au fond, un grand et un petit.* Milo avait trois ans. Il a voulu aider. Il a aidé.
> Tu ne le vendrais pas ? + | On m’a proposé une vache. Une VACHE. J’ai dit : « Ajoutez un pré. » Il est allé chercher le pré. J’ai fermé la porte à clef.
> Il est petit. | Lui aussi, il l’était. C’est justement ça qu’il y a dedans.
! Un bol avec le pouce de Milo, trois ans. Pas à vendre.
= Milo
? Ton fils veut être chevalier.
Il l’est. Il a une casserole. Il a une nappe. Il a sauvé trois fourmis ce matin. Que veux-tu de plus ?
> Je pourrais l’entraîner. #entraine + | … Toi ? Doucement, alors. S’il tombe, tu ne cours pas. Tu dis : « Bel atterrissage. »
> C’est dangereux. | Je suis sa mère. Je sais exactement à quel point c’est dangereux. Je compte les casseroles tous les soirs.
? Alors, cet entraînement ?
@entraine « Bel atterrissage. » Il me l’a répété toute la soirée. Il est tombé exprès onze fois. Merci. Et je te déteste un peu.
Il s’entraîne contre la porte. La porte gagne. Il la respecte beaucoup.
> Il a du courage. + | Il en a trop. Je lui en retire un peu chaque soir, avec un bain.
> Il a une bonne garde. | C’est l’anse. L’anse de la casserole. Ça équilibre.
? Il te demande où est son père ?
Oui. Je lui dis la vérité. Son père est parti faire le tour du monde. Il a dû prendre le grand. … Garin lui a appris à siffler. C’est comme ça qu’on remplit un trou : on siffle dedans.
> Il a de la chance de vous avoir. #chance + | On a surtout une très grande table. Même si c’est une enclume.
> Je suis là aussi. #la + | *Elle te met de la terre sur le nez.* Voilà. C’est officiel. C’est comme ça qu’on signe, chez nous.
! Milo n’a pas son père, mais il a un oncle qui siffle.
= Feu et feu [chez]
? Vous partagez la même cheminée ?
Un côté pour lui, un côté pour moi. Un jour, mon four a cuit son épée. Un autre jour, sa forge a fondu ma théière. On est quittes, et on boit dans des casseroles.
> C’est joli, ces deux couleurs. #couleurs + | Quand les deux flammes se touchent, il y a un orange qui n’existe nulle part. J’essaie de le faire en émail depuis huit ans.
> Séparez-les. | On a essayé. Il faisait froid des deux côtés.
? Tu as trouvé ton orange ?
@couleurs Hier soir. Une seule goutte. Au fond d’un raté. C’est toujours au fond d’un raté.
Je cherche. J’ai trouvé un brun, un rose, et une odeur.
> Montre ! + | Là. Penche-toi. … Voilà. C’est la couleur de quand tout le monde est rentré.
> Donne-lui un nom. #orange + | « Orange de sept heures du soir. » … Ou « soupe ». Milo dit « soupe ». On va dire « soupe ».
! Elle cherche la couleur qu’ont deux feux quand ils se touchent.
? [soir] Je peux rester un peu ?
Prends le tabouret. Pas celui de Garin, il s’en fabrique un par sentiment. Regarde le feu. Ne dis rien d’intelligent.
> … + | Voilà. C’était très bien. Tu vois, quand tu veux.
> Il est pas m… + | *Elle lève un sourcil et un vase.* … Il est « pas mouillé », tu allais dire. Bien rattrapé.
`
textes7.florimond=`
* [neuf] Ah ! Un visage à chanter ! Tourne-toi. De profil, c’est un alexandrin.
* [gagne] Tu as gagné ! J’avais préparé la version où tu perds. Elle était plus belle. Tant pis pour moi !
* [perdu] Ne pleure pas : les vaincus ont de bien meilleures chansons.
* [serie] Trois victoires ! Ça ne rime plus avec rien, c’est trop haut !
* [longtemps] Tu m’as manqué comme une consonne !
* [soir] Le soir, les mots sortent sans chapeau. Écoute-les passer.
* [cheval] « À cheval »… « cristal »… « régal »… « bocal » ! Non. Ne bouge pas. « Bocal » !
* [compagnon] {compagnon} a bâillé pendant mon refrain. C’est mon critique le plus juste.
* [n2] {nom} ! J’ai une moitié de chanson sur toi. La meilleure moitié ! L’autre n’existe pas.
* [n3] Avec toi, j’ose chanter faux. C’est là que je dis vrai.
~ mahaut Ma logeuse a éternué sur mon troisième couplet. Je l’ai gardé. Il a du souffle.
~ garin.malin Garin écrit ?! Tu n’as rien dit. J’ai deviné. Il a les mains de quelqu’un qui compte ses syllabes.
~ odile.muet Odile dit que je mets trop de fil dans mes phrases. Elle a coupé un adverbe. Ça tombe mieux.
= Une rime en « heaume »
? Tu cherches quoi, en marmonnant ?
Une rime. À « heaume ». Six ans que je la cherche. J’ai tout essayé : « pomme », « gomme », « bonhomme »…
> « Royaume » ? #royaume + | Tout le monde dit « royaume » ! C’est la rime des paresseux ! … Elle est très bien. Je suis fou de rage.
> « Fantôme » ? #fantome + | « Heaume »… « fantôme »… Oh. Tu viens de m’ouvrir une fenêtre. Il fait froid. C’est magnifique.
> Change de mot. | « Casque » ? Avec « masque » ? « Bourrasque » ? … Non ! On n’abandonne pas un mot parce qu’il est difficile !
? Et cette rime ?
@fantome J’ai un couplet ! « Sous son heaume, un fantôme / qui n’avait peur de rien… » Il me manque la suite. Et le début. Mais le milieu est là !
@royaume J’ai écrit « royaume ». J’ai rougi. Je l’ai barré. Je l’ai récrit. Le papier est troué.
Rien. J’ai failli mettre « saumon ». J’étais très bas.
> Chante-le ! + | Là ? Devant toi ? … *Il joue trois accords. Il s’arrête. Il a les yeux brillants.* La suite, demain.
> Finis-la, pour une fois. #finir | Finir ? Mais une chanson finie, elle s’en va ! Celles qui sont ouvertes restent avec moi, le soir.
! Il n’a jamais fini une chanson. Exprès, peut-être.
? Tu as peur de finir ?
@finir Tu as mis le doigt sur la corde. La grosse. Celle qui vibre longtemps.
La première chanson que j’ai finie, c’était un adieu. Elle a très bien marché. La personne est partie.
> Finis-en une qui dit « reste ». #reste + | « Reste »… ça rime avec « geste ». Avec « céleste ». Avec « zeste ». … Ne me parle plus. J’entends quelque chose.
> Je comprends. + | Alors tu me laisses mes points de suspension ? Tu es une belle personne…
! La seule chanson qu’il a finie disait adieu.
? [n3] Et la chanson « reste » ?
@reste Elle est finie. {nom}, elle est FINIE. Il y a un point au bout. Un vrai. J’ai attendu toute la nuit que quelqu’un parte. Personne n’est parti.
Elle a une fin. Je l’entends derrière la porte. Je n’ouvre pas encore.
> Chante-la-moi. + | *Il la chante. Elle est courte. Elle ne rime pas. Mahaut n’éternue pas une seule fois.*
> Et « heaume » ? + | Ah, « heaume » ! Je le garde pour la prochaine. Il faut bien que quelqu’un reste ouvert.
= Le loyer
? Tu paies ton loyer en couplets ?
Un par semaine ! Mahaut les accroche au-dessus des fougères. Elle dit que ça les fait pousser. Les fougères préfèrent les vers courts.
> Et si tu n’as rien ? #rien + | Alors je chante l’eau qui goutte. « Plic. Plac. » Elle a pleuré. C’était le pollen, mais elle a pleuré.
> C’est un bon loyer. | C’est cher ! Tu sais combien pèse un couplet, un dimanche soir ?
? Quel couplet as-tu payé, cette semaine ?
« Une fleur éternua / et le printemps recula. » C’est vécu.
> Elle a aimé ? + | Elle a éternué. Deux fois. C’est une ovation.
> C’est court. | C’était une petite semaine.
? Tu es bien, dans ta tourelle ?
Il y a du soleil, une fuite et vingt-six boulettes de papier. C’est le bonheur, avec un seau dessous.
> Lis-moi une boulette. #boulette + | « Heaume, pomme, chrome… » Non, pas celle-là. Celle-ci : « {nom} est passé. Il faisait beau. » C’est tout. Je l’ai jetée parce qu’elle était trop juste.
> Jette-les. | Elles sont jetées ! C’est leur place ! Elles y sont très heureuses !
= Le masque
? Tu es toujours gai ?
C’est mon métier ! Une plume, un sourire, un accord majeur. Sous la plume, il y a parfois un accord mineur. On ne le joue pas en public.
> Joue-le-moi. #mineur + | *Il pince une corde. Une seule. Elle dure très longtemps.* Voilà. C’était la semaine dernière.
> Garde le sourire. | Il est vissé. Merci de ne pas avoir tourné.
? Et l’accord mineur ?
@mineur Il va mieux. Tu sais ce qu’on fait d’un accord mineur ? On lui en met un majeur juste après. Il n’est pas moins triste. Il est moins seul.
Quel accord mineur ? Regarde ma plume !
> Je reviendrai l’écouter. + | La fenêtre de la tourelle grince. C’est ma sonnette.
> Belle plume. | N’est-ce pas ? Elle me coûte deux couplets par mois !
? Un conseil d’artiste ?
Si ça ne vient pas, marche. Si ça vient, cours. Et si on te demande ce que tu fais, dis : « Je finis. » C’est faux, mais ça rassure.
> Et toi, tu finis ? + | … Je termine, ça oui. Finir, j’apprends.
> Je m’en souviendrai. | N’en change pas un mot ! … Si, change « rassure ». Mets « rapièce ». Non. Si !
`
textes7.nine=`
* [neuf] Je ne répète jamais rien. Alors écoute bien, je ne le dirai qu’une fois par personne.
* [gagne] Tu as gagné, je l’ai su avant toi !
* [perdu] Tu as perdu ? Personne ne le sait. … Enfin, plus maintenant.
* [serie] Trois victoires ! J’ai dit cinq, pour arrondir.
* [longtemps] On disait que tu élevais des chèvres, au loin ! C’est moi qui le disais. J’ai arrêté hier.
* [matin] À huit heures, j’ai déjà quatre nouvelles et deux démentis.
* [soir] Le soir, les draps parlent. Ceux du héraut ronflent.
* [cheval] Il s’appelle comment ? Il est marié ? Il aime l’avoine ? C’est pour un ami.
* [compagnon] {compagnon} m’a tout raconté. Rien qu’avec les yeux.
* [n2] {nom}, toi, je te dis tout. Comme aux autres. Mais avec toi, je m’assieds.
* [n3] Je vais te dire une chose que je n’ai jamais dite. … Attends. Il faut que je la retrouve. Elle est tout au fond.
~ perrine.oies Il paraît que tu as peur des oies. C’est Perrine. Ce n’est pas moi. C’est moi, après Perrine.
~ goulven Le pêcheur a souri. SOURI. J’étais à quarante mètres, j’ai lâché ma lessive.
~ garde1 Hermine a dormi neuf heures. NEUF. J’ai lavé l’oreiller, je sais de quoi je parle.
= Je ne répète rien
? Quoi de neuf ?
Oh, moi, tu sais, je ne répète rien. Le boulanger dort debout, la sœur parle à ses casques, et Clarisse siffle dans son bain.
> Vraiment ? #encore + | Je n’en dirai pas plus. Clarisse siffle les FAUTES. Dans son BAIN.
> Ça ne me regarde pas. #sage | … Ça ne te… Mais alors, tu le ranges où, ce que tu ne sais pas ?
! Nine ne répète jamais rien. À personne. Plusieurs fois.
? Et sur moi, qu’est-ce qu’on dit ?
Que du bien ! Et un peu de travers. On dit que tu dors en armure. On dit que ton heaume est vide.
> Dis que c’est vrai. #legende + | OH. Oh, tu me laisses faire ? Demain, tu auras vaincu un ours. Avec une cuillère.
> Démens. | Démentir ? Je ne l’ai jamais fait. Ça s’étend comment, un démenti ? À l’envers ?
? L’ours à la cuillère, ça prend ?
@legende C’est devenu DEUX ours. Et une fourchette. Je n’y suis pour rien, c’est la rue du haut, ils exagèrent toujours.
Ça ? Rien. J’ai semé une petite graine de rien. On verra.
> Trois ours. + | Trois. Va pour trois. Mais il faudra marcher un peu plus large des épaules.
> Il faut arrêter. | On n’arrête pas un ours. Ni une rumeur. Surtout une rumeur d’ours.
? [n2] Tu inventes parfois ?
Je repasse. Il y a des nouvelles qui arrivent toutes froissées. Je les rends présentables.
> Tu n’as jamais fait de mal ? #mal + | … Une fois. J’ai dit que quelqu’un partait. C’était faux. Alors il est parti pour de bon. Depuis, je ne dis que des bêtises qui rendent plus grand.
> C’est un art. | Avec du savon.
! Elle ne lance plus que des rumeurs qui rendent les gens plus grands.
= La petite tunique
? Elle est à qui, la petite tunique ?
Oh, regarde, un oiseau !
> Nine. #tunique + | … Elle est à moi. J’avais deux ans. Elle était dans le panier, avec moi, au bord du lavoir. C’est tout ce qu’il y avait. Elle, et moi.
> Quel oiseau ? | Un… bleu. Il est parti. Avec la question.
? Qui t’a trouvée ?
@tunique La vieille Mathurine. Elle lavait. Elle a dit : « Tiens, celle-là n’est pas sale. » Elle m’a gardée. Je lave au même endroit. On ne sait jamais. Si quelqu’un repassait.
Regarde, un autre oiseau !
> Tu poses des questions pour ça. #pourca + | … Je demande à tout le monde d’où il vient. Tu n’avais pas remarqué ? Un jour, quelqu’un dira la bonne rivière.
> Mathurine était quelqu’un de bien. + | Elle disait : « On n’est pas perdu quand on est propre. » Je n’ai jamais bien compris. Mais je suis très propre.
! Nine a été trouvée à deux ans, près du lavoir.
? [n3] Tu cherches encore la rivière ?
@pourca Moins. L’autre jour, j’ai raconté la ville à une voyageuse. Tout : qui aime qui, qui ronfle, qui fait semblant. Elle m’a dit : « Vous êtes d’ici, vous. » … J’ai répondu : « Oui. » C’est sorti tout seul.
Un peu. Par habitude. Comme on regarde si on a ses clefs.
> Tu es d’ici. + | Répète-le. Non, attends, j’appelle Bertrande. Bertrande ! Répète-le devant Bertrande !
> Et la tunique ? + | Je la laverai toujours. Mais je ne la mets plus à la fenêtre. Elle n’attend plus personne. Elle sèche.
= Bertrande
? Vous vivez ensemble ?
Elle porte l’eau, je la salis. C’est un mariage d’intérêt. Elle ne parle pas, je complète. À nous deux, on fait une personne qui parle normalement.
> Elle va bien ? #bertrande + | Elle a souri en remplissant un seau chez le forgeron. J’ai compté les seaux. Il en fallait DEUX. Elle en a rempli CINQ.
> Vous vous disputez ? | Une fois par an. Je crie, elle hoche la tête, j’ai tort. C’est rapide.
? Elle et le forgeron ?
@bertrande Je ne dirai RIEN. … Il a acheté une NAPPE. J’en mourrai. Une nappe à carreaux. Je l’ai lavée. Elle était déjà propre.
Quel forgeron ? Qui a parlé d’un forgeron ? Moi ? Il fait chaud, non ?
> Garde celui-là. #garde + | Le garder ? Pour toujours ? … D’accord. Pour elle. Mais il va falloir que tu viennes souvent, pour que je puisse ne pas te le dire.
> Dis-le à tout le monde ! | Non. … Tu as entendu ? J’ai dit « non ». Moi. Je dois m’asseoir.
! Pour Bertrande, Nine garde un secret. Un vrai.
= Le linge parle
? Qu’est-ce que le linge t’apprend ?
Tout ! La manche mordillée : inquiet. Le mouchoir plié en huit : amoureux. La chaussette seule : chevalier.
> Et mes affaires à moi ? #affaires + | Tes cols sont usés devant. Tu baisses la tête quand on te félicite. Il ne faut pas.
> C’est effrayant. | C’est propre.
? Et cette semaine ?
@affaires Ton col est moins usé. Tu commences à relever la tête. J’ai mis un peu d’amidon, pour t’aider.
Tu as mangé une tarte aux prunes. Mardi. Debout. Tu regardais ailleurs.
> Merci, Nine. + | De rien. Ça, tu vois, je ne l’ai dit à personne. On garde les bonnes choses au frais.
> Je vais laver moi-même. | Sacrilège ! … Tu ne sais même pas qu’on lave les secrets à l’eau froide.
? Le linge ment, parfois ?
Jamais. Les gens, oui. Une chemise, non. C’est pour ça que je préfère les chemises.
> Tu m’apprends à lire ? #lire + | Alors, première leçon : un bouton recousu à la va-vite, c’est quelqu’un qui vit seul. Deuxième leçon : invite-le à dîner.
> Moi, je préfère les gens. | Moi aussi. Ne le dis pas aux chemises.
`
//@@ potins.js
'use strict'
// Suite et fin des causeries : la savante, l'ancien champion, la porteuse d'eau, le colporteur, la fleuriste, et tous les voisins.
Object.assign(conges7,{
 aldric:['Odile m’appelle. Elle a l’air… rouge. Ou verte.','Je file, j’ai un velours qui respire.'],milo:['Je dois sauver un pont !','Mère m’appelle. Un chevalier obéit à sa mère.'],aubry:['Je… *Il dort.*','Le four. Bonne nuit. Bonjour.'],thibaud:['Un camembert n’attend personne.','File, tu vas prendre l’odeur.'],martin:['Je… oui. Bon. Voilà. Au revoir.','Les chevaux ont faim. C’est plus simple.'],
 tibere:['Ceci est la fin du chapitre.','La suite est déjà écrite. Ne la lis pas.'],clarisse:['Temps ! Fin de la conversation. Score nul.','*Coup de sifflet.*'],lison:['Le chat a pris la fuite ! Pour de vrai !','J’ai la revanche à préparer.'],pernelle:['Une planche m’attend. Elle a l’air sûre d’elle.','Je retourne couper. Une fois et demie.'],safiya:['Un bateau arrive. Il sent la cannelle.','Reviens avec une histoire. J’ai du poivre.'],
 yann:['J’ai une caisse. Deux. Enfin, des caisses.','Je dois y aller. Pardon. Merci. Pardon.'],maelle:['La marée tourne. Mon estomac aussi.','À la prochaine bordée !'],brune:['En garde. … Non, au revoir. L’habitude.','C’est tout. Tiens ton coude.'],ondine:['Table quatre ! J’arrive !','Je te sers la suite plus tard.'],groslouis:['Rang suivant.','Hum. Je perds une maille.'],sibylle:['Théophraste a faim. Ou moi.','Je dois remuer. Cent tours. Pas quatre-vingt-dix-neuf.']})
Object.assign(cadeaux7,{
 aldric:['Un ruban rouge','Il est rouge. Très rouge. Tu ne trouves pas ? *Il est vert.*'],milo:['Un brevet de chevalier en second','Je l’ai écrit avec un charbon. Il y a deux fautes, mais elles sont à moi.'],aubry:['Un petit pain en forme de lune','Je l’ai fait en dormant. C’est mon plus réussi.'],thibaud:['La clef de la cave','Elle n’ouvre rien. Mais elle sent bon. C’est l’essentiel, pour ceux qui sentent.'],martin:['Un crin d’Orage','Il te l’a… Enfin, il l’a perdu. Mais il regardait dans ta direction.'],
 tibere:['Une page arrachée','C’était la page où tu perdais. J’ai décidé qu’elle n’irait pas dans le livre.'],clarisse:['Un carton blanc','Il n’existe dans aucun règlement. Il veut dire : « Très beau geste. » J’en ai fabriqué un seul.'],lison:['Une moustache de Moustique','Il l’a perdue tout seul ! Ça porte bonheur. Sauf aux souris.'],pernelle:['Une cale','C’est ce que je réussis le mieux. Pour tout ce qui boite, chez toi.'],safiya:['Trois grains de l’épice sans nom','Ils n’ont pas encore de nom. Goûte, et dis-moi ce que tu vois. C’est comme ça qu’on baptise.'],
 yann:['Un marque-page brodé','C’est… une vague. Elle est pas droite. C’est une vague. Voilà. Tiens.'],maelle:['Un caillou parfaitement stable','La seule chose de la terre ferme qui ne bouge pas. Je te le confie. Je n’en ai plus besoin.'],brune:['Une page du registre','C’est la tienne. « Dette annulée. » Lis bien : annulée. Je n’ai jamais écrit ça.'],ondine:['Un verre à ton nom','Je sais enfin ce que tu bois. Ce n’est pas ce que tu commandes. Tu vois ?'],groslouis:['Une paire de moufles','Elles sont grandes. C’est ma taille de tendresse.'],sibylle:['Une fiole de « presque rien »','C’est de l’eau. Et du temps. Ça guérit plus de choses qu’on ne croit.']})
textes7.ysee=`
* [neuf] Oh, pardon ! J’ai cru que tu étais un poteau. Tu as une très belle voix, pour un poteau.
* [gagne] Tu as gagné à l’heure exacte où passait Véga. Je ne dis pas que c’est lié. Je le note.
* [perdu] Même les étoiles tombent. On fait des vœux dessus, figure-toi.
* [longtemps] Te revoilà ! Ta période est de plusieurs jours. Comme les comètes.
* [nuit] Chut. Regarde. Là-haut. Non, à gauche. Non, ça, c’est Eudes avec une lanterne.
* [soir] Encore vingt minutes avant la première étoile. J’ai mis ma soupe au feu ! … Il y a deux jours.
* [compagnon] {compagnon} regarde le ciel aussi. On se comprend.
* [n2] {nom} ! J’ai écrit ton nom dans la marge d’un nuage.
~ tibere Tibère a écrit que tu viendrais. Il l’écrit de tout le monde. Tôt ou tard, il a raison.
~ garde1.compte Hermine en trouve quatre mille cent douze. Moi, quatre mille cent quinze. La guerre est déclarée.
= Quatre mille cent quinze
? Tu comptes les étoiles ?
Quatre mille cent quinze. Hermine, du guet, en compte quatre mille cent douze. Il m’en manque trois. Ou elle en a trois de trop peu.
> Qui a raison ? #compte + | La rigueur voudrait que je dise « nous vérifierons ». La vérité, c’est que je veux que ce soit moi.
> Quelle importance ? | Trois étoiles ! Imagine qu’on dise à trois personnes : « Vous ? Oh, on arrondit. »
? Et les trois étoiles ?
Elles clignotent. Elles se déplacent. L’une s’est posée sur mon nez.
> Des lucioles ? #lucioles + | … Des. Lucioles. *Elle ôte ses besicles, les essuie, les remet.* Ne le dis pas à Hermine. … Si, dis-le-lui. Elle va être insupportable.
> Des étoiles filantes. | Qui reviennent ? Avec des pattes ?
? Tu l’as dit à Hermine ?
@lucioles Elle a ri. HERMINE. Elle a RI. Puis elle a dit : « On les compte quand même. » On compte ensemble, maintenant. On en trouve quatre mille cent douze, plus trois amies.
J’ai préparé un discours. Vingt pages. Sur l’humilité. J’en suis très fière.
> C’est beau. + | C’est exact. Et c’est beau. Ça arrive rarement en même temps.
! Les trois étoiles en trop étaient des lucioles.
= Les murs
? Tu t’es cognée ?
Le mur était en avance. Je lis en marchant. Le monde n’a pas été corrigé en conséquence.
> Lis assise. | J’ai essayé. Je m’assieds à côté des chaises.
> Je te guide. #guide + | Oh. … C’est agréable. Je peux lire tout haut ? « À l’est, la Lyre… » Marche ? Quelle m… ah. Cette marche.
? Je te guide encore ?
@guide Volontiers ! Hier, j’ai traversé la fontaine. Le chapitre était passionnant. Les pieds, moins.
Non, je tente seule. J’ai peint le mur en jaune. Je me cogne dans du jaune, maintenant.
> Baisse les yeux, parfois. + | J’ai essayé. J’ai vu des pavés magnifiques. J’ai trébuché sur la tristesse de ne pas les avoir vus avant.
> Un casque ? + | Isaure m’en prête un. Je lis par la fente. Une ligne à la fois. C’est une excellente discipline.
= La marmite
? Ça sent le brûlé, non ?
LA SOUPE ! … Ah non. La soupe, c’était mardi. Ça, c’est ma manche.
> *Éteindre la manche* #manche + | Merci. Tu as des réflexes de duel. Moi, j’ai des réflexes de calendrier.
> Mange dehors. | Bonne idée. Où est la porte, déjà ?
? Tu as mangé, aujourd’hui ?
J’ai lu un livre de cuisine. Ça compte pour moitié.
> Tiens, une brioche. #brioche + | Pour moi ? … Elle a la forme d’une nébuleuse. *Elle la dessine. Puis elle la mange. Puis elle dessine le trou.*
> Tu exagères. | Je mesure. C’est différent. Tibère, lui, exagère. Très bien, d’ailleurs.
= Là-haut
? Qu’est-ce que tu cherches, là-haut ?
Une étoile que mon grand-père a vue une fois. Il l’a dessinée sur mon berceau. Personne d’autre ne l’a jamais trouvée.
> Il l’a peut-être inventée. #inventee | C’est l’hypothèse la plus probable. … C’est aussi la plus belle, tu sais.
> On va la trouver. #trouver + | « On » ? Tu as dit « on ». Attends, je change le titre du cahier.
? Et l’étoile de ton grand-père ?
@trouver Cahier « Ysée et {nom} », page douze : rien. Page treize : rien, mais à deux. C’est un progrès considérable.
@inventee J’ai retrouvé le dessin. Au dos, il y a écrit : « Pour qu’elle lève la tête. » … Tu avais raison. Il a inventé l’étoile. Il a eu raison aussi.
Je cherche. C’est une occupation très stable, chercher.
> Continue. + | Bien sûr que je continue. Une étoile, ça ne se trouve pas. Ça se mérite, le nez en l’air et les pieds dans la fontaine.
! Elle cherche une étoile dessinée sur son berceau.
`
textes7.anselme=`
* [neuf] Approche, jeunesse. J’ai vaincu le Géant de Montrond. Il faisait trois mètres. Quatre, les jours de pluie.
* [gagne] Belle victoire ! La mienne, au même âge, a duré neuf heures. Neuf ! … Une.
* [perdu] J’ai perdu quarante-deux fois. Ça, tu vois, je ne l’ai jamais exagéré.
* [serie] Trois ! Je te cède mon banc. Une minute. Montre en main.
* [longtemps] Gustave a demandé de tes nouvelles. Il l’a fait avec la tête, comme ça.
* [soir] Le soir, mes genoux racontent mieux que moi.
* [compagnon] {compagnon} et Gustave se regardent. On dirait deux ministres.
* [n2] {nom}, viens. Avec toi, je raconte la vraie version. Elle est plus courte.
~ clarisse Ma fille m’a sifflé parce que j’ai repris du dessert. « Récidive », elle a dit.
~ lison Lison m’a battu aux billes. Loyalement. C’est très humiliant, la loyauté.
= Le Géant de Montrond
? Raconte le Géant.
Trois mètres ! Une massue en chêne ! Avec encore des feuilles ! Je l’ai regardé dans les yeux.
> À trois mètres ? #hauteur | J’étais… sur un cheval. Sur un tonneau. Sur un cheval, sur un tonneau.
> Et alors ? #alors + | Alors il a eu peur ! Il est tombé de tout son haut ! Ça a pris un moment.
? Encore le Géant ?
@hauteur Il faisait deux mètres. J’étais debout sur un banc. Voilà. Tu ne laisses rien passer.
Quatre mètres ! Et il crachait du feu ! Non ? Un peu ? De la fumée, alors.
> La vraie histoire. #vraie + | … Il s’appelait Bertin. Un mètre quatre-vingts. Il avait plus peur que moi. On s’est regardés, on a tremblé ensemble, et j’ai glissé. Je lui suis tombé dessus.
> Cinq mètres ! | CINQ ! Voilà quelqu’un qui sait écouter !
? [n2] Et Bertin ?
@vraie On s’écrit. Trente-huit ans qu’on s’écrit. Il raconte à ses petits-enfants qu’il a été vaincu par un colosse. Un COLOSSE. Moi ! On se fait grandir l’un l’autre. C’est ça, un bon adversaire.
Quel Bertin ? Ah… On t’a parlé de Bertin. C’est Gustave. Il parle trop.
> C’est plus beau que le géant. + | Tu trouves ? … Ne le dis pas à Lison. Elle a encore l’âge des quatre mètres.
! Le Géant s’appelait Bertin. Ils s’écrivent depuis trente-huit ans.
= Gustave
? C’est ton pigeon ?
C’est mon témoin. Il était là le jour de ma dernière victoire. Enfin, son grand-père.
> Bonjour, Gustave. #gustave + | Il incline la tête ! Il ne fait ça que pour les champions. Et pour les miettes.
> Il te fait dessus. | Il me décore.
? Que pense Gustave de moi ?
@gustave Il dit que tu tiens ta garde trop basse, et que tes miettes sont excellentes.
Il réserve son jugement. C’est un oiseau de procédure.
> Dis-lui merci. + | Rrrou. … Il dit : « Rrrou. » C’est intraduisible. C’est très beau.
? Il ne s’envole jamais ?
La fenêtre est toujours ouverte. Il fait le tour de la place et il revient. C’est ça, la fidélité : une fenêtre ouverte et quelqu’un qui rentre.
> Tu parles de Gustave ? #enfants + | Je parle de ma fille. Je parle de Lison. Je parle de Gustave. À mon âge, on fait des phrases qui servent trois fois.
> Il est gros. | Il est majestueux !
= La coupe
? Tu as gagné une coupe ?
La Grande Coupe ! J’ai bu mon café dedans pendant trois ans. Clarisse a dit : « Papa, c’est de l’étain. » J’ai dit : « C’est de la gloire. » Elle a mis une marguerite dedans.
> Elle est mieux ainsi. #marguerite + | … Oui. La gloire, ça fuit. L’eau, non.
> Reprends-la ! | Pour le café ? Il avait un goût de fer. C’était infect. C’était magnifique.
? [n3] De quelle victoire es-tu fier, pour de vrai ?
Aucune. D’une troisième place. Ma femme était dans les tribunes. J’ai perdu, j’ai ôté mon heaume, elle a ri. Elle a dit : « Enfin, on voit ta tête. » On s’est mariés au printemps.
> C’est ta plus belle histoire. + | Je ne la raconte jamais. Je n’ai rien à y ajouter. C’est à ça qu’on reconnaît les vraies.
> Et la coupe ? + | La coupe, c’était l’année d’après. Elle n’est pas venue, elle avait la grippe. J’ai gagné devant personne.
! Sa vraie victoire : une troisième place, et le rire de sa femme.
`
textes7.bertrande=`
* [neuf] Soif ? Non ? Tu auras soif. Tout le monde a soif.
* [gagne] Gagné. Bois quand même.
* [perdu] Perdu. Tiens. De l’eau. Ça ne console pas. Ça rince.
* [longtemps] J’ai porté neuf cents seaux depuis. Tu n’étais au bout d’aucun.
* [matin] Premier seau pour la boulangère, deuxième pour le forgeron. … Le troisième aussi.
* [cheval] Il boit un seau et demi. Le demi, c’est pour jouer.
* [n2] {nom}. *Elle pose ses seaux.* Tu vois. Je les ai posés.
~ garin.bertrande Il t’a parlé de dix heures ? … J’y passe parce qu’il fait chaud. Chez lui. C’est tout.
~ nine.garde Nine ne me dit pas quelque chose. NINE. Qu’est-ce qui se passe ?
= Deux seaux
? C’est lourd ?
Un seau, c’est lourd. Deux, ça s’équilibre. C’est ce que je dis aux gens seuls.
> C’est une belle phrase. #phrase + | C’est une palanche. Mais si tu veux.
> Je peux essayer ? #essai + | Tiens. Droit. Respire. … Tu as arrosé trois personnes. C’est bien, pour un début.
? Je réessaie, avec les seaux ?
@essai Tu as arrosé une seule personne. Et c’était Eudes. Il avait besoin de se réveiller.
Tiens. Le dos droit. Regarde loin. L’eau suit les yeux.
> J’ai compris ! + | Ne pas regarder les seaux. Voilà. Dix ans d’apprentissage. Tu as mis dix minutes. Je suis un peu vexée.
> Trop dur. | Oui.
? Tu portes combien de seaux par jour ?
Cent soixante. Le cent soixante et unième, je le verse sur mes pieds. C’est ma paie.
> Tu mérites mieux. #mieux + | Mieux que de l’eau fraîche sur les pieds ? Tu n’as jamais eu chaud aux pieds, toi.
> C’est énorme. | C’est la soif des autres qui est énorme. Moi, je marche.
= Nager
? Tu dois bien nager, toi.
*Elle regarde le puits. Elle regarde ses pieds.* L’eau, je la porte. Elle ne me porte pas.
> Tu ne sais pas nager ? #nager + | Personne ne le sait. Une porteuse d’eau. Avoue que c’est drôle. … Ris pas trop fort.
> Moi non plus. #pareil + | Ah bon ? … Ah bon. *Elle a l’air de quelqu’un qui vient de poser deux seaux.*
! Bertrande ne sait pas nager.
? Tu voudrais apprendre ?
@pareil À deux, alors. Toi d’un côté, moi de l’autre. Ça s’équilibre.
@nager Goulven dit qu’il suffit de ne rien dire et de flotter. Il dit ça de tout.
L’eau, c’est fait pour être dans quelque chose.
> On commence par les pieds. #pieds + | Demain. À la fontaine. Avant tout le monde. … Si je crie, tu dis que c’est le héraut.
> Tu flotteras très bien. | Tu dis ça parce que je suis large.
? Et cette leçon ?
@pieds J’ai mis la tête sous l’eau. J’ai ouvert les yeux. C’était bleu partout. Quarante ans que je la porte, et je n’avais jamais regardé dedans.
Les pieds, ça va. Le reste réfléchit.
> C’était comment ? + | Silencieux. Et léger. *Elle sourit.* La prochaine fois, j’emmène Garin. Il rouillera. Tant pis.
! Elle a ouvert les yeux sous l’eau, et tout était bleu.
= Dix heures
? Tu t’arrêtes longtemps, à la forge.
L’eau prend son temps. À verser.
> Cinq seaux ! #cinq + | … C’est une grande forge. … C’est un petit homme. Non. C’est un grand homme. Verse-toi un verre et tais-toi.
> Bien sûr. | *Elle change la palanche d’épaule. Elle est toute rouge. C’est le soleil.*
? Il t’a parlé, le forgeron ?
@cinq Il a dit : « Il y a une nappe. » J’ai dit : « Bon. » Tu crois que c’était une invitation ?
« Hm. » Il a dit « Hm ». Mais dans l’autre sens. Vers le haut.
> C’était une invitation ! + | … Il faut que je lave quelque chose. Moi. Il faut que je ME lave. J’ai de l’eau, au moins.
> Demande-lui. | Je lui demanderai demain. À dix heures. À neuf heures cinquante-huit.
`
textes7.guilhem=`
* [neuf] Approche, approche ! Une louche ? Un ruban ? Une louche avec un ruban ?
* [gagne] Victoire ! Pour toi, moitié prix ! Le double pour les autres !
* [perdu] J’ai justement un onguent contre la défaite ! C’est de la moutarde. Ça occupe.
* [longtemps] Un voyage ? Raconte ! J’ai déjà vendu ta place dans la file, mais raconte !
* [cheval] Je te l’échange contre quatre casseroles. Cinq ? Cinq ET la louche ?
* [compagnon] {compagnon} a mis le nez dans le sac « pas à vendre ». Il a du goût.
* [n2] {nom} ! À toi, je dis quand c’est de la camelote. C’est de la camelote.
~ pernelle Pernelle a calé son lit avec mes cuillères. Je dors au-dessous. Ça grince en rythme.
~ perrine.oubli Le sac de Perrine ? C’était un chapeau superbe. Il avait un peu le goût de beurre.
= Tout à vendre
? Qu’est-ce que tu vends ?
Tout ! Sauf ça. Et ça. Et ça non plus. Le reste, c’est moche, je te le laisse à moitié prix.
> Et dans ce sac-là ? #sac + | Celui-là ? Rien. Des vieilleries. Pas à vendre. *Il s’assied dessus.*
> Une louche, alors. | Ah ! … Non, attends. Pas celle-ci. On a fait trois frontières ensemble.
? Tu as vendu quelque chose, aujourd’hui ?
Une cuillère ! À moi-même. J’ai négocié ferme. Je me suis eu.
> Tu ne veux pas vendre. #garder + | … Chut ! C’est mauvais pour les affaires. Quand on aime les choses, on fait un très mauvais marchand. Mais un excellent dos.
> Baisse les prix. | Je les baisse ! Et quand quelqu’un s’approche, je les remonte. C’est un réflexe.
? Qu’est-ce qu’il y a dans le sac ?
@sac Une toupie qui boite, un gant d’enfant, une boîte à musique muette. Chaque fois que j’ai quitté un endroit où on m’avait dit « reste », j’ai pris une petite chose. Pour me souvenir que j’aurais pu.
Pas à vendre ! C’est écrit dessus !
> Et ici, on t’a dit « reste » ? #reste + | … Pernelle, oui. Enfin, elle a dit : « Ton lit est de travers, mais il est à toi. » C’est la plus belle phrase qu’on m’ait dite. Et il est VRAIMENT de travers.
> C’est triste. | Non, non ! C’est lourd. C’est différent. Ça se porte.
! Dans le sac « pas à vendre » : tous les endroits où on lui a dit « reste ».
? [n3] Tu repars bientôt ?
@reste J’ai refait mon sac. Je l’ai défait. Je l’ai refait. Puis j’ai planté un clou dans le mur, et je l’ai accroché. Un clou, {nom}. C’est la première fois que je plante un clou.
Dès demain. Je le dis tous les jours. C’est très long, demain.
> Il tient, ce clou ? + | De travers. Pernelle a dit qu’il était parfait. On va bien ensemble, tous les trois : elle, le clou et moi.
! Il a planté un clou. Il reste.
= Les cuillères presque droites
? Elles sont tordues, tes cuillères.
« Presque droites » ! C’est la marque. Je les taille le soir. La lune bouge. La cuillère suit.
> J’en prends une. #cuillere + | Tu… vraiment ? Pour manger ? Personne ne l’a jamais fait. Tu dois tourner la tête un peu. Voilà. C’est convivial.
> Prends un étau. | Alors elles seraient droites, et ce serait des cuillères. Tout le monde en fait, des cuillères.
? Ma cuillère fuit.
@cuillere C’est pour refroidir la soupe ! … Je viens de l’inventer. Attends, je le note. « Cuillère refroidissante. » Je double le prix.
Laquelle ? Je ne t’en ai pas vendu ! Tu en voulais une ?
> Elle me plaît quand même. + | *Il ouvre la bouche. Il la referme.* C’est la première fois que quelqu’un revient. D’habitude, c’est moi qui pars.
= La route
? C’est loin, là où tu es allé ?
Le plus loin, c’était une auberge sans porte. On entrait par la fenêtre. La patronne disait que ça triait les gens.
> Encore une ! #histoire + | Une ville où l’on paie en saluts. J’ai acheté un âne en m’inclinant. J’ai eu mal au dos trois mois. Le mien, pas celui de l’âne.
> C’est vrai, ça ? | Bien sûr. À trois mots près. Je ne dirai pas lesquels.
? Et le plus bel endroit ?
Une colline. Il n’y avait rien. Un banc. Quelqu’un avait gravé : « Assieds-toi, tu es arrivé. » J’ai obéi. J’ai pleuré. Puis il a plu et j’ai vendu un parapluie.
> À qui, s’il n’y avait personne ? + | À moi. Je t’ai dit : je suis mon meilleur client.
> Tu y retourneras ? + | Pas besoin. J’ai copié la phrase. Elle est sous mon lit. Pernelle a cru que c’était un défaut du bois.
`
textes7.mahaut=`
* [neuf] Bonj… a… atchoum ! Pardon. C’est toi ou c’est le mimosa.
* [gagne] Une victoire ! Il te faut du laurier ! … a… tchoum ! Prends-le vite.
* [perdu] Tiens, une pensée. C’est une fleur. C’est aussi une pensée.
* [longtemps] Les pivoines t’ont attendu. Elles ont tenu jusqu’à hier.
* [matin] Le matin, elles me disent bonjour. Et moi, j’éternue. C’est notre dialogue.
* [soir] Le soir, le pollen se couche. Je respire par le nez. C’est grisant.
* [compagnon] {compagnon} a mangé un œillet. Il a choisi le plus cher.
* [n2] {nom}, sens-moi ça ! Et dis-moi. Moi, je ne peux pas.
~ florimond.reste Il a fini une chanson. J’ai pleuré. Ce n’était PAS le pollen.
~ ysee Ysée a arrosé mon étal en regardant le ciel. Pendant une heure. Les tulipes nagent.
= Atchoum
? Tu es enrhumée ?
Allergique. Aux fleurs. … Vas-y, ris. Tout le monde rit. C’est de famille : mon père était pêcheur et il avait le mal de mer.
> Change de métier. #metier | Et quitter mes fleurs ? Pour un nez ?
> C’est de l’amour. #amour + | Voilà ! C’est exactement ça ! De l’amour qui coule un peu.
! La fleuriste est allergique au pollen.
? Sibylle n’a pas de remède ?
Trois ! Le premier me fait dormir. Le deuxième me fait chanter. Le troisième marche très bien, mais je ne vois plus les couleurs.
> Garde les couleurs. #couleurs + | C’est ce que j’ai répondu. Avec un mouchoir.
> Prends le deuxième ! | Florimond m’a suppliée d’arrêter. FLORIMOND.
? Tu n’as jamais senti une rose ?
@amour Une fois. À six ans, avant que ça commence. Je m’en souviens comme d’une chambre. Je suis fleuriste pour y retourner.
Avec les doigts. Une rose, au bout des doigts, ça sent très bien.
> Je peux te la décrire. #decrire + | Tu ferais ça ? … *Elle ferme les yeux pendant que tu cherches tes mots.* « Un peu comme une porte qui s’ouvre. » Oh. Oui. C’est elle.
> C’est dommage. | C’est mieux que ça. C’est un but.
! Elle a senti une rose à six ans. Une seule.
? [n3] Et la rose noire, sous cloche ?
@decrire Je la prépare depuis onze ans. Sans pollen. Rien que du parfum. Elle s’ouvre le mois prochain. J’ai peur, {nom}. Et si la chambre avait changé ?
C’est une expérience. Onze ans. N’éternue pas dessus. C’est mon travail.
> Je serai là. + | Alors viens tôt. Et si je pleure, ne me tends pas de mouchoir. Pour une fois, ce ne sera pas la peine.
> Elle sera belle. + | Elle est noire, elle penche, elle a une épine de travers. Elle est à moi. Bien sûr qu’elle sera belle.
! La rose noire n’a pas de pollen. Onze ans de travail.
= Le langage des fleurs
? Que veut dire une rose rouge ?
« Je t’aime. » La jaune : « Je suis jalouse. » L’ortie : « Tu as oublié mon anniversaire. »
> Fais-moi un bouquet. #bouquet + | Pour toi ? Du houx, du courage et un peu de travers. … Voilà. C’est toi. Ça pique et ça sent bon.
> Et le chardon ? | « Approche quand même. » C’est ma préférée.
? Quelqu’un t’a déjà offert des fleurs ?
… À une fleuriste ? Personne n’ose. On dit : « Elle en a déjà plein. »
> *Lui offrir une pâquerette* #paquerette + | *Elle ne dit rien pendant très longtemps. Elle n’éternue même pas.* … Elle vaut trois sous. Je ne l’échangerais pas contre la boutique.
> C’est logique. | C’est très logique. C’est ce qui est triste.
! Personne n’offrait de fleurs à la fleuriste. Jusqu’à toi.
= Le barde du dessus
? Florimond est un bon locataire ?
Il paie en couplets, il laisse couler l’eau et il ne finit rien. J’ai une fougère qui ne pousse qu’en l’écoutant. Je ne peux pas le mettre dehors. C’est pour la fougère.
> Pour la fougère, hein. #fougere + | Parfaitement. … Elle s’appelle Clémentine. Elle l’aime beaucoup.
> Augmente le loyer. | À deux couplets ? Il en mourrait. Moi aussi.
? Clémentine va bien ?
@fougere Elle a fait une feuille en forme de cœur. Je l’ai coupée. Je l’ai mise dans un livre. Je n’ai rien dit à personne. Et surtout pas au plafond.
Qui est Clém… Ah ! Tu as parlé à la fougère.
> Le plafond a des oreilles. + | Le plafond a un luth. C’est bien pire.
`
textes7.aldric=`
* [neuf] Bienvenue ! Admire ce rouge ! *Il montre un coupon vert.*
* [gagne] Ta victoire m’a inspiré une couleur. « Sang de champion. » *C’est du turquoise.*
* [perdu] Il faut du bleu, pour se consoler. Tiens. *C’est du orange. C’est très consolant.*
* [soir] Le soir, toutes les étoffes sont grises. C’est mon heure préférée. Je suis à égalité.
* [n2] {nom}, touche ça. Ferme les yeux. Les couleurs, c’est pour les gens pressés.
~ odile Ma femme m’a offert une cape. Bleue. Magnifique. Personne n’ose me contredire.
= Les couleurs
? C’est du vert, ça, non ?
Du vert ? Ça ? … *Il baisse la voix.* C’est du vert ?
> Un très beau rouge. #rouge + | Ah ! Tu m’as fait peur. … Merci. Merci d’avoir hésité avant de le dire.
> Oui, vert. #vert + | … Vingt ans. Je me disais bien que Colas faisait une tête.
? Tu sais, pour les couleurs ?
@vert Je le sais depuis toujours. Le monde est en deux teintes : ce qu’Odile porte, et le reste.
@rouge Je me doute. Les clients clignent des yeux. Mais elle, elle se donne tant de mal pour que je ne le sache pas…
> Elle fait semblant pour toi. #semblant + | Et moi, je fais semblant pour elle. Vingt et un ans qu’on se protège du même secret. C’est la plus belle étoffe que je connaisse.
> Dis-le-lui. | Et lui enlever ce plaisir ? Elle reteint la nuit ! En chaussettes ! Je l’entends chanter !
! Aldric sait qu’il confond les couleurs. Odile ne sait pas qu’il sait.
? Odile teint toujours la nuit ?
@semblant J’ai laissé un coupon exprès, hier. Très faux. Elle a chanté deux heures. Je me suis endormi le plus heureux des hommes.
Qui teint ? Personne ne teint. Dors.
> Vous êtes merveilleux. + | Nous sommes assortis. C’est mon métier.
= Le toucher
? Comment reconnais-tu un tissu ?
Le velours ronronne. La soie s’enfuit. Le lin te serre la main. La laine te demande si tu as mangé.
> Et ma cape ? #cape + | *Il la frotte entre deux doigts.* Elle a eu peur, récemment. Et elle est restée. Bonne cape.
> Et le cuir ? | Le cuir ne dit rien. Il a déjà tout dit quand il était vache.
? Tu rêves en couleurs ?
En textures. Cette nuit, j’ai rêvé d’un nuage. C’était de l’alpaga.
> J’aimerais voir ça. + | Ferme les yeux. Tends la main. … Voilà. C’est le chat. Mais tu as compris l’idée.
> C’est curieux. | C’est doux.
= Trois écharpes
? Pourquoi trois écharpes ?
Trois rouges exactement pareils ! Je ne sais pas choisir. *L’une est verte, l’autre est prune.*
> Exactement pareils. #pareils + | Tu vois ! Toi, au moins ! Les gens me sourient toute la journée. Ça doit être la coupe.
> Tu n’as pas chaud ? | Horriblement. L’élégance, c’est une fièvre.
? Tu m’en donnerais une ?
@pareils La rouge ? Tiens. … Attends, laquelle est la… Choisis, toi. Et ne me dis pas pourquoi tu as ri.
Ah non. À trois, elles se parlent.
> Je prends la rouge. + | Excellent choix. Garde-la bien. Et si quelqu’un te dit qu’elle est verte… offre-lui un verre.
`
textes7.milo=`
* [neuf] HALTE ! Mot de passe ? … Il n’y en a pas. Mais fallait demander.
* [gagne] JE LE SAVAIS ! J’aidais, de loin ! Je frappais en même temps !
* [perdu] C’est pas grave. Moi, hier, j’ai perdu contre une porte.
* [cheval] IL EST GRAND ! Je peux monter ? Dessous, alors ? À côté ?
* [compagnon] {compagnon} est mon écuyer, maintenant. Il a pas dit non.
* [n2] {nom} ! On fait un duel ? Je te laisse mille points d’avance ! Non, cent !
~ lison Lison triche. Elle gagne. C’est comme ça que je sais qu’elle triche.
= Chevalier Milo
? Tu es chevalier ?
Oui ! J’ai un heaume, une cape et une blessure. *Il montre une égratignure avec un pansement énorme.*
> C’est une casserole. #casserole | C’est un heaume avec un MANCHE. Pour l’attraper si on le perd. Le tien, il en a pas.
> À tes ordres, chevalier. #ordres + | … Pour de vrai ? *Il se met au garde-à-vous. La casserole tombe sur ses yeux.* Repos !
? Des nouvelles du royaume ?
@ordres J’ai sauvé un scarabée ! Il voulait pas. Je l’ai sauvé quand même. Tu notes, écuyer ?
@casserole J’ai essayé ton casque, chez la sœur. On voit rien ! Le mien est mieux. On entend la soupe, dedans.
Tout va bien. Une fourmi a attaqué, mais on a négocié.
> Bravo, Milo. + | C’est normal. C’est le métier.
> Et la peur ? #peur + | Un peu. Le soir. Mais je mets la casserole sur la table de nuit, et elle fait peur au noir.
= La technique secrète
? Tu as une botte secrète ?
OUI ! Je cours, je crie, je ferme les yeux ! Personne s’y attend ! Même pas moi !
> Ouvre les yeux. #yeux + | … Ouverts ? Mais alors, je vois quand ça arrive ! … Oh. OH ! C’est ÇA, le truc ?!
> Terrible ! | Je sais. J’ose à peine l’utiliser.
? Tu ouvres les yeux, maintenant ?
@yeux OUI ! J’ai touché la porte ! Au milieu ! Elle a grincé ! J’ai gagné, {nom} ! CONTRE LA PORTE !
Presque. Un. Le gauche.
> Tu m’apprends ? #apprends + | Moi ? T’apprendre ? … Bon. D’abord, il faut une casserole.
> Elle voudra sa revanche. | Elle est coincée depuis. Oncle Garin a dû la raboter. Elle a pas supporté.
! Milo a enfin battu la porte. Les yeux ouverts.
= Papa
? Tu fais quoi, plus tard ?
Le tour du monde. Le grand. Pour voir si je croise quelqu’un.
> Ton père ? #papa + | Ouais. Je lui dirai : « Je t’ai cherché, mais je suis pressé. » Comme lui. … Et après, je lui montrerai mon épée.
> Bonne route ! | Pas tout de suite ! Y a de la tarte.
? Tu pars toujours autour du monde ?
@papa Plus tard. Oncle Garin m’apprend à siffler. Et Maman fait un orange qu’on voit que chez nous. On peut pas partir au milieu d’un orange.
Demain. Enfin, après le goûter. Enfin, quand je serai grand.
> Tu as raison. + | Hm. *Il a exactement la voix de son oncle.*
`
textes7.aubry=`
* [neuf] Bonj… *Il ferme les yeux. Tu attends. Il les rouvre.* …our.
* [gagne] Tu as gagné ? J’ai rêvé que je t’applaudissais. C’était bien.
* [perdu] La pâte retombe. On la pétrit. Elle remonte. *Il bâille.* Pareil.
* [matin] Pour toi, c’est le matin. Pour moi, c’est la fin de quelque chose.
* [nuit] Ah ! Quelqu’un qui est réveillé quand je le suis ! On est combien ? Deux ? Trois avec le four ?
* [n2] {nom}… Tiens, tiens-moi debout une minute. Merci.
~ perrine Elle t’a parlé des chaussettes ? … On danse très bien. Surtout elle.
= Dormir
? Tu dors, parfois ?
Entre les fournées. Contre les murs. Une fois, contre un client. Il était moelleux.
> Va te coucher ! #coucher | Le pain ne se lève pas tout seul. … Si. Justement. Mais il aime qu’on soit là.
> Je surveille le four. #surveille + | Tu… *Il dort déjà. Il sourit.*
? Tu as pu dormir ?
@surveille Dix minutes ! DIX ! J’ai eu le temps de faire un rêve avec un début ! Tu as sorti les miches à la seconde près. Tu veux un travail ?
Un peu. Debout. En tas.
> Quand tu veux. + | Attention. Je suis un homme fatigué. Je pourrais dire oui.
? De quoi rêves-tu ?
D’un dimanche. Je ne sais pas ce que c’est. On m’a décrit. Il y a une couverture et rien au bout.
> Prends-en un ! #dimanche + | Et le pain ? … Perrine sait faire le pain. Elle fait des soleils. Les gens mangeraient des soleils, un dimanche… *Il s’assied.*
> Ça viendra. | Tout lève. Il suffit de fermer la porte et d’attendre.
! Maître Aubry rêve d’un dimanche.
? Et ce dimanche ?
@dimanche J’ai dormi jusqu’à midi. J’ai ouvert les yeux : il y avait une brioche sur l’oreiller. Et ma femme autour. J’ai cru que j’étais mort. J’étais juste reposé.
Je l’ai mis sur le calendrier. Avec de la farine. Le vent est passé.
> À dimanche prochain ! + | Il y en a UN AUTRE ?
! Il a eu son dimanche. Il a cru qu’il était mort.
= La nuit
? C’est comment, la ville à trois heures ?
Elle respire. On entend Eudes marcher. Et s’arrêter. Et ronfler. Puis marcher.
> Tu l’aimes, cette heure. #trois + | C’est la seule où personne ne me demande rien. Et où tout le monde a déjà faim, sans le savoir. C’est gentil, comme pensée.
> Ça fait peur. | Non. Le four est allumé. On ne peut pas avoir peur d’une ville qui a un four allumé.
? Un secret de boulanger ?
Chaque matin, je fais un pain de plus. Pour personne. Il y a toujours quelqu’un, pour le pain de personne.
> Pour qui, ce matin ? + | Pour toi. … Je ne le savais pas ce matin. C’est comme ça que ça marche.
! Un pain de plus, chaque matin, pour « personne ».
`
textes7.thibaud=`
* [neuf] Sens-moi ça ! … Alors ? Raconte. Avec des détails. C’est pour… mon carnet.
* [gagne] La victoire a une odeur ! Laquelle ? Dis-moi laquelle !
* [perdu] Tu as perdu ? Un fromage aussi, on croit qu’il est perdu. C’est là qu’il devient bon.
* [soir] Le soir, ils parlent plus fort. Les bleus surtout.
* [compagnon] {compagnon} a éternué devant mon munster. Voilà un connaisseur !
* [n2] {nom}, à toi je demande : franchement, celui-là, il sent quoi ?
~ colas.ensemble La soupe à trois, c’était mon idée. Non. C’était la tienne. Mais c’était mon comté.
~ martin Martin a mis un cataplasme de fromage à un cheval. Le cheval va mieux. Le fromage, non.
= Le nez
? Il sent fort, celui-là.
Fort comment ? Fort « cave » ou fort « chaussette d’évêque » ? Précise !
> Tu ne le sens pas ? #nez + | … Baisse la voix. Depuis l’hiver. Un rhume. Le rhume est parti. Il a emporté le reste.
> Chaussette. | Chaussette ! Parfait ! Il est à point ! Merci !
! Thibaud a perdu l’odorat. Il ne l’a dit à personne.
? Et ton nez ?
@nez Toujours rien. Je goûte avec les yeux. Je tape dessus, j’écoute. Et je regarde la tête des clients. Une bonne tête vaut un bon nez.
Mon nez ? Superbe ! Un nez de compétition !
> Je serai ton nez. #sera + | Toi ? Tu… *Il te tend un petit chèvre, très solennel.* Alors, commence. Et ne mens jamais. Pas sur un chèvre.
> Dis-le à Colas. | Il rirait. … Non. Il ne rirait pas. C’est pire.
? Qu’est-ce que je dois sentir ?
@sera Celui-ci. Doucement. … « La pluie sur une grange » ? *Il ferme les yeux.* Oui. Oui, c’est ça. Je le vois. Encore un.
Tout ! Le monde entier est un fromage qu’on n’a pas ouvert !
> « Le foin d’août. » + | … C’est celui de ma mère. *Il se mouche. Pour rien. Pour faire comme si.*
> « Un lundi. » + | Un LUNDI ? Alors on le remet en cave. Il ne sortira que vendredi.
? [n3] Tu l’as dit à tes colocataires ?
Colas a mis du poivre partout. Martin m’a prêté son cheval « parce que lui, il sent pour deux ». Ils le savaient depuis janvier. Depuis JANVIER. Ils finissaient ma soupe en disant qu’elle sentait bon.
> Ce sont de bons amis. + | Ce sont des menteurs magnifiques. Ce matin, j’ai cru sentir quelque chose. C’était peut-être le bonheur. Ça sent un peu la chèvre.
! Colas et Martin savaient. Depuis janvier.
= Les noms
? Ils ont des noms, tes fromages ?
Celui-là, c’est Philibert. Il a coulé pendant l’orage. Celle-là, Aurore : elle ne sort que le matin.
> Bonjour, Philibert. #phil + | Il est ému. Regarde. Il coule.
> Je peux en manger un ? | Philibert ?! … Prends Gontran. On ne s’est jamais entendus.
? Comment va Philibert ?
@phil Il est parti. Vendu. À une dame très bien. J’ai glissé un mot dans le papier : « Pas trop près du poêle. »
Il s’affaisse. C’est l’âge. C’est magnifique.
> Il te manque ? + | Un peu. Puis j’ai rencontré Philiberte.
`
textes7.martin=`
* [neuf] Oh. Bonjour. Je… Il fait… Voilà. *Il regarde ses bottes. Elles vont bien.*
* [cheval] OH ! Comme tu es beau ! Quelle encolure ! Quel regard ! … Je parle au cheval. Bonjour.
* [gagne] C’était… Tu as… Bien. Très. *Il fait un geste. Il renverse un seau.*
* [perdu] Orage aussi, il rate des haies. Après, il fait comme si c’était la haie.
* [compagnon] Je peux… lui parler ? À {compagnon} ? *Il lui parle vingt minutes. Il est très éloquent.*
* [n2] Bonjour, {nom}. … J’ai dit la phrase entière ! Tu as entendu ?
~ colas Colas dit que je parle en dormant. Aux chevaux, hein. Rien qu’aux chevaux.
= Parler aux gens
? Tu n’aimes pas parler ?
Si. Mais les gens ont… des sourcils. On ne sait jamais ce qu’ils vont faire avec.
> Et les chevaux ? #chevaux + | Les chevaux ont les oreilles ! Tout est dedans ! En avant : content. En arrière : attends un peu. Toi, tu as des oreilles qui ne bougent pas. C’est angoissant.
> Je ne bouge plus les sourcils. #sourcils + | *Il te regarde longuement.* … Merci. C’est très reposant.
? On s’entraîne à parler ?
@sourcils D’accord. « Bonjour. Il fait beau. » … Et là ? Il y a une suite ? Personne ne m’a jamais dit qu’il y avait une suite !
Avec toi ? Pour de vrai ? *Il s’accroche à un licol qu’il n’a pas.*
> « Et toi, ça va ? » #cava + | « Et… toi. Ça va ? » OH. Ça REVIENT ! C’est comme une balle ! On se la renvoie !
> Parle-moi comme à Orage. #orage + | … Tu as fait une longue route. Tu dois avoir soif. On va prendre notre temps, tous les deux. … Oh. C’était facile.
? [n2] Tu as parlé à quelqu’un ?
@cava À Mahaut. J’ai dit : « Et toi, ça va ? » Elle a dit : « Oui. » J’ai oublié de préparer la suite. On est restés là. C’était très bien.
@orage À une cliente. Je lui ai dit : « Doucement, ma belle. » Elle m’a acheté trois selles. Elle n’a pas de cheval.
À un poney. Un petit poney. Il faut bien commencer.
> Bravo, Martin. + | *Ses oreilles deviennent toutes rouges. Elles bougent. Un tout petit peu.*
! Martin apprend à parler aux gens. Comme à des chevaux.
= Orage
? C’est lequel, ton préféré ?
Orage. Le gris. Il a peur du vent, des sacs, des papillons et de lui-même. On se ressemble. Mais lui, il court vite.
> Tu lui écris des lettres ? #lettres + | … QUI t’a… C’est le tiroir du bas, hein. Huit pages. C’est pour les soirs où je ne peux pas aller à l’écurie.
> Il est magnifique. | N’est-ce pas ?! Tu as vu ses CILS ?
? Que disent les lettres ?
@lettres « Cher Orage. Aujourd’hui, quelqu’un m’a parlé, et je n’ai pas renversé de seau. » C’est de toi que je parle.
Des choses de cheval. De l’avoine. Du ciel.
> Il te répond ? + | Il mange la lettre. C’est une façon de garder.
! Il écrit à son cheval. Son cheval mange les lettres.
= Le rêve
? Tu voudrais quoi, dans la vie ?
Un pré. Avec une porte ouverte. Et que personne ne parte.
> C’est beau. #pre + | C’est surtout difficile à clôturer.
> Colas veut un champ, lui. #champ + | Un champ ? Colas ? … Un champ à côté d’un pré… *Il se met à compter sur ses doigts. Il sourit à ses bottes.*
? Et le pré ?
@champ On en a parlé. Colas et moi. Avec des MOTS. Il met les légumes, je mets les chevaux. On a dessiné la limite. Elle passe au milieu d’une carotte.
Il est toujours dans ma tête. Il y a de l’herbe. Il y a Orage. Il y a un banc, maintenant. Pour toi.
> Et Thibaud ? + | Il veut une chèvre. Il dit qu’il la sentira venir. On n’a rien dit.
`
textes7.tibere=`
* [neuf] « Et ce jour-là, une personne inconnue s’avança. » Tu es à l’heure. C’est rare, pour un personnage.
* [gagne] Je l’avais écrit. Page huit cent douze. Avec une faute, mais je l’avais écrit.
* [perdu] J’avais écrit que tu gagnerais. J’ai barré. Ça a fait un trou. Le trou te ressemble un peu.
* [longtemps] Tu as manqué onze pages ! J’ai dû parler du temps.
* [nuit] La nuit, l’encre écrit plus noir.
* [n2] {nom}. Je t’ai donné un paragraphe. Entier. Avec une virgule en velours.
~ ysee Ysée a mis sa soupe sur mon chapitre neuf. Il a du goût, maintenant.
~ anselme Anselme veut quatre mètres pour son géant. Je lui en ai laissé trois et demi. C’est de l’histoire.
= Écrire avant
? Tu écris ce qui va arriver ?
Je prends un peu d’avance. À mon âge, on n’est pas sûr d’être là pour la fin.
> Et ça se réalise ? #realise + | Quand les gens le lisent, oui. C’est tout le secret des prophéties : il faut bien les faire relier.
> C’est de la triche. | C’est du brouillon.
? Que vas-tu écrire sur moi ?
@realise Je ne dis rien. … « Elle ou lui revint. » C’est tout ce que j’ai mis. Et te voilà.
J’hésite. « Brave » est pris. « Téméraire » coûte cher en encre.
> Mets que j’ai eu peur. #peur + | … Tu es la première personne à me le demander. Les autres veulent « sans peur ». Personne ne lit les gens sans peur.
> Mets « grand ». | Combien de mètres ? J’ai une tolérance d’un demi-mètre.
? Et le paragraphe sur ma peur ?
@peur « {nom} trembla, puis entra. » J’ai enlevé tout le reste. Le chapitre fait une ligne. C’est mon meilleur.
Quelle peur ? Tu as eu peur ? Attends, je cherche une plume.
> Merci, Tibère. + | Ne me remercie pas. Relis-toi. Personne ne se relit.
! Son meilleur chapitre fait une ligne : « … trembla, puis entra. »
= La dernière page
? Comment finit ton livre ?
Je ne sais pas. J’ai soixante-dix-neuf ans et je suis en retard. Je n’ai écrit que jusqu’à demain matin.
> Alors écris demain soir. #demain + | Demain soir… « Il y avait de la soupe. » Oui. C’est un excellent rebondissement.
> « Fin. » | *Il pose la main sur la page, comme pour la protéger du froid.* Pas encore. Pas ce mot-là.
? Tu as peur de la fin ?
@demain Depuis que j’écris un soir d’avance, j’ai toujours rendez-vous. C’est très élégant, comme piège. Merci.
Comme tout le monde. Mais moi, je dois la mettre au propre.
> Laisse-la à quelqu’un d’autre. #laisse + | … Lison a une belle écriture. Penchée. Elle dessine des chats dans les marges. Un livre d’histoire avec des chats. Ce serait… Oh, ce serait bien mieux.
> Elle peut attendre. | Elle attend très bien. C’est même la seule chose qu’elle sache faire.
? [n3] Lison écrira la suite ?
@laisse Elle a commencé. « Chapitre mille. Moustique n’a pas fait exprès. » Je l’ai lu trois fois. Il y a tout. Le crime, la grâce, le doute.
Je ne lui ai pas demandé. Et si elle disait oui ?
> Tu seras dedans. + | Au chapitre mille deux. J’y suis « un monsieur gentil avec un gland sur la tête ». … Je n’aurais pas trouvé mieux.
! C’est Lison qui écrira la suite. Avec des chats dans les marges.
`
textes7.clarisse=`
* [neuf] *Coup de sifflet.* Distance réglementaire. … Voilà. Bonjour.
* [gagne] Victoire homologuée. Tenue correcte. Un léger excès de fierté à la sortie. Toléré.
* [perdu] Défaite homologuée. Beau salut à la fin. Je note toujours les saluts.
* [soir] Le règlement dit que je suis en repos. Je n’aime pas cet article.
* [compagnon] {compagnon} a franchi la ligne. Pas de sanction. C’est écrit nulle part. J’ai vérifié deux fois.
* [n2] {nom}. *Elle range son sifflet dans sa poche. C’est considérable.*
~ anselme Mon père dit que j’ai sifflé à ma naissance. C’est exagéré. Une fois. Court.
~ colas.concours La betterave avait un faux certificat de courge. C’est l’affaire la plus grave de ma carrière.
= Siffler
? Tu siffles aussi à la maison ?
Uniquement en cas de faute. Coudes sur la table. Récidive de dessert. Chat sur la ligne.
> Et toi, qui te siffle ? #qui + | … Personne. *Elle cherche l’article. Elle tourne trois pages.* Il n’y a personne.
> Pauvre Lison. | Elle fait appel. Elle gagne. Elle a de meilleurs avocats que moi : elle pleure et le chat ronronne.
? Je peux te siffler, une fois ?
@qui *Elle te tend le sifflet, à deux mains, comme un oisillon.* Une fois. Pour voir.
Certainement pas. C’est un instrument de précision.
> *Coup de sifflet* « Repos ! » #repos + | *Elle s’assied. D’un coup. Elle a l’air de découvrir les chaises.* … Combien de temps, le repos ? Il faut le préciser. Non. Ne le précise pas.
> Je n’ose pas. | Sage. Il est accordé en sol.
? Tu t’es reposée ?
@repos Onze minutes. J’ai regardé Lison jouer. Elle triche avec une grâce incroyable. Je n’ai rien dit. J’avais le sifflet dans l’autre pièce. Exprès.
J’ai inscrit « repos » mardi à quinze heures. J’ai été très ponctuelle.
> Recommence. + | Douze, demain. On augmente progressivement. Sinon, claquage.
! Clarisse apprend à laisser le sifflet dans l’autre pièce.
= Juste
? C’est dur, d’être arbitre ?
On déçoit la moitié des gens. Quand on est bonne, c’est jamais la même moitié.
> Tu t’es déjà trompée ? #erreur + | Une fois. Finale de l’an douze. J’ai vu un pied dehors. Il était dedans. Je suis allée le lui dire. Il avait déjà perdu. Il m’a remerciée. C’était pire.
> C’est ingrat. | C’est exact.
? Et le pied de la finale ?
@erreur Je passe devant l’endroit chaque matin. J’ai fait graver un petit pied sur la pierre. Dedans. À côté de la ligne. Comme ça, la pierre, elle, a raison.
Quel pied ? … Mon père t’a parlé du pied.
> C’est ça, la justice. + | C’est ce qu’il en reste quand on arrive en retard. Merci, {nom}.
> C’est du passé. | Le passé est très mal arbitré.
! Une seule erreur, un pied. Elle l’a fait graver du bon côté.
= Les règles
? Il y a une règle que tu n’aimes pas ?
L’article neuf. « L’arbitre n’applaudit pas. » … J’ai les mains derrière le dos pendant tout le duel. Tu croyais que c’était pour l’allure ?
> Applaudis des pieds. #pieds + | *Elle réfléchit.* Le règlement dit « les mains ». Il ne dit rien des orteils. … Tu es redoutable.
> Change l’article. | On ne change pas une règle parce qu’elle fait mal. On la change parce qu’elle est fausse. … Je vais relire l’article neuf.
? [gagne] Tu as applaudi ?
@pieds Des dix orteils. Dans mes bottes. Pendant tout le salut. Personne n’a rien vu. J’ai des ampoules. C’était superbe.
Je n’ai pas le droit de répondre. *Ses yeux répondent très bien.*
> Je l’ai entendu. + | C’est impossible. … Tu l’as entendu ?
`
textes7.lison=`
* [neuf] T’as vu Moustique ? Il est gris, il a l’air coupable. C’est normal, il l’est.
* [gagne] T’as gagné ! Maman dit que ton salut était « réglementaire ». Chez nous, c’est un bisou.
* [perdu] T’as perdu ? Fais appel ! Moi, je fais toujours appel !
* [n2] {nom} ! Viens voir la cachette ! T’as pas le droit de la dire !
~ milo Milo a pleuré quand le scarabée est parti. Il dit que c’était la casserole. Ça veut rien dire.
~ tibere Papi Tibère m’a donné une plume. Une vraie ! Il a dit : « Continue. » Continue quoi ?
= Moustique
? Il a fait quoi, ton chat ?
Il a mangé le poisson de Rozenn. Et le règlement de Maman. Surtout la page sur les chats.
> Il est malin. #malin + | Il est trop malin. Des fois, je crois que c’est lui qui m’a.
> Il faut le punir. | Je l’ai puni. Il a eu moins de caresses. Il a tenu deux minutes. Moi, une.
? Où est Moustique ?
@malin Dans le chapeau du héraut ! Aubin sait pas ! Il croit qu’il ronronne d’inspiration !
Là. Non, là. Il était là. C’est ça, un chat : c’est toujours « était ».
> On le cherche ? #cherche + | OUI ! Toi en haut, moi en bas ! … Il est derrière toi. Il était derrière toi depuis le début.
? Il t’aime bien ?
Il me ramène des souris mortes sur l’oreiller. Maman a sifflé. Papi a dit : « C’est un hommage. » Moi, je dis merci et je change d’oreiller.
> C’est de l’amour. + | Ouais. C’est de l’amour avec une queue.
= Tricher
? Tu triches aux billes ?
Non. J’ai des règles à moi. Elles sont écrites. En tout petit. À l’envers. Dans ma poche.
> Montre ! #regles + | « Règle un : Lison gagne. Règle deux : si Lison perd, voir règle un. » C’est clair, non ?
> Ta mère est arbitre ! | Justement. Je m’entraîne contre les meilleurs.
? Tes règles ont changé ?
@regles J’en ai ajouté une. « Règle trois : si Milo pleure, on recommence. » C’est embêtant, il pleure souvent. Du coup, on joue plus longtemps.
Non. Elles sont parfaites. Je les relis, des fois. Je suis émue.
> C’est une bonne règle. + | C’est Papi qui dit : « Gagner tout seul, c’est perdre un copain. » Je l’ai mis en petit, à l’envers.
! Règle trois : si Milo pleure, on recommence.
= Plus tard
? Tu veux faire quoi, plus tard ?
Arbitre, championne, chat, ou écrire des livres. Ça dépend du goûter.
> Commence par le livre. #livre + | J’ai commencé ! « Chapitre mille. Moustique n’a pas fait exprès. » C’est une histoire vraie. Enfin, il a fait exprès.
> Chat, c’est bien. | Je sais. Mais c’est bouché. Y en a déjà un à la maison.
? Il avance, ton livre ?
@livre Chapitre mille trois ! Tu es dedans ! Tu es « une personne avec une épée et un gros cœur, qui sait pas chercher un chat ».
Quel livre ? Oh, tu crois que je devrais écrire un livre ?
> C’est très juste. + | J’écris que des choses vraies. Sauf quand c’est mieux.
`
textes7.pernelle=`
* [neuf] Tu tombes bien. Tu trouves ça droit, toi ? … Ne réponds pas tout de suite.
* [gagne] Bravo ! Je t’ai fait une étagère ! Elle est… Elle a du caractère.
* [perdu] Une planche ratée, ça fait deux belles cales. Pense à ça.
* [soir] Le soir, je mesure les ombres. Elles, au moins, elles sont droites.
* [n2] {nom}, tiens-moi le bout. Non. L’autre bout. Voilà. On fait une bonne équipe de bouts.
~ guilhem.reste Il a planté un clou chez moi. Un clou ! De travers ! J’ai failli l’embrasser. Le clou.
~ garin Garin m’a fait une équerre. Elle est droite. Elle me juge.
= Mesurer deux fois
? Tu mesures deux fois, toi ?
Toujours ! Deux fois. Et je ne trouve jamais pareil. Alors je fais la moyenne. Alors je coupe à côté.
> Mesure trois fois ! #trois + | La troisième, elle contredit les deux autres. J’ai trois planches fâchées, maintenant.
> Coupe d’abord. #dabord + | … Et mesurer après ? Pour savoir ce que j’ai fait ? Mais c’est… reposant !
? Alors, ces mesures ?
@dabord Je coupe, je regarde, et je me demande ce que ça veut être. Hier, une porte est devenue un banc. Le banc est superbe. La maison est un peu ouverte.
@trois J’ai mesuré la règle. Elle est trop courte. Trois dents de moins. Moustique l’a mangée. Je suis droite, {nom} ! C’est la RÈGLE qui était fausse ! … Enfin, la moitié du temps.
C’est une planche. Elle penche. On penche ensemble.
> J’adore ce banc. + | Il a un pied de chèvre et un pied de biche. Il est très bien assis.
> Achète une règle. | Une neuve ? Tout le monde verrait que je me trompe quand même.
! La règle de Pernelle était trop courte. La moitié du temps, c’est quand même elle.
= La table du premier jour
? Tu as fait celle-là aussi ?
Ma toute première table. J’avais dix-sept ans. Mon père a posé son verre dessus. Le verre a glissé. Il l’a rattrapé, et il a dit : « Elle offre à boire. »
> Quel bon père. #pere + | Il s’asseyait toujours du côté bas. Il disait qu’il aimait recevoir les choses.
> Elle est bancale. | Elle est généreuse.
? Tu ne la répares pas ?
@pere La cale est prête depuis vingt ans. Je n’ai jamais voulu la mettre. Le jour où elle sera droite, plus rien ne glissera vers sa place.
Pourquoi faire ? Elle tient. Elle a des opinions.
> Laisse-la comme ça. + | *Elle fait rouler un crayon sur la table. Il descend tout doucement et s’arrête au bord, là où il n’y a personne.* Tu vois ? Il lui en envoie encore.
! La table penche vers la place de son père.
= Un vrai chef-d’œuvre
? Quel est ton rêve ?
Un escalier. En colimaçon. Sans un clou. Tout droit. … Enfin, tout rond, mais droit.
> Commence ! #escalier + | J’ai fait la première marche. On ne va pas loin, mais on y va bien.
> Sans un clou ? | Les clous, c’est pour les gens qui doutent. J’en ai trois caisses.
? Et l’escalier ?
@escalier Neuf marches ! Elles ne sont pas toutes de la même hauteur. On monte en dansant. Guilhem dit que c’est un escalier pour les gens gais.
Il est sur le plan. Le plan est de travers. C’est peut-être la table.
> Où mène-t-il ? + | Nulle part. Au plafond. On s’assied en haut, on regarde la pièce. On ne l’avait jamais vue d’ici. C’est peut-être ça, un chef-d’œuvre.
`
textes7.safiya=`
* [neuf] Bienvenue. Ici, on paie en pièces ou en histoires. Les pièces, j’en ai assez.
* [gagne] Une victoire ! Raconte, et le poivre est pour moi. Je veux dire : pour toi.
* [perdu] Les défaites valent le double. Elles ont plus de goût. Assieds-toi.
* [longtemps] Tu as un nouveau grain dans la voix. D’où viens-tu ?
* [soir] Le soir, le safran se tait et la muscade commence. Sens.
* [compagnon] {compagnon} a reniflé la cardamome, puis moi, puis la porte. Un voyageur.
* [n2] {nom}. J’ai mis ton bocal à la hauteur de mes yeux.
~ sibylle Sibylle prend mes épices pour ses remèdes. Je prends ses remèdes pour ma cuisine. On ne sait plus qui guérit.
~ guilhem.histoire L’auberge sans porte ? Il me l’a vendue trois fois. Elle est meilleure à chaque fois.
= Payer en histoires
? On peut payer en histoires ?
C’est même conseillé. J’en ai quatre cent sept, dans ce livre. Un sac de sel m’a coûté une histoire de fantôme. J’ai gagné au change : le sel, on le finit.
> Voici la mienne. #mienne + | *Tu racontes. Elle ne t’interrompt qu’une fois, pour demander la couleur du ciel.* … Payé. Et je te dois la monnaie.
> J’ai des pièces. | Bien sûr. *Elle les prend. Elle a l’air de quelqu’un à qui l’on a offert un chapeau vide.*
? Et la monnaie de mon histoire ?
@mienne La voici : un marchand avait vendu son ombre. Il vécut heureux, mais ses amis ne le trouvaient plus l’été. … C’est de ma grand-mère. Il y a une morale. Je la cherche encore.
Tu ne m’en as pas raconté ! Je n’avance jamais une histoire.
> Il était seul au soleil. + | … Voilà. C’était ça. Trente ans que je l’avais au bord de la langue. Prends du safran. Prends TOUT le safran.
> Drôle de marché. | C’est toujours l’ombre qu’on brade en premier.
! Quatre cent sept histoires dans le grand livre. La tienne en fait partie.
? Ta plus belle histoire, c’est laquelle ?
La quatre cent huitième. Je ne l’ai pas encore. C’est pour elle que je laisse la porte ouverte quand il fait froid.
> Je t’en trouverai une. #trouve + | Ne la cherche pas. Vis-la, et passe me voir. Je m’occupe de la virgule.
> Ferme la porte. | Tu as raison, il fait froid. *Elle la laisse entrouverte. D’un doigt.*
= Le bocal vide
? Pourquoi ce bocal est vide ?
C’est la place d’une épice que j’ai sentie une fois. Un port, la nuit. Quelqu’un cuisinait derrière un volet. J’ai frappé. On n’a pas ouvert.
> C’était quoi, l’odeur ? #odeur + | Le pain, l’orange, la pluie, et quelqu’un qui t’attend. J’ai trouvé les trois premiers.
> Mets du poivre. | On ne remplit pas une attente avec du poivre. Quoique. J’ai essayé.
? Et l’épice du volet ?
@odeur J’ai compris quelque chose. J’ai cuisiné, l’autre soir. Fenêtre ouverte. Quelqu’un s’est arrêté dans la rue et a reniflé. Longtemps. … Maintenant, c’est moi, le volet.
Toujours vide. Il est très lourd, pour un bocal vide.
> Tu as ouvert ? #ouvert + | J’ai ouvert. C’était Yann. Il a mangé trois assiettes, il a dit pardon, et il a réparé la charnière. L’épice, je crois que c’était ça : une charnière qui ne grince plus.
> Tu es arrivée. + | … Peut-être. Je vais écrire « ici » sur l’étiquette. Au crayon, pour commencer.
! L’épice qu’elle cherchait, c’était quelqu’un qui t’attend.
= Le nez
? Que sens-tu, chez moi ?
Le fer, le cuir, un peu de brioche. Et dessous… de la cannelle. Les gens à la cannelle cachent quelque chose de tendre.
> C’est faux ! #faux | *Elle respire.* Et maintenant, encore plus de cannelle.
> Et toi, tu sens quoi ? #toi + | Personne ne me l’a jamais demandé. … Dis-le, toi. … « La route quand il a plu » ? *Elle range un bocal qui était déjà rangé.*
? Une odeur que tu n’aimes pas ?
La poussière d’un coffre fermé. J’en ai ouvert un, un jour. Il y avait mes lettres. Celles que je n’avais jamais envoyées.
> Envoie-les. #envoie + | Elles ont vingt ans. Elles diraient bonjour à des gens qui ont changé de visage. … Une. J’en enverrai une. Demain. Avec un clou de girofle.
> Referme-le. | C’est fait. Mais maintenant, je sais où il est.
`
textes7.yann=`
* [neuf] Oh. Pardon. Bonjour. Pardon. *Il pose un tonneau. Il en portait deux.*
* [gagne] Bien joué. *Il te serre la main. Tu ne sens plus ta main. Il rougit.*
* [perdu] Ça arrive. Même aux grues.
* [soir] Le soir, je… range des fils. Des cordages ! Des cordages.
* [n2] {nom}. Tu veux… t’asseoir sur ma caisse ? C’est la bonne. Elle a un coussin.
~ rozenn Ma mère t’a crié dessus ? C’est bien. Elle ne crie que sur les gens qu’elle garde.
~ goulven.fier Il a dit que c’était droit. Mon phare. « C’est droit. » J’y pense tout le temps.
= Les fils
? Tu as du fil bleu sur la manche.
C’est… une algue. Une algue très… régulière.
> Tu brodes ? #brode + | *Il regarde à gauche. Il regarde à droite. Il hoche la tête, tout petit, tout en haut de lui-même.*
> Jolie algue. | Merci. Elle… pousse au point de croix.
! Yann, le docker, brode le soir.
? Tu brodes quoi, en ce moment ?
@brode Une vague. C’est dur, une vague. Si tu la fais trop bien, elle ne bouge plus. *Il te montre. Ses mains sont énormes. Le point est minuscule.*
Rien ! Des caisses ! Je brode des… je porte des caisses !
> C’est magnifique. #magn + | *Il devient de la couleur d’un homard. Il soulève un tonneau, pour se donner une contenance.*
> C’est tout petit. | Oui. Le reste de la journée est grand.
? Tu montres tes broderies à quelqu’un ?
@magn Depuis que tu as dit « magnifique », j’en ai laissé une sur le quai. Exprès. Le vent l’a prise. Une dame l’a ramassée. Elle l’a mise dans son livre. Elle souriait. Je n’ai rien dit. J’ai porté onze tonneaux.
Non. … Les hommes du port rigoleraient. Peut-être. Je n’ai pas essayé.
> Fais-le devant eux. #devant + | … À la pause ? Avec le tambour ? *Il avale sa salive. On l’entend.*
> Garde ton jardin. | C’est bien, ça. « Mon jardin. » Je pourrais le broder.
? [n2] Et les hommes du port ?
@devant J’ai sorti le tambour. Silence. Puis Gros-Louis a sorti son tricot. Puis le petit Paulin a demandé si je pouvais recoudre sa poche. On est sept, maintenant. Le jeudi. On ne parle pas. On coud. C’est la meilleure heure de la semaine.
Je n’ose pas. Mais Gros-Louis m’a regardé bizarrement. Il avait de la laine au coin de la poche.
> Bravo, Yann. + | *Il te serre dans ses bras. Tes pieds ne touchent plus terre. Il s’excuse. Il te repose. Il s’excuse encore.*
! Le jeudi, au port, sept dockers cousent en silence.
= Les messages
? Tu portes des messages, aussi ?
« Dis à ton père… » « Dis à ta mère… » C’est les plus lourds. On ne sait pas par où les prendre.
> Et si tu en changeais un ? #change + | Changer ? … « Dis à ton père qu’il est têtu. » Et moi, je dirais : « Maman demande si tu as mangé » ?
> Refuse. | J’ai essayé. Ils ont crié à travers le mur. J’ai repris le service.
? Tu as changé un message ?
@change Un seul. J’ai dit : « Elle trouve que ta soupe sent bon. » Il s’est levé. Il a remis du thym. Il a sifflé. Je suis un menteur. Je me sens très bien.
Non. Je suis honnête. C’est fatigant.
> C’était peut-être vrai. + | Je lui ai demandé. Elle a dit : « Évidemment qu’elle sent bon, c’est MA recette. » … C’était vrai, alors.
= La force
? Tu es très fort.
Il paraît. Le plus dur, ce n’est pas de soulever. C’est de reposer doucement.
> Qui t’a appris ça ? #appris + | Un nid. Il était sur une caisse. J’ai porté la caisse d’un bout à l’autre du quai sans que la mère s’envole. J’avais quatorze ans. Depuis, je porte tout comme ça.
> Bras de fer ? | Pardon. *Il a gagné. Il souffle sur ta main.* Pardon.
? Et ce nid ?
@appris Il y en a un chaque année. Au même endroit. Je laisse toujours une caisse vide. Le contremaître croit que j’ai oublié. Il ne dit rien. Il pose des miettes.
Quel nid ? … Ah. Basile t’a parlé.
> C’est beau, la force. + | Quand personne ne s’envole, oui.
= Les deux magasins
? On peut entrer, dans les magasins du môle ?
Bien sûr. La barre se lève quand on approche. C’est moi qui ai posé le contrepoids. *Il en est très fier. Il fait de son mieux pour que ça ne se voie pas.*
> Et tout là-haut ? #haut + | À la voilerie, il y a le coffre de Corentin. Il a dit : « Pour le premier qui monte. » On y est allés à sept. On est redescendus à sept. Sur la pointe des pieds. On n’a pas osé.
> Et le chat ? | Il garde la place. Je lui monte une peau de hareng. Il m’a rendu l’arête. On se respecte.
? Personne n’a ouvert le coffre ?
@haut Corentin dit qu’il a trouvé une île. Avec un pommier. Moi, je le crois. Un menteur aurait dit deux pommiers.
Quel coffre ? … Ah. Tu es monté voir le chat.
> Une île… | *Il regarde le large. Longtemps.* Il faudra bien que quelqu’un lui apporte de la farine. Pour la tarte.
! Le coffre du marin attend quelqu’un, au grenier de la voilerie.
`
textes7.maelle=`
* [neuf] Ohé ! Tu tiens debout, toi ? Sur ce truc qui ne bouge PAS ?
* [gagne] Belle manœuvre ! Je t’ai vu virer au dernier moment. Du grand largue !
* [perdu] Démâter, ça arrive. On coupe, on rame, on chante.
* [soir] À terre, le soir, le plancher est d’une immobilité répugnante.
* [compagnon] {compagnon} a le pied marin. Je l’engage comme second.
* [n2] {nom} ! Monte à bord ! Façon de parler. Il n’y a pas de bord. C’est ça, mon drame.
~ brune Ma sœur t’a fait un compliment ?! Assieds-toi. Tu es peut-être malade.
= Le mal de terre
? Tu as l’air pâle.
C’est la terre. Elle ne bouge pas. Mon estomac attend la vague. La vague ne vient pas. C’est abominable.
> Le mal de… terre ? #terre + | Le mal de terre. Douze ans de cap au large, et je vomis sur une place pavée. Si tu le répètes, je te passe sous la quille. Trouve-moi d’abord une quille.
> Assieds-toi. | Sur quoi ? Tout est FIXE !
! La capitaine a le mal de terre.
? Je peux te balancer, si tu veux.
@terre … Doucement. À gauche. À droite. … Oh. Oh, que c’est bon. Ne t’arrête pas. Si quelqu’un passe, on danse.
Me balan… Moi ? Je vais TRÈS BIEN. *Elle s’accroche à un lampadaire.*
> Un hamac ? #hamac + | J’en ai un ! Brune dit que ça grince. C’est le seul bruit intelligent de cette maison.
> Respire. | Ça sent le crottin. En mer, ça sent le loin.
? Pourquoi restes-tu à terre ?
@hamac Pour elle. Ma sœur. Elle ne dira jamais « reste ». Elle dit : « Il y a un crochet pour ton hamac. » Elle l’a posé elle-même. À la bonne hauteur. Tu comprends ? J’ai jeté l’ancre à un crochet.
Des réparations. Le bateau. La coque. … Le bateau est neuf.
> Dis-lui que tu l’as compris. #dis + | Lui dire ? À Brune ? Elle compterait ça comme une dette. … Tant mieux. Elle devra me garder jusqu’à ce qu’elle ait remboursé.
> Repars, alors. | Je repars toujours. Ce qui est nouveau, c’est que je calcule les retours.
! Elle a jeté l’ancre à un crochet posé par sa sœur.
= La mer
? C’est comment, le large ?
C’est rond. Tu es toujours au milieu. C’est très flatteur et très seul.
> Raconte une tempête. #tempete + | Trois jours. Le mât chantait. J’ai attaché le mousse, le chat et la soupière. On a perdu la soupière. On en parle encore à voix basse.
> Emmène-moi. #emmene + | Toi ? Tu supportes le hareng ? Le hareng, puis encore le hareng ? … On en reparlera un matin de brume. C’est là que je dis oui.
? Un matin de brume, tu disais ?
@emmene Demain, avant l’aube. Rien qu’un tour de la baie. Je te laisserai la barre. Si tu heurtes le phare, on dira que c’est lui.
@tempete On a retrouvé la soupière. Sur une plage. Un crabe y vivait. On la lui a laissée. Il avait mis un rideau.
Je dis beaucoup de choses. Les vagues effacent.
> Prends-moi au mot. + | *Elle te met son chapeau. Il te tombe sur les yeux.* Voilà. Maintenant, tu ne vois rien, comme tous les capitaines.
= Capitaine
? Comment devient-on capitaine ?
Le précédent est tombé à l’eau. Je l’ai repêché. Il m’a donné le chapeau. Il a ouvert une boulangerie, très loin des côtes.
> Tu as eu peur ? #peur + | La première nuit, j’ai donné tous les ordres d’une voix terrible. Puis je suis allée dans la cale et j’ai serré le chat. Le chat ne l’a jamais répété. C’est pour ça qu’il est quartier-maître.
> Quel chapeau ! | N’est-ce pas ! Il a deux pointes : une pour partir, une pour revenir.
? Tes hommes t’obéissent ?
@peur Depuis que je leur ai dit que j’avais peur, oui. Avant, ils obéissaient au chapeau.
Au doigt et à l’œil ! J’ai deux yeux et dix doigts, c’est une grosse équipe.
> C’est du courage, ça. + | C’est de la navigation. On dit où sont les rochers. Même quand le rocher, c’est toi.
`
textes7.brune=`
* [neuf] Garde trop haute. Coude trop loin. Bonjour.
* [gagne] Correct. *Elle sort un petit registre.* « Correct », c’est une avance. Tu me la rendras.
* [perdu] Tu as regardé l’épée. On regarde l’épaule. Ce conseil est gratuit. Le suivant ne l’est pas.
* [serie] Trois. … Bon. Je vais devoir ouvrir une page à ton nom.
* [soir] Le soir, on aiguise. Les lames, et le reste.
* [n2] {nom}. Pas « toi, là-bas ». {nom}. J’ai fait des progrès.
~ maelle Ma sœur dit qu’elle va « très bien ». Elle est accrochée au lampadaire.
~ isaure.regard Isaure t’a appris les épaules ? Tant mieux. Elle m’a appris la même chose. Je lui dois encore quatre compliments.
= Le registre
? C’est quoi, ce carnet ?
Mes dettes. On m’a dit « belle lame » en l’an dix. Je n’ai toujours pas remboursé.
> Un compliment n’est pas une dette. #dette + | Tout ce qu’on reçoit est une dette. C’est mon père qui… *Elle ferme le carnet.* C’est de la comptabilité.
> Ta garde est superbe. #superbe + | *Elle pâlit.* … Je… « Reçu de {nom} : superbe. » Tu te rends compte de ce que ça va me COÛTER ?
? Tu m’as remboursé ?
@superbe J’essaie depuis ce matin. « Ton… épaule gauche est… moins mauvaise que la droite. » Voilà. C’est un acompte.
@dette J’ai barré une ligne. Pour voir. Rien ne s’est effondré. J’ai barré la deuxième. J’ai dû m’asseoir.
Tu ne m’as rien prêté. Restons-en là. C’est confortable.
> On est quittes. #quittes + | Quittes ? On ne dit pas « quittes » comme ça ! Il faut un… un document ! … *Sa voix est bizarre.* Quittes. C’est un joli mot. Il ne pèse rien.
> Il reste les intérêts. | Je le savais. JE LE SAVAIS. Quel taux ?
? [n3] Le registre se remplit ?
@quittes Je l’ai relu d’un bout à l’autre. Trente ans de choses gentilles que je n’avais pas osé garder. Ce n’était pas un livre de dettes, {nom}. C’était un trésor, et je le tenais en rouge.
Il est plein. J’ai acheté le tome deux. Il est rose. C’était le seul.
> Lis-m’en une. + | « Reçu de Maëlle, six ans : “T’es ma sœur préférée.” Note : elle n’en a qu’une. » … J’avais écrit « à vérifier ». Je viens de vérifier.
! Le registre n’était pas un livre de dettes. C’était un trésor.
= Enseigner
? Tu peux m’apprendre quelque chose ?
Tiens-toi droit. … C’était la leçon.
> C’est tout ? #tout + | C’est tout. La plupart des gens passent leur vie à esquiver avec le dos. Redresse-toi : la moitié des coups n’arrivent plus.
> Merci, maîtresse. | Pas de dette ! Pas de merci ! C’est un ÉCHANGE !
? Regarde mon dos.
@tout Je regarde. Encore un doigt. … Voilà. Reste comme ça. Tu entends ? C’est le bruit de tous ceux qui changent d’avis.
Il se tient comme une question.
> Et ensuite ? #ensuite + | Ensuite, on tombe. On s’entraîne à tomber. C’est la leçon deux. C’est la plus longue. Je la suis encore.
> J’ai mal au dos. | C’est la fierté qui se met en place.
? La leçon deux ?
@ensuite Tombe. Mieux. Tombe comme si tu avais décidé. … Bien. Celui qui sait tomber n’a plus que des adversaires. Les autres ont des juges.
Tu n’as pas fini la une. Je vois ton épaule qui ment.
> *Tomber avec décision* + | Hm. « Belle chute. » … Je l’ai dit. Tout haut. Sans l’inscrire. *Elle regarde son registre fermé, comme on regarde un chien qu’on vient de détacher.*
= La fleur
? Il y a une fleur, chez toi.
Non.
> Si. Une rose. #rose + | C’est… une cible. Une cible… végétale. Elle m’a été remise par une fleuriste. Pour une histoire de voleur. J’ai refusé. Elle a éternué dedans. J’ai dû la prendre.
> Ah bon. | Voilà. Il n’y a pas de fleur.
? La cible végétale se porte bien ?
@rose Elle a fait un bouton. Je lui ai dit : « Correct. » Elle a fleuri. Tu crois qu’il y a un lien ?
Il n’y a pas de cible. Avance. Garde haute.
> Dis-lui « belle ». + | *Elle s’approche. Elle regarde la porte.* « … Belle. » *Un pétale tombe.* Elle s’est évanouie ! … Non. C’est normal ? C’est la nature ? Bon.
= Le grenier de la saline
? Tu connais les magasins, sur le môle ?
Treize marches, à la saline. Je les ai comptées. Plusieurs fois. Pour l’exercice.
> Qu’y a-t-il en haut ? #grenier + | Un hamac. Rayé. Il penche à gauche. Quelqu’un devrait s’y asseoir. Pour vérifier.
> Tu y montes souvent ? | On y voit rentrer les bateaux. Cela ne présente aucun intérêt. J’y suis tous les soirs.
? Tu guettes le bateau de ta sœur ?
@grenier La longue-vue est réglée à ma hauteur. *Elle toussote.* Si tu la trouves un doigt trop bas, c’est que Maëlle est passée aussi. Elle surveille si je surveille.
Je surveille le port. En général. Un peu plus à l’est.
> Elle rentrera. + | Évidemment qu’elle rentrera. J’ai compté ses vivres. *Elle compte encore, tout bas.*
! Dame Brune monte tous les soirs au grenier de la saline.
`
textes7.ondine=`
* [neuf] Attends, ne dis rien. Tu bois… du cidre ! Non ? De l’eau ? … Zut.
* [gagne] C’est ma tournée ! Enfin, c’est celle du perdant. Il est très beau joueur. Il ne le sait pas encore.
* [perdu] Assieds-toi. La chaise du coin. C’est celle où l’on dit « bah » le mieux.
* [soir] La salle est pleine, le feu est haut, et Tibère a déjà écrit la note.
* [nuit] On ferme. On ferme toujours. On n’a jamais fermé.
* [compagnon] {compagnon} boit dans un bol. Au moins lui, je devine juste.
* [n2] {nom} ! Ta table ! J’ai mis « réservé ». J’ai chassé un duc. Enfin, un monsieur avec un chapeau.
~ groslouis Gros-Louis m’a tricoté un torchon. Je n’ose pas m’en servir. Il me regarde ne pas m’en servir.
= Deviner
? Tu devines ce que boivent les gens ?
Toujours ! Et toujours faux ! Toi : jus de pomme ! Hydromel ! Tisane de thym !
> Presque ! #presque + | C’est vrai ? PRESQUE ? *Elle le crie à toute la salle. On l’applaudit. On l’aime beaucoup, ici.*
> Encore raté. | Une fois, j’ai trouvé juste. C’était pour moi.
? Tu devines, aujourd’hui ?
@presque « Lait chaud avec du miel. » … Ton visage ! C’ÉTAIT ÇA ?! … Tu mens pour me faire plaisir. Ne réponds pas. Je suis si heureuse.
Tu as une tête à… bouillon. Non. À grenadine ?
> C’est exactement ça. #juste + | *Elle pose le plateau. Elle s’essuie les yeux avec le torchon qu’elle n’utilise pas.* Dix-neuf ans. Dix-neuf ans que j’attends cette phrase.
> Pas du tout. | Un jour ! Un jour, je te dis !
? Pourquoi deviner, si tu te trompes ?
@juste Parce que pour se tromper, il faut regarder. Bien regarder. Les autres demandent : « Et pour vous ? » Moi, je regarde la personne une seconde de plus. C’est tout ce que je sers, au fond.
Les gens me corrigent. Du coup, ils me parlent. Astucieux, non ?
> C’est très malin. + | C’est une taverne, {nom}. La boisson, c’est le prétexte.
! Ondine se trompe exprès : ça oblige à bien regarder les gens.
= La taverne
? Il se passe quoi, ici, la nuit ?
Des marins qui mentent, un scribe qui les croit, un géant qui tricote. À minuit, tout le monde chante. Faux. Ensemble. C’est très juste.
> Je peux chanter ? #chante + | Voilà les paroles : « La, la, la. » Le deuxième couplet est plus difficile. C’est « lo ».
> Et les bagarres ? | Une seule. En six ans. À propos d’un point de tricot.
? On chante, ce soir ?
@chante Tout le monde t’attend ! Tu fais les « lo ». Personne ne tenait les « lo » comme toi, la dernière fois. Il y a un silence à ta place, maintenant.
Reviens vers minuit. Et ne prends pas ta voix de duel.
> Lo, lo, lo ! + | *Gros-Louis reprend. Le lustre tremble. Quelqu’un pleure dans sa soupe. C’est une excellente soirée.*
= Chez toi, c’est ici
? Tu habites la taverne ?
Au-dessus. J’entends le parquet. Je sais qui rentre, qui tarde, et qui n’a pas envie de rentrer. Pour ceux-là, je laisse une bûche.
> C’est toi qui veilles. #veille + | Eudes veille dehors. Moi, dedans. On se fait signe par la fenêtre, vers deux heures. Il lève sa brioche. Je lève mon torchon.
> Tu dors quand ? | Entre « dernière tournée » et « première soupe ». Il y a une bonne demi-heure.
? Et pour toi, qui laisse une bûche ?
@veille … Personne n’a… *Elle regarde l’âtre. Il y a une bûche. Elle n’est pas de chez elle : elle a un petit nœud de laine rouge.* Gros-Louis. Oh, l’animal. Oh, le gros imbécile.
Moi ? Je suis la bûche.
> Il fallait regarder. + | Une seconde de plus. … C’est moi qui le dis à tout le monde, en plus.
! Gros-Louis laisse une bûche pour Ondine.
`
textes7.groslouis=`
* [neuf] *Il est immense. Il te regarde. Il plisse les yeux.* … C’est quelle taille, tes mains ?
* [gagne] Bien. *Une tape dans le dos. Tu avances de trois pas.*
* [perdu] Assieds-toi. Pousse la pelote. Pas celle-là. Elle dort.
* [soir] Maille à l’endroit, maille à l’envers. La journée se démêle.
* [n2] {nom}. *Il te tend l’écheveau. Tu dois écarter les bras. C’est un honneur, ici.*
~ ondine Elle t’a dit quelque chose ? Sur moi ? Sur… une bûche ? *Il rate une maille.*
~ yann.devant Le petit brode. Je tricote. Le jeudi, on refait le monde. À l’endroit.
= Le tricot
? C’est toi qui tricotes tout ça ?
*Un silence. Toute la salle se tait. Il pose ses aiguilles.* Il y a un problème ?
> Tu m’apprends ? #apprend + | *Il expire. La salle recommence à parler.* Donne tes mains. Pas si serré. La laine, c’est comme les gens : si tu tires, elle feutre.
> Aucun. Aucun problème. | Bien. *Il reprend.* Point de riz.
? Je recommence mon écharpe ?
@apprend Elle a sept trous. C’est bien. C’est par là que passe la chaleur. *Il ne rit pas. Ses épaules, si.*
Tu tricotes ? Montre. … Ah. Tu tricotes pas.
> C’est pour toi. #pourtoi + | *Il la noue autour de son cou. Elle fait un tour. À peine. Il ne l’enlève plus.*
> Je la défais. | Non ! On défait jamais un premier. On le garde. J’ai encore le mien. C’est… je crois que c’est un canard.
? Pourquoi tricoter ?
On me demandait toujours de casser. Des portes, des caisses, des types. Un hiver, une vieille m’a demandé de lui tenir sa laine. C’est la première fois qu’on me demandait de tenir.
> C’est mieux, tenir. #tenir + | Ouais. *Il regarde ses mains, comme si on venait de les lui rendre.*
> Tu cassais bien ? | Très. J’ai un don. Je le laisse dormir. Avec une couverture.
! On lui demandait de casser. Une vieille dame lui a demandé de tenir sa laine.
= La réputation
? Les gens ont peur de toi ?
Avant. Un jour, un gars m’a cherché. Je lui ai dit : « Attends, je compte mes mailles. » Il a attendu. J’avais fini, il avait plus envie.
> C’est ta botte secrète. #botte + | Ouais. On se bat pas avec un type qui compte. Ça casse le rythme.
> Tu l’as frappé ? | Je lui ai fait un bonnet. Il avait froid aux oreilles. C’est ça qui le rendait méchant.
? Il est revenu, le gars au bonnet ?
@botte Tous les jeudis. C’est Paulin. Il tricote mieux que moi. J’suis pas jaloux. J’suis fier. Un peu jaloux.
Ouais. Il voulait un pompon.
> Tu l’as fait, le pompon ? + | Évidemment. On n’est pas des bêtes.
= Une bûche
? Tu restes tard, à la taverne.
Quelqu’un doit porter les chaises. Elle, elle porte déjà tout le reste.
> Tu l’aimes bien, Ondine. #ondine + | *L’aiguille plie. Il la redresse entre deux doigts.* … Elle regarde les gens. Moi aussi, elle me regarde. Elle m’a dit : « Grenadine. » J’ai horreur de ça. J’en bois depuis six ans.
> C’est gentil. | C’est du mobilier.
? Tu lui as parlé ?
@ondine J’ai laissé une bûche. Avec un nœud. C’est clair, non ? … C’est pas clair ?
Des chaises. Oui. On a parlé des chaises.
> C’est très clair. #clair + | Elle a posé une grenadine à ma table. Sans rien demander. Avec un nœud sur le verre. *Il fait un tout petit bruit. C’est un rire. Il est neuf.*
> Dis-le avec des mots. | Les mots, ça file. La laine, ça reste.
! Une bûche avec un nœud rouge. Une grenadine avec un nœud rouge.
`
textes7.sibylle=`
* [neuf] Ne touche à rien. Ne respire pas trop. Voilà. Entre donc. Théophraste n’y voit pas d’inconvénient.
* [gagne] Montre tes pupilles. … Victoire. Ça se soigne avec du sommeil.
* [perdu] J’ai une poudre pour les bleus et une tisane pour l’orgueil. La deuxième est plus amère.
* [soir] Le soir, les racines parlent. Surtout la mandragore. Elle est très impolie.
* [compagnon] {compagnon} et Théophraste se sont dévisagés. Personne n’a cligné.
* [n2] {nom}, tire la langue. C’est la routine. C’est de l’affection.
~ mahaut Mahaut éternue plus fort depuis qu’elle est heureuse. C’est un cas passionnant.
~ thibaud.nez Le fromager ? Je sais. Je lui donne du sucre avec un nom latin. Il va mieux quand on lui parle.
= Théophraste
? C’est un vrai crocodile, au plafond ?
Il s’appelle Théophraste. Il écoute mieux que mes confrères. Il n’a jamais proposé de sangsues.
> Bonjour, Théophraste. #theo + | *Il se balance un peu.* Oh ! Il ne fait ça que pour les gens sans fièvre.
> Il est empaillé ? | Chut ! Il ne le sait pas.
? Que dit Théophraste de moi ?
@theo Que tu manques de sommeil et d’épinards. Il est tranchant, mais il a de bonnes dents.
Il est réservé. C’est un reptile.
> Il a raison. + | Il a toujours raison. C’est fatigant, à la longue, un crocodile qui a raison.
? Tu l’as depuis longtemps ?
C’était celui de mon maître. Le vieux disait : « Si tu ne sais pas, demande au crocodile. » On lève la tête, on se tait, on réfléchit. Le temps qu’il réponde, on a trouvé.
> C’est un bon maître. #maitre + | Je lève encore la tête. Parfois, ce n’est plus le crocodile que j’interroge.
> Et s’il répondait ? | Il l’a fait. Une fois. J’avais respiré la mauvaise fiole.
! Quand elle ne sait pas, elle demande au crocodile.
= Remèdes
? Tu as un remède contre la peur ?
Oui. Dix gouttes. C’est de l’eau. Mais il faut les compter tout haut, lentement. À dix, la peur s’ennuie.
> Une… deux… #gouttes + | Trois. Quatre. … Tu vois ? Tes épaules sont redescendues. Ça fera deux pièces. Non. Garde-les.
> C’est du vol ! | C’est de la pharmacie.
? Les dix gouttes, ça marche en duel ?
@gouttes À trois, tu respires. À six, tu vois l’autre. À neuf, il se demande ce que tu marmonnes. À dix, frappe.
Je ne sais pas. Je n’ai jamais essayé avec une épée. Avec une balance, oui.
> J’ai essayé. + | Et tu es là. C’est ce qu’on appelle un résultat.
? Un remède contre le chagrin ?
On me le demande plus que tout le reste. J’ai cherché quarante ans. J’ai ceci : *elle pousse un tabouret.* On s’assied. On boit quelque chose de chaud. On n’est pas pressé.
> C’est tout ? #tabouret + | C’est tout. C’est même le plus cher, dans la boutique. Je suis la seule à savoir combien il me coûte.
> Ça ne soigne pas. | Non. Ça accompagne. Le corps fait le reste. Il est très courageux, le corps.
! Contre le chagrin : un tabouret et quelque chose de chaud.
= La patiente
? Et toi, qui te soigne ?
*Elle ouvre un tiroir. Elle le referme.* Je me prescris du repos. Je ne prends jamais mes médicaments.
> *Pousser le tabouret vers elle* #inverse + | … Oh. *Elle s’assied. Elle n’avait jamais remarqué qu’il était si bas. On voit la fenêtre, d’ici.*
> Tu devrais. | Je dis ça à tout le monde. Personne ne m’écoute. Moi la première.
? Tu t’es assise, depuis ?
@inverse Tous les soirs. Cinq minutes. J’ai fait une découverte : la ville passe devant ma vitrine, et la moitié des gens ne sont pas malades. Ils disent bonjour. C’est très perturbant.
Je me suis appuyée. Contre une étagère. C’est un début.
> Ordonnance : dix minutes. + | *Elle l’écrit elle-même. Elle signe à ta place. Elle a une écriture épouvantable. C’est donc valable.*
! C’est toi qui as poussé le tabouret vers elle.
`
//@@ redites.js
'use strict'
// Encore des sujets pour ceux que l'on voit tous les jours : la rue commerçante, le quai et les deux gardes.
textes7.odile+=`
= La pelote au poignet
? Ça ne te pique pas, cette pelote ?
Si. C’est le but. Quand je me trompe, elle me le dit la première.
> Tu te trompes souvent ? #pique + | Tous les matins, entre huit heures et huit heures cinq. Après, je n’ai plus le temps.
> Enlève-la. | Et je planterais mes épingles où ? Dans Aldric ? … Ne me tente pas.
? La pelote a parlé, aujourd’hui ?
@pique Une fois. J’avais cousu une manche à l’envers. La cliente l’a gardée. Elle dit que ça fait « nouveau ». Je ne comprendrai jamais les gens.
Elle se tait. C’est inquiétant, une pelote qui se tait.
> À l’envers, c’est joli. + | Tu trouves ? … Alors je n’ai rien dit, et c’était voulu.
> Il faut recommencer. | On recommence toujours. La couture, c’est recommencer très droit.
? Tu couds pour toi, parfois ?
Une robe. Commencée il y a douze ans. Il manque l’ourlet. Je me dis toujours : « Quand j’aurai une occasion. »
> L’occasion, c’est jeudi. #jeudi + | Jeudi ? Qu’est-ce qu’il y a, jeudi ? … Rien ? *Elle réfléchit.* Rien, c’est très bien. Je n’ai jamais eu de robe pour rien.
> Elle est de quelle couleur ? | Verte. Aldric la trouve d’un rouge superbe.
? [n2] Et cette robe ?
@jeudi Je l’ai mise jeudi. Pour rien. J’ai marché jusqu’à la fontaine et retour. Aldric m’a suivie sans me reconnaître. Il m’a demandé si j’étais mariée.
L’ourlet attend. Moi, un peu moins.
> Qu’as-tu répondu ? + | « Depuis vingt et un ans, imbécile. » Il a dit : « Il a bien de la chance. » On est rentrés par le chemin le plus long.
! Elle a mis sa robe un jeudi, pour rien. Aldric est retombé amoureux.
`
textes7.basile+=`
= Le nid du dessus
? Il y a un oiseau dans tes cheveux.
Chut. Elle couve. Je ne peux plus éternuer depuis avril.
> Elle va rester longtemps ? #couve + | Jusqu’à ce qu’ils volent. Je dors assis. Je me coiffe à la prière.
> Enlève-la ! | On ne déloge pas une dame. Surtout quand on est l’immeuble.
? Et la dame du dessus ?
@couve Deux petits ! J’ai senti leurs pattes. C’est comme avoir des idées. Des idées qui ont faim.
Elle va bien. Elle a refait la décoration. J’ai une plume dans l’oreille.
> Ils ont des noms ? + | « Raie au milieu » et « Mèche ». C’est elle qui a choisi.
> Tu dois être fatigué. | On n’est pas fatigué quand on sert à quelque chose. On est décoiffé.
? [n2] Ils sont partis ?
Ce matin. L’un après l’autre. J’ai senti ma tête devenir très légère. C’est affreux, une tête légère. J’ai laissé le nid.
> Ils reviendront. + | Tu crois ? … *Il incline la tête, tout doucement, pour que le nid reste bien à plat.* On ne sait jamais.
! Il garde le nid dans ses cheveux, au cas où ils reviendraient.
`
textes7.garde1+=`
= Le règlement du sourire
? Tu ne souris jamais ?
Article quatre : « Le garde présente un visage égal. » Égal à quoi, ce n’est pas précisé.
> Égal à un sourire ? #egal + | … Ce serait une lecture. Audacieuse. Je dois consulter.
> C’est triste. | C’est symétrique.
? Tu as consulté l’article quatre ?
@egal Trois juristes et Eudes. Les juristes disent non. Eudes dit : « Mmh. » J’ai retenu l’avis d’Eudes.
Je n’ai pas de question sur l’article quatre. … Pourquoi ? Tu en as une ?
> Essaie. #essaie + | *Un côté de sa bouche monte d’un millimètre.* … J’ai senti un muscle. Je ne le connaissais pas. On va y aller progressivement.
> Prends ton temps. | Je l’ai déjà minuté.
? Et le millimètre ?
@essaie Deux millimètres et demi. Ce matin. Un enfant m’a dit bonjour. Eudes a cru que j’avais mal aux dents. Il m’a apporté de la glace. On l’a mangée.
Quel millimètre ? *Elle regarde ailleurs, d’un air parfaitement égal.*
> C’est un record. + | Je l’ai inscrit. « Record à battre. » Eudes en fait quarante sans s’entraîner. C’est décourageant et très joli.
! Son sourire mesure deux millimètres et demi.
? [n3] Tu souris, là.
Non. … C’est le soleil. … Il fait nuit. … Bon. Cinq millimètres. Ne le consigne pas.
> C’est consigné. + | *Six.*
`
textes7.garde2+=`
= La couverture
? Tu portes toujours ta couverture ?
C’est mon équipement. Hermine a une trousse. Moi, j’ai une couverture. Un jour, quelqu’un aura froid. Et là, qui sera le héros ?
> C’est arrivé ? #froid + | Une fois. Un gamin, sur les marches. Il attendait sa mère. Je l’ai enroulé. On a dormi tous les deux. On n’a jamais aussi bien gardé quelque chose.
> C’est pour dormir. | Aussi. Un bon outil sert deux fois.
? Quelqu’un a eu froid, cette nuit ?
@froid Le chat de Lison. J’ai prêté un coin. Il a pris le reste. J’ai fini ma ronde avec un chat et sans couverture. C’est ça, le service public.
Moi. Mais je suis juge et partie.
> Tu es un bon garde. #bon + | … Redis-le. Mais plus fort. Hermine est derrière la porte. Je vois ses bottes.
> Prends un manteau. | Un manteau, ça ne se partage pas. J’ai essayé. Il y a toujours une manche de trop.
? [n2] Hermine a entendu ?
@bon Elle est sortie. Elle a dit : « C’est exact. » C’EST EXACT ! Elle ne l’a dit que deux fois dans sa vie. La première, c’était pour un angle.
Quoi donc ? Je dormais. Elle a dit quelque chose ?
> Elle t’aime bien. + | Elle m’a donné un oreiller réglementaire. Il est carré. Je ne savais pas que l’affection avait des coins.
! Hermine a dit d’Eudes : « C’est exact. »
`
textes7.garin+=`
= Milo et le marteau
? Milo t’aide, à la forge ?
Il souffle sur le feu. Avec la bouche. Le feu s’en moque. Je lui dis que ça change tout.
> C’est vrai que ça change tout. #change + | Hm. *Il hoche la tête, lentement, comme si tu avais trouvé l’alliage.*
> Le soufflet va mieux. | Le soufflet ne rit pas.
? Il souffle toujours ?
@change Hier, il était malade. J’ai allumé tout seul. Ça a pris. Mais c’était un feu ordinaire.
Il souffle. Il a des sourcils plus courts, maintenant. Il en est très fier.
> Il lui faut un tablier. #tablier + | *Il sort un tablier minuscule. Il est déjà fait. Il y a une poche pour un marteau minuscule.* Hm. Pour son anniversaire. Ou pour demain.
> Attention à lui. | Je mets toujours mon ombre entre lui et les étincelles. C’est pour ça qu’elle est large.
? Et ce tablier ?
@tablier Il dort avec. Jehanne a retiré le marteau. Il l’a remis.
Hm. Bientôt.
> Bon forgeron ! + | Il a dit « Hm », ce matin. Tout seul. En regardant une cuillère. … J’ai dû sortir prendre l’air.
! Milo a dit son premier « Hm ».
? Tu lui apprends quoi, en premier ?
À attendre. On croit que forger, c’est taper. C’est surtout regarder le rouge devenir bon.
> Et il attend ? + | Onze secondes. À son âge, j’en tenais quatre.
> C’est long, attendre. | Pour les deux. Moi, j’attends qu’il soit grand. J’espère que c’est long.
`
textes7.isaure+=`
= L’enfance des heaumes
? Comment naît un heaume ?
On prend une plaque, on lui raconte une tête. Elle ne comprend pas. On recommence quatre mille fois. À la fin, elle se souvient.
> Quatre mille coups ? #coups + | Le dernier est tout léger. C’est celui-là qui fait mal au cœur : après, il est grand.
> C’est long. | C’est l’enfance. Il faut bien la faire à quelqu’un.
? Tu en fais un, en ce moment ?
@coups J’en suis au coup deux mille cent. Il commence à avoir un caractère. Il refuse les plumes.
Une ébauche. Elle boude. Elle voulait être une marmite.
> Laisse-le choisir. #choisir + | Alors il n’aura ni plume, ni dorure, ni visière. *Elle recule d’un pas.* … Tu sais que c’est exactement le heaume qu’il me fallait à dix-sept ans ?
> Mets-lui une plume. | Il l’a déjà fait tomber deux fois.
? Et le heaume qui choisit ?
@choisir Fini. Quatre mille coups, plus un. Je l’ai posé sur la fenêtre. Il regarde passer les gens. Il attend quelqu’un d’un peu pressé.
Il dort. Il grandit, la nuit, quand on ne tape pas.
> À qui le donneras-tu ? + | À une gamine qui court partout avec un sifflet et un chat. Pas tout de suite. Quand elle aura la tête assez dure pour écouter.
! Le dernier heaume sans plume attend Lison.
= Bernard et l’orage
? [soir] Il va y avoir de l’orage ?
Bernard le sent dans son rivet gauche. Je lui ai déjà mis sa couverture. Il fait semblant de ne pas avoir peur, à cause des autres.
> Je reste avec lui. #reste9 + | *Elle ne dit rien. Elle te tend le chiffon doux, celui qu’elle ne prête jamais.*
> C’est du métal. | Le métal attire la foudre. Il a donc de meilleures raisons que toi d’avoir peur.
? Il a eu peur, finalement ?
@reste9 Pas une fois. Il m’a dit… Il a grincé que tu lui avais tenu le bord. Depuis, il fait le brave devant Clémence.
Un peu. Clémence lui a raconté des histoires de marmites.
> Et toi, tu as eu peur ? + | Moi ? … Je m’appuyais sur Bernard.
! Pendant l’orage, c’est Isaure qui s’appuie sur Bernard.
= Dire bonsoir
? Pourquoi leur dire bonsoir ?
Parce qu’un jour, on ne me l’a pas dit. Je suis partie en courant vers la lice. On m’a crié « bonsoir » de la fenêtre, et je n’ai pas répondu. C’était ma mère.
> Tu es revenue. #revenue + | Oui. Avec une fêlure. Et la première chose que j’ai dite, c’était : « Bonsoir, maman. » Il était midi. Elle a ri en pleurant. C’est très salissant.
> On dit bonsoir trop souvent. | On ne le dit jamais qu’une fois de trop. Et on ne sait pas laquelle.
? Bonsoir, Isaure.
@revenue Bonsoir, {nom}. … Tu vois. Il n’est pas tard. Mais c’est fait.
Bonsoir. *Vingt petits reflets s’allument derrière elle.* Ils répondent. Ils sont bien élevés.
> Bonsoir, Bernard. + | *Un tout petit grincement.* Ne le regarde pas. Il est ému.
`
textes7.aubin+=`
= Les petites annonces
? Tu annonces quoi, aujourd’hui ?
« Perdu : une chaussette. Trouvé : l’amour. » C’est le même client. Il a l’air de trouver que c’est équilibré.
> Annonce quelque chose de gai ! #gai + | « IL FAIT BEAU, ET PERSONNE NE L’A FAIT EXPRÈS ! » … Oh, j’aime bien. Je la garde pour demain.
> C’était laquelle, la chaussette ? | La gauche. Eudes a dit : « C’est impossible. »
? Tu as d’autres annonces ?
@gai « LA BRIOCHE EST TIÈDE ! LE CIEL AUSSI ! » On m’a applaudi. Pour du BONHEUR. D’habitude, on m’applaudit pour des blessés.
« Cherche : quelqu’un pour garder le silence. » Personne n’a répondu. C’est encourageant.
> Fais-en une par jour. #jour + | Une bonne nouvelle par jour ? … Et s’il n’y en a pas ? *Il cherche. Un pigeon se pose.* « UN PIGEON S’EST POSÉ ! » Il y en a toujours. C’est effrayant.
> Et les mauvaises ? | Je les dis en deuxième. Elles arrivent sur des gens déjà un peu tièdes.
? Et la bonne nouvelle du jour ?
@jour « UNE DAME A TENU LA PORTE À UN MONSIEUR QUI TENAIT LA PORTE. » Ils y sont encore. Je suis bouleversé.
« J’AI MOINS MAL À LA GORGE. » Je l’ai criée. Je n’ai plus de voix.
> J’en ai une : tu vas mieux. + | *Il ouvre la bouche. Rien ne sort. Il met la main sur son cœur, et il fait « ta-daaa », tout bas.*
! Chaque jour, il annonce une bonne nouvelle. Même un pigeon.
= Le trac
? Tu as le trac, avant de crier ?
Terrible ! Les mains froides, les genoux mous. C’est pour ça que je lève le menton : si je regarde en bas, je vois mes genoux.
> Moi aussi, avant un duel. #trac + | TOI ?! … Pardon. Toi ? Mais tu avances tout droit ! Alors c’est ça, avancer tout droit ? On a peur, et les pieds ne sont pas au courant ?
> Respire. | C’est ce que je fais. Très fort. Ça finit par faire du bruit.
? Ça va mieux, ce trac ?
@trac Depuis que je sais que tu l’as aussi, je te regarde avant de crier. Tu as peur, j’ai peur, et hop : on commence. C’est notre signal. Tu ne le savais pas ?
Non. Mais on s’habitue l’un à l’autre. Il s’assied à gauche.
> On a peur ensemble. + | « OYEZ… » *Il sourit.* C’est la première fois que ma voix ne tremble pas. Zut. C’était mon vibrato.
> C’est bon signe. | Mon père disait : « Le jour où tu n’as plus le trac, vends la trompe. »
! Avant chaque duel, vous avez peur tous les deux. C’est votre signal.
= Un cadeau de héraut
? Tu peux annoncer quelque chose pour moi ?
Tout ! Une naissance, une revanche, une envie de tarte ?
> Une excuse. #excuse + | … Une excuse, ça ne se crie pas. *Il descend de son estrade.* Dis-moi à qui. Je t’accompagne. Je tiendrai ton chapeau.
> Mon retour ! | « {titre} EST DE RETOUR ! » … Tu étais là. Mais c’est toujours bon à entendre.
? L’excuse, tu te souviens ?
@excuse Je tenais ton chapeau. Tu as parlé tout bas. Je n’ai rien répété. Rien ! Ça fait des jours que je n’ai RIEN répété ! Regarde comme je suis pâle !
Quelle excuse ? Il faut s’excuser ? J’ai crié trop fort ?
> Tu peux être fier. + | Fier en silence. C’est une sensation très étrange. C’est comme un feu d’artifice dans une cave.
`
textes7.perrine+=`
= Les oiseaux du jeudi
? Il y a des mouettes sur ton toit.
Quarante ! C’est jeudi ! Elles viennent de la mer pour mes miettes ! J’ai donné un prénom à chacune, mais elles ne se mettent jamais dans le même ordre !
> Celle-là, c’est qui ? #mouette + | Celle-là ? C’est… Georgette. Ou Alphonse. *Elle crie : « GEORGETTE ! » Quarante têtes se tournent.* Voilà !
> Chasse-les. | Elles ont volé quatre mille huit cents brioches pour venir ! Tu as déjà fait ça pour quelqu’un, toi ?
? Georgette va bien ?
@mouette Elle a pondu dans la girouette ! Elle tourne ! Elle a le tournis, et elle a l’air de trouver ça merveilleux !
Je crois. Ou alors c’est Alphonse qui va bien.
> Combien d’œufs ? + | Trois ! Une demi-brioche d’œufs ! Les petits naîtront en sachant où est le nord. Par intermittence.
! Georgette la mouette a pondu dans la girouette.
= Un soleil tordu
? Pourquoi des soleils, sur tes brioches ?
Parce que le premier jour, il pleuvait. Personne ne venait. J’ai dessiné un soleil sur la dernière, et Bertrande a poussé la porte. Elle a dit : « Ah, il est là. »
> C’est joli. #soleil + | Elle parlait du seau qu’elle avait oublié. Mais ça, je ne l’ai su qu’après. J’avais déjà pleuré.
> Il est tordu. | C’est un soleil qui a lu dans son lit.
? Tu en dessines encore ?
@soleil Un par brioche. Aucun n’est rond. Un monsieur m’en a rendu une : « Il fait la tête. » Je l’ai regardé. C’était vrai. J’avais mal dormi. On a échangé.
Tous les jours ! Même quand il fait beau, on ne sait jamais, ça pourrait se perdre !
> Dessine-m’en un. #monsoleil + | *Elle tire la langue, elle s’applique.* Il a un œil fermé, un rayon de travers, et il a l’air d’avoir gagné quelque chose. C’est toi !
> Fais une lune, la nuit. | OH ! … OH ! Une brioche de NUIT ! Pour Aubry ! *Elle a déjà les mains dans la farine.*
? Il me ressemble encore, mon soleil ?
@monsoleil Plus que jamais ! Il a doré ! Je l’ai mis en vitrine, avec une étiquette : « Pas à vendre. Ami. »
Je t’en ferai un ! Souris ! Non ! Moins ! Voilà !
> J’en veux un autre. + | Un pour toi, un pour ta poche. En cas de coup de foudre.
! Il y a un soleil à ton image dans la vitrine.
= La peur du vide
? Tu parles toujours autant ?
Toujours ! Sauf une minute par jour. Le matin, quand j’ouvre le volet. J’ai peur qu’il n’y ait personne.
> Il y a toujours quelqu’un. #volet + | Je sais. … Mais je compte quand même. Un, deux… et hop, ton nez !
> C’est du repos. | C’est la minute la plus longue ! Elle fait au moins neuf brioches !
? Et la minute du volet ?
@volet Ce matin, il y avait Eudes. Il dormait contre la porte. J’ai ouvert, il est tombé dedans. J’ai dit : « Bonjour ! » Il a dit : « Deux. » C’était notre plus belle ouverture.
Je chante, pour la remplir. Le volet grince la basse.
> Je serai là, demain. + | À l’ouverture ? POUR DE VRAI ? … Alors je n’aurai qu’une demi-brioche de peur. Je la garderai. Il en faut un peu. Ça fait lever.
! Elle a peur, chaque matin, qu’il n’y ait personne derrière le volet.
`
textes7.colas+=`
= Le chapeau
? Qu’est-il arrivé à ton chapeau ?
Une chèvre. De ce côté-là, un âne. C’est un chapeau qui a beaucoup donné.
> Il est superbe. #chapeau + | Il m’a protégé du soleil, de la grêle et d’un mariage. Je lui dois tout.
> Achètes-en un neuf. | Un neuf ne saurait pas où sont mes oreilles.
? D’un mariage ?
@chapeau J’avais vingt-cinq ans. Elle m’a dit : « C’est le chapeau ou moi. » J’ai réfléchi un peu trop longtemps.
Je n’en parle pas. Le chapeau est sensible.
> Tu regrettes ? #regret + | Elle a épousé un homme tête nue. Il a eu une insolation. … Oui. Un peu. Les soirs où il pleut des grenouilles.
> Tu as bien fait. | Le chapeau aussi me le dit. Mais il est de parti pris.
? Tu l’as revue ?
@regret Au marché. Elle m’a acheté des fèves. Elle a dit : « Tu l’as toujours. » J’ai dit : « Oui. » Elle a remis le bord droit, là, d’un doigt. Il n’était pas tombé depuis. Et voilà : il retombe. Exprès, je crois.
Qui donc ? La chèvre ? Souvent. Elle me nargue.
> Offre-lui des fèves. + | Demain, j’en mettrai une poignée de trop. À cause du vent.
! On lui a dit : « C’est le chapeau ou moi. » Il a trop réfléchi.
= Le vert
? C’est quoi, ton légume préféré ?
Le poireau. Il a la tête dans les nuages, les pieds dans la terre et des barbes partout. C’est un philosophe.
> Et le pire ? #pire + | Le concombre. Il n’a rien à dire et il le dit longtemps.
> La carotte ? | Trop facile. Elle plaît aux chevaux.
? Tu te méfies toujours du concombre ?
@pire Il m’a surpris. Hier, un vieux m’en a acheté un. Il l’a mis sur ses yeux. Il a dit : « Enfin. » J’ai regardé le concombre autrement. On s’est réconciliés.
De tous les concombres. Un par un.
> Tout le monde a sa chance. + | Même la betterave ? … Non. Ne poussons pas.
= Le silence des légumes
? Tu es bien, tout seul au marché ?
On n’est jamais seul avec quarante choux. Ils ont tous la même tête, mais pas la même façon de la faire.
> Ils sont fiers de toi. #fiers + | … Mon père ne me l’a jamais dit. Les choux non plus. Mais les choux, eux, ils restent.
> Parle à tes clients. | J’essaie. Je dis : « Il est beau, hein ? » Ils croient que je parle du légume.
? Et ton père ?
@fiers Il tenait cet étal. Le même. Il disait : « Fais comme tu veux », et ça voulait dire : « Fais comme moi. » J’ai repeint l’étal. En vert. La nuit. J’ai attendu qu’il crie. Il a dit : « Tiens. C’est plus gai. »
Il était maraîcher. Il pesait à deux pouces.
> C’était un compliment. + | C’est ce que je me suis dit. Vingt ans après. J’ai de la mémoire, mais elle pousse lentement.
! Son père n’a dit qu’une chose gentille : « Tiens. C’est plus gai. »
? [n2] Tu lui parles encore ?
À l’automne. Quand je retourne la terre. Je lui dis les prix. Il doit être scandalisé.
> Il doit être content. + | … Le poireau est à deux sous, papa. *Il remet la terre bien à plat, du dos de la main, comme on borde quelqu’un.*
`
textes7.jehanne+=`
= Le four
? Il a l’air vieux, ton four.
Il a soixante ans, il fume et il n’en fait qu’à sa tête. On dirait un grand-père. D’ailleurs, je l’appelle Pépé.
> Bonjour, Pépé. #pepe + | *Le four fait « fouf ».* Il t’aime bien. Avec Garin, il fait « pfff ».
> Il est dangereux ? | Seulement quand on lui dit qu’il est vieux. Oups.
? Comment va Pépé ?
@pepe Il a cuit douze assiettes sans en fendre une. Je me méfie. Il prépare quelque chose.
Il tousse. J’ai ramoné. Il a craché une cuillère. Ce n’était pas la mienne.
> Il s’adoucit. #doux9 + | À son âge, on devient sentimental. Hier, il a gardé un bol au chaud toute la nuit. Pour rien. Pour moi.
> Remplace-le. | *Elle se met devant lui, les bras écartés.* Il t’a ENTENDU.
? Un jour, il faudra le changer.
@doux9 Je sais. J’ai déjà gardé une brique. La première, celle du fond. Je la mettrai dans le prochain. Comme ça, il saura où sont les choses.
Peut-être. Mais pas un jour où il fait froid.
> C’est une belle idée. + | C’est ce qu’on fait avec les gens aussi. On garde une brique.
! Une brique de Pépé ira dans le prochain four.
= Les mains
? Tu as les mains abîmées.
Elles ne sont pas abîmées. Elles sont écrites.
> Que disent-elles ? #mains + | Là : une anse trop chaude. Là : un hiver. Et là, cette petite ligne droite… Milo, le jour où il a appris à marcher. Il s’est rattrapé à moi. Il avait des ongles.
> Mets de la crème. | J’en mets. Le soir. La terre la boit.
? Et tes mains, aujourd’hui ?
@mains Une nouvelle ligne. Toute fine. J’ai retenu un vase qui tombait. Je l’ai retenu, {nom}. Moi qui les casse.
Elles tournent encore quand je dors. Garin dit que je fais des bols dans la couverture.
> Pourquoi celui-là ? #retenu + | Parce qu’il tombait tout seul. Quand c’est moi qui casse, c’est un avis. Quand ça tombe, c’est une injustice.
> Tu progresses. | Attention. C’est la petite sœur de « pas mal », cette phrase.
? Tu l’as gardé, le vase rattrapé ?
@retenu Il a une trace de doigts dans l’émail. Les miens. Ça ne partira plus. On dirait qu’il se tient à quelqu’un.
Je les garde rarement. Je les regarde partir.
> Il se tient à toi. + | … Ne dis pas des choses pareilles quand j’ai de la terre plein les mains. Je ne peux pas m’essuyer les yeux.
! Elle a rattrapé un vase. Il garde la trace de ses doigts.
= La vente
? Tu vends facilement ?
Je préfère les gens qui hésitent. Celui qui hésite a vu quelque chose. Celui qui achète tout de suite avait besoin d’un pot.
> J’hésite. #hesite + | *Ses yeux brillent.* Continue. Prends ton temps. Tourne-le. Voilà. Tu ne l’auras peut-être jamais, mais vous vous êtes rencontrés.
> J’ai besoin d’un pot. | Étagère du bas. Deux sous. Sans rancune.
? J’hésite encore.
@hesite Ça fait trois jours. Il a tourné son anse vers la porte. Je ne l’ai pas touché.
Tant mieux. C’est bon pour les deux.
> Je le prends. + | Alors attends. *Elle lui parle à l’oreille. Enfin, à l’anse.* Voilà. Il sait qu’il peut revenir. Les pots reviennent toujours, tôt ou tard. En général, avec de la confiture.
`
textes7.goulven+=`
= Le bateau
? Il est à toi, ce bateau ?
La barque. « Bateau », c’est pour les gens qui ont un chapeau.
> Elle a un nom ? #nom9 + | Gratté. Il y en avait un. … Il en reste le « R ».
> Elle prend l’eau. | Un peu. Ça l’empêche de se croire arrivée.
? Il est toujours là, le « R » ?
@nom9 J’ai voulu le gratter aussi. J’avais le couteau. J’ai repeint autour.
Y a pas de « R ». C’est une rayure.
> Remets les autres lettres. #lettres + | … Y en a cinq. J’ai la peinture. Bleue. Je l’ai depuis neuf ans, dans le coffre. Elle a pas séché. Je la remue.
> C’est mieux ainsi. | Une lettre, ça suffit pour quelqu’un qui sait lire.
? Et les cinq lettres ?
@lettres J’en ai mis deux. « R », « O ». Le petit est passé. Il a rien dit. Il a pris le pinceau. Il a fait le « Z ». Il tremblait. Il brode mieux qu’il peint.
Demain. Il fait trop humide. … Il fait toujours trop humide, au bord de la mer.
> Il reste « ENN ». + | Hmpf. Elle a fini hier. De nuit. Elle a cru que je dormais. Elle a mis un point sur le « N ». Y a pas de point sur le « N ». Je l’ai laissé.
! Sur la barque, il y a de nouveau un nom entier. Avec un point de trop.
= La tempête
? Tu as déjà eu peur, en mer ?
Une fois. Le vent était tombé. Tout. Plus un bruit. J’ai cru que j’étais mort. Puis elle a dit : « T’as les mains froides. » Alors non.
> Vous étiez deux. #deux9 + | On était toujours deux. C’est après, que j’ai eu peur. À terre. Avec du vent, pourtant.
> Le calme, c’est bien. | Le calme, c’est quand t’as quelqu’un à côté pour l’entendre aussi.
? Il y a du vent, aujourd’hui.
@deux9 Il vient du sud. C’est celui qui ramène. Le nord emporte. L’est fait mal aux dents. L’ouest dit n’importe quoi.
Ouais. Il cherche quelque chose. Il a pas dit quoi.
> Il ramène quoi ? + | Des bouts de corde. Des bouts de voix. Et des gens qui posent des questions. *Il te fait une place sur le banc.*
? Tu m’apprends un nœud ?
Celui-là. Une boucle. Le bout passe derrière. Il revient. On serre. C’est un nœud qui tient sous la charge et qui se défait d’un doigt.
> Je recommence. #noeud + | Encore. … Voilà. Celui-là, tu le garderas. Les mains oublient pas. C’est même leur défaut.
> Trop compliqué. | C’est ce que dit la corde aussi, au début.
? J’ai refait ton nœud.
@noeud Montre. … Hmpf. *Il tire. Ça tient. Il défait, d’un doigt.* C’est propre. C’est elle qui me l’a appris. Dis-le-lui, si tu la croises. Dis que c’est de moi. Non. Dis que c’est d’elle.
Fais voir. … C’est un chignon, ça.
> Je le lui dirai. + | Hmpf. … Attends. Dis aussi que j’ai pas froid.
! Le nœud de Goulven, c’est Rozenn qui le lui a appris.
`
textes7.rozenn+=`
= Rire
? Qu’est-ce qui te fait rire ?
Un homard qui a pincé un huissier. En mai. Je n’ai besoin de rien d’autre dans la vie !
> Raconte ! #homard + | Il voulait compter mes caisses ! Il s’est penché ! Le homard a dit NON ! Avec les deux pinces ! L’huissier a signé tout ce que je voulais ! D’une main !
> Le pauvre. | Le homard ? Il va très bien ! Il est à la retraite ! Je lui donne des moules !
? Et le homard ?
@homard Il a un nom, maintenant : Maître Pince. Quand un client marchande trop, je pose la main sur la caisse et je dis : « Voulez-vous parler à Maître Pince ? »
Quel homard ? AH ! Attends, assieds-toi, c’est la meilleure !
> Je veux le rencontrer. + | *Tu te penches. Maître Pince te regarde. Il lève une pince. Très lentement. On dirait un salut.* … Il ne fait ça à PERSONNE.
! Maître Pince, le homard, a pris sa retraite.
= Tresser
? Tu fais tes cordes toi-même ?
Trois brins. Un qui tire, un qui retient, un qui fait la paix. Mets-en deux, ça se bat. Mets-en quatre, ça papote.
> Qui fait la paix, chez toi ? #brins + | Yann. Depuis qu’il sait marcher. On l’a mis au milieu. On ne lui a pas demandé.
> Apprends-moi. | Donne tes doigts ! Pas ceux-là ! … Tu as combien de pouces ?!
? Et le troisième brin ?
@brins Je lui ai demandé pardon. À Yann. Dimanche. Je lui ai dit : « On t’a mis au milieu. » Il a dit : « C’est là qu’il fait le plus chaud. » J’ai pleuré dans un turbot.
Il porte des caisses. Il se porte bien. Il porte tout, celui-là.
> C’est un beau brin. + | C’est le plus beau ! Et maintenant, il a le droit de tirer un peu dans son sens ! *Elle crie vers le quai :* TIRE DANS TON SENS, MON GRAND ! … Il a lâché une caisse. Il a compris.
! Yann était le brin du milieu. Elle lui a demandé pardon.
= La marée
? Tu te lèves avec la marée ?
Avant elle ! Je lui dis : « Debout, feignante ! » Et elle monte ! Elle me craint !
> Elle redescend, aussi. #descend + | Toujours. C’est ce qu’elle fait de mieux. Elle s’en va, elle revient, et elle ne s’excuse jamais. Je devrais lui en vouloir. Je l’admire.
> Tu commandes la mer ! | Et les soles ! Et le facteur !
? La mer est revenue, ce matin ?
@descend À l’heure. Avec une chaussure, un bouchon rouge et une bouteille. Dans la bouteille, il y avait un mot : « Envoyez du vin. » J’ai répondu. J’ai envoyé du vin.
Elle revient toujours ! C’est ma cliente la plus fidèle !
> Un bouchon rouge ? + | *Elle le tourne entre ses doigts.* Il flotte comme les siens. … Je l’ai mis à sécher. Sur SA fenêtre. Pas la mienne. C’est la mer qui l’a rendu. Moi, je n’y suis pour rien.
! Elle a posé un bouchon rouge sur la fenêtre de Goulven. « C’est la mer. »
`
// Des bonjours de tous les jours, sans condition : de quoi passer dix fois devant quelqu'un sans l'entendre radoter.
for(const [id,L] of Object.entries({
 odile:['Tiens-moi ça. … Merci. Tu peux respirer.','Trois épingles dans la bouche, je parle quand même. Admire.','Ton ourlet va bien ? Bien. On ne prend jamais de nouvelles des ourlets.','J’ai recousu un nuage, ce matin. Enfin, une chemise. Très blanche.','Approche. Le jour est bon, de ce côté-ci.','Je t’ai entendu venir : ta doublure chante.'],
 garin:['Hm. Toi.','Ça chauffe. Le fer. Et le reste.','Regarde. Rouge cerise. C’est le bon rouge.','Hm. J’allais justement ne rien dire.','Tu as un clou desserré. Là. … Voilà.','Le silence est bon, aujourd’hui.'],
 isaure:['Entre dans la lumière. Que je voie ce front.','Clémence a ronflé. On s’est tous bien amusés.','Je polis, je pense, je repolis.','Doucement. Celui-ci vient de comprendre qu’il est rond.','Tu as l’air d’avoir une tête qui pense. C’est mauvais pour les rivets.','Bonjour à toi, et bonjour à ton heaume.'],
 aubin:['OYEZ ! … Rien. C’était pour voir.','MÉTÉO : du ciel. Beaucoup de ciel.','J’ai trois annonces et une seule gorge. Choisis !','Tu arrives au milieu d’un « y ». Attends. … « EZ ! » Voilà.','J’ai rêvé en majuscules.','Une question ? Une clameur ? Un sirop ?'],
 basile:['Marche plume. Voilà. Bonjour.','Le bleu a dit un mot. Je crois que c’était « graine ».','Attention à la tête. Pas la tienne. La mienne.','On t’a sifflé. C’est le jaune. Il fait ça à tout le monde. Mais avec toi, il insiste.','J’ai trouvé un œuf dans ma poche. Je n’ose plus m’asseoir.','Ils se taisent. Donc ils t’aiment bien.'],
 perrine:['Oh, te voilà ! Je parlais justement à quelqu’un ! De toi ! Bonjour !','Ferme les yeux, ouvre la bouche ! … Non ? Tu as raison, c’est du sel !','Ça sent bon, hein ? C’est peut-être moi !','Quatorze brioches et un sourire ! C’est l’inventaire !','Je suis à deux doigts de te dire quelque chose !','Tu tombes bien, j’étais sur le point de me parler toute seule !'],
 colas:['Regarde-moi ce chou. On dirait un duc.','Fais-moi penser à ne pas penser à la betterave.','J’ai une carotte à trois jambes. Elle court mal.','Goûte. … Non, ça, c’est mon doigt.','La terre a bien dormi. Moi, par intervalles.','C’est frais, c’est vert, et c’est presque honnête.'],
 jehanne:['Ne touche pas. … Si, touche. Mais demande pardon.','Tu as de la chance : aujourd’hui, je ne casse que l’après-midi.','Celui-là s’appelle « Mardi ». Ne me demande pas pourquoi.','La terre est de bonne humeur. Ça ne durera pas.','Dis quelque chose de vrai. N’importe quoi.','J’ai de l’émail sur le nez ? Laisse. Il est à la mode.'],
 garde1:['Halte. … C’est toi. Repos.','Huit cent douze pas ce matin. Un de trop. J’enquête.','Tout est en ordre. C’est suspect.','Bonjour. Réglementaire, mais sincère.','Tu as deux minutes d’avance sur hier.','Rien à signaler. À part toi. Je te signale.'],
 garde2:['Oh. Tu m’as fait… *Il bâille.* …peur.','Mot de passe ? … Moi, c’est « brioche ». Si tu me le demandes.','Je surveille ce banc. De très près.','Tout est calme. J’y mets du mien.','Tu as vu passer quelqu’un ? Moi non plus.','Bonjour. Enfin, je crois. Il est quelle moitié du jour ?'],
 goulven:['Hmpf.','Te revoilà. Le poisson, lui, non.','Vent d’est. Dents.','Assis. Debout. Fais comme tu veux. Mais fais-le bas.','J’ai rien pris. C’est une bonne journée.','Regarde. … Voilà. C’était ça.'],
 rozenn:['FRAIS ! … Ah, c’est toi ! Frais quand même !','Regarde-moi cette dorade ! Elle a un port de reine !','Tu sens le propre ! C’est louche !','Passe derrière, je t’essuie une chaise ! Enfin, un tonneau !','J’ai vendu une raie à un poète ! Il va l’enterrer !','Parle fort, j’ai la mer dans une oreille !'],
 aldric:['Quelle belle journée beige ! *Le ciel est d’un bleu éclatant.*','Touche-moi cette serge. … Tu l’entends ?','J’ai assorti toute la vitrine. Les gens rient de bonheur.','Tu portes très bien cette couleur. Laquelle est-ce ?'],
 milo:['QUI VA LÀ ? … Oh, c’est toi. Continue.','J’ai une nouvelle cicatrice ! Elle est au feutre !','Un dragon est passé. Il avait des plumes. C’était une poule.','Tu veux voir ma garde ? Regarde ! … T’as vu ?'],
 aubry:['Hein ? … Oui. … Non. Bonjour.','Le levain a mieux dormi que moi.','Je ne dormais pas. Je levais.','C’est aujourd’hui, aujourd’hui ?'],
 thibaud:['Une seconde, j’écoute la croûte.','Le comté a pris l’accent.','Celui-ci est timide. Il faut le couper sans le regarder.','Entre, entre ! Qu’est-ce que ça sent ?'],
 martin:['Oh. Tu es… là. Bien.','Je parlais à… au mur. Il écoute bien.','Orage a éternué. C’était mignon. Voilà. C’est tout ce que j’ai.','Tu as… de bons lacets.'],
 mahaut:['Atch… non. … Fausse alerte.','Les tulipes ont décidé de pencher à gauche. Je respecte.','Tu sens le savon. C’est reposant.','Choisis une couleur. N’importe laquelle. … Oui, je le savais.'],
 florimond:['Dis un mot. N’importe lequel. … « Bonjour » ? Difficile, « bonjour ».','J’ai une mélodie sans jambes. Elle rampe. Elle est très attachante.','Ne bouge plus ! … Non, c’est parti.','Aujourd’hui, je rime en « ou ». C’est doux. C’est fou. C’est tout.'],
 ysee:['Attention, il y a un… Ah. C’était moi.','J’ai mal rangé le mardi.','Lève la tête. Voilà. Maintenant, bonjour.','Tu avances à une vitesse très régulière. Félicitations.'],
 tibere:['« Une silhouette approcha. » Continue, continue.','J’ai un trou entre jeudi et vendredi. Tu y étais ?','Ma plume accroche. Elle doit penser à quelqu’un.','Parle lentement. J’écris petit.'],
 nine:['Tu sais quoi ? … Moi non plus. C’est affreux.','J’ai lavé la nappe du héraut. Il y avait écrit « OYEZ » en sauce.','Approche ! Plus près ! … Non, rien, je regardais ton col.','On m’a dit que tu venais. C’est toi qui me l’as dit, avec tes bottes.'],
 bertrande:['Eau fraîche. Ciel sec. Bien.','Pousse-toi un peu. … Merci.','La fontaine chante faux, ce matin. Un caillou.','Les gens courent. L’eau, non. Elle arrive avant.'],
 anselme:['Assieds-toi, assieds-toi. Pas sur Gustave.','De mon temps, les pavés étaient plus ronds.','J’en étais où ? Ah oui. Le début.','Tu entends mes genoux ? Il va faire beau.'],
 clarisse:['Bonjour. Une fois.','Tes lacets sont conformes.','J’ai sifflé un nuage. Il a reculé.','Je note ta présence. Au crayon. C’est amical.'],
 lison:['Chut ! Je suis invisible. … Tu me vois ? Zut.','J’ai une dent qui bouge ! Écoute !','Moustique a dit « miaou ». Il le pensait vraiment.','On joue à celui qui parle en premier ? … J’ai perdu.'],
 guilhem:['Une affaire ! Non, pas toi, là, derrière ! … Il n’y a personne ? Alors toi !','Mon sac grince. Il a envie de parler.','J’ai un sifflet qui ne siffle pas. Très discret. Très cher.','Tu cherches quelque chose ? Moi aussi !'],
 pernelle:['C’est droit, là ? Penche la tête. Et là ?','J’ai coupé juste ! … C’était la mauvaise planche.','Sens-moi cette sciure. C’est du pin. Il rit toujours un peu.','Tu veux un tabouret ? Il a trois pieds. Il en voulait quatre.'],
 safiya:['Le vent sent le port. Quelqu’un arrive.','Poivre ou patience ? J’ai les deux.','Tu marches comme quelqu’un qui a une histoire.','Bonjour. Respire d’abord. Parle ensuite.'],
 yann:['Oh. Bonjour. C’est… oui.','Pardon, je suis dans ton soleil.','La caisse, là, elle a l’air triste. Non ?','Il y a une mouette qui me suit. Je crois qu’elle s’est trompée.'],
 maelle:['Quel calme. C’est répugnant.','Cap sur toi ! Bonjour !','Tu entends la mer ? Moi, tout le temps. C’est peut-être l’oreille.','J’ai regardé l’horizon. Il y avait une maison devant.'],
 brune:['Bonjour. Menton.','Bien. Pas trop.','Tu respires trop haut. Tout le monde respire trop haut.','J’ai compté tes pas. Il y en avait un joli.'],
 ondine:['Entre, entre ! Tu es… vin chaud ! Non ! Sirop d’orge !','Le banc du fond t’attendait. Il me l’a dit en craquant.','Tibère a renversé l’encre dans la soupe. Elle est très littéraire.','Pose tes soucis au portemanteau. Le troisième crochet.'],
 groslouis:['*Il lève un doigt. Il finit son rang.* … Bonjour.','Il fait un temps à mitaines.','Compte avec moi. Onze. Douze. … Merci.','*Il te regarde de haut en bas.* Quarante-deux mailles.'],
 sibylle:['Respire. … Encore. … Bien. Bonjour.','J’ai rangé les poisons par ordre de politesse.','Tu as bonne mine. C’est suspect, mais bonne.','Théophraste a bâillé. C’est de la poussière. Mais avec élégance.']}))if(textes7[id])textes7[id]+=L.map(s=>'\n* '+s).join('')+'\n'
//@@ glisse.js
'use strict'
// Le doigt fait défiler, partout. Au toucher, le navigateur sait faire, élan compris : il suffit de ne pas l'en empêcher (« touch-action », menus.css).
// À la souris, on tire la page de la même façon. Un rail s'arrête toujours net sur une carte, et ce qui dépasse se devine : le bord s'efface, un chevron attend.
const glisse={zones:'.rail9,.liste9,.texte9,.defile9,#sheetBody,#sheetTabs,.kinds,#nidStock',cran:()=>{},voir:()=>{},montrer:()=>{},rail:()=>({aller(){}})}
{
 const G=glisse,dom=typeof document.createElement==='function'&&!!document.body
 // Où s'arrête un rail lâché en x (en cartes) à la vitesse v (cartes par seconde) : la carte la plus proche, au moins la suivante si le geste était franc.
 G.vise=(x,v,n)=>clamp(abs(v)>.6?Math.round(x+Math.sign(v)*max(.5,min(3,abs(v)*.22))):Math.round(x),0,max(0,n-1))
 // Ce qui reste à voir : h en haut, b en bas, g à gauche, d à droite.
 G.reste=(o,j=5)=>{const X=o.scrollWidth-o.clientWidth,Y=o.scrollHeight-o.clientHeight;return (Y>j?(o.scrollTop>j?'h':'')+(o.scrollTop<Y-j?'b':''):'')+(X>j?(o.scrollLeft>j?'g':'')+(o.scrollLeft<X-j?'d':''):'')}
 if(dom){
  const calme=()=>typeof gentle!=='undefined'&&!!gentle,defile=(o,axe)=>axe==='x'?o.scrollWidth-o.clientWidth>3:o.scrollHeight-o.clientHeight>3
  // ---- Le bord et le chevron --------------------------------------------------------------------------
  const marquer=o=>{
   const s=G.reste(o);if(o.dataset.reste!==s)o.dataset.reste=s
   if(o.matches('.rail9,.texte9,#sheetTabs,.kinds,#nidStock,.rouleau13'))return // ceux-là montrent un bout de la suite
   const bas=s.includes('b');let c=o.chevron9;if(!bas&&!c)return;if(!c||c.parentNode!==o.parentNode){c?.remove();c=o.chevron9=make('i','chevron9');c.setAttribute('aria-hidden','true');o.after(c)}
   c.classList.toggle('la',bas);if(bas){const y=o.offsetTop+o.clientHeight,x=o.offsetLeft+o.clientWidth/2;if(c.y9!==y||c.x9!==x){c.y9=y;c.x9=x;c.style.top=y+'px';c.style.left=x+'px'}}
  }
  G.voir=()=>{for(const o of document.querySelectorAll(G.zones))if(o.offsetParent)marquer(o)}
  document.addEventListener('scroll',e=>{const o=e.target;if(o.matches?.(G.zones))marquer(o)},{capture:true,passive:true})
  setInterval(()=>{if($('#menu').open||!$('#boutique').hidden||!$('#nidBar').hidden)G.voir()},300);window.addEventListener?.('resize',()=>G.voir())
  // Amener un élément dans la vue de sa liste, sans bouger le reste de la page.
  G.montrer=(liste,o,doux=true)=>{if(!o||!liste.offsetParent)return;const r=liste.getBoundingClientRect(),q=o.getBoundingClientRect(),dy=q.top<r.top+8?q.top-r.top-60:q.bottom>r.bottom-8?q.bottom-r.bottom+60:0,dx=q.left<r.left+8?q.left-r.left-40:q.right>r.right-8?q.right-r.right+40:0;if(dx||dy)liste.scrollBy({left:defile(liste,'x')?dx:0,top:defile(liste,'y')?dy:0,behavior:doux&&!calme()?'smooth':'instant'})}
  // ---- Un rail de cartes ------------------------------------------------------------------------------
  // La carte du milieu est la carte choisie. dit(i) à chaque changement ; aller(i) y mène.
  G.rail=(o,dit)=>{
   let but=-1,fin=0;const cartes=()=>[...o.children],place=c=>c.offsetLeft+c.offsetWidth/2-o.clientWidth/2,lire=()=>{const L=cartes(),x=o.scrollLeft;let k=0,d=1e9;L.forEach((c,i)=>{const e=abs(place(c)-x);if(e<d){d=e;k=i}});return {k,d}}
   const juge=()=>{const {k,d}=lire();if(but>=0){if(k===but&&d<3||performance.now()>fin)but=-1;else return}dit(k)}
   o.addEventListener('scroll',juge,{passive:true})
   const aller=(i,doux=true)=>{const L=cartes();i=clamp(i,0,L.length-1);but=doux?i:-1;fin=performance.now()+900;o.scrollTo({left:place(L[i]),behavior:doux&&!calme()?'smooth':'instant'});dit(i)}
   o.addEventListener('click',e=>{const i=cartes().indexOf(e.target.closest?.('.rail9>*'));if(i>=0&&i!==lire().k)aller(i)}) // toucher la carte qui dépasse la fait venir
   let repos=0;o.addEventListener('wheel',e=>{if(abs(e.deltaY)<=abs(e.deltaX)||e.target.closest('.texte9[data-reste*=b],.texte9[data-reste*=h]'))return;const n=performance.now();if(n<repos||abs(e.deltaY)<4)return;repos=n+260;aller(lire().k+Math.sign(e.deltaY))},{passive:true})
   return {aller,lire,place:()=>cartes().map(place)}
  }
  // ---- Une plaque que l'on pousse à gauche ou à droite, un cran tous les 44 pixels -------------------
  let cran9=null
  G.cran=(o,fn)=>{o.classList.add('pousse9');o.addEventListener('pointerdown',e=>{if(e.button>0)return;cran9={id:e.pointerId,x:e.clientX,fn}})}
  document.addEventListener('pointermove',e=>{const q=cran9;if(!q||q.id!==e.pointerId)return;const d=e.clientX-q.x;if(abs(d)>=44){q.x=e.clientX;q.fn(Math.sign(d))}},{passive:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(cran9?.id===e.pointerId)cran9=null},{passive:true})
  // ---- À la souris : tirer comme avec le doigt ---------------------------------------------------------
  let q=null,suite=0
  const zone=(o,axe)=>{for(;o&&o!==document;o=o.parentNode)if(o.matches?.(G.zones)&&defile(o,axe))return o;return null}
  document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||!e.target.closest?.(G.zones)||e.target.closest('input,select,.pousse9'))return;cancelAnimationFrame(suite);q={id:e.pointerId,de:e.target,x:e.clientX,y:e.clientY,o:null,v:0,t:e.timeStamp}},{capture:true,passive:true})
  document.addEventListener('pointermove',e=>{
   if(!q||q.id!==e.pointerId)return;const dx=e.clientX-q.x,dy=e.clientY-q.y
   if(!q.o){if(hypot(dx,dy)<7)return;q.axe=abs(dx)>abs(dy)?'x':'y';q.o=zone(q.de,q.axe);if(!q.o){q=null;return}q.o.classList.add('tire9')}
   const d=q.axe==='x'?dx:dy,dt=max(1,e.timeStamp-q.t);q.o[q.axe==='x'?'scrollLeft':'scrollTop']-=d;q.v=mix(q.v,-d/dt,.45);q.x=e.clientX;q.y=e.clientY;q.t=e.timeStamp
  },{passive:true})
  const lacher=e=>{
   if(!q||q.id!==e.pointerId)return;const {o,axe,t}=q;let v=e.timeStamp-t>90?0:q.v;q=null;if(!o)return
   const avale=e=>{e.preventDefault();e.stopImmediatePropagation()};document.addEventListener('click',avale,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',avale,true),60) // tirer n'est pas toucher
   if(o.matches('.rail9')){const c=[...o.children],pas=c[1]?c[1].offsetLeft-c[0].offsetLeft:1,x=(o.scrollLeft-(c[0].offsetLeft+c[0].offsetWidth/2-o.clientWidth/2))/pas,i=G.vise(x,v*1000/pas,c.length);o.scrollTo({left:c[i].offsetLeft+c[i].offsetWidth/2-o.clientWidth/2,behavior:'smooth'});setTimeout(()=>o.classList.remove('tire9'),420);return}
   let avant=performance.now();const court=now=>{const d=min(40,now-avant);avant=now;v*=Math.exp(-d/260);o[axe==='x'?'scrollLeft':'scrollTop']+=v*d;if(abs(v)>.03)suite=requestAnimationFrame(court);else if(axe==='x'&&typeof onglets13==='object'&&onglets13.caler?.(o))setTimeout(()=>o.classList.remove('tire9'),420);else o.classList.remove('tire9')};suite=requestAnimationFrame(court)
  }
  document.addEventListener('pointerup',lacher,true);document.addEventListener('pointercancel',lacher,true)
  // ---- Les fiches de la ville ---------------------------------------------------------------------------
  // Une fiche s'ouvre toujours en haut ; l'onglet choisi reste sous les yeux.
  {const ouvre=openSheet,peint=renderSheet;openSheet=(...x)=>{const o=$('#sheetBody');ouvre(...x);if(o)o.scrollTop=0;G.voir()}
   renderSheet=(...x)=>{const T9=$('#sheetTabs'),g=T9?.scrollLeft||0;peint(...x);{const vus=new Set();for(const b of $('#sheetBody').querySelectorAll('.places button'))if(vus.has(b.textContent))b.remove();else vus.add(b.textContent)}if(T9?.children.length)T9.scrollLeft=g;G.voir()}}
  // Sur le plan, on touche la carte elle-même : le lieu le plus proche du doigt répond, à un demi-pouce près.
  document.addEventListener('click',e=>{
   const c=e.target.closest?.('.chart');if(!c||sheet?.tab!=='carte')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*118-58,z=104-(e.clientY-r.top)/r.height*92,L=[...shops,...doors.filter(o=>!o.inside&&o.x>-900)].map(o=>({o,d:hypot(o.x-x,o.z-z)})).sort((p,q)=>p.d-q.d)[0]
   if(L&&L.d*r.width/118<30){sonMenu?.('choix');guideTo({name:L.o.name,x:L.o.x,z:L.o.z})}
  })
  // Les flèches du clavier passent d'un mode à l'autre.
  document.addEventListener('keydown',e=>{if(!$('#menu').open||!accueil.touches||['SELECT','INPUT'].includes(e.target?.tagName))return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();accueil.touches(d)}})
 }
}
//@@ accueil.js
'use strict'
// L'accueil : un poteau de carrefour, une planche par destination, quatre boucliers dessous. Les réglages et les modes de combat ont leur page.
// Les anciens réglages restent dans la page, cachés : chaque carte les actionne, et game.js les lit comme avant.
const accueil={vue:'jeu',titre:true,ouvert:false,rayons:[],vues:{},medailles:[],avis:[]} // rayons : ce que d'autres modules ajoutent aux Réglages, rayons.push(o=>un élément) ; o donne les outils du menu
// vues.nom={titre,corps(o),pied?(o)} : une page de plus ; medailles.push(['nom','Titre']) : son bouton rond, à côté des autres ; avis.push(()=>rien, ou {petit,grand,texte,bouton,fn,ferme?}) : ce qui passe avant l'annonce du rival
{
 const A=accueil,box=$('#menu'),dom=typeof document.createElement==='function'&&!!box?.append&&!!document.body
 const rivaux={lecon:['Leçon','Dame Brune t’apprend neuf gestes'],passif:['Entraînement','Un rival immobile, ta vie revient'],ecuyer:['Écuyer','Il débute et se relève une seule fois'],chevalier:['Chevalier','Il rend coup pour coup'],duel:['Champion','Il lit tes habitudes'],...(niveaux.maitre?{maitre:['Maître d’armes','Il feinte, enchaîne et te punit'],legende:['Légende','Il ne te laisse rien passer']}:{})}
 const arenes={all:'Quatre terrasses',x:'Rampes latérales',z:'Belvédères',marche:'Cour du marché',pont:'La Passerelle'},temps={0:'Sans limite',120:'2 minutes',180:'3 minutes'}
 const aide=['Bouger','Gagner','Frapper','Au tapis','Au sol','L’armure et le corps','La vue','La charge','L’énergie et la garde','Saisir','Les armes','Les tonneaux','La ville','Au clavier']
 const pose=(k,v)=>{const o=$(k);if(o){o.value=v;o.dispatchEvent(new Event('change'))}if(k==='#rival'&&niveaux[v]){niveau=v;keep.set('niveau',v)}},lire=k=>$(k)?.value // le niveau vaut aussi pour les tournois de la ville
 const el2=(tag,cls,...kids)=>{const e=make(tag,cls);e.append(...kids.filter(k=>k!==null&&k!==undefined));return e},bouton=(cls,fn,...kids)=>{const b=el2('button',cls,...kids);b.type='button';b.onclick=fn;return b}
 const bruit=k=>{if(typeof sonMenu==='function')sonMenu(k);else foley(900,600,.04,.07)} // bruitage.js : bois, fer et lame
 const vers=vue=>{bruit(vue==='jeu'?'retour':'ouvre');A.vue=vue;A.pose9=true;peindre()}
 // Partir d'un lieu à l'autre, derrière le rideau noir de la ville. Toute planche qui n'est pas « Histoire » rend d'abord la partie libre (recit.js).
 const enHistoire=()=>typeof recit==='object'&&recit.on,partir=fn=>{if(enHistoire())recit.sortir();bruit('destination');oldPause=false;box.close();veil(()=>{if(!roam.active)roam.enter();else{closeSheet();hush();if(roomNow)leaveRoom(true)}fn()})},entrer=k=>{const v=veil;veil=f=>f();enterRoom(k);veil=v}
 const surPlace=(x,z,h=PI)=>{const w=toWorld(x,z);dismount(a,true);a.x=w.x;a.z=w.z;a.h=gateAngle+h;here={x,z};a.floor=here.z>19.4?ground(x,z):level(w.x,w.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;setOutside(z>25)}
 Object.assign(A,{partir,entrer,surPlace})
 const lieux={
  histoire:()=>{if(enHistoire()&&!ended){bruit('retour');oldPause=false;box.close();return}bruit('destination');oldPause=false;box.close();veil(()=>recit.entrer())},
  ville:()=>{if(roam.active&&!roomNow&&!enHistoire()){bruit('retour');oldPause=false;box.close();return}partir(()=>surPlace(0,33.5))},
  maison:()=>{if(!enHistoire()&&typeof biens==='object'&&biens.rentrer(partir,surPlace))return;if(roomNow===rooms.logis&&!enHistoire()){bruit('retour');oldPause=false;box.close();return}partir(()=>{const d=doors.find(o=>o.id==='logis');surPlace(d.x,d.z,atan2(-d.x,-(d.z-67))+PI);entrer('logis')})},
  chevalier:()=>partir(()=>{const d=doors.find(o=>o.id==='logis');surPlace(d.x,d.z);entrer('logis');allerMiroir()}),
  tournoi:()=>partir(()=>{const enCours=typeof gala==='object'&&['lice','appel'].includes(gala.phase);if(enCours)surPlace(.6,12.4);else{surPlace(.2,72.6);if(typeof gala==='object'&&gala.phase==='repos')galaCall()}})}
 for(const k in lieux){const f=lieux[k];lieux[k]=()=>{const T9=typeof fresque19==='object'?fresque19:{};T9.but=k;try{return f()}finally{T9.but=''}}} // fresque.js : l'image du lieu où l'on va
 const etatTournoi=()=>typeof gala!=='object'?'':gala.phase==='annonce'?(gala.enrolled?'Ta place est prise · ':'Inscriptions ouvertes · ')+galaClockText(gala.left):gala.phase==='appel'?'C’est ton tour !':gala.phase==='lice'?'Les duels ont commencé':gala.phase==='sacre'?'Champion : '+gala.champion.name:'Fais sonner l’annonce'
 // Un poteau de carrefour : une planche par destination. Le nom est peint dans l'image (atelier/habit.py), et dit aux lecteurs d'écran.
 const noms9={ecuyer:'Écuyer',chevalier:'Chevalier',duel:'Champion',maitre:'Maître d’armes',legende:'Légende'},echelle9=Object.keys(niveaux).sort((x,y)=>niveaux[x]-niveaux[y])
 const fleche=(k,titre,note,fn)=>{const b=bouton('fleche '+k,()=>{A.pose9=true;fn()},el2('i','sang9'),note?el2('small','note9',note):null);b.setAttribute('aria-label',titre+(note?' : '+note:''));return b}
 const pointes=n=>{const e=make('i','');for(let i=0;i<echelle9.length;i++)e.append(make('b',i<=n?'plein':''));return e}
 const rivalAnnonce=()=>{const q=foeLook?.passant&&(panoplies.garde||A.neuf)?foeLook.passant:null;return q?[q.nom,q.mot||'']:['Un nouveau rival','Il t’attend au milieu de la lice.']}
 function jeu(){
  const debut=!learned&&purse.duels<=2&&!keep.get('sansLecon',false),combat=()=>$('#play').click(),frappe=()=>{const e=A.corps.querySelector('.combattre');if(!e||e.classList.contains('tranche'))return combat();e.classList.add('tranche');bruit('combattre');setTimeout(combat,230)},q=lire('#rival'),i=max(0,echelle9.indexOf(q)),cran=n=>()=>{const j=max(0,echelle9.indexOf(lire('#rival'))),k=clamp(j+n,0,echelle9.length-1);if(k===j)return;pose('#rival',echelle9[k]);A.pose9=true;peindre();bruit('choix')}
  const moins=bouton('moins',cran(-1),'‹'),plus=bouton('plus',cran(1),'›'),nom=noms9[echelle9[i]]||echelle9[i],[qui,mot9]=rivalAnnonce();moins.setAttribute('aria-label','Rival plus facile');plus.setAttribute('aria-label','Rival plus fort');moins.disabled=!i;plus.disabled=i===echelle9.length-1
  const dit9=A.avis.map(f=>f()).find(Boolean),cote=el2('span','',make('strong','',q==='passif'?'Entraînement':nom),pointes(i)),avis=dit9?el2('div','avis9 neuf',make('small','',dit9.petit),make('strong','',dit9.grand),make('p','',dit9.texte||''),bouton('gold',()=>{bruit('destination');dit9.fn()},dit9.bouton)):el2('div','avis9'+(debut?' neuf':''),make('small','',debut?'Première fois ?':'Ton rival'),make('strong','',debut?'Prends la leçon':qui),make('p','',debut?'Dame Brune t’apprend neuf gestes en deux minutes.':mot9),debut?bouton('gold',()=>{bruit('destination');pose('#rival','lecon');combat()},'La leçon'):null);glisse.cran(cote,n=>cran(n)())
  const F9=dit9?dit9.ferme:debut?()=>keep.set('sansLecon',true):null
  if(F9){const f=bouton('ferme9',()=>{F9();A.pose9=true;bruit('retour');peindre()},'');f.setAttribute('aria-label','Fermer cette proposition');avis.append(f)}
  return el2('div','carrefour',el2('div','mat9'),el2('div','titre9'),el2('div','fleches',fleche('combattre','Combattre','',frappe),el2('div','cran9',moins,cote,plus),typeof recit==='object'?fleche('histoire','Histoire',recit.etiquette(),lieux.histoire):null,fleche('modes','Modes de combat','',()=>vers('modes')),fleche('ville','La ville','',lieux.ville),fleche('tournoi','Grand Tournoi',etatTournoi(),lieux.tournoi)),avis)
 }
 const medaille=(k,titre,fn)=>bouton('medaille '+k,fn,make('i',''),make('span','',titre))
 const raccourcis=()=>[...(typeof visage==='object'?[medaille('chevalier','Ton chevalier',lieux.chevalier)]:[]),medaille('maison','Ta maison',lieux.maison),...A.medailles.map(([k,n])=>medaille(k,n,()=>vers(k))),medaille('reglages','Réglages',()=>vers('duel')),medaille('aide','Comment jouer',()=>vers('aide'))]
 // Les modes de combat : un rail de parchemins que l'on pousse du doigt, un par mode ; sur grand écran la liste reste à côté et suit.
 // La force du rival et le départ restent en bas, sous le pouce, et valent pour la carte du milieu. Les modes du jeu (modes9) quand ils sont là, puis la leçon et l'entraînement.
 const seuls9=[
  {cle:'lecon',nom:'La leçon',phrase:'Dame Brune t’apprend neuf gestes.',regles:'Deux minutes, à ton rythme. Rien à perdre, rien à gagner que l’adresse.',image:'mode-lecon.webp',niveaux:[],lance:()=>{pose('#rival','lecon');$('#play').click()}},
  {cle:'passif',nom:'Entraînement',phrase:'Un rival immobile, et ta vie revient.',regles:'Pour essayer tes armes et tes coups, aussi longtemps que tu veux.',image:'mode-entrainement.webp',niveaux:[],lance:()=>{pose('#rival','passif');$('#play').click()}}]
 const listeModes=()=>[...(typeof modes9==='object'?modes9:[{cle:'duel',nom:'Duel',phrase:'Un contre un, jusqu’au dernier souffle.',regles:'',image:'mode-duel.webp',niveaux:echelle9,camps:[1,1],lance:()=>$('#play').click()}]),...seuls9]
 // Un écu par chevalier : ton camp en bleu, l'autre en rouge ; chacun pour soi, chacun sa couleur.
 const ecus9=camps=>{const e=make('div','camps9'),seul=camps.length>2,teintes=['#2f70d2','#cb2c20','#2f8f4e','#d99a1e'];e.innerHTML=camps.map((n,c)=>'<span>'+('<svg viewBox="0 0 20 24"><path d="M2 2h16v9q0 8-8 11-8-3-8-11z" fill="'+teintes[c]+'"/></svg>').repeat(n)+'</span>').join(seul?'':'<b>contre</b>');return e}
 const fixe9={legendes:()=>'Toujours redoutables',defi:()=>typeof defiDuJour==='function'?'Force du jour : '+(noms9[defiDuJour().force]||''):'Force du jour',lecon:()=>'À ton rythme',passif:()=>'Sans danger'}
 function pageModes(){
  const L=listeModes();let ici=max(0,L.findIndex(m=>m.cle===A.mode))
  const carte=m=>{const image=make('div','image9');image.style.backgroundImage=`url(${m.image})`;const e=el2('article','fiche9',image,el2('div','texte9',make('h3','',m.nom),make('p','phrase9',m.phrase||''),m.camps?ecus9(m.camps):null,make('p','regles9',m.regles||''),make('p','etat9',m.etat||''),m.prime?el2('p','prime9',make('i',''),make('span','',m.prime)):null));e.setAttribute('aria-label',m.nom);return e}
  const liste=el2('div','liste9',...L.map((m,i)=>{const vue=make('i','');vue.style.backgroundImage=`url(${m.image})`;return bouton('mode9',()=>{bruit('choix');rail.aller(i)},vue,el2('span','',make('strong','',m.nom),make('em','',m.etat||'')))}))
  const R9=el2('div','rail9',...L.map(carte)),points=el2('div','points9',...L.map(()=>make('i','')));points.setAttribute('aria-hidden','true')
  const lancer=()=>{const m=L[ici];bruit('combattre');if(m.lance)m.lance();else lancerMode(m.cle,{niveau})}
  const force=make('strong',''),epees=make('div','epees9'),plaque=el2('span','',force,epees),moins=bouton('moins',()=>cran(-1),'‹'),plus=bouton('plus',()=>cran(1),'›'),avant=bouton('moins pas9',()=>rail.aller(ici-1,true),'‹'),apres=bouton('plus pas9',()=>rail.aller(ici+1,true),'›')
  moins.setAttribute('aria-label','Rivaux plus faciles');plus.setAttribute('aria-label','Rivaux plus forts');avant.setAttribute('aria-label','Mode précédent');apres.setAttribute('aria-label','Mode suivant')
  const rang=N=>N.length?(N.includes(niveau)?N.indexOf(niveau):N.length-1):-1,cran=n=>{const N=L[ici].niveaux||[],i=rang(N),j=clamp(i+n,0,N.length-1);if(N.length<2||j===i)return;pose('#rival',N[j]);bruit('choix');accorder()}
  // Tout ce qui dépend de la carte du milieu et de la force choisie. Rien ne change de taille : on glisse sans que la page bouge.
  const accorder=()=>{const m=L[ici],N=m.niveaux||[],i=rang(N);A.mode=m.cle;if(i>=0&&N[i]!==niveau)pose('#rival',N[i])
   force.textContent=i>=0?noms9[N[i]]||N[i]:fixe9[m.cle]?.()||'';epees.replaceChildren(...(i>=0?[pointes(echelle9.indexOf(N[i]))]:[]));force.parentNode.parentNode.classList.toggle('fixe9',N.length<2);moins.disabled=i<=0;plus.disabled=i<0||i>=N.length-1;avant.disabled=!ici;apres.disabled=ici===L.length-1
   for(const [k,b] of [...liste.children].entries()){coche(b,k===ici);b.querySelector('em').textContent=L[k].etat||''}for(const [k,c] of [...R9.children].entries()){c.classList.toggle('ici',k===ici);c.querySelector('.etat9').textContent=L[k].etat||''}for(const [k,o] of [...points.children].entries())o.className=k===ici?'ici':''}
  const cranB=el2('div','cran9',moins,plaque,plus),rail=glisse.rail(R9,i=>{if(i===ici)return;ici=i;bruit('survol');accorder();glisse.montrer(liste,liste.children[i])});glisse.cran(plaque,cran)
  A.poser=()=>{accorder();rail.aller(ici,false);glisse.montrer(liste,liste.children[ici],false)};A.touches=d=>rail.aller(ici+d,true)
  return el2('div','modes9',liste,R9,el2('div','bas9',cranB,el2('div','suite9m',avant,points,apres),bouton('gold large',lancer,'Au combat')))
 }
 const rayon=(titre,cls,...kids)=>el2('section',cls,make('h3','',titre),el2('div','choix',...kids)),coche=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));return b}
 function duel(){
  const riv=lire('#rival'),ar=lire('#layout'),du=lire('#duration'),li=lire('#rules')==='libre',choisir=(k,v)=>()=>{pose(k,v);peindre();bruit('choix')}
  const v=el2('div','reglage',
   rayon('Rival','qui',...Object.entries(rivaux).map(([k,[n,d]])=>coche(bouton('carte',choisir('#rival',k),make('strong','',n),make('small','',d)),k===riv))),
   rayon('Arène','ou',...Object.entries(arenes).map(([k,n])=>{const b=coche(bouton('vue',choisir('#layout',k),make('strong','',n)),k===ar);b.style.backgroundImage=`url(menu-arene-${k}.webp)`;return b})),
   el2('div','duo',rayon('Durée','',...Object.entries(temps).map(([k,n])=>coche(bouton('puce',choisir('#duration',k),n),k===du))),
   rayon('Tenues','',coche(bouton('puce',choisir('#rules','classique'),'En armure'),!li),coche(bouton('puce',choisir('#rules','libre'),'Au choix'),li))),confort())
  if(li)v.append(A.libre)
  // Les broderies gagnées se portent ; les autres disent comment on les gagne.
  v.append(rayon('Broderie de cape','capes',...[...armorial12.liste().map(k=>[k,blasons[k]]),...Object.entries(blasons)].map(([k,B])=>{const eu=book.won.includes(k)||armorial12.sien(k)>=0,toile=make('span','toile'),brode=armorial12.image(B.art,128);if(brode){const c=make('canvas','brode12a');c.width=c.height=128;c.getContext('2d').drawImage(brode,0,0);toile.append(c)}else toile.innerHTML='<svg viewBox="-1 -1 12 12" style="fill:#'+B.color.toString(16).padStart(6,'0')+'">'+B.art.flatMap((l,y)=>[...l].map((c,x)=>c==='#'?`<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`:'')).join('')+'</svg>'
   const c=bouton('cape',()=>{if(eu)choisir('#emblem',k)();else bruit('refus'),mot('Dans un même duel : '+Object.values(B.deeds).join(', ').toLowerCase()+'.')},toile,make('strong','',B.name),eu?null:make('small','',Object.values(B.deeds).join(' · ')));if(!eu)c.classList.add('close');return coche(c,book.worn===k)})))
  for(const f of A.rayons){const e=f({rayon,inter,geste,coche,bouton,el2,bruit,peindre,mot});if(e)v.append(e)}
  return v
 }
 // Des interrupteurs : ce qui se règle une fois pour toutes.
 const inter=(titre,note,on,fn)=>{const b=coche(bouton('inter',()=>{fn();peindre();bruit('reglage')},el2('span','',make('strong','',titre),make('small','',note)),make('i','')),on);return b}
 // Un geste : même planche qu'un interrupteur, une flèche à la place du taquet.
 const geste=(titre,note,fn)=>bouton('inter geste10',fn,el2('span','',make('strong','',titre),make('small','',note)),make('i',''))
 const tailles={.88:'Petits',1:'Normaux',1.14:'Grands'},taille=k=>{keep.set('taille',+k);document.documentElement?.style.setProperty('--taille',k)}
 const confort=()=>rayon('Confort','confort',
  inter('Sang et blessures',$('#gore')?.checked!==false?'Le sang et les membres perdus se voient':'Ni sang ni coupure, des pansements',$('#gore')?.checked!==false,()=>{const o=$('#gore');o.checked=!o.checked;o.dispatchEvent(new Event('change'))}),
  inter('Son et musique','',!muted,()=>$('#audio').onclick?.()),
  inter('Vue verrouillée','La caméra garde le rival en face',!!fight.locked,()=>setMire(!fight.locked,true)),
  inter('Garde dirigée','À l’essai : bloque du côté d’où vient le coup',escrime.option,()=>escrime.regler(!escrime.option)),
  el2('div','duo9',make('strong','','Boutons'),...Object.entries(tailles).sort((x,y)=>x[0]-y[0]).map(([k,n])=>coche(bouton('puce',()=>{taille(k);peindre();bruit('reglage')},n),+k===+keep.get('taille',1)))))
 taille(keep.get('taille',1))
 const proprete=()=>document.body?.classList?.toggle('propre',$('#gore')?.checked===false);listeners.push(name=>{if(name==='gore'||name==='ready')proprete()});proprete()
 function peindre(){
  if(!dom||!A.ouvert)return
  const V=A.corps;vieux.append(A.libre);const haut=A.dite===A.vue?V.querySelector('.defile9')?.scrollTop||0:0;A.dite=A.vue;V.className='corps '+A.vue
  const outils={rayon,inter,geste,coche,bouton,el2,bruit,peindre,mot,vers},P9=A.vues[A.vue];A.poser=A.touches=null;V.replaceChildren(P9?el2('div','defile9',P9.corps(outils)):A.vue==='duel'?el2('div','defile9',duel()):A.vue==='modes'?pageModes():A.vue==='aide'?el2('div','defile9',el2('div','regles',...A.pages.map((p,i)=>{const c=el2('article','',make('h3','',aide[i]||''),make('p','',p));return c}))):jeu())
  box.classList.toggle('carrefour9',A.vue==='jeu');box.classList.toggle('pose9',!!A.pose9);A.nom.textContent=P9?P9.titre:A.vue==='duel'?'Réglages':A.vue==='modes'?'Modes de combat':A.vue==='aide'?'Comment jouer':'Les Heaumes';A.retour.hidden=A.vue==='jeu';setText('#purseMenu',String(purse.coins));A.reprise.hidden=A.neuf||A.vue!=='jeu'
  A.pied.className='pied '+A.vue;A.pied.replaceChildren(...(P9?P9.pied?.(outils)||[]:A.vue==='jeu'?raccourcis():A.vue==='duel'?[bouton('gold large',()=>{bruit('combattre');$('#play').click()},'Au combat')]:[]))
  A.poser?.();if(haut)V.querySelector('.defile9').scrollTop=haut;glisse.voir()
 }
 const vieux=dom?el2('div','anciens'):null;let silence=0
 const mot=s=>{A.mot.textContent=s;clearTimeout(silence);silence=setTimeout(()=>A.mot.textContent='',4200)}
 A.redire=()=>{if(A.ouvert)peindre()}
 if(dom){
  // Les anciens champs passent derrière le rideau ; la tenue libre et l'aide gardent leur contenu.
  A.pages=[...box.querySelectorAll('details p')].map(p=>p.textContent);A.libre=$('#custom');vieux.hidden=true;vieux.append(...box.childNodes);box.className='accueil'
  A.nom=make('h2','','Les Heaumes');A.retour=bouton('retour',()=>vers('jeu'),'‹');A.retour.setAttribute('aria-label','Revenir');A.corps=make('div','corps');A.pied=make('div','pied');A.mot=make('p','mot','');A.mot.setAttribute('role','status');const c=el2('span','coins',make('i',''),make('b','',''));c.lastChild.id='purseMenu'
  A.reprise=bouton('reprise',()=>{bruit('retour');box.close()},'Reprendre');box.append(el2('div','tete',A.retour,A.nom,A.mot,c,A.reprise),A.corps,A.pied,vieux)
  const avant=$('#kit').onclick;$('#kit').onclick=$('#newMode').onclick=e=>{A.neuf=false;A.ouvert=true;A.titre=false;A.vue='jeu';A.pose9=false;avant?.(e);if(!bot&&!A.vu)pose('#rival',purse.duels?niveau:'ecuyer');A.vu=true;peindre()}
  let fuite=-9999;const fermer=box.onclose;box.onclose=e=>{if(A.neuf&&performance.now()-fuite<400){box.showModal();return}if(typeof arrivee==='object')arrivee.finir();box.classList.remove('neuf10');A.ouvert=false;A.neuf=false;fermer?.(e)};box.addEventListener('cancel',e=>{if(A.vue!=='jeu'){e.preventDefault();vers('jeu')}else if(A.neuf){e.preventDefault();fuite=performance.now()}})
  // Échap, au menu d'arrivée : rien n'a commencé, il n'y a rien derrière. Le fermer jetait le joueur dans l'entraînement qui attend en fond. Certains navigateurs ferment quand même au deuxième Échap : le menu revient.
  listeners.push(name=>{if(name==='partie'&&A.ouvert)peindre()}) // une autre partie, ou la sauvegarde qui arrive tard : la page se remet à jour
  const nomKit=$('#kit span');if(nomKit)nomKit.textContent='Menu';$('#kit').setAttribute('aria-label','Menu du jeu')
  setInterval(()=>{if(A.ouvert&&A.vue==='jeu'&&typeof gala==='object'&&gala.phase==='annonce'){const s=A.corps.querySelector('.fleche.tournoi .note9');if(s)s.textContent=etatTournoi()}},1000)
  // Le menu est la première chose que l'on voit : il se pose dès que la page est lue, et l'arène finit de se bâtir derrière lui.
  // Un appui trop rapide n'est pas perdu : la planche s'allume, et elle part dès que tout est prêt.
  // Pendant ce temps, les deux chevaliers de l'arrivée se ruent : le menu s'ouvre tout de suite, et les planches se plantent quand les lames se touchent (arrivee.js).
  A.accueillir=()=>{const film=typeof arrivee==='object'?arrivee:null;if(!A.titre||box.open||roam.active||wire||ended||paused||school){film?.finir();return}
   const dans=film?.frapper()||0;A.vole=performance.now()+dans+1050;box.style.setProperty('--choc10',dans+'ms');box.classList.toggle('arrive10',dans>0);box.classList.add('neuf10');$('#kit').onclick();A.neuf=true;peindre()}
  // Les planches volent encore ? C'est leur place qui compte, pas l'endroit où elles passent.
  box.addEventListener('click',e=>{
   if(!e.detail||performance.now()>(A.vole||0))return;const o=[...box.querySelectorAll('.fleche,.medaille,.cran9 button,.avis9 button')].find(b=>{const p=b.offsetParent?.getBoundingClientRect(),x=e.clientX-p?.left-b.offsetLeft,y=e.clientY-p?.top-b.offsetTop;return x>=0&&y>=0&&x<=b.offsetWidth&&y<=b.offsetHeight})
   if(o&&o!==e.target.closest?.('button')){e.preventDefault();e.stopImmediatePropagation();o.click()}},true)
  const portes='.combattre,.histoire,.ville,.tournoi,.medaille.chevalier,.medaille.maison,.gold';let retenue=null
  box.addEventListener('pointerdown',e=>{if(typeof aisance==='object'&&e.target?.closest?.(portes))aisance.treve=performance.now()+1500},true) // le jeu va partir : plus rien de lourd ne commence
  box.addEventListener('click',e=>{const b=e.target?.closest?.(portes);if(coulisses.pret||!b)return;e.preventDefault();e.stopImmediatePropagation();for(const o of box.querySelectorAll('.attend9'))o.classList.remove('attend9');b.classList.add('attend9');retenue=portes.split(',').find(q=>b.matches(q));if(typeof aisance==='object')aisance.presse=true;bruit('choix')},true)
  const preparer=()=>{if(coulisses.pret)return;if(paused)coulisses.avance(20);later(preparer,typeof aisance==='object'&&aisance.attend&&!aisance.presse?16:0)}
  // D'abord le chargement, puis le film en entier, puis le menu (depart.js) ; ce qui reste de l'arène se bâtit derrière lui.
  depart.quand(()=>depart.montrer(A.accueillir,preparer))
  listeners.push(name=>{if(name!=='ready')return;const q=retenue;if(q&&typeof aisance==='object')aisance.treve=performance.now()+1500;retenue=null;if(typeof aisance==='object')aisance.presse=false
   later(()=>{const b=q&&box.open?box.querySelector(q):null;b?.classList.remove('attend9');if(b)b.click();else if(box.open&&paused&&!stage)draw()},q?0:30)}) // une image dessinée derrière le menu : la première du combat n'attendra pas
 }
}
//@@ billets.js
'use strict'
// Les messages. Tout ce qui s'affiche tout seul se ferme d'un toucher ou d'un petit glissé : la phrase du moment, les billets du duel, l'annonce du tournoi,
// la leçon (qui se replie), les bulles. Une croix quand il doit rester plus de deux secondes ; jamais deux à la fois à la même place : le second attend son tour.
// Le doigt qui ferme ne fait que cela : ni coup, ni pas, ni vue qui tourne.
const billets={attente:null,depuis:-9,long:false,texte:'',tus:{},vus:{},patience:5,annonce:()=>false,fermer(){},ceder(){},revoir(){},placer(){}}
{
 const B=billets,dom=typeof document.createElement==='function'&&!!document.body,sortie=()=>$('output'),long=d=>d>2
 // De combien descendre une phrase ou un billet posé en p pour ne toucher aucun des billets L. Des cadres {left,right,top,bottom}.
 B.dessous=(p,L,jeu=5)=>{let y=0;for(const q of [...L].sort((a,b)=>a.top-b.top))if(p.left<q.right&&p.right>q.left&&p.top+y<q.bottom+jeu&&p.bottom+y>q.top-jeu)y=q.bottom+jeu-p.top;return y}
 // ---- La phrase du moment ------------------------------------------------------------------------------
 const parler=say,montre=(s,d)=>{B.texte=s;B.long=!!s&&long(d);B.depuis=t;const o=sortie();o?.classList?.toggle('long9',B.long);o?.classList?.remove('part9','fin26');if(s)B.aPlacer=true}
 say=(s,d=1.36)=>{
  d=min(d,B.patience)
  // Le héraut tient la place, ou l'on vient à peine de lire une première nouvelle en ville : celle-ci attend. En combat, la dernière compte seule.
  const lit=roam?.active&&B.long&&msg>0&&t-B.depuis<1.1&&s!==B.texte
  if(s&&(B.annonce()||lit&&d>=1.6)){if(d>=1.6||!B.annonce())B.attente={s,d};if(lit)msg=min(msg,1.7);return} // sous l'annonce, un mot bref (« Bloqué ! ») est perdu plutôt que dit trop tard
  if(!s)B.attente=null
  B.dire(s,d)
 }
 B.dire=(s,d)=>{parler(s,d);montre(s,d)} // l'écriture seule, une fois tous les tris faits ; repit.js la retarde de deux images en plein coup
 B.suite=()=>{const q=B.attente;if(q&&msg<=0&&!B.annonce()){B.attente=null;parler(q.s,q.d);montre(q.s,q.d)}}
 // L'annonce arrive pendant qu'une phrase est là : elle prend la place, et la phrase, si elle est longue, revient après elle.
 B.ceder=()=>{const o=sortie();if(B.long)B.attente??={s:B.texte,d:max(1.6,msg)};msg=0;B.long=false;if(o){o.value='';o.classList?.remove('long9','part9','fin26')}}
 // À la fin de son temps, elle s'efface en douceur au lieu de disparaître d'un coup.
 {const affiche=updateHud;updateHud=()=>{affiche();if(B.long&&msg>0&&msg<.38&&!B.attente)sortie()?.classList?.add?.('fin26');if(msg>0&&B.annonce())B.ceder();else if(B.attente)B.suite()}}
 // Fermée, une astuce ne revient plus : elle est lue.
 B.fermer=(sens=0)=>{
  if(!(msg>0))return false;const h=hints.find(h=>h[1]===B.texte);if(h)learn9(h[0]);msg=0;B.long=false;const o=sortie();if(!o)return true;if(!dom){o.value='';return true}
  o.style.setProperty('--va9',sens*70+'px');o.classList.add('part9');setTimeout(()=>{if(msg<=0){o.value='';o.classList.remove('part9','long9')}},150);return true
 }
 // ---- Les billets du duel : contrat, petit défi, ce que le rival a compris -------------------------------
 // Fermé, un billet le reste tant qu'il dit la même chose ; le petit défi, jusqu'au duel suivant, mais sa réussite s'annonce.
 const cle={contract:o=>o.textContent,reading:o=>o.textContent,petit9:o=>o.classList.contains('fait9')?'fait':'duel'}
 B.taire=id=>{const o=$('#'+id);if(o)B.tus[id]=cle[id](o);B.revoir();B.placer()}
 B.revoir=()=>{for(const id in cle){const o=B.tus[id]!==undefined&&$('#'+id);if(!o||!o.classList)continue;const k=cle[id](o);if(k!==B.tus[id]&&!(id==='petit9'&&B.tus[id]==='fait')){delete B.tus[id];o.classList.remove('tu9')}else o.classList.add('tu9')}}
 listeners.push(name=>{if(name==='round'){delete B.tus.petit9;$('#petit9')?.classList?.remove?.('tu9');B.fait=0;B.vus={}}})
 // En duel, rien ne reste sous les yeux plus de cinq secondes : le contrat, le petit défi, ce que le rival a compris s'en vont d'eux-mêmes, et ne reviennent que s'ils ont du neuf
 // à dire. La leçon, elle, se replie sur sa languette : un toucher la rouvre, l'étape suivante aussi.
 // Le but de l'histoire, une fois lu, se range dans son médaillon ; un toucher le rouvre (recit.js), un nouveau but aussi.
 const but26=enVille=>{const o=$('#objectif9');if(!o?.classList||o.hidden)return;const k=o.textContent;if(enVille||k!==B.but){B.but=enVille?'':k;B.lu=t;o.classList.remove('plie26')}else if(t-B.lu>B.patience+1.5)o.classList.add('plie26')}
 B.lasser=()=>{but26(!!roam?.active);if(roam?.active||paused||typeof stage==='object'&&stage){B.vus={};return}
  for(const id of ['contract','petit9','reading','coach']){const o=$('#'+id),plie=id==='coach'?'plie9':'tu9';if(!o||o.hidden||!o.textContent||!o.classList||o.classList.contains(plie)){delete B.vus[id];continue}
   const k=id==='coach'?o.textContent.split(' · ')[0]:cle[id](o),v=B.vus[id];if(!v||v.k!==k){B.vus[id]={k,t};continue}if(t-v.t>B.patience){delete B.vus[id];if(id==='coach')o.classList.add(plie);else B.taire(id)}}}
 if(dom){
  B.annonce=()=>!!$('#galaBanner')?.classList.contains('on')
  // Les billets se rangent l'un sous l'autre, et la phrase du moment dessous : chacun descend juste ce qu'il faut pour ne rien couvrir.
  const ranger=(o,L)=>{const ya=parseFloat(o.style.marginTop)||0,p=o.getBoundingClientRect();if(!p.width||!p.height)return;const q={left:p.left,right:p.right,top:p.top-ya,bottom:p.bottom-ya},y=Math.round(B.dessous(q,L));if(y!==ya)o.style.marginTop=y?y+'px':'';L.push({...q,top:q.top+y,bottom:q.bottom+y})}
  // Mesurer force le navigateur à refaire toute la mise en page : on ne mesure que si quelque chose a changé, et au début d'une image, jamais au milieu d'un coup.
  let vus9='',quand9=0;const etat9=()=>{let s=innerWidth+'x'+innerHeight+document.body.className;for(const id of ['contract','petit9','reading','galaPill']){const o=$('#'+id);if(o&&!o.hidden&&!o.classList.contains('tu9'))s+='|'+id+o.className+o.textContent}return s+'|'+(sortie()?.value||'')}
  B.placer=(force=true)=>{B.aPlacer=false;const e=etat9(),q=performance.now();if(!force&&e===vus9&&q-quand9<2500)return;vus9=e;quand9=q
   // Un seul message à l'écran est forcément à sa place : rien à mesurer. C'est le cas de presque tout le duel.
   const V=['contract','petit9','reading','galaPill'].map(id=>$('#'+id)).filter(o=>o&&!o.hidden&&!o.classList.contains('tu9')),o=sortie();if(o?.value)V.push(o);if(V.length<2){if(V[0]?.style.marginTop)V[0].style.marginTop='';return}const L=[];for(const o of V)ranger(o,L)}
  let n=0;{const affiche=updateHud;updateHud=()=>{if(B.aPlacer)B.placer();affiche();if((n+=page14.passees)<12)return;n=0;B.revoir();B.lasser();B.placer(false)
   // Le petit défi réussi se montre trois secondes, puis s'en va.
   const o=$('#petit9');if(o&&!o.hidden&&o.classList.contains('fait9')&&B.tus.petit9!=='fait'){B.fait+=.2;if(B.fait>3.4)B.taire('petit9')}}}
  // ---- L'annonce du tournoi et sa pastille ----------------------------------------------------------------
  const congedier=()=>{const o=$('#galaBanner');o.classList.remove('on');clearTimeout(galaBanner.off);galaBanner.off=setTimeout(()=>o.hidden=true,600)}
  let phase9='';const pastille=()=>{const o=$('#galaPill'),p=typeof gala==='object'?gala.phase:'';if(p!==phase9){phase9=p;o?.classList.remove('tu9')}};listeners.push(name=>{if(name==='draw')pastille()})
  // ---- La leçon se replie, et revient à l'étape suivante ----------------------------------------------------
  const lecon=$('#coach');if(lecon&&typeof MutationObserver==='function')new MutationObserver(()=>{const k=lecon.textContent.split(' · ')[0];if(k!==lecon.dataset.etape){lecon.dataset.etape=k;lecon.classList.remove('plie9')}}).observe(lecon,{childList:true})
  // ---- Le doigt ---------------------------------------------------------------------------------------------
  const F9=window.addEventListener?window:document // avant tous les autres, qui écoutent sur le document
  let prise=null,tape=null
  const avale=()=>{const f=e=>{e.preventDefault();e.stopImmediatePropagation()};F9.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>F9.removeEventListener('click',f,true),420)}
  const bulleSous=(x,y)=>[...document.querySelectorAll('.bulle,.tete9 q.on')].find(o=>{if(o.style.opacity==='0')return false;const r=o.getBoundingClientRect();return r.width&&x>r.left-8&&x<r.right+8&&y>r.top-8&&y<r.bottom+8})
  const creve=o=>{const b=typeof bulles==='object'&&bulles.find(b=>b.e===o);if(b)b.t=.01;else o.classList.remove('on')}
  const ferme=(o,sens=0)=>{
   if(o.matches('output'))B.fermer(sens);else if(o.id==='galaBanner')congedier();else if(o.id==='galaPill')o.classList.add('tu9');else if(o.id==='coach')o.classList.toggle('plie9');else if(o.matches('.mot'))o.textContent='';else B.taire(o.id)
   if(typeof sonMenu==='function')sonMenu('survol')
  }
  F9.addEventListener('pointerdown',e=>{
   if(e.button>0||$('#releve')?.hidden===false)return // au tapis, tout l'écran sert à se relever
   const o=e.target.closest?.('output,#reading,#contract,#petit9,#galaBanner,#coach,.accueil .mot,#galaPill'),x=e.clientX,y=e.clientY
   if(o?.id==='galaPill'){prise={id:e.pointerId,o,x,y};if(x>o.getBoundingClientRect().right-(innerHeight<=520?32:46)){e.preventDefault();e.stopImmediatePropagation();prise=null;ferme(o);avale()}return} // la croix ferme, le reste mène à l'estrade
   if(o){e.preventDefault();e.stopImmediatePropagation();prise={id:e.pointerId,o,x,y,clos:true};ferme(o);return}
   if(e.target===C){const b=bulleSous(x,y);tape=b?{id:e.pointerId,b,x,y,q:e.timeStamp}:null;if(b&&!roam.active&&x>innerWidth*.44){e.preventDefault();e.stopImmediatePropagation();tape=null;creve(b)}}
  },{capture:true})
  F9.addEventListener('pointermove',e=>{const q=prise;if(!q||q.id!==e.pointerId)return;if(q.clos){e.stopImmediatePropagation();const dx=e.clientX-q.x;if(abs(dx)>10)q.o.style.setProperty('--va9',Math.sign(dx)*70+'px')}else if(hypot(e.clientX-q.x,e.clientY-q.y)>16){prise=null;ferme(q.o);avale()}},{capture:true})
  for(const k of ['pointerup','pointercancel'])F9.addEventListener(k,e=>{if(prise?.id===e.pointerId){if(prise.clos)e.stopImmediatePropagation();prise=null}
   if(tape?.id===e.pointerId){if(k==='pointerup'&&e.timeStamp-tape.q<300&&hypot(e.clientX-tape.x,e.clientY-tape.y)<12)creve(tape.b);tape=null}},{capture:true})
 }
}
//@@ tilleul.js
'use strict'
// Le Grand Tilleul, devant la maison : le premier arbre que l'on voit en sortant de chez soi. Un vieux tilleul de village, comme on en plantait
// au milieu des places : tronc noueux posé sur ses racines, grosses branches basses, couronne ronde en étages. Une roue de mai, tenue dans ses bras,
// porte les lanternes et les rubans ; un par victoire, aux couleurs que l'on portait. Dessous, un banc vraiment rond, sur sa margelle, où l'on s'assied tout autour.
// Repère : l'axe du tronc, à hauteur de pavé. Un angle h regarde vers (sin h, cos h) : 0 vers la maison, 2,3 vers la fontaine.
const tilleul={x:-9.2,z:74.6,assise:1.30,bord:1.53,creux:{h:.20,y:1.44,w:.235,v:.32,p:.32},roue:{y:2.80,r:1.88},rubans:{m:null,cle:''},hote:null}
{
 const A=tilleul,C=A.creux,W=A.roue,cir=(h,r,y)=>[r*sin(h),y,r*cos(h)],bois=0x9a7a5c,douelle=[0xa9713f,0xb27b47,0x9f6a3a,0xab7642]
 // ---- Le tronc : une seule peau, du terreau à la fourche ------------------------------------------
 const pieds=[[.62,.92,.24],[1.42,.80,.22],[2.62,1.02,.26],[3.42,.78,.23],[4.18,1.0,.26],[4.98,.84,.23],[5.86,1.02,.26]] // angle, force, largeur
 const profil=[[.24,.60],[.36,.555],[.5,.515],[.8,.468],[1.2,.446],[1.6,.462],[1.92,.50],[2.16,.50],[2.36,.43],[2.5,.31],[2.6,.12]]
 const suit=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,p]=L[i-1],[b,q]=L[i],u=(y-a)/(b-a);return mix(p,q,u*u*(3-2*u))}return L.at(-1)[1]}
 // La niche de la chouette : zéro au-dehors, un au fond. Autour, l'écorce fait bourrelet.
 const niche=(h,y,r)=>hypot(angleDiff(h,C.h)*r/C.w,(y-C.y)/C.v)
 A.rayon=(h,y)=>{
  let r=suit(profil,y);const k=.62*Math.exp(-(y-.36)*4.2)+.15*Math.exp(-(y-.36)*.9);let l=0;for(const [a,f,w] of pieds){const d=angleDiff(h,a+.20*(y-.3))/(w*(1+.25*max(0,y-.4)));l+=f*Math.exp(-d*d)}
  r*=1+k*l+.026*sin(h*3+y*2.3)+.017*sin(h*9+y*2.6)+.011*sin(h*17-y*4.1+1.3)
  const e=niche(h,y,.46);return r+.062*Math.exp(-(((e-1.17)/.17)**2))-C.p*(1-ease(clamp((e-.58)/.46)))
 }
 const tronc=M=>{
  const H=[],Y=[.24,.31,.39,.49,.61,.75,.88,1.0,1.07,1.13,1.19,1.26,1.35,1.44,1.53,1.62,1.69,1.75,1.81,1.89,2.0,2.12,2.24,2.36,2.48,2.58];for(let i=0;i<=26;i++)H.push(C.h-.80+1.60*i/26);for(let i=1;i<=32;i++)H.push(C.h+.80+(tau-1.60)*i/32)
  M.color(bois);const de=M.n,n=H.length,R=A.rayon,e=.012
  for(const y of Y)for(const h of H){const r=R(h,y),rh=(R(h+e,y)-R(h-e,y))/(2*e),ry=(R(h,y+e)-R(h,y-e))/(2*e),s=sin(h),c=cos(h),fond=1-ease(clamp((niche(h,y,.46)-.84)/.24)),pied=mix(.60,1,ease(clamp((y-.28)/.55)));M.vert(r*s,y,r*c,r*s-rh*c,-r*ry,r*c+rh*s,(h-H[0])/tau*3,y*1.05,grain.ecorce,0,0,pied*mix(1,.05,fond)*(y>2.3?.7:1))}
  for(let j=0;j<Y.length-1;j++)for(let i=0;i<n-1;i++){const a=de+j*n+i,b=a+n;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
 }
 // ---- Les bras : [angle, départ, points (éloignement, hauteur, écart de côté), grosseur] ---------------
 const bras=[
  [2.34,[[.10,1.52,0],[.46,1.98,.03],[.98,2.36,-.07],[1.50,2.86,.05],[2.05,3.42,-.06]],.225],
  [-.80,[[.10,1.66,0],[.46,2.16,-.04],[.92,2.66,.06],[1.34,3.22,-.05],[1.74,3.84,.05]],.205],
  [1.12,[[.10,1.74,0],[.44,2.30,.04],[.86,2.88,-.05],[1.30,3.44,.06],[1.72,4.10,-.03]],.195],
  [-2.22,[[.10,1.56,0],[.48,2.06,-.03],[1.02,2.44,.08],[1.56,2.94,-.04],[2.04,3.56,.06]],.215],
  [3.42,[[.08,1.90,0],[.36,2.62,.05],[.70,3.36,-.05],[1.02,4.20,.06],[1.24,5.0,0]],.180],
  [.16,[[.06,2.05,0],[.20,2.95,-.05],[.34,3.85,.06],[.30,4.75,-.04],[.42,5.6,0]],.190]]
 const branches=M=>{for(const [h,P,r] of bras){
  const s=sin(h),c=cos(h),Q=P.map(([q,y,w])=>[q*s+w*c,y,q*c-w*s]);M.strand(Q,u=>r*(u<.12?mix(.72,1,u/.12):mix(1,.30,((u-.12)/.88)**.9)),bois,grain.ecorce,10)
  // Une fourche aux deux tiers, de chaque côté : le bras se lit jusqu'aux feuilles.
  for(const f of [-1,1]){const p=Q[f>0?2:3],a=h+f*.62,L=f>0?.95:.72;M.strand([p,[p[0]+sin(a)*L*.42,p[1]+.26,p[2]+cos(a)*L*.42],[p[0]+sin(a)*L*.95,p[1]+.86,p[2]+cos(a)*L*.95]],u=>r*(f>0?.46:.36)*(1-.62*u),bois,grain.ecorce,6)}}}
 // ---- La couronne : trois étages de masses, et des rameaux qui retombent au bord ----------------------
 const couronne=M=>{
  const g=dice(746),T0=futaie.tons(0x7ba648),P=[],F=futaie
  for(let i=0;i<8;i++){const h=.36+i*tau/8+g(-.09,.09),d=cos(h)>.6?1.86:2.10;P.push([d*sin(h),3.74+.24*(i%2)+g(-.08,.08),d*cos(h),g(.94,1.06)])}
  for(let i=0;i<6;i++){const h=.05+i*tau/6+g(-.1,.1);P.push([1.42*sin(h),5.02+g(-.12,.12),1.42*cos(h),g(1.0,1.1)])}
  for(let i=0;i<3;i++){const h=.7+i*tau/3;P.push([.62*sin(h),6.12+g(-.08,.08),.62*cos(h),g(.86,.95)])}
  P.push([.02,6.82,-.02,.72])
  P.forEach((_,i)=>F.masse(M,g,P,i,[0,4.7,0],T0,{bas:2.8,haut:7.4,n:i<8?17:i<14?15:13,roux:.05,coeur:8,grand:.56}))
  for(let i=0;i<46;i++){const p=P[i%17],d=F.unit(g(-1,1),g(-.3,1),g(-1,1)),q=[p[0]+d[0]*p[3]*1.02,p[1]+d[1]*p[3]*.94,p[2]+d[2]*p[3]*1.02];if(!P.some((o,j)=>j!==i%17&&hypot(q[0]-o[0],q[1]-o[1],q[2]-o[2])<o[3]*.8))F.carte(M,q,F.unit(d[0],d[1]+.4,d[2]),4,0xf6e7a0,{taille:g(.17,.26),k:1.2})}
  for(let i=0;i<30;i++){const h=i*tau/30+g(-.08,.08),d=g(1.72,2.66),y=3.04+.16*(d-1.7)+g(-.14,.10);F.carte(M,cir(h,d,y),F.unit(sin(h)*.7,-.10,cos(h)*.7),i%3?0:1,F.teint(T0.bas,T0.mi,g(.25,.95)),{taille:g(.24,.36),k:g(.66,.92),sway:.034})}
  // Dessous : quelques feuilles qui se détachent, et celles qui sont déjà tombées, hors du banc.
  for(let i=0;i<6;i++){const p=cir(g(tau),g(1.2,2.5),3.3);F.carte(M,p,[0,1,0],6+i%4,[T0.roux,T0.haut,0xd9a93a,T0.mi][i%4],{taille:.13,k:1.05,sway:-3.2})}
  for(let i=0;i<20;i++){const h=g(tau),d=i<14?g(1.75,3.3):g(1.12,1.46),y=i<14?.03:.515,b=g(tau),q=g(.20,.34),X=q*cos(b),Z=q*sin(b),x=d*sin(h),z=d*cos(h);F.carte(M,[[x-X-Z,y,z-Z+X],[x+X-Z,y,z+Z+X],[x+X+Z,y,z+Z-X],[x-X+Z,y,z-Z-X]],[0,1,0],i%2?3:5,[T0.roux,0xc9a03a,T0.mi,0xb5632a][i%4],{sway:0,k:.92})}
 }
 // ---- Le banc rond : margelle de pierre, consoles, trois couronnes de planches cintrées ------------------
 const banc=M=>{
  for(let i=0;i<30;i++){const a=i*tau/30,l=tau/30-.012;M.lathe(0,0,0,[[2.29,-.02],[2.29,.028],[2.27,.040],[2.05,.040],[2.03,.028],[2.03,-.02]],[limestone,0xcdb694,0xe2cda9][(i*7)%3],10,2,{from:a,arc:l})} // le rond de pierre, à fleur de pavé
  M.lathe(0,0,0,[[1.40,-.02],[1.40,.07],[1.35,.10],[1.33,.30],[1.36,.36],[1.39,.42],[1.39,.445]],limestone,2,60,{fade:.62});M.lathe(0,0,0,[[1.07,.45],[1.07,.26]],0xb39c7c,2,40)
  for(let i=0;i<10;i++){const h=(i+.5)*tau/10,[x,,z]=cir(h,1.40,0);M.at(x,0,z,h,()=>{M.box(0,.20,0,.17,.40,.10,0xe0cba8,10,{fade:.7});M.box(0,.405,.03,.20,.07,.17,0xe0cba8,10)})}
  // Chaque couronne en dix planches, joints décalés d'un rang à l'autre ; chants arrondis, un clou à chaque bout.
  for(const [k,[r0,r1]] of [[1.04,1.195],[1.21,1.365],[1.38,A.bord]].entries())for(let i=0;i<10;i++){
   const a=(i+k*.37)*tau/10,l=tau/10-.011/r1;M.lathe(0,0,0,[[r0+.012,.446],[r1-.012,.446],[r1,.458],[r1,.488],[r1-.012,.500],[r0+.012,.500],[r0,.488],[r0,.458],[r0+.012,.446]],douelle[(i*3+k)%4],3,6,{from:a,arc:l})
   for(const b of [a+.045,a+l-.045]){const q=PI-b,m=(r0+r1)/2;M.cyl(m*sin(q),.502,m*cos(q),.014,.011,.008,iron,0,6,{flat:1})}}
 }
 // ---- Le parterre : terreau, mousse, fleurs, champignons, et la porte de quelqu'un ----------------------
 const parterre=M=>{
  const g=dice(311),F=futaie,sol=(x,z)=>.30+.10*(1-clamp(hypot(x,z)/1.08))
  M.lathe(0,0,0,[[1.08,.30],[.86,.325],[.6,.355],[.3,.39]],0x5c4632,grain.sable,30)
  for(let i=0;i<15;i++){const h=g(tau),d=g(.74,1.0);M.ball(d*sin(h),sol(d*sin(h),d*cos(h))-.012,d*cos(h),g(.09,.17),g(.035,.055),g(.09,.17),pick([0x7d9a45,0x6f8c3c,0x8aa850],i),grain.herbe,6,{bump:.12,shade:.3})}
  const massifs=[[.28,[0x8f6ad6,0xb79bec]],[1.02,[0xffffff,0xfff3c4]],[1.72,[0xf4cf4e,0xfff0b0]],[3.02,[0x8f6ad6,0xffffff]],[3.80,[0xf59ab8,0xffd9e4]],[4.58,[0xf4cf4e,0xffffff]],[5.42,[0xffffff,0x8f6ad6]]]
  if(layered)for(const [h,fl] of massifs)for(const [e,r] of [[-.12,.135],[.12,.115]])F.touffe(M,.93*sin(h+e),.375,.93*cos(h+e),r,{c:0x5f9440,graine:floor(h*97+e*40),fleurs:fl,n:6,nf:6,plat:.86})
  for(const [h,d,s] of [[2.34,.86,1],[2.47,.95,.72],[-.62,.96,.9],[4.42,.82,.8]])M.at(d*sin(h),sol(d*sin(h),d*cos(h)),d*cos(h),h,()=>{M.lathe(0,0,0,[[.022,-.02],[.017,.05],[.020,.085]],0xf3e8d2,0,6);M.lathe(0,.07,0,[[.0,-.004],[.052,0],[.056,.014],[.036,.046],[0,.058]],0xc8372c,0,9);for(let i=0;i<4;i++)M.ball(.036*sin(i*1.57+.4),.104,.036*cos(i*1.57+.4),.008,.005,.008,0xffffff,0,4)},{s})
  // Trois langues de bois sur l'écorce, côté nord.
  for(const [h,y,w] of [[-1.36,.94,.13],[-1.18,1.09,.10],[-1.50,1.20,.085]]){const r=A.rayon(h,y);M.ball(r*sin(h),y,r*cos(h),w,w*.34,w,0xe6bd86,0,9,{ry:h,shade:.45});M.ball(r*sin(h),y+.012,r*cos(h),w*.82,w*.33,w*.82,0xc98a52,0,8,{ry:h})}
  // La petite porte, entre deux racines, du côté de la place. Personne ne l'a jamais vue s'ouvrir.
  {const h=2.02,r=A.rayon(h,.50)+.004,x=r*sin(h),z=r*cos(h);M.at(x,.365,z,h+PI,()=>{craft.door(M,0,1.0,1.75,0xb0402a,null,{arch:true,steps:1,stone:0xe6d3b2});M.lathe(0,1.98,-.12,[[0,-.03],[1.02,-.02],[1.05,.10],[.74,.44],[0,.60]],0xc8372c,0,14,{sz:.55});for(let i=0;i<5;i++)M.ball(-.62+i*.31,2.24+.10*(i%2),-.46+.05*abs(i-2),.085,.06,.04,0xffffff,0,6)},{s:.185})
   M.at(x+.13*cos(h),.62,z-.13*sin(h),h+PI,()=>{M.lathe(0,0,0,[[.012,-.03],[.018,-.022],[.018,.018],[.006,.034]],0xffdf9a,0,6,{glow:1.3});M.cyl(0,.034,0,.021,.004,.014,iron,0,6)})
   for(let i=0;i<3;i++){const d=.66+i*.13,q=h+(i%2?.05:-.04);M.ball(d*sin(q),sol(d*sin(q),d*cos(q))+.008,d*cos(q),.055,.016,.045,0xd9c9ae,2,8,{ry:q})}}
  // Le lierre monte au nord.
  if(layered)for(let i=0;i<34;i++){const y=.42+1.75*(i/34)**1.1,h=-1.95+.42*sin(y*2.7)+g(-.16,.16)*(1.3-y*.4),r=A.rayon(h,y)+.035;F.carte(M,[r*sin(h),y,r*cos(h)],F.unit(sin(h),.25,cos(h)),i%3?1:0,pick([0x5c8a3c,0x7dab49,0x47752f],i),{taille:g(.085,.135),k:g(.8,1.08),sway:.006})}
 }
 // ---- La roue de mai : une jante, huit rais, des jambes de force, une guirlande et quatre lanternes ------------
 const rouer=M=>{
  const {y,r}=W,g=dice(58),F=futaie
  for(let i=0;i<8;i++){
   const h=(i+.5)*tau/8,s=sin(h),c=cos(h),a=PI-h // l'angle des tours part de l'autre côté : lathe tourne vers (sin, -cos)
   M.lathe(0,y,0,[[r-.055,-.05],[r+.055,-.05],[r+.065,0],[r+.055,.05],[r-.055,.05],[r-.055,-.05]],douelle[i%4],3,7,{from:a+.006,arc:tau/8-.012})
   M.box((r+.36)/2*s,y,(r+.36)/2*c,.075,.085,r-.36,0x8a5a34,3,{ry:h});M.box(r*s,y,r*c,.13,.135,.15,iron,0,{ry:h});for(const f of [-1,1])M.ball((r+.078)*s+f*.035*c,y,(r+.078)*c-f*.035*s,.012,.012,.012,0x8d8a96,0,5)
   if(i%2)M.strand([cir(h,.45,y-.56),cir(h,.70,y-.40),cir(h,1.02,y-.12),cir(h,1.12,y-.04)],()=>.036,0x7a4d2c,3,6)
  }
  M.lathe(0,y,0,[[.47,-.045],[.50,-.045],[.50,.045],[.47,.045]],iron,0,24)
  if(layered)for(let i=0;i<72;i++){const h=i*tau/72+g(-.02,.02),t=i*1.9,d=r+.075*sin(t),q=y+.075*cos(t);F.carte(M,cir(h,d,q),F.unit(sin(h),.35,cos(h)),i%3?1:0,pick([0x6f9f45,0x5b8a3a,0x86b352],i),{taille:g(.085,.125),k:g(.86,1.1),sway:.010});if(i%3===0)F.carte(M,cir(h,d+.05,q+.03),F.unit(sin(h),.5,cos(h)),4,pick([0xffffff,0xf59ab8,0xf4cf4e,0xffffff],i/3),{taille:g(.06,.085),k:1.2,sway:.010})}
  for(let i=0;i<4;i++){const [x,,z]=cir(.39+i*tau/4,r,0);M.cyl(x,y-.115,z,.007,.007,.16,iron,0,4);craft.lampBody(M,x,y-.42,z,.66)}
 }
 // Tout l'arbre, à la place de l'ancien.
 A.planter=M=>M.at(A.x,ground(A.x,A.z),A.z,0,()=>{banc(M);parterre(M);tronc(M);branches(M);rouer(M);if(layered)couronne(M);else for(let i=0;i<7;i++){const h=i*tau/6;M.ball(i<6?1.7*sin(h):0,i<6?4.0:5.4,i<6?1.7*cos(h):0,1.35,1.25,1.35,i%2?0x7ba648:0x6f9a45,grain.feuille,9,{bump:.12,shade:.35,sway:.02})}})
 // ---- Les rubans : ceux du village d'abord, puis un par victoire, aux couleurs du jour ; au-delà de vingt-quatre, ils se dorent --------
 const village=[0xb8322a,0xf3e6c8,0x2f62b4,0xe9b23a],PLACES=24
 A.compte=()=>min(PLACES*2,purse.wins||0)
 A.nouer=()=>{
  const S=A.rubans,n=A.compte(),L=wares.cape.items,q=L[purse.worn.cape]||L.azur,cle=n+':'+purse.worn.cape;if(!A.pied||S.cle===cle)return S.m;S.cle=cle;if(S.m){S.m.geometry.dispose();A.pied.remove(S.m)}
  const M=new Mason(),{y,r}=W,ruban=(h,c,c2,l)=>{const s=sin(h),k=cos(h),d=r+.075;M.at(d*s,y-.03,d*k,h,()=>{
    for(const [f,co,L] of [[-1,c,l],[1,c2,l*.84]]){const P=[];for(let j=0;j<=5;j++){const u=j/5,e=f*(.012+.055*u+.016*sin(u*5+h*7));P.push([e,-L*u,.02+.035*sin(u*4.2+h*3+f)])}
     for(let j=0;j<5;j++){const [p,o]=[P[j],P[j+1]],w=.030,b=j===4?.026:0,v=x=>.050*(-x/L)**1.4;M.sheet([[p[0]+w,p[1],p[2],v(p[1])],[p[0]-w,p[1],p[2],v(p[1])],[o[0]-w,o[1]-b,o[2],v(o[1])],[o[0]+w,o[1]+b,o[2],v(o[1])]],co,9)}}
    M.ball(0,.004,.022,.030,.026,.024,c,9,7)})}
  for(let i=0;i<8;i++)ruban((i+.5)*tau/8+.16,village[i%4],village[(i+1)%4],.50)
  for(let i=0;i<min(n,PLACES);i++){const k=i*7%PLACES,h=(k+.5)*tau/PLACES-.05,or=n>PLACES+i;ruban(h,or?0xffc83c:q.main,or?0xfff0b0:q.second??q.hem,.44+.10*(k%3))}
  S.m=M.build(A.pied,{receive:true});S.n=n;return S.m
 }
 // ---- La chouette de la niche : elle dort le jour, entrouvre un œil quand on s'approche, et veille la nuit --------------------
 quarter='coeur';works.push(()=>{
  const y0=ground(A.x,A.z);A.pied=group(town,A.x,y0,A.z);A.nouer()
  if(typeof pension9==='object'&&!R.software){const [x,,z]=cir(C.h,.375,0),g=group(town,A.x+x,y0+C.y-C.v+.045,A.z+z);g.rotation.y=C.h+PI;g.scale.setScalar(.70);const q=petMesh('hibou',g);pension9.push(A.hote={kind:'hibou',g,q,x:A.x+x,z:A.z+z,h:C.h+PI,look:0,clin:2,vole:true,dort:true})}
 })
 listeners.push((name,e)=>{if(name==='town'&&e.open)A.nouer()})
 // ---- S'asseoir tout autour : huit places, chacune regarde dehors ---------------------------------------
 A.places=Array.from({length:8},(_,i)=>{const h=(i+.5)*tau/8;return Object.assign([A.x+A.assise*sin(h),A.z+A.assise*cos(h),h+PI],{arbre:true,seul:true})})
 bancs.push(...A.places) // sieges.js : le chevalier et les habitants s'y assoient, un par place
 A.mot=()=>{const n=purse.wins||0;return n?n+(n>1?' rubans à tes couleurs, un par victoire.':' ruban à tes couleurs : ta première victoire.')+(n>PLACES?' Les plus anciens se dorent.':''):'Un ruban par victoire : le tien n’est pas encore noué.'}
}
//@@ pre.js
'use strict'
// Le pré à la sortie de l'arène, et tout le pays que l'on voit de dehors : un seul sol, dans les mêmes matières que la ville (paves.js).
// L'herbe et son grain, le sentier de terre avec ses ornières et sa bande d'herbe, le sable de la grève. Il est taillé au contour de la ville
// et du sentier : aucune surface n'en recouvre une autre. Le relief reste celui d'alentours.js, et le sentier est à la hauteur que sentent les pieds.
const pre={bord:12.4,fin:44} // le parvis s'arrête à x=12,4 ; derrière les maisons du pré, la ville reprend à z=44
{
 const L=lande,{sol,pente,nappe,plis}=L,herbeVille=(x,z)=>{const c=tonHerbe(x,z),m=soilMoy[soil.herbe];return c.setRGB(c.r*m[0],c.g*m[1],c.b*m[2])}
 // Au bord de la ville, l'herbe du pré prend peu à peu la teinte de celle des cours : la limite ne se lit pas.
 const lisiere=(x,z)=>x<0?0:1-ease(min(hypot(max(0,x-pre.bord),max(0,30.3-z)),hypot(max(0,pre.fin-z),max(0,x-31)))/10)
 const verdure=(x,y,z,raide)=>{const l=lisiere(x,z),c=L.teinte(x,y,z,raide,false);return l>0?c.lerp(herbeVille(x,z),.8*l):c},herbeDe=(x,z)=>{const [sx,sz]=L.raide(x,z,1.4);return verdure(x,sol(x,z),z,hypot(sx,sz))}
 // L'axe du sentier, repris à pas réguliers : serré là où l'on marche, lâche dans la montagne.
 const axe=(()=>{const out=[];let reste=0;for(let i=1;i<L.pas.length;i++){const [ax,az]=L.pas[i-1],[bx,bz]=L.pas[i],d=hypot(bx-ax,bz-az);let u=reste;while(u<d){const x=mix(ax,bx,u/d),z=mix(az,bz,u/d);if(x>pre.bord+.9)out.push([x,z]);u+=z>12?1:2.4}reste=u-d}
  // Les tangentes se lissent : les bords ne se plient pas.
  return out.map(([x,z],i)=>{const a=out[max(0,i-1)],b=out[min(out.length-1,i+1)],n=hypot(b[0]-a[0],b[1]-a[1])||1;return [x,z,(b[1]-a[1])/n,-(b[0]-a[0])/n]})})()
 pre.axe=axe
 // Hauteur du sentier : exactement celle que sentent les pieds jusqu'à la barrière, puis celle de la pente.
 pre.haut=(x,z)=>mix(sol(x,z),ground(x,z),ease((z-13)/3.5))
 soils.dehors.push(N=>{
  const {herbe,terre,sable}=soil,w=L.nt+1
  // Le terrain, triangle pour triangle. Les prés d'un côté, la grève de l'autre : l'herbe se mêle à la terre ou au sable.
  const raccord=(v,x,z,q)=>{N.P[v*3+1]=q.Y(x,z);if(!q.N.pays){const c=herbeVille(x,z);N.K[v*3]=c.r;N.K[v*3+1]=c.g;N.K[v*3+2]=c.b;N.R[v]=1}}
  const coins=[];for(let j=0;j<L.nr;j++)N.tache(()=>{for(let i=0;i<=L.nt;i++){const [x,y,z]=L.coin(i,j),[sx,sz]=L.raide(x,z,1.4),raide=hypot(sx,sz);coins.push([x,y,z,sx,sz,L.plage(x,z),10+L.rocher(raide)/.9,verdure(x,y,z,raide)])}})
  for(const b of [terre,sable])N.tache(()=>{
   const i0=N.I.length,id=new Map(),pt=k=>{if(id.has(k))return id.get(k)
    const [x,y,z,sx,sz,p,roche,c]=coins[k],usure=p>0?0:.34*clamp(plis(x,z,6,211)*1.6-.25)*pente(60,40,hypot(x,z)),v=N.vert(x,y,z,x/2.6,z/2.6,c,herbe,b,b===sable?p:usure,-.5,0,-sx,-sz,roche);id.set(k,v);return v}
   for(let j=0;j<L.nr-1;j++)for(let i=0;i<L.nt;i++){const a=j*w+i,greve=[a,a+1,a+w,a+w+1].some(k=>coins[k][5]>0);if(greve!==(b===sable))continue;const [p,q,r,s]=[a,a+w,a+1,a+w+1].map(pt);N.face(p,q,r);N.face(r,q,s)}
   N.lot(i0,{rang:-1,bord:herbe,a:herbe,b,Y:sol,contour:null,seuls:true,raccord})})
  // La terre et l'herbe d'entre les maisons ne passent pas sous le pré.
  N.lot(N.I.length,{rang:.5,bord:herbe,a:herbe,b:terre,Y:sol,contour:[[[pre.bord,0],[60,0],[60,pre.fin],[pre.bord,pre.fin]]]})
  // Le sentier : large et piétiné au bord des pavés, puis deux ornières de part et d'autre d'une bande d'herbe, enfin une trace dans la montagne.
  // Trois tronçons : serré là où l'on marche, puis des mailles deux fois plus longues et moitié moins de colonnes au loin.
  const E=[-3.4,-2.7,-2.1,-1.6,-1.1,-.6,-.24,0,.24,.6,1.1,1.6,2.1,2.7,3.4],F=[-2.7,-1.6,-.6,.6,1.6,2.7],n=axe.length-1,debut=pre.debut=[pre.bord,33.75]
  const la=(k,e)=>{const i=clamp(floor(k+1e-6),0,n-1),f=k-i,A=axe[i],B=axe[i+1],q=e*(1+.07*nappe(k*.9,e*3,1.7,53));return [mix(A[0],B[0],f)+q*mix(A[2],B[2],f),mix(A[1],B[1],f)+q*mix(A[3],B[3],f)]}
  const bordure=(e,k,x,z)=>{const L0=mix(2.9,1.28,ease((k-1)/7))+.22*nappe(x,z,2.3,57);return max(ease((abs(e)-L0)/1.05),.9*Math.exp(-e*e*5)*ease((k-5)/4)*clamp(.86+.8*nappe(x,z,3.1,59)))}
  const J=axe.findIndex(p=>p[1]<9),M=J>>1,troncon=(k0,k1,pas,C)=>{const nu=Math.ceil((k1-k0)/pas),K=u=>min(k1,k0+Math.round(u*nu)*pas),e=v=>C[Math.round(v*(C.length-1))]
   N.patch((u,v)=>{const k=K(u);return k<0?[debut[0],debut[1]-e(v)]:la(k,e(v))},nu,C.length-1,{a:terre,b:herbe,rang:200,jouxte:true,lift:(x,z)=>pre.haut(x,z)-ground(x,z),c:(u,v,x,z)=>herbeDe(x,z),blend:(u,v,x,z)=>bordure(e(v),K(u)+1,x,z),wet:-.1,rim:u=>1-ease((K(u)+1)/7),voie:(u,v)=>e(v)})}
  troncon(-1,M,1,E);troncon(M,J,1,E);troncon(J,n,2,F)
 })
 // ---- Le seuil de l'arène ------------------------------------------------------------------------
 // Le sable s'arrête au pied de la porte, au trait : les dalles du passage prennent la suite à la même hauteur. Porte close, il va jusqu'aux battants.
 if(piste){
  const k=new T.Color(1,1,1),rond=(r,n)=>Array.from({length:n},(_,i)=>[r*sin(tau*i/n),r*cos(tau*i/n)]),Q=[[-1.8,19.7],[1.8,19.7],[1.8,21.6],[-1.8,21.6]].map(([x,z])=>{const w=toWorld(x,z);return [w.x,w.z]})
  // rangs : des sommets jusqu'au milieu, tous les treize décimètres. L'ombre des nuages s'y lit (lice.js).
  const nappe=(C,trou,rangs=1)=>{const N=new Nappe(),n=C.length,A=Array.from({length:rangs},(_,j)=>C.map(([x,z])=>N.vert(x*(j+1)/rangs,0,z*(j+1)/rangs,0,0,k,0,0,0,0,0))),c=N.milieu(A[0])
   for(let i=0;i<n;i++){const s=(i+1)%n;N.face(c,A[0][i],A[0][s]);for(let j=1;j<rangs;j++){N.face(A[j-1][i],A[j][i],A[j][s]);N.face(A[j-1][i],A[j][s],A[j-1][s])}}N.lot(0,{rang:0,a:0,b:0,Y:()=>0});N.lots[0].F=trou?N.perce(N.I,trou):N.I;for(const _ of coudre([N]));N.I=N.lots[0].F
   const g=N.geometry();for(const q of ['color','tile','mat','rim','voie'])g.deleteAttribute(q);return g}
  piste.sol.geometry.dispose();piste.sol.geometry=nappe(rond(21.2,72),Q,16);const seuil=piste.seuil=new T.Mesh(nappe(Q),piste.sol.material);seuil.receiveShadow=true;seuil.userData.sand=true;land.add(seuil)
 }
 // ---- Ce qui casse les lignes --------------------------------------------------------------------
 // Touffes d'herbe au bord de la terre, au pied des murets et des piquets, pavés déchaussés là où la rue finit, cailloux le long des ornières.
 if(!R.software)coulisses.file.push(()=>{
  const M=new Mason(),r=dice(907),c=new T.Color(),{rive}=L,y=(x,z,e=9)=>x<pre.bord?ground(x,z):abs(e)<3.4?pre.haut(x,z):sol(x,z)
  // Un brin : une lame droite, vue des deux côtés, claire à la pointe. Sa normale regarde le ciel : il prend la lumière du sol qui le porte.
  const touffe=(x,z,s=1,e=9)=>{const Y=y(x,z,e)-.015,n=5+floor(r(3));c.copy(x<pre.bord?herbeVille(x,z):herbeDe(x,z));for(let i=0;i<n;i++){
   const a=tau*i/n+r(-.5,.5),h=s*r(.15,.32),d=s*r(.05,.17),w=s*r(.024,.036),X=x+.045*s*sin(a),Z=z+.045*s*cos(a),k=r(.86,1.12);M.r=c.r*k*r(.9,1.15);M.g=c.g*k;M.b=c.b*k
   const p=M.vert(X-w*cos(a),Y,Z+w*sin(a),0,1,0,0,0,0,0,0,.62),q=M.vert(X+w*cos(a),Y,Z-w*sin(a),0,1,0,0,0,0,0,0,.62),t=M.vert(X+d*sin(a),Y+h,Z+d*cos(a),0,1,0,0,0,0,.05,0,1.3);M.tri(p,q,t);M.tri(q,p,t)}}
  // Une pierre : deux couronnes et un dessus, à moitié enfouie.
  const caillou=(x,z,R,hex,e=9,plat=.55)=>{const Y=y(x,z,e),n=R>.07?7:5,a0=r(tau),f=M.n,rs=Array.from({length:n},()=>R*r(.8,1.12));M.color(hex)
   for(const [k,h,o] of [[1,-.1,.72],[.74,plat,1.02]])rs.forEach((q,i)=>{const a=a0+tau*i/n;M.vert(x+q*k*sin(a),Y+h*R,z+q*k*cos(a),sin(a),k<1?1.6:.5,cos(a),q*k*sin(a),q*k*cos(a),grain.pierre,0,0,o)})
   const t=M.vert(x,Y+plat*R*1.16,z,0,1,0,0,0,grain.pierre,0,0,1.06);for(let i=0;i<n;i++){const j=(i+1)%n;M.tri(f+i,f+j,f+n+i);M.tri(f+j,f+n+j,f+n+i);M.tri(f+n+i,f+n+j,t)}}
  const gris=[0xa8967f,0x958674,0xb6a284,0x8c8072],n=axe.length-1,le=k=>{const i=clamp(floor(k),0,n-1),f=k-i,A=axe[i],B=axe[i+1];return (e)=>[mix(A[0],B[0],f)+e*mix(A[2],B[2],f),mix(A[1],B[1],f)+e*mix(A[3],B[3],f)]}
  // Le long du sentier, de la rue jusqu'au premier lacet.
  for(let k=.2;k<44;k+=r(.32,.62)){const s=r()<.5?-1:1,L0=mix(2.9,1.28,ease((k-1)/7)),e=s*(L0+.62+r(-.34,.42)),[x,z]=le(k)(e);if(z<44&&x<rive(z)-5)touffe(x,z,r(.8,1.35),e)}
  for(let k=6;k<44;k+=r(.9,1.7)){const e=r(-.2,.2),[x,z]=le(k)(e);if(nappe(x,z,3.1,59)>-.45)touffe(x,z,r(.5,.8),e)}
  for(let k=0;k<44;k+=r(.4,.8)){const s=r()<.5?-1:1,e=s*(r()<.6?r(.95,1.35)+mix(1.4,0,ease((k-1)/7)):r(.86,1.1)),[x,z]=le(k)(e);caillou(x,z,r()<.2?r(.07,.12):r(.026,.055),pick(gris,floor(r(4))),e)}
  // Là où la rue finit : des pavés déchaussés dans la terre, et l'herbe au pied de la façade.
  for(let i=0;i<34;i++){const x=9.3+3.6*r()**1.5,z=r(31.6,36.4);caillou(x,z,r(.085,.135),pick([0xb39c7c,0x9d8d7d,0xbba584,0x8f8378],floor(r(4))),0,.3)}
  for(let i=0;i<26;i++){const x=r(5.6,12.3),z=30.42+r(.24)-(x>8?.012*(x-8)**2:0);touffe(x,z,r(.7,1.15))}
  // Au pied du muret, des clôtures et du panneau.
  for(let x=9.8;x<25.6;x+=r(.34,.8))touffe(x,36.62+r(-.12,.1),r(.8,1.3))
  for(const [x,z] of [[13.6,30.1],[17.2,29.4],[20.6,27.6],[23.6,25.2],[25.7,22.3],[26.6,18.6],[17.6,36.6],[21.4,35.6],[25.4,33.4],[29,30],[32.2,26.6],[34.8,22.9],[15.4,31]])for(let i=0;i<3;i++){const a=r(tau);touffe(x+.17*sin(a),z+.17*cos(a),r(.8,1.2))}
  const m=M.build(pays,{cast:false,material:matierePays()});m.userData.lisiere=true;L.dehors.push(m)
 })
 // Dès que ces sols sont là, l'ancien relief ne sert plus qu'à l'arène.
 if(!R.software)listeners.push(name=>{if(name!=='draw')return;const la=!(roam.active&&soils.laid);L.maillage.visible=L.ruban.visible=la;if(piste.seuil)piste.seuil.visible=la&&piste.sol.visible})
}
//@@ limites.js
'use strict'
// Les limites. Dehors, ce qui arrête le chevalier se voit toujours, et l'on peut s'y coller : le mur, la clôture, la chaîne ou la charrette
// que l'on a sous les yeux est la vraie limite. Les zones (ville.js) dépassent un peu derrière elles : on n'en touche jamais le bord.
// Chaque barrière neuve porte ici sa forme et son obstacle, tirés du même trait. Contrôle : outils/limites.cjs et tests/limites.test.js.
const bornage=[] // les barrières déclarées : {nom,lieu,pts:[[x,z],…],e:épaisseur,h:hauteur}
// Retire l'obstacle posé à cet endroit, pour en mettre un plus juste.
const leve9=(x,z)=>{for(let i=solids.length-1;i>=0;i--)if(abs(solids[i].x-x)<.02&&abs(solids[i].z-z)<.02){solids.splice(i,1);return true}return false}
// Un obstacle le long d'un trait, de bout en bout. Le tour qui relie x à -dz est celui du maçon.
const longe9=(x0,z0,x1,z1,e,tall=false,bout=0)=>meuble((x0+x1)/2,(z0+z1)/2,hypot(x1-x0,z1-z0)+bout,e,atan2(z0-z1,x1-x0),tall)
// Un mur dont la face suit exactement un trait ; l'épaisseur part du côté (-dz, dx).
const face9=(x0,z0,x1,z1,e,tall=true)=>{const L=hypot(x1-x0,z1-z0),nx=-(z1-z0)/L*e/2,nz=(x1-x0)/L*e/2;longe9(x0+nx,z0+nz,x1+nx,z1+nz,e,tall)}
// L'emprise vraie d'un objet dans son repère : des pavés [gauche, droite, devant, derrière] et des ronds [u, v, rayon].
function emprise9(x,z,ry,paves,ronds=[],tall=false){
 const c=cos(ry),s=sin(ry),P=(u,v)=>[x+u*c+v*s,z-u*s+v*c];for(const [a,b,d,e] of paves){const [X,Z]=P((a+b)/2,(d+e)/2);meuble(X,Z,b-a,e-d,ry,tall)}for(const [u,v,r] of ronds)post(...P(u,v),r)
}
// Une barrière : ses points, son épaisseur, sa hauteur. Aux angles, un rond relie deux pans.
function borne9(nom,lieu,pts,e,h,tall=false){
 bornage.push({nom,lieu,pts,e,h});for(let i=1;i<pts.length;i++){longe9(...pts[i-1],...pts[i],e,tall);if(i<pts.length-1)post(...pts[i],e/2,tall)}
}
// Le repère d'une barrière : origine au milieu du trait, x le long, -z du côté où l'on marche.
const auLong=(M,[x0,z0],[x1,z1],fn)=>{const L=hypot(x1-x0,z1-z0),x=(x0+x1)/2,z=(z0+z1)/2;M.at(x,ground(x,z),z,atan2(z0-z1,x1-x0),()=>fn(L))}
Object.assign(craft,{
 // Muret de pierre appareillée, chaperon de dalles un peu débordant. De x0 à x1 dans le repère courant.
 muret(M,x0,x1,h=1,e=.34,r=()=>.5,{pierre=0xdcc29c,dalle=0xefdcb6,fruit=.05}={}){
  const L=x1-x0;if(L<.05)return;const x=(x0+x1)/2;M.box(x,(h-.09)/2-.05,0,L,h-.09+.1,e,pierre,grain.pierre,{fade:.66,skip:'tu'});M.box(x,.1,0,L+.01,.3,e+fruit*2,mixColor(pierre,0x8a765c,.35),grain.pierre,{fade:.6,skip:'u'})
  const n=max(1,Math.round(L/.46));for(let i=0;i<n;i++)M.box(x0+L*(i+.5)/n,h-.045+.008*(i%2),0,L/n-.012,.11,e+.12,i%3===1?mixColor(dalle,0xb99e78,.35):dalle,grain.dalle)
 },
 // Pilier carré, chapeau de dalle et boule.
 pilier(M,x,h=1.35,w=.46,{pierre=0xe3cba4,dalle=0xf2e0bd,boule=true}={}){
  M.box(x,.15,0,w+.1,.4,w+.1,mixColor(pierre,0x8a765c,.3),grain.pierre,{fade:.62,skip:'u'});M.box(x,h/2,0,w,h,w,pierre,grain.pierre,{fade:.8,skip:'tu'});M.box(x,h+.05,0,w+.14,.12,w+.14,dalle,grain.dalle);M.box(x,h+.15,0,w-.04,.1,w-.04,dalle,grain.dalle,{skip:'u'})
  if(boule)M.lathe(x,h+.19,0,[[.07,0],[.06,.04],[.12,.1],[.15,.19],[.12,.28],[0,.33]],dalle,grain.dalle,12)
 },
 // Barrière de pré : montants, lisses, écharpe, pentures et loquet. Elle est close.
 claie(M,x0,x1,h=1.12,c=0x8a5a34,{lisses=4,z=0}={}){
  const L=x1-x0,x=(x0+x1)/2,l=mixColor(c,0xd9a66a,.35);for(const s of [-1,1])M.box(x+s*(L/2-.05),h/2+.06,z,.1,h,.075,c,grain.bois,{fade:.7})
  for(let i=0;i<lisses;i++)M.box(x,.17+(h-.2)*i/(lisses-1),z-.012,L-.02,.115,.05,l,grain.bois);const H=h-.2,A=atan2(H,L-.25);M.box(x,.17+H/2,z+.034,hypot(H,L-.25),.1,.045,c,grain.bois,{rz:A})
  for(const y of [.17,.17+H*(lisses-2)/(lisses-1)]){M.box(x0+.2,y,z-.042,.44,.055,.014,iron,0);M.cyl(x0-.01,y,z-.02,.022,.022,.13,iron,0,6)}M.box(x1-.05,.17+H*.62,z-.05,.2,.045,.03,iron,0);M.lathe(x1-.12,.17+H*.62,z-.07,[[.03,-.01],[.05,0],[.03,.01]],iron,0,8,{rx:PI/2})
 }
})
// Un étal, au plus juste : les six ronds d'autrefois et la place vide du marchand s'en vont. seul : le marchand est là, son corps suffit.
const etal9=(x,z,t,paves,ronds,seul)=>{for(let i=0;i<6;i++){const u=(i/5-.5)*2.3;leve9(x+u*cos(t),z-u*sin(t))}if(seul)leve9(x+1.12*sin(t),z+1.12*cos(t));emprise9(x,z,t,paves,ronds)}
// ---- La sortie de l'arène -----------------------------------------------------------------------
{
 const lieu=k=>zones.find(q=>q.k===k),R0=29.7,surFacade=(x,z,R=30)=>{const L=hypot(x,z);return [x*R/L,z*R/L]}
 // Le pied de la façade : le nu du mur à 29,97 m du centre, puis les socles des colonnes. L'anneau de gros ronds qui tenait le chevalier à distance s'en va.
 for(let a=.24;a<1.45;a+=.07)leve9(28.9*sin(a),28.9*cos(a))
 for(const f of [-1,1])leve9(f*7,28.7);leve9(-10.6,29);leve9(-10.6,33.6)
 for(let i=-11;i<=11;i++){if(abs(i)<2)continue;const h=i*.128;meuble(29.28*sin(h),29.28*cos(h),3.92,1.38,h,true)
  const g=h+.065;if(abs(g)>.15)meuble(29.86*sin(g),29.86*cos(g),.7,.66,g,true)}
 for(const f of [-1,1])wall(f*5.62,29.4,.62,.9)
 // Le passage voûté s'évase : ses parois aussi. La cour va jusqu'à ses murs.
 for(const f of [-1,1])leve9(f*2.05,22.8)
 for(const [z0,z1,w0,w1] of [[20.5,21.45,1.17,1.17],[21.45,25.3,1.2,1.62]]){face9(w1,z1,w0,z0,.8);face9(-w0,z0,-w1,z1,.8)}
 Object.assign(lieu('passage'),{poly:[[-.92,17.4],[.92,17.4],[.92,20.6],[1.5,25.5],[-1.5,25.5],[-.92,20.6]]});Object.assign(lieu('cour'),{x0:-3.4,x1:3.4,z0:25.1})
 // Les deux étals de la sortie : le comptoir, les caisses, les pots posés devant.
 etal9(-6.4,33.5,-PI/2,[[-1.52,1.48,-.8,.85],[-2.08,-1.5,-.4,.3]],[],true)
 etal9(6.3,35,0,[[-2.2,2.1,-.76,.4]],[[-.72,-.86,.27],[1.13,-.9,.27]],true)
 // Au coin des façades, les bornes de pierre qui écartent les roues.
 for(const f of [-1,1])post(f*2.26+.05,36.25,.2)
 post(-9.72,31.16,.32);wall(-10.24,32.08,.24,2.3) // contre la maison verte : un tonneau, un appui de fenêtre fleuri
 emprise9(15.4,30.62,-.42,[[-1.3,1.3,-.1,.1]]) // le panneau aux trois flèches
 // À droite : une petite cour devant la maison verte. Au nord, un muret et son portillon clos ferment le pré ; au sud, une porte cochère ferme la ruelle.
 const A=[-10.42,30.92],B=surFacade(-10.42,30.92,29.95),C=[-10.42,36.32],D=[-7.42,37.78]
 borne9('Portillon du pré','parvis',[A,B],.46,1.2);borne9('Porte cochère','parvis',[C,D],.5,2.6,true)
 // À gauche : le pré s'arrête aux clôtures, au muret et à la barrière que l'on voit. Entre la clôture et l'arène, une barrière de pré.
 const E=[13.6,30.1],F=surFacade(13.6,30.1,29.95),N1=[E,[17.2,29.4],[20.6,27.6],[23.6,25.2],[25.7,22.3],[26.6,18.6]],N2=[[17.6,36.6],[21.4,35.6],[25.4,33.4],[29,30],[32.2,26.6],[34.8,22.9]],P=u=>[30.9+u*cos(.484),20.4+u*sin(.484)]
 borne9('Barrière du pré','pre',[F,E],.2,1.2);borne9('Clôture du pré','pre',N1,.16,1);borne9('Clôture de la grève','pre',N2,.16,1);borne9('Muret de pierres sèches','pre',[[9.5,37],[25.6,37]],.5,.7);borne9('Barrière des Terres Sauvages','pre',[P(-5.3),P(5.3)],.2,1.6)
 for(const u of [-1.9,1.9])post(...P(u),.36)
 post(33.4,24.8,.32) // la roche au pied de la clôture
 const caisses13=craft.lieux13.caisses;for(const [x,z,t] of caisses13)meuble(x,z,1.22,.70,t) // les caisses des éclaireurs, dans les angles où le pré remonte
 // Les contours : larges, ils passent au milieu des murs et des clôtures.
 Object.assign(lieu('parvis'),{poly:[[-1.6,30.4],[-4,29.75],[-5.6,29.3],surFacade(-8,28.6,29.4),surFacade(-10.42,30.92,29.4),[-10.6,30.9],[-10.6,36.4],[-7.3,38],[-2.7,36.6],[-2.5,36.2],[2.5,36.2],[3.2,36.3],[7.8,36.9],[7.8,28.6],[5.6,29.3],[4,29.75],[1.6,30.4]]})
 for(let i=zones.length-1;i>=0;i--)if(zones[i].k==='sentier')zones.splice(i,1)
 {const Z=Array.from({length:17},(_,i)=>35.6+i),q=lieu('rue'),l=z=>z>46.6?3.3:2.55;delete q.curve;q.poly=[...Z.map(z=>[mid(z)-l(z),z]),...Z.reverse().map(z=>[mid(z)+l(z),z])]} // le pied reste sur le pavé : au-delà court le petit trottoir des façades
 Object.assign(lieu('pre'),{m:3.6,poly:[[7.4,28.7],...[10,12].map(x=>surFacade(x,sqrt(R0*R0-x*x),29.4)),surFacade(13.6,30.1,29.4),...N1.map(([x,z])=>[x+.02,z-.04]),P(-4.9),P(4.6),...N2.slice().reverse(),[17.6,37.1],[9.2,37.1],[7.4,36.9]]})
 {const s=doors.find(d=>d.id==='terres'),[x,z]=[30.9-1.3*sin(.484),20.4+1.3*cos(.484)];Object.assign(s,{x,z})}
 const avant=quarter;quarter='rue'
 chantier(M=>{const r=dice(911)
  auLong(M,B,A,L=>{const g=.68,a=L/2;craft.muret(M,-a,-g-.2,.98,.34,r);craft.muret(M,g+.2,a,.98,.34,r);for(const s of [-1,1])craft.pilier(M,s*(g+.2),1.2,.4);craft.claie(M,-g,g,1.02,0x8a5a34)})
  // La barrière du pré, en bois gris comme la clôture qu'elle prolonge.
  M.sec=true;auLong(M,F,E,L=>{const a=L/2;for(const s of [-1,1]){M.box(s*(a-.09),.66,0,.19,1.42,.19,0x7a5236,grain.bois,{fade:.6});M.lathe(s*(a-.09),1.36,0,[[.13,-.01],[.13,.05],[0,.15]],0xa9764a,grain.bois,4,{ry:PI/4})}craft.claie(M,-a+.2,0,1.1,0x8a5a34);craft.claie(M,.02,a-.2,1.1,0x8a5a34)});M.sec=false
  // Les caisses des éclaireurs (caisses.js) : elles suivent la pente. Une fermée et sa petite sœur, une ouverte, son couvercle appuyé, une troisième sous un cordage. Le foin, lui, est du côté des moutons.
  const pose=(x,z,t,fn)=>craft.auSol13(M,ground,x,z,t,fn,{dy:-.006}),auSol=(x,z)=>{const p=M.point(x,0,z);return ground(p.x,p.z)-p.y},[A9,B9,C9]=caisses13
  pose(A9[0],A9[1],A9[2]+PI,()=>{craft.caisse13(M,{l:1.14,h:.62,p:.64,graine:3,ton:0xb27440,corde:1,ou:.15});M.at(-.285,.651,.03,.16,()=>craft.caisse13(M,{l:.50,h:.36,p:.40,graine:8,ton:0xc48a50,rangs:3,fers:false,marque:'mont'}))})
  pose(B9[0],B9[1],B9[2]+PI,()=>{const l=1.0,p=.62,v=.92;craft.caisseOuverte13(M,{l,h:.58,p,graine:5,ton:0xa9683a,marque:'fleches'});M.at(l/2+.405-cos(v)*.515,.020+sin(v)*.515,.01,0,()=>craft.couvercle13(M,l,p,5,0xa9683a),{rz:-v});craft.jonchee13(M,.05,-.12,.95,.62,90,6,auSol)})
  pose(C9[0],C9[1],C9[2]+PI,()=>{craft.caisse13(M,{l:1.10,h:.60,p:.64,graine:9,ton:0xb8804c,marque:'rose'});lovage11(M,.20,.633,.03,.19,0xcaa468,4,2.4)})
  {const [b,c]=craft.lieux13.bottes;pose(...b,()=>{craft.botte13(M,{graine:4});craft.jonchee13(M,0,0,1.0,.7,70,12,auSol)});pose(...c,()=>craft.botte13(M,{graine:6,l:.98}))}
  // La porte cochère : un mur entre deux maisons, un arc, deux vantaux clos, un petit toit de tuiles, du lierre.
  auLong(M,C,D,L=>{const a=L/2,H=2.55,w=1.72;M.box(0,H/2-.05,.02,L+.3,H+.1,.42,0xcbb496,grain.pierre,{fade:.66});M.box(0,.22,.02,L+.28,.5,.52,0xa99078,grain.pierre,{skip:'u',fade:.6})
   M.at(0,0,-.19,0,()=>craft.door(M,0,w,2.12,0x7a3f2a,r,{arch:true,steps:0}));M.box(0,1.02,-.312,.05,1.98,.02,0x3a2418,3)
   for(const s of [-1,1]){M.at(0,H-.02,.02,s>0?0:PI,()=>craft.pan9(M,L+.34,.46,.36,0xb5482f));}M.box(0,H+.37,.02,L+.36,.09,.13,0x9a3f2a,grain.tuile);craft.bracketLamp(M,a-.36,2.28,.4)
   craft.ivy(M,-a+.28,.1,.8,2.2,r,0xf3a6c0)})
 })
 quarter=avant
}
// Le tonneau ou les deux pots posés contre une maison (buildHouse) arrêtent comme les autres.
{const batir=buildHouse;buildHouse=(M,o={})=>{const h=batir(M,o),{seed=1,w=5}=o,f=-(o.side??(seed%2?1:-1)),cale=(x,z,r)=>{const p=M.point(x,0,z);if(abs(p.y-ground(p.x,p.z))<.3)post(p.x,p.z,r)};if(!o.shop){if(o.barrel??seed%3===0)cale(f*(w/2-.42),-.42,.34);else if(seed%3===1)for(const q of [0,.42])cale(f*(w/2-.36-q),-.36,.23)}return h}}
// Une jardinière à hauteur de ceinture arrête aussi : elle dépasse du mur, on ne passe pas au travers des fleurs.
{const plante=craft.flowers;craft.flowers=(M,x,y,z,w,...o)=>{plante(M,x,y,z,w,...o);const p=M.point(x,y,z-.03),h=p.y-ground(p.x,p.z);if(p.x>-60&&h>.3&&h<1.45)meuble(p.x,p.z,w+.04,.25,atan2(M.m[2],M.m[0]))}}
// ---- La ville ------------------------------------------------------------------------------------
Object.assign(craft,{
 // Une chaîne : maillons alternés le long d'une courbe pendante. a et b dans le repère de la ville.
 chaine9(M,a,b,sag=.17,c=0x3f3d49){const L=hypot(b[0]-a[0],b[2]-a[2]),n=max(4,Math.round(L/.135)),P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-sag*4*u*(1-u),mix(a[2],b[2],u)],ry=atan2(b[0]-a[0],b[2]-a[2]);for(let i=0;i<n;i++){const p=P(i/n),q=P((i+1)/n),d=hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);M.box((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,i%2?.026:.07,i%2?.07:.026,d*1.16,c,0,{ry,rx:-atan2(q[1]-p[1],hypot(q[0]-p[0],q[2]-p[2]))})}},
 // Borne de pierre à collier de fer.
 borne9(M,x,z,h=.8,y=ground(x,z)){M.at(x,y,z,x*3+z,()=>{M.lathe(0,0,0,[[.2,-.05],[.19,.1],[.15,.16],[.135,h-.2],[.17,h-.13],[.17,h-.05],[.1,h+.03],[0,h+.06]],0xcdb995,grain.pierre,9,{fade:.66});M.lathe(0,h-.3,0,[[.142,-.035],[.158,0],[.142,.035]],iron,0,9)})}
})
{
 const lieu=k=>zones.find(q=>q.k===k),avant=quarter,S=[-1,1]
 // ---- La place : les façades arrêtent, et quatre passages entre les maisons sont fermés pour de bon.
 lieu('place').r=17.35;zones.push({...lieu('place'),r:undefined,x0:-6.4,x1:6.4,z0:80,z1:85.1}); // devant l'hôtel de ville, jusqu'au perron
 leve9(0,89);wall(0,88.33,12.5,7.3);wall(0,87.6,11.9,5)
 etal9(8.6,55.4,2.55,[[-1.3,1.55,-.85,.7],[-2,-1.3,-.72,.3],[1.5,2,-.76,-.3]],[],true);etal9(12,60.2,1.95,[[-1.5,1.35,-.82,.5],[-2.1,-1.45,-.6,.3],[1.3,2.02,-.9,.72]],[[1.12,-1.02,.2]],true)
 etal9(4.4,55.2,2.78,[[-1.6,1.5,-.68,.75],[1.4,2.1,-.75,.7]],[],false)
 for(const f of S)post(f*2.36,50.72,.24)
 // Les échoppes : la façade arrête, le gros rond ne garde plus que l'œil. Le panneau des contrats et le banc du tilleul, à leur vraie taille.
 for(const s of stores){const c=spotAt(s.phi,3.3),o=spotAt(s.phi,4);leve9(o.x,o.z);meuble(c.x,c.z,(s.w||5.6)+.08,4.9,s.phi,true);post(o.x,o.z,.3,true,5.1)}
 works.push(()=>{if(leve9(-4.9,59.4))meuble(-4.9,59.44,2.36,.34,-.35);if(leve9(tilleul.x,tilleul.z))post(tilleul.x,tilleul.z,tilleul.bord+.03,true,1.1)})
 for(const f of S)borne9('Haie de l’hôtel de ville','place',[[f*6.14,83.3],[f*6.24,85.1]],.74,1.25)
 borne9('Tonneaux du coin','place',[[5.85,50.02],[7,50.98]],.62,.86);borne9('Caisses du coin','place',[[-5.85,50.02],[-7,50.98]],.62,.9)
 quarter='coeur';chantier(M=>{const r=dice(613);for(const f of S)craft.hedge(M,f*6.16,83.74,f*6.22,84.66,1.25,r)
  craft.barrel(M,6.12,50.22,1.02);craft.barrel(M,5.96,51.17,.92);craft.barrel(M,6.12,50.22,.84,.877);craft.crate(M,-6.14,50.24,.68,0,.7);craft.crate(M,-5.96,51.17,.54,0,.62);craft.crate(M,-6.16,50.26,.5,.688,.9);craft.pot(M,-16.42,63.06,r,1.35);craft.barrel(M,-16.45,70.97,.9)});post(-16.42,63.06,.34);post(-16.45,70.97,.32);for(const f of S)post(f*5.96,51.17,.33) // devant les murs et les jambages, sans y entrer
 // ---- L'allée : les deux haies, d'un bout à l'autre.
 Object.assign(lieu('allee'),{x0:-29,x1:-14.4,z0:62.7,z1:71.3})
 for(const s of S)bornage.push({nom:'Haie des Tilleuls',lieu:'allee',pts:[[-18,67+s*3.585],[-27.84,67+s*3.915]],e:.8,h:.95})
 // ---- Les Lices : quatre clôtures et la tribune. Au couchant, deux barrières neuves rejoignent les gradins.
 Object.assign(lieu('lices'),{x0:-52.6,x1:-28.05,z0:53.8,z1:82.4})
 for(const p of [[[-28.2,54],[-28.2,64]],[[-28.2,70],[-28.2,82.2]],[[-28.2,54],[-52.4,54]],[[-28.2,82.2],[-52.4,82.2]]])borne9('Clôture des Lices','lices',p,.17,1.1)
 const O1=[[-52.4,54],[-52.4,59.45]],O2=[[-52.4,76.55],[-52.4,82.2]];borne9('Lice du couchant','lices',O1,.2,1.2);borne9('Lice du couchant','lices',O2,.2,1.2)
 // Les maisons de derrière (faubourg.js) : deux mordent sur l'angle des Lices, les autres arrêtent la caméra qui recule par-dessus une clôture.
 for(const [phi,R9,w] of [[-2,27.9,4.88],[-1.059,30.92,5.93],[-2.236,29.9,6.65],[-.824,30.66,6.04],[2.706,28.13,5.3],[2.471,31.84,6.5]])meuble(R9*sin(phi),square.z+R9*cos(phi),w+.2,5.24,phi,true)
 quarter='lices';chantier(M=>{
  // Barrière à lices : madriers pleins aux deux couleurs, comme celle de la joute, lisse d'or et poteaux ferrés.
  for(const [[x,z0],[,z1]] of typeof moulin11==='function'?[O1,[O2[0],[-52.4,78.55]],[[-52.4,80.25],O2[1]]]:[O1,O2]){ // le portillon du moulin s'ouvre dans la seconde (bienmoulin.js)
   if(z0===54&&typeof butte12==='object')continue;const L=z1-z0,n=Math.round(L/1.09);for(let i=0;i<n;i++){const z=z0+L*(i+.5)/n;M.box(x,.66,z,.12,.84,L/n-.03,i%2?0xf6ead0:0x1f4d9c,11,{fade:.8})}M.box(x,1.12,(z0+z1)/2,.19,.1,L,0xd9a441,3);for(let i=0;i<=3;i++){const z=z0+L*i/3;M.box(x,.62,z,.2,1.24,.2,oak,3,{fade:.7});M.ball(x,1.3,z,.1,.1,.1,brass,0,8)}}
 })
 // ---- La descente : les deux rangées de maisons.
 Object.assign(lieu('descente'),{x0:14.4,x1:29.4,z0:63.6,z1:70.4})
 // ---- Le port. Les façades d'un côté ; de l'autre, une chaîne de borne en borne tout le long de l'eau.
 for(const [z0,z1] of [[50,64.26],[69.74,84.3]])wall(25.5,(z0+z1)/2,5.16,z1-z0)
 const X=35.56,nord=88.78,quai=lieu('quai');Object.assign(quai,{x0:27.8,x1:35.3,z0:44.1,z1:89.1})
 const E1=[[X,48.2],[X,74.5]],E2=[[X,77.5],[X,nord]];borne9('Chaîne du quai','quai',E1,.16,.8);borne9('Chaîne du quai','quai',E2,.16,.8)
 borne9('Barrière du chantier naval','quai',[[33.9,nord],[X,nord]],.2,1.15)
 // Le môle : un parapet de pierre, ouvert devant les bittes d'amarrage.
 const mole=lieu('mole');Object.assign(mole,{x0:34.4,x1:57.6,z0:44.1,z1:48.1});borne9('Parapet du môle','mole',[[X,48.16],[57.4,48.16]],.36,.62)
 // Les pontons : la corde, de pieu en pieu, sans trou.
 const q=quayLevel;Object.assign(lieu('ponton'),{x0:34.4,x1:47.6,z0:74.6,z1:77.4});Object.assign(lieu('bout'),{x0:46.9,x1:51.4,z0:73.7,z1:78.3})
 for(const s of S)borne9('Corde du ponton','ponton',[[X,76+s*1.46],[46.95,76+s*1.4],[46.95,76+s*2.34],[51.05,76+s*2.34],[51.46,76+s*.95]],.1,.7)
 borne9('Corde du bout','bout',[[51.46,75.05],[51.46,76.95]],.1,.7)
 // Portes charretières, seuils et ancre dépassent un peu du nu des murs. Le pied des façades du môle s'ouvre devant les deux magasins, où l'on entre (reserves.js).
 {let g=30.5;for(const p of [36.7+6*.13,48+6.2*.13]){const b=p-magasin11.demi;wall((g+b)/2,44.1,b-g,.38);g=p+magasin11.demi}wall((g+57.5)/2,44.1,57.5-g,.38)}wall(31.5,89.08,5.2,.6);post(29.35,70.9,.26,false);wall(55.8,46.1,.5,1.6)
 // Le mobilier du port, à sa vraie taille.
 for(const [x,z] of [[33.8,64],[30.2,51.8],[51.4,45.2],[45.7,45.1],[34.4,45.1],[34.03,83.15],[34.03,84.15]])leve9(x,z)
 emprise9(33.8,64,.5,[[-.62,.62,-.62,.95],[-.46,.46,-1.62,-.6]]);wall(34.45,45.1,1.42,.74,false);wall(51,45.2,1.6,.86,false);wall(45.75,45.05,1.6,.72,false);wall(34.02,83.65,.62,2.4,false)
 etal9(30.2,50.65,-PI/2,[[-1.5,1.5,-.85,.76]],[[-1.72,.16,.38]],true);etal9(30.3,62.4,-PI/2,[[-1.5,1.35,-.8,.8],[-2.2,-1.45,-.75,.62],[1.3,2.04,-.76,.4]],[],false)
 quarter='quai';chantier(M=>{const r=dice(717),h=q+.62
  // Bornes neuves entre les bittes ; la chaîne passe de l'une à l'autre.
  const neuves=[48.42,51.9,55.6,57.9,64.1,68.3,70.95,74.5,77.5,82.1,86.3,nord],bittes=[50.2,53.6,61.9,66,73.6,80,84.2];for(const z of neuves)craft.borne9(M,X,z,.8,q+(z>87.3?0:.1))
  const tous=[...neuves.map(z=>[z,.62+(z>87.3?-.1:0)]),...bittes.map(z=>[z,.6])].sort((a,b)=>a[0]-b[0]);for(let i=1;i<tous.length;i++){const [a,p]=tous[i-1],[b,o]=tous[i];if(a===74.5||a===80&&typeof halle11==='function')continue;craft.chaine9(M,[X,q+p,a+.13],[X,q+o,b-.13],min(.2,.07*(b-a)))}
  auLong(M,[33.98,nord],[X-.12,nord],L=>{const a=L/2;M.box(-a+.08,.62,0,.17,1.3,.17,0x7a5236,grain.bois,{fade:.6});craft.claie(M,-a+.16,a,1.06,0x8a5a34)})
  // Le parapet, interrompu là où sont les bittes et les lampadaires.
  const trous=[39.4,41.4,43.6,49.8,52.6,54.6].map(x=>[x,x===41.4||x===52.6?.3:.32]);M.at(0,q,48.16,0,()=>{let a=35.8;for(const [x,g] of [...trous,[57.7,.3]]){craft.muret(M,a,x-g,.62,.3,r);a=x+g}})
  // Cordes neuves : du quai au premier pieu, puis tout autour du ponton des pêcheurs.
  for(const s of S){for(const [x,z] of [[46.95,1.4],[51.46,.95]])craft.pile(M,x,76+s*z,q+.78,.12);craft.rope(M,[X,q+.6,76+s*1.5],[36.7,q+.68,76+s*1.38],.05,.022,0xc9ab74,4);craft.rope(M,[44.9,q+.68,76+s*1.38],[46.95,q+.68,76+s*1.4],.1,.022,0xc9ab74,5);craft.rope(M,[46.95,q+.68,76+s*1.4],[46.95,q+.7,76+s*2.32],.04,.022,0xc9ab74,3);craft.rope(M,[51.05,q+.7,76+s*2.32],[51.46,q+.7,76+s*.95],.08,.022,0xc9ab74,4)}
  craft.rope(M,[51.46,q+.7,75.05],[51.46,q+.7,76.95],.12,.022,0xc9ab74,5)
 })
 quarter=avant
}
// Les pas dorés du plan (jeux.js) contournent ce qui arrête : entre deux carrefours, dès qu'un obstacle coupe la ligne, ils suivent la carte des habitants.
{const enLigne=way;way=(de,vers9)=>{const P=enLigne(de,vers9);if(!plan.libre||roomNow)return P;const out=[P[0]];for(let i=1;i<P.length;i++){let [x,z]=out.at(-1);const [X,Z]=P[i];for(let k=0;k<16&&!droit(x,z,X,Z);k++){const [u,v]=cap({x,z},X,Z);if(hypot(u-x,v-z)<.2||hypot(u-X,v-Z)<.3)break;out.push([u,v]);x=u;z=v}out.push(P[i])}return out}}
// Un pan de tuiles étroit, du faîte vers -z, pour coiffer un mur.
craft.pan9=(M,w,d,h,c)=>{M.color(c);const f=M.n,n=2;for(let j=0;j<=n;j++)for(let i=0;i<2;i++){const t=j/n;M.vert(w/2-w*i,h*(1-t),-d*t,0,d,-h,w*i,t*hypot(d,h)*1.1,grain.tuile,0,0,j?1:.86)}for(let j=0;j<n;j++){const a=f+j*2;M.tri(a,a+2,a+1);M.tri(a+1,a+2,a+3)}M.box(0,-.03,-d+.03,w,.07,.06,oak,3)}
//@@ seuils.js
'use strict'
// Les seuils. Ce qui entoure la porte de chaque foyer, côté rue : un cadre de pierre taillée, profond comme le mur ; une marche qui descend jusqu'au pavé,
// même quand la rue penche ; un paillasson posé sur la marche, jamais en travers d'un trottoir ; et, derrière le vantail, un vrai vestibule creusé dans la maison.
// Rien n'est plaqué sur la façade : le mur est percé (creuser8), le vantail s'ouvre vers le dedans, et celui qui rentre chez lui monte la marche et passe la porte.
// Repère d'une porte : origine au milieu du seuil, au nu du mur ; x le long de la façade, z vers le dedans.
const seuils8={R:.52,h:2.2,W:.658,larg:1.66,vantail:1.08,ouvert:1.62} // demi-largeur et hauteur du vide, demi-largeur du vestibule, largeur de la marche, du vantail, son ouverture
for(const F of Object.values(foyers)){ // haut : dessus de la marche ; av : son bord ; z0 : là où le vestibule commence ; z1 : son fond ; zv : le plan du vantail fermé
 Object.assign(F,F.tour?{haut:.13,z0:.41,z1:1.62,av:-.66}:{haut:.16,z0:.2,z1:1.6,av:F.ou[0]==='rue'?-.66:-.5});F.zv=F.z0+.04;F.haute=F.arc?seuils8.h-seuils8.R:seuils8.h;F.w=seuils8.vantail;F.h=F.haute-F.haut+(F.arc?F.w/2+.02:.02) // w, h : le vantail. Il s'appuie derrière le cadre, un peu plus large que le vide : aucun jour quand il est clos
 F.sol8=(u,z)=>{const p=F.at(F.u+u,z);return ground(p.x,p.z)-F.y};F.pave8=(u,z)=>(F.ou[0]==='descente'?min(F.sol8(u-.18,z),F.sol8(u+.18,z)):F.sol8(u,z))+(F.ou[0]==='rue'&&z>-.53?.082:0) // le pavé devant chez lui, compté du pied de sa façade ; avec la bordure du trottoir
 F.degres=max(0,Math.round((F.haut-F.pave8(0,F.av-.9))/.165)-1);F.bord8=F.av-.28*F.degres // marches de plus quand la rue est en contrebas ; bout de l'escalier
}
// ---- Percer un mur --------------------------------------------------------------------------------
const lieu8=M=>{const m=M.m,k=1/(M.s*M.s);return (P,v)=>{const x=P[v*3]-m[3],y=P[v*3+1]-m[7],z=P[v*3+2]-m[11];return [(m[0]*x+m[4]*y+m[8]*z)*k,(m[1]*x+m[5]*y+m[9]*z)*k,(m[2]*x+m[6]*y+m[10]*z)*k]}} // un point déjà posé, dans le repère courant du maçon
// Ôte d'un maçon tout ce qui se trouve dans un volume convexe, donné par ses côtés [a,b,c,d] (a·x+b·y+c·z+d positif dedans) dans le repère courant : une face
// à cheval est taillée au trait et garde sa matière. i0 : à partir de quelle place de M.idx ; saute : les points d'un ouvrage à laisser entier.
function creuser8(M,i0,cotes,saute=[0,0]){
 const I=M.idx,ou=lieu8(M),fin=[],vus=new Map(),e=1e-4
 const entre=(v,w,u,c)=>{const q=(v<w?v+','+w:w+','+v)+'|'+c;if(vus.has(q))return vus.get(q);if(M.n>=M.cap)M.grow();const n=M.n++;for(const [t,l] of M.sets()){const A=M[t];for(let i=0;i<l;i++)A[n*l+i]=A[v*l+i]+(A[w*l+i]-A[v*l+i])*u}vus.set(q,n);return n}
 for(let i=i0;i<I.length;i+=3){
  const T3=[I[i],I[i+1],I[i+2]];if(T3[0]>=saute[0]&&T3[0]<saute[1]){fin.push(...T3);continue}
  let reste=T3.map(v=>[v,ou(M.P,v)]);const bouts=[],loin=([a,b,c,d])=>reste.map(([,p])=>a*p[0]+b*p[1]+c*p[2]+d);if(cotes.some(q=>loin(q).every(d=>d<e))){fin.push(...T3);continue}
  for(let c=0;c<cotes.length&&reste;c++){
   const D=loin(cotes[c]);if(D.every(d=>d>-e))continue;if(D.every(d=>d<e)){reste=null;break}
   const dans=[],hors=[];reste.forEach((q,j)=>{const n=(j+1)%D.length,p=D[j],r=D[n];if(p>-e)dans.push(q);if(p<e)hors.push(q);if(p>=e&&r<=-e||p<=-e&&r>=e){const v=entre(q[0],reste[n][0],p/(p-r),c),w=[v,ou(M.P,v)];dans.push(w);hors.push(w)}})
   if(hors.length>2)bouts.push(hors);reste=dans.length>2?dans:null
  }
  if(!reste){fin.push(...T3);continue}
  for(const b of bouts)for(let j=1;j<b.length-1;j++)fin.push(b[0][0],b[j][0],b[j+1][0])
 }
 I.length=i0;for(const v of fin)I.push(v)
}
// Le vide d'une porte, en volume : droit ou en plein cintre, un peu plus large que ce que la pierre laisse voir.
const vide8=(F,za,zb,jeu=.015)=>{
 const R=seuils8.R+jeu,t=F.haute,L=[[1,0,0,R],[-1,0,0,R],[0,1,0,.03-F.haut],[0,0,1,-za],[0,0,-1,zb]];if(!F.arc)return [...L,[0,-1,0,t+jeu]]
 for(let i=0;i<12;i++){const v=-PI/2+PI*(i+.5)/12,s=sin(v),c=cos(v);L.push([-s,-c,0,R*cos(PI/24)+c*t])}return L
}
const boite8=(W,y0,y1,z0,z1)=>[[1,0,0,W],[-1,0,0,W],[0,1,0,-y0],[0,-1,0,y1],[0,0,1,-z0],[0,0,-1,z1]]
// Le lierre ne pousse pas en travers d'une porte : ses cartes se retirent entières.
function effeuiller8(M,f0,W,H){const N=M.feuillu;if(!N)return;const ou=lieu8(M),I=N.idx,fin=[];for(let i=f0;i<I.length;i+=6){let dedans=false;for(let j=0;j<6;j++){const p=ou(N.P,I[i+j]);if(abs(p[0])<W&&p[1]<H&&p[2]<.3&&p[2]>-.6)dedans=true}if(!dedans)for(let j=0;j<6;j++)fin.push(I[i+j])}I.length=f0;for(const v of fin)I.push(v)}
// ---- Tailler et bâtir ------------------------------------------------------------------------------
// Une face avec sa lueur propre : le vestibule a sa lampe, il ne tombe jamais dans le noir.
const pan8=(M,pts,want,c,l,{k=null,g=0}={})=>{const de=M.n;craft.face(M,pts,want,c,l,k);if(g)for(let i=de;i<M.n;i++)M.F[i*2+1]=g}
// Le cadre de pierre : quatre pierres de chaque côté, un arc ou un linteau, tous de la même profondeur, de la rue jusqu'au mur. Le mortier est en retrait.
// Contre une tour, le mur est rond et commence plus loin : les pierres s'y enfoncent, l'arc aussi, et toutes sont d'aplomb.
function cadre8(M,F){
 const {R}=seuils8,{haut:y0,haute:top}=F,z0=F.tour?.62:F.z0,za=-.17,zm=(za+z0)/2,D=z0-za,n=4,H=(top-y0)/n,mortier=0xa8957a,e=F.tour?.30:.28
 for(const s of [-1,1]){
  for(let j=0;j<n;j++){const w=F.tour?.30:.26+(j%2)*.05;M.box(s*(R+w/2),y0+H*(j+.5),zm,w,H-.012,D,j%2?0xcbb08a:limestone,2,{skip:'b',fade:j?1:.8})}
  M.box(s*(R+.13),(y0+top)/2,zm+.01,.22,top-y0,D-.02,mortier,2,{skip:'btu'})}
 if(F.arc)M.at(0,top,0,0,()=>arc8(M,R,e,za,z0,F.tour?z0:0,{n:11})) // portes.js
 else{M.box(0,top+.13,zm-.01,2*R+.6,.26,D+.02,limestone,2,{skip:'b'});M.box(0,top+.15,za-.03,.24,.34,.10,0xcbb08a,2,{skip:'b',taper:-.12})}
}
// La marche, ou l'escalier quand la rue est plus bas que la porte. Elle s'enfonce dans le sol : jamais de vide dessous.
function marche8(M,F){
 const w=seuils8.larg,{haut:y0,av,degres:n}=F,bas=min(...[-1,0,1].map(u=>F.pave8(u*w/2,F.bord8-.2))),g=F.pave8(0,av-.9)
 const zr=F.tour?.3:.01;M.box(0,(y0+bas-.12)/2,(av+zr)/2,w,y0-bas+.12,zr-av,limestone,10,{skip:'bu',fade:.78})
 for(let i=1;i<=n;i++){const y=y0-i*(y0-g)/(n+1);M.box(0,(y+bas-.12)/2,av-.28*i+.15,w+.16*i,y-bas+.12,.30,i%2?0xcbb596:limestone,10,{skip:'bu',fade:.8})}
}
// Le seuil de pierre dépasse la marche d'un doigt ; le paillasson est posé devant lui, sur la marche.
function paillasson8(M,F){
 const y=F.haut;M.box(0,y-.034,F.zv/2-.03,2*seuils8.R+.03,.092,F.zv+.10,0xe6d2ae,10,{skip:'bu'})
 tapis8(M,0,F.tour?-.44:-.27,.86,.30,paille8(F.c),{y,ep:.026,pas:.055}) // portes.js
}
// Le vestibule : plancher, murs tièdes, tenture à ses couleurs, un tapis, une lampe pendue au fond.
function vestibule8(M,F){
 const {W}=seuils8,{haut:y0,z0,z1,c:t}=F,H=2.36,g=-.13
 pan8(M,[[-W,y0,z0],[W,y0,z0],[W,y0,z1],[-W,y0,z1]],[0,1,0],0xa9713f,11,{k:[1,1,.8,.8],g});pan8(M,[[-W,H,z0],[W,H,z0],[W,H,z1],[-W,H,z1]],[0,-1,0],0x6a4430,3,{k:[.6,.6,.9,.9],g:-.06})
 for(const s of [-1,1]){pan8(M,[[s*W,y0,z0],[s*W,y0,z1],[s*W,H,z1],[s*W,H,z0]],[-s,0,0],0xf0cf9a,1,{k:[.62,.86,1.05,.72],g});M.box(s*(W-.018),y0+.07,(z0+z1)/2,.036,.14,z1-z0,0x6a4027,3,{skip:'fbu'})}
 pan8(M,[[-W,y0,z1],[W,y0,z1],[W,H,z1],[-W,H,z1]],[0,0,-1],0xd9b27e,1,{k:[.6,.6,.9,.9],g})
 const n=8,L=1.14,zt=z1-(F.tour?.06:.10),p=i=>[-L/2+L*i/n,zt+(i%2?.05:-.02)];for(let i=0;i<n;i++){const [a,za]=p(i),[b,zb]=p(i+1),k=i%2?[.74,.86,1.04,.9]:[.86,.7,.88,1.04]
  pan8(M,[[a,y0+.05,za],[b,y0+.05,zb],[b,2.12,zb],[a,2.12,za]],[0,0,-1],i%4===3?mixColor(t,0xffffff,.22):t,9,{k,g:-.18});M.box((a+b)/2,y0+.13,min(za,zb)-.012,L/n*.6,.06,.012,0xe8bf5a,0,{glow:-.2,skip:'btu'})}
 M.cyl(0,2.15,zt+.01,.022,.022,1.24,brass,0,7,{rz:PI/2});tapis8(M,0,(z0+z1)/2+.06,.74,.72,[mixColor(t,0,.3),0xd9b05a,t],{y:y0,ep:.022,pas:.05})
 M.at(.36,1.72,z1-.24,0,()=>{M.cyl(0,.42,0,.008,.008,.36,iron,0,4);M.lathe(0,0,0,[[.06,0],[.078,.17]],0xffdf9a,0,6,{glow:-.95});M.lathe(0,.17,0,[[.098,0],[.026,.075],[0,.11]],iron,0,6);M.lathe(0,-.03,0,[[.045,0],[.078,.03]],iron,0,6)})
}
// ---- Les maisons : le mur est percé pendant qu'on la bâtit -----------------------------------------
{
 let ici=null;const porte=craft.door,batir=buildHouse
 const loge=M=>M.m[3]<-60?null:Object.values(foyers).find(F=>!F.tour&&abs(F.X-M.m[3])<.02&&abs(F.Z-M.m[11])<.02&&abs(F.y-M.m[7])<.02)
 // À la place de la porte peinte : le cadre, la lanterne, l'auvent. Le reste attend que les murs soient montés.
 craft.door=(M,x,w,h,c,r,o={})=>{
  if(!ici)return porte(M,x,w,h,c,r,o);const F=ici,n=M.n;M.at(F.u,0,0,0,()=>cadre8(M,F));F.cadre=[n,M.n]
  if((o.canopy??null)!==null){for(const s of [-1,1])M.box(F.u+s*(seuils8.R+.42),F.haute+.36,-.42,.08,.09,.95,oak,3,{rx:.62});M.at(F.u,seuils8.h+.72,-.42,0,()=>craft.slope(M,2*seuils8.R+1.25,1.05,.42,o.canopy))}
  if(o.lamp)craft.bracketLamp(M,F.u+seuils8.R+.66,h*1.06)
 }
 buildHouse=(M,o={})=>{
  const F=o.creux||o.shop?null:loge(M),i0=M.idx.length,f0=M.feuillu?.idx.length||0,q=o.creux?.marge&&o.creux;if(!F){const h=batir(M,o);if(q)M.at((q.x0+q.x1)/2,0,0,0,()=>effeuiller8(M,f0,(q.x1-q.x0)/2+.05,q.h+.06));return h}ici=F;let h;try{h=batir(M,o)}finally{ici=null}
  M.at(F.u,0,0,0,()=>{creuser8(M,i0,vide8(F,-.7,F.z0+.02),F.cadre);creuser8(M,i0,boite8(seuils8.W+.02,F.haut-.03,2.4,F.z0,F.z1+.02),F.cadre);effeuiller8(M,f0,seuils8.R+.2,seuils8.h+.1);marche8(M,F);paillasson8(M,F);vestibule8(M,F)})
  return h
 }
}
// Les deux tours de la porte de la Mer : leur fût est rond, le cadre s'y encastre (facade7, logements.js), le vestibule est taillé dans la masse.
const percerTours8=(M,i0)=>{for(const F of Object.values(foyers))if(F.tour)M.at(F.X,F.y,F.Z,F.ry,()=>creuser8(M,i0,vide8(F,-.3,F.z0+.4,.01)))}
// ---- Le pied ----------------------------------------------------------------------------------------
// La marche arrête le pied, sauf celui qui passe la porte.
for(const F of Object.values(foyers)){const l=seuils8.larg+.16*F.degres,p=F.at(F.u,(F.bord8+.02)/2);meuble(p.x,p.z,l,-F.bord8,F.ry);if(F.tour)for(const s of [-1,1]){const q=F.at(s*(seuils8.R+.1),0);post(q.x,q.z,.17)}}
// ---- Rentrer et sortir --------------------------------------------------------------------------------
// Il attend que la porte s'ouvre, monte la marche, passe le cadre et s'efface dans le vestibule ; la porte se referme derrière lui. Dans l'autre sens, de même.
{
 const vivre=vieDuJour,fond=F=>F.z0+.62,hausse=(F,z)=>{const g=F.sol8(0,z),k=clamp((z-F.bord8+.34)/(.34+.28*F.degres+.02));return max(0,mix(0,F.haut-g,ease(k)))}
 const passe8=(n,e,d,F)=>{
  const k=foyerDe(n.id),sort=e.etat==='sort';e.t+=d;ouvrePorte(k,.55);journees.compte++
  if(!e.voie8){const p=sort?seuil7(F):[n.x,n.z],c=F.at(F.u,F.bord8-.34),o=F.at(F.u,fond(F)),L=[[p[0],p[1]],[c.x,c.z],[o.x,o.z]];if(sort)L.reverse();e.voie8=L;e.long8=hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]);e.tout8=e.long8+hypot(L[2][0]-L[1][0],L[2][1]-L[1][1]);e.fait8=0}
  tourneVers(n,sort?F.ry:F.ry+PI,d,7);if(e.t<.6){n.reel=0;n.action='repos';return true}
  const s=min(e.tout8,e.fait8+1.15*d),L=e.voie8,u=s<e.long8?[0,s/max(.01,e.long8)]:[1,(s-e.long8)/max(.01,e.tout8-e.long8)],[a,b]=[L[u[0]],L[u[0]+1]],x=mix(a[0],b[0],u[1]),z=mix(a[1],b[1],u[1]),dx=x-F.X,dz=z-F.Z,v=dx*sin(F.ry)+dz*cos(F.ry)
  // Quelqu'un sur la marche : on attend son tour.
  if(v<.05&&chevauche(x,z,n.r*.7,disques)){n.reel=0;n.action='repos';e.b=(e.b||0)+d;if(e.b>7&&sort){e.b=0;e.voie8=null;n.haut=0;n.absent=true;e.etat='chez';e.reste=4}return true}
  e.fait8=s;n.x=x;n.z=z;n.haut=hausse(F,v);n.reel=1.15;n.action='marche';n.voile=clamp((fond(F)-v)/.45+.02);if(s<e.tout8)return true
  e.voie8=null;n.haut=0;if(!sort){arrive7(n,k);return true}
  n.voile=1;e.etat='revient';e.b=0;n.cible=null;n.wave=n.close<7?1.4:0;if(n.close<9&&rand()<.6)dire(n,mot(n,lens.night>.6?'nuit':lens.dusk>.6?'soir':'salut'));return true
 }
 vieDuJour=(n,d)=>{const e=n.jour,F=e&&!e.dedans&&(e.etat==='seuil'||e.etat==='sort')&&foyers[foyerDe(n.id)];if(!F){if(e?.voie8)e.voie8=null;return vivre(n,d)}return passe8(n,e,d,F)}
}
//@@ parlaporte.js
'use strict'
// La rue par la porte. Dans une salle, la ville n'est plus dessinée : quand le battant s'ouvre, on verrait le vide. Une fois, sous le voile, depuis le pas de la porte,
// on prend la rue telle qu'elle est à cette heure, sans ses passants : ses couleurs, et la distance de chaque point. Derrière le seuil, chaque point est ensuite remis
// à sa vraie place, d'où que l'on regarde : un poteau proche passe devant la façade du fond quand on bouge, comme dans la rue. Un seul dessin de la ville par entrée.
// Repère : u le long de la façade, y au-dessus du pas de la porte, d devant la façade.
// bord : la vue commence à cette distance de la façade, passé le cadre, le paillasson et ce qui pend au mur ; l'œil qui la prend est à `pres` derrière ce plan, à peu près là où
// se tient la caméra du jeu quand la porte est ouverte : moins il y a d'écart entre les deux, moins il manque de choses derrière un poteau ;
// tx, bas, haut : ce qu'il embrasse, à un mètre de lui ; pas : combien de fois on tâte le long d'un regard.
const rue8={W:1760,H:1392,tx:.9,bas:-.91,haut:.514,pres:2.4,oeil:1.8,plan:1.6,loin:640,pas:36,rt:null,cam:null,mat:null,lieu:'',heure:null,prises:0,ms:0}
const heure8=()=>{const r=roomNow;roomNow=null;try{return moodGoal()}finally{roomNow=r}} // l'heure qu'il est dehors
// La porte de rue d'une salle : son repère, et la hauteur du pas de la porte.
function perron8(r){
 if(r.k==='chez'){const F=foyers[r.foyer];return F&&{cle:r.foyer,at:(u,z)=>F.at(F.u+u,z),y:F.y+F.haut,bord:F.tour?.62:.45}}
 const p=portes.find(p=>p.id===r.k);return p&&{cle:p.id,at:(u,z)=>devant(p.phi,p.u+u,z),y:0,bord:.32}
}
function prendreRue8(r){
 const G=rue8,s=!R.software&&R.capabilities.isWebGL2&&r.porte?.vue&&perron8(r);if(!s)return;const de=performance.now()
 if(!G.rt){const d=new T.DepthTexture(G.W,G.H,T.UnsignedIntType);G.rt=new T.WebGLRenderTarget(G.W,G.H,{colorSpace:T.SRGBColorSpace,generateMipmaps:false,depthTexture:d});G.cam=new T.PerspectiveCamera();G.mat=toile8()}
 const c=G.cam,n=G.pres-.01,recul=G.pres-s.bord,ici=(z,y)=>{const o=s.at(0,z),w=toWorld(o.x,o.z);return V(w.x,y,w.z)},pied=s.at(0,-1.6),[k,m]=heure8();c.position.copy(ici(recul,s.y+G.oeil));c.up.set(0,1,0);c.lookAt(ici(-6,s.y+G.oeil));c.updateMatrixWorld()
 c.near=n;c.far=G.loin;c.projectionMatrix.makePerspective(-n*G.tx,n*G.tx,n*G.haut,n*G.bas,n,G.loin);c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
 // Le décor du dehors, le temps d'une image : ses quartiers, son ciel, son heure, son soleil. Ni le chevalier ni les passants : ils resteraient figés.
 const z=zones.find(q=>!q.room&&inside(q,pied.x,pied.z,.05))||zones[3],on=new Set(('sol '+enVue(z.k,pied.x,pied.z)).split(' ')),vus=[],voir=(o,v)=>{if(o){vus.push([o,o.visible]);o.visible=v}}
 for(const o of town.children){const q=o.userData.part||o.userData.q;if(o.userData.reperes9||q)voir(o,!o.userData.reperes9&&on.has(q))}
 for(const p of new Set([a,b,...crew||[]])){voir(p.root,false);voir(p.shadow,false)}voir(backdrop,true);voir(vista,true);for(const o of reperes||[])voir(o,false)
 // L'eau renvoie d'ordinaire ce que voit l'œil du joueur : le temps de cette image, elle garde sa propre couleur. L'éclat du soleil sur le pavé suit le regard : une image
 // ne peut pas le garder, il ferait une tache blanche sur le seuil.
 const eaux=[brine.mat?.uniforms.uOn,soils.uniforms?.uClear].filter(Boolean).map(u=>[u,u.value]),mats8=[soils.skin,soils.peau].filter(Boolean).map(q=>[q.specular,q.specular.clone()]);for(const [u] of eaux)u.value=0;for(const [q] of mats8)q.multiplyScalar(.01)
 const L=[lens.dusk,lens.night,lens.indoor],A=[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value],fond=world.background,w=ici(-3,0),j=toWorld(-9-3*k,-10)
 lens.dusk=k;lens.night=m;lens.indoor=0;airs.uDusk.value=k;airs.uNight.value=m;airs.uGlow.value=clamp(k*1.5-.62)*.8+m*.3;shine.value=1-.5*m;daylight();if(r.sky)world.background=r.sky
 vista.position.set(w.x,0,w.z);if(skyDome)skyDome.position.set(w.x,0,w.z);if(shadowSun){shadowSun.position.set(w.x+j.x,s.y+18-8*k*(1-m),w.z+j.z);shadowSun.target.position.set(w.x,s.y,w.z);shadowSun.target.updateMatrixWorld()}
 try{R.setRenderTarget(G.rt);if(!G.rt.isXRRenderTarget){G.rt.isXRRenderTarget=true;G.rt.texture.colorSpace=R.outputColorSpace}R.render(world,c)}finally{ // mêmes programmes que pour l'écran : render.js
  R.setRenderTarget(null);for(const [o,v] of vus)o.visible=v;for(const [u,v] of eaux)u.value=v;for(const [q,v] of mats8)q.copy(v);[lens.dusk,lens.night,lens.indoor]=L;[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value]=A;world.background=fond;daylight()}
 const U=G.mat.uniforms;U.uVue.value=G.rt.texture;U.uFond.value=G.rt.depthTexture;U.uGain.value=mix(1.22,1,max(m,k*.6));r.porte.vue.material=G.mat
 Object.assign(G,{lieu:s.cle,heure:[k,m],prises:G.prises+1,ms:performance.now()-de})
}
// Le temps a passé depuis l'entrée, ou la salle a changé : on reprend la vue au moment où le battant va s'ouvrir.
const perimee8=r=>{const G=rue8,s=perron8(r);if(R.software||!s||!r.porte?.vue)return false;if(G.lieu!==s.cle||r.porte.vue.material!==G.mat)return true;const [k,m]=heure8();return abs(k-G.heure[0])+abs(m-G.heure[1])>.09}
listeners.push((nom,e)=>{if(nom==='town'&&!e.open)rue8.rt?.dispose()}) // au combat, la mémoire de cette image est rendue ; elle se reprend à la prochaine entrée
// Le regard passe le plan de la porte, puis s'éloigne. Sur l'image, son point à la distance d se trouve en A + B/d : on avance par petits pas, serrés au loin,
// jusqu'à passer derrière ce que l'image montre, et l'on affine. Trop loin derrière, c'est qu'on contourne un objet : on continue jusqu'à en ressortir.
function toile8(){
 const G=rue8,f=v=>v.toFixed(4),D0=G.pres,n=D0-.01,oeil=new T.Matrix4(),mat=new T.ShaderMaterial({uniforms:{uVue:{value:null},uFond:{value:null},uOeil:{value:V(0,0,0)},uGain:{value:1}},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D uVue;uniform highp sampler2D uFond;uniform vec3 uOeil;uniform float uGain;varying vec3 vP;
float pres8(vec2 v){vec2 o=step(abs(v-.5),vec2(.499));return o.x*o.y*mix(${(1/n).toFixed(6)},${(1/G.loin).toFixed(6)},texture2D(uFond,v).r);} // l'inverse de la distance ; hors de l'image, rien
void main(){
 vec3 E=vec3(-uOeil.x,uOeil.y,uOeil.z-${f(G.plan)}),D=vec3(-vP.x,vP.y,vP.z-${f(G.plan)})-E;D/=max(D.z,1e-3);
 vec2 k=1./vec2(${f(2*G.tx)},${f(G.haut-G.bas)}),A=(D.xy-vec2(${f(-G.tx)},${f(G.bas)}))*k,B=(vec2(-vP.x,vP.y-${f(G.oeil)})-${f(D0)}*D.xy)*k;
 float w=${f(1/D0)},w0=w,s,sa=0.,bon=0.,cote=0.;bool devant=true,pris=false;
 for(int i=1;i<=${G.pas};i++){
  w=pow(1.-float(i)/${f(G.pas)},1.6)*${f(1/D0)}+1e-4;s=pres8(A+B*w);
  if(w<s){
   if(devant){float h=w0,b=w;for(int j=0;j<6;j++){float m=.5*(h+b),q=pres8(A+B*m);if(m<q){b=m;s=q;}else h=m;}w=b;}
   if(devant||s>sa*.92){if(1./w-1./s<.16+.04/w){pris=true;break;}if(devant)sa=s;}
   else{ // on ressort de derrière l'objet, déjà plus loin que le fond : on prend le fond au ras de son bord
    float h=w0,b=w;for(int j=0;j<6;j++){float m=.5*(h+b),q=pres8(A+B*m);if(q<sa*.92){b=m;s=q;}else h=m;}
    if(bon==0.)bon=b;if(1./b-1./s<.9+.1/b){w=b;cote=1.;pris=true;break;}sa=s;
   }
   devant=false;
  }else devant=true;
  w0=w;
 }
 if(!pris&&bon>0.){w=bon;cote=1.;} // rien n'a été pris là : le fond voisin en tient lieu
 vec2 v=clamp(A+B*w-cote*normalize(B+1e-6)*vec2(${(3/G.W).toFixed(6)},${(3/G.H).toFixed(6)}),.003,.997), // trois points plus loin que le bord : aucune frange de l'objet
  p=vec2(${(.7/G.W).toFixed(6)},${(.7/G.H).toFixed(6)});
 vec3 c=.25*(texture2D(uVue,v+p).rgb+texture2D(uVue,v-p).rgb+texture2D(uVue,v+vec2(p.x,-p.y)).rgb+texture2D(uVue,v-vec2(p.x,-p.y)).rgb);
 gl_FragColor=vec4(c*mix(uGain,.86,smoothstep(.62,1.,min(c.r,min(c.g,c.b)))),1.); // plus clair que la salle, sans brûler les blancs
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});mat.oeil8=(m,c)=>{mat.uniforms.uOeil.value.setFromMatrixPosition(c.matrixWorld).applyMatrix4(oeil.copy(m.matrixWorld).invert());mat.uniformsNeedUpdate=true}
 return mat
}
//@@ sas.js
'use strict'
// Le sas. On arrive dans l'embrasure même du passage que l'on vient de prendre, là où il se déclenche : la porte de la cour rendait parfois à la maison celui qui en
// sortait. Le passage pris reste donc clos derrière soi ; il se rouvre dès qu'on s'en est éloigné de deux pas, ou que l'on revient franchement vers lui.
// Et une porte ne prend que celui qui marche vers elle : longer un mur ne suffit plus.
let sas9=null // {q : le passage pris, r : la pièce où l'on est, leve : le pouce s'est levé depuis, tenu : depuis quand on pousse vers lui}
rooms.cour.sortie=4.2 // le portillon n'est pas au milieu de son mur
// Les ouvertures d'une pièce, chacune dans son repère : X le long du mur, Z vers le dehors, zéro au nu du mur.
const bouches9=r=>r.bouches9??=[...(r.issues||[]).map(q=>({q,w:q.w/2,ici:(x,z)=>dansMur(r,q,x,z),la:(X,Z)=>dansVille(r,q,X,Z)})),
 ...r.porte?[{q:r.porte,w:r.porte.w/2,ici:(x,z)=>[r.x-x,r.z0-z],la:(X,Z)=>({x:r.x-X,z:r.z0-Z})}]:[]].map(b=>{const o=b.la(0,0),p=b.la(0,1);b.cap=atan2(o.x-p.x,o.z-p.z);return b})
function tenirSas9(d){
 const r=roomNow,c=controls();if(sas9&&sas9.r!==r)sas9=null
 // D'une pièce à l'autre, la vue n'a pas sauté : l'élan ne sert qu'à quitter l'embrasure, puis il se fond dans le geste du pouce.
 if(elan8.court&&elan8.cap!==null&&!sas9&&!passe&&c.strength>.12){const e=angleDiff(c.dir,elan8.cap);elan8.cap=abs(e)<3.2*d?null:elan8.cap+Math.sign(e)*3.2*d}
 if(!r||passe||veiled||pastime)return
 const vers=manche8().dir-gateAngle,avant=toTown(a.prevX,a.prevZ)
 for(const b of bouches9(r)){
  if(b.q.clef&&!ouvert9(b.q))continue
  const [X,Z]=b.ici(here.x,here.z)
  if(sas9?.q===b.q){
   if(c.strength<.12)sas9.leve=true
   const o=b.la(0,.6);sas9.tenu=ordre8()&&cos(angleDiff(c.dir-gateAngle,atan2(here.x-o.x,here.z-o.z)))>.85?sas9.tenu+d:0
   if(Z<-1.75||abs(X)>b.w+1.1||sas9.tenu>(sas9.leve?.2:2.4))sas9=null}
  const clos=sas9?.q===b.q,seuil=clos?-.1:-.3;if(abs(X)>=b.w||Z<=seuil||!clos&&cos(angleDiff(vers,b.cap))>(sas9?.9:.42))continue // à peine arrivé, le passage voisin n'attire pas
  const Z0=b.ici(avant.x,avant.z)[1],z=max(Z0,seuil);if(Z>z){const p=b.la(X,z),w=toWorld(p.x,p.z);a.x=w.x;a.z=w.z;here=p}
 }
}
{const passer=franchir9,poser=entrer9,venir=arrive,avant=pousse
 franchir9=(r,q)=>{if(sas9?.q!==q)passer(r,q)}
 entrer9=(v,j,r)=>{poser(v,j,r);sas9={q:j,r:v,leve:false,tenu:0};garderElan8(a.h,true)}
 arrive=r=>{const p=venir(r);if(r.porte)sas9={q:r.porte,r,leve:false,tenu:0};return p}
 pousse=d=>{tenirSas9(d);avant(d)}}
// Celui que l'on attend chez lui n'apparaît pas dans la porte pendant qu'on la passe : il entre quand le pas est libre.
{const attendre=attente7;attente7=d=>{const r=chez7.salle,q=r?.arrive;if(q&&q.t<=d&&hypot(here.x-r.x,here.z-r.z0)<2.6)q.t=d+.4;attendre(d)}}
//@@ biens.js
'use strict'
// Les biens. Des bâtiments de la ville que l'on visite, que l'on achète en pièces du jeu, et que l'on aménage comme sa maison : mêmes meubles, mêmes murs, même établi.
// Ici, la mécanique : fiche de chaque bien, écriteau, acte et sceau, bannière, plaque, livre, loyers, sauvegarde. Les formes sont dans batisses.js et dans un fichier par bien.
//   biens.ajouter(id,fiche) : inscrire un bien. Tout le reste se lit dans sa fiche : rue (porte, écriteau, bannière), pièces, passages, meubles laissés par l'ancien propriétaire.
// Un seul bien existe à la fois : ses pièces se bâtissent sous le voile quand on y entre, et tout est rendu quand on en sort, comme chez les habitants (logements.js).
// Ce que l'on possède : `heaumes.biens` (à qui, depuis quand, quel usage). Les meubles posés restent dans `nid.salles`, les décors dans `etages.decor`, avec ceux de la maison : le stock est commun.
const biens={liste:{},ici:null,premier:null,a:{},caisse:0,jour:0,vues:null,entrees:0,ms:0}
const jour11=()=>{const d=new Date();return floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)} // un numéro par journée, à l'heure d'ici
const usages11={chez:{nom:'Chez toi',dit:'Personne d’autre que toi. Tu y poses ce que tu veux.'},loue:{nom:'Loué',dit:'Un locataire l’habite et règle son loyer chaque jour.'},expo:{nom:'Exposition',dit:'Tes plus belles armures y sont montrées, et l’on paie pour les voir.'}}
{
 const B=biens,liste=(v,ok)=>Array.isArray(v)?v.filter(ok):[],objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},propre=f=>({le:floor(+f.le||0),usage:Object.hasOwn(usages11,f.usage)?f.usage:'chez'})
 // Relue avec méfiance. Un bien que cette version ne connaît pas garde sa ligne telle quelle : rien ne se perd si l'on rouvre une version plus ancienne.
 const lire=v=>{v=objet(v);B.premier=typeof v.premier==='string'?v.premier:null;B.caisse=clamp(floor(+v.caisse||0),0,99999);B.jour=floor(+v.jour||0);B.a={};B.inconnus={};for(const [k,f] of Object.entries(objet(v.a)))if(f&&typeof f==='object')if(Object.hasOwn(B.liste,k))B.a[k]=propre(f);else B.inconnus[k]=f}
 lire(keep.get('biens',null));B.valeur=()=>({a:{...B.inconnus,...B.a},premier:B.premier,caisse:B.caisse,jour:B.jour});B.sauver=()=>keep.set('biens',B.valeur())
 B.aToi=id=>Object.hasOwn(B.a,id)
 B.miens=()=>Object.keys(B.liste).filter(B.aToi)
 // Les meubles et les décors des biens sont rangés avec ceux de la maison, sous des noms que demeure.js et etages.js ne connaissent pas encore au chargement : on les relit ici.
 const poses=keep.get('nid',null)?.salles||{},decors=keep.get('etages',null)?.decor||{}
 const relire=k=>liste(poses[k],o=>nidGoods[o?.k]&&[o.x,o.z,o.h].every(v=>Number.isFinite(v)&&abs(v)<40)).slice(0,120),decorDe=k=>{const d={};for(const g in decors9){const v=decors[k]?.[g];if(typeof v==='string'&&Object.hasOwn(decors9[g],v))d[g]=v}return d}
 // ---- Inscrire un bien ------------------------------------------------------------------------------------
 // porte : {x,z,ry,y,c,arc} au milieu du seuil, au nu du mur ; ry : la façade regarde vers -z dans ce repère, comme partout.
 B.ajouter=(id,o)=>{
  const rang=Object.keys(B.liste).length,b=B.liste[id]={id,rang,ang:0,tient:0,monte:0,...o},v=B.inconnus[id]
  if(v){delete B.inconnus[id];B.a[id]=propre(v);b.monte=1}
  const P=b.F=seuil11(o.porte);b.at=P.at
  let j=0;for(const [k,q] of Object.entries(o.pieces))piece11(b,k,q,j++);b.salle=o.salle||Object.keys(o.pieces)[0];for(const p of o.passages||[])passage11(...p)
  // La porte de rue : un seul bouton, qui dit s'il s'agit d'une visite ou d'un retour chez soi.
  const p=P.at(0,P.bord8-.6);b.entree={id:'bien-'+id,bien:id,get name(){return B.aToi(id)?o.nom:'Visiter · '+o.nom},x:p.x,z:p.z,facing:P.ry,reach:1.35,open:()=>B.entrer(id)};doors.push(b.entree)
  const l=seuils8.larg+.16*P.degres,m=P.at(0,(P.bord8+.02)/2);if(o.marche!==false)meuble(m.x,m.z,l,-P.bord8,P.ry)
  const q=quarter;quarter=o.q;o.obstacles?.(b);for(const [fn,cache,sauf] of [[o.facade,o.cache,o.sauf],[o.terrasse,o.cacheTerrasse||o.cache]])if(fn){chantier(M=>fn(M,b),o.options||{});works.push(()=>{const m=town.children.at(-1);if(cache)m.userData.cache11=cache;if(sauf)m.userData.sauf11=sauf})} // cache : la pièce ouverte d'où cette forme ne doit pas se voir, puisqu'on y est
  works.push(()=>{const h=P.at(-P.w/2,P.zv),g=b.pivot=group(town,h.x,P.y+P.haut,h.z);g.rotation.y=P.ry;const M=new Menuisier();if(o.vantail)o.vantail(M,P);else battant(M,P.w,P.h,P.arc,P.c);M.build(g,{cast:false});affiche11(b)});quarter=q
  return b
 }
 // ---- Une pièce ---------------------------------------------------------------------------------------------
 // Même fiche que les pièces de la maison (etages.js) : cotes, garnir, rai, lights… Elle a sa place à elle, loin de la ville ; rien n'y est encore bâti.
 function piece11(b,k,q,j){
  if(!nidLieux.includes(k))nidLieux.push(k) // lireNid et lireEtages relisent toutes les pièces de cette liste : les meubles d'un bien passent d'une partie à l'autre comme ceux de la maison
  const x=-380-80*b.rang,z=60+60*j,r=rooms[k]={k,bien:b.id,walls:[],issues:[],fixes:[],libres:[],name:q.titre,h:3.2,zoom:7,x,z,...q};Object.assign(r,{x0:x-r.w/2,x1:x+r.w/2,z0:z-r.d/2,z1:z+r.d/2})
  r.origine={plafond:'solives',rideau:'aucun',porte:'assortie',...q.origine};etages.decor[k]=B.aToi(b.id)?decorDe(k):{};r.decor={...r.origine,...etages.decor[k]}
  if(B.aToi(b.id))(nid.salles??={})[k]=relire(k)
  permis9[k]=q.murs||['nord','est','ouest','sud'].filter(c=>q.cotes[c]&&!q.cotes[c].libre);fixes29[k]=q.prises||{};if(q.plat){drapes10.avecPlafond.push(k);formePlafond9[k]=r=>[{P:[[-r.w/2,r.h-.01,-r.d/2],[r.w/2,r.h-.01,-r.d/2],[r.w/2,r.h-.01,r.d/2],[-r.w/2,r.h-.01,r.d/2]],plan:[0,-1,0,-(r.h-.10)]}]}
  if(Object.values(q.cotes).some(c=>c.fenetres?.length)&&!q.sansRideaux)drapes10.avecRideaux.push(k)
  const pare=q.surDecor;r.surDecor=function(g){pare?.call(this,g);parer9(this,g)};r.enter=()=>{nidR=r;nidFetch();nidBuild();for(const g of r.hauts||[])if(!g.userData.plafond)g.userData.charpente?.();parer9(r);q.venir?.(r)}
  if(q.vue){const [X,Z,h,cap,voit]=q.vue;alentour9.lieux[k]={x:X,z:Z,h,cap,vif:voit};for(const c in q.vues||{})alentour9.lieux[k+'/'+c]={x:X,z:Z,h,cap,vif:q.vues[c]}} // vues : les quartiers que montre ce mur-là
  r.zones11=[...(q.sols9?.(r)||[{x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55}]).map(z=>({k,m:9,room:true,name:r.name,...z})),...r.cotes.sud&&k===(b.salle??k)&&r.porte?[{k,room:true,seuil:true,x0:x-.2,x1:x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name}]:[]]
  return r
 }
 // Les deux bouts d'un passage. Il est à celui qui a la maison : aucune clef, aucune pancarte.
 function passage11(a9,cote,u,w,h,genre,b9,cote2,u2,w2,h2,o={}){
  const retour={monte:'descend',descend:'monte',porte:'porte'}[genre],{retour:_,...tous}=o,A={vers:b9,cote,u,w,h,genre,...tous},C={vers:a9,cote:cote2,u:u2,w:w2,h:h2,genre:retour,...(o.retour||tous)}
  for(const [k,q] of [[a9,A],[b9,C]]){const r=rooms[k],L=q.genre==='porte'?1.9:3.0,p=dansVille(r,q,0,(L-1.05)/2),ry=cotes9[q.cote][2];r.issues.push(q);q.long=L;r.zones11.push({k,room:true,issue:true,m:9,x:p.x,z:p.z,w:q.w/2-.40,d:(L+1.05)/2,c:cos(ry),s:sin(ry),name:r.name})}
 }
 // ---- Bâtir et rendre -----------------------------------------------------------------------------------------
 // Une pièce se bâtit avec les outils de la maison ; on note ce qu'elle ajoute à la ville, pour tout reprendre ensuite.
 {const batir=batir9;batir9=r=>{if(!r?.bien)return batir(r);if(r.bati)return
  const L=[lamps,chimneys,fires,pools,bancs].map(a=>[a,a.length]),n=solids.length,w=works.length,q=quarter;quarter=r.k;r.hauts=[];try{r.avant11?.(r);batir(r);for(const f of works.splice(w))f()}finally{quarter=q;for(const [a,k] of L)a.length=k}
  r.solides11=solids.slice(n);for(const o of town.children)if(o.userData.q===r.k)o.visible=roomNow===r;seen=''}}
 B.ouvrir=id=>{ // sous le voile : la première pièce tout de suite, les autres dès que l'on est entré
  const b=B.liste[id];if(B.ici&&B.ici!==id)B.fermer();if(B.ici===id)return;const de=typeof performance==='object'?performance.now():0;B.ici=id;b.zones11=[];b.portes11=[]
  for(const k in b.pieces){const r=rooms[k];b.zones11.push(...r.zones11);if(!B.aToi(id)){etages.decor[k]={};r.decor={...r.origine};(nid.salles??={})[k]=(b.meubles?.[k]||[]).map(o=>({...o}))}}
  zones.push(...b.zones11);batir9(rooms[b.salle]);boutons11(b);B.entrees++;B.ms=(typeof performance==='object'?performance.now():0)-de
 }
 // Dans chaque pièce, l'établi de Pernelle quand on est chez soi ; sinon l'acte de vente, posé là où l'on regarde.
 function boutons11(b){
  for(const d of b.portes11){const i=doors.indexOf(d);if(i>=0)doors.splice(i,1);if(nearDoor===d)nearDoor=null}b.portes11=[];const mien=B.aToi(b.id)
  for(const k in b.pieces){const r=rooms[k],[mx,mz]=r.milieu||[0,-.4],d=mien?{id:'amenager-'+k,name:'Aménager',open(){ouvrirAtelier9()}}:{id:'acte-'+b.id,name:'Acheter · '+b.prix+' pièces',open(){B.proposer(b.id)}};b.portes11.push({x:r.x+mx,z:r.z+mz,facing:0,inside:true,sol:0,...d})
   for(const q of r.regards||[])b.portes11.push({id:'regard',name:q[0],x:r.x+q[1],z:r.z+q[2],reach:1.0,facing:0,inside:true,open:()=>speak(q[0],typeof q[3]==='function'?q[3](b):q[3],[['D’accord',hush]])})}
  const r=rooms[b.salle];b.portes11.push({id:'sortir',name:'Sortir',x:r.x,z:r.z0+.6,reach:.95,facing:0,inside:true,sol:0,open:()=>sort()});doors.push(...b.portes11)
 }
 B.boutons=boutons11
 // ---- D'une partie à l'autre ---------------------------------------------------------------------------------------
 // La partie libre et l'histoire ont chacune leurs biens (parties.js). On sort d'abord de celui où l'on se trouve ; ce qui n'est pas à toi redevient à vendre, ce qui l'est retrouve ses meubles, son décor et ses couleurs.
 const remettre=()=>{for(const id in B.liste){const b=B.liste[id],mien=B.aToi(id);if(B.ici===id)continue;b.monte=mien?1:0;for(const k in b.pieces){const r=rooms[k];if(mien){(nid.salles??={})[k]??=[];etages.decor[k]??={}}else{if(nid.salles)delete nid.salles[k];etages.decor[k]={}}r.decor={...r.origine,...etages.decor[k]}}if(b.pivot)affiche11(b)}}
 B.relire=v=>{if(roomNow?.bien)leaveRoom(true);if(B.ici)B.fermer();lire(v);remettre()}
 partie.volet('biens',B.relire,B.valeur)
 B.fermer=()=>{ // tout rendre : chaque forme à la carte graphique, chaque obstacle à sa liste
  const b=B.liste[B.ici];if(!b)return;B.ici=null;if(nidR?.bien){for(const g of nidMeshes){town.remove(g);g.traverse(m=>m.geometry?.dispose())}for(const s of nidSolid){const i=solids.indexOf(s);if(i>=0)solids.splice(i,1)}nidMeshes=[];nidSolid=[];nidR=home}
  for(const k in b.pieces){const r=rooms[k];if(r.bati){for(const o of [...town.children])if(o.userData.q===k){town.remove(o);o.traverse(m=>{m.geometry?.dispose?.();if(m.material?.uniforms?.uGraine)m.material.dispose()})}for(const s of r.solides11||[]){const i=solids.indexOf(s);if(i>=0)solids.splice(i,1)}}
   Object.assign(r,{bati:false,walls:[],hung:null,murs:{},hauts:[],plafonds9:[],rideaux9:[],pare9:null,fen:null,rayon:null,porte:b.pieces[k].porte,jours9:null,bouches9:null,solides11:[],flames:null,vifs11:null});for(const q of r.issues)q.pas=null;if(!B.aToi(b.id)&&nid.salles)delete nid.salles[k]}
  for(const [L,X] of [[zones,b.zones11],[doors,b.portes11]])for(const o of X){const i=L.indexOf(o);if(i>=0)L.splice(i,1)}b.zones11=[];b.portes11=[];rangs.n=-1;dehorsN=-1;seen=''
 }
 // ---- Entrer et sortir ------------------------------------------------------------------------------------------
 B.entrer=(id,vite)=>{
  const b=B.liste[id];if(!b||vraiJeu&&!vite&&(passe||veiled)||roomNow)return false;hush();closeSheet();if(a.ride)dismount(a);b.tient=1.6;goal=null
  const va=()=>veil(()=>{if(roomNow||!roam.active)return;B.ouvrir(id);const v=veil;veil=f=>f();try{enterRoom(b.salle)}finally{veil=v}})
  if(vraiJeu&&!vite){const p=b.at(0,b.F.bord8-.42);mene([[p.x,p.z]],b.F.ry+PI,va,2.6)}else va();return true
 }
 {const rendre=ressort;ressort=r=>{if(!r.bien)return rendre(r);const b=B.liste[r.bien],F=b.F,pas=F.bord8-.44,q=pied8((v,u=0)=>F.at(u,v),pas-1.5,pas),p=vraiJeu?F.at(0,pas):q,s=F.at(0,0);passe=null;muette=t+1.1;laisser8('bien-'+b.id,s.x,s.z);garderElan8(gateAngle+F.ry);b.tient=1.2;if(vraiJeu)mene([[q.x,q.z]],F.ry,null);return {x:p.x,z:p.z,h:F.ry,vue:F.ry+vueLibre(q.x,q.z,F.ry)}}}
 {const de=perron8;perron8=r=>{if(!r?.bien)return de(r);const b=B.liste[r.bien],F=b.F;return {cle:'bien-'+b.id,at:(u,z)=>F.at(u,z),y:F.y+F.haut,bord:.5}}}
 // Un lustre pend à ce que la pièce a au-dessus d'elle : poutre, voûte ou entrait.
 {const de=crochet9;crochet9=(r,x,z)=>r?.bien?r.crochet?r.crochet(x,z):r.plafond?r.h-.17:null:de(r,x,z)}
 // Les portes de rue s'ouvrent à l'approche ; pousser vers le battant suffit pour entrer. On ne garde rien d'un bien que l'on a quitté.
 {const avant=pousse;let vers=0,qui=null;pousse=d=>{
  avant(d);if(B.ici&&roomNow?.bien!==B.ici&&!veiled)B.fermer()
  const m=roomNow?null:manche8();let pres=null
  for(const id in B.liste){const b=B.liste[id],F=b.F,dx=here.x-F.X,dz=here.z-F.Z;if(!b.pivot)continue;b.tient=max(0,b.tient-d);if(!roomNow&&abs(dx)<4&&abs(dz)<4){const u=dx*cos(F.ry)-dz*sin(F.ry),v=dx*sin(F.ry)+dz*cos(F.ry);if(abs(u)<1.3&&v>F.bord8-1.5&&v<.4)b.tient=max(b.tient,.3)
    if(abs(u)<.66&&v>F.bord8-.62&&v<.4&&m.strength>.3&&cos(angleDiff(m.dir-gateAngle,F.ry+PI))>.86)pres=id}
   const but=b.tient>0?1.62:0;if(but&&b.ang<.05&&!b.bruit){b.bruit=true;if(hypot(dx,dz)<13)foley(320,150,.26,.05)}if(!but&&b.ang<.04)b.bruit=false;if(but||b.ang>.001){b.ang+=(but-b.ang)*(1-Math.exp(-d*(but?6.5:3.6)));if(b.ang<.002)b.ang=0;b.pivot.rotation.y=F.ry-b.ang}}
  if(pres&&pres===qui&&!passe&&!veiled&&!sheet&&!speech&&!pastime&&t>muette&&quitte8?.id!=='bien-'+pres){vers+=d;if(vers>.32){vers=0;B.entrer(pres)}}else vers=0;qui=pres
  if(roomNow?.bien)rooms[roomNow.k].vivre?.(roomNow,d)}}
 // Les autres pièces du bien se bâtissent une à une dès que le voile est levé : passer d'une salle à l'autre ne fait pas attendre.
 let suite=0;listeners.push((nom,e)=>{
  if(nom==='room')suite=rooms[e.k]?.bien?t+.9:0
  else if(nom==='tick'||nom==='draw'){if(suite&&t>suite&&B.ici&&roomNow?.bien===B.ici&&!veiled&&!passe&&!etages.route){const b=B.liste[B.ici],k=Object.keys(b.pieces).find(k=>!rooms[k].bati);if(k){batir9(rooms[k]);suite=t+.5}else suite=0}
   if(nom==='draw')onduler11()}
  else if((nom==='round'||nom==='town'&&!e.open)&&B.ici&&!roomNow)B.fermer()
  else if(nom==='town'&&e.open)percevoir11()
  else if(nom==='partie')remettre()
  if(nom==='look'||nom==='town')for(const id in B.liste)if(B.aToi(id)&&B.liste[id].livree!==cleLivree11())affiche11(B.liste[id])})
 // ---- Acheter -----------------------------------------------------------------------------------------------------
 // L'achat ne se fait qu'une fois : le bien s'inscrit avant que les pièces ne partent.
 const donner=id=>{const b=B.liste[id];B.a[id]={le:jour11(),usage:'chez'};if(!B.jour)B.jour=jour11();for(const k in b.pieces){const r=rooms[k];etages.decor[k]={};(nid.salles??={})[k]??=(b.meubles?.[k]||[]).map(o=>({...o}));r.decor={...r.origine}}}
 B.acheter=id=>{
  const b=B.liste[id];if(!b||B.aToi(id)||purse.coins<b.prix)return false
  donner(id);purse.coins-=b.prix;savePurse();B.sauver();nidSave();sauver9();hudKey='';if(B.ici===id)boutons11(b);signal('bien',{id,k:'achat'});return true
 }
 // « Tout débloquer » (essai.js) donne aussi les clefs de tous les biens ; la manette (manette.js) sait lire l'acte.
 B.tout=()=>{for(const id in B.liste)if(!B.aToi(id)){donner(id);B.liste[id].monte=1;if(B.liste[id].pivot)affiche11(B.liste[id])}B.sauver();nidSave();sauver9();if(B.ici)boutons11(B.liste[B.ici]);return B.miens().length}
 depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(B.tout);if(typeof manette==='object')manette.plans.unshift(()=>document.querySelector('#acte11'))})
 // Chaque jour qui passe, venu ou pas venu, les locataires et les visiteurs laissent leurs pièces dans la cassette. Rien n'est jamais perdu à s'absenter.
 const vaut11=B.vaut=id=>{const b=B.liste[id],u=B.a[id]?.usage;return u==='loue'?max(4,Math.round(b.prix*.012)):u==='expo'?6+2*(purse.owned.armure.length+purse.owned.heaume.length):0}
 function percevoir11(){
  const j=jour11();if(!B.jour||B.jour>j){B.jour=j;return}const n=min(60,j-B.jour);if(!n)return;const v=B.miens().reduce((s,id)=>s+vaut11(id),0)*n;B.jour=j;B.caisse+=v;B.sauver();if(v&&vraiJeu)setTimeout(()=>{if(roam.active&&!roomNow)say(v+' pièces de loyer dans ton Livre des biens',4.2)},5200)
 }
 B.percevoir=percevoir11
 B.vider=()=>{const n=B.caisse;if(!n)return 0;B.caisse=0;B.sauver();purse.coins+=n;savePurse();coinSound();hudKey='';return n}
 B.usage=(id,u)=>{if(!B.aToi(id)||!Object.hasOwn(usages11,u))return false;B.a[id].usage=u;if(!B.jour)B.jour=jour11();B.sauver();affiche11(B.liste[id]);signal('bien',{id,k:'usage',u});return true}
 B.choisir=id=>{B.premier=id&&B.aToi(id)?id:null;B.sauver();return true}
 // « Ta maison », au menu, mène là où l'on a choisi de rentrer. Rend faux : la maison de toujours.
 B.rentrer=(partir,poser)=>{const id=B.premier,b=B.liste[id];if(!b||!B.aToi(id))return false;partir(()=>{const p=b.at(0,b.F.bord8-.9);poser(p.x,p.z,b.F.ry+PI);const v=veil;veil=f=>f();try{B.entrer(id,true)}finally{veil=v}});return true}
 // S'y rendre d'un trait, depuis le Livre.
 B.aller=id=>{const b=B.liste[id];if(!b||!roam.active)return;closeSheet();veil(()=>{if(roomNow)leaveRoom(true);const p=b.at(0,b.F.bord8-.9),w=toWorld(p.x,p.z);dismount(a,true);a.x=w.x;a.z=w.z;a.h=gateAngle+b.F.ry+PI;here={x:p.x,z:p.z};a.floor=ground(p.x,p.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;pitch=.12;setOutside(true);seen='';passe=null;const v=veil;veil=f=>f();try{B.entrer(id,true)}finally{veil=v}})}
}
// ---- La porte d'un bien ------------------------------------------------------------------------------------------------
// La même fiche que celle d'un foyer (seuils.js) : cadre, marche, paillasson et vestibule se bâtissent avec les mêmes outils.
function seuil11(P){
 const F={u:0,X:P.x,Z:P.z,ry:P.ry,y:P.y||0,c:P.c,arc:P.arc!==false,ou:['bien'],haut:P.haut??.16,z0:P.z0??.2,z1:P.z1??1.6,av:P.av??-.5};F.at=(u,z)=>({x:F.X+u*cos(F.ry)+z*sin(F.ry),z:F.Z-u*sin(F.ry)+z*cos(F.ry)})
 F.zv=F.z0+.04;F.haute=F.arc?seuils8.h-seuils8.R:seuils8.h;F.w=seuils8.vantail;F.h=F.haute-F.haut+(F.arc?F.w/2+.02:.02);F.sol8=(u,z)=>{const p=F.at(u,z);return ground(p.x,p.z)-F.y};F.pave8=F.sol8
 F.degres=max(0,Math.round((F.haut-F.pave8(0,F.av-.9))/.165)-1);F.bord8=F.av-.28*F.degres;return F
}
// Percer la façade que l'on vient de bâtir, et poser la porte. i0, f0 : où commencent ses faces et son lierre. Repère : le seuil, au nu du mur.
function percer11(M,F,i0,f0=0,{vestibule=true}={}){
 const n=M.n;cadre8(M,F);const K=[n,M.n];creuser8(M,i0,vide8(F,-.7,F.z0+.02),K);creuser8(M,i0,boite8(seuils8.W+.02,F.haut-.03,2.4,F.z0,F.z1+.02),K);effeuiller8(M,f0,seuils8.R+.2,seuils8.h+.1);marche8(M,F);paillasson8(M,F);if(vestibule)vestibule8(M,F)
}
// ---- L'écriteau, la plaque et la bannière ----------------------------------------------------------------------------------
// Une seule image pour tous : huit cases. Tant que le bien est à vendre, sa case porte l'écriteau peint ; ensuite, la plaque de laiton à ton nom.
const affiches11={W:448,H:264,c:null,t:null,m:null}
const cleLivree11=()=>{const o=livery();return [o.main,o.two,o.hem,book.worn,purse.name].join()}
function peindre11(b){
 if(R.software||typeof document.createElement!=='function')return null;const A=affiches11,{W,H}=A,X=(b.rang%2)*W,Y=floor(b.rang/2)*H
 if(!A.c){A.c=document.createElement('canvas');A.c.width=W*2;A.c.height=H*5;A.t=new T.CanvasTexture(A.c);A.t.colorSpace=T.SRGBColorSpace;A.t.anisotropy=4;A.m=new T.MeshLambertMaterial({map:A.t});document.fonts?.ready?.then?.(()=>{for(const k in biens.liste)if(biens.liste[k].ecrit)peindre11(biens.liste[k])})}
 const g=A.c.getContext('2d');if(!g)return null;const mien=biens.aToi(b.id),r=dice(b.rang*31+7);b.ecrit=true;g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();g.translate(X,Y);g.textAlign='center';g.textBaseline='middle'
 const titre=(s,y,h,max,c)=>{let k=h;do{g.font=k+'px Rocker,Georgia,serif';k-=2}while(g.measureText(s).width>max&&k>18);g.fillStyle=c;g.fillText(s,W/2,y)},deux=s=>{if(s.length<15)return [s];const L=s.split(' ');let best=[s],d=1e9;for(let i=1;i<L.length;i++){const p=[L.slice(0,i).join(' '),L.slice(i).join(' ')],q=abs(p[0].length-p[1].length);if(q<d){d=q;best=p}}return best}
 if(mien){ // laiton poli : un dégradé, des traits de burin, le nom gravé
  const q=g.createLinearGradient(0,0,W,H);for(const [u,c] of [[0,'#e2b653'],[.3,'#fbe6a0'],[.52,'#c8923a'],[.8,'#f0cb72'],[1,'#a8742a']])q.addColorStop(u,c);g.fillStyle=q;g.fillRect(0,0,W,H);g.globalAlpha=.10;for(let i=0;i<70;i++){g.fillStyle=i%2?'#fff':'#5a3410';g.fillRect(0,r(H),W,r(.6,1.8))}g.globalAlpha=1
  g.lineWidth=5;g.strokeStyle='#7a4c16';g.strokeRect(14,14,W-28,H-28);g.lineWidth=2;g.strokeStyle='#fff1bd';g.strokeRect(20,20,W-40,H-40)
  const s='Chez '+knightName(purse.name);g.fillStyle='#4a2a0c';g.font='30px Germania,Georgia,serif';g.fillText(b.nom,W/2,64);titre(s,140,60,W-70,'#fff3c4');titre(s,137,60,W-70,'#3f220a');g.font='26px Almendra,Georgia,serif';g.fillStyle='#4a2a0c';g.fillText(usages11[biens.a[b.id].usage].nom,W/2,212)
 }else{ // planche peinte à la chaux : le nom, le prix, un petit sceau rouge
  g.fillStyle='#f2dfb4';g.fillRect(0,0,W,H);for(let i=0;i<240;i++){g.fillStyle=`rgba(${r()<.5?'120,80,40':'255,248,226'},${r(.02,.09)})`;g.fillRect(r(-40,W),r(H),r(30,180),r(.8,3))}g.lineWidth=9;g.strokeStyle='#8c2f22';g.strokeRect(10,10,W-20,H-20);g.lineWidth=2;g.strokeRect(20,20,W-40,H-40)
  g.fillStyle='#a5281c';g.font='34px Germania,Georgia,serif';g.fillText('À vendre',W/2,50);const L=deux(b.nom);L.forEach((s,i)=>titre(s,L.length>1?98+i*50:122,L.length>1?52:62,W-60,'#3a1c0e'))
  g.font='50px Germania,Georgia,serif';const p=String(b.prix),w=g.measureText(p).width,x0=W/2-(w+58)/2,y=214;g.beginPath();g.arc(x0+22,y-2,21,0,7);g.fillStyle='#e2a01f';g.fill();g.lineWidth=4;g.strokeStyle='#8a5310';g.stroke();g.beginPath();g.arc(x0+22,y-2,13,0,7);g.lineWidth=2.4;g.strokeStyle='#fbe08a';g.stroke();g.fillStyle='#3a1c0e';g.textAlign='left';g.fillText(p,x0+56,y)
  g.fillStyle='#8a1712';g.beginPath();for(let i=0;i<=22;i++){const v=i*tau/22,q=30+3.4*sin(i*2.3);g.lineTo(W-62+q*sin(v),H-60+q*cos(v))}g.fill();g.fillStyle='#b9281f';g.beginPath();g.arc(W-62,H-60,22,0,7);g.fill();g.lineWidth=2;g.strokeStyle='#6d0f0c';g.beginPath();g.arc(W-62,H-60,18,0,7);g.stroke();g.font='26px Rocker,Georgia,serif';g.textAlign='center';g.fillStyle='#6d0f0c';g.fillText('H',W-62,H-59)
 }
 g.restore();A.t.needsUpdate=true;return A.m
}
// Un rectangle qui montre la case d'un bien. Il regarde vers -z.
function carton11(b,w,h){const G=new T.PlaneGeometry(w,h).rotateY(PI),U=G.attributes.uv,x=(b.rang%2)/2,y=1-(floor(b.rang/2)+1)/5;for(let i=0;i<4;i++)U.setXY(i,x+U.getX(i)/2,y+U.getY(i)/5);return new T.Mesh(G,affiches11.m)}
// Ce qui dit, de la rue, à qui est la maison. Refait quand on l'achète, quand on change de couleurs ou de nom.
function affiche11(b){
 for(const g of b.signes||[]){town.remove(g);g.traverse(o=>o.geometry?.dispose())}b.signes=[];b.toile11=b.balance11=null;b.livree=cleLivree11();seen='';const mien=biens.aToi(b.id),mat=peindre11(b),F=b.F,pose=(x,y,z,ry)=>{const g=group(town,x,y,z);g.rotation.y=ry;Object.assign(g.userData,{q:b.q,part:b.pivot?.userData.part});b.signes.push(g);return g}
 if(!mien){ // une planche peinte, pendue à deux chaînons : elle bouge au vent. Sur une potence plantée près de la porte, ou contre la façade ({u,y,z})
  const E=b.ecriteau||[-1.5,-.8],M=new Mason();let g,k
  if(Array.isArray(E)){const [u,v,cap=0]=E,p=F.at(u,v);g=pose(p.x,ground(p.x,p.z),p.z,F.ry+cap);M.box(0,1.06,.02,.12,2.2,.12,oak,3,{fade:.6});M.box(0,.05,.02,.34,.12,.34,limestone,2,{fade:.7});M.box(.42,2.02,.02,1.0,.09,.09,oak,3);M.box(.24,1.80,.02,.07,.52,.07,oak,3,{rz:-.80});M.lathe(0,2.15,.02,[[.09,0],[.10,.05],[.05,.12],[.07,.17],[0,.24]],brass,0,9);M.ball(.95,2.02,.02,.055,.055,.055,brass,0,8);k=group(g,.50,1.97,.02);if(!b.gene11){b.gene11=true;post(p.x,p.z,.12)}}
  else{const p=F.at(E.u,E.z??-.1);g=pose(p.x,F.y+E.y,p.z,F.ry);for(const s of [-1,1]){M.box(s*.34,.02,.06,.045,.045,.16,iron,0,{skip:'b'});M.ball(s*.34,.02,-.02,.032,.032,.032,iron,0,6)}k=group(g,0,0,-.03)}
  M.build(g);b.balance11=k;const N=new Mason();for(const s of [-1,1])N.cyl(s*.34,-.09,0,.010,.010,.18,iron,0,4);N.box(0,-.46,0,.98,.60,.05,0xb98352,11);for(const s of [-1,1]){N.box(0,-.46+s*.305,0,1.06,.055,.085,oak,3);N.box(s*.505,-.46,0,.055,.66,.085,oak,3)}N.build(k);if(mat)for(const s of [1,-1]){const c=carton11(b,.96,.56);if(s<0)c.rotation.y=PI;c.position.set(0,-.46,-s*.030);k.add(c);if(!Array.isArray(E))break}
 }else{
  // La plaque de laiton, à hauteur d'œil, près du cadre.
  const [u,y,z=-.03]=b.plaque||[-1.12,1.62],p=F.at(u,z),g=pose(p.x,F.y+y,p.z,F.ry),M=new Mason();M.box(0,0,.012,.60,.37,.03,0xb98352,3);for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.265,q*.150,-.012,.016,.016,.010,brass,0,6);M.build(g,{cast:false});if(mat){const c=carton11(b,.56,.33);c.position.z=-.008;g.add(c)}
  // Les bannières à ses couleurs : une hampe scellée dans la façade, une toile qui monte et se déroule. [x, haut, z, sens, largeur, hauteur]
  const L=b.banniere?Array.isArray(b.banniere[0])?b.banniere:[b.banniere]:[],o=livery();for(const [x,y,z,ry,w=.95,h=2.2] of L){const g=pose(x,y,z,ry),k=group(g),N=new Mason(),S=new Mason();(b.toile11??=[]).push([k,h]);craft.banner(N,0,0,w,h,o.main,m=>{for(const v of [.36,-.40])m.box(0,h*v,-.014,w*.98,.055,.010,o.hem,9,{skip:'b'});emblem(m,0,-.02,-.018,w*.78,o)},.05);N.build(k);for(const s of [-1,1])S.box(s*w*.36,.05,.10,.045,.045,.24,iron,0,{skip:'b'});S.build(g,{cast:false})}
  hisser11(b,b.monte)}
}
const hisser11=(b,k)=>{b.monte=k;for(const [g,h] of b.toile11||[]){const e=ease(clamp(k));g.visible=k>.01;g.scale.y=mix(.06,1,e);g.position.y=-(1-e)*h*.9}}
function onduler11(){for(const id in biens.liste){const b=biens.liste[id];if(b.balance11)b.balance11.rotation.x=.055*sin(t*1.7+b.rang)+.02*sin(t*3.9)}}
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
//@@
