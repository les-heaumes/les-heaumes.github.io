'use strict'
const garde=new Map(),toiles=new Map(),M=1<<20
const passer=async(octets,Voie)=>{const v=new Voie('deflate-raw'),w=v.writable.getWriter();w.write(octets).catch(()=>{});w.close().catch(()=>{});return new Uint8Array(await new Response(v.readable).arrayBuffer())}
const faire={
 async plie({k,tampon,pas}){
  const I=new Int32Array(tampon),n=I.length,P=[];let o=0
  for(let a=0;a<n;a+=M){
   const m=Math.min(M,n-a),O=new Uint8Array(m*4),m2=2*m,m3=3*m
   for(let j=0,i=a;j<m;j++,i++){const v=I[i]-(i>=pas?I[i-pas]:0)|0,z=v<<1^v>>31;O[j]=z;O[j+m]=z>>>8;O[j+m2]=z>>>16;O[j+m3]=z>>>24}
   const p=await passer(O,CompressionStream);P.push([m,p]);o+=p.byteLength}
  garde.set(k,{n,pas,P});tampon.transfer?.(0)
  postMessage({k,quoi:'plie',octets:o})},
 async rend({k,quoi}){
  const g=garde.get(k);if(!g)throw k;const {n,pas,P}=g,I=new Int32Array(n);let a=0
  for(const [m,p] of P){
   const O=await passer(p,DecompressionStream),m2=2*m,m3=3*m;if(O.length!==m*4)throw O.length
   for(let j=0,i=a;j<m;j++,i++){const z=O[j]|O[j+m]<<8|O[j+m2]<<16|O[j+m3]<<24;I[i]=(z>>>1^-(z&1))+(i>=pas?I[i-pas]:0)}
   a+=m}
  if(quoi==='rend')garde.delete(k);postMessage({k,quoi,tampon:I.buffer},[I.buffer])},
 async peint({k,image}){const c=new OffscreenCanvas(image.width,image.height);c.getContext('2d').drawImage(image,0,0);image.close();const b=await c.convertToBlob();toiles.set(k,b);postMessage({k,quoi:'peint',octets:b.size})},
 async repeint({k}){const b=toiles.get(k);if(!b)throw k;const image=await createImageBitmap(b);postMessage({k,quoi:'repeint',image},[image])},
 async oublie({k}){toiles.delete(k);postMessage({k,quoi:'oublie'})}
}
faire.lit=faire.rend
let tour=Promise.resolve()
onmessage=e=>{const d=e.data;tour=tour.then(()=>faire[d.quoi](d)).catch(x=>postMessage({k:d.k,quoi:'non',de:d.quoi,mot:String(x&&x.message||x)}))}
