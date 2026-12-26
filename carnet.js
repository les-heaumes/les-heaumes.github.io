'use strict'
const carnet={etat:'appareil',refus:'',lus:0,envois:0},partie={courante:'libre',monde:'',vierge:{},volets:{}}
{
 const C=carnet,P='heaumes.',pages=new Map(),heures=new Map(),sales=new Set(),debut=Date.now(),existe9=o=>o!==undefined&&o!==null
 partie.communs=new Set(['taille','finesse','sang','vise','dirigee','appris','lecon','sansLecon','agres','amis','partage','heure','arene','niveau','habits','reading','essai','manette','muet'])
 partie.experience=new Set(['appris','lecon','sansLecon','agres','niveau','habits'])
 partie.prefixe=()=>{const p=partie.courante==='visite'?'v':partie.monde+(partie.courante==='libre'?'':partie.courante[0]);return p&&p+'_'}
 partie.clef=k=>partie.courante!=='visite'&&partie.communs.has(k)?(partie.monde&&partie.experience.has(k)?partie.monde+'_':'')+k:partie.prefixe()+k
 partie.parent=k=>({h_visage:'visage',v_visage:'visage',nh_visage:'n_visage'})[k]
 partie.volet=(k,relire,tenir)=>{partie.volets[k]={relire,tenir}}
 const S=(()=>{try{const s=globalThis.localStorage;s.getItem(P);return s}catch{return null}})()
 if(S)try{for(let i=0;i<S.length;i++){const k=S.key(i);if(k?.startsWith(P)&&k!==P+'heures~'&&k!==P+'place~')pages.set(k.slice(P.length),S.getItem(k))}for(const [k,h] of Object.entries(JSON.parse(S.getItem(P+'heures~'))||{}))if(Number.isFinite(h))heures.set(k,h)}catch{}
 C.vide=!pages.size
 let dater=0;const garder=(k,s)=>{if(!S)return;try{S.setItem(P+k,s)}catch{}if(!dater)dater=1,Promise.resolve().then(()=>{dater=0;try{S.setItem(P+'heures~',JSON.stringify(Object.fromEntries(heures)))}catch{}})}
 const passage=k=>k.startsWith('v_'),lourde=k=>/^(\w_)?oeuvre12-/.test(k);C.oublier=()=>{const L=[...pages.keys()].filter(passage);for(const k of L)pages.delete(k);return L.map(k=>k.slice(2))}
 C.lire=k=>{if(passage(k)&&!pages.has(k)&&!partie.parent(k))return partie.communs.has(k.slice(2))?C.lire(k.slice(2)):undefined;let s=pages.get(k);if(s===undefined&&S&&!S.length)try{s=S.getItem(P+k)??undefined}catch{}if(s===undefined)return partie.parent(k)?C.lire(partie.parent(k)):undefined;try{return JSON.parse(s)}catch{return undefined}}
 C.ecrire=(k,v)=>{const s=JSON.stringify(v);if(s===undefined||pages.get(k)===s)return false;pages.set(k,s);if(passage(k))return true;heures.set(k,Date.now());garder(k,s);if(!locales.has(k)&&!lourde(k)){sales.add(k);planifier()}return true}
 C.tenu=k=>{try{const s=S?S.getItem(P+k):null;return s!==null&&(!pages.has(k)||s===pages.get(k))}catch{return false}}
 C.loger=k=>{if(!S)return false;const t9=P+'place~';try{if(!C.tenu(k))throw 0;S.setItem(t9,'0'.repeat(80000));S.removeItem(t9);return true}catch{for(const q of [t9,P+k])try{S.removeItem(q)}catch{}return false}}
 C.clefs=()=>[...pages.keys()].filter(k=>!passage(k)&&!lourde(k))
 const locales=new Set(['finesse','reading'])
 let doc=null,cree=false,encours=false,attente=0,dernier=0,rates=0,relance=false
 const morceau=L=>Object.fromEntries(L.filter(k=>pages.has(k)).map(k=>[k,[pages.get(k),heures.get(k)||debut]]))
 async function envoyer(){
  if(!doc||encours||!sales.size)return false
  encours=true;clearTimeout(attente);attente=0;const L=[...sales];sales.clear();const le=Date.now()
  try{
   if(cree)await doc.update({le,p:morceau(L)});else{await doc.set({v:1,le,p:morceau(C.clefs().filter(k=>!locales.has(k)))});cree=true}
   C.etat='en ligne';C.refus='';C.envois++;rates=0;relance=false;return true
  }catch(e){
   for(const k of L)sales.add(k);const c=e?.code||'inconnu'
   if(c==='invalid_argument'&&cree&&!relance){relance=true;cree=false}
   else if(['invalid_argument','quota_exceeded','revoked','not_granted','capability_disabled','capability_removed'].includes(c)){doc=null;C.etat='appareil';C.refus=c}
   else rates++
   return false
  }finally{dernier=Date.now();encours=false;if(sales.size)planifier()}
 }
 function planifier(){if(!doc||attente||encours||typeof setTimeout!=='function')return;attente=setTimeout(()=>{attente=0;envoyer()},Math.max(900,dernier+Math.min(60e3,4000*2**Math.min(4,rates))-Date.now()))}
 C.envoyer=envoyer
 const voulus=new Set(['visage','nid','etages','taille','heure','sang','dirigee','vise','arene'])
 function reprendre(d,tard){
  const pris=[],p=d?.p&&typeof d.p==='object'?d.p:{}
  for(const [k,e] of Object.entries(p)){
   if(!Array.isArray(e)||typeof e[0]!=='string'||locales.has(k)||!/^[\w~]{1,40}$/.test(k))continue
   const la=+e[1]||0,ici=heures.get(k)||0;let s=e[0]
   if(pages.has(k)&&pages.get(k)===s){heures.set(k,Math.max(la,ici));continue}
   const neuf=C.vide&&ici>=debut
   if(pages.has(k)&&la<=ici&&!neuf){sales.add(k);continue}
   if(neuf&&voulus.has(k)&&tard){sales.add(k);continue}
   if(neuf&&tard&&C.fondre?.[k])try{s=JSON.stringify(C.fondre[k](JSON.parse(pages.get(k)),JSON.parse(s)));sales.add(k)}catch{}
   pages.set(k,s);heures.set(k,neuf?Date.now():la);garder(k,s);pris.push(k)
  }
  for(const k of C.clefs())if(!(k in p)&&!locales.has(k))sales.add(k)
  return pris
 }
 C.ouvrir=async()=>{
  try{
   if(typeof globalThis.claude?.use!=='function')return false
   const [db,user]=await Promise.all([globalThis.claude.use('db'),globalThis.claude.use('user')]),id=await user?.id?.();if(!db||!id)return false
   const d=db.doc('data/users/'+id+'/carnet'),s=await d.get();if(!s.exists&&s.metadata?.fromCache)return false
   cree=!!s.exists;const L=reprendre(cree?s.data():null,partie.lancee);C.lus=L.length;doc=d;C.etat='en ligne';if(partie.lancee&&L.length){if(partie.relire)partie.relire(L);else C.retard=L}if(sales.size)planifier();return true
  }catch(e){C.refus=e?.code||String(e?.message||e);return false}
 }
 if(typeof document==='object'&&typeof document.addEventListener==='function'){document.addEventListener('visibilitychange',()=>{if(document.hidden)envoyer()});if(globalThis.window?.addEventListener)globalThis.window.addEventListener('pagehide',()=>envoyer())}
}
