// Les Heaumes : 10 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ orages.js
'use strict'
const orages={temps:0,rythme:1,pret:0}
if(!R.software){
 const {ceil}=Math,O=orages,A=apparat,P=presente,L=entrees9,{film,piste,tenir,etape,alea,secousse:secoue0,boum,clameur,devant,poussiere,onde,bout,grains}=A.outils
 const doux=gentle,secousse=v=>{if(!doux)secoue0(v)},voile={value:null},uT={value:0},naitre=f=>coulisses.file.push(f),cacher=m=>{m.visible=false;m.frustumCulled=false;m.userData.orage=1;world.add(m);return m}
 naitre(()=>{voile.value=ciel.commun.uVoile.value})
 const longs=[],suite9=function*(){for(const f of longs.splice(0))yield* f()};O.finir=()=>{for(const _ of suite9());}
 listeners.push(n=>{if(n==='ready'&&longs.length)etaler(suite9(),'orages')})
 const lin=c=>{const k=new T.Color(c);return V(k.r,k.g,k.b)},lisse=(a0,a1,x)=>clamp((x-a0)/(a1-a0)),pulse=(x,x0,m,d)=>x<x0-1e-6?0:x<x0+m?(x-x0)/m:Math.exp(-(x-x0-m)/d)
 const w9=V(),PREMUL={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false}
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
 const air9=O.air={m:null,N:0,coin:new T.Vector2(),taille:new T.Vector2(),passes:0}
 naitre(()=>{const A9=air9;const gl=R.getContext?.();if(typeof R.copyFramebufferToTexture!=='function'||typeof R.getDrawingBufferSize!=='function'||!T.FramebufferTexture||!R.capabilities?.isWebGL2||typeof gl?.getError!=='function')return
  A9.scene=new T.Scene();A9.oeil=new T.OrthographicCamera(-1,1,1,-1,0,1)
  A9.m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,fog:false,toneMapped:false,uniforms:{uImage:{value:null},uVoile:voile,uT,uForce:{value:0},uPart:{value:1},uMetres:{value:1},uCadre:{value:new T.Vector4()}},vertexShader:'varying vec2 q;uniform vec4 uCadre;void main(){q=position.xy;gl_Position=vec4(uCadre.xy+position.xy*uCadre.zw,0.,1.);}',
   fragmentShader:'varying vec2 q;uniform sampler2D uImage,uVoile;uniform float uT,uForce,uPart,uMetres;void main(){float r=length(q);if(r>1.)discard;vec2 p=q*uMetres;vec4 n=texture2D(uVoile,p*vec2(.62,.36)-vec2(0.,uT*.52)),m=texture2D(uVoile,p*vec2(1.7,.95)+vec2(.3,-uT*1.05));vec2 e=vec2(n.r+.45*m.r,n.b+.45*m.b)-.725;gl_FragColor=vec4(texture2D(uImage,(q*.5+.5+e*(.030/uMetres)*smoothstep(1.,.3,r)*smoothstep(-1.,-.25,q.y)*uForce)*uPart).rgb,1.);}'}))
  A9.m.frustumCulled=false;A9.scene.add(A9.m);try{for(let i=0;i<9&&gl.getError();i++);A9.tailler(R.getDrawingBufferSize(A9.taille));if(!A9.N)return;nettete.copier(0,0,A9.N,A9.N,()=>R.copyFramebufferToTexture(A9.coin.set(0,0),A9.tex));if(gl.getError()){A9.m=null;return}R.compile(A9.scene,A9.oeil)}catch{A9.m=null}})
 air9.tailler=({x:W,y:H})=>{const A9=air9,c=min(W,H),N=c>=768?768:c>=512?512:c>=256?256:0;if(A9.N===N)return;A9.tex?.dispose();A9.tex=null;A9.N=N;if(!N)return;const t9=A9.tex=new T.FramebufferTexture(N,N);t9.internalFormat='RGB8';t9.minFilter=t9.magFilter=T.LinearFilter;A9.m.material.uniforms.uImage.value=t9}
 air9.passer=({x,y,z,r,force})=>{const A9=air9,m=A9.m;if(!m||doux||!(force>.02)||typeof pace==='object'&&pace.level>1)return
  const q=lieu9.set(x,y,z).applyMatrix4(camera.matrixWorldInverse),p=-q.z,{x:W,y:H}=R.getDrawingBufferSize(A9.taille);if(p<.8)return;A9.tailler(A9.taille);const N=A9.N;if(!N)return
  const u=m.material.uniforms,e=camera.projectionMatrix.elements,c=min(N,floor(r*e[5]/p*H)),x0=clamp(floor((e[0]*q.x/p*.5+.5)*W-c/2),0,W-c),y0=clamp(floor((e[5]*q.y/p*.5+.5)*H-c/2),0,H-c);if(c<48)return
  u.uPart.value=c/N;u.uForce.value=min(1,force);u.uMetres.value=r;u.uCadre.value.set((2*x0+c)/W-1,(2*y0+c)/H-1,c/W,c/H);const auto=R.autoClear;R.autoClear=false;try{R.state.activeTexture(33984);nettete.copier(x0,y0,N,N,()=>R.copyFramebufferToTexture(A9.coin.set(x0,y0),A9.tex));R.render(A9.scene,A9.oeil);A9.passes++}finally{R.autoClear=auto}}
 {const vue0=A.vue;A.vue=(p,x,cote)=>{if(A.en)A.en.cote9=cote;return vue0(p,x,cote)}}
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
 const trait=O.trait={}
 trait.sommet=`attribute vec3 avant,apres;attribute vec4 tour;varying vec4 q;uniform float uDevant;
  void main(){vec4 a=modelViewMatrix*vec4(avant,1.),b=modelViewMatrix*vec4(position,1.),c=modelViewMatrix*vec4(apres,1.);vec2 pa=a.xy/max(.06,-a.z),pb=b.xy/max(.06,-b.z),pc=c.xy/max(.06,-c.z),u=pb-pa,v=pc-pb;
   u=length(u)>1e-5?normalize(u):normalize(v+1e-6);v=length(v)>1e-5?normalize(v):u;vec2 t=u+v;t=length(t)>.05?normalize(t):u;vec2 n=vec2(-t.y,t.x);float m=1./max(.5,dot(n,vec2(-u.y,u.x)));
   b.xy+=n*tour.x*tour.y*m;q=vec4(tour.x,tour.z,tour.w,tour.y);gl_Position=projectionMatrix*b;if(uDevant>0.){vec4 w=projectionMatrix*vec4(b.xy,min(b.z+uDevant,-.06),1.);gl_Position.z=w.z/w.w*gl_Position.w;}}`
 trait.image=`varying vec4 q;uniform sampler2D uVoile;uniform float uT,uForce,uFront,uFin;uniform vec3 uTeinte;
  void main(){if(q.y<uFront||q.y>uFin)discard;float k=q.y/max(q.w,.02),x=q.x+(texture2D(uVoile,vec2(k*.043+uT*2.3,q.w*3.+.21)).g-.5)*.62*(1.-q.x*q.x),d=abs(x),h=max(0.,1.-abs(q.x)),f=uForce*(q.z>2.?q.z-3.:q.z);if(q.z>2.){vec3 l=uTeinte*h*h*f;gl_FragColor=vec4(linearToOutputTexel(vec4(l,1.)).rgb*min(1.,h*3.),0.);return;}
   float coeur=smoothstep(.19,.05,d),gaine=exp(-d*d*30.),halo=h*h*h;vec3 c=vec3(1.)*coeur*min(1.6,f*1.4)+mix(uTeinte,vec3(.80,.90,1.),.45)*gaine*f*.70+uTeinte*halo*f*.50;if(max(c.r,c.b)<.0004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*min(1.,h*6.),0.);}`
 const ruban9=(n,seg)=>{const g=new T.BufferGeometry(),B={};for(const [k,w] of [['position',3],['avant',3],['apres',3],['tour',4]]){B[k]=new T.BufferAttribute(new Float32Array(n*2*w),w);B[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,B[k])}g.setIndex(seg);return {g,B}}
 const poser9=(B,n0,Q,large,force,long0=0)=>{let l=long0;for(let i=0;i<Q.length;i++){const p=Q[i],a=Q[max(0,i-1)],b=Q[min(Q.length-1,i+1)],o=(n0+i)*2;if(i)l+=hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2]);for(const s of [0,1]){const k=(o+s)*3;B.position.array.set(p,k);B.avant.array.set(a,k);B.apres.array.set(b,k);B.tour.array.set([s*2-1,typeof large==='function'?large(i,l):large,typeof long0==='function'?long0(i):l,typeof force==='function'?force(i,l):force],(o+s)*4)}}return l}
 const matiereTrait=()=>new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:{uVoile:voile,uT,uForce:{value:1},uFront:{value:-1},uFin:{value:1e4},uDevant:{value:0},uTeinte:{value:lin(0x3d74ff)}},vertexShader:trait.sommet,fragmentShader:trait.image})
 const briser=(Q,n,e,r)=>{for(let k=0;k<n;k++){const N9=[Q[0]];for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*e;N9.push([(a[0]+b[0])/2+r(-l,l),(a[1]+b[1])/2+r(-l,l)*.7,(a[2]+b[2])/2+r(-l,l)],b)}Q=N9}return Q}
 const PHI=-.5,AXE=25,HAUT=[0,29,25]
 const eclairs=O.eclairs={m:null,morceaux:[]}
 naitre(()=>{
  const lignes=[],I=[];let n=0
  for(let v=0;v<3;v++){
   const r=dice(4021+v*77),deb=I.length,ajoute=(Q,large,force,l0)=>{lignes.push([n,Q,large,force,l0]);for(let i=0;i<Q.length-1;i++){const a=(n+i)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}n+=Q.length}
   const courbe=u=>[0,2*u*(1-u)*20+u*u*HAUT[1],2*u*(1-u)*4+u*u*HAUT[2]],oeil=q=>6+q[2],K=15,nus=[];for(let i=0;i<=K;i++){const u=(i/K)**1.35,q=courbe(u),e=i&&i<K?.034*oeil(q)*(i<3?.55:1):0;nus.push([q[0]+r(-e,e)*1.25,q[1]+r(-e,e)*.7,q[2]+r(-e,e)*.5])}
   const tronc=briser(nus,2,.15,r),fin=q=>.020*oeil(q)
   ajoute(nus.filter((q,i)=>i%2===0||i===K),i=>.95+.5*i,3+(v===1?.34:.26),0);ajoute(tronc,i=>fin(tronc[i])*(v===1?1.35:1.1),1,0)
   const branche=(o,l0,dx,dy,lon,force,prof)=>{const Q=[o];let q=o,x=dx,y=dy;const M9=5;for(let k=1;k<=M9;k++){x=mix(x,dx*.55,.18)+r(-.42,.42);y=mix(y,-1,.16)+r(-.30,.30);const m=hypot(x,y)||1,s=lon/M9*r(.7,1.25);q=[q[0]+x/m*s,q[1]+y/m*s,q[2]+r(-.12,.12)*s];Q.push(q);if(prof&&k<M9&&r()<.62)branche(q,l0,x/m+r(-1.1,1.1),y/m-.2,lon*r(.28,.55),force*.62,prof-1)}const F9=briser(Q,2,.17,r),nn=F9.length;ajoute(F9,i=>fin(F9[i])*(.85-.55*i/nn),i=>force*(1-.88*(i/nn)**1.4),l0)}
   const nb=[10,3,6][v];for(let b=0;b<nb;b++){const i=5+floor((b+r(.1,.9))/nb*(tronc.length-9)),o=tronc[i],c=(b%2?1:-1)*(v===2?-1:1);branche(o,hypot(...o),c*r(.8,1.5),-r(.25,1.),oeil(o)*r(.16,.34),v===1?.5:.8,2)}
   eclairs.morceaux.push([deb,I.length-deb])
  }
  const {g,B}=ruban9(n,I);for(const [n0,Q,large,force,l0] of lignes)poser9(B,n0,Q,large,force,l0);eclairs.m=cacher(new T.Mesh(g,matiereTrait()));eclairs.m.renderOrder=6;eclairs.points=n
 })
 const arcs=O.arcs={max:1100,K:9,m:null,B:null,n:0,L:[],X9:new Float32Array(400)}
 naitre(()=>{const I=[];for(let i=0;i<arcs.max-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}const r=ruban9(arcs.max,I);arcs.B=r.B;arcs.m=cacher(new T.Mesh(r.g,matiereTrait()));arcs.m.material.uniforms.uDevant.value=.13;arcs.m.renderOrder=6})
 arcs.vide=()=>{arcs.n=0;arcs.L.length=0;if(arcs.m)arcs.m.visible=false}
 arcs.ligne=(n,lieu,W,F)=>{if(arcs.m&&arcs.n+n+2<=arcs.max){arcs.L.push({n,lieu,W,F});arcs.n+=n+2}}
 arcs.montrer=()=>{
  const m=arcs.m,X9=arcs.X9;if(!m)return;m.visible=arcs.n>0;if(!m.visible)return;const P9=arcs.B.position.array,A9=arcs.B.avant.array,Z9=arcs.B.apres.array,T9=arcs.B.tour.array;let o=0
  for(const {n,lieu,W,F} of arcs.L){for(let i=0;i<n;i++){lieu(i,w9);X9[i*3]=w9.x;X9[i*3+1]=w9.y;X9[i*3+2]=w9.z}
   for(let i=-1,l=0;i<=n;i++,o++){const j=clamp(i,0,n-1)*3,a=clamp(i-1,0,n-1)*3,b=clamp(i+1,0,n-1)*3,nu=i<0||i===n;l+=hypot(X9[j]-X9[a],X9[j+1]-X9[a+1],X9[j+2]-X9[a+2])
    for(let c=0;c<2;c++){const q=(o*2+c)*3,k=(o*2+c)*4;for(let d=0;d<3;d++){P9[q+d]=X9[j+d];A9[q+d]=X9[a+d];Z9[q+d]=X9[b+d]}T9[k]=c*2-1;T9[k+1]=nu?0:W[i];T9[k+2]=l;T9[k+3]=nu?0:F[i]}}}
  m.geometry.setDrawRange(0,(o-1)*6);for(const k in arcs.B){const q=arcs.B[k];q.clearUpdateRanges?.();q.addUpdateRange?.(0,o*2*q.itemSize);q.needsUpdate=true}}
 arcs.tirer=(a,b,{large=.07,force=1,ecart=.13}={})=>{
  const K=arcs.K,l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),Q=[],W=[],F=[];for(let i=0;i<K;i++){const u=i/(K-1),e=ecart*l*(i&&i<K-1?1:0)*(.55+.9*Math.random());Q.push([0,1,2].map(j=>mix(a[j],b[j],u)+alea(-e,e)));W.push(large*(.7+.6*Math.random()));F.push(force*(.75+.5*Math.random())*(i&&i<K-1?1:.12))}
  arcs.ligne(K,(i,o)=>o.set(...Q[i]),W,F)}
 const monde9=(q,o)=>o.set(q[0],q[1],q[2])
 arcs.fendre=(Q,lieu,{large=.04,force=1,niveaux=4,ecart=.17,fourches=2,lon=.36,fin=.12,pres=null}={},rang=0)=>{
  const P9=briser(Q,niveaux,ecart,alea),n=P9.length,W=[],F=[],bout9=Q.at(-1),L9=hypot(bout9[0]-Q[0][0],bout9[1]-Q[0][1],bout9[2]-Q[0][2]);for(let i=0;i<n;i++){const u=i/(n-1);W.push(large*(rang?1-.88*u:min(1,.3+u*8)*(1-(1-fin)*u*u))*(.8+.4*Math.random())*(pres?pres(P9[i]):1));F.push(force*(1-(rang?.7:.4)*u)*(.8+.4*Math.random()))}
  arcs.ligne(n,(i,o)=>lieu(P9[i],o),W,F);if(rang<2)for(let j=0;j<fourches;j++){
   const i=1+floor((j+Math.random())/fourches*(n-3)),q=P9[i],b=P9[min(n-1,i+3)],a=P9[max(0,i-3)],x=b[0]-a[0],y=b[1]-a[1],m9=hypot(x,y)||1,w=(Math.random()<.5?-1:1)*alea(.4,1.05),l=L9*lon*alea(.6,1.25)/m9,c=cos(w)*l,k=sin(w)*l,u=i/(n-1)
   arcs.fendre([q,[q[0]+x*c-y*k,q[1]+x*k+y*c,q[2]+(b[2]-a[2])*l*.6]],lieu,{large:large*(.68-.2*u),force:force*(.85-.25*u),niveaux:max(2,niveaux-1),ecart,fourches:rang?0:1,lon:.5,pres},rang+1)}}
 const x9=V(),piece9=(p,k)=>k===0?p.head:k<=2?p.hands[k-1].shoulder:k<=4?p.body:k<=6?p.hands[k-5].hand:k<=8?p.legs[k-7].leg:p.legs[k-9].foot
 const surface9=(p,k,h,e,o,d=.03)=>{
  e=clamp(e,-1,1);const c=sqrt(1-e*e),x=sin(h)*c,z=-cos(h)*c
  if(k===0)o.set(x*(.50+d),.06+e*(.47+d),z*(.50+d));else if(k<=2)o.set(x*(.26+d),.03+abs(e)*(.22+d),z*(.26+d));else if(k===3)o.set(sin(h)*(.47+d),.37+.23*e,-cos(h)*(.40+d));else if(k===4)o.set(sin(h)*(.46+d),-.04+.16*e,-cos(h)*(.42+d))
  else if(k<=6)o.set(x*(.19+d),e*(.17+d),z*(.19+d));else if(k<=8)o.set(x*(.18+d),e*(.17+d),z*(.18+d)).add(p.legs[k-7].knee.position);else o.set(x*(.17+d),.05+abs(e)*.1,z*(.24+d)-.05)
  return o.applyMatrix4(piece9(p,k).matrixWorld)}
 const suites9=[[0,1],[0,2],[0,3],[1,3],[2,3],[1,5],[2,6],[3,4],[4,7],[4,8],[7,9],[8,10],[6,3],[5,4]],larges9=[0,3,0,4,3]
 const ramper9=p=>{const f=atan2(p.x-camera.position.x,p.z-camera.position.z)-p.root.rotation.y,seul=Math.random()<.45,k=larges9[floor(alea(5))],[u,v]=seul?[k,k]:suites9[floor(alea(suites9.length))],h0=alea(-1.3,1.3);return {u,v,h0:f+h0,h1:f+clamp(h0-(h0>0?1:-1)*(seul?alea(.8,1.9):alea(0,.8)),-1.45,1.45),e0:seul?alea(-.8,.85):alea(-.8,.2),e1:seul?alea(-.8,.85):alea(-.2,.8),va:alea(-.09,.09),vie:2+floor(alea(3)),large:alea(.75,1.2)}}
 arcs.courir=(p,S,n,large,force)=>{
  const R9=S.rampe=(S.rampe||[]).filter(a9=>a9.vie-->0);while(R9.length<n)R9.push(ramper9(p));R9.length=min(R9.length,n)
  for(const a9 of R9){a9.h0+=a9.va;a9.h1+=a9.va;const {u,v}=a9;const seul=u===v,A9=[a9.h0,a9.e0,0],B9=[a9.h1,a9.e1,.3];arcs.fendre(seul?[A9,B9]:[A9,[mix(a9.h0,a9.h1,.5)+alea(-.2,.2),mix(a9.e0,a9.e1,.5),.15],B9],(q,o)=>{
   const s=seul?0:lisse(.3,.7,q[2]/.3);surface9(p,u,q[0],q[1],o);if(s>0){o.lerp(surface9(p,v,q[0],q[1],x9),s);const w=.22*s*(1-s);o.x+=w*sin(q[0]*83);o.y+=w*sin(q[1]*97+1);o.z+=w*sin(q[0]*71+q[1]*43)}},{large:large*a9.large,force,niveaux:seul?4:3,fourches:seul?2:1})}}
 const ZV=.3,loin9=q=>1/clamp(q[2]/ZV,.12,2),vitre9=(q,o)=>{const z=loin9(q);o.set(q[0]*z,q[1]*z,-z).applyMatrix4(camera.matrixWorld)}
 arcs.jaillir=(p,S,avance,force)=>{
  const J9=S.jet9??=[[.42,1],[-.66,1],[-2.62,1.12],[1.95,.42]].map(([w,l])=>[w+alea(-.2,.2),l*alea(.9,1.1),alea(-.09,.09),alea(.62,.85)]),q=x9.copy(bout(p,1)).applyMatrix4(camera.matrixWorldInverse),z=max(.6,-q.z),A9=[q.x/z,q.y/z,ZV/z],H9=Math.tan(camera.fov*PI/360)*max(1,camera.aspect)*.98
  for(const [w,l,c,b] of J9){const x=cos(w)*l*H9*avance,y=sin(w)*l*H9*.8*avance;arcs.fendre([A9,[A9[0]+x*.5-y*c,A9[1]+y*.5+x*c,mix(A9[2],ZV/b,.4*avance)],[A9[0]+x,A9[1]+y,mix(A9[2],ZV/b,avance)]],vitre9,{large:.0115,force,niveaux:4,ecart:.13,fourches:4,lon:.30,fin:.3,pres:loin9})}}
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
   if(k>3.5&&k<4.5){vec4 w=projectionMatrix*(v-vec4(0.,0.,.04+.25*t,0.));gl_Position.z=w.z/w.w*gl_Position.w;}}`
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
 const jette=poudre.jette=(k,x,y,z,u,v,w9,taille,vie,c=0xffffff,{w=0,p=1,dans=0,ton=1}={})=>{const W=poudre;if(!W.A)return;const i=(W.fixes+W.libre)*4;W.libre=(W.libre+1)%W.max;const q=couleur9(c);W.A[0].array.set([x,y,z,O.temps+dans],i);W.A[1].array.set([u,v,w9,vie],i);W.A[2].array.set([k,taille,Math.random(),w],i);W.A[3].array.set([q[0]*ton,q[1]*ton,q[2]*ton,p],i);W.sale=true;W.vif=max(W.vif,O.temps+vie+dans)}
 poudre.avance=()=>{const W=poudre;if(!W.m)return;W.u.uTemps.value=O.temps;if(W.sale){for(const b of W.A)b.needsUpdate=true;W.sale=false}W.m.visible=W.vif>O.temps||W.u.uPluie.value>0;W.m.geometry.instanceCount=W.vif>O.temps?W.fixes+W.max:W.fixes}
 poudre.vide=()=>{const W=poudre;if(!W.A)return;W.vif=0;W.u.uPluie.value=0;for(let i=W.fixes;i<W.fixes+W.max;i++)W.A[0].array[i*4+3]=1e6;W.A[0].needsUpdate=true;W.m.visible=false}
 const jourGrains=(k=1,o=1)=>{const U=poudre.u,s=sunMain.color,h=hemi.color,i=sunMain.intensity*.30*k,j=hemi.intensity*.42*o;U.uJourC.value.set(s.r*i,s.g*i,s.b*i);U.uOmbreC.value.set(h.r*j,h.g*j,h.b*j);U.uVers.value.copy(ciel.commun.uSoleil.value).transformDirection(camera.matrixWorldInverse)}
 const trace=O.trace={m:null,reste:0,u:{uVoile:voile,uT,uCarte:{value:null},uMode:{value:0},uFront:{value:0},uChaud:{value:0},uForce:{value:1},uJourC:poudre.u.uJourC,uOmbreC:poudre.u.uOmbreC,uSoleil:airs.uJour,uLueur:{value:V(0,0,0)}},rayon:3.3}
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
 const halo=O.halo={m:null,u:{uChaud:verre.u.uChaud,uFront:trace.u.uFront,uForce:trace.u.uForce,uT,uVoile:voile}}
 naitre(()=>{
  const P9=[],M9=[],I=[],R0=trace.rayon;let n=0;for(const [x,y,X,Y,w,W,d0,d1] of failles){for(const [a,b,h,d,e] of [[x,y,0,d0,w],[X,Y,0,d1,W],[x,y,1,d0,w],[X,Y,1,d1,W]]){P9.push(a*R0,h,b*R0);M9.push(d,max(0,e-.0016))}I.push(n,n+1,n+2,n+1,n+3,n+2);n+=4}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('moment',new T.Float32BufferAttribute(M9,2));g.setIndex(I)
  halo.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:halo.u,vertexShader:'attribute vec2 moment;uniform float uFront;varying vec4 q;varying vec2 l;void main(){vec3 C=modelMatrix[3].xyz,E=cameraPosition-C;float ras=1.-smoothstep(.72,1.25,E.y),k=smoothstep(moment.x,moment.x+.10,uFront*1.12);if(ras*k<.01){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=(modelMatrix*vec4(position.x,0.,position.z,1.)).xyz;p.y+=position.y*moment.y*24.*(1.+.6*sin(3.1416*k));l=p.xz;vec4 v=viewMatrix*vec4(p,1.);q=vec4(position.y,moment.x,ras*k*smoothstep(1.2,2.8,-v.z)*(1.-.85*smoothstep(0.,2.3,dot(p.xz-C.xz,normalize(E.xz+1e-4)))),clamp(moment.y*110.,0.,1.));gl_Position=projectionMatrix*v;}',
   fragmentShader:'varying vec4 q;varying vec2 l;uniform sampler2D uVoile;uniform float uChaud,uForce,uT;void main(){float t=clamp(uChaud*1.25-q.y*.45,0.,1.),n=texture2D(uVoile,vec2((l.x+l.y)*.55,q.x*.22-uT*.30)).r,a=(1.-q.x)*(1.-q.x)*(1.-q.x)*q.z*q.w*smoothstep(.02,.34,t)*(.3+1.2*n)*uForce*.40;vec3 c=mix(vec3(.95,.17,.02),vec3(1.,.42,.08),smoothstep(.12,.5,t));c=mix(c,vec3(.22,.46,1.),smoothstep(.58,.92,t));gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*a,a*.75);}'})));halo.m.renderOrder=3
 })
 verre.dresser=(x,z,h)=>{for(const m of [verre.m,halo.m])if(m){m.visible=true;m.position.set(x,level(x,z)+.012,z);m.rotation.y=h}}
 const rais=O.rais={m:null,morceaux:[],u:{uVoile:voile,uT,uForce:{value:0},uBas9:{value:0},uTeinte:{value:lin(0xffd99a)}}}
 naitre(()=>{
  const L9=[],I=[],r=dice(63);let n=0;for(const genre of [0,1]){const deb=I.length;for(let i=0;i<(genre?13:11);i++){const u=(i+.5)/(genre?13:11)*2-1;let Q,w;if(genre){const x=u*2.1+r(-.25,.25),z=r(-1.3,.5),l=r(.05,.21),y=r(4.2,6.2);Q=[[x,-.3,z],[x*.98,y*.5,z],[x*.96,y,z]];w=[l*1.2,l,l*.8]}else{const x=u*13+r(-.8,.8),z=r(-4,9),l=r(.35,1.05);Q=[0,.33,.66,1].map(k=>[mix(x,HAUT[0]+u*1.6,k),mix(-.2,HAUT[1]+3,k),mix(z-6,HAUT[2],k)]);w=[l*2.3,l*1.7,l*1.1,l*.6]}
    L9.push([n,Q,w,(i*.618)%1]);for(let k=0;k<Q.length-1;k++){const a=(n+k)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}n+=Q.length}rais.morceaux.push([deb,I.length-deb])}
  const {g,B}=ruban9(n,I);for(const [n0,Q,w,f] of L9){poser9(B,n0,Q,i=>w[i],f,0);const l=Q.length-1;for(let i=0;i<=l;i++)for(const s of [0,1])B.tour.array[((n0+i)*2+s)*4+2]=i/l}
  const m=rais.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:rais.u,vertexShader:trait.sommet.replace('varying vec4 q;','varying vec4 q;varying float d9,h9;').replace('gl_Position=','d9=-b.z;h9=(modelMatrix*vec4(position,1.)).y-modelMatrix[3][1];gl_Position='),
   fragmentShader:'varying vec4 q;varying float d9,h9;uniform sampler2D uVoile;uniform float uT,uForce,uBas9;uniform vec3 uTeinte;void main(){float x=1.-abs(q.x),n=texture2D(uVoile,vec2(q.x*.08+q.z*3.1,q.y*.75+uT*.035)).r,b=.5+.5*sin(uT*(1.1+q.z)+q.z*40.),a=x*x*(3.-2.*x)*smoothstep(0.,.16+.26*uBas9,q.y)*mix(smoothstep(1.,.72,q.y),(1.-q.y)*(1.-q.y)*1.5,uBas9)*(.25+1.2*n)*(.45+.55*b)*smoothstep(.6,3.,d9)*mix(1.,smoothstep(.05,1.5,h9),uBas9)*uForce;gl_FragColor=vec4(linearToOutputTexel(vec4(uTeinte*a,1.)).rgb,0.);}'})));m.renderOrder=4
 })
 rais.poser=(genre,x,y,z,h,force,vers)=>{const m=rais.m;if(!m)return;m.visible=force>.004;if(!m.visible)return;rais.u.uForce.value=force;rais.u.uBas9.value=genre;m.geometry.setDrawRange(...rais.morceaux[genre]);m.position.set(x,y,z);if(vers)m.quaternion.setFromUnitVectors(up,w9.set(...vers).normalize());else m.rotation.set(0,h,0)}
 const venter=(p,S)=>{if(S.cape9||!p.cape?.pose)return;const f=S.cape9=p.cape.pose;p.vent9=[0,0,1];S.heure9=t;p.cape.pose=(d,v,l,c,...r)=>{S.heure9+=d*(p.vent9?.[2]||1);const w=p.vent9||[0,0,1];f(d,v+w[0]*(1+.22*sin(S.heure9*9)+.13*sin(S.heure9*23)),l+w[1]*(1+.5*sin(S.heure9*7)),w[0]>.02?S.heure9:c,...r)};S.crins9=chevelure.vent}
 const leve9={value:0},rafale={value:new T.Vector4(0,0,-9,0)}
 naitre(()=>{
  const faits=new Set(),greffe=(m,f)=>{if(!m||faits.has(m)||!m.onBeforeCompile)return;faits.add(m);const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0.call(m,s,r);f(s)}}
  for(const s of tribunes.secteurs){for(const m of s.peuple||[])greffe(m,s=>{s.uniforms.uLeve9=leve9;const v=s.vertexShader.replace('uniform float uTime,uChut,uFanfare;','uniform float uTime,uChut,uFanfare,uLeve9;');if(v!==s.vertexShader)s.vertexShader=v.replace('.24*lever-.10*uChut','.24*lever-.10*uChut+.62*uLeve9').replace('+.17*sursaut+.05*lever','+.17*sursaut+.13*uLeve9+.05*lever')})
   for(const m of s.murs||[])greffe(m,s=>{s.uniforms.uRafale9=rafale;s.vertexShader=s.vertexShader.replace('attribute float sect;','attribute float sect;uniform vec4 uRafale9;').replace('if(fx.x>0.){','if(fx.x>0.){{vec2 e9=(modelMatrix*vec4(position,1.)).xz-uRafale9.xy;float r9=length(e9),k9=uRafale9.w*exp(-pow((r9-uRafale9.z)/3.4,2.))+uRafale9.w*.35*step(r9,uRafale9.z)*(.6+.4*sin(uTime*17.+position.x*2.));transformed+=vec3(e9.x/r9,.55,e9.y/r9)*k9*min(fx.x*22.,1.);}')})}
 })
 const sonores=O.sons={},HZ=22050,forger=(nom,d,f,gras=0)=>longs.push(function*(){const n=floor(d*HZ),x=new Float32Array(n);let s=nom.length*7919+13;const h=()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;s^=s>>>13;return (s>>>0)/2147483648-1},g=f(x,n,h);for(let i=0;i<n;i++){x[i]=g(i,i/HZ,i/n);if(i%6000===5999)yield}let m=0;for(let i=0;i<n;i++)m=max(m,abs(x[i]));m=m||1;for(let i=0;i<n;i++)x[i]=(gras?Math.tanh(x[i]/m*gras)/Math.tanh(gras):x[i]/m)*.95*min(1,(n-i)/(HZ*.06));sonores[nom]={x,b:null};yield})
 O.jouer=(nom,{gain=1,vitesse=1,dans=0,passe=0,fondu=0}={})=>{const s=sonores[nom];if(!s||!audioOn())return null;try{if(!s.b||s.de!==sound){s.b=sound.createBuffer(1,s.x.length,HZ);s.b.getChannelData(0).set(s.x);s.de=sound}const q=sound.createBufferSource(),g=sound.createGain(),n=sound.currentTime+dans;q.buffer=s.b;q.playbackRate.value=vitesse;g.gain.setValueAtTime(fondu?.0001:gain,n);if(fondu)g.gain.linearRampToValueAtTime(gain,n+fondu);let fin=g;if(passe){const k=sound.createBiquadFilter();k.type='lowpass';k.frequency.value=passe;g.connect(k);fin=k}q.connect(g);fin.connect(master);q.start(n);const o={q,g,taire:(d=.06)=>{try{const m=sound.currentTime;g.gain.cancelScheduledValues(m);g.gain.setValueAtTime(max(.0001,g.gain.value),m);g.gain.exponentialRampToValueAtTime(.0001,m+d);q.stop(m+d+.02)}catch{}}};(O.voix??=[]).push(o);return o}catch{return null}}
 O.taire=(d=.25)=>{for(const o of O.voix||[])o.taire(d);O.voix=[]}
 forger('tonnerre',3.4,(x,n,h)=>{let a=0,b=0,c=0;return (i,u)=>{const w=h(),dech=u<.5?Math.exp(-u*9)*(1+.9*sin(u*310+7*sin(u*47)))*(h()>.15-u?1:.25):0,roule=(.55+.45*sin(u*7.3+2*sin(u*3.1)))*(.7+.3*sin(u*17))*min(1,u*14)*Math.exp(-u*.95);a+=(w-a)*.055;b+=(a-b)*.035;c+=(w-c)*.5;return (w-c)*dech*.75+w*dech*.5+a*Math.exp(-u*5)*3.2+b*roule*19}},3)
 forger('gronde',2.4,(x,n,h)=>{let a=0,b=0;return (i,u)=>{const w=h();a+=(w-a)*.03;b+=(a-b)*.03;return b*min(1,u*1.6)*Math.exp(-max(0,u-1.1)*1.5)*(.6+.4*sin(u*9+2*sin(u*4)))}})
 forger('gresille',1.3,(x,n,h)=>{let k=0,f=0,b=0;return (i,u,v)=>{const w=h();if(h()>1-.006-.02*v*v){k=.5+.5*abs(h());f=.06+.1*abs(h())}k*=1-f*.12;b+=(w-b)*.42;return (w-b)*k+sin(i*.0171*(1+.004*sin(i*.01)))*.10*v*(.6+.4*sin(i*.0854))}})
 forger('zap',.42,(x,n,h)=>{let b=0;return (i,u,v)=>{const w=h(),c=sin(i*(.28-.21*v)+9*sin(i*.013));b+=(w-b)*.5;return ((w-b)*.9*(c>0?1:.2)+c*.32)*(1-v)**2.2*min(1,i/40)}})
 O.debut=(p,S)=>{O.temps=max(O.temps,1);O.rythme=1;voute.u.uAge.value=0;S.feu9={};S.sol9=S.sol;poudre.vide();arcs.vide();trace.oter();poudre.u.uLieu.value.set(S.x,S.sol,S.z);venter(p,S);S.passe9=(k,x,f)=>{if(S.t0>x+.06){S.fait[k]=1;return}S.une(k,x,f)};S.yeux0=p.lids?.tone.value.getHex()}
 O.pas=(p,S,X,d)=>{S.d9=(S.d9||0)+d;O.temps+=d*O.rythme;uT.value=(uT.value+d*O.rythme)%3600;voute.u.uAge.value+=d*O.rythme;poudre.avance()
  if(p===a&&X>S.E.seul&&typeof escorte==='object'&&escorte.avec&&escorte.acte==='pose')escorte.duree=min(escorte.duree,escorte.t)}
 O.fin=(p,S)=>{if(S.cape9){p.cape.pose=S.cape9;p.vent9=null;S.cape9=null;chevelure.vent=S.crins9}if(S.yeux0!==undefined)p.gaze?.(S.yeux0);p.flash=0;poudre.vide();arcs.vide();O.taire();O.rythme=1;leve9.value=0;rafale.value.w=0;tribunes.chut=0
  for(const m of [voute.m,eclairs.m,rais.m,halo.m])if(m)m.visible=false;S.feu9=null;if(trace.m?.visible){trace.reste=16;trace.u.uChaud.value=min(.25,trace.u.uChaud.value);trace.u.uLueur.value.set(0,0,0)}}
 listeners.push((name,e)=>{
  if(name==='town'||name==='essai'||name==='round'&&!A.en)trace.oter()
  if(name==='tick'&&trace.reste>0){trace.reste-=e.d;const k=clamp(trace.reste/5);trace.u.uForce.value=k;trace.u.uChaud.value*=Math.exp(-e.d*1.5);verre.u.uChaud.value=trace.u.uChaud.value;jourGrains();for(const m of [verre.m,O.blocs?.m])if(m?.visible)m.position.y=-(1-k)*.55;if(trace.reste<=0)trace.oter()}
 })
 const SERRE={ciel:[-.16,.80],nuit:[0,.9],lueurs:[.36,.80],penche:1.3,vent:[.05,.8],pluie:[.45,1.1,2.5,3.1],foule:[.15,.7,.5,1.2],charge:[.8,1.45],aigrette:[.95,1.42],traceur:[1.12,1.46],tait:[1.24,1.42],silence:1.41,coup:1.5,eclats:[[0,1,.055],[.17,.62,.05],[.36,.5,.07]],lent:[.42,0,.001,.3,1],haute:2,fils:[2.2,2.9],face:2.5,jet:2.74,retombe:[2.4,3.3],jour:[2.76,3.42],flammes:[2.3,3.25],verre:.52,sons:{gronde:[.06,.74],vent:.3,gresille:[.98,2.3],monte:1}}
 const GRAND={ciel:[-.30,1.42],nuit:[.05,1.60],lueurs:[.80,1.86],penche:1.4,vent:[.10,1.35],pluie:[.85,1.9,5.3,6.0],foule:[.3,1.35,.8,2.0],charge:[2.25,3.70],aigrette:[2.58,3.66],traceur:[3.28,3.74],tait:[3.26,3.48],silence:3.36,coup:3.80,eclats:[[0,1,.06],[.15,.6,.05],[.62,.5,.10]],lent:[.13,.07,.20,.72,1.65],haute:4.52,fils:[4.9,5.5],face:5.12,jet:5.34,retombe:[5.2,6.4],jour:[5.28,6.20],flammes:[5.3,7.6],verre:.25,sons:{gronde:[.05,1.98],vent:.35,gresille:[2.60,1.55],monte:2.48}}
 const VOEU={noms:['rx','ry','tx','ty','bas','py'],
  b:[[.85,.66,-.06,-.08],[1.98,.05,.37,-.58],[2.36,.05,.35,-.58],[2.72,.45,.68,-.57],[2.98,.66,.92,-.42],[3.30,.68,1.12,-.15],[3.80,.68,1.13,-.15],[3.87,.755,1.03,-.18],[4.52,.755,1.05,-.18],[4.74,.74,1.04,-.22],[5.24,.41,.34,-.64],[5.48,.41,.33,-.64],[5.86,.68,.0,-.14]],
  a:[[1.40,-.68,-.02,-.12],[1.80,-.62,.05,-.50],[2.20,-.18,.17,-.60],[2.38,-.18,.15,-.60],[2.88,-.55,.50,-.40],[3.36,-.87,.67,.0],[3.80,-.87,.68,.02],[3.87,-.80,.50,0],[4.68,-.79,.44,-.04],[5.30,-.76,.36,-.06],[5.88,-.60,.16,-.34]],
  l:[[.90,-1.15,-.62],[2.04,0,1.36],[2.40,0,1.36],[3.10,0,1.50],[4.72,0,1.49],[5.26,-.34,-.10],[5.48,-.34,-.10],[5.90,-1.22,-.55]],
  c:[[.60,-.15,0,-.36,0,.02,0],[1.46,-.06,.04,-.20,0,.03,0],[2.04,-.10,-.03,-.13,0,.10,-.01],[2.32,-.11,-.03,-.18,0,.13,-.02],[2.80,.08,0,.06,0,.03,.01],[3.18,.20,.02,.22,0,0,.03],[3.36,.23,.02,.22,0,0,.03],[3.80,.24,.02,.24,0,.01,.03],[3.87,.13,0,.33,0,.19,-.03],[4.50,.15,0,.29,0,.15,-.02],[4.78,.13,.02,.15,.02,.10,0],[5.26,-.15,.12,.10,.04,.16,0],[5.48,-.16,.12,.10,.04,.16,0],[5.92,.05,0,.02,.12,.03,0]],
  s:[[0,-.03,.06,.03,-.05],[2.48,-.13,.07,.13,-.13],[4.98,-.10,-.20,.12,.26],[5.70,-.14,-.10,.14,.16]]}
 const orage=(Q,{T,bref,dit,seul,film,geste,vue})=>({T,bref,dit,seul,film,Q,vue,
  debut(p,S){
   O.debut(p,S);const x=S.x+AXE*sin(S.h+PHI),z=S.z+AXE*cos(S.h+PHI);S.axe=[x,z];voute.u.uAxe.value.set(x,z);voute.u.uOuvre.value=0;voute.u.uPlat.value=13;voute.u.uTour.value=1.25;voute.u.uNoir.value.copy(lin(0x0c1019));voute.u.uGris.value.copy(lin(0x333d57));voute.u.uClair.value.copy(lin(0x8896b8));voute.u.uLueur.value.copy(lin(0xbcd6ff));if(voute.m)voute.m.visible=true
   S.image9=()=>{if(eclairs.m?.visible&&p.armed)eclairs.m.position.copy(bout(p,1));if(arcs.n){p.root.updateMatrixWorld();camera.updateMatrixWorld();arcs.montrer()}}
   S.eclat=0;S.flash=0;if(eclairs.m)eclairs.m.rotation.y=S.h+PHI;S.jeu=0;S.arc=0;S.suite=0;if(verre.m)verre.m.position.y=0},
  pas(p,S,X,d){
   const F=S.feu9,U=voute.u,FOUDRE=Q.coup,HAUTE=Q.haute,FACE=Q.face,JET=Q.jet,u=X-FOUDRE,av=etape(...Q.ciel,X),fin9=etape(...Q.jour,X),nuit9=etape(...Q.nuit,X),noir=nuit9*(1-.50*fin9),ombre=geste?nuit9*(1-fin9):noir,apres=X>FOUDRE,tait=etape(...Q.tait,X)*(1-etape(-.01,.02,u));geste?.(p,S,X,d);const q=p.armed?bout(p,1):V(S.x,S.sol+2.4,S.z),tip=[q.x,q.y,q.z]
   {const [v,a0,a1,b0,b1]=Q.lent;O.rythme=apres?mix(mix(1.15,v,etape(a0,a1,u)),1,etape(b0,b1,u)):mix(1,.10,tait)}if(apres)S.suite+=d*O.rythme;if(geste)S.lent=apres?max(.22,min(1,O.rythme)):mix(1,.35,tait);const w=geste?S.suite:max(0,u),r9=geste?min(1,O.rythme):1
   let e=0,k9=-1;Q.eclats.forEach(([x,f,d9],i)=>{const v=pulse(u,x,0,d9)*f;if(v>e){e=v;k9=i}});if(doux)e=k9===0?e*.35:0;const neg=!doux&&X>=FOUDRE&&u<.036;S.e=e
   const nappe=[[Q.lueurs[0],-9,5,.010,.45],[Q.lueurs[1],8,-4,.012,.65]];
   let n9=[0,0,.01,0];for(const [x,a9,b9,s9,f] of nappe){const v=S.v>1.02?0:pulse(X,x,.05,.10)*f*(doux?.4:1);if(v>n9[3])n9=[a9,b9,s9,v]}
   U.uBouche.value=av;U.uOuvre.value=fin9*.9;U.uCharge.value=.10*av+.75*etape(...Q.charge,X)*(1-etape(.1,.6,u))*(.8+.2*sin(X*47));U.uEclair.value[0].set(S.axe[0]*0+n9[0],n9[1],n9[2],n9[3]);U.uEclair.value[1].set(0,0,.0052,e*1.9)
   const s0=sin(S.h),c0=cos(S.h),calme9=apres?tait:etape(...Q.tait,X),sourd=geste?1-.34*calme9:1,
    veille=geste&&!apres&&X>=1.2?1-.62*calme9:0,torche=veille*(X<2.4?1:.6),derriere=veille||e>.04||fin9>.01&&!geste,rayon=geste?fin9:0
   Object.assign(F,{hemi:neg?.10:mix(1,.44,ombre)*sourd+e*.75,soleil:neg?0:mix(1,.07,ombre)*(1-fin9)+1.35*fin9+e*2.6+veille*((X<2.4?.95:.72)+.62*etape(...Q.charge,X)+1.5*n9[3]),froid:neg?.4:mix(1,.55,ombre)*sourd+e*2.2+.30*veille+(geste?.8*n9[3]:0),teinte:.88*ombre,teinteS:e>.04?1:max(ombre*.6*(1-fin9),fin9*(geste?.45:.8)),soleilC:e>.04||fin9<.01?0xcfe2ff:0xffc46a,cielC:0x8398d6,solC:0x55506a,ciel:.94*noir,nuit:.5*noir,expo:(1-.13*ombre)*(neg?.55:1+.22*e)*(geste?1-.10*tait:1),reflet:mix(1,.34,ombre)+e*1.5,de:derriere?[sin(S.h+PHI*(fin9>.01?1.5:1))*26,fin9>.01?25:34,cos(S.h+PHI*(fin9>.01?1.5:1))*26]:null,froidDe:e>.04?[-s0*3+c0*9,9,-c0*3-s0*9]:null,roulis:mix(-.055,.03,etape(0,Q.penche,X))*(1-etape(0,.04,u))+.02*e*sin(X*90)})
   const charge=apres?.45*Math.exp(-w*1.2)+.26:0,vac=.7+.3*sin(X*61)*sin(X*37);F.lampes=[[q.x-s0*.5,q.y-.15,q.z-c0*.5,0x86b6ff,neg?0:(e*26+(apres?5.5*charge*vac:(geste?5:2.6)*etape(...Q.aigrette,X)*vac))*(1-(geste?.75:.35)*fin9),9],
    torche?[S.x-s0*1.8-c0*.7,S.sol+1.05,S.z-c0*1.8+s0*.7,0xffa552,4.6*torche*(.92+.08*sin(X*23)*sin(X*31)),4.6]:rayon>.01?[S.x-s0*mix(1.2,2.2,rayon)+c0*.5*rayon,S.sol+mix(.35,2.3,rayon),S.z-c0*mix(1.2,2.2,rayon)-s0*.5*rayon,mixColor(0x9cc4ff,0xffdcae,rayon),3*charge*(1-rayon)+(5.2+4*rayon*(1-rayon)*4)*rayon,6]:[S.x-s0*1.2,S.sol+.35,S.z-c0*1.2,apres?0x9cc4ff:0x86b6ff,neg?0:e*16+(apres?3*charge:0),7]]
   poudre.u.uLampe.value.set(q.x,q.y-.6,q.z,.35);poudre.u.uLampeC.value.set(.45,.68,1.25).multiplyScalar(e*5+(apres?.8*charge*vac:.25*etape(...Q.aigrette,X)));jourGrains(mix(1,.12,noir),mix(1,.42,noir))
   const vent=etape(...Q.vent,X)*(1-(geste?.94:.75)*tait)*(1-.8*etape(...Q.retombe,X));if(p.vent9){p.vent9[0]=.34*vent+(apres?.95*Math.exp(-w*2.6):0);p.vent9[1]=.55*vent*sin(X*2.3+1);p.vent9[2]=1+2.2*vent;p.cime9=[.42*vent*(1+.35*sin(X*7.1)+.2*sin(X*13))+(apres?.55*Math.exp(-w*3)*cos(w*11):0),.16*vent*sin(X*4.3+1)]}chevelure.vent=S.crins9+2.6*vent;poudre.u.uVentP.value.set(1.6+3.4*vent,0,-.7-1.8*vent);rafale.value.set(S.x,S.z,apres?w*26:30,apres?1.15*Math.exp(-w*1.6):.16*vent)
   poudre.u.uLieu.value.set(S.x-s0*1.5,S.sol,S.z-c0*1.5);poudre.u.uPluie.value=.85*etape(Q.pluie[0],Q.pluie[1],X)*(1-etape(Q.pluie[2],Q.pluie[3],X))
   if(apres)clameur(1.5);else clameur(.25);tribunes.chut=apres?0:etape(Q.foule[2],Q.foule[3],X);leve9.value=.9*etape(Q.foule[0],Q.foule[1],X)*(1-etape(.2,.7,u))
   S.passe9('gronde',Q.sons.gronde[0],()=>{O.jouer('gronde',{gain:.85});foley(180,520,.9,.18)});S.passe9('vent',Q.sons.vent,()=>{foley(420,1100,1.1,.2);foley(900,300,.9,.1)});S.passe9('gronde2',Q.sons.gronde[1],()=>O.jouer('gronde',{gain:.55,vitesse:1.35}));S.passe9('gresille',Q.sons.gresille[0],()=>{S.gres=O.jouer('gresille',{gain:.34,vitesse:Q.sons.gresille[1]})});if(!geste)S.passe9('monte',Q.sons.monte,()=>{tone(70,420,.42,'sawtooth',.03);tone(1400,3900,.4,'sine',.018)})
   S.une('tait',Q.silence,()=>geste?O.taire(.16):S.gres?.taire(.03))
   S.une('foudre',FOUDRE,()=>{
    O.jouer('tonnerre',{gain:.95});O.jouer('zap',{gain:.6});boum(52,.6,1.1);tone(2600,240,.22,'sawtooth',.05);secousse(2.1);cheer(1.7);if(typeof cohue==='object'&&cohue.saut)Object.assign(cohue.saut,{t,f:1,h:S.h});p.gaze?.(0xcdeaff)
    trace.poser(0,S.x,S.z,S.h);onde(S.x,S.z,4.2,.9);onde(S.x,S.z,2,.8)
    S.murs=[];if(geste)for(const a9 of trace.rayons){const h=S.h+a9,x9=sin(h),z9=cos(h);for(let r=.7;r<trace.rayon*.97;r+=.06)if(level(S.x+x9*r,S.z+z9*r)>S.sol+.4){S.murs.push([S.x+x9*(r-.09),S.z+z9*(r-.09),-z9,x9,1-r/trace.rayon]);break}}
    jette(6,S.x+s0*1.1,S.sol+1.5,S.z+c0*1.1,0,0,0,6.2,.30,0x9cc6ff,{w:doux?.3:.95});jette(8,q.x,q.y,q.z,0,0,0,2.6,.26,0xd6e8ff,{w:.9})
    for(let i=0;i<64;i++){const h=alea(tau),v=alea(1.5,7);jette(2,q.x,q.y-.05,q.z,sin(h)*v,alea(-1.5,5.5),cos(h)*v,alea(.012,.024),alea(.5,1.25),i%3?0x9cc8ff:0xffd9a0,{w:S.sol})}
    for(let i=0;i<70;i++){const h=alea(tau),v=alea(2,6.5);jette(2,S.x+sin(h)*.3,S.sol+.08,S.z+cos(h)*.3,sin(h)*v,alea(1.5,5.5),cos(h)*v,alea(.014,.028),alea(.6,1.5),i%4?0xffb060:0xdcebff,{w:S.sol})}
    for(let i=0;i<60;i++){const h=alea(tau),v=alea(1.2,4.6);jette(5,S.x+sin(h)*.4,S.sol+.05,S.z+cos(h)*.4,sin(h)*v,alea(2,6),cos(h)*v,alea(.007,.020),alea(.9,1.7),i%3?0xc79a62:0x7a5f45,{w:S.sol})}
    for(let i=0;i<26;i++){const h=i/26*tau+alea(.2),v=alea(3,6.4);jette(4,S.x+sin(h)*.5,S.sol+.22,S.z+cos(h)*.5,sin(h)*v,alea(.1,.7),cos(h)*v,alea(.5,.85),alea(.9,1.5),0xb99a78,{w:.62,p:.25})}})
   Q.eclats.forEach(([x],i)=>{if(i&&!doux)S.une('retour'+i,FOUDRE+x,()=>{secousse(1.1-.3*i);O.jouer('zap',{gain:.4,vitesse:.8+.3*i});if(i===2)O.jouer('gronde',{gain:.7,vitesse:.9});for(let j=0;j<22;j++){const h=alea(tau),v=alea(1,5);jette(2,q.x,q.y,q.z,sin(h)*v,alea(-1,4),cos(h)*v,alea(.010,.02),alea(.4,.9),0xa8ceff,{w:S.sol})}})})
   const m=eclairs.m;if(m){const avant=!apres&&X>Q.traceur[0]?etape(...Q.traceur,X):0,v=e>.03||avant>0;m.visible=v&&!(doux&&k9>0);if(v){m.position.copy(q);const M9=eclairs.morceaux[apres?max(0,k9):0];m.geometry.setDrawRange(M9[0],M9[1]);const u9=m.material.uniforms;u9.uForce.value=apres?min(1.5,e*1.7)*(neg?1.35:1):.17*avant*(.6+.4*sin(X*140));u9.uFront.value=apres?-1:42*(1-avant)**1.6}}
   S.arc-=d*mix(1,r9,.72);const reveil=apres||X>Q.aigrette[0];if(reveil&&S.arc<=0){
    S.arc=doux?.11:.042;arcs.vide();const am=arcs.m?.material.uniforms,tard=X>Q.fils[1]
    if(!apres){const k=etape(...Q.aigrette,X),n=2+floor(5*k);for(let i=0;i<n;i++){const h=alea(tau),l=alea(.18,.5+.5*k);arcs.fendre([tip,[tip[0]+sin(h)*l*.7,tip[1]+l,tip[2]+cos(h)*l*.7]],monde9,{large:.036,force:.8*k,ecart:.18,fin:.1,lon:.45})}if(k>.3)for(let i=0;i<2;i++){const s1=alea(.1,.6),b=bout(p,s1),b1=bout(p,s1+.3);arcs.tirer([b.x,b.y,b.z],[b1.x,b1.y,b1.z],{large:.045,force:.5*k,ecart:.16})}}
    else{const k=Math.exp(-w*(geste?.60:.75))*(1-.45*etape(Q.jour[0]+.19,Q.jour[1]-.12,X)),n=ceil((tard?7:13)*k),fil=tard?.45:X>Q.fils[0]?.7:1
     arcs.courir(p,S,n,.052*fil,.7+.6*k)
     for(let i=0;i<(tard?2:4);i++){const s1=alea(0,.65),s2=min(1,s1+alea(.2,.4)),b=bout(p,s1),b1=bout(p,s2),o=()=>alea(-.09,.09);arcs.tirer([b.x+o(),b.y+o(),b.z+o()],[b1.x+o(),b1.y+o(),b1.z+o()],{large:.065*fil,force:.6+.5*k,ecart:.12})}
     if(X<FACE)for(let i=0;i<(X>HAUTE?7:4);i++){const h=S.h+trace.rayons[floor(alea(9))]+alea(-.1,.1);if(X<HAUTE&&sin(h)*(camera.position.x-S.x)+cos(h)*(camera.position.z-S.z)>.1*hypot(camera.position.x-S.x,camera.position.z-S.z))continue;const r0=alea(.3,1.1),r1=r0+alea(.5,1.1);arcs.fendre([[S.x+sin(h)*r0,S.sol+.04,S.z+cos(h)*r0],[S.x+sin(h+.08)*(r0+r1)/2,S.sol+alea(.08,.34),S.z+cos(h+.08)*(r0+r1)/2],[S.x+sin(h+.15)*r1,S.sol+.04,S.z+cos(h+.15)*r1]],monde9,{large:.056,force:.9*k,niveaux:3,ecart:.15,lon:.4,fin:.35})}
     if(X<FACE&&!doux)for(const [x9,z9,u9,v9,f9] of S.murs||[])if(Math.random()<.75){const s9=alea(-.30,.30),H=alea(.40,.85)*(.7+f9);arcs.fendre([[x9,S.sol+.03,z9],[x9+u9*s9*.4,S.sol+H*.5,z9+v9*s9*.4],[x9+u9*s9,S.sol+H,z9+v9*s9]],monde9,{large:.050,force:.85*k,niveaux:3,ecart:.17,lon:.45,fin:.25})}
     if(X>JET&&X<JET+.36)arcs.jaillir(p,S,etape(JET-.03,JET+.06,X),1.25*(1-etape(JET+.16,JET+.36,X)))}
    if(am)am.uForce.value=1}else if(!reveil)arcs.vide()
   S.une('jet',JET,()=>{O.jouer('zap',{gain:.75,vitesse:1.25});foley(3800,600,.3,.4);secousse(.7);jette(8,q.x,q.y,q.z,0,0,0,geste?.85:1.5,.3,0xcfe4ff,{w:geste?.6:.8});if(geste)for(const f of [-1,1]){p.head.localToWorld(w9.set(f*.15,.02,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.24,.5,0xe6f1ff,{w:.9})}cheer(1.2)})
   if(apres){const f=etape(0,.34,u),c=clamp(1.02-u*Q.verre);trace.u.uFront.value=f;trace.u.uChaud.value=c;trace.u.uLueur.value.set(.25,.4,.8).multiplyScalar(e*.8);verre.u.uChaud.value=c;verre.dresser(S.x,S.z,S.h)
    S.fume=(S.fume||0)+d*26*r9;while(S.fume>1){S.fume--;const h=S.h+trace.rayons[floor(alea(9))],r=alea(.2,2.1);jette(4,S.x+sin(h)*r,S.sol+.08,S.z+cos(h)*r,alea(-.1,.1),alea(.2,.5),alea(-.1,.1),alea(.22,.42),alea(1.1,1.9),0xa9adba,{w:.34,p:.55})}
    S.fla=(S.fla||0)+d*(geste?34:64)*r9*etape(.03,.2,u)*(1-etape(...Q.flammes,X));while(S.fla>1){S.fla--;const h=S.h+trace.rayons[floor(alea(9))]+alea(-.09,.09),r=.35+1.75*Math.random()**.8,l=(geste?alea(.13,.33):alea(.20,.50))*(1.15-.26*r);jette(9,S.x+sin(h)*r,S.sol+.01,S.z+cos(h)*r,0,0,0,l,alea(.45,.95),0xffffff,{w:.95})}
    if(X<Q.fils[1])for(let i=0;i<2;i++){const b=bout(p,alea());if(Math.random()<.6*r9)jette(2,b.x,b.y,b.z,alea(-1,1),alea(-.5,1.6),alea(-1,1),alea(.008,.015),alea(.25,.6),0x9fcaff,{w:S.sol})}
    if(p.armed&&(S.lu=(S.lu||0)-d*r9)<0){S.lu=.06;const b=bout(p,.62);jette(6,b.x,b.y,b.z,0,0,0,.95,.14,0x3f7cff,{w:.42*vac});p.head.localToWorld(w9.set(0,.03,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.46,.12,0x9fd0ff,{w:.5})}}
   rais.poser(0,S.x,S.sol,S.z,S.h+PHI,.42*fin9)
   if(voute.m)voute.m.visible=av>.004;O.pas(p,S,X,d)
  },
  fin(p,S){p.oeil11=undefined;O.fin(p,S)}})
 const PENCHE={axe:[-.12,-.12],hammer:[-.06,-.25]}
 const lever=(p,S,X)=>{
  tenir(p,VOEU,X);{const q=PENCHE[p.weapon],w=q?etape(1.55,1.95,X)*(1-etape(2.55,3.0,X)):0;if(w>0&&p.point){p.point[0]+=q[0]*w;p.point[1]+=q[1]*w}}const m=p.mise9,u=X-GRAND.coup,k=.55*etape(3.05,3.74,X)*(u<0?1:0)+(u>0?Math.exp(-S.suite*1.1):0);if(m){m.b[0]+=.011*k*sin(X*83);m.b[1]+=.008*k*sin(X*97+1);m.a[1]+=.011*k*sin(X*71+2);m.rz=.012*k*sin(X*61)}
  if(p.lids)p.oeil11=u>0?1.15:X<2.18?0:X<2.30?1.9*ease((X-2.18)/.12):1+.9*Math.exp(-(X-2.30)*4)
  S.une('leve',.85,()=>{foley(240,620,1.3,.16);foley(1300,2500,1.0,.05)});S.une('visiere',1.92,()=>{tone(1320,1296,.9,'sine',.05);tone(1980,1950,.7,'sine',.022);foley(2600,900,.16,.10)});S.une('ecu',2.04,()=>boum(96,.14,.28))
  {const k=(X-1.90)/.26;if(k>0&&k<1&&p.armed){const b=bout(p,.14+.86*ease(k));jette(6,b.x,b.y,b.z,0,0,0,.26+.12*k,.075,0xe4edff,{w:.9})}}S.une('pointe',2.15,()=>{const b=bout(p,1);jette(8,b.x,b.y,b.z,0,0,0,.95,.34,0xeaf2ff,{w:.85})})
  S.une('yeux',2.20,()=>{tone(196,392,.5,'sine',.13);tone(587,1175,.45,'sine',.045);p.head.updateWorldMatrix(true,false);for(const f of [-1,1]){p.head.localToWorld(w9.set(f*.15,.02,-.55));jette(6,w9.x,w9.y,w9.z,0,0,0,.62,.55,0xffc870,{w:.75})}})
  S.une('ouvre',2.46,()=>{parade.son.montee(.90,.12);tone(58,174,.9,'sawtooth',.026);foley(500,1500,.7,.16)});S.une('appui',2.88,()=>{boum(78,.20,.34);poussiere(S.x,S.z,{n:9,v:1.5,taille:.30,force:.4,haut:.3,rayon:.34})});S.une('coeur',GRAND.silence+.05,()=>parade.son.coeur(.62))
  S.une('rend',5.74,()=>{foley(2400,380,.26,.26);tone(1320,1290,.7,'sine',.035)})}
 L.foudre={name:'L\u2019orage',price:380,note:'Le ciel se ferme et tourne. La foudre choisit ton arme.',
  ...orage(GRAND,{T:6.84,bref:.2,dit:GRAND.coup+.30,seul:1.9,geste:lever,film:film([0,{}],[6.84,{}]),
   vue(p,S,X){
    const c=S.cote9||0,Q=GRAND;if(X<1.20){const k=mix(X/1.2,ease(X/1.2),.4);return {phi:mix(-.82,-.66,k),D:mix(6.3,5.2,k),y:mix(.18,.24,k),vise:mix(2.30,2.55,k),f:56,cote:c*.3}}
    if(X<2.40){const k=ease((X-1.16)/1.10);return {phi:mix(-.36,-.04,k),D:mix(3.6,3.05,k),y:mix(.55,1.34,k),vise:mix(1.0,1.72,k),f:mix(43,41,k),cote:c*.10}}
    if(X<Q.coup){const k=etape(2.25,3.36,X);return {phi:mix(-.50,-.36,k),D:mix(4.5,3.7,k),y:mix(.30,.16,k),vise:mix(1.8,2.62,k),f:mix(52,60,k),cote:c*.2}}
    if(X<Q.haute){const k=etape(Q.coup,Q.haute,X),r=pulse(X,Q.coup,.02,.12)*(doux?0:1);return {phi:mix(-.58,-.50,k),D:mix(5.9,5.2,k)+.6*r,y:mix(.28,.34,k),vise:mix(2.62,2.40,k),f:mix(57,53,k)+5*r,cote:c*.5}}
    if(X<Q.face){const k=lisse(Q.haute,Q.face,X);return {phi:mix(.14,-.12,k),D:mix(4.5,4.0,k),y:mix(4.5,3.9,k),vise:mix(.55,.62,k),f:mix(50,48,k),cote:c*.42}}
    const j=etape(Q.face-.1,6.1,X);return {phi:mix(-.34,-.48,j),D:mix(4.2,4.7,j),y:mix(.72,.38,j),vise:mix(1.55,1.86,j),f:mix(47,49,j),cote:c*mix(.72,.86,j)}}}),
  court:orage(SERRE,{T:3.6,bref:.7,dit:1.72,seul:.66,
   film:film([0,{w:0}],[.34,{a:[-.68,-.02,-.12],b:[.66,-.06,-.08],l:[-1.15,-.62],c:{rx:-.16,tx:-.34}}],[.62,{}],[1.12,{a:[-.82,.2,.12],b:[.40,1.16,-.1],l:[.03,1.49],c:{rx:.2,tx:.34,bas:.05},s:[-.08,.12,.08,-.16]}],[1.5,{}],[1.55,{c:{rx:.3,tx:.46,bas:.13,py:-.02}}],[2.2,{c:{rx:.22,tx:.3,bas:.07,py:0}}],[2.62,{v:1,a:[-.78,.5,-.02],b:[.30,.46,-.9],l:[-.40,.05],c:{rx:-.2,tx:.12,ry:.12,bas:.18},s:[-.08,-.24,.08,.32]}],[2.98,{}],[3.45,{a:[-.62,.14,-.3],b:[.62,.26,-.42],l:[-.42,.66],c:{rx:0,tx:.02,ry:0,bas:.02},s:[0,-.04,0,.06]}],[3.6,{}]),
   vue(p,S,X){
    const c=S.cote9||0,{coup:FOUDRE,haute:HAUTE,face:FACE}=SERRE;if(X<1.16){const u=X/1.16,k=ease(u);return {phi:mix(-.74,-.56,k),D:mix(5.7,4.7,k),y:mix(.20,.24,k),vise:mix(2.35,2.95,k),f:mix(56,60,k),cote:c*.25}}
    if(X<FOUDRE){const k=etape(1.16,FOUDRE,X);return {phi:mix(-.40,-.34,k),D:mix(3.5,3.15,k),y:.17,vise:mix(2.35,2.55,k),f:mix(60,58,k),cote:c*.18}}
    if(X<HAUTE){const k=etape(FOUDRE,HAUTE,X),r=pulse(X,FOUDRE,.02,.12)*(doux?0:1);return {phi:mix(-.56,-.52,k),D:mix(5.7,5.3,k)+.5*r,y:mix(.28,.34,k),vise:mix(2.62,2.45,k),f:mix(56,54,k)+5*r,cote:c*.5}}
    if(X<FACE){const k=lisse(HAUTE,FACE,X);return {phi:mix(.10,-.10,k),D:mix(4.3,4.0,k),y:mix(4.3,3.9,k),vise:mix(.55,.62,k),f:mix(50,48,k),cote:c*.42}}
    const j=etape(2.86,3.5,X);return {phi:mix(-.42,-.46,j),D:mix(4.5,4.7,j),y:mix(.62,.40,j),vise:mix(1.62,1.92,j),f:mix(48,50,j),cote:c*mix(.72,.86,j)}}})}
 O.outils13={lin,lisse,pulse,cacher,naitre,forger,jourGrains,voile,uT,PREMUL,ruban9,AXE,HZ,secousse,doux,rafale,leve9}
 const traine=O.traine={m:null,u:{uVoile:voile,uT,uForce:{value:0}}}
 naitre(()=>{
  const r=ruban9(8*3+0,[]),I=[],Q=[];let n=0;const L9=[];for(const [x,z,w,f,l] of [[0,0,.95,1,46],[.30,-.22,.26,1.3,24],[-.34,.18,.22,1.2,30]]){const P9=[];for(let i=0;i<8;i++){const u=i/7;P9.push([x*(1+u*1.4),.30+l*u*u,z*(1+u*1.4)])}L9.push([n,P9,w,f]);for(let i=0;i<7;i++){const a=(n+i)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}n+=8}
  for(const [n0,P9,w,f] of L9){poser9(r.B,n0,P9,i=>w*(.62+2.1*i/7),f,0);for(let i=0;i<8;i++)for(const k of [0,1])r.B.tour.array[((n0+i)*2+k)*4+2]=i/7}
  const N=20,M9=6,base=n*2,P9=[...r.B.position.array],V9=[...r.B.avant.array],W9=[...r.B.apres.array],T9=[...r.B.tour.array];for(let j=0;j<=M9;j++)for(let i=0;i<=N;i++){const a=i/N*tau,b=j/M9*1.35,x=sin(b)*sin(a),y=-cos(b),z=sin(b)*cos(a);P9.push(x*.92,y*.92+.62,z*.92);V9.push(x,y,z);W9.push(0,0,0);T9.push(0,0,b/1.35,9);if(i<N&&j<M9){const o=base+j*(N+1)+i;I.push(o,o+1,o+N+1,o+1,o+N+2,o+N+1)}}
  const g=new T.BufferGeometry();for(const [k,d,w] of [['position',P9,3],['avant',V9,3],['apres',W9,3],['tour',T9,4]])g.setAttribute(k,new T.Float32BufferAttribute(d,w));g.setIndex(I)
  traine.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:traine.u,vertexShader:trait.sommet.replace('varying vec4 q;','varying vec4 q;varying float f9;').replace('void main(){','void main(){f9=0.;if(tour.w>5.){vec4 v=modelViewMatrix*vec4(position,1.);vec3 N=normalize(normalMatrix*avant);f9=1.-abs(dot(N,normalize(v.xyz)));q=vec4(position.xz,tour.z,9.);gl_Position=projectionMatrix*v;return;}').replace('q=vec4(tour.x,tour.z,tour.w,tour.y)','q=vec4(tour.x,tour.z,tour.w,0.)'),
   fragmentShader:`varying vec4 q;varying float f9;uniform sampler2D uVoile;uniform float uT,uForce;void main(){vec3 c;float a;if(q.w>5.){float n=texture2D(uVoile,q.xy*.7+vec2(0.,uT*2.1)).r,m=texture2D(uVoile,q.xy*1.9-uT*1.7).g,k=1.-q.z;a=k*k*(1.05-.35*f9)*(.30+1.9*n*m*1.6)*smoothstep(1.,.30,q.z);c=mix(vec3(1.,.26,.03),vec3(1.,.80,.46),clamp(a*1.3,0.,1.))*a*1.25;a=0.;}
    else{float u=q.y,x=abs(q.x),n=texture2D(uVoile,vec2(q.x*.55+q.z*2.7,u*.9+uT*2.6)).r,m=texture2D(uVoile,vec2(q.x*1.6+q.z,u*2.3+uT*5.1)).g,d=1.-x,f=d*d*(3.-2.*d);a=f*(.30+1.25*n*(.4+m))*(1.-u)*(1.-u)*smoothstep(0.,.035,u);float coeur=smoothstep(.42,.05,x)*(1.-u)*(1.-u)*(1.-u);c=mix(vec3(.78,.60,.50),vec3(1.,.50,.14),smoothstep(.85,.10,u))*a+vec3(1.,.90,.66)*coeur*(.6+.7*n)*1.15;a*=.45*smoothstep(.1,.6,u);}
    gl_FragColor=vec4(linearToOutputTexel(vec4(c*uForce,1.)).rgb,a*uForce);}`})));traine.m.renderOrder=6})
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
 const blocs=O.blocs={m:null,dalles:22,vols:44,L:[]}
 naitre(()=>{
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
 const ombre9=O.ombre={m:null,u:{uNet:{value:0},uNoirO:{value:0}}}
 naitre(()=>{ombre9.m=cacher(new T.Mesh(new T.CircleGeometry(1,40).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:ombre9.u,vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform float uNet,uNoirO;void main(){float a=atan(q.x,q.y),r=length(q)*(1.+.10*sin(a*2.+.6)+.07*sin(a*5.)*uNet),b=mix(.05,.58,uNet);gl_FragColor=vec4(.10,.045,.05,smoothstep(1.,b,r)*uNoirO);}'})));ombre9.m.renderOrder=1})
 forger('chute',1.15,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),c=.03+.30*v*v;a+=(w-a)*c;b+=(a-b)*c;return (b*2.6*(1+.3*sin(u*71))+.16*sin(i*tau/HZ*(1500-820*v)+3*sin(u*39)))*v**1.7}})
 forger('impact',2.6,(x,n,h)=>{let a=0,b=0,c=0,k=0,f=.1,q=0;return (i,u)=>{const w=h();a+=(w-a)*.05;b+=(a-b)*.05;c+=(w-c)*.25;q+=tau*(34+120*Math.exp(-u*16))/HZ;if(h()>.9994-.0009*Math.exp(-(u-.7)*(u-.7)*3)){k=.3+.5*abs(h());f=.012+.03*abs(h())}k*=1-f;return sin(q)*Math.exp(-u*4.2)*1.5+b*Math.exp(-u*3.4)*13+c*Math.exp(-u*7)*.9+a*.75*Math.exp(-u*1.5)*min(1,u*6)+(w-c)*k*.6*min(1,u*3)}},3)
 const NUAGE=64
 const CHUTES={
  serre:{ombre:[0,.30],regards:[.04,.34],leve:[.44,.65],parait:.30,tait:null,coup:1.08,lent:[.30,0,.001,.5,1.32],creux:[.12,1.0],pieds:[.98,1.95],claque:[2.25,2.5,2.6],rais:[2.4,3.1],releve:2.12,cape:2.56,arme:2.72,eclat:2.9,sons:{chute:[.08,1.12],oh:.2},fin:3.5},
  grand:{ombre:[.12,.95],regards:[.35,1.30],leve:[1.06,1.62],parait:1.28,creve:1.79,vol:[[1.28,120],[1.62,84],[1.98,40],[2.24,5.6],[2.36,2.5],[2.77,1.45],[2.84,0]],tait:[2.20,2.36],coup:2.84,lent:[.12,.08,.20,.82,1.75],creux:[.16,1.35],pieds:[1.40,2.85],claque:[5.02,5.22,5.36],rais:[5.16,6.5],releve:4.32,cape:5.10,arme:5.26,eclat:5.58,sons:{chute:[1.26,.98],oh:.62},fin:6.96}}
 const FOND={noms:['rx','ry','tx','ty','bas','pz'],
  b:[[2.1,.80,.90,.12],[2.36,.78,.88,.18],[2.78,.80,.80,.24],[2.84,.78,.50,.26],[2.94,.78,.42,.28],[3.14,.78,.50,.26],[4.28,.78,.50,.26],[4.72,.78,.22,.06],[5.14,.70,.04,-.18],[5.62,.62,.50,-.42]],
  a:[[2.1,-1.02,.50,.10],[2.36,-1.02,.52,.06],[2.76,-.76,.48,-.32],[2.84,-.17,.61,-.62],[2.94,-.17,.64,-.63],[3.14,-.17,.61,-.61],[4.3,-.17,.61,-.61],[4.76,-.50,.30,-.48],[5.18,-.66,.16,-.28],[5.66,-.70,.24,-.24]],
  l:[[2.1,-.6,1.1],[2.4,-.7,1.16],[2.84,-2.1,.55],[2.94,-2.14,.44],[3.14,-2.1,.55],[4.28,-2.1,.55],[5.14,-1.06,-.40],[5.66,-.06,1.42]],
  c:[[2.1,-.10,0,-.34,0,0,0],[2.36,-.02,0,-.38,0,0,0],[2.76,.12,.04,-.30,0,0,0],[2.84,-.50,-.06,-.26,0,.385,0],[2.94,-.56,-.06,-.32,0,.42,0],[3.14,-.50,-.06,-.26,0,.385,0],[3.76,-.50,-.06,-.26,0,.385,0],[4.16,-.44,-.06,.30,.10,.38,0],[4.34,-.44,-.06,.30,.10,.38,0],[4.7,-.36,-.03,.22,.08,.27,-.04],[5.14,.01,0,.03,.04,.03,0],[5.5,.13,0,.15,.04,0,0],[5.76,.09,0,.10,.06,.01,0]],
  s:[[0,-.02,-.10,.02,.14],[2.76,-.10,-.30,.10,.34],[4.82,-.07,-.06,.07,.14]]}
 const tomber=(p,S,X)=>{
  tenir(p,FOND,X);const Q=CHUTES.grand,u=X-Q.coup;if(p.weapon==='axe'&&p.mise9){const w=etape(5.15,5.6,X);p.mise9.b[0]+=.07*w;if(p.point)p.point[0]-=.35*w}
  if(p.lids)p.oeil11=u<0?1:X<3.96?0:X<4.08?1.8*ease((X-3.96)/.12):1+.8*Math.exp(-(X-4.08)*4)
  S.une('air',.05,()=>foley(700,1150,1.2,.07));S.une('coeur',2.42,()=>parade.son.coeur(.6));S.une('coeur2',3.42,()=>parade.son.coeur(.5));S.une('yeux',3.98,()=>{tone(196,392,.5,'sine',.12);tone(587,1175,.45,'sine',.04)});S.une('genou',4.68,()=>{boum(70,.24,.36);foley(1300,300,.22,.2);poussiere(S.x,S.z,{n:8,v:1.2,taille:.30,force:.4,haut:.25,rayon:.4})})}
 const chute9=(Q,{T,bref,dit,seul,film,geste})=>({T,bref,dit,seul,film,Q,
  debut(p,S){O.debut(p,S);S.suite=0;p.floor=S.sol+70;if(couronne.m){couronne.m.position.set(S.x,S.sol,S.z);couronne.m.rotation.y=alea(tau)}blocs.L=[];if(ombre9.m){ombre9.m.position.set(S.x,S.sol+.024,S.z);ombre9.m.rotation.y=S.h}},
  pas(p,S,X,d){
   const F=S.feu9,q=clamp(X/Q.coup),apres=X>=Q.coup,u=X-Q.coup,vol=apres?0:Q.vol?piste(Q.vol,X)[0]:70*(1-q**1.55),tait=Q.tait?etape(...Q.tait,X)*(apres?0:1):0;geste?.(p,S,X,d)
   {const [v,a0,a1,b0,b1]=Q.lent;O.rythme=apres?mix(mix(1.15,v,etape(a0,a1,u)),1,etape(b0,b1,u)):mix(1,.12,tait)}if(!geste&&apres)O.rythme=mix(Q.lent[0],1,etape(Q.lent[3],Q.lent[4],u));if(apres)S.suite+=d*O.rythme;if(geste)S.lent=apres?max(.22,min(1,O.rythme)):mix(1,.30,tait);const w=geste?S.suite:max(0,u)
   p.floor=S.sol+vol;p.root.visible=X>Q.parait;p.shadow.visible=apres
   const k=etape(-.02,.04,u),e=apres?Math.exp(-u*7):0;Object.assign(F,{hemi:mix(.86,.92,k)*(1-.22*tait),soleil:(1.12+.25*e)*(1-.30*tait),froid:.9,teinte:0,expo:1.02+.10*e*(doux?.3:1),reflet:1,roulis:X>Q.parait+.32&&!apres?.05*sin(X*31)*q*(1-tait):(apres?.03*e*sin(X*70):0)})
   F.lampes=[apres?[S.x-.9*sin(S.h),S.sol+.5,S.z-.9*cos(S.h),0xffa860,9*e,7]:[p.x,p.floor-.3,p.z,0xff9a4a,3.5*q,5]]
   poudre.u.uLampe.value.set(S.x,S.sol+.4,S.z,.5);poudre.u.uLampeC.value.set(1.4,.75,.35).multiplyScalar(1.6*e);jourGrains(1.25,.85);poudre.u.uVentP.value.set(1.5,0,-.6)
   if(geste&&!apres){
    const la=S.sol+NUAGE;if(vol>4){poudre.u.uLampe.value.set(p.x,max(la-3,p.floor),p.z,.006);poudre.u.uLampeC.value.set(2.3,1.35,.55).multiplyScalar(etape(Q.parait,Q.parait+.3,X)*(1-etape(Q.creve+.10,Q.creve+.42,X)))}
    if(!S.nue16&&X>.5){const W=poudre,L=S.nue16=[];for(let i=0;i<54;i++){const c9=i<20,h=c9?i*2.399:i*2.399+alea(.5),r=c9?6.5*sqrt(i/20):mix(8,25,sqrt((i-20)/33))+alea(-1,1);if(c9&&W.A)L.push((W.fixes+W.libre)*4);jette(4,S.x+sin(h)*r,la+(c9?alea(-.8,.8):alea(-2.6,2.2)),S.z+cos(h)*r*.8,alea(-.4,.4),0,alea(-.4,.4),c9?alea(7,8.5):alea(8,12),c9?7:6.4,0xffffff,{w:1,p:0,dans:-.45,ton:1.3})}}
    S.une('creve',Q.creve,()=>{const W=poudre;if(W.A&&S.nue16){for(const i of S.nue16)W.A[0].array[i+3]=1e6;W.sale=true}jette(6,p.x,la,p.z,0,0,0,15,.34,0xffe2b0,{w:.9});foley(420,1500,.45,.22);foley(1800,300,.35,.12);for(let i=0;i<30;i++){const h=i/30*tau+alea(.2),v=alea(15,34);jette(4,p.x+sin(h)*2.2,la+alea(-1,1),p.z+cos(h)*2.2,sin(h)*v,alea(-7,2),cos(h)*v,alea(2.6,4.4),alea(.9,1.5),0xffffff,{w:.85,p:0,ton:1.2})}for(let i=0;i<14;i++)jette(4,p.x+alea(-1.2,1.2),la-alea(1,3),p.z+alea(-1.2,1.2),alea(-2,2),-alea(18,46),alea(-2,2),alea(1.6,2.8),alea(.5,.9),0xffffff,{w:.7,p:0,ton:1.2})})}
   if(p.vent9){const claque=.62*etape(Q.claque[0],Q.claque[1],X)*Math.exp(-max(0,X-Q.claque[2])*.8);p.vent9[0]=apres?1.15*Math.exp(-w*1.5)+.16+claque:1.25;p.vent9[1]=apres?.35*sin(X*2.4):.3*sin(X*19);p.vent9[2]=apres?1+2.2*Math.exp(-w*1.2)+1.6*claque:3.2;chevelure.vent=S.crins9+(apres?1.6*Math.exp(-w)+claque:3);p.cime9=apres?[.50*Math.exp(-w*2.4)*cos(w*9)+.30*claque*(1+.4*sin(X*8)),.10*claque*sin(X*5)]:[-.42*(1-.5*tait),.08*sin(X*23)*(1-tait)]}
   leve9.value=apres?1-etape(0,.35,u):etape(...Q.regards,X);tribunes.chut=geste?X<Q.arme?1:0:apres?0:1;clameur(geste?X<Q.arme?.15:1.7:apres?1.5:.2);rafale.value.set(S.x,S.z,apres?w*24:-9,apres?1.35*Math.exp(-w*1.5):0)
   S.passe9('chute',Q.sons.chute[0],()=>{S.sif=O.jouer('chute',{gain:.8,vitesse:Q.sons.chute[1]})});S.passe9('oh',Q.sons.oh,()=>{foley(500,900,.5,.12)});if(Q.tait)S.une('tait',Q.tait[0]+.04,()=>S.sif?.taire(.12))
   if(ombre9.m){ombre9.m.visible=!apres;const s=mix(.50,1.65,q**.8);ombre9.m.scale.set(s,1,s*.86);ombre9.u.uNet.value=q;ombre9.u.uNoirO.value=.86*etape(...Q.ombre,X)}
   if(!apres){S.fr=(S.fr||0)+d*(20+150*q*q)*(1+2.2*tait);while(S.fr>1){S.fr--;const h=alea(tau),r=alea(.2,2.4),v=alea(.2,1.6)*q*(1+tait);jette(5,S.x+sin(h)*r,S.sol+.02,S.z+cos(h)*r,sin(h)*v,alea(.3,1.8)*q,cos(h)*v,alea(.008,.02),alea(.25,.5),0xc99c64,{w:S.sol});if(X>Q.parait+.3&&Math.random()<.16)jette(4,S.x+sin(h)*r,S.sol+.1,S.z+cos(h)*r,sin(h)*2.6*q,.1,cos(h)*2.6*q,alea(.16,.3),alea(.3,.5),0xd9b888,{w:.30,p:.2})}}
   if(traine.m){const f=apres?(doux?.35:.8)*Math.exp(-u*11):etape(Q.parait,Q.parait+.30,X)*(1-.62*tait*(1-etape(Q.coup-.07,Q.coup,X)));traine.m.visible=X>Q.parait&&f>.02;traine.m.position.set(p.x,p.floor,p.z);traine.m.scale.set(1.15,1.05,1.15);traine.u.uForce.value=f}
   if(!apres&&X>Q.parait+.04){S.va=(S.va||0)+d*170*(1-.8*tait);while(S.va>1){S.va--;jette(4,p.x+alea(-.35,.35),p.floor+1.3+alea(0,100*d*(1-tait)),p.z+alea(-.35,.35),alea(-.4,.4),alea(-1.5,.3),alea(-.4,.4),alea(.5,1.05),alea(.8,1.4),0xf2e6d2,{w:.42,p:.08})}}
   if(!apres&&X>Q.parait&&vol>5&&(S.et=(S.et||0)-d)<0){S.et=.05;jette(8,p.x,p.floor+.4,p.z,0,0,0,geste?mix(1.6,5.2,clamp(vol/90)):mix(4.2,1.8,q),.09,0xfff0d0,{w:.55*(1-q*.4)})}
   S.une('choc',Q.coup,()=>{
    S.sif?.taire(.05);O.jouer('impact',{gain:1});boum(44,.6,1.0);foley(1800,240,.5,.35);secousse(2.4);if(typeof cohue==='object'&&cohue.saut)Object.assign(cohue.saut,{t,f:1,h:S.h});if(!geste){cheer(1.9);tribunes.ola.prete=0;tribunes.lancerOla?.()}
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
   const c=S.cote9||0,PH=-.24,o={x:S.x,z:S.z,h:S.h,floor:S.sol},u=X-Q.coup,recul9=geste?7.3:8.1,loin=recul9/(1+.56*clamp((1.2-camera.aspect)/.75));if(u<0){
    const k=ease(X/Q.coup),D=mix(4.5,min(recul9,loin),k),y=mix(1.45,.42,k),leve=max(Q.leve[0],S.t0+.26),m=etape(leve,leve+Q.leve[1]-Q.leve[0],X),pend=Q.tait?etape(Q.tait[0]-.02,Q.tait[1]+.06,X):0,bas=atan2(.98-y,D),haut=atan2(1.05-y+(p.floor-S.sol)*mix(mix(1.05,1,k),.40,pend),D),v=mix(bas,haut,m),r=P.cadre(o,{phi:PH,D,y,vise:1,f:mix(mix(46,38,m),mix(47,52,pend),ease(Q.tait?lisse(Q.tait[0]-.14,Q.tait[0]+.06,X):lisse(Q.coup-.28,Q.coup-.08,X))),cote:c*.35});return {oeil:r.p,but:[r.c[0],S.sol+y+Math.tan(v)*hypot(r.c[0]-r.p[0],r.c[2]-r.p[2]),r.c[2]],f:r.f}}
   const k=etape(...Q.creux,u),j=etape(...Q.pieds,u),r=pulse(u,0,.02,.14)*(doux?0:1);return {phi:mix(mix(PH,-.44,k),-.38,j),D:mix(mix(min(recul9,loin),5.7,k),5.0,j)+.7*r,y:mix(mix(.42,2.05,k),.44,j),vise:mix(mix(1.05,.66,k),1.50,j),f:mix(mix(Q.tait?mix(52,47,etape(0,.3,u)):47,46,k),43,j)+7*r,cote:c*mix(.35,.95,max(k*.7,j))}},
  fin(p,S){p.oeil11=undefined;p.root.visible=true;p.shadow.visible=true;for(const m of [traine.m,couronne.m,ombre9.m])if(m)m.visible=false;O.fin(p,S)}})
 L.ciel={name:'Tombé du ciel',price:320,note:'Ton ombre d\u2019abord. Puis toi, et la lice se soulève.',
  ...chute9(CHUTES.grand,{T:6.84,bref:.2,dit:CHUTES.grand.coup+.42,seul:1.0,geste:tomber,film:film([0,{}],[6.84,{}])}),
  court:chute9(CHUTES.serre,{T:3.4,bref:.34,dit:1.42,seul:.20,
   film:film([0,{a:[-.80,.86,.16],b:[.80,.90,.12],l:[-.6,1.1],c:{rx:-.10,tx:-.34},s:[-.02,-.10,.02,.14]}],[.96,{a:[-.86,.72,.24],b:[.40,.20,-.46],l:[-1.6,.35],c:{rx:-.24,tx:-.30}}],[1.08,{v:1,a:[-.80,.46,.34],b:[.24,-.17,-.60],l:[-2.05,.10],c:{bas:.385,rx:-.56,tx:-.34,ry:-.08},s:[-.10,-.30,.10,.34]}],[1.92,{c:{tx:-.30}}],[2.12,{c:{tx:.26}}],[2.52,{a:[-.66,.16,-.22],b:[.66,.12,-.26],l:[-.95,-.30],c:{bas:.03,rx:.04,tx:.02,ry:0},s:[-.05,-.06,.05,.12]}],[2.88,{a:[-.74,.30,-.06],b:[.50,.96,-.28],l:[.06,1.36],c:{rx:.10,tx:.12,bas:0}}],[3.4,{}])})}
}
//@@ reveils.js
'use strict'
const reveils={}
{
 let O11=null
 const R9=reveils,A=apparat,L=entrees9,{film,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}=A.outils
 R9.ralenti=(K,fin=6)=>{const n=fin*120,Q=new Float32Array(n+1);for(let i=1;i<=n;i++){const x=(i-.5)/120;let k=0;while(k<K.length-2&&x>K[k+1][0])k++;const [x0,v0]=K[k],[x1,v1]=K[k+1];Q[i]=Q[i-1]+mix(v0,v1,ease((x-x0)/max(1e-4,x1-x0)))/120}return x=>{if(x<=0)return x*K[0][1];const u=min(n-1e-3,x*120),i=floor(u);return mix(Q[i],Q[i+1],u-i)}}
 R9.la=(S,s,f,y=0)=>[S.x-f*sin(S.h)+s*cos(S.h),S.sol+y,S.z-f*cos(S.h)-s*sin(S.h)]
 R9.vues=(...K)=>(p,S,X)=>{
  let i=0;while(i<K.length-1&&X>=K[i][0])i++;const de=i?K[i-1][0]:0,v=K[i][1](clamp((X-de)/(K[i][0]-de)),X,p,S);if(!v.de)return v
  const haut=clamp((1.2-camera.aspect)/.75),k=1+(v.large??.42)*haut,[s,f,y]=v.de,[s1,f1,y1]=v.a,c=(v.cote||0)*(1-haut),L9=hypot(s-s1,f-f1)||1,o=R9.la(S,mix(s1,s,k),mix(f1,f,k),mix(y1,y,k)),d=R9.la(S,s1-c*(f-f1)/L9,f1+c*(s-s1)/L9,y1)
  return {oeil:o,but:d,f:v.f}
 }
 R9.oeil=V();R9.cadrer=(S,r)=>{const q=r.oeil?{p:r.oeil,c:r.but}:presente.cadre({x:S.x,z:S.z,h:S.h,floor:S.sol},{cote:S.cote9??-.6,...r});R9.oeil.set(...q.p);return q}
 let veille=null;const lampe=(p,k)=>k?b!==p&&b.root.visible?b.accents.lamp:(veille??=world.children.filter(o=>o.isPointLight))[0]:p.accents.lamp
 R9.eclaire=(p,S,k,couleur,force,s,f,y,portee=5)=>{const l=lampe(p,k);if(!l)return;const q=R9.la(S,s,f,y);l.color.setHex(couleur);l.intensity=force;l.distance=portee;l.position.set(...q);if(l.parent!==world){l.parent.updateWorldMatrix(true,false);l.parent.worldToLocal(l.position)}S.lampes=1}
 R9.eteint=(p,S)=>{if(!S.lampes)return;for(const k of [0,1]){const l=lampe(p,k);if(!l)continue;l.intensity=0;if(l.parent===world){l.color.setHex(0);l.distance=1;l.position.set(0,0,0)}else{l.color.setHex(0xffad33);l.distance=3.8;l.position.set(0,1,-1.03)}}}
 const doux=typeof gentle!=='undefined'&&!!gentle
 R9.doux=doux;R9.lune=(n,j)=>{A.nuit=n;A.jour=doux?min(j,1.04):j};R9.secoue=v=>secousse(doux?0:v)
 const rais={value:0},teinteR={value:new T.Color(1,.8,.5)},heure={value:0}
 if(riche)coulisses.file.push(()=>{
  const g=new T.BufferGeometry(),n=6,P=new Float32Array(n*12),U=[],I=[];for(let i=0;i<n;i++){U.push(0,0,1,0,1,1,0,1);const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=R9.rayons=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false,uniforms:{uVoile:ciel.commun.uVoile,t9:heure,force:rais,teinte:teinteR},vertexShader:'varying vec2 q;varying vec3 l;varying float z;void main(){q=uv;l=position;vec4 v=modelViewMatrix*vec4(position,1.);z=-v.z;gl_Position=projectionMatrix*v;}',
   fragmentShader:'varying vec2 q;varying vec3 l;varying float z;uniform sampler2D uVoile;uniform float t9,force;uniform vec3 teinte;void main(){float n=texture2D(uVoile,vec2(l.x*.10+l.z*.08+t9*.02,l.y*.13-t9*.03)).r,r=texture2D(uVoile,vec2(q.x*.30+l.x*.02,.37+t9*.004)).r;float a=smoothstep(0.,.35,q.x)*smoothstep(1.,.65,q.x)*smoothstep(1.,.35,q.y)*smoothstep(0.,.22,q.y)*(.35+.9*n)*smoothstep(.28,.66,r)*smoothstep(.4,1.6,z);gl_FragColor=vec4(teinte*a*force,1.);}'}));m.frustumCulled=false;m.renderOrder=5;m.visible=false;world.add(m)})
 R9.rayonne=(S,K,force,couleur=0xffc878)=>{const m=R9.rayons;if(!m)return;m.visible=force>.004;if(!m.visible)return;rais.value=force;teinteR.value.setHex(couleur);heure.value=t%3600;const P=m.geometry.attributes.position.array,o=R9.oeil;P.fill(0);K.slice(0,6).forEach(([h,d,l0,l1],i)=>{const a=R9.la(S,...h),b9=R9.la(S,...d),v=V(b9[0]-a[0],b9[1]-a[1],b9[2]-a[2]),w=V(o.x-a[0],o.y-a[1],o.z-a[2]).cross(v).normalize();[[a,-l0],[a,l0],[b9,l1],[b9,-l1]].forEach(([q,l],j)=>{P[i*12+j*3]=q[0]+w.x*l;P[i*12+j*3+1]=q[1]+w.y*l;P[i*12+j*3+2]=q[2]+w.z*l})});m.geometry.attributes.position.needsUpdate=true}
 const ombreux=new T.MeshLambertMaterial({color:0x06070c,side:T.DoubleSide})
 R9.noircir=(p,S)=>{const u=p.cloak.userData;S.pal=u.palette.map(v=>v.clone());S.motif=u.motif.value;u.palette.forEach(v=>v.set(.0035,.0045,.010,.06));u.motif.value=0;S.mats=[];p.cape.traverse(m=>{if(m.isMesh&&m.visible){S.mats.push([m,m.material]);m.material=ombreux}})}
 R9.eclaircir=(p,S)=>{if(!S.pal)return;const u=p.cloak.userData;u.palette.forEach((v,i)=>v.copy(S.pal[i]));u.motif.value=S.motif;S.pal=null;for(const [m,q] of S.mats)m.material=q;S.mats=[]}
 R9.cache=(p,oui)=>{p.root.visible=!oui;p.shadow.visible=true;p.shadow.scale.setScalar(oui?.001:1)}
 {const {mouler,mode,souffle,masse,al,chance,F}=grenier,tirer=(k,e=.5)=>k*al(1-e,1+e)
  mouler('croa',.44,.085,4,x=>{const n=floor(al(.27,.36)*F),f0=al(318,372),r=al(60,74),K=[.5,.9,1,.85,.62,.45,.32,.2];let p=0;for(let i=0;i<n;i++){const u=i/n;p+=tau*f0*(1+.17*sin(PI*u)-.14*u)/F;let y=0;for(let k=0;k<8;k++)y+=K[k]*sin((k+1)*p+k*k*.3);x[i]+=min(1,u*16)*Math.pow(1-u,.6)*(.34+.66*(.5+.5*sin(tau*r*i/F+.7*sin(p*.5))))*y*.24}souffle(x,0,{a:.012,d:.10,lo:900,hi:3300,k:.7,rude:r})})
  mouler('nuee',1.3,.05,3,x=>{for(let i=0;i<46;i++){const q=al(0,1.12);souffle(x,q,{a:al(.006,.014),d:al(.012,.024),lo:al(160,340),hi:al(900,2100),k:tirer(1)*sin(PI*min(1,.12+q*.8))})}})
  mouler('grondement',1.7,.09,2,x=>{souffle(x,0,{a:.5,d:.32,lo:26,hi:150,k:3.2,rude:11});souffle(x,.1,{a:.4,d:.3,lo:300,hi:1300,k:.35,n:260});masse(x,0,58,40,.5,.8)})
  mouler('fissure',.4,.085,6,x=>{let q=0;for(let i=0,n=3+floor(al(0,3.9));i<n;i++){const b=al(240,620);mode(x,q,b,al(.008,.02),tirer(1));mode(x,q,b*al(2.3,3.4),al(.004,.01),tirer(.8));mode(x,q,al(2200,4200),al(.002,.004),tirer(.5));souffle(x,q,{a:.0003,d:al(.0016,.004),lo:900,hi:7000,k:tirer(2)});q+=al(.006,.034)}souffle(x,.02,{a:.02,d:.06,lo:1400,hi:5200,k:.8,n:420})})
  mouler('eboulis',1.25,.10,3,x=>{masse(x,0,120,52,.09,1.6);souffle(x,0,{a:.002,d:.05,lo:120,hi:2600,k:2.4});for(let i=0;i<44;i++){const q=1.05*al(0,1)**1.7,k=tirer(.8)*(1-q*.7),b=al(300,1500);mode(x,q,b,al(.004,.013),k);mode(x,q,b*al(1.8,2.7),al(.003,.007),k*.6);souffle(x,q,{a:.0003,d:.002,lo:1200,hi:6000,k:k*.9});if(chance(.18))masse(x,q,al(110,170),70,.03,k)}souffle(x,.1,{a:.1,d:.22,lo:1800,hi:5000,k:.5,n:700})})
  mouler('velours',.9,.075,3,x=>{for(let i=0;i<9;i++){const u=i/8;souffle(x,u*.52,{a:.05,d:.05,lo:110+160*sin(PI*u),hi:500+1700*sin(PI*u),k:(.4+1.2*sin(PI*u))*tirer(1,.2),rude:al(15,24)})}})
  mouler('claque11',.3,.085,4,x=>{souffle(x,0,{a:.0012,d:.012,lo:260,hi:4200,k:2.6});masse(x,0,170,80,.02,1);let q=al(.035,.05);for(let i=0;i<3;i++){souffle(x,q,{a:.004,d:.014,lo:240,hi:2400,k:1.1/(1+i)});q+=al(.03,.05)}})
 }
 R9.bruit=(k,o)=>grenier.moules?.[k]?grenier.voix(k,o):null
 const sons={corbeaux:['croa','nuee'],statue:['grondement','fissure','eboulis'],cape:['velours','claque11']}
 R9.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9)if(sons[k]){if(sons[k].some(q=>grenier.garnir?.(q)))return true;if(k==='statue'&&O11?.graver(p))return true;if(k==='cape'&&manteau.objets?.peindre(p))return true}return false}
 if(riche&&layered){
  coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&R9.loger()})
  listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(R9.loger())yield})(),'reveils')})
  for(const k in sons){const d0=()=>{if(veiled)while(R9.loger([[a,k]]));};R9.voile=Object.assign(R9.voile||{},{[k]:d0})}
 }
 R9.riche=riche
 {const v0=A.vue;A.vue=(p,x,cote)=>{if(A.en)A.en.cote9=cote;return v0(p,x,cote)}}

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
 R9.pierre=(o={},cle='granit11',g={})=>greffer(new T.MeshPhongMaterial({color:0xffffff,specular:0xfff2dc,shininess:14,...o}),cle,g)

 const emblemes={
  croix(g){const b=(a,l,e)=>{g.save();g.rotate(a);g.moveTo(-.115,0);g.quadraticCurveTo(-.13,-l*.62,-e,-l);g.lineTo(-e*.5,-l*.955);g.lineTo(0,-l*1.03);g.lineTo(e*.5,-l*.955);g.lineTo(e,-l);g.quadraticCurveTo(.13,-l*.62,.115,0);g.closePath();g.restore()};g.translate(0,-.12);b(0,.74,.27);b(PI/2,.68,.25);b(-PI/2,.68,.25);b(PI,1.04,.36);g.translate(0,.12)},
  rempart(g){const T9=[[-.86,.86],[-.86,-.30],[-.94,-.30],[-.94,-.80],[-.70,-.80],[-.70,-.58],[-.56,-.58],[-.56,-.80],[-.32,-.80],[-.32,-.30],[-.40,-.30],[-.40,-.12],[-.24,-.12],[-.24,-.30],[-.08,-.30],[-.08,-.12],[.08,-.12],[.08,-.30],[.24,-.30],[.24,-.12],[.40,-.12],[.40,-.30],[.32,-.30],[.32,-.80],[.56,-.80],[.56,-.58],[.70,-.58],[.70,-.80],[.94,-.80],[.94,-.30],[.86,-.30],[.86,.86]];T9.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.moveTo(.21,.86);g.lineTo(.21,.36);g.arc(0,.36,.21,0,PI,true);g.lineTo(-.21,.86);g.closePath();for(const x of [-.63,.63]){g.moveTo(x-.045,-.18);g.lineTo(x-.045,.16);g.lineTo(x+.045,.16);g.lineTo(x+.045,-.18);g.closePath()}},
  renard(g){g.moveTo(0,.95);g.quadraticCurveTo(-.16,.90,-.26,.66);g.quadraticCurveTo(-.52,.44,-.86,.26);g.quadraticCurveTo(-.74,.02,-.80,-.20);g.quadraticCurveTo(-.98,-.55,-.90,-.98);g.quadraticCurveTo(-.58,-.82,-.36,-.50);g.quadraticCurveTo(0,-.58,.36,-.50);g.quadraticCurveTo(.58,-.82,.90,-.98);g.quadraticCurveTo(.98,-.55,.80,-.20);g.quadraticCurveTo(.74,.02,.86,.26);g.quadraticCurveTo(.52,.44,.26,.66);g.quadraticCurveTo(.16,.90,0,.95);g.closePath();
   for(const f of [-1,1]){g.moveTo(f*.18,.06);g.quadraticCurveTo(f*.34,-.16,f*.56,-.14);g.quadraticCurveTo(f*.44,.08,f*.18,.06);g.closePath();g.moveTo(f*.78,-.72);g.quadraticCurveTo(f*.62,-.56,f*.56,-.36);g.quadraticCurveTo(f*.74,-.30,f*.78,-.72);g.closePath()}g.moveTo(-.13,.68);g.quadraticCurveTo(0,.60,.13,.68);g.quadraticCurveTo(.08,.80,0,.84);g.quadraticCurveTo(-.08,.80,-.13,.68);g.closePath()},
  forge(g){g.moveTo(-.80,-.86);g.lineTo(.58,-.86);g.lineTo(.94,-.54);g.lineTo(.58,-.22);g.lineTo(-.80,-.22);g.quadraticCurveTo(-.90,-.54,-.80,-.86);g.closePath();g.moveTo(-.125,-.16);g.lineTo(.125,-.16);g.lineTo(.155,.80);g.quadraticCurveTo(0,.98,-.155,.80);g.closePath();for(const x of [-.60,-.44]){g.moveTo(x-.028,-.76);g.lineTo(x-.028,-.32);g.lineTo(x+.028,-.32);g.lineTo(x+.028,-.76);g.closePath()}},
  soleil(g){for(let i=0;i<16;i++){const a=i*PI/8,l=i%2?.74:.98,w=i%2?.085:.125,c=(r,b)=>[r*sin(a+b),-r*cos(a+b)];g.moveTo(...c(.50,-w*1.9));if(i%2){g.quadraticCurveTo(...c(.62,-w*.2),...c(l,.10));g.quadraticCurveTo(...c(.60,.22),...c(.50,w*1.9))}else{g.lineTo(...c(l,0));g.lineTo(...c(.50,w*1.9))}g.closePath()}g.moveTo(.42,0);g.arc(0,0,.42,0,tau);g.closePath();for(const f of [-1,1]){g.moveTo(f*.15+.055,-.07);g.arc(f*.15,-.07,.055,0,tau);g.closePath()}g.moveTo(-.20,.09);g.quadraticCurveTo(0,.30,.20,.09);g.quadraticCurveTo(0,.20,-.20,.09);g.closePath()}
 }
 R9.nomBlason=p=>{const k=(p===a?myLook():p.look)?.blason;return emblemes[k]||blasons[k]?.art.dessin?k:'croix'}
 R9.embleme=(g,nom,x,y,r)=>{g.save();g.translate(x,y);g.scale(r,r);g.beginPath();if(emblemes[nom])emblemes[nom](g);else if(blasons[nom]?.art.dessin)for(const L of armorial12.creux(blasons[nom].art)){L.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.closePath()}g.restore()}
 const HAUT=.60,uF={value:new T.Vector4()},uE={value:0}
 R9.socle={HAUT,uF,uE}
 const FENTE=`uniform vec4 uF;attribute float moitie;vec3 fendre(vec3 p){float a=uF.x*moitie,c=cos(a),s=sin(a);p.xy=vec2(c*p.x+s*p.y,c*p.y-s*p.x);p.x+=moitie*uF.y;p.y-=abs(uF.x)*.05;return p;}`
 function socle11(){
  const prof=[[1.0,0],[1.03,.05],[1.03,.105],[.985,.13],[.94,.135],[.955,.165],[.93,.195],[.86,.205],[.815,.225],[.80,.26],[.795,.40],[.81,.435],[.86,.455],[.90,.47],[.955,.50],[.965,.545],[.95,.575],[.90,.592],[.86,HAUT]],P=[],M9=[],I=[],nA=24,nI=8,casse=(y,z)=>.030*sin(z*7+y*9)+.022*sin(z*17-y*23+1.3)+.012*sin(z*41+y*37)
  for(const f of [-1,1]){const rang=[];for(const [r,y] of prof){const R0=[];for(let i=0;i<=nA;i++){const a=PI*i/nA,x=r*sin(a),z=-r*cos(a),k=i===0||i===nA?1:0;R0.push(P.length/3);P.push(f*x*(1-k)+casse(y,z)*k,y,z);M9.push(f)}for(let i=1;i<nI;i++){const z=r*(1-2*i/nI);R0.push(P.length/3);P.push(casse(y,z)+f*.004,y,z);M9.push(f)}rang.push(R0)}
   const n=rang[0].length,tri=(a9,b9,c9)=>f>0?I.push(a9,c9,b9):I.push(a9,b9,c9);for(let j=1;j<rang.length;j++)for(let i=0;i<n;i++){const k=(i+1)%n,p=rang[j-1],q=rang[j];tri(p[i],p[k],q[i]);tri(p[k],q[k],q[i])}
   const h=rang.at(-1),c=P.length/3;P.push(f*.42,HAUT+.004,0);M9.push(f);for(let i=0;i<n;i++)tri(c,h[i],h[(i+1)%n])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('moitie',new T.Float32BufferAttribute(M9,1));g.setIndex(I);g.computeVertexNormals();return g
 }
 function lierre11(){
  const P=[],N=[],K=[],M9=[],G=[],I=[],r=dice(41),rayon=y=>y<.13?1.045:y<.20?.96:y<.44?.82:y<.49?.90:y<.59?.975:.90,vert=(p,n,c,f,g9)=>{P.push(...p);N.push(...n);K.push(...c);M9.push(f);G.push(...g9);return P.length/3-1}
  const feuille=(p,n,h,t,c,g9,f)=>{const T9=V(0,1,0).cross(n).normalize(),B9=n.clone().cross(T9),co=cos(h),si=sin(h),X=(x,y,z)=>p.clone().addScaledVector(T9,(x*co-y*si)*t).addScaledVector(B9,(x*si+y*co)*t).addScaledVector(n,z*t).toArray(),m=vert(X(0,.10,.16),n.toArray(),c.map(v=>v*.72),f,g9),L9=[[0,-.42,.05],[.30,-.40,-.05],[.62,-.10,-.10],[.36,.10,.06],[.52,.52,-.12],[.20,.42,.08],[0,.95,-.10],[-.20,.42,.08],[-.52,.52,-.12],[-.36,.10,.06],[-.62,-.10,-.10],[-.30,-.40,-.05]].map(([x,y,z],i)=>vert(X(x,y,z),[n.x+x*T9.x*.5,n.y+.35,n.z+x*T9.z*.5],c.map(v=>v*(i%2?.92:1.22)),f,g9));for(let i=0;i<12;i++)I.push(m,L9[i],L9[(i+1)%12])}
  for(let k=0;k<9;k++){let a9=k<6?r(.55,2.1):r(-2.4,-1.5),y=0,da=0;const f=sin(a9)>0?1:-1,n=k<6?17:9,pts=[];for(let i=0;i<n;i++){da+=r(-.055,.055);da*=.8;a9+=da;y+=r(.030,.052);const Y=min(y,HAUT+.03),q=rayon(Y)+.012-(y>HAUT+.03?(y-HAUT-.03)*.9:0);pts.push([q*sin(a9),Y,-q*cos(a9)])}
   for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],n9=V(p[0],.2,p[2]).normalize(),t9=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize().cross(n9).multiplyScalar(mix(.011,.005,i/pts.length)),c=[.115,.075,.040],g9=[p[0],p[1],p[2],-1],b=[vert([p[0]-t9.x,p[1]-t9.y,p[2]-t9.z],n9.toArray(),c,f,g9),vert([p[0]+t9.x,p[1]+t9.y,p[2]+t9.z],n9.toArray(),c,f,g9),vert([q[0]-t9.x,q[1]-t9.y,q[2]-t9.z],n9.toArray(),c,f,g9),vert([q[0]+t9.x,q[1]+t9.y,q[2]+t9.z],n9.toArray(),c,f,g9)];I.push(b[0],b[1],b[2],b[2],b[1],b[3])
    for(let j=0;j<(k<6?2:1);j++){const e=V(q[0],q[1],q[2]),n8=V(q[0],q[1]>HAUT?1.6:.28,q[2]).normalize(),s=r(.045,.082),h=r(-1.1,1.1)+(j?1.7:-1.7),t8=r(),c8=t8>.86?[.36,.10,.045]:t8>.68?[.20,.27,.045]:[.055+.05*t8,.155+.12*t8,.030];e.addScaledVector(V(0,1,0).cross(n8).normalize(),(j?1:-1)*r(.02,.055)).addScaledVector(n8,r(.008,.030));feuille(e,n8,h+PI,s,c8,[e.x,e.y,e.z,r()],f)}}}
  const g=new T.BufferGeometry();for(const [k,x,w] of [['position',P,3],['normal',N,3],['color',K,3],['moitie',M9,1],['pied',G,4]])g.setAttribute(k,new T.Float32BufferAttribute(x,w));g.setIndex(I);return g
 }
 function eclat11(){
  const P=[],K=[],I=[],n=7,an=i=>i*tau/n;for(const [h,r] of [[.16,0],[.10,.74],[.02,1],[-.20,.96],[-.24,0]]){for(let i=0;i<(r?n:1);i++){P.push(r*sin(an(i)),h,r*cos(an(i)));K.push(r?i/n:0,h<0?1:0)}}
  const a1=1,a2=1+n,a3=1+2*n,b=1+3*n;for(let i=0;i<n;i++){const j=(i+1)%n;I.push(0,a1+i,a1+j,a1+i,a2+i,a1+j,a1+j,a2+i,a2+j,a2+i,a3+i,a2+j,a2+j,a3+i,a3+j,b,a3+j,a3+i)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('dessous',new T.Float32BufferAttribute(K,2));g.setIndex(I);g.computeVertexNormals();return g
 }
 R9.formes={socle11,lierre11,eclat11}

 const LENTE={T:7.2,grain:.86,gronde:1.52,main:2.04,regard:2.86,doigt:[2.24,2.36,2.62,2.82],oeil:[3.14,3.56],tait:3.60,eveil:3.88,veine:[1.52,3.40],plaques:[[0,.50],[.26,.76],[.50,1.04],[.72,1.42],[.94,2.1],[1.26,3.4]],saut:5.04,sol:5.62,cede:[5.68,1.10],roule:[5.72,6.10,6.94],pose:6.48,elan:[.9,2.3],vol:[[0,1.1],[.10,.9],[.22,.42],[1.0,.46],[1.5,1],[6,1]]}
 const VIVE={T:4.2,grain:.12,gronde:.50,main:1.06,regard:1.06,doigt:[9,9,9,9],oeil:[1.30,1.62],tait:1.70,eveil:1.92,veine:[.50,1.54],plaques:[[0,.50],[.16,.86],[.32,1.30],[.50,2.1],[.72,3.4]],saut:2.74,sol:3.14,cede:[3.17,.70],roule:[9,9,9],pose:3.70,elan:[1.2,3.2],vol:[[0,1.2],[.10,1],[.20,.36],[.55,.42],[.9,1],[5,1]]}
 const COEUR=1.12
 if(riche&&layered){
  const f={};for(const k in R9.formes)coulisses.file.push(()=>f[k]=R9.formes[k]())
  coulisses.file.push(()=>{
   const plaques=[],uBl={value:null}
   const graver=p=>{const n=p===a?0:1,nom=R9.nomBlason(p);let map=plaques[n];if(!map){const c=document.createElement('canvas');c.width=c.height=256;map=plaques[n]=new T.CanvasTexture(c);map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4}uBl.value=map;if(map.nom===nom)return false;map.nom=nom;const g=map.image.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);g.filter='blur(2.5px)';g.fillStyle='#fff';g.strokeStyle='#fff';R9.embleme(g,nom,128,128,92);g.fill('evenodd');g.lineWidth=5;g.beginPath();g.arc(128,128,117,0,tau);g.stroke();g.filter='none';map.needsUpdate=true;R.initTexture?.(map);return true}
   const mS=R9.pierre({},'socle11'),a0=mS.onBeforeCompile;mS.onBeforeCompile=s=>{a0(s);Object.assign(s.uniforms,{uF,uE,uBlason:uBl})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+FENTE).replace('#include <beginnormal_vertex>','vec3 objectNormal=normal;{float a=uF.x*moitie,c=cos(a),s=sin(a);objectNormal.xy=vec2(c*normal.x+s*normal.y,c*normal.y-s*normal.x);}').replace('#include <begin_vertex>','vec3 transformed=fendre(position);')
    s.fragmentShader=s.fragmentShader.replace('vec3 pierreG(vec3 q,vec3 N,float creux,out vec3 pente,out float mouille){',`uniform sampler2D uBlason;uniform float uE;float blasonG=0.;
     vec3 pierreG(vec3 q,vec3 N,float creux,out vec3 pente,out float mouille){`).replace('float cote=1.-abs(N.y)',`vec2 bl=vec2(atan(q.x,-q.z)*.81,q.y-.334)/.30+.5;if(q.z<-.5&&all(greaterThan(bl,vec2(.01)))&&all(lessThan(bl,vec2(.99)))){float e8=1./200.,b0=texture2D(uBlason,bl).r,bx=texture2D(uBlason,bl+vec2(e8,0.)).r-b0,by=texture2D(uBlason,bl+vec2(0.,e8)).r-b0;blasonG=b0;pente+=-vec3(bx,by,0.)*.018/(e8*.30)*smoothstep(-.5,-.6,q.z);col*=1.-.42*b0;col=mix(col,vec3(.60,.40,.10)*(.6+.6*c.w),b0*smoothstep(.40,.62,b.w)*.75);creux*=1.-.45*b0;}
      float cote=1.-abs(N.y)`).replace('float bord=uG.z-seuil+.30;','lueurG=lueurG*.22*min(1.,uE)+blasonG*uE*uG.w;float bord=-1.;').replace('parti=step(seuil,uG.z)','parti=0.')}
   const socle=new T.Mesh(f.socle11,mS);socle.castShadow=true;socle.receiveShadow=true
   const mL=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),uL={uX9:{value:0}};mL.customProgramCacheKey=()=>'lierre11';mL.onBeforeCompile=s=>{Object.assign(s.uniforms,{uF},uL);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 pied;uniform float uX9;\n'+FENTE).replace('#include <begin_vertex>',`vec3 transformed=position;if(pied.w>=0.){vec3 d=position-pied.xyz;float g=pied.w*40.,a=.10*sin(uX9*2.3+g)+.5*uF.z*sin(uX9*47.+g*3.),c=cos(a),s=sin(a);d.xz=vec2(c*d.x-s*d.z,s*d.x+c*d.z);float t9=max(0.,uF.w-pied.w*.7);transformed=pied.xyz+d;transformed.y=max(.02,transformed.y-2.6*t9*t9);transformed.xz+=normalize(pied.xz+1e-4)*t9*.5*pied.w;}transformed=fendre(transformed);`)}
   const lierre=new T.Mesh(f.lierre11,mL);lierre.castShadow=lierre.receiveShadow=true
   const nE=128,mE=R9.pierre({side:T.DoubleSide,flatShading:true},'eclat11'),a1=mE.onBeforeCompile,gE=f.eclat11.clone(),forme=new T.InstancedBufferAttribute(new Float32Array(nE*4),4);{const q=dice(9);for(let i=0;i<nE*4;i++)forme.array[i]=q()}gE.setAttribute('forme',forme)
   mE.onBeforeCompile=s=>{a1(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 dessous;attribute vec4 forme;varying float vDes;').replace('#include <begin_vertex>','vec3 transformed=position;{float k=dessous.x*6.2832,r=1.+.34*sin(k*2.+forme.x*30.)+.26*sin(k*3.+forme.y*40.)*step(.01,length(position.xz));transformed.xz*=r*vec2(1.,.62+.38*forme.z);transformed.y=(transformed.y-.09*dot(transformed.xz,transformed.xz))*(.55+.8*forme.w);}').replace('vG=position;','vG=position*.16+forme.xyz*7.;vDes=dessous.y;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vDes;').replace('vec3 q=vG,qui;','vec3 q=vG,qui;if(uG.x>.5){c=pierreG(q,N,1.,pente,mouille);c=mix(c,uN*vec3(.50,.48,.45)*(.66+.6*nG(q*30.).w),smoothstep(.3,.7,vDes));resteG=1.;return;}')}
   const eclats=new T.InstancedMesh(gE,mE,nE);eclats.count=0;eclats.castShadow=true;eclats.instanceMatrix.setUsage(T.DynamicDrawUsage)
   const rouge=typeof corbeaux==='object'&&corbeaux.oiseau?corbeaux.serie(corbeaux.oiseau(2,{ventre:1.22,bec:.42,queue:.62,ailes:.62}),corbeaux.plumage({dos:0x6b5138,ventre:0xe8dcc8,gorge:0xd9541c,corne:0x3a2c22,iris:0x1a1008,moire:.0}),1):null
   for(const m of [socle,lierre,eclats,rouge])if(m){m.frustumCulled=false;m.visible=false;world.add(m)}
   O11=R9.objets={socle,lierre,eclats,rouge,graver,uL,nE}})
  const nue=R9.pierre({side:T.DoubleSide},'granit11',{ici:true}),deja=new WeakMap()
  const enPierre=(p,m)=>{let q=deja.get(m.material);if(q)return q;const o=m.material;if(o.userData.suit)q=greffer(suitMaterial(p.cloak.userData),'armure+pierre',{suit:true});else if(o===p.cape.toile){q=drap9(o.map);const a0=q.onBeforeCompile,u=o.userData.u;q.onBeforeCompile=s=>{a0(s);Object.assign(s.uniforms,u)};greffer(q,'cape9+pierre',{ici:true})}else q=nue;deja.set(o,q);return q}
  coulisses.file.push(()=>{if(typeof aisance!=='object')return;const H=p=>{const m=new T.SkinnedMesh(p.suit.geometry,enPierre(p,p.suit));m.bind(p.suit.skeleton,new T.Matrix4());m.castShadow=true;return m};aisance.figurants.push(()=>H(a),()=>{const h=a.worn.heaume.m,m=new T.Mesh(h.geometry,enPierre(a,h));m.castShadow=true;return m},()=>{const h=a.cape.children.find(m=>m.material===a.cape.toile);return h&&new T.Mesh(h.geometry,enPierre(a,h))})})
  R9.enPierre=enPierre
  const vue9=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true}
  R9.petrifier=p=>{const L9=[];p.root.traverse(m=>{if(m.isMesh&&m!==p.eyes&&m.parent!==p.eyes&&vue9(m)&&!Object.values(p.accents).includes(m))L9.push([m,m.material])});for(const [m] of L9)m.material=enPierre(p,m);return L9}
  R9.reperer=(p,S)=>{const v=V(),sh=sin(S.h),ch=cos(S.h),ici=o=>{o.updateWorldMatrix(true,false);v.setFromMatrixPosition(o.matrixWorld);const x=v.x-S.x,z=v.z-S.z;return [x*ch-z*sh,v.y-S.sol,x*sh+z*ch]};joints.forEach((n,i)=>{const o=i<20?p.suit.skeleton?.bones[i]:n==='heaume'?p.head:n==='ecu'?p.shield:n==='arme'?p.sword:p.plume;if(o)decalG.value[i].set(...ici(o))});decalG.value[0].set(...ici(p.body))}
  R9.peau=(p,S,n)=>{
   const L9=[],v=V(),w=V(),m4=new T.Matrix4(),G=p.suit.geometry,B9=p.suit.skeleton.bones,prendre=(g,mat,k,os)=>{const P=g.attributes.position,N=g.attributes.normal,X=g.index;let essais=0;while(k>0&&essais++<900){const i=X.getX(floor(Math.random()*X.count));if(os){const o=B9[g.attributes.skinIndex.getX(i)];mat=o.matrixWorld}v.fromBufferAttribute(P,i).applyMatrix4(mat);w.fromBufferAttribute(N,i).transformDirection(mat);const s=v.x-S.x,t9=v.z-S.z;if(hypot(s,t9)<.12)continue;if(L9.some(q=>hypot(q[0]-v.x,q[1]-v.y,q[2]-v.z)<.11))continue;L9.push([v.x,v.y,v.z,w.x,w.y,w.z]);k--}}
   p.root.updateMatrixWorld(true);prendre(G,null,Math.round(n*.62),true);for(const [k,q] of [['heaume',.24],['ecu',.14]]){const m=p.worn?.[k]?.m;if(m&&vue9(m))prendre(m.geometry,m.matrixWorld,Math.round(n*q),false)}return L9
  }
  const pose=new T.Object3D(),or=[1,.47,.10]
  const RAIS=[[[3.3,1.2,6.6],[.1,.1,.2],.30,1.0],[[3.9,.9,6.7],[.75,.2,.1],.16,.5],[[2.7,1.5,6.7],[-.6,.1,.1],.16,.55],[[3.4,1.7,6.8],[.2,.9,0],.12,.45]],PERCE=Array.from({length:6},()=>[[0,-.35,0],[0,-.75,0],.05,.34])
  const plante={spear:{b:[.60,.40,-.34],l:[0,1.53]},axe:{b:[.16,.44,-.54],l:[.02,-1.50]},hammer:{b:[.16,.40,-.54],l:[.02,-1.50]}},parDefaut={b:[.16,.46,-.55],l:[.02,-1.52]}
  const jaillir=(S,q,v)=>{const r=hypot(q[3],q[4],q[5])||1;S.e.push({x:q[0],y:q[1],z:q[2],u:q[3]/r*v*alea(.5,1.1)+alea(-.4,.4),v:q[4]/r*v*.6+alea(.4,2.4)*(v>1?1:.1),w:q[5]/r*v*alea(.5,1.1)+alea(-.4,.4),s:alea(.085,.19),a:alea(tau),b:alea(tau),c:alea(tau),da:alea(-9,9),db:alea(-7,7),n:V(q[3],q[4],q[5]),neuf:1})}
  const figer=(p,S)=>{p.floor=S.sol+HAUT;p.fige9=null;for(let i=0;i<8;i++){A.outils.poser(p,S.film,0);A.outils.tenir(p,S.G,0);animate(p,1/60);if(i>1)for(let j=0;j<9;j++)p.cape.pose?.(1/60,.50,-.55,t,.12,0,0)}p.root.updateMatrixWorld(true);S.mats=R9.petrifier(p);if(!S.mats.length){S.mats=null;return}R9.reperer(p,S);S.peau=R9.peau(p,S,86);veiner();S.main=S.nid=null;p.fige9=true}
  const veiner=()=>{const D=decalG.value,ou=(k,x,y)=>[D[k].x+x,D[k].y+y],L9=[ou(1,-.10,.12),ou(0,-.13,.42),ou(10,.05,-.01),ou(0,.10,.46),ou(20,.07,-.16),ou(20,-.05,.30)];let l=0;L9.forEach(([x,y],i)=>{if(i)l+=hypot(x-L9[i-1][0],y-L9[i-1][1]);uV.value[i].set(x,y,l)});uV.long=l}
  const NOMS=['rx','ry','rz','tx','ty','bas','py'],gesteDe=(Q,w)=>{
   const E=Q.eveil,J=Q.saut,F=Q.sol,P=Q.pose,k=u=>mix(E,J,u),g=u=>mix(F,P,u),haut=w.l[1]>0,[x,y,z]=w.b
   return {noms:NOMS,
    b:[[E,x,y,z],[k(.42),x+.01,y-.03,z],[k(.74),x+.09,y+.25,z+.01],[J,haut?.60:.56,.46,-.40],[F-.04,.62,.50,-.33],[F+.10,.63,.22,-.38],[g(.45),.62,.26,-.40],[g(.76),haut?.60:.30,haut?.62:.78,-.52],[P,x,y,z],[Q.T,x,y+.01,z]],
    a:[[E,-.60,.05,-.20],[k(.18),-.62,.10,-.20],[k(.42),-.66,.10,-.22],[k(.74),-.76,.30,-.26],[J,-.76,.28,-.26],[F-.04,-.82,.46,-.22],[F+.10,-.81,.39,-.26],[g(.45),-.80,.35,-.28],[g(.80),-.72,.26,-.32],[P,-.68,.20,-.32],[Q.T,-.66,.18,-.32]],
    l:haut?[[k(.42),0,1.53],[J,-.22,1.30],[F+.10,-.45,.95],[g(.45),-.42,1.0],[g(.76),-.05,1.50],[P,...w.l]]:[[k(.42),...w.l],[k(.74),-.12,-1.02],[J,-.56,-.86],[F-.04,-.62,-.72],[F+.10,-.62,-.44],[g(.45),-.55,-.52],[g(.76),-.06,-1.02],[P,...w.l]],
    c:[[E,-.10,0,0,-.30,0,.04,0],[k(.06),-.03,.03,.02,-.24,0,.03,0],[k(.20),-.09,.02,0,-.27,0,.05,0],[k(.27),-.05,-.10,-.04,-.20,.04,.04,0],[k(.44),-.11,-.02,0,-.23,0,.06,0],[k(.51),-.07,.10,.04,-.12,-.04,.05,0],[k(.60),-.08,.04,.01,-.10,0,.05,0],[k(.80),.08,0,0,.08,0,0,.02],[k(.93),-.16,0,0,.02,0,.15,0],[J+.10,-.12,0,0,-.02,0,.03,0],[F-.04,-.05,0,0,-.04,0,0,0],[F+.09,-.32,.05,0,.10,0,.32,0],[g(.50),-.28,.04,0,.02,0,.28,0],[g(.80),.04,0,0,-.08,0,0,.02],[P+.04,-.13,0,0,-.22,0,.11,0],[P+.40,-.04,0,0,.03,0,.03,0],[Q.T,-.03,0,0,.04,0,.03,.01]],
    s:[[0,0,0,0,0],[k(.86),-.04,-.10,.05,.10],[J,-.05,-.36,.06,.22],[F,-.10,-.20,.10,.22],[g(.62),-.05,-.08,.05,.08],[P,0,0,0,0]]}}
  const qP=new T.Quaternion(),qW=new T.Quaternion(),eP=new T.Euler();{const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p!==p||!(S.plante>0)||!p.point||!p.sword.visible)return;qP.setFromEuler(eP.set(p.point[1],p.h+p.point[0],0,'YXZ'));p.hands[p.gaucher?0:1].hand.getWorldQuaternion(qW);p.sword.quaternion.slerp(qW.invert().multiply(qP),S.plante);if(figurines.pret)tenir(p,0)}}
  const front=(Q,x)=>{let z=.02,av=0;for(const [q,r] of Q.plaques){z+=(r-av)*ease((x-q)/.12);av=r}return z}
  const contour=f=>{const L9=[];for(let i=0;i<7;i++){const k=i/7*6.2832,r=1+.34*sin(k*2+f[0]*30)+.26*sin(k*3+f[1]*40);L9.push([sin(k)*r,cos(k)*r*(.62+.38*f[2])])}return L9}
  const chemin11=[[-.62,1.34],[-1.10,1.50],[-1.46,2.02],[-1.24,2.62]],bez=(u,j)=>{const v=1-u,P=chemin11;return v*v*v*P[0][j]+3*v*v*u*P[1][j]+3*v*u*u*P[2][j]+u*u*u*P[3][j]},pente=(u,j)=>{const v=1-u,P=chemin11;return 3*(v*v*(P[1][j]-P[0][j])+2*v*u*(P[2][j]-P[1][j])+u*u*(P[3][j]-P[2][j]))}
  const mR=new T.Matrix4(),vX=V(),vY=V(),vZ=V(),vT=V(),vU=V()
  const rouler=(S,o,X)=>{
   const [q0,q1,q2]=S.Q.roule;if(X<q0)return false;const s9=o.s,C9=o.tour??=contour(O11.eclats.geometry.attributes.forme.array.slice(0,4)),chute=clamp((X-q0)/(q1-q0)),u=clamp((X-q1)/(q2-q1)),v=1-(1-u)**1.9,cote=S.cote9>0?-1:1
   const long=1.62,a=.9-chute*.9+v*long/(s9*.98),st=pente(v,0)*cote,ft=pente(v,1),n=hypot(st,ft)||1,sh=sin(S.h),ch=cos(S.h);vT.set((st*ch-ft*sh)/n,0,(-st*sh-ft*ch)/n)
   const tombe=clamp((X-q2+.10)/.34),phi=mix(.30*(1-chute),0,chute)+.16*sin(X*13)*v*(1-tombe)+PI/2*(tombe<1?tombe*tombe:1)-(X>q2+.24?.10*Math.exp(-(X-q2-.24)*11)*abs(sin((X-q2-.24)*26)):0),c=cos(phi),s=sin(phi)
   vU.set(vT.z*cote,0,-vT.x*cote).multiplyScalar(s);vU.y+=c;vU.normalize()
   vY.crossVectors(vU,vT);const ca=cos(a),sa=sin(a);let bas=9;for(const [x,z] of C9)bas=min(bas,z*ca-x*sa);const p=R9.la(S,mix(-.34*cote,bez(v,0)*cote,ease(chute)),mix(1.26,bez(v,1),ease(chute)),0),y0=level(p[0],p[2])-S.sol,h9=-bas*s9*max(0,c)+.16*s9*abs(s)
   vX.copy(vT).multiplyScalar(ca).addScaledVector(vU,-sa);vZ.copy(vU).multiplyScalar(ca).addScaledVector(vT,sa);mR.makeBasis(vX,vY,vZ);pose.quaternion.setFromRotationMatrix(mR);pose.position.set(p[0],S.sol+(chute<1?mix(1.30,y0+h9,chute*chute):y0+h9),p[2]);pose.scale.setScalar(s9);S.plaque=[p[0],S.sol+y0,p[2]];return true}
  const miettes=(S,q,n,ec=.05)=>{for(let i=0;i<n;i++)S.e.push({x:q[0]+alea(-ec,ec),y:q[1]+alea(0,.10),z:q[2]+alea(-ec,ec),u:alea(-.12,.12),v:alea(-.6,0),w:alea(-.12,.12),s:alea(.012,.034),a:alea(tau),b:alea(tau),c:alea(tau),da:alea(-6,6),db:alea(-6,6),n:V(0,1,0),neuf:1});fumees.poussiere?.(q[0],q[1],q[2],{n:1,v:.14,taille:.10,force:.24,haut:.05,rayon:.04,teinte:fumees.teintes?.pierre,sol:q[1]-S.sol})}
  const eveiller=(Q,o)=>({...o,T:Q.T,Q,dit:Q.eveil+.34,film:null,
   debut(p,S){
    S.Q=Q;R9.voile?.statue();const w=plante[p.weapon]||parDefaut;S.G=gesteDe(Q,w);S.film=film([0,{a:[-.60,.05,-.20],b:w.b,l:w.l,c:{rx:-.10,tx:-.30,bas:.04}}],[Q.T,{}])
    S.vol=Q.vol9??=R9.ralenti(Q.vol,8);S.haut=HAUT;S.n=0;S.e=[];S.mats=null;S.crac=0;p.floor=S.sol+HAUT;uG.value.set(1,-9,-9,0);uM.value.set(.50,1,0,.007);uE.value=0;uF.value.set(0,0,0,0);uVf.value.set(-1,0);uT.value.setRGB(...or);{const s=sin(S.h),c=cos(S.h),v=p.cloak.userData.palette[0],l=.3*v.x+.6*v.y+.1*v.z,g=k=>clamp(mix(1,k/max(l,.02),.36)*mix(.58,1,clamp(l/.14)),.4,1.45);uIci.value.set(c,0,-s,-S.x*c+S.z*s,0,1,0,-S.sol,s,0,c,-S.x*s-S.z*c,0,0,0,1);uN.value.set(g(v.x),g(v.y),g(v.z))}
    S.yeux0=p.lids?.tone.value.getHex();if(Q.roule[0]<9)S.e.push({roue:1,s:.30,a:0,b:0,c:0});figer(p,S);if(O11){O11.graver(p);for(const m of [O11.socle,O11.lierre]){m.visible=true;m.position.set(S.x,S.sol,S.z);m.rotation.y=S.h}O11.eclats.count=0}
   },
   pas(p,S,X,d){
    const E=Q.eveil,x=X-E;if(x<0&&!S.mats?.length)figer(p,S)
    const m=O11,u=uG.value,suit=(j,dx=0,dy=0,dz=0)=>{const q=decalG.value[j];return R9.la(S,q.x+dx,-(q.z+dz),q.y+dy)};S.n++;clameur(x>0?1.5:.10);tribunes.chut=x<0?.8:0
    {const [o0,o1]=Q.oeil,k=etape(o0,o1,X)*(X<o1?.72+.28*sin(X*41)*sin(X*23):1);if(p.eyes)p.eyes.visible=X>=o0;if(X>=o0&&S.yeux0!==undefined)p.gaze?.(x>=.2?S.yeux0:teinteE.setHex(0x160802).lerp(teinteF.setHex(S.yeux0),k).getHex())}
    const [v0,v1]=Q.veine,av=clamp((X-v0)/(v1-v0)),pas9=av<=0?0:(floor(av*6)+ease(clamp((av*6%1)*1.9)))/6,g=etape(Q.gronde,Q.gronde+.3,X)*(1-etape(E+.1,E+.5,X)),tait=etape(Q.tait,Q.tait+.08,X)*(x<0?1:0);uVf.value.set(av>0&&u.z<1.5?.02+pas9*(uV.long||2):-1,(.55+.35*av+.25*sin(X*9)*sin(X*31))*(1-.55*tait)*(x<0?1:1-ease(x/.3)))
    uF.value.z=g*(1-tait);if(x<0)R9.secoue((.07*g+.16*etape(Q.regard,E,X))*(1-tait));uE.value=1.5*etape(Q.gronde,Q.gronde+.4,X)*(1-etape(E,E+.6,X));u.w=x<0?mix(.30,1,etape(Q.tait,E,X))*etape(Q.regard,Q.tait,X):1-etape(.9,2.0,x)
    u.y=mix(-.25,3.4,etape(Q.regard+.10,E-.02,X)**1.6);u.z=x<0?-9:front(Q,x);uM.value.w=x<0?.007+.006*tait:.012*(1-ease(x/.8));{const [d0,d1,d2,d3]=Q.doigt,k=ease((X-d1)/(d2-d1))*(1-ease((X-d2-.06)/(d3-d2-.06)));uM.value.z=X<d0?0:max(0,.80*k+(X<d1?.07*sin((X-d0)*70)*(X-d0)/(d1-d0):0))}
    S.lent=x<0?1:mix(.40,1,etape(.18,.7,x))
    S.une('grain',Q.grain,()=>{if(m)miettes(S,suit(1,-.06,.10,-.10),11);foley(3400,2300,.30,.035)})
    S.une('gronde',Q.gronde,()=>{tone(46,40,1.6,'sawtooth',.05);foley(120,62,1.6,.34);R9.bruit('grondement',{g:.7,v:.86})})
    if(av>0&&x<0&&floor(av*6)>=S.crac&&S.crac<6){const i=S.crac++;foley(2300-150*i,380,.09,.20+.02*i);foley(420,110,.20,.18);R9.bruit('fissure',{g:.40+.08*i,v:.92-.03*i});if(m)miettes(S,suit([1,0,10,10,0,20][i],0,.05,-.16),3+i)}
    S.une('doigt',Q.doigt[1],()=>{if(X<E){R9.bruit('fissure',{g:.55,v:.72});foley(700,160,.26,.16);if(m)miettes(S,suit(10,.02,.02,-.08),7,.04)}});S.une('pose9',Q.doigt[3],()=>{if(X<E){foley(480,90,.12,.26);R9.bruit('fissure',{g:.7,v:.7})}})
    S.une('yeux',Q.oeil[0],()=>{tone(110,330,.9,'sine',.08);tone(440,880,.8,'sine',.028)})
    Q.plaques.forEach(([q],i)=>{if(i<Q.plaques.length-1)S.une('plaque'+i,E+q,()=>{boum(58-4*i,i?.34:.62,i?.5:.9);foley(1200-120*i,130,.34,.40);R9.bruit(i%2?'fissure':'eboulis',{g:.85-.08*i,v:.78+.03*i});R9.secoue(i?.55:1.5);if(!i){boum(104,.30,.35);foley(3400,600,.35,.30);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.()}
     fumees.poussiere?.(S.x,S.sol+HAUT+.9,S.z,{n:i?7:20,v:i?2.2:3.6,taille:.46,force:.26,haut:.5,rayon:.75,teinte:fumees.teintes?.pierre,sol:HAUT+.9})})})
    S.une('eveil',E,()=>{if(S.peau&&m&&!R9.doux){const o=R9.oeil,d=V(1,0,0).applyQuaternion(camera.quaternion);for(let i=0;i<4;i++){const q=S.peau[floor(alea(S.peau.length))],l=(i%2?1:-1)*alea(.62,1.25),k=alea(1.5,2.0);jaillir(S,q,1);Object.assign(S.e.at(-1),{u:(o.x+d.x*l-q[0])*k,v:(o.y+alea(-.3,.6)-q[1])*k+2.4,w:(o.z+d.z*l-q[2])*k,s:alea(.12,.20)})}}p.fige9=null;p.cape.reset?.()})
    if(S.peau&&x>=0){S.peau=S.peau.filter(q=>{const s=hypot(q[0]-S.x,q[1]-S.sol-HAUT-COEUR,q[2]-S.z)*.86+.17;if(u.z<s)return true;const gros=Math.random()<.22;jaillir(S,q,gros?.5:alea(...Q.elan));if(gros){const o=S.e.at(-1);o.s=alea(.20,.28);o.v=min(o.v,.3);o.da*=.3;o.db*=.3}return false})}
    if(S.mats&&u.z>1.1)for(const q of S.mats)if(q[0].material===nue)q[0].material=q[1];if(S.mats&&u.z>2.9)R9.depetrifier(p,S)
    if(m&&S.e.length){const D=x>=0?S.vol(x)-S.vol(max(0,x-d)):d,M9=m.eclats,libre=etape(E+.05,E+.16,X)*(1-etape(Q.saut-.1,Q.saut+.1,X)),cible=libre>0?p.head.getWorldPosition(V()):null;S.e.length=min(S.e.length,m.nE);S.e.forEach((o,i)=>{if(o.roue){if(!rouler(S,o,X)){pose.position.set(S.x,S.sol-3,S.z);pose.scale.setScalar(.001)}pose.updateMatrix();M9.setMatrixAt(i,pose.matrix);return}
      o.v-=11.5*D;o.x+=o.u*D;o.y+=o.v*D;o.z+=o.w*D;const r0=hypot(o.x-S.x,o.z-S.z),sol=(r0<.92&&X<Q.cede[0]?S.sol+HAUT:level(o.x,o.z))+o.s*.20;if(o.y<sol){if(o.v<-1.2&&!o.dit){o.dit=1;if(o.s>.19)foley(alea(240,420),70,.12,.20);else if(i%5===0)foley(alea(600,1200),200,.07,.09)}o.y=sol;o.v*=o.v<-.7?-(o.s>.19?.14:.30):0;o.u*=.58;o.w*=.58;o.da*=.45;o.db*=.45;o.couche=1}o.a+=o.da*D;o.b+=o.db*D;if(o.couche){o.a=mix(o.a,Math.round(o.a/PI)*PI,min(1,D*14));o.c=mix(o.c,Math.round(o.c/PI)*PI,min(1,D*14))}
      let X9=o.x,Y9=o.y,Z9=o.z;if(libre>0){const e=R9.oeil,ax=cible.x-e.x,ay=cible.y-e.y,az=cible.z-e.z,u=((X9-e.x)*ax+(Y9-e.y)*ay+(Z9-e.z)*az)/(ax*ax+ay*ay+az*az);if(u>.05&&u<1.02){const a=X9-e.x-ax*u,b=Y9-e.y-ay*u,c=Z9-e.z-az*u,l=hypot(a,b,c)||1,r9=(.72*u+.10)*libre;if(l<r9){const k=(r9-l)/l;X9+=a*k;Y9+=b*k;Z9+=c*k}}}
      pose.position.set(X9,Y9,Z9);if(o.neuf){pose.quaternion.setFromUnitVectors(up,o.n.clone().normalize());pose.rotation.setFromQuaternion(pose.quaternion);o.a=pose.rotation.x;o.b=pose.rotation.y;o.c=pose.rotation.z;o.neuf=0}else pose.rotation.set(o.a,o.b,o.c);pose.scale.setScalar(o.s);pose.updateMatrix();M9.setMatrixAt(i,pose.matrix)});M9.count=S.e.length;M9.visible=true;M9.instanceMatrix.needsUpdate=true}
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
     if(X<Q.regard)R9.rayonne(S,RAIS,.74*(1-etape(Q.main-.12,Q.main+.1,X)),0xffcf8a);else{const k=x<0?etape(Q.regard+.3,E,X):1;for(let i=0;i<6;i++){const a=i*PI/3+.42+X*.16,l=(i%2?1.9:2.7)*(x<0?mix(.45,.9,k):1.15);PERCE[i][0][0]=cos(a)*.30;PERCE[i][0][2]=HAUT+1.12+sin(a)*.30;PERCE[i][1][0]=cos(a)*l;PERCE[i][1][2]=HAUT+1.12+sin(a)*l}R9.rayonne(S,PERCE,x<0?.40*k*k:1.4*Math.exp(-x*1.5),0xffd070)}
     const o=O11?.rouge,G0=Q.gronde;if(o){o.visible=X<G0+.62&&!!S.mats;if(o.visible){const w=S.nid??=(()=>{const m=p.worn?.ecu?.m;if(!m||!p.shield.visible)return p.head.localToWorld(V(0,.62,0));m.geometry.computeBoundingBox();const b9=m.geometry.boundingBox;return m.localToWorld(V(0,b9.max.y,(b9.min.z+b9.max.z)*.5))})(),k=clamp((X-G0-.06)/.56),e=k*k*(1.4-.4*k),q=R9.la(S,-1.9*e,1.2*e,0),q0=R9.la(S,0,0,0),guet=etape(Q.grain+.10,Q.grain+.22,X),tete=k?-.3:mix(.7*sin(X*4.2)*(sin(X*1.9)>0?1:0),-.95,guet)
      pose.position.set(w.x+q[0]-q0[0],w.y+.085+1.9*e+.018*abs(sin(X*6))*(k||guet?0:1),w.z+q[2]-q0[2]);pose.rotation.set(k?mix(.55,.35,k):.55,S.h-.35-.8*k,0,'YXZ');pose.scale.setScalar(.46);pose.updateMatrix();o.setMatrixAt(0,pose.matrix);o.count=1;o.instanceMatrix.needsUpdate=true;const g=o.geometry.attributes;g.vol.array.set([X*30,k?1:0,k?0:1,.1],0);g.port.array.set([0,tete,-.3,k>.4?0:1],0);g.vol.needsUpdate=g.port.needsUpdate=true}}
     if(O11)O11.uL.uX9.value=X;return r}
   })(),
   fin(p,S){p.fige9=null;R9.depetrifier(p,S);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;uG.value.set(1,-9,-9,0);uM.value.z=0;uF.value.set(0,0,0,0);uVf.value.set(-1,0);if(S.yeux0!==undefined)p.gaze?.(S.yeux0);if(p.eyes)p.eyes.visible=true;A.nuit=0;tribunes.chut=0;if(O11)for(const m of [O11.socle,O11.lierre,O11.eclats,O11.rouge])if(m)m.visible=false}})
  const teinteE=new T.Color(),teinteF=new T.Color(),note='Un vieux granit moussu, un oiseau dessus. Puis la pierre se fend, et c\u2019est toi.'
  Object.assign(L.statue,eveiller(LENTE,{bref:1.3}),{note,court:eveiller(VIVE,{bref:1.3})})
  R9.depetrifier=(p,S)=>{if(!S.mats)return;for(const [m,q] of S.mats)m.material=q;S.mats=null}
  const choc9=(x,t0,h=.13,b=.22)=>abs(x-t0)>.5?0:x<t0?ease(1+(x-t0)/h):1-ease((x-t0)/b)
 }
}
//@@ corbeaux.js
'use strict'
const corbeaux={}
{
 const N9=corbeaux,exp9=Math.exp
 const spline=(L,u)=>{const n=L.length-1,x=clamp(u)*n,i=min(n-1,floor(x)),f=x-i,p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(n,i+2)];return q.map((_,k)=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-s[k])*f*f+(3*q[k]-p[k]-3*r[k]+s[k])*f*f*f))}
 const AILE=[.058,.045,.135,.155],DOS=.55
 function oiseau(fin,{ventre=1,bec=1,queue=1,ailes=1}={}){
  const P=[],Q=[],F=[],K=[],I=[],pt=(p,k,q=p,f=q)=>{P.push(p[0],p[1],p[2]);Q.push(q[0],q[1],q[2]);F.push(f[0],f[1],f[2]);K.push(...k);return P.length/3-1}
  const tourner=(t0,vers)=>{let s=0;const v=i=>[P[i*3],P[i*3+1],P[i*3+2]];for(let k=t0;k<I.length;k+=3){const [a,b,c]=[v(I[k]),v(I[k+1]),v(I[k+2])],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],d=vers(a);s+=n[0]*d[0]+n[1]*d[1]+n[2]*d[2]}if(s<0)for(let k=t0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}
  const nappe=(L,ferme=false)=>{for(let j=1;j<L.length;j++){const a=L[j-1],b=L[j],n=max(a.length,b.length),m=ferme?n:n-1;for(let i=0;i<m;i++){const i1=ferme?(i+1)%n:i+1,A=k=>a[a.length===1?0:k],B=k=>b[b.length===1?0:k];if(a.length>1)I.push(A(i),B(i),A(i1));if(b.length>1)I.push(A(i1),B(i),B(i1))}}}
  const corps=[[.205,.018,.014,.034],[.17,.046,.034,.028],[.11,.074,.064,.012],[.05,.094,.088,-.003],[-.01,.103,.100,-.010],[-.065,.099,.098,-.005],[-.115,.086,.086,.012],[-.16,.078,.079,.032],[-.20,.081,.080,.046],[-.238,.076,.073,.050],[-.272,.056,.053,.045],[-.292,.034,.031,.040]]
  {const t0=I.length,nr=[5,7,14][fin],nc=[5,7,14][fin],L=[];for(let j=0;j<nr;j++){const [z,rx,ry,y]=spline(corps,j/(nr-1)),R9=[];for(let i=0;i<nc;i++){const h=i*tau/nc+(fin?0:PI/4),s=sin(h),c=cos(h),gorge=fin>1?1+.05*max(0,-c)*exp9(-(((z+.20)/.035)**2))*(1+.6*sin(i*2.7+j*1.9)):1;R9.push(pt([s*rx*gorge*ventre,y+c*ry*gorge*ventre,z],[0,h/tau,j/(nr-1),0]))}L.push(R9)}
   L.unshift([pt([0,corps[0][3],corps[0][0]+.012],[0,0,0,0])]);nappe(L,true);tourner(t0,p=>[p[0],p[1]-.01,0])}
  if(fin){const t0=I.length,n=fin>1?5:1,H=[],B=[];for(let j=0;j<=n;j++){const u=j/n,z=-.276-.122*u*bec,w=(.032*(1-u)**.72+.0015)*bec**.5,h=.066-.010*u-.040*u**3.4,y=.036-.006*u-.024*u**4;if(j===n)H.push([pt([0,h-.004,z],[2,0,1,0])]);else H.push((fin>1?[-1,-.62,0,.62,1]:[-1,0,1]).map(v=>pt([v*w,mix(y,h,1-v*v*(abs(v)<1?.86:1)),z],[2,v,u,0])))}
   nappe(H);tourner(t0,p=>[p[0],1,0]);const t1=I.length;for(let j=0;j<=n;j++){const u=j/n,z=-.270-.108*u*bec,w=(.027*(1-u)**.72+.0015)*bec**.5,h=.034-.007*u,y=.008+.014*u;if(j===n)B.push([pt([0,h-.003,z],[2,0,1,3])]);else B.push((fin>1?[-1,-.55,.55,1]:[-1,0,1]).map(v=>pt([v*w,abs(v)<1?y:h,z],[2,v,u,3])))}nappe(B);tourner(t1,p=>[p[0],-1,0])}
  if(fin)for(const f of [-1,1]){const t0=I.length,n=fin>1?10:5,c=[f*.0745*ventre,.068,-.234],u9=[.36*f,.0,.93],v9=[-.24*f,.97,.09],r=.0235,m=pt([c[0]+f*.0075,c[1]+.002,c[2]-.003],[3,0,0,0]),R9=[];for(let i=0;i<n;i++){const h=i*tau/n,x=cos(h),y=sin(h);R9.push(pt([c[0]+r*(x*u9[0]+y*v9[0]),c[1]+r*(x*u9[1]+y*v9[1]),c[2]+r*(x*u9[2]+y*v9[2])],[3,x,y,0]))}for(let i=0;i<n;i++)I.push(m,R9[i],R9[(i+1)%n]);tourner(t0,()=>[f,0,0])}
  const plume=({f,L,W,n,larg,poses,range,y,vrille=.2,courbe=0,partie=1,pointe=true,tombe=.05})=>{
   const t0=I.length,R9=[],place=(o,u,v,w)=>{const a=o.a+courbe*u*.5,b=o.a+courbe*u,l=L*(o.l||1)*u;return [f*(o.x+cos(a)*l-sin(b)*v*w),(o.y??AILE[1])+y+(1-abs(v))*.0035-vrille*v*w-tombe*u*u*L,o.z+sin(a)*l+cos(b)*v*w]}
   const flanc=(u,v,w)=>{const [th,z0,l,h]=range,z=z0+l*u,k=ease((z-.03)/.30),r=mix(.108,.050,k)*ventre+h+(1-abs(v))*.003,q=mix(.102,.040,k)*ventre+h+(1-abs(v))*.003,yc=mix(-.004,.030,k),e=v*w*.9;return [f*(r*sin(th)+e*cos(th)),yc+q*cos(th)-e*sin(th),z]}
   for(let j=0;j<=n;j++){const u=j/n,w=W*larg(u),bout=j===n&&pointe,V9=bout?[0]:fin>1?[-1,0,1]:[-1,1];R9.push(V9.map(v=>pt(place(poses[0],u,v,w),[1,v,u,partie],place(poses[1]||poses[0],u,v,w),range?flanc(u,v,w):undefined)))}
   nappe(R9);tourner(t0,()=>[0,1,0])}
  const digitee=u=>(u<.12?.55+3.75*u:1)*(1-.42*ease((u-.42)/.18))*(u>.88?sqrt(max(0,1-((u-.88)/.12)**2)):1),ronde=u=>(u<.12?.6+3.3*u:1)*(u>.84?sqrt(max(.0,1-((u-.84)/.17)**2)):1),mi=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]
  {const n=fin>1?7:fin?3:1;for(let i=0;i<n;i++){const g=n>1?i/(n-1)*2-1:0,a=PI/2-g*.40;plume({f:1,L:(.235-.022*g*g)*queue,W:n>1?(fin>1?.0235:.040):.062,n:fin>1?4:2,larg:fin?ronde:u=>.35+1.1*u-.5*u*u,pointe:fin>0,poses:[{x:g*.018,z:.165,a,y:.030}],y:-.010*abs(g)-(fin>1?.0012*(i%2):0),vrille:.10*g,partie:2,tombe:.04})}}
  const os=[[.26,-.20,.10],[.66,-.74,.86]].map(([a,b,c])=>{const S=[AILE[0],-.042],E=[S[0]+AILE[2]*cos(a),S[1]+AILE[2]*sin(a)],W=[E[0]+AILE[3]*cos(b),E[1]+AILE[3]*sin(b)];return {S,E,W,H:[W[0]+.105*cos(c),W[1]+.105*sin(c)]}})
  const le=(o,s)=>s<.38?mi(o.S,o.E,s/.38):s<.78?mi(o.E,o.W,(s-.38)/.40):mi(o.W,o.H,(s-.78)/.22)
  for(const f of [-1,1]){
   if(!fin){
    const t0=I.length,q=(x,z,y=0)=>pt([f*x,AILE[1]+y,z],[1,0,.5,1],[f*(AILE[0]+(x-AILE[0])*.78),AILE[1]+y,z+.05*(x>.3?1:0)]),b=[[.03,-.07],[.03,.13],[.19,-.055],[.17,.17],[.34,-.09],[.30,.165],[.47,-.055],[.67,-.02],[.49,.005],[.655,.075],[.455,.06],[.585,.15],[.40,.105],[.46,.195]].map(o=>q(...o));for(const [i,j,k] of [[0,1,2],[2,1,3],[2,3,4],[4,3,5],[4,5,12],[4,12,10],[4,10,8],[4,8,6],[6,8,7],[8,10,9],[10,12,11],[12,5,13]])I.push(b[i],b[j],b[k]);tourner(t0,()=>[0,1,0]);continue}
   const np=fin>1?10:5,ns=fin>1?8:4,nt=fin>1?3:2,g2=ailes
   for(let i=0;i<np;i++){const g=i/(np-1),L=(.215+.085*sin(PI*min(1,.12+g*.86))-.012*g)*g2,base=k=>mi(os[k].W,os[k].H,g**.9),a0=mix(1.40,.10,g**1.12),a1=mix(1.62,.98,g),[b0,b1]=[base(0),base(1)]
    plume({f,L,W:fin>1?.0215:.036,n:fin>1?5:3,larg:digitee,courbe:.20,poses:[{x:b0[0],z:b0[1],a:a0},{x:b1[0],z:b1[1],a:a1,l:.94}],range:[mix(1.18,1.62,g),mix(.02,-.015,g),L*1.02,mix(.006,.013,g)],y:-.0035*(1-g)-.002,vrille:.16,tombe:.09})}
   for(let i=0;i<ns;i++){const g=(i+.35)/ns,L=mix(.200,.205,g)*g2,b0=mi(os[0].E,os[0].W,g),b1=mi(os[1].E,os[1].W,g);plume({f,L,W:fin>1?.0240:.042,n:fin>1?3:2,larg:ronde,courbe:.06,poses:[{x:b0[0],z:b0[1],a:mix(1.70,1.44,g)},{x:b1[0],z:b1[1],a:mix(1.80,1.64,g)}],range:[mix(.62,1.20,g),-.012,L*.98,mix(.012,.007,g)],y:-.0015+.0018*(i%2),vrille:.14,tombe:.05})}
   for(let i=0;i<nt;i++){const g=(i+.6)/nt,L=mix(.150,.190,g)*g2,b0=mi(os[0].S,os[0].E,g),b1=mi(os[1].S,os[1].E,g);plume({f,L,W:fin>1?.0310:.042,n:fin>1?3:2,larg:ronde,courbe:.05,poses:[{x:b0[0],z:b0[1],a:mix(1.86,1.70,g)},{x:b1[0],z:b1[1],a:mix(1.9,1.8,g)}],range:[mix(.30,.62,g),-.03,L,.014],y:.002+.0015*(i%2),vrille:.10,tombe:.05})}
   if(fin>1)for(let i=0;i<10;i++){const g=i/9,s=mix(.16,.97,g),b0=le(os[0],s),b1=le(os[1],s),L=mix(.098,.080,g)*g2;plume({f,L,W:.0255,n:2,larg:ronde,poses:[{x:b0[0],z:b0[1]+.020*(1-g),a:s<.78?mix(1.78,1.42,s/.78):mix(1.42,.62,(s-.78)/.2)},{x:b1[0],z:b1[1]+.020*(1-g),a:s<.78?1.74:mix(1.6,1.2,(s-.78)/.2)}],range:[mix(.42,1.42,g),-.062+.012*g,L*1.05,.019],y:.0085-.001*(i%2),vrille:.12,tombe:.02})}
   const nu=fin>1?7:4,nv=fin>1?3:2;for(const cote of fin>1?[1,-1]:[1]){const t0=I.length,L9=[];for(let j=0;j<=nu;j++){const s=j/nu,c0=le(os[0],s),c1=le(os[1],s),av=mix(.044,.012,s**1.4),ar=mix(.085,.026,s),ep=(cote>0?mix(.022,.007,s):-mix(.010,.004,s));L9.push(Array.from({length:nv+1},(_,i)=>{const c=i/nv,dz=mix(-av,ar,c),h=ep*sqrt(max(0,sin(PI*min(1,.06+c*.90))))+.004,th=mix(.34,1.46,s),z=-.135+.115*c+.012*s,r=.116*ventre+.010*sin(PI*c);return pt([f*c0[0],AILE[1]+h,c0[1]+dz],[1,mix(-.4,.4,c),.18+.3*c,1],[f*c1[0],AILE[1]+h,c1[1]+dz],[f*r*sin(th),-.002+r*.96*cos(th),z])}))}nappe(L9);tourner(t0,()=>[0,cote,0])}
  }
  if(fin>1){const c=cos(DOS),s=sin(DOS),bas=(x,y,z)=>[x,y*c-z*s,-(-z*c-y*s)*1],tige=(p,q,r0,r1)=>{const t0=I.length,L9=[p,q].map((o,k)=>Array.from({length:4},(_,i)=>{const h=i*tau/4,r=k?r1:r0;return pt([o[0]+r*cos(h),o[1]+r*sin(h)*.7,o[2]+r*sin(h)*.7],[4,0,k,5])}));nappe(L9,true);tourner(t0,v=>[v[0]-p[0],0,v[2]-p[2]])}
   for(const f of [-1,1]){const h=[f*.040,-.080,.035],d=bas(0,-.075,.004),p=[h[0]+d[0]+f*.008,h[1]+d[1],h[2]+d[2]];tige(h,p,.017,.0085);for(const [x,z] of [[-.026,-.052],[0,-.062],[.026,-.050],[0,.038]]){const e=bas(x,-.004,z);tige(p,[p[0]+e[0],p[1]+e[1],p[2]+e[2]],.0085,.0035)}}}
  const g=new T.BufferGeometry(),nI=new T.BufferAttribute(P.length/3>65535?new Uint32Array(I):new Uint16Array(I),1),norme=X=>{const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(X,3));h.setIndex(nI);h.computeVertexNormals();return h.attributes.normal}
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',norme(P));g.setAttribute('demi',new T.Float32BufferAttribute(Q,3));g.setAttribute('plie',new T.Float32BufferAttribute(F,3));g.setAttribute('plieN',norme(F));g.setAttribute('matiere',new T.Float32BufferAttribute(K,4));g.setIndex(nI);g.boundingSphere=new T.Sphere(V(),1);return g
 }
 N9.oiseau=oiseau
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
 N9.ombre=()=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <begin_vertex>','vec3 pVol,nVol;voler(pVol,nVol);vec3 transformed=pVol;')};d.customProgramCacheKey=()=>'corbeau11-ombre';return d}
 N9.serie=(g,mat,n)=>{const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.boundingSphere=g.boundingSphere;for(const k of ['vol','port']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}const m=new T.InstancedMesh(q,mat,n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.count=0;return m}

 const A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains,canal}=A.outils
 const SERREE={de:-.02,etal:.95,du:[.95,1.12],serre:[.75,1.15],tourne:[.55,1.3,3.1,6.4],nuit:[0,.9],noue:1.42,yeux:1.86,eclate:2.28,pose:3.10,cri:3.32,part:3.86,fin:4.2,heure:x=>x,
  envol:R9.ralenti([[0,1.5],[.10,1.35],[.20,.10],[.50,.13],[.74,1.25],[4,1.3]]),chute:R9.ralenti([[0,1.2],[.12,1],[.22,.14],[.52,.2],[.9,.62],[4,.62]])}
 const GRANDE={de:.98,etal:.98,du:[1.10,1.28],serre:[1.95,1.25],tourne:[1.75,1.30,2.5,6.8],nuit:[.30,2.0],noue:2.62,yeux:3.28,eclate:3.88,pose:5.04,cri:5.34,part:99,fin:6.48,seul:1.62,heure:R9.ralenti([[0,1],[3.34,1],[3.50,.13],[3.80,.13],[3.88,1.2],[7,1]],7),
  envol:R9.ralenti([[0,1.5],[.10,1.35],[.21,.08],[.76,.10],[1.04,1.2],[4,1.3]]),chute:R9.ralenti([[0,1.2],[.12,1],[.24,.10],[.78,.12],[1.25,.55],[4,.5]])}
 for(const Q of [SERREE,GRANDE])Q.EC=Q.heure(Q.eclate)
 const N=132,PRES=9,LOIN=62,tour=(x,[x0,l,v0,v1])=>{const u=(x-x0)/l,e=u<0?0:u<1?u*u*u-u*u*u*u/2:u-.5;return v0*x+v1*l*e}
 let B=null
 if(riche&&layered){
  const G=[];for(const f of [0,1,2])coulisses.file.push(()=>G[f]=oiseau(f))
  coulisses.file.push(()=>{
   const mat=plumage(),series=[[2,PRES+1],[1,LOIN],[0,N]].map(([f,n])=>{const m=N9.serie(G[f],mat,n);m.castShadow=false;m.visible=false;world.add(m);return m})
   const o=N9.serie(G[0],mat,N);o.customDepthMaterial=N9.ombre();o.castShadow=true;o.visible=false;o.userData.combien=0;Object.defineProperty(o,'frustumCulled',{get:()=>false,set(){}});o.onBeforeShadow=()=>o.count=o.userData.combien;o.onAfterShadow=()=>o.count=0;world.add(o)
   N9.objets={series,ombre:o,plumes:plumes9(96)}
  })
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
  const AZ=-.50,VERS=[sin(-AZ),cos(AZ)],DROITE=[-VERS[1],VERS[0]]
  const vols=(k,Q)=>{
   const r=dice(k),O=[];for(let i=0;i<N;i++){
    const ruban=i%2,h=clamp((i+.5)/N+r(-.03,.03)),o={i,h,a:ruban*PI+h*7.6+r(-.16,.16),e:r(),y:.20+2.75*h+r(-.17,.17),de:Q.etal*((1-h)*.55+.45*r())+Q.de,du:r(...Q.du),ph:r(tau),fq:r(15,20),t:r(.80,1.02),v:[5.6,8.4,11.5][i%3]*r(.88,1.12),m:r(.10,.95),p:r(),frole:0}
    const g=r(-1.7,1.7);o.P0=[3.2+g*1.3,r(-16.5,-14.5),r(10.2,12)];o.P1=[4.9+g,-7.4,7.9+r(-.8,.9)];O.push(o)}
   if(!R9.doux)[[-1.05,.35],[1.2,.55],[-1.5,-.12],[1.55,-.05],[-.7,.95],[.85,1.0]].forEach((q,k)=>O[k*20+9].frole=q)
   for(const o of O){const x=o.de+o.du,p=colonne(o,x,Q),q=colonne(o,x-.05,Q),l=2.4/(hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])||1);o.P3=p;o.P2=[p[0]-(p[0]-q[0])*l,p[1]-(p[1]-q[1])*l+.8,p[2]-(p[2]-q[2])*l+.4]
    const e=colonne(o,Q.EC,Q);o.al=atan2(e[2]-1.25,e[0]*DROITE[0]+e[1]*DROITE[1]);if(o.al<-PI/2)o.al+=tau}
   [...O].sort((p,q)=>p.al-q.al).forEach((o,j)=>{const a=mix(-.20,PI+.20,(j+.5)/N),z=(o.p-.58)*1.15,c=cos(a)*o.v,w=z*o.v;o.D=[c*DROITE[0]+w*VERS[0],c*DROITE[1]+w*VERS[1],(sin(a)*.86+.06)*o.v]})
   return O
  }
  const colonne=(o,x,Q,R=[0,0,0])=>{const k=ease((x-Q.serre[0])/Q.serre[1]),serre=mix(2.6,1.12,k),galbe=.84+.30*((o.h-.42)/.5)**2,r=serre*galbe*(.90+.20*o.e),a=o.a+tour(x,Q.tourne);R[0]=r*cos(a);R[1]=r*sin(a);R[2]=o.y+.05*sin(x*5+o.ph)+.4*(1-k)*o.e;return R}
  const b3=(p,q,r,s,u,R=[0,0,0])=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;for(let k=0;k<3;k++)R[k]=a*p[k]+b*q[k]+c*r[k]+d*s[k];return R}
  const lieu=(o,X,oeil,R,Q)=>{
   const x=min(Q.EC,Q.heure(X));if(x<o.de)return null;if(x<o.de+o.du){const u=(x-o.de)/o.du;return b3(o.P0,o.P1,o.P2,o.P3,u*(1.25-.25*u),R)}
   if(X<=Q.eclate)return colonne(o,x,Q,R)
   const T9=Q.envol(X-Q.eclate),p=o.E??=colonne(o,Q.EC,Q),m=.5*T9*T9
   if(o.frole&&!o.F){const [w,y]=o.frole,l=hypot(oeil[0],oeil[1]),n=[oeil[0]/l,oeil[1]/l],but=[oeil[0]*.98-n[1]*w,oeil[1]*.98+n[0]*w,oeil[2]+y];o.F=o.D=but.map((v,k)=>(v-p[k])/.62)}
   R[0]=p[0]+o.D[0]*T9*(1+.2*T9);R[1]=p[1]+o.D[1]*T9*(1+.2*T9);R[2]=p[2]+o.D[2]*T9+(o.frole?1.2:3.0)*m;return R
  }
  const pose=new T.Object3D(),va=V(),vb=V(),ici=[0,0,0],avant9=[0,0,0],n=[0,0,0],ecarts=new Float32Array(N+1),V4=new Float32Array(4),Q4=new Float32Array(4),quatre=(q,a,b,c,d)=>{q[0]=a;q[1]=b;q[2]=c;q[3]=d;return q}
  const placer=(x,y,z,rx,ry,rz,s)=>{pose.position.set(x,y,z);pose.rotation.set(rx,ry,rz,'YXZ');pose.scale.setScalar(s);pose.updateMatrix()},ecrire=(m,i)=>{m.instanceMatrix.array.set(pose.matrix.elements,i*16);const g=m.geometry.attributes;g.vol.array.set(V4,i*4);g.port.array.set(Q4,i*4)}
  function nuer(p,S,X){
   const Q=S.E.Q,{yeux:YEUX,eclate:ECLATE,pose:POSE,cri:CRI,part:PART}=Q;n[0]=n[1]=n[2]=0;const {series,ombre}=N9.objets,sh=sin(S.h),ch=cos(S.h),o9=R9.oeil,ox=o9.x-S.x,oz=o9.z-S.z,oeil=[ox*ch-oz*sh,-ox*sh-oz*ch,o9.y-S.sol],axe=[-oeil[0],-oeil[1],1.62-oeil[2]],l2=axe[0]**2+axe[1]**2+axe[2]**2,ouvre=etape(YEUX-.22,YEUX-.02,X)*(1-etape(ECLATE-.04,ECLATE+.02,X));let na=0,nd=0;S.pres??=3;S.moyen??=11
   for(const o of S.vols){
    const q=lieu(o,X,oeil,ici,Q);if(!q)continue;const w=lieu(o,X-1/90,oeil,avant9,Q)||q
    if(ouvre>0){const u=((q[0]-oeil[0])*axe[0]+(q[1]-oeil[1])*axe[1]+(q[2]-oeil[2])*axe[2])/l2;if(u>0&&u<.93){const e0=q[0]-oeil[0]-axe[0]*u,e1=q[1]-oeil[1]-axe[1]*u,e2=q[2]-oeil[2]-axe[2]*u,l=hypot(e0,e1,e2)||1,r=(1.42*u+.22)*ouvre;if(l<r){const k=(r-l)/l;q[0]+=e0*k;q[1]+=e1*k;q[2]+=e2*k;w[0]+=e0*k;w[1]+=e1*k;w[2]+=e2*k}}}
    const x=S.x-q[1]*sh+q[0]*ch,z=S.z-q[1]*ch-q[0]*sh,y=S.sol+q[2],dx=q[0]-w[0],df=q[1]-w[1],dy=q[2]-w[2],wx=-df*sh+dx*ch,wz=-df*ch-dx*sh,L9=hypot(dx,df,dy)||1e-6,D=hypot(x-o9.x,y-o9.y,z-o9.z);if(D>24||q[2]>15)continue
    const cap=L9>1e-5?atan2(-wx,-wz):o.cap||0,mont=clamp(atan2(dy,hypot(dx,df)),-1.0,.9),vir=o.cap===undefined?0:angleDiff(cap,o.cap);o.cap=cap;const lent=X>ECLATE?1:0,xo=min(Q.EC,Q.heure(X)),T9=X>ECLATE?Q.EC+Q.envol(X-ECLATE):xo,ph=o.ph+o.fq*T9,col=xo>o.de+o.du&&X<ECLATE;o.rz=mix(o.rz||0,clamp(vir*9,-1.05,1.05),.3)
    const roulis=col?.60:lent?.45*sin(o.ph*2):o.rz,am=lent?mix(.95,.72,o.p):xo<o.de+o.du*.7&&dy<0?.26:.72,plane=xo<o.de+o.du*.7&&dy<0?.22:.05
    ecarts[nd++]=D;const f=D<=S.pres&&n[0]<PRES?0:D<=S.moyen&&n[1]<LOIN?1:2,m=series[f];if(D<(ouvre>.5?.95:.42))continue;quatre(V4,ph,am,0,plane);quatre(Q4,o.p>.7&&lent?.8:0,.12*sin(o.ph*3),-mont*.5,0);placer(x,y,z,mont,cap,roulis,o.t*(o.frole?1.1:1));ecrire(m,n[f]++);if(na<N)ecrire(ombre,na++)
   }
   if(nd){const E=ecarts.subarray(0,nd).sort();S.pres=min(3.4,E[min(nd,PRES)-1]*1.02);S.moyen=min(11,E[min(nd,PRES+LOIN)-1])}
   if(Q.seul&&X<Q.seul+.9){
    const w=X-Q.seul,vol9=ease(w/.8),[s,f,y]=w<0?piste([[0,-2.5,-2.9,2.7],[.30,-1.02,-.72,1.12],[.50,-.16,.38,.44],[.62,0,.56,.198],[9,0,.56,.198]],X):[.95*vol9*vol9,.56-.4*vol9,.198+2.3*vol9*vol9],plie=w<0?ease((X-.64)/.26):0,cri=max(sin(PI*clamp((X-.92)/.17)),.7*sin(PI*clamp((X-1.13)/.13))),freine=ease((X-.30)/.16)*(1-ease((X-.60)/.08)),[x,z]=devant(S,s,f)
    placer(x,S.sol+y-(plie?.014*sin(PI*clamp((X-.62)/.2)):0),z,w<0?mix(mix(-.18,.95,freine),DOS-.24*cri,ease((X-.56)/.14)):mix(DOS,.35,vol9),S.h-mix(.95,.32,ease((X-.28)/.4)),w<0?.32*(1-ease((X-.25)/.3)):0,1.32);quatre(V4,w<0?X*(X<.30?3:24):X*23,w<0?mix(.18,1.05,freine)*(1-plie):1.05,plie,w<0?.14*(1-freine):.05);quatre(Q4,max(0,cri),X<.74?0:X<.86?-.42*ease((X-.74)/.08):mix(-.42,.30,ease((X-.86)/.10)),-.25*plie+.42*cri,w<.3&&X>.34?1:0);ecrire(series[0],n[0]++);if(na<N)ecrire(ombre,na++)
   }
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
     [1.26,u=>({de:[mix(.86,.74,u),mix(2.75,2.45,ease(u)),mix(.20,.24,u)],a:[0,.50,mix(.34,.30,u)],f:mix(38,35,ease(u))})],
     [GRANDE.noue,u=>({de:[mix(1.0,1.9,u),mix(6.8,5.4,ease(u)),mix(.34,.56,u)],a:[mix(1.7,.1,ease(u*1.05)),mix(-4.5,-.4,ease(u*1.1)),mix(4.2,1.5,ease(u*1.05))],f:mix(56,46,u)})],
     [GRANDE.yeux-.06,u=>({phi:mix(-.80,-.52,u),D:mix(5.3,4.2,ease(u)),y:mix(.45,.9,u),vise:1.42,cote:-.25,f:42})],
     [GRANDE.eclate-.02,(u,X)=>({phi:mix(-.32,-.18,u),D:mix(3.10,2.55,ease(u)),y:mix(1.22,1.18,u),vise:mix(1.60,1.30,etape(3.56,3.84,X)),cote:-.10,f:36})] ,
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
const manteau={}
{
 const M9=manteau
 const sn=x=>{x-=Math.floor(x/6.283185307179586+.5)*6.283185307179586;if(x>1.5707963267948966)x=3.141592653589793-x;else if(x<-1.5707963267948966)x=-3.141592653589793-x;const y=x*x;return x*(1-y*(1/6-y*(1/120-y*(1/5040-y/362880))))},cs=x=>sn(x+1.5707963267948966)
 const NX=88,NY=44,W=NX+1,H=NY+1,N=W*H
 const SERRE={stop:1.30,route:1.34,leve:1.42,monte:.40,arrache:2.02,coupe:2.54,passe:.24,chute:1,fin:4.2},GRAND={stop:2.32,route:1.62,leve:2.62,monte:.66,arrache:3.70,coupe:4.24,passe:.30,chute:.74,fin:6.7}
 Object.assign(M9,{NX,NY,W,H,N,SERRE,GRAND})
 M9.marche=(x,Q=SERRE)=>{x=clamp(x/Q.stop);return Q.route*(x*(1.32-.32*x*x)+.026*sn(x*8*PI)*(1-x))}
 M9.tete=(x,Q=SERRE)=>-.42*(1-ease((x-Q.leve)/Q.monte))
 const profil=[[2.52,.020,.30,0],[2.485,.13,.26,0],[2.42,.28,.185,0],[2.30,.435,.10,.008],[2.13,.570,.030,.014],[1.93,.660,-.012,.019],[1.72,.695,-.035,.022],[1.52,.665,-.035,.022],[1.36,.620,-.015,.018],[1.25,.640,.0,.018],[1.14,.745,.0,.024],[1.02,.790,.0,.038],[.84,.800,.0,.058],[.63,.800,.0,.074],[.42,.840,.0,.088],[.21,.890,.0,.098],[.07,.955,.0,.106],[.018,1.05,.0,.112]]
 const courbe=(L,u)=>{const n=L.length-1,x=clamp(u)*n,i=min(n-1,floor(x)),f=x-i,p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(n,i+2)];return q.map((_,k)=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-s[k])*f*f+(3*q[k]-p[k]-3*r[k]+s[k])*f*f*f))}
 const jour=y=>{const k=(y-1.63)/.47;return k>-1&&k<1?.80*Math.pow(1-k*k,.55):0}
 const B9=(()=>{const T9=new Float32Array(N*8);for(let j=0;j<H;j++){const v=j/NY,[y,r,z,a]=courbe(profil,v),o=jour(y);for(let i=0;i<W;i++){const u=i/NX,e=min(u,1-u),th=o+(tau-2*o)*u,k=(j*W+i)*8
   const q=th*11+.9*sn(th*2+.7)+.5*sn(th*5+2.1),fold=(Math.pow(abs(cs(q*.5)),.8)*1.72-1)*(.72+.28*sn(th*3+1.3))+.16*sn(th*27+3*v)
   T9[k]=sn(th);T9[k+1]=y;T9[k+2]=r+(o>0?.045*Math.exp(-e*34)*min(1,o*1.6):0);T9[k+3]=z-(o>0?.135*Math.exp(-e*11)*min(1,o*1.5):0);T9[k+4]=fold*a*(o>0?min(1,.15+e*8):1);T9[k+5]=cs(th);T9[k+6]=e;T9[k+7]=sn(th*2)}}return T9})()
 M9.COL=(()=>{let j=0;while(j<NY&&(B9[j*W*8+1]>1.4||jour(B9[j*W*8+1])>0))j++;return j+1})()
 const NL=9,TT=60,retarder=Q=>{const n=Math.ceil((Q.stop+1.7)*TT),L=Array.from({length:NL},()=>({a:new Float32Array(n+1),l:new Float32Array(n+1)}));for(let k=0;k<NL;k++){const v=k/(NL-1),w=mix(26,7.2,v),z=mix(.9,.34,v);let x=0,s=0,y=0,r=0;for(let i=0;i<=n;i++){L[k].a[i]=x;L[k].l[i]=y;for(let q=0;q<4;q++){const h=1/TT/4,X=(i+q/4)/TT,but=M9.marche(X,Q),cote=.030*sn(clamp(X/Q.stop)*4*PI)*(1-ease((X-Q.stop)/.2));s+=((but-x)*w*w-2*z*w*s)*h;x+=s*h;r+=((cote-y)*w*w-2*z*w*r)*h;y+=r*h}}}return L}
 const lire=(L,k,X)=>{const x=clamp(X*TT,0,L[0].a.length-1.001),i=floor(x),f=x-i,q=clamp(k,0,1)*(NL-1),j=min(NL-2,floor(q)),g=q-j,A=(o,m)=>mix(o[m][i],o[m][i+1],f);return [mix(A(L[j],'a'),A(L[j+1],'a'),g),mix(A(L[j],'l'),A(L[j+1],'l'),g)]}
 const porter=(X,P,main=0,Q=SERRE)=>{
  const {stop:STOP,route:ROUTE}=Q,retard=Q.retard??=retarder(Q),a9=M9.tete(X,Q),pas9=clamp(X/STOP)*4*PI,marche=X>0&&X<STOP?1:0,souffle=sn(X*2.6)*.5+.5,g=[max(0,sn(pas9)),max(0,-sn(pas9))].map(v=>v*marche)
  const gonfle=sn(X*3.1),balance=cs(X*3.1)
  for(let j=0;j<H;j++){
   const v=j/NY,y0=B9[j*W*8+1],bas=clamp((1.22-y0)/1.2),[av,la]=lire(retard,bas,X),w=ease((y0-1.12)/.34),c=cs(a9*w),s=sn(a9*w),bob=(.5-.5*cs(pas9*2))*.026*marche*(1-.8*bas),dz=ROUTE-av,y=y0-1.5,sud=bas>.86?(bas-.86)/.14:0,dx=la*(.4+.9*bas),hg=(y0-.44)/.27,gh=marche&&bas>.2?Math.exp(-hg*hg)*.15:0
   for(let i=0;i<W;i++){
    const k=(j*W+i)*8,n=(j*W+i)*3,si=B9[k],co=B9[k+5],d2=B9[k+7],r=B9[k+2]+B9[k+4]*(1+.22*bas*(gonfle*(1-2*si*si)+balance*d2)),x=si*r,z=-co*r*.96+B9[k+3]
    let px=x+dx,py=1.5+c*y-s*z+bob,pz=s*y+c*z+dz
    if(gh>.004&&co>.1)for(const f of [0,1])if(g[f]>0){const e=(x-(f?-.21:.21))/.19,q=gh*g[f]*Math.exp(-e*e);pz-=q;py+=q*.12}
    if(sud){px+=si*.05*sud*souffle;pz-=co*.05*sud*souffle;py+=.012*sud*(1+B9[k+7])}
    if(main>0){const e=hypot(px-.10,py-1.16,pz-dz+.60)/.42,q=main*Math.exp(-e*e);px+=q*.10;py+=q*.03;pz-=q*.13}
    P[n]=px;P[n+1]=max(.012,py);P[n+2]=pz}}
 }
 const voile=(X,P,o,Q=SERRE)=>{const L9=sqrt(o[0]*o[0]+(o[1]-1.42)*(o[1]-1.42)+o[2]*o[2])||1,n1=1-1.12/L9,but=[o[0]*n1,1.42+(o[1]-1.42)*n1,o[2]*n1]
  const s=clamp((X-Q.arrache)/(Q.coupe-Q.arrache)),T9=.60*(1-Math.pow(1-s,2.3))+.55*Math.pow(s,4.2)
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const n=(j*W+i)*3,u=i/NX,v=j/NY,a=2*u-1,d=hypot((1-u)*1.35,v*.85),q=clamp(T9*1.85-d*.44);if(q<=0)continue
   const e=ease(min(1,q*1.35)),w=q*q*(1.6-.6*q)
   const cx=mix(.35,but[0],w),cy=mix(1.45,but[1]+.05,w)+.30*sin(PI*w),cz=mix(-.75,but[2],w),g=mix(.62,1.38,w*w),ph=T9*8.5
   const pli=.17*sin(3.4*a+2.6*v-ph)+.095*sin(7.3*a-4.2*v-ph*1.35+1)+.055*cos(atan2(v+.05,1.05-u)*17+ph*.4)*(.25+d)+w*(.034+.026*sin(4.1*a-3*v+1))*sin(31*a+7*v+1.6*sin(3.3*v+ph*.4)-ph*.6),x1=cx+a*1.62*g+.10*sin(5*v+ph),y1=cy+(.52-v)*2.3*g+.16*sin(4.1*a+ph*.8)-.20*a*a,z1=cz+pli*(1.15+.5*w)-.25*(1-a*a)+.35*(v-.5)*(1-w)
   const h=sin(PI*e)*.30;P[n]=mix(P[n],x1,e)+h*.6*(a>0?1:-.3);P[n+1]=max(.02,mix(P[n+1],y1,e)+h*.35);P[n+2]=mix(P[n+2],z1,e)-h*.9}
 }
 const passer=(m,P,R9)=>{
  const ph=m*7;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const n=(j*W+i)*3,u=i/NX,v=j/NY,a=2*u-1,x=R9.cote*(m*m*2.3+.5*m)-a*1.05+.10*sin(5*v+ph)*(1+m),y=(.5-v)*1.55+1.1*m*m+.2*m+.10*sin(4*a+ph),z=.80+.35*m+.09*sin(3.6*a+2.2*v-ph)+.05*sin(8*a-3*v-ph*1.3)+(.020+.012*sin(3*a+2*v))*sin(23*a+5*v+1.4*sin(3*v+ph*.4)-ph*.7)+.35*m*(1-a)*.5
   for(let c=0;c<3;c++)P[n+c]=R9.o[c]+R9.d[c]*x+R9.h[c]*y+R9.f[c]*z}
 }
 const TOUCHE=.56,PAN=NX-8,ROND=.05,TAS=c=>c<0?[-1.62,-.30,.62]:[1.44,-.36,0],PLI=.22,RX=.90,RZ=.74
 const dos=x=>Math.pow(abs(cs(x*.5)),.8)*1.72-1,rond=(x,z,a,b,c,d)=>Math.exp(-(((x-a)/c)**2)-(((z-b)/d)**2))
 const tuyau=(h,r)=>11*h+1.2*sn(2*h+1)+.8*sn(3*h+2.5)+1.5*sn(2.8*r+h),ampleur=h=>.80+.34*sn(2*h+1.9)+.26*sn(5*h+.4)
 const bord=h=>(1+.06*sn(3*h+.6)+.04*sn(5*h+2)+.056*ampleur(h)*dos(tuyau(h,1)))/sqrt((sn(h)/RX)**2+(cs(h)/RZ)**2)
 const relief=(x,z)=>{
  const h=atan2(x,-z),r=sqrt(x*x+z*z)/bord(h),plat=.016*(r<1?1:1-ease((r-1)/.12));if(r>=1.3)return [0,0,0];const calme=1-.62*rond(x,z,-.20,-.46,.32,.44)
  const masse=.44*rond(x,z,.18,.08,.35,.29)+.27*rond(x,z,-.34,.10,.27,.25)+.09*rond(x,z,-.02,-.30,.52,.22)
  const a1=.052*ease((r-.04)/.24)*(1-ease((r-.60)/.32))*calme,a2=.086*ampleur(h)*ease((r-.12)/.42)*(1-.50*ease((r-.80)/.20))*calme
  const p1=5*h+17*r+1.2*sn(2*h+.6)+.9*sn(3*h-1.1)+.5*sn(7*h+2),d1=dos(p1+.4*sn(p1)),d2=max(-.66,dos(tuyau(h,r)))
  return [max(0,masse+a1*d1+a2*(d2+.28))*(r<1?1-r**9:0)+plat,(masse+a1*.4+a2*.72)*(r<1?1-r**5:0)+plat,clamp((a1*d1+a2*d2)/(.6*(a1+a2)+.012),-1,1)]
 }
 const poseSur=(x,z)=>{const [a,b]=relief(x,z),d=a-b;return .5*(a+b)+sqrt(.25*d*d+.0004)}
 let tas9=null;const tas=()=>{if(tas9)return tas9
  const P=new Float32Array(N*3),F=new Float32Array(N*3),A=new Float32Array(N).fill(.6),w=new Float32Array(H),l=new Float32Array(H),L9=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]);porter(9,P)
  for(let j=NY;j>=0;j--)for(let i=0;i<W;i++){if(i)w[j]+=L9(j*W+i-1,j*W+i);if(j<NY)l[j]+=L9(j*W+i,(j+1)*W+i)/W;if(j<NY&&i===NX)l[j]+=l[j+1]}
  for(let j=0;j<H;j++){const r=.52*(1-l[j]/l[0])+.48*Math.exp(-l[j]/.62);for(let i=0;i<=PAN;i++){const n=j*W+i,h=PLI+tau*i/PAN,b=bord(h)*r*.998,x=b*sn(h),z=-b*cs(h),[y,,c]=relief(x,z);F[n*3]=x;F[n*3+1]=y;F[n*3+2]=z;A[n]=c}}
  return tas9={F,A,w,l}}
 const chuter=(X,P,cote=1)=>{
  const {F,w,l}=tas(),s=clamp(X/TOUCHE),haut9=2.45*Math.pow(1-s,1.12),air=1-ease((X-TOUCHE+.10)/.34),va=X*11,penche=.42*air
  for(let j=0;j<H;j++){
   const y0=B9[j*W*8+1],bas=clamp(1-y0/2.5),k=ease((X-TOUCHE+.06-.16*(1-bas))/.46),rr=.50+.13*bas,b2=bas*bas
   for(let i=0;i<=PAN;i++){
    const n=(j*W+i)*3,q=(j*W+i)*8,si=B9[q],co=B9[q+5],h=tau*i/NX,r=B9[q+2]*rr+B9[q+4]*1.15*(1+.5*air*sn(va+4*h))+.05*b2*air*sn(3*h-va*.7)
    let x=si*r,z=-co*r*.96,y=(y0-.018)*.42+b2*air*(.10*sn(3*h+va*.8)+.05*sn(5*h-va*1.2));y+=-z*penche+x*.20*air;z+=(y0*.42)*penche*.8
    P[n]=mix(.10*air+x,F[n],k);P[n+1]=max(.014,mix(haut9+y,F[n+1],k));P[n+2]=mix(z,F[n+2],k)}
   const f=(j*W+PAN)*3,q=(j*W+PAN)*8,ux=mix(B9[q+5],cs(PLI),k),uz=mix(B9[q],sn(PLI),k),ul=sqrt(ux*ux+uz*uz)||1,nx=B9[q]*(1-k),nz=-B9[q+5]*(1-k),ny=k,nl=sqrt(nx*nx+ny*ny+nz*nz)||1,o=clamp((X-TOUCHE-.02)/.60),a=mix(.35+.25*sn(va*.6+bas*2)*air,PI,o*o*(1.7-.7*o)),ca=cs(a),sa=sn(a),pose=ease((a-2.2)/.94),large=w[j]/NX*(1-(.62*ease((l[j]-.7)/1.1)+.36*ease((l[j]-1.6)/.5))*ease((X-TOUCHE)/.3))
   for(let i=PAN+1;i<W;i++){
    const n=(j*W+i)*3,d=large*(i-PAN),e=ROND,c=d/e<a?[e*sn(d/e),e*(1-cs(d/e))]:[e*sa+(d-a*e)*ca,e*(1-ca)+(d-a*e)*sa],x=P[f]+ux/ul*c[0]+nx/nl*c[1],z=P[f+2]+uz/ul*c[0]+nz/nl*c[1],y=P[f+1]+ny/nl*c[1]
    P[n]=x;P[n+2]=z;if(a>1.5){const sol=poseSur(x,z)+min(2*e,c[1])*.42+.012;P[n+1]=max(sol,mix(y,sol,pose))}else P[n+1]=max(.014,y)}
  }
  const [cx,cz,o9]=TAS(cote),co=cs(o9),si=sn(o9);for(let n=0;n<N*3;n+=3){const x=P[n],z=P[n+2];P[n]=cx+x*co-z*si;P[n+2]=cz+x*si+z*co}
 }
 Object.assign(M9,{porter,voile,passer,chuter,tas,PAN,TOUCHE,TAS})

 const A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,clameur,poussiere,onde,riche,grains}=A.outils
 const u9={uFond:{value:new T.Color(0x1742bc)},uDoubl:{value:new T.Color(0xd9b26a)},uOr:{value:new T.Color(0xffcb53)},uClair:{value:new T.Color(0xffe9a8)},uEcusson:{value:null},uGalon:{value:null},uCreux:{value:0},uPorte:{value:0},uBrode:{value:1},uTas:{value:0}};let O11=null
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
     // L'écusson : grand dans le dos, petit sur le c\u0153ur, tissé aussi dans la doublure.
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
 function* broder(g,nom){
  const S=512,encre=(r9,v,b9)=>`rgb(${r9},${v},${b9})`;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,S,S)
  g.save();g.filter='blur(7px)';g.fillStyle=g.strokeStyle=encre(0,190,0);R9.embleme(g,nom,S/2+3,S/2+5,150);g.fill('evenodd');g.lineWidth=16;g.beginPath();g.arc(S/2,S/2+3,214,0,tau);g.stroke();g.restore();yield
  g.save();R9.embleme(g,nom,S/2,S/2,150);g.fillStyle=encre(225,60,110);g.fill('evenodd');g.clip('evenodd');for(let i=-S;i<S;i+=5){g.lineWidth=2.4;g.strokeStyle=encre(255,40,205);g.beginPath();g.moveTo(i,0);g.lineTo(i+S*.55,S);g.stroke();g.lineWidth=1.1;g.strokeStyle=encre(215,60,40);g.beginPath();g.moveTo(i+2.6,0);g.lineTo(i+2.6+S*.55,S);g.stroke()}g.restore();yield
  g.lineJoin='round';R9.embleme(g,nom,S/2,S/2,150);g.lineWidth=6.5;g.strokeStyle=encre(235,70,60);g.stroke();g.lineWidth=2.6;g.strokeStyle=encre(255,40,240);g.stroke()
  for(const [r9,w] of [[236,5],[196,3.5]]){g.lineWidth=w;g.strokeStyle=encre(245,60,190);g.beginPath();g.arc(S/2,S/2,r9,0,tau);g.stroke()}yield
  for(let i=0;i<16;i++){const a=i*tau/16;g.save();g.translate(S/2+216*sin(a),S/2-216*cos(a));g.rotate(a);for(const f of [-1,1]){g.fillStyle=encre(240,60,f>0?200:120);g.beginPath();g.moveTo(-30,f*2);g.quadraticCurveTo(-6,f*19,26,f*3);g.quadraticCurveTo(-2,f*4,-30,f*2);g.fill()}g.fillStyle=encre(255,40,250);g.beginPath();g.arc(38,0,5,0,tau);g.fill();g.restore()}
 }
 function galonner(g,nom){
  const G=galons[bordures[souche12(nom)]?.g||'entrelacs']||galons.entrelacs,W9=256,H9=128,D=(e,h)=>{const [r9,b9]={ombre:[90,20],fil:[235,130],clair:[255,235],fond:[60,20],joyau:[255,200],bord:[240,150]}[e]||[200,120];g.fillStyle=g.strokeStyle=`rgb(${r9},60,${b9})`};g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W9,H9)
  for(const [y,h] of [[2,7],[113,7]]){g.fillStyle='rgb(245,60,185)';g.fillRect(0,y,W9,h);g.fillStyle='rgb(255,40,245)';g.fillRect(0,y+2,W9,2)}for(let i=0;i<16;i++){g.fillStyle='rgb(240,60,170)';g.beginPath();g.arc(8+i*16,124,4,0,tau);g.fill()}
  const n=2;for(let k=-1;k<=n;k++){g.save();g.translate((k+.5)*W9/n,61);g.scale(W9/n/G.pas,46);G.trace(g,D);g.restore()}g.setTransform(1,0,0,1,0,0)
 }
 const uBoule={value:new T.Vector4(0,-99,0,1)},uDevant={value:V(0,0,-1)},sous=new T.MeshLambertMaterial({color:0x06070c,side:T.DoubleSide});sous.customProgramCacheKey=()=>'sous11';sous.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBoule,uDevant})
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMonde;').replace('#include <project_vertex>','#include <project_vertex>\nvMonde=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMonde;uniform vec4 uBoule;uniform vec3 uDevant;').replace('void main() {','void main() {\nvec3 b9=vMonde-uBoule.xyz;float f9=dot(b9,uDevant);if(length(b9)>uBoule.w&&(f9<.2||length(b9-uDevant*f9)>.36))discard;')}
 const encapuchonner=(p,S)=>{const vu=o=>{for(let q=o;q&&q!==p.root;q=q.parent)if(!q.visible)return false;return true};p.head.traverse(m=>{if(m.isMesh&&m!==p.eyes&&m.parent!==p.eyes&&vu(m)&&!Object.values(p.accents).includes(m)){S.mats.push([m,m.material]);m.material=sous}})}
 const boule=p=>{p.head.updateWorldMatrix(true,false);const v=p.head.localToWorld(V(0,M9.TETE,0));uBoule.value.set(v.x,v.y,v.z,.615);uDevant.value.set(0,0,-1).transformDirection(p.head.matrixWorld)}
 M9.TETE=.11
 if(riche&&layered){
  coulisses.file.push(()=>aisance?.figurants?.push(()=>new T.Mesh(new T.BoxGeometry(1,1,1),sous)))
  coulisses.file.push(()=>{
   const toile=(w,h,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=new T.CanvasTexture(c);q.anisotropy=8;q.minFilter=T.LinearMipmapLinearFilter;if(rep)q.wrapS=T.RepeatWrapping;return [c,q]},tiroirs=[]
   const g=new T.BufferGeometry(),I=[],P=new Float32Array(N*3),K=new Float32Array(N*4),U=new Float32Array(N*2);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=j*W+i;U[a*2]=i/NX;U[a*2+1]=1-j/NY;if(j<NY&&i<NX)I.push(a,a+1,a+W,a+1,a+W+1,a+W)}
   porter(9,P);const L9=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]),bas=new Float32Array(N);for(let j=NY-1;j>=0;j--)for(let i=0;i<W;i++)bas[j*W+i]=bas[(j+1)*W+i]+L9(j*W+i,(j+1)*W+i)
   for(let j=0;j<H;j++){let m=0;for(let i=0;i<W;i++)m+=bas[j*W+i]/W;const t9=[0];for(let i=1;i<W;i++)t9.push(t9[i-1]+L9(j*W+i-1,j*W+i));const tot=t9[NX];for(let i=0;i<W;i++){const k=(j*W+i)*4;K[k]=min(t9[i],tot-t9[i]);K[k+1]=m;K[k+2]=t9[i]-tot/2;K[k+3]=clamp(B9[(j*W+i)*8+4]/(.115*max(.12,clamp((2.4-B9[j*W*8+1])/2.2))),-1,1)}}
   for(const [k,x,w] of [['position',P,3],['normal',new Float32Array(N*3),3],['uv',U,2],['patron',K,4],['fond',tas().A,1]])g.setAttribute(k,new T.BufferAttribute(x,w));g.setIndex(I);g.attributes.position.setUsage(T.DynamicDrawUsage);g.attributes.normal.setUsage(T.DynamicDrawUsage)
   const m=new T.Mesh(g,velours());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.visible=false;world.add(m)
   const F9=new Mason();F9.lathe(0,0,0,[[0,.012],[.062,.010],[.074,-.004],[.070,-.018],[0,-.02]],0xe5a93c,4,20,{rx:-PI/2});for(let i=0;i<10;i++){const a=i*tau/10;F9.ball(.056*sin(a),.056*cos(a),-.012,.013,.013,.010,0xffdc77,4,8)}F9.ball(0,0,-.012,.033,.033,.022,0xb01f2a,0,14);const f=group(world);F9.build(f);f.visible=false
   const cape9=p=>(p===a?myLook():p.look)?.cape||(p===a?'azur':'')
   const peindre=p=>{const n=p===a?0:1,o=tiroirs[n]??={E:toile(512,512),G:toile(256,128,true)},nom=R9.nomBlason(p),k=cape9(p);
    if(o.nom!==nom){o.nom=nom;for(const _ of broder(o.E[0].getContext('2d'),nom));o.E[1].needsUpdate=true;R.initTexture?.(o.E[1]);return true}
    if(o.cape!==k){o.cape=k;galonner(o.G[0].getContext('2d'),k);o.G[1].needsUpdate=true;R.initTexture?.(o.G[1]);return true}return false}
   const habiller=p=>{while(peindre(p));const o=tiroirs[p===a?0:1],k=cape9(p),w=wares.cape.items[k]||{main:p.team,second:p.team,hem:gold},c=new T.Color();u9.uEcusson.value=o.E[1];u9.uGalon.value=o.G[1]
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
     else if(x<PASSE){const f=dirige(S,[q.c[0]-q.p[0],q.c[1]-q.p[1],q.c[2]-q.p[2]]),l=hypot(...f)||1,F=f.map(k=>k/l),D=[-F[2],0,F[0]],n=hypot(D[0],D[2])||1;D[0]/=n;D[2]/=n;const H9=[D[1]*F[2]-D[2]*F[1],D[2]*F[0]-D[0]*F[2],D[0]*F[1]-D[1]*F[0]];passer(clamp(x/PASSE),P,{o,f:F,d:D,h:H9,cote:-S.tombe})}
     else chuter((x-PASSE)*Q.chute,P,S.tombe)
     G9.attributes.position.needsUpdate=true;lisser(G9)
     {const f=O11.f,j=M9.COL*W,a9=j*3,b9=(j+NX)*3,vf=S.vf;if(X<ARRACHE){f.position.set(...R9.la(S,(P[a9]+P[b9])/2,-(P[a9+2]+P[b9+2])/2+.045,(P[a9+1]+P[b9+1])/2));f.rotation.set(0,S.h,0)}else{if(!vf)S.vf={x:f.position.x,y:f.position.y,z:f.position.z};const T9=X-ARRACHE,va=min(T9,.78)+.16*(1-Math.exp(-5*max(0,T9-.78))),[dx,,dz]=R9.la(S,1.1*va*S.tombe,1.7*va),y=S.vf.y+2.3*T9-5.2*T9*T9;f.position.set(S.vf.x+dx-S.x,max(S.sol+.03,y),S.vf.z+dz-S.z);f.rotation.set(y>S.sol+.03?T9*17:PI/2,S.h+T9*3,0)}f.visible=X<COUPE||X>COUPE+.3}
     const k=etape(0,geste?.9:.5,X),b9=etape(ARRACHE,COUPE,X);R9.lune(x<0?.74*k*(1-.35*b9):.34*(1-etape(0,.4,x)),x<0?(mix(1,.20,k)+.26*b9)*(1-.25*tait):mix(1.12,1,etape(.05,.8,x)))
     const oe=ouvre;if(x<0&&X>ARRACHE+.04)R9.eclaire(p,S,0,0xffe0b0,9*b9,o[0]*.62+.7,-o[2]*.62,2.3,7);else R9.eclaire(p,S,0,0xffa838,x<0?(1.9+.7*tait*(1+.25*sin(X*31)))*oe:3.5*Math.exp(-x*3),0,x<0?.62:1.2,1.62,x<0?1.5:5);R9.eclaire(p,S,1,0xcfdcff,x<0?30*k*(1-.6*b9):3*Math.exp(-x*3),-1.0,x<0?-2.3-ROUTE+M9.marche(X,Q):-1.4,2.9,8)
     const serre9=X>LEVE-.06&&X<ARRACHE-.10;R9.rayonne(S,[[[-3.0,-6.5,6.6],[-.9,1.4,0],.35,1.1],[[-1.6,-6.8,6.8],[.3,1.6,0],.25,.8],[[1.4,-6.6,6.7],[1.7,1.2,0],.3,.9],[[3.0,-6.4,6.5],[2.6,.6,0],.2,.7],[[-.2,-6.8,7],[-.2,1.9,0],.14,.5]],x<0?.26*k*(serre9?.4:1):.30*(1-etape(.1,.9,x)),x<0?0xbfd0ff:0xffd79a)
     return r}
   })(),
   fin(p,S){S.son9?.taire(.4);this.rendre(S,0);R9.eclaircir(p,S);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;p.root.visible=true;p.oeil11=undefined;if(p.cape)parade.souffler(p,0);if(p.eyes)p.eyes.visible=true;A.nuit=0;tribunes.chut=0;O11.m.visible=O11.f.visible=false}})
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
const coiffe13={pour:new Set(['foudre','ciel','corbeaux','cape'])}
if(!R.software){
 const C=coiffe13,{atan2,floor}=Math,N=40,RAB=.17,TETE=.943,coupes=new Map()
 const paroi=g=>{const P=g.attributes.position.array,I=g.index?.array,n=I?I.length:P.length/3,L=new Float32Array(N).fill(9)
  for(let i=0;i<n;i+=3){const a0=(I?I[i]:i)*3,a1=(I?I[i+1]:i+1)*3,a2=(I?I[i+2]:i+2)*3,y0=P[a0+1],y1=P[a1+1],y2=P[a2+1];if(min(y0,y1,y2)>-.13||max(y0,y1,y2)<-.215)continue
   for(let j=0;j<=4;j++)for(let k=0;k<=4-j;k++){const u=j/4,v=k/4,w=1-u-v,y=y0*u+y1*v+y2*w;if(y>-.13||y<-.215)continue;const x=P[a0]*u+P[a1]*v+P[a2]*w,z=P[a0+2]*u+P[a1+2]*v+P[a2+2]*w,r=hypot(x,z);if(r<.24)continue;const s=floor(((atan2(x,-z)/tau+1)%1)*N)%N;L[s]=min(L[s],r)}}
  const pres=L.map((_,s)=>min(.46,L[s],L[(s+1)%N],L[(s+N-1)%N]))
  return pres.map((_,s)=>.5*pres[s]+.25*(pres[(s+1)%N]+pres[(s+N-1)%N])-.03)}
 const RANGS=[[.285,0,.585,0,.84,.45],[.322,0,.652,0,.86,.80],[.350,.10,.690,.28,.88,1.05],[.372,.45,.712,.55,.93,1.15],[.388,.80,.732,.80,.97,1.10],[.40,1,.750,.95,1,.90],[.40,1,.768,1,1,.55]]
 const tailler=g=>{let q=coupes.get(g);if(q)return q;const W=paroi(g),M=new Smith();M.on('body')
  M.patch((u,v,i,j)=>{const [r0,k,y,w,sz,o]=RANGS[j],a=tau*u,r=mix(r0,W[i%N],k);return [r*sin(a),y+w*RAB,-r*sz*cos(a),o]},N,RANGS.length-1,7,{out:[0,.72,0]})
  q=M.suitGeometry();const S=q.attributes.skinIndex.array,P=q.attributes.skinWeight.array;for(let j=0,n=0;j<RANGS.length;j++)for(let i=0;i<=N;i++,n++){S[n*4]=0;S[n*4+1]=1;P[n*4]=1-RANGS[j][3];P[n*4+1]=RANGS[j][3]}
  coupes.set(g,q);return q}
 C.mettre=p=>{if(!p.suit?.isSkinnedMesh||!p.head.visible||!p.worn?.heaume)return;const g=tailler(p.worn.heaume.m.geometry);let m=p.coiffe13
  if(!m){m=p.coiffe13=new T.SkinnedMesh(g,p.cloak);m.bind(new T.Skeleton([p.body,p.head],[new T.Matrix4(),new T.Matrix4().makeTranslation(0,-TETE-RAB,0)]),new T.Matrix4());m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.userData.suit=true;m.name='coiffe13'}
  m.geometry=g;m.material=p.cloak;m.visible=p.suit.visible;p.root.add(m)}
 C.oter=p=>{const m=p?.coiffe13;if(m){m.visible=false;m.removeFromParent()}}
 {const A=apparat,d0=A.debut,p0=A.pas,f0=A.fin;A.pas=(p,x,k)=>{p0(p,x,k);const q=A.en?.p,m=q?.coiffe13;if(m?.parent)m.visible=q.suit.visible&&q.head.visible};A.debut=(p,d,cle)=>{const S=d0(p,d,cle);if(C.pour.has(S.cle))C.mettre(p);return S};A.fin=p=>{const S=A.en;if(S&&(!p||S.p===p))C.oter(S.p);f0(p)}}
}
//@@ gradins.js
'use strict'
const auxGradins={assis:false,place:'rang',pres:false,cap:0,site:0,renom:20,mise:null,film:null,tableau:null,sortie:0,parti:false,rasseoir:false}
{
 const G=auxGradins,P=presente,PAS=tribunes.pas,{rang,haut}=tribunes.outils,dom=typeof document.createElement==='function'&&!!document.body,etape=(a0,a1,x)=>ease((x-a0)/(a1-a0)),un=L=>L[Math.floor(Math.random()*L.length)]
 {const n=keep.get('renom',20);G.renom=Number.isFinite(+n)&&n!==null?clamp(Math.floor(+n),0,999):20}
 const PLACES={
  rang:{nom:'Premier rang',travee:26,rang:0,oeil:[0,1.06,-.06],f:42,bas:-.075,moi:false},
  coeur:{nom:'Parmi les tiens',travee:27,rang:0,oeil:[.74,2.95,3.3],f:41,bas:-.075,moi:true},
  galerie:{nom:'Tout en haut',travee:37,rang:4,oeil:[0,1.62,-.5],f:40,bas:.02,moi:false}}
 G.places=PLACES
 const titres9=[[180,'Oracle de Heaumebourg'],[100,'Voix des tribunes'],[60,'\u0152il exercé'],[30,'Fidèle des gradins'],[0,'Nouvelle tête']]
 G.titre=()=>titres9.find(q=>G.renom>=q[0])[1]
 const garder=()=>keep.set('renom',G.renom),signe9=n=>n>0?'+'+n:n<0?'\u2212'+-n:'0'
 const peuple=()=>typeof cohue==='object'&&cohue.plans.length===40?cohue:null
 function fauteuil(k){
  const o=PLACES[k];if(o.pret&&(o.pret.vrai||!peuple()))return o.pret
  const h0=o.travee*PAS,haute=o.rang===4,R=haute?25.9:rang(o.rang)+.64,y=haute?5.3:haut(o.rang),C=peuple(),L=(C?C.plans[o.travee]:[]).map(j=>[j,C.gens[j]]).filter(([,g])=>g.metier!==11).map(([j,g])=>[j,g,angleDiff(atan2(g.x,g.z),h0)*R]),ici=L.filter(q=>q[1].rang===o.rang).sort((p,q)=>abs(p[2])-abs(q[2]));let x=0;const libres=[]
  if(ici.length&&!haute){const [j,,x0]=ici[0];libres.push(j);x=x0;const v=ici.slice(1).sort((p,q)=>abs(p[2]-x0)-abs(q[2]-x0))[0];if(v&&abs(v[2]-x0)<.95){libres.push(v[0]);x=(x0+v[2])/2}for(const q of ici)if(!libres.includes(q[0])&&abs(q[2]-x)<1.02)libres.push(q[0])}
  const oeil=x+o.oeil[0];for(const [j,g,X] of L)if(!libres.includes(j)){const r=hypot(g.x,g.z)-R,w=r/max(o.oeil[2],.01);if(o.moi&&hypot(X-oeil,r-o.oeil[2])<2.35||o.moi&&r>.3&&w<1&&abs(X-mix(x,oeil,w))<.56||abs(X-oeil)<(haute?1.15:.8)&&abs(r-o.oeil[2])<.75||!haute&&r>-.3&&r<o.oeil[2]&&abs(X-oeil)<.9&&(g.metier===4||g.metier===8||g.metier===9||['hennin','fou','capuche','bourrelet','paille'].includes(C.types[g.type].nom)))libres.push(j)}
  const h=h0+x/R;return o.pret={h,R,x:R*sin(h),z:R*cos(h),y,libres,vrai:!!C}
 }
 const vider=(s,oui)=>{const C=peuple(),q=C?.champs?.uGens.value;if(!q?.image)return;for(const j of s.libres)q.image.data[j*24+7]=oui?0:C.gens[j].taille;q.needsUpdate=true}
 const point=(s,[x,y,r])=>{const R=s.R+r,h=s.h+x/R;return [R*sin(h),s.y+(s.R>25?0:.35)+y,R*cos(h)]}
 let rambarde=null
 function monter(){
  if(rambarde||R.software||!layered)return;const s=fauteuil('rang'),M=new Mason(),g=grain,chene=0x7d5232,or=0xf0b445;G.rambarde=rambarde=group(land);rambarde.visible=false
  for(let i=-4;i<=4;i++)M.at(0,0,0,s.h+i*.0512,()=>{M.box(0,3.21,20.74,1.09,.1,.2,chene,g.bois);M.box(0,3.28,20.74,1.1,.05,.26,0x9c6b41,g.bois);M.box(-.53,2.86,20.74,.12,.7,.12,chene,g.bois);M.lathe(-.53,3.3,20.72,[[.03,0],[.034,.012],[.022,.02],[.036,.042],[.03,.066],[0,.076]],or,0,18)
   const n=4;for(let k=0;k<n;k++){const x0=-.545+1.09*k/n,x1=x0+1.09/n,c=(i+k)%2?0x2257ad:0xf3e4c4;for(const f of [1,-1]){const z=20.6-.012*f,q=[[x0,3.23,z],[x1,3.23,z],[x1,2.74,z-.02],[(x0+x1)/2,2.58,z-.03],[x0,2.74,z-.02]];M.sheet(f>0?q:q.reverse(),c,0,{single:true})}}M.box(0,3.23,20.6,1.1,.04,.05,or,0)})
  M.at(0,0,0,s.h,()=>{M.box(.05,3.28,20.97,1.7,.05,.36,0x9c6b41,g.bois);for(const f of [-.6,.7])M.box(f,3.18,20.95,.07,.18,.26,chene,g.bois)
   M.at(-.155,3.306,20.9,.5,()=>{M.lathe(0,0,0,[[.072,0],[.079,.012],[.07,.07],[.074,.15],[.079,.17],[.07,.17],[.066,.15]],0x8f5f38,g.bois,26);for(const q of [.03,.135])M.lathe(0,q,0,[[.0745,-.011],[.0815,0],[.0775,.011]],0xb98a3e,0,28);M.lathe(0,.158,0,[[.068,0],[0,.004]],0xf6e7c2,0,24);for(let k=0;k<9;k++){const h=k*2.4,R9=.012+.016*sqrt(k);M.ball(R9*sin(h)*1.25,.163+.012*(1-k/9),R9*cos(h)*1.25,.021,.016,.021,0xfff6e4,0,12)}M.strand([[.076,.14,0],[.122,.136,0],[.128,.07,0],[.077,.045,0]],[.011,.011,.011,.011],0x7a4d2c,0,9)},{s:.86})
   for(const [x,z,c,e] of [[.075,20.945,0xb3271f,.2],[.178,20.985,0xd9a83c,-.3]])M.at(x,3.306,z,0,()=>{M.lathe(0,0,0,[[.018,.007],[.036,.006],[.056,.022],[.068,.052],[.066,.08],[.05,.105],[.03,.116],[.012,.11],[0,.1]],c,0,30);M.strand([[0,.1,0],[.006,.13,.003],[.017,.147,.003]],[.005,.004,.005],0x5a3b22,0,7);M.sheet([[.008,.127,0],[.03,.15,.012],[.062,.152,.016],[.05,.134,.002]],0x5f8a34,0,{single:true})},{rz:e*.4,s:.72})
   M.at(.325,3.306,20.93,-.5,()=>{M.ball(0,.034,0,.092,.04,.056,0xc98a45,0,26);for(const q of [-.042,0,.042])M.ball(q,.066-.35*q*q/.042,0,.011,.009,.034,0xf0d49a,0,12,{ry:.5});M.ball(.118,.021,.038,.03,.022,.027,0xd59a55,0,14);M.ball(.104,.024,.04,.02,.018,.021,0xf6e6c0,0,12)})
   for(const [x,z] of [[-.02,20.86],[.012,20.878],[-.008,20.9]])M.at(x,3.306,z,x*40,()=>{M.ball(0,.0165,0,.0175,.0165,.0155,0xa06a3a,0,14);M.lathe(0,.0165,0,[[.0172,-.002],[.0184,0],[.0172,.002]],0x7c4c26,0,16,{})})})
  M.build(rambarde,{cast:false})
 }
 if(!R.software)coulisses.file.push(monter)
 const poser=k=>{
  const o=PLACES[k],s=fauteuil(k);if(G.siege)vider(G.siege,false);G.place=k;G.siege=s;vider(s,true)
  Object.assign(a,{x:s.x,z:s.z,h:s.h,floor:s.y,k:'',u:0,v:0,armed:false,siege:1,prevX:s.x,prevZ:s.z,fallV:0});for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.root.rotation.y=a.h;a.cape.reset?.();here=toTown(a.x,a.z);G.vue=null;G.cap=G.site=0;G.repos=0
  const q=pals.get(a);if(q){const p=point(s,o.rang===4?[1.1,0,-.7]:[k==='coeur'?-.8:-1.02,-.35,k==='coeur'?-.35:-.5]);q.x=p[0];q.z=p[2];q.y=p[1];q.h=s.h;q.g.position.set(...p);q.g.rotation.set(0,q.h,0)}
 }
 G.asseoir=(k=G.place,net)=>{
  if(!PLACES[k])k='rang';if(G.assis){if(k!==G.place){poser(k);foley(700,300,.3,.12);ecran9()}return}
  if(G.attend)return;const go=()=>{
   G.attend=false;if(!roam.active)roam.enter();G.heure??=mood;if(!gala.theme.mood)mood='jour';{const [k,n]=moodGoal();lens.dusk=k;lens.night=n}closeSheet();hush();if(roomNow)leaveRoom(true);pastime?.end?.();if(a.ride)dismount(a,true);goal=null;setOutside(false);gate=0;swingGate()
   G.assis=true;G.parti=G.rasseoir=false;tribunes.vue.fill(1);say('',0);G.sortie=0;G.pres=false;G.k=0;monter();poser(k);clearInput();document.body?.classList.add('gradin');if(gala.phase==='lice'&&!gala.show)gala.wait=min(gala.wait,7);dresser();signal('gradins',{assis:true});if(gala.phase==='lice'&&Math.random()<.8)dire('debut')}
  if(!net&&typeof veil==='function'){G.attend=true;veil(go)}else go()
 }
 G.quitter=reste=>{
  if(!G.assis)return;el('#galaBanner',o=>{o.hidden=true;o.classList?.remove('on')});if(G.siege)vider(G.siege,false);G.assis=false;G.siege=null;G.sortie=0;if(G.heure){if(mood==='jour')mood=G.heure;G.heure=null}fermer();a.siege=0;a.root.visible=true;if(rambarde)rambarde.visible=false;document.body?.classList.remove('gradin');if(cohue.deuil)cohue.deuil[0]=cohue.deuil[1]=cohue.peine[0]=cohue.peine[1]=0;tribunes.chut=0
  for(const l of a.legs){l.px=null;l.swing=null}if(!reste){const w=toWorld(1.2,9.4);Object.assign(a,{x:w.x,z:w.z,h:gateAngle});a.floor=level(a.x,a.z);a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();here=toTown(a.x,a.z);yaw=a.h;zoom=reach=7.06;pitch=.16;G.parti=true;G.avant=here;const q=pals.get(a);if(q){q.x=a.x+1.2;q.z=a.z;q.y=level(q.x,q.z)}}signal('gradins',{assis:false})
 }
 G.prochain=()=>gala.show?.bout||(gala.phase==='lice'&&gala.watched<1?gala.bouts.find(b=>!b.won&&b!==galaMine()):null)||null
 G.favori=b=>abs(b.p.skill-b.q.skill)<.02?-1:b.p.skill>b.q.skill?0:1
 G.ouvert=()=>{const b=G.prochain();return !!b&&!(gala.show&&(gala.show.touche||gala.show.end))}
 const mises=[5,10,20]
 G.miser=i=>{
  const b=G.prochain();if(!b||!G.ouvert())return null;const m=G.mise?.bout===b?G.mise:null,L=mises.filter(n=>n<=max(5,G.renom));if(m&&m.sur===i){const n=L[L.indexOf(m.n)+1];if(n)m.n=n;else G.mise=null}else G.mise={bout:b,sur:i,n:L[0]}
  tone(G.mise?660:440,G.mise?880:330,.12,'triangle',.07);ecran9();return G.mise
 }
 listeners.push((name,e)=>{
  if(name==='gala'&&e.phase==='resultat'&&G.mise?.bout===e.bout){
   const m=G.mise,b=e.bout,juste=b.won===(m.sur?b.q:b.p),f=G.favori(b),avant=G.renom;G.mise=null;G.renom=clamp(G.renom+(juste?m.n*(f>=0&&f!==m.sur?2:1):-m.n),0,999);garder();G.dernier={bout:b,juste,ecart:G.renom-avant};if(G.assis&&!G.muet){say((juste?'Bien vu !  ':'Raté.  ')+signe9(G.dernier.ecart)+' de renom',2.6);tone(juste?523:300,juste?1046:210,.3,'triangle',.09);dire(juste?'gagne':'perdu')}}
  if(name==='town'&&!e.open||name==='round'){G.quitter(true);if(G.fete)degriser()}
  if(name==='gala'&&e.phase==='sacre')ecran9()
 })
 G.acclamer=()=>{
  if(!G.assis)return;const h=G.siege.h;G.cris=(G.cris||0)+1;tribunes.joie[0]=max(tribunes.joie[0],1.3);tribunes.joie[1]=max(tribunes.joie[1],.7);roar.from=h;roar.at=t;roar.value=max(roar.value,1.1);if(cohue.saut)Object.assign(cohue.saut,{t,f:.8,h,k:0});cheer(1);a.cheerful=1.4;if(G.cris%3===0){tribunes.ola.prete=0;tribunes.lancerOla?.()}
  const s=gala.show,i=G.mise?.sur??0,p=galaPair[i];if(s&&!s.end&&p&&!p.k&&!(p.merci>t)){p.salute=1.1;p.merci=t+7}dire('acclame')}
 G.siffler=()=>{if(!G.assis)return;tone(1500,2500,.16,'sine',.09);later(()=>tone(2400,1500,.34,'sine',.09),170);rumeur?.jouer?.('oh',{gain:.5});G.hou=t+1.5;for(const k of [0,1])tribunes.joie[k]*=.3;dire('siffle')}
 const mots={debut:['Installe-toi, ça commence !','Tiens, je t\u2019avais gardé la place.','Prends une pomme, elles sont du verger.'],touche:['Oh ! Celle-là, on l\u2019a sentie d\u2019ici.','En plein dedans !','Ça fait mal rien qu\u2019à regarder.','Bien frappé !'],garde:['Quel écu !','Ça tient, ça tient\u2026','On a entendu le bois craquer.'],esquive:['Raté ! Tu as vu ces jambes ?','Envolé !','Il s\u2019en est fallu d\u2019un cheveu.'],chute:['C\u2019est fini !','Quelle chute !','On n\u2019avait pas vu ça depuis l\u2019an dernier.'],acclame:['Plus fort !','On nous entend jusqu\u2019au port !','Allez, tous ensemble !'],siffle:['Doucement, c\u2019est la famille !','Hou ! Hou !','Tu es sévère.'],gagne:['Tu avais vu juste.','Dis-moi sur qui tu mises, la prochaine fois.','Bon \u0153il !'],perdu:['Tout le monde s\u2019y est trompé.','Ce sera pour la prochaine.','Le sable décide, pas nous.']}
 const dire=k=>{if(!dom||typeof setTimeout!=='function'||!G.assis||G.muet||t<(G.parle||0)&&!['gagne','perdu'].includes(k))return;G.parle=t+(k==='acclame'||k==='siffle'?4:5.5);const o=voix;if(!o)return;o.textContent='« '+un(mots[k])+' »';o.className='voisin9 '+(Math.random()<.5?'g':'d');void o.offsetWidth;o.classList.add('on');clearTimeout(G.tait);G.tait=setTimeout(()=>o.classList.remove('on'),2600)}
 const traits=['x','z','h','k','u','d','dir','force','spin','dodgeSide','second','act','block','recoil','flash','plan','down','hp','guardFor','done','walk']
 const pose9=()=>galaPair.map(p=>Object.fromEntries(traits.map(k=>[k,p[k]])))
 {const g0=galaTouch;galaTouch=(p,q,plan,ear)=>{const s=gala.show,av=q.hp;g0(p,q,plan,ear);if(!s||!G.film||G.film.s!==s)return;const perte=av-q.hp;if(perte>0)s.touche=true;G.film.L.push({t:s.time,k:q.down?'fin':plan,p:P2(p),q:P2(q),perte,etats:null})
  if(G.assis&&!G.muet){const f=q.down?1:plan==='touche'?.35+.035*perte:.5;if(cohue.saut)Object.assign(cohue.saut,{t,f:clamp(f),h:G.siege.h,k:P2(p)});tribunes.beau?.(P2(p)?b:a,plan==='touche'?.5+.03*perte:.35);if(q.down){tribunes.ola.prete=0;tribunes.lancerOla?.()}if(q.down||Math.random()<.42)dire(q.down?'chute':plan)}}}
 {const g0=galaSpar;galaSpar=d=>{const s=gala.show;if(s&&G.film?.s!==s)G.film={s,L:[]};g0(d);if(!G.film||G.film.s!==s)return
  for(const m of G.film.L)if(!m.etats){const q=galaPair[m.q],n=s.time-m.t;if(m.k==='fin'?q.u>.3||n>.6:m.k==='touche'?n>.06:m.k==='garde'?n>.03:q.k==='evade'&&q.u>.34||n>.3)m.etats=pose9()}}}
 G.moments=F=>{
  const L=(F?.L||[]).filter(m=>m.etats),fin=L.find(m=>m.k==='fin'),un9=L.find(m=>m.k==='touche'),note=m=>(m.k==='esquive'?3:m.k==='garde'?2.4:m.perte/7)+(m.t/90),deux=L.filter(m=>m!==un9&&m!==fin&&(!un9||m.t>un9.t+.8)).sort((p,q)=>note(q)-note(p))[0],b=F?.s.bout,nom=i=>i?b.q.name:b.p.name
  return [un9,deux,fin].filter(Boolean).map(m=>({...m,mot:m===un9?nom(m.p)+' touche en premier':m.k==='fin'?nom(m.q)+' au tapis':m.k==='esquive'?nom(m.q)+' se dérobe':m.k==='garde'?nom(m.q)+' tient bon derrière son écu':nom(m.p)+' frappe fort'}))
 }
 G.passer=()=>{
  if(gala.phase!=='lice'||G.tableau||gala.playing)return false;const ici=here,c0=cheer,b0=burst,s0=say;G.muet=true;let s
  try{here={x:0,z:99};cheer=()=>{};burst=()=>{};say=()=>{};if(!gala.show){gala.wait=0;galaNext()}s=gala.show;for(let n=0;s&&gala.show===s&&n<14000;n++)galaSpar(1/30)}finally{here=ici;cheer=c0;burst=b0;say=s0;G.muet=false}
  if(!s){ecran9();return gala.phase}
  const v=s.win?s.bout.q:s.bout.p,d=G.dernier?.bout===s.bout?G.dernier:null;G.tableau={bout:s.bout,v,moments:G.moments(G.film),mise:d,pret:0};gala.wait=max(gala.wait,1.2);if(G.assis){cheer(1.2);for(const k of [0,1])tribunes.joie[k]=1.3}exposer();return true
 }
 G.suite=()=>{if(!G.tableau)return;G.tableau=null;gala.wait=min(gala.wait,1.4);panneau&&(panneau.hidden=true);ecran9()}
 G.descendre=()=>{if(!G.assis||gala.phase!=='appel'||G.sortie)return;G.sortie=.001;G.depart=G.vue&&{p:[...G.vue.p],c:[...G.vue.c],f:G.vue.f};cheer(1.4);foley(300,120,.3,.3);const S=()=>{if(!G.assis)return;G.quitter(true);galaEnter()};typeof veil==='function'&&dom?later(()=>veil(S),820):S();ecran9()}
 {const g0=galaEnter;galaEnter=()=>{G.quitter(true);el('#galaBanner',o=>{o.hidden=true;o.classList?.remove('on')});g0()}}
 {const r0=reset;reset=(...x)=>{const m=gala.mine,foe=m&&(m.p.me?m.q:m.p);if(gala.playing&&!(foe&&bot&&!wire&&foeLook?.name===foe.name&&foeLook.champion===champions[foe.k])){gala.playing=false;if(foeLook?.champion&&!tour)foeLook=null}r0(...x)}}
 {const g0=galaBack;galaBack=()=>{G.triomphe=gala.bouts.length===1&&!!gala.bouts[0].won?.me;G.rasseoir=!G.triomphe&&(gala.phase==='lice'&&gala.bouts.some(b=>!b.won)||gala.bouts.length>1);g0()}}
 const triomphe=()=>{const w=toWorld(0,0);G.triomphe=false;G.parti=true;yaw=-.96;say('',0);
  Object.assign(a,{x:w.x,z:w.z});a.floor=level(a.x,a.z);a.h=yaw+PI;a.root.position.set(a.x,a.floor,a.z);a.root.rotation.y=a.h;for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.();here=G.avant=toTown(a.x,a.z);zoom=reach=5.4;pitch=.1;const q=pals.get(a);if(q){q.x=a.x+1.1*cos(yaw);q.z=a.z-1.1*sin(yaw);q.y=level(q.x,q.z);q.h=a.h}gala.wait=min(gala.wait,.4);fumees.fleurs?.(a.x,a.z,{n:90,duree:4,rayon:3});tribunes.ola.prete=0;tribunes.lancerOla?.();for(const k of [0,1])tribunes.joie[k]=1.4;G.fete=t+6.6;G.salut=t+.3;document.body?.classList.add('fete9')}
 const degriser=()=>{G.fete=0;document.body?.classList.remove('fete9')}
 {const g0=galaDraw;galaDraw=d=>{
  const w=gala.champion;if(!G.assis||gala.phase!=='sacre'||!w||w.me){G.gloire=null;g0(d);return}
  const p=galaKnight(0);galaKnight(1).root.visible=galaKnight(1).shadow.visible=false;if(G.gloire!==w){G.gloire=w;dress(p,{...w.look});equip(p,gala.theme.weapon||champions[w.k]?.weapon||'sword');p.root.traverse(m=>{m.castShadow=false});Object.assign(p,{x:0,z:0,h:G.siege.h+PI,k:'',u:0,hp:100,armed:true,floor:0,down:false,salute:1.1,cheerful:9,block:0,recoil:0,flash:0});p.root.position.set(0,0,0);for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.tag)p.tag.style.display='none';fumees.fleurs?.(0,0,{n:90,duree:4,rayon:3})}
  if((p.salute=max(0,p.salute-d))<=0&&t%4<.05)p.salute=1.1;p.root.visible=p.shadow.visible=true;animate(p,d);p.cape.flush();p.accents.lamp.visible=false}}
 const guetter=()=>{
  const X=G.avant||here;if(here.z>24||hypot(here.x-X.x,here.z-X.z)>3)G.parti=false;G.avant=here;if(G.attend||roomNow||sheet||pastime||speech||gala.playing)return
  if(G.triomphe){if(gala.phase==='lice')triomphe();else G.triomphe=false;return}
  if(gala.phase!=='lice'&&gala.phase!=='appel'){G.rasseoir=false;return}if(G.rasseoir||here.z<18.2&&gala.phase==='lice'&&!G.parti)G.asseoir(G.place,veiled)}
 const pas=roam.step,image=roam.draw
 roam.step=d=>{
  if(G.assis&&(roomNow||hypot(a.x-G.siege.x,a.z-G.siege.z)>.5))G.quitter(true)
  if(!G.assis){pas.call(roam,d);guetter();if(G.fete){if(t>G.fete||roomNow||sheet)degriser();else if(t>G.salut){G.salut=t+1.8;a.salute=1.1;greeted=t}}return}
  if(gala.phase==='repos'||gala.phase==='annonce'){if(!G.attend){const f=()=>{G.attend=false;if(gala.phase==='repos'||gala.phase==='annonce')G.quitter()};if(dom&&typeof veil==='function'){G.attend=true;veil(f)}else f()}return}
  here=toTown(a.x,a.z);Object.assign(a,{prevX:a.x,prevZ:a.z,v:0,calm:mix(a.calm,1,min(1,d*6)),salute:max(0,a.salute-d),siege:G.sortie?max(0,a.siege-d*2.4):1});if(G.sortie)G.sortie+=d
  const S=tribunes,o=S.ola,C=cohue;if(o.reste>0){o.reste-=d;o.angle+=o.sens*d*3.5;o.force=clamp(o.reste*1.4)}else o.force=0;for(const k of [0,1])S.joie[k]=max(0,S.joie[k]-d*.5);roar.value=max(0,roar.value-d*.5);if(C.peine)for(const k of [0,1])C.peine[k]=mix(C.peine[k],t<(G.hou||0)?1:0,min(1,d*6))
  const s=gala.show,charge=s&&!s.end&&galaPair.some(p=>p.k==='rush'&&p.u<rushStart);S.chut=mix(S.chut,charge?1:0,min(1,d*6));if(s&&!s.end&&s.time>1){S.joie[0]=max(S.joie[0],.26);S.joie[1]=max(S.joie[1],.26)}
  if(G.tableau)gala.wait=max(gala.wait,1.2);const q=pals.get(a);if(q){q.joy=max(0,(q.joy||0)-d);if(q.bete)Object.assign(q.bete.veut,{assis:1,vol:0,couche:0,dodo:0,joie:q.joy>.2?1:0});q.g.visible=true}
  G.repos+=d;if(G.repos>4.5){G.cap=mix(G.cap,0,min(1,d*1.1));G.site=mix(G.site,0,min(1,d*1.1))}G.k=clamp((G.k||0)+(G.pres?d:-d)/.75)
  fx(d);animate(a,d);if((G.pouls=(G.pouls||0)-d)<0){G.pouls=.2;ecran9()}jauges()
 }
 const but={x:0,y:1.1,z:0,neuf:true},proche={p:null,c:null}
 G.regarder=d=>{
  const s=G.siege,o=PLACES[G.place],L=galaPair.filter(p=>p.root.visible),haut9=clamp((1.2-camera.aspect)/.75),m=gala.show&&L.length===2?[(L[0].x+L[1].x)/2,.95,(L[0].z+L[1].z)/2]:[0,1,0],e=point(s,o.oeil),v=min(1,d*2.6);but.x=mix(but.x,m[0],v);but.y=mix(but.y,m[1],v);but.z=mix(but.z,m[2],v)
  const cap=atan2(but.x-e[0],but.z-e[2])+G.cap,site=atan2(but.y-e[1],hypot(but.x-e[0],but.z-e[2]))+G.site+o.bas+.004*sin(t*.9),D=9;e[1]+=.012*sin(t*1.3)+.05*tribunes.joie[0]*abs(sin(t*6.3))*(cohue.saut&&t-cohue.saut.t<1.1?1:.12)
  const r={p:e,c:[e[0]+sin(cap)*cos(site)*D,e[1]+sin(site)*D,e[2]+cos(cap)*cos(site)*D],f:o.f+17*haut9}
  if(G.k>0){let n=[1,0];if(L.length===2){const dx=L[1].x-L[0].x,dz=L[1].z-L[0].z,l=hypot(dx,dz)||1;n=[dz/l,-dx/l]}const c=[sin(G.cote??=-.96),cos(G.cote)];if(n[0]*c[0]+n[1]*c[1]<0)n=[-n[0],-n[1]];const k=(L.length===2?dist(L[0],L[1])*.55:1)+4.1+3.6*haut9,w=min(1,d*2),P9=[m[0]+n[0]*k,1.5,m[2]+n[1]*k];proche.p??=P9;proche.c??=[m[0],1.12,m[2]];for(let i=0;i<3;i++){proche.p[i]=mix(proche.p[i],P9[i],w);proche.c[i]=mix(proche.c[i],[m[0],1.12,m[2]][i],min(1,d*5))}
   const u=ease(G.k);for(let i=0;i<3;i++){r.p[i]=mix(r.p[i],proche.p[i],u)+(i===1?1.6*sin(PI*u):0);r.c[i]=mix(r.c[i],proche.c[i],u)}r.f=mix(r.f,38+8*haut9,u);const g=level(r.p[0],r.p[2]);r.p[1]=max(r.p[1],g+.5)}else proche.p=proche.c=null
  if(G.sortie){const u=etape(0,1.15,G.sortie),s0=G.depart||r,h=s.h,A=[18.6*sin(h),4.6,18.6*cos(h)],B=[14.6*sin(h),1.5,14.6*cos(h)],q=s0.p.map((x,i)=>mix(mix(x,A[i],u),mix(A[i],B[i],u),u));r.p=q;r.c=[mix(s0.c[0],0,u),mix(s0.c[1],1.3,u),mix(s0.c[2],0,u)];r.f=mix(s0.f,54,u)}
  return G.vue=r
 }
 G.dansLArene=f=>{const L=town.children.filter(q=>{const k=q.userData.part||q.userData.q;return q.visible&&k&&k!=='arene'});for(const q of L)q.visible=false;try{f()}finally{for(const q of L)q.visible=true}}
 let avant9=0
 roam.draw=()=>{
  if(!G.assis)return image.call(roam);const d=clamp(t-avant9,0,.1);avant9=t
  const rend=R.render,foule0=animateCrowd;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};image.call(roam);R.render=rend;animateCrowd=foule0;sunAt?.()
  if(G.tableau&&G.tableau.pret<G.tableau.moments.length)G.dansLArene(()=>photographier(G.tableau.moments[G.tableau.pret],toiles[G.tableau.pret++]))
  const o=G.regarder(d),moi=a.root.visible;camera.position.set(...o.p);camera.lookAt(...o.c);if(abs(camera.fov-o.f)>.01){camera.fov=o.f;camera.updateProjectionMatrix()}a.root.visible=PLACES[G.place].moi||G.k>.45;a.shadow.visible=false;if(rambarde)rambarde.visible=G.place==='rang'
  for(const w of walls)w.visible=true;if(cohue.champs&&gala.show){const [p,q]=galaPair;cohue.champs.uBleu.value.set(p.x,1.2,p.z);cohue.champs.uRouge.value.set(q.x,1.2,q.z)}else if(cohue.champs){cohue.champs.uBleu.value.set(0,1.2,0);cohue.champs.uRouge.value.set(0,1.2,0)}
  G.dansLArene(()=>{animateCrowd();R.render(world,camera)});a.root.visible=moi;a.shadow.visible=true;return true
 }
 const toiles=[],prise=new T.PerspectiveCamera(36,1.6,.1,90)
 function photographier(m,c){
  if(R.software||!c?.getContext||typeof HTMLCanvasElement!=='function')return;const W=min(560,innerWidth),H=min(Math.round(W/1.6),innerHeight),pr=R.getPixelRatio(),p9=galaPair,garde=pose9(),vis=p9.map(p=>p.root.visible)
  p9.forEach((p,i)=>{for(const l of p.legs){l.px=null;l.swing=null}Object.assign(p,m.etats[i]);p.cape.reset?.();for(let n=0;n<18;n++){Object.assign(p,m.etats[i],{salute:0,cheerful:0});p.floor=level(p.x,p.z);animate(p,1/60)}p.root.visible=p.shadow.visible=true;p.cape.flush();p.accents.stars.visible=false})
  const [p,q]=p9,mx=(p.x+q.x)/2,mz=(p.z+q.z)/2,l=dist(p,q)||1;let n=[(q.z-p.z)/l,-(q.x-p.x)/l];if(n[0]*sin(-.96)+n[1]*cos(-.96)<0)n=[-n[0],-n[1]];
  let k=3.7+.42*l,pire=99;const gene=(n9,k9)=>{let e=0;const o=[mx+n9[0]*k9,mz+n9[1]*k9];for(const b9 of barrels)if(b9.state==='ground'){const x=b9.x-mx,z=b9.z-mz,u=x*n9[0]+z*n9[1];if(u>.6&&u<k9+.4&&abs(x*n9[1]-z*n9[0])<1.1)e+=2}for(const c9 of [p,q,{x:mx,z:mz}])for(let w=0;w<1;w+=.1)if(level(mix(o[0],c9.x,w),mix(o[1],c9.z,w))>mix(1.25,.5,w)){e+=3;break}if(level(o[0],o[1])>.6)e+=6;return e},cote9=n;for(const f of [1,-1])for(const k9 of [3.7+.42*l,3.1+.42*l,2.7+.4*l]){const e=gene([cote9[0]*f,cote9[1]*f],k9)+(f<0?.6:0)+(3.7+.42*l-k9)*.5;if(e<pire){pire=e;k=k9;n=[cote9[0]*f,cote9[1]*f]}}const biais=.5*(m.p?1:-1);prise.aspect=W/H;prise.updateProjectionMatrix();prise.position.set(mx+n[0]*k+(q.x-p.x)/l*biais,m.k==='fin'?1.15:1.35,mz+n[1]*k+(q.z-p.z)/l*biais);prise.lookAt(mx,m.k==='fin'?.92:1.12,mz)
  for(const w of walls)w.visible=true;const h=R.domElement.height;R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.setScissorTest(true);R.render(world,prise);{const l9=Math.round(W*pr),h9=Math.round(H*pr),[p8,x8,y8]=nettete.tirage(l9,h9);c.getContext('2d').drawImage(p8,x8,y8,l9,h9,0,0,c.width,c.height)};R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(0,0,innerWidth,innerHeight)
  p9.forEach((p,i)=>{Object.assign(p,garde[i]);p.root.visible=p.shadow.visible=vis[i]});c.parentNode?.classList?.add('pret')
 }
 const svg={acclamer:'<path d="M7 21c-3-3-4-6-3-8l3 2V6a1.600 1.600 0 013.200 0v5-7a1.600 1.600 0 013.200 0v7-6a1.600 1.600 0 013.200 0v7-4a1.600 1.600 0 013.200 0v7c0 4-2 6.500-5 6.500zM3 4L1.500 2.500M12 1.500V0M21 4l1.500-1.500"/>',siffler:'<path d="M2 11h11a5.500 5.500 0 11-5.500 5.500V14H2zM13 16.500h.1M17 8l1.500-3M20.500 10l3-1.500M13 7V4"/>',pres:'<circle cx="10" cy="10" r="7"/><path d="M15.500 15.500L22 22M10 7v6M7 10h6"/>',passer:'<path class="p" d="M3 4l9 8-9 8zM12 4l9 8-9 8z"/>',sortir:'<path d="M14 3h6v18h-6M10 7l-5 5 5 5M5 12h11"/>',rang:'<path d="M2 17h20M4 17v4M20 17v4M12 6.500a2.500 2.500 0 100 .1M7.500 17c0-4 2-6 4.500-6s4.500 2 4.500 6"/>',coeur:'<path d="M6 9.500a2.200 2.200 0 100 .1M18 9.500a2.200 2.200 0 100 .1M12 6.500a2.500 2.500 0 100 .1M2 20c0-5 1.500-7 4-7M22 20c0-5-1.500-7-4-7M7.500 20c0-6 2-9 4.500-9s4.500 3 4.500 9"/>',galerie:'<path d="M3 21V9a4.500 4.500 0 019 0v12M12 21V9a4.500 4.500 0 019 0v12M1.500 21h21M1.500 3h21"/>',laurier:'<path d="M12 21.500C5.500 19 3.500 12 5.500 5M12 21.500C18.500 19 20.500 12 18.500 5"/><path class="p" d="M5.300 8.200Q2 7 2.300 3.600q3.300 1 3 4.600zM4.700 12.600Q1.200 12.200.7 8.900q3.600.2 4 3.700zM18.700 8.200Q22 7 21.700 3.600q-3.300 1-3 4.600zM19.300 12.600q3.500-.4 4-3.700-3.600.2-4 3.700z"/>'}
 const dessin=k=>{const i=make('i','ico10');i.innerHTML='<svg viewBox="0 0 24 24">'+svg[k]+'</svg>';return i},bouton=(cls,mot,k,fn,aria)=>{const e=make('button',cls);e.type='button';e.append(dessin(k),make('span','',mot));if(aria)e.setAttribute('aria-label',aria);e.onclick=ev=>{ev.stopPropagation();fn()};return e}
 let ecran=null,panneau=null,voix=null,cartes=[],jauge=[],nomme={},cle9=''
 function dresser(){
  if(!dom)return;if(!ecran){
   ecran=make('section');ecran.id='gradins';ecran.setAttribute('aria-label','Dans les gradins')
   const haut9=make('div','affiche9');for(const i of [0,1]){const c=make('button','carte9 '+(i?'gueules':'azur'));c.type='button';c.onclick=ev=>{ev.stopPropagation();G.miser(i)};cartes.push(c);haut9.append(c);if(!i){nomme.mid=make('div','mid9');haut9.append(nomme.mid)}}
   const places=make('div','places9');for(const k in PLACES)places.append(nomme[k]=bouton('rond9',PLACES[k].nom,k,()=>G.asseoir(k)));places.append(nomme.pres=bouton('rond9','De près','pres',()=>{G.pres=!G.pres;foley(1400,800,.12,.1);ecran9()}))
   const gestes=make('div','gestes9');gestes.append(nomme.siffler=bouton('rond9','Siffler','siffler',G.siffler),nomme.acclamer=bouton('rond9 fort','Acclamer','acclamer',G.acclamer),nomme.passer=bouton('ruban9','Passer','passer',()=>G.passer()),nomme.descendre=bouton('ruban9 or','Descendre dans la lice','passer',G.descendre))
   voix=make('p','voisin9');voix.setAttribute('role','status');panneau=make('div','tableau9');panneau.hidden=true;nomme.renom=make('div','renom9');ecran.append(haut9,nomme.renom,bouton('sortie9','Quitter','sortir',()=>{const f=()=>G.quitter();typeof veil==='function'?veil(f):f()},'Quitter les gradins'),places,gestes,voix,panneau);{const h=$('header');h?.parentNode?.insertBefore?h.parentNode.insertBefore(ecran,h):document.body.append(ecran)}
   let id=null,x0=0,y0=0;ecran.addEventListener('pointerdown',e=>{if(e.target.closest?.('button,.tableau9'))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;try{ecran.setPointerCapture(id)}catch{}});ecran.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const k=1.5/min(innerWidth,900)*(PLACES[G.place].f/40);G.cap=clamp(G.cap+(e.clientX-x0)*k*1.5,-1.5,1.5);G.site=clamp(G.site+(e.clientY-y0)*k,-.62,.5);x0=e.clientX;y0=e.clientY;G.repos=0});for(const n of ['pointerup','pointercancel'])ecran.addEventListener(n,()=>{id=null})
  }
  ecran.hidden=false;cle9='';ecran9()
 }
 const fermer=()=>{G.tableau=null;if(ecran)ecran.hidden=true;if(panneau)panneau.hidden=true}
 const ecrire=(c,k,i,b)=>{
  const L=k.look||{},e=k.me?{titre:P.monTitre(),v:purse.wins,s:palmares.serie}:P.palme(k.name),toile=make('canvas');toile.width=132;toile.height=156;P.ecu(toile.getContext('2d'),wares.cape.items[L.cape],blasons[L.blason]||blasons.croix,i?red:blue);const m=G.mise?.bout===b&&G.mise.sur===i?G.mise.n:0,f=G.favori(b),vie=make('i','vie9');jauge[i]=make('b');vie.append(jauge[i])
  const t9=make('div','');t9.append(make('strong','',k.name),make('em','',e.titre+' · '+e.v+(e.v>1?' victoires':' victoire')),vie);c.replaceChildren(toile,t9,make('u',m?'pose':'',m?'Mise '+m+(f>=0&&f!==i?' · double':''):G.ouvert()?f===i?'La foule y croit · miser':f<0?'Miser':'Peu y croient · rapporte double':f===i?'La foule y croit':''));c.disabled=!G.ouvert();c.classList.toggle('mise',!!m);c.classList.toggle('long9',k.name.length>17);c.setAttribute('aria-label','Miser sur '+k.name)
 }
 const jauges=()=>{if(!ecran||!gala.show)return;for(const i of [0,1])if(jauge[i]){const w=(galaPair[i]?.hp??100).toFixed(0)+'%';if(jauge[i].style.width!==w)jauge[i].style.width=w}}
 function ecran9(){
  if(!ecran||!G.assis)return;const b=G.prochain(),m=galaMine?.(),appel=gala.phase==='appel',s=gala.show,attente=!s&&b&&gala.phase==='lice'?Math.ceil(gala.wait):0,cle=[b?.p.name,b?.q.name,!!s,G.ouvert(),G.mise?.sur,G.mise?.n,G.renom,G.place,G.pres,appel,attente,gala.phase,!!G.tableau,G.sortie>0].join('|');if(cle===cle9)return;cle9=cle
  ecran.classList.toggle('appel',appel);ecran.classList.toggle('sacre',gala.phase==='sacre');ecran.classList.toggle('vide',!b);if(b)[b.p,b.q].forEach((k,i)=>ecrire(cartes[i],k,i,b))
  const foe=appel&&gala.mine?(gala.mine.p.me?gala.mine.q:gala.mine.p):null;nomme.mid.replaceChildren(...(appel?[make('strong','','À toi !'),make('span','',galaRounds[gala.round]+' · contre '+foe.name)]:gala.phase==='sacre'?[make('strong','',gala.champion.me?'Victoire !':gala.champion.name),make('span','',(gala.champion.me?'Tu remportes':'remporte')+' le Grand Tournoi')]:b?[make('small','',galaRounds[gala.round]),make('strong','',s?'contre':'Dans '+attente+' s')]:[make('small','',galaRounds[gala.round]),make('span','','Les autres duels se terminent')]))
  nomme.renom.replaceChildren(dessin('laurier'),make('b','',String(G.renom)),make('span','','de renom'),make('em','',G.titre()));for(const k in PLACES){nomme[k].classList.toggle('on',G.place===k);nomme[k].setAttribute('aria-pressed',String(G.place===k))}nomme.pres.classList.toggle('on',G.pres);nomme.pres.setAttribute('aria-pressed',String(G.pres));nomme.passer.hidden=gala.phase!=='lice'||!!G.tableau;nomme.descendre.hidden=!appel
 }
 function exposer(){
  if(!panneau||!G.assis)return;const T9=G.tableau;toiles.length=0;const L=T9.moments.map(m=>{const f=make('figure'),c=make('canvas');c.width=512;c.height=320;toiles.push(c);if(!R.software)f.append(c);f.append(make('figcaption','',m.mot));return f}),rangee=make('div','images9');rangee.append(...L)
  const go=make('button','gold','Continuer');go.type='button';go.onclick=ev=>{ev.stopPropagation();G.suite()};panneau.replaceChildren(make('small','',galaRounds[gala.round]),make('strong','',T9.v.name+(gala.round===2?' remporte la finale':' passe au tour suivant')),rangee,...(T9.mise?[make('p',T9.mise.juste?'juste':'faux',(T9.mise.juste?'Bien vu : ':'Mise perdue : ')+signe9(T9.mise.ecart)+' de renom')]:[]),go);panneau.hidden=false;cle9='';ecran9();go.focus?.({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{if(!G.assis||paused||$('#menu')?.open)return;if(e.code==='Escape'){e.stopImmediatePropagation();G.tableau?G.suite():G.quitter()}else if(['Space','Enter'].includes(e.code)&&!e.target?.closest?.('button')){e.preventDefault?.();e.stopImmediatePropagation();G.tableau?G.suite():gala.phase==='appel'?G.descendre():G.acclamer()}else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){G.cap=clamp(G.cap+(e.code==='ArrowLeft'?.16:-.16),-1.5,1.5);G.repos=0}},true)
}
//@@ herault.js
'use strict'
const essayage={actif:null}
{
 const E=essayage,P=presente,dom=typeof document.createElement==='function'&&!!document.body,cles=Object.keys(entrees9)
 const ranger=()=>{purse.entrees=[...new Set(['base',...(Array.isArray(purse.entrees)?purse.entrees:[])])].filter(k=>entrees9[k]);if(!purse.entrees.includes(purse.entree))purse.entree='base'};suitesBourse.push(ranger);ranger()
 wares.entree={label:'Entrées',items:entrees9};wares.registre??={label:'Registre',items:{}};{const s=shops.find(s=>s.id==='registre');if(s&&!s.tabs.includes('entree'))s.tabs=[...s.tabs,'entree']}
 E.prendre=k=>{
  const w=entrees9[k];if(!w)return false;if(purse.entrees.includes(k)){purse.entree=k;savePurse();return 'choisie'}
  if(purse.coins<w.price)return false;purse.coins-=w.price;purse.entrees.push(k);purse.entree=k;savePurse();return 'achetee'
 }
 const eclairer=(soir,nuit)=>{lens.dusk=soir;lens.night=nuit||0;airs.uDusk.value=soir;airs.uNight.value=nuit||0;airs.uGlow.value=.25+.75*soir}
 E.voir=k=>{
  if(E.actif||!entrees9[k]||!roam.active||roomNow)return false
  if(typeof bande18==='object'&&bande18.fiches[k])bande18.vouloir([k])
  const go=()=>{
   const s=E.actif={k,t:0,fini:0,de:{x:a.x,z:a.z,h:a.h,floor:a.floor,yaw,pitch,zoom,dehors:outside}};if(sheet)$('#boutique').hidden=true;document.body?.classList.add('essai9');clearInput();setOutside(false);gate=0;swingGate()
   if(a.ride)dismount(a,true);const [x,z,h]=P.place('azur');equip(a,purse.worn.arme);a.armed=true;a.calm=0;P.poser(a,x,z,h);here=toTown(x,z);P.degager(x,z);tribunes.vue.fill(1);P.scene(true);s.f=P.qui(a);s.H={};parade.ouvrir(a,s.f);P.bete(a,true);apparat.debut(a,entrees9[k].T,k);tribunes.joie[0]=tribunes.joie[1]=1;s.vue=null;s.jour=[lens.dusk,lens.night];eclairer(...variete.heures.or)}
  typeof veil==='function'?veil(go):go();return true
 }
 const ranger11=()=>{parade.fermer(a);parade.sujet=null;parade.plier()}
 const rendre=()=>{
  const s=E.actif;if(!s||s.part)return;s.part=1;const go=()=>{
   apparat.fin(a);ranger11();P.bete(a,false);P.remettre();P.scene(false);E.actif=null;document.body?.classList.remove('essai9');a.armed=false;equip(a,'sword');a.armed=false;const d=s.de;P.poser(a,d.x,d.z,d.h);a.floor=d.floor;a.root.position.y=d.floor;here=toTown(a.x,a.z);yaw=d.yaw;pitch=d.pitch;zoom=d.zoom;setOutside(d.dehors);tribunes.chut=0;eclairer(...s.jour)
   if(sheet){$('#boutique').hidden=false;renderSheet()}signal('essai',{k:s.k})}
  typeof veil==='function'?veil(go):go()
 }
 E.finir=rendre
 const pas=roam.step,image=roam.draw
 roam.step=d=>{
  const s=E.actif;if(!s){pas.call(roam,d);return}if(s.part){fx(d);return}
  s.t+=d;here=toTown(a.x,a.z);a.prevX=a.x;a.prevZ=a.z;if(!s.fini){apparat.pas(a,s.t,d);if(s.t>=entrees9[s.k].T)s.fini=s.t}else apparat.pas(a,s.fini,0);parade.heros(a,s.f,min(s.t,s.fini||9),d,s.H);parade.etendard.pas(d)
  const S=tribunes,o=S.ola;if(o.reste>0){o.reste-=d;o.angle+=o.sens*d*3.5;o.force=clamp(o.reste*1.4)}else o.force=0;for(const k of [0,1])S.joie[k]=max(.5,S.joie[k]-d*.6);roar.value=max(0,roar.value-d*.6)
  const e=d*apparat.monde;t+=e-d;if(!a.fige9)animate(a,e);fx(e);if(s.fini&&s.t>s.fini+.35)rendre()
 }
 roam.draw=()=>{
  const s=E.actif;if(!s)return image.call(roam)
  const rend=R.render,foule0=animateCrowd,vu=a.root.visible;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};image.call(roam);R.render=rend;animateCrowd=foule0;a.root.visible=vu;sunAt?.()
  if(!s.part)s.vue=parade.vueHeros(apparat.vue(a,min(s.t,s.fini||9),0),s.H);const o=s.vue;if(o){camera.position.set(...o.p);camera.lookAt(...o.c);if(abs(camera.fov-o.f)>.01){camera.fov=o.f;camera.updateProjectionMatrix()}const g=level(camera.position.x,camera.position.z);if(camera.position.y<g+.16)camera.position.y=g+.16}
  for(const w of walls)w.visible=true;if(cohue.champs){cohue.champs.uBleu.value.set(a.x,1.2,a.z);cohue.champs.uRouge.value.set(a.x,1.2,a.z)}parade.sujet=s.part?null:{x:a.x,z:a.z,r:4.4};parade.flou=1;auxGradins.dansLArene(()=>apparat.peindre());parade.sujet=null;return true
 }
 listeners.push((name,e)=>{if((name==='round'||name==='town'&&!e.open)&&E.actif){apparat.fin(a);ranger11();P.bete(a,false);P.remettre();P.scene(false);E.actif=null;document.body?.classList.remove('essai9')}})
 if(dom){
  for(const [n,f] of [['pointerdown',e=>true],['keydown',e=>['Space','Enter','Escape'].includes(e.code)]])document.addEventListener(n,e=>{if(E.actif&&f(e)){e.preventDefault?.();e.stopImmediatePropagation();if(E.actif.t>.3)rendre()}},{capture:true})
  const planche9=new Image(),col=4,attente=[];let prete=false;planche9.onload=()=>{prete=true;for(const f of attente.splice(0))f()}
  const vignette=k=>{planche9.src||='entrees.webp?v=20';const c=make('canvas','vue9'),i=cles.indexOf(k);c.width=400;c.height=250;const f=()=>{const W=planche9.naturalWidth/col,H=W*.625;c.getContext('2d').drawImage(planche9,(i%col)*W,floor(i/col)*H,W,H,0,0,400,250)};prete?f():attente.push(f);return c}
  panes.entree=(body,cta)=>{
   const k=entrees9[trying]?trying:apparat.portee(),w=entrees9[k],mienne=purse.entrees.includes(k),faite=purse.entree===k,manque=w.price-purse.coins,seul=k==='compagnon'&&purse.worn.compagnon==='seul';body.className='pane entrees9'
   const voir=make('button','voir9');voir.type='button';voir.setAttribute('aria-label','Voir l\u2019entrée '+w.name);voir.append(vignette(k),make('strong','',w.name),make('span','','Voir'));voir.onclick=()=>E.voir(k)
   const L=make('div','liste10');L.append(...cles.map(id=>{const q=entrees9[id],b=make('button','ware'+(id===k?' on':'')+(purse.entrees.includes(id)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(id===k));b.append(vignette(id),make('span','',q.name),make('small','',id===purse.entree?'La tienne':purse.entrees.includes(id)?'À toi':q.price+' pièces'));b.onclick=()=>{trying=id;foley(1300,700,.12,.1);const y=body.scrollTop;renderSheet();body.scrollTop=y};return b}))
   body.replaceChildren(voir,L);$('#sheetNote').textContent=w.note+(seul?' Il te faudra un compagnon, à la Ménagerie.':'');cta.hidden=false;cta.disabled=faite||!mienne&&manque>0;cta.textContent=faite?'La tienne':mienne?'Choisir':manque>0?'Il te manque '+manque+' pièces':'Acheter · '+w.price
   cta.onclick=()=>{const r=E.prendre(k);if(!r)return;if(r==='achetee')coinSound();cheer(.6);tone(523,784,.16,'triangle',.08);trying=null;renderSheet()}
  }
 }
}
//@@ parade.js
'use strict'
const parade={aide:()=>true,on:true,sujet:null,flou:1,lisere:1,rais:1,brume:.16,cote:1,image:()=>false,mesure:{n:0,s:0}}
{
 const P11=parade,riche=!R.software&&R.capabilities.isWebGL2&&!!R.extensions
 if(riche){
  const F=P11.toiles={net:null,flou:null,W:0,H:0},plein=new T.PlaneGeometry(2,2),scene=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1),taille=new T.Vector2(),droit='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'
  const disque=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()}},vertexShader:droit,
   fragmentShader:`varying vec2 u;uniform sampler2D src;uniform vec2 pas;void main(){vec3 s=vec3(0.);float w=0.,a=.7;for(int i=0;i<24;i++){float r=sqrt((float(i)+.5)/24.);a+=2.39996;vec3 c=textureLod(src,u+vec2(cos(a),sin(a))*r*pas,1.6).rgb;c*=c;float k=1.+5.*smoothstep(.45,1.,max(c.r,max(c.g,c.b)));s+=c*k;w+=k;}gl_FragColor=vec4(sqrt(s/w),1.);}`})
  const carreau=new T.Mesh(plein,disque);carreau.frustumCulled=false;scene.add(carreau)
  const U=P11.fond={tNet:{value:null},tFlou:{value:null},uInv:{value:new T.Matrix4()},uOeil:{value:V()},uSol:{value:0},uFoyer:{value:5},uFlou:{value:1},uMur:{value:20.6},uVoile:ciel.commun.uVoile,uTime:airs.uTime,uAstre:{value:new T.Vector4(-1,1.2,1.4,0)},uLueur:{value:new T.Color(1,.80,.52)},uBrume:{value:new T.Color(1,.78,.55)},uAir:{value:0},uCoin:{value:.2}}
  const toile=new T.Mesh(plein,new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,uniforms:U,vertexShader:'varying vec2 u;varying vec3 rai;uniform mat4 uInv;uniform vec3 uOeil;void main(){u=uv;vec4 w=uInv*vec4(position.xy,1.,1.);rai=w.xyz/w.w-uOeil;gl_Position=vec4(position.xy,.99999,1.);}',
   fragmentShader:`varying vec2 u;varying vec3 rai;uniform sampler2D tNet,tFlou,uVoile;uniform vec3 uOeil,uLueur,uBrume;uniform vec4 uAstre;uniform float uSol,uFoyer,uFlou,uMur,uTime,uAir,uCoin;
   void main(){vec3 d=normalize(rai);float t=90.;if(d.y<-.001)t=min(t,(uSol-uOeil.y)/d.y);float a=dot(d.xz,d.xz),b=dot(uOeil.xz,d.xz),q=dot(uOeil.xz,uOeil.xz)-uMur*uMur,D=b*b-a*q;if(D>0.&&a>1e-4)t=min(t,(sqrt(D)-b)/a);
    float loin=max(0.,t-uFoyer-.55),pres=max(0.,uFoyer-1.5-t),k=uFlou*(1.-exp(-loin*.27-pres*.9));
    vec3 c=mix(textureLod(tNet,u,k*3.2).rgb,texture2D(tFlou,u).rgb,smoothstep(.18,.72,k));
    // L'air entre lui et le fond : une brume dorée, et des rayons qui tombent d'un coin de l'image.
    vec2 s=(u*2.-1.-uAstre.xy)*vec2(uAstre.z,1.);float L=length(s),A=atan(s.y,s.x),n=texture2D(uVoile,vec2(A*.62+uTime*.005,.31)).r*.62+texture2D(uVoile,vec2(A*1.7-uTime*.008,.77)).r*.38;
    float raie=smoothstep(.44,.74,n)*exp(-L*.62)*smoothstep(.0,.5,L);vec3 lum=uLueur*uAstre.w*(raie*.62+.55*exp(-L*1.35));
    c=mix(c,uBrume*(.55+.45*dot(c,vec3(.3,.59,.11))),uAir*k);c=1.-(1.-c)*(1.-clamp(lum,0.,.92));
    vec2 e=u*2.-1.;c*=1.-uCoin*smoothstep(.55,1.75,length(e));gl_FragColor=vec4(c,1.);}`}))
  toile.frustumCulled=false;toile.renderOrder=-100;toile.visible=false;world.add(toile)
  const sable=new T.Mesh(new T.PlaneGeometry(60,60).rotateX(-PI/2),new T.MeshBasicMaterial({colorWrite:false}));sable.renderOrder=-99;sable.visible=false;world.add(sable)
  const possible=()=>F.ok??=R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')||true
  const tendre=()=>{
   if(R.getDrawingBufferSize)R.getDrawingBufferSize(taille);else taille.set(innerWidth,innerHeight);const k=min(.5,Math.sqrt(1e6/(taille.x*taille.y))),W=max(64,Math.round(taille.x*k)),H=max(64,Math.round(taille.y*k));if(F.net&&F.W===W&&F.H===H)return
   P11.plier();F.W=W;F.H=H;F.net=new T.WebGLRenderTarget(W,H,{samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});F.flou=new T.WebGLRenderTarget(W>>1,H>>1,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
  }
  P11.plier=()=>{F.net?.dispose();F.flou?.dispose();F.net=F.flou=null;F.W=F.H=0}
  const brume=new T.Color(),pres=[],loin=[],sols18=[],G={p:V(),c:new T.Color(),i:0}
  const trier=S=>{pres.length=loin.length=sols18.length=0;const r=S.r||4.4,garde=q=>{for(const p of fighters)if(p.root.visible&&hypot(q.x-p.x,q.z-p.z)<1.6)return true;return false};for(const o of world.children){if(o===land||o.isLight||!o.visible||o===toile||o===sable||o===fumees.maillage)continue;if(o.userData.sol18){sols18.push(o);continue}const q=o.position;(o===town||o.isInstancedMesh&&o.instanceMatrix.count===barrels.length||q.x*q.x+q.z*q.z>.01&&hypot(q.x-S.x,q.z-S.z)>r&&!garde(q)?loin:pres).push(o)}}
  P11.image=()=>{const S=P11.sujet;if(!P11.on||!S||P11.flou<.02||!coulisses.pret||!P11.aide())return false;try{return composer11(S)}catch(e){P11.on=false;console.error('parade',e);return false}}
  const composer11=S=>{
   const expo=R.toneMappingExposure
   tendre();trier(S);const M=fumees.maillage,g=M?.geometry,ombre=R.shadowMap,rendre=ombre.render,auto=ombre.autoUpdate,terre=land.visible,vues=M?.material.uniforms.vues.value,garde=vues?.slice(),arene=M?.material.uniforms.uArene.value,N=g?.instanceCount
   camera.updateMatrixWorld();for(const o of pres)o.updateMatrixWorld(true)
   for(const o of pres)o.visible=false;if(g)g.instanceCount=fumees.n0
   ombre.render=function(L,s,c){for(const o of pres)o.visible=true;try{rendre.call(this,L,s,c)}finally{for(const o of pres)o.visible=false;R.toneMappingExposure=expo}}
   brume.copy(world.fog.color);world.fog.color.convertLinearToSRGB()
   R.setRenderTarget(F.net);R.toneMappingExposure=expo;try{R.render(world,camera)}finally{R.setRenderTarget(null);world.fog.color.copy(brume);ombre.render=rendre;for(const o of pres)o.visible=true;if(g)g.instanceCount=N}
   ombre.autoUpdate=false;P11.mire?.()
   const haut=.0175*clamp(P11.flou*1.2,.3,1.2);disque.uniforms.src.value=F.net.texture;disque.uniforms.pas.value.set(haut*F.H/F.W,haut);R.setRenderTarget(F.flou);R.render(scene,oeil);R.setRenderTarget(null)
   const y=S.y||0;U.tNet.value=F.net.texture;U.tFlou.value=F.flou.texture;U.uInv.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);U.uOeil.value.copy(camera.position);U.uSol.value=y;U.uFoyer.value=S.d||camera.position.distanceTo(G.p.set(S.x,y+1.1,S.z));U.uFlou.value=P11.flou;U.uAir.value=P11.brume;U.uAstre.value.set(-.82*P11.cote,1.22,camera.aspect,P11.rais*(1-.7*(airs.uNight.value||0)))
   sable.position.set(S.x,y-.002,S.z);toile.visible=sable.visible=true;land.visible=false;for(const o of loin)o.visible=false;for(const o of sols18){const n=o.userData.net18;if(n)n.value=1;else o.material.colorWrite=false}if(vues){vues.fill(0);M.material.uniforms.uArene.value=0}const rendu=lisere()
   try{R.render(world,camera)}finally{rendu();toile.visible=sable.visible=false;land.visible=terre;for(const o of loin)o.visible=true;for(const o of sols18){const n=o.userData.net18;if(n)n.value=0;else o.material.colorWrite=true}if(vues){vues.set(garde);M.material.uniforms.uArene.value=arene}ombre.autoUpdate=auto}
   return true
  }
  const froid=new T.Color(0xc4dcff),chaud=new T.Color(0xffd2a0)
  const lisere=()=>{
   if(!coolSun||P11.lisere<.01)return ()=>{};const q=coolSun.position,avant=[q.x,q.y,q.z],i=coolSun.intensity;G.c.copy(coolSun.color);camera.getWorldDirection(G.p);const L=hypot(G.p.x,G.p.z)||1,fx=G.p.x/L,fz=G.p.z/L,s=-P11.cote
   q.set(fx*4.6-fz*s*3.4,4.1,fz*4.6+fx*s*3.4);coolSun.color.copy(froid).lerp(chaud,.25+.35*lens.dusk);coolSun.intensity=mix(i,3.4,P11.lisere);coolSun.updateMatrixWorld()
   return ()=>{q.set(...avant);coolSun.intensity=i;coolSun.color.copy(G.c);coolSun.updateMatrixWorld()}
  }
  coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=new T.WebGLRenderTarget(4,4,{depthBuffer:false});R.setRenderTarget(q);try{R.compile(scene,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 }else P11.plier=()=>{}

 const A=apparat,P=presente,dom=typeof document.createElement==='function'&&!!document.body,{film,poser,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,grains}=A.outils,haut9=()=>clamp((1.2-camera.aspect)/.75),jouer9=(nom,o)=>typeof rumeur==='object'&&rumeur.jouer?.(nom,{plat:true,...o})
 const son=P11.son={
  tambour(v=1){tone(124,42,.42,'sine',.66*v);tone(76,36,.66,'triangle',.36*v);foley(270,64,.15,.5*v);foley(96,46,.55,.24*v)},
  coeur(v=1){tone(68,39,.17,'sine',.6*v);later(()=>tone(60,35,.22,'sine',.44*v),170)},
  etoffe(v=1){foley(420,1500,.34,.34*v);foley(900,190,.5,.3*v)},
  fer(v=1){jouer9('acier1',{gain:.95*v,vitesse:.72});jouer9('acier3',{gain:.6*v,vitesse:.94});jouer9('parade',{gain:.75*v,vitesse:.84,attente:.03});tone(1240,1190,.9,'sine',.10*v);tone(1868,1822,.7,'sine',.05*v)},
  montee(d=1,v=.13){
   if(!audioOn())return;foley(380,3400,d,v*1.4);try{const n=sound.currentTime,g=sound.createGain(),f=sound.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(220,n);f.frequency.exponentialRampToValueAtTime(4800,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+d*.94);g.gain.linearRampToValueAtTime(.0001,n+d);f.connect(g);g.connect(master)
    for(const [f0,f1,type] of [[73.4,146.8,'sawtooth'],[73.9,148.4,'sawtooth'],[110,293.7,'triangle']]){const o=sound.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);o.connect(f);o.start(n);o.stop(n+d+.02)}}catch{}}
 }
 const geste=P11.geste=(nom,v,sinon)=>{if(!(typeof bande18==='object'&&bande18.geste(nom,v)))sinon()}
 let voile11=null;P11.eclat=(force=.7,ms=240,c='#fff3d6')=>{if(!dom||gentle)return;if(!voile11){voile11=make('div');voile11.id='eclat11';voile11.setAttribute('aria-hidden','true');document.body.append(voile11)}voile11.style.background=c;voile11.animate?.([{opacity:force},{opacity:0}],{duration:ms,easing:'cubic-bezier(.2,.6,.3,1)'})}
 const souffler=P11.souffler=(p,v,cote=1)=>{const c=p.cape;if(!c?.pose)return;if(!c.vent11){const pose=c.pose,q=c.vent11={v:0,c:1};c.pose=(d,s,l,k,...r)=>{if(q.v>.01){s+=q.v*(.42+.16*sin(k*2.3)+.10*sin(k*5.1+1));l+=q.v*q.c*(.95+.35*sin(k*1.7))}pose(d,s,l,k,...r)}}c.vent11.v=v;c.vent11.c=cote}
 P11.regarder=(p,k)=>{const m=p.mise9;if(!m||!(k>0))return;const dx=camera.position.x-p.x,dz=camera.position.z-p.z,w=clamp(angleDiff(atan2(-dx,-dz),p.h+(m.ry||0)),-.6,.6),h=clamp(atan2(camera.position.y-(p.floor+1.6),hypot(dx,dz)),-.26,.26);m.ty=mix(m.ty||0,w,k);m.tx=mix(m.tx||0,h,k)}
 const ton9=new T.Color();{const vif=lookAlive;lookAlive=(p,d)=>{vif(p,d);const k=p.oeil11;if(k===undefined||!p.lids)return;const U=p.lids;U.lid.value.x=k<.02?.06:min(1,.2+k*.9);U.mood.value.set(.55,0,0,0)}}
 const allumer=(p,k)=>{if(!p.lids)return;if(k===null){if(p.ton11){p.lids.tone.value.copy(p.ton11);p.ton11=null}p.oeil11=undefined;if(p.eyes)p.eyes.visible=true;return}p.ton11??=p.lids.tone.value.clone();p.oeil11=k;if(p.eyes)p.eyes.visible=k>.02;p.lids.tone.value.copy(p.ton11).multiplyScalar(clamp(k,.05,1.12))}
 const lueurYeux=(p,taille,vie,c)=>{if(riche&&p.lids){p.head.updateWorldMatrix(true,false);for(const f of [-1,1]){const q=p.head.localToWorld(V(f*.15,.02,-.53));grains.jette(4,q.x,q.y,q.z,0,0,0,taille,vie,c)}}}
 const boucles=new Map();P11.contour=art=>{
  const cle=art.join('|');let R9=boucles.get(cle);if(R9)return R9;const plein=(x,y)=>art[y]?.[x]==='#',B=new Map(),bord=(x0,y0,x1,y1)=>{const k=x0+','+y0;(B.get(k)||B.set(k,[]).get(k)).push([x1,y1])}
  art.forEach((l,y)=>[...l].forEach((c,x)=>{if(c!=='#')return;if(!plein(x,y-1))bord(x,y,x+1,y);if(!plein(x+1,y))bord(x+1,y,x+1,y+1);if(!plein(x,y+1))bord(x+1,y+1,x,y+1);if(!plein(x-1,y))bord(x,y+1,x,y)}))
  R9=[];while(B.size){const [k0,L0]=B.entries().next().value,[x0,y0]=k0.split(',').map(Number);let P9=[[x0,y0]],q=L0.pop(),de=[x0,y0];if(!L0.length)B.delete(k0)
   for(let n=0;n<900&&q&&!(q[0]===x0&&q[1]===y0&&!(B.get(k0)?.length));n++){P9.push(q);const k=q.join(','),L=B.get(k);if(!L?.length)break;const dx=q[0]-de[0],dy=q[1]-de[1];let i=0;if(L.length>1)i=max(0,L.findIndex(o=>(o[0]-q[0])*dy-(o[1]-q[1])*dx>0));de=q;q=L.splice(i,1)[0];if(!L.length)B.delete(k)}
   R9.push(P9)}
  boucles.set(cle,R9);return R9}
 const tracer11=P11.tracer=(g,art,x,y,c)=>{const n=art.length,q=c/n,m=(a9,b9)=>[x+(a9[0]+b9[0])/2*q,y+(a9[1]+b9[1])/2*q];g.beginPath();for(const L of P11.contour(art)){const N=L.length;g.moveTo(...m(L[N-1],L[0]));for(let i=0;i<N;i++)g.quadraticCurveTo(x+L[i][0]*q,y+L[i][1]*q,...m(L[i],L[(i+1)%N]));g.closePath()}}
 const css9=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace),teinter=(c,k)=>{const q=new T.Color(c);k<0?q.multiplyScalar(1+k):q.lerp(new T.Color(0xffffff),k);return '#'+q.getHexString(T.SRGBColorSpace)}
 P11.embleme=(g,art,x,y,c,couleur=0xffcb53)=>{
  if(armorial12.coller(g,art,x,y,c))return
  const e=c/64;g.save();g.lineJoin='round';g.fillStyle='#1206008c';tracer11(g,art,x+e*1.6,y+e*2.6,c);g.fill();tracer11(g,art,x,y,c);g.lineWidth=e*3.2;g.strokeStyle=teinter(couleur,-.72);g.stroke();const l=g.createLinearGradient(x,y,x+c*.35,y+c);l.addColorStop(0,teinter(couleur,.55));l.addColorStop(.45,css9(couleur));l.addColorStop(1,teinter(couleur,-.42));g.fillStyle=l;g.fill()
  g.clip();g.lineWidth=e*2.2;g.strokeStyle='#ffffff8c';g.save();g.translate(e*1.1,e*1.3);tracer11(g,art,x,y,c);g.stroke();g.restore();g.restore()}
 const E11=P11.etendard={m:null,U:{uPli:{value:0},uT11:{value:0},uGrand:{value:new T.Vector2(2.72,4.5)}},t:-1,W:384,H:640}
 if(riche&&dom){
  const g=new T.BufferGeometry(),nx=14,ny=34,Q=[],N9=[],U9=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){Q.push(i/nx-.5,j/ny,0);N9.push(0,0,-1);U9.push(1-i/nx,1-j/ny);if(i<nx&&j<ny){const k=j*(nx+1)+i;I.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)}}
  g.setAttribute('position',new T.Float32BufferAttribute(Q,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('uv',new T.Float32BufferAttribute(U9,2));g.setIndex(I)
  const neuve=()=>{const c=document.createElement('canvas');c.width=E11.W;c.height=E11.H;const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return {c,map,de:''}},toiles=E11.toiles={azur:neuve(),gueules:neuve()}
  const mat=new T.MeshLambertMaterial({map:toiles.azur.map,side:T.DoubleSide});mat.customProgramCacheKey=()=>'etendard11';mat.onBeforeCompile=s=>{Object.assign(s.uniforms,E11.U);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   uniform float uPli,uT11;uniform vec2 uGrand;
   vec3 drape11(vec2 q){float H=uGrand.y,r=.07+.16*(1.-uPli),y=q.y*H,L=uPli*H,v=min(y,L)/H,w=uPli;vec3 p=vec3(q.x*uGrand.x,-min(y,L),0.);if(y>L){float a=(y-L)/r,R=r*(1.-.03*min(a,18.));p.y-=sin(a)*R;p.z-=r-cos(a)*R;}
    p.z-=(.05+.13*sin(v*5.4-uT11*2.7+q.x*1.6)+.055*sin(q.x*10.+uT11*1.6+v*2.))*w*v*(1.2-.3*v);p.x+=.05*sin(v*4.-uT11*1.9)*w*v;return p;}`)
   .replace('#include <beginnormal_vertex>',`vec3 d11=drape11(position.xy),dx11=drape11(position.xy+vec2(.02,0.))-d11,dy11=drape11(position.xy+vec2(0.,.01))-d11;vec3 objectNormal=normalize(cross(dx11,dy11));if(objectNormal.z>0.)objectNormal=-objectNormal;`).replace('#include <begin_vertex>','vec3 transformed=d11;')}
  const m=E11.m=new T.Mesh(g,mat);m.frustumCulled=false;m.visible=false;m.receiveShadow=true;land.add(m)
  E11.peindre=f=>{
   const o=toiles[f.camp]||toiles.gueules,cle=f.camp+'|'+(f.blason.art.clef||f.blason.name)+'|'+(f.cape?.main??'')+'|'+(f.cape?.second??'');if(o.de===cle)return o;o.de=cle;const g=o.c.getContext('2d'),W=E11.W,H=E11.H,camp=f.camp==='azur'?0x1c4a92:0x9a1f18,or=0xf0b848,c1=f.cape?.main??camp,c2=f.cape?.second??c1
   const fond=g.createLinearGradient(0,0,0,H);fond.addColorStop(0,teinter(camp,-.30));fond.addColorStop(.35,css9(camp));fond.addColorStop(1,teinter(camp,-.38));g.fillStyle=fond;g.fillRect(0,0,W,H)
   g.fillStyle='#ffffff12';for(let j=0;j<9;j++)for(let i=0;i<5;i++){const x=(i+(j%2?.5:0))*W/4.5,y=j*H/8;g.beginPath();g.moveTo(x,y-30);g.quadraticCurveTo(x+8,y-8,x+26,y);g.quadraticCurveTo(x+8,y+8,x,y+30);g.quadraticCurveTo(x-8,y+8,x-26,y);g.quadraticCurveTo(x-8,y-8,x,y-30);g.fill()}
   const chevron=(y,h,k)=>{g.fillStyle=k;g.beginPath();g.moveTo(0,y);g.lineTo(W/2,y+W*.26);g.lineTo(W,y);g.lineTo(W,y+h);g.lineTo(W/2,y+h+W*.26);g.lineTo(0,y+h);g.fill()};chevron(H*.60,54,css9(or));chevron(H*.60+7,40,css9(c1));chevron(H*.60+66,34,css9(or));chevron(H*.60+72,22,css9(c2))
   const X=W/2,Y=H*.335,r=W*.36;g.fillStyle='#12060055';g.beginPath();g.arc(X+4,Y+8,r+8,0,tau);g.fill();const cercle=g.createLinearGradient(X-r,Y-r,X+r,Y+r);cercle.addColorStop(0,'#ffeaa8');cercle.addColorStop(.5,'#dc9a34');cercle.addColorStop(1,'#7e4512');g.fillStyle=cercle;g.beginPath();g.arc(X,Y,r+8,0,tau);g.fill();g.fillStyle=teinter(camp,-.52);g.beginPath();g.arc(X,Y,r-3,0,tau);g.fill()
   P11.embleme(g,f.blason.art,X-r*.68,Y-r*.68,r*1.36,f.blason.color)
   g.lineWidth=13;g.strokeStyle='#8a5416';g.strokeRect(14,-20,W-28,H-26);g.lineWidth=8;g.strokeStyle='#f3bf55';g.strokeRect(14,-20,W-28,H-26);g.fillStyle='#d9962f';g.fillRect(0,0,W,16);g.fillStyle='#c4811f';g.fillRect(0,H-34,W,34);g.fillStyle='#f6cf74';for(let x=0;x<W;x+=9)g.fillRect(x,H-32,5,32)
   o.map.needsUpdate=true;return o}
  E11.preparer=f=>R.initTexture(E11.peindre(f).map)
  E11.poser=(camp,f)=>{const h=P.portes[camp],r=19.78;mat.map=E11.peindre(f).map;m.position.set(r*sin(h),4.92,r*cos(h));m.rotation.y=h;m.updateMatrixWorld();E11.U.uPli.value=.02;m.visible=true;E11.t=-1}
  E11.lacher=()=>{if(m.visible&&E11.t<0){E11.t=0;son.etoffe(1)}}
  E11.cacher=()=>{m.visible=false;E11.t=-1}
  E11.pas=k=>{if(!m.visible)return;E11.U.uT11.value=(E11.U.uT11.value+k)%600;if(E11.t<0)return;const x0=E11.t;E11.t+=k;const x=E11.t/.62;E11.U.uPli.value=x<1?max(.02,x*x*(1.3-.3*x)):1+.035*sin(min(1,(x-1)*1.6)*PI)*(x<1.7?-1:0);if(x0<.62&&E11.t>=.62)geste('camp',.8,()=>{foley(260,80,.22,.34);foley(1300,300,.16,.2)})}
 }else E11.poser=E11.lacher=E11.cacher=E11.pas=E11.preparer=()=>{}
 const airs11={braises:{k:1,c:[0xff8a2a,0xffb24a,0xff5a1c],n:26,t:[.022,.046],vie:[1.4,2.6],bas:1},petales:{k:5,c:null,n:15,t:[.045,.08],vie:[2.2,3.2]},flocons:{k:8,c:[0xffffff,0xdff0ff],n:20,t:[.018,.040],vie:[2.4,3.4]},feuilles:{k:9,c:[0xc98a2c,0x9aa53a,0xd9642a,0x6f8f34],n:12,t:[.05,.085],vie:[2.4,3.4]},plumes:{k:3,c:[0x23243a,0x3a3d5c,0x14151f],n:9,t:[.10,.17],vie:[2.2,3.2]},cendres:{k:8,c:[0x3a3238,0x6a5c58,0xff8a3a],n:20,t:[.012,.030],vie:[2,3]},or:{k:6,c:[0xffd98a,0xffc04a,0xfff0c0],n:30,t:[.026,.052],vie:[1.4,2.4],bas:1}}
 const deNom={'La Dame de Braise':'braises','Les Yeux de Braise':'braises','Le Démon du Gué':'cendres','Brune la Faucheuse':'cendres','Isabeau des Marais':'feuilles','Ysoir le Bûcheron':'feuilles','Le Chevalier d\u2019Ivoire':'petales','Dame Alizée':'petales','Kaede Sang-Froid':'petales','Thierry des Brumes':'flocons','Renarde de Minuit':'flocons','Le Corbeau bleu':'plumes','Sire Corbin':'plumes','Le Heaume sans Nom':'plumes','Le Roi d\u2019Autrefois':'cendres','Le Gardien du Seuil':'cendres'}
 const parCape={levant:'braises',givre:'flocons',hermine:'flocons',foret:'feuilles',pourpre:'petales',aurore:'petales',nuit:'plumes'}
 P11.airDe=(p,look=p===a?myLook():p.look)=>airs11[deNom[P.nom(p)]]?deNom[P.nom(p)]:souche12(look?.lame)==='braise'?'braises':parCape[souche12(look?.cape)]||'or'
 const respirer=(S,k,{dose=1,quoi='or',teintes=null}={})=>{
  if(!riche||gentle)return;S.po=(S.po||0)+k*24*dose;const y=S.sol;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.7);grains.jette(6,S.x+sin(h)*r,y+alea(.05,3),S.z+cos(h)*r,alea(-.12,.12),alea(.02,.2),alea(-.12,.12),alea(.012,.026),alea(1.8,3.2),0xffdc96)}
  const F=airs11[quoi];S.ch=(S.ch||0)+k*F.n*dose;while(S.ch>1){S.ch--;const h=alea(tau),r=alea(.55,1.9),L=F.c||teintes||[0xfff4f2,0xf6b9c8],v=F.bas?[alea(-.25,.25),alea(.5,1.5),alea(-.25,.25)]:F.k===5?[alea(-.9,.9),alea(.2,.7),alea(-.9,.9)]:[ciel.vent.x*.05+alea(-.2,.2),-alea(.35,.8),ciel.vent.z*.05+alea(-.2,.2)];grains.jette(F.k,S.x+sin(h)*r,y+(F.bas?alea(.02,.7):alea(1.4,3.3)),S.z+cos(h)*r,...v,alea(...F.t),alea(...F.vie),L[floor(alea(L.length))])}}
 const emplir=(S,n=26)=>{if(riche&&!gentle)for(let i=0;i<n;i++){const h=alea(tau),r=alea(.4,2.8);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.1,3),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.16),alea(-.1,.1),alea(.012,.026),alea(2.2,3.4),0xffdc96,{dans:-alea(.3,1.5)})}}
 const pastilles=(o,n=5)=>{if(!riche||gentle)return;const [x,y,z]=o.p,dx=o.c[0]-x,dy=o.c[1]-y,dz=o.c[2]-z,L=hypot(dx,dy,dz)||1,fx=dx/L,fz=dz/L,q=Math.tan(o.f*PI/360)*camera.aspect;for(let i=0;i<n;i++){const D=alea(1.15,1.9),s=(i%2?1:-1)*alea(.45,1)*D*q,h=alea(-.55,.75)*D*q/camera.aspect;grains.jette(7,x+fx*D-fz*s,y+dy/L*D+h,z+fz*D+fx*s,alea(-.05,.05),alea(-.02,.06),alea(-.05,.05),alea(.022,.060)*D,alea(1.6,2.8),i%3?0xffcf86:0xffe9c4,{dans:-alea(.4)})}}
 const viser=(S,[s,f],y,phi,D,oy,fov,r=0,recul11=.18)=>{const [cx,cz]=devant(S,s,f),h=S.h+phi,k=1+recul11*haut9();return {p:[cx-sin(h)*D*k,S.sol+oy,cz-cos(h)*D*k],c:[cx,S.sol+y,cz],f:fov+18*haut9(),r}}
 const prises={
  pied:{d:.72,film:film([0,{a:[-.62,-.02,-.12],b:[.64,-.04,-.1],l:[-.62,-.6],c:{rx:-.05}}],[.7,{}]),
   debut(p,S){const [x,z]=devant(S,0,-1.24);P.poser(p,x,z,S.h);p.lastLeg=1;p.lastStep=-9;S.n=0;S.va=0;son.montee(.34,.05)},
   pas(p,S,x,k){const v=etape(.02,.42,x)*.74,g=v-S.va;S.va=v;if(g>0)move(p,S.h,g)},
   appui(p,S,l){S.n++;const fort=S.n>1;if(S.n>2)return;geste(fort?'pied':'pas',1,()=>{son.tambour(fort?1.05:.4);if(fort)foley(1500,240,.2,.3)});secousse(fort?.9:.22);poussiere(l.px,l.pz,{n:fort?20:6,v:fort?2.7:1.2,taille:fort?.36:.2,force:fort?.62:.4,haut:fort?.85:.35,rayon:.10,vie:1.1});if(fort){onde(l.px,l.pz,1.5,.75);if(riche)for(let i=0;i<22;i++){const h=alea(tau),q=alea(.6,2.6);grains.jette(6,l.px,S.sol+.05,l.pz,sin(h)*q,alea(.5,1.9),cos(h)*q,alea(.012,.03),alea(.5,1.1),0xffd08a)}}},
   vue:(S,x)=>viser(S,[.20,-.36],.24,-.62+.10*x,mix(1.75,1.55,ease(x/.7)),.13,33,-.035)},
  main:{d:.72,film:film([0,{a:[-.56,.12,-.3],b:[.5,.0,-.34],l:[-.28,-.5],c:{rx:-.03}}],[.16,{b:[.49,.02,-.35],l:[-.22,-.42]}],[.26,{v:1,b:[.5,.05,-.37],l:[-.30,-.3]}],[.66,{b:[.36,.62,-.58],l:[.04,1.36],c:{rx:.06}}],[.72,{}]),
   debut(p,S){S.serre=0;son.coeur(.5)},
   pas(p,S,x,k){if(x>.17&&!S.serre){S.serre=1;geste('gant',1,()=>{foley(900,260,.12,.42);foley(3000,1200,.07,.2);son.tambour(.55)});secousse(.25)}if(x>.30&&S.serre<2){S.serre=2;geste('lame',1,()=>{jouer9('fend',{gain:.5,vitesse:1.25});tone(1480,2360,.5,'sine',.06)})}},
   vue:(S,x)=>{const u=etape(.26,.72,x);if(S.serre>1&&S.p.armed&&riche&&x<.68){const q=bout(S.p,etape(.3,.66,x));grains.jette(4,q.x,q.y,q.z,0,0,0,.17,.05,0xfff0c8)}return viser(S,[mix(.52,.42,u),mix(.36,.5,u)],mix(.72,1.42,u),-.95+.28*u,mix(1.25,1.95,u),mix(.62,.86,u),36,.03)}},
  yeux:{d:.72,film:film([0,{a:[-.56,.12,-.3],b:[.56,.05,-.3],l:[-.34,.44],c:{tx:-.34,rx:-.05}}],[.22,{}],[.44,{v:1,c:{tx:.0,rx:.03}}],[.72,{}]),
   debut(p,S){allumer(p,0);S.feu=0;son.coeur(.9)},
   pas(p,S,x,k){
    const u=(x-.26)/.12;allumer(p,x<.26?0:x<.38?1.9*ease(u):1+.9*Math.exp(-(x-.38)*7));P11.regarder(p,.9*etape(.24,.48,x));A.jour=mix(.46,.86,etape(.24,.46,x));P11.lisere=mix(.5,1,etape(.2,.4,x))
    if(x>.27&&!S.feu){S.feu=1;geste('yeux',.9,()=>{tone(196,392,.5,'sine',.16);tone(587,1175,.45,'sine',.06);foley(700,2600,.3,.22);son.tambour(.5)})}
    S.lu=(S.lu||0)-k;if(x>.27&&S.lu<0){S.lu=.03;const u9=Math.exp(-(x-.27)*4.5);lueurYeux(p,.10+.30*u9,.10,0x8a4a10);if(u9>.3)lueurYeux(p,.05+.09*u9,.08,0xffd890)}},
   vue:(S,x)=>viser(S,[0,.34-.2*haut9()],1.63,S.i?.40:-.40,mix(1.62,1.34,ease(x/.72)),1.50,30,S.i?.045:-.045,.62),fin(p){allumer(p,null);A.jour=1;P11.lisere=1}}
 }
 P11.gros=prises
 const refaite=k=>typeof orages==='object'&&['foudre','flammes','ciel'].includes(k)||typeof reveils==='object'&&['statue','corbeaux','cape'].includes(k)
 P11.aide=(k=A.en?.cle)=>!k||!refaite(k)||!!entrees9[k]?.flou
 const surprises=new Set(['statue','cape','corbeaux','ciel']),seules=new Set(['flammes','foudre'])
 P11.prises=(p,d,rang=0,B=.36)=>{
  if(gentle||!riche||p.outfit!=='armure')return [];const k=A.de(p),E=entrees9[k];if(E.gros===false||(surprises.has(k)||refaite(k))&&!E.gros)return []
  const L=Array.isArray(E.gros)?E.gros:seules.has(k)?['yeux']:k==='geant'?['main','yeux']:rang%2?['main','yeux']:['pied','yeux'],n=d/B+.01,un=(nom,t9)=>({cle:nom,d:t9*B})
  return n>=11?L.map(q=>un(q,2)):n>=6?[un(L.at(-1),2)]:n>=5?[un(L.at(-1),1.5)]:[]}
 P11.pouls=(x,B,S9)=>{const n=floor(x/B+1e-6);if(n===S9.pouls)return;S9.pouls=n;if(n>0){const v=n%2?.13:.22;tone(92,44,.26,'sine',.5*v);foley(210,70,.10,.5*v)}}
 let G9=null
 P11.tourner=(p,q,i=0)=>{const [x,z,h]=P.place(i?'gueules':'azur');P.poser(p,x,z,h);const S=G9={p,q,x,z,h,sol:level(x,z),i,X:0,E:prises[q.cle]};S.E.debut?.(p,S);P11.pas(p,0,0);emplir(S,14);return S}
 P11.pas=(p,x,k)=>{const S=G9;if(!S||S.p!==p)return;S.X=x;poser(p,S.E.film,x*S.E.d/S.q.d);S.E.pas?.(p,S,x*S.E.d/S.q.d,k);respirer(S,k,{dose:.6});A.tremble=max(0,(A.tremble||0)-k*2.6);grains.vit(k);clameur(.7)}
 P11.vue=(p,x)=>{const S=G9;if(!S)return null;const o=S.E.vue(S,x*S.E.d/S.q.d),q=A.tremble||0;P11.cote=S.i?-1:1;if(!S.vu){S.vu=1;pastilles(o,4)}if(q>.002){o.p[0]+=.05*q*sin(t*71);o.p[1]+=.05*q*sin(t*83+1);o.p[2]+=.05*q*sin(t*77+2)}return o}
 P11.finir=p=>{const S=G9;if(!S)return;S.E.fin?.(S.p,S);S.p.pose=S.p.point=S.p.mise9=null;G9=null;A.tremble=0}
 listeners.push((name,e)=>{if(name==='step'&&G9?.E.appui&&e.p===G9.p)G9.E.appui(e.p,G9,e.l)})
 const regards={base:[1.8,2.1],foule:[2.7,3],tambour:[2.95,3.2],geant:[2.5,2.8],petales:[2.25,2.55],banniere:[2.1,2.5],compagnon:[2.6,2.9]},chargees=new Set(['petales','flammes','corbeaux','foudre'])
 P11.heros=(p,f,X,k,H)=>{
  const S=A.en;if(!S)return;const i=+(f.camp!=='azur'),r=regards[S.cle];P11.cote=i?-1:1;if(!P11.aide(S.cle)){E11.cacher();return}
  if(!H.la){H.la=1;H.x=S.x;H.z=S.z;H.sol=S.sol;H.quoi=P11.airDe(p);H.teintes=f.cape?[f.cape.main,f.cape.second??f.cape.main,0xfff4ea]:null;emplir(H,30);if(!surprises.has(S.cle)&&!seules.has(S.cle))son.tambour(.8)}
  if(X>.05&&!H.drap){H.drap=1;E11.lacher()}
  souffler(p,surprises.has(S.cle)&&X<1.2?0:ease(X/.35),i?-1:1);respirer(H,k,{dose:S.cle==='statue'&&X<1.6?.4:1,quoi:chargees.has(S.cle)?'or':H.quoi,teintes:H.teintes});if(r)P11.regarder(p,.92*etape(r[0],r[1],S.X))}
 P11.vueHeros=(o,H)=>{if(H&&!H.vu&&H.la){H.vu=1;pastilles(o,5)}return o}
 P11.ouvrir=(p,f)=>{E11.poser(f.camp,f)}
 P11.fermer=p=>{P11.finir(p);souffler(p,0);E11.cacher();P11.lisere=1}
 P11.face=(depart,T9,scene,{titre=true}={})=>{
  if(gentle||wire)return null;const tous=fighters.filter(p=>!p.absent),q=b.absent?tous.find(p=>p!==a):b;if(!q||tous.length<2)return null
  const D=new Map(depart.map(([p,x,z,h])=>[p,{x,z,h}])),da=D.get(a),dq=D.get(q),L0=hypot(dq.x-da.x,dq.z-da.z)||1,u0=[(dq.x-da.x)/L0,(dq.z-da.z)/L0],mx=(da.x+dq.x)/2,mz=(da.z+dq.z)/2,plus=tous.length>2,solo=melee.actif&&melee.cfg.solo
  const plat=(x,z,r,y)=>{for(let i=0;i<12;i++)if(abs(level(x+r*sin(i*tau/12),z+r*cos(i*tau/12))-y)>.05)return false;return abs(level(x,z)-y)<.05};let C=null
  for(const r of [0,1.4,2.8,4.2,5.6,7])for(let i=0;i<(r?12:1);i++){const x=mx+r*sin(i*tau/12),z=mz+r*cos(i*tau/12),y=level(x,z);if(hypot(x,z)>12.5||!plat(x,z,1.1,y)||!plat(x,z,2.3,y))continue
   for(const w of [0,.45,-.45,.9,-.9]){const ux=u0[0]*cos(w)-u0[1]*sin(w),uz=u0[0]*sin(w)+u0[1]*cos(w),rx=-uz,rz=ux;let libre=true;for(const d of [2.6,3.6,4.6])if(level(x+rx*d,z+rz*d)>y+.35)libre=false;const note=r+1.1*abs(w)+(y>.1?.7:0);if(libre&&(!C||note<C.note))C={x,z,y,ux,uz,rx,rz,note}}}
  if(!C)return null
  const t1=.30,t2=plus?min(1.0,T9-.62):T9-.74,E=1.27,ha=atan2(-C.ux,-C.uz),hq=ha+PI,J=[]
  const film1=p=>{const reach=allonge9[p.weapon]||1.3,i=max(.64,Math.acos(clamp(1.20/reach))),y=.45-.46*clamp((i-.64)/.5),cap=.40;return film([0,{a:[-.62,.10,-.14],b:[.66,.62,.02],l:[-.5,1.0],c:{rx:-.06,ry:-.3,bas:.04},s:[-.04,.12,.05,-.12]}],[t1-.12,{}],[t1,{v:1,a:[-.62,.02,-.12],b:[.25,y,-.62],l:[cap,i],c:{rx:-.2,ry:.16,bas:.12,pz:-.05,tx:.16},s:[-.05,-.26,.07,.26]}],[t2,{l:[cap+.05,i+.04]}],[t2+.2,{v:1,a:[-.56,.16,-.36],b:[.6,.24,-.26],l:[-.34,.6],c:{rx:.12,ry:0,bas:.05,pz:0,tx:-.04},s:[-.04,.1,.05,-.1]}],[T9-.02,{w:0,c:{rx:0,bas:0,tx:0},s:[0,0,0,0]}])}
  const film2=()=>film([0,{a:[-.6,.1,-.2],b:[.6,.72,-.16],l:[-.3,1.1],c:{rx:.02}}],[t1,{v:1,a:[-.66,.5,-.24],b:[.5,1.04,-.26],l:[0,1.38],c:{rx:.13,tx:.14}}],[T9,{}])
  const poste=(p,sens,rang)=>{const f=rang?E+1.02+.66*(rang-1):E,c=rang?-.62*(rang%2?1:.35)-.1*rang:0;J.push({p,chef:!rang,sens,x:C.x+sens*C.ux*f+C.rx*c,z:C.z+sens*C.uz*f+C.rz*c,h:sens<0?ha:hq,elan:rang?.7:.98,F:rang?film2():film1(p),r:J.length})}
  poste(a,-1,0);poste(q,1,0);let na=0,nq=0,nn=0;for(const p of tous)if(p!==a&&p!==q){if(solo){const c=nn++?-.72:.72;J.push({p,sens:0,x:C.x+C.ux*c-C.rx*1.5,z:C.z+C.uz*c-C.rz*1.5,h:atan2(-C.rx,-C.rz)-.35*Math.sign(c),elan:.5,F:film2(),r:J.length})}else if(melee.actif&&p.camp===0)poste(p,-1,++na);else poste(p,1,++nq)}
  const etincelle=V(),va=V(),vb=V();let choc=false,fini=false,reste=0
  const contact11=()=>{let best=9;etincelle.set(C.x,C.y+1.45,C.z);if(!riche||!a.armed||!q.armed)return etincelle;for(let i=2;i<=12;i++){bout(a,i/12,va);for(let j=2;j<=12;j++){bout(q,j/12,vb);const d=va.distanceTo(vb);if(d<best){best=d;etincelle.copy(va).lerp(vb,.5)}}}return etincelle}
  const F9={C,t1,t2,T9,joueurs:J,
   debut(){P.degager(C.x,C.z);for(const o of barrels)if(o.state==='ground'&&hypot(o.x-C.x-C.rx*2.4,o.z-C.z-C.rz*2.4)<3){o.state='away';o.ecarte9=true}
    for(const p of fighters){p.root.visible=p.shadow.visible=!p.absent}for(const o of J){o.x0=o.x+o.sens*C.ux*o.elan-(o.sens?0:C.rx*o.elan);o.z0=o.z+o.sens*C.uz*o.elan-(o.sens?0:C.rz*o.elan);P.poser(o.p,o.x0,o.z0,o.h);souffler(o.p,.5,o.sens<0?-1:1)}
    son.montee(t1+.02,.10);son.etoffe(.7);tribunes.chut=.6;F9.S={x:C.x,z:C.z,sol:C.y};emplir(F9.S,30);P11.cote=-1},
   pas(x,k){
    const e=x<t1?(max(0,x)/t1)**1.7:1,r=plus?0:etape(t2,T9-.05,x)
    if(plus&&x>=t2&&!fini){fini=true;for(const o of J){souffler(o.p,0);o.p.pose=o.p.point=o.p.mise9=null}P.placer(depart);P11.eclat(.35,200)}
    if(!fini)for(const o of J){const p=o.p,d=D.get(p);let X=mix(o.x0,o.x,e),Z=mix(o.z0,o.z,e),H=o.h;if(e>=1&&o.chef){const m=.03*sin(x*7.2)+.010*sin(x*34);X+=C.ux*m;Z+=C.uz*m}if(r>0){X=mix(X,d.x,r);Z=mix(Z,d.z,r);H=o.h+angleDiff(d.h,o.h)*r}p.x=X;p.z=Z;p.h=H;p.floor=level(X,Z);poser(p,o.F,x);if(p.mise9&&o.chef&&x>t1&&x<t2){const f=.02*sin(x*41+o.r*2);p.mise9.b[1]+=f;p.mise9.rz=.03*sin(x*7.2)*o.sens}souffler(p,.55*(1-r),o.sens<0?-1:1)}
    if(x>=t1&&!choc){choc=true;const o=contact11(),neuf=typeof bande18==='object'&&bande18.geste('fer',1);if(!neuf){son.fer(1);son.tambour(1.15);boum(70,.5,.8)}cheer(neuf?.6:1.6);clameur(1.5);tribunes.chut=0;jouer9('hourra',{gain:neuf?.3:.6});secousse(1.9);P11.eclat(.75,300);if(titre)P.face()
     if(riche){fumees.etincelles?.(o.x,o.y,o.z,0,{n:46,v:6.4,ouvert:tau,taille:.026});fumees.eclair?.(o.x,o.y,o.z,1.25,.26);grains.jette(4,o.x,o.y,o.z,0,0,0,1.7,.6,0xffc070);for(let i=0;i<34;i++){const h=alea(tau),v=alea(.4,2.4);grains.jette(1,o.x,o.y,o.z,sin(h)*v,alea(-.4,1.8),cos(h)*v,alea(.016,.034),alea(.8,1.9),i%3?0xffa23a:0xffe0a0)}}
     for(const s of [-1,1]){onde(C.x+s*C.ux*.9,C.z+s*C.uz*.9,1.7,.6);poussiere(C.x+s*C.ux*.95,C.z+s*C.uz*.95,{n:12,v:2.2,taille:.36,haut:.5})}}
    if(riche&&choc&&x<t2){reste+=k*26;while(reste>1){reste--;const o=contact11();fumees.etincelles?.(o.x,o.y,o.z,alea(tau),{n:1,v:3,ouvert:tau,taille:.018})}}
    scene.lent=x<t1||x>t1+.62?1:x<t1+.3?.16:mix(.16,1,ease((x-t1-.3)/.32))
    if(x>=t2&&!F9.part){F9.part=1;geste('separe',1,()=>foley(1500,420,.26,.26));if(!plus)for(const o of J)poussiere(o.p.x,o.p.z,{n:9,v:2,taille:.32})}
    if(titre&&x>T9-.42&&!F9.tu){F9.tu=1;P.tait()}
    respirer(F9.S,k,{dose:1.2,quoi:'or'});A.tremble=max(0,(A.tremble||0)-k*3.2);grains.vit(k)},
   vue(x){
    if(fini)return {o:scene.large,fondu:etape(t2+.08,T9-.04,x),flou:0};const haut=haut9(),f=mix(33,48,haut),L=(plus?3.6+.78*max(na,nq,nn?1:0):mix(4.15,3.25,haut)),H=max(2.72,L/camera.aspect),D9=H/2/Math.tan(f*PI/360),w=mix(-.20,.09,ease(x/t2)),d=D9*(1-.07*ease((x-t1)/.9)),cx=C.rx*cos(w)+C.ux*sin(w),cz=C.rz*cos(w)+C.uz*sin(w),q=A.tremble||0,y=C.y+1.26-.34*haut
    const o={p:[C.x+cx*d+.06*q*sin(t*71),C.y+mix(.62,.95,x/t2)+.06*q*sin(t*83+1),C.z+cz*d+.06*q*sin(t*77+2)],c:[C.x,y,C.z],f,r:.05*(1-ease(x/t2))};if(!F9.vu){F9.vu=1;pastilles(o,6)}
    return {o,fondu:ease((x-t2-.02)/(T9-t2-.06)),flou:1-etape(t2-.12,t2+.24,x)}},
   sujet:()=>fini?null:{x:C.x,z:C.z,y:C.y,r:plus?4.6:3},
   fin(){scene.lent=1;for(const o of J){souffler(o.p,0);o.p.pose=o.p.point=o.p.mise9=null}A.tremble=0;grains.fin();tribunes.chut=0}}
  return F9}
}
//@@ arsenal.js
'use strict'
const brise9=V(.28,0,.16),vArme9=V(),vPointe9=V(),qArme9=new T.Quaternion(),qMain9=new T.Quaternion()
const seule9={axe:-.62,hammer:-.3}
const roulis9=p=>{
 const g=p.geste,un=p.weapon in seule9;if(p.k!=='hit')return un?seule9[p.weapon]:0
 if(!un)return g==='plongeant'?PI/2*ease((p.u-.55)/.09)*(1-ease((p.u-.84)/.12)):0
 return !g?p.second?1.13:-.9:(g==='fauche'||g==='revers')&&p.cote<0?PI:0
}
const assise9={sword:.13,sun:.13,axe:.42,hammer:.39,spear:.08},morsure9=.015
{const bras0=fight.bras;fight.bras=(p,A,B)=>{
 bras0?.(p,A,B);if(p.k!=='hit'||!p.armed||!(p.geste==='plongeant'||p.geste==='appuye'&&p.weapon==='hammer')||p.u<.42)return
 const m=p.gaucher?A:B;p.body.updateWorldMatrix(true,false);vArme9.copy(m).applyMatrix4(p.body.matrixWorld);const bas=level(vArme9.x,vArme9.z)+assise9[p.weapon];if(vArme9.y<bas){vArme9.y=bas;m.copy(p.body.worldToLocal(vArme9))}
}}
const roule9=(p,W)=>{const z=p.weapons?.[p.weapon]?.rotation.z||0;if(abs(z)<.01)return W;const c=cos(z),s=sin(z),o=roule9.o?.length===W.length?roule9.o:roule9.o=new Float32Array(W.length);for(let i=0;i<W.length;i+=3){o[i]=W[i]*c-W[i+1]*s;o[i+1]=W[i]*s+W[i+1]*c;o[i+2]=W[i+2]}return o}
function bouts9(g){
 const P=g.attributes.position,D=g.attributes.dye,L=[];for(const [z0,z1] of [[-9,-1.2],[-1.2,-.88],[-.88,-.7],[-.7,-.1],[.1,9]])for(let k=0;k<12;k++){const c=cos(k*PI/6),s=sin(k*PI/6);let best=null,m=-9;for(let i=0;i<P.count;i++){const z=P.getZ(i);if(z<z0||z>z1||D.getZ(i)>1.5)continue;const v=P.getX(i)*c+P.getY(i)*s-(z0<-2?z*.02:0);if(v>m){m=v;best=i}}if(best!==null&&!L.includes(best))L.push(best)}
 return new Float32Array(L.flatMap(i=>[P.getX(i),P.getY(i),P.getZ(i)]))
}
function decoller9(p,m){
 const B=m.geometry.userData.bouts??=bouts9(m.geometry);if(!B.length)return
 for(let tour=0;tour<3;tour++){
  if(tour&&m.parent.parent===p.sword){p.sword.updateWorldMatrix(false,false);m.parent.updateWorldMatrix(false,false);m.updateWorldMatrix(false,false)}else m.updateWorldMatrix(true,false)
  const E=m.matrixWorld.elements;let bas=1e9,ou=0;for(let i=0;i<B.length;i+=3){const y=E[1]*B[i]+E[5]*B[i+1]+E[9]*B[i+2]+E[13];if(y<bas){bas=y;ou=i}}
  const X=E[0]*B[ou]+E[4]*B[ou+1]+E[8]*B[ou+2]+E[12],Z=E[2]*B[ou]+E[6]*B[ou+1]+E[10]*B[ou+2]+E[14],manque=level(X,Z)-morsure9-bas;if(manque<.002||manque>.8)return
  vPointe9.setFromMatrixPosition(p.sword.matrixWorld);const dx=X-vPointe9.x,dz=Z-vPointe9.z,L=hypot(dx,dz);if(L<.25)return
  vArme9.set(-dz/L,0,dx/L);qArme9.setFromAxisAngle(vArme9,Math.asin(clamp(manque/L,0,.7)));p.sword.parent.getWorldQuaternion(qMain9);p.sword.quaternion.premultiply(qMain9.clone().invert().multiply(qArme9).multiply(qMain9))
 }
}
function pendre9(u,q,vite,d=1,garde=null){
 vArme9.set(0,-1,0).add(brise9);if(vite)vArme9.addScaledVector(vite,-.42);vArme9.applyQuaternion(qArme9.copy(q).invert());vArme9.z=clamp(vArme9.z,-.6,.6);if(hypot(vArme9.x,vArme9.y)<.12)vArme9.x+=.12;vArme9.normalize()
 if(garde){garde.lerp(vArme9,1-Math.exp(-d*13)).normalize();vArme9.copy(garde)}u.fanion.value.set(vArme9.x,vArme9.y,vArme9.z,.35+min(1.3,vite?vite.length()*.16:0))
}
function brandir(p,d){
 const u=p.cloak?.userData,w=p.weapons?.[p.weapon];if(!u?.trempe)return
 pouls9.value=t;const e=p.brandi9??={roul:0,F:V(1,0,0),v:V(),ou:V(),neuf:true},z=u.trempe.value
 if(w){const but=p.sword.parent===world?0:roulis9(p);e.roul=p.weapon in seule9?mix(e.roul,but,1-Math.exp(-d*17)):but;w.rotation.z=e.roul;if(p.sword.visible&&!p.light&&(p.k||p.v>.05)&&w.children[0].geometry!==creuse9)decoller9(p,w.children[0])}
 z.z=mix(z.z,p.k==='hit'&&p.geste==='appuye'&&p.u<.6?.3+.7*(p.charge||0):0,min(1,d*13));z.y=gore?p.filSang||0:0
 if(p.weapon==='spear'&&p.sword.visible&&p.sword.parent!==world){
  p.sword.updateWorldMatrix(true,false);vPointe9.set(0,0,-1.25).applyMatrix4(p.sword.matrixWorld);if(e.neuf||d<1e-4||vPointe9.distanceToSquared(e.ou)>4)e.v.set(0,0,0);else e.v.lerp(vArme9.subVectors(vPointe9,e.ou).divideScalar(d).clampLength(0,11),1-Math.exp(-d*15))
  e.ou.copy(vPointe9);e.neuf=false;pendre9(u,p.sword.getWorldQuaternion(qArme9.clone()),e.v,d,e.F)
 }else{e.neuf=true;u.fanion.value.set(1,-.1,0,.12)}
}
function remanier(p){
 if(R.software||!p?.weapons)return
 const w=p.weapons[p.weapon],m=w?.children[0];if(m){const f=facon9(p,p.weapon),cle='arme'+p.weapon+(f&&'-'+f);if(w.userData.forme!==cle){m.geometry=stock(cle,()=>forgeWeapon(p.weapon,f),p.light);w.userData.forme=cle}}
 const h=p.sheath?.children[0],f=facon9(p,'sword'),cle='poignee'+(f&&'-'+f);if(h&&(p.poignee9||'poignee')!==cle){h.geometry=stock(cle,()=>poignee9(f),p.light);p.poignee9=cle}
}
if(!R.software){
 const prendre=equip,vetir=dress,devetir=undress;equip=function(p,type){prendre(p,type);remanier(p)};dress=function(p,look){vetir(p,look);remanier(p)};undress=function(p){devetir(p);remanier(p)}
 for(const p of tousLesChevaliers())remanier(p)
}
{const bouger=animate;animate=function(p,d){bouger(p,d);brandir(p,d)}}
listeners.push((name,e)=>{
 if(name==='hit'&&e.kind==='hit'&&e.q&&(blades.has(e.q.weapon)||e.q.weapon==='spear'))e.q.filSang=min(.75,(e.q.filSang||0)+(e.spot?.nu?.3:.12))
 if(name==='mend')e.p.filSang=0
 if(name==='round')for(const p of fighters)p.filSang=0
})
const teintes9=[0x9fb2cc,0x46557a,0xd9962f,0xf2c65c,0x1f4d9c,0xf6ead0,0x5a2f2a,0x3a3f55,0x211c31,0xd6e6f8,0x285ce1,0xb52a2a,0xd2ad74,0x7a4d2c,0xe6f0fa,0xa9c2de,0xf7c9a0,0x1742bc,0xf1ece0],exposees9=new Map()
function exposer9(M,type,{facon='',fin=.36,teintes={}}={}){
 const cle=(type.name||type)+'-'+facon+fin;let E=exposees9.get(cle);if(!E){const f0=fineness;fineness=.8*fin;if(typeof type==='function'){E=new Enclume();type(E,hue)}else E=forgeWeapon(type,facon);E.ombrer(1.1);fineness=f0;exposees9.set(cle,E)}
 const n=M.n;for(let i=0;i<E.n;i++){const j=i*3,r=E.K[j];M.color(teintes[r]??teintes9[r]);M.vert(E.P[j],E.P[j+1],E.P[j+2],E.N[j],E.N[j+1],E.N[j+2],E.P[j],E.P[j+2],0,0,0,E.K[j+1])}for(let k=0;k<E.idx.length;k+=3)M.tri(n+E.idx[k],n+E.idx[k+1],n+E.idx[k+2]);return M
}
function hallebarde9(M,h){
 M.bras(u=>[0,mix(.945,-1.2,u),.021,.021],1,8,h.wood);M.fut([[.86,.026],[.87,.032],[.93,.03],[.955,.012]],8,h.trim,{vif:true});for(const s of [-1,1])M.pave(0,s*.021,-.78,.018,.012,.3,.004,h.trim)
 M.fut([[-.9,.03],[-.915,.045],[-1.13,.045],[-1.145,.03]],8,h.trim,{vif:true});taillant9(M,-1,[[.03,-1.12],[.1,-1.1],[.26,-1.2]],[[.03,-.93],[.15,-.95],[.25,-.8]],.055,{mince:.5,nu:14,bande:orne9.plat})
 M.bras(u=>[.03+.17*u,-1.03+.09*u*u,.04*(1-u)**.8+.002,.02*(1-u)+.002],5,4,h.edge,{pans:true});M.lame(-1.14,-1.56,u=>.042*(u<.2?mix(.5,1,u/.2):(1-u)/.8),u=>.016*(1-u*.6),{gorge:[0,1,0,0],arete:.4,crans:[0,.2,.5,.8,1]})
 M.fut([[-.88,.03],[-.86,.05],[-.77,.062],[-.72,.04]],9,h.plumeB);M.virole(-.89,.03,.022,h.brass,{h:.008})
}
if(typeof outils==='object')outils.hallebarde=(M,on)=>{on(3);M.at(HX+.02,HY,-.03,-PI/2,()=>exposer9(M,hallebarde9,{fin:.8}),{rx:PI/2})}
//@@ contacts.js
'use strict'
const touche={on:true,vue:true,ecu:.012,corps:.05,jeu:.2}
const poids9={hands:.34,spear:.55,sword:.62,sun:.72,axe:1,hammer:1.35}
const poidsDe=(q,kind)=>kind==='kick'?.95:kind==='rush'?1.2:(poids9[q.weapon]||.6)*(q.k==='hit'&&q.geste?q.geste==='appuye'?1.25+.5*(q.charge||0):q.geste==='plongeant'?1.25:1.08:1)
const moules=new WeakMap(),moule=(g,faire)=>{let o=moules.get(g);if(!o)moules.set(g,o=faire(g));return o}
const faceDe=g=>moule(g,()=>{
 const N=48,W=.74,z=new Float32Array(N*N).fill(9),P=g.attributes.position.array,I=g.index?g.index.array:null,q=(N-1)/(2*W),n=I?I.length:P.length/3
 for(let i=0;i<n;i+=3){
  const a=(I?I[i]:i)*3,b=(I?I[i+1]:i+1)*3,c=(I?I[i+2]:i+2)*3,ax=P[a],ay=P[a+1],bx=P[b]-ax,by=P[b+1]-ay,cx=P[c]-ax,cy=P[c+1]-ay,D=bx*cy-cx*by;if(abs(D)<1e-9)continue
  const i0=max(0,Math.ceil((min(0,bx,cx)+ax+W)*q-.5)),i1=min(N-1,Math.floor((max(0,bx,cx)+ax+W)*q+.5)),j0=max(0,Math.ceil((min(0,by,cy)+ay+W)*q-.5)),j1=min(N-1,Math.floor((max(0,by,cy)+ay+W)*q+.5))
  for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){const x=k/q-W-ax,y=j/q-W-ay,u=(x*cy-cx*y)/D,v=(bx*y-x*by)/D;if(u<-.04||v<-.04||u+v>1.04)continue;const h=P[a+2]+u*(P[b+2]-P[a+2])+v*(P[c+2]-P[a+2]);if(h<z[j*N+k])z[j*N+k]=h}
 }
 return {N,W,z,q}
})
const lireFace=(F,x,y)=>{const i=Math.round((x+F.W)*F.q),j=Math.round((y+F.W)*F.q);return i<0||j<0||i>=F.N||j>=F.N?9:F.z[j*F.N+i]}
const TA=28,TB=14
function toursDe(g,parOs){
 return moule(g,()=>{
  const P=g.attributes.position.array,J=parOs?g.attributes.skinIndex:null,D=g.attributes.dye,M=new Map(),os=i=>J?J.getX(i):0,n=P.length/3,mou=i=>D&&(D.getX(i)===hue.lining||D.getX(i)===hue.plumeA||D.getX(i)===hue.plumeB||D.getX(i)===hue.crin||!J&&D.getZ(i)>.006&&D.getZ(i)<.4)
  for(let i=0;i<n;i++){if(mou(i))continue;const k=os(i),y=P[i*3+1];let f=M.get(k);if(!f)M.set(k,f={y0:9,y1:-9,max:0,r:new Float32Array(TA*TB)});f.y0=min(f.y0,y);f.y1=max(f.y1,y)}
  for(let i=0;i<n;i++){if(mou(i))continue;const f=M.get(os(i)),x=P[i*3],z=P[i*3+2],a=Math.floor((atan2(x,-z)/tau+1)*TA)%TA,b=min(TB-1,Math.floor((P[i*3+1]-f.y0)/(f.y1-f.y0+1e-6)*TB)),r=hypot(x,z),c=b*TA+a;if(r>f.r[c])f.r[c]=r;if(r>f.max)f.max=r}
  for(const f of M.values()){const s=f.r.slice();for(let b=0;b<TB;b++)for(let a=0;a<TA;a++)if(!s[b*TA+a]){let m=0;for(let k=1;k<7&&!m;k++)m=max(s[b*TA+(a+k)%TA],s[b*TA+(a+TA-k)%TA]);if(!m)for(let k=1;k<TB&&!m;k++)m=max(s[max(0,b-k)*TA+a],s[min(TB-1,b+k)*TA+a]);f.r[b*TA+a]=m}}
  return M
 })
}
function piecesDe(p){
 const s=p.suit?.isSkinnedMesh?p.suit.geometry.userData.pleine9||p.suit.geometry:null,h=p.worn?.heaume?.m.geometry,cle=(s?s.uuid:'x')+(h?h.uuid:'');if(p.pieces9?.cle===cle)return p.pieces9.L
 const L=[];if(s)for(const [os,f] of toursDe(s,true)){if(os<boned&&f.max>.02)L.push({o:p.bones[os],f,os,inv:new T.Matrix4(),k:1})}
 else (p.suitParts||[]).forEach((m,os)=>{const f=m.geometry.attributes.position.count?toursDe(m.geometry,false).get(0):null;if(f&&f.max>.02)L.push({o:p.bones[os],f,os,inv:new T.Matrix4(),k:1})})
 if(h){const f=toursDe(h,false).get(0);if(f)L.push({o:p.head,f,os:20,inv:new T.Matrix4(),k:1})}
 p.pieces9={cle,L};return L
}
const pointsDe=g=>moule(g,()=>{
 const P=g.attributes.position.array,D=g.attributes.dye,S=new Map(),mou=new Set([hue.cloth,hue.lining,hue.camp,hue.lin,hue.plumeA]);let bout=null
 for(let i=0;i<P.length/3;i++){
  const x=P[i*3],y=P[i*3+1],z=P[i*3+2];if(z>-.24||D&&mou.has(D.getX(i))&&hypot(x,y)>.06)continue
  if(!bout||z<bout[2])bout=[x,y,z];const k=Math.round(-z/.065);let s=S.get(k);if(!s)S.set(k,s=[[x,y,z],[x,y,z],[x,y,z],[x,y,z]])
  if(x<s[0][0])s[0]=[x,y,z];if(x>s[1][0])s[1]=[x,y,z];if(y<s[2][1])s[2]=[x,y,z];if(y>s[3][1])s[3]=[x,y,z]
 }
 const L=[];let long=.3;for(const [,s] of S){L.push(s[0],s[1]);if(s[3][1]-s[2][1]>.09)L.push(s[2],s[3]);if(max(s[1][0]-s[0][0],s[3][1]-s[2][1])>.088)long=max(long,-s[0][2],-s[1][2],-s[2][2],-s[3][2])}
 if(bout)L.push(bout);return {W:new Float32Array(L.flat()),n:L.length,long,bout:bout?-bout[2]:.3}
})
const tournee9={W:null,n:0,long:0,bout:0}
const armeDe=p=>{
 if(p.weapon==='hands'||!p.weapons?.[p.weapon])return null
 const o=pointsDe(p.weapons[p.weapon].children[0].geometry),W=typeof roule9==='function'?roule9(p,o.W):o.W;return W===o.W?o:Object.assign(tournee9,{W,n:o.n,long:o.long,bout:o.bout})
}
const longueur=w=>w==='hands'?0:pointsDe(a.weapons[w].children[0].geometry).long
{
 const manque=g=>g?.attributes?.position&&!moules.has(g)
 const suivante=()=>{for(const p of fighters){if(p.absent||p.light)continue
  const e=p.worn?.ecu?.m.geometry,h=p.worn?.heaume?.m.geometry,s=p.suit?.isSkinnedMesh?p.suit.geometry.userData.pleine9||p.suit.geometry:null,w=p.weapon!=='hands'&&p.weapons?.[p.weapon]?.children[0]?.geometry
  if(manque(e))return ()=>faceDe(e);if(manque(w))return ()=>pointsDe(w);if(manque(h))return ()=>toursDe(h,false);if(manque(s))return ()=>toursDe(s,true)}return null}
 touche.devancer=()=>{const f=suivante();f?.();return !!f}
 listeners.push(name=>{if(name==='draw'&&!roam?.active&&touche.vue&&!a.k&&!b.k&&!R.software&&figurines.pret&&!(typeof stage==='object'&&stage?.t<.12)&&suivante()&&(typeof aisance!=='object'||aisance.place(touche)))touche.devancer()})
}
let racine9=null
const cible9={q:null,ecu:null,leve:false,iE:new T.Matrix4(),L:[],hx:0,hy:0,hz:0},touche9={d:0,quoi:'',os:0,P:V(),N:V(),l:V(),i:0},ta=V(),tb=V(),tc=V(),qa=new T.Quaternion(),qb=new T.Quaternion(),qc=new T.Quaternion(),mat9=new T.Matrix4(),un9=V(1,1,1)
function cibler(q){
 const c=cible9;c.q=q;if(vif14.on){q.body.updateWorldMatrix(true,false);for(const l of q.legs)l.leg.updateWorldMatrix(false,false);q.shield.updateWorldMatrix(true,false)}else q.root.updateMatrixWorld(true);c.leve=q.block>.45&&q.guarding||q.agonie?.bloc>.45;c.ecu=q.shield.visible&&q.worn?.ecu?faceDe(q.worn.ecu.m.geometry):null;if(c.ecu)c.iE.copy(q.shield.matrixWorld).invert()
 c.L=piecesDe(q);const nu=q.outfit!=='armure';for(const o of c.L){if(o.o!==q.body)o.o.updateWorldMatrix(false,false);o.inv.copy(o.o.matrixWorld).invert();o.k=nu?.88:1;const e=o.o.matrixWorld.elements;o.sy=hypot(e[4],e[5],e[6])||1}
 entourer14(c.L)
}
let boules15=new Float64Array(0)
function entourer14(L){
 if(boules15.length<L.length*4)boules15=new Float64Array(L.length*4)
 for(let k=0;k<L.length;k++){
  const o=L[k],f=o.f,e=o.o.matrixWorld.elements,m=(f.y0+f.y1)/2,h=(f.y1-f.y0)/2+.001,r=f.max*o.k+.001,x=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],y=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],z=e[8]*e[8]+e[9]*e[9]+e[10]*e[10]
  const biais=abs(e[0]*e[4]+e[1]*e[5]+e[2]*e[6])+abs(e[0]*e[8]+e[1]*e[9]+e[2]*e[10])+abs(e[4]*e[8]+e[5]*e[9]+e[6]*e[10]),j=k*4
  boules15[j]=e[4]*m+e[12];boules15[j+1]=e[5]*m+e[13];boules15[j+2]=e[6]*m+e[14];boules15[j+3]=!vif14.on?1e9:biais<1e-3?r*r*max(x,z)+h*h*y+1e-4:2*(r*r*(x+z)+h*h*y)+1e-4}
}
function percer(W,n,H,Q,avecEcu,r=touche9){
 const c=cible9,q=c.q;r.d=-1;r.quoi='';let mx=0,my=0,mz=0;if(avecEcu&&c.ecu){ta.copy(racine9||H).applyMatrix4(c.iE);mx=ta.x;my=ta.y;mz=ta.z}
 for(let i=0;i<n;i++){
  tb.set(W[i*3],W[i*3+1],W[i*3+2]).applyQuaternion(Q).add(H);const dx=tb.x-q.x,dz=tb.z-q.z;if(dx*dx+dz*dz>1.7)continue
  if(avecEcu&&c.ecu){
   ta.copy(tb).applyMatrix4(c.iE);const f=lireFace(c.ecu,ta.x,ta.y),d=ta.z-f
   if(f<8&&d>0&&d<.8){const fm=min(-.02,f),k=(fm-mz)/(ta.z-mz);if(mz<fm&&k>=0&&k<=1&&lireFace(c.ecu,mx+(ta.x-mx)*k,my+(ta.y-my)*k)<8&&d-touche.ecu>r.d){r.d=d-touche.ecu;r.quoi='ecu';r.P.copy(tb);r.l.set(ta.x,ta.y,f);r.i=i}}
  }
  const X=tb.x,Y=tb.y,Z=tb.z,B=boules15
  for(let k=0,j=0;k<c.L.length;k++,j+=4){
   const ex=X-B[j],ey=Y-B[j+1],ez=Z-B[j+2];if(ex*ex+ey*ey+ez*ez>B[j+3])continue
   const o=c.L[k],f=o.f;ta.copy(tb).applyMatrix4(o.inv);if(ta.y<f.y0||ta.y>f.y1)continue;const m=hypot(ta.x,ta.z);if(m>f.max*o.k)continue
   const a9=Math.floor((atan2(ta.x,-ta.z)/tau+1)*TA)%TA,b9=min(TB-1,Math.floor((ta.y-f.y0)/(f.y1-f.y0+1e-6)*TB)),R9=f.r[b9*TA+a9]*o.k,d=min(R9-m,(ta.y-f.y0)*o.sy+.02,(f.y1-ta.y)*o.sy+.02)-touche.corps
   if(d>r.d){r.d=d;r.quoi='corps';r.os=o.os;r.P.copy(tb);r.l.set(ta.x*R9/(m||1),ta.y,ta.z*R9/(m||1));r.i=i}
  }
 }
 return r.d
}
const poing9=new Float32Array([0,0,-.15,.1,0,-.05,-.1,0,-.05,0,.1,-.05,0,-.1,-.05]),pied9b=new Float32Array([0,-.1,-.24,.09,-.09,-.17,-.09,-.09,-.17,0,-.12,.02,0,.05,-.2])
const debut9=p=>p.k==='kick'?.2:p.geste?gestes[p.geste].at[0]-.16:.29
function heurter(p,quoi,u,F){
 const w=p.weapon,ecu=quoi==='ecu',g=p.geste,bois=ecu&&boisDe(other(p))
 p.heurt={acte:p.act,quoi,u,t:0,
  tient:ecu?(w==='axe'&&bois?.11:w==='hammer'?.07:.032):(w==='axe'?.085:w==='hammer'?.09:w==='hands'?.03:.055),
  recul:g==='tourbillon'?.1:(ecu?.1:.065)*(w==='hammer'?.8:1)*(p.geste==='appuye'?.7:1),vite:ecu?.085:.12,doux:ecu?13:11,rend:false,fin:0}
 return p.heurt
}
const boisDe=p=>!/^ecu-(rayon|rose|noir)/.test(p.worn?.ecu?.key||'')
const tendu=u=>ease((u-.2)/.19)-ease((u-.49)/.29)
function instant9(p,h){
 if(p.k==='kick')return p.u>h.u&&tendu(p.u)>=tendu(h.u)-.001?h.u:p.u
 if(h.t<h.tient)return h.u
 const s=min(1,(h.t-h.tient)/h.vite);if(s<1||h.t-h.tient<h.vite)return h.u-h.recul*(1-(1-s)*(1-s))
 return 1
}
{const bouger=animate;animate=function(p,d){
 const h=p.heurt;if(!h||h.acte!==p.act||p.k!=='hit'&&p.k!=='kick'){if(h)p.heurt=null;bouger(p,d);pivoter(p,d);return}
 h.t+=d;const u=p.u,v=instant9(p,h),e=p.elan9;if(v===1&&!h.rend&&p.k==='hit'){h.rend=true;if(e){e.cle=null}}
 p.u=v;bouger(p,d);p.u=u;if(h.rend&&e&&!h.lent){h.lent=true;e.v=h.doux}pivoter(p,d)
}}
function pivoter(p,d){
 const o=p.pivot9;if(!o)return
 for(const fin=coupe14();d>.00001;){const h=min(fin,d);d-=h;o.vx+=(-o.x*240-o.vx*15)*h;o.x=clamp(o.x+o.vx*h,-.7,.7);o.vy+=(-o.y*240-o.vy*15)*h;o.y=clamp(o.y+o.vy*h,-.7,.7)}
 p.shield.rotation.x+=o.x;p.shield.rotation.y+=o.y;if(abs(o.x)+abs(o.y)+abs(o.vx)*.05+abs(o.vy)*.05<.002)p.pivot9=null
}
const main9=p=>p.hands[p.gaucher?0:1],replier=(p,H)=>{
 const m=main9(p);ta.copy(H);p.body.worldToLocal(ta);poseArm(m,ta.clone(),.8,p.outfit!=='armure')
}
const H9=V(),Q9=new T.Quaternion(),Hl=V(),Ql=new T.Quaternion(),Hs=V(),Qs=new T.Quaternion(),Hr=V(),Qr=new T.Quaternion()
function arreter(p,q){
 const frappe=p.k==='hit',pied=p.k==='kick';if(!frappe&&!pied){p.libre9=null;return}
 if(frappe&&p.libre9&&!p.libre9.H)p.libre9=null
 if(!touche.on||p.light||q.k==='fall'||q.k==='lutte'||q.air||p.air||evading(q)||abs(p.floor-q.floor)>1.1||dist(p,q)>4.3){p.libre9=null;return}
 cibler(q)
 if(pied){arreterPied(p,q);return}
 const arme=p.sword.visible?armeDe(p):null,h=p.heurt?.acte===p.act?p.heurt:null;if(!arme){arreterPoings(p,q,h);return}
 const hand=main9(p).hand,W=arme.W,n=arme.n;p.sword.updateWorldMatrix(true,false);H9.setFromMatrixPosition(hand.matrixWorld);p.sword.matrixWorld.decompose(ta,Q9,tb);p.root.matrixWorld.decompose(ta,Qr,tb);Qr.invert()
 if(cible9.ecu&&!cible9.leve)accrocher(p,q,W,n,H9,Q9)
 const avecEcu=!!cible9.ecu,x=percer(W,n,H9,Q9,avecEcu),l=p.libre9??={H:V(),Q:new T.Quaternion(),u:0,bon:false}
 if(x<=0){Hr.copy(H9);p.root.worldToLocal(Hr);l.H.copy(Hr);l.Q.copy(Qr).multiply(Q9);l.u=h?h.u:p.u;l.bon=true;return}
 const tape=p.u>debut9(p)
 let s=1,reste=1;if(l.bon){
  Hl.copy(l.H);p.root.localToWorld(Hl);p.root.getWorldQuaternion(Ql).multiply(l.Q)
  const essai=k=>{Hs.copy(H9).lerp(Hl,k);Qs.copy(Q9).slerp(Ql,k);return percer(W,n,Hs,Qs,avecEcu)}
  reste=essai(1);if(reste<=0){let bas=0,haut=1;for(let i=0;i<6;i++){const m=(bas+haut)/2;if(essai(m)>0)bas=m;else haut=m}s=haut;reste=essai(s)}
 }else{Hs.copy(H9);Qs.copy(Q9)}
 if(reste>0){
  const w=angle(p,q),bx=sin(w),bz=cos(w);let bas=0,haut=.7;ta.copy(Hs);const H0=ta.clone(),essai=k=>{Hs.set(H0.x+bx*k,H0.y-.12*k,H0.z+bz*k);return percer(W,n,Hs,Qs,avecEcu)}
  if(essai(haut)<=0){for(let i=0;i<6;i++){const m=(bas+haut)/2;if(essai(m)>0)bas=m;else haut=m}essai(haut)}
 }
 percer(W,n,H9,Q9,avecEcu)
 if(tape&&!h){const t9=heurter(p,touche9.quoi,l.bon?mix(p.u,l.u,s):p.u);t9.os=touche9.os;t9.l=touche9.l.clone();t9.P=touche9.P.clone();signal('touche',{p,q,quoi:touche9.quoi})}
 else if(h){(h.P??=V()).copy(touche9.P);(h.l??=V()).copy(touche9.l);h.os=touche9.os}
 if(Hs.distanceToSquared(H9)>1e-7)replier(p,Hs)
 hand.updateWorldMatrix(true,false);p.sword.quaternion.copy(hand.getWorldQuaternion(qa).invert()).multiply(Qs);p.lame?.set(0,0,-1).applyQuaternion(Qs)
 const e=p.elan9;if(e){e.q.copy(p.sword.quaternion);const i=p.gaucher?9:12,v=hand.position;e.fin[i]=v.x;e.fin[i+1]=v.y;e.fin[i+2]=v.z}
 if(!R.software&&figurines.pret)tenir(p,0)
}
function accrocher(p,q,W,n,H,Q){
 const c=cible9;enfonce9(W,n,H,Q);if(touche9.d<=0)return
 const w=angle(p,q),G=q.hands.find(m=>m.hand===q.shield.parent);if(!G)return
 const av=p.libre9?.bon,vx=tc.set(0,0,0);if(av){Hl.copy(p.libre9.H);p.root.localToWorld(Hl);p.root.getWorldQuaternion(Ql).multiply(p.libre9.Q);const i=touche9.i*3;vx.set(W[i],W[i+1],W[i+2]).applyQuaternion(Ql).add(Hl).sub(touche9.P).negate()}
 vx.y*=.3;if(vx.lengthSq()<1e-5)vx.set(-sin(w),0,-cos(w));vx.normalize();vx.x-=.35*sin(w);vx.z-=.35*cos(w);vx.normalize()
 const E0=c.iE.clone(),essai=k=>{c.iE.copy(E0).multiply(mat9.makeTranslation(-vx.x*k,-vx.y*k,-vx.z*k));enfonce9(W,n,H,Q);return touche9.d};const P0=touche9.P.clone(),l0=touche9.l.clone()
 let bas=0,haut=touche.jeu;if(essai(haut)>0);else for(let i=0;i<5;i++){const m=(bas+haut)/2;if(essai(m)>0)bas=m;else haut=m}
 const e=q.accroc9;if(!e||e.acte!==p.act){q.accroc9={acte:p.act,x:0};const F=poidsDe(p,'hit');fight.accroc?.(p,q,P0,l0,F);(q.pivot9??={x:0,y:0,vx:0,vy:0}).vy+=9*F*clamp(l0.x*3,-1,1);q.pivot9.vx-=7*F*clamp(l0.y*3,-1,1)}
 G.hand.getWorldPosition(ta).addScaledVector(vx,haut);q.body.worldToLocal(ta);const t9=ta.clone(),o=q.choc?.brasG;poseArm(G,t9,.4,q.outfit!=='armure');q.shield.updateWorldMatrix(true,true);c.iE.copy(q.shield.matrixWorld).invert()
 if(q.elan9){const i=q.gaucher?12:9,v=G.hand.position;q.elan9.fin[i]=v.x;q.elan9.fin[i+1]=v.y;q.elan9.fin[i+2]=v.z}
 if(o&&haut>q.accroc9.x){tb.copy(vx).transformDirection(mat9.copy(q.body.matrixWorld).invert());const k=(haut-q.accroc9.x)*9;pousser(o,tb.x*k,tb.y*k,tb.z*k);q.accroc9.x=haut}
 if(!R.software&&figurines.pret)tenir(q,0)
}
function enfonce9(W,n,H,Q){
 const c=cible9,r=touche9;r.d=-1;ta.copy(H).applyMatrix4(c.iE);const mx=ta.x,my=ta.y,mz=ta.z
 for(let i=0;i<n;i++){
  tb.set(W[i*3],W[i*3+1],W[i*3+2]).applyQuaternion(Q).add(H);ta.copy(tb).applyMatrix4(c.iE);const f=lireFace(c.ecu,ta.x,ta.y),d=ta.z-f;if(f>8||d<=0||d>.8)continue
  const fm=min(-.02,f),k=(fm-mz)/(ta.z-mz);if(mz>=fm||k<0||k>1||lireFace(c.ecu,mx+(ta.x-mx)*k,my+(ta.y-my)*k)>8)continue
  if(d-touche.ecu>r.d){r.d=d-touche.ecu;r.P.copy(tb);r.l.set(ta.x,ta.y,f);r.i=i}
 }
 return r.d
}
const epaule9=V()
function arreterPoings(p,q,h){
 const w=angle(p,q);let marque=false;p.root.getWorldQuaternion(Qs)
 for(const m of p.hands){
  if(m.perdu)continue;m.hand.getWorldPosition(H9);racine9=m.shoulder.getWorldPosition(epaule9);const x=percer(poing9,5,H9,Qs,!!cible9.ecu);if(x<=0){racine9=null;continue}
  if(!marque&&!h&&p.u>debut9(p)){marque=true;const t9=heurter(p,touche9.quoi,p.u);t9.P=touche9.P.clone();t9.l=touche9.l.clone();t9.os=touche9.os;signal('touche',{p,q,quoi:touche9.quoi})}
  let bas=0,haut=.6;const H0=H9.clone(),essai=k=>{Hs.set(H0.x+sin(w)*k,H0.y,H0.z+cos(w)*k);return percer(poing9,5,Hs,Qs,!!cible9.ecu)}
  if(essai(haut)<=0)for(let i=0;i<5;i++){const k=(bas+haut)/2;if(essai(k)>0)bas=k;else haut=k}essai(haut);racine9=null;ta.copy(Hs);p.body.worldToLocal(ta);poseArm(m,ta.clone(),.8,p.outfit!=='armure')
 }
}
function arreterPied(p,q){
 const l=p.legs[1],h=p.heurt?.acte===p.act?p.heurt:null;l.foot.getWorldPosition(H9);p.root.getWorldQuaternion(Qs);racine9=l.leg.getWorldPosition(epaule9);const x=percer(pied9b,5,H9,Qs,!!cible9.ecu),lib=p.libre9??={u:0,bon:false};racine9=null
 if(x<=0){if(!h){lib.u=p.u;lib.bon=true;lib.x=x}return}
 if(!h&&p.u>.2&&p.u<.5){const t9=heurter(p,touche9.quoi,lib.bon?max(.2,lib.u):p.u);t9.P=touche9.P.clone();t9.l=touche9.l.clone();t9.os=touche9.os;signal('touche',{p,q,quoi:touche9.quoi})}
 else if(h){const w=angle(p,q),k=min(.3,x+touche.ecu);p.rig.position.z+=k*cos(w-p.h)}
}
listeners.push((name,e)=>{
 if(name==='tick'&&!roam?.active){if(touche.vue){if(melee.actif)melee.arreter(arreter);else{arreter(a,b);arreter(b,a)}}for(const p of fighters)if(p.accroc9&&other(p).act!==p.accroc9.acte)p.accroc9=null}
 else if(name==='round'||name==='town')for(const p of fighters)p.heurt=p.libre9=p.accroc9=p.pivot9=p.pousse9=null
})

function presDe(p,q){
 const A=q.sword.visible&&armeDe(q);if(!A||q.k!=='hit')return null
 let best=null,d=1.1;q.sword.updateWorldMatrix(true,false);for(let i=0;i<A.n;i++){tb.set(A.W[i*3],A.W[i*3+1],A.W[i*3+2]).applyMatrix4(q.sword.matrixWorld);const y=tb.y-p.floor,m=hypot(tb.x-p.x,tb.z-p.z);if(y>.15&&y<2.2&&m<d){d=m;(best??=V()).copy(tb)}}
 if(best&&d>.4){const k=.4/d;best.x=mix(p.x,best.x,k);best.z=mix(p.z,best.z,k)}return best
}
const inv9e=new T.Matrix4(),td=V()
function bordEcu9(p,q){
 const A=q.sword.visible&&q.k==='hit'&&armeDe(q),F=p.worn?.ecu?faceDe(p.worn.ecu.m.geometry):null;if(!A||!F)return null
 q.sword.updateWorldMatrix(true,false);p.shield.updateWorldMatrix(true,false);inv9e.copy(p.shield.matrixWorld).invert();let d=.75,vu=false
 for(let i=0;i<A.n;i++){
  ta.set(A.W[i*3],A.W[i*3+1],A.W[i*3+2]).applyMatrix4(q.sword.matrixWorld).applyMatrix4(inv9e)
  for(let k=1;k>0;k-=.04){const f=lireFace(F,ta.x*k,ta.y*k);if(f>8)continue;const m=hypot(ta.x*(1-k),ta.y*(1-k),ta.z-f);if(m<d){d=m;vu=true;td.set(ta.x*k,ta.y*k,f-.03)}break}
 }
 return vu?p.shield.localToWorld(td):null
}
function pointTouche(p,q,kind,spot){
 const h=q.heurt;if(h&&h.acte===q.act&&h.P&&h.P.distanceTo(tc.set(p.x,p.floor+1.1,p.z))<1.5)return h.P
 if(!spot&&p.shield.visible&&hasShield(p))return kind==='hit'&&bordEcu9(p,q)||p.shield.localToWorld(tc.set(0,0,-.12))
 const pres=kind==='hit'?presDe(p,q):null;if(pres&&abs(pres.y-p.floor-(spot?.y??1.2))<.6)return pres
 const w=angle(p,q),y=kind==='kick'?1:spot?.y??1.2;return tc.set(p.x-.36*sin(w),p.floor+y,p.z-.36*cos(w))
}
fight.eclat=(p,q,kind,h,spot=null)=>{
 if(!touche.on||kind==='rush'||kind==='shove'||kind==='onde'||kind==='slam'||kind==='barrel')return false
 const P=pointTouche(p,q,kind,spot),F=poidsDe(q,kind),fx=spot?spot.fx:'block',ici={x:P.x-.36*sin(h),z:P.z-.36*cos(h),floor:P.y-1.26};(p.touche9??=V()).copy(P);p.toucheA=t
 if(fx==='mild'&&!R.software&&typeof fumees==='object'&&fumees.chair){fumees.chair(P.x,P.y,P.z,h,{f:F,tete:spot.z==='tete'});return true}
 if(R.software||typeof fumees!=='object'||!fumees.etincelles||fx!=='block'){burst(ici,h,fx);return true}
 const bois=!spot&&hasShield(p)&&boisDe(p),fer=kind!=='kick'&&q.weapon!=='hands',y=P.y
 fumees.eclair(P.x,y,P.z,(fer?.3:.2)+.2*F,.13);if(fer)fumees.etincelles(P.x,y,P.z,h+PI,{n:Math.round((bois?5:9)+7*F),v:2.6+2*F,taille:.015+.006*F,ouvert:4.4})
 if(bois&&(F>.5||kind==='kick'))fumees.eclats(P.x,y,P.z,h+PI,{n:Math.round(2+7*F*(q.weapon==='axe'?1.5:1)),v:1.3+1.1*F,taille:.035+.02*F,ouvert:3.6,sol:y-p.floor})
 return true
}
const glisser9=(p,h,metres)=>{if(autre33(p)||p.k==='fall'||p.air)return;const o=p.pousse9;if(o&&o.v>.2){const x=sin(o.h)*o.v+sin(h)*metres*9,z=cos(o.h)*o.v+cos(h)*metres*9;p.pousse9={h:atan2(x,z),v:min(1.5,hypot(x,z))}}else p.pousse9={h,v:metres*9}}
const glissades9=()=>{for(const p of fighters){const o=p.pousse9;if(!o)continue;if(p.air||p.k==='fall'||p.k==='hold'||p.k==='held'){p.pousse9=null;continue}move(p,o.h,o.v*pas99);o.v*=Math.exp(-9*pas99);if(o.v<.05)p.pousse9=null}}
{const separer=contacts;contacts=function(){glissades9();separer()}}
let pas99=1/90;{const avant=step;step=function(d){pas99=d;avant(d)}}
listeners.push((name,e)=>{
 if(!touche.on||name!=='guard'&&name!=='hit'&&name!=='parry')return
 if(name==='parry'){const {p,q}=e;glisser9(q,angle(q,p)+PI,.26);return}
 const {p,q,h,kind}=e;if(kind==='onde'||kind==='rush'||kind==='shove'||kind==='slam'||kind==='barrel'||kind==='lutte'||kind==='sol')return
 if(q.k==='hit'&&kind==='hit'&&q.heurt?.acte!==q.act){const o=heurter(q,name==='guard'?'ecu':'corps',q.u);if(p.touche9&&p.toucheA===t)o.P=p.touche9.clone()}
 const F=poidsDe(q,kind),c=p.choc,d=q.choc,l=q.heurt?.acte===q.act?q.heurt.l:null
 if(d){const m=q.gaucher?d.brasG:d.brasD;pousser(m,.6*F,.8*F,2.1*F);pousser(d.buste,.8*F,(q.second?1:-1)*1.3*F,0);pousser(d.tete,1.1*F,0,.5*F)}
 if(name==='guard'){
  glisser9(p,h,.035+.085*F);glisser9(q,h+PI,.03+.05*F);hitStop=max(hitStop,.022+.02*F)
  if(c){pousser(c.brasG,.5*F,.5*F,2.6*F);pousser(c.buste,1.6*F,1.5*F,.4*F);pousser(c.bassin,0,-.5*F,.4*F);pousser(c.tete,-1.4*F,0,0)}
  if(l&&q.heurt.quoi==='ecu'){const o=p.pivot9??={x:0,y:0,vx:0,vy:0};o.vy+=11*F*clamp(l.x*2.4,-1,1);o.vx-=9*F*clamp(l.y*2.4,-1,1)}
  if(typeof jolt==='function')jolt(h,.22+.42*F)
 }else if(p.k!=='fall')glisser9(q,h+PI,.02+.03*F)
})
fight.accroc=(p,q,P,l,F)=>{if(R.software||typeof fumees!=='object'||!fumees.etincelles)return;const h=angle(p,q);fumees.etincelles(P.x,P.y,P.z,h,{n:Math.round(3+4*F),v:2.2,taille:.013,ouvert:2.6});fight.remue?.(boisDe(q)?'gratte':'racle',p)||foley(boisDe(q)?900:2600,boisDe(q)?260:900,.06,.1)}

const ploie={hammer:{d:.66,pas:1.25,plie:1},axe:{d:.5,pas:.8,plie:.6},brise:1.4,double:3,bout:28}
const lourd9=(q,kind)=>kind==='hit'&&q.k==='hit'&&q.geste==='appuye'&&!!ploie[q.weapon]
const raisonDeTomber=(p,spot,h)=>cos(p.h-h)>.25?'dos':spot?.z==='tete'&&spot.nu?'tete':t-(p.brise9??-99)<ploie.brise?'garde':p.hp<=ploie.bout||p.tenue<.2?'souffle':p.corps?.jambe?'jambe':t-(p.gros9??-99)<ploie.double?'double':''
fight.chancele=(p,q,kind,spot,h)=>{
 if(!touche.on||!lourd9(q,kind))return undefined
 const r=raisonDeTomber(p,spot,h);p.gros9=t;p.chute8=r;p.ploie9=r?null:{arme:q.weapon,force:.8+.45*(q.charge||0),sens:q.cote||1};if(!r)p.balance=min(p.balance,2.6);return !!r
}
fight.recule=(p,q,kind)=>{
 const o=p.ploie9;if(!o||!lourd9(q,kind)||p.k!=='hurt')return ''
 const m=ploie[o.arme];p.d=m.d;p.force=2*m.pas*o.force/m.d;o.trace=0;return p===a?'Repoussé !':'Il recule !'
}
{
 const ploye=p=>p.ploie9&&p.k==='hurt'?p.ploie9:null,cloche=(u,a,b,c,d)=>ease((u-a)/(b-a))-ease((u-c)/(d-c))
 const corps4=fight.corps;fight.corps=(p,d)=>{
  const o=corps4?.(p,d),s=ploye(p);if(!o||!s)return o
  const u=p.u,m=ploie[s.arme].plie*min(1.15,s.force),f=cloche(u,0,.13,.34,.78),r=cloche(u,.5,.72,.8,1)
  o.rx-=(1.02*f-.2*r)*m;o.pz+=.17*f*m;o.py-=.13*f*m;o.tx+=(.2*f-.3*r)*m;o.tz+=.16*sin(t*17)*f*m;o.rz+=.12*sin(t*13)*cloche(u,.12,.3,.6,.95)*m;o.ry+=s.sens*.3*f*m;return o
 }
 const bras4=fight.bras;fight.bras=(p,A,B)=>{
  bras4?.(p,A,B);const s=ploye(p);if(!s)return
  const u=p.u,m=ploie[s.arme].plie,f=cloche(u,0,.1,.3,.62),bat=cloche(u,.14,.3,.66,.96),w=t*21;A.z-=.36*f*m;B.z-=.34*f*m;A.y-=.05*f;B.y-=.02*f
  A.x-=.2*bat*m;A.y+=(.2+.26*sin(w))*bat*m;A.z+=.2*cos(w)*bat*m;B.x+=.2*bat*m;B.y+=(.22-.26*sin(w+.6))*bat*m;B.z+=.2*cos(w+.6)*bat*m
 }
 const pieds4=fight.pieds;fight.pieds=p=>{const s=ploye(p);return s&&p.u<.8?[-.09,-.3,.09,.12]:pieds4?.(p)||null}
 listeners.push((name,e)=>{
  if(name==='break')e.p.brise9=t
  else if(name==='round'||name==='town')for(const p of fighters)p.ploie9=p.gros9=p.brise9=null
  else if(name==='tick')for(const p of fighters){
   const s=p.ploie9;if(!s)continue;if(p.k!=='hurt'){p.ploie9=null;continue}if(p.u>.66||p.air)continue
   for(const l of p.legs){l.swing=null;l.px=mix(l.px,l.homeX,min(1,e.d*24));l.pz=mix(l.pz,l.homeZ,min(1,e.d*24))}
   s.trace-=e.d;if(s.trace>0)continue;s.trace=.035
   for(const l of p.legs){if(typeof mark==='function')mark(l.px,l.pz,p.dir,.17,.42);if(!R.software&&typeof fumees==='object')fumees.poussiere?.(l.px,p.floor,l.pz,{n:2,h:p.dir+PI,ouvert:1.6,v:1.5,taille:.3,force:.42,vie:.7,haut:.5})}
  }
 })
}
//@@
