// Les Heaumes : 12 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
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
//@@
