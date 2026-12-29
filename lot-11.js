// Les Heaumes : 22 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ corpsnu.js
'use strict'
const corpsNu={pret:false,geo:new Map(),os:29,jambe:.3067,bras:.34,hanche:[.222,.025],epaule:[.435,.47],ourlet:-.222}
if(!R.software){
 const C=corpsNu,LJ=C.jambe,LB=C.bras,TOR=50*PI/180,A40=40*PI/180,NOMS=['corps','delto','haut','bras','coude','avant','tors1','tors2','poing','cuisse','genou','tibia','pied','hanche']
 const un=V(1,1,1),un9=V(1,1,1),X0=V(1,0,0),Y0=V(0,1,0),cadre=new T.Object3D(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),q4=new T.Quaternion(),qp9=new T.Quaternion(),q0=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),mp9=new T.Matrix4(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),k9=V(),a9=V(),Uf=[V(-sin(A40),-cos(A40),0),V(sin(A40),-cos(A40),0)]
 const TAILLE=27,BASSIN=28,rang=(i,g)=>i===0?0:i===14?BASSIN:i===15?TAILLE:i+(g?13:0)
 C.lire=B=>{
  const n=B[0]|B[1]<<8|B[2]<<16,h=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),L=[];let o=4+n
  const plan=(m,k)=>{const N=m*k,R9=new Float64Array(N);for(let c=0;c<k;c++){let x=0;for(let i=0;i<m;i++){const j=c*m+i,d=B[o+j]|B[o+N+j]<<8;x+=d>32767?d-65536:d;R9[i*k+c]=x}}o+=N*2;return R9},octets=(m,k)=>{const R9=new Float32Array(m*k);for(let c=0;c<k;c++)for(let i=0;i<m;i++)R9[i*k+c]=B[o+c*m+i];o+=m*k;return R9}
  for(const [nom,lod,v,f,skin,vus] of h.p){
   const P=Float32Array.from(plan(v,3),x=>x*h.u),O=plan(v,2),N=new Float32Array(v*3),K=octets(v,3).map(x=>x/140),J=skin&&octets(v,4),W=skin&&octets(v,4).map(x=>x/255),I=Uint16Array.from(plan(f,3))
   for(let i=0;i<v;i++){let x=O[i*2]/2000,y=O[i*2+1]/2000;const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const s=1/hypot(x,y,z);N[i*3]=x*s;N[i*3+1]=y*s;N[i*3+2]=z*s}
   L.push({nom,lod,P,N,K,J,W,I,vus})
  }
  return L
 }
 const cleDe=(nom,lod,g)=>nom+(lod?'~':'')+(g?'-':''),vetu=p=>(p.outfit!=='armure'||p.enBraies)&&(!p.tronc10||!!p.tronc10.bassin)
 C.forme=(nom,lod=0,g=false)=>C.geo.get(cleDe(nom,lod?1:0,g))
 const demis9=new Map()
 C.entre=(lod,g,[de,a])=>{const cle=cleDe('bras',lod?1:0,g)+de+' '+a;let G=demis9.get(cle);if(G)return G
  const B=C.forme('bras',lod,g),P=B.attributes.position.array,I=B.index.array,u=Uf[1],l=i=>((abs(P[i*3])-C.epaule[0])*u.x+(P[i*3+1]-C.epaule[1])*u.y)/LB;G=new T.BufferGeometry();for(const k in B.attributes)G.setAttribute(k,B.attributes[k]);const X=[]
  if(de>0){const Q=P.slice(),K=B.attributes.color?.array.slice(),J=B.attributes.skinIndex.array.slice(),W=B.attributes.skinWeight.array.slice(),cz=C.epaule[2]||0;for(let i=0;i<Q.length/3;i++){const L=l(i);if(L>=max(de,.95))continue;const k=ease(clamp((de-L)/.24)),s=P[i*3]<0?-1:1,ax=s*(C.epaule[0]+u.x*L*LB),ay=C.epaule[1]+u.y*L*LB,loin=hypot(P[i*3]-ax,P[i*3+1]-ay,P[i*3+2]-cz),r=(1-.17*k)*(loin>.104?.104/loin:1);if(L>=de&&loin<=.104)continue;Q[i*3]=ax+(P[i*3]-ax)*r;Q[i*3+1]=ay+(P[i*3+1]-ay)*r;Q[i*3+2]=cz+(P[i*3+2]-cz)*r;if(K)for(let c=0;c<3;c++)K[i*3+c]*=1-.45*k
    const e=max(ease(clamp((de-L)/.10)),ease(clamp((loin-.100)/.025))),h=s<0?15:2,w=new Map([[h,e]]);for(let c=0;c<4;c++){const v=W[i*4+c]*(1-e);if(v>0)w.set(J[i*4+c],(w.get(J[i*4+c])||0)+v)}const T9=[...w].sort((p,q)=>q[1]-p[1]).slice(0,4),n=T9.reduce((q,o)=>q+o[1],0);for(let c=0;c<4;c++){J[i*4+c]=T9[c]?.[0]||0;W[i*4+c]=(T9[c]?.[1]||0)/n}}
   G.setAttribute('skinIndex',new T.BufferAttribute(J,4));G.setAttribute('skinWeight',new T.BufferAttribute(W,4));G.setAttribute('position',new T.BufferAttribute(Q,3));if(K)G.setAttribute('color',new T.BufferAttribute(K,3))}
  for(const q of B.groups){const n0=X.length;for(let i=q.start;i<q.start+q.count;i+=3){const m=(l(I[i])+l(I[i+1])+l(I[i+2]))/3;if(m>=de-(de>0?.42:0)&&m<=a)X.push(I[i],I[i+1],I[i+2])}G.addGroup(n0,X.length-n0,q.materialIndex)}
  G.setIndex(new T.BufferAttribute(new Uint16Array(X),1));G.boundingSphere=B.boundingSphere;demis9.set(cle,G);return G}
 const ombre9=(x,y,z,nx,ny,nz)=>{const r=hypot(x,z)||1e-4,dy=1.06-y,l=hypot(x,dy,z),h=l/.40,o=clamp(.5*((ny*dy-nx*x-nz*z)/l*h+1)/(h*h))**1.5,d=r<.2&&y>.55?0:hypot(r-.2,y-.68);return (1-.35*o-.15*(.5-.5*z/r)*Math.exp(-d*d/.0064))**.9}
 const nuque9=(q,i)=>{const x=q.P[i],y=q.P[i+1],z=q.P[i+2],r=hypot(x,z)||1e-4;if(y<.5||r>.4)return;const t9=.5-.5*z/r,rs=mix(.20,.165,ease((t9-.55)/.4))+.018*sin(PI*clamp(t9)),ys=mix(.68,.645,ease((t9-.6)/.4)),d=r<rs&&y>ys-.03?0:y>ys?max(0,r-rs):hypot(max(0,r-rs),y-ys),k=ease(t9/.72),w=mix(1,.55,k)*Math.exp(-d*d/.0042),o=mix(.86,.32,k),n=[x/r*o,-sqrt(1-o*o),z/r*o];let l=0;for(let c=0;c<3;c++){q.N[i+c]=mix(q.N[i+c],n[c],w);l+=q.N[i+c]**2}l=1/sqrt(l||1);for(let c=0;c<3;c++)q.N[i+c]*=l}
 const lisse9=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const adoucir9=q=>{const v=q.P.length/3,S=new Float32Array(v*3);for(let t9=0;t9<4;t9++){S.fill(0);for(let i=0;i<q.I.length;i+=3)for(let k=0;k<3;k++)for(let c=0;c<3;c++)S[q.I[i+k]*3+c]+=q.N[q.I[i+(k+1)%3]*3+c]+q.N[q.I[i+(k+2)%3]*3+c]
   for(let i=0;i<v;i++){const w=.72*lisse9(.30,.20,abs(q.P[i*3]))*lisse9(.60,.48,q.P[i*3+1]);if(w<.01)continue;const l=hypot(S[i*3],S[i*3+1],S[i*3+2])||1;let m=0;for(let c=0;c<3;c++){q.N[i*3+c]=mix(q.N[i*3+c],S[i*3+c]/l,w);m+=q.N[i*3+c]**2}m=1/sqrt(m||1);for(let c=0;c<3;c++)q.N[i*3+c]*=m}}}
 const mi13=.128,bord13=.106,haut13=.225
 C.retroussees=(lod,D,G)=>{const cle='retrousse'+(lod?1:0)+(D?'d':'')+(G?'g':'');let R=demis9.get(cle);if(R)return R
  const B=C.forme('braies',lod),A=B.attributes,S=[],mil=new Map();let I=Array.from(B.index.array)
  for(let i=0;i<A.position.count;i++){const w=new Map();for(let k=0;k<4;k++){const p=A.skinWeight.getComponent(i,k);if(p>.001){const o=A.skinIndex.getComponent(i,k);w.set(o,(w.get(o)||0)+p)}}S.push({p:[A.position.getX(i),A.position.getY(i),A.position.getZ(i)],n:[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],c:A.color.getX(i),l:A.lin9.getX(i),w,d:0})}
  if(!lod){const N=[],m=(a,b)=>{const k=min(a,b)*65536+max(a,b);let n=mil.get(k);if(n===undefined){const u=S[a],v=S[b],w=new Map(),q=(x,y)=>x.map((e,i)=>(e+y[i])/2);for(const o of [u,v])for(const [z,p] of o.w)w.set(z,(w.get(z)||0)+p/2);n=S.push({p:q(u.p,v.p),n:q(u.n,v.n),c:(u.c+v.c)/2,l:(u.l+v.l)/2,w,d:0})-1;mil.set(k,n)}return n}
   for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]],d=m(a,b),e=m(b,c),f=m(c,a);N.push(a,d,f,d,b,e,f,e,c,d,e,f)}I=N}
  for(const v of S){const d=v.p[0]>0;if(d?!D:!G)continue;const f=d?1:-1,x=v.p[0]*f-C.hanche[0],z=v.p[2],r=hypot(x,z)||1e-4,h=abs(atan2(x,-z)),t9=v.p[1]+mi13;if(t9>=haut13)continue
   const w=(1-lisse9(2.13,2.45,h))*(1-lisse9(.19,.235,r));if(w<.002)continue;let y,q
   if(t9>=.06){const u=(t9-.06)/(haut13-.06);y=bord13+u*(haut13-bord13);q=mix(.142,mix(max(r,.152)+.017,r,lisse9(.34,1,u)),lisse9(0,.30,u))}else{const u=(.06-t9)/.16;y=bord13-.006*lisse9(0,.1,u)-.05*u;q=mix(.142,.117,lisse9(0,.2,u))}
   const k=mix(1,q/r,w);v.p=[f*(C.hanche[0]+x*k),mix(v.p[1],y-mi13,w),z*k];v.d=min(1,w*3);v.c*=1-.34*w*Math.exp(-(((t9-.055)/.03)**2))
   const T9=w*(1-lisse9(.135,haut13,y)),o=rang(9,!d);for(const [j,p] of v.w)v.w.set(j,p*(1-T9));v.w.set(o,(v.w.get(o)||0)+T9)}
  const lieux=new Map(),de=S.map(v=>{const k=v.p.map(x=>Math.round(x*4e3)).join();let o=lieux.get(k);if(!o)lieux.set(k,o=[0,0,0]);return o})
  for(let i=0;i<I.length;i+=3){const [a,b,c]=[S[I[i]].p,S[I[i+1]].p,S[I[i+2]].p],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(let k=0;k<3;k++)for(let e=0;e<3;e++)de[I[i+k]][e]+=n[e]}
  const v9=S.length,P=new Float32Array(v9*3),N=new Float32Array(v9*3),K=new Float32Array(v9*3),L9=new Float32Array(v9),J=new Uint16Array(v9*4),W=new Float32Array(v9*4)
  S.forEach((v,i)=>{const l=hypot(...de[i])||1,m=v.n.map((x,k)=>mix(x,de[i][k]/l,v.d)),e=hypot(...m)||1,Q=[...v.w].sort((x,y)=>y[1]-x[1]).slice(0,4),s=Q.reduce((x,q)=>x+q[1],0)||1;P.set(v.p,i*3);N.set(m.map(x=>x/e),i*3);K.fill(v.c,i*3,i*3+3);L9[i]=v.l;Q.forEach(([j,p],k)=>{J[i*4+k]=j;W[i*4+k]=p/s})})
  R=new T.BufferGeometry();const set=(k,a,n)=>R.setAttribute(k,new T.BufferAttribute(a,n));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',L9,1);set('skinIndex',J,4);set('skinWeight',W,4);R.setIndex(new T.BufferAttribute(v9>65535?new Uint32Array(I):new Uint16Array(I),1));R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 C.chausse=(lod,g,sous)=>{const cle='chausse'+(lod?1:0)+(g?'g':'')+(sous?'s':'');let R=demis9.get(cle);if(R)return R
  const B=sous&&C.forme('sous-jambe',lod,g)||C.forme('jambe',lod,g),A=B.attributes,n=A.position.count,P=A.position.array.slice(),I=B.index.array,bas=C.hanche[1]-2*LJ,lieux=new Map(),de=new Uint32Array(n),L9=[];let sol=9
  for(let i=0;i<n;i++){const k=[0,1,2].map(c=>Math.round(P[i*3+c]*4e3)).join();let j=lieux.get(k);if(j===undefined){lieux.set(k,j=L9.length);L9.push({p:[P[i*3],P[i*3+1],P[i*3+2]],n:[0,0,0],v:new Set()});sol=min(sol,P[i*3+1])}de[i]=j}
  for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=de[I[i+k]],b=de[I[i+(k+1)%3]];if(a!==b){L9[a].v.add(b);L9[b].v.add(a)}}
  const normales=()=>{for(const v of L9)v.n=[0,0,0];for(let i=0;i<I.length;i+=3){const [a,b,c]=[0,1,2].map(k=>L9[de[I[i+k]]]),u=b.p.map((x,k)=>x-a.p[k]),w=c.p.map((x,k)=>x-a.p[k]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];for(const v of [a,b,c])for(let k=0;k<3;k++)v.n[k]+=N[k]}for(const v of L9){const l=hypot(...v.n)||1;v.n=v.n.map(x=>x/l)}}
  const pied=L9.map(v=>lisse9(bas+.035,bas-.025,v.p[1]));for(let t9=0;t9<(lod?7:18);t9++){const Q=L9.map((v,i)=>{const w=.6*pied[i],c=v.v.size;if(w<.01||!c)return v.p;const m=[0,0,0];for(const j of v.v)for(let k=0;k<3;k++)m[k]+=L9[j].p[k]/c;return v.p.map((x,k)=>mix(x,m[k],w))});Q.forEach((q,i)=>L9[i].p=q)}
  normales();L9.forEach((v,i)=>{const d=mix(.0075,.0185,pied[i])+.0045*lisse9(bas+.075,bas+.085,v.p[1])*lisse9(bas+.13,bas+.10,v.p[1]);v.p=v.p.map((x,k)=>x+v.n[k]*d);if(pied[i]>.4)v.p[1]=max(sol-.004,v.n[1]<-.45?mix(v.p[1],sol-.004,lisse9(-.45,-.8,v.n[1])):v.p[1])});normales()
  const N=new Float32Array(n*3),K=new Float32Array(n*3);for(let i=0;i<n;i++){const v=L9[de[i]];P.set(v.p,i*3);N.set(v.n,i*3);K.fill(min(1,A.color.array[i*3+1]*1.04),i*3,i*3+3)}
  R=new T.BufferGeometry();const set=(k,a,s)=>R.setAttribute(k,new T.BufferAttribute(a,s));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',new Float32Array(n).fill(-2),1);R.setAttribute('skinIndex',A.skinIndex);R.setAttribute('skinWeight',A.skinWeight);R.setIndex(B.index);R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 function batir(L){
  for(const q of L)if(q.nom==='torse')adoucir9(q)
  for(const q of L)if(q.nom!=='braies')for(let i=0;i<q.K.length;i+=3){const e=q.nom==='jambe'?1:ombre9(q.P[i],q.P[i+1],q.P[i+2],q.N[i],q.N[i+1],q.N[i+2]);for(let c=0;c<3;c++)q.K[i+c]*=.962*mix([.72,.54,.49][c],1,e);if(q.nom!=='jambe')nuque9(q,i)}
  for(const q of L)for(const g of q.nom==='bras'||q.nom==='jambe'?[false,true]:[false]){
   const v=q.P.length/3,P=q.P.slice(),N=q.N.slice(),I=q.I.slice(),G=new T.BufferGeometry(),set=(k,a,s)=>G.setAttribute(k,new T.BufferAttribute(a,s));if(g){for(let i=0;i<v;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
   set('position',P,3);set('normal',N,3);set('color',q.K,3)
   if(q.nom==='braies'){const T9=new Float32Array(v),K=new Float32Array(v*3);for(let i=0;i<v;i++){T9[i]=q.K[i*3+1]>.5?1:0;K.fill(q.K[i*3],i*3,i*3+3)}set('color',K,3);set('lin9',T9,1)}
   else set('part10',new Float32Array(v).fill(q.nom==='torse'?0:(q.nom==='bras'?6:14)-(g?1:0)),1)
   if(q.J){const J=new Uint16Array(v*4),de=q.nom==='braies'?[BASSIN,rang(13),rang(9),rang(13,true),rang(9,true),rang(10),rang(10,true)]:null;for(let i=0;i<v*4;i++)J[i]=q.W[i]?de?de[q.J[i]]:rang(q.J[i],g):0;set('skinIndex',J,4);set('skinWeight',q.W,4)}
   const U=Uf[1],bas=i=>q.nom==='bras'?((q.P[i*3]-C.epaule[0])*U.x+(q.P[i*3+1]-C.epaule[1])*U.y)/LB:(C.hanche[1]-q.P[i*3+1])/LJ
   const ranger=(G,I)=>{if(q.nom==='bras'||q.nom==='jambe'){const a=[],b=[];for(let i=0;i<I.length;i+=3)(bas(I[i])+bas(I[i+1])+bas(I[i+2])>3.06?b:a).push(I[i],I[i+1],I[i+2]);I=Uint16Array.from(a.concat(b));G.addGroup(0,a.length,0);G.addGroup(a.length,b.length,1)}G.setIndex(new T.BufferAttribute(I,1))}
   ranger(G,I);G.computeBoundingSphere();C.geo.set(cleDe(q.nom,q.lod,g),G)
   if(q.vus<I.length/3){const S=new T.BufferGeometry();for(const k in G.attributes)S.setAttribute(k,G.attributes[k]);ranger(S,I.slice(0,q.vus*3));S.boundingSphere=G.boundingSphere;C.geo.set(cleDe('sous-'+q.nom,q.lod,g),S)}
  }
 }
 const poser=(M,q,p)=>M.compose(p,q,un),selon=(M,a,b,pole,at,raide,p)=>{cadre.scale.set(1,1,1);frame3(cadre,a,b,pole,at,raide);if(p)cadre.position.copy(p);cadre.updateMatrix();return M.copy(cadre.matrix)}
 const tw=new T.Quaternion()
 C.osBras=(B,f,A,E,Q,pole,poing)=>{
  v5.copy(E).sub(A).normalize();q1.setFromUnitVectors(Uf[f<0?0:1],v5);poser(B[2],q1,A);poser(B[1],q2.copy(q0).slerp(q1,.5),A)
  selon(B[3],A,E,pole);selon(B[4],A,Q,pole,.5,true,E);selon(B[5],E,Q,pole);q2.copy(cadre.quaternion)
  q3.copy(q2).invert().multiply(poing);const w=2*atan2(q3.y,q3.w)-f*TOR,d=w-tau*Math.round(w/tau)
  for(let k=1;k<3;k++){m1.makeRotationFromQuaternion(tw.setFromAxisAngle(Y0,d*k/3));B[5+k].multiplyMatrices(B[5],m1)}
  poser(B[8],poing,Q)
 }
 C.longueur=d=>max(mix(LJ,.34,ease((.52-d)/.12)),d/2/cos((mix(24,16,ease((d-.6)/.15)))*PI/360))
 const droit9=(qP,axe)=>{v3.set(0,-1,0).applyQuaternion(qP);v4.set(0,0,-1).applyQuaternion(qP).applyQuaternion(tw.setFromUnitVectors(v3,axe));const w=atan2(v3.crossVectors(v4,v6).dot(axe),v4.dot(v6)),a=abs(w),l=50*PI/180;if(a>l)v6.copy(v4).applyAxisAngle(axe,Math.sign(w)*l*(PI-a)/(PI-l))}
 C.osJambe=(B,H,K,A,qP,fer,cote=1)=>{
  v5.copy(A).sub(H);const d2=v5.lengthSq(),d=sqrt(d2);v6.copy(H).add(A).multiplyScalar(-.5).add(K);v6.addScaledVector(v5,-v6.dot(v5)/max(d2,1e-6));if(v6.lengthSq()<1e-6)v6.set(0,0,-1).addScaledVector(v5,v5.z/max(d2,1e-6));v6.normalize();if(qP&&!fer)droit9(qP,v2.copy(v5).divideScalar(d||1))
  if(cote&&qP&&!fer&&d<.50){v2.set(cote*.46,.50,-1).applyQuaternion(qP);v2.addScaledVector(v5,-v2.dot(v5)/max(d2,1e-6));if(v2.lengthSq()>1e-4)v6.lerp(v2.normalize(),ease(clamp((.50-d)/.15))).normalize()}
  const l=fer?.34:C.longueur(d),g=v4.copy(H).add(A).multiplyScalar(.5).addScaledVector(v6,sqrt(max(4e-4,l*l-d2/4)));v3.copy(v6)
  selon(B[9],H,g,v3);const Q=cadre.quaternion.clone();selon(B[10],H,A,v3,.5,true,g);selon(B[11],g,A,v3);return {g:g.clone(),q:Q}
 }
 const repos=Array.from({length:C.os},()=>new T.Matrix4())
 {
  const c=cos(TOR),s=sin(TOR)
  for(const f of [1,-1]){
   const B=repos.slice(f>0?0:13);if(f<0)B[0]=repos[0];const U=Uf[f<0?0:1],A=V(f*C.epaule[0],C.epaule[1],0),E=A.clone().addScaledVector(U,LB),Q=A.clone().addScaledVector(U,2*LB)
   const n=V(cos(A40),sin(A40),0),x=n.clone().multiplyScalar(-c).add(V(0,0,s)),y=V(-sin(A40),cos(A40),0),z=n.clone().multiplyScalar(-s).add(V(0,0,-c));if(f<0){x.y*=-1;x.z*=-1;y.x*=-1;z.x*=-1}
   C.osBras(B,f,A,E,Q,V(0,0,1),new T.Quaternion().setFromRotationMatrix(m1.makeBasis(x,y,z)))
   const H=V(f*C.hanche[0],C.hanche[1],0),K=V(H.x,H.y-LJ,0),P=V(H.x,H.y-2*LJ,0);selon(B[9],H,K,V(0,0,-1));selon(B[10],H,P,V(0,0,-1),.5,true,K);selon(B[11],K,P,V(0,0,-1));B[12].makeTranslation(P.x,P.y,P.z);B[13].makeTranslation(H.x,H.y,0)
  }
 }
 const inverses=repos.map(m=>m.clone().invert())
 class Squelette extends T.Skeleton{constructor(p){super(Array.from({length:C.os},()=>new T.Object3D()),inverses);this.p=p}update(){C.suivre(this.p,this);super.update()}}
 const L1=Array.from({length:14},()=>new T.Matrix4())
 C.suivre=(p,sq=p.corps9.sq,droit)=>{
  const B=sq.bones,MB=p.body.matrixWorld;B[0].matrixWorld.copy(MB)
  for(const o of p.hands){
   const b=o.f<0?13:0,A=o.shoulder.position,E=v1.copy(o.elbow.position),Q=v2.copy(o.hand.position);let P=o.b.fist.quaternion
   if(o.perdu){v3.copy(Q).sub(A).normalize();E.copy(A).addScaledVector(v3,LB);Q.copy(A).addScaledVector(v3,2*LB);v3.set(o.f*.2,-.2,.9)}
   else{v3.copy(A).add(Q).multiplyScalar(-.5).add(E);if(v3.lengthSq()<4e-4){v4.copy(Q).sub(A).normalize();v3.set(o.f*.54,-.84,.77).addScaledVector(v4,-v3.dot(v4))}}
   C.osBras(L1,o.f,A,E,Q,v3.clone(),P);for(let i=1;i<9;i++)B[b+i].matrixWorld.multiplyMatrices(MB,L1[i])
   if(o.perdu&&o.cap?.y9!==undefined)calerCoupe(o.cap,B[b+3].matrixWorld,inverses[b+3],'bras',o.f<0)
  }
  const H9=C.h9??=[V(),V()],e=MB.elements,s9=hypot(e[0],e[1],e[2]);v3.set(0,0,0)
  for(const l of p.legs){const h=l.thigh,M=l.leg.matrixWorld;H9[l.f<0?1:0].set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position).applyMatrix4(M);v3.x+=M.elements[4];v3.y+=M.elements[5];v3.z+=M.elements[6]}
  q1.setFromRotationMatrix(m1.extractRotation(MB));v4.setFromMatrixColumn(MB,1).normalize().lerp(v3.normalize(),.35).normalize()
  v5.subVectors(H9[0],H9[1]).normalize();v6.setFromMatrixColumn(MB,0).normalize();{const w=Math.acos(clamp(v5.dot(v6),-1,1)),l=35*PI/180;if(w>2)v5.copy(v6);else if(w>l)v5.lerp(v6,(w-l)*.5/w).normalize()}
  v5.addScaledVector(v4,-v5.dot(v4)).normalize();v6.crossVectors(v5,v4);q2.setFromRotationMatrix(m1.makeBasis(v5,v4,v6))
  v1.addVectors(H9[0],H9[1]).multiplyScalar(.5);v2.set(0,C.hanche[1],0).applyMatrix4(MB);v3.subVectors(v1,v2);v3.addScaledVector(v4,-.5*v3.dot(v4))
  v2.add(v3);un9.setScalar(s9);B[BASSIN].matrixWorld.compose(v1.set(0,-C.hanche[1]*s9,0).applyQuaternion(q2).add(v2),q2,un9)
  q3.copy(q1).slerp(q2,.5);v1.set(0,.27,0).applyMatrix4(MB);v2.set(0,.27,0).applyMatrix4(B[BASSIN].matrixWorld);v1.lerp(v2,.5);B[TAILLE].matrixWorld.compose(v1.add(v2.set(0,-.27*s9,0).applyQuaternion(q3)),q3,un9)
  if(droit||!vetu(p)){B[BASSIN].matrixWorld.copy(MB);if(droit)q2.setFromRotationMatrix(m1.extractRotation(B[BASSIN].matrixWorld.multiply(droit)));else q2.copy(q1);B[TAILLE].matrixWorld.copy(B[BASSIN].matrixWorld)}
  if(p.tronc10?.bassin){B[BASSIN].matrixWorld.copy(p.tronc10.bassin.M);B[TAILLE].matrixWorld.copy(p.tronc10.bassin.M);q2.setFromRotationMatrix(m1.extractRotation(p.tronc10.bassin.M))}
  const MP=B[BASSIN].matrixWorld;mp9.copy(MP).invert();q4.copy(q2)
  if(p.sheath.visible&&vetu(p)){p.sheath.matrixWorld.multiplyMatrices(MP,p.sheath.matrix);for(const m of p.sheath.children)m.matrixWorld.multiplyMatrices(p.sheath.matrixWorld,m.matrix)}
  for(const l of p.legs){
   const b=l.f<0?13:0,ML=l.leg.matrixWorld,h=l.thigh;v1.set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position);if(l.perdu){v2.set(0,LJ,0).applyQuaternion(h.quaternion);k9.addVectors(v1,v2);a9.addVectors(k9,v2)}else{k9.copy(l.knee.position);a9.copy(l.foot.position)}
   const r=C.osJambe(L1,v1,k9,a9,qp9.setFromRotationMatrix(m1.extractRotation(ML)).invert().multiply(q4),p.outfit==='armure'&&!l.nu,p.k?0:l.f);for(let i=9;i<12;i++)B[b+i].matrixWorld.multiplyMatrices(ML,L1[i]);B[b+12].matrixWorld.copy(l.foot.matrixWorld)
   m3.multiplyMatrices(mp9,ML);v2.copy(v1).applyMatrix4(m3).lerp(v3.set(l.f*C.hanche[0],C.hanche[1],0),.5);q1.setFromRotationMatrix(m1.extractRotation(m3)).multiply(r.q);B[b+13].matrixWorld.multiplyMatrices(MP,poser(m1,q2.copy(q0).slerp(q1,.5),v2))
   if(l.perdu&&l.cap?.y9!==undefined)calerCoupe(l.cap,B[b+9].matrixWorld,inverses[b+9],'jambe',l.f<0)
  }
 }
 const plier10=(G,S)=>{
  const A=G.attributes,n=A.position.count,P=new Float32Array(n*3),N=new Float32Array(n*3),J=A.skinIndex.array,W=A.skinWeight.array
  for(let i=0;i<n;i++){v1.fromBufferAttribute(A.position,i);v2.fromBufferAttribute(A.normal,i);let x=0,y=0,z=0,a=0,b=0,c=0;for(let k=0;k<4;k++){const w=W[i*4+k];if(!w)continue;const e=S[J[i*4+k]].elements;x+=w*(e[0]*v1.x+e[4]*v1.y+e[8]*v1.z+e[12]);y+=w*(e[1]*v1.x+e[5]*v1.y+e[9]*v1.z+e[13]);z+=w*(e[2]*v1.x+e[6]*v1.y+e[10]*v1.z+e[14]);a+=w*(e[0]*v2.x+e[4]*v2.y+e[8]*v2.z);b+=w*(e[1]*v2.x+e[5]*v2.y+e[9]*v2.z);c+=w*(e[2]*v2.x+e[6]*v2.y+e[10]*v2.z)}
   const s=1/(hypot(a,b,c)||1);P.set([x,y,z],i*3);N.set([a*s,b*s,c*s],i*3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));for(const k of ['color','part10','lin9'])if(A[k])g.setAttribute(k,A[k]);g.setIndex(G.index);g.computeBoundingSphere();return g
 }
 const peaux9=(p,M,droit)=>{p.root.updateMatrixWorld(true);const sq=p.corps9.sq;C.suivre(p,sq,droit);return sq.bones.map((o,i)=>new T.Matrix4().multiplyMatrices(o.matrixWorld,inverses[i]).premultiply(M))}
 C.statue=(p,M,droit)=>{const S=peaux9(p,M,droit),L=[];for(const m of [p.corps9.jambes[0],p.corps9.jambes[1],p.corps9.braies])if(m.visible&&(m!==p.corps9.braies||vetu(p)))L.push([plier10(m.geometry,S),m.material]);return L}
 const zone9={bras:[1,2,3],avant:[4,5,6,7,8],cuisse:[9,13],mollet:[10,11,12]}
 C.toucher=(p,nom,g,P,D,q)=>{
  const Z=zone9[nom];if(!Z||!p.corps9)return null;p.root.updateMatrixWorld(true);C.suivre(p);const G=C.forme(nom==='bras'||nom==='avant'?'bras':'jambe',p.light,g),b=g?13:0,os=b+(nom==='bras'?3:nom==='avant'?5:nom==='cuisse'?9:11),S=m1.multiplyMatrices(p.corps9.sq.bones[os].matrixWorld,inverses[os]).invert()
  v1.copy(P).applyMatrix4(S);q.setFromRotationMatrix(m2.extractRotation(S));v2.copy(D).applyQuaternion(q);const A=G.attributes.position,N=G.attributes.normal,J=G.attributes.skinIndex,W=G.attributes.skinWeight;let k=-1,s0=99
  for(let i=0;i<A.count;i++){let w=0,j=0;for(let c=0;c<4;c++){const x=W.array[i*4+c];if(x>w){w=x;j=J.array[i*4+c]}}if(!Z.includes(j-b))continue;const x=A.getX(i)-v1.x,y=A.getY(i)-v1.y,z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0);if(s<s0){s0=s;k=i}}
  return k<0?null:{x:A.getX(k),y:A.getY(k),z:A.getZ(k),nx:N.getX(k),ny:N.getY(k),nz:N.getZ(k)}
 }
 C.partie=(nom,g)=>nom==='torse'?0:(nom==='bras'||nom==='avant'?6:14)-(g?1:0)
 const versMembre=(nom,g)=>{const f=g?-1:1;return (nom==='bras'?new T.Matrix4().makeBasis(V(-cos(A40),-f*sin(A40),0),V(f*sin(A40),-cos(A40),0),V(0,0,f)).setPosition(f*C.epaule[0],C.epaule[1],0):new T.Matrix4().makeBasis(V(-1,0,0),V(0,-1,0),V(0,0,1)).setPosition(f*C.hanche[0],C.hanche[1],0))}
 const coupe9={bras:.55*LB,jambe:.90*LJ},tailles=new Map()
 const passer=(g,M)=>{const c=g.clone();c.applyMatrix4(M);return c}
 function moignon9(nom,g,lod,couleur,sous=false){
  const cle=nom+(g?'-':'')+(lod?'~':'')+(sous?'s':'')+couleur;let o=tailles.get(cle);if(o)return o
  const M=versMembre(nom,g),q=saignee.trancher(passer(sous&&C.forme('sous-'+nom,lod,g)||C.forme(nom,lod,g),M.clone().invert()),coupe9[nom],1),y0=coupe9[nom],P=q.g.attributes.position,K=q.g.attributes.color,s=new T.Color(couleur),r=new T.Color(0x9a1019),B=[r.r/max(.004,s.r),r.g/max(.004,s.g),r.b/max(.004,s.b)]
  for(let i=0;i<P.count;i++){const a=atan2(P.getX(i),P.getZ(i)),k=clamp((P.getY(i)-(y0-.035-.04*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4))))/.014)*.95;if(k)K.setXYZ(i,mix(K.getX(i),B[0],k),mix(K.getY(i),B[1],k),mix(K.getZ(i),B[2],k))}
  o={g:passer(q.g,M),coupe:saignee.coupe(q.moyen,couleur,{bord:q.bord,cle:'n'+cle})};o.g.clearGroups();if(tailles.size>24)tailles.clear();tailles.set(cle,o);return o
 }
 function calerCoupe(cap,W,inv,nom,g){m1.multiplyMatrices(W,inv).multiply(m2.copy(versMembre(nom,g)).multiply(m3.makeTranslation(0,coupe9[nom],0)));cap.matrixWorld.copy(m1);for(const m of cap.children)m.matrixWorld.multiplyMatrices(cap.matrixWorld,m.matrix)}
 const nus9=new WeakMap()
 C.panoplie=g=>{
  let o=nus9.get(g);if(o)return o
  const A=g.attributes,I=g.index.array,J=A.skinIndex,D=A.dye,rg=n=>joints.indexOf(n),peau=i=>D.getX(i)>15.5&&D.getX(i)<16.5,cotes=['R','L'].map(c=>{const u=rg('upper'+c);for(let i=0;i<I.length;i+=3)if(J.getX(I[i])===u&&peau(I[i]))return true;return false})
  o={g,cotes};nus9.set(g,o);if(!cotes[0]&&!cotes[1])return o
  const P=Array.from(A.position.array),N=Array.from(A.normal.array),K=Array.from(D.array),R9=Array.from(J.array),W=Array.from(A.skinWeight.array);let X=Array.from(I)
  cotes.forEach((nu,gauche)=>{
   if(!nu)return;const c=gauche?'L':'R',f=gauche?-1:1,[ep,ha,co,av,po]=['shoulder','upper','elbow','fore','fist'].map(n=>rg(n+c)),vieux=[],bouge=new Set(),X2=[]
   for(let i=0;i<X.length;i+=3){const j=J.getX(X[i]);if(peau(X[i])&&(j===ha||j===co||j===av||j===po)){if(j===av)vieux.push(X[i],X[i+1],X[i+2]);continue}if(j===ep&&Math.round(D.getX(X[i]))===hue.leather)continue;if(j===av)for(let k=0;k<3;k++)bouge.add(X[i+k]);X2.push(X[i],X[i+1],X[i+2])}
   X=X2
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=gauche?13:0,At=V(f*C.epaule[0],C.epaule[1],0),E=At.clone().addScaledVector(V(f*.35,-.92,.15).normalize(),LB),Q=E.clone().addScaledVector(V(f*.1,-.75,-.65).normalize(),LB),pole=E.clone().addScaledVector(At,-.5).addScaledVector(Q,-.5)
   cadre.scale.set(1,1,1);frame3(cadre,E,Q,pole);C.osBras(L,f,At,E,Q,pole.clone(),cadre.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(Y0,f*TOR)));for(let i=1;i<9;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i])
   const G=plier10(C.forme('bras',0,!!gauche),S),vers=(a9,b9)=>{const M=selon(new T.Matrix4(),a9,b9,pole).invert(),B=G.attributes.position,Z=[];for(let i=0;i<B.count;i++)Z.push(V().fromBufferAttribute(B,i).applyMatrix4(M));return Z}
   const rayons=(Z,m)=>y=>{let r9=0;for(const p of Z)if(abs(p.y-y)<.02){const q=hypot(p.x,p.z);if(q<m)r9=max(r9,q)}return r9||.09},neuf=rayons(vers(E,Q),.13),ancien=rayons(vieux.map(i=>V(P[i*3],P[i*3+1],P[i*3+2])),.2)
   for(const i of bouge){const y=P[i*3+1],q=hypot(P[i*3],P[i*3+2])||1e-4,y2=mix(-.048,.080,clamp((y+.13)/.2)),k=(neuf(max(y2,-.026))+.0035+clamp(q-ancien(y),0,.018))/q;P[i*3]*=k;P[i*3+1]=y2;P[i*3+2]*=k}
   const Zh=vers(At,E),ix=G.index.array,ray=new T.Ray(),t9=V(),n0=P.length/3,NB=22,coupe=[[-.019,.0015],[-.017,.0070],[0,.0095],[.017,.0070],[.019,.0015]],F=[];for(let i=0;i<ix.length;i+=3){const q=[Zh[ix[i]],Zh[ix[i+1]],Zh[ix[i+2]]];if(q.some(p=>p.y>-.15&&p.y<.02))F.push(q)}
   const sur=(y,h)=>{ray.origin.set(0,y,0);ray.direction.set(sin(h),0,cos(h));let m=9;for(const q of F){const p=ray.intersectTriangle(q[0],q[1],q[2],false,t9);if(p)m=min(m,max(.05,hypot(p.x,p.z)))}return min(m,.105)}
   for(let i=0;i<=NB;i++){const h=i/NB*tau;for(const [dy,e] of coupe){const y=-.084+.009*sin(h+.6)+dy,q=sur(y,h)+e;P.push(q*sin(h),y,q*cos(h));N.push(sin(h),dy*22,cos(h));K.push(hue.leather,.92-abs(dy)*9,0);R9.push(ha,0,0,0);W.push(1,0,0,0)}}
   for(let i=0;i<NB;i++)for(let k=0;k<coupe.length-1;k++){const u=n0+i*coupe.length+k,w=u+coupe.length;X.push(u,w,u+1,w,w+1,u+1)}
   for(let i=n0;i<P.length/3;i++){const l=1/hypot(N[i*3],N[i*3+1],N[i*3+2]);for(let k=0;k<3;k++)N[i*3+k]*=l}
  })
  const G9=new T.BufferGeometry(),set=(k,a9,n)=>G9.setAttribute(k,new T.BufferAttribute(a9,n));set('position',new Float32Array(P),3);set('normal',new Float32Array(N),3);set('dye',new Float32Array(K),3);set('skinIndex',new Uint16Array(R9),4);set('skinWeight',new Float32Array(W),4);G9.setIndex(new T.BufferAttribute(P.length/3>65535?new Uint32Array(X):new Uint16Array(X),1));Object.assign(G9.userData,g.userData,{pleine9:g});if(g.boundingSphere)G9.boundingSphere=g.boundingSphere;o.g=G9;nus9.set(G9,o);return o
 }
 const denuder9=p=>{if(!p.corps9||!p.suit?.isSkinnedMesh)return;const q=C.panoplie(p.suit.geometry.userData.pleine9||p.suit.geometry);p.corps9.nus=q.cotes;if(p.suit.geometry!==q.g)p.suit.geometry=q.g}
 {const c0=couper;couper=function(p){c0(p);denuder9(p)}}
 const muet9=new T.Layers();muet9.mask=0;muet9.muet=true;for(const k of ['set','enable','enableAll','toggle'])muet9[k]=()=>{};muet9.test=()=>false
 const cacher=m=>{m.layers=muet9},torse9=C.torse=p=>{if(!p.corps9)return;const t0=p.shorts.children[0];if(!p.tronc10)cacher(t0);else if(t0.layers.muet)t0.layers=new T.Layers();if(!p.tronc10)t0.geometry=C.forme('torse',p.corps9.lod)}
 const calme=new T.Sphere(V(0,.95,0),1.9)
 function monter(p){
  if(p.corps9||!p.chair||!C.pret)return;const lod=p.light?1:0,sq=new Squelette(p),fil=(nom,voir,forme,matiere)=>{
   const m=new T.SkinnedMesh(C.forme(nom,lod),p.skinMat);m.bind(sq,new T.Matrix4());m.boundingSphere=calme;m.castShadow=true;m.name=nom
   Object.defineProperty(m,'visible',{get:voir,set(v){if(this!==m)Object.defineProperty(this,'visible',{value:v,writable:true})}});Object.defineProperty(m,'geometry',{get:forme,set(){}});Object.defineProperty(m,'material',{get:matiere,set(){}});p.root.add(m);return m}
  const K=p.corps9={sq,lod},t0=p.shorts.children,membre=(o,nom)=>{const g=o.f<0,a=nom==='bras'?1:0,bande=nom==='bras'?2:1,plein=C.forme(nom,lod,g),sous=C.forme('sous-'+nom,lod,g)||plein,deux=[];for(const m of o.skin)cacher(m)
   return fil(nom,()=>o.skin[a].visible||nom==='bras'&&!!K.nus?.[g?1:0]&&p.outfit==='armure'&&!o.perdu,()=>o.perdu?moignon9(nom,g,lod,p.skinMat.color.getHex(),vetu(p)).g:o.chausse13?C.chausse(lod,g,vetu(p)):o.decouvert?C.entre(lod,g,o.decouvert):vetu(p)?sous:plein,()=>{if(o.chausse13&&!o.perdu&&K.braies)return K.braies.material;const s=o.skin[a].material;if(!o.bande)return s;deux[0]=s;deux[1]=o.skin[bande].material;return deux})}
  K.bras=p.hands.map(o=>membre(o,'bras'));K.jambes=p.legs.map(o=>membre(o,'jambe'));t0[0].name='torse';K.torse=fil('torse',()=>!p.tronc10&&p.shorts.visible&&t0[0].visible,()=>p.chemise9?.visible?nippes.gorge(lod):C.forme(vetu(p)?'sous-torse':'torse',lod),()=>t0[0].material);torse9(p);cacher(t0[1]);cacher(p.bare);for(const m of t0.slice(2))cacher(m)
  const lin=C.lin(p);K.braies=fil('braies',()=>(p.tronc10?!!p.tronc10.bassin&&p.tronc10.vus[1]&&(p.outfit!=='armure'||p.legs.some(l=>l.nu||l.perdu)):p.shorts.visible)&&vetu(p)!==false,()=>{const [g,d]=p.legs.map(l=>p.outfit==='armure'&&!l.nu&&!l.perdu);return g||d?C.retroussees(lod,d,g):C.forme('braies',lod)},()=>lin)
 }
 C.lin=p=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,specular:0x0c0a07,shininess:6,side:T.DoubleSide}),pal=p.cloak?.userData.palette[hue.cloth]||new T.Vector4(.1,.2,.6,0),sali=p.cloak?.userData.scars.sali||{value:new T.Vector2()};m.customProgramCacheKey=()=>'lin9'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{camp9:{value:pal},sali9:sali})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float lin9;varying float vLin;varying vec3 vToile;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLin=lin9;vToile=position;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying float vLin;varying vec3 vToile;uniform vec4 camp9;uniform vec2 sali9;float tisse=0.,relief9=0.;
    // Un pli doux et vertical : son angle autour de la taille (0 devant), sa largeur, là où il s'éteint. Il tombe de la ceinture.
    float pli9(float a,float l,float y,vec3 P){float d=(atan(P.x,-P.z)-a)*.30/l;return exp(-d*d)*smoothstep(y,y+.13,P.y);}
    float brun9(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {vec3 P=vToile;float a=atan(P.x,-P.z)*.30,px=length(fwidth(P)),net=smoothstep(.0028,.0009,px);vec2 f=vec2(a,P.y)*1050.;tisse=(sin(f.x)*.5+.5)*(sin(f.y)*.5+.5)*net;float n=brun9(P*17.),g=brun9(P*61.);
     // Jamais de pli au milieu, ni devant ni derrière ; aucun ne descend jusqu'à la fourche.
     float q=pli9(.47,.021,.0,P)+.8*pli9(.92,.026,.03,P)+pli9(-.43,.023,.01,P)+.9*pli9(-.96,.024,-.01,P)+.9*pli9(1.44,.028,.0,P)+pli9(-1.52,.026,.02,P)+.5*pli9(2.02,.025,.02,P)+.4*pli9(2.46,.022,.04,P)+.5*pli9(-2.08,.026,.01,P)+.4*pli9(-2.52,.023,.04,P);q*=1.-smoothstep(.4,.6,vLin);relief9=.0098*q;
     // L'ourlet cousu : un point de fil tous les treize millimètres, à deux centimètres du bord ; de loin il se fond.
     float c=P.y-(${C.ourlet.toFixed(3)}),fil=atan(abs(P.x)-.2205,-P.z)*.145/.013,point=smoothstep(.0021,.0009,abs(c-.0185))*smoothstep(.34,.22,abs(fract(fil)-.5))*smoothstep(.0036,.0014,px)*step(vLin,.5)*step(-1.5,vLin);relief9-=.0006*point;
     vec3 lin=mix(vec3(.745,.650,.480),vec3(.790,.700,.530),n)*(.96+.07*g)*(1.-.10*net+.2*tisse)*(1.02-.09*q)*mix(vec3(1.),vec3(.62,.52,.40),point),bande=camp9.rgb*(.86+.26*n)*(1.-.12*net+.24*tisse);vec3 toile9=mix(lin,bande,smoothstep(.4,.6,vLin));
     if(vLin<-1.5){ // les chausses : une laine à côtes, une jarretière à la couleur de la cape, une pièce au genou droit ; les souliers, leur revers et leur semelle
       float h=atan((abs(P.x)-.222)*sign(P.x),-P.z),cote=.5+.5*sin(h*30.),y=P.y,b=-.497+.007*sin(h*2.+.7),loin=smoothstep(.0085,.0030,px);
       toile9=mix(vec3(.215,.136,.074),vec3(.285,.186,.104),n)*(.93+.12*g)*(1.-.10*net+.2*tisse)*(1.-.16*loin*(1.-cote));
       float G=smoothstep(.0135,.0118,abs(y+.350+.004*sin(h*2.+2.)));toile9=mix(toile9,bande*(1.-.25*smoothstep(.006,.0125,abs(y+.350))),G);
       vec2 q=vec2((P.x-.226)*1.03,y+.262);float dans=step(0.,-P.z)*step(0.,P.x)*smoothstep(.0405,.0390,max(abs(q.x+.10*q.y)*1.06,abs(q.y-.08*q.x))),bout=smoothstep(.0325,.0340,max(abs(q.x+.10*q.y)*1.06,abs(q.y-.08*q.x)))*step(.45,fract((abs(q.x)>abs(q.y)?q.y:q.x)*82.));
       toile9=mix(toile9,mix(vec3(.200,.215,.120),vec3(.070,.050,.030),bout*loin*.8)*(.9+.2*n),dans);
       float S=smoothstep(b+.0016,b-.0016,y),rev=smoothstep(b-.0245,b-.0215,y),sem=smoothstep(-.6865,-.6895,y);
       vec3 cuir=mix(vec3(.112,.055,.026),vec3(.165,.086,.040),brun9(P*19.))*(.88+.24*g);cuir=mix(cuir,cuir*vec3(1.75,1.62,1.45),rev);cuir*=1.-.45*smoothstep(.0022,.0006,abs(y-b+.0225))*loin;cuir=mix(cuir,vec3(.050,.030,.018),sem);
       toile9=mix(toile9,cuir,S);tisse*=1.-S;
       relief9+=(1.-S)*.0042*sin(y*235.+2.2*sin(h*1.6))*exp(-pow((y+.462)/.030,2.))+(1.-S)*.0030*sin(y*190.+1.5*h)*exp(-pow((y+.292)/.030,2.))*step(0.,P.z)+.0032*S*rev+.0016*G+.0012*dans;}
     diffuseColor.rgb*=toile9;
     if(sali9.x+sali9.y>.01){float k=smoothstep(.74-.42*sali9.y,1.-.34*sali9.y,brun9(P*8.+3.)*.6+n*.4)*min(1.,sali9.y*3.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.115,.052)*(.7+.6*g),k*.75);if(sali9.x>.01){ // le sang : de larges éclaboussures aux bords ronds, bues par la toile, et des gouttes autour
       vec3 Q=vec3(.8*P.x-.6*P.z,P.y,.6*P.x+.8*P.z);Q+=.034*(vec3(brun9(Q*19.+3.),brun9(Q*19.+17.),brun9(Q*19.+31.))-.5);float s=brun9(Q*9.+9.)*.78+brun9(Q*24.+2.)*.22,l=.84-.26*sali9.x,k=smoothstep(l,l+.045,s),bord=smoothstep(l-.05,l,s)*(1.-k);
       vec3 G=Q*21.,I=floor(G),F=fract(G)-.5;float z=fract(sin(dot(I,vec3(12.99,78.23,37.72)))*4375.5);if(z<.30*sali9.x){vec3 o=vec3(fract(z*97.),fract(z*57.),fract(z*31.))-.5;float r=.16+.20*fract(z*13.);k=max(k,smoothstep(r,r-.09,length(F-o*.5)));}
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.98,.55,.50),bord*.7);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.36,.014,.018),vec3(.20,.006,.010),smoothstep(l+.03,l+.16,s)),k*.93);}}
     if(!gl_FrontFacing)diffuseColor.rgb*=vLin<-.5?.94:.42;}`)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(!gl_FrontFacing&&vLin<-.5)normal=-normal;\n{vec2 dh=vec2(dFdx(tisse),dFdy(tisse))*.0007+vec2(dFdx(relief9),dFdy(relief9));vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}')}
  return m
 }
 C.moignon=moignon9
 {const i0=incarner;incarner=function(p){i0(p);monter(p);if(p.corps9)torse9(p)}}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.corps9)torse9(p);return r}}
 {const t0=tournerCorps;tournerCorps=function(p){if(!p.corps9)t0(p)}}
 {const c0=capOf;capOf=function(p,o,r){
  if(!p.corps9)return c0(p,o,r);const c=p.skinMat.color.getHex();if(o.cap&&o.cap.peau10===c)return o.cap;if(o.cap)o.cap.removeFromParent()
  const q=moignon9(o.leg?'jambe':'bras',o.f<0,p.corps9.lod,c),g=o.cap=group(o.leg||p.body),m=new T.Mesh(q.coupe,saignee.matiereCoupe);g.peau10=c;g.y9=g.y10=0;g.add(m);return g}}
 {const d0=dressLimb;dressLimb=function(p,z){d0(p,z);if(!p.corps9)return;const o=(z.startsWith('bras')?p.hands:p.legs)[z.endsWith('G')?0:1];for(const m of o.skin)if(m.entier10){m.geometry=m.entier10;m.entier10=null}}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,p.corps9?0:n)}}
 const envol=new Map()
 {const l0=limbMesh;limbMesh=function(p,z){
  if(!p.corps9)return l0(p,z);const nom=z.startsWith('bras')?'bras':'jambe',g=z.endsWith('G'),f=g?-1:1,c=p.skinMat.color.getHex(),cle=nom+(g?'-':'')+c;let q=envol.get(cle)
  if(!q){
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=g?13:0,h=nom==='bras'?.49:.47,A=V(0,h,0),y0=h-coupe9[nom]
   if(nom==='bras'){const E=V(0,h-LB,0),Q=E.clone().add(V(0,-cos(.62)*LB,-sin(.62)*LB));cadre.scale.set(1,1,1);frame3(cadre,E,Q,V(0,0,1));C.osBras(L,f,A,E,Q,V(0,.0,1),cadre.quaternion.clone().multiply(tw.clone().setFromAxisAngle(Y0,f*TOR)))}
   else{const K=V(0,h-LJ,0),P=K.clone().add(V(0,-cos(.55)*LJ,sin(.55)*LJ));selon(L[9],A,K,V(0,0,-1));selon(L[10],A,P,V(0,0,-1),.5,true,K);selon(L[11],K,P,V(0,0,-1));L[12].makeRotationX(-.75).setPosition(P);L[13].makeTranslation(0,h,0)}
   for(let i=1;i<14;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i]);const G=plier10(C.forme(nom,0,g),S),T9=saignee.trancher(G,y0,1),r=saignee.souder([[T9.g,new T.Matrix4()]],c,(x,y,z)=>{const a=atan2(x,z),e=y0-.03-.05*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-e)/.012)*.94})
   q={g:r,coupe:saignee.coupe(T9.moyen,c,{bord:T9.bord,cle:'v'+cle}),y:y0};if(envol.size>24)envol.clear();envol.set(cle,q)
  }
  const m=new T.Mesh(q.g,saignee.matiereChair),k=new T.Mesh(q.coupe,saignee.matiereCoupe);m.castShadow=true;k.position.y=q.y;m.add(k);return m}}
 C.poser=B=>{batir(C.lire(B));C.pret=true;const c0=chair;chair=function(nom,lod,g){return nom==='torse'?C.forme('torse',lod):c0(nom,lod,g)};for(const p of tousLesChevaliers())if(p.chair){incarner(p);denuder9(p)}}
 C.charger=async()=>{const r=await fetch('corps.txt?v=70');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);C.poser(await deplier(o.buffer))}
 if(typeof fetch==='function'&&typeof document.createElement==='function')C.charger().catch(()=>{})
}
//@@ mains.js
'use strict'
const mains27={on:true}
{
 const H=mains27,{hypot,sqrt,min,max,abs,sin,cos}=Math,lie=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25}
 const D9=H.doigts=[
  {b:[-.089,-.046,.003],e:-.27,L:[.068,.048,.040],r:[.0330,.0315,.0292,.0262]},
  {b:[-.030,-.058,.000],e:-.085,L:[.076,.053,.042],r:[.0338,.0322,.0298,.0266]},
  {b:[.030,-.054,.000],e:.105,L:[.070,.049,.040],r:[.0328,.0312,.0288,.0258]},
  {b:[.086,-.038,.004],e:.31,L:[.054,.038,.034],r:[.0300,.0284,.0264,.0238]}],P9=H.pouce={b:[-.060,.066,.020],d:[[-.80,-.52,.30],[-.66,-.72,.22],[-.60,-.79,.12]],L:[.066,.056,.046],r:[.0420,.0375,.0345,.0300]}
 const norme=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},plus=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
 const chaines=[...D9.map(o=>{const d=[sin(o.e),-cos(o.e),0],J=[o.b];for(const l of o.L)J.push(plus(J.at(-1),d,l));return {J,d:[d,d,d],r:o.r,n:[0,0,1]}}),(()=>{const J=[P9.b],d=P9.d.map(norme);P9.L.forEach((l,i)=>J.push(plus(J.at(-1),d[i],l)));return {J,d,r:P9.r,n:norme([.42,-.10,.90])}})()]
 H.chaines=chaines
 const cone=(x,y,z,A,B,ra,rb)=>{const bx=B[0]-A[0],by=B[1]-A[1],bz=B[2]-A[2],px=x-A[0],py=y-A[1],pz=z-A[2],u=min(1,max(0,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return hypot(px-bx*u,py-by*u,pz-bz*u)-(ra+(rb-ra)*u)},boule=(x,y,z,c,r,sx=1,sy=1,sz=1)=>{const a=(x-c[0])/sx,b=(y-c[1])/sy,d=(z-c[2])/sz,l=hypot(a,b,d);return (l-r)*min(sx,sy,sz)}
 const pas=(a,b,v)=>{const u=min(1,max(0,(v-a)/(b-a)));return u*u*(3-2*u)}
 const paume=(x,y,z)=>{
  const w=.052+.036*pas(.125,-.005,y),e=.020+.005*pas(-.05,.05,y),qx=abs(x)-w,qy=abs(y-.036)-.070,qz=abs(z+.002)-e,r=.029;let d=hypot(max(qx,0),max(qy,0),max(qz,0))+min(max(qx,qy,qz),0)-r
  d=lie(d,cone(x,y,z,[0,.085,-.002],[0,.138,-.002],.0660,.0735),.040)
  d=lie(d,boule(x,y,z,[-.050,.046,.030],.040,1,1.25,.86),.030);d=lie(d,boule(x,y,z,[.058,.036,.022],.036,.86,1.55,.88),.030)
  for(const o of D9)d=lie(d,boule(x,y,z,[o.b[0]*.98,o.b[1]+.010,-.012],.0285),.022)
  return -lie(-d,boule(x,y,z,[.006,-.004,.088],.046,1.25,1.35,1),.030)}
 const doigt=(x,y,z,c)=>{let d=9;for(let i=0;i<3;i++){const e=cone(x,y,z,c.J[i],c.J[i+1],c.r[i],c.r[i+1]);d=i?lie(d,e,.008):e}const J=c.J[3],D=c.d[2],n=c.n,b=c.r[3];return lie(d,boule(x,y,z,[J[0]-D[0]*.012+n[0]*.006,J[1]-D[1]*.012+n[1]*.006,J[2]-D[2]*.012+n[2]*.006],b*.98),.012)}
 const forme=H.forme=(x,y,z)=>{const p=paume(x,y,z);let d=p;for(let i=0;i<5;i++)d=min(d,lie(p,doigt(x,y,z,chaines[i]),i<4?.020:.034));return d}
 const LO=[-.250,-.292,-.098],HI=[.150,.222,.112],os=16,tenue=v=>min(1,max(0,v))
 function* mailler(h){
  const n=[0,1,2].map(i=>Math.ceil((HI[i]-LO[i])/h)+1),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz),at=(i,j,k)=>(k*ny+j)*nx+i,g=3,pres=h*g*1.05
  F.fill(1);const vu=new Uint8Array(nx*ny*nz),lire=(i,j,k)=>{const q=at(i,j,k);if(!vu[q]){vu[q]=1;F[q]=forme(LO[0]+i*h,LO[1]+j*h,LO[2]+k*h)}return F[q]}
  for(let k=0;k<nz;k+=g)for(let j=0;j<ny;j+=g){yield;for(let i=0;i<nx;i+=g){const c=forme(LO[0]+(i+g/2)*h,LO[1]+(j+g/2)*h,LO[2]+(k+g/2)*h);if(abs(c)>pres){if(c<0)for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++){const q=at(x,y,z);if(!vu[q])F[q]=-1}continue}for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++)lire(x,y,z)}}
  const P=[],I=[],ici=new Int32Array(nx*ny*nz).fill(-1),coin=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],arete=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]
  for(let k=0;k<nz-1;k++,yield)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let s=0;const V9=coin.map(([a,b,c],m)=>{const v=F[at(i+a,j+b,k+c)];if(v<0)s|=1<<m;return v});if(!s||s===255)continue;let x=0,y=0,z=0,c=0;for(const [a,b] of arete){if((s>>a&1)===(s>>b&1))continue;const u=V9[a]/(V9[a]-V9[b]);x+=coin[a][0]+(coin[b][0]-coin[a][0])*u;y+=coin[a][1]+(coin[b][1]-coin[a][1])*u;z+=coin[a][2]+(coin[b][2]-coin[a][2])*u;c++}
   ici[at(i,j,k)]=P.length/3;P.push(LO[0]+(i+x/c)*h,LO[1]+(j+y/c)*h,LO[2]+(k+z/c)*h)}
  const q4=(a,b,c,d,sens)=>{if(a<0||b<0||c<0||d<0)return;sens?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)}
  for(let k=1;k<nz-1;k++,k%6||(yield))for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=F[at(i,j,k)]<0;if(v!==F[at(i+1,j,k)]<0)q4(ici[at(i,j-1,k-1)],ici[at(i,j,k-1)],ici[at(i,j,k)],ici[at(i,j-1,k)],v);if(v!==F[at(i,j+1,k)]<0)q4(ici[at(i-1,j,k-1)],ici[at(i-1,j,k)],ici[at(i,j,k)],ici[at(i,j,k-1)],v);if(v!==F[at(i,j,k+1)]<0)q4(ici[at(i-1,j-1,k)],ici[at(i,j-1,k)],ici[at(i,j,k)],ici[at(i-1,j,k)],v)}
  const N=new Float32Array(P.length),e=.0016;for(let v=0;v<P.length;v+=3){if(v%360===0)yield;let x=P[v],y=P[v+1],z=P[v+2],a,b,c;for(let t9=0;t9<2;t9++){const d=forme(x,y,z);a=forme(x+e,y,z)-forme(x-e,y,z);b=forme(x,y+e,z)-forme(x,y-e,z);c=forme(x,y,z+e)-forme(x,y,z-e);const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;const k=max(-h*.6,min(h*.6,d));x-=a*k;y-=b*k;z-=c*k}P[v]=x;P[v+1]=y;P[v+2]=z;N[v]=a;N[v+1]=b;N[v+2]=c}
  return {P,N,I}}
 function ongles(m,J,W,K){const P=[...m.P],N=[...m.N],I=[...m.I],J9=[...J],W9=[...W],K9=[...K],nu=8,nv=6
  chaines.forEach((c,q)=>{const D=c.d[2],n=c.n.map(v=>-v),o=c.J[3],R9=c.r[3],k0=n[0]*D[0]+n[1]*D[1]+n[2]*D[2],up=norme(plus(n,D,-k0)),la=[up[1]*D[2]-up[2]*D[1],up[2]*D[0]-up[0]*D[2],up[0]*D[1]-up[1]*D[0]],d0=P.length/3
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv*2-1,w=sqrt(max(0,1-.50*v**4*(v>0?1.2:1)))*(1-.06*v),a=u*w*.74,b=v*.80*R9+R9*.12,ch=a*1.05,bord=max(abs(u),abs(v)),haut=.0024*(1-bord**6),R8=(R9+(c.r[2]-R9)*max(0,-b)/c.r[2]*.9)*.985+haut,l=[0,1,2].map(t9=>o[t9]+D[t9]*b*.92+(la[t9]*sin(ch)+up[t9]*cos(ch))*R8+up[t9]*(-.16*R9*max(0,b/R9)**2)),nn=norme([0,1,2].map(t9=>la[t9]*(sin(ch)+.45*u**5)+up[t9]*cos(ch)+D[t9]*(.10+.45*v**5)))
    P.push(...l);N.push(...nn);J9.push(1+q*3+2,0,0,0);W9.push(1,0,0,0);const lu=pas(-.42,-.62,v-.12*(1-u*u)),br=pas(.86,1,bord),bout=pas(.74,.92,v);K9.push(1.16+.06*lu-.34*br,1.06+.18*lu+.14*bout-.46*br,1.04+.24*lu+.20*bout-.46*br)}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const e=d0+j*(nu+1)+i,f=e+nu+1;I.push(e,f,e+1,e+1,f,f+1)}})
  return {P,N,I,J:new Uint8Array(J9),W:new Float32Array(W9),K:new Float32Array(K9)}}
 function* habiller(m){
  const n=m.P.length/3,J=new Uint8Array(n*4),W=new Float32Array(n*4),K=new Float32Array(n*3)
  for(let v=0;v<n;v++){if(v%160===0)yield;const x=m.P[v*3],y=m.P[v*3+1],z=m.P[v*3+2],nx=m.N[v*3],ny=m.N[v*3+1],nz=m.N[v*3+2],p=paume(x,y,z);let q=-1,e=9;for(let i=0;i<5;i++){const d=doigt(x,y,z,chaines[i]);if(d<e){e=d;q=i}}
   const c=chaines[q],w=[0,0,0,0];{let s=-9;const A=c.J,rel=(j)=>(x-A[j][0])*c.d[min(2,j)][0]+(y-A[j][1])*c.d[min(2,j)][1]+(z-A[j][2])*c.d[min(2,j)][2],l=q===4?[.020,.022,.018]:[.022,.019,.016]
    const a=pas(-l[0],l[0],rel(0))*pas(.012,-.006,e-p),b=pas(-l[1],l[1],rel(1))*a,d=pas(-l[2],l[2],rel(2))*b;w[0]=1-a;w[1]=a-b;w[2]=b-d;w[3]=d}
   for(let k=0;k<4;k++){J[v*4+k]=k?1+q*3+k-1:0;W[v*4+k]=w[k]}
   let r=1,g=1,b=1;const teinte=(R9,G9,B9,k)=>{r*=1+(R9-1)*k;g*=1+(G9-1)*k;b*=1+(B9-1)*k};{const D=c.d[2],n9=c.n,bx=x-c.J[3][0],by=y-c.J[3][1],bz=z-c.J[3][2],le=bx*D[0]+by*D[1]+bz*D[2],dos=-(nx*n9[0]+ny*n9[1]+nz*n9[2])
     teinte(1.04,.90,.88,.55*pas(-.030,.004,le)*pas(.2,-.4,dos))
     for(let k=0;k<3;k++){const A=c.J[k],d9=c.d[k],t9=(x-A[0])*d9[0]+(y-A[1])*d9[1]+(z-A[2])*d9[2]-(k?0:.022);if(e<p+.012){teinte(.80,.66,.60,.42*pas(.0042,.0010,abs(t9))*pas(.1,-.5,dos)*(q<4||k?1:0));teinte(1.05,.90,.87,.42*pas(.020,.002,abs(t9))*pas(.3,.9,dos))}}}
   if(p<e-.004){
    const ligne=(f,k)=>teinte(.80,.66,.61,k*pas(.0036,.0008,abs(f))*pas(.45,.9,nz));ligne(hypot(x+.112,y-.030)-.086,.5*pas(.125,.05,y));ligne(y+.004-.22*(x+.03)-1.6*(x+.01)**2,.42*pas(.085,.06,abs(x)));ligne(y+.026-.10*x-2.2*(x-.03)**2,.36*pas(.085,.06,abs(x)));teinte(1.03,.94,.92,.35*pas(.4,.9,nz))}
   K[v*3]=r;K[v*3+1]=g;K[v*3+2]=b}
  return ongles(m,J,W,K)}
 const moules=new Map(),chantiers=new Map(),ouvrir=h=>{let c=chantiers.get(h);if(!c)chantiers.set(h,c=(function*(){moules.set(h,yield* habiller(yield* mailler(h)))})());return c},finir=h=>{const c=ouvrir(h);while(!moules.has(h))c.next();return moules.get(h)}
 H.preparer=function*(h=.0085){const c=ouvrir(h);while(!moules.has(h)){c.next();yield}H.moule(false,h);yield;H.moule(true,h)};H.pret=(h=.0085)=>moules.has('-'+h)
 H.moule=(gauche=false,h=.0085)=>{const cle=(gauche?'-':'')+h;let g=moules.get(cle);if(g)return g;const m=finir(h);const n=m.P.length/3,P=Float32Array.from(m.P),N=Float32Array.from(m.N),I=Uint16Array.from(m.I);if(gauche){for(let i=0;i<n;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
  g=new T.BufferGeometry();for(const [k,A,w] of [['position',P,3],['normal',N,3],['color',m.K,3],['skinIndex',m.J,4],['skinWeight',m.W,4]])g.setAttribute(k,new T.BufferAttribute(A,w));g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=new T.Sphere(new T.Vector3(0,-.04,.02),.42);moules.set(cle,g);return g}
 const X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),mo=new T.Matrix4(),cadres=chaines.map(c=>c.d.map((d,i)=>{Y.set(-d[0],-d[1],-d[2]);Z.set(...c.n).addScaledVector(Y,-Y.dot(Z)).normalize();X.crossVectors(Y,Z);return new T.Matrix4().makeBasis(X,Y,Z).setPosition(...c.J[i])}))
 H.squelette=(gauche=false)=>{const B=[new T.Bone()],M=new T.Matrix4().makeScale(-1,1,1),W=[new T.Matrix4()];cadres.forEach((L,q)=>L.forEach((m,i)=>{const w=m.clone();if(gauche)w.premultiply(M).multiply(M);const o=new T.Bone(),pa=i?1+q*3+i-1:0,l=W[pa].clone().invert().multiply(w);l.decompose(o.position,o.quaternion,o.scale);o.userData.q0=o.quaternion.clone();B[pa].add(o);B.push(o);W.push(w)}));return {os:B,sq:new T.Skeleton(B,W.map(w=>w.clone().invert()))}}
 const D4=(e,a,b,c,d=0)=>[0,1,2,3].map(i=>[e,a+d*i,b+d*i*.6,c]),G=H.gestes={
  plat:{d:D4(.62,-.10,.07,.05),p:[-.05,.10,-.10,.05,.02]},
  souple:{d:D4(.42,.38,.42,.26,.05),p:[.10,-.10,.05,.22,.18]},
  poing:{d:D4(.05,1.42,1.62,.80),p:[.62,-1.02,.42,.62,.62]},
  manche:{d:D4(.06,1.18,1.40,.62,.03),p:[.50,-.86,.30,.48,.42]},
  couteau:{d:[[.05,1.02,1.18,.52],[.05,1.14,1.34,.60],[.05,1.20,1.42,.64],[.05,1.26,1.48,.68]],p:[.30,-.62,.02,.10,.06]},
  anse:{d:D4(.20,.62,1.05,.52),p:[.18,-.30,.20,.30,.22]},
  pince:{d:[[.10,.92,.72,.28],[.0,1.02,.66,.24],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.44,-.66,.22,.34,.30]},
  griffe:{d:D4(.18,.42,1.22,.52),p:[.36,-.52,.20,.40,.40]},
  appui:{d:D4(.45,-.16,.26,.20),p:[.02,-.05,.0,.12,.10]},
  pose:{d:D4(.38,-.02,.16,.12,.03),p:[-.02,.02,.0,.12,.10]},
  ouvre:{d:D4(.55,.18,.24,.14,.03),p:[-.06,.05,-.05,.10,.06]},
  panse:{d:D4(.42,.10,.24,.18,.02),p:[-.12,.32,-.30,.06,.02]},
  bord:{d:D4(.45,.16,.30,.22,.02),p:[.42,-.10,.20,.16,.10]},
  coupe:{d:D4(.10,.34,.34,.22,.03),p:[.06,-.22,.10,.16,.12]},
  pense:{d:[[.20,.22,.20,.10],[.05,1.15,1.35,.60],[.05,1.25,1.45,.65],[.05,1.32,1.50,.70]],p:[-.10,.35,-.30,.06,.02]},
  frotte:{d:[[.10,.86,.94,.36],[.0,.94,.86,.32],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.50,-.80,.34,.44,.40]}}
 const eu=new T.Euler(),qa=new T.Quaternion(),qb=new T.Quaternion(),aX=new T.Vector3(1,0,0),aZ=new T.Vector3(0,0,1)
 H.plier=(m,pose,k=1)=>{const g=typeof pose==='string'?G[pose]:pose,s=m.gauche?-1:1,aller=(o)=>{k<1?o.quaternion.slerp(qa,k):o.quaternion.copy(qa)};m.ferme=g.d[1][1]+g.d[1][2]>1.5
  for(let q=0;q<4;q++){const F=g.d[q];for(let i=0;i<3;i++){const o=m.os[1+q*3+i];qa.copy(o.userData.q0);if(!i)qa.premultiply(qb.setFromAxisAngle(aZ,s*D9[q].e*(F[0]-1)));qa.multiply(qb.setFromAxisAngle(aX,-F[i+1]));aller(o)}}
  const F=g.p;for(let i=0;i<3;i++){const o=m.os[13+i];qa.copy(o.userData.q0);if(i)qa.multiply(qb.setFromAxisAngle(aX,-F[i+2]));else qa.multiply(qb.setFromEuler(eu.set(-F[0],s*-F[1],s*-F[2],'YXZ')));aller(o)}}
 const melange={d:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],p:[0,0,0,0,0]};H.meler=(A,B,u)=>{const a=G[A]||A,b=G[B]||B;for(let q=0;q<4;q++)for(let i=0;i<4;i++)melange.d[q][i]=a.d[q][i]+(b.d[q][i]-a.d[q][i])*u;for(let i=0;i<5;i++)melange.p[i]=a.p[i]+(b.p[i]-a.p[i])*u;return melange}
 H.faire=(gauche,matiere,h)=>{const {os,sq}=H.squelette(gauche),m=new T.SkinnedMesh(H.moule(gauche,h),matiere);m.add(os[0]);m.bind(sq,new T.Matrix4());m.frustumCulled=false;m.castShadow=true;return Object.assign(m,{os,gauche})}
 H.creux={plat:[0,-.020,.052],souple:[0,-.03,.060],poing:[0,-.052,.046],manche:[-.004,-.058,.050],couteau:[-.004,-.056,.050],anse:[0,-.050,.056],pince:[-.040,-.118,.112],griffe:[0,-.112,.088],appui:[0,-.010,.050],pose:[0,-.030,.048],ouvre:[0,-.03,.055],panse:[0,-.050,.052],bord:[0,-.075,.050],coupe:[0,-.030,.062],pense:[-.090,-.170,.012],frotte:[-.040,-.118,.112]}
 const BRAS=.34,POIGNET=[0,.138,-.002],AVANT=.206
 if(typeof corpsNu==='object'&&corpsNu.suivre&&!R.software){
  const s0=corpsNu.suivre,un=new T.Vector3(.0001,.0001,.0001),po=new T.Vector3(),qo=new T.Quaternion(),ec=new T.Vector3();corpsNu.suivre=(p,sq=p.corps9.sq,droit)=>{s0(p,sq,droit);const L=p.mains27;if(L)for(const o of L){if(!o.la)continue;const b=(o.i?0:13)+8;sq.bones[b].matrixWorld.decompose(po,qo,ec);po.copy(o.W).applyMatrix4(p.body.matrixWorld);sq.bones[b].matrixWorld.compose(po,qo,un)}}
  const bracelet=M=>{const c=0x6b3f22,o=0xd9a441,r9=y=>.0826+.150*max(0,y);M.lathe(0,0,0,[[.060,-.006],[.0752,-.012],[.0790,-.0165],[.0824,-.0140],[.0838,-.004],[r9(.036)+.0008,.036],[r9(.060)+.0014,.060],[r9(.068)-.0002,.068],[r9(.069)-.0070,.069]],c,g9.cuir,32);for(const y of [-.006,.060])M.lathe(0,y,0,[[r9(y)+.0002,-.0032],[r9(y)+.0030,0],[r9(y)+.0002,.0032]],mixColor(c,0x1c0d05,.45),g9.mat,32);for(let i=0;i<5;i++){const y=.001+i*.013,z=-r9(y);for(const k of [-1,1])M.strand([[k*.021,y-.004,z+.0030],[0,y,z-.0032],[-k*.021,y+.004,z+.0030]],()=>.0024,0xd9b46a,g9.etoffe,5);for(const k of [-1,1])M.ball(k*.0225,y+.004*k,z+.0026,.0031,.0031,.0024,o,g9.metal,6)}}
  H.prendre=p=>{if(p.mains27||!p.corps9)return p.mains27;const L=[0,1].map(i=>{const m=H.faire(!i,p.skinMat),b=group(p.body);p.body.add(m);const br=typeof gantelet27==='object'&&gantelet27.bracelet(p);if(br)b.add(br);else{const M=metier9();bracelet(M);M.build(b,{cast:true})}H.plier(m,'souple');m.visible=b.visible=false;return {i,m,b,la:false,W:new T.Vector3(),E:new T.Vector3(),O:new T.Vector3(),Q:new T.Quaternion(),neuf:true}});return p.mains27=L}
  H.lacher=p=>{for(const o of p.mains27||[]){o.m.removeFromParent();o.m.skeleton.dispose();o.b.removeFromParent();o.b.traverse(q=>q.geometry?.attributes.dye||q.geometry?.dispose());p.hands[o.i].b.fist.scale.setScalar(1)}p.mains27=null}
  const BU=H.buste={w:.396,e:.276,p:2.6,bas:-.24,haut:.60},N9=new T.Vector3(),R1=.074,enfonce=H.enfonce=(x,y,z,r)=>{if(y<BU.bas-r||y>BU.haut)return 0;const k=y>.46?1-.55*((y-.46)/.14)**2:1,X=abs(x)/(BU.w*(y>.46?1-.10*(y-.46)/.14:1)),Z=abs(z)/(BU.e*k),q=Math.pow(Math.pow(X,BU.p)+Math.pow(Z,BU.p),1/BU.p)||1e-4,l=hypot(x,z),d=l*(1/q-1)+r;if(d<=0)return 0;N9.set(Math.sign(x)*Math.pow(X,BU.p-1)/BU.w,0,Math.sign(z)*Math.pow(Z,BU.p-1)/BU.e);if(N9.lengthSq()<1e-6)N9.set(0,0,-1);N9.normalize();return d}
  const PTS=H.points=[[0,-.030,.010,.074],[-.05,-.110,.020,.040],[.05,-.110,.020,.040],[-.13,.0,.05,.030],[0,.138,-.002,.070],[-.02,-.170,.022,.032],[-.04,-.215,.026,.026],[-.122,-.180,.022,.028],[.112,-.145,.022,.028]],c9=new T.Vector3(),g9_=new T.Vector3(),dehors=H.dehors=(O,Q,f,ferme)=>{for(let t9=0;t9<5;t9++){let m=0;for(const [x,y,z,r] of PTS){if(ferme&&y<-.12)continue;c9.set(x*f,y,z).applyQuaternion(Q).add(O);const d=enfonce(c9.x,c9.y,c9.z,r);if(d>m){m=d;g9_.copy(N9)}}if(m<.001)return;O.addScaledVector(g9_,m)}}
  const entre=(A,E,W)=>{let m=0;for(const u of [.55,.8]){c9.lerpVectors(A,E,u);m=max(m,enfonce(c9.x,c9.y,c9.z,.066)*.6)}for(const u of [0,.25,.5,.75,1]){c9.lerpVectors(E,W,u);m=max(m,enfonce(c9.x,c9.y,c9.z,R1))}return m}
  const c9e=new T.Vector3(),A=new T.Vector3(),n=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),pole=new T.Vector3()
  H.poser=(p,i,O,Q,coude,d=0)=>{const L=p.mains27,o=L?.[i],arm=p.hands[i];if(!o||arm.perdu)return;const f=arm.f;o.la=true;o.m.visible=o.b.visible=true;arm.b.fist.scale.setScalar(1e-4);A.copy(arm.shoulder.position);if(H.plein!==false)dehors(O=o.O.copy(O),Q,f,o.m.ferme);w.set(...POIGNET).applyQuaternion(Q).add(O);n.subVectors(w,A);let l=n.length();const M=BRAS+AVANT-.004;if(l>M){v.copy(n).multiplyScalar(M/l-1);w.add(v);O=o.O.copy(O).add(v);if(H.plein!==false){c9e.copy(O);dehors(O,Q,f,o.m.ferme);w.add(c9e.subVectors(O,c9e))}n.subVectors(w,A);l=min(M,n.length())}
   n.divideScalar(l);pole.set(coude?coude[0]:f*.86,coude?coude[1]:-.42,coude?coude[2]:.22);pole.addScaledVector(n,-pole.dot(n)).normalize();if(d&&o.po){v.copy(o.po).addScaledVector(n,-o.po.dot(n));if(v.lengthSq()>1e-4){v.normalize();pole.lerp(v,Math.exp(-d*11));if(pole.lengthSq()<1e-3)pole.copy(v);pole.normalize()}}(o.po??=new T.Vector3()).copy(pole);const c=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),coudeA=h=>{X.copy(pole).applyAxisAngle(n,h);return o.E.copy(A).addScaledVector(n,BRAS*c).addScaledVector(X,BRAS*sqrt(1-c*c))};
   {let but=0;if(H.plein!==false){let m=entre(A,coudeA(0),w);if(m>.002){let note=m*30;for(let k=1;k<=22;k++)for(const s of [1,-1]){const h=s*k*.075,q=entre(A,coudeA(h),w)*30+abs(h)*.55;if(q<note){note=q;but=h}}}}o.vire=d?(o.vire||0)+(but-(o.vire||0))*(1-Math.exp(-d*(abs(but)>abs(o.vire||0)?48:9))):but;coudeA(o.vire);pole.copy(X)}
   u.subVectors(w,o.E).normalize();o.W.copy(w);v.copy(o.E).addScaledVector(u,BRAS);(o.V??=new T.Vector3()).copy(v)
   arm.elbow.position.copy(o.E);arm.hand.position.copy(v);bone(arm.upper,A,o.E);bone(arm.fore,o.E,v);ferrer13(arm.b,A,o.E,v,pole);o.m.position.copy(O);o.m.quaternion.copy(Q);X.copy(pole).addScaledVector(u,-pole.dot(u)).normalize().negate();Y.copy(u).negate();Z.crossVectors(X,Y).normalize();X.crossVectors(Y,Z);mo.makeBasis(X,Y,Z);o.b.quaternion.setFromRotationMatrix(mo);o.b.position.copy(w)}
  const px=new T.Vector3(),py=new T.Vector3(),pz=new T.Vector3()
  H.serrer=(f,axe,y,q,plie=.75)=>{const s=clamp(axe.dot(y),-plie,plie),c=sqrt(1-s*s);pz.copy(axe).addScaledVector(y,-axe.dot(y));if(pz.lengthSq()<1e-4)pz.set(-f,0,0).addScaledVector(y,f*y.x);pz.normalize();px.copy(pz).multiplyScalar(-f*c).addScaledVector(y,-f*s);py.copy(y).multiplyScalar(c).addScaledVector(pz,-s);pz.crossVectors(px,py);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  H.empoigner=(f,D,paume,biais,q)=>{px.copy(D).multiplyScalar(-f);pz.copy(paume).addScaledVector(px,-paume.dot(px)).normalize();py.crossVectors(pz,px);const c=cos(biais),s=sin(biais);cu.copy(px);px.multiplyScalar(c).addScaledVector(py,-f*s);py.multiplyScalar(c).addScaledVector(cu,f*s);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  const cE=new T.Vector3(),cn=new T.Vector3(),cp=new T.Vector3(),cw=new T.Vector3(),cu=new T.Vector3(),cr=new T.Vector3(),cf=new T.Vector3(),hx=new T.Vector3(),hy=new T.Vector3(),hz=new T.Vector3(),qr=new T.Quaternion(),b1=new T.Vector3(),b2=new T.Vector3(),b3=new T.Vector3()
  const LIM=H.poignet={petit:.50,pouce:.30,dos:.60,paume:.60}
  const SOU={appui:.25,pose:.25,plat:.5,panse:.45,bord:.5,griffe:.6,coupe:.7,pense:.6},depasse=(x,a9,b9)=>x>b9?x-b9:x<a9?x-a9:0
  const angles=(e,f)=>{const y=e.dot(hy);bras27.lat=Math.atan2(e.dot(hx)*f,y);bras27.fl=Math.asin(clamp(e.dot(hz),-1,1));const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce),b9=depasse(bras27.fl,-LIM.dos,LIM.paume);return .45*bras27.lat*bras27.lat+.30*bras27.fl*bras27.fl+9*(a9*a9+b9*b9)}
  const bras27={lat:0,fl:0,h:0,cout:0}
  const accouder=(epaule,pole9,f,q,m,dur,h0,pas9=.16,N=10)=>{
   cn.subVectors(cw,epaule);const L=cn.length(),l=min(BRAS+AVANT-.006,L);cn.divideScalar(L||1);cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn));if(cp.lengthSq()<1e-6)cp.set(0,-1,0).addScaledVector(cn,cn.y);cp.normalize();cr.crossVectors(cn,cp);const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),si=BRAS*sqrt(1-co*co)
   hx.set(1,0,0).applyQuaternion(q.Q);hy.set(0,1,0).applyQuaternion(q.Q);hz.set(0,0,1).applyQuaternion(q.Q);let mieux=1e9,hm=0
   const essai=h=>{cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,si*cos(h)).addScaledVector(cr,si*sin(h));cf.subVectors(cE,cw).normalize();let k=angles(cf,f)+.10*h*h+(h0===undefined?0:.30*(h-h0)*(h-h0));const haut=cE.y-epaule.y+.07,leve=cE.y-cw.y-.09;if(haut>0)k+=90*haut*haut;if(leve>0)k+=22*leve*leve
    if(m){b1.copy(cE).applyMatrix4(m);b2.copy(cw).applyMatrix4(m);b3.copy(epaule).applyMatrix4(m);let e=0;for(const u9 of [0,.35,.7]){c9.lerpVectors(b1,b2,u9);e=max(e,enfonce(c9.x,c9.y,c9.z,R1))}c9.lerpVectors(b3,b1,.75);e=max(e,.6*enfonce(c9.x,c9.y,c9.z,.066));k+=40*e}
    if(dur)k+=40*dur(cE,cw);return k}
   for(let i=-N;i<=N;i++){const h=i*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   for(const e of [.5,.25])for(const s9 of [-1,1]){const h=hm+s9*e*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   essai(hm);bras27.h=hm;bras27.cout=mieux;return mieux}
  H.chercher=(epaule,pole9,f,q,m=null,dur=null)=>{
   const c=H.creux[q.geste],placer=()=>{q.O.copy(q.P).sub(cu.set(c[0]*f,c[1],c[2]).applyQuaternion(q.Q));cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O)},vu=q.vuC===q.cle&&q.vuG===q.geste,h0=vu?q.h9:undefined;q.pole??=new T.Vector3()
   if(q.biais){
    if(!vu||q.ro===undefined){q.ro=0;q.be=q.biais;let mieux=1e9,R9=0,B9=q.biais;const RO=q.roule??1.4;for(let i=-7;i<=7;i++)for(const b9 of [-.20,-.05,.10]){const r9=i*RO/7;cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,q.biais+b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,undefined,.32,5)+.12*r9*r9+.5*b9*b9;if(k<mieux){mieux=k;R9=r9;B9=q.biais+b9}}q.ro=R9;q.be=B9}
    let mieux=1e9,R9=q.ro,B9=q.be;for(const [dr,db] of [[0,0],[.05,0],[-.05,0],[0,.04],[0,-.04]]){const RO=q.roule??1.4,r9=clamp(q.ro+dr,-RO,RO),b9=clamp(q.be+db,q.biais-.22,q.biais+.10);cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,h0,.16,7)+.12*r9*r9+.5*(b9-q.biais)**2;if(k<mieux-1e-4){mieux=k;R9=r9;B9=b9}}
    q.ro=R9;q.be=B9;cu.copy(q.vers).applyAxisAngle(q.D,R9);H.empoigner(f,q.D,cu,B9,q.Q);placer();accouder(epaule,pole9,f,q,m,dur,h0)
   }else{
    cw.subVectors(epaule,q.P).setLength(.14).add(q.P);cn.subVectors(cw,epaule);{const l=min(BRAS+AVANT-.006,cn.length());cn.normalize();cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn)).normalize();const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1);cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,BRAS*sqrt(1-co*co))}
    q.y.subVectors(cE,q.P).normalize();const tourner=()=>q.paume?H.poserA(q.D,q.libre?cu.copy(q.y).negate():q.vers,q.Q):H.serrer(f,q.D,q.y,q.Q,q.plie);tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)
    if(!q.paume||q.libre){q.y.add(cu.subVectors(cE,cw).normalize()).normalize();tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)}
    if(q.paume){const mou=SOU[q.geste]??.85,to=q.geste==='appui'?1.45:.7;let L9=0,F9=0;for(let t9=0;t9<3;t9++){
     const a9=depasse(bras27.lat,-LIM.petit*to,LIM.pouce*to),b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*mou;if(abs(a9)+abs(b9)<.02)break
     const da=clamp(L9+a9,-.95,.95)-L9,db=clamp(F9+b9,-.70,.70)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,h0)}}
   }
   q.vuC=q.cle;q.vuG=q.geste;q.h9=bras27.h;q.lat=bras27.lat;q.fl=bras27.fl;q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.delier=(epaule,pole9,f,q,m=null,dur=null,force=1)=>{
   const placer=()=>cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O);let L9=0,F9=0;placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)
   for(let t9=0;t9<4&&force>0;t9++){const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce)*force,b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*force;if(abs(a9)+abs(b9)<.02)break;const da=clamp(L9+a9,-1.4,1.4)-L9,db=clamp(F9+b9,-1.2,1.2)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)}
   q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.poserA=(paume,doigts,q)=>{pz.copy(paume).normalize();py.copy(doigts).negate();py.addScaledVector(pz,-py.dot(pz)).normalize();px.crossVectors(py,pz);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  const commencer=()=>{if(!H.pret()&&roam.active&&!A9.some(o=>o==='mains27')){A9.push('mains27');etaler(H.preparer(),'mains27')}},A9=[];if(typeof later==='function')listeners.push((name,e)=>{if(name==='room'||name==='town'&&e?.open)later(commencer,name==='room'?900:7000)})
 }else{H.prendre=()=>null;H.lacher=()=>{};H.poser=()=>{};H.chercher=(a,b,f,q)=>q}
}
//@@ epilogue.js
'use strict'
const epilogue={on:true,en:null,scenes:{},actes:{},calme:20,force:'',outils:null}
{
 const E=epilogue,{film,poser,etape,alea,clameur,poussiere,grains}=apparat.outils,v1=V(),v2=V(),v3=V(),v8=V(),riche=!R.software
 const peut=()=>E.on&&riche&&bot&&!wire&&!roam?.active&&!stage&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)
 function contexte(e){
  const M=melee.actif,g=e.draw||e.win?a:b,p=g===a?b:a,C=p.corps,perdu=C?.perdu,debout=q=>!q.hors&&!q.absent&&q.k!=='fall'&&q.k!=='agonie'&&q.hp>0
  const cloue=!!p.agonie?.enfoui
  return {e,win:e.win,nul:!!e.draw,g,p,melee:M,amis:M?fighters.filter(q=>q!==g&&q!==p&&debout(q)&&!melee.cfg?.solo&&q.camp===g.camp):[],bas:M?fighters.filter(q=>q!==g&&q!==p&&!q.absent&&!debout(q)):[],
   net:g.hp>=maxHP&&(g.souffles??0)>=(g.reserve??0),juste:g.hp<=24&&!(g.souffles>0),nu:!g.armed||g.weapon==='hands',marteau:g.weapon==='hammer'&&g.armed,lame:g.armed&&/sword|sun|axe|spear/.test(g.weapon),
   epargne:!!agonie.epargne,ouvert:cloue||(typeof fendu==='object'&&!!fendu.S&&fendu.S.p===p),tronc:cloue||!!p.tronc10||(typeof fendu==='object'&&!!fendu.S&&fendu.S.p===p),morceaux:!!p.tronc10||!!p.sanstete11||!!p.jambes33||!!perdu&&(perdu.size>1||perdu.has('jambeG')||perdu.has('jambeD')),bras:armsLeft(p),mains:armsLeft(g),debout:p.hp>0&&p.k!=='fall'&&p.k!=='agonie',
   ami:pals.get(g)?.kind||g.look?.compagnon&&g.look.compagnon!=='seul'&&g.look.compagnon||''}
 }
 function tirer(C){
  const camp=C.nul?'n':C.win?'v':'d',vu=keep.get('epilogue',null)||{},der=vu[camp]||[];if(E.force&&E.scenes[E.force])return E.force
  const L=[];for(const k in E.scenes){const s=E.scenes[k];if(s.pour!==camp)continue;const w=(s.quand?s.quand(C):1)*(k===der[0]?0:k===der[1]?.3:1);if(w>0)L.push([k,w])}
  if(!L.length)for(const k in E.scenes)if(E.scenes[k].pour===camp&&E.scenes[k].toujours)L.push([k,1]);if(!L.length)return ''
  let r=Math.random()*L.reduce((s,x)=>s+x[1],0),k=L[0][0];for(const x of L)if((r-=x[1])<=0){k=x[0];break}
  keep.set('epilogue',{...vu,[camp]:[k,der[0]]});return k
 }
 E.contexte=contexte;E.tirer=tirer
 E.commencer=e=>{
  if(!peut())return false;E.finir();const C=contexte(e),cle=tirer(C),s=E.scenes[cle];if(!s)return false
  const vue={p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov};final9.ceder?.();document.body?.classList.add('fin');document.body?.classList.add('epilogue')
  const S=E.en={C,e,cle,s,g:C.g,p:C.p,X:0,fait:{},suites:new Map(),touches:new Set(),oisif:0,plan:-1,reste:0,depart:vue,k:0,ola:3.5,fleurs:5,libre:0,daz:0,del:0,yaw0:yaw,pitch0:pitch,cap:0,joie:1,objets:[],bonds:[],nus:[],buts:new Map()}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f();return true}return false};S.face=()=>(S.azcam??S.cap)+PI;S.role=(p,L,boucle=0)=>{S.touches.add(p);S.suites.set(p,{L,i:-1,x:9e9,boucle})}
  closing=.9;hitStop=0;aiming=null;for(const q of fighters){if(q.carry)drop(q);q.salute=0;q.cheerful=0;q.next=null;if(q.k!=='fall'&&q.k!=='agonie'&&!q.hors)Object.assign(q,{k:'',u:0,guarding:false,geste:null,held:0,charge:0,force:0,air:null,balance:0,wait:9});else if(q===C.g)debout(q)}
  S.cap=atan2(vue.p.x-C.g.x,vue.p.z-C.g.z);S.titre=typeof s.titre==='function'?s.titre(S):s.titre;S.vieux=$('#finish .kicker')?.textContent;if(S.titre)setText('#finish .kicker',S.titre)
  for(const q of fighters)rond(q,false);s.debut?.(S);S.plans=typeof s.plans==='function'?s.plans(S):s.plans;if(!S.pal&&!C.melee){const p=C.ami&&C.g===a?a:C.p===a&&a.look?.compagnon&&a.look.compagnon!=='seul'?a:null;S.palA=p?7:0}
  if(globalThis.performance?.now)aisance.treve=max(aisance.treve||0,performance.now()+9000)
  paused=false;mesurer();return true
 }
 const rond=(p,on)=>{const m=p.shadow.children[2];if(m)m.visible=on},cernes=on=>{for(const L of [strays,plinths])for(const q of L)for(const m of q.root.children)if(m!==q.blade)m.visible=on&&!q.flying;if(!on){if(sheen)sheen.visible=false;if(halo)halo.visible=false}}
 E.finir=()=>{
  const S=E.en;if(!S)return;E.en=null;S.s.fin?.(S);if(ended)closing=0;for(const q of fighters)rond(q,true);cernes(true);rendre()
  for(const p of S.touches){lacher(p);p.mine9=null;if(p.sonne>t)p.sonne=0;p.porte11=null;if(!roam.active){p.root.visible=p.shadow.visible=!p.absent}if(p.agonie?.phase==='epilogue'){p.agonie=null;if(p.k==='agonie'){p.k='';p.u=0}}}
  for(const q of S.nus)if(q!==a&&q!==b)teteNue(q,false);for(const o of S.objets)o.visible=false;document.body?.classList.remove('epilogue');if(S.vieux)setText('#finish .kicker',S.vieux);if(camera.view?.enabled)camera.clearViewOffset();capes(0);grains.fin?.()
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 fight.apres=()=>E.commencer(ended9)
 {const r0=reset;reset=(...x)=>{E.finir();return r0(...x)}}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&E.en)E.finir()})
 const auSol=(p,pose,passe=.55)=>{
  const A=p.agonie??={quoi:'epilogue',phase:'epilogue',pose:'',i:0,passe,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9}
  if(A.pose===pose&&p.k==='agonie')return A;A.phase='epilogue';A.pose=pose;A.i++;A.t=0;A.passe=passe;A.sens=null
  if(p.k!=='agonie')Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null,sol:null,air:null});return A
 }
 function debout(p){p.k='';p.u=0;p.force=0;p.agonie=null;p.guarding=false;p.sol=null}
 const poserEcu=p=>{if(p.shield.visible&&p.shield.parent!==world){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
 const deposer=p=>{if(p.armed){const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.1)?.flying;if(!o)p.armed=false}poserEcu(p)}
 const face=(p,h,d,k=6)=>{p.h+=angleDiff(h,p.h)*min(1,d*k);return abs(angleDiff(h,p.h))}
 const marcher=(p,x,z,v,d)=>{const L=hypot(x-p.x,z-p.z);if(L<.08)return true;const h=atan2(p.x-x,p.z-z);face(p,h,d,9);move(p,p.h,min(L,v*d*max(0,cos(angleDiff(h,p.h)))));terrain(p);return false}
 const plat=(x,z,y)=>hypot(x,z)<16.5&&abs(level(x,z)-y)<.05&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([i,j])=>abs(level(x+i,z+j)-y)<.08)&&!barrels.some(o=>o.state==='ground'&&hypot(o.x-x,o.z-z)<.9)
 const place=(p,h,r)=>{for(let k=0;k<13;k++){const w=h+(k%2?1:-1)*Math.ceil(k/2)*.26,x=p.x-sin(w)*r,z=p.z-cos(w)*r;if(plat(x,z,level(p.x,p.z)))return {x,z,h:w}}return {x:p.x,z:p.z,h}}
 const jouer=(p,F,x)=>{const m=poser(p,F,x);if(p.gaucher){const k=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])m[j]*=-1;if(p.point)p.point[0]*=-1;if(m.s)m.s=[-m.s[2],m.s[3],-m.s[0],m.s[1]]}return m}
 const suivre=(S,d)=>{for(const [p,s] of S.suites){
  s.x+=d;if(s.i<0||s.x>=s.L[s.i][1]&&(s.i<s.L.length-1||s.boucle)){if(s.i>=0)E.actes[s.L[s.i][0]]?.fin?.(p,S);s.i++;if(s.i>=s.L.length)s.i=max(0,s.L.length-s.boucle);s.x=0;s.une={};lacher(p);s.A={};const o=E.actes[s.L[s.i][0]];if(o?.libre)poserEcu(p);o?.debut?.(S,p,s.A,s)}
  if(E.actes[s.L[s.i][0]]?.pas(S,p,s.x,d,s.A,(k,x,f)=>{if(s.x>=x&&!s.une[k]){s.une[k]=1;f()}})===true)s.x=9e9}
  for(let i=S.bonds.length-1;i>=0;i--){const o=S.bonds[i],u=(S.X-o.t)/o.T,y=level(o.p.x,o.p.z);if(u>=1){o.p.floor=y;S.bonds.splice(i,1);poussiere(o.p.x,o.p.z,{n:6,v:1.3,taille:.3,force:.5,haut:.4})}else if(u>0)o.p.floor=y+o.h*4*u*(1-u)}}
 const casq={m:null,L:[],i:0,o:new T.Object3D()}
 function tailler(){
  const M=new Mason();M.lathe(0,0,0,[[.165,0],[.19,.02],[.215,.085],[.185,.155],[.10,.195],[.0,.20]],0xffffff,9,14);M.lathe(0,0,0,[[.12,.004],[.205,-.004],[.21,.018],[.175,.05]],0xd9c9b4,9,14);M.at(0,.012,-.15,0,()=>M.ball(0,0,-.03,.15,.018,.11,0xd9c9b4,9,10),{rx:.12});M.ball(0,.205,0,.032,.022,.032,0xe8dcc8,9,8)
  const m=casq.m=new T.InstancedMesh(M.geometry(),typeof foire12==='object'&&foire12.matiere?foire12.matiere(true):cityMaterial(),22);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=true;m.frustumCulled=false;m.count=0;m.visible=false;world.add(m)
  const c=new T.Color(),T9=[0xb8362c,0x2f5fa8,0xe0a42e,0x3f7a4a,0x7a4a9a,0xd97a3a,0xe9e0cf,0x4a3a34];for(let i=0;i<22;i++)m.setColorAt(i,c.setHex(T9[i%8]))
 }
 if(riche)coulisses.file.push(()=>{if(!casq.m)tailler()})
 function lancerCasquettes(S,n){if(!casq.m)return;for(let i=0;i<n;i++){
  const h=S.cap+PI+alea(-1.25,1.25),R0=alea(21.4,23.4);let cx=0,cz=0;for(let k=0;k<16;k++){const w=alea(tau),r=alea(1.5,5);cx=clamp(S.g.x+sin(w)*r,-15,15);cz=clamp(S.g.z+cos(w)*r,-15,15);if(fighters.every(q=>hypot(q.x-cx,q.z-cz)>1.25)&&hypot(S.p.x+.6*sin(S.p.h)-cx,S.p.z+.6*cos(S.p.h)-cz)>1.2&&(!S.chute||hypot(S.chute[0]-cx,S.chute[1]-cz)>(S.chute[2]||1.7)))break}const x=R0*sin(h),z=R0*cos(h),y=4+(R0-21.3)*.66+1.1,T0=alea(1.5,2.2),sol=level(cx,cz)+.02
  const o=casq.L[casq.i]??={};casq.i=(casq.i+1)%22;Object.assign(o,{x,y,z,u:(cx-x)/T0,v:(sol-y)/T0+4.9*T0,w:(cz-z)/T0,ry:alea(tau),rx:alea(-1,1),rz:alea(-1,1),sx:alea(-9,9),sy:alea(-7,7),sz:alea(-9,9),t:-alea(.9),pose:0,ne:S.X})}}
 function capes(d){const m=casq.m;if(!m||!m.visible&&!d)return;if(!d){m.visible=false;m.count=0;casq.L.length=casq.i=0;return}
  let n=0,bouge=false;for(const o of casq.L){n++;if(o.pose>2)continue;bouge=true;o.t+=d;if(o.t>0){if(!o.pose||o.pose===1&&!o.dort){o.v-=9.8*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;o.rx+=o.sx*d;o.ry+=o.sy*d;o.rz+=o.sz*d
     const s=level(o.x,o.z)+.012;if(o.y<s&&o.v<0){o.y=s;if(o.pose){o.dort=1;o.v=0}else{o.pose=1;o.v*=-.34;o.u*=.45;o.w*=.45;o.sx*=.3;o.sz*=.3}}}
    if(o.pose){const k=min(1,d*9);o.rx+=angleDiff(0,o.rx)*k;o.rz+=angleDiff(0,o.rz)*k;if(o.dort&&abs(angleDiff(0,o.rx))+abs(angleDiff(0,o.rz))<.02)o.pose=3}}
   const q=casq.o;q.position.set(o.x,o.t>0?o.y:-9,o.z);q.rotation.set(o.rx,o.ry,o.rz);q.updateMatrix();m.setMatrixAt(n-1,q.matrix)}
  m.count=n;m.visible=n>0;if(bouge)m.instanceMatrix.needsUpdate=true}
 const feux=[0xffc24a,0xff6a4a,0x7ab8ff,0xc98aff,0x8ee07a,0xfff0c8]
 function fusees(S,d){
  if(!S.C.win||S.X>30||!(lens.dusk>.45||lens.night>.1)||(S.fusee=(S.fusee??2.4)-d)>0)return;S.fusee=alea(.9,2.7);const h=(S.azcam??S.cap)+PI+alea(-.8,.8),r=alea(27,33),x=r*sin(h),z=r*cos(h),y=alea(11.5,16.5),c=feux[floor(alea(6))]
  for(let i=0;i<34;i++){const w=alea(tau),e=Math.acos(alea(-1,1)),v=alea(4,5.6);grains.jette(1,x,y,z,sin(e)*cos(w)*v,cos(e)*v+.9,sin(e)*sin(w)*v,alea(.13,.24),alea(1,1.8),i%5?c:0xffffff)}
  later(()=>{foley(900,120,.5,.10);tone(150,60,.35,'triangle',.05)},180)
 }
 function foule(S,d){
  fusees(S,d)
  const v=S.C.nul?-1:S.C.g===a?0:1,X=S.X,ardeur=clamp(1.15-X/70,.45,1);S.ardeur=ardeur
  if(v>=0){S.joie=mix(S.joie,.55+.75*max(0,sin(X*.55))**.6*ardeur+(tribunes.ola.reste>0?.3:0),min(1,d*2));const J=tribunes.joie;J[v]=S.joie;J[1-v]=max(J[1-v],.12)}else for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],.7)
  if((S.ola-=d)<0){S.ola=alea(8,12)/ardeur;tribunes.ola.prete=0;tribunes.lancerOla?.();cheer(.8*ardeur)}
  if((S.fleurs-=d)<0){S.fleurs=alea(4.5,7)/ardeur**2;if(!S.triste)fumees.fleurs?.(S.g.x,S.g.z,{n:Math.round(26*ardeur),duree:1.8,rayon:2.8})}
  if(!S.triste)S.une('casq',1.1,()=>lancerCasquettes(S,9));if(!S.triste)S.une('casq2',6.5,()=>lancerCasquettes(S,5));capes(d)
 }
 E.pas=d=>{
  const S=E.en;t+=d;if(typeof pas99!=='undefined')pas99=d;closing=.9;S.X+=d;S.oisif+=d;roar.value=max(0,roar.value-d*1.14);roar.banner=max(0,roar.banner-d*.5)
  for(const p of fighters){p.prevX=p.x;p.prevZ=p.z}
  suivre(S,d);S.une('nu',.4,()=>{if(!S.C.nul)E.oter?.(S,S.C.g)});S.s.pas?.(S,S.X,d);foule(S,d);if(S.X<2.5){barrelTick(d);selection=near=null}if(S.palA&&S.X>S.palA){S.palA=0;S.pal=a}if(S.pal)compagnon(S,d)
  grains.vit(d);fx(d);for(const p of fighters)if(!p.absent){if(p.hors&&S.touches.has(p))p.pose9=0;animate(p,d)}
  signal('tick',{d});if(msg>0&&(msg-=d)<=0)$('output').value=''
 }
 {const s0=step;step=d=>{if(E.en&&!roam.active&&!stage){E.pas(d);return}s0(d)}}
 const compagnon=(S,d)=>{const p=S.pal,q=palOf(p,p.look?.compagnon||'seul');if(!q){S.pal=null;return}
  if(!S.palla){S.palla=1;const h=S.palcap??S.cap+PI-.7,r=7.6;Object.assign(q,{x:p.x+sin(h)*r,z:p.z+cos(h)*r,still:0,joy:0,pace:0,panier:0,scene:0,tour9:0});q.h=angle(q,p);q.y=level(q.x,q.z);if(q.bete){q.bete.reprendre?.();for(const f of q.bete.pieds||[]){f.x=null;f.u=null}}}
  palStep(p,d,true);const L=hypot(q.x-p.x,q.z-p.z);if(L<2.1){S.palpres=(S.palpres||0)+d;if(S.palpres>.2&&(S.palsaut=(S.palsaut||0)-d)<0){q.joy=max(q.joy,1.5);S.palsaut=S.X<16?alea(1.9,2.8):alea(5,9)}}}
 const bord={x:0,y:0,W:0,H:0}
 function mesurer(){
  bord.W=innerWidth;bord.H=innerHeight;bord.x=bord.y=0;const r=$('#finish .panel')?.getBoundingClientRect?.();if(!r?.width||$('#finish').hidden)return
  if(r.left>innerWidth*.3)bord.x=(innerWidth-r.left)/2;else if(r.top>innerHeight*.25)bord.y=(innerHeight-r.top)/2
 }
 globalThis.addEventListener?.('resize',()=>{if(E.en)later(mesurer,60)})
 const TAILLES={debout:[[0,.16,.30,.5],[0,.80,.62,1],[0,1.50,.48,1.6]],assis:[[-.60,.18,.22,.5],[0,.46,.46,1],[0,1.06,.48,1.6]],couche:[[-1.02,.20,.22,.5],[0,.32,.46,1],[.86,.38,.48,1.6]],valet:[[0,.12,.15,.4],[0,.62,.28,.8],[0,1.14,.30,1.2]],brouette:[[1.25,.5,.2,.2],[0,.48,.5,.6],[-.8,.4,.32,.4]],civiere:[[-1.4,0,.2,.2],[0,0,.42,.5],[1.4,0,.2,.2]]}
 const MASSES={debout:[.40,1.88],assis:[.46,1.48],couche:[.55,.74],valet:[.27,1.42],brouette:[.62,.95],civiere:[.5,.1]}
 const posture=p=>p.os?'valet':p===E.en?.bro?'brouette':p===E.en?.civ?'civiere':p.k==='fall'||p.k==='agonie'&&/^(dos|ventre|civiere|gisant|glisse|fendu29)$/.test(p.agonie?.pose)?'couche':p.k==='agonie'?'assis':'debout'
 const loin=(p,q)=>hypot(p.x-q.x,p.z-q.z),present9=p=>p.root?!p.absent&&p.root.visible:!p.g||p.g.visible
 const reel=p=>{const S=E.en,m=S.reels??=new Map();if(m.X!==S.X){m.clear();m.X=S.X}let L=m.get(p);if(!L){p.body.updateWorldMatrix(true,false);m.set(p,L=[0,.2,.93].map(y=>{v8.set(0,y,0).applyMatrix4(p.body.matrixWorld);return [v8.x-p.x,v8.y-(p.floor||0),v8.z-p.z]}))}return L}
 const boules=(p,quoi,x=p.x,z=p.z)=>{const n=sin(p.h||0),c=cos(p.h||0),y=p.floor??p.y??0,P=posture(p),L=TAILLES[P],a=P==='debout'&&p.mise9?clamp(p.mise9.rx||0,-1.4,.6):0,V9=p.body&&(P==='couche'||P==='assis')&&reel(p),i0=quoi==='buste'?1:0;return (i0?L.slice(1):L).map(([l,h,r,w],i)=>{if(V9&&i+i0){const o=V9[i+i0];return [x+o[0],y+o[1],z+o[2],r,w]}if(a&&h>.5){l+=(h-.5)*1.15*sin(a);h=.5+(h-.5)*cos(a)}return [x+l*n,y+h,z+l*c,r,w]})}
 const vaVers=(S,p)=>{const b=S.buts.get(p),s=b&&S.suites.get(p);return s&&s.L[max(0,s.i)][0]==='va'?b:null},bientot=(S,p,u)=>u>.3&&(vaVers(S,p)||S.ira?.(p,u))||p
 const prises=(S,o,u,qui)=>o.L.flatMap(([p,q])=>{const b=bientot(S,p,u),v=u<=.3&&vaVers(S,p),L=boules(p,q,b.x,b.z);if(v)L.push(...boules(p,q,v.x,v.z));if(qui)for(const _ of L)qui.push(p);return L})
 const planter=()=>(ressorts.ici?.().pieux||[]).map(o=>({x:o.x,z:o.z,R:o.l?.4:o.r,y0:0,y1:o.l?o.y+2.4:o.r>.23?o.y+5.2:o.r<.14?1.15:o.y>.1?o.y+.36:.64,w:1})).concat(layout==='marche'?stalls.filter(s=>s.up).flatMap(s=>[-.6,.6].map(l=>({x:s.x+l*cos(s.h),z:s.z-l*sin(s.h),R:.62,y0:0,y1:2.5,w:1}))):[])
 function obstacles(S,u=-1){
  const L=[],gens=p=>{const b=u>0?bientot(S,p,u):p,[R,h]=MASSES[posture(p)],y=p.floor??p.y??0;L.push({p,x:b.x,z:b.z,R,y0:y-.05,y1:y+h,w:1})}
  for(const p of fighters)if(present9(p))gens(p);for(const v of S.gens||[])if(v.g.visible)gens(v);for(const o of [S.bro,S.civ])if(o&&S.gens?.[0].g.visible)gens(o)
  for(const o of barrels)if(o.state==='ground')L.push({o,x:o.x,z:o.z,R:.41,y0:o.y-.48,y1:o.y+.48,w:u>0&&(S.plan>0||dehors(o))?.1:1});return L.concat(S.pieux??=planter())
 }
 function tenir(o,az,del,B){
  const f=Math.tan((o.f||38)*PI/360),tl=f*.93*max(.3,(innerWidth-2*bord.x)/innerHeight),tv=f*.93*max(.35,1-2*bord.y/innerHeight),sa=sin(az),ca=cos(az),[X0,Y0,Z0]=B[0],el0=Math.asin(clamp((o.y-(o.vise??1.2))/o.D,-.9,.95));let el=clamp(el0+del,-.5,1.3),q=null
  for(let n=0;n<4;n++){
   const se=sin(el),ce=cos(el);let p1=-9e9,p2=p1,q1=p1,q2=p1;for(const [x,y,z,r] of B){const X=x-X0,Y=y-Y0,Z=z-Z0,e=X*sa+Z*ca,a=X*ca-Z*sa,b=Y*ce-e*se,d=-e*ce-Y*se;p1=max(p1,(a+r)/tl-d);p2=max(p2,(r-a)/tl-d);q1=max(q1,(b+r)/tv-d);q2=max(q2,(r-b)/tv-d)}
   const D0=max((p1+p2)/2,(q1+q2)/2);let D=max(o.D,D0);const cx=tl*(p1-p2)/2,cy=tv*(q1-q2)/2+(D-(q1+q2)/2)*tv*.3,x=X0+cx*ca-cy*se*sa,y=Y0+cy*ce,z=Z0-cx*sa-cy*se*ca
   const m=x*sa+z*ca,k=-m+sqrt(max(.01,m*m-x*x-z*z+18.7*18.7));D=min(D,k/ce);const px=x+D*ce*sa,py=y+D*se,pz=z+D*ce*ca,sol=level(px,pz)+.45;q={x:px,y:py,z:pz,cx:x,cy:y,cz:z,D,el,el0,manque:max(0,D0-D),sa,ca,tl:tl/.93,tv:tv/.93}
   if(py>=sol||el>1.1)break;el+=min(.4,(sol-py)/D+.02)}
  return q
 }
 const masque=(P,b,c)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,u=((c.x-P.x)*dx+(c.z-P.z)*dz)/(L*L);if(u<.02||u>1-(c.R*.8+.12)/L)return 0;const l=abs((c.x-P.x)*dz-(c.z-P.z)*dx)/L,y=mix(P.y,b[1],u),r=b[3]*u;return l>c.R+r||y-r>c.y1||y+r<c.y0?0:clamp((c.R+r-l)/(2*r+.001))*clamp((c.y1-y+r)/(2*r+.001))*clamp((y+r-c.y0)/(2*r+.001))}
 function gene(S,o,az,O,u=-1){
  const qui=[],B=prises(S,o,u,qui)
  const P=tenir(o,az,0,B),montre=new Set(qui);let s=P.manque*3+max(0,P.D/o.D-1.2)*1.5+max(0,P.el-P.el0-.12)*1.6,K=0,W=0
  B.forEach((b,i)=>{let c=0;for(const x of O)if(x.p!==qui[i]&&!(x.p&&montre.has(x.p)&&loin(x.p,qui[i])<.5))c=max(c,masque(P,b,x)*x.w);if(c<.9)for(const k of [.15,.3,.45,.6,.75,.9])if(level(mix(P.x,b[0],k),mix(P.z,b[2],k))>mix(P.y,b[1],k)-.03){c=1;break}s+=c*b[4]*2.4;K+=c*b[4];W+=b[4]});S.cache=K/W
  for(const c of O){const d=hypot(c.x-P.x,c.z-P.z)-c.R;if(d<.7&&P.y<c.y1+.5&&P.y>c.y0-.6)s+=(.7-d)*9*max(.4,c.w)
   if(!c.p||montre.has(c.p))continue;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;const se=sin(P.el),ce=cos(P.el);for(const [x,y,z,r] of boules(c.p,'',c.x,c.z)){const X=x-P.x,Y=y-P.y,Z=z-P.z,v=-(X*P.sa+Z*P.ca)*ce-Y*se;if(v<.4){x0=9e9;break}const a=X*P.ca-Z*P.sa;x0=min(x0,(a-r)/v/P.tl);x1=max(x1,(a+r)/v/P.tl);const h=Y*ce-(X*P.sa+Z*P.ca)*se;y0=min(y0,(h-r)/v/P.tv);y1=max(y1,(h+r)/v/P.tv)}if(x0>8||y0>1||y1<-1)continue
   const w=(c.p===S.g?7:c.p.root?3:.5)*clamp((x1-x0)*1.5)**1.5,g=(-1-x0)/(x1-x0),e=(x1-1)/(x1-x0);if(g>.04&&g<.97)s+=w;if(e>.04&&e<.97)s+=w*(bord.x?.6:1);if(y1>1.02&&x1>-1&&x0<1)s+=w*.8}
  for(const [p] of o.L)if(p.k==='agonie'&&posture(p)==='assis'&&!o.dos)s+=.9*max(0,cos(az-p.h));return s
 }
 const biais=[0,.28,-.28,.56,-.56,.85,-.85,1.15,-1.15,1.5,-1.5,1.9,-1.9,2.3,-2.3,2.7,-2.7,PI],temps=[.04,.35,.65,.96]
 function chercher(S,plan){let B=9e9,k=0,avec=0;const O=temps.map(u=>obstacles(S,u))
  for(const av of [0,1])for(const w of biais){if(abs(w)>(plan.ecart??9))continue;let s=.36*abs(w)+.1*av;for(let i=0;i<4&&s<B;i++){const o=plan(S,temps[i],0);if(av){if(o.seul||o.L.some(x=>x[0]===S.g)||loin(S.g,o.L[0][0])>6){s=9e9;break}o.L.push([S.g])}s+=gene(S,o,o.az+w,O[i],temps[i])/4}if(s<B){B=s;k=w;avec=av}}
  S.cout=B-.36*abs(k);S.avec=avec;return k}
 const v7=V(),dehors=q=>{v7.set(q.x,q.y,q.z).project(camera);return v7.z>1||abs(v7.x)>1.2||abs(v7.y)>1.3},pousses=[]
 const rendre=()=>{for(const o of pousses.splice(0))if(o.state==='away')o.state='ground'}
 const bondir=(q,P,b)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,c=(q.x-P.x)*dz-(q.z-P.z)*dx>0?1:-1;for(const s of [c,-c])for(const r of [1.5,2,1.1]){const x=q.x+s*dz/L*r,z=q.z-s*dx/L*r;if(hypot(x,z)<17.8&&abs(level(x,z)-level(q.x,q.z))<.05&&fighters.every(p=>p.absent||hypot(p.x-x,p.z-z)>1)&&barrels.every(o=>o===q||o.state!=='ground'||hypot(o.x-x,o.z-z)>.9)){const T0=.56;Object.assign(q,{state:'air',vx:(x-q.x)/T0,vz:(z-q.z)/T0,vy:T0/2*gravity,time:0,spent:true,owner:a});return}}}
 function pousser(S,plan){
  rendre();for(const u of [.02,.25,.5,.75,.98]){const o=complet(S,plan(S,u,0)),az=o.az+S.biais,B=prises(S,o,u),P=tenir(o,az,0,B),tout=[...B,...(o.fond||[]).filter(present9).flatMap(p=>{const b=bientot(S,p,u);return boules(p,'',b.x,b.z)})]
   for(const q of barrels)if(q.state==='ground'){const c={x:q.x,z:q.z,R:.55,y0:q.y-.48,y1:q.y+.6},b=tout.find(b=>masque(P,b,c)>.02);if(!b&&hypot(q.x-P.x,q.z-P.z)>1.5)continue;if(S.plan>0||dehors(q)){q.state='away';pousses.push(q)}else if(b)bondir(q,P,b)}}
 }
 const complet=(S,o)=>{if(S.avec&&present9(S.g)&&!o.L.some(x=>x[0]===S.g))o.L.push([S.g]);return o}
 function voir(){
  const S=E.en,L=S.plans,d9=S.X-(S.vuA??S.X);S.vuA=S.X;let neuf=bord.W!==innerWidth||bord.H!==innerHeight;if(neuf)mesurer()
  if((S.reste-=d9)<=0){S.plan=S.plan<0?0:S.plan<L.length-1?S.plan+1:max(0,L.length-(S.s.boucle??L.length-1));S.duree=S.reste=L[S.plan][0];S.x0=S.X;S.mal=0;S.biais=chercher(S,L[S.plan][1]);if(S.plan)S.depart=null;pousser(S,L[S.plan][1]);neuf=true}
  const u=typeof gentle!=='undefined'&&gentle?.5:clamp((S.X-S.x0)/S.duree),o=complet(S,L[S.plan][1](S,u,S.X-S.x0));S.vus=o.L;S.fonds=o.fond||[]
  const dy=angleDiff(yaw,S.yaw0),dp=pitch-S.pitch0;S.yaw0=yaw;S.pitch0=pitch;if(fingers.size&&abs(dy)+abs(dp)>1e-4){S.libre=4;S.oisif=0;S.daz+=dy;S.del=clamp(S.del+dp,-.3,.9)}else if(S.libre>0)S.libre-=d9;else if(!fingers.size){const k=min(1,d9*1.4);S.daz-=S.daz*k;S.del-=S.del*k}
  if(S.libre>0)S.reste=max(S.reste,.6);else if(S.X-S.x0>3){gene(S,o,o.az+S.biais,obstacles(S));S.mal=S.cache>.42?S.mal+d9:max(0,S.mal-d9);if(S.mal>.7)S.reste=0}
  const az=o.az+S.biais+S.daz,q=tenir(o,az,S.del,prises(S,o,-1)),v=S.vue9??={};if((o.fin||q.manque>.6&&!o.L.some(x=>vaVers(S,x[0])))&&S.libre<=0&&S.X-S.x0>1.4)S.reste=0
  if(neuf)Object.assign(v,q);else{const k=1-Math.exp(-d9*6);for(const n of ['cx','cy','cz','D','el'])v[n]=mix(v[n],q[n],k)}
  const r9=v.D*cos(v.el);let x=v.cx+sin(az)*r9,y=v.cy+v.D*sin(v.el),z=v.cz+cos(az)*r9;{const r=hypot(x,z);if(r>19){x*=19/r;z*=19/r}}y=max(y,level(x,z)+.42)
  S.azcam=az-S.daz;camera.position.set(x,y,z);camera.lookAt(v.cx,v.cy,v.cz);let f=o.f||38
  if(terrasses?.cercles)terrasses.cercles.visible=false;cernes(false)
  const V9=S.depart;S.k=min(1,S.k+d9/1.5);if(V9){const k=ease(clamp((S.X-S.x0)/1.5));v1.copy(camera.position);q9.copy(camera.quaternion);camera.position.copy(V9.p).lerp(v1,k);camera.quaternion.copy(V9.q).slerp(q9,k);f=mix(V9.f,f,k);if(k>=1)S.depart=null}
  if(apparat.tremble>.02&&!(typeof gentle!=='undefined'&&gentle)){const k=(apparat.tremble||0)*.05;camera.position.x+=sin(S.X*61)*k;camera.position.y+=sin(S.X*47)*k;apparat.tremble=(apparat.tremble||0)*Math.exp(-d9*7)}
  if(abs(camera.fov-f)>.01)camera.fov=f;const k9=ease(S.k);camera.setViewOffset(bord.W,bord.H,bord.x*k9,bord.y*k9,bord.W,bord.H)
 }
 const q9=new T.Quaternion()
 {const c0=fight.cadre;fight.cadre=()=>{if(E.en&&!roam.active){voir();return}c0?.()}}
 {const d0=fight.degage;fight.degage=(tx,tz)=>{if(E.en&&!roam.active){for(const w of walls)w.visible=true;return}d0?.(tx,tz)}}
 let dessin=0;fight.saute=now=>{const S=E.en;if(!S||roam.active)return false;if(document.hidden)return true;if(S.oisif>E.calme){if(now-dessin<30)return true;if(typeof pace==='object')pace.last=0}dessin=now;return false}
 document.addEventListener('pointerdown',()=>{if(E.en)E.en.oisif=0},{capture:true,passive:true})
 const groupe=S=>{const L=[[S.g]],p=S.lui||S.p;for(const q of S.C.amis)if(loin(q,S.g)<3.8)L.push([q]);if(p!==S.g&&present9(p)&&loin(p,S.g)<5.4)L.push([p]);return L}
 const cap9=(S,p)=>{const m=S.caps??=new Map();if(m.plan!==S.plan){m.clear();m.plan=S.plan}let h=m.get(p);if(h===undefined)m.set(p,h=p.h);return h}
 const V11={
  large:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??-.3,o.a1??.4,u),D:mix(o.D??5.4,o.D1??4.8,u),y:mix(o.y??1.9,o.y1??1.5,u),vise:o.vise??.95,f:o.f??40}),
  heros:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:o.tous?[[p],...S.C.amis.filter(q=>loin(q,p)<3.8).map(q=>[q])]:[[p]],az:(o.fixe?S.cap:cap9(S,p)+PI)+mix(o.a0??-.55,o.a1??.25,u),D:mix(o.D??3.9,o.D1??3.5,u),y:o.y??.62,vise:o.vise??1.36,f:o.f??40}},
  visage:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p,'buste']],az:cap9(S,p)+PI+mix(o.a0??.5,o.a1??.15,u),D:mix(o.D??2.7,o.D1??2.4,u),y:o.y??1.6,vise:o.vise??1.42,f:o.f??36}},
  bas:(o={})=>(S,u)=>{const p=o.de?.(S)||S.p;return {L:[[p]],az:cap9(S,p)+PI+mix(o.a0??-.6,o.a1??.1,u),D:mix(o.D??3.6,o.D1??3.2,u),y:o.y??1.15,vise:o.vise??.74,f:o.f??38}},
  dos:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p]],dos:1,az:cap9(S,p)+mix(o.a0??-.5,o.a1??.2,u),D:mix(o.D??4.2,o.D1??3.8,u),y:o.y??1.9,vise:o.vise??1.5,f:o.f??46}},
  haut:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??.6,o.a1??-.2,u),D:mix(o.D??7.6,o.D1??6.2,u),y:mix(o.y??5,o.y1??2.6,u),vise:.8,f:o.f??40})}
 E.outils={poserEcu,auSol,debout,deposer,face,marcher,plat,place,jouer,lacher,plans:V11,lancerCasquettes,mesurer,present9}
}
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
const bandeau15={on:false,mot:null,arrives:new Map(),plustard:new Set(),peindre(){}}
{
 const seul19=globalThis.site19===true,salon19=()=>globalThis.salonSite19?.ici?.code||''
 const A=amis,V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const etats={menu:'au menu',ville:'en ville',duel:'en plein duel',visite:'en visite',fin:'sort d\u2019un duel',cote:'a posé son appareil'},ou=o=>o.absent?'sa liaison saute':etats[o.etat]||(o.town?'en ville':'dans le jeu')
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
 const peutInviter=()=>!!A.partage&&A.etatPartage?.action!=='copy'&&A.etatPartage?.action!=='export'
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
  if(!recevable15()||accueil.ouvert&&accueil.vue==='amis'&&!(document.querySelector('.corps.amis .defile9')?.scrollTop>30))return null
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
//@@ liens.js
'use strict'
const liens12={},lien12=(id,o)=>{liens12[id]=o}

lien12('odile',{aime:'coing',indice:'Elle garde un petit carré doré dans sa boîte à boutons. Ce n\u2019est pas un bouton.',
 oh:'*Elle le tient entre deux doigts, comme un bouton rare.* De la pâte de coing. Tu as fouillé dans ma boîte, toi.',merci:'C\u2019est gentil. Je le pose loin du velours. Très loin.',
 invite:'Viens dîner, un soir où tu n\u2019as rien de mieux. Aldric met la table. Il est très fier des serviettes : elles sont « toutes rouges ». Dis comme moi.',table:`
*La table est mise. Une serviette rouge, une verte, une verte, une rouge.* Aldric les a assorties. N\u2019est-ce pas ?
> Parfaitement assorties. | *Aldric gagne deux centimètres. Odile te sert en premier. C\u2019est une décoration.*
> Elles sont\u2026 joyeuses. | Joyeuses ! *Elle rit derrière sa main.* C\u2019est le mot que je cherchais depuis vingt et un ans.
*On mange sans se presser. Sous la table, elle te recoud un bouton. Tu ne t\u2019en aperçois qu\u2019au dessert.*`,coeur:`
Assieds-toi là. *Elle enfile une aiguille. Elle la repose.* Je voulais te dire quelque chose, et je couds depuis une heure pour l\u2019éviter.
> Je t\u2019écoute. | Voilà. Quand tu te bats, maintenant, je garde les yeux ouverts. Ce n\u2019est pas du courage. C\u2019est au cas où tu regarderais de mon côté.
> Tu peux coudre en parlant. | *Elle reprend l\u2019aiguille, soulagée.* C\u2019est plus facile, les mains prises. Quand tu te bats, maintenant, je garde les yeux ouverts. Au cas où tu regarderais.
Je n\u2019ai pas eu d\u2019enfant à qui coudre des ourlets. J\u2019ai eu une ville. *Elle coupe le fil avec les dents.* Et puis toi, avec ta manche qui s\u2019effiloche toujours du même côté.
> Je ferai attention à ma manche. | Surtout pas.
> Merci, Odile. | *Elle hoche la tête, très vite, plusieurs fois.*`})

lien12('aldric',{aime:'sureau',indice:'Il dit que sa boisson préférée est rouge. Elle est violette.',
 oh:'Du sirop de sureau ! *Il le lève vers la lumière.* Quel beau rouge. \u2026 Ne dis rien. Je sais qu\u2019on en parle.',merci:'Oh, merci. C\u2019est très\u2026 *il cherche la couleur* \u2026bon.',
 invite:'Odile fait sa tarte. Moi, je choisis la nappe. Viens, et donne-moi ton avis avant elle : un hochement de tête pour « bleu », deux pour « danger ».',table:`
*Il t\u2019attend à la porte, une nappe sur chaque bras.* Vite. Laquelle est la bleue ?
> Celle de gauche. | *Il la met. Odile entre, s\u2019arrête, sourit.* Il te souffle, en passant : « Je te dois une nappe. »
> Les deux sont belles. | Tu es d\u2019une prudence remarquable. *Il met les deux. C\u2019est très réussi.*
*Il raconte comment il a rencontré Odile. Elle corrige les couleurs. Il les garde comme elles étaient.*`,coeur:`
*Il plie une étoffe. Il la déplie. Il la replie.* Je vais te dire une chose que je n\u2019ai dite à personne. Je sais.
> Tu sais quoi ? | Pour le rouge. Pour le vert. Depuis toujours. *Il baisse la voix.* C\u2019est elle qui ne sait pas que je sais.
> Je m\u2019en doutais. | Évidemment. Toi, tu regardes les gens. *Il baisse la voix.* Elle, elle croit que je ne sais pas. Depuis vingt et un ans.
Chaque matin, elle range mes bobines dans le bon ordre, en cachette. Si je lui disais que je sais, elle n\u2019aurait plus à le faire. \u2026 Et moi, je n\u2019aurais plus la preuve.
> La preuve de quoi ? | *Il te regarde comme si tu demandais de quelle couleur est le ciel.* Eh bien. Qu\u2019elle m\u2019aime.
> Je ne dirai rien. | Je sais. C\u2019est pour ça que c\u2019est à toi que je le dis.`})

lien12('garin',{aime:'tomme',indice:'À midi, il mange toujours la même chose, sans lever les yeux. Ça vient d\u2019une cave.',
 oh:'*Il s\u2019arrête. Il pose le marteau. Il ne pose jamais le marteau.* Bien.',merci:'Hm. *Il le range. Il a dit merci avec le sourcil.*',
 invite:'Soupe. Ce soir. Ou demain. Viens.',table:`
*On dîne sur l\u2019enclume. Jehanne parle, Milo parle, Garin coupe le pain.*
> C\u2019est bon. | Hm. *Milo traduit : « Il est très content. »*
> *Couper le pain à ton tour.* | *Il regarde comment tu tiens le couteau. Il déplace ton pouce de trois millimètres. C\u2019est tout. C\u2019est énorme.*
*À la fin, il range les bols. Il laisse le tien dehors, pour la prochaine fois.*`,coeur:`
*Il te montre un tabouret. Il s\u2019assoit aussi. Le feu parle un moment.* Mon père a dit onze phrases dans sa vie.
> Lesquelles ? | « Passe-moi ça. » « Pas comme ça. » « Comme ça. » \u2026 Je les ai toutes. *Il compte sur ses doigts. Il s\u2019arrête au dernier.*
> *Attendre.* | *Le feu reparle un peu.* Tu sais attendre. Lui aussi, il savait.
La dernière, c\u2019était : « C\u2019est bien. » J\u2019ai remis la pièce au feu, pour qu\u2019il voie pas ma tête.
> Tu aurais aimé qu\u2019il le dise avant ? | Non. \u2026 *C\u2019est long.* Si.
> Tu parles plus que lui. | Douze phrases, là. *Il a presque souri.* C\u2019est à cause de toi.
C\u2019est bien. *Il a dit ça en te regardant. Puis il est retourné au feu, très vite.*`})

lien12('jehanne',{aime:'tarte',indice:'Quand elle casse une croûte, ce n\u2019est pas de la colère. C\u2019est de la gourmandise.',
 oh:'Une tarte. *Elle la goûte. Elle te fixe.* Ne dis surtout pas ce que tu penses. \u2026 Elle est magnifique.',merci:'Pose ça là. Loin du four, sinon je le cuis.',
 invite:'Dîner chez nous. J\u2019ai fait cinq bols neufs. Le tien, tu le choisis. Mais si tu dis « pas mal », tu manges dans la casserole de Milo.',table:`
*Cinq bols sur l\u2019enclume. Aucun n\u2019est pareil.* Alors. Lequel ?
> Celui qui penche. | *Elle le tourne vers toi sans un mot. C\u2019était le sien. Elle prend l\u2019autre.*
> Celui avec le pouce. | Ah non. Celui-là, c\u2019est Milo à trois ans. *Elle te regarde de biais.* Mais tu as l\u2019\u0153il.
*On mange. Personne ne dit « pas mal ». Garin a failli. Il a toussé.*`,coeur:`
*Elle a de l\u2019argile jusqu\u2019aux coudes. Elle ne s\u2019arrête pas de tourner.* Tu sais pourquoi je casse ?
> Quand c\u2019est raté ? | Non. Quand c\u2019est presque réussi. Le raté, ça m\u2019est égal.
> Parce qu\u2019on a dit « pas mal ». | « Pas mal », ça veut dire « je n\u2019ai pas regardé ». Ça, je ne pardonne pas.
Quand le père de Milo est parti, tout le monde m\u2019a dit : « Tu ne t\u2019en sors pas mal. » *Le tour s\u2019arrête.* J\u2019ai cassé toute une étagère.
> Tu t\u2019en sors comment ? | \u2026 *Elle regarde ses mains.* Avec des mains. Un gamin. Un frère qui fait « hm ». Et quelqu\u2019un qui pose la bonne question.
> *Lui tendre un chiffon.* | *Elle s\u2019essuie. Un doigt après l\u2019autre.* Voilà. Toi, tu regardes.`})

lien12('milo',{aime:'nougat',indice:'Quand il en mange, on ne l\u2019entend plus pendant dix minutes.',
 oh:'DU NOUG\u2026 *Il ne peut plus ouvrir la bouche. Il fait des gestes. Ils veulent dire « merci », ou « dragon ».*',merci:'Merci ! *Il le range dans sa casserole. La casserole est sur sa tête.*',
 invite:'Invitassion ofissielle ! Vien manjé chez nous ! Y a de la soupe, mé y a aussi mon chato ! Le mot de passe é « saucisson ». Le di a personne !!!',table:`
Mot de passe ?
> Saucisson. | *Le pont-levis s\u2019abaisse. C\u2019est une planche.* Passe, ami ! \u2026 Attention, y a un trou.
> Fromage. | C\u2019était celui d\u2019hier ! *Il réfléchit.* Bon, tu passes quand même. T\u2019as une tête à avoir faim.
*Il te fait visiter le château : une salle des gardes, un cachot et un pyjama. Vous mangez dedans, à deux, sous la couverture.*`,coeur:`
*Il a enlevé sa casserole. C\u2019est sérieux.* Toi, quand t\u2019as peur, tu fais quoi ?
> Je respire. | Moi aussi. Mais dans la casserole, ça fait du bruit. Alors on m\u2019entend avoir peur.
> J\u2019ai peur aussi, tu sais. | TOI ? \u2026 *Il s\u2019assoit tout près.* Faut pas le dire trop fort. Y a des petits, ici.
Des fois, j\u2019ai peur que mon papa revienne et qu\u2019il me reconnaisse pas. Parce que j\u2019ai grandi. Alors je mets toujours la casserole. Comme ça, il saura.
> Il te reconnaîtra. | Comment tu sais ? *Il attend vraiment la réponse.* \u2026 D\u2019accord. Je te crois. T\u2019as pas besoin d\u2019expliquer.
> Et s\u2019il ne vient pas ? | *Il réfléchit longtemps.* Ben y a toi. Et Oncle Garin. Et Maman. Ça fait déjà beaucoup de gens à protéger.`})

lien12('isaure',{aime:'tisane',indice:'Le soir, elle souffle sur quelque chose de chaud avant de parler aux heaumes.',
 oh:'De la tisane de tilleul. *Elle souffle dessus, sans bruit.* Les heaumes te remercient. Moi aussi, un peu plus fort.',merci:'C\u2019est doux de ta part. Je le partagerai avec Bernard. Il ne mange pas. Il apprécie le geste.',
 invite:'Viens à l\u2019heure du coucher. Celui des heaumes, pas celui du soleil. Il y aura du pain, du silence et vingt témoins. Frappe doucement : le dernier de la rangée a le sommeil léger.',table:`
*Vingt heaumes, vingt couvertures. Elle te tend la vingt et unième.* Celui-là est nouveau. Il s\u2019endort mal.
> *Le border.* | *Elle regarde tes gestes.* Un peu plus haut, sous la visière. \u2026 Voilà. Il dort. Tu as la main.
> Comment s\u2019appelle-t-il ? | Il n\u2019a pas encore de nom. *Elle attend.* Quand tu en auras un, tu me le diras.
*Vous mangez du pain et du miel sans parler. C\u2019est le plus long silence de ta vie. On en redemanderait.*`,coeur:`
*Elle pousse vers toi un tabouret, tout près de l\u2019établi.* Celle qui m\u2019a appris le métier ne m\u2019a jamais dit pourquoi elle m\u2019avait gardée. Je le lui ai demandé, le dernier hiver.
> Qu\u2019a-t-elle répondu ? | « Parce que tu étais vivante, et que c\u2019était mon ouvrage. On ne jette pas son meilleur ouvrage. »
> *Attendre.* | *Elle polit une fente qui brille déjà.* Elle a dit : « Parce que tu étais vivante, et que c\u2019était mon ouvrage. »
Quand tu pars te battre, je ne prie pas. Je compte les rivets. Il y en a quarante et un sur ton heaume. Je les ai tous posés deux fois.
> Pourquoi deux fois ? | La première, pour le heaume. La deuxième, pour toi.
> Je reviendrai toujours. | Ne promets pas. *Elle ajuste ta mentonnière d\u2019un doigt.* Attache-la. C\u2019est la même chose, en plus solide.`})

lien12('aubin',{aime:'reglisse',indice:'Il en suce un petit bâton noir avant chaque annonce. Pour la voix.',
 oh:'DE LA RÉGL\u2026 *il se reprend* \u2026de la réglisse. Ma gorge te remercie. Elle le dira officiellement à midi.',merci:'MERCI ! \u2026 Pardon. C\u2019est sorti en grand.',
 invite:'AVIS À UNE SEULE PERSONNE ! Un dîner aura lieu chez moi. Il y aura une soupe. La soupe sera annoncée. Cet avis n\u2019a été tiré qu\u2019à un exemplaire. C\u2019est celui-ci.',table:`
OYEZ ! *Tu sursautes. Il baisse d\u2019un ton.* \u2026Oyez, donc. Voici la soupe.
> Annonce le reste. | *Il se lève. Il annonce le pain, le sel, et toi. Toi, il t\u2019annonce en dernier, avec un petit silence avant.*
> Assieds-toi, Aubin. | *Il s\u2019assoit. Il ne sait pas quoi faire de ses mains. Tu lui donnes une cuillère.* Ah. Oui. C\u2019est bien, ça, une cuillère.
*Au mur, onze trompes et une place vide. Il a mis ton couvert en face.*`,coeur:`
*Il parle bas. On l\u2019entend à peine. C\u2019est impressionnant.* Tu sais pourquoi je crie ?
> Pour qu\u2019on t\u2019entende. | Pour qu\u2019on m\u2019entende de loin. *Il regarde vers l\u2019ouest.* De très loin.
> C\u2019est ton métier. | C\u2019est mon métier depuis trente ans. *Il regarde vers l\u2019ouest.* Ça tombait bien.
Mon père a dit : « Je reviens demain. » J\u2019étais petit. Alors, le lendemain, je l\u2019ai appelé. Et le lendemain aussi. *Il sourit un peu.* On a trouvé que j\u2019avais de la voix.
> Il t\u2019entend peut-être. | Peut-être. Mais l\u2019autre soir, j\u2019ai crié, et c\u2019est toi qui as tourné la tête. J\u2019ai trouvé ça\u2026 très bien.
> Tu peux arrêter, tu sais. | Oh non. *Il secoue la tête, tout doucement.* Maintenant, je crie pour ceux qui sont là. Ça porte beaucoup mieux.`})

lien12('basile',{aime:'miche',indice:'Il en garde toujours la moitié dans sa poche. Ses oiseaux connaissent la poche.',
 oh:'*Il la coupe en deux. Il coupe sa moitié en deux. Il coupe encore.* Voilà. Tout le monde en a. Même moi.',merci:'Chut\u2026 merci. *Il le met dans sa poche. La poche bouge.*',
 invite:'(Tout bas.) Viens dîner. Ce sera debout : la Générale a pris la chaise. Elle a aussi pris le lit et le bon fauteuil. Il reste le hamac, et moi.',table:`
*La Générale préside. Elle a une serviette.* Elle a accepté que tu viennes. J\u2019ai plaidé.
> Bonsoir, Générale. | *Elle te regarde de l\u2019\u0153il gauche. Puis du droit.* Oh. Tu as eu les deux yeux. Moi, je n\u2019ai jamais eu que le gauche.
> Où est-ce que je m\u2019assois ? | *Il regarde la chaise. La poule regarde Basile.* \u2026 Le sol est très bien. C\u2019est de là qu\u2019on voit le mieux les oiseaux.
*Vous mangez sous les perchoirs. Rien ne tombe dans la soupe. Basile appelle ça un miracle.*`,coeur:`
*Il ne chuchote pas. C\u2019est la première fois. Sa voix est toute neuve.* Je voulais te montrer quelque chose. Ferme les yeux.
> *Fermer les yeux.* | *Rien. Puis un battement, tout près. Puis un autre. Puis cent.* Ils sont tous là. Ils ne viennent que si on ne les regarde pas venir.
> Pourquoi ? | Parce qu\u2019ils sont timides. Comme tout ce qui est important. *Tu fermes les yeux. Cent battements d\u2019ailes se posent autour de toi.*
Je ne ferme aucune cage. On croit que c\u2019est pour les oiseaux. *Un temps.* C\u2019est pour moi. Si quelqu\u2019un reste alors que la porte est ouverte, ça veut dire quelque chose.
> Je reste encore un peu. | *Il ne répond pas. Il siffle. Une note. Deux.* Deux ! Tu as entendu ? \u2026 Deux !
> Et quand ils partent ? | On laisse ouvert. C\u2019est tout le métier. On laisse ouvert, et on remet des graines.`})

lien12('garde1',{aime:'dragees',indice:'Elle n\u2019en mange que par neuf. Elle les aligne avant.',
 oh:'*Elle les compte. Neuf.* Le bon nombre. *Elle en mange une. Elle recompte. Huit. Elle a l\u2019air de trouver ça très osé.*',merci:'Reçu : une denrée. Signé : moi. *Elle découpe le reçu et te le donne.*',
 invite:'CONVOCATION. Objet : dîner. Lieu : chez nous, moitié gauche. Couverts : trois. Petits pois : le même nombre par assiette. Retard toléré : aucun. Bon. Un peu.',table:`
*Une ligne à la craie coupe la table en deux. À gauche, tout est droit. À droite, il y a Eudes.* Ta chaise est sur la frontière. C\u2019est une faveur.
> *S\u2019asseoir bien au milieu.* | *Eudes te passe le pain par la droite. Hermine te passe le sel par la gauche. Grâce à toi, ils se sont passé le sel.*
> Il y a un pois de plus, ici. | *Elle blêmit. Elle compte. Elle rougit.* \u2026 C\u2019est exact. *Elle te donne le pois. On ne t\u2019a jamais rien donné de plus solennel.*
*À la fin, une miette d\u2019Eudes a passé la ligne. Elle l\u2019a vue. Elle n\u2019a rien dit. Elle l\u2019a comptée.*`,coeur:`
*Elle a effacé un bout de la ligne de craie. De la largeur d\u2019une chaise.* Assieds-toi. J\u2019ai une déclaration.
> Je t\u2019écoute. | Petite, je me suis perdue à la foire. J\u2019ai compté mes pas pour rentrer. Je n\u2019ai jamais osé arrêter. Tu comprends : ça avait marché.
> C\u2019est grave ? | C\u2019est ancien. Petite, je me suis perdue à la foire. J\u2019ai compté mes pas pour rentrer. Je n\u2019ai jamais osé arrêter.
Hier, je suis allée de l\u2019hôtel de ville jusqu\u2019à ta porte. En arrivant, je me suis aperçue que je n\u2019avais pas compté. *Elle te regarde, presque inquiète.* Pas un seul pas.
> Tu pensais à quoi ? | À ce que j\u2019allais te dire. \u2026 Je crois que, dans cette direction-là, je ne peux pas me perdre.
> Il y en a combien ? | Je ne sais pas. *Elle sourit. Au moins quatre millimètres.* Et je ne veux pas le savoir.`})

lien12('garde2',{aime:'brioche',indice:'Il suffit de l\u2019écouter : il en parle une fois par minute.',
 oh:'*Il la prend à deux mains. Il ferme les yeux. Il garde la brioche. La brioche est très bien gardée.*',merci:'C\u2019est pas une brioche, mais c\u2019est gentil. *Il mange.* C\u2019est même presque une brioche.',
 invite:'Viens manger chez nous. Moi, je suis à droite de la ligne. C\u2019est le côté où on a le droit de mettre les coudes. Viens tard : c\u2019est là que je suis réveillé.',table:`
*Il est assis dans le noir, la fenêtre ouverte, une couverture sur les genoux.* Viens. C\u2019est l\u2019heure où on garde pour de vrai.
> On garde quoi ? | *Il montre les fenêtres, une par une.* Elle, elle tousse. Lui, il lit trop tard. La petite a peur du volet. *Il montre le volet.* Je l\u2019ai calé hier.
> *S\u2019asseoir à côté.* | *Il partage la couverture. Il partage la brioche. Le silence, il te le laisse entier.*
*Vers deux heures, une lumière bouge à la taverne. Il lève sa brioche. En face, quelqu\u2019un lève un torchon.*`,coeur:`
*Il est réveillé. Complètement. On voit que ce n\u2019est pas la même personne.* Je vais te dire pourquoi je dors debout.
> Parce que tu veilles la nuit. | Tu le sais. *Il hoche la tête.* Personne ne le sait, sauf Hermine. Elle l\u2019a compté.
> Parce que c\u2019est confortable ? | *Il rit sans bruit.* Aussi. Mais surtout parce que la nuit, je ne dors pas.
La nuit, tout le monde a l\u2019âge de sa première peur. J\u2019entends les gens se lever, boire un verre d\u2019eau, se recoucher. Si je passe dehors, ils se recouchent plus vite.
> Et toi, qui te veille ? | *Il réfléchit. Il regarde la ligne de craie.* Quand je rentre, à l\u2019aube, ma couverture est pliée. Je ne la plie jamais.
> Tu es le meilleur garde. | Non. Je suis le plus lent. *Il bâille.* Ça laisse le temps de voir ce qui ne va pas.`})

lien12('perrine',{aime:'datte',indice:'Elle vend du sucré toute la journée, et elle rêve de celui qui a traversé trois mers.',
 oh:'UNE DATTE ! De chez Safiya ! *Elle la mange en trois fois.* C\u2019est comme un voyage, mais avec un noyau !',merci:'OH ! Quelqu\u2019un qui m\u2019apporte à manger, À MOI ! *Elle le raconte déjà à la rue.*',
 invite:'VIENS DÎNER ! À l\u2019heure du pain ! C\u2019est-à-dire à trois heures moins vingt ! Du matin ! Oui ! Mais d\u2019abord, on danse ! Apporte des chaussettes !',table:`
*Trois heures moins vingt. Le four ronfle. Aubry aussi, un peu, debout.* TES CHAUSSETTES ! Bien ! On y va !
> *Danser.* | *On glisse sur la farine. Perrine mène. Aubry suit en dormant. Il n\u2019a jamais marché sur un pied.*
> Je ne sais pas danser. | PERSONNE ne sait danser en chaussettes ! C\u2019est pour ça qu\u2019on n\u2019invite pas n\u2019importe qui !
*Quand le pain sort, vous êtes assis par terre, tous les trois, contre le four. On partage la première miche avec les doigts. Elle brûle. C\u2019est la meilleure.*`,coeur:`
*Elle ne crie pas. Elle essuie le comptoir, qui est propre.* Tu sais, le soir, quand je « perds » mes brioches ?
> Devant les bonnes portes. | *Elle rougit jusqu\u2019à la farine.* Qui te l\u2019a dit ? \u2026 Non. Ne réponds pas. C\u2019est moi. C\u2019est sûrement moi.
> Tu ne perds rien du tout. | Chut ! *Elle regarde autour d\u2019elle.* Officiellement, je suis très distraite.
Le matin, avant d\u2019ouvrir le volet, je compte jusqu\u2019à trois. Et j\u2019ai peur. Chaque matin. Qu\u2019il n\u2019y ait personne. *Elle lisse son tablier.* Toutes ces années, peur d\u2019un volet.
> Un matin, ce sera moi. | *Ses yeux brillent comme une croûte dorée.* Ne me dis pas quel jour. Comme ça, j\u2019y penserai tous les matins.
> Et après « trois » ? | Après, j\u2019ouvre. Et il y a toujours quelqu\u2019un. *Elle rit, elle renifle.* Tu vois que je ne suis pas distraite ! Je suis BÊTE !`})

lien12('aubry',{aime:'tisane',indice:'Il en boit pour ne pas dormir. Ça ne marche pas du tout.',
 oh:'Du tilleul\u2026 *Il respire la vapeur.* C\u2019est exactement ce qu\u2019il me f\u2026 *Il dort. La tasse est droite.*',merci:'Oh\u2026 merci. Je le mange tout de s\u2026 *Tu le rattrapes.*',
 invite:'Viens dîner avec nous. Je ferai du pain, évidemment. Je voulais aussi te dire que j\u2019ai pensé à une recette, très simple, il suffit de prendre un peu de',table:`
*Il pétrit les yeux fermés. Il te tend une boule de pâte sans se retourner.* C\u2019est vivant. Dis-lui bonjour.
> *Pétrir doucement.* | *La pâte respire sous tes mains.* Tu vois\u2026 On ne la force pas. On lui explique.
> *Taper dedans.* | Non, non, non\u2026 *Il pose ses mains sur les tiennes. Elles sont très chaudes.* On la borde.
*Un pain de plus sort du four. Il est pour « personne ». Ce soir, « personne » le mange avec lui, sur le pas de la porte.*`,coeur:`
*Il ne dort pas. Il te regarde arriver. C\u2019est presque inquiétant.* Je me suis levé exprès. Enfin, je ne me suis pas couché. C\u2019est pareil.
> Qu\u2019est-ce qu\u2019il y a ? | Rien. C\u2019est pour ça. *Il s\u2019assoit sur le sac de farine.* Il n\u2019y a rien, et je voulais que tu sois là.
> Tu veux que je te remplace ? | *Il rit. Un petit nuage de farine.* Non. Tiens-moi éveillé cinq minutes. C\u2019est tout ce que je demande.
Quand j\u2019étais apprenti, un homme passait chaque matin. Il n\u2019avait pas un sou. Mon maître disait : « Il y en a un de trop, monsieur. Vous nous rendriez service. » Chaque matin, il y en avait un de trop.
> Et tu continues. | L\u2019homme ne vient plus. Mais le pain ne le sait p\u2026 *Ses yeux se ferment. Il les rouvre, très fort.* \u2026pas.
> C\u2019est pour ça que tu te lèves. | Perrine croit que c\u2019est le beurre. *Il pose sa tête sur ton épaule.* Ne lui dis rien. C\u2019est aussi le b\u2026
*Il dort. Tu ne bouges pas. Le pain lève.*`})

lien12('colas',{aime:'tourte',indice:'Pour lui, le poireau mérite mieux que la soupe. Une croûte, par exemple.',
 oh:'De la tourte aux poireaux ! *Il la pèse dans sa main. Sans le pouce.* Voilà des poireaux qui ont réussi.',merci:'Ah, c\u2019est gentil. *Il renifle.* Ça ne vient pas de mon jardin. Je pardonne.',
 invite:'Soupe à la maison. Il y en a trois, parce qu\u2019on n\u2019est pas d\u2019accord. Tu goûteras les trois et tu ne diras rien. C\u2019est ce qu\u2019on appelle la paix.',table:`
*Trois marmites. Trois louches. Trois regards.* Goûte. Et surtout, garde un visage de pierre.
> *Goûter les trois, sans ciller.* | *Colas, Thibaud et Martin te fixent. Rien. Pas un cil.* \u2026 C\u2019est du grand art. On ne saura jamais. C\u2019est parfait.
> *Les mélanger dans ton bol.* | *Un silence terrible. Colas trempe sa cuillère dans ton bol. Thibaud aussi. Martin aussi.* \u2026 Faut pas que ça se sache. C\u2019est très bon.
*Avant que tu partes, il te montre Marguerite. Elle a une petite couverture.* C\u2019est pour le principe.`,coeur:`
*Il a planté sa pelle à côté de toi. Il s\u2019appuie dessus.* J\u2019ai lu la pelle.
> Le poème ? | « J\u2019ai chauffé la nuit »\u2026 Je l\u2019ai appris par c\u0153ur. Je le dis aux poireaux. Ils poussent mal, mais ils ont de la conversation.
> Toute la pelle ? | Les deux côtés. *Il tapote le manche.* Dix ans que je bêche avec un poème. Personne ne me l\u2019avait dit.
Tu vois, mon père parlait aux choux. Moi, je trouvais ça bête. *Il remet une motte bien à plat.* C\u2019est à nous qu\u2019il parlait. On était derrière les choux, c\u2019est tout.
> Qu\u2019est-ce qu\u2019il disait ? | « Poussez pas trop vite. » *Il se mouche.* C\u2019est la poussière.
> Tu lui parles, toi ? | Tous les jours. Le long de la troisième rangée. *Il baisse la voix.* C\u2019est lui qui me dit quand arroser.`})

lien12('thibaud',{aime:'bretzel',indice:'Il choisit ce qu\u2019il mange à l\u2019oreille.',
 oh:'*Il le casse près de son oreille. Crac.* Ah ! Ça, ça s\u2019entend. C\u2019est le meilleur goût que je connaisse.',merci:'Merci ! Ça sent\u2026 *Il te regarde.* Dis-moi. Ça sent quoi ?',
 invite:'Viens goûter. J\u2019ai un nouveau fromage. Il s\u2019appelle Maurice. Il est très timide, il faut être plusieurs. On me dit qu\u2019il sent la noisette. « On », ce sera toi.',table:`
*Maurice est sur la table, sous une cloche. Thibaud soulève la cloche. Colas sort.* Alors ? Raconte-moi.
> La noisette. Et un peu la pluie. | *Il ferme les yeux.* La pluie sur quoi ? \u2026 Sur de la paille. Oui. Je le vois. Merci.
> C\u2019est\u2026 puissant. | Puissant comme un orage ou comme un oncle ? *Tu réfléchis : comme un oncle.* Ah ! Formidable ! C\u2019est Maurice tout craché !
*Tu lui racontes les odeurs, une par une. Il mange lentement. On dirait qu\u2019il écoute de la musique.*`,coeur:`
*Il coupe deux parts. Il te donne la grande.* Tu ne m\u2019as jamais demandé comment c\u2019était arrivé.
> Comment c\u2019est arrivé ? | Un rhume. Un rhume tout bête. En partant, il a tout emporté. La cave, le beurre, et le savon de ma mère.
> Je n\u2019osais pas. | Personne n\u2019ose. *Il sourit.* C\u2019était un rhume. En partant, il a tout emporté. La cave, le beurre, le savon de ma mère.
Le plus dur, ce n\u2019est pas le fromage. C\u2019est que je ne sentais plus venir la pluie. *Il rit.* Je sortais toujours sans capuche.
> Et maintenant ? | Maintenant, Martin frappe deux coups sur la cloison. Il croit que je crois que c\u2019est la maison qui craque.
> Je te dirai, moi. | Tu me le dis déjà. Quand tu entres, tu racontes l\u2019air sans t\u2019en rendre compte. \u2026 Aujourd\u2019hui, par exemple, il fait grand bleu.`})

lien12('martin',{aime:'pomme',indice:'Il en demande toujours deux. « Une pour moi, une pour\u2026 moi aussi. »',
 oh:'*Il la coupe en deux. Il hésite. Il te tend une moitié.* Orage dit\u2026 que c\u2019est mieux à trois.',merci:'Oh. Pour moi ? \u2026 Vraiment ? \u2026 *Il vérifie qu\u2019il n\u2019y a personne derrière lui.*',
 invite:'Je voulais te demander si tu. Enfin, si tu n\u2019as rien de. Il y aura de la soupe. Voilà. (C\u2019est une invitation. J\u2019ai relu, on ne voit pas bien.)',table:`
*Il a préparé une phrase. Il l\u2019a écrite dans sa main. Il a transpiré. Elle s\u2019est effacée.*
> Bonsoir, Martin. | *Il souffle.* Bonsoir. Voilà. C\u2019était ça, la phrase. Tu l\u2019as dite mieux que moi.
> *Attendre tranquillement.* | *Une minute. Deux.* \u2026 Bonsoir. *Il l\u2019a retrouvée tout seul. Il a l\u2019air d\u2019avoir sauté une haie.*
*Après la soupe, vous allez dire bonne nuit à Orage. Martin le dit à voix haute. Devant toi. Sans rougir. Presque.*`,coeur:`
*Il brosse un cheval qui n\u2019est pas là. C\u2019est plus facile, les mains prises.* Avant, je préparais tout. Les bonjours. Les mercis. J\u2019en avais un cahier.
> Et maintenant ? | Maintenant, le cahier cale la porte de l\u2019écurie. *Sa main s\u2019arrête.* C\u2019est toi qui as fait ça. Je voulais que tu le saches.
> Un cahier de bonjours ? | Trente pages. « Bonjour, beau temps. » « Bonjour, moins beau temps. » *Il rit. Il s\u2019arrête, surpris de rire.*
Les chevaux, ils savent quand on a peur. Ils se moquent pas. Ils attendent que ça passe. *Il te regarde en face.* Toi aussi, tu attendais. J\u2019avais cru que c\u2019était un truc de cheval.
> C\u2019est un compliment ? | C\u2019est\u2026 oui. C\u2019est le plus gros que j\u2019aie.
> Tu n\u2019as plus besoin de cahier. | *Il te serre la main. Trois fois de suite, pour être sûr.* Voilà. Ça, c\u2019était pas dedans.`})

lien12('mahaut',{aime:'epices',indice:'Elle adore ce qui vient des fleurs, une fois que les abeilles ont fait le travail.',
 oh:'Du pain d\u2019épices ! Du miel ! *Elle croque. Le poivre arrive.* A\u2026 a\u2026 *Elle rit et elle éternue en même temps.*',merci:'C\u2019est pour m\u2026 a\u2026 *Elle lève un doigt. Tu attends.* \u2026merci.',
 invite:'Viens dîner ! Florimond chantera la première moitié de quelque chose. La table est couverte de fl\u2026 de fleurs. Pardon pour les taches.',table:`
*La table est couverte de fleurs. Elle s\u2019assoit à l\u2019autre bout, un mouchoir par main.* Elles sont belles, hein ? De près ?
> *Lui en décrire une.* | *Tu racontes la pivoine. « Froissée comme un lit du dimanche. » Elle écoute comme on respire.* Oh\u2026 C\u2019est ça. C\u2019est exactement ça.
> On pourrait les enlever. | Jamais ! *Elle attend. Ça passe.* On n\u2019enlève pas ce qu\u2019on aime parce que ça pique.
*Florimond chante jusqu\u2019au milieu du couplet. Mahaut éternue la fin. C\u2019est en rythme.*`,coeur:`
*Elle a posé la rose noire entre vous. Elle se tient tout près.* Regarde. *Elle y met le nez. Rien. Pas un éternuement.*
> Elle sent quoi ? | *Elle ne répond pas tout de suite. Elle a six ans.* Elle sent\u2026 comme quand on ouvre une fenêtre. J\u2019avais bonne mémoire.
> Onze ans pour ça. | Onze ans, et quarante-trois roses qui m\u2019ont fait pleurer. *Elle rit.* De deux façons.
Tout le monde me demande : « Pourquoi fleuriste, si ça te fait mal ? » *Elle hausse les épaules.* On ne demande jamais aux marins pourquoi la mer.
> Parce que c\u2019est beau. | Parce que c\u2019est beau. Voilà. Il fallait juste quelqu\u2019un pour le dire sans point d\u2019interrogation.
> Parce que ça vaut le coup. | *Elle éternue. Une seule fois. Très fort.* Largement.`})

lien12('florimond',{aime:'sureau',indice:'Pour la voix, dit-il. Il en boit surtout entre deux couplets. Il a beaucoup d\u2019entre-deux.',
 oh:'\u266a Ô doux sirop, ô violet br\u2026 \u266a *Il boit avant de trouver la rime.*',merci:'Un présent ! J\u2019en ferai un couplet. Enfin, j\u2019en ferai un début.',
 invite:'\u266a Viens-t\u2019en ce soir à la maison, on y mangera du jambon, et si la lune est en visite, nous lui dirons \u266a (La suite au dessert.)',table:`
*Il a mis la table en rimes : assiette et fourchette, pichet et buffet.* Assieds-toi là. En face, c\u2019est la gouttière. Nous sommes un duo.
> *Écouter la gouttière.* | *Plic. Ploc. Plic.* Elle tient la mesure mieux que moi. Quand il ne pleut pas, je ne sais plus où j\u2019en suis.
> Et la suite de la chanson ? | Au dessert ! *Au dessert, il dit : « Au café. » Au café, il dit : « Quelle belle soirée. »*
*Dans l\u2019escalier, en partant, tu entends la suite. Il la chante tout bas, pour la gouttière.*`,coeur:`
*Son luth est sur ses genoux. Il ne joue pas.* On me demande toujours la fin. Toi, tu écoutes le début comme si c\u2019était fini.
> J\u2019aime bien les débuts. | *Il gratte une corde, une seule.* Alors tu es la personne idéale.
> Je me suis posé la question. | *Il sourit.* C\u2019est honnête. C\u2019est même mieux.
J\u2019ai fini une chanson, une fois. Elle disait au revoir à quelqu\u2019un. Je l\u2019ai très bien finie. *La corde s\u2019éteint.* Et la personne est partie. Depuis, tant que je ne finis pas, personne ne s\u2019en va.
> Je ne m\u2019en vais pas. | *Il joue. Il arrive à l\u2019endroit où il s\u2019arrête toujours. Il te regarde. Il joue une note de plus.* \u2026 Voilà. Une. Demain, peut-être deux.
> On part quand même, parfois. | Oui. *Il hoche la tête.* Mais on revient pour savoir la suite. J\u2019ai remarqué ça.`})

lien12('ysee',{aime:'miche',indice:'N\u2019importe quoi, pourvu que ça se mange en regardant en l\u2019air.',
 oh:'Du pain ! *Elle mord dedans. Elle a l\u2019air surprise.* J\u2019avais faim ! C\u2019était donc ça ! Je cherchais depuis mardi.',merci:'Merci. Je le mets là pour ne pas l\u2019oublier. *Elle le pose sur sa tête. Elle l\u2019oublie.*',
 invite:'Viens dîner hier. Non, demain. Attends, je regarde. \u2026 Viens quand Jupiter sera au-dessus de la cheminée. S\u2019il y a des nuages, viens quand même : on l\u2019imaginera.',table:`
*La soupe est froide. Elle est de mardi. On n\u2019est pas mardi.* Assieds-toi ! Pas là, c\u2019est Saturne.
> *Pousser Saturne avec précaution.* | Merci ! La dernière fois, quelqu\u2019un s\u2019est assis dessus. J\u2019ai dû recalculer tout l\u2019hiver.
> C\u2019est de la soupe ou de l\u2019encre ? | *Elle goûte les deux bols.* \u2026 Celui-ci. Presque sûr. *Elle a la langue bleue.*
*Vous montez sur le toit avec les cuillères. Elle nomme les étoiles. Tu nommes celles qui restent.*`,coeur:`
*Elle a soufflé toutes les chandelles. Elle ne se cogne nulle part. Dans le noir, elle sait où sont les choses.* Viens. Regarde par là.
> *Regarder.* | *Une étoile. Pas plus grosse qu\u2019une autre.* C\u2019est elle. Celle que mon grand-père avait dessinée sur mon berceau.
> Qu\u2019est-ce que je dois voir ? | Rien d\u2019extraordinaire. C\u2019est ça qui est extraordinaire. C\u2019est celle que mon grand-père avait dessinée sur mon berceau.
Plus de quatre mille étoiles, pour en retrouver une. Et tu sais ce que j\u2019ai fait ? *Elle rit tout bas.* J\u2019ai couru le dire à quelqu\u2019un. Je me suis cognée dans ta porte.
> C\u2019était toi, le bruit ! | C\u2019était moi. Et le réverbère. Et un seau.
> Et maintenant, tu cherches quoi ? | *Elle cherche ta main dans le noir. Elle la trouve du premier coup.* Rien. Je regarde.`})

lien12('tibere',{aime:'epices',indice:'Page trois cent deux : « On lui apporta ce qu\u2019il aimait, et cela piquait un peu. »',
 oh:'« On lui apporta du pain d\u2019épices. » Page trois cent deux. *Il vérifie. Il mange la preuve.*',merci:'« Et ce geste le toucha. » Ce n\u2019était pas écrit. J\u2019ajoute.',
 invite:'« Ce soir-là, quelqu\u2019un vint dîner. » Je l\u2019ai écrit hier. Il faut donc que tu viennes, sinon je dois tout barrer. Il y aura de la soupe (voir chapitre neuf).',table:`
*Il lit à voix haute pendant que tu fais.* « On s\u2019assit, et l\u2019on prit la cuillère de la main droite. »
> *Prendre la cuillère de la main gauche.* | *Il barre. Il récrit. Il barre encore.* Oh, j\u2019adore ça. On n\u2019avait pas fait mieux depuis l\u2019an vingt.
> *Prendre la cuillère de la main droite.* | *Il ferme le livre, ému.* À mon âge, qu\u2019une seule chose se passe comme prévu, c\u2019est un dessert.
*À la fin, il écrit une ligne. Il souffle dessus. « Il y avait de la soupe. Et quelqu\u2019un. »*`,coeur:`
*Le grand livre est fermé. Tu ne l\u2019avais jamais vu fermé.* Assieds-toi. Je vais te lire une page que je n\u2019ai pas écrite.
> Comment fais-tu ? | *Il ouvre une page blanche.* Comme ça. On la regarde. Elle attend. C\u2019est demain.
> *Regarder la page blanche.* | *Il suit ton regard.* Tu la vois ? C\u2019est demain. Elle est belle, hein ? Je n\u2019ai pas encore mis de taches.
Toute ma vie, j\u2019ai écrit d\u2019avance pour ne pas avoir peur. *Il caresse le papier.* Et puis il y a eu toi, page six cent. Tu ne fais jamais ce que j\u2019écris. \u2026 C\u2019est reposant.
> Pardon pour les ratures. | Ne demande pas pardon. Ce sont mes plus belles pages. On voit qu\u2019il y avait quelqu\u2019un en face.
> Qu\u2019est-ce qui vient après ? | Je ne sais pas. *Il le dit comme on dit « il neige ».* Je ne sais pas du tout.`})

lien12('nine',{aime:'bretzel',indice:'« Noué trois fois, comme une bonne histoire. » C\u2019est elle qui le dit. À tout le monde.',
 oh:'Un bretzel ! *Elle cherche où ça commence.* C\u2019est comme une rumeur ! Sauf que celle-là, on peut la manger !',merci:'Merci ! Je ne le dirai à personne. *Elle regarde déjà qui passe.*',
 invite:'Viens dîner chez nous ! Bertrande dit que non, mais elle a sorti trois assiettes. Ne dis pas que je te l\u2019ai dit. Je ne te l\u2019ai pas dit. C\u2019est ce soir.',table:`
*Elle ouvre la porte avant que tu frappes.* Je savais que c\u2019était toi ! Entre, j\u2019ai une nouvelle. Une VRAIE.
> Raconte. | Bertrande a ri. *Bertrande, au fond, ne rit pas.* Mardi. À dix heures. Deux secondes. J\u2019ai un témoin : c\u2019est moi.
> Je sais garder un secret. | Moi aussi ! \u2026 Bon. Moi, non. Mais toi, oui. *Elle te chuchote quelque chose. C\u2019est une recette. Elle est bouleversée.*
*On mange. Bertrande sert. Nine parle. Personne n\u2019écoute vraiment. Tout le monde est bien.*`,coeur:`
*Elle ne dit rien. Rien du tout. Depuis au moins une minute. Tu commences à t\u2019inquiéter.*
> Nine ? | Chut. J\u2019essaie. *Elle tient encore dix secondes.* \u2026 Voilà. C\u2019est pour ça que je parle. Quand je me tais, j\u2019entends le lavoir.
> *Te taire aussi.* | *Vous vous taisez ensemble. Elle respire.* D\u2019habitude, quand c\u2019est silencieux, j\u2019entends le lavoir. Là, j\u2019entends juste toi.
On m\u2019a trouvée là-bas, dans un panier. Personne n\u2019a su me dire qui m\u2019avait laissée. Alors j\u2019ai demandé à tout le monde. *Elle hausse les épaules.* C\u2019est comme ça que ça a commencé. Je cherchais une nouvelle.
> Tu l\u2019as trouvée ? | Non. J\u2019en ai trouvé des milliers d\u2019autres. *Elle compte les fenêtres allumées.* Je sais ce que mangent tous ces gens. C\u2019est un peu comme une famille, non ?
> Mathurine t\u2019a gardée. | Oui. *Tout bas.* Elle a dit : « Tiens, celle-là n\u2019est pas sale. » C\u2019est la plus belle nouvelle que j\u2019aie jamais répétée.`})

lien12('bertrande',{aime:'sardine',indice:'Elle a passé sa vie dans l\u2019eau douce. Elle rêve de l\u2019autre.',
 oh:'Sardine. *Elle la regarde dans les yeux. Elle la mange.* Elle savait nager, elle.',merci:'Bon. C\u2019est sec. C\u2019est un bon début.',
 invite:'Dîner. Chez nous. J\u2019ai prévu large : Nine parle beaucoup, ça creuse. Essuie tes pieds.',table:`
*Tout est propre. Même l\u2019air est propre.* Assis. *Elle te sert. C\u2019est trop. Elle rajoute une louche.*
> Merci, c\u2019est assez. | *Elle te regarde. Elle regarde l\u2019assiette. Elle rajoute une louche.* Voilà. C\u2019est assez.
> *Finir l\u2019assiette.* | *Elle hoche la tête, une fois. Nine te fait signe que c\u2019est une ovation.*
*En partant, tu trouves tes gants dans ta poche. Ils sont lavés. Ils sont même recousus. Elle nie.*`,coeur:`
*Elle a les pieds dans un baquet d\u2019eau froide. À côté, il y a un deuxième baquet.* Enlève tes bottes.
> *Les enlever.* | *L\u2019eau est glacée. Elle, elle ne bouge pas.* On s\u2019habitue. C\u2019est comme les gens.
> Elle est froide ? | Oui. *Un temps.* Enlève-les quand même.
Trente ans que je tords le linge des autres. Je connais toutes les taches. Le vin, c\u2019est la joie. La terre, c\u2019est les genoux. Le sel, on croit que c\u2019est la mer. C\u2019est pas toujours la mer.
> Et sur mes affaires ? | De l\u2019herbe. De la poussière. Un peu de sel. *Elle regarde l\u2019eau.* Je l\u2019ai enlevé. J\u2019ai rien dit.
> Tu gardes tous ces secrets ? | Je les rince. *C\u2019est une évidence.* Après, c\u2019est propre. On peut remettre.`})

lien12('anselme',{aime:'tourte',indice:'« À la Grande Coupe, on en mangeait des comme ça ! » Il écarte les bras. Ils ne suffisent pas.',
 oh:'Une tourte ! *Il la mesure.* Elle est petite. Dans dix ans, je dirai qu\u2019il fallait deux chevaux pour la porter.',merci:'Ah ! De mon temps, on n\u2019offrait pas. On lançait !',
 invite:'Ce soir, dîner de champions ! Clarisse arbitre, Lison triche, et moi je raconte la finale. Mon récit dure deux heures. C\u2019est plus long que la vraie.',table:`
*Coup de sifflet. On s\u2019assoit.* Donc ! La finale ! Il y avait un géant !
> Grand comment ? | Trois mètres ! *Clarisse lève un sourcil.* Deux mètres soixante ! *L\u2019autre sourcil.* \u2026 Deux mètres dix. Assis.
> Il faisait beau ? | *Il te fixe.* C\u2019est la première fois qu\u2019on me le demande. \u2026 Il pleuvait. Un peu. On a ri.
*Au dessert, Lison raconte la finale à son tour. Dans sa version, c\u2019est le chat qui gagne. Anselme prend des notes.*`,coeur:`
*Gustave dort sur son genou. Il parle bas pour ne pas le réveiller. Il n\u2019exagère rien.* Elle riait très fort, ma femme.
> Pendant la finale ? | Quand j\u2019ai ôté mon heaume. J\u2019étais troisième, la bouche pleine de sable. Et toute l\u2019arène s\u2019est retournée vers ce rire. Je me suis dit : « Voilà. J\u2019ai gagné. »
> Raconte-moi. | J\u2019étais troisième, la bouche pleine de sable. J\u2019ai ôté mon heaume. Et elle a ri si fort que toute l\u2019arène s\u2019est retournée. Je me suis dit : « Voilà. J\u2019ai gagné. »
Si j\u2019invente des géants, c\u2019est qu\u2019avec une histoire trop vraie, les gens baissent les yeux. *Il caresse l\u2019oiseau.* Alors je mets trois mètres. Ils rient. Et moi, pendant qu\u2019ils rient\u2026 je l\u2019entends un peu.
> Raconte encore la finale. | *Il se redresse. Ses yeux s\u2019allument.* Il faisait QUATRE mètres !
> *Rire très fort.* | *Gustave s\u2019envole. Anselme ne bouge plus. Il te prend la main.* Voilà. Voilà. C\u2019est ça.`})

lien12('clarisse',{aime:'pomme',indice:'Elle la coupe en quatre parts égales. Elle a un instrument pour ça.',
 oh:'Une pomme. *Elle la coupe en quatre. Elle pèse les quarts.* Équitable. *Elle te donne le plus gros. Elle croit que tu ne l\u2019as pas vu.*',merci:'Cadeau recevable. *Elle l\u2019inscrit.*',
 invite:'Art. 1 : dîner. Art. 2 : le récit de la finale est limité à deux heures. Art. 3 : Lison peut tricher jusqu\u2019au fromage. Art. 4 : viens.',table:`
*Elle siffle la fin de l\u2019entrée. Elle hésite. Elle pose son sifflet à côté de ton verre.* Garde-le. Je voudrais essayer un repas sans.
> Je le garde. | *Lison met les coudes sur la table. Anselme parle la bouche pleine. Clarisse tient bon. Son \u0153il gauche clignote un peu.*
> *Le mettre dans ta poche.* | *Elle suit le sifflet des yeux. Puis elle se ressert. Deux fois. Sans noter.*
*Au fromage, Lison gagne une partie en trichant comme jamais. Clarisse applaudit. Tout le monde se fige.* Quoi ? C\u2019était très beau.`,coeur:`
*Elle a sorti le règlement. Elle l\u2019ouvre à la dernière page.* Il y a un article que je n\u2019ai jamais lu à personne. C\u2019est moi qui l\u2019ai ajouté. Au crayon.
> Lis-le. | *Elle s\u2019éclaircit la voix. Deux fois.* « Article dernier. L\u2019arbitre est une personne. »
> Tu as changé le règlement ?! | Je sais. *Elle est presque pâle.* « Article dernier. L\u2019arbitre est une personne. » Voilà. C\u2019est fait.
Quand on juge, on se tient au bord. On voit très bien. Mais on n\u2019est jamais dedans. *Elle referme le livre.* Toi, tu m\u2019as parlé comme si j\u2019étais dedans.
> Tu y es. | *Elle regarde ses pieds. Elle avance d\u2019un pas. Un seul.* \u2026 Exact.
> Tu peux rester au bord, aussi. | Oui. Mais maintenant, c\u2019est moi qui décide. *Elle souffle.* C\u2019est vertigineux.`})

lien12('lison',{aime:'dragees',indice:'Elle les prend pour jouer aux billes. Ensuite, elle perd exprès, et elle mange les billes.',
 oh:'DES DRAGÉES ! *Elle en cache trois, elle en mange deux, elle en pose une devant Moustique.* Lui, il fait semblant.',merci:'Merci ! Moustique aussi, il dit merci. *Moustique n\u2019a rien dit.*',
 invite:'Chapitre mille et un ! Le chevalié {nom} vien manjé chez nous ! Y a des nouilles ! C\u2019est écri, donc sa ce passe pour de vrai !',table:`
*Elle a écrit un menu. « Entrée : des nouilles. Plat : des nouilles. Dessert : surprise. »*
> C\u2019est quoi, la surprise ? | *Elle regarde à gauche. À droite.* \u2026 Des nouilles. Avec du sucre. Le dis pas à Maman.
> J\u2019adore les nouilles. | *Elle raye « nouilles » et elle écrit « FESTIN ».* T\u2019es mon personnage préféré. Après Moustique.
*Elle te lit le chapitre mille. C\u2019est très long. Moustique meurt quatre fois. Il s\u2019en remet toujours.*`,coeur:`
*Elle a rangé son épée de bois. Elle a mis un vrai ruban. C\u2019est important.* J\u2019ai une question de grande.
> Vas-y. | Quand tu gagnes\u2026 l\u2019autre, il est triste ? *Elle a l\u2019air d\u2019avoir attendu longtemps avant de la poser.*
> Je t\u2019écoute. | Quand on gagne\u2026 l\u2019autre, il pleure, après ? Dans son lit ?
Parce que moi, je triche. Tout le temps. Mais des fois, je triche à l\u2019envers. Pour que Milo gagne. *Elle tord son ruban.* C\u2019est quand même tricher ?
> Non. C\u2019est autre chose. | C\u2019est quoi, alors ? \u2026 *Elle n\u2019attend pas la réponse. Elle l\u2019a trouvée.* C\u2019est quand on aime bien la tête qu\u2019il fait.
> Oui. C\u2019est de la belle triche. | DE LA BELLE TRICHE ! *Elle court l\u2019écrire. Elle revient.* Merci. Tu seras dans le chapitre deux mille.`})

lien12('guilhem',{aime:'datte',indice:'Il en achète une, il en revend la moitié, il garde le noyau. « On ne sait jamais. »',
 oh:'Une datte ! Je te la rachète le double ! \u2026 *Il l\u2019a déjà mangée.* Je te dois le double.',merci:'Gratuit ? *Il retourne l\u2019objet, il cherche le piège.* Tu es redoutable en affaires.',
 invite:'OFFRE EXCEPTIONNELLE ! Un dîner complet, zéro pièce, repris si l\u2019on n\u2019est pas content ! Il ne reste qu\u2019une place ! (Il n\u2019y en avait qu\u2019une.)',table:`
*La table penche. La soupe aussi. Pernelle la trouve très droite.* Admire ! Table inclinée, vue plongeante ! Ça se paie, ça !
> *Caler la table avec ta cuillère.* | *Pernelle et Guilhem se regardent.* \u2026 On n\u2019y avait jamais pensé. *Ils ont l\u2019air un peu déçus.*
> C\u2019est combien ? | Pour toi ? *Il ouvre la bouche. Il la referme.* \u2026 Rien. C\u2019est affreux. Je n\u2019arrive pas à trouver un prix.
*Après manger, il passe trois fois devant le clou où il accroche son sac, pour que tu le voies bien. Un clou à lui. Dans un mur.*`,coeur:`
*Le sac « pas à vendre » est ouvert sur la table. Il ne l\u2019ouvre jamais.* Approche. On regarde, on ne touche pas. \u2026 Si. Touche.
> Qu\u2019est-ce que c\u2019est ? | Un bouton. Une clef. Un bout de nappe. *Il les range dans l\u2019ordre.* Des endroits où on m\u2019a dit « reste ».
> *Toucher doucement.* | *Un bouton. Une clef. Un bout de nappe.* À chaque fois qu\u2019on m\u2019a dit « reste », j\u2019ai pris un petit quelque chose. Et je suis parti.
Un marchand, ça ne reste pas. Si on reste, les gens voient qu\u2019on n\u2019a rien à vendre. *Il rit. Il s\u2019arrête.* Et ici, ils ont vu. Et ils m\u2019ont redonné de la soupe.
> Alors reste. | *Il cherche quelque chose à prendre. Il regarde la maison tout entière.* \u2026 C\u2019est trop gros pour le sac.
> Tu as planté un clou. | Un clou ! Moi ! *Il baisse la voix.* J\u2019en ai acheté un deuxième. Il est pour ton chapeau.`})

lien12('pernelle',{aime:'tomme',indice:'Elle la taille au ciseau à bois. Ça fait des parts intéressantes.',
 oh:'De la tomme ! *Elle en coupe un coin. Elle le glisse sous le pied de la table. Elle mange le reste.* Les deux sont parfaits.',merci:'C\u2019est droit, ça. *Elle le regarde de tous les côtés.* C\u2019est trop droit. Qui a fait ça ?',
 invite:'Viens dîner. J\u2019ai fait une chaise pour toi. Elle a quatre pieds. Trois touchent le sol, mais jamais les mêmes. C\u2019est plus vivant.',table:`
*Ta chaise est prête. Elle a même un dossier. Des deux côtés.* Essaie. Franchement.
> *S\u2019asseoir en toute confiance.* | *Elle craque. Elle tangue. Elle tient.* Tu vois ! Il suffisait d\u2019y croire ! *Elle, elle n\u2019y croyait pas du tout.*
> *S\u2019asseoir tout doucement.* | *La chaise bascule d\u2019un côté, de l\u2019autre, et s\u2019arrête.* C\u2019est elle qui choisit. Elle t\u2019aime bien.
*Elle te sert dans l\u2019assiette du haut. Il n\u2019y a pas d\u2019assiette du haut. C\u2019est la table.*`,coeur:`
*Elle a posé sa règle devant toi. La vieille. Celle qui est trop courte.* Tu sais d\u2019où elle vient ?
> De ton père ? | *Elle ne demande pas comment tu le sais.* Il l\u2019avait cassée. Il m\u2019a dit : « Elle est encore bonne. » Il n\u2019a jamais su dire qu\u2019il avait cassé quelque chose.
> Non. Raconte. | De mon père. Il l\u2019avait cassée sur son genou, un jour de colère. Il me l\u2019a donnée en disant : « Elle est encore bonne. »
On m\u2019a proposé des règles neuves. Cent fois. *Elle passe le pouce sur le bout cassé.* Avec une règle neuve, je ferais des tables droites. Et plus rien ne pencherait vers lui.
> Garde-la. | Je la garde. *Elle renifle.* Tout ce que je fais est un peu trop court. C\u2019est pour ça que les gens se rapprochent.
> Tes tables sont très bien. | Elles sont affreuses. *Elle sourit de travers.* Mais on y met les coudes. C\u2019est obligé, sinon on glisse.`})

lien12('safiya',{aime:'tarte',indice:'Elle a goûté à tout ce qui vient de loin. Ce qui l\u2019étonne, c\u2019est ce qui vient d\u2019à côté.',
 oh:'Une tarte aux pommes. *Elle la respire avant de la toucher.* Le verger, la pluie, un couteau de grand-mère. Tu viens de m\u2019offrir un pays.',merci:'Merci. Je te dois une histoire. *Elle la cherche.* « Quelqu\u2019un donna, sans qu\u2019on lui demande. » Voilà.',
 invite:'Ce soir, je cuisine la fenêtre ouverte. Si tu sens la cannelle, c\u2019est prêt. Si tu sens le brûlé, c\u2019est que je lisais. Viens dans les deux cas.',table:`
*On mange autour d\u2019un seul plat. Elle te montre : on prend devant soi.* Ce qui est au milieu, on le laisse à celui qui arrive.
> Qui arrive ? | *On frappe. C\u2019est Yann, avec du pain, et l\u2019air de s\u2019excuser d\u2019exister.* Voilà.
> *Laisser le milieu.* | *Elle pousse vers toi le meilleur morceau.* Celui qui laisse, on le sert. C\u2019est la vraie règle.
*Au thé, elle te demande une histoire. N\u2019importe laquelle. Elle l\u2019écrit au crayon, très vite, la tête penchée.*`,coeur:`
*Le grand livre est ouvert sur ses genoux. Il ne reste qu\u2019une page blanche.* J\u2019ai toujours dit que la plus belle histoire serait la suivante.
> Et maintenant ? | Maintenant, j\u2019ai peur de l\u2019écrire. *Elle referme à moitié.* Après la dernière page, il faudra bien que je défasse mes valises.
> Il faut un autre livre. | *Elle rit.* Tu parles comme un marchand de papier. \u2026 Non. Après la dernière page, il faudra bien que je défasse mes valises.
J\u2019ai traversé trois mers pour retrouver une odeur. Elle était derrière mon propre volet, un soir de soupe. *Elle te tend la plume.* Écris-la, toi. Une ligne suffit.
> « Elle est arrivée. » | *Elle lit. Elle relit. Elle souffle sur l\u2019encre, longtemps, pour que ça sèche, ou pour ne rien dire.*
> « Elle a ouvert la fenêtre. » | *Elle pose la main sur la page.* \u2026 C\u2019est la plus courte du livre. C\u2019est la seule que je ne vendrai pas.`})

lien12('goulven',{aime:'tarte',indice:'On lui en laisse parfois une part sur la fenêtre. Il dit que ce sont les mouettes.',
 oh:'*Il regarde la tarte. Il regarde la mer. Il coupe la tarte en deux avec son couteau à poisson.* Hmpf. *C\u2019est un très grand « hmpf ».*',merci:'Hmpf.',
 invite:'Soupe. Six heures.',table:`
*Deux bols. Un banc. La mer fait la conversation.*
> *Manger sans rien dire.* | *Il te ressert. Sans rien dire. Vous êtes d\u2019accord sur tout.*
> C\u2019est bon. | *Il lève sa cuillère. Il la baisse.* \u2026 Rozenn. *Il veut dire que c\u2019est sa recette.*
*Trois coups, de l\u2019autre côté du mur. Il répond : deux. Il te montre le mur du menton. Tu frappes un coup. On te répond, très fort.*`,coeur:`
*Il répare un filet. Il te donne l\u2019autre bout. Vous tirez chacun de votre côté. C\u2019est long.* \u2026 La corde a pas cassé.
> Je sais. | *Il hoche la tête. Il n\u2019a pas l\u2019air surpris. Il a l\u2019air plus léger.*
> Laquelle ? | *Il montre le large du menton.* Celle-là. *Tu comprends. Il voit que tu comprends. Il refait un n\u0153ud.*
Trente ans qu\u2019on le cherchait. Je l\u2019ai eu. Là. *Il ouvre la main.* Il m\u2019a regardé. J\u2019ai pensé : si je le remonte, demain, on cherche quoi ?
> Tu l\u2019as relâché. | Hmpf. *Un temps.* Et j\u2019ai menti. *Il tire sur le fil.* Ça m\u2019a coûté cher, pour un poisson.
> Tu as eu peur. | *Il regarde ses mains.* Ouais. \u2026 Pas du poisson.
*C\u2019est la plus longue conversation de sa vie. Il en est tout essoufflé.*`})

lien12('rozenn',{aime:'nougat',indice:'C\u2019est la seule chose au monde qui l\u2019empêche de crier.',
 oh:'DU NOUG\u2026 *Elle mord. Le quai devient silencieux. Au loin, on entend une mouette étonnée.*',merci:'C\u2019EST POUR MOI ?! MERCI ! T\u2019AS MANGÉ, TOI, AU MOINS ?!',
 invite:'TU ES MAIGRE COMME UN HARENG ! VIENS DÎNER ! IL Y A DE LA SOUPE DE POISSON, DU POISSON, ET POUR CEUX QUI N\u2019AIMENT PAS LE POISSON, LA PORTE !',table:`
ASSIEDS-TOI ! MANGE ! *L\u2019assiette arrive avant toi.* C\u2019EST BON ? DIS QUE C\u2019EST BON !
> C\u2019EST BON !!! | *Un silence. Yann a lâché sa fourchette. Rozenn te regarde, les yeux humides.* \u2026 Enfin quelqu\u2019un qui parle normalement.
> C\u2019est très bon. | QUOI ?! *Yann répète, un tout petit peu plus fort.* AH ! BIEN SÛR QUE C\u2019EST BON !
*À vingt et une heures vingt, elle frappe trois coups au mur. On lui en répond deux. Elle finit sa soupe. Elle ne crie plus de la soirée.*`,coeur:`
*Elle chuchote. Tu dois te pencher.* Approche. Je ne sais pas faire ça longtemps.
> Qu\u2019est-ce qui se passe ? | Rien. Je voulais voir si tu m\u2019entendais quand même. *Elle a une toute petite voix. Elle est jolie.*
> *Te pencher.* | *Elle a une toute petite voix. Elle est jolie. On dirait qu\u2019elle l\u2019a gardée dans du papier.*
Chez nous, on était neuf. Pour avoir du pain, fallait crier. Après, il y a eu le quai, le vent, les bateaux. *Elle lisse son tablier.* À force, j\u2019ai cru que c\u2019était ma voix.
> J\u2019entends les deux. | *Elle serre ta main dans les siennes.* \u2026 MANGE QUELQUE CHOSE AVANT DE PARTIR ! *Ça lui a échappé. Vous riez tous les deux.*
> Crie, si tu veux. | *Elle prend son souffle. Elle s\u2019arrête.* Non. Là, j\u2019ai pas besoin. T\u2019es tout près.`})

lien12('yann',{aime:'dragees',indice:'De toutes petites choses, qu\u2019il tient comme des \u0153ufs.',
 oh:'Oh. C\u2019est\u2026 *Il en prend une entre deux doigts énormes. Il la regarde.* C\u2019est trop joli. Pardon. Je vais la garder un peu.',merci:'Merci. Pardon. \u2026 Merci.',
 invite:'Viens manger. Pardon pour le point de croix. J\u2019ai commencé par « Viens », et après j\u2019étais lancé. Rozenn fait la soupe. Je fais la serviette.',table:`
*Il y a ton nom sur la serviette. Brodé. Avec une petite vague.* C\u2019est\u2026 Si tu t\u2019essuies, c\u2019est pas grave. Pardon. Je préfère pas regarder.
> *S\u2019essuyer sur ta manche.* | *Il rougit jusqu\u2019aux oreilles. Rozenn crie que c\u2019est sale. Il sourit dans sa soupe.*
> C\u2019est magnifique, Yann. | *Il se lève. Il se cogne la tête. Il se rassoit.* Pardon. Merci. C\u2019est\u2026 le plafond.
*Il range les chaises, la table, et Rozenn, qui ne voulait pas se lever. Il s\u2019excuse auprès des trois.*`,coeur:`
*Il a sorti son ouvrage. Il ne le cache pas sous la table. C\u2019est nouveau.* Je peux\u2026 continuer pendant qu\u2019on parle ?
> Bien sûr. | *L\u2019aiguille est minuscule. Sa main est énorme. Elle ne tremble pas.* C\u2019est le seul moment où je casse rien.
> Montre-moi. | *Une barque. Deux personnes dedans. Au milieu, un tout petit point.* C\u2019est moi, le point. Pardon. C\u2019est pas prétentieux, un point ?
Toute ma vie, j\u2019ai demandé pardon avant. Avant d\u2019entrer, avant de parler. Comme ça, si je dérangeais, c\u2019était déjà fait. *Il coupe le fil.* L\u2019autre jour, j\u2019ai oublié. Et personne s\u2019est fâché.
> Tu ne déranges pas. | *Il compte dans sa tête.* Ça fait un moment que je l\u2019ai pas dit. *Il réfléchit.* Pard\u2026 *Il se mord la lèvre. Il rit.*
> Oublie plus souvent. | D\u2019accord. *Il respire en grand. On dirait qu\u2019on ouvre une porte de hangar.* D\u2019accord.`})

lien12('maelle',{aime:'reglisse',indice:'Elle en mâche à terre, jamais en mer. Elle dit que c\u2019est pour le style.',
 oh:'De la réglisse ! *Elle en mord un bout. Le sol se calme.* Ah. Voilà. On vogue.',merci:'À la cale ! *Elle le fourre dans son chapeau.* Merci, moussaillon.',
 invite:'JOURNAL DE BORD. Vent nul. Plancher immobile. Dîner prévu à la maison. Brune tient la barre, moi la louche. Monte par bâbord (c\u2019est la porte).',table:`
*La table pend au plafond par quatre cordes. Elle se balance. Brune mange droit, sans une goutte à côté.* Bienvenue à bord ! Attrape ta soupe au passage !
> *La viser et l\u2019attraper.* | *Hop ! Pas une goutte.* Ha ! Le pied marin jusque dans les poignets !
> Ça bouge beaucoup. | ENFIN quelqu\u2019un qui le remarque ! *Elle a les joues roses. C\u2019est la première fois qu\u2019elle a bonne mine à terre.*
*Au dessert, Brune donne un petit coup de pied dans la corde, sans avoir l\u2019air de rien, pour que ça ne s\u2019arrête pas.*`,coeur:`
*Elle a déplié une carte. Les routes partent de tous les bouts du monde. Elles finissent toutes ici.* Regarde ça. Je ne m\u2019en étais jamais aperçue.
> Tu reviens toujours. | *Elle suit une ligne du doigt.* Vingt-deux fois. Je croyais que j\u2019étais partie vingt-deux fois. C\u2019est une question de sens de lecture.
> C\u2019est une belle carte. | C\u2019est une carte idiote. Une vraie capitaine devrait avoir des routes partout. *Elle suit une ligne du doigt.* Moi, je n\u2019ai que des retours.
La nuit, quand ça souffle, l\u2019équipage regarde les étoiles. Moi, je pense à un crochet dans un plafond. *Elle replie la carte.* N\u2019en parle à personne. Surtout pas au crochet.
> Brune le sait ? | Brune sait tout. Elle attend que je le dise pour avoir l\u2019air surprise. *Elle rit. Elle ne s\u2019accroche à rien. Elle tient debout toute seule.*
> Reste un peu plus, cette fois. | J\u2019ai mis « réparations » dans le journal. Sans préciser de quoi. *Elle te pose son chapeau sur la tête.* Ça peut durer très longtemps, des réparations.`})

lien12('brune',{aime:'coing',indice:'Elle en mange un carré par jour, debout. Elle appelle ça « l\u2019exercice de la mâchoire ».',
 oh:'De la pâte de coing. *Elle sort son registre. Elle le range. Elle le ressort. Elle le range.* \u2026 Merci. Sans écrire.',merci:'Noté. *Elle n\u2019a rien noté.*',
 invite:'Convocation à un dîner. Dos droit. Maëlle a pendu la table au plafond, je n\u2019ai rien pu faire. Si tu renverses, on dira que c\u2019est le roulis.',table:`
*Elle t\u2019attend devant la table qui se balance.* Avant de manger. Leçon deux. On tombe.
> *Tomber.* | *Tu tombes. Elle te regarde tomber. Elle tombe aussi. Exprès. À côté de toi.* \u2026 Voilà. Vu d\u2019ici, le plafond est très bien.
> Sur le plancher ? | Justement. *Elle s\u2019allonge par terre, bien droite, les mains sur le ventre.* Viens. C\u2019est beaucoup moins dur quand on l\u2019a décidé.
*Maëlle vous trouve par terre. Elle pose la soupe entre vous et s\u2019allonge aussi. « Enfin un sol qui sert à quelque chose », dit-elle.*`,coeur:`
*Elle est assise. Assise ! Son dos touche même un peu la chaise.* J\u2019ai quelque chose à te dire. Je me suis entraînée sur un poteau.
> Dis-le au poteau. | *Elle regarde le mur, très digne.* Poteau. Tu te bats bien. Tu te relèves encore mieux. C\u2019est un honneur de te voir faire. *Un temps.* L\u2019autre non plus ne m\u2019avait rien répondu.
> Je t\u2019écoute. | Tu te bats bien. *Elle souffle.* Tu te relèves encore mieux. Voilà. C\u2019est sorti. Ne dis rien, je risquerais de compter.
Mon père disait qu\u2019un compliment, c\u2019est une lame : si on te la tend, c\u2019est qu\u2019on veut que tu la rendes. *Elle ouvre les mains. Elles sont vides.* J\u2019ai mis trente ans à comprendre qu\u2019on pouvait juste la garder.
> Merci, Brune. | *Elle pose son registre par terre, et met ses pieds dessus.* \u2026 De rien. *Elle a l\u2019air de trouver ces deux mots très bien équilibrés.*
> *Lui tendre la main.* | *Elle la serre. Elle la lâche. Elle la reprend, une seconde de plus.* Ceci n\u2019est pas un échange.`})

lien12('ondine',{aime:'sureau',indice:'Elle devine ce que boit tout le monde. À toi de deviner ce qu\u2019elle boit.',
 oh:'ATTENDS ! Ne dis rien ! C\u2019est\u2026 du cidre ! \u2026 *Elle goûte.* Du sureau ! C\u2019est MA boisson ! TU AS DEVINÉ !',merci:'Pour moi ? D\u2019habitude, c\u2019est moi qui sers. *Elle ne sait pas où le poser. Elle s\u2019assoit. C\u2019est rare.*',
 invite:'Ce soir, je ferme pour de vrai ! Enfin, je ferme la porte. Toi, tu es dedans. Gros-Louis fait son plat. C\u2019est le seul qu\u2019il connaisse, mais il le connaît bien. Devine !',table:`
*Les chaises sont sur les tables. Sauf trois.* Ce soir, personne ne commande. On s\u2019assoit. *Elle se relève aussitôt.* Tu veux quelque chose ?
> Que tu t\u2019assoies. | *Elle s\u2019assoit. Elle regarde la salle d\u2019en bas. Elle ne l\u2019avait jamais vue d\u2019ici.* \u2026 Elle est belle, ma taverne.
> *Te lever et la servir.* | *Tu poses un verre devant elle.* « De l\u2019eau ! » *Elle rit aux larmes.* Raté ! C\u2019est merveilleux ! Continue !
*Gros-Louis apporte la marmite à deux doigts. Il a mis un n\u0153ud rouge à l\u2019anse.*`,coeur:`
*Elle frotte un verre qui brille.* Tu sais ce que j\u2019aurais aimé, moi ? Qu\u2019un jour, quelqu\u2019un entre et me demande : « Et toi ? »
> Et toi ? | *Elle pose le verre. Elle pose le torchon. Elle ne sait plus quoi faire de ses mains.* \u2026 Oh. C\u2019est pour de vrai ?
> Et toi, Ondine, qu\u2019est-ce que tu bois ? | *Elle cherche. Elle cherche vraiment.* Dix-neuf ans que je devine les autres. Je ne me suis jamais regardée une seconde de plus.
Je suis fatiguée, des fois. Pas des gens. D\u2019être celle qui est contente. *Elle rit, un tout petit rire.* Voilà. Je l\u2019ai dit. Il ne s\u2019est rien passé. Le plafond tient.
> Ici, tu peux être fatiguée. | *Elle pose la tête sur ses bras, sur le comptoir. Dans sa propre taverne.* Cinq minutes. Tu gardes la salle ?
> C\u2019est moi qui sers, ce soir. | *Elle ouvre la bouche pour dire non. Elle la ferme. Elle te tend le torchon. Celui de laine.*`})

lien12('groslouis',{aime:'brioche',indice:'Il la tient comme un oiseau tombé du nid. Puis il l\u2019avale.',
 oh:'*Il la prend dans ses deux mains. On ne la voit plus.* \u2026 C\u2019est doux. *Il attend longtemps avant d\u2019oser.*',merci:'*Une main sur ton épaule. Tu perds quatre centimètres.* Merci.',
 invite:'VIENS. J\u2019AI FAIT MON PLAT. IL FAUT DES GENS POUR LE PLAT ET DES MAINS POUR LA LAINE. TOI, C\u2019EST LES DEUX.',table:`
*Il soulève le couvercle. C\u2019est une potée. Elle pourrait nourrir un quai.* J\u2019sais faire que ça. Pour douze. J\u2019sais pas diviser.
> On va inviter des gens. | *Il réfléchit. Il ouvre la porte. Dehors, ils sont neuf. Ils attendaient.* \u2026 Ça tombe juste.
> Ça tombe bien, j\u2019ai faim. | *Il te sert. C\u2019est un tonneau avec des carottes.* Bien. Faut nourrir ses mains.
*À la fin, il te mesure le tour de tête avec un brin de laine. « Pour rien », dit-il. Il fait un n\u0153ud au brin.*`,coeur:`
*Il a posé ses aiguilles. Toutes. Il a les mains vides, et il ne sait pas où les mettre.* J\u2019ai fait un truc. Faut que tu me dises.
> Montre. | *Il ouvre un paquet. C\u2019est tout petit, tout blanc. Un châle, fin comme de la buée.* C\u2019est pour Ondine. Huit mille mailles. J\u2019ai pas respiré.
> C\u2019est grave ? | *Il devient rouge du cou aux oreilles.* C\u2019est un châle. Pour Ondine. Huit mille mailles. J\u2019ai pas respiré.
Avant, quand j\u2019entrais quelque part, les gens comptaient les portes. *Il lisse le châle d\u2019un doigt.* Elle, la première fois, elle m\u2019a regardé une seconde de plus que les autres. Et elle a dit : « Grenadine. »
> Donne-le-lui. | Ouais. *Il se lève. Il se rassoit.* Demain. \u2026 *Il se relève.* T\u2019as raison. Y a toujours un demain. C\u2019est ça, le problème.
> C\u2019est très beau, Gros-Louis. | *Il souffle enfin. La lampe vacille.* Bon. Si c\u2019est toi qui le dis. Bon.`})

lien12('sibylle',{aime:'tarte',indice:'Elle interdit le beurre à toute la ville. Regarde sa manche.',
 oh:'Une tarte. C\u2019est très mauvais pour la santé. *Elle ferme la porte à clef. Elle en mange deux parts.* Théophraste n\u2019a rien vu.',merci:'Deux fois par jour, à la cuillère. \u2026 Pardon. L\u2019habitude. Merci.',
 invite:'ORDONNANCE. À prendre ce soir, à table : un bol de bouillon, une croûte de pain, de la compagnie (à volonté). Ne pas monter à cheval après le dessert.',table:`
*Elle t\u2019installe sous le crocodile. Elle mesure la soupe dans un flacon.* Cent vingt gouttes. C\u2019est la dose pour un estomac de champion.
> Et le sel ? | *Elle lève les yeux vers Théophraste. Ils se consultent.* Trois grains. Il dit quatre. Il est vieux.
> *Boire d\u2019un trait.* | Imprudence ! *Elle prend ton pouls.* \u2026 Rien. C\u2019était de la soupe. J\u2019oublie toujours que ce n\u2019est pas un remède. Enfin, si.
*Vous parlez tard. Sur la balance, elle a posé deux dragées. Une de chaque côté.*`,coeur:`
*Deux tabourets. Deux tasses. Pas une seule étiquette.* Aujourd\u2019hui, ce n\u2019est pas une consultation.
> C\u2019est quoi, alors ? | *Elle lève la tête vers le crocodile. Elle la redescend.* Je crois que c\u2019est une visite. J\u2019en ai entendu parler.
> Tant mieux. | *Elle souffle sur sa tasse.* On vient toujours me voir avec un endroit qui fait mal. Toi, tu t\u2019assois, et tu ne montres rien. J\u2019ai mis du temps à comprendre.
Mon maître disait : « On ne guérit personne. On tient la lampe. » *Elle tourne sa cuillère.* Quarante ans que je tiens la lampe. J\u2019ai un peu mal au bras.
> Passe-la-moi. | *Elle rit. Elle a un rire de très jeune fille, un peu rouillé.* Tiens. *Elle te donne vraiment la lampe. Vous restez là. On y voit aussi bien.*
> Dix gouttes ? | *Elle compte tout haut. Toi aussi. À dix, elle a les yeux qui brillent.* \u2026 Ça marche. Bon sang. Ça marche vraiment.`})
//@@ courrier.js
'use strict'
const cires12={odile:0x7a2a8c,aldric:0x2f7a3e,garin:0x3d4350,jehanne:0xb5593a,milo:0xcf3a2c,isaure:0x2a5f9e,aubin:0xb52a2a,basile:0x2f8f6a,garde1:0x24407e,garde2:0xd9a02c,perrine:0xd9622e,aubry:0xd8c49a,colas:0xd9741e,thibaud:0xc98a24,martin:0x7a5230,mahaut:0xd05a86,florimond:0x8a4a9e,ysee:0x1f2f66,tibere:0x2c2a33,nine:0x2f97a8,bertrande:0x5a7488,anselme:0xc99a2a,clarisse:0xd8b422,lison:0xe07a2c,guilhem:0xa8762a,pernelle:0xd46a26,safiya:0xdc9322,goulven:0x2f7391,rozenn:0xd03a26,yann:0x3a6fb0,maelle:0x1f2f55,brune:0x6e1f2c,ondine:0xa82a4e,groslouis:0x5e3a28,sibylle:0x2f8078,ville:0xa8241e,personne:0x9c1712},papiers12={parchemin:0xf6e6c2,sac:0xe2c490,copeau:0xe6bd83,marin:0xeadfc2,cahier:0xfaf0d8}
const courrier12={on:typeof setTimeout==='function',max:3,etat:null,affection:4}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,P=plis12
 const neuf=()=>({v:1,l:{},k:1,j:0,q:0,g:{},d:[],p:[]}),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a
 C.lire=s=>{const o=neuf();if(!s||typeof s!=='object'||Array.isArray(s))return o
  for(const [id,l] of Object.entries(s.l&&typeof s.l==='object'?s.l:{})){const q=P[id];if(!q||!l||typeof l!=='object')continue;const n=(q.pas||[]).length,m={e:entier(l.e,0,3),s:entier(l.s,0,n),n:entier(l.n,0,99),j:entier(l.j,0,1e6),q:entier(l.q,0,9999)};if(m.e===2&&m.s>=n)m.e=n?3:1;if(m.e===3)m.s=n;if(Array.isArray(l.v))m.v=l.v.filter(v=>Number.isInteger(v)&&v>=0&&v<120).slice(0,60);if(q.rep&&Number.isInteger(l.r)&&l.r>=0&&l.r<q.rep.length)m.r=l.r;o.l[id]=m}
  o.k=entier(s.k,0,4);o.j=entier(s.j,0,1e6);o.q=entier(s.q,0,9999);for(const [id,g] of Object.entries(s.g&&typeof s.g==='object'?s.g:{}))if(liens12[id]&&g&&typeof g==='object')o.g[id]={o:entier(g.o,0,1e6),n:entier(g.n,0,999),t:entier(g.t,0,1),u:entier(g.u,0,1),c:entier(g.c,0,1),d:entier(g.d,0,1e6)}
  const L=v=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&dons12[k]))]:[];o.d=L(s.d);o.p=L(s.p);return o}
 C.etat=C.lire(keep.get('courrier',null));partie.volet('courrier',v=>{C.etat=C.lire(v);fermer();refaire()},()=>C.etat)
 const garder=C.garder=()=>keep.set('courrier',C.etat)
 const dort=C.dort=()=>!C.on||partie.courante==='visite'||typeof recit==='object'&&recit.on&&!recit.etat?.clef
 C.finie=id=>C.etat.l[id]?.e===3;C.reponse=id=>C.etat.l[id]?.r;C.lue=id=>(C.etat.l[id]?.e||0)>0
 const boite=C.boite=()=>suite12.filter(id=>C.etat.l[id]?.e===0),ouverts=C.ouverts=()=>suite12.filter(id=>C.etat.l[id]?.e===2),pas=C.pas=id=>C.etat.l[id]?.e===2?P[id].pas[C.etat.l[id].s]:null
 const texte=C.texte=(v,...q)=>typeof v==='function'?v(C,...q):v||''
 const aimer=C.aimer=(id,n)=>{if(!liens12[id])return;const m=memoire7(id),k=C.coeurs?.(id);m.a=min(60,m.a+n);garde7();C.palier?.(id,k)}
 const lues=C.lues=()=>suite12.filter(C.lue).sort((p,q)=>(C.etat.l[q].q||0)-(C.etat.l[p].q||0));C.rangees=()=>lues().map(id=>({papier:papiers12[P[id].papier]||0xf6e6c2,cire:cires12[P[id].de]||0x9c1712}))
 const accorder=C.accorder=()=>{if(typeof calendrier12!=='object')return;let neuve=false;for(const id of suite12){const i=P[id].calendrier;if(i===undefined)continue;const n=calendrier12.portes.findIndex(([g,,v])=>g==='mot'&&v===i),la=n>=0&&n<calendrier12.ouvertes;if(la&&!C.etat.l[id]){poster(id);C.etat.l[id].e=3;neuve=true}else if(!la&&C.etat.l[id]){delete C.etat.l[id];neuve=true}}if(neuve){garder();afficher()}}
 const terreau12=o=>typeof potager12==='object'||!(o.pas||[]).some(p=>p.seme||p.arrose||p.cueille||p.bonjour),marmite12=o=>typeof fourneaux12==='object'||!(o.pas||[]).some(p=>p.cuisine)
 const peut=id=>{const o=P[id];return !C.etat.l[id]&&!o.avec&&terreau12(o)&&marmite12(o)&&[].concat(o.apres||[]).every(C.finie)&&(!o.si||!!o.si(C))}
 const suivante=C.suivante=()=>{if(boite().length>=C.max||ouverts().length>=4)return null;const der=suite12.filter(id=>C.etat.l[id]).sort((p,q)=>C.etat.l[q].q-C.etat.l[p].q)[0],inv=suite12.find(id=>P[id].invitation&&peut(id)),autre=suite12.find(id=>!P[id].invitation&&peut(id));return inv&&(!autre||!P[der]?.invitation)?inv:autre||null}
 const poster=id=>{C.etat.l[id]={e:0,s:0,n:0,j:jour7(),q:++C.etat.q}}
 C.envoyer=id=>{if(!P[id]||C.etat.l[id])return false;poster(id);for(const q of suite12)if(P[q].avec===id&&!C.etat.l[q])poster(q);C.etat.k=max(0,C.etat.k-1);garder();dire12=true;afficher();return true}
 let dire12=false
 const elan=(n=1)=>{C.etat.k=min(3,C.etat.k+n);garder()}
 listeners.push((name,e)=>{
  if(name==='end'&&!dort()){elan();if(!roam.active&&C.etat.k>0){const id=suivante();if(id)C.envoyer(id)}}
  else if(name==='town'&&e.open){attente=3.2;arrivee=boite().length?1.6:0;semer();afficher()}
  else if(name==='room'){if(e.k==='logis'&&C.etat.p.length)later(installer,700)}
  else if(name==='calendrier'||name==='partie'||name==='ready')accorder()
 })
 const nomDe=id=>typeof personne==='function'&&personne(id)?.name||'',but=C.but=id=>{const p=pas(id),l=C.etat.l[id];if(!p)return '';return texte(p.manque&&!pret(p)?p.manque:p.but)+(p.salue||p.n>1||p.gagne>1||p.peche>1?' · '+(l.n||0)+' sur '+(p.salue||p.n||p.gagne||p.peche):'')}
 const pains12=['miche','bretzel','brioche','tourte','tarte','epices','bonhomme12'],besoin=p=>p.miette?pains12:p.apporte||null,tenu=p=>besoin(p)?.find(k=>bag[k]>0),pret=p=>!besoin(p)||!!tenu(p)
 const prendre=k=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}
 const avancer=C.avancer=id=>{const l=C.etat.l[id],o=P[id];if(!l||l.e!==2)return;l.s++;l.n=0;delete l.v;if(l.s>=o.pas.length){finir(id);return}garder();semer();afficher();say(but(id),3.4);tone(523,659,.16,'triangle',.06)}
 const finir=id=>{const l=C.etat.l[id],o=P[id];l.e=3;l.s=(o.pas||[]).length;elan();aimer(o.de,C.affection);garder();semer();afficher();signal('courrier',{id,finie:true});a.cheerful=2.4;if(o.don)C.donner(o.don)}
 const compter=(quoi,n=1,tag)=>{if(dort())return;for(const id of ouverts()){const p=pas(id),l=C.etat.l[id],voulu=p[{wave:'salue',fish:'peche',win:'gagne',quintain:'quintaine'}[quoi]];if(!voulu)continue
   if(quoi==='quintain'){if(n>=voulu)avancer(id);return}if(tag!==undefined){const i=folk.findIndex(q=>q.id===tag);if(i<0||l.v?.includes(i))continue;(l.v??=[]).push(i)}
   l.n=(l.n||0)+1;if(l.n>=voulu)avancer(id);else{garder();say(but(id),2.2)}return}}
 {const avant=tally;tally=(quoi,n=1,tag)=>{avant(quoi,n,tag);compter(quoi,n,tag)}}
 C.noter=(quoi,k,n=1)=>{if(dort())return false;for(const id of ouverts()){const p=pas(id),v=p[quoi],l=C.etat.l[id];if(!v||v!==1&&v!==k&&!(Array.isArray(v)&&v.includes(k)))continue;l.n=(l.n||0)+n;if(l.n>=(p.n||1))avancer(id);else{garder();say(but(id),2.2)}return true}return false}
 const porteDe=k=>{const F=foyers[k];if(F){const p=F.at(F.u,F.ou[0]==='descente'?-1.75:-1.0);return {name:F.nom,x:p.x,z:p.z,reach:1.5}}const d=doors.find(d=>d.id===k);return d&&{name:d.name,x:d.x,z:d.z,reach:1.5}}
 C.porteDe=porteDe;const lieuDe=C.lieuDe=id=>{const n=personne(id);if(!n)return null;if(n.absent||n.jour?.dedans)return porteDe(foyerDe(id));if(n.x<-60){const r=Object.values(rooms).find(r=>inside(r,n.x,n.z,.6)),d=r&&doors.find(d=>d.id===r.k&&!d.inside);if(d)return {name:n.name,x:d.x,z:d.z,reach:1.6}}return {name:n.name,reach:2.6,get x(){return n.x},get z(){return n.z}}}
 const ou=C.ou=id=>{const p=pas(id);if(!p)return null;if(p.miette)return pret(p)?porte12:porteDe('boulangerie');if(p.apporte&&!pret(p))return porteDe(p.chez||'boulangerie');if(p.chez)return porteDe(foyerDe(p.parle));if(p.parle||p.a)return lieuDe(p.parle||p.a);if((p.seme||p.arrose||p.cueille||p.bonjour)&&typeof potager12==='object')return potager12.ou(p);if(p.cuisine&&typeof fourneaux12==='object')return fourneaux12.ou(p);if(p.va)return {name:texte(p.but),x:p.va[0],z:p.va[1],reach:p.va[2]||1.6};if(p.trouve){const o=trouves.find(o=>o.id===id);return o&&{name:texte(p.but),x:o.x,z:o.z,reach:1}}const d=doors.find(d=>d.id===(p.peche?'peche':p.quintaine?'quintaine':''));return d?{name:d.name,x:d.x,z:d.z,reach:1.4}:p.ou?.()||null}
 const guider=C.guider=id=>{const o=ou(id),p=pas(id);if(!o){if(p)say(but(id),3);return false}if(roomNow&&(p.parle||p.a)){const n=personne(p.parle||p.a);if(n&&!n.absent&&inside(roomNow,n.x,n.z,.6)){say(n.name+' est ici',2);return true}}guideTo(o);return true}
 const lireScene=C.lireScene=src=>{const L=[];for(let l of texte(src).split('\n')){l=l.trim();if(!l)continue;if(l[0]==='>'){const i=l.indexOf('|');L.at(-1)?.r.push([l.slice(1,i<0?undefined:i).trim(),i<0?'':l.slice(i+1).trim()])}else L.push({t:l,r:[]})}return L}
 const conte=(qui,s,o,vue)=>{speak(qui||'',s,o);if(speech&&vue)Object.assign(speech,vue());if(dom){$('#talk').classList?.toggle?.('conteur9',!qui);gestes7($('#talkText'),s);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}}
 C.scene=(n,src,fin,{qui='',vue=null,mot='Merci'}={})=>{const L=lireScene(src);let i=0;const parle=(s,o)=>n?dit7(n,dore7(s),o):conte(qui,dore7(s),o,vue),suite=()=>{const q=L[i++];if(!q){hush();fin?.();return}const der=i>=L.length;parle(q.t,q.r.length?q.r.map(([r,v],k)=>[dore7(r),()=>{C.dit=k;v?parle(v,[[der?mot:'Suite',suite]]):suite()}]):[[der?mot:'Suite',suite]])};suite()}
 const attend=C.attend=id=>{if(dort())return null;for(const q of ouverts()){const p=pas(q);if((p.parle||p.a)===id&&(!p.chez||C.chezLui?.(personne(id))))return [q,p]}return null}
 {const avant=talk;talk=n=>{const q=attend(n.id);if(!q){avant(n);return}const [id,p]=q;n.hop=.5;n.wave=.7;if(n.cause)finit(n.cause)
  if(p.apporte){const k=tenu(p);if(!k){if(n.faim12===id){avant(n);return}n.faim12=id;dit7(n,texte(p.faim)||'\u2026',[['J\u2019y vais',()=>guider(id)],['Parler d\u2019autre chose',()=>avant(n)]]);return}
   C.scene(n,p.dit,()=>{prendre(k);avancer(id)});return}
  const clore=assis=>{p.fin?.(assis===true);avancer(id)};if(!(p.table&&C.tablee?.(n,p.dit,clore)))C.scene(n,p.dit,()=>clore())}}
 const boutiques12={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'}
 {const avant=findAction;findAction=()=>{avant();if(!nearShop||pastime||dort())return;for(const id of ouverts()){const q=pas(id),k=q.parle||q.a;if(!k||boutiques12[k]!==nearShop.id)continue;const n=personne(k);if(n&&!n.absent&&n.close<4.2){nearShop=null;talkTo=n;return}}}}
 C.donner=(k,mot)=>{const G=dons12[k];if(!G||C.etat.d.includes(k))return false;C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1;garder();nidSave();coinSound();cheer(.5);if(dom&&roam.active)later(()=>montrer(k,mot),380);return true}
 const installer=()=>{if(roomNow!==rooms.logis||pastime||sheet||!den){if(C.etat.p.length&&roomNow===rooms.logis)later(installer,900);return}const r=nidR,L=[];nidR=home;for(const k of C.etat.p.splice(0)){if(!(nid.stock[k]>0))continue;const o=nidTake(k);if(o)L.push(dons12[k].name)}nidR=r;garder();if(L.length){say((L.length>1?L.length+' cadeaux sont en place':L[0]+' est en place')+' chez toi',3.2);tone(659,988,.2,'triangle',.06)}}
 const montrer=(k,mot)=>{if(ouvert||!dom)return;const G=dons12[k];ecran('cadeau12',G.name);const boite=make('div','don12'),photo=nidPic(k);boite.append(make('small','','Pour toi'),photo,make('strong','',G.name),make('p','',mot||G.mot));vue.append(boite);actes([['Le mettre chez moi',()=>{if(!C.etat.p.includes(k))C.etat.p.push(k);garder();fermer();if(roomNow===rooms.logis)installer();else say('Il t\u2019attend chez toi, en place',2.8)}],['Le garder pour plus tard',()=>{fermer();say('Dans « Aménager », au rayon « À toi »',3)}]]);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06)}

 C.montrerSouvenir=(id,titre)=>{if(ouvert||!dom||pastime)return;ecran('cadeau12',titre);const e=make('div','don12');e.append(make('small','','De la part de '+nomDe(id)),R.software?make('i','meuble'):still('souvenir12',id),make('strong','',titre),make('p','','Il a sa place sur l\u2019étagère aux souvenirs, chez toi.'));vue.append(e);actes([['Le garder',fermer]])}

 const phi=-.84,U=-.42,Z=-.60,pied=devant(phi,U,Z),pose9=devant(phi,U+.32,Z-.80),porte12={id:'boite12',facing:phi,reach:.76,x:pose9.x,z:pose9.z,get sol(){},set sol(v){},get name(){const p=miette();return p&&pret(pas(p))?'Donner une miette à Gustave':boite().length?'Ouvrir ta boîte aux lettres':'Ta boîte aux lettres'},open(){if(partie.courante==='visite'){say('On ne lit pas le courrier des autres',2.6);return}relever()}}
 const miette=()=>ouverts().find(id=>pas(id).miette)
 doors.push(porte12);post(pied.x,pied.z,.2);C.porte=porte12;C.pied=pied
 const FAITE=1.465,mat={box:null}
 const chantier12=()=>{const M=new Mason(),r=dice(612),bleu=0x2b5674,blanc=0xf3e6c8,bois=0x7a5236,ferraille=0xd9a441
  M.at(pied.x,0,pied.z,phi,()=>{
   M.box(0,.04,0,.36,.12,.34,0xb7a688,2,{fade:.7,soft:.2});for(const [x,z,q] of [[-.17,-.13,.10],[.18,-.09,.085],[-.10,.16,.09],[.15,.15,.10]])futaie.touffe(M,x,.02,z,q,{graine:floor(x*90)+71,n:5,nf:x>0?3:0,fleurs:x>0?[0xffffff]:null,c:0x6f9f45})
   M.at(0,0,0,0,()=>{
    M.box(0,.54,0,.105,1.0,.105,bois,3,{fade:.72});for(const s of [-1,1])M.box(s*.092,.90,0,.05,.26,.07,bois,3,{rz:s*.72});M.box(0,1.01,0,.50,.045,.40,bois,3)
    M.box(0,1.165,.0,.42,.27,.33,bleu,11,{fade:.86});for(const s of [-1,1])for(const f of [-1,1])M.box(s*.205,1.165,f*.162,.036,.28,.036,blanc,3)
    for(const f of [-1,1]){const A=[-.21,1.295],B=[.21,1.295],D=[0,1.435],z=f*.158;craft.face?craft.face(M,[[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],[0,0,f],bleu,11):M.sheet([[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],bleu,11)}
    for(const s of [-1,1])for(let j=0;j<4;j++)for(let i=0;i<4;i++)M.at(s*(.262-j*.066),1.287+j*.0425+.004*((i+j)%2),-.158+i*.105+(j%2)*.012,0,()=>M.box(0,0,0,.088,.013,.101,mixColor(pick([0x9a4a3a,0xa8543f,0x8a4032],i*3+j*5+s),0x5a2a20,r(0,.2)),3,{soft:.3}),{rz:-s*.585})
    M.box(0,1.452,0,.052,.026,.44,0x6a3226,3,{soft:.4});for(const f of [-1,1])for(const s of [-1,1])M.box(s*.128,1.372,f*.222,.300,.030,.018,blanc,3,{rz:-s*.585})
    M.box(0,1.145,-.170,.315,.205,.014,mixColor(bleu,0xffffff,.13),11);for(const [x,y,w,h] of [[0,1.252,.33,.018],[0,1.038,.33,.018],[-.158,1.145,.018,.23],[.158,1.145,.018,.23]])M.box(x,y,-.176,w,h,.014,blanc,3)
    M.box(0,1.222,-.180,.205,.034,.010,ferraille,0);M.box(0,1.222,-.186,.165,.013,.006,0x140c0a,0);M.box(.0,1.120,-.180,.128,.084,.006,0xfaf0d6,0);for(const s of [-1,1])M.box(s*.031,1.140,-.1845,.074,.006,.003,0xb09870,0,{rz:-s*.56});M.ball(0,1.122,-.186,.015,.015,.007,0xb3231c,0,9);M.ball(-.128,1.140,-.186,.012,.012,.012,ferraille,0,8)
    for(const y of [1.215,1.075])M.box(.155,y,-.184,.030,.034,.008,0x34313f,0)
    M.box(-.268,1.10,-.02,.115,.026,.030,0x34313f,0);M.box(-.216,1.10,-.02,.014,.085,.060,0x34313f,0);M.box(0,.60,-.115,.26,.020,.17,bois,3);for(const s of [-1,1])M.box(s*.10,.555,-.085,.022,.085,.10,bois,3,{rx:.5})
   },{rz:.040,rx:-.012})})
  const m=M.build(town);m.userData.boite12=true;return m}
 let drapeau=null,leve=0,leveBut=0,bati=false,fac=null
 const quartier0=quarter;quarter='ouest';works.push(()=>{if(bati)return;bati=true;mat.box=chantier12()
  const M=new Mason();M.cyl(0,.19,0,.012,.011,.40,0x5a3a26,3,6);M.ball(0,.402,0,.019,.019,.019,brass,0,8);M.ball(0,0,0,.022,.022,.026,0x34313f,0,8);M.sheet([[-.010,.388,-.004],[-.010,.232,-.004],[-.130,.238,-.010,.004],[-.205,.226,-.004,.008],[-.158,.310,-.010,.006],[-.222,.392,-.004,.009],[-.110,.380,-.010,.004]],0xd12f24,9);M.lathe(-.070,.310,-.010,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:-PI/2});M.lathe(-.070,.310,-.002,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:PI/2})
  const p=pied,g=group(town,p.x,0,p.z);g.rotation.y=phi;const k=group(g,0,0,0);k.rotation.z=.040;drapeau=group(k,-.322,1.10,-.02);M.build(drapeau);g.userData.q='ouest'});quarter=quartier0
 const E12=1.26,perche=(()=>{const c=cos(phi),s=sin(phi),o=[-.056,FAITE,.03];return [pied.x+o[0]*c+o[2]*s,o[1],pied.z-o[0]*s+o[2]*c]})()
 const naitre=()=>{if(fac||!nuee||!builtTown)return fac;const n=nuee.geometry,g=new T.BufferGeometry();for(const k of ['position','normal','pl','replie','aile'])g.setAttribute(k,n.attributes[k]);g.setIndex(n.index);const brosse=k=>{const b=new T.InstancedBufferAttribute(new Float32Array(4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b},A=brosse('vol'),B=brosse('geste9'),D=brosse('pas9'),m=new T.InstancedMesh(g,nuee.material,1);D.setXYZW(0,0,.4,0,0);m.frustumCulled=false;town.add(m)
  const corps=new T.Group(),tete=new T.Group();corps.matrixAutoUpdate=tete.matrixAutoUpdate=false;town.add(corps);corps.add(tete)
  const cuir=0x7a4524,sangles=[1,0].map(pliees=>{const S=new Mason(),n=46,peau=plumage.peau,croix=(A,B)=>[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],moins=(A,B)=>A.map((v,k)=>v-B[k]),unit=A=>{const l=hypot(...A)||1;return A.map(v=>v/l)},lis=(a,b,x)=>ease(clamp((x-a)/(b-a)))
   const L=Array.from({length:n+1},(_,i)=>{const h=i*tau/n,u=.425+.125*sin(h)-.075*cos(h),p=peau(u,h),c=plumage.fil(u);let N=unit(croix(moins(peau(u+.012,h),p),moins(peau(u,h+.05),p)));if(N[0]*p[0]+N[1]*(p[1]-c[1])+N[2]*(p[2]-c[0])<0)N=N.map(v=>-v);const e=.0012+(pliees?.0118*lis(-.088,-.056,p[2])*lis(.174,.158,p[1])*lis(.066,.080,p[1])*lis(.018,.036,abs(p[0])):0);return {p:p.map((v,k)=>v+N[k]*e),N}})
   S.color(cuir);const q=S.n;L.forEach((o,i)=>{const t9=unit(moins(L[(i+1)%n].p,L[(i+n-1)%n].p)),b=unit(croix(o.N,t9));o.t=t9;o.b=b;for(const [x,y,nx,ny,k] of [[-.0054,-.0010,-1,.1,.70],[-.0046,.0026,-.45,1,.96],[0,.0030,0,1,1.16],[.0046,.0026,.45,1,.96],[.0054,-.0010,1,.1,.70]])S.vert(...o.p.map((v,j)=>v+b[j]*x+o.N[j]*y),...[0,1,2].map(j=>b[j]*nx+o.N[j]*ny),i*.02,x,0,0,0,k)});for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a9=q+i*5+j,A=[a9,a9+1,a9+6,a9+5],P=k=>[S.P[k*3],S.P[k*3+1],S.P[k*3+2]],w=croix(moins(P(A[1]),P(A[0])),moins(P(A[3]),P(A[0])));w[0]*S.N[A[0]*3]+w[1]*S.N[A[0]*3+1]+w[2]*S.N[A[0]*3+2]>0?S.quad(...A):S.quad(A[3],A[2],A[1],A[0])}
   for(let i=0;i<n;i+=1)for(const f of [-1,1]){const o=L[i];S.ball(...o.p.map((v,j)=>v+o.b[j]*f*.0036+o.N[j]*.0029),.0009,.0008,.0009,0xe2bd86,0,4)}
   {const o=L[Math.round(n*.50)],c=(x,y)=>o.p.map((v,j)=>v+o.b[j]*x+o.t[j]*y+o.N[j]*.0042);S.strand([c(-.0080,-.0062),c(.0080,-.0062),c(.0080,.0062),c(-.0080,.0062),c(-.0080,-.0062)],()=>.0013,brass,0,5);S.strand([c(0,-.0064),c(0,.0058)],()=>.0011,brass,0,4)}
   S.at(-.0838,.0790,.006,0,()=>{S.box(0,0,0,.027,.050,.074,cuir,0,{soft:.5});S.box(-.0150,.0085,0,.0048,.036,.079,0x99602f,0,{soft:.45});S.box(-.002,.0262,0,.030,.0046,.079,0x99602f,0,{soft:.45});S.lathe(-.0172,-.0065,0,[[0,0],[.0062,.0004],[.0056,.0022],[.0024,.0034],[0,.0036]],brass,0,10,{rz:PI/2});for(const f of [-1,1]){S.box(-.0158,-.004,f*.0245,.0052,.013,.0085,mixColor(cuir,0x140a04,.35),0,{soft:.3});for(let k=0;k<5;k++)S.ball(-.0176,.022-k*.0068,f*.0362,.0008,.0011,.0011,0xe2bd86,0,4)}S.box(.0015,.0330,.010,.0030,.022,.040,0xfaf0d6,0,{rx:.12});S.box(.0050,.0315,-.012,.0030,.020,.036,0xbfd4e8,0,{rx:-.16})},{rz:.42,ry:.06})
   return S.build(corps,{cast:false})})
  const K=new Mason();K.lathe(0,.2505,-.146,[[.0305,0],[.0345,.0055],[.0400,.0150],[.0370,.0215],[0,.0265]],0x24407e,0,14,{rx:-.10});K.lathe(0,.2500,-.146,[[.0318,0],[.0326,.0035],[.0318,.0070]],0xb52a2a,0,14,{rx:-.10});K.box(0,.2505,-.184,.050,.0040,.026,0x15161e,0,{soft:.5,rx:.20});K.ball(0,.2640,-.1845,.0060,.0060,.0030,brass,0,7);K.build(tete,{cast:false})
  const pli=group(tete,0,.2170,-.1950),L=new Mason();L.at(0,.0055,0,0,()=>{L.box(.041,-.026,0,.088,.056,.0026,0xfaf0d6,0,{soft:.2});for(const f of [-1,1]){for(const s of [-1,1])L.box(.041+s*.0215,-.0150,f*.0017,.0515,.0014,.0010,0xb09870,0,{rz:-s*.50});L.lathe(.041,-.0270,f*.0012,[[0,0],[.0088,.0002],[.0094,.0014],[.0070,.0026],[.0052,.0022],[0,.0024]],0xb3231c,0,12,{rx:f*PI/2});L.box(.041,-.0525,f*.0016,.084,.0008,.0006,0xd8c8a4,0)}},{rz:-.86});L.build(pli,{cast:false});pli.rotation.order='YXZ';pli.rotation.set(.05,.62,0)
  return fac={m,A,B,corps,tete,pli,sangles,etat:'absent',x:0,y:0,z:0,h:0,p:null,u:0,T:1,f:0,ph:0,amp:0,diedre:0,incl:0,roul:0,cou:[0,0,0,0],oeil:0,guet:0,mime:'',mt:0,t:0}}
 C.facteur=()=>fac
 const versPlace=atan2(perche[0]-square.x,perche[2]-square.z)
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
  if(!vu)return
  o12.position.set(q.x,q.y,q.z);o12.rotation.set(q.incl,q.h,q.roul);o12.scale.setScalar(E12);o12.updateMatrix();q.m.setMatrixAt(0,o12.matrix);q.m.instanceMatrix.needsUpdate=true;q.A.setXYZW(0,q.f,q.ph%tau,q.amp,q.diedre);q.B.setXYZW(0,...q.cou);q.A.needsUpdate=q.B.needsUpdate=true;q.corps.matrix.copy(o12.matrix);q.corps.matrixWorldNeedsUpdate=true;q.sangles[0].visible=q.f<.5;q.sangles[1].visible=q.f>=.5;if(q.pli.visible)q.pli.rotation.set((.30+.10*sin(t*15))*q.f+.05*sin(t*2.1),.62+.10*sin(t*9)*q.f,.10*sin(t*2.7)+.12*sin(t*13)*q.f)
  const G=q.cou,y=clamp(G[2],-1,1);m4.identity();pivot(m4,m5.makeRotationY(y),0,0,-.122);pivot(m4,m5.makeRotationX(-G[1]*.45),0,.196,-.118);pivot(m4,m5.makeRotationX(-G[1]*.55),0,.140,-.078);pivot(m4,m5.makeRotationY(G[2]-y),0,0,-.070);m4.premultiply(mt.makeTranslation(0,0,-G[0]));q.tete.matrix.copy(m4)}
 const charges={
  lettre:M=>{M.box(0,-.07,0,.012,.15,.22,0xfaf0d6,0,{soft:.2});M.ball(.008,-.07,0,.006,.022,.022,0xb3231c,0,8)},
  ruban:M=>{M.box(0,-.135,0,.19,.13,.24,0xe9d3a4,0,{soft:.2});M.box(0,-.135,0,.197,.137,.034,0x2f8a4a,9);M.box(0,-.135,0,.034,.137,.247,0x2f8a4a,9);for(const s of [-1,1])M.ball(s*.036,-.054,0,.040,.020,.020,0x2f8a4a,9,8,{rz:s*.5});M.strand([[0,-.055,0],[0,-.01,0]],()=>.006,0x2f8a4a,9,4)},
  poisson:M=>craft.fish(M,0,-.20,0,0,.36,0x6f9fb8,{rz:PI/2}),
  tournesols:M=>{for(const [x,z,h,r] of [[-.05,.02,.5,.10],[.05,.0,-.4,-.12],[0,-.05,0,.02]])M.at(x,.02,z,h,()=>cueilli12.tournesol(M),{s:.92,rz:r})},
  oeufs:M=>{M.strand([[0,-.215,-.150],[0,-.120,-.146],[0,-.040,-.088],[0,-.012,0],[0,-.040,.088],[0,-.120,.146],[0,-.215,.150]],()=>.0095,0xb98a4c,3,8);craft.basket(M,0,-.34,0,dice(4),(x,y,z)=>{for(let i=0;i<9;i++)M.ball(x+.09*sin(i*2.4)*(i?1:0),y-.02,z+.09*cos(i*2.4)*(i?1:0),.06,.03,.06,0xe0c070,9,6);for(let i=0;i<3;i++)M.ball(x+.055*sin(i*2.1),y+.035,z+.055*cos(i*2.1),.038,.048,.038,[0xfaf0e0,0xf0dcc0,0xfaf0e0][i],0,9)})}}
 C.charges=charges
 let main12=null;const vMain=V(),porter=()=>{const id=dort()?null:ouverts().find(id=>charges[pas(id).porte]),k=id&&pas(id).porte,vu=!!k&&!a.ride&&!a.armed&&!(pastime&&['repas','peche','quintaine','nid'].includes(pastime.kind))&&a.root.visible;if(!k){C.tenu=null;if(main12)main12.g.visible=false;return}
  if(main12?.k!==k){if(main12){world.remove(main12.g);main12.g.traverse(o=>o.geometry?.dispose())}const g=group(world),M=new Mason();charges[k](M);M.build(g,{material:archerie12.matiere()});main12={k,g,b:0}}
  const g=main12.g;C.tenu=vu?k:null;g.visible=vu;if(!vu)return;const v=hypot(a.x-a.prevX,a.z-a.prevZ);main12.b=mix(main12.b,min(.35,v*4),.08);C.suivre()}
 C.suivre=()=>{const g=main12?.g;if(!g?.visible)return;g.position.copy(paumes27.place(a,0,vMain));g.position.y-=.05;g.rotation.set(main12.b*sin(t*8),a.h,main12.b*.3*sin(t*4+1))}
 const lieux12={oeuf:[[4.75,32.4],[-33.2,60.4],[33.4,71.6]]},trouves=[],formes12={oeuf(M,i){const al=dice(i+3);for(let k=0;k<34;k++){const h=k*2.4,r=al(.13,.21);M.strand([[r*sin(h),.02+al(0,.05),r*cos(h)],[r*1.05*sin(h+.5),.03+al(0,.05),r*1.05*cos(h+.5)],[r*sin(h+1),.02+al(0,.04),r*cos(h+1)]],()=>.007,pick([0xd9b76a,0xc9a04e,0xe6cc86],k),9,3)}M.lathe(0,.03,0,[[0,-.01],[.065,.01],[.098,.075],[.090,.14],[.055,.20],[0,.225]],0xfaf0e0,0,15,{rz:.16});for(let k=0;k<5;k++)M.ball(.09*sin(k*2.2),.10+.02*(k%3),.085*cos(k*2.2),.012,.014,.012,0xc9a884,0,5)}}
 C.lieux=lieux12;const semer=C.semer=()=>{for(const o of trouves)town.remove(o.g);trouves.length=0;if(dort()||!builtTown)return;for(const id of ouverts()){const p=pas(id),L=lieux12[p.trouve];if(!L)continue;L.forEach(([x,z],i)=>{if(C.etat.l[id].v?.includes(i))return;const g=group(town,x,ground(x,z),z),M=new Mason();formes12[p.trouve](M,i);M.build(g);ring(g,0,0,.42,.05,0xfff3d0,.05);trouves.push({id,i,x,z,g})})}}
 const ramasser=()=>{for(const o of [...trouves]){if(hypot(here.x-o.x,here.z-o.z)>1.1)continue;const l=C.etat.l[o.id],p=pas(o.id);town.remove(o.g);trouves.splice(trouves.indexOf(o),1);burst(a,a.h,'block');tone(1046,1568,.25,'triangle',.08);tone(1568,2093,.3,'sine',.05);a.cheerful=1.6;if(!l||!p)continue;(l.v??=[]).push(o.i);l.n=l.v.length;if(l.n>=p.n)avancer(o.id);else{garder();say(but(o.id),2.6)}return}}
 let parti=null;const arriver=()=>{for(const id of ouverts()){const p=pas(id);if(!p.va)continue;const [x,z,r=1.6]=p.va,L=hypot(here.x-x,here.z-z);if(parti===id){if(L>r+1.4)parti=null;continue}if(L>r)continue;if(a.ride)dismount(a);parti=id;goal=null;const w=toWorld(x,z);C.scene(null,p.dit,()=>{parti=null;avancer(id)},{qui:p.qui,vue:()=>({face:atan2(a.x-w.x,a.z-w.z)}),mot:p.mot||'Bien'});return}}
 let attente=3.2,arrivee=0,promenade=0
 const vivre=d=>{
  const non=dort();leveBut=!non&&boite().length?1:0;if(drapeau){const v=leveBut-leve;if(abs(v)>.002){const avant=leve;leve=clamp(leve+clamp(v,-1.7*d,1.7*d));if(avant<.5&&leve>=.5&&!roomNow&&hypot(here.x-pied.x,here.z-pied.z)<14)foley(1500,2100,.10,.06)}drapeau.rotation.x=mix(1.62,.0,ease(leve))+.03*sin(t*2.3)*leve}
  porter();if(non){if(fac)fac.m.visible=fac.corps.visible=false;return}
  if(arrivee>0&&!roomNow&&!veiled&&(arrivee-=d)<=0){arrivee=0;const pres=hypot(here.x-pied.x,here.z-pied.z)<34;venir(!pres);dire12=false}
  if(dire12&&!roomNow&&!veiled&&!speech&&!sheet&&!ouvert){dire12=false;venir();const L=boite();say(L.length>1?L.length+' lettres t\u2019attendent dans ta boîte':'Une lettre de '+(nomDe(P[L[0]]?.de)||'quelqu\u2019un')+' t\u2019attend dans ta boîte',3.6)}
  else if((boite().length||miette())&&(!fac||fac.etat==='absent')&&!arrivee&&!roomNow)venir(hypot(here.x-pied.x,here.z-pied.z)>34)
  voler(d);if(sheet||pastime||speech||veiled||ouvert||film12())return
  if(!roomNow){ramasser();if(speech)return;arriver();if(speech)return}
  if(C.etat.j!==jour7()){C.etat.j=jour7();elan()}if((promenade+=d)>150){promenade=0;elan()}
  if((attente-=d)<=0){attente=2.4;const id=C.etat.k>0?suivante():null;if(id)C.envoyer(id)}}
 const film12=()=>typeof recit==='object'&&recit.on&&!!recit.film?.()
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}C.vivre=vivre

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
 const dansent={lison:[3.2,1.6],milo:[4.2,2.2],perrine:[2.0,1.2],garde2:[.8,1.8],pernelle:[.5,.5]}
 const ecrireLigne=(e,s,de)=>{const D=dansent[de];if(!D){e.append(s);return e}const r=dice(s.length*7+3);s.split(' ').forEach((m,i)=>{if(i)e.append(' ');const b=make('b','',m);b.style.cssText=`transform:rotate(${r(-D[0],D[0]).toFixed(1)}deg) translateY(${r(-D[1],D[1]).toFixed(1)}px)`;e.append(b)});return e}
 const fr12=C.fr=s=>String(s).replace(/ ([:;!?»])/g,' $1').replace(/« /g,'« '),dore12=s=>fr12(dore7(s))
 const patte='<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M13 21v-7M13 14 4 4M13 14V2M13 14l9-10"/></svg>'
 const feuille=id=>{const o=P[id],f=make('article','feuille12 p-'+(o.papier||'parchemin')+' m-'+o.de+(o.regle?' regle':'')+(o.nuit?' nuit':'')+(o.mordue?' mordue':'')+(o.seul?' seul':'')),c=make('div','corps12c')
  for(const [k,x,y,s=1,r=0] of o.taches||[]){const e=make('i','tache12 t-'+k);e.style.cssText=`left:${x}%;top:${y}%;--s:${s};--r:${r}deg`;f.append(e)}
  if(o.haut)f.append(ecrireLigne(make('h2',''),dore12(texte(o.haut)),o.de))
  for(const p of texte(o.t).split('\n\n').map(p=>p.trim()).filter(Boolean)){if(p.startsWith('- ')){const u=make('ul','');for(const l of p.split('\n')){const [x,n='']=l.replace(/^- /,'').split('|'),li=make('li','');li.append(make('span','',dore12(x)),make('em','',fr12(n)));u.append(li)}c.append(u)}else c.append(ecrireLigne(make('p',''),dore12(p),o.de))}
  f.append(c);const b=make('footer',''),g=make('div','');const s=ecrireLigne(make('p','signe12'),dore12(texte(o.sig)),o.de);g.append(s);if(o.poule){const q=make('span','pattes12');q.innerHTML=patte+patte;q.append(make('em','','et la Générale'));g.append(q)}
  if(o.ps)g.append(ecrireLigne(make('p','ps12'),(o.ps[0]==='('?'':'P.-S. : ')+dore12(texte(o.ps)),o.de));b.append(g);if(o.dessin&&encres12[o.dessin]){const d=make('div','dessin12c');d.innerHTML=encre12(o.dessin);b.append(d)}f.append(b);if(o.marge)f.append(make('p','marge12',fr12(o.marge)))
  const w=make('div','sceau12c');w.append(cire12(o.de),cire12(o.de));f.append(w);return f}
 const ajuster=()=>{const f=vue?.querySelector('.feuille12');if(!f)return;vue.classList.remove('long12c');const H=vue.clientHeight,L=vue.clientWidth,bas=innerHeight<=520,mini=bas?15.5:14.5;let t9=bas?18.5:min(26,max(19,L/24));for(let i=0;i<34;i++){f.style.setProperty('--t',t9+'px');if(f.scrollHeight<=H+1&&f.offsetHeight<=H+1)break;if(t9<=mini){vue.classList.add('long12c');vue.scrollTop=0;break}t9=max(mini,t9-.5)}}
 C.ajuster=ajuster;if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(ouvert)ajuster()})
 const lire12=id=>{const o=P[id],l=C.etat.l[id];if(l.e===0){l.e=o.pas?2:o.rep?1:3;aimer(o.de,1);if(!o.pas&&!o.rep){elan()}garder();semer();afficher();signal('courrier',{id,lue:true})}
  ouvert.className='lettre12c lue12';vue.replaceChildren();const f=feuille(id);vue.append(f);foley(2600,1400,.16,.05)
  const L=[],rest=boite();if(o.rep&&l.r===undefined)o.rep.forEach(([r],i)=>L.push([r,()=>repondre(id,i)]));else if(l.e===2){L.push([ou(id)?'J\u2019y vais':'C\u2019est noté',()=>{retour=null;fermer();if(!guider(id))say(but(id),3.4)}])}
  if(rest.length&&C.duTas&&!(o.rep&&l.r===undefined))L.push(['Lettre suivante',()=>{const n=boite()[0];if(n)C.ouvrir(n);else quitter()}]);if(!L.length||l.e===2||o.rep&&l.r===undefined)L.push([l.e===3||l.e===1&&l.r!==undefined?'Ranger la lettre':'Plus tard',quitter]);else if(rest.length)L.push(['Fermer',quitter]);actes(L);ajuster()}
 const repondre=(id,i)=>{const o=P[id],l=C.etat.l[id];l.r=i;l.e=3;aimer(o.de,2);elan();garder();afficher();signal('courrier',{id,reponse:i});roucoule();const s=o.rep[i][1];quitter();if(s){say(s.replace(/\*/g,''),4.2);if(fac?.etat==='pose'&&!boite().length)later(partir12,500)}}
 C.ouvrir=(id,{relire=false,retour:apres=null}={})=>{if(!dom||!C.etat.l[id])return false;if(sheet){closeSheet()}const o=P[id];ecran('lettre12c','Lettre de '+(nomDe(o.de)||'la ville'));retour=apres;if(relire||C.lue(id)){lire12(id);return true}
  const e=make('div','enveloppe12 p-'+(o.papier||'parchemin')+' m-'+o.de),ad=make('p','adresse12'),de=make('p','expe12');ad.append('Pour ',make('b','',o.a||prenom7()),make('small','',o.a?'troisième stalle, aux Lices':'la porte bleue, sur la place'));de.append(nomDe(o.de));const s=make('button','sceau12c');s.type='button';s.setAttribute('aria-label','Briser le cachet de '+nomDe(o.de));s.append(cire12(o.de),cire12(o.de));const pan=make('i','pan12');pan.append(make('i','rabat12'));e.append(make('i','dos12c'),pan,ad,de,s);vue.append(e);let fait=false
  const briser=()=>{if(fait||!ouvert)return;fait=true;e.classList.add('brise12');foley(900,240,.09,.22);foley(2400,900,.12,.08);tone(180,120,.05,'triangle',.05);later(()=>{if(ouvert?.contains(e))foley(3000,1500,.22,.05)},260);later(()=>{if(ouvert?.contains(e))lire12(id)},globalThis.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches?60:820)}
  s.onclick=e.onclick=briser;if(o.avant)vue.append(make('p','avant12',o.avant));actes([['Briser le cachet',briser],['Plus tard',quitter]]);foley(1800,1200,.14,.05);return true}
 const vueBoite=()=>{const p=toWorld(pied.x,pied.z),dx=p.x-a.x,dz=p.z-a.z,h=gateAngle+phi+PI-.62;return {face:atan2(-dx,-dz),shot:{yaw:h,zoom:3.5,pitch:.06,x:dx*.72,z:dz*.72,y:.02}}}
 const relever=C.relever=()=>{if(a.ride)dismount(a);const m=miette();if(m&&pret(pas(m))){const p=pas(m);venir(true);C.scene(null,p.dit,()=>{const k=tenu(p);if(k)prendre(k);avancer(m)},{qui:'Gustave',vue:vueBoite});return}
  const id=boite()[0];if(id){C.duTas=true;foley(520,300,.10,.12);tone(660,520,.06,'triangle',.05);if(dom)C.ouvrir(id);else{C.etat.l[id].e=P[id].pas?2:P[id].rep?1:3;garder();semer()}return}C.liste()}

 C.liste=()=>openSheet({id:'courrier',name:'Ton courrier',who:'Gustave, pigeon postal',tabs:['courrier'],say:'Rou.',facing:angleDiff(a.h,gateAngle)})
 const tache=(id,fin)=>{const o=P[id],b=button('',()=>{closeSheet();guider(id)},'task tache9 suite12c');b.append(cire12(o.de),make('strong','',(nomDe(o.de)||'La ville')+(o.titre?' · '+o.titre:'')),make('span','',but(id)),make('small','',ou(id)?'M\u2019y conduire':'Quand tu voudras'));return b}
 panes.courrier=(body,cta)=>{C.duTas=false;body.className='pane courrier12';const B=boite(),O=ouverts(),L=lues(),h=[]
  if(B.length){const b=button('',()=>{closeSheet();guideTo(porte12)},'task attend12');b.append(make('strong','',B.length>1?B.length+' lettres t\u2019attendent':'Une lettre t\u2019attend'),make('span','','Dans la boîte, devant chez toi. Gustave la garde.'),make('small','','M\u2019y conduire'));h.push(b)}
  if(O.length)h.push(make('h3','','On compte sur toi'),...O.map(id=>tache(id)));if(L.length){const g=make('div','plis12');for(const id of L){const o=P[id],b=button('',()=>C.ouvrir(id,{relire:true,retour:()=>C.liste()}),'pli9 p-'+(o.papier||'parchemin')+(C.finie(id)?'':' en12'));b.append(cire12(o.de),make('strong','',nomDe(o.de)||'La ville'),make('small','',o.rep&&C.reponse(id)===undefined?'attend ta réponse':dore7(texte(o.haut)).slice(0,34)));g.append(b)}h.push(make('h3','','Tes lettres · '+L.length),g)}
  if(!h.length)h.push(make('p','vide9','Rien encore. Gustave fait sa tournée : le drapeau rouge de ta boîte se lèvera.'));body.replaceChildren(...h);cta.hidden=true;$('#sheetNote').textContent=L.length?'Touche une lettre pour la relire.':''}
 let nb12=null;const afficher=C.afficher=()=>{if(!boutonHaut)return;const n=dort()?0:boite().length,v=n||ouverts().length||suite12.some(C.lue);boutonHaut.hidden=dort()||!v;nb12.textContent=n?String(n):'';nb12.hidden=!n;boutonHaut.classList.toggle('plein12',n>0);boutonHaut.setAttribute('aria-label',n?'Ton courrier : '+n+(n>1?' lettres t\u2019attendent':' lettre t\u2019attend'):'Ton courrier')}
 if(dom)el('#cityTools',o=>{const b=make('button','');b.id='courrierButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M4 8h24v17H4zM4 9l12 9 12-9M4 25l9-9m6 0 9 9"/></svg>';nb12=make('i','nb12');b.append(nb12);b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;C.liste()};o.append(b);boutonHaut=b;afficher()})
 {const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(dort()||!dom)return;const O=ouverts(),n=boite().length;if(!O.length&&!n)return;const L=[make('h3','','Le courrier')];if(n){const b=button('',()=>{closeSheet();guideTo(porte12)},'task');b.append(make('strong','',n>1?n+' lettres t\u2019attendent':'Une lettre t\u2019attend'),make('span','','Dans ta boîte, devant chez toi'),make('small','','M\u2019y conduire'));L.push(b)}L.push(...O.map(id=>tache(id)));body.firstChild?.after?.(...L)}}
 accueil.avis.push(()=>{if(dort())return null;const L=boite();if(!L.length)return null;const q=[...new Set(L.map(id=>nomDe(P[id].de)||'quelqu\u2019un'))];return {petit:'Le courrier',grand:L.length>1?L.length+' lettres t\u2019attendent':'Une lettre t\u2019attend',texte:'De la part de '+(q.length>1?q.slice(0,-1).join(', ')+' et '+q.at(-1):q[0])+'.',bouton:'Aller la chercher',fn:()=>accueil.partir(()=>{const p=devant(phi,U+.5,Z-2.5);accueil.surPlace(p.x,p.z,phi+PI);arrivee=.9})}})
 const refaire=C.refaire=()=>{dire12=false;semer();afficher();if(fac&&fac.etat!=='absent'&&!boite().length)fac.etat='absent'}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{for(const k in dons12)if(!C.etat.d.includes(k)){C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1}garder();nidSave()})})
}
//@@ amitie.js
'use strict'
const paliers12=[3,8,15,24,36],liensDe12=['Une tête nouvelle','On se salue','On s\u2019apprécie','De l\u2019amitié','Presque de la famille','De la famille'],coeurs12=id=>{const p=souvenirs7.g[id]?.a||0;let k=0;for(const n of paliers12)if(p>=n)k++;return k}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,G=id=>C.etat.g[id]??={o:0,n:0,t:0,u:0,c:0,d:0},nom=id=>personne(id)?.name||'',chezQui=id=>foyers[foyerDe(id)]?.nom||({taverne:'À la taverne',boulangerie:'À la boulangerie',apothicaire:'À la Sauge d\u2019Argent'})[foyerDe(id)]||''
 C.coeurs=coeurs12;C.fiche=G
 C.palier=(id,k0)=>{const k=coeurs12(id);if(k>k0){later(()=>{if(!pastime)say(nom(id)+' · '+liensDe12[k].toLowerCase(),2.8);tone(523,784,.18,'triangle',.05)},900);signal('amitie',{id,k})}}
 const vus=new Map();listeners.push((name,e)=>{if(name!=='causerie'||C.dort())return;const id=e.n.id,k=coeurs12(id);if((vus.get(id)??k)<k&&k===5)later(()=>say(nom(id)+' · '+liensDe12[5].toLowerCase(),2.8),900);if(vus.get(id)!==k&&k>=1)signal('amitie',{id,k});vus.set(id,k)})
 {const avant=promesse7;promesse7=function(n,m,k){return C.dort()?avant(n,m,k):null}}
 const papier12={garin:'sac',jehanne:'sac',milo:'cahier',lison:'cahier',perrine:'sac',aubry:'sac',colas:'sac',thibaud:'sac',martin:'cahier',pernelle:'copeau',goulven:'marin',rozenn:'marin',yann:'marin',maelle:'marin',ondine:'sac',groslouis:'sac'},signe12={aldric:'Ton Aldric',milo:'Milo, chevalier en second',lison:'Lison, hauteur',aubin:'AUBIN, HÉRAUT',garde1:'Hermine, garde',garde2:'Eudes, éveillé',goulven:'G.',rozenn:'ROZENN',brune:'Dame Brune',anselme:'Anselme',groslouis:'GROS-LOUIS',maelle:'Maëlle, capitaine',isaure:'Isaure',sibylle:'Dame Sibylle',basile:'Basile'},ajout12={garin:'(Il l\u2019a recommencé trois fois. Jehanne)',goulven:'(IL A ÉCRIT « SOUPE » TOUT SEUL ! R.)',aubry:'(Il s\u2019est endormi. C\u2019est OUI ! Perrine)',rozenn:'(Yann brode les serviettes. On n\u2019ose plus s\u2019essuyer.)',nine:'Mets quelque chose de propre. C\u2019est pour Bertrande.',yann:'La serviette est à toi. Pardon si c\u2019est trop.',pernelle:'Si tu arrives et que ça penche, c\u2019est là.'}
 const ouDine=id=>{const F=foyers[foyerDe(id)];return F?F.nom.startsWith('Chez')?F.nom.replace('Chez','chez'):'dans '+F.nom[0].toLowerCase()+F.nom.slice(1):({taverne:'à la taverne',boulangerie:'à la boulangerie',apothicaire:'sous le crocodile'})[foyerDe(id)]||'en ville'}
 for(const id in liens12)pli12('inv_'+id,{de:id,papier:papier12[id]||'parchemin',invitation:true,vite:true,titre:'invitation',haut:'Invitation',t:liens12[id].invite,sig:signe12[id]||'',ps:ajout12[id],dessin:'couverts',nuit:id==='ysee',si:()=>C.lue('bonjour')&&coeurs12(id)>=3,memo:'Un soir, tu as dîné '+ouDine(id)+'.',pas:[{parle:id,chez:true,table:true,but:()=>'Dîner avec '+nom(id)+' · '+chezQui(id),dit:liens12[id].table,fin:assis=>{G(id).d=jour7();if(!assis&&typeof repas9==='object')later(()=>{if(roomNow&&!pastime&&!speech&&!sheet&&vraiJeu)eat('soupe')},520)}}]})
 for(const id in liens12){const o=plis12['inv_'+id];if(!o.sig)o.sig=()=>nom(id)}
 C.chezLui=n=>!!n.jour?.dedans||!foyers[foyerDe(n.id)]&&roomNow?.k===foyerDe(n.id)
 const attendus=k=>C.dort()?[]:C.ouverts().map(C.pas).filter(p=>p.chez&&foyerDe(p.parle)===k).map(p=>personne(p.parle)).filter(Boolean)
 {const avant=frappe7;frappe7=function(k){for(const n of attendus(k))if(n.jour&&!n.jour.dedans){if(n.guet)veille7(n,false);if(n.cause)finit(n.cause);arrive7(n,k);n.jour.reste=120;n.jour.dort=false}avant(k)}}
 {const avant=installe7;installe7=function(k){for(const n of attendus(k))if(n.jour)n.jour.dort=false;avant(k)}}
 C.offrables=()=>Object.keys(bag).filter(k=>bag[k]>0&&foods[k]).map(k=>({k,nom:foods[k].name,n:bag[k],prendre:()=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}}))
 C.aime=(id,k)=>liens12[id]?.aime===k||liens12[id]?.plat===k
 C.offrir=(n,q)=>{const L=liens12[n.id],g=G(n.id),fort=C.aime(n.id,q.k),premier=fort&&!(liens12[n.id].plat===q.k?g.u:g.t),compte=g.o!==jour7(),vert=C.motVert?.(n,q)||'';q.prendre();g.n=min(999,g.n+1);let s=fort?q.k===L.plat&&L.ohplat||L.oh:vert||L.merci
  if(fort){if(q.k===L.plat)g.u=1;else g.t=1}if(fort||vert){n.sourire=2.2;n.hop=.6}if(compte){g.o=jour7();C.garder();C.aimer(n.id,fort?premier?4:2:vert?2:1)}else{C.garder();if(!fort&&!vert)s=s+' Tu me gâtes.'}signal('cadeau',{id:n.id,k:q.k,aime:fort||!!vert});coinSound?.();return s}
 const proposer=n=>{const L=C.offrables().slice(0,5);dit7(n,'*Tu ouvres ta besace.*',[...L.map(q=>[q.nom+(q.n>1?' × '+q.n:''),()=>menu7(n,dore7(C.offrir(n,q)))]),['Rien, finalement',()=>menu7(n,'\u2026')]])}
 {const avant=menu7;menu7=function(n,texte){avant(n,texte);if(C.dort()||!liens12[n.id]||!speech?.options?.length||!C.offrables().length)return;const o=[...speech.options];o.splice(-1,0,['J\u2019ai quelque chose pour toi',()=>proposer(n)]);dit7(n,texte,o)}}
 const moment12={garin:'Hm. *Il pousse un tabouret du pied.* Reste.',goulven:'\u2026 *Il se décale sur le banc. D\u2019une place entière.*',groslouis:'*Il range ses pelotes. Toutes.* T\u2019as cinq minutes ?',garde1:'J\u2019ai réservé onze minutes. Pour toi. Elles commencent quand tu veux.',brune:'Tu tombes bien. J\u2019allais parler à un poteau.',aubin:'*Tout bas.* Tu as un moment ? Un vrai ?',rozenn:'VIENS LÀ ! \u2026 *Elle baisse la voix.* Viens là.',milo:'Faut que je te parle. Entre chevaliers.',lison:'Moustique, laisse-nous. *Moustique reste.*',aubry:'Je suis réveillé. Il faut en profiter.',nine:'*Elle ne dit rien. Elle te fait signe d\u2019approcher.*',tibere:'« Et ce jour-là, il parla sans livre. » Tu as un moment ?'}
 C.grande=(n,sinon)=>{const g=G(n.id),L=liens12[n.id];if(!L?.coeur||g.c||coeurs12(n.id)<5||t-(n.grand12??-99)<40)return false;n.grand12=t;if(n.cause)finit(n.cause);dit7(n,moment12[n.id]||'Tu as un moment ? Un vrai ?',[['J\u2019ai tout mon temps',()=>C.scene(n,L.coeur,()=>souvenir(n),{mot:'\u2026'})],['Une autre fois',()=>sinon()]]);return true}
 const souvenir=n=>{const id=n.id,g=G(id),m=memoire7(id),[titre,phrase]=cadeaux7[id]||['Un souvenir','Tiens. C\u2019est pour toi.'];g.c=1;m.c|=2;garde7();C.garder();signal('amitie',{id,grande:true});dit7(n,phrase,[['Merci',()=>{hush();const neuve=!C.etat.d.includes('etagere_souvenirs');if(neuve)C.donner('etagere_souvenirs');a.cheerful=2;if(dom)later(()=>C.montrerSouvenir?.(id,titre,neuve),neuve?0:300)}]])}
 {const avant=talk;talk=n=>{if(!C.dort()&&!C.attend(n.id)&&!service7(n)&&C.grande(n,()=>avant(n)))return;avant(n)}}
 let page=null;const connus=()=>Object.keys(liens12).filter(id=>personne(id)&&((souvenirs7.g[id]?.n||0)>0||(souvenirs7.g[id]?.a||0)>0||C.lues().some(q=>plis12[q].de===id)))
 C.carnet=(id=null)=>{page=id&&liens12[id]?id:null;openSheet({id:'adresses',name:'Carnet d\u2019adresses',who:'Tes amis',tabs:['adresses'],say:'Un c\u0153ur gagné ne se perd jamais.',facing:angleDiff(a.h,gateAngle)});if(sheet?.tab==='adresses')Object.assign(sheet,{zoom:2.35,pitch:.06})}
 const coeursVus=C.coeursVus=(k,cls='')=>{const e=make('span','coeurs12 '+cls);e.setAttribute('role','img');e.setAttribute('aria-label',k+' c\u0153ur'+(k>1?'s':'')+' sur 5');for(let i=0;i<5;i++)e.append(make('i',i<k?'':'vide12'));return e}
 const quand=j=>{const d=jour7()-j;return !j||d<0?'':d<1?'aujourd\u2019hui':d<2?'hier':'il y a '+d+' jours'}
 const memoires=id=>{const g=C.etat.g[id],L=C.lues().reverse().filter(q=>plis12[q].de===id&&C.finie(q)&&plis12[q].memo).map(q=>[C.texte(plis12[q].memo),C.etat.l[q].j,plis12[q].don&&C.etat.d.includes(plis12[q].don)?dons12[plis12[q].don].name:'']);if(g?.c&&cadeaux7[id])L.push(['Vous avez parlé longtemps.',0,cadeaux7[id][0]]);return L}
 C.memoires=memoires
 panes.adresses=(body,cta)=>{cta.hidden=true;body.className='pane adresses12';const L=connus().sort((p,q)=>coeurs12(q)-coeurs12(p)||(souvenirs7.g[q]?.a||0)-(souvenirs7.g[p]?.a||0))
  if(!page||!L.includes(page)){$('#sheetNote').textContent=L.length?L.length+' personne'+(L.length>1?'s':'')+' sur '+Object.keys(liens12).length+'. Parle, rends service, offre quelque chose : les c\u0153urs viennent.':'Parle à quelqu\u2019un : sa page s\u2019ouvrira ici.';const g=make('div','gens12');for(const id of L){const n=personne(id),b=button('',()=>{page=id;renderSheet();$('#sheetBody').scrollTop=0},'ami12');b.append(photo7(id),make('strong','',n.name),coeursVus(coeurs12(id)));g.append(b)}body.replaceChildren(g);return}
  const id=page,n=personne(id),k=coeurs12(id),g=C.etat.g[id]||{},I=liens12[id],F=foyers[foyerDe(id)],tete=make('div','fiche12'),box=make('div','');box.append(make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),coeursVus(k,'grand12'),make('em','',liensDe12[k]));tete.append(photo7(id),box)
  const gout=make('div','gout12');if(g.t)gout.append(R.software||typeof HTMLCanvasElement!=='function'?make('i','meuble'):still('mets',I.aime),make('p','',''));else gout.append(make('i','mystere12','?'),make('p','',''));gout.lastChild.append(make('strong','',g.t?foods[I.aime].name:'Ce qui lui ferait plaisir'),make('span','',g.t?'Son petit bonheur. Tu l\u2019as trouvé.':I.indice));const plat=I.plat&&C.ligneGout?.(id)
  const row=make('div','places');row.append(button('Tout le carnet',()=>{page=null;renderSheet()}),button('M\u2019y conduire',()=>{const o=C.lieuDe(id);closeSheet();if(o)guideTo(o)}));if(souvenirs7.g[id]?.h.length)row.append(button('Vos discussions',()=>{closeSheet();ouvreCarnet(id)}))
  const M=memoires(id),fil=make('div','memoires12');for(const [s,j,d] of M){const p=make('p','',s);if(d)p.append(make('b','',d));if(quand(j))p.append(make('small','',quand(j)));fil.append(p)}
  const P=C.lues().filter(q=>plis12[q].de===id),plis=make('div','plis12');for(const q of P){const o=plis12[q],b=button('',()=>{C.ouvrir(q,{relire:true,retour:()=>C.carnet(id)})},'pli9 p-'+(o.papier||'parchemin')+(C.finie(q)?'':' en12'));b.append(C.cire(id),make('small','',dore7(C.texte(o.haut)||'Sans titre').slice(0,30)));plis.append(b)}
  $('#sheetNote').textContent=k>=5?'De la famille. C\u2019est écrit ici, et ça ne s\u2019efface pas.':k===2?'Encore un peu, et une invitation arrivera par ta boîte.':'Prochain c\u0153ur : '+liensDe12[k+1].toLowerCase()+'.'
  body.replaceChildren(tete,row,make('h3','','Ce qui lui plaît'),gout,...(plat?[plat]:[]),...(M.length?[make('h3','','Vos souvenirs'),fil]:[]),...(P.length?[make('h3','','Ses lettres'),plis]:[]))}
 {const avant=cadre7;cadre7=function(n){avant(n);if(!dom||typeof ligne7!=='object'||!ligne7||C.dort()||!liens12[n.id])return;const k=coeurs12(n.id);ligne7.firstChild.replaceChildren(coeursVus(k,'ligne12c'),liensDe12[k]);ligne7.lastChild.onclick=()=>{hush();C.carnet(n.id)}}}
 {const avant=panes.courrier;panes.courrier=(body,cta)=>{avant(body,cta);if(!dom)return;const L=connus(),b=button('',()=>{closeSheet();C.carnet()},'task carnet12');b.append(make('strong','','Carnet d\u2019adresses'),make('span','',L.length?L.length+' visage'+(L.length>1?'s':'')+', et ce que tu sais d\u2019eux':'Encore vide'),make('small','','L\u2019ouvrir'));body.prepend(b)}}
}
//@@ tablee.js
'use strict'
const tablee13={on:null}
{
 const D=tablee13,C=courrier12,SIEGE=.475,TABLE=.74,v1=V(),v2=V(),v3=V(),v4=V()
 const PLACE={toi:-.56,hote:.54,bout:1.40,table:-.70}
 D.place=(r,combien=2)=>{
  const large=combien>2?1.72:1.18,S=solids.filter(s=>s.x>r.x0-1&&s.x<r.x1+1&&s.z>r.z0-1&&s.z<r.z1+1&&!folk.some(n=>n.jour?.solide===s)),pris=(x,z,m)=>S.some(s=>horsDe(s,{x,z},m)),libre=(X,Z)=>{let k=0;for(let i=0;i<=6;i++)for(let j=0;j<=5;j++)if(pris(X+mix(-large,large,i/6),Z+mix(-.30,1.12,j/5),.02))k++;return k}
  let best=null;for(let z=r.z0+.78;z<r.z0+2.5;z+=.12)for(let x=r.x0+large+.30;x<=r.x1-large-.30;x+=.12){
   const u=x-r.x;if(r.octo&&abs(u)+(r.z0+2.2-z)*.9>1.5)continue;const k=libre(x,z);if(k>1)continue
   const n=k*2.5+(z-r.z0-.78)*1.1+abs(abs(u)-1.35)*.85+(u>0?0:.02);if(!best||n<best.n)best={n,x,z,cote:abs(u)<.2?1:Math.sign(u)}}
  return best}
 const bol=(M,s)=>M.at(0,.066*s,0,0,()=>{M.brillant=true;mets.F.bol(M);M.brillant=false;M.at(0,.044,0,0,()=>mets.F.liquide(M,.124,ton13()))},{s}),ton13=()=>D.plat?recettes12[D.plat].teinte:0xd8742a
 const pain=M=>{M.box(0,.012,0,.30,.024,.20,0xb98350,3);M.lathe(.165,.012,.0,[[.020,-.010],[.024,0],[.020,.010]],0xa8703f,3,10,{rx:PI/2});M.ball(-.01,.072,0,.108,.058,.082,0xb8722e,0,22,{shade:.35});for(let i=-1;i<=1;i++)M.strand([[-.062+i*.046,.116-.010*abs(i),-.052],[-.012+i*.046,.129-.012*abs(i),0],[.036+i*.046,.116-.010*abs(i),.052]],()=>.0062,0xf0d49a,0,5,{flat:.5});M.at(.115,.030,.055,.7,()=>{M.ball(0,.014,0,.048,.011,.040,0xf6e6c0,0,14);M.lathe(0,.013,0,[[.047,-.008],[.052,0],[.047,.008]],0xb8722e,0,18,{sz:.84})})}
 const pichet=(M,c)=>{M.brillant=true;M.lathe(0,0,0,[[.044,0],[.050,.006],[.068,.040],[.072,.078],[.056,.130],[.042,.160],[.047,.184],[.052,.190],[.046,.190],[.038,.166],[0,.160]],c,0,24);M.lathe(0,.082,0,[[.0725,-.012],[.0745,0],[.0725,.012]],0xf3e6cc,0,24);M.strand(courbe29([[.050,.166,0],[.098,.150,0],[.106,.098,0],[.066,.056,0]]),()=>.0085,c,0,7);M.sheet([[-.040,.188,-.022],[-.066,.200,0],[-.040,.188,.022]],c,0);M.brillant=false}
 const lanterne=M=>{const l=0xd9962f;M.lathe(0,0,0,[[.064,0],[.068,.008],[.054,.018],[.050,.030]],l,0,16);for(let i=0;i<6;i++){const h=i*tau/6;M.strand([[.047*sin(h),.026,.047*cos(h)],[.050*sin(h),.100,.050*cos(h)],[.043*sin(h),.172,.043*cos(h)]],()=>.0040,l,0,5)}M.lathe(0,.168,0,[[.054,0],[.058,.008],[.034,.034],[.016,.046],[.018,.058],[0,.064]],l,0,16);M.strand(Array.from({length:11},(_,i)=>{const h=i*PI/10;return [.026*cos(h),.226+.030*sin(h),0]}),()=>.0034,l,0,5);M.cyl(0,.052,0,.017,.016,.050,0xfff0cf,0,12);M.lathe(0,.076,0,[[.004,0],[.0105,.012],[.0080,.028],[0,.052]],0xffc869,g9.lueur,10,{glow:-2.2});M.ball(0,.092,0,.0065,.013,.0065,0xfff3c8,g9.lueur,8,{glow:-3})}
 const mobilier=(M,o)=>{
  const {c,s,autres}=o,W=autres.length?1.02:.94,bois=0x9a6236,r=dice(o.graine)
  M.box(0,SIEGE-.030,.02,2.24,.058,.38,0xa9713f,g9.bois,{soft:.30});for(const f of [-1,1])M.at(f*.84,0,.02,0,()=>{M.box(0,.225,0,.070,.40,.26,0x8a5632,g9.bois,{taper:.16});M.box(0,.026,0,.085,.052,.36,0x7a4a2c,g9.bois,{soft:.3})});M.box(0,.17,.02,1.62,.050,.050,0x7a4a2c,g9.bois,{soft:.3})
  const Z=PLACE.table;for(let i=-1;i<=1;i++)M.box(0,TABLE-.022,Z+i*.226,W*2,.044,.221,[0xb07a45,0xa9713f,0xb98350][i+1],g9.bois,{soft:.22});M.box(0,TABLE-.075,Z,W*1.76,.060,.46,0x7a4a2c,g9.bois);for(const f of [-1,1]){for(const q of [-1,1])M.box(f*W*.74,.345,Z,.060,.80,.066,0x7a4a2c,g9.bois,{rx:q*.62});M.lathe(f*W*.74,.345,Z,[[.020,-.050],[.024,-.044],[.024,.044],[.020,.050]],0x4a4652,g9.metal,8,{rz:PI/2})}
  const L=.62,clair=mixColor(c,0xfff2d8,.72),devant=Z-.342,pli=(u,v)=>.010*sin(u*19+1)*v;M.nappe((u,v)=>{const x=(u-.5)*2*L;return v<.62?[x,TABLE+.0030+.0015*sin(x*9)*sin(v*17),mix(Z+.30,devant-.004,v/.62)]:[x+.012*sin(v*7+u*9)*(v-.62),TABLE+.003-.27*(v-.62)/.38,devant-.010-pli(u,(v-.62)/.38)-.004]},22,12,clair,g9.etoffe,{double:true})
  for(const [k,e] of [[.060,.012],[.092,.004]])M.nappe((u,v)=>{const x=(u-.5)*2*L,y=TABLE+.003-.27+k+(v-.5)*2*e;return [x+.004*sin(u*9),y,devant-.0135-pli(u,.8)-.004]},22,1,c,g9.etoffe,{double:true})
  for(let i=0;i<46;i++){const u=(i+.5)/46,x=(u-.5)*2*L;M.strand([[x,TABLE-.266,devant-.014-pli(u,1)],[x+r(-.004,.004),TABLE-.300,devant-.015-pli(u,1)]],()=>.0022,i%4?clair:c,g9.etoffe,3)}
  const pose=(x,z,ry,fn,k=1)=>M.at(x,TABLE+.0045,z,ry,()=>fn(M),{s:k});pose(-.17,Z-.05,.5,pain);pose(.20,Z-.13,-.6,m=>pichet(m,c));pose(.015,Z+.17,0,lanterne)
  pose(.40,Z-.16,0,()=>{M.brillant=true;M.lathe(0,0,0,[[.024,0],[.030,.010],[.032,.058],[.028,.058],[.026,.014],[0,.012]],0x7fa6b8,0,14);M.brillant=false;for(let i=0;i<5;i++){const h=i*2.39996,x=.030*sin(h),z=.030*cos(h);M.strand([[x*.2,.03,z*.2],[x*.7,.10,z*.7],[x*1.5,.150+.012*(i%3),z*1.5]],()=>.0026,0x6f9a45,0,4);for(let k=0;k<6;k++){const a=k*tau/6;M.ball(x*1.5+.0115*sin(a),.153+.012*(i%3),z*1.5+.0115*cos(a),.0080,.0032,.0080,i%2?0xffffff:0xf6c244,0,6)}M.ball(x*1.5,.156+.012*(i%3),z*1.5,.0058,.0045,.0058,0xe0962a,0,7)}})
  for(const q of autres)M.at(q.lx,0,PLACE.table,0,()=>{M.lathe(0,SIEGE-.050,0,[[.150,0],[.178,.010],[.180,.036],[.168,.050],[0,.052]],0xa9713f,g9.bois,20);for(let i=0;i<3;i++){const h=i*tau/3+.4;M.strand([[.10*sin(h),SIEGE-.05,.10*cos(h)],[.165*sin(h),0,.165*cos(h)]],()=>.021,0x7a4a2c,g9.bois,7)}})}
 const fumet=D.fumet=(parent,x,y,z,w,h,graine=0,force=.62)=>{if(R.software||!layered)return null;const G=new T.PlaneGeometry(1,1,1,1);G.translate(0,.5,0);const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:airs.uTime,uT:{value:new T.Vector4(w,h,graine,force)}},
   vertexShader:'varying vec2 q;uniform vec4 uT;void main(){q=uv;vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,r=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)+vec3(1e-5,0.,0.));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x*uT.x+vec3(0.,position.y*uT.y,0.),1.);}',
   fragmentShader:'varying vec2 q;uniform vec4 uT;uniform float uTime;float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}void main(){float t=uTime+uT.z*7.,y=q.y,x=(q.x-.5)*2.;x+=(b9(vec2(y*2.3-t*.50,uT.z))-.5)*1.5*y;float l=mix(.34,.80,y),m=smoothstep(l,0.,abs(x)),f=b9(vec2(x*2.1+uT.z,y*2.6-t*.80))*.62+b9(vec2(x*5.2+uT.z*3.,y*5.6-t*1.45))*.38,a=m*smoothstep(.30,.74,f)*smoothstep(0.,.12,y)*smoothstep(1.,.28,y)*uT.w;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(1.,.975,.94,1.)).rgb,a);}'});const o=new T.Mesh(G,m);o.position.set(x,y,z);o.frustumCulled=false;o.renderOrder=6;o.userData.scenery=true;parent.add(o);return o}
 const cuillere=M=>{M.ball(0,.018,0,.0165,.024,.0070,0xb98350,g9.bois,12,{shade:.25});M.strand([[0,.036,0],[0,.100,.004],[0,.175,0]],u=>.0062-.0014*sin(u*PI),0xb98350,g9.bois,6);M.ball(0,.178,0,.0072,.0090,.0062,0xa8703f,g9.bois,7)}
 const nuit=(P,r)=>{const M=new Mason(),L=1.02,H=2.72,rangs=[[0,0x2b4f8e],[.30,0x3c69ad],[.46,0x2c5296],[.72,0x17336e],[1,0x0c1c48]],q=M.n;for(const [v,c] of rangs)for(const x of [-L,L]){M.color(c);M.vert(x,v*H,0,0,0,1,0,0,0)}for(let i=0;i<rangs.length-1;i++){const a=q+i*2;M.idx.push(a,a+1,a+2,a+1,a+3,a+2)}
  const plat=(X,z,c)=>{const o=M.n;M.color(c);for(const [x,y] of X)M.vert(x,y,z,0,0,1,0,0,0);for(let i=1;i<X.length-1;i++)M.idx.push(o,o+i,o+i+1)},rond=(x,y,z,R9,c,n=20)=>plat(Array.from({length:n},(_,i)=>[x+R9*cos(i*tau/n),y+R9*sin(i*tau/n)]),z,c),h=dice(r.graine||29)
  rond(.30,2.02,.004,.205,0x34609f,28);rond(.30,2.02,.006,.150,0x6f98cc,28);rond(.30,2.02,.008,.108,0xfdf3d2,28);rond(.262,2.05,.010,.018,0xe6dcb6,9);rond(.336,1.985,.010,.013,0xe6dcb6,8)
  for(let i=0;i<34;i++){const x=h(-L,L),y=h(1.12,2.68),s=h(.0045,.0125);if(hypot(x-.30,y-2.02)<.24)continue;plat([[x-s,y],[x,y-s*.42],[x+s,y],[x,y+s*.42]],.012,0xf4f1dc);plat([[x-s*.42,y],[x,y-s],[x+s*.42,y],[x,y+s]],.013,0xfffbe8)}
  for(const [z,c,T9] of [[.016,0x1b356c,[[-1.02,.98],[-.80,1.20],[-.52,.92],[-.40,.92],[-.40,1.34],[-.34,1.42],[-.28,1.34],[-.28,.90],[.02,1.12],[.34,.86],[.62,1.10],[1.02,.88]]],[.022,0x0f2047,[[-1.02,.66],[-.70,.92],[-.36,.62],[-.10,.62],[.18,.88],[.44,.64],[.44,.80],[.52,.80],[.52,.66],[.80,.84],[1.02,.70]]]]){const o=M.n;M.color(c);for(const [x,y] of T9){M.vert(x,0,z,0,0,1,0,0,0);M.vert(x,y,z,0,0,1,0,0,0)}for(let i=0;i<T9.length-1;i++){const a=o+i*2;M.idx.push(a,a+2,a+1,a+1,a+2,a+3)}}
  for(const [x,y] of [[-.62,.56],[.22,.60],[.86,.52]])plat([[x-.036,y-.05],[x+.036,y-.05],[x+.036,y+.04],[x,y+.07],[x-.036,y+.04]],.026,0xffc464)
  const m=new T.Mesh(M.geometry(),D.encre??=new T.MeshBasicMaterial({vertexColors:true,fog:false}));P.add(m);return m}
 const regler=(r,feu=null)=>interieur.regler({...r,foyer:feu||(r.foyer&&typeof r.foyer==='object'?r.foyer:null)}),garde=['x','z','h','turn','haut','fixe','assis','siege','pieds','action','T0','fin','absent','voile','but','cible','phaseBut','glisse','cause','couche','wave','sourire','prises'],vers=(q,x,z)=>[q.x-x,q.z-z]
 const mettre=(n,texte,fin)=>{
  const r=roomNow,k=foyerDe(n.id),famille=(foyers[k]?.gens||[]).map(personne).filter(m=>m&&m!==n&&m.jour?.dedans).slice(0,1),P=D.place(r,2+famille.length)||(famille.length?D.place(r,2):null);if(!P)return false
  const s=P.cote,autres=(famille.length&&D.place(r,2+famille.length)?famille:[]).map(m=>({n:m,lx:-s*PLACE.bout})),toiX=PLACE.toi*-s,hoteX=PLACE.hote*-s
  const g=group(town,P.x,0,P.z);g.rotation.y=PI;g.userData.scenery=true;const gens=[{n,lx:hoteX,lz:.02,cap:-.20*Math.sign(hoteX),bol:[hoteX*.88,PLACE.table+.13]},...autres.map(q=>({...q,lz:PLACE.table,cap:PI/2*Math.sign(q.lx)*.86,bol:[q.lx*.60,PLACE.table]}))]
  const c=foyers[k]?.c??({taverne:0xa03c33,boulangerie:0xd98a2c,apothicaire:0x2f7f6a})[k]??0x2f6f8f,M=metier9();mobilier(M,{c,s,autres,graine:n.id.length*31+7});for(const q of gens)M.at(q.bol[0],TABLE+.0045,q.bol[1],q.lx,()=>bol(M,.80))
  M.build(g);const mien=group(g,toiX*.86,TABLE+.0045,PLACE.table+.13),B=metier9(),S9=metier9(),k9=a.body.getWorldScale(v1).x;B.at(0,.066,0,0,()=>{B.brillant=true;mets.F.bol(B)});B.build(mien);mien.scale.setScalar(k9);mien.soupe=group(mien,0,.066+.044,0);mets.F.liquide(S9,.124,ton13());S9.build(mien.soupe,{cast:false});for(const q of gens)fumet(g,q.bol[0],TABLE+.085,q.bol[1],.36,.58,q.lx*7,1);mien.fume=fumet(mien,0,.10,0,.36,.58,3,1)
  for(const q of gens){q.cuil=group(town);const K=metier9();cuillere(K);K.build(q.cuil,{cast:false})}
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
 const asseoirTous=vite=>{const o=D.on,d=vite?9:1/60,[x,z]=vers(o.P,o.toi.lx,o.toi.lz),w=toWorld(x,z);a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here={x,z};a.floor=ground(x,z);a.siege=1;a.v=0;const cap=gateAngle+PI-.32*Math.sign(o.toi.lx)*(o.phase==='mange'?.35:1);a.h=vite?cap:a.h+angleDiff(cap,a.h)*min(1,d*5)
  for(const q of o.gens){const [X,Z]=vers(o.P,q.lx,q.lz),n=q.n;n.x=X;n.z=Z;n.h=PI+q.cap;n.turn=n.h;n.assis=true;n.siege=SIEGE;n.reel=0;if(n.jour?.solide){n.jour.solide.x=X;n.jour.solide.z=Z}}if(vite){rangs.n=-1;a.cape?.reset?.();for(const l of a.legs){l.px=null;l.swing=null}}}
 const mains=(A,B)=>{const o=D.on;if(!o)return;const k=.5+.5*sin(t*.9),r9=max(0,sin(t*.63))**6;A.lerp(v3.set(-.27,.170+.006*k,-.47),.96);B.lerp(v3.set(.25,.172+.10*r9,-.49-.05*r9),.96)}
 const tour=T9=>{const u=cadence(T9,3.3),monte=ease(clamp((u-.14)/.20))*(1-ease(clamp((u-.52)/.18)));return {u,monte,plonge:sin(PI*clamp(u/.16))*(1-monte),plein:u>.10&&u<.46}}
 metiers.mange13=(Q,n,T9)=>{const {u,monte,plonge}=tour(T9),b=u>.40&&u<.50;fixes?.(Q,0);mainG(Q,-.15,.72,-.30);mainD(Q,mix(.13,.13,monte),mix(.86-.05*plonge,1.06,monte),mix(-.36,-.30,monte));coudes(Q,1,-.35,.35);Q.odx=.2;Q.trx=mix(-.24,-.02,monte);Q.urx=mix(-.10,-.03,monte);Q.bouche=b?.55:u>=.50&&u<.80?.10+.12*abs(sin(T9*9)):.05;Q.clin=max(Q.clin,b?.5:0);Q.sourcil=.25+.35*monte;Q.try=.16*sin(T9*.5+n.graine)*(1-monte);Q.tientG=Q.tientD=0}
 const suivreCuilleres=()=>{for(const q of D.on.gens){const n=q.n,parle=n.auJoueur>0,T9=n.T-(n.T0||0),{monte,plonge,plein}=tour(T9),P=n.P,[bx,bz]=vers(D.on.P,...q.bol),bouche=toTownPoint(n,0,1.205+P.py,-.285),bas=[bx,TABLE+.082-.020*plonge,bz],k=parle?0:monte,X=[0,1,2].map(i=>mix(bas[i],bouche[i],k));if(k>0&&k<1)X[1]+=.05*sin(PI*k)
   const M9=parle?[bx+.10*cos(n.h),TABLE+.16,bz-.10*sin(n.h)]:toTownPoint(n,P.mdx,P.mdy+P.py+.03,P.mdz);q.cuil.position.set(...X);v1.set(M9[0]-X[0],M9[1]-X[1],M9[2]-X[2]).normalize();q.cuil.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}}
 const suivre=d=>{const o=D.on;if(!o)return;if(roomNow!==o.r){rendre();return}o.t+=d;o.u+=d;o.d=d;for(const q of o.gens)if(o.phase!=='parle'||q.n!==o.n)q.n.auJoueur=0;asseoirTous(false);suivreCuilleres()
  if(o.phase==='mange'){meal.time+=d;if(repas9.suivre(d)){endMeal(true);a.mine9='sourire';a.pose=mains;o.phase='fin';o.u=0;for(const q of o.gens){q.n.action='rire';q.n.sourire=2}}}
  else if(o.phase==='fin'&&o.u>1.5&&!o.sort){o.sort=true;finir(true)}}
 const finir=bien=>{const o=D.on;if(!o)return;hush();veil(()=>{rendre();a.cheerful=3;if(bien){const f=()=>o.fin?.(true);if(typeof setTimeout==='function')later(f,500);else f()}})}
 const regarder=()=>{const o=D.on;if(!o||sheet)return false;const A9=camera.aspect||1.4,q=clamp((1.30-A9)/.80),large=clamp((A9-1.70)/.40),bout=o.gens.length>1?.35:0;o.m=(o.m||0)+((o.phase==='parle'?0:1)-(o.m||0))*min(1,(o.d||.016)*1.7);const m=ease(o.m),z=mix(3.05,2.86,m)+bout+2.30*q,x=o.s*(1.05+.10*sin(o.t*.11))*(1-.35*q),y=1.50+.35*q
  const cx=o.toi.lx*.26+(o.gens.length>1?-o.s*.16:0)-.62*large*(1-m),cy=mix(mix(1.20,1.12,large)-.70*q,mix(.98,1.04,large)-.40*q,m),[X,Z]=vers(o.P,x,-z),[U,W9]=vers(o.P,cx,-.10),e=toWorld(X,Z),c=toWorld(U,W9);camera.position.set(e.x,y,e.z);camera.lookAt(c.x,cy,c.z);return true}
 if(typeof figure==='object'&&figure.cible){const avant=figure.cible;figure.cible=p=>{const o=p===a&&D.on;if(!o||repas9.k)return avant(p);const q=o.gens[floor(t/7)%3===2&&o.gens[1]?1:0].n,w=toWorld(q.x,q.z);return sin(t*.5)>.86?[a.x-sin(a.h)*.8,.8,a.z-cos(a.h)*.8]:[w.x,1.30,w.z]}}
 {const v0=vieDuJour;vieDuJour=function(n,d){return D.on?.gens.some(q=>q.n===n)?true:v0(n,d)}}
 D.diner=(n,texte,fin,{plat=null}={})=>{if(R.software||!layered||!roomNow||roomNow.dehors||D.on||pastime||typeof repas9!=='object'||!D.place(roomNow,2))return false;hush();if(typeof clearInput==='function')clearInput();D.plat=plat
  veil(()=>{if(mettre(n,texte,fin))later(D.parler,720);else C.scene(n,texte,()=>fin(false))});return true}
 D.parler=()=>{const o=D.on;if(!o||o.phase!=='parle'||speech)return;C.scene(o.n,o.texte,()=>{if(D.on!==o)return;o.phase='mange';o.u=0;const e=toWorld(...vers(o.P,o.s*1.02,-3)),y=atan2(e.x-a.x,e.z-a.z);const k9=D.plat?'plat_'+D.plat:'soupe';Object.assign(meal,{k:k9,time:0,bites:0,turn:a.h,oeil:angleDiff(y,a.h+PI)});a.mine9=null;repas9.servir(k9)
   repas9.attabler(o.mien.getWorldPosition(v4).add(v3.set(0,.066*o.mien.scale.y,0)),()=>{if(!D.on)return;o.mien.visible=true;o.mien.soupe.visible=false;if(o.mien.fume)o.mien.fume.visible=false})
   o.mien.visible=false;a.pose=dinePose;pastime.label='Passer';hudKey=''},{mot:'On mange'})}
 listeners.push(name=>{if((name==='round'||name==='town')&&D.on)rendre()})
 C.tablee=D.diner
}
//@@ potager.js
'use strict'
const carres12=[[18.32,35.20,.257],[20.12,34.72,.257],[21.62,34.14,.503],[23.36,33.18,.503]]
const potager12={etat:null,lits:[],verse:null,ici:null,DUEL:6,EAU:14}
{
 const P=potager12,C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,{DUEL,EAU}=P,NIV=14,maintenant=()=>Date.now(),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a,vrai=(v,d)=>Number.isFinite(+v)?+v:d
 const neuf=()=>({v:1,l:{},r:{},c:{},n:0,q:0,a:0})
 P.lire=s=>{const o=neuf(),objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};s=objet(s)
  for(const [id,l] of Object.entries(objet(s.l))){const q=plantes12[l?.k];if(!/^[pc]\d{1,3}$/.test(id)||!q)continue;o.l[id]={k:l.k,p:clamp(vrai(l.p,0),0,q.besoin),e:clamp(vrai(l.e,0),0,EAU),t:vrai(l.t,maintenant()),b:entier(l.b,0,9)}}
  for(const [z,m] of [['r',99],['c',9999]])for(const [k,n] of Object.entries(objet(s[z])))if(plantes12[k]&&entier(n,0,m))o[z][k]=entier(n,0,m);o.n=entier(s.n,0,99999);o.q=entier(s.q,0,999);o.a=entier(s.a,0,1);return o}
 P.etat=P.lire(keep.get('potager',null));partie.volet('potager',v=>{P.etat=P.lire(v);P.refaire()},()=>P.etat);const garder=P.garder=()=>keep.set('potager',P.etat)
 const pas12=()=>P.etat.n?1:4,pousser=(l,T9)=>{const b=plantes12[l.k].besoin,dt=clamp((T9-l.t)/60000,0,1e6);l.t=T9;const w=min(l.e,dt);l.e=max(0,l.e-dt);if(l.p<b)l.p=min(b,l.p+(dt+w)*pas12())}
 P.tic=(T9=maintenant())=>{for(const l of Object.values(P.etat.l))pousser(l,T9)};P.age=l=>l?clamp(l.p/plantes12[l.k].besoin):0;P.mur=l=>!!l&&l.p>=plantes12[l.k].besoin
 P.duel=()=>{P.tic();let n=0;for(const l of Object.values(P.etat.l))if(!P.mur(l)){l.p=min(plantes12[l.k].besoin,l.p+DUEL*(l.e>0?1.5:1)*(P.etat.n?1:2));n++}if(n)garder();return n}
 if(typeof futaie==='object')futaie.large=()=>!roomNow&&P.tous().some(b=>hypot(here.x-b.x,here.z-b.z)<3.4)?6:0
 listeners.push((name,e)=>{if(name==='end'&&!e?.essai)P.duel();else if(name==='town'){if(e.open){P.tic();ordonner(true)}else reposer()}else if(name==='salute')saluee();else if(name==='courrier'&&e.id==='sansnom'&&e.finie)empoter()})
 const empoter=()=>{for(const [id,l] of Object.entries(P.etat.l))if(l.k==='mystere')delete P.etat.l[id];for(let i=tetes.length-1;i>=0;i--){jeter(tetes[i].g);tetes.splice(i,1)}garder();ordonner()}
 const source12={carotte:'graines',chou:'graines',courge:'arrosoir',fraise:'fraises',lavande:'herbier',tournesol:'soleils',citrouille:'geante',mystere:'sansnom'},indices12={fraise:'Deux chevaliers en ont plein les poches',courge:'La porteuse d\u2019eau garde un sachet',lavande:'La fleuriste en rêve. De loin',tournesol:'On en grave sur les brioches',citrouille:'Colas la garde pour plus tard'}
 P.connue=k=>k==='mystere'?C.lue('sansnom')&&!C.etat.d.includes('fleur_bonjour'):!!P.etat.a||C.lue(source12[k]);P.graines=()=>Object.keys(plantes12).filter(P.connue)
 P.combien=k=>P.etat.r[k]||0;P.prendre=(k,n=1)=>{if(P.combien(k)<n)return false;P.etat.r[k]-=n;if(!P.etat.r[k])delete P.etat.r[k];garder();return true}
 P.ranger=(k,n)=>{P.etat.r[k]=min(99,P.combien(k)+n);P.etat.c[k]=(P.etat.c[k]||0)+n;P.etat.n++;garder()}
 const compte=P.compte=(k,n)=>n>1?n+' '+plantes12[k].des:plantes12[k].un;P.contenu=()=>Object.keys(plantes12).filter(P.combien).map(k=>compte(k,P.combien(k)))
 const fabrique=(id,x,z,h,w,d,y,site,o)=>({id,x,z,h,w,d,y,site,o,get l(){return P.etat.l[id]||null}}),duPre=carres12.map(([x,z,h],i)=>fabrique('p'+i,x,z,h,1.36,1.36,ground(x,z)+.17,'pre')),deCour=[];P.lits=duPre;const tous=()=>[...duPre,...deCour]
 P.tous=tous;const art=k=>({carotte:'les carottes',fraise:'les fraises',lavande:'la lavande',chou:'les choux',tournesol:'les tournesols',courge:'les courges',citrouille:'la citrouille',mystere:'la fleur'})[k]
 P.action=b=>{const l=b.l;if(P.verse)return 'Poser l\u2019arrosoir';if(!l)return P.graines().length?'Semer':'Lire l\u2019écriteau';if(P.mur(l))return l.k==='mystere'?'Dire bonjour':'Cueillir '+art(l.k);return l.e<=0?'Arroser':'Regarder pousser'}
 P.agir=b=>{if(pastime||speech)return;if(a.ride)dismount(a);P.tic();if(P.verse){reposer();return}const l=b.l;if(!l){P.graines().length?P.ouvrir(b):ecriteau();return}if(P.mur(l)){l.k==='mystere'?bonjour(b):cueillir(b);return}if(l.e<=0)arroser();else regarder(b)}
 const ecriteau=()=>speak('Un écriteau','« Terre à prendre. Sérieux, s\u2019abstenir. Rigolos, bienvenue. » C\u2019est signé Colas. Il y a aussi un pouce, en terre.',[['Ça m\u2019intéresse',()=>{hush();if(!C.dort()&&!C.etat.l.graines&&plis12.graines&&C.lue('boite'))C.envoyer('graines');else say(C.dort()?'Avec ta maison, Colas saura où t\u2019écrire':'Colas t\u2019écrira. Il cherche encore son crayon',3)}],['Bonne journée, le pouce',hush]])
 const seuil=b=>b.site==='pre'?{x:b.x-.95*sin(b.h),z:b.z-.95*cos(b.h),reach:1.25}:{x:b.x,z:b.z,reach:1.62}
 const flanc=b=>({x:b.x+.95*cos(b.h),z:b.z-.95*sin(b.h),reach:.95})
 const porteLit=(b,dedans,q=seuil(b))=>({id:'lit12_'+b.id,facing:0,reach:q.reach,inside:dedans||'pre',lit12:true,get x(){return partie.courante==='visite'&&dedans?-9999:q.x},z:q.z,get sol(){},set sol(v){},get name(){return P.action(b)},open(){P.agir(b)}})
 for(const b of duPre){doors.push(porteLit(b,false));meuble(b.x,b.z,1.52,1.52,b.h)}doors.push(porteLit(duPre.at(-1),false,flanc(duPre.at(-1))))
 doors.push({id:'potager12',name:'Le potager',x:20,z:32.3,facing:PI,reach:.01,lit12:true,get sol(){},set sol(v){},open(){}})
 const numero=o=>{const pris=new Set(nidTous().flat().map(q=>q.c12).filter(Boolean));if(!o.c12){let n=1;while(pris.has(n))n++;o.c12=n;P.etat.q=max(P.etat.q,n)}return 'c'+o.c12}
 const recenser=()=>{for(let i=doors.length-1;i>=0;i--)if(doors[i].lit12&&doors[i].inside===true)doors.splice(i,1);deCour.length=0;for(let i=tetes.length-1;i>=0;i--)if(tetes[i].b.site!=='pre'){jeter(tetes[i].g);tetes.splice(i,1)}if(partie.courante==='visite'||!nidR||!layered)return;for(const o of nidP())if(o.k==='potager'){const b=fabrique(numero(o),nidR.x+o.x,nidR.z+o.z,o.h,1.70,1.06,.262,nidR.k,o);deCour.push(b);doors.push(porteLit(b,true))}coin12=null}
 {const avant=nidAncres;nidAncres=()=>{avant?.();recenser()}}
 let photo12=0;{const avant=stagePhoto;stagePhoto=(k,id)=>{photo12++;try{return avant(k,id)}finally{photo12--}}}
 if(furnishings.potager){const plein=furnishings.potager.make;furnishings.potager.make=M=>{if(photo12||!layered||partie.courante==='visite')return plein(M);for(const z of [-.58,.58])for(let j=0;j<2;j++)M.box(0,.10+j*.15,z,1.82,.14,.055,[0x8a5a34,0xb98350][j],3);for(const x of [-.90,.90])for(let j=0;j<2;j++)M.box(x,.10+j*.15,0,.055,.14,1.14,[0xb98350,0x8a5a34][j],3);for(const x of [-.90,.90])for(const z of [-.58,.58])M.box(x,.20,z,.09,.42,.09,0x5a3420,3)};nidGoods.potager.vivant='potager12'}
 const cleDe=l=>l?l.k+floor(P.age(l)*NIV)+(l.e>0?'e':''):'-',jeter=g=>{g.parent?.remove(g);g.traverse(o=>o.geometry?.dispose())},grainesDe=id=>{let n=7;for(const c of id)n=n*31+c.charCodeAt(0)&1023;return n+1}
 vivants29.potager12=g=>{const o=g.userData.nid;if(!o||partie.courante==='visite')return null;const id=numero(o);let vu='',G=null,b0=null;return ()=>{const l=P.etat.l[id]||null,cle=cleDe(l);if(cle!==vu){vu=cle;if(G)jeter(G);G=group(g,0,0,0);G.userData.scenery=true;const M=new Mason(),F=planter12(M,l?.k,P.age(l),1.70,1.06,{y:.262,graine:grainesDe(id),mouille:l?.e>0?1:0,sansTete:true});if(l)etiquette12(M,-.74,.27,-.47,0,l.k);M.build(G);b0=deCour.find(b=>b.id===id);if(b0){const c=cos(o.h),s=sin(o.h);b0.F=F.map(([x,y,z])=>[b0.x+x*c+z*s,y,b0.z-x*s+z*c]);tete12(b0)}}}}
 let pre12=null,vuPre='';const ordonner=(force=false)=>{if(!builtTown||!layered)return;const cle=duPre.map(b=>cleDe(b.l)).join('|');if(cle===vuPre&&!force||cle===vuPre&&pre12)return;vuPre=cle;if(pre12)jeter(pre12);pre12=group(town,0,0,0);pre12.userData.q='rue';const M=new Mason();for(const b of duPre)M.at(b.x,b.y,b.z,b.h,()=>{const l=b.l;b.F=planter12(M,l?.k,P.age(l),b.w,b.d,{graine:grainesDe(b.id),mouille:l?.e>0?1:0,sansTete:true});if(l)etiquette12(M,-.58,.0,-.60,0,l.k)});M.build(pre12);for(const b of duPre)tete12(b)}
 P.refaire=()=>{vuPre='';ordonner(true);if(roomNow&&nidR===roomNow)nidBuild()};P.ordonner=ordonner
 const paille12={x:25.20,z:32.15}
 const plessis=(M,w,d,h=.27,creux=()=>0)=>{const r=dice(w*31+7),tons=[0x8a6238,0xa07a48,0x74502c],Q=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];Q.forEach(([x0,z0],k)=>{const [x1,z1]=Q[(k+1)%4],n=6,nx=(z1-z0)/w,nz=-(x1-x0)/w;for(let i=0;i<n;i++){const u=i/n;M.cyl(mix(x0,x1,u),h/2-.05,mix(z0,z1,u),.019,.014,h+.18+r(-.02,.03),tons[i%3],3,5)}
   for(let j=-Math.ceil(max(creux(x0,z0),creux(x1,z1),0)/.062);j<4;j++)M.strand(Array.from({length:n*2+1},(_,i)=>{const s=i%2?0:(i/2+j)%2?1:-1;return [mix(x0,x1,i/n/2)+nx*s*.024,.005+j*.062+r(-.006,.006),mix(z0,z1,i/n/2)+nz*s*.024]}),()=>.021,tons[(j+k+9)%3],3,4)})}
 const decor12=M=>{for(const b of duPre)M.at(b.x,b.y-.17,b.z,b.h,()=>{M.box(0,.02,0,1.46,.16,1.46,0x4a3222,12,{skip:'u'});const c=cos(b.h),s=sin(b.h),y0=ground(b.x,b.z);plessis(M,1.52,1.52,.27,(x,z)=>y0-ground(b.x+x*c+z*s,b.z-x*s+z*c)-.01)})
  const la=(x,z,h,fn,o)=>M.at(x,ground(x,z),z,h,fn,o)
  la(16.92,35.98,.2,()=>{craft.barrelOuvert?craft.barrelOuvert(M,.92):craft.barrel(M,0,0,.92,0);M.disc(0,.74,0,.27,0x3f7f96,0,18);M.lathe(.06,.745,.04,[[.05,0],[.06,.003]],0x9fd0dc,0,14)});M.at(17.42,ground(17.42,35.55)+.30,35.55,-.6,()=>arrosoir12(M))
  la(21.02,35.16,.40,()=>{furnishings.epouvantail?.make(M)})
  la(16.18,35.05,-1.32,()=>{for(let i=0;i<5;i++){const x=-.72+i*.36,t9=i===3?.13:.02*sin(i*2);M.at(x,0,0,0,()=>{M.box(0,.40,0,.13,.90,.035,0x3f7fc0,11,{fade:.72});M.sheet([[-.065,.85,-.0175],[.065,.85,-.0175],[0,.93,-.0175]].reverse(),0x3f7fc0,11,{single:true});M.sheet([[-.065,.85,.0175],[.065,.85,.0175],[0,.93,.0175]],0x3f7fc0,11,{single:true})},{rz:t9})}for(const y of [.26,.62])M.box(-.02,y,.030,1.72,.07,.030,0x35699f,3)})
  la(17.55,34.02,.35,()=>{M.box(0,.52,0,.075,1.14,.075,0x7a5236,3,{fade:.7});M.box(0,.98,-.05,.62,.40,.035,0x8a5a34,11);M.box(0,.98,-.072,.54,.32,.010,0xf0dfb4,11);M.at(-.12,.975,-.085,0,()=>enseigne12.carotte(M),{s:4.4,rz:.5});M.at(.12,.985,-.085,0,()=>enseigne12.chou(M),{s:4.2})})
  {const {x,z}=paille12;la(x,z,0,()=>{const r=dice(77),T9=[0xd9b45c,0xe4c472,0xcda44c,0xdcba66];M.lathe(0,0,0,[[.625,-.06],[.60,.026],[.50,.040],[0,.034]],0xb98d3c,9,26)
   for(let k=0;k<7;k++){const R9=.575-k*.082,n=max(10,26-k*2),h0=k*1.1,h9=k?.040:.050;M.strand(Array.from({length:n+1},(_,i)=>{const h=h0+i/n*tau,q=R9+.0045*sin(h*7+k*2);return [q*sin(h),h9+.004*sin(h*5+k),q*cos(h)]}),()=>k?.0385:.047,T9[k%4],3,k?6:7,{flat:1})
    for(let j=0,m=Math.round(9*R9/.575)+3;j<m;j++){const u0=j/m*tau+r(-.2,.2),l=r(.16,.30)/max(.10,R9),e=r(-.024,.024)*(k?1:1.25),y=h9+Math.sqrt(max(0,(k?.0385:.047)**2-e*e))+.0006;M.strand(Array.from({length:4},(_,i)=>{const h=u0+l*(i/3-.5),q=R9+.0045*sin((h-h0)*7+k*2)+e+.004*(i/3-.5);return [q*sin(h),y+.004*sin((h-h0)*5+k)-(i%3?0:.006),q*cos(h)]}),()=>.0034,[0xf6e09a,0xb98a34,0xecd07e,0xa87a2c][j%4],0,3,{flat:.8})}}M.lathe(0,.052,0,[[.050,0],[.030,.018],[0,.022]],T9[1],3,10)
   for(let k=0;k<7;k++){const R9=.575-k*.082,n=Math.round(R9*34);for(let i=0;i<n;i++){const h=i/n*tau+k*.3,c=cos(h),s=sin(h),t9=.030*(k?1:1.2),y=k?.0785:.0965;M.strand([[(R9-t9)*s-.016*c,y-.012,(R9-t9)*c+.016*s],[R9*s,y,R9*c],[(R9+t9)*s+.016*c,y-.012,(R9+t9)*c-.016*s]],()=>.0042,0x9a7430,9,3,{flat:.7})}}
   for(let i=0;i<26;i++){const h=r(tau),q=r(.44,.63),k=h+r(-.9,.9),l=r(.09,.19),y=q>.53?.095:.080;M.strand([[sin(h)*q,y,cos(h)*q],[sin(h)*q+sin(k)*l*.6,y+r(.010,.040),cos(h)*q+cos(k)*l*.6],[sin(h)*q+sin(k)*l,q+l>.62?r(.03,.07):y+.004,cos(h)*q+cos(k)*l]],()=>.0048,i%3?0xf0d488:0xc79a48,9,3)}},{rx:-atan2(ground(x,z+.5)-ground(x,z-.5),1),rz:atan2(ground(x+.5,z)-ground(x-.5,z),1)})}
  for(const [x,z,q] of [[17.35,34.55,.15],[19.25,35.9,.17],[22.65,34.95,.16],[24.55,33.4,.15],[21.35,33.2,.12]])futaie.touffe(M,x,ground(x,z)+.04,z,q,{graine:floor(x*37),n:6,nf:4,fleurs:x>22?[0xf6c244]:[0xffffff],c:0x6f9f45})}
 {const q=quarter;quarter='rue';chantier(M=>decor12(M));post(16.92,35.98,.30);post(21.02,35.16,.22);meuble(16.18,35.05,1.74,.16,-1.32);post(17.55,34.02,.10);quarter=q}
 const outils=apparat.outils,vG=V(),vD=V(),v12=V(),bas12={rx:-.70,bas:.30,tx:.14,py:-.03}
 const F12={semer:outils.film([0,{w:0}],[.34,{c:{rx:-.52,bas:.20,tx:.16},a:[-.40,.12,-.44],b:[.06,-.12,-.80]}],[.72,{b:[.44,-.10,-.76]}],[1.06,{b:[-.06,-.12,-.80]}],[1.40,{b:[.40,-.08,-.78]}],[1.90,{w:0,c:{rx:0,bas:0,tx:0}}]),
  cueillir:outils.film([0,{w:0}],[.40,{c:bas12,a:[-.17,-.10,-.84],b:[.17,-.10,-.84]}],[.56,{c:{rx:-.60,py:.02}}],[.70,{c:{rx:-.74,py:-.05}}],[.92,{v:1,c:{rx:-.20,bas:.08,tx:0,py:.02},a:[-.20,.30,-.66],b:[.20,.30,-.66]}],[1.24,{c:{rx:.08,bas:0,tx:-.14,py:.03,rz:.05},a:[-.47,.04,-.12],b:[.57,1.00,-.26]}],[1.62,{b:[.57,1.06,-.26]}],[2.05,{c:{rx:.06,tx:-.12},b:[.57,1.00,-.26]}],[2.50,{w:0,c:{rx:0,tx:0,py:0,rz:0}}]),
  soulever:outils.film([0,{w:0}],[.45,{c:{...bas12,rx:-.84},a:[-.46,-.12,-.80],b:[.46,-.12,-.80]}],[.80,{c:{rx:-.76,bas:.25}}],[1.05,{c:{rx:-.90,bas:.32,py:-.03}}],[1.45,{c:{rx:-.74,bas:.24,py:.02}}],[1.70,{c:{rx:-.92,bas:.34,py:-.04}}],[2.02,{c:{rx:-.86,bas:.32,py:-.02}}],[2.38,{c:{rx:-.08,bas:.20,tx:-.10,py:-.02},a:[-.47,.10,-.56],b:[.47,.10,-.56]}],[2.74,{c:{rx:.09,bas:.02,tx:-.05,py:0},a:[-.46,1.02,-.05],b:[.46,1.02,-.05]}],[3.75,{c:{rx:.09}}],[4.05,{v:1,c:{rx:-.52,bas:.24,tx:.1},a:[-.44,.20,-.62],b:[.44,.20,-.62]}],[4.70,{w:0,c:{rx:0,bas:0,tx:0,py:0}}])}
 const ecrans=b=>b.site!=='pre'?[]:[[21.02,35.16,.62],[21.2,35.9,.5],[27,35,.5],[15.6,29.8,.5],[17.55,34.02,.42],...duPre.filter(q=>q!==b&&q.l?.k==='tournesol'&&P.age(q.l)>.45).map(q=>[q.x,q.z,.85])],degage12=(b,h1)=>{const L=ecrans(b),de=toTown(a.x,a.z),note=o=>{const c=h1+PI+o,p=toTown(a.x+sin(c)*4.6,a.z+cos(c)*4.6),dx=p.x-de.x,dz=p.z-de.z,n=dx*dx+dz*dz;return abs(o)*.35+.12*abs(angleDiff(c,yaw))+L.reduce((s,[x,z,r])=>{const u=clamp(((x-de.x)*dx+(z-de.z)*dz)/n,.12,1),e=hypot(x-de.x-dx*u,z-de.z-dz*u);return s+4*max(0,r+.30-e)},0)};return h1+PI+[-.68,.68,-.38,.38,-1.05,1.05,-1.4,1.4].sort((p,q)=>note(p)-note(q))[0]}
 const jouer=(film9,T9,b,{marques=[],suivre=null,face=false,fin=null,pres=0}={})=>{clearInput();const w=toWorld(b.x,b.z),h1=atan2(a.x-w.x,a.z-w.z),c=degage12(b,h1);let x=0,i=0,fait=false,reste=b.site==='pre'?max(0,hypot(a.x-w.x,a.z-w.z)-1.30):0;const loin=hypot(a.x-w.x,a.z-w.z)
  const finir=()=>{if(fait)return;fait=true;while(i<marques.length)marques[i++][1]();a.pose=a.point=a.mise9=null;lacher();if(pastime?.kind==='jardin')pastime=null;hudKey='';fin?.()}
  pastime={kind:'jardin',geste:Object.keys(F12).find(k=>F12[k]===film9)||'',x:0,label:'Passer',shot:face?{yaw:c,zoom:5.0,pitch:.17,x:0,z:0,y:.12,k:3.4}:{yaw,zoom:5.4,pitch:max(pitch,.24),x:0,z:0,y:-.10,k:3.2},step(d){x+=d;this.x=x;if(pres){const D=mix(mix(loin,min(loin,pres),ease(x/.42)),loin,ease((x-T9+.62)/.60));a.x=w.x+sin(h1)*D;a.z=w.z+cos(h1)*D}else if(reste>0){const v=min(reste,d*1.9);reste-=v;a.x-=sin(h1)*v;a.z-=cos(h1)*v}a.h+=angleDiff(h1,a.h)*min(1,d*8);outils.poser(a,film9,x);suivre?.(x,d);while(i<marques.length&&x>=marques[i][0])marques[i++][1]();el('#leavePlay',o=>o.hidden=true);if(x>=T9)finir()},key(k){if(k==='act'||k==='leave')finir()},end(){finir()}};hudKey=''}
 let prise=null;const lacher=()=>{if(prise){jeter(prise.g);prise=null}},tenir=(fn,dy=0,s=1,r=0)=>{lacher();const g=group(world),M=new Mason();fn(M);M.build(g,{material:archerie12.matiere()});g.scale.setScalar(s);prise={g,dy,r};suivreMains()},suivreMains=(x=0,d=0,une=false)=>{if(!prise)return;paumes27.place(a,0,vG);paumes27.place(a,1,vD);const k=une?.5+.5*ease((x-.94)/.26):.5;prise.g.position.set(mix(vG.x,vD.x,k),mix(vG.y,vD.y,k)+prise.dy,mix(vG.z,vD.z,k));prise.g.rotation.set(0,a.h+PI,0)}
 P.prise=()=>prise
 let enlace=null;P.enlace=()=>enlace
 const crane=v=>{a.head.updateWorldMatrix(true,false);return a.head.getWorldPosition(v)},HAUT12=1.80,embrasser=(b,R9)=>{const c=cos(b.h),s=sin(b.h),w=toWorld(b.x-.02*c-.04*s,b.z+.02*s-.04*c);enlace={R:R9,lit:V(w.x,b.y+.05,w.z),c:V(w.x,b.y+.05,w.z),u:0,g:null,h0:gateAngle+b.h-a.h,sol:null}},
  mener=x=>{const e=enlace;if(!e)return;const en=(av,y)=>e.c.set(a.x-sin(a.h)*av,a.floor+y,a.z-cos(a.h)*av),D=ease((x-2)/.34),k=ease((x-2.36)/.34),n=ease((x-2.52)/.26);let rz=0,s=1
   e.u=ease((x-2.40)/.36)*(1-ease((x-3.74)/.16))
   if(x<2)e.c.copy(e.lit)
   else if(x<3.75){en(mix(.70,.02,n),mix(.36,HAUT12,k));if(n>0){crane(vG);e.c.x=mix(e.c.x,vG.x-sin(a.h)*.02,n);e.c.z=mix(e.c.z,vG.z-cos(a.h)*.02,n)}e.c.lerpVectors(e.lit,e.c,D);if(x>2.72){rz=.05*sin(x*13);e.c.y+=.010*sin(x*31)}}
   else if(x<4.05){const q=(x-3.75)/.30;crane(vG);en(1.02,mix(HAUT12,.0,q*q));e.c.x=mix(vG.x,e.c.x,ease(q));e.c.z=mix(vG.z,e.c.z,ease(q))}
   else{e.sol??=e.c.clone().setY(a.floor);e.c.copy(e.sol);const q=x-4.05;s=1-ease((q-.30)/.26);e.c.y+=.28*sin(PI*clamp((q-.30)/.26));if(e.g)e.g.scale.set(1+.12*Math.exp(-q*9)*cos(q*26),1-.16*Math.exp(-q*9)*cos(q*26),1+.12*Math.exp(-q*9)*cos(q*26)).multiplyScalar(max(.001,s))}
   if(e.g){e.g.position.copy(e.c);e.g.rotation.set(0,a.h+e.h0,x<4.05?rz:0)}},
  desserrer=()=>{if(enlace?.g)jeter(enlace.g);enlace=null}
 const terreau=n=>{const e=enlace;if(!e)return;for(let i=0;i<n;i++){const h=rand()*tau,q=e.R*(.90+.12*rand());gouttes.jeter([e.lit.x+sin(h)*q,e.lit.y+.02,e.lit.z+cos(h)*q],[sin(h)*.5+hasard(.2),1.0+rand()*.9,cos(h)*.5+hasard(.2)],e.lit.y-.05,[0x5a3d28,0x7a5638,0x46301f][i%3],1.5)}}
 P.suivreMains=()=>{if(prise)suivreMains(pastime?.x,0,pastime?.geste==='cueillir')}
 const gouttes=(()=>{const N9=64,R9=.0088,o=new T.Object3D(),K=new T.Color(),haut=V(0,1,0),fuite=V(),troupes={}
  const troupe=eau=>{const k=eau?'eau':'grain';if(troupes[k])return troupes[k];let g
   if(eau){g=new T.SphereGeometry(R9,7,6);const P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i)/R9,q=y>0?1-.96*y*y:1;P.setXYZ(i,P.getX(i)*q,y*R9*(y>0?3.6:1.1),P.getZ(i)*q)}}else{g=new T.OctahedronGeometry(.011,0);g.scale(1,1.9,1)}
   const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffffff}),N9);m.frustumCulled=false;m.count=0;for(let i=0;i<N9;i++)m.setColorAt(i,K.setHex(0xffffff));world.add(m);return troupes[k]={m,L:[],eau}}
  return {jeter(p,v,sol,c,s=1,eau=false){if(R.software)return;const {L}=troupe(eau);if(L.length>=N9)L.shift();L.push({p:[...p],v:[...v],sol,c,s,fin:.11})},
   pas(d){for(const k in troupes){const q9=troupes[k],{m,eau}=q9;if(!q9.L.length&&!m.count)continue
     q9.L=q9.L.filter(q=>q.p[1]>q.sol||eau&&(q.fin-=d)>0);q9.L.forEach((q,i)=>{
      if(q.p[1]>q.sol){q.v[1]-=9.8*d;for(let k=0;k<3;k++)q.p[k]+=q.v[k]*d;o.scale.setScalar(q.s);if(eau)o.quaternion.setFromUnitVectors(haut,fuite.set(-q.v[0],-q.v[1],-q.v[2]).normalize());else o.quaternion.identity();o.position.set(...q.p)}
      else{const u=1-q.fin/.11;o.position.set(q.p[0],q.sol+.006,q.p[2]);o.quaternion.identity();o.scale.set(q.s*(1.2+2.6*u),q.s*.5*(1-u),q.s*(1.2+2.6*u))}
      o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,K.setHex(q.c))});m.count=q9.L.length;m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}}})()
 const hasard=(q=1)=>(rand()-.5)*2*q
 P.ouvrir=b=>{P.ici=b;P.choisie=null;openSheet({id:'graines12',name:'Que semer ?',who:'Colas, maraîcher',tabs:['graines'],say:'Choisis avec le ventre. C\u2019est lui qui attendra.',facing:angleDiff(a.h,gateAngle)})}
 const vignette=k=>R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',plantes12[k].nom[0]):still('plante12',k)
 panes.graines=(body,cta)=>{const G=P.graines(),L=Object.keys(plantes12).filter(k=>k!=='mystere'||P.connue(k));if(!G.includes(P.choisie))P.choisie=G[0];body.className='grid';body.replaceChildren(...L.map(k=>{const ok=G.includes(k),q=plantes12[k],b=make('button','ware graine12'+(k===P.choisie?' on':'')+(ok?'':' vide12'));b.type='button';b.setAttribute('aria-pressed',String(k===P.choisie));b.append(ok?vignette(k):make('i','mystere12','?'),make('span','',ok?q.nom:'Pas encore'),make('small','',ok?q.duree:indices12[k]||''));b.onclick=()=>{if(!ok){foley(400,300,.06,.05);return}P.choisie=k;foley(1300,700,.1,.08);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b}))
  const k=P.choisie,q=plantes12[k],P9=P.contenu();$('#sheetNote').textContent=q?'« '+q.mot+' »'+(P9.length?' Dans ton panier : '+P9.join(', ')+'.':''):'';cta.hidden=!q;cta.disabled=!q;cta.textContent=q?'Semer'+(q.seule?' la graine':' '+q.nom.replace(/^De la /,'de la ').replace(/^Des /,'des ')):'';cta.onclick=()=>{const b=P.ici;closeSheet();P.semer(b,k)}}
 P.planter=(b,k)=>{if(b.l||!P.connue(k))return false;P.etat.l[b.id]={k,p:0,e:0,t:maintenant(),b:0};garder();ordonner();C.noter?.('seme',k);signal('potager',{seme:k});return true}
 P.semer=(b,k)=>{if(!b||b.l||!P.connue(k))return;const grain12=()=>{paumes27.place(a,1,vD);const y=(b.site==='pre'?level(a.x,a.z):a.floor)+.2;for(let i=0;i<5;i++)gouttes.jeter([vD.x+hasard(.04),vD.y-.04,vD.z+hasard(.04)],[-sin(a.h)*.5+hasard(.4),-.2,-cos(a.h)*.5+hasard(.4)],y,k==='mystere'?0x9fe0ff:0xd8b070,.7);foley(2200,1500,.05,.04)}
  jouer(F12.semer,1.9,b,{face:true,marques:[[.42,grain12],[.60,grain12],[.86,grain12],[1.12,grain12],[1.30,grain12],[1.42,()=>{P.planter(b,k);foley(240,130,.16,.12)}]],fin:()=>say(P.etat.n?'C\u2019est semé. Un peu d\u2019eau, et laisse faire':'C\u2019est semé ! Un peu d\u2019eau, et reviens voir',3.2)})}
 let outil=null,k12=0;const soif=()=>tous().filter(b=>b.l&&!P.mur(b.l)&&b.l.e<=0&&(b.site==='pre')===!roomNow)
 const poseEau=(A9,B9)=>{const k=P.verse?.k||0;B9.lerp(v12.set(.41-.23*k,-.04+.32*k,-.33-.22*k),.94);A9.lerp(vG.set(-.52,.22+.10*k,-.30),.25+.60*k)}
 const arroser=P.arroser=()=>{if(P.verse||!soif().length)return;if(!outil){outil=group(world);outil.rotation.order='YXZ';const M=new Mason();arrosoir12(M);M.build(outil,{material:archerie12.matiere()});outil.scale.setScalar(1.3)}outil.visible=true;P.verse={k:0,t:0,rien:0,b:null,q:0};a.pose=poseEau;foley(700,420,.10,.12);tone(520,390,.10,'triangle',.05);say(soif().length>1?'Passe devant chaque carré pour l\u2019arroser':'Approche-toi : l\u2019eau coule toute seule',2.8)}
 const reposer=()=>{if(!P.verse)return;P.verse=null;if(outil)outil.visible=false;if(a.pose===poseEau)a.pose=null;hudKey='';foley(420,240,.10,.12)}
 P.suivreOutil=()=>{if(!P.verse||!outil)return;outil.position.copy(paumes27.place(a,1,vD));outil.rotation.set(-(.06+.66*P.verse.k),a.h,0)}
 P.mouiller=b=>{const l=b.l;if(!l)return;l.e=EAU;l.t=maintenant();garder();ordonner();C.noter?.('arrose',l.k);signal('potager',{arrose:l.k});tone(784,1046,.14,'triangle',.05)}
 const verser=d=>{const q=P.verse;if(!q)return;if(sheet||speech||pastime||a.ride||veiled||!a.root.visible){reposer();return}if(a.pose!==poseEau)a.pose=poseEau;q.t+=d;const S=soif(),b=S.map(b=>[hypot(here.x-b.x,here.z-b.z),b]).sort((x,y)=>x[0]-y[0])[0],la=b&&b[0]<1.75?b[1]:null
  if(!S.length||b[0]>10){if((q.rien+=d)>.7){const n=q.q;reposer();if(n)say(n>1?'Ils boivent tous en même temps. On les entend':'Ça boit',2.4)}}else q.rien=0
  q.k+=((la?1:0)-q.k)*min(1,d*7);if(la){if(q.b!==la){q.b=la;q.u=0}q.u+=d*(q.k>.7?1:.2);const w=toWorld(la.x,la.z);if(hypot(a.x-a.prevX,a.z-a.prevZ)<.012)a.h+=angleDiff(atan2(a.x-w.x,a.z-w.z),a.h)*min(1,d*6);if(q.u>1.05){P.mouiller(la);q.q++;q.b=null}}else q.b=null
  if(la&&q.k>.25&&!fingers.size&&hypot(a.x-a.prevX,a.z-a.prevZ)<.012){const de=c=>portee(a.h+c*1.12,.2,5,a.x,a.floor+1.2,a.z,12,.2);q.cote??=de(1)>=de(-1)-.4?1:-1;yaw+=angleDiff(a.h+q.cote*1.12,yaw)*min(1,d*2.2)}else if(!la)q.cote=undefined
  P.suivreOutil();if(q.k>.55&&la){outil.updateMatrixWorld(true);const sol=a.floor+(la.site==='pre'?.12:.26);for(let i=0;i<3;i++){v12.set(hasard(.030),-.082,-.318+hasard(.024));outil.localToWorld(v12);gouttes.jeter([v12.x,v12.y,v12.z],[-sin(a.h)*.75+hasard(.22),-.25,-cos(a.h)*.75+hasard(.22)],sol,[0xa9d6ee,0xe8f7fd,0x86c1e4][k12=(k12+1)%3],.75+rand()*.5,true)}if((q.bruit=(q.bruit||0)-d)<0){q.bruit=.13;foley(2600+rand()*900,1500,.12,.028)}}}
 const mains12={carotte:[.10,1.15],fraise:[.08,1.5],lavande:[.14,1.2],chou:[.12,1.25],tournesol:[.20,1.15],courge:[.12,1.3]}
 P.recolter=b=>{const l=b.l;if(!P.mur(l)||l.k==='mystere')return 0;const k=l.k,q=plantes12[k];P.ranger(k,q.donne);if(q.vivace){l.p=q.vivace*q.besoin;l.t=maintenant();l.b=0}else delete P.etat.l[b.id];garder();ordonner();return q.donne}
 const cueillir=b=>{const k=b.l.k,q=plantes12[k],grosse=k==='citrouille';let n=0
  const fin=()=>{if(!n)return;say(compte(k,n)[0].toUpperCase()+compte(k,n).slice(1)+' dans ton panier',3);a.cheerful=max(a.cheerful||0,1.4);C.noter?.('cueille',k,n);signal('potager',{cueille:k,n})}
  if(!grosse){const [dy,s]=mains12[k];jouer(F12.cueillir,2.5,b,{face:true,suivre:(x,d)=>suivreMains(x,d,true),fin,marques:[[.56,()=>foley(180,140,.12,.10)],[.80,()=>{n=P.recolter(b);tenir(cueilli12[k],dy,s);foley(300,900,.09,.22);tone(330,660,.09,'triangle',.09);burst(a,a.h,'block')}],[1.24,()=>{tone(784,1174,.16,'triangle',.08);tone(1174,1568,.26,'sine',.05);cheer(.35)}],[2.20,()=>{lacher();coinSound()}]]});return}
  const R9=min(b.w,b.d)/2*.80;embrasser(b,R9)
  jouer(F12.soulever,4.7,b,{face:true,pres:1.04,fin:()=>{desserrer();fin?.()},suivre:x=>{mener(x);const m=a.mise9;if(!m)return;if(x>2.72&&x<3.75){m.rz=.05*sin(x*13);m.py+=.010*sin(x*31)}if(!a.nippes){const k=ease(clamp((x-.15)/.3,0,1))*(1-ease(clamp((x-2.05)/.33,0,1)));m.tx+=.46*k;m.bas-=.06*k}},marques:[[.80,()=>{terreau(9);foley(150,110,.18,.16)}],[1.45,()=>{terreau(14);foley(160,105,.22,.20)}],[2.0,()=>{terreau(22);n=P.recolter(b);const g=enlace.g=group(world),M=new Mason();planter12.grosse(M,0,0,0,R9,{c:0xec7a1e,h:.3});M.build(g);mener(2);tone(196,392,.18,'triangle',.10);foley(220,700,.14,.26);burst(a,a.h,'block')}],[2.72,()=>{tone(523,784,.18,'triangle',.09);tone(784,1046,.3,'triangle',.07);cheer(.9)}],[4.05,()=>{foley(120,46,.40,.5);tone(72,44,.3,'triangle',.20);burst(a,a.h,'block')}],[4.40,coinSound]]})}
 const ages12=['Rien. Enfin, rien qui se voie. Dessous, ça discute.','Deux petites feuilles. Elles se tiennent par la main.','Ça grandit. Ça ne l\u2019a dit à personne.','Tout est en fleur. Une abeille prend des notes.','C\u2019est presque prêt. « Presque » est le mot le plus long du jardin.'],
  mots12={carotte:['Tu leur racontes le ciel. Elles n\u2019y croient pas.','Tu leur demandes si tout va bien en bas. Le silence est très orange.'],fraise:['Tu en comptes six. Tu recomptes : sept. Personne ne bouge.','Tu leur promets de n\u2019en manger qu\u2019une. Elles rougissent.'],lavande:['Tu parles tout bas. Une abeille te fait « chut » quand même.','Tu respires un grand coup. Tu ne sais plus ce que tu voulais dire.'],chou:['Tu lui dis un secret. Il le range sous une feuille, puis une autre, puis une autre.','Tu l\u2019appelles « mon chou ». Il l\u2019était déjà.'],tournesol:['Tu lui parles. Il regarde ailleurs. Il fait ça à tout le monde.','Tu te tiens bien droit. Lui aussi. Vous vous mesurez du regard.'],courge:['Tu lui demandes de se pousser un peu. Elle s\u2019étale.','Elle fait le silence « oui ». Ou le silence « arrose-moi ».'],citrouille:['Tu jurerais qu\u2019elle a grossi pendant ta phrase.','Tu l\u2019appelles « la cousine ». Elle prend des couleurs.'],mystere:['Tu lui demandes son nom. Elle réfléchit encore.','Tu dis bonjour. Quelque chose a frémi. Le vent, peut-être.']}
 P.attente=l=>{const r9=plantes12[l.k].besoin-l.p,m=r9/pas12(),n=Math.ceil(r9/(DUEL*(P.etat.n?1:2)));return m<1.5?'C\u2019est l\u2019affaire d\u2019une minute.':'Encore '+(n>1?n+' duels':'un duel')+', ou '+(m<9?'quelques minutes':m<24?'un petit quart d\u2019heure':m<48?'une demi-heure':m<100?'une petite heure':'quelques heures')+'.'}
 const regarder=b=>{const l=b.l,q=plantes12[l.k],e=floor(P.age(l)*5),w=toWorld(b.x,b.z);speak(q.les,ages12[min(4,e)]+' '+P.attente(l),[['Leur parler'.replace('Leur',/^Ta |^La /.test(q.les)?'Lui':'Leur'),()=>{const L=mots12[l.k];if(l.b<e+1){l.b=e+1;l.p=min(q.besoin,l.p+q.besoin*.04);garder()}speak(q.les,L[floor(rand()*L.length)],[['À plus tard',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)}],['Dans le sachet',()=>{speak(q.les,'Les graines reviennent dans le sachet, et le carré est libre. Elles ne seront pas fâchées.',[['Oui, dans le sachet',()=>{hush();delete P.etat.l[b.id];garder();ordonner();foley(900,500,.12,.08)}],['Non, qu\u2019elles poussent',hush]])}],['Laisser pousser',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)}
 const tetes=[];const tete12=b=>{for(let i=tetes.length-1;i>=0;i--)if(tetes[i].b.id===b.id){jeter(tetes[i].g);tetes.splice(i,1)}const l=b.l;if(l?.k!=='mystere'||P.age(l)<.10)return;const g=P.age(l),k=ease(clamp((g-.06)/.74)),H=mix(.10,.98,k),c=cos(b.h),s=sin(b.h),X=.05*sin(3)*k,G=group(town,b.x+X*c,b.y+H,b.z-X*s),M=new Mason();G.rotation.order='YXZ';G.userData.q=b.site==='pre'?'rue':b.site;planter12.cloche(M,ease(clamp((g-.55)/.45)));M.build(G);tetes.push({b,g:G,s:0,h:b.h})}
 const tourner=(q,x,z,d,e=1)=>{const L=hypot(here.x-x,here.z-z),but=L<7?atan2(x-here.x,z-here.z):q.b?.h||0;q.h+=angleDiff(but,q.h)*min(1,d*3.2);q.s=max(0,q.s-d*.62);const v=sin(PI*clamp(q.s));q.g.rotation.set(-1.02*v+.05*sin(t*1.3),q.h+.10*sin(t*.7),.05*sin(t*.9)+.08*v)}
 const saluee=()=>{for(const q of [...tetes,...pots12])if(q.g.parent&&hypot(here.x-q.x(),here.z-q.z())<5.5){q.s=1;later(()=>{tone(1046,1318,.16,'sine',.06);tone(1568,1760,.28,'sine',.035)},420)}};const placeTete=q=>{q.x??=()=>q.g.position.x;q.z??=()=>q.g.position.z;return q}
 const bonjours12=['Elle se penche, tout doucement. Elle avait préparé ça.','Elle s\u2019incline. Une abeille s\u2019incline aussi, au cas où.','Elle te rend ton bonjour. Il est un peu plus long que le tien.','Elle attend que tu te redresses, puis elle se redresse. C\u2019est une fleur très polie.','Bonjour. Bonjour. On pourrait continuer longtemps. On continue un peu.']
 const bonjour=b=>{const w=toWorld(b.x,b.z);a.salute=1.1;a.h=atan2(a.x-w.x,a.z-w.z);signal('salute',{});foley(900,1300,.2,.08);C.noter?.('bonjour','mystere');later(()=>{if(pastime||speech||sheet)return;speak('La fleur',bonjours12[P.dit12=((P.dit12??-1)+1)%bonjours12.length],[['Bonjour !',()=>{hush();a.salute=1.1;signal('salute',{})}],['À demain',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)},950)}
 const pots12=[];vivants29.bonjour12=g=>{const G=group(g,.007,.98,0),M=new Mason();G.rotation.order='YXZ';planter12.cloche(M,1);M.build(G);const q={g:G,s:0,h:0,b:null,x:()=>g.position.x,z:()=>g.position.z};pots12.push(q);return (r,d,o)=>{if(!G.parent)return;const L=hypot(here.x-g.position.x,here.z-g.position.z),but=r&&L<7?atan2(g.position.x-here.x,g.position.z-here.z)-(o?.h||0):0;q.h+=angleDiff(but,q.h)*min(1,(d||1/60)*3.2);q.s=max(0,q.s-(d||1/60)*.62);const v=sin(PI*clamp(q.s));G.rotation.set(-1.02*v+.05*sin(t*1.3),q.h+.10*sin(t*.7),.08*v)}}
 vivants29.recolte12=g=>{let vu='',G=null;return ()=>{const cle=Object.keys(plantes12).map(P.combien).map(n=>min(9,n)).join();if(cle===vu)return;vu=cle;if(G)jeter(G);G=group(g,0,.17,0);const M=new Mason(),r=dice(9);let n=0;for(const k in cueilli12)for(let i=0;i<min(k==='carotte'||k==='fraise'?2:3,P.combien(k));i++){const h=n*2.39996,q=.115*sqrt(min(1,n/7));M.at(sin(h)*q,.02+.040*floor(n/6)+(k==='tournesol'?.03:0),cos(h)*q,h+r(-.5,.5),()=>cueilli12[k](M),{s:k==='chou'||k==='citrouille'?.62:.78,rx:k==='carotte'||k==='tournesol'||k==='lavande'?-.85:-.2});n++}if(n)M.build(G)}}
 let ruche=null;const essaim=[],o12=new T.Object3D();const abeille=()=>{const M=new Mason();M.ball(0,0,-.004,.0075,.0070,.0085,0x2a1c14,0,7);M.ball(0,.0005,.006,.0085,.0080,.0062,0xf2b02c,0,7);M.ball(0,0,.0125,.0080,.0076,.0058,0x2a1c14,0,7);M.ball(0,-.0005,.0185,.0068,.0066,.0056,0xf2b02c,0,7);M.ball(0,-.001,.0238,.0042,.0042,.0044,0x2a1c14,0,5);for(const s of [-1,1]){planter12.losange(M,s*.003,.007,.002,s*1.25,.021,.011,.42,0xe8f2f8,1.1,0);planter12.losange(M,s*.003,.006,.007,s*1.9,.014,.008,.35,0xe8f2f8,1.05,0)}return M.geometry()}
 const butiner=d=>{const F=[];for(const b of tous())if((b.site==='pre')===!roomNow&&b.F?.length&&b.l&&hypot(here.x-b.x,here.z-b.z)<13)for(const p of b.F)F.push(p);const jour=moment7()!=='nuit'&&!R.software&&layered,n=jour?min(7,F.length):0;if(!n){if(ruche)ruche.visible=false;return}
  if(!ruche){ruche=new T.InstancedMesh(abeille(),new T.MeshLambertMaterial({vertexColors:true}),7);ruche.frustumCulled=false;town.add(ruche);for(let i=0;i<7;i++)essaim.push({x:0,y:0,z:0,h:0,i:-1,reste:0,ph:i*1.7})}ruche.visible=true;ruche.count=n
  for(let i=0;i<n;i++){const q=essaim[i];if(!F[q.i]||(q.reste-=d)<0){const neuve=!F[q.i]&&q.i<0;q.i=floor(rand()*F.length);q.reste=2.2+rand()*4;if(neuve||hypot(q.x-F[q.i][0],q.z-F[q.i][2])>14)[q.x,q.y,q.z]=[F[q.i][0]+hasard(1.5),F[q.i][1]+.6,F[q.i][2]+hasard(1.5)]}
   const f=F[q.i],pose=q.reste<1.5,bx=f[0]+(pose?.012:.09)*sin(t*2.3+q.ph),by=f[1]+(pose?.012:.10+.05*sin(t*3.1+q.ph)),bz=f[2]+(pose?.012:.09)*cos(t*1.9+q.ph*2),dx=bx-q.x,dy=by-q.y,dz=bz-q.z,L=hypot(dx,dy,dz)||1,v=min(L,(.35+min(1.5,L*2.4))*d);q.x+=dx/L*v;q.y+=dy/L*v+(L>.2?.010*sin(t*17+q.ph):0);q.z+=dz/L*v;if(hypot(dx,dz)>.02)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9)
   o12.position.set(q.x,q.y,q.z);o12.rotation.set(L>.3?.25:0,q.h,.18*sin(t*23+q.ph));o12.scale.setScalar(1.25);o12.updateMatrix();ruche.setMatrixAt(i,o12.matrix)}ruche.instanceMatrix.needsUpdate=true}
 let coin12=null;const coin=()=>{if(!roomNow)return hypot(here.x-21,here.z-34.2)<8?paille12:null;if(!deCour.length)return null;if(!coin12){const b=deCour.find(b=>b.l)||deCour[0];for(const [u,z] of [[1.35,-.1],[-1.35,-.1],[.4,-1.1],[-.4,1.1]]){const x=b.x+u*cos(b.h)+z*sin(b.h),Z=b.z-u*sin(b.h)+z*cos(b.h),q=settle({x,z:Z},.3);if(hypot(q.x-x,q.z-Z)<.12){coin12={x,z:Z};break}}coin12??={x:b.x+1.4,z:b.z}}return coin12}
 const auSoleil=(q,d)=>{const B=q.bete,c=B&&!a.ride?coin():null;if(!c){if(q.soleil){q.soleil=0;if(B)B.socle=false}return false}
  const w=toWorld(c.x,c.z),L0=hypot(a.x-w.x,a.z-w.z),fixe=hypot(a.x-(q.bx??1e9),a.z-(q.bz??1e9))<.02||pastime?.kind==='jardin';q.calme12=fixe?(q.calme12||0)+d:max(0,(q.calme12||0)-d*3);q.bx=a.x;q.bz=a.z;if(!q.soleil&&q.calme12>3&&L0<7.5&&tous().some(b=>b.l))q.soleil=1;if(q.soleil&&(L0>8.5||t-greeted<.1&&L0<2.5)){q.soleil=0;q.calme12=0;B.socle=false}if(!q.soleil)return false
  const dx=w.x-q.x,dz=w.z-q.z,L=hypot(dx,dz),v=min(2.6,L*2.6+.25);q.joy=max(0,q.joy-d);if(L>.02){q.x+=dx/L*min(L,v*d);q.z+=dz/L*min(L,v*d);if(L>.12)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);q.still=0}else{q.still+=d;q.h+=angleDiff(angle(q,a)+.7,q.h)*min(1,d*1.6)}
  const sol=level(q.x,q.z)+(c===paille12?.074:0)*(1-clamp((L-.25)/.4)),W=B.veut;q.y=mix(q.y,sol,min(1,d*12));B.socle=false;W.vol=B.vole&&L>.3?1:0;W.assis=q.still>.4&&q.still<2.4?1:0;W.couche=q.still>=2.4?1:0;W.dodo=q.still>9?1:0;W.joie=0;B.vise=q.still>9?null:oeillade9(B,a.x,a.floor+1.5,a.z);q.tour9=0;q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}
 if(typeof auPanier9==='function'){const avant=auPanier9;auPanier9=function(q,d){return avant(q,d)||auSoleil(q,d)}}
 const chezMoi=f=>{if(roomNow||!Object.entries(P.etat.l).some(([id,l])=>id[0]==='c'&&f(l)))return null;const d=doors.find(d=>d.id==='logis');return d?{name:'Ta cour',x:d.x,z:d.z,reach:1.4}:null}
 P.ou=p=>{P.tic();const L=roomNow&&deCour.length?deCour:duPre,pour=k=>k===1||k===undefined?()=>true:Array.isArray(k)?l=>k.includes(l.k):l=>l.k===k,lieu=(b,name)=>b&&{name:L===deCour?'Ton carré potager':name,x:seuil(b).x,z:seuil(b).z,reach:L===deCour?1.7:1.1};if(p.seme)return lieu(L.find(b=>!b.l)||L[0],'Les carrés de terre, sur le pré');if(p.arrose)return lieu(L.find(b=>b.l&&!P.mur(b.l)&&b.l.e<=0)||L.find(b=>b.l)||L[0],'Les carrés de terre, sur le pré');const f=pour(p.cueille||'mystere');return lieu(L.find(b=>b.l&&P.mur(b.l)&&f(b.l)),'Les carrés de terre, sur le pré')||chezMoi(l=>P.mur(l)&&f(l))||lieu(L.find(b=>b.l&&f(b.l)),'Les carrés de terre, sur le pré')||chezMoi(f)||lieu(L.find(b=>!b.l)||L[0],'Les carrés de terre, sur le pré')}
 const lots12={carotte:[3,'Une botte de carottes'],fraise:[4,'Une poignée de fraises'],lavande:[2,'Un bouquet de lavande'],chou:[1,'Un beau chou'],tournesol:[1,'Un tournesol'],courge:[1,'Une courge'],citrouille:[2,'Un quartier de citrouille']}
 const verts12={carotte:{martin:'Pour\u2026 pour Orage ? *Il en croque une.* Je vérifie. \u2026 Il va être fou de joie. Il ne le montrera pas.',jehanne:'Des carottes. *Elle en prend une, elle la tourne comme un pot.* Personne ne l\u2019a faite, celle-là. C\u2019est agaçant de beauté.',groslouis:'*Il sort son couteau. Il s\u2019arrête.* T\u2019as fait pousser ça ? Toi ? *Il range le couteau.* Je les mets entières. Par respect.'},
  fraise:{perrine:'DES FRAISES ! *Elle en mange une. Elle ferme les yeux.* Il me faut de la crème. Il me faut un PLUS GRAND FOUR !',lison:'Le trésor du dragon ! *Elle en donne une à Moustique. Moustique la rend.*',maelle:'*Elle en mange une, debout, face au port.* En mer, on rêve de deux choses : la terre, et ça.',odile:'*Elle les regarde longtemps.* Voilà. ÇA, c\u2019est rouge. *Elle en cache trois pour Aldric.*'},
  lavande:{mahaut:'*Elle prend le bouquet à bout de bras. Elle le regarde comme quelqu\u2019un qui part en bateau.* Tu m\u2019offres des fleurs. À MOI. \u2026 TCHOUM. C\u2019est du bonheur.',isaure:'*Elle en glisse un brin sous chaque couverture.* Ils dormiront mieux. *Le vingtième, elle le garde.*',nine:'*Elle le respire, les yeux fermés.* Ça sent le linge d\u2019avant. Celui de Mathurine. \u2026 Ne le répète pas. Moi non plus.',sibylle:'De la lavande fraîche. Dix gouttes, et le crocodile ronfle. Moi aussi.'},
  chou:{colas:'*Il le soulève. Il le met contre son oreille.* Il est plein. On entend rien. C\u2019est très bon signe.',bertrande:'Il a de l\u2019eau dedans. *Elle appuie avec un doigt.* C\u2019est la mienne. Ça fait plaisir de la revoir.',tibere:'« Et l\u2019on offrit au vieil homme un chou. » *Il pose sa plume.* Il ne l\u2019avait pas vu venir.'},
  tournesol:{basile:'*La Générale compte les graines. Elle en trouve mille. Elle les veut toutes.* \u2026 Merci. Elle dit merci. Elle ne le dit pas, mais elle est assise.',ysee:'Une étoile, avec une tige ! *Elle la plante dans son chapeau.* Celle-là, je ne la perdrai pas. \u2026 Où est-elle ?',aubry:'*Il s\u2019endort à moitié contre la tige.* Il est tordu. Comme le nôtre. C\u2019est le plus beau.',safiya:'Chez moi, ils poussent jusqu\u2019aux fenêtres. *Elle le tient contre sa joue.* On s\u2019endort, et le matin, quelqu\u2019un regarde à l\u2019intérieur.'},
  courge:{thibaud:'Une courge ! *Il la renifle. Rien. Il l\u2019écoute.* Mais avec du comté fondu\u2026 *Il a une larme.* Ne dis rien à Colas.',goulven:'*Il la soupèse. Il la pose à côté de lui, sur le banc.* Bonne taille. *Il la laisse là. Ils regardent la mer.*',guilhem:'Une courge ? Je te l\u2019achète ! Combien ? \u2026 Offerte ? *Il est très troublé.* On ne m\u2019a jamais fait ce prix-là.'},
  citrouille:{milo:'C\u2019EST UN HEAUME ! *Il se la met sur la tête.* On voit rien ! C\u2019est PARFAIT !',garde2:'*Il la regarde. Il la garde. Il a un oreiller, maintenant.*',brune:'*Elle tape dessus. Elle hoche la tête.* Elle encaisse bien. Toi aussi, à propos.',clarisse:'*Elle la mesure.* Conforme. *Elle la remesure.* Très conforme. *Elle sourit, hors règlement.*'}}
 P.verts=verts12;{const avant=C.offrables;C.offrables=()=>[...Object.keys(lots12).filter(k=>P.combien(k)>=lots12[k][0]).map(k=>({k:'jardin:'+k,vert:k,nom:lots12[k][1],n:floor(P.combien(k)/lots12[k][0]),prendre:()=>P.prendre(k,lots12[k][0])})),...avant()]}
 C.motVert=(n,q)=>q.vert?verts12[q.vert]?.[n.id]||'':''
 let veille12=0;const vivre=P.vivre=d=>{if((veille12-=d)<0){veille12=1.2;P.tic();if(!roomNow)ordonner()}verser(d);gouttes.pas(d);butiner(d);for(const q of tetes){placeTete(q);tourner(q,q.g.position.x,q.g.position.z,d)}for(let i=pots12.length-1;i>=0;i--)if(!pots12[i].g.parent?.parent)pots12.splice(i,1)}
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}
 {const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='plante12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=new Mason(),grand=id==='tournesol',w=id==='citrouille'?1.3:grand?.9:.92;M.lathe(0,-.10,0,[[w*.50,0],[w*.56,.06],[w*.54,.10]],0x5a3d28,12,22);planter12(M,id,1,w*.84,w*.74,{y:0,graine:11});M.build(g,{cast:false});g.rotation.y=PI-.35+PI;const q=grand?1.15:id==='mystere'?.72:w*.62,cy=grand?.86:id==='mystere'?.52:id==='citrouille'?.26:.10;return [[-.4*q*2.6,1+cy+q*1.25,-q*2.75],[0,1+cy,0]]}}
 for(const k of ['soleils','fleur_bonjour','panier_recolte','cousine'])nidVert.add(k)
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{P.etat.a=1;P.etat.n=max(1,P.etat.n);for(const k in lots12)P.etat.r[k]=12;garder()})})
}
//@@ fournil.js
'use strict'
const fournil13={}
{
 const F13=fournil13,{pow,exp}=Math,mel=mixColor,bruit=(x,y=0)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)},bosse=(x,l)=>exp(-(x*x)/(l*l))
 const KM=1.36,KL=1.34,KE=1.52,KP=1.62,KT=1.5,KO=1.24,KS=1.28,KC=1.30,KD=1.95
 const H=.78,Z=-.54,PL=[.57,Z+.01],PO=[-.62,Z],CE=[.0,Z-.03],HB=H+.034,R0=.212,N0=.085,RP=R0*KM,NP=H+N0*KM
 Object.assign(F13,{H,Z,PL,PO,CE,HB,RP,NP,KP,KE})
 const q5=new T.Quaternion(),HAUT=V(0,1,0),COTE=V(1,0,0),galette=(parent,teinte,fort=1)=>{
  const nu=40,nv=9,RG=.137,P=[],U=[],K=[],I=[];for(const f of [1,-1])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=i*tau/nu,q=pow(j/nv,.8),r=RG*q*(1+.030*sin(h*3+1)+.018*sin(h*7));P.push(r*sin(h),f*.0044*sqrt(max(0,1-q*q*q)),r*cos(h));U.push(.5+.5*q*sin(h),.5+.5*q*cos(h));K.push(0,f>0?1:0,0)}
  const w=nu+1,o=w*(nv+1);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i,b=a+w;I.push(a,b,a+1,a+1,b,b+1,o+a,o+a+1,o+b,o+a+1,o+b+1,o+b)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setAttribute('color',new T.Float32BufferAttribute(K,3));G.setIndex(I);G.computeVertexNormals()
  let carte=null;const c=!R.software&&typeof document==='object'&&document.createElement?.('canvas'),k=c&&c.getContext?.('2d');if(k?.createRadialGradient){c.width=c.height=256;const hex=v=>'#'+v.toString(16).padStart(6,'0'),r=dice(41),F=k.createRadialGradient(128,128,12,128,128,128);for(const [u,v,m] of [[0,0xdb9c42,.46],[.74,0xd08a32,.56],[.91,0xad681f,.72],[1,0x8a4a16,.84]])F.addColorStop(u,hex(mel(teinte,v,m*fort)));k.fillStyle=F;k.fillRect(0,0,256,256)
   for(let i=0;i<34;i++){const h=r(tau),q=104*sqrt(r());k.globalAlpha=r(.08,.22)*fort;k.fillStyle=hex(mel(0xa35a1a,0x74380e,r()));k.beginPath();k.ellipse?.(128+q*cos(h),128+q*sin(h),r(6,20),r(4,12),r(3),0,7);k.fill()}
   for(let i=0;i<520;i++){const h=r(tau),q=121*sqrt(r()),e=r(1.2,1+6.4*r());k.beginPath();k.arc(128+q*cos(h),128+q*sin(h),e,0,7);k.globalAlpha=r(.12,.42);k.fillStyle=hex(mel(teinte,0xf8dc9c,.5));k.fill();k.globalAlpha=r(.28,.80)*fort;k.lineWidth=r(.7,2.1);k.strokeStyle=hex(mel(0xb87028,0x6f380e,r()));k.stroke()}k.globalAlpha=1;carte=new T.CanvasTexture(c);carte.colorSpace=T.SRGBColorSpace;carte.anisotropy=4}
  const cru=new T.Color(mel(teinte,0xfff4d2,.35)),m=new T.MeshPhongMaterial({color:0xffffff,map:carte,vertexColors:true,side:T.DoubleSide,shininess:16,specular:0x2a2418});m.onBeforeCompile=q=>{q.uniforms.uCru={value:cru};q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uCru;').replace('#include <map_fragment>',carte?'diffuseColor.rgb=mix(uCru,texture2D(map,vMapUv).rgb,clamp(vColor.r*1.15,0.,1.));':'diffuseColor.rgb=mix(uCru,uCru*vec3(.86,.62,.34),vColor.r);').replace('#include <color_fragment>','')};m.customProgramCacheKey=()=>'galette27'+(carte?1:0)
  const e=new T.Mesh(G,m),A=G.attributes.position.array,C9=G.attributes.color,vu=[-1,-1];e.castShadow=true;e.receiveShadow=true;e.frustumCulled=false;e.userData.galette=true;parent.add(e)
  e.plier=(flou,T9,onde,cuit)=>{for(let i=0;i<P.length;i+=3){const x=P[i],z=P[i+2],q=(x*x+z*z)/(RG*RG);A[i+1]=P[i+1]+flou*(q-.42)*1.15+onde*q*(sin(atan2(x,z)*2+T9)+.5*sin(atan2(x,z)*3-T9*1.3))}G.attributes.position.needsUpdate=true;G.computeVertexNormals();for(const f of [0,1])if(abs(cuit[f]-vu[f])>.012){vu[f]=cuit[f];for(let i=0;i<o;i++)C9.array[(i+(f?o:0))*3]=cuit[f];C9.needsUpdate=true}}
  return e}
 const vapeur=F13.vapeur=(parent,x,y,z,r,h,graine=0)=>{if(R.software||!layered)return null;const n=5,G=new T.PlaneGeometry(1,1,1,1);G.translate(0,.5,0);const P=[],U=[],Q=[],I=[];for(let i=0;i<n;i++){const a=i*2.39996+graine,k=i?r*.72*sqrt(i/(n-1)):0;for(let j=0;j<4;j++){P.push(G.attributes.position.getX(j),G.attributes.position.getY(j),0);U.push(G.attributes.uv.getX(j),G.attributes.uv.getY(j));Q.push(k*sin(a),k*cos(a),graine*1.7+i*3.13,.80+.42*bruit(i,graine))}for(const j of G.index.array)I.push(i*4+j)}G.dispose();const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute(P,3));E.setAttribute('uv',new T.Float32BufferAttribute(U,2));E.setAttribute('voile',new T.Float32BufferAttribute(Q,4));E.setIndex(I)
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:airs.uTime,uT:{value:new T.Vector4(r*2.05,h,graine,0)}},
   vertexShader:'attribute vec4 voile;varying vec2 q;varying float g9;uniform vec4 uT;void main(){q=uv;g9=voile.z;vec3 c=(modelMatrix*vec4(voile.x,0.,voile.y,1.)).xyz,r=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)+vec3(1e-5,0.,0.));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x*uT.x*(.75+.25*voile.w)+vec3(0.,position.y*uT.y*voile.w,0.),1.);}',
   fragmentShader:'varying vec2 q;varying float g9;uniform vec4 uT;uniform float uTime;float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}void main(){float t=uTime*.82+g9*5.,y=q.y,x=(q.x-.5)*2.,b=1.-smoothstep(.70,1.,abs(x));x+=((b9(vec2(y*1.5-t*.34,g9))-.5)*1.25+(b9(vec2(y*3.7-t*.70,g9+9.))-.5)*.50)*y;float l=mix(.36,.74,y),m=exp(-x*x/(l*l)),f=b9(vec2(x*1.35+g9,y*1.8-t*.52))*.55+b9(vec2(x*2.9+g9*3.,y*3.9-t*.98))*.30+b9(vec2(x*6.1+g9*7.,y*7.6-t*1.6))*.15,a=m*b*smoothstep(.30,.80,f)*smoothstep(0.,.34,y)*pow(1.-y,1.15)*uT.w*1.02;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(1.,.955,.89,1.)).rgb,a);}'});const o=new T.Mesh(E,m);o.position.set(x,y,z);o.frustumCulled=false;o.renderOrder=6;o.userData.scenery=true;parent.add(o);return o}
 const arrondi=(u,a,b)=>sqrt(clamp(u*a+.02))*sqrt(clamp((1-u)*b)),L13=F13.legumes={
  carotte:{L:.38,couche:1,r:u=>.045*arrondi(u,10,13)*(1-.60*u),peau:(u,h)=>mel(0xf08420,0xb8500e,.75*bosse((u*13+.3*sin(h*2))%1-.5,.09)+.2*bruit(floor(u*40),floor(h*5))),face:(p,h)=>p>.93?0xd9640e:p>.44?mel(0xf9973a,0xf5861e,.5+.5*sin(h*13)):mel(0xffc266,0xf6a03c,p*1.6),fane:1},
  chou:{L:.27,r:u=>.128*pow(clamp(1-(2*u-1)**2),.46),onde:(u,h)=>.035*sin(h*5+u*9)*sin(u*PI),peau:(u,h)=>mel(mel(0x8fc05c,0xd6eaa0,bosse(sin(h*2.5+u*5),.24)),0x4d8236,.5*bruit(floor(u*18),floor(h*7))),face:(p,h)=>p>.95?0x9cc86a:mel(0xf4f7da,0xa6d070,pow(.5+.5*sin(p*31+2.6*sin(h*2+p*5)),3)*.9)},
  courge:{L:.38,couche:1,r:u=>(.060+.036*sin(clamp((u-.32)/.68)*PI*.84))*arrondi(u,9,9),onde:(u,h)=>.030*cos(h*8),peau:(u,h)=>mel(0xe9a650,0xc77a24,.45*pow(.5-.5*cos(h*8),2)+.35*bruit(floor(u*24),floor(h*4))),face:(p,h,u)=>p>.95?0xe0a24a:u>.5&&p<.42?(bruit(floor(h*4),floor(p*9))>.62?0xfbeec6:0xe07c1a):mel(0xf9a63a,0xf28c1c,p)},
  pomme:{L:.17,r:u=>.088*pow(clamp(1-(2*u-1)**2),.42),onde:(u,h)=>.02*cos(h*5),peau:(u,h)=>mel(mel(0xd22a24,0xa81620,.5+.5*sin(h*2+u*3)),0xf0c04a,clamp(bosse(u-.02,.12)+bosse(u-.98,.12)+(bruit(floor(h*9),floor(u*12))>.8?.25:0))),face:(p,h)=>p>.95?0xd04030:p<.17?(abs(sin(h*2.5))>.80&&p>.06?0x5a2c14:0xe2c98a):0xfef6da,brille:1,tige:1},
  tomme:{L:.23,r:()=>.066,sec:h=>pow(1/max(abs(cos(h)),abs(sin(h))),.80),peau:(u,h)=>mel(0xcf9142,0x8f5c2a,bruit(floor(u*16),floor(h*6))),face:(p,h)=>p>.93?0xc48a3c:bruit(floor(p*4),floor(h*2.2+9))>.80&&p>.2&&p<.8?0xdcae44:mel(0xfdeaa0,0xf6d670,p*.8)},
  miche:{L:.40,couche:1,r:u=>.098*pow(clamp(1-abs(2*u-1)**2.6),.5),sec:h=>cos(h)<-.25?.80:1,peau:(u,h)=>{const f=max(...[.2,.4,.6,.8].map(k=>bosse(u-k-.10*sin(h),.022)))*bosse(sin(h/2),.42);return mel(mel(0xd68c3c,0x8f4e1c,.45*bruit(floor(u*30),floor(h*7))+(cos(h)<-.2?.4:0)),0xfbeac2,f)},face:(p,h)=>p>.92?0xa8641f:bruit(floor(p*7),floor(h*3.1+p*20))>.78?0xe6cc98:0xfdf0d0},
  fraise:{lot:5,L:.42,r:u=>{const v=u*5%1;return .038*pow(clamp(4*v*(1-v)),.5)*(1.12-.46*v)},peau:(u,h)=>bruit(floor(u*34),floor(h*4.6))>.80?0xffdc70:mel(0xe02a22,0xb0121a,.5+.5*sin(h*2)),face:(p,h)=>p>.86?0xd9261f:p>.45?mel(0xf9a49a,0xe8584a,(p-.45)*2.2):mel(0xfff2ec,0xfac4ba,p*2),brille:1,queue:1},
  datte:{lot:5,L:.40,r:u=>.028*pow(clamp(4*(u*5%1)*(1-u*5%1)),.42),peau:(u,h)=>mel(0x8a4420,0x4a200c,.5+.5*sin(h*7+u*30)),face:(p,h)=>p>.86?0x5a2a10:p>.42?0xc07a34:0xf0d6a0,brille:1},
  coing:{L:.24,r:()=>.058,sec:h=>pow(1/max(abs(cos(h)),abs(sin(h))),.86),peau:(u,h)=>mel(0xf08a28,0xffd9a0,bruit(floor(u*30),floor(h*9))>.74?.75:0),face:(p,h)=>mel(0xf9a94c,0xee8424,p),brille:1}}
 for(const q of Object.values(L13)){const r0=q.r;q.L*=KL;q.r=u=>r0(u)*KL}
 const rayon=(q,u,h=0)=>q.r(clamp(u,0,.9999))*(q.sec?q.sec(h):1)*(q.onde?1+q.onde(u,h):1),teinteV=(M,c)=>{tmpColor.setHex(c);M.r=tmpColor.r;M.g=tmpColor.g;M.b=tmpColor.b}
 const ventre=q=>{let b=0;for(let i=0;i<=24;i++)b=max(b,rayon(q,i/24,PI));return b},axeDe=(q,u,b)=>q.couche?rayon(q,u,PI)-b:0,dessusDe=(q,u,b)=>b+axeDe(q,u,b)+rayon(q,u)
 const morceau=(M,q,u0,u1,x0)=>{const nu=26,nv=max(2,Math.ceil((u1-u0)*26)),g=q.brille?g9.email:g9.mat,X=u=>(.5-u)*q.L-x0,o=M.n,vb=q.couche?ventre(q):0,Yx=u=>axeDe(q,u,vb);M.color(0xffffff);M.brillant=!!q.brille
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=mix(u0,u1,j/nv),h=i/nu*tau,p=rayon(q,u,h),e=.004,du=(rayon(q,min(.9999,u+e),h)-rayon(q,max(0,u-e),h))/(2*e*q.L),dh=(rayon(q,u,h+.03)-rayon(q,u,h-.03))/.06/max(.004,p);teinteV(M,q.peau(u,h));const c=cos(h),s=sin(h);M.vert(X(u),p*c+Yx(u),p*s,clamp(du,-2,2),c+dh*s,s-dh*c,u*q.L,h*max(.02,p),g)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+nu+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const [u,s9] of [[u0,1],[u1,-1]]){if(rayon(q,u)<.007)continue;const K=[0,.10,.2,.34,.44,.6,.76,.88,.94,1],f=M.n;K.forEach(p=>{for(let i=0;i<=nu;i++){const h=i/nu*tau,R9=rayon(q,u,h)*p;teinteV(M,q.face(p,h,u));M.vert(X(u)+s9*.0008*(1-p*p),R9*cos(h)+Yx(u),R9*sin(h),s9,0,0,R9*cos(h),R9*sin(h),q.brille?g9.email:g9.mat)}});for(let j=0;j<K.length-1;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+nu+1;if(j)M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}
  if(q.fane&&u0<.01){const x=X(0),r=dice(7),y0=Yx(.02);M.at(0,y0,0,0,()=>{for(let i=0;i<7;i++){const a=(i-3)*.30,l=r(.10,.16),P=[[x-.004,.004,0],[x+l*.45*cos(a),.030+.010*(i%3),l*.45*sin(a)],[x+l*cos(a),.012+.016*(i%2),l*sin(a)]];M.strand(P,v=>.0034*(1-.6*v),0x5c9436,g9.feuille,5);for(let k=0;k<6;k++){const v=.35+.12*k,X9=x+l*v*cos(a),Z9=l*v*sin(a),Y9=.022+.012*(i%2);M.ball(X9,Y9+.004*(k%2),Z9+.010*(k%2?1:-1),.012,.005,.010,k%2?0x6fae42:0x4f8a30,g9.feuille,6)}}})}
  if(q.tige&&u0<.01){const x=X(0);M.strand([[x-.012,0,0],[x+.014,.003,.002],[x+.030,.010,.004]],()=>.0034,0x5a3a1e,g9.bois,6);M.nappe((u,v)=>[x+.012+.046*v,.008+.012*sin(v*PI),.012+(u-.5)*.030*sin(v*PI)],4,6,0x6fa63e,g9.feuille,{double:true})}
  if(q.queue){const n=5;for(let k=0;k<n;k++){const uq=(k+.02)/n;if(uq<u0-.004||uq>u1)continue;const x=X(k/n);for(let v=0;v<6;v++){const h=v*tau/6;M.strand([[x-.004,.005*cos(h),.005*sin(h)],[x+.002,.022*cos(h),.022*sin(h)],[x-.008,.033*cos(h),.033*sin(h)]],w=>.0052*sin(PI*mix(.16,.99,w)),0x5f9f38,g9.feuille,5,{flat:.4})}M.strand([[x,0,0],[x+.012,.004,.002]],()=>.0026,0x7fae4a,g9.feuille,5)}}
  M.brillant=false}
 F13.morceau=morceau
 const pot=(M,P,c,l)=>{M.brillant=true;M.lathe(0,0,0,P,c,0,22);if(l)M.lathe(0,.030,0,[[P[2][0]+.0012,-.006],[P[2][0]+.003,0],[P[2][0]+.0012,.006]],l,0,22);M.brillant=false},J13=F13.jarres={
  sel:M=>{pot(M,[[0,0],[.034,0],[.047,.016],[.052,.040],[.048,.056],[.053,.062],[.047,.062],[.043,.050],[0,.048]],0xf3ead6,0x2f6f9a);M.ball(0,.050,0,.042,.026,.042,0xffffff,g9.mat,16);for(let i=0;i<14;i++){const h=i*2.4,q=.034*sqrt((i+.5)/14);M.box(q*sin(h),.074-.5*q*q*20,q*cos(h),.0055,.0055,.0055,0xffffff,g9.email,{ry:i,rx:i*.7})}M.at(.020,.078,.006,.7,()=>{M.strand([[0,0,0],[.030,.022,0],[.066,.050,0]],()=>.0044,0xb98350,g9.bois,6);M.ball(-.004,-.002,0,.013,.006,.010,0xb98350,g9.bois,10)})},
  poivre:M=>{M.lathe(0,0,0,[[0,0],[.040,0],[.044,.010],[.034,.020],[.034,.026],[.050,.044],[.056,.074],[.050,.076],[.043,.050],[0,.040]],0x7d7a76,g9.pierre,20);M.disc(0,.056,0,.045,0x2a2220,g9.mat,18);for(let i=0;i<20;i++){const h=i*2.4,q=.040*sqrt((i+.5)/20);M.ball(q*sin(h),.059,q*cos(h),.0050,.0048,.0050,i%3?0x2a201c:0x4a3a30,g9.mat,6)}M.strand([[-.006,.060,.004],[.018,.092,-.004],[.036,.124,-.010]],u=>.0125-.003*sin(u*PI),0x9a9690,g9.pierre,10);M.ball(.038,.128,-.011,.013,.013,.013,0x9a9690,g9.pierre,10)},
  miel:M=>{pot(M,[[0,0],[.036,0],[.054,.018],[.058,.046],[.046,.070],[.050,.078],[.044,.078],[.038,.066],[0,.060]],0xc27a2a,0xf6e0a0);M.disc(0,.069,0,.041,0xf2a41c,g9.email,20);M.strand([[.050,.076,-.008],[.056,.060,-.010],[.058,.040,-.010]],u=>.0060+.003*u,0xf2a41c,g9.email,7);M.at(-.004,.072,0,.4,()=>{M.strand([[0,-.010,0],[.016,.040,0],[.034,.098,0]],()=>.0042,0xb98350,g9.bois,6);for(let i=0;i<4;i++)M.lathe(0,-.016+i*.009,0,[[.006,-.003],[.0135-.0015*abs(i-1.5),0],[.006,.003]],i<3?0xd88f1c:0xb98350,i<3?g9.email:g9.bois,12)},{rz:-.18})},
  herbes:M=>{M.lathe(0,0,0,[[0,0],[.034,0],[.040,.010],[.043,.058],[.047,.064],[.041,.064],[.037,.014],[0,.012]],0xa86a3c,g9.mat,18);const r=dice(9);for(let i=0;i<13;i++){const h=i*2.4,l=r(.075,.12),q=r(.012,.040),P=[[q*.3*sin(h),.04,q*.3*cos(h)],[q*sin(h),.04+l*.6,q*cos(h)],[q*1.7*sin(h),.04+l,q*1.7*cos(h)]];M.strand(P,u=>.0024*(1-.4*u),0x5f8f3a,g9.feuille,4);for(let k=0;k<5;k++){const u=.45+.13*k,s=k%2?1:-1;M.ball(mix(P[1][0],P[2][0],(u-.45)*1.9)+s*.007*cos(h),.04+l*u,mix(P[1][2],P[2][2],(u-.45)*1.9)-s*.007*sin(h),.0085,.0040,.0060,i%3?0x6fa844:0x4a8434,g9.feuille,6,{ry:h})}}M.lathe(0,.046,0,[[.044,-.003],[.046,0],[.044,.003]],0xd9b46a,g9.etoffe,16)},
  creme:M=>{pot(M,[[0,0],[.034,0],[.050,.022],[.052,.044],[.038,.078],[.044,.092],[.038,.092],[.031,.078],[0,.070]],0xe9f0ee,0x3f7f5a);M.disc(0,.080,0,.033,0xfffaf0,g9.email,18);M.strand([[.040,.080,0],[.072,.072,0],[.072,.040,0],[.050,.024,0]],()=>.0062,0xe9f0ee,g9.email,7);M.nappe((u,v)=>[-.036-.022*v,.086+.010*v,(u-.5)*.040*(1-.5*v)],4,3,0xe9f0ee,g9.email,{double:true})}}
 const feuille=(M,x,y,z,h,l,w,c)=>M.nappe((u,v)=>{const a=(u-.5)*w*sin(PI*pow(v,.8)),b=l*v;return [x+b*sin(h)+a*cos(h),y+.35*l*sin(v*2.2)-.4*abs(a),z+b*cos(h)-a*sin(h)]},4,6,c,g9.feuille,{double:true}),T13=F13.touches={
  persil:{un:'Un brin de persil',faire:M=>{for(let i=0;i<5;i++){const h=i*1.3-.4,l=.020+.006*(i%2);M.strand([[0,.002,0],[l*.6*sin(h),.010,l*.6*cos(h)],[l*sin(h),.012,l*cos(h)]],()=>.0016,0x5f9a3a,g9.feuille,4);for(let k=0;k<5;k++){const a=h+(k-2)*.5;M.ball(l*sin(h)+.0085*sin(a),.013+.002*(k%2),l*cos(h)+.0085*cos(a),.0060,.0026,.0060,k%2?0x5fae3a:0x3f8a2c,g9.feuille,6)}}}},
  thym:{un:'Une branche de thym',faire:M=>{const P=[[-.040,.004,.006],[-.012,.012,0],[.016,.010,-.004],[.042,.005,.004]];M.strand(P,u=>.0022*(1-.5*u),0x7a6a3a,g9.bois,5);for(let i=0;i<12;i++){const u=i/11,x=mix(-.036,.042,u),y=.006+.007*sin(u*PI),s=i%2?1:-1;M.ball(x,y+.002,s*.0065,.0052,.0022,.0036,i%3?0x7f9f5a:0x5f8444,g9.feuille,6,{ry:s*.8})}}},
  menthe:{un:'Trois feuilles de menthe',faire:M=>{for(const [h,l,c] of [[.4,.040,0x4fa83f],[2.5,.038,0x63bb4c],[4.4,.034,0x3f9436]])feuille(M,0,.003,0,h,l,.026,c)}},
  creme:{un:'Une cuillerée de crème',faire:M=>{M.brillant=true;M.nappe((u,v)=>{const h=u*tau+v*3.4,r=.030*pow(1-v,.72)*(1+.07*cos(h*5));return [r*sin(h),.026*pow(v,.85)+.002,r*cos(h)]},30,10,0xfffaf0,g9.email,{tour:true,pole:[0,1,0],sens:1});M.brillant=false}},
  beurre:{un:'Une noix de beurre',faire:M=>{M.disc(0,.0016,0,.034,0xffd95a,g9.email,20);M.box(0,.011,0,.030,.018,.026,0xffe58a,g9.email,{ry:.5,soft:.5})}},
  croutons:{un:'Trois croûtons',faire:M=>{for(const [x,z,h,s] of [[-.017,.006,.3,1],[.016,.010,1.1,.92],[.002,-.017,2,.98]]){M.box(x,.010*s,z,.022*s,.019*s,.021*s,0xd9933e,g9.mat,{ry:h,soft:.34});M.box(x,.0205*s,z,.015*s,.002,.014*s,0xb06a24,g9.mat,{ry:h})}}},
  lard:{un:'Du lard grillé',faire:M=>{for(const [x,z,h] of [[-.014,.005,.3],[.013,.009,-.5],[.0,-.014,1.4]])M.at(x,.004,z,h,()=>{for(const [w,c] of [[-.0045,0xc2543a],[.0005,0xf6d6b4],[.0052,0xb0442e]])M.nappe((u,v)=>[(u-.5)*.042,.004+.004*sin(u*9+1),w+(v-.5)*.0050],10,2,c,g9.email,{double:true})})}},
  fleur:{un:'Une fleur bleue',faire:M=>{for(let i=0;i<6;i++){const h=i*tau/6;M.nappe((u,v)=>{const w=(u-.5)*.018*sin(PI*pow(v,.7)),l=.026*v;return [l*sin(h)+w*cos(h),.005+.010*sin(v*1.9),l*cos(h)-w*sin(h)]},3,5,i%2?0x5f7fe0:0x7b98f2,g9.feuille,{double:true})}M.ball(0,.010,0,.0066,.0056,.0066,0xffd24a,g9.mat,9)}},
  lavande:{un:'Un brin de lavande',faire:M=>{M.strand([[-.046,.004,.004],[-.010,.007,0],[.014,.008,0]],()=>.0017,0x7f9a5a,g9.feuille,4);for(let i=0;i<14;i++){const u=i/13,h=i*2.4;M.ball(mix(.004,.046,u),.0085+.0042*cos(h),.0050*sin(h)*(1-.5*u),.0044,.0040,.0040,i%3?0x8a5fd0:0x6b42b0,g9.mat,6)}}},
  miel:{un:'Un filet de miel',faire:M=>{const P=[];for(let i=0;i<=34;i++){const u=i/34,h=u*tau*1.9;P.push([.036*(1-.72*u)*sin(h),.0044+.004*u,.036*(1-.72*u)*cos(h)])}M.strand(P,u=>.0034+.0024*u,0xf5a81e,g9.email,7,{flat:.8});M.ball(0,.009,0,.009,.006,.009,0xf5a81e,g9.email,10)}},
  sucre:{un:'Un nuage de sucre',faire:M=>{const r=dice(5);for(let i=0;i<46;i++){const h=i*2.4,q=.046*sqrt((i+.5)/46);M.box(q*sin(h),.0026+.002*(i%3),q*cos(h),.0042*r(.6,1.3),.0030,.0042*r(.6,1.3),0xffffff,g9.mat,{ry:r(3)})}}},
  fraise:{un:'Une fraise',faire:M=>M.at(0,.016,0,.4,()=>{const q=L13.fraise,f={...q,lot:1,L:.054,r:u=>.023*pow(clamp(4*u*(1-u)),.5)*(1.12-.42*u),peau:(u,h)=>bruit(floor(u*8),floor(h*3.2))>.78?0xffdc70:0xd9241f,queue:0};morceau(M,f,0,1,0);for(let v=0;v<5;v++){const h=v*tau/5;M.strand([[.026,.003*cos(h),.003*sin(h)],[.028,.014*cos(h),.014*sin(h)],[.021,.021*cos(h),.021*sin(h)]],w=>.0036*sin(PI*mix(.16,.99,w)),0x5f9f38,g9.feuille,5,{flat:.4})}},{rz:.2})},
  noix:{un:'Un cerneau de noix',faire:M=>{for(const s of [-1,1])for(let i=0;i<4;i++){const h=.5+i*.62;M.ball(s*(.0075+.005*sin(h)),.0095+.001*(i%2),(i-1.5)*.0092,.0088,.0072,.0062,i%2?0xc9945a:0xb57f44,g9.mat,9)}M.strand([[0,.012,-.016],[0,.015,0],[0,.012,.016]],()=>.0030,0x9a6a38,g9.mat,5)}},
  graines:{un:'Une pincée de graines',faire:M=>{for(let i=0;i<9;i++){const h=i*2.4,q=.026*sqrt((i+.5)/9);M.at(q*sin(h),.005,q*cos(h),h*1.7,()=>{M.ball(0,0,0,.0052,.0032,.0098,0x3a3028,g9.email,8);M.box(0,.0030,0,.0014,.0012,.014,0xf0e6cc,g9.mat)})}}},
  cannelle:{un:'Un bâton de cannelle',faire:M=>{for(const s of [-1,1])M.nappe((u,v)=>{const h=u*5.2,r=.0082*(1-.10*u);return [(v-.5)*.074,.0085+r*cos(h),s*.0064+s*r*sin(h)]},16,3,0xa85e2c,g9.bois,{double:true})}},
  baies:{un:'Trois groseilles',faire:M=>{for(const [x,z,s] of [[-.013,.004,1],[.012,.009,.94],[.002,-.014,1.02]]){M.brillant=true;M.ball(x,.0115*s,z,.0118*s,.0115*s,.0118*s,0xd2201e,g9.email,13);M.brillant=false;M.ball(x,.0232*s,z,.0024,.0018,.0024,0x3a1a10,g9.mat,5)}feuille(M,.010,.004,.016,.7,.026,.017,0x5fae3a)}},
  tomme:{un:'Des copeaux de tomme',faire:M=>{for(const [x,z,h] of [[-.012,.006,.2],[.012,.004,1.3],[0,-.012,2.4]])M.at(x,.004,z,h,()=>M.nappe((u,v)=>{const a=u*3.6;return [.012*sin(a)*(.6+.4*u),.010-.010*cos(a)*(.6+.4*u),(v-.5)*.017]},12,2,0xfbe08a,g9.email,{double:true}))}}}
 F13.fanion=M=>{const c=wares.cape?.items?.[a.look?.cape]?.main??0xa8241e,o=blasons[a.look?.blason];M.strand([[0,0,0],[0,.10,.001],[0,.196,0]],()=>.0034,0xd9b070,g9.bois,7);M.ball(0,.200,0,.0070,.0070,.0070,0xf5ab39,g9.metal,10);M.nappe((u,v)=>{const l=.115*u,e=.5-(u>.72?abs(v-.5)*(u-.72)*1.8:0);return [-.004-l*(1-.0*e),.190-.074*v-.004*u,-.004*sin(u*7)*u-.001]},14,6,typeof c==='number'?c:0xa8241e,g9.etoffe,{double:true});if(o&&typeof embleme9==='function')try{embleme9(M,-.047,.153,-.0066,.052,{art:o},g9.etoffe)}catch{}}
 const pan=(M,x0,x1,y0,y1,z,cx,cy,r,bas,c)=>{const q=g9.brique,som=mel(c,0x1a0f0c,.72),V9=(x,y,k)=>{teinteV(M,k?som:c);return M.vert(x,y,z,0,0,-1,x,y,q)},rect=(p,o,e,d)=>{if(o-p<.002||d-e<.002)return;M.quad(V9(p,e),V9(o,e),V9(o,d),V9(p,d))};M.color(c)
  rect(x0,cx-r,y0,cy);rect(cx+r,x1,y0,cy);rect(cx-r,cx+r,y0,bas);const A=[...Array(21)].map((_,i)=>i*PI/20);A.push(atan2(y1-cy,x1-cx),atan2(y1-cy,x0-cx));A.sort((p,o)=>p-o);let av=null
  for(const h of A){const co=cos(h),si=sin(h),s=min(abs(co)<1e-6?9:(co>0?x1-cx:x0-cx)/co,si<1e-6?9:(y1-cy)/si),I=V9(cx+r*co,cy+r*si,1),N=V9(cx+min(s,r+.07)*co,cy+min(s,r+.07)*si),E=V9(cx+s*co,cy+s*si);if(av){M.quad(av[0],I,N,av[1]);M.quad(av[1],N,E,av[2])}av=[I,N,E]}}
 const AR={cx:PO[0],cy:.300,r:.252,bas:.155,z:Z-.30,fond:.50}
 F13.meuble=(M,o)=>{const {c,graine=5}=o,r=dice(graine),bois=0x9a6236,sombre=0x7a4a2c,brique=0xb5623e,x0=-.975,x1=-.265,av=Z-.30,ar=Z+.30
  for(const [p,q] of [[x0,AR.cx-AR.r],[AR.cx+AR.r,x1]])M.box((p+q)/2,.365,Z+.004,q-p,.73,.592,brique,g9.brique,{skip:'t'});M.box(AR.cx,.45,ar-.05,AR.r*2,.56,.10,brique,g9.brique,{skip:'t'});M.box(AR.cx,AR.bas/2,Z+.004,AR.r*2+.004,AR.bas,.588,brique,g9.brique);M.box(AR.cx,.645,Z,AR.r*2+.01,.17,.58,0x2a1712,g9.mat,{skip:'ft'})
  pan(M,x0,x1,0,.735,av-.001,AR.cx,AR.cy,AR.r,AR.bas,brique);M.nappe((u,v)=>[AR.cx+AR.r*cos(PI*u),AR.cy+AR.r*sin(PI*u),av+AR.fond*v],16,3,0x3a2019,g9.pierre,{double:true});for(const s of [-1,1])M.box(AR.cx+s*(AR.r+.004),(AR.bas+AR.cy)/2,av+AR.fond/2,.012,AR.cy-AR.bas,AR.fond,0x3a2019,g9.pierre)
  M.box(AR.cx,AR.bas-.006,av+AR.fond/2-.03,AR.r*2,.022,AR.fond+.06,0x9a8068,g9.pierre,{soft:.3});for(let k=0;k<11;k++){const h=(k+.5)*PI/11,q=AR.r+.034,cl=k===5;M.at(AR.cx+q*cos(h),AR.cy+q*sin(h),av-.012,0,()=>M.box(0,cl?.006:0,cl?-.008:0,.054,cl?.086:.070,.046,cl?0xe2cda6:mel([0xc9805a,0xbb6f49,0xd09068][k%3],0x40221a,.10*r()),g9.pierre,{taper:-.10,soft:.32}),{rz:h-PI/2})}
  M.at(AR.cx,AR.cy+AR.r+.042,av-.045,0,()=>{for(const s of [-1,1])M.ball(s*.0085,.005,0,.0115,.0125,.007,0xb0342a,g9.email,10);M.lathe(0,0,0,[[0,-.021],[.0195,.003]],0xb0342a,g9.email,12,{sz:.36})})
  M.box(AR.cx,.035,av-.010,x1-x0+.05,.070,.05,0xb9a58c,g9.pierre,{soft:.3});M.box((x0+x1)/2,H-.026,Z,x1-x0+.06,.056,.66,0xc6b294,g9.pierre,{soft:.24});M.lathe(PO[0],H+.001,PO[1],[[RP+.008,-.002],[RP+.012,.010],[RP+.034,.010],[RP+.040,-.002]],0x4a4652,g9.metal,34)
  const X0=x1+.018,X1=1.12,L=X1-X0,xm=(X0+X1)/2;for(let i=-1;i<=1;i++)M.box(xm,H-.029,Z+i*.198,L,.058,.194,[0xb07a45,0xa9713f,0xb98350][i+1],g9.bois,{soft:.22});M.box(xm-.02,H-.092,Z-.215,L-.10,.066,.034,sombre,g9.bois,{soft:.3});M.box(xm-.02,H-.092,Z+.215,L-.10,.066,.034,sombre,g9.bois,{soft:.3});M.box(X1-.085,H-.092,Z,.034,.066,.40,sombre,g9.bois,{soft:.3})
  for(const s of [-1,1]){const x=X1-.085,z=Z+s*.215;M.box(x,.62,z,.078,.15,.078,bois,g9.bois,{soft:.3});M.lathe(x,.10,z,[[.026,0],[.034,.02],[.028,.05],[.040,.13],[.043,.24],[.030,.36],[.038,.40],[.030,.43],[.036,.45]],bois,g9.bois,16);M.lathe(x,0,z,[[.030,0],[.040,.016],[.038,.05],[.026,.10]],sombre,g9.bois,14)}
  M.box(xm-.03,.175,Z,L-.10,.030,.46,0x8f5b34,g9.bois,{soft:.3})
  M.at(.70,.19,Z-.02,.3,()=>{M.nappe((u,v)=>{const h=u*tau,k=v<.80?1+.05*sin(h*3+1)*sin(v*4):mix(1,.42,(v-.80)/.12<1?ease((v-.80)/.12):1)*(v>.92?1+(v-.92)*3.4:1),R9=.125*k*(v<.06?.9+1.6*v:1);return [R9*sin(h)*1.12,.30*v,R9*cos(h)*.92]},26,14,0xe9dcc0,g9.etoffe,{tour:true,sens:-1,double:true});M.lathe(0,.272,0,[[.056,-.005],[.062,0],[.056,.005]],0xa8703a,g9.etoffe,16,{sx:1.1});M.at(0,.13,-.118,0,()=>{M.strand([[-.030,.026,0],[0,.040,-.004],[.030,.026,0]],()=>.0050,0x7a4a2c,g9.mat,5);M.strand([[0,.038,-.004],[0,-.030,-.004]],()=>.0050,0x7a4a2c,g9.mat,5);for(let i=0;i<3;i++)for(const s of [-1,1])M.strand([[0,-.024+i*.018,-.004],[s*.018,-.008+i*.018,-.003]],()=>.0040,0x7a4a2c,g9.mat,4)})})
  M.at(.30,.19,Z-.05,0,()=>{M.brillant=true;for(let i=0;i<4;i++)M.lathe(.002*(i%2),.026*i,0,[[.046,0],[.052,.004],[.096,.050],[.098,.056],[.091,.054],[.046,.010],[0,.008]],[0xd9c9a6,0x9fb8b4,0xe4d8bc,0xc48a5a][i],0,24);M.brillant=false});M.at(.03,.295,Z-.02,.7,()=>M.at(0,0,0,0,()=>morceau(M,L13.chou,0,1,0),{rz:PI/2,s:.80}))
  {const l=0xf4ead4,X=.17,W=.115,dv=Z-.318,pli=(u,v)=>.010*sin(u*13+1)*v;M.nappe((u,v)=>{const x=X+(u-.5)*2*W;return v<.30?[x,H+.0022,mix(Z-.20,dv+.004,v/.30)]:[x+.006*sin(v*5),H+.001-.31*(v-.30)/.70,dv-.008-pli(u,(v-.30)/.70)]},16,14,l,g9.etoffe,{double:true});for(const [k,e] of [[.040,.010],[.066,.004],[.225,.004]])M.nappe((u,v)=>{const x=X+(u-.5)*2*W;return [x+.005,H-.309+k+(v-.5)*2*e,dv-.0112-pli(u,1-k/.31)]},16,1,c,g9.etoffe,{double:true})}
  M.at(-.115,H-.06,Z-.322,0,()=>{for(let i=0;i<7;i++)M.at((i%2?.020:-.020),-.028-i*.034,-.012,i,()=>{M.lathe(0,-.020,0,[[0,0],[.018,.004],[.024,.016],[.018,.030],[.006,.038],[.004,.048]],i%3?0xf6eee0:0xe9d6e0,g9.mat,12);for(let k=0;k<6;k++){const h=k*tau/6;M.strand([[.006*sin(h),-.019,.006*cos(h)],[.0246*sin(h),-.004,.0246*cos(h)],[.006*sin(h),.018,.006*cos(h)]],()=>.0010,0xcdb8a4,g9.mat,3)}},{rz:(i%2?-.5:.5)});M.strand([[0,.02,0],[.004,-.08,-.010],[-.002,-.20,-.012],[0,-.27,-.010]],()=>.0055,0xcbb27a,g9.etoffe,6)})}
 F13.braises=(M,n,R9,sz=1)=>{const r=dice(19);for(let i=0;i<n;i++){const h=i*2.4,q=R9*sqrt((i+.5)/n),v=i%4;M.box(q*sin(h),.014+.020*(1-q/R9),q*cos(h)*sz,r(.030,.054),r(.022,.036),r(.030,.052),v===3?0x33201a:v?0xff6a1e:0xffa23a,v===3?g9.mat:g9.lueur,{ry:r(3),rx:r(-.4,.4),glow:v===3?0:-(v?1.0:1.35),soft:.4})}}
 F13.planche=M=>{M.box(0,.017,0,.62,.034,.42,0xc9955a,g9.bois,{soft:.26});M.box(.342,.017,0,.075,.030,.12,0xc9955a,g9.bois,{soft:.4});M.lathe(.350,.0325,0,[[.019,0],[.021,.0016],[.013,.0018]],0x6a4326,g9.bois,16);const r=dice(3);for(let i=0;i<13;i++){const x=r(-.27,.27),z=r(-.14,.14),l=r(.03,.09);M.box(x,.0342,z,.0016,.0006,l,0x9a6a3a,g9.mat,{ry:r(-.18,.18),skip:'u'})}for(const s of [-1,1])M.box(0,.0343,s*.186,.56,.0010,.007,0xa8733c,g9.mat,{skip:'u'})}
 F13.couteau=M=>{const dos=u=>.072-.006*u-.030*pow(u,3.4),fil=u=>.036*pow(clamp((u-.46)/.54),2.1),Zl=u=>mix(.040,-.250,u),ep=(k,v)=>.0003+.0036*min(1,k/.80)*(1-.60*v),face=(s,k0,k1,c)=>M.nappe((u,v)=>{const k=mix(k0,k1,s>0?u:1-u);return [s*ep(k,v),mix(fil(v),dos(v),k),Zl(v)]},k1<.3?2:6,22,c,g9.metal)
  for(const s of [1,-1]){face(s,.17,1,0xc4d0dc);face(s,0,.17,0xf3f8ff)}M.nappe((u,v)=>[mix(-1,1,u)*ep(1,v),dos(v),Zl(v)],2,18,0xa9b6c4,g9.metal,{double:true});M.nappe((u,v)=>[mix(-1,1,u)*ep(v,0),mix(fil(0),dos(0),v),.040],2,4,0xa9b6c4,g9.metal,{double:true})
  M.lathe(0,.047,.047,[[.0135,-.010],[.0192,-.007],[.0198,.004],[.0166,.010]],0xd9a441,g9.metal,18,{rx:PI/2,sx:.80,sz:1.22})
  M.at(0,.047,.128,0,()=>{M.nappe((u,v)=>{const h=u*tau,k=1+.16*sin(v*PI*1.0+.35)-.10*bosse(v-.62,.16)+.15*bosse(v-.97,.09);return [.0158*k*sin(h),.0212*k*cos(h)-.010*v*v,mix(-.073,.098,v)]},18,18,0x6a3d22,g9.bois,{tour:true,sens:-1,double:true});M.ball(0,-.010,.098,.0176,.0234,.0095,0x6a3d22,g9.bois,12);M.nappe((u,v)=>{const h=(u-.5)*1.1,k=1+.16*sin(v*PI+.35);return [.0161*k*sin(h),.0215*k*cos(h)-.010*v*v,mix(-.068,.090,v)]},4,12,0x8a5632,g9.bois,{double:true});for(const z of [-.040,.012,.064])for(const s of [-1,1])M.ball(s*.0172,.000-.0040*(z>.04),z,.0030,.0050,.0050,0xf0c04a,g9.metal,9)})}
 const tourne=(P,n=3)=>courbe29(P.map(([x,y])=>[x,y,0]),n).map(q=>[max(0,q[0]),q[1]])
 F13.marmite=M=>{const R9=R0;M.lathe(0,0,0,tourne([[0,-.150],[.12,-.146],[.196,-.090],[R9+.012,.000],[R9+.008,.070],[R9-.004,.110],[R9+.004,.128]],3),0xc9703c,g9.metal,44);M.lathe(0,0,0,[[R9+.004,.126],[R9+.017,.130],[R9+.020,.138],[R9+.014,.146],[R9+.002,.146],[R9-.006,.138]],0xe08a52,g9.metal,44);M.lathe(0,0,0,tourne([[R9-.006,.140],[R9-.012,.108],[R9-.004,.066],[R9-.004,.000],[.180,-.085],[.10,-.136],[0,-.140]],3),0x9a5634,g9.metal,40);M.ornement=orn9.corde;M.lathe(0,.092,0,[[R9+.006,-.010],[R9+.013,0],[R9+.005,.010]],0xe08a52,g9.metal,44);M.ornement=0
  for(const s of [-1,1]){M.at(s*(R9+.012),.098,0,s>0?PI/2:-PI/2,()=>{for(const q of [-1,1])M.lathe(q*.036,0,-.004,[[0,-.012],[.012,-.008],[.013,.004],[0,.010]],0x4a4652,g9.metal,10,{rx:-PI/2});M.strand(courbe29([[-.036,.0,-.012],[-.048,-.024,-.026],[0,-.052,-.032],[.048,-.024,-.026],[.036,.0,-.012]],4),()=>.0074,0x4a4652,g9.metal,8)})}}
 F13.cuillere=M=>{M.nappe((u,v)=>{const h=u*tau,r=pow(sin(PI*clamp(v*.96+.02)),.62);return [.0095*r*cos(h)*(cos(h)<0?.6:1)-.004*r,mix(-.052,.052,v),.036*r*sin(h)]},18,12,0xc99a62,g9.bois,{tour:true,sens:-1,double:true});M.strand(courbe29([[-.002,.048,0],[-.004,.13,.002],[.002,.27,0],[0,.425,0]],4),u=>.0094+.0024*sin(u*3)+.003*u,0xc08a52,g9.bois,10);M.ball(0,.430,0,.0136,.0152,.0136,0xb07a42,g9.bois,12);M.lathe(0,.385,0,[[.0122,-.007],[.0148,0],[.0122,.007]],0x8a5a30,g9.bois,14)}
 F13.louche=M=>{M.lathe(0,0,0,[[0,-.058],[.034,-.049],[.057,-.022],[.063,0],[.066,.003],[.062,.004],[.054,-.018],[.031,-.043],[0,-.051]],0xd07a42,g9.metal,26);M.strand(courbe29([[.000,-.004,.062],[0,.05,.092],[0,.15,.112],[0,.262,.120],[0,.296,.104],[0,.288,.084]],4),u=>.0078-.0016*u,0xd07a42,g9.metal,10);M.lathe(0,.000,.064,[[0,-.012],[.011,-.007],[.011,.007],[0,.012]],0xe08a52,g9.metal,10,{rx:PI/2})}
 F13.poele=M=>{M.lathe(0,0,0,[[0,-.014],[.135,-.014],[.150,-.006],[.186,.036],[.194,.040],[.188,.044],[.176,.034],[.144,-.002],[.130,-.006],[0,-.006]],0x3d3f4a,g9.metal,40);M.strand(courbe29([[0,.020,.172],[0,.038,.210],[0,.050,.260],[0,.055,.315]],4),u=>.0135-.003*u,0x3d3f4a,g9.metal,9,{flat:.7});M.strand([[0,.0555,.300],[0,.0575,.375],[0,.0575,.455]],u=>.0185+.0034*sin(u*PI),0x8a5632,g9.bois,12);M.lathe(0,.0575,.461,[[0,-.006],[.015,0],[0,.010]],0xd9a441,g9.metal,12,{rx:PI/2});for(const s of [-1,1])M.ball(s*.030,.020,.166,.0065,.0065,.0050,0x7a7d8a,g9.metal,7)}
 F13.jatte=M=>{M.lathe(0,0,0,tourne([[.070,0],[.090,.006],[.128,.045],[.150,.088],[.156,.098]],3),0xa9713f,g9.bois,36);M.lathe(0,0,0,[[.156,.097],[.153,.103],[.146,.101]],0xb98350,g9.bois,36);M.lathe(0,0,0,tourne([[.146,.101],[.138,.082],[.112,.040],[.060,.016],[0,.014]],3),0xc99a62,g9.bois,32);M.lathe(0,.052,0,[[.1325,-.003],[.1352,0],[.1345,.004]],0x7a4a2c,g9.bois,36)}
 F13.ecuelle=M=>{M.brillant=true;M.lathe(0,0,0,tourne([[.052,0],[.060,.004],[.064,.012],[.108,.040],[.142,.076],[.152,.092]],3),0xe9dcc0,0,44);M.lathe(0,0,0,[[.152,.091],[.155,.097],[.151,.101],[.146,.098]],0x3f7f9a,0,44);M.lathe(0,0,0,tourne([[.146,.098],[.136,.078],[.104,.044],[.060,.022],[0,.018]],3),0xfaf2e0,0,40);for(const [y,r9,c] of [[.062,.1300,0x3f7f9a],[.052,.1202,0xc2543a]])M.lathe(0,y,0,[[r9-.0010,-.0026],[r9+.0022,0],[r9+.0028,.0026]],c,0,44);for(let i=0;i<12;i++){const h=i*tau/12;M.ball(.1395*sin(h),.0742,.1395*cos(h),.0052,.0062,.0052,i%2?0xc2543a:0x3f7f9a,0,8)}M.brillant=false}
 const bolR=y=>{const P=[[.018,0],[.022,.060],[.044,.104],[.078,.136],[.098,.146]];if(y<=P[0][0])return .02;let i=0;while(i<3&&y>P[i+1][0])i++;return mix(P[i][1],P[i+1][1],clamp((y-P[i][0])/(P[i+1][0]-P[i][0])))}
 const long=(P,v)=>{let i=0;while(i<P.length-2&&v>P[i+1][0])i++;return mix(P[i][1],P[i+1][1],clamp((v-P[i][0])/(P[i+1][0]-P[i][0])))}
 const C13=F13.contenants={ecuelle:{e:KE,faire:M=>F13.ecuelle(M),R:bolR,y0:.024,y1:.076,l:.152,h:.058},tasse:{e:1.34,faire:M=>{M.brillant=true;M.at(0,.092,0,.6,()=>mets.F.tasse(M),{s:1.14});M.brillant=false},R:y=>1.14*1.004*long([[-.046,0],[-.030,.066],[.030,.084],[.068,.088]],(y-.092)/1.14),y0:.053,y1:.150,l:.112,h:.085},chope:{e:1.30,faire:M=>{M.brillant=true;M.at(0,.12,0,.6,()=>mets.F.chope(M),{s:1.14});M.brillant=false},R:y=>1.14*1.004*long([[-.080,0],[-.074,.072],[.09,.0725]],(y-.12)/1.14),y0:.030,y1:.190,l:.098,h:.115}}
 F13.plateau=M=>{for(const s of [-1,1])M.box(0,.004,s*.10,.34,.010,.016,0x4a4652,g9.metal);for(let i=-3;i<=3;i++)M.box(i*.052,.006,0,.012,.008,.26,0x4a4652,g9.metal)}
 const liquide=F13.liquide=(R9,A,B)=>{const nu=40,nv=12,P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=i/nu*tau,q=j/nv;P.push(q*sin(h),0,q*cos(h))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=j*(nu+1)+i,q=p+nu+1;I.push(p,q,p+1,p+1,q,q+1)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.boundingSphere=new T.Sphere(V(),1.2)
  const u={uTime:airs.uTime,uA:{value:new T.Color(A)},uB:{value:new T.Color(B)},uM:{value:0},uTour:{value:0},uFort:{value:0},uR:{value:R9},uSel:{value:new T.Vector4(0,0,0,0)},uJour:{value:1}},m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,
   vertexShader:`varying vec2 q;varying vec3 vW;uniform float uFort,uTour,uTime,uR;float haut(vec2 p){float r=length(p),h=atan(p.x,p.y+1e-5);return -.062*uFort*(1.-r*r)+.0042*(1.+uFort)*sin(h*3.+uTour*2.+uTime*2.6)*r*r+.0026*sin(h*5.-uTime*3.4)*r;}
    void main(){q=position.xz;vec4 w=modelMatrix*vec4(position.x*uR,haut(q),position.z*uR,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`varying vec2 q;varying vec3 vW;uniform float uFort,uTour,uTime,uR,uM,uJour;uniform vec3 uA,uB;uniform vec4 uSel;
    float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float haut(vec2 p){float r=length(p),h=atan(p.x,p.y+1e-5);vec2 z=rot(uTour*(1.15-.45*r)+r*2.2*uFort)*p;return -.062*uFort*(1.-r*r)+.0042*(1.+uFort)*sin(h*3.+uTour*2.+uTime*2.6)*r*r+.0026*sin(h*5.-uTime*3.4)*r+.0016*b9(z*7.+uTime*.25)+.0009*b9(z*19.-uTime*.4);}
    void main(){float r=length(q),e=.012;vec2 X=vec2(e,0.);vec3 n=normalize(vec3(-(haut(q+X)-haut(q-X))/(2.*e*uR),1.,-(haut(q+X.yx)-haut(q-X.yx))/(2.*e*uR))),v=normalize(cameraPosition-vW);
     vec2 z=rot(uTour*(1.15-.45*r)+r*(2.2+3.*uFort))*q;float s=b9(vec2(atan(z.x,z.y+1e-5)*1.6+r*5.,r*7.))*.6+b9(z*11.)*.4,m=clamp(uM+(s-.5)*.34*uM*(1.-uM)*4.,0.,1.);vec3 c=mix(uA,uB,m);c*=.86+.30*s;
     // Les yeux du bouillon : de petites perles dorées qui suivent le courant.
     vec2 g=z*8.5,k=floor(g),f=fract(g)-.5;float t=a9(k+3.),R=.16+.26*t,o=length(f-(vec2(a9(k+7.),a9(k+11.))-.5)*.34);float oeil=step(.52,t)*smoothstep(R,R-.05,o),bord=step(.52,t)*smoothstep(.055,.0,abs(o-R));c=mix(c,c*1.16+vec3(.05,.028,.0),oeil*.55*uM);c+=vec3(.26,.18,.07)*bord*.34*uM;
     float ec=smoothstep(.90,1.,r+.05*b9(vec2(atan(q.x,q.y+1e-5)*9.,uTime*.3)));c=mix(c,c*.62,smoothstep(.72,1.,r)*.55);c=mix(c,mix(c,vec3(1.,.94,.82),.42),ec*.5);
     // Ce que l'on sème reste à la surface, puis tourne avec elle.
     vec2 y=z*26.,i=floor(y),d=fract(y)-.5;float w=a9(i+17.);if(uSel.w>0.&&w<uSel.w*.42){float l=length(d-(vec2(a9(i+1.),a9(i+5.))-.5)*.5);c=mix(c,uSel.rgb,smoothstep(.30,.20,l));}
     vec3 L=normalize(vec3(.35,.82,-.42)),h=normalize(L+v);float sp=pow(max(dot(n,h),0.),90.)*.75+pow(max(dot(n,h),0.),14.)*.13,fr=pow(1.-max(dot(n,v),0.),4.);c=c*(.62+.46*max(dot(n,L),0.))*uJour+vec3(1.,.92,.78)*sp*uJour+vec3(.95,.72,.45)*fr*.22*uJour;gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`}),o=new T.Mesh(G,m);o.userData.scenery=true;o.u=u;return o}
 const X9=V(),Y9=V(),Z9=V(),m8=new T.Matrix4(),m9=new T.Matrix4(),q8=new T.Quaternion(),q9=new T.Quaternion(),MA=typeof mains27==='object'?mains27:null
 let scene=null;if(typeof tenir==='function'&&!R.software){const t0=tenir;tenir=(p,d)=>{t0(p,d);if(p===a&&scene)scene.poings(p,d)}}
 if(typeof figure==='object'&&figure.cible){const avant=figure.cible;figure.cible=p=>p===a&&scene&&!repas9.k&&scene.regard()||avant(p)}
 listeners.unshift(name=>{if(name!=='view'||!scene?.f||sheet)return;if(abs(camera.fov-scene.f)>.01){camera.fov=scene.f;camera.updateProjectionMatrix()}camera.updateMatrixWorld()})
 if(typeof mines==='object')Object.assign(mines.humeurs,{applique:{sh:.10,sf:.46,pb:.34,co:.05,bi:.75,la:-.16,av:.30,jo:.18},bee27:{sh:.55,pg:.18,pd:.18,pb:.12,m:.046,lh:.0135,lb:.004,la:-.34,av:.30,jo:.10},avale27:{sh:.40,pg:.62,pd:.62,pb:.40,la:-.36,av:.42,co:.10,jo:.50,m:.007,lh:.0045,lb:.0035},goute:{sh:.55,sf:-.1,sa:.55,pb:.2,la:-.22,av:.55,co:.15,m:.004},souffle13:{sh:.35,sf:-.2,av:1.05,m:.007,la:-.55,jo:.3},regal:{sh:.35,pg:.95,pd:.95,pb:.5,co:1,jo:1,la:.18},grimace:{sf:.5,sh:.2,sa:.6,pg:.5,pd:.9,pb:.7,la:.2,lh:.010,lb:.010,co:-.5,jo:.5}})
 const plans={entree:{c:[-.02,1.02,-.30],l:.98,h:.74,az:.16,el:.27,D:2.7},coupe:{c:[.46,1.07,-.38],l:.44,h:.60,az:-.24,el:.44,D:2.05},petrit:{c:[.42,1.12,-.36],l:.44,h:.66,az:-.08,el:.42,D:2.05},remue:{c:[-.60,1.300,-.34],l:.58,h:.850,az:.10,el:.37,D:2.5},sale:{c:[-.30,1.13,-.40],l:.52,h:.64,az:.08,el:.46,D:2.05},saute:{c:[-.44,1.18,-.36],l:.48,h:.80,az:.20,el:.27,D:2.3},dore:{c:[-.26,.66,-1.08],l:.70,h:.86,az:.76,el:.17,D:2.35},dresse:{c:[-.02,1.10,-.42],l:.42,h:.64,az:.05,el:.50,D:2.05},offre:{c:[0,1.22,-.26],l:.52,h:.64,az:.12,el:.16,D:2.15},carte:{c:[-.40,1.20,-.26],l:.60,h:.68,az:.12,el:.16,D:2.15}}
 F13.plans=plans
 const stations={coupe:[.34,.34],petrit:[.55,.12],remue:[-.66,.13],sale:[-.66,.13],saute:[-.60,.13],dore:[.12,-1.30],dresse:[-.10,.13],offre:[0,.12],entree:[.0,.12]}
 F13.scene=()=>scene
 F13.dresser=(J,{x:ox,z:oz,ry=0,r=roomNow,hote=null,c=0xa8323a}={})=>{
  if(!layered||R.software)return null
  const tenue=a.nippes?{...a.nippes}:null,change=typeof nippes==='object'&&a.outfit==='armure';if(change)nippes.mettre(a,{});MA?.prendre(a)
  const g=group(town,ox,0,oz);g.rotation.y=ry;g.userData.scenery=true;const cy=cos(ry),sy=sin(ry),ville=(x,z)=>[ox+x*cy+z*sy,oz-x*sy+z*cy],v1=V(),v2=V(),v3=V(),bati=(P,fn,o)=>{const M=metier9();fn(M);return M.build(P,{cast:false,...o})}
  const s=scene={g,t:0,d:1/60,station:'entree',f:49,cam:null,saute13:true,main:[0,1].map(()=>({la:false,cle:'',u:1,T:.3,arc:0,P:V(),D:V(0,0,-1),vers:V(),libre:true,paume:false,geste:'souple',coude:null,plie:.75,O:V(),Q:new T.Quaternion(),O0:V(),Q0:new T.Quaternion(),y:V(0,.45,.9).normalize()})),corps:{},regarde:[0,H,Z],choc:0,fumets:[]},H9=hypot
  bati(g,M=>F13.meuble(M,{c}),{cast:true});s.planche=group(g,PL[0],H,PL[1]);s.planche.rotation.y=.24;bati(s.planche,F13.planche,{cast:true})
  s.feu=group(g,AR.cx,AR.bas+.006,AR.z+.350);bati(s.feu,M=>F13.braises(M,44,.205,.50));flammes9(s.feu,0,.010,.02,.40,.8)
  s.marmite=group(g,PO[0],H,PO[1]);s.marmite.scale.setScalar(KM);bati(s.marmite,F13.marmite,{cast:true});s.soupe=liquide(R0-.012,mel(J.o.teinte,0xf3e6c4,.70),J.o.teinte);s.soupe.position.y=N0;s.marmite.add(s.soupe)
  s.flotte=null;s.cuil=group(g);bati(s.cuil,F13.cuillere,{cast:true});s.cuil.scale.setScalar(KO);s.cuil.position.set(PO[0]+.060,NP-.085,PO[1]+.050);s.cuil.quaternion.setFromUnitVectors(V(0,1,0),V(.46,.62,.12).normalize());s.cuilRange=[s.cuil.position.clone(),s.cuil.quaternion.clone()]
  s.lame=group(g);bati(s.lame,F13.couteau,{cast:true});s.lame.scale.setScalar(1.5);s.lame.position.set(PL[0]+.24,HB+.024,PL[1]+.03);s.lame.rotation.set(0,.30,PI/2);s.lameRange=[s.lame.position.clone(),s.lame.quaternion.clone()]
  const rangs={sel:-.185,poivre:-.045,miel:.105,herbes:.96,creme:.80};s.pots={};for(const k in J13){const z9=k==='herbes'||k==='creme'?Z+.262:Z+.236,q=group(g,rangs[k],H,z9);q.scale.setScalar(KO);bati(q,J13[k],{cast:true});s.pots[k]={g:q,x:rangs[k],z:z9,saut:0}}
  s.fumer=vapeur(g,PO[0],NP+.012,PO[1],RP*.80,.62,3);s.fumer2=vapeur(g,CE[0],H+.10,CE[1],.13,.46,8)
  const [lx,lz]=ville(.35,-2.35),[bx,bz]=ville(AR.cx,AR.z-.14);s.lampes=r.lights;r.lights=[...(r.lights||[]).filter(l=>r.k==='logis'&&H9(r.x+l[0]-ox,r.z+l[2]-oz)>1.7),  [lx-r.x,2.20,lz-r.z,r.k==='logis'?5.2:9.8],[bx-r.x,.42,bz-r.z,.70,true]]
  const tient=(i,x,y,z,D=null,{paume=false,doigts=null,geste=paume?'panse':'manche',coude=null,cle=geste,T:T9=.34,arc=.05,plie=.75,biais=0,roule=1.4}={})=>{const q=s.main[i];if(q.cle!==cle){if(q.la){q.O0.copy(q.O);q.Q0.copy(q.Q);q.u=0;q.T=T9;q.arc=arc}q.cle=cle}q.la=true;q.P.set(x,y,z);if(D)q.D.set(...D).normalize();q.paume=paume;q.libre=!doigts;if(doigts)q.vers.set(...doigts);q.geste=geste;q.coude=coude;q.plie=plie;q.biais=biais;q.roule=roule}
  const flanc=(x,z,r,y,h,cle,o={})=>tient(0,x-(r+.004)*cos(h),y,z-(r+.004)*sin(h),[cos(h),.08,sin(h)],{paume:true,geste:'panse',doigts:[sin(h),-.16,-cos(h)],cle,coude:[-.80,-.60,.16],...o}),aPot=(arc=.13)=>flanc(PO[0],PO[1],RP,H+.108*KM,.42,'marmite',{T:.40,arc})
  const repos=(i,x=s.ici+(i?.36:-.36),y=H+.002,z=Z+.205)=>tient(i,x,y,z,[0,-1,0],{paume:true,doigts:[i?-.22:.22,0,-1],geste:'pose',arc:.07})
  const pend=i=>tient(i,s.ici+(i?.53:-.53),.70+.006*sin(s.t*1.7+i),.10,[i?-1:1,-.05,.10],{paume:true,geste:'souple',doigts:[i?-.10:.10,-1,-.16],cle:'pend',coude:[i?.90:-.90,-.10,.42],arc:.02})
  const B9=V(),BD=V(),BH=V(),BN=V(),ou27=q=>{const m=a.fig?.masque,h=a.fig?.vif||a.face||a.head;h.updateWorldMatrix(true,false);{const y=(m?.my??-.14)-.42*(m?.e?.m||0);h.localToWorld(B9.set(0,y,(m?.S?.z?.(0,y)??-.249)-.008))}g.worldToLocal(B9);m8.copy(g.matrixWorld).invert().multiply(h.matrixWorld);BD.set(1,0,0).transformDirection(m8);BH.set(0,1,0).transformDirection(m8);BN.set(0,0,-1).transformDirection(m8);return B9}
  s.rhabiller=()=>{if(change)nippes.mettre(a,tenue)}
  const plan27=(E,W)=>{let m=0;for(const u of [0,.3,.6]){const x=mix(E.x,W.x,u),y=mix(E.y,W.y,u),z=mix(E.z,W.z,u);if(x>-1.02&&x<1.17&&z>Z-.36&&z<Z+.35)m=max(m,H+.064-y)}return m}
  s.poings=(p,d)=>{const L=p.mains27;if(!L)return;p.body.updateWorldMatrix(true,false);g.updateWorldMatrix(true,false);m9.copy(p.body.matrixWorld).invert().multiply(g.matrixWorld);m8.copy(m9).invert();q9.setFromRotationMatrix(m9)
   for(let i=0;i<2;i++){const q=s.main[i],m=p.hands[i],f=m.f;if(!q.la||m.perdu)continue;const A9=X9.copy(m.shoulder.position).applyMatrix4(m8),k9=q.coude,po=Y9.set(k9?k9[0]:f*.90,k9?k9[1]:-.34,k9?k9[2]:.20).transformDirection(m8)
    MA.chercher(A9,po,f,q,m9,plan27)
    if(q.u<1){if(!q.u)q.T=max(q.T,v1.subVectors(q.O,q.O0).length()/2.5);q.u=min(1,q.u+d/q.T);const e=ease(q.u);q.O.lerpVectors(q.O0,v1.copy(q.O),e);q.O.y+=q.arc*sin(PI*e);q8.copy(q.Q);q.Q.copy(q.Q0).slerp(q8,e);if(q.u<1)MA.delier(A9,po,f,q,m9,plan27,min(1,4*q.u,3*(1-q.u)))}
    {let h=0;const O=v2.copy(q.O);for(const [x,y,z,r9] of MA.points){if(y<-.12&&L[i].m.ferme)continue;v1.set(x*f,y,z).applyQuaternion(q.Q).add(O);if(v1.x>-.98&&v1.x<1.13&&v1.z>Z-.35&&v1.z<Z+.33)h=max(h,H+r9*.62-v1.y)}q.haut=lisse(q.haut||0,h>.30?0:h,h>(q.haut||0)?40:12);if(q.haut>.001)q.O.y+=q.haut}
    MA.poser(p,i,v1.copy(q.O).applyMatrix4(m9),q8.copy(q9).multiply(q.Q),q.pole?Y9.copy(q.pole).transformDirection(m9).toArray():q.coude,d);MA.plier(L[i].m,q.u<.52?'ouvre':q.mele||q.geste,1-exp(-d*(q.u<.52?13:19)))}}
  const pose=(A,B)=>{const L=a.mains27;if(L?.[0].V)A.copy(L[0].V);if(L?.[1].V)B.copy(L[1].V)},monde=(x,y,z,o=g)=>o.localToWorld(v1.set(x,y,z)),grain=(x,y,z,c,o={})=>{monde(x,y,z);repas9.miettes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.9,vy:.5+rand()*.6,vz:(rand()-.5)*.9,g:7.5,sol:H+.004,t:.0065+.004*rand(),plat:1,tourne:9,vie:.7,ton:c,...o})},bouffee=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){monde(x+(rand()-.5)*.20,y,z+(rand()-.5)*.16);repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.16,vy:.30+.25*rand(),vz:(rand()-.5)*.16,t:.030,croit:1.2,vie:1,...o})}},jeter=q=>{if(!q)return;q.removeFromParent();q.traverse(m=>m.geometry?.dispose())}
  const rai=new T.Raycaster(),ecran=new T.Vector2();s.sol=(X,Y,h=HB)=>{ecran.set(X/innerWidth*2-1,1-Y/innerHeight*2);camera.updateMatrixWorld();rai.setFromCamera(ecran,camera);const o=rai.ray.origin,w=rai.ray.direction;if(w.y>-.02)return null;const k=(h-o.y)/w.y;v1.copy(o).addScaledVector(w,k);g.worldToLocal(v1);return [v1.x,v1.z]}
  s.ecran=(x,y,z)=>{monde(x,y,z).project(camera);return [(v1.x+1)/2*innerWidth,(1-v1.y)/2*innerHeight]}
  s.aller=k=>{s.station=k;s.t0=s.t;for(const n in s.pots){const q=s.pots[n],p=q.g.position;q.but=null;if(k!=='sale'&&hypot(p.x-q.x,p.z-q.z)>.01){q.but=[q.x,q.z];q.t0=.12;q.de=[p.x,p.z];q.ya=q.yb??H;q.yb=H;q.va=0}}}
  const range=(o,R9)=>{o.visible=true;o.position.copy(R9[0]);o.quaternion.copy(R9[1])},outils=()=>{if(!s.prend?.lame)range(s.lame,s.lameRange);if(!s.prend?.cuil){range(s.cuil,s.cuilRange);s.cuil.visible=s.marmite.visible}}
  const BI=.40,biais27=(x,z)=>[cos(BI)*x-sin(BI)*z,sin(BI)*x+cos(BI)*z],droit27=(x,z)=>[PL[0]+cos(BI)*x+sin(BI)*z,PL[1]-sin(BI)*x+cos(BI)*z]
  s.legume=c=>{s.aller('coupe');s.prend={lame:1};outils();jeter(s.lit);const q=L13[c.k],bas=ventre(q);s.c=c;s.lg=q;s.bas=bas;s.lit=group(g,PL[0],HB+bas,PL[1]);s.lit.rotation.y=BI;s.tr=[];for(let i=0;i<c.B.length-1;i++)couperEn(c.B[i],c.B[i+1])
   s.marques=group(s.lit);c.guides.forEach((o,i)=>{const n=26,P=[];for(let k=0;k<=n;k++){const h=mix(-1.95,1.95,k/n),R9=rayon(q,o.u,h)+.0022;P.push([0,R9*cos(h),R9*sin(h)])}const m=group(s.marques,(.5-o.u)*q.L,axeDe(q,o.u,bas),0);bati(m,M=>M.strand(P,()=>.0021,0xfffdf2,g9.lueur,4,{glow:-.72}));o.m=m})
   s.lit.position.y+=.26;s.chute=.26;s.lit.scale.setScalar(.8)}
  const couperEn=(u0,u1)=>{const q=s.lg,x0=(.5-(u0+u1)/2)*q.L,o=group(s.lit,x0,-s.bas,0),m=bati(o,M=>morceau(M,q,u0,u1,x0),{cast:true});m.position.y=s.bas;let r9=0;for(let i=0;i<=8;i++){const u=mix(u0,u1,i/8);r9=max(r9,rayon(q,u,PI)-axeDe(q,u,s.bas))}const e={g:o,u0,u1,x0,x:0,bx:0,a:0,ba:0,s:0,y:0,by:Math.min(0,r9-s.bas)};s.tr.push(e);s.tr.sort((i,j)=>i.u0-j.u0);return e}
  s.surLegume=(X,Y)=>{if(!s.lit)return null;const p=s.sol(X,Y,HB+s.bas*1.1);if(!p||abs(p[1]-PL[1])>.42)return null;const [x]=biais27(p[0]-PL[0],p[1]-PL[1]);return .5-x/s.lg.L}
  s.tranche=(u,e)=>{const i=s.tr.findIndex(o=>u>o.u0+.012&&u<o.u1-.012);if(i<0)return;const o=s.tr[i],ax=o.x,aa=o.a;s.tr.splice(i,1);jeter(o.g);const p=couperEn(o.u0,u),q=couperEn(u,o.u1);p.x=q.x=ax;p.a=q.a=aa;p.y=q.y=o.y;p.s=q.s=1;ranger();s.choc=1;for(let k=0;k<5;k++)grain(PL[0]+(.5-u)*s.lg.L*cos(BI),HB+.05,PL[1]-(.5-u)*s.lg.L*sin(BI),'#'+tmpColor.setHex(k%2?s.lg.peau(u,k):s.lg.face(.7,k,u)).getHexString(),{sol:HB+.004})}
  const ranger=()=>{const n=s.tr.length,L=s.lg.L,lot=s.lg.lot;let cum=0;const libre=s.tr.map(o=>o.u1-o.u0<(lot?.13:.34));s.tr.forEach((o,i)=>{const fin=libre[i]&&s.tr.slice(0,i).every((_,k)=>libre[k]);o.bx=lot?(o.u0*lot%1<.02?.010:-.010)*(o.u1-o.u0<.19?1:0):-((n-1)/2-i)*-.0+((n-1)/2-i)*.007+(fin?.012*(n-i)/n:0);o.ba=lot?(o.u1-o.u0<.19?(o.u0*lot%1<.02?-.45:.45):0):fin?-(.36+.10*bruit(i,n)):0;cum+=o.bx})}
  s.verse=vers=>{s.vol={t:0,vers,L:s.tr.map((o,i)=>{o.g.getWorldPosition(v1);g.worldToLocal(v1);const p=v1.clone();o.g.updateMatrix();const m=o.g;g.attach(m);const h=i*2.4,R9=(vers==='marmite'?.17:.105)*sqrt((i+.5)/s.tr.length);return {m,p,t0:i*.045,d:[(vers==='marmite'?PO[0]:CE[0]+.02)+R9*sin(h),vers==='marmite'?NP:H+.080+.016*(i%3),(vers==='marmite'?PO[1]:CE[1]+.02)+R9*cos(h)],q:m.quaternion.clone(),h}})};s.tr=[];s.marques?.removeFromParent();if(vers==='jatte')s.poserJatte()}
  s.poserJatte=()=>{if(s.jat)return;s.jat=group(g,CE[0]+.02,H,CE[1]+.02);bati(s.jat,F13.jatte,{cast:true});s.jat.scale.setScalar(.01);s.jat.but=KE}
  const flotter=()=>{if(s.flotte)return;const L=J.o.brins,P=[],M=metier9(),r=dice(31);let n=0;s.fl=[];for(let i=0;i<19;i++){const de=M.n,c=L[i%L.length],z=r(.017,.026);if(i%3===2)M.box(0,0,0,z*1.35,z*.85,z*1.25,c,g9.email,{soft:.5});else if(i%3)for(const [p,k] of [[1,c],[.45,mel(c,0xffe9a8,.6)]])M.lathe(0,p<1?.0062:0,0,p<1?[[z*p,0],[0,.0008]]:[[z*.9,-.0055],[z*1.06,0],[z*.9,.0058],[0,.006]],k,g9.email,12);else M.nappe((u,v)=>[(u-.5)*z*2.6,.003+.005*sin(u*7),(v-.5)*z*.62],7,2,mel(c,0xf4f8d8,.4),g9.email,{double:true});const h=i*2.4;s.fl.push({de,a:M.n,r:.028+.158*sqrt((i+.6)/19),h,s:r(tau),k:r(.6,1.2),b:r(tau)})}s.flotte=M.build(s.marmite,{cast:false});s.flotte.frustumCulled=false;const G=s.flotte.geometry;s.P0=G.attributes.position.array.slice();s.N0=G.attributes.normal.array.slice();s.flotte.visible=false}
  const plouf=(n,v=1.4,c=null,X=PO[0],Zz=PO[1],h0=NP)=>{const c9=c||'#'+tmpColor.copy(s.soupe.u.uA.value).lerp(s.soupe.u.uB.value,s.soupe.u.uM.value).getHexString();for(let i=0;i<n;i++){const h=rand()*tau;grain(X+.14*sin(h),h0+.02,Zz+.14*cos(h),c9,{vx:sin(h)*.5*v*rand(),vy:v*(.6+.7*rand()),vz:cos(h)*.5*v*rand(),g:8.5,sol:h0-.01,t:.010,tourne:4,vie:.8})}}
  s.remuer=()=>{s.aller('remue');s.prend={cuil:1};outils();jeter(s.lit);s.lit=null;flotter();s.flotte.visible=true}
  s.dansMarmite=(X,Y)=>{const p=s.sol(X,Y,NP);return p&&[(p[0]-PO[0])/KM,(p[1]-PO[1])/KM]}
  s.eclabousse=()=>{plouf(10,1.9);s.choc=.6};s.note=k=>{s.soupe.u.uM.but=k;if(rand()<.6)plouf(2,.8)}
  s.goutter=(L,dans)=>{s.aller('sale');s.prend={cuil:1};outils();s.dans=dans;if(dans==='marmite'){flotter();s.flotte.visible=true}else if(dans==='jatte')s.poserJatte();else if(dans==='plat'){poserPlat(CE[0]+.01,H,CE[1]+.02,.95);s.cuire(0)}const D9=s.ou={...lieux27[dans]};D9.moi=D9.gout
   s.depuis=dans==='marmite'?[s.cuil.position.clone(),s.cuil.quaternion.clone()]:null;if(!s.depuis){const [X,Zz,h]=cible(),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(.46,1,.10).normalize());s.depuis=[V(X+.03,h-.02,Zz+.02),q]}
   s.sel={L,t:0,k:null,n:0};L.forEach((k,i)=>{const q=s.pots[k];q.but=[D9.x0+.145*i,D9.z];q.t0=.25+i*.13;q.de=[q.g.position.x,q.g.position.z];q.ya=q.yb??H;q.yb=D9.y;q.va=0})
   if(!s.gorgee){s.gorgee=bati(s.cuil,M=>M.ball(.0050,0,0,.0078,.0400,.0275,J.o.teinte,g9.email,18));s.gorgee.visible=false}}
  const lieux27={marmite:{gout:-.66,prend:-.44,seme:-.74,cam:-.46,main:1,x0:-.195,z:Z-.05,y:H,calme:'pot'},poele:{gout:-.50,prend:-.22,seme:-.72,cam:-.34,main:1,x0:-.04,z:Z+.01,y:H,calme:'pend'},pate:{gout:.50,prend:.34,seme:.68,cam:.32,main:0,x0:-.21,z:Z+.02,y:H,calme:'pend'},jatte:{gout:.02,prend:.24,seme:-.16,cam:.16,main:1,x0:.36,z:Z-.02,y:HB,calme:'jatte'},plat:{gout:.02,prend:.24,seme:-.16,cam:.16,main:1,x0:.36,z:Z-.02,y:HB,calme:'pend'}}
  s.surPot=(X,Y)=>{let best=null,e=1;for(const k of s.sel?.L||[]){const q=s.pots[k].g.position,p=s.ecran(q.x,q.y+.05,q.z),o=s.ecran(q.x+.07,q.y+.05,q.z),l=H9(p[0]-X,p[1]-Y)/max(34,H9(o[0]-p[0],o[1]-p[1])*1.25);if(l<e){e=l;best=k}}return best}
  const saveurs={sel:0xffffff,poivre:0x2a2220,miel:0xf2a82a,herbes:0x4f8a3a,creme:0xfff6e2};s.choisir=k=>{s.sel.k=k;s.sel.tk=s.t;for(const o of s.sel.L)if(o!==k){const q=s.pots[o];q.va=0;q.t0=s.t-s.t0+.10;q.de=[q.g.position.x,q.g.position.z];q.but=[q.x,q.z];q.ya=q.yb??H;q.yb=H}s.pots[k].saut=1}
  s.semer=(n,x,v)=>{const q=s.sel;q.n=n;q.x=x;q.v=v;const c=saveurs[q.k];if(v>.05){const gros=q.k==='miel'||q.k==='creme';for(let i=0;i<(gros?1:3);i++)if(rand()<.75){const [X,Zz,h]=cible();grain(X+x*.06+(rand()-.5)*.05,h+.20,Zz+(rand()-.5)*.05,c,{vx:(rand()-.5)*.14,vy:-.1,vz:(rand()-.5)*.14,g:5,sol:h+.002,t:gros?.011:.0056,tourne:3,vie:.6})}}const u=(s.dans==='marmite'?s.soupe:s.jus13)?.u;if(u){tmpColor.setHex(c);u.uSel.value.set(tmpColor.r,tmpColor.g,tmpColor.b,n*.8)}}
  const cible=()=>({marmite:[PO[0],PO[1],NP],poele:[PO[0]+.02,PO[1],H+.105],pate:[PL[0],PL[1],HB+.095],jatte:[CE[0]+.02,CE[1]+.02,H+.075],plat:[CE[0]+.02,CE[1]+.02,H+.085]})[s.dans]||[PO[0],PO[1],NP]
  s.reaction=(k,bon)=>{s.sel.fin=s.t;s.sel.bon=bon;s.depuis=s.ou.calme==='pot'?[s.cuilRange[0].clone(),s.cuilRange[1].clone()]:s.depuis;if(!bon&&k==='poivre'){s.eternue=s.t;bouffee(-.30,1.45,-.34,5,{t:.02})}}
  s.petrir=p=>{s.aller('petrit');s.prend={};outils();jeter(s.lit);s.lit=null;s.pt=p;const M=metier9(),nu=34,nv=20;s.lame.visible=false;M.nappe((u,v)=>{const h=u*tau,k=v*PI/2*1.0;return [sin(h)*cos(k),sin(k),cos(h)*cos(k)]},nu,nv,p.ton,g9.mat,{tour:true,pole2:[0,1,0],sens:1,double:false});s.pate=group(g,PL[0],HB,PL[1]-.01);s.pate.scale.setScalar(KD);s.pate.m=M.build(s.pate,{cast:true});s.pate.m.frustumCulled=false;s.pate.nu=nu;s.pate.nv=nv;s.pate.P0=s.pate.m.geometry.attributes.position.array.slice();s.pate.K0=s.pate.m.geometry.attributes.color.array.slice();s.chute=.22;bati(s.pate,M=>{const r=dice(12);for(let i=0;i<70;i++){const h=i*2.4,q=.23*sqrt((i+.5)/70);M.box(q*sin(h)*1.05,.0008,q*cos(h)*.66,r(.004,.014),.0010,r(.004,.014),0xfffcf2,g9.mat,{ry:r(3),skip:'u'})}});modeler(true)}
  s.surPate=(X,Y)=>{const p=s.sol(X,Y,HB+.045*KD);return p&&[(p[0]-PL[0])/KD,(p[1]-PL[1]+.01)/KD]}
  const modeler=premier=>{const p=s.pt,o=s.pate,G=o.m.geometry,A=G.attributes.position,N=G.attributes.normal,P=A.array,P0=o.P0,w=o.nu+1,R9=.142*p.gros,Hh=.092*p.gros,e=p.e,ex=1+.20*e+.05*p.w,hy=1-.34*e-.07*p.w
   for(let i=0;i<P.length;i+=3){const x=P0[i],y=P0[i+1],z=P0[i+2];let X=x*R9*ex,Y=pow(y,.86)*Hh*hy,Zz=z*R9*ex*(1-.10*e);let b=0;for(const l of p.L){if(l.v<.02)continue;const d=hypot(x-sin(l.h+p.a)*l.r,z-cos(l.h+p.a)*l.r);b+=l.v*exp(-d*d/.050)}Y+=b*.021*(y>.02?1:0);X+=x*b*.010;Zz+=z*b*.010
    for(const c of [-1,1]){const dx=X-(p.x+c*.043),dz=Zz-p.z,q=(dx*dx+dz*dz*1.4)/.0042,k=e*exp(-q);Y=Y*(1-.62*k)+e*.016*exp(-3*(sqrt(q)-1.7)**2)*(y>.08?1:0)}X+=p.tx*y*y;Zz+=p.tz*y*y;P[i]=X;P[i+1]=max(0,Y);P[i+2]=Zz}
   for(let j=0;j<=o.nv;j++)for(let i=0;i<=o.nu;i++){const k=(j*w+i)*3,i0=(j*w+(i?i-1:o.nu-1))*3,i1=(j*w+(i<o.nu?i+1:1))*3,j0=(max(0,j-1)*w+i)*3,j1=(min(o.nv,j+1)*w+i)*3,ux=P[i1]-P[i0],uy=P[i1+1]-P[i0+1],uz=P[i1+2]-P[i0+2],vx=P[j1]-P[j0],vy=P[j1+1]-P[j0+1],vz=P[j1+2]-P[j0+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=hypot(nx,ny,nz);if(l<1e-9||j===o.nv){nx=0;ny=1;nz=0}else{nx/=l;ny/=l;nz/=l}N.array[k]=nx;N.array[k+1]=ny;N.array[k+2]=nz}
   A.needsUpdate=N.needsUpdate=true}
  s.farine=(n=5)=>{for(let i=0;i<n;i++){monde(PL[0]+(rand()-.5)*.26,HB+.02,PL[1]+(rand()-.5)*.18);repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.5,vy:.16+.2*rand(),vz:(rand()-.5)*.5,t:.026,croit:1.4,vie:.75})}}
  s.paton=()=>{s.pate.part=s.t}
  s.poeler=genre=>{s.aller('saute');s.prend={};outils();jeter(s.lit);s.lit=null;s.marmite.visible=false;s.cuil.visible=false;if(s.fumer)s.fumer.visible=false;s.poe=group(g,PO[0],H+.05,PO[1]);s.poe.scale.setScalar(KS);s.poe.rotation.order='YXZ';bati(s.poe,F13.poele,{cast:true});s.feu2=group(g,PO[0],H-.002,PO[1]);bati(s.feu2,M=>{M.disc(0,.0045,0,RP+.008,0x1c1210,g9.mat,34);F13.braises(M,34,.235)});s.flam2=[];for(let i=0;i<9;i++){const h=i*tau/9+.2,q=.268+.008*sin(i*5);s.flam2.push(flammes9(s.feu2,q*sin(h),.002,q*cos(h),mix(.115,.175,.5+.5*cos(h))+.020*bruit(i,3),1.9+i*.77,0))}s.genre=genre
   if(genre==='galette'){s.saut=group(g);s.saut.scale.setScalar(KS);s.saut.m=galette(s.saut,J.o.teinte,J.k==='omelette'?.45:1);s.saut.cuit=[0,0];s.tourne=0}
   else{s.saut=group(g);s.vifs=[];const n=genre==='graines'?30:4;for(let i=0;i<n;i++){const o=group(s.saut),h=i*2.4+.4,q=(genre==='graines'?.112:.078)*sqrt((i+.5)/n);bati(o,M=>genre==='graines'?(M.ball(0,0,0,.0078,.0048,.0145,0x3a3028,g9.email,9),M.box(0,.0044,0,.0020,.0016,.020,0xf0e6cc,g9.mat)):M.at(0,0,0,0,()=>morceau(M,{...L13.miche,L:.022,r:()=>.050,sec:k=>1/max(abs(cos(k))**.7,abs(sin(k))**.7,.72)},0,1,0),{rz:PI/2}),{cast:genre!=='graines'});o.scale.setScalar(KS);s.vifs.push({g:o,x:q*sin(h)*KS,z:q*cos(h)*KS,h:rand()*6,k:.8+.45*rand(),w:(rand()-.5)*14,v:(rand()-.5)*10})}}}
  s.retombe=force=>{const p=s.poe.position;s.tourne=(s.tourne||0)+(force>.88?3:force>.28?1:0);bouffee(p.x,p.y+.03,p.z,5,{t:.026,vie:.8});s.choc=.7;for(let i=0;i<4;i++)grain(p.x+(rand()-.5)*.2,p.y+.03,p.z+(rand()-.5)*.2,0xffd98a,{vy:.7+rand()*.5,sol:H})}
  s.enfourner=()=>{s.aller('dore');s.prend={};outils();jeter(s.lit);s.lit=null;if(s.jat)s.jat.but=0;jeter(s.pate);s.pate=null;poserPlat(AR.cx,AR.bas+.010,AR.z-.16,.93);s.four={t:0,k:0};s.plat.tole=bati(s.plat,F13.plateau);s.saute13=true}
  const poserPlat=(x,y,z,k=1)=>{if(!s.plat){s.plat=group(g,x,y,z);const M=metier9();J.o.table(M);s.plat.m=M.build(s.plat,{cast:true});s.plat.K0=s.plat.m.geometry.attributes.color.array.slice();s.plat.m.position.y=.012}s.plat.visible=true;s.plat.position.set(x,y,z);s.plat.scale.setScalar(k*KP)}
  s.cuire=n=>{if(!s.plat)return;const G=s.plat.m.geometry.attributes.color,K=s.plat.K0,A=G.array,cru=clamp(1-n/.74),br=clamp((n-.80)/.34);for(let i=0;i<K.length;i+=3){const R9=K[i],V9=K[i+1],B9=K[i+2],chaud=clamp((R9-B9)*3.2);A[i]=mix(mix(R9,.90,cru*chaud*.72),R9*.20,br*chaud);A[i+1]=mix(mix(V9,.76,cru*chaud*.72),V9*.12,br*chaud);A[i+2]=mix(mix(B9,.52,cru*chaud*.72),B9*.10,br*chaud)}G.needsUpdate=true}
  s.defourner=()=>{s.four.sort=s.t;for(let i=0;i<8;i++)bouffee(AR.cx+(rand()-.5)*.3,AR.bas+.20,AR.z-.16,1,{vy:.5+.3*rand(),t:.045})}
  s.garnir=()=>{s.aller('dresse');s.prend={};outils();jeter(s.lit);s.lit=null;if(s.jat)s.jat.but=0;if(s.saut)s.saut.visible=false;jeter(s.pate);s.pate=null;const con=s.con=J.o.bol?C13.ecuelle:J.o.verse?C13[J.o.verse]:null;s.bol=!!con
   if(con){s.ecuelle=group(g,CE[0],H,CE[1]);s.ecuelle.scale.setScalar(con.e);bati(s.ecuelle,con.faire,{cast:true});s.jus=liquide(.05,J.o.teinte,J.o.teinte);s.jus.u.uM.value=1;s.ecuelle.add(s.jus);s.jus.visible=false;s.trait=bati(s.ecuelle,M=>{const y=con.y1,q=con.R(y);M.lathe(0,y,0,[[q-.0004,-.0014],[q-.0026,0],[q-.0004,.0014]],0xffcf5a,g9.lueur,40,{glow:-1.1})});s.louche=group(g);s.louche.scale.setScalar(KC);bati(s.louche,F13.louche,{cast:true});s.plein=liquide(.056,J.o.teinte,J.o.teinte);s.plein.u.uM.value=1;s.plein.position.y=-.006;s.louche.add(s.plein);s.filet=bati(g,M=>M.cyl(0,0,0,.015,.021,1,J.o.teinte,g9.email,10,{open:true}));s.filet.visible=false;s.niveau=0;s.pente=0}
   else{const p=v3.set(CE[0],1.05,CE[1]+.20).clone();
    poserPlat(p.x,p.y,p.z,1);if(s.plat.tole)s.plat.tole.visible=false;s.arrive={de:p,t:s.t};s.cuire(.74)}
   s.touches=group(g,CE[0],0,CE[1]);s.tl=[];if(s.four){s.saute13=true;s.four=null}}
  s.verser=(n,go)=>{s.niveau=n;s.va13=go}
  s.dessus=(x,z)=>{if(s.bol)return H+mix(s.con.y0,s.con.y1,min(1.06,s.niveau))*s.con.e+.002;rai.set(monde(CE[0]+x,H+.6,CE[1]+z).clone(),v2.set(0,-1,0));const o=rai.intersectObject(s.plat.m,false)[0];return o?g.worldToLocal(v1.copy(o.point)).y+.001:H+.02}
  s.surAssiette=(X,Y)=>{const p=s.sol(X,Y,H+(s.bol?s.con.y1*s.con.e:.075*KP));return p&&[p[0]-CE[0],p[1]-CE[1]]};s.bord=()=>s.bol?s.con.R(mix(s.con.y0,s.con.y1,min(1.06,s.niveau)))*s.con.e-.022:.128*KP
  s.enMain=k=>{jeter(s.brin);s.brin=k?group(g):null;if(!k)return;s.brin.k=k;s.brin.scale.setScalar(k==='fanion'?KT*.92:KT);bati(s.brin,k==='fanion'?F13.fanion:T13[k].faire,{cast:true});s.vise=[.02,-.02]}
  s.viser=(x,z)=>{s.vise=[x,z]}
  s.lacher=(x,z)=>{const o=s.brin;if(!o)return;s.brin=null;s.tl.push({g:o,x,z,t:0,y0:o.position.y,k:o.k,h:rand()*6,b:s.dessus(x,z)});o.k==='sucre'&&bouffee(CE[0]+x,H+.13,CE[1]+z,3,{vy:-.05,t:.018})}
  s.presenter=()=>{s.aller('offre');s.prend={};s.planche.visible=true;for(const o of [s.louche,s.filet,s.brin])if(o)o.visible=false;if(s.trait)s.trait.visible=false;s.fier=group(g,CE[0],H,CE[1]);for(const o of [s.ecuelle,s.plat])if(o&&o.visible)s.fier.attach(o);s.fier.attach(s.touches)}
  s.gouterFinal=()=>{s.mange=s.t}
  const pulse13=(u,a9,l)=>ease(clamp((u-a9)/l))*(1-ease(clamp((u-a9-l*1.6)/l))),lisse=(o,but,k)=>o+(but-o)*(1-exp(-k*s.d)),V3=(q,x,y,z)=>q.position.set(x,y,z),dresse=(o,x,y,z,X,Y,Zz)=>{o.position.set(x,y,z);v1.set(X-x,Y-y,Zz-z).normalize();o.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}
  s.regard=()=>{const q=s.regarde;if(!q)return null;const w=g.localToWorld(X9.set(...q));return [w.x,w.y,w.z]}
  s.pas=d=>{s.d=d;s.t+=d;g.updateWorldMatrix(true,false);const st=s.station,te=s.t-(s.t0||0),[px,pz]=st==='sale'&&s.ou?[s.ou.moi,.13]:st==='dore'&&s.four?.moi?s.four.moi:st==='petrit'&&s.pt?[stations.petrit[0]+clamp(s.pt.x*KD*.7,-.13,.13),.12]:st==='coupe'&&s.c?[stations.coupe[0]-.55*(s.c.u-.5),stations.coupe[1]]:stations[st]||stations.entree,[X,Zz]=ville(px,pz),w=toWorld(X,Zz),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz),v=min(L,d*(1.1+L*3.4)),net=s.saute13;if(net){s.saute13=false;s.cam=null;a.x=w.x;a.z=w.z;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.();for(const q of s.main){q.la=false;q.cle=''}}else if(L>.002){a.x+=dx/L*v;a.z+=dz/L*v;v1.set(dx/L*v,0,dz/L*v).applyAxisAngle(HAUT,-(gateAngle+ry));for(const q of s.main)if(q.u<1){q.O0.x+=v1.x;q.O0.z+=v1.z}}a.prevX=a.x;a.prevZ=a.z;a.v=0;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)
   const biais={coupe:-.36,petrit:.04,remue:-.13,sale:-.10,dresse:0,dore:1.62,offre:-.06}[st]||0;a.h+=angleDiff(gateAngle+ry+biais,a.h)*(net?1:min(1,d*7));a.body.updateWorldMatrix(true,false);s.choc=max(0,s.choc-d*5);s.ici=px;let mine='sourire';s.regarde=null
   const corps={rx:-.12,ry:0,tx:-.10,ty:0,rz:0,py:0,px:0,pz:0,bas:0,tz:0};if(s.chute>0){s.chute=max(0,s.chute-d*1.5);const o=s.lit||s.pate;if(o){const k=s.chute/.26;o.position.y=HB+(s.lit?s.bas:0)+s.chute*s.chute*4;o.scale.setScalar(1-.2*k);if(!s.chute){s.choc=.5;foley(300,140,.05,.12);if(s.pate)s.farine(7)}}}
   for(const k in s.pots){const q=s.pots[k];if(q.but){const u=clamp((te-q.t0)/.42);if(u>0){q.g.position.set(mix(q.de[0],q.but[0],ease(u)),mix(q.ya??H,q.yb??H,ease(u))+.10*sin(PI*u),mix(q.de[1],q.but[1],ease(u)));q.g.rotation.z=.16*sin(u*PI*2);if(u>=1&&q.va<1){q.va=1;tone(330+90*rand(),260,.03,'triangle',.03);q.but=null;q.g.rotation.z=0}}}q.saut=max(0,q.saut-d*2.2);if(q.saut>0)q.g.position.y=(q.yb??H)+.05*sin(PI*(1-q.saut))}
   if(s.jat){const o=s.jat,k=lisse(o.scale.x,o.but||.001,9);o.scale.setScalar(max(.001,k));o.visible=k>.02}
   if(st==='coupe'&&s.c&&s.lit){const c=s.c,q=s.lg,lx=(.5-c.u)*q.L,k=c.p>0?(c.p<.20?-.35*ease(c.p/.20):c.p<.44?mix(-.35,1,pow((c.p-.20)/.24,1.45)):c.p<.62?1:1-ease((c.p-.62)/.38)):0,bas9=max(0,k),haut=dessusDe(q,clamp(c.u),s.bas)+.020,y=HB+mix(haut,.002,bas9)+(k<0?-k*.05:0)+.005*sin(s.t*7)*(k?0:1),lz=.030-.050*bas9+(k<0?-k*.03:0),[x,z9]=droit27(lx,lz);s.lame.visible=true;s.lame.position.set(x,y,z9);s.lame.rotation.set((.04+clamp((haut-.15)*1.6,0,.34))*(1-bas9),BI,0,'YXZ');s.lame.updateMatrix();if(!s.vol){(s.lameP??=new T.Vector3()).copy(s.lame.position);(s.lameQ??=new T.Quaternion()).copy(s.lame.quaternion)}v3.set(0,.044,.142).applyMatrix4(s.lame.matrix);v2.set(0,.02,-1).applyQuaternion(s.lame.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'lame',geste:'couteau',doigts:[-cos(BI),0,sin(BI)],biais:.56,roule:.70,coude:[.55,-.70,.35]})
    const libre=c.u<1.02?clamp(c.u+(q.lot?.24:.33),.30,.95):.95;s.recul=lisse(s.recul??libre,libre,9);const [gx,gz]=droit27((.5-s.recul)*q.L-.012,.020),gr=dessusDe(q,s.recul,s.bas);s.vol?repos(0):tient(0,gx,HB+gr+.004,gz,[.30,-1,-.12],{paume:true,geste:'griffe',doigts:[.86,-.34,-.42],cle:'legume',coude:[-.90,-.30,.18]})
    corps.rx=-.10-.03*bas9;corps.tx=-.18;corps.rz=.020;corps.ry=-.03;corps.ty=.10+.05*(x-PL[0])*2;corps.py=-.014*bas9;s.regarde=[x,HB+.02,PL[1]];mine='applique'
    for(const o of s.tr){o.x+=(o.bx-o.x)*min(1,d*11);o.a+=(o.ba-o.a)*min(1,d*9);o.s=max(0,o.s-d*4);o.y+=(o.by-o.y)*min(1,d*14);o.g.position.set(o.x0+o.x,-s.bas+o.y+.010*sin(PI*o.s),0);o.g.rotation.set(0,.5*o.a*.3,o.a)}
    for(const o of c.guides)if(o.m){const e=abs(o.u-c.u)*(c.guides.length+1);o.m.visible=!o.fait;o.m.scale.set(1,1+.10*clamp(1-e)+.02*sin(s.t*5),1+.10*clamp(1-e)+.02*sin(s.t*5))}}
   {const tenu=st==='coupe'&&s.c&&s.lit&&!s.vol,k=s.lameU=clamp((s.lameU??-1)+(tenu?d/.17:-d/.17),-1,1),u=ease(max(0,k));if(s.lameP&&s.lame.visible&&u<1&&(tenu||u>0)){s.lame.position.lerpVectors(s.lameRange[0],s.lameP,u);s.lame.position.y+=.05*sin(PI*u);s.lame.quaternion.copy(s.lameRange[1]).slerp(s.lameQ,u)}else if(!tenu&&s.vol)range(s.lame,s.lameRange)}
   if(s.vol){const o=s.vol;o.t+=d;let n=0;for(const e of o.L){const u=clamp((o.t-e.t0)/.52);if(u<=0){n++;continue}if(u>=1){if(!e.fini){e.fini=true;if(o.vers==='marmite'){e.m.visible=false;plouf(4,1.5);foley(520+200*rand(),300,.07,.08);flotter();s.flotte.visible=true}else{e.m.position.set(...e.d);foley(500,300,.03,.07)}}continue}n++;e.m.position.set(mix(e.p.x,e.d[0],u),mix(e.p.y,e.d[1],u)+(o.vers==='marmite'?.42:.24)*4*u*(1-u),mix(e.p.z,e.d[2],u));e.m.rotation.set(e.h+u*7,u*4,u*9);if(o.vers==='jatte')e.m.scale.setScalar(mix(1,.72,u))}
    if(!n&&!o.fini){o.fini=true;if(o.vers==='jatte'){s.jat.scale.setScalar(1);s.jat.updateWorldMatrix(true,false);for(const e of o.L)s.jat.attach(e.m)}else for(const e of o.L)jeter(e.m)}if(o.fini&&o.t>1.2)s.vol=null;else{
     const u=o.t<.16?1-ease(o.t/.16):ease(clamp((o.t-.22)/.35))*.62;for(const c of [0,1])tient(c,PL[0]+(c?.27:-.27),HB+.004+.16*u,PL[1]+.12,[0,-1,-.05],{paume:true,geste:o.t<.30?'appui':'ouvre',doigts:[c?-.28:.28,.10*u,-1],cle:'tape',T:.12,arc:.03});corps.py=-.02*(1-u);corps.rx=-.10;s.regarde=o.vers==='marmite'?[PO[0],NP+.2,PO[1]]:[CE[0],H+.2,CE[1]];mine='rire'}}
   {const R9=J.r,u=s.soupe.u,fort=st==='remue'&&R9?clamp(R9.w/6.4):0;u.uFort.value=lisse(u.uFort.value,fort,3);u.uTour.value=J.tour||0;u.uM.value=lisse(u.uM.value,u.uM.but??0,1.6);if(s.fumer){s.fumer.material.uniforms.uT.value.w=lisse(s.fumer.material.uniforms.uT.value.w,s.marmite.visible&&(st==='remue'||s.dans==='marmite'||J.pas.includes('remue')&&st!=='coupe')?1:.10,1.5)}
    if(s.flotte?.visible){const A=s.flotte.geometry.attributes,P=A.position.array,N=A.normal.array,f=u.uFort.value;for(const o of s.fl){const h=o.h+(J.tour||0)*(1.10-2.6*o.r)*o.k,q=o.r*(1+.05*sin(s.t*1.3+o.b)),ca=cos(o.s+(J.tour||0)*.9*o.k),sa=sin(o.s+(J.tour||0)*.9*o.k),bx=q*sin(h),bz=q*cos(h),rr=q/RP,y=NP-H-.062*f*(1-rr*rr)+.004*sin(s.t*2.4+o.b),pn=.28*sin(s.t*1.7+o.b);for(let i=o.de;i<o.a;i++){const k=i*3,x=s.P0[k],yy=s.P0[k+1],z=s.P0[k+2],Yy=yy+x*pn*.4,nx=s.N0[k],nz=s.N0[k+2];P[k]=bx+x*ca+z*sa;P[k+1]=y+Yy;P[k+2]=bz-x*sa+z*ca;N[k]=nx*ca+nz*sa;N[k+1]=s.N0[k+1];N[k+2]=-nx*sa+nz*ca}}A.position.needsUpdate=A.normal.needsUpdate=true}
    if(s.marmite.visible&&s.flotte?.visible&&rand()<d*5){const h=rand()*tau,q=rand()*.17;grain(PO[0]+q*sin(h),NP-.004,PO[1]+q*cos(h),'#'+tmpColor.copy(u.uA.value).lerp(u.uB.value,u.uM.value).getHexString(),{vx:0,vy:.34,vz:0,g:3.2,sol:NP-.012,t:.012,tourne:0,vie:.3});if(rand()<.4&&st!=='coupe')tone(300+240*rand(),520+300*rand(),.04,'sine',.012)}}
   const enPot=(h,q)=>[PO[0]+q*sin(h),NP-.050,PO[1]+q*cos(h)]
   if(st==='remue'){
    const R9=J.r||{w:0},h=J.tour||0,fort=clamp((R9.w||0)/6);s.elan=lisse(s.elan||0,fort,3.4);s.q9=lisse(s.q9??.084*KM,mix(.040,.090,clamp(((R9.q9??.118)-.055)/.105))*KM,10);const qx=s.q9*sin(h),qz=s.q9*cos(h),x=PO[0]+qx,y=NP-.062*KM,z=PO[1]+qz
    v3.set(.46-1.35*qx,1,.06-.95*qz).normalize();dresse(s.cuil,x,y,z,x+v3.x,y+v3.y,z+v3.z);const l=.390;tient(1,x+v3.x*l,y+v3.y*l,z+v3.z*l,[v3.x,v3.y,v3.z],{cle:'cuil',coude:[.92,-.36,.10],plie:.95})
    aPot()
    const k=.45+.55*s.elan,hume=te>2.2&&!(R9.trop>0)?pulse13((te*.17)%1,.10,.10):0;corps.rx=-.165+.05*hume;corps.tx=-.19+.24*hume;corps.rz=.050*k*sin(h-.5);corps.ry=.060*k*cos(h-.5);corps.px=.020*k*sin(h);corps.pz=-.012*k*cos(h);corps.py=-.012+.010*k*sin(h*2);corps.ty=.10*sin(h-.9)*k*(1-hume);corps.tz=.05*k*cos(h-.6)
    s.regarde=hume>.3?null:[x,NP,z];mine=R9.trop>0?'surpris':hume>.35?'regal':R9.n>6?'rire':'sourire'}
   if(st==='sale'&&s.sel){const q=s.sel,[X,Zz,h]=cible(),fini=q.fin?s.t-q.fin:-1,D9=s.ou,i9=D9.main,f=i9?1:-1,calme=j=>D9.calme==='pot'&&!j?aPot():D9.calme==='jatte'&&!j?flanc(CE[0]+.02,CE[1],.158*KE,H+.066*KE,.35,'cale'):pend(j);corps.rx=-.12;corps.tx=-.13;s.regarde=[X,h,Zz];s.main[0].mele=s.main[1].mele=null
    if(!q.k||fini>=0){
     const x=fini>=0?clamp((fini-.08)/2.35):clamp((te-.05)/2.55);D9.moi=D9.gout;ou27()
     if(x<1){const w=ease(clamp(x/.20))*(1-ease(clamp((x-.83)/.17))),k=ease(clamp((x-.415)/.100))*(1-ease(clamp((x-.705)/.105))),pq=new T.Quaternion(),P=V().copy(B9).addScaledVector(BN,mix(.135,-.098,k)).addScaledVector(BH,mix(-.045,.010,k)+.004*sin(s.t*9)*(1-k)).addScaledVector(BD,mix(.035,-.040,k)),U=V().addScaledVector(BD,mix(.90,.50,k)).addScaledVector(BH,mix(-.20,-.13,k)).addScaledVector(BN,mix(.38,.86,k)).normalize(),z9=V().copy(BD).addScaledVector(U,-BD.dot(U)).normalize().negate(),[P0,Q0]=x<.5?s.depuis:D9.calme==='pot'?s.cuilRange:[V(X+.10,H+.014,Z+.245),s.couche??=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(1,0,.05).normalize())]
      pq.setFromRotationMatrix(m8.makeBasis(v1.crossVectors(U,z9),U,z9));s.cuil.visible=true;s.cuil.position.lerpVectors(P0,P,w);s.cuil.position.y+=.13*sin(PI*w);s.cuil.quaternion.copy(Q0).slerp(pq,w);s.gorgee.visible=x>.03&&x<.56&&k<.97
      v3.set(0,.350,0).applyQuaternion(s.cuil.quaternion).add(s.cuil.position);v2.set(0,1,0).applyQuaternion(s.cuil.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:D9.calme==='pot'?'cuil':'gout',coude:[mix(.92,.62,w),mix(-.36,-.78,w),.14],plie:.95});if(w>.30){v3.copy(B9).addScaledVector(BN,.140).addScaledVector(BH,-.200).addScaledVector(BD,-.080);tient(0,v3.x,v3.y,v3.z,[.10,1,.16],{paume:true,geste:'coupe',doigts:[.62,.06,-.70],cle:'sous',coude:[-.86,-.62,.10],T:.40,arc:.08})}else calme(0)
      const souffle=x>.17&&x<.335;if(souffle&&rand()<d*11){v1.copy(B9).addScaledVector(BN,.05);g.localToWorld(v1);v2.copy(BN).transformDirection(g.matrixWorld);const e=.55+.35*rand();repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:v2.x*e,vy:v2.y*e+.05,vz:v2.z*e,t:.013,croit:1.6,vie:.42})}
      if(k>.6&&!s.lape){s.lape=true;foley(420,240,.05,.10)}if(k<.1)s.lape=false
      corps.tx=mix(-.13,-.015,w)-.06*k;corps.rx=mix(-.12,-.06,w);corps.ty=-.05*w*(1-k);mine=x<.15?'sourire':souffle?'souffle13':x<.512?'bee27':x<.86?'avale27':fini>=0?(q.bon?'regal':'grimace'):'goute';s.regarde=w>.4&&x<.47?[s.cuil.position.x,s.cuil.position.y,s.cuil.position.z]:w>.4?null:s.regarde}
     else{s.gorgee.visible=false;if(fini>=0){range(s.cuil,s.cuilRange);s.cuil.visible=s.marmite.visible;calme(0);pend(1);mine=q.bon?'regal':'grimace';s.regarde=null;corps.tx=.02+.03*sin(s.t*3)}
      else{const k=ease(clamp((te-2.6)/.3)),b=.010*sin(s.t*4);if(D9.calme==='pot')range(s.cuil,s.cuilRange);v3.copy(B9).addScaledVector(BD,.080).addScaledVector(BH,-.058+b).addScaledVector(BN,.012);tient(1,v3.x,v3.y,v3.z,[-.42,.62,.50],{paume:true,geste:'pense',doigts:[-.55,.62,.05],cle:'pense',coude:[.72,-.72,.05]});calme(0);corps.tz=.10*sin(s.t*1.1)*k;corps.ty=.12*sin(s.t*.8)*k;mine='applique'}}}
    else{const o9=s.pots[q.k].g.position,te2=s.t-q.tk,u=ease(clamp((te2-.44)/.42)),k=(q.x||0)*.060;D9.moi=te2<.42?D9.prend:D9.seme;s.gorgee.visible=false;if(D9.calme==='pot'){const f=1-exp(-d*15),R9=s.cuilRange;s.cuil.position.lerp(R9[0],f);s.cuil.quaternion.slerp(R9[1],f)}const gx=mix(o9.x,X+k,u),gy=mix(o9.y+.082*KO,h+.230,u)+.10*sin(PI*u),gz=mix(o9.z+.01,Zz+.05,u),fr=q.v>.05?.5+.5*sin(s.t*27):0;s.main[i9].mele=te2>.38?MA.meler('pince','frotte',fr):null;tient(i9,gx,gy,gz,[-.25*f,-1,-.10],{paume:true,geste:'pince',doigts:[-.46*f,-.66,-.48],cle:'pincee',coude:[.90*f,-.06,.24],T:.34,arc:.12});calme(1-i9);mine=q.v>.05?'applique':'sourire';corps.ty=.05*(q.x||0);corps.rz=.02*(q.x||0)}
    if(s.eternue!==undefined){const e=s.t-s.eternue-1.10;if(e>1.2&&e<1.75){const k=e<1.45?ease((e-1.2)/.25):1-ease((e-1.45)/.12);corps.tx+=.24*k-(e>1.45?.30*sin(PI*clamp((e-1.45)/.3)):0);mine=e<1.45?'surpris':'aie';if(e>1.45&&!s.at){s.at=1;foley(1900,500,.16,.22);tone(660,220,.12,'triangle',.09);bouffee(X,h+.10,Zz,6,{t:.024})}}}}else s.main[0].mele=s.main[1].mele=null
   if(st==='petrit'&&s.pate&&s.pt){const p=s.pt,m=s.pate;if(m.part!==undefined){const u=clamp((s.t-m.part)/.62);for(const c of [0,1])tient(c,PL[0]+(c?.225:-.225),HB+.10+.09*abs(sin(u*PI*2))*(c===(u<.5?1:0)?1:.12),PL[1]+.02,[c?-1:1,-.35,-.1],{paume:true,geste:'panse',doigts:[c?-.15:.15,-.35,-1],cle:'paton',T:.16,coude:[c?.97:-.97,-.15,.15]});mine='rire';m.scale.set(KD*(1+.04*sin(u*PI*4)),KD*(1-.07*abs(sin(u*PI*2))),KD*(1+.04*sin(u*PI*4)))}
    else{modeler();const e=max(0,p.e),y=HB+(.092*p.gros*(1-.62*e)+.010)*KD,bal=.030*sin(s.t*2.6)*(1-e);for(const c of [0,1])tient(c,PL[0]+p.x*KD+(c?.158:-.158),y+.085*(1-e)*(1-e)+(c?1:-1)*bal+.004*sin(s.t*4+c),PL[1]-.01+p.z*KD+.030-.045*e,[c?-.20:.20,-1,-.06],{paume:true,geste:'appui',doigts:[c?-.16:.16,mix(-.40,.05,e),-1],cle:'pate',coude:[c?.96:-.96,-.05,.28],T:.24});corps.rx=-.155-.115*e;corps.tx=-.055-.03*e;corps.py=-.040*e;corps.pz=-.035*e;corps.ty=.8*p.x;corps.rz=-.6*p.x;mine=e>.35?'dents':'applique'}s.regarde=[PL[0]+p.x*KD,HB+.05,PL[1]]}
   if(s.flam2&&s.flam2[0].visible!==(st==='saute'))for(const f of s.flam2)f.visible=st==='saute'
   if(st==='saute'&&s.poe){const u=J.s,e=u.vol?0:u.c,creuxP=.080*e,pousse=u.vol?.17*sin(PI*clamp(u.vol/.22)):0,T9=.52+.62*(u.force||0),k=u.vol?clamp(u.vol/T9):0,h=u.h||0,x=PO[0]-.01,y=H+.100-creuxP*.55+pousse+.003*sin(s.t*8),z=PO[1]-.005,cap9=1.30;s.poe.position.set(x,y,z);s.poe.rotation.set(-.17*e+.22*clamp(pousse*8),cap9,.02*sin(s.t*5));s.poe.updateMatrix();v3.set(0,.0575,.375).applyMatrix4(s.poe.matrix);v2.set(0,-.05,-1).applyQuaternion(s.poe.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'poele',geste:'couteau',coude:[.70,-.60,.30],biais:.50,roule:.9,doigts:[-.35,-.94,0]})
    u.vol?tient(0,s.ici-.40,H+.40+.10*sin(PI*k),Z+.16,[.75,.25,-.75],{paume:true,geste:'ouvre',doigts:[-.10,1,-.10],cle:'hop',coude:[-.92,-.62,.05],T:.16}):repos(0)
    corps.rx=-.11+.08*e;corps.tx=u.vol?.24*sin(PI*k):-.10;corps.bas=.10*e;corps.py=u.vol?.035*sin(PI*k):0;corps.ry=-.05*e;corps.rz=-.03*e;s.regarde=u.vol?[x,y+h,z]:[x,y,z];mine=u.vol?(k<.7?'surpris':'rire'):e>.05?'applique':'sourire'
    if(s.genre==='galette'){const m=s.saut,tours=u.force>.88?3:u.force>.28?1:0,flou=u.vol?.080*sin(k*PI*2.6)*(1-.3*k):-.020*e*sin(s.t*11),air=u.vol?min(1,k*7,(1-k)*7):0,bas9=s.tourne%2?0:1;m.position.set(x,y+.008+h,z)
     m.quaternion.copy(s.poe.quaternion).multiply(q5.setFromAxisAngle(HAUT,-cap9)).slerp(q5.identity(),air).multiply(q5.setFromAxisAngle(COTE,PI*(s.tourne%2)+(u.vol?tours?k*tours*PI:.5*sin(PI*k):0)));if(!u.vol){m.cuit[bas9]=min(1,m.cuit[bas9]+d*.46);m.cuit[1-bas9]=min(.5,m.cuit[1-bas9]+d*.03)}m.m?.plier(flou,k*11+s.t*(u.vol?0:1),u.vol?.018:.002,m.cuit)}
    else for(const o of s.vifs){const hh=h*o.k,air=u.vol>0;if(air&&!o.va){o.va=1;o.rx=0}if(!air)o.va=0;o.rx=air?(o.rx||0)+o.w*d:lisse(o.rx||0,Math.round((o.rx||0)/PI)*PI,14);const e9=air?1+.55*sin(PI*k)*(o.k-1):1;o.g.position.set(x+o.x*e9,y+.010+hh+(s.genre==='graines'?0:.016),z+o.z*e9);o.g.rotation.set(o.rx,o.h+(air?o.v*u.vol:0)*0,0)}
    if(rand()<d*9)bouffee(x,y+.03,z,1,{t:.020,vie:.7})}
   if(st==='dore'&&s.plat&&s.four){const f=J.f||{n:0},q=s.four,so=q.sort?ease(clamp((s.t-q.sort)/.40)):0,joie=q.sort?abs(sin((s.t-q.sort)*7)):0;s.cuit9=(s.cuit9||0)+d;if(s.cuit9>.09){s.cuit9=0;s.cuire(f.n)}const sorti=q.sort?s.t-q.sort:-1,tire=ease(clamp((sorti-.26)/.52));s.plat.position.set(AR.cx+.10*tire,AR.bas+.010+.003*sin(s.t*19)*clamp(f.n)*(1-so)+.05*sin(PI*clamp(tire))+.05*tire,AR.z+.105-.36*tire);s.plat.scale.setScalar(.93*KP)
    const P9=s.plat.position,b=biais,Fx=-sin(b),Fz=-cos(b),Rx=cos(b),Rz=-sin(b);v1.set(a.x,0,a.z);g.worldToLocal(v1);const bx=v1.x,bz=v1.z,hate=clamp((f.n-.45)/.3),monte=ease(clamp((sorti-.78)/.62));s.four.moi=sorti>=0?[-.02,-1.28]:null;s.four.haut=.27*monte
    if(sorti<0){const c4=(s.t-s.t0)%4.4,fr=ease(clamp((c4-2.7)/.35))*(1-ease(clamp((c4-3.95)/.35))),va=sin(s.t*(9+5*hate));for(const c of [0,1]){const e=c?1:-1,r=mix(.185,.040,fr),av=mix(.50,.47,fr)+(fr>.5?e*va*.030:.012*sin(s.t*2.1+c*1.4)),hx=bx+Fx*av+Rx*e*r,hz=bz+Fz*av+Rz*e*r,hy=.80+.018*sin(s.t*1.6+c*2)*(1-fr)+.05*hate*(1-fr);v2.set(AR.cx-hx,.10,AR.z-hz).normalize();tient(c,hx,hy,hz,[mix(v2.x,-e*Rx,fr),mix(.10,0,fr),mix(v2.z,-e*Rz,fr)],{paume:true,geste:fr>.5?'plat':'ouvre',doigts:[mix(Fx*.22,Fx*.86,fr),mix(1,.50,fr),mix(Fz*.22,Fz*.86,fr)],cle:'chauffe',coude:[Rx*e*.30-Fx*.12,-.95,Rz*e*.30-Fz*.12],T:.40})}}
    else{if(monte>0){v2.set(bx+Fx*.52,.985+.010*sin(s.t*3),bz+Fz*.52);P9.lerp(v2,monte)}for(const c of [0,1]){const e=c?1:-1,l=.150*KP*.93;tient(c,P9.x+Rx*e*l-Fx*.02,P9.y+.032*KP*.93,P9.z+Rz*e*l-Fz*.02,[-e*Rx,.38,-e*Rz],{paume:true,geste:'bord',doigts:[Fx-e*Rx*.22,-.10,Fz-e*Rz*.22],cle:'sortir',T:.24,arc:.02,coude:[Rx*e*.42-Fx*.20,-.88,Rz*e*.42-Fz*.20]})}}
    const k=.5+.5*sin(s.t*1.3);corps.bas=mix(.27+.012*k,.02,monte)+(sorti>=0?.05*tire*(1-monte):0);corps.rx=mix(-.11-.05*k-.06*hate,-.02,monte)-(sorti>=0?.24*ease(clamp(sorti/.2))*(1-monte):0);corps.tx=mix(.05-.05*k,-.10,monte);corps.ty=.34*(1-tire*.6)*(1-monte);corps.ry=.04*(1-so);corps.rz=.022*sin(s.t*1.3)*(1-so);corps.tz=.06*sin(s.t*1.1)*(1-monte);s.regarde=[P9.x,P9.y+.08,P9.z];mine=monte>.6?'regal':q.sort?'rire':f.n>.86?'surpris':f.n>.58?'goute':'sourire';if(rand()<d*(2+7*f.n))bouffee(AR.cx,AR.cy+AR.r*.8,AR.z-.03,1,{t:.024,vy:.42});if(sorti>.3&&rand()<d*16)bouffee(P9.x,P9.y+.10,P9.z,1,{t:.028,vy:.40})}
   if(st==='dresse'){corps.rx=-.165;corps.tx=-.055;s.planche.visible=true;s.regarde=[CE[0],H+.10,CE[1]];s.main[1].mele=null
    const e9=s.con?.e||1,cale=()=>flanc(CE[0],CE[1],s.bol?s.con.l*e9:.150*KP*.97,H+(s.bol?s.con.h*e9+.020:.030*KP),.35,'cale',s.bol?{}:{geste:'bord'})
    if(s.arrive){const u=ease(clamp((s.t-s.arrive.t)/.62));s.plat.position.lerpVectors(s.arrive.de,v3.set(CE[0],H+.0,CE[1]),u);s.plat.position.y+=.05*sin(PI*u);if(u<1){const P9=s.plat.position,k=ease(clamp((u-.42)/.40));for(const c of [0,1])tient(c,P9.x+(c?1:-1)*mix(.165,.150*KP*.97,k),P9.y+mix(.016,.034,k)*KP,P9.z+.075,[(c?-1:1)*mix(.30,1,k),mix(1,.34,k),-.12],{paume:true,geste:k<.5?'plat':'bord',doigts:[(c?-1:1)*mix(.42,.26,k),mix(0,-.12,k),-1],cle:'porte',T:.14,coude:[c?.90:-.90,-.46,.12]})}else if(!s.arrive.fini){s.arrive.fini=true;foley(300,160,.05,.12)}}
    if(s.bol){const n=s.niveau,Q9=s.con,y=mix(Q9.y0,Q9.y1,min(1.08,n)),R9=Q9.R(y)-.0015;s.jus.visible=n>.015;s.jus.position.y=y;s.jus.u.uR.value=R9;s.jus.u.uFort.value=lisse(s.jus.u.uFort.value,s.va13?.16:0,4);s.jus.u.uTour.value+=d*(s.va13?2.4:.25);s.trait.visible=n<1.02&&!s.brin&&!s.tl.length;const go=s.va13?1:0,fini=s.brin||s.tl.length||s.finDresse;s.pente=lisse(s.pente,go,9);if(!fini){const x=CE[0]+.120,Y=H+Q9.y1*e9+.092+.008*sin(s.t*3)+.030*(1-s.pente),z=CE[1]-.012;V3(s.louche,x,Y,z);s.louche.rotation.set(0,-.30,.92*s.pente);s.louche.updateMatrix();v3.set(0,.165,.114).applyMatrix4(s.louche.matrix);v2.set(0,1,.12).applyQuaternion(s.louche.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'louche',coude:[.80,-.55,.15],biais:.50,roule:1.3,doigts:[-.60,-.79,-.10]});cale();s.plein.visible=s.pente<.82||go;s.filet.visible=!!go;if(go){v3.set(-.064,.002,0).applyMatrix4(s.louche.matrix);const b=H+y*e9,h=max(.02,v3.y-b);s.filet.position.set(v3.x-.008,b+h/2,v3.z);s.filet.scale.set(1+.2*sin(s.t*31),h,1+.2*cos(s.t*27));if(rand()<d*16)grain(v3.x,b+.004,v3.z,J.o.teinte,{vy:.5,vx:(rand()-.5)*.5,vz:(rand()-.5)*.5,sol:b,t:.008,vie:.4})}corps.rz=-.03*s.pente;mine=go?'applique':'sourire'}else{s.louche.visible=false;s.filet.visible=false}}
    if(s.brin){const [vx,vz]=s.vise,b=s.dessus(vx,vz),o=s.brin,f=o.k==='fanion';o.position.set(lisse(o.position.x||CE[0]+vx,CE[0]+vx,12),lisse(o.position.y||b+.24,b+(f?.095:.090)+.006*sin(s.t*4),12),lisse(o.position.z||CE[1]+vz,CE[1]+vz,12));o.rotation.y=f?0:.5;const P9=o.position;f?tient(1,P9.x+.004,P9.y+.175,P9.z+.004,[-.62,-.62,-.30],{paume:true,geste:'pince',doigts:[-.60,-.30,-.74],cle:'fanion',coude:[.96,.05,.05],arc:.08}):tient(1,P9.x+.006,P9.y+.030,P9.z+.006,[-.25,-1,-.10],{paume:true,geste:'pince',doigts:[-.50,-.64,-.52],cle:'brin'+o.k,coude:[.96,.10,.05],arc:.10});cale();mine='applique';s.regarde=[P9.x,b,P9.z]}
    else if(s.tl.length&&!s.arrive?.fini===false){cale();tient(1,CE[0]+.33,H+.10,CE[1]+.10,[-.70,-.60,-.20],{paume:true,geste:'ouvre',doigts:[-.35,.0,-1],cle:'recul',coude:[.95,-.20,.10]})}else if(s.arrive?.fini&&!s.brin){cale();repos(1)}}
   for(const o of s.tl||[]){o.t+=d;if(o.g.parent===g){const u=clamp(o.t/.17),b=o.k==='fanion'?o.b-.030:o.b;o.g.position.set(CE[0]+o.x,mix(o.y0,b,u*u),CE[1]+o.z);if(u>=1){s.touches.attach(o.g);o.pose=o.t;foley(o.k==='fanion'?900:640,320,.03,.08);s.choc=.25}}else{const q=o.t-o.pose,k=.30*exp(-9*q)*cos(26*q);const e9=o.k==='fanion'?KT*.92:KT;o.g.scale.set(e9*(1+k*.6),e9*(1-k),e9*(1+k*.6))}}
   if(st==='offre'&&s.fier){
    const u=ease(clamp(te/.78)),av=pulse13((te*.16)%1,.52,.12),m9=s.con,e9=m9?.e||1,y=mix(H,1.015,u)+.010*sin(s.t*2.2)+.035*av,z=mix(CE[1],-.515,u)-.030*av,P9=s.fier.position;P9.set(mix(CE[0],0,u)+.010*sin(s.t*1.1),y,z);s.fier.rotation.set(-.20*u-.05*av,.05*sin(s.t*1.1),.025*sin(s.t*1.6)*u)
    const k=1-ease(clamp((u-.10)/.45)),l=mix(m9?m9.l*e9*.60:.160,m9?m9.l*e9:.150*KP*.97,k),h9=mix(m9?.026*e9+(m9===C13.ecuelle?.012:.0):.014*KP,m9?m9.h*e9:.034*KP,k);for(const c of [0,1])tient(c,P9.x+(c?l:-l),P9.y+h9,P9.z+(m9?.030:.055),[(c?-1:1)*mix(.34,1,k),mix(1,.22,k),-.12],{paume:true,geste:k>.5?(m9?'panse':'bord'):'plat',doigts:[(c?-1:1)*mix(.46,.24,k),.05-.15*k,-1],cle:'offre',T:.30,arc:.03,coude:[c?.88:-.88,-.60,.10]})
    corps.rx=.02-.04*av;corps.tx=-.03+.03*sin(s.t*2.2);corps.tz=.07*sin(s.t*1.1);corps.rz=.02*sin(s.t*1.6);mine=te%5.5<1.6?'regal':'rire';s.regarde=te%5.5<1.6?null:[0,1.55,-2.4];if(s.fumer2)s.fumer2.position.set(P9.x,y+.10,z)}
   if(s.fumer2)s.fumer2.material.uniforms.uT.value.w=lisse(s.fumer2.material.uniforms.uT.value.w,(st==='offre'||st==='dresse'&&(s.niveau>.5||!s.bol))&&J.o.chaud13!==0?.9:0,2)
   if(st==='entree'){repos(0);repos(1);mine='rire'}
   a.mine9=s.mine9||mine;const me=a.mise9??={};for(const k in corps)me[k]=mix(me[k]||0,corps[k],net?1:min(1,d*7));me.s=null;a.pose=pose
   {const A9=camera.aspect||1.4,p=plans[J.i<0||s.t<.55?'entree':J.carte&&A9>1.15?'carte':st]||plans.entree,debout=clamp((1-A9)/.45),tel=clamp((A9-1.75)/.35),l=p.l,h=p.h*(1+.10*debout)*(1+(p.D<2.1?.06*(1-debout)+.16*tel:.12*tel)),D=p.D*(1+.10*debout),cx=p===plans.sale&&s.ou?s.ou.cam:p.c[0],cyy=p.c[1]-.20*debout*max(1,l/A9/h)-.02+(p.D<2.1?.05+.05*tel:.04*tel)*(1-debout),cz=p.c[2],leve=st==='dore'&&s.four?.haut||0,but=[cx-D*sin(p.az)*cos(p.el),cyy+leve+D*sin(p.el),cz-D*cos(p.az)*cos(p.el),cx,cyy+leve,cz,2*Math.atan(max(h,l/A9)/D)*180/PI];const e=st==='dore'?[stations.dore[0],1.30,stations.dore[1]]:[st==='sale'&&s.ou?s.ou.moi:stations[st][0],1.643,.04],q=hypot(but[0]-e[0],but[1]-e[1],but[2]-e[2]);if(q<1.66){const k=1.66/q;for(let i=0;i<3;i++)but[i]=e[i]+(but[i]-e[i])*k}
    if(!s.cam)s.cam=[...but];else{const k=1-exp(-d*3.8);for(let i=0;i<7;i++)s.cam[i]+=(but[i]-s.cam[i])*k}s.f=clamp(s.cam[6],22,66)}
   repas9.miettes.vit(d);repas9.volutes.vit(d)}
  s.oeil=()=>{if(!s.cam||sheet)return false;const c9=s.cam,[X,Zz]=ville(c9[0],c9[2]),[U,W9]=ville(c9[3],c9[5]),e=toWorld(X,Zz),q=toWorld(U,W9),k=s.choc*.004;camera.position.set(e.x,c9[1]+k*sin(s.t*90),e.z);camera.lookAt(q.x,c9[4]+k*cos(s.t*80),q.z);return true}
  s.fin=()=>{if(scene===s)scene=null;a.pose=null;a.mise9=null;a.mine9=null;MA?.lacher(a);s.rhabiller?.();r.lights=s.lampes;town.remove(g);g.traverse(q=>{if(q.isMesh){q.geometry?.dispose();if(q.material?.isShaderMaterial)q.material.dispose()}});repas9.miettes.vide();repas9.volutes.vide();camera.fov=49;camera.updateProjectionMatrix()}
  return s}
 F13.la=()=>scene
}
//@@ fourneaux.js
'use strict'
const fourneaux12={etat:null,jeu:null}
{
 const K=fourneaux12,C=courrier12,P=typeof potager12==='object'?potager12:null,RC=recettes12,dom=typeof document.createElement==='function'&&!!document.body
 const entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a,neuf=()=>({v:1,m:{},n:{},p:{},r:{},h:{},l:0,a:0})
 K.lire=s=>{const o=neuf(),objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};s=objet(s);for(const [z,m] of [['m',3],['n',9999],['p',9],['r',1]])for(const [k,n] of Object.entries(objet(s[z])))if(RC[k]&&entier(n,0,m))o[z][k]=entier(n,0,m);for(const [id,j] of Object.entries(objet(s.h)))if(liens12[id])o.h[id]=entier(j,0,1e6);o.l=entier(s.l,0,1);o.a=entier(s.a,0,1);return o}
 K.etat=K.lire(keep.get('fourneaux',null));partie.volet('fourneaux',v=>{K.etat=K.lire(v)},()=>K.etat);const garder=()=>keep.set('fourneaux',K.etat)
 const premieres=['soupe','crepes','pain_perdu'],nom=id=>typeof personne==='function'&&personne(id)?.name||''
 K.premieres=premieres;K.cuites=()=>Object.keys(K.etat.m).length;K.connue=k=>premieres.includes(k)||!!K.etat.a||(k==='gateau_place'?K.cuites()>=12:coeurs12(RC[k].de)>=2)
 K.indice=k=>k==='gateau_place'?'Fais douze plats : la place viendra':'À deux c\u0153urs, '+nom(RC[k].de)+' te la confie'
 const annoncer=()=>{for(const k in RC)if(!premieres.includes(k)&&!K.etat.r[k]&&K.connue(k)){K.etat.r[k]=1;garder();later(()=>{if(!pastime&&!speech)say(k==='gateau_place'?'Toute la place te confie une recette : '+RC[k].nom.toLowerCase():nom(RC[k].de)+' te confie sa recette : '+RC[k].nom.toLowerCase(),3.6)},2600);return}}
 listeners.push((name,e)=>{if(name==='amitie'&&e.k>=2)annoncer()})
 const autour12={pomme:['une pomme','pommes','chez Colas'],tomme:['une part de tomme','parts de tomme','chez Thibaud'],sardine:['une sardine','sardines','chez Rozenn'],datte:['une poignée de dattes','poignées de dattes','chez Safiya'],miche:['une miche','miches','au Pain Doré'],coing:['un carré de coing','carrés de coing','à la Sauge d\u2019Argent']}
 const duJardin=i=>!!plantes12[i],avoir=i=>duJardin(i)?P?.combien(i)||0:bag[i]||0,dire=(i,n)=>duJardin(i)?n>1?n+' '+plantes12[i].des:plantes12[i].un:n>1?n+' '+autour12[i][1]:autour12[i][0],lieu=i=>duJardin(i)?'au potager':autour12[i][2]
 K.avoir=avoir;K.manque=k=>Object.entries(RC[k].ing).filter(([i,n])=>avoir(i)<n).map(([i,n])=>[i,n-avoir(i)])
 const payer=k=>{for(const [i,n] of Object.entries(RC[k].ing))if(duJardin(i))P?.prendre(i,n);else{bag[i]-=n;if(!(bag[i]>0))delete bag[i]}saveBag()}
 const liste=L=>L.length>1?L.slice(0,-1).join(', ')+' et '+L.at(-1):L[0]||''
 Object.assign(K,{dire,lieu,garder:()=>garder(),nomDe:nom,liste})
 const etoiles=n=>'\u2605\u2605\u2605'.slice(0,n)+'\u2606\u2606\u2606'.slice(0,3-n),photo=K.photo=k=>R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',RC[k].nom[0]):still('plat12',k)
 let J=null,S=null;const airs12=[[0,0,0,2,4,2,0,4,2,2,0],[0,2,4,0,0,2,4,0,4,5,7],[0,2,4,0,2,2,4,5,5,4,4],[0,0,0,2,2,2,4,5,7,0,7]],ton=k=>392*2**(k/12)
 const coupes12={carotte:6,chou:4,courge:5,pomme:4,tomme:4,miche:5,fraise:5,datte:5,coing:4},LG=fournil13.legumes
 const epices12={sel:['Du sel','Tout de suite, ça parle plus fort.'],poivre:['Du poivre','Réveillé d\u2019un coup. La cuillère aussi.'],miel:['Du miel','Un petit silence. Puis un sourire.'],herbes:['Des herbes','Le voilà habillé pour sortir.'],creme:['De la crème','Plus un seul coin. Que du rond.']}
 const ratages12=['C\u2019est\u2026 original. Personne n\u2019y avait jamais pensé. Il y a peut-être une raison.','Ce n\u2019était pas ça. Mais c\u2019est autre chose. Et ça se mange.','La marmite hausse les épaules. Elle a vu pire.'],lourds12=['La main était un peu lourde. La marmite s\u2019en remettra.','Généreux. Très généreux.'],legers12=['Une pincée timide. Mais elle y est.','On la devine. C\u2019est déjà ça.']
 {const s0=say;say=(...x)=>{if(!J)s0(...x)}}
 const lisse=(o,but,k,d)=>o+(but-o)*(1-Math.exp(-k*d)),moyenne=L=>L.length?L.reduce((s,v)=>s+v,0)/L.length:0
 const G={
  coupe:{nom:'Couper',bouton:'Couper',aide:'Glisse le doigt le long, ou touche les traits',
   debut(){J.file=[...J.o.coupe];this.suivant()},
   suivant(){const k=J.file.shift(),n=coupes12[k],lot=LG[k]?.lot||0;J.c={k,n,guides:Array.from({length:n},(_,i)=>({u:lot?(i+.5)/lot:(i+1)/(n+1),fait:false,pris:false})),B:lot?Array.from({length:lot+1},(_,i)=>i/lot):[0,1],u:-.06,p:0,file:[],e:[],av:null,fin:0,jete:false};S?.legume(J.c)},
   demander(u,tape){const c=J.c,pas=1/(c.n+1);let g=null,e=9;for(const o of c.guides)if(!o.fait&&!o.pris&&abs(o.u-u)<e){e=abs(o.u-u);g=o}if(!g||tape&&e>pas*.6)return false;const du=tape?clamp((u-g.u)*.60,-.32*pas,.32*pas):0;g.pris=true;c.file.push({g,u:g.u+du,e:abs(du)/pas});return true},
   pas(d,D){const c=J.c;if(S?.chute>0)return
    if(!c.p&&c.guides.every(g=>g.fait)){c.fin+=d;if(!c.jete&&c.fin>.42){c.jete=true;S?.verse(J.pas.indexOf('remue')>J.i?'marmite':'jatte')}if(c.fin>(S?1.65:.6)){J.serie.push(clamp(1.08-1.5*moyenne(c.e),.45,1));if(J.file.length)this.suivant();else suivant()}return}
    const u=D.la||D.neuf?S?.surLegume(D.x,D.y)??null:null
    if(D.neuf){c.av=u;if(u===null||!this.demander(u,true)){if(u!==null)foley(700,260,.05,.08)}}else if(D.la&&u!==null){if(c.av!==null){const p=min(c.av,u),q=max(c.av,u);for(const g of u<c.av?[...c.guides].reverse():c.guides)if(!g.fait&&!g.pris&&g.u>p&&g.u<=q)this.demander(g.u,false)}c.av=u}else if(!D.la)c.av=null
    if(D.bouton||J.dort>13&&!c.file.length&&!c.p){const g=c.guides.find(g=>!g.fait&&!g.pris);if(g){this.demander(g.u,false);if(J.dort>13)c.file.at(-1).e=.3}}
    const o=c.file[0],T=c.file.length>1?.15:.27
    if(c.p>0){const p0=c.p;c.p+=d/T;if(p0<.42&&c.p>=.42&&o){o.g.fait=true;c.e.push(o.e);const n=c.e.length;foley(1900,520,.05,.17);tone(210,120,.05,'triangle',.10);if(o.e<.12)tone(784+70*n,1046+70*n,.06,'triangle',.045);S?.tranche(o.u,o.e)}if(c.p>=1){c.p=0;c.file.shift()}}
    else if(o){const v=o.u-c.u;c.u+=Math.sign(v)*min(abs(v),d*(2.2+11*abs(v)));if(abs(o.u-c.u)<.005){c.u=o.u;c.p=1e-6}}
    else{const g=c.guides.find(g=>!g.fait);c.u=lisse(c.u,D.la&&u!==null?clamp(u,-.05,1.05):g?g.u:1,7,d)}},
   jauge(){const c=J.c;return {points:c.guides.map((g,i)=>!g.fait?'':(c.e[i]??1)<.12?'or':'plein')}}},
  petrit:{nom:'Pétrir',bouton:'Appuyer',aide:'Appuie sur les bosses, et pousse la pâte',
   debut(){const r=dice(7+J.k.length*3+(K.etat.n[J.k]||0));J.p={e:0,ve:0,x:0,z:0,tx:0,tz:0,a:0,ba:0,w:0,gros:1,n:0,appui:0,fin:0,seul:0,ton:J.o.pate??mixColor(0xf8ecd0,J.o.teinte,.22),L:Array.from({length:6},(_,i)=>({h:i*tau/6+r(-.3,.3),r:i%2?.62:.36,v:r(.85,1.15)}))};S?.petrir(J.p)},
   lieu(l){return [sin(l.h+J.p.a)*l.r*.142,cos(l.h+J.p.a)*l.r*.142]},
   pas(d,D){const p=J.p;if(S?.chute>0)return;let but=0
    if(p.fin){p.fin+=d;if(p.fin>1.0){J.serie.push(clamp(1-.45*p.seul,.5,1));suivant()}p.e=lisse(p.e,0,9,d);return}
    const q=D.la||D.neuf?S?.surPate(D.x,D.y):null
    if(q&&hypot(...q)<.26){const r=hypot(...q),k=r>.108?.108/r:1,X=q[0]*k,Z=q[1]*k;if(D.neuf&&p.e<.2){p.x=X;p.z=Z}const mx=X-p.x,mz=Z-p.z;p.x=lisse(p.x,X,13,d);p.z=lisse(p.z,Z,13,d);p.tx=lisse(p.tx,clamp(mx*2.6,-.05,.05),10,d);p.tz=lisse(p.tz,clamp(mz*2.6,-.05,.05),10,d);but=1}
    else if(D.tenu&&!D.la||J.dort>13){const l=p.L.reduce((m,o)=>o.v>m.v?o:m),[X,Z]=this.lieu(l);p.x=lisse(p.x,X,14,d);p.z=lisse(p.z,Z,14,d);but=J.dort>13?(sin(J.dort*4)>0?1:0):1;if(J.dort>13)p.seul=min(1,p.seul+d*.2)}
    if(!but){p.tx=lisse(p.tx,0,6,d);p.tz=lisse(p.tz,0,6,d)}
    p.ve+=((but-p.e)*(but?210:120)-p.ve*(but?22:8.5))*d;p.e=clamp(p.e+p.ve*d,-.16,1.08)
    if(but){if(!p.appui){foley(260,130,.09,.11);S?.farine(4)}p.appui+=d;for(const l of p.L){const [X,Z]=this.lieu(l),e=hypot(X-p.x,Z-p.z);if(p.e>.35&&e<.066&&l.v>.02){l.v=max(0,l.v-d*2.5*p.e);if(l.v<=.02){l.v=0;tone(392+65*p.L.filter(o=>!o.v).length,523,.08,'triangle',.05)}}}}
    else if(p.appui>.10){p.appui=0;p.n++;p.ba+=.62;foley(420,220,.06,.06)}else p.appui=0
    p.a=lisse(p.a,p.ba,8,d);p.w=lisse(p.w,p.e>.6?.5:0,3,d);if(p.L.every(l=>l.v<=.02)&&!but){p.fin=1e-3;S?.paton();later(()=>foley(500,200,.05,.13),150);later(()=>foley(520,200,.05,.13),420)}},
   jauge(){return {points:J.p.L.map(l=>l.v>.02?'':'or')}}},
  remue:{nom:'Remuer',bouton:'Remuer',aide:'Tourne avec le doigt, dans la marmite',
   debut(){J.r={w:0,du:0,q:0,n:0,juste:0,sens:1,air:airs12[(K.etat.n[J.k]||0)%airs12.length],trop:0,fin:0,av:null,q9:.118};S?.remuer()},
   pas(d,D){const r=J.r;if(D.la){const p=S?.dansMarmite(D.x,D.y);if(p){const h=atan2(p[0],p[1]),q=hypot(...p);if(r.av!==null){const da=angleDiff(h,r.av);if(abs(da)<2.2){r.du+=abs(da);if(abs(da)>.02)r.sens=Math.sign(da)}}else r.cale=angleDiff(h,J.tour);r.av=h;r.q9=clamp(q,.055,.160)}}else r.av=null
    if(r.cale){const k=r.cale*min(1,d*14);J.tour+=k;r.cale-=k;if(abs(r.cale)<.02)r.cale=0}
    if(D.bouton)r.du+=PI/2;if(J.dort>13)r.du=max(r.du,d*3.4);const dt=min(abs(r.du),max(5.4*d,abs(r.du)*min(1,d*13)));r.du=max(0,abs(r.du)-dt);r.w+=(dt/max(d,1e-4)-r.w)*min(1,d*3.4);J.tour+=dt*r.sens;r.trop=max(0,r.trop-d);if(r.n>=11){if((r.fin+=d)>.7){J.serie.push(clamp(.35+.72*r.juste/11));suivant()}return}
    r.q+=dt;if(r.q<PI/2)return;r.q-=PI/2;if(r.w>10.5){r.trop=.6;S?.eclabousse();foley(1500,500,.12,.10);return}const n=ton(r.air[r.n]);tone(n,n,.26,'triangle',.085);tone(n*2,n*2,.18,'sine',.022);if(J.dort<13&&r.w>1.9&&r.w<8.4)r.juste++;r.n++;S?.note(ease(min(1,r.n/11*1.12)))},
   jauge(){const r=J.r;return {points:Array.from({length:11},(_,i)=>i<r.n?'or':''),mot:r.trop>0?'Doucement ! Ça éclabousse':r.w<1.2&&r.n?'Continue, ça chante':''}}},
  sale:{nom:'Assaisonner',bouton:'Semer',aide:'',
   debut(){const [phrase,bon]=J.o.gout,autres=Object.keys(epices12).filter(k=>k!==bon),i0=floor(rand()*4),i1=(i0+1+floor(rand()*3))%4,L=[autres[i0],autres[i1]];L.splice(floor(rand()*3),0,bon);J.g={t:0,bon,L,phrase,k:null,tk:0,n:0,x:0,v:0,av:null,idle:0,fin:0,mot:''};S?.goutter(L,{remue:'marmite',saute:'poele',petrit:'pate',coupe:'jatte'}[J.pas[J.i-1]]||'plat')},
   choisir(k){const g=J.g;if(g.k||!g.L.includes(k))return;g.k=k;J.dort=0;foley(700,1300,.06,.07);tone(523,659,.10,'triangle',.05);S?.choisir(k)},
   pas(d,D){const g=J.g;g.t+=d;if(g.fin){g.fin+=d;if(g.fin>(S?3.35:1)){J.serie.push(g.note);suivant()}return}
    if(!g.k){if(g.t<(S?2.0:.3))return;if(D.neuf){const k=S?.surPot(D.x,D.y);if(k)this.choisir(k)}else if(D.bouton)this.choisir(g.L[g.vise||0]);if(J.dort>16)this.choisir(g.L[1]);return}
    g.tk+=d;if(g.tk<(S?.72:.05))return;let v=0;if(D.la){if(g.av!==null){const dx=(D.x-g.av)/max(320,innerWidth);v=min(3,abs(dx)/max(d,1e-3));g.x=clamp(g.x+dx*7,-1,1)}g.av=D.x}else g.av=null
    if(D.tenu&&!D.la||J.dort>12){v=1;g.x=sin(g.tk*17)}g.v=lisse(g.v,v,14,d)
    if(g.v>.12){g.n=min(1.15,g.n+d*min(1.3,g.v)*.42);g.idle=0;if((g.bruit=(g.bruit||0)-d)<0){g.bruit=.085;foley(g.k==='miel'||g.k==='creme'?500:3200,g.k==='miel'||g.k==='creme'?320:2100,.03,.035)}}else if(g.n>.16)g.idle+=d
    S?.semer(g.n,g.x,g.v);const seul=J.dort>12&&g.n>.60;if(g.idle<.80&&g.n<1.14&&!seul)return
    const juste=g.k===g.bon,e=abs(g.n-.62),dose=e<.14?1:e<.30?.8:.6;g.note=juste?dose:.45*dose+.1;g.fin=1e-3;g.mot=!juste?ratages12[floor(rand()*ratages12.length)]:dose===1?epices12[g.k][1]:g.n>.62?lourds12[floor(rand()*2)]:legers12[floor(rand()*2)];S?.reaction(g.k,juste&&dose===1);later(()=>tone(juste?659:330,juste?988:294,.16,'triangle',.07),S?1950:500)},
   jauge(){const g=J.g;return g.fin?{dit:!S||g.fin>1.95?g.mot:''}:!g.k?{dit:g.t<(S?1.9:0)?'':g.phrase,pots:g.t<(S?1.9:0)?null:g.L}:{v:g.n/1.15,zone:[.48/1.15,.76/1.15],mot:g.n>.80?'Doucement\u2026':g.tk<.7?'':'Frotte les doigts pour semer, et arrête-toi dans le doré'}}},
  saute:{nom:'Faire sauter',bouton:'Hop !',aide:'Tiens, tire vers le bas, et lâche dans le doré',
   debut(){J.s={c:0,vol:0,n:0,h:0,t:0,fin:0,note:[],y0:0,force:0};S?.poeler(J.k==='crepes'||J.k==='omelette'?'galette':J.k==='graines'?'graines':'tranches')},
   pas(d,D){const s=J.s;s.t+=d;if(s.fin){if((s.fin+=d)>.75){J.serie.push(moyenne(s.note));suivant()}return}if(s.t<(S?.9:.3))return
    if(s.vol){s.vol+=d;const T9=.52+.62*s.force,u=s.vol/T9;s.h=4*(.22+.62*s.force)*clamp(u)*(1-clamp(u));if(u>=1){s.vol=0;s.h=0;s.n++;s.c=0;foley(900,320,.09,.12);tone(294,196,.07,'triangle',.07);S?.retombe(s.force);if(s.n>=3)s.fin=1e-3}return}
    if(D.neuf)s.y0=D.y;const seul=J.dort>10,tenu=D.la||D.tenu;if(tenu||seul){s.c=min(1,max(s.c+d*(D.la?.42:.85),D.la?clamp((D.y-s.y0)/innerHeight*3.4):0));if(!seul||s.c<.58)return}if(s.c>.08){s.force=s.c;const e=abs(s.c-.60);s.note.push(seul?.55:e<.13?1:e<.24?.75:.5);s.vol=1e-3;J.mot=s.c<.30?['Tout petit saut. Elle a fait semblant.',1.6]:s.c>.90?['Elle a embrassé la poutre. Elle en revient changée.',1.8]:e<.13?['Hop !',.8]:null;foley(500,1300,.12,.09)}else s.c=0},
   jauge(){return {v:J.s.c,zone:[.47,.73],points:Array.from({length:3},(_,i)=>i<J.s.n?'or':'')}}},
  dore:{nom:'Dorer',bouton:'Sortir du four',aide:'Attends la belle couleur, puis touche le plat',
   debut(){J.f={n:0,t:0,fin:0};S?.enfourner()},
   pas(d,D){const f=J.f,press=D.neuf||D.bouton;f.t+=d;if(f.fin){if((f.fin+=d)>(S?1.62:1.0))suivant();return}if(f.t<(S?1.1:.4))return;f.n+=d*.150;const seul=f.n>1.12||J.dort>9&&f.n>.72;if(!press&&!seul)return;if(f.n<.40&&!seul){J.mot=['Il est encore tout pâle. Laisse-lui un moment.',1.6];foley(420,300,.06,.06);return}const e=abs(f.n-.74);J.serie.push(seul?.5:e<.10?1:e<.20?.75:.5);f.fin=1e-3;S?.defourner();foley(600,1500,.14,.08);tone(523,784,.14,'triangle',.07)},
   jauge(){return J.f.fin?{dit:''}:{v:J.f.n/1.15,zone:[.64/1.15,.84/1.15],four:true}}},
  dresse:{nom:'Dresser',bouton:'Poser',aide:'',
   debut(){J.v={n:0,verse:false,fin:0,t:0,ph:J.o.bol||J.o.verse?'verse':'pose',i:0,L:[...J.o.touches,'fanion'],mis:[],main:null,tp:J.o.bol||J.o.verse?.2:.75,x:.02,z:-.02,t2:0,touche:false};pastime.label=J.v.ph==='verse'?'Verser':'Poser';S?.garnir()},
   pas(d,D){const v=J.v,tenu=D.la||D.tenu;v.t+=d
    if(v.ph==='verse'){if(v.t<(S?.75:.3))return;const seul=J.dort>10&&v.n<.80;v.verse=(tenu||seul)&&v.n<1.10;if(v.verse){v.fin=0;v.n+=d*.36;if((v.bruit=(v.bruit||0)-d)<0){v.bruit=.11;foley(820+260*v.n,460,.14,.045)}}else if(v.n>.52&&(v.fin+=d)>.5){const e=abs(v.n-.82);J.serie.push(J.dort>10?.55:e<.07?1:e<.16?.75:.5);v.ph='pose';v.fin=0;v.tp=.30;v.verse=false;pastime.label='Poser';hudKey=''}S?.verser(v.n/.82,v.verse);return}
    if(v.tp>0){v.tp-=d;return}
    if(!v.main){if(v.i>=v.L.length){v.fin+=d;if(v.fin>.75){const L=v.mis.slice(0,3),cx=moyenne(L.map(p=>p[0])),cz=moyenne(L.map(p=>p[1])),serre=min(...L.flatMap((p,i)=>L.slice(i+1).map(q=>hypot(p[0]-q[0],p[1]-q[1]))),.09);J.serie.push(clamp(.70+3.4*serre-1.6*max(0,hypot(cx,cz)-.05),.6,1));suivant()}return}v.main=v.L[v.i];v.t2=0;v.touche=false;const h=v.i*2.4+.6,f=v.main==='fanion';v.x=f?.012:.055*sin(h);v.z=f?.010:.055*cos(h);S?.enMain(v.main);S?.viser(v.x,v.z)}
    v.t2+=d;if(D.la||D.neuf){const p=S?.surAssiette(D.x,D.y);if(p){const q=hypot(...p),m=max(.02,S.bord()),k=q>m?m/q:1;if(q<m*2.4){v.x=p[0]*k;v.z=p[1]*k;v.touche=true;S.viser(v.x,v.z)}}}
    if(v.t2<.26)return;if(v.touche&&!D.la||D.bouton||J.dort>9){v.mis.push([v.x,v.z,v.main]);tone(v.main==='fanion'?659:523+60*v.i,v.main==='fanion'?988:659+60*v.i,.12,'triangle',.06);S?.lacher(v.x,v.z);v.main=null;v.i++;v.tp=.34;J.dort=min(J.dort,8)}},
   jauge(){const v=J.v;return v.ph==='verse'?{v:v.n/1.12,zone:[.75/1.12,.89/1.12],mot:v.n>1.0?'Ça déborde de bonne volonté':'Tiens appuyé pour verser, lâche au trait doré'}:{points:v.L.map((_,i)=>i<v.i?'or':''),mot:!v.main?'':v.main==='fanion'?'Ton fanion : plante-le où tu veux':(un=>un+' : pose-'+(/^(Trois|Des) /.test(un)?'les':/^Une /.test(un)?'la':'le')+' où tu veux')(fournil13.touches[v.main].un)}}}}
 K.gestes=G
 const suivant=()=>{J.i++;J.dort=0;J.mot=null;if(J.serie.length){J.notes.push(moyenne(J.serie));J.serie=[]}if(J.i>=J.pas.length){J.i=J.pas.length;J.la=0;pastime.label='';hudKey='';S?.presenter();afficher();tone(523,784,.18,'triangle',.08);tone(784,1046,.3,'triangle',.06);cheer?.(.4);return}const g=G[J.pas[J.i]];pastime.label=g.bouton;hudKey='';g.debut();afficher();J.hote?.pas?.(J.pas[J.i]);tone(440,587,.10,'triangle',.05)}
 let avantTenu=false,doigt=null,presse=0,cap=null;const D={la:false,neuf:false,lache:false,tenu:false,bouton:false,x:0,y:0}
 K.pas=d=>{if(!J)return;const g=G[J.pas[J.i]],tenu=!!held;D.neuf=!!doigt?.neuf;D.la=!!doigt&&!doigt.leve||D.neuf;D.lache=!!doigt?.leve;if(doigt){D.x=doigt.x;D.y=doigt.y;doigt.neuf=false;if(doigt.leve)doigt=null}D.bouton=tenu&&!avantTenu||presse>0;D.tenu=tenu;presse=0;avantTenu=tenu;S?.pas(d);if(J.mot&&(J.mot[1]-=d)<0)J.mot=null
  if(!g){J.la+=d;if(!J.carte&&J.la>(S?1.0:.1))clore();return}if(speech||J.attend)return;J.dort=tenu||D.la||D.bouton?0:J.dort+d
  {const m=manche8(),p=J.pas[J.i];if(p==='remue'){if(m.strength>.45){J.dort=0;if(cap!==null){const da=angleDiff(m.dir,cap);if(abs(da)>.02&&abs(da)<2.2){J.r.du+=min(1.2,abs(da));J.r.sens=Math.sign(da)}}cap=m.dir}else cap=null}else if(p==='dresse'&&J.v.main&&m.strength>.3){const q=J.v,h=m.dir-yaw,b=max(.02,S?.bord()||.12);q.x=clamp(q.x+sin(h)*d*.16*m.strength,-b,b);q.z=clamp(q.z+cos(h)*d*.16*m.strength,-b,b);const l=hypot(q.x,q.z);if(l>b){q.x*=b/l;q.z*=b/l}J.dort=0;S?.viser(q.x,q.z)}else if(p==='sale'&&!J.g.k&&J.g.t>2.0){if(m.strength>.5&&!J.g.pousse){J.g.pousse=1;J.g.vise=((J.g.vise||0)+(sin(m.dir-yaw)>0?-1:1)+3)%3;foley(900,600,.03,.04)}else if(m.strength<.3)J.g.pousse=0}}
  g.pas(d,D);if(J)montrer()}
 K.presser=()=>{presse++}
 K.cuisiner=(k,o={})=>{if(J||!RC[k]||pastime||C.dort()||!o.hote&&(!K.connue(k)||K.manque(k).length))return false;hush();if(a.ride)dismount(a);clearInput();held=false;avantTenu=false;doigt=null;J=K.jeu={k,o:RC[k],pas:[...RC[k].pas],i:-1,notes:[],serie:[],dort:0,tour:0,mot:null,carte:false,hote:o.hote||null,de:{x:a.x,z:a.z,h:a.h,yaw,pitch,ici:here}};S=null
  pastime={kind:'cuisine',label:'',step:K.pas,key(q){if(q==='leave'){K.quitter();return}if(!held&&!avantTenu)presse++},oeil:()=>S?S.oeil():false,end(){K.quitter()}};hudKey='';const lieu=o.lieu||(roomNow===rooms.logis?chezMoi():null);if(lieu)S=fournil13.dresser(J,lieu);if(S&&a.shadow.children[2])a.shadow.children[2].visible=false;suivant();return true}
 const caches=[],otes=[],chezMoi=()=>{const X0=home.x+2.7,Z0=home.z+home.d/2-1.52,gene=(x,z)=>abs(x-X0)<2.1&&z<Z0+.6&&z>Z0-3.6;if(typeof nidMeshes!=='undefined')for(const m of nidMeshes){const q=m.userData.nid,w=m.getWorldPosition(V()),p=toTown(w.x,w.z);if(m.visible&&!['tapis','mur','plafond'].includes(nidGoods[q.k]?.kind??'')&&gene(p.x,p.z)){m.visible=false;caches.push(m)}}for(const w of Object.values(roomNow?.murs||{}))w?.traverse?.(o=>{if(o.userData.pancarte9&&o.visible){o.visible=false;caches.push(o)}});for(let i=solids.length-1;i>=0;i--)if(typeof nidSolid!=='undefined'&&nidSolid.includes(solids[i])&&gene(solids[i].x,solids[i].z))otes.push(...solids.splice(i,1));return {x:X0,z:Z0,ry:0,r:roomNow,c:0xa8323a}}
 const ranger=()=>{S?.fin();S=null;for(const m of caches.splice(0))m.visible=true;solids.push(...otes.splice(0));const j=J,de=j?.de;J=K.jeu=null;a.pose=a.mise9=null;a.mine9=null;doigt=null;ecran12(false);if(a.shadow.children[2])a.shadow.children[2].visible=true;if(pastime?.kind==='cuisine')pastime=null;hudKey='';j?.hote?.fin?.();if(de&&roomNow){a.x=de.x;a.z=de.z;a.h=de.h;yaw=de.yaw;pitch=de.pitch;here=de.ici;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.()}}
 K.quitter=()=>{if(!J)return;hush();const carte=J.carte,chez=J.hote;ranger();if(!carte)say(chez?'Une autre fois, alors':'Tout est resté au panier. Le feu t\u2019attend',2.4)}
 const mots12=[['Fait avec amour. Ça compte double.','C\u2019est un peu bizarre. On se ressert.'],['Très bon. On lèche la cuillère.','Très bon. La marmite est d\u2019accord.'],['Un chef-d\u2019\u0153uvre. Même le feu s\u2019est tu.','Parfait. On ne dira à personne que c\u2019était facile.']]
 const clore=()=>{const {k,notes,hote}=J,n=moyenne(notes),e=n>.86?3:n>.62?2:1,neuve=!K.etat.m[k];J.carte=true;J.e=e;if(!hote){if(K.manque(k).length){K.quitter();return}payer(k)}K.etat.m[k]=max(K.etat.m[k]||0,e);K.etat.n[k]=min(9999,(K.etat.n[k]||0)+1);K.etat.p[k]=min(9,(K.etat.p[k]||0)+1);K.dernier={k,e,n};garder();a.cheerful=2.2;C.noter('cuisine',k);signal('cuisine',{k,etoiles:e,neuve,chez:hote?.id});annoncer();for(let i=0;i<e;i++)later(()=>tone(659+165*i,988+165*i,.16,'triangle',.07),180+170*i)
  const agir=f=>()=>{ranger();f?.()},L=hote?hote.actes(k,e,agir):[['À table !',agir(()=>K.manger(k))],['Le garder',agir(()=>say(typeof placard27==='object'?'Au chaud, sur ta desserte. Il est aussi dans ta besace':'Au chaud, dans ton livre. À manger ou à offrir',3))],['Sur ma table',agir(()=>K.poser(k))]];K.actes=L;if(dom)carte(k,e,neuve,hote?.mot?.(k,e)||mots12[e-1][floor(rand()*2)],L)}
 const moins=K.moins=k=>{if(!(K.etat.p[k]>0))return;if(!--K.etat.p[k])delete K.etat.p[k];garder()}
 for(const k in RC){const o=RC[k],[base,q={}]=o.manger||['soupe'];repas9.plats['plat_'+k]={...repas9.plats[base],e:(repas9.plats[base].e||1)*(['soupe','tisane'].includes(base)?1.28:1.14),...(base==='soupe'?{liquide:[.124,.044,o.teinte],vapeur:1}:{}),...q,nom:o.nom,word:o.mot};
 if(o.pour){const L=liens12[o.pour[0]];if(L){L.plat='plat:'+k;L.ohplat=o.pour[1]}}}
 {const avant=repas9.servir;repas9.servir=k=>{avant(k);const o=RC[k.slice(5)];if(!o?.garnir||!repas9.nappe||k!=='plat_'+o.k)return;const M=new Mason();o.garnir(M,.003);const m=M.build(repas9.nappe,{cast:false});m.userData.bare=m.userData.repas=true}}
 K.manger=k=>{if(!(K.etat.p[k]>0))return false;if(!eat('plat_'+k))return false;moins(k);return true}
 K.poser=k=>{if(!(K.etat.p[k]>0))return false;if(roomNow!==rooms.logis){say('On met la table chez soi, dans la grande salle',2.6);return false}const id='plat_'+k,deja=nidTous().flat().filter(o=>o.k===id).length+(nid.stock[id]||0);if(deja>=3){say('Déjà trois chez toi : la table fait la fière',2.8);return false}const o=nidRoom(id),table=o&&nidTable(o);if(!table){say('Il faut une place libre sur une table',2.6);return false}nid.stock[id]=(nid.stock[id]||0)+1;if(!nidTake(id))return false;moins(k);say(RC[k].nom+' est sur ta table',2.6);signal('cuisine',{k,pose:true});return true}
 {const avant=C.offrables;C.offrables=()=>[...Object.keys(K.etat.p).map(k=>({k:'plat:'+k,plat:k,nom:RC[k].nom,n:K.etat.p[k],prendre:()=>moins(k)})),...avant()]}
 {const avant=C.offrir;C.offrir=(n,q)=>{const s=avant(n,q);if(q.plat)C.noter('offre',q.plat);return s}}
 C.ligneGout=id=>{const L=liens12[id],k=L.plat?.slice(5);if(!k||!RC[k])return null;const su=!!C.etat.g[id]?.u,e=make('div','gout12');e.append(su?photo(k):make('i','mystere12','?'),make('p','',''));e.lastChild.append(make('strong','',su?RC[k].nom:'Un plat, aussi'),make('span','',su?'Son plat préféré. L\u2019assiette est revenue vide.':'Cuisine, et tends l\u2019assiette. Tu verras bien.'));return e}
 const porte12={id:'fourneaux',name:'Cuisiner',...inRoom('logis',2.7,1.66),facing:PI,inside:true,reach:1.12,open(){K.ouvrir()}};doors.push(porte12);K.porte=porte12
 K.ou=()=>{if(roomNow===rooms.logis)return {name:'La cheminée',x:porte12.x,z:porte12.z,reach:1};const d=doors.find(d=>d.id==='logis');return d?{name:'Ta cheminée, chez toi',x:d.x,z:d.z,reach:1.4}:null}
 let cadre=null,vuJ='';const ecran12=on=>{if(!dom)return;document.body.classList.toggle('cuisine12c',on);if(!on){cadre?.remove();cadre=null;vuJ=''}}
 const afficher=()=>{if(!dom||!J)return;ecran12(true);if(!cadre){cadre=make('div','');cadre.id='cuisine12';const tete=make('div','tete12c'),j=make('div','jauge12c'),bas=make('div','bas13c');cadre.o={tete,pas:make('ol',''),mot:make('p',''),dit:make('blockquote',''),pots:make('div','pots13c'),j,points:make('span','')};tete.append(make('strong','',J.o.nom),cadre.o.pas);j.append(make('i','zone12c'),make('b',''),cadre.o.points);bas.append(cadre.o.dit,cadre.o.pots,cadre.o.mot,j);cadre.append(tete,bas);document.body.append(cadre)}
  cadre.o.pas.replaceChildren(...J.pas.map((p,i)=>{const e=make('li',i<J.i?'fait12c':i===J.i?'la12c':'','');if(K.icone)e.append(K.icone(p));e.append(make('span','',G[p].nom));e.setAttribute('aria-label',G[p].nom);if(i===J.i)e.setAttribute('aria-current','step');return e}));vuJ='';montrer()}
 const montrer=()=>{if(!cadre||!J||J.carte)return;const g=G[J.pas[J.i]],q=g?g.jauge():{},mot=J.mot?.[0]||q.mot||(q.dit!==undefined?'':g?.aide)||'',cle=[mot,q.dit,q.pots?.join(),J.g?.vise,q.v?.toFixed(2),q.points?.join(),speech?1:0].join('|');if(cle===vuJ)return;vuJ=cle;const {mot:p,j:b,points,dit,pots}=cadre.o;p.textContent=speech?'':C.fr(mot);p.hidden=!p.textContent;dit.textContent=q.dit?C.fr('« '+q.dit+' »'):'';dit.hidden=!q.dit||!!speech
  const c9=q.pots?.join()||'';if(pots.c9!==c9){pots.c9=c9;pots.replaceChildren(...(q.pots||[]).map(k=>{const e=button(epices12[k][0],()=>G.sale.choisir(k),'pot13c s-'+k);return e}))}pots.hidden=!c9||!!speech;[...pots.children].forEach((e,i)=>e.classList.toggle('vise13c',J.g?.pousse!==undefined&&i===(J.g.vise||0)))
  b.hidden=!!speech||q.v===undefined&&!q.points;b.className='jauge12c'+(q.four?' four12c':'')+(q.v===undefined?' sans12c':q.points?' deux13c':'')+(q.zone?'':' libre12c');b.style.setProperty('--v',clamp(q.v||0));if(q.zone){b.style.setProperty('--a',q.zone[0]);b.style.setProperty('--b',q.zone[1])}points.replaceChildren(...(q.points||[]).map(c=>make('i',c?c+'12c':'')))}
 const carte=(k,e,neuve,phrase,L)=>{if(!cadre)afficher();cadre.className='fini13c';cadre.o.tete.hidden=true;const f=make('div','carte13c'),b=make('div','actes13c');b.append(...L.map(([l,fn],i)=>button(l,fn,i?'':'gold')));const s=make('span','etoiles13');for(let i=0;i<3;i++){const o=make('i',i<e?'oui13':'');o.style.setProperty('--i',i);s.append(o)}s.setAttribute('role','img');s.setAttribute('aria-label',e+' étoile'+(e>1?'s':'')+' sur 3');f.append(make('small','',neuve?'Une page de plus dans ton livre':e>=(K.etat.m[k]||0)?'Encore meilleur que la dernière fois':'Et un de plus'),make('strong','',RC[k].nom),s,make('p','',C.fr(phrase)),b);cadre.lastChild.replaceChildren(f);b.firstChild?.focus?.({preventScroll:true})}
 if(dom){const toile=()=>R.domElement
  document.addEventListener('pointerdown',e=>{if(!J||pastime?.kind!=='cuisine'||e.target!==toile()||speech||J.carte)return;e.stopImmediatePropagation();e.preventDefault();doigt={id:e.pointerId,x:e.clientX,y:e.clientY,neuf:true}},true)
  document.addEventListener('pointermove',e=>{if(!doigt||doigt.id!==e.pointerId)return;e.stopImmediatePropagation();doigt.x=e.clientX;doigt.y=e.clientY},true)
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(!doigt||doigt.id!==e.pointerId)return;e.stopImmediatePropagation();doigt.leve=true},true)}
 K.doigt=o=>{doigt=o}
 {const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='plat12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=metier9();RC[id].table(M);const m=M.build(g,{cast:false}),b=m.geometry.boundingSphere,q=max(.15,b.radius),oeil=[-.30*q*3.2,1+b.center.y+q*2.05,-q*3.0];g.rotation.y=.35;if(M.genreDe&&typeof matiereVitrine9==='function')m.material=matiereVitrine9(oeil);return [oeil,[0,1+b.center.y-.01,0]]}}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{K.etat.a=1;for(const k in RC){K.etat.m[k]??=2;K.etat.p[k]=2}garder()})})
}
//@@
