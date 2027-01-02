// Les Heaumes : 11 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ nettete.js
'use strict'
const nettete={on:false,L:0,H:0,l:0,h:0,force:2.6,plafond:1.25,livrees:0,refus:'',brut:false,tenue:0}
nettete.veut=()=>{try{const q=new URLSearchParams(location.search).get('net');if(q==='0'||q==='1')return q==='1'}catch{}return !/Android/.test(globalThis.navigator?.userAgent||'')}
nettete.sommet=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`
nettete.image=`#version 300 es
precision highp float;precision highp int;
uniform mediump sampler2D uImage;uniform vec4 uPas;uniform ivec2 uBord;uniform float uForce;out mediump vec4 sortie;
#define P(x,y) texelFetch(uImage,clamp(o+ivec2(x,y),ivec2(0),uBord),0).rgb
float lum(mediump vec3 c){return c.g+.5*(c.r+c.b);}
// Une croix de cinq points : d'où vient la pente, et combien elle est franche.
//    a
//  b c e
//    f
void croix(inout vec2 d,inout float n,float p,float a,float b,float c,float e,float f){
 float x=e-b,y=f-a,lx=max(abs(e-c),abs(c-b)),ly=max(abs(f-c),abs(c-a));d+=vec2(x,y)*p;
 lx=min(1.,abs(x)/max(lx,1e-5));ly=min(1.,abs(y)/max(ly,1e-5));n+=(lx*lx+ly*ly)*p;}
void touche(inout mediump vec3 s,inout float w,vec2 q,vec2 d,vec2 e,float l,float k,mediump vec3 c){
 vec2 v=vec2(dot(q,d),dot(q,vec2(-d.y,d.x)))*e;float r=min(dot(v,v),k),a=.4*r-1.,b=l*r-1.;a=1.5625*a*a-.5625;a*=b*b;s+=c*a;w+=a;}
void main(){
 vec2 z=gl_FragCoord.xy*uPas.xy-.5,u=fract(z);ivec2 o=ivec2(floor(z));
 mediump vec3 f=P(0,0),g=P(1,0),j=P(0,1),k=P(1,1),bas=min(min(f,g),min(j,k)),haut=max(max(f,g),max(j,k)),ecart=haut-bas,fondu=mix(mix(f,g,u.x),mix(j,k,u.x),u.y);
 if(uForce<0.||max(ecart.r,max(ecart.g,ecart.b))<.0125){sortie=vec4(fondu,1.);return;} // un aplat : le fondu suffit, au point près
 mediump vec3 b=P(0,-1),c=P(1,-1),e=P(-1,0),h=P(2,0),i=P(-1,1),l=P(2,1),n=P(0,2),m=P(1,2);
 float B=lum(b),C=lum(c),E=lum(e),F=lum(f),G=lum(g),H=lum(h),I=lum(i),J=lum(j),K=lum(k),L=lum(l),N=lum(n),M=lum(m),s=0.;vec2 d=vec2(0.);
 croix(d,s,(1.-u.x)*(1.-u.y),B,E,F,G,J);croix(d,s,u.x*(1.-u.y),C,F,G,H,K);croix(d,s,(1.-u.x)*u.y,F,I,J,K,N);croix(d,s,u.x*u.y,G,J,K,L,M);
 float r=dot(d,d);d=r<3e-5?vec2(1.,0.):d*inversesqrt(r);s*=.5;s*=s;
 vec2 A=abs(d),t=vec2(1.+(1./max(A.x,A.y)-1.)*s,1.-.5*s);float lobe=.5-.29*s,fin=1./lobe,w=0.;mediump vec3 q=vec3(0.);
 touche(q,w,vec2(0.,-1.)-u,d,t,lobe,fin,b);touche(q,w,vec2(1.,-1.)-u,d,t,lobe,fin,c);touche(q,w,vec2(-1.,1.)-u,d,t,lobe,fin,i);touche(q,w,vec2(0.,1.)-u,d,t,lobe,fin,j);
 touche(q,w,-u,d,t,lobe,fin,f);touche(q,w,vec2(-1.,0.)-u,d,t,lobe,fin,e);touche(q,w,vec2(1.,1.)-u,d,t,lobe,fin,k);touche(q,w,vec2(2.,1.)-u,d,t,lobe,fin,l);
 touche(q,w,vec2(2.,0.)-u,d,t,lobe,fin,h);touche(q,w,vec2(1.,0.)-u,d,t,lobe,fin,g);touche(q,w,vec2(1.,2.)-u,d,t,lobe,fin,m);touche(q,w,vec2(0.,2.)-u,d,t,lobe,fin,n);
 q=clamp(q/w,bas,haut);q=clamp(q+(q-fondu)*uForce,bas-ecart*.22,haut+ecart*.22);sortie=vec4(q,1.);
}`
nettete.simple=`#version 300 es
precision highp float;uniform mediump sampler2D uImage;out mediump vec4 sortie;void main(){sortie=vec4(texelFetch(uImage,ivec2(gl_FragCoord.xy),0).rgb,1.);}`
nettete.tiroir=`layout(std140) uniform Net29{highp vec4 net29v;};
highp vec4 net29(highp sampler2D s,highp vec2 u){return texture(s,u,net29v.x);}
highp vec4 net29(highp sampler2D s,highp vec2 u,highp float b){return texture(s,u,b+net29v.x);}
highp vec4 net29(highp sampler2DArray s,highp vec3 u){return texture(s,u,net29v.x);}
highp vec4 net29(highp samplerCube s,highp vec3 u){return texture(s,u);}
highp float net29(highp sampler2DShadow s,highp vec3 u){return texture(s,u);}
highp vec4 net29g(highp sampler2D s,highp vec2 u,highp vec2 x,highp vec2 y){return textureGrad(s,u,x*net29v.y,y*net29v.y);}
highp vec4 net29g(highp sampler2DArray s,highp vec3 u,highp vec2 x,highp vec2 y){return textureGrad(s,u,x*net29v.y,y*net29v.y);}
`
nettete.grain=.6
nettete.matiere=s=>{const m='#define textureCubeGradEXT textureGrad\n',i=s.indexOf(m);if(i<0||!/\btexture(2D|Grad)?\(/.test(s))return s;const j=i+m.length;return s.slice(0,j)+nettete.tiroir+s.slice(j).replace(/\btexture(2D)?\(/g,'net29(').replace(/\btextureGrad\(/g,'net29g(')}
nettete.poser=(c,g)=>{
 const N=nettete,Q=typeof WebGL2RenderingContext==='undefined'?null:WebGL2RenderingContext.prototype,D=k=>{for(let o=c;o;o=Object.getPrototypeOf(o)){const d=Object.getOwnPropertyDescriptor(o,k);if(d?.set)return d}return null},dl=D('width'),dh=D('height')
 if(!Q||!(g instanceof WebGL2RenderingContext)||!dl||!dh){N.refus='carte';return false}
 const lier=Q.bindFramebuffer,tas=Q.bindVertexArray,traits=Q.drawBuffers,prise=31;let grand=null,lisse=null,couleur=null,fond=null,image=null,coin=null,deux=null,un=null,casier=null,la=0,ha=0
 const programme=src=>{const p=g.createProgram();for(const [k,s] of [[g.VERTEX_SHADER,N.sommet],[g.FRAGMENT_SHADER,src]]){const q=g.createShader(k);g.shaderSource(q,s);g.compileShader(q);g.attachShader(p,q);g.deleteShader(q)}g.bindAttribLocation(p,0,'p');g.linkProgram(p);return p}
 const batir=()=>{
  grand=g.createFramebuffer();lisse=g.createFramebuffer();couleur=g.createRenderbuffer();fond=g.createRenderbuffer();image=g.createTexture();la=ha=0;r9=-1
  deux={p:programme(N.image)};un={p:programme(N.simple)};coin=g.createVertexArray()
  const b=g.createBuffer();tas.call(g,coin);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);tas.call(g,null);g.bindBuffer(g.ARRAY_BUFFER,null)
  casier=g.createBuffer();g.bindBufferBase(g.UNIFORM_BUFFER,0,casier);g.bufferData(g.UNIFORM_BUFFER,new Float32Array([0,1,0,0]),g.DYNAMIC_DRAW)
  if(!N.l){N.l=dl.get.call(c);N.h=dh.get.call(c)}reserver()
  lier.call(g,g.FRAMEBUFFER,lisse);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,image,0);const bon=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE
  lier.call(g,g.FRAMEBUFFER,grand);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,couleur);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,fond)
  return bon&&g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE}
 const reserver=()=>{const l0=max29(1,N.l),h0=max29(1,N.h);if(!grand)return;const l=max29(l0,Math.floor((N.L||0)*N.tenue)),h=max29(h0,Math.floor((N.H||0)*N.tenue));if(l0<=la&&h0<=ha&&la*ha<=1.02*l*h){piquer();return}la=l;ha=h;const n=Math.min(4,g.getParameter(g.MAX_SAMPLES)||0),avant=g.getParameter(g.ACTIVE_TEXTURE)
  for(const [q,f] of [[couleur,g.RGBA8],[fond,g.DEPTH_COMPONENT24]]){g.bindRenderbuffer(g.RENDERBUFFER,q);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,f,l,h)}g.bindRenderbuffer(g.RENDERBUFFER,null)
  g.activeTexture(g.TEXTURE0+prise);const t0=g.getParameter(g.TEXTURE_BINDING_2D);g.bindTexture(g.TEXTURE_2D,image);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,l,h,0,g.RGBA,g.UNSIGNED_BYTE,null)
  for(const [k,v] of [['MIN_FILTER',g.NEAREST],['MAG_FILTER',g.NEAREST],['WRAP_S',g.CLAMP_TO_EDGE],['WRAP_T',g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,g['TEXTURE_'+k],v)
  g.bindTexture(g.TEXTURE_2D,t0);g.activeTexture(avant);piquer()}
 const quatre=new Float32Array(4);let r9=-1;const piquer=()=>{const r=N.L?Math.min(1,N.l/N.L):1;if(!casier||r===r9)return;r9=r;quatre[0]=Math.log2(r)*N.grain;quatre[1]=Math.pow(r,N.grain);g.bindBuffer(g.UNIFORM_BUFFER,casier);g.bufferSubData(g.UNIFORM_BUFFER,0,quatre)}
 N.piquer=()=>{r9=-1;piquer()}
 const max29=Math.max
 let pret=false;try{for(let i=0;i<9&&g.getError();i++);pret=batir()&&!g.getError()}catch(e){N.refus=String(e)}
 if(!pret){N.refus||='cadre';lier.call(g,g.FRAMEBUFFER,null);return false}
 let prise9=g.TEXTURE0;const brancher=Q.activeTexture;g.activeTexture=u=>{prise9=u;brancher.call(g,u)}
 const source=Q.shaderSource;g.shaderSource=(q,s)=>source.call(g,q,N.matiere(s));g.bindFramebuffer=(t,f)=>lier.call(g,t,f||grand);g.drawBuffers=L=>traits.call(g,L.length===1&&L[0]===g.BACK?[g.COLOR_ATTACHMENT0]:L)
 Object.defineProperty(c,'width',{configurable:true,get:()=>N.l,set:v=>{v=Math.max(1,v|0);if(N.attente&&v!==N.l)N.montrer(N.R);N.l=v}});Object.defineProperty(c,'height',{configurable:true,get:()=>N.h,set:v=>{v=Math.max(1,v|0);if(N.attente&&v!==N.h)N.montrer(N.R);N.h=v;reserver()}})
 c.addEventListener?.('webglcontextlost',()=>{N.attente=false})
 c.addEventListener?.('webglcontextrestored',()=>{prise9=g.TEXTURE0;try{N.on=batir()}catch{N.on=false}})
 N.toile=(L,H)=>{L=Math.max(1,Math.floor(L));H=Math.max(1,Math.floor(H));if(N.L===L&&N.H===H)return;N.attente=false;N.L=L;N.H=H;dl.set.call(c,L);dh.set.call(c,H);piquer()}
 const resoudre=(x,y,l,h)=>{lier.call(g,g.READ_FRAMEBUFFER,grand);lier.call(g,g.DRAW_FRAMEBUFFER,lisse);g.blitFramebuffer(x,y,x+l,y+h,x,y,x+l,y+h,g.COLOR_BUFFER_BIT,g.NEAREST)}
 const vue=new T.Vector4(),avant=new T.Vector4(),plein=[g.DEPTH_ATTACHMENT],page=[g.DEPTH]
 const fiche=q=>{if(q.u)return q;const u=k=>g.getUniformLocation(q.p,k);q.u={pas:u('uPas'),bord:u('uBord'),force:u('uForce')};g.uniform1i(u('uImage'),prise);return q}
 N.attente=false
 N.finir=R=>{
  if(!N.on||!N.L||g.isContextLost())return false;const f0=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING);R.state.setScissorTest(false)
  lier.call(g,g.READ_FRAMEBUFFER,grand);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,plein);resoudre(0,0,N.l,N.h);lier.call(g,g.FRAMEBUFFER,f0);return N.attente=true}
 N.montrer=R=>{
  N.attente=false;if(!N.on||!N.L||g.isContextLost())return;const S=R.state,meme=N.l===N.L&&N.h===N.H,q=meme?un:deux,f0=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING)
  S.setScissorTest(false);S.setBlending(0);S.disable(g.CULL_FACE);S.buffers.color.setMask(true)
  lier.call(g,g.FRAMEBUFFER,null);const p0=g.getParameter(g.CURRENT_PROGRAM),v0=g.getParameter(g.VERTEX_ARRAY_BINDING)
  S.viewport(vue.set(0,0,N.L,N.H));g.useProgram(q.p);fiche(q)
  if(!meme){const r=N.l/N.L,k=N.brut?-1:Math.min(N.plafond,Math.max(0,(1-r)*N.force));if(q.l!==N.l||q.h!==N.h||q.L!==N.L||q.H!==N.H||q.k!==k){Object.assign(q,{l:N.l,h:N.h,L:N.L,H:N.H,k});g.uniform4f(q.u.pas,r,N.h/N.H,0,0);g.uniform2i(q.u.bord,N.l-1,N.h-1);g.uniform1f(q.u.force,k)}}
  const a0=prise9;g.activeTexture(g.TEXTURE0+prise);const t0=g.getParameter(g.TEXTURE_BINDING_2D);g.bindTexture(g.TEXTURE_2D,image)
  tas.call(g,coin);g.drawArrays(g.TRIANGLES,0,3);tas.call(g,v0);g.bindTexture(g.TEXTURE_2D,t0);g.activeTexture(a0);g.useProgram(p0);g.invalidateFramebuffer(g.FRAMEBUFFER,page);lier.call(g,g.FRAMEBUFFER,f0);S.viewport(R.getCurrentViewport(avant));N.livrees++}
 N.livrer=R=>{if(N.finir(R))N.montrer(R)}
 let papier=null,encre=null;N.copier=(x,y,l,h,faire)=>{if(N.attente)N.montrer(N.R);const f0=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING);N.R?.state.setScissorTest(false);resoudre(x,y,l,h);lier.call(g,g.READ_FRAMEBUFFER,lisse);lier.call(g,g.DRAW_FRAMEBUFFER,f0);try{return faire()}finally{lier.call(g,g.FRAMEBUFFER,f0)}}
 N.lire=(x,y,l,h,B)=>{N.copier(x,y,l,h,()=>g.readPixels(x,y,l,h,g.RGBA,g.UNSIGNED_BYTE,B));return B}
 N.tirage=(l,h=l)=>{l=Math.min(N.l,Math.round(l));h=Math.min(N.h,Math.round(h));papier??=document.createElement('canvas');if(papier.width!==l||papier.height!==h){papier.width=l;papier.height=h;encre=null}
  const x=encre??=papier.getContext('2d',{willReadFrequently:true}),B=N.lire(0,0,l,h,new Uint8Array(l*h*4)),I=x.createImageData(l,h),d=I.data,n=l*4;for(let y=0;y<h;y++)d.set(B.subarray((h-1-y)*n,(h-y)*n),y*n);for(let i=3;i<d.length;i+=4)d[i]=255;x.putImageData(I,0,0);return [papier,0,0]}
 return N.on=true}
nettete.livrer=nettete.toile=nettete.montrer=()=>{};nettete.finir=()=>false;nettete.attente=false;nettete.tirage=(l,h=l)=>[R.domElement,0,R.domElement.height-Math.round(h)];nettete.lire=(x,y,l,h,B)=>{R.getContext().readPixels(x,y,l,h,6408,5121,B);return B};nettete.copier=(x,y,l,h,faire)=>faire()
//@@ render.js
'use strict'
const $=s=>document.querySelector(s),T=THREE,C=$('canvas')
const {PI,sin,cos,min,max,hypot,atan2,abs,sqrt}=Math,tau=2*PI
const clamp=(v,l=0,h=1)=>max(l,min(h,v)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const angleDiff=(a,b)=>atan2(sin(a-b),cos(a-b)),V=(x,y,z)=>new T.Vector3(x,y,z),up=V(0,1,0)
const peintes29=new Set()
{const d=T.Texture&&Object.getOwnPropertyDescriptor(T.Texture.prototype,'needsUpdate');if(d?.set&&typeof WeakRef==='function')Object.defineProperty(T.Texture.prototype,'needsUpdate',{configurable:true,set(v){d.set.call(this,v);if(v===true&&!this.notee29&&this.image?.getContext){this.notee29=true;peintes29.add(new WeakRef(this))}}})}
const world=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.075,100),land=new T.Group()
world.add(land)
const R=renderer(C)
const patience28={on:true,tenu:false,retenus:0,attentes:new Map(),ici:()=>false,poser(R9,g,FINI){
 const A=this,lire=g.getProgramParameter.bind(g),direct=R9.renderBufferDirect,PLUS_TARD={};let guet=false
 g.getProgramParameter=(p,x)=>{if(guet&&x===g.ACTIVE_UNIFORMS){let q=A.attentes.get(p);if(!q)A.attentes.set(p,q={n:0,i:-1});const i=R9.info.render.frame,neuve=q.i!==i;if(neuve){q.i=i;q.n++}
   if(q.n<90&&(!neuve||q.n%2||!lire(p,FINI)))throw PLUS_TARD
   A.attentes.delete(p)}
  return lire(p,x)}
 R9.renderBufferDirect=(c,s,forme,m,o,gr)=>{A.tenu=false;if(!A.on||!A.ici(c)){direct.call(R9,c,s,forme,m,o,gr);return}
  guet=true;try{direct.call(R9,c,s,forme,m,o,gr)}catch(e){if(e!==PLUS_TARD)throw e;A.tenu=true;A.retenus++}finally{guet=false}}}}
if(!R.software&&typeof R.renderBufferDirect==='function'){const g=R.getContext?.(),x=g?.getExtension?.('KHR_parallel_shader_compile');if(x&&typeof g.getProgramParameter==='function')patience28.poser(R,g,x.COMPLETION_STATUS_KHR)}
if(!R.software&&R.info?.render&&T.Skeleton&&R.initTexture){
 let image14=0,dedans=false;const rendre=R.render,poser=T.Skeleton.prototype.update
 R.render=function(s,c){image14++;R.info.render.frame++;const avant=dedans;dedans=true;try{return rendre.call(R,s,c)}finally{dedans=avant}}
 T.Skeleton.prototype.update=function(){if(dedans&&this.image14===image14)return;this.image14=image14;poser.call(this);if(dedans&&this.boneTexture)R.initTexture(this.boneTexture)}
}
if(!R.software){
 T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`bool code14=false; // la couleur sort déjà prête pour l'écran : la conversion qui suit la laisse passer
 // Sous un toit, l'exposition passe au-dessus de 4 (lumiere.js). Une flamme n'a presque qu'une couleur : le rouge butait, puis le vert, jamais le bleu, et l'acier virait au jaune citron.
 // Ici, plus une lumière est forte, plus elle déborde sur les trois couleurs : orange, or pâle, blanc chaud. Les clairs ont plus de place pour garder leur grain, et le plus sombre reste un brun de prune, jamais du noir.
 vec3 abrite13(vec3 c){
  c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.08),0.)*mix(vec3(.96,.99,1.07),vec3(1.02,1.,.965),smoothstep(.02,.6,l));
  c=pow(c/.2,vec3(1.08))*.2;l=dot(c,vec3(.2126,.7152,.0722));float m=max(c.r,max(c.g,c.b));
  c=mix(c,m*vec3(1.,.965,.90),.5*(1.-exp(-max(l*1.8-.80,0.)*.24)));
  return min(c,vec3(.64))+vec3(.36,.35,.32)*(1.-exp(-max(c-.64,0.)/.46))+vec3(.0058,.0040,.0058)*(1.-min(1.,m*9.));
 }
 vec3 CustomToneMapping( vec3 color ){
  if(toneMappingExposure>3.)return abrite13(color*(toneMappingExposure-4.));
  vec3 c=color*toneMappingExposure;float l=dot(c,vec3(.2126,.7152,.0722)),k=clamp((l-.02)/.58,0.,1.);c=max(c*1.09-l*.09,0.); // un peu plus de couleur
  vec3 g=vec3(.93,.985,1.10)+vec3(.105,.015,-.15)*(k*k*(3.-2.*k));if(l>.62)g=mix(g,vec3(1.1),smoothstep(.62,1.,l));c*=g;
  // Au-dessous de l'épaule (presque toute l'image), la courbe et la conversion pour l'écran ne font qu'une seule puissance : le même résultat, trois fois moins de calculs.
  if(max(c.r,max(c.g,c.b))<.5016){code14=true;return mix(1.12825*pow(c,vec3(.458326))-.055,c*8.6,vec3(lessThan(c,vec3(.0046))));}
  c=pow(c/.2,vec3(1.10))*.2;
  // L'épaule agit surtout sur la composante la plus forte : un feu reste orange, un éclat de casque reste blanc.
  vec3 h=max(c-.74,0.),d=min(c,vec3(.74))+.26*(1.-exp(-h/.26));float m=max(c.r,max(c.g,c.b)),n=min(m,.74)+.26*(1.-exp(-max(m-.74,0.)/.26));
  c=mix(d,c*(n/max(m,1e-4)),.55*(1.-smoothstep(1.,1.7,m)))*mix(1.,1.06,smoothstep(.55,1.05,m));
  return c;}`)
 R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1
 T.ShaderChunk.lights_pars_begin=T.ShaderChunk.lights_pars_begin.replace(/(float getDistanceAttenuation\([^)]*\)\s*{)/,'$1\n if(decayExponent>2.5)return 1.1/(lightDistance*lightDistance+.80)*pow2(saturate(1.-pow4(lightDistance/cutoffDistance)));')
 const K=T.ShaderChunk,oetf='vec4 sRGBTransferOETF( in vec4 value ) {'
 if(K.colorspace_pars_fragment.includes(oetf)){
  K.tonemapping_fragment='#ifdef TONE_MAPPING\n if(toneMappingExposure>0.)gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);\n#endif'
  K.colorspace_pars_fragment='#ifndef TONE_MAPPING\n uniform float toneMappingExposure;\n#endif\n'+K.colorspace_pars_fragment.replace(oetf,oetf+'\n if(toneMappingExposure<0.)return value;\n#ifdef TONE_MAPPING\n if(code14)return value;\n#endif\n')
  const vise=R.setRenderTarget;let plein=1
  R.setRenderTarget=(c,...r)=>{
   if(R.toneMappingExposure>0)plein=R.toneMappingExposure
   const neuve=c&&R.properties.get(c).__webglFramebuffer===undefined;if(neuve)c.isXRRenderTarget=false
   vise.call(R,c,...r);R.toneMappingExposure=c?-1:plein
   if(neuve&&!c.depthTexture&&!/shadowMap$/.test(c.texture.name)){c.isXRRenderTarget=true;c.texture.colorSpace=R.outputColorSpace}
  }
 }
 if(R.debug)R.debug.checkShaderErrors=globalThis.location?.hash==='#debug'
}
let shadowSun=null
if(!R.software){
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 if(R.shadowMap.render){const S=R.shadowMap;let elle=S,vraie=S.render;S.render=function(...x){return vraie.apply(elle,x)}
  C.addEventListener?.('webglcontextrestored',()=>{const n=R.shadowMap;if(n===elle||n===S)return;elle=n;vraie=n.render;n.render=(...x)=>S.render(...x);for(const k of ['enabled','autoUpdate','needsUpdate','type'])Object.defineProperty(S,k,{configurable:true,get:()=>n[k],set:v=>{n[k]=v}})})}
}
world.background=new T.Color(0x75caff);world.fog=new T.Fog(0xffe6ca,20,78)
world.add(new T.HemisphereLight(0xfffaff,0xe6bcaf,1.66))
for(const [x,y,z,c,i] of [[-5,9,4,0xffefd0,2.1],[4,2,-6,0xc0e0ff,1.06]]){
 const sun=new T.DirectionalLight(c,i);sun.position.set(x,y,z);world.add(sun)
 if(!R.software&&x<0){
  shadowSun=sun;sun.castShadow=true;world.add(sun.target)
  sun.shadow.mapSize.set(1024,1024)
  Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.5,far:48})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.015;sun.shadow.bias=-.0002
 }
}
if(!R.software){
 {const K=T.ShaderChunk,a9='vec3 lVector = pointLight.position - geometryPosition;';K.lights_pars_begin=K.lights_pars_begin.replace(a9,a9+' if(pointLight.distance>0.&&dot(lVector,lVector)>pointLight.distance*pointLight.distance){light.direction=vec3(0.,1.,0.);light.color=vec3(0.);light.visible=false;return;}')}
 const K=T.ShaderChunk,a9='getPointLightInfo( pointLight, geometryPosition, directLight );',i=K.lights_fragment_begin.indexOf(a9),j=K.lights_fragment_begin.indexOf('RE_Direct( directLight,',i),k=K.lights_fragment_begin.indexOf(';',j)
 if(i>0&&j>i&&k>j&&K.lights_fragment_begin.indexOf('#pragma unroll_loop_end',i)>k){const s=K.lights_fragment_begin;K.lights_fragment_begin=s.slice(0,i)+'if(pointLight.color.r+pointLight.color.g+pointLight.color.b>0.){ '+s.slice(i,j)+'if(directLight.visible){ '+s.slice(j,k+1)+' } }'+s.slice(k+1)}
}
if(!R.software){
 const K=T.ShaderChunk,avant='directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]'
 if(K.lights_fragment_begin.includes(avant)){
  K.lights_fragment_begin='#ifndef FACE14\n#define FACE14\n#endif\n'+K.lights_fragment_begin.replace(avant,'directLight.color *= ( directLight.visible && receiveShadow FACE14 ) ? getShadow( directionalShadowMap[ i ]')
  for(const k of ['lights_lambert_pars_fragment','lights_phong_pars_fragment'])K[k]+='\n#define FACE14 && dot(geometryNormal,directLight.direction)>0.\n'}
}
if(!R.software){
 const K=T.ShaderChunk,s=K.lights_fragment_begin,i=s.indexOf('IncidentLight directLight;')
 if(i>0&&K.lights_lambert_pars_fragment.includes('RE_IndirectDiffuse_Lambert')){
  K.lights_lambert_pars_fragment+='\n#define LAMPE14\n'
  K.lights_fragment_begin=s.slice(0,i)+`#if defined( LAMPE14 ) && NUM_SPOT_LIGHTS == 0 && NUM_RECT_AREA_LIGHTS == 0 && NUM_POINT_LIGHT_SHADOWS == 0 && ! defined( USE_LIGHT_PROBES )
 vec3 irradiance = getAmbientLightIrradiance( ambientLightColor ), recue14 = vec3( 0.0 ); float face14;
 #if NUM_POINT_LIGHTS > 0
 IncidentLight lampe14;
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
  if( pointLights[ i ].color.r + pointLights[ i ].color.g + pointLights[ i ].color.b > 0. ){ getPointLightInfo( pointLights[ i ], geometryPosition, lampe14 ); if( lampe14.visible ) recue14 += lampe14.color * max( 0., dot( normal, lampe14.direction ) ); }
 }
 #pragma unroll_loop_end
 #endif
 #if NUM_DIR_LIGHTS > 0
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
  face14 = dot( normal, directionalLights[ i ].direction );
  if( face14 > 0. ){
   #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
   if( receiveShadow ) face14 *= getShadow( directionalShadowMap[ i ], directionalLightShadows[ i ].shadowMapSize, directionalLightShadows[ i ].shadowBias, directionalLightShadows[ i ].shadowRadius, vDirectionalShadowCoord[ i ] );
   #endif
   recue14 += directionalLights[ i ].color * face14; }
 }
 #pragma unroll_loop_end
 #endif
 #if NUM_HEMI_LIGHTS > 0
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
  irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], normal );
 }
 #pragma unroll_loop_end
 #endif
 reflectedLight.directDiffuse += recue14 * BRDF_Lambert( material.diffuseColor );
#else
`+s.slice(i)+'\n#endif\n'}
}
const ombre14={on:false,rt:null,vue:null,dedans:false,taille:2048}
if(shadowSun&&R.capabilities.isWebGL2&&R.getContext){
 const O=ombre14,g=R.getContext(),K=T.ShaderChunk,declare='uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];',filtre='float getShadow( sampler2D shadowMap'
 O.sait=()=>{
  const objets=[],tenir=(q,f)=>{objets.push([q,f]);return q};let ok=false
  try{
   while(g.getError());const N=2,d=tenir(g.createTexture(),'deleteTexture'),c=tenir(g.createTexture(),'deleteTexture'),e=tenir(g.createTexture(),'deleteTexture'),f=tenir(g.createFramebuffer(),'deleteFramebuffer'),h=tenir(g.createFramebuffer(),'deleteFramebuffer')
   g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,d);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT16,N,N)
   for(const [k,v] of [['MIN_FILTER',g.LINEAR],['MAG_FILTER',g.LINEAR],['WRAP_S',g.CLAMP_TO_EDGE],['WRAP_T',g.CLAMP_TO_EDGE],['COMPARE_MODE',g.COMPARE_REF_TO_TEXTURE],['COMPARE_FUNC',g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,g['TEXTURE_'+k],v)
   for(const q of [c,e]){g.bindTexture(g.TEXTURE_2D,q);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,N,N)}
   g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c,0);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,d,0)
   if(g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE){
    g.disable(g.SCISSOR_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.disable(g.DEPTH_TEST);g.colorMask(true,true,true,true);g.depthMask(true);g.viewport(0,0,N,N);g.clearDepth(.5);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
    g.enable(g.SCISSOR_TEST);g.scissor(0,0,1,2);g.clearDepth(.2);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.SCISSOR_TEST);g.clearDepth(1)
    g.bindFramebuffer(g.FRAMEBUFFER,h);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,e,0)
    const p=tenir(g.createProgram(),'deleteProgram');for(const [k,src] of [[g.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.,0.,1.);}'],[g.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;uniform highp sampler2DShadow o;out vec4 c;void main(){c=vec4(texture(o,vec3(.9,.5,.4)),texture(o,vec3(.9,.5,.6)),texture(o,vec3(.5,.5,.4)),1.);}']]){const q=tenir(g.createShader(k),'deleteShader');g.shaderSource(q,src);g.compileShader(q);g.attachShader(p,q)}
    g.linkProgram(p)
    if(g.getProgramParameter(p,g.LINK_STATUS)){const v=tenir(g.createVertexArray(),'deleteVertexArray');g.bindVertexArray(v);g.useProgram(p);g.uniform1i(g.getUniformLocation(p,'o'),0);g.bindTexture(g.TEXTURE_2D,d);g.drawArrays(g.TRIANGLES,0,3)
     const x=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,x);O.lu=[...x];ok=x[0]>240&&x[1]<15&&x[2]>70&&x[2]<185&&!g.getError();g.bindVertexArray(null);g.useProgram(null)}}
  }catch(e){O.erreur=String(e)}
  g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,null);for(const [q,f] of objets.reverse())g[f](q);R.resetState();return ok}
 if(K.shadowmap_pars_fragment.includes(declare)&&K.shadowmap_pars_fragment.includes(filtre)&&O.sait()){
  O.on=true
  K.shadowmap_pars_fragment=K.shadowmap_pars_fragment.replace(declare,'uniform highp sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];').replace(filtre,`float getShadow(highp sampler2DShadow o,vec2 n,float biais,float r,vec4 c){ // le soleil éclaire droit : c.w vaut toujours 1
   float z=c.z+biais;vec2 uv=c.xy*n,f=fwidth(uv),h=abs(c.xy-.5);if(max(h.x,h.y)>.5||z>1.)return 1.;
   if(max(f.x,f.y)>1.1)return texture(o,vec3(c.xy,z));
   // Un filtre en tente de trois points sur trois, en quatre lectures : sur chaque axe, deux poids (w et k, qui font quatre) et deux places (p et s).
   vec2 b=floor(uv+.5),q=uv+.5-b,w=3.-2.*q,k=4.-w,p=(b-1.5+(2.-q)/w)/n,s=(b+.5+q/k)/n;
   return (w.y*(w.x*texture(o,vec3(p,z))+k.x*texture(o,vec3(s.x,p.y,z)))+k.y*(w.x*texture(o,vec3(p.x,s.y,z))+k.x*texture(o,vec3(s,z))))*.0625;}
  `+filtre)
  const S=shadowSun.shadow
  O.faire=()=>{const n=O.taille,la=O.rt,d=new T.DepthTexture(n,n,T.UnsignedShortType);d.magFilter=d.minFilter=T.LinearFilter;d.compareFunction=T.LessEqualCompare;O.rt=new T.WebGLRenderTarget(n,n,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:d});O.rt.texture.name='soleil.shadowMap';O.vue={texture:d,dispose(){}};S.mapSize.set(n,n);if(la){la.depthTexture.dispose();la.dispose()}
   const c=R.getRenderTarget();R.setRenderTarget(O.rt);R.state.buffers.depth.setMask(true);R.clearDepth();R.setRenderTarget(c)}
  Object.defineProperty(S,'map',{configurable:true,get:()=>{if(O.dedans){if(!O.rt)O.faire();return O.rt}return O.vue},set(){}})
  const passe=R.shadowMap.render;R.shadowMap.render=function(...x){O.dedans=true;try{return passe.apply(this,x)}finally{O.dedans=false}}
  const vise=R.setRenderTarget;R.setRenderTarget=(c,...r)=>{if(O.dedans&&c!==O.rt&&R.getRenderTarget()===O.rt)g.invalidateFramebuffer(g.FRAMEBUFFER,[g.COLOR_ATTACHMENT0]);return vise.call(R,c,...r)}
 }
}
ombre14.regler=n=>{if(!shadowSun||ombre14.taille===n&&ombre14.rt)return;ombre14.taille=n;if(ombre14.on)ombre14.faire();else{const S=shadowSun.shadow;S.mapSize.set(n,n);S.map?.dispose();S.map=null}}
const finir14=nettete.on?()=>nettete.livrer(R):(()=>{const g=R.software?null:R.getContext?.();if(!g?.invalidateFramebuffer)return ()=>{};const L=[g.DEPTH,g.STENCIL];return ()=>{if(!R.getRenderTarget())g.invalidateFramebuffer(g.FRAMEBUFFER,L)}})()
let finesse=1,vueTaille=''
function resize(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 const net=min(devicePixelRatio,2496/innerWidth,max(min(2.25,Math.sqrt(4100000/(innerWidth*innerHeight))),min(3,Math.sqrt(2700000/(innerWidth*innerHeight)))));nettete.toile(innerWidth*net,innerHeight*net);R.setPixelRatio(net*finesse);const z=innerWidth+'×'+innerHeight;if(R.software||z!==vueTaille){vueTaille=z;R.setSize(innerWidth,innerHeight,false)}
}
onresize=resize;resize()
const geo=new Map(),mats=new Map(),brass=0xf5ab39,gold=0xffdc77,ink=0x211c31,blue=0x1742bc,red=0xc52323,steel=0x8ca3c4,bronze=0xb95d26
const metals=new Set([steel,bronze,brass,gold,0xe6f6ff,0x4c5d82,0x844025,0x687ea0,0x773919,0xbad8f5])
function obj(parent,m,x,y,z){parent.add(m);m.position.set(x,y,z);return m}
function group(p,x=0,y=0,z=0){return obj(p,new T.Group(),x,y,z)}
function material(color){
 if(!mats.has(color)){
  let metal=metals.has(color),m=new T.MeshPhongMaterial({color,specular:metal?0xfef5e6:0x171628,shininess:metal?34:16})
  m.userData.metal=metal;mats.set(color,m)
 }
 return mats.get(color)
}
function mesh(p,key,make,color,x,y,z){
 if(!geo.has(key))geo.set(key,make())
 return obj(p,new T.Mesh(geo.get(key),material(color)),x,y,z)
}
function box(p,x,y,z,w,h,d,c){let m=mesh(p,'cube',()=>new T.BoxGeometry(),c,x,y,z);m.scale.set(w,h,d);return m}
function cyl(p,x,y,z,r,h,c,n=16,b=r){return mesh(p,[r,h,n,b].join(),()=>new T.CylinderGeometry(r,b,h,n),c,x,y,z)}
function egg(p,x,y,z,w,h,d,c,n=16){let m=mesh(p,'egg'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.625)),c,x,y,z);m.scale.set(w,h,d);return m}
function ring(p,x,z,r,w,c,y=.016){let m=mesh(p,'r'+r+','+w,()=>new T.RingGeometry(r-w,r,r>2?128:48),c,x,y,z);m.rotation.x=-PI/2;return m}
function shade(p,r,opacity=.3){
 let m=mesh(p,'shadow',()=>R.software?new T.CircleGeometry(1,32):rond18(),0x381a32,0,.026,0)
 m.rotation.x=-PI/2;m.scale.set(r,r*.8,1);m.material=m.material.clone();m.material.transparent=true;m.material.opacity=opacity;m.material.depthWrite=false;m.material.vertexColors=!R.software
 return m
}
function rond18(){
 const P=[0,0,0],N=[0,0,1],K=[1,1,1,1],I=[],n=40,L=[[.30,.98],[.52,.84],[.70,.56],[.86,.24],[1,0]]
 L.forEach(([r,a],j)=>{for(let i=0;i<n;i++){const h=i/n*PI*2;P.push(r*Math.cos(h),r*Math.sin(h),0);N.push(0,0,1);K.push(1,1,1,a);const u=1+j*n+i,v=1+j*n+(i+1)%n;if(j)I.push(u-n,u,v,u-n,v,v-n);else I.push(0,u,v)}})
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g
}
function panel(p,points,color){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
 let idx=[];for(let i=1;i<points.length-1;i++)idx.push(0,i,i+1)
 g.setIndex(idx);g.computeVertexNormals();let m=new T.Mesh(g,material(color));p.add(m);return m
}
function batch(p){
 let vertices=[],colors=[],normals=[],indices=[];p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{if(!o.isMesh)return
  const g=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)),off=vertices.length/3
  const c=o.material.color
  for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b)
  for(const n of g.attributes.position.array)vertices.push(n)
  for(const n of g.attributes.normal.array)normals.push(n)
  if(g.index)for(const i of g.index.array)indices.push(i+off)
  else for(let i=0;i<g.attributes.position.count;i++)indices.push(i+off)
  g.dispose()
 })
 p.clear();let g=new T.BufferGeometry()
 for(let [k,v] of [['position',vertices],['normal',normals],['color',colors]])g.setAttribute(k,new T.Float32BufferAttribute(v,3))
 g.setIndex(indices);g.computeBoundingSphere()
 let combined=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}))
 combined.receiveShadow=true;p.add(combined)
}
function premierSommet18(g){try{const e=g.getExtension?.('WEBGL_provoking_vertex');if(!e)return false;e.provokingVertexWEBGL(e.FIRST_VERTEX_CONVENTION_WEBGL);return true}catch{return false}}
function renderer(canvas){
 try{
  const params={antialias:true,alpha:false,powerPreference:'high-performance'},net=nettete.veut()
  const cle31='heaumes.net31';let sue31=false;try{sue31=net&&localStorage.getItem(cle31)==='1'}catch{}
  const context=canvas.getContext('webgl2',net?{...params,antialias:false,depth:!sue31}:params)||canvas.getContext('webgl',params)
  if(context){const premier=premierSommet18(context);canvas.addEventListener?.('webglcontextrestored',()=>premierSommet18(context));if(net){const bon=nettete.poser(canvas,context);try{if(bon)localStorage.setItem(cle31,'1');else{localStorage.removeItem(cle31);if(sue31)location.reload()}}catch{}}
   const r=nettete.R=new T.WebGLRenderer({canvas,context,...params});r.plat18=premier||!/Apple/.test(globalThis.navigator?.vendor||'')?'flat ':'';return r}
 }catch{}
 const ctx=canvas.getContext('2d',{alpha:false}),mat=new T.Matrix4(),vp=new T.Matrix4(),normal=new T.Matrix3(),frustum=new T.Frustum()
 const bgMatrix=new T.Matrix4(),v=V(),rgb=new T.Color(),light=V(-5,9,4).normalize(),side=V(4,2,-6).normalize()
 let w,h,pix,depth,image,bg,bgDepth,refresh=true,cache=new WeakMap()
 let sandData=null
 function setSand(img){
  const tile=document.createElement('canvas');tile.width=tile.height=512
  const c=tile.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,512,512)
  const data=c.getImageData(0,0,512,512).data
  sandData=new Float32Array(512*512)
  for(let i=0;i<sandData.length;i++)sandData[i]=clamp((data[4*i]*.32+data[4*i+1]*.54+data[4*i+2]*.14-170)/168+1,.75,1.2)
  refresh=true
 }
 function setSize(W,H){
  let s=min(1.45,1350/W,1100/H,Math.sqrt(1130000/(W*H)));w=canvas.width=Math.floor(W*s);h=canvas.height=Math.floor(H*s)
  image=ctx.createImageData(w,h);pix=new Uint32Array(image.data.buffer);depth=new Float32Array(w*h)
  bg=new Uint32Array(w*h);bgDepth=new Float32Array(w*h);refresh=true
 }
 function paint(o){
  if(!o.isMesh||(o.frustumCulled&&!frustum.intersectsObject(o)))return
  const geo=o.geometry,idx=geo.index?.array,{position:P,color:K,normal:N}=geo.attributes,arr=P.array,M=mat.elements,mt=o.material
  mat.multiplyMatrices(vp,o.matrixWorld);normal.getNormalMatrix(o.matrixWorld)
  const isSand=!!(sandData&&o.userData.sand)
  let data=cache.get(o)
  if(!data){data={xy:new Float32Array(arr.length),c:new Float32Array(arr.length)};cache.set(o,data)}
  const uv=isSand?(data.uv??=new Float32Array(arr.length)):null
  const coords=data.xy,cols=data.c,baked=data.lit,metal=mt.userData.metal,alpha=mt.transparent?mt.opacity:1,flat=mt.isMeshBasicMaterial||!N
  const E=o.matrixWorld.elements,sky=mt.userData.sky
  const L=light,S=side,B=normal.elements
  let vx=camera.position.x-E[12],vy=camera.position.y-E[13],vz=camera.position.z-E[14],iv=1/sqrt(vx*vx+vy*vy+vz*vz+.0001)
  vx*=iv;vy*=iv;vz*=iv
  const hx=L.x+vx,hy=L.y+vy,hz=L.z+vz,il=1/sqrt(hx*hx+hy*hy+hz*hz+.001)
  for(let j=0;j<arr.length;j+=3){
   let x=arr[j],y=arr[j+1],z=arr[j+2],q=M[3]*x+M[7]*y+M[11]*z+M[15]
   if(q<.064){coords[j+2]=2;continue}
   coords[j]=(1+(M[0]*x+M[4]*y+M[8]*z+M[12])/q)*w*.5
   coords[j+1]=(1-(M[1]*x+M[5]*y+M[9]*z+M[13])/q)*h*.5
   coords[j+2]=(M[2]*x+M[6]*y+M[10]*z+M[14])/q
   if(isSand){uv[j]=(x+22)*(512*7/44)/q;uv[j+1]=(z+22)*(512*7/44)/q;uv[j+2]=1/q}
   if(baked)continue
   let f=1,shine=0
   if(!flat){
    let A=N.array,nx=B[0]*A[j]+B[3]*A[j+1]+B[6]*A[j+2],ny=B[1]*A[j]+B[4]*A[j+1]+B[7]*A[j+2],nz=B[2]*A[j]+B[5]*A[j+1]+B[8]*A[j+2]
    let r=1/sqrt(nx*nx+ny*ny+nz*nz+.000001);nx*=r;ny*=r;nz*=r
    let l=max(0,nx*L.x+ny*L.y+nz*L.z),s=max(0,nx*S.x+ny*S.y+nz*S.z)
    f=.42+.14*ny+.72*l+.29*s
    if(metal){
     let spec=max(0,(nx*hx+ny*hy+nz*hz)*il),rim=1-clamp(nx*vx+ny*vy+nz*vz)
     f=f*.84+.12+.15*sin(ny*9)
     shine=.95*Math.pow(spec,31)+.45*rim*rim*rim+.35*Math.pow(s,6)
    }
   }
   if(K)rgb.fromBufferAttribute(K,j/3);else rgb.copy(mt.color)
   if(sky)f=.689+.31*f
   let fog=sky?0:clamp((q-18)*.013,0,.89)
   cols[j]=min(255,sqrt(max(0,(rgb.r*f+shine)*(1-fog)+fog))*260)
   cols[j+1]=min(255,sqrt(max(0,(rgb.g*f+shine)*(1-fog)+fog*.83))*258)
   cols[j+2]=min(255,sqrt(max(0,(rgb.b*f+shine)*(1-fog)+fog*.7))*257)
  }
  if(!baked&&o.userData.scenery){
   let lit=true;for(let j=2;j<coords.length;j+=3)if(coords[j]>1){lit=false;break}
   data.lit=lit
  }
  for(let i=0,len=min(geo.drawRange.count,idx?idx.length:P.count);i<len;i+=3){
   let a=3*(idx?idx[i]:i),b=3*(idx?idx[i+1]:i+1),c=3*(idx?idx[i+2]:i+2)
   let ax=coords[a],ay=coords[a+1],az=coords[a+2],bx=coords[b],by=coords[b+1],bz=coords[b+2],cx=coords[c],cy=coords[c+1],cz=coords[c+2]
   if(az>1||bz>1||cz>1)continue
   let ux=bx-ax,uy=by-ay,xx=cx-ax,yy=cy-ay,area=ux*yy-uy*xx
   if(area>=-.001&&(mt.side!==T.DoubleSide||area<=.001))continue
   let x0=max(0,Math.ceil(min(ax,bx,cx))),x1=min(w-1,Math.floor(max(ax,bx,cx))),y0=max(0,Math.ceil(min(ay,by,cy))),y1=min(h-1,Math.floor(max(ay,by,cy)))
   if(x0>x1||y0>y1)continue
   let mX=yy/area,nX=-uy/area,mY=-xx/area,nY=ux/area
   let ar=cols[a],ag=cols[a+1],ab=cols[a+2],dr=cols[b]-ar,dg=cols[b+1]-ag,db=cols[b+2]-ab,er=cols[c]-ar,eg=cols[c+1]-ag,eb=cols[c+2]-ab
   for(let y=y0;y<=y1;y++){
    let m=(x0-ax)*mX+(y-ay)*mY,n=(y-ay)*nY+(x0-ax)*nX
    for(let j=y*w+x0,end=y*w+x1;j<=end;j++,m+=mX,n+=nX){
     if(m<-.00001||n<-.00001||m+n>1.00001)continue
     let z=az+m*(bz-az)+n*(cz-az)
     if(depth[j]<=z)continue
     let r=ar+m*dr+n*er,g=ag+m*dg+n*eg,bl=ab+m*db+n*eb
     if(isSand){
      const f=1-m-n,den=1/(uv[a+2]*f+uv[b+2]*m+uv[c+2]*n)
      let U=((uv[a]*f+uv[b]*m+uv[c]*n)*den)&1023,V=((uv[a+1]*f+uv[b+1]*m+uv[c+1]*n)*den)&1023
      if(U>511)U=1023-U
      if(V>511)V=1023-V
      const light=sandData[V*512+U]
      r=min(255,r*light);g=min(255,g*light);bl=min(255,bl*light)
     }
     if(alpha<1){
      let dst=pix[j];r=r*alpha+(dst&255)*(1-alpha);g=g*alpha+((dst>>8)&255)*(1-alpha);bl=bl*alpha+((dst>>16)&255)*(1-alpha)
     }
     if(mt.depthWrite)depth[j]=z
     pix[j]=0xff000000|(bl<<16)|(g<<8)|r
    }
   }
  }
 }
 function render(scene,cam){
  scene.updateMatrixWorld();cam.updateMatrixWorld();vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  frustum.setFromProjectionMatrix(vp)
  if(refresh||!bgMatrix.equals(vp)){
   for(let y=0;y<h;y++){let f=min(1,y/h*3.1);pix.fill(0xffff0000|((172+61*f)<<8)|(63+144*f),y*w,(y+1)*w)}
   depth.fill(1);land.traverseVisible(paint);bg.set(pix);bgDepth.set(depth);bgMatrix.copy(vp);refresh=false
  }else{pix.set(bg);depth.set(bgDepth)}
  for(const o of scene.children)if(o!==land)o.traverseVisible(paint)
  ctx.putImageData(image,0,0)
 }
 return {setSize,setSand,render,invalidate(){refresh=true},setPixelRatio(){},software:true}
}
//@@ programmes.js
'use strict'
const programmes14={on:true,eteints:0}
if(!R.software&&R.shadowMap?.render&&typeof R.setOpaqueSort==='function'&&R.properties&&R.info?.render){
 const P=programmes14
 {const gl=R.getContext?.(),attache=gl?.attachShader,efface=gl?.deleteShader,oter=gl?.deleteProgram;if(attache&&efface&&oter&&gl.detachShader){const de=new Map(),ne=gl.getExtension?.('KHR_parallel_shader_compile')?.COMPLETION_STATUS_KHR,lire=globalThis.WebGL2RenderingContext?.prototype?.getProgramParameter
  gl.attachShader=function(p,s){de.set(s,p);attache.call(gl,p,s)}
  gl.deleteShader=function(s){efface.call(gl,s);const p=de.get(s);if(!p||ne&&lire&&!lire.call(gl,p,ne))return;de.delete(s);const L=R.info.programs||[];for(let i=L.length;i--;){const q=L[i];if(q.program!==p)continue;gl.detachShader(p,s);if(q.vertexShader===s)q.vertexShader=null;if(q.fragmentShader===s)q.fragmentShader=null;P.textes=(P.textes||0)+1;break}}
  {const dit=gl.getShaderInfoLog;if(dit)gl.getShaderInfoLog=s=>dit.call(gl,s)||''}
  gl.deleteProgram=function(p){for(const [s,q] of de)if(q===p){de.delete(s);efface.call(gl,s)}oter.call(gl,p)}
  R.domElement?.addEventListener?.('webglcontextrestored',()=>de.clear())}}
 {
  const S=R.shadowMap,passe=S.render,neuve=()=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),os=neuve(),serie=neuve(),teinte=neuve();let dedans=false
  const simple=m=>!!m&&!Array.isArray(m)&&!(m.alphaTest>0)&&!m.displacementMap
  const poser=(sorte,choix)=>Object.defineProperty(sorte.prototype,'customDepthMaterial',{configurable:true,get(){return dedans&&simple(this.material)?choix(this):undefined},set(v){Object.defineProperty(this,'customDepthMaterial',{value:v,writable:true,configurable:true,enumerable:true})}})
  poser(T.SkinnedMesh,()=>os);poser(T.InstancedMesh,o=>o.instanceColor?teinte:serie)
  S.render=function(...x){dedans=P.on;try{return passe.apply(this,x)}finally{dedans=false}}
 }
 const rang=m=>{const n=R.info.render.frame;if(m.vu14!==n){m.vu14=n;const p=R.properties.get(m).currentProgram;m.rang14=p?p.id:0}return m.rang14}
 const ranger=(x,y)=>x.groupOrder-y.groupOrder||x.renderOrder-y.renderOrder||(x.material===y.material?x.z-y.z||x.id-y.id:rang(x.material)-rang(y.material)||x.material.id-y.material.id)
 const nul=m=>m.transparent&&(m.userData.eteint14?m.userData.eteint14():m.isMeshBasicMaterial&&m.opacity===0&&!m.depthWrite&&(m.blending===T.NormalBlending||m.blending===T.AdditiveBlending)),direct=R.renderBufferDirect
 R.renderBufferDirect=function(c,s,g,m,o,gr){if(P.on&&c===camera&&nul(m)){P.eteints++;return}direct.call(R,c,s,g,m,o,gr)}
 P.nul=m=>P.on&&nul(m)
 P.regler=oui=>{P.on=oui;R.setOpaqueSort(oui?ranger:null)};P.regler(true)
}
//@@ batisse.js
'use strict'
const {floor}=Math
const grain={uni:0,enduit:1,pierre:2,bois:3,tuile:4,pave:5,feuille:6,brique:7,herbe:8,toile:9,dalle:10,planche:11,sable:12,bout:13,ecorce:14,ecaille:15,bouleau:16,statue:17}
const couches=13,grainSize=[1,3,2.3,1.5,1.9,3,1.25,1.5,2,.55,3.6,2.2,2.4,1.5,1,1,1,3],layerPx=R.software?1:256
function dice(seed){let s=(seed*7919+13)%2147483647||1;return (a=1,b)=>{s=s*16807%2147483647;const u=s/2147483647;return b===undefined?u*a:a+u*(b-a)}}

function paintLayers(){
 const n=layerPx,N=n*2,data=new Uint8Array(n*n*4*couches),c=document.createElement('canvas');c.width=c.height=N
 const g=c.getContext('2d',{willReadFrequently:true}),h=document.createElement('canvas');h.width=h.height=N;const H=h.getContext('2d',{willReadFrequently:true})
 const gray=v=>`rgb(${v},${v},${v})`,wrap=(fn)=>{for(const dx of [-N,0,N])for(const dy of [-N,0,N])fn(dx,dy)}
 const blob=(ctx,x,y,r,color)=>wrap((dx,dy)=>{if(x+dx+r<0||x+dx-r>N||y+dy+r<0||y+dy-r>N)return;const q=ctx.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);q.addColorStop(0,color);q.addColorStop(1,color.replace(/[\d.]+\)$/,'0)'));ctx.fillStyle=q;ctx.fillRect(x+dx-r,y+dy-r,2*r,2*r)})
 const speck=(ctx,n,r,a,b,al)=>{for(let i=0;i<n;i++){const v=r(a,b)|0;ctx.fillStyle=`rgba(${v},${v},${v},${al})`;ctx.fillRect(r(N),r(N),r(1,3),r(1,3))}}
 const courses=(r,rows,wide,joint,{tone=[106,150],jitter=.25,radius=6,mortar=92,tint=0,offset=.5,high=205}={})=>{
  g.fillStyle=gray(mortar);g.fillRect(0,0,N,N);H.fillStyle=gray(40);H.fillRect(0,0,N,N)
  let y=0;const heights=Array.from({length:rows},()=>1+r(-jitter,jitter)*.6),sum=heights.reduce((a,b)=>a+b)
  heights.forEach((hh,k)=>{
   const H0=hh/sum*N,widths=Array.from({length:wide},()=>1+r(-jitter,jitter)*1.4),W=widths.reduce((a,b)=>a+b);let x=(k%2)*offset*N/wide+r(-4,4)
   for(const ww of widths){
    const w=ww/W*N,v=r(tone[0],tone[1]),t=r(-tint,tint),j=joint/2,rad=min(radius,(w-joint)/2,(H0-joint)/2)
    wrap((dx,dy)=>{if(dy)return;const X=x+dx+j,Y=y+j,ww=w-joint,h=H0-joint
     if(X>N||X+ww<0)return
     g.fillStyle=`rgb(${v+t|0},${v|0},${v-t|0})`;g.beginPath();g.roundRect(X,Y,ww,h,rad);g.fill()
     const q=g.createLinearGradient(0,Y,0,Y+h);q.addColorStop(0,'rgba(255,255,255,.17)');q.addColorStop(.35,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=q;g.fill()
     const f=H.createLinearGradient(0,Y,0,Y+h);f.addColorStop(0,gray(high-26));f.addColorStop(.3,gray(high));f.addColorStop(1,gray(high-60));H.fillStyle=f;H.beginPath();H.roundRect(X,Y,ww,h,rad);H.fill()})
    x+=w
   }
   y+=H0
  })
 }
 const layers=[
  ()=>{g.fillStyle=gray(128);g.fillRect(0,0,N,N);H.fillStyle=gray(128);H.fillRect(0,0,N,N)},
  r=>{
   g.fillStyle=gray(129);g.fillRect(0,0,N,N);H.fillStyle=gray(128);H.fillRect(0,0,N,N)
   for(let i=0;i<70;i++){const v=r()<.5?0:255;blob(g,r(N),r(N),r(20,110),`rgba(${v},${v},${v},${r(.02,.075)})`)}
   for(let i=0;i<260;i++){const x=r(N),y=r(N),R0=r(4,22),v=r()<.5?80:190;blob(H,x,y,R0,`rgba(${v},${v},${v},.22)`)}
   speck(g,1500,r,90,170,.12)
   g.lineWidth=1.3;for(let i=0;i<5;i++){let x=r(N),y=r(N);g.strokeStyle='rgba(60,45,35,.28)';g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){x+=r(-20,20);y+=r(4,22);g.lineTo(x,y)}g.stroke()}
  },
  r=>{courses(r,9,5,7,{tone:[104,152],jitter:.42,radius:15,mortar:88,tint:5});speck(g,2400,r,70,190,.12);speck(H,900,r,60,200,.2)},
  r=>{
   g.fillStyle=gray(124);g.fillRect(0,0,N,N);H.fillStyle=gray(130);H.fillRect(0,0,N,N)
   for(let i=0;i<150;i++){const y=r(N),a=r(1,6),f=1+(r(3)|0),ph=r(6.3),v=r()<.55?r(66,104):r(146,178);for(const [q,al] of [[g,.34],[H,.4]])for(const dy of [-N,0,N]){q.strokeStyle=`rgba(${v|0},${v|0},${v|0},${al})`;q.lineWidth=r(.8,2.8);q.beginPath();for(let x=0;x<=N;x+=16)q.lineTo(x,y+dy+a*sin(tau*f*x/N+ph));q.stroke()}}
   for(let i=0;i<5;i++){const x=r(40,N-40),y=r(40,N-40);for(let k=5;k>0;k--){g.strokeStyle=`rgba(58,40,30,${.13+.05*k})`;g.lineWidth=1.8;g.beginPath();g.ellipse(x,y,k*5.4,k*2.5,0,0,tau);g.stroke()}}
  },
  r=>{
   g.fillStyle=gray(74);g.fillRect(0,0,N,N);H.fillStyle=gray(30);H.fillRect(0,0,N,N)
   const n=8,w=N/n,rh=N/8
   for(let k=-1;k<9;k++)for(let i=-1;i<=n;i++){
    const rr=dice((((k+8)%8)*31+((i+n)%n)*7)+5),v=rr(96,156),t=rr(-9,12),x=i*w+(((k+8)%2)?w/2:0),y=k*rh
    const path=q=>{q.beginPath();q.moveTo(x+2,y-rh*.2);q.lineTo(x+w-2,y-rh*.2);q.lineTo(x+w-2,y+rh*.72);q.quadraticCurveTo(x+w-3,y+rh*1.13,x+w/2,y+rh*1.16);q.quadraticCurveTo(x+3,y+rh*1.13,x+2,y+rh*.72);q.closePath()}
    path(g);g.fillStyle=`rgb(${v+t|0},${v|0},${v-t*.6|0})`;g.fill();const q=g.createLinearGradient(0,y,0,y+rh*1.16);q.addColorStop(.1,'rgba(20,8,10,.5)');q.addColorStop(.42,'rgba(20,8,10,0)');q.addColorStop(.93,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=q;g.fill()
    path(H);const f=H.createLinearGradient(0,y,0,y+rh*1.16);f.addColorStop(.1,gray(50));f.addColorStop(.9,gray(225));f.addColorStop(1,gray(120));H.fillStyle=f;H.fill()
   }
  },
  r=>{courses(r,9,7,8,{tone:[104,150],jitter:.22,radius:17,mortar:78,tint:7,high:220});for(let i=0;i<26;i++)blob(g,r(N),r(N),r(8,30),`rgba(84,104,52,${r(.05,.16)})`);speck(g,2200,r,70,190,.1)},
  r=>{
   g.fillStyle=gray(92);g.fillRect(0,0,N,N);H.fillStyle=gray(60);H.fillRect(0,0,N,N)
   for(let i=0;i<950;i++){const x=r(N),y=r(N),a=r(tau),L=r(9,19),v=r(86,176)*(.75+.25*i/950),k=i/950*200+50;wrap((dx,dy)=>{if(x+dx<-20||x+dx>N+20||y+dy<-20||y+dy>N+20)return;for(const [q,cc] of [[g,`rgb(${v|0},${v+5|0},${v-12|0})`],[H,gray(k|0)]]){q.fillStyle=cc;q.beginPath();q.ellipse(x+dx,y+dy,L,L*.48,a,0,tau);q.fill()}g.strokeStyle='rgba(255,255,220,.14)';g.lineWidth=1;g.beginPath();g.moveTo(x+dx-cos(a)*L*.8,y+dy-sin(a)*L*.8);g.lineTo(x+dx+cos(a)*L*.8,y+dy+sin(a)*L*.8);g.stroke()})}
  },
  r=>{courses(r,14,6,6,{tone:[100,146],jitter:.1,radius:3,mortar:150,tint:10});speck(g,2200,r,70,190,.12)},
  r=>{
   g.fillStyle=gray(110);g.fillRect(0,0,N,N);H.fillStyle=gray(100);H.fillRect(0,0,N,N)
   for(let i=0;i<34;i++)blob(g,r(N),r(N),r(30,110),`rgba(${r()<.5?170:60},${r()<.5?160:80},60,.13)`)
   for(let i=0;i<3600;i++){const x=r(N),y=r(N),L=r(7,18),a=r(-.6,.6),v=r(84,168);g.strokeStyle=`rgba(${v|0},${v+6|0},${v-18|0},.62)`;g.lineWidth=r(1,2.2);g.beginPath();g.moveTo(x,y);g.lineTo(x+sin(a)*L,y-cos(a)*L);g.stroke()}
  },
  r=>{
   g.fillStyle=gray(128);g.fillRect(0,0,N,N);H.fillStyle=gray(128);H.fillRect(0,0,N,N)
   for(let i=0;i<N;i+=4){g.fillStyle=`rgba(0,0,0,${.05+.05*((i/4)%2)})`;g.fillRect(0,i,N,2);g.fillStyle=`rgba(255,255,255,${.05+.04*((i/4)%2)})`;g.fillRect(i,0,2,N)}
  },
  r=>{courses(r,5,4,6,{tone:[112,144],jitter:.34,radius:7,mortar:84,tint:5,high:190});for(let i=0;i<40;i++)blob(g,r(N),r(N),r(10,50),`rgba(${r()<.5?0:255},${r()<.5?0:250},${r()<.5?0:240},.05)`);speck(g,3000,r,70,190,.12)},
  r=>{
   g.fillStyle=gray(120);g.fillRect(0,0,N,N);H.fillStyle=gray(150);H.fillRect(0,0,N,N)
   const n=7,w=N/n;for(let i=0;i<n;i++){const v=r(104,142);g.fillStyle=`rgb(${v+4|0},${v|0},${v-4|0})`;g.fillRect(0,i*w,N,w);for(let k=0;k<20;k++){const y=i*w+r(3,w-3),s=r()<.6?70:170;g.strokeStyle=`rgba(${s},${s},${s},.24)`;g.lineWidth=r(.7,2);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(N*.3,y+r(-3,3),N*.7,y+r(-3,3),N,y);g.stroke()}
    g.fillStyle='rgba(20,10,8,.62)';g.fillRect(0,i*w,N,3.4);H.fillStyle=gray(20);H.fillRect(0,i*w,N,4);const x=r(N);g.fillRect(x,i*w,3,w);H.fillRect(x,i*w,3,w);for(const s of [8,-8]){g.beginPath();g.arc(x+s,i*w+w*.3,2,0,tau);g.arc(x+s,i*w+w*.72,2,0,tau);g.fill()}}
  },
  r=>{g.fillStyle=gray(126);g.fillRect(0,0,N,N);H.fillStyle=gray(120);H.fillRect(0,0,N,N);for(let i=0;i<40;i++)blob(g,r(N),r(N),r(20,90),`rgba(${r()<.5?0:255},${r()<.5?0:240},${r()<.5?0:210},.06)`);speck(g,9000,r,70,196,.22);speck(H,6000,r,40,220,.35)}
 ]
 const t=new T.DataArrayTexture(data,n,n,couches)
 t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true
 t.anisotropy=min(6,R.capabilities.getMaxAnisotropy())
 return {texture:t,steps:[...layers.map((fn,k)=>()=>{
  g.globalAlpha=H.globalAlpha=1;fn(dice(k*97+11));const a=g.getImageData(0,0,N,N).data,b=H.getImageData(0,0,N,N).data,o=k*n*n*4,L=N*4
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=o+(y*n+x)*4,i=y*2*L+x*8,m=(A,c)=>A[i+c]+A[i+4+c]+A[i+L+c]+A[i+L+4+c]+2>>2;data[q]=m(a,0);data[q+1]=m(a,1);data[q+2]=m(a,2);data[q+3]=m(b,0)}
 }),()=>{t.needsUpdate=true}]}
}
const airs={uGene:{value:new T.Vector4()},uTime:{value:0},uBrise:{value:1},uGlow:{value:0},uLayers:{value:null},uRelief:{value:1},uContact:{value:null},uPlan:{value:new T.Vector2(1,0)},uCadre:{value:new T.Vector4(0,0,0,0)},uHausse:{value:0}}
const assise={
 vertex:s=>s.replace('#include <common>','#include <common>\nvarying vec3 vSol;uniform float uHausse;').replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 lieu=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  lieu=instanceMatrix*lieu;
  #endif
  vSol=(modelMatrix*lieu).xyz;vSol.y+=uHausse;}`),
 fragment:s=>s.replace('#include <common>','#include <common>\nvarying vec3 vSol;uniform float uHausse;uniform sampler2D uContact;uniform vec2 uPlan;uniform vec4 uCadre;').replace('#include <aomap_fragment>',`
  {vec2 q=(vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x)-uCadre.xy)*uCadre.zw;
  if(uCadre.z>0.&&vSol.y<7.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec3 o=texture2D(uContact,vec2(q.x,1.-q.y)).rgb;if(o.r+o.g+o.b>.006){float y=max(0.,vSol.y),plat=smoothstep(.55,.9,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
  float k=o.r*.62*mix(1.-smoothstep(.0,.95,y),1.-smoothstep(.08,.26,y),plat)+o.g*mix(.44,.58,plat)*mix(1.-smoothstep(.0,2.6,y),1.-smoothstep(.5,1.3,y),plat)+o.b*mix(.22,.36,plat)*(1.-smoothstep(1.,7.,y)),jour=1.-min(k,.68);
  reflectedLight.indirectDiffuse*=jour;reflectedLight.directDiffuse*=mix(1.,jour,.42);}}}`),
 sol:s=>s.replace('#include <common>','#include <common>\nvarying vec3 vSol;uniform float uHausse;uniform sampler2D uContact;uniform vec2 uPlan;uniform vec4 uCadre;').replace('#include <aomap_fragment>',`
  {vec3 teinte=RECIPROCAL_PI*diffuseColor.rgb;reflectedLight.directDiffuse*=teinte;reflectedLight.indirectDiffuse*=teinte;
  vec2 q=(vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x)-uCadre.xy)*uCadre.zw;
  if(uCadre.z>0.&&vSol.y<7.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec3 o=texture2D(uContact,vec2(q.x,1.-q.y)).rgb;if(o.r+o.g+o.b>.006){float y=max(0.,vSol.y);
  vec3 s=clamp((vec3(y)-vec3(.08,.5,1.))/vec3(.18,.8,6.),0.,1.);s=1.-s*s*(3.-2.*s);float jour=1.-min(dot(o*s,vec3(.62,.58,.36)),.68);
  reflectedLight.indirectDiffuse*=jour;reflectedLight.directDiffuse*=mix(1.,jour,.42);}}}`)
}
const layered=!R.software&&R.capabilities.isWebGL2
let grainWork=null
const grains=()=>grainWork??=paintLayers()
function cityMaterial(people=null){
 const m=new T.MeshLambertMaterial({vertexColors:true})
 if(!layered)return m
 airs.uLayers.value??=grains().texture
 m.customProgramCacheKey=()=>'heaumebourg'+(people?1:0);if(people)m.defines={...m.defines,GENS:1}
 m.onBeforeCompile=shader=>{const G=parements.assembler()
  Object.assign(shader.uniforms,airs,people||{})
  shader.vertexShader=assise.vertex(shader.vertexShader)
  shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 uvw;attribute vec2 fx;varying vec3 vUvw;varying float vGlow;uniform float uTime,uBrise;${essences.glsl.sommet}
   ${people?`attribute vec4 joint;uniform vec4 uGait,uLook;
   mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
   mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
   mat3 rotZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}`:''}`)
  if(people)shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
   mat3 turn=mat3(1.);float limb=floor(joint.w+.5),stride=sin(uGait.x)*uGait.y;
   if(limb==1.||limb==6.)turn=rotY(uLook.x)*rotX(uLook.y);
   else if(limb==2.)turn=rotX(-stride*.9+uLook.z*(.75+.18*sin(uTime*7.)))*rotZ(uLook.z*.12);
   else if(limb==3.)turn=rotZ(uGait.z*(2.35+.3*sin(uTime*11.)))*rotX(stride*.9+uLook.w);
   else if(limb==4.)turn=rotX(stride);
   else if(limb==5.)turn=rotX(-stride);
   else if(limb==7.)turn=rotY(sin(uTime*(3.+8.*uGait.z))*(.25+.4*uGait.z));
   else if(limb==8.)turn=rotZ(uGait.z*(.2+.9*sin(uTime*13.)));
   else if(limb==9.)turn=rotZ(-uGait.z*(.2+.9*sin(uTime*13.)));
   vec3 objectNormal=turn*vec3(normal);`)
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',people?`
   vec3 transformed=position;vUvw=uvw;vGlow=fx.y;piece();
   if(limb==6.)transformed.y=mix(transformed.y,fx.x,uGait.w);
   transformed=turn*(transformed-joint.xyz)+joint.xyz;`:`
   vec3 transformed=position;vUvw=uvw;vGlow=fx.y;piece();
   if(fx.x>0.){float w=uTime*1.9+position.x*.7+position.z*.55;transformed+=vec3(sin(w)+.45*sin(w*2.3+position.y),.22*sin(w*1.4),cos(w*.9)+.3*sin(w*2.9))*fx.x*uBrise;}`)
  if(!people)shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 uGene;').replace('vSol=(modelMatrix*lieu).xyz;vSol.y+=uHausse;}',`vSol=(modelMatrix*lieu).xyz;vSol.y+=uHausse;
  if(uGene.w>.01&&vCode.x==6.){vec3 K9=uGene.xyz-cameraPosition,p9=vSol-cameraPosition;float t9=dot(p9,K9)/dot(K9,K9);
   if(t9>0.&&t9<.96){vec3 e9=p9-K9*t9;float l9=length(e9),r9=(uGene.w*(.30+.70*t9)+.45)*(1.-smoothstep(.80,.96,t9));
    if(l9<r9){mvPosition=viewMatrix*vec4(cameraPosition+K9*t9+e9*(r9/max(l9,1e-3)),1.);gl_Position=projectionMatrix*mvPosition;}}}}`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   precision highp sampler2DArray;uniform sampler2DArray uLayers;uniform float uGlow,uRelief;uniform vec4 uGene;varying vec3 vUvw;varying float vGlow;${G.tete}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
   ${G.teinte}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(moule>0.)normal=normalize(mix(normal,(viewMatrix*vec4(nMoule,0.)).xyz,moule)); // pierre sculptée : la normale vient de l'image
   {float far=length(vViewPosition),amount=.028*uRelief*clamp(1.35-far/26.,0.,1.);
   if(amount>.001){vec2 dh=vec2(dFdx(weave.a),dFdy(weave.a))*amount;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);
   // Une pente a sa limite, et la neige la sienne, plus douce : d'un point à son voisin, le relief saute parfois d'une image à une autre (bord de la neige, changement de face), et cela faisait des pointillés et du grain carré.
   dh*=inversesqrt(1.+(dh.x*dh.x/max(dot(px,px),1e-12)+dh.y*dh.y/max(dot(py,py),1e-12))*mix(1.1,11.,smoothstep(0.,.22,neigeux)));
   normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   // Positif : lampe ou vitre, qui suit la tombée du jour. Négatif : feu ou vitrail, toujours vif.
   // Une paroi éclairée par sa lampe (au-dessus de -1) garde son grain ; une flamme n'en a pas.
   totalEmissiveRadiance+=vGlow>=0.?vec3(1.,.7,.32)*vGlow*uGlow*vitre:(vGlow>-1.?diffuseColor.rgb:vColor)*-vGlow;`)
  .replace('#include <opaque_fragment>',G.eclat)
  shader.fragmentShader=assise.fragment(shader.fragmentShader)
 }
 return m
}

const metaux=[[0x34313f,0x3b3f55,0x3b3844,0x2a2430,0x55505a,0x4a4652,0x9fb2cc,0x8a93a8,0xb9c6d6,0x8f9db4],[0xf5ab39,0xffdc77,0xf0b445,0xd9a441,0xb9803a,0xb95d26,0xffd97a,0xe0b45a,0xe0b04a,0xe0a63c,0xf0c04a],[],[0x6f7d92,0x4e6388]],natures=new Map(),tmpColor=new T.Color()
const nature=c=>{let f=natures.get(c);if(f===undefined){const o={},k=metaux.findIndex(L=>L.includes(c));tmpColor.setHex(c).getHSL(o,T.SRGBColorSpace);natures.set(c,f=(k<0?2:k)+(o.h>.45&&o.h<.75||o.s<.14?4:0))}return f}
const murs=new Set([0,1,2,4,7,9,10,17])
class Mason{
 constructor(joints=false){
  this.n=0;this.cap=2048;this.m=[1,0,0,0,0,1,0,0,0,0,1,0];this.s=1;this.tone=1;this.joints=joints;this.limb=[0,0,0,0];this.idx=[];this.turn=0;this.num=0;this.sceau=0;this.nat=2;this.natR=0;this.moule=0;this.demi=0;this.sec=false
  for(const [k,w] of this.sets())this[k]=new Float32Array(this.cap*w)
 }
 sets(){return [['P',3],['N',3],['K',3],['U',3],['F',2],...(this.joints?[['J',4]]:[])]}
 grow(){this.cap*=2;for(const [k,w] of this.sets()){const a=new Float32Array(this.cap*w);a.set(this[k]);this[k]=a}}
 color(c){this.nat=nature(c);tmpColor.setHex(c);this.r=tmpColor.r*this.tone;this.g=tmpColor.g*this.tone;this.b=tmpColor.b*this.tone;this.natR=this.r;const f=finiDe(c);this.num=(this.num+47)%128;this.sceau=(this.num+128*(this.sec&&f!==1?3:f)+.5)/512*.9-.45;return this}
 mesure(a,b,nu=0){this.demi=this.joints?0:-((min(2047,Math.round(a*this.s*64))+2048*nu)*4096+min(4095,Math.round(b*this.s*512))+1);return this}
 depart(k){return (this.num*k%1)*3/this.s}
 at(x,y,z,ry,fn,{rx=0,rz=0,s=1}={}){
  const old=this.m,olds=this.s,cy=cos(ry||0),sy=sin(ry||0),cx=cos(rx),sx=sin(rx),cz=cos(rz),sz=sin(rz)
  const a=[cy*cz+sy*sx*sz,-cy*sz+sy*sx*cz,sy*cx, cx*sz,cx*cz,-sx, -sy*cz+cy*sx*sz,sy*sz+cy*sx*cz,cy*cx],m=new Array(12)
  for(let i=0;i<3;i++){const p=old[i*4],q=old[i*4+1],r=old[i*4+2];for(let j=0;j<3;j++)m[i*4+j]=(p*a[j]+q*a[3+j]+r*a[6+j])*s;m[i*4+3]=p*x+q*y+r*z+old[i*4+3]}
  this.m=m;this.s=olds*s;fn(this);this.m=old;this.s=olds;return this
 }
 point(x,y,z){const m=this.m;return {x:m[0]*x+m[1]*y+m[2]*z+m[3],y:m[4]*x+m[5]*y+m[6]*z+m[7],z:m[8]*x+m[9]*y+m[10]*z+m[11]}}
 vert(x,y,z,nx,ny,nz,u,v,layer,sway=0,glow=0,k=1){
  if(this.n>=this.cap)this.grow()
  const n=this.n++,m=this.m,i=n*3,q=1/this.s
  this.P[i]=m[0]*x+m[1]*y+m[2]*z+m[3];this.P[i+1]=m[4]*x+m[5]*y+m[6]*z+m[7];this.P[i+2]=m[8]*x+m[9]*y+m[10]*z+m[11]
  const L=q/(sqrt(nx*nx+ny*ny+nz*nz)||1)
  this.N[i]=(m[0]*nx+m[1]*ny+m[2]*nz)*L;this.N[i+1]=(m[4]*nx+m[5]*ny+m[6]*nz)*L;this.N[i+2]=(m[8]*nx+m[9]*ny+m[10]*nz)*L
  this.K[i]=this.r*k;this.K[i+1]=this.g*k;this.K[i+2]=this.b*k
  const w=this.s/grainSize[layer];this.U[i]=u*w;this.U[i+1]=v*w;const bois=layer===3||layer===11||layer>12&&layer<17;this.U[i+2]=bois?layer+this.sceau:this.joints||!murs.has(layer)?layer:layer+((this.num||1)+128*(layer===17?this.moule:this.r!==this.natR?layer===0?2:0:layer===0?this.nat&3:layer===4?this.nat>>2:0)+.5)/512*.9-.45
  this.F[n*2]=sway||(bois||murs.has(layer)?this.demi:0);this.F[n*2+1]=glow
  if(this.joints)this.J.set(this.limb,n*4)
  return n
 }
 tri(a,b,c){this.idx.push(a,b,c)}
 quad(a,b,c,d){this.idx.push(a,b,c,a,c,d)}
 box(x,y,z,w,h,d,c,layer=0,o={}){
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.box(0,0,0,w,h,d,c,layer,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  this.color(c);const X=w/2,Y=h/2,Z=d/2,soft=o.soft??min(.34,.13/max(w,h,d)),j=++this.turn,free=layer===6,wood=layer===3||layer===11,mur=!this.joints&&(layer===1||layer===2||layer===7||layer===10||layer===0&&(this.nat&3)!==2),ou=wood?this.depart(.618034):free?j*.618%1*3:0,ov=wood?this.depart(.414214):free?j*.414%1*3:0,L=max(w,h,d),fibre=layer!==3||L<1.2*min(w,h,d)?-1:L===w?0:L===h?1:2,sway=o.sway||0,glow=o.glow||0,skip=o.skip||'',tp=o.taper||0
  const face=(n,A,B,wA,wB)=>{
   const axe=n[0]?0:n[1]?1:2,sciee=axe===fibre,long=layer===3?(fibre<0?wB>wA:B[fibre]!==0):layer===11&&wB>wA*1.15,first=this.n,couche=sciee?13:layer;if(wood||mur)this.mesure(long?wB:wA,long?wA:wB)
   for(const [sa,sb] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    let px=n[0]*X+A[0]*sa+B[0]*sb,py=n[1]*Y+A[1]*sa+B[1]*sb,pz=n[2]*Z+A[2]*sa+B[2]*sb
    if(tp&&py>0){px*=1-tp;pz*=1-tp}
    const u=sa*wA,v=sb*wB;this.vert(x+px,y+py,z+pz,n[0]+soft*Math.sign(px),n[1]+soft*Math.sign(py),n[2]+soft*Math.sign(pz),(long?v:u)+ou,(long?u:v)+ov,couche,sway,glow,py<0?o.fade??1:o.dim??1)
   }
   this.demi=0
   this.quad(first,first+1,first+2,first+3)
  }
  if(!skip.includes('f'))face([0,0,-1],[-X,0,0],[0,Y,0],X,Y)
  if(!skip.includes('b'))face([0,0,1],[X,0,0],[0,Y,0],X,Y)
  if(!skip.includes('l'))face([-1,0,0],[0,0,Z],[0,Y,0],Z,Y)
  if(!skip.includes('r'))face([1,0,0],[0,0,-Z],[0,Y,0],Z,Y)
  if(!skip.includes('t'))face([0,1,0],[X,0,0],[0,0,-Z],X,Z)
  if(!skip.includes('u'))face([0,-1,0],[X,0,0],[0,0,Z],X,Z)
  return this
 }
 lathe(x,y,z,profile,c,layer=0,n=14,o={}){
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.lathe(0,0,0,profile,c,layer,n,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  if(this.gros9)n=this.gros9(n);
  this.color(c);const {sx=1,sz=1,arc=tau,from=(layer===2||layer===10)&&n%2===0?PI:0,sway=0,glow=0,fade}=o,first=this.n,rows=profile.length,douelle=layer===3&&arc<tau-.001,rond=(layer===2||layer===10)&&!this.joints&&arc>tau-.001,longs=profile.map((p,j)=>j?hypot(p[0]-profile[j-1][0],p[1]-profile[j-1][1]):0),total=douelle||rond?longs.reduce((q,l)=>q+l,0):0,moyen=rond?max(.05,longs.reduce((q,l,j)=>j?q+l*(profile[j][0]+profile[j-1][0])/2:0,0)/(total||1)):0,tour4=layer===4?max(1,Math.round(tau*max(.12,profile[0][0])/1.02))*1.02/tau:0;let run=0,off=layer===3||layer===1?(++this.turn*.618%1)*3:0
  for(let j=0;j<rows;j++){
   const [r0,y0]=profile[j],a=profile[max(0,j-1)],b=profile[min(rows-1,j+1)],dr=b[0]-a[0],dy=b[1]-a[1]
   if(j)run+=hypot(r0-profile[j-1][0],y0-profile[j-1][1])
   if(douelle)this.mesure(total/2,arc*r0/2,1);else if(rond)this.mesure(arc*moyen/2,total/2)
   for(let i=0;i<=n;i++){const h=from+arc*i/n,s=sin(h),k=-cos(h),r=r0;if(douelle)this.vert(x+s*r*sx,y+y0,z+k*r*sz,s*dy/sx,-dr,k*dy/sz,run-total/2+this.depart(.618034),(i/n-.5)*arc*r0+this.depart(.414214),layer,sway*(o.free?j/(rows-1):1),glow,fade&&j===0?fade:1);else this.vert(x+s*r*sx,y+y0,z+k*r*sz,s*dy/sx,-dr,k*dy/sz,layer===3?run+off:rond?(h-from-arc/2)*moyen:layer===4?h*tour4:h*max(.12,profile[0][0])+off,layer===3?h*r0+off:rond?run-total/2:layer===4?-run:run,layer,sway*(o.free?j/(rows-1):1),glow,fade&&j===0?fade:1)}
  }
  this.demi=0
  for(let j=0;j<rows-1;j++)for(let i=0;i<n;i++){const a=first+j*(n+1)+i,b=a+n+1;if(profile[j][0]>1e-4)this.tri(a,b,a+1);if(profile[j+1][0]>1e-4)this.tri(a+1,b,b+1)}
  return this
 }
 strand(pts,rad,c,layer=0,n=8,{flat=1,sway=0,glow=0,shade=0}={}){
  if(this.gros9)n=this.gros9(n);
  this.color(c);const first=this.n,K=pts.length;let run=0,sx=1,sy=0,sz=0
  for(let i=0;i<K;i++){
   const p=pts[i],q=pts[min(K-1,i+1)],o=pts[max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2];const L=hypot(tx,ty,tz)||1;tx/=L;ty/=L;tz/=L
   const dot=sx*tx+sy*ty+sz*tz;sx-=dot*tx;sy-=dot*ty;sz-=dot*tz;const S=hypot(sx,sy,sz)||1;sx/=S;sy/=S;sz/=S;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx;if(i)run+=hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])
   const r=typeof rad==='function'?rad(i/(K-1)):rad[i]
   for(let j=0;j<=n;j++){const a=j/n*tau,u=cos(a),v=sin(a),A=r*flat*u,B=r*v;this.vert(p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B,sx*u/flat+nx*v,sy*u/flat+ny*v,sz*u/flat+nz*v,layer===3?run:a*r,layer===3?a*r:run,layer,sway*i/(K-1),glow,1-shade*(.5-.5*cos(a*3))*(i?1:.6))}
  }
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=first+i*(n+1)+j,b=a+n+1;this.tri(a,a+1,b);this.tri(a+1,b+1,b)}
  return this
 }
 cyl(x,y,z,r,top,h,c,layer=0,n=12,o={}){
  const e=.0001,p=o.open?[[r,-h/2],[top,h/2]]:null
  if(p)return this.lathe(x,y,z,p,c,layer,n,o)
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.cyl(0,0,0,r,top,h,c,layer,n,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  this.lathe(x,y,z,[[r,-h/2],[top,h/2]],c,layer,n,o);if(top>.02)this.disc(x,y+h/2,z,top,c,layer,n,1,o);if(r>.02&&!o.flat)this.disc(x,y-h/2,z,r,c,layer,n,-1,o);return this
 }
 disc(x,y,z,r,c,layer=0,n=16,up=1,o={}){
  if(this.gros9)n=this.gros9(n);
  this.color(c);const {sx=1,sz=1,glow=0,sway=0}=o,wood=layer===3||layer===11||layer>13,l=layer===3||layer>13?13:layer,taillee=!this.joints&&(layer===2||layer===10)&&r<.6,X=wood?this.depart(.618034):taillee?0:x,Z=wood?this.depart(.414214):taillee?0:z;if(wood||taillee)this.mesure(r,r);const m=this.vert(x,y,z,0,up,0,X,Z,l,sway,glow)
  for(let i=0;i<=n;i++){const h=tau*i/n;this.vert(x+sin(h)*r*sx,y,z-cos(h)*r*sz,0,up,0,X+sin(h)*r,Z-cos(h)*r,l,sway,glow)}this.demi=0
  for(let i=0;i<n;i++)up>0?this.tri(m,m+i+2,m+i+1):this.tri(m,m+i+1,m+i+2);return this
 }
 ball(x,y,z,rx,ry,rz,c,layer=0,n=12,o={}){
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.ball(0,0,0,rx,ry,rz,c,layer,n,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  if(this.gros9)n=this.gros9(n);
  if(layered&&(layer===2||layer===10))layer=17;this.color(c);const rows=max(3,Math.round(n*.62*(o.cap?o.cap/PI:1))),end=o.cap||PI,first=this.n,{sway=0,glow=0,bump=0,shade=0}=o,q=x*1.7+z*2.3+y
  for(let j=0;j<=rows;j++){const v=end*j/rows,sv=sin(v),cv=cos(v)
   for(let i=0;i<=n;i++){const h=tau*i/n,sh=sin(h),ch=cos(h),k=1+(bump?bump*(sin(sh*sv*3.1+q)*cos(ch*sv*2.7-q)+.5*sin(cv*5+q+sh*2)):0)
    this.vert(x+sh*sv*rx*k,y+cv*ry*k,z-ch*sv*rz*k,sh*sv/rx,cv/ry,-ch*sv/rz,h*rx,v*ry,layer,sway,glow,1-shade*(.5-.5*cv))}}
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const a=first+j*(n+1)+i,b=a+n+1;if(j)this.tri(a,a+1,b);if(j<rows-1||end<PI)this.tri(a+1,b+1,b)}
  return this
 }
 sheet(points,c,layer=0,o={}){
  const [a,b,d]=points,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const L=hypot(ux,uy,uz)||1
  this.color(c);const S=points.map(p=>{const du=((p[0]-a[0])*ux+(p[1]-a[1])*uy+(p[2]-a[2])*uz)/L;return o.upright?[p[1],p[0]]:[du,p[1]]});let mu=0,mv=0
  if(layer===3||layer===11){const [u0,u1,v0,v1]=[min(...S.map(q=>q[0])),max(...S.map(q=>q[0])),min(...S.map(q=>q[1])),max(...S.map(q=>q[1]))];if(v1-v0>.02){this.mesure((u1-u0)/2,(v1-v0)/2);mu=this.depart(.618034)-(u0+u1)/2;mv=this.depart(.414214)-(v0+v1)/2}}
  for(const f of o.single?[1]:[1,-1]){
   const first=this.n;points.forEach((p,i)=>{const s=p[3]??o.sway??0;this.vert(p[0],p[1],p[2],nx*f,ny*f,nz*f,S[i][0]+mu,S[i][1]+mv,layer,s,o.glow||0,p[4]??1)})
   for(let i=1;i<points.length-1;i++)f>0?this.tri(first,first+i,first+i+1):this.tri(first,first+i+1,first+i)
  }
  this.demi=0;return this
 }
 grain(from,k){for(let i=from*3;i<this.n*3;i+=3){this.U[i]*=k;this.U[i+1]*=k}return this}
 glaze(from,fn){for(let i=from;i<this.n;i++){const j=i*3,k=fn(this.P[j],this.P[j+1],this.P[j+2],this.N[j],this.N[j+1],this.N[j+2]);this.K[j]*=k;this.K[j+1]*=k;this.K[j+2]*=k}return this}
 geometry(){
  const g=new T.BufferGeometry(),n=this.n
  g.setAttribute('position',new T.BufferAttribute(this.P.slice(0,n*3),3));g.setAttribute('normal',new T.BufferAttribute(this.N.slice(0,n*3),3));g.setAttribute('color',new T.BufferAttribute(this.K.slice(0,n*3),3))
  if(layered){g.setAttribute('uvw',new T.BufferAttribute(this.U.slice(0,n*3),3));g.setAttribute('fx',new T.BufferAttribute(this.F.slice(0,n*2),2));if(this.joints)g.setAttribute('joint',new T.BufferAttribute(this.J.slice(0,n*4),4))}
  g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1));g.computeBoundingSphere();return g
 }
 menu(){const f=this.menus??=new Mason();f.m=this.m;f.s=this.s;f.tone=this.tone;return f}
 build(parent,{cast=true,receive=true,material}={}){
  const m=new T.Mesh(this.geometry(),material||(stoneWork??=cityMaterial()));m.castShadow=cast&&!R.software;m.receiveShadow=receive;m.userData.scenery=true;if(this.feuillu?.n)futaie.accroche(m,this.feuillu,{cast:m.castShadow,air:material?.userData.air});if(this.menus?.n){const o=m.userData.menus=new T.Mesh(this.menus.geometry(),m.material);o.receiveShadow=receive;o.userData.scenery=true;parent.add(o)}parent.add(m);return m
 }
}
let stoneWork=null
const oak=0x5a3626,iron=0x34313f,limestone=0xd9c3a2,chimneys=[],lamps=[]
const palette={
 mur:[0xf4e2c0,0xf0c98a,0xeebfa6,0xdbe0c6,0xcfdce2,0xf8f0e0,0xf2d3a0],
 bois:[0x5a3626,0x6b3a2a,0x46505f,0x4d3a33,0x55603f],
 toit:[0xb9502f,0xa8452d,0xc9703c,0x4a6d94,0x62717f,0x9a4a3a],
 volet:[0x2f7391,0xa03c33,0x3f7d5a,0xd59a38,0x6d4b8a,0x28506f],
 fleur:[0xe8483f,0xf6c244,0xf59ab8,0xffffff,0xb565c9,0xff8a3d]}
const pick=(list,n)=>list[((n%list.length)+list.length)%list.length]
const craft={
 flowers(M,x,y,z,w,r,c1,c2){
  if(R.software){M.box(x,y+.1,z,w,.3,.2,0x5f8f3f,6);return}
  M.box(x,y,z,w,.17,.2,0x7a4a2e,3)
  const n=max(3,Math.round(w/.2))
  for(let i=0;i<n;i++){const X=x-w/2+w*(i+.5)/n;M.ball(X,y+.13,z-.01,.12,.11,.12,r()<.5?0x5f8f3f:0x78a84a,6,6,{sway:.012})}
  for(let i=0;i<n*1.7;i++)M.ball(x-w/2+w*r(.06,.94),y+r(.16,.245),z-r(-.05,.1),.05,.05,.05,r()<.6?c1:c2,0,4,{sway:.016})
 },
 window(M,x,y,w,h,r,{shutter=null,box=null,arch=false,lit=true,frame=oak,stone=false,cols=2,rows=3,sill=true,rond=false}={}){
  const f=stone?.13:.085,edge=stone?limestone:frame,L=stone?2:3,glass=lit?0x6f7d92:0x4e6388,g=lit?.86:0
  if(arch){
   const R=w/2,top=y+h/2-R
   M.box(x,(y-h/2+top)/2,-.012,w,top-y+h/2,.02,glass,0,{glow:g,skip:'blrtu',soft:0})
   const pts=[];for(let i=0;i<=8;i++){const v=-PI/2+PI*i/8;pts.push([x+sin(v)*R,top+cos(v)*R,-.022])}
   M.sheet(pts,glass,0,{single:true,glow:g})
   M.at(x,top,0,0,()=>arc8(M,R,f*1.25,-.13,-.02,0,{n:7,tons:[edge,mixColor(edge,stone?0xa07c50:0x1c1210,.16)],couche:L,clef:stone?.035:0,avance:stone?.02:0,jeu:0,joues:false}))
   for(const s of [-1,1])M.box(x+s*(R+f/2),(y-h/2+top)/2,-.05,f,top-y+h/2,.12,edge,L,{skip:'b'})
   M.box(x,(y-h/2+top+R)/2,-.035,.035,h-.02,.05,frame,3,{skip:'b'});for(let j=1;j<rows;j++)M.box(x,y-h/2+j*h/rows,-.035,w-.02,.035,.03,frame,3,{skip:'b'})
  }else{
   M.box(x,y,-.012,w,h,.02,glass,0,{glow:g,skip:'blrtu',soft:0})
   if(!layered)M.sheet([[x+w*.42,y+h*.46,-.032],[x+w*.12,y+h*.46,-.032],[x-w*.4,y-h*.3,-.032],[x-w*.4,y-h*.02,-.032]].reverse(),lit?0x9aa6b6:0x8fa9cc,0,{single:true,glow:g})
   for(const s of [-1,1]){M.box(x+s*(w/2+f/2),y,-.045,f,h+f*2,.11,edge,L,{skip:rond?'':'b'});M.box(x,y+s*(h/2+f/2),-.045,w,f,.11,edge,L,{skip:rond?'':'b'})}
   for(let i=1;i<cols;i++)M.box(x-w/2+i*w/cols,y,-.036,.034,h,.045,frame,3,{skip:'btu'})
   for(let j=1;j<rows;j++)M.box(x,y-h/2+j*h/rows,-.036,w,.034,.027,frame,3,{skip:'blr'})
  }
  if(sill)M.box(x,y-h/2-f-.03,-.1,w+f*2+.14,.075,.26,edge,L,{skip:'b'})
  if(shutter!==null)for(const s of [-1,1]){
   const W=w*.5,X=x+s*(w/2+f+W/2+.015);M.box(X,y,-.05,W,h+.06,.05,shutter,11)
   for(const v of [-.32,.32])M.box(X,y+h*v,-.085,W*.9,.075,.03,shutter,3,{skip:'b'})
   M.box(X,y+h*.02,-.079,.1,.1,.02,0x2a2430,0,{rz:PI/4,skip:'b'})
  }
  if(box!==null)craft.flowers(M,x,y-h/2-f+.05,-.2,w+.12,r,box,pick(palette.fleur,box%5+1))
 },
 door(M,x,w,h,c,r,{arch=true,steps=1,lamp=false,stone=limestone,canopy=null}={}){
  const R=w/2,top=arch?h-R:h,q=R+.03,z=-.095,deux=w>1.4,sombre=mixColor(stone,0xa07c50,.24)
  if(arch){const pts=[[x+q,0,z,0,.62],[x-q,0,z,0,.62]];for(let i=0;i<=12;i++){const v=-PI/2+PI*i/12;pts.push([x+sin(v)*q,top+cos(v)*q,z,0,1])}M.sheet(pts,c,11,{single:true,upright:true})}
  else M.sheet([[x+q,0,z,0,.62],[x-q,0,z,0,.62],[x-q,h+.03,z,0,1],[x+q,h+.03,z,0,1]],c,11,{single:true,upright:true})
  if(!deux){for(const v of [.22,.72])M.box(x-w*.06,h*v,-.111,w*.8,.075,.03,iron,0,{skip:'b'});M.ball(x+w*.3,h*.46,-.14,.045,.045,.045,brass,0,8);M.lathe(x+w*.3,h*.4,-.107,[[.034,-.008],[.05,0],[.034,.008]],brass,0,10,{rx:PI/2})}
  else{
   const H=top+R;M.box(x,(arch?H:h)/2,z-.018,.075,arch?H:h,.05,mixColor(c,0x1c1210,.35),3,{skip:'b'});for(const s of [-1,1]){for(const v of [.2,.62]){M.box(x+s*(R*.54),h*v,-.111,R*.84,.085,.03,iron,0,{skip:'b'});M.ball(x+s*R*.13,h*v,-.115,.055,.055,.02,iron,0,7)}M.lathe(x+s*.17,h*.41,-.112,[[.052,-.011],[.072,0],[.052,.011]],brass,0,12,{rx:PI/2});M.ball(x+s*.17,h*.41+.075,-.12,.035,.035,.03,brass,0,7)}}
  if(arch)M.at(x,top,0,0,()=>arc8(M,R,.27,-.18,z+.04,0,{n:w>1.4?11:9,tons:[stone,sombre],clef:.07}));else M.box(x,h+.12,-.07,w+.5,.24,.22,stone,2,{skip:'b'})
  M.at(x,0,0,0,()=>montants8(M,R,0,top,-.17,.03,{tons:[stone,sombre]}))
  for(let i=0;i<steps;i++)M.box(x,.08+.16*(steps-1-i)-.0,-.22-.3*i,w+.7+.2*i,.16,.46,limestone,10,{skip:'b',fade:.7})
  if(canopy!==null){for(const s of [-1,1])M.box(x+s*(R+.3),h+.12,-.42,.08,.09,.95,oak,3,{rx:.62});M.at(x,h+.62,-.42,0,()=>craft.slope(M,w+1.05,1.05,.42,canopy))}
  if(lamp)craft.bracketLamp(M,x+R+.62,h*1.06)
 },
 corbeau(M,x,y,out,h,l,c){
  const n=5,P=[[0,0],[-out,0],[-out,-.055]];for(let i=1;i<=n;i++){const v=PI/2*i/n;P.push([-out+(out-.035)*sin(v),-.055-(h-.10)*(1-cos(v))])}P.push([-.035,-h],[0,-h-.03])
  for(const s of [-1,1])craft.face(M,P.map(([z,u])=>[x+s*l/2,y+u,z]),[s,0,0],c,3,P.map(([z,u])=>mix(.70,1,clamp(1+u/h))))
  for(let i=1;i<P.length-1;i++){const [z0,u0]=P[i],[z1,u1]=P[i+1],L=hypot(z1-z0,u1-u0)||1;craft.face(M,[[x-l/2,y+u0,z0],[x+l/2,y+u0,z0],[x+l/2,y+u1,z1],[x-l/2,y+u1,z1]],[0,-(z1-z0)/L,(u1-u0)/L],mixColor(c,0xffffff,.05),3,[.94,.94,.86,.86])}
 },
 slope(M,w,d,h,c){
  const n=3;M.color(c);const first=M.n
  for(let j=0;j<=n;j++)for(let i=0;i<=1;i++){const t=j/n;M.vert(w/2-w*i,h*(1-t)*(1-.2*t)-h*.5,d*.42-d*t,0,d,-h,w*i,d*t*1.1,4,0,0,1-.12*(1-t))}
  for(let j=0;j<n;j++){const a=first+j*2;M.tri(a,a+2,a+1);M.tri(a+1,a+2,a+3)}
  M.box(0,-h*.54,-d*.56,w+.04,.09,.07,oak,3);for(const s of [-1,1])M.box(s*w/2,-.085,-.08,.06,.1,d*1.04,oak,3,{rx:-atan2(h,d)*.92})
  const V=j=>{const t=j/n;return [h*(1-t)*(1-.2*t)-h*.5-.03,d*.42-d*t]};for(let j=0;j<n;j++){const [y0,z0]=V(j),[y1,z1]=V(j+1),L=hypot(y1-y0,z1-z0);craft.face(M,[[-w/2,y0,z0],[w/2,y0,z0],[w/2,y1,z1],[-w/2,y1,z1]],[0,(z1-z0)/L,-(y1-y0)/L],mixColor(oak,0xffffff,.08),3,[.64,.64,.86,.86])}
 },
 lampBody(M,x,y,z,s=1){
  M.at(x,y,z,0,()=>{
   M.lathe(0,0,0,[[.055,-.2],[.12,-.17],[.13,-.14]],iron,0,6);M.lathe(0,0,0,[[.105,-.14],[.145,.12]],0xffdf9a,0,6,{glow:1.25})
   for(let i=0;i<6;i++){const h=tau*i/6;M.box(sin(h)*.127,-.01,-cos(h)*.127,.02,.27,.02,iron,0,{rz:-sin(h)*.13,rx:-cos(h)*.13})}
   M.lathe(0,0,0,[[.18,.12],[.17,.15],[.05,.26],[.028,.31],[0,.36]],iron,0,6)
  },{s});const p=M.point(x,y,z);lamps.push([p.x,p.y,p.z])
 },
 bracketLamp(M,x,y,out=.42){
  M.box(x,y+.02,-.03,.09,.3,.06,iron,0,{skip:'b'});M.box(x,y+.13,-out/2,.035,.035,out,iron,0,{skip:'b'});M.box(x,y-.02,-out*.38,.026,.026,out*.7,iron,0,{rx:-.62})
  M.cyl(x,y+.06,-out,.01,.01,.14,iron,0,5);craft.lampBody(M,x,y-.27,-out,.9)
 },
 sign(M,x,y,out,draw){
  M.box(x,y+.42,-out*.55,.05,.05,out*1.1,iron,0);M.box(x,y+.24,-out*.3,.03,.03,out*.68,iron,0,{rx:-.66});M.ball(x,y+.42,-out*1.12,.05,.05,.05,brass,0,6)
  for(const s of [-1,1])M.cyl(x,y+.3,-out*.62+s*.24,.012,.012,.22,iron,0,4)
  M.at(x,y-.14,-out*.62,PI/2,()=>{M.cyl(0,0,0,.42,.42,.075,oak,3,18,{rx:PI/2});for(const s of [-1,1])M.at(0,0,0,s>0?0:PI,()=>{M.cyl(0,0,-.045,.36,.36,.02,0xf6e6c4,1,18,{rx:PI/2});M.at(0,0,-.062,0,()=>draw(M))})})
 },
 roofHeight:(t,h,k)=>h*(1-t)*(1-k*t),
 roof(M,w,d,h,c,r,{over=.42,front=.42,back=.3,k=.36,sag=.07,n=6,trim=oak,caps=true}={}){
  const W=w/2+over,t0=(w/2)/W,drop=craft.roofHeight(t0,h,k)-.07,L=d+front+back,m=4,Y=(t,q)=>craft.roofHeight(t,h,k)-drop-sag*sin(PI*q)*(1-t)
  for(const s of [-1,1]){
   for(const under of [0,1]){
    M.color(under?0x4a3026:c);const first=M.n;let run=0
    for(let j=0;j<=n;j++){
     const t=j/n;if(j)run+=hypot(W/n,craft.roofHeight(t,h,k)-craft.roofHeight((j-1)/n,h,k))
     const slope=h*(-1-k+2*k*t),nx=-slope*s,ny=W
     for(let i=0;i<=m;i++){const q=i/m;M.vert(s*W*t,Y(t,q)-(under?.1:0),-front+L*q-d/2+0*d,under?-nx:nx,under?-ny:ny,(q-.5)*.12*(under?0:1),-front+L*q,run,under?3:4,0,0,under?.8:r(.9,1.06)*(j===0?.9:1))}
    }
    for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=first+j*(m+1)+i,b=a+m+1;(s>0)!==!!under?(M.tri(a,a+1,b),M.tri(a+1,b+1,b)):(M.tri(a,b,a+1),M.tri(a+1,b,b+1))}
   }
   M.box(s*(W+.0),Y(1,0)-.05,(back-front)/2,.05,.1,L,c,4)
   for(const z of [-front-d/2,d/2+back])for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,x0=s*W*a,x1=s*W*b,y0=Y(a,0),y1=Y(b,0);M.box((x0+x1)/2,(y0+y1)/2-.055,z,hypot(x1-x0,y1-y0)+.03,.2,s<0?.082:.07,trim,3,{rz:atan2(y1-y0,x1-x0)+(s<0?PI:0)})}
  }
  const top=Y(0,0);if(caps){const count=Math.round(L/.42);for(let i=0;i<count;i++){const q=(i+.5)/count;M.cyl(0,Y(0,q)+.015,-front-d/2+L*q,.135,.115,L/count*1.12,c,0,7,{rx:PI/2,open:true})}}
  M.lathe(0,top,-front-d/2-.01,[[.05,-.12],[.09,.05],[.05,.16],[.075,.24],[0,.42]],trim,3,7)
  return {top,drop,W,at:(t,q=0)=>Y(t,q)}
 },
 gableWall(M,w,h,roof,z,c,layer,face=-1){
  M.color(c);const n=10,first=M.n
  for(let i=0;i<=n;i++){const x=-w/2+w*i/n,y=max(0,roof.at(abs(x)/roof.W)-.06);for(const v of [0,1])M.vert(x,v*y,z,0,0,face,x,v*y,layer,0,0,v?.8:1)}
  for(let i=0;i<n;i++){const a=first+i*2;face<0?(M.tri(a,a+1,a+2),M.tri(a+2,a+1,a+3)):(M.tri(a,a+2,a+1),M.tri(a+2,a+3,a+1))}
 },
 chimney(M,x,y,z,h,r,c=0xa55f45){
  M.box(x,y+h/2,z,.56,h,.5,c,7);M.box(x,y+h-.12,z,.7,.12,.64,0xc9a888,2);M.box(x,y+h+.02,z,.64,.1,.58,0x8a5140,7)
  for(const s of [-1,1])M.lathe(x+s*.13,y+h+.06,z,[[.1,0],[.085,.2],[.11,.24],[.1,.27]],0xb9603c,0,8)
  const p=M.point(x,y+h+.3,z);chimneys.push([p.x,p.y,p.z])
 },
 dormer(M,x,y,z,w,r,c,wall,frame,box){
  M.at(x,y,z,0,()=>{
   M.box(0,.55,.6,w,1.1,1.5,wall,1,{skip:'b'});for(const s of [-1,1])M.box(s*(w/2-.05),.55,-.16,.11,1.12,.05,frame,3,{skip:'b'})
   M.at(0,0,-.15,0,()=>craft.window(M,0,.6,w*.5,.68,r,{frame,box,cols:2,rows:2}));M.at(0,1.1,.5,0,()=>{const q=craft.roof(M,w,1.5,.72,c,r,{over:.2,front:.24,back:.0,n:4,trim:frame,sag:0,caps:true});craft.gableWall(M,w,.7,q,-.76,wall,1)})
  })
 },
 turret(M,x,y,z,R,h,r,c,wall,frame){
  M.at(x,0,z,0,()=>{
   M.lathe(0,y,0,[[.06,-1.15],[.2,-1.05],[R*.62,-.5],[R*.9,-.12],[R+.07,-.05],[R+.07,.04]],limestone,2,14)
   M.lathe(0,y,0,[[R,0],[R,h]],wall,1,14,{fade:.95});for(let i=0;i<7;i++){const a=PI*2*i/7+.2;M.box(sin(a)*R,y+h/2,-cos(a)*R,.1,h,.08,frame,3,{ry:-a})}
   for(const v of [.03,h*.42,h-.05])M.lathe(0,y+v,0,[[R+.035,-.05],[R+.05,0],[R+.035,.05]],frame,3,14)
   for(const a of [-.62,.28,1.2])M.at(sin(a)*(R+.01),y+h*.68,-cos(a)*(R+.01),-a,()=>craft.window(M,0,0,.3,.62,r,{frame,cols:1,rows:3,sill:false}))
   const H=R*2.9;M.lathe(0,y+h,0,[[R+.34,-.1],[R+.2,.05],[R*.86,H*.2],[R*.55,H*.46],[R*.24,H*.76],[.05,H]],c,4,16);M.lathe(0,y+h,0,[[R,-.02],[R+.33,-.11]],0x4a3026,3,16)
   M.lathe(0,y+h+H,0,[[.05,-.08],[.09,.05],[.04,.14],[.06,.24],[0,.5]],brass,0,7);M.cyl(0,y+h+H+.7,0,.014,.014,.6,iron,0,5)
   M.sheet([[0,y+h+H+.98,0,0],[.72,y+h+H+.86,0,.07],[.72,y+h+H+.7,0,.07],[0,y+h+H+.66,0,0]],pick(palette.volet,x*7|0),9)
  })
 },
 ivy(M,x,y,w,h,r,bloom=null){
  if(R.software)return
  for(let i=0;i<w*h*15;i++){
   const v=r(),X=x+(r()-.5)*w*(1-.45*v)+.25*sin(v*7+x),Y=y+v*h,s=r(.09,.17),a=r(tau),b=r(-.5,.5),q=[]
   for(let k=0;k<4;k++){const t=a+k*PI/2,L=k%2?s*.52:s;q.push([X+cos(t)*L,Y+sin(t)*L,-.05-r(.02,.1)-(k===0?s*.4:0),.008,k===2?.72:1])}
   M.sheet(q,bloom&&r()<.13?bloom:r()<.5?0x5c8a3c:r()<.6?0x7dab49:0x466f35,6,{single:true})
  }
 },
 frames(M,W,y,H,r,{wood,shutter,flower,style=0,open=null}){
  const bays=max(3,Math.round(W/1.32)),b=W/bays,mid=y+.88,Z=-.035
  const wins=open||({3:style%2?[1]:[0,2],4:style%2?[1,2]:[0,3],5:[0,2,4],6:[0,2,3,5]})[bays]||[1]
  for(let i=0;i<=bays;i++)M.box(-W/2+i*b+(i===0?.08:i===bays?-.08:0),y+H/2,Z,i%bays?.13:.18,H,.09,wood,3,{skip:'btu',dim:.8})
  for(const [Y,t] of [[y+.07,.15],[mid,.11],[y+H-.07,.15]])M.box(0,Y,Z-.006,W+.03,t,.1,wood,3,{skip:'b'})
  const brace=(x0,y0,x1,y1,t=.1)=>M.box((x0+x1)/2,(y0+y1)/2,Z+(x1<x0?.016:.006),t,hypot(x1-x0,y1-y0),.08,wood,3,{rz:-atan2(x1-x0,y1-y0),skip:'btu'})
  for(let i=0;i<bays;i++){
   const x0=-W/2+i*b+.07,x1=x0+b-.14,cx=(x0+x1)/2,lo=y+.14,hi=mid-.05,top=y+H-.14
   if(wins.includes(i)){
    if((style+i)%3===0){brace(x0,lo,x1,hi,.085);brace(x1,lo,x0,hi,.085)}else if((style+i)%3===1)for(let k=1;k<4;k++)M.box(x0+(x1-x0)*k/4,(lo+hi)/2,Z+.006,.07,hi-lo,.08,wood,3,{skip:'btu'});else{brace(cx,lo,x0,hi,.085);brace(cx,lo,x1,hi,.085)}
    craft.window(M,cx,(mid+top)/2+.05,min(.86,b*.62),top-mid-.34,r,{frame:wood,shutter:b>1.5?shutter:null,box:flower!==null&&r()<.8?flower:null,lit:r()<.72})
   }else{
    const flip=i<bays/2?1:-1
    if(style%4===0){brace(flip>0?x0:x1,mid+.06,flip>0?x1:x0,top);brace(flip>0?x1:x0,lo,flip>0?x0:x1,hi)}
    else if(style%4===1){brace(x0,mid+.06,x1,top);brace(x1,mid+.06,x0,top);brace(cx,lo,cx,hi)}
    else if(style%4===2){brace(cx,mid+.06,x0,top);brace(cx,mid+.06,x1,top);brace(cx,hi,x0,lo);brace(cx,hi,x1,lo)}
    else{for(const u of [.33,.66])brace(x0+(x1-x0)*u,mid+.05,x0+(x1-x0)*u,top,.08);brace(flip>0?x0:x1,hi,flip>0?x1:x0,lo)}
   }
  }
 }
}
function buildHouse(M,o={}){
 const {seed=1,w=5,d=5,floors=2,plan='pignon',shop=false}=o,r=dice(seed),wall=o.wall??pick(palette.mur,seed*3+1),wood=o.wood??pick(palette.bois,seed),tile=o.tile??pick(palette.toit,seed*5+2)
 const shutter=o.shutter===undefined?pick(palette.volet,seed*2+1):o.shutter,flower=o.flower===undefined?(r()<.75?pick(palette.fleur,seed):null):o.flower,base=o.base??['pierre','enduit','brique'][seed%3],low=shop?3.25:2.95,up=2.5,jut=.24
 const sec=M.sec;M.sec=false
 const from=M.n,stone=base==='brique'?0xb56a4c:base==='pierre'?0xcbb496:0xe6cfa8,layer=grain[base]
 const pris=.05,mur0=floors>1?low+pris:low;if(o.creux)craft.ouvroir(M,w,d,mur0,stone,layer,floors>1?.62:.8,o.creux)
 else{const S=.5+(seed%7)*.006;M.box(0,S/2,d/2,w+.16,S,d+.16,0xa99078,2,{fade:.62});M.box(0,mur0/2,d/2,w,mur0,d,stone,layer,{fade:.86,dim:floors>1?.62:.8,skip:floors>1?'ut':'u'})}
 for(const s of [-1,1])for(let j=0;j<7;j++)M.box(s*(w/2-.13+(j%2)*.03),.5+(low-.55)*(j+.5)/7+seed*7%5*.016,-.005,.3+(j%2)*.14,(low-.55)/7-.02,.1,limestone,2)
 if(!shop){
  const side=o.side??(seed%2?1:-1),dw=1.02,X=side*w*.22
  if(o.creux)craft.seuil(M,X,1.24,2.45,o);else craft.door(M,X,dw,2.16,o.door??pick(palette.volet,seed*3),r,{arch:seed%3!==1,lamp:seed%2===0,canopy:seed%4===1&&o.haut!=='galerie'?tile:null})
  const wx=-side*w*.23,ww=min(1.25,w*.27);craft.window(M,wx,1.62,ww,1.06,r,{stone:true,cols:3,rows:3,shutter:w>4.7?shutter:null,box:flower,lit:seed%4!==2,arch:seed%5===0})
  if(o.barrel??seed%3===0){M.lathe(-side*(w/2-.42),0,-.42,[[.26,0],[.33,.2],[.35,.42],[.33,.64],[.27,.82]],0xa2683c,3,12);M.disc(-side*(w/2-.42),.81,-.42,.27,0x8a5530,11,12);for(const y of [.14,.66])M.lathe(-side*(w/2-.42),y,-.42,[[.335,-.035],[.345,0],[.335,.035]],iron,0,12)}
  else if(seed%3===1){for(const q of [0,.42]){M.lathe(-side*(w/2-.36-q),0,-.34,[[.13,0],[.18,.26],[.2,.3]],0xb5623f,0,10);futaie.boule(M,-side*(w/2-.36-q),.43,-.34,.24,.26,.24,q?0x7aa648:0x5b8a40,8);for(let i=0;i<6;i++)M.ball(-side*(w/2-.36-q)+r(-.13,.13),.52+r(.04,.14),-.34-r(.02,.15),.045,.045,.045,pick(palette.fleur,seed+i%2),0,5)}}
 }
 for(const s of o.cotes||[])M.at(s*(w/2+.005),0,d/2,-s*PI/2,()=>{for(const k of [-1,1])craft.window(M,k*d*.23,1.68,.86,1,dice(seed+k),{stone:true,shutter,box:k===s?flower:null})})
 if(o.dos)M.at(0,0,d+.005,PI,()=>{for(const k of [-1,1])craft.window(M,k*w*.23,1.68,.86,1,dice(seed+k),{stone:true,shutter})})
 if(o.haut&&typeof hauts11==='object'){const q=elever11(M,o,{w,d,low,floors,r,seed,wall,wood,tile,shutter,flower});if(o.ivy??seed%4===3)M.at(0,0,-.02,0,()=>craft.ivy(M,(seed%2?1:-1)*w*.41,.2,1.1,low-.3,r,seed%2?0xf3a6c0:null));M.glaze(from,(X,Y)=>mix(.68,1,ease(Y/1.1)));M.sec=sec;return q}
 let y=low,out=0
 for(let f=1;f<floors;f++){
  const before=out;out+=jut;const W=w+out*.7
  M.at(0,0,-before,0,()=>{const n=max(3,Math.round(W/1.3));for(let i=0;i<=n;i++){const X=-w/2+.12+i*(w-.24)/n;M.box(X,y-.1,-jut*.55,.14,.2,jut+.22,wood,3,{skip:'t'});craft.corbeau(M,X,y-.19,jut+.05,.42,.105,wood)}})
  {const H=.212+(seed%5)*.006,Y=y-.012+H/2;M.box(0,Y,.12-out,W+.1,H,.30,wood,3);M.box(0,Y,d-.08,W+.1,H,.22,wood,3,{skip:'f'});for(const s of [-1,1])M.box(s*(W/2-.06),Y,(d-out)/2+.05,.22,H,d+out-.4,wood,3,{skip:'fbt'})}
  M.box(0,y+.10,(d-out)/2,W-.03,.16,d+out-.03,wood,3,{skip:'fblru'})
  M.box(0,y+.18+(up+pris)/2,d/2-out/2,W,up+pris,d+out,wall,1,{fade:.96,dim:f===floors-1?.74:.64,skip:'ut'})
  M.at(0,0,-out,0,()=>craft.frames(M,W,y+.2,up-.02,r,{wood,shutter,flower,style:seed+f}))
  for(const s of [-1,1])if(o.cotes?.includes(s))M.at(s*(W/2+.01),0,(d-out)/2,-s*PI/2,()=>craft.frames(M,d+out,y+.2,up-.02,dice(seed*31+f*7+s),{wood,shutter,flower:f===1?flower:null,style:seed+f+1}));else{for(const z of [.1,(d-out)/2,d-.15])M.box(s*(W/2+.02),y+up/2+.18,z,.08,up,.14,wood,3,{skip:s>0?'lt':'rt'});M.box(s*(W/2+.02),y+1.1,d/2-out/2,.1,.12,d+out,wood,3,{skip:s>0?'l':'r'})}
  if(o.dos)M.at(0,0,d+.01,PI,()=>craft.frames(M,W,y+.2,up-.02,dice(seed*37+f),{wood,shutter,flower:null,style:seed+f+2}))
  y+=up+.2
 }
 const W=w+out*.7,D=d+out
 let ridge
 if(plan==='pignon'){
  const h=o.rise??(2.1+w*.3)
  M.at(0,y,D/2-out,0,()=>{
   const q=craft.roof(M,W,D,h,tile,r,{trim:wood,n:o.pans??6});ridge=y+q.top
   craft.gableWall(M,W,h,q,-D/2+.02,wall,1);craft.gableWall(M,W,h,q,D/2-.02,wall,1,1)
   M.at(0,0,-D/2+.02,0,()=>{
    const Y=q.at(0)-.3,x1=W*.24;M.box(0,.07,-.035,W,.14,.09,wood,3,{skip:'b'});M.box(0,Y/2,-.035,.13,Y,.08,wood,3,{skip:'b'})
    for(const s of [-1,1]){const yy=q.at(x1/q.W)-.1;M.box(s*x1,yy/2,-.035,.11,yy,.08,wood,3,{skip:'b'});M.box(s*x1*.5,Y*.3,-.03,.09,hypot(x1,Y*.5),.07,wood,3,{rz:s*atan2(x1,Y*.5),skip:'b'})}
    M.box(0,Y*.52,-.04,W*.46,.12,.09,wood,3,{skip:'b'})
    if(seed%3===0)craft.window(M,0,Y*.27+.05,.62,.66,r,{frame:wood,arch:true,rows:2,box:null});else{M.cyl(0,Y*.27+.05,-.055,.36,.36,.06,wood,3,16,{rx:PI/2});M.cyl(0,Y*.27+.05,-.07,.27,.27,.05,0x6f7d92,0,16,{rx:PI/2,glow:1});M.box(0,Y*.27+.05,-.095,.035,.54,.03,wood,3);M.box(0,Y*.27+.05,-.095,.54,.035,.03,wood,3)}
   })
   if(o.hoist??seed%5===0){M.box(0,q.at(0)-.42,-D/2-.65,.14,.16,1.1,wood,3);M.cyl(0,q.at(0)-.6,-D/2-1.1,.09,.09,.06,iron,0,8,{rz:PI/2});M.cyl(0,q.at(0)-1.3,-D/2-1.1,.012,.012,1.4,0xc9a56b,0,4)}
   craft.chimney(M,W*.23*(seed%2?1:-1),q.at(.42)-.3,D*.16,1.75,r)
  })
 }else{
  const h=o.rise??(1.9+D*.3)
  M.at(0,y,D/2-out,PI/2,()=>{const q=craft.roof(M,D,W,h,tile,r,{trim:wood,front:.34,back:.34});ridge=y+q.top;craft.gableWall(M,D,h,q,-W/2+.02,wall,1);craft.gableWall(M,D,h,q,W/2-.02,wall,1,1);o.q=q})
  const q=o.q,n=w>5.6?2:1,t=.58,zz=-out+D/2-q.W*t,yy=y+q.at(t)-.08
  for(let i=0;i<n;i++)craft.dormer(M,n===1?0:(i?1:-1)*w*.24,yy,zz-.32,1.12,r,tile,wall,wood,flower)
  craft.chimney(M,W*.36*(seed%2?1:-1),y+q.at(.2)-.35,D*.5-out+.5,1.6,r)
 }
 if(o.turret){const s=o.turret;craft.turret(M,s*(w/2-.1),low+1.05,-.05,.74,(floors-1)*(up+.2)-.35,r,tile,wall,wood)}
 if(o.ivy??seed%4===3)M.at(0,0,-.02,0,()=>craft.ivy(M,(seed%2?1:-1)*w*.41,.2,1.1,low+(floors>1?1.9:.4),r,seed%2?0xf3a6c0:null))
 M.glaze(from,(X,Y)=>mix(.68,1,ease(Y/1.1)));M.sec=sec
 return {ridge,eave:y,W,out}
}
//@@ planches.js
'use strict'
const planches={fil:null,n:0,attente:new Map(),dehors:0,ici:0}
{
 const P=planches
 const quitter=()=>{P.fil?.terminate?.();P.fil=false;const L=[...P.attente.values()];P.attente.clear();for(const ok of L)ok(null)}
 const ouvrir=()=>{
  if(P.fil!==null)return P.fil;P.fil=false
  if(typeof Worker==='function'&&typeof OffscreenCanvas==='function'&&typeof URL==='function'&&document.baseURI)try{
   const f=new Worker('lecteur.js?v=6afa5fce2a');f.onmessage=e=>{const {k,data,clarte}=e.data,ok=P.attente.get(k);P.attente.delete(k);ok?.(data?{data,clarte}:null)}
   f.onerror=quitter;P.fil=f
  }catch{}
  return P.fil
 }
 const ailleurs=(src,N)=>new Promise(ok=>{const f=ouvrir();if(!f){ok(null);return}const k=++P.n;P.attente.set(k,ok);if(malle31.E)fetch(src).then(r=>r.ok?r.blob():Promise.reject(r.status)).then(image=>f.postMessage({k,image,N}),()=>f.postMessage({k,src:new URL(src,document.baseURI).href,N}));else f.postMessage({k,src:new URL(src,document.baseURI).href,N});later(()=>{if(P.attente.has(k))quitter()},12e3)})
 let toile=null,tour=Promise.resolve(),lues=0
 const ici=(src,N)=>{lues++;const r=tour.then(()=>lire(src,N));tour=r.then(()=>{lues--},()=>{lues--});return r}
 const lire=(src,N)=>new Promise((ok,non)=>{const img=new Image();img.onerror=non;img.onload=()=>{
  const W=N+32,data=new Uint8Array(N*N*4);let q=0,s=0,g;try{if(!toile){toile=document.createElement('canvas').getContext('2d',{willReadFrequently:true});toile.canvas.width=toile.canvas.height=2*N+64}g=toile;g.drawImage(img,0,0)}catch(e){non(e);return}
  const quart=()=>{const px=g.getImageData(16+(q%2)*W,16+(q>>1)*W,N,N).data;for(let i=0;i<N*N;i++){const v=px[i*4];data[i*4+q]=v;if(!q)s+=v}if(++q<4)later(quart,12);else ok({data,clarte:s/N/N/255})};quart()};img.src=src})
 const verser=({t,fichiers,o:{vue,fini,repos=8}},neuf)=>{
  const I=t.image,N=I.width;let main=true,suite=new Promise(ok=>{const pret=()=>typeof aisance==='object'||pageLue()?ok():later(pret,40);pret()})
  fichiers.forEach((src,k)=>{suite=suite.then(()=>ailleurs(src,N)).then(r=>{if(r)P.dehors++;else P.ici++;return r||ici(src,N)}).then(({data,clarte})=>new Promise(ok=>later(()=>{
   if(typeof aisance!=='object'||!aisance.verser?.(t,k,data,!neuf&&!k)){main=false;(I.data??=new Uint8Array(N*N*4*I.depth)).set(data,k*N*N*4)}
   if(P.fil&&data.byteLength===data.buffer.byteLength)P.fil.postMessage({rendu:data.buffer},[data.buffer])
   if(neuf)vue?.(k,clarte);if(k===fichiers.length-1){if(!main)t.needsUpdate=true;fini?.()}ok()},repos)))})
  return suite.then(()=>{if(toile&&!lues&&!P.attente.size)toile.canvas.width=toile.canvas.height=1,toile=null},()=>{})
 }
 P.piles=[];P.enRoute=0
 let veille9=0;const fermer=()=>{const n=++veille9;later(()=>{if(n===veille9&&P.fil&&!P.attente.size&&!P.enRoute&&P.piles.every(q=>q.lue)){P.fil.terminate?.();P.fil=null}},4000)}
 P.pile=(t,fichiers,o)=>{const q={t,fichiers,o,lue:false};P.piles.push(q);return q.suite=verser(q,true).then(()=>{q.lue=true;fermer()})}
 P.relire=()=>Promise.all(P.piles.map(q=>{q.o.avant?.();q.couchee=false;P.enRoute++;return q.suite=q.suite.then(()=>verser(q,false)).then(()=>{P.enRoute--;fermer()})}))
 P.coucher=t=>{const q=P.piles.find(q=>q.t===t);if(!q?.lue||q.couchee||P.enRoute)return false;q.couchee=true;q.o.avant?.();t.dispose();aisance.lacherImage?.(t);return true}
 P.lever=t=>{const q=P.piles.find(q=>q.t===t);if(!q?.couchee)return q?.suite||Promise.resolve();q.couchee=false;P.enRoute++;return q.suite=q.suite.then(()=>verser(q,false)).then(()=>{P.enRoute--;fermer()})}
 P.image=(N,n,finesse)=>{const t=new T.DataArrayTexture(null,N,N,n);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=min(finesse,R.capabilities.getMaxAnisotropy());return t}
}
//@@ essences.js
'use strict'
const essences={noms:['chene','pin','bout','ecorce','ecaille','masse','rameau'],px:768,image:null,reste:7,feuillages:[],glsl:{}}
Object.assign(airs,{uEssences:{value:null},uPret:{value:0},uMoyB:{value:[.5,.5,.5,.4,.4,.4,.4]},uJour:{value:V(-.6,.6,.5).normalize()}})
const finis=new Map(),finiDe=c=>{let f=finis.get(c);if(f===undefined){const o={};tmpTeinte.setHex(c).getHSL(o,T.SRGBColorSpace);f=o.h>.02&&o.h<.135&&o.s>.1&&o.s<.72&&o.l<.8&&!(o.s>.6&&o.l>.45)?(o.l>.42?0:2):1;finis.set(c,f)}return f},tmpTeinte=new T.Color()
essences.plat=R.plat18??'flat ';essences.lire=q=>essences.plat?q:`floor(${q}+.5)`
essences.glsl.sommet=`${essences.plat}varying vec3 vCodeL;varying vec4 vPiece;
 #define vCode vCodeL
 void piece(){float k=floor(uvw.z+.5),code=floor((uvw.z-k+.45)/.9*512.),n=mod(code,128.);vCode=vec3(k,floor(code/128.),n);vPiece=vec4(uvw.xy*(k==11.?2.2:k==6.?1.25:k==3.||k==13.||k==7.?1.5:k==1.||k==17.?3.:k==2.?2.3:k==4.?1.9:k==9.?.55:k==10.?3.6:1.),0.,0.);
  if(fx.x<0.){float q=-fx.x-1.;float a=floor(q/4096.);if(a>=2048.){a-=2048.;vCode.z+=128.;}vPiece.zw=vec2(a/64.,mod(q,4096.)/512.);if(k==3.||k==11.||k>12.5)vPiece.xy-=vec2(fract(n*.618034),fract(n*.414214))*3.;}
  #ifdef USE_INSTANCING
  float seul=step(127.5,vCode.z);vCode.z=mod(vCode.z-128.*seul+float(gl_InstanceID)*37.,128.)+128.*seul; // douze tonneaux d'un même moule, douze bois différents
  #endif
 }`
essences.glsl.tete=`uniform sampler2DArray uEssences;uniform float uPret,uMoyB[7];uniform vec3 uJour;${essences.plat}varying vec3 vCodeL;varying vec4 vPiece;float lustre=0.,mince=0.;
 #define vCode ${essences.lire('vCodeL')}
 vec3 alea3(float n){return fract(sin(vec3(n*12.9898+1.7,n*78.233+4.1,n*39.425+2.3))*vec3(4375.5453,2463.6345,1573.7431));}
 // p : place depuis le milieu de la pièce, en mètres ; d : ses demi-dimensions (0 : inconnues) ; g : trois hasards ; f : 0 pin, 1 peint, 2 chêne, 3 gris.
 vec4 ligneux(vec2 p,vec2 d,vec2 px,vec2 py,vec3 g,float f,vec3 teinte,float joint,bool cloue){
  const vec2 M=vec2(2.2,.62);float n=f<.5?1.:0.,pas=max(length(px),length(py)),s=g.z>.5?-1.:1.;vec2 uv=p/M+g.xy*vec2(3.1,5.7);uv.y=s*uv.y+.075*sin(uv.x*2.9+g.z*6.3);
  vec4 q=textureGrad(uEssences,vec3(uv,n),px/M,py/M);float lum=q.r/uMoyB[int(n)],net=1.-smoothstep(.006,.024,pas),net2=1.-smoothstep(.0016,.0046,pas),bord=9.; // net2 : sous trois points de large, un creux hacherait l\u2019arête
  if(d.y>0.){vec2 e=d-abs(p);bord=min(e.x,e.y);}
  vec3 c=teinte*mix(.80,1.17,g.x)*mix(vec3(1.08,.99,.88),vec3(.95,1.,1.08),g.y);float h=q.a*.24*(1.-.7*smoothstep(.004,.016,pas)),use=(1.-smoothstep(.001,.018,bord+(q.a-.62)*.045))*net;
  if(f==1.){ // peint : la couleur couvre le fil, s'écaille aux arêtes et le long des fentes
   float ecaille=smoothstep(.60,.72,use*.55+q.b*.52+(lum-1.)*.35-.06+q.g*.4);c=teinte*mix(.90,1.09,g.x)*(1.+.30*(lum-1.));c=mix(c,vec3(.30,.19,.105)*lum*mix(.8,1.2,g.y),ecaille*.86);h=h*.6-ecaille*.10;lustre=.42*(1.-ecaille);
  }else{
   c*=pow(lum,f==3.?1.25:f<.5?1.05:1.4)*mix(vec3(1.06,1.03,.97),vec3(.90,.83,.76),q.b*q.b);if(f<.5)c=mix(c,c*vec3(1.05,.78,.58),smoothstep(.55,.95,q.b)*.7);
   if(f==3.){float l=dot(c,vec3(.30,.56,.14));c=mix(c,l*vec3(1.30,1.27,1.21)+.012,.50+.28*g.y);c*=1.-.55*q.g;h-=q.g*.22;c=mix(c,vec3(.33,.36,.20)*lum,smoothstep(.62,.86,q.b+.25*g.z)*.35);}
   lustre=f==3.?.04:.34;c=mix(c,c*1.42+.018,use*(f==3.?.75:.62));
  }
  h-=(1.-smoothstep(0.,.011,bord))*.50*net2;
  // clous à deux par bout de planche, cheville au bout des chevrons
  if(cloue&&d.x>.24&&d.y>.036&&d.y<.26&&pas<.014){vec2 e=vec2(d.x-min(.06,d.x*.2)-abs(p.x),d.y>.066?abs(p.y)-d.y*.54:p.y);float r=length(e),k=1.-smoothstep(.006,.013,pas);
   if(f>1.5&&d.y<.1){float t=smoothstep(.0175,.014,r)*k,o=smoothstep(.0045,.0015,abs(r-.0165))*k;c=mix(c,c*1.28+.01,t);c*=1.-.62*o;h+=t*.10-o*.3;}
   else{float t=smoothstep(.0112,.0082,r)*k;c*=1.-.34*k*exp(-r*r*2300.);c=mix(c,vec3(.052,.048,.056),t*.94);h+=t*.35*(1.-r*r*6000.);lustre=mix(lustre,.55,t);}}
  if(joint>0.){float w=max(.0058,pas*.85),j=(1.-smoothstep(w*.18,w,d.y-abs(p.y)))*min(1.,.0085/w+.12);j=max(j,(1.-smoothstep(w*.18,w,d.x-abs(p.x)))*min(1.,.0085/w+.12)*step(.01,joint));c*=1.-.80*j;h-=j*.75*net2;lustre*=1.-j;}
  return vec4(c,h);}
 // Le bout scié : cernes autour du c\u0153ur, fentes qui rayonnent.
 vec4 enBout(vec2 p,vec2 d,vec3 g,float f,vec3 teinte){
  float R=max(max(d.x,d.y),.02),rond=1.-smoothstep(.0,.25,abs(d.x-d.y)/R),k=mix(1./.70,1./(2.25*R),rond);vec2 gx=dFdx(p)*k,gy=dFdy(p)*k,uv=p*k+.5+(g.xy-.5)*mix(.62,.12,rond);uv=abs(fract(uv*.5)*2.-1.);vec4 q=textureGrad(uEssences,vec3(uv,2.),gx,gy);
  float lum=q.r/uMoyB[2],pas=length(gx)/k,b=min(d.x-abs(p.x),d.y-abs(p.y));vec3 c=teinte*mix(.84,1.1,g.x)*pow(lum,1.3)*mix(vec3(.92,.86,.80),vec3(1.10,1.05,.96),q.b);if(f==3.)c=mix(c,vec3(dot(c,vec3(.33)))*1.22,.55);if(f==1.)c=mix(c,vec3(.36,.24,.14)*lum,.6);
  c*=1.+.35*(1.-smoothstep(.0,.014,b))*(1.-smoothstep(.006,.024,pas));lustre=.05;return vec4(c*.90,q.a*.20*(1.-.7*smoothstep(.002,.010,pas)));}
 // Tout ce qui est de bois, d'écorce ou de feuilles : change la teinte, rend le relief. nM : normale dans le monde ; y : hauteur.
 float essence(inout vec3 teinte,vec3 nM,float y){
  float k=vCode.x,f=vCode.y;vec2 L=vPiece.xy,D=vPiece.zw,px=dFdx(L),py=dFdy(L);vec3 c=teinte;vec4 r;
  bool cloue=vCode.z<127.5;
  if(k==3.&&D.y<.19){vec3 g=alea3(vCode.z+3.);r=ligneux(L,D,px,py,g,f,c,0.,cloue);}
  else if(k==3.||k==11.){ // un panneau se divise en planches entières, chacune sa teinte et ses bouts
   float n=D.y>0.?max(1.,floor(D.y*2./.24+.5)):0.,l=n>0.?D.y*2./n:.262,q=L.y+D.y,i=floor(q/l);vec3 g=alea3(i*7.+vCode.z*3.+11.);vec2 p=vec2(L.x,q-(i+.5)*l),d=vec2(D.x,l*.5);
   if(D.x<=0.||D.x>1.05&&k==11.){float lon=mix(1.6,2.8,g.x),x=L.x+g.y*lon+40.*lon,m=floor(x/lon);p.x=x-(m+.5)*lon;d.x=lon*.5;g=alea3(i*7.+m*31.+vCode.z*3.+17.);}
   r=ligneux(p,d,px,py,g,f,c,1.,cloue);}
  else if(k==13.){vec3 g=alea3(vCode.z+3.);r=enBout(L,D,g,f,c);}
  else if(k==6.){ // feuilles serrées : chacune son vert, le creux sombre, le dessus clair
   vec4 q=texture(uEssences,vec3(L/1.15,5.));float creux=smoothstep(.10,.80,q.a);r.rgb=c*mix(vec3(.84,.95,.70),vec3(1.20,1.10,.84),q.b)*mix(.40,1.22,creux)*pow(q.r/uMoyB[5],.62);r.a=q.a*1.25;mince=.55*creux;}
  else{ // écorces : mousse au nord, au pied et aux fourches
   vec4 q;if(k==16.){q=texture(uEssences,vec3(L/vec2(1.05,.5),0.));vec4 e=texture(uEssences,vec3(L/vec2(1.5,2.2),3.));float raye=smoothstep(.95,.62,q.r/uMoyB[0]),pied=exp(-L.y*2.2);r.rgb=c*mix(.90,1.08,e.b);r.rgb=mix(r.rgb,vec3(.060,.052,.050),clamp(raye*.85+smoothstep(.55,.2,e.a)*(pied*1.4+smoothstep(.6,.9,e.g)*.8),0.,.92));q=vec4(q.r,e.g,q.b,q.a*.35+e.a*pied);}
   else{q=texture(uEssences,vec3(L/vec2(1.5,2.2),k-11.));r.rgb=c*pow(q.r/uMoyB[int(k)-11],1.35)*mix(vec3(1.06,.98,.90),vec3(.93,1.,1.06),q.b);}
   vec2 nord=-normalize(uJour.xz);float m=smoothstep(.42,.80,dot(nM.xz,nord)*.42+q.g*.34+exp(-max(L.y,0.)*1.5)*.30+max(0.,nM.y)*.30);r.rgb=mix(r.rgb,vec3(.150,.225,.045)*(.45+q.r*1.5)*min(1.,dot(c,vec3(3.2))),m*(k==16.?.45:.80));r.a=q.a*(k==16.?.7:1.5)+m*.25;lustre=.03;}
  if(k==6.||k>13.5)r.a*=1.-.8*smoothstep(.0032,.012,max(length(px),length(py))); // de loin, un relief plus fin que l'image la hacherait
  // Le dessous boit l'humidité, le pied des pièces dressées aussi.
  if(k<6.5&&k!=6.||k==11.||k==13.){float bas=smoothstep(-.35,-.95,nM.y),pied=smoothstep(.46,.0,y)*step(-.1,y)*(1.-smoothstep(.3,.8,nM.y));r.rgb*=(1.-.34*bas)*mix(vec3(1.),vec3(.56,.54,.52),pied*.75);lustre*=1.-.7*pied;}
  teinte=r.rgb;return r.a;}`
essences.glsl.teinte=`vec4 weave;bool ess=uPret>.5&&(vCode.x==3.||vCode.x==6.||vCode.x==11.||vCode.x>12.5);
 if(ess){weave=vec4(.5,.5,.5,essence(diffuseColor.rgb,(vec4(normalize(vNormal),0.)*viewMatrix).xyz,vSol.y));}else{weave=texture(uLayers,vec3(vUvw.xy,vCode.x>12.5?3.:vCode.x));diffuseColor.rgb*=weave.rgb*2.;}`
essences.glsl.eclat=`if(lustre>.045||mince>.03){vec3 vers=normalize(vViewPosition),J=(viewMatrix*vec4(uJour,0.)).xyz;float teint=max(dot(diffuseColor.rgb,vec3(.3333))*.3183,.0015),direct=min(dot(reflectedLight.directDiffuse,vec3(.3333))/teint,6.);vec3 autour=reflectedLight.indirectDiffuse/max(diffuseColor.rgb*.3183,vec3(.0015));
  if(lustre>.045){float F=pow(1.-clamp(dot(normal,vers),0.,1.),4.);outgoingLight+=vec3(1.,.93,.80)*direct*lustre*(.030*pow(max(0.,dot(normal,normalize(vers+J))),26.)*3.+.02*F)+min(autour,vec3(4.))*lustre*.20*F;}
  if(mince>.03)outgoingLight+=diffuseColor.rgb*vec3(1.30,1.26,.42)*pow(max(0.,dot(-vers,J)),3.)*mince*min(dot(autour,vec3(.3333)),3.)*.62;}
 #include <opaque_fragment>`
essences.lire=()=>{
 const E=essences,t=E.image=planches.image(E.px,E.noms.length,8)
 return planches.pile(t,E.noms.map(nom=>'bois-'+nom+'.webp?v=20'),{avant(){airs.uPret.value=0},vue:(k,clarte)=>{airs.uMoyB.value[k]=max(.05,clarte);E.reste--},fini:()=>{airs.uEssences.value=t;airs.uPret.value=1;for(const m of E.feuillages)m.visible=true}})
}
//@@ parements.js
'use strict'
const parements={noms:['taille','brute','chaux','cuite','ardoise','toile','fer','souillure','foule','statue'],px:768,image:null,reste:10,glsl:{}}
Object.assign(airs,{uParois:{value:null},uPare:{value:0},uAbri:{get value(){return typeof lens==='object'&&lens.indoor?1:0}},uMoyP:{value:new Array(10).fill(.5)}})
parements.glsl.tete=`uniform sampler2DArray uParois;uniform float uPare,uAbri,uMoyP[10],uDusk,uNight;float poli=0.,vitre=1.,filtre=0.,creuxM=0.,moule=0.;vec3 reflet=vec3(1.),nMoule=vec3(0.,1.,0.);
 // Tirages au sort sans sinus : moins de calcul, et le même hasard sur toutes les cartes graphiques.
 float al(float n){n=fract(n*.1031+.137);n*=n+33.33;n*=n+n;return fract(n);}
 vec3 al3(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)+vec3(.21,.37,.71));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 vec4 grainde(int c,vec2 uv,float t,vec2 px,vec2 py){return textureGrad(uParois,vec3(uv,float(c)),px/t,py/t);}
 #ifndef GENS // les habitants et les bêtes n'ont ni mur ni toit : leur matière se compile sans
 // ---- L'appareil : un parement se partage en assises, chaque assise en blocs --------------------
 struct Bloc{vec2 p,d;vec3 g;float e,o;}; // place depuis le milieu du bloc, demi-dimensions, trois hasards, distance au joint, distance à l'arête de la pièce
 float lim(float i,float n,float s,float jeu){return i+(n<1e5&&(i<.5||i>n-.5)?0.:(al(i*1.7+s)-.5)*jeu);}
 float bout(float k,float m,float o,float t,float jeu){return m<1e5&&k<.5?o:m<1e5&&k>m+2.*o-.5?m+o:k+(al(k*2.3+t)-.5)*jeu;}
 // d : demi-dimensions du mur (0 : inconnues, l'appareil file) ; v : longueur et hauteur voulues d'un bloc ; jeu : inégalité ; r0 : arrondi des coins.
 Bloc partage(vec2 p,vec2 d,float s,vec2 v,vec2 jeu,float r0){
  Bloc b;float n=d.y>0.?max(1.,floor(d.y*2./v.y+.5)):1e6,h=d.y>0.?d.y*2./n:v.y,q=(p.y+d.y)/h,i=floor(q),a=lim(i,n,s,jeu.y),c=lim(i+1.,n,s,jeu.y);
  if(q<a){c=a;i-=1.;a=lim(i,n,s,jeu.y);}else if(q>c){a=c;i+=1.;c=lim(i+1.,n,s,jeu.y);}
  float l=v.x*mix(.80,1.28,al(i*3.1+s+7.)),m=d.x>0.?max(1.,floor(d.x*2./l+.5)):1e6,w=d.x>0.?d.x*2./m:l,o=d.x>0.?(m>1.5?.5*mod(i,2.):0.):al(i*5.3+s)*9.,x=(p.x+d.x)/w+o,k=floor(x),t=s+i*13.7,e=bout(k,m,o,t,jeu.x),f=bout(k+1.,m,o,t,jeu.x);
  if(x<e){f=e;k-=1.;e=bout(k,m,o,t,jeu.x);}else if(x>f){e=f;k+=1.;f=bout(k+1.,m,o,t,jeu.x);}
  b.d=.5*vec2((f-e)*w,(c-a)*h);b.p=vec2((x-e)*w,(q-a)*h)-b.d;b.g=al3(vec2(k+t*.37,i*1.9+s));// Pas de mortier sur les bords de la pièce : là, c'est une arête.
  bool B1=d.y>0.,B2=d.x>0.;vec2 g=vec2(min(B2&&k<.5?9.:b.d.x+b.p.x,B2&&k>m+2.*o-1.5?9.:b.d.x-b.p.x),min(B1&&i<.5?9.:b.d.y+b.p.y,B1&&i>n-1.5?9.:b.d.y-b.p.y));float r=min(r0,min(b.d.x,b.d.y)*.6);b.e=g.x<r&&g.y<r?r-length(r-g):min(g.x,g.y);b.o=B1&&B2?min(d.x-abs(p.x),d.y-abs(p.y)):9.;return b;}
 // f : 0 moellon à face éclatée, 1 pierre dressée au ciseau.
 vec4 pierre(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,float f,vec3 teinte){
  bool dr=f>.5;float net=1.-smoothstep(.005,.020,pas),loin=1.-smoothstep(.10,.30,pas);vec2 v=dr?vec2(1.02,.465):vec2(.54,.31);if(D.x>0.&&D.x<.40&&D.y<.34)v=D*2.;
  Bloc b=partage(L,D,s,v,dr?vec2(.30,0.):vec2(.42,.34),dr?.012:.045);b.g=mix(vec3(.5),b.g,loin);
  vec2 sens=vec2(b.g.x>.5?1.:-1.,b.g.y>.5?1.:-1.);float moy=uMoyP[dr?0:1];vec4 q=vec4(moy,0.,.5,.5);if(pas<.040)q=grainde(dr?0:1,b.p*sens/1.3+b.g.xy*vec2(5.3,7.7),1.3,px,py); // au loin, la surface d'un bloc n'a plus qu'une teinte : inutile de la lire
  float lum=q.r/moy,j=dr?.0030:.0085,e=b.e-j+(dr?.010:.024)*(q.a-.50)-(dr?.012:.018)*smoothstep(.64,.84,q.b)*net,o=b.o+(dr?.016:.022)*(q.a-.5)-.012*smoothstep(.62,.86,q.b),dedans=smoothstep(-pas*.4,max(dr?.0035:.007,pas*.9),e),creux=(1.-dedans)*min(1.,(dr?.011:.026)/max(pas*1.3,.0001)),t=clamp(e/(dr?.015:.050),0.,1.),bombe=1.-(1.-t)*(1.-t);
  vec3 c=teinte*mix(.80,1.17,b.g.x)*mix(vec3(1.05,1.,.90),vec3(.94,1.,1.08),b.g.y)*pow(lum,dr?1.2:1.4);if(b.g.z>.90)c*=vec3(1.12,.92,.78);else if(b.g.z<.09)c*=vec3(.78,.80,.84);
  c*=1.05;c=mix(c,c*1.30+.012,(1.-smoothstep(.001,max(dr?.014:.022,pas*2.),min(e,o)))*dedans*net*.58);float lb=max(.0045,pas*1.4);c*=1.-.42*(1.-smoothstep(.0,lb,b.o))*.0045/lb; // l'arête s'use la première, et s'éclaircit
  c=mix(c,(b.g.x>.55?vec3(.52,.50,.40):vec3(.50,.33,.075))*(.55+.8*q.r),q.g*smoothstep(.42,.62,b.g.z)*net*.62);
  c=mix(c,teinte*vec3(.58,.53,.47)*(.70+.6*q.r),creux);creuxM=creux;
  float kj=1.-smoothstep(dr?.0022:.005,dr?.0075:.018,pas); // de loin, un joint plus fin qu'un point ne creuse plus : il scintillerait
  return vec4(c,mix(dr?.42:.55,(1.-creux)*(dr?.30+.20*bombe:.20+.58*bombe)-.20*(1.-smoothstep(.0,.012,o)),kj)+(b.g.z-.5)*(dr?.07:.22)*kj+(q.a-.5)*(dr?.36:.74)*net*(1.-creux));}
 vec4 brique(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,vec3 teinte){
  float n=D.y>0.?max(1.,floor(D.y*2./.080+.5)):1e6,h=D.y>0.?D.y*2./n:.080,q=(L.y+D.y)/h,i=floor(q),x=(L.x+D.x)/.236+.5*mod(i,2.)+.07*(al(i+s)-.5),k=floor(x),net=1.-smoothstep(.003,.012,pas);vec2 p=vec2((x-k-.5)*.236,(q-i-.5)*h),g2=vec2(.118,h*.5)-abs(p);
  vec3 g=mix(vec3(.5),al3(vec2(k,i*1.7+s)),1.-smoothstep(.035,.11,pas));vec4 t=vec4(uMoyP[3],0.,.5,.5);if(pas<.022)t=grainde(3,p/.9+g.xy*vec2(3.7,5.1),.9,px,py);
  float e=min(g2.x,g2.y)-.0048+(t.a-.55)*.009,dedans=smoothstep(-pas*.4,max(.003,pas*.9),e),creux=(1.-dedans)*min(1.,.013/max(pas*1.3,.0001)),lum=t.r/uMoyP[3];
  vec3 c=teinte*mix(.92,1.62,g.x)*mix(vec3(1.10,.97,.86),vec3(.98,.98,1.06),g.y)*pow(lum,1.25);if(g.z>.93)c*=vec3(.56,.52,.58);c=mix(c,vec3(.62,.58,.52),t.g*.30*net);
  c=mix(c,c*1.25,(1.-smoothstep(.001,.009,e))*dedans*net*.5);c=mix(c,vec3(.44,.385,.30)*(.6+.8*t.r),creux*.84);creuxM=creux;
  return vec4(c,mix(.28,(1.-creux)*(.34+(g.z-.5)*.18),1.-smoothstep(.0025,.008,pas))+(t.a-.5)*.42*net);}
 // La chaux : gestes de la taloche, fissures ; au pied et aux angles, elle tombe et montre ce qu'elle couvrait.
 vec4 crepi(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,vec3 teinte,float y,vec3 nM,vec4 z){
  vec3 g=al3(vec2(s,3.7));float net=1.-smoothstep(.006,.026,pas);vec2 o=g.xy*7.;vec4 q=grainde(2,L/2.6+o,2.6,px,py),r=vec4(uMoyP[2],0.,.5,.5);if(pas<.014)r=mix(grainde(2,L/1.07+o.yx,1.07,px,py),r,smoothstep(.008,.014,pas));q.g*=smoothstep(.30,.62,g.z);
  float lum=q.r/uMoyP[2]*mix(1.,r.r/uMoyP[2],.6);vec3 c=teinte*pow(lum,1.25)*mix(.94,1.05,g.z);float h=(q.a-.5)*.56*net+(r.a-.5)*.34*net-q.g*.34*net;c*=1.-.30*q.g*net;
  float mur=1.-smoothstep(.2,.6,abs(nM.y)),coin=D.x>0.?exp(-max(0.,D.x-abs(L.x))*4.)*.07+exp(-(L.y+D.y)*5.)*.05:0.,champ=z.a*.60+q.b*.28+r.b*.12+coin+exp(-max(y,0.)*1.6)*.17*step(-.2,y)-(.800-.05*g.x),tombe=smoothstep(-.003,max(.007,pas*1.2),champ)*mur;
  c=mix(c,c*1.10+.012,smoothstep(-.05,-.004,champ)*(1.-tombe)*.8*mur);
  if(tombe>.003){vec4 m=g.y>.45?brique(L,vec2(0.),px,py,pas,s,vec3(.58,.21,.10)):pierre(L,vec2(0.),px,py,pas,s,0.,vec3(.50,.39,.27));m.rgb*=1.-.50*(1.-smoothstep(.0,.045,champ))*net;c=mix(c,m.rgb*.92,tombe);h=mix(h,m.a*.55-.90,tombe);}
  creuxM=tombe*.3;return vec4(c,h);}
 // Une tuile de la rangée R en ce point : milieu, bout arrondi (ou coin rogné), hasards. Quelques-unes ont glissé.
 void piece1(vec2 q,float R,float s,bool ar,out float fx,out float fin,out vec3 g){float x=q.x+.5*mod(R,2.)+(al(R*1.3+s)-.5)*.12,k=floor(x);fx=x-k-.5;g=al3(vec2(k*1.3+s,R*2.1));float f=abs(fx)*2.;fin=1.+(ar?.10-.14*smoothstep(.58,1.,f)*step(.35,g.y):.22*sqrt(max(0.,1.-f*f*.94))-.03)+(g.x-.5)*.09+(g.z>.965?.26:0.);}
 vec4 tuiles(vec2 L,vec2 px,vec2 py,float pas,float s,vec3 teinte,bool ar,vec3 nM,vec4 n){
  vec2 M=ar?vec2(.17,.150):vec2(.204,.205),q=L/M;float net=1.-smoothstep(.006,.030,pas),r=floor(q.y),fx,fin,ombre=0.,t=q.y-r+1.;vec3 g;
  piece1(q,r-1.,s,ar,fx,fin,g);if(t>fin){ombre=exp(-(t-fin)*M.y/.017);t-=1.;piece1(q,r,s,ar,fx,fin,g);} // la rangée du dessus recouvre celle du dessous
  float vari=1.-smoothstep(.07,.20,pas);vec3 G=g;g=mix(vec3(.5),g,vari);vec4 k=vec4(uMoyP[ar?4:3],0.,.5,.5);if(pas<.034)k=grainde(ar?4:3,vec2(fx*M.x,t*M.y)/.85+g.xy*vec2(5.1,3.3),.85,px,py);
  float lum=k.r/uMoyP[ar?4:3],ex=(.5-abs(fx))*M.x-.0016,jx=(1.-smoothstep(0.,max(.0032,pas),ex))*min(1.,.008/max(pas,.0005)),rebord=(1.-smoothstep(.002,.013,(fin-t)*M.y))*net,la=min(t/fin,1.);
  vec3 c=teinte*pow(lum,1.35)*(ar?mix(.80,1.22,g.x)*mix(vec3(.92,1.,1.03),vec3(1.09,.98,1.09),g.y):mix(.80,1.22,g.x)*mix(vec3(1.08,.98,.88),vec3(.93,.96,1.06),g.y));
  if(!ar){if(G.z>.94)c=mix(c,vec3(.66,.29,.13)*lum,.42*vari);if(G.z<.05)c*=mix(1.,.62,vari);}else{if(G.z>.94)c*=mix(1.,1.30,vari);lustre=.42;}
  c*=mix(.84,1.07,la)*(1.-.60*ombre*(.35+.65*net))*(1.-.62*jx);c=mix(c,c*1.34+.008,rebord*.6);c=mix(c,(ar?vec3(.40,.42,.36):vec3(.50,.46,.34))*(.6+.7*k.r),k.g*.45*net);
  float mousse=smoothstep(.62,1.02,n.g*.62+ombre*.22+jx*.25+.34*smoothstep(-.3,.8,dot(nM.xz,-normalize(uJour.xz)))+(n.a-.5)*.5);c=mix(c,vec3(.105,.150,.030)*(.55+.9*k.r),mousse*.60);lustre*=1.-mousse;c*=mix(.86,1.12,n.a);
  return vec4(c,.10+.62*la-jx*.5-ombre*.12+(k.a-.5)*.34*net+(g.y-.5)*.16+mousse*.10);}
 #endif
 vec4 etoffe(vec2 L,vec2 px,vec2 py,float s,vec3 teinte){
  #ifdef GENS
  L*=2.1;px*=2.1;py*=2.1; // les habits : une trame plus fine
  #endif
  vec2 o=al3(vec2(s,1.3)).xy*5.;float pas=max(length(px),length(py)),net=1.-smoothstep(.003,.012,pas);vec4 q=vec4(uMoyP[5],0.,.5,.5);if(net>.0)q=grainde(5,L/.8+o,.8,px,py);vec4 w=texture(uParois,vec3(L/3.1+o.yx,5.));float pli=smoothstep(.15,.85,w.b);
  vec3 c=teinte*pow(mix(1.,q.r/uMoyP[5],net),1.5)*mix(.84,1.10,pli)*mix(1.,.86,w.g);filtre=.55;return vec4(c,(q.a-.5)*.34*net+pli*1.1);}
 #ifndef GENS
 // Fer battu et rouillé, laiton qui verdit dans les creux.
 vec4 ferrure(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,vec3 teinte,bool jaune,vec3 nM){
  float net=1.-smoothstep(.003,.014,pas);vec4 q=grainde(6,L/.62+al3(vec2(s,8.1)).xy*3.,.62,px,py);float lum=q.r/uMoyP[6],bord=D.y>0.?1.-smoothstep(.002,.012,min(D.x-abs(L.x),D.y-abs(L.y))):0.,sale=clamp(q.g*.8+.30*max(0.,-nM.y)+(.5-q.b)*.5,0.,1.);vec3 c;
  if(jaune){float vert=smoothstep(.56,.98,sale);c=mix(teinte*.80*pow(lum,.55),vec3(.13,.30,.23)*(.6+.8*q.r),vert*.72);poli=.62*(1.-vert);reflet=teinte*1.35+.06;c=mix(c,teinte*1.15,bord*.4*net);}
  else{float rou=smoothstep(.34,.80,sale);c=mix((teinte*.75+.022)*pow(lum,1.5),vec3(.17,.070,.030)*(.5+1.*q.r),rou*.78);poli=.34*(1.-rou*.85);reflet=vec3(.72,.76,.84);c=mix(c,c*1.9+.03,bord*.55*net);}
  if(!jaune)q.a=grainde(6,L/.62+al3(vec2(s,8.1)).xy*3.,.62,px*6.,py*6.).a; // le relief se lit plus gros que la couleur : au grain près, chaque carré de quatre points prenait le soleil à sa façon
  return vec4(c,(q.a-.5)*(jaune?.20:.34)*net);}
 #endif
 // Ce qu'un métal ou une vitre renvoie : le ciel de l'heure, la ligne des toits, la rue.
 // f : combien la surface est rugueuse. Le fer battu ne renvoie pas une ligne de toits nette : à chaque creux du martelage, elle sautait d'un carré à l'autre (1er janvier 2027).
 vec3 dehors(vec3 r,float f){float y=clamp(mix(r.y,r.y*.6+.24,f),0.,1.),a=atan(r.x,r.z),t=.17+(.09*sin(a*7.)+.05*sin(a*17.+1.))*(1.-f);vec3 d=mix(vec3(.80,.88,.93),vec3(.24,.52,.90),pow(y,.55)),e=mix(vec3(1.,.58,.33),vec3(.42,.40,.66),pow(y,.6)),n=mix(vec3(.10,.14,.28),vec3(.02,.03,.09),y),c=mix(mix(d,e,uDusk),n,uNight),m=mix(mix(vec3(.50,.45,.38),vec3(.50,.29,.20),uDusk),vec3(.028,.033,.06),uNight)*(.7+.4*mix(step(.5,fract(a*4.7)),.5,f));
  return mix(m*.62,mix(m,c,smoothstep(t-.03-.36*f,t+.05+.36*f,r.y)),smoothstep(-.10-.5*f,.02+.3*f,r.y));}
 vec3 dehors(vec3 r){return dehors(r,0.);}
 // Dans une salle, l'or et le fer renvoient la salle : un plancher sombre, des murs chauds, un plafond dans l'ombre, quatre fenêtres à croisillons et des flammes. Renvoyer le ciel les laissait plats comme du carton jaune.
 vec3 salle31(vec3 r,float f){float a=atan(r.x,r.z)*.63662+.13,y=r.y;vec3 c=mix(vec3(.190,.115,.065),vec3(.45,.32,.20),smoothstep(-.26-.30*f,.05+.34*f,y));c=mix(c,vec3(.085,.056,.042),smoothstep(.50-.22*f,.74+.2*f,y));
  float x=abs(fract(a)-.5),w=1.-smoothstep(.100,.112+.20*f,x),h=smoothstep(.10-.1*f,.13+.1*f,y)*(1.-smoothstep(.50-.1*f,.53+.14*f,y)),croix=mix((1.-.72*(1.-smoothstep(.006,.012,x)))*(1.-.72*(1.-smoothstep(.010,.018,abs(y-.33)))),.75,f);
  c=mix(c,mix(vec3(1.25,1.28,1.30),vec3(.40,.46,.70),uNight*.8)*croix,w*h*(1.-.45*f));float z=fract(a+.5)-.5;return c+vec3(1.9,1.15,.48)*exp(-(z*z*220.+(y-.60)*(y-.60)*90.)*(1.-.75*f))*(1.-.55*f);}
 #ifndef GENS
 // Vitraux de losanges sertis de plomb : chacun penche à peine, donc renvoie un autre morceau de ciel. Le soir, la lampe est derrière.
 vec4 verre(vec2 L,vec2 D,vec3 teinte,vec3 nM){
  vec2 p=vec2(dot(vSol.xz,normalize(vec2(-nM.z,nM.x)+1e-5)),vSol.y)/vec2(.150,.200),q=vec2(p.x+p.y,p.x-p.y),i=floor(q),f=abs(fract(q)-.5);float pas=max(length(fwidth(p)),1e-4),fin=1.-smoothstep(.22,.60,pas),plomb=smoothstep(.462-pas*1.2,.462+pas*.3,max(f.x,f.y))*fin*min(1.,.05/max(pas,.02)+.25);vec3 g=mix(vec3(.5),al3(i),fin);
  vec3 v=normalize(cameraPosition-vSol+vec3(0.,uHausse,0.)),n=normalize(nM+(g-.5)*vec3(.16,.13,.16)),r=reflect(-v,n);float F=.20+.72*pow(1.-clamp(dot(v,n),0.,1.),2.6),b=D.y>0.?smoothstep(0.,.20,min(D.x-abs(L.x),D.y-abs(L.y))):1.;
  poli=-F*(1.-plomb);reflet=dehors(r);vitre=(1.-.90*plomb)*mix(.58,1.10,g.y)*mix(.45,1.,b);return vec4(mix(teinte*vec3(.50,.66,.80)*mix(.70,1.25,g.x)*mix(.62,1.,b),vec3(.040,.042,.050),plomb),plomb*.55);}
 // La pierre sculptée : le grain vient de trois côtés à la fois, sans joint ni couture.
 vec4 sculptee(vec3 teinte,vec3 nM){
  vec2 T=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x-67.);float doux=smoothstep(.36,.24,length(vec3(T.x,vSol.y-2.56,T.y+.24))),pas=length(fwidth(vSol)),net=(1.-smoothstep(.004,.016,pas))*(1.-.72*doux); // le visage de la statue reste poli
  float creuxS=0.,arete=0.;if(vCode.y>.5&&vCode.y<2.5){ // 1 : relief tel quel, 2 : en miroir. Là où l'image montre autre chose que ce côté de la pierre, la forme garde la main.
   vec4 m=texture(uParois,vec3(vPiece.xy,9.));vec3 o=normalize(m.xyz*2.-1.+vec3(0.,1e-4,0.));if(vCode.y>1.5)o.x=-o.x;nMoule=vec3(o.x*uPlan.x+o.z*uPlan.y,o.y,o.z*uPlan.x-o.x*uPlan.y);moule=smoothstep(.30,.64,dot(nM,nMoule));nM=normalize(mix(nM,nMoule,moule));creuxS=smoothstep(.46,.10,m.a)*moule;arete=smoothstep(.56,.86,m.a)*moule;}
  vec3 w=pow(abs(nM),vec3(5.));w/=w.x+w.y+w.z;vec3 P=vSol/.95;vec4 q=texture(uParois,vec3(P.zy,0.))*w.x+texture(uParois,vec3(P.xz+.31,0.))*w.y+texture(uParois,vec3(P.xy+.57,0.))*w.z,b=texture(uParois,vec3(vec2(vSol.x+vSol.z*.8,vSol.y)/2.7+.2,1.)),n=texture(uParois,vec3(vec2(vSol.x+vSol.z*.7,vSol.y)/2.3,7.));
  float lum=mix(1.,q.r/uMoyP[0],.62*(1.-.6*doux))*mix(1.,b.r/uMoyP[1],.5*(1.-.7*doux)),veine=smoothstep(.030,.0,abs(b.b-.5))*(1.-doux)*.16;vec3 c=teinte*lum*mix(.93,1.08,n.a)*mix(vec3(1.03,1.,.94),vec3(.98,1.,1.03),b.b);c*=1.-veine;c=mix(c,vec3(.50,.49,.40)*(.5+.8*q.r),q.g*.34*net*smoothstep(-.2,.6,nM.y+.3));
  c*=1.-.26*n.r*(1.-smoothstep(.3,.8,abs(nM.y)));c=mix(c,c*1.14+.012,smoothstep(.45,.95,nM.y)*.6);c*=mix(vec3(1.),vec3(.50,.47,.40),creuxS*.85);c=mix(c,c*1.24+.014,arete*.7); // la crasse dort dans les creux, les arêtes blanchissent
  // Le jet goutte sur la pierre, sous le mufle du lion : une traînée sombre et luisante.
  float g=smoothstep(.085,.015,abs(T.x+.018*sin(vSol.y*11.)))*smoothstep(1.73,1.62,vSol.y)*smoothstep(.10,-.16,T.y)*step(length(T),1.);c*=1.-.40*g;lustre=max(lustre,.55*g);
  return vec4(c,(q.a-.5)*.30*net+(b.a-.5)*.16*(1.-doux));}
 // Le temps : coulures sous les corniches, éclaboussures au pied, mousse à l'ombre et dans les joints, algues au ras de l'eau, grande nuance d'un bout à l'autre du mur.
 void patine(inout vec4 r,vec2 L,vec2 D,vec3 nM,float y,float ville,vec4 q){
  if(uAbri>.5)return; // ni pluie, ni mousse, ni éclaboussures à l'intérieur
  float mur=1.-smoothstep(.35,.75,abs(nM.y));r.rgb*=mix(.84,1.13,q.a);
  if(mur>0.){ // à plat, rien ne coule et rien ne pousse
   float haut=D.y>0.?max(0.,D.y-L.y):1.1,sol=step(-.35,y)*mur,coul=q.r*mur*(D.y>.30?exp(-haut*1.05)*1.35+.12:.40)*smoothstep(.0,.09,haut+.03);
   r.rgb*=1.-vec3(.40,.45,.50)*min(coul,1.);float pied=smoothstep(.95,.0,y+(q.a-.5)*.7)*sol;r.rgb*=1.-vec3(.40,.47,.55)*(pied*.72);
   float nord=smoothstep(-.1,.9,dot(nM.xz,-normalize(uJour.xz))),m=q.g*(.16+.80*smoothstep(1.05,.0,y)*sol+.26*nord*mur)+creuxM*.34*smoothstep(1.7,.1,y)*step(-.35,y)+(q.b-.35)*.22+(r.a-.4)*.30;m=smoothstep(.50,.80,m*(ville*.35+.65))*mur;
   if(m>0.){r.rgb=mix(r.rgb,mix(vec3(.085,.118,.030),vec3(.205,.215,.062),clamp(r.a*1.1,0.,1.))*(.55+.9*q.a),m*.70);r.a+=m*.10;}}
  if(ville>0.){float algue=smoothstep(-1.62,-2.15,vSol.y)*ville,mouille=max(algue,smoothstep(3.3,2.6,length(vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x-67.)))*smoothstep(.62,.47,vSol.y)*.55*ville);
   if(mouille>.01){r.rgb*=1.-.45*mouille;r.rgb=mix(r.rgb,vec3(.055,.095,.028)*(.5+q.a),algue*(.35+.6*q.g));lustre=max(lustre,.5*mouille);}}}
 #endif
 // Rend le relief ; change la teinte. nM : normale dans le monde.
 float parement(inout vec3 c,vec3 nM){
  #ifdef GENS
  vec4 r=etoffe(vPiece.xy,dFdx(vPiece.xy),dFdy(vPiece.xy),1.,c);filtre=0.;
  #else
  float k=vCode.x,f=vCode.y,s=k==17.?1.:mod(vCode.z,128.)*1.37+1.;vec2 L=vPiece.xy,D=vPiece.zw,px=dFdx(L),py=dFdy(L),P=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float ville=smoothstep(38.,44.,P.y),y=vSol.y+1.6*smoothstep(18.,29.2,P.x)*ville;vec4 r;
  float pas=max(length(px),length(py));vec4 ten=vec4(0.);if(k!=0.&&k!=9.&&uAbri<.5)ten=texture(uParois,vec3((k==17.?vec2(P.x+P.y,vSol.y):L)/5.6+al3(vec2(s,5.9)).xy*7.,7.)); // le temps qui passe : une seule lecture pour toute la pièce, et rien de tel dans une salle fermée
  if(k==2.||k==10.){r=pierre(L,D,px,py,pas,s,k==10.?1.:0.,c);patine(r,L,D,nM,y,ville,ten);}
  else if(k==1.){r=crepi(L,D,px,py,pas,s,c,y,nM,ten);patine(r,L,D,nM,y,ville,ten);}
  else if(k==7.){r=brique(L,D,px,py,pas,s,c);patine(r,L,D,nM,y,ville,ten);}
  else if(k==4.)r=tuiles(L,px,py,pas,s,c,f==1.,nM,ten);
  else if(k==9.)r=etoffe(L,px,py,s,c);
  else if(k==17.){r=sculptee(c,nM);patine(r,vec2(P.x+P.y,vSol.y),vec2(0.),nM,y,ville,ten);}
  else if(f==3.)r=verre(L,D,c,nM);
  else r=ferrure(L,D,px,py,pas,s,c,f==1.,nM);
  #endif
  c=r.rgb;return r.a;}`
parements.glsl.teinte=`vec4 weave=vec4(.5);vec3 nMonde=normalize(vNormal)*mat3(viewMatrix);bool couvert=false,ess=uPret>.5&&(vCode.x==3.||vCode.x==6.||vCode.x==11.||vCode.x>12.5&&vCode.x<16.5),par=uPare>.5&&(
 #ifdef GENS
 vCode.x==9.);
 #else
 vCode.x==0.?vCode.y!=2.:vCode.x==1.||vCode.x==2.||vCode.x==4.||vCode.x==7.||vCode.x==9.||vCode.x==10.||vCode.x==17.);
 #endif
 //avant
 if(couvert){} // sous une neige épaisse (neige.js), rien ne se voit : rien ne se calcule
 else if(ess){weave=vec4(.5,.5,.5,essence(diffuseColor.rgb,nMonde,vSol.y));}
 else if(par){weave=vec4(.5,.5,.5,parement(diffuseColor.rgb,nMonde));}
 else{weave=texture(uLayers,vec3(vUvw.xy,vCode.x>16.5?1.:vCode.x>12.5?3.:vCode.x));diffuseColor.rgb*=weave.rgb*2.;}`
parements.glsl.eclat=`if(poli!=0.||filtre>0.){vec3 vers=normalize(vViewPosition),J=(viewMatrix*vec4(uJour,0.)).xyz;float teint=max(dot(diffuseColor.rgb,vec3(.3333))*.3183,.0015),direct=min(dot(reflectedLight.directDiffuse,vec3(.3333))/teint,6.),autour=min(dot(reflectedLight.indirectDiffuse,vec3(.3333))/teint,4.);
  if(poli<0.){outgoingLight=mix(outgoingLight,reflet,-poli)+vec3(1.,.93,.80)*direct*.05*pow(max(0.,dot(normal,normalize(vers+J))),90.);}
  else if(poli>0.){float nv=clamp(dot(normal,vers),0.,1.),F=mix(.42,1.,pow(1.-nv,3.));vec3 r=(vec4(reflect(-vers,normal),0.)*viewMatrix).xyz;float f31=1.-smoothstep(.34,.58,poli);outgoingLight=outgoingLight*(1.-mix(.45,1.06,uAbri)*poli)+(uAbri>.5?salle31(r,f31)*mix(1.75,1.25,F):dehors(r,f31))*reflet*poli*F*min(1.,autour*.42)+mix(vec3(1.,.95,.85),reflet,.5)*direct*poli*(.34*pow(max(0.,dot(normal,normalize(vers+J))),38.));}
  if(filtre>0.)outgoingLight+=diffuseColor.rgb*pow(max(0.,dot(-vers,J)),2.)*filtre*autour*.30;}
 `
parements.assembler=()=>layered?{tete:essences.glsl.tete+parements.glsl.tete,teinte:parements.glsl.teinte,eclat:parements.glsl.eclat+essences.glsl.eclat}:essences.glsl
parements.lire=()=>{
 const E=parements,t=E.image=planches.image(E.px,E.noms.length,4)
 return planches.pile(t,E.noms.map(nom=>'mur-'+nom+'.webp?v=20'),{avant(){airs.uPare.value=0},vue:(k,clarte)=>{airs.uMoyP.value[k]=max(.05,clarte);E.reste--},fini:()=>{airs.uParois.value=t;airs.uPare.value=1}})
}
if(layered&&typeof Image==='function'&&typeof setTimeout==='function'&&typeof document.createElement==='function'){const demarre=()=>!pageLue()?setTimeout(demarre,80):parements.lire();setTimeout(demarre,260)}
//@@ armure.js
'use strict'
const chaleur31=`vec3 chaleur31(vec3 c,vec3 a,float m){float x=max(a.r,.02);vec2 t=a.gb/x;float o=t.x>1.?0.:smoothstep(.34,.62,1.-t.y)*smoothstep(.20,.36,t.x);if(o<=0.)return c;
  const vec3 w=vec3(.30,.56,.14);float L=dot(c,w),s=smoothstep(.06,.95,L),r=max(c.r,.001);
  vec2 l=mix(t*vec2(.93+.11*s,1.05+.6*s)+vec2(0.,.02+.10*s),mix(min(t,vec2(.50,.06)),mix(t,vec2(1.),vec2(.58,.34)),s),m);vec3 q=vec3(1.,min(c.gb/r,l));
  return mix(c,q*(L*mix(1.+.32*smoothstep(.20,.60,a.r),1.04,s)/dot(q,w)),o);}`
const hue={metal:0,trim:1,brass:2,gold:3,cloth:4,lining:5,leather:6,mail:7,ink:8,bright:9,plumeA:10,plumeB:11,ivory:12,wood:13,edge:14,core:15,peau:16,camp:17,lin:18,laque:19,noire:20,crin:21,os:22,blanche:23,ecaille:24,cuir:25,iris:26,fil0:27,fil1:28,fil2:29,fil3:30,fil4:31,fil5:32,fil6:33,fil7:34}
const joints=['body','shoulderL','shoulderR','upperL','upperR','elbowL','elbowR','foreL','foreR','fistL','fistR','thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR','plastron','heaume','ecu','arme','cimier']
const boned=20
let fineness=R.software?.5:.8;const seg=n=>max(3,Math.round(n*fineness))
class Smith extends Mason{
 constructor(){super(true);this.role=0}
 color(c){this.role=c;return this}
 on(name){this.limb=[joints.indexOf(name),0,0,0];return this}
 vert(x,y,z,nx,ny,nz,u,v,layer,sway,glow,k=1){const n=super.vert(x,y,z,nx,ny,nz,0,0,0,0,0,1),i=n*3;this.K[i]=this.role;this.K[i+1]=k*this.tone;this.K[i+2]=0;return n}
 patch(fn,nu,nv,c,{out=[0,0,0],both=false}={}){
  this.color(c);const first=this.n,t0=this.idx.length,o=this.point(...out)
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=fn(i/nu,j/nv,i,j),q=this.vert(p[0],p[1],p[2],0,1,0,0,0,0,0,0,p[3]??1);if(p[4])this.K[q*3+2]=p[4]}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*(nu+1)+i,b=a+nu+1;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}
  let sum=0;const P=this.P,I=this.idx
  for(let k=t0;k<I.length;k+=3){const [a,b,d]=[I[k]*3,I[k+1]*3,I[k+2]*3],ax=P[a]-o.x,ay=P[a+1]-o.y,az=P[a+2]-o.z,bx=P[b]-o.x,by=P[b+1]-o.y,bz=P[b+2]-o.z,cx=P[d]-o.x,cy=P[d+1]-o.y,cz=P[d+2]-o.z;sum+=ax*(by*cz-bz*cy)+ay*(bz*cx-bx*cz)+az*(bx*cy-by*cx)}
  if(sum<0)for(let k=t0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}
  this.smooth(first,t0)
  if(both){const n=this.n-first,t1=I.length;for(let i=0;i<n;i++){const s=first+i,j=s*3;this.vert(0,0,0,0,1,0);const d=(this.n-1)*3;for(let k=0;k<3;k++){this.P[d+k]=this.P[j+k];this.N[d+k]=-this.N[j+k];this.K[d+k]=this.K[j+k]}this.K[d+1]*=.82}for(let k=t0;k<t1;k+=3)this.tri(I[k]+n,I[k+2]+n,I[k+1]+n)}
  return this
 }
 smooth(first,t0){
  const P=this.P,N=this.N,I=this.idx,sum=new Map(),keys=[]
  for(let i=first;i<this.n;i++){const j=i*3,k=Math.round(P[j]*1500)+','+Math.round(P[j+1]*1500)+','+Math.round(P[j+2]*1500);keys.push(k);if(!sum.has(k))sum.set(k,[0,0,0])}
  for(let k=t0;k<I.length;k+=3){
   const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2]
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
   for(const i of [I[k],I[k+1],I[k+2]]){const s=sum.get(keys[i-first]);s[0]+=nx;s[1]+=ny;s[2]+=nz}
  }
  for(let i=first;i<this.n;i++){const s=sum.get(keys[i-first]),L=hypot(...s)||1;for(let k=0;k<3;k++)N[i*3+k]=s[k]/L}
  return this
 }
 tube(profile,c,{sz=1,ridge=0,rw=.17,n=28,a0=0,a1=tau,cx=0,cz=0,wave=0,waves=9,y=0}={}){
  const rows=profile.length-1
  return this.patch((u,v,i,j)=>{const [r,h,k=1]=profile[j],a=a0+(a1-a0)*u,off=abs(angleDiff(a,0)),b=ridge*Math.exp(-off*off/(2*rw*rw)),w=wave?wave*(j/rows)*cos(a*waves):0;return [cx+r*sin(a),y+h+w,cz-(r*sz+b)*cos(a),k]},seg(n),rows,c,{out:[cx,y+(profile[0][1]+profile[rows][1])/2,cz]})
 }
 shell(rx,ry,rz,b0,b1,c,{a0=0,a1=tau,n=22,m=5,lip=.013,ridge=0,rw=.2,x=0,y=0,z=0}={}){
  const M=seg(m)+2
  return this.patch((u,v,i,j)=>{
   const a=a0+(a1-a0)*u,t=clamp((j-(b0>0?1:0))/(M-1-(b0>0?1:0))),b=b0+(b1-b0)*t,off=abs(angleDiff(a,0)),s=1+(j===M?-lip*1.9/rx:j===M-1?lip*.6/rx:b0>0&&j===0?-lip*1.6/rx:0)+ridge/rx*Math.exp(-off*off/(2*rw*rw))*sin(b)
   return [x+rx*s*sin(b)*sin(a),y+ry*s*cos(b)-(j===M?.004:0),z-rz*s*sin(b)*cos(a),j===M?.6:b0>0&&j===0?.55:1]
  },seg(n),M,c,{out:[x,y,z]})
 }
 stud(x,y,z,r,c,flat=.6,n=8){return this.ball(x,y,z,r,r,r*flat,c,0,seg(n))}
 suitGeometry(){
  const g=new T.BufferGeometry(),n=this.n,dye=new Float32Array(n*3),bone=new Uint16Array(n*4),w=new Float32Array(n*4)
  for(let i=0;i<n;i++){dye[i*3]=this.K[i*3];dye[i*3+1]=this.K[i*3+1];dye[i*3+2]=this.K[i*3+2];bone[i*4]=this.J[i*4];w[i*4]=1}
  g.setAttribute('position',new T.BufferAttribute(this.P.slice(0,n*3),3));g.setAttribute('normal',new T.BufferAttribute(this.N.slice(0,n*3),3));g.setAttribute('dye',new T.BufferAttribute(dye,3))
  g.setAttribute('skinIndex',new T.BufferAttribute(bone,4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4));g.setIndex(n>65535?new T.BufferAttribute(new Uint32Array(this.idx),1):new T.BufferAttribute(new Uint16Array(this.idx),1))
  g.computeBoundingSphere();return g
 }
}
Smith.prototype.hoop=function(r,y,t,c,{sz=1,n=20,x=0,z=0,a0=0,a1=tau,m=4}={}){
 this.color(c);const N=seg(n),K=max(4,seg(m)),first=this.n
 for(let i=0;i<=N;i++)for(let j=0;j<=K;j++){const a=a0+(a1-a0)*i/N,h=tau*j/K,s=sin(a),k=cos(a),q=t*cos(h);this.vert(x+(r+q)*s,y+t*sin(h),z-(r*sz+q)*k,s*cos(h),sin(h),-k*cos(h))}
 for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=first+i*(K+1)+j,b=a+K+1;this.tri(a,a+1,b);this.tri(a+1,b+1,b)}
 return this
}

const suitRoles={brass:[0xf5ab39,1],gold:[0xffdc77,1],leather:[0x5a2f2a,.12],mail:[0x3a3f55,.34],ink:[0x211c31,.06],bright:[0xd6e6f8,1],ivory:[0xf4e6cc,.2],wood:[0x613326,.08],edge:[0xe6f6ff,1],core:[0xbad8f5,1],camp:blue,lin:0xf1ece0,laque:[0x97131a,.6],noire:[0x16151c,.6],crin:[0xeee7d8,.1],os:[0xe4d6b6,.16],blanche:[0xf1ede4,.6],ecaille:[0x3f9c82,1],cuir:[0x3f9c82,1],iris:[0xffae24,-.5]}
const shine={value:1};let mirrorSky=null
const scarMax=14,bosseMax=10,noScars=()=>({count:{value:0},at:{value:Array.from({length:scarMax},()=>new T.Vector4(0,0,0,-1))},way:{value:Array.from({length:scarMax},()=>new T.Vector4())},wear:{value:new Float32Array(joints.length)},sali:{value:new T.Vector2()},bosses:{value:0},bosseAt:{value:Array.from({length:bosseMax},()=>new T.Vector4(0,0,0,-1))},bosseVers:{value:Array.from({length:bosseMax},()=>new T.Vector4(0,0,0,1))},bosseLong:{value:Array.from({length:bosseMax},()=>new T.Vector4(1,0,0,1))}})
const nbTeintes9=Object.keys(hue).length
function suitMaterial(data){
 const palette=data?.palette||Array.from({length:nbTeintes9},()=>new T.Vector4(.5,.5,.5,0)),motif=data?.motif||{value:0},scars=data?.scars||noScars(),plis=data?.plis||{value:Array.from({length:7},()=>new T.Vector4(0,0,0,0))}
 const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xfef5e6,shininess:54});m.userData={palette,motif,scars,plis,suit:true};if(mirrorSky)m.envMap=mirrorSky
 m.customProgramCacheKey=()=>'armure'
 m.onBeforeCompile=shader=>{
  shader.uniforms.palette={value:palette};shader.uniforms.motif=motif;shader.uniforms.shine=shine;shader.uniforms.plis=plis;Object.assign(shader.uniforms,{scars:scars.count,scarAt:scars.at,scarWay:scars.way,wear:scars.wear,sali:scars.sali,bosses:scars.bosses,bosseAt:scars.bosseAt,bosseVers:scars.bosseVers,bosseLong:scars.bosseLong})
  shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 dye;uniform vec4 palette[${nbTeintes9}];uniform float wear[${joints.length}];varying vec4 vDye;varying float vPlate,vTon;varying vec3 vRest;varying vec2 vScar;
   uniform int bosses;uniform vec4 bosseAt[${bosseMax}],bosseVers[${bosseMax}],bosseLong[${bosseMax}];
   #ifndef USE_SKINNING
   attribute vec4 skinIndex;
   #elif __VERSION__>=300
   // La jupe tourne vers le dehors autour du bas de la ceinture, volet par volet (même calcul que plier, ajustage.js).
   uniform vec4 plis[7];float volet(int i){return plis[i/4][i%4];}
   void plier(inout vec3 p,inout vec3 n,float w){
    if(w<.7){vec2 o=vec2(-.97,.243);float R0=plis[6].y/length(vec2(o.x,o.y/max(plis[6].z,.1))),a=dot(p.xz,o)-R0,b=p.y-plis[6].x,c=cos(plis[6].w),s=sin(plis[6].w),u=dot(n.xz,o);p=vec3(p.x+o.x*(a*c-b*s-a),plis[6].x+b*c+a*s,p.z+o.y*(a*c-b*s-a));n.xz+=o*(u*(c-1.)-n.y*s);n.y=n.y*c+u*s;return;} // le fourreau, d'un bloc
    float r=max(length(p.xz),1e-4);vec2 e=p.xz/r;float b=p.y-plis[6].x,k=mod(atan(e.x,-e.y)*3.8197186+24.,24.);int i=min(23,int(k)),j=i==23?0:i+1;
    float R0=plis[6].y/length(vec2(e.x,e.y/max(plis[6].z,.1))),a=r-R0,q=mix(volet(i),volet(j),k-float(i))*w*clamp(-b/.012,0.,1.)*(1.-.4*smoothstep(.27,.43,length(vec2(a,b)))),c=cos(q),s=sin(q),R1=R0+a*c-b*s,u=dot(n.xz,e);p=vec3(e.x*R1,plis[6].x+b*c+a*s,e.y*R1);n.xz+=e*(u*(c-1.)-n.y*s);n.y=n.y*c+u*s;}
   #endif`)
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
   #if defined(USE_SKINNING)&&__VERSION__>=300
   vec3 plie=position;if(dye.z>.02&&dye.z<.5&&skinIndex.x<.5)plier(plie,objectNormal,min(1.,dye.z/.48));
   #endif`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
   #if defined(USE_SKINNING)&&__VERSION__>=300
   transformed=plie;
   #endif
   int role=int(dye.x+.5);vDye=palette[role];vDye.rgb*=dye.x>22.5&&dye.x<26.5?dye.y*1.32:dye.y;vPlate=dye.x>26.5?.05+dye.z*.2:dye.x<.5?1.:dye.x>6.5&&dye.x<7.5?-1.:dye.x>15.5&&dye.x<16.5?.25:dye.x>18.5&&dye.x<20.5||dye.x>22.5?2.+clamp(dye.y-1.,0.,.9):dye.x>21.5?4.:0.; // 2 et plus : laque, avec ce que l\u2019arête a de vif ; 4 : os ; .25 : peau
   // Le dragon (atelier/gueule.py) : la teinte sombre au creux, la claire au dos, un ourlet d'or pâle au-delà de 1,2. .40 : écaille taillée ; .41 à .47 : cuir, lisse puis écaillé ; .35 : l'\u0153il.
   if(dye.x>23.5&&dye.x<26.5){if(dye.x>25.5)vPlate=.35;else{vDye.rgb=mix(palette[1].rgb*.8,palette[0].rgb,smoothstep(.30,.88,dye.y))*clamp(dye.y*1.08,.22,1.12);vDye.rgb=mix(vDye.rgb,vec3(1.,.70,.25),.80*smoothstep(1.14,1.34,dye.y));vDye.a=.9;vPlate=dye.x<24.5?.40:dye.z>.4?.41:.47;}}
  vTon=min(dye.y,1.);vRest=position;int piece=int(skinIndex.x+.5);vScar=vec2(skinIndex.x,wear[piece]);
   // La tôle s'enfonce au point frappé et se relève en bourrelet tout autour ; ce qui est dessous s'enfonce avec elle.
   for(int i=0;i<${bosseMax};i++){if(i>=bosses)break;float w=bosseAt[i].w;if(abs(w-skinIndex.x)>.5&&!(w>18.5&&w<19.5&&skinIndex.x<.5))continue;
    vec3 d=position-bosseAt[i].xyz,l=bosseLong[i].xyz,g=normalize(bosseVers[i].xyz);float h=dot(d,g);if(h>.24)continue;d-=g*h*(h>0.?1.:.6);d-=l*dot(d,l)*(1.-1./bosseLong[i].w);if(abs(dye.x-8.)<.5&&dye.y<.42){float e9=length(d)/(bosseVers[i].w+.16);e9=max(0.,1.-e9*e9);transformed+=g*(length(bosseVers[i].xyz)+.04)*e9;if(position.z>-.18||position.y>.16)vDye.rgb=mix(vDye.rgb,palette[0].rgb*.40,smoothstep(0.,.08,e9));continue;} // la doublure noire a peu de sommets : elle recule large, sinon elle crève le fond d'un creux étroit ; et là où deux lames s'écartent, loin de la vue, elle prend l'ombre de la tôle
    float q=length(d)/bosseVers[i].w;if(q<1.7){float k=max(0.,1.-q*q);float c=k*k;transformed+=bosseVers[i].xyz*(c-(abs(dye.x-8.)<.5?0.:.24)*exp(-22.*(q-1.14)*(q-1.14)));if(abs(dye.x-8.)<.5)transformed+=g*.05*smoothstep(0.,.5,k);}}
   // Le fil d'une lame usée se creuse de petites brèches.
   if(dye.z>.5&&vScar.y>.02){float nick=fract(sin(floor(position.z*31.)*12.9+sign(position.x)*4.1)*43.7);transformed.x-=sign(position.x)*.026*smoothstep(.62-.3*vScar.y,1.,nick)*min(1.,vScar.y*1.6);}`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   ${chaleur31}
   uniform float motif,shine;varying vec4 vDye;varying float vPlate,vTon;varying vec3 vRest;varying vec2 vScar;
   uniform vec2 sali;uniform int scars;uniform vec4 scarAt[${scarMax}],scarWay[${scarMax}];uniform int bosses;uniform vec4 bosseAt[${bosseMax}],bosseVers[${bosseMax}],bosseLong[${bosseMax}];
   float grit(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}
   // Le même grain avec sa pente exacte : dérivé pixel par pixel, il ne se voit plus par carrés de quatre.
   vec4 pentu(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),v=6.*f*(1.-f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,u.z),w=b-a;vec2 e=mix(c.xz,c.yw,u.x),z=mix(w.xz,w.yw,u.x);return vec4(v*vec3(mix(c.y-c.x,c.w-c.z,u.y),e.y-e.x,mix(z.x,z.y,u.y)),mix(e.x,e.y,u.y));}
   // Le motif ciselé dans la tôle : sa hauteur, et dans cisele sa pente exacte. Tirée des pixels voisins, elle jetait un éclair blanc au bord de chaque écaille.
   vec3 cisele;
   float relief(vec3 p){ // 1 martelé, 2 cannelé, 3 écailles, 4 gravé, 5 damas
    if(motif<.5)return 0.;
    if(motif<1.5){vec3 q=p*17.,v=vec3(0.);float s=.3;for(int i=0;i<8;i++){vec3 o=vec3(mod(float(i),2.),mod(floor(float(i)/2.),2.),floor(float(i)/4.)),k=floor(q-.5+o)+.5,r=fract(sin(vec3(dot(k,vec3(12.9,78.2,37.7)),dot(k,vec3(39.3,11.1,83.1)),dot(k,vec3(73.1,52.2,9.7))))*4375.5)-.5,w=q-k-r*.5;float e=max(0.,1.-dot(w,w)*1.5625);s+=e*e*e;v+=w*(e*e);}cisele=v*(36.7/s);return clamp(.35-.35*log(s),0.,1.);} // chaque coup laisse une cuvette ronde, et les bords se fondent : un cône par coup jetait des éclats durs
    float a=atan(p.x,-p.z);vec3 da=vec3(-p.z,0.,p.x)/max(dot(p.xz,p.xz),.0009);
    if(motif<2.5){float s=sin(a*9.);cisele=da*(5.58*cos(a*9.)*sign(s));return abs(s)*.62;}
    if(motif<3.5){float y=p.y*13.,x=a*4.7746,k=floor(y);for(int i=1;i>=0;i--){float r=k+float(i),dx=fract(x+mod(r,2.)*.5)-.5,dy=(y-r)*.62;if(dx*dx+dy*dy<.25||i==0){cisele=da*(-8.594*dx)-vec3(0.,8.866,0.);return clamp(.35-1.1*dy-.9*dx*dx,0.,1.);}}} // chaque écaille bombe et se relève vers sa pointe
    if(motif<4.5){float x=a*3.,y=p.y*13.,u=x*3.+2.2*sin(y),w=y*1.5-1.7*cos(x*2.),s=sin(u)*cos(w),t=clamp((abs(s)-.16)/.14,0.,1.);cisele=(da*(3.*(3.*cos(u)*cos(w)-3.4*sin(x*2.)*sin(u)*sin(w)))+vec3(0.,13.*(2.2*cos(y)*cos(u)*cos(w)-1.5*sin(u)*sin(w)),0.))*(21.43*t*(1.-t)*sign(s));return t*t*(3.-2.*t)*.5;}
    float s=sin(p.y*46.+5.*sin(p.x*13.+p.z*9.)+3.*sin(p.z*21.));return smoothstep(-.3,.3,s)*.22;
   }
   // Cotte de mailles : des rangs d'anneaux décalés, qui se fondent en gris de loin. x : anneau, y : fondu.
   float couche9=0.;
   float anneau9(vec3 p,float tour){vec2 q=couche9>.5?p.xz*54.:vec2(atan(p.x,-p.z)*.15915*tour,p.y*54.);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;f.y*=.82;return smoothstep(.17,.05,abs(length(f)-.35))*(.75+.5*f.y);}
   vec2 mailles(vec3 p,float tour){return vec2(anneau9(p,tour),clamp(1.75-length(fwidth(p))*85.,0.,1.));}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
   // L'éclat dépasse 1 pour un métal teint à la cuve (cuve.js) : il garde un reflet, même tout noir. Au-delà de 1,3 : un émail, sous son verre.
   diffuseColor.rgb=vDye.rgb;vec3 dX9=dFdx(vRest),dY9=dFdy(vRest);vec2 trait9=vec2(0.); // trait9 : la pente d'un motif d'un pixel au suivant, calculée au pixel même ; tirée du voisin par la carte, elle se voyait par carrés de quatre
   bool email12=vDye.a>1.3;float gloss=email12?.62:clamp(vDye.a,0.,1.),noir12=vDye.a>1.02&&!email12?.075:0.;float carved=0.;cisele=vec3(0.);if(vPlate>.5&&vPlate<1.5&&motif>.5){float net=clamp(1.5-length(fwidth(vRest))*105.,0.,1.);carved=mix(.5,relief(vRest),net);cisele*=.021*net;diffuseColor.rgb*=motif>4.5?mix(.62,1.14,carved*4.5):motif>3.5?mix(.6,1.08,carved*2.):mix(.8,1.1,carved);}
   if(vPlate<-.5){float T9=vScar.x<.5||vScar.x>18.5?116.:34.;vec3 n9=cross(dX9,dY9);couche9=n9.y*n9.y>.55*dot(n9,n9)?1.:0.;vec2 m=mailles(vRest,T9);trait9=vec2(anneau9(vRest+dX9,T9)-m.x,anneau9(vRest+dY9,T9)-m.x)*(.01155*m.y);diffuseColor.rgb*=mix(1.05,.42+2.1*m.x,m.y);gloss=mix(gloss,.12+.95*m.x,m.y);}
   // L'emblème d'un écu : un relief émaillé, lisse et bombé. Deux ou trois reprises du pinceau, jamais de trame : couché en points de broderie, il semblait fait de petits traits.
   if(vPlate>.04&&vPlate<.16){float n=grit(vRest*7.)*.62+grit(vRest*19.)*.38;diffuseColor.rgb*=.98+.12*n;if(gloss<.5){email12=true;gloss=.62;}}
   // Les petites écailles du cuir de dragon : mêmes repères que les grandes, taillées une à une (reperes, atelier/gueule.py). Elles naissent au mufle et grandissent vers la nuque.
   bool dragon9=vPlate>.38&&vPlate<.48,vernis9=vPlate>.3&&vPlate<.37;
   if(vPlate>.42&&vPlate<.48){vec3 q=vRest-vec3(0.,.47,-.8);float n9=q.y*.6+q.z*.8,w9=q.x*q.x+n9*n9,L9=sqrt(w9)*0.18850,Y=vRest.y+.45,Z=-vRest.z-.35,al=atan(Y,Z)*57.29578,x=max(al-64.,.5)/50.,e=exp(-2.*x),u=atan(abs(q.x),n9)*5.3052,y=-(x+log(1.-e))*9.734,k=floor(y),fort=smoothstep(.42,.46,vPlate)*smoothstep(65.,71.,al)*clamp(1.7-length(fwidth(vRest))/L9*5.,0.,1.),bord=0.,ombre=0.,h=0.;vec2 g=vec2(0.);
    for(int i=1;i>=0;i--){float r=k+float(i);vec2 d=vec2(fract(u+.5*mod(r,2.))-.5,(y-r)*.62);float c=dot(d,d);if(c<.25||i==0){h=clamp(.35-1.1*d.y-.9*d.x*d.x,0.,1.);g=vec2(-1.8*d.x,-.682);bord=smoothstep(.150,.215,c)*step(d.y,0.)*step(c,.25);break;}ombre=1.-smoothstep(.25,.40,c);}
    vec3 gu=vec3(n9*sign(q.x),-q.x*sign(q.x)*.6,-q.x*sign(q.x)*.8)*(5.3052/w9),gv=vec3(0.,Z,Y)*(-9.734*1.14592*(1.+e)/((1.-e)*(Y*Y+Z*Z)));cisele=(gu*g.x+gv*g.y)*(.26*L9*fort);
    diffuseColor.rgb*=mix(1.,mix(.62,1.16,h)*(1.-.5*ombre),fort);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.84,.52)*vTon,.42*bord*fort);}
   // Laque : un vernis posé sur un fond (noir sous le rouge, bronze sous le noir), qui part d'abord sur les arêtes, puis par éclats là où l'on frappe. fer9 : le métal mis à nu.
   bool laque=vPlate>1.5&&vPlate<3.5;float fer9=0.;vec3 fond9=vDye.r>vDye.g*4.?vec3(.022,.013,.015):vDye.g>.3?vec3(.47,.37,.25):vec3(.36,.225,.105); // sous le blanc, un bois clair
  
   if(laque){float n=grit(vRest*26.)*.6+grit(vRest*67.)*.4,u=max(smoothstep(.06,.24,vPlate-2.)*smoothstep(.43,.60,n),smoothstep(.86-.32*vScar.y,.90-.30*vScar.y,n)*step(.05,vScar.y));diffuseColor.rgb=mix(diffuseColor.rgb,fond9,u*.9);gloss*=1.-.5*u;}
   if(vPlate>3.5){vec3 q9=vRest+.055*vec3(grit(vRest*13.),grit(vRest*13.+7.3),grit(vRest*13.+3.1));float n=grit(q9*8.)*.62+grit(q9.zxy*27.)*.38,c=abs(grit(q9*5.3+2.)-.5);diffuseColor.rgb*=mix(vec3(.72,.66,.56),vec3(1.05),smoothstep(.2,.7,n));diffuseColor.rgb*=1.-.55*smoothstep(.014,.003,c)*smoothstep(.45,.6,n);} // os : taches et fêlures
   // Coups reçus : une entaille est un sillon sombre aux lèvres claires, une bosse est une cuvette lisse.
   vec3 pente=vec3(0.); // la pente de tous les creux
   float painted=step(20.5,vScar.x)*step(vScar.x,21.5); // l'écu peint montre son bois
   if(scars>0&&(gloss>.2||painted>.5||vPlate>3.5)){float cut=0.,lip=0.,hollow=0.;
    for(int i=0;i<${scarMax};i++){if(i>=scars)break;if(abs(scarAt[i].w-vScar.x)>.5)continue;
     vec3 d=vRest-scarAt[i].xyz;float R=scarWay[i].w;
     if(R<0.){float q=dot(d,d)/(R*R);if(q<1.){float k=(1.-q)*(1.-q);pente-=d*(1.68*(1.-q)/R);hollow=max(hollow,k);}}
     else{vec3 w=scarWay[i].xyz;float s=clamp(dot(d,w),-R,R),l9=1.16-abs(s)/R;vec3 e9=d-w*s;float n9=length(e9),q=n9/(.0125*l9);if(q<3.4){float k=smoothstep(1.1,.3,q),t9=clamp((1.1-q)*1.25,0.,1.);cut=max(cut,k);lip=max(lip,smoothstep(3.2,1.8,q)*smoothstep(.7,1.5,q));pente+=e9*(5.4*t9*(1.-t9)/(l9*max(n9,.0002)));}}}
    diffuseColor.rgb*=(1.-.8*cut)*(1.-.24*hollow);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.97,1.),lip*.75*gloss);if(gloss<.2)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.27,.11),max(cut*.55,lip*.8));if(laque)diffuseColor.rgb=mix(diffuseColor.rgb,fond9*1.4,lip*.8);if(vPlate>3.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.82,.68),lip*.6);gloss*=1.-.8*cut;}
   // Bosses : la normale suit le creux et son bourrelet, le métal froissé fait des plis autour, le fond garde l'éclat du fer frotté.
   float pas9=length(fwidth(vRest)),net9=1.-smoothstep(.0045,.0105,pas9),net8=1.-smoothstep(.011,.026,pas9); // de loin, le grain du métal froissé s'efface avant de fourmiller
   if(bosses>0&&(gloss>.2||painted>.5||vPlate>3.5)){for(int i=0;i<${bosseMax};i++){if(i>=bosses)break;if(abs(bosseAt[i].w-vScar.x)>.5)continue;
     vec3 b=vRest-bosseAt[i].xyz,l=bosseLong[i].xyz,g=normalize(bosseVers[i].xyz);float h=dot(b,g);if(h>.24)continue;float c9=h>0.?1.:.6;b-=g*h*c9;float e=bosseLong[i].w,s=dot(b,l),R9=bosseVers[i].w;vec3 d=b-l*s*(1.-1./e);float q=length(d)/R9;if(q>1.75)continue;
     float f=length(bosseVers[i].xyz),k=max(0.,1.-q*q),r=exp(-22.*(q-1.14)*(q-1.14));vec4 m1=pentu(b*46.+float(i)*7.),m2=pentu(b*19.+float(i)*3.);float n=m1.w-.5;
     vec3 v=(d-l*dot(d,l)*(1.-1./e))*((-4.*q*k+10.56*(q-1.14)*r)/(max(q,.02)*R9*R9))+(m2.xyz*7.98*net8+m1.xyz*7.36*net9)*(smoothstep(.15,.8,q)*smoothstep(1.7,1.05,q)*(vPlate>3.5?.2:1.));pente-=f*(v-g*dot(v,g)*c9);
     float ray=smoothstep(.62,.9,grit(vec3(s*9.,length(b-l*s)*210.,float(i)*5.)))*smoothstep(1.25,.2,q)*step(1.3,e);
     float pli=smoothstep(.5,.95,q)*smoothstep(1.3,1.,q),fond=smoothstep(.75,.0,q);
     if(laque){float e9=q+(grit(vRest*38.+float(i))-.5)*.95,p9=min(1.,f*60.);diffuseColor.rgb=mix(diffuseColor.rgb,fond9,smoothstep(1.16,1.02,e9)*p9);float o9=smoothstep(.92,.76,e9)*p9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.47,.54)*(.75+.5*m2.w),o9);fer9=max(fer9,o9);gloss=mix(gloss,1.,o9);}
     else if(vPlate>3.5){ // l'os ne plie pas : il s'ébrèche en clair, et sept fêlures partent du point frappé
      float a9=atan(dot(b,cross(g,l)),s)*1.1141+.8*grit(vRest*9.+float(i)*5.),h9=fract(sin(mod(floor(a9)+14.,7.)*12.9+float(i)*7.3)*43.7),L9=.8+.95*h9,w9=abs(fract(a9)-.5-.3*(h9-.5))*q*R9*5.64,z9=smoothstep(.0056,.0018,w9-.0034*max(0.,1.-q/L9))*smoothstep(L9,L9-.35,q)*step(.1,q),o9=smoothstep(.66,.42,q+n*.55);
      diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*pli),vec3(.86,.79,.63)*(.62+.7*m2.w),o9*.8);diffuseColor.rgb*=1.-.86*z9*min(1.,f*60.);}
     else if(painted>.5&&gloss<.2){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.23,.10)*(.8+.6*n),smoothstep(.95,.35,q+n*.5)*min(1.,f*26.));}
     else{diffuseColor.rgb*=1.-.34*pli-.16*k;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.96),max(fond*.42,ray*.7)*min(1.,f*40.));gloss=mix(gloss,1.,fond*.5);}}}
   if(vScar.y>.015){float w=vScar.y,g=grit(vRest*15.)*.62+grit(vRest*43.)*.38,soil=smoothstep(.7-.26*w,.92-.2*w,g)*w*(abs(vScar.x-22.)<.5?.3:1.),hair=0.;
    // Rayures droites et courtes, une par cellule, dans un sens tiré au sort.
    for(int i=0;i<2;i++){vec3 c=vRest*(i==0?7.:13.)+float(i)*3.7,k=floor(c),r=fract(sin(vec3(dot(k,vec3(12.9,78.2,37.7)),dot(k,vec3(39.3,11.1,83.1)),dot(k,vec3(73.1,52.2,9.7))))*4375.5),q=c-k-.5-(r.yzx-.5)*.3;hair=max(hair,(1.-smoothstep(.008,.03,abs(dot(q,normalize(r-.5)))))*(1.-smoothstep(.22,.42,length(q)))*step(r.z,w*.8));}

    diffuseColor.rgb*=1.-.4*soil;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.93,1.),hair*.6*gloss*step(.08,vDye.a));gloss*=1.-.5*soil;}
   if(painted>.5&&gloss<.05)gloss=.2; // vernis de la peinture
   // La terre des chutes ternit par plaques, le sang éclabousse par gouttes nettes et reste un peu luisant.
   if(sali.x+sali.y>.01){float n1=grit(vRest*7.+3.),n2=grit(vRest*22.+9.),n3=grit(vRest*58.),
     k=smoothstep(.72-.4*sali.y,.98-.34*sali.y,n1*.62+n2*.38)*min(1.,sali.y*3.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.125,.055)*(.72+.55*n2),k*.8);gloss*=1.-.86*k;
     if(sali.x>.01){float g=(1.-n1)*.46+n2*.34+n3*.2,l=.79-.215*sali.x;k=smoothstep(l,l+.022,g);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.3,.004,.012),vec3(.13,.002,.006),smoothstep(l+.02,l+.14,g)),k*.95);gloss=mix(gloss,.32,k);}}`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(vPlate>.5&&vPlate<1.5&&motif>.5&&motif<4.5||vPlate<-.5||vPlate>.42&&vPlate<.48){vec2 dh=vPlate>.3?vec2(dot(cisele,dX9),dot(cisele,dY9)):trait9;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}
    if(scars>0||bosses>0){vec2 dh=vec2(dot(pente,dX9),dot(pente,dY9));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
   .replace('#include <specularmap_fragment>','#include <specularmap_fragment>\nspecularStrength*=mix(.06,1.,gloss)*vTon;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vDye.a<0.)totalEmissiveRadiance+=vDye.rgb*-vDye.a;')
   .replace('#include <envmap_fragment>',`
    vec3 lit=outgoingLight;
    #ifdef USE_ENVMAP
     vec3 bounce=reflect(-geometryViewDir,normal)*mat3(viewMatrix); // le reflet, tourné dans le monde
     float face14=1.-clamp(dot(normal,geometryViewDir),0.,1.),rim=pow(face14,2.4);
     vec3 mirror=textureCube(envMap,vec3(flipEnvMap*bounce.x,bounce.yz),3.2).rgb;
     outgoingLight=mix(lit,lit*(.86-.2*rim)+mirror*mix(max(diffuseColor.rgb*1.25,vec3(noir12)),vec3(vTon*vTon),rim)*(.36+.5*rim)*shine,gloss);
     // Un métal poli teint à la cuve se lit comme un miroir bombé : le même reflet, plus net, avec le ciel clair au ras de l'horizon, un trait sombre dessous et le sol qui remonte ; en haut des pièces, une arête prend le jour.
     if(noir12>0.){float y13=bounce.y+.05*normal.x,p13=mix(mix(.46,1.12,1.-smoothstep(-.75,-.04,y13)),mix(1.62,.88,smoothstep(.02,.75,y13)),smoothstep(-.05,.07,y13)),a13=pow(face14,3.)*smoothstep(-.1,.6,dot(normal,viewMatrix[1].xyz))*.22*vTon;
      vec3 m13=mix(mirror,textureCube(envMap,vec3(flipEnvMap*bounce.x,bounce.yz),2.6).rgb,.5)*p13;
      outgoingLight=mix(lit,lit*(.80-.2*rim)+(m13*mix(max(diffuseColor.rgb*1.3,vec3(noir12)),vec3(vTon*vTon),rim)*(.44+.42*rim)+a13*m13)*shine,gloss);}
     if(email12){float f9=.05+.62*pow(face14,3.6);outgoingLight=lit*(1.-.45*f9)*.97+mirror*(f9*1.15*vTon*vTon*shine);} // l'émail : une couleur franche sous un verre qui ne reflète que le ciel
     if(dragon9){float nv=1.-face14;vec3 nacre=.5+.5*cos(6.2832*(vec3(.0,.33,.62)+.95*nv+.55*vRest.y+.35*abs(vRest.x)));outgoingLight+=mirror*(nacre-.42)*(.10+.34*rim)*vTon*shine;} // la nacre : le reflet change de couleur avec l\u2019angle
     if(vernis9){float f9=.06+.7*pow(face14,4.);outgoingLight=lit*(1.-.5*f9)+mirror*f9*1.3*vTon*shine;}
     if(laque){float f9=.045+.70*pow(face14,4.);outgoingLight=mix(lit*(1.-.5*f9)+mirror*(f9*1.25*vTon*vTon*shine),outgoingLight,fer9);} // la laque reflète en blanc, comme un vernis
    #endif
    if(!peau9&&!laque&&vDye.a>=0.)outgoingLight=chaleur31(outgoingLight,vDye.rgb,smoothstep(.70,.95,gloss)); // ni la peau, ni la laque, ni ce qui brûle`)
   if(typeof teint==='object')teint.eclairer(shader,{quand:'vPlate>.2&&vPlate<.3',creux:'clamp((vTon-.4)*2.,0.,1.)'})
 }
 return m
}
function dyeSuit(p,colors){
 const c=new T.Color()
 for(const [k,v] of Object.entries(colors)){
  if(k==='motif'){p.cloak.userData.motif.value=v||0;continue}
  const [hex,gloss=k==='metal'||k==='trim'?1:0]=Array.isArray(v)?v:[v];c.setHex(hex);p.cloak.userData.palette[hue[k]].set(c.r,c.g,c.b,gloss)
 }
 if(R.software)for(const m of p.plates)bakeDye(m,p.cloak.userData.palette)
}
function bakeDye(m,palette){
 const dye=m.geometry.attributes.dye;let c=m.geometry.attributes.color
 if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=true;c=null}
 if(!c){c=new T.BufferAttribute(new Float32Array(dye.count*3),3);m.geometry.setAttribute('color',c)}
 for(let i=0;i<dye.count;i++){const q=palette[Math.round(dye.getX(i))],k=dye.getY(i);c.setXYZ(i,q.x*k,q.y*k,q.z*k)}
}

const facing={rx:-PI/2}
function forgeSuit(){
 const M=new Smith(),h=hue
 M.on('plastron')
 M.tube([[.29,.1],[.322,.15],[.352,.2],[.4,.29],[.431,.39],[.43,.47],[.398,.55],[.335,.615],[.268,.65],[.24,.66]],h.metal,{sz:.82,ridge:.032,rw:.2,n:36})
 M.hoop(.262,.655,.018,h.brass,{sz:.84,n:30})
 for(const f of [-1,1]){
  const chest=(a,y)=>{const r=mix(.352,.431,ease((y-.2)/.2))*(y>.47?mix(1,.72,ease((y-.47)/.18)):1)+.008,b=.032*Math.exp(-a*a/.08);return [r*sin(a),y,-(r*.82+b)*cos(a)]}
  M.patch((u,v)=>{const y=mix(.615,.215,u),a=f*(.98*(1-u)**1.25+.05)+f*(v-.5)*.075,p=chest(a,y);return p},seg(14),1,h.brass,{out:[0,.4,.2]})
 }
 M.stud(0,.235,-.345,.036,h.gold,.7,10)
 M.on('body')
 for(let j=0;j<3;j++){const y=.112-j*.057,r=.35+j*.03;M.tube([[r-.02,y+.018,.5],[r,y+.004],[r+.016,y-.036],[r+.029,y-.062],[r+.022,y-.072],[r,y-.07,.5]],j%2?h.metal:h.trim,{sz:.85,n:34,ridge:.012,rw:.14})}
 M.tube([[.392,-.05,.6],[.41,-.09,.9],[.424,-.13]],h.mail,{sz:.85,n:42,wave:.017,waves:14})
 M.tube([[.335,.158,.7],[.366,.154],[.371,.128],[.366,.1],[.335,.097,.7]],h.leather,{sz:.88,n:34})
 for(const [x,y,w,t] of [[0,.171,.165,.024],[0,.085,.165,.024],[-.076,.128,.024,.11],[.076,.128,.024,.11]])M.box(x,y,-.342,w,t,.04,h.brass)
 M.box(.012,.128,-.35,.12,.018,.03,h.gold);M.box(-.115,.128,-.334,.036,.075,.03,h.brass)
 M.box(.115,.028,-.386,.056,.19,.016,h.leather,0,{rz:.1,rx:-.17});M.box(.124,-.075,-.408,.062,.044,.022,h.brass,0,{rz:.1,rx:-.17})
 M.ball(.392,.03,.07,.062,.082,.085,h.leather,0,seg(12));M.ball(.402,.066,.07,.064,.05,.09,h.wood,0,seg(12));M.stud(.462,.045,.07,.02,h.gold,1,6)
 for(const [y,r,t,k] of [[.585,.375,.072,0],[.665,.352,.07,1.4]])M.patch((u,v)=>{const a=tau*u,q=tau*v,w=t*(1+.16*sin(a*7+k+q)),R0=r+.016*sin(a*3+k);return [(R0+w*cos(q)*1.1)*sin(a),y+w*.82*sin(q)+.014*cos(a*2),-(R0*.9+w*cos(q))*cos(a),.82+.18*cos(q-.9)]},seg(38),seg(9),k?h.lining:h.cloth,{out:[0,y,0]})
 for(const f of [-1,1]){M.cyl(.278*f,.545,-.292,.071,.071,.05,h.brass,0,seg(18),{rx:PI/2+.24,ry:-f*.62});M.stud(.297*f,.548,-.318,.037,h.gold,.8,10);for(let i=0;i<8;i++){const a=tau*i/8;M.stud(.285*f+.05*sin(a)*.8,.545+.052*cos(a),-.31+f*.05*sin(a)*.55,.011,h.gold,1,5)}}
 M.on('plastron');for(let i=0;i<11;i++){const u=i/10*2-1;M.ball(.235*u,.492+.062*u*u,-.402+.075*u*u,.0165,.0165,.0165,h.gold,0,seg(6))}
 M.on('body').at(-.4,.045,.1,0,()=>{M.lathe(0,0,0,[[.0,-.66],[.022,-.63],[.036,-.5],[.046,-.05],[.05,0]],h.leather,0,seg(10),{sz:.55});for(const y of [-.03,-.3])M.hoop(.047,y,.012,h.brass,{sz:.6,n:12});M.lathe(0,-.6,0,[[0,-.1],[.024,-.07],[.041,.02],[.036,.06]],h.brass,0,seg(10),{sz:.62})},{rx:-.62,rz:-.2})
 for(const [f,S] of [[-1,'L'],[1,'R']]){
  M.on('shoulder'+S).at(f*.012,.012,0,0,()=>{
   M.shell(.196,.178,.206,1.25,1.86,h.trim,{m:3});M.shell(.21,.192,.219,.82,1.38,h.metal,{m:3});M.shell(.224,.206,.232,0,.96,h.metal,{m:5,ridge:.01,rw:.5})
   M.hoop(.224*sin(.96),.206*cos(.96),.0135,h.brass,{sz:1.036});M.hoop(.196*sin(1.84),.178*cos(1.84),.011,h.brass,{sz:1.05})
   M.cyl(0,.205,0,.05,.042,.022,h.brass,0,seg(14));M.stud(0,.218,0,.03,h.gold,1,8)
   for(const a of [-.7,.7,2.44,3.84])M.stud(.219*sin(1.12)*sin(a),.2*cos(1.12),-.228*sin(1.12)*cos(a),.014,h.gold,1,5)
  },{rz:-f*.52})
  M.on('upper'+S).cyl(0,0,0,.107,.112,.36,h.mail,0,seg(14),{open:true}).tube([[.11,-.1,.6],[.124,-.09],[.13,-.01],[.124,.06],[.11,.07,.6]],h.trim,{n:20})
  M.on('elbow'+S).ball(0,0,0,.115,.115,.115,h.mail,0,seg(12)).at(0,0,0,0,()=>{M.shell(.128,.146,.138,0,1.42,h.metal,{m:5,n:18});M.hoop(.128*sin(1.42)*1.01,.146*cos(1.42),.011,h.brass,{sz:1.07,n:18});M.stud(0,.146,0,.028,h.gold,1,8)},facing)
  M.on('fore'+S).tube([[.092,-.17,.7],[.101,-.13],[.112,-.02],[.124,.075],[.124,.115],[.108,.13,.6]],h.metal,{n:22,ridge:.012,rw:.3}).hoop(.124,.106,.012,h.brass,{n:18}).tube([[.106,-.075,.8],[.115,-.066],[.118,-.03],[.111,-.02,.8]],h.trim,{n:18})
  M.on('fist'+S).tube([[.09,.03,.6],[.103,.055],[.12,.1],[.146,.165],[.16,.195],[.151,.198,.6],[.12,.13,.5]],h.trim,{n:22}).hoop(.158,.196,.012,h.brass,{n:20})
  M.ball(0,-.012,0,.112,.108,.116,h.leather,0,seg(12))
  M.at(0,-.008,0,0,()=>{M.shell(.128,.134,.138,0,.78,h.metal,{m:3,n:16});M.shell(.122,.125,.13,.66,1.3,h.metal,{m:3,n:16});M.stud(0,.138,0,.023,h.gold,1,6)},facing)
  for(let i=0;i<4;i++){const x=-.079+i*.0525,q=.006*(i===0||i===3?1:0);M.ball(x,-.102+q,-.052,.0285,.036,.05,h.trim,0,seg(8));M.ball(x,-.119+q,.022,.028,.032,.044,h.metal,0,seg(8));M.ball(x,-.083+q,.083,.026,.038,.03,h.trim,0,seg(8))}
  M.ball(-f*.108,-.052,.052,.035,.06,.038,h.trim,0,seg(8),{rz:f*.5})
  M.on('thigh'+S).cyl(0,0,0,.115,.128,.37,h.mail,0,seg(14),{open:true})
  M.tube([[.13,-.15,.6],[.143,-.14],[.153,-.06],[.156,.03],[.148,.1]],h.metal,{n:22,a0:-2.05,a1:2.05,ridge:.011,rw:.3})
  M.tube([[.152,.215,.6],[.174,.19],[.186,.115],[.194,.05],[.186,.036],[.17,.04,.5]],h.trim,{n:18,a0:-1.28+f*.34,a1:1.28+f*.34,ridge:.012});M.hoop(.19,.043,.0115,h.brass,{n:16,a0:-1.28+f*.34,a1:1.28+f*.34})
  M.on('knee'+S).ball(0,0,0,.117,.12,.117,h.mail,0,seg(12))
  for(const s of [-1,1])M.tube([[.128,s*.085-.03,.7],[.141,s*.085-.022],[.144,s*.085+.018],[.13,s*.085+.028,.7]],h.trim,{n:14,a0:-1.35,a1:1.35})
  M.at(0,0,0,0,()=>{M.shell(.129,.154,.143,0,1.3,h.metal,{m:5,n:20,ridge:.004});M.hoop(.129*sin(1.3),.154*cos(1.3),.011,h.brass,{sz:1.1,n:20})},facing)
  M.cyl(f*.128,0,.012,.066,.06,.03,h.metal,0,seg(14),{rz:PI/2});M.stud(f*.146,0,.012,.026,h.gold,1,6);M.stud(0,.004,-.156,.024,h.gold,1,6)
  M.on('shin'+S).tube([[.101,-.175,.7],[.111,-.15],[.106,-.09],[.119,.005],[.13,.075],[.126,.135],[.108,.16,.6]],h.metal,{n:24,ridge:.017,rw:.24}).hoop(.113,-.146,.0125,h.brass,{n:18}).tube([[.121,.09,.7],[.134,.098],[.135,.128],[.123,.136,.7]],h.trim,{n:20})
  M.on('foot'+S).patch((u,v)=>{const a=tau*u,b=PI*v,s=sin(b),x=.15*s*sin(a),z=-.055-.232*s*cos(a),y=-.03+.108*cos(b);return [x*(z<-.12?mix(1,.74,ease((-.12-z)/.17)):1),max(y,-.108),z]},seg(20),seg(10),h.metal,{out:[0,-.04,-.055]})
  for(let j=0;j<4;j++){const z0=-.035-j*.052,q=z=>sqrt(max(.05,1-((z+.055)/.236)**2))*(z<-.12?mix(1,.8,ease((-.12-z)/.17)):1);M.patch((u,v,i,k)=>{const a=(u-.5)*2.7,z=z0-.058*[0,.15,.9,1][k],s=q(z),e=[0,.012,.016,.001][k];return [(.15*s+e)*sin(a),-.03+(.108*(z<-.12?s*1.02:s)+e)*cos(a),z,k===0||k===3?.55:1]},seg(14),3,j%2?h.metal:h.trim,{out:[0,-.05,z0]})}
  M.patch((u,v,i,j)=>{const a=tau*u,c=cos(a),q=[.9,1.02,1.05,1.03,0][j],y=[-.045,-.066,-.1,-.13,-.13][j];return [.15*q*sin(a)*mix(1,.78,ease((c-.3)/.7)),y,-.055-.232*q*c,j===0?.6:1]},seg(22),4,h.ink,{out:[0,-.09,-.05]})
  M.hoop(.124,.062,.02,h.brass,{n:18});M.cyl(0,.0,.178,.011,.014,.07,h.brass,0,6,{rx:PI/2});M.cyl(0,0,.226,.03,.03,.012,h.gold,0,6,{rz:PI/2})
 }
 return M
}
const heads={
 rond:{name:'Heaume rond',price:0},
 droit:{name:'Heaume de croisade',price:90},
 barbute:{name:'Barbute',price:120},
 bec:{name:'Bassinet à bec',price:150},
 loup:{name:'Heaume du loup',price:240},
 gladiateur:{name:'Casque à grille',price:180},
 viking:{name:'Casque à lunettes',price:170},
 croise:{name:'Grand heaume ajouré',price:200},
 noir:{name:'Heaume du corbeau cornu',price:240},
 samourai:{name:'Kabuto du rictus',price:280,note:'Ses dents et ses lames d\u2019or sautent sous les gros coups. Aucun avantage.'},
 oni:{name:'Masque de démon',price:300,note:'Une corne peut y rester. Aucun avantage.'},
 general:{name:'Casque du général',price:260,note:'Le panache s\u2019y change en gerbe de crins. Aucun avantage.'},
 dragon:{name:'Gueule du dragon',price:360,note:'Tes yeux au fond de sa gorge. Aucun avantage.'},
 lion:{name:'Lion gardien',price:320,note:'Un grelot sous la barbe. Aucun avantage.'},
 crane:{name:'Crâne du vieux roi',price:290,note:'Couronne comprise. Aucun avantage.'},
 lune:{name:'Renard de lune',price:340,note:'Le plus grand croissant d\u2019Heaumebourg. Aucun avantage.'}}
const cousine={heaume:{gladiateur:'rond',viking:'bec',croise:'droit',noir:'bec',samourai:'barbute',oni:'loup',general:'bec',dragon:'loup',lion:'loup',crane:'droit',lune:'bec',tonnelier:'droit'},ecu:{gladiateur:'targe',viking:'rond',croise:'ecu',noir:'targe',tonnelier:'rond'}}
function forgeHead(kind){
 kind=cousine.heaume[kind]||kind
 const M=new Smith().on('heaume'),h=hue
 const slit=(o,y0=-.058,y1=.08)=>M.patch((u,v)=>{const a=mix(-o,o,u),y=mix(y0,y1,v),r=mix(.503,.509,v);return [r*sin(a),y,-r*cos(a),.9]},seg(26),1,h.ink)
 const pivot=()=>{for(const f of [-1,1]){M.cyl(.505*f,.012,0,.118,.112,.05,h.trim,0,seg(22),{rz:PI/2});M.cyl(.53*f,.012,0,.09,.082,.03,h.brass,0,seg(20),{rz:PI/2});for(let i=0;i<8;i++){const a=tau*i/8;M.ball(.546*f,.012+.056*cos(a),.056*sin(a),.012,.02,.02,h.gold,0,seg(6))}M.stud(.55*f,.012,0,.03,h.gold,1,8)}}
 const band=(y,r)=>{M.tube([[r-.004,y-.03,.7],[r+.013,y-.026],[r+.016,y],[r+.013,y+.026],[r-.004,y+.03,.7]],h.brass,{n:44});for(let i=0;i<16;i++){const a=(i+.5)*PI/8;M.stud((r+.017)*sin(a),y,-(r+.017)*cos(a),.0155,h.gold,1,6)}}
 const nape=()=>{for(let j=0;j<2;j++)M.tube([[.4+.02*j,-.245-.034*j,.6],[.45+.022*j,-.25-.034*j],[.47+.024*j,-.29-.036*j],[.455+.024*j,-.298-.036*j,.6]],j?h.trim:h.metal,{a0:.95,a1:tau-.95,n:30})}
 const skull=[[.0,.598],[.067,.594],[.157,.579],[.253,.547],[.34,.492],[.409,.421],[.444,.358],[.477,.293],[.495,.223],[.503,.15],[.505,.09]]
 const comb=(w,k,c=h.metal)=>M.patch((u,v)=>{const s=u*2-1,f=clamp(abs(s))*(skull.length-1),i=min(skull.length-2,floor(f)),q=f-i,r=mix(skull[i][0],skull[i+1][0],q),y=mix(skull[i][1],skull[i+1][1],q),x=(v-.5)*2,e=k*(1-x*x)*min(1,(1-abs(s))*7)+.002,n=hypot(r,(y-.09))||1;return [x*w,y+(y-.09)/n*e,-Math.sign(s||1)*(r+r/n*e)]},seg(38),6,c,{out:[0,.1,0]})
 const wrap=(o,y0=-.062,y1=.092)=>M.tube([[.506,y0],[.508,(y0+y1)/2],[.505,y1]],h.metal,{a0:o-.04,a1:tau-o+.04,n:32})
 const holes=(y0,rows,r0)=>{for(const f of [-1,1])for(let j=0;j<3;j++)for(let k=0;k<rows;k++){const a=f*(.25+.155*j),r=r0-.02*k;M.ball(r*sin(a),y0-k*.072,-r*cos(a),.019,.026,.012,h.ink,0,seg(8),{ry:-a})}}
 if(kind==='droit'){
  M.tube([[.0,.47],[.3,.468],[.43,.44],[.468,.4],[.484,.33],[.497,.2],[.505,.09]],h.metal,{n:44});slit(1.02);wrap(1.02)
  M.tube([[.504,-.05],[.506,-.12],[.492,-.2],[.468,-.285],[.452,-.3],[.43,-.29,.6]],h.metal,{n:44,ridge:.02,rw:.12})
  M.hoop(.47,.405,.016,h.brass,{n:40});M.hoop(.466,-.288,.018,h.brass,{n:40})
  M.patch((u,v,i,j)=>{const y=mix(.41,-.275,u),r=(y>.2?mix(.497,.47,ease((y-.2)/.21)):y<-.12?mix(.506,.47,ease((-.12-y)/.17)):.505)+(j%2?.03:.012)+(abs(y)<.07?.012:0),a=(v-.5)*.15;return [r*sin(a),y,-r*cos(a)]},seg(16),2,h.brass,{out:[0,.05,0]})
  for(const y of [.106,-.074])M.tube([[.5,y-.022,.7],[.522,y-.018],[.524,y+.018],[.5,y+.022,.7]],h.brass,{n:40})
  for(let i=0;i<12;i++){const a=(i+.5)*tau/12;if(abs(angleDiff(a,0))>.2)M.stud(.525*sin(a),.106,-.525*cos(a),.015,h.gold,1,6)}
  for(const f of [-1,1])for(let j=0;j<3;j++)for(let k=0;k<3;k++){const a=f*(.22+.13*j),r=.5-.013*k;M.ball(r*sin(a),-.13-k*.05,-r*cos(a),.0145,.0145,.01,h.ink,0,6,{ry:-a})}
 }else if(kind==='barbute'){
  M.tube(skull,h.metal,{n:44,ridge:.02,rw:.12});slit(.92);wrap(.92)
  M.patch((u,v)=>{const a=mix(-.13,.13,u),y=mix(-.33,-.05,v);return [.5*sin(a),y,-.5*cos(a)-.004]},4,1,h.ink)
  M.tube([[.507,-.055],[.509,-.12],[.5,-.22],[.482,-.32],[.468,-.355],[.45,-.345,.6]],h.metal,{a0:.145,a1:tau-.145,n:46})
  for(const f of [-1,1]){M.patch((u,v)=>{const y=mix(-.345,-.066,u),a=f*(.135+v*.05),r=(y<-.12?mix(.509,.477,ease((-.12-y)/.23)):.509)+.016*sin(PI*v);return [r*sin(a),y,-r*cos(a)]},seg(10),3,h.brass)}
  M.patch((u,v)=>{const a=mix(-.94,.94,u),r=.51+.018*sin(PI*v),y=.072+.036*v;return [r*sin(a),y,-r*cos(a)]},seg(26),3,h.brass)
  for(const f of [-1,1])M.patch((u,v)=>{const a=f*mix(.18,.94,u),r=.51+.016*sin(PI*v),y=-.085+.032*v;return [r*sin(a),y,-r*cos(a)]},seg(14),3,h.brass)
  comb(.036,.06,h.brass);M.hoop(.47,-.345,.015,h.brass,{n:40,a0:.16,a1:tau-.16})
  for(const f of [-1,1])for(let i=0;i<5;i++){const a=f*(1.25+i*.38);M.stud(.512*sin(a),-.02,-.512*cos(a),.017,h.gold,1,6)}
 }else if(kind==='bec'){
  M.tube([[.0,.7],[.05,.67],[.14,.6],[.25,.52],[.35,.43],[.43,.33],[.48,.22],[.503,.12],[.506,.07]],h.metal,{n:44});slit(.9);wrap(.9)
  M.patch((u,v)=>{const a=mix(-1.25,1.25,u),y=mix(-.058,-.29,v),q=Math.exp(-(a*a)/.16)*sin(PI*clamp(v*.86+.12))*.3,r=mix(.508,.452,ease(v))+q;return [r*sin(a)*(1-q*.6),y-.1*q,-r*cos(a)]},seg(34),seg(10),h.metal,{out:[0,-.15,0]})
  M.tube([[.507,-.055],[.5,-.15],[.468,-.28],[.45,-.3],[.43,-.29,.6]],h.trim,{a0:1.2,a1:tau-1.2,n:30})
  M.patch((u,v)=>{const a=mix(-1.0,1.0,u),r=.512+.024*sin(PI*v)+.05*Math.exp(-a*a/.03)*v*0,y=-.082+.036*v;return [r*sin(a),y,-r*cos(a)]},seg(26),3,h.brass)
  for(const f of [-1,1])for(let j=0;j<3;j++)for(let k=0;k<2;k++){const a=f*(.13+.1*j),q=Math.exp(-(a*a)/.16)*(k?.27:.295),r=.49+q;M.ball(r*sin(a)*(1-q*.6),-.15-k*.055-.1*q,-r*cos(a),.014,.018,.016,h.ink,0,6,{ry:-a})}
  band(.103,.505);nape();pivot()
 }else if(kind==='loup'){
  M.tube(skull,h.metal,{n:44});slit(.86);wrap(.86);band(.118,.503)
  M.patch((u,v)=>{const a=mix(-1.2,1.2,u),y=mix(-.056,-.285,v),q=Math.exp(-(a*a)/.09)*sin(PI*clamp(v*.8+.2))*.24,r=mix(.508,.455,ease(v))+q;return [r*sin(a),y-.05*q,-r*cos(a)]},seg(34),seg(9),h.metal,{out:[0,-.15,0]})
  M.tube([[.507,-.055],[.5,-.15],[.468,-.27],[.45,-.29],[.43,-.28,.6]],h.trim,{a0:1.15,a1:tau-1.15,n:30})
  M.ball(0,-.1,-.735,.062,.045,.04,h.ink,0,seg(10));for(const f of [-1,1]){for(let j=0;j<3;j++){const a=f*(.14+j*.13),r=.7-.075*j;M.cyl(r*sin(a),-.255+.012*j,-r*cos(a)+.02,.002,.024,.075-.012*j,h.ivory,0,6)}
   M.at(f*.3,.43,.02,0,()=>{M.lathe(0,0,0,[[.15,-.06],[.135,.06],[.075,.21],[0,.33]],h.metal,0,seg(12),{sz:.5});M.lathe(0,.0,-.045,[[.09,-.02],[.08,.06],[.04,.17],[0,.24]],h.lining,0,seg(10),{sz:.42})},{rz:-f*.34,rx:-.08})
   for(let j=0;j<4;j++)M.ball(f*(.47-.02*j),-.13-.05*j,.12+.09*j,.05,.035,.12,h.trim,0,seg(8),{rx:.5,ry:f*.3})}
  nape();pivot()
 }else{
  M.tube(skull,h.metal,{n:44});slit(.9);wrap(.9);comb(.04,.042)
  M.tube([[.506,-.055],[.505,-.09],[.493,-.16],[.468,-.232],[.444,-.262],[.42,-.258,.6]],h.metal,{n:44,ridge:.036,rw:.13})
  M.hoop(.452,-.25,.02,h.trim,{n:40});band(.118,.503)
  for(const y of [.076,-.066])M.patch((u,v)=>{const a=mix(-.96,.96,u),r=.507+.016*sin(PI*v);return [r*sin(a),y-.013+.026*v,-r*cos(a)]},seg(26),3,h.trim)
  holes(-.115,2,.503);nape();pivot()
 }
 M.lathe(0,kind==='droit'?.45:kind==='bec'?.62:.565,0,[[.13,0],[.118,.03],[.098,.05],[.104,.09],[.085,.1]],h.brass,0,seg(20));return M
}
function plume(M,path,w,a,b,{n=16,cup=.35,tips=5}={}){
 const at=u=>{const k=u*(path.length-1),i=min(path.length-2,Math.floor(k)),v=k-i,p=q=>path[clamp(q,0,path.length-1)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})}
 M.patch((u,v)=>{
  const p=at(u),q=at(min(1,u+.02)),o=at(max(0,u-.02)),d=[0,1,2].map(i=>q[i]-o[i]),L=hypot(...d)||1,s=(v-.5)*2,W=w*sin(PI*clamp(.12+u*.86))**.62*(1+.12*sin(u*tips*tau+abs(s)*2))
  let sx=d[2]/L,sz=-d[0]/L,k=hypot(sx,sz);if(k<.2){sx=1;sz=0;k=1}
  return [p[0]+sx/k*s*W,p[1]-cup*W*s*s-.02*abs(s)*u,p[2]+sz/k*s*W,mix(.72,1.08,1-abs(s))*mix(.8,1.05,u)]
 },seg(n),4,a,{both:true,out:[path[0][0],-2,path[0][2]]})
 M.patch((u,v)=>{const p=at(u*.94),h=tau*v,r=.013*(1-u*.7);return [p[0]+r*cos(h),p[1]+.004+r*sin(h),p[2]]},seg(8),3,b,{out:[path[0][0],-3,0]})
}
function ostrich(M,path,w,a,b,{n=26,droop=.5,graine=0}={}){
 const at=u=>{const k=clamp(u)*(path.length-1),i=min(path.length-2,floor(k)),v=k-i,p=q=>path[clamp(q,0,path.length-1)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})}
 const N=seg(n*1.85),K=max(3,seg(6.6)),al=x=>{const q=sin((x+graine*17.3)*127.1)*43758.5;return q-floor(q)},norme=v=>{const l=hypot(...v)||1;return v.map(c=>c/l)},croix=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
 M.patch((u,v)=>{const p=at(u),h=tau*v,r=.019*(1-u*.85);return [p[0]+r*cos(h),p[1]+r*sin(h),p[2],.7]},seg(12),4,b,{out:[path[0][0],-3,0]})
 const barbe=(u,s,e9)=>{const p=at(u),d=norme([0,1,2].map(c=>at(min(1,u+.03))[c]-at(max(0,u-.03))[c])),k=hypot(d[0],d[2]),X=k<.25?[1,0,0]:[d[2]/k,0,-d[0]/k],H=norme(croix(X,d)),haut=H[1]<0?H.map(c=>-c):H,g=al(e9*3.1+s*7.7),g2=al(e9*5.3+s*3.3+4)
  const L=w*(.50+.66*sin(PI*clamp(.12+u*.76)))*(.88+.26*g)*(s?1:.74),W=.035*(1-.20*u)*(.9+.3*g2)*(N<24?1.6:1),lat=s?s*(.95+.10*g):(g-.5)*1.1,leve=s?.34+.22*g2:.80,ton=.90+.20*g2,P=[p.slice()],D=[]
  let v=norme([0,1,2].map(c=>X[c]*lat+haut[c]*leve+d[c]*.50));for(let i=0;i<=K;i++){D.push(v);const t=(i+.5)/K,roule=2.5*max(0,t-.46)*(.75+.5*g),c=P[i];if(i<K)P.push(c.map((q,a)=>q+v[a]*L*1.12/K));v=norme(v.map((q,a)=>q+(-(X[a]*(s||lat)*.80+haut[a]*.45)*roule+(a===1?-droop*(.42+1.05*t):0))*(5/K)))}
  M.color(e9%5===4?b:a);const base=M.n
  for(let i=0;i<=K;i++){const t=i/K,c=P[i],T=norme(D[i].map((q,a)=>q+(D[i-1]?.[a]??q))),nn=norme([0,1,2].map(k=>haut[k]*.80+X[k]*(s||lat)*(.30+.62*t)+d[k]*.15*t)),B=norme(croix(T,nn)),r=W*(.50+.50*sin(PI*clamp(t*.90+.08)))*(i===K?.42:1)
   for(const y of [-1,0,1]){const m=norme([0,1,2].map(k=>nn[k]+B[k]*y*.62)),x=[0,1,2].map(k=>c[k]+B[k]*y*r-nn[k]*abs(y)*r*.50);M.vert(x[0],x[1],x[2],m[0],m[1],m[2],0,0,0,0,0,mix(.58,1.20,ease(t))*ton*(y?.86:1.07))}
   if(i){const o=base+(i-1)*3;for(const y of [0,1]){const A=o+y,C=A+3;M.tri(A,C,A+1);M.tri(A+1,C,C+1);M.tri(A,A+1,C);M.tri(A+1,C+1,C)}}}}
 {const D9=N>24?2:1,rangs=seg(23)*D9
 M.patch((u,v,i)=>{const y=2*v-1,creux=D9>1&&i%2,q9=clamp(u*.97+.02+.075*abs(y)*(1-u)),p=at(q9),q=at(min(1,q9+.03)),o=at(max(0,q9-.03)),d=norme([0,1,2].map(c=>q[c]-o[c])),k=hypot(d[0],d[2]),X=k<.25?[1,0,0]:[d[2]/k,0,-d[0]/k],H=norme(croix(X,d)),h=H[1]<0?-1:1,l=w*(creux?.60:.71)*sin(PI*clamp(.13+u*.77))*y,e=.016+(creux?0:.012);return [p[0]+X[0]*l-h*H[0]*e,p[1]+X[1]*l-h*H[1]*e-droop*l*l*2.6,p[2]+X[2]*l-h*H[2]*e,(creux?.46:.80)+.14*u-.10*(1-abs(y))]},rangs,6,a,{both:true,out:[path[0][0],-3,0]})}
 for(let i=N;i>=0;i--)for(const s of i%2?[-1,1,0]:[1,-1,0]){const u=clamp((i+(s>0?.33:s?0:.66))/N,.02,.995);if(s||i%2===0&&N>18)barbe(u,s,i)}
}
function penne(M,len,r,c,nervure,{couche=.05,graine=0,barbes=11,plat=.80,pans=13}={}){
 const B=max(3,seg(barbes)),R9=B*2+1,K=seg(pans),al=x=>{const q=sin((x+graine*7.7)*91.7)*43758.5;return q-floor(q)}
 const large=u=>r*(u<.40?mix(.42,1,sin(u/.40*PI/2)):sqrt(max(0,1-((u-.40)/.60)**2.7))),pli=u=>couche*u*u
 M.patch((u,v,i)=>{const a=tau*v,e=abs(sin(a)),b=i>>1,bord=i&1,k=(b+(bord?.92:0))/(B+.30),y=clamp(k+.23*e*min(1,(1-k)*1.9)*min(1,k*5+.3)*(1+.35*(al(b)-.5))),fin=i===R9,doux=min(1,(1-k)*3.2),w=fin?0:large(min(y,.975))*(bord?1.02+(.03+.07*e*al(b+3))*doux:1.01-.12*doux)
  return [w*plat*cos(a),len*(fin?1:y),w*.86*sin(a)+pli(y),(fin?1.06:bord?1.10:1.06-.42*doux)*mix(.80,1.06,y)*(1-.10*e)]},R9,K,c,{out:[0,len/2,0]})
 if(fineness>.6)for(const f of [-1,1])M.patch((u,v)=>{const y=.02+.84*u,q=.0080*(1-.74*u),a=PI*(v-.5);return [f*(large(y)*plat*1.02+q*cos(a)*.9),len*y,q*sin(a)*1.5+pli(y),1]},seg(11),2,nervure,{out:[0,len/2,0]})
}
function tige30(M,chemin,rayon,c,{n=24,k=10,a0=0,a1=tau}={}){
 const F=chemin.length-1,at=u=>{const x=clamp(u)*F,i=min(F-1,floor(x)),v=x-i,p=q=>chemin[clamp(q,0,F)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})}
 const uni=v=>{const l=hypot(...v)||1;return v.map(c=>c/l)},croix=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],N=seg(n),R9=[]
 let X=null;for(let i=0;i<=N;i++){const u=i/N,p=at(u),q=at(min(1,u+.01)),o=at(max(0,u-.01)),d=uni(q.map((c,j)=>c-o[j]));if(!X)X=abs(d[0])<.8?[1,0,0]:[0,0,1];const h=X[0]*d[0]+X[1]*d[1]+X[2]*d[2];X=uni(X.map((c,j)=>c-d[j]*h));R9.push([p,X,croix(d,X)])}
 const m=R9[N>>1][0];return M.patch((u,v,i)=>{const [p,x,y]=R9[i],a=mix(a0,a1,v),[r,t=1]=rayon(u,a);return [0,1,2].map(j=>p[j]+r*(x[j]*cos(a)+y[j]*sin(a))).concat(t)},N,a1-a0<6?k:seg(k),c,{out:a1-a0<6?at(.5):m})
}
function forgeCrest(kind){
 const M=new Smith().on('cimier'),{plumeA:A,plumeB:B,brass:G,gold:O,ivory:I}=hue
 if(kind==='panache'){
  M.at(0,.1,0,0,()=>{for(const [f,l,z] of [[0,1.06,0],[-.62,.9,.0],[.62,.9,.0]])ostrich(M,[[0,.0,0],[f*.07,.22*l,.03],[f*.2,.37*l,.2+z],[f*.33,.32*l,.44+z],[f*.42,.1*l,.64+z],[f*.45,-.12,.7+z]],.182,A,B,{n:23,droop:.62,graine:f*2+3});M.lathe(0,-.03,0,[[.1,0],[.115,.05],[.09,.1]],G,0,seg(16))})
 }else if(kind==='gerbe'){
  const al=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-floor(x)}
  const meche=(h,L,w,e,c,g)=>{const F=L.length-1,at=(u,j)=>{const x=clamp(u)*F,i=min(F-1,floor(x)),v=x-i,p=q=>L[clamp(q,0,F)][j],p0=p(i-1),p1=p(i),p2=p(i+1),p3=p(i+2);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)},R9=al(g)*2-1
   M.patch((u,v)=>{const a=tau*v,ca=cos(a),sa=sin(a),q0=max(0,u-.02),q1=min(1,u+.02),dr=at(q1,0)-at(q0,0),dy=at(q1,1)-at(q0,1),l=hypot(dr,dy)||1,H=h+.16*R9*u*u+.035*sin(u*5.5+g)*u,W=w*min(1,.36+1.5*u)*(1-u**3)**.85,E=e*min(1,.55+u)*(1-u**2.4)**.8*sa*(sa>0?1+.22*cos(3*a+PI/2):.62),s9=W*ca,r9=at(u,0)-dy/l*E,sH=sin(H),cH=cos(H)
    return [r9*sH+s9*cH,at(u,1)+dr/l*E,r9*cH-s9*sH,mix(.58,1.10,ease(u*1.7))*(1-.26*abs(ca)**5)*(sa<-.2?.72:1)*(1+.11*R9)]},seg(13),seg(8),c,{out:[at(.6,0)*sin(h)*.8,at(.6,1)-.03,at(.6,0)*cos(h)*.8]})}
  const melange=(P,Q,k)=>P.map((p,i)=>p.map((x,j)=>mix(x,Q[i][j],k)))
  const long=[[.030,.215],[.062,.287],[.140,.300],[.238,.205],[.318,.060],[.380,-.080],[.436,-.196]],front=[[.030,.215],[.058,.285],[.122,.296],[.196,.226],[.250,.128],[.288,.040],[.318,-.030]],haut=[[.022,.225],[.046,.312],[.112,.348],[.196,.292],[.262,.184],[.308,.062],[.340,-.040]]
  const N9=fineness>.4?14:9;for(let j=0;j<N9;j++){const h=(j+.5)*tau/N9+.10*(al(j+3)-.5),k=ease((-cos(h)-.35)/.45);meche(h,melange(long,front,k).map(([x,y],i)=>[x*(1+.05*(al(j+7)-.5)*i/6),y+.05*(al(j+19)-.5)*i/6]),.062-.008*k,.030,j%4===2?B:A,j*1.7+2)}
  if(fineness>.4)for(let j=0;j<9;j++){const h=j*tau/9+.2;meche(h,haut.map(([x,y],i)=>[x*(1+.08*(al(j+31)-.5)*i/6),y+.06*(al(j+41)-.5)*i/6]),.050,.027,j%4===3?B:A,j*2.3+40)}
  M.lathe(0,0,0,[[.070,.020],[.094,.030],[.099,.044],[.088,.056],[.060,.070],[.040,.094],[.033,.130],[.036,.166],[.050,.190],[.064,.214],[.066,.232],[.054,.244],[.030,.246]],G,0,seg(22))
  M.lathe(0,0,0,[[.022,.236],[.030,.290],[.040,.312],[.044,.332],[.036,.352],[.020,.366],[.016,.374],[.026,.388],[.027,.402],[.017,.424],[.007,.446],[0,.456]],O,0,seg(16));if(fineness>.6)for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.0655*sin(h),.223,.0655*cos(h),.0085,.0085,.0085,O,0,seg(7))}
 }else if(kind.startsWith('eventail')){
  const j0=kind==='eventail'?-9:-3,h0=j0*.143-.075,h1=9*.143+.075,rail=(x,r,h)=>[x,-.433+r*cos(h),r*sin(h)],bout=u=>sqrt(1-(2*u-1)**14)
  for(let j=j0;j<=9;j++){const h=j*.143,s=sin(h),c=cos(h),l=.315+.032*cos(j*1.3);M.at(0,-.433+.535*c,.535*s,0,()=>{penne(M,l,.102,A,j%3?B:O,{couche:.065,graine:j+11});if(fineness>.6)M.lathe(0,0,0,[[.036,-.012],[.050,.010],[.043,.026],[.047,.042],[.036,.050]],G,0,seg(11))},{rx:h})}
  M.patch((u,v)=>{const h=mix(h0,h1,u),q=bout(u),a=PI*v;return [...rail(.060*cos(a)*q,.522+.040*sin(a)**.7*q,h),mix(.86,1.06,sin(a))]},seg(46),seg(9),G,{out:[0,-.433,0]})
  for(const f of [-1,1])M.patch((u,v)=>{const h=mix(h0,h1,u),q=bout(u),a=tau*v;return [...rail(f*.060*q+.0125*cos(a),.527+.0125*sin(a),h),1]},seg(46),seg(6),O,{out:rail(f*.060,.40,(h0+h1)/2)})
 }else if(kind==='cornes'){
  for(const f of [-1,1]){const path=[[.33,-.135,0],[.52,-.085,.0],[.675,.065,0],[.735,.29,-.03],[.665,.52,-.10]],at=u=>{const k=clamp(u)*4,i=min(3,floor(k)),v=k-i,p=q=>path[clamp(q,0,4)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})},n=seg(56)
   M.patch((u,v)=>{const p=at(u),q=at(min(1,u+.02)),o=at(max(0,u-.02)),dx=q[0]-o[0],dy=q[1]-o[1],L=hypot(dx,dy)||1,an=(u*17)%1,force=ease((.72-u)/.45),r=.118*(1-u)**.62*(1+force*.075*(1-an)**1.6)+.0035,a=tau*v+u*.6;return [f*(p[0]-dy/L*r*cos(a)),p[1]+dx/L*r*cos(a),p[2]+r*sin(a),mix(.74,1.10,u**.8)*(1-.26*force*an**4)]},n,seg(16),A,{out:[f*.5,.05,.0]})
   M.at(f*.345,-.13,0,0,()=>{M.lathe(0,0,0,[[0,-.056],[.128,-.056],[.143,-.040],[.147,-.026],[.137,-.014],[.137,.018],[.147,.030],[.143,.044],[.126,.052],[.108,.046]],G,0,seg(26));for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.139*sin(h),.002,.139*cos(h),.0135,.0135,.0135,O,0,seg(8))}},{rz:-f*(PI/2-.32)})}
  M.lathe(0,-.03,0,[[.1,0],[.117,.016],[.121,.036],[.112,.060],[.086,.084],[.046,.104],[0,.112]],G,0,seg(30))
 }else if(kind==='ailes'){
  for(const f of [-1,1]){
   for(let j=0;j<8;j++){const u=j/7;M.at(f*(.468+.006*j),-.125+.012*j,.030+.012*j,0,()=>penne(M,mix(.68,.30,u**.9),.088-.016*u,j%3===2?B:A,j%3===2?A:B,{couche:.11-.05*u,graine:j+3,barbes:11-j*.5,plat:.24,pans:10}),{rx:mix(.05,1.36,u),rz:-f*(.10+.05*u)})}
   for(let j=0;j<6;j++){const u=j/5;M.at(f*(.492+.004*j),-.13+.006*j,.028+.010*j,0,()=>penne(M,mix(.36,.19,u),.066,j%2?A:B,j%2?B:A,{couche:.05,graine:j+23,barbes:7,plat:.30,pans:10}),{rx:mix(.02,1.30,u),rz:-f*(.07+.04*u)})}
   for(let j=0;j<5;j++){const u=j/4;M.at(f*.512,-.13,.03,0,()=>penne(M,mix(.20,.135,u),.050,A,B,{couche:.03,graine:j+43,barbes:5,plat:.36,pans:10}),{rx:mix(.10,1.20,u),rz:-f*.05})}
   M.at(f*.478,-.135,.035,0,()=>{M.lathe(0,0,0,[[0,-.062],[.098,-.062],[.110,-.012],[.112,.008],[.103,.022],[.088,.026],[.080,.020],[.066,.030],[.040,.052],[0,.060]],G,0,seg(28));for(let i=0;i<10;i++){const h=i*tau/10;M.ball(.099*sin(h),.022,.099*cos(h),.011,.011,.011,O,0,seg(8))}M.ball(0,.054,0,.030,.020,.030,B,0,seg(14))},{rz:-f*PI/2})}
  M.lathe(0,-.03,0,[[.1,0],[.117,.016],[.121,.036],[.112,.060],[.086,.084],[.046,.112],[0,.122]],G,0,seg(30))
 }else if(kind==='flamme'){
  for(let j=0;j<11;j++){const u=j/10,z=mix(-.3,.44,u),hgt=.2+.36*sin(PI*(.12+u*.72))+.05*sin(j*2.4),x=.045*(j%2?1:-1)*(1-u*.4)
   M.patch((q,v)=>{const a=tau*v,r=.082*(1-q)**.72*(1+.55*sin(PI*q)),y=-.05-.2*(u-.42)**2*2+hgt*q;return [x+r*.72*cos(a)+.035*sin(q*5+j)*q,y,z+r*sin(a)+.2*q*q+.02*sin(q*7+j*2),1]},seg(9),seg(8),j%2?B:A,{out:[x,0,z]})}
  M.lathe(0,-.03,0,[[.11,0],[.12,.04],[.09,.07]],G,0,seg(14))
 }else if(kind==='couronne')M.at(0,.05,0,0,()=>{
  M.tube([[.336,-.078,.6],[.360,-.078],[.371,-.066],[.371,-.052],[.362,-.044],[.361,.030],[.369,.038],[.369,.052],[.358,.064],[.336,.066,.6]],O,{n:52});M.patch((u,v)=>[.337*sin(tau*u),mix(-.07,.066,v),-.337*cos(tau*u),.45+.4*v],seg(40),1,O,{both:true})
  if(fineness>.6)for(let i=0;i<40;i++){const h=(i+.5)*tau/40;for(const y of [-.034,.021])M.ball(.3655*sin(h),y,-.3655*cos(h),.0078,.0078,.0078,G,0,seg(6))}
  const petale=(x,y,l,r,rz,courbe=0)=>M.at(x,y,0,0,()=>M.patch((u,v)=>{const a=tau*v,q=r*(u<.42?mix(.34,1,sin(u/.42*PI/2)):max(0,cos((u-.42)/.58*PI/2))**.85);return [q*cos(a)+courbe*u*u,l*u,q*.46*sin(a)*(1-.45*abs(cos(a))**6)*(1+.35*(abs(cos(a))<.3)*sin(PI*u)),mix(.80,1.10,u)]},seg(14),seg(16),O,{out:[courbe*.3,l/2,0]}),{rz})
  for(let j=0;j<8;j++){const h=j*PI/4,s=sin(h),c=-cos(h);M.at(.350*s,.056,.350*c,-h,()=>{
    if(j%2){petale(0,0,.150,.031,0);M.ball(0,.150,0,.0125,.0125,.0125,G,0,seg(12))}
    else{petale(0,.0,.225,.045,0);for(const f of [-1,1])petale(f*.010,.022,.135,.027,-f*.42,f*.060);M.lathe(0,.046,0,[[.020,-.010],[.026,0],[.020,.010]],G,0,seg(14),{sz:.8});M.ball(0,.222,0,.0145,.0145,.0145,G,0,seg(12))}
    M.lathe(0,0,0,[[.034,0],[.040,.006],[.034,.014],[.020,.020]],G,0,seg(14),{sz:.62})})
   M.at(.3655*s,-.007,.3655*c,-h,()=>{M.lathe(0,0,0,[[.034,0],[.036,.008],[.031,.013],[.027,.012]],G,0,seg(18));M.patch((u,v)=>{const a=tau*v,q=u<.5?mix(.028,.021,u*2):mix(.021,0,(u-.5)*2);return [q*cos(a),.010+(u<.5?u*.030:.015+.003*(u-.5)),q*sin(a),mix(.86,1.18,u)]},4,seg(10),j%2?A:B,{out:[0,-.02,0]})},{rx:-PI/2})}
  M.patch((u,v)=>{const a=tau*u,b=v*PI/2,k=1+.045*(abs(cos(a*4))-.6)*sin(b)*cos(b)*2;return [.325*k*sin(b)*sin(a),-.01+.215*k*cos(b)**.9,-.325*k*sin(b)*cos(a),mix(1.06,.62,v)*(.80+.20*abs(cos(a*4))**.5)]},seg(64),seg(12),B,{out:[0,-.05,0]})
  M.lathe(0,.198,0,[[.040,0],[.046,.010],[.036,.020],[.018,.026]],O,0,seg(18));M.ball(0,.242,0,.026,.026,.026,O,0,seg(16))
 })
 else if(kind==='dragon')M.at(0,.08,0,0,()=>{
  const dos=[[0,-.01,.17],[0,.10,.155],[0,.22,.06],[0,.345,.005],[0,.455,-.055],[0,.485,-.150]],gros=u=>.094*(1-.46*u)*(1+.16*sin(PI*clamp(u*2.2)))
  tige30(M,dos,(u,a)=>{const k=u*17,b=floor(k),q=k-b,w=abs(sin(a*4+b*PI/2)),e=q*(.40+.60*w);return [gros(u)*(1+.10*e-.03),mix(.56,1.12,e)]},A,{n:50,k:30})
  tige30(M,dos,(u,a)=>{const k=u*15,q=k-floor(k);return [gros(u)*(1.055+.045*q),mix(.70,1.12,q)]},O,{n:42,k:7,a0:PI/2-.66,a1:PI/2+.66})
  M.at(0,.492,-.150,0,()=>{
   const tete=(u,a,bas)=>{const L=[[.052,.052],[.074,.064],[.080,.058],[.060,.040],[.050,.034],[.052,.036],[.034,.024],[0,0]],k=u*7,i=min(6,floor(k)),q=k-i,m=q*q*(3-2*q),x=mix(L[i][0],L[i+1][0],m),y=mix(L[i][1],L[i+1][1],m),h=sin(a);return bas?[x*.86*cos(a),(h<0?h*y*.62:h*.004),-.250*u*.90]:[x*cos(a),(h>0?h*y*(1+.22*Math.exp(-((u-.34)**2)/.008)*abs(cos(a))):h*y*.34),-.250*u]}
   M.patch((u,v)=>{const a=tau*v,p=tete(u,a,false);return [p[0],p[1]+.012,p[2],mix(.80,1.10,.5+.5*sin(a))*(1-.18*(sin(u*46)>.5))]},seg(28),seg(20),A,{out:[0,.01,-.10]})
   M.at(0,-.012,-.012,0,()=>{M.patch((u,v)=>{const a=tau*v,p=tete(u,a,true);return [p[0],p[1],p[2],mix(.74,1.04,.5+.5*sin(a))]},seg(24),seg(16),A,{out:[0,-.012,-.10]});for(const f of [-1,1])for(let i=0;i<6;i++){const u=.38+.10*i,p=tete(u,f>0?.05:PI-.05,true);M.cyl(p[0]*.90,.011,p[2],.0062,.0008,.022,I,0,seg(8))}},{rx:-.42})
   for(const f of [-1,1]){for(let i=0;i<7;i++){const u=.36+.078*i,p=tete(u,f>0?-.05:PI+.05,false),h=.021+(i===5?.013:0);M.cyl(p[0]*.90,.010-h/2,p[2],.0008,.0064,h,I,0,seg(8))}
    M.ball(f*.058,.046,-.082,.0165,.0175,.0190,O,0,seg(12));M.ball(f*.0705,.047,-.086,.0050,.0125,.0060,hue.ink??I,0,seg(8));M.patch((u,v)=>{const a=mix(-.4,PI+.2,u);return [f*(.050+.021*v),.050+.021*sin(a)*(1+.1*v),-.082-.026*cos(a),.9]},seg(12),2,A,{both:true,out:[0,.03,-.08]})
    M.ball(f*.020,.0405,-.203,.0080,.0052,.0100,hue.ink??B,0,seg(8))
    tige30(M,[[f*.036,.058,-.030],[f*.060,.110,.030],[f*.082,.140,.095],[f*.092,.190,.135]],(u,a)=>[.0165*(1-u)**.75*(1+.10*((u*9)%1<.4))+.001,mix(.70,1.10,u)],I,{n:22,k:10})
    for(let i=0;i<4;i++){const a=.15+.42*i;M.patch((u,v)=>{const w=(v-.5)*.036*(1-u)*(1+.4*sin(PI*u)),d=[f*(.30+.55*sin(a)),.62*cos(a)-.12,.70];return [f*.060+d[0]*.115*u,.012+d[1]*.115*u+w*sin(a)*f*0+w,-.018+d[2]*.115*u,mix(.72,1.12,u)]},seg(8),4,B,{both:true,out:[0,.0,-.05]})}}
  })
  for(let j=0;j<11;j++){const u=.05+.090*j,k=clamp(u)*5,i=min(4,floor(k)),q=k-i,p=dos[i].map((c,n)=>mix(c,dos[i+1][n],q)),d=dos[i+1].map((c,n)=>c-dos[i][n]),L=hypot(...d),ny=d[2]/L*-1,nz=d[1]/L,h=.052*(.55+.75*sin(PI*clamp(u*.9+.05)));M.patch((s9,v)=>{const w=.030*(1-s9)*(1+.35*sin(PI*s9)),t=v*2-1,R=gros(u)*.86+h*s9*1.35;return [.0085*(1-s9)*(1-abs(t))*(v<.5?1:1),p[1]+(ny*-1)*0+nz*0+d[1]/L*(w*t-.018*s9)+Math.abs(d[2]/L)*R,p[2]+d[2]/L*(w*t-.018*s9)+d[1]/L*R,mix(.74,1.14,s9)]},seg(7),4,B,{both:true,out:[-.2,p[1],p[2]]})}
  for(const f of [-1,1]){const e=[f*.070,.150,.105],c=[f*.200,.330,.150],D=[[f*.330,.520,.120],[f*.440,.400,.230],[f*.430,.230,.310],[f*.110,.080,.255]],bosse=(p,q,t)=>[0,1,2].map(n=>mix(p[n],q[n],t)+(n===1?.055*sin(PI*t):0))
   tige30(M,[e,[f*.150,.235,.150],c],(u,a)=>[.022*(1-.35*u),mix(.85,1.05,u)],A,{n:12,k:9});M.ball(...c,.020,.020,.020,A,0,seg(10));tige30(M,[c,[f*.205,.372,.128],[f*.200,.405,.112]],(u,a)=>[.011*(1-u)+.0008,1],I,{n:8,k:7})
   for(let i=0;i<3;i++)tige30(M,[c,bosse(c,D[i],.33),bosse(c,D[i],.66),D[i]],(u,a)=>[.0125*(1-.72*u),mix(.85,1.08,u)],A,{n:16,k:8})
   for(let i=0;i<3;i++)M.patch((u,v)=>{const p=bosse(c,D[i],u),q=i<2?bosse(c,D[i+1],u):[0,1,2].map(n=>mix(mix(c[n],e[n],min(1,u*1.0)),D[3][n],u*u)),r=[0,1,2].map(n=>mix(p[n],q[n],v)),k=1-.20*sin(PI*v)*u**2;return [c[0]+(r[0]-c[0])*k-f*.016*sin(PI*v)*sin(PI*u*.9),c[1]+(r[1]-c[1])*k,c[2]+(r[2]-c[2])*k,mix(.62,1.10,u)*(1-.14*sin(PI*v))]},seg(12),seg(10),B,{both:true,out:[f*.6,.30,.10]})}
  tige30(M,[[0,.012,.165],[.080,.004,.200],[.170,.006,.110],[.180,.010,-.020],[.095,.014,-.135],[-.030,.020,-.165],[-.105,.050,-.150]],(u,a)=>[.052*(1-u)**.8+.013,mix(.82,1.08,.5+.5*sin(a))*(1-.16*((u*26)%1<.3))],A,{n:46,k:11})
  M.at(-.092,.046,-.152,.15,()=>M.patch((u,v)=>{const a=tau*v,q=.016*(1-u)+.036*(u<.35?sin(u/.35*PI/2):(1-u)/.65);return [-.105*u,q*sin(a),q*.30*cos(a),mix(.8,1.15,u)]},seg(12),seg(10),B,{out:[-.05,0,0]}),{rz:-.35})
  M.lathe(0,-.03,0,[[.118,-.012],[.140,0],[.143,.014],[.130,.024],[.120,.034],[.126,.046],[.112,.056],[.060,.060]],G,0,seg(28));for(let i=0;i<12;i++){const h=i*tau/12;M.ball(.139*sin(h),-.020,.139*cos(h),.0105,.0105,.0105,O,0,seg(8))}
 })
 return M
}
const shields={
 rond:{name:'Rondache au soleil',price:0},
 ecu:{name:'Écu armorié',price:80},
 targe:{name:'Targe de joute',price:120},
 rayon:{name:'Bouclier rayonnant',price:170},
 rose:{name:'Rose de fer',price:210},
 gladiateur:{name:'Scutum aux foudres',price:170},
 viking:{name:'Rondache à planches',price:140},
 croise:{name:'Écu en amande',price:180},
 noir:{name:'Écu à encoche',price:230}}
function forgeShield(kind,art){
 kind=cousine.ecu[kind]||kind
 const M=new Smith().on('ecu'),h=hue,edge={
  rond:()=>.5,ecu:a=>{const x=sin(a),y=cos(a);if(y>.0)return min(.45/max(.001,abs(x)),.46/max(.001,y));return 1/hypot(x/.45,y/.66)},
  targe:a=>{const x=sin(a),y=cos(a),r=min(.42/max(.001,abs(x)),.52/max(.001,abs(y)));return min(r,.58)-.13*Math.exp(-(angleDiff(a,.62)**2)/.02)},
  rayon:a=>.44+.095*max(0,cos(a*12))**.6,rose:a=>.47+.05*abs(cos(a*3))}[kind]
 const dome=kind==='rond'?.05:.085,Z=t=>-.052-dome*(1-t*t),n=seg(kind==='rond'?40:64)
 const face=(t,a)=>{const r=edge(a)*t;return [r*sin(a),r*cos(a),Z(t)]}
 M.patch((u,v)=>face(v*.93,tau*u),n,seg(5),h.cloth,{out:[0,0,.6]})
 M.patch((u,v)=>{const p=face(v,tau*u);return [p[0],p[1],.02-.0*v,.55]},n,2,h.wood,{out:[0,0,-.8]})
 M.patch((u,v)=>{const a=tau*u,t=[.9,.915,.965,1.0,1.0,.97][Math.round(v*5)],z=[-.052,-.078,-.09,-.07,-.01,.03][Math.round(v*5)],p=face(t,a);return [p[0],p[1],z-(t<.95?dome*(1-t*t):0),v<.1?.6:1]},n,5,h.brass,{out:[0,0,.3]})
 const studs=kind==='rayon'?12:kind==='rose'?6:14;for(let i=0;i<studs;i++){const a=tau*(i+(kind==='rayon'?0:.5))/studs,p=face(.955,a);M.stud(p[0],p[1],-.092,.017,h.gold,1,6)}
 for(const y of [.1,-.1])M.box(0,y,.036,.3,.05,.018,h.leather);M.cyl(0,0,.09,.022,.022,.22,h.leather,0,8)
 if(kind==='rond'){
  M.patch((u,v)=>{const a=mix(-PI/2,PI/2,u),r=.165*v;return [r*sin(a),-.05+r*cos(a),-.112-.02*(1-v*v)]},seg(18),3,h.gold,{out:[0,0,.6]});M.box(0,-.056,-.108,.35,.02,.022,h.brass)
  for(let i=-2;i<=2;i++){const a=i*.56,w0=.034,w1=.062;M.patch((u,v)=>{const r=mix(.215,.35,v),x=(u-.5)*2*mix(w0,w1,v);return [r*sin(a)+x*cos(a),-.05+r*cos(a)-x*sin(a),-.1-.02*sin(PI*u)-.012*sin(PI*v)]},4,3,h.gold,{out:[0,0,.6]})}
 }else if(kind==='rayon'){M.patch((u,v)=>{const a=tau*u,r=.19*v;return [r*sin(a),r*cos(a),-.13-.07*(1-v*v)]},seg(26),4,h.metal,{out:[0,0,.6]});M.stud(0,0,-.2,.05,h.gold,1,10);for(let i=0;i<12;i++){const a=tau*i/12;M.patch((u,v)=>{const r=mix(.2,.42,v),x=(u-.5)*.075*(1-v*.86);return [r*sin(a)+x*cos(a),r*cos(a)-x*sin(a),Z(r/.47)-.016-.016*sin(PI*u)]},4,3,h.gold,{out:[0,0,.6]})}}
 else if(kind==='rose')for(let k=0;k<2;k++)for(let i=0;i<6;i++){const a=tau*(i+k*.5)/6,r=k?.13:.26,s=k?.09:.13;M.ball(r*sin(a),r*cos(a),-.12-k*.03,s,s,.035,k?h.metal:h.lining,0,seg(12))}
 if(kind==='rose')M.ball(0,0,-.185,.07,.07,.045,h.gold,0,seg(12))
 if(art&&(kind==='ecu'||kind==='targe')){const c=.062,y0=kind==='ecu'?.27:.29;art.forEach((row,y)=>[...row].forEach((q,x)=>{if(q==='#'){const X=(x-4.5)*c,Y=y0-y*c,t=hypot(X,Y)/edge(atan2(X,Y));M.box(X,Y,Z(min(1,t))-.012,c*1.01,c*1.01,.024,h.gold,0,{soft:0})}}))}
 return M
}
const forged=new Map(),crestSeat={rond:0,droit:-.05,barbute:0,bec:.03,loup:0,gladiateur:.078,viking:.078,croise:-.03,noir:.038,samourai:.004,oni:0,general:.078,dragon:.004,lion:.004,crane:.014,lune:.010,tonnelier:-.080}
const stock=(key,make,light)=>{const k=key+(light?'~'.repeat(+light):'');if(!forged.has(k)){const f=fineness;if(light)fineness*=light===2?.42:.62;forged.set(k,make().suitGeometry());fineness=f}return forged.get(k)}
function plate(p,parent,key,make){
 const m=new T.Mesh(stock(key,make,p.light),p.hard||p.cloak);m.castShadow=!R.software;m.userData.suit=true;parent.add(m)
 if(R.software){m.material=softMetal;bakeDye(m,p.cloak.userData.palette);p.plates.push(m)}
 return m
}
const softMetal=new T.MeshPhongMaterial({vertexColors:true});softMetal.userData.metal=true
let suitPieces=null
function donArmor(p,bones){
 bones=p.bones=[...bones,bones[0]]
 p.cloak=suitMaterial();p.hard=suitMaterial(p.cloak.userData);p.plates=[]
 for(const [k,v] of Object.entries(suitRoles))dyeSuit(p,{[k]:v})
 if(R.software){
  if(!suitPieces){const M=forgeSuit(),sets=bones.map(()=>new Smith());suitPieces=bones.map((_,b)=>{const pick=[];for(let i=0;i<M.idx.length;i+=3)if(M.J[M.idx[i]*4]===b)pick.push(M.idx[i],M.idx[i+1],M.idx[i+2]);const map=new Map(),S=sets[b];for(const i of pick){if(!map.has(i)){map.set(i,S.n);S.color(M.K[i*3]);S.vert(M.P[i*3],M.P[i*3+1],M.P[i*3+2],M.N[i*3],M.N[i*3+1],M.N[i*3+2],0,0,0,0,0,M.K[i*3+1])}S.idx.push(map.get(i))}return S.suitGeometry()})}
  p.suit=new T.Group();p.root.add(p.suit);p.suitParts=bones.map((_,b)=>{const m=new T.Mesh(suitPieces[b],softMetal);bones[b].add(m);p.plates.push(m);bakeDye(m,p.cloak.userData.palette);return m})
 }else{
  const m=new T.SkinnedMesh(stock('suit',forgeSuit,p.light),p.cloak);m.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4())
  m.boundingSphere=new T.Sphere(V(0,.95,0),1.9);m.castShadow=true;p.root.add(m);p.suit=m
 }
 return p
}
function don(p,slot,parent,key,make){
 p.worn??={};const old=p.worn[slot];if(old?.key===key)return old.m
 if(old){parent.remove(old.m);const i=p.plates.indexOf(old.m);if(i>=0)p.plates.splice(i,1)}
 const m=plate(p,parent,key,make);if(slot==='heaume')assombrir9(m.geometry,key);p.worn[slot]={key,m};return m
}
const sombres9=new WeakSet()
function assombrir9(g,key=''){
 const P=g?.attributes.position,N=g?.attributes.normal,D=g?.attributes.dye;if(!D||sombres9.has(g)||/lion|crane/.test(key))return;sombres9.add(g);const n=24,bord=new Float32Array(n).fill(9),ou=(x,z)=>Math.floor((atan2(x,z)/tau+1)*n)%n
 for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),r=hypot(x,z);if(r>.30&&r<.62){const k=ou(x,z);bord[k]=min(bord[k],P.getY(i))}}
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),r=hypot(x,z);if(r>.58||D.getX(i)>7.5||D.getY(i)<.2||(N.getX(i)*x+N.getZ(i)*z)>-.35*r)continue;D.setY(i,D.getY(i)*mix(1,.22,ease(clamp((y-bord[ou(x,z)]-.02)/.17))))}
 D.needsUpdate=true
}
const showSuit=(p,on)=>{p.suit.visible=on;if(p.suitParts)for(const m of p.suitParts)m.visible=on}
const lidGeometry=(()=>{const g=new T.BufferGeometry(),v=[],u=[],I=[],n=seg(20);for(let j=0;j<=1;j++)for(let i=0;i<=n;i++){const a=mix(-.62,.62,i/n);v.push(.519*sin(a),mix(-.075,.095,j),-.519*cos(a));u.push(a,mix(-.075,.095,j));if(j<1&&i<n){const k=i,b=i+n+1;I.push(k,b,k+1,k+1,b,b+1)}}
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);g.computeVertexNormals();return g})()
function openEyes(p){
 p.mood={anger:.25,joy:0,pain:0,dizzy:0,open:1,gx:0,gy:0,next:1+p.root.id%5*.7,shown:''}
 if(R.software){
  p.eyes=new T.Group();for(const f of [-1,1]){const g=new T.BufferGeometry(),vs=[],ids=[];for(let i=0;i<18;i++){const a=tau*i/18,h=f*(.286+.102*cos(a)),y=.024+.033*sin(a)+.012*cos(a);vs.push(.519*sin(h),y,-.519*cos(h));if(i>1)ids.push(...(f===1?[0,i,i-1]:[0,i-1,i]))}g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(ids);g.computeVertexNormals();p.eyes.add(new T.Mesh(g,new T.MeshBasicMaterial({color:0xffc048})))}
  p.head.add(p.eyes);p.gaze=c=>p.eyes.children.forEach(m=>m.material.color.setHex(c));return
 }
 const U={tone:{value:new T.Color(0xffc048)},mood:{value:new T.Vector4(.25,0,0,0)},lid:{value:new T.Vector3(1,0,0)},clock:{value:0}}
 const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 q;uniform vec3 tone;uniform vec4 mood;uniform vec3 lid;uniform float clock;
  float seg2(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
  void main(){
   float f=q.x<0.?-1.:1.;vec2 p=vec2(q.x*f-.286,q.y-.014)-vec2(lid.y*f,lid.z);
   // \u0152il au repos : amande large. La colère coupe le haut en biais, la joie creuse le bas.
   vec2 r=vec2(.112,.047*max(.06,lid.x)*(1.+.3*mood.y-.12*mood.x));
   float e=(length(p/r)-1.)*min(r.x,r.y);
   float brow=p.y-(.05-.049*mood.x+p.x*.42*mood.x);e=max(e,brow);
   if(mood.y>.02){float smile=.075-length(vec2(p.x*.62,p.y+.062));e=max(e,mix(-1.,smile,step(.02,mood.y))*mood.y);}
   if(mood.z>.5){float k=min(seg2(p,vec2(-.07,.0),vec2(.06,.04)),seg2(p,vec2(-.07,.0),vec2(.06,-.04)));e=k-.013;}
   if(mood.w>.5){float a=atan(p.y,p.x)+clock*5.*f,l=length(p*vec2(.62,1.));e=abs(fract(a/6.2832-l*24.)-.5)*.05-.011;e=max(e,l-.05);}
   // Sa lueur garde sa taille quand l'\u0153il se ferme, et s'éteint avant le bord de la fente : jamais un carré de lumière.
   float ry=max(.030,r.y),h=mood.z>.5||mood.w>.5?e:max((length(p/vec2(r.x,ry))-1.)*min(r.x,ry),brow),bord=smoothstep(.62,.47,abs(q.x))*smoothstep(.095,.070,q.y)*smoothstep(-.075,-.050,q.y);
   // La lueur de l'autre \u0153il passe le milieu de la fente quand il regarde de côté : elle s'arrêtait net, d'un trait droit entre les deux.
   if(mood.z<.5&&mood.w<.5){vec2 o=vec2(-q.x*f-.286+lid.y*f,q.y-.014-lid.z);h=min(h,max((length(o/vec2(r.x,ry))-1.)*min(r.x,ry),o.y-(.05-.049*mood.x+o.x*.42*mood.x)));}
   float w=min(fwidth(e)*.9,length(fwidth(q))*1.2)+.0006,a=1.-smoothstep(-w,w,e),halo=.42*exp(-max(h,0.)*46.)*bord*mix(.55,1.,min(1.,lid.x*1.6));
   vec3 c=mix(tone,vec3(1.,.96,.78),smoothstep(0.,.03,-e)*.75);
   float k=max(a,halo*(.35+.65*step(.0,1.)));if(k<.004)discard;gl_FragColor=vec4(mix(tone*1.05,c,a),k);
   #include <colorspace_fragment>
  }`})
 p.eyes=new T.Mesh(lidGeometry,m);p.eyes.renderOrder=3;p.eyes.userData.bare=true;p.head.add(p.eyes);p.gaze=c=>U.tone.value.setHex(c);p.lids=U
}
function lookAlive(p,d){
 const m=p.mood;if(!m)return
 const k=p.k,win=p.cheerful>0,to={anger:k==='hit'||k==='rush'||k==='kick'||k==='shove'||k==='slam'?1:p.calm>.5?-.15:.3,joy:p.salute>0||win?1:0,pain:k==='hurt'||k==='held'?1:0,dizzy:k==='fall'&&p.u>.2?1:0}
 const s=1-Math.exp(-d*14);m.anger=mix(m.anger,to.anger,s);m.joy=mix(m.joy,to.joy,s);m.pain=to.pain;m.dizzy=to.dizzy;if(win)p.cheerful-=d
 m.next-=d;if(m.next<0){m.next=1.6+((p.root.id*7+t*13)%30)/9;m.lid=.17}
 m.lid=max(0,(m.lid||0)-d);const shut=m.lid>0?abs(m.lid-.085)/.085:1;m.open=min(shut,p.block>.6?.7:1)
 m.gx=mix(m.gx,clamp(p.glance||0,-.09,.09),s*.6)
 if(p.lids){p.lids.mood.value.set(m.anger,m.joy,m.pain,m.dizzy);p.lids.lid.value.set(m.open,m.gx,m.gy);p.lids.clock.value=t}
 else p.eyes.visible=m.open>.4
}
//@@ armes.js
'use strict'
const allonge9={hands:.16,sword:1.38,sun:1.46,spear:2.35,axe:1.26,hammer:1.12}
const orne9={plat:1,fil:2,gorge:3,tresse:4,veines:5,email:6,cuir:7,frene:8,laiton:9,toile:10,noir:11,runes:12,argent:13,noyer:14,braise:15,croix:16,etendard:17}
class Enclume extends Smith{
 constructor(){super();this.on('arme');this.orne=0}
 sets(){return [...super.sets(),['O',3]]}
 vert(x,y,z,nx,ny,nz,u=0,v=0,l=0,s=0,g=0,k=1){const n=super.vert(x,y,z,nx,ny,nz,0,0,0,0,0,k),i=n*3;this.O[i]=u||0;this.O[i+1]=v||0;this.O[i+2]=this.orne;return n}
 pan(n){return max(3,Math.round(n*min(1,fineness/.8)))}
 sens(t0){const {P,N,idx:I}=this;for(let k=t0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];let d=0;for(const i of [a,b,c])d+=(uy*vz-uz*vy)*N[i]+(uz*vx-ux*vz)*N[i+1]+(ux*vy-uy*vx)*N[i+2];if(d<0){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}return this}
 nappe(fn,nu,nv,c,{dehors=[0,0,0],orne=0,deux=false}={}){
  const a=this.n,S=[];this.orne=orne;this.patch((u,v,i,j)=>{const p=fn(u,v,i,j);S.push(p[5],p[6]);return p},nu,nv,c,{out:dehors,both:deux});this.orne=0
  const {P,O}=this,n=(nu+1)*(nv+1),pas=(i,j)=>hypot(P[i*3]-P[j*3],P[i*3+1]-P[j*3+1],P[i*3+2]-P[j*3+2]),jm=nv>>1,im=nu>>1,L=[0],W=[0]
  for(let i=1;i<=nu;i++)L.push(L[i-1]+pas(a+jm*(nu+1)+i,a+jm*(nu+1)+i-1));for(let j=1;j<=nv;j++)W.push(W[j-1]+pas(a+j*(nu+1)+im,a+(j-1)*(nu+1)+im))
  for(let k=a;k<this.n;k++){const q=(k-a)%n,i=q%(nu+1),j=floor9(q/(nu+1));O[k*3]=S[q*2]??L[i];O[k*3+1]=S[q*2+1]??W[j]-W[nv]/2}return this
 }
 fut(R0,n,c,{x=0,y=0,sx=1,sy=1,vif=false,pans=false,orne=0,tour=0,autour=0}={}){
  n=this.pan(n);this.color(c);this.orne=orne;const t0=this.idx.length,S=Math.sign(R0.at(-1)[0]-R0[0][0])||1,m=R0.length-1,dir=j=>{const [z0,r0]=R0[j],[z1,r1]=R0[j+1],L=hypot(z1-z0,r1-r0)||1;return [-(r1-r0)/L*S,(z1-z0)/L*S]};let run=0
  for(let j=0;j<m;j++){
   const A=R0[j],B=R0[j+1],run0=run,d=dir(j),p=j&&!vif?dir(j-1):d,q=j<m-1&&!vif?dir(j+1):d,dl=hypot(B[0]-A[0],B[1]-A[1]),first=this.n,rang=(Q,k,l)=>{for(let i=0;i<=n;i++)for(const s of pans?[-1,1]:[0]){if(pans&&(i===0&&s<0||i===n&&s>0))continue;const a=tau*i/n+tour,b=a+s*PI/n;this.vert(x+Q[1]*cos(a)*sx,y+Q[1]*sin(a)*sy,Q[0],k[1]*cos(b)/sx,k[1]*sin(b)/sy,k[0],autour?i/n*autour:l,autour?l-hypot(B[0]-A[0],B[1]-A[1])/2-run0:i/n,0,0,0,Q[2]??1)}}
   rang(A,[d[0]+p[0],d[1]+p[1]],run);rang(B,[d[0]+q[0],d[1]+q[1]],run+=dl);const w=(this.n-first)/2
   for(let i=0;i<n;i++){const a=first+(pans?2*i:i),b=a+1;if(A[1]>1e-4)this.tri(a,b,a+w);if(B[1]>1e-4)this.tri(b,b+w,a+w)}
  }
  this.orne=0;return this.sens(t0)
 }
 bras(fn,nu,n,c,{pans=false,orne=0,tour=0,bouts=true,e=1}={}){
  nu=this.pan(nu);n=pans?n:this.pan(n);this.color(c);this.orne=orne;const t0=this.idx.length,first=this.n,K=[];for(let i=0;i<=nu;i++)K.push(fn(i/nu))
  const bombe=q=>Math.sign(q)*abs(q)**e,T9=i=>{const a=K[max(0,i-1)],b=K[min(nu,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/L,(b[1]-a[1])/L]};let run=0
  K.forEach((k,i)=>{if(i)run+=hypot(k[0]-K[i-1][0],k[1]-K[i-1][1]);const [tx,tz]=T9(i),nx=-tz,nz=tx,r=max(k[2],.0005),y=max(k[3],.0005),q=K[min(nu,i+1)],o=K[max(0,i-1)],pente=(q[2]-o[2])/(hypot(q[0]-o[0],q[1]-o[1])||1)
   for(let j=0;j<=n;j++)for(const s of pans?[-1,1]:[0]){if(pans&&(j===0&&s<0||j===n&&s>0))continue;const a=tau*j/n+tour,b=a+s*PI/n,C=cos(b)*y,D=sin(b)*r,l=hypot(C,D)||1;this.vert(k[0]+nx*bombe(cos(a))*r,bombe(sin(a))*y,k[1]+nz*bombe(cos(a))*r,nx*C/l-tx*pente,D/l,nz*C/l-tz*pente,run,j/n,0,0,0,k[4]??1)}})
  const w=(this.n-first)/(nu+1);for(let i=0;i<nu;i++)for(let j=0;j<n;j++){const a=first+i*w+(pans?2*j:j),b=a+w;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}
  if(bouts)for(const [i,s] of [[0,-1],[nu,1]]){const k=K[i];if(k[2]<.006)continue;const [tx,tz]=T9(i),m=this.vert(k[0],0,k[1],tx*s,0,tz*s,0,0,0,0,0,k[4]??1);for(let j=0;j<=n;j++){const a=tau*j/n+tour;this.vert(k[0]-tz*bombe(cos(a))*k[2],bombe(sin(a))*k[3],k[1]+tx*bombe(cos(a))*k[2],tx*s,0,tz*s,0,0,0,0,0,k[4]??1)}for(let j=1;j<=n;j++)this.tri(m,m+j,m+j+1)}
  this.orne=0;return this.sens(t0)
 }
 pave(x,y,z,w,h,d,e,c,{ton=1,orne=0}={}){
  this.color(c);this.orne=orne;const t0=this.idx.length,f=this.n,D=[w/2,h/2,d/2],s=k=>k?1:-1,id=(a,b,g,k)=>f+(a*4+b*2+g)*3+k
  for(let i=0;i<8;i++){const S=[s(i>>2&1),s(i>>1&1),s(i&1)];for(let k=0;k<3;k++){const p=S.map((q,a)=>q*(D[a]-(a===k?0:min(e,D[a]*.9)))),n=S.map((q,a)=>q*(a===k?1:.12));this.vert(x+p[0],y+p[1],z+p[2],...n,-(z+p[2]),p[0],0,0,0,ton)}}
  const Q=(a,b,g,j)=>{this.tri(a,b,g);this.tri(a,g,j)},at=(k,v)=>{const o=[0,0,0];[k,(k+1)%3,(k+2)%3].forEach((a,i)=>o[a]=v[i]);return o}
  for(let k=0;k<3;k++)for(const q of [0,1]){Q(...[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>id(...at(k,[q,a,b]),k)));for(const r of [0,1]){const l=(k+1)%3,A=v=>at(k,[q,r,v]);Q(id(...A(0),k),id(...A(1),k),id(...A(1),l),id(...A(0),l))}}
  for(let i=0;i<8;i++){const a=f+i*3;this.tri(a,a+1,a+2)}this.orne=0;return this.sens(t0)
 }
 plaque(pts,y1,e,c,{y0=0,orne=0,centre=null,ton=1,bombe=0,cotes=[-1,1],large=1}={}){
  this.color(c);const t0=this.idx.length,n=pts.length;let air=0;pts.forEach((p,i)=>{const q=pts[(i+1)%n];air+=p[0]*q[1]-q[0]*p[1]});const S=Math.sign(air)
  const bord=pts.map((p,i)=>{const q=pts[(i+1)%n],L=hypot(q[0]-p[0],q[1]-p[1])||1;return [(q[1]-p[1])/L*S,-(q[0]-p[0])/L*S]})
  const rentre=pts.map((p,i)=>{const a=bord[(i+n-1)%n],b=bord[i],x=a[0]+b[0],z=a[1]+b[1],k=e/max(.35,(x*x+z*z)/2);return [p[0]-x*k,p[1]-z*k]}),doux=(i,j)=>bord[i][0]*bord[j][0]+bord[i][1]*bord[j][1]>.72,nb=(i,b)=>{const j=b?(i+1)%n:(i+n-1)%n;return doux(i,j)?[(bord[i][0]+bord[j][0])/2,(bord[i][1]+bord[j][1])/2]:bord[i]}
  const g=centre||rentre.reduce((o,p)=>[o[0]+p[0]/n,o[1]+p[1]/n],[0,0])
  for(const s of cotes){
   this.orne=orne;const m=this.vert(g[0],s*(y1+bombe),g[1],0,s,0,-g[1],g[0]/large,0,0,0,ton);for(let i=0;i<=n;i++){const p=rentre[i%n];this.vert(p[0],s*y1,p[1],bombe*3*(p[0]-g[0]),s,bombe*3*(p[1]-g[1]),-p[1],p[0]/large,0,0,0,ton)}for(let i=1;i<=n;i++)this.tri(m,m+i,m+i+1)
   this.orne=c===hue.brass||c===hue.gold?orne9.laiton:orne9.plat;for(let i=0;i<n;i++){const j=(i+1)%n,a=nb(i,0),b=nb(i,1),v=this.n;for(const [p,k,u,q] of [[pts[i],a,.55,y1-e],[pts[j],b,.55,y1-e],[rentre[j],b,1.6,y1],[rentre[i],a,1.6,y1]])this.vert(p[0],s*q,p[1],k[0],s*u,k[1],-p[1],p[0],0,0,0,ton);this.quad(v,v+1,v+2,v+3)
    if(y1-e>y0+1e-4){const w=this.n;for(const [p,k,q] of [[pts[i],a,y0],[pts[j],b,y0],[pts[j],b,y1-e],[pts[i],a,y1-e]])this.vert(p[0],s*q,p[1],k[0],0,k[1],-p[1],p[0],0,0,0,ton*(q===y0&&y0?.7:1));this.quad(w,w+1,w+2,w+3)}}
  }
  return this.sens(t0)
 }
 clou(x,y,z,r,c,s=1,h=.6,n=6){
  this.color(c);this.orne=orne9.laiton;const t0=this.idx.length,f=this.n;for(const [q,k,l] of [[1,0,.5],[.74,.62,1.1]])for(let i=0;i<=n;i++){const a=tau*i/n;this.vert(x+r*q*sin(a),y+s*r*h*k,z-r*q*cos(a),sin(a),s*l,-cos(a),0,0,0,0,0,k?1:.8)}const m=this.vert(x,y+s*r*h,z,0,s,0)
  for(let i=0;i<n;i++){const a=f+i,b=a+n+1;this.tri(a,b,a+1);this.tri(a+1,b,b+1);this.tri(b,m,b+1)}this.orne=0;return this.sens(t0)
 }
 medaillon(x,y,z,r,{cotes=[-1,1],n=16,fond=hue.cloth,cercle=hue.gold,h=.012,orne=orne9.email}={}){
  n=this.pan(n);for(const s of cotes)this.at(x,s*y,z,0,()=>{
   this.orne=orne9.laiton;this.lathe(0,0,0,[[r*1.24,-h*.6],[r*1.2,h*.75],[r*1.04,h],[r*.97,h*.2]],cercle,0,n);this.color(fond);this.orne=orne;const m=this.vert(0,h*.75,0,0,1,0,0,0,0,0,0,1.06);for(let i=0;i<=n;i++){const a=tau*i/n;this.vert(r*sin(a),h*.25,-r*cos(a),.32*sin(a),1,-.32*cos(a),s*sin(a),s*cos(a),0,0,0,.9)}for(let i=1;i<=n;i++)this.tri(m,m+i+1,m+i);this.orne=0
  },{rx:s<0?PI:0});return this
 }
 spire(z0,z1,rayon,t,tours,c,{sy=1,pas=10}={}){
  this.color(c);this.orne=orne9.laiton;const N=this.pan(tours*pas),t0=this.idx.length,f=this.n
  for(let i=0;i<=N;i++){const u=i/N,a=tours*tau*u,z=mix(z0,z1,u),r=rayon(z),C=cos(a),S=sin(a)*sy;for(const [q,k,l,b] of [[-.1,-1,.35,.6],[1,0,1,1.05],[-.1,1,.35,.6]])this.vert((r+t*q)*C,(r+t*q)*S,z+t*k,C*l,S*l,k,0,0,0,0,0,b)}
  for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=f+i*3+j,b=a+3;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}this.orne=0;return this.sens(t0)
 }
 virole(z,r,l,c=hue.brass,{x=0,sy=1,n=12,h=.009}={}){return this.fut([[z-l/2,r-.002,.7],[z-l/2+h*.4,r+h],[z+l/2-h*.4,r+h],[z+l/2,r-.002,.7]],n,c,{x,sy,vif:true,orne:orne9.laiton})}
 lame(z0,z1,large,mince,{gorge=[0,.66,.3,.5],arete=.62,crans=lameCrans,ame=hue.core,plat=hue.core,fil=hue.edge,onde=()=>0,creux=orne9.gorge,fin=null,denture=null}={}){
  const [g0,g1,gl,gp]=gorge,z=u=>mix(z0,z1,u),fond=u=>ease((u-g0)/.05+1)*(1-ease((u-g1)/.09)),toit=k=>1-.2*k,mi=[0,0,(z0+z1)/2],L=abs(z1-z0),nu=crans.length-1,F=fin||crans,nf=F.length-1
  for(const s of [-1,1]){
   const cote={dehors:mi};if(gl)this.nappe((_,v,i)=>{const u=crans[i],w=large(u),q=v*2-1,k=fond(u);return [onde(u)+q*gl*w,s*mince(u)*(toit(abs(q)*gl/arete*.6)-k*gp*(1-q*q)**.8),z(u),1-.3*k*(1-q*q),0,u*L,creux>=orne9.runes&&creux<orne9.argent?q*gl*w:q]},nu,4,ame,{...cote,orne:creux+min(.2,gl*large(.2))})
   for(const f of [-1,1]){
    this.nappe((_,v,i)=>{const u=crans[i],w=large(u),k=mix(gl,arete,v);return [onde(u)+f*k*w,s*mince(u)*toit(k/arete*.6+(v?.4:0)),z(u),1,0,u*L,v]},nu,1,plat,{...cote,orne:orne9.plat})
    this.nappe((_,v,i)=>{const u=F[i],w=large(u);return [onde(u)+f*(v?denture?denture(u,w,f):w:arete*w),s*mince(u)*(v?0:.8),z(u),v?1.12:1,v,u*L,v]},nf,1,fil,{...cote,orne:orne9.fil})
   }
  }
  return this
 }
 griffe(f,z0,z1,x0,x1,h,e,c,{nu=3,nv=1}={}){
  const Z=k=>mix(z0,z1,k),X=k=>mix(x0,x1,k),tx=X(1)+h,tz=Z(1.03),dos=u=>[X(u)+h*(u+.13*sin(PI*u)),mix(z0,tz,u)],creux=u=>{const a=(1-u)**2,b=2*u*(1-u),g=u*u;return [a*X(.78)+b*(X(.9)+.16*h)+g*tx,a*Z(.78)+b*Z(.93)+g*tz]},ligne=u=>[mix(X(.5)*.80,tx,u),mix(Z(.50),tz,u**1.15),e*max(0,1-u)**.8]
  for(const s of [-1,1])for(const bord of [dos,creux])this.nappe((u,v)=>{const [a,b,y]=ligne(u),[p,q]=bord(u),m=max(v,u*u);return [f*mix(a,p,v),s*y*(1-v),mix(b,q,v),mix(.90,1.12,m),0,mix(b,q,v),mix(.42,1,m)]},nu,nv,c,{dehors:[f*X(.6),0,Z(.6)],orne:orne9.fil});return this
 }
 ombrer(force=1.25,R0=.1){
  const {P,N,K,idx:I}=this,g=new Map(),cle=(x,y,z)=>x*73856093^y*19349663^z*83492791,q=v=>floor9(v/R0),T0=[]
  for(let k=0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=hypot(nx,ny,nz);if(l<1e-9)continue;const o=[(P[a]+P[b]+P[c])/3,(P[a+1]+P[b+1]+P[c+1])/3,(P[a+2]+P[b+2]+P[c+2])/3,nx/l,ny/l,nz/l,l/2],h=cle(q(o[0]),q(o[1]),q(o[2]));g.has(h)?g.get(h).push(o):g.set(h,[o])}
  for(let i=0;i<this.n;i++){
   const j=i*3,x=P[j]+N[j]*.002,y=P[j+1]+N[j+1]*.002,z=P[j+2]+N[j+2]*.002;let s=0
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const l=g.get(cle(q(x)+a,q(y)+b,q(z)+c));if(l)for(const o of l){const dx=o[0]-x,dy=o[1]-y,dz=o[2]-z,r=dx*dx+dy*dy+dz*dz;if(r>R0*R0||r<1e-8)continue;const w=sqrt(r),ci=(dx*N[j]+dy*N[j+1]+dz*N[j+2])/w;if(ci<.06)continue;s+=o[6]*ci*abs(dx*o[3]+dy*o[4]+dz*o[5])/w/(PI*r+o[6])*(1-r/(R0*R0))}}
   K[j+1]*=1-min(.72,s*force)
  }
  return this
 }
 suitGeometry(){this.ombrer();const g=super.suitGeometry();g.setAttribute('orne',new T.BufferAttribute(this.O.slice(0,this.n*3),3));return g}
}
const floor9=Math.floor,lameCrans=[0,.1,.22,.34,.46,.58,.66,.72,.78,.84,.885,.925,.96,.985,1]
const forges9={}
function fusee9(M,z0,z1,r,{sy=.9,cuir=hue.leather,fil=hue.gold,tours=5,viroles=hue.brass,ventre=.16,n=12}={}){
 const R0=z=>{const u=(z-z0)/(z1-z0);return r*(1+ventre*sin(PI*clamp(u))**.8-ventre*.5)},P=[];for(let i=0;i<=6;i++){const z=mix(z0,z1,i/6);P.push([z,R0(z)])}
 M.fut(P,n,cuir,{sy,orne:orne9.cuir});if(tours)M.spire(z0+.012,z1-.012,R0,.0068,tours,fil,{sy});if(viroles!==null)for(const [z,s] of [[z0,1],[z1,-1]])M.virole(z,R0(z),.026,viroles,{sy:mix(1,sy,.6)})
}
function roue9(M,z,r,e,{cercle=hue.brass,fond=hue.cloth,n=20,orne=orne9.email}={}){
 M.at(0,0,z,0,()=>M.fut([[e*.72,r*.6],[e,r*.7],[e*.92,r*.84],[e*.4,r],[-e*.4,r],[-e*.92,r*.84],[-e,r*.7],[-e*.72,r*.6]],n,cercle,{vif:true,orne:orne9.laiton}),{rx:PI/2})
 M.medaillon(0,e*.72,z,r*.56,{fond,n:n*.8,h:.006,orne})
}
forges9.sword=(M,h)=>{
 M.lame(-.19,-allonge9.sword,u=>u<.78?mix(.102,.08,u/.78):.08*sqrt(max(0,1-((u-.78)/.22)**1.75)),u=>.038*mix(1,.72,u)*(u>.8?mix(1,.35,(u-.8)/.2):1),{gorge:[.1,.64,.34,.62],arete:.64})
 const langue=(k,y0)=>[[-.062*k,-.18],[-.062*k,-.27-.03*k],[-.044*k,-.33-.02*k],[0,-.36-.06*k],[.044*k,-.33-.02*k],[.062*k,-.27-.03*k],[.062*k,-.18]]
 M.plaque(langue(1),.05,.01,h.brass,{orne:orne9.laiton,centre:[0,-.26]});M.plaque(langue(.7),.055,.004,h.trim,{y0:.045,orne:orne9.tresse+.03,centre:[0,-.26]})
 M.plaque([[-.088,-.155],[-.058,-.21],[.058,-.21],[.088,-.155],[.058,-.098],[-.058,-.098]],.07,.016,h.brass,{orne:orne9.laiton,bombe:.004})
 M.medaillon(0,.072,-.155,.03,{n:12,fond:h.plumeB,h:.01});for(const s of [-1,1])M.ball(0,s*.078,-.155,.027,.016,.027,h.plumeB,0,M.pan(9))
 for(const f of [-1,1]){
  M.bras(u=>[f*(.06+.208*u),-.155-.098*u**2,mix(.036,.02,ease(u*1.2)),mix(.047,.022,ease(u*1.1)),1],8,6,h.brass,{pans:true,orne:orne9.laiton})
  M.bras(u=>[f*(.112+.02*u),-.158-.008*u,.041-.012*abs(u-.5),.048-.012*abs(u-.5)],2,8,h.gold,{orne:orne9.laiton})
  const X=f*.285,Z=-.265,a0=atan2(-.196,.208),pts=[];for(const k of [-1,0,1])for(let i=0;i<6;i++){const a=k*PI/2,b=a+(i/5-.5)*3.7,x=.036*cos(a)+.0245*cos(b),z=.036*sin(a)+.0245*sin(b);pts.push([X+f*(x*cos(a0)-z*sin(a0)),Z+x*sin(a0)+z*cos(a0)])}for(const q of [.014,-.014])pts.push([X+f*(-.034*cos(a0)-q*sin(a0)),Z-.034*sin(a0)+q*cos(a0)])
  M.plaque(pts,.027,.008,h.brass,{orne:orne9.laiton,centre:[X,Z]});for(const s of [-1,1])M.clou(X,s*.025,Z,.018,h.gold,s,.7,7)
 }
 fusee9(M,-.1,.146,.043,{tours:4.5});roue9(M,.223,.088,.046);M.fut([[.3,.026],[.312,.024],[.32,.012],[.323,0]],8,h.gold,{orne:orne9.laiton})
}
const manche9=(z,f=1)=>f*.034*sin(z*3.1)*(z<-.8?1-ease((-.8-z)/.25):1)
function taillant9(M,F,haut,bas,ventre,{joue=hue.metal,bande=orne9.tresse+.05,ton=1,epais=.05,v0=.3,v1=.7,nu=20,fil=hue.edge,rive=hue.trim,denture=null,ame=hue.metal,pas=null,mince=1}={}){
 const bez=(q,v)=>[0,1].map(k=>(1-v)**2*q[0][k]+2*v*(1-v)*q[1][k]+v*v*q[2][k]),at=(u,v)=>{const a=bez(haut,v),b=bez(bas,v),k=1-(2*u-1)**2,d=denture&&v>.99?denture(u):0;return [F*(mix(a[0],b[0],u)+ventre*v*v*k-d),mix(a[1],b[1],u)]}
 const y=v=>mince*(v<.24?mix(epais,.031,ease(v/.24)):v<v1?mix(.031,.024,(v-.24)/(v1-.24)):v<(1+v1)/2?mix(.024,.0085,(v-v1)/(1-v1)*2):.0085*(2-(v-v1)/(1-v1)*2)),mi=[...at(.5,.45)],dehors=[mi[0],0,mi[1]];nu=pas?pas.length-1:M.pan(nu)
 for(const s of [-1,1]){const pan=(a,b,n,c,orne,fil,t0=1,t1=1,k=1)=>M.nappe((U,v,i)=>{const u=pas?pas[i]:U,w=mix(a,b,v),[x,z]=at(u,w);return [x,s*y(w),z,mix(t0,t1,v)*ton,fil?v:0,undefined,orne===orne9.fil||orne===orne9.plat?v:undefined]},nu,n,c,{dehors,orne})
  pan(0,v0,3,ame,orne9.noir,0,.82,1);pan(v0,v1,1,joue,bande,0);pan(v1,1,2,fil,orne9.fil,1,1,1.12)}
 for(const u of [0,1])M.nappe((q,v)=>{const [x,z]=at(u,q);return [x,(v*2-1)*y(q),z,.92]},8,2,rive,{dehors,orne:orne9.fil})
 return at
}
forges9.axe=(M,h,{fer=M=>taillant9(M,-1,[[.06,-1.105],[.2,-1.1],[.4,-1.26]],[[.06,-.9],[.31,-.95],[.335,-.53]],.105,{bande:orne9.tresse+.072}),dos=pointe9,bois=orne9.noyer,cuir=h.leather,bague=h.brass,or=h.gold,oeil=h.trim,email=orne9.email,coiffe=1}={})=>{
 const F=-1,c=z=>manche9(z,F),z=u=>mix(.37,-1.14,u)
 M.bras(u=>[c(z(u)),z(u),mix(.05,.047,u)+.016*ease((.12-u)/.12)-.006*sin(PI*u),.04+.012*ease((.1-u)/.1)],18,10,bois===orne9.frene?h.ivory:h.wood,{orne:bois})
 M.bras(u=>{const q=mix(.215,-.2,u);return [c(q),q,.056,.047]},6,11,cuir,{orne:orne9.cuir});for(const [q,r] of [[.215,.054],[-.2,.054],[-.47,.047],[-.51,.047]])M.virole(q,r,q<-.4?.02:.028,q<-.4?oeil:bague,{x:c(q),sy:.86})
 M.fut([[.355,.066],[.372,.07],[.392,.058],[.402,.03],[.404,0]],10,bague,{x:c(.37),sy:.8,orne:orne9.laiton})
 for(const s of [-1,1]){M.pave(c(-.72),s*.046,-.735,.034,.016,.3,.007,oeil,{orne:orne9.noir});for(const q of [-.63,-.8])M.clou(c(q),s*.053,q,.013,or,s)}
 M.fut([[-.875,.066],[-.885,.076],[-1.115,.076],[-1.125,.066]],10,oeil,{sx:1.12,sy:.92,vif:true,orne:orne9.noir});for(const q of [-.872,-1.128])M.virole(q,.072,.034,bague,{sy:.92,h:.011});if(email)M.medaillon(0,.066,-1,.043,{n:14,orne:email,cercle:or})
 if(coiffe)M.fut([[-1.14,.062],[-1.165,.058],[-1.19,.036],[-1.198,0]],10,bague,{sy:.9,orne:orne9.laiton})
 fer(M);dos?.(M,-F,bague)
}
function pointe9(M,f,c){M.bras(u=>[f*(.07+.235*u),-1+.05*u*u,mix(.054,.004,u**.9),mix(.05,.004,u**.9)],6,4,hue.edge,{pans:true,orne:orne9.plat});M.at(f*.09,0,-1,-f*PI/2,()=>M.fut([[.014,.052],[.012,.06],[-.016,.057],[-.018,.045]],8,c,{vif:true,orne:orne9.laiton}))}
function talon9(M,f,c){M.pave(f*.115,0,-1,.09,.085,.13,.014,hue.trim,{orne:orne9.noir});M.pave(f*.175,0,-1,.05,.105,.155,.016,hue.metal,{orne:orne9.noir});M.pave(f*.075,0,-1,.03,.12,.17,.01,c,{orne:orne9.laiton})}
forges9.sun=(M,h)=>{
 const C=[];for(let i=0;i<=22;i++)C.push(i/22*.86);C.push(.9,.93,.96,.985,1);const w=u=>.118*(u<.8?mix(1,.84,u/.8):.84*sqrt(max(0,1-((u-.8)/.2)**1.7)))*(1+.15*sin(u*32)*(1-u*.75))
 M.lame(-.2,-allonge9.sun,w,u=>.043*mix(1,.72,u)*(u>.82?mix(1,.35,(u-.82)/.18):1),{gorge:[.04,.84,.36,.5],arete:.68,crans:C,ame:h.ivory,plat:h.gold,fil:h.edge,creux:orne9.veines})
 M.at(0,0,-.2,0,()=>M.fut([[.052,.05],[.06,.062],[.056,.082],[.034,.128],[.018,.136],[-.018,.136],[-.034,.128],[-.056,.082],[-.06,.062],[-.052,.05]],20,h.gold,{vif:true,orne:orne9.laiton}),{rx:PI/2})
 M.orne=orne9.braise;for(const s of [-1,1])M.ball(0,s*.05,-.2,.052,.026,.052,h.ivory,0,M.pan(12));M.orne=0
 for(const s of [-1,1])for(let i=0;i<12;i++){const a=(i+.5)*tau/12;M.at(.104*sin(a),0,-.2-.104*cos(a),-a,()=>M.plaque([[-.013,.016],[0,-.022],[.013,.016]],.05,.006,h.brass,{y0:.03,cotes:[s],orne:orne9.laiton}))}
 for(let i=0;i<16;i++){const a=i*tau/16,long=i%2?.1:.15,l=i%2?.036:.042;if(i===0||i===8||i===4||i===12)continue;for(const s of [-1,1])for(const f of [-1,1])M.nappe((u,v)=>{const r=.128+long*u,x=(1-v)*f*l*(1-u)+(i%2?0:.016*sin(u*5)*u);return [r*sin(a)+x*cos(a),s*.022*v*(1-u*.8),-.2-r*cos(a)+x*sin(a),mix(.86,1.12,v)]},i%2?1:4,1,i%2?h.brass:h.gold,{dehors:[(.128+long*.4)*sin(a),0,-.2-(.128+long*.4)*cos(a)],orne:orne9.laiton})}
 for(const f of [-1,1])M.bras(u=>[f*(.11+.25*u),-.2+.034*sin(u*6.6)-.15*u**2.2,mix(.042,.003,u**1.2),mix(.036,.004,u**1.3)],12,6,h.gold,{pans:true,orne:orne9.laiton})
 fusee9(M,-.085,.185,.042,{cuir:h.ivory,tours:5,viroles:h.gold})
 M.fut([[.2,.03],[.21,.056],[.225,.06],[.232,.05]],14,h.brass,{vif:true,orne:orne9.laiton});M.orne=orne9.braise;M.ball(0,0,.268,.05,.05,.05,h.ivory,0,M.pan(12));M.orne=0
 for(let i=0;i<6;i++){const a=i*tau/6;M.at(0,0,.262,0,()=>M.bras(u=>[.03+.032*sin(PI*u*.8),-.036+.1*u,.009,.012*(1-u*.7)],5,4,h.gold,{pans:true,orne:orne9.laiton}),{rz:a})}
 M.fut([[.31,.022],[.322,.026],[.336,.012],[.352,0]],8,h.gold,{orne:orne9.laiton})
}
forges9.spear=(M,h,{tete=feuille9,fanion=h.cloth,frange=h.lining,dessin=orne9.toile+.08,cuir=h.leather,bague=h.brass,or=h.gold,bois=orne9.frene}={})=>{
 const r=u=>mix(.039,.033,u)*(1+.018*sin(u*37)),z=u=>mix(.5,-1.7,u)
 M.bras(u=>[.004*sin(u*9),z(u),r(u),r(u)],20,10,bois===orne9.frene?h.ivory:h.wood,{orne:bois})
 fusee9(M,-.17,.17,.046,{tours:0,sy:1,ventre:.06,cuir,viroles:bague});for(const q of [.36,-.55,-1.0])M.virole(q,.038,.03,h.trim,{h:.007})
 M.fut([[.47,.043],[.48,.052],[.56,.05],[.575,.036],[.7,.012],[.72,0]],9,h.trim,{vif:true,orne:orne9.noir});M.virole(.475,.046,.024,bague)
 tete(M,h,bague,or)
 if(fanion===null)return
 for(const s of [-1,1])for(const [a,b,c,ton] of [[0,.86,fanion,1],[.86,1,frange,1]])M.nappe((u,v)=>{const q=abs(v-.5)*2,k=mix(a,b,u),x=.045+.44*k*(.68+.32*q);return [x,s*.0022,-1.1-.3*v,ton,2+x/.49,x,v]},a?1:8,4,c,{dehors:[.2,-s*2,-1.25],orne:a?orne9.toile:dessin})
 for(const q of [-1.095,-1.405])M.virole(q,.037,.03,or,{h:.009})
}
function douille9(M,c,or){M.fut([[-1.56,.045],[-1.57,.057],[-1.65,.053],[-1.81,.04],[-1.87,.034]],8,hue.trim,{pans:true,orne:orne9.noir});M.virole(-1.56,.052,.036,c,{h:.011});M.virole(-1.79,.04,.028,or,{h:.009})}
function feuille9(M,h,c,or,{ailes=[[.03,-1.605],[.115,-1.63],[.198,-1.735],[.212,-1.82],[.135,-1.755],[.03,-1.715]],plat=h.metal,denture=null}={}){
 const L=allonge9.spear,w=u=>.15*(u<.3?mix(.3,1,ease(u/.3)):max(0,1-((u-.3)/.7)**1.9)**.8);let C=[0,.06,.12,.18,.24,.3,.4,.5,.6,.7,.8,.88,.94,.98,1];if(denture)C=[0,.06,.12,.18,.24,.3,.36,.362,.46,.462,.56,.562,.66,.662,.78,.88,.94,.98,1]
 douille9(M,c,or);for(const f of [-1,1]){M.plaque(ailes.map(p=>[f*p[0],p[1]]),.018,.013,h.edge,{orne:orne9.plat,centre:[f*.1,-1.685]});for(const s of [-1,1])M.clou(f*.07,s*.016,-1.662,.015,or,s)}
 M.lame(-1.8,-L,w,u=>.04*mix(1,.4,u),{gorge:[0,1,0,0],arete:.5,crans:C,plat,denture});M.bras(u=>[0,mix(-1.8,-L+.02,u),mix(.026,.002,u),mix(.052,.013,u)],6,4,h.edge,{pans:true,orne:orne9.plat})
}
forges9.hammer=(M,h,{email=orne9.email,acier=h.metal,bague=h.brass,cuir=h.leather}={})=>{
 const F=-1,Z=-.884,K=1.18
 M.bras(u=>[0,mix(.36,-1,u),mix(.056,.05,u),mix(.05,.046,u)],12,10,h.wood,{orne:orne9.noyer});M.bras(u=>[0,mix(.25,-.2,u),.063,.057],6,11,cuir,{orne:orne9.cuir});for(const [q,r,c] of [[.25,.06,bague],[-.2,.06,bague],[-.4,.052,h.trim],[-.56,.052,h.trim]])M.virole(q,r,.034,c,{sy:.92,h:.011})
 M.fut([[.34,.058],[.35,.074],[.385,.076],[.405,.05],[.41,.0]],10,h.trim,{vif:true,sy:.94,orne:orne9.noir});for(let i=0;i<5;i++){const a=i*tau/5;M.at(0,0,.367,0,()=>M.clou(0,.072,0,.013,h.gold),{rz:a})}
 for(const s of [-1,1]){M.pave(0,s*.054,-.65,.05,.018,.26,.008,h.trim,{orne:orne9.noir});for(const q of [-.55,-.69])M.clou(0,s*.062,q,.015,h.gold,s)}
 M.at(0,0,Z*(1-K),0,()=>{
 M.pave(0,0,Z,.19,.25,.27,.035,h.trim,{orne:orne9.noir});M.medaillon(0,.127,Z,.075,{n:18,h:.014,orne:email});for(const s of [-1,1])for(const a of [-1,1])for(const b of [-1,1])M.clou(a*.062,s*.124,Z+b*.098,.014,h.gold,s)
 M.at(0,0,Z,-F*PI/2,()=>{
  M.fut([[-.09,.122],[-.13,.118],[-.145,.14]],8,acier,{pans:true,vif:true,orne:orne9.noir,tour:PI/8});M.fut([[-.145,.14],[-.215,.198]],8,h.trim,{pans:true,vif:true,orne:orne9.runes+.032,tour:PI/8,autour:1.05});M.fut([[-.215,.198],[-.285,.2],[-.31,.182]],8,acier,{pans:true,vif:true,orne:orne9.noir,tour:PI/8});M.fut([[-.31,.182],[-.322,.12],[-.326,0]],8,h.edge,{pans:true,vif:true,orne:orne9.plat,tour:PI/8})
  for(const [q,r,l] of [[-.108,.121,.034],[-.232,.2,.036]])M.fut([[q+l/2,r-.004,.7],[q+l/2,r+.014],[q-l/2,r+.016],[q-l/2,r-.004,.7]],8,bague,{pans:true,vif:true,orne:orne9.laiton,tour:PI/8})
 })
 M.bras(u=>[-F*(.085+.265*u),Z+.12*u*u,mix(.115,.006,u**.85),mix(.1,.008,u**.9)],9,6,acier,{pans:true,orne:orne9.noir});M.at(-F*.1,0,Z,F*PI/2,()=>M.fut([[.018,.112],[.018,.126],[-.018,.122],[-.018,.105]],8,bague,{pans:true,vif:true,orne:orne9.laiton,tour:PI/8}))
 },{s:K})
 M.fut([[-1.035,.084],[-1.045,.078],[-1.07,.07],[-1.1,.04],[-allonge9.hammer,0]],10,bague,{orne:orne9.laiton})
}
const lobes9=(n,R0,r,z,ouvre=PI*.92,q=5)=>{const P=[];for(let k=0;k<n;k++){const a=mix(-ouvre/2,ouvre/2,k/(n-1));for(let i=0;i<q;i++){const b=a+(i/(q-1)-.5)*(k===0||k===n-1?2.7:2.2);P.push([R0*sin(a)+r*sin(b),z+R0*cos(a)*.62+r*cos(b)])}}return P}
forges9['viking-sword']=(M,h)=>{
 M.lame(-.185,-allonge9.sword,u=>u<.82?mix(.112,.096,u/.82):.096*sqrt(max(0,1-((u-.82)/.18)**2)),u=>.036*mix(1,.74,u)*(u>.84?mix(1,.4,(u-.84)/.16):1),{gorge:[0,.74,.46,.5],arete:.7,creux:orne9.runes+.032})
 M.bras(u=>[mix(-.185,.185,u),-.15-.02*(2*u-1)**2,.037-.006*(2*u-1)**2,.056-.012*(2*u-1)**2],10,12,h.trim,{orne:orne9.argent+.034,e:.72});for(const f of [-1,1])M.at(f*.184,0,-.17,0,()=>M.ball(0,0,0,.014,.04,.032,h.edge,0,M.pan(8)))
 fusee9(M,-.11,.16,.042,{tours:0,viroles:h.edge});for(const q of [-.03,.07])M.virole(q,.044,.016,h.edge,{h:.005,sy:.9})
 M.bras(u=>[mix(-.115,.115,u),.19+.012*(2*u-1)**2,.026,.05-.01*(2*u-1)**2],8,12,h.trim,{orne:orne9.argent+.024,e:.72})
 M.plaque(lobes9(5,.062,.032,.225),.046,.016,h.edge,{orne:orne9.plat,centre:[0,.245]});for(const s of [-1,1])for(let k=1;k<4;k++){const a=mix(-PI*.46,PI*.46,k/4);M.clou(.055*sin(a),s*.043,.228+.034*cos(a),.012,h.gold,s,.5)}
}
forges9['viking-axe']=(M,h)=>forges9.axe(M,h,{bois:orne9.frene,bague:h.edge,or:h.edge,email:0,dos:talon9,fer:M=>{
 taillant9(M,-1,[[.06,-1.1],[.24,-1.06],[.43,-1.26]],[[.06,-.9],[.26,-.96],[.4,-.55]],.085,{bande:orne9.runes+.052,joue:h.trim,ame:h.trim,v0:.34,v1:.7,epais:.046})
 for(const s of [-1,1])M.at(0,s*.066,-1,0,()=>M.fut([[-.008,.05],[.006,.05],[.013,.04],[.006,.024],[.017,.0]],14,h.edge,{vif:true,orne:orne9.plat}),{rx:-s*PI/2})}})
forges9['tonnelier-axe']=(M,h)=>{forges9.axe(M,h,{bois:orne9.frene,bague:h.trim,or:h.edge,email:0,coiffe:0,dos:talon9,fer:M=>{
 taillant9(M,-1,[[.06,-1.10],[.22,-1.13],[.42,-1.26]],[[.06,-.90],[.17,-.84],[.40,-.36]],.045,{bande:orne9.noir,joue:h.trim,ame:h.trim,v0:.30,v1:.68,epais:.046})
 for(const s of [-1,1])for(const [x,z] of [[-.17,-1.02],[-.22,-.93],[-.27,-.83]])M.clou(x,s*.027,z,.012,h.edge,s)}})
 for(const q of [-.33,-.60])M.virole(q,.049,.036,h.trim,{x:manche9(q,-1),sy:.86,h:.010})}
forges9['viking-hammer']=(M,h)=>{
 M.bras(u=>[0,mix(.36,-.86,u),.052,.047],10,10,h.ivory,{orne:orne9.frene});M.bras(u=>[0,mix(.27,-.24,u),.06,.055],6,11,h.leather,{orne:orne9.cuir});for(const [q,r] of [[.27,.057],[-.24,.057],[-.5,.05],[-.74,.056]])M.virole(q,r,.032,h.edge,{sy:.92,h:.01})
 M.fut([[.34,.056],[.35,.07],[.38,.07],[.395,.045],[.4,0]],10,h.edge,{vif:true,sy:.94,orne:orne9.plat});M.at(0,0,.42,0,()=>M.hoop(.034,0,.011,h.edge,{n:12}),{rz:PI/2})
 const T9=(k,b=0)=>[[-.32,-.79],[-.32,-.985],[-.17,-1.045],[-.1,-allonge9.hammer],[.1,-allonge9.hammer],[.17,-1.045],[.32,-.985],[.32,-.79]].map(([x,z])=>[x*k,-.9+(z+.9)*k-b]);M.plaque(T9(1),.155,.04,h.trim,{orne:orne9.noir,centre:[0,-.9]})
 for(const s of [-1,1])M.nappe((u,v)=>[mix(-.235,.235,u),s*.158,mix(-.99,-.825,v),1,0,mix(-.235,.235,u),mix(-.0825,.0825,v)],1,1,h.metal,{dehors:[0,0,-.9],orne:orne9.argent+.082})
 for(const f of [-1,1]){M.pave(f*.315,0,-.888,.05,.27,.175,.022,h.metal,{orne:orne9.noir});for(const s of [-1,1])for(const q of [-.985,-.79])M.clou(f*.262,s*.15,q,.014,h.edge,s)}
}
forges9['gladiateur-sword']=(M,h)=>{
 M.lame(-.175,-allonge9.sword,u=>u<.36?mix(.112,.094,ease(u/.36)):u<.68?mix(.094,.118,ease((u-.36)/.32)):.118*max(0,1-((u-.68)/.32)**1.5)**.85,u=>.04*mix(1,.68,u),{gorge:[0,1,.12,.35],arete:.56,crans:[0,.08,.18,.28,.36,.44,.52,.6,.68,.75,.81,.87,.92,.96,.985,1],creux:orne9.plat})
 M.fut([[-.095,.03],[-.105,.062],[-.15,.07],[-.17,.058],[-.176,.03]],16,h.brass,{sx:2.05,sy:1.02,vif:false,orne:orne9.laiton});M.fut([[-.172,.071],[-.19,.073],[-.2,.05]],16,h.gold,{sx:1.95,sy:.98,vif:true,orne:orne9.laiton})
 const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([mix(-.095,.165,u),.037+.0085*abs(sin(u*PI*4)),.78+.3*abs(sin(u*PI*4))])}M.fut(P,12,h.ivory,{sy:.92})
 M.virole(.17,.04,.02,h.brass);M.ball(0,0,.24,.078,.07,.07,h.brass,0,M.pan(16));M.medaillon(0,.063,.24,.04,{n:14,h:.008});M.fut([[.3,.03],[.318,.026],[.33,0]],8,h.gold,{orne:orne9.laiton})
}
forges9['gladiateur-spear']=(M,h)=>forges9.spear(M,h,{fanion:null,tete:(M,h,c,or)=>{
 const L=allonge9.spear;M.fut([[-1.62,.044],[-1.63,.058],[-1.7,.056],[-1.86,.042]],8,c,{pans:true,orne:orne9.laiton});for(const q of [-1.62,-1.75,-1.86])M.virole(q,.052,.03,or,{h:.009});M.pave(0,0,-1.9,.13,.075,.09,.018,c,{orne:orne9.laiton});M.medaillon(0,.038,-1.9,.026,{n:12,h:.008})
 M.bras(u=>[0,mix(-1.9,-L+.15,u),mix(.034,.022,u),mix(.034,.022,u)],3,4,h.edge,{pans:true,orne:orne9.plat});for(const f of [-1,1])M.bras(u=>[f*(.03+.15*sin(min(1,u*1.7)*PI/2)),-1.9-.02*u-.33*max(0,u-.12)**1.15,mix(.036,.021,u),mix(.034,.022,u)],10,4,h.edge,{pans:true,orne:orne9.plat})
 for(const [x,z,k] of [[0,-L,1],[-.18,-2.235,.86],[.18,-2.235,.86]])M.plaque([[x,z],[x+.052*k,z+.13*k],[x+.02*k,z+.115*k],[x+.016*k,z+.19*k],[x-.016*k,z+.19*k],[x-.02*k,z+.115*k],[x-.052*k,z+.13*k]],.02,.018,h.edge,{orne:orne9.plat,centre:[x,z+.09*k]})
}})
forges9['gladiateur-axe']=(M,h)=>forges9.axe(M,h,{dos:null,oeil:h.brass,bague:h.gold,fer:M=>{for(const F of [-1,1])taillant9(M,F,[[.06,-1.09],[.17,-1.07],[.31,-1.26]],[[.06,-.91],[.17,-.93],[.31,-.74]],.085,{bande:orne9.tresse+.05,joue:h.brass,ame:h.brass,v0:.34,v1:.66,nu:16})}})
forges9['gladiateur-hammer']=(M,h)=>forges9.hammer(M,h,{acier:h.brass,bague:h.gold})
forges9['croise-sword']=(M,h)=>{
 M.lame(-.18,-allonge9.sword,u=>u<.7?mix(.09,.07,u/.7):.07*max(0,1-((u-.7)/.3)**1.6)**.8,u=>.039*mix(1,.66,u)*(u>.86?mix(1,.4,(u-.86)/.14):1),{gorge:[0,.76,.3,.6],arete:.62,crans:[0,.1,.2,.3,.4,.5,.6,.7,.76,.82,.87,.915,.95,.98,1]})
 M.plaque([[-.05,-.17],[-.05,-.25],[0,-.3],[.05,-.25],[.05,-.17]],.05,.01,h.metal,{orne:orne9.plat,centre:[0,-.23]});M.medaillon(0,.051,-.232,.022,{n:10,orne:orne9.croix,h:.005})
 M.pave(0,0,-.148,.13,.115,.075,.02,h.metal,{orne:orne9.noir});for(const f of [-1,1]){M.bras(u=>[f*(.05+.25*u),-.148,.026-.007*sin(PI*u)+.02*ease((u-.72)/.28),.032-.009*sin(PI*u)+.004*ease((u-.72)/.28)],9,8,h.metal,{pans:true,orne:orne9.plat,tour:PI/8});M.bras(u=>[f*(.296+.02*u),-.148,.05,.039],1,8,h.gold,{pans:true,orne:orne9.laiton,tour:PI/8});M.bras(u=>[f*(.085+.018*u),-.148,.034,.039],1,8,h.gold,{pans:true,orne:orne9.laiton,tour:PI/8})}
 fusee9(M,-.108,.17,.041,{cuir:h.lin,tours:5});roue9(M,.262,.1,.05,{cercle:h.gold,fond:h.camp,orne:orne9.croix,n:22});M.fut([[.35,.024],[.364,.02],[.372,0]],8,h.gold,{orne:orne9.laiton})
}
forges9['croise-spear']=(M,h)=>forges9.spear(M,h,{cuir:h.lin,fanion:h.lin,frange:h.camp,dessin:orne9.etendard+.1,tete:(M,h,c,or)=>feuille9(M,h,c,or,{ailes:[[.03,-1.63],[.145,-1.645],[.155,-1.615],[.21,-1.615],[.21,-1.745],[.155,-1.745],[.145,-1.715],[.03,-1.73]]})})
forges9['croise-axe']=(M,h)=>forges9.axe(M,h,{email:orne9.croix,cuir:h.lin})
forges9['croise-hammer']=(M,h)=>forges9.hammer(M,h,{email:orne9.croix,cuir:h.lin})
const dentelure9=(a,b,n)=>{const C=[];for(let i=0;i<n;i++){const u=mix(a,b,i/n),v=mix(a,b,(i+1)/n);C.push(u,v-(v-u)*.06)}C.push(b);return C},scie9=(a,b,n,h)=>u=>{const k=(u-a)/(b-a)*n;return u<=a||u>=b-1e-6?0:h*((k+1e-6)%1)}
forges9['noir-sword']=(M,h)=>{
 const a=.13,b=.76,n=8,W=u=>u<.76?mix(.098,.078,u/.76)*(u<.07?mix(.66,1,ease(u/.07)):1):.078*max(0,1-((u-.76)/.24)**1.5)**.85,E=u=>.04*mix(1,.7,u)*(u>.84?mix(1,.4,(u-.84)/.16):1),z=u=>mix(-.19,-allonge9.sword,u)
 M.lame(-.19,-allonge9.sword,W,E,{gorge:[.03,.7,.3,.6],arete:.66,crans:[0,.022,.046,.07,.18,.3,.42,.54,.65,.76,.8,.85,.9,.94,.975,1],ame:h.ink,plat:h.trim,creux:orne9.noir})
 for(const f of [-1,1])for(let i=0;i<n;i++){const u=mix(a,b,i/n),v=mix(a,b,(i+1)/n);M.griffe(f,z(u),z(v),W(u)*.985,W(v)*.985,mix(.036,.030,i/n),E((u+v)/2)*.50,h.edge)}
 M.plaque([[0,-.33],[.052,-.2],[.09,-.16],[.05,-.1],[-.05,-.1],[-.09,-.16],[-.052,-.2]],.066,.018,h.trim,{orne:orne9.noir,centre:[0,-.17]});for(const s of [-1,1])M.at(0,s*.066,-.168,0,()=>{M.fut([[0,.04],[-.012,.038],[-.016,.028]],8,h.edge,{pans:true,vif:true,orne:orne9.plat});M.ball(0,0,-.012,.027,.027,.017,h.plumeB,0,M.pan(9))},{rx:s*PI/2})
 for(const f of [-1,1])for(const [l,k,q] of [[.27,-.13,.034],[.2,-.03,.03],[.13,.055,.026]])M.bras(u=>[f*(.05+l*u),-.155+.055*sin(u*2.6)*(q/.034)+k*u**1.7,q*(1-u)**.8+.002,.036*(1-u*.75)],7,4,h.trim,{pans:true,orne:orne9.plat})
 fusee9(M,-.1,.165,.042,{cuir:h.ink,fil:h.metal,viroles:h.metal,tours:5});M.fut([[.17,.044],[.19,.052],[.2,.04]],8,h.trim,{pans:true,vif:true,orne:orne9.noir});M.ball(0,0,.25,.044,.044,.05,h.plumeB,0,M.pan(11))
 for(let i=0;i<4;i++)M.at(0,0,0,0,()=>M.bras(u=>[.03+.034*sin(PI*min(1,u*1.05)),mix(.185,.325,u),mix(.017,.003,u),mix(.016,.004,u)],6,4,h.trim,{pans:true,orne:orne9.plat}),{rz:i*PI/2})
}
forges9['noir-axe']=(M,h)=>{const n=6,s9=scie9(.12,.9,n,.05),nu=26;forges9.axe(M,h,{cuir:h.ink,bague:h.metal,or:h.metal,email:0,coiffe:0,dos:(M,f,c)=>{M.bras(u=>[f*(.07+.27*u),-1.02+.15*u*u,mix(.075,.004,u**.8),mix(.05,.004,u)],8,6,h.trim,{pans:true,orne:orne9.plat});M.bras(u=>[f*(.07+.12*u),-.93+.05*u,mix(.03,.003,u),mix(.03,.003,u)],4,4,h.trim,{pans:true,orne:orne9.plat})},fer:M=>{
 taillant9(M,-1,[[.06,-1.11],[.17,-1.12],[.36,-1.26]],[[.06,-.88],[.3,-.9],[.3,-.56]],.12,{bande:orne9.noir,joue:h.trim,ame:h.ink,rive:h.trim,denture:s9,v0:.3,v1:.68,pas:[0,.06,...dentelure9(.12,.9,n),.95,1]})
 for(const s of [-1,1])M.at(0,s*.068,-1,0,()=>{M.fut([[0,.046],[-.012,.044],[-.016,.032]],8,h.edge,{pans:true,vif:true,orne:orne9.plat});M.ball(0,0,-.012,.031,.031,.018,h.plumeB,0,M.pan(9))},{rx:s*PI/2});M.bras(u=>[0,mix(-1.12,-1.245,u),mix(.05,.003,u),mix(.05,.003,u)],3,4,h.metal,{pans:true,orne:orne9.plat})}})}
forges9['noir-hammer']=(M,h)=>{
 M.fut([[.33,.04],[-.74,.034]],8,h.trim,{pans:true,orne:orne9.noir});M.bras(u=>[0,mix(.25,-.2,u),.056,.052],6,11,h.ink,{orne:orne9.cuir});M.spire(-.24,-.68,()=>.036,.011,5,h.metal,{pas:9});for(const [q,r] of [[.25,.053],[-.2,.053],[-.7,.046]])M.virole(q,r,.034,h.metal,{h:.011})
 M.fut([[.31,.05],[.325,.07],[.36,.072],[.385,.045],[.41,0]],8,h.trim,{pans:true,vif:true,orne:orne9.noir});M.fut([[-.7,.05],[-.74,.075],[-.82,.09],[-.96,.09],[-1.02,.06],[-1.04,.045]],10,h.trim,{orne:orne9.noir})
 for(let i=0;i<7;i++)M.at(0,0,0,0,()=>{M.plaque([[.05,-.735],[.135,-.77],[.2,-.845],[.232,-.9],[.178,-.94],[.15,-.985],[.05,-1.035]],.02,.016,h.metal,{orne:orne9.plat,centre:[.12,-.88]});M.clou(.115,.0185,-.875,.014,h.plumeB,1);M.clou(.115,-.0185,-.875,.014,h.plumeB,-1)},{rz:i*tau/7+PI/2})
 M.virole(-1.035,.05,.03,h.metal,{h:.012});M.bras(u=>[0,mix(-1.04,-allonge9.hammer,u),mix(.045,.003,u),mix(.045,.003,u)],2,4,h.metal,{pans:true,orne:orne9.plat})
}
forges9['noir-spear']=(M,h)=>{const s9=scie9(.3,.66,4,.04);forges9.spear(M,h,{cuir:h.ink,bague:h.metal,or:h.metal,bois:orne9.noyer,tete:(M,h,c,or)=>feuille9(M,h,c,or,{plat:h.trim,ailes:[[.03,-1.6],[.13,-1.615],[.225,-1.55],[.18,-1.665],[.23,-1.78],[.135,-1.735],[.03,-1.72]],denture:(u,w)=>w+(u>.3&&u<.66?.034*(((u-.26)/.1)%1):0)})})}
function forgeWeapon(type,facon=''){const M=new Enclume();(forges9[facon+'-'+type]||forges9[type])(M,hue);return M}
const pouls9={value:0},trempes={claire:0,braise:1,mer:2,obsidienne:3,rosee:4}
const tremper=(p,lame)=>{const u=p?.cloak?.userData.trempe;if(u)u.value.x=trempes[lame]||0}
const graver=(p,art)=>{const u=p?.cloak?.userData.embleme;if(u)for(let y=0;y<10;y++)u.value[y]=[...(art?.[y]||'')].reduce((n,q,x)=>n+(q==='#'?2**x:0),0)}
const croixDor=['....##....','....##....','.########.','.########.','....##....','....##....','....##....','....##....','...####...','..........']
const armeGLSL=`uniform vec4 trempe;uniform float pouls,embleme[10];varying vec3 vOrne;float burin9=0.;vec3 lueur9=vec3(0.);
   float brin9(vec2 p,vec2 a,vec2 b){vec2 d=b-a,q=p-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
   // Tresse à trois brins. x : couvert, y : bombé.
   vec2 tresse9(vec2 q,float L,float A,float b,float px){float haut=-9.;vec2 o=vec2(0.);for(int i=0;i<3;i++){float a=q.x*6.2832/L+2.0944*float(i),e=A*6.2832/L*cos(a),d=abs(q.y-A*sin(a))/sqrt(1.+e*e),z=sin(2.*a+.5);if(d<b*1.5&&z>haut){haut=z;o=vec2(1.-smoothstep(b-px*.6,b+px*.6,d),max(0.,1.-d*d/(b*b)));}}return o;}
   float rune9(vec2 p,float n){float r=fract(sin(n*12.99)*437.5),s=fract(sin(n*39.35)*437.5),d=brin9(p,vec2(-.2,-.82),vec2(-.2,.82));d=min(d,brin9(p,vec2(-.2,.82-r*.5),vec2(.3,.3-r*.6)));if(s>.35)d=min(d,brin9(p,vec2(-.2,.1-r*.4),vec2(.3,-.4-r*.3)));if(s>.7)d=min(d,brin9(p,vec2(.3,.3-r*.6),vec2(-.2,-.05)));return d;}
   float brode9(vec2 c){vec2 i=floor(c);if(i.x<0.||i.x>9.||i.y<0.||i.y>9.)return 0.;float v=0.;for(int k=0;k<10;k++)if(abs(float(k)-i.y)<.5)v=embleme[k];return mod(floor(v/exp2(i.x)+.0004),2.);}
   float figure9(vec2 p){vec2 c=p-.5,f=fract(c);return mix(mix(brode9(c),brode9(c+vec2(1.,0.)),f.x),mix(brode9(c+vec2(0.,1.)),brode9(c+1.),f.x),f.y);}
   float entre9(vec2 q,float W,float px){vec2 o=tresse9(q,W*3.6,W*.5,W*.17,px);return .0032*sqrt(o.y)*o.x+.0016*smoothstep(W*.13,0.,abs(abs(q.y)-W*.86));}
   float vu9(float taille,float px){return smoothstep(taille*1.1,taille*.4,px);}
`,armeCouleur=`float carved=0.;
   if(abs(vScar.x-22.)<.5&&vOrne.z>.5){
    float k9=floor(vOrne.z+.25),W=max(vOrne.z-k9,.004),px=length(fwidth(vRest))*.7;vec2 q=vOrne.xy,qX9=dFdx(q),qY9=dFdy(q);vec3 c9=vDye.rgb;float bosse=smoothstep(.0042,.0011,px);
    if(k9<2.5){ // acier poli : meulé dans la longueur ; le biseau, en travers, plus clair vers le fil
     float b=grit(vec3(vRest.x*230.,vRest.y*230.,vRest.z*7.))*vu9(.004,px)+(1.-vu9(.004,px))*.5,g=grit(vec3(vRest.x*46.+3.,vRest.y*46.,vRest.z*2.6));
     if(k9<1.5){c9*=.56+.07*b+.06*g;gloss=.82+.3*b;
      if(trempe.x>.5&&trempe.x<1.5){c9=mix(c9*.8,vec3(.62,.13,.02),.5*q.y*q.y);gloss*=.85;}
      else if(trempe.x>1.5&&trempe.x<2.5){float w=sin(vRest.z*58.+5.*sin(vRest.x*30.)+6.*g);c9*=1.+.22*w*vu9(.03,px);}
      else if(trempe.x>2.5&&trempe.x<3.5){float w=abs(sin(vRest.z*19.+2.*sin(vRest.x*22.)+3.*g));w*=w;c9=mix(c9*.75,vec3(.20,.085,.46),.55*w*w);gloss=.75+.25*w;}
      else if(trempe.x>3.5){float w=sin(34.*grit(vec3(vRest.x*16.,vRest.y*16.,vRest.z*9.)));c9*=1.+.16*w*vu9(.02,px);}}
     else{float v=clamp(q.y,0.,1.),t=grit(vec3(vRest.z*260.,q.y*1.5,2.));gloss=1.;c9=mix(c9*(.63+.035*mix(.5,t,vu9(.004,px))+.03*g),min(c9*1.12+.1,vec3(1.1)),smoothstep(.72,.98,v)*.85);if(trempe.x>.5&&trempe.x<1.5)lueur9+=vec3(.62,.13,.012)*(.25+.75*v)*(.86+.14*sin(pouls*2.1-vRest.z*7.));
      if(trempe.y>.01){float n=grit(vRest*26.)*.6+grit(vRest*61.)*.4,k=smoothstep(.98-trempe.y*.75,1.06-trempe.y*.6,v*.62+n*.5);c9=mix(c9,vec3(.27,.004,.012),k*.94);gloss*=1.-.55*k;}}
    }else if(k9<3.5){ // gouttière : l'ombre au fond, deux lèvres claires
     float b=grit(vec3(vRest.x*180.,3.,vRest.z*6.));gloss=.95;c9*=(.44+.12*b)*mix(.62,1.05,q.y*q.y)+.45*smoothstep(.84,1.,abs(q.y));
     if(trempe.x>.5&&trempe.x<1.5){float n=grit(vec3(q.x*15.,q.y*2.2,1.))*.65+grit(vec3(q.x*37.,q.y*4.,5.))*.35,v=smoothstep(.16,.02,abs(n-.5))*(1.-.5*q.y*q.y);c9*=.5;lueur9+=vec3(1.25,.3,.03)*(v*v*1.15+.07)*(.78+.22*sin(pouls*2.1-q.x*7.));}
    }else if(k9<4.5||k9>12.5&&k9<13.5){ // entrelacs incrusté sur fond noirci, filet au bord
     bool or9=k9<4.5;float L=W*3.6,y=q.y;vec2 o=tresse9(vec2(q.x,y),L,W*.5,W*.17,px);float l=1.-smoothstep(W*.055,W*.055+px*.7,abs(abs(y)-W*.86)),f=vu9(W*.5,px);
     vec3 metal9=or9?vec3(1.,.66,.22):vec3(.82,.88,.95);float m=max(o.x,l);if(f*bosse>.01){float h9=entre9(q,W,px);trait9=vec2(entre9(q+qX9,W,px)-h9,entre9(q+qY9,W,px)-h9)*f*bosse;}c9=mix(c9*mix(.42,.16,f),metal9*(.5+.42*o.y*o.x+.3*l),m*mix(.55,1.,f));gloss=mix(.45,1.,m);
    }else if(k9<5.5){ // veines de lumière : elles battent doucement, de la garde vers la pointe
     float a=q.x*17.,d=min(abs(q.y-.5*sin(a)),abs(q.y+.42*sin(a*.73+1.3))),bat=.62+.38*sin(pouls*1.7-q.x*6.5),v=smoothstep(.34,.0,d);c9=mix(c9*.75,vec3(1.,.8,.4),v);lueur9+=vec3(1.25,.72,.2)*(v*v*bat*1.05+.16*bat);
    }else if(k9<6.5){ // émail translucide, emblème d'or en réserve
     float r=length(q),f=figure9(vec2(q.x*6.4+5.,5.-q.y*6.4)),e9=clamp(px*70.,.04,.5),m=smoothstep(.5-e9,.5+e9,f);c9*=mix(1.25,.62,r*r);c9=mix(c9,vec3(1.,.7,.26)*1.05,m);burin9=.0022*m*bosse;gloss=mix(.5,1.,m);
    }else if(k9<7.5){ // lanière de cuir en spirale
     float s=fract(q.x/.027+q.y),e=min(s,1.-s),z9=2.*s-1.;vec4 g9=pentu(vRest*150.);float g=g9.w;vec2 s9=vec2(qX9.x/.027+qX9.y,qY9.x/.027+qY9.y);trait9=((abs(s9.x)+abs(s9.y)<.6?s9*(-.0072*z9/sqrt(max(.06,1.-z9*z9))):vec2(0.))+.09*vec2(dot(g9.xyz,dX9),dot(g9.xyz,dY9)))*bosse;c9*=mix(.34,1.22,smoothstep(.0,.2,e))*(.78+.44*g);gloss=.2*smoothstep(.1,.4,e);
    }else if(k9<8.5||k9>13.5&&k9<14.5){ // bois : fil long, veines et pores
     vec3 clair=k9<8.5?vec3(.60,.335,.125):vec3(.225,.095,.04);float a=q.y*6.2832,n=grit(vec3(cos(a)*3.2,sin(a)*3.2,q.x*2.2)),v=fract(n*5.+.6*sin(a+q.x*1.7)),g=smoothstep(.0,.45,v)*smoothstep(1.,.7,v),pores=smoothstep(.58,.86,grit(vec3(cos(a)*30.,sin(a)*30.,q.x*5.)))*vu9(.0024,px);
     c9=clair*mix(.52,1.14,g)*(1.-.30*pores)*min(1.1,vTon*1.05+.05);burin9=(.0004*g-.00010*pores)*bosse;gloss=k9<8.5?.10:.12;
    }else if(k9<9.5){ // laiton : poli sur les arêtes, bruni dans les creux
     float g=grit(vRest*60.)*.5+grit(vRest*17.)*.5;c9=mix(c9*vec3(.94,.95,1.),vec3(1.22,.9,.36)*dot(c9,vec3(.3,.6,.1)),.14)*(.8+.24*g);c9=mix(c9,vec3(.17,.085,.028),smoothstep(.85,.4,vTon)*.75);gloss=.74+.3*g;
    }else if(k9<10.5){ // toile : trame et plis
     float w=sin(vRest.x*620.)*sin(vRest.z*620.);c9*=.93+.09*w*vu9(.008,px);if(W>.02){float f=figure9(vec2(5.+(q.y-.5)*.3/W*4.4,5.+(q.x-.2)/W*4.4)),e9=clamp(px*30.,.04,.5);c9=mix(c9,vec3(1.,.66,.2),smoothstep(.5-e9,.5+e9,f));}
    }else if(k9>15.5){ // émail rouge à croix blanche, ou toile blanche à croix rouge
     bool toile=k9>16.5;vec2 p=toile?vec2((q.x-.2)/W,(q.y-.5)*.3/W):q;float r=length(p),l=min(abs(p.x)-.13-.2*abs(p.y),abs(p.y)-.13-.2*abs(p.x)),e9=clamp(px*(toile?9.:22.),.01,.2),m=(1.-smoothstep(-e9,e9,l))*(1.-smoothstep(.8-e9,.8+e9,max(abs(p.x),abs(p.y))));
     if(toile){float w=sin(vRest.x*620.)*sin(vRest.z*620.);c9=mix(c9*(.93+.09*w*vu9(.008,px)),vec3(.46,.012,.016),m);}else{c9=mix(vec3(.52,.012,.014)*mix(1.25,.6,r*r),vec3(.92,.9,.84),m);burin9=.0018*m*bosse;gloss=mix(.5,.35,m);}
    }else if(k9<11.5||k9>14.5&&k9<15.5){
     if(k9>14.5){float r=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);c9*=vec3(1.,.55,.2);lueur9+=mix(vec3(.75,.2,.015),vec3(1.25,.72,.16),r*r*r)*(.66+.16*sin(pouls*1.7));gloss=.35;} // ambre : la lumière est dedans
     else{ // fer noirci au marteau : cuvettes douces, arêtes polies
      vec3 u=vRest*31.,i=floor(u),v9=vec3(1.);float d=1.;for(int j=0;j<8;j++){vec3 o=vec3(mod(float(j),2.),mod(floor(float(j)/2.),2.),floor(float(j)/4.)),k=floor(u-.5+o)+.5,r=fract(sin(vec3(dot(k,vec3(12.9,78.2,37.7)),dot(k,vec3(39.3,11.1,83.1)),dot(k,vec3(73.1,52.2,9.7))))*4375.5)-.5;vec3 w=u-k-r*.7;float l=length(w);if(l<d){d=l;v9=w;}}
      float f=vu9(.02,px);trait9=vec2(dot(v9,dX9),dot(v9,dY9))*(.1426*f*bosse/max(d,.03));c9*=mix(.8,.6+.42*d,f)*(.86+.24*grit(vRest*75.));gloss=.72+.3*d;}
    }else{ // runes : gravées, dorées, elles s'éclairent quand le coup se charge
     float w=W*1.25,n=floor(q.x/w),r=rune9(vec2(fract(q.x/w)-.5,q.y/W),n),l=smoothstep(W*.07,W*.07+px*.7,abs(abs(q.y)-W*1.12)),m=max(1.-smoothstep(.095,.095+px/W*1.1,r),1.-l);c9=mix(c9*.42,vec3(1.,.66,.22)*.85,m);gloss=.6+.4*m;burin9=-.0016*m*bosse;lueur9+=vec3(1.2,.5,.1)*m*trempe.z;
    }
    if(trempe.w>.01&&(k9<5.5||k9>8.5&&k9<9.5||k9>10.5&&k9<13.5)){ // la rouille (nippes.js) : des plaques piquées qui mangent le fer ; rien sur le bois ni sur l'étoffe
     float n=grit(vRest*9.+2.)*.46+grit(vRest*24.+7.)*.34+grit(vRest*70.)*.2,g=grit(vRest*150.),T9=mix(.70,.44,trempe.w),k=smoothstep(T9,T9+.11,n);
     c9=mix(c9*mix(1.,.66,trempe.w),mix(vec3(.40,.150,.040),vec3(.150,.052,.022),.35+.9*(g-.5)+1.3*(n-.55)),k*.96);gloss*=1.-(.90*k+.35*trempe.w*(1.-k));burin9+=.0024*(g-.4)*k*bosse;
    }
    diffuseColor.rgb=c9;
   }`
{const base=suitMaterial;suitMaterial=function(data){
 const m=base(data),u=m.userData;u.trempe=data?.trempe||{value:new T.Vector4(0,0,0,0)};u.embleme=data?.embleme||{value:new Float32Array(10)};u.fanion=data?.fanion||{value:new T.Vector4(1,-.1,0,.12)};if(!data?.embleme)graver({cloak:m},croixDor)
 const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{
  avant(s);Object.assign(s.uniforms,{trempe:u.trempe,embleme:u.embleme,fanion:u.fanion,pouls:pouls9})
  s.vertexShader=s.vertexShader.replace('attribute vec3 dye;','attribute vec3 dye,orne;varying vec3 vOrne;uniform vec4 fanion;uniform float pouls;')
   .replace('if(dye.z>.5&&vScar.y>.02)','vOrne=orne;if(piece==22)vPlate=0.;if(dye.z>.5&&dye.z<1.5&&vScar.y>.02)')
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
   vec3 toile9=position;if(dye.z>1.5){float s=dye.z-2.,l=position.x-.04,f=pouls*7.-s*7.+position.z*5.,a=(.02+fanion.w*.075)*s,o=a*sin(f);vec3 d=normalize(fanion.xyz),n=normalize(cross(vec3(0.,0.,1.),d));toile9=vec3(0.,0.,position.z)+d*(.04+l*(1.-.12*s*fanion.w))+n*(o+sign(position.y)*.0022)-vec3(0.,0.,.03*s*s)*fanion.w;objectNormal=normalize(n+d*a*cos(f)*14.)*sign(position.y);}`)
   .replace('#include <begin_vertex>','#include <begin_vertex>\n   transformed=toile9;')
  s.fragmentShader=s.fragmentShader.replace('float relief(vec3 p)',armeGLSL+'   float relief(vec3 p)').replace('float carved=0.;',armeCouleur)
   .replace('#include <emissivemap_fragment>',`
    if(abs(vScar.x-22.)<.5&&vOrne.z>.5){vec2 dh=vec2(dFdx(burin9),dFdy(burin9))+trait9;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=lueur9;`)
 }
 return m
}}
function couchage9(g){
 const P=g.attributes.position,D=g.attributes.dye,bas=new Map();let z0=9,z1=-9
 for(let i=0;i<P.count;i++){if(D.getZ(i)>1.5)continue;const y=P.getY(i),z=P.getZ(i),k=Math.round(z*100);z0=min(z0,z);z1=max(z1,z);const o=bas.get(k);if(!o||y<o[1])bas.set(k,[z,y])}
 const L=[...bas.values()].sort((a,b)=>a[0]-b[0]),H=[];for(const p of L){while(H.length>1){const a=H.at(-2),b=H.at(-1);if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)H.pop();else break}H.push(p)}
 const m=(z0+z1)/2;let i=1;while(i<H.length-1&&H[i][0]<m)i++;const a=H[i-1],b=H[i],k=(b[1]-a[1])/(b[0]-a[0]),t9=Math.atan(k);return [-(a[1]-k*a[0])*cos(t9)+.004,t9,-(z0+z1)/2]
}
const facon9=(p,type)=>{if(p?.vieille&&forges9[p.vieille+'-'+type])return p.vieille;const c=p?.look&&typeof wares==='object'&&wares.armure.items[p.look.armure]?.coupe;return c&&forges9[c+'-'+type]?c:''}
const creuse9=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));g.boundingSphere=new T.Sphere(V(),.01);return g})()
function poignee9(facon){
 const f0=fineness;fineness*=.72;const M=forgeWeapon('sword',facon).ombrer(),S=new Enclume(),map=new Map(),k=.6;fineness=f0;S.ombrer=()=>S
 for(let i=0;i<M.idx.length;i+=3){const t=[M.idx[i],M.idx[i+1],M.idx[i+2]];if(t.some(j=>M.P[j*3+2]<-.215))continue
  for(const j of t){if(!map.has(j)){const q=j*3;map.set(j,S.n);S.color(M.K[q]);S.orne=M.O[q+2];S.vert(M.P[q]*k,.032+(M.P[q+2]+.15)*k,-M.P[q+1]*k,M.N[q],M.N[q+2],-M.N[q+1],M.O[q],M.O[q+1],0,0,0,M.K[q+1])}S.idx.push(map.get(j))}}
 return S
}
//@@ arena.js
'use strict'
const radius=19.25,plinths=[],walls=[],roar={value:0,at:-9,from:0,banner:0}
let layout='all',wanted='all',staging=null
const dressing={marche:{},pont:{}}
const chooseLayout=mode=>{wanted=mode;raiseLayout(mode)}
function raiseLayout(mode){
 if(layout===mode&&raiseLayout.done)return
 raiseLayout.done=true;layout=mode;dressing[mode]?.raise?.()
 for(const k in dressing)if(dressing[k].g)dressing[k].g.visible=k===mode
 for(const pad of platforms)if(pad.structure)pad.structure.visible=mode==='all'||mode===pad.axis
 for(const item of plinths){
  item.floor=level(item.x,item.z)
  item.root.position.y=item.floor
 }
 R.invalidate?.()
}
const platforms=[],annexes=[]
for(const side of [-1,1]){
 platforms.push({axis:'x',cross:'z',side,start:5,top:10,end:13.7,width:2.48,height:2})
 platforms.push({axis:'z',cross:'x',side,start:8.2,top:13.4,end:16, width:2.8,height:2.4})
}
for(const side of [1,-1])annexes.push({axis:'x',cross:'z',side,start:10.4,top:6,end:0,width:1.9,height:1.5,deck:true,on:['pont']})
annexes.push({axis:'x',cross:'z',side:1,start:6.4,top:10.2,end:13.7,width:2.9,height:1.9,on:['marche']})
const inPlace=pad=>pad.on?pad.on.includes(layout):layout==='all'||layout===pad.axis
const grounds=()=>(layout in dressing?annexes:platforms).filter(inPlace)
const climb=(pad,x,z)=>((pad.axis==='x'?x:z)*pad.side-pad.start)*(pad.deck?-1:1)
let pose14=null,poses14=[]
function platformAt(x,z,margin=0){
 if(pose14!==layout){pose14=layout;poses14=grounds()}
 for(let i=0;i<poses14.length;i++){
  const pad=poses14[i],u=(pad.axis==='x'?x:z)*pad.side,v=pad.axis==='x'?z:x
  if((pad.deck?u>=0&&u<=pad.start:u>pad.start&&u<=pad.end+margin)&&abs(v)<=pad.width+margin)return pad
 }
 return null
}
let relief=null
function level(x,z){
 if(relief){const r=relief(x,z);if(r!==undefined)return r}
 const pad=platformAt(x,z)
 if(!pad)return 0
 return pad.height*clamp(((pad.axis==='x'?x:z)*pad.side-pad.start)/(pad.top-pad.start))
}
function groundTilt(x,z){
 const pad=platformAt(x,z)
 if(!pad)return [0,0]
 const u=(pad.axis==='x'?x:z)*pad.side;if(pad.deck?u<=pad.top:u>=pad.top)return [0,0]
 const angle=pad.side*Math.atan(pad.height/(pad.top-pad.start))
 return pad.axis==='x'?[0,angle]:[-angle,0]
}
let seed=54236
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function skyAndGround(){
 ring(land,0,0,74,53,0x86ad4e,-.04)
 const skyGeo=new T.SphereGeometry(77,48,32),skyColor=[]
 for(let i=0;i<skyGeo.attributes.position.count;i++){
  const f=ease((skyGeo.attributes.position.getY(i)/66+.07)/.6)
  const c=new T.Color(0xdff4ff).lerp(new T.Color(0x3297ed),sqrt(f));skyColor.push(c.r,c.g,c.b)
 }
 skyGeo.setAttribute('color',new T.Float32BufferAttribute(skyColor,3))
 if(!R.software)backdrop.add(new T.Mesh(skyGeo,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false})))
 for(let i=0;i<21;i++){
  const h=(i+.45)*tau/21,p=group(backdrop,40*sin(h),11+(i%3)*2.87,40*cos(h));p.rotation.y=h
  for(let j=-3;j<=3;j++)egg(p,j*1.38,1.08*(rand()-.36)-.3*abs(j),0,1.7+rand(),1.42+rand()*1.5-.27*abs(j),1.7,0xfffcf5,10)
  batch(p);p.children[0].material.userData.sky=true
 }
 const sandGeom=new T.PlaneGeometry(44,44,88,88).rotateX(-PI/2),colors=[]
 const P=sandGeom.attributes.position
 for(let i=0;i<P.count;i++){
  let x=P.getX(i),z=P.getZ(i),r=hypot(x,z)
  let f=.95+.029*sin(x*2+z)*cos(z*2.7)+.049*sin(x*.93-z*1.41)+.041*(rand()-.5)
  f-=.37*ease((r-15.5)/4)+.11*Math.exp(-((r-5.8)**2)/.4)
  f-=.22*ease((abs(x)-5)/5)*ease((3.7-abs(z))/1.2)
  const c=new T.Color(0xe4a460).multiplyScalar(f)
  colors.push(c.r,c.g,c.b)
 }
 sandGeom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 let groundMat=new T.MeshLambertMaterial({vertexColors:true})
 if(typeof Image!=='undefined'){
  const grain=new T.TextureLoader().load('sable.webp',map=>{
   if(R.software)R.setSand(map.image)
  })
  grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping
  grain.repeat.set(7,7)
  if(!R.software){
   grain.colorSpace=T.SRGBColorSpace
   grain.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
   groundMat.map=grain
   groundMat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{uContact:airs.uContact,uPlan:airs.uPlan,uCadre:airs.uCadre});shader.vertexShader=assise.vertex(shader.vertexShader);shader.fragmentShader=assise.fragment(shader.fragmentShader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
       vec3 grain = texture2D(map,vMapUv).rgb;
       float variation = dot(grain,vec3(.32,.54,.14));
       diffuseColor.rgb *= clamp(.99+1.93*(variation-.452), .52, 1.41);
    `)
   }
  }
 }
 let sand=new T.Mesh(sandGeom,groundMat);sand.userData.sand=true;sand.receiveShadow=true;land.add(sand)
 let mosaic=group(land)
 const ochre=0xac552c,ivory=0xffdb94
 function band(a,b,n,col1,col2,space,y=.014){
  for(let i=0;i<n;i++){
   let h=i*tau/n+space/2
   let arc=mesh(mosaic,'seg'+[a,b,n,space],()=>new T.RingGeometry(a,b,Math.ceil(128/n),1,0,tau/n-space),i%2?col1:col2,0,y,0)
   arc.rotation.set(-PI/2,0,h)
  }
 }
 band(.03,1.1,24,0xc08648,0xca8342,.001)
 band(2.91,3.32,48,0xac532a,0xc3713b,.009)
 band(16.55,17.92,96,0x985434,0xb96a45,.005)
 for(let r of [1.1,2.77,3.43,5.98,16.52,17.96])ring(mosaic,0,0,r,.067,ochre)
 for(let r of [.88,1.2,2.87,3.51,7.89,18.16])ring(mosaic,0,0,r,.052,ivory,.019)
 for(let i=0;i<24;i++){
  const h=i*PI/12,r=i%2?2.16:2.66
  let ray=group(mosaic);ray.rotation.y=h
  panel(ray,[[-.153,.016,1.31],[0,.016,r],[0,.016,1.55]],0xffe6aa)
  panel(ray,[[0,.016,1.55],[0,.016,r],[.153,.016,1.31]],0xbe6538)
  let tip=group(mosaic);tip.rotation.y=h
  for(let f of [-1,1])box(tip,.122*f,.013,3.92,.066,.007,i%2?.54:1.04,i%2?ochre:ivory).rotation.y=-f*(i%2?.5:.23)
  box(tip,0,.021,3.11,.146,.007,.146,ivory).rotation.y=PI/4
  box(tip,0,.016,8.35,.39,.01,.39,ivory).rotation.y=PI/4
  box(tip,0,.016,8.35,.25,.016,.25,ochre).rotation.y=PI/4
 }
 for(let i=0;i<800;i++){
  let h=i*2.4,r=19.73*sqrt(rand()),x=r*sin(h),z=r*cos(h),len=.015+.104*rand()
  panel(mosaic,[[x,.009,z],[x+.013,.009,z+.034],[x+len,.009,z+.02]],i%4?0xcd8c4c:0xffd184)
  if(i<110&&r>4.5){
   let m=group(mosaic,x,.012,z);m.rotation.y=h+rand()
   for(let j=0;j<4;j++)box(m,.14*(j%2),0,j*.3,.097,.005,.14,0xcf9052).rotation.y=j%2?.17:-.17
  }
 }
 batch(mosaic)
}
function sunBadge(p,x,y,z,size,c){
 let badge=group(p,x,y,z);badge.scale.setScalar(size)
 let disk=mesh(badge,'half-sun',()=>new T.CircleGeometry(.425,18,0,PI),c,0,-.32,0);disk.rotation.y=PI
 for(let i=-2;i<=2;i++){
  let ray=group(badge,0,-.32,0);ray.rotation.z=i*.6
  panel(ray,[[-.066,.51,0],[-.144,.86,0],[.143,.86,0],[.066,.51,0]],c)
 }
 return badge
}
const supporters=[],gateLeaves=[],gateIndex=2
const backdrop=group(land)
function animateCrowd(){
 if(!R.software){if(typeof tribunes==='object')tribunes.effacer?.();return}
 for(const {wall,g,phase,flag} of supporters){
  g.visible=wall.visible
  if(!g.visible)continue
  const late=abs(angleDiff(wall.rotation.y,roar.from))/PI*.85,surge=roar.value*clamp((t-roar.at-late)*5),calm=.35+.65*abs(sin(phase*1.7))
  let jump=.028*calm*sin(t*3.3+phase)+(.043*calm+.25*surge)*max(0,sin(t*(5.6+phase%2)+phase))
  g.position.y=jump
  g.rotation.y=wall.rotation.y+.003*sin(t*3+phase)
  if(flag){flag.rotation.z=.27*sin(t*3.4+phase)*(.65+surge);flag.position.y=3.8+.62*ease(roar.banner)*clamp((t-roar.at-late)*4)}
 }
}
function stands(){
 for(let i=0;i<40;i++){
  const h=i*tau/40,p=group(land,21.04*sin(h),0,21.04*cos(h)),color=i%8<4?0x16458b:0xae1924,stone=0xffd69f
  p.rotation.y=h;walls.push(p)
  const passage=i===gateIndex
  if(passage){for(let f of [-1,1])box(p,1.53*f,2.1,0,.46,4.2,.64,0x93513b)}
  else box(p,0,1.3,0,3.54,2.6,.64,0x93513b)
  if(!passage)for(let j=0;j<5;j++)for(let f of [-1,1]){
   let w=1.69+.22*f*(j%2?1:-1)
   box(p,(1.72-w/2)*f,.36+j*.435,-.32,w,.411,.052,[0xd48c59,0xde985d,0xc78251][(j+i+f+6)%3])
  }
  if(!passage)for(let y of [.15,2.36,2.61])box(p,0,y,0,3.58,.18,.95,stone)
  const fans=group(world,p.position.x,0,p.position.z)
  fans.rotation.y=h
  for(let j=passage?2:0;j<3;j++){
   let y=2.8+j*.83,z=.69+j*1.02;box(p,0,y,z,4.2,.84,1.07,0x9d5038)
   for(let k=-2;k<=2;k++){
    let x=k*(.757+j*.035)+.15*(rand()-.5),dy=.24*(rand()-.5),a=Math.floor(rand()*7)
    const c=[0x2364bd,0x95222f,0xf1dfb8,0xeb993d,0x197671,0x9c4333,0x594497][a]
    const skin=[0xbb7049,0x84472e,0xf9be87,0xe9985d][Math.floor(rand()*4)]
    const fan=(j===0||!R.software&&k%2===0)?fans:p
    cyl(fan,x,y+.76+dy,z,.29,.82,c,6,.348)
    egg(fan,x,y+1.39+dy,z-.04,.292,.339,.285,skin,6)
    cyl(fan,x,y+1.61+dy,z-.01,.205,.228,a%2?ink:a===4?0xf9d995:0x64321f,7,.31)
    for(let f of [-1,1]){
     if(j===0||!R.software)box(fan,x+f*.102,y+1.4+dy,z-.305,.045,.061,.025,ink)
     let cheer=rand()<.22
     box(fan,x+.309*f,y+(cheer?1.19:.76)+dy,z-.123,.156,cheer?.74:.53,.164,c).rotation.z=f*(cheer?-.49:.46)
     if(cheer)box(fan,x+.48*f,y+1.54+dy,z-.12,.158,.18,.168,skin)
    }
   }
  }
  batch(fans)
  let flag=null
  if(i%3===1){
   flag=group(fans,-.85,3.8,.18)
   cyl(flag,0,.7,0,.028,1.56,0x542a22,6)
   box(flag,.38,1.24,0,.76,.407,.056,color)
   box(flag,.36,1.24,-.042,.174,.174,.032,gold).rotation.z=PI/4
  }
  supporters.push({wall:p,g:fans,phase:i*2.7,flag})
  box(p,0,5.36,3.86,4.39,2.65,.68,0xe7a065)
  box(p,0,6.7,3.86,4.47,.23,.99,stone)
  for(let k of [-1,0,1])box(p,1.48*k,7.04,3.86,.82,.65,.64,stone)
  box(p,-1.7,1.33,-.38,.35,2.79,.44,stone)
  if(i%10===2){
   if(passage){
    for(let f of [-1,1])box(p,1.52*f,1.94,-.55,.44,3.9,.45,0x8e5030)
    box(p,0,4.3,-.55,3.47,.5,.45,0x8e5030);box(p,0,4.14,1.6,3.4,.2,3.9,0x6d3a28)
   }else{
   box(p,0,1.94,-.55,3.47,3.9,.45,0x8e5030)
   box(p,0,1.39,-.815,2.49,2.81,.1,ink)
   cyl(p,0,2.76,-.81,1.25,.11,ink,18).rotation.x=PI/2
   }
   const hung=passage?group(land,p.position.x,0,p.position.z):null
   if(hung)hung.rotation.y=h
   const leaf=f=>{
    if(!passage)return p
    if(!gateLeaves.some(l=>l.f===f)){const pivot=group(hung,1.21*f,0,-.9);gateLeaves.push({f,pivot,skin:group(pivot,-1.21*f,0,.9)})}
    return gateLeaves.find(l=>l.f===f).skin
   }
   for(let k=-5;k<=5;k++){
    let top=2.75+sqrt(max(0,1.48-(k*.218)**2))
    box(leaf(k<0?-1:1),k*.218,top/2,-.91,.201,top,.09,k%2?0x70381d:0x864221)
   }
   for(let f of [-1,1]){
    const p=leaf(f)
    box(p,.062*f,1.91,-.988,.072,3.78,.086,ink)
    const knob=mesh(p,'knocker',()=>new T.TorusGeometry(.136,.028,6,16),brass,.273*f,1.54,-1.065)
    egg(p,.273*f,1.673,-1.061,.066,.079,.065,gold)
    for(let y of [.44,2.01,2.9])for(let x of [.22,.88,1.09])egg(p,x*f,y,-1.046,.044,.044,.026,brass,8)
   }
   for(let y of [.43,2.01,2.9])for(let f of [-1,1])box(leaf(f),.61*f,y,-.99,1.22,.14,.08,0x483337)
   for(const l of gateLeaves)if(passage)batch(l.skin)
   for(let f of [-1,1])box(p,1.44*f,1.42,-.8,.4,2.94,.76,stone)
   for(let j=-5;j<=5;j++){let v=j*PI/10;box(p,1.46*sin(v),2.75+1.46*cos(v),-.78,.42,.48,.7,stone).rotation.z=-v}
   box(p,0,4.16,-1.12,.79,.79,.119,brass).rotation.z=PI/4
   box(p,0,4.16,-1.19,.67,.67,.07,color).rotation.z=PI/4
   sunBadge(p,0,4.12,-1.234,.49,gold)
  }else if(i%2===0){
   box(p,0,1.83,-.42,1.22,1.53,.085,color);box(p,0,1.12,-.48,1.22,.082,.057,brass)
   panel(p,[[-.61,1.086,-.47],[.61,1.086,-.47],[0,.57,-.47]],color)
   sunBadge(p,0,1.77,-.49,.62,brass)
   for(let f of [-1,1])box(p,f*.54,1.84,-.476,.023,1.44,.05,brass)
  }
  if(passage){}else if(i%4!==0&&i%10!==2){
   for(let k=-2;k<=2;k++){
    let c=k%2?color:i%8<4?0x236bc3:0xdc3225
    box(p,k*.788,6.67,2.35,.802,.12,3.71,c).rotation.x=-.26
    box(p,k*.76,6.08,.56,.779,.28,.126,c)
    panel(p,[[k*.76-.39,5.96,.49],[k*.76+.39,5.96,.49],[k*.76,5.74,.49]],c)
   }
   box(p,0,6.24,.54,3.84,.086,.16,brass)
   for(let f of [-1,1])cyl(p,1.8*f,4.44,.61,.062,3.8,0x723a24,6)
  }else{
   let tall=i%8?10.3:8.1
   cyl(p,0,tall*.5,6,2.01,tall,stone,10)
   for(let y of [tall-2.33,tall-.14])cyl(p,0,y,6,2.24,.26,0xd28148,10)
   for(let j=-1;j<2;j++){
    let window=group(p,0,tall-1.23,6);window.rotation.y=j*.63
    box(window,0,0,-1.96,.44,1,.1,0x5a3750)
   }
   cyl(p,0,tall+1.61,6,.05,3.4,i%8?0xb13c2b:0x2d63a0,10,2.68)
   cyl(p,0,tall+3.89,6,.053,1.71,0x653924,6)
   panel(p,[[0,tall+4.68,6],[1.84,tall+4.33,6],[0,tall+3.84,6]],color)
  }
  if(i%4===2||i%4===1)for(let k=-1;k<=1;k++){
   let x=k*1.12,y=7.27+rand()*1.11
   egg(p,x,y,6.5,1.32,1.19,1.35,[0x81a046,0x668b43,0xe4a023][k+1],8);cyl(p,x,y/2,6.5,.17,y,0x6d4630,6,.3)
  }
  batch(p)
 }
}
function lookouts(){
 for(let pad of platforms.filter(p=>p.axis==='z')){
  const {start,top,end,width:w,height:h,side:s}=pad
  let g=group(land);pad.structure=g;g.rotation.y=s===1?0:PI
  let mid=(end+top)/2,len=end-top,run=top-start,angle=Math.atan(h/run)
  box(g,0,h*.5-.07,mid,2*w,h-.14,len,0x85482b)
  for(let f of [-1,1]){
   for(let z of [top+.09,mid,end-.09])box(g,(w-.015)*f,h/2,z,.135,h,.16,0x583346)
   box(g,0,h*.65,mid+f*(len/2+.011),w*2,.19,.075,0xd99050)
  }
  for(let j=0;j<10;j++)box(g,0,h-.065,top+len*(j+.5)/10,2*w,.13,len/10-.01,j%2?0xce935c:0xdb9d5a)
  for(let i=0;i<16;i++){
   let z=start+run*(i+.5)/16,y=h*(i+.5)/16
   box(g,0,y-.058,z,w*2,.123,hypot(run,h)/16-.011,i%2?0xc78643:0xd89351).rotation.x=-angle
   if(i>0)box(g,0,y/2-.078,z,w*2-.08,y-.09,run/16+.01,0x95512e)
  }
  for(let f of [-1,1]){
   box(g,(w-.102)*f,h/2+.022,(start+top)/2,.115,.076,hypot(run,h),brass).rotation.x=-angle
   box(g,(w-.102)*f,h,mid,.115,.061,len,brass)
  }
  const paint=s>0?0x305da4:0xad2924
  ring(g,0,mid,1.08,.14,paint,h+.012)
  ring(g,0,mid,.86,.036,gold,h+.013)
  for(let i=0;i<8;i++){
   let pt=group(g,0,h+.016,mid);pt.rotation.y=i*PI/4
   panel(pt,[[-.093,0,.37],[0,0,.763],[.093,0,.37]],0xffe6aa)
  }
  batch(g);g.children[0].castShadow=true
 }
}
function horizon(){
 let oldSeed=seed;seed=7841
 for(let sector=0;sector<12;sector++){
  const g=group(backdrop);g.rotation.y=sector*tau/12;g.userData.sector=sector
  for(let layer=0;layer<2;layer++){
   let z=layer?58:45,col=layer?0x889aca:0x91ab9f
   for(let i=-2;i<=2;i++){
    const x=i*z*.132,y=6.4+rand()*11+(layer?5:0),w=6+rand()*9
    let peak=cyl(g,x,y/2-1,z+rand()*4,.45+rand(),y+2,col,7,w);peak.rotation.y=rand()*2;peak.rotation.z=(rand()-.5)*.24
   }
  }
  for(let j=-4;j<=4;j++){
   let x=j*2.35,z=32+rand()*5,y=5+rand()*6.1
   const house=group(g,x,0,z);house.rotation.y=rand()*.45
   const stone=[0xd49b72,0xf5c684,0xe6b380,0xffd49a][j+4&3]
   box(house,0,y/2,0,2.4,y,2.8,stone)
   cyl(house,0,y+.8,0,.07,1.82,j%3?0xab4937:0x385373,4,2.12).rotation.y=PI/4
   for(let f of [-1,1])box(house,.58*f,y-.9,-1.42,.34,.85,.042,0x573349)
  }
  if(sector%3!==1){
   const keep=group(g,2,0,36.4),h=11+4.3*rand()
   cyl(keep,0,h/2,0,2.12,h,0xf1ba80,12,2.5)
   for(let y of [h-2.6,h-.25])cyl(keep,0,y,0,2.37,.39,0xc17a55,12)
   for(let i=-1;i<=1;i++)box(keep,i*1.25,h-1.42,i? -1.72:-2.14,.42,1.49,.18,0x543d56)
   cyl(keep,0,h+2.32,0,.075,4.7,sector%2?0x254678:0xa5392c,12,2.66)
   cyl(keep,0,h+5.25,0,.056,1.45,0x553229,6)
   panel(keep,[[0,h+5.96,0],[1.87,h+5.55,0],[0,h+5.11,0]],0xf8a429)
  }
  batch(g)
 }
 seed=oldSeed
}
function outline(){for(let i=0;i<40;i++){const h=i*tau/40,p=group(land,21.04*sin(h),0,21.04*cos(h));p.rotation.y=h;walls.push(p)}}
function buildArena(){
 if(R.software){skyAndGround();stands();horizon();lookouts()}else outline()
 for(let s of [-1,1]){
  if(R.software)scaffold(s)
  addRack(s*11.54,0,s===1?'sun':'hammer')
  addRack(-s*1.25,s*14.77,s===1?'axe':'spear')
  addRack(s*4.74,s*4.16,s===1?'hammer':'axe')
 }
}
function scaffold(s){
  const stage=group(land);stage.rotation.y=s===1?0:PI
  box(stage,11.85,.94,0,3.7,1.88,4.96,0x874125)
  for(let j=0;j<10;j++)box(stage,10.185+j*.37,1.94,0,.356,.12,4.96,j%2?0xc58546:0xd1904e)
  for(let f of [-1,1]){
  box(stage,11.85,1.81,f*2.445,3.7,.18,.18,brass)
  for(let j=0;j<4;j++)box(stage,10.12+j*1.14,.91,f*2.45,.16,1.86,.13,0x553427)
  }
  for(let j=0;j<14;j++){
  let x=5+5*(j+.5)/14,y=(x-5)*.4
  box(stage,x,y-.06,0,.382,.121,4.96,j%2?0xd89853:0xc27e45).rotation.z=Math.atan(.4)
  if(j>0)box(stage,x,y/2-.09,0,.36,y-.09,4.89,0x8b512e)
  }
  for(let f of [-1,1])box(stage,7.5,1.033,2.38*f,5.38,.092,.127,brass).rotation.z=Math.atan(.4)
  platforms.find(p=>p.axis==='x'&&p.side===s).structure=stage
  batch(stage);stage.children[0].castShadow=true
}
//@@ knight.js
'use strict'
const vif14={on:true}
const pas14={d:1/60},part14=(f,d=pas14.d)=>1-Math.pow(1-f,d*120)
const coupe14=()=>roam?.active||ended?1/45:1/90
const ecart14=()=>min(.08,.045*120*pas14.d)
const armoire13={L:new Map(),max:5,
 cle:(S,m)=>[S,m.main,m.second,m.hem,m.motif,JSON.stringify(m.bord??null),m.doublure??'',m.art?.clef||m.art?.join?.('')||'',m.or??''].join('|'),
 garder(S,m,data){if(S<512)return;const k=this.cle(S,m);this.L.delete(k);this.L.set(k,data);while(this.L.size>this.max)this.L.delete(this.L.keys().next().value)},
 metier(look,camp){const c=look?wares.cape.items[look.cape]||wares.cape.items[starter.cape]:null,B=look&&blasons[look.blason]||blasons.croix,id=look&&wares.cape.items[look.cape]?look.cape:starter.cape;return c?{main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif??'uni',bord:c.bord||(typeof bordures==='object'?bordures[id]:null)||null,doublure:c.doublure,art:B.art,or:B.color}:{main:camp,second:camp,hem:gold,motif:'uni',bord:null,doublure:undefined,art:B.art,or:B.color}},
 *tisser(look,camp){const S=512,m=this.metier(look,camp);if(this.L.has(this.cle(S,m)))return;const d=new Uint8Array(S*S*4);yield* tisser(S,m,d);this.garder(S,m,d)}}
function makeCape(parent,color,light=0){
 const riche=!R.software&&light!==2&&typeof tisser==='function',cloth=group(parent,0,.59,.305),nx=22,ny=22,idx=[],colors=[],nb=(nx+1)*(ny+1),cordon=riche?cordon9(nx,ny):null
 const geom=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(3*(nb+(cordon?cordon.n:0))),3)
 const logo=[],tri=[]
 function tile(x,y,w,h){
  for(let a=x;a<x+w;a++)for(let b=y;b<y+h;b++){
   let k=logo.length;logo.push([a,b],[a+1,b],[a,b+1],[a+1,b+1]);tri.push(k,k+2,k+1,k+1,k+2,k+3)
  }
 }
 tile(10,6,2,7);tile(7,8,3,2);tile(12,8,3,2);tile(9,12,1,1);tile(12,12,1,1)
 const badge=new T.BufferGeometry();let pts
 const stitch=()=>{pts=new T.BufferAttribute(new Float32Array(logo.length*3),3);badge.setAttribute('position',pts);badge.setIndex([...tri])}
 stitch()
 const patch=new T.Mesh(badge,new T.MeshBasicMaterial({side:T.DoubleSide,color:0xffcb53}))
 patch.frustumCulled=false;cloth.add(patch)
 cloth.emblem=(art,color)=>{
  if(riche){metierDe.art=art;metierDe.or=color;vouloir();return}
  logo.length=tri.length=0
  art.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='#')tile(6+x,5+y,1,1)}))
  badge.dispose();stitch();patch.material.color.setHex(color)
  logo.forEach(([i,j],k)=>{const n=j*(nx+1)+i;pts.setXYZ(k,positions.getX(n),positions.getY(n),positions.getZ(n)+.006)})
 }
 const strips=Array.from({length:ny+1},()=>({x:0,z:0,dx:0,dz:0}))
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const a=j*(nx+1)+i,b=a+nx+1
  if(j<ny&&i<nx)idx.push(a,b,a+1,a+1,b,b+1)
  let c=new T.Color(riche?0xffffff:(i===1||i===nx-1||j===ny-1)?gold:color)
  c.multiplyScalar(.78+.14*cos((i-11)*PI/3)+.2*j/ny);colors.push(c.r,c.g,c.b)
 }
 const pan=idx.length;if(cordon){idx.push(...cordon.idx);for(let i=0;i<cordon.n;i++)colors.push(1,1,1)}
 geom.setIndex(idx);geom.setAttribute('position',positions);geom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 let metierDe={main:color,second:color,hem:gold,motif:'uni',bord:null,doublure:undefined,art:null,or:null},tissu=null,sale=null,petite=null
 const meme=o=>!!o&&Object.keys(metierDe).every(k=>o[k]===metierDe[k]),vouloir=()=>{
  if(cloth.vif){cloth.aTisser=true;return}
  if(cloth.unie!==metierDe.main&&petite?.vue)cloth.unie=metierDe.main
  if(cloth.unie!==metierDe.main){const c=cloth.unie=metierDe.main;new Uint32Array(tissu.image.data.buffer).fill((70<<24|(c&255)<<16|c&65280|c>>16&255)>>>0);tissu.needsUpdate=true;cloth.tissee=cloth.ouvrage=null}
  if(!cloth.ouvrage&&meme(cloth.tissee)){cloth.aTisser=false;if(petite?.vue){cloth.toile.map=cloth.toile.bumpMap=tissu;petite.vue=false}return}
  if(!light&&metierDe.art){const d=armoire13.L.get(armoire13.cle(tissu.image.width,metierDe));if(d){tissu.image.data.set(d);tissu.needsUpdate=true;cloth.ouvrage=null;cloth.tissee={...metierDe};cloth.aTisser=false;lustrer();if(petite?.vue){cloth.toile.map=cloth.toile.bumpMap=tissu;petite.vue=false}return}}
  if(cloth.ouvrage&&!meme(cloth.enCours))cloth.ouvrage=null;cloth.aTisser=true
 }
 if(riche){
  const S=light?256:512,uv=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)uv.push(i/nx,j/ny*metier.haut);uv.push(...cordon.uv);geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setAttribute('sale',sale=new T.BufferAttribute(new Float32Array(2*(nb+cordon.n)),2));geom.setAttribute('normal',new T.BufferAttribute(new Float32Array(3*(nb+cordon.n)),3))
  tissu=new T.DataTexture(new Uint8Array(S*S*4),S,S,T.RGBAFormat);Object.assign(tissu,{colorSpace:T.SRGBColorSpace,magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:4});patch.visible=false
  cloth.toile=drap9(tissu);vouloir()
  cloth.salir=(sang,terre)=>{const A=sale.array,h=n=>{const x=sin(n*127.1+31)*43758.5;return x-Math.floor(x)},L=[];for(let k=0;k<7;k++)L.push([h(k)*.86+.07,h(k+20)*.86+.1,.1+.12*h(k+40)]);const n=sang*7
   for(let q=0;q<nb+cordon.n;q++){const g=q<nb?q:cordon.noeuds[(q-nb)/cordon.K|0][0],u=g%(nx+1)/nx,v=(g/(nx+1)|0)/ny;let s=0;for(let k=0;k<7;k++){const f=clamp(n-k);if(f)s=max(s,f*clamp(1.25-hypot(u-L[k][0],(v-L[k][1])*1.2)/L[k][2]))}A[q*2]=s;A[q*2+1]=clamp(terre*1.5*(v*1.3-.22))}
   sale.needsUpdate=true}
 }
 const lustrer=()=>{const u=cloth.toile.userData.u,m=metierDe;u.uFil.value.setHex(m.bord?.fil??m.hem);u.uDoublure.value.setHex(m.doublure??(m.second!==m.main?m.second:fondre(m.main,luisance9(m.main)>.6?0x8a6a4a:0xffffff,.22)))},poserToile=x=>{if(cloth.toile.map!==x)cloth.toile.map=cloth.toile.bumpMap=x}
 const essayer=()=>{
  if(!petite){const n=tissu.image.width/2,x=new T.DataTexture(new Uint8Array(n*n*4),n,n,T.RGBAFormat);Object.assign(x,{colorSpace:T.SRGBColorSpace,magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:4});petite={x,g:null,de:null,vue:false}}
  if(!petite.g){if(meme(petite.de)&&petite.vue)return;petite.de={...metierDe};petite.g=tisser(petite.x.image.width,petite.de,petite.x.image.data)}
  const de=performance.now();while(!petite.g.next().done)if(performance.now()-de>7)return
  petite.g=null;petite.vue=true;petite.x.needsUpdate=true;poserToile(petite.x);lustrer()}
 const tissage=tout=>{
  if(cloth.vif&&!tout){essayer();return}
  if(!cloth.ouvrage){cloth.tissee=null;cloth.ouvrage=tisser(tissu.image.width,cloth.enCours={...metierDe},tissu.image.data)}
  const de=performance.now();while(!cloth.ouvrage.next().done)if(!tout&&performance.now()-de>4)return
  cloth.ouvrage=null;cloth.aTisser=false;cloth.tissee=cloth.enCours;tissu.needsUpdate=true;lustrer();if(!light&&metierDe.art)armoire13.garder(tissu.image.width,cloth.tissee,tissu.image.data.slice())
  if(petite?.vue){poserToile(tissu);petite.vue=false;petite.g=null;petite.x.dispose()}
 }
 cloth.essai=oui=>{if(!riche||!!cloth.vif===!!oui)return;cloth.vif=!!oui;if(oui)cloth.aTisser=true;else{if(petite)petite.g=null;vouloir()}}
 cloth.dye=(main,second,hem,motif='uni',bord=null,doublure=undefined)=>{
  if(riche){Object.assign(metierDe,{main,second,hem,motif,bord,doublure});vouloir();return}
  const c=new T.Color(),K=geom.attributes.color
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const edge=i===1||i===nx-1||j===ny-1
   const other=motif==='parti'?i>nx/2:motif==='raies'?(i>>2)%2:motif==='damier'?((i/4.4|0)+(j/4.4|0))%2:motif==='pointe'?j>ny*.62-abs(i-nx/2)*.5:motif==='semis'?i%4===2&&j%4===2:motif==='rayons'?(floor((atan2(i-nx/2,ny+2-j)+PI)*7.4)&1):motif==='losange'?(floor((i+j)/3.7)+floor((i-j+40)/3.7))&1:false
   c.setHex(edge?hem:other?second:main).multiplyScalar(.78+.14*cos((i-11)*PI/3)+.2*j/ny)
   K.setXYZ(j*(nx+1)+i,c.r,c.g,c.b)
  }
  K.needsUpdate=true
 }
 let mat=riche?cloth.toile:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 let sheet=obj(cloth,new T.Mesh(geom,mat),0,0,0);sheet.frustumCulled=false
 const whole=geom.index.array.slice();cloth.torn=0
 cloth.tear=k=>{
  if(cloth.torn===k)return;cloth.torn=k;const I=geom.index.array,chance=n=>{const x=sin(n*78.233+11)*4375.5;return x-Math.floor(x)};I.set(whole)
  const bas=riche?cloth.toile.userData.u:null,mort=new Set();if(bas){bas.uLoque.value=k;bas.uBas.value.fill(0)}
  if(k>0)for(let i=0;i<nx;i++){
   const strip=chance((i/3|0)+3),own=chance(i+40),slit=i===4||i===18?16*k:0,parti=min(i>5&&i<16?ny-16:14,max(slit,k*(1.5+11*strip+4*own))),deep=Math.round(parti)
   for(let r=0;r<deep;r++)mort.add((ny-1-r)*nx+i)
   if(bas){bas.uBas.value[i]=parti;for(let r=0;r<floor(parti)-2;r++){const at=6*((ny-1-r)*nx+i);for(let c=0;c<6;c++)I[at+c]=0}}
   else for(let r=0;r<deep;r++){const at=6*((ny-1-r)*nx+i),edge=r===deep-1;for(let c=edge&&own>.5?3:0;c<(edge&&own<=.5?3:6);c++)I[at+c]=0}
  }
  if(cordon)for(let r=0;r<cordon.carreau.length;r++)if(mort.has(cordon.carreau[r]))I.fill(0,pan+r*(cordon.K-1)*6,pan+(r+1)*(cordon.K-1)*6)
  geom.index.needsUpdate=true
 }
 cloth.reset=()=>strips.forEach(s=>s.x=s.z=s.dx=s.dz=0)
 let last=false,clock=0,lean=0,fall=0
 cloth.pose=(d,speed,lateral,quand,penche,chute,turn)=>{
  last=true;clock=quand;lean=penche;fall=chute
  const targetX=clamp(-lateral*.3-turn*.035,-.44,.44),targetZ=clamp(speed+.45*lean,0,1.3),fin=coupe14()
  while(d>.00001){const h=min(fin,d),amorti=Math.exp(-h*19);d-=h
   for(let j=0;j<=ny;j++){
    const s=strips[j],k=strips[max(0,j-3)],spring=370-195*(j/ny)
    s.dx+=(mix(targetX,k.x,.43)-s.x)*h*spring;s.dx*=amorti;s.x+=s.dx*h
    s.dz+=(mix(targetZ,k.z,.41)-s.z)*h*spring;s.dz*=amorti;s.z+=s.dz*h
   }
  }
 }
 cloth.flush=tout=>{
  if(riche&&cloth.aTisser&&(tout||typeof aisance!=='object'||aisance.place?.(cloth)!==false))tissage(tout)
  if(!last)return
  const P=positions.array;last=false;let m9=null;if(fall>.02){cloth.updateWorldMatrix(true,false);m9=cloth.matrixWorld.elements;if(m9[9]>-.15)m9=null}
  const C14=trame14,sj=garde14
  for(let j=0,n=0;j<=ny;j++){
   const v=j/ny,s=strips[j],sz=s.z,large=.32+.168*v+.07*v*sz,cote=v*v*(s.x+.038*sin(3*clock-4*v)),fond=.044+v*(.174+.46*sz+.05*lean),pli=.032+v*.039,garde=sj[j],sol=.16+.15*v,sA=sin(clock*6-v*6),cA=cos(clock*6-v*6),haut=v*v*.233*sz,vague=v*v*.049*(.31+sz),houle=.066*v*(.23+sz)
   for(let i=0,k=0;i<=nx;i++,n+=3,k+=6){
    const u=C14[k],q=C14[k+5],wave=sA*C14[k+2]+cA*C14[k+1],y=.25*wave,y2=y*y,fold=C14[k+4]*(1-y2*(.5-y2*(1/24-y2/720)))-C14[k+3]*y*(1-y2*(1/6-y2*(1/120-y2/5040)))
    P[n]=u*large+cote
    P[n+1]=-v*(.972-q*(.114/.092)+.035*fold)+haut+vague*wave
    const z=fond+pli*fold+houle*wave-q+.063,z1=fall?mix(z,sol,fall):z,z0=garde-q;P[n+2]=z0>z1?z0:z1;if(m9)P[n+2]=min(P[n+2],((cloth.sol||0)+.03+.012*v-m9[13]-m9[1]*P[n]-m9[5]*P[n+1])/m9[9])
   }
  }
  cloth.coucher?.(P,nx,ny);positions.needsUpdate=true;if(vif14.on&&!cloth.torn&&geom.attributes.normal)lisserToile14(geom,nx,ny);else lisser(geom,pan,nb)
  if(cordon){
   const {K,noeuds,rayon}=cordon,N=geom.attributes.normal.array,F=noeuds.length,tour14=cordon.tour14??=Float64Array.from({length:K*2},(_,i)=>i%2?sin((i>>1)/(K-1)*tau):cos((i>>1)/(K-1)*tau))
   for(let r=0;r<F;r++){
    const c=noeuds[r][0]*3,e=noeuds[r][1]*3,g=noeuds[max(0,r-1)][0]*3,h=noeuds[min(F-1,r+1)][0]*3
    let tx=P[h]-P[g],ty=P[h+1]-P[g+1],tz=P[h+2]-P[g+2],bx=P[c]-P[e],by=P[c+1]-P[e+1],bz=P[c+2]-P[e+2],q=1/(sqrt(tx*tx+ty*ty+tz*tz)||1);tx*=q;ty*=q;tz*=q
    q=bx*tx+by*ty+bz*tz;bx-=q*tx;by-=q*ty;bz-=q*tz;q=1/(sqrt(bx*bx+by*by+bz*bz)||1);bx*=q;by*=q;bz*=q
    const nx9=ty*bz-tz*by,ny9=tz*bx-tx*bz,nz9=tx*by-ty*bx
    for(let k=0;k<K;k++){const co=tour14[k*2],si=tour14[k*2+1],o=(nb+r*K+k)*3,X=co*bx+si*nx9,Y=co*by+si*ny9,Z=co*bz+si*nz9;P[o]=P[c]+rayon*X;P[o+1]=P[c+1]+rayon*Y;P[o+2]=P[c+2]+rayon*Z;N[o]=X;N[o+1]=Y;N[o+2]=Z}
   }
  }
  if(riche)return
  const Q=pts.array;for(let k=0;k<logo.length;k++){const l=logo[k],n=(l[1]*(nx+1)+l[0])*3;Q[k*3]=P[n];Q[k*3+1]=P[n+1];Q[k*3+2]=P[n+2]+.006}
  pts.needsUpdate=true
 }
 return cloth
}
const trame14=new Float64Array(23*6),garde14=new Float64Array(23)
for(let i=0;i<23;i++){const u=i/22*2-1,k=i*6,v=i/22;trame14[k]=u;trame14[k+1]=sin(u*1.35);trame14[k+2]=cos(u*1.35);trame14[k+3]=sin(3*PI*u);trame14[k+4]=cos(3*PI*u);trame14[k+5]=.092*u*u;garde14[i]=.118+.095*ease(v/.46)+.115*ease((v-.46)/.33)}
const pentes14=new Float64Array(3*23*23)
function lisserToile14(g,nx,ny){
 const P=g.attributes.position.array,N=g.attributes.normal.array,S=pentes14,L=(nx+1)*3,nn=L*(ny+1);S.fill(0)
 for(let j=0;j<ny;j++){
  let a=j*L,b=a+L
  for(let i=0;i<nx;i++,a+=3,b+=3){
   const x=P[b],y=P[b+1],z=P[b+2],ax=P[a]-x,ay=P[a+1]-y,az=P[a+2]-z,bx=P[a+3]-x,by=P[a+4]-y,bz=P[a+5]-z,cx=P[b+3]-x,cy=P[b+4]-y,cz=P[b+5]-z
   const p=by*az-bz*ay,q=bz*ax-bx*az,r=bx*ay-by*ax,p2=cy*bz-cz*by,q2=cz*bx-cx*bz,r2=cx*by-cy*bx,p3=p+p2,q3=q+q2,r3=r+r2
   S[a]+=p;S[a+1]+=q;S[a+2]+=r;S[a+3]+=p3;S[a+4]+=q3;S[a+5]+=r3;S[b]+=p3;S[b+1]+=q3;S[b+2]+=r3;S[b+3]+=p2;S[b+4]+=q2;S[b+5]+=r2
  }
 }
 for(let i=0;i<nn;i+=3){const x=S[i],y=S[i+1],z=S[i+2],s=1/(sqrt(x*x+y*y+z*z)||1);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}
 g.attributes.normal.needsUpdate=true
}
function lisser(g,fin,sommets){
 if(!g.attributes.normal||!g.index){g.computeVertexNormals();return}
 const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,ni=fin??I.length,nn=(sommets??N.length/3)*3;N.fill(0,0,nn)
 for(let t=0;t<ni;t+=3){
  const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;if(a===b&&b===c)continue
  const x=P[b],y=P[b+1],z=P[b+2],ux=P[c]-x,uy=P[c+1]-y,uz=P[c+2]-z,vx=P[a]-x,vy=P[a+1]-y,vz=P[a+2]-z,p=uy*vz-uz*vy,q=uz*vx-ux*vz,r=ux*vy-uy*vx
  N[a]+=p;N[a+1]+=q;N[a+2]+=r;N[b]+=p;N[b+1]+=q;N[b+2]+=r;N[c]+=p;N[c+1]+=q;N[c+2]+=r
 }
 for(let i=0;i<nn;i+=3){const x=N[i],y=N[i+1],z=N[i+2],s=1/(sqrt(x*x+y*y+z*z)||1);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}
 g.attributes.normal.needsUpdate=true
}
const fused=new Map()
function fuse(p,key){
 let parts=fused.get(key)
 if(!parts){
  const sets=new Map();p.updateWorldMatrix(true,true);const inv=p.matrixWorld.clone().invert()
  const collect=o=>{
   if(o.userData.loose)return
   if(o.isMesh){
    if(!sets.has(o.material))sets.set(o.material,{v:[],n:[],i:[]})
    const s=sets.get(o.material),g=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)),off=s.v.length/3
    for(const x of g.attributes.position.array)s.v.push(x)
    for(const x of g.attributes.normal.array)s.n.push(x)
    if(g.index)for(const x of g.index.array)s.i.push(x+off)
    else for(let x=0;x<g.attributes.position.count;x++)s.i.push(x+off)
    g.dispose()
   }
   o.children.forEach(collect)
  }
  p.children.forEach(collect)
  parts=[...sets].map(([mat,s])=>{
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(s.v,3));g.setAttribute('normal',new T.Float32BufferAttribute(s.n,3))
   g.setIndex(s.i);g.computeBoundingSphere();return [g,mat]
  })
  fused.set(key,parts)
 }
 for(const o of [...p.children])if(!o.userData.loose)p.remove(o)
 for(const [g,mat] of parts)p.add(new T.Mesh(g,mat))
}
const weaponStats={
 hands:{name:'Poings',damage:6,reach:1.98,duration:.474,force:3.3,stagger:1},
 sword:{name:'Épée',damage:10,reach:2.26,duration:.56,force:3.65,stagger:1},
 sun:{name:'Lame solaire',damage:14,reach:2.26,duration:.57,force:4.83,stagger:2},
 spear:{name:'Lance',damage:9,reach:2.97,duration:.6,force:4.55,stagger:1},
 axe:{name:'Hache',damage:13,reach:2.2,duration:.71,force:6,stagger:2},
 hammer:{name:'Marteau',damage:16,reach:2.13,duration:.86,force:8.25,stagger:3}
}
const armoury={plates:[],cloak:suitMaterial()}
for(const [k,v] of Object.entries({...suitRoles,metal:[steel,1],trim:[0x4c5d82,1],cloth:0xb52422,lining:0xf0d9a0,plumeA:0xd82517,plumeB:0xff6829}))dyeSuit(armoury,{[k]:v})
function weaponModel(parent,type,owner=armoury,plusTard=false){
 const w=group(parent),f=facon9(owner,type),cle='arme'+type+(f&&'-'+f);if(plusTard&&!R.software){const m=new T.Mesh(creuse9,owner.hard);m.userData.suit=true;w.add(m)}else{plate(owner,w,cle,()=>forgeWeapon(type,f));w.userData.forme=cle}w.edge=group(w);return w
}
function equip(p,type){
 p.weapon=type;p.upgraded=type==='sun';p.armed=type!=='hands'
 for(let [key,m] of Object.entries(p.weapons))m.visible=type===key
}
const lying={sword:[.108,-.066,.528],sun:[.089,-.044,.554],spear:[.061,.004,.815],axe:[.064,.019,.428],hammer:[.126,.142,.355]}
const layDown=(m,type)=>{const g=m.children[0]?.geometry,[y,tilt,mid]=g?g.userData.couche??=couchage9(g):lying[type];m.position.set(0,y,mid);m.rotation.set(tilt,0,0)}
function rackDisplay(pad,type,owner=armoury){
 if(pad.model)pad.blade.remove(pad.model)
 pad.type=type;pad.model=null
 if(type!=='hands'){const own=R.software?armoury:owner,m=(pad.stock??={})[type+facon9(own,type)+(own.root?.id||'')]??=weaponModel(pad.blade,type,own);pad.model=m;pad.blade.add(m);layDown(m,type)}
 pad.root.visible=!!pad.model
}
function groundMark(root){
 const s=shade(root,.62,.34);s.scale.set(.2,1.02,1);s.position.y=.024;ring(root,0,0,.86,.022,0xffdc70,.03)
}
function addRack(x,z,type){
 const floor=level(x,z),root=group(world,x,floor,z),blade=group(root)
 groundMark(root);blade.userData.loose=true;fuse(root,'rack');blade.rotation.y=root.rotation.y=0
 const pad={x,z,floor,root,blade,initial:type,ready:0}
 root.rotation.y=pad.turn=(x*1.7+z*2.9)%tau
 rackDisplay(pad,type);plinths.push(pad)
}
const birth={[blue]:{metal:steel,trim:0xe2a23a,leather:[0x7a4727,.14],cloth:blue,lining:0x3f6fd8,plumeA:0x285ce1,plumeB:blue},[red]:{metal:bronze,trim:0xf3cf7c,leather:[0x4a2919,.14],cloth:red,lining:0xe2563a,plumeA:0xd82517,plumeB:0xf0a03c}}
function fighter(team,light=false){
 const root=group(world);root.userData.vivant=true;const rig=group(root,0,.68),pivot=group(rig,0,-.68),body=group(pivot,0,.675),isBlue=team===blue
 const skin=isBlue?0x9a5430:0xc57a49
 const head=group(body,0,.943),legs=[],hands=[],swap=[],bones=[body]
 const shadow=group(world),contact=shade(shadow,.594,.36)
 const drop=shade(shadow,.76,.19);drop.position.set(.32,.021,-.245);drop.scale.set(.91,.55,1);drop.rotation.z=.62;drop.visible=!!R.software
 ring(shadow,0,0,.81,.032,team,.036)
 const shorts=group(body),skinMat=material(skin)
 egg(shorts,0,.318,0,.39,.39,.298,skin)
 cyl(shorts,0,.061,0,.368,.265,team,24,.392);cyl(shorts,0,.175,0,.371,.056,0xf6e6c4,24)
 for(let f of [-1,1])cyl(shorts,.209*f,-.055,0,.19,.185,team)
 shorts.visible=false
 const cape=makeCape(body,team,light),plume=group(head,0,.51,0)
 for(let f of [-1,1]){
  let leg=group(pivot,.222*f,0,0),thigh=cyl(leg,0,0,0,.135,1,skin),shin=cyl(leg,0,0,0,.128,1,skin,16,.146),knee=egg(leg,0,0,0,.148,.135,.148,skin),foot=group(leg)
  let shoe=egg(foot,0,-.01,-.056,.168,.126,.216,skin)
  let shoulder=group(body,.435*f,.47,0),hand=group(body),elbow=egg(body,0,0,0,.133,.137,.138,skin)
  let upper=cyl(body,0,0,0,.128,1,skin),fore=cyl(body,0,0,0,.13,1,skin,18,.116)
  const ball=egg(shoulder,0,0,0,.205,.183,.22,skin),fist=egg(hand,0,0,0,.147,.147,.157,skin);swap.push(thigh,shin,knee,shoe,ball,upper,fore,elbow,fist)
  legs.push({leg,thigh,shin,knee,foot,f,skin:[thigh,shin,knee,shoe],b:{thigh:group(leg),knee:group(leg),shin:group(leg)}})
  hands.push({f,shoulder,hand,elbow,upper,fore,skin:[ball,upper,fore,elbow,fist],b:{upper:group(body),elbow:group(body),fore:group(body),fist:group(body)}})
 }
 const both=(list,k)=>list.map(o=>o.b[k])
 bones.push(...hands.map(o=>o.shoulder),...both(hands,'upper'),...both(hands,'elbow'),...both(hands,'fore'),...both(hands,'fist'),...both(legs,'thigh'),...both(legs,'knee'),...both(legs,'shin'),...legs.map(o=>o.foot))
 const sword=group(hands[1].hand),shield=group(hands[0].hand,0,0,-.129),p={root,body,head,plume,shield,light}
 donArmor(p,bones);openEyes(p)
 dyeSuit(p,birth[team])
 don(p,'heaume',head,'heaume-rond',()=>forgeHead('rond'));don(p,'ecu',shield,'ecu-rond',()=>forgeShield('rond'))
 const crest=isBlue?'panache':'eventail';don(p,'cimier',plume,'cimier-'+crest,()=>forgeCrest(crest))
 const weapons={}
 for(let type of Object.keys(weaponStats))if(type!=='hands'){
  const model=weaponModel(sword,type,p,light&&type!=='sword');weapons[type]=model;model.visible=type==='sword'
 }
 const blade=weapons.sword.edge
 const sheath=weaponHilt(body,p)
 const face=group(body,0,.92,0)
 egg(face,0,.045,0,.405,.45,.405,skin,26)
 egg(face,0,.27,.036,.425,.26,.401,ink,22)
 for(let f of [-1,1]){
  egg(face,.14*f,.017,-.378,.037,.048,.012,ink)
  box(face,.143*f,.102,-.377,.119,.03,.017,ink).rotation.z=.22*f
 }
 cyl(face,0,.209,0,.427,.088,team,32,.417)
 if(!R.software)fuse(face,'visage'+skin+team)
 face.visible=false
 if(!R.software)root.traverse(m=>{if(m.isMesh&&!m.userData.bare)m.castShadow=true})
 const accents=makeAccents()
 const signal=group(shadow)
 for(let i=0;i<2;i++){
  const band=ring(signal,0,0,1.04+.186*i,.065,0xffce33,.057)
  band.material=new T.MeshBasicMaterial({color:i?0xff8024:0xfff49b,side:T.DoubleSide})
 }
 const lamp=new T.PointLight(0xffad33,0,3.8);root.add(lamp);lamp.position.set(0,1,-1.03)
 accents.signal=signal;accents.lamp=lamp
 const bare=egg(body,0,.044,0,.343,.215,.279,skin)
 return wear(Object.assign(p,{legs,hands,cape,sword,blade,weapons,sheath,weapon:'sword',team,rig,shorts,skinMat,swap,bare,face,shadow,contact,accents,outfit:'armure',armed:true,gear:true,upgraded:false}),'armure',true)
}
function weaponHilt(body,p){
 const g=group(body,-.4,.045,.1);g.rotation.set(-.62,0,-.2);plate(p,g,'poignee',()=>poignee9(''));return g
}
function wear(p,kind,armed){
 let suit=kind==='armure'
 p.outfit=kind;p.gear=p.armed=armed;showSuit(p,suit);p.cape.visible=p.head.visible=suit
 p.shorts.visible=p.face.visible=!suit;p.bare.visible=kind==='nu'
 p.shorts.children.forEach((m,i)=>m.visible=i===0||kind==='short')
 for(let m of p.swap)m.visible=!suit
 return p
}
const fx3=V(),fy3=V(),fz3=V(),basis3=new T.Matrix4()
function frame3(m,a,b,pole,at=.5,rigid=false){
 fy3.copy(a).sub(b);const L=fy3.length()||.001;fy3.divideScalar(L)
 fz3.copy(pole).addScaledVector(fy3,-pole.dot(fy3));if(fz3.lengthSq()<1e-4)fz3.set(0,fy3.z<0?-1:1,0).addScaledVector(fy3,-fy3.y*(fy3.z<0?-1:1))
 fz3.normalize().negate();fx3.crossVectors(fy3,fz3);m.quaternion.setFromRotationMatrix(basis3.makeBasis(fx3,fy3,fz3));m.position.copy(a).lerp(b,at);m.scale.y=rigid?1:L/.34
}
function ferrer13(b,A,e,main,pli){frame3(b.upper,A,e,pli);frame3(b.fore,e,main,pli);frame3(b.fist,e,main,pli,1,true);frame3(b.elbow,A,main,pli,.5,true);b.elbow.position.copy(e)}
function jamber13(p,l,hanche,genou,pied,pli){if(p.outfit!=='armure'||l.nu||p.enBraies||p.shorts.visible){
  bone(l.thigh,hanche,genou);bone(l.shin,genou,pied)}frame3(l.b.thigh,hanche,genou,pli);frame3(l.b.shin,genou,pied,pli);frame3(l.b.knee,hanche,pied,pli,.5,true);l.b.knee.position.copy(genou)}
function bone(m,a,b){
 const v=pli14.os.copy(b).sub(a);m.position.copy(a).lerp(b,.5);m.scale.y=v.length();m.quaternion.setFromUnitVectors(up,v.normalize())
}
const pli14={os:V(),A:V(),B:V(),hanche:V(),pied:V(),axe:V(),sens:V(),milieu:V(),bras:V(),dehors:V(),coude:V()}
const vers14=(m,x,y,z,k)=>{m.x+=(x-m.x)*k;m.y+=(y-m.y)*k;m.z+=(z-m.z)*k}
function gait(p,d,X,Z,height,flop){
 const legs=p.legs,travel=hypot(X,Z)
 const velX=X/d*(1-flop),velZ=Z/d*(1-flop),vel=hypot(velX,velZ)
 let local=angleDiff(atan2(-velX,-velZ),p.h)
 if(abs(local)>1.65)local=angleDiff(local,PI)
 let turnTo=clamp(local,-1.08,1.08)*ease(vel/2.5)*(1-flop)
 p.pelvis=mix(p.pelvis,turnTo,1-Math.exp(-d*13))
 const heading=p.h+p.pelvis,cs=cos(heading),sn=sin(heading)
 let cross=abs(sin(local-p.pelvis))
 const stepTime=clamp((.57-.14*cross)/max(vel,1),.087,.237)
 const lone=p.corps?.jambe||0,feet=p.feet;p.bond=0
 let swing=null,worst=null,error=.066;for(let i=0;i<legs.length;i++)if(legs[i].swing){swing=legs[i];break}
 const cp=cos(p.pelvis),sp=sin(p.pelvis)
 for(let i=0;i<legs.length;i++){
  const l=legs[i]
  l.leg.rotation.y=p.pelvis
  l.leg.position.set(cp*l.f*.222,0,-sp*l.f*.222)
  const lx=l.f*(lone?.075:.252)+(feet?feet[l.f<0?0:2]:0),lz=l.f*.044+(feet?feet[l.f<0?1:3]:0)
  l.homeX=p.x+cs*lx+sn*lz;l.homeZ=p.z-sn*lx+cs*lz
  if(lone===l.f){l.px=l.homeX;l.pz=l.homeZ;l.heading=heading;if(l.swing){l.swing=null;swing=null}continue}
  if(l.px==null||travel>.35||flop>.05){l.px=l.homeX;l.pz=l.homeZ;l.heading=heading;l.swing=null;swing=null}
  let err=hypot(l.px-l.homeX,l.pz-l.homeZ)+.106*abs(angleDiff(l.heading,heading))
  if(err>error){error=err;worst=l}
 }
 if(!swing&&worst){
  let l=worst
  if(!lone&&vel>.3&&p.lastLeg===l.f)l=legs[0].f!==p.lastLeg?legs[0]:legs[1]
  let start=p.lastLeg===0||t-p.lastStep>.304
  p.lastLeg=l.f;p.lastStep=t
  l.swing={time:0,x:l.px,z:l.pz,h:l.heading,duration:stepTime*(lone?1.35:start?.58:1)}
 }
 const pente=groundTilt(p.x,p.z),gx=pente[0],gz=pente[1]
 for(let i=0;i<legs.length;i++){
  const l=legs[i],{thigh,knee,foot,f}=l
  let rise=0,tilt=0
  if(l.swing){
   let s=l.swing;s.time+=d
   let u=min(1,s.time/s.duration),fade=ease(u),ahead=min(.307,vel*stepTime*.504)/max(.001,vel)
   l.px=mix(s.x,l.homeX+velX*ahead,fade);l.pz=mix(s.z,l.homeZ+velZ*ahead,fade)
   l.heading=s.h+angleDiff(heading,s.h)*fade
   rise=sin(PI*u)*(lone?.19:.058+.11*min(1,vel/4.7));if(lone)p.bond=sin(PI*u)*(.06+.13*min(1,vel/2.4))
   tilt=-sin(tau*u)*min(.2,vel*.06)*cos(atan2(-velX,-velZ)-heading)
   if(u===1){l.swing=null;if(vel>1.3&&p===a&&!flop)stepSound(p);signal('step',{p,l,vel})}
  }
  let x=cs*(l.px-p.x)-sn*(l.pz-p.z),z=sn*(l.px-p.x)+cs*(l.pz-p.z)
  x=f*clamp(x*f,.048,.604);z=clamp(z,-.49,.49)
  let dy=level(l.px,l.pz)-p.floor
  const hip=pli14.hanche.set(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=pli14.pied.set(x-f*.222,.151+rise+clamp(dy,-.164,.194),z)
  if(p.tuck>.01)vers14(ank,f*.03,.4+.05*f,-.2-.14*f,p.tuck*.9)
  if(flop){const kick=.5+.5*sin(p.u*30+f*1.52);vers14(ank,f*(.121+.077*kick),.071+.236*kick,-.215-.264*kick,flop);tilt+=flop*(.62-.96*kick)}
  if(p.chute9)tilt=fight.jambe(p,p.chute9,ank,f,tilt)
  tilt+=(gx*cs-gz*sn)*(1-flop)
  if(p.sweep&&f===1)vers14(ank,-.1,.13,-1.02,p.sweep)
  if(p.k==='kick'&&f===1){
   let lift=sin(PI*p.u),extend=ease((p.u-.2)/.19)-ease((p.u-.49)/.29)
   vers14(ank,-.06,.53+.15*lift,-.31,lift)
   vers14(ank,-.085,p.tir10?.3:.89,-1.055,extend);tilt+=extend*(p.tir10?.3:1.07)
  }
  if(lone===f){ank.set(f*.02+.02*sin(t*7),.4-.05*p.bond,l.bande?.2:-.17-.5*p.bond);tilt=l.bande?-.9:0}
  const axis=pli14.axe.copy(ank).sub(hip),bend=pli14.sens.set(0,0,-1).projectOnPlane(pli14.os.copy(axis).normalize()).normalize()
  const mid=pli14.milieu.copy(hip).lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
  knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set(tilt,clamp(angleDiff(l.heading,heading),-.54,.54)-.08*f,(gz*cs+gx*sn)*(1-flop))
  jamber13(p,l,hip,mid,ank,bend)
  if(l.perdu){l.cap.position.copy(mid);l.cap.quaternion.copy(thigh.quaternion)}
 }
}

function poseArm(arm,target,flare,bareSkin){
 const {shoulder,hand,elbow,upper,fore,f,b}=arm,A=shoulder.position
 if(arm.perdu){
  const s=sin(t*8+f)*.03,e=A.clone().add(V(f*(.1+s),-.155-s,.03+s));bone(upper,A,e);arm.cap.position.copy(e);arm.cap.quaternion.copy(upper.quaternion);hand.position.copy(e);shoulder.rotation.z=flare*f*.4;return
 }
 if(arm.bande)target.set(f*.16,.2+.012*sin(t*3),-.43)
 if(arm.nu)bareSkin=true
 const direction=pli14.bras.copy(target).sub(A),n=direction.length()
 const side=pli14.dehors.set(f*.54,-.84,.77).projectOnPlane(direction.normalize()).normalize()
 const e=pli14.coude.copy(A).lerp(target,.5).addScaledVector(side,sqrt(max(.002,.34*.34-n*n*.25))+.032*flare)
 elbow.position.copy(e);hand.position.copy(target)
 if(bareSkin){bone(upper,A,e);bone(fore,e,target)}
 ferrer13(b,A,e,target,side)
 shoulder.rotation.z=flare*f*.4
}
const hampe14={start:V(),head:V(),dir:V(),pos:V(),taille:V(),q:new T.Quaternion(),qm:new T.Quaternion(),angle:new T.Euler()}
const enCombat14=()=>vif14.on&&!stage&&!ended&&!(closing>0)&&!roam?.active
function aimSword(p,heading,pitch,roll,D,E,gap=.156){
 let wrist=p.hands[p.gaucher?0:1].hand;const {start,head,dir,q}=hampe14
 if(enCombat14()){wrist.updateWorldMatrix(true,false);p.head.updateWorldMatrix(false,false)}else p.root.updateMatrixWorld(true)
 start.setFromMatrixPosition(wrist.matrixWorld);head.set(0,.1,0).applyMatrix4(p.head.matrixWorld)
 const flatD=D?hypot(D.x,D.z)||1:1,hx=D?D.x/flatD:-sin(heading),hz=D?D.z/flatD:-cos(heading);if(D)dir.copy(D);else dir.set(hx*cos(pitch),sin(pitch),hz*cos(pitch))
 let reach=max(1.35,allonge9[p.weapon]||0),ex=start.x+dir.x*reach,ey=start.y+dir.y*reach,ez=start.z+dir.z*reach
 let floor=level(ex,ez)
 if(floor>p.floor+1.33)floor=p.floor
 if(ey<floor+gap){
  dir.y=clamp((floor+gap+.004-start.y)/reach,-.84,.84)
  let c=sqrt(1-dir.y*dir.y);dir.x=hx*c;dir.z=hz*c
 }
 const offset=head.sub(start),len=offset.length()
 let proj=offset.dot(dir)
 if(proj>0&&len*len-proj*proj<.38){
  offset.normalize()
  let s=clamp(.634/max(.64,len))
  dir.addScaledVector(offset,-proj).normalize().multiplyScalar(s).addScaledVector(offset,sqrt(1-s*s))
 }
 if(E){fz3.copy(dir).negate();fx3.copy(E).addScaledVector(dir,-E.dot(dir));if(fx3.lengthSq()<1e-4)fx3.set(hz,0,-hx);fx3.normalize();fy3.crossVectors(fz3,fx3);q.setFromRotationMatrix(basis3.makeBasis(fx3,fy3,fz3))}
 else q.setFromEuler(hampe14.angle.set(Math.asin(clamp(dir.y,-1,1)),atan2(-dir.x,-dir.z),roll,'YXZ'))
 p.lame??=V();p.lame.copy(dir)
 wrist.matrixWorld.decompose(hampe14.pos,hampe14.qm,hampe14.taille);p.sword.quaternion.copy(hampe14.qm).invert().multiply(q)
}
function animate(p,d){
 pas14.d=d
 let X=p.x-p.root.position.x,Z=p.z-p.root.position.z,ds=hypot(X,Z),u=p.u,k=p.k
 let stride=k==='hurt'||k==='fall'?0:min(ds,.13)
 p.walk+=stride*PI/.58;p.v=mix(p.v,min(1,stride/max(d,.001)/3.3),min(1,d*16))
 if(ds>.0001){p.rx=(cos(p.h)*X-sin(p.h)*Z)/ds;p.rz=(sin(p.h)*X+cos(p.h)*Z)/ds}
 const cle=k==='hit'&&p.geste?keyPose(p):null,base=k==='hit'&&!cle;p.tour=cle?cle.tour:0;p.feet=cle?cle.feet:fight.pieds?.(p)||null;p.sweep=cle?cle.sweep:0
 let turn=angleDiff(p.h+p.tour,p.root.rotation.y)/d
 p.root.position.set(p.x,p.floor,p.z);p.root.rotation.y=p.h+p.tour
 const pente=groundTilt(p.x,p.z)
 p.shadow.position.set(p.x,level(p.x,p.z),p.z);p.shadow.rotation.set(pente[0],0,pente[1])
 let warning=k==='rush'&&u<rushStart
 p.accents.signal.visible=warning
 p.accents.signal.scale.setScalar(1.34-.55*clamp(u/rushStart))
 p.accents.lamp.intensity=warning?4+2*sin(39*t):p.flash*(p.mat26?1.1:8)
 let wave=sin(PI*u),charge=k==='rush'?ease(u/.27)-ease((u-.69)/.31):0,duck=k==='evade'?wave:0
 let knock=k==='hurt'?sin(PI*sqrt(u)):0,lift=k==='pickup'||k==='loot'?wave:0,holding=!!p.carry,block=p.block
 let toss=k==='throw'?ease(u/.26)-ease((u-.27)/.26):0,send=k==='throw'?ease((u-.3)/.23)-ease((u-.53)/.47):0
 const fall=k==='fall',flop=fall?ease(u/.237)-ease((u-.615)/.385):0,ch=p.chute9=fall&&fight.chute?.(p,d)||null,getUp=fall&&!ch?sin(PI*ease((u-.63)/.37)):0
 const landing=k==='leap'&&!p.air?sin(PI*u):0
 p.tuck=mix(p.tuck,+!!p.air?.leap,min(1,d*14))
 let wind=base?ease(u/.295):0,sweep=base?ease((u-.282)/.25):0,recover=base?ease((u-.55)/.45):0
 let ready=wind-sweep,finish=sweep-recover,strike=wind-recover,cut=base?sin(PI*clamp((u-.282)/.25)):0
 let direction=p.second?-1:1,twist=(ready-finish)*direction,lean=finish*.82+cut*.24
 let hold=k==='hold'?1:k==='grip'?ease(u/.46)*(1-ease((u-.61)/.39)):0
 let push=k==='shove'||k==='slam'?1-ease((u-.39)/.61):0
 let kick=k==='kick'?wave:0,heavy=p.weapon==='hammer'||p.weapon==='axe'
 if(p.weapon==='spear')twist*=.34
 let bob=.042*sin(p.walk)*sin(p.walk)*p.v,breath=.012*sin(t*3.48)
 let height=.708-.065*hold-.092*push-.035*kick-.059*strike+bob-.145*duck-.183*lift-.063*block-.064*charge-.063*getUp-.2*landing+breath+(p.bond||0)
 p.body.position.set(-.124*kick+.078*twist+.042*sin(p.walk)*p.v,-.011+height,-.12*hold-.14*push-.139*lean-.088*block+.087*knock)
 if(cle)p.body.position.add(cle.pos);if(p.gaucher)p.body.position.x*=-1
 const chu=fight.corps?.(p,d);if(chu){p.body.position.x+=chu.px;p.body.position.y+=chu.py;p.body.position.z+=chu.pz}
 if(p.ride)sit(p,height);else gait(p,d,X,Z,height,flop)
 let rx=.27*knock-.38*charge-.39*lift-.16*duck+.125*ready-.243*lean+.24*toss-.27*send-.42*getUp-.078*p.v,ry=-.43*twist+.069*sin(p.walk)*p.v+.16*block,rz=.31*duck*p.dodgeSide+.091*twist+.133*knock*p.spin-.115*(p.rx||0)*p.v
 rx+=.29*kick-.13*hold-.22*push+(k==='held'?.14:0)+.017*sin(t*3.48)
 rx-=.34*p.tuck+.3*landing
 rz+=.124*kick+.049*sin(p.walk)*p.v
 ry+=.12*kick+.048*sin(t*2.35)
 if(cle){rx+=cle.rot.x;ry+=cle.rot.y;rz+=cle.rot.z}
 if(p.gaucher){ry*=-1;rz*=-1}if(p.corps?.jambe)rz+=p.corps.jambe*.09
 if(chu){rx+=chu.rx;ry+=chu.ry;rz+=chu.rz}
 {const bobHead=-.041*abs(twist)-.073*duck-.073*getUp;let x=.034*sin(t*2.7)+.18*charge+.16*lift+.108*lean,y=.286*twist-.13*block-.09*p.v*sin(p.walk),z=flop*(.263*sin(26*u)+p.wobble*.51)-.122*duck*p.dodgeSide
  if(chu){x+=chu.tx;y+=chu.ty;z+=chu.tz}
  p.head.position.y=p.face.position.y=.943+bobHead;p.head.rotation.set(x,y,z);p.face.rotation.set(x,y,z)}
 p.plume.rotation.x=.066*sin(5*t)+.18*p.v+.16*knock-.145*twist+.19*flop*sin(30*u)
 p.cape.sol=p.floor;if(p.cape.visible)p.cape.pose(d,p.ride?max(.35,p.v):p.v,(p.rx||0)*p.v,t,p.ride?.5+.4*min(1,p.ride.v/8):charge,flop,turn)
 p.rig.position.y=.68+(p.ride?saddle+p.ride.y:0)+(fall?p.alt:0)+.17*sin(flop*PI)-.106*flop
 p.rig.rotation.set(flop*(1.51+.067*sin(23*u)),flop*p.spin*.204,flop*(.155*p.spin*sin(20*u)+p.wobble*.42)+p.spin*.24*getUp);p.rig.position.z=0;if(ch)fight.bassin(p,ch)
 p.contact.material.opacity=(R.software?.36:.31)*(1-.59*min(1,p.alt*2))
 const left=p.hands[0],right=p.hands[1]
 p.sword.visible=!holding&&(k!=='throw'||u>.86)&&!hold&&!push&&k!=='held'&&(k!=='loot'||p.done);p.shield.visible=p.sword.visible&&(p.ecu??p.armed);p.sword.visible&&=p.armed
 let swing=p.v*sin(p.walk)*.134
 const A=pli14.A.set(-.544+.345*block-.115*strike+.23*charge,.165+.256*block+.162*charge-.061*p.recoil-.055*swing,-.37-.283*block-.211*charge+.146*p.recoil+swing*(1-block)+.13*strike)
 const B=pli14.B.set(.558+.156*direction*ready-.238*direction*finish,.055+.396*ready+.169*finish+.118*cut+.076*block+.055*swing,-.292-.275*ready-.342*finish-.266*cut-swing*(1-strike))
 if(!p.armed){
  if(!p.ecu)A.set(-.36+.15*block,.4+.17*block,-.5-.15*block);B.set(.36-.15*block,.4+.17*block,-.5-.15*block)
  if(base){
   const fist=p.second?A:B,rear=p.second?B:A,f=p.second?-1:1
   vers14(fist,.5*f,.2,-.08,max(0,ready));vers14(fist,-.05*f,.5,-1.03,cut)
   vers14(rear,-.27*f,.56,-.42,strike)
   ry+=-.52*(ready-cut)*f;rz-=.1*cut*f
   p.body.position.x-=.05*cut*f;p.body.position.z-=.1*cut
  }
 }
 p.body.rotation.set(rx,ry,rz)
 if(holding||k==='throw')for(let f=-1;f<2;f+=2){
  const reach=k==='throw'?1-ease((u-.52)/.38):1
  vers14(f<0?A:B,f*(.354+.063*send),.471-.235*lift+.513*toss+.1*send,-.732-.15*lift+.163*toss-.28*send,reach)
 }
 if(flop)for(let f=-1;f<2;f+=2)vers14(f<0?A:B,f*(.81+.132*sin(23*u+f)),.353+.36*sin(22*u+f),-.208-.207*cos(29*u+f)-.28*p.wobble*f,flop)
 let slope=clamp((level(p.x-1.03*sin(p.h),p.z-1.03*cos(p.h))-p.floor)/.41)
 if(p.armed&&!holding)B.y+=slope*(.13+.147*strike)*(1-flop)
 if(k==='loot'&&p.loot){
  let target=p.body.worldToLocal(V(p.loot.x,p.loot.floor+.24,p.loot.z))
  B.lerp(target,ease(u/.43)-ease((u-.46)/.4));B.y+=.39*sin(PI*clamp((u-.46)/.54))
 }
 if(k==='pickup'&&p.carry){
  for(let [f,m] of [[-1,A],[1,B]]){
   let target=p.body.worldToLocal(V(p.carry.x,p.carry.y,p.carry.z));target.x+=f*.378
   m.lerp(target,ease(u/.4)-ease((u-.55)/.45))
  }
 }
 if(p.weapon==='spear'&&strike)vers14(B,.321,.372,-.98,cut)
 if(heavy&&strike)B.y+=.18*ready
 if(cle){A.lerp(cle.A,cle.w);B.lerp(cle.B,cle.w)}
 if(k==='held'){A.set(-.58,.45+.12*sin(26*t),-.38);B.set(.58,.47-.12*sin(26*t),-.38)}
 if(hold){vers14(A,-.378,.42,-.846,hold);vers14(B,.378,.42,-.846,hold)}
 if(push){const y=k==='slam'?.69-.82*ease(u/.4):.46;vers14(A,-.38,y,-1.015,push);vers14(B,.38,y,-1.015,push)}
 if(p.calm>.01){
  const s=p.v*sin(p.walk)*.36
  vers14(A,-.53,-.02+.05*abs(s),-.04+s,p.calm);vers14(B,.53,-.02+.05*abs(s),-.04-s,p.calm)
 }
 if(p.salute>0){const s=sin(PI*clamp(p.salute/1.1));vers14(B,.5+.12*sin(t*13),1.12,-.2,min(1,s*1.6))}
 if(p.tuck>.01){vers14(A,-.72,.62,-.12,p.tuck);vers14(B,.72,.66,-.12,p.tuck)}
 if(p.ride&&!p.armed){vers14(A,-.19,.2,-.6,.92);vers14(B,.19,.2,-.6,.92)}
 if(p.gaucher){fx3.copy(A);A.copy(B);B.copy(fx3);A.x*=-1;B.x*=-1}
 fight.bras?.(p,A,B);p.pose?.(A,B);fight.fondu?.(p,A,B,d);const bareSkin=p.outfit!=='armure';poseArm(left,A,block+flop,bareSkin);poseArm(right,B,strike+flop,bareSkin)
 p.shield.rotation.set(-p.body.rotation.x*.74+.155*knock-.4*flop,.36*(1-block)*(1-charge)+.14*twist,-.23*block)
 if(p.sword.visible){
  let bladeTurn=p.second?.56*ready-1.21*finish:-1.25*ready+.885*finish
  let elevation=.441+.075*p.v*sin(p.walk)+.065*ready-.468*finish-.157*cut+.074*block-.3*charge+.25*knock-(fight.pointe?.(p)||0)
  if(p.weapon==='spear'&&strike){bladeTurn=mix(bladeTurn,.125,strike);elevation=mix(elevation,.17,strike)}
  if(heavy)elevation+=.34*ready
  if(k==='loot'){bladeTurn=-.21;elevation=mix(elevation,1.52,ease(u/.39)-ease((u-.54)/.45))}
  if(p.point)aimSword(p,p.h+p.point[0],p.point[1],0);else if(cle)aimSword(p,0,0,0,cle.D,cle.E,cle.gap);else{const m=p.gaucher?-1:1;aimSword(p,p.h+m*mix(bladeTurn-.337*(1-strike),-1.37,flop),mix(elevation,.15+.135*sin(29*u),flop),m*(1.25*strike+.23*ready))}
  fight.lame?.(p,d)
 }
 p.sheath.visible=p.weapon==='sword'&&!p.sword.visible&&!!p.gear;if(!R.software)lookAlive(p,d)
 drawAccents(p,d)
}

function makeAccents(){
 let stars=group(world)
 for(let i=0;i<3;i++){
  const star=group(stars)
  for(let f=0;f<2;f++){
   let point=cyl(star,0,0,0,.001,.21,0xffd12c,5,.078)
   point.rotation.z=f*PI;point.position.y=.105*(f?-1:1)
   let side=cyl(star,0,0,0,.001,.157,gold,5,.068)
   side.rotation.z=(f-.5)*PI;side.position.x=.078*(f?-1:1)
  }
  star.scale.setScalar(.68)
 }
 const geom=new T.BufferGeometry(),ind=[]
 for(let i=0;i<2*(NT14-1);i+=2)ind.push(i,i+1,i+2,i+1,i+3,i+2)
 for(const [k,n] of [['position',3],['fil',2]]){const q=new T.BufferAttribute(new Float32Array(2*NT14*n),n);q.setUsage(T.DynamicDrawUsage);geom.setAttribute(k,q)}
 geom.setIndex(ind);const mat=matiereTrace14()
 const swipe=new T.Mesh(geom,mat);swipe.frustumCulled=false;world.add(swipe)
 stars.visible=swipe.visible=false
 return {stars,swipe,path:[]}
}
const NT14=61,presFil14={spear:.74,axe:.58,hammer:.62}
function matiereTrace14(){
 const m=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uTeinte:{value:new T.Color(0xfff7ce)},uForce:{value:1}},
  vertexShader:'attribute vec2 fil;varying vec2 q;void main(){q=fil;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 q;uniform vec3 uTeinte;uniform float uForce;
   float trait(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(fract(sin(i*127.1)*43758.5),fract(sin((i+1.)*127.1)*43758.5),f);}
   void main(){float a=clamp(q.x,0.,1.),v=clamp(q.y,0.,1.),r=1.-a,peigne=.55*trait(v*17.+2.)+.45*trait(v*46.+9.); // les traits d'air sont couchés dans le sens du coup
    float corps=smoothstep(0.,.62,v)*(1.-smoothstep(.93,1.,v)*.35),usure=smoothstep(a*1.15-.30,a*1.15+.22,peigne+.10*v),bord=smoothstep(.80,.955,v)*(1.-smoothstep(.975,1.,v)),lame=exp(-a*13.)*smoothstep(.02,.30,v);
    float k=(corps*r*sqrt(r)*.135*mix(1.,.36+1.22*peigne,min(1.,.35+a*2.6))*usure+bord*r*r*.40*mix(1.,usure,.75)+lame*.13)*uForce;
    gl_FragColor=vec4(uTeinte*k,k*.62);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})
 m.color=m.uniforms.uTeinte.value;Object.defineProperty(m,'opacity',{get:()=>m.uniforms.uForce.value,set:x=>{if(m.uniforms)m.uniforms.uForce.value=x}});m.uniforms.uForce.value=1;return m
}
const points14=[],q14=new T.Quaternion(),v14=V(),w14=V(),e14=V()
function drawAccents(p,d){
 let {stars,swipe,path}=p.accents
 const dazed=p.sonne>t;stars.visible=dazed||p.k==='fall'&&p.u>.214&&p.u<.825
 if(stars.visible){
  let at=(p.head.visible?p.head:p.face).localToWorld(V(0,.085,0)),s=dazed?min(1,(p.sonne-t)*4):sin(PI*(p.u-.214)/.611)
  stars.position.copy(at);stars.position.y+=.728
  stars.scale.setScalar(ease(s*2.7))
  for(let i=0;i<3;i++){
   let h=t*5.41+tau*i/3,star=stars.children[i]
   star.position.set(.535*sin(h),.087*sin(h*2),.535*cos(h))
   star.rotation.set(0,h*2,h)
  }
 }
 const trail=p.geste&&p.k==='hit'?gestes[p.geste].trail:[.272,.56]
 if(p.k==='hit'&&p.sword.visible&&p.u>trail[0]&&p.u<trail[1]){
  const far=allonge9[p.weapon]||1.34;swipe.material.color.setHex(p.weapon==='sun'?0xffc83c:p.charge>.5?0xffd98a:0xfff7ce)
  p.sword.updateWorldMatrix(true,false);const o=points14.pop()||{time:0,far:1,de:V(),q:new T.Quaternion()};o.time=t;o.far=far;o.pres=presFil14[p.weapon]||.30;p.sword.matrixWorld.decompose(o.de,o.q,e14);path.unshift(o)
 }
 while(path.length&&(path.length>11||t-path[path.length-1].time>.105))points14.push(path.pop())
 swipe.visible=path.length>1
 if(swipe.visible){
  const {position:P9,fil:F9}=swipe.geometry.attributes,out=P9.array,fil=F9.array,end=path.length-1,N=min(12,floor((NT14-1)/end));let n=0,k=0
  for(let i=0;i<=end;i++){const B=path[i],C=path[min(end,i+1)]
   for(let j=0;j<(i<end?N:1);j++){const s=j/N,age=clamp((t-mix(B.time,C.time,s))/.105),f=mix(B.far,C.far,s);q14.copy(B.q).slerp(C.q,s);v14.copy(B.de).lerp(C.de,s);w14.set(0,0,-1).applyQuaternion(q14)
    const de=mix(B.pres,.97,age*age)*f;out[n]=v14.x+w14.x*f;out[n+1]=v14.y+w14.y*f;out[n+2]=v14.z+w14.z*f;out[n+3]=v14.x+w14.x*de;out[n+4]=v14.y+w14.y*de;out[n+5]=v14.z+w14.z*de;n+=6
    fil[k]=fil[k+2]=age;fil[k+1]=1;fil[k+3]=0;k+=4}}
  swipe.geometry.setDrawRange(0,n-6);P9.needsUpdate=F9.needsUpdate=true
  swipe.material.opacity=clamp(1-(t-path[0].time)/.095)
 }
}
//@@
