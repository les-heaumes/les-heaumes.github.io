// Les Heaumes : 8 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ archerie.js
'use strict'
const archerie12={dessins:{},plumes:{},ordre:[],fleches:[],main:-.095,LONG:.98,max:84}
{
 const A=archerie12,N=26,C0=-.045
 const OR=0xf0b445,CORNE=0xf2e2bd,ENCRE=0x2a1d1c
 const courbe=(D,b)=>{const Y=new Float32Array(N+1),Z=new Float32Array(N+1),F=new Float32Array(N+1);let y=0,z=0;for(let i=0;i<=N;i++){const u=i/N,f=F[i]=D.repos(u)+b*u*(1.75-.75*u);if(i){const m=(f+F[i-1])/2;y+=cos(m)*D.S/N;z+=sin(m)*D.S/N}Y[i]=y;Z[i]=z}return {Y,Z,F}}
 const lis=(L,u)=>{const x=clamp(u)*N,i=min(N-1,floor(x));return mix(L[i],L[i+1],x-i)}
 const regler=D=>{const r=courbe(D,0),h=lis(r.Y,D.coche),z0=lis(r.Z,D.coche);D.vide=z0;D.fond=D.vide+D.allonge;D.table=Array.from({length:33},(_,i)=>{const zn=z0+D.allonge*i/32;let a=0,b=2.6;for(let k=0;k<22;k++){const m=(a+b)/2,q=courbe(D,m);hypot(lis(q.Y,D.coche),zn-lis(q.Z,D.coche))>h?a=m:b=m}return (a+b)/2})}
 const ploie=(D,e)=>courbe(D,e<=0?D.table[0]:lis2(D.table,e)),lis2=(L,e)=>{const x=clamp(e)*(L.length-1),i=min(L.length-2,floor(x));return mix(L[i],L[i+1],x-i)}
 const pose=(D,q,x,y,z,nx,ny,nz,o)=>{const s=y-C0,g=s<0?-1:1,u=abs(s)/D.S,k=min(1,u),f=lis(q.F,k),plus=(u-k)*D.S,c=cos(f),i=sin(f),Y=lis(q.Y,k)+plus*c-z*i,Z=lis(q.Z,k)+plus*i+z*c;o[0]=x;o[1]=C0+g*Y;o[2]=Z;o[3]=nx;o[4]=ny*c-g*nz*i;o[5]=g*ny*i+nz*c;return o}
 const sorti=[0,0,0,0,0,0]
 let fin=1;const pans=n=>max(6,Math.round(n*fin))
 const serre9=L=>{if(fin<1)return L;const O=[];for(let i=0;i<L.length-1;i++){const p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(L.length-1,i+2)];for(let k=0;k<4;k++){const x=k/4,m0=(r[0]-p[0])/2,m1=(s[0]-q[0])/2;O.push([(2*x**3-3*x*x+1)*q[0]+(x**3-2*x*x+x)*m0+(3*x*x-2*x**3)*r[0]+(x**3-x*x)*m1,mix(q[1],r[1],x)])}}O.push(L.at(-1));return O}
 const branches=(M,D,prof0,c,{n=12,sz=.60,couche=3}={},prof=serre9(prof0))=>M.lathe(0,C0,0,[...prof.slice().reverse().map(([r,u])=>[r,-u*D.S]),...prof.map(([r,u])=>[r,u*D.S])],c,couche,pans(n),{sz})
 const peins=(M,de,fn)=>{const k=new T.Color();for(let i=de;i<M.n;i++){const j=i*3,c=fn((M.P[j+1]-C0),M.P[j],M.P[j+2],M.N[j+2],M.N[j]);if(c!==null&&c!==undefined){k.setHex(c);M.K[j]=k.r;M.K[j+1]=k.g;M.K[j+2]=k.b}}}
 const bague=(M,s,r,c=OR,e=.012,n=12,sz=.74)=>M.lathe(0,C0+s,0,[[r*.92,-e],[r,-e*.55],[r*1.03,0],[r,e*.55],[r*.92,e]].filter((_,i)=>fin===1||i%2===0),c,0,pans(n),{sz})
 const poignee=(M,c,r=.029,tours=9)=>{
  tours=Math.round(tours*fin);const a=-.172,b=.012,L=[];for(let i=0;i<=tours*2;i++)L.push([r*(i%2?1.05:.97),a+(b-a)*i/(tours*2)-C0]);M.lathe(0,C0,0,L,c,9,pans(14),{sz:.80});for(const y of [a,b])bague(M,y-C0,r*1.18);M.box(-.020,.004,-.004,.034,.014,.036,CORNE,0)}
 const cornes=(M,D,c=CORNE,l=.052)=>{for(const g of [-1,1])M.at(0,C0+g*D.S*.985,0,0,()=>{M.lathe(0,0,0,[[.0125,-.030],[.0150,-.022],[.0135,.004],[.0105,.018],[0,l]],c,0,pans(9));M.lathe(0,-.014,0,[[.0150,-.005],[.0185,0],[.0150,.005]],OR,0,pans(9))},g<0?{rz:PI}:{})}
 const D9=(k,o)=>{A.dessins[k]={k,S:.78,coche:.985,allonge:.745,repos:u=>.37*u,...o};A.ordre.push(k);regler(A.dessins[k])}
 D9('if',{nom:'L\u2019Arc d\u2019if',dit:'Le bois d\u2019une vieille haie. Deux teintes, aucune dorure.',S:.82,bati(M,D){
  branches(M,D,[[.026,.10],[.0255,.26],[.0225,.48],[.0185,.70],[.0135,.90],[.0095,.985]],0x9a4f24,{n:14,sz:.80});peins(M,0,(s,x,z,nz)=>nz<-.18?0xefd49a:nz<.05?0xc98d50:0x9a4f24);poignee(M,0x2f6b46);cornes(M,D);for(const s of [-1,1])for(const u of [.30,.335,.37])bague(M,s*u*D.S,.0265-.004*(u-.3)*10,0x6a3318,.005)}})
 D9('corne',{nom:'La Corne de bélier',dit:'Court et nerveux. Ses bouts se recourbent comme deux cornes.',S:.70,allonge:.735,repos:u=>1.30*u-2.15*ease((u-.60)/.42),bati(M,D){
  branches(M,D,[[.030,.10],[.034,.22],[.035,.40],[.030,.58],[.021,.74],[.0155,.88],[.0125,.985]],0xb5302a,{n:14,sz:.46});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.62?(floor(u*38)%2?0x4a3226:CORNE):nz>.62?0x3a2620:abs(x)<.0055&&nz<0?0xf4c65a:0xb5302a});poignee(M,0x3b2a26,.031);cornes(M,D,0x4a3226,.040);for(const s of [-1,1]){bague(M,s*.60*D.S,.032,OR,.012,14,.52);bague(M,s*.215*D.S,.037,OR,.010,14,.50)}}})
 D9('lierre',{nom:'Le Lierre',dit:'Une tige a grimpé dessus. Personne n\u2019a eu le c\u0153ur de l\u2019ôter.',S:.80,bati(M,D){
  branches(M,D,[[.0245,.10],[.024,.28],[.0215,.50],[.0175,.72],[.013,.90],[.009,.985]],0x8a6a3e,{n:12,sz:.84});poignee(M,0x6a4426);cornes(M,D,0xd9c08a);const g=dice(77)
  for(const s of [-1,1]){const P=[],de=fin<1?6:3;for(let i=0;i<=40;i++){const u=.21+.72*i/40,a=i*.52+(s<0?1.4:0),r=mix(.031,.016,(u-.2)/.75);P.push([r*sin(a),C0+s*u*D.S,r*.9*cos(a)])}M.strand(fin<1?P.filter((_,i)=>i%2===0):P,u=>.0062*(1-.45*u),0x5a7a34,0,fin<1?3:5)
   for(let i=2;i<40;i+=de){const [x,y,z]=P[i],a=i*.52+(s<0?1.4:0),q=.034*(1-.35*i/40)*g(.85,1.2),c=[0x3f8a3a,0x5aa646,0x2f7238][floor(g(3))];M.at(x*1.15,y,z*1.15,a,()=>{const L=[[0,-.35],[.62,-.55],[.95,-.05],[.50,.18],[.42,.62],[0,1.05],[-.42,.62],[-.50,.18],[-.95,-.05],[-.62,-.55]].map(([u,v])=>[u*q,v*q,.006+.18*q*abs(u)]);M.sheet(L,c,0)},{rz:s*(.5+g(-.4,.4)),rx:-.25});if(i%9===2)for(const k of [0,1,2])M.ball(x*1.5+.008*k,y+.012*k,z*1.5,.0082,.0082,.0082,0xf0b445,0,6)}}}})
 D9('lune',{nom:'La Lune claire',dit:'On l\u2019a peint une nuit sans dormir. Un croissant à chaque bout.',S:.76,repos:u=>.72*u-.72*ease((u-.64)/.40),bati(M,D){
  branches(M,D,[[.027,.10],[.029,.24],[.0285,.44],[.024,.64],[.0175,.82],[.0125,.985]],0x24357c,{n:14,sz:.52});peins(M,0,(s,x,z,nz)=>nz>.2?0x18224f:abs(s)/D.S>.86?0x3f57ad:null);poignee(M,0xdfe6f2,.030);const g=dice(31)
  for(const s of [-1,1]){M.at(0,C0+s*D.S*.985,0,0,()=>{const L=[];for(let i=0;i<=12;i++){const a=-2.2+4.4*i/12;L.push([.050*sin(a),.050-.050*cos(a)])}for(let i=0;i<12;i++){const [a,b]=[L[i],L[i+1]],w=x=>.0032+.017*sin(PI*clamp(x/12)),k=(q,x)=>{const r=hypot(q[0],q[1]-.050)||1;return [q[0]*(1-w(x)/r),.050+(q[1]-.050)*(1-w(x)/r)]},A1=k(a,i),B1=k(b,i+1);for(const f of [-.007,.007])M.sheet([[a[0],a[1],f],[b[0],b[1],f],[B1[0],B1[1],f],[A1[0],A1[1],f]],0xe9eef8,0,{glow:.18})}M.lathe(0,-.012,0,[[.0135,-.012],[.0175,0],[.0135,.010]],0xe9eef8,0,10)},s<0?{rz:PI}:{})
   for(let i=0;i<9;i++){const u=.24+.066*i,x=(i%2?1:-1)*g(.004,.013),q=g(.0055,.0095),y=C0+s*u*D.S;for(const k of [0,1])M.sheet([[x-q*(k?.28:1),y,-.0175],[x,y+q*(k?1:.28),-.0178],[x+q*(k?.28:1),y,-.0175],[x,y-q*(k?1:.28),-.0178]],0xf4f7ff,0,{glow:.45})}}}})
 D9('paon',{nom:'La Roue du paon',dit:'Trois plumes à chaque bout. Il ne passe pas inaperçu.',S:.78,bati(M,D){
  branches(M,D,[[.0255,.10],[.025,.28],[.0225,.50],[.018,.72],[.0135,.90],[.0095,.985]],0x11807e,{n:12,sz:.74});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return floor(u*24)%4===0&&u>.2?OR:nz<-.3?0x1fa39a:null});poignee(M,0x2b3f9c);cornes(M,D,OR,.030)
  for(const s of [-1,1])for(const k of [-1,0,1])M.at(k*.012,C0+s*D.S*.99,.004,0,()=>{const l=k?.150:.185,w=.026,P=(u,c)=>[c*w*sin(PI*clamp(.06+u*.90))**.7*(.45+.75*u),u*l,.012*sin(u*2.4)];for(const q of [-1,1])for(let i=0;i<6;i++)M.sheet([P(i/6,0),P(i/6,q),P((i+1)/6,q),P((i+1)/6,0)],i%2?0x1c9a72:0x2fb88a,0);for(const [r,c,z] of [[.0165,OR,.004],[.0115,0x19b5c2,.007],[.0066,0x233a9a,.010]])for(const f of [-1,1])M.lathe(0,l*.76,f*z+.012*sin(1.8),[[r,0],[0,.0006]],c,0,12,{rx:f*PI/2,sz:1.25});M.strand([[0,-.02,0],[0,l*.72,.012]],()=>.0032,0xf0e2b0,0,4)},{rz:(s<0?PI:0)+s*k*-.42})}})
 D9('soleil',{nom:'Le Grand soleil',dit:'Le plus bel arc de la ville. Il ne se vend pas : il se gagne.',S:.77,repos:u=>.95*u-1.25*ease((u-.62)/.42),bati(M,D){
  branches(M,D,[[.029,.12],[.032,.26],[.0315,.44],[.026,.62],[.0185,.80],[.0135,.985]],0xf5ab39,{n:14,sz:.50,couche:0});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.30&&u<.80&&abs(x)<.010*(1-(u-.3))&&nz<-.2?0xc8342a:null});poignee(M,0xb02a26,.031)
  M.at(0,C0+.118,0,0,()=>{for(const f of [-1,1]){M.lathe(0,0,f*.020,[[.034,0],[.030,.007],[0,.011]],0xffd05c,0,18,{rx:f*PI/2});for(let i=0;i<12;i++){const a=i*tau/12,l=i%2?.066:.082,w=.010;M.sheet([[.034*sin(a)-w*cos(a),.034*cos(a)+w*sin(a),f*.020],[l*sin(a),l*cos(a),f*.022],[.034*sin(a)+w*cos(a),.034*cos(a)-w*sin(a),f*.020]],i%2?0xe8892a:0xf5ab39,0)}}})
  for(const s of [-1,1])M.at(0,C0+s*D.S*.98,0,0,()=>{for(const [k,l,c] of [[-1,.062,0xe8892a],[1,.062,0xe8892a],[0,.092,0xffd05c]])M.sheet([[-.013+k*.006,-.01,0],[k*.026-.004,l*.5,.004],[k*.030,l,0],[k*.012+.010,l*.42,-.004],[.013+k*.006,-.01,0]],c,0);M.lathe(0,-.012,0,[[.0145,-.012],[.0195,0],[.0145,.010]],0xf5ab39,0,10)},s<0?{rz:PI}:{});for(const s of [-1,1]){bague(M,s*.275*D.S,.034,0xb02a26,.007,14,.52);bague(M,s*.82*D.S,.0205,0xb02a26,.007,12,.60)}}})
 const droit=(D,leger)=>{const k=leger?'esquisse':'masse';if(!D[k]){const M=new Mason();fin=leger?.55:1;D.bati(M,D);fin=1;D[k]=M}return D[k]}
 for(const k of A.ordre)A.dessins[k].forme=(M,e=0,leger=false)=>{
  const D=A.dessins[k],G=droit(D,leger),q=ploie(D,e),n0=M.n,m=M.m,r=1/M.s;while(M.n+G.n+40>=M.cap)M.grow()
  for(let i=0;i<G.n;i++){const j=i*3,n=M.n++*3,[x,y,z,a,b,c]=pose(D,q,G.P[j],G.P[j+1],G.P[j+2],G.N[j],G.N[j+1],G.N[j+2],sorti);M.P[n]=m[0]*x+m[1]*y+m[2]*z+m[3];M.P[n+1]=m[4]*x+m[5]*y+m[6]*z+m[7];M.P[n+2]=m[8]*x+m[9]*y+m[10]*z+m[11];M.N[n]=(m[0]*a+m[1]*b+m[2]*c)*r;M.N[n+1]=(m[4]*a+m[5]*b+m[6]*c)*r;M.N[n+2]=(m[8]*a+m[9]*b+m[10]*c)*r;for(let l=0;l<3;l++){M.K[n+l]=G.K[j+l];M.U[n+l]=G.U[j+l]}M.F[n/3*2]=G.F[i*2];M.F[n/3*2+1]=G.F[i*2+1]}
  for(const i of G.idx)M.idx.push(i+n0);const h=lis(q.Y,D.coche),z=lis(q.Z,D.coche);M.strand([[0,C0+h,z],[0,C0-h,z]],()=>.0052,0xf6ead0,0,4)}
 const colle=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n if(gl_Position.w>.02&&gl_Position.z<-gl_Position.w)gl_Position.z=-gl_Position.w*.99999;')}
 let tenue9=null,trait9=null;A.matiere=(trait=false)=>{if(!layered)return stoneWork??=cityMaterial();if(trait?trait9:tenue9)return trait?trait9:tenue9;const m=cityMaterial(),avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1};if(trait)colle(s)};if(trait)m.customProgramCacheKey=()=>'heaumebourg-trait';return trait?trait9=m:tenue9=m}
 const SC=A.fils=7,GARNI=[0,0,1,1,1,0,0],ZB=V(),XB=V(),YB=V(),Mb=new T.Matrix4()
 A.Arc=class{
  constructor(k,taille=1){
   const D=this.D=A.dessins[k]||A.dessins.if,G=droit(D,taille<1),M=new Mason();this.k=D.k;this.taille=taille;this.e=-1;this.choc=0;this.temps=9
   while(M.cap<=G.n+SC*5+4)M.grow();for(const c of 'PNKUF'){M[c].set(G[c].subarray(0,G.n*(c==='F'?2:3)))}M.n=G.n;M.idx=[...G.idx];this.n=G.n
   this.fil=M.n;for(let i=0;i<SC;i++){M.color(GARNI[i]?0xb8402f:0xf6ead0);for(let j=0;j<=4;j++)M.vert(0,0,0,0,0,1,j/4,i,0)}for(let i=0;i<SC-1;i++)for(let j=0;j<4;j++){const a=this.fil+i*5+j,b=a+5;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
   this.P0=M.P.slice(0,G.n*3);this.N0=M.N.slice(0,G.n*3);this.g=new T.Group();this.m=M.build(this.g,{receive:false,material:A.matiere()});this.m.frustumCulled=false;this.m.geometry.attributes.position.setUsage?.(T.DynamicDrawUsage);this.m.geometry.attributes.normal.setUsage?.(T.DynamicDrawUsage)
   this.g.matrixAutoUpdate=false;this.g.userData.q='tir';town.add(this.g);this.coche=V();this.tire(0)
  }
  tire(e,d=0){
   this.temps+=d;const v=this.temps<.5?.030*this.choc*sin(this.temps*88)*Math.exp(-this.temps*9):0;if(abs(e-this.e)<.0015&&!v&&!this.v)return;this.e=e;this.v=v
   const D=this.D,q=ploie(D,e),P=this.m.geometry.attributes.position.array,N9=this.m.geometry.attributes.normal.array,P0=this.P0,N0=this.N0
   for(let i=0;i<this.n;i++){const j=i*3,o=pose(D,q,P0[j],P0[j+1],P0[j+2],N0[j],N0[j+1],N0[j+2],sorti);P[j]=o[0];P[j+1]=o[1];P[j+2]=o[2];N9[j]=o[3];N9[j+1]=o[4];N9[j+2]=o[5]}
   const h=lis(q.Y,D.coche),zt=lis(q.Z,D.coche),zn=(e>.004?D.vide+D.allonge*e:zt)+v;this.coche.set(0,0,zn);const L=[[C0+h,zt],[.092,mix(zn,zt,.092/(C0+h))],[.084,mix(zn,zt,.084/(C0+h))],[0,zn],[-.084,mix(zn,zt,.084/(h-C0))],[-.092,mix(zn,zt,.092/(h-C0))],[C0-h,zt]]
   for(let i=0;i<SC;i++)for(let j=0;j<=4;j++){const a=j*PI/2,r=GARNI[i]?.0068:.0046,o=(this.fil+i*5+j)*3;P[o]=r*sin(a);P[o+1]=L[i][0];P[o+2]=L[i][1]+r*cos(a);N9[o]=sin(a);N9[o+1]=0;N9[o+2]=cos(a)}
   this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=true
  }
  lache(){this.choc=clamp(this.e,.2,1);this.temps=0}
  vise(x,y,z,dx,dy,dz,penche=0){
   ZB.set(-dx,-dy,-dz).normalize();XB.set(ZB.z,0,-ZB.x).normalize();YB.crossVectors(ZB,XB);if(penche){const c=cos(penche),s=sin(penche),a=XB.x,b=XB.y,e=XB.z;XB.set(a*c+YB.x*s,b*c+YB.y*s,e*c+YB.z*s);YB.set(YB.x*c-a*s,YB.y*c-b*s,YB.z*c-e*s)}
   Mb.makeBasis(XB,YB,ZB);Mb.scale(ZB.setScalar(this.taille));Mb.setPosition(x,y,z);this.g.matrix.copy(Mb);this.g.matrixWorldNeedsUpdate=true
  }
  point(o,y,z){return o.set(0,y,z).applyMatrix4(this.g.matrix)}
  finit(){town.remove(this.g);this.m.geometry.dispose()}
 }
 const long3=(x,y,z)=>hypot(x,y,z)||1,uni3=v=>{const l=long3(...v);return v.map(x=>x/l)},vec3=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
 const lame9=(M,P,N,ra,rb,c,{a0=0,a1=tau,nu=9,nv=14,plein=true}={})=>{const U=plein?[0,.05,.13,.26,.5,.74,.87,.95,1]:[0,.07,.2,.4,.6,.8,.93,1],E=plein?[0,.70,.95,1.02,1,1.02,.99,.74,0]:[.93,1,1,1,1,1,1.03,.95],K=plein?[.5,.62,.9,1,1,1,.96,.7,.5]:[.55,.95,1,1,1,1,1,.6]
  M.patch((x,v,i,j)=>{const u=U[i],p=P(u),q0=P(max(0,u-.03)),q1=P(min(1,u+.03)),t9=uni3(q1.map((w,k)=>w-q0[k])),n0=N(u),d=n0[0]*t9[0]+n0[1]*t9[1]+n0[2]*t9[2],n=uni3(n0.map((w,k)=>w-d*t9[k])),b=vec3(t9,n),w=a0+(a1-a0)*v,bord=!plein&&(j===0||j===nv)?.94:1,A9=ra(u)*E[i]*cos(w)*bord,B9=rb(u)*E[i]*sin(w)*bord;return [p[0]+n[0]*A9+b[0]*B9,p[1]+n[1]*A9+b[1]*B9,p[2]+n[2]*A9+b[2]*B9,K[i]*(bord<1?.6:1)]},U.length-1,nv,c,{out:P(.5)})}
 const ligne3=(...L)=>u=>{const x=clamp(u)*(L.length-1),i=min(L.length-2,floor(x)),k=x-i,a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)];return b.map((_,m)=>.5*(2*b[m]+(c[m]-a[m])*k+(2*a[m]-5*b[m]+4*c[m]-d[m])*k*k+(3*b[m]-a[m]-3*c[m]+d[m])*k*k*k))}
 const versY=d=>{const [x,y,z]=uni3(d);return [atan2(x,z),Math.acos(clamp(y,-1,1))]}
 const manche9=(M,W,d,k)=>{const h=hue,[ry,rx]=versY(d);M.at(...W,ry,()=>{M.tube([[.046,-.040,.5],[.061,-.031,.9],[.069,-.014,1.1],[.068,.004,1.],[.058,.016,.6]],h.leather,{n:24});M.tube([[.058,.012,.5],[.073,.026,.9],[.0775,.110],[.0845,.300],[.0850,.560],[.083,1.05]],h.metal,{n:28})
   M.tube([[.068,.008,.55],[.0805,.012,1.],[.0868,.027,1.14],[.0838,.043,1.02],[.0730,.048,.55]],h.trim,{n:28});for(const a of [.3,.3+PI])M.stud(.0775*sin(a),.105,-.0775*cos(a),.0125,h.gold,.7,10)},{rx,s:k})}
 const tient9=M=>{const h=hue,tour=(y,R)=>f=>[-R*sin(f),y,R*cos(f)],arc=(y,R,f0,f1)=>u=>tour(y,R)(mix(f0,f1,u)),dehors=(f0,f1)=>u=>{const f=mix(f0,f1,u);return [-sin(f),0,cos(f)]};M.on('fistL')
  for(let i=0;i<4;i++){const y=.053-i*.0372,g=[1,1.05,1.02,.92][i],R=.0465,L=[[1.02,2.30,h.leather],[2.14,3.38,h.leather],[3.22,4.40*(i===3?.97:1),h.leather]];for(const [f0,f1,c] of L)lame9(M,arc(y,R,f0,f1),dehors(f0,f1),()=>.0172*g,()=>.0186*g,c,{nv:12});}
  const W=[-.082,-.014,.146],P=ligne3([.006,-.003,.052],[-.034,-.006,.094],W),N=()=>[-.80,.34,-.22];lame9(M,P,N,u=>mix(.040,.050,u),u=>mix(.074,.056,u),h.leather,{nv:16})
  const dos=ligne3([-.048,-.002,.006],[-.054,-.004,.052],[-.068,-.010,.100],[-.086,-.014,.142]);lame9(M,u=>dos(.10+.80*u),N,()=>.033,()=>.073,h.trim,{a0:-1.50,a1:1.50,plein:false,nv:14});lame9(M,u=>dos(.18+.64*u),N,()=>.040,()=>.066,h.metal,{a0:-1.22,a1:1.22,plein:false,nv:14});{const q=dos(.5),n=uni3(N());M.stud(q[0]+n[0]*.040,q[1]+n[1]*.040,q[2]+n[2]*.040,.0125,h.gold,.8,10)}
  lame9(M,ligne3([-.006,.050,.100],[.026,.052,.080],[.047,.050,.046]),()=>[.72,.60,.34],u=>mix(.021,.018,u),()=>.021,h.leather,{nv:12});lame9(M,ligne3([.044,.050,.054],[.056,.044,.022],[.054,.034,-.012]),()=>[.92,.36,.10],u=>mix(.0180,.0155,u),()=>.0195,h.leather,{nv:12})
  manche9(M,W,[-.56,-.10,.82],1)}
 const tire9=M=>{const h=hue;M.on('fistR');for(const [i,y] of [[0,.0345],[1,-.0345],[2,-.0705],[3,-.1040]]){const petit=i===3,k=petit?.90:1,C9=petit?ligne3([.086,y*.88,.078],[.084,y*.95,.034],[.062,y,.004],[.036,y,.014],[.026,y+.002,.048],[.040,y+.004,.070]):ligne3([.086,y*.84,.080],[.086,y*.92,.030],[.058,y,-.014],[.022,y,-.0300],[-.0140,y,-.0230],[-.0290,y,.0040],[-.0240,y,.0260]),dehors=u=>{const p=C9(u);return [p[0]-.018,0,p[2]-.034]}
   for(const [de,a9,c,r] of [[0,.44,h.leather,.0184],[.33,.72,h.leather,.0178],[.61,1,h.leather,.0168]])lame9(M,u=>C9(mix(de,a9,u)),u=>dehors(mix(de,a9,u)),()=>r*k,()=>(r+.0010)*k,c,{nv:12});}
  const W=[.092,-.046,.206],P=ligne3([.070,-.030,.070],[.082,-.036,.130],W),N=()=>[.92,.14,-.10];lame9(M,P,N,u=>mix(.034,.046,u),u=>mix(.078,.055,u),h.leather,{nv:16});const dos=ligne3([.092,-.028,.062],[.104,-.032,.108],[.112,-.038,.152],[.108,-.044,.196]);lame9(M,u=>dos(.08+.82*u),N,()=>.026,()=>.078,h.trim,{a0:-1.50,a1:1.50,plein:false,nv:14});lame9(M,u=>dos(.16+.66*u),N,()=>.033,()=>.070,h.metal,{a0:-1.22,a1:1.22,plein:false,nv:14});{const q=dos(.5),n=uni3(N());M.stud(q[0]+n[0]*.033,q[1]+n[1]*.033,q[2]+n[2]*.033,.0125,h.gold,.8,10)}
  {const P9=ligne3([.074,.034,.150],[.058,.040,.112],[.040,.032,.086],[.016,.014,.074],[-.002,.000,.070]);for(const [de,a9,c,r] of [[0,.60,h.leather,.0200],[.48,1,h.leather,.0184]])lame9(M,u=>P9(mix(de,a9,u)),()=>[-.25,.90,.34],()=>r,()=>r+.0012,c,{nv:12})}
  manche9(M,W,[.05,-.30,.95],1)}
 A.gantelets=k=>{const M=new Smith();(k==='tient'?tient9:tire9)(M);return M.suitGeometry()}
 const NUES={tient:{gauche:true,geste:'manche',paume:[.87,0,.50],bras:[-.50,-.17,.85]},tire:{gauche:false,geste:'crochet',paume:[-1,0,-.10],bras:[.12,-.27,.955]}};let nu9=null
 const avantBras=()=>{if(nu9)return nu9;const g=new T.LatheGeometry([[.001,-.046],[.034,-.042],[.054,-.028],[.0655,-.006],[.0690,.020],[.0740,.070],[.0830,.150],[.0905,.250],[.0935,.360],[.0915,.500],[.0880,.700],[.0880,1.10]].map(([r,y])=>new T.Vector2(r,y)),28);g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));return nu9=g}
 A.nues=(p,nom,peau,cuir)=>{const H=typeof mains27==='object'?mains27:null,fin=typeof paumes27==='object'?paumes27.fin:0;if(!H?.faire||!H.empoigner||!p?.nippes||p.nippes.gants||!H.pret(fin))return null
  const q9=NUES[nom],f=q9.gauche?-1:1,g=new T.Group(),m=H.faire(q9.gauche,peau,fin),c=H.creux[q9.geste],Q=new T.Quaternion(),b=new T.Group(),b9=new T.Mesh(avantBras(),peau),lien=typeof gantelet27==='object'?gantelet27.bracelet(p):null
  H.empoigner(f,V(0,1,0),V(...q9.paume).normalize(),0,Q);m.quaternion.copy(Q);m.position.set(-c[0]*f,-c[1],-c[2]).applyQuaternion(Q);H.plier(m,q9.geste);b.position.set(0,.138,-.002).applyQuaternion(Q).add(m.position);b.quaternion.setFromUnitVectors(V(0,1,0),V(...q9.bras).normalize());b.add(b9);if(lien){lien.material=cuir;b.add(lien)}g.add(m,b);g.main=m;return g}
 const loupe9={value:1},contre=m=>{const avant=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>(k0?.call(m)||'')+'-vue12';m.onBeforeCompile=s=>{avant?.(s);s.uniforms.uLoupe12=loupe9;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uLoupe12;').replace('#include <project_vertex>','#include <project_vertex>\n gl_Position.xy*=uLoupe12;gl_Position.z=-gl_Position.w+(gl_Position.z+gl_Position.w)*.05;')};return m}
 const mains9=new Map();let bois9=null;A.loupe=loupe9
 A.Vue=class{
  constructor(k,plume,corps){
   this.g=new T.Group();this.g.userData.q='tir';this.g.userData.vivant=true;this.g.matrixAutoUpdate=false;this.g.visible=false;world.add(this.g)
   const arc=this.arc=new A.Arc(k);town.remove(arc.g);this.g.add(arc.g);bois9??=contre(layered?(()=>{const m=cityMaterial(),av=m.onBeforeCompile;m.onBeforeCompile=s=>{av(s);s.uniforms.uAbri={value:1}};return m})():cityMaterial());arc.m.material=bois9;arc.m.castShadow=false;for(let i=0;i<arc.n;i++)arc.P0[i*3]*=1.22
   const p9=A.plumes[plume]||A.plumes.ecarlate;this.f=new T.Group();this.g.add(this.f);const pl=c=>contre(new T.MeshLambertMaterial({vertexColors:true,color:c}));this.pl=[pl(p9.a),pl(p9.b)]
   for(const [g,m] of [[futBois(),bois9],[vane([0,tau/3]),this.pl[0]],[vane([-tau/3]),this.pl[1]]])this.f.add(new T.Mesh(g,m))
   let u=null;corps?.root.traverse(m=>{if(!u&&m.isMesh&&m.material?.userData?.suit)u=m.material.userData});this.peau=typeof suitMaterial==='function'&&!R.software?contre(suitMaterial(u?{palette:u.palette,motif:u.motif}:undefined)):new T.MeshLambertMaterial({color:0x8fa6c8})
   this.chair=corps?.nippes&&corps.skinMat&&!R.software?(()=>{const m=new T.MeshPhongMaterial({color:corps.skinMat.color.getHex(),vertexColors:true,specular:0});m.customProgramCacheKey=()=>'peau';m.onBeforeCompile=s=>teint.eclairer(s);return contre(m)})():null
   for(const n of ['tient','tire']){let v=this.chair&&A.nues(corps,n,this.chair,this.peau);if(!v){let g=mains9.get(n);if(!g)mains9.set(n,g=A.gantelets(n));v=new T.Mesh(g,this.peau)}this[n]=v;this.g.add(v)}
   this.g.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;m.renderOrder=20}});this.k=0;this.x={T:null}}
  pose({k,e,d,fov,aspect,mx=0,my=0,fleche=true,prend=1}){
   const o=ease(clamp(k));this.g.visible=k>.004;if(!this.g.visible)return;const s9=clamp((aspect-.5)/.8),V9=mix(74,52,s9);loupe9.value=Math.tan(fov*PI/360)/Math.tan(V9*PI/360)
   const S9=mix(.88,1.0,s9),D9=this.arc.D,penche=mix(.34,.62,s9),zN=-mix(.64,.60,s9),x0=mix(-.034,-.078,s9)+mx,y0=mix(-.275,-.256,s9)+my-.70*(1-o)-.020*(1-e);this.arc.tire(e,d)
   const L=D9.vide+D9.allonge,z0=zN-L*S9
   this.arc.taille=S9;const M4=this.M4??=new T.Matrix4(),E4=this.E4??=new T.Euler(),Q4=this.Q4??=new T.Quaternion(),v=this.v??=V(),q=this.q??=V();E4.set(-.62*(1-o),.10*(1-o),penche+.35*(1-o));Q4.setFromEuler(E4);M4.compose(v.set(x0,y0,z0),Q4,q.setScalar(S9));this.arc.g.matrix.copy(M4);this.arc.g.matrixWorldNeedsUpdate=true
   const zc=this.arc.coche.z;if(prend>=.98)this.recul=zc
   for(const [m,y,z] of [[this.tient,A.main,0],[this.tire,0,prend<.98?mix((this.recul??zc)+.10,zc,prend):zc]]){m.matrixAutoUpdate=false;m.matrix.copy(M4).multiply((this.M6??=new T.Matrix4()).makeTranslation(prend<1&&m===this.tire?.10*(1-prend):0,y+(prend<1&&m===this.tire?-.12*(1-prend):0),z));m.matrixWorldNeedsUpdate=true}
   if(this.tire.main)mains27.plier(this.tire.main,prend>.5?'crochet':'ouvre',1-Math.exp(-d*22))
   this.f.visible=fleche;this.f.matrixAutoUpdate=false;this.f.matrix.copy(M4).multiply(this.M6.makeTranslation(0,0,zc-L9));this.f.matrixWorldNeedsUpdate=true}
  suis(cam){cam.updateMatrixWorld();this.g.matrix.copy(cam.matrixWorld);this.g.matrixWorldNeedsUpdate=true}
  finit(){world.remove(this.g);this.arc.m.geometry.dispose();for(const v of [this.tient,this.tire])v.main?.skeleton.dispose();for(const m of [...this.pl,this.peau,this.chair])m?.dispose();for(const m of this.f.children)m.geometry.dispose()}
 }
 const PL=(k,nom,a,b)=>A.plumes[k]={k,nom,a,b}
 PL('ecarlate','Écarlate',0xe0342c,0xfff0d2);PL('azur','Azur',0x2f6fd6,0xf6f0e2);PL('safran','Safran',0xf5b52e,0x7a3a1c);PL('menthe','Menthe',0x35b58a,0xfdf4dc);PL('prune','Prune',0x8a3fa8,0xf3d9f0);PL('neige','Neige',0xf7f4ec,0xc8342a)
 let bois=null,plume=null,coq=null,eclats=null;const L9=A.LONG,I4=new T.Matrix4(),nul=new T.Matrix4().makeScale(0,0,0),kc=new T.Color(),DB=V(),PB=V(),QB=new T.Quaternion()
 const futBois=()=>{const M=new Mason();M.lathe(0,0,L9*.5,[[.0140,-L9*.5+.055],[.0152,-L9*.2],[.0152,L9*.2],[.0130,L9*.5]],0xd9ab6c,3,10,{rx:PI/2});M.lathe(0,0,.058,[[0,-.058],[.0085,-.040],[.0205,-.006],[.0150,.006],[.0165,.026]],0x9aa9bd,0,8,{rx:PI/2});M.lathe(0,0,L9-.006,[[.0118,-.020],[.0165,-.014],[.0160,.010],[.0085,.016]],0xfff1d0,0,7,{rx:PI/2});for(const z of [.090,L9-.235,L9-.045])M.lathe(0,0,z,[[.0132,-.012],[.0165,0],[.0132,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 const vane=liste=>{const g=new T.BufferGeometry(),P=[],N9=[],K=[],I=[],n=10;for(const a of liste){const s=sin(a),c=cos(a);for(const f of [1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const u=i/n,h=.073*(u<.70?sin(PI/2*u/.70)**.75:1-.12*(u-.70)/.30)*(i===4?.86:1),z=L9-.238+.182*u;for(const [v,k] of [[0,.58],[.45,.90],[1,1.05]]){const r=.0105+h*v;P.push(s*r,c*r,z+.036*v*(1-.30*u));N9.push(c*f,-s*f,.12);const e=k*(i%2?1:.80);K.push(e,e,e)}}for(let i=0;i<n;i++)for(const j of [0,1]){const q=o+i*3+j,r=q+3;f>0?I.push(q,q+1,r,q+1,r+1,r):I.push(q,r,q+1,q+1,r,r+1)}}}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
 const fendu=()=>{const M=new Mason();for(let i=0;i<4;i++){const a=i*PI/2+.4,s=sin(a),c=cos(a);M.strand(Array.from({length:8},(_,j)=>{const u=j/7,r=.010+.105*u*u*(i%2?1:.78);return [s*r,c*r,L9*.42+L9*.50*u*(1-.10*u*(i%2))]}),u=>.0095*(1-.55*u),i%2?0xe6bd80:0xc58f50,0,5)}M.lathe(0,0,L9*.41,[[.014,-.012],[.019,0],[.014,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 A.poser=()=>{
  if(bois)return;const m=(g,mt,n)=>{const o=new T.InstancedMesh(g,mt,n);o.count=0;o.frustumCulled=false;o.castShadow=false;o.userData.q='tir';town.add(o);return o};bois=m(futBois(),A.matiere(true),A.max);const mt=new T.MeshLambertMaterial({vertexColors:true});if(layered){mt.onBeforeCompile=colle;mt.customProgramCacheKey=()=>'plume12'}
  plume=m(vane([0,tau/3]),mt,A.max);coq=m(vane([-tau/3]),mt,A.max);eclats=m(fendu(),A.matiere(),6);for(const o of [plume,coq])o.setColorAt(0,kc.setHex(0xffffff));A.m={bois,plume,coq,eclats}
 }
 A.neuve=(k='ecarlate',e=1)=>{A.poser();const L=A.fleches;if(L.length>=A.max-1){const i=L.findIndex(f=>f.etat==='plantee');L.splice(max(0,i),1)}const f={k,e,x:0,y:-50,z:0,dx:-1,dy:0,dz:0,t:9,amp:0,o:null,etat:'corde',roule:Math.random()*tau,fendue:false};L.push(f);return f}
 A.ote=f=>{const i=A.fleches.indexOf(f);if(i>=0)A.fleches.splice(i,1)}
 A.vide=()=>{A.fleches.length=0;if(bois){bois.count=plume.count=coq.count=eclats.count=0}}
 A.lieu=(f,p,q)=>{p.set(f.x,f.y,f.z);q.set(f.dx,f.dy,f.dz);if(f.o){f.o.updateWorldMatrix(true,false);I4.copy(town.matrixWorld).invert().multiply(f.o.matrixWorld);p.applyMatrix4(I4);q.transformDirection(I4)}return f}
 A.trace=d=>{
  if(!bois)return;let n=0,e=0
  for(const f of A.fleches){
   f.t+=d;A.lieu(f,PB,DB);ZB.copy(DB).negate();XB.set(ZB.z,0,-ZB.x);if(XB.lengthSq()<1e-6)XB.set(1,0,0);XB.normalize();YB.crossVectors(ZB,XB)
   if(f.amp&&f.t<1.1){const w=f.amp*sin(f.t*74)*Math.exp(-f.t*6.5);ZB.addScaledVector(YB,w).addScaledVector(XB,w*.35).normalize();XB.crossVectors(YB,ZB).normalize();YB.crossVectors(ZB,XB)}
   if(f.etat==='vol')f.roule+=d*16;I4.makeBasis(XB,YB,ZB);I4.multiply(Mb.makeRotationZ(f.roule));I4.scale(ZB.setScalar(f.e));I4.setPosition(PB)
   if(f.fendue){if(e<6){eclats.setMatrixAt(e++,I4)}bois.setMatrixAt(n,nul);plume.setMatrixAt(n,nul);coq.setMatrixAt(n,nul)}else{bois.setMatrixAt(n,I4);plume.setMatrixAt(n,I4);coq.setMatrixAt(n,I4)}
   const p=A.plumes[f.k]||A.plumes.ecarlate;plume.setColorAt(n,kc.setHex(p.a));coq.setColorAt(n,kc.setHex(p.b));n++
  }
  bois.count=plume.count=coq.count=n;eclats.count=e;for(const o of [bois,plume,coq,eclats])o.instanceMatrix.needsUpdate=true;if(plume.instanceColor)plume.instanceColor.needsUpdate=coq.instanceColor.needsUpdate=true
 }
}
//@@ butte.js
'use strict'
const butte12={
 pas:{x:-51.15,z:57.7},
 paillons:[{x:-62.6,z:54.5,r:.80,pas:12,h:1.16},{x:-70.2,z:61.3,r:.74,pas:20,h:1.12},{x:-79.4,z:54.7,r:.72,pas:30,h:1.14},{x:-89.6,z:60.3,r:.72,pas:40,h:1.14}],
 anneaux:[[.24,10],[.44,8],[.63,6],[.82,4],[1.02,2]],
 roue:{x:-66.3,z:57.9,h:2.12,R:1.08,r:.33,a:0,w:.9},
 rail:{x:-74.4,z0:49.9,z1:64.9,h:.30,s:1.3},
 lanceur:{x:-64.2,z:61.4},
 cloche:{x:-93.6,z:55.1,h:2.62,r:.62,a:0,va:0},
 mats:[[-57.6,60.35,3.5,1.55,.46,0x2f8f6a,0xf6ead0],[-59.4,52.7,3.7,1.55,.46,0xc8342a,0xf6ead0]],
 vent:{h:0,f:.4,vu:.4},
 bati:false,mobiles:[],drapeaux:[]
}
{
 const B=butte12,sol=(x,z)=>lande.sol(x,z),PAILLE=0xe2c57c,PAILLE2=0xc99f4e,CREME=0xf8efdb,ROUGE=0xc8342a,BLEU=0x2b5cad,OR=0xf4c234,LAITON=0xf0b445,BRONZE=0xb9803a,VERT=0x2f7d52,CHENE=0x6b4529
 const face=(x,z)=>atan2(B.pas.x-x,B.pas.z-z)+PI
 B.face=face
 const galette=(M,r,e=.20)=>{
  const n=36,rangs=6;M.lathe(0,0,0,[[0,-e*.5],[r*.985,-e*.5],[r*1.02,-e*.32],[r*1.035,0],[r*1.02,e*.32],[r*.97,e*.5],[0,e*.5]],PAILLE,9,n,{rx:PI/2})
  for(let i=0;i<2;i++){const q=r*(1-i/rangs)-.02;if(q>.05)M.lathe(0,0,e*.5+.004,[[q-.052,-.012],[q-.026,.020],[q,-.012]],i%2?PAILLE:PAILLE2,9,max(12,n-i*3),{rx:PI/2})}
  for(const v of [-.62,0,.62])M.lathe(0,0,v*e*.52,[[r*1.028,-.013],[r*1.052,0],[r*1.028,.013]],PAILLE2,9,n,{rx:PI/2})
  for(let i=0;i<14;i++){const a=i*tau/14+.2;M.box(r*1.045*sin(a),r*1.045*cos(a),0,.030,.022,e*.98,0x9a6a34,9,{rz:-a})}
 }
 const toile=(M,r,L=B.anneaux,C=[OR,BLEU,CREME,ROUGE,CREME],z=-.105,n=42,g=null)=>{
  const de=M.n,Z=z-.0035*L.length;for(let i=L.length-1;i>=0;i--){const q=min(1,L[i][0])*r,o=i?L[i-1][0]*r-.004:0;M.at(0,0,Z,0,()=>M.lathe(0,0,0,o?[[q,0],[mix(q,o,.5),.0005],[o,.001]]:[[q,0],[q*.45,.0005],[0,.001]],C[i],9,n,{rx:-PI/2}))}
  for(let i=0;i<L.length-1;i++){const q=L[i][0]*r;M.at(0,0,Z-.0015,0,()=>M.lathe(0,0,0,[[q-.0065,0],[q+.0065,.0008]],0x3b2417,0,n,{rx:-PI/2}))}
  M.glaze(de,(x,y,w)=>1-.13*(.5+.5*sin(x*7.3+y*9.1+w*6.7))*(.5+.5*sin(y*17.3-w*13.9+x*11.1)))
  if(!g)return;const trou=(x,y,e)=>M.at(x,y,Z-.0026,0,()=>M.lathe(0,0,0,[[e,0],[0,.0005]],0x24160e,0,7,{rx:-PI/2}))
  for(let i=0;i<20;i++){const a=g(tau),d=r*.60*sqrt(g())*g(.35,1);trou(d*sin(a),d*cos(a),g(.0055,.0095))}
  {const a=g(tau),d=r*g(.66,.74),X=d*sin(a),Y=d*cos(a),e=r*.115,k=g(-.5,.5);M.at(X,Y,Z-.0030,0,()=>{M.sheet([[e,-e*.86,0],[-e*.94,-e,0],[-e,e*.90,0],[e*.92,e,0]],0xd9c39a,9,{single:true});for(let j=0;j<4;j++)for(let i=0;i<4;i++){const u=(i-1.5)*e*.52,[x,y]=[[u,e],[e,u],[u,-e],[-e,u]][j];M.box(x,y,-.002,j%2?e*.34:.0055,j%2?.0055:e*.34,.003,0x6a4426,0,{skip:'b'})}},{rz:k})}
 }
 const brins=(M,r,g,n=16)=>{for(let i=0;i<n;i++){const a=g(tau),q=r*1.03,l=g(.05,.13),s=sin(a),c=cos(a),t=g(-.5,.5);M.strand([[q*s,q*c,g(-.06,.06)],[(q+l)*s+t*.05*c,(q+l)*c-t*.05*s,g(-.10,.08)]],u=>.007*(1-.6*u),i%3?PAILLE:0xf0dda0,0,3)}}
 const chevalet=(M,h,r,pied)=>{
  for(const s of [-1,1]){const x=s*(r*.62+.10),y0=pied(x*1.22,-.02);M.strand([[x*.34,r*.98,.20],[x*1.22,y0-.08,-.02]],()=>.050,CHENE,3,7)}
  {const y0=pied(0,1.02);M.strand([[0,r*.92,.22],[0,y0-.08,1.02]],()=>.046,CHENE,3,7)}
  M.box(0,-r-.055,.04,r*1.72,.085,.30,0x7d5230,3);for(const s of [-1,1])M.cyl(s*r*.76,-r-.03,-.12,.022,.022,.10,iron,0,6,{rx:PI/2});M.lathe(0,r*.98+.03,.20,[[.075,-.05],[.085,0],[.075,.05]],iron,0,9,{rz:PI/2})
 }
 const romain=n=>'X'.repeat(floor(n/10))+(n%10?'I'.repeat(n%10):''),planchette=(M,x,y,z,n)=>M.at(x,y,z,.18,()=>{M.box(0,-.10,.02,.055,.62,.05,CHENE,3);M.box(0,.22,0,.62,.27,.045,0xb98a52,11);const T9=romain(n),w=.088,x0=(T9.length-1)*w/2;[...T9].forEach((c,i)=>{const X=x0-i*w;if(c==='X')for(const s of [-1,1])M.box(X,.22,-.026,.018,.17,.008,0x3b2417,0,{rz:s*.42,skip:'b'});else M.box(X,.22,-.026,.018,.165,.008,0x3b2417,0,{skip:'b'})})})
 const pantin=(M,c,k)=>{
  M.box(0,.10,0,.80,.09,.42,0x8a5a34,3);for(const s of [-1,1])for(const f of [-1,1])M.cyl(s*.28,.07,f*.20,.095,.095,.05,CHENE,3,11,{rx:PI/2});M.cyl(0,.62,0,.036,.042,1.02,CHENE,3,7)
  M.box(0,1.16,.01,1.02,.062,.062,CHENE,3);for(const s of [-1,1]){M.strand([[s*.16,1.17,0],[s*.34,1.16,.0],[s*.49,1.12,-.02]],[.115,.100,.082],c,9,9);for(let i=0;i<5;i++)M.strand([[s*.49,1.12,-.02],[s*(.60+.02*(i%2)),1.05+.045*i-.05,-.05+.03*(i%3)]],()=>.012,PAILLE,0,3)}
  M.lathe(0,.62,0,[[.16,0],[.255,.05],[.285,.20],[.250,.40],[.235,.52],[.16,.62]],c,9,16,{sz:.82,fade:.8});M.lathe(0,.77,0,[[.268,-.022],[.285,0],[.268,.022]],0x5a3320,9,16,{sz:.84});for(let i=0;i<9;i++){const a=i*tau/9;M.strand([[.20*sin(a),.65,.17*cos(a)],[.255*sin(a),.50+.03*(i%2),.215*cos(a)]],()=>.014,PAILLE,0,3)}
  M.at(0,.96,-.236,0,()=>{M.lathe(0,0,0,[[.215,0],[0,.004]],CREME,9,32,{rx:-PI/2});M.lathe(0,0,-.004,[[.144,0],[0,.003]],ROUGE,9,28,{rx:-PI/2});M.lathe(0,0,-.008,[[.073,0],[0,.003]],OR,9,20,{rx:-PI/2})})
  M.ball(0,1.46,0,.212,.222,.205,0xe6cfa0,9,14);for(const s of [-1,1]){M.lathe(s*.080,1.490,-.192,[[.034,0],[.030,.010],[0,.012]],0x2a1a14,0,9,{rx:-PI/2});for(const q of [-1,1])M.box(s*.080+q*.008,1.490,-.207,.004,.024,.002,0xe6cfa0,0)}
  for(let i=0;i<5;i++){const u=(i-2)*.032;M.box(u,1.392+u*u*9,-.199+u*u*1.3,.006,.030,.008,0x6a2f22,0)}M.strand([[-.078,1.440,-.196],[-.040,1.396,-.203],[0,1.388,-.204],[.040,1.396,-.203],[.078,1.440,-.196]],()=>.0065,0x6a2f22,0,4)
  if(k%2)M.at(0,1.64,.0,0,()=>{M.lathe(0,0,0,[[.225,-.10],[.200,.10],[.195,.13],[.0,.135]],0x8f9db4,0,16);for(const y of [-.07,.07])M.lathe(0,y,0,[[.226-y*.16,-.013],[.236-y*.16,0],[.226-y*.16,.013]],iron,0,16);M.strand([[-.215,.0,0],[-.20,.17,-.06],[0,.235,-.09],[.20,.17,-.06],[.215,0,0]],()=>.010,iron,0,4)},{rz:.13,rx:-.08})
  else M.at(0,1.62,0,0,()=>{M.lathe(0,0,0,[[.40,-.030],[.39,-.006],[.235,.028],[.215,.13],[.145,.205],[0,.22]],0xd9b25a,9,16);M.lathe(0,.034,0,[[.240,0],[.232,.045]],ROUGE,9,16)},{rz:-.10})
 }
 const potence=M=>{const {x,z,h}=B.cloche,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1]){M.box(s*1.02,1.55,0,.20,3.5,.20,CHENE,3,{fade:.7});M.box(s*1.02,.10,0,.44,.38,.44,limestone,2);M.box(s*.70,2.86,0,.12,.92,.12,CHENE,3,{rz:s*.78});M.box(s*1.02,.9,.42,.12,1.9,.12,CHENE,3,{rx:-.42})}M.box(0,3.26,0,2.62,.24,.24,CHENE,3);for(const s of [-1,1])M.lathe(s*1.31,3.26,0,[[.150,-.06],[.172,-.045],[.172,.0],[.150,.018],[.142,.040],[.118,.066],[.066,.086],[0,.092]],LAITON,0,22,{rz:-s*PI/2})
   for(const s of [-1,1]){M.at(0,3.44,0,s>0?0:PI,()=>craft.pan9(M,2.9,.62,.40,0xa8452d));M.box(s*1.02,3.56,0,.15,.56,.15,CHENE,3)}M.box(0,3.86,0,2.94,.10,.13,0x8a3a26,4)})}
 const cloche=M=>{const n=40;M.lathe(0,0,0,[[.548,-.672],[.572,-.655],[.585,-.620],[.578,-.585],[.548,-.545],[.505,-.480],[.462,-.415],[.424,-.350],[.392,-.270],[.368,-.190],[.350,-.110],[.334,-.040],[.312,.010],[.276,.056],[.222,.092],[.150,.118],[.070,.130],[0,.133]],BRONZE,0,n)
  M.lathe(0,0,0,[[.544,-.668],[.512,-.560],[.442,-.420],[.372,-.270],[.330,-.080],[.250,.020],[0,.050]].reverse(),0x4a2f1a,0,28)
  for(const [y,r,e] of [[-.552,.556,.013],[-.520,.534,.008],[-.402,.458,.009],[-.180,.369,.009],[-.150,.362,.013],[-.022,.331,.010]])M.lathe(0,y,0,[[r-.006,-e],[r+e*.9,-e*.35],[r+e*.9,e*.35],[r-.006,e]],LAITON,0,n)
  for(let i=0;i<8;i++){const a=i*PI/4,y=-.292,r=.400;M.at((r+.004)*sin(a),y,-(r+.004)*cos(a),-a,()=>{M.lathe(0,0,0,[[.036,0],[.032,.008],[.016,.012],[0,.013]],LAITON,0,14,{rx:-PI/2});for(let k=0;k<10;k++){const b=k*tau/10,l=k%2?.060:.074;M.sheet([[.037*sin(b-.20),.037*cos(b-.20),-.002],[l*sin(b),l*cos(b),-.001],[.037*sin(b+.20),.037*cos(b+.20),-.002]],LAITON,0)}},{rx:-.13})}
  for(const s of [-1,1])M.strand([[s*.055,.10,0],[s*.085,.17,0],[s*.05,.235,0],[0,.255,0]],()=>.026,BRONZE,0,9);M.lathe(0,.20,0,[[.05,-.07],[.085,-.03],[.085,.03],[.05,.07]],iron,0,14,{rz:PI/2})
  M.cyl(0,-.34,0,.024,.020,.60,iron,0,10);M.lathe(0,-.70,0,[[0,-.150],[.030,-.146],[.036,-.112],[.078,-.090],[.108,-.050],[.118,0],[.108,.050],[.078,.090],[.030,.112]],iron,0,18)
 }
 const roue=M=>{const {R,r}=B.roue;M.lathe(0,0,0,[[R-.055,-.045],[R+.050,-.045],[R+.050,.045],[R-.055,.045],[R-.055,-.045]],0x8a5a34,3,34,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,.012+.004*(i%2),.095,2*R-.06,.060,i%2?VERT:CREME,11,{rz:i*PI/4+PI/8});M.lathe(0,0,0,[[0,-.13],[.06,-.128],[.12,-.112],[.155,-.08],[.17,-.04],[.17,.09],[0,.11]],LAITON,0,24,{rx:PI/2})
  for(let i=0;i<4;i++){const a=i*PI/2;M.at(R*sin(a),R*cos(a),-.045,0,()=>{M.lathe(0,0,0,[[0,-.05],[r*.97,-.05],[r*1.03,0],[r*.97,.05],[0,.05]],PAILLE,9,32,{rx:PI/2});toile(M,r,[[.34,10],[.68,8],[1,6]],[OR,ROUGE,CREME],-.052,34);M.lathe(0,0,0,[[r*1.02,-.014],[r*1.05,0],[r*1.02,.014]],0x9a6a34,9,32,{rx:PI/2})})}
  for(let i=0;i<8;i++){const a=i*PI/4+PI/8,c=[ROUGE,OR,BLEU,CREME][i%4];M.sheet([[(R+.04)*sin(a),(R+.04)*cos(a),.0,.004],[(R+.30)*sin(a+.10),(R+.30)*cos(a+.10),.0,.03],[(R+.04)*sin(a+.15),(R+.04)*cos(a+.15),.0,.004]],c,9)}}
 const pied=M=>{const {x,z,h}=B.roue,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1])M.strand([[s*.10,h+.08,.26],[s*.86,-.10,.34]],()=>.072,CHENE,3,8);M.strand([[0,h+.02,.30],[0,-.05,1.36]],()=>.066,CHENE,3,8);M.box(0,.62,.33,1.16,.11,.09,0x7d5230,3);M.cyl(0,h,.20,.052,.052,.42,iron,0,10,{rx:PI/2})})}
 const claies=M=>{
  {const {x,z}=B.lanceur,h=face(x,z);M.at(x,sol(x,z)-.06,z,h,()=>{for(let i=-3;i<=3;i++)M.cyl(i*.27,.42,-.46,.026,.030,.92,0x7d5230,3,6);for(let j=0;j<7;j++)M.strand(Array.from({length:13},(_,i)=>[(i-6)*.150,.10+j*.115,-.46+.040*((i+j)%2?1:-1)]),()=>.030,j%2?0xb98a52:0xa97a44,9,5);M.lathe(1.06,.0,-.30,[[.15,0],[.20,.17],[.21,.20],[.18,.19]],0xb98a4c,9,11);for(let i=0;i<7;i++)M.ball(1.06+.09*sin(i*2.4),.22+.03*(i%3),-.30+.09*cos(i*2.4),.066,.062,.066,i%3?0xd23a2c:0xe8b23a,0,8)})}
  const {x,z0,z1,h}=B.rail;for(const [z,s] of [[z0,-1],[z1,1]]){const y=sol(x+.35,z);M.at(x+.42,y-.12,z+s*.1,face(x,z),()=>{for(let i=0;i<8;i++){const X=(i-3.5)*.285;M.box(X,1.18+.06*(i%2),0,.265,2.52+.12*(i%2),.075,mixColor(i%2?VERT:CREME,0x3a2a1a,.12),11,{fade:.8});M.lathe(X,2.44+.12*(i%2),0,[[.16,0],[0,.17]],OR,0,4,{from:PI/4,sz:.34})}for(const Y of [.55,1.95])M.box(0,Y,.075,2.3,.11,.07,CHENE,3);for(const q of [-1,1])M.box(q*.9,.95,.40,.10,2.0,.10,CHENE,3,{rx:-.36})})}
  const n=18;for(let i=0;i<n;i++){const a=mix(z0,z1,i/n),b=mix(z0,z1,(i+1)/n),m=(a+b)/2,ya=B.voie(a),yb=B.voie(b),rx=-atan2(yb-ya,b-a);for(const s of [-1,1])M.box(x+s*.20,(ya+yb)/2-.045,m,.075,.075,hypot(b-a,yb-ya)+.02,0x8a5a34,3,{rx});if(i%2===0){const u=sol(x,m);M.box(x,(u+B.voie(m))/2-.10,m,.09,max(.1,B.voie(m)-u+.12),.09,CHENE,3);M.box(x,B.voie(m)-.10,m,.62,.06,.11,CHENE,3)}}
 }
 {const {x,z0,z1,h}=B.rail;const a=sol(x,z0)+h,b=sol(x,z1)+h;let d=0;for(let i=0;i<=24;i++){const u=i/24;d=max(d,sol(x,mix(z0,z1,u))+h-mix(a,b,u))}B.voie=z=>mix(a,b,(z-z0)/(z1-z0))+d}
 const portique=M=>{
  const x=-52.42,z0=54.20,z1=59.18,m=(z0+z1)/2,L=z1-z0,H=4.62
  for(const [z,s] of [[z0,-1],[z1,1]]){M.box(x,.17,z,.52,.40,.52,limestone,2);M.box(x,H/2+.2,z,.27,H,.27,CHENE,3,{fade:.75});M.lathe(x,H*.5,z,[[.185,-.05],[.215,0],[.185,.05]],iron,0,12);M.box(x,H+.06,z,.40,.16,.40,0x7d5230,3);M.box(x,H-.52,z-s*.44,.14,1.18,.14,CHENE,3,{rx:s*.78});M.ball(x,H+.78,z,.15,.15,.15,LAITON,0,18);M.cyl(x,H+.42,z,.045,.055,.62,CHENE,3,8)}
  M.box(x,H-.06,m,.26,.30,L+.9,CHENE,3);for(const s of [-1,1])M.at(x,H+.20,m,s>0?-PI/2:PI/2,()=>craft.pan9(M,L+1.2,.62,.38,0x4a6d94));M.box(x,H+.60,m,.13,.11,L+1.26,0x3b5a7c,4)
  for(const s of [-1,1])M.at(x+s*.16,H-.10,m,s>0?-PI/2:PI/2,()=>{const E=(q,c,z)=>M.sheet([[.44*q,.40*q,z],[-.44*q,.40*q,z],[-.44*q,-.06*q,z],[-.25*q,-.36*q,z],[0,-.54*q,z],[.25*q,-.36*q,z],[.44*q,-.06*q,z]],c,0,{single:true});E(1.12,OR,-.02);E(1,VERT,-.035);M.box(0,-.02,-.055,.74,.045,.03,0xf6e6c0,0,{rz:.5});M.sheet([[-.40,-.30,-.066],[-.25,-.10,-.066],[-.16,-.26,-.066]],0xdfe8f2,0);for(const k of [0,1,2])M.box(.235+k*.05,.145+k*.028,-.066,.035,.17,.02,ROUGE,0,{rz:-.2})
   M.strand([[-.05,.36,-.06],[.19,.20,-.07],[.25,-.05,-.07],[.10,-.31,-.06]],[.012,.026,.026,.012],0x8a4a22,3,6);M.strand([[-.05,.36,-.06],[.10,-.31,-.06]],()=>.006,0xfff4dc,0,3)})
  for(let i=0;i<9;i++){const z=z0+.55+i*(L-1.1)/8,c=[VERT,CREME,OR,ROUGE][i%4];M.sheet([[x-.02,H-.22,z-.24,0],[x-.02,H-.22,z+.24,0],[x-.02,H-.70,z,.035]],c,9)}
  const n=12;for(let i=0;i<n;i++){const z=z0+.16+(L-.32)*(i+.5)/n;M.box(x,.47,z,.075,.86,(L-.32)/n-.018,i%2?CREME:VERT,11,{fade:.78})}M.box(x+.01,.955,m,.24,.085,L-.24,0x7d5230,3);M.box(x+.01,1.005,m,.18,.020,L-.40,0x5a2f22,9);for(let i=0;i<11;i++)for(const s of [-1,1])M.ball(x+.01+s*.082,1.016,z0+.42+i*(L-.84)/10,.012,.009,.012,LAITON,0,8)
  for(const [z,c] of [[54.72,0x35b58a],[55.46,0xf5b52e],[57.16,0xe0342c],[58.66,0x8a3fa8]])carquois(M,x+.22,.50,z,c)
  for(let i=0;i<9;i++)M.box(x+1.36,.012,z0+.30+(L-.6)*(i+.5)/9,2.36,.034,(L-.6)/9-.020,i%3===1?0xb98a56:0xa97847,11,{skip:'u'})
  ratelier(M,-47.5,54.42,.0);M.at(-49.55,0,59.05,0,()=>{craft.barrel(M,0,0,.80,0);for(let i=0;i<9;i++){const a=i*2.4,q=.035+.085*sqrt(i/9);M.at(q*sin(a)*1.4,.52,q*cos(a)*1.4,a,()=>trait(M,i%2?ROUGE:CREME),{rx:-.10-.10*(i%3)})}})
  foire12.botte(M,-50.12,0,54.60,.07,1.04,{sol:true});foire12.botte(M,-50.04,.514,54.58,-.20,1.0)
 }
 const trait=(M,c)=>{M.cyl(0,.18,0,.0105,.0105,.86,0xd0a56a,3,5);for(let i=0;i<3;i++){const a=i*tau/3;M.sheet([[.010*sin(a),.40,.010*cos(a)],[.056*sin(a),.425,.056*cos(a)],[.056*sin(a),.535,.056*cos(a)],[.010*sin(a),.585,.010*cos(a)]],c,9)}M.cyl(0,.605,0,.012,.013,.035,0xfff4dc,0,5)}
 const carquois=(M,x,y,z,c)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.070,-.24],[.088,-.21],[.082,.02],[.094,.20],[.108,.22],[.086,.215]],0x7a4a2c,9,12);for(const v of [-.19,.18])M.lathe(0,v,0,[[.090,-.012],[.106,0],[.090,.012]],LAITON,0,16);M.box(-.10,.02,0,.05,.26,.10,CHENE,3);for(let i=0;i<5;i++){const a=i*2.5;M.at(.034*sin(a),.10+.02*(i%2),.034*cos(a),a,()=>trait(M,i===4?CREME:c),{rx:.05*(i%2?1:-1),s:.92})}},{})
 const ratelier=(M,x,z,h)=>M.at(x,0,z,h,()=>{for(const s of [-1,1]){M.box(s*.78,.72,.05,.09,1.48,.09,CHENE,3,{fade:.7});M.box(s*.78,.05,0,.12,.10,.62,CHENE,3)}for(const [y,q] of [[1.36,-.02],[.30,-.12]])M.box(0,y,q,1.70,.085,.10,0x7d5230,3);[['if',-.42],['corne',.06],['if',.50]].forEach(([k,X],i)=>M.at(X,.86,-.17,PI/2+.0,()=>archerie12.dessins[k]?.forme(M,0,true),{rz:.0,s:.92}));for(let i=0;i<6;i++)M.cyl(-.62+i*.25,1.36,-.09,.014,.014,.10,iron,0,5,{rx:PI/2})})
 Object.assign(B,{galette,toile,brins,trait,carquois})
 const colline=M=>{
  const g=dice(508),L=[[-52.4,57.1],[-54.6,57.3],...B.paillons.map(q=>{const h=face(q.x,q.z);return [q.x-1.05*sin(h),q.z-1.05*cos(h)]}).sort((p,q)=>q[0]-p[0])],P=[];for(let i=0;i<L.length-1;i++){const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)],n=max(3,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.42));for(let k=0;k<n;k++){const u=k/n;P.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u)))}}P.push(L.at(-1))
  const f0=M.n,C9=[[-1,0x86a04c,.010],[-.62,0xa99a5e,.022],[0,0xc0a26c,.026],[.62,0xad9c60,.022],[1,0x86a04c,.010]],bord=P.map((_,i)=>.36+.07*sin(i*1.7)+.05*sin(i*3.1+1)),N9=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
  P.forEach(([x,z],i)=>{const fin=min(1,i/3,(P.length-1-i)/2);for(const [u,c,h] of C9){const w=u*bord[i]*(.25+.75*fin),X=x+N9[i][0]*w,Z=z+N9[i][1]*w;M.color(c);M.vert(X,sol(X,Z)+h,Z,0,1,0,X,Z,12,0,0,g(.92,1.06))}});for(let i=0;i<P.length-1;i++)for(let j=0;j<4;j++){const a=f0+i*5+j,b=a+5,[ax,az]=[M.P[a*3],M.P[a*3+2]],[bx,bz]=[M.P[b*3],M.P[b*3+2]],[cx,cz]=[M.P[a*3+3],M.P[a*3+5]],haut=(bz-az)*(cx-ax)-(bx-ax)*(cz-az)>0;haut?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))}
  const touffe=(X,Z,k)=>{const Y=sol(X,Z);for(let j=0;j<6;j++){const b=j*1.05+k,l=g(.12,.26);M.sheet([[X-.018*cos(b),Y-.02,Z+.018*sin(b)],[X+.018*cos(b),Y-.02,Z-.018*sin(b)],[X+l*.42*sin(b),Y+l,Z+l*.42*cos(b)]],[0x7fae4a,0x95c25a,0x6d9c40][j%3],0,{sway:.02,upright:true})}}
  P.forEach(([x,z],i)=>{for(const s of [-1,1])if(g()<.42){const w=s*(bord[i]+g(.02,.30));touffe(x+N9[i][0]*w,z+N9[i][1]*w,i)}});for(let i=0;i<46;i++){const q=P[floor(g(P.length))],s=g()<.5?-1:1,X=q[0]+g(-1.2,1.2),Z=q[1]+s*g(.9,5.2);if(X>-53)continue;touffe(X,Z,i);if(i%2){const Y=sol(X,Z);for(let k=0;k<3;k++){const x=X+g(-.35,.35),z=Z+g(-.35,.35),h=g(.08,.15);M.strand([[x,sol(x,z)-.01,z],[x+.01,sol(x,z)+h,z]],()=>.005,0x6d9c40,0,3);M.lathe(x+.01,sol(x,z)+h,z,[[.040,.002],[.030,.012],[0,.010]],k%3?0xfffaf0:0xf6c244,0,7);M.ball(x+.01,sol(x,z)+h+.012,z,.013,.008,.013,0xf0b445,0,6,4)}}}
  for(const [i,dx,dz,c,r] of [[0,-1.9,1.3,ROUGE,.75],[1,-1.6,-1.5,0xf5b52e,.95],[1,-2.9,.7,0x35b58a,.62],[2,-1.8,1.1,0x8a3fa8,.85],[3,-1.5,-1.2,ROUGE,.7],[3,-2.6,.9,CREME,1.0]]){const q=B.paillons[i],X=q.x+dx,Z=q.z+dz;M.at(X,sol(X,Z)+.13,Z,0,()=>trait(M,c),{rz:-r,rx:g(-.12,.12)})}
 }
 B.batir=()=>{
  if(B.bati)return;B.bati=true
  const M=new Mason(),g=dice(1212)
  for(const [i,q] of B.paillons.entries()){
   const y=sol(q.x,q.z),h=face(q.x,q.z),k=.13;q.y=y+q.h;q.ry=h;q.rx=k;q.g=new T.Object3D();q.g.rotation.order='YXZ';q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(k,h,0);q.g.updateMatrix();q.inv=q.g.matrix.clone().invert();town.add(q.g);q.g.userData.q='tir'
   M.at(q.x,q.y,q.z,h,()=>{galette(M,q.r);toile(M,q.r,undefined,undefined,undefined,undefined,dice(40+i*7));brins(M,q.r,g)},{rx:k});M.at(q.x,q.y,q.z,h,()=>chevalet(M,q.h,q.r,(u,v)=>{const c=cos(h),s=sin(h);return sol(q.x+u*c+v*s,q.z-u*s+v*c)-q.y}))
   {const u=(i%2?-1:1)*(q.r+.62),v=-.20,c=cos(h),s=sin(h),X=q.x+u*c+v*s,Z=q.z-u*s+v*c;M.at(X,sol(X,Z)+.10,Z,h,()=>planchette(M,0,.16,0,q.pas))}
   {const c=cos(h),s=sin(h),X=q.x+.02*s,Z=q.z+.02*c;M.cyl(X+.10*s,q.y+q.r+.40,Z+.10*c,.013,.016,.78,CHENE,3,5);B.drapeaux.push({x:X+.10*s,y:q.y+q.r+.76,z:Z+.10*c,L:.52+.03*i,H:.22,a:OR,b:i%2?BLEU:ROUGE,p:i*1.7})}
   for(let k=0;k<5;k++){const a=g(tau),d=g(.5,1.2),X=q.x+d*sin(a),Z=q.z+d*cos(a),Y=sol(X,Z);if(k<3)M.ball(X,Y+.02,Z,g(.05,.11),g(.04,.07),g(.05,.10),0xa99a84,2,6);else for(let j=0;j<5;j++){const b=j*1.3+k,l=g(.16,.30);M.sheet([[X-.02*cos(b),Y-.02,Z+.02*sin(b)],[X+.02*cos(b),Y-.02,Z-.02*sin(b)],[X+l*.4*sin(b),Y+l,Z+l*.4*cos(b)]],j%2?0x7fae4a:0x95c25a,0,{sway:.02,upright:true})}}
  }
  pied(M);claies(M);potence(M);portique(M);{const g=new T.Object3D();g.position.set(B.rail.x+.42,0,57);g.rotation.y=face(B.rail.x,57);g.updateMatrix();B.ecrans={inv:g.matrix.clone().invert()}}
  for(const [x,z,h,L,H,a,b] of B.mats){const y=sol(x,z);M.cyl(x,y+h/2-.1,z,.045,.060,h+.2,CHENE,3,8);M.ball(x,y+h+.05,z,.075,.075,.075,LAITON,0,14);M.lathe(x,y+.02,z,[[.24,-.06],[.20,.06],[.08,.10]],limestone,2,9);B.drapeaux.push({x,y:y+h-.10,z,L,H,a,b,p:x,flamme:true})}
  colline(M);B.maille=M.build(town);const quartier=o=>{o.userData.q='tir';return o};quartier(B.maille)
  const mobile=(f,x,y,z,ry)=>{const N=new Mason(),o=new T.Group();f(N);o.rotation.order='YXZ';o.position.set(x,y,z);o.rotation.set(0,ry,0);town.add(quartier(o));if(N.n)o.userData.m=N.build(o);o.updateMatrix();return o}
  {const q=B.roue,h=face(q.x,q.z);q.g=mobile(()=>{},q.x,sol(q.x,q.z)+q.h,q.z,h);q.tour=new T.Group();q.g.add(q.tour);const N=new Mason();roue(N);N.build(q.tour,{cast:false});q.inv=q.g.matrix.clone().invert()}
  {const q=B.cloche;q.y=sol(q.x,q.z)+3.10;q.g=mobile(()=>{},q.x,q.y,q.z,face(q.x,q.z));q.bat=new T.Group();q.g.add(q.bat);const N=new Mason();N.at(0,-.18,0,0,()=>cloche(N));N.build(q.bat,{cast:false});q.inv=q.g.matrix.clone().invert()}
  B.pantins=[[0xb5552f,0],[0x3f6fa8,1]].map(([c,k])=>{const q={g:mobile(N=>pantin(N,c,k),B.rail.x,B.voie(B.rail.z0),B.rail.z0,face(B.rail.x,57)),z:B.rail.z0-1.2,v:0,sens:1,attend:0,a:0,va:0,k,la:false};q.g.scale.setScalar(B.rail.s);q.m=q.g.userData.m;q.m.visible=false;return q})
  {const foule=(N,n)=>{const o=new T.InstancedMesh(N.geometry(),new T.MeshLambertMaterial({vertexColors:true}),n);o.count=0;o.frustumCulled=false;o.castShadow=false;town.add(quartier(o));o.setColorAt(0,new T.Color(1,1,1));return o},N=new Mason(),D=new Mason()
   N.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,16);N.cyl(.012,.185,0,.011,.014,.13,0x8a6a4a,0,5,{rz:-.2});N.sheet([[.02,.20,0],[.080,.265,.03],[.160,.250,.0],[.090,.205,-.03]],0xa8d060,0);B.pomme=foule(N,8)
   D.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,9,{arc:PI,from:-PI/2});D.sheet([[0,-.155,0],[-.165,-.03,0],[-.170,.05,0],[-.125,.125,0],[0,.115,0],[.125,.125,0],[.170,.05,0],[.165,-.03,0]],0xfff6cf,0);for(const u of [-1,1])D.ball(u*.030,-.005,-.004,.012,.022,.008,0x5a3020,0,5);B.quart=foule(D,44);B.pommes=[];B.moities=[];const N9=new Mason();N9.strand([[0,-.5,0],[.05,-.12,.03],[.02,.5,-.02]],[.055,.050,.040],0xffffff,0,3);B.brins=foule(N9,72);B.fetus=[]}
  tisser()
 }
 let toileF=null;const NS=9
 function tisser(){
  const n=B.drapeaux.length,g=new T.BufferGeometry(),P=new Float32Array(n*(NS+1)*2*3),K=new Float32Array(n*(NS+1)*2*3),N=new Float32Array(n*(NS+1)*2*3),I=[],c=new T.Color()
  B.drapeaux.forEach((f,k)=>{for(let i=0;i<=NS;i++)for(let j=0;j<2;j++){const v=(k*(NS+1)+i)*2+j;c.setHex(f.flamme?(j?f.b:f.a):floor(i/3)%2?f.b:f.a);K.set([c.r,c.g,c.b],v*3);if(i<NS&&!j)I.push(v,v+1,v+2,v+1,v+3,v+2)}})
  g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(N,3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(K,3));g.setIndex(I)
  toileF=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));toileF.frustumCulled=false;toileF.castShadow=false;toileF.userData.q='tir';town.add(toileF);B.etoffe=toileF;B.flotter(0)
 }
 B.flotter=d=>{
  if(!toileF)return;const V=B.vent;V.vu=mix(V.vu,V.f,d?min(1,d*1.6):1);V.hv??=V.h;V.hv+=angleDiff(V.h,V.hv)*(d?min(1,d*1.4):1)
  const P=toileF.geometry.attributes.position.array,N=toileF.geometry.attributes.normal.array;let q=0
  for(const f of B.drapeaux){
   const raf=V.vu*(1+.16*sin(t*.9+f.p)+.10*sin(t*2.3+f.p*2)),k=clamp(raf*1.25),chute=mix(1.45,.05,ease(clamp(k*1.15))),h=V.hv+.14*sin(t*.7+f.p)*(1-.5*k),ux=sin(h),uz=cos(h),sx=uz,sz=-ux
   let x=f.x,y=f.y,z=f.z;const l=f.L/NS
   for(let i=0;i<=NS;i++){const u=i/NS,onde=(.05+.09*k)*sin(t*(3.2+5.5*k)-u*(4.5+2*k)+f.p)*u*(f.flamme?1.2:.7),a=chute*(1-.25*u)+.16*sin(t*(2.6+4*k)-u*5+f.p)*u*k,H=f.H*(f.flamme?1-.62*u:1-.28*u)/2,X=x+sx*onde,Z=z+sz*onde
    P[q]=X;P[q+1]=y+H;P[q+2]=Z;P[q+3]=X;P[q+4]=y-H;P[q+5]=Z;const nx=sx-ux*onde*2,nz=sz-uz*onde*2,L=hypot(nx,nz)||1;for(const o of [0,3]){N[q+o]=nx/L;N[q+o+1]=.25;N[q+o+2]=nz/L}q+=6
    x+=ux*cos(a)*l;y-=sin(a)*l;z+=uz*cos(a)*l}
  }
  toileF.geometry.attributes.position.needsUpdate=toileF.geometry.attributes.normal.needsUpdate=true
 }

 const GP=4.5,M4=new T.Matrix4(),VA=V(),VB=V(),VC=V(),KC=new T.Color(),QU=new T.Quaternion(),EU=new T.Euler()
 B.etat={roue:.35,pantins:false,vite:1.6}
 const angle9=tau9=>B.roue.a+B.roue.w*tau9,zPantin=(q,x)=>clamp(q.z+q.v*x,B.rail.z0-1.2,B.rail.z1+1.2)
 B.pommeA=(q,x)=>[q.x+q.vx*x,q.y+q.vy*x-GP*x*x/2,q.z+q.vz*x]
 B.milieu=(sorte,i=0,x=0)=>{
  if(sorte==='paillon'){VA.set(0,0,-.125).applyMatrix4(B.paillons[i].g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='roue'){const w=i*PI/2-angle9(x);VA.set(B.roue.R*sin(w),B.roue.R*cos(w),-.10).applyMatrix4(B.roue.g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='pantin'){const q=B.pantins[i],z=zPantin(q,x),h=q.g.rotation.y,s=B.rail.s;return [B.rail.x-sin(h)*.236*s,B.voie(z)+.96*s,z-cos(h)*.236*s]}
  if(sorte==='pomme'){const q=B.pommes[i];return q?B.pommeA(q,x):[B.lanceur.x,sol(B.lanceur.x,B.lanceur.z)+3,B.lanceur.z]}
  VA.set(0,-.55,-.4).applyMatrix4(B.cloche.g.matrix);return [VA.x,VA.y,VA.z]
 }
 const plan=(inv,p,q,z0)=>{VA.set(p[0],p[1],p[2]).applyMatrix4(inv);VB.set(q[0],q[1],q[2]).applyMatrix4(inv);if(VA.z>z0||VB.z<=z0)return null;const s=(z0-VA.z)/(VB.z-VA.z);return [s,mix(VA.x,VB.x,s),mix(VA.y,VB.y,s)]}
 let troncs=null
 B.touche=(p,q,x,{large=0,moi=0}={})=>{
  let b=null;const garde=(s,o)=>{if(!b||s<b.s){b=o;o.s=s}}
  B.paillons.forEach((k,i)=>{const r=plan(k.inv,p,q,-.125);if(r){const d=hypot(r[1],r[2])/k.r;if(d<1.045)garde(r[0],{sorte:'paillon',i,d,x:r[1],y:r[2],z:-.125,o:k.g})}})
  {const k=B.roue,r=plan(k.inv,p,q,-.10);if(r){const w=angle9(x),c=cos(w),s=sin(w),X=r[1]*c+r[2]*s,Y=-r[1]*s+r[2]*c;for(let j=0;j<4;j++){const a=j*PI/2,d=hypot(X-k.R*sin(a),Y-k.R*cos(a))/k.r;if(d<1.05+large)garde(r[0],{sorte:'roue',i:j,d:min(1,d),x:X,y:Y,z:-.10,o:k.tour})}const D=hypot(X,Y);if(!b&&(abs(D-k.R)<.065||D<.17))garde(r[0],{sorte:'bois',d:9,x:X,y:Y,z:-.05,o:k.tour})}}
  for(const k of B.pantins){if(!k.la)continue;const z=zPantin(k,x),h=k.g.rotation.y,c=cos(h),s=sin(h),e=B.rail.s,y=B.voie(z),L=w=>{const X=w[0]-B.rail.x,Z=w[2]-z;return [(X*c-Z*s)/e,(w[1]-y)/e,(X*s+Z*c)/e]},P=L(p),Q9=L(q);if(P[2]>-.236||Q9[2]<=-.236)continue
   const u=(-.236-P[2])/(Q9[2]-P[2]),X=mix(P[0],Q9[0],u),Y=mix(P[1],Q9[1],u),d=hypot(X,Y-.96)/.215,ou=d<1.03+large?'ventre':hypot(X,Y-1.46)<.245?'tete':(X/.29)**2+((Y-.90)/.41)**2<1?'corps':abs(X)<.62&&abs(Y-1.13)<.09?'bras':abs(X)<.40&&Y<.20&&Y>-.04?'bois':null
   if(ou)garde(u,{sorte:ou==='bois'?'bois':'pantin',ou,d:min(1,d),k,x:X,y:Y,z:-.236+(ou==='tete'?.05:0),o:k.g})}
  for(const k of B.pommes){if(!k.vif)continue;const c=B.pommeA(k,x),D=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],L=D[0]**2+D[1]**2+D[2]**2,u=clamp(((c[0]-p[0])*D[0]+(c[1]-p[1])*D[1]+(c[2]-p[2])*D[2])/L),d=hypot(p[0]+D[0]*u-c[0],p[1]+D[1]*u-c[1],p[2]+D[2]*u-c[2]);if(d<.172+(k.qui===moi?large*.20:0))garde(u,{sorte:'pomme',k,d:d/.18})}
  {const k=B.cloche,r=plan(k.inv,p,q,-.30);if(r){const d=hypot(r[1],r[2]+.46)/k.r;if(d<1+large*.4&&r[2]<.02&&r[2]>-1.02)garde(r[0],{sorte:'cloche',d,x:r[1],y:r[2],z:-.30})}}
  {const r=plan(B.ecrans.inv,p,q,0);if(r)for(const Z of [B.rail.z0,B.rail.z1]){const X=Z-57;if(abs(r[1]-X)<1.2&&r[2]<B.voie(Z)+2.4)garde(r[0],{sorte:'bois',d:9})}}
  troncs??=lande.plants.filter(k=>k.haut>3&&k.x<-53&&k.x>-101&&k.z>44&&k.z<73).map(k=>[k.x,k.z,k.y,k.haut])
  for(const [X,Z,y,h] of troncs){if(min(p[0],q[0])>X+.3||max(p[0],q[0])<X-.3)continue;const u=clamp((p[0]-X)/(p[0]-q[0]||1)),z=mix(p[2],q[2],u),Y=mix(p[1],q[1],u);if(abs(z-Z)<.17&&Y<y+h*.42)garde(u,{sorte:'bois',d:9})}
  {const h=sol(q[0],q[2]);if(q[1]<h){const h0=p[1]-sol(p[0],p[2]);garde(clamp(h0/(h0-q[1]+h||1)),{sorte:'sol',d:9})}}
  return b
 }
 B.plafond=[6,8,10,12]
 B.valeur=(h,finale=false,moi=0)=>{
  if(h.sorte==='paillon'){const n=(B.anneaux.find(([r])=>h.d<=r)||[0,2])[1];return finale?max(1,Math.round(n*B.plafond[h.i]/10)):n}
  if(h.sorte==='roue')return h.d<=.34?10:h.d<=.68?8:6
  if(h.sorte==='pantin')return h.ou==='ventre'?h.d<=.34?10:h.d<=.67?8:6:h.ou==='tete'?8:h.ou==='corps'?4:3
  if(h.sorte==='pomme')return h.k.qui===moi?10:2
  return h.sorte==='cloche'?15:0
 }
 B.lancer=(L,haut=1)=>{const {x,z}=B.lanceur,y=sol(x,z)+.9;B.pommes=L.map(([qui,c],i)=>{const u=L.length>1?i/(L.length-1)-.5:0;return {qui,c,vif:true,x:x-.1,y,z:z-.2+u*.5,vx:-.35+u*.5,vy:(6.7+.55*((i*7)%3-1)*.6)*haut,vz:-1.05+u*2.2,r:i*1.9,w:2.2+i*.4,y0:y}})}
 B.fendre=(k,d)=>{if(!k.vif)return;k.vif=false;for(const s of [-1,1])B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*1.6+s*.4,vy:1.5+Math.random(),vz:d[2]*1.6+s*(1.1+Math.random()*.6),r:Math.random()*6,w:s*(6+Math.random()*4),c:k.c,t:0,e:1});for(let i=0;i<5;i++)B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*3*Math.random()+Math.random()*2-1,vy:1+Math.random()*2.4,vz:Math.random()*3-1.5,r:i,w:9,c:0xfff2c2,t:0,e:.22+.12*Math.random()});while(B.moities.length>44)B.moities.shift()}
 B.miettes=(p,d,c,n)=>{if(c===undefined)return;const paille=c===0xf0dc9a;for(let i=0;i<n*2;i++){const l=Math.random();B.fetus.push({x:p[0]-d[0]*.05,y:p[1],z:p[2],vx:-d[0]*(.8+2.6*l)+Math.random()*1.2-.6,vy:.3+2.0*Math.random(),vz:-d[2]*2+Math.random()*2.6-1.3,r:Math.random()*6,w:(4+Math.random()*9)*(i%2?1:-1),c:paille?[0xecca78,0xf4dfa0,0xc79a48][i%3]:c,t:3.2+Math.random()*1.2,e:.07+.10*Math.random()})}while(B.fetus.length>72)B.fetus.shift()}
 B.sonner=f=>{B.cloche.va+=2.6*f}
 B.pousser=(k,f=1)=>{k.va+=2.4*f}
 B.anime=d=>{
  if(!B.bati)return;const R9=B.roue,C=B.cloche,S=B.etat;R9.w+=(S.roue-R9.w)*min(1,d*1.8);R9.a=(R9.a+R9.w*d)%tau;R9.tour.rotation.z=R9.a
  C.va+=(-16*C.a-.55*C.va)*d;C.a+=C.va*d;C.bat.rotation.x=C.a
  for(const k of B.pantins){
   const actif=S.pantins&&(k.k===0||S.pantins==='deux');if(!k.la&&actif){k.la=true;k.z=B.rail.z0-1.2;k.sens=1;k.attend=k.k*2.4}if(k.la&&!actif&&(k.z<=B.rail.z0-1.15||k.z>=B.rail.z1+1.15))k.la=false
   k.m.visible=k.la;if(!k.la)continue;if(k.attend>0){k.attend-=d;k.v=0}else k.v=k.sens*S.vite;k.z+=k.v*d;if(k.z>B.rail.z1+1.2&&k.sens>0||k.z<B.rail.z0-1.2&&k.sens<0){k.z=clamp(k.z,B.rail.z0-1.2,B.rail.z1+1.2);k.sens*=-1;k.attend=.7;k.v=0}
   k.va+=(-60*k.a-5.5*k.va)*d;k.a+=k.va*d;k.g.position.set(B.rail.x,B.voie(k.z),k.z);k.g.rotation.set(k.a,k.g.rotation.y,.035*sin(k.z*4.2)*(k.v?1:0));k.g.updateMatrix()
  }
  let n=0;for(const k of B.pommes){if(!k.vif)continue;k.x+=k.vx*d;k.y+=k.vy*d-GP*d*d/2;k.z+=k.vz*d;k.vy-=GP*d;k.r+=k.w*d;if(k.y<sol(k.x,k.z)+.12){k.vif=false;continue}M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r*.7,k.r,.3)),VC.set(1,1,1));B.pomme.setMatrixAt(n,M4);B.pomme.setColorAt(n++,KC.setHex(k.c))}
  B.pomme.count=n;if(n){B.pomme.instanceMatrix.needsUpdate=true;B.pomme.instanceColor.needsUpdate=true}
  n=0;for(let i=B.moities.length-1;i>=0;i--){const k=B.moities[i],h=sol(k.x,k.z)+.05;k.t+=d;if(k.y>h||k.vy>0){k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy-=9*d;k.r+=k.w*d}if(k.t>5){B.moities.splice(i,1);continue}const e=k.e*clamp((5-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r,k.r*.6,0)),VC.set(e,e,e));B.quart.setMatrixAt(n,M4);B.quart.setColorAt(n++,KC.setHex(k.c))}
  {let m=0;for(let i=B.fetus.length-1;i>=0;i--){const k=B.fetus[i],h=sol(k.x,k.z)+.02;k.t+=d;if(k.y>h||k.vy>0){const f=Math.exp(-d*1.6);k.vx*=f;k.vz*=f;k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy=max(-2.6,k.vy-7*d);k.r+=k.w*d;if(k.y<=h)k.pose=1}if(k.t>5.2){B.fetus.splice(i,1);continue}const e=k.e*clamp((5.2-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(k.pose?EU.set(PI/2,k.r,0):EU.set(k.r,k.r*.6,k.r*.3)),VC.set(e,e,e));B.brins.setMatrixAt(m,M4);B.brins.setColorAt(m++,KC.setHex(k.c))}B.brins.count=m;B.brins.instanceMatrix.needsUpdate=true;if(B.brins.instanceColor)B.brins.instanceColor.needsUpdate=true}
  B.quart.count=n;if(n){B.quart.instanceMatrix.needsUpdate=true;B.quart.instanceColor.needsUpdate=true}
  B.flotter(d)
 }
}
quarter='tir'
works.push(()=>butte12.batir())
//@@ tiralarc.js
'use strict'
const tir12={V:38,G:5.5,air:1.15,vue:49}
{
 const TI=tir12,B=butte12,A=archerie12,F=foire12,{res,glisse}=F,deg=PI/180,P0=B.pas,W0=PI/2,Va=V(),Vb=V(),Vc=V()
 const cap=h=>[-sin(h),-cos(h)],droite=h=>[cos(h),-sin(h)],gauss=()=>sqrt(-2*Math.log(1-Math.random()*.9999))*cos(tau*Math.random())
 TI.niveaux=[
  {nom:'Petite brise',dit:'L\u2019arc trouve la hauteur tout seul. Le vent est doux.',vent:[.10,.50],aide:2,souffle:.0020,large:.34,adresse:2.5,vite:1.5,haut:1},
  {nom:'Bon vent',dit:'À toi de lever l\u2019arc : des encoches t\u2019aident.',vent:[.35,.95],aide:1,souffle:.0030,large:.18,adresse:1.75,vite:2.1,haut:1.02},
  {nom:'Grand vent',dit:'Plus d\u2019encoches. Tout se lit au fanion.',vent:[.70,1.65],aide:0,souffle:.0040,large:.06,adresse:1.22,vite:2.8,haut:1.06}]
 TI.manches=[
  {nom:'Les quatre distances',dit:'Une flèche à chaque paillon, du plus proche au plus loin',tirs:[['paillon',0],['paillon',1],['paillon',2],['paillon',3]]},
  {nom:'Ce qui bouge',dit:'La roue, les pantins, les pommes',tirs:[['roue'],['roue'],['pantin'],['pomme'],['pomme']]},
  {nom:'La finale',dit:'Trois flèches où tu veux. La cloche vaut quinze',tirs:[['libre'],['libre'],['libre']]}]
 F.jeux.arc={nom:'Le concours d\u2019arc',lieu:'Les Lices',niveaux:TI.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Dame Églantine',88],['Josselin',79],['Mère Griotte',74],['Aubin',61],['Garin',47]],[['Dame Églantine',99],['Mère Griotte',88],['Josselin',85],['Isaure',70],['Garin',52]],[['Dame Églantine',110],['Josselin',97],['Mère Griotte',96],['Isaure',78],['Aubin',66]]]}
 const RIV=[
  {id:'josselin12',nom:'Josselin',long:'Josselin Vif-Argent',k:'safran',arc:'corne',at:[-51.32,55.44],err:.0074,pomme:1,tot:[.75,1.25],finale:['cloche'],
   bon:['Et de une ! Ou de cent.','Je n\u2019ai même pas visé.','Tu as vu ? Moi non plus, trop rapide.'],rate:['Le vent ! Le vent m\u2019en veut.','Je saluais un ami.','Celle-là ne comptait pas.']},
  {id:'eglantine12',nom:'Églantine',long:'Dame Églantine',k:'menthe',arc:'if',at:[-51.30,54.66],err:.0047,pomme:1.1,tot:[1.9,3.1],finale:['paillon',3],
   bon:['Une seule suffit.','Le bois pousse droit, la flèche aussi.','Bien.'],rate:['Une feuille a bougé.','Je l\u2019avais vue partir.']},
  {id:'griotte12',nom:'Griotte',long:'Mère Griotte',k:'prune',arc:'lierre',at:[-51.24,58.74],err:.0066,pomme:.40,tot:[5.5,7],finale:['paillon',2],
   bon:['Hé hé. Pas mal, pour une vieille chouette.','Mes lunettes ont fait tout le travail.','Celle-là, je l\u2019ai tricotée.'],rate:['Il y a deux cibles, ou c\u2019est moi ?','Attends, je nettoie mes verres.']}]
 TI.rivaux=RIV
 const vent=()=>{const v=B.vent;return [TI.air*v.f*sin(v.h),-TI.G,TI.air*v.f*cos(v.h)]}
 TI.lance=(O,X,ac,v)=>{let T9=.5,u=null;for(let i=0;i<9;i++){const q=X(T9);u=[0,1,2].map(j=>(q[j]-O[j])/T9-.5*ac[j]*T9);T9=clamp(T9*hypot(...u)/v,.05,3)}return {u,T:T9}}
 TI.vole=(O,u,ac,o={})=>{
  const pas=.010,at=x=>[O[0]+u[0]*x+ac[0]*x*x/2,O[1]+u[1]*x+ac[1]*x*x/2,O[2]+u[2]*x+ac[2]*x*x/2];let p=at(0),pomme=null
  for(let x=0;x<3;x+=pas){const q=at(x+pas),h=B.touche(p,q,x+pas/2,o);if(h){const T9=x+pas*h.s;if(h.sorte==='pomme'){if(!pomme)pomme={...h,T:T9}}else return {T:T9,h,pomme,at}}p=q}
  return {T:3,h:{sorte:'loin',d:9},pomme,at}
 }
 const vitesse=(u,ac,x)=>[u[0]+ac[0]*x,u[1]+ac[1]*x,u[2]+ac[2]*x],norme=v=>{const L=hypot(...v)||1;return v.map(x=>x/L)}
 TI.vols=[]
 const part=(f,O,u,ac,o,fin)=>{const r=TI.vole(O,u,ac,o),v={f,O,u,ac,...r,t:0,fin,moi:o?.moi||0};f.etat='vol';f.o=null;v.fendue=r.h.o&&fendra(f,r)||null;TI.vols.push(v);return v}
 TI.essaie=(f,O,u,ac,o={})=>part(f,O,u,ac,o,null)
 const fendra=(f,r)=>{if(!['paillon','roue'].includes(r.h.sorte))return null;let m=.062,g=null;for(const q of A.fleches)if(q!==f&&q.o===r.h.o&&q.etat==='plantee'&&!q.fendue&&!q.dedans){const d=hypot(q.x-r.h.x,q.y-r.h.y);if(d<m){m=d;g=q}}return g}
 const plante=v=>{
  const {f,h}=v,d=norme(vitesse(v.u,v.ac,v.T)),p=v.at(v.T);f.t=0;f.etat='plantee';d[1]-=.13+.05*Math.random();d[2]+=(Math.random()-.5)*.16;{const L=hypot(...d);for(let i=0;i<3;i++)d[i]/=L}
  if(h.sorte==='loin'){A.ote(f);return}
  if(h.sorte==='cloche'){f.etat='chute';f.vx=-d[0]*3.2;f.vy=1.2;f.vz=(Math.random()-.5)*2;f.x=p[0]-d[0]*.1;f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=d;f.tourne=5+Math.random()*4;return}
  f.amp=h.sorte==='sol'?.030:h.sorte==='bois'?.055:.075;const e=h.sorte==='sol'?.13:h.sorte==='bois'?.05:.15
  B.miettes(p,d,{paillon:0xf0dc9a,roue:0xf0dc9a,pantin:0xf0dc9a,sol:typeof saisons12==='object'&&saisons12.air.sol>.4?0xf4f8ff:0x7fae4a,bois:0x9a6a3c}[h.sorte],h.sorte==='sol'?5:9)
  if(h.o){Vb.set(...d);h.o.updateWorldMatrix(true,false);Vb.transformDirection(town.matrixWorld);Vb.transformDirection(Va4.copy(h.o.matrixWorld).invert());f.o=h.o;f.dx=Vb.x;f.dy=Vb.y;f.dz=Vb.z;f.x=h.x+Vb.x*e;f.y=h.y+Vb.y*e;f.z=h.z+Vb.z*e
   const g=v.fendue;if(g&&!g.fendue){g.fendue=true;f.dedans=true;f.dx=g.dx;f.dy=g.dy;f.dz=g.dz;const l=A.LONG*g.e*.42;f.x=g.x-g.dx*l;f.y=g.y-g.dy*l;f.z=g.z-g.dz*l;f.amp=.02}}
  else{f.x=p[0]+d[0]*e;f.y=p[1]+d[1]*e;f.z=p[2]+d[2]*e;[f.dx,f.dy,f.dz]=d}
 }
 const Va4=new T.Matrix4()
 const bruits={
  corde(e){tone(205+60*e,84,.16,'triangle',.20);foley(1500,320,.07,.26);foley(2800,900,.26,.05*e)},paillon(){foley(230,70,.13,.42);tone(120,62,.12,'sine',.20)},roue(){bruits.paillon();foley(420,160,.09,.2)},pantin(){foley(180,60,.16,.40);tone(150,70,.14,'sine',.15)},
  sol(){foley(160,60,.10,.20)},bois(){foley(620,150,.09,.34);tone(240,170,.10,'triangle',.12)},pomme(){foley(1100,220,.10,.36);foley(500,120,.16,.2)},fend(){foley(2600,300,.16,.5);tone(880,300,.14,'square',.05);foley(900,200,.22,.3)},
  cloche(){for(const [f,l,g] of [[392,3.2,.20],[784,2.4,.11],[1178,1.7,.07],[1650,1.1,.045]])tone(f,f*.997,l,'sine',g);foley(2400,700,.05,.3)},loin(){}}
 TI.bruits=bruits
 TI.avance=d=>{
  for(let i=TI.vols.length-1;i>=0;i--){
   const v=TI.vols[i],f=v.f;v.t+=d;if(v.pomme&&!v.pomme.fait&&v.t>=v.pomme.T){v.pomme.fait=true;B.fendre(v.pomme.k,norme(v.u));bruits.pomme();v.perce?.()}
   if(v.t>=v.T){TI.vols.splice(i,1);plante(v);bruits[v.fendue?'fend':v.h.sorte]?.();if(v.h.sorte==='pantin')B.pousser(v.h.k,v.h.ou==='tete'?1.3:1);if(v.h.sorte==='cloche')B.sonner(1);v.fin?.(v);continue}
   const p=v.at(v.t),q=norme(vitesse(v.u,v.ac,v.t));f.x=p[0];f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=q;if(f.e<.92)f.e=min(.92,f.e+d*1.2)
  }
  for(const f of A.fleches)if(f.etat==='chute'){f.vy-=9*d;f.x+=f.vx*d;f.y+=f.vy*d;f.z+=f.vz*d;const a=f.tourne*d,c=cos(a),s=sin(a);[f.dx,f.dy]=[f.dx*c-f.dy*s,f.dx*s+f.dy*c];const h=lande.sol(f.x,f.z);if(f.y<h+.03){f.y=h+.03;f.etat='plantee';f.t=9;const L=hypot(f.dx,f.dz)||1;f.dx/=L;f.dz/=L;f.dy=-.02}}
  B.anime(d);A.trace(d)
 }
 const main={G:V(),D:V()}
 const tenir=(p,d)=>{
  const k=ease(p.leve.x),e=p.e.x*k*k,h=p.hv,F9=cap(h),R9=droite(h),dir=p.dir,ouvre=ease(clamp(.25+e)),lat=mix(.26,.40,ouvre),tourne=angleDiff(gateAngle+h,a.h),bras9=.43*sin(tourne)+sqrt(max(.02,.430-(lat+.43*cos(tourne))**2)),loin=min(bras9,mix(.66,.94,ease(min(1,e*1.25))))-.22*max(0,dir[1])
  const J=[P0.x+R9[0]*lat+dir[0]*loin,1.205+dir[1]*loin,P0.z+R9[1]*lat+dir[2]*loin],r0=cap(h+.38),O0=[P0.x+F9[0]*.54-R9[0]*.03,.95+.010*sin(t*1.7),P0.z+F9[1]*.54-R9[1]*.03],d0=norme([r0[0]*.80,-.55,r0[1]*.80]),D9=norme([0,1,2].map(i=>mix(d0[i],dir[i],k))),O=[0,1,2].map(i=>mix(O0[i],J[i],k))
  p.O=O;p.D=D9;p.psi=mix(.30,mix(.95,1.42,ease(clamp(.25+p.e.x))),ease(clamp(p.leve.x*1.6)));p.arc.vise(...O,...D9,mix(.52,.10,k));p.arc.tire(e,d)
  p.arc.point(main.G,A.main,.005);const n=p.arc.point(main.D,-.004,p.arc.coche.z+.02),q=p.prend
  if(q<1){const c=[P0.x-R9[0]*-.34-F9[0]*.12,.86,P0.z-R9[1]*-.34-F9[1]*.12],u=q<.5?ease(q*2):1-ease(q*2-1);if(p.suit>0){const s=ease(clamp(p.suit*3));n.x-=D9[0]*.16*s;n.y-=D9[1]*.16*s-.03*s;n.z-=D9[2]*.16*s}n.lerp(Va.set(...c),u*(p.suit>0?0:1))}
  const f=p.fleche;if(f){const c=p.arc.point(Va,0,p.arc.coche.z),L=A.LONG;if(q>=.62){f.x=c.x+D9[0]*L;f.y=c.y+D9[1]*L;f.z=c.z+D9[2]*L;[f.dx,f.dy,f.dz]=D9}else f.y=-60}
 }
 TI.pose=(G,D)=>{if(pastime?.kind!=='arc'||!pastime.O)return;a.body.updateWorldMatrix(true,false);const k=pastime.arrive;for(const [o,m] of [[G,main.G],[D,main.D]]){Vb.copy(m).applyMatrix4(town.matrixWorld);a.body.worldToLocal(Vb);o.lerp(Vb,k)}}
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='arc'||q.light||!p.O)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const k=ease(p.leve.x)*p.arrive,s=sin(t*1.7);r.rz-=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k;r.ty+=clamp(p.psi,0,1.22)*p.arrive;r.tx+=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k+.015*s;r.tz+=.10*k*p.e.x;r.px+=.03*k*p.e.x;r.pz+=.02*s*(1-k);r.py-=.02*k*p.e.x;return r}}
 const regard=(h,p9)=>[-sin(h)*cos(p9),sin(p9),-cos(h)*cos(p9)]
 const sous=(p,E,d)=>{
  const vers=x=>{const s=(x-E[0])/d[0];return [E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s]},mur=p.sorte==='pantin'?B.rail.x:p.sorte==='pomme'?B.lanceur.x-.6:p.sorte==='roue'?B.roue.x:null;if(d[0]>-.2)return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46];if(mur!==null)return vers(mur)
  let borne=-1e3;const w=vers(B.roue.x),v9=vers(B.rail.x);if(B.etat.pantins&&v9[2]>B.rail.z0-.3&&v9[2]<B.rail.z1+.3&&v9[1]>B.voie(v9[2])&&v9[1]<B.voie(v9[2])+2.3)borne=B.rail.x;if(hypot(w[1]-B.roue.g.position.y,w[2]-B.roue.z)<B.roue.R+B.roue.r+.12)borne=B.roue.x
  let q=E;for(let s=1.6;s<62;s+=.6){const n=[E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s],r=B.touche(q,n,0,p.mode==='essai'?{moi:0,large:1}:{moi:-1});if(r&&(r.sorte!=='pomme'||p.mode==='essai')&&r.sorte!=='bois'){return [0,1,2].map(i=>mix(q[i],n[i],r.s))}if(n[0]<borne)return vers(borne);q=n}
  return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46]
 }
 const force=e=>TI.V*(.55+.45*clamp(e))
 const regler=p=>{const N=TI.niveaux[p.niv],v=force(max(.35,p.e.x));if(N.aide===2){const {u}=TI.lance(p.tete||p.O,()=>p.X,[0,-TI.G,0],v);return norme(u)}const O=p.tete||p.O;return norme([0,1,2].map(i=>p.X[i]-O[i]))}
 const tremble=p=>{const N=TI.niveaux[p.niv],s=N.souffle*(1+2.6*Math.exp(-p.tenu*2.4)+2.4*ease((p.tenu-4.2)/4)),x=p.phase;return [s*(sin(x*1.31)+.45*sin(x*2.77+1.3)),s*(.8*sin(x*1.73+.6)+.4*sin(x*3.19))]}
 const bornes=p=>{p.h=clamp(p.h,W0-.43,W0+.43);p.p=clamp(p.p,-.12,.46)}
 const pousse=(p,dx,dy,v)=>{
  const k=2*Math.tan(TI.fov*deg/2)/innerHeight*mix(.72,1.45,ease((v-40)/900))*p.frein;p.bh-=dx*k;p.bp-=dy*k;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)}
 const bande=(p,qui)=>{if(p.etat!=='pret'||p.main)return false;p.main=qui;p.veut=1;p.tenu=0;p.phase=Math.random()*9;p.trace.length=0;foley(420,240,.16,.07);return true}
 const doigt=(p,quoi,e)=>{
  if(quoi==='down'){
   if(p.passe()){p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};return true}
   if(p.main&&p.main!=='clef'){p.second={id:e.pointerId,t:F.ms()};return true}
   if(!bande(p,e.pointerId))p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};p.der=[e.clientX,e.clientY,F.ms()];return true}
  if(quoi==='move'){if(p.attend?.id===e.pointerId){p.attend.x=e.clientX;p.attend.y=e.clientY;return true}if(p.main!==e.pointerId)return false;const m=F.ms(),[x,y,q]=p.der,dx=e.clientX-x,dy=e.clientY-y,v=hypot(dx,dy)/max(.004,(m-q)/1000);p.viv=mix(p.viv||0,v,.4);pousse(p,dx,dy,p.viv);p.der=[e.clientX,e.clientY,m];return true}
  if(p.attend?.id===e.pointerId)p.attend=null
  if(p.second?.id===e.pointerId){if(F.ms()-p.second.t<260)repose(p,true);p.second=null;return true}
  if(p.main===e.pointerId){quoi==='cancel'?repose(p):lache(p,.075);return true}return false
 }
 const repose=(p,dit)=>{p.main=null;p.veut=0;p.tenu=0;if(dit)foley(300,200,.12,.06)}
 const lache=(p,recul=0)=>{
  if(p.etat!=='pret'||!p.main)return;p.main=null;const e=p.e.x;if(e<.28){repose(p);return}
  if(recul){const L=p.trace;let i=L.length-1;while(i>0&&t-L[i][2]<recul)i--;if(L[i]&&p.viv>60){p.hv=L[i][0];p.pv=L[i][1];p.X=sous(p,p.E,regard(p.hv,p.pv));p.dir=regler(p)}}
  const N=TI.niveaux[p.niv],O=p.tete,u=p.dir.map(x=>x*force(e)),f=p.fleche;p.arc.lache();p.e.x=p.e.v=0;p.veut=0;p.fleche=null;p.suit=.42;p.prend=0;bruits.corde(e);F.tait();if(typeof manette==='object')manette.secouer?.(.25,.5,90)
  const v=part(f,O,u,vent(),{moi:0,large:N.large},q=>arrive(p,q));v.perce=()=>{p.touche=v.pomme};p.vol=v;p.etat='vol';p.T=0;p.fin=v.at(v.pomme&&!(v.h.o||v.h.sorte==='cloche')?v.pomme.T:v.T);p.perdue=null;if(!v.h.o&&!v.pomme&&v.h.sorte!=='cloche'){let cache=v.h.sorte==='loin';for(let i=2;i<19&&!cache;i++){const u=i/20,x=mix(P0.x,p.fin[0],u),z=mix(P0.z,p.fin[2],u);cache=mix(1.6,p.fin[1],u)<lande.sol(x,z)+.05}const q=manquee(p,v.T),e=cache?0:hypot(p.fin[1]-q[1],p.fin[2]-q[2])/2;if(cache)p.fin=[...q];p.perdue={C:p.fin.map((x,i)=>(x+q[i])/2),e:min(7,e)+1.25}}
  const pts=v.pomme?B.valeur(v.pomme,false,0):B.valeur(v.h,p.manche===2),beau=v.fendue||v.h.sorte==='cloche'||p.dernier&&pts>=8||pts>=10&&hypot(p.fin[0]-O[0],p.fin[2]-O[2])>27;p.suivie=beau&&v.T>.4&&p.mode!=='essai'||!!v.fendue;p.libre=p.mode==='essai';if(p.suivie)suspend(1.7,clamp(v.T/1.75,.2,.55))
 }
 const manquee=(p,T9)=>{if(p.sorte==='roue')return [B.roue.x,B.roue.g.position.y,B.roue.z];if(p.sorte==='pantin')return B.milieu('pantin',0,T9);if(p.sorte==='pomme')return [B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+1.7,B.lanceur.z];if(p.sorte==='paillon')return B.milieu('paillon',p.i);let m=9,k=0;for(const [i,q] of B.paillons.entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}return B.milieu('paillon',k)}
 const ecran=(q)=>{Va.set(...q).applyMatrix4(town.matrixWorld).project(camera);return [(Va.x*.5+.5)*innerWidth,(.5-Va.y*.5)*innerHeight]}
 const mots={10:['En plein c\u0153ur !','Dans l\u2019or !'],15:['La cloche !'],0:['À côté','Pas loin','Dans l\u2019herbe']}
 const arrive=(p,v)=>{
  if(pastime!==p)return;const h=v.pomme||v.h,finale=p.manche===2;let n=B.valeur(h,finale,0),texte='+'+n;const plus=v.fendue?5:0;n+=plus;p.pts[0]+=n;p.serie.push(n);p.bilan.push({sorte:h.sorte,n,fendue:!!v.fendue});p.etat='voir';p.T=0;p.hud?.maj(p.pts)
  if(v.fendue){p.faits.add('fendue');texte='+'+n;F.titre('Flèche fendue !','Cinq points de mieux',2.4);suspend(.5,.3);cheer(1)}else if(h.sorte==='cloche'){p.faits.add('cloche');F.titre('La cloche !','Toute la colline l\u2019a entendue',2.2);cheer(1)}
  else if(n>=10){cheer(.75);tone(784,1174,.18,'triangle',.07);tone(1174,1568,.2,'triangle',.05)}else if(n>=6)cheer(.3)
  const [x,y]=ecran(p.fin);F.points(n?texte:mots[0][floor(Math.random()*3)],x,y,n>=10?'or':n>=6?'bleu':n?'':'rien');if(typeof manette==='object'&&n)manette.secouer?.(.5,.2,70)
  if(p.mode==='essai')p.essais=(p.essais||0)+1
 }
 const marche9={leve:.40,bande:.62,tient:.35,lache:.45}
 const ordonne=(r,sorte,i,dans)=>{r.but={sorte,i};r.dans=dans;r.etat='attend'}
 const cible9=(r)=>{const b=r.but;return x=>B.milieu(b.sorte,b.i,x)}
 const rival=(r,d)=>{
  const n=r.n;if(!n||!r.arc)return;const g=n.os&&n.g.visible;r.arc.m.visible=!!g;r.T=(r.T||0)+d
  if(r.etat==='attend'){r.dans-=d;if(r.dans<=0){r.etat='leve';r.T=0}}
  else if(r.etat==='leve'&&r.T>marche9.leve){r.etat='bande';r.T=0}
  else if(r.etat==='bande'&&r.T>marche9.bande){r.etat='tient';r.T=0}
  else if(r.etat==='tient'&&r.T>marche9.tient*(r===RIV[2]?2.6:r===RIV[1]?1.6:.5)*(pastime?.etat==='voir'?.45:1)&&!(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif&&q.vy<1.2)))decocheRival(r)
  else if(r.etat==='lache'&&r.T>marche9.lache){r.etat='repos';r.T=0;r.fleche=null}
  const k=r.etat==='leve'?ease(r.T/marche9.leve):['bande','tient'].includes(r.etat)?1:r.etat==='lache'?1-ease(r.T/marche9.lache):0;r.k=k;r.tire=r.etat==='bande'?ease(r.T/marche9.bande):r.etat==='tient'?1:0
  if(r.but&&k>0&&r.etat!=='lache'){const X=cible9(r)(.6);r.cap=atan2(n.x-X[0],n.z-X[2]);r.haut=atan2(X[1]-1.1,hypot(X[0]-n.x,X[2]-n.z))+.05}
  if(!g){if(r.fleche&&r.fleche.etat==='corde')r.fleche.y=-60;return}
  const ps=angleDiff(r.cap??W0,n.h),cp=cos(r.haut||0),H=(i,f)=>{const o=n.os,b=OS[i]*12,h=handRest(f);return [0,4,8].map(j=>o[b+j]*h[0]+o[b+j+1]*h[1]+o[b+j+2]*h[2]+o[b+j+3])},L=H('avantG',-1),D9=H('avantD',1),c=cos(n.h),s=sin(n.h),z=n.g.scale,V9=q=>[n.x+(q[0]*c+q[2]*s)*z.x,ground(n.x,n.z)+(n.haut||0)+q[1]*z.y,n.z+(-q[0]*s+q[2]*c)*z.x],G9=V9(L),N9=V9(D9)
  const w=cap(r.cap??W0),dj=[w[0]*cp,sin(r.haut||0),w[1]*cp],dr=norme([w[0]*.62,-.78,w[1]*.62]),q=norme([0,1,2].map(i=>mix(dr[i],dj[i],k))),e=r.tire>0?clamp((((G9[0]-N9[0])*q[0]+(G9[1]-A.main*.58-N9[1])*q[1]+(G9[2]-N9[2])*q[2])/.58-r.arc.D.vide)/r.arc.D.allonge):0
  r.arc.vise(G9[0],G9[1]-A.main*.58,G9[2],...q,.12);r.arc.tire(e,d);if(k>.05&&!r.fleche&&r.etat!=='lache')r.fleche=A.neuve(r.k9,.60)
  if(r.fleche&&r.fleche.etat==='corde'){const f=r.fleche,m=r.arc.point(Va,0,r.arc.coche.z);f.x=m.x+q[0]*A.LONG*.6;f.y=m.y+q[1]*A.LONG*.6;f.z=m.z+q[2]*A.LONG*.6;[f.dx,f.dy,f.dz]=q}
 }
 const decocheRival=r=>{
  const p=pastime?.kind==='arc'?pastime:null,N=TI.niveaux[p?p.niv:0],f=r.fleche||A.neuve(r.k9,.6),O=f.y>-20?[f.x,f.y,f.z]:[r.n.x-.5,1.1,r.n.z],X=cible9(r),L=hypot(X(0)[0]-O[0],X(0)[2]-O[2]),s=r.err*(p?N.adresse:1.6)*(r.but.sorte==='pomme'?r.pomme*1.1:r.but.sorte==='cloche'?1.6:['roue','pantin'].includes(r.but.sorte)?1.15:1)*L,ex=gauss()*s,ey=gauss()*s*.85,ac=vent()
  const {u}=TI.lance(O,x=>{const q=X(x);return [q[0],q[1]+ey,q[2]+ex]},ac,TI.V);r.arc.lache();r.etat='lache';r.T=0;r.fleche=null;if(r.n.close<14)bruits.corde(.35)
  const v=part(f,O,u,ac,{moi:r.num,large:.06},q=>{if(!p||pastime!==p)return;const h=q.pomme||q.h,k=B.valeur(h,p.manche===2,r.num)+(q.fendue?5:0);p.pts[r.num]+=k;p.tirs[r.num]++;p.hud?.maj(p.pts);r.fait=true;if((p.T>.25||p.etat==='pret')&&Math.random()<(k>=10||!k?.55:.12)&&!p.main){F.dit((k>=8?r.bon:r.rate)[floor(Math.random()*(k>=8?r.bon:r.rate).length)],r.nom,2.6)}if(h.sorte==='cloche')cheer(.7)});return v
 }
 metiers.tire12=(Q,n,T9)=>{
  const r=n.rival12;coudes(Q,.5,-.5,.5);if(!r||!(r.k>.01)){Q.px=.02*sin(t*.4+n.graine);mainG(Q,-.27,.66,-.20);mainD(Q,-.02,.66,-.27);if(n.id==='josselin12'){mainD(Q,.22,.66,-.05);Q.cdx=1;Q.cdy=-.1;Q.trz=.05*sin(t*1.1)}Q.urx=.012*sin(t*2+n.graine);Q.sourcil=.2;return}
  const k=ease(r.k),e=r.tire,ps=clamp(angleDiff(r.cap,n.h),-.4,1.9),pi=r.haut||0,u=[-sin(ps)*cos(pi),sin(pi),-cos(ps)*cos(pi)],L0=[.02,1.055,-.175],g=mix(.30,.455,e),q=g-(r.arc.D.vide+r.arc.D.allonge*e)*.58
  Q.mgx=mix(-.27,L0[0]+u[0]*g,k);Q.mgy=mix(.66,L0[1]+u[1]*g+A.main*.58,k);Q.mgz=mix(-.20,L0[2]+u[2]*g,k);Q.mdx=mix(-.02,L0[0]+u[0]*q,k);Q.mdy=mix(.66,L0[1]+u[1]*q,k);Q.mdz=mix(-.27,L0[2]+u[2]*q,k);if(r.etat==='lache')Q.mdx+=.12*k;Q.cgx=-.35;Q.cgy=-.9;Q.cgz=.1;Q.cdx=1;Q.cdy=.22;Q.cdz=.8
  Q.try=clamp(ps,-.6,1.1)*k;Q.trx=.35*pi*k;Q.ury=(ps-1.05)*.5*k;Q.urz=-.35*pi*k;Q.sourcil=-.25*k;if(n.id==='griotte12'&&r.etat==='tient'){Q.clin=.6;Q.trz=.12*sin(t*3)}
 }
 TI.vie=d=>{
  const p=pastime?.kind==='arc'?pastime:null
  for(const [i,r] of RIV.entries()){r.num=i+1;r.k9=r.k;}
  for(const r of RIV){if(!r.n)continue;r.k9=r.plume;if(!p&&(!r.etat||r.etat==='repos')){r.pause=(r.pause??2+Math.random()*6)-d;if(r.pause<0&&!r.n.auJoueur&&r.n.close<34){r.pause=7+Math.random()*9;const u=Math.random();ordonne(r,u<.75?'paillon':'roue',u<.75?floor(Math.random()*4):floor(Math.random()*4),.1)}}rival(r,d)}
  if(!p){let k=0;for(let i=A.fleches.length-1;i>=0;i--)if(A.fleches[i].etat==='plantee'&&++k>14){A.fleches.splice(i,1);break}}
 }
 TI.cadre={b:[.28,.28],c:[.47,.57],y:1.36}
 const NEAR=camera.near,enJoue=(p,d)=>{
  const F9=cap(p.hc.x),b=(P0.x-p.E[0])*F9[0]+(P0.z-p.E[2])*F9[1],l=abs((p.E[0]-P0.x)*F9[1]-(p.E[2]-P0.z)*F9[0]),contre=p.etat!=='intro'&&l<1.3&&b<1.55&&b>-1.6,monte=p.etat==='pret'&&!!p.main&&contre||p.etat==='vol'&&!p.suivie&&p.T<.24&&contre
  p.corps??=F.fondu(a.root);p.corps.vers(contre?0:1,d,.13);a.shadow.visible=p.corps.v>.5;p.arc.m.visible=p.corps.v>.5;if(contre&&p.fleche?.etat==='corde')p.fleche.y=-60
  p.monte=clamp((p.monte||0)+(monte?d/.30:-d/.20));if(p.suivie&&p.etat!=='pret')p.monte=0;const k=.0022*sin(t*1.7),q=p.etat==='pret'
  p.vue.pose({k:p.monte,e:p.e.x,d,fov:p.o.f.x,aspect:camera.aspect||1.4,mx:clamp((p.hv-p.hc.x)*-.55,-.05,.05)+k,my:clamp((p.pv-p.pc.x)*.55,-.05,.05)+k*.7,fleche:q&&p.prend>=.62,prend:q?clamp((p.prend-.5)*2):0})}
 const large=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 const plan=p=>{
  const h=p.hc.x,pi=p.pc.x,F9=cap(h),R9=droite(h),A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),k=ease(p.leve.x)*ease(clamp(p.e.x*1.3)),E=(b,c,y)=>[P0.x-F9[0]*b+R9[0]*c,y,P0.z-F9[1]*b+R9[1]*c]
  if(p.etat==='intro'){let q=p.T,i=0;const L=p.plans;while(i<L.length-1&&q>L[i][0])q-=L[i++][0];const [d,E,E2,C,C2,f=44]=L[i],u=clamp(q/d),z=mix(u,ease(u),.45),saut=p.scene!==i;p.scene=i;return {E:E.map((x,j)=>mix(x,E2[j],z)),C:C.map((x,j)=>mix(x,C2[j],z)),fov:large(f,30),w:60,colle:true,saut}}
  if(p.etat==='vol'&&p.suivie){const v=p.vol,q=v.at(min(v.t,v.T)),d=norme(vitesse(v.u,v.ac,min(v.t,v.T))),l=mix(1.0,1.2,s),z=clamp(v.t*7);return {E:[q[0]-d[0]*l,q[1]-d[1]*l+.30,q[2]-d[2]*l-mix(.34,.58,s)],C:[q[0]+d[0]*1.1,q[1]+d[1]*1.1-.02,q[2]+d[2]*1.1],fov:large(40,24),w:z<1?22:60,colle:v.t>.16}}
  if(p.etat==='voir'&&p.suivie){const f=p.fin,L=hypot(f[0]-P0.x,f[2]-P0.z),u=[(P0.x-f[0])/L,(P0.z-f[2])/L],a9=.32+.20*min(1.6,p.T),haute=p.vol?.h?.sorte==='cloche',r=haute?3.9:2.2,c=cos(a9),q=sin(a9);return {E:[f[0]+(u[0]*c+u[1]*q)*r,f[1]+(haute?-1.15:.35),f[2]+(u[1]*c-u[0]*q)*r],C:f,fov:large(38,26),w:5}}
  if((p.etat==='vol'||p.etat==='voir')&&p.perdue){const q=p.perdue,O=E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),a=clamp(2*Math.atan(q.e/hypot(q.C[0]-O[0],q.C[2]-O[2]))/deg,5,30),u=p.etat==='voir'?1:ease(p.vol.t/max(.2,min(1.4,p.vol.T))*1.1);return {E:O,C:[0,1,2].map(i=>mix(p.X[i],q.C[i],u)),fov:large(a,a),w:p.etat==='voir'?9:7}}
  if(p.etat==='vol'||p.etat==='voir'){const f=p.fin,L=hypot(f[0]-P0.x,f[1]-1.6,f[2]-P0.z),v=p.vol,u=p.etat==='voir'?1:ease(v.t/max(.2,v.T)*1.1);return {E:E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),C:[0,1,2].map(i=>mix(p.X[i],f[i],u)),fov:large(clamp(2*Math.atan(1.12/L)/deg,5,24),clamp(2*Math.atan(.75/L)/deg,3.6,18)),w:p.etat==='voir'?10:8}}
  const e=1-k,K=TI.cadre,b=mix(mix(...K.b,s),mix(3.3,2.95,s),e),c=mix(mix(...K.c,s),mix(.55,.98,s),e),y=mix(K.y,mix(2.35,2.12,s),e),O=E(b,c,y),d=regard(h,pi-mix(0,.02,e));return {E:O,C:[O[0]+d[0]*20,O[1]+d[1]*20,O[2]+d[2]*20],fov:mix(large(27,21),large(47,36),e),w:p.main?9:5.5}
 }
 const suis=(p,d)=>{
  const q=plan(p),o=p.o;if(q.saut)coupe(p,q);else if(q.colle){for(let i=0;i<3;i++){o.E[i].x=mix(o.E[i].x,q.E[i],1-Math.exp(-d*26));o.E[i].v=0;o.C[i].x=mix(o.C[i].x,q.C[i],1-Math.exp(-d*30));o.C[i].v=0}}else for(let i=0;i<3;i++){glisse(o.E[i],q.E[i],q.w,d);glisse(o.C[i],q.C[i],q.w*1.1,d)}
  glisse(o.f,q.fov,q.w*1.05,d);TI.fov=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)
 }
 const coupe=(p,q=plan(p))=>{for(let i=0;i<3;i++){p.o.E[i].x=q.E[i];p.o.C[i].x=q.C[i];p.o.E[i].v=p.o.C[i].v=0}p.o.f.x=q.fov;p.o.f.v=0;TI.fov=q.fov;p.E=[...q.E];p.C=[...q.C]}
 const oeil=()=>{const p=pastime;if(p?.kind!=='arc'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);if(p.monte>0)p.vue.suis(camera);return true}
 let mire=null
 const faitMire=b=>{if(!F.dom)return;const S=svg;mire={o:F.el('div','mire12')};mire.bord=S('circle',{r:26,class:'bord'});mire.anneau=S('circle',{r:26,class:'anneau'});mire.point=S('circle',{r:3,class:'point'});mire.crans=[...'12345'].map((_,i)=>{const g=S('g',{class:'cran'});g.append(S('path',{d:'M-9 0h18',class:'bord'}),S('path',{d:'M-9 0h18'}),S('text',{x:17,y:6}));g.lastChild.textContent=i<4?B.paillons[i].pas:'cloche';return g});mire.devant=S('path',{d:'M-7 0h14M0-7v14',class:'devant'});mire.s=S('svg',{viewBox:'-60 -60 120 300'},...mire.crans,mire.bord,mire.anneau,mire.point);mire.o.append(mire.s);mire.d=F.el('div','devant12');mire.d.append(S('svg',{viewBox:'-10 -10 20 20'},mire.devant));b.append(mire.o,mire.d)}
 const montreMire=p=>{
  if(!mire)return;const on=p.etat==='pret'&&p.leve.x>.25&&p.X;mire.o.classList.toggle('la',!!on);const N=TI.niveaux[p.niv];let dv=false
  if(on){
   const d=regard(p.hv,p.pv);Va.set(p.E[0]+d[0]*20,p.E[1]+d[1]*20,p.E[2]+d[2]*20).applyMatrix4(town.matrixWorld).project(camera);const x=(Va.x*.5+.5)*innerWidth,y=(.5-Va.y*.5)*innerHeight,e=p.e.x;mire.o.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
   {const R9=(mix(42,17,ease(e))+(p.tenu>4.2?1.6*sin(t*30):0)).toFixed(1);mire.anneau.setAttribute('r',R9);mire.bord.setAttribute('r',R9)}{let k=p.sorte==='paillon'?p.i:-1,m=9;if(k<0)for(const [i,q] of [...B.paillons,...p.sorte==='libre'?[B.cloche]:[]].entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}mire.k=k}mire.o.classList.toggle('plein',e>.97);mire.o.classList.toggle('las',p.tenu>4.2)
   for(const [i,c] of mire.crans.entries()){const v=N.aide===1&&(i<2||['paillon','libre'].includes(p.sorte)&&(i<4||p.sorte==='libre')),q=i<4?B.paillons[i]:B.cloche;c.style.display=v?'':'none';if(v){const L=hypot(q.x-P0.x,q.z-P0.z),T9=L/force(max(.35,e)),ang=Math.atan(.5*TI.G*T9*T9/L),px=Math.tan(ang)/Math.tan(TI.fov*deg/2)*innerHeight/2;c.setAttribute('transform',`translate(0 ${px.toFixed(1)})`);c.classList.toggle('la',i===mire.k)}}
   if(N.aide===2&&['pantin','roue','pomme'].includes(p.sorte)&&e>.5){const i=p.sorte==='roue'?p.roue():0,q=p.sorte==='pomme'?B.pommes.find(q=>q.qui===0&&q.vif):true;if(q){const O=p.O,j=p.sorte==='pomme'?B.pommes.indexOf(q):i,M9=B.milieu(p.sorte,j,0),T9=hypot(M9[0]-O[0],M9[1]-O[1],M9[2]-O[2])/force(e),X=B.milieu(p.sorte,j,T9+.05),[u,v]=ecran(X);mire.d.style.transform=`translate(${u.toFixed(1)}px,${v.toFixed(1)}px)`;dv=true}}
  }mire.d.classList.toggle('la',dv)
 }
 let brise=null
 const faitVent=(b,p)=>{if(!F.dom)return;brise=null;if(TI.niveaux[p.niv].aide===0)return;const o=F.el('div','vent12');const f=svg('path',{class:'flamme'}),m=svg('path',{d:'M0 26V-24',class:'mat'}),r=svg('circle',{cx:0,cy:-26,r:2.6,class:'pomme'});o.append(svg('svg',{viewBox:'-44 -32 88 62'},f,m,r),F.el('span','',''));b.append(o);brise={o,f}}
 const montreVent=p=>{if(!brise)return;const v=B.vent,R9=droite(p.hv||W0),c=sin(v.hv??v.h)*R9[0]+cos(v.hv??v.h)*R9[1],k=clamp(v.vu*1.1),L=38*clamp(.35+k),s=c<0?-1:1,o=t*(3+5*k);let d='M0-22';const P9=[],Q9=[];for(let i=0;i<=6;i++){const u=i/6,x=s*L*u*mix(.35,1,clamp(abs(c)*1.6))*mix(.45,1,k),y=-14+u*(1-k)*24+3.4*k*sin(o-u*5)*u,h=8*(1-.7*u);P9.push(`${x.toFixed(1)} ${(y-h).toFixed(1)}`);Q9.unshift(`${x.toFixed(1)} ${(y+h).toFixed(1)}`)}brise.f.setAttribute('d','M'+[...P9,...Q9].join('L')+'Z');brise.o.lastChild.textContent=abs(c)*v.f<.12?'Calme':v.f<.45?'Doux':v.f<.95?'Franc':'Fort'}
 const tireVent=(p,doux)=>{const [m,M]=TI.niveaux[p.niv].vent,f=doux?.14:m+(M-m)*Math.random(),s=Math.random()<.5?0:PI;Object.assign(B.vent,{h:s+(Math.random()-.5)*1.3,f})}
 const vise0=(p,q,dh=.075,dp=-.045)=>{const E=[P0.x+1.1,1.7,P0.z-.85],L=hypot(q[0]-E[0],q[2]-E[2]);p.bh=atan2(E[0]-q[0],E[2]-q[2])+(Math.random()<.5?-1:1)*dh*(.5+Math.random()*.5);p.bp=atan2(q[1]-E[1],L)+dp}
 const annonce=p=>{
  const M=TI.manches[p.manche],[sorte,i]=M.tirs[p.tir],N=TI.niveaux[p.niv],S=B.etat;p.sorte=sorte;p.i=i;p.dernier=p.tir===M.tirs.length-1;p.etat='pret';p.T=0;p.touche=null;p.lance=0;tireVent(p,p.manche===0&&p.tir===0&&p.niv===0)
  S.roue=sorte==='roue'?[.75,1.0,1.3][p.niv]*(p.tir?-1:1):.30;S.pantins=sorte==='pantin';S.vite=N.vite;for(const r of RIV)r.fait=false
  if(sorte==='paillon'){vise0(p,B.milieu('paillon',i));F.dit(['Le paillon des douze pas','Le paillon des vingt pas','Le paillon des trente pas','Le paillon des quarante pas'][i],'',2)}
  else if(sorte==='roue'){vise0(p,[B.roue.x,B.roue.g.position.y,B.roue.z],.05,-.02);F.dit(p.tir?'La roue repart dans l\u2019autre sens':'Vise une cible de la roue, là où elle sera','',2.4)}
  else if(sorte==='pantin'){vise0(p,[B.rail.x,B.voie(57)+1.2,57],.02,-.03);F.dit('Un pantin traverse : vise devant lui','',2.4)}
  else if(sorte==='pomme'){vise0(p,[B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+3.0,B.lanceur.z-.6],.02,-.02);F.dit('Bande l\u2019arc : les pommes partent quand tu es en joue','',2.8)}
  else{vise0(p,[-86,12,57.4],.03,-.03);if(!p.tir)F.dit('Le plus loin rapporte le plus. La cloche vaut quinze','',3)}
  RIV.forEach((r,k)=>{const b=sorte==='paillon'?['paillon',i]:sorte==='roue'?['roue',(k+floor(Math.random()*2))%4]:sorte==='pantin'?['pantin',0]:sorte==='pomme'?['pomme',k+1]:r.finale;ordonne(r,b[0],b[1]||0,sorte==='pomme'?99:r.tot[0]+(r.tot[1]-r.tot[0])*Math.random()+(p.tir===0?.5:0))})
  p.reste=M.tirs.length-p.tir;dessineReste(p)
 }
 const dessineReste=p=>{if(!p.cadre)return;p.cadre.replaceChildren(...Array.from({length:TI.manches[p.manche].tirs.length},(_,i)=>F.el('i',i<p.tir?'tiree':i===p.tir?'la':'')))}
 const intro=p=>{
  const M=TI.manches[p.manche];p.etat='intro';p.T=0;p.tir=-1;if(p.cadre)p.cadre.replaceChildren();F.titre(M.nom,M.dit,2.7);tone(392,523,.22,'triangle',.07);later?.(()=>tone(523,784,.3,'triangle',.07),190);B.etat.pantins=p.manche===1;B.etat.vite=1.6;B.etat.roue=p.manche===1?.9:.3
  const c=B.milieu('cloche');p.scene=-1;p.plans=[
   [[1.5,[-55.9,1.80,59.2],[-55.5,1.72,55.4],[-51.2,1.30,57.2],[-51.2,1.24,56.3],40],[1.5,[-57.0,2.5,55.2],[-61.0,3.7,54.0],[-68.5,2.7,57.4],[-77,5.4,57],44]],
   [[2.9,[-61.4,2.9,60.6],[-64.4,4.6,53.4],[-66.4,2.9,57.9],[-74,5.2,57.6],44]],
   [[2.9,[c[0]+6.2,c[1]-1.3,c[2]+3.0],[c[0]+9.5,c[1]-1.6,c[2]+1.2],[c[0],c[1]+.2,c[2]],[c[0]-1,c[1]-.6,c[2]],42]]][p.manche];p.dure=p.plans.reduce((n,q)=>n+q[0],0)
 }
 const classe=p=>[0,1,2,3].map(i=>({i,score:p.pts[i]})).sort((x,y)=>y.score-x.score||x.i-y.i),qui=i=>i?RIV[i-1].nom:'Toi',plumeDe=i=>A.plumes[i?RIV[i-1].plume:TI.plume()]
 const lignes=p=>classe(p).map(q=>({nom:i9(q.i),score:q.score,moi:!q.i,a:plumeDe(q.i).a})),i9=i=>i?RIV[i-1].long:'Toi'
 const entre=p=>{p.etat='entre';p.T=0;const n=p.manche+1;F.panneau({titre:['Première manche','Deuxième manche'][p.manche],sous:'Ensuite : '+TI.manches[n].nom.toLowerCase(),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,boutons:[['Continuer',p.valide=()=>{if(p.etat==='entre'){F.leve();p.manche++;intro(p)}}]]})}
 const resultat=p=>{if(p.resultat)return p.resultat;const C=classe(p),place=C.findIndex(q=>!q.i)+1,premier=TI.manches[0].tirs.length;if(p.serie.slice(0,premier).every(n=>n>=10))p.faits.add('sansfaute');return p.resultat={place,...F.fini('arc',p.niv,p.pts[0],{place,faits:[...p.faits]})}}
 const bilan=p=>{
  p.etat='bilan';p.T=0;const r=resultat(p),place=r.place
  F.panneau({titre:['Le prix est à toi !','Deuxième place','Troisième place','Quatrième place'][place-1],sous:r.record?'Ton meilleur concours':'Ton record : '+F.jeux.arc.ecrit(F.meilleur('arc',p.niv)),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,note:r.prime?'Prime du jour : +'+r.prime+' pièces':place===1?'La prime du jour est déjà dans ta bourse.':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv,m=p.mode;p.end();TI.commence(m,n)}],['Ranger l\u2019arc',()=>p.end()]]})
  if(place===1){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later?.(coinSound,700)}else cheer(.4)
 }
 const solde=p=>{for(const r of RIV){if(r.fait||r.dans>90||!['attend','leve','bande','tient'].includes(r.etat))continue;if(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif)){r.etat='repos';r.fait=true;continue}decocheRival(r)}for(const v of [...TI.vols])if(v.moi&&v.fin){const f=v.fin;v.fin=null;f(v)}}
 const suite=p=>{if(p.mode!=='essai'&&p.tir>=0)solde(p);if(p.mode==='essai'){p.etat='pret';p.T=0;p.sorte='libre';if(p.essais%4===0&&p.essais!==p.ventA){p.ventA=p.essais;tireVent(p)}return}p.tir++;if(p.tir<TI.manches[p.manche].tirs.length)annonce(p);else if(p.manche<2)entre(p);else bilan(p)}
 const pas=d=>{
  const p=pastime;p.T+=d;p.arrive=min(1,p.arrive+d*2.2);{const k=ease(p.arrive),w=toWorld(mix(p.de[0],P0.x,k),mix(p.de[1],P0.z,k));a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
  if(held&&!p.main&&!p.cle){p.cle=true;if(['entre','bilan'].includes(p.etat)){if(p.T>.5){p.valide?.();return}}else if(p.passe()){}else if(!bande(p,'clef'))p.cleAttend=true}else if(held&&p.cleAttend&&p.etat==='pret'&&bande(p,'clef'))p.cleAttend=false
  if(!held&&p.cle){p.cle=p.cleAttend=false;if(p.main==='clef')lache(p)}
  if(p.attend&&p.etat==='pret'&&p.T>.12&&bande(p,p.attend.id)){p.der=[p.attend.x,p.attend.y,F.ms()];p.attend=null}
  {const c=controls(),x=c.strength?1:0;if(x||keys.size){let u=stickX,v=stickZ;u+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));v+=+(keys.has('KeyS')||keys.has('ArrowDown'))- +(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'));const L=hypot(u,v);if(L>.05){p.elan=min(1,(p.elan||0)+d*1.6);const s=(60+330*p.elan*min(1,L))*d*innerHeight/820;pousse(p,u/L*s*min(1,L),v/L*s*min(1,L),200)}else p.elan=0}}
  {const dy=angleDiff(yaw,p.yaw),dq=pitch-p.pitch;if(abs(dy)+abs(dq)>1e-5&&p.arrive>=1){p.bh+=dy*.42;p.bp-=dq*.42}p.yaw=yaw=p.yaw0;p.pitch=pitch=.16;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)}
  const N=TI.niveaux[p.niv],plein=p.e.x>.97;glisse(p.leve,p.main||p.etat==='vol'||p.suit>0?1:0,p.main?11:5.5,d);p.suit=max(0,p.suit-d);if(p.etat!=='intro'&&p.etat!=='bilan')p.prend=min(1,p.prend+d*(p.suit>0?0:1.9));if(p.prend>=.62&&!p.fleche&&p.etat!=='vol'){p.fleche=A.neuve(TI.plume());foley(900,600,.05,.08)}
  if(p.main&&p.prend>=.95){p.e.x=min(1,p.e.x+d/.72*(1.15-.35*p.e.x));p.tenu=plein?p.tenu+d:0;if(!plein&&(p.gri=(p.gri||0)-d)<0){p.gri=.085;foley(150+170*p.e.x,110+120*p.e.x,.055,.028+.02*p.e.x)}if(!plein&&p.e.x>=.97)tone(660,680,.05,'triangle',.05)}else if(!p.main)p.e.x=max(0,p.e.x-d*3.2)
  p.phase+=d;glisse(p.vh,p.bh,p.main?26:9,d);glisse(p.vp,p.bp,p.main?26:9,d);p.h=p.vh.x;p.p=p.vp.x;bornes(p);const s=p.e.x>.2?tremble(p):[0,0];p.hv=p.h+s[0]*p.e.x;p.pv=p.p+s[1]*p.e.x;p.trace.push([p.hv,p.pv,t]);if(p.trace.length>30)p.trace.shift();glisse(p.hc,p.h,p.main?17:7,d);glisse(p.pc,p.p,p.main?17:7,d)
  if(p.E){if(p.etat==='pret'){const r=regard(p.hv,p.pv);p.X=sous(p,p.E,r);let f=1;const L=p.sorte==='paillon'?[p.i]:p.sorte==='libre'?[0,1,2,3]:[];for(const i of L){const q=B.milieu('paillon',i),D=hypot(q[0]-p.E[0],q[1]-p.E[1],q[2]-p.E[2]),c=((q[0]-p.E[0])*r[0]+(q[1]-p.E[1])*r[1]+(q[2]-p.E[2])*r[2])/D,m=Math.acos(clamp(c,-1,1))*D/B.paillons[i].r;f=min(f,mix(.52,1,ease((m-.5)/1.1)))}p.frein=N.aide===1?mix(1,f,.4):f}else p.frein=1
   p.dir=p.X&&p.O?regler(p):regard(p.hv,p.pv)}
  a.h+=angleDiff(gateAngle+p.hv-p.psi,a.h)*min(1,d*(p.main?13:8));tenir(p,d);{const D9=p.D,c=p.arc.point(Vc,0,p.arc.coche.z);p.tete=[c.x+D9[0]*A.LONG,c.y+D9[1]*A.LONG,c.z+D9[2]*A.LONG]}
  if(p.etat==='intro'){if(p.T>p.dure||p.saute){p.saute=false;p.suivie=false;suite(p);const q=plan(p);q.E[0]+=.9;q.E[1]+=.25;coupe(p,q)}}
  else if(p.etat==='pret'){
   if(p.mode==='essai'&&t>(p.hop??t+4)){p.hop=t+6.5;B.lancer([[0,A.plumes[TI.plume()].a]],N.haut);foley(600,240,.12,.2)}else if(p.mode==='essai')p.hop??=t+4
   if(p.sorte==='pomme'&&!p.lance&&p.tenu>.25){p.lance=t;B.lancer([[0,A.plumes[TI.plume()].a],...RIV.map((r,i)=>[i+1,A.plumes[r.plume].a])],N.haut);foley(600,240,.12,.2);tone(392,880,.16,'triangle',.06);RIV.forEach((r,i)=>r.dans=[.0,.12,.3][i])}
   if(p.sorte==='pomme'&&p.lance&&!B.pommes.some(q=>q.qui===0&&q.vif)&&t-p.lance>.4&&p.main){p.lance=0;p.tenu=0;for(const r of RIV)if(r.etat==='attend')r.dans=99;F.dit('Raté ? On relance, garde l\u2019arc bandé','',1.8)}
   if(!p.lecon&&p.mode!=='essai'&&p.manche===0){const n=!p.main?0:p.e.x<.97?1:2;if(n!==p.dit9){p.dit9=n;F.consigne([{doigt:'Pose le doigt et garde-le',souris:'Appuie et garde appuyé',touches:'Tiens la touche Entrée',manette:'Tiens {A}'},{doigt:'Glisse pour viser',touches:'Vise avec les flèches',manette:'Vise avec un manche'},{doigt:'Lâche !'}][n],9)}}}
  else if(p.etat==='vol'){p.lecon=true;if(p.vol?.h.sorte==='loin'&&p.vol.t>1.5)p.vol.t=max(p.vol.t,p.vol.T-.02);if(!F.etat.faits.tir){F.etat.faits.tir=1;F.garder()}if(p.vol.fini)p.vol=null}
  else if(p.etat==='voir'){
   for(const r of RIV)if(!r.fait&&r.etat==='attend'&&p.mode!=='essai'&&r.dans<90)r.dans=min(r.dans,.12+.4*RIV.indexOf(r)*.5)
   const tous=p.mode==='essai'||p.sorte==='libre'&&!p.dernier||RIV.every(r=>r.fait||r.dans>90),D9=p.suivie?1.9:p.mode==='essai'?.75:1.05;if(p.T>D9&&(tous||p.T>(p.dernier?6:3.4))||p.saute&&p.T>.35){p.saute=false;const s=p.suivie;p.suivie=false;suite(p);if(s&&p.etat==='pret'){p.hc.x=p.bh;p.pc.x=p.bp;p.vh.x=p.bh;p.vp.x=p.bp;p.leve.x=0;coupe(p)}}}
  suis(p,d);TI.fov=p.o.f.x;enJoue(p,d)
 }
 TI.plume=()=>A.plumes[F.etat.choix.plume]?F.etat.choix.plume:'ecarlate';TI.arc=()=>{const k=F.etat.choix.arc,D=A.dessins[k];return D&&(!D.lot||F.etat.lots.includes(D.lot))?k:'if'}
 const touche=k=>{const p=pastime;if(k==='leave'){p.end();return}}
 TI.commence=(mode='concours',niv=0)=>{
  hush();closeSheet?.();goal=null;const rode=a.ride?.kind;if(a.ride)dismount(a,true);B.batir();A.poser();A.vide();TI.vols.length=0;B.pommes=[];for(const r of RIV){r.etat='repos';r.fleche=null}
  const de=toTown(a.x,a.z),v=camera.getWorldDirection(V()),e=toTown(camera.position.x,camera.position.z),c=toTown(camera.position.x+v.x*9,camera.position.z+v.z*9),b=F.ouvre('arc'),p={kind:'arc',mode,niv,label:'Bander',etat:'pret',sorte:'libre',T:0,manche:0,tir:-1,pts:[0,0,0,0],tirs:[0,0,0,0],serie:[],bilan:[],faits:new Set(),arrive:0,de:[de.x,de.z],trace:[],lecon:!!F.etat.faits.tir,essais:0,
   h:W0,p:.05,bh:W0,bp:.05,hv:W0,pv:.05,vh:res(W0),vp:res(.05),hc:res(W0),pc:res(.05),dir:[-1,0,0],e:res(0),leve:res(0),veut:0,main:null,tenu:0,phase:0,suit:0,prend:0,frein:1,psi:.3,fleche:null,arc:new A.Arc(TI.arc()),vue:new A.Vue(TI.arc(),TI.plume(),a),yaw,yaw0:yaw,pitch:.16,
   o:{E:[res(e.x),res(camera.position.y),res(e.z)],C:[res(c.x),res(camera.position.y+v.y*9),res(c.z)],f:res(49)},step:pas,key:touche,oeil,roue(){let m=9,k=0;for(let i=0;i<4;i++){const q=B.milieu('roue',i,0),d=hypot(q[1]-p.X[1],q[2]-p.X[2]);if(d<m){m=d;k=i}}return k},doigt:(q,x)=>doigt(p,q,x),passe(){if(['intro','voir'].includes(p.etat)&&p.T>.3){p.saute=true;return true}return false},
   end(){
    if(pastime!==p)return;if(p.etat==='vol'&&p.vol?.fin){const f=p.vol.fin;p.vol.fin=null;f(p.vol)}if(mode!=='essai'&&!p.resultat&&p.manche===2&&p.serie.length===12){solde(p);F.solder(resultat(p),p.resultat.place)}p.arc.finit();p.vue.finit();p.corps?.finit();a.shadow.visible=true;if(p.fleche)A.ote(p.fleche);p.sac?.removeFromParent();a.pose=null;B.etat.pantins=false;B.etat.roue=.3;B.vent.f=.4;pastime=null;F.ferme();hush();hudKey='';mire=brise=null;camera.near=NEAR;camera.updateProjectionMatrix();for(const l of a.legs||[]){l.px=null;l.swing=null}
    if(p.E&&roam.active){a.h=gateAngle+W0;yaw=a.h+.35;pitch=.16;zoom=7.06;kept=null;TI.sortie=TI.fov;focus.x=focus.y=focus.z=0}for(const r of RIV)if(r.etat==='attend')r.etat='repos';if(rode&&roam.active&&!roomNow)mountUp(a,rode,true)}}
  pastime=p;a.calm=1;a.armed=false;a.pose=TI.pose;F.presents();p.sac=group(a.body,.30,-.16,.10);{const M=new Mason();carquois9(M,A.plumes[TI.plume()].a,F.etat.lots.includes('carquois'));M.build(p.sac,{material:A.matiere()})}p.sac.rotation.set(-.22,.3,-.20)
  if(b){if(mode!=='essai'){p.hud=F.fanions([0,1,2,3].map(i=>({...plumeDe(i),nom:qui(i),moi:!i})));p.cadre=F.el('div','reste12');b.append(p.cadre)}faitVent(b,p);faitMire(b)}
  if(mode==='essai'){tireVent(p);Object.assign(B.etat,{roue:.6,pantins:true,vite:TI.niveaux[niv].vite});vise0(p,B.milieu('paillon',0),.02,-.02);p.etat='pret';F.dit('Tire où tu veux, aussi longtemps que tu veux','',3)}else intro(p)
  hudKey='';return p
 }
 const carquois9=(M,plume,or=true)=>{B.carquois(M,0,0,0,plume);if(or)for(const v of [-.10,.03,.13])M.lathe(0,v,0,[[.092,-.007],[.0985,-.003],[.0985,.003],[.092,.007]],0xf0c050,0,14)}
 const LOTS={carquois:{jeu:'arc',fait:'premier0',nom:'Le carquois des Lices',dit:'Cerclé d\u2019or. Tu le portes au pas de tir.',comment:'Première place par petite brise',forme:M=>carquois9(M,0xe0342c),vue:{ry:.5,rz:.35}},
  arclune:{jeu:'arc',fait:'premier1',nom:'La Lune claire',dit:'Un arc bleu de nuit, un croissant à chaque bout.',comment:'Première place par bon vent',forme:M=>A.dessins.lune.forme(M,.25),vue:{ry:PI/2-.35}},
  laurier:{jeu:'arc',fait:'premier2',nom:'La couronne de laurier',dit:'Elle se pose sur le heaume.',comment:'Première place par grand vent',ou:'tete'},
  arcsoleil:{jeu:'arc',fait:'premier2',nom:'Le Grand soleil',dit:'Le plus bel arc de la ville.',comment:'Première place par grand vent',forme:M=>A.dessins.soleil.forme(M,.25),vue:{ry:PI/2-.35}},
  arcpaon:{jeu:'arc',fait:'fendue',nom:'La Roue du paon',dit:'Trois plumes à chaque bout.',comment:'Fendre une flèche',forme:M=>A.dessins.paon.forme(M,.25),vue:{ry:PI/2-.35}}}
 Object.assign(F.lots,LOTS);A.dessins.lune.lot='arclune';A.dessins.soleil.lot='arcsoleil';A.dessins.paon.lot='arcpaon'
 if(typeof panes==='object'){wares.arc12={label:'Le tir',items:{}};panes.arc12=(body,cta)=>F.fiche(body,cta,'arc',{bouton:'Entrer au concours',lance:n=>TI.commence('concours',n),essai:n=>TI.commence('essai',n),options:refaire=>{
  const L=F.el('div','arcs12'),P9=F.el('div','plumes12');for(const k of A.ordre){const D=A.dessins[k],eu=!D.lot||F.etat.lots.includes(D.lot),b=button('',()=>{if(!eu)return;F.etat.choix.arc=k;F.garder();foley(420,240,.16,.1);refaire()},'arc12'+(k===TI.arc()?' on':'')+(eu?'':' clos')),c=document.createElement('canvas');b.disabled=!eu;b.setAttribute('aria-pressed',String(k===TI.arc()));b.append(c,F.el('strong','',D.nom),F.el('small','',eu?D.dit:F.lots[D.lot].comment));L.append(b);F.portrait(c,M=>D.forme(M,.22),{ry:PI/2-.30,rz:.18,large:110,haut:128})}
  for(const [k,q] of Object.entries(A.plumes)){const b=button('',()=>{F.etat.choix.plume=k;F.garder();foley(900,600,.06,.1);refaire()},'plume12'+(k===TI.plume()?' on':''));b.style.setProperty('--a',F.couleur(q.a));b.style.setProperty('--b',F.couleur(q.b));b.setAttribute('aria-label','Plumes '+q.nom.toLowerCase());b.setAttribute('aria-pressed',String(k===TI.plume()));b.append(F.el('i'),F.el('span','',q.nom));P9.append(b)}
  return [F.el('h3','','Ton arc'),L,F.el('h3','','Tes plumes'),P9]}})}
 TI.accueille=()=>openSheet({id:'tiralarc',name:'Le concours d\u2019arc',who:'Cornebut',tabs:['arc12'],say:'Tiens pour bander, glisse pour viser, et lâche quand ton c\u0153ur est d\u2019accord.',facing:-W0})
 doors.push({id:'tiralarc',name:'Tirer à l\u2019arc',x:-49.45,z:57.2,facing:W0,open:TI.accueille})
 listeners.push(name=>{
  if(!roam.active||!B.bati)return
  if(name==='draw'){for(const g of [B.roue.g,B.cloche.g])if(g){const v=hypot(here.x-B.pas.x,here.z-B.pas.z)<27;if(g.userData.sombre!==v){g.userData.sombre=v;g.traverse(o=>{if(o.isMesh)o.castShadow=v&&!R.software})}}
   const d=clamp(t-(TI.avant??t),0,.1);TI.avant=t;if(!d||roomNow||!B.maille.visible&&pastime?.kind!=='arc')return;TI.vie(d);TI.avance(d)}
  else if(name==='view'){const p=pastime?.kind==='arc'&&!sheet?pastime:null;if(p){camera.fov=TI.fov;camera.updateProjectionMatrix();montreMire(p);montreVent(p)}else if(TI.sortie){camera.near=NEAR;TI.sortie=mix(TI.sortie,49,.14);if(abs(TI.sortie-49)<.2)TI.sortie=0;else{camera.fov=TI.sortie;camera.updateProjectionMatrix()}}}
 })
 {const avant=enVue;enVue=function(k,x,z){const L=avant(k,x,z);return k==='lices'||k==='allee'&&x<-21?L+' tir':L}}
 const c12=(k,o)=>caracteres[k]={salut:'main',faire:[['tire12',40]],...o};c12('josselin12',{tenue:'hanches'});c12('eglantine12',{tenue:'ballants',salut:'tete'});c12('griotte12',{tenue:'ventre',salut:'main'});caracteres.cornebut12={tenue:'croises',salut:'chapeau',faire:[['hele',2.4],['appuie',6],['hele',2.4]]}
 const plumet=(M,on,c,x=.17,y=1.60,z=-.02,l=.30)=>{on('tete');for(const s of [-1,1])for(let i=0;i<6;i++){const u=i/6,v=(i+1)/6,w=q=>.045*sin(PI*clamp(.1+q*.85))**.7,p=(q,f)=>[x+f*w(q)+.02*sin(q*3),y+l*q*.75,z+.10+l*q*.85];M.sheet([p(u,0),p(u,s),p(v,s),p(v,0)],i%2?c:mixColor(c,0xffffff,.22),0)}}
 Object.assign(mises,{
  josselin12:{taille:[.93,1.05],port:{urx:-.05,trx:.04,sourcil:.25},spec:{style:'boucles',hair:0xb5482a,skin:skins[1],hat:'beret',hatColor:0xb52a2a,beard:'bouc',top:0xd98a1c,coupe:'losange',c2:0xb5401f,c3:0xfff0c8,basque:'etages',b2:0xfff0c8,b3:0xb5401f,manche:'creves',m2:0xfff0c8,m3:0xb5401f,low:0x6a2f24,bouffant:.3,trim:0xfff0c8,col:'rabat',colC:0xfff6e2,belt:0x5a2a1c,boots:true,iris:0x4a7a3a,bouche:{biais:1,w:.056}}},
  eglantine12:{taille:[.95,1.08],port:{urx:.03},spec:{style:'natte',ruban:0x9fcf6a,hair:0x1f1a1c,skin:skins[4],top:0x3f6b45,coupe:'lacee',c2:0x6fa05a,c3:0xe8d9a8,basque:'devant',b2:0x2f5238,b3:0xcfe0a8,sleeves:0xe9dfc0,manche:'galon',m2:0x3f6b45,m3:0xcfe0a8,low:0x4a3a2a,trim:0xcfe0a8,col:'montant',cape:0x2f5238,belt:0x5a3a22,boots:true,iris:0x5a7a3a,bouche:{w:.042}}},
  griotte12:{taille:[1.04,.90],port:{urx:-.08,trx:-.04,sourcil:.3},spec:{style:'chignonHaut',hair:0xd9d4cc,skin:skins[0],vieux:true,top:0x7a4a9a,coupe:'fleurs',c2:0xf0c0d8,c3:0xf6c244,robe:0x8a5aa8,basque:'etages',b2:0x6a3f88,b3:0xf3d9f0,apron:0xfff4e0,a2:0xb06a8a,bavette:false,sleeves:0xf3e6f0,manche:'uni',m3:0xb06a8a,trim:0xf3d9f0,col:'rabat',colC:0xffffff,belly:.04,belt:0x5a3a6a,nez:[.042,.036,.046],fard:.7,iris:0x5a6a9a,bouche:{w:.052,dy:.016}}},
  cornebut12:{taille:[1.14,.99],port:{urx:.04},spec:{style:'couronne',hair:0x8a7a68,beard:'fleuve',skin:skins[2],hat:'beret',hatColor:0x2f6b46,top:0x8a3226,coupe:'pourpoint',c2:0xa84a34,c3:0xf0c96a,basque:'plis',b3:0xf0c96a,manche:'revers',m2:0xf0c96a,m3:0x5a2018,low:0x3f3226,trim:0xf0c96a,col:'montant',belly:.08,belt:0x3a2218,boots:true,vieux:true,iris:0x5a4a2a}}})
 Object.assign(parures,{
  josselin12(M,on){plumet(M,on,0xf5b52e);gantelet5(M,on,-1,0x6a3a22);on('buste');M.strand([[-.17,1.0,-.12],[.0,.84,-.225],[.19,.65,-.2]],()=>.020,0x5a2a1c,9,5,{flat:1.6})},
  eglantine12(M,on){gantelet5(M,on,-1,0x4a3420);on('tete');minois19.houx(M,{av:34,co:26,ar:18,k:.040,vert:[0x4f8f3a,0x7fbe50],baies:[0xf3a0c0,0xf6d0e0,0xe06a9a],pique:0,L:.095,taille:.021})},
  griotte12(M,on){on('tete');lunettes5(M,0xd9a441,.074);gantelet5(M,on,-1,0x7a5a8a);on('tete');for(const [x,y,z] of [[.16,1.63,.05],[.20,1.58,.09]]){M.ball(x,y,z,.032,.032,.032,0xc01f3a,0,8);M.strand([[x,y+.03,z],[x-.02,y+.08,z-.01]],()=>.005,0x4f7a30,0,4)}},
  cornebut12(M,on){plumet(M,on,0xe0342c,-.17,1.58,.0,.36);on('buste');M.lathe(.23,.66,-.24,[[.010,-.11],[.026,-.02],[.050,.10],[.058,.13],[.050,.128]],0xf2e2bd,0,10,{rz:1.0,rx:.2});M.lathe(.23,.66,-.24,[[.050,.085],[.058,.098],[.054,.112]],0xf0b445,0,10,{rz:1.0,rx:.2});M.strand([[-.17,1.0,-.12],[.02,.82,-.245],[.21,.68,-.25]],()=>.013,0x2f6b46,9,5)}})
 const GENS=[
  {id:'josselin12',name:'Josselin Vif-Argent',job:'Tire plus vite que son ombre',at:RIV[0].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Tu veux un conseil ? Tire avant de réfléchir. Moi, ça me réussit presque.','Une fois, ma flèche est arrivée avant que je la lâche. Demande à n\u2019importe qui.','La cloche ? Je la fais sonner pour réveiller les paresseux.','Églantine gagne souvent. C\u2019est parce que je la laisse finir.']},
  {id:'eglantine12',name:'Dame Églantine',job:'Garde les bois du couchant',at:RIV[1].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Regarde le fanion, puis la cible. Jamais l\u2019inverse.','Quand le vent tourne, attends. Il finit toujours par se raviser.','Je compte trois battements de c\u0153ur, et je lâche au silence.','Les quarante pas ? C\u2019est la distance d\u2019un chevreuil poli.']},
  {id:'griotte12',name:'Mère Griotte',job:'Doyenne des archers',at:RIV[2].at,turn:W0-1.05,do:'tire12',spec:{},lines:['À mon âge, on ne vise plus la cible : on lui demande gentiment.','Les pommes, je les connais. J\u2019en ai épluché dix mille.','Prends ton temps, mon petit c\u0153ur. La cible, elle, n\u2019a rien d\u2019autre à faire.','Celui qui rit de mes lunettes finit derrière moi au classement.']},
  {id:'cornebut12',name:'Maître Cornebut',job:'Tient la butte',at:[-48.95,58.95],turn:-1.15,do:'hele',spec:{},lines:['Trois manches, douze flèches, et la colline pour juge.','L\u2019arc se choisit au plaisir de l\u2019\u0153il. Ils tirent tous aussi droit que toi.','On m\u2019a rendu des flèches plantées dans des choses que je ne nommerai pas.','Fendre une flèche ? J\u2019ai vu ça quatre fois. Trois fois, c\u2019était Griotte.']}]
 TI.peuple=()=>{for(const g of GENS){const n=naitre({...g,keeps:false});if(typeof dits==='object')dits[g.id]={l:g.lines};const r=RIV.find(r=>r.id===g.id);if(r){r.n=n;n.rival12=r;r.plume=r.k;r.k=0;r.etat='repos';r.arc=new A.Arc(r.arc,.58)}}}
 quarter='peuple';works.push(()=>TI.peuple())
 quarter='tir';works.push(()=>{post(-49.55,59.05,.40);meuble(-47.5,54.42,1.8,.5,0,true);meuble(-50.12,54.60,1.08,.66,0)})
}
//@@ cavalcade.js
'use strict'
const cavalcade12={vue:49,on:false}
{
 const C=cavalcade12,F=foire12,{res,glisse}=F,deg=PI/180,Va=V(),Vb=V()
 const ENTREE=[[0,23.5],[0,27],[0,31.5],[0,34.5],[.35,38],[.7,41.5],[.6,45],[.1,48.4],[0,52],[.6,56],[2.6,59.8],[6.5,62.6]]
 const BOUCLE=[[10,64.0],[13.8,65.8],[17.4,66.05],[21,66.1],[24.8,66.15],[28.8,66.3],[32.2,67.9],[34.5,71.3],[34.6,75.05],[34.8,77.5],[33.8,79.25],[33.2,79.85],[33.0,79.95],[30.8,79.4],[30.3,77.7],[30.9,76.15],[32.5,76.0],[32.7,74.3],[32.4,71.85],[31.0,69.5],[27.1,67.4],[26.6,67.95],[24.8,67.9],[21,67.95],[17.4,67.95],[14.0,66.96],[11.4,66.55],[8.4,67.5],[5.7,69.3],[2.7,71.05],[-.5,71.6],[-3.8,70.65],[-7.7,68.95],[-11.2,68.4],[-15.5,68.4],[-21,68.3],[-27,68.4],[-31.4,69.8],[-35.0,74],[-36.9,78.2],[-39.0,80.55],[-42.0,80.55],[-44.6,78.0],[-45.7,74],[-45.9,66],[-45.6,60.5],[-44.4,57.4],[-42.2,56.05],[-39.6,55.98],[-37.2,57.0],[-34.6,60.4],[-31.4,63.8],[-27,65.5],[-21,65.75],[-15.5,65.85],[-12.6,65.6],[-9,64.0],[-5,62.4],[0,61.9],[5,62.3]]
 const ARRIVEE=[-45.85,67.4],PAS=.5
 const HAIES=[{x:.68,z:42.6},{x:12.3,z:65.1,o:1},{x:28.2,z:66.3},{x:20.4,z:67.95,o:1},{x:0,z:71.6},{x:-19.2,z:68.35,o:1},{x:-45.75,z:74.4,un:1},{x:-34.2,z:60.9,o:1},{x:-19.2,z:65.8},{x:-5.17,z:62.52,o:1}]
 const BOTTES=[{x:5.4,z:62.5,cote:1},{x:7.0,z:68.35,cote:-1},{x:-45.9,z:63.6,cote:1},{x:-31.8,z:70.0,cote:-1,o:1},{x:-9.9,z:68.6,cote:1,o:1}]
 const courbe=P=>{const O=[],n=P.length,L=(a,b)=>sqrt(max(1e-3,hypot(b[0]-a[0],b[1]-a[1])));for(let i=0;i<n-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],e=P[min(n-1,i+2)],t1=L(a,b),t2=t1+L(b,c),t3=t2+L(c,e),m=max(2,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.2));for(let k=0;k<m;k++){const q=t1+(t2-t1)*k/m,O2=[];for(const j of [0,1]){const A1=(t1-q)/t1*a[j]+q/t1*b[j],A2=(t2-q)/(t2-t1)*b[j]+(q-t1)/(t2-t1)*c[j],A3=(t3-q)/(t3-t2)*c[j]+(q-t2)/(t3-t2)*e[j],B1=(t2-q)/t2*A1+q/t2*A2,B2=(t3-q)/(t3-t1)*A2+(q-t1)/(t3-t1)*A3;O2.push((t2-q)/(t2-t1)*B1+(q-t1)/(t2-t1)*B2)}O.push(O2)}}O.push([...P[n-1]]);return O}
 const lisser=(P,k)=>{for(;k--;){const Q=P.map(p=>[...p]);for(let i=1;i<P.length-1;i++)for(const j of [0,1])P[i][j]=Q[i-1][j]*.25+Q[i][j]*.5+Q[i+1][j]*.25}return P}
 const egal=P=>{const O=[[...P[0]]];let r=PAS;for(let i=1;i<P.length;i++){const [x0,z0]=P[i-1],[x1,z1]=P[i],L=hypot(x1-x0,z1-z0);let u=r;while(u<=L){O.push([mix(x0,x1,u/L),mix(z0,z1,u/L)]);u+=PAS}r=u-L}return O}
 const libre9=(x,z,S)=>{let m=9;for(const s of S){const dx=x-s.x,dz=z-s.z;let q;if(s.r)q=hypot(dx,dz)-s.r;else{let u=dx,v=dz;if(s.c!==undefined){u=dx*s.c-dz*s.s;v=dx*s.s+dz*s.c}q=hypot(max(0,abs(u)-s.w),max(0,abs(v)-s.d));if(!q)q=-.01}if(q<m)m=q}return m}
 const aise=function*(P,S){const n=P.length,N=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}),pres=[],D=new Float32Array(n),fixe=i=>i*PAS<11,courbe9=P.map((p,i)=>{const a=P[max(0,i-3)],b=P[min(n-1,i+3)];return ((a[0]+b[0]-2*p[0])*N[i][0]+(a[1]+b[1]-2*p[1])*N[i][1])/(9*PAS*PAS)}),plie=P.map((_,i)=>{let m=0;for(let j=max(0,i-7);j<=min(n-1,i+7);j++)if(abs(courbe9[j])>abs(m))m=courbe9[j];return m})
  for(let i=0;i<n;i++){const [x,z]=P[i];pres.push(S.filter(s=>{const r=s.r||hypot(s.w,s.d);return abs(s.x-x)<r+3.4&&abs(s.z-z)<r+3.4}));if(i%180===179)yield}
  const place=(i,o)=>min(1.72,libre9(P[i][0]+N[i][0]*o,P[i][1]+N[i][1]*o,pres[i]));for(let tour=0;tour<5;tour++){for(let i=0;i<n;i++){if(i%64===63)yield;if(fixe(i)||!pres[i].length)continue;let o9=D[i],m=place(i,D[i])+.012;for(let k=-9;k<=9;k++){const o=k*.125;if(o*plie[i]>.10)continue;const g=place(i,o)-.05*abs(o)-.03*abs(o-D[i]);if(g>m){m=g;o9=o}}D[i]=mix(D[i],o9,.8)}for(let k=0;k<9;k++){let av=D[0];for(let i=1;i<n-1;i++){const c=D[i];D[i]=av*.25+c*.5+D[i+1]*.25;av=c}}yield}
  return egal(lisser(P.map(([x,z],i)=>[x+N[i][0]*D[i],z+N[i][1]*D[i]]),5))}
 const dUnTrait=s=>{let r;while(!(r=s.next()).done);return r.value}
 C.tracer=()=>{if(!C.X)dUnTrait(tracerPeu());return C}
 const tracerPeu=function*(){
  const fin=BOUCLE.findIndex(p=>p[0]===-45.9),S=solids.filter(s=>s.x>-62&&s.x<40&&s.z>26&&s.z<88&&!s.toile&&!(typeof s.view==='number'&&s.view===3)),P=yield* aise(egal(lisser(egal(courbe([...ENTREE,...BOUCLE,...BOUCLE.slice(0,fin+7)])),14)),S),n=P.length,X=new Float32Array(n),Z=new Float32Array(n),H=new Float32Array(n),K=new Float32Array(n),W=new Float32Array(n)
  P.forEach(([x,z],i)=>{X[i]=x;Z[i]=z});for(let i=0;i<n;i++){const a=max(0,i-1),b=min(n-1,i+1),h=atan2(X[a]-X[b],Z[a]-Z[b]);H[i]=i?H[i-1]+angleDiff(h,H[i-1]):h}
  for(let i=0;i<n;i++){const a=max(0,i-3),b=min(n-1,i+3);K[i]=-(H[b]-H[a])/((b-a)*PAS)}
  const brut=new Float32Array(n);for(let i=0;i<n;i++){brut[i]=libre9(X[i],Z[i],S)-.45;if(i%200===199)yield}if(C.X)return
  Object.assign(C,{n,X,Z,H,K,W})
  const voie=(x,z)=>x>14&&x<30||x<-13.5&&x>-29?1.08:x>=30?1.25:x<-40&&z>58&&z<77?2.6:z<36?1.7:z<52?1.35:2.2;for(let i=0;i<n;i++){let m=9;for(let j=max(0,i-2);j<=min(n-1,i+2);j++)m=min(m,brut[j]);W[i]=clamp(min(m,voie(X[i],Z[i])),.30,3)}for(let k=0;k<4;k++)for(let i=1;i<n-1;i++)W[i]=min(W[i],(W[i-1]+W[i]+W[i+1])/3+.02)
  const pres=(x,z,r=1.1)=>{const L=[];for(let i=1;i<n-1;i++){const q=hypot(X[i]-x,Z[i]-z);if(q<r&&q<=hypot(X[i-1]-x,Z[i-1]-z)&&q<hypot(X[i+1]-x,Z[i+1]-z)&&(!L.length||i*PAS-L.at(-1)>6))L.push(i*PAS)}return L}
  C.passages=pres(...ARRIVEE,2.4);C.fin=C.passages.at(-1);C.depart=9.5;C.haies=[];C.bottes=[];HAIES.forEach((o,i)=>{for(const s of pres(o.x,o.z).slice(0,o.un?1:9))C.haies.push({...o,i,s})});BOTTES.forEach((o,i)=>{for(const s of pres(o.x,o.z))C.bottes.push({...o,i,s})});C.haies.sort((p,q)=>p.s-q.s);C.bottes.sort((p,q)=>p.s-q.s)
  C.virages=[];for(let i=floor(C.depart/PAS);i<n;i++){const k=abs(K[i]),v=C.virages.at(-1),q=i*PAS;if(k<.19)continue;if(v&&q-v.b<3.2){v.b=q;v.k=max(v.k,k)}else C.virages.push({a:q,b:q,k,g:Math.sign(K[i])})}C.virages=C.virages.filter(v=>v.b-v.a>1.4&&v.a<C.fin);for(const v of C.virages)v.v=clamp(sqrt(21/v.k),6.3,9.5)
  C.tr=new Float32Array(n);for(let i=1;i<n;i++)C.tr[i]=C.tr[i-1]+(i*PAS<C.depart?0:PAS/min(10.6,sqrt(21/max(.05,abs(K[i])))))
  const G9=C.ecart=new Float32Array(n),T9=S.filter(s=>s.tall!==false||s.r),vue9=(i,q)=>{const i9=max(0,i-4),j=max(0,i9-10),h=lit(H,max(0,i9-4)*PAS),mx=X[i],mz=Z[i],ex=mix(X[j],X[i9]+sin(h)*4.9,.5)+cos(h)*q,ez=mix(Z[j],Z[i9]+cos(h)*4.9,.5)-sin(h)*q,dx=mx-ex,dz=mz-ez,L=hypot(dx,dz)||1,fx=dx/L,fz=dz/L;let c=.42*q*q;for(const s of T9){const R9=s.r||hypot(s.w,s.d),ax=s.x-ex,az=s.z-ez;if(abs(ax)>L+R9+1||abs(az)>L+R9+1)continue
    let g=9,a9=0;if(s.r){a9=clamp((ax*fx+az*fz)/L)*L;g=hypot(ex+fx*a9-s.x,ez+fz*a9-s.z)-s.r;if(a9>L-.9)continue}else for(let u=0;u<L-.9;u+=.45){const q9=libre9(ex+fx*u,ez+fz*u,[s]);if(q9<g){g=q9;a9=u}}
    const g0=s.r&&a9<3.2?1.05:.6;if(g<g0)c+=(g0-g)*5*(1+1.6*(1-a9/L));if(s.r?0:libre9(ex,ez,[s])<1.3)c+=(1.3-libre9(ex,ez,[s]))*2.2}return c}
  const E9=new Float32Array(n);for(let i=20;i<n;i+=2){let m=1e9,o=0;for(const q of [0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4]){const c=vue9(i,q);if(c<m-.02){m=c;o=q}}E9[i]=o;if(i+1<n)E9[i+1]=o;if(i%16===0)yield}
  for(let k=0;k<3;k++){const B=Float32Array.from(E9);for(let i=0;i<n;i++){let v=0,w=0;for(let j=-5;j<=5;j++){const a=i+j;if(a<0||a>=n)continue;const p=6-abs(j);v+=B[a]*p;w+=p}E9[i]=v/w}}G9.set(E9)
 }
 const lit=(A,s)=>{const x=clamp(s/PAS,0,C.n-1.001),i=floor(x);return mix(A[i],A[i+1],x-i)}
 C.en=(s,u=0,o={})=>{const h=lit(C.H,s);o.x=lit(C.X,s)+cos(h)*u;o.z=lit(C.Z,s)-sin(h)*u;o.h=h;return o}
 C.niveaux=[{nom:'Au trot',dit:'Le cheval tient sa voie et saute presque seul.',v:.955,aide:1,mou:1.3,adv:[41.5,43.0,44.6]},{nom:'Au galop',dit:'À toi de prendre les virages et de lancer les sauts.',v:1,aide:.35,mou:.9,adv:[39.0,40.8,42.6]},{nom:'Ventre à terre',dit:'Tout va plus vite. Les autres aussi.',v:1.05,aide:0,mou:.5,adv:[38.6,39.7,40.9]}]
 const temps=s=>{const m=floor(s/60),r=s-m*60;return (m?m+' min ':'')+(m&&r<10?'0':'')+r.toFixed(2).replace('.',',')+' s'}
 C.temps=temps
 const gens=L=>L.map(M=>M.map(([n,s])=>[n,s]))
 const commun={niveaux:C.niveaux,ecrit:temps,bas:true}
 F.ordre.splice(2,0,'montre','haies')
 F.jeux.course={nom:'Contre trois cavaliers',court:'Trois cavaliers',lieu:'La porte',...commun,gens:gens([[['Rosemonde',40.4],['Ysolde',41.5],['Gaspard',42.6],['Garin',51.2]],[['Rosemonde',38.6],['Ysolde',40.2],['Gaspard',41.7],['Isaure',47.0]],[['Rosemonde',36.6],['Ysolde',37.7],['Gaspard',38.8],['Isaure',44.6]]])}
 F.jeux.montre={nom:'Contre la montre',court:'La montre',...commun,gens:gens([[['Rosemonde',38.4],['Ysolde',39.9],['Aubin',44.0]],[['Rosemonde',37.4],['Ysolde',38.9],['Aubin',43.0]],[['Rosemonde',36.2],['Ysolde',37.6],['Aubin',41.5]]])}
 F.jeux.haies={nom:'Course d\u2019obstacles',court:'Les obstacles',...commun,gens:gens([[['Ysolde',39.0],['Rosemonde',40.4],['Garin',47.0]],[['Ysolde',38.4],['Rosemonde',39.9],['Garin',46.0]],[['Ysolde',37.4],['Rosemonde',39.0],['Garin',44.5]]])}
 const RIV=[
  {nom:'Rosemonde',long:'Rosemonde Cours-Vite',monture:'blanc',look:{armure:'argent',cape:'pourpre',cimier:'blanc',lame:'claire',blason:'soleil'},a:0xb04fc0,b:0xffffff,style:{elan:1,garde:.2,virage:.97,saut:.05},mot:'Essaie de voir autre chose que ma cape.'},
  {nom:'Gaspard',long:'Gaspard Tête-au-Vent',monture:'pie',look:{armure:'bronze',cape:'tournoi',cimier:'cornes',lame:'mer',blason:'renard'},a:0xf0a03c,b:0x7a3a1c,style:{elan:1.35,garde:.0,virage:.88,saut:.22},mot:'Premier au premier virage, c\u2019est tout ce qui compte.'},
  {nom:'Ysolde',long:'Ysolde la Patiente',monture:'frison',look:{armure:'jade',cape:'foret',cimier:'eventail',lame:'claire',blason:'forge'},a:0x2f9a66,b:0xf6ead0,style:{elan:.55,garde:1,virage:1.02,saut:.03},mot:'La course se gagne à la fin. Comme la soupe.'}]
 C.rivaux=RIV
 const GS=11.5,VS=4.75
 const cavalier=(o={})=>({s:9.5,u:0,v:0,du:0,y:0,vy:0,end:1,h:0,saute:0,coup:0,fini:null,penal:0,haie:0,mainx:0,elan:0,pousse:0,...o})
 C.avance=(r,c,d,E)=>{
  const w=lit(C.W,r.s),k=lit(C.K,r.s),N=E.N,sol=r.y<=0&&r.vy<=0
  const veut=c.y<-.35?6.4:c.y>.35&&r.end>.02?13.0:10.6;r.pousse=mix(r.pousse,c.y>.35&&r.end>.02?1:0,min(1,d*4));r.end=clamp(r.end+d*(c.y>.35?-.17:c.y<-.35?.20:.055)*(sol?1:.3));let but=veut*N.v*(r.k||1)+r.elan
  if(r.arret!==undefined)but=max(0,(r.arret-r.s)*1.4);r.elan=max(0,r.elan-d*1.35);r.coup=max(0,r.coup-d);if(r.coup>0)but*=.62
  const q9=C.virages[r.vi||0];if(q9){if(r.s<q9.a){if(c.y<-.35&&!c.aide&&r.s>q9.a-14)r.retenu=1}else if(r.s<q9.b){if(!r.vire){r.choc9=0;r.vire=r.v>q9.v*1.13?2:1;if(r.vire===2)E.large?.(r,q9)}but=min(but,q9.v*(r.vire===2?.70:1.06))}
   else{r.vi=(r.vi||0)+1;if(r.vire===2)r.coup=max(r.coup,.3);else if(r.retenu&&!r.choc9){r.elan=min(4,r.elan+2.2+2*clamp((q9.k-.22)/.3));r.end=min(1,r.end+.10);r.virages=(r.virages||0)+1;E.virage?.(r,q9)}r.retenu=r.vire=0}}
  const tenue=12.5*(r.adresse||1),fuite=k*r.v*r.v;if(sol){r.v+=clamp(but-r.v,(r.fini===null?-9:-15)*d,(r.v<5?9:3.6+2.4*r.elan)*d);if(abs(fuite)>tenue)r.v-=min(r.v*.9,(abs(fuite)-tenue)*.17*d)}
  const pousseE=clamp(-(fuite-Math.sign(fuite)*tenue*.55)*(abs(fuite)>tenue*.55?1:0)*(r.vire===2?.26:r.vire===1?.08:.16),-3.6,3.6),vx=sol?c.x*(2.5+.20*r.v)+pousseE:r.du;r.du+=(vx-r.du)*min(1,d*(sol?8.5:.8))
  const cosp=r.v/hypot(r.v,r.du||0)||1;r.s+=r.v*cosp*d/max(.45,1-k*r.u);r.u+=r.du*d
  if(abs(r.u)>w){const g=Math.sign(r.u),f=max(0,r.du*g);r.u=g*w;if(f>.7&&r.v>4){const large=abs(fuite)>tenue*1.5;r.v*=1-min(large?.40:.30,f*(large?.12:.055));if(large)r.coup=max(r.coup,.42);r.choc=min(1,f/4);if(f>1.7)r.choc9=1;r.du=-g*f*.42;E.frotte?.(r,g,f)}else r.du=min(0,r.du*g)*g}
  if(c.saut&&sol&&r.v>3.5){r.vy=VS;r.y=.001;r.saute=1;r.appel=r.s;E.saute?.(r)}
  if(!sol||r.y>0){r.vy-=GS*d;r.y+=r.vy*d;if(r.y<=0){r.y=0;r.vy=0;r.saute=0;E.pose?.(r)}}
  const bond=()=>{r.vy=2.3;r.y=max(r.y,.02);r.saute=1};for(const o of E.haies){if(o.s<r.der||o.s>r.s+1.05||r.vues.has(o))continue;const nez=o.s>r.s;if(nez&&r.y>=.20)continue;r.vues.add(o);const bas=nez||r.y<.50;if(bas){if(o.bas>t){if(r.y<.2)bond();continue}r.v*=N.aide===1?.70:.46;r.coup=N.aide===1?.5:.95;r.elan=0;r.touches=(r.touches||0)+1;bond();E.renverse?.(r,o)}else{r.nettes=(r.nettes||0)+1;const a=o.s-r.appel,b=r.v*.40,q=abs(a-b)/max(1,b);if(q<.42){r.elan=min(3.2,r.elan+(q<.2?2.3:1.3));r.end=min(1,r.end+(q<.2?.20:.10));E.beau?.(r,o,q<.2)}if(r.vy<0&&r.y<.80)E.frole?.(r,o)}}
  for(const o of E.bottes){if(o.s-r.s>1.35||o.s-r.s<-1.0||r.vues.has(o))continue;const g=o.cote,u0=g>0?.10*w:-w-.5,u1=g>0?w+.5:-.10*w;if(r.y<.62&&r.u>u0-.22&&r.u<u1+.22){r.vues.add(o);r.v*=.60;r.coup=.4;r.paille=(r.paille||0)+1;r.du=-g*2.6;E.botte?.(r,o)}}
  r.der=r.s;r.h=lit(C.H,r.s)-atan2(r.du,max(3,r.v))*.8;if(r.fini===null&&r.s>=C.fin){const trop=(r.s-C.fin)/max(1,r.v);r.fini=E.temps-trop+r.penal;E.arrive?.(r)}return r
 }
 const voie9=(r,E,but,w)=>{
  const b=E.bottes.find(o=>o.s>r.s&&o.s-r.s<14),V9=[but];if(b)V9.push(but=-b.cote*w*.72);if(r.voie!==undefined)V9.push(r.voie);const autour=[];for(const q of E.tous){if(q===r||q.fantome)continue;const e=q.s-r.s,devant=e>-3.1&&e<7.5,vue=q===E.moi&&e>=2.8&&e<9;if(!devant&&!vue)continue;autour.push([q.u,devant?6-.35*max(0,e):3]);V9.push(q.u+1.64,q.u-1.64)}
  if(autour.length){const but0=but;let m=1e9;for(const v of V9){const u=clamp(v,-w*.95,w*.95);let k=abs(u-but0)*.6+abs(u-r.u)*.25-(v===r.voie?.35:0);for(const [u9,f9] of autour)k+=f9*max(0,1.58-abs(u-u9));if(b&&(b.cote>0?u>.10*w-.34:u<-.10*w+.34))k+=30;if(k<m){m=k;but=u}}}return r.voie=but}
 C.pense=(r,E,d)=>{
  const c=r.c??={x:0,y:0,saut:false},A9=r.A;c.saut=false;const loin=r.s+r.v*.62,k=lit(C.K,loin),w=lit(C.W,r.s+2),reste=(C.fin-r.s)/C.fin
  let but=clamp(k*9,-1,1)*w*.62*A9.virage+r.biais*w*.35;const h=E.haies.find(o=>o.s>r.s);if(h){const D=h.s-r.s,q=r.v*(.40+r.faute);if(D<q&&D>q-r.v*.05-.35&&r.y<=0&&!r.vues.has(h)&&r.prevu!==h){r.prevu=h;c.saut=true;r.faute=(Math.random()-.5)*2*(.10+A9.saut)}}
  but=voie9(r,E,but,w)
  c.x=clamp((clamp(but,-w*.92,w*.92)-r.u)*1.5-r.du*.22,-1,1);const kv=abs(lit(C.K,r.s+r.v*.45)),vi=C.virages[r.vi||0];if(r.vj!==(r.vi||0)){r.vj=r.vi||0;r.tard=Math.random()<(1-A9.virage)*3?2.4:0}c.y=vi&&r.s<vi.a&&r.v>vi.v*1.05&&vi.a-r.s<(r.v*r.v-vi.v*vi.v)/18+.7-r.tard?-1:0
  const plan=reste>.55?A9.elan:1-.4*A9.garde+(reste<.34?A9.garde*1.2:0);if(c.y===0&&r.end>.18&&plan>.8&&kv<.12&&sin(r.s*.21+r.biais*5)>-.2*plan)c.y=1;return c
 }
 const LARGE9=1.5,LONG9=2.85,etroit=s=>{for(let x=0;x<=14;x++)if(lit(C.W,s+x)*2<LARGE9+.06)return x;return 99}
 const epaule=(L,E,d=1/60)=>{
  const F9=E.file??=new Map(),r0=E.moi
  for(let tour=0;tour<2;tour++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   const p=L[i],q=L[j],e=q.s-p.s,cle=i*8+j;if(abs(e)>LONG9+1.2){F9.delete(cle);continue}
   let tete=F9.get(cle);if(tete===undefined||abs(e)>1.3)F9.set(cle,tete=e>0);if(E.N.aide===1&&abs(e)<=1.3&&(p===r0||q===r0))F9.set(cle,tete=q===r0)
   const A9=tete?q:p,R9=tete?p:q,eg=A9.s-R9.s,f=q.u-p.u,m=LARGE9-abs(f),manque=LONG9-eg
   if(manque<=0){if(m>.25&&manque>-.6)R9.v=min(R9.v,A9.v+.4);continue}
   const ou=etroit(A9.s-1),file=ou<=1||m>.62&&eg>2.0;if(file||ou<99&&manque/2.5>ou/max(4,R9.v)-.12){R9.v=min(R9.v,max(3.6,A9.v-.4-min(2.6,manque*3)));if(file&&m>0){const mord=max(0,min(1.34-abs(f),2.55-eg));R9.s-=min(manque,((ou<=1?1.2:.5)+7*mord)*d);R9.der=min(R9.der,R9.s)}}
   if(m<=0)continue;const g=f?Math.sign(f):(i+j)%2?1:-1,k=min(m,1.7*d+m*.09),pp=max(0,lit(C.W,p.s)+g*p.u),pq=max(0,lit(C.W,q.s)-g*q.u),y=min(k-min(k/2,pp),pq),x=min(k-y,pp);p.u-=g*x;q.u+=g*y
   if((q.du-p.du)*g<0){const n=(p.du+q.du)/2;p.du=n-g*.3;q.du=n+g*.3}if(m>.08&&abs(e)<2.2)E.serre?.(p,q);if(m-x-y>.3&&!file&&eg>.5)R9.v=min(R9.v,A9.v-1.6)}
  for(const p of L){const w=lit(C.W,p.s);p.u=clamp(p.u,-w,w)}}
 C.ecarts={LARGE9,LONG9}
 C.large=s=>lit(C.W,s)
 const BOIS=0x7a4d2c
 const metreHaie=M=>{M.box(0,.105,0,1,.17,.30,0x8a5a34,3);M.box(0,.195,0,1,.022,.33,0xa9713f,3);for(const s of [-1,1])M.box(s*.30,.10,-.158,.05,.13,.02,0xf6ead0,3)
  if(layered)for(let i=0;i<5;i++){futaie.touffe(M,-.40+i*.20,.33,.012*(i%2?1:-1),.165,{graine:40+i,n:7,nf:0,plat:.95,c:i%2?0x5d8f3a:0x548636,sway:.003});futaie.touffe(M,-.40+i*.20,.475,0,.135,{graine:60+i*3,n:6,nf:i%2?2:1,plat:.70,c:i%2?0x6a9c42:0x76a94a,fleurs:[0xffffff,0xf6c244,0xe0608a],sway:.003})}
  else for(let i=0;i<6;i++)M.ball(-.42+i*.168,.36,0,.155,.20,.17,i%2?0x5fa646:0x4f8f3a,6,7,{bump:.10})
  M.box(0,.625,0,1.012,.052,.062,0xfff6e4,3)}
 const poteauHaie=M=>{M.cyl(0,.44,0,.066,.072,.88,0xfff6e4,3,12);for(const y of [.24,.60])M.lathe(0,y,0,[[.070,-.075],[.0755,-.066],[.0745,.066],[.069,.075]],0xc8342a,3,12);M.lathe(0,.88,0,[[.066,0],[.092,.012],[.092,.030],[.050,.046],[.076,.088],[.090,.128],[.076,.170],[.040,.196],[0,.204]],0xf0b445,0,14);M.box(0,.04,0,.17,.08,.66,BOIS,3)}
 const APPEL=4.3,chevrons=M=>{for(let i=0;i<3;i++){const z=.62-i*.62;for(const s of [-1,1])for(const [e,y,c] of [[.040,0,0x4a2412],[0,.005,0xffc22e]]){const P=[[0,y,z-.34-e*1.4],[s*(.88+e),y,z-e*.9],[s*(.88+e),y,z+.21+e*.6],[0,y,z-.13+e]];if(s>0)P.reverse();M.sheet(P,c,0,{single:true,glow:e?0:.55})}}}
 C.formes={metreHaie,poteauHaie,chevrons};C.appel=APPEL
 C.cours=null;C.batir=()=>{C.frais();if(!C.g)C.cours=monter();if(C.cours){const s=C.cours;while(!s.next().done);C.cours=null}}
 C.preparer=force=>{if(!force&&R.software||typeof aisance!=='object'||!aisance.etaler)return;C.frais();if(C.g&&!C.cours||C.cours)return;const s=C.cours=monter();aisance.etaler(function*(){while(C.cours===s&&!s.next().done)yield;if(C.cours===s)C.cours=null;yield;if(!pastime)yield* invites();aisance.envoyer?.(C.g,...crew.slice(0,3).map(q=>q.root));fins14.annoncer?.(a.root,...crew.slice(0,3).map(q=>q.root),C.g)}(),'course')}
 C.frais=()=>{const h=typeof fete12==='object'&&!!fete12.on;if((C.g||C.X)&&C.hiver!==undefined&&C.hiver!==h){C.cours?.return?.();C.cours=null;if(C.g){C.montre(false);C.g.traverse(o=>o.geometry?.dispose());C.g.removeFromParent()}C.g=C.X=C.mf=null}C.hiver=h;return C}
 const monter=function*(){
  if(!C.X)yield* tracerPeu();const g=C.g=group(town);g.userData.q='course12';g.visible=false;C.bord=[];const M=new Mason(),r=dice(77),n=C.n,U=[],G=group(g),fixes=[];let foule=[]
  const loinDe=(x,z,s,m)=>{for(let i=0;i<n;i+=2)if(abs(i*PAS-s)>7&&hypot(C.X[i]-x,C.Z[i]-z)<m)return false;return true},S=solids.filter(s=>s.x>-62&&s.x<40&&s.z>26&&s.z<88)
  const fin=min(C.passages.length>1?C.passages[1]:C.fin,C.fin)+6
  let pas9=0;for(const c of [-1,1]){let prec=null;for(let s=C.depart+1;s<fin;s+=1.9){if(++pas9%5===0)yield
   const w=lit(C.W,s),q=C.en(s,c*(w+.78)),y=ground(q.x,q.z),juge=c>0&&abs(s-C.passages[0]-1.4)<4.4,tas=C.bottes.some(o=>o.cote===c&&abs(o.s-s)<2.5),ok=!juge&&!tas&&libre9(q.x,q.z,S)>.22&&loinDe(q.x,q.z,s,1.35)&&!U.some(p=>hypot(p[0]-q.x,p[1]-q.z)<1.1);if(!ok){prec=null;continue}U.push([q.x,q.z])
   M.cyl(q.x,y+.46,q.z,.035,.045,.92,0xf6ead0,3,6);M.ball(q.x,y+.95,q.z,.058,.058,.058,0xf0b445,0,7);M.cyl(q.x,y+.02,q.z,.13,.10,.05,BOIS,3,7)
   if(prec){const [X,Y,Z]=prec,P=Array.from({length:6},(_,i)=>{const u=i/5;return [mix(X,q.x,u),mix(Y,y,u)+.80-.16*sin(PI*u),mix(Z,q.z,u)]});M.strand(P,()=>.018,0xc8342a,9,5);const m=P[2];M.sheet([[m[0],m[1],m[2],0],[mix(X,q.x,.55),m[1]-.0,mix(Z,q.z,.55),0],[mix(X,q.x,.48),m[1]-.24,mix(Z,q.z,.48),.03]],[0x2f6fd6,0xf5b52e,0x2f8f6a,0xf6ead0][U.length%4],9)}prec=[q.x,y,q.z]
   if(r()<.62&&!C.bottes.some(o=>o.cote===c&&abs(o.s-s)<3.2)){const b=C.en(s+r(-.5,.5),c*(w+1.62+r(0,.35)));if(libre9(b.x,b.z,S)>.24&&loinDe(b.x,b.z,s,2.0)&&!foule.some(p=>hypot(p.x-b.x,p.z-b.z)<.62))foule.push({s,x:b.x,z:b.z,h:b.h+c*PI/2+r(-.25,.25)})}}}
  yield
  for(let s=C.depart;s<fin;s+=1.25){const k=lit(C.K,s+.6);if(abs(k)<.20)continue;const c=k>0?-1:1,w=lit(C.W,s),q=C.en(s,c*(w+.95));if(libre9(q.x,q.z,S)<.18||!loinDe(q.x,q.z,s,1.5))continue;{const y=ground(q.x,q.z),h=q.h+PI/2+r(-.06,.06);fixes.push([q.x,y,q.z,h]);C.bord.push([q.x,y+.262,q.z,h,1.04]);F.brins(M,q.x,y,q.z,h,.53,1,9);if(r()<.34)C.bord.push([q.x,y+.772,q.z,h+.16,.98])}}
  yield
  const pavois=(x,y,z,h,g)=>M.at(x,y,z,h,()=>{for(const s of [-1,1])M.cyl(s*.34,.62,.05,.032,.038,1.24,BOIS,3,6);M.box(0,.98,0,.96,.62,.05,0xfff6e4,3);M.box(0,1.305,0,1.02,.05,.075,0xf0b445,3);M.box(0,.655,0,1.02,.05,.075,0xf0b445,3);for(let i=0;i<3;i++){const a=g*(-.33+i*.27);for(const e of [-1,1]){const P=[[a-g*.10,.98+e*.25],[a+g*.05,.98+e*.25],[a+g*.19,.98],[a+g*.04,.98]];if(e*g<0)P.reverse();for(const f of [1,-1])M.sheet((f>0?P:[...P].reverse()).map(q=>[q[0],q[1],f*.032,.004]),0xc8342a,9,{single:true})}}})
  C.pavois=[];for(const v of C.virages){if(v.a>fin)continue;yield;const g=Math.sign(lit(C.K,(v.a+v.b)/2+.01)*(v.b-v.a>7?0:1)+lit(C.K,v.a+2)*.5)||v.g;for(const [s,e] of [[v.a-.6,1.25],[v.a+1.6,1.15],[v.a+3.6,1.15],[v.a+5.8,1.15]]){if(s>v.b+.5)continue;let pose=null;for(const x of [e,e+.35,e+.7,e+1.1]){const q=C.en(s,-g*(lit(C.W,s)+x));if(libre9(q.x,q.z,S)>.30&&loinDe(q.x,q.z,s,1.45)){pose=q;break}}if(!pose||C.pavois.some(p=>hypot(p.x-pose.x,p.z-pose.z)<1.25))continue;const o=C.en(max(C.depart,s-6.5));C.pavois.push({x:pose.x,z:pose.z});pavois(pose.x,ground(pose.x,pose.z),pose.z,atan2(o.x-pose.x,o.z-pose.z),g)}}
  for(const [x0,x1] of [[-27.6,-15.4],[18.9,23.6]])for(let x=x0;x<=x1;x+=2.05){const y=ground(x,67);M.cyl(x,y+.31,67,.030,.038,.62,0xf6ead0,3,6);M.ball(x,y+.64,67,.046,.046,.046,0xf0b445,0,6);if(x+2.05<=x1){const Y=ground(x+2.05,67);M.strand(Array.from({length:5},(_,i)=>{const u=i/4;return [x+2.05*u,mix(y,Y,u)+.54-.10*sin(PI*u),67]}),()=>.015,0x2f6fd6,9,4)}}
  yield
  {const q=C.en(C.passages[0]),w=2.95;M.at(q.x,0,q.z,q.h,()=>{for(const s of [-1,1]){M.cyl(s*w,2.45,0,.075,.10,4.9,0xf6ead0,3,9);for(let i=0;i<6;i++)M.lathe(s*w,.5+i*.72,0,[[.094,-.17],[.092,.17]],i%2?0xc8342a:0x2f6fd6,3,9);M.ball(s*w,5.02,0,.14,.14,.14,0xf0b445,0,10);M.lathe(s*w,0,0,[[.30,0],[.26,.16],[.12,.22]],limestone,2,9)}
   const X=14,Y=3;for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const a=-w+2*w*i/X,b=-w+2*w*(i+1)/X,s=u=>.16*(1-(u/w)**2),y0=4.72-j*.27,y1=y0-.27;for(const f of [-1,1])M.sheet(f>0?[[a,y0-s(a),.02,.004],[b,y0-s(b),.02,.004],[b,y1-s(b),.02,.012],[a,y1-s(a),.02,.012]]:[[b,y0-s(b),.0,.004],[a,y0-s(a),.0,.004],[a,y1-s(a),.0,.012],[b,y1-s(b),.0,.012]],(i+j)%2?0x2a1d1c:0xfff6e4,9,{single:true})}
   for(let i=0;i<12;i++)for(let j=0;j<2;j++)if((i+j)%2)M.box(-2.75+i*.5,.022,-.25+j*.5,.5,.012,.5,0x3a2a22,0,{skip:'u'});else M.box(-2.75+i*.5,.022,-.25+j*.5,.5,.012,.5,0xfff6e4,0,{skip:'u'})})}
  yield
  {const q=C.en(C.depart+2.3),w=2.35;M.at(q.x,0,q.z,q.h,()=>{for(const s of [-1,1]){M.cyl(s*w,2.45,0,.07,.10,4.9,0xf6ead0,3,9);M.ball(s*w,5.0,0,.14,.14,.14,0xf0b445,0,9);M.lathe(s*w,0,0,[[.28,0],[.24,.15],[.11,.2]],limestone,2,9)}M.strand(Array.from({length:9},(_,i)=>{const u=i/8*2-1;return [u*w,4.74-.30*(1-u*u),0]}),()=>.02,0xc8342a,9,5);for(let i=0;i<13;i++){const u=(i-6)/6.4,y=4.72-.30*(1-u*u);M.sheet([[u*w-.17,y,0,0],[u*w+.17,y,0,0],[u*w,y-.42,0,.035]],[0x2f6fd6,0xf6ead0,0xc8342a,0xf5b52e][i%4],9)}});for(const [s,u] of C.grille)M.at(0,0,0,0,()=>{const p=C.en(s+1.15,u);M.box(p.x,.021,p.z,.92,.012,.10,0xfff6e4,0,{ry:p.h,skip:'u'})})}
  yield
  for(const o of BOTTES){const h=C.bottes.find(k=>k.x===o.x&&k.z===o.z);if(!h)continue;const w=lit(C.W,h.s),u0=o.cote>0?.10*w:-w-.5,u1=o.cote>0?w+.5:-.10*w;for(let i=0;i<34;i++){const q=C.en(h.s+r(-.62,.62),r(u0-.2,u1+.2)),y=ground(q.x,q.z),a=r(tau),k=r(.06,.15);M.strand([[q.x-k*sin(a),y+.010,q.z-k*cos(a)],[q.x,y+.014+r(.010),q.z],[q.x+k*sin(a),y+.010,q.z+k*cos(a)]],()=>.0058,i%3?0xe6c676:0xc79a48,0,3)}}
  yield;{const m=M.build(G,{receive:true,cast:false});yield;if(!R.software&&m.geometry.index)morcele(m,(x,z)=>Math.floor(x/14+.5)+','+Math.floor(z/14+.5))}
  yield
  {const nombre=(f,n,mt=C.mat??=F.matiere())=>{const N=new Mason();f(N);const o=new T.InstancedMesh(N.geometry(),mt,n);o.count=0;o.frustumCulled=false;o.castShadow=!R.software;o.receiveShadow=true;G.add(o);o.userData.feuillu=N.feuillu;return o},l=HAIES.length
   C.mh=nombre(metreHaie,48);yield;C.mp=nombre(poteauHaie,l*2);yield;C.ma=nombre(chevrons,l,C.mat2??=F.matiere(true));yield;C.ma.castShadow=false;C.ma.setColorAt(0,K8.setHex(0xffffff));C.mb=F.bottes(G,BOTTES.length*5+C.bord.length,false,true);C.mb.frustumCulled=false;yield;for(const o of [C.mh,C.mp])o.castShadow=false;C.mp.setColorAt(0,K8.setHex(0xffffff));C.ms=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),BOTTES.length*5+C.bord.length+l);C.ms.castShadow=!R.software;C.ms.frustumCulled=false;G.add(C.ms);C.eh=HAIES.map(()=>({bas:0,a:0,va:0,tr:-9}));C.tb=BOTTES.map((_,i)=>tas(i));C.mo=F.ombres(G,fixes.length+l+BOTTES.length*5);C.fixes=fixes.length;fixes.forEach(([x,y,z,h],i)=>C.mo.poser(i,x,y+.017,z,h,.58,.37))
   yield;const f=C.mh.userData.feuillu;if(f?.n){const m0=futaie.matiere(0),m=C.mat3??=Object.assign(m0.clone(),{onBeforeCompile:m0.onBeforeCompile,customProgramCacheKey:m0.customProgramCacheKey});C.mv=new T.InstancedMesh(f.geometry(),m,48);C.mv.count=0;C.mv.frustumCulled=false;C.mv.receiveShadow=true;C.mv.visible=!!airs.uPret.value;if(!C.mv.visible)essences.feuillages.push(C.mv);G.add(C.mv)}else C.mv=null}
  C.foules=[];foule.sort((p,q)=>p.s-q.s);for(let i=0,L;i<foule.length&&C.foules.length<8;i+=L.length){const o=foule[i];L=[];while(i+L.length<foule.length&&L.length<7&&(p=>hypot(p.x-o.x,p.z-o.z)<11)(foule[i+L.length]))L.push(foule[i+L.length])
   const N=new Mason(true),e={value:new T.Vector4(0,0,0,0)};for(const p of L){const o={light:true,skin:pick(skins,floor(r(6))),hair:pick(hairs,floor(r(7))),top:pick([0x3f7257,0xb5552f,0x3f6fa8,0xc9a03a,0x7a4a9a,0xd98a58,0x2f8f6a,0xa03c33],floor(r(8))),low:pick([0x4a3a33,0x6a4a2a,0x33405a,0x5a2a24],floor(r(4))),laugh:r()<.7,style:pick(['court','carre','queue','long','boucle'],floor(r(5))),robe:r()<.4?pick([0x8a5aa8,0x6fa84c,0x9a4a30,0x3f7d8a],floor(r(4))):undefined,hat:r()<.34?pick(['beret','paille','bonnet','fichu'],floor(r(4))):undefined,hatColor:pick([0xb52a2a,0x2f6b46,0x2b5cad,0xf0b43c],floor(r(4)))};F.badaud(N,p.x,ground(p.x,p.z),p.z,p.h,o,r()<.22?.74:r(.94,1.08));if(L.indexOf(p)%3===2)yield}
   const m=N.build(G,{material:cityMaterial({uGait:e,uLook:{value:new T.Vector4(0,0,0,0)}}),receive:false,cast:false}),c=L.reduce((q,p)=>[q[0]+p.x/L.length,q[1]+p.z/L.length],[0,0]);C.foules.push({m,e,c,v:0,L});yield}
  {const D=group(G),q=C.en(C.passages[0],-(lit(C.W,C.passages[0])+.75));D.position.set(q.x,1.0,q.z);D.rotation.y=q.h;const N=new Mason();N.cyl(0,.75,0,.018,.022,1.6,BOIS,3,6);for(let i=0;i<6;i++)for(let j=0;j<4;j++){const s=(i+.0)/6,x0=i*.17,y0=1.50-j*.17;for(const f of [-1,1])N.sheet(f>0?[[x0,y0,0,.01*i],[x0+.17,y0,0,.01*(i+1)],[x0+.17,y0-.17,0,.01*(i+1)],[x0,y0-.17,0,.01*i]]:[[x0+.17,y0,-.004,.01*(i+1)],[x0,y0,-.004,.01*i],[x0,y0-.17,-.004,.01*i],[x0+.17,y0-.17,-.004,.01*(i+1)]],(i+j)%2?0x2a1d1c:0xfff6e4,9,{single:true})}N.build(D,{receive:false});C.drapeau=D}
  C.montre(false)
 }
 C.grille=[[9.6,-.78],[9.6,.78],[6.4,-.78],[6.4,.78]];C.montre=on=>{if(!C.g)return;C.on=on;C.g.visible=on;seen=''}
 {const avant=enVue;enVue=function(k,x,z){return avant(k,x,z)+(C.on?' course12':'')}}
 const M8=new T.Matrix4(),Q8=new T.Quaternion(),E8=new T.Euler(0,0,0,'YXZ'),S8=V(),P8=V(),K8=new T.Color(),met=(m,n,x,y,z,rx,ry,sx=1)=>{m.setMatrixAt(n,M8.compose(P8.set(x,y,z),Q8.setFromEuler(E8.set(rx,ry,0)),S8.set(sx,1,1)))}
 const tas=i=>{const o=BOTTES[i],h=C.bottes.find(k=>k.i===i);if(!h)return [];const w=lit(C.W,h.s),g=o.cote,u0=g>0?.10*w:-w-.5,u1=g>0?w+.5:-.10*w,n=max(2,Math.round((u1-u0)/1.0)),l=(u1-u0)/n,L=[];L.s=h.s;L.w=w;L.g=g
  for(let e=0;e<2;e++)for(let k=0;k<n-e;k++){const u=u0+(k+.5+e*.5)*l,q=C.en(h.s+.06*sin(k*7+e*3+i),u);L.push({n:L.length,u,e,l:l*.985,x0:q.x,z0:q.z,y0:ground(q.x,q.z)+.262+e*.512,h0:q.h+.09*sin(k*5+i*3+e*2)})}remonte(L);return L}
 const remonte=L=>{L.epars=false;for(const b of L)Object.assign(b,{x:b.x0,y:b.y0,z:b.z0,ry:b.h0,rx:0,vx:0,vy:0,vz:0,wx:0,wy:0,vif:false})}
 const eparpille=(L,r)=>{const f=[-sin(r.h),-cos(r.h)],d=[cos(r.h),-sin(r.h)];L.epars=true;for(const b of L){const pres=abs(b.u-r.u)<1.05,k=pres?1:b.e?.7:.35,l9=L.g*clamp((L.w+.85-L.g*b.u)*1.7,.5,4.6)*k,v9=(r.v*1.06+.6*Math.random())*k;Object.assign(b,{vif:true,vx:f[0]*v9+d[0]*l9,vz:f[1]*v9+d[1]*l9,vy:(1.5+1.1*Math.random()+.6*b.e)*k,wx:-(3+4*Math.random())*k,wy:L.g*(1+3*Math.random())*k*-1})}}
 const roule=(b,d)=>{b.vy-=9.8*d;b.x+=b.vx*d;b.y+=b.vy*d;b.z+=b.vz*d;b.ry+=b.wy*d;b.rx+=b.wx*d;const s=ground(b.x,b.z)+abs(cos(b.rx))*.262+abs(sin(b.rx))*.298;if(b.y<=s){b.y=s;if(b.vy<0)b.vy*=-.24;const k=Math.exp(-d*5.2),but=Math.round(b.rx/(PI/2))*PI/2;b.vx*=k;b.vz*=k;b.wy*=k;b.wx=(but-b.rx)*10;if(hypot(b.vx,b.vz)<.06&&abs(but-b.rx)<.012&&abs(b.vy)<.12)b.vif=false}}
 const ombre9=(n,x,y,z,ry,rx,a9,b9,c9)=>C.ms.setMatrixAt(n,M8.compose(P8.set(x,y,z),Q8.setFromEuler(E8.set(rx,ry,0)),S8.set(a9,b9,c9)))
 const voit9=(x,z,r)=>{if(R.software||typeof oeil14==='undefined')return true;const w=toWorld(x,z);return oeil14.voit(w.x,.8,w.z,r)}
 const poseHaies=(E,d)=>{let n=0,k=0,l=0,q9=0,o9=C.fixes,s9=0;const r=E.moi,ici9=C.en(r.s,r.u);let juste=false
  HAIES.forEach((o,i)=>{const h=C.haies.find(k=>k.i===i),st=C.eh[i];if(!h||!E.haies.some(k=>k.i===i)||o.un&&r.s>h.s+26)return
   if(st.bas>0){st.va+=(st.a<1.5?16:0)*d;st.a=min(1.5,st.a+st.va*d);if(t>st.bas){st.a=max(0,st.a-d*3);if(!st.a){st.bas=0;st.va=0}}}
   const w=lit(C.W,h.s)+.42,c=C.en(h.s);if(!voit9(c.x,c.z,w+2.5))return;const y=ground(c.x,c.z)+.01,u9=t-st.tr,a9=-st.a-(u9<1.2&&u9>=0?.17*Math.exp(-u9*4)*sin(u9*15):0),m=max(2,Math.round(2*w/1.02)),sx=2*w/m,rx=cos(c.h),rz=-sin(c.h)
   for(let j=0;j<m&&n<48;j++){const u=(j+.5)*sx-w;met(C.mh,n,c.x+rx*u,y,c.z+rz*u,a9,c.h,sx);C.mv?.setMatrixAt(n,M8);n++}const v=E.haies.find(q=>q.i===i&&q.s>r.s),D=v?v.s-r.s:99,b=r.v*.40,oui=r.fini===null&&r.y<=0&&r.v>3.5&&D<b*1.30&&D>b*.70;if(oui&&v===E.haies.find(q=>q.s>r.s))juste=true
   for(const s of [-1,1]){C.mp.setColorAt(k,oui?K8.setRGB(1.55,1.28,.72):K8.setRGB(1,1,1));met(C.mp,k++,c.x+rx*w*s,y,c.z+rz*w*s,a9,c.h)}C.mo.poser(o9++,c.x,y+.008,c.z,c.h,w,.24);ombre9(s9++,c.x-.33*sin(-a9)*sin(c.h),y+.33*cos(a9),c.z-.33*sin(-a9)*cos(c.h),c.h,a9,2*w,.64,.26)
   const p=C.en(h.s-APPEL),e=C.en(h.s-APPEL+.8),f=C.en(h.s-APPEL-.8);met(C.ma,l,p.x,ground(p.x,p.z)+.020,p.z,atan2(ground(e.x,e.z)-ground(f.x,f.z),1.6),p.h,lit(C.W,h.s-APPEL));C.ma.setColorAt(l++,oui?K8.setRGB(1.9,1.7,1.25):K8.setRGB(.95,.95,.95))})
  C.tb.forEach((L,i)=>{if(!E.bottes.some(k=>k.i===i))return;if(L.epars&&r.s>L.s+34&&!E.tous.some(q=>!q.fantome&&abs(q.s-L.s)<12))remonte(L);for(const b of L){if(b.vif&&d)roule(b,d);C.mb.placer(q9++,b.x,b.y,b.z,b.ry,b.rx,b.l/1.02,1,i*5+b.n);ombre9(s9++,b.x,b.y,b.z,b.ry,b.rx,b.l,.50,.56);if(!b.e||L.epars){const y=ground(b.x,b.z),e=1-.35*clamp((b.y-y-.27)*1.4);C.mo.poser(o9++,b.x,y+.017,b.z,b.ry,.58*b.l*e,.37*e)}}})
  C.bord.forEach(([x,y,z,h,l9],i)=>{if(hypot(x-ici9.x,z-ici9.z)>44||!voit9(x,z,2.2))return;C.mb.placer(q9++,x,y,z,h,0,l9/1.02,1,i);ombre9(s9++,x,y,z,h,0,l9,.50,.56)})
  for(const [m,c] of [[C.mh,n],[C.mv,n],[C.mp,k],[C.ma,l],[C.mb,q9],[C.mo,o9],[C.ms,s9]])if(m){m.count=c;m.instanceMatrix.needsUpdate=true}for(const m of [C.ma,C.mp])if(m.instanceColor)m.instanceColor.needsUpdate=true
  if(F.dom&&C.juste!==juste){C.juste=juste;document.body.classList.toggle('juste12',juste)}}
 {const avant=rideStep;rideStep=function(p,d,v,turn){avant(p,d,v,turn);const q=p.saut12,s=p.ride?.horse;if(!q||!s){if(q===null&&s){s.stand();p.saut12=undefined}return}
  const u=q.u,plie=sin(PI*clamp(u))**.7,b=.24*cos(PI*clamp(u*1.05));s.feet.forEach((f,i)=>{const av=i<2,[x,z]=s.spot(i,(av?-.30+.42*plie:.34-.30*plie*u));f.x=x;f.z=z;f.u=.5;f.from=0;f.lift=0;f.y=s.at.y+(av?.06+.46*plie*(1-.35*u)+b:.04+.40*plie*(.45+.55*u)-b)});p.ride.lean*=.5}}
 const place9=(p,r)=>{const q=C.en(r.s,r.u),w=toWorld(q.x,q.z),H=p.h;p.x=w.x;p.z=w.z;p.h=gateAngle+r.h;p.floor=ground(q.x,q.z)+r.y;if(p.ride)p.ride.v=r.v;if(r.saute)p.saut12={u:clamp(.5-r.vy/(2*VS))};else if(p.saut12)p.saut12=null;return H}
 const champ9=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 C.cadre={haut:1.35,pres:.7}
 const coin9=r=>{const S=solids.filter(s=>s.x>-62&&s.x<-20&&s.z>40&&s.z<90),s9=max(r.s,r.arret||0),b=C.en(s9,r.range||0),h0=lit(C.H,s9),A9=camera.aspect||1.4,couche=A9>1?1:0,tv=Math.tan(champ9(52,40)*deg/2)*A9,cw=min(430,.46*innerWidth)/innerWidth+.032,monde=[...(C.foules||[]).flatMap(q=>q.L),...folk.filter(n=>!n.absent&&!n.hors11&&n.x>-60)].map(p=>[p.x,p.z,.42]).concat((C.pavois||[]).map(p=>[p.x,p.z,.55]));let mieux=null
  for(const D of [5.2,4.7,4.2])for(const a9 of [.62,-.62,.9,-.9,.35,-.35,1.2,-1.2,1.5,-1.5]){const h=h0+PI+a9,f0=-sin(h),f1=-cos(h),ex=b.x-f0*D,ez=b.z-f1*D,k9=cw*D*tv*couche,L=hypot(D,k9),g0=(f0*D-f1*k9)/L,g1=(f1*D+f0*k9)/L,moi=-k9/D/tv;let c=(5.2-D)*.3+(libre9(ex,ez,S)<.4?8:0);for(const u of [.2,.4,.6])if(libre9(ex+f0*D*u,ez+f1*D*u,S)<.10)c+=3
   for(const [x9,z9,q] of monde){const X=x9-ex,Z=z9-ez,z=X*g0+Z*g1;if(z>D-.8)continue;if(z<.3){if(hypot(X,Z)<.7)c+=6;continue}const n=(Z*g0-X*g1)/(z*tv),w=q/(z*tv);if(abs(n)-w>1)continue;c+=couche&&n-w>1-2*cw?.1:abs(n-moi)<.36+w?5+w*4:w*3}
   if(!mieux||c<mieux.c)mieux={a:a9,D,c}}return mieux}
 const plan=(p,d)=>{
  const r=p.moi,serre=(a,b)=>{let m=0;for(let q=a;q<=b;q++)m=max(m,abs(lit(C.K,r.s+q)));return ease(clamp((m-.24)/.16))},vire=serre(-4,4),monte=serre(-9,4)
  const A9=camera.aspect||1.4,s9=clamp((A9-.5)/.8),e=clamp((r.v-6)/8),D=mix(5.4,4.6,s9)+.5*e-C.cadre.pres*monte,H9=mix(mix(3.05,2.28,s9),2.28,ease(clamp((39-r.s)/5)))+C.cadre.haut*monte,o=p.o
  if(p.etat==='avant'&&p.T<1.8){const u=ease(p.T/1.8),c=C.en(C.depart+5.3,mix(-1.55,1.25,u)),b=C.en(C.depart-1.4,mix(.25,-.1,u));return {E:[c.x,ground(c.x,c.z)+mix(1.05,1.45,u),c.z],C:[b.x,1.46,b.z],fov:champ9(48,42),w:20,colle:true}}
  const net=p.etat==='avant'&&p.T<1.9;if(p.etat==='photo'){const c=C.en(C.fin+2.9,mix(4.35,4.05,min(1,p.T*.4))),b=C.en(C.fin+.3,-.3);return {E:[c.x,1.12,c.z],C:[b.x,1.52,b.z],fov:champ9(51,48),w:60,colle:true}}
  if(p.etat==='apres'){
   const b=C.en(r.s,r.u),couche=A9>1?1:0,q=p.coin??=coin9(r),D9=q.D+mix(.5,0,s9),h9=r.h+PI+q.a+.05*sin(t*.3),ex=b.x+D9*sin(h9),ez=b.z+D9*cos(h9),fx=(b.x-ex)/D9,fz=(b.z-ez)/D9,fv=champ9(52,40),k9=(min(430,.46*innerWidth)/innerWidth+.032)*D9*Math.tan(fv*deg/2)*A9*couche,y=ground(b.x,b.z);return {E:[ex,y+1.55,ez],C:[b.x-fz*k9,y+(couche?1.62:mix(.62,.55,clamp((A9-.5)/.2))),b.z+fx*k9],fov:fv,w:6,colle:p.T<.05}}
  {const k=lit(C.K,r.s+8);if(abs(k)>.05)p.flanc=Math.sign(k)}const cote9=glisse(p.fl??=res(0),(p.flanc||1)*mix(.36,.66,s9)*clamp((min(lit(C.W,r.s-D),lit(C.W,r.s-D*.5))-.45)/.6),1.7,d||0)
  const me=C.en(r.s,r.u),c=C.en(r.s-D,r.u*.72+cote9),b=C.en(r.s+5.4+2*e,r.u*.55+cote9),h=glisse(p.hs??=res(lit(C.H,r.s)),lit(C.H,r.s),6,d||0),fx=-sin(h),fz=-cos(h);if(vire){c.x=mix(c.x,me.x-fx*D,vire);c.z=mix(c.z,me.z-fz*D,vire);b.x=mix(b.x,me.x+fx*3.4,vire);b.z=mix(b.z,me.z+fz*3.4,vire)}
  {const u=atan2(b.x-c.x,b.z-c.z),v=atan2(me.x-c.x,me.z-c.z),k=angleDiff(u,v),lim=mix(.14,.27,s9);if(abs(k)>lim){const q=v+Math.sign(k)*lim,L=hypot(b.x-c.x,b.z-c.z);b.x=c.x+sin(q)*L;b.z=c.z+cos(q)*L}}
  {const q=lit(C.ecart,r.s)*(p.etat==='avant'?0:1),h9=lit(C.H,r.s);c.x+=cos(h9)*q;c.z-=sin(h9)*q;b.x+=cos(h9)*q*.35;b.z-=sin(h9)*q*.35}
  const y=max(ground(c.x,c.z),ground(me.x,me.z)-.5),y1=ground(b.x,b.z);return {E:[c.x,y+H9+r.y*.30,c.z],C:[b.x,mix(y1,ground(lit(C.X,r.s),lit(C.Z,r.s)),.5)+1.22+r.y*.35,b.z],fov:champ9(56+9*e+4*r.pousse+3*min(1,r.elan/2),44+6*e),w:9,colle:net}
 }
 const Oq2={},refaire=q=>{q.fondu?.finit();q.fondu=null}
 const eclaircir=(p,d=0)=>{const E=p.E,r=p.moi;if(!E)return;const M9=C.en(r.s,r.u,Oq),mx=M9.x-E[0],mz=M9.z-E[2],L=hypot(mx,mz)||1,fx=mx/L,fz=mz/L,joue=p.etat!=='avant'||p.T>1.85
  for(const q of p.tous){if(!q.p)continue;const c=C.en(q.s,q.u,Oq2),hx=-sin(q.h),hz=-cos(q.h),f=q.fondu??=F.fondu(q.p.root);let gene=false;if(joue)for(let k=-1.1;k<=1.4;k+=.5){const x=c.x+hx*k-E[0],z=c.z+hz*k-E[2],a9=x*fx+z*fz,l=abs(x*fz-z*fx);if(a9>-.4&&a9<L-.9&&l<.74+.62*clamp(a9/L)||hypot(x,z)<1.55){gene=true;break}}
   let but=gene?0:1;if(q.fantome&&but&&abs(q.s-r.s)<2.6&&abs(q.u-r.u)<1.3)but=.34;f.vers(but,d);q.gene=gene;if(q.fantome&&p.spectre)p.spectre.m.opacity=.52*f.v;q.p.shadow.visible=f.v>.5&&!q.fantome}}
 const talons=p=>{const L=p.h9?.talons;if(!L)return;const V9=[];for(const [q,o] of L){const e=p.moi.s-q.s,on=p.etat==='court'&&p.moi.fini===null&&e>.95&&e<12&&(q.gene||e>4);if(on)V9.push({o,e,x:clamp((q.u-p.moi.u)*.11,-.28,.28)*innerWidth});else o.classList.remove('la')}
  V9.sort((x,y)=>x.e-y.e);V9.splice(2).forEach(q=>q.o.classList.remove('la'));if(V9.length===2){const [x,y]=V9[0].x<=V9[1].x?V9:[V9[1],V9[0]],m=max(0,112-(y.x-x.x))/2;x.x-=m;y.x+=m}
  for(const q of V9){q.o.classList.add('la');q.o.style.transform=`translateX(${q.x.toFixed(1)}px) translateX(-50%) scale(${(.80+.35*(1-clamp((q.e-1)/11))).toFixed(3)})`}}
 const NF=30,filet9=()=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=8;for(let i=0;i<=n;i++){const u=i/n,w=.5*sin(PI*u)**.7,y=.020*sin(u*7),a9=sin(PI*u)**1.4;for(const s of [-1,1]){P.push(s*w,y,.5-u);K.push(1,1,1,a9)}}for(let i=0;i<n;i++){const a9=i*2;I.push(a9,a9+1,a9+2,a9+1,a9+3,a9+2)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const souffler=(p,d)=>{
  if(!C.mf){C.mf=new T.InstancedMesh(filet9(),new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide}),NF);C.mf.frustumCulled=false;C.mf.renderOrder=3;C.g.add(C.mf);C.filets=[]}
  const L=C.filets;for(const f of L)f.t+=d;while(L.length&&L[0].t>L[0].vie)L.shift()
  if(d&&p.etat!=='avant')for(const q of p.tous){if(q.fantome||q.p&&!q.p.root.visible||q.v<7||q.s-p.moi.s>24)continue;const moi=q===p.moi,loin=abs(q.s-p.moi.s)
   q.vent=(q.vent||0)+d*(moi?15:7)*clamp((q.v-8.2)/3)*(q.elan>.6?1.6:1);if(q.vent>1&&L.length<NF){q.vent-=1;const s=Math.random()<.5?-1:1,o=C.en(q.s-.5-1.5*Math.random(),q.u+s*(.50+.55*Math.random()));L.push({x:o.x,z:o.z,h:o.h,y:ground(o.x,o.z)+q.y*.8+.05+.34*Math.random()**2,l:1.1+1.5*Math.random(),t:0,vie:.30+.16*Math.random()})}
   if(q.y<=0&&(q.pous=(q.pous||0)-d)<=0&&loin<20&&typeof fumees==='object'){q.pous=moi?.13:.20;const o=C.en(q.s-.95,q.u+(Math.random()-.5)*.36),w=toWorld(o.x,o.z),terre=o.x<-30||o.z>57&&o.x<-24;fumees.poussiere?.(w.x,ground(o.x,o.z)+.02,w.z,{n:terre?2:1,h:gateAngle+q.h+PI,v:1.1,ouvert:1.3,taille:terre?.28:.24,force:terre?.30:.22,vie:.55,haut:.32,rayon:.16,teinte:terre?fumees.teintes?.terre:undefined})}}
  L.forEach((f,i)=>{const u=f.t/f.vie,g=ease(clamp(u*4)),l=f.l*g*(1-.35*u),w=.034*(1-u*u);met(C.mf,i,f.x,f.y,f.z,0,f.h);C.mf.setMatrixAt(i,M8.scale(S8.set(w,1,l)))});C.mf.count=L.length;C.mf.instanceMatrix.needsUpdate=true}
 const suis=(p,d)=>{const q=plan(p,d),o=p.o;for(let i=0;i<3;i++)if(q.colle){o.E[i].x=q.E[i];o.C[i].x=q.C[i];o.E[i].v=o.C[i].v=0}else{glisse(o.E[i],q.E[i],q.w*1.15,d);glisse(o.C[i],q.C[i],q.w*.95,d)}q.colle?(o.f.x=q.fov,o.f.v=0):glisse(o.f,q.fov,min(q.w,6),d);C.vue=o.f.x;const k=p.secousse;p.secousse=max(0,k-d*2.4);p.E=o.E.map((x,i)=>x.x+(k?.05*k*k*sin(t*(61+i*13)):0));p.C=o.C.map(x=>x.x)}
 const oeil=()=>{const p=pastime;if(p?.kind!=='course'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);return true}
 const doigt=(p,quoi,e)=>{
  const n=F.ms();if(quoi==='down'){if(['photo','avant'].includes(p.etat)&&p.T>.4)p.presse=true;const or=e.target?.closest?.('#act');if(or||p.pouce){p.cmd.saut=true;return true}p.pouce={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,t:n,vy:0};return true}
  const q=p.pouce;if(!q||q.id!==e.pointerId)return quoi!=='move';if(quoi==='move'){const m=max(.004,(n-q.t)/1000),vy=(q.ay-e.clientY)/m;q.vy=mix(q.vy,vy,.5);if(q.vy>1500&&q.y-e.clientY>38&&!q.fait){q.fait=true;p.cmd.saut=true}if(q.vy<300)q.fait=false;q.ax=e.clientX;q.ay=e.clientY;q.t=n;const L=min(innerWidth,innerHeight)*.105;p.mx=clamp((e.clientX-q.x)/L,-1,1);p.my=clamp((q.y-e.clientY)/L,-1,1);if(abs(e.clientX-q.x)>L*1.25)q.x=e.clientX-Math.sign(e.clientX-q.x)*L*1.25;if(abs(e.clientY-q.y)>L*1.3)q.y=e.clientY+Math.sign(q.y-e.clientY)*L*1.3;montrePouce(p);return true}
  p.pouce=null;p.mx=p.my=0;montrePouce(p);return true}
 let rond=null;const montrePouce=p=>{if(!F.dom)return;const b=F.scene();if(!rond||!rond.isConnected){rond=F.el('div','pouce12',F.el('i'));b.append(rond)}const q=p.pouce;rond.classList.toggle('la',!!q);if(q){rond.style.transform=`translate(${q.x}px,${q.y}px)`;const L=min(innerWidth,innerHeight)*.075;rond.firstChild.style.transform=`translate(${p.mx*L}px,${-p.my*L}px)`}}
 const ecran=p=>{const b=F.scene();if(!b)return;p.h9={rang:F.el('strong','rang9'),temps:F.el('span','temps9'),tour:F.el('em','tour9'),souffle:F.el('i'),fil:F.el('div','fil12')};const g=F.el('div','selle12',p.h9.rang,F.el('div','',p.h9.temps,p.h9.tour),F.el('div','souffle12',p.h9.souffle));p.h9.pts=p.tous.map(r=>{const o=F.el('i',r===p.moi?'moi':'');o.style.setProperty('--a',F.couleur(r.a));p.h9.fil.append(o);return o});b.append(g,p.h9.fil);if(p.forme==='course'){const L=F.el('div','talons12');p.h9.talons=p.tous.slice(1).map((q,i)=>{const o=F.el('div','talon12',F.el('i'),F.el('span','',RIV[i].nom));o.style.setProperty('--a',F.couleur(q.a));L.append(o);return [q,o]});b.append(L)}}
 const peint=p=>{const h=p.h9;if(!h)return;const r=p.moi,L=C.fin-C.depart,rang=p.tous.filter(q=>q!==r&&!q.fantome&&(q.fini!==null?r.fini===null||q.fini<r.fini:r.fini===null&&q.s>r.s)).length+1;p.rang=rang;const c=p.forme==='course'?rang+(rang===1?'er':'e'):'';if(h.r!==c){h.r=c;h.rang.textContent=c;h.rang.classList.remove('saute');void h.rang.offsetWidth;h.rang.classList.add('saute')}h.temps.textContent=temps(p.temps+(r.penal||0));const tour=r.s<C.passages[0]?'Premier passage':'Dernier passage';if(h.t!==tour){h.t=tour;h.tour.textContent=tour;if(r.s>C.passages[0])F.titre('Dernier passage !','',1.6)}h.souffle.style.transform=`scaleX(${r.end.toFixed(3)})`;h.souffle.classList.toggle('bas',r.end<.2);p.tous.forEach((q,i)=>h.pts[i].style.left=(clamp((q.s-C.depart)/L)*100).toFixed(1)+'%')}
 const b36=(n,l)=>max(0,Math.round(n)).toString(36).padStart(l,'0').slice(-l)
 C.ecris=L=>L.map(([s,u])=>b36(s*20,3)+b36((u+3.2)*30,2)).join('');C.lis=q=>{const L=[];for(let i=0;i+5<=q.length;i+=5){const s=parseInt(q.slice(i,i+3),36)/20,u=parseInt(q.slice(i+3,i+5),36)/30-3.2;if(!isFinite(s)||!isFinite(u))return null;L.push([s,u])}return L.length>20?L:null}
 F.fantomeSain=v=>{const o={};if(v&&typeof v==='object')for(const k of ['0','1','2'])if(typeof v[k]==='string'&&v[k].length<4000&&/^[0-9a-z]*$/.test(v[k])&&C.lis(v[k]))o[k]=v[k];return o}
 F.etat.fantome??={}
 const SPECTRE=0x8fd0ff,lune9=()=>{const m=new T.MeshLambertMaterial({color:0xb4dcff,emissive:0x2f66a8,emissiveIntensity:.5,opacity:.52});if(R.software)m.transparent=true;else{m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor}return m}
 C.partants=(forme,niv)=>{const N=C.niveaux[niv],rang=forme==='course'?C.grille[2]:[9.5,0],moi=cavalier({a:0xe0342c,s:rang[0],u:rang[1],vues:new Set(),der:0,nom:'Toi',h:lit(C.H,rang[0])}),tous=[moi];if(forme==='course')RIV.forEach((R9,i)=>{const [s,u]=C.grille[[0,1,3][i]];tous.push(cavalier({s,u,a:R9.a,nom:R9.long,A:R9.style,vues:new Set(),der:0,biais:[-.5,.6,.1][i],faute:0,but:N.adv[[0,2,1][i]]+(Math.random()-.5)*.9,k:1,h:lit(C.H,s)}))});return {forme,niv,N,moi,tous,temps:0,trace:[],cmd:{x:0,y:0,saut:false},haies:C.haies.filter(o=>forme==='haies'||!o.o),bottes:forme==='montre'?[]:C.bottes.filter(o=>forme==='haies'||!o.o)}}
 C.lache=p=>{for(const q of p.tous){q.v=2;q.elan=q.fantome?0:1.2}if(p.cmd.y>.5)p.moi.elan=3}
 C.court=(p,d)=>{
  const r=p.moi,N=p.N;p.temps+=d;const c={...p.cmd};p.cmd.saut=false
  if(r.fini===null){
   const h=p.haies.find(o=>o.s>r.s),D=h?h.s-r.s:99;if(N.aide===1&&!c.saut&&D<r.v*.25&&D>r.v*.14&&r.y<=0&&!r.vues.has(h))c.saut=true
   if(N.aide){const w=lit(C.W,r.s),k=lit(C.K,r.s+r.v*.3),but=voie9(r,{...p,bottes:N.aide===1?p.bottes:[]},clamp(k*8,-1,1)*w*.15,w);c.x=clamp(c.x+(abs(c.x)<.25?clamp((but-r.u)*1.1-r.du*.2,-1,1)*N.aide*.8:0),-1,1);const vi=C.virages[r.vi||0];if(N.aide===1&&c.y>-.35&&vi&&r.s<vi.a&&r.v>vi.v*1.08&&vi.a-r.s<(r.v*r.v-vi.v*vi.v)/18+.5){c.y=-1;c.aide=true}}
  }else{c.x=clamp(((r.range||0)-r.u)*1.4-r.du*.3,-1,1);c.y=-1;c.saut=false}
  const tf=lit(C.tr,C.fin);for(const q of p.tous){if(q.fantome){const i=min(q.L.length-1.001,p.temps*5),j=floor(i),s=q.s;q.s=mix(q.L[j][0],q.L[j+1][0],i-j);q.u=mix(q.L[j][1],q.L[j+1][1],i-j);q.v=clamp((q.s-s)/max(d,.004),0,16);q.h=lit(C.H,q.s);continue}
   if(q===r){C.avance(r,c,d,p);continue}const e=C.pense(q,p,d);if(q.fini!==null){e.y=-1;e.saut=false;e.x=clamp(((q.range||0)-q.u)*1.4-q.du*.3,-1,1)}else if(C.fin-q.s>14){
     const but=q.but+N.mou*clamp((q.s-r.s)/14,-1,1),part=1-lit(C.tr,q.s)/tf,il=max(.8,but-p.temps);q.k=mix(q.k,clamp(tf/but*C.regle*(part*but/il)**1.6,.70,1.16),min(1,d*2))}C.avance(q,e,d,p)}
  epaule(p.tous.filter(q=>!q.fantome),p,d);if(r.fini===null){const n=floor(p.temps*5);while(p.trace.length<=n)p.trace.push([r.s,r.u])}
 }
 C.regle=1.03
 const Or={};
 const annonces=['À vos selles\u2026','Prêts\u2026','Au galop !']
 C.commence=(forme='course',niv=0)=>{
  hush();closeSheet?.();goal=null;const avant=a.ride?.kind||null,mien=avant||(steeds[purse.worn?.monture]&&purse.worn.monture!=='pied'?purse.worn.monture:null);
  C.batir();C.montre(true)
  if(a.ride?.kind!==(mien||'bai'))mountUp(a,mien||'bai',true)
  const depart=C.partants(forme,niv),{moi,tous}=depart
  const de=camera.position,v=camera.getWorldDirection(V()),e=toTown(de.x,de.z),c=toTown(de.x+v.x*8,de.z+v.z*8)
  const p={...depart,kind:'course',label:'Sauter',etat:'avant',T:0,mx:0,my:0,prete:!mien,avant,secousse:0,compte:-1,o:{E:[res(e.x),res(de.y),res(e.z)],C:[res(c.x),res(de.y+v.y*8),res(c.z)],f:res(49)},oeil,step:pas,doigt:(q,x)=>doigt(p,q,x),key(k){if(k==='leave')p.end();else if(k==='act')p.cmd.saut=true},
   frotte(r,g,f){if(r===moi){p.secousse=min(1,.35+f*.12);foley(700,180,.14,.22);manette?.secouer?.(.4,.2,80)}burst(corps(r),corps(r).h+g*PI/2,'dust')},
   saute(r){if(r===moi){foley(300,700,.22,.16);snort9()}},pose(r){const q=corps(r);burst(q,q.h+PI,'dust');if(r===moi){foley(170,60,.14,.36);tone(86,52,.10,'sine',.16);p.secousse=max(p.secousse,.25);manette?.secouer?.(.35,.1,60)}},
   frole(r,o){C.eh[o.i].tr=t;if(r===moi)foley(1300,420,.05,.16)},
    renverse(r,o){const st=C.eh[o.i];st.bas=t+3.4;st.va=max(4,r.v*1.9);st.a=max(st.a,.05);o.bas=t+3.4;const q=corps(r);burst(q,q.h,'block');foley(520,110,.18,.36);if(r===moi){p.secousse=.9;if(forme==='haies'){r.penal+=2;F.dit('Une haie à terre : deux secondes de plus','',1.6)}else F.dit('La haie ! Saute sur les flèches dorées','',1.8)}},
   botte(r,o){const q=corps(r),L=C.tb[o.i],y=(q.floor||0)+.55;if(L){eparpille(L,r);if(typeof fumees==='object')fumees.eclats?.(q.x-.9*sin(q.h),y,q.z-.9*cos(q.h),q.h,{n:18,v:3.4,taille:.10,teinte:fumees.teintes?.paille,ouvert:3.4,sol:.55})}burst(q,q.h,'dust');foley(260,80,.18,.34);foley(1500,500,.16,.12);if(r===moi){p.secousse=.8;F.dit('Contourne les bottes','',1.4)}},
   beau(r,o,tres){if(r!==moi)return;if(tres){F.points('Parfait !',innerWidth/2,innerHeight*.42,'or petit');tone(784,1174,.14,'triangle',.07)}else F.points('Bien !',innerWidth/2,innerHeight*.42,'bleu petit');cheer(tres?.5:.25)},
   virage(r){if(r!==moi)return;F.etat.faits.virage=1;F.points('Beau virage !',innerWidth/2,innerHeight*.42,'or petit');tone(587,1174,.18,'triangle',.08);foley(420,1500,.2,.16);cheer(.4);manette?.secouer?.(.15,.35,90)},
   large(r){if(r!==moi)return;p.secousse=max(p.secousse,.7);foley(900,160,.34,.30);burst(a,a.h,'dust');F.dit('Trop vite ! Retiens ton cheval avant le virage','',1.7)},
   serre(q,r){if((q===moi||r===moi)&&(p.dern||0)<t){p.dern=t+.5;foley(260,120,.10,.2);p.secousse=max(p.secousse,.2)}},
   arrive(r){r.elan=0;{const k=tous.filter(q=>q.fini!==null&&!q.fantome).length-1,L=p.couloirs??=[-2.2,-.72,.76,2.24];r.range=L.splice(L.reduce((m,u,i)=>abs(u-r.u)<abs(L[m]-r.u)?i:m,0),1)[0]??0;r.arret=C.fin+5.5-.4*k}
    if(r===moi)arrivee(p);else cheer(.3)},
   end(){if(pastime!==p)return;if(typeof ombres14==='object')ombres14.route=null;if(F.dom){C.juste=false;document.body.classList.remove('juste12')}if(moi.fini!==null&&!p.resultat)F.solder(resultat(p),p.resultat.place);pastime=null;for(const q of [a,...tous.map(corps)])F.anneau(q,true);C.montre(false);F.ferme();rond=null;hush();hudKey='';rends(p);const q=C.en(clamp(moi.s,0,C.fin+6),moi.u);a.saut12=undefined;if(p.prete||!avant)dismount(a,true);else if(a.ride)a.ride.v=0;const k=moi.fini!==null?[-43.2,65.2,PI]:[q.x,q.z,q.h],w=toWorld(k[0],k[1]);a.x=w.x;a.z=w.z;a.h=gateAngle+k[2];a.floor=ground(k[0],k[1]);here=toTown(a.x,a.z);for(const l of a.legs){l.px=null;l.swing=null}a.ride?.horse?.stand();yaw=a.h;pitch=.16;zoom=7.06;kept=null;C.sortie=C.vue;for(const n of folk)if(n.piste12){delete n.piste12;delete n.hors11}}}
  const corps=r=>r===moi?a:r.p;p.corps=corps
  if(forme==='course')recrute(p);else if(forme==='montre'){const L=F.etat.fantome?.[niv]&&C.lis(F.etat.fantome[niv]);if(L)revenant(p,L)}
  if(typeof ombres14==='object')ombres14.route=d=>{const s=moi.s+d;if(s>C.fin+8)return null;const q=C.en(s,0,Or);return toWorld(q.x,q.z)}
  pastime=p;a.pose=null;const b=F.ouvre('course');if(b)ecran(p);for(const st of C.eh)Object.assign(st,{bas:0,a:0,va:0,tr:-9});C.tb.forEach(remonte);F.presents();for(const q of tous)F.anneau(corps(q),q===moi,q===moi);for(const h of C.haies)h.bas=0;hudKey='';poseHaies(p,0);place9(a,moi);a.ride?.horse?.stand();return p
 }
 const snort9=()=>{if(typeof snort==='function')snort()}
 const invites=function*(){while(crew.length<3){const q=newcomer();q.id=null;q.code='';q.root.visible=q.shadow.visible=false;if(q.tag)q.tag.style.display='none';yield}
  let k=0;for(const q of crew){if(q.id||q.live||k>=RIV.length||pastime)continue;const R9=RIV[k++];dress(q,R9.look);q.root.traverse(m=>{m.castShadow=false});mountUp(q,R9.monture,true);q.root.visible=q.shadow.visible=false;yield}
  for(const {monture} of RIV)if(typeof steedShape==='function'&&yard.ready){steedShape(monture);yield}}
 const recrute=p=>{const corps9=[];C.gardes=crew.splice(0).sort((q,r)=>!!q.id-!!r.id);for(const q of C.gardes)q.root.visible=q.shadow.visible=false;RIV.forEach((R9,i)=>{let q=C.gardes[i];if(q)crew.push(q);else q=newcomer();q.id='c12'+i;q.code='';q.live=null;q.home=[0,0,0];if(q.tag)q.tag.style.display='none';dress(q,R9.look);q.root.traverse(m=>{m.castShadow=false});mountUp(q,R9.monture,true);q.root.traverse(m=>{if(m.isSkinnedMesh)m.castShadow=false});
  q.root.visible=q.shadow.visible=true;corps9.push(q);const r=p.tous[i+1];r.p=q;place9(q,r);q.ride?.horse?.stand()});p.corps9=corps9;C.garde9=true}
 const revenant=(p,L)=>{const q=(C.gardes=crew.splice(0),C.gardes[0]);for(const g of C.gardes)g.root.visible=g.shadow.visible=false;const f=q?(crew.push(q),q):newcomer();f.id='c12f';f.code='';f.live=null;f.home=[0,0,0];if(f.tag)f.tag.style.display='none';dress(f,myLook());mountUp(f,a.ride?.kind||'bai',true);f.root.visible=true;f.shadow.visible=false;const m9=lune9(),mis=[];f.root.traverse(m=>{if(m.isMesh){mis.push([m,m.material,m.renderOrder]);m.material=m9;m.renderOrder=40;m.castShadow=false}});const r=cavalier({p:f,a:SPECTRE,nom:'Ton fantôme',L,fantome:true,vues:new Set(),der:0,s:L[0][0],u:L[0][1]});p.tous.push(r);p.spectre={f,mis,m:m9};C.garde9=true}
 const rends=p=>{if(!C.garde9)return;C.garde9=false;for(const q of p.tous)refaire(q);if(p.spectre){for(const [m,x,o] of p.spectre.mis){m.material=x;m.renderOrder=o}p.spectre.m.dispose()}const mes=crew.splice(0);for(const q of mes){dismount(q,true);q.saut12=undefined;q.id=null;q.code='';q.root.visible=q.shadow.visible=false}crew.push(...C.gardes,...mes.filter(q=>!C.gardes.includes(q)));C.gardes=null}
 {const avant=tribuneA;tribuneA=function(){if(pastime?.kind!=='course'||!gradins)return avant();tribuneT=t;tribune.value=1;gradins.visible=true}}
 {const avant=roam.guests;roam.guests=d=>{if(pastime?.kind==='course')return;avant?.(d)}}
 const pas=d=>{
  const p=pastime,r=p.moi,N=p.N;p.T+=d
  {let x=p.mx,y=p.my;if(!p.pouce){x=stickX;y=-stickZ;x+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));y+=+(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'))- +(keys.has('KeyS')||keys.has('ArrowDown'))}p.cmd.x=clamp(x,-1,1);p.cmd.y=clamp(y,-1,1);if(held&&!p.tenait)p.cmd.saut=true;p.tenait=held}
  if(p.etat==='avant'){const n=p.T<1.0?-1:p.T<1.9?0:p.T<2.8?1:2;if(n!==p.compte){p.compte=n;if(n>=0){F.titre(annonces[n],'',n===2?1.1:.85);n===2?(tone(784,1174,.4,'triangle',.12),cheer(.9)):tone(392,392,.16,'triangle',.09)}}if(p.presse&&p.T<.9)p.T=.95;p.presse=false;p.cmd.saut=false;if(p.T>3.0){p.etat='court';p.T=0;C.lache(p);typeof whinny==='function'&&whinny()}}
  else if(p.etat==='court'||p.etat==='photo'||p.etat==='apres'){
   C.court(p,d)
   if(p.etat==='photo'){if(p.T>(p.serree?3.2:2.0)||p.presse&&p.T>.7){p.presse=false;p.etat='apres';p.T=0;F.scene()?.classList.remove('cliche12');if(F.dom)document.body.classList.remove('photo12')}}
   else if(p.etat==='apres'&&!p.bilan&&(p.T>.6)){const reste=p.tous.filter(q=>q.fini===null&&!q.fantome);if(!reste.length||p.T>4)bilan(p)}
  }
  p.presse=false;poseHaies(p,d);const H=a.h;place9(a,r);here=toTown(a.x,a.z);a.calm=1
  for(const q of p.tous)if(q.p){const f=q.p,L=hypot(f.x-a.x,f.z-a.z),H0=place9(f,q),vu=L<46;f.root.visible=vu;f.shadow.visible=vu&&!q.fantome;if(vu){rideStep(f,d,q.v,angleDiff(f.h,H0)/max(d,.004));animate(f,d);f.cape.flush()}f.accents.signal.visible=false}
  if((p.tri=(p.tri||0)-d)<0){p.tri=.4;for(const n of folk){let m=9;for(let i=0;i<C.n;i+=2)m=min(m,hypot(C.X[i]-n.x,C.Z[i]-n.z)-C.W[i]);if(m<1.0&&n.x>-60){if(!n.hors11){n.hors11=1;n.piste12=1}}else if(n.piste12&&m>1.3){delete n.piste12;delete n.hors11}}}
  for(const f of C.foules){const L=min(...p.tous.map(q=>{const o=C.en(q.s,0,Oq);return hypot(o.x-f.c[0],o.z-f.c[1])}));f.v=mix(f.v,L<17?1:L<30?.45:.12,min(1,d*3));f.e.value.z=f.v*(.55+.45*sin(t*7.5+f.c[0]));f.e.value.x=t*9;f.e.value.y=.10*f.v}
  if(C.drapeau){const on=r.s>C.fin-34||p.etat!=='court';C.drapeau.rotation.z=(on?.85*sin(t*6.5):.25*sin(t*1.4))-.2;C.drapeau.rotation.x=on?.25*cos(t*6.5):0}
  suis(p,d);eclaircir(p,d);talons(p);souffler(p,d);lecon(p);peint(p)
 },Oq={}
 const lecon=p=>{const r=p.moi,f=F.etat.faits;if(r.fini!==null)return
  if(!f.course&&p.etat==='avant'&&p.T>1.0&&!p.dit1){p.dit1=1;F.consigne({doigt:'Pose le pouce : vers le haut il galope, vers le bas il se retient',souris:'Appuie et glisse : vers le haut il galope, vers le bas il se retient',touches:'Flèche du haut : il galope. Flèche du bas : il se retient',manette:'Manche vers le haut : il galope. Vers le bas : il se retient'},3.2)}
  if(p.etat!=='court')return;const h=p.haies.find(o=>o.s>r.s),D=h?h.s-r.s:99;if(!f.course&&D<17&&D>7&&(r.nettes||0)<2&&p.dit2!==h){p.dit2=h;F.consigne({doigt:'Une haie ! Touche « Sauter » sur les flèches dorées',souris:'Une haie ! Clique « Sauter » sur les flèches dorées',touches:'Une haie ! Entrée sur les flèches dorées',manette:'Une haie ! {A} sur les flèches dorées'},1.9)}
  const v=C.virages[r.vi||0],V=v?v.a-r.s:99;if(!f.virage&&V<20&&V>8&&p.avis!==v){p.avis=v;F.consigne({doigt:'Virage serré : pouce vers le bas, puis vers le haut',souris:'Virage serré : glisse vers le bas, puis vers le haut',touches:'Virage serré : flèche du bas, puis flèche du haut',manette:'Virage serré : manche vers le bas, puis vers le haut'},1.9)}}
 const arrivee=p=>{F.anneau(a,false);const r=p.moi,autres=p.tous.filter(q=>q!==r&&!q.fantome),serree=autres.some(q=>abs(q.s-r.s)<3.2);p.serree=serree;p.etat='photo';p.T=0;F.tait();if(!F.etat.faits.course){F.etat.faits.course=1;F.garder()}suspend(serree?1.7:1.1,serree?.12:.22);foley(3200,900,.12,.4);cheer(1);const b=F.scene();if(b){b.classList.add('cliche12');document.body.classList.add('photo12');const o=F.el('div','eclair12');b.append(o);later(()=>o.remove(),700);F.titre(serree?'Au ras du museau !':p.rang===1&&p.forme==='course'?'Première place !':'Arrivée !',temps(r.fini),1.9)}}
 const resultat=p=>{
  if(p.resultat)return p.resultat;for(const q of p.tous)if(q.fini===null&&!q.fantome)q.fini=p.temps+(C.fin-q.s)/9.5
  const r=p.moi,j=p.forme,score=Math.round(r.fini*100)/100,T9=F.jeux[j],L=j==='course'?p.tous.map(q=>({nom:q===r?'Toi':q.nom,score:q===r?score:q.fini,moi:q===r,a:q.a})).sort((x,y)=>x.score-y.score):F.tableau(j,p.niv).concat({nom:'Toi',score,moi:true}).sort((x,y)=>x.score-y.score).filter((q,i,M)=>!q.moi||M.findIndex(o=>o.moi)===i).slice(0,6)
  const place=j==='course'?L.findIndex(q=>q.moi)+1:(T9.gens[p.niv].filter(q=>q[1]<score).length+1),faits=[];if(!r.touches&&j==='haies')faits.push('sansfaute');const avant=F.meilleur(j,p.niv);if(j==='montre'&&(avant===null||score<avant))F.etat.fantome={...F.etat.fantome,[p.niv]:C.ecris(p.trace)}
  return p.resultat={L,score,place,...F.fini(j,p.niv,score,{place,faits})}}
 const bilan=p=>{
  p.bilan=true;const r=p.moi,j=p.forme,q=resultat(p),{L,score,place}=q
  F.panneau({titre:j==='course'?['Tu gagnes la course !','Deuxième place','Troisième place','Quatrième place'][place-1]:q.record?'Ton meilleur temps !':temps(score),sous:q.record?(q.avant===null?'Premier temps inscrit au tableau':'Tu gagnes '+temps(q.avant-score)):'Ton record : '+temps(F.meilleur(j,p.niv)),lignes:L,ecrit:temps,note:[r.penal?'Haies à terre : +'+r.penal+' secondes':r.touches?'':'Pas une haie touchée',r.virages?'Beaux virages : '+r.virages+' sur '+C.virages.length:'',q.prime?'Prime du jour : +'+q.prime+' pièces':''].filter(Boolean).join(' · '),lots:q.lots,boutons:[['Encore',p.valide=()=>{const f=p.forme,n=p.niv;p.end();C.commence(f,n)}],['Descendre',()=>p.end()]]})
  if(place===1){for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f,.30,'triangle',.08),i*140);if(q.prime)later(coinSound,700)}
 }
 const ruban=(c,d)=>M=>{for(const f of [-1,1]){M.nappe9;const P=[[0,0],[f*.34,.16],[f*.40,-.02],[f*.30,-.17]];for(const z of [-.05,.05])M.sheet([[P[0][0],P[0][1],0],[P[1][0],P[1][1],z],[P[2][0],P[2][1],z*1.6],[P[3][0],P[3][1],z]],z>0?c:d,9);M.sheet([[f*.02,-.05,0],[f*.12,-.05,.02],[f*.26,-.62,.05],[f*.16,-.56,.04],[f*.10,-.64,.03]],c,9)}M.ball(0,0,-.05,.10,.12,.09,d,9,10);M.lathe(0,0,-.14,[[.055,0],[.05,.012],[0,.02]],0xf0b445,0,12,{rx:-PI/2})}
 Object.assign(F.lots,{
  ruban0:{jeu:'course',fait:'premier0',nom:'Le ruban rouge',dit:'Il se noue à la selle de ta monture.',comment:'Gagner au trot',ou:'selle',forme:ruban(0xc8342a,0xf6ead0)},
  ruban1:{jeu:'course',fait:'premier1',nom:'Le ruban bleu',dit:'Il se noue à la selle de ta monture.',comment:'Gagner au galop',ou:'selle',forme:ruban(0x2f6fd6,0xf6ead0)},
  ruban2:{jeu:'course',fait:'premier2',nom:'Le grand ruban d\u2019or',dit:'Il se noue à la selle de ta monture.',comment:'Gagner ventre à terre',ou:'selle',forme:ruban(0xf0b445,0xc8342a)},
  rosette:{jeu:'haies',fait:'sansfaute',nom:'La rosette sans faute',dit:'Pas une haie touchée. Elle se noue à la selle.',comment:'Finir sans toucher une haie',ou:'selle',forme:ruban(0x2f9a66,0xffffff)}})
 const formes=[['course','Trois cavaliers'],['montre','La montre'],['haies','Les obstacles']];C.forme=()=>formes.some(([k])=>k===F.etat.choix.course)?F.etat.choix.course:'course'
 if(typeof panes==='object'){wares.course12={label:'La course',items:{}};panes.course12=(body,cta)=>{const k=C.forme(),J=F.jeux[k];F.fiche(body,cta,k,{bouton:'En selle !',lance:n=>C.commence(k,n),options:()=>[F.el('p','note12f',k==='course'?(steeds[purse.worn?.monture]&&purse.worn.monture!=='pied'?'':'Pas de monture ? Tancrède te prête Noisette. ')+'Les haies se sautent sur les flèches dorées ; retiens ton cheval avant un virage serré.':k==='montre'?'Seul contre le temps, avec ton propre fantôme pour te tenir compagnie.':'Deux fois plus de haies. Chacune à terre coûte deux secondes.')]});const L=F.el('div','formes12');for(const [q,n] of formes){const b=button(n,()=>{F.etat.choix.course=q;F.garder();foley(520,320,.10,.1);renderSheet()},q===k?'on':'');b.setAttribute('aria-pressed',String(q===k));L.append(b)}body.prepend(L)}}
 C.accueille=()=>{C.preparer();return openSheet({id:'course12',name:'La cavalcade',who:'Tancrède',tabs:['course12'],say:'Deux passages devant la tribune, et le premier museau sur la ligne l\u2019emporte.',facing:-.9})}
 doors.push({id:'course12',name:'Courir à cheval',x:-2.35,z:32.9,facing:.9,open:C.accueille})
 listeners.push(name=>{if(name!=='view'||!roam.active)return;const p=pastime?.kind==='course'&&!sheet;if(p){camera.fov=C.vue;camera.updateProjectionMatrix()}else if(C.sortie){C.sortie=mix(C.sortie,49,.12);if(abs(C.sortie-49)<.2)C.sortie=0;else{camera.fov=C.sortie;camera.updateProjectionMatrix()}}})
 caracteres.tancrede12={tenue:'hanches',salut:'main',held:['drapeau12'],faire:[['hele',2.4],['appuie',7],['hele',2.4],['appuie',5]]}
 outils.drapeau12=(M,on)=>{on(3);M.cyl(HX,HY+.22,-.03,.016,.018,1.5,BOIS,3,6);M.ball(HX,HY+.99,-.03,.032,.032,.032,0xf0b445,0,7);for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=HX+.02+i*.13,y=HY+.93-j*.14;M.sheet([[x,y,-.03,.008*i],[x+.13,y,-.03,.008*(i+1)],[x+.13,y-.14,-.03,.008*(i+1)],[x,y-.14,-.03,.008*i]],(i+j)%2?0x2a1d1c:0xfff6e4,9)}}
 Object.assign(mises,{tancrede12:{taille:[.94,1.08],port:{urx:-.04,sourcil:.2},spec:{style:'crin',hair:0x6a3a20,skin:skins[3],beard:'moustache',top:0x2b5cad,coupe:'rayeV',c2:0xf6ead0,c3:0xf0b445,basque:'etages',b2:0xf6ead0,b3:0xf0b445,manche:'creves',m2:0xf6ead0,m3:0xf0b445,low:0x7a2f24,bouffant:.25,trim:0xf0b445,col:'rabat',colC:0xffffff,belt:0x3a2218,boots:true,hat:'beret',hatColor:0xc8342a,iris:0x3a6a9a,bouche:{w:.058,dy:.018}}}})
 const TAN={id:'tancrede12',name:'Tancrède Lève-Fanion',job:'Donne le départ',at:[-3.52,32.62],turn:-1.5,do:'hele',spec:{},lines:['Le cheval connaît le chemin. Toi, tu connais le moment.','Avant l\u2019épingle du quai, retiens. Tout le monde l\u2019oublie, et la mer rigole.','Une haie se saute à quatre foulées, pas à deux. À deux, on la mange.','Ysolde a l\u2019air de dormir. Méfie-toi, elle compte.']}
 C.peuple=()=>{naitre(TAN);if(typeof dits==='object')dits.tancrede12={l:TAN.lines}}
 quarter='peuple';works.push(()=>C.peuple())
}
//@@ quilles.js
'use strict'
const quilles12={L:.60,RB:.17,LARGE:.95,LIGNE:-3.4,TETE:4.2,BORD:5.86,FOND:6.62,RIGOLE:.185,CREUX:.165,FOSSE:.176}
{
 const Q9=quilles12,{L,RB,LARGE,LIGNE,TETE,BORD,FOND,RIGOLE,CREUX,FOSSE}=Q9,MB=7,MP=.8,IP=MP*L*L/3,H9=1/240,BASC=.14,MINI=.13,ECLAT=1.8
 const PLAN=Q9.plan=[[0,0],[-.3,.3],[.3,.3],[-.6,.6],[0,.6],[.6,.6],[-.3,.9],[.3,.9],[0,1.2]]
 const corps9=s=>s<.33?.094:s<.45?.050:.062
 Q9.Table=class{
  constructor(){this.q=PLAN.map(([x,z],i)=>({i,x,z:TETE+z,vx:0,vz:0,y:0,A:[0,1,0],O:[0,0,0],la:true,bas:false,fosse:0}));this.b=null;this.t=0;this.reste=0;this.bruits=[];this.impact=0;this.bandes=false}
  tient(q){return q.la&&q.A[1]>.90&&!q.fosse}
  debout(){return this.q.filter(q=>this.tient(q)).length}
  tombees(){return this.q.filter(q=>q.la&&!this.tient(q)).map(q=>q.i)}
  lance(x,v,an,ef=0){this.b={x,z:LIGNE,y:RB,vx:v*sin(an),vz:v*cos(an),ef,r:0,dans:true,fini:false,rigole:0};this.t=0;this.impact=0;this.bruits.length=0}
  avance(d){this.reste+=min(d,.1);let n=0;while(this.reste>=H9&&n++<40){this.pas(H9);this.reste-=H9}}
  calme(){return (!this.b||this.b.fini)&&this.q.every(q=>!q.la||hypot(q.vx,q.vz)<.06&&hypot(...q.O)<.14)}
  pas(d){
   this.t+=d;const b=this.b,Q=this.q
   if(b&&!b.fini){
    const v=hypot(b.vx,b.vz);if(!b.rigole){b.vx+=b.ef*1.55*clamp((b.z-LIGNE)/5)*d;b.vx*=1-.05*d;b.vz-=.22*d;if(abs(b.x)>LARGE-.04){if(this.bandes&&b.z<TETE-.3){b.x=Math.sign(b.x)*(LARGE-.04);b.vx*=-.62;this.bruit('bande',v)}else if(abs(b.x)>LARGE+.06){b.rigole=Math.sign(b.x);this.bruit('rigole',v)}}}
    else{b.x+=(b.rigole*(LARGE+RIGOLE)-b.x)*min(1,d*12);b.y=max(RB-CREUX,b.y-1.6*d);b.vx=0;b.vz-=.5*d}
    b.x+=b.vx*d;b.z+=b.vz*d;b.r+=v*d/RB;if(b.z>BORD){b.vy=(b.vy||0)-9.8*d;b.y=max(RB-FOSSE,b.y+b.vy*d)}if(b.z>FOND-.07){b.z=FOND-.07;b.fini=true;this.bruit('fond',v)}
    if(!b.rigole&&!b.fini)for(const q of Q)if(q.la){
     const s=clamp((b.x-q.x)*q.A[0]+RB*q.A[1]+(b.z-q.z)*q.A[2],.02,L),x=b.x-q.x-s*q.A[0],y=RB-s*q.A[1],z=b.z-q.z-s*q.A[2],D=hypot(x,y,z),r=RB+corps9(s);if(D>=r||D<1e-5||q.fosse>.2!==b.z>BORD+.05)continue
     const n=[x/D,y/D,z/D],nh=hypot(n[0],n[2])||1e-6;q.x-=n[0]*(r-D)*.9;q.z-=n[2]*(r-D)*.9;const A=q.A,vp=[q.vx+s*(q.O[1]*A[2]-q.O[2]*A[1]),s*(q.O[2]*A[0]-q.O[0]*A[2]),q.vz+s*(q.O[0]*A[1]-q.O[1]*A[0])],vn=(b.vx-vp[0])*n[0]+(0-vp[1])*n[1]+(b.vz-vp[2])*n[2];if(vn>=0)continue
     const T9=[s*(A[1]*n[2]-A[2]*n[1]),s*(A[2]*n[0]-A[0]*n[2]),s*(A[0]*n[1]-A[1]*n[0])],k=nh*nh/MB+nh*nh/MP+(T9[0]**2+T9[1]**2+T9[2]**2)/IP,J=-1.4*vn/k;b.vx+=J*n[0]/MB;b.vz+=J*n[2]/MB;this.pousse(q,[n[0]*ECLAT,n[1],n[2]],-J,T9);if(!this.impact)this.impact=this.t;this.bruit('choc',-vn)}
   }
   for(let i=0;i<9;i++){const p=Q[i];if(!p.la)continue;for(let j=i+1;j<9;j++){const q=Q[j];if(!q.la||p.fosse>.2!==q.fosse>.2||(p.x-q.x)**2+(p.z-q.z)**2>1.6)continue;this.heurt(p,q)}}
   for(const q of Q)if(q.la)this.pivote(q,d)
   this.separe()
  }
  separe(){
   const Q=this.q.filter(q=>q.la&&q.A[1]<.45),D9=this.q.filter(q=>q.la&&q.A[1]>.9);if(!Q.length||Q.length+D9.length<2)return;const dedans=q=>{const x0=min(q.x,q.x+q.A[0]*L),x1=max(q.x,q.x+q.A[0]*L),z1=max(q.z,q.z+q.A[2]*L),g=LARGE+RIGOLE*2-.075;if(x1>g)q.x-=x1-g;if(x0<-g)q.x-=x0+g;if(z1>FOND-.075)q.z-=z1-(FOND-.075)}
   for(let n=0;n<5;n++){let mal=false;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const p=Q[i],q=Q[j],X9=p.x+p.A[0]*L/2-q.x-q.A[0]*L/2,Z9=p.z+p.A[2]*L/2-q.z-q.A[2]*L/2;if(X9*X9+Z9*Z9>.62)continue
     if((p.goutte||0)>.3&&(q.goutte||0)>.3&&p.x*q.x>0){const e=L+.012-abs(Z9);if(e>0){const g=Z9<0?-1:1;p.z+=g*e*.5;q.z-=g*e*.5;mal=true}continue}
     let m=0,nx=0,nz=0;for(let a=0;a<=6;a++){const s=a/6*L,px=p.x+p.A[0]*s-q.x,pz=p.z+p.A[2]*s-q.z,py=p.y+p.A[1]*s-q.y,u=clamp(px*q.A[0]+py*q.A[1]+pz*q.A[2],0,L),x=px-u*q.A[0],y=py-u*q.A[1],z=pz-u*q.A[2],h=hypot(x,z),r=corps9(s)+corps9(u)+.004,e=sqrt(max(0,r*r-y*y))-h;if(e>m){m=e;if(h>.02){nx=x/h;nz=z/h}else{const l=hypot(X9,Z9)||1,c=X9*q.A[2]-Z9*q.A[0];nx=q.A[2]*(c<0?-1:1);nz=-q.A[0]*(c<0?-1:1);if(l<.02){nx=1;nz=0}}}}
     if(m>.002){const e=min(m,.045)*.5;p.x+=nx*e;p.z+=nz*e;q.x-=nx*e;q.z-=nz*e;mal=true}}
    for(const q of Q)for(const p of D9){const X=p.x-q.x,Z=p.z-q.z,u=clamp(X*q.A[0]+Z*q.A[2],0,L),x=q.x+u*q.A[0]-p.x,z=q.z+u*q.A[2]-p.z,h=hypot(x,z)||1,m=corps9(u)+corps9(clamp(q.y+u*q.A[1]+.09,0,L))+.003-h;if(m>.002){q.x+=x/h*min(m,.045);q.z+=z/h*min(m,.045);mal=true}}
    for(const q of Q)dedans(q);if(!mal)break}
  }
  pousse(q,n,J,T9){q.vx+=J*n[0]/MP;q.vz+=J*n[2]/MP;for(const i of [0,1,2])q.O[i]+=J*T9[i]/IP}
  heurt(p,q){
   const A=p.A,B=q.A,x=p.x-q.x,z=p.z-q.z,b=A[0]*B[0]+A[1]*B[1]+A[2]*B[2],c=A[0]*x+A[2]*z,f=B[0]*x+B[2]*z,den=1-b*b;let s=den>1e-5?clamp((b*f-c)/den,0,L):L*.3,u=clamp(b*s+f,0,L);s=clamp(b*u-c,0,L)
   const X=x+s*A[0]-u*B[0],Y=s*A[1]-u*B[1],Z=z+s*A[2]-u*B[2],D=hypot(X,Y,Z),r=corps9(s)+corps9(u);if(D>=r||D<1e-6)return
   const n=[X/D,Y/D,Z/D],e=(r-D)*.45;p.x+=n[0]*e;p.z+=n[2]*e;q.x-=n[0]*e;q.z-=n[2]*e
   const vit=(k,s9)=>[k.vx+s9*(k.O[1]*k.A[2]-k.O[2]*k.A[1]),s9*(k.O[2]*k.A[0]-k.O[0]*k.A[2]),k.vz+s9*(k.O[0]*k.A[1]-k.O[1]*k.A[0])],vp=vit(p,s),vq=vit(q,u),vn=(vp[0]-vq[0])*n[0]+(vp[1]-vq[1])*n[1]+(vp[2]-vq[2])*n[2];if(vn>=0)return
   const Tp=[s*(A[1]*n[2]-A[2]*n[1]),s*(A[2]*n[0]-A[0]*n[2]),s*(A[0]*n[1]-A[1]*n[0])],Tq=[u*(B[1]*n[2]-B[2]*n[1]),u*(B[2]*n[0]-B[0]*n[2]),u*(B[0]*n[1]-B[1]*n[0])],nh=n[0]**2+n[2]**2,k=2*nh/MP+(Tp[0]**2+Tp[1]**2+Tp[2]**2+Tq[0]**2+Tq[1]**2+Tq[2]**2)/IP,J=-(vn<-.25?1.6:1)*vn/max(k,.05)
   this.pousse(p,n,J,Tp);this.pousse(q,n,-J,Tq);if(vn<-.4)this.bruit('bois',-vn)
  }
  pivote(q,d){
   const A=q.A,O=q.O,h=hypot(A[0],A[2]),couche=A[1]<=MINI+.02;let f=couche?3.2:q.vx*q.vx+q.vz*q.vz>.0004?5.2:9;const v=hypot(q.vx,q.vz);if(v>0){const k=max(0,v-f*d)/v;if(!couche){const g=1.5/L*v*(1-k)*A[1];O[0]+=q.vz/v*g;O[2]-=q.vx/v*g}q.vx*=k;q.vz*=k}
   if(!couche){const a=Math.acos(clamp(A[1],-1,1)),g=1.5*9.81/L*(sin(a)-BASC*min(1,a/.02)*cos(a));if(h>1e-6){O[0]+=A[2]/h*g*d;O[2]-=A[0]/h*g*d}const k=a<BASC?1-3.4*d:1-.5*d;O[0]*=k;O[1]*=1-3*d;O[2]*=k}else{const k=1-6*d;O[0]*=k;O[1]*=1-2.6*d;O[2]*=k}
   const X=O[1]*A[2]-O[2]*A[1],Y=O[2]*A[0]-O[0]*A[2],Z=O[0]*A[1]-O[1]*A[0];A[0]+=X*d;A[1]+=Y*d;A[2]+=Z*d
   if(A[1]<MINI){const e=(MINI-A[1]);A[1]=MINI;if(!q.bas){q.bas=true;this.bruit('sol',hypot(O[0],O[2])*.3)}const r=hypot(A[0],A[2])||1,m=O[0]*A[2]/r-O[2]*A[0]/r;if(m>0){O[0]-=1.22*m*A[2]/r;O[2]+=1.22*m*A[0]/r}void e}
   const n=hypot(A[0],A[1],A[2]);A[0]/=n;A[1]/=n;A[2]/=n;q.x+=q.vx*d;q.z+=q.vz*d
   if(q.z>BORD){q.fosse+=d;q.y=-min(FOSSE,4.6*q.fosse*q.fosse);if(A[1]>MINI+.05&&q.fosse<.5)O[0]+=26*d}
   if(q.x>1.22||q.x<-1.22){q.x=Math.sign(q.x)*1.22;q.vx*=-.45}if(q.z>FOND-.06){q.z=FOND-.06;q.vz*=-.28}
   const tx=q.x+A[0]*L,tz=q.z+A[2]*L;if(abs(tx)>1.25){const g=Math.sign(tx);O[2]+=g*.6*A[1]*d*60*.2;q.vx-=g*.8*d*8;A[0]-=g*(abs(tx)-1.25)*.4}
   if(couche&&!q.fosse&&abs(q.x+A[0]*.24)>LARGE+.01){const g=Math.sign(q.x+A[0]*.24),k=min(1,d*9),s=A[2]<0?-1:1;q.goutte=min(1,(q.goutte||0)+d*4.6);A[0]-=A[0]*k;A[2]+=(s*sqrt(max(0,1-A[1]*A[1]-A[0]*A[0]))-A[2])*k;q.x+=(g*(LARGE+RIGOLE)-A[0]*.24-q.x)*k;q.vx*=1-k;q.y=-(CREUX-.012)*q.goutte*q.goutte*(3-2*q.goutte)}if(tz>FOND+.02){q.z-=(tz-FOND-.02)*.5;q.vz=min(q.vz,0)}
  }
  bruit(k,v){if(this.bruits.length<24)this.bruits.push([k,v])}
  range(tout,comptees=null){for(const q of this.q){if(tout||(comptees?q.la&&!comptees[q.i]:this.tient(q))){const [x,z]=PLAN[q.i];if(tout){q.x=x;q.z=TETE+z;q.la=true;q.fosse=q.goutte=0;q.y=0}q.vx=q.vz=0;q.A=[0,1,0];q.O=[0,0,0];q.bas=false}else q.la=false}this.b=null}
 }
}
{
 const Q9=quilles12,F=foire12,{res,glisse}=F,{L,RB,LARGE,LIGNE,TETE,BORD,FOND,RIGOLE,CREUX,FOSSE}=Q9,X0=-280,Z0=120,LX=.55,SOL=.20,deg=PI/180,Va=V(),Vb=V(),CREME=0xf3e2c0,ROUGE=0xc8342a,BOIS=0x7a4a2c
 Q9.niveaux=[
  {nom:'Pour rire',dit:'Des bandes de cuir gardent la boule sur la piste.',bandes:true,guide:7.4,aide:.55,derive:0,adv:0},
  {nom:'Pour de bon',dit:'Plus de bandes : gare à la rigole.',bandes:false,guide:2.6,aide:.8,derive:0,adv:1},
  {nom:'Pour la gloire',dit:'La piste penche un peu, et personne ne te montre la ligne.',bandes:false,guide:0,aide:1,derive:.10,adv:2}]
 F.jeux.quilles={nom:'Les quilles de la taverne',lieu:'Au Rival Éternel',niveaux:Q9.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Ferréol',52],['Pivoine',46],['Toussaint',37],['Gros-Louis',33]],[['Ferréol',57],['Pivoine',49],['Ondine',44],['Toussaint',38]],[['Ferréol',61],['Ondine',52],['Pivoine',50],['Tibère',41]]]}
 const ADV=[
  {id:'toussaint12',nom:'Toussaint',a:0x2f9a66,b:0xf6ead0,x:.23,an:.046,v:5.9,dv:1.1,ef:0,vise:.05,bon:['Tu as vu ça ? Moi non plus, j\u2019ai fermé les yeux !','Elles sont tombées toutes seules !'],rate:['Elle a glissé. C\u2019est la boule.','Je visais le mur du fond. Presque.']},
  {id:'pivoine12',nom:'Pivoine',a:0xd0508a,b:0xfff0f4,x:.12,an:.024,v:6.8,dv:.7,ef:0,vise:.12,bon:['Voilà. On range.','C\u2019est comme les mauvaises herbes : à la racine.'],rate:['Je m\u2019échauffe.','La prochaine sera la bonne, je lui ai parlé.']},
  {id:'ferreol12',nom:'Ferréol',a:0x2b5cad,b:0xf0b445,x:.038,an:.006,v:7.8,dv:.3,ef:.22,vise:.12,bon:['En mer, on joue sur un pont qui bouge. Ici, c\u2019est reposant.','Le roi salue. Je salue le roi.'],rate:['Une vague. Si, si. J\u2019ai senti une vague.','Hum. Le sel, dans les doigts.']}]
 Q9.adversaires=ADV
 const ONDINE={neuf:['Tout par terre ! C\u2019est moi qui paie le jus de pomme !','Neuf ! Même le roi s\u2019est couché !'],reste:['Et voilà, table rase.','Du beau ménage. Je t\u2019embauche.'],roi:['Le roi tient bon. Il est têtu, comme ses clients.','Le roi reste debout, tout seul. Quelle dignité.'],bien:['Joli paquet.','Ça, c\u2019est du bruit que j\u2019aime.'],peu:['Une petite chute. On ne juge pas.','Elles t\u2019ont vu venir.'],rien:['Le mur du fond te dit bonjour.','La rigole a toujours soif.']}
 const GALBE=(P=>{const Q=[],n=P.length;for(let i=0;i<n-1;i++){const [p0,p1,p2,p3]=[P[max(0,i-1)],P[i],P[i+1],P[min(n-1,i+2)]];for(const u of [0,.5])Q.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*u*u*u)))}Q.push(P[n-1]);return Q.map(([r,y])=>[max(0,r),y])})([[.057,.006],[.066,.024],[.078,.075],[.093,.165],[.088,.245],[.062,.330],[.046,.390],[.050,.430],[.066,.480],[.063,.535],[.040,.578],[0,.592]])
 const quille=(M,roi,n9=24)=>{const c=roi?0xf0d8a0:CREME,f0=M.n;M.lathe(0,0,0,GALBE,c,3,n9);for(let j=0;j<GALBE.length;j++)for(let i=0;i<=n9;i++)M.U[(f0+j*(n9+1)+i)*3+1]=(i/n9*tau*.072+.31)/grainSize[3]
  if(n9>20){M.lathe(0,0,0,[[0,0],[.018,.0005],[.034,.0018],[.0465,.0035]],0xb07c48,0,20);for(const r of [.013,.024,.036])M.lathe(0,-.0004+r*r*1.5,0,[[r,0],[r+.0022,.0001]],0x7d5230,0,20);M.lathe(0,0,0,[[.0465,.0035],[.053,.0046],[.057,.006],[.0585,.009]],0x4a2a16,0,24)}
  for(const [y,r,k] of [[.348,.060,ROUGE],[.382,.050,ROUGE],[.075,.080,roi?0xd9a441:0x2f6b46]])M.lathe(0,y,0,[[r-.004,-.011],[r+.0035,-.005],[r+.0035,.005],[r-.004,.011]],k,0,min(22,n9))
  if(roi){M.lathe(0,.545,0,[[.060,0],[.066,.012],[.066,.030],[.058,.032]],0xf0b445,0,14);for(let i=0;i<7;i++){const a=i*tau/7;M.sheet([[.064*sin(a-.36),.574,-.064*cos(a-.36)],[.072*sin(a),.640,-.072*cos(a)],[.064*sin(a+.36),.574,-.064*cos(a+.36)]],0xf5bb3c,0);M.ball(.072*sin(a),.645,-.072*cos(a),.012,.012,.012,i%2?0xc8342a:0x2f6fd6,0,6)}}}
 const boule=(M,n9=28)=>{M.ball(0,0,0,RB,RB,RB,0x8a4a22,3,n9);for(const y of [-.052,.052]){const r=sqrt(RB*RB-y*y);M.lathe(0,y,0,[[r-.001,-.008],[r+.0035,0],[r-.001,.008]],0xf0b445,0,n9+2)}for(const [a,b] of [[.0,.0],[.30,.0],[.15,.27]])M.at(0,0,0,a,()=>M.lathe(0,0,-RB+.004,[[.026,0],[0,.003]],0x2a1510,0,10,{rx:-PI/2}),{rx:b})}
 const bandes9=M=>{const de=LIGNE+.35,a=TETE-.42,n=9;for(const s of [-1,1]){const x=s*(LARGE-.04+RB+.10);for(let i=0;i<n;i++){const z0=mix(de,a,i/n),z1=mix(de,a,(i+1)/n),l=z1-z0;M.lathe(x,.085,(z0+z1)/2,[[.040,-l/2+.004],[.086,-l/2+.030],[.100,-l/2+.085],[.103,0],[.100,l/2-.085],[.086,l/2-.030],[.040,l/2-.004]],i%2?0xb5402f:0xa03428,9,16,{rx:PI/2});M.lathe(x,.085,z1,[[.060,-.022],[.092,-.014],[.092,.014],[.060,.022]],0xf0b445,0,16,{rx:PI/2});M.box(x,-.045,(z0+z1)/2,.12,.12,.10,0x5a3626,3)}}}
 const rideau9=M=>{const n=78,H=[2.50,2.30,1.70,.95,.36,.25,.07],pli=(x,y)=>{const u=(x-LX)/1.32,k=mix(.026,.048,clamp((2.5-y)/2.4)),a9=u*30+.55*sin(u*7+1)+.10*(2.5-y)*sin(u*5);return [x+.012*sin(a9*2),FOND+.150+k*sin(a9)+.012*sin(u*4+y),cos(a9)*k*22]}
  for(let j=0;j<H.length-1;j++){const or=j===4,f0=M.n;M.color(or?0xd9a441:0x9a2f28);for(const y of [H[j],H[j+1]])for(let i=0;i<=n;i++){const x0=LX-1.32+2.64*i/n,[x,z,p]=pli(x0,y),creux=clamp((z-FOND-.105)/.09);M.vert(x,y+(j===H.length-2&&y<.1?.012*sin(x*19):0),z-(or?.004:0),p,.02,-1,x*3,y*3,or?0:9,y>.4?.004:.010,0,mix(1.16,.50,creux))}for(let i=0;i<n;i++){const a9=f0+i,b=a9+n+1;M.tri(a9,a9+1,b);M.tri(a9+1,b+1,b)}}
  M.cyl(LX,2.545,FOND+.150,.022,.022,2.76,0xb9803a,0,10,{rz:PI/2});for(let i=0;i<14;i++)M.lathe(LX-1.24+i*.19,2.545,FOND+.150,[[.034,-.005],[.040,0],[.034,.005]],0xd9a441,0,12,{rz:PI/2})}
 const salle12=()=>{const avant=quarter;Q9.salle=salle('quilles12',{name:'Les quilles du Rival',x:X0,z:Z0,w:7.6,d:15.4,h:3.9,floor:0x8a5a34,wall:0xefd9ae,wood:0x6a3f26,porte:{w:1.24,h:2.4,arc:true,c:0xa03c33},zoom:7.2,lights:[[-1.7,2.5,-2.6,13,true],[.55,2.10,4.05,15]],enter(){if(typeof later==='function')later(()=>{if(roomNow===Q9.salle&&!veiled&&!passe&&!pastime&&!sheet&&!speech)Q9.accueille()},vraiJeu?1250:0)}},(M,r)=>{
   const z0=LIGNE,z1=BORD,l=z1-z0,m=(z0+z1)/2;for(let i=0;i<9;i++)M.box(LX+(i-4)*.2115,SOL-.03,m,.208,.06,l,[0xe3bd84,0xd9b078,0xe8c690][i*7%3],11,{skip:'u'});M.box(LX,(SOL-.06)/2,m,1.89,SOL-.06,l-.03,0x6a4028,11,{skip:'ut'});
    for(const s of [-1,1]){const c=LX+s*(LARGE+RIGOLE),pr=u=>SOL-CREUX+CREUX*.80*abs(u)**2.6;for(let i=0;i<8;i++){const a=-1+i/4,b=a+.25,xa=c+a*RIGOLE,xb=c+b*RIGOLE;M.sheet([[xa,pr(a),z1],[xb,pr(b),z1],[xb,pr(b),z0-.05],[xa,pr(a),z0-.05]],mixColor(0x4a2c1a,0x7a4c2c,abs(i-3.5)/3.5),3,{single:true})}M.box(c,(SOL-CREUX)/2-.005,z0-.03,RIGOLE*2,SOL-CREUX+.02,.05,0x5a3626,3);M.box(LX+s*(LARGE+RIGOLE*2+.045),.165,m,.09,.33,l+.1,BOIS,3);M.box(LX+s*(LARGE+RIGOLE*2+.045),.340,m,.13,.030,l+.1,0xd9a441,3)}
   M.box(LX,SOL+.001,z0-.03,1.92,.012,.07,0x2a1510,0,{skip:'u'});for(let i=-3;i<=3;i++)M.sheet([[LX+i*.24-.045,SOL+.004,z0+2.6-abs(i)*.22],[LX+i*.24,SOL+.004,z0+2.85-abs(i)*.22],[LX+i*.24+.045,SOL+.004,z0+2.6-abs(i)*.22]],0xc98a2c,0);for(const [x,z] of Q9.plan){M.lathe(LX+x,SOL,TETE+z,[[.075,.001],[0,.002]],0xb98a50,0,12)}
   for(const s of [-1,1])for(let i=0;i<4;i++)M.lathe(LX+s*.55,SOL+.001,z0+.7+i*.35,[[.022,.001],[0,.002]],0x6a3f26,0,8)
   M.box(LX,.012,(BORD+FOND)/2+.09,2.80,.024,FOND-BORD+.20,0x5a2f22,9,{skip:'u'});M.box(LX,SOL/2-.005,BORD+.012,1.90,SOL-.01,.024,0x4a2c1a,3);rideau9(M)
   M.box(LX,2.42,TETE-.62,3.0,1.10,.07,0x2f5f4a,11);M.box(LX,2.99,TETE-.62,3.14,.10,.14,0xd9a441,3);for(let i=0;i<10;i++){const x=LX-1.5+i*.3;M.sheet([[x,1.88,TETE-.665],[x+.3,1.88,TETE-.665],[x+.15,1.70,TETE-.665]],i%2?CREME:ROUGE,9)}M.at(LX,2.44,TETE-.67,0,()=>{for(const [i,[x,z]] of Q9.plan.entries())M.at(x*.52,(z-.6)*.52,0,0,()=>M.lathe(0,0,0,[[.085,0],[0,.012]],i===4?0xf0b445:CREME,0,14,{rx:-PI/2}));for(const s of [-1,1])M.at(s*1.02,0,0,0,()=>craft.sun(M,.34,0xf0c96a))})
   for(const s of [-1,1]){M.box(LX+s*1.5,1.5,TETE-.62,.16,3.0,.16,oak,3);M.box(LX+s*1.42,1.1,(TETE+FOND)/2,.07,2.2,FOND-TETE+1.1,0x5a3626,11)}
   const gx=LX-LARGE-.72;for(const s of [-1,1])M.box(gx+s*.13,.46,1.2,.05,.13,8.2,BOIS,3,{rx:.018});M.box(gx,.405,1.2,.24,.04,8.2,0x9a6a3c,11,{rx:.018});for(const z of [-2.6,-.2,2.2,4.6])for(const s of [-1,1])M.box(gx+s*.12,.20,z,.07,.42,.07,oak,3,{rz:s*-.12});M.box(gx,.50,-3.15,.56,.10,.72,BOIS,3);for(const s of [-1,1])M.box(gx+s*.27,.58,-3.15,.05,.14,.72,0xd9a441,3);for(const [x,z,c] of [[-.12,-3.0,0],[.13,-3.32,1]])M.ball(gx+x,.70,z,.15,.15,.15,c?0x5a3a7a:0x2f6b46,3,14)
   for(const z of [-.6,2.6])M.at(-2.55,0,z,PI/2,()=>{M.box(0,.44,0,2.3,.08,.38,0xb07a45,11);for(const s of [-1,1])M.box(s*.95,.21,0,.09,.42,.32,oak,3)});trestle(M,-2.72,-4.6,1.5,PI/2);for(const [x,z] of [[-2.6,-4.9],[-2.85,-4.2],[-2.55,-4.45]])mug(M,x,.8,z);candle(M,-2.75,.8,-4.62);craft.barrel(M,-3.1,5.0,1.05,0);craft.barrel(M,-3.05,6.0,.95,0);craft.barrel(M,-2.35,5.9,.9,.4);craft.sack(M,3.1,-6.6,0xd9bf8e,1,0)
   const g=dice(44);for(const [x,z,h] of [[-2.60,-1.35,-PI/2],[-2.58,-.55,-PI/2],[-2.60,.20,-PI/2],[-2.60,1.85,-PI/2],[-2.58,2.62,-PI/2],[-2.60,3.35,-PI/2]])Q9.assis.push([x,z,h])
   for(const z of [-1.2,2.0]){M.cyl(LX,3.55,z,.012,.012,.7,iron,0,5);M.lathe(LX,3.02,z,[[.05,0],[.13,.03],[.13,.05],[.02,.20]],0xb07c2a,0,8);M.lathe(LX,2.80,z,[[.11,0],[.12,.02],[.12,.20],[.11,.22]],0xffd88a,0,8,{glow:.95});M.lathe(LX,2.78,z,[[.05,0],[.13,.012],[.13,.03]],0xb07c2a,0,8)}
   for(let i=0;i<16;i++){const u=i/15,x=-3.6+7.2*u,y=3.30-.42*sin(PI*((u*2)%1));M.sheet([[x-.12,y,-3.9,0],[x+.12,y,-3.9,0],[x,y-.30,-3.9,.03]],[ROUGE,CREME,0x2f6b46,0xf0b445][i%4],9)}
   M.box(.2,3.62,-5.6,7.4,.24,.26,oak,3);M.box(.2,3.62,.4,7.4,.24,.26,oak,3)
  },{ouest:(M,len)=>{
    M.box(2.6,1.62,-.02,1.9,1.35,.10,0x2a1810,0,{skip:'b'});for(const s of [-1,1])M.box(2.6+s*1.02,1.62,-.09,.14,1.5,.16,oak,3);M.box(2.6,2.40,-.09,2.2,.14,.18,oak,3);M.box(2.6,.93,-.36,2.24,.08,.36,0xb07a45,11);M.box(2.6,.45,-.47,2.1,.90,.06,BOIS,11);for(const s of [-1,1])M.box(2.6+s*1.04,.45,-.26,.08,.90,.46,oak,3);for(const x of [1.85,3.42])mug(M,x,.97,-.38)
    M.box(-.6,2.05,-.08,1.7,1.05,.05,0x26302c,0);for(const s of [-1,1]){M.box(-.6+s*.88,2.05,-.10,.08,1.2,.09,BOIS,3);M.box(-.6,2.05+s*.56,-.10,1.84,.08,.09,BOIS,3)}for(let i=0;i<5;i++)for(let j=0;j<2;j++)M.box(-1.18+j*.62,2.36-i*.16,-.112,j?.24:.42,.022,.004,0xe9efe8,0);for(let k=0;k<4;k++)M.box(.02+k*.045,2.36-floor(k/2)*.16,-.112,.012,.09,.004,0xe9efe8,0,{rz:.1})
    M.box(-3.4,1.95,-.17,1.7,.06,.30,0x9a6a3c,11);for(const s of [-1,1])M.box(-3.4+s*.62,1.80,-.12,.05,.26,.20,oak,3)},
   est:(M,len)=>{const r=dice(5);for(const x of [-4.4,.4])craft.window(M,x,2.1,1.15,1.35,r,{lit:true});for(const [x,c,k] of [[-2.0,0x1f4d9c,0xf0b445],[2.8,0xa03c33,CREME]])craft.banner(M,x,2.95,.8,1.15,c,m=>craft.sun(m,.42))},
   sud:(M,len)=>{const r=dice(6);for(const s of [-1,1])craft.window(M,s*2.6,2.1,1.0,1.25,r,{lit:true})}})
  solids.push({x:X0+LX,z:Z0+(LIGNE+FOND)/2+.12,w:1.42,d:(FOND-LIGNE)/2,tall:false},{x:X0+LX-LARGE-.72,z:Z0+.9,w:.30,d:4.4,tall:false},{x:X0-2.6,z:Z0-4.6,w:.55,d:.9,tall:false},{x:X0-2.6,z:Z0-.6,w:.35,d:1.2,tall:false},{x:X0-2.6,z:Z0+2.6,w:.35,d:1.2,tall:false},{x:X0-2.7,z:Z0+5.6,r:.9,tall:false},{x:X0+3.1,z:Z0-6.6,r:.5,tall:false})
  {const r0=ressort;ressort=function(r){if(r!==Q9.salle)return r0(r);const h=.84,q={x:12.75,z:74.35};muette=t+1.1;const k=r.monte||null;r.monte=null;if(k&&vraiJeu)later(()=>{if(roam.active&&!roomNow&&!a.ride)mountUp(a,k)},120);return {...q,h:h+PI,vue:h+PI+.2}}}
  doors.push({id:'jouer12',name:'Jouer aux quilles',x:X0+LX-.1,z:Z0+LIGNE-1.15,facing:PI,inside:true,open:()=>Q9.accueille()});quarter=avant}
 Q9.assis=[];if(typeof salle==='function')salle12()
 const QP='quilles12'
 let mq=null,mr=null,mf=null,mb=null,mg=null,mc=null,mo=null,G=null;const M4=new T.Matrix4(),QT=new T.Quaternion(),QU=new T.Quaternion(),UP=V(0,1,0),UN=V(1,1,1)
 const plafond12=M=>{const x=-LX,y=3.86-SOL;for(let i=0;i<13;i++)M.box(x-3.6+i*.6,y+.05,0,.594,.03,15.4,[0x6e4a30,0x64422a,0x785236][i*7%3],3,{skip:'u'});for(let i=0;i<18;i++)M.box(x,y-.03,-7.45+i*.876,7.6,.13,.10,0x523420,3,{skip:'u'})}
 Q9.monter=()=>{if(G)return;G=Q9.g=group(town,X0+LX,SOL,Z0);G.userData.q=QP;const N=new Mason(),K=new Mason(),C=new Mason(),B=new Mason(),A9=new Mason();quille(N,false);quille(K,true);C.cyl(0,.5,0,.006,.006,1,0xe9dcc0,9,4,{open:true});boule(B)
  for(let i=0;i<26;i++){const z=.35+i*.27;A9.box(0,.004,z,.045,.006,.15,0xffc83c,0,{glow:.5,skip:'u'})}A9.sheet([[-.10,.008,7.35],[0,.008,7.65],[.10,.008,7.35]],0xffc83c,0,{glow:.5})
  const im=(m,n)=>{const o=new T.InstancedMesh(m.geometry(),Q9.mat??=F.matiere(true),n);o.frustumCulled=false;o.castShadow=!R.software;o.receiveShadow=true;G.add(o);return o};mq=im(N,8);mr=im(K,1);mf=im(C,9);mf.castShadow=false;mb=B.build(G);mg=A9.build(G,{cast:false,receive:false});mg.visible=false;mb.visible=false;mo=F.ombres(G,10,.50);mo.count=10;for(let i=0;i<10;i++)mo.poser(i,0,-9,0,0,1e-4,1e-4);{const N9=new Mason();bandes9(N9);mc=N9.build(G);mc.visible=false}{const N9=new Mason();plafond12(N9);N9.build(G,{cast:false,receive:false})}Q9.table=new Q9.Table();Q9.poseQ(Q9.table,0)
 }
 const TOUR=[[0,.052],[.012,.062],[.075,.078],[.120,.087],[.165,.093],[.205,.0915],[.245,.088],[.330,.062],[.430,.050],[.480,.066],[.535,.063],[.578,.040]],appui=y=>{const c=sqrt(max(0,1-y*y));let m=0;for(const [s,r] of TOUR){const v=r*c-s*y;if(v>m)m=v}return m}
 Q9.appui=appui
 Q9.leve=new Float32Array(9);Q9.poseQ=(T9,d)=>{if(!mq)return;let n=0;for(const q of T9.q){const y=Q9.leve[q.i],s=y>0?.05*sin(t*5+q.i*1.7)*clamp(y*2):0,la=q.la||y>0,A1=q.A[1],k=ease(clamp((.36-A1)/.22)),v=mix(A1,-.086,k),h9=hypot(q.A[0],q.A[2])||1,f=sqrt(max(0,1-v*v))/h9;Va.set(A1>.9999?s:q.A[0]*f+s,v,A1>.9999?s*.6:q.A[2]*f+s*.6).normalize();QT.setFromUnitVectors(UP,Va);M4.compose(Vb.set(q.x,(q.y||0)+y+appui(v),q.z),QT,la?UN:Va.setScalar(1e-4));if(q.i===4)mr.setMatrixAt(0,M4);else mq.setMatrixAt(n++,M4);const h=3.6-y-L;M4.compose(Vb.set(q.x,y+L-.02,q.z),QU,Va.set(y>.02?1:1e-4,max(.01,h),y>.02?1:1e-4));mf.setMatrixAt(q.i,M4)
  {const X9=q.A[0],Z9=q.A[2],l=hypot(X9,Z9),e=la?clamp(1-y/.8):0,m=L*.5*l;mo.poser(q.i,q.x+(l>.02?X9*L*.5:0),(q.y||0)+.005,q.z+(l>.02?Z9*L*.5:0),atan2(X9,Z9),max(1e-4,(.088-.012*l)*e),max(1e-4,(.088+m*.86)*e))}}for(const o of [mq,mr,mf,mo])o.instanceMatrix.needsUpdate=true}
 const roule=(b,sol)=>{mb.visible=!!b;if(b){mb.position.set(b.x,b.y,b.z);mb.rotation.set(b.r,0,-(b.vx||0)*.05)}const e=b&&sol?.135:1e-4;mo.poser(9,b?b.x:0,b&&sol?b.y-RB+.005:-9,b?b.z:0,0,e,e);mo.instanceMatrix.needsUpdate=true}
 Q9.suivre=()=>{const p=pastime;if(p?.kind!=='quilles'||!(p.tient||p.etat==='jette'))return;paumes27.place(a,1,Va);const q=toTown(Va.x,Va.z),l=p.arme.x<.15&&!p.jet?1:0;roule({x:q.x-X0-LX-.10*l,y:Va.y-SOL-.10,z:q.z-Z0+.05*l,r:p.arme.x*-1.2})};Q9.main=v=>{const p=pastime;if(!mb?.visible||!(p?.tient||p?.etat==='jette'))return false;mb.getWorldPosition(v);return true}
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0},mD=V(),mG=V()
 const bras=(p)=>{const u=p.arme.x,w=p.jet;if(w>0){const k=clamp(w/.22),s=ease(clamp((w-.18)/.35));mD.set(mix(mix(.46,.40,k),.26,s),mix(mix(.02,-.36,sin(PI*min(1,k*.9)))*1,.40,s),mix(mix(.44,-.42,k),-.62,s));mG.set(-.52,.18,-.12);return}
  mD.set(mix(.14,.47,ease(u*1.3)),mix(.10,.0,ease(u))-.22*sin(PI*clamp(u))*.6,mix(-.50,.46,ease(u)));mG.set(mix(-.14,-.52,ease(u*1.5)),mix(.10,.20,u),mix(-.50,-.16,ease(u)))}
 Q9.pose=(A9,B9)=>{const p=pastime;if(p?.kind!=='quilles')return;const k=p.tour9===0&&p.tient?1:p.jet>0?1:0;p.kb=mix(p.kb??0,k,.2);if(p.kb<.01)return;bras(p);A9.lerp(mG,p.kb);B9.lerp(mD,p.kb)}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='quilles'||q.light)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const u=ease(p.arme.x)*(p.tient?1:0),w=p.jet>0?sin(PI*clamp(p.jet/.7)):0;r.rx-=.34*u+.52*w;r.py-=.10*u+.16*w;r.pz-=.06*w;r.ry+=.22*u-.16*w;r.tx+=.30*u+.44*w;r.ty+=clamp(-p.an.x*1.2,-.4,.4)*u;return r}}
 metiers.quille12=(Q,n,T9)=>{const s=n.lance12;coudes(Q,.5,-.5,.5);if(!s){repos(Q,n);return}const u=s.u,w=s.w;Q.urx=-.30*u-.34*sin(PI*clamp(w));Q.py=-.03*u-.06*sin(PI*clamp(w));Q.trx=.24*u;if(w>0){const k=ease(clamp(w*3)),q=ease(clamp((w-.35)*2));mainD(Q,.26,mix(mix(.62,.34,sin(PI*k)),1.12,q),mix(mix(.34,-.34,k),-.32,q));mainG(Q,-.40,.70,-.05)}else{mainD(Q,mix(.08,.34,u),mix(.80,.62,u),mix(-.34,.32,ease(u)));mainG(Q,mix(-.08,-.40,u),mix(.80,.72,u),mix(-.34,-.05,u))}}
 const HP=SOL-.055,TOURS=5,champ9=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg),auHasard9=L9=>L9[floor(Math.random()*L9.length)],W=(x,z)=>toWorld(X0+x,Z0+z)
 const plan=p=>{const A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),b=Q9.table.b
  if(p.etat==='intro'){const k=ease(clamp(p.T/2.2));return {E:[LX+mix(-.9,.55,k),mix(.75,1.75,k)+HP,mix(TETE-2.6,LIGNE-2.5,k)],C:[LX+mix(.1,0,k),mix(.45,.55,k)+HP,mix(TETE+.6,TETE-1.6,k)],fov:champ9(46,34),w:16}}
  if(['roule','compte'].includes(p.etat)&&(b||p.etat==='compte')){
   const z=min(b?b.z:TETE,TETE-.2),k=ease(clamp((z-LIGNE)/5.2)),u=ease(clamp((p.o.E[2].x-Z0-LIGNE+.35)/4.4));return {E:[LX+mix(max(1.14,(p.xj??0)+1.10),.86,u),mix(2.12,.74,u)+HP,mix(LIGNE-1.2,TETE-1.95,k)],C:[LX+(b?b.x*.35*(1-k):0)+.04*k,mix(.45,.27,k)+HP,mix(TETE-1.5,TETE+.66,k)],fov:champ9(mix(47,45,k),34),w:p.etat==='compte'?3.4:7}}
  const x=p.tour9===0?p.xs.x:.15;return {E:[LX+x*.75+mix(.46,1.14,s),mix(2.25,2.10,s),LIGNE-mix(3.3,3.35,s)-.25*p.arme.x],C:[LX+x*.35+p.an.x*3.2+.78*s,mix(.30,.42,s)+HP,TETE-2.2],fov:champ9(45,34),w:4.6}}
 const suis=(p,d)=>{const q=plan(p),o=p.o;for(let i=0;i<3;i++){glisse(o.E[i],q.E[i]+(i===0?X0:i===2?Z0:0),q.w,d);glisse(o.C[i],q.C[i]+(i===0?X0:i===2?Z0:0),q.w*1.1,d)}glisse(o.f,q.fov,q.w,d);Q9.vue=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)}
 const oeil=()=>{const p=pastime;if(p?.kind!=='quilles'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);return true}
 const doigt=(p,quoi,e)=>{const n=F.ms();if(quoi==='down'){if(p.etat==='intro'||p.etat==='compte'&&p.T>.5||p.tour9===1){p.presse=true;return true}if(p.etat!=='pret'||p.main)return true;p.main={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,x0:p.xb,t:n,vx:0,vy:0,bas:0};return true}
  const m=p.main;if(!m||m.id!==e.pointerId)return quoi!=='move';const H=innerHeight,dt=max(.004,(n-m.t)/1000)
  if(quoi==='move'){m.vx=mix(m.vx,(e.clientX-m.ax)/dt,.45);m.vy=mix(m.vy,(m.ay-e.clientY)/dt,.45);m.ax=e.clientX;m.ay=e.clientY;m.t=n;const dy=(e.clientY-m.y)/(H*.24),dx=e.clientX-m.x;m.bas=max(m.bas,dy)
   if(m.bas<.12){p.xb=clamp(m.x0+dx/innerWidth*2.6*(innerWidth<600?.6:1),-.66,.66);m.xa=e.clientX}else{p.veut=clamp(dy);p.ab=clamp((e.clientX-(m.xa??m.x))/(H*.42),-1,1)*.115;p.arrive9=max(p.arrive9||0,p.veut)}
   if(m.vy>900&&m.bas>.14&&dy<m.bas-.10)jette(p,clamp(m.vy/3000),m);return true}
  if(quoi==='up'&&m.bas>.16&&p.main)jette(p,clamp(m.vy/3000),m);else{p.main=null;p.veut=0}return true}
 const jette=(p,vif,m)=>{if(p.etat!=='pret'||!p.tient)return;const N=p.N,f=clamp(max(p.arrive9||0,.25)*.62+vif*.55),v=mix(5.0,9.4,f),h=clamp(((m?.vx||0)/max(500,abs(m?.vy||0)+400)),-1,1);p.main=null;p.veut=0;p.arrive9=0;p.jet=.001;p.tient=false;p.etat='jette';p.T=0;F.tait();p.coup={x:clamp(p.xs.x+.02,-.72,.72),v,an:p.an.x*N.aide*1.0+h*.018*N.aide,ef:clamp(h*.9*N.aide,-1,1)+N.derive};foley(420,180,.18,.12)}
 const lance9=(p,c)=>{const T9=Q9.table;p.xj=c.x;T9.bandes=p.N.bandes;T9.lance(c.x,c.v,c.an,c.ef);p.etat='roule';p.T=0;p.avant=T9.debout();foley(170,90,.16,.40);tone(96,58,.14,'sine',.18)}
 const compte=p=>{
  const T9=Q9.table,reste=T9.debout(),n=p.avant-reste,j=p.tour9,plus=!reste?(p.boule===0?6:3):0,roi=reste===1&&T9.tient(T9.q[4]);p.etat='compte';p.T=0;p.chute=n;p.tombe=T9.q.map(q=>!T9.tient(q));p.pts[j]+=n+plus;p.cases[j].push(n);p.hud?.maj(p.pts);peintDalle(p)
  const k=!n?'rien':!reste?(p.boule===0?'neuf':'reste'):roi?'roi':n>=6?'bien':n<=2?'peu':'';F.points(n?'+'+(n+plus):'0',innerWidth/2,innerHeight*.36,!reste?'or':n>=6?'bleu':n?'':'rien');if(!reste){if(!j)p.faits.add(p.boule===0?'neuf':'reste');F.titre(p.boule===0?'Tout par terre !':'Table rase !',p.boule===0?'Six points de mieux':'Trois points de mieux',1.9);cheer(p.boule===0?1:.7);tone(784,1174,.2,'triangle',.08)}else if(n>=6)cheer(.45)
  if(j===1&&Math.random()<.6)F.dit(auHasard9(n>=6||!reste?p.adv.bon:p.adv.rate),p.adv.nom,2.4);else if(k&&(k!=='bien'||Math.random()<.6))F.dit(auHasard9(ONDINE[k]),'Ondine',2.4)
 }
 const suite=p=>{
  const vide=p.tombe.every(x=>x);if(p.boule===0&&!vide){p.boule=1;releve(p,false);return}
  p.boule=0;if(p.tour9===1)p.tour++;p.tour9=1-p.tour9;if(p.tour>=TOURS){fin(p);return}releve(p,true)
 }
 const releve=(p,tout)=>{p.etat='releve';p.T=0;p.tout=tout;const T9=Q9.table;p.de=T9.q.map(q=>({x:q.x,z:q.z,y:max(-.3,q.y||0),A:[...q.A],la:q.la,tient:q.la&&!p.tombe[q.i]}));foley(300,520,.5,.05)}
 const pret=p=>{p.etat='pret';p.T=0;p.jet=0;p.tient=p.tour9===0;p.arrive9=0;p.veut=0;p.ab=0;p.main=null;peintDalle(p);if(p.tour9===1){p.etat='autre';p.T=0}else if(p.tour===0&&p.boule===0&&!F.etat.faits.quille)F.consigne({doigt:'Tire vers toi, vise, puis lance vers les quilles',souris:'Appuie, tire vers toi, vise, puis lance vers les quilles',touches:'Flèches : vise. Tiens Entrée pour armer, lâche pour lancer',manette:'Manche : vise. Tiens {A} pour armer, lâche pour lancer'},5)}
 const vise9=(p)=>{const T9=Q9.table,A9=p.adv,L9=T9.q.filter(q=>T9.tient(q)),g=()=>sqrt(-2*Math.log(1-Math.random()*.999))*cos(tau*Math.random());let x=(Math.random()<.5?-1:1)*A9.vise;if(L9.length<9){let m=-1;for(const q of L9){const n=L9.reduce((s,k)=>s+(abs(k.x-q.x)<.34?1:0)-(k.z<q.z&&abs(k.x-q.x)<.1?.2:0),0);if(n>m){m=n;x=q.x+(q.x>.05?-.07:.07)}}}return {x:clamp(x+g()*A9.x-A9.ef*.55,-.78,.78),v:A9.v+g()*A9.dv,an:g()*A9.an,ef:A9.ef+p.N.derive*.4}}
 const resultat=p=>{if(!p.resultat){const gagne=p.pts[0]>=p.pts[1];p.resultat={gagne,...F.fini('quilles',p.niv,p.pts[0],{place:gagne?1:2,faits:[...p.faits]})}}return p.resultat}
 const fin=p=>{p.etat='bilan';p.T=0;const r=resultat(p),gagne=r.gagne;F.panneau({titre:gagne?'Tu gagnes la partie !':p.adv.nom+' gagne la partie',sous:r.record?'Ta meilleure partie':'Ton record : '+F.jeux.quilles.ecrit(F.meilleur('quilles',p.niv)),ecrit:F.jeux.quilles.ecrit,lignes:[{nom:'Toi',score:p.pts[0],moi:true,a:0xe0342c},{nom:p.adv.nom,score:p.pts[1],a:p.adv.a}].sort((x,y)=>y.score-x.score||(x.moi?-1:1)),note:r.prime?'Prime du jour : +'+r.prime+' pièces':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv;p.end();Q9.commence(n)}],['Reposer la boule',()=>p.end()]]});if(gagne){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later(coinSound,700)}}
 const faitDalle=(b,p)=>{const S=(k,o)=>svg(k,o),s=S('svg',{viewBox:'-46 -8 92 92'});p.ronds=Q9.plan.map(([x,z],i)=>{const c=S('circle',{cx:-x*62,cy:74-z*58,r:i===4?9.5:8,class:i===4?'roi':''});s.append(c);return c});p.dalle=F.el('div','dalle12',s,p.txt=F.el('span','',''));b.append(p.dalle)}
 const peintDalle=p=>{if(!p.ronds)return;const T9=Q9.table;p.ronds.forEach((c,i)=>c.classList.toggle('bas',!T9.tient(T9.q[i])));p.txt.textContent='Tour '+min(TOURS,p.tour+1)+' sur '+TOURS+' · '+(p.boule?'seconde boule':'première boule')}
 const pas=d=>{
  const p=pastime,T9=Q9.table;p.T+=d;p.dedans=min(1,(p.dedans||0)+d*2);if(held&&!p.cle){p.cle=true;if(p.etat==='bilan'){if(p.T>.5){p.valide?.();return}}else if(p.etat!=='pret')p.presse=true}
  {let u=stickX+ +(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));if(p.etat==='pret'&&abs(u)>.1){if(held)p.ab=clamp(p.ab+u*d*.11,-.115,.115);else p.xb=clamp(p.xb+u*d*.75,-.66,.66)}if(p.etat==='pret'&&!p.main){if(held&&p.cle&&p.T>.25){p.veut=min(1,p.veut+d*.8);p.arrive9=p.veut;p.clef=true}else if(!held&&p.clef){p.clef=false;jette(p,.35,null)}}}if(!held)p.cle=false
  glisse(p.xs,p.xb,11,d);glisse(p.an,p.ab,13,d);glisse(p.arme,p.veut,p.veut?15:10,d)
  {const moi=p.tour9===0||p.etat==='intro'&&p.tour===0,x=moi?LX+p.xs.x-.30:-1.35,z=moi?LIGNE-.62+(p.jet>0?.34*ease(p.jet/.3):-.16*p.arme.x):LIGNE-1.35,w=W(x,z),k=1-Math.exp(-d*(moi&&!p.jet?6:9)),L9=hypot(w.x-a.x,w.z-a.z);if(L9>2.5){a.x=w.x;a.z=w.z}else{const m=min(L9,3.6*d+L9*k*.6);if(L9>.002){a.x+=(w.x-a.x)/L9*m;a.z+=(w.z-a.z)/L9*m}}a.h+=angleDiff(gateAngle+PI-(moi?p.an.x*.8:-.35),a.h)*min(1,d*7);a.floor=0;here=toTown(a.x,a.z)}
  if(p.jet>0)p.jet+=d
  const n=p.n;if(n){const ici=p.tour9===1&&!['bilan'].includes(p.etat),c=p.lan,x=X0+(ici?LX+(c?c.x:0)-.24:n.at12[0]),z=Z0+(ici?LIGNE-.60+(n.lance12?.w>0?.25:0):n.at12[1]),dx=x-n.x,dz=z-n.z,L9=hypot(dx,dz),v=min(L9,1.9*d);if(L9>.01){n.x+=dx/L9*v;n.z+=dz/L9*v;n.reel=L9>.12?1.9:0;n.h+=angleDiff(L9>.3?atan2(-dx,-dz):ici?PI:n.turn12,n.h)*min(1,d*8)}else{n.reel=0;n.h+=angleDiff(ici?PI:n.turn12,n.h)*min(1,d*8)}n.turn=n.h}
  if(p.etat==='intro'){if(p.T>2.3||p.presse&&p.T>.3)pret(p)}
  else if(p.etat==='jette'){if(p.jet>.17){if(!F.etat.faits.quille){F.etat.faits.quille=1;F.garder()}lance9(p,p.coup)}}
  else if(p.etat==='autre'){const s=n?n.lance12??={u:0,w:0}:{u:0,w:0};p.lan??=vise9(p);const q=p.presse?3:1;s.u=ease(clamp((p.T-.75)/.55));if(p.T*q>1.5||p.T>1.5){s.w+=d*2.6;if(s.w>.34&&!p.lachee){p.lachee=true;lance9(p,p.lan)}}}
  else if(p.etat==='roule'){
   T9.avance(d);let bois=0;for(const [k,v] of T9.bruits){if(k==='choc'){foley(1500+300*Math.random(),320,.08,min(.5,.10*v));tone(420,210,.07,'triangle',.05*min(3,v));if(!p.boum){p.boum=true;const fort=v>3.5;if(fort){suspend(.75,.34);p.sec=1}manette?.secouer?.(.6,.4,110)}}else if(k==='bois'&&bois++<3){foley(1900+500*Math.random(),500,.05,min(.24,.07*v));tone(640+160*Math.random(),380,.05,'triangle',.025*min(3,v))}else if(k==='sol')foley(900,260,.05,.06);else if(k==='bande')foley(300,140,.08,.2);else if(k==='rigole')foley(200,90,.35,.28);else if(k==='fond')foley(150,60,.18,.35)}T9.bruits.length=0
   const b=T9.b;if(b&&!b.fini&&b.y>=RB-.01&&(p.gro=(p.gro||0)-d)<0){p.gro=.085;foley(120+12*hypot(b.vx,b.vz),78,.10,.055)}
   if(T9.calme()&&p.T>.8||T9.impact&&T9.t-T9.impact>3.3||p.T>7)compte(p)}
  else if(p.etat==='compte'){T9.avance(d);if(p.T>(p.tour9===1?1.15:1.5)||p.presse&&p.T>.35){if(n?.lance12)n.lance12=null;p.lan=null;p.lachee=false;p.boum=false;suite(p)}}
  else if(p.etat==='releve'){
   const k=ease(clamp(p.T/.55)),r=ease(clamp((p.T-.62)/.55));T9.q.forEach((q,i)=>{const o=p.de[i],[x,z]=Q9.plan[i];if(!p.tout&&o.tient)return;const y0=o.la?max(0,o.y):2.1;if(p.tout){q.x=mix(o.la?o.x:x,x,k);q.z=mix(o.la?o.z:TETE+z,TETE+z,k);Q9.leve[i]=o.tient&&p.tout?.35*sin(PI*clamp(p.T/1.1)):mix(mix(y0,2.1,k),0,r)}else if(o.la){q.x=mix(o.x,x,k);q.z=mix(o.z,TETE+z,k);Q9.leve[i]=mix(y0,2.1,k)}q.y=mix(min(0,o.y),0,k);const A9=o.la?o.A:[0,1,0];q.A=[mix(A9[0],0,k),mix(A9[1],1,k),mix(A9[2],0,k)];const m=hypot(...q.A)||1;q.A=q.A.map(v=>v/m)});p.ret=clamp(p.T/1.0)
   if(p.T>(p.tout?1.22:.62)||p.presse&&p.T>.62){T9.range(p.tout,p.tombe);for(let i=0;i<9;i++)Q9.leve[i]=T9.q[i].la?0:2.1;if(p.tout)for(let i=0;i<9;i++)foley(1300+80*i,500,.03,.03);pret(p)}}
  p.presse=false;Q9.poseQ(T9,d)
  const b=T9.b;if(p.tient||p.etat==='jette')Q9.suivre();else if(p.etat==='autre'&&n&&!p.lachee){const o=n.os,k=OS.avantD*12,h=handRest(1),g=j=>o[k+j]*h[0]+o[k+j+1]*h[1]+o[k+j+2]*h[2]+o[k+j+3],x=g(0),y=g(4),z=g(8),c=cos(n.h),s=sin(n.h),e=n.g.scale;roule({x:n.x+(x*c+z*s)*e.x-X0-LX,y:max(.17,y*e.y-SOL-.09),z:n.z+(-x*s+z*c)*e.z-Z0,r:0})}else if(b&&p.etat!=='releve')roule(b,true);else if(p.etat==='releve'){const u=p.ret||0;roule({x:-LARGE-.72,y:.60-SOL,z:mix(5.2,-2.8,u),r:-u*40})}else roule(null)
  if(mg){const N=p.N,on=p.etat==='pret'&&p.tient&&N.guide&&p.arme.x>.12;mg.visible=!!on;if(on){mg.position.set(p.xs.x+.02,.004,LIGNE+.1);mg.rotation.y=-p.an.x*N.aide*-1;mg.scale.set(1,1,N.guide/7.6*mix(.35,1,ease(p.arme.x)))}}
  Q9.gradin.v=mix(Q9.gradin.v||0,p.etat==='compte'?(p.chute>=7?1:p.chute>=4?.55:.1):.04,min(1,d*5));Q9.gradin.value.z=Q9.gradin.v*(.55+.45*sin(t*8));suis(p,d)
 }
 Q9.gradin={value:new T.Vector4(0,0,0,0),v:0}
 Q9.commence=(niv=0)=>{
  hush();closeSheet?.();goal=null;Q9.monter();const N=Q9.niveaux[niv],adv=ADV[N.adv],n=folk.find(q=>q.id===adv.id),de=camera.position,v=camera.getWorldDirection(V()),e=toTown(de.x,de.z),c=toTown(de.x+v.x*7,de.z+v.z*7);Q9.table.range(true);Q9.leve.fill(0)
  const p={kind:'quilles',niv,N,adv,n,label:'Lancer',etat:'intro',T:0,tour:0,tour9:0,boule:0,pts:[0,0],cases:[[],[]],faits:new Set(),xs:res(0),xb:0,an:res(0),ab:0,arme:res(0),veut:0,jet:0,tient:false,main:null,o:{E:[res(e.x),res(de.y),res(e.z)],C:[res(c.x),res(de.y+v.y*7),res(c.z)],f:res(49)},oeil,step:pas,doigt:(q,x)=>doigt(p,q,x),key(k){if(k==='leave')p.end()},
   end(){if(pastime!==p)return;if(!p.resultat&&p.etat==='compte'&&p.tour9===1&&p.tour===TOURS-1&&(p.boule===1||p.tombe.every(x=>x)))F.solder(resultat(p),p.resultat.gagne?1:2);pastime=null;a.pose=null;F.ferme();hush();hudKey='';if(mb)roule(null);if(mg)mg.visible=false;if(mc)mc.visible=false;F.anneau(a,true);Q9.table.range(true);Q9.leve.fill(0);Q9.poseQ(Q9.table,0);Q9.gradin.value.z=0;if(n){n.lance12=null;n.reel=0;[n.x,n.z]=[X0+n.at12[0],Z0+n.at12[1]];n.turn=n.h=n.turn12}for(const l of a.legs){l.px=null;l.swing=null}yaw=gateAngle+PI;pitch=.34;zoom=7.2;kept=null;Q9.sortie=Q9.vue}}
  pastime=p;a.calm=1;a.armed=false;a.pose=Q9.pose;mc.visible=!!N.bandes;F.anneau(a,false);F.presents();const b=F.ouvre('quilles');if(b){p.hud=F.fanions([{nom:'Toi',moi:true,a:0xe0342c,b:0xfff0d2},{nom:adv.nom,a:adv.a,b:adv.b}]);faitDalle(b,p)}peintDalle(p);F.titre('Les quilles du Rival','Contre '+adv.nom+', en cinq tours',2.2);hudKey='';return p
 }
 const coupe=(c,d)=>M=>{M.lathe(0,0,0,[[.115,0],[.120,.014],[.060,.034],[.026,.060],[.030,.110],[.022,.130],[.070,.165],[.120,.235],[.135,.310],[.128,.312],[.110,.240],[.055,.180],[0,.170]],c,0,22);for(const s of [-1,1])M.strand([[s*.125,.290,0],[s*.190,.285,0],[s*.195,.225,0],[s*.110,.200,0]],()=>.011,c,0,6);M.lathe(0,.262,0,[[.128,-.010],[.137,0],[.133,.010]],d,0,22);M.ball(0,.075,0,.034,.026,.034,d,0,10)}
 Object.assign(F.lots,{coupe0:{jeu:'quilles',fait:'premier0',nom:'La coupe d\u2019étain',dit:'Elle t\u2019attend sur l\u2019étagère d\u2019Ondine.',comment:'Gagner pour rire',forme:coupe(0xa9b2bd,0x6f7a88)},coupe1:{jeu:'quilles',fait:'premier1',nom:'La coupe d\u2019argent',dit:'Elle t\u2019attend sur l\u2019étagère d\u2019Ondine.',comment:'Gagner pour de bon',forme:coupe(0xe4eaf2,0xf0b445)},coupe2:{jeu:'quilles',fait:'premier2',nom:'La coupe d\u2019or',dit:'Elle t\u2019attend sur l\u2019étagère d\u2019Ondine.',comment:'Gagner pour la gloire',forme:coupe(0xf5b93a,0xc8342a)}})
 Q9.etagere=()=>{Q9.ge?.removeFromParent();Q9.ge=null;const L9=['coupe0','coupe1','coupe2'].filter(k=>F.etat.lots.includes(k));if(!L9.length||!builtTown)return;const g=Q9.ge=group(town,X0-3.8,0,Z0);g.rotation.y=-PI/2;g.userData={q:QP,face:[-1,0]};const M=new Mason();L9.forEach((k,i)=>M.at(-3.4+(i-1)*.48,1.98,-.18,.2*(i-1),()=>F.lots[k].forme(M),{s:1.1}));M.build(g,{cast:false});(Q9.salle.hung??=[]).splice(0);Q9.salle.hung.push(g);g.visible=roomNow===Q9.salle}
 {const avant=F.affiche;F.affiche=()=>{avant?.();Q9.etagere()}}
 if(typeof panes==='object'){wares.quilles12={label:'Les quilles',items:{}};panes.quilles12=(body,cta)=>F.fiche(body,cta,'quilles',{bouton:'Prendre la boule',lance:n=>Q9.commence(n),options:()=>[F.el('p','note12f','Cinq tours, deux boules par tour. Neuf d\u2019un coup : six points de plus. Contre '+['Toussaint','Pivoine','Ferréol'][F.etat.niv.quilles||0]+'.')]})}
 Q9.accueille=()=>openSheet({id:'quilles12',name:'Les quilles du Rival',who:'Ondine',tabs:['quilles12'],say:'Tire la boule vers toi, vise entre deux quilles, et laisse le bruit faire le reste.',facing:0})
 doors.push({id:'quilles12',name:'Jouer aux quilles',x:13.5,z:75.0,facing:.84,open(){if(vraiJeu&&(passe||veiled||roomNow))return;const r=Q9.salle;r.monte=a.ride?.kind||null;if(a.ride)dismount(a,true);enterRoom('quilles12')}})
 listeners.push(name=>{if(name!=='view'||!roam.active)return;const p=pastime?.kind==='quilles'&&!sheet;if(p){camera.fov=Q9.vue;camera.updateProjectionMatrix()}else if(Q9.sortie){Q9.sortie=mix(Q9.sortie,49,.14);if(abs(Q9.sortie-49)<.2)Q9.sortie=0;else{camera.fov=Q9.sortie;camera.updateProjectionMatrix()}}})
 for(const k of ADV)caracteres[k.id]={tenue:k.id==='pivoine12'?'hanches':k.id==='ferreol12'?'croises':'ballants',salut:'main',faire:[['quille12',40]]};caracteres.ondine12={...caracteres.ondine};if(mises.ondine)mises.ondine12=mises.ondine;if(parures.ondine)parures.ondine12=parures.ondine
 Object.assign(mises,{
  toussaint12:{taille:[.92,.92],port:{sourcil:.35},spec:{style:'epis',hair:0xc9772e,skin:skins[1],top:0x2f7a5a,coupe:'rayeH',c2:0xf6ead0,c3:0x7a3a20,basque:'rayeH',b2:0xf6ead0,b3:0x2f7a5a,manche:'uni',m3:0xf6ead0,low:0x6a4a30,trim:0xf6ead0,belt:0x4a2a1c,boots:true,rousseur:19,oeil:1.08,iris:0x4a7a9a,bouche:{w:.060,dy:.022}}},
  pivoine12:{taille:[1.0,1.0],port:{urx:.02,sourcil:.2},spec:{style:'bandeaux',hair:0x2c1a16,skin:skins[3],top:0xd0508a,coupe:'fleurs',c2:0xfff0f4,c3:0xf6c244,robe:0x7a2f5a,basque:'plis',b3:0xfff0f4,sleeves:0xfff0f4,manche:'galon',m2:0xd0508a,m3:0xf6c244,bouffe:.02,lien:0xd0508a,trim:0xf6c244,apron:0xf6e6ee,a2:0xd0508a,bavette:false,col:'rabat',colC:0xffffff,belt:0x4a1c3a,fard:.6,iris:0x5a3a2a,bouche:{w:.052,dy:.016}}},
  ferreol12:{taille:[1.10,1.02],port:{urx:.05},spec:{style:'couronne',hair:0xe6e2da,beard:'fleuve',beardColor:0xf0ece4,skin:skins[2],top:0x23457c,coupe:'boutons',c2:0xf0b445,c3:0xf0b445,basque:'devant',b2:0x1c3560,b3:0xf0b445,manche:'revers',m2:0xf0b445,m3:0x1c3560,low:0xe9dfc8,bouffant:.2,trim:0xf0b445,col:'montant',belly:.05,belt:0x3a2218,boots:true,vieux:true,hat:'bonnet',hatColor:0xa8322a,iris:0x3a7a9a}}})
 const GENS=[{id:'toussaint12',name:'Toussaint',job:'Apprenti tonnelier',at12:[-1.75,-3.1],turn:PI+.9,lines:['Je m\u2019entraîne avec des bouteilles vides. Ma mère dit que je les vide exprès.','Pour rire, je suis le meilleur. Pour de bon, on verra.']},{id:'pivoine12',name:'Pivoine',job:'Tient le jardin des simples',at12:[-1.55,-5.2],turn:PI+.6,lines:['Une quille, c\u2019est une fleur qui n\u2019a pas encore compris.','Je joue le jeudi. Aujourd\u2019hui, c\u2019est jeudi. C\u2019est toujours jeudi.']},{id:'ferreol12',name:'Ferréol',job:'Vieux timonier',at12:[2.95,-.9],turn:PI*.5+.15,lines:['J\u2019ai joué aux quilles sur un pont, en pleine tempête. J\u2019ai perdu la boule.','L\u2019effet, c\u2019est dans le poignet. Et dans le mensonge.']}]
 Q9.peuple=()=>{for(const g of GENS){const n=naitre({...g,at:[X0+g.at12[0],Z0+g.at12[1]],do:'quille12',spec:{}});n.turn12=g.turn;if(typeof dits==='object')dits[g.id]={l:g.lines}}naitre({id:'ondine12',name:'Ondine',job:'tavernière',at:[X0-3.62,Z0+2.6],turn:-PI/2,do:'attend',spec:{skin:skins[3]},lines:['Je vous sers à travers le mur. C\u2019est plus sûr, avec les boules.','Le roi, au milieu, c\u2019est mon grand-père qui l\u2019a tourné.']})
  const M=new Mason(true),g=dice(91);Q9.assis.forEach(([x,z,h],i)=>F.badaud(M,X0+x,-.02,Z0+z,h,{light:i%2===0,sit:true,skin:pick(skins,(i*5+1)%6),hair:pick(hairs,(i*3+2)%7),top:[0xb5552f,0x3f6fa8,0x7a4a9a,0xc9a03a,0x2f8f6a,0xa03c33][i%6],low:[0x4a3a33,0x33405a,0x5a2a24][i%3],style:['court','carre','queue','boucle','long','tresses'][i%6],hat:[null,'beret',null,'paille',null,'bonnet'][i%6],hatColor:0x2f6b46,beard:i===3?'pleine':undefined,laugh:i%3!==1}));const m=M.build(town,{material:cityMaterial({uGait:Q9.gradin,uLook:{value:new T.Vector4(0,0,0,0)}}),receive:false,cast:false});m.userData.q=QP}
 quarter=QP;works.push(()=>{Q9.monter();Q9.peuple();Q9.etagere()})
 quarter='est';chantier(M=>{for(const [x,z,s,k] of [[14.22,75.10,1.15,0],[14.62,75.30,1.35,1],[14.30,75.57,1.0,0]])craft.pose(M,k?'quille du roi':'quille',x,0,z,.4,()=>quille(M,!!k,11),{s});craft.pose(M,'boule de quilles',13.92,.17,75.40,.7,()=>boule(M,14))})
 post(14.40,75.32,.38);post(13.92,75.40,.17)
}
//@@ champfoire.js
'use strict'
const champ12={lieu:[8.6,75.35,.89],taille:.76}
{
 const P9=champ12,F=foire12,E=F.etat,[X,Z,H]=P9.lieu,S9=P9.taille,OR=0xf0b445,CREME=0xf8efdb,ROUGE=0xc8342a,BOIS=0x6b4529
 const net=(M,fn)=>{const n=M.n;fn();for(let i=n;i<M.n;i++)if(M.F[i*2+1]===0)M.F[i*2+1]=.004}
 const medaillon=(M,x,y,r,c,fn)=>M.at(x,y,-.075,0,()=>{M.lathe(0,0,0,[[r,0],[0,.004]],c,9,36,{rx:-PI/2});M.lathe(0,0,-.004,[[r*.98,0],[r*1.07,.006],[r*1.10,.018],[r*1.07,.032],[r*.99,.036]],OR,0,36,{rx:-PI/2});M.at(0,0,-.012,0,()=>fn(M),{s:r/.40})})
 const cible=M=>{for(const [q,c,i] of [[.30,CREME,0],[.235,ROUGE,1],[.17,CREME,2],[.105,OR,3]])M.lathe(0,0,-.004*i,[[q,0],[0,.003]],c,9,36,{rx:-PI/2});M.at(.02,.01,-.05,0,()=>{M.box(.16,.105,0,.40,.024,.02,0x6a3318,0,{rz:.58});for(const s of [-1,1])M.sheet([[.29+s*.018,.190-s*.027,-.004],[.375+s*.030,.245-s*.045,-.004],[.405+s*.030,.265-s*.045,-.004],[.345+s*.018,.227-s*.027,-.004]],0x2f6fd6,0)})}
 const cheval=M=>{
  const L=[[-.30,-.30],[-.285,-.10],[-.205,.075],[-.105,.195],[-.050,.240],[-.018,.345],[.030,.250],[.090,.200],[.170,.100],[.242,-.004],[.286,-.066],[.284,-.124],[.238,-.156],[.194,-.136],[.122,-.088],[.048,-.078],[.052,-.170],[.090,-.300]],n=L.length,rond=(K,z,c,m,k=3)=>{const P=[],n=K.length;for(let i=0;i<n;i++){const [a,b,d,e]=[K[(i+n-1)%n],K[i],K[(i+1)%n],K[(i+2)%n]];for(let q=0;q<k;q++){const u=q/k;P.push([0,1].map(w=>.5*(2*b[w]+(d[w]-a[w])*u+(2*a[w]-5*b[w]+4*d[w]-e[w])*u*u+(3*b[w]-a[w]-3*d[w]+e[w])*u*u*u)))}}for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];M.sheet([[m[0],m[1],z],[a[0],a[1],z],[b[0],b[1],z]],c,0)}},ovale=(x,y,a,b,r,z,c)=>rond(Array.from({length:9},(_,i)=>{const h=i/9*tau,p=a*cos(h),q=b*sin(h);return [x+p*cos(r)-q*sin(r),y+p*sin(r)+q*cos(r)]}),z,c,[x,y],2)
  rond(L.map(([x,y])=>[x*1.045-.002,y*1.045]),-.003,0x2a160d,[-.01,.02]);rond(L,-.006,0x8f5330,[-.01,.02]);ovale(.045,.045,.105,.075,-.75,-.0085,0xab6c40);ovale(-.125,-.075,.080,.150,-.45,-.0085,0x9c5d36);ovale(.236,-.082,.062,.052,-.75,-.0085,0x6a3c24);rond([[.060,.205],[.092,.190],[.160,.098],[.214,.022],[.196,.018],[.130,.092],[.072,.170]],-.0095,0xf6ead0,[.13,.105],2);ovale(.262,-.080,.012,.009,.6,-.0115,0x24120b)
  M.strand([[.284,-.118,-.0115],[.236,-.112,-.0125],[.205,-.122,-.0115]],()=>.0050,0x2a160d,0,4,{flat:.4});rond([[-.040,.246],[-.018,.322],[.012,.252]],-.0095,0x5a3320,[-.015,.27],2);ovale(.098,.112,.029,.024,-.5,-.0105,0x1a0f0a);ovale(.105,.120,.008,.008,0,-.0125,0xfff8e8)
  for(let i=8;i>=0;i--){const u=i/8,x=mix(-.030,-.285,u),y=mix(.262,-.190,u)+.095*sin(u*PI),z=-.012-.0014*(8-i),l=1+.18*sin(i*2.3),m=[x-.040,y-.030],K=[[.034,.022],[-.026,.040],[-.086,.006],[-.112,-.062],[-.098,-.128],[-.066,-.088],[-.018,-.058],[.024,-.030]].map(([a,b])=>[x+a*(a<0?l:1),y+b*(b<0?l:1)]);rond(K.map(([a,b])=>[m[0]+(a-m[0])*1.13,m[1]+(b-m[1])*1.13]),z+.0006,0x2a160d,m,2);rond(K,z,i%2?0x3f2216:0x5c3420,m,2)}
  rond([[-.022,.262],[.030,.274],[.072,.226],[.066,.150],[.044,.116],[.030,.170],[.004,.206]],-.0262,0x4a2919,[.030,.215],2)
  for(const P of [[[.222,.016,-.012],[.196,-.052,-.0145],[.172,-.116,-.012]],[[.205,-.030,-.0145],[.130,.030,-.0145],[.040,.095,-.0145],[-.055,.192,-.012]],[[.040,.095,-.0145],[.030,.010,-.0145],[.048,-.070,-.012]],[[.040,.095,-.0145],[.066,.150,-.0145],[.098,.186,-.012]]])M.strand(P,()=>.0095,ROUGE,0,5,{flat:.5});for(const [x,y] of [[.198,-.040],[.040,.095]])M.lathe(x,y,-.020,[[.019,0],[.012,.006],[0,.008]],OR,0,12,{rx:-PI/2})}
 const quilles=M=>{for(const [x,s] of [[-.17,.92],[.0,1.12],[.17,.92]])M.at(x,-.26,-.03,0,()=>{M.lathe(0,0,0,[[.040,0],[.062,.07],[.066,.13],[.048,.22],[.034,.28],[.047,.345],[.040,.395],[0,.42]],CREME,0,8,{sz:.3,arc:PI,from:-PI/2});for(const y of [.245,.275])M.lathe(0,y,0,[[.038,-.008],[.044,0],[.038,.008]],ROUGE,0,8,{sz:.32,arc:PI,from:-PI/2})},{s});M.lathe(.12,-.20,-.06,[[.095,0],[.07,.03],[0,.045]],0x7a4522,0,18,{rx:-PI/2})}
 P9.batir=M=>M.at(X,0,Z,H,()=>{
  for(const s of [-1,1]){M.box(s*1.72,.16,0,.42,.34,.42,limestone,2);M.box(s*1.72,1.75,0,.19,3.3,.19,BOIS,3,{fade:.72});M.lathe(s*1.72,3.50,0,[[.05,-.10],[.13,-.02],[.13,.03],[.06,.10],[0,.26]],OR,0,12);M.box(s*1.38,2.98,.0,.11,.86,.11,BOIS,3,{rz:s*.80})}
  M.box(0,1.86,0,3.25,1.78,.10,0x7d5230,11);
  for(const dos of [0,PI])M.at(0,0,0,dos,()=>{M.box(0,2.02,-.055,3.02,1.34,.02,0x86bfe0,9,{skip:'b'});M.sheet([[1.51,1.36,-.068],[-1.51,1.36,-.068],[-1.51,1.66,-.068],[-.7,1.76,-.068],[.1,1.67,-.068],[.9,1.77,-.068],[1.51,1.68,-.068]],0x7fae4a,9,{single:true})
   for(const y of [1.32,2.72])M.box(0,y,-.06,3.2,.09,.07,OR,3);for(const s of [-1,1])M.box(s*1.56,2.02,-.06,.09,1.46,.07,OR,3)
   net(M,()=>{medaillon(M,1.0,2.03,.43,0x2f7d52,cible);medaillon(M,0,2.07,.47,0x2b5cad,cheval);medaillon(M,-1.0,2.03,.43,0x9a3a2a,quilles)})
   craft.planche?.(M,0,1.115,-.066,1.62,.36,.034,OR,3,{r:.10,b:.014,k:3})})
  for(const s of [-1,1])M.at(0,3.02,0,s>0?0:PI,()=>craft.pan9(M,3.9,.62,.42,0xa8452d));M.box(0,3.45,0,3.94,.10,.13,0x8a3a26,4);M.box(0,2.98,0,3.7,.13,.17,BOIS,3)
  for(let i=0;i<11;i++){const u=(i-5)/5.4,y=2.94-.0*(1-u*u);M.sheet([[u*1.62-.11,y,-.10,0],[u*1.62+.11,y,-.10,0],[u*1.62,y-.23,-.11,.03]],[ROUGE,CREME,0x2f7d52,OR][i%4],9)}
  F.botte(M,1.08,0,-.62,.18,1.0,{sol:true});M.at(1.05,.700,-.62,.4,()=>net(M,()=>{M.lathe(0,0,0,[[.098,0],[.104,.014],[.088,.030],[.040,.044],[.026,.066],[.034,.084],[.026,.100],[.070,.116],[.108,.152],[.124,.205],[.128,.262],[.136,.272],[.120,.276],[.112,.215],[.060,.150],[0,.142]],OR,0,26);for(const s of [-1,1])M.strand([[.110,.248],[.158,.262],[.192,.232],[.186,.186],[.150,.158],[.100,.150]].map(([x,y])=>[s*x,y,0]),()=>.0125,OR,0,8)}),{s:1.5});craft.barrel(M,-1.15,-.60,.86,0);M.at(-1.15,.74,-.60,0,()=>{net(M,()=>{for(let i=0;i<7;i++){const a=i*.9+.3,q=i?.155:0,y=.03+(i?0:.062);M.ball(q*sin(a),y,q*cos(a),.088,.082,.088,i%3?0xd23a2c:0xf0b93a,0,12);M.strand([[q*sin(a),y+.070,q*cos(a)],[q*sin(a)+.010,y+.108,q*cos(a)]],()=>.008,0x6a4a33,0,4)}})})
 },{s:S9})
 quarter='coeur';chantier(M=>P9.batir(M));works.push(()=>{for(const s of [-1,1]){const c=cos(H),q=sin(H);post(X+s*1.72*S9*c,Z-s*1.72*S9*q,.24,true)}meuble(X-.6*S9*sin(H),Z-.6*S9*cos(H),3.2*S9,.62*S9,H);meuble(X,Z,3.3*S9,.24,H,true)})
 works.push(()=>{
  if(!layered||R.software||!F.dom)return;const c=document.createElement('canvas');c.width=768;c.height=150;const g=c.getContext?.('2d');if(!g)return;g.fillStyle='#7c1f22';g.fillRect(0,0,768,150);g.fillStyle='rgba(40,6,8,.20)';for(let i=0;i<9;i++)g.fillRect(0,i*17+Math.random()*5,768,2);g.font='400 122px Rocker,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=13;g.strokeStyle='#330a0c';g.strokeText('La Foire',384,79);g.fillStyle='#fff1cf';g.fillText('La Foire',384,79);for(const x of [84,684]){g.fillStyle='#f0b445';g.beginPath();for(let i=0;i<10;i++){const a9=i*PI/5-PI/2,r=i%2?13:31;g.lineTo(x+r*cos(a9),77+r*sin(a9))}g.fill()}
  const w=.76,h=.140,q=.075,f=new T.Shape();f.moveTo(-w+q,-h);f.lineTo(w-q,-h);f.absarc(w-q,-h+q,q,-PI/2,0);f.lineTo(w,h-q);f.absarc(w-q,h-q,q,0,PI/2);f.lineTo(-w+q,h);f.absarc(-w+q,h-q,q,PI/2,PI);f.lineTo(-w,-h+q);f.absarc(-w+q,-h+q,q,PI,PI*1.5);const G9=new T.ShapeGeometry(f,7),P=G9.attributes.position,U=G9.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,.5+P.getX(i)/(2*w),.5+P.getY(i)/(2*h));G9.scale(S9,S9,1)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=6;const M9=new T.MeshLambertMaterial({map:m});for(const s of [-1,1]){const o=new T.Mesh(G9,M9);o.position.set(X+s*.0875*S9*sin(H),1.115*S9,Z+s*.0875*S9*cos(H));o.rotation.y=s<0?H+PI:H;o.receiveShadow=true;town.add(o)}
 })
 const jeux=[['arc','tiralarc','Le concours d\u2019arc','Aux Lices : quatre distances, ce qui bouge, puis la finale.'],['course','course12','La cavalcade','À la porte : contre trois cavaliers, la montre ou les haies.'],['quilles','quilles12','Les quilles du Rival','À la taverne : cinq tours, neuf quilles, un roi.']]
 if(typeof panes==='object'){wares.foire12={label:'La foire',items:{}};panes.foire12=(body,cta)=>{cta.hidden=true;$('#sheetNote').textContent='Chaque première place du jour rapporte sa prime. Rien ne presse : la foire ne ferme pas.'
  const L=jeux.map(([k,d,nom,dit])=>{const J=F.jeux[k],n=E.niv[k]||0,m=F.meilleur(k,n),o=doors.find(q=>q.id===d),eu=Object.values(F.lots).filter(q=>q.jeu===k||k==='course'&&q.jeu==='haies'),mien=Object.entries(F.lots).filter(([l,q])=>eu.includes(q)&&E.lots.includes(l)).length,b=button('',()=>o&&guideTo({name:o.name,x:o.x,z:o.z}),'task');b.append(make('strong','',nom),make('span','',dit),make('small','',(m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m))+' · '+mien+' prix sur '+eu.length+' · M\u2019y conduire'));return b})
  const portes12=Object.entries(F.lots).filter(([k,q])=>q.ou&&E.lots.includes(k)),V9=F.el('div','gains12');for(const [k,q] of portes12){const c=document.createElement('canvas'),on=E.porte[q.ou]===k,b=button('',()=>{E.porte[q.ou]=on?null:k;F.garder();F.habille();foley(520,320,.10,.1);renderSheet()},'gain12 eu'+(on?' mis':''));b.setAttribute('aria-pressed',String(on));b.append(c,F.el('strong','',q.nom),F.el('small','',on?'Porté en ville':'Au vestiaire'));V9.append(b);if(q.forme)F.portrait(c,q.forme,{large:96,haut:96,...q.vue})}
  body.replaceChildren(...L,...(portes12.length?[F.el('h3','','Ce que tu portes en ville'),V9]:[]));body.classList.add('fiche12f')}}
 {const ax=-sin(H),az=-cos(H);doors.push({id:'foire12',name:'La Foire',x:X+ax*1.55,z:Z+az*1.55,facing:H+PI,open:()=>openSheet({id:'foire12',name:'La Foire',who:'Cornebut',tabs:['foire12'],say:'L\u2019arc aux Lices, les chevaux à la porte, les quilles à la taverne. Choisis ton plaisir.',facing:H})})}
 const relief9=(g,{y0,y1,ny=8,na=40,os=null,defaut=.49}={})=>{const P=g?.attributes?.position,I=g?.index,B=g?.attributes?.skinIndex,T9=new Float32Array((ny+1)*na);if(!P||!I)return ()=>defaut
  const met=(x,y,z)=>{const r=hypot(x,z),j=Math.round((y-y0)/(y1-y0)*ny);if(r>.80||j<0||j>ny)return;const k=((Math.round(atan2(x,-z)/tau*na)%na)+na)%na;T9[j*na+k]=max(T9[j*na+k],r)}
  for(let i=0;i<I.count;i+=3){const [a9,b,c]=[I.getX(i),I.getX(i+1),I.getX(i+2)];if(os&&!os.includes(Math.round(B?.getX(a9)??0)))continue;const ya=P.getY(a9),yb=P.getY(b),yc=P.getY(c);if(max(ya,yb,yc)<y0-.05||min(ya,yb,yc)>y1+.05)continue;for(let u=0;u<=4;u++)for(let v=0;v<=4-u;v++){const p=u/4,q=v/4,w=1-p-q;met(P.getX(a9)*p+P.getX(b)*q+P.getX(c)*w,ya*p+yb*q+yc*w,P.getZ(a9)*p+P.getZ(b)*q+P.getZ(c)*w)}}
  let bon=null;for(let j=0;j<=ny;j++){const L=T9.subarray(j*na,j*na+na),S=[...L].filter(v=>v>0).sort((p,q)=>p-q),m=S.length>na*.4?S[S.length>>1]:0;if(!m){if(bon)L.set(bon);continue}for(let k=0;k<na;k++)if(!(L[k]>m*.80&&L[k]<m*1.22))L[k]=m;const C=[...L];for(let k=0;k<na;k++)L[k]=max(C[k],(C[(k+1)%na]+C[k]+C[(k+na-1)%na])/3);if(!bon)for(let i=0;i<j;i++)T9.set(L,i*na);bon=[...L]}if(!bon)return ()=>defaut
  return (a9,y)=>{const u=((a9/tau+2)%1)*na,k=floor(u),v=clamp((y-y0)/(y1-y0))*ny,j=min(ny-1,floor(v)),at=(j,k)=>T9[j*na+k%na];return mix(mix(at(j,k),at(j,k+1),u-k),mix(at(j+1,k),at(j+1,k+1),u-k),v-j)}}
 const nappe9=(M,P,U,V9,c,K=()=>1,dehors=null)=>{const e=.004,nu=U.length,nv=V9.length,pts=[],nor=[];for(const u of U)for(const v of V9){const p=P(u,v),a9=P(min(1,u+e),v),b=P(max(0,u-e),v),q=P(u,v+e),r=P(u,v-e),x=[a9[0]-b[0],a9[1]-b[1],a9[2]-b[2]],y=[q[0]-r[0],q[1]-r[1],q[2]-r[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=hypot(...n)||1,o=dehors?dehors(p):[p[0],0,p[2]],s=n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0?-1:1;nor.push(n.map(w=>w*s/l));pts.push([p,s])}
  M.color(c);for(const f of [1,-1]){const n0=M.n;pts.forEach(([p],i)=>{const n=nor[i];M.vert(p[0]+(f<0?-n[0]*.0022:0),p[1]+(f<0?-n[1]*.0022:0),p[2]+(f<0?-n[2]*.0022:0),n[0]*f,n[1]*f,n[2]*f,0,0,0,0,0,K(U[floor(i/nv)],V9[i%nv])*(f<0?.72:1))});const s=pts[floor(nu/2)*nv+floor(nv/2)][1]*f;for(let i=0;i<nu-1;i++)for(let j=0;j<nv-1;j++){const a9=n0+i*nv+j,b=a9+nv;s>0?(M.tri(a9,b,a9+1),M.tri(a9+1,b,b+1)):(M.tri(a9,a9+1,b),M.tri(a9+1,b+1,b))}}}
 const laurier=(M,R9=()=>.485)=>{
  const VERT=[0x5fa646,0x4f8f3a,0x74b552,0x458237],pt=(a9,y,o)=>{const r=R9(a9,y)+o;return [r*sin(a9),y,-r*cos(a9)]}
  const feuille=(a0,y0,s,th,L,w,c,leve)=>{const r0=R9(a0,y0),ct=cos(th),st=sin(th),large=u=>w*sin(PI*clamp(u*.95+.05))**.80*(1-.34*u*u),P=(u,v)=>{const l=L*(u+.02*v*v),q=large(u)*v;return pt(a0+s*(l*ct-q*st)/r0,y0+l*st+q*ct,.007+.016*sin(PI*u*.92)+leve*u*u*u+.011*abs(v)**1.5)};nappe9(M,P,[0,.14,.34,.58,.82,1],[-1,-.5,0,.5,1],c,(u,v)=>abs(v)<.2?1.26:(1.04-.20*abs(v))*(floor(u*9+abs(v)*3)%2?.94:1.05));M.strand([.02,.3,.6,.92].map(u=>{const p=P(u,0),k=1+.0030/hypot(p[0],p[2]);return [p[0]*k,p[1],p[2]*k]}),u=>.0030*(1-.6*u),0xb4dc7c,0,3)}
  for(const s of [-1,1]){const A9=u=>s*mix(2.86,.27,u),Y9=u=>.045*sin(u*PI)+.050*u,n=13
   M.strand(Array.from({length:22},(_,i)=>{const u=i/21;return pt(A9(u),Y9(u),.009)}),u=>.0085*(1-.5*u),0x6b6a2e,3,5)
   for(let i=0;i<n;i++){const u=i/(n-1),g=dice(i*7+(s>0?3:11));for(const f of [-1,1])feuille(A9(u)+s*f*.030,Y9(u)+f*.006,-s,f*mix(.66,.52,u)+g(-.06,.06),mix(.152,.122,u)*g(.94,1.07),.031,VERT[(i*2+(f>0?1:0)+(s>0?1:0))%4],.010+.008*g());if(i%3===1)for(const [d,y,o] of [[.012,.014,.026],[-.030,-.010,.028]]){const b=pt(A9(u)-s*d,Y9(u)+y,o);M.ball(...b,.0165,.0165,.0165,OR,0,10,8)}}
   feuille(A9(1),Y9(1),-s,.10,.118,.028,VERT[2],.010)}
  const RUBAN=0xc8342a,ourle=(P,U)=>{for(const [v0,v1,c] of [[-1,-.74,OR],[-.74,.74,RUBAN],[.74,1,OR]])nappe9(M,(u,v)=>P(u,mix(v0,v1,clamp((v+1)/2,-.01,1.01))),U,[-1,0,1],c)},U9=[0,.12,.28,.45,.62,.80,.92,1]
  for(const s of [-1,1]){ourle((u,v)=>{const q=sin(PI*u);return pt(PI+s*(.02+.30*q*(1-.25*u)),.004+.050*sin(tau*u)*.9+v*.026*(.45+.55*q),.018+.040*q+(u>.5?.016:0))},U9);ourle((u,v)=>pt(PI+s*(.03+.17*u+.02*sin(u*6))+v*.050*(.55+.45*u)/R9(PI,0),-.010-.27*u-(u>.9?.030*(1-abs(v)):0),.016+.014*sin(u*5+s)+.012*u),U9)}
  {const p=pt(PI,.002,.034);M.ball(...p,.036,.031,.022,RUBAN,9,12,8);M.ball(p[0],p[1],p[2]+.004,.014,.031,.022,OR,0,10,8)}}
 P9.laurier=laurier;if(F.lots.laurier)Object.assign(F.lots.laurier,{forme:laurier,vue:{rx:-.5,ry:.2}})
 let mis={},casque=null;const oter=k=>{const g=mis[k];if(!g)return;g.removeFromParent();g.traverse(o=>o.geometry?.dispose());delete mis[k]}
 const poser=(k,parent,fn,x,y,z,r,s=1)=>{const g=group(parent,x,y,z),M=new Mason();g.rotation.set(...r);g.scale.setScalar(s);fn(M);const m=M.build(g,{receive:false,material:archerie12.matiere()});m.frustumCulled=false;g.userData.foire12=k;g.visible=roam.active;mis[k]=g;return g}
 F.habille=()=>{
  if(typeof a!=='object'||!a?.body)return;for(const k of Object.keys(mis))oter(k);const p=E.porte
  casque=a.worn?.heaume?.m?.geometry;if(p.tete==='laurier'&&a.head){const R9=relief9(casque,{y0:-.12,y1:.36});poser('tete',a.head,M=>laurier(M,(b,y)=>R9(b,y+.185)),0,.185,0,[0,0,0])}
  F.selle()
 }
 F.selle=()=>{oter('selle');const k=E.porte.selle,r=a.ride,L=k&&F.lots[k];if(!L?.forme||!r)return;const os=r.horse?.b?.tronc||r.g;poser('selle',os,M=>{for(const s of [-1,1])M.at(s*.345,0,0,s*PI/2,()=>L.forme(M),{s:.62})},0,r.horse?.10:1.12,-.36,[0,0,0])}
 {const m0=mountUp;mountUp=function(p,k,q){const r=m0(p,k,q);if(r&&p===a)later(()=>F.selle(),0);return r};const d0=dismount;dismount=function(p,q){if(p===a)oter('selle');return d0(p,q)}}
 listeners.push(name=>{if(name==='town'||name==='round')for(const k in mis)mis[k].visible=roam.active;if(name==='draw'&&roam.active){if(mis.tete&&casque!==a.worn?.heaume?.m?.geometry)F.habille();for(const k in mis)mis[k].visible=true}})
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>F.habille());else F.habille()
}
//@@ forains.js
'use strict'
{const v0=vrai7;vrai7=function(k,n,m){const i=k.indexOf(':'),q=i>0?k.slice(0,i):'';if(q==='joue'||q==='prix'){const j=k.slice(i+1),E=foire12.etat;return q==='joue'?Object.keys(E.rec).some(r=>r.startsWith(j)):Object.keys(E.faits).some(r=>r.startsWith(j+'-premier'))}return v0(k,n,m)}}
Object.assign(conges7,{
 tancrede12:['Le fanion m\u2019attend. Il déteste attendre.','Va. Et tiens tes talons bas.','Prochain départ quand tu veux. J\u2019ai le bras souple.'],
 josselin12:['J\u2019ai déjà fini de parler. Tu n\u2019as rien vu.','Allez, je file. Je suis arrivé.','On se revoit hier.'],
 eglantine12:['Chut. Une branche a bougé.','Le vent tourne. À plus tard.','Marche doucement en partant.'],
 griotte12:['File, mon petit c\u0153ur. Et mange quelque chose.','Je retourne à mes pommes.','Couvre-toi, le vent est sournois.'],
 cornebut12:['Bon. J\u2019ai des flèches à compter.','Écarte-toi de la cible en partant. Par principe.','Au travail ! Enfin, au leur.'],
 toussaint12:['Il faut que je range les bouteilles. Je les range debout, puis couchées.','Je m\u2019entraîne. Ne regarde pas.','Bon, à toi la piste !'],
 pivoine12:['Mes boutures m\u2019attendent. Elles sont ponctuelles.','À jeudi. Donc à demain.','Sens bon, joue droit.'],
 ferreol12:['Je lève l\u2019ancre. Jusqu\u2019au banc.','Bon vent. Même ici.','Assez parlé, la boule refroidit.'],
 ondine12:['On m\u2019appelle de l\u2019autre côté du mur.','Je retourne à mon guichet.','Bois frais, vise bas.']})
Object.assign(cadeaux7,{
 tancrede12:['Un fil rouge du premier fanion','Il s\u2019est effiloché le jour où j\u2019ai cessé d\u2019avoir peur. Garde-le dans ta poche, côté cheval.'],
 josselin12:['Une plume tordue','Celle de ma flèche la plus lente. Elle a touché, celle-là. Ne le répète pas.'],
 eglantine12:['Un gland du plus vieux chêne','Plante-le où tu voudras rester. C\u2019est tout ce que je sais des maisons.'],
 griotte12:['Un ruban d\u2019épluchure, d\u2019un seul tenant','Une pomme entière, sans casser. Dix mille essais, une seule réussite. Elle est pour toi, mon petit c\u0153ur.'],
 cornebut12:['La pointe d\u2019une flèche fendue','La quatrième fois, ce n\u2019était pas Griotte. C\u2019était moi, la nuit, sans témoin. Maintenant, il y en a un.'],
 toussaint12:['Un bouchon de liège bien rond','C\u2019est la première chose ronde que j\u2019ai faite. Elle roule droit. Presque.'],
 pivoine12:['Un sachet de graines sans nom','Je ne sais pas ce que c\u2019est. Personne ne le sait. C\u2019est le plus beau cadeau du monde.'],
 ferreol12:['Un n\u0153ud de marin','Il ne sert à rien, il ne se défait pas. C\u2019est ce que j\u2019appelle un ami.'],
 ondine12:['Un jeton de bois marqué d\u2019une couronne','Une tournée offerte. N\u2019importe quand. Même quand je serai de mauvaise humeur.']})
textes7.tancrede12=`
* [neuf] Halte ! \u2026 Voilà. C\u2019est tout ce que je sais dire aux gens que je ne connais pas.
* [cheval] Belle bête. Elle te regarde comme si tu étais une bonne idée.
* [prix:course] Voilà mon premier museau sur la ligne ! Enfin, celui de ton cheval.
* [joue:course !prix:course] Tu tiens la distance. Il te manque une encolure. C\u2019est court, une encolure.
* [gagne] Tu sors de l\u2019arène ? Ici aussi, on gagne assis.
* [perdu] Tu boites ? À cheval, personne ne le voit.
* [soir] Le soir, les chevaux courent mieux. Ils sentent l\u2019avoine.
* Le fanion est propre, la piste est ratissée. Il ne manque que toi.
* Regarde ma main, pas mon visage. Mon visage part toujours trop tôt.
* [n2] {nom} ! J\u2019ai gardé la corde du dedans. Personne ne le saura.
~ aubin Le héraut veut souffler le départ à ma place. Avec une trompette. Pauvres bêtes.
~ garde1 Hermine a chronométré mon bras. Trois dixièmes. Elle me l\u2019a dit comme un compliment.
= Le fanion
? Ça s\u2019apprend, lever un fanion ?
Lever, non. Tout le monde lève. C\u2019est le baisser qui demande dix ans.
> Dix ans, vraiment ? #curieux + | Huit pour le poignet. Deux pour ne pas sourire avant.
> Un bâton et un chiffon, quoi. #dur | Et toi, tu es une boîte de conserve avec des plumes. On a tous notre dignité.
! Il a mis dix ans à apprendre à baisser son fanion.
? Tu t\u2019es déjà trompé ?
Une fois. J\u2019ai éternué. Le fanion est tombé, ils sont tous partis, et j\u2019ai dit : « Bon départ. »
> Et personne n\u2019a rien vu ? + | Rosemonde a gagné. Elle a trouvé le départ excellent.
> Tu aurais dû le dire. #direct | À qui ? Aux chevaux ? Eux, ils savaient.
? [n2] Et si ton bras fatigue, un jour ?
Alors je le donnerai à quelqu\u2019un qui sait attendre. C\u2019est rare. Ils veulent tous courir.
> Je pourrais essayer. #patient + | \u2026 Tends le bras. Non. Moins fier. Voilà. On en reparle au printemps.
> Tu tiendras encore vingt ans. + | Dix-neuf. J\u2019ai compté.
= Les trois cavaliers
? Lequel des trois est à craindre ?
Tous, mais pas au même endroit. Gaspard part trop fort. Rosemonde tourne au cordeau. Ysolde ne fait rien, et puis elle est devant.
> Alors je reste derrière Gaspard ? #ruse + | Tu as compris. Il coupe le vent, il se fatigue, et tu passes à l\u2019épingle.
> Je partirai plus fort que lui. #direct | Ça se tente. Une fois. Le cheval, lui, s\u2019en souviendra au deuxième tour.
! Gaspard part trop fort, Rosemonde tourne au plus près, Ysolde attend la fin.
? Et pour les virages ?
Retiens avant, relâche au milieu, pousse en sortant. Ce n\u2019est pas la vitesse d\u2019entrée qui paie. C\u2019est celle de sortie.
> Et l\u2019épingle du quai ? + | Encore avant. Si tu crois que c\u2019est trop tôt, c\u2019est l\u2019heure.
> Je préfère foncer. #direct | La mer aussi aime ceux qui foncent. Elle en garde un par an.
= Il ne monte jamais
? On ne te voit jamais à cheval.
Moi ? Non. Quelqu\u2019un doit rester au bord. C\u2019est\u2026 une question d\u2019organisation.
> Tu as peur des chevaux ? #curieux | Pas si fort ! \u2026 J\u2019ai du respect. Un énorme respect. Ils ont des genoux partout.
> C\u2019est vrai, il faut un bord. + | Merci. Personne ne remercie jamais le bord.
! Il donne le départ des courses, et il a peur des chevaux.
? [n1] Tu as déjà essayé, pourtant ?
@curieux Puisque tu sais\u2026 Une fois. Le cheval s\u2019est tourné, il m\u2019a regardé, et il a soupiré.
Une fois. J\u2019ai tenu jusqu\u2019à l\u2019abreuvoir. C\u2019est là qu\u2019on l\u2019avait attaché.
> On ira au pas, tous les deux. + | \u2026 Tu tiendrais la bride ? Tu ne la lâcherais pas ? Bon. Un matin où il n\u2019y a personne.
> Reste au bord, tu y es bien. | Je crois aussi. On voit mieux les visages, d\u2019ici.
`
textes7.josselin12=`
* [neuf] Bonjour, enchanté, au revoir. \u2026 Ah, tu voulais parler ? Lentement ? D\u2019accord.
* [prix:arc] Premier au concours ! Moi, j\u2019étais premier à avoir fini. Chacun sa gloire.
* [joue:arc !prix:arc] J\u2019ai vu tes flèches. J\u2019ai eu le temps de les voir. C\u2019est ton problème.
* [gagne] Tu as gagné ton duel ? En combien ? Trop long.
* [perdu] Perdu ? Oublie. Moi, c\u2019est déjà fait.
* [soir] La nuit, je tire à l\u2019oreille. La cible ne dit rien, mais elle le dit mal.
* J\u2019ai tiré trois flèches pendant que tu disais bonjour. Je ne sais pas où.
* On me dit de ralentir. Le temps qu\u2019on me le dise, c\u2019est trop tard.
* [n2] {nom} ! J\u2019allais t\u2019attendre. J\u2019ai même essayé. Quatre secondes.
~ eglantine12 Églantine t\u2019a parlé ? Plus de trois mots ? Lesquels ? Dans quel ordre ?
~ griotte12 Griotte dit que je suis un courant d\u2019air avec des bras. Elle le dit gentiment.
= Plus vite que son ombre
? C\u2019est vrai, cette histoire d\u2019ombre ?
J\u2019ai tourné la tête, elle était encore en train de tendre l\u2019arc. Elle ne m\u2019a plus parlé de la journée.
> Et maintenant, ça va mieux ? #doux + | On s\u2019est rabibochés à midi. À midi, elle est toute petite, elle n\u2019ose pas.
> Tu inventes. #dur | J\u2019invente vite. Avoue que tu l\u2019avais presque cru.
! Il s\u2019est disputé avec son ombre parce qu\u2019elle tirait trop lentement.
? Tirer vite, ça sert à quoi ?
À ne pas penser. Si je pense, je tremble. Si je tremble, je rate. Alors je tire avant.
> Tu trembles, toi ? #doux + | \u2026 Un peu. Avant la cloche, surtout. Garde ça pour toi, d\u2019accord ? Vite.
> Essaie de respirer. | J\u2019ai essayé. Il paraît qu\u2019il faut aussi souffler. Personne ne m\u2019avait prévenu.
? Un conseil, pour de vrai ?
Quand la cible bouge, n\u2019attends pas qu\u2019elle passe. Vise l\u2019endroit où elle s\u2019ennuie : au bout, elle s\u2019arrête.
> Au bout de sa course ? #ruse + | Là. Elle hésite avant de repartir. C\u2019est le seul moment où elle est plus lente que moi.
> Je préfère viser devant. | Ça marche aussi. C\u2019est plus beau, même. Et plus cher en flèches.
= La cloche
? Pourquoi tu vises toujours la cloche ?
Pour réveiller les paresseux. \u2026 Bon. Et parce qu\u2019à la cloche, Églantine lève la tête.
> Tu l\u2019aimes bien. #curieux + | Moi ? Qui ? Où ? Regarde, un pigeon !
> Dis-lui bonjour, ça suffit. #direct | Bonjour. Bonjour\u2026 Ça ne sonne pas du tout pareil.
! Il fait sonner la cloche pour qu\u2019Églantine lève la tête.
? Elle a levé la tête, aujourd\u2019hui ?
@direct J\u2019ai dit « bonjour », comme tu m\u2019avais dit. Elle a répondu : « Le vent tourne. » C\u2019est bon signe ?
Deux fois. La deuxième, c\u2019était pour un écureuil. Mais la première, c\u2019était presque pour moi.
> C\u2019est très bon signe. + | Tu crois ? Alors demain je dis « Bonjour, ça va ». Deux d\u2019un coup. Je suis fou.
> Offre-lui une plume. #doux + | Une plume\u2026 Oui. Pas une rapide. Une belle.
`
textes7.eglantine12=`
* [neuf] Tu marches fort. Ce n\u2019est pas un reproche. Tu ne savais pas qu\u2019on t\u2019écoutait.
* [prix:arc] Belle victoire. Tu respires mieux qu\u2019à ton arrivée.
* [joue:arc !prix:arc] Tu lâches bien. Tu regardes mal. L\u2019un s\u2019apprend plus vite que l\u2019autre.
* [gagne] Tu as gagné. Les oiseaux se sont tus deux fois.
* [perdu] Assieds-toi un moment. L\u2019herbe ne juge personne.
* [soir] C\u2019est l\u2019heure où les bois parlent bas.
* [compagnon] {compagnon} m\u2019a sentie avant toi. Garde-le près de toi.
* Le vent vient de la mer. Il sera bavard jusqu\u2019au soir.
* Il y a une mésange dans la butte. On tire à côté, aujourd\u2019hui.
* [n2] {nom}. Je t\u2019avais entendu venir. J\u2019ai souri d\u2019avance.
~ josselin12.doux Josselin respire, depuis peu. On l\u2019entend moins. Il touche davantage. C\u2019est toi ?
~ basile Basile parle aux pigeons. Moi, j\u2019écoute les pinsons. On se comprend.
= Les bois du couchant
? Tu gardes les bois de quoi ?
Du bruit, surtout. Les arbres supportent la hache. Ils ne supportent pas qu\u2019on crie leur nom.
> Les arbres ont un nom ? #curieux + | Le grand, près du ruisseau, s\u2019appelle Personne. Quand on appelle, il répond.
> Tu vis là-bas ? | J\u2019y dors. Vivre, je le fais un peu partout.
! Elle garde les bois du couchant, et les arbres y ont un nom.
? Tu n\u2019as jamais peur, seule là-bas ?
Une nuit, un cerf est resté devant ma porte jusqu\u2019au matin. Je crois que c\u2019est lui qui avait peur.
> Il est revenu ? #doux + | Chaque automne. Il vieillit. Il baisse la tête, maintenant. Moi aussi.
> Tu aurais pu tirer. #dur | On ne tire pas sur quelqu\u2019un qui monte la garde.
? [n1] Et le cerf, cette année ?
@doux Il est venu avec un petit. Il me l\u2019a montré. Je n\u2019ai pas dormi, j\u2019ai souri.
Il est venu tard. J\u2019ai laissé la porte ouverte. Ce n\u2019est pas prudent. C\u2019est poli.
> J\u2019aimerais le voir. #patient + | Viens un soir. Sans armure. Il faudra se taire longtemps.
> Prends soin de toi. + | C\u2019est fait. Quelqu\u2019un veille devant ma porte.
= Le vent
? Comment tu fais, avec le vent ?
Je regarde le fanion. S\u2019il se tend, je vise à côté. S\u2019il se balance, j\u2019attends qu\u2019il se repose.
> À côté, de quel côté ? #curieux + | D\u2019où il vient. Tu envoies ta flèche contre lui. Il se charge de la ramener.
> Moi, je tire quand même. #direct | Je sais. J\u2019ai retrouvé ta flèche. Elle avait vu du pays.
! Elle vise du côté d\u2019où vient le vent, et il ramène la flèche.
? Et à quarante pas ?
Là, la flèche tombe. Vise le haut du blason, pas le c\u0153ur. La distance fait le reste.
> Plus haut que l\u2019or, donc. + | D\u2019une main. Deux, si le vent est de face.
> C\u2019est loin, quarante pas. | C\u2019est la distance d\u2019un chevreuil poli. Il te laisse le temps de changer d\u2019avis.
`
textes7.griotte12=`
* [neuf] Approche, mon petit c\u0153ur, que je te voie. \u2026 Ah non. Trop près. Recule. Là.
* [prix:arc] Tu m\u2019as battue ! C\u2019est très vilain. Prends une pomme.
* [joue:arc !prix:arc] Presque ! À mon âge, presque, c\u2019est de la gourmandise.
* [gagne] Tu as gagné ? Je n\u2019en ai jamais douté. Contre qui ?
* [perdu] Oh, viens là. On va dire que l\u2019autre a triché.
* [soir] La nuit tombe. Ne t\u2019inquiète pas, je vois aussi mal que le jour.
* [longtemps] Je t\u2019avais cru mort. J\u2019avais commencé à raconter du bien de toi.
* Tu manges, au moins ? On ne dirait pas. L\u2019armure, ça ne nourrit pas.
* Mes genoux annoncent la pluie. Mes coudes disent le contraire. On verra.
* [n2] {nom} ! Assieds-toi. J\u2019ai gardé la pomme sans trou.
~ josselin12 Le petit Josselin court partout. Un jour, il se croisera.
~ colas Colas me vend ses pommes. Les moches. C\u2019est moi qui les demande : elles roulent moins.
= Les lunettes
? Tu vois bien, avec ces lunettes ?
Pas du tout. Il n\u2019y a plus de verres depuis neuf ans.
> Alors pourquoi les porter ? #curieux + | Pour que les autres croient que je vois. Ils se tiennent mieux.
> Comment tu vises, alors ? #direct | Au jugé, mon petit c\u0153ur. Je juge très bien les gens. La cible aussi.
! Ses lunettes n\u2019ont plus de verres depuis neuf ans.
? Tu devrais en refaire faire.
Et découvrir la tête de mes voisins ? À quatre-vingt-un ans ? Non merci. Je les aime comme je les imagine.
> Et moi, tu m\u2019imagines comment ? #doux + | Avec de bonnes joues. Ne me détrompe pas.
> Tu rates peut-être de belles choses. | Ce qui est beau, on me le raconte. C\u2019est encore mieux.
= Les pommes
? Tu tires vraiment sur des pommes ?
Je tirais. Maintenant, je les prends au vol, je les cuis, et j\u2019appelle ça une compote de concours.
> Il y en a une pour moi ? #gourmand + | Demain. Celle d\u2019aujourd\u2019hui a encore une flèche dedans.
> Pauvres pommes. #doux | Elles adorent ça. Une pomme qui n\u2019a pas volé, c\u2019est triste comme un dimanche.
! Elle fait de la compote avec les pommes du concours.
? Un truc pour toucher la pomme ?
Elle tombe toujours pareil, la mignonne. Elle monte, elle s\u2019arrête, elle réfléchit. Tire quand elle réfléchit.
> Tout en haut, alors. #ruse + | Tout en haut. Là, elle est à tout le monde.
> Je tire quand elle descend. | Ça fait plus de jus. Mais il faut courir après.
? [n2] Qui t\u2019a appris à tirer ?
Mon frère. Il visait mieux que moi. Un jour, il m\u2019a laissée gagner. J\u2019étais furieuse. Je m\u2019entraîne depuis, pour qu\u2019il ait eu raison.
> Il serait fier de toi. #doux + | \u2026 C\u2019est l\u2019oignon. Je sais bien qu\u2019il n\u2019y a pas d\u2019oignon. Tais-toi et mange.
> Tu l\u2019as rattrapé, je crois. + | Depuis trente ans. J\u2019ai continué, au cas où.
`
textes7.cornebut12=`
* [neuf] Reste derrière la ligne ! \u2026 Tu y es déjà. Très bien. C\u2019est rare. Bienvenue.
* [prix:arc] Le prix est à toi. J\u2019ai vérifié deux fois. La deuxième, c\u2019était pour le plaisir.
* [joue:arc !prix:arc] J\u2019ai rangé tes flèches. Je les ai toutes retrouvées. Presque toutes.
* [gagne] Un vainqueur ! Tu veux que je sonne ? Non ? Je sonne quand même.
* [perdu] Ici, quand on rate, personne ne saigne. Reviens quand tu veux.
* [soir] Je range la butte à la lanterne. C\u2019est là qu\u2019on retrouve les flèches qui ont honte.
* On ne court pas devant la cible. C\u2019est la seule règle. Tu serais surpris.
* J\u2019ai regarni le paillon ce matin. Il a bonne mine. Il ne se doute de rien.
* [n2] {nom} ! Je te garde le couloir du milieu. C\u2019est le plus honnête.
~ griotte12 Griotte t\u2019a raconté pour ses lunettes ? À moi, elle dit qu\u2019elles sont neuves.
~ perrine Perrine a retrouvé une flèche dans une miche. Elle l\u2019a vendue comme brochette.
= Les flèches perdues
? Où vont les flèches perdues ?
J\u2019en ai trouvé une dans l\u2019enseigne du boulanger, deux dans mon chapeau, et une dans un chapeau qui n\u2019était pas le mien.
> Et le propriétaire du chapeau ? #curieux + | Il a gardé la flèche. Il dit que ça se porte beaucoup, à la capitale.
> C\u2019est dangereux, ton jeu. #dur | Pour les chapeaux, oui. J\u2019ai demandé aux chapeaux. Ils sont d\u2019accord.
! Il a retrouvé une flèche perdue dans un chapeau, et on l\u2019a gardée pour la mode.
? Tu les comptes vraiment ?
Chaque soir. Il en manque toujours une. Pas toujours la même. J\u2019ai fini par lui mettre un couvert.
> Je t\u2019aiderai à chercher. #doux + | Vraiment ? Prends la haie, je prends le ruisseau. On a l\u2019air bête à deux, c\u2019est plus gai.
> Une flèche, ce n\u2019est rien. | C\u2019est ce qu\u2019on dit. Et puis on dort mal.
= Fendre une flèche
? C\u2019est possible, fendre une flèche ?
Il en faut une déjà plantée en plein c\u0153ur, et une seconde qui lui en veut. Je l\u2019ai vu quatre fois.
> Comment on fait ? #curieux + | Même place, même souffle, même doigt. Tu ne vises plus la cible. Tu vises ta première flèche.
> Quatre fois, c\u2019est de la chance. #dur | Trois fois, c\u2019était Griotte. Va lui dire que c\u2019est de la chance. Je te regarde y aller.
! Pour fendre une flèche, on ne vise plus la cible : on vise la première flèche.
? Et la quatrième fois ?
La quatrième\u2026 Il faisait nuit. On n\u2019a pas bien su qui.
> C\u2019était toi ! #ruse + | Chut ! \u2026 La plus belle de ma vie, et pas un témoin. Même la cible regardait ailleurs.
> Un fantôme, sûrement. | Voilà. Un fantôme. Très adroit. Avec un beau chapeau.
`
textes7.toussaint12=`
* [neuf] Oh. Bonjour. J\u2019allais lancer. Je lance mieux quand on ne me regarde pas. Tu regardes ?
* [prix:quilles] Tu as gagné ! Tu peux refaire le geste ? Plus lentement ? Encore plus ?
* [joue:quilles !prix:quilles] La rigole aussi, elle t\u2019aime bien ? Moi, elle m\u2019attend tous les soirs.
* [gagne] Tu as gagné en vrai ? Avec des gens qui tapent ? Moi, les quilles me suffisent.
* [perdu] Perdre, c\u2019est mon point fort. Je peux te donner des conseils.
* [soir] Il faut que je rentre avant la fermeture des volets. Maman compte les bouteilles.
* Je fais des progrès. Hier, j\u2019ai touché la bonne piste.
* Un tonneau, c\u2019est une quille qui a réussi.
* [n2] {nom} ! Je t\u2019ai gardé la boule qui roule droit. Celle avec la rayure.
~ pivoine12 Pivoine m\u2019a donné une fleur pour me calmer les mains. Je l\u2019ai serrée trop fort.
~ ferreol12 Ferréol dit que l\u2019effet est dans le mensonge. J\u2019ai menti toute la journée. Rien.
= Apprenti
? C\u2019est dur, d\u2019apprendre à faire des tonneaux ?
Le premier fuyait. Le deuxième roulait tout seul. Le troisième, on habite dedans avec le chat.
> Et le quatrième ? #curieux + | Il est commandé par Baudouin Double-Fond ! Il a dit : « Fais-le solide, je dors dessus. »
> Tu n\u2019es peut-être pas fait pour ça. #dur | C\u2019est ce que dit le chat. Mais il reste dans le troisième.
! Son troisième tonneau sert de maison à son chat.
? Baudouin a eu son tonneau ?
Il l\u2019a cogné, il l\u2019a porté, il s\u2019est assis dessus. Il a dit : « Il tient. » J\u2019ai pleuré dans la sciure.
> Bravo, Toussaint ! + | Tu l\u2019as dit fort ! Tout le monde a entendu ! \u2026 Tu peux le redire ?
> Il tient depuis combien de temps ? #ruse | Depuis mardi. On est mercredi. C\u2019est un record.
= Lancer droit
? Tu lances comment, toi ?
Je recule la boule, je ferme les yeux et je pense à ma mère. Ondine dit que c\u2019est le deuxième qui ne va pas.
> Ouvre les yeux, alors. #doux + | \u2026 Oh ! Il y a une ligne, sur le bois ! Elle a toujours été là ?
> Pense à autre chose. | À quoi ? Quand je pense à rien, je pense à la rigole.
! Il lançait la boule les yeux fermés.
? [joue:quilles] Tu as un secret, maintenant ?
@doux J\u2019ouvre les yeux, et je vise entre le roi et sa voisine. Pas le roi : à côté. Il tombe avec les autres.
Vise à côté du roi. Si tu le touches de face, il tombe tout seul, et il a l\u2019air de t\u2019en vouloir.
> Entre deux quilles, donc. #ruse + | Voilà ! C\u2019est Pivoine qui me l\u2019a dit. Enfin, elle parlait de carottes.
> Moi, je veux le roi. | Tout le monde veut le roi. C\u2019est pour ça qu\u2019il est de mauvaise humeur.
`
textes7.pivoine12=`
* [neuf] Tu sens le fer et la course. Ça se soigne. Assieds-toi.
* [prix:quilles] Bravo ! J\u2019ai mis une fleur à ta place. Elle a gagné aussi.
* [joue:quilles !prix:quilles] Tu as bien semé, ce tantôt. Ça poussera.
* [gagne] Tu as gagné ? Mets de l\u2019arnica quand même. La victoire fait des bleus aussi.
* [perdu] Prends cette feuille. Ne la mange pas. Tiens-la, c\u2019est tout.
* [soir] Le soir, le basilic boude. Il ne faut rien lui promettre.
* [compagnon] {compagnon} a mangé de l\u2019herbe à chats ? Non ? C\u2019est donc son caractère.
* Je suis venue pour une partie. C\u2019était jeudi. Lequel, je ne sais plus.
* Une quille qui tombe, c\u2019est une fleur qui salue.
* [n2] {nom} ! J\u2019ai rêvé de toi. Tu étais une courgette. Une belle courgette.
~ sibylle Sibylle m\u2019achète mes simples. Elle me paie en silences. J\u2019en ai un plein tiroir.
~ toussaint12.doux Toussaint ouvre les yeux, depuis que tu lui as parlé. Il a découvert les murs.
= Le jeudi
? Pourquoi est-ce toujours jeudi ?
Parce que mercredi, on attend, et vendredi, on regrette. Le jeudi, on joue. J\u2019ai choisi d\u2019y rester.
> On peut choisir ça ? #curieux + | Bien sûr. Tu vois quelqu\u2019un qui m\u2019en empêche ? Un calendrier ? Ici ?
> Aujourd\u2019hui, on n\u2019est pas jeudi. #dur | Tu as l\u2019air fatigué. C\u2019est le mercredi qui fait ça.
! Pour elle, c\u2019est toujours jeudi : elle a choisi d\u2019y rester.
? Je peux venir habiter jeudi, moi aussi ?
Il reste de la place près de la fenêtre. Il faut apporter une chaise et une bonne raison.
> Ma raison : me reposer. #doux + | C\u2019est la meilleure. On t\u2019attendait depuis jeudi.
> Ma raison : te battre aux quilles. #direct + | Ha ! Alors apporte deux chaises. Une pour ta défaite.
= Son jardin
? Tu fais pousser quoi ?
Du thym contre la toux, de la menthe contre les bavards, et de la rue contre la rue.
> De la menthe contre les bavards ? #curieux + | On mâche, donc on se tait. J\u2019en donne à Ferréol par bouquets entiers.
> Tu as quelque chose pour bien viser ? #ruse | De la camomille. La main tremble moins quand le c\u0153ur a sommeil.
! Elle offre de la menthe aux bavards : pendant qu\u2019ils mâchent, ils se taisent.
? Un conseil pour la piste ?
Vise entre deux fleurs, jamais sur une fleur. La boule s\u2019ouvre un chemin, et toute la plate-bande se couche.
> À côté du roi, alors. + | Juste à côté. Les rois détestent qu\u2019on les évite. Ils tombent de vexation.
> Et la force ? #direct | Comme on arrose. Trop, et tout part dans la rigole.
`
textes7.ferreol12=`
* [neuf] Ho, du bord ! Tu tangues. C\u2019est l\u2019armure, ou c\u2019est la terre ?
* [prix:quilles] Tu m\u2019as coulé ! Par le travers ! Ondine, une chope pour le pirate !
* [joue:quilles !prix:quilles] Tu tiens la boule comme un gouvernail. C\u2019est bien. Maintenant, lâche.
* [gagne] Victoire ? Hisse quelque chose ! N\u2019importe quoi ! Hisse un torchon !
* [perdu] J\u2019ai coulé quatre fois. Regarde : sec comme une planche.
* [nuit] La nuit, je compte les étoiles. J\u2019en perds toujours deux dans la chope.
* [soir] Le soir, la piste penche. Non, c\u2019est moi.
* À terre, tout est trop droit. Heureusement, il y a la bière.
* On m\u2019a dit : « Pose-toi, Ferréol. » Je me suis posé là. Il y avait un banc.
* [n2] {nom} ! Monte à bord ! Assieds-toi, je veux dire. L\u2019habitude.
~ goulven Goulven dit que ma tempête était une averse. Il n\u2019y était pas. Moi non plus, au milieu.
~ pivoine12.ruse Pivoine m\u2019a donné de la menthe. J\u2019ai mâché, je me suis tu. J\u2019ai trouvé ça long.
= La tempête
? C\u2019est vrai, les quilles en pleine tempête ?
Des vagues comme des granges ! On avait planté les quilles sur le pont. Elles tombaient avant qu\u2019on lance.
> Qui a gagné ? #curieux + | La mer. Neuf d\u2019un coup, à chaque tour. Elle ne fait même pas semblant.
> C\u2019était quoi, comme bateau ? #ruse | Un grand. Un moyen. \u2026 Une barque. Mais une barque avec un pont.
! Il a joué aux quilles en pleine tempête, et c\u2019est la mer qui a gagné.
? Et la boule que tu as perdue ?
Par-dessus bord. Trois ans plus tard, un pêcheur la remonte. Dans un filet. Avec une moule dessus. C\u2019est cette boule-là.
> Tu l\u2019as gardée ! #doux + | Tu l\u2019as eue dans la main, tout à l\u2019heure. Elle roule un peu vers le large.
> Je ne te crois pas. #dur | Sens-la. \u2026 Elle sent la mer ou elle sent la taverne ? Tu vois. On ne peut pas savoir.
? [n2] La mer te manque ?
Quand il y a du vent, je tiens la porte. Des deux mains. Ondine me laisse faire.
> On ira au port ensemble. #doux + | \u2026 Pas trop près. Je serais capable de monter. Non. Tout près, tiens. Tout près.
> Elle ne t\u2019a pas oublié. + | Elle oublie tout. C\u2019est pour ça qu\u2019on lui pardonne.
= L\u2019effet
? C\u2019est quoi, l\u2019effet ?
Tu lances la boule vers la gauche, et elle change d\u2019avis. Comme ma s\u0153ur.
> Tu m\u2019apprends ? #curieux + | Quand ton doigt remonte, courbe un peu la fin. La boule fait la même chose, plus tard.
> C\u2019est de la triche. #dur | C\u2019est de la politesse : elle contourne au lieu de bousculer.
! Pour donner de l\u2019effet, on courbe la fin du geste, et la boule tourne plus tard.
? [joue:quilles] Et sur la piste qui penche ?
Ah, la piste des grands ! Elle tire à droite, comme mon genou. Pars un peu à gauche et laisse-la revenir.
> Elle triche aussi, alors. | Elle penche. C\u2019est honnête, de pencher. On voit bien où l\u2019on va.
> Un cap, et de la patience. #patient + | Ça, c\u2019est parlé comme quelqu\u2019un qui a eu le mal de mer.
`
textes7.ondine12=`
* [neuf] De ce côté du mur, on boit après la partie. Avant, ça fait des trous dans le plancher.
* [prix:quilles] Le tableau est à refaire. J\u2019ai mis ton nom en gros. J\u2019avais de la craie à finir.
* [joue:quilles !prix:quilles] Tu progresses. Mes carreaux te remercient.
* [gagne] Un vainqueur, ça trinque. Assis. Loin de la piste.
* [perdu] La maison offre le banc. La chope, on en reparle.
* [soir] C\u2019est l\u2019heure où ils jouent moins bien et parlent plus fort.
* Je vous entends d\u2019ici comme de là-bas. Surtout Ferréol.
* Neuf quilles, un roi, zéro carreau cassé depuis lundi. Je touche du bois.
* [n2] {nom}. Ta place est essuyée. Ne le dis pas aux autres.
~ groslouis Gros-Louis dit qu\u2019il pourrait jouer d\u2019une seule main. Il lui en faut deux pour la chope.
~ toussaint12 Toussaint m\u2019a demandé une boule plus légère. Je lui ai donné un pain. Il a fait sept.
= Le roi des quilles
? Qui a peint le roi ?
Moi. Un soir de colère. Regarde bien son nez.
> On dirait quelqu\u2019un\u2026 #curieux + | Mon ancien patron. Il me devait trois mois. Il tombe douze fois par soir, depuis.
> Il est très réussi. #doux | Merci. J\u2019ai mis du c\u0153ur dans le nez.
! Elle a peint le roi des quilles à la figure de son ancien patron.
? Il est revenu, ton patron ?
@curieux Il est venu jouer. Il a dit : « Tiens, ce roi a une bonne tête. » J\u2019ai servi. J\u2019ai souri. J\u2019ai presque été payée.
Une fois. Il a joué, il a perdu, il a payé. Je n\u2019en demandais pas tant.
> Tu lui as dit ? #direct + | Quand il est parti. À voix basse. Le roi était d\u2019accord.
> La vengeance roule lentement. #ruse + | Et elle fait un joli bruit au bout.
= Deux salles, une Ondine
? Tu fais comment, pour être partout ?
Il y a une trappe derrière le comptoir. Je passe, je sers, je repasse. Les ivrognes croient que nous sommes deux.
> Et tu les laisses croire ? #ruse + | L\u2019autre est plus sévère. Quand je veux qu\u2019ils paient, je dis : « Attention, je vais chercher ma s\u0153ur. »
> C\u2019est épuisant ! #doux + | Le soir, je m\u2019assieds au milieu de la trappe. Un pied dans chaque salle. C\u2019est ma maison de campagne.
! Elle passe par une trappe entre la taverne et les quilles : on croit qu\u2019elles sont deux.
? Et ta s\u0153ur, elle va bien ?
Laquelle ? \u2026 Ah ! Elle est furieuse. Il manque onze pièces dans la caisse de gauche.
> Pas moi, promis ! | Je sais. Toi, tu poses toujours ta pièce côté face.
> Dis-lui de se reposer. #doux + | Je lui dirai. Elle dit merci. On s\u2019entend bien, au fond.
`
//@@ exploits.js
'use strict'
const exploits12={domaines:[],faits:{},etat:null}
{
 const X=exploits12,nb=x=>Number.isFinite(+x)?max(0,floor(+x)):0,somme=L=>L.reduce((s,n)=>s+n,0),taille=o=>o?Object.keys(o).length:0,ai=k=>purse.owned[k]?.length||0
 const neuf=()=>({acquis:[],sceaux:[],titre:'',c:{},armes:{},beau:null,suite:'',statue:null})
 const lire=v=>{const o=neuf();if(!v||typeof v!=='object'||Array.isArray(v))return o;const L=q=>[...new Set((Array.isArray(q)?q:[]).filter(k=>typeof k==='string'&&k.length<24))].slice(0,400);o.acquis=L(v.acquis);o.sceaux=L(v.sceaux);if(typeof v.titre==='string'&&v.titre.length<24)o.titre=v.titre
  const table=(q,m)=>Object.fromEntries(Object.entries(q&&typeof q==='object'&&!Array.isArray(q)?q:{}).filter(([k,n])=>/^[a-z0-9]{1,14}$/i.test(k)&&Number.isFinite(+n)).slice(0,60).map(([k,n])=>[k,clamp(floor(+n),0,m)]))
  o.c=table(v.c,1e7);o.armes=table(v.armes,1e6);if(v.beau&&typeof v.beau==='object'&&+v.beau.points>0)o.beau={points:clamp(floor(+v.beau.points),1,200),arme:weaponStats[v.beau.arme]?v.beau.arme:'sword',sur:typeof v.beau.sur==='string'?v.beau.sur.slice(0,40):'',genre:typeof v.beau.genre==='string'?v.beau.genre.slice(0,12):''}
  if(typeof v.suite==='string')o.suite=v.suite.replace(/[^01=]/g,'').slice(-40)
  if(v.statue&&typeof v.statue==='object')o.statue=v.statue;return o}
 X.etat=lire(keep.get('exploits',null))
 X.garder=()=>keep.set('exploits',X.etat)
 const C=k=>X.etat.c[k]||0,plus=(k,n=1)=>{X.etat.c[k]=min(1e7,(X.etat.c[k]||0)+n)}
 const poissons=()=>somme(Object.values(album).map(o=>nb(o?.n))),pris=k=>nb(album[k]?.n),amis=()=>Object.values(souvenirs7.g).filter(m=>m.n>0).length,liens=k=>Object.keys(souvenirs7.g).filter(id=>amitie7(id)>=k).length
 const poses=()=>nid.pose.length+somme(Object.values(nid.salles||{}).map(L=>Array.isArray(L)?L.length:0)),maisons=()=>typeof biens==='object'?biens.miens():[],betes=()=>max(0,ai('compagnon')-1),dragons=()=>purse.owned.compagnon.filter(k=>typeof estDragon10==='function'&&estDragon10(k)).length,chevaux=()=>max(0,ai('monture')-1)
 const coupes=()=>[...new Set(Object.values(wares.armure.items).map(w=>w.coupe).filter(Boolean))].filter(k=>purse.owned.heaume.includes(k)&&purse.owned.armure.some(q=>wares.armure.items[q]?.coupe===k)).length,vagues=()=>max(0,...Object.values(annales.lice))
 const chapitre=()=>{if(typeof recit!=='object')return 0;const s=recit.etiquette();return s==='Commencer'?0:nb((/\d+/.exec(s)||[9])[0])}
 const poche12=()=>nb(purse.reel??purse.coins)
 const page=(id,nom,mot,buts,L)=>{const B=buts.split('|');const D={id,nom,mot,faits:[]};X.domaines.push(D);L.forEach(([k,n,dit,vaut,seuil,titre],i)=>D.faits.push(X.faits[k]={id:k,page:id,nom:n,dit,but:B[i],vaut,seuil,titre:titre||''}))}
 page('lice','La lice','Ce que le sable a vu','Gagner un duel|Gagner dix duels|Gagner vingt-cinq duels|Gagner cinquante duels|Gagner cent duels|Livrer cinquante duels|Gagner trois duels de suite|Gagner sept duels de suite|Gagner douze duels de suite|Gagner en moins de trente secondes|Gagner avec huit points de vie ou moins|Gagner sans perdre un seul point|Gagner trois fois au soleil couchant|Atteindre soixante de renom dans les gradins',[
  ['premiere','La première','Ton rival était par terre. Toi, non. Tout est parti de là.',()=>purse.wins,1,'Graine de légende'],
  ['dixsable','Dix sur le sable','Le sable commence à reconnaître ton pas.',()=>purse.wins,10],
  ['habitude','L\u2019habitude','Tu salues, tu gagnes, tu rentres dîner.',()=>purse.wins,25],
  ['charrettes','On change le sable','Cinquante victoires. Il a fallu trois charrettes.',()=>purse.wins,50,'Gloire des gradins'],
  ['centaine','La centaine','Cent victoires. Le crieur n\u2019a plus de voix.',()=>purse.wins,100,'Cent fois debout'],
  ['volontaire','Toujours volontaire','Cinquante duels. Tu connais le prénom du râteau.',()=>purse.duels,50],
  ['trois','Jamais deux sans trois','Trois de suite. La quatrième tremblait déjà.',()=>palmares.mieux,3],
  ['semaine','La semaine parfaite','Sept de suite. Un jour de repos aurait gâché le compte.',()=>palmares.mieux,7,'Jamais à terre'],
  ['partage','Sans partage','Douze de suite. Tes rivaux tirent à la courte paille.',()=>palmares.mieux,12,'Cauchemar des rivaux'],
  ['soupe','Avant que la soupe refroidisse','Un duel gagné en moins d\u2019une demi-minute.',()=>C('eclair'),1,'Plus vite que la soupe'],
  ['cheveu','À un cheveu','Gagné avec presque plus de vie. Presque, c\u2019est encore de la vie.',()=>C('cheveu'),1,'Toujours debout'],
  ['blanc','Pas une égratignure','Tu aurais pu venir en habit blanc.',()=>C('intact'),1],
  ['couchant','La lame du soir','Trois victoires au soleil couchant. Même les ombres ont applaudi.',()=>C('soir'),3,'la Lame du soir'],
  ['coqueluche','La coqueluche des gradins','Les gradins crient ton nom. Quelqu\u2019un le crie faux.',()=>auxGradins.renom,60,'Coqueluche des gradins']])
 page('armes','Les armes','Ce que tes mains savent faire','Livrer un duel, ou suivre la leçon|Toucher un rival avec un tonneau|Toucher vingt-cinq fois avec un tonneau|Parer dix coups|Parer cent coups|Gagner cinq duels à la hache|Gagner cinq duels au marteau|Gagner cinq duels à la lance|Donner le dernier coup sans arme|Posséder les quatre armes|Retirer vingt-cinq points d\u2019un seul coup|Faire tomber trois rivaux de haut|Casser dix étals dans la Cour du marché',[
  ['bonbout','Le bon bout','Tu tiens l\u2019épée par le bon côté. C\u2019est déjà beaucoup.',()=>+(learned===true||purse.duels>0),1],
  ['livraison','Livraison à domicile','Un tonneau, un rival, une rencontre.',()=>C('tonneau'),1],
  ['fleau','Le fléau des tonneaux','Vingt-cinq tonneaux arrivés à bon port. Le tonnelier t\u2019envoie ses v\u0153ux, et la facture.',()=>C('tonneau'),25,'Fléau des tonneaux'],
  ['nonmerci','Non merci','Dix coups refusés avec politesse.',()=>C('parade'),10],
  ['porteclose','La porte close','Cent parades. On frappe, personne n\u2019ouvre.',()=>C('parade'),100,'la Porte close'],
  ['hache','La hache a dit oui','Cinq duels gagnés à la hache. Elle ne sait pas dire non.',()=>C('axe'),5,'la Hache bavarde'],
  ['marteau','Un marteau, des clous','Cinq duels au marteau. Tout s\u2019est mis à ressembler à un clou.',()=>C('hammer'),5,'Grand Marteau'],
  ['lance','À distance polie','Cinq duels à la lance. On se parle de loin, c\u2019est plus courtois.',()=>C('spear'),5,'la Pointe polie'],
  ['mainsnues','À mains nues','Un duel fini sans arme. L\u2019épée était de trop.',()=>C('hands'),1,'Mains nues'],
  ['ratelier','Le râtelier complet','Épée, lance, hache, marteau. Le mur n\u2019a plus un clou de libre.',()=>ai('arme'),4],
  ['beaucoup','Le beau coup','Un seul coup, vingt-cinq points. On l\u2019a entendu depuis le port.',()=>X.etat.beau?.points||0,25,'Coup de tonnerre'],
  ['marche','Attention à la marche','Trois rivaux ont pris l\u2019escalier sans les marches.',()=>C('chute'),3],
  ['etals','Casse du marché','Dix étals en miettes. Les melons n\u2019ont rien vu venir.',()=>C('etal'),10,'Terreur des étals']])
 page('tournois','Tournois et Légendes','Les grands noms, et le tien','Participer au Grand Tournoi|Gagner le Grand Tournoi|Gagner trois fois le Grand Tournoi|Gagner le tournoi des Huit Heaumes|Battre les sept champions|Battre la première Légende|Battre quatre Légendes|Battre les huit Légendes|Tenir trois vagues dans la lice|Tenir huit vagues dans la lice|Réussir un défi du jour|Réussir dix défis du jour|Gagner à un contre deux|Gagner trois mêlées',[
  ['tableau','Ton nom au tableau','Le Grand Tournoi. L\u2019encre n\u2019était pas sèche que tu saluais déjà.',()=>nb(gala.book.editions),1],
  ['couronne','La couronne','Huit au départ. Un nom à la fin : le tien.',()=>nb(gala.book.titres),1,'Couronne du Grand Tournoi'],
  ['triple','Encore toi','Trois couronnes. Le forgeron prend tes mesures d\u2019avance.',()=>nb(gala.book.titres),3,'Triple Couronne'],
  ['heaumes','Les Huit Heaumes','Le Dragon du tournoi dort chez toi. Il ronfle.',()=>nb(laurels.titres),1,'Dragon des Huit Heaumes'],
  ['champions','Tout le tableau','Les sept champions, l\u2019un après l\u2019autre. Ils ont formé un club.',()=>laurels.vaincus.length,taille(champions),'Casse-tête des champions'],
  ['murmure','Un nom qu\u2019on murmure','La première Légende est tombée. On a murmuré un peu plus fort.',()=>annales.legendes,1],
  ['quatre','À mi-chemin des étoiles','Quatre Légendes. Les quatre autres vérifient leurs lacets.',()=>annales.legendes,4,'l\u2019Ombre des Légendes'],
  ['toutes','Les huit Légendes','Toutes. Il faudra en écrire d\u2019autres.',()=>annales.legendes,8,'Fléau des Légendes'],
  ['vagues','Trois vagues','Ils arrivaient par paquets. Tu as gardé l\u2019emballage.',vagues,3],
  ['tenir','Tenir la lice','Huit vagues. On t\u2019a proposé un tabouret.',vagues,8,'Rempart de la lice'],
  ['defi','Le défi du jour','Réussi. Demain, un autre.',()=>annales.defis,1],
  ['matins','Dix matins','Dix défis du jour. Le soleil te demande la permission.',()=>annales.defis,10,'Lève-tôt de la lice'],
  ['deux','Ils étaient deux','C\u2019était leur problème. Toi, tu avais tes deux mains.',()=>nb(annales.gagnes.deux),1,'Face à deux'],
  ['melee','La mêlée','Tout le monde tapait sur tout le monde. Tu tapais mieux.',()=>nb(annales.gagnes.melee),3]])
 page('ville','La ville et ses gens','Ceux qui t\u2019attendent dehors','Parler à cinq habitants|Parler à quinze habitants|Gagner l\u2019amitié de quelqu\u2019un|Nouer cinq grandes amitiés|Rendre un service|Rendre tous les services|Trouver une plume d\u2019or|Trouver les douze plumes d\u2019or|Goûter huit gourmandises|Goûter à tout|Marquer sept points à la quintaine|Avoir cinq cents pièces en bourse|Remplir cinq contrats',[
  ['bonjour','Cinq bonjours','Cinq personnes connaissent ton prénom. Une le prononce bien.',amis,5],
  ['bavardages','Bavardages','Quinze habitants. Tu sais qui ronfle, et depuis quand.',amis,15,'Oreille de la ville'],
  ['amitie','Une chaise pour toi','Une vraie amitié : quelqu\u2019un te garde toujours une place.',()=>liens(3),1],
  ['table','La table est mise','Cinq grandes amitiés. Il te faudrait cinq dîners.',()=>liens(4),5,'C\u0153ur de la ville'],
  ['service','Rendre service','Le premier. On ne t\u2019a rien demandé d\u2019autre. Enfin, si.',()=>duty.done.length,1],
  ['tout','À tout faire','Tous les services rendus. Il ne reste plus rien à porter.',()=>duty.done.length,taille(errands),'Bras droit de tout le monde'],
  ['plume','La première plume','De l\u2019or, coincé dans une gouttière. Les goélands nient tout.',()=>treasure.length,1],
  ['douze','Les douze plumes','La ville n\u2019a plus un recoin secret. Elle boude un peu.',()=>treasure.length,feathers.length,'\u0152il de faucon'],
  ['gourmet','Fine gueule','Huit gourmandises goûtées. Pour la science.',()=>tasted.size,8],
  ['festin','Tout goûté','Tout. Même la tisane.',()=>tasted.size,taille(foods),'Gloire du goûter'],
  ['quintaine','Le mannequin a mal','Sept points à la quintaine. Il demande une pause.',()=>jousted,7,'Pointe de la quintaine'],
  ['bourse','Une jolie bourse','Cinq cents pièces. Elle fait du bruit quand tu cours.',()=>max(poche12(),C('or')),500],
  ['promesses','Promesses tenues','Cinq contrats honorés. Le tableau se vide, ta bourse non.',()=>C('contrat'),5]])
 page('peche','La pêche','Ce que la mer t\u2019a prêté','Sortir une prise de l\u2019eau|Pêcher dix sardines|Remonter une vieille botte|Pêcher un homard|Pêcher un poulpe|Pêcher cinq espèces|Pêcher une raie, la nuit|Pêcher un poisson-lune, la nuit|Pêcher un espadon|Pêcher une prise de deux mètres|Pêcher cinquante prises|Pêcher toutes les espèces',[
  ['camord','Ça mord','La première prise. Elle était grande comme ça.',poissons,1],
  ['sardines','Dompte-sardines','Dix sardines. Elles te saluent, maintenant.',()=>pris('sardine'),10,'Dompte-sardines'],
  ['pointure','Pointure quarante-trois','Une vieille botte. L\u2019autre court toujours.',()=>pris('botte'),1,'Pied marin'],
  ['homard','Pouce contre pince','Un homard du phare. Il a gagné la première manche.',()=>pris('homard'),1],
  ['poulpe','Huit bras contre deux','Le poulpe farceur. Il a failli t\u2019emmener.',()=>pris('poulpe'),1],
  ['cinq','L\u2019album se remplit','Cinq espèces. Il prend l\u2019odeur du port.',()=>taille(album),5],
  ['etoiles','Des étoiles dans le seau','Une raie aux étoiles, pêchée en pleine nuit.',()=>pris('raie'),1,'Veille-étoiles'],
  ['lune','Décrocher la lune','Le poisson-lune. Il a fait la tête, mais elle est comme ça.',()=>pris('lune'),1],
  ['espadon','L\u2019espadon chevalier','Il avait une épée. Toi aussi. C\u2019est toi qui racontes.',()=>pris('espadon'),1,'Rival de l\u2019espadon'],
  ['metres','Plus long que toi','Une prise de deux mètres. Pour une fois, tu n\u2019exagères pas.',()=>max(0,...Object.values(album).map(o=>nb(o?.best))),200],
  ['mouettes','Cinquante prises','Les mouettes te suivent. Par politesse, disent-elles.',poissons,50,'Idole des mouettes'],
  ['album','L\u2019album complet','Toutes les espèces, botte comprise.',()=>taille(album),taille(fishes),'Mémoire du port']])
 page('maison','La maison et les murs','Ce qui a une serrure à ton nom','Poser dix meubles|Poser quarante meubles|Acheter trois tentures ou peintures|Ouvrir une nouvelle pièce|Ouvrir l\u2019armurerie|Ouvrir toutes les pièces|Acheter une deuxième maison|Acheter le moulin de la Butte|Acheter la tour du Guet|Acheter trois maisons|Acheter toutes les maisons',[
  ['chezsoi','Chez toi','Dix meubles posés. Il reste de la place pour marcher. Un peu.',poses,10],
  ['porteurs','Le déménagement','Quarante meubles. Les porteurs ont noté ton adresse, pour l\u2019éviter.',poses,40,'Cauchemar des porteurs'],
  ['couleurs','Couleurs maison','Trois tentures, trois humeurs. Les murs te remercient.',()=>somme(Object.values(etages.acquis||{}).map(L=>L.length)),3],
  ['murs','Une pièce de plus','Tu as poussé les murs. Ils ont cédé.',()=>etages.ouvert.length,1],
  ['armurerie','Le mur aux heaumes','L\u2019armurerie est ouverte. Tes rivaux y ont leur plaque.',()=>+etages.ouvert.includes('armes'),1],
  ['tourelle','De la cave à la tourelle','Toutes les pièces sont ouvertes. On s\u2019y perd, c\u2019est bon signe.',()=>etages.ouvert.length,taille(devis9),'Clef de toutes les portes'],
  ['deuxieme','La deuxième clef','Une maison de plus. Laquelle a la meilleure cheminée ?',()=>maisons().length,1],
  ['moulin','Le moulin est à toi','Il moud surtout du vent, et il en est fier.',()=>+maisons().includes('moulin'),1,'C\u0153ur de moulin'],
  ['guet','La tour du Guet','Tu vois tout. Surtout les pigeons.',()=>+maisons().includes('tour'),1,'Vigie des pigeons'],
  ['toits','Trois toits','Quand il pleut, chez toi, il pleut trois fois.',()=>maisons().length,3],
  ['moitie','La moitié de la ville','Toutes les maisons à vendre. Le registre n\u2019a plus une ligne vide.',()=>maisons().length,typeof biens==='object'?max(1,taille(biens.liste)):6,'Six toits et demi']])
 page('betes','Compagnons et montures','Ceux qui mangent dans ta main','Adopter un compagnon|Adopter quatre compagnons|Adopter tous les compagnons|Adopter un petit dragon|Adopter huit dragons|Offrir une robe à un compagnon|Acheter un cheval|Avoir quatre montures|Acheter le destrier|Gagner la licorne|Parcourir dix lieues en selle',[
  ['adeux','À deux, c\u2019est mieux','Un compagnon à tes côtés. Il a choisi, pas toi.',betes,1],
  ['troupe','La petite troupe','Quatre compagnons, quatre gamelles, une seule couverture.',betes,4,'Chef de meute'],
  ['menagerie','Toute la ménagerie','Tous. Même celui qui mord.',betes,taille(wares.compagnon.items)-1,'C\u0153ur de ménagerie'],
  ['dragon','Un dragon à la maison','Le dragon est petit. La facture des rideaux, moins.',dragons,1,'Souffle de dragon'],
  ['nid','Le nid au complet','Huit dragonneaux. La cheminée a pris sa retraite.',dragons,8,'Nid de dragons'],
  ['robe','Une robe neuve','Ton compagnon a changé de robe. Il passe ses journées devant la fontaine.',()=>max(0,...Object.values(purse.betes||{}).map(o=>(o?.r?.length||1)-1)),1],
  ['selle','En selle','Un cheval à toi. Il te trouve un peu lourd, mais il t\u2019aime.',chevaux,1],
  ['ecurie','L\u2019écurie','Quatre montures. L\u2019avoine connaît ton nom.',chevaux,4,'Crinière au vent'],
  ['destrier','À tes couleurs','Un destrier assorti, jusqu\u2019au bout de la queue.',()=>+purse.owned.monture.includes('destrier'),1],
  ['licorne','La licorne','On disait qu\u2019elles n\u2019existaient pas. On le disait devant elle.',()=>+purse.owned.monture.includes('licorne'),1,'Crin d\u2019étoile'],
  ['lieues','Dix lieues','Dix lieues en selle. Tu marches un peu en canard.',()=>floor(C('galop')/400),10,'Jambes arquées']])
 page('chevalier','Le chevalier','Ce que dit ton miroir','Avoir deux armures|Avoir huit armures|Avoir toutes les armures|Avoir six heaumes|Avoir tous les heaumes|Réunir une panoplie|Réunir quatre panoplies|Avoir six capes|Avoir cinq cimiers|Avoir cinq lames|Avoir neuf écus|Gagner trois broderies|Gagner toutes les broderies|Avoir trois entrées en lice',[
  ['acier','Un autre acier','Ta deuxième armure. La première fait semblant de ne pas être jalouse.',()=>ai('armure'),2],
  ['garderobe','La garde-robe','Huit armures. Choisir prend plus de temps que le duel.',()=>ai('armure'),8,'Belle Armure'],
  ['armee','Toutes les armures','Toutes. Tu pourrais lever une armée de toi.',()=>ai('armure'),taille(wares.armure.items),'Armée à une place'],
  ['tetes','Têtes de rechange','Six heaumes. Une seule tête, pour l\u2019instant.',()=>ai('heaume'),6],
  ['visages','Toutes les têtes','Tous les heaumes. Les chapeaux, c\u2019est pour les autres.',()=>ai('heaume'),taille(wares.heaume.items),'Mille Visages'],
  ['encap','De pied en cap','Une panoplie complète. Même les lacets vont ensemble.',coupes,1],
  ['voyage','Quatre panoplies','Le Nord, l\u2019arène, la croisade, le levant. Tu voyages sans bouger.',coupes,4,'Tour du monde en acier'],
  ['cape','La cape au vent','Six capes. Il suffit d\u2019un courant d\u2019air.',()=>ai('cape'),6,'Cape au vent'],
  ['cimiers','Plus haut que la porte','Cinq cimiers. Les linteaux deviennent un sujet.',()=>ai('cimier'),5],
  ['lames','Une lame par humeur','Cinq lames. La noire, c\u2019est pour le lundi.',()=>ai('lame'),5],
  ['ecus','Neuf écus','Tu pourrais recevoir huit personnes à dîner, soupe comprise.',()=>ai('ecu'),9],
  ['aiguille','L\u2019aiguille et le fil','Trois broderies gagnées. Ta cape raconte mieux que toi.',()=>book.won.length,3],
  ['blason','Toutes les broderies','Toutes. La brodeuse a des crampes.',()=>book.won.length,taille(blasons),'Blason vivant'],
  ['entree','L\u2019entrée en scène','Trois façons d\u2019entrer. Une seule de sortir : en gagnant.',()=>purse.entrees?.length||0,3,'Entrée remarquée']])
 page('histoire','L\u2019histoire','Ce qu\u2019on racontera plus tard','Finir le chapitre 1 de l\u2019Histoire|Finir le chapitre 2 de l\u2019Histoire|Finir le chapitre 3 de l\u2019Histoire|Finir le chapitre 4 de l\u2019Histoire|Finir l\u2019Histoire|Croiser dix rivaux|Perdre dix duels|Échanger un code de chevalier|Dix hauts faits|Trente hauts faits|Soixante hauts faits',[
  ['vides','Les mains vides','Premier chapitre : une arme rouillée, et un nom dans le registre.',chapitre,2],
  ['ecole','L\u2019école de Dame Brune','Des jambières, une cape, des bleus. Dans cet ordre.',chapitre,3],
  ['quai','Le quai des coups bas','Un casque avec une bosse, et un chien. Surtout un chien.',chapitre,4],
  ['clef','Une porte à soi','Une clef. Elle grince, et c\u2019est la tienne.',chapitre,5],
  ['fin','Fin de l\u2019histoire','Une coupe, un secret, une école. Et le lendemain, on recommence.',chapitre,9,'Tête d\u2019école'],
  ['rivaux','Visages connus','Dix rivaux croisés. Tu les reconnais à leurs bosses.',()=>max(panoplies.vus.length,taille(palmares.eux)),10],
  ['bosses','Qui tombe apprend','Dix défaites. Chacune t\u2019a appris quelque chose. Surtout la sixième.',()=>max(0,purse.duels-purse.wins),10,'Tête dure'],
  ['enface','Quelqu\u2019un en face','Un code échangé, un vrai duel à deux. Le thé était tiède après.',()=>typeof friends==='object'?friends.length:0,1],
  ['pierre','Sur un socle','Dix hauts faits : la ville t\u2019a mis en pierre. Ne tombe pas.',()=>X.base(),10,'C\u0153ur de pierre'],
  ['bronze','Le bronze','Le fondeur a gardé un peu de ton nez, en souvenir.',()=>X.base(),30,'C\u0153ur de bronze'],
  ['dore','Tout en or','On te voit depuis le large. Les pêcheurs se guident sur ton cimier.',()=>X.base(),60,'Phare de la place']])
 X.ajouter=(pg,f)=>{const D=X.domaines.find(d=>d.id===pg);if(!D||X.faits[f.id])return false;D.faits.push(X.faits[f.id]={titre:'',...f,page:pg});return true}
 const soi=new Set(['pierre','bronze','dore'])
 const vaut=f=>{try{return nb(f.vaut())}catch{return 0}},aQui=new Set()
 const chez=()=>typeof visite==='object'&&visite.active
 X.vaut=f=>min(vaut(f),f.seuil);X.brut=vaut;X.acquis=f=>X.etat.acquis.includes(f.id)||!chez()&&vaut(f)>=f.seuil
 X.base=()=>{let n=0;for(const k in X.faits)if(!soi.has(k)&&X.acquis(X.faits[k]))n++;return n}
 let vu12=-1,quand=-9;X.nombre=()=>{if(vu12>=0&&t-quand<1.5&&t>=quand)return vu12;quand=t;return vu12=Object.values(X.faits).filter(X.acquis).length};X.total=()=>taille(X.faits)
 X.neufs=()=>Object.values(X.faits).filter(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id))
 X.sceller=id=>{if(!X.faits[id]||X.etat.sceaux.includes(id))return false;X.etat.sceaux.push(id);X.garder();return true}
 X.verifier=(dire=true)=>{if(chez())return [];const N=[];for(const k in X.faits){const f=X.faits[k];if(!X.etat.acquis.includes(k)&&vaut(f)>=f.seuil){X.etat.acquis.push(k);N.push(f)}}if(!N.length)return N;vu12=-1;X.garder();signal('exploit',{neufs:N});if(dire)X.annoncer?.(N);return N}
 X.titres=()=>Object.values(X.faits).filter(f=>f.titre&&X.acquis(f));X.tousTitres=()=>Object.values(X.faits).filter(f=>f.titre)
 X.titre=()=>{const f=X.faits[X.etat.titre];return f&&f.titre&&X.acquis(f)?f.titre:''}
 X.porter=id=>{const f=X.faits[id];if(id&&!(f?.titre&&X.acquis(f)))return false;X.etat.titre=id||'';X.garder();signal('exploit',{titre:X.titre()});return true}
 X.beau=s=>s?s[0].toUpperCase()+s.slice(1):s
 let duel=null
 listeners.push((name,e)=>{
  if(name==='round'){duel={de:t,coups:{},dernier:'',perdu:0};return}
  if(name==='hit'){
   if(!duel)return;if(e.p===a){duel.perdu+=e.points||0;return}if(e.q&&e.q!==a)return
   const k=e.kind==='hit'?a.weapon:e.kind;duel.dernier=k;if(e.kind==='barrel')plus('tonneau');else if(e.kind==='hit'){const s=a.weapon;X.etat.armes[s]=min(1e6,(X.etat.armes[s]||0)+1)}
   const p=floor(e.points||0);if(p>(X.etat.beau?.points||0))X.etat.beau={points:p,arme:weaponStats[a.weapon]?a.weapon:'sword',sur:typeof presente==='object'?presente.nom(e.p):'',genre:String(e.kind||'').slice(0,12)}
  }else if(name==='parry'&&e.p===a)plus('parade');else if(name==='drop'&&e.p!==a&&e.loss>0&&duel)plus('chute');else if(name==='stall'&&(!e.p||e.p===a))plus('etal')
  else if(name==='end'&&duel){const D=duel;duel=null;X.etat.suite=(X.etat.suite+(e.draw?'=':e.win?'1':'0')).slice(-40);if(e.win){const T9=t-D.de;if(T9>3&&T9<30)plus('eclair');if(a.hp>0&&a.hp<=8)plus('cheveu');if(D.perdu<=0&&T9>3)plus('intact');if(lens.dusk>.5&&lens.night<.6)plus('soir');if(D.dernier in weaponStats)plus(D.dernier)}X.garder()}
  else if(name==='town'&&e.open)bientot=2.2;else if(name==='partie'||name==='ready')bientot=1.2;else if(name==='meuble'||name==='service'||name==='repas'||name==='room')bientot=min(bientot,1)
 })
 let bientot=3,x0=null,z0=null,sale=false,note=0
 listeners.push(name=>{if(name!=='draw'||!roam.active)return;if(a.ride&&!pastime&&x0!==null){const d=hypot(here.x-x0,here.z-z0);if(d<1.2&&d>0){plus('galop',d);sale=true}}x0=here.x;z0=here.z;if(poche12()>C('or'))X.etat.c.or=poche12()
  bientot-=1/60;if(bientot>0||sheet||speech||pastime)return;bientot=2.5;X.verifier();if(sale&&(note-=2.5)<=0){note=20;sale=false;X.garder()}})
 {const paie=payday;payday=e=>{const avait=contract,g=paie(e);try{if(g&&avait&&!contract)plus('contrat')}catch{}return g}}
 if(typeof presente==='object'){const seul=presente.monTitre;X.titreSeul=seul;presente.monTitre=()=>X.beau(X.titre())||seul()}
 partie.volet('exploits',v=>{X.etat=lire(v);vu12=-1;if(typeof monument12==='object')monument12.relire?.();bientot=1.2},()=>X.etat);if(typeof visite==='object')visite.sujets.add('exploits')
 if(typeof banc10==='object')banc10.suites.push(()=>{X.etat.acquis=Object.keys(X.faits);vu12=-1;X.garder();signal('exploit',{neufs:[]})})
}
//@@
