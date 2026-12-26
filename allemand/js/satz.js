/* Phrases à construire : mots bruts, formes proposées, contrôle de l'ordre. Sans dépendance à la page. */
(function(root){
const L=root.L||(typeof require!=='undefined'?require('./lib.js'):null);
const V=()=>root.VERBEN||{};
const uniq=a=>[...new Set(a.filter(Boolean))];
/* « mein>mein | aufstehen>steht+auf | // » → [{raw, right:[…]}] */
function steine(x){
  return x.m.split(' | ').map((t,i)=>{if(t==='//')return {trenn:1,i};const p=t.split('>');const raw=p[0];return {i,raw,right:p.length>1?p[1].split('+'):[raw],wahl:p.length>1,v:!!V()[raw]};});
}
const rein=s=>s.replace(/\|[A-Z]/g,'').replace(/ ([.,?!])/g,'$1').trim();
const loesungen=x=>{const a=[rein(x.s),...x.v],o=x.o||{};for(const k in o)for(const z of o[k])for(const s of a.slice())if(s.includes(k))a.push(s.replace(k,z));return a;};
const FAM={ein:['ein','eine','einen','einem','einer'],mein:['mein','meine','meinen','meinem','meiner'],dein:['dein','deine','deinen','deinem','deiner'],kein:['kein','keine','keinen','keinem'],unser:['unser','unsere','unseren','unserem','unserer'],jed:['jeder','jede','jeden','jedem','jedes'],letzt:['letzte','letzten','letzter','letztes'],welch:['welche','welcher','welchen','welches']};
const PRP={'zu die':['zur','zum','zu die'],'zu das':['zum','zur','zu das'],'zu der':['zum','zur','zu den'],'an der':['am','an den','an die'],'an das':['am','ans','an der'],'in der':['im','in den','in der','ins'],'in die':['in die','in der','im','ins'],'in das':['ins','im','in der','in den']};
/* formes proposées pour un mot brut ; chaque proposition est une liste de pièces */
function formen(st,zeit){
  const {raw,right}=st,R=right.join('+');let o=[];const v=V()[raw];
  if(v){
    const [,f0,aux,pp,part]=v,f=f0.map(y=>y.split(' ')[0]),inf=raw,stamm=part?raw.slice(part.length):raw,wz=stamm.replace(/e?n$/,'');
    if(right.length===2&&zeit==='PERFEKT'){
      const a=right[0],h=['habe','hast','hat','haben','habt','haben'],s=['bin','bist','ist','sind','seid','sind'];const j=h.indexOf(a)>=0?h.indexOf(a):s.indexOf(a),anders=h.indexOf(a)>=0?s[j]:h[j];
      /* participe faux, mais plausible */
      const falsch=(()=>{if(part&&pp.startsWith(part+'ge'))return 'ge'+raw.replace(/en$/,/t$/.test(pp)?'t':'en');if(/^ge/.test(pp))return /en$/.test(pp)?('ge'+wz+(/[dt]$/.test(wz)?'et':'t')):('ge'+wz+'en');return 'ge'+pp;})();
      const pers=a==='hat'||a==='ist'?(h.includes(a)?'haben':'sind'):(h.includes(a)?'hat':'ist');
      o=[[a,pp],[anders,pp],[a,falsch===pp?raw:falsch],[pers,pp]];
    }else if(right.length===2){
      const k=f.indexOf(right[0]);o=[right,[part+right[0]],[raw]];const w=f.find((y,i)=>i!==k&&y!==right[0]&&y!==stamm);if(w)o.push([w,part]);
    }else{
      const w=[];const reg=wz+(/[dt]$/.test(wz)?'et':'t');
      if(!part&&/^[a-zäöüß]+$/.test(reg)&&reg!==right[0]&&!['sein','haben','werden','wissen'].includes(raw)&&!/^(können|müssen|dürfen|wollen|sollen|mögen|möchten)$/.test(raw))w.push(reg);
      if(part){o=[right,[part+f[2]],[stamm,part],[f[2],part]];const seen2=new Set();return o.filter(a=>{const k=a.join('+');if(seen2.has(k))return false;seen2.add(k);return true;});}
      for(const i of [2,0,3,1,4])w.push(part?'':f[i]);w.push(inf);
      o=[right,...uniq(w).filter(y=>y!==right[0]).slice(0,3).map(y=>[y])];
    }
  }else if(/^\d/.test(raw)){
    const [h,m]=raw.split(':').map(Number);const c=[L.uhr(h,m),L.uhr(h-1,m),L.uhr(m?h:h+1,(60-m)%60),L.uhr(h+1,m),L.uhr(h-1,30)];o=uniq([right[0],...c]).slice(0,4).map(y=>[y]);
  }else if(/Possessivartikel/.test(raw)){
    const b=raw.startsWith('er')?'sein':'ihr',o2=b==='sein'?'ihr':'sein',e=right[0].slice(b.length);o=uniq([right[0],b,b+'e',b+'em',b+'er',b+'en']).filter((y,i)=>i<4).concat(o2+e).map(y=>[y]);
  }else if(/-$/.test(raw)){const w=FAM[raw.slice(0,-1)]||[right[0]];o=uniq([right[0],...w]).map(y=>[y]);}
  else if(PRP[raw]){o=uniq([right[0],...PRP[raw]]).map(y=>[y]);}
  else if(/^(der|die|das)$/.test(raw)){o=uniq([right[0],raw,'der','die','das','den','dem']).slice(0,5).map(y=>[y]);}
  else if(FAM[raw]){o=uniq([right[0],...FAM[raw]]).map(y=>[y]);}
  else if(raw==='ich'){o=['mir','mich','ich','mein'].map(y=>[y]);}
  else if(raw==='Freunde'){o=['Freunden','Freunde','Freund'].map(y=>[y]);}
  else o=[right,[raw]];
  const seen=new Set();return o.filter(a=>{const k=a.join('+');if(seen.has(k))return false;seen.add(k);return true;});
}
/* ---- groupes de mots d'une proposition ---- */
const DET=/^(der|die|das|den|dem|ein\w*|mein\w*|dein\w*|sein(e\w*)?|ihr\w*|unser\w*|kein\w*|jed\w*|letzt\w*|welch\w*|viel\w*|zwei|drei)$/i;
const PR=/^(in|im|ins|an|am|auf|zu|zum|zur|mit|bei|beim|von|vom|nach|aus|für|ohne|durch|gegen|um|seit)$/i;
const VERBIND=/^(und|aber|denn|oder)$/i;
/* groupes à garder entiers, que les règles générales couperaient */
const GANZ={P11:['bis 8 Uhr'],Q11:['Um wie viel Uhr'],D7:['Herr Weber'],H5:['Der Zug nach Köln'],F6:['noch nicht']};
function satzteile(woerter,ganz){ // [{w,r}] sans ponctuation → {V, E, gr:[[…]], kopf}
  const gr=[];let kopf='';let i=0;const n=woerter.length;const roh=[];
  if(VERBIND.test(woerter[0].w)){kopf=woerter[0].w;i=1;}
  let v=null,e=[];
  while(i<n){
    const fest=(ganz||[]).map(z=>z.split(' ')).find(z=>z.every((y,j)=>woerter[i+j]&&woerter[i+j].w===y));if(fest){gr.push(fest);i+=fest.length;continue;}
    const t=woerter[i];if(t.r==='V'){v={pos:gr.length};roh.push('V');i++;continue;}if(t.r==='E'){e.push(t.w);i++;continue;}
    const g=[t.w];const nomen=w=>/^[A-ZÄÖÜ]/.test(w);
    const uhr=()=>{/* um + heure */while(i+1<n&&/^(halb|Viertel|vor|nach|fünf|zehn|zwanzig|\d+|eins|zwei|drei|vier|sechs|sieben|acht|neun|elf|zwölf|Uhr|dreißig)$/.test(woerter[i+1].w)&&!woerter[i+1].r){g.push(woerter[++i].w);}};
    if(/^um$/i.test(t.w)){uhr();}
    else if(PR.test(t.w)||DET.test(t.w)){
      while(i+1<n&&!woerter[i+1].r.match(/[VE]/)){const w=woerter[i+1].w;const vor=g[g.length-1];if(nomen(vor)&&g.length>1)break;if(DET.test(vor)&&PR.test(w))break;g.push(w);i++;}
      if(/^(jed|letzt)/i.test(g[0])===false&&/^(am)$/i.test(g[0])&&g.length===1&&i+1<n){g.push(woerter[++i].w);}
    }else if(/^sehr$/i.test(t.w)&&i+1<n){g.push(woerter[++i].w);}
    gr.push(g);i++;
  }
  return {kopf,gr,vpos:v?v.pos:0,E:e};
}
const teile=x=>{ // découpe en propositions à la virgule ou au mot de liaison
  const ts=x.s.split(' ').map(t=>{const [w,r]=t.split('|');return {w,r:r||''};}).filter(t=>!/^[.?!]$/.test(t.w));
  const out=[[]];for(const t of ts){if(t.w===','){out.push([]);continue;}if(VERBIND.test(t.w)&&out[out.length-1].length&&x.c==='K'){out.push([t]);continue;}out[out.length-1].push(t);}
  return out.map(a=>satzteile(a,GANZ[x.id]));
};
/* ordre : 2 répertorié, 1 conforme aux règles, 0 faux avec la raison */
function ordnung(x,woerter){
  const low=a=>a.join(' ').toLowerCase();const t=L.tokens(L.pre(woerter.join(' '))).map(w=>w.toLowerCase());
  for(const s of loesungen(x))if(low(L.tokens(L.pre(s)))===t.join(' '))return {ok:2,ref:s};
  /* contrôle par règles, proposition par proposition */
  const cl=teile(x),roll=x.s.split(' ').map(z=>z.split('|'));let rest=t.slice(),warum='';
  const verb=roll.filter(z=>z[1]==='V').map(z=>z[0].toLowerCase());
  for(let c=0;c<cl.length;c++){
    const p=cl[c],anz=p.gr.reduce((a,g)=>a+g.length,0)+1+p.E.length+(p.kopf?1:0);let w=rest.splice(0,anz);
    if(p.kopf){if(w[0]!==p.kopf.toLowerCase())return {ok:0,warum:`${p.kopf} ouvre la deuxième phrase.`};w=w.slice(1);}
    const e=p.E.map(z=>z.toLowerCase());if(e.length){const s=w.slice(-e.length);if(s.join(' ')!==e.join(' '))return {ok:0,warum:`${p.E.join(' ')} va au terminus, tout à la fin.`};w=w.slice(0,-e.length);}
    /* relire la suite en groupes entiers */
    const gl=p.gr.map(g=>L.tokens(g.join(' ')).map(z=>z.toLowerCase()).join(' '));const folge=[];let i=0;
    while(i<w.length){if(w[i]===verb[c]&&!folge.includes('V')){folge.push('V');i++;continue;}
      const k=gl.map((g,j)=>[g,j]).filter(([g,j])=>!folge.includes(j)&&w.slice(i,i+g.split(' ').length).join(' ')===g).sort((a,b)=>b[0].length-a[0].length)[0];
      if(!k)return {ok:0,warum:'Un groupe de mots est séparé : '+p.gr.map(g=>g.join(' ')).filter(g=>g.includes(' ')).join(', ')+'.'};folge.push(k[1]);i+=k[0].split(' ').length;}
    const vp=folge.indexOf('V');const soll=p.vpos;
    if(vp!==soll)return {ok:0,warum:p.kopf&&vp===0?`${p.kopf} ne prend pas de place : un groupe, puis ${verb[c]}.`:soll===0?`Question sans mot interrogatif : ${roll.find(z=>z[1]==='V')[0]} vient en tête.`:`Voie 2 : un seul groupe avant ${verb[c]}.`};
    /* mot interrogatif en tête */
    if(x.q&&soll===1&&folge[0]!==0)return {ok:0,warum:'Le mot interrogatif ouvre la question.'};
    /* sujet : premier groupe, ou juste après le verbe */
    const sj=p.gr.findIndex(g=>subjekt(x,g));if(sj>=0){const q=folge.indexOf(sj);if(q!==0&&q!==vp+1)return {ok:0,warum:`Le sujet se place juste avant ou juste après le verbe : ${p.gr[sj].join(' ')}.`};}
    /* pronom complément : juste après le verbe et le sujet */
    const pj=p.gr.findIndex(g=>g.length===1&&OBJ.test(g[0]));if(pj>=0){const q=folge.indexOf(pj),frei=q===0||q===vp+1||(q===vp+2&&folge[vp+1]===sj);if(!frei)return {ok:0,warum:`${p.gr[pj][0]} se place juste après le verbe et le sujet.`};}
    /* nicht garde sa place */
    const ni=p.gr.findIndex(g=>g.includes('nicht'));if(ni>=0){const nach=ni+1<p.gr.length?ni+1:'fin',q=folge.indexOf(ni);const ist=q+1<folge.length?folge[q+1]:'fin';if(q===0||ist!==nach)return {ok:0,warum:p.gr[ni].join(' ')+' se place '+(nach==='fin'?(p.E.length?'devant '+p.E.join(' '):'à la fin'):'devant '+p.gr[nach].join(' '))+'.'};}
  }
  return {ok:1,ref:rein(x.s)};
}
/* sujet : pronom, ou groupe marqué N, ou nom seul accordé au verbe */
const SUB=/^(ich|du|er|es|wir|ihr|sie|man|wer)$/i,OBJ=/^(mir|mich|dir|dich|ihm|ihn|uns|euch)$/i;
function subjekt(x,g){if((SUB.test(g[0])&&g.length===1)||/^(Lena|Paul|Anna|Herr|Frau)$/.test(g[0]))return true;if(PR.test(g[0]))return false;const r=x.s.split(' ').map(z=>z.split('|'));const m=r.find(z=>z[1]==='N'&&z[0].toLowerCase()===g[0].toLowerCase());return !!m&&(g.length===1||r.some(z=>z[0]===g[g.length-1]));}
/* ---- phrase écrite librement ---- */
function pruefSatz(x,text){
  const acc=loesungen(x),v=L.vergleiche(text,acc),punkt=/[.?!]\s*$/.test(text.trim());
  const w=L.tokens(L.pre(text)),roll=x.s.split(' ').map(z=>{const [a,b]=z.split('|');return {w:a,r:b||''};}).filter(z=>!/^[.,?!]$/.test(z.w));
  if(v.ok)return {ok:v.ok,note:v.note,mots:v.mots||[],ref:v.ref,krit:{verb:1,ordnung:1,fall:1,sorgfalt:v.note||!punkt?0:1},punkt};
  /* rapprocher chaque mot écrit du mot attendu */
  const soll=L.tokens(L.pre(rein(x.s))).map(s=>({s,frei:1})),near=(a,b)=>L.bare(a)===L.bare(b)?3:(verwandt(a,b)?1:0);
  const paar=w.map(a=>{const q=soll.find(z=>z.frei&&z.s.toLowerCase()===a.toLowerCase());if(q){q.frei=0;return q.s;}return null;});
  w.forEach((a,i)=>{if(paar[i])return;const q=soll.filter(z=>z.frei).map(z=>[near(a,z.s),z]).filter(z=>z[0]).sort((m,n)=>n[0]-m[0])[0];if(q){q[1].frei=0;paar[i]=q[1].s;}});
  const alle=soll.every(z=>!z.frei)&&paar.every(Boolean);
  const ord=alle?ordnung(x,paar):{ok:0,warum:soll.some(z=>z.frei)?'Il manque : '+soll.filter(z=>z.frei).map(z=>z.s).join(', ')+'.':'Un mot de trop.'};
  const hat=s=>w.some(a=>a.toLowerCase()===s.toLowerCase());
  /* verbe à particule laissé en un seul mot */
  if(!alle){const vs=roll.filter(z=>z.r==='V'),es=roll.filter(z=>z.r==='E');for(const e of es)for(const v1 of vs)if(hat(e.w+v1.w)&&!hat(v1.w))ord.warum=`Le verbe se sépare : ${v1.w} … ${e.w}.`;}
  const verb=roll.filter(z=>z.r==='V'||z.r==='E').every(z=>hat(z.w)),fall=roll.filter(z=>/[NAD]/.test(z.r)).every(z=>hat(z.w));
  const formOk=alle&&w.every((a,i)=>a.toLowerCase()===paar[i].toLowerCase());
  /* soin : majuscules, trémas, point final ; une faute déjà comptée (verbe, article) ne compte pas deux fois */
  const mark=s=>roll.some(z=>z.r&&z.w===s);
  const sorg=w.every((a,i)=>{const p=paar[i];if(!p||a===p)return true;if(a.toLowerCase()===p.toLowerCase())return (i===0&&/^[A-ZÄÖÜ]/.test(a))||(p===soll[0].s&&!istNomen(p));return L.bare(a)!==L.bare(p)||mark(p);})&&punkt?1:0;
  if(formOk&&ord.ok)return {ok:1,note:'ord',mots:[],ref:rein(x.s),eigen:1,krit:{verb:1,ordnung:1,fall:1,sorgfalt:sorg},punkt};
  return {ok:0,ref:ord.ref&&ord.ok===2?ord.ref:v.ref,warum:ord.ok?'':ord.warum,krit:{verb:verb?1:0,ordnung:ord.ok?1:0,fall:fall?1:0,sorgfalt:sorg},punkt,fehlt:!alle};
}
const istNomen=w=>!DET.test(w)&&!PR.test(w)&&!SUB.test(w)&&/^[A-ZÄÖÜ]/.test(w);
/* deux formes du même mot : même déterminant ou même verbe */
function verwandt(a,b){a=a.toLowerCase();b=b.toLowerCase();
  const D=[/^(der|die|das|den|dem)$/,/^ein(e|en|em|er|es)?$/,/^mein/,/^dein/,/^(sein(e|en|em|er)?|ihr(e|en|em|er)?)$/,/^unser/,/^kein/,/^jed/,/^letzt/,/^welch/,/^(im|in|ins)$/,/^(am|an|ans)$/,/^(zu|zum|zur)$/,/^(ich|mich|mir)$/];
  for(const r of D)if(r.test(a)&&r.test(b))return true;
  for(const inf in V()){const v=V()[inf],alle=[inf,...v[1],v[3],inf.replace(v[4],'')].map(z=>z.toLowerCase());if(alle.includes(a)&&alle.includes(b))return true;}
  const AUX=['habe','hast','hat','haben','habt','bin','bist','ist','sind','seid'];if(AUX.includes(a)&&AUX.includes(b))return true;
  return a.length>4&&b.length>4&&a.slice(0,4)===b.slice(0,4);}
const S={steine,rein,loesungen,formen,teile,ordnung,pruefSatz};
if(typeof module!=='undefined'&&module.exports)module.exports=S;else root.SATZ=S;
})(typeof window!=='undefined'?window:globalThis);
