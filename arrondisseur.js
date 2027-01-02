'use strict'
const arrondisseur9=(()=>{const COIN=.26,DROIT=.80,BOMBE=.12,ENCRE=8
 const faire=function*(d9){

  const {min,max,hypot}=Math,{I,nI,A}=d9
  const P=A.position.array,N=A.normal.array,D9=A.dye?.array,Np=A.normal.normalized?1/127:1,n=A.position.array.length/3,W=new Int32Array(n);let w=0
  {const m=new Map(),q=v=>Math.round(v*8192)+65536;for(let i=0;i<n;i++){const k=(q(P[i*3])*131072+q(P[i*3+1]))*131072+q(P[i*3+2]);let r=m.get(k);if(r===undefined)m.set(k,r=w++);W[i]=r;if(i%3000===2999)yield}}
  const E=new Map(),G=new Map(),T=new Int32Array(nI),ea=[],eb=[],eg=[],en=[],gc=[];
  for(let i=0;i<nI;i+=3){for(let j=0;j<3;j++){const a=I[i+j],b=I[i+(j+1)%3],x=min(a,b),y=max(a,b),k=x*n+y;let e=E.get(k);if(e===undefined){E.set(k,e=ea.length);const wa=W[a],wb=W[b],s=wa<wb;ea.push(s?a:b);eb.push(s?b:a);en.push(0);const K=min(wa,wb)*w+max(wa,wb);let r=G.get(K);if(r===undefined){G.set(K,r=gc.length);gc.push([e])}else gc[r].push(e);eg.push(r)}en[e]++;T[i+j]=e}if(i%6000===5997)yield}
  const nG=gc.length,vive=new Uint8Array(nG),T0=new Int32Array(w).fill(-1),Tn=[],Tv=[],Cn=new Uint8Array(w),mx=new Float32Array(nG*3),ou=new Int32Array(w);for(let i=0;i<n;i++)ou[W[i]]=i
  let fond=null;if(D9){const pere=new Int32Array(w).map((_,i)=>i),f=i=>{while(pere[i]!==i)i=pere[i]=pere[pere[i]];return i};let la=false;for(let i=0;i<nI;i+=3)if(D9[I[i]*3]===ENCRE){la=true;const a=f(W[I[i]]);pere[f(W[I[i+1]])]=a;pere[f(W[I[i+2]])]=a}
   if(la){const aire=new Map();for(let i=0;i<nI;i+=3){if(D9[I[i]*3]!==ENCRE)continue;const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],k=f(W[I[i]]),q=aire.get(k)||[0,0];q[0]+=hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;q[1]++;aire.set(k,q)}fond=new Uint8Array(w);for(let i=0;i<w;i++){const q=aire.get(f(i));if(q&&q[1]<900*q[0])fond[i]=1}yield}}
  const cote=(e,o)=>{const a=ea[e]*3,b=eb[e]*3;o[0]=(N[a]+N[b])*Np;o[1]=(N[a+1]+N[b+1])*Np;o[2]=(N[a+2]+N[b+2])*Np;const l=hypot(o[0],o[1],o[2])||1;o[0]/=l;o[1]/=l;o[2]/=l;return o},n1=[0,0,0],n2=[0,0,0]
  for(let r=0;r<nG;r++){if(r%3000===2999)yield;const L=gc[r],e0=L[0],a=ea[e0]*3,b=eb[e0]*3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],l=hypot(dx,dy,dz);mx[r*3]=(P[a]+P[b])/2;mx[r*3+1]=(P[a+1]+P[b+1])/2;mx[r*3+2]=(P[a+2]+P[b+2])/2
   let lisse=false;for(const e of L)if(en[e]>1){lisse=true;break}
   if(!lisse&&L.length>1)for(let i=0;i<L.length&&!lisse;i++){cote(L[i],n1);for(let j=i+1;j<L.length;j++){cote(L[j],n2);if(n1[0]*n2[0]+n1[1]*n2[1]+n1[2]*n2[2]>.90){lisse=true;break}}}
   if(fond&&D9[ea[e0]*3]===ENCRE&&fond[W[ea[e0]]])continue
   if(l>1e-6&&lisse){let X=0,Y=0,H=0,c=0;for(const e of L){const p=ea[e]*3,q=eb[e]*3,w0=(dx*N[p]+dy*N[p+1]+dz*N[p+2])*Np*Np,w1=-(dx*N[q]+dy*N[q+1]+dz*N[q+2])*Np*Np;X-=w0*N[p]+w1*N[q];Y-=w0*N[p+1]+w1*N[q+1];H-=w0*N[p+2]+w1*N[q+2];c++}
    const k=1/(8*c);X*=k;Y*=k;H*=k;const d=hypot(X,Y,H),z=d>BOMBE*l?BOMBE*l/d:1;mx[r*3]+=X*z;mx[r*3+1]+=Y*z;mx[r*3+2]+=H*z}
   else if(l>1e-6){vive[r]=1;const wa=W[ea[e0]],wb=W[eb[e0]];for(const [u,v] of [[wa,wb],[wb,wa]]){Tn.push(T0[u]);Tv.push(v);T0[u]=Tn.length-1;if(Cn[u]<200)Cn[u]++}}}
  const tan=(u,v,o)=>{const p=ou[u]*3,q=ou[v]*3;let x=P[q]-P[p],y=P[q+1]-P[p+1],z=P[q+2]-P[p+2];const l=hypot(x,y,z)||1;x/=l;y/=l;z/=l;o[0]=x;o[1]=y;o[2]=z;if(Cn[u]<2)return o;let c=Cn[u]===2?COIN:DROIT,X=0,Y=0,H=0,m=0
   for(let k=T0[u];k>=0;k=Tn[k]){if(Tv[k]===v)continue;const t=ou[Tv[k]]*3,a=P[p]-P[t],b=P[p+1]-P[t+1],d=P[p+2]-P[t+2],n=hypot(a,b,d)||1,e=(x*a+y*b+z*d)/n;if(e>c){c=e;X=a/n;Y=b/n;H=d/n;m=n}}if(!m)return o
   x=x*m+X*l;y=y*m+Y*l;z=z*m+H*l;const k=hypot(x,y,z)||1;o[0]=x/k;o[1]=y/k;o[2]=z/k;return o}
  for(let r=0;r<nG;r++){if(!vive[r])continue;const e=gc[r][0],u=W[ea[e]],v=W[eb[e]],a=ou[u]*3,b=ou[v]*3,l=hypot(P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2])/8;tan(u,v,n1);tan(v,u,n2);let X=(n1[0]+n2[0])*l,Y=(n1[1]+n2[1])*l,H=(n1[2]+n2[2])*l;const d=hypot(X,Y,H),z=d>BOMBE*l*8?BOMBE*l*8/d:1;mx[r*3]+=X*z;mx[r*3+1]+=Y*z;mx[r*3+2]+=H*z;if(r%3000===2999)yield}
  const nE=ea.length,n9=n+nE,F={attributes:{}}
  for(const k in A){const B=A[k],s=B.itemSize,S=B.array,D=new S.constructor(n9*s);D.set(S.subarray(0,n*s));const entier=!(S instanceof Float32Array);F.attributes[k]={array:D,itemSize:s,normalized:B.normalized};if(k==='skinIndex'||k==='skinWeight')continue
   for(let e=0;e<nE;e++){const a=ea[e],b=eb[e],o=(n+e)*s
    if(k==='position'){const r=eg[e]*3;D[o]=mx[r];D[o+1]=mx[r+1];D[o+2]=mx[r+2]}
    else if(k==='normal'){const X=S[a*3]+S[b*3],Y=S[a*3+1]+S[b*3+1],H=S[a*3+2]+S[b*3+2],f=(entier?127:1)/(hypot(X,Y,H)||1);D[o]=X*f;D[o+1]=Y*f;D[o+2]=H*f}
    else for(let c=0;c<s;c++){const x=S[a*s+c],y=S[b*s+c];D[o+c]=x===y||k==='dye'&&c===0?x:entier?Math.round((x+y)/2):(x+y)/2}
    if(e%6000===5999)yield}}
  if(A.skinIndex&&A.skinWeight){const si=A.skinIndex.array,sw=A.skinWeight.array,di=F.attributes.skinIndex.array,dw=F.attributes.skinWeight.array,L=[];for(let e=0;e<nE;e++){const a=ea[e]*4,b=eb[e]*4,o=(n+e)*4;let pareil=true;for(let c=0;c<4;c++)if(si[a+c]!==si[b+c]||sw[a+c]!==sw[b+c]){pareil=false;break}
    if(pareil){for(let c=0;c<4;c++){di[o+c]=si[a+c];dw[o+c]=sw[a+c]}continue}
    L.length=0;for(const q of [a,b])for(let c=0;c<4;c++){const p=sw[q+c];if(!p)continue;const x=L.find(x=>x[0]===si[q+c]);if(x)x[1]+=p;else L.push([si[q+c],p])}L.sort((x,y)=>y[1]-x[1]);L.length=min(L.length,4);const t9=L.reduce((x,y)=>x+y[1],0)||1,un=sw instanceof Float32Array?1:255;for(let c=0;c<4;c++){di[o+c]=L[c]?L[c][0]:0;dw[o+c]=L[c]?L[c][1]/t9*un:0}}yield}
  else if(A.skinIndex){const si=A.skinIndex.array,s=A.skinIndex.itemSize,di=F.attributes.skinIndex.array;for(let e=0;e<nE;e++)for(let c=0;c<s;c++)di[(n+e)*s+c]=si[ea[e]*s+c]}
  const J=new (n9>65535?Uint32Array:Uint16Array)(nI*4);for(let i=0;i<nI;i+=3){const a=I[i],b=I[i+1],c=I[i+2],x=n+T[i],y=n+T[i+1],z=n+T[i+2],o=i*4;J[o]=a;J[o+1]=x;J[o+2]=z;J[o+3]=x;J[o+4]=b;J[o+5]=y;J[o+6]=z;J[o+7]=y;J[o+8]=c;J[o+9]=x;J[o+10]=y;J[o+11]=z}
  F.index=J;return F}
 return {faire}})()
if(typeof importScripts==='function'&&typeof document==='undefined')onmessage=e=>{const d=e.data;try{const k=arrondisseur9.faire(d);let r;while(!(r=k.next()).done);const F=r.value;if(F)postMessage({id:d.id,F},[...Object.values(F.attributes).map(q=>q.array.buffer),F.index.buffer]);else postMessage({id:d.id,F:null})}catch(x){postMessage({id:d.id,F:null,mot:String(x?.message||x)})}}
