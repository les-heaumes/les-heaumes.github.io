'use strict'
const libres=[]
onmessage=async e=>{
 const {k,src,image,N,rendu}=e.data;if(rendu){if(libres.length<2)libres.push(rendu);return}
 try{
  let B=image;if(!B){const r=await fetch(src);if(!r.ok)throw r.status;B=await r.blob()}
  const img=await createImageBitmap(B),W=N+32,L=img.width,H=img.height,g=new OffscreenCanvas(L,H).getContext('2d',{willReadFrequently:true});if(L<2*N+64||H<2*N+64)throw L
  g.drawImage(img,0,0);img.close();const libre=libres.pop(),data=libre?.byteLength===N*N*4?new Uint8Array(libre):new Uint8Array(N*N*4);let s=0
  for(let q=0;q<4;q++){const px=g.getImageData(16+(q%2)*W,16+(q>>1)*W,N,N).data;for(let i=0,n=N*N;i<n;i++){const v=px[i*4];data[i*4+q]=v;if(!q)s+=v}}
  postMessage({k,data,clarte:s/N/N/255},[data.buffer])
 }catch{postMessage({k})}
}
