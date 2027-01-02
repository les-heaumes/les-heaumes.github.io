// Les Heaumes : 8 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ logements.js
'use strict'
class Menuisier extends Mason{vert(x,y,z,nx,ny,nz,u,v,l,sw,g,k){return super.vert(x,y,z,nx,ny,nz,u,v,l===4?0:l,sw,g,k)}}
const foyers={
 fil:{nom:'Chez Odile et Aldric',gens:['odile','aldric'],q:'ouest',ou:['place',-.52],u:1.078,arc:true,c:0x7a2a8c,f:[-1.127,1.62,1.25,1.06,1]},
 feu:{nom:'Chez Garin, Jehanne et Milo',gens:['garin','jehanne','milo'],q:'est',ou:['place',.5],u:-1.078,arc:false,c:0x3f4452,f:[1.127,1.62,1.25,1.06,1]},
 veille:{nom:'La cellule de S\u0153ur Isaure',gens:['isaure'],q:'mer',ou:['tour',63.3,120],u:0,arc:true,c:0x2a6fb0,tour:true},
 trompe:{nom:'La tour d\u2019Aubin',gens:['aubin'],q:'mer',ou:['tour',70.7,60],u:0,arc:true,c:0xb52a2a,tour:true},
 serre:{nom:'Chez Mahaut et Florimond',gens:['mahaut','florimond'],q:'rue',ou:['rue',3.05,38.9,1],u:1.166,arc:true,c:0xe0608a,f:[-1.219,1.62,1.25,1.06]},
 etoiles:{nom:'Chez Ysée et Tibère',gens:['ysee','tibere'],q:'rue',ou:['rue',3.05,44.1,1],u:-1.078,arc:true,c:0x1d2a5c,f:[1.127,1.62,1.25,1.06]},
 lavoir:{nom:'Chez Nine et Bertrande',gens:['nine','bertrande'],q:'rue',ou:['rue',-3.05,38.7,-1],u:-1.078,arc:true,c:0x5fa8c4,f:[1.127,1.62,1.25,1.06]},
 gradins:{nom:'Chez Anselme, Clarisse et Lison',gens:['anselme','clarisse','lison'],q:'rue',ou:['rue',-3.05,43.9,-1],u:1.144,arc:false,c:0xc9982c,f:[-1.196,1.62,1.25,1.06]},
 plumes:{nom:'Chez Basile',gens:['basile'],q:'mer',ou:['descente',-1],u:-1.1,arc:false,c:0x2f8f6a,f:[1.15,1.62,1.25,1.06]},
 soupe:{nom:'Chez Colas, Thibaud et Martin',gens:['colas','thibaud','martin'],q:'mer',ou:['descente',1],u:-1.1,arc:true,c:0x6d9a48,f:[1.15,1.62,1.25,1.06]},
 epices:{nom:'Chez Safiya',gens:['safiya'],q:'quai',ou:['quai',62,0],u:-.99,arc:true,c:0xe0a03c,f:[1.035,1.62,1.215,1.06]},
 cabane:{nom:'Chez Goulven',gens:['goulven'],q:'quai',ou:['quai',57.3,1],u:1.056,arc:false,c:0x2f7391,f:[-1.104,1.62,1.25,1.06,1]},
 tablee:{nom:'Chez Rozenn et Yann',gens:['rozenn','yann'],q:'quai',ou:['quai',52.4,0],u:1.078,arc:true,c:0xf0c040,f:[-1.127,1.62,1.25,1.06]},
 cabine:{nom:'Chez Maëlle et Dame Brune',gens:['maelle','brune'],q:'quai',ou:['quai',72,0],u:.99,arc:true,c:0x1f2f55,f:[-1.035,1.62,1.215,1.06]},
 copeaux:{nom:'Chez Pernelle et Guilhem',gens:['pernelle','guilhem'],q:'quai',ou:['quai',76.8,1],u:-1.078,arc:true,c:0xe0702f,f:[1.127,1.62,1.25,1.06]},
 craie:{nom:'Chez Hermine et Eudes',gens:['garde1','garde2'],q:'quai',ou:['quai',81.8,0],u:1.1,arc:true,c:0x28506f,f:[-1.15,1.62,1.25,1.06,1]}}
const auComptoir={ondine:'taverne',groslouis:'taverne',aubry:'boulangerie',perrine:'boulangerie',sibylle:'apothicaire'}
const logis14=new Map(),foyerDe=id=>{let k=logis14.get(id);if(k===undefined)logis14.set(id,k=Object.keys(foyers).find(k=>foyers[k].gens.includes(id))||auComptoir[id]||null);return k}
listeners.push(nom=>{if(nom==='ready'||nom==='town')logis14.clear()})
for(const F of Object.values(foyers)){
 const [l,x,z,s]=F.ou;let X,Z,ry,y=0
 if(l==='place'){X=(square.r+.9)*sin(x);Z=square.z+(square.r+.9)*cos(x);ry=x}
 else if(l==='rue'){const m=slant(z);X=x+mid(z);Z=z;ry=s>0?atan2(1,-m):atan2(-1,m)}
 else if(l==='descente'){X=pente8.x;Z=67+x*3.215;ry=x>0?0:PI;y=pente8.y(x)}
 else if(l==='quai'){X=28-z*.03;Z=x;ry=-PI/2;y=quayLevel+z*.012}
 else{ry=z*PI/180;X=17.4-1.47*sin(ry);Z=x-1.47*cos(ry)}
 F.w=1.04;F.h=2.2;F.X=X;F.Z=Z;F.ry=ry;F.y=y;F.at=(u,z)=>({x:X+u*cos(ry)+z*sin(ry),z:Z-u*sin(ry)+z*cos(ry)});F.ang=F.but=F.lueur=0
}
const pasDePorte7={
 fil(M,r,sol){craft.sign(M,-.86,2.77,.8,m=>{for(const f of [-1,1]){m.box(f*.06,.07,0,.04,.32,.03,0xd8e2f0,4,{rz:f*.3});rond5(m,f*.1,-.15,0,.055,.018,0xf0c04a,10)}});for(const [x,c,h] of [[.94,0x7a2a8c,.95],[1.10,0xf6c244,.8],[1.23,0xc52323,.66]])M.cyl(x,sol(x,-.2)+h/2,-.2,.075,.075,h,c,9,9,{rx:-.08});for(let i=0;i<7;i++)M.sheet([[-.62+i*.2,2.36,-.215],[-.42+i*.2,2.36,-.215],[-.52+i*.2,2.16,-.235,.01]],[0x7a2a8c,0xf6c244,0xe2572f][i%3],9);M.strand([[-.80,2.41,-.15],[-.62,2.362,-.217],[.10,2.36,-.217],[.78,2.362,-.217],[.96,2.41,-.03]],()=>.007,0xf6ead0,9,3)},
 feu(M,r,sol){M.at(0,2.42,-.29,0,()=>{const p=[];for(let i=0;i<=10;i++){const v=-2.3+4.6*i/10;p.push([.17*sin(v),.17*cos(v),0])}tube5(M,p,.032,0x6b7389,4,7);for(let i=0;i<5;i++)M.ball(.17*sin(-1.8+i*.9),.17*cos(-1.8+i*.9),-.034,.012,.012,.008,0x2a2430,0,4)});M.at(1.08,sol(1.08,-.28),-.28,0,()=>{M.box(0,.12,0,.3,.24,.2,0x565e72,4,{soft:.2});M.box(0,.28,0,.42,.1,.18,0x6b7389,4,{soft:.12})});for(const [x,s,c] of [[-1.0,1,0xb9603c],[-1.24,.7,0x3f7f8f]])M.at(x,sol(x,-.26),-.26,0,()=>craft.jug(M,0,0,0,s*1.15,c,0xf0dcb4));M.at(-1.06,sol(-1.06,-.62),-.62,.5,()=>{M.box(0,.06,0,.24,.12,.13,0xd9b27a,11);for(const s of [-1,1])for(const q of [-1,1])M.cyl(s*.13,.05,q*.045,.045,.045,.03,0x8a5a34,3,8,{rz:PI/2})})},
 veille(M,r,sol){for(const s of [-1,1])M.at(s*1.06,sol(s*1.06,-.2),-.2,0,()=>{M.lathe(0,0,0,[[.15,0],[.17,.2],[.2,.24]],0xc3ccdb,4,12);M.box(0,.14,-.17,.22,.035,.02,ink);futaie.touffe?M.ball(0,.3,0,.17,.12,.17,0x6f9a55,6,8,{bump:.1}):0;for(let i=0;i<7;i++)M.ball(.12*sin(i*2.4),.36+.03*(i%2),.12*cos(i*2.4),.035,.035,.035,i%2?0xffffff:0x8ab0e8,0,5)});M.strand([[0,2.78,.26],[0,2.88,.02],[0,2.90,-.26],[0,2.84,-.39],[0,2.72,-.41]],()=>.013,iron,4,5);M.at(0,2.5,-.41,0,()=>{M.lathe(0,-.1,0,[[.02,.34],[.06,.3],[.09,.16],[.15,.02],[.16,0]],brass,4,12);M.ball(0,-.12,0,.035,.035,.035,iron,4,6);M.strand([[0,-.14,0],[.02,-.28,-.01],[0,-.42,0]],()=>.008,0xc9a870,9,4)})},
 trompe(M,r,sol){autour7(M,-.94,()=>craft.banner(M,0,2.5,.42,1.0,0xb52a2a,m=>craft.sun(m,.3)));autour7(M,.94,()=>craft.banner(M,0,2.5,.42,1.0,0xf0c04a,null));for(const x of [-.2,.08])M.box(x,2.515,.02,.022,.022,.45,iron,4);M.at(0,2.52,-.25,0,()=>{tube5(M,[[-.3,0,0],[.1,.02,0],[.24,.03,0]],.018,brass,4,7);M.lathe(.24,.03,0,[[.018,0],[.03,.06],[.1,.14]],brass,4,11,{rz:-PI/2});M.sheet([[-.18,0,-.0],[.06,0,-.0],[.06,-.24,.0,.012],[-.06,-.3,.0,.014],[-.18,-.24,.0,.012]],0x1f4d9c,9)});M.at(.98,sol(.98,-.26),-.26,.2,()=>{for(let i=0;i<3;i++)M.cyl(-.07+i*.07,.3,.02*(i%2),.032,.032,.6,[0xf6ead0,0xe0c890,0xf6ead0][i],0,8,{rz:.06*(i-1)});M.lathe(0,0,0,[[.12,0],[.15,.22],[.13,.22]],0x9a6a3c,3,11)})},
 serre(M,r,sol){for(let i=0;i<17;i++){const v=-1.7+i*3.4/16,x=.74*sin(v),y=1.62+.86*cos(v);M.ball(x,y,-.2,.1,.085,.07,i%2?0x5f8f3f:0x7dab49,6,6,{sway:.004});if(i%2===0)M.ball(x+.03*sin(i),y+.03,-.27,.052,.05,.03,pick([0xe8483f,0xf59ab8,0xffffff,0xf6c244],i>>1),0,6)}for(const [x,s] of [[-1.08,1.1],[1.05,.95],[1.32,.7]])craft.pot(M,x,-.3,r,s,sol(x,-.3),x>0?0x7dab49:0xe0608a);M.at(-1.0,1.5,-.13,0,()=>{M.ball(0,-.02,-.02,.09,.11,.04,0xb9762f,11,9);M.box(0,.2,-.03,.03,.3,.02,oak,3)},{rz:.3})},
 etoiles(M,r,sol){for(let i=0;i<9;i++){const v=-1.25+i*2.5/8,q=i===4?.085:.05,x=.76*sin(v),y=1.66+.82*cos(v);M.sheet(Array.from({length:10},(_,k)=>{const b=k*tau/10,e=k%2?q*.42:q;return [x+e*sin(b),y+e*cos(b),-.23]}),i%2?0xcfe0ff:0xffd35a,4)}M.at(-1.06,sol(-1.06,-.26),-.26,.2,()=>{[[0x7a2a2a,.36],[0x2f6f5a,.32],[0xc98a3c,.34],[0x3f4f8a,.28]].forEach(([c,w],i)=>M.box(.01*(i%2),.045+i*.085,0,w,.08,.24,c,9,{ry:.12*(i-1.5)}));M.at(.02,.36,0,0,()=>M.lathe(0,0,0,[[.05,0],[.03,.02],[.07,.09],[.08,.13]],0xf6ead0,4,10))});M.at(1.1,sol(1.1,-.3),-.3,0,()=>{for(let i=0;i<3;i++){const v=i*2.1;M.strand([[0,.72,0],[.24*sin(v),0,.2*cos(v)]],()=>.016,0x8a5a34,3,5)}M.cyl(0,.84,-.06,.05,.065,.5,brass,4,9,{rx:-1.0})})},
 lavoir(M,r,sol){M.at(-1.12,sol(-1.12,-.3),-.3,0,()=>{M.lathe(0,0,0,[[.24,0],[.28,.26],[.26,.27]],0x9a6a3c,3,13);M.lathe(0,.16,0,[[.262,-.016],[.275,0],[.262,.016]],iron,4,13);M.disc(0,.22,0,.255,0x9fd8ea,0,13);for(let i=0;i<9;i++)M.ball(.16*sin(i*2.4),.25+.02*(i%2),.16*cos(i*2.4),.05,.04,.05,0xffffff,0,6)});M.at(1.07,sol(1.07,-.26),-.26,0,()=>craft.basket(M,0,0,0,r,(x,y,z)=>{for(let i=0;i<5;i++)M.ball(x+.09*sin(i*1.3),y+.05,z+.09*cos(i*1.3),.11,.05,.1,[0xffffff,0x9fc4dd,0xf6e6c4,0xe8a08a,0xffffff][i],9,7)}));tube5(M,[[-1.3,2.42,-.3],[0,2.32,-.34],[1.3,2.42,-.3]],.008,0xd9bf8e,9,3);[[-1.0,.3,0xffffff],[-.6,.22,0xe8a08a],[.55,.26,0x9fc4dd],[.95,.34,0xf0d27a]].forEach(([x,h,c])=>{M.sheet([[x-.13,2.38,-.31,0],[x+.13,2.38,-.31,0],[x+.13,2.38-h,-.31,.03],[x-.13,2.38-h,-.31,.03]],c,9);for(const s of [-1,1])M.box(x+s*.1,2.39,-.32,.012,.05,.016,0xd9a86a,3)})},
 gradins(M,r,sol){M.at(0,2.46,-.28,0,()=>{for(const s of [-1,1]){const z=s*.013;M.box(0,0,z-.02,.03,.62,.02,0xdfe8f4,4,{rz:s*.9});M.box(s*.17,-.135,z-.03,.12,.03,.03,brass,4,{rz:s*.9+PI/2})}M.ball(0,0,-.04,.075,.075,.02,0xffc84a,4,10)});M.at(-1.11,sol(-1.11,-.24),-.24,0,()=>{M.box(0,.28,0,.46,.56,.34,0xe0b45a,11);M.box(0,.6,0,.52,.06,.4,0xf6ead0,10);craft.baguette?0:0;M.lathe(-.08,.63,0,[[.06,0],[.02,.04],[.02,.09],[.08,.17],[.085,.22]],0xffc84a,4,11)});M.at(1.07,sol(1.07,-.3),-.3,.4,()=>{M.box(0,.36,0,.06,.72,.04,0xf6ead0,3);M.box(0,.6,-.03,.4,.26,.02,0x2f3a34,0);for(let i=0;i<3;i++)M.box(-.1+i*.1,.62,-.045,.018,.14,.004,0xffffff);M.box(.0,.62,-.046,.3,.014,.004,0xffffff,0,{rz:.4})});for(let i=0;i<3;i++)M.ball(1.02+.12*i,sol(1.02+.12*i,-.64-.05*i)+.05,-.64-.05*i,.05,.05,.05,[0xc52323,0x1f4d9c,0xf6c244][i],0,8)},
 plumes(M,r,sol){M.at(-.9,2.35,-.24,0,()=>{M.box(0,0,0,.34,.36,.28,0xb98a5a,11);for(const s of [-1,1])M.box(s*.12,.24,0,.32,.04,.36,0x2f8f6a,3,{rz:-s*.7});M.cyl(0,-.02,-.145,.07,.07,.01,0x1c1418,0,10,{rx:PI/2});M.cyl(0,-.14,-.2,.012,.012,.12,oak,3,5,{rx:PI/2});M.ball(0,-.06,-.22,.05,.05,.07,0x4f9fd8,0,8);M.ball(0,.0,-.26,.035,.035,.035,0x4f9fd8,0,7)});M.at(1.07,sol(1.07,-.28),-.28,0,()=>{M.cyl(0,.5,0,.022,.03,1,oak,3,6);M.lathe(0,1.0,0,[[.02,0],[.2,.03],[.21,.07],[.19,.07]],0xb98a4c,3,12);for(let i=0;i<9;i++)M.ball(.12*sin(i*2.4),1.06,.12*cos(i*2.4),.02,.015,.02,0xf0d27a,0,4);M.ball(-.13,1.14,0,.05,.055,.08,0xe2572f,0,8,{ry:1.2});M.ball(-.18,1.2,0,.035,.035,.035,0xe2572f,0,7)});for(let i=0;i<5;i++)plume5(M,[-.24+i*.12,2.34,-.28],.24,-.1,(i-2)*-.35,[0x2f8f6a,0xf0a03c,0x4f9fd8,0xf0a03c,0x2f8f6a][i],0xf6ead0,.035)},
 soupe(M,r,sol){craft.sign(M,-.86,2.72,.8,m=>{m.lathe(0,-.18,0,[[.09,0],[.17,.1],[.18,.22],[.16,.22]],0x3b3f55,4,13,{sz:.45});for(let i=0;i<3;i++)m.strand([[-.08+i*.08,.08,0],[-.05+i*.08,.16,0],[-.09+i*.08,.25,0]],u=>.014*(1-u*.7),0xffffff,0,4)});M.at(1.08,sol(1.08,-.3),-.3,0,()=>{craft.crate(M,0,0,.42,0,.1);craft.cabbage(M,-.08,.42,.02,.12);craft.pumpkin(M,.11,.42,-.04,.1)});M.at(-1.06,sol(-1.06,-.26),-.26,0,()=>{craft.wheel(M,0,0,0,.2,.13,0xd99a3a,0xf6d778,{});craft.wheel(M,.02,.13,0,.17,.12,0xb8482c,0xf4dc92,{cut:.9,turn:.4})});tube5(M,Array.from({length:11},(_,i)=>{const v=-2.3+.46*i;return [.125*sin(v),2.46-.125*cos(v),-.222]}),.024,iron,4,7)},
 epices(M,r,sol){for(const [x,c] of [[-1.03,0xc9482f],[1.42,0xe8c23c],[1.03,0x5f8f3f]])craft.spice(M,x,sol(x,-.3),-.3,.17,c);for(let i=0;i<5;i++){const x=-.6+i*.3,y=2.42-.05*abs(i-2);M.cyl(x,y+.05,-.24,.005,.005,.14,0xd9bf8e,9,3);M.lathe(x,y-.16,-.24,[[0,0],[.05,.03],[.065,.09],[.03,.15]],[0xe2572f,0xf0b43c,0x9a2a4a,0xf0b43c,0xe2572f][i],9,8);M.lathe(x,y-.0,-.24,[[.03,0],[.045,.03]],0xf6ead0,9,7)}M.strand([[-.82,2.34,-.15],[-.6,2.435,-.24],[-.3,2.485,-.24],[0,2.535,-.24],[.3,2.485,-.24],[.6,2.435,-.24],[.82,2.34,-.15]],()=>.006,0xd9bf8e,9,3);M.ball(0,2.54,-.22,.016,.016,.03,iron,4,5);M.at(1.76,sol(1.76,-.26),-.26,0,()=>craft.jug(M,0,0,0,1.2,0x2f7f8f,0xf0c04a))},
 cabane(M,r,sol){M.at(0,2.44,-.32,0,()=>craft.fish(M,.05,0,0,0,.6,0x6f9fb8,{h:.34,rz:0}),{rx:-PI/2});for(const [x,c] of [[-.9,0xe2572f],[-1.08,0xf6ead0],[-1.22,0x2f7391]]){M.ball(x,1.62-.12*abs(x+1.05),-.17,.075,.09,.075,c,0,8);M.cyl(x,1.86,-.15,.006,.006,.34,0xd9bf8e,9,3)}M.at(1.07,sol(1.07,-.28),-.28,0,()=>{M.lathe(0,0,0,[[.18,0],[.22,.3],[.2,.31]],0x9a7a48,9,11);for(let i=0;i<4;i++)M.lathe(0,.06+i*.07,0,[[.19+.012*i,-.01],[.2+.012*i,0],[.19+.012*i,.01]],0x7a5a34,9,11);M.box(-.05,.56,.0,.02,.9,.02,0x9a6a3c,3,{rz:.14});tube5(M,[[-.11,1.0,0],[-.2,.8,-.06],[-.14,.62,-.04]],.004,0xffffff,0,3)});M.at(-1.06,sol(-1.06,-.28)+.028,-.28,0,()=>{for(let i=0;i<4;i++)rond5(M,0,0,-.045*i,.17-.012*i,.026,i%2?0xc9a870:0xd9bf8e,12,{l:9})},{rx:PI/2})},
 tablee(M,r,sol){M.at(0,2.42,-.235,0,()=>{M.lathe(0,0,0,[[.0,-.02],[.17,-.02],[.19,.015],[.17,.015]],0xc9713c,4,14,{rx:PI/2});M.box(.3,0,0,.26,.04,.02,iron,4)});for(const [x,c] of [[-1.07,0x2f7391],[1.07,0xf0c040]])M.at(x,sol(x,-.28),-.28,0,()=>{M.lathe(0,0,0,[[.15,0],[.2,.26],[.21,.3],[.19,.3]],c,4,12);for(let i=0;i<8;i++){const v=i*tau/8;M.box(.193*sin(v),.18,-.193*cos(v),.05,.05,.01,0xf6ead0,4,{ry:-v,rz:PI/4})}for(let i=0;i<9;i++)M.ball(.13*sin(i*2.4),.36+.03*(i%3),.13*cos(i*2.4),.07,.06,.07,i%3?0x7dab49:0xe2572f,i%3?6:0,6)});M.at(-1.56,sol(-1.56,-.34),-.34,.3,()=>{M.box(0,.32,0,.34,.05,.3,0x2f7391,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.13,.15,q*.11,.04,.3,.04,0x2f7391,3)})},
 cabine(M,r,sol){M.at(0,2.46,-.24,0,()=>{for(let i=0;i<8;i++){const v=i*PI/4;M.cyl(.13*sin(v),.13*cos(v),0,.012,.012,.26,0x8a5a34,3,5,{rz:-v});M.ball(.27*sin(v),.27*cos(v),0,.022,.022,.022,brass,4,5)}rond5(M,0,0,0,.17,.022,0x8a5a34,16,{l:3});M.ball(0,0,-.02,.05,.05,.03,brass,4,8)});M.at(-1.06,sol(-1.06,-.26),-.26,0,()=>{craft.barrel;M.lathe(0,0,0,[[.16,0],[.2,.26],[.17,.52]],0xa8703f,3,12);for(const k of [.09,.42])M.lathe(0,k,0,[[.178,-.018],[.19,0],[.178,.018]],iron,4,12);M.disc(0,.51,0,.165,0x8f5a34,11,12);for(const s of [-.5,.4])M.at(.03*s,.52,.02,0,()=>{M.box(0,.34,0,.03,.62,.012,0xdfe8f4,4);M.box(0,.68,0,.16,.03,.03,brass,4);M.cyl(0,.76,0,.016,.016,.12,0x5a2f2a,9,5)},{rz:s*.35})});M.at(1.05,sol(1.05,-.3),-.3,0,()=>{M.strand([[0,.72,0],[0,.14,0]],()=>.026,iron,4,6);for(const a of [-.16,.16])M.strand([[0,.16,0],[a*.6,.05,0],[a*1.3,.16,0]],()=>.026,iron,4,6);M.box(0,.62,0,.3,.035,.035,0x8a5a34,3);rond5(M,0,.78,0,.05,.012,iron,9)})},
 copeaux(M,r,sol){M.box(-.62,1.2,-.24,.07,2.4,.07,0xd9a86a,3,{rz:.035});M.box(.62,1.2,-.24,.07,2.4,.07,0xd9a86a,3,{rz:-.02});M.box(0,2.46,-.265,1.5,.09,.09,0xc98f56,3,{rz:.03});M.at(1.3,sol(1.3,-.3),-.3,0,()=>{for(const s of [-1,1])M.box(0,.3,s*.14,.62,.04,.05,0xb98350,3,{rz:s*.0});for(const f of [-1,1])for(const s of [-1,1])M.box(f*.22,.2,s*.13,.05,.44,.05,0xb98350,3,{rx:s*.3});M.box(0,.34,0,.7,.045,.13,0xe0b87a,3);M.box(.12,.42,0,.2,.1,.07,0x8a5a34,3);for(let i=0;i<7;i++)rond5(M,-.3+i*.1,.03,.12*sin(i*2),.035,.006,0xf0cf96,7)});M.at(-1.07,sol(-1.07,-.3),-.3,.2,()=>{for(let i=0;i<4;i++)M.lathe(-.12+i*.08,.0+.0*i,.05*(i%2),[[.05,0],[.07,.1],[.06,.11]],[0xc9713c,0x6b7590,0xb9603c,0x3f7f8f][i],4,9);for(let i=0;i<3;i++)M.at(-.08+i*.09,.12,-.02,0,()=>{tube5(M,[[0,0,0],[.02,.34,0]],.009,0xd8e2f0,4,4);M.ball(.022,.38,0,.028,.042,.01,0xd8e2f0,4,7)},{rz:.12*(1-i)})})},
 craie(M,r,sol){for(const s of [-1,1]){const c=s<0?0x1f4d9c:0xb52a2a;M.at(0,0,-.13,0,()=>craft.banner(M,s*1.2,2.42,.34,.9,c,m=>craft.sun(m,.25)))}for(let i=0;i<5;i++){const z=-.72-.2*i;M.box(0,sol(0,z)+.006,z,.05,.02,.17,0xffffff,0)}M.box(0,2.355,-.205,.05,.26,.02,0xffffff);M.box(0,2.74,-.008,.05,.4,.02,0xffffff);M.at(-1.0,sol(-1.0,-.24),-.24,0,()=>{for(let i=0;i<3;i++)M.box(0,.07+i*.13,0,.3,.12,.22,0x8a5a34,11);for(const q of [-1,1])M.lathe(q*.08,.4,-.02,[[.055,0],[.05,.1],[.06,.24]],0x2f2622,9,8)});M.at(1.05,sol(1.05,-.3),-.3,.5,()=>{M.lathe(-.08,0,0,[[.055,0],[.05,.1],[.06,.24]],0x2f2622,9,8);M.lathe(.12,.06,.06,[[.055,0],[.05,.1],[.06,.24]],0x2f2622,9,8,{rz:1.4});M.lathe(.0,.0,-.16,[[.02,0],[.1,.01],[.11,.03]],0xf6ead0,4,10);craft.brioche(M,.0,.02,-.16,.6)})}}
const autour7=(M,v,fn)=>M.at(1.285*sin(v),0,1.47-1.285*cos(v),-v,fn)
function facade7(M,k,r){
 const F=foyers[k];if(F.tour){const i0=M.idx.length;cadre8(M,F);creuser8(M,i0,boite8(seuils8.W+.01,F.haut-.05,2.4,F.z0,F.z1));marche8(M,F);paillasson8(M,F);vestibule8(M,F);M.at(0,0,.222,0,()=>craft.window(M,0,3.55,.5,.95,r,{arch:true,stone:true,cols:1,rows:3}))}
 F.idx=[M.idx.length];vantail7(M,F,-seuils8.vantail/2,F.haut,F.zv);F.idx.push(M.idx.length)
 pasDePorte7[k](M,r,F.pave8)
}
const vantail7=(M,F,x,y,z)=>M.at(x,y,z,0,()=>{battant(M,F.w,F.h,F.arc,F.c);poignee7[Object.keys(foyers).find(k=>foyers[k]===F)]?.(M,F)})
const heurtoir=(M,F,c,fn)=>M.at(F.w/2,F.h*.63,-.06,0,()=>fn(M,c)),poignee7={
 fil:(M,F)=>heurtoir(M,F,0xffc84a,M=>{for(const f of [-1,1]){rond5(M,f*.04,-.08,-.01,.038,.01,0xffc84a,9);M.box(f*.03,.05,-.01,.022,.2,.012,0xd8e2f0,4,{rz:f*.3})}}),
 feu:(M,F)=>heurtoir(M,F,iron,M=>{M.box(0,.02,-.02,.2,.09,.05,0x8a94ab,4);M.cyl(0,-.1,-.02,.014,.014,.2,0x7a4d2c,3,6)}),
 veille:(M,F)=>heurtoir(M,F,brass,M=>{M.ball(0,.02,-.02,.09,.1,.03,0xd9e4f2,4,10);M.box(0,.03,-.05,.13,.022,.01,ink);M.box(0,-.02,-.05,.018,.09,.01,ink)}),
 trompe:(M,F)=>heurtoir(M,F,brass,M=>craft.sun(M,.34,0xffd35a)),
 serre:(M,F)=>heurtoir(M,F,0,M=>{for(let i=0;i<14;i++){const v=i*tau/14;M.ball(.15*sin(v),.15*cos(v),-.03,.052,.052,.035,i%3?i%2?0x5f8f3f:0x7dab49:pick([0xffffff,0xf6c244,0xe8483f],i/3|0),i%3?6:0,6)}}),
 etoiles:(M,F)=>heurtoir(M,F,0,M=>{M.lathe(0,0,-.02,[[.09,-.01],[.115,0],[.09,.01]],0xffd35a,4,14,{rx:PI/2,arc:PI*1.25,from:PI*.1});for(const [x,y] of [[.05,.03],[-.02,-.07],[.08,-.09]])M.ball(x,y,-.025,.016,.016,.01,0xfff2c0,4,5)}),
 lavoir:(M,F)=>heurtoir(M,F,0,M=>{for(const [x,y,q] of [[0,0,.075],[.09,.08,.05],[-.07,.1,.04],[.05,-.1,.035]])rond5(M,x,y,-.02,q,.009,0xffffff,11)}),
 gradins:(M,F)=>heurtoir(M,F,0,M=>{M.ball(0,0,-.02,.1,.1,.016,0xffc84a,4,12);M.box(0,0,-.04,.03,.12,.01,0x8a5a1c);M.box(-.02,.045,-.04,.03,.02,.01,0x8a5a1c)}),
 plumes:(M,F)=>{M.cyl(F.w*.5,.21,-.045,.1,.1,.012,0x1c1418,0,12,{rx:PI/2});heurtoir(M,F,0,M=>{M.ball(0,0,-.03,.06,.075,.05,0xf0b43c,0,9);M.ball(0,.08,-.04,.045,.045,.045,0xf0b43c,0,8);M.lathe(0,.075,-.08,[[.016,0],[0,.04]],0xe2572f,0,5,{rx:-PI/2})})},
 soupe:(M,F)=>heurtoir(M,F,0,M=>{M.box(0,-.06,-.02,.022,.26,.014,0xb98350,3);M.ball(0,.1,-.02,.05,.07,.02,0xb98350,3,8)}),
 epices:(M,F)=>heurtoir(M,F,0,M=>{for(let k=0;k<2;k++)for(let i=0;i<8;i++){const v=i*PI/4+k*.39;M.ball((.12-.05*k)*sin(v),(.12-.05*k)*cos(v),-.02-.01*k,.026,.026,.014,k?0xf6ead0:0x9a2a4a,4,5)}}),
 cabane:(M,F)=>heurtoir(M,F,0,M=>{tube5(M,[[0,.12,-.02],[0,-.02,-.02],[.03,-.1,-.02],[.09,-.09,-.02],[.1,-.03,-.02]],.014,0xc9d3e6,4,6)}),
 tablee:(M,F)=>heurtoir(M,F,0,M=>{for(let i=0;i<9;i++){const v=i*tau/9;M.ball(.085*sin(v),.085*cos(v),-.02,.04,.04,.014,0xfff2dc,0,6)}M.ball(0,0,-.03,.045,.045,.02,0xf0a02c,0,8)}),
 cabine:(M,F)=>{M.cyl(F.w*.5,F.h*.66,-.05,.17,.17,.036,brass,4,18,{rx:PI/2});M.cyl(F.w*.5,F.h*.66,-.066,.125,.125,.024,0x9fc4dd,0,16,{rx:PI/2,glow:.8})},
 copeaux:(M,F)=>heurtoir(M,F,0,M=>{for(let i=0;i<3;i++)M.box((i-1)*.09,.02*(i%2),-.02,.07,.2-.03*i,.012,[0xe0b87a,0xc98f56,0x9a6236][i],3)}),
 craie:(M,F)=>{M.box(F.w*.5,F.h*.45,-.046,.028,F.h*.84,.004,0xffffff);for(const s of [-1,1])M.box(F.w*.5+s*.2,F.h*.63,-.058,.13,.16,.018,s<0?0x1f4d9c:0xb52a2a,4)}}
const seuils7={},lueurs7={m:null,rang:{}};{
 const lots={};for(const k in foyers){const F=foyers[k],q=F.q+(F.ou[0]==='tour'?'t':'');(lots[q]??=[]).push(k)}
 for(const L of Object.values(lots)){quarter=foyers[L[0]].q;works.push(()=>{const M=new Menuisier();for(const k of L){const F=foyers[k];M.at(F.X,F.y,F.Z,F.ry,()=>M.at(F.u,0,0,0,()=>facade7(M,k,dice(k.length*37+7))))}const m=M.build(town,{cast:false});for(const k of L){const F=foyers[k];F.m=m;F.tris=m.geometry.index.array.slice(F.idx[0],F.idx[1])}})}
 quarter='peuple';works.push(()=>{
  if(R.software)return;const P=[],C=[],I=[];let n=0;const quad=(F,x,y,w,h,z,arch)=>{const pts=arch?[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2-w*.3],[-w*.3,h/2-.02],[w*.3,h/2-.02],[w/2,h/2-w*.3]]:[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2],[w/2,h/2]];for(const [a,b] of pts){const p=F.at(x+a,z);P.push(p.x,F.y+y+b,p.z);C.push(1,.76+.12*(b/h),.38+.14*(b/h),0)}for(let i=1;i<pts.length-1;i++)I.push(n,n+i,n+i+1);n+=pts.length}
  for(const k in foyers){const F=foyers[k],de=n;if(F.f)quad(F,...F.f.slice(0,4),-.034,F.f[4]&&false);else quad(F,0,3.55,.5,.95,-.034,true);lueurs7.rang[k]=[de,n]}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,4));g.setIndex(I);const m=lueurs7.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));m.visible=false;m.frustumCulled=false;town.add(m)})
}
for(const k in foyers){const F=foyers[k],p=F.at(F.u,F.ou[0]==='descente'?-1.75:-.95);doors.push({id:'chez-'+k,foyer:k,name:'Frapper · '+F.nom.replace(/^Chez /,''),x:p.x,z:p.z,facing:F.ry,inside:true,reach:F.ou[0]==='descente'?1.3:1.05,get sol(){},set sol(v){},open:()=>frappe7(k)})}
const battants7=[];let mobiles7=0
function ouvrePorte(k,duree=1.4){const F=foyers[k];if(!F)return;F.but=1;F.tient=max(F.tient||0,duree)}
function montreVantail(F,on){
 if(!F.m)return;const A=F.m.geometry.index;if(on){A.array.set(F.tris,F.idx[0]);if(F.pivot){F.pivot.visible=false}}else{A.array.fill(F.tris[0],F.idx[0],F.idx[1]);if(!F.pivot){const o=F.at(F.u-F.w/2,F.zv),g=group(town,o.x,F.y+F.haut,o.z);g.rotation.y=F.ry;g.userData.q=F.q;g.userData.part=F.m.userData.part;F.pivot=g;const M=new Menuisier();vantail7(M,F,0,0,0);M.build(g,{cast:false});battants7.push(F)}F.pivot.visible=true}
 A.needsUpdate=true
}
function animePortes(d){
 for(const k in foyers){const F=foyers[k];F.tient=max(0,(F.tient||0)-d);if(!F.tient)F.but=0;if(!F.but&&F.ang<.002)continue
  if(!F.ouverte){F.ouverte=true;montreVantail(F,false);if(hypot(here.x-F.X,here.z-F.Z)<13)foley(330,150,.26,.045)}
  F.ang+=(F.but*seuils8.ouvert-F.ang)*(1-Math.exp(-d*(F.but?6.5:4)));if(F.pivot)F.pivot.rotation.y=F.ry-F.ang
  if(!F.but&&F.ang<.03){F.ang=0;F.ouverte=false;montreVantail(F,true);if(hypot(here.x-F.X,here.z-F.Z)<13)foley(210,110,.12,.07)}}
 const m=lueurs7.m;if(!m)return;const soir=clamp(lens.dusk*1.7-.75)*.9+lens.night*.35;let vu=false,neuf=false
 for(const k in foyers){const F=foyers[k],on=soir>.02&&eveilles7(k)?min(1,soir*(1+.05*sin(t*7+F.X))):0,v=F.lueur+(on-F.lueur)*min(1,d*1.6);if(abs(v-F.lueur)>.0015||v<.01&&F.lueur){F.lueur=v<.01?0:v;const C=m.geometry.attributes.color,[a,b]=lueurs7.rang[k];for(let i=a;i<b;i++)C.array[i*4+3]=F.lueur*.92;neuf=true}if(F.lueur)vu=true}
 if(neuf)m.geometry.attributes.color.needsUpdate=true;if(m.visible!==vu)m.visible=vu
}
const chez7={k:null,salle:null,ou:{x:-230,z:60},bati:0,entrees:0,ms:0,solides:[],zones:[],portes:[],objets:[]}
Object.defineProperty(rooms,'chez',{configurable:true,enumerable:false,get:()=>chez7.salle&&roomNow===chez7.salle?chez7.salle:batir7(chez7.k)})
function pan7(M,o,len,q,trous=[]){
 const h=o.h,S=o.mur,bande=(y,z,H,D,c,l,opt)=>{const T=len+.225+.06*D;if(q&&y-H/2<q.h-.05){for(const s of [-1,1])M.box(s*(T+q.w)/4,y,z,(T-q.w)/2,H,D,c,l,opt);if(y+H/2>q.h)M.box(0,(q.h+y+H/2)/2,z,q.w,y+H/2-q.h,D,c,l,opt)}else M.box(0,y,z,T,H,D,c,l,opt)},hors=(x,m=.2)=>!q||abs(x)>q.w/2+m
 const [c1,l1]=S.fond,bas=S.bas?S.bas[2]||1:0;bande(h/2,.14,h,.26,c1,l1,{fade:.9})
 if(S.bas){const [c,l,H=1]=S.bas;bande(H/2,-.02,H,.07,c,l,{fade:.8});bande(H+.03,-.045,.08,.12,S.bois,3)}
 if(S.plinthe!==false)bande(.07,-.06,.14,.1,mixColor(S.bois,0,.25),3)
 if(S.genre==='colombes'){const n=Math.round(len/(S.pas||2.2));for(let i=0;i<=n;i++){const x=mix(-len/2+.09,len/2-.09,i/n);if(hors(x))M.box(x,h/2,-.05,.18,h,.17,S.bois,3);if(i<n&&S.croix!==false){const X=mix(-len/2+.09,len/2-.09,(i+.5)/n),W=(len-.18)/n,y0=S.bas?(S.bas[2]||1)+.1:.2;if(hors(X,W/2))M.box(X,(y0+h)/2-.1,-.02,.09,hypot(W,h-y0)*.94,.07,S.bois,3,{rz:(i%2?1:-1)*atan2(W,h-y0)})}}}
 if(S.genre==='planches'){const n=Math.round(len/(S.pas||.28)),w=len/n;for(let i=0;i<n;i++){const x=-len/2+(i+.5)*w,c=mixColor(S.bois,S.bois2??0xffffff,((i*7)%5)*.06);if(hors(x,w*.4))M.box(x,(h+bas)/2,-.03,w-.018,h-bas,.05,c,3);else if(q)M.box(x,(q.h+h)/2+.06,-.03,w-.018,h-q.h-.1,.05,c,3)}}
 if(S.genre==='bordages'){const H=.3,n=Math.ceil(h/H);for(let i=0;i<n;i++)if((i+1)*H>bas+.02)bande(min(h-.02,(i+.5)*H),(i*H<bas-.02?-.012:-.03),H-.018,.05,mixColor(S.bois,S.bois2??0xffffff,((i*5)%4)*.05),3);const m=Math.round(len/1.7);for(let i=0;i<=m;i++){const x=mix(-len/2+.1,len/2-.1,i/m);if(hors(x))M.strand([[x,0,-.12],[x,h*.5,-.07],[x,h*.8,-.13],[x,h,-.34]],()=>.085,S.cotes??0x6a4027,3,6)}}
 if(S.genre==='pierres'){const r=dice(o.graine+Math.round(len*7));for(let i=0;i<len*h*.8;i++){const x=r(-len/2+.3,len/2-.3),y=r(.2,h-.3),w=r(.26,.6);if(hors(x,w)||y>(q?.h||0)+.3)M.box(x,y,.014-.004*(i%8),w,r(.16,.28),.05,mixColor(c1,r()<.5?0xffffff:0x5a4a44,r(.06,.2)),2)}}
 if(S.genre==='carreaux'){const e=.3,n=Math.round(len/e),H=S.haut||1.5;for(let j=0;j<H/e;j++)for(let i=0;i<n;i++){const x=-len/2+(i+.5)*len/n;if(hors(x,e*.3)&&(i+j)%2)M.box(x,.16+(j+.5)*e,-.026,len/n-.02,e-.02,.02,S.carreau,4)}bande(H+.2,-.055,.07,.11,S.filet,4)}
 if(S.genre==='tentures'){const n=Math.round(len/.34);for(let i=0;i<n;i++){const a=-len/2+len*i/n,b=a+len/n,c=S.lés[floor(i/3)%S.lés.length],x=(a+b)/2;if(!hors(x,.05)){continue}const p=(X,y,z,k)=>[X,y,z,0,k],f=trous.find(f=>abs(x-f[0])<f[2]/2+.3);for(const [y0,y1] of f?[[.12,f[1]-f[3]/2-.24],[f[1]+f[3]/2+.2,h-.3]]:[[.12,h-.3]])if(y1-y0>.12)M.sheet([p(b,y0,-.05,.6),p(a,y0,-.1,.72),p(a,y1,-.09,1.02),p(b,y1,-.05,.86)],c,9,{single:true})}bande(h-.3,-.1,.07,.09,brass,4)}
 M.box(0,h-.103,-.07,len+.26,.2,.24,S.bois,3);M.box(0,h+.05,.1,len+.5,.1,.5,mixColor(S.bois,0,.35),3)
 if(q)baieDeSalle(M,q,c1,l1,S.porche??oak)
}
const sols7={
 lames:(M,o)=>{const n=Math.round(o.d/(o.sol[2]||.5));for(let i=0;i<n;i++)M.box(0,-.02,-o.d/2+(i+.5)*o.d/n,o.w,.06,o.d/n-.02,mixColor(o.sol[1],0x3a2018,.06+.1*((i*7)%3)),11,{fade:.9})},
 dalles:(M,o)=>{const e=o.sol[2]||.9,n=Math.round(o.w/e),m=Math.round(o.d/e);for(let j=0;j<m;j++)for(let i=0;i<n;i++)M.box(-o.w/2+(i+.5)*o.w/n,-.02,-o.d/2+(j+.5)*o.d/m,o.w/n-.02,.06,o.d/m-.02,(i+j)%2?o.sol[1]:o.sol[3]??mixColor(o.sol[1],0,.14),10,{skip:'ulrfb'})},
 terre:(M,o)=>{M.box(0,-.02,0,o.w,.06,o.d,o.sol[1],12);const r=dice(o.graine);for(let i=0;i<16;i++)M.ball(r(-o.w/2+.4,o.w/2-.4),.012,r(-o.d/2+.4,o.d/2-.4),r(.1,.24),.012,r(.08,.2),mixColor(o.sol[1],0xffffff,r(.1,.25)),2,7)},
 tomettes:(M,o)=>{const e=.42,n=Math.round(o.w/e),m=Math.round(o.d/e);for(let j=0;j<m;j++)for(let i=0;i<n;i++)M.box(-o.w/2+(i+.5)*o.w/n,-.02,-o.d/2+(j+.5)*o.d/m,o.w/n-.016,.06,o.d/m-.016,mixColor(o.sol[1],[0x5a2a1c,0xf0b080,0xffffff][(i*3+j*5)%3],.1+.08*((i+j*2)%3)),12,{skip:'ulrfb'})}}
function batir7(k){
 if(chez7.salle)defait7();const de=typeof performance==='object'?performance.now():0,o={porte:{w:1.24,h:2.3,arc:true,c:foyers[k].c},graine:k.length*13+5,...interieurs7[k],...chez7.ou},avant=[solids.length,zones.length,doors.length]
 const r=chez7.salle={k:'chez',foyer:k,walls:[],hung:[],flames:[],lights:o.lampes,...o,name:foyers[k].nom,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2,enter:()=>installe7(k),objets:[]},tas=(m,q)=>{m.userData.q='chez';chez7.objets.push(m);return m}
 const M=new Menuisier();M.box(o.x,-.16,o.z,o.w+.5,.32,o.d+.5,0x3a2620,11);M.at(o.x,0,o.z,0,()=>{sols7[o.sol[0]](M,o);o.meuble(M,r,dice(o.graine))});tas(M.build(town,{cast:true}))
 const N=o.octo?8:4,L=o.octo?o.w*Math.tan(PI/8):0
 for(let i=0;i<N;i++){const v=i*tau/N,nx=Math.round(sin(v)*1e3)/1e3,nz=Math.round(cos(v)*1e3)/1e3,name=o.octo?i:['nord','est','sud','ouest'][i],len=o.octo?L:i%2?o.d:o.w,porte=v>3.1&&v<3.2,W=new Menuisier();W.at(o.x+nx*o.w/2,o.octo&&i%2?.006:0,o.z+nz*o.d/2,v,()=>{const trous=[],fen=craft.window;craft.window=(M,x,y,w,h,...a)=>{trous.push([x,y,w,h]);return fen(M,x,y,w,h,...a)};try{o.murs?.[name]?.(W,len,dice(o.graine+i*3))}finally{craft.window=fen}pan7(W,o,len,porte&&o.porte,trous)});const m=tas(W.build(town,{cast:false}));m.userData.face=[nx,nz];r.walls.push(m);if(porte)battantDeSalle(r,m,o)}
 for(const [x,y,z,s] of o.feux||[]){if(!R.software){tas(flammes9(town,o.x+x,y-.04,o.z+z,(s||1)*.66,x*.31+z));r.flames.push({children:[]});continue}
  const g=tas(group(town,o.x+x,y,o.z+z));g.scale.setScalar(s||1);for(const [R0,h,c,X] of [[.2,.62,0xff7a1f,0],[.13,.46,0xffb43a,.05],[.08,.3,0xfff0b0,-.03]]){const m=group(g,X,0,0),F=new Menuisier();F.lathe(0,0,0,[[R0*.6,0],[R0,h*.22],[R0*.62,h*.6],[0,h]],c,0,7,{glow:-1.5});F.build(m,{cast:false})}r.flames.push(g)}
 for(const [x,z,w,d] of o.blocs||[])wall(o.x+x,o.z+z,w,d,false);for(const [x,z,q] of o.ronds||[])post(o.x+x,o.z+z,q)
 if(o.octo)for(const s of [-1,1])for(const q of [-1,1])solids.push({x:o.x+s*o.w*.5,z:o.z+q*o.d*.5,w:o.w*.29,d:.6,c:cos(s*q*PI/4),s:sin(s*q*PI/4),tall:false})
 zones.push({k:'chez',x0:r.x0+.5,x1:r.x1-.5,z0:r.z0+.5,z1:r.z1-.5,m:9,room:true,name:r.name},{k:'chez',room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()});for(const [name,x,z,texte] of o.regards||[])doors.push({id:'regard',name,x:o.x+x,z:o.z+z,reach:1.0,facing:0,inside:true,open:()=>regarde7(name,texte)})
 chez7.solides=solids.slice(avant[0]);chez7.zones=zones.slice(avant[1]);chez7.portes=doors.slice(avant[2]);chez7.entrees++;r.dormeurs=[];chez7.ms=(typeof performance==='object'?performance.now():0)-de;return r
}
const regarde7=(nom,texte)=>speak(nom,typeof texte==='function'?texte():texte,[['D\u2019accord',hush]])
function defait7(){
 const r=chez7.salle;if(!r)return;range7();for(const o of chez7.objets){town.remove(o);o.traverse(m=>{m.geometry?.dispose?.()})}
 for(const [L,X] of [[solids,chez7.solides],[zones,chez7.zones],[doors,chez7.portes]])for(const o of X){const i=L.indexOf(o);if(i>=0)L.splice(i,1)}
 rangs.n=-1;dehorsN=-1;if(nearDoor&&chez7.portes.includes(nearDoor))nearDoor=null;Object.assign(chez7,{salle:null,solides:[],zones:[],portes:[],objets:[]})
}
{const rendre7=ressort;ressort=r=>{if(r.k!=='chez')return rendre7(r);const F=foyers[r.foyer],at=(v,u=0)=>F.at(F.u+u,v),bas=F.bord8-.44,b=pied8(at,F.ou[0]==='descente'?-2.75:-2.4,bas),p=vraiJeu?at(bas):b,s=at(0);passe=null;muette=t+1.1;laisser8('chez-'+r.foyer,s.x,s.z);garderElan8(gateAngle+F.ry);ouvrePorte(r.foyer,1.1);if(vraiJeu)mene([[b.x,b.z]],F.ry,null);return {x:p.x,z:p.z,h:F.ry,vue:F.ry+vueLibre(b.x,b.z,F.ry)}}}
function veilleSalle(d){
 const r=chez7.salle;if(!r)return;if(roomNow!==r&&!veiled){defait7();return}
 const p=r.porte;if(p?.pivot){p.ang+=((p.but||0)-p.ang)*(1-Math.exp(-d*(p.but?7:3.2)));p.pivot.rotation.y=-p.ang}
}
listeners.push((name)=>{if(name==='round'||name==='town'){if(chez7.salle&&roomNow!==chez7.salle)defait7();for(const F of Object.values(foyers))if(F.ouverte){F.ang=F.but=F.tient=0;F.ouverte=false;montreVantail(F,true)}}})
function entreChez(k){hush();if(a.ride)dismount(a);chez7.k=k;ouvrePorte(k,1.6);enterRoom('chez')}
//@@ interieurs.js
'use strict'
const interieurs7={}
const meubler={
 lit(M,x,z,ry,{w=1.05,l=1.95,c=0x7a2a8c,drap=0xfdf8ee,bois=0x7a4a2c,tete=1.15,pied=.62,defait=false}={}){M.at(x,0,z,ry,()=>{M.box(0,.26,0,w,.26,l,bois,11);M.box(0,.45,0,w-.08,.16,l-.1,drap,9,{soft:.3});for(const s of [-1,1]){M.box(s*w/2,tete/2,l/2,.09,tete,.09,mixColor(bois,0,.2),3);M.ball(s*w/2,tete+.04,l/2,.06,.06,.06,mixColor(bois,0xffffff,.15),3,7);M.box(s*w/2,pied/2,-l/2,.09,pied,.09,mixColor(bois,0,.2),3)}M.box(0,tete*.62,l/2,w,tete*.5,.06,bois,11);M.box(0,pied*.6,-l/2,w,pied*.4,.06,bois,11);M.ball(0,.58,l/2-.3,w*.36,.11,.2,0xffffff,9,12);if(defait){M.ball(-.1,.56,-.3,w*.42,.16,.5,c,9,11,{bump:.16});M.sheet([[w/2-.02,.52,-.2],[w/2+.12,.2,-.35],[w/2+.1,.05,.3],[w/2-.02,.52,.35]],c,9)}else{M.box(0,.545,-.22,w+.02,.07,l*.68,c,9,{soft:.3});M.box(0,.575,.4,w+.03,.05,.2,drap,9)}})},
 couche:(x,z,ry,y=.74)=>[x-.72*sin(ry),z-.72*cos(ry),ry,y],
 table(M,x,z,ry,w,d,h=.76,c=0xb07a45,c2=0x6a4027){M.at(x,0,z,ry,()=>{M.box(0,h-.035,0,w,.07,d,c,11);M.box(0,h-.12,0,w-.18,.1,d-.18,c2,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*(w/2-.11),(h-.07)/2,q*(d/2-.11),.09,h-.07,.09,c2,3,{taper:-.15})})},
 chaise(M,x,z,ry,c=0x8a5a34,coussin=null,h=.47){M.at(x,0,z,ry,()=>{M.box(0,h-.03,0,.44,.055,.42,c,11);for(const s of [-1,1]){M.box(s*.18,h/2,-.17,.05,h,.05,mixColor(c,0,.25),3);M.box(s*.18,.52,.18,.05,1.04,.05,mixColor(c,0,.25),3)}for(const y of [.68,.86])M.box(0,y,.18,.38,.09,.035,c,3);if(coussin!==null)M.box(0,h+.03,-.01,.4,.07,.38,coussin,9,{soft:.4})})},
 tabouret(M,x,z,c=0xa9713f,h=.46){stool(M,x,z,c)},
 fauteuil(M,x,z,ry,c,bois=0x5a3626){M.at(x,0,z,ry,()=>{M.box(0,.27,0,.86,.26,.8,c,9,{soft:.4});M.box(0,.46,-.04,.66,.13,.62,mixColor(c,0xffffff,.12),9,{soft:.5});M.box(0,.84,.34,.84,.86,.17,c,9,{rx:.12,soft:.4});for(const s of [-1,1]){M.box(s*.43,.5,.0,.15,.4,.78,mixColor(c,0,.12),9,{soft:.4});M.ball(s*.43,.71,-.36,.085,.085,.08,mixColor(c,0,.12),9,8);M.cyl(s*.34,.07,-.3,.04,.03,.14,bois,3,6)}})},
 etagere(M,x,y,z,ry,w,n,pas,fn,c=0x8a5a34,p=.3){M.at(x,y,z,ry,()=>{for(let k=0;k<n;k++){M.box(0,k*pas,0,w,.045,p,c,3);fn(k,k*pas+.024)}for(const s of [-1,1])M.box(s*(w/2+.02),(n-1)*pas/2,0,.045,(n-1)*pas+.12,p,mixColor(c,0,.22),3)})},
 tapis(M,x,z,w,d,L,ry=0){tapis8(M,x,z,w,d,L,{ry,ep:.034})},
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
interieurs7.fil={w:9.6,d:7.2,h:3.6,zoom:7.4,sol:['lames',0xb98a5a,.46],lampes:[[2.9,1.2,1.9,12,true],[-.6,2.6,-.2,14]],feux:[[3.2,.2,2.72,.95]],
 mur:{fond:[0xe9d8c4,1],genre:'tentures',lés:[0x7a2a8c,0x8c3f9e,0xe9c46a,0x5f1f70,0xf0e2cc],bois:0x4a2a3a,porche:0x4a2a3a},
 blocs:[[-.7,-.1,3.0,1.3],[3.2,3.05,2.3,1.1],[-3.7,2.35,1.5,2.0],[-.4,3.2,3.2,.7],[-4.2,-1.4,.9,1.7]],ronds:[[1.75,-1.9,.34],[2.7,-1.35,.34],[-2.5,-2.4,.32],[4.05,-.9,.4],[1.35,1.45,.25]],
 places:{odile:[[-.55,.92,0,'coud'],[1.0,.3,PI/2+.5,'polit']],aldric:[[-3.2,-1.35,PI/2,'cherche'],[-1.9,-.95,PI-.4,'range']]},lits:{odile:meubler.couche(-3.45,2.35,0,.76),aldric:meubler.couche(-4.0,2.35,0,.76)},drap:{odile:0x8a35a0,aldric:0xe2572f},
 regards:[['Le mur de bobines',-.4,2.35,'Deux cent quarante fils, rangés par couleur. Quelqu\u2019un a glissé un vert parmi les rouges. Une étiquette dit : « Rouge. Fais-moi confiance. A. »'],['La cape sur le mannequin',1.9,-1.15,()=>'Une cape presque finie. Au dos, à la craie : « '+knightName(purse.name)+', si l\u2019on gagne encore. »'],['La courtepointe',-2.6,1.5,'Un carré par année de mariage. Vingt et un carrés. Le septième est à l\u2019envers : « On ne se parlait plus. On l\u2019a gardé. »']],
 murs:{est:(M,L)=>{craft.window(M,1.5,2.0,1.1,1.5,dice(41),{lit:true,frame:0x4a2a3a});M.at(-1.5,1.9,-.12,0,()=>{M.box(0,0,0,1.5,1.7,.05,0xf6ead0,9);const C=[0xc52323,0x2f8f6a,0x1f4d9c,0xf0b43c,0x7a2a8c,0xe0702f];C.forEach((c,i)=>{const x=-.46+(i%3)*.46,y=.42-floor(i/3)*.78;M.box(x,y,-.03,.36,.42,.02,c,9);M.box(x,y-.3,-.03,.32,.09,.012,0xffffff,9);for(let k=0;k<3;k++)M.box(x-.08+k*.08,y-.3,-.04,.05,.03,.004,0x3a2a30)})})},
  ouest:(M,L)=>{craft.window(M,-.1,2.1,.9,1.2,dice(42),{lit:true,frame:0x4a2a3a})},sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.0,1.95,1.2,1.4,dice(43+s),{lit:true,cols:3,frame:0x4a2a3a})}},
 meuble(M,r,g){
  meubler.table(M,-.7,-.1,0,2.9,1.2,.82,0xc99a5f,0x5a3626);craft.cloth(M,(u,v)=>{const x=mix(-1.7,.35,u),d=v<.62?mix(.42,-.62,v/.62):-.64-.02*sin(u*14),y=v<.62?.832+.012*sin(u*9+v*7):mix(.83,.05,(v-.62)/.38);return [x,y,d-.1+(v>.95?-.12*(v-.95)*20:0)]},{lanes:8,down:9,colors:[0x1f4d9c,0x24559f],sway:()=>0});craft.cloth(M,(u,v)=>[mix(-1.45,.1,u),v<.62?.838:mix(.836,.12,(v-.62)/.38),(v<.62?mix(.4,-.62,v/.62):-.655)-.1],{lanes:1,down:5,colors:[0xf0c04a],sway:()=>0})
  M.at(.5,.83,-.05,.5,()=>{for(const s of [-1,1]){M.box(s*.03,.012,-.12,.035,.014,.34,0xdfe8f4,4,{ry:s*.13});rond5(M,s*.06,.012,.13,.05,.012,0x3a2a30,9)}});for(let i=0;i<5;i++)M.cyl(.35+i*.1,.86,.32-.03*(i%2),.018,.018,.09,[0xffffff,0xf0b43c,0xe0608a,0x8fc7e8,0xffffff][i],0,6,{rx:PI/2,ry:i});M.lathe(.62,.83,.3,[[.09,0],[.11,.05],[.08,.06]],0xc52323,9,10);for(let i=0;i<8;i++)M.cyl(.62+.05*sin(i),.92,.3+.05*cos(i),.003,.003,.09,0xd8e2f0,4,3);M.box(-.35,.845,.34,.5,.01,.36,0xf3e2bd,0,{ry:.2})
  M.box(-.4,1.55,3.42,3.3,2.5,.1,0x5a3040,11);for(let j=0;j<8;j++){M.box(-.4,.5+j*.29,3.34,3.2,.02,.12,0x7a4a5a,3);for(let i=0;i<20;i++){const u=i/19,c=new T.Color().setHSL((.76+u*.92+j*.012)%1,.62,.3+.045*j).getHex();M.cyl(-1.87+i*.155,.58+j*.29,3.31,.046,.046,.15,i===14&&j===3?0x2f8f6a:c,9,6)}}M.box(-.4,.3,3.2,3.3,.5,.55,0x6a3a4a,11);for(let i=0;i<4;i++){M.box(-1.6+i*.8,.3,2.91,.7,.36,.03,0x8a5464,11);M.ball(-1.6+i*.8,.32,2.88,.03,.03,.03,brass,4,6)}
  M.at(-4.15,0,-1.4,-PI/2,()=>{for(const s of [-1,1]){M.box(s*.72,.95,.28,.1,1.9,.1,0x6a4027,3);M.box(s*.72,.48,-.3,.1,.96,.1,0x6a4027,3);M.box(s*.72,.92,0,.08,.08,.72,0xb07a45,3)}M.box(0,1.85,.28,1.6,.11,.11,0xb07a45,3);M.cyl(0,.92,-.3,.065,.065,1.4,0xb07a45,3,9,{rz:PI/2});for(let i=0;i<22;i++)M.strand([[-.58+i*.055,1.8,.28],[-.58+i*.055,.95,-.28]],()=>.005,0xf6ead0,0,3);for(let i=0;i<8;i++)M.box(0,.98+i*.058,-.255+i*.046,1.22,.066,.012,[0xc52323,0xe2572f,0x9a2a4a][i%3],9,{rx:.68});M.box(0,1.45,.1,1.34,.07,.05,0x6a4027,3);M.box(0,.7,-.32,1.22,.36,.014,0xe2572f,9)})
  meubler.lit(M,-3.72,2.35,0,{w:1.55,l:2.0,c:0xf0e2cc,bois:0x5a3040,tete:1.3,pied:.7});for(let j=0;j<4;j++)for(let i=0;i<5;i++)M.box(-4.32+i*.3,.592,1.62+j*.3,.28,.02,.28,i===1&&j===1?0xd9cfc0:pick([0x7a2a8c,0xf0b43c,0xe2572f,0x2f7391,0xf6ead0,0x2f8f6a],i*3+j*2),9);for(const s of [-1,1])for(const q of [-1,1])M.box(-3.72+s*.8,1.35,2.35+q*1.0,.07,2.7,.07,0x5a3040,3);M.box(-3.72,2.7,2.35,1.75,.08,2.15,0x5a3040,3);meubler.rideau(M,-2.92,2.64,2.85,-PI/2,.9,2.3,[0x8c3f9e,0x7a2a8c]);for(let i=0;i<8;i++)M.sheet([[-4.55+i*.21,2.66,1.27],[-4.34+i*.21,2.66,1.27],[-4.445+i*.21,2.45,1.26]],i%2?0xf0c04a:0x7a2a8c,9)
  meubler.atre(M,3.2,3.2,0,{c:0xd9c0b0,linteau:0x4a2a3a});for(let i=0;i<3;i++)M.at(2.6+i*.42,1.41,2.98,0,()=>{M.box(0,.045,0,.14,.09,.24,iron,4,{taper:.2});tube5(M,[[0,.09,.08],[0,.17,.05],[0,.17,-.06],[0,.09,-.08]],.014,0x8a5a34,3,5)});const buste=(x,z,ry,c,c2,h=1)=>M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.strand([[0,.3,0],[.2*sin(i*2.1),.02,.2*cos(i*2.1)]],()=>.02,0x5a3626,3,5);M.cyl(0,.5,0,.025,.025,.6,0x5a3626,3,6);M.lathe(0,.78*h,0,[[.12,0],[.2,.06],[.16,.24],[.21,.46],[.12,.6],[.055,.66]],0xe9d7b0,9,13);M.ball(0,1.5*h,0,.045,.045,.045,0x5a3626,3,7);M.lathe(0,.42*h,0,[[.4,0],[.33,.42],[.25,.8],[.12,.98]],c,9,14,{arc:PI*1.35,from:PI*.33});M.lathe(0,.41*h,0,[[.408,0],[.398,.07]],c2,9,14,{arc:PI*1.35,from:PI*.33})})
  buste(1.75,-1.9,PI-.5,wares.cape.items[purse.worn.cape].main,0xf0c04a);buste(2.7,-1.35,PI-.9,0x2f8f6a,0xf6ead0,.96);buste(-2.5,-2.4,PI+.6,0xe0608a,0xffffff,.9);M.at(4.05,0,-.9,0,()=>{M.cyl(0,.95,0,.03,.04,1.9,0x5a3626,3,7);for(let i=0;i<5;i++){const v=i*1.3,y=1.05+i*.2;tube5(M,[[0,y,0],[.28*sin(v),y+.12,.28*cos(v)]],.018,0x5a3626,3,5);M.ball(.3*sin(v),y+.2,.3*cos(v),.15,.08,.15,[0xc52323,0x7a2a8c,0xf0b43c,0x2f7391,0x2f8f6a][i],9,9)}})
  meubler.poutres(M,[-1.4,1.3],3.6,9.5,0x4a2a3a);[[-1.2,0xf0c04a,0xe9d8a0],[.6,0x8c3f9e,0xb06fc0],[2.3,0xe2572f,0xf08a5a]].forEach(([x,c,c2])=>craft.cloth(M,(u,v)=>[x+mix(-.32,.32,u),3.42-.55*sin(PI*v),mix(-1.4,1.3,v)],{lanes:2,down:9,colors:[c,c2],sway:()=>.006}));craft.basket(M,1.35,0,1.45,g,(x,y,z)=>{for(let i=0;i<8;i++)M.ball(x+.1*sin(i*2.4),y+.04*(i%3),z+.1*cos(i*2.4),.09,.07,.09,pick([0x7a2a8c,0xf0b43c,0xe2572f,0x2f7391,0xf6ead0],i),9,7)});meubler.tapis(M,1.6,.2,2.5,1.7,[0xf0c04a,0x7a2a8c,0xf0e2cc],.12);meubler.chaise(M,.55,1.15,.3,0x5a3040,0xf0c04a);meubler.falot(M,-.7,2.55,-.1,1.1)}}
interieurs7.craie={w:9.0,d:6.6,h:3.2,zoom:7.1,sol:['dalles',0xb9ada0,.9,0xa99c90],lampes:[[0,2.4,.2,15],[-3.1,1.2,2.3,9,true]],
 mur:{fond:[0xc9bcaa,2],genre:'pierres',bois:0x5a4a44,porche:0x5a4a44},
 blocs:[[0,1.0,2.6,1.1],[3.6,1.75,1.2,2.2],[-3.55,1.65,1.4,2.3],[3.2,-2.6,1.8,.6],[-.05,2.95,1.1,.7]],ronds:[[-2.6,-2.3,.4],[-1.5,2.7,.35]],
 places:{garde1:[[1.35,.02,PI*.12,'garde'],[2.5,-1.75,PI,'consigneDebout']],garde2:[[-1.05,.12,.25,'accoude'],[-2.4,.6,-PI/2,'somnoleDebout']]},lits:{garde1:meubler.couche(3.6,1.75,0,.74),garde2:meubler.couche(-3.55,1.65,0,.76)},drap:{garde1:0x2f66c4,garde2:0xb52a2a},
 regards:[['La ligne de craie',.0,-1.6,'Une ligne blanche, tracée au cordeau. Elle monte sur la table, sur le mur et sur le pain. À droite, quelqu\u2019un a dessiné une petite porte, et écrit : « Toc toc. »'],['Le mur des pavés',2.5,-1.7,'Mille deux cent six bâtons, par paquets de cinq. En dessous, d\u2019une autre main : « Mille deux cent sept. Je t\u2019aime bien quand tu recomptes. E. »'],['L\u2019étagère d\u2019Eudes',-2.6,-1.55,'Un casque, une fougère dans le casque, une chaussette, une demi-brioche datée d\u2019avant-hier. Et une médaille de bravoure, qui sert à caler le tout.']],
 murs:{nord:(M,L)=>{M.box(0,1.6,-.03,.07,3.0,.02,0xffffff);M.at(2.3,1.95,-.06,0,()=>{for(let i=0;i<5;i++){M.box(-.9+i*.45,0,0,.4,.05,.26,0x6a5a50,3);M.ball(-.9+i*.45,.17,-.04,.13,.15,.13,0xc3ccdb,4,11);M.lathe(-.9+i*.45,.06,-.04,[[.2,-.02],[.19,0],[.13,.03]],0xc3ccdb,4,13)}});craft.banner(M,-1.2,2.7,.7,1.0,0xb52a2a,m=>craft.sun(m,.42));M.at(-2.4,1.75,-.05,0,()=>meubler.cadre(M,0,0,0,.8,.62,0x8a5a34,0xe9d8a8,z=>{craft.brioche(M,0,-.22,z-.02,2.0)}),{rz:.16})},
  est:(M,L)=>{craft.window(M,-1.7,2.0,.9,1.2,dice(52),{lit:true,stone:true});for(let j=0;j<4;j++)for(let i=0;i<9;i++){const x=.2+i*.27,y=2.35-j*.3;for(let k=0;k<4;k++)M.box(x+k*.04,y,-.05,.012,.17,.01,0xffffff);M.box(x+.06,y,-.055,.19,.012,.01,0xffffff,0,{rz:.6})}},
  ouest:(M,L)=>{craft.window(M,1.6,2.0,.9,1.2,dice(53),{lit:true,stone:true});M.at(-1.2,1.7,-.12,0,()=>{for(let i=0;i<3;i++)M.at(-.5+i*.5,.3-.05*i,0,0,()=>{M.cyl(0,0,-.05,.02,.02,.14,oak,3,5,{rx:PI/2});M.sheet([[-.14,.02,-.1],[.14,.02,-.1],[.17,-.5,-.12],[-.12,-.62,-.12]],[0xb52a2a,0xf6ead0,0x7a8a5a][i],9)})})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.8,1.95,1.0,1.2,dice(54+s),{lit:true,stone:true})}},
 meuble(M,r,g){
  const bleu=0x2f66c4,rouge=0xb52a2a
  M.box(0,.018,-.95,.075,.02,4.6,0xffffff);M.box(0,.018,2.75,.075,.02,1.0,0xffffff)
  meubler.table(M,0,1.0,0,2.5,1.0,.78,0xb98a58,0x5a4a44);M.box(0,.787,1.0,.07,.012,1.0,0xffffff);M.lathe(.75,.785,.85,[[.04,0],[.13,.01],[.15,.03]],0xf6ead0,4,14);M.box(1.0,.795,.85,.025,.012,.26,0xd8e2f0,4);M.box(.52,.795,.85,.025,.012,.26,0xd8e2f0,4);M.box(.75,.8,.6,.24,.02,.12,bleu,9);M.lathe(.4,.785,1.25,[[.05,0],[.055,.12],[.05,.12]],0x8a94ab,4,10);craft.loaf(M,.0,.785,1.2,0,1.2);M.box(0,.97,1.2,.022,.03,.24,0xffffff)
  M.lathe(-.6,.785,.8,[[.04,0],[.16,.02],[.19,.05]],0xd9b795,4,14,{rz:.05});craft.brioche(M,-.62,.8,.8,1.0);craft.brioche(M,-.95,.785,1.15,.85);const m=dice(9);for(let i=0;i<26;i++)M.box(-.2-m(.95),.79,.62+m(.72),.018,.012,.016,i%2?0xf2dcae:0xc98a48,0,{ry:i});M.lathe(-1.05,.785,.75,[[.06,0],[.065,.15],[.06,.15]],0xb98350,3,9,{rz:1.35});M.sheet([[-1.1,.79,1.42],[-.7,.79,1.45],[-.75,.5,1.53],[-1.15,.42,1.53]],0xf6ead0,9)
  meubler.lit(M,3.6,1.75,0,{w:1.0,l:2.0,c:bleu,bois:0x5a5a68,tete:1.05,pied:.6});M.box(3.6,.59,.95,.34,.05,.34,0xf6ead0,9);for(let i=0;i<4;i++)for(const s of [-1,1])M.lathe(2.55+i*.0+s*.09,0,2.95-i*.28,[[.055,0],[.05,.12],[.062,.27]],0x2f2622,4,9);meubler.coffre(M,3.6,.35,0,.86,0x3a5a8a,0xc3ccdb);M.at(3.2,0,-2.75,PI,()=>{M.box(0,.25,.06,1.7,.1,.16,oak,3);M.box(0,1.5,.06,1.7,.1,.12,oak,3);for(let i=0;i<4;i++){const x=-.6+i*.4;M.cyl(x,1.15,-.02,.022,.022,2.2,0x7a4d2c,3,7);M.lathe(x,2.24,-.02,[[.05,0],[.04,.1],[0,.36]],0xd6e2f0,4,4);M.sheet([[x+.01,2.26,-.05],[x+.01,2.12,-.33],[x+.01,1.9,-.31],[x+.01,2.02,-.05]],0xd6e2f0,4)}});meubler.tapis(M,2.3,.3,.9,1.4,[bleu,0xf6ead0,bleu]);M.at(2.55,0,-.55,0,()=>{M.box(0,.02,0,.5,.03,.5,0xf6ead0,9)})
  meubler.lit(M,-3.55,1.65,.05,{w:1.15,l:2.0,c:rouge,bois:0x8a5a34,tete:1.05,pied:.6,defait:true});M.at(-2.6,0,-2.3,0,()=>{M.box(0,.4,0,.62,.05,.5,0xa9713f,3,{rz:.06});for(const s of [-1,1])for(const q of [-1,1])M.box(s*.25,.2,q*.18,.05,.4,.05,0x8a5a34,3);M.lathe(-.08,.44,0,[[.05,.0],[.14,.07],[.16,.17],[.25,.2]],0x9aa4b2,4,13);for(let i=0;i<9;i++){const v=i*.7;tube5(M,[[-.08,.58,0],[-.08+.2*sin(v),.82+.05*(i%2),.2*cos(v)],[-.08+.34*sin(v),.72,.34*cos(v)]],u=>.03*(1-.9*u),i%2?0x5f8f3f:0x7dab49,6,4)}M.ball(.2,.46,.08,.05,.06,.012,0xffc84a,4,8)});M.at(-1.5,0,2.7,0,()=>{for(let i=0;i<9;i++)M.ball(.2*sin(i*2.4),.1+.09*(i%4),.18*cos(i*2.4),.2,.11,.18,[0xb52a2a,0xf6ead0,0x7a8a5a,0x5a4a3a][i%4],9,8,{bump:.12})});meubler.chaise(M,1.0,1.85,0,0x8a5a34,bleu);M.at(-1.2,.24,2.0,.5,()=>meubler.chaise(M,0,-.24,0,0x8a5a34,rouge),{rz:1.5});for(const [x,z,q] of [[-2.2,-.4,.3],[-1.7,.2,1.6],[-2.9,-.9,2.4]])M.at(x,.03,z,q,()=>{M.ball(0,.02,0,.055,.03,.13,0x7a8a5a,9,7);M.ball(.05,.02,-.11,.05,.03,.07,0x7a8a5a,9,6)});M.at(-2.1,.0,-1.2,.7,()=>{M.lathe(0,.05,0,[[.05,-.02],[.048,.12],[.06,.22]],0x3a2a22,4,9,{rz:1.45})});for(let i=0;i<14;i++)M.box(-2.8+m(1.9),.02,-.2-m(1.7),.03,.012,.024,0xe9cf9c,0,{ry:i})
  for(const s of [-1,1])M.box(-.16+s*.12,.02,-1.35,.02,.012,.42,0xffffff);M.box(-.16,.02,-1.56,.26,.012,.02,0xffffff);M.ball(-.09,.022,-1.3,.02,.006,.02,0xffffff,0,6)
  M.at(-.05,0,2.95,0,()=>{M.box(0,.1,0,.9,.2,.62,limestone,10);for(const s of [-1,1])M.box(s*.2+.05,.72,0,.4,1.04,.52,s>0?bleu:rouge,4,{soft:.1});M.cyl(.05,2.2,0,.08,.08,1.9,iron,4,9);M.box(.05,.5,-.27,.34,.28,.03,iron,4);M.box(.05,.5,-.29,.26,.18,.01,0xff8a2a,0,{glow:-1.3});M.box(.05,1.27,0,.92,.07,.62,iron,4)})
  meubler.poutres(M,[-1.6,1.5],3.2,8.9,0x5a4a44);meubler.lustre(M,0,2.42,.2,.5,6,0x5a4a44)}}
interieurs7.plumes={w:7.8,d:7.6,h:4.6,zoom:8.0,sol:['tomettes',0xc98a5a],lampes:[[-2.6,1.2,2.2,11,true],[.6,3.2,-.6,16]],
 mur:{fond:[0xdfe6c4,1],genre:'planches',bas:[0x6d9a78,11,1.1],bois:0x6a7f4a,bois2:0xe8e2b0,pas:.46,porche:0x5a6a3a},
 blocs:[[-2.75,2.95,1.1,1.0],[2.85,2.35,1.5,2.1],[-3.3,-1.0,.8,1.8]],ronds:[[.55,1.5,.62],[-1.35,-1.75,.42],[2.55,-2.1,.4],[.6,-.55,.3],[-1.9,1.5,.4]],
 places:{basile:[[-.5,.55,-.5,'oiseau'],[-2.35,-1.0,PI/2,'range'],[1.45,-1.2,PI-.4,'regardeHaut']]},lits:{basile:meubler.couche(-1.2,2.5,-PI/2-.0,1.92)},drap:{basile:0x2f8f6a},
 regards:[['La Générale',2.2,.95,'Une poule rousse, énorme, au milieu du lit. Elle te regarde comme on regarde un locataire. Basile dort dans le hamac depuis trois ans.'],['Les cages ouvertes',-1.2,-1.1,'Douze cages, douze portes décrochées. Sur chacune, une étiquette : « Sorti. Rentre pour la soupe. »'],['La couveuse',-2.1,2.2,'Un \u0153uf bleu sur un coussin, près du poêle. Une pancarte : « Ne pas parler fort. Ne pas parler politique. »']],
 murs:{nord:(M,L)=>{craft.window(M,-2.2,2.5,1.1,1.6,dice(61),{lit:true,frame:0x5a6a3a,arch:true});for(let i=0;i<5;i++){const x=.1+(i%3)*.95,y=2.1+floor(i/3)*1.0+.15*(i%2);M.at(x,y,-.2,0,()=>{M.box(0,0,0,.34,.36,.3,[0xb98a5a,0x2f8f6a,0xf0a03c,0xe2572f,0x4f9fd8][i],11);for(const s of [-1,1])M.box(s*.12,.24,0,.32,.04,.38,0x7a4a2c,3,{rz:-s*.7});M.cyl(0,-.02,-.155,.07,.07,.01,0x1c1418,0,10,{rx:PI/2});M.cyl(0,-.14,-.2,.012,.012,.12,oak,3,5,{rx:PI/2});if(i%2===0)meubler.oiseau(M,0,-.13,-.22,0,[0x4f9fd8,0,0xd8587a,0,0xf0b43c][i],.8)})}},
  est:(M,L)=>{craft.window(M,1.7,2.4,1.0,1.4,dice(62),{lit:true,frame:0x5a6a3a});M.at(-1.4,2.6,-.1,0,()=>meubler.cadre(M,0,0,0,1.0,.76,0xc98a3c,0xcfe3ee,z=>{meubler.oiseau(M,-.18,-.28,z-.06,.8,0xe2572f,1.5);meubler.oiseau(M,.24,-.3,z-.06,-.7,0x4f9fd8,1.3)}))},
  ouest:(M,L)=>{craft.window(M,-1.9,2.4,1.0,1.4,dice(63),{lit:true,frame:0x5a6a3a});meubler.etagere(M,1.1,1.55,-.18,0,1.7,3,.46,(k,y)=>{for(let i=0;i<6;i++)M.lathe(-.68+i*.27,y,0,[[.085,0],[.095,.05],[.09,.22],[.06,.26]],[0xf0d27a,0xc98a4a,0xe8e2b0,0x8a5a34,0xd9b05a,0x6a4a3a][(i+k*2)%6],4,10)},0x8a6a3a,.26)},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.6,2.1,.95,1.4,dice(64+s),{lit:true,frame:0x5a6a3a})}},
 meuble(M,r,g){
  const B=(x,y,z,ry,c,s)=>meubler.oiseau(M,x,y,z,ry,c,s)
  const x0=.55,z0=1.5,br=(P,r0,c=0x7a5a3a)=>M.strand(P,u=>r0*(1-.72*u),c,grain.ecorce,8);M.strand([[x0,-.05,z0],[x0-.05,1.1,z0+.05],[x0+.12,2.2,z0],[x0,3.3,z0-.1],[x0+.1,4.5,z0-.15]],u=>.34-.18*u,0x7a5a3a,grain.ecorce,10);for(let i=0;i<5;i++){const v=i*1.26;M.strand([[x0+.2*sin(v),.32,z0+.2*cos(v)],[x0+.42*sin(v),.08,z0+.42*cos(v)],[x0+.7*sin(v),-.02,z0+.7*cos(v)]],u=>.12*(1-.8*u),0x7a5a3a,grain.ecorce,6)}
  br([[x0,1.9,z0],[-.7,2.5,1.9],[-1.9,2.75,2.3],[-2.9,3.1,2.4]],.15);br([[x0+.05,2.3,z0],[1.4,2.9,.9],[2.5,3.1,.2],[3.1,3.5,-.5]],.14);br([[x0,2.7,z0-.05],[.1,3.2,.2],[-.5,3.45,-1.2],[-1.2,3.7,-2.2]],.12);br([[x0+.05,3.1,z0],[1.5,3.7,1.9],[2.5,4.1,2.4]],.1);for(const [x,y,z,q] of [[-2.7,3.35,2.3,.62],[-1.4,3.1,2.4,.5],[2.9,3.65,-.3,.66],[1.8,3.35,.5,.52],[-1.0,3.85,-1.9,.6],[-.1,3.65,-.5,.5],[2.3,4.15,2.2,.62],[.6,4.35,1.2,.7],[-.5,4.2,1.5,.5]])futaie.boule(M,x,y,z,q,q*.62,q,x>0?0x7dab49:0x6d9a48,12)
  B(-1.7,2.86,2.22,.6,0x4f9fd8);B(-2.2,2.95,2.3,-.4,0xf0b43c);B(1.5,3.0,.82,-.9,0xd8587a);B(2.2,3.13,.36,-.4,0x2f8f6a);B(-.4,3.5,-1.0,.2,0xe2572f);B(-.75,3.58,-1.5,.9,0xf6ead0,.9);for(const [x,y,z] of [[1.0,2.72,1.1],[-1.1,2.75,2.05]]){M.lathe(x,y,z,[[.08,-.02],[.17,.03],[.18,.08],[.14,.08],[.08,.03]],0x9a7a48,9,11);for(let i=0;i<3;i++)M.ball(x+.05*sin(i*2.1),y+.08,z+.05*cos(i*2.1),.032,.042,.032,i%2?0xf6ead0:0x9fd0d8,0,6)}
  M.at(-2.0,3.98,-1.35,.4,()=>{const n=M.n;M.ball(0,.2,0,.15,.21,.14,0xa9835a,6,10);M.grain(n,3);M.ball(0,.46,-.02,.15,.14,.13,0xc9a274,0,10);for(const f of [-1,1]){M.ball(f*.06,.47,-.13,.045,.045,.02,0xffc83c,0,8);M.ball(f*.06,.47,-.145,.018,.022,.01,ink,0,6);M.lathe(f*.1,.55,-.02,[[.035,0],[0,.09]],0xa9835a,0,5)}M.lathe(0,.43,-.14,[[.02,0],[0,.04]],0xe0a03c,0,5,{rx:-PI/2-.5})});for(const z of [-1.35,.9])M.box(0,4.2,z,7.7,.22,.24,0x5a6a3a,3)
  craft.cloth(M,(u,v)=>[mix(-2.35,-.1,v),2.32-.62*sin(PI*v)+.16*abs(u*2-1)*sin(PI*v),2.5+mix(-.46,.46,u)*(.3+.7*sin(PI*v))],{lanes:7,down:12,colors:[0x2f8f6a,0xf6ead0],sway:()=>0});for(const [a,b] of [[[-2.35,2.32,2.5],[-2.75,3.0,2.42]],[[-.1,2.32,2.5],[.4,2.7,1.7]]])tube5(M,[a,b],.018,0xd9bf8e,9,5);M.at(-1.3,0,1.85,0,()=>{for(const s of [-1,1])M.box(s*.2,1.0,0,.05,2.05,.05,0xa9713f,3,{rx:.0});for(let i=0;i<6;i++)M.cyl(0,.25+i*.32,0,.018,.018,.42,0xb98350,3,5,{rz:PI/2})},{rx:.22})
  meubler.lit(M,2.85,2.35,0,{w:1.35,l:2.05,c:0xf0a03c,bois:0x7a5a34,tete:1.35});M.at(2.75,.6,2.0,.35,()=>{const c=0xb5542a;M.ball(0,.24,.05,.3,.26,.36,c,0,14,{bump:.05});M.ball(0,.5,-.24,.13,.17,.13,c,0,11);M.ball(0,.62,-.27,.1,.1,.1,0xc9683a,0,10);for(let i=0;i<4;i++)M.ball(0,.72+.02*(i%2),-.33+.05*i,.022,.045,.03,0xd8322a,0,6);M.lathe(0,.6,-.36,[[.03,0],[0,.08]],0xf0b43c,0,6,{rx:-PI/2-.15});M.ball(0,.53,-.37,.025,.045,.02,0xd8322a,0,6);for(const s of [-1,1]){M.ball(s*.07,.64,-.34,.018,.02,.012,ink,0,6);M.ball(s*.27,.26,.06,.07,.16,.24,0x9a4422,0,9);M.box(s*.065,.675,-.345,.06,.012,.02,0x5a2410,0,{rz:-s*.35})}for(let i=0;i<5;i++)M.ball((i-2)*.05,.42+.03*(i%2),.4,.05,.16,.05,i%2?0x7a3418:0x4a2a22,0,6,{rx:.5});M.ball(0,.05,.03,.38,.09,.42,0xf6ead0,9,11)})
  meubler.poele(M,-2.75,3.05,0,0x6d9a78,4.6);M.at(-1.95,0,2.75,0,()=>{});M.at(-1.9,0,1.5,0,()=>{M.cyl(0,.3,0,.26,.3,.6,0xa9713f,3,12);M.ball(0,.64,0,.28,.09,.28,0xc52323,9,12);M.ball(0,.76,0,.085,.115,.085,0x7fc4e8,4,11);for(let i=0;i<6;i++)M.ball(.05*sin(i*2.2),.74+.03*(i%3),-.06+.01*i,.012,.012,.006,0x5f8fb0,0,4)});for(let k=0;k<2;k++)M.at(-1.35,k*.82,-1.75,.3+k*.5,()=>{const c=k?0xf0c04a:0xc98a3c;M.lathe(0,.42,0,[[.36,0],[.37,.05]],oak,3,14);for(let i=0;i<13;i++){const v=i*tau/13;if(i===3||i===4)continue;M.cyl(.34*sin(v),.75,.34*cos(v),.009,.009,.62,c,4,4)}M.lathe(0,1.05,0,[[.35,0],[.26,.16],[.03,.28]],c,4,13);M.sheet([[.2,.5,-.42],[.46,.5,-.62],[.46,1.0,-.62],[.2,1.0,-.42]],c,4);if(!k){M.cyl(0,.2,0,.05,.07,.42,oak,3,7);M.lathe(0,0,0,[[.3,0],[.1,.08]],oak,3,10)}})
  M.at(2.55,0,-2.1,0,()=>{M.lathe(0,0,0,[[.26,0],[.1,.08],[.07,.55],[.12,.66]],0xd9c3a2,2,12);M.lathe(0,.66,0,[[.1,0],[.4,.1],[.42,.16],[.36,.13]],0xe6d2b0,2,16);M.disc(0,.79,0,.37,0x7fc4dc,0,16);B(.3,.8,.12,-1.2,0xf0b43c,.9);B(-.16,.77,-.1,.6,0x4f9fd8,.9)});tube5(M,[[.6,4.2,-.65],[.45,1.75,-.55]],.01,0xd9bf8e,9,3);tube5(M,[[.6,4.2,-.65],[.78,1.75,-.55]],.01,0xd9bf8e,9,3);M.cyl(.61,1.74,-.55,.022,.022,.46,oak,3,6,{rz:PI/2});B(.52,1.76,-.55,.2,0xe2572f);B(.72,1.76,-.55,-.3,0xd8587a);M.lathe(.6,0,-.55,[[.24,0],[.27,.04],[.25,.05]],0xb9603c,0,13);for(let i=0;i<16;i++)M.ball(.6+.17*sin(i*2.4),.055,-.55+.17*cos(i*2.4),.018,.012,.018,i%3?0xf0d27a:0x6a4a3a,0,4)
  M.at(-3.3,0,-1.0,-PI/2,()=>{meubler.table(M,0,0,0,1.7,.7,.8,0xb98a4c,0x5a6a3a);craft.basket(M,-.5,.8,0,g,(x,y,z)=>{for(let i=0;i<10;i++)M.ball(x+.1*sin(i*2.4),y,z+.1*cos(i*2.4),.035,.03,.035,0xe8762c,0,5)});for(let i=0;i<4;i++)plume5(M,[.1+i*.05,.86,.0],.3,-.2+.1*i,.3-.2*i,[0x2f8f6a,0xe2572f,0x4f9fd8,0xf0b43c][i],0xffffff,.035);M.lathe(.18,.8,0,[[.05,0],[.07,.05],[.05,.13]],0x3f7f8f,4,10);M.box(.52,.82,-.05,.34,.03,.26,0x7d2b25,9,{ry:.2});M.box(.52,.84,-.05,.3,.02,.23,0xfff3d6,0,{ry:.2})});meubler.rond(M,-.2,-.6,1.5,[0xc9a05a,0xe8e2b0,0x6d9a78]);const w=dice(15);for(let i=0;i<22;i++)plume5(M,[w(-3,3),.03,w(-3,1)],.14,-PI/2+.1,w(tau),[0x4f9fd8,0xf0b43c,0xe2572f,0xf6ead0,0x2f8f6a][i%5],0xffffff,.02)}}
metiers.consigneDebout=(Q,n,T)=>{mainG(Q,-.12,1.15,-.36);mainD(Q,mix(.02,.2,cadence(T,1.4)),1.2,-.42);coudes(Q,.8,-.5,.3);Q.trx=.02;Q.try=.12;Q.sourcil=-.2}
//@@ foyers.js
'use strict'
const L8=meubler.couche
interieurs7.feu={w:9.8,d:7.6,h:3.5,zoom:7.6,sol:['tomettes',0xb5684a],lampes:[[.2,1.3,2.0,15,true],[-.4,2.6,-.6,12]],feux:[[.2,.3,2.75,1.35],[-.25,.3,2.85,.8]],
 mur:{fond:[0xc98a68,7],genre:'pierres',bas:[0x8a7a72,2,.9],bois:0x4a3630,porche:0x4a3630},
 blocs:[[.2,3.1,2.9,1.3],[1.6,-.35,2.0,1.0],[4.35,1.6,.9,2.1],[-4.4,.9,.8,2.6],[-3.6,2.9,1.7,1.4],[3.4,2.95,1.6,1.2]],ronds:[[-2.6,-1.1,.55],[-3.7,-2.6,.55],[3.6,-2.4,.7]],
 places:{garin:[[2.95,-.35,PI/2,'consigne',.495],[1.45,1.75,PI-.1,'souffle']],jehanne:[[-2.6,-.2,.0,'cruche'],[-3.55,.9,-PI/2,'range']],milo:[[-.6,-1.3,PI-.5,'danse'],[.1,.3,.2,'cloche']]},lits:{garin:L8(3.3,2.95,-PI/2,.74),jehanne:L8(-3.5,2.95,PI/2,.74),milo:L8(3.7,-2.35,PI/2,.62)},drap:{garin:0x4a4f60,jehanne:0xb9603c,milo:0xd8322a},
 regards:[['La table-enclume',1.5,-1.35,'On dîne sur une enclume. Le pain rebondit un peu. Dessous, gravé tout petit : « Le fer refroidit, la soupe aussi. Reste. » C\u2019est l\u2019écriture de Garin.'],['Le tour de Jehanne',-1.6,-1.2,'Un bol en cours. Deux empreintes de pouce au fond : un grand, un petit. L\u2019étiquette dit : « Milo, trois ans. »'],['Le château de Milo',2.7,-1.7,()=>'Un lit fortifié. Sur le pont-levis : « Entrée interdite, sauf '+prenom7()+' et les gâteaux. »']],
 murs:{ouest:(M,L)=>{for(let j=0;j<3;j++)for(let i=0;i<7;i++)M.at(-1.9+i*.5+(j%2)*.2,1.5+j*.5,-.1,0,()=>craft.plate(M,0,0,0,.17+.02*((i+j)%2),pick([0x3f7f8f,0xd9b04a,0xb9603c,0x4f8f6a,0xf0dcb4],i+j*2),pick([0xf6ead0,0x5a3020,0x2f5f8a],i+j),{rx:-PI/2+.1}))},
  est:(M,L)=>{M.box(-.2,2.2,-.12,3.4,.1,.12,0x4a3630,3);for(let i=0;i<9;i++){const x=-1.7+i*.4;M.cyl(x,1.85,-.16,.018,.018,.62,i%3?0x7a4d2c:iron,3,5);if(i%3===0)for(const s of [-1,1])M.box(x+s*.035,1.5,-.16,.022,.2,.02,iron,4,{rz:s*.3});else M.box(x,1.54,-.16,.16,.1,.1,i%2?0x6b7590:0x8a94ab,4)}for(let i=0;i<5;i++)M.at(-1.4+i*.75,2.75,-.12,0,()=>{const p=[];for(let k=0;k<=9;k++){const v=-2.3+4.6*k/9;p.push([.13*sin(v),.13*cos(v),0])}tube5(M,p,.024,0x6b7389,4,5)})},
  nord:(M,L)=>{craft.window(M,-3.4,2.15,1.0,1.2,dice(71),{lit:true,stone:true});craft.window(M,3.6,2.15,1.0,1.2,dice(72),{lit:true,stone:true})},
  sud:(M,L)=>{craft.window(M,-3.0,1.95,1.0,1.2,dice(73),{lit:true,stone:true});for(let i=0;i<6;i++)M.at(2.0+(i%3)*.7,2.35-floor(i/3)*.6,-.06,0,()=>{M.box(0,0,0,.5,.4,.012,0xfff6e0,0,{rz:.06*(i%3-1)});M.ball(-.06,-.02,-.012,.09,.11,.006,i%2?0x285ce1:0xc52323,0,8);M.box(.1,.0,-.012,.02,.26,.006,0x6b7590,0,{rz:-.5});M.ball(-.06,.12,-.014,.03,.05,.006,0xf0b43c,0,6)})}},
 meuble(M,r,g){
  M.at(.2,0,3.1,0,()=>{M.box(0,.42,0,2.8,.84,1.2,0x9a6a52,7,{fade:.6});M.box(0,.86,-.02,2.95,.09,1.3,0x7a6a62,10);for(const s of [-1,1])M.box(s*1.3,1.4,.05,.26,1.1,1.1,0x9a6a52,7);M.lathe(0,1.9,.06,[[2.05,0],[1.8,.14],[.85,.95],[.62,1.6]],0x9a6a52,7,4,{from:PI/4,sz:.42});M.box(0,1.86,-.55,2.9,.2,.2,0x4a3630,3);M.ball(-.35,.9,-.1,.5,.12,.34,0xff7a2a,0,12,{glow:-1.4});for(let i=0;i<12;i++)M.ball(-.35+.4*sin(i*2.4),.95,-.1+.26*cos(i*2.4),.075,.055,.07,i%3?0x3a2a2a:0xffb04a,0,6,{glow:i%3?0:-1.6});M.ball(.75,.86,.05,.5,.62,.5,0xb5684a,7,13,{cap:PI*.52});M.ball(.75,1.02,-.44,.17,.16,.05,0x1c1012,0,9);M.ball(.75,.98,-.47,.12,.07,.03,0xff8a2a,0,8,{glow:-1.5});for(let i=0;i<3;i++)craft.jug(M,-1.05+i*.3,1.97,-.5,.5,[0x3f7f8f,0xd9b04a,0xb9603c][i],0xf6ead0)})
  M.at(1.6,0,-.35,0,()=>{M.lathe(0,0,0,[[.42,0],[.38,.07],[.34,.42],[.33,.46]],0x7a5236,3,13);M.box(0,.52,0,.5,.12,.34,0x565e72,4,{soft:.2});M.box(0,.64,0,1.95,.13,.62,0x6b7389,4,{soft:.12});M.lathe(-.98,.64,0,[[.2,0],[.17,.12],[.05,.4],[0,.44]],0x6b7389,4,10,{rz:PI/2,sx:.33});M.box(0,.712,0,1.9,.012,.9,0xb07a45,11);for(const [x,z,c] of [[-.55,.14,0x3f7f8f],[.1,-.2,0xd9b04a],[.62,.12,0xb9603c]]){M.lathe(x,.72,z,[[.05,0],[.12,.03],[.14,.08],[.12,.08]],c,4,12);M.disc(x,.775,z,.12,0xc98a3c,0,11)}craft.loaf(M,.35,.72,.25,.4,.95);M.lathe(-.2,.72,.24,[[.06,0],[.07,.13],[.06,.13]],0x8a94ab,4,9)});meubler.tabouret(M,2.95,-.35,0x7a5236);meubler.tabouret(M,.35,-.9,0x9a6a3c);M.at(1.5,0,-1.2,.2,()=>stool(M,0,0,0xb98350))
  M.at(-2.6,0,-1.1,0,()=>{M.lathe(0,.14,0,[[.46,-.05],[.5,0],[.46,.05]],0x9a7a52,3,16);M.disc(0,.19,0,.46,0xa98a5a,3,16);M.cyl(0,.42,0,.05,.06,.5,0x8a6240,3,7);M.cyl(0,.7,0,.27,.27,.06,0xb98a58,3,15);M.lathe(0,.73,0,[[.1,0],[.18,.07],[.2,.16],[.17,.17],[.14,.07]],0xa58a78,0,14);for(const f of [-1,1])M.box(f*.5,.34,0,.07,.68,.07,0x8a6240,3);M.box(-.5,.7,0,.3,.05,.6,0xb98350,3);M.lathe(-.5,.73,-.1,[[.07,0],[.1,.05],[.09,.08]],0xb9603c,0,10);M.ball(-.5,.79,.16,.09,.08,.09,0xa58a78,0,8)});meubler.etagere(M,-4.55,.55,.9,-PI/2,2.5,3,.46,(k,y)=>{for(let i=0;i<7;i++)M.lathe(-1.05+i*.35,y,0,[[.05,0],[.1+.02*(i%2),.05],[.11,.12+.05*(k%2)],[.07,.2],[.09,.24]],pick([0xb9603c,0x3f7f8f,0xd9b04a,0x4f8f6a,0xa85436,0xf0dcb4],i*2+k),i%2?4:0,10)});for(const [x,z,s,c] of [[-3.75,-2.75,1,0xb9603c],[-3.2,-3.05,.75,0x3f7f8f],[-4.2,-2.2,.7,0xc97a4c]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.16,0],[.3,.2],[.36,.55],[.28,.85],[.15,1.0],[.2,1.1],[.17,1.1]],c,0,14);for(const k of [.4,.55])M.lathe(0,k,0,[[.345,-.014],[.36,0],[.345,.014]],0x5a3020,0,14)},{s})
  meubler.lit(M,-3.6,2.95,PI/2,{w:1.15,l:1.9,c:0xb9603c,bois:0x7a4a34});meubler.lit(M,3.4,2.95,-PI/2,{w:1.15,l:1.9,c:0x4a4f60,bois:0x3f3a40});M.box(2.85,.66,2.7,.26,.05,.2,0x7d2b25,9,{ry:.4});M.box(2.85,.69,2.7,.22,.012,.17,0xfff3d6,0,{ry:.4});tube5(M,[[2.7,.7,2.62],[2.92,.74,2.75]],.007,0xf6ead0,0,3)
  M.at(3.75,0,-2.35,PI/2,()=>{M.box(0,.22,0,1.0,.4,1.6,0xa9713f,11);M.box(0,.44,0,.9,.1,1.5,0xf6ead0,9);M.box(0,.5,-.2,.92,.08,1.0,0xd8322a,9);M.ball(0,.55,.6,.3,.09,.16,0xffffff,9,10);for(const s of [-1,1])for(const q of [-1,1]){M.cyl(s*.52,.55,q*.82,.15,.15,1.1,0xd9b27a,11,11);for(let i=0;i<5;i++){const v=i*tau/5;M.box(s*.52+.13*sin(v),1.15,q*.82+.13*cos(v),.08,.11,.06,0xd9b27a,11,{ry:v})}M.cyl(s*.52,1.45,q*.82,.008,.008,.6,oak,3,4);M.sheet([[s*.52,1.72,q*.82],[s*.52+.26,1.66,q*.82,.01],[s*.52,1.58,q*.82]],s*q>0?0x285ce1:0xc52323,9)}for(const s of [-1,1]){M.box(s*.52,.5,0,.05,.5,1.4,0xc99a5f,11);for(let i=0;i<5;i++)M.box(s*.52,.8,-.56+i*.28,.055,.12,.14,0xc99a5f,11)}M.box(0,.05,-1.2,.6,.05,.7,0x8a5a34,11,{rx:.05});for(const s of [-1,1])tube5(M,[[s*.28,.07,-1.5],[s*.3,.72,-.85]],.01,iron,4,3)});M.at(1.0,0,-2.6,.7,()=>{M.box(0,.5,0,.18,.2,.6,0xd9b27a,11);for(const s of [-1,1])for(const q of [-1,1])M.cyl(s*.07,.24,q*.22,.022,.026,.42,0xb98350,3,5);M.ball(0,.72,-.36,.075,.1,.16,0xd9b27a,11,8);M.box(0,.6,-.28,.1,.26,.12,0xd9b27a,11,{rx:.4});for(const s of [-1,1])M.strand([[s*.12,.03,-.45],[s*.12,.0,0],[s*.12,.03,.45]],()=>.024,0x8a5a34,3,5);for(let i=0;i<4;i++)M.ball(0,.74-.07*i,-.24+.05*i,.03,.05,.03,0xc52323,9,5)})
  meubler.tapis(M,.2,.9,3.0,1.5,[0x5a2f22,0xe0a050,0x8a3a2a]);meubler.poutres(M,[-1.9,.6],3.5,9.7,0x4a3630);M.at(-.4,2.62,-.6,0,()=>{M.cyl(0,.5,0,.015,.015,.7,iron,4,5);M.lathe(0,0,0,[[.52,-.04],[.58,0],[.52,.04]],iron,4,18);for(let i=0;i<6;i++){const v=i*tau/6,p=[];for(let k=0;k<=7;k++){const q=-2.2+4.4*k/7;p.push([.55*sin(v)+.1*sin(q)*cos(v),-.02+.1*cos(q),.55*cos(v)-.1*sin(q)*sin(v)])}tube5(M,p,.016,0x8a94ab,4,4);candle(M,.55*sin(v),.04,.55*cos(v))}})}}
interieurs7.veille={w:7.4,d:7.4,h:5.2,octo:true,zoom:7.9,sol:['dalles',0xdfe3ea,.8,0x8fa8cc],lampes:[[0,3.0,.3,15],[-1.9,1.2,1.7,8,true]],feux:[],
 mur:{fond:[0xdfe6f2,1],genre:'lisse',bas:[0x2a5a98,11,1.05],bois:0x33507a,porche:0x33507a},
 blocs:[[0,2.75,1.7,.9],[2.75,.3,1.0,2.0],[-2.8,.2,.8,1.8]],ronds:[[1.75,-2.05,.35],[-1.6,-2.2,.35]],
 places:{isaure:[[.0,1.95,0,'polit'],[-1.95,.2,PI/2,'accoude'],[1.3,-.9,-2.2,'contemple']]},lits:{isaure:L8(2.75,.3,PI,.74)},drap:{isaure:0x2a6fb0},
 regards:[['Le dortoir des heaumes',1.55,1.45,'Vingt niches, vingt heaumes, vingt petites couvertures. Sur chacune, un prénom brodé. Le bassinet du fond s\u2019appelle Bernard.'],['La lettre sur l\u2019établi',-.7,1.75,'« Au chevalier qui viendra : regarde par la fente avant de regarder par l\u2019épée. » Elle est datée d\u2019il y a dix ans. Elle n\u2019a pas trouvé à qui la donner.'],['Le heaume fêlé',-1.7,1.05,'Un vieux heaume, seul sur un coussin. Il a sauvé quelqu\u2019un. Elle ne le vend pas, ne le répare pas, et ne dit pas qui.']],
 murs:(()=>{const niches=(n,y0)=>(M,L)=>{for(let j=0;j<n;j++)for(let i=0;i<2;i++){const x=-.62+i*1.24,y=y0+j*.92,c=[0xd9e4f2,0xf2b83c,0x3f9c82,0xb0302c,0x9fb2cc,0x4a5270,0xdc8c80][(i+j*2+n*3)%7],pts=[[x+.42,y-.3,-.012],[x-.42,y-.3,-.012]];for(let k=0;k<=8;k++){const v=-PI/2+PI*k/8;pts.push([x+sin(v)*.42,y+.1+cos(v)*.36,-.012])}M.sheet(pts,0x22365a,0,{single:true});M.at(x,y+.1,0,0,()=>arc8(M,.41,.13,-.11,-.01,0,{n:7,haut:.857,tons:[0xb7c3da,0xc9d3e6],clef:.025,avance:.012,jeu:0,joues:false}));M.box(x,y-.33,-.12,1.0,.07,.34,0xc9d3e6,10);M.ball(x,y-.04,-.15,.17,.19,.16,c,4,13);M.lathe(x,y-.24,-.15,[[.14,0],[.17,.08]],c,4,13);M.box(x,y-.02,-.305,.22,.032,.03,ink);M.ball(x,y-.15,-.2,.25,.13,.16,pick([0x8a35a0,0xf0b43c,0xe2572f,0x2f7391,0x2f8f6a,0xe0608a],i*2+j+n),9,10);M.box(x,y-.07,-.33,.26,.05,.03,0xffffff,9)}};
  return {1:niches(3,1.75),7:niches(3,1.75),2:niches(2,2.4),6:(M,L)=>{niches(1,3.6)(M,L);craft.window(M,0,2.15,.8,1.5,dice(75),{lit:true,arch:true,stone:true})},
  0:(M,L)=>{const c=[0x4f8fd0,0xe0b43a,0xd9582c,0xf6ead0,0x2a5a98,0x8fc7e8];M.box(0,3.1,-.03,1.4,2.0,.03,0x22365a);for(let j=0;j<7;j++)for(let i=0;i<5;i++){const x=-.54+i*.27,y=2.28+j*.27,q=hypot(x,y-3.1);M.box(x,y,-.05,.245,.245,.02,q<.32?0xe0b43a:q<.6?0xd9582c:c[(i*2+j*3)%6],0,{glow:-.6})}for(const s of [-1,1])M.box(s*.77,3.1,-.07,.14,2.3,.16,0xc9d3e6,10);for(const y of [2.02,4.18])M.box(0,y,-.07,1.7,.14,.2,0xc9d3e6,10)},
  3:(M,L)=>craft.window(M,0,2.4,.7,1.5,dice(76),{lit:true,arch:true,stone:true}),5:(M,L)=>craft.window(M,0,2.4,.7,1.5,dice(77),{lit:true,arch:true,stone:true})}})(),
 meuble(M,r,g){
  meubler.table(M,0,2.75,0,1.7,.85,.84,0xb9c4d8,0x33507a);M.ball(.35,1.02,2.7,.17,.19,.16,0xd9e4f2,4,14);M.lathe(.35,.84,2.7,[[.14,0],[.17,.08]],0xd9e4f2,4,14);M.box(.35,1.03,2.55,.22,.03,.03,ink);M.box(-.4,.855,2.65,.4,.01,.3,0xf3e2bd,0,{ry:.2});tube5(M,[[-.3,.87,2.6],[-.16,1.05,2.7]],.007,0xffffff,0,3);for(let i=0;i<4;i++)M.lathe(-.7+i*.16,.84,2.98,[[.035,0],[.045,.05],[.03,.1]],[0x4f8fd0,0xf6ead0,0xe0b43a,0xffffff][i],4,8);candle(M,.72,.84,2.9)
  meubler.lit(M,2.75,.3,PI,{w:.95,l:1.95,c:0x2a6fb0,bois:0x33507a});meubler.rond(M,-.1,-.35,1.75,[0x2a5a98,0xf6ead0,0x4f8fd0,0xf6ead0]);meubler.chaise(M,-.1,.35,.0,0x33507a,0xf6ead0);M.box(-.1,.56,.33,.26,.04,.2,0x7d2b25,9);M.box(-.1,.58,.33,.22,.02,.17,0xfff3d6)
  M.at(-2.8,0,.2,-PI/2,()=>{M.box(0,.42,0,1.8,.84,.55,0x33507a,11);M.box(0,.87,-.02,1.9,.06,.65,0xb9c4d8,3);for(let i=0;i<3;i++){M.box(-.6+i*.6,.45,-.285,.5,.56,.03,0x4a6d9a,11);M.ball(-.6+i*.6,.5,-.31,.028,.028,.028,brass,4,6)}M.ball(.45,.95,0,.27,.07,.22,0x8a262e,9,12);M.ball(.45,1.12,0,.17,.19,.16,0x8a94a8,4,13);M.box(.45,1.13,-.155,.22,.03,.03,ink);tube5(M,[[.52,1.3,-.06],[.47,1.2,-.15],[.54,1.12,-.155],[.5,1.02,-.15]],.008,0x1c1418,0,3);for(let i=0;i<5;i++)M.box(-.6+.12*i,.91,.05,.14,.02,.12,[0xf6ead0,0x9fc4dd,0xffffff,0xe9d8a8,0xf6ead0][i],9,{ry:i*.5});M.lathe(-.15,.9,-.1,[[.07,0],[.08,.06],[.06,.09]],0xe0b43a,4,10)})
  for(const [x,z] of [[1.75,-2.05],[-1.6,-2.2]])M.at(x,0,z,0,()=>{for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[0,.3,0],[.16*sin(v),.2,.16*cos(v)],[.27*sin(v),0,.27*cos(v)]],()=>.022,iron,4,5)}M.cyl(0,.85,0,.022,.022,1.15,iron,4,7);M.lathe(0,1.42,0,[[.03,0],[.2,.03],[.21,.06]],brass,4,12);for(let i=0;i<5;i++)candle(M,.14*sin(i*1.26),1.46,.14*cos(i*1.26));candle(M,0,1.46,0)});M.cyl(0,4.1,.3,.014,.014,1.7,iron,4,5);for(const [q,y] of [[.95,3.25],[.55,3.55]]){M.lathe(0,y,.3,[[q-.05,-.035],[q,0],[q-.05,.035]],brass,4,22);for(let i=0;i<10;i++)candle(M,(q-.02)*sin(i*tau/10),y+.03,.3+(q-.02)*cos(i*tau/10))}tube5(M,[[1.1,5.1,-1.4],[1.1,1.35,-1.4]],.014,0xc9a870,9,4);M.ball(1.1,1.3,-1.4,.04,.07,.04,0x2a6fb0,9,7)}}
interieurs7.trompe={w:7.4,d:7.4,h:5.6,octo:true,zoom:8.1,sol:['lames',0xa9713f,.42],lampes:[[.3,3.1,.2,16],[-1.8,1.1,1.6,8,true]],
 mur:{fond:[0xf0dcb4,2],genre:'lisse',bas:[0x9a2a2a,11,1.0],bois:0x6a3026,porche:0x6a3026},
 blocs:[[.1,2.6,1.2,.9],[-2.75,.2,1.0,2.0]],ronds:[[2.55,-1.2,.45],[2.4,1.0,.5],[-1.55,-2.2,.4],[1.3,-2.45,.3]],
 places:{aubin:[[.1,1.75,0,'appelle'],[1.0,-.2,PI*.8,'ecritDebout'],[-1.35,1.1,PI/2,'contemple']]},lits:{aubin:L8(-2.75,.2,PI,.74)},drap:{aubin:0xc02a2a},
 regards:[['Le miroir du héraut',1.5,1.3,'Un grand miroir, et à la craie, sur le bord : « Plus fort. Moins fort. Souris. Pas comme ça. »'],['Le mur des trompes',-1.3,1.6,'Onze trompes, de la plus grave à la plus aiguë. La douzième place est vide. « Prêtée à mon père », dit l\u2019étiquette. La date a trente ans.'],['Le cornet acoustique',1.75,-1.05,'Un tuyau descend du toit jusqu\u2019à l\u2019oreiller. On y entend toute la place. Quelqu\u2019un, en bas, commande une brioche.']],
 murs:{0:(M,L)=>{craft.banner(M,0,4.6,1.7,2.4,0xb52a2a,m=>craft.sun(m,1.1));},1:(M,L)=>{for(let i=0;i<4;i++)M.at(.0,1.6+i*.62,-.16,0,()=>{const k=1.15-.17*i;tube5(M,[[-.6*k,0,0],[.2*k,.03,0],[.5*k,.05,0]],.02,brass,4,6);M.lathe(.5*k,.05,0,[[.02,0],[.045,.1*k],[.17*k,.3*k]],brass,4,12,{rz:-PI/2});if(i%2===0)M.sheet([[-.4*k,0,0],[.1*k,.01,0],[.1*k,-.3,0,.01],[-.15*k,-.36,0,.012],[-.4*k,-.3,0,.01]],i?0x1f4d9c:0xb52a2a,9)})},
  7:(M,L)=>{craft.window(M,0,3.3,.9,1.8,dice(81),{lit:true,arch:true,stone:true});for(let i=0;i<5;i++)M.cyl(-.7+i*.35,1.4,-.14,.05,.05,.62,[0xf6ead0,0xe0c890][i%2],0,8,{rz:.05*(i-2)});M.box(0,1.12,-.16,2.0,.06,.26,0x6a3026,3)},
  2:(M,L)=>{M.box(0,2.0,-.06,1.0,2.1,.08,0xc9982c,4);M.box(0,2.0,-.11,.84,1.92,.02,0xbfd6e6,4,{glow:-.12});M.sheet([[.3,2.8,-.125],[.1,2.8,-.125],[-.3,1.4,-.125],[-.1,1.4,-.125]],0xffffff,0);M.lathe(0,3.12,-.06,[[0,-.03],[.24,-.03],[.24,.03],[0,.03]],0xc9982c,4,12,{rx:PI/2,arc:PI,from:-PI/2})},
  6:(M,L)=>{for(let j=0;j<4;j++)for(let i=0;i<5;i++){M.box(-.8+i*.4,1.5+j*.36,-.14,.36,.32,.3,0x6a3026,11);M.cyl(-.8+i*.4,1.5+j*.36,-.31,.08,.08,.14,(i+j)%3?0xf6ead0:0xe0c890,0,7,{rx:PI/2});if((i*3+j)%4===0)M.ball(-.8+i*.4,1.44+j*.36,-.37,.03,.03,.012,0xc52323,0,6)}},3:(M,L)=>craft.window(M,0,2.6,.7,1.5,dice(82),{lit:true,arch:true,stone:true}),5:(M,L)=>craft.banner(M,0,4.2,1.0,1.9,0xf0b43c,null)},
 meuble(M,r,g){
  for(let i=0;i<17;i++){const v=2.35-i*.29,q=2.85,y=.22+i*.235;if(y>4.6)break;M.at(q*sin(v),y,q*cos(v),v,()=>{M.box(0,0,.1,.92,.09,.95,i%2?0xb98350:0xa9713f,3);M.box(0,-.12,.3,.1,.2,.4,0x6a3026,3)});if(i%2===0)M.cyl((q-.4)*sin(v),y+.4,(q-.4)*cos(v),.016,.016,.8,brass,4,4)}{const p=[];for(let i=0;i<17;i++){const v=2.35-i*.29;p.push([2.45*sin(v),1.05+i*.235,2.45*cos(v)])}tube5(M,p,.03,0x6a3026,3,6)}
  M.at(.1,0,2.6,0,()=>{M.box(0,.09,-.55,1.5,.18,1.3,0x9a2a2a,11);M.box(0,.7,0,1.0,1.05,.55,0x6a3026,11);for(const s of [-1,0,1])M.box(s*.33,.72,-.29,.28,.8,.03,0x8a4434,11);M.box(0,1.28,-.06,1.15,.07,.66,0xc9982c,4,{rx:-.28});M.box(0,1.34,-.08,.66,.02,.42,0xf6ead0,0,{rx:-.28});M.at(0,.75,-.315,0,()=>craft.sun(M,.4,0xf0b43c));M.lathe(.42,1.36,.16,[[.05,0],[.08,.05],[.07,.13],[.05,.15]],0xe0a02c,4,10);M.cyl(.46,1.56,.16,.008,.008,.2,0xb98350,3,4,{rz:-.3})})
  meubler.lit(M,-2.75,.2,PI,{w:1.0,l:1.95,c:0xc02a2a,bois:0x6a3026});tube5(M,[[-3.1,5.4,-.5],[-3.1,1.6,-.5],[-2.95,1.2,-.62]],.05,brass,4,8);M.lathe(-2.95,1.2,-.62,[[.05,0],[.09,.05],[.2,.2]],brass,4,13,{rx:-2.4});meubler.rond(M,-.1,-.4,1.6,[0x9a2a2a,0xf0c04a,0xf6ead0,0x9a2a2a]);M.at(2.55,0,-1.2,0,()=>{M.cyl(0,.33,0,.42,.42,.6,0xc02a2a,9,16);for(const y of [.05,.62])M.lathe(0,y,0,[[.42,-.03],[.45,0],[.42,.03]],0xf0c04a,4,16);for(let i=0;i<8;i++){const v=i*PI/4;tube5(M,[[.44*sin(v),.06,.44*cos(v)],[.44*sin(v+.39),.6,.44*cos(v+.39)],[.44*sin(v+.78),.06,.44*cos(v+.78)]],.009,0xfff2dc,9,3)}M.disc(0,.645,0,.41,0xf6ead0,9,16);for(const s of [-1,1])tube5(M,[[s*.1,.67,.15],[s*.2,.67,-.25]],.014,0xd9b27a,3,4)})
  M.at(-1.55,0,-2.2,0,()=>{for(let i=0;i<7;i++)M.cyl(.13*sin(i*.9),.45,.13*cos(i*.9),.03,.03,.9+.1*(i%3),[0xf6ead0,0xe0c890,0xf6ead0][i%3],0,7,{rx:.08*cos(i),rz:.08*sin(i)});M.lathe(0,0,0,[[.24,0],[.27,.35],[.25,.36]],0x8a5a34,3,13)});M.at(1.3,0,-2.45,0,()=>{for(let i=0;i<5;i++)M.lathe(.12*sin(i*1.26),0,.12*cos(i*1.26),[[.06,0],[.085,.06],[.08,.15],[.055,.18]],i%2?0xe0a02c:0xc98a1c,4,9)});M.cyl(.3,4.6,.2,.014,.014,1.6,iron,4,5);meubler.lustre(M,.3,3.4,.2,.75,8,0xc9982c);for(let i=0;i<12;i++){const x=-1.2+.7*sin(i*2.1)*1.6,z=-.3+.8*cos(i*2.7)*1.3;M.box(x,hypot(x+.1,z+.4)<1.72?.046:.02,z,.17,.008,.12,0xfdf6e4,0,{ry:i*1.1})}}}
metiers.ecritDebout=(Q,n,T)=>{mainG(Q,-.14,.92,-.28);mainD(Q,mix(-.02,.12,cadence(T,1.8)),.98+.012*sin(T*22),-.32);coudes(Q,.9,-.6,.3);Q.trx=-.2;Q.urx=-.03}
interieurs7.serre={w:9.4,d:7.8,h:4.5,zoom:8.1,sol:['dalles',0xd9cdb4,1.0,0xc4b594],lampes:[[.4,3.0,-.2,17],[-2.9,1.2,1.9,9,true]],
 mur:{fond:[0xe6efdc,1],genre:'colombes',croix:false,pas:1.6,bas:[0xb5684a,7,.95],bois:0x6f8f7a,porche:0x6f8f7a},
 blocs:[[2.0,1.05,2.4,1.0],[-3.3,2.9,2.4,1.6],[4.2,-.9,.9,3.4],[-4.35,-1.2,.8,2.6]],ronds:[[-.6,-.9,.95],[1.0,3.25,.4],[2.6,3.2,.4],[-1.4,1.6,.22],[-2.0,2.6,.22],[3.0,-2.9,.4]],
 places:{mahaut:[[2.0,.2,PI,'bouquet'],[3.35,-.9,-PI/2,'range']],florimond:[[-2.4,.3,-.4,'joue'],[-3.4,-1.2,PI/2,'cherche']]},lits:{mahaut:L8(-3.3,2.85,PI/2,.76),florimond:L8(-3.2,2.85,PI/2,2.75)},drap:{mahaut:0xe0608a,florimond:0x6a2f9a},
 regards:[['Les boulettes de papier',-2.2,-.6,'Vingt-six essais. « Heaume, pomme, chrome, baume\u2026 » Le dernier dit : « Heaume, homme. Non. Heaume, fantôme ! » C\u2019est souligné trois fois, puis barré.'],['Le rosier noir',1.9,2.1,'Une rose presque noire, sous cloche. « Pour le jour où je n\u2019éternuerai plus », a écrit Mahaut. Il y a une date de naissance.'],['Le bassin',-.6,-2.1,'Trois carpes. L\u2019une suit les pas de Florimond et bat la mesure avec la queue. Elle est toujours en avance.']],
 murs:(()=>{const verre=(x,y,w,h)=>(M)=>{M.box(x,y,-.015,w,h,.02,0x8fc3d0,0,{glow:.55});M.sheet([[x+w*.4,y+h*.45,-.03],[x+w*.1,y+h*.45,-.03],[x-w*.4,y-h*.3,-.03],[x-w*.4,y-h*.05,-.03]].reverse(),0xdff2f6,0,{single:true,glow:.5});for(let i=0;i<=3;i++)M.box(x-w/2+i*w/3,y,-.05,.05,h,.07,0x6f8f7a,3);for(let j=0;j<=3;j++)M.box(x,y-h/2+j*h/3,-.05,w,.05,.07,0x6f8f7a,3)};
  return {nord:(M,L)=>{for(const x of [-.4,1.75,3.6])verre(x,2.65,1.5,2.9)(M)},est:(M,L)=>{for(const x of [-2.3,-.4,1.6])verre(x,2.65,1.5,2.9)(M)},ouest:(M,L)=>{verre(-2.4,2.2,1.4,2.0)(M);M.at(.6,1.7,-.12,0,()=>{M.ball(0,0,0,.24,.31,.12,0xb9762f,11,14);M.cyl(0,.02,-.12,.065,.065,.012,0x4a2c1c,0,12,{rx:PI/2});M.box(0,.5,0,.07,.55,.05,0x5a3626,3)});M.at(1.3,1.75,-.1,0,()=>{M.box(0,0,0,.26,.5,.07,0x8a4a26,11,{taper:.2});M.box(0,.45,0,.05,.5,.04,0x3a2218,3);for(const s of [-1,1])M.ball(s*.07,0,-.05,.02,.06,.01,ink,0,6)});M.at(2.0,1.7,-.1,0,()=>{for(let i=0;i<6;i++)M.cyl(-.15+i*.06,-.03*i,0,.022,.022,.5-.06*i,0xd9a86a,3,6);M.box(0,.08,-.03,.38,.05,.02,0x6a2f9a,9)})},sud:(M,L)=>{for(const s of [-1,1])verre(s*2.9,2.4,1.9,2.3)(M)}}})(),
 meuble(M,r,g){
  const vert=(x,y,z,q,c=0x6d9a48)=>futaie.boule(M,x,y,z,q,q*.85,q,c,7),fleur=(x,y,z,q,c)=>{for(let k=0;k<5;k++){const e=k*tau/5+x;M.ball(x+q*.62*sin(e),y,z+q*.62*cos(e),q*.46,q*.3,q*.46,c,0,5)}M.ball(x,y+q*.12,z,q*.32,q*.3,q*.32,c===0xf6c244?0x8a4a20:0xf6c244,0,5)},pot=(x,y,z,s,c,fl,h=.5)=>{M.lathe(x,y,z,[[.12*s,0],[.17*s,.2*s],[.19*s,.26*s],[.16*s,.27*s]],c,0,11);vert(x,y+(.26+h*.4)*s,z,.24*s,0x7dab49);if(fl!==null)for(let i=0;i<5;i++)fleur(x+.2*s*sin(i*2.4),y+(.3+h*.5)*s+.08*s*(i%3),z+.2*s*cos(i*2.4),.085*s,fl)}
  M.lathe(-.6,0,-.9,[[.98,0],[1.0,.34],[.86,.36],[.84,.1]],0xc9b594,2,22);M.lathe(-.6,.34,-.9,[[1.03,0],[1.03,.07],[.82,.07],[.82,0]],0xe6d9bc,10,22);M.disc(-.6,.27,-.9,.85,0x5fb0b8,0,22);for(const [x,z,c] of [[-.85,-.75,0xe2572f],[-.35,-1.1,0xf6ead0],[-.5,-.5,0xf0a03c]])craft.fish(M,x,.27,z,x*7,.32,c);for(const [x,z] of [[-.25,-.65],[-1.05,-1.15],[-.75,-1.4]])M.cyl(x,.285,z,.14,.14,.012,0x5f9a45,0,12);fleur(-.25,.33,-.65,.13,0xf6d0dc)
  meubler.table(M,2.0,1.05,0,2.4,.95,.86,0xa9b394,0x6f8f7a);for(let i=0;i<4;i++)craft.bouquet(M,1.05+i*.42,.98,1.15,.95,[0xe8483f,0xf6c244,0xffffff,0xb565c9][i],[0xf59ab8,0xff9a3d,0xf59ab8,0x8a5fc9][i],g,i%3);for(let i=0;i<4;i++)M.lathe(1.05+i*.42,.86,1.15,[[.07,0],[.09,.15],[.085,.18]],[0x9fb0b8,0xb9603c,0x7f97a8,0xd9b795][i],4,10);M.at(2.85,.86,.95,0,()=>{M.cyl(0,.02,0,.17,.17,.04,0x5a3626,3,14);tube5(M,[[0,.04,0],[.02,.2,0],[0,.32,0]],.008,0x3f5f2f,0,4);M.ball(0,.36,0,.06,.055,.06,0x3a0f1c,0,9);M.lathe(0,.04,0,[[.15,0],[.155,.28],[.1,.44],[0,.5]],0xdff2f6,4,14,{glow:-.06})});for(const [x,q] of [[1.3,.3],[2.2,.7]])M.at(x,.875,.8,q,()=>{M.box(0,0,0,.03,.012,.2,0xd8e2f0,4);M.box(0,.01,.14,.035,.025,.12,0xb98350,3)})
  for(let k=0;k<3;k++){M.box(4.35-k*.32,.34+k*-.0+(2-k)*.34,-.9,.36,.05,3.3,0x8aa392,3);for(const z of [-2.3,.5])M.box(4.35-k*.32,(.34+(2-k)*.34)/2,z,.3,.34+(2-k)*.34,.06,0x6f8f7a,3)}for(let k=0;k<3;k++)for(let i=0;i<5;i++)pot(4.35-k*.32,.37+(2-k)*.34,-2.2+i*.65,.72,pick([0xb9603c,0x3f7f8f,0xd9b795],i+k),pick([0xe8483f,0xffffff,0xf6c244,0xb565c9,0xf59ab8,null],i*2+k),.5)
  for(const [x,z,c] of [[1.0,3.25,0xff9a2e],[2.6,3.2,0xf4d03c],[3.0,-2.9,0xff9a2e]]){M.lathe(x,0,z,[[.22,0],[.32,.32],[.36,.44],[.3,.45]],0xb9603c,0,14);M.cyl(x,.85,z,.05,.04,.85,0x7a5236,3,7);for(const [a1,b1,c1,q] of [[0,1.55,0,.5],[.28,1.3,.14,.34],[-.26,1.34,-.1,.36]])futaie.boule(M,x+a1,b1,z+c1,q,q*.85,q,0x4f8a3a,9);for(let i=0;i<9;i++)M.ball(x+.44*sin(i*2.4),1.2+.08*i,z+.44*cos(i*2.4),.07,.07,.07,c,0,7)}
  meubler.poutres(M,[-2.4,0,2.3],4.5,9.3,0x6f8f7a);for(const z of [-2.4,0])for(let i=0;i<9;i++){const x=-3.9+i*.98+.2*(z<0);vert(x,4.18,z,.3,0x7dab49);for(let k=0;k<5;k++)M.ball(x+.05*sin(k*2),3.92-.13*k,z+.05*cos(k*2),.115-.018*k,.08,.115-.018*k,k%2?0xb58ae0:0x9a6fd0,0,6)}
  meubler.lit(M,-3.35,2.85,PI/2,{w:1.3,l:2.0,c:0xe0608a,bois:0x6f8f7a});for(const [x,z] of [[-2.0,2.05],[-2.0,3.6],[-4.5,2.05]])M.box(x,1.2,z,.12,2.4,.12,0x6f8f7a,3);M.box(-3.25,2.42,2.85,2.7,.1,1.75,0xb98350,11);for(let i=0;i<9;i++)M.cyl(-4.5+i*.31,2.72,2.0,.018,.018,.5,0x6f8f7a,3,5);M.box(-3.25,2.98,2.0,2.7,.05,.06,0x6f8f7a,3);M.box(-3.2,2.53,2.85,1.95,.14,.95,0xf6ead0,9);M.box(-3.0,2.62,2.85,1.5,.07,1.0,0x6a2f9a,9);M.ball(-4.05,2.68,2.85,.16,.09,.36,0xffffff,9,10);M.at(-1.72,0,2.5,PI/2,()=>{for(const s of [-1,1])M.box(s*.2,1.25,0,.05,2.6,.05,0xa9713f,3);for(let i=0;i<8;i++)M.cyl(0,.25+i*.3,0,.018,.018,.42,0xb98350,3,5,{rz:PI/2})},{rx:-.2})
  M.at(-4.35,0,-1.2,-PI/2,()=>{meubler.table(M,0,0,0,2.5,.75,.8,0xb98350,0x5a2488);const w=dice(26);for(let i=0;i<14;i++)M.box(w(-1.1,1.1),.808+.004*i,w(-.25,.25),.24,.004,.32,0xfdf6e4,0,{ry:w(-1,1)});M.lathe(.8,.8,.1,[[.03,0],[.05,.03],[.03,.07]],0x26304f,4,8);tube5(M,[[.8,.86,.1],[.9,1.1,.05]],.008,0xffffff,0,3);candle(M,-.9,.81,.15);meubler.chaise(M,-.1,-.75,PI,0x5a2488,0xf6c244)});{const w=dice(27);for(let i=0;i<26;i++)M.ball(w(-3.8,-1.2),.06,w(-2.6,1.2),w(.05,.085),w(.045,.07),w(.05,.085),0xfdf6e4,0,6,{bump:.2})}meubler.fauteuil(M,-1.4,1.35,.5,0x7a3fae)}}
interieurs7.etoiles={w:8.4,d:8.2,h:5.8,zoom:8.4,sol:['lames',0x5a4a5a,.5],lampes:[[-.2,3.4,.1,17],[2.9,1.3,1.6,8]],
 mur:{fond:[0x2a3158,1],genre:'lisse',bois:0x4a3040,porche:0x4a3040},
 blocs:[[0,.3,2.6,1.9],[3.3,2.9,1.7,1.7],[-3.4,2.9,1.6,1.6]],ronds:[[2.5,-2.2,.6],[-3.1,-1.7,.6],[-1.6,3.2,.4]],
 places:{ysee:[[1.75,.7,PI/2,'consigneDebout'],[1.6,-2.3,-PI/2-.3,'contemple'],[2.2,1.3,-2.4,'lit']],tibere:[[-1.75,.0,-PI/2,'ecritDebout'],[-2.4,1.3,.9,'lit']]},lits:{ysee:L8(3.3,2.8,-PI/2,.72),tibere:L8(-3.35,2.8,PI/2,.72)},drap:{ysee:0x1d2a5c,tibere:0x5a3f5f},
 regards:[['Le ciel suspendu',.0,-1.6,'Sept astres de laiton tournent autour d\u2019une lampe. L\u2019un d\u2019eux porte des moustaches. « Hypothèse », dit une note d\u2019Ysée. « Portrait », dit une note de Tibère.'],['Le parchemin sans fin',-2.6,-.9,()=>'Il fait trois fois le tour de la pièce. Vers la fin, on lit : « Et ce soir-là, '+prenom7()+' poussa la porte. » L\u2019encre est encore fraîche.'],['La marmite oubliée',2.9,-1.2,'Une soupe, froide depuis longtemps. Dedans, une plume, un compas et un marque-page. Ysée a noté le niveau du liquide chaque jour.']],
 murs:(()=>{const R=(s,trou)=>(M,L)=>{const r=dice(s),n=9;for(let k=0;k<=n;k++)M.box(0,.12+k*.58,-.17,L-.1,.05,.36,0x6a4a4a,3);const m=Math.round(L/1.35);for(let i=0;i<=m;i++)M.box(-L/2+.06+i*(L-.12)/m,2.75,-.17,.07,5.3,.36,0x5a3a40,3);for(let k=0;k<n;k++)for(let i=0;i<m;i++){const x=-L/2+.06+(i+.5)*(L-.12)/m,w=(L-.12)/m-.12;if(trou?.(x,.4+k*.58))continue;if((i*3+k*2)%7===3){M.ball(x-.25,.27+k*.58,-.2,.12,.12,.12,[0xf0c860,0x7fb0c8,0xd9d4cc][(i+k)%3],4,9);for(let q=0;q<3;q++)M.box(x+.2,.18+k*.58+q*.07,-.2,.36,.06,.24,pick([0x7a2a2a,0x3f7d5a,0xd59a38],q+k),3)}else meubler.livres(M,x,.146+k*.58,-.19,w,r,{h:[.3,.48],p:.24,L:[0x7a2a2a,0x28406f,0x2f6f5a,0xc98a3c,0x5a3f7a,0x8a5a34,0x3f4f8a,0xb9a184]})}};
  return {nord:R(91,(x,y)=>abs(x)<1.0&&y>2.2&&y<4.7),ouest:R(92),est:R(93,(x,y)=>abs(x+1.9)<.9&&y>1.2&&y<3.6),sud:(M,L)=>{for(const s of [-1,1])R(94+s,(x,y)=>false)&&craft.window(M,s*2.7,2.4,1.0,2.0,dice(95+s),{lit:true,arch:true,frame:0x4a3040});craft.banner(M,0,5.2,1.5,1.4,0x1d2a5c,m=>{for(let i=0;i<7;i++)m.ball(-.5+i*.17,.25*sin(i*2),-.02,.035,.035,.01,0xffe08a,4,5)})}}})(),
 meuble(M,r,g){
  M.at(0,0,4.1,0,()=>{craft.window(M,0,3.45,1.7,2.3,dice(97),{lit:true,arch:true,frame:0x6a4a4a,cols:3,rows:4});for(let i=0;i<9;i++)M.ball(-.7+i*.18,2.6+.9*abs(sin(i*2.3)),-.05,.018,.018,.008,0xfff2c0,0,4,{glow:-.6})});M.at(4.2,2.4,-1.9,PI/2,()=>{M.cyl(0,0,-.04,.72,.72,.04,0x8fb0d8,0,22,{rx:PI/2,glow:.6});ring3(M,0,0,-.08,.74,.06,brass,4,24,{rx:PI/2});for(let i=0;i<3;i++)M.box(0,0,-.07,.03,1.4,.03,0x6a4a4a,3,{rz:i*PI/3})})
  M.at(2.5,0,-2.2,-.7,()=>{for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[0,1.2,0],[.5*sin(v),0,.5*cos(v)]],()=>.03,0x8a5a34,3,6)}M.ball(0,1.24,0,.09,.09,.09,brass,4,9);M.at(0,1.34,0,0,()=>{M.cyl(0,0,-.3,.12,.09,1.2,0x7a2a2a,9,14,{rx:-PI/2});for(const [z,q] of [[-.9,.135],[-.3,.115],[.3,.1]])M.lathe(0,0,z,[[q-.01,-.03],[q+.012,0],[q-.01,.03]],brass,4,14,{rx:-PI/2});M.cyl(0,0,.42,.055,.05,.24,brass,4,10,{rx:-PI/2})},{rx:.62})})
  for(const [s,c] of [[1,0x4a5a8a],[-1,0x7a5a4a]])meubler.table(M,s*.65,.3,PI/2,1.9,1.25,.8,c===0x4a5a8a?0x8a7a9a:0xa9805a,0x4a3040);M.box(.7,.812,.35,.85,.01,1.2,0x1d2a5c,0);for(let i=0;i<24;i++){const w=i*2.4,q=.12+.022*i;M.ball(.7+q*sin(w)*.8,.82,.35+q*cos(w),.014,.006,.014,0xffe08a,0,4,{glow:-.4})}rond5(M,.7,.822,.35,.001,.001,brass,4);M.at(1.05,.81,-.35,.4,()=>{meubler.livres(M,0,0,0,.4,dice(98),{h:[.2,.3]})});M.at(.35,.81,.95,0,()=>{for(let i=0;i<3;i++)M.box(0,.03+i*.06,0,.34,.055,.24,[0x7a2a2a,0x3f7d5a,0xc98a3c][i],3,{ry:.2*i})});for(let i=0;i<9;i++)M.box(-.7+.12*sin(i*2),.812+.004*i,.3+.4*cos(i*1.7),.3,.004,.22,0xf3e2bd,0,{ry:i*.7});M.lathe(-1.0,.8,-.3,[[.04,0],[.065,.04],[.04,.09]],0x26304f,4,9);tube5(M,[[-1.0,.88,-.3],[-.88,1.2,-.36]],.009,0xffffff,0,3);candle(M,-.4,.8,.95);candle(M,.4,.8,-.45)
  meubler.chaise(M,1.55,.0,-PI/2,0x4a3040,0x1d2a5c);
  for(let i=0;i<54;i++){const v=i*.24,q=2.15+.55*sin(i*.21)+.012*i,x=-.1+q*sin(v)*1.12,z=-.15+q*cos(v),b=v+.24,q2=2.15+.55*sin((i+1)*.21)+.012*(i+1),x2=-.1+q2*sin(b)*1.12,z2=-.15+q2*cos(b),w=.17,e=.02+.0009*i;M.sheet([[x*(1-w/q),e,z*(1-w/q)],[x*(1+w/q),e,z*(1+w/q)],[x2*(1+w/q2),e+.001,z2*(1+w/q2)],[x2*(1-w/q2),e+.001,z2*(1-w/q2)]].reverse(),i%2?0xf3e2bd:0xeed9ae,0,{single:true});if(i%2)M.box((x+x2)/2,e+.006,(z+z2)/2,.18,.002,.012,0x5a4a58,0,{ry:v})}
  M.at(-3.75,0,-.6,-PI/2,()=>{for(const s of [-1,1])M.box(s*.22,2.2,0,.055,4.5,.055,0x8a5a34,3);for(let i=0;i<13;i++)M.cyl(0,.3+i*.33,0,.019,.019,.46,0xb98350,3,5,{rz:PI/2})},{rx:-.13});M.cyl(-3.95,4.35,0,.025,.025,7.6,brass,4,6,{rx:PI/2})
  for(const [x,c,c2] of [[3.3,0x1d2a5c,0xffe08a],[-3.4,0x5a3f5f,0xc9a040]]){for(let i=0;i<3;i++)M.box(x,.09+i*.12,2.9,1.65-.05*i,.12,1.6-.05*i,pick([0x7a2a2a,0x3f7d5a,0x28406f],i),3);M.box(x,.47,2.9,1.55,.16,1.3,0xf0e6d2,9,{soft:.3});M.box(x-Math.sign(x)*.2,.55,2.85,1.15,.07,1.25,c,9,{soft:.3});for(let i=0;i<7;i++)M.ball(x-Math.sign(x)*.2+.45*sin(i*2.4),.59,2.85+.45*cos(i*2.4),.03,.01,.03,c2,4,5);M.ball(x+Math.sign(x)*.6,.6,2.85,.16,.09,.34,0xffffff,9,10)}
  M.cyl(-.1,4.7,.1,.012,.012,2.1,brass,4,5);M.ball(-.1,3.6,.1,.26,.26,.26,0xffdf8a,4,15,{glow:-1.1});[[.55,0xc9713c,.075],[.85,0x7fb0c8,.1],[1.15,0x5f8f6a,.095],[1.45,0xd9582c,.085],[1.8,0xe0b45a,.18]].forEach(([q,c,e],i)=>{const v=i*1.9+.4;ring3(M,-.1,3.6,.1,q,.01,brass,4,30,{rx:.12*(i-2),rz:.1*(2-i)});M.ball(-.1+q*sin(v),3.6+.1*(i-2)*sin(v)*.0,.1+q*cos(v),e,e,e,c,4,12);if(i===4){ring3(M,-.1+q*sin(v),3.6,.1+q*cos(v),e*1.6,.018,0xf6ead0,4,18,{rx:.3})}if(i===1)for(const s of [-1,1])tube5(M,[[-.1+q*sin(v),3.57,.1+q*cos(v)-.1],[-.1+q*sin(v)+s*.09,3.6,.1+q*cos(v)-.09]],.012,0x3a2418,0,4)})
  M.at(-3.1,0,-1.7,0,()=>{M.lathe(0,0,0,[[.24,0],[.06,.06],[.05,.4]],0x5a3a40,3,9);M.ball(0,.86,0,.4,.4,.4,0x3f6f9a,4,18);for(const [a1,b1,q] of [[.4,.3,.19],[2.2,-.1,.22],[3.9,.4,.16],[5.2,-.3,.15]])M.ball(.35*sin(a1)*cos(b1),.86+.35*sin(b1),.35*cos(a1)*cos(b1),q,q*.8,q,0xc9a85a,0,9);ring3(M,0,.86,0,.46,.02,brass,4,24,{rx:.4})});M.at(-1.6,0,3.2,0,()=>{for(let i=0;i<9;i++)M.box(.05*sin(i*2),.05+i*.1,.04*cos(i*2),.44,.095,.32,pick([0x7a2a2a,0x3f7d5a,0x28406f,0xc98a3c,0x5a3f7a],i),3,{ry:i*.6});M.lathe(0,.95,0,[[.09,0],[.11,.08],[.09,.1]],0x3b3f55,4,10)})}}
interieurs7.lavoir={w:9.4,d:7.2,h:3.5,zoom:7.6,sol:['dalles',0xe6edf0,.75,0x9fc4dd],lampes:[[-3.2,1.2,1.9,11,true],[.8,2.6,-.4,15]],feux:[[-3.25,.2,2.75,.95]],
 mur:{fond:[0xf4f8f6,1],genre:'carreaux',carreau:0x5fa8c4,filet:0x2f7391,haut:1.4,bois:0x8fb0b8,porche:0x6f97a3},
 blocs:[[.7,.5,2.7,1.9],[-3.25,3.05,2.3,1.0],[3.7,2.75,1.8,1.3],[.6,3.15,1.9,.8],[-4.3,-.9,.7,2.6]],ronds:[[3.9,-.4,.4],[3.6,-2.4,.55],[-2.0,-2.6,.4]],
 places:{nine:[[.7,-.75,PI,'lave'],[-1.9,.4,PI/2+.4,'regardeHaut']],bertrande:[[2.6,.3,PI/2,'puise'],[-2.9,1.6,PI,'essuieChope']]},lits:{nine:L8(3.7,3.0,-PI/2,.74),bertrande:L8(3.7,3.0,-PI/2,1.62)},drap:{nine:0xe0702f,bertrande:0x3f7257},
 regards:[['Les bocaux à secrets',-3.4,-.9,'Quarante bocaux, quarante papiers pliés. « Le héraut », « La brioche », « Qui a volé le tabouret ». Celui qui porte ton nom est vide. Une étiquette dit : « Bientôt. »'],['Les vingt seaux',2.7,-1.7,'Numérotés de un à vingt. Le treize a un n\u0153ud. « C\u2019est lui qui a éteint le four de Jehanne », dit une plaque de cuivre.'],['Le linge du dessus',-1.2,-1.2,'Une tunique minuscule, propre comme un sou neuf, repassée chaque semaine. Personne ne la porte. Nine change de sujet.']],
 murs:{nord:(M,L)=>{craft.window(M,.7,2.4,1.5,1.2,dice(101),{lit:true,cols:3,frame:0x6f97a3})},est:(M,L)=>{craft.window(M,-1.4,2.3,1.0,1.2,dice(102),{lit:true,frame:0x6f97a3})},sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.9,2.1,1.2,1.3,dice(103+s),{lit:true,frame:0x6f97a3,cols:3})},ouest:(M,L)=>{M.box(-.9,2.6,-.05,2.6,.05,.04,0x6f97a3,3)}},
 meuble(M,r,g){
  M.at(.7,0,.5,0,()=>{for(const [x,z,w,d] of [[0,.86,2.7,.22],[0,-.86,2.7,.22],[1.24,0,.22,1.5],[-1.24,0,.22,1.5]]){M.box(x,.3,z,w,.6,d,0xc9d6da,10,{fade:.8});M.box(x,.62,z,w+.06,.07,d+.06,0xf2f6f6,10)}M.box(0,.48,0,2.3,.02,1.55,0x7fc4dc,0);for(let i=0;i<30;i++){const x=-.95+(i*.37%1)*1.9,z=-.6+(i*.61%1)*1.2;M.ball(x,.5,z,.07+.05*(i%3),.05+.03*(i%3),.07+.05*(i%3),0xffffff,0,7)}M.at(-.5,.62,-.72,0,()=>{M.box(0,.1,.1,.5,.05,.6,0xc99a5f,3,{rx:-.5});for(let i=0;i<6;i++)M.box(0,.17+i*.028,-.06+i*.05,.42,.02,.03,0x8a5a34,3)});for(const [x,z,c] of [[.4,.1,0xe8a08a],[.8,-.3,0x9fc4dd],[-.7,.35,0xf0d27a]])M.ball(x,.5,z,.2,.07,.15,c,9,9,{bump:.2});tube5(M,[[0,1.35,1.0],[0,1.42,.75],[0,1.28,.62]],.045,0xc9713c,4,8);M.cyl(0,.95,1.02,.055,.055,.9,0xc9713c,4,9);M.box(.14,1.2,1.02,.3,.03,.03,brass,4)})
  const etend=(x0,z0,x1,z1,y,s)=>{const w=dice(s),L=hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;tube5(M,[[x0,y,z0],[(x0+x1)/2,y-.12,(z0+z1)/2],[x1,y,z1]],.009,0xc9b594,9,3);for(let u=.35;u<L-.4;){const l=w(.3,.75),h=w(.4,.95),c=pick([0xffffff,0xf4e6c8,0x9fc4dd,0xe8a08a,0xf0d27a,0xffffff,0xb9d8c4],floor(w(7))),k=q=>[x0+ux*q,z0+uz*q],e=y-.12*sin(PI*(u+l/2)/L);const A=k(u),B=k(u+l);M.sheet([[A[0],e,A[1]],[B[0],e,B[1]],[B[0]+.02,e-h,B[1]+.03,.02,.9],[A[0]-.02,e-h,A[1]+.03,.02,.9]],c,9);for(const q of [u+.04,u+l-.04]){const P=k(q);M.box(P[0],e+.01,P[1],.014,.07,.022,0xd9a86a,3)}u+=l+w(.06,.2)}};etend(-4.5,-1.7,4.5,-1.3,3.05,7);etend(-4.5,1.2,-.4,2.9,2.95,9);etend(1.0,2.0,4.5,1.2,2.95,11);M.at(-1.2,2.72,-1.6,0,()=>{M.sheet([[-.13,.12,0],[.13,.12,0],[.16,-.2,.01,.01],[-.16,-.2,.01,.01]],0xf6c244,9);for(const s of [-1,1])M.sheet([[s*.12,.12,0],[s*.24,.0,0],[s*.19,-.05,0],[s*.12,.03,0]],0xf6c244,9)})
  meubler.atre(M,-3.25,3.2,0,{c:0xd3dde0,linteau:0x6f97a3});M.at(-3.25,.62,2.75,0,()=>{M.lathe(0,-.18,0,[[.14,0],[.32,.12],[.34,.3],[.3,.34],[.31,.38]],0x3b3f55,4,15);M.disc(0,.17,0,.3,0xdff2f6,0,14);for(let i=0;i<5;i++)M.ball(.14*sin(i*1.3),.19,.14*cos(i*1.3),.07,.05,.07,0xffffff,0,6)});meubler.etagere(M,-4.45,.7,-.9,-PI/2,2.5,4,.42,(k,y)=>{for(let i=0;i<10;i++){const c=pick([0xe0702f,0x9fc4dd,0xf0d27a,0xffffff,0xb9d8c4],i*3+k);M.lathe(-1.1+i*.245,y,0,[[.075,0],[.085,.03],[.085,.17],[.055,.21]],0xdff2f6,4,9);M.box(-1.1+i*.245,y+.09,0,.07,.1,.05,c,0,{rz:.3*(i%3-1)});M.cyl(-1.1+i*.245,y+.225,0,.058,.058,.03,c,9,8)}},0x8fb0b8,.26)
  for(let i=0;i<20;i++){const k=i<10?0:i<16?1:2,j=i<10?i:i<16?i-10:i-16,n=[4,3,2][k],x=3.05+(j%n)*.36+.18*k,z=-2.85+floor(j/n)*.36+.18*k;M.at(x,k*.3,z,i,()=>{M.lathe(0,0,0,[[.12,0],[.16,.27],[.145,.27],[.11,.03]],0x9a6a3c,3,11);M.lathe(0,.2,0,[[.146,-.012],[.158,0],[.146,.012]],iron,4,11)})}
  for(const y of [0,.9])M.at(3.7,y,3.0,-PI/2,()=>{M.box(0,.42,0,1.0,.16,1.95,0xffffff,9,{soft:.25});M.box(0,.3,0,1.06,.1,2.0,0x8fb0b8,11);M.box(0,.525,-.2,1.02,.05,1.35,y?0x3f7257:0xe0702f,9);M.ball(0,.55,.7,.34,.09,.17,0xffffff,9,10)});for(const x of [2.72,4.62])for(const z of [2.45,3.52])M.box(x,1.0,z,.09,2.0,.09,0x6f97a3,3);M.at(3.9,0,-.4,0,()=>{M.lathe(0,0,0,[[.34,0],[.4,.55],[.38,.56]],0x9a6a3c,3,15);for(const k of [.12,.42])M.lathe(0,k,0,[[.355+.09*k,-.02],[.372+.09*k,0],[.355+.09*k,.02]],iron,4,15);M.disc(0,.5,0,.37,0x7fc4dc,0,14)})
  M.at(.6,0,3.15,0,()=>{M.box(0,.84,0,1.9,.06,.62,0xf6ead0,9);for(const s of [-1,1])for(const q of [-1,1])M.strand([[s*.8,0,q*.24],[-s*.0+s*.35,.45,-q*.0],[s*.75,.82,-q*.2]],()=>.026,0x8a5a34,3,5);for(let i=0;i<4;i++)M.box(-.6+i*.32,.91+.05*(i%2),0,.28,.08+.05*(i%2),.3,[0xffffff,0x9fc4dd,0xf4e6c8,0xe8a08a][i],9);M.at(.65,.87,0,.4,()=>{M.box(0,.05,0,.15,.1,.26,iron,4,{taper:.2});tube5(M,[[0,.1,.08],[0,.18,.05],[0,.18,-.06],[0,.1,-.08]],.015,0x8a5a34,3,5)})});M.at(-2.0,0,-2.6,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<7;i++)M.ball(x+.1*sin(i*2.4),y+.06*(i%3),z+.1*cos(i*2.4),.13,.06,.12,pick([0xffffff,0x9fc4dd,0xe8a08a,0xf0d27a],i),9,7)}),{s:1.4});meubler.lustre(M,.8,2.75,-.4,.5,6,0x8fb0b8)}}
interieurs7.gradins={w:9.6,d:7.8,h:3.9,zoom:7.9,sol:['lames',0xc79a5e,.5],lampes:[[-3.6,1.3,-1.2,11,true],[.6,3.0,.2,16]],feux:[[-4.1,.25,-1.2,1.0]],
 mur:{fond:[0xf4e6c4,1],genre:'planches',bas:[0x9a2a2a,11,1.0],bois:0x7a4a30,porche:0x9a2a2a},
 blocs:[[.8,3.1,4.6,1.5],[-4.35,-1.2,.9,2.1],[4.15,-.6,1.1,2.2],[-3.4,2.9,1.9,1.3]],ronds:[[2.9,-2.7,.45],[-2.4,-2.7,.4]],
 places:{anselme:[[-3.1,-1.0,PI/2,'raconte',.525,.1],[.8,2.57,0,'assisMains',.6,.1]],clarisse:[[3.0,.9,-PI/2,'lit'],[1.4,-1.5,2.6,'regarde2']],lison:[[.5,-.4,PI,'danse'],[1.9,1.9,.2,'cloche']]},lits:{anselme:L8(-3.4,2.85,PI/2,.74),clarisse:L8(4.1,-.6,PI,.74),lison:L8(1.9,3.35,PI/2,1.5)},drap:{anselme:0x8a2a2a,clarisse:0x23202c,lison:0xd8587a},
 regards:[['La coupe cabossée',-3.5,-2.5,'Trois ans qu\u2019Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,1.7,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d\u2019une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['L\u2019arène de craie',.4,-1.1,'Un cercle à la craie, avec la ligne de touche. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l\u2019hiver dernier.']],
 murs:{nord:(M,L)=>{craft.banner(M,-.9,3.6,1.1,1.5,0xb52a2a,m=>craft.sun(m,.7));craft.banner(M,.8,3.6,1.1,1.5,0x1f4d9c,m=>craft.sun(m,.7));craft.window(M,-3.6,2.3,1.0,1.3,dice(111),{lit:true,frame:0x7a4a30});for(let i=0;i<9;i++){const x=1.9+i*.33;M.sheet([[x,3.25,-.05],[x+.26,3.25,-.05],[x+.13,2.95,-.06]],[0xf6c244,0xd8587a,0x4f8fd0][i%3],9)}tube5(M,[[1.8,3.27,-.05],[3.2,3.2,-.05],[4.9,3.27,-.05]],.008,0xc9a870,9,3)},
  est:(M,L)=>{M.box(1.9,2.15,-.06,1.7,1.1,.05,0x23302c,0);for(const s of [-1,1])M.box(1.9+s*.88,2.15,-.07,.07,1.2,.08,0x7a4a30,3);for(const y of [1.56,2.74])M.box(1.9,y,-.07,1.83,.07,.08,0x7a4a30,3);for(let j=0;j<2;j++)for(let i=0;i<9;i++)M.box(1.25+i*.15+(floor(i/5)*.05),2.35-j*.42,-.095,.022,.24,.004,0xf6f0e2,0,{rz:i%5===4?1.1:.04});craft.window(M,-1.9,2.3,1.0,1.3,dice(112),{lit:true,frame:0x7a4a30})},
  ouest:(M,L)=>{M.box(-2.35,1.5,-.16,1.9,.05,.3,0x7a4a30,3);for(let i=0;i<5;i++)M.at(-3.1+i*.38,1.53,-.16,0,()=>{const s=[.9,1.2,.7,1.05,.8][i],c=[brass,0xc9d3e6,brass,0xc98a4a,0xc9d3e6][i];M.lathe(0,0,0,[[.09*s,0],[.09*s,.03],[.025*s,.06],[.025*s,.13],[.09*s,.2],[.12*s,.32],[.1*s,.32]],c,0,12);for(const f of [-1,1])tube5(M,[[f*.1*s,.3*s,0],[f*.18*s,.26*s,0],[f*.07*s,.17*s,0]],.011,c,0,4)});for(let i=0;i<4;i++)M.at(1.0+i*.55,2.3,-.08,0,()=>{for(const s of [-1,1]){M.box(0,0,-.01*s,.04,1.0,.02,0xc9d3e6,0,{rz:s*.7});M.box(-s*.3,-.36,-.01*s,.17,.03,.03,brass,0,{rz:s*.7})}M.ball(0,0,-.04,.13,.15,.05,[0xb52a2a,0x1f4d9c,0xf6c244,0x2f8f6a][i],0,11)})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.2,1.1,1.4,dice(113+s),{lit:true,frame:0x7a4a30,cols:3})}},
 meuble(M,r,g){
  const C=[0xb52a2a,0x1f4d9c,0xf6c244,0xf6ead0,0x2f8f6a,0xd8587a];for(let k=0;k<3;k++){M.box(.8,.23+k*.46,2.68+k*.5,4.6,.46,.56,0xb98350,11);M.box(.8,.465+k*.46,2.62+k*.5,4.7,.05,.62,0x9a6a3c,3);if(k<2)for(let i=0;i<5;i++)M.ball(-1.0+i*.9+(k%2)*.3,.54+k*.46,2.66+k*.5,.27,.075,.2,C[(i*2+k)%6],9,11)}for(let i=0;i<4;i++)M.box(-1.75,.1+i*.23+.0,2.35+i*.35,.5,.2+i*.0,.36,0x9a6a3c,11);M.box(1.9,1.46,3.38,1.95,.12,.75,0xf6ead0,9,{soft:.3});M.box(2.1,1.54,3.38,1.5,.06,.78,0xd8587a,9,{soft:.3});M.ball(1.1,1.58,3.38,.16,.08,.3,0xffffff,9,10);for(let i=0;i<9;i++)M.cyl(.95+i*.24,1.62,2.98,.016,.016,.42,0x7a4a30,3,5);M.box(1.9,1.84,2.98,2.05,.045,.06,0x7a4a30,3);M.at(-.2,1.45,3.6,.4,()=>{M.ball(0,.1,0,.13,.11,.2,0xd99a4a,9,11);M.ball(.0,.2,-.17,.09,.085,.085,0xd99a4a,9,10);for(const s of [-1,1])M.sheet([[s*.03,.26,-.17],[s*.085,.27,-.16],[s*.075,.35,-.165]],0xb9762f,9);tube5(M,[[0,.06,.18],[.14,.04,.26],[.2,.06,.14]],.028,0xd99a4a,9,6);for(const s of [-1,1])M.box(s*.035,.21,-.25,.03,.006,.006,ink)})
  rond5(M,0,0,0,.001,.001,brass,3);{const p=[];for(let i=0;i<=40;i++){const v=i/40*tau;p.push([.5+1.45*sin(v),.012,-.5+1.45*cos(v)])}M.strand(p,()=>.018,0xfdfaf2,0,4,{flat:1})}M.box(.5,.01,-.5,2.86,.006,.03,0xfdfaf2,0,{ry:.3});for(const [x,z,q] of [[-.8,.6,.7],[1.6,-1.7,-.9]])M.at(x,.03,z,q,()=>{M.box(0,0,.1,.05,.02,.62,0xd9b27a,3);M.box(0,0,-.24,.2,.026,.035,0xa9713f,3);M.box(0,0,-.34,.03,.026,.16,0x8a5a34,3)})
  meubler.atre(M,-4.25,-1.2,-PI/2,{c:0xc98a68,linteau:0x7a4a30});meubler.fauteuil(M,-2.95,-1.0,PI/2,0x8a2a2a);meubler.rond(M,-2.7,-1.0,.95,[0x5a1f22,0xf6c244,0x8a2a2a]);M.at(-3.5,0,-2.75,0,()=>{meubler.tabouret(M,0,0,0x9a6a3c);M.lathe(0,.47,0,[[.09,0],[.09,.03],[.03,.06],[.03,.14],[.1,.2],[.14,.36],[.12,.37]],0xc9ab5a,0,13);tube5(M,[[0,.8,0],[.02,1.02,0],[.05,1.1,0]],.008,0x5f8f3f,0,4);for(let k=0;k<8;k++){const e=k*tau/8;M.ball(.06+.05*sin(e),1.12+.05*cos(e),-.02,.02,.034,.012,0xffffff,0,5,{rz:-e})}M.ball(.06,1.12,-.035,.026,.026,.014,0xf6c244,0,7)})
  meubler.lit(M,-3.4,2.85,PI/2,{w:1.15,l:1.95,c:0x8a2a2a,bois:0x7a4a30});M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.24,0],[.06,.05],[.05,1.15]],0x7a4a30,3,10);M.lathe(0,1.15,0,[[.0,0],[.17,.02],[.2,.06],[.18,.07]],0x9a6a3c,3,12);for(let i=0;i<16;i++)tube5(M,[[.15*sin(i*2.4),1.2,.15*cos(i*2.4)],[.17*sin(i*2.4+.8),1.23+.02*(i%2),.17*cos(i*2.4+.8)]],.007,0xd9b05a,9,3);M.at(0,1.2,0,.6,()=>{M.ball(0,.09,0,.06,.066,.1,0x9aa4b4,0,9);M.ball(0,.17,-.065,.04,.04,.042,0x7a8a9a,0,8);M.lathe(0,.166,-.1,[[.011,0],[0,.03]],0xf0a03c,0,5,{rx:-PI/2})})})
  meubler.lit(M,4.1,-.6,PI,{w:1.05,l:1.95,c:0x23202c,bois:0xf0e6d2});for(let i=0;i<4;i++)M.box(4.1,.77,-1.15+i*.36,1.08,.012,.16,0xf8f4ea,9);M.at(3.95,0,1.0,-PI/2,()=>{M.lathe(0,0,0,[[.24,0],[.05,.05],[.04,.95]],0x3a3040,3,10);M.box(0,1.05,-.02,.56,.04,.42,0x3a3040,3,{rx:-.45});M.box(0,1.1,-.03,.5,.05,.36,0xfff8e6,0,{rx:-.45});M.box(0,1.128,-.035,.01,.01,.36,0xc52323,0,{rx:-.45})});M.at(2.9,0,-2.7,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<8;i++)M.ball(x+.1*sin(i*2.4),y+.05*(i%3),z+.1*cos(i*2.4),.09,.08,.09,C[i%6],9,8)}),{s:1.3});meubler.poutres(M,[-1.6,1.0],3.9,9.5,0x7a4a30);meubler.lustre(M,.6,3.05,.2,.6,7)}}
interieurs7.soupe={w:9.8,d:7.4,h:3.4,zoom:7.6,sol:['tomettes',0xc47850],lampes:[[-.2,1.2,1.9,14,true],[.2,2.5,-.7,14]],feux:[[-1.25,.3,2.95,.8],[.0,.3,2.95,.9],[1.25,.3,2.95,.8]],
 mur:{fond:[0xf0e0b0,1],genre:'colombes',croix:true,pas:1.7,bas:[0x6d9a48,11,.95],bois:0x6a5a34,porche:0x6a5a34},
 blocs:[[0,3.15,4.4,1.0],[0,-.2,1.7,1.7],[4.35,1.0,.95,4.4],[-4.4,-1.6,.8,2.2]],ronds:[[-3.6,2.8,.6],[-3.9,.9,.45],[3.2,-2.7,.5]],
 places:{colas:[[-1.25,2.1,0,'sert'],[-3.2,1.2,PI/2,'range']],thibaud:[[.0,2.1,0,'coupe'],[1.3,-.2,PI/2,'assisTable',.54]],martin:[[1.25,2.1,0,'sert'],[-1.3,-.4,-PI/2,'assisTable',.54]]},lits:{colas:L8(4.3,2.35,PI,.62),thibaud:L8(4.3,.95,PI,.62),martin:L8(4.3,-.45,PI,.62)},drap:{colas:0x6d9a48,thibaud:0x28406f,martin:0x9a6a44},
 regards:[['Les trois soupes',.0,1.75,'Trois marmites, trois cuillères, trois silences. Goûter la soupe d\u2019un autre est interdit depuis « l\u2019affaire du poireau ». Personne n\u2019ose la raconter.'],['La règle au mur',-2.6,1.3,'« 1. Chacun sa casserole. 2. Pas de fromage dans les bottes. 3. Colas range ses légumes DEHORS. » Le trois est souligné. Un radis pousse sous la ligne.'],['La lettre pliée',3.0,-1.6,'« Cher Orage, tu as des yeux très\u2026 » C\u2019est l\u2019écriture de Martin. Orage est un cheval. La lettre a huit pages.']],
 murs:{nord:(M,L)=>{for(let i=0;i<3;i++)M.at(-1.25+i*1.25,2.4,-.1,0,()=>{for(let k=0;k<4;k++){const c=[0xc9713c,0x6b7590,0xc98a4a][i];M.cyl(-.3+k*.2,.0-.03*k,-.03,.1-.012*k,.1-.012*k,.05,c,0,12,{rx:PI/2});M.box(-.3+k*.2,.2-.03*k,-.03,.02,.24,.015,iron,0)}});M.box(0,2.66,-.1,4.3,.05,.1,0x6a5a34,3);craft.window(M,-3.6,2.0,1.0,1.1,dice(121),{lit:true,frame:0x6a5a34,box:true});craft.window(M,3.3,2.0,.9,1.1,dice(122),{lit:true,frame:0x6a5a34})},
  ouest:(M,L)=>{for(const y of [1.35,1.85,2.35])M.box(1.6,y,-.2,2.1,.05,.38,0x8a6a3e,3);for(let k=0;k<3;k++)for(let i=0;i<4;i++)M.at(.85+i*.5,1.38+k*.5,-.2,0,()=>{const c=[[0xd99a3a,0xf6d778],[0xe8d9a8,0xfdf6e0],[0xb5502a,0xf6c868]][(i+k)%3];M.lathe(0,0,0,[[.16,0],[.19,.03],[.19,.13],[.16,.16],[0,.165]],c[0],0,14);if((i+k)%2)M.box(.08,.085,-.14,.16,.12,.1,c[1],0)});for(let i=0;i<5;i++)M.at(-1.4+i*.34,2.6,-.12,0,()=>craft.herbs(M,0,0,0,.8,[0x5f7f45,0x8a9a5a][i%2],[0xe0b43a,0xd8587a,0x8a5fc9][i%3]))},
  sud:(M,L)=>{craft.window(M,-3.1,1.95,1.1,1.2,dice(123),{lit:true,frame:0x6a5a34,cols:3});M.at(3.0,1.9,-.1,0,()=>{for(let i=0;i<3;i++)rond5(M,-.5+i*.5,0,-.04,.17,.022,[0x8a5a34,0x5a3a22,0xb98a4c][i],14,{l:9});M.box(0,.3,-.03,1.6,.08,.05,0x6a5a34,3)});M.at(3.0,1.15,-.08,0,()=>{M.box(0,0,0,.62,.46,.03,0x6a5a34,3);M.box(0,0,-.018,.52,.36,.01,0xbfe0e8,0);M.ball(.02,-.02,-.024,.16,.09,.006,0x7a4a2c,0,12);M.ball(-.13,.07,-.026,.06,.08,.006,0x7a4a2c,0,9);for(let i=0;i<4;i++)M.box(-.09+i*.07,-.13,-.024,.018,.12,.006,0x7a4a2c,0)})},est:(M,L)=>{}},
 meuble(M,r,g){
  M.at(0,0,3.2,0,()=>{M.box(0,.42,0,4.4,.84,.95,0xd8b48a,7,{fade:.7});M.box(0,.87,-.02,4.55,.07,1.05,0x8a7a6a,10);for(let i=0;i<3;i++){const x=-1.25+i*1.25;M.box(x,.36,-.47,.62,.44,.04,0x1c1012);M.lathe(x,.58,-.49,[[.31,0],[.35,.0],[.35,.06],[.31,.06]],0x8a7a6a,2,10,{rx:PI/2,arc:PI,from:-PI/2,sz:1});M.at(x,.9,-.12,0,()=>{const c=[0x5f8f3f,0x3b3f55,0xc9713c][i];M.lathe(0,0,0,[[.18,0],[.29,.06],[.3,.24],[.27,.3],[.29,.33]],c,0,16);M.disc(0,.27,0,.265,[0x9fc46a,0xf6e2a0,0xe0803a][i],0,15);for(let k=0;k<4;k++)M.ball(.12*sin(k*1.7),.28,.12*cos(k*1.7),.045,.03,.045,[[0xe8762c,0x5f8f3f],[0xffffff,0xf0c04a],[0xd8483c,0xf0dcb4]][i][k%2],0,7);tube5(M,[[.1,.24,-.05],[.26,.52,-.12]],.014,0xb98350,3,5);for(const f of [-1,1])M.lathe(f*.31,.2,0,[[.02,-.03],[.035,0],[.02,.03]],c,0,7,{rz:PI/2})})}M.lathe(0,1.95,.2,[[2.1,0],[1.8,.16],[.7,.8],[.5,1.5]],0xf0e0b0,1,4,{from:PI/4,sz:.36})})
  M.lathe(0,0,-.2,[[.5,0],[.42,.05],[.12,.12],[.1,.7]],0x7a5a30,3,14);M.cyl(0,.75,-.2,.84,.84,.07,0xb98350,3,20);meubler.chaise(M,1.35,-.2,PI/2,0x28406f,0xf0b43c,.475);meubler.chaise(M,-1.35,-.4,-PI/2,0x7a5230,0x6d9a48,.475);M.at(-.1,0,-1.45,.1,()=>{craft.crate(M,0,0,.55,0,0)});for(let i=0;i<3;i++){const v=i*tau/3+.4,x=.5*sin(v),z=-.2+.5*cos(v);M.lathe(x,.785,z,[[.05,0],[.13,.04],[.15,.09],[.13,.09]],[0x6d9a48,0x28406f,0x9a6a44][i],0,13);M.disc(x,.86,z,.13,[0x9fc46a,0xf6e2a0,0xe0803a][i],0,12);M.box(x*.55,.79,z*.55-.1,.03,.01,.2,0xc9d3e6,0,{ry:v})}craft.loaf(M,.05,.79,-.2,.5,1.0)
  M.box(4.35,1.05,.95,1.0,.05,4.35,0x8a6a3e,3);M.box(4.35,2.2,.95,1.05,.09,4.45,0x6a5a34,3);for(let i=0;i<4;i++)M.box(4.35,1.1,-1.18+i*1.42,1.0,2.2,.09,0x7a5f38,11);for(let i=0;i<3;i++){const z=-.47+i*1.42,c=[0x9a6a44,0x28406f,0x6d9a48][i];M.box(4.38,.42,z,.92,.4,1.32,0x7a5f38,11);M.box(4.36,.66,z,.88,.12,1.3,0xf6ead0,9,{soft:.3});M.box(4.34,.735,z-.12,.9,.06,1.02,c,9,{soft:.3});M.ball(4.36,.76,z+.5,.32,.08,.14,0xffffff,9,9);for(const s of [-1,1])meubler.rideau(M,3.84,2.12,z+s*.52,PI/2,.32,1.9,[c,mixColor(c,0xffffff,.3)]);M.ball(4.7,1.3,z,.05,.05,.05,brass,0,7)}
  for(let i=0;i<3;i++)craft.pumpkin(M,-3.85+i*.42,0,2.95-.2*(i%2),.24-.03*i,i===1?0xcfa040:0xe8762c);for(let i=0;i<4;i++)craft.cabbage(M,-4.3+.3*(i%2),.02,2.1-.3*i,.17,i%2?0x8a5a8a:0x9fc46a);M.at(-3.9,0,.9,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<9;i++)craft.carrot(M,x+.09*sin(i*2.4),y+.08,z+.09*cos(i*2.4),i,0xe8762c,.16)}),{s:1.3});M.at(-4.4,0,-1.6,PI/2,()=>{M.box(0,.75,0,2.1,.09,.12,0x7a5230,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.85,.37,q*.2,.08,.76,.08,0x7a5230,3,{rx:-q*.26});for(let i=0;i<2;i++)M.at(-.5+i,.8,0,0,()=>{M.ball(0,.05,0,.3,.1,.26,i?0x8a4a26:0x5a2f1c,9,13);M.ball(0,.16,.2,.18,.08,.06,i?0x8a4a26:0x5a2f1c,9,9);for(const s of [-1,1])M.sheet([[-.16,.02,s*.24],[.16,.02,s*.24],[.1,-.32,s*.32],[-.1,-.32,s*.32]],0x6a3a22,9)})});M.at(3.2,0,-2.7,.5,()=>{for(const s of [-1,1]){M.lathe(s*.13,.05,0,[[.075,0],[.08,.2],[.1,.34],[.09,.35]],0x4a2f22,0,11);M.ball(s*.13,.05,-.07,.075,.055,.14,0x4a2f22,0,10)}M.lathe(.13,.36,0,[[.07,0],[.075,.07],[0,.09]],0xf0b43c,0,10)});meubler.poutres(M,[-1.8,.7],3.4,9.7,0x6a5a34);for(let i=0;i<8;i++){const x=-3.2+i*.9;tube5(M,[[x,3.2,-1.8],[x,2.95,-1.8]],.007,0xc9a870,9,3);for(let k=0;k<4;k++)M.ball(x+.04*sin(k*2),2.92-.07*k,-1.8+.04*cos(k*2),.05,.045,.05,i%3===0?0xf6f0e2:i%3===1?0xd8483c:0xd9a04a,0,6)}meubler.lustre(M,.2,2.65,-.7,.5,6)}}
interieurs7.epices={w:9.0,d:8.0,h:4.3,zoom:8.0,sol:['dalles',0xe8d2a8,.9,0xb5684a],lampes:[[1.4,2.7,.3,16],[-2.4,1.1,1.6,9,true]],
 mur:{fond:[0xf6dca4,1],genre:'lisse',bas:[0x8a2444,1,1.2],bois:0x7a4a2c,porche:0x8a2444},
 blocs:[[.2,3.4,5.4,.8],[-3.5,.6,1.3,1.4],[3.6,2.7,1.5,2.1],[4.05,-1.5,.8,2.0]],ronds:[[-.4,-.4,.62],[-3.6,-2.6,.5],[2.6,-3.0,.4]],
 places:{safiya:[[.8,2.6,0,'pese'],[-2.55,.6,PI/2,'consigneDebout'],[-.4,.75,PI,'offre']]},lits:{safiya:L8(3.6,2.6,PI,.62)},drap:{safiya:0x8a2444},
 regards:[['Le grand livre',-3.1,1.7,()=>'Colonne de gauche : « poivre, une livre ». Colonne de droite : « l\u2019histoire du puits ». Sous ton nom : « '+prenom7()+' : une victoire racontée, avec les gestes. » Payé.'],['L\u2019arc-en-ciel',.2,2.3,'Du blanc au noir, soixante bocaux. Un seul est vide, entre le safran et le curcuma. L\u2019étiquette dit : « Celui que je cherche encore. »'],['La carte aux punaises',3.3,-.6,'Chaque punaise est une histoire achetée. Il y en a plus que de villes.']],
 murs:{nord:(M,L)=>{const N=[0xfdf6e4,0xf6e2a0,0xf6c868,0xf0b43c,0xf09a2c,0xe8762c,0xd8582c,0xc9402c,0xa82a2a,0x8a2444,0x7a3a5a,0x5f8f3f,0x4a7a4a,0x7a5a34,0x5a3a24,0x3a2a24];for(let k=0;k<4;k++){M.box(-.1,1.42+k*.6,-.2,5.6,.05,.36,0x8a5a34,3);for(let i=0;i<15;i++){const c=N[(i+k)%16];if(i===4&&k===1){M.lathe(-2.7+i*.372,1.45+k*.6,-.2,[[.1,0],[.115,.04],[.115,.24],[.08,.3],[.09,.33]],0xdff2f6,0,10);continue}M.lathe(-2.7+i*.372,1.45+k*.6,-.2,[[.1,0],[.115,.04],[.115,.24],[.08,.3]],c,0,10);M.lathe(-2.7+i*.372,1.75+k*.6,-.2,[[.09,0],[.095,.03],[.05,.05],[.02,.08],[0,.085]],0xb98a58,3,9)}}for(const s of [-1,1])M.box(-.1+s*2.82,2.45,-.2,.08,2.6,.4,0x7a4a2c,3);craft.window(M,-3.7,2.4,.9,1.5,dice(131),{lit:true,arch:true,stone:true})},
  est:(M,L)=>{M.box(1.5,2.5,-.04,2.3,1.6,.03,0xf0dcae,0);for(const s of [-1,1])M.cyl(1.5,2.5+s*.83,-.06,.035,.035,2.5,0x7a4a2c,3,8,{rz:PI/2});for(const [x,y,w,h] of [[.95,2.7,.42,.3],[1.8,2.75,.5,.34],[1.45,2.2,.34,.24],[2.2,2.15,.28,.2]])M.ball(x,y,-.055,w,h,.006,0xc9b06a,0,12,{bump:.12});for(let i=0;i<22;i++)M.ball(.6+(i*.37%1)*1.8,2.0+(i*.61%1)*1.0,-.07,.022,.022,.014,[0xc52323,0x2f7391,0xf0b43c][i%3],0,5);tube5(M,[[.8,2.6,-.065],[1.3,2.4,-.065],[1.9,2.8,-.065],[2.3,2.2,-.065]],.006,0xc52323,0,3);craft.window(M,-2.3,2.4,1.0,1.6,dice(132),{lit:true,arch:true,stone:true})},
  ouest:(M,L)=>{craft.window(M,-.5,2.5,1.2,1.7,dice(133),{lit:true,arch:true,stone:true});for(const s of [-1,1])meubler.rideau(M,-.5+s*.85,3.5,-.12,0,.4,2.2,[0x8a2444,0xe8a83c]);for(let i=0;i<7;i++)M.at(-3.1+i*.28,2.6-.12*(i%2),-.1,0,()=>{for(let k=0;k<5;k++)M.ball(.02*sin(k),-.09*k,-.02,.04,.055,.035,i%2?0xc52323:0xd8582c,0,6);tube5(M,[[0,.5,0],[0,0,0]],.005,0xc9a870,9,3)})},
  sud:(M,L)=>{craft.window(M,-3.0,2.3,1.0,1.5,dice(134),{lit:true,arch:true,stone:true});for(let j=0;j<3;j++)for(let i=0;i<4;i++)craft.plate(M,2.3+i*.5,1.6+j*.5,-.05,.19,pick([0x2f7391,0x8a2444,0xe8a83c,0x2f8f6a],i+j),pick([0xf6ead0,0xf6c868],i+j),{rx:-PI/2+.08})}},
 meuble(M,r,g){
  M.at(.2,0,3.3,0,()=>{M.box(0,.45,0,5.4,.9,.62,0x8a5a34,11);M.box(0,.93,-.03,5.6,.06,.78,0xe8d2a8,10);for(let i=0;i<7;i++)M.at(-2.3+i*.55,.96,-.1,0,()=>craft.spice(M,0,0,0,.2,[0xf0b43c,0xc9402c,0x6d9a48,0xe8762c,0x7a3a24,0xf6e2a0,0x8a2444][i],{h:.85}));craft.scales(M,1.95,.96,-.02,1,.2,.1)})
  meubler.tapis(M,-.4,-.4,3.6,3.0,[0x8a2444,0xe8a83c,0x2f5f6f,0xf6dca4]);M.lathe(-.4,0,-.4,[[.42,0],[.34,.04],[.12,.1],[.12,.3]],0x7a4a2c,3,12);M.cyl(-.4,.33,-.4,.6,.6,.05,0xc98a4a,0,20);M.lathe(-.4,.355,-.4,[[.6,0],[.62,.02],[.58,.03]],0xe8a83c,0,20);M.lathe(-.55,.36,-.45,[[.07,0],[.13,.06],[.12,.16],[.06,.22],[.07,.24],[0,.27]],0xc9d3e6,0,13);tube5(M,[[-.44,.48,-.45],[-.34,.52,-.45],[-.31,.6,-.45]],.014,0xc9d3e6,0,5);for(const [x,z] of [[-.2,-.2],[-.15,-.55]])M.lathe(x,.36,z,[[.03,0],[.045,.04],[.045,.08]],0x2f7391,0,9);for(let i=0;i<6;i++){const v=i*tau/6+.3;M.ball(-.4+1.25*sin(v),.13,-.4+1.1*cos(v),.34,.13,.3,[0x8a2444,0xe8a83c,0x2f5f6f,0xd8582c,0x5f8f3f,0x7a3a5a][i],9,13);M.ball(-.4+1.25*sin(v),.25,-.4+1.1*cos(v),.03,.02,.03,0xf6c868,9,5)}
  M.at(-3.5,0,.6,-PI/2,()=>{M.box(0,.42,0,1.3,.84,.9,0x7a4a2c,11);M.box(0,.95,-.04,1.4,.06,1.0,0x8a5a34,3,{rx:-.2});M.box(-.1,1.02,-.06,.8,.05,.55,0xfff3d6,0,{rx:-.2});M.box(-.1,1.05,-.06,.012,.012,.55,0x8a2444,0,{rx:-.2});for(let i=0;i<6;i++)M.box(-.3+.4*(i%2),1.052+.012*floor(i/2),.08-.14*floor(i/2)-.06,.28,.003,.012,0x5a4a58,0,{rx:-.2});candle(M,.5,1.05,.2);M.lathe(.45,.98,-.3,[[.04,0],[.055,.03],[.03,.08]],0x26304f,0,8)})
  for(const [x,z,c,s] of [[-3.9,-2.5,0xc9402c,1],[-3.35,-2.85,0xf0b43c,.85],[-3.95,-3.2,0x5a3a24,.9]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.22,0],[.29,.1],[.28,.36],[.22,.46],[.27,.5],[.24,.51]],0xd9bf8e,9,13);M.ball(0,.44,0,.22,.12,.22,c,12,12)},{s});M.at(3.6,0,2.65,PI,()=>{M.box(0,.28,0,1.35,.5,2.0,0x8a5a34,11);M.box(0,.58,0,1.3,.14,1.95,0xf6ead0,9,{soft:.3});M.box(0,.665,-.2,1.32,.06,1.45,0x8a2444,9,{soft:.3});for(let i=0;i<3;i++)M.ball(-.4+i*.4,.75,.72,.24,.12,.17,[0xe8a83c,0x2f5f6f,0xd8582c][i],9,10)});for(const [x,z] of [[2.9,1.65],[4.35,1.65],[2.9,3.75]])M.box(x,1.6,z,.08,3.2,.08,0x7a4a2c,3);for(const [x0,z0,x1,z1] of [[2.9,1.65,4.35,1.65],[2.9,1.65,2.9,3.75]])M.box((x0+x1)/2,3.2,(z0+z1)/2,abs(x1-x0)+.1,.08,abs(z1-z0)+.1,0x7a4a2c,3);meubler.rideau(M,3.1,3.15,1.68,0,.5,2.9,[0xe8a83c,0xf6dca4]);meubler.rideau(M,2.92,3.15,3.4,PI/2,.6,2.9,[0xe8a83c,0xf6dca4]);meubler.coffre(M,4.0,-1.5,-PI/2,1.5,0x8a2444);meubler.livres(M,4.0,.62,-1.5,.7,dice(136),{L:[0x8a2444,0xe8a83c,0x2f5f6f,0x5f8f3f]})
  for(const [x,y,z,c] of [[1.4,2.9,.3,0xe8a83c],[-1.4,3.2,-1.0,0xc9402c],[.2,3.3,1.5,0x2f8f8a],[-2.6,3.1,1.0,0x8a5fc9]]){tube5(M,[[x,4.3,z],[x,y+.22,z]],.009,iron,0,4);M.lathe(x,y-.2,z,[[.03,0],[.12,.06],[.17,.18],[.12,.32],[.05,.4]],c,0,10,{glow:-.8});for(const k of [.05,.18,.33])M.lathe(x,y-.2+k,z,[[.125+.05*(k===.18),-.01],[.14+.05*(k===.18),0],[.125+.05*(k===.18),.01]],brass,0,10)}}}
interieurs7.cabane={w:7.2,d:6.4,h:2.9,zoom:6.9,sol:['lames',0x9a8468,.34],lampes:[[-2.0,1.1,1.7,11,true],[.4,2.1,-.6,11]],feux:[[-2.55,.25,2.35,.8]],
 mur:{fond:[0x5a7f8a,11],genre:'bordages',bois:0x4a5a5f,porche:0x3a4f58},
 blocs:[[.3,1.6,1.3,.8],[2.9,.3,1.0,2.4],[-2.55,2.7,1.0,.9]],ronds:[[-2.7,-.6,.45],[2.3,-2.4,.45],[-2.5,-2.3,.4]],
 places:{goulven:[[.3,.85,PI,'assisTable',.54],[-1.7,2.0,PI/2+.4,'chauffe'],[1.6,-1.2,.6,'contemple']]},lits:{goulven:L8(2.85,.3,PI,.66)},drap:{goulven:0x28506f},
 regards:[['Le dessin du Grand Bleu',1.4,2.0,'Un poisson immense, dessiné cent fois. Sur le dernier, il nage vers le large. En bas, tout petit : « Je ne pouvais pas. Pardon, R. »'],['Le mur mitoyen',2.2,-.9,'Trois coups secs, de l\u2019autre côté. Goulven en rend deux. « C\u2019est comme ça qu\u2019on se dit bonsoir », grogne-t-il. « Depuis trente ans, on est presque bavards. »'],['La seconde tasse',.3,.3,'Une assiette, deux tasses. La seconde n\u2019a pas une trace de café. Elle est lavée tous les matins.']],
 murs:{nord:(M,L)=>{M.at(.9,1.85,-.06,0,()=>{M.box(0,0,0,1.9,.95,.02,0xf0e6cc,0);M.ball(0,0,-.018,.66,.25,.008,0x2f6fa8,0,18);M.sheet([[.55,0,-.02],[.88,.22,-.02],[.8,0,-.02],[.88,-.22,-.02]],0x2f6fa8,0);M.sheet([[-.1,.2,-.02],[.2,.36,-.02],[.24,.18,-.02]],0x24588a,0);M.ball(-.4,.06,-.028,.035,.035,.006,0xffffff,0,8);M.ball(-.41,.06,-.034,.016,.016,.004,ink,0,6);for(let i=0;i<4;i++)M.box(-.5+i*.34,-.36,-.014,.2,.008,.004,0x5a4a58,0,{rz:.04*(i%2)})});for(let i=0;i<5;i++)M.box(.0+i*.42,1.28,-.05,.3,.22,.01,0xf0e6cc,0,{rz:.08*(i%3-1)});for(let i=0;i<5;i++)M.ball(.0+i*.42,1.28,-.058,.1,.04,.005,0x4f8fd0,0,8)},
  est:(M,L)=>{craft.window(M,1.8,1.7,.8,.8,dice(141),{lit:true,frame:0x3a4f58});for(let i=0;i<4;i++)tube5(M,[[-2.6+i*.16,.05,-.12],[-2.5+i*.17,2.5,-.1]],u=>.018*(1-.7*u),[0xb98350,0xd9a86a,0x8a5a34,0xb98350][i],3,5)},
  ouest:(M,L)=>{for(let i=0;i<8;i++)for(let k=0;k<2;k++)tube5(M,k?[[-2.3+i*.34,2.4,-.06],[-2.0+i*.34,1.0,-.1]]:[[-2.0+i*.34,2.4,-.07],[-2.3+i*.34,1.0,-.1]],.007,0x7fa8a0,9,3);for(let i=0;i<7;i++)M.ball(-2.2+i*.38,2.42-.05*(i%2),-.09,.07,.055,.055,i%2?0xf6ead0:0xe2572f,0,8)},
  sud:(M,L)=>{craft.window(M,-2.2,1.6,.9,.9,dice(142),{lit:true,frame:0x3a4f58});M.at(2.2,1.75,-.07,0,()=>{M.ball(0,0,-.05,.42,.17,.05,0x7f98a8,0,14);M.sheet([[.36,0,-.05],[.6,.17,-.05],[.54,0,-.05],[.6,-.17,-.05]],0x6a8494,0);M.box(0,0,.0,1.2,.5,.03,0x4a3a30,3);M.ball(-.26,.04,-.1,.022,.022,.01,0xffffff,0,6)})}},
 meuble(M,r,g){
  for(let k=0;k<7;k++){const z=-2.8+k*.93,p=[];for(let i=0;i<=10;i++){const v=(i/10*2-1);p.push([v*3.55,2.95+.85*(1-v*v)-.0,z])}M.strand(p,()=>.055,0x6a5a48,3,5)}M.box(0,3.78,0,.16,.2,6.2,0x4a3a30,3);for(const s of [-1,1])for(let i=0;i<4;i++){const v=(i+.5)/4,x=s*v*3.4;M.box(x,3.06+.85*(1-(v*.96)**2),0,.8,.03,6.1,i%2?0x5a7f8a:0x54767f,11,{rz:-s*v*.48})}
  meubler.poele(M,-2.55,2.65,0,0x3b3f55,1.0);M.at(-2.55,1.05,2.6,0,()=>{M.lathe(0,0,0,[[.08,0],[.13,.05],[.12,.15],[.05,.2],[0,.21]],0x8a94ab,0,12);tube5(M,[[-.1,.14,0],[0,.3,0],[.1,.14,0]],.01,iron,0,4)})
  meubler.table(M,.3,1.6,0,1.3,.8,.76,0x9a8468,0x6a5a48);meubler.chaise(M,.3,.85,PI,0x6a5a48,0x28506f,.475);craft.plate(M,.15,.785,1.45,.14,0xf6ead0,0x28506f);for(const x of [.5,.72])M.lathe(x,.78,1.5,[[.045,0],[.055,.03],[.055,.11],[.048,.11]],x<.6?0x6a8fa8:0xf6c868,0,10);M.at(-.1,.78,1.75,.3,()=>{M.lathe(0,0,0,[[.09,0],[.1,.02],[.03,.05],[.02,.2],[.07,.24]],brass,0,10);M.lathe(0,.24,0,[[.05,0],[.06,.1],[.045,.2]],0xffe2a0,0,9,{glow:-.9})})
  M.at(2.85,0,.3,PI,()=>{M.box(0,.28,0,.98,.5,2.1,0x4a5a5f,11);M.box(0,.58,0,.94,.12,2.0,0xf0e6d0,9,{soft:.3});for(let i=0;i<8;i++)M.box(0,.655,-.85+i*.19,.98,.05,.18,i%2?0xf0e6d0:0x28506f,9,{soft:.2});M.ball(0,.7,.82,.32,.09,.16,0xffffff,9,9)});M.at(-2.7,0,-.6,0,()=>craft.barrel(M,0,0,1,0),{s:.9});M.at(-2.7,.95,-.6,0,()=>{M.lathe(0,0,0,[[0,0],[.1,.01],[.16,.08],[.15,.09]],0x7a5a34,3,4,{sz:2.0});M.cyl(0,.2,0,.01,.01,.36,0xd9b27a,3,4);M.sheet([[0,.36,0],[0,.1,0],[0,.12,.22]],0xf6ead0,9)});for(const [x,z] of [[-2.55,-2.35],[-2.2,-2.6]]){tube5(M,Array.from({length:22},(_,i)=>[x+.17*sin(i*.9),.04+.013*i,z+.17*cos(i*.9)]),.024,0xc9a870,9,5)}M.at(2.3,0,-2.4,.4,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<5;i++)craft.fish(M,x+.08*sin(i*2),y+.05*i,z+.08*cos(i*2),i,.26,i%2?0x8fb0c4:0x6a8fa8)}),{s:1.3});meubler.tapis(M,.2,-.9,2.2,1.4,[0x3a4f58,0x7fa8a0,0xf0e6d0]);tube5(M,[[.4,3.75,-.6],[.4,2.3,-.6]],.01,iron,0,4);meubler.falot(M,.4,2.05,-.6,1)}}
interieurs7.tablee={w:9.6,d:7.0,h:3.3,zoom:7.6,sol:['dalles',0xdfe8ea,.8,0x4f93b4],lampes:[[-3.4,1.2,1.8,12,true],[.2,2.4,-.1,15]],feux:[[-3.4,.25,2.7,1.0]],
 mur:{fond:[0xeef6f6,1],genre:'planches',bas:[0x2f8fb0,11,1.1],bois:0xf6f2e6,porche:0x2f7391},
 blocs:[[.2,.0,4.4,1.15],[-3.4,2.95,2.0,1.0],[1.0,3.05,3.2,.8],[4.1,2.6,1.2,1.5],[4.2,-1.4,1.0,1.9]],ronds:[[-4.2,-1.0,.4],[-3.8,-2.5,.5]],
 places:{rozenn:[[.8,2.35,0,'coupe'],[-1.2,1.0,0,'accoude']],yann:[[2.0,-.85,PI,'coud',.475],[-3.2,.9,PI/2,'contemple']]},lits:{rozenn:L8(4.1,2.55,PI,.74),yann:L8(4.15,-1.4,PI,.74)},drap:{rozenn:0x2f8fb0,yann:0xc52323},
 regards:[['Le huitième couvert',-1.75,-.95,'Sept chaises pour les amis. À la huitième place, une assiette bleue et une serviette pliée en bateau. Rozenn dit que c\u2019est « pour l\u2019équilibre de la table ».'],['Le tambour à broder',2.9,-1.0,'Un phare, au point de croix, et une vague pas finie. « C\u2019est à un collègue », dit Yann. Son dé à coudre est encore sur son doigt.'],['Le mur mitoyen',-3.9,.3,'Une louche est pendue juste à la bonne hauteur. L\u2019enduit porte une marque ronde : trois coups par soir, trente ans.']],
 murs:{nord:(M,L)=>{craft.window(M,1.0,2.2,1.3,1.1,dice(151),{lit:true,cols:3,frame:0xf6f2e6,box:true});for(let i=0;i<8;i++)craft.plate(M,-1.0+(i%4)*.42-.4,1.75+floor(i/4)*.45,-.05,.17,i%2?0x2f8fb0:0xf6ead0,i%2?0xf6ead0:0xf6c244,{rx:-PI/2+.1});for(let i=0;i<5;i++)M.at(2.3+i*.3,2.45,-.1,0,()=>{M.ball(0,-.18,-.02,.05,.17,.03,i%2?0xb0906a:0x9a7a58,0,9);M.sheet([[-.05,-.36,-.02],[.05,-.36,-.02],[0,-.28,-.02]],0x9a7a58,0);tube5(M,[[0,.1,0],[0,0,0]],.005,0xc9a870,9,3)})},
  ouest:(M,L)=>{craft.window(M,-1.8,2.0,1.0,1.1,dice(152),{lit:true,frame:0xf6f2e6});M.at(1.1,1.7,-.08,0,()=>{M.cyl(0,0,-.03,.012,.012,.7,0xc9d3e6,0,5);M.ball(0,-.36,-.05,.09,.09,.06,0xc9d3e6,0,10);M.lathe(.0,.05,-.005,[[.0,0],[.1,.0],[.1,.006]],0xc9d8da,0,12,{rx:-PI/2})})},
  est:(M,L)=>{for(let j=0;j<2;j++)for(let i=0;i<4;i++)M.at(-2.5+i*.62,2.55-j*.58,-.05,0,()=>{rond5(M,0,0,-.02,.23,.02,0xd9a86a,18,{l:3});M.ball(0,0,-.01,.22,.22,.008,0xfdf8ee,9,14);[()=>{M.box(0,.02,-.02,.06,.2,.004,0xf6f0e2,0);M.box(0,.0,-.024,.06,.04,.004,0xc52323,0);M.box(0,-.09,-.02,.3,.03,.004,0x2f8fb0,0)},()=>{for(let k=0;k<5;k++)M.ball(.05*sin(k*1.257),.05*cos(k*1.257),-.02,.03,.03,.004,0xe0608a,0,6);M.ball(0,0,-.026,.022,.022,.004,0xf6c244,0,6)},()=>{M.ball(0,0,-.02,.12,.05,.004,0x4f8fd0,0,9);M.sheet([[.1,0,-.022],[.17,.05,-.022],[.17,-.05,-.022]],0x4f8fd0,0)},()=>{M.box(0,-.01,-.02,.02,.16,.004,0x28506f,0);M.box(0,.05,-.02,.09,.018,.004,0x28506f,0);tube5(M,[[-.07,-.05,-.02],[0,-.1,-.02],[.07,-.05,-.02]],.009,0x28506f,0,4)}][(i+j*2)%4]()})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.0,1.1,1.2,dice(153+s),{lit:true,frame:0xf6f2e6,cols:3})}},
 meuble(M,r,g){
  meubler.atre(M,-3.4,3.1,0,{c:0xd3dde0,linteau:0x2f7391});M.at(-3.4,.66,2.62,0,()=>{M.lathe(0,-.2,0,[[.15,0],[.36,.14],[.38,.34],[.33,.38],[.35,.42]],0x3b3f55,0,16);M.disc(0,.18,0,.33,0xe8a05a,0,15);for(let i=0;i<5;i++)M.ball(.18*sin(i*1.4),.19,.18*cos(i*1.4),.055,.035,.055,i%2?0xe2572f:0x3a3f55,0,7)})
  meubler.table(M,.2,0,0,4.4,1.1,.78,0xb98350,0x2f7391);M.box(.2,.785,0,4.0,.012,.42,0xf6ead0,9);for(const s of [-1,1]){M.box(.45,.44,s*.86,3.4,.06,.32,0x9a6a3c,3);for(const x of [-1.0,.45,1.9])M.box(x,.21,s*.86,.08,.42,.26,0x2f7391,3)}meubler.chaise(M,-2.35,0,-PI/2,0x2f7391,0x2f8fb0,.475);for(let i=0;i<7;i++){const x=-1.3+floor(i/2)*1.0+(i%2)*.0,z=i%2?.36:-.36;craft.plate(M,x,.79,z,.14,0xf6ead0,0xf6c244);M.lathe(x+.24,.785,z*.7,[[.035,0],[.045,.09],[.04,.09]],0x9fd0e0,0,9)}craft.plate(M,-1.75,.79,0,.15,0x2f6fa8,0xf6ead0);M.at(-1.75,.81,0,.4,()=>{M.sheet([[-.09,0,0],[.09,0,0],[.12,.05,0],[-.12,.05,0]],0xffffff,9);M.sheet([[0,.05,0],[.0,.17,0],[.08,.05,0]],0xffffff,9)});M.at(.4,.79,0,0,()=>{M.lathe(0,0,0,[[.2,0],[.27,.06],[.25,.07]],0x2f8fb0,0,15);for(let i=0;i<5;i++)craft.fish(M,.08*sin(i*2),.05+.02*i,.07*cos(i*2),i*.8,.3,i%2?0x8fb0c4:0xd98a7a)});craft.loaf(M,1.5,.79,.02,.4,1.0)
  M.at(1.0,0,3.1,0,()=>{M.box(0,.42,0,3.2,.84,.75,0x2f7391,11);M.box(0,.87,-.02,3.3,.07,.85,0xc9d6da,10);M.box(-.8,.905,-.02,.9,.02,.5,0x7fc4dc,0);for(let i=0;i<3;i++)craft.fish(M,.3+i*.3,.92,-.1,.3,.34,0x8fb0c4);M.box(1.2,.93,-.1,.5,.04,.34,0xb98350,3);M.box(1.2,.965,-.1,.3,.012,.05,0xc9d3e6,0)});meubler.lit(M,4.1,2.55,PI,{w:1.15,l:1.95,c:0x2f8fb0,bois:0xf0ead8});meubler.lit(M,4.15,-1.4,PI,{w:1.05,l:2.0,c:0xc52323,bois:0x3a4a6a});M.at(-4.2,0,-1.0,0,()=>craft.barrel(M,0,0,1,0),{s:.9});M.at(-3.8,0,-2.5,0,()=>{for(let i=0;i<30;i++){const v=i*.7,q=.34-.0*i;M.ball(q*sin(v),.03+.012*i,q*cos(v),.05,.03,.05,0xd9bf8e,9,5)}});meubler.poutres(M,[-1.7,.8],3.3,9.5,0xf0ead8);for(const x of [-1.2,.2,1.6]){tube5(M,[[x,3.2,-.1],[x,2.45,-.1]],.009,iron,0,4);meubler.falot(M,x,2.2,-.1,.8)}}}
interieurs7.cabine={w:9.6,d:7.2,h:3.5,zoom:7.7,sol:['lames',0x8a5a38,.36],lampes:[[-2.6,2.3,.6,13],[2.6,2.3,-.2,13]],
 mur:{fond:[0x7a4a30,11],genre:'planches',bas:[0x16223f,11,.8],bois:0x5a3422,porche:0x5a3422},
 blocs:[[-3.0,2.9,2.4,1.0],[2.7,3.1,2.6,.7],[4.1,-.9,1.1,2.1]],ronds:[[-4.1,.6,.5],[-3.7,-2.5,.55],[1.6,-2.5,.4],[4.2,1.7,.35]],
 places:{maelle:[[-3.0,2.0,0,'consigneDebout'],[-1.9,-.6,-1.2,'contemple']],brune:[[2.5,1.7,0,'polit'],[1.6,-.3,2.4,'croises']]},lits:{maelle:L8(-2.2,-1.0,PI/2,1.02),brune:L8(4.05,-.9,PI,.66)},drap:{maelle:0xf6ead0,brune:0x5a1f2a},
 regards:[['Le hublot peint',-3.0,2.2,'Un hublot sur un mur sans dehors. Maëlle y a peint l\u2019horizon, un peu penché, pour que la terre bouge moins.'],['Le registre des compliments',2.6,2.2,()=>'« Reçu de Maëlle : belle garde. À rendre. Reçu de Perrine : beaux yeux. À rendre avec intérêts. Reçu de '+prenom7()+' : à vérifier. »'],['Le ruban rouge',.1,-1.6,'Il coupe la pièce en deux depuis l\u2019enfance. Côté mer, tout se balance. Côté terre, tout est droit. Une paire de pantoufles dort à cheval dessus.']],
 murs:{nord:(M,L)=>{for(const x of [-3.9,-2.9,-1.9]){M.cyl(x,2.05,-.03,.34,.34,.04,0x4f93b4,0,20,{rx:PI/2,glow:-.35});M.sheet([[x+.33,2.0,-.06],[x-.33,2.08,-.06],[x-.3,1.86,-.06],[x+.0,1.72,-.06],[x+.3,1.84,-.06]],0x2f6f9a,0,{single:true});for(let i=0;i<8;i++)M.ball(x+.385*sin(i*PI/4),2.05+.385*cos(i*PI/4),-.075,.02,.02,.014,brass,0,5);rond5(M,x,2.05,-.06,.37,.035,brass,20)}for(let i=0;i<6;i++)M.at(1.3+i*.52,2.2,-.12,0,()=>{M.box(0,0,0,.05,1.15,.018,0xc9d3e6,0);M.box(0,-.62,0,.24,.04,.04,i%2?brass:0x8a94ab,0);M.box(0,-.74,0,.036,.2,.036,0x3a2418,3);M.ball(0,-.86,0,.035,.035,.035,i%2?brass:0x8a94ab,0,7)});for(const y of [1.75,2.6])M.box(2.6,y,-.08,3.1,.07,.08,0x5a3422,3)},
  ouest:(M,L)=>{M.at(-.4,1.9,-.1,0,()=>{rond5(M,0,0,-.03,.62,.045,0x8a5a34,24,{l:3});for(let i=0;i<8;i++){const v=i*PI/4;tube5(M,[[.08*sin(v),.08*cos(v),-.03],[.8*sin(v),.8*cos(v),-.03]],.026,0xa9713f,3,6)}M.ball(0,0,-.05,.12,.12,.06,brass,0,12)});M.at(-2.5,1.9,-.05,0,()=>{M.box(0,0,0,1.3,.95,.02,0xf0dcae,0);for(const [x,y,w,h] of [[-.3,.15,.22,.14],[.25,.1,.26,.18],[.0,-.24,.18,.1]])M.ball(x,y,-.016,w,h,.005,0x9ab06a,0,11,{bump:.1});tube5(M,[[-.5,-.3,-.018],[-.1,0,-.018],[.45,-.2,-.018]],.007,0xc52323,0,3)})},
  est:(M,L)=>{craft.window(M,1.6,2.1,.9,1.2,dice(161),{lit:true,frame:0x5a3422});for(let i=0;i<4;i++)M.at(-2.6+i*.6,2.0,-.1,0,()=>{M.ball(0,.12,-.04,.15,.17,.14,[0xaeb8ca,0x5a1f2a,0xaeb8ca,0x8a94ab][i],0,12);M.box(0,.12,-.185,.2,.03,.02,ink);M.lathe(0,-.09,-.04,[[.13,0],[.16,.06]],[0xaeb8ca,0x5a1f2a,0xaeb8ca,0x8a94ab][i],0,12)});M.box(-1.7,1.85,-.12,2.6,.05,.26,0x5a3422,3)},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.1,1.0,1.2,dice(162+s),{lit:true,frame:0x5a3422})}},
 meuble(M,r,g){
  M.box(0,.014,-.1,.09,.008,6.9,0xc52323,9);for(let i=0;i<2;i++)M.ball(-.06+.16*i,.05,-1.9+.08*i,.06,.045,.13,0x2f7391,9,9);
  M.at(-3.0,0,2.95,0,()=>{M.box(0,.4,0,2.4,.8,.85,0x5a3422,11);M.box(0,.84,-.03,2.5,.07,.98,0x8a5a34,3);M.box(-.3,.885,-.05,1.2,.012,.7,0xf0dcae,0,{ry:.08});M.lathe(.7,.88,-.1,[[.1,0],[.12,.03],[.12,.07]],brass,0,14);M.ball(.7,.95,-.1,.1,.03,.1,0xdff2f6,0,12);M.at(-.95,.88,.05,.5,()=>{M.cyl(0,.05,0,.045,.035,.42,0x7a4a2c,9,10,{rx:PI/2});M.lathe(0,.05,-.21,[[.05,-.012],[.056,0],[.05,.012]],brass,0,10,{rx:PI/2})});for(let i=0;i<3;i++)M.cyl(.2+.1*i,.93,.3,.03,.03,.5,0xf0dcae,0,8,{rz:PI/2+.1*i});candle(M,1.05,.88,.25)})
  for(const x of [-3.6,-.75])M.cyl(x,1.4,-1.0,.06,.075,2.8,0x5a3422,3,9);{const fn=(u,v)=>{const s=2*u-1;return [mix(-3.5,-.85,u),1.55-.62*(1-s**2)-.16*(1-(2*v-1)**2)*(1-s**4),-1.0+(v-.5)*.95*(1-s**6)]};M.nappe(fn,18,8,0xf6ead0,9,{double:true,sens:1});M.nappe((u,v)=>{const p=fn(mix(.3,.8,u),mix(.08,.92,v));return [p[0],p[1]+.05,p[2]]},10,6,0x16223f,9,{double:true,sens:-1});for(const s of [0,1])for(let i=0;i<5;i++){const p=fn(s?.96:.04,.1+i*.2);tube5(M,[[s?-.78:-3.57,1.75,-1.0],p],.007,0xc9a870,9,3)}M.ball(-3.0,1.2,-1.0,.16,.09,.26,0xffffff,9,9)}
  M.at(-3.7,0,-2.5,.6,()=>{M.box(0,.3,0,.95,.56,.6,0x3a5a6a,11);M.lathe(0,.58,0,[[.48,0],[.4,.16],[.2,.25],[0,.27]],0x3a5a6a,11,4,{from:PI/4,sz:.63});for(const x of [-.34,.34])M.box(x,.4,0,.07,.78,.64,brass,0);M.box(0,.52,-.32,.13,.16,.04,brass,0)});M.at(-4.1,0,.6,0,()=>{M.lathe(0,0,0,[[.25,0],[.05,.05],[.035,1.2]],0x5a3422,3,9);M.cyl(0,1.2,0,.022,.022,.5,0xa9713f,3,6,{rz:PI/2});meubler.oiseau(M,.05,1.32,0,-.8,0xc52323,1.5,0xf6c244)})
  meubler.lit(M,4.05,-.9,PI,{w:1.0,l:2.0,c:0x5a1f2a,bois:0x3a3040});M.box(4.05,.79,-1.5,1.02,.05,.3,0xc9d3e6,9);M.at(2.7,0,3.1,0,()=>{M.box(0,.42,0,2.6,.84,.6,0x3a3040,11);M.box(0,.87,-.02,2.7,.06,.7,0x8a94ab,3);M.box(-.6,.915,-.05,.5,.04,.36,0x5a1f2a,9);M.box(-.6,.94,-.05,.45,.03,.32,0xfff3d6);for(let i=0;i<4;i++)M.lathe(.2+i*.22,.9,.02,[[.04,0],[.05,.06],[.03,.12]],[0x8a94ab,0xf0b43c,0x5a1f2a,0xf6ead0][i],0,9);M.box(1.05,.92,-.1,.34,.02,.24,0xf6ead0,9)});M.at(1.6,0,-2.5,0,()=>{M.lathe(0,0,0,[[.3,0],[.28,.06],[.06,.09],[.05,.9]],0x5a3422,3,11);M.lathe(0,.85,0,[[.16,0],[.24,.16],[.26,.42],[.14,.58],[.06,.62]],0xc9a870,9,13);M.ball(0,1.62,0,.17,.19,.17,0xc9a870,9,12);M.cyl(0,1.25,0,.035,.035,1.1,0x8a5a34,3,7,{rz:PI/2});for(let i=0;i<5;i++)M.box(-.1+.06*i,1.15+.05*(i%3),-.25,.012,.16,.006,0x5a3422,0,{rz:.6*(i%2?1:-1)});for(const s of [-1,1])M.box(s*.06,1.64,-.165,.045,.012,.01,ink,0,{rz:.7})});M.at(4.2,0,1.7,0,()=>{meubler.tabouret(M,0,0,0x3a3040);M.lathe(0,.47,0,[[.05,0],[.07,.1],[.045,.2],[.055,.22]],0xc9d3e6,0,10);tube5(M,[[0,.65,0],[.03,.86,0],[.0,.98,.02]],.007,0x5f8f3f,0,4);M.ball(0,1.0,.02,.055,.05,.055,0xc52f4a,0,9)});meubler.tapis(M,2.4,.5,2.4,1.5,[0x3a3040,0xc9d3e6,0x5a1f2a]);meubler.poutres(M,[-1.6,.9],3.5,9.5,0x5a3422);for(const [x,z] of [[-2.6,.6],[2.6,-.2]]){tube5(M,[[x,3.4,z],[x,2.6,z]],.01,iron,0,4);meubler.falot(M,x+(x<0?.04:0),2.32,z,1)}}}
interieurs7.copeaux={w:9.8,d:7.6,h:3.7,zoom:7.8,sol:['lames',0xd9a86a,.46],lampes:[[-1.6,2.5,.9,15],[3.0,1.4,1.2,10,true]],feux:[[3.55,.25,2.7,.8]],
 mur:{fond:[0xe9c894,11],genre:'planches',bois:0x9a6a3c,porche:0x9a6a3c},
 blocs:[[-1.7,1.0,2.9,1.05],[-4.4,1.6,.8,3.0],[3.55,3.1,1.2,.9],[4.1,-.7,1.2,2.1],[-3.4,-2.7,1.9,1.1]],ronds:[[1.6,-2.4,.7],[2.7,.9,.45]],
 places:{pernelle:[[-1.7,.2,PI,'rabote'],[-3.7,1.6,PI/2,'range']],guilhem:[[1.7,-1.3,-.3,'cherche'],[2.75,1.63,PI*.95,'assisMains',.535]]},lits:{pernelle:L8(-3.4,-2.7,PI/2,.72),guilhem:L8(4.1,-.7,PI,.7)},drap:{pernelle:0xe0702f,guilhem:0x3f7f8f},
 regards:[['Les cuillères presque droites',-2.4,2.6,'Quarante-deux cuillères de bois. Aucune n\u2019est droite. Le loyer de Guilhem est de trois par semaine. Pernelle s\u2019en sert pour caler les tables.'],['La table du premier jour',-.1,.9,'Un pied est plus court. Dessous, au crayon : « Mesuré deux fois. Coupé une fois de trop. » Elle n\u2019a jamais voulu la refaire.'],['Le sac « pas à vendre »',1.3,-1.5,'Une toupie, un gant, une boîte à musique sans musique. Guilhem dit que ça ne vaut rien. Il a mis un cadenas.']],
 murs:{nord:(M,L)=>{craft.window(M,-3.4,2.2,1.2,1.3,dice(171),{lit:true,cols:3,frame:0x9a6a3c});M.box(-.6,2.35,-.05,3.4,1.5,.04,0xc99a5f,11);for(let j=0;j<3;j++)for(let i=0;i<9;i++)M.at(-2.1+i*.37,2.85-j*.5,-.1,0,()=>{tube5(M,[[0,.14,0],[.03*sin(i*2+j),0,0],[.02,-.12,0]],.012,0xd9b27a,3,5);M.ball(0,.18,-.01,.05,.07,.022,0xd9b27a,3,8)},{rz:.3*sin(i*1.7+j*2.3)});for(let i=0;i<5;i++)M.box(1.5+.0*i,1.4+i*.35,-.1,1.0-.12*i,.02,.02,0x8a6a3e,3)},
  ouest:(M,L)=>{for(let k=0;k<4;k++)M.box(0,1.0+k*.55,-.26,3.6,.06,.5,0x9a6a3c,3,{rz:.012*(k%2?1:-1)});for(let k=0;k<4;k++)for(let i=0;i<8;i++)M.box(-1.5+i*.42,1.07+k*.55+.02*(i%3),-.28,.3,.09+.05*(i%3),.44,[0xc99a5f,0xa9713f,0xd9b27a,0x8a5a34][(i+k)%4],3)},
  est:(M,L)=>{for(let i=0;i<7;i++)M.at(-2.7+i*.36,2.35,-.1,0,()=>[()=>{M.box(0,0,0,.16,.42,.012,0xc9d3e6,0);M.box(0,.27,0,.12,.16,.03,0x8a5a34,3)},()=>{M.box(0,-.1,0,.03,.5,.03,0xa9713f,3);M.box(0,.18,0,.2,.1,.08,0x6b7590,0)},()=>{M.box(0,0,0,.035,.46,.018,0xc9d3e6,0);M.box(0,.3,0,.05,.18,.05,0xc52323,3)}][i%3]());M.box(-1.6,2.72,-.06,2.8,.06,.06,0x7a4d2c,3);craft.window(M,1.8,2.2,1.0,1.2,dice(172),{lit:true,frame:0x9a6a3c})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.2,2.1,1.1,1.3,dice(173+s),{lit:true,frame:0x9a6a3c,cols:3})}},
 meuble(M,r,g){
  M.at(-1.7,0,1.0,.02,()=>{M.box(0,.86,0,2.9,.12,.95,0xc99a5f,3);for(const x of [-1.25,1.25])for(const z of [-.34,.34])M.box(x,.4,z,.13,.8,.13,0x9a6a3c,3);M.box(0,.22,0,2.6,.05,.7,0x9a6a3c,3);M.box(-.5,.95,-.1,1.5,.07,.3,0xe9c894,3);M.at(.1,1.02,-.1,0,()=>{M.box(0,.03,0,.42,.08,.12,0x8a5a34,3);M.box(-.05,.1,0,.03,.12,.07,0xc9d3e6,0,{rz:.5});M.ball(.14,.11,0,.03,.045,.03,0x8a5a34,3,7)});M.box(1.1,1.0,-.42,.3,.2,.14,0x6b7590,0);M.cyl(1.1,.98,-.58,.02,.02,.34,iron,0,6,{rz:PI/2})});{const w=dice(77);for(let i=0;i<34;i++){const x=w(-3.2,.3),z=w(-.9,.5),p=[],q=w(.035,.07),a=w(tau);for(let k=0;k<=8;k++){const v=k*.95;p.push([x+q*cos(v)*cos(a)+.012*k*sin(a),q+q*sin(v),z+q*cos(v)*sin(a)-.012*k*cos(a)])}M.strand(p,()=>.014,i%3?0xf0cf96:0xe0b070,0,4,{flat:.3})}}
  M.at(2.7,0,.9,.3,()=>{M.cyl(0,.72,0,.55,.55,.06,0xd9a86a,3,16,{rz:.05});for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[.34*sin(v),0,.34*cos(v)],[.24*sin(v),.7,.24*cos(v)]],()=>.035,0x9a6a3c,3,6)}M.lathe(.1,.77,.05,[[.06,0],[.08,.09],[.07,.09]],0x3f7f8f,0,10);M.box(.3,.02,.18,.22,.02,.05,0xd9b27a,3,{ry:.7})});meubler.chaise(M,2.75,1.65,PI*.95,0x9a6a3c,0x3f7f8f)
  meubler.poele(M,3.55,3.05,0,0x3b3f55,1.1);meubler.lit(M,-3.4,-2.7,PI/2,{w:1.05,l:1.9,c:0xe0702f,bois:0xd9a86a});M.at(4.1,0,-.7,PI,()=>{for(const x of [-.5,.5])for(const z of [-.95,.95])M.box(x,.35,z,.09,.7,.09,0x9a6a3c,3);M.box(0,.5,0,1.1,.1,2.0,0x8a5a34,3);M.box(0,.62,0,1.04,.14,1.95,0xf0dcb4,9,{soft:.3});for(let j=0;j<4;j++)for(let i=0;i<3;i++)M.box(-.35+i*.35,.705,-.72+j*.36,.345,.045,.35,[0x3f7f8f,0xc9482f,0xe8c23c,0x5f8f3f,0x8a5fc9][(i*2+j)%5],9);M.ball(0,.75,.82,.34,.09,.16,0xffffff,9,9)})
  M.at(1.6,0,-2.4,.4,()=>{M.box(0,.42,0,.9,.82,.7,0xa9713f,9,{soft:.4});M.box(0,.86,0,.95,.12,.75,0x8a5a34,9,{soft:.3});for(const s of [-1,1])M.box(s*.26,.46,0,.07,.9,.74,0x5a3a22,9);M.box(0,.62,-.38,.14,.16,.05,brass,0);M.cyl(0,1.02,0,.11,.11,.9,0x3f7f8f,9,12,{rz:PI/2});M.lathe(.55,.3,-.1,[[0,-.02],[.15,-.015],[.16,.03],[.14,.03]],0xc9713c,0,12,{rz:-PI/2});tube5(M,[[-.5,.7,.1],[-.62,1.25,.1]],.02,0xb98350,3,5);M.lathe(-.6,.9,.1,[[.03,0],[.08,.14],[.03,.34]],0xc9482f,9,8)});for(let i=0;i<4;i++)M.at(.45+.32*i,0,-3.3,0,()=>{const q=i;q%2?M.lathe(0,0,0,[[.02,0],[.1,.12],[.03,.2],[.015,.28]],0xc52323,0,10):M.box(0,.11,0,.22,.2,.18,[0x2f7391,0,0xe8c23c][q]||0x8a5a34,3)});meubler.poutres(M,[-1.9,.8],3.7,9.7,0x9a6a3c);meubler.lustre(M,-1.6,2.7,.9,.55,6);meubler.tapis(M,2.4,-.6,1.9,1.4,[0x3f7f8f,0xc9482f,0xf0dcb4])}}
//@@ journees.js
'use strict'
const journees={pluie:false,on:true,derive:0,humeur:null,sorties:0}
const plages7={matin:[6.9,10.4],jour:[14.17,17.83],soir:[18.4,21.8],nuit:[22.2,25.4]}
const heureVille=()=>{if(mood==='auto')return realHour();const [x,y]=plages7[mood]||[12,12];return mix(x,y,clamp(journees.derive/780))%24}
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
const tablees7='goulven garin jehanne milo rozenn yann colas martin thibaud safiya nine bertrande garde1 odile aldric maelle brune anselme clarisse lison guilhem isaure basile mahaut aubin perrine'.split(' ')
for(const k in emplois)emplois[k]=emplois[k].split('|').flatMap(s=>{const [h,f]=s.split(' '),r=11.5+2.22*tablees7.indexOf(k)/(tablees7.length-1);return s==='~'?[[r,'chez',1],[r+.5,'poste',1]]:[[+h,f]]})
const allures7={odile:[1.2,.28,.9],aldric:[1.15,.36,.6],garin:[1.05,.38,1.9],jehanne:[1.25,.3,1.3],isaure:[.95,.24,.3],aubin:[1.35,.46,.5],basile:[1.3,.22,1.5],perrine:[1.2,.27,1.6],colas:[1.15,.36,1.3],thibaud:[1.0,.3,2.0],martin:[1.3,.44,1.1],mahaut:[1.15,.32,1.4],florimond:[1.2,.4,1.6],ysee:[1.0,.38,.4],tibere:[.8,.24,.8],nine:[1.35,.28,1.4],bertrande:[1.05,.34,.7],anselme:[.72,.22,1.4],clarisse:[1.3,.38,.3],guilhem:[1.0,.3,2.2],garde1:[1.25,.4,.2],garde2:[.85,.3,2.1],goulven:[.95,.32,2.0],rozenn:[1.25,.34,1.8],maelle:[1.2,.4,2.4],yann:[1.15,.38,1.6],brune:[1.35,.42,.5],pernelle:[1.2,.36,1.0],safiya:[1.1,.3,1.0]}
const amis7={odile:['basile','aubin'],aldric:['colas','mahaut'],jehanne:['garin','perrine'],isaure:['perrine','garin'],aubin:['basile','isaure'],basile:['odile','aubin'],perrine:['garin','jehanne','isaure'],colas:['jehanne','aldric'],thibaud:['mahaut'],mahaut:['thibaud','aldric'],rozenn:['safiya','maelle'],safiya:['rozenn','maelle'],maelle:['rozenn','safiya'],clarisse:['brune','martin'],martin:['brune'],brune:['clarisse','martin']}
const pretextes={odile:['Plus de fil violet. Une minute.','J\u2019ai laissé le fer au feu !'],aldric:['Je rentre vérifier une couleur.','Rouge ou vert ? Je rentre demander.'],garin:['Hm. Soupe.','Oublié mon gant.'],jehanne:['Mon four ! Mon four !','Je reviens. Ne touchez à rien.'],isaure:['Je vais border les petits.','Ils ont besoin de moi, là-haut.'],aubin:['Avis à tous : je rentre boire un miel !','Le héraut se retire !'],basile:['C\u2019est l\u2019heure du ver.','L\u2019\u0153uf ! J\u2019ai oublié l\u2019\u0153uf !'],colas:['J\u2019ai une soupe sur le feu.','Gardez mes choux !'],thibaud:['Je rentre retourner le vieux.','Une petite faim. Une moyenne.'],martin:['Je reviens, Farine !','Oublié la brosse.'],mahaut:['A\u2026 atchoum ! Un mouchoir !','Je rentre arroser.'],rozenn:['Ma marmite !','Je reviens, surveillez-les !'],safiya:['Je rentre goûter un mélange.','Une minute. Le safran attend.'],maelle:['Je rentre à bord.','Trop de terre, d\u2019un coup.'],brune:['Pause. Une seule.','Gardez votre garde.'],clarisse:['Mi-temps !','Pause réglementaire.'],nine:['J\u2019ai un secret sur le feu.'],bertrande:['Deux seaux pour la maison.'],anselme:['Je rentre faire une sieste. Deux.'],milo:['Maman appelle !'],lison:['Je vais voir si Moustique est rentré !'],guilhem:['Je rentre réparer l\u2019échelle. Et la cuillère.'],ysee:['Ma marmite ! Depuis hier !'],florimond:['Une rime ! Vite, du papier !'],garde1:['Relève. Trois cent dix pas.'],garde2:['Je vais voir si la soupe va bien.'],goulven:['J\u2019ai faim. Le poisson attendra.'],yann:['Je rentre. Maman a crié.']}
const personne=id=>folk.find(n=>n.id===id)
function segment7(n,h){const L=emplois[n.id];if(!L)return null;const x=(n.graine%1-.5)*.24;let best=null,gap=99;for(const s of L){const e=(h+(s[2]?0:x)-s[0]+48)%24;if(e<gap){gap=e;best=s}}return {quoi:best[1],depuis:gap}}
const auLogis7=s=>s==='chez'||s==='dort',enVille7=n=>!n.absent&&n.x>-60
const dehors7=h=>folk.filter(n=>h===undefined?enVille7(n):(n.poste7||n).x>-60&&!auLogis7(segment7(n,h)?.quoi)).length
function issue7(n){
 if(n.issue)return n.issue;const p=n.poste7,o={saut:null,rail:[]}
 if(n.id==='goulven'){o.rail=[[47.4,76],[36,76],[33.4,75.6]];return n.issue=o}
 if(!n.fixe0){return n.issue=o}
 const C=champ(0,60);let best=null;const shop=['odile','isaure','aubin','basile'].includes(n.id)
 for(let r=shop?2.6:.5;r<5&&!best;r+=.15)for(let i=0;i<40;i++){const v=i*tau/40,x=p.x+r*sin(v),z=p.z+r*cos(v),q=caseDe(x,z);if(q>=0&&plan.libre[q]&&C&&C[q]<65535&&plan.large[q]>1){const e=shop?-hypot(x,z-square.z)*.3+r:r;if(!best||e<best[0])best=[e,...centre(q)]}}
 if(best&&hypot(best[1]-p.x,best[2]-p.z)>.75)o.saut=[best[1],best[2]];return n.issue=o
}
function seuil7(F){
 if(F.pas!==undefined)return F.pas;const C=champ(0,60);let best=null;for(const [u,z] of [[.3,F.ou[0]==='descente'?-1.75:-1.25],[0,-1.1]]){const o=F.at(F.u+u,z);for(let r=0;r<2.6;r+=.12)for(let i=0;i<(r?24:1);i++){const x=o.x+r*sin(i*tau/24),y=o.z+r*cos(i*tau/24),q=caseDe(x,y);if(q>=0&&plan.libre[q]&&C&&C[q]<65535&&(!best||r<best[0]))best=[r,...centre(q)]}if(best&&best[0]<.3)break}
 return F.pas=best?[best[1],best[2]]:null
}
const fondu7=(n,d,X,Z)=>{
 const e=n.jour;e.f=(e.f||0)+d;if(e.f<.42){n.voile=max(0,1-e.f/.32);n.reel=0;return false}
 if(!e.pose){if(!placeLibre(X,Z,n.r,n)){e.f=.42;n.voile=0;e.att=(e.att||0)+d;if(e.att<6)return false}n.x=X;n.z=Z;n.haut=0;e.pose=true;e.att=0}
 n.voile=min(1,(e.f-.42)/.32);if(e.f<.8)return false;e.f=0;e.pose=false;n.voile=1;return true
}
const file7=(n,pts,v,d)=>{
 const e=n.jour,p=pts[e.i||0];if(!p)return true;const L=hypot(p[0]-n.x,p[1]-n.z);if(L<.08){e.i=(e.i||0)+1;return e.i>=pts.length}
 const s=min(L,v*d),x=n.x+(p[0]-n.x)/L*s,z=n.z+(p[1]-n.z)/L*s;tourneVers(n,atan2(n.x-p[0],n.z-p[1]),d,7);if(chevauche(x+(p[0]-n.x)/L*.3,z+(p[1]-n.z)/L*.3,n.r,disques)){n.reel=0;return false}n.x=x;n.z=z;n.reel=v;n.action='marche';return false
}
const quitte7=(n,motif)=>{
 const e=n.jour;if(n.lieu?.pris===n)n.lieu.pris=null;Object.assign(n,{but:null,cible:null,phaseBut:null,lieu:null,glisse:null,assis:false,siege:0,fixe:false,vx:0,vz:0,bute:0,coup:undefined});Object.assign(e,{etat:'part',i:0,f:0,pose:false,motif,bloque:0})
 if(n.close<13&&silence<=0){const L=pretextes[n.id];if(motif!=='heure'||rand()<.5)if(L&&dire(n,motif==='heure'?auHasard(['Bonne soirée !','À demain !','Je rentre.',...L]):auHasard(L),2.4))silence=3}
}
const arrive7=(n,k)=>{const F=foyers[k],o=F?F.at(F.u,-.1):null;if(o){n.x=o.x;n.z=o.z}n.haut=0;n.absent=true;n.voile=0;n.reel=0;n.fixe=false;Object.assign(n.jour,{etat:'chez',reste:n.jour.motif==='heure'?20:entre2(40,85),motif:null,t:0,i:0,f:0,pose:false});if(F&&rand()<.4)F.accueil=t}
const auPoste7=n=>{const p=n.poste7;Object.assign(n,{x:p.x,z:p.z,h:p.h,haut:p.haut,fixe:n.fixe0,siege:p.siege,assis:p.assis,absent:false,voile:1,reel:0,but:null,cible:null,phaseBut:null,action:'repos',fin:0,coup:undefined});Object.assign(n.jour,{etat:'poste',pause:entre2(380,900),i:0,f:0,pose:false,dort:false})}
function cale7(tous){
 if(!journees.on||!plan.libre)return;const h=heureVille();let partants=0
 for(const n of folk){if(n.jour?.dedans)continue;const s=segment7(n,h);if(!n.jour){n.jour={etat:'poste',pause:entre2(60,700)};n.poste7={x:n.x,z:n.z,h:n.turn??n.h,haut:n.haut||0,siege:n.siege,assis:n.assis};n.fixe0=n.fixe;if(allures7[n.id]&&!n.vie.pas)n.vie={...n.vie,pas:allures7[n.id]};else if(allures7[n.id])n.vie={...n.vie,pas:allures7[n.id]};n.vie0=n.vie}
  if(!s||!foyerDe(n.id))continue;const e=n.jour;if(e.etat!=='poste'&&!tous)continue
  const juste=s.depuis<.45&&partants<5&&n.x>-60;if(auLogis7(s.quoi)&&!juste){e.motif='heure';if(n.x>-60)arrive7(n,foyerDe(n.id));else{n.absent=true;e.etat='chez'}e.dort=s.quoi==='dort'}
  else{if(auLogis7(s.quoi)){partants++;e.retard=2+rand()*22}if(e.etat!=='poste'||n.absent&&!n.dedans){if(n.guet)veille7(n,false);auPoste7(n)}if(s.quoi==='veille'){if(!n.guet)flaneur7(n)}else veille7(n,false)}}
}
const rondes7={garde2:{pas:[.85,.3,2.1],lampe:true,tour:[['fontaine','contemple',7],['horloge','contemple',9],['banc','sasseoir',12],['tilleul','etire',5],['tableau','lit',6],['rue','cherche',6]]},
 ysee:{tour:[['horloge','regardeHaut',14],['tilleul','regardeHaut',12],['banc','sasseoir',14],['fontaine','regardeHaut',12],['tableau','lit',7]]},thibaud:{tour:[['banc','sasseoir',24],['terrasse','etire',6],['fontaine','contemple',10],['banc','sasseoir',18]]},
 aubin:{tour:[['fontaine','contemple',9],['terrasse','etire',5],['banc','sasseoir',18],['tilleul','contemple',8],['marche','regardeHaut',7]]}}
function veille7(n,oui){if(!!n.guet===oui)return;const o=rondes7[n.id]||rondes7.garde2;n.guet=oui;if(oui){n.vie={...n.vie0,...o,forge:null};n.fixe=false;n.haut=0;n.assis=false;n.siege=0;n.etape=0}else{n.vie=n.vie0;n.fixe=n.fixe0}n.but=null;n.phaseBut=null;if(o.lampe)lanterne7(n,oui)}
function flaneur7(n){veille7(n,true);if(!lieux)return;const L=n.vie.tour.flatMap(q=>q[1]==='sasseoir'?lieux[q[0]].map(p=>p[4]):lieux[q[0]]).filter(p=>placeLibre(p[0],p[1],n.r+.1,n)&&!folk.some(m=>m!==n&&!m.absent&&hypot(m.x-p[0],m.z-p[1])<1.2));if(L.length){const p=auHasard(L);n.x=p[0];n.z=p[1];n.h=p[2]??n.h}}
function lanterne7(n,oui){
 if(oui&&!n.lampe7&&layered){const M=new Mason();M.lathe(0,.09,0,[[.05,0],[.042,.02],[.012,.05],[.02,.065]],iron,0,8);M.lathe(0,-.07,0,[[.05,-.012],[.052,0],[.04,.004]],iron,0,8);M.lathe(0,-.065,0,[[.036,0],[.042,.08],[.036,.155]],0xffcf7a,0,8,{glow:-1.9});for(let i=0;i<4;i++){const v=i*PI/2;M.box(.043*sin(v),.012,.043*cos(v),.007,.16,.007,iron)}n.lampe7=M.build(n.g,{cast:false,receive:false});n.lampe7.position.set(-.33,.5,-.12)}
 if(n.lampe7)n.lampe7.visible=oui
}
const comptoir7=k=>doors.find(q=>q.id===k&&!q.inside),couvert7=n=>n.guet||n.haut>0||n.poste7.haut>0||n.x<-60||['garde1','garde2','goulven'].includes(n.id)||etalages.some(q=>q[3]===n.id)
function vieDuJour(n,d){
 const e=n.jour;if(!e||!emplois[n.id])return false;if(e.dedans){vieDedans(n,d);return true}
 const k=foyerDe(n.id),s=segment7(n,journees.h),v=n.vie.pas?.[0]||1.1,F=foyers[k]
 if(e.etat==='poste'){
  if(n.dedans||n.glisse||n.cause||n.phaseBut==='assis')return false
  if((s.quoi==='veille')!==!!n.guet){if(n.guet){veille7(n,false);quitte7(n,'heure');e.saute=true;return true}if(n.fixe0){quitte7(n,'veille');return true}veille7(n,true)}
  e.retard=max(0,(e.retard||0)-d);if(e.retard>0)return false
  if(auLogis7(s.quoi)){quitte7(n,'heure');return true}
  if(journees.pluie&&!couvert7(n)){quitte7(n,'pluie');return true}
  if(s.quoi==='visite'&&!e.vu){e.vu=true;quitte7(n,'visite');return true}if(s.quoi!=='visite')e.vu=false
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
  if(!F){
   const p=comptoir7(k);if(!p){e.etat='chez';n.absent=true;return true}n.action='marche';avance7(n,d);if(marche(n,p.x,p.z,v,d,.4)||hypot(n.x-p.x,n.z-p.z)<.95&&n.bute>.7){n.reel=0;e.etat='fond';e.t=0}return true}
  const p=seuil7(F);if(!p){arrive7(n,k);return true}n.action='marche';avance7(n,d);if(marche(n,...p,v,d,.22)||hypot(n.x-p[0],n.z-p[1])<.75&&n.bute>.7){n.reel=0;e.etat='seuil';e.t=0}return true
 }
 if(e.etat==='fond'){e.t+=d;n.reel=0;n.action='repos';n.voile=1-clamp(e.t/.6);if(e.t>.65){n.absent=true;e.etat='chez';e.reste=e.motif==='heure'?0:entre2(25,70)}return true}
 if(e.etat==='seuil'){
  e.t+=d;ouvrePorte(k,.5);const o=F.at(F.u,-.12);tourneVers(n,F.ry+PI,d,7);if(e.t<.55){n.reel=0;e.x=n.x;e.z=n.z;n.action='repos';return true}
  const u=clamp((e.t-.55)/1.0),x=mix(e.x,o.x,u),z=mix(e.z,o.z,u);if(u<.35&&chevauche(x,z,n.r*.7,disques)){e.t-=d;n.reel=0;return true}n.x=x;n.z=z;n.reel=1.0;n.action='marche';n.voile=1-clamp((u-.5)/.45);if(u>=1)arrive7(n,k);return true
 }
 if(e.etat==='chez'){
  n.absent=true;e.reste-=d;e.dort=s.quoi==='dort';if(auLogis7(s.quoi)||e.reste>0||journees.pluie&&e.motif==='pluie')return true
  if(n.x<-60){auPoste7(n);return true}
  if(!F){const p=comptoir7(k);if(!p||!placeLibre(p.x,p.z,n.r,n)){auPoste7(n);return true}Object.assign(n,{x:p.x,z:p.z,absent:false,voile:0,fixe:false,cible:null});e.etat='revient';return true}
  const p=seuil7(F);if(!p){auPoste7(n);return true}
  if(F.sort&&F.sort!==n&&F.sort.jour.etat==='sort'||!placeLibre(p[0],p[1],n.r,n)||hypot(here.x-p[0],here.z-p[1])<1.3)return true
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
function avance7(n,d){const e=n.jour;if(n.bute>1.4)e.bloque=(e.bloque||0)+d;else e.bloque=max(0,(e.bloque||0)-d*.5);n.r=e.bloque>.8?.22:rayonDe(n);if(e.bloque>5){e.bloque=0;n.bute=0;const F=e.etat==='va'&&foyers[foyerDe(n.id)],q=F?seuil7(F):null,c=cap(n,...(q||[n.x,n.z]));for(const [x,z] of [c,q||c])if(placeLibre(x,z,.3,n)){n.x=x;n.z=z;n.voile=0;break}}else if(n.voile<1)n.voile=min(1,n.voile+d*2.5)}
let attable7=0
function minute7(d){
 if(journees.humeur!==mood){journees.humeur=mood;journees.derive=0}journees.derive+=d;journees.h=heureVille();journees.sorties=journees.compte||0;journees.compte=0
 if(!folk[0]?.jour)cale7(true);animePortes(d);veilleSalle(d)
 if((attable7-=d)<0){attable7=2;for(const n of folk){const e=n.jour;if(!e||n.x>-60||e.dedans||roomNow||!foyers[foyerDe(n.id)])continue;const s=segment7(n,journees.h);if(auLogis7(s.quoi)){if(e.etat==='poste'){e.etat='chez';n.absent=true}e.dort=s.quoi==='dort'}else if(e.etat==='chez')auPoste7(n)}}
}
listeners.push((name,e)=>{if(name==='town'&&e?.open&&journees.on)cale7(true)})
const presents7=k=>(foyers[k]?.gens||[]).map(personne).filter(n=>n?.jour?.etat==='chez'),eveilles7=k=>presents7(k).some(n=>!n.jour.dort)
const couche7=(n,L)=>{const r=chez7.salle;n.couche={y:L[3]};n.assis=false;n.siege=0;n.x=r.x+L[0];n.z=r.z+L[1];n.h=L[2];n.action='dort'}
function grille7(r){
 if(r.grille)return r.grille;const pas=.2,nx=Math.ceil(r.w/pas),nz=Math.ceil(r.d/pas),L=new Uint8Array(nx*nz),S=chez7.solides.filter(s=>!folk.some(m=>m.jour?.solide===s)),xz=k=>[r.x0+(k%nx+.5)*pas,r.z0+(floor(k/nx)+.5)*pas]
 for(let k=0;k<L.length;k++){const [x,z]=xz(k);if(x>r.x0+.3&&x<r.x1-.3&&z>r.z0+.3&&z<r.z1-.3&&!S.some(s=>horsDe(s,{x,z},.24)))L[k]=1}
 return r.grille={L,nx,xz,en:(x,z)=>clamp(floor((x-r.x0)/pas),0,nx-1)+nx*clamp(floor((z-r.z0)/pas),0,nz-1)}
}
function detour7(x0,z0,x1,z1){
 const {L,nx,xz,en}=grille7(chez7.salle),pres=(x,z)=>{let k=en(x,z),b=k,D=9;if(L[k])return k;for(let i=0;i<L.length;i++)if(L[i]){const p=xz(i),q=hypot(p[0]-x,p[1]-z);if(q<D){D=q;b=i}}return b},s=pres(x0,z0),g=pres(x1,z1),C=new Float32Array(L.length).fill(1e9),de=new Int32Array(L.length).fill(-1),file=[g];C[g]=0
 while(file.length){let m=0;for(let i=1;i<file.length;i++)if(C[file[i]]<C[file[m]])m=i;const k=file.splice(m,1)[0];if(k===s)break;for(const [d,c] of [[1,1],[-1,1],[nx,1],[-nx,1],[nx+1,1.42],[nx-1,1.42],[1-nx,1.42],[-nx-1,1.42]]){const q=k+d;if(!L[q]||c>1&&!(L[k+(d>0?nx:-nx)]&&L[q-(d>0?nx:-nx)])||C[k]+c>=C[q])continue;C[q]=C[k]+c;de[q]=k;if(!file.includes(q))file.push(q)}}
 const P=[];for(let k=s;k>=0&&k!==g&&P.length<200;k=de[k])P.push(xz(k));if(s!==g&&de[s]<0)return [[x1,z1]];P.push(xz(g),[x1,z1]);
 const vu=(p,q)=>{const n=Math.ceil(hypot(q[0]-p[0],q[1]-p[1])/.1);for(let i=0;i<=n;i++)if(!L[en(mix(p[0],q[0],i/n),mix(p[1],q[1],i/n))])return false;return true},R=[];let i=0;while(i<P.length-1){let j=P.length-2;while(j>i+1&&!vu(P[i],P[j]))j--;R.push(P[j=max(j,i+1)]);i=j}return R.length?R:[[x1,z1]]
}
function abord7(p){const r=chez7.salle,{L,en}=grille7(r),s=sin(p[2]),c=cos(p[2]),x=r.x+p[0],z=r.z+p[1];for(const [u,w] of [[0,.58],[.56,0],[-.56,0],[.5,.4],[-.5,.4],[0,-.6]]){const X=x+u*c-w*s,Z=z-u*s-w*c;if(L[en(X,Z)])return [X,Z]}return [x,z]}
function place7(n,i,vite){const r=chez7.salle,L=interieurs7[r.foyer].places[n.id],p=L[i%L.length],e=n.jour,x=r.x+p[0],z=r.z+p[1];e.rang=i%L.length;e.p=p;e.pose9=null;if(vite){n.x=x;n.z=z;n.h=p[2];pose7(n);return}e.va=p[4]?abord7(p):[x,z];e.route=detour7(n.x,n.z,...e.va)}
const pose7=n=>{const p=n.jour.p;n.jour.va=null;n.action=p[3];n.T0=n.T;n.fin=entre2(9,19);n.siege=p[4]||0;n.pieds=p[5]||0;n.assis=!!p[4];if(n.assis)n.P.assis=1}
const glisse7=(n,debout)=>{const r=chez7.salle,e=n.jour,p=e.p,s=[r.x+p[0],r.z+p[1]],b=debout?abord7(p):[n.x,n.z];e.pose9={de:debout?s:b,a:debout?b:s,t:0,debout};n.siege=p[4];n.pieds=p[5]||0}
function dedans7(n){const e=n.jour;e.hors={x:n.x,z:n.z,h:n.h,haut:n.haut,absent:n.absent};Object.assign(n,{absent:false,voile:1,haut:0,fixe:true,assis:false,siege:0,pieds:0,couche:null,vx:0,vz:0,reel:0,cause:null,but:null,wave:0});e.dedans=true;e.solide={x:0,z:0,r:.34,tall:false};solids.push(e.solide);chez7.solides.push(e.solide)}
function installe7(k){
 const r=chez7.salle,la=presents7(k);r.arrive=null;for(const n of la){dedans7(n);if(n.jour.dort&&!chez7.reveil){const L=interieurs7[k].lits?.[n.id];if(L){couche7(n,L);r.dormeurs.push(n);bonnet7(n,L);continue}}place7(n,0,true)}chez7.reveil=false
 if(!la.length){const n=foyers[k].gens.map(personne).filter(n=>n?.jour&&!n.dedans).sort((p,q)=>p.close-q.close)[0];if(n)r.arrive={n,t:3.2}}
 for(const n of la)n.jour.solide&&Object.assign(n.jour.solide,{x:n.x,z:n.z})
}
function range7(){for(const n of folk){const e=n.jour;if(!e?.dedans)continue;const o=e.hors;e.dedans=false;e.solide=null;Object.assign(n,{couche:null,assis:false,siege:0,h:o.h,reel:0,cause:null});if(o.x<-60){n.x=o.x;n.z=o.z;n.haut=o.haut;n.fixe=true;n.siege=n.poste7.siege;n.assis=n.poste7.assis;n.h=n.poste7.h;n.absent=!!o.absent;if(!o.absent){e.etat='poste'}}else{e.motif='envie';const p=e.etat;arrive7(n,foyerDe(n.id));e.reste=6+rand()*10}}}
function vieDedans(n,d){
 const r=chez7.salle,e=n.jour;if(!r)return;n.r=.34
 if(n.couche){if(n.close<1.6&&!e.reveil&&(n.cd.reveil||0)<t){n.cd.reveil=t+9;dire(n,auHasard(['Zzz\u2026','Hm\u2026 cinq minutes\u2026','\u2026pas les moutons\u2026','Rrrr\u2026']),1.8)}return}
 const suit=()=>{if(e.solide){e.solide.x=n.x;e.solide.z=n.z;rangs.n=-1}}
 if(e.pose9){const g=e.pose9;if(!g.t&&!g.debout&&abs(angleDiff(e.p[2],n.h))>.5&&(g.tour=(g.tour||0)+d)<.7){n.reel=0;n.action='repos';tourneVers(n,e.p[2],d,6);return}g.t=min(1,g.t+d/.75);const k=ease(g.t);n.x=mix(g.de[0],g.a[0],k);n.z=mix(g.de[1],g.a[1],k);n.assis=g.debout?g.t<.45:g.t>.35;n.reel=0;n.action=g.debout||!n.assis?'repos':e.p[3];tourneVers(n,e.p[2],d,7);suit();if(g.t>=1){e.pose9=null;if(g.debout){n.assis=false;place7(n,e.rang+1)}else pose7(n)}return}
 if(e.va){if(e.route?.length>1&&hypot(e.route[0][0]-n.x,e.route[0][1]-n.z)<.12)e.route.shift();const fin=!(e.route?.length>1),[x,z]=fin?e.va:e.route[0],L=hypot(x-n.x,z-n.z);if(fin&&L<.05){if(e.p[4]){e.va=null;glisse7(n,false)}else pose7(n);suit();return}n.assis=false;const s=min(L,.95*d),X=n.x+(x-n.x)/L*s,Z=n.z+(z-n.z)/L*s;tourneVers(n,atan2(n.x-x,n.z-z),d,7);if(hypot(here.x-X,here.z-Z)<.8){n.reel=0;n.action='repos';return}n.x=X;n.z=Z;n.reel=.95;n.action='marche';if(e.solide){e.solide.x=n.x;e.solide.z=n.z}return}
 if(!e.p){place7(n,0,true);return}
 n.reel=0;if(!n.assis)tourneVers(n,e.p[2],d,4);n.fin-=d;if(n.fin<=0){const L=interieurs7[r.foyer].places[n.id];n.fin=entre2(9,19);if(L.length>1&&!speech){if(n.assis)glisse7(n,true);else place7(n,e.rang+1)}}
}
function attente7(d){const r=chez7.salle,q=r?.arrive;if(!q||roomNow!==r||veiled)return;q.t-=d;if(q.t>0)return;const n=q.n;r.arrive=null;dedans7(n);n.x=r.x;n.z=r.z0+.25;n.h=PI;n.voile=1;n.jour.etat='chez';if(r.porte){r.porte.ang=1.6}n.wave=1.5;place7(n,0);dire(n,auHasard(['Oh ! De la visite !','Tiens ! Tu es là !','Fais comme chez toi !','On m\u2019a dit que tu étais là.']),2.4,true)}
function bonnet7(n,L){const r=chez7.salle,M=new Mason(),c=n.mise?.spec?.trim??0xc52323;M.at(r.x+L[0],L[3]+.02,r.z+L[1],L[2],()=>M.at(0,.0,1.5,0,()=>{M.ball(0,.02,.06,.27,.26,.24,c,9,12,{cap:1.5,rx:1.35});tube5(M,[[0,.05,.22],[.12,.0,.38],[.26,-.1,.4]],u=>.12*(1-.85*u),c,9,7);M.ball(.28,-.12,.4,.05,.05,.05,0xffffff,9,7)}));
 const q=interieurs7[r.foyer].drap?.[n.id]??mixColor(c,0xffffff,.3);M.at(r.x+L[0],L[3],r.z+L[1],L[2],()=>{const H=.34,w=.44,P=(u,v)=>{const X=mix(-w,w,u),z=mix(-.18,1.02*(n.size||1),v),e=Math.pow(sin(PI*u),.55);return [X,-.1+H*e*(.72+.28*sin(PI*clamp(v*1.05))),z]};craft.cloth(M,P,{lanes:6,down:6,colors:[q,mixColor(q,0,.12)],sway:()=>0});M.box(0,H-.1,1.0*(n.size||1),w*1.7,.05,.16,0xfdf8ee,9)})
 const m=M.build(town,{cast:false});m.userData.q='chez';chez7.objets.push(m)}
metiers.dort=(Q,n,T)=>{Q.clin=1;mainG(Q,-.12,.72,-.2);mainD(Q,.12,.7,-.2);Q.bouche=.12+.12*sin(T*1.6);Q.urx=.02*sin(T*1.6);Q.trz=.1}
const reponses7={
 odile:['Entre, mais essuie ta cape.','On ne coud plus. On rêve de coudre.'],aldric:['Entre ! C\u2019est vert, chez nous. Enfin, je crois.','Il est tard, même pour du velours.'],garin:['Hm. Entre.','Hm. Demain.'],jehanne:['Entre, et garde les mains dans les poches.','Le four dort. Moi aussi.'],milo:['Mot de passe ? \u2026 Allez, entre !','Je dors ! C\u2019est vrai !'],
 isaure:['Entre sur la pointe des fers.','Chut. Ils viennent de s\u2019endormir.'],aubin:['OYEZ ! Entre donc.','oyez\u2026 (il chuchote) \u2026demain.'],basile:['Entre vite, le jaune s\u2019échappe !','La chouette reçoit. Moi, je dors.'],mahaut:['Entre ! Attention à la glycine.','Les fleurs sont fermées. Moi aussi.'],florimond:['\u266a Entre, entre, ô mon\u2026 \u266a zut, la rime.','Je compose. Enfin, je ronfle en mesure.'],
 ysee:['Entre, et marche où il n\u2019y a pas de livre.','Il est tard ? Depuis quand ?'],tibere:['Entre. J\u2019écrivais justement ton arrivée.','« \u2026 et l\u2019on frappa de nouveau, le lendemain. » C\u2019est déjà écrit.'],nine:['Entre vite, que je te raconte !','Demain ! Le secret sera encore meilleur.'],bertrande:['Entre, c\u2019est mouillé.','Je dors. Vingt seaux, ça pèse.'],
 anselme:['Entre ! J\u2019en étais au troisième assaut.','Rrr\u2026 troisième assaut\u2026 rrr\u2026'],clarisse:['Entrée autorisée.','Hors-jeu. Reviens au matin.'],lison:['C\u2019est qui ? C\u2019est toi ! Entre !','Maman dit que je dors.'],colas:['Entre, il y a de la soupe. Trois, même.','La soupe dort.'],thibaud:['Entre ! Ça sent ? Dis-moi si ça sent.','Trop tard pour le fromage. Presque.'],martin:['Euh. Entre. Si tu veux.','Tu\u2026 demain ? Pardon.'],
 safiya:['Entre. Le thé n\u2019attend que toi.','La nuit, je ne vends que du silence.'],goulven:['C\u2019est ouvert. C\u2019est toujours ouvert.','Le poisson dort. Fais pareil.'],rozenn:['Entre et assieds-toi, tu es maigre !','À cette heure ? Mange quelque chose et file.'],yann:['Entre. Baisse la tête. Ah non, ça c\u2019est moi.','Je dors debout. Ou couché.'],maelle:['Permission de monter à bord.','Quart de nuit. Personne sur le pont.'],brune:['Entre. Dos droit.','La nuit aussi, c\u2019est de l\u2019entraînement.'],
 pernelle:['Pousse fort, la porte est neuve.','J\u2019ai scié tard. Reviens.'],guilhem:['Entre, regarde, touche, achète !','Fermé. Sauf si tu achètes.'],garde1:['Identité ? \u2026 Bon. Entre.','Extinction des feux depuis six minutes.'],garde2:['Entre. À droite, c\u2019est chez moi. Désolé.','Qui va là ? \u2026 Zzz.']}
const vueDePorte=F=>{const p=F.at(F.u,-.4),w=toWorld(p.x,p.z);return {yaw:gateAngle+F.ry+PI+(F.u>0?-.5:.5),zoom:4.9,pitch:.13,x:(w.x-a.x)*.5,z:(w.z-a.z)*.5,y:-.05}}
function frappe7(k){
 const F=foyers[k];if(!F||veiled||roomNow||speech)return;if(a.ride)dismount(a);const tard=journees.h>=22.75||journees.h<6.3
 for(let i=0;i<3;i++)later(()=>foley(250-15*i,120,.08,.17),i*165);a.salute=.55;tone(180,120,.05,'triangle',.05)
 const dit=(who,text,opts)=>{speak(who,text,opts);if(speech){speech.shot=vueDePorte(F);speech.face=gateAngle+F.ry+PI}},ouvre=()=>{const la=presents7(k),v=la.filter(n=>!n.jour.dort),ami=F.gens.some(id=>typeof amitie7==='function'&&amitie7(id)>=2),n=v[0]||la[0],R7=n&&reponses7[n.id]
  if(v.length){ouvrePorte(k,3);dit(n.name+', à la porte',tard&&!ami?'Tu as vu l\u2019heure ? Bon. '+R7[0]:R7[0],[['Entrer',()=>entreChez(k)],['Plus tard',hush]]);return}
  if(la.length){dit(n.name+', de l\u2019autre côté',R7[1],[['Juste un instant',()=>{chez7.reveil=true;for(const q of la)q.jour.dort=false;entreChez(k)}],['Entrer sans bruit',()=>entreChez(k)],['Dors bien',hush]]);return}
  const q=F.gens.map(personne).filter(n=>n&&!n.absent&&n.x>-60)[0];dit('Personne ne répond','La porte n\u2019est jamais fermée, ici. On entre, et l\u2019on attend.',[['Entrer',()=>entreChez(k)],...q?[['Aller voir '+q.name,()=>guideTo({name:q.name,reach:2.6,get x(){return q.x},get z(){return q.z}})]]:[],['Plus tard',hush]])}
 dit('Toc, toc, toc','\u2026',[['Attendre',hush]]);if(vraiJeu)later(()=>{if(speech?.text==='\u2026')ouvre()},720);else ouvre()
}
{const avant=findAction;findAction=()=>{avant();if(!nearDoor?.foyer)return;const n=folk.filter(n=>!n.absent&&n.close<1.7&&n.jour?.etat!=='seuil'&&n.jour?.etat!=='sort').sort((p,q)=>p.close-q.close)[0];if(n&&n.close<hypot(here.x-nearDoor.x,here.z-nearDoor.z)+.5){nearDoor=null;talkTo=n}}}
//@@ causeries.js
'use strict'
const causeries={on:true,patience:3},textes7={},paliers7=[0,3,8,15,24],liens7=['Une tête nouvelle','On se salue','On s\u2019apprécie','De l\u2019amitié','Presque de la famille']
const lire7=src=>{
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
const HMAX=10,relit7=s=>{
 const o={g:{},duels:[]};if(!s||typeof s!=='object')return o
 if(Array.isArray(s.duels))o.duels=s.duels.slice(-6).map(v=>v?1:0)
 for(const [id,m] of Object.entries(s.g||{}).slice(0,60)){if(!/^\w{2,14}$/.test(id)||!m||typeof m!=='object')continue
  const n=v=>Number.isFinite(+v)?clamp(floor(+v),0,99999):0;o.g[id]={a:min(60,n(m.a)),n:n(m.n),j:n(m.j),c:n(m.c)&15,r:Array.isArray(m.r)?m.r.slice(0,14).map(v=>typeof v==='string'&&/^[0-3]{0,16}$/.test(v)?v:''):[],h:Array.isArray(m.h)?m.h.filter(e=>Array.isArray(e)&&e.length===4&&e.every(v=>Number.isInteger(v)&&v>=0&&v<1e5)).slice(-HMAX):[],o:n(m.o)}}
 return o},souvenirs7=relit7(keep.get('causeries',null))
const jour7=()=>floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),garde7=()=>keep.set('causeries',souvenirs7),memoire7=id=>souvenirs7.g[id]??={a:0,n:0,j:0,c:0,r:[],h:[],o:0}
const palier7=p=>{let k=0;for(let i=1;i<paliers7.length;i++)if(p>=paliers7[i])k=i;return k},amitie7=id=>palier7(souvenirs7.g[id]?.a||0)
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
function accueil7(n,B,m){
 n.dits7??=new Set();const ok=o=>!n.dits7.has(o.t)&&o.k.every(k=>vrai7(k,n,m)),E=B.echos.filter(e=>!n.dits7.has(e.t)&&souvenirs7.g[e.de]?.h.length&&(!e.trait||traits7(e.de).has(e.trait)))
 let L=B.accueil.filter(ok);const fort=L.filter(o=>o.k.some(k=>['gagne','perdu','serie','longtemps','neuf','rendu'].includes(k)));let o=fort.length?auHasard(fort):E.length&&rand()<.6?auHasard(E):null
 if(!o&&!L.length){n.dits7=new Set([n.der7]);L=B.accueil.filter(ok)}if(!o)o=L.length&&rand()<.8?auHasard(L):{t:replique(n),k:[]};n.der7=o.t
 n.dits7.add(o.t);if(o.k?.some(k=>['gagne','perdu'].includes(k)))m.o=purse.duels;return dore7(o.t)
}
const etape7=(m,i)=>(m.r[i]||'').length
function sujets7(n,B,m){
 const L=[];B.sujets.forEach((S,i)=>{const e=S.e[etape7(m,i)];if(!e||n.vus7?.has(i)||!S.k.every(k=>vrai7(k,n,m))||!e.k.every(k=>vrai7(k,n,m)))return;L.push([etape7(m,i)/S.e.length+(m.h.at(-1)?.[0]===i?.4:0)+(S.k.includes('chez')?-.5:0),i,e])})
 return L.sort((p,q)=>p[0]-q[0]).slice(0,2)
}
const service7=n=>Object.keys(duty.open).some(k=>stepOf(k)?.talk===n.id)||Object.keys(errands).some(k=>errands[k].from===n.id&&!duty.done.includes(k)&&!duty.open[k])
const qui7=n=>n.name+', '+n.job
const gestes7=(e,s)=>{if(!e||typeof e.replaceChildren!=='function'||!/\*/.test(s))return e;e.replaceChildren(...s.split('*').map((m,i)=>i%2?make('i','geste7',m):m).filter(m=>m!==''));return e}
function dit7(n,texte,options){n.auJoueur=.01;speak(qui7(n),texte,options,n);cadre7(n);if(typeof document.createElement==='function'){gestes7($('#talkText'),texte);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}babil7(n,texte)}
function menu7(n,texte){
 const B=livre7(n.id),m=memoire7(n.id),O=n.patience7>0?sujets7(n,B,m).map(([,i,e])=>[dore7(e.q),()=>ouvre7(n,i)]):[],k=Object.keys(duty.open).find(k=>errands[k].from===n.id)
 if(k)O.push(['Et ton service ?',()=>dit7(n,'Alors ? '+stepOf(k).hint+'.',[['J\u2019y vais',hush],['Me guider',()=>guideTo(k)]])]);const p=peddle?.[n.id];if(p&&O.length<3)O.push([foods[p[0]].name+' · '+foods[p[0]].price,()=>serve(p[0],qui7(n),n)])
 dit7(n,texte,[...O,[n.patience7>0||!O.length?auHasard(['Bonne journée','À bientôt','Je file'])+(moment7()==='nuit'?' et bonne nuit':''):'À bientôt',()=>hush()]])
}
function ouvre7(n,i){
 const B=livre7(n.id),m=memoire7(n.id),S=B.sujets[i],j=etape7(m,i),e=S.e[j];(n.vus7??=new Set()).add(i);const v=e.dit.find(o=>o.k.length&&o.k.every(k=>vrai7(k,n,m)))||e.dit.find(o=>!o.k.length)||e.dit[0]
 dit7(n,dore7(v.t),e.r.map((r,q)=>[dore7(r.q),()=>repond7(n,i,j,q)]))
}
function repond7(n,i,j,q){
 const B=livre7(n.id),m=memoire7(n.id),e=B.sujets[i].e[j],r=e.r[q],avant=palier7(m.a);while(m.r.length<=i)m.r.push('');if(m.r[i].length===j){m.r[i]+=q;m.a=min(60,m.a+(r.plus?2:1));m.h.push([i,j,q,jour7()]);while(m.h.length>HMAX)m.h.shift()}
 n.patience7--;n.wave=0;const apres=palier7(m.a);if(r.plus)n.sourire=1.6;garde7();signal('causerie',{n,i,j,q})
 const suite=dore7(r.t||'Hm.'),fin=n.patience7<=0?'\n'+auHasard(conges7[n.id]||['Allez, j\u2019ai de l\u2019ouvrage.']):'';if(apres>avant){later(()=>{say(n.name+' · '+liens7[apres].toLowerCase(),2.6);tone(523,784,.18,'triangle',.05)},500);const c=promesse7(n,m,apres);if(c){dit7(n,suite,[['\u2026',()=>dit7(n,c[0],c[1])]]);return}}
 menu7(n,suite+fin)
}
function promesse7(n,m,k){
 const F=foyers[foyerDe(n.id)],cadeau=cadeaux7[n.id];if(k===2&&!(m.c&1)){m.c|=1;garde7();if(F)return ['Passe donc à la maison, un de ces soirs. '+F.nom.replace('Chez ','C\u2019est chez ')+(F.gens.length>1?'. Les autres ne mordent pas.':'. Frappe fort.'),[['Avec joie',hush],['Tu me montres où ?',()=>{const p=F.at(F.u,-1.2);guideTo({name:F.nom,x:p.x,z:p.z})}]]]}
 if(k===4&&!(m.c&2)&&cadeau){m.c|=2;garde7();return [cadeau[1],[['Merci, '+n.name.replace(/^(Dame|Maître|S\u0153ur) /,''),()=>{coinSound?.();say(cadeau[0]+' · dans ton carnet',3)}]]]}return null
}
const conges7={},cadeaux7={}
{const avant=talk;talk=n=>{
 if(!causeries.on||!livre7(n.id)||service7(n)){avant(n);return}
 if(n.cause)finit(n.cause);const m=memoire7(n.id);if(!(t-(n.vu7??-99)<50)){m.n=min(9999,m.n+1);n.patience7=causeries.patience;n.vus7=new Set()}n.vu7=t;n.hop=.5;n.wave=.7
 const txt=accueil7(n,livre7(n.id),m);m.j=jour7();garde7();menu7(n,txt)}}
listeners.push((name,e)=>{if(name==='end'){souvenirs7.duels.push(e.win?1:0);while(souvenirs7.duels.length>6)souvenirs7.duels.shift();garde7()}})
const voix7={odile:[330,1.0,'triangle'],aldric:[190,.9],garin:[110,.7,'sine'],jehanne:[270,1.1],milo:[480,1.5],isaure:[290,.8,'sine'],aubin:[240,1.2,'sawtooth'],basile:[260,1.3],perrine:[340,1.35],aubry:[150,.6,'sine'],colas:[210,1.0],thibaud:[160,.9],martin:[230,.8,'sine'],mahaut:[360,1.1],florimond:[280,1.2],ysee:[300,1.1],tibere:[170,.7],nine:[380,1.5],bertrande:[220,.8],anselme:[150,.8],clarisse:[310,1.0],lison:[520,1.5],guilhem:[200,1.3],pernelle:[260,1.0],safiya:[290,1.0],goulven:[130,.7,'sine'],rozenn:[320,1.3],yann:[140,.8],maelle:[230,.9],brune:[210,.8],garde1:[260,1.0],garde2:[150,.65,'sine'],ondine:[300,1.1],groslouis:[95,.7,'sine'],sibylle:[250,.8,'sine']}
function babil7(n,texte){if(!vraiJeu)return;const [f,v,o='triangle']=voix7[n.id]||[240,1],N=min(11,3+floor(texte.length/11)),tour=n.tour7=(n.tour7||0)+1;for(let i=0;i<N;i++){const c=texte.charCodeAt((i*7)%texte.length);later(()=>{if(speech&&n.tour7===tour)tone(f*(.86+(c%9)*.035),f*(.8+(c%5)*.05),.055/v,o,o==='sawtooth'?.012:.028)},70+i*92/v)}}
const barre7=(x,z)=>{for(const s of pres(x,z))if(s.tall&&(s.c!==undefined?horsDe(s,{x,z},.1):s.r?hypot(x-s.x,z-s.z)<(s.view||s.r)+.1:abs(x-s.x)<s.w+.1&&abs(z-s.z)<s.d+.1))return true;return false}
{const avant=twoShot;twoShot=n=>{
 const r=avant(n),q=toWorld(n.g.position.x,n.g.position.z),dx=q.x-a.x,dz=q.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,debout=camera.aspect<.8,D=clamp((n.fixe?2.6:3)+L*.6,3.3,4.6),part=debout?n.fixe?.96:.5:n.fixe?.66:.7,tete=(n.assis?1.3:1.78)*(n.size||1)*(n.hauteur||1);let best=r.shot.yaw,note=-9
 if(!roomNow&&!clearView(n.x,n.z,a.floor+1.5)){
  const D9=2.3,bas=!debout&&innerHeight<=520,c=debout?0:bas?.24:.36,y9=(n.haut||0)+1.01*(n.size||1)*(n.hauteur||1)-(n.assis?.35:0);
  for(const A of [.42,.26,.6,.1])for(const s of [1,-1]){const X=-ux*cos(A)+uz*s*sin(A),Z=-uz*cos(A)-ux*s*sin(A),E=D9*(debout?1.29:1),p=toTown(q.x+X*E,q.z+Z*E);let v=-abs(A-.4)*.3-(clearView(p.x,p.z,a.floor+1.7)?0:.6);for(let i=2;i<10;i++){const m=toTown(q.x+X*E*i/10,q.z+Z*E*i/10);if(barre7(m.x,m.z))v-=.15}if(v>note+.02){note=v;best=atan2(X,Z)}}
  return {face:r.face,shot:{yaw:best,zoom:D9,pitch:.06,libre:true,x:dx+cos(best)*c,z:dz-sin(best)*c,y:y9-(debout?.54:bas?.13:.18)-1.217}}
 }
 for(const A of n.fixe?[.52,.36,.68]:[.66,.84,.5,1.05])for(const s of [1,-1]){const h=atan2(-ux*cos(A)+uz*s*sin(A),-uz*cos(A)-ux*s*sin(A)),v=portee(h,.08,D,a.x+dx*part,a.floor+1.15,a.z+dz*part,12)/D-abs(A-.6)*.22;if(v>note+.02){note=v;best=h}}
 return {face:r.face,shot:{yaw:best,zoom:D,pitch:.08,x:dx*part,z:dz*part,y:clamp((tete-1.78)*.55,-.4,.1)-.06}}}}
let ligne7=null
function cadre7(n){
 const box=$('#talk');if(!box||typeof box.append!=='function'||typeof document.createElement!=='function')return;box.classList.add('causerie')
 if(!ligne7){ligne7=make('div','lien7');const p=make('span','coeurs7'),b=button('Carnet',()=>{const id=ligne7.dataset.id;hush();ouvreCarnet(id)},'carnet7');b.setAttribute('aria-label','Ouvrir le carnet des discussions');ligne7.append(p,b);$('#talkWho').after(ligne7)}
 const k=amitie7(n.id);ligne7.dataset.id=n.id;ligne7.hidden=!textes7[n.id];ligne7.firstChild.replaceChildren(sceaux7(k),liens7[k])
}
{const avant=speak;speak=(who,text,options=[],n=null)=>{const box=$('#talk');box?.classList?.remove?.('causerie');if(ligne7)ligne7.hidden=true;avant(who,text,options,n)}}
const sceaux7=k=>make('span','sceaux7','\u25cf'.repeat(k)+'\u25cb'.repeat(4-k)),lien9=(k,court)=>{const e=make('em','');e.append(sceaux7(k),...(court?[]:[liens7[k]]));return e}
let page7=null;const connus7=()=>Object.keys(souvenirs7.g).filter(id=>souvenirs7.g[id].n>0&&personne(id)&&textes7[id])
const ouvreCarnet=(id=null)=>{page7=id&&souvenirs7.g[id]?id:null;openSheet({id:'carnet',name:'Carnet des discussions',who:'Tes notes',tabs:['carnet'],say:'Ce qu\u2019on t\u2019a dit, ce que tu as répondu.',facing:angleDiff(a.h,gateAngle)})}
const lieu7=n=>{const e=n.jour?.etat;return e==='chez'?n.jour.dort?'Dort, chez '+(n.id==='lison'||n.id==='milo'?'ses parents':'soi'):'À la maison':e==='poste'?n.absent?'À la taverne':n.guet?'De garde, quelque part':'À son ouvrage':'En chemin'}
const photo7=id=>R.software||typeof HTMLCanvasElement!=='function'?make('i','meuble',personne(id).name[0]):still('habitant',id)
function su7(id){const B=livre7(id),m=souvenirs7.g[id],L=[];B.sujets.forEach((S,i)=>S.e.slice(0,etape7(m,i)).forEach(e=>{if(e.su)L.push(dore7(e.su))}));return L}
panes.carnet=(body,cta)=>{
 cta.hidden=true;body.className='pane carnet';const L=connus7()
 if(!page7){$('#sheetNote').textContent=L.length?L.length+' personne'+(L.length>1?'s':'')+' sur '+Object.keys(textes7).length+' dans ton carnet.':'Parle à quelqu\u2019un : ses mots s\u2019écriront ici.'
  body.replaceChildren(...L.sort((p,q)=>souvenirs7.g[q].a-souvenirs7.g[p].a).map(id=>{const n=personne(id),m=souvenirs7.g[id],k=amitie7(id),b=button('',()=>{page7=id;renderSheet();body.scrollTop=0},'fiche7');b.append(photo7(id),make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),lien9(k,true));return b}));return}
 const id=page7,n=personne(id),m=souvenirs7.g[id],k=amitie7(id),B=livre7(id),S=su7(id),F=foyers[foyerDe(id)],t0=make('div','tete7'),box=make('div','');box.append(make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),lien9(k));t0.append(photo7(id),box)
 const fil=make('div','fil7');let der=-1;for(const [i,j,q,d] of m.h){const e=B.sujets[i]?.e[j],r=e?.r[q];if(!r)continue;if(d!==der){der=d;const ago=jour7()-d;fil.append(make('i','',ago<1?'Aujourd\u2019hui':ago<2?'Hier':'Il y a '+ago+' jours'))}const v=e.dit.find(o=>!o.k.length)||e.dit[0];fil.append(make('b','',B.sujets[i].nom),...[['moi',e.q],['lui',v.t],['moi',r.q],['lui',r.t]].map(([c,x])=>gestes7(make('p',c,dore7(x)),dore7(x))))}
 $('#sheetNote').textContent=(k<4?'Prochain palier : '+liens7[k+1].toLowerCase()+'.':'Tu fais presque partie de la maison.')+(m.c&2&&cadeaux7[id]?' Souvenir : '+cadeaux7[id][0].toLowerCase()+'.':'')
 const row=make('div','places');row.append(button('Tout le carnet',()=>{page7=null;renderSheet()}));if(F)row.append(button('Aller à sa porte',()=>{const p=F.at(F.u,-1.2);guideTo({name:F.nom,x:p.x,z:p.z})}))
 body.replaceChildren(t0,row,...(S.length?[make('h3','','Ce que tu sais'),...S.map(s=>make('p','su7',s))]:[]),make('h3','','Derniers échanges'),m.h.length?fil:make('p','','Vous n\u2019avez encore échangé que des bonjours.'))
}
{const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(typeof body.append!=='function'||!body.lastChild)return;const L=connus7(),l=make('div','places');for(const k in foyers){const F=foyers[k];if(!F.gens.some(id=>L.includes(id)))continue;const p=F.at(F.u,-1.2);l.append(button(F.nom,()=>guideTo({name:F.nom,x:p.x,z:p.z})))}
 const b=button('Carnet des discussions',()=>{sheet.tab='carnet';page7=null;setText('#sheetTitle','Carnet des discussions');renderSheet()},'task');b.append(make('small','',L.length?L.length+' personne'+(L.length>1?'s':'')+' rencontrée'+(L.length>1?'s':''):'Encore vide'));body.append(make('h3','','Les habitants'),b,...(L.length?[l]:[]))}}
{const avant=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='habitant')return avant(k,id);avant('monture','pied');const n=personne(id);if(!n)return [[0,1.2,-3],[0,1.1,0]];if(layered&&n.leger)affine7(n);const g=group(booth),[L,H]=n.mise?.taille||[1,1],dormait=n.couche;g.scale.set(L,H,L);n.couche=null
 const P={...n.P},Q=n.Q;for(let i=0;i<cles.length;i++)n.P[cles[i]]=poseNeutre()[cles[i]];const A=n.action,W=n.wave,s=n.assis;n.action='repos';n.assis=false;const f=new Float32Array(cles.length).fill(.6);for(let i=0;i<9;i++)poser(n,1/60,f);n.action=A;n.assis=s;n.wave=W;Object.assign(n.P,P);n.couche=dormait;g.add(n.m);n.u.uFondu.value=1;n.m.castShadow=false
 return [[-.62*L,1.5*H,-1.9*H],[0,1.3*H,0]]}}
//@@ repliques.js
'use strict'
Object.assign(conges7,{
 odile:['L\u2019aiguille m\u2019appelle.','Allez, file. Et tiens-toi droit dans ta cape.','Je te laisse : l\u2019ourlet refroidit.'],
 basile:['Chut. Il est l\u2019heure du bain. Le leur.','Je te laisse, le bleu boude.','File doucement. Sans courir. Merci.'],
 garde1:['Entretien terminé. Quatre minutes douze.','Je reprends mon poste. Un, deux.','Rompez. Gentiment.'],
 garde2:['Bon. Je retourne ne rien voir.','Parler, ça creuse. Pause.','Si on te demande : j\u2019étais debout.']})
Object.assign(cadeaux7,{
 odile:['Un bouton cousu de ta main','Tiens. Ton premier bouton. Celui de travers. Je l\u2019avais gardé.'],
 basile:['Une plume bleue','Il l\u2019a laissée tomber exprès. Lui ou moi, peu importe. Elle est pour toi.'],
 garde1:['Le pavé numéro mille deux cent sept','Il était descellé. Je l\u2019ai déclaré. Puis je l\u2019ai volé. C\u2019est ma seule infraction. Prends-le.'],
 garde2:['Une demi-brioche d\u2019honneur','La moitié de ma dernière. Je n\u2019ai jamais fait ça. Pour personne. Ne pleure pas, c\u2019est moi qui pleure.']})
textes7.odile=`
* [neuf] Ne bouge plus. \u2026 Voilà. Un fil. Je ne pouvais pas te parler avec ce fil.
* [gagne] Tu as gagné. Ça se voit : la cape tombe comme une phrase bien finie.
* [perdu] Tu as perdu ? La couture a tenu, elle. Appuie-toi dessus.
* [serie] Trois victoires de suite ! Je vais devoir élargir les épaules.
* [longtemps] Te revoilà ! J\u2019ai fait et défait trois manteaux en t\u2019attendant.
* [soir] À cette heure-ci, je couds au toucher. Parle, je t\u2019écoute avec les doigts.
* [porte:nuit] La Nuit semée\u2026 J\u2019ai compté chaque étoile. Il en manque une, je sais laquelle.
* [porte:hermine] L\u2019Hermine te va. Ne mange rien de rouge avec.
* [porte:azur] L\u2019azur des débuts. On y revient toujours, tu verras.
* [compagnon] {compagnon} laisse des poils sur mon ourlet. Je pardonne. Une fois.
* [cheval] Descends de là, {nom}. Je couds pour des gens, pas pour des statues.
* [n2] {nom} ! J\u2019ai mis de côté une chute de velours en pensant à toi.
* [n3] Assieds-toi. Avec toi, je n\u2019ai pas besoin de sourire en parlant.
~ aubin Le héraut a crié ton nom si fort que j\u2019en ai piqué mon pouce.
~ garde1.compte Hermine dit que tu sais compter les étoiles. Compte donc mes épingles.
~ basile.siffle Il paraît que tu apprends à siffler à Basile ? Ne le dis pas à ses oiseaux.
= La cape dans le tiroir
? Tu caches quoi, là ?
Une cape. Pour quelqu\u2019un qui ne sait pas encore qu\u2019il la mérite.
> C\u2019est pour moi ? #vaniteux | Tout le monde demande ça. Tout le monde. Même le chat.
> Il ou elle le saura quand ? #patient + | Bonne question. Quand je saurai finir le col.
> Montre-moi un coin. | Un coin. Là. Referme les yeux, maintenant.
! Elle coud en secret une cape sans dire pour qui.
? Et la cape, elle avance ?
@vaniteux Elle n\u2019est toujours pas pour toi. Mais elle demande de tes nouvelles.
J\u2019ai décousu le col onze fois. Il est trop fier. Je voudrais un col qui s\u2019excuse un peu.
> Mets de la fourrure. | Pour cacher une faute ? Ça, c\u2019est ce que ferait Aldric.
> Laisse-le fier. + | \u2026 Fier, alors. Tu viens de me faire gagner une nuit de sommeil.
? Tu l\u2019as finie ?
Finie. Pliée. Elle est lourde de tout ce que je n\u2019ai pas dit.
> Dis-le, alors. #direct + | « Vingt et un ans, et tu confonds toujours le rouge et le vert. » Voilà. C\u2019est pour lui.
> Offre-la sans un mot. #muet + | Avec toi, au moins, on ne gaspille pas le fil.
! La cape secrète est pour Aldric, son mari.
? Aldric a eu sa cape ?
@direct Je lui ai tout dit. Il a pleuré, puis il a demandé : « Elle est bien bleue ? » Elle est verte.
Il l\u2019a mise à l\u2019envers. Il a dit que la doublure était plus gaie. Il a raison, l\u2019animal.
> Et toi, tu as pleuré ? + | J\u2019ai toussé. À notre âge, on tousse.
> Tu lui diras la couleur ? | Jamais. Il croit que je suis la seule à porter du bleu.
= Un mari dans les couleurs
? Aldric choisit les tissus ?
Il choisit au toucher. Et il a l\u2019\u0153il\u2026 Enfin. Il a deux yeux.
> Il voit mal ? #ruse | Il voit très bien. Il nomme mal. Tu ne sais rien, d\u2019accord ?
> Ses rouges sont superbes. + | N\u2019est-ce pas ? L\u2019un des trois est un vert. Chut.
! Aldric confond le rouge et le vert. Elle fait semblant de ne pas le savoir.
? Il ne l\u2019a jamais avoué ?
Un soir, il a dit : « Tes yeux ont la couleur du feu. » J\u2019ai les yeux verts. J\u2019ai compris, et je l\u2019ai épousé.
> C\u2019est beau. + | C\u2019est surtout commode : je peux rater une teinture par an.
> Tu devrais lui dire. | Pour quoi faire ? Il est heureux dans un monde où tout est assorti.
? Des nouvelles du drapier ?
Il a vendu à Colas un tablier « rouge pomme ». Colas a dit merci. Il est poli, Colas. Il ressemble à un concombre.
> Pauvre Colas ! | Pauvre concombre, surtout.
> Tu l\u2019as repris ? + | La nuit. J\u2019ai teint en douce. Le mariage, c\u2019est ça : corriger sans réveiller.
? [n3] Tu regrettes, parfois ?
Une fois l\u2019an, en triant les boutons. Puis il éternue dans la pièce d\u2019à côté, et je me rappelle que je suis chez moi.
> Vingt et un ans\u2026 + | Vingt-deux au printemps. Il faudra un carré de plus à la courtepointe.
> Il éternue fort ? | À décoiffer un mannequin.
= Les yeux fermés
? Tu regardes mes duels ?
Bien sûr. Toujours. Enfin\u2026 jusqu\u2019au premier accroc.
> Et après ? #curieux + | Après, je ferme les yeux. J\u2019écoute. Une cape qui se déchire, ça crie, tu sais.
> C\u2019est qu\u2019un bout de tissu. #dur | Et toi, tu n\u2019es qu\u2019un bout de viande. On tient à ses ouvrages.
! Elle n\u2019a jamais vu la fin d\u2019un duel : elle ferme les yeux au premier accroc.
? Tu as ouvert les yeux ?
@gagne J\u2019ai ouvert un \u0153il. Tu levais ton arme. J\u2019ai refermé vite, pour garder ça.
Pas encore. Nine me raconte. D\u2019après elle, tu voles et tu craches du feu.
> C\u2019est presque ça. | Alors je couds en cuir, la prochaine fois.
> Viens, je me battrai proprement. + | Proprement ! Voilà un mot de tailleuse.
? [v3] Cette fois, tu viendras ?
Je viendrai. Je m\u2019assiérai à côté d\u2019Aldric. Il me décrira les couleurs. Ce sera n\u2019importe quoi. Ce sera parfait.
> Je garderai ma cape entière. #promesse + | Ne promets pas ça. Promets de te relever.
> Prends un mouchoir. | J\u2019en ai cent douze. Brodés.
? Alors, ce duel, les yeux ouverts ?
@promesse Tu avais promis de te relever. Tu l\u2019as fait. J\u2019ai tout vu. Tout.
J\u2019ai tenu jusqu\u2019au bout. J\u2019ai planté mes ongles dans Aldric. Il a cru que c\u2019était de la tendresse.
> C\u2019en était. + | \u2026 Oui. Ne le répète pas à Nine.
> Et la cape ? | Trois accrocs, une brûlure. Je ne l\u2019ai jamais trouvée aussi belle.
! Elle a regardé un duel jusqu\u2019au bout, pour la première fois.
= Le bouton
? Tu m\u2019apprends à coudre ?
Prends ça. Un bouton. Le fil passe quatre fois. Si tu comptes tout haut, je te mets dehors.
> Un, deux\u2026 aïe. + | Le métier rentre. Par le pouce, comme chez tout le monde.
> Avec des gantelets ? | Avec des excuses, tu iras moins loin encore.
? On reprend le bouton ?
Montre. Il tient. Il est de travers, mais il tient. C\u2019est toute ta façon de te battre, ça.
> Je peux le redresser. | Surtout pas. Une faute honnête, ça tient chaud.
> De travers, c\u2019est mon style. #style + | Enfin quelqu\u2019un qui a compris la mode.
? [n2] Et après le bouton ?
@style Puisque de travers est ton style : l\u2019ourlet. Il faut beaucoup de travers pour faire un droit.
L\u2019ourlet. C\u2019est comme une garde : personne ne la remarque, sauf quand elle lâche.
> Montre-moi. + | Petits points. Plus petits. Encore. Voilà : là, on ne te voit plus. C\u2019est réussi.
> C\u2019est long\u2026 | Trois heures. Une seconde pour le déchirer. Penses-y en sautant du pont.
! Elle t\u2019a appris le bouton et l\u2019ourlet.
= S\u0153ur Isaure
? Tu connais bien Isaure ?
Elle fait des casques. Très beaux. Ça écrase les cols, ça décoiffe, ça cache les visages. Très beaux.
> Vous êtes fâchées ? | Nous sommes voisines. C\u2019est plus long.
> Tu es jalouse ? #piquant + | D\u2019une femme qui berce des casseroles ? \u2026 Un peu.
! Elle trouve que les heaumes gâchent ses cols.
? Toujours brouillée avec Isaure ?
@piquant Tu m\u2019as dit jalouse. J\u2019y ai pensé. J\u2019ai cousu douze petites couvertures. Pour ses casques. Ne dis rien.
Elle m\u2019a envoyé un heaume « pour protéger mes épingles ». C\u2019est méchant ou c\u2019est gentil ?
> Gentil. + | Alors il faut que je réponde. Quelle barbe, la paix.
> Méchant. | C\u2019est ce que j\u2019espérais. Merci.
? [lu:isaure] J\u2019ai vu Isaure, tu sais.
Elle t\u2019a montré les couvertures ? Elle a dit quoi ? Non. Oui. Dis.
> Qu\u2019ils dorment mieux. + | \u2026 Bon. Bon ! Je vais en faire des plus épaisses, pour l\u2019hiver.
> Rien. Elle souriait. + | Elle ne sourit jamais. Tu mens très bien, ou je couds mieux que je ne crois.
= Dans la maison [chez]
? C\u2019est ici que tu couds, la nuit ?
Ici, je répare. À la boutique, je vends. Il ne faut jamais mélanger les deux tables.
> Tu répares quoi ? + | Des doudous, des voiles, une dispute. Ce soir, le tapis de la dispute.
> On se croirait dans une robe. | C\u2019est l\u2019idée. J\u2019ai toujours eu froid aux murs.
? C\u2019est quoi, ce carré à l\u2019envers ?
Le septième. L\u2019année où l\u2019on ne se parlait plus. J\u2019allais le découdre. Aldric a dit : « Laisse. On l\u2019a traversé. »
> Vous l\u2019avez gardé. + | Le plus solide des vingt et un. Tire dessus, tu verras.
> Il gâche un peu l\u2019ensemble. | Il le tient, l\u2019ensemble. Tout le reste est cousu autour.
? Le mannequin porte mes couleurs ?
Il s\u2019appelle Toi. Je lui parle quand tu n\u2019es pas là. Il écoute mieux, mais il ne gagne jamais.
> Il a l\u2019air en forme. + | Il se tient droit, lui. Prends exemple.
> C\u2019est un peu inquiétant. | Tu trouves ? Attends de voir où je plante les épingles.
`
textes7.basile=`
* [neuf] Doucement\u2026 Là. Tu ne bouges pas comme un prédateur. C\u2019est bon signe.
* [gagne] Le bleu a chanté juste avant ta victoire. Il parie, je crois.
* [perdu] Un oiseau tombe quarante fois avant de voler. Tu en es à combien ?
* [longtemps] Tu avais migré ? On se demandait. Enfin, surtout la mésange.
* [matin] Tu tombes bien : c\u2019est l\u2019heure du concert. Première partie, les râleurs.
* [soir] On rentre les ailes. Parle bas, le jaune compte ses moutons.
* [nuit] La nuit, c\u2019est la chouette qui tient la boutique. Moi, j\u2019obéis.
* [porte:hibou] Minerve ! Elle a pris du plumage. Tu la laisses gagner aux échecs, j\u2019espère.
* [porte:dragonnet] Braisou va bien ? Il a roussi quoi, cette semaine ?
* [porte:chien] Un chien ! Bonjour, le chien. Les oiseaux, on reste polis.
* [porte:chat] Tu\u2026 viens avec un chat. Chez moi. Très bien. Respirons.
* [n2] {nom} ! Tends la main. Il veut se poser. C\u2019est un honneur, ne tousse pas.
* [n3] Je t\u2019ai gardé la chaise sans fiente. C\u2019est de l\u2019amitié, ça.
~ odile Odile demande si l\u2019on peut broder avec du duvet. J\u2019ai dit : demande au canard.
~ goulven Goulven prétend que ses mouettes sont mieux élevées. Des mouettes !
~ garde2.courage Eudes dit que tu lui as parlé du courage. Il est venu caresser un moineau. Il tremblait. Le moineau aussi.
= L\u2019\u0153uf bleu
? C\u2019est quoi, cet \u0153uf ?
Je l\u2019ai trouvé dans la barbe de la statue. Bleu, tiède, et personne pour le réclamer.
> C\u2019est un \u0153uf de quoi ? #science | J\u2019ai huit livres. Ils disent huit choses. J\u2019attends l\u2019avis de l\u2019\u0153uf.
> Il a besoin de chaleur. #tendre + | Je le porte sous mon bonnet le matin. Ne le dis pas, on me croit déjà bizarre.
! Il couve un \u0153uf bleu trouvé dans la barbe de la statue.
? L\u2019\u0153uf a bougé ?
@tendre Il a bougé quand j\u2019ai dit ton nom. Ou quand j\u2019ai éternué. Je préfère ton nom.
Il roule vers la lumière. Et il déteste la flûte de Florimond. Donc il a du goût.
> Parle-lui. + | Je lui raconte tes duels. J\u2019enlève les morceaux tristes.
> Et si c\u2019était une pierre ? | Alors c\u2019est la pierre la mieux aimée de la côte.
? Du neuf, sous le coussin ?
Une fêlure. Fine comme un cheveu. Je n\u2019ai pas dormi. La Générale non plus, elle fait semblant de s\u2019en moquer.
> Je viendrai le voir naître. #parrain + | Alors tu seras de la famille. Il faudra apprendre à cracher des graines.
> Ne le touche surtout pas. + | Je me suis attaché les mains avec une écharpe. C\u2019est pour ça que je mange si mal.
? [n2] Il est né ?
@parrain Il est né ! Il est laid ! Il est gris, fripé, furieux ! Il s\u2019appelle {nom}, comme toi. Pardon. Bravo.
Il est né ce matin. Minuscule. Il a regardé le monde, et il a crié : non.
> Il deviendra bleu ? + | Ils deviennent tous la couleur qu\u2019on leur promet. J\u2019ai promis le ciel.
> Et ses parents ? | La Générale l\u2019a mis sous son aile. Sans un mot. J\u2019ai dû sortir un moment.
! L\u2019\u0153uf a éclos. La Générale a adopté le petit.
? Comment va le petit ?
Il a sauté du lit. Tout droit. Il a volé\u2026 vers le bas. On est très fiers.
> Quarante fois, tu disais ? + | Tu te souviens ! Trente-neuf, alors. Il a le temps.
> Mets des coussins. | J\u2019ai mis Eudes. Il passait, il dormait, c\u2019était parfait.
= La Générale
? Pourquoi « la Générale » ?
C\u2019est une poule. Elle est entrée un jeudi. Depuis, je dors dans un hamac.
> Tu as peur d\u2019une poule ? #moqueur + | Je n\u2019ai pas peur. Je la respecte. De loin. Du plafond.
> Mets-la dehors. | On voit que tu n\u2019as jamais croisé son regard.
! Il a peur des poules. La sienne a pris son lit.
? La Générale est toujours là ?
@moqueur Tu as ri. Elle l\u2019a su. Elle m\u2019a pondu dans la chaussure. La gauche. En signe.
Elle a pris l\u2019oreiller. Je crois qu\u2019elle négocie la couverture.
> Négocie aussi. + | J\u2019ai offert du maïs. Elle a offert le silence. C\u2019est un début.
> Donne-lui un titre. | Elle en a un. Elle attend une statue.
? Un traité de paix ?
Hier, elle m\u2019a laissé m\u2019asseoir au bord du lit. Un quart d\u2019heure. Je sentais mon c\u0153ur comme un colibri.
> Elle t\u2019aime bien. + | Tu crois ? Elle a caqueté doucement. Comme une porte bien huilée.
> Attention à tes chaussures. | Je vis en chaussettes. J\u2019ai compris la leçon.
? [n3] Tu as eu peur des poules petit ?
Mon père en avait cent. J\u2019étais le plus petit. Elles couraient, je tombais. J\u2019ai voulu des oiseaux qui s\u2019en vont vers le haut.
> Et celle-là est restée. + | \u2026 Oui. Elle est restée. C\u2019est peut-être la même, d\u2019ailleurs, qui vient s\u2019excuser.
> Cent poules ! | Et un coq. On ne parle pas du coq.
= Siffler
? Tu siffles avec eux ?
Moi ? Bien sûr. Tout le temps. Seulement\u2026 pas là. Il y a du vent.
> Vas-y, siffle. | Fff\u2026 fffff\u2026 Tu vois ? Le vent.
> Tu ne sais pas siffler ? #siffle + | Un oiseleur ! Qui ne siffle pas ! Parle moins fort, ils pourraient t\u2019entendre.
! Il ne sait pas siffler, et ses oiseaux l\u2019ignorent.
? On s\u2019entraîne à siffler ?
Mouille tes lèvres. Fais un petit rond. Pense à quelque chose de pointu. Fff\u2026
> Un peu plus rond. + | Fffuuu\u2026 Ça a fait « u » ! Tu as entendu le « u » ?
> Avec les doigts ? | J\u2019ai essayé. J\u2019ai mordu.
? Et ce sifflet ?
Hier, dans le hamac, un son est sorti. Tout petit. Le bleu a tourné la tête. Puis il a eu pitié.
> C\u2019est gagné ! + | Trente-quatre ans que j\u2019attends que l\u2019un d\u2019eux me réponde.
> Recommence devant moi. | Fff\u2026 Le public m\u2019intimide.
? [n2] Siffle, pour voir.
\u2026 \u266a \u2026 Oh. Oh ! C\u2019était moi ? C\u2019était MOI ?
> C\u2019était toi. #temoin + | Il a répondu ! Le bleu a répondu ! Il a dit\u2026 je crois qu\u2019il a dit : « enfin ».
> Tu as fait peur au pigeon. + | Tant mieux ! C\u2019est Gustave, il a besoin d\u2019humilité.
! Il a enfin sifflé. Une note. Le bleu a répondu.
= Les cages
? Pourquoi les cages sont ouvertes ?
Une cage, c\u2019est une chambre. On ne ferme pas une chambre. On frappe.
> Ils reviennent toujours ? + | Presque. Le « presque » a des ailes. Je lui souhaite du beau temps.
> Tu perds de l\u2019argent. #compteur | Je vends des amis. Les amis, ça ne se livre pas, ça suit.
! Il ne ferme jamais une cage.
? Quelqu\u2019un n\u2019est pas rentré ?
Le grand bleu. Celui d\u2019avant. Il est parti un matin de mars, il y a neuf ans. Je laisse la fenêtre.
> Il reviendra. #espoir + | On me dit de fermer. À cause des courants d\u2019air. Je mets un gilet.
> Neuf ans, Basile\u2026 | Je sais compter. Je sais aussi ne pas compter.
? [n3] La fenêtre est encore ouverte ?
@espoir Tu avais dit qu\u2019il reviendrait. Regarde le petit gris. Regarde sous l\u2019aile. Une plume. Bleue.
J\u2019ai bien réfléchi. L\u2019\u0153uf était bleu. Les \u0153ufs ne tombent pas du ciel\u2026 sauf quand on les y pose.
> Il est revenu, alors. + | Il est passé. Il m\u2019a laissé quelqu\u2019un. Les oiseaux n\u2019écrivent pas de lettres.
> Ferme la fenêtre, maintenant. | Oui. \u2026 À moitié.
= Ton compagnon
? [compagnon] Tu trouves {compagnon} comment ?
En forme. Un peu trop de confidences, peut-être. Tu lui dis tout ?
> Tout. #confident + | Bien. Eux, ils ne répètent qu\u2019en rêvant.
> C\u2019est juste un animal. | Il t\u2019a entendu. Regarde ses oreilles. Présente des excuses.
? [seul] Je devrais prendre un compagnon ?
On ne prend pas. On se fait choisir. Viens t\u2019asseoir. Ne regarde personne. C\u2019est comme un bal.
> Je m\u2019assieds. + | Voilà. Le renard t\u2019a vu. Il fait semblant que non. C\u2019est très bien parti.
> Et si personne ne vient ? | Alors c\u2019est moi. J\u2019ai l\u2019habitude d\u2019être choisi en dernier.
? Ils savent, quand je me bats ?
Ils se taisent. Tous. D\u2019un coup. C\u2019est comme ça que je sais que ton duel commence.
> Et quand ça finit ? + | Le premier qui chante a gagné. En général, il a raison sur toi.
> Tu paries avec eux ? | Des graines. Je suis ruiné en tournesol.
= Chez lui [chez]
? Un arbre dans le salon ?
L\u2019arbre était là. J\u2019ai construit autour. On ne demande pas à quelqu\u2019un de se pousser quand on arrive.
> Il perd ses feuilles ? + | En octobre. On balaie jusqu\u2019à Noël. Les mésanges adorent.
> Et la pluie, là-haut ? | Il y a un trou. Tout petit. C\u2019est la porte des martinets.
? Je peux m\u2019asseoir où ?
Pas là, c\u2019est à la mésange. Là, c\u2019est au jaune. Là\u2026 c\u2019est la Générale. Reste debout, c\u2019est plus sûr.
> Je reste debout. + | Regarde : la chouette t\u2019a cligné de l\u2019\u0153il. Un seul. C\u2019est énorme.
> Et toi, tu t\u2019assieds où ? | Sur l\u2019échelle. Troisième barreau. Bail à vie.
? Tu dors bien, dans ce hamac ?
Comme dans une aile. Ça balance, ça respire, on m\u2019a déjà recouvert de paille, une nuit. Quelqu\u2019un s\u2019inquiétait.
> Tu as une belle famille. + | \u2026 Deux cent onze. Deux cent douze, avec toi, si tu veux bien.
> Deux cent onze ?! | Je compte les araignées. Par politesse.
`
textes7.garde1=`
* [neuf] Halte. Nom ? Motif ? \u2026 C\u2019est bon. Je dois demander. J\u2019aime demander.
* [gagne] Victoire homologuée. Tu as frappé juste une fois sur deux. C\u2019est au-dessus de la moyenne.
* [perdu] Défaite. J\u2019ai compté : tu t\u2019es relevé une fois de plus que tu n\u2019es tombé. Ça compte double.
* [longtemps] Absence non justifiée. J\u2019ai rayé des bâtons. Ne recommence pas.
* [matin] Relève à six heures. Rosée : modérée. Pigeons : quatorze.
* [soir] Lanternes : vingt-deux allumées sur vingt-trois. Je sais laquelle. Elle le sait aussi.
* [nuit] Qui va là ? Ah. Tu brilles de loin, tu sais.
* [porte:or] L\u2019or se voit à trois cents pas. Trois cent douze, par temps clair.
* [cheval] Au pas, dans l\u2019enceinte. Il est beau. Au pas quand même.
* [v10] {victoires} victoires. Je tiens le compte à part, dans la couverture.
* [n2] Repos, {nom}. Avec toi, je pose le talon.
* [n3] Tu arrives toujours trois minutes après que j\u2019y pense.
~ garde2 Eudes m\u2019a dit du bien de toi. En dormant. C\u2019est là qu\u2019il est le plus fiable.
~ basile Basile a compté deux cent douze pensionnaires. Il compte les araignées. C\u2019est irrégulier.
~ odile Odile a recousu mon tabard. Vingt-deux points au pouce. J\u2019ai failli lui serrer la main.
= Le compte
? Tu comptes quoi ?
Les pavés. Mille deux cent six, de la marche au beffroi. Il y en a un qui bouge. Je le surveille.
> Tu comptes tout ? #compte + | Tout ce qui tient tranquille. Eudes, par exemple. Un.
> Ça sert à quoi ? #doute | À savoir s\u2019il en manque. On ne remarque jamais ce qui manque. Moi, si.
! Elle compte tout, à commencer par les pavés : 1 206.
? Toujours 1 206 ?
@doute Tu demandais à quoi ça sert. Ce matin : mille deux cent sept. Quelqu\u2019un a ajouté un pavé.
Mille deux cent sept. Un pavé de plus. Impossible. J\u2019ai recompté à genoux.
> C\u2019est une farce d\u2019Eudes. + | \u2026 Il a peint une brique. Il a fait les ombres. C\u2019est très bien fait. Je suis furieuse.
> Tu t\u2019es trompée. | Pardon ? Répète ça lentement, que je compte les mots.
? Et combien de pas jusqu\u2019ici ?
De chez moi : trois cent dix. Trois cent quatorze quand il pleut. Trois cents, si j\u2019ai rêvé.
> Et avec moi ? + | On n\u2019a pas mesuré. On peut. Un jour. Si tu marches droit.
> Trois cents, c\u2019était quand ? #reve | Mardi. J\u2019ai rêvé que tout tombait juste.
? Tu as compté les étoiles ?
Quatre mille cent douze. Ysée en trouve quatre mille cent quinze. On ne se parle plus, sauf pour en parler.
> Il y a peut-être des nuages. | Elle a dit ça aussi. Vous vous êtes concertés.
> Comptez-les ensemble. #ensemble + | Ensemble. À deux colonnes. \u2026 C\u2019est une bonne méthode. Je déteste ne pas y avoir pensé.
! Elle et Ysée ne sont pas d\u2019accord sur trois étoiles.
? Et ces trois étoiles ?
@ensemble On a compté à deux, sur le toit. Elle clignait des yeux, je tenais le registre. Les trois étoiles\u2026 c\u2019étaient des lucioles.
Ysée maintient. Je maintiens. On maintient très bien toutes les deux.
> Tu as une amie, on dirait. + | Une. J\u2019ai vérifié.
> Match nul ? | Je ne connais pas ce résultat.
= Eudes
? Ton collègue dort debout ?
Il « ferme les yeux pour mieux entendre ». Il ronfle pour brouiller l\u2019ennemi.
> Dénonce-le. | On ne dénonce pas un Eudes. On le redresse, toutes les heures, de deux centimètres.
> C\u2019est un bon garde ? #juste + | Le meilleur. Ne lui dis jamais. Il s\u2019arrêterait pour savourer.
! Elle trouve qu\u2019Eudes est le meilleur garde. Elle ne le lui dira pas.
? Vous partagez la maison ?
Une ligne de craie au milieu. Son côté, mon côté. La craie est réglementaire. Je la retrace le dimanche.
> Et s\u2019il dépasse ? + | Il dépasse. D\u2019une chaussette par semaine. Je la lui rends pliée.
> C\u2019est triste, une ligne. | C\u2019est rassurant. On sait exactement où l\u2019autre commence.
? La craie tient toujours ?
Il a dessiné une porte dessus. Une petite porte, avec une poignée. Il a écrit « toc toc ».
> Tu as répondu ? #reponse + | J\u2019ai écrit : « Entrez. » En majuscules. Je ne sais pas ce qui m\u2019a pris.
> Efface-la. | J\u2019ai pris le chiffon. J\u2019ai compté jusqu\u2019à dix. J\u2019ai reposé le chiffon.
? [n2] Et derrière la petite porte ?
@reponse Il a frappé. Pour de vrai, sur la craie. J\u2019ai dit « entrez ». On a dîné au milieu, un pied chacun de l\u2019autre côté.
Maintenant il s\u2019essuie les pieds avant de passer. Sur son côté. Le mien reste propre.
> Vous êtes une famille. + | De deux. Trois, le dimanche, s\u2019il invite une brioche.
> Et la ligne ? | Je la retrace. En pointillé.
= Le règlement
? Il y a un règlement ?
Quarante articles. Je les ai écrits. Article premier : on ne touche pas aux coupes. Article deux : on ne souffle pas dessus.
> Et l\u2019article quarante ? #quarante + | « En cas de doute, être gentil. » Je l\u2019ai ajouté tard. Il pleuvait.
> C\u2019est beaucoup. | Eudes en connaît un. Il croit que c\u2019est l\u2019article brioche.
? J\u2019ai enfreint un article ?
Trois. Courir sur la place, sauter la barrière, et sourire à un garde en service.
> C\u2019est interdit de sourire ? + | Non. Ce n\u2019est pas interdit. C\u2019est\u2026 noté.
> Je plaide coupable. | Peine : revenir demain. Même heure.
? Tu ajouterais quel article ?
@quarante J\u2019en ai rayé un. Le onze : « ne pas s\u2019attacher ». Il faisait double emploi avec rien.
Le quarante et un : « Raccompagner ceux qui se perdent. » Il a l\u2019air simple. Il ne l\u2019est pas.
> Je signe. + | Ici. Là. Et ici. En trois exemplaires. L\u2019un est pour moi.
> Tu te perds, toi ? #perdue | \u2026 Question irrecevable. Repose-la quand la nuit sera tombée.
? Le règlement a bougé ?
Eudes a proposé l\u2019article quarante-deux : « La sieste est un poste avancé. » Adopté à l\u2019unanimité moins moi.
> Tu as voté contre ? | J\u2019ai voté en dormant. C\u2019est une faille.
> C\u2019est un bon article. + | Il est mal écrit. Il est bon. Les deux arrivent.
= Les coupes du Tournoi
? Je peux voir les coupes ?
De loin. Sept mètres. Elles sont vingt-huit. Je les astique le lundi, dans l\u2019ordre des défaites.
> Des défaites ? + | Sous chaque coupe, il y a le nom de l\u2019autre. Personne ne lit dessous. Moi, je lis.
> La plus belle ? | La plus cabossée. Celle d\u2019Anselme. Il a bu dedans pendant trois ans.
! Sous chaque coupe, il y a le nom de celui qui a perdu. Elle les connaît tous.
? Tu lis encore les noms du dessous ?
Tous les lundis. À voix haute. Ça prend quatre minutes. Il faut bien que quelqu\u2019un les prononce.
> Lis-les avec moi. #noms + | \u2026 Lundi. Huit heures. Apporte un chiffon doux.
> Et si le mien y est ? | Alors je le dirai bien. Je m\u2019exercerai.
? [v5] Une coupe avec mon nom ?
@noms Il y a une place, sur l\u2019étagère du haut. Je l\u2019ai mesurée. Elle fait exactement ta taille de coupe.
Tu la gagneras dessus ou dessous. Dans les deux cas, elle brillera.
> Dessus, promis. + | Noté. Je ne vérifie pas les promesses. Je les compte.
> Dessous, ça me va. + | C\u2019est la réponse la plus courageuse qu\u2019on m\u2019ait faite. J\u2019en ai reçu neuf.
= Une petite fille qui comptait [n3 soir]
? Pourquoi compter, au fond ?
J\u2019avais six ans. La foire. J\u2019ai lâché une main. Il y avait mille personnes et pas la bonne.
> Tu as eu peur. + | J\u2019ai compté mes pas pour ne pas pleurer. Quatre cent huit. Au quatre cent huitième, il y avait ma mère.
> Et alors ? | Alors j\u2019ai continué. On ne sait jamais au combien le prochain sera.
! Petite, elle s\u2019est perdue à la foire. Compter ses pas l\u2019a ramenée.
? Tu comptes encore pour rentrer ?
Moins. Ces temps-ci, j\u2019arrive devant la porte, et je me rends compte que je n\u2019ai rien compté.
> C\u2019est grave ? | C\u2019est vertigineux. C\u2019est agréable. Je l\u2019ai déclaré nulle part.
> C\u2019est que tu es rentrée. + | \u2026 Trois cent dix pas. Et une phrase. Merci, {nom}.
= De l\u2019autre côté de la craie [chez]
? C\u2019est ton côté ?
Celui de gauche. Tout est à sa place. Même la poussière a un horaire.
> Impressionnant. + | Les bottes sont à deux doigts du mur. Pas trois. Trois, c\u2019est le désordre.
> Et si je décale une botte ? | Tu ne ferais pas ça. \u2026 Remets-la. Merci. Je respire.
? Ces bâtons au mur, c\u2019est quoi ?
Un par jour sans incident. Je ne compte pas les pavés, là. Je compte les jours où tout le monde est rentré.
> Il y en a beaucoup. + | Oui. C\u2019est pour ça que je ne dors pas beaucoup. J\u2019aime en ajouter un.
> Et les jours avec incident ? | Il n\u2019y a pas de bâton. Il y a un petit trou. Ils sont derrière le banc.
? Tu veux bien que je m\u2019assoie ?
Côté bleu : la chaise. Côté rouge : quelque part sous le linge, il y en a une aussi.
> Sur la ligne, alors. + | Ça ne s\u2019est jamais fait. \u2026 C\u2019est confortable ?
> Côté rouge. | Bonne chance. Emporte une corde.
`
textes7.garde2=`
* [neuf] Mmh ? Je dormais p\u2026 je veillais. Bonjour. On se connaît ? On va se connaître.
* [gagne] Tu as gagné ? J\u2019ai tout entendu. Les yeux fermés, on entend mieux qui se relève.
* [perdu] Perdu, hein. Assieds-toi. Perdre, c\u2019est comme dormir : on a le droit de recommencer.
* [longtemps] Tiens ! J\u2019ai gardé ta part. Puis je l\u2019ai mangée. Puis j\u2019en ai gardé une autre.
* [matin] Chut. Le matin n\u2019est pas encore sûr de lui.
* [jour] Rien à signaler. Une brioche est passée. Vite. J\u2019ai pas pu la suivre.
* [soir] C\u2019est l\u2019heure où ça sent la soupe dans toute la rue. Mon heure préférée.
* [nuit] Ah, c\u2019est toi. J\u2019ai reconnu ton pas : talon, talon, clic.
* [porte:noir] Tout en noir\u2026 J\u2019ai failli te saluer comme on salue le lit.
* [cheval] Il dort debout, lui aussi. On se comprend.
* [n2] {nom} ! Pose-toi. J\u2019ai chauffé la marche.
* [n3] Si je m\u2019endors, continue de parler. J\u2019aime bien le bruit que ça fait, toi.
~ garde1 Hermine t\u2019a compté dans les bons. Il n\u2019y a pas beaucoup de bâtons, dans cette colonne.
~ garde1.reponse Elle a écrit « ENTREZ ». Sur ma porte en craie. J\u2019ai relu le mot six fois. J\u2019ai bien dormi.
~ perrine Perrine m\u2019a dit que tu portais vite les brioches. Trop vite, si tu veux mon avis.
~ basile Basile m\u2019a mis un oiseau sur le casque. Il est resté deux heures. Moi aussi.
= La brioche
? Tu as faim ?
Je n\u2019ai pas faim. J\u2019ai un vide, en forme de brioche. C\u2019est différent. C\u2019est plus précis.
> Va chez Perrine. | J\u2019y suis allé. Elle m\u2019a dit : « Encore ? » C\u2019était de l\u2019amitié.
> On partage ? #partage + | On\u2026 partage. Tu es quelqu\u2019un de grave, toi. Je veux dire : d\u2019important.
! Il pense à la brioche environ une fois par minute.
? Et cette brioche ?
@partage La moitié que tu m\u2019as laissée, je l\u2019ai gardée. Pour l\u2019odeur. Elle est dans mon casque.
J\u2019ai mangé celle du héraut. Il l\u2019avait posée. Il criait. Les deux mains prises. La nature décide.
> Rembourse-le. + | J\u2019ai mis une brioche à la place. J\u2019ai mangé celle-là aussi. Je tourne en rond, mais c\u2019est moelleux.
> Bien joué. | Ne m\u2019encourage pas. J\u2019ai peu de garde-fous. J\u2019en suis un, d\u2019ailleurs.
? Tu ferais une bonne brioche, toi ?
J\u2019ai une recette. Quarante \u0153ufs, du beurre, du silence. Il faut trois siestes entre les levées.
> Montre-moi un jour. #atelier + | Le dimanche, quand Hermine compte la vaisselle. On fera du bruit pour couvrir.
> C\u2019est surtout la sieste, ta recette. | La pâte se repose. Le boulanger aussi. C\u2019est écrit nulle part, mais c\u2019est vrai.
? [n2] Alors, la recette ?
@atelier Je l\u2019ai faite. Sans toi, pour m\u2019entraîner. Elle a débordé du four. Hermine l\u2019a mesurée : un mètre deux.
Perrine a goûté. Elle n\u2019a rien dit. Elle a mis son tablier autour de mes épaules. J\u2019ai mal dormi de joie.
> Ouvre une échoppe ! + | Et qui garderait la porte ? \u2026 Une échoppe avec une porte. Il faut que j\u2019y pense. Couché.
> Un mètre deux ! | On en mange encore. On dort dessus, aussi.
! Il rêve d\u2019ouvrir une échoppe de brioches. Avec une porte à garder.
= Hermine
? Hermine est sévère avec toi ?
Hermine ? C\u2019est la seule qui me redresse sans me réveiller. Tu sais comme c\u2019est rare ?
> Tu le fais exprès ? #expres + | De pencher ? \u2026 Un peu. Vers la gauche. Elle est à gauche.
> Elle compte tes siestes. | Je sais. Je fais des chiffres ronds, pour lui faire plaisir.
! Il penche exprès, pour qu\u2019Hermine le redresse.
? Tu lui joues encore des tours ?
J\u2019ai peint un pavé de plus. Elle a compté mille deux cent sept. Elle a eu un petit sourire de fureur. J\u2019ai cru voir le printemps.
> Tu devrais l\u2019inviter à danser. | À compter, plutôt. Trois temps. Elle ne pourra pas refuser.
> Tu l\u2019aimes bien. + | Comme on aime un mur quand il y a du vent. Exactement comme ça.
? La porte à la craie, c\u2019est toi ?
C\u2019est moi. Une ligne, c\u2019est long. J\u2019ai pensé qu\u2019une porte, ça l\u2019aérerait.
> Elle va la garder. #garde + | Tu crois ? J\u2019ai pas mis de serrure. Exprès.
> Et si elle l\u2019efface ? | J\u2019en ai dessiné une autre. Plus petite. Au plafond.
? [n3] Tu lui diras, un jour ?
Lui dire quoi ? Que je ne dors jamais avant d\u2019avoir entendu sa botte gauche toucher le sol ? Elle sait. Elle fait exprès de la poser fort.
> C\u2019est beau, chez vous. + | C\u2019est coupé en deux, et c\u2019est entier. Je ne sais pas expliquer mieux. J\u2019ai sommeil.
> La gauche seulement ? | La droite, elle la pose doucement. Au cas où je dormirais.
= La ronde [soir]
? Tu veilles, cette nuit ?
Toute la nuit. Les gens croient que je dors le jour par paresse. Chut. Laisse-leur ça.
> Tu dors le jour parce que\u2026 #secret + | Parce que la nuit, je marche. Quelqu\u2019un doit bien vérifier que tout le monde dort.
> Tu as peur du noir ? | Le noir a peur de moi. Il me trouve trop calme.
! Il dort le jour parce qu\u2019il veille la nuit, et ne s\u2019en vante pas.
? Tu passes par où ?
Le fournil : Aubry ronfle en sol. La potière : trois chouettes, un tour qui grince. Le port. Et la fenêtre de Clarisse, au cas où la petite tousse.
> Tu connais chaque bruit ? + | Chaque. S\u2019il en manque un, je m\u2019arrête. S\u2019il y en a un de trop, je cours. Oui. Je cours.
> Tu cours, toi ? | Une fois. Il y avait de la fumée chez Jehanne. J\u2019ai couru. C\u2019était affreux. Ils vont bien.
? Rien d\u2019anormal, cette nuit ?
@secret Une lanterne éteinte. Je l\u2019ai rallumée. Hermine dira « vingt-trois sur vingt-trois » demain, et elle sera contente sans savoir pourquoi.
Un hérisson. Je l\u2019ai raccompagné. Il marchait mal. On a mis une heure.
> Tu es un héros, Eudes. + | Non. Je suis réveillé. C\u2019est moins joli, mais ça sert plus souvent.
> Je viens avec toi. #ronde + | Alors on marche sans parler. C\u2019est la règle. \u2026 La lune est bien, hein ?
? On fait la ronde ensemble ?
@ronde Tu marches bien. Tu ne remplis pas le silence. Tiens, prends la lanterne, elle réchauffe la main.
Écoute. Là. Tu n\u2019entends rien ? C\u2019est ça que je garde. Ce rien-là.
> Il est précieux. + | Mille deux cent six pavés, et rien qui dépasse. Bonne nuit, la ville.
> J\u2019entends un ronflement. | C\u2019est Thibaud. Il est à deux rues. Il a du coffre.
= Le courage
? Cette médaille, c\u2019est pour quoi ?
Pour rien. J\u2019étais assis. Un taureau a voulu passer. J\u2019étais trop fatigué pour me lever. Il a renoncé.
> C\u2019est du courage. #courage + | C\u2019est de la flemme. De près, ça se ressemble beaucoup.
> Tu as eu de la chance. | Le taureau aussi. J\u2019allais m\u2019appuyer dessus.
! Il a arrêté un taureau en restant assis.
? Tu as déjà eu peur ?
Tous les soirs, un peu. Quand j\u2019ouvre le volet pour partir. Je me dis : et si c\u2019est cette nuit-là ?
> Et tu y vas. #yva + | Ben oui. Si j\u2019attends de ne plus avoir peur, il fera jour.
> Reste au lit. | C\u2019est ce que dit le lit. Il a de bons arguments. On en parle tous les soirs.
? Le courage, ça s\u2019apprend ?
@yva Tu m\u2019as dit « et tu y vas ». J\u2019y repense, en y allant. C\u2019est plus court, le trajet, avec une phrase.
Milo m\u2019a demandé ça. J\u2019ai dit : c\u2019est comme se lever le matin, mais en pire. Il a compris.
> Bien répondu. + | Il m\u2019a offert une bille. Je la garde dans le gantelet. C\u2019est elle, ma vraie médaille.
> Il va t\u2019imiter. | Il s\u2019est assis devant une chèvre. Elle a renoncé.
? [v3] Toi, tu te battrais ?
En arène ? Avec des gens qui regardent ? J\u2019ai ma fierté. Je me battrais mal, très lentement, et on me lancerait des coussins. \u2026 Des coussins ?
> Je t\u2019inscris. | Non. Attends. Des coussins de quelle taille ?
> Tu te bats déjà, la nuit. + | \u2026 Personne ne me l\u2019avait dit comme ça. Je vais m\u2019asseoir. Debout.
= Les rêves
? Tu rêves de quoi ?
D\u2019un lit. Je suis couché dedans, et je rêve que je dors. C\u2019est très reposant, deux étages.
> Et au réveil ? + | Je suis debout, avec une hallebarde. Il y a toujours une petite déception.
> C\u2019est un peu vide. | Il y a une couverture. Tu ne l\u2019as pas vue ? Regarde mieux.
? Un rêve, cette nuit ?
J\u2019ai rêvé que tout le monde gardait la ville, et que moi, on me gardait. Il y avait toi. Tu tenais mal la hallebarde.
> Je m\u2019entraînerai. #hallebarde + | Le poids à gauche, la tête à droite. Le reste, c\u2019est de l\u2019attente.
> C\u2019est toi qui rêves mal. | C\u2019est possible. Je suis autodidacte.
? Tu crois aux présages ?
@hallebarde J\u2019ai rêvé que tu la tenais bien, cette fois. Je l\u2019ai dit à Hermine. Elle l\u2019a noté.
Quand la brioche tombe côté beurre, il y aura une surprise. Quand elle tombe côté croûte, je la mange pareil.
> Et si elle ne tombe pas ? + | Alors c\u2019est une bonne journée. On en a eu trois, ce mois-ci.
> Ça ne prédit rien. | Ça prédit que je vais manger. C\u2019est arrivé à chaque fois.
= Côté rouge [chez]
? C\u2019est\u2026 ton côté ?
Celui où il y a de la vie. Attention à la chaussette. Pas celle-là. Celle-là, oui. Elle a un nom.
> Comment elle s\u2019appelle ? + | Gauche. L\u2019autre s\u2019appelle Gauche aussi. Il n\u2019y a jamais eu de droite.
> Tu ranges, parfois ? | Le jour des inspections. J\u2019empile. Hermine appelle ça « le rempart ».
? Une fougère dans ton casque ?
Elle a poussé pendant un congé. J\u2019ai pris l\u2019autre casque. On ne réveille pas quelqu\u2019un qui pousse.
> Tu lui parles ? + | Je lui raconte la ronde. Elle fait des feuilles aux bons moments.
> Et ton casque ? | Il protège toujours une tête. Regarde : elle est très bien, là-dessous.
? [nuit] Tu ne sors pas, ce soir ?
Dans une minute. J\u2019attends que sa respiration soit régulière. Hermine fait semblant de dormir pour que je parte tranquille.
> Bonne ronde, Eudes. + | Bonne nuit, {nom}. S\u2019il y a un bruit, c\u2019est moi. S\u2019il n\u2019y en a pas, c\u2019est moi aussi.
> Mets un foulard. | J\u2019ai une couverture entière en bandoulière. Tu me prends pour un débutant ?
`
//@@ bavards.js
'use strict'
Object.assign(conges7,{
 garin:['Hm.','Le fer refroidit.','Assez. J\u2019ai parlé pour la semaine.'],
 isaure:['Va. Et rentre la tête sur les épaules.','Chut. Le petit bassinet s\u2019endort.','Que ton heaume te garde. Et toi, garde-le.'],
 perrine:['Oh, la fournée ! Je file, je file !','Je t\u2019ai rien dit, hein. Enfin, si. Mais non.','Ça brûle ! Pas toi. Le four.'],
 colas:['Mes poireaux s\u2019ennuient.','Allez, file, et mange du vert.','Je te laisse, la courge me fait la tête.'],
 goulven:['Ça mord. Peut-être.','Hmpf. La mer attend.','Silence, maintenant. Les poissons écoutent.'],
 rozenn:['Le poisson, lui, n\u2019attend pas !','File, tu me fais de l\u2019ombre sur les maquereaux.','Allez ! Et marche droit, ça glisse.']})
Object.assign(cadeaux7,{
 garin:['Un clou forgé','Hm. C\u2019est le premier de la journée. Le premier est toujours le meilleur. Tiens.'],
 isaure:['Une petite couverture de heaume','Elle est brodée à ton nom. Pour les nuits où tu poses la tête sans la poser vraiment.'],
 perrine:['Un tampon à brioche','C\u2019était celui de mon tout premier étal. Il fait un soleil un peu tordu. Comme nous !'],
 colas:['Une graine sans étiquette','Je ne sais plus ce que c\u2019est. C\u2019est la plus belle. Plante-la où tu veux qu\u2019il se passe quelque chose.'],
 goulven:['Un bouchon rouge','Il a flotté trente ans. Il n\u2019a jamais coulé. Ça se transmet, ces choses-là.'],
 rozenn:['Une écaille porte-bonheur','Celle du plus gros. Garde-la dans ta botte. Ça ne sent presque pas.']})
textes7.garin=`
* [neuf] Hm. \u2026 Tu tiens ton épée comme une cuillère. C\u2019est réparable.
* [gagne] Hm. Gagné. J\u2019ai entendu le bruit d\u2019ici. Bon bruit.
* [perdu] Perdu. Montre la lame. \u2026 La lame n\u2019a rien. Donc c\u2019est toi. Ça se redresse aussi.
* [serie] Trois de suite. Je vais finir par sourire. Recule, c\u2019est impressionnant.
* [longtemps] Tiens. J\u2019ai refait la poignée deux fois. Pas pour toi. Pour la poignée.
* [soir] Le feu baisse. C\u2019est l\u2019heure où je parle. Trois mots. Choisis bien.
* [cheval] Quatre fers. Celui de derrière chante faux. Je l\u2019entends d\u2019ici.
* [compagnon] {compagnon} a soufflé sur ma forge. Utile.
* [rendu] Service rendu. Hm. C\u2019est noté. Là. *Il se tapote le front.*
* [n2] {nom}. Assieds-toi. Pas là. C\u2019est rouge.
* [n3] Hm. *Il pousse vers toi un tabouret qu\u2019il a manifestement fabriqué exprès.*
~ jehanne Ma s\u0153ur dit que je t\u2019ai adressé la parole. J\u2019ai nié.
~ milo Milo s\u2019est nommé chevalier. J\u2019ai signé. Il avait un document.
~ odile Odile m\u2019a commandé des aiguilles. Des aiguilles ! J\u2019ai cassé trois marteaux de honte.
= Sous la garde
? Il y a quelque chose de gravé, là ?
Non. \u2026 Une rayure.
> Une rayure qui rime ? #malin + | Hm. Tu n\u2019as rien vu. Tu as très bien vu. Mais tu n\u2019as rien vu.
> Tu devrais polir. #lisse | Hm. *Il a l\u2019air sincèrement blessé par le mot « polir ».*
! Il grave des poèmes minuscules sous les gardes des épées.
? Et ta rayure ?
@malin « Fer du matin, main de demain. » C\u2019est tout. C\u2019est court. Le fer est petit.
J\u2019en fais une par lame. Personne ne démonte la garde. C\u2019est bien, comme ça.
> Pourquoi les cacher ? + | Parce que celui qui se bat a autre chose à lire.
> Tu les montres à Florimond ? | Hm. Non. Il mettrait une plume dessus.
? Tu en as une nouvelle ?
« J\u2019ai chauffé la nuit pour la plier au jour. Elle a gardé la forme de tes mains. » \u2026 C\u2019était pour une pelle.
> Une belle pelle. #pelle + | La plus belle pelle. Colas ne le sait pas. Il plante des poireaux avec un poème.
> Tu vaux mieux qu\u2019une pelle. | Personne ne vaut mieux qu\u2019une pelle. Essaie de creuser avec un sonnet.
! La pelle de Colas porte un poème. Colas l\u2019ignore.
? Et la mienne, d\u2019épée ?
Hm. Démonte la garde. Pas ici. Pas devant moi.
> Je regarderai ce soir. #regarde + | \u2026 Il fera sombre. Prends une bougie. Une bonne.
> Tu me la récites ? | Non. Le fer parle mieux. Moi, je tape.
? [n3] J\u2019ai lu ma garde.
Ah.
> C\u2019était très beau. + | Hm. *Il tape sur une enclume où il n\u2019y a rien.*
> Il manque un accent. | \u2026 Tu as raison. Je refais l\u2019épée.
= Deux feux
? Tu vis avec ta s\u0153ur ?
Elle a son four. J\u2019ai ma forge. Au milieu, il y a la soupe. Et un petit avec une casserole sur la tête.
> Vous vous disputez ? #dispute | Elle dit que mon feu est trop fort. Je dis que le sien est trop lent. On a raison tous les deux.
> Ça doit être doux. #doux + | C\u2019est chaud. Doux, je ne sais pas. Chaud, c\u2019est sûr.
! Garin et Jehanne sont frère et s\u0153ur : le fer et l\u2019argile.
? Et Milo ?
Il veut devenir chevalier. Je lui ai fait une épée en bois. C\u2019est ma plus belle lame.
> Pourquoi en bois ? + | Parce que j\u2019ai le temps. Le fer viendra. Rien ne presse. Rien.
> Il me défiera un jour ? #defi | Il te défie déjà. Tous les matins. Il gagne beaucoup, paraît-il.
? Jehanne casse encore ses pots ?
@doux Hier, trois. J\u2019avais dit « pas mal ». Je ne dirai plus jamais « pas mal ».
Une fois, j\u2019ai dit « pas mal ». Le bol est mort sur le coup.
> Dis « beau ». + | J\u2019ai essayé dans la réserve. Le mot est sorti. Il a fait de la fumée.
> Ne dis rien. | C\u2019est ma spécialité. Elle l\u2019a mal pris aussi.
? Tu as dit « beau » à Jehanne ?
Hm. Oui.
> Et alors ? + | Elle a posé le vase. Elle ne l\u2019a pas cassé. On l\u2019a mis au milieu de la table. On mange autour. C\u2019est très gênant. On ne le bougera pas.
> Il était vraiment beau ? | Il penchait. Elle aussi, quand elle rit. Alors oui.
= Le bruit juste
? Comment tu sais qu\u2019une lame est bonne ?
Elle sonne. Une mauvaise lame dit « clac ». Une bonne pose une question.
> Quelle question ? #question + | « Tu es sûr ? » C\u2019est la bonne question, avant de frapper.
> Et la mienne ? | La tienne demande : « On y va ? » Elle est jeune.
? Refais-moi le bruit.
*Il tape une fois. Toute la place se tait. Un pigeon s\u2019excuse.*
> Encore. + | Non. Une fois. Sinon c\u2019est de la musique.
> J\u2019ai entendu « on y va ». #oreille + | Hm. Tu as l\u2019oreille. C\u2019est rare. Les autres entendent « aïe ».
! Il reconnaît chaque lame de la ville au bruit.
? Tu entends mes duels, d\u2019ici ?
Tous. Je sais quand tu pares. Je sais quand tu te vantes : tu tapes trop haut.
> Je tape trop haut ? + | Un doigt. Descends d\u2019un doigt. Voilà. C\u2019était gratuit.
> Tu pourrais venir voir. | Je vois mieux d\u2019ici. Il y a moins de monde dans mes oreilles.
? [gagne] Tu as entendu la fin ?
Le dernier coup était propre. Je n\u2019ai pas dit « pas mal ». J\u2019ai dit « propre ».
> Merci, Garin. + | Hm. *Il se retourne très vite. Le feu était peut-être trop vif.*
> C\u2019est un compliment ? | C\u2019est le plus gros. Il n\u2019y a rien au-dessus. Range-le.
= Le marteau du père
? Il est vieux, ce marteau.
Il était à mon père. Puis à mon silence. Maintenant il est à moi.
> Ton père parlait peu ? #pere + | Il a dit onze phrases. Je les ai toutes. La plus longue, c\u2019était : « Attention, c\u2019est chaud. »
> Tu devrais le changer. | Hm. *Tu viens de perdre deux points d\u2019amitié. Il t\u2019en rend un, par politesse.*
? C\u2019était quoi, les onze phrases ?
La première : « Tape. » La dernière : « C\u2019est bien. » Entre les deux, neuf fois : « Encore. »
> Il était fier de toi. + | Hm. La dernière, il l\u2019a dite à l\u2019enclume. Mais il me regardait.
> C\u2019est un peu sec. | C\u2019était du fer. Ça ne pleure pas, le fer. Ça rouille un peu, le soir.
! Son père n\u2019a dit que onze phrases. La dernière était : « C\u2019est bien. »
? À qui iras-tu le donner, toi ?
Milo le soulève à deux mains. L\u2019an prochain, à une. Je mesure.
> Tu lui diras quoi ? #dire + | \u2026 « Tape. » Il faut bien commencer.
> Il préfère les casseroles. | Une casserole, c\u2019est du métal. On est sur la bonne voie.
= L\u2019eau et le fer
? Tu te brûles souvent ?
Tous les jours. Bertrande passe à dix heures. Elle verse. Je ne dis rien. Elle ne dit rien. C\u2019est notre meilleure conversation.
> Tu l\u2019aimes bien. #bertrande + | *Le marteau rate l\u2019enclume. C\u2019est la première fois depuis neuf ans.*
> Mets des gants. | J\u2019en ai un. L\u2019autre main, c\u2019est pour savoir.
? Bertrande est passée ?
@bertrande À dix heures. Elle a dit : « Il fait chaud. » J\u2019ai répondu : « Oui. » On progresse.
À dix heures. Seize seaux. Elle en porte deux à la fois. Le monde devrait être plus reconnaissant.
> Invite-la à dîner. + | Sur l\u2019enclume ? \u2026 Il faudrait une nappe. Odile vend des nappes.
> Porte ses seaux. | J\u2019ai proposé. Elle a porté les seaux, et moi avec.
? Et ce dîner ?
J\u2019ai acheté la nappe. J\u2019ai forgé deux fourchettes. Elles se ressemblent. Je ne sais pas quoi en penser.
> C\u2019est très bon signe. + | Hm. Milo aussi l\u2019a dit. Il a demandé s\u2019il pouvait garder la casserole pour la cérémonie.
> Fais-en une troisième. | Pour Milo. C\u2019est vrai. Il mange avec son épée.
! Il a forgé deux fourchettes qui se ressemblent.
= La table-enclume [chez]
? Vous mangez là-dessus ?
Elle ne boite pas. Jehanne a voulu une vraie table. La vraie table a brûlé. L\u2019enclume, non.
> Et le bruit ? + | Quand on pose un verre, ça sonne l\u2019heure. Milo se lève tout le temps.
> C\u2019est froid. | En hiver, je la chauffe. Doucement. Une fois, la soupe a bouilli toute seule.
? C\u2019est ton écriture, dessous ?
Hm. Tu regardes sous les tables, toi. Bien. Les gens importants regardent sous les tables.
> « Reste. » C\u2019est pour qui ? #reste + | Pour celui qui veut se lever trop tôt. Les bonnes choses refroidissent moins vite qu\u2019on croit.
> Jehanne le sait ? | Elle a mis un vernis dessus. Pour que ça tienne. Elle ne m\u2019a rien dit. J\u2019ai vu le pinceau.
`
textes7.isaure=`
* [neuf] Bonsoir, tête nue. N\u2019aie pas peur, je regarde toujours les fronts d\u2019abord.
* [gagne] Ton heaume rit, aujourd\u2019hui. Écoute. Non ? Moi, si.
* [perdu] Il a pris le coup pour toi. Dis-lui merci. Tout haut. Il entend mal d\u2019une oreille.
* [serie] Trois victoires ! Il va falloir agrandir : la tête enfle d\u2019abord, le métal suit.
* [longtemps] Te voilà. J\u2019avais laissé ta niche ouverte.
* [soir] Parle doucement. J\u2019en ai déjà couché six.
* [nuit] Entre. Eux dorment. Moi, je fais semblant, comme toutes les sentinelles.
* [cheval] Il faudra aussi un chapeau pour lui. Je plaisante. \u2026 J\u2019ai pris ses mesures.
* [compagnon] {compagnon} a dormi dans le bassinet. Je n\u2019ai pas eu le c\u0153ur de le réveiller.
* [n2] {nom}, tu tombes bien : j\u2019hésite entre un silence et une tisane.
* [n3] Assieds-toi sur la chaise du milieu. C\u2019est celle des histoires. Personne n\u2019y a droit.
~ odile Odile a brodé ton prénom sur une petite couverture. Il manque encore le heaume.
~ garin.regarde Garin dit que tu lis sous les gardes. Moi, j\u2019écris dans les fentes.
~ aubin Aubin a répété sous ma fenêtre. Le grand heaume a tremblé d\u2019admiration.
= Le coucher des heaumes
? Tu les bordes ?
Chaque soir. Un heaume reçoit tous les coups qu\u2019on ne voit pas. Il a bien droit à une couverture.
> C\u2019est tendre. #tendre + | C\u2019est technique. L\u2019humidité, tout ça. \u2026 Et c\u2019est tendre.
> Ce sont des casques. #metal | Et toi, tu es de l\u2019eau dans une peau. Personne ne te le reproche.
! Chaque soir, elle borde ses vingt heaumes.
? Ils ont tous un nom ?
@tendre Lui, c\u2019est Bernard. Il a peur de l\u2019orage. Elle, Clémence, elle ronfle quand le vent passe par la visière.
Bien sûr. Mais je ne te les dirai que si tu promets de ne pas te moquer de Bernard.
> Bonjour, Bernard. #bernard + | \u2026 Il est très touché. Regarde comme il brille.
> Et le mien ? | Le tien n\u2019a pas de nom : il attend de voir ce que tu feras de lui.
? Comment va Bernard ?
@bernard Il t\u2019a réclamé. Enfin, il a grincé dans la direction de la porte.
Il a eu un orage mardi. Je l\u2019ai mis à côté de Clémence. On n\u2019a plus rien entendu.
> Ils s\u2019aiment ? + | Ils se couvrent mutuellement. Je ne sais pas ce qu\u2019il te faut de plus.
> Ils rouillent ? | Pas chez moi. Chez moi, on vieillit poli.
? J\u2019ai trouvé un nom pour le mien.
Dis-le tout bas. Un nom, ça se verse goutte à goutte.
> Courage. #courage + | C\u2019est un nom lourd. Il le portera bien. Il a les épaules.
> Casserole. #casserole + | \u2026 Milo sera jaloux. Et Bernard, soulagé.
> Je garde le secret. | Alors c\u2019est un très bon nom.
= Le heaume fêlé
? Et celui-là, tout seul ?
Celui-là ne se vend pas. Celui-là ne se répare pas. Celui-là a fini son travail.
> Il a sauvé quelqu\u2019un ? #sauve + | Oui. Une seule fois. Une fois suffit.
> Il prend la poussière. | Je le lave le premier. Toujours.
! Un vieux heaume fêlé a sauvé quelqu\u2019un. Elle ne dit pas qui.
? Qui le portait ?
@sauve Une enfant de dix-sept ans qui se croyait immortelle. Elle courait plus vite que les autres. Elle regardait moins bien.
Quelqu\u2019un qui a eu beaucoup de chance, et une bonne heaumière.
> C\u2019était toi. #elle + | \u2026 Je polis des fentes toute la journée, {nom}. J\u2019aurais dû me douter que tu regarderais au travers.
> Et la heaumière ? | Elle m\u2019a appris le métier le lendemain. Elle disait : « Puisque tu y tiens tant, à cette tête. »
? Tu ne te bats plus ?
@elle J\u2019ai la cicatrice sous la cornette. Elle me prédit la pluie. Le reste du temps, elle me rappelle d\u2019être là.
Je me bats contre la rouille. C\u2019est un adversaire patient. J\u2019aime bien les adversaires patients.
> Ça te manque ? + | Le bruit, non. Le moment juste avant le bruit, oui. Quand on n\u2019entend plus que son souffle.
> Tu ferais peur, encore. | Demande au chaudronnier. Non, ne lui demande pas.
! C\u2019est elle, l\u2019enfant sauvée par le heaume fêlé.
? [n3] Tu me montres la fêlure ?
Mets ton doigt là. Doucement. Tu sens ? C\u2019est la largeur d\u2019une vie. La mienne passe tout juste.
> Merci de me l\u2019avoir montrée. + | Je te l\u2019ai montrée pour une seule raison : attache ta mentonnière.
> J\u2019attacherai ma mentonnière. + | Voilà. Tu es la première personne à comprendre du premier coup.
= Regarder par la fente
? On voit mal, là-dedans.
On voit peu. Ce n\u2019est pas pareil. Quand on voit peu, on choisit.
> Que faut-il regarder ? #regard + | Les épaules. Les yeux mentent. Les épaules n\u2019ont pas appris.
> Moi, je vois tout. | C\u2019est ce que disait l\u2019enfant de dix-sept ans.
? J\u2019ai regardé les épaules.
@regard Et alors ? Elles se baissent avant le coup, n\u2019est-ce pas ? Comme quelqu\u2019un qui va dire une vérité.
Tu ne l\u2019as pas fait. Ce n\u2019est pas grave. Tu as l\u2019air de quelqu\u2019un qui le fera.
> Ça marche ! + | Évidemment. J\u2019ai passé vingt ans derrière une fente. On y apprend la politesse et l\u2019anatomie.
> C\u2019est difficile. | Oui. Sinon, tout le monde s\u2019en sortirait, et je vendrais des chapeaux.
? Une autre leçon ?
Respire par le nez. Dans un heaume, la peur fait de la buée.
> Et si j\u2019ai peur quand même ? #peur + | Alors laisse la buée. On est deux à se cacher derrière. Toi et elle.
> Je n\u2019ai jamais peur. | Quel ennui. Et quel mensonge bien poli.
? La buée ne part pas.
@peur Bien. Ça veut dire que tu respires encore. C\u2019était tout le sujet.
Fais un trou plus grand. Ou une peur plus petite. Le trou, c\u2019est quatre pièces.
> Va pour le courage. + | C\u2019est moins cher. Et ça s\u2019use moins vite.
> Va pour le trou. | Homme ou femme de bon sens. Apporte-le demain.
= Les v\u0153ux
? Tu as fait des v\u0153ux ?
Trois. Le silence, je l\u2019ai rompu en vendant. La pauvreté, elle s\u2019en charge. La patience, je la tiens encore.
> Et la cornette ? #cornette + | Elle me donne de l\u2019élan. Par grand vent, je prends le virage de la fontaine sans bouger les pieds.
> Tu t\u2019ennuies ? | Avec vingt enfants de fer ? Jamais.
! Elle a rompu le v\u0153u de silence le jour de sa première vente.
? La cornette, par grand vent ?
@cornette La semaine dernière, j\u2019ai décollé d\u2019un pouce. Eudes a vu. Il a cru qu\u2019il rêvait. Je n\u2019ai pas démenti.
Je la plie. Une s\u0153ur qui s\u2019envole, ça fait des histoires.
> Je veux voir ça ! + | Reviens un jour de tempête. Apporte une corde. Et de la discrétion.
> C\u2019est dangereux. | C\u2019est surtout vexant : on arrive toujours avant ses pieds.
? Tu pries pour moi ?
Avant chaque duel. Une petite prière, très courte : « Qu\u2019il tienne. » Je parle du rivet.
> Et pour moi ? + | Pour toi aussi. Mais pour toi, je dis : « Qu\u2019elle rentre, cette tête. » Têtue ou pas.
> Prie pour l\u2019autre. | Je le fais aussi. J\u2019ai deux genoux.
= La lettre sans adresse [chez]
? À qui est cette lettre ?
À qui viendra la chercher. Elle a dix ans. Elle attend bien, pour son âge.
> Je peux la lire ? #lettre + | La première ligne. « Regarde par la fente avant de regarder par l\u2019épée. » Le reste, c\u2019est pour quand tu auras vieilli d\u2019un duel.
> Tu devrais l\u2019envoyer. | Où ? À l\u2019adresse de quelqu\u2019un de prudent ? Je n\u2019en connais pas.
? [gagne] J\u2019ai vieilli d\u2019un duel.
@lettre Alors, deuxième ligne : « Si tu gagnes, ôte ton heaume tout de suite. L\u2019autre doit voir que tu n\u2019étais qu\u2019une personne. »
Deuxième ligne, alors : « Une victoire pèse le poids d\u2019un heaume. Pose-la avant de dormir. »
> C\u2019est beau. + | C\u2019est surtout ce qu\u2019on aurait dû me dire. On écrit toujours à soi, avec une autre adresse.
> Et la fin ? | La fin dit : « Reviens boire une tisane. » Tu vois, tu fais déjà les choses dans le désordre.
? La tisane, c\u2019est maintenant ?
C\u2019est de la verveine et un peu de limaille. Je plaisante. \u2026 Je crois.
> À Bernard ! #bernard2 + | À Bernard. Et à toi. Et à l\u2019enfant de dix-sept ans. Elle aurait bien ri.
> Je passe mon tour. | Sage décision. Tu vieillis vite.
`
textes7.perrine=`
* [neuf] Oh ! Une tête nouvelle ! Tu fais\u2026 attends\u2026 une demi-brioche de haut en plus que ma s\u0153ur. C\u2019est grand !
* [gagne] TU AS GAGNÉ ! J\u2019ai crié si fort que le levain est monté tout seul !
* [perdu] Oh, pauvre petit chou. Pas de honte. Même la pâte, on lui tape dessus, et regarde comme elle finit.
* [serie] Trois de suite ! Je fais une brioche à trois têtes ! Non ? Trop ? Je la fais quand même !
* [longtemps] Mais où étais-tu ? J\u2019ai compté : deux cent douze brioches ! C\u2019est long, deux cent douze brioches !
* [matin] Tu arrives pile pour les chaudes. Fais semblant d\u2019hésiter, j\u2019adore ça.
* [soir] Il me reste trois croûtons et un secret. Tu veux quoi en premier ?
* [cheval] Il a léché la vitrine. Il a bon goût. La vitrine aussi, maintenant.
* [compagnon] {compagnon} a mangé une miette. J\u2019ai pleuré de joie. Je pleure pour rien, ne t\u2019inquiète pas.
* [rendu] Avec le service que tu m\u2019as rendu, je te dois au moins une demi-fournée de gratitude !
* [n2] {nom} ! Ma tête préférée ! Je dis ça à tout le monde, mais toi, je le pense à treize sur douze !
* [n3] Viens derrière le comptoir. Toi, tu as le droit de voir la vraie recette. Enfin, un tiers.
~ nine Nine m\u2019a dit de ne pas te dire ce qu\u2019elle m\u2019a dit de toi. C\u2019était gentil ! Zut.
~ garde2 Eudes a encore acheté une brioche « pour un ami ». L\u2019ami, c\u2019était l\u2019autre main.
~ basile Basile nourrit ses oiseaux avec mes croûtons. Ils ne chantent plus. Ils font la sieste.
= Un secret par jour
? Tu sais garder un secret ?
Oui ! Jusqu\u2019à midi. Après, j\u2019ai faim, et ça sort.
> Raconte ! #bavard + | Colas parle à une courge. Elle s\u2019appelle Marguerite. OH NON. C\u2019était un secret de demain !
> Garde-le, alors. #discret | Tu\u2026 tu veux que je le GARDE ? Dedans ? Tout l\u2019après-midi ? Quel courage tu me demandes.
! Perrine garde un secret jusqu\u2019à midi. Pas au-delà.
? Et mon secret à moi ?
@discret J\u2019ai tenu ! Jusqu\u2019à onze heures cinquante-huit. C\u2019est un record. Aubry m\u2019a serré la main.
Quel secret ? Tu en as un ? Dis-le. Non, ne le dis pas. Si, dis-le. Oh, je transpire.
> J\u2019ai peur des oies. #oies + | \u2026 Des OIES ? Je ne dirai rien. Rien. *Elle court vers la fontaine.*
> Je n\u2019en ai pas. | Tout le monde en a un. Le tien est sous le col. Il gratte.
? Tu as parlé des oies ?
@oies À une seule personne ! À Nine. \u2026 Donc à toute la ville. Mais avec beaucoup de tendresse !
Non ! Quelles oies ? Il y a des oies ? On ne me dit rien, à moi !
> Je te pardonne. + | Oh, merci ! Tiens, une brioche. Et tiens, une oie. En sucre. J\u2019essaie de t\u2019habituer.
> On ne se parle plus. | D\u2019accord. \u2026 Une minute, c\u2019est long. On se reparle ?
! Elle a tout raconté pour les oies. Avec tendresse.
= Aubry, à trois heures du matin
? Ton mari dort, là ?
Debout. Dans la farine. Si tu passes derrière, ne crie pas : il croit que c\u2019est l\u2019aube.
> Il se lève à quelle heure ? #aube + | Trois heures. Il dit bonjour au four. Moi, il me dit bonjour vers midi, quand il me reconnaît.
> Réveille-le. | La dernière fois, il a pétri mon bras. Il était très bien, mon bras. Aéré.
? Comment vous vous êtes connus ?
Il livrait du pain. J\u2019ai ouvert la porte. Il a dit : « Vous sentez la fleur d\u2019oranger. » C\u2019était moi, la brioche. Je veux dire : j\u2019en avais une dans la poche.
> C\u2019est adorable. + | Il m\u2019a demandé ma main. J\u2019avais encore la brioche dedans. Il a eu les deux.
> Tu avais une brioche en poche ? | J\u2019en ai toujours une. En cas de coup de foudre.
? Vous vous voyez quand ?
Entre deux heures quarante et trois heures. Lui se lève, moi je me couche. On se croise dans l\u2019escalier. C\u2019est notre moment.
> Vingt minutes ? #vingt + | On danse. En chaussettes. Si tu le répètes, je\u2026 je le répéterai aussi, de toute façon.
> C\u2019est triste. | Triste ? On n\u2019a jamais eu le temps de se disputer !
! Perrine et Aubry dansent en chaussettes, à trois heures moins vingt.
? Vous avez dansé, cette nuit ?
@vingt Une valse. Il s\u2019est endormi au deuxième tour. J\u2019ai continué toute seule. Il suivait très bien.
Il a dormi, j\u2019ai dansé, on a eu chacun ce qu\u2019on voulait.
> Offre-lui une sieste. + | Un dimanche entier ! C\u2019est une idée magnifique. Je lui dirai quand il sera réveillé. Dimanche, donc.
> Apprends-lui à dormir assis. | Il sait déjà. Il sait aussi à genoux, et en équilibre sur un sac.
= La mesure de toute chose
? Tu comptes tout en brioches ?
Évidemment ! Une brioche, c\u2019est une main. Quatre, un bras. L\u2019hôtel de ville fait deux mille cent brioches sans la girouette.
> Et moi ? #mesure + | Onze et demie. Tu te tiens mal : redressé, tu ferais douze.
> Et le mètre ? | Le mètre, c\u2019est froid. Tu as déjà mangé un mètre, toi ?
? Et le temps, en brioches ?
Une heure, trois fournées. Une vie, on ne compte pas : on laisse lever.
> C\u2019est de toi ? + | C\u2019est de ma mère. Elle le disait en se trompant dans la farine.
> Et l\u2019amour ? | Treize à la douzaine. Toujours. Sinon, c\u2019est du commerce.
? Et la distance jusqu\u2019à la mer ?
Quatre mille huit cents. J\u2019ai essayé pour de vrai. Les mouettes ont faussé la fin.
> Il en restait combien ? + | Une. Je l\u2019ai mangée en regardant l\u2019eau. C\u2019était la plus longue brioche de ma vie.
> Tu as perdu des brioches ! | J\u2019ai gagné quarante mouettes. Elles viennent encore le jeudi.
= La recette
? C\u2019est quoi, ton ingrédient secret ?
Il y en a trois. Le beurre, tout le monde le sait. Le deuxième, Aubry croit le savoir. Le troisième, je ne le sais plus.
> Tu l\u2019as oublié ? #oubli + | Je l\u2019avais écrit. Sur un sac. On a vendu le sac. Depuis, je mets un peu de tout ce que j\u2019aime.
> Dis-moi le deuxième. | Du miel. OH ! C\u2019est toi, tu fais des yeux, et hop, ça sort !
! La vraie recette était écrite sur un sac, et le sac a été vendu.
? Tu as retrouvé le sac ?
Guilhem l\u2019avait ! Il s\u2019en servait de chapeau. On ne lit plus qu\u2019un mot : « rire ».
> « Rire » ? #rire + | C\u2019est écrit ! Soit c\u2019est « rire », soit c\u2019est « farine » avec un trou. J\u2019ai essayé les deux.
> C\u2019est « farine ». | Peut-être. Mais la fournée où j\u2019ai ri, on en a vendu le double.
? Alors, tu ris en pétrissant ?
@rire Tous les matins ! Aubry croit que je me moque. Je lui dis que c\u2019est pour la mie.
Quand j\u2019y pense. Quand je n\u2019y pense pas, on obtient du pain. C\u2019est bien aussi, le pain.
> Je peux goûter ? + | Oh oui ! \u2026 Alors ? Elle est comment ? Dis « drôle ». Dis « drôle », s\u2019il te plaît.
> Et quand tu es triste ? | Je fais des bretzels. Ils se prennent dans leurs propres bras.
! Quand elle est triste, elle fait des bretzels.
= Les invendus
? Que deviennent les brioches du soir ?
Je les perds. Je suis très distraite. Je les perds devant la porte de gens qui n\u2019ont pas dîné.
> Distraite, hein. #distraite + | Très. C\u2019est terrible. Hier, j\u2019ai perdu un panier entier. Avec un ruban.
> Tu pourrais les vendre. | Oui. Mais je mesure tout en brioches, et ça, ça n\u2019avait plus de mesure.
? Quelqu\u2019un t\u2019a remerciée ?
Une fois. J\u2019ai trouvé une fleur dans le panier vide. J\u2019ai pleuré dedans. Du coup, le panier a fleuri. Non, ça, c\u2019est faux. Mais ça aurait pu.
> Je peux porter le panier ? #panier + | Tu ferais ça ? Il faut marcher sans bruit et partir vite. Comme un voleur, mais à l\u2019envers.
> Qui a mis la fleur ? | Je le sais. Je le garde. Même après midi. Celui-là, je le garde.
! Le soir, elle « perd » ses brioches devant les bonnes portes.
? [soir] On livre, ce soir ?
@panier Trois paniers ! Toi, la rue du haut. Moi, celle du bas. Rendez-vous dans une brioche et demie.
Il en reste deux. Une pour quelqu\u2019un. Et une pour quelqu\u2019un d\u2019autre. Tu vois, j\u2019ai été vague !
> En route. + | Voleuse à l\u2019envers, voleur à l\u2019envers. Voilà, c\u2019est notre nom de bande.
> Je fais le guet. | Parfait. Si Eudes arrive, dis-lui qu\u2019il n\u2019en reste plus. Il fera demi-tour en pleurant.
`
textes7.colas=`
* [neuf] Toi, tu ne manges pas assez de vert. Ça se voit aux oreilles.
* [gagne] Gagné ! J\u2019avais parié un navet. Je suis riche d\u2019un navet !
* [perdu] Perdu ? La terre aussi, l\u2019hiver, on croit qu\u2019elle a perdu.
* [serie] Trois ! Comme mes soupes ! Je les ai prévenues.
* [longtemps] Te voilà ! Les radis ont eu le temps de monter en graine et de se marier.
* [matin] Rosée sur la laitue, chance dans la journée. Touche. Non, celle-là, elle est timide.
* [soir] Il me reste des poireaux et de la mauvaise humeur. Les poireaux sont en promotion.
* [cheval] Il a regardé mes carottes. On s\u2019est compris. Une. Une seule.
* [compagnon] {compagnon} a creusé un trou exactement où j\u2019allais creuser. On l\u2019engage ?
* [n2] {nom} ! J\u2019ai gardé la plus grosse. Ne dis rien aux autres courges.
* [n3] Viens, je te présente à Marguerite. Elle ne reçoit plus grand monde.
~ perrine.bavard Perrine t\u2019a parlé de la courge ? \u2026 Je ne lui dis plus jamais rien. Elle est à midi pile, celle-là.
~ thibaud Thibaud dit que ma soupe manque de fromage. Il dirait ça d\u2019un seau d\u2019eau.
~ garin.pelle Garin me demande tous les jours si la pelle va bien. C\u2019est une pelle ! Elle creuse !
= La balance
? Ta balance penche, non ?
C\u2019est le vent.
> On est à l\u2019abri. #oeil + | C\u2019est\u2026 un vent de l\u2019intérieur. Bon. Un pouce. J\u2019appuie d\u2019un pouce. Mon père appuyait des deux.
> Ah, le vent. #naif | Voilà quelqu\u2019un de bien élevé. Tiens, un radis. Pesé sans vent.
! Colas appuie sur la balance. D\u2019un seul pouce.
? Le vent est tombé ?
@oeil Depuis que tu m\u2019as regardé comme ça, je n\u2019arrive plus à appuyer. Mon pouce a honte. Je le garde dans la poche.
Tout à fait. Regarde : bien droit. \u2026 Pourquoi tu regardes mon pouce ?
> C\u2019est honnête. + | C\u2019est ruineux. J\u2019ai rendu trois poireaux à Bertrande. Elle ne les avait jamais réclamés. C\u2019est ça le pire.
> Il va revenir. | Le vent ? Sûrement. C\u2019est la saison.
? Et le pouce ?
J\u2019ai fait le calcul. En quinze ans, j\u2019ai pris au monde une demi-charrette de légumes. Alors chaque lundi, j\u2019en oublie une brouette devant l\u2019hospice.
> C\u2019est une belle dette. #dette + | Je l\u2019aurai remboursée dans onze ans. J\u2019espère qu\u2019ils aiment la courge.
> Personne ne le savait. | Les carottes le savaient. On ne ment pas devant une carotte.
! Il rembourse ses pouces de balance en brouettes anonymes.
= Marguerite
? Tu parles à qui ?
À personne. À une courge. À Marguerite. C\u2019est venu dans cet ordre-là.
> Bonjour, Marguerite. #marguerite + | Elle est flattée. Regarde, elle a pris des couleurs. Enfin, une. L\u2019orange.
> C\u2019est une courge. | Et toi, tu es quoi ? De l\u2019eau, des os et un chapeau. On ne va pas se vexer pour ça.
? Pourquoi elle, et pas une autre ?
Elle a poussé seule, au milieu des oignons. Personne ne l\u2019avait semée. J\u2019ai trouvé ça poli.
> Elle te répond ? #repond + | Le silence d\u2019une courge, c\u2019est très varié. Il y a le silence « oui », le silence « non », et celui qui veut dire « arrose-moi ».
> Tu vas la manger ? | *Il couvre les flancs de la courge avec ses deux mains.* Pas DEVANT elle !
? Comment va Marguerite ?
@marguerite Elle a demandé si tu avais gagné. Je traduis, hein.
Elle devient grosse. Elle ne passe plus la porte. J\u2019ai commencé à agrandir la porte.
> Inscris-la au concours ! #concours + | Elle ? Au concours de courges ? Devant tout le monde ? \u2026 Il lui faudrait un ruban.
> Il y a une limite. | À l\u2019amour ? Ou aux portes ?
? Et ce concours ?
@concours DEUXIÈME ! Derrière une betterave ! Une betterave, au concours de courges ! On a déposé une réclamation. Clarisse examine.
On n\u2019y est pas allés. Elle n\u2019aimait pas l\u2019idée d\u2019être pesée. À cause du vent.
> Pour moi, elle est première. + | Je le lui ai dit. Elle a fait le silence « oui ». Le plus rond de tous.
> Une betterave ? | Une betterave ! Avec un faux papier !
! Marguerite a fini deuxième, derrière une betterave.
= Trois soupes
? Vous vivez à trois, dans la maison ?
Moi, Thibaud, Martin. Trois lits, trois soupes, une seule cuillère en argent. On se la vole.
> Pourquoi trois soupes ? #soupes + | Parce qu\u2019un soir, quelqu\u2019un a mis du fromage bleu dans mon potage de printemps. Je ne dirai pas qui. C\u2019est Thibaud.
> C\u2019est sympathique. | C\u2019est bruyant. Martin parle à son cheval en dormant. Thibaud ronfle en gruyère.
? C\u2019est quoi, « l\u2019affaire du poireau » ?
Chut. Pas ici. \u2026 Un poireau a disparu. Un beau. Le lendemain, Martin sentait le poireau.
> Il l\u2019a mangé ? #enquete + | Pire. Il l\u2019avait donné au cheval. Le cheval ne l\u2019a pas aimé. Il l\u2019a RENDU.
> Tu as des preuves ? | J\u2019ai une odeur. Devant un tribunal de légumes, c\u2019est suffisant.
? Vous mangez toujours séparés ?
@enquete Depuis que tu as posé la question, Martin a avoué. Il a pleuré. J\u2019ai pleuré. Thibaud a mis du fromage sur nos larmes.
Trois bols, une table. On ne se regarde pas. On se passe le sel, quand même. On n\u2019est pas des sauvages.
> Faites une soupe ensemble. #ensemble + | \u2026 Une seule marmite ? Il faudrait un traité. Avec des annexes.
> Ça finira mal. | Ça finit toujours par la vaisselle.
? Et la soupe commune ?
@ensemble Mes poireaux, son comté, le pain de Martin. On a mangé sans rien dire. Puis Thibaud a dit : « Il en reste ? » C\u2019est la plus belle phrase de ma vie.
Un jour. Peut-être. Quand les poireaux auront des dents.
> J\u2019aimerais goûter. + | Reviens un soir. Frappe trois fois : une par cuisinier. Sinon, il y a des jaloux.
> Il en reste ? + | \u2026 Il en reste. Il en restera toujours pour toi. Ne me fais pas renifler dans les oignons.
! Les trois soupes n\u2019en ont fait qu\u2019une, un soir.
= La pelle
? Elle est belle, ta pelle.
Hein ? C\u2019est Garin. Il l\u2019a faite trop bien. J\u2019ose à peine la salir. Du coup, je plante à la main.
> Regarde sous le manche. #manche + | Sous le\u2026 Il y a des lettres. Je lis lentement. « J\u2019ai chauffé la nuit »\u2026 C\u2019est un mode d\u2019emploi ?
> Salis-la. | Tu as raison. Une pelle propre, c\u2019est une promesse pas tenue.
? Tu as lu la fin ?
@manche Je l\u2019ai lue à Marguerite. Elle n\u2019a rien dit. Moi non plus. On a regardé la pelle pendant une heure.
Quelle fin ? Elle a une fin, une pelle ? C\u2019est le bout, non ?
> Remercie-le. + | J\u2019ai essayé. J\u2019ai dit : « Bonne pelle. » Il a dit : « Hm. » On s\u2019est serré la main très longtemps.
> C\u2019est un poème. | Alors je plante des poèmes. Ça expliquerait les artichauts.
! Il a trouvé le poème, sous le manche de sa pelle.
= Le rêve de Colas
? Tu voudrais faire quoi, plus tard ?
On est plus tard. J\u2019ai soixante et un hivers dans les genoux. \u2026 Un champ. À moi. Avec une clôture bleue.
> Pourquoi bleue ? #bleu + | Pour que le ciel sache où s\u2019arrêter.
> C\u2019est grand, un champ. | Je commencerais par un coin. Tous les champs ont commencé par un coin.
? Et ce champ ?
@bleu J\u2019ai acheté la peinture. Je n\u2019ai pas encore le champ. Mais la peinture est superbe.
J\u2019économise. Dans une citrouille. C\u2019est la seule banque qui sent bon.
> Je t\u2019aiderai à planter la clôture. #cloture + | Toi ? Avec tes gants de duel ? \u2026 Il faudra des piquets bien droits. Pas ceux de Pernelle.
> La peinture va sécher. | Pas si je la remue tous les soirs. Je la remue tous les soirs.
? [n3] Tu as trouvé ton coin ?
@cloture Derrière les remparts. Trois pas sur quatre. J\u2019ai planté le premier piquet. Il est de travers. Il t\u2019attend.
Derrière les remparts. Trois pas sur quatre. On dirait un mouchoir. C\u2019est mon mouchoir.
> Trois pas, c\u2019est un début. + | Marguerite a déjà choisi sa place. Plein sud. Elle a des goûts de princesse.
> Et la première graine ? + | Je ne sais pas ce que c\u2019est. L\u2019étiquette est partie. C\u2019est mieux. On verra bien qui arrive.
`
textes7.goulven=`
* [neuf] Hmpf. Ton ombre. Elle est sur mon bouchon.
* [gagne] Gagné, à ce qu\u2019on dit. Les poissons s\u2019en moquent. Moi, un peu moins.
* [perdu] Bah. Moi, je perds contre des sardines. Tous les jours. On s\u2019y fait.
* [serie] Trois. Même la mer fait des séries. Après, elle se calme.
* [longtemps] T\u2019étais où. \u2026 C\u2019est pas une question. J\u2019ai gardé la place, c\u2019est tout.
* [matin] La mer est plate comme une excuse.
* [soir] C\u2019est l\u2019heure où ça mord. Ou pas. Assieds-toi. Ou pas.
* [nuit] La lune, elle appâte sans payer. Regarde-moi ça.
* [cheval] Il a bu dans mon seau. Y avait un poisson dedans. Ils se sont regardés.
* [compagnon] {compagnon} me fixe. Je le respecte. Il sait attendre.
* [n2] Hmpf. {nom}. *Il pousse son seau. Il y a une place, maintenant.*
* [n3] T\u2019as froid ? Prends l\u2019écharpe. Elle pique. C\u2019est pour ça qu\u2019on s\u2019en souvient.
~ rozenn Elle t\u2019a parlé de moi, la poissonnière ? \u2026 Je demande pour savoir. Pour rien.
~ yann Le petit a encore brodé quelque chose. Il l\u2019a caché dans son dos. Il a un grand dos.
~ nine Nine dit que je pleure. C\u2019est les embruns. Il y a des embruns partout.
= Le silence
? Ça mord ?
Ça réfléchit.
> Je peux m\u2019asseoir ? #assis + | Hmpf. *Il ne dit pas non. Chez lui, c\u2019est un tapis rouge.*
> Tu en as pris combien ? | Aujourd\u2019hui ? Aucun. Hier ? Aucun. Mais des beaux.
? On ne parle pas ?
On parle. Écoute. \u2026 Là. Ça, c\u2019était une bonne phrase.
> C\u2019était une mouette. #mouette | C\u2019est ce que je dis. Elle va droit au but.
> J\u2019ai entendu. #ecoute + | Bien. La plupart des gens font du bruit pour ne pas entendre qu\u2019ils sont là.
? *S\u2019asseoir sans rien dire*
*Vous regardez le bouchon. Le bouchon vous regarde. Une demi-heure passe, assise, elle aussi.*
> \u2026 + | C\u2019était une bonne conversation. On la finira demain.
> Bon, j\u2019y vais. | T\u2019as tenu un moment. Le précédent avait éternué.
! Avec lui, le silence compte comme une conversation.
? *S\u2019asseoir encore*
@ecoute J\u2019ai rien à te dire. C\u2019est bien que tu sois là pour l\u2019entendre.
Le vent a tourné. Toi aussi, un peu. T\u2019as moins de hâte qu\u2019avant.
> C\u2019est grâce à toi. + | Hmpf. C\u2019est grâce au tabouret. Il est inconfortable. Ça oblige à penser à autre chose.
> J\u2019ai mal au dos. | C\u2019est comme ça que ça commence, la sagesse.
= Le Grand Bleu
? C\u2019est vrai, l\u2019histoire du gros poisson ?
Qui en parle ?
> Toute la ville. #ville | Alors toute la ville se trompe. Il était plus gros.
> Personne. Je demande. #demande + | \u2026 Il s\u2019appelait pas « gros ». Il s\u2019appelait le Grand Bleu. Trente ans qu\u2019on le cherchait. Elle et moi.
! Pendant trente ans, il a cherché le Grand Bleu avec Rozenn.
? Tu l\u2019as vu, le Grand Bleu ?
@demande Je l\u2019ai tenu. Là, contre la barque. Un \u0153il grand comme une assiette. Il m\u2019a regardé. Pas comme un poisson. Comme quelqu\u2019un.
Je l\u2019ai vu. Il m\u2019a vu aussi. C\u2019est tout.
> Et tu l\u2019as pris ? #pris + | J\u2019avais le couteau. J\u2019avais la corde. J\u2019avais trente ans de promesses. \u2026 J\u2019ai coupé la corde.
> Impossible. | C\u2019est ce qu\u2019elle a dit. Avec d\u2019autres mots. Plus salés.
? Pourquoi l\u2019avoir relâché ?
@pris Parce qu\u2019après lui, on aurait cherché quoi ? \u2026 Et puis il était vieux. Il avait des vieux hameçons plein la bouche. Personne ne les avait enlevés. Moi, je les ai enlevés.
Parce que. Y a des choses, si tu les attrapes, t\u2019as plus rien.
> Rozenn sait tout ça ? #sait + | Elle sait que je l\u2019ai lâché. Elle sait pas pourquoi. J\u2019ai dit : « La corde a cassé. » Trente ans que je répare des cordes. Elle m\u2019a cru cinq minutes.
> Tu as bien fait. | Hmpf. Va le lui dire. Prends un bouclier.
! Il a relâché le Grand Bleu et menti : « La corde a cassé. »
? Tu ne lui as jamais dit la vérité ?
@sait J\u2019ai écrit. Sur un dessin. En bas. En tout petit. Elle a de mauvais yeux.
Elle dort de l\u2019autre côté du mur. Ça fait loin, un mur.
> Donne-lui le dessin. #dessin + | \u2026 Et si elle le lit ? \u2026 C\u2019est bien le problème. Elle le lira.
> Frappe au mur. #mur | On frappe. Tous les soirs. Elle trois, moi deux. Ça veut dire bonsoir. Ça ne veut dire que bonsoir.
? Et le dessin ?
@dessin Je l\u2019ai glissé sous sa porte. Il est revenu. Elle avait corrigé la nageoire. \u2026 Et elle avait écrit : « Imbécile. » Au crayon. Au crayon, {nom}. Ça s\u2019efface, le crayon.
Il est toujours là. Il jaunit. Moi aussi.
> C\u2019est bon signe. #bonsigne + | Tu crois ? J\u2019ai relu « imbécile » quarante fois. La boucle du « b » est gentille.
> Efface-le. | T\u2019es fou. C\u2019est la première lettre qu\u2019elle m\u2019écrit en neuf ans.
! Rozenn a renvoyé le dessin, corrigé, avec un mot : « Imbécile. »
? [n3] Tu vas aller la voir ?
@bonsigne Elle met un couvert de plus. Le petit me l\u2019a dit. Une assiette bleue. Je me rase. Deux fois. Je me suis coupé. J\u2019y vais pas. J\u2019y vais. Demain.
Demain. Je dis « demain » depuis neuf ans. C\u2019est mon mot le plus propre.
> Je t\u2019accompagne jusqu\u2019à la porte. #porte9 + | \u2026 Six pas. Y a six pas entre nos deux portes. J\u2019ai traversé des tempêtes plus courtes.
> Apporte une corde. | \u2026 Une corde. Bien solide. Elle rira. Ou elle me pendra avec. Dans les deux cas, on se sera parlé.
? Tu as fait les six pas ?
@porte9 J\u2019ai frappé. Elle a ouvert. Elle a dit : « T\u2019es en retard. » J\u2019ai dit : « Neuf ans. » Elle a dit : « La soupe est chaude. » \u2026 Voilà. C\u2019est tout. J\u2019ai mangé trois assiettes.
J\u2019ai frappé. Elle a ouvert. On a regardé nos pieds. Puis la soupe. La soupe était bonne.
> Et le Grand Bleu ? + | Elle a dit : « Moi aussi, je l\u2019aurais lâché. » Trente ans, neuf ans, et une phrase. La mer, à côté, c\u2019est simple.
> Ça me réchauffe. + | Hmpf. C\u2019est les embruns. T\u2019en as aussi, toi. Là, au coin.
! Il a fait les six pas. Elle a dit : « La soupe est chaude. »
= Le petit
? Yann est ton fils ?
À ce qu\u2019il paraît. Il est deux fois plus large. Je ne sais pas où il a pris tout ça.
> Il te ressemble. #fils + | Il parle peu, il tire fort, il fait semblant de rien. Hmpf. Le pauvre.
> Il travaille dur. | Il porte des caisses. Et des messages. Les messages sont plus lourds.
? Il porte des messages ?
« Ton père a froid ? » « Dis à ta mère que non. » « Dis à ton père qu\u2019il ment. » Douze allers-retours par jour. C\u2019est pour ça, les mollets.
> Pauvre Yann. #pauvre + | Je sais. Je lui ai tricoté un bonnet. Il l\u2019a mis en plein été. Il a rien dit. Il est bien, le petit.
> Parlez-vous directement ! | T\u2019as déjà essayé de traverser un mur avec la bouche ?
? Tu sais qu\u2019il brode ?
Évidemment. C\u2019est moi qui laisse les fils de couleur dans son seau. Il croit que c\u2019est sa mère. Elle croit que c\u2019est lui.
> Tu devrais lui dire. #fier + | Quoi donc ? Que ses phares sont plus beaux que les vrais ? Il le verra bien à ma tête. Je travaille ma tête.
> C\u2019est curieux, un docker qui brode. | Pas plus qu\u2019un pêcheur qui relâche.
! Goulven laisse en secret des fils à broder dans le seau de Yann.
? Tu lui as dit, pour ses broderies ?
@fier J\u2019ai dit : « C\u2019est droit. » Il a rougi. Il fait deux têtes de plus que moi et il a rougi. J\u2019ai dû aller regarder la mer.
J\u2019ai accroché son phare au-dessus du poêle. Il est passé. Il l\u2019a vu. Il a posé une caisse. Deux fois la même.
> Bravo, Goulven. + | Hmpf. Chante pas victoire. J\u2019ai encore quarante ans de compliments en retard.
> « C\u2019est droit » ? | Chez nous, c\u2019est une déclaration.
= Pas une tasse, deux [chez]
? Pourquoi deux tasses ?
Une casse, l\u2019autre reste. C\u2019est pratique.
> Elle n\u2019est jamais sale. #tasse + | \u2026 Tu regardes les tasses, toi. *Il la remet à sa place, l\u2019anse tournée vers le mur.*
> Bonne idée. | Hmpf. Voilà quelqu\u2019un qui sait ne pas voir.
? Je peux m\u2019en servir ?
@tasse Non. \u2026 Prends la mienne. Moi, je boirai dans le seau.
Non. Celle-là attend.
> Elle attend bien. + | Neuf ans. Pas une ébréchure. Elle est plus solide que moi.
> Je bois debout. | Bois assis. Au moins, on sera deux à être mal installés.
? *Boire le café en silence*
*Le poêle craque. Derrière le mur, quelqu\u2019un pose une casserole. Il sourit dans sa barbe, croyant que la vapeur le cache.*
> \u2026 + | Hmpf. Reviens quand il pleut. C\u2019est mieux, quand il pleut.
> Elle est tout près. + | Une planche et demie. J\u2019ai mesuré. Pour l\u2019étagère.
`
textes7.rozenn=`
* [neuf] APPROCHE ! Pas si près. Voilà. Regarde cet \u0153il : vif ! Pas le tien, celui du bar !
* [gagne] ON A GAGNÉ ! Oui, « on » ! J\u2019ai crié, ça compte !
* [perdu] Perdu ? Mange du maquereau. Le maquereau n\u2019a jamais perdu, il a juste changé de camp.
* [serie] TROIS ! Je baisse mes prix ! Non. Je les monte ! Non. Je t\u2019embrasse !
* [longtemps] Tu m\u2019as manqué, espèce de courant d\u2019air ! Tiens, porte ça, ça te réchauffera !
* [matin] Tout frais du matin ! Le poisson. Moi, je suis de la semaine.
* [soir] Je n\u2019ai plus de voix et plus de soles. Reste à savoir laquelle je regrette.
* [cheval] Il renifle ma raie. Il a du nez. La raie aussi, d\u2019ailleurs, mais dessous.
* [compagnon] {compagnon} a volé une sardine ! \u2026 Avec élégance. Je la mets sur ton compte. Je plaisante. À moitié.
* [n2] {nom} ! Viens là que je te crie dessus un peu, ça fait du bien !
* [n3] Avec toi, je peux parler bas. Attends, je cherche le bouton. \u2026 Voilà. Bas.
~ goulven.ecoute Il t\u2019a laissé t\u2019asseoir ? À côté de lui ? \u2026 Il parlait de moi ? Je m\u2019en moque. Il parlait de moi ?
~ yann Mon Yann m\u2019a dit que tu étais « bien ». C\u2019est son mot le plus long.
~ colas Colas m\u2019a échangé un turbot contre une courge. Il a pleuré. Moi, j\u2019ai la courge.
= La voix
? Tu cries toujours comme ça ?
CRIER ? Je murmure, là ! Viens un jour de tempête, tu verras quand je m\u2019adresse au large !
> Apprends-moi ! #crier + | Le secret, c\u2019est le ventre. Tu penses à un poisson qu\u2019on t\u2019a volé, et tu laisses SORTIR.
> Un peu moins fort ? #bas | Moins fort. D\u2019accord. MOINS FORT ! C\u2019est mieux ?
? J\u2019ai pensé au poisson volé.
@crier Et ? Ouvre. Vas-y. \u2026 Ah oui. Une mouette est tombée. C\u2019est un excellent début.
À quel poisson ? On m\u2019a volé un poisson ?
> Encore ! + | ENCORE ! Voilà ! On nous a entendus à la taverne ! Ondine a cru à une commande !
> J\u2019ai perdu ma voix. | C\u2019est qu\u2019elle est sortie. Elle rentrera. La mienne rentre jamais.
? Tu parles bas, parfois ?
Avec les anguilles. Elles sont sensibles.
> Et avec les gens ? #douce + | Une fois par an. La nuit. Contre le mur. \u2026 Oublie ça. MAQUEREAUX FRAIS !
> Montre. | *Elle essaie. Trois passants s\u2019arrêtent, inquiets. On lui demande si elle est malade.*
! Il lui arrive de parler tout bas, contre un mur.
= Le mur mitoyen
? Qui habite à côté ?
PERSONNE. Un pêcheur. C\u2019est pareil.
> Goulven ? #nom + | Ne dis pas ce nom devant le poisson. Il se met à dériver.
> Un voisin calme ? | Calme ? Il tousse à deux heures, il bouge sa chaise à quatre. Je n\u2019écoute pas ! C\u2019est le mur qui raconte.
? Tu frappes au mur, le soir ?
Trois coups. Pour les mites.
> Et les deux coups en réponse ? #coups + | Des mites très bien élevées. \u2026 Et ponctuelles. Neuf heures vingt. Si c\u2019est neuf heures vingt et une, je ne dors pas.
> Ça marche ? | Très bien. Je n\u2019ai pas une mite. J\u2019ai autre chose.
! Trois coups au mur chaque soir. Deux coups lui répondent.
? Il s\u2019est passé quoi, avec Goulven ?
@coups Trente ans de mariage, une barque, un seul rêve. Et un soir il rentre, il pose sa casquette, et il me dit : « La corde a cassé. »
Une corde. C\u2019est l\u2019histoire d\u2019une corde. On ne va pas en faire un filet.
> Elle n\u2019avait pas cassé. #coupee + | Évidemment qu\u2019elle n\u2019avait pas cassé ! C\u2019est MOI qui l\u2019avais tressée ! Elle était COUPÉE. Net. Je sais lire une corde, moi.
> Les cordes cassent. | Pas les miennes. PAS. LES. MIENNES.
? Tu lui en veux du poisson ?
@coupee Du poisson ? Bah ! Il pouvait l\u2019épouser, le poisson ! Je lui en veux du mensonge. Une petite phrase de rien. Elle a tenu neuf ans entre nous, celle-là. Plus solide que ma corde.
Je lui en veux de sa casquette. Il l\u2019a posée si doucement. Comme on pose une excuse.
> S\u2019il te disait la vérité ? #verite + | \u2026 Je l\u2019engueulerais. Très fort. Très longtemps. Puis je mettrais le couvert.
> Neuf ans, c\u2019est long. | C\u2019est court, à côté de trente. Je fais des soustractions, la nuit.
! Elle ne lui reproche pas le poisson, mais le mensonge.
? Et s\u2019il l\u2019avait écrit quelque part ?
@verite \u2026 Un dessin. Sous ma porte. La nageoire était fausse, je l\u2019ai refaite. Et en bas, écrit pour les fourmis : « Je ne pouvais pas. Pardon, R. » Tu le savais, toi. TU LE SAVAIS !
Il écrit mal. Il écrit petit. Il écrit peu. Mais il écrit, tu dis ?
> Tu as répondu quoi ? #repondu + | « Imbécile. » Au crayon. J\u2019avais une plume. J\u2019ai choisi le crayon. Tu comprends ce que ça veut dire, un crayon ?
> Mets une assiette de plus. #assiette + | Elle y est déjà. La bleue. Depuis neuf ans. J\u2019ai toujours dit que c\u2019était pour l\u2019équilibre de la table.
? [n3] Il est venu ?
@assiette Il est venu. Rasé de travers. Avec une CORDE. Il a dit : « Je l\u2019ai coupée. » J\u2019ai dit : « Je sais. » On a mangé. Yann a regardé son assiette pendant tout le repas. Il pleurait dans la soupe. Elle était parfaite.
Il est resté devant la porte un quart d\u2019heure. J\u2019ai compté ses respirations. Puis j\u2019ai ouvert. Il fallait bien que quelqu\u2019un respire normalement.
> Et maintenant ? + | Maintenant, on refrappe au mur. Mais de la même main, du même côté. C\u2019est moins pratique. C\u2019est mieux.
> Vous retournez pêcher ? + | Dimanche. Le Grand Bleu. Juste pour lui dire bonjour. Avec une très, très mauvaise corde.
! Dimanche, ils retournent voir le Grand Bleu. Avec une très mauvaise corde.
= Yann
? Ton fils est costaud.
Il porte un tonneau sous chaque bras, et il rougit si tu lui dis bonjour. J\u2019ai fait un taureau avec une âme de coquelicot !
> Il est gentil. #gentil + | Trop ! Il s\u2019excuse auprès des caisses ! Il les pose, il leur dit pardon !
> Il te craint ? | Tout le monde me craint ! C\u2019est ma façon de tenir chaud !
? Tu sais ce qu\u2019il cache ?
@gentil Ses broderies ? Depuis dix ans ! Je lui achète du fil en douce. Enfin\u2026 je croyais. L\u2019autre jour, son seau était déjà plein. Quelqu\u2019un d\u2019autre lui en met.
Lui ? Rien ! Il cache mal, en plus. Il y a des fils bleus dans la soupe.
> Qui, à ton avis ? #qui + | \u2026 Un seau. Au bord du quai. Il n\u2019y a qu\u2019un homme assez bête et assez tendre pour\u2026 MAQUEREAUX FRAIS ! MAQUEREAUX !
> Laisse-le tranquille. | Je le laisse ! Je mets juste un cadre à chacune. En douce. J\u2019ai trente-deux cadres.
? Il a brodé quelque chose pour toi ?
Un mouchoir. Avec une sardine. Elle sourit. Je ne savais pas qu\u2019elles pouvaient. Maintenant je les regarde autrement. C\u2019est mauvais pour le commerce.
> Garde-le sur toi. + | Là. Côté c\u0153ur. Ça sent un peu. Le c\u0153ur aussi, chez nous.
> Vends-en ! | Vendre ?! Tu vends ta mère, toi ?!
! Elle garde sur le c\u0153ur un mouchoir brodé d\u2019une sardine qui sourit.
= Le marché
? Comment on choisit un poisson ?
L\u2019\u0153il bombé, l\u2019ouïe rouge, et il doit avoir l\u2019air surpris. Un poisson qui n\u2019a pas l\u2019air surpris, méfie-toi : il était au courant.
> Celui-là a l\u2019air surpris. #surpris + | N\u2019est-ce pas ? Il rentrait chez lui !
> Et pour choisir un ami ? | Pareil. Sauf l\u2019ouïe.
? Tu dis toujours vrai, sur la fraîcheur ?
TOUJOURS. Une fois, une seule, j\u2019ai dit « de ce matin » et c\u2019était d\u2019hier. J\u2019ai rattrapé la cliente à la porte de la ville. J\u2019étais en sabots.
> Tu as couru ? + | Couru ! Avec une sole dans chaque main ! Les gens se sont écartés. On aurait dit une procession.
> C\u2019était juste une fois. | Une corde, ça casse aussi « juste une fois ».
? Quel est ton poisson préféré ?
Celui qu\u2019on n\u2019a pas pris. \u2026 Il paraît que c\u2019est de famille.
> C\u2019est une belle réponse. + | C\u2019est une réponse qui sent la marée. Les deux se défendent.
> Et à manger ? | La rascasse. Laide, méchante et délicieuse. Je me sens comprise.
= La huitième assiette [chez]
? Tu attends du monde ?
Sept places pour les amis, une pour l\u2019équilibre. Une table à sept, ça tangue !
> L\u2019assiette bleue est belle. #bleue + | Elle vient de mon mariage. Les autres, je les ai cassées. Pas toutes sur lui. Certaines, à côté.
> Je peux m\u2019y mettre ? | PAS LÀ ! \u2026 Là. Près du feu. C\u2019est mieux, près du feu.
? La louche au mur, c\u2019est pour quoi ?
Pour servir ! \u2026 Trois fois. Le soir. À neuf heures vingt.
> Elle a creusé le mur. + | J\u2019ai la main lourde. Il faudrait refaire l\u2019enduit. Je n\u2019ai pas le temps. Ça fait neuf ans que je n\u2019ai pas le temps.
> C\u2019est l\u2019heure ? #heure9 + | \u2026 Tu veux le faire, ce soir ? Trois coups. Pas trop fort. Voilà. \u2026 Chut. \u2026 \u2026 DEUX. Tu as entendu ? Il est là. Bon. MANGE !
? Je peux aider à la cuisine ?
Tiens, un oignon ! Si tu pleures, on dira que c\u2019est lui. C\u2019est à ça qu\u2019ils servent, les oignons, dans les familles.
> *Éplucher l\u2019oignon* + | Voilà. Doucement. \u2026 Il est très fort, celui-là. Il est très, très fort. Donne m\u2019en un autre.
> J\u2019ai quelque chose dans l\u2019\u0153il. + | Moi aussi. C\u2019est la saison.
`
//@@ ragots.js
'use strict'
Object.assign(conges7,{
 aubin:['OYEZ ! \u2026 Je m\u2019en vais.','Ma gorge réclame le silence. Elle a perdu un procès, elle s\u2019y connaît.','On m\u2019attend. Enfin, j\u2019espère qu\u2019on m\u2019attend.'],
 jehanne:['L\u2019argile sèche. Moi aussi.','File, avant que je te mette au tour.','Il est temps de rater quelque chose.'],
 florimond:['Une rime passe. Je cours.','Adieu ! \u2026 Non, « à bientôt ». Ça rime avec « tantôt ».','Mon luth fait la tête. Il faut que je l\u2019accorde.'],
 nine:['Je n\u2019ai rien dit, tu n\u2019as rien entendu, on est d\u2019accord.','Oh ! Une fenêtre qui s\u2019ouvre ! Pardon !','Le linge n\u2019attend pas. Les nouvelles non plus.'],
 ysee:['Pardon, je viens de penser à quelque chose.','Aïe. \u2026 Ce mur n\u2019était pas là hier.','Les étoiles sortent. Moi aussi.'],
 anselme:['Le temps d\u2019une petite sieste. Tactique.','Gustave s\u2019impatiente.','De mon temps, on partait plus lentement.'],
 bertrande:['Deux seaux, ça ne se vide pas tout seul.','J\u2019y vais. Le puits n\u2019a pas de jambes.','À la prochaine soif.'],
 guilhem:['La route me gratte sous les pieds.','Je n\u2019ai rien vendu, mais on a bien parlé.','Allez, je remballe. Ça prend une heure.'],
 mahaut:['A\u2026 a\u2026 atchoum. Pardon. À bientôt.','Les roses m\u2019appellent. Elles boudent, sinon.','File, avant que je t\u2019offre un bouquet.']})
Object.assign(cadeaux7,{
 aubin:['Un silence de héraut','Je n\u2019ai rien annoncé pendant une minute entière. Pour toi. C\u2019est mon plus beau cri. Prends aussi le ruban.'],
 jehanne:['Un bol qui penche','Je ne l\u2019ai pas cassé. Il penche. Toi aussi, un peu. Vous irez bien ensemble.'],
 florimond:['Une rime en « heaume »','« Baume ». Non. « Royaume ». Non plus. Tiens : « Guillaume ». Garde-la, je n\u2019en ferai rien.'],
 nine:['Un secret propre','Je te le confie plié, repassé, parfumé. Je ne l\u2019ai dit à personne. C\u2019est le premier de ma vie.'],
 ysee:['Une luciole','C\u2019était l\u2019étoile numéro 4 113. Elle clignote quand tu doutes. Ouvre la main, elle reviendra.'],
 anselme:['Une médaille en bronze','La troisième place. C\u2019est la seule que j\u2019aie vraiment gagnée. Les autres, je les ai\u2026 racontées.'],
 bertrande:['Un gobelet d\u2019étain','Pour que tu aies toujours soif au bon endroit.'],
 guilhem:['Quelque chose du sac « pas à vendre »','Une toupie. Elle ne tourne pas rond. C\u2019est pour ça que je l\u2019aime. Prends-la vite, avant que je change d\u2019avis.'],
 mahaut:['Une rose sans pollen','Je l\u2019ai choisie pour moi. Je te l\u2019offre. A\u2026 non. Rien. Tu vois ? Rien !']})
textes7.aubin=`
* [neuf] OYEZ, OYEZ ! Une personne inconnue ! \u2026 Pardon. Bonjour. C\u2019est comme un hoquet.
* [gagne] VICTOIRE DE {titre} ! \u2026 Je l\u2019ai annoncée quatre fois. La quatrième, c\u2019était pour moi.
* [perdu] J\u2019ai annoncé ta défaite très bas. J\u2019ai même toussé dessus. Personne n\u2019a compris.
* [serie] Trois victoires ! J\u2019ai dû composer une fanfare. Elle fait « ta-daaa ». Je travaille le « daaa ».
* [longtemps] TE REVOILÀ ! J\u2019avais laissé ton nom en haut de la liste. Il avait froid, là-haut.
* [matin] Le matin, ma voix est un gravier. Écoute : grrr. Superbe, non ?
* [soir] J\u2019ai annoncé le coucher du soleil. Il est parti dans la minute. L\u2019influence, que veux-tu.
* [cheval] {titre}, À CHEVAL ! \u2026 Il a eu peur. Pardon, le cheval.
* [compagnon] Et {compagnon} ! Comment dois-je l\u2019annoncer ? « Baron » ? « Baron », c\u2019est bien.
* [rendu] SERVICE RENDU ! \u2026 Je l\u2019ai mis au tableau. En lettres rondes.
* [n2] {nom} ! Pour toi, j\u2019ai fait une version courte de ton nom. Et une avec trompette.
* [n3] Avec toi, j\u2019essaie de parler sans annoncer. Je dis juste\u2026 « bonjour ». Oh. C\u2019est court !
~ isaure La s\u0153ur d\u2019en face dit que mon « daaa » empêche ses heaumes de dormir. C\u2019est mon premier public !
~ garde1 Hermine m\u2019a chronométré. J\u2019annonce plus vite que la garde ne marche. Elle s\u2019entraîne.
~ rozenn.crier Rozenn te donne des leçons de cri ? Sans MOI ? \u2026 Elle est bonne ?
= Tout annoncer
? Tu annonces vraiment tout ?
Le duel, le beau temps, la soupe, mes propres éternuements. Une chose qu\u2019on n\u2019annonce pas, est-ce qu\u2019elle arrive vraiment ?
> Annonce-moi ! #annonce + | {titre}\u2026 ENTRE EN CONVERSATION ! \u2026 Voilà. Maintenant, ça existe.
> Essaie de te taire. #taire | D\u2019accord. \u2026 \u2026 \u2026 SILENCE EN COURS ! Oh non.
! Il annonce tout. Même le silence.
? Tu as réussi à te taire ?
@taire Onze secondes. Puis une feuille est tombée. J\u2019ai craqué. « CHUTE D\u2019UNE FEUILLE. » Elle a rougi. C\u2019est l\u2019automne.
Pourquoi ? Quelqu\u2019un s\u2019est plaint ? C\u2019est Isaure ? C\u2019est la feuille ?
> Onze, c\u2019est beaucoup. + | Tu trouves ? J\u2019ai entendu des choses, dans les onze secondes. Un oiseau. Mon c\u0153ur. Il est en avance d\u2019un temps.
> Recommence. | Je préfère m\u2019entraîner la nuit. Il y a moins de feuilles.
? [n2] Tu as déjà annoncé quelque chose de triste ?
Une fois. Le vieux Grégoire, celui qui tenait les écuries. J\u2019ai dit son nom, simplement. Personne n\u2019a applaudi. C\u2019était la première fois que ça me faisait du bien.
> Tu as bien fait. #gregoire + | Je le redis chaque année. Doucement. Tu es la seule personne à le savoir, avec les chevaux.
> Parlons d\u2019autre chose. | Oui. AUTRE CHOSE ! Pardon. Oui.
! Chaque année, il redit doucement le nom du vieux Grégoire.
= La douzième trompe
? Il manque une trompe, à ton mur ?
C\u2019est celle de mon père. Il l\u2019a emportée. Il devait la ramener le lendemain.
> C\u2019était quand ? #trente + | Il y a trente ans. Le lendemain dure un peu.
> Achètes-en une autre. | Ça ne ferait pas le même vide.
! Son père est parti il y a trente ans, avec la douzième trompe.
? Ton père était héraut aussi ?
@trente Le plus grand. Il annonçait le brouillard, et le brouillard se levait. Moi, je l\u2019annonce, et il s\u2019installe.
Oui. Tout ce que je fais fort, il le faisait mieux, et plus bas.
> Il te cherche peut-être. #cherche + | C\u2019est pour ça que je crie. \u2026 Tu ne le répètes pas. Si je crie assez fort, il saura où me trouver.
> Tu fais autrement. | C\u2019est gentil. « Autrement ». Je vais l\u2019ajouter à ma signature.
? Tu cries pour qu\u2019il t\u2019entende ?
@cherche Tous les soirs, le dernier « oyez », ce n\u2019est pas pour la ville. Il est plus long. Il va vers l\u2019ouest.
Quoi ? Qui dit ça ? OYEZ ! Rien du tout !
> Je crierai avec toi. #deux + | \u2026 À deux, on porterait jusqu\u2019au col. Ce soir ? Prends une écharpe. Et du miel.
> Et s\u2019il n\u2019entend pas ? | Alors quelqu\u2019un d\u2019autre l\u2019aura entendu. Un cri, ce n\u2019est jamais complètement perdu.
? [soir] On crie vers l\u2019ouest ?
@deux À trois. Un\u2026 deux\u2026 OYEEEEEZ ! \u2026 Tu as entendu ? L\u2019écho est revenu un peu en retard. Comme s\u2019il avait dû passer un col.
Tu viens ? Alors respire. Le ventre. L\u2019ouest, c\u2019est par là. OYEEEEZ !
> C\u2019était peut-être lui. + | Peut-être. Ou une vache. Une vache avec beaucoup de métier. \u2026 Demain, je recommence.
> Encore ! + | ENCORE ! \u2026 J\u2019ai la gorge en feu et le c\u0153ur tout frais. Merci, {nom}. Je ne l\u2019annoncerai pas.
! Le dernier cri du soir est pour son père. À l\u2019ouest.
? [n3] Une réponse, de l\u2019ouest ?
Une caisse. Sans lettre. Dedans, une embouchure en cuivre. Toute polie, à force. Je connais ce creux. Il y a mes dents de lait dedans : je l\u2019avais mordue à quatre ans.
> Il t\u2019a entendu. + | Il m\u2019a entendu. Il M\u2019A ENTENDU ! \u2026 Non. Celle-là, je la dis tout bas. Il m\u2019a entendu.
> Tu vas y aller ? + | Au printemps. Je ne préviendrai personne. \u2026 Bon. Je préviendrai TOUT LE MONDE.
= Mon nom
? Tu dis bien mon nom ?
{titre} ! Je l\u2019ai répété devant la glace, le poing sur la hanche. Il faut trois respirations. C\u2019est un nom de sportif.
> Plus majestueux. #majeste + | {titre} ! \u2026 J\u2019ai ajouté un silence au milieu. Le silence, c\u2019est la dentelle du cri.
> Dis juste {nom}. #simple | {nom}. \u2026 C\u2019est tout nu. Ça tient debout tout seul. J\u2019en ai la chair de poule.
? Tu t\u2019entraînes encore ?
@simple Oui. Juste {nom}. Je n\u2019y arrive qu\u2019à voix basse. C\u2019est très reposant, un nom qui n\u2019a pas besoin de moi.
Le silence du milieu fait maintenant deux secondes. Hier, quelqu\u2019un a applaudi au mauvais endroit. J\u2019étais fou de joie.
> Garde le silence. + | C\u2019est la première fois qu\u2019on me le demande gentiment.
> Et avec trompette ? | J\u2019ai essayé. Trois pigeons ont changé de quartier.
? Quel est le nom le plus difficile ?
« Eudes ». Ça tombe comme une chaussette. On ne peut rien en faire. J\u2019ai essayé « EUUUDES ». Il s\u2019est réveillé, il a dit « présent ».
> Et le plus beau ? + | Celui qu\u2019on attend. \u2026 Ne me demande pas lequel. Demande-moi autre chose, vite.
> Essaie « Hermine ». | Je n\u2019ose pas. Elle me corrigerait la virgule.
= Le miel
? Ta gorge va mieux ?
J\u2019ai pris du miel, du thym et une décision : ne plus parler le mardi. On est mardi ?
> Oui. #mardi + | \u2026 *Il pose les deux mains sur sa bouche. Ses yeux annoncent quelque chose.*
> Non. | Ouf. OUF ! OYEZ, ON N\u2019EST PAS MARDI !
? Et ce mardi ?
@mardi J\u2019ai tenu jusqu\u2019à dix heures ! Puis Perrine m\u2019a demandé si ça allait. J\u2019ai répondu. Longtemps.
Je l\u2019ai passé dans une cave. Il y a un écho magnifique, dans une cave. J\u2019ai rechuté.
> Écris ce que tu veux crier. #ecrire + | \u2026 ÉCRIRE ? Avec des lettres ? Des grandes ?
> Prends plus de miel. | L\u2019apiculteur m\u2019a demandé si j\u2019étais un ours. J\u2019ai dû l\u2019annoncer aussi.
? Tu écris, maintenant ?
@ecrire Des affiches ! Il n\u2019y a que des majuscules ! Tibère a pleuré. Il a dit que mes points d\u2019exclamation « traversaient le papier ». C\u2019était au sens propre.
Non. Le papier ne résonne pas. J\u2019ai mis l\u2019oreille dessus. Rien.
> Je peux en avoir une ? + | « {nom} EST PASSÉ PAR ICI, ET C\u2019ÉTAIT BIEN. » Voilà. C\u2019est ma préférée.
> Use du fusain. | J\u2019en use. J\u2019en ai plein la fraise. On dirait que j\u2019ai annoncé un incendie.
= Le miroir [chez]
? Tu répètes devant ce miroir ?
« Plus fort. Moins fort. Souris. Pas comme ça. » C\u2019est moi qui me l\u2019écris. Je suis très sévère avec moi. Et je ne m\u2019écoute pas.
> Souris comme maintenant. #sourire + | Là ? Comme ça ? \u2026 Oh. C\u2019est un sourire sans public. Je ne l\u2019avais jamais vu.
> Le miroir est sale. | C\u2019est l\u2019enthousiasme.
? Et ce sourire ?
@sourire J\u2019ai barré « pas comme ça ». J\u2019ai écrit « voilà ».
Il est rangé. Je le sors pour les finales.
> Garde-le. + | Je l\u2019ai montré à l\u2019escalier. Il a craqué. C\u2019est bon signe : d\u2019habitude, il grince.
> Montre-moi le cri du matin. | À MON SIGNAL, COUVRE TES OREILLES. \u2026 Non ? Plus tard ? D\u2019accord. Plus tard.
? On entend toute la place, dans ton oreiller ?
C\u2019est le cornet du toit. Je m\u2019endors avec les conversations des autres. C\u2019est comme avoir une famille qui parle dans la pièce d\u2019à côté.
> Qui parle le plus ? + | Perrine. Même en dormant. Hier : « Pas les oies. » Je n\u2019ai pas compris.
> C\u2019est indiscret. | C\u2019est vrai. J\u2019ai mis un bouchon. J\u2019ai tenu une nuit. Il faisait un silence à réveiller les morts.
`
textes7.jehanne=`
* [neuf] Attention où tu poses les pieds. Et les yeux. Tout est frais.
* [gagne] Gagné ? Bien. \u2026 J\u2019ai dit « bien ». Pas « pas mal ». Je connais le poids des mots.
* [perdu] Perdu ? Viens, je te montre le tas des ratés. C\u2019est là que je prends mes meilleures idées.
* [serie] Trois ! Attention. À la quatrième, on se met à soigner sa posture.
* [longtemps] J\u2019ai cassé quatorze vases en t\u2019attendant. Aucun rapport. Ils étaient « pas mal ».
* [matin] Le four a bien dormi. Pas moi. On échangera nos places.
* [soir] Le soir, l\u2019argile devient honnête. Moi aussi. Profites-en.
* [cheval] Ses sabots font de beaux creux. J\u2019en ai moulé un. Il fait une très bonne tasse.
* [compagnon] {compagnon} a marché dans mon engobe. C\u2019est la plus jolie frise de l\u2019année.
* [n2] {nom}, tiens, tiens-moi ça. Voilà. Maintenant tu es de la maison : tu as de la terre partout.
* [n3] Je t\u2019ai fait un bol. Il penche. Ne dis RIEN.
~ garin Mon frère t\u2019a parlé ? Combien de mots ? \u2026 QUATRE ? Il a de la fièvre.
~ bertrande Bertrande a éteint mon four avec un seau. Le treizième. Depuis, il porte un n\u0153ud. Le seau.
~ thibaud Thibaud a mis un fromage dans mon plus beau plat. Le plat a l\u2019air soulagé.
= Pas mal
? Il est pas mal, ce vase.
*Un bruit de vase cassé.*
> Oh. #oh + | Voilà. « Pas mal. » C\u2019est ce qu\u2019on dit d\u2019un rhume qui passe. Je préfère un tesson à un « pas mal ».
> Tu es folle ! #folle | Je suis libre. Ça fait le même bruit.
! Ne jamais dire « pas mal » à Jehanne. Jamais.
? Que faut-il dire, alors ?
La vérité. « Il est affreux », très bien. « Il me fait peur », encore mieux. Un bol qui fait peur, c\u2019est un bol qui a quelque chose à dire.
> Celui-là me fait peur. #peur + | N\u2019est-ce pas ? Il me suit du regard. Je le garde. Je ne lui tourne pas le dos.
> Celui-là est beau. | \u2026 *Elle s\u2019assied.* Tu ne peux pas dire ça comme ça, sans prévenir, à une femme qui tient de la terre.
? Le bol qui fait peur va bien ?
@peur Il a fait fuir un voleur. Enfin, Guilhem. Il voulait l\u2019échanger contre une louche. Il a posé la louche et il est parti sans parler.
Il est sur l\u2019étagère du fond. La nuit, les autres se poussent un peu.
> Il lui faut un ami. + | J\u2019en ai fait un. Il fait rire. Ensemble, ils sont tout à fait convenables.
> Vends-le. | À qui ? À quelqu\u2019un qui l\u2019aura mérité. Je tiens une liste. Elle est vide. C\u2019est une belle liste.
? [n2] Qui t\u2019a dit « pas mal », la première fois ?
Mon maître. J\u2019avais seize ans, et un vase qui m\u2019avait pris une lune entière. Il l\u2019a tourné dans ses mains. « Pas mal. » Et il est allé dîner.
> Et le vase ? #vase + | Je l\u2019ai cassé. C\u2019est la seule fois où j\u2019ai regretté. J\u2019ai gardé un morceau. Il est au fond de ma poche. Il a les bords doux, maintenant.
> Quel imbécile. | Non. C\u2019était un homme fatigué. Il avait faim. J\u2019ai mis quinze ans à le comprendre.
! Elle garde dans sa poche un morceau du vase « pas mal ».
? [n3] Tu me montres le morceau ?
Tiens. Il est petit. Il est bleu. \u2026 Tu sais, quand je le regarde aujourd\u2019hui, je me dis : « Il était beau, ce vase. »
> Refais-le. #refais + | Le même ? Avec des mains de trente-huit ans ? \u2026 Il sera différent. Il sera mieux. Il sera\u2026 Donne-moi cette terre.
> C\u2019est toi qui avais raison. + | J\u2019avais raison et j\u2019ai tout cassé. C\u2019est l\u2019histoire de ma vie. Il me reste une très jolie collection de raisons.
? Et le vase bleu ?
@refais Il est au milieu de la table. Garin a dit « beau ». BEAU. Il l\u2019a dit à la salière, mais je sais viser.
Il est dans ma tête. Il tourne. Ça suffit pour l\u2019instant.
> Il est beau. + | Dis-le encore une fois. \u2026 Non, une seule, ça suffit. Il ne faut pas gâcher. J\u2019en garderai un peu pour l\u2019hiver.
> Il penche. | Évidemment qu\u2019il penche. Il écoute.
! Le vase bleu est refait. Garin a dit : « Beau. »
= La terre
? C\u2019est difficile, le tour ?
Non. La terre sait ce qu\u2019elle veut. Le difficile, c\u2019est de ne pas la contrarier.
> Je peux essayer ? #tour + | Mouille tes mains. Ferme les yeux. Appuie\u2026 moins. \u2026 Encore moins. Voilà. Tu as fait\u2026 un chapeau.
> Ça salit. | C\u2019est la terre qui nous trouve sales. Elle est là depuis plus longtemps.
? Mon chapeau est cuit ?
@tour Il est cuit ! Je l\u2019ai émaillé. Milo l\u2019a porté toute la journée. Il le préfère à la casserole. Tu as inventé quelque chose.
Quel chapeau ? Ah, tu veux essayer ? Mouille tes mains.
> Je recommence. #tour2 + | Bien. La deuxième fois, on sait ce qu\u2019on rate. C\u2019est un progrès immense.
> Je m\u2019en tiens là. | Sage. Certains s\u2019arrêtent sur un chapeau et vivent très heureux.
? Tu fais quoi des ratés ?
Je les écrase, je les mouille, ils redeviennent terre. Rien n\u2019est raté longtemps, chez moi.
> Ça marche avec les gens ? #gens + | Il faut les mouiller beaucoup. Mais oui.
> C\u2019est triste. | C\u2019est le contraire. C\u2019est la seule matière qui te laisse recommencer sans faire la tête.
? Quelle est ta plus belle pièce ?
*Elle montre un petit bol avec deux empreintes de pouce au fond, un grand et un petit.* Milo avait trois ans. Il a voulu aider. Il a aidé.
> Tu ne le vendrais pas ? + | On m\u2019a proposé une vache. Une VACHE. J\u2019ai dit : « Ajoutez un pré. » Il est allé chercher le pré. J\u2019ai fermé la porte à clef.
> Il est petit. | Lui aussi, il l\u2019était. C\u2019est justement ça qu\u2019il y a dedans.
! Un bol avec le pouce de Milo, trois ans. Pas à vendre.
= Milo
? Ton fils veut être chevalier.
Il l\u2019est. Il a une casserole. Il a une nappe. Il a sauvé trois fourmis ce matin. Que veux-tu de plus ?
> Je pourrais l\u2019entraîner. #entraine + | \u2026 Toi ? Doucement, alors. S\u2019il tombe, tu ne cours pas. Tu dis : « Bel atterrissage. »
> C\u2019est dangereux. | Je suis sa mère. Je sais exactement à quel point c\u2019est dangereux. Je compte les casseroles tous les soirs.
? Alors, cet entraînement ?
@entraine « Bel atterrissage. » Il me l\u2019a répété toute la soirée. Il est tombé exprès onze fois. Merci. Et je te déteste un peu.
Il s\u2019entraîne contre la porte. La porte gagne. Il la respecte beaucoup.
> Il a du courage. + | Il en a trop. Je lui en retire un peu chaque soir, avec un bain.
> Il a une bonne garde. | C\u2019est l\u2019anse. L\u2019anse de la casserole. Ça équilibre.
? Il te demande où est son père ?
Oui. Je lui dis la vérité. Son père est parti faire le tour du monde. Il a dû prendre le grand. \u2026 Garin lui a appris à siffler. C\u2019est comme ça qu\u2019on remplit un trou : on siffle dedans.
> Il a de la chance de vous avoir. #chance + | On a surtout une très grande table. Même si c\u2019est une enclume.
> Je suis là aussi. #la + | *Elle te met de la terre sur le nez.* Voilà. C\u2019est officiel. C\u2019est comme ça qu\u2019on signe, chez nous.
! Milo n\u2019a pas son père, mais il a un oncle qui siffle.
= Feu et feu [chez]
? Vous partagez la même cheminée ?
Un côté pour lui, un côté pour moi. Un jour, mon four a cuit son épée. Un autre jour, sa forge a fondu ma théière. On est quittes, et on boit dans des casseroles.
> C\u2019est joli, ces deux couleurs. #couleurs + | Quand les deux flammes se touchent, il y a un orange qui n\u2019existe nulle part. J\u2019essaie de le faire en émail depuis huit ans.
> Séparez-les. | On a essayé. Il faisait froid des deux côtés.
? Tu as trouvé ton orange ?
@couleurs Hier soir. Une seule goutte. Au fond d\u2019un raté. C\u2019est toujours au fond d\u2019un raté.
Je cherche. J\u2019ai trouvé un brun, un rose, et une odeur.
> Montre ! + | Là. Penche-toi. \u2026 Voilà. C\u2019est la couleur de quand tout le monde est rentré.
> Donne-lui un nom. #orange + | « Orange de sept heures du soir. » \u2026 Ou « soupe ». Milo dit « soupe ». On va dire « soupe ».
! Elle cherche la couleur qu\u2019ont deux feux quand ils se touchent.
? [soir] Je peux rester un peu ?
Prends le tabouret. Pas celui de Garin, il s\u2019en fabrique un par sentiment. Regarde le feu. Ne dis rien d\u2019intelligent.
> \u2026 + | Voilà. C\u2019était très bien. Tu vois, quand tu veux.
> Il est pas m\u2026 + | *Elle lève un sourcil et un vase.* \u2026 Il est « pas mouillé », tu allais dire. Bien rattrapé.
`
textes7.florimond=`
* [neuf] Ah ! Un visage à chanter ! Tourne-toi. De profil, c\u2019est un alexandrin.
* [gagne] Tu as gagné ! J\u2019avais préparé la version où tu perds. Elle était plus belle. Tant pis pour moi !
* [perdu] Ne pleure pas : les vaincus ont de bien meilleures chansons.
* [serie] Trois victoires ! Ça ne rime plus avec rien, c\u2019est trop haut !
* [longtemps] Tu m\u2019as manqué comme une consonne !
* [soir] Le soir, les mots sortent sans chapeau. Écoute-les passer.
* [cheval] « À cheval »\u2026 « cristal »\u2026 « régal »\u2026 « bocal » ! Non. Ne bouge pas. « Bocal » !
* [compagnon] {compagnon} a bâillé pendant mon refrain. C\u2019est mon critique le plus juste.
* [n2] {nom} ! J\u2019ai une moitié de chanson sur toi. La meilleure moitié ! L\u2019autre n\u2019existe pas.
* [n3] Avec toi, j\u2019ose chanter faux. C\u2019est là que je dis vrai.
~ mahaut Ma logeuse a éternué sur mon troisième couplet. Je l\u2019ai gardé. Il a du souffle.
~ garin.malin Garin écrit ?! Tu n\u2019as rien dit. J\u2019ai deviné. Il a les mains de quelqu\u2019un qui compte ses syllabes.
~ odile.muet Odile dit que je mets trop de fil dans mes phrases. Elle a coupé un adverbe. Ça tombe mieux.
= Une rime en « heaume »
? Tu cherches quoi, en marmonnant ?
Une rime. À « heaume ». Six ans que je la cherche. J\u2019ai tout essayé : « pomme », « gomme », « bonhomme »\u2026
> « Royaume » ? #royaume + | Tout le monde dit « royaume » ! C\u2019est la rime des paresseux ! \u2026 Elle est très bien. Je suis fou de rage.
> « Fantôme » ? #fantome + | « Heaume »\u2026 « fantôme »\u2026 Oh. Tu viens de m\u2019ouvrir une fenêtre. Il fait froid. C\u2019est magnifique.
> Change de mot. | « Casque » ? Avec « masque » ? « Bourrasque » ? \u2026 Non ! On n\u2019abandonne pas un mot parce qu\u2019il est difficile !
? Et cette rime ?
@fantome J\u2019ai un couplet ! « Sous son heaume, un fantôme / qui n\u2019avait peur de rien\u2026 » Il me manque la suite. Et le début. Mais le milieu est là !
@royaume J\u2019ai écrit « royaume ». J\u2019ai rougi. Je l\u2019ai barré. Je l\u2019ai récrit. Le papier est troué.
Rien. J\u2019ai failli mettre « saumon ». J\u2019étais très bas.
> Chante-le ! + | Là ? Devant toi ? \u2026 *Il joue trois accords. Il s\u2019arrête. Il a les yeux brillants.* La suite, demain.
> Finis-la, pour une fois. #finir | Finir ? Mais une chanson finie, elle s\u2019en va ! Celles qui sont ouvertes restent avec moi, le soir.
! Il n\u2019a jamais fini une chanson. Exprès, peut-être.
? Tu as peur de finir ?
@finir Tu as mis le doigt sur la corde. La grosse. Celle qui vibre longtemps.
La première chanson que j\u2019ai finie, c\u2019était un adieu. Elle a très bien marché. La personne est partie.
> Finis-en une qui dit « reste ». #reste + | « Reste »\u2026 ça rime avec « geste ». Avec « céleste ». Avec « zeste ». \u2026 Ne me parle plus. J\u2019entends quelque chose.
> Je comprends. + | Alors tu me laisses mes points de suspension ? Tu es une belle personne\u2026
! La seule chanson qu\u2019il a finie disait adieu.
? [n3] Et la chanson « reste » ?
@reste Elle est finie. {nom}, elle est FINIE. Il y a un point au bout. Un vrai. J\u2019ai attendu toute la nuit que quelqu\u2019un parte. Personne n\u2019est parti.
Elle a une fin. Je l\u2019entends derrière la porte. Je n\u2019ouvre pas encore.
> Chante-la-moi. + | *Il la chante. Elle est courte. Elle ne rime pas. Mahaut n\u2019éternue pas une seule fois.*
> Et « heaume » ? + | Ah, « heaume » ! Je le garde pour la prochaine. Il faut bien que quelqu\u2019un reste ouvert.
= Le loyer
? Tu paies ton loyer en couplets ?
Un par semaine ! Mahaut les accroche au-dessus des fougères. Elle dit que ça les fait pousser. Les fougères préfèrent les vers courts.
> Et si tu n\u2019as rien ? #rien + | Alors je chante l\u2019eau qui goutte. « Plic. Plac. » Elle a pleuré. C\u2019était le pollen, mais elle a pleuré.
> C\u2019est un bon loyer. | C\u2019est cher ! Tu sais combien pèse un couplet, un dimanche soir ?
? Quel couplet as-tu payé, cette semaine ?
« Une fleur éternua / et le printemps recula. » C\u2019est vécu.
> Elle a aimé ? + | Elle a éternué. Deux fois. C\u2019est une ovation.
> C\u2019est court. | C\u2019était une petite semaine.
? Tu es bien, dans ta tourelle ?
Il y a du soleil, une fuite et vingt-six boulettes de papier. C\u2019est le bonheur, avec un seau dessous.
> Lis-moi une boulette. #boulette + | « Heaume, pomme, chrome\u2026 » Non, pas celle-là. Celle-ci : « {nom} est passé. Il faisait beau. » C\u2019est tout. Je l\u2019ai jetée parce qu\u2019elle était trop juste.
> Jette-les. | Elles sont jetées ! C\u2019est leur place ! Elles y sont très heureuses !
= Le masque
? Tu es toujours gai ?
C\u2019est mon métier ! Une plume, un sourire, un accord majeur. Sous la plume, il y a parfois un accord mineur. On ne le joue pas en public.
> Joue-le-moi. #mineur + | *Il pince une corde. Une seule. Elle dure très longtemps.* Voilà. C\u2019était la semaine dernière.
> Garde le sourire. | Il est vissé. Merci de ne pas avoir tourné.
? Et l\u2019accord mineur ?
@mineur Il va mieux. Tu sais ce qu\u2019on fait d\u2019un accord mineur ? On lui en met un majeur juste après. Il n\u2019est pas moins triste. Il est moins seul.
Quel accord mineur ? Regarde ma plume !
> Je reviendrai l\u2019écouter. + | La fenêtre de la tourelle grince. C\u2019est ma sonnette.
> Belle plume. | N\u2019est-ce pas ? Elle me coûte deux couplets par mois !
? Un conseil d\u2019artiste ?
Si ça ne vient pas, marche. Si ça vient, cours. Et si on te demande ce que tu fais, dis : « Je finis. » C\u2019est faux, mais ça rassure.
> Et toi, tu finis ? + | \u2026 Je termine, ça oui. Finir, j\u2019apprends.
> Je m\u2019en souviendrai. | N\u2019en change pas un mot ! \u2026 Si, change « rassure ». Mets « rapièce ». Non. Si !
`
textes7.nine=`
* [neuf] Je ne répète jamais rien. Alors écoute bien, je ne le dirai qu\u2019une fois par personne.
* [gagne] Tu as gagné, je l\u2019ai su avant toi !
* [perdu] Tu as perdu ? Personne ne le sait. \u2026 Enfin, plus maintenant.
* [serie] Trois victoires ! J\u2019ai dit cinq, pour arrondir.
* [longtemps] On disait que tu élevais des chèvres, au loin ! C\u2019est moi qui le disais. J\u2019ai arrêté hier.
* [matin] À huit heures, j\u2019ai déjà quatre nouvelles et deux démentis.
* [soir] Le soir, les draps parlent. Ceux du héraut ronflent.
* [cheval] Il s\u2019appelle comment ? Il est marié ? Il aime l\u2019avoine ? C\u2019est pour un ami.
* [compagnon] {compagnon} m\u2019a tout raconté. Rien qu\u2019avec les yeux.
* [n2] {nom}, toi, je te dis tout. Comme aux autres. Mais avec toi, je m\u2019assieds.
* [n3] Je vais te dire une chose que je n\u2019ai jamais dite. \u2026 Attends. Il faut que je la retrouve. Elle est tout au fond.
~ perrine.oies Il paraît que tu as peur des oies. C\u2019est Perrine. Ce n\u2019est pas moi. C\u2019est moi, après Perrine.
~ goulven Le pêcheur a souri. SOURI. J\u2019étais à quarante mètres, j\u2019ai lâché ma lessive.
~ garde1 Hermine a dormi neuf heures. NEUF. J\u2019ai lavé l\u2019oreiller, je sais de quoi je parle.
= Je ne répète rien
? Quoi de neuf ?
Oh, moi, tu sais, je ne répète rien. Le boulanger dort debout, la s\u0153ur parle à ses casques, et Clarisse siffle dans son bain.
> Vraiment ? #encore + | Je n\u2019en dirai pas plus. Clarisse siffle les FAUTES. Dans son BAIN.
> Ça ne me regarde pas. #sage | \u2026 Ça ne te\u2026 Mais alors, tu le ranges où, ce que tu ne sais pas ?
! Nine ne répète jamais rien. À personne. Plusieurs fois.
? Et sur moi, qu\u2019est-ce qu\u2019on dit ?
Que du bien ! Et un peu de travers. On dit que tu dors en armure. On dit que ton heaume est vide.
> Dis que c\u2019est vrai. #legende + | OH. Oh, tu me laisses faire ? Demain, tu auras vaincu un ours. Avec une cuillère.
> Démens. | Démentir ? Je ne l\u2019ai jamais fait. Ça s\u2019étend comment, un démenti ? À l\u2019envers ?
? L\u2019ours à la cuillère, ça prend ?
@legende C\u2019est devenu DEUX ours. Et une fourchette. Je n\u2019y suis pour rien, c\u2019est la rue du haut, ils exagèrent toujours.
Ça ? Rien. J\u2019ai semé une petite graine de rien. On verra.
> Trois ours. + | Trois. Va pour trois. Mais il faudra marcher un peu plus large des épaules.
> Il faut arrêter. | On n\u2019arrête pas un ours. Ni une rumeur. Surtout une rumeur d\u2019ours.
? [n2] Tu inventes parfois ?
Je repasse. Il y a des nouvelles qui arrivent toutes froissées. Je les rends présentables.
> Tu n\u2019as jamais fait de mal ? #mal + | \u2026 Une fois. J\u2019ai dit que quelqu\u2019un partait. C\u2019était faux. Alors il est parti pour de bon. Depuis, je ne dis que des bêtises qui rendent plus grand.
> C\u2019est un art. | Avec du savon.
! Elle ne lance plus que des rumeurs qui rendent les gens plus grands.
= La petite tunique
? Elle est à qui, la petite tunique ?
Oh, regarde, un oiseau !
> Nine. #tunique + | \u2026 Elle est à moi. J\u2019avais deux ans. Elle était dans le panier, avec moi, au bord du lavoir. C\u2019est tout ce qu\u2019il y avait. Elle, et moi.
> Quel oiseau ? | Un\u2026 bleu. Il est parti. Avec la question.
? Qui t\u2019a trouvée ?
@tunique La vieille Mathurine. Elle lavait. Elle a dit : « Tiens, celle-là n\u2019est pas sale. » Elle m\u2019a gardée. Je lave au même endroit. On ne sait jamais. Si quelqu\u2019un repassait.
Regarde, un autre oiseau !
> Tu poses des questions pour ça. #pourca + | \u2026 Je demande à tout le monde d\u2019où il vient. Tu n\u2019avais pas remarqué ? Un jour, quelqu\u2019un dira la bonne rivière.
> Mathurine était quelqu\u2019un de bien. + | Elle disait : « On n\u2019est pas perdu quand on est propre. » Je n\u2019ai jamais bien compris. Mais je suis très propre.
! Nine a été trouvée à deux ans, près du lavoir.
? [n3] Tu cherches encore la rivière ?
@pourca Moins. L\u2019autre jour, j\u2019ai raconté la ville à une voyageuse. Tout : qui aime qui, qui ronfle, qui fait semblant. Elle m\u2019a dit : « Vous êtes d\u2019ici, vous. » \u2026 J\u2019ai répondu : « Oui. » C\u2019est sorti tout seul.
Un peu. Par habitude. Comme on regarde si on a ses clefs.
> Tu es d\u2019ici. + | Répète-le. Non, attends, j\u2019appelle Bertrande. Bertrande ! Répète-le devant Bertrande !
> Et la tunique ? + | Je la laverai toujours. Mais je ne la mets plus à la fenêtre. Elle n\u2019attend plus personne. Elle sèche.
= Bertrande
? Vous vivez ensemble ?
Elle porte l\u2019eau, je la salis. C\u2019est un mariage d\u2019intérêt. Elle ne parle pas, je complète. À nous deux, on fait une personne qui parle normalement.
> Elle va bien ? #bertrande + | Elle a souri en remplissant un seau chez le forgeron. J\u2019ai compté les seaux. Il en fallait DEUX. Elle en a rempli CINQ.
> Vous vous disputez ? | Une fois par an. Je crie, elle hoche la tête, j\u2019ai tort. C\u2019est rapide.
? Elle et le forgeron ?
@bertrande Je ne dirai RIEN. \u2026 Il a acheté une NAPPE. J\u2019en mourrai. Une nappe à carreaux. Je l\u2019ai lavée. Elle était déjà propre.
Quel forgeron ? Qui a parlé d\u2019un forgeron ? Moi ? Il fait chaud, non ?
> Garde celui-là. #garde + | Le garder ? Pour toujours ? \u2026 D\u2019accord. Pour elle. Mais il va falloir que tu viennes souvent, pour que je puisse ne pas te le dire.
> Dis-le à tout le monde ! | Non. \u2026 Tu as entendu ? J\u2019ai dit « non ». Moi. Je dois m\u2019asseoir.
! Pour Bertrande, Nine garde un secret. Un vrai.
= Le linge parle
? Qu\u2019est-ce que le linge t\u2019apprend ?
Tout ! La manche mordillée : inquiet. Le mouchoir plié en huit : amoureux. La chaussette seule : chevalier.
> Et mes affaires à moi ? #affaires + | Tes cols sont usés devant. Tu baisses la tête quand on te félicite. Il ne faut pas.
> C\u2019est effrayant. | C\u2019est propre.
? Et cette semaine ?
@affaires Ton col est moins usé. Tu commences à relever la tête. J\u2019ai mis un peu d\u2019amidon, pour t\u2019aider.
Tu as mangé une tarte aux prunes. Mardi. Debout. Tu regardais ailleurs.
> Merci, Nine. + | De rien. Ça, tu vois, je ne l\u2019ai dit à personne. On garde les bonnes choses au frais.
> Je vais laver moi-même. | Sacrilège ! \u2026 Tu ne sais même pas qu\u2019on lave les secrets à l\u2019eau froide.
? Le linge ment, parfois ?
Jamais. Les gens, oui. Une chemise, non. C\u2019est pour ça que je préfère les chemises.
> Tu m\u2019apprends à lire ? #lire + | Alors, première leçon : un bouton recousu à la va-vite, c\u2019est quelqu\u2019un qui vit seul. Deuxième leçon : invite-le à dîner.
> Moi, je préfère les gens. | Moi aussi. Ne le dis pas aux chemises.
`
//@@
