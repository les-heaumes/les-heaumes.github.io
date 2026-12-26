/* Nombres et heures en allemand, comparaison de réponses. Fonctions sans dépendance, testées hors de la page. */
(function(root){
const E=["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"];
const Z=["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
/* nombre -> lettres (0 à 999 999) ; ein : forme devant un nom (ein Euro, einundzwanzig Euro) */
function zahl(n){
  if(n<20) return E[n];
  if(n<100){const u=n%10,d=(n-u)/10;return u?(u===1?"ein":E[u])+"und"+Z[d]:Z[d];}
  if(n<1000){const r=n%100,h=(n-r)/100;return (h===1?"ein":E[h])+"hundert"+(r?zahl(r):"");}
  const r=n%1000,t=(n-r)/1000;let a=zahl(t);if(/eins$/.test(a))a=a.slice(0,-1);
  return a+"tausend"+(r?zahl(r):"");
}
const zahlEin=n=>{const w=zahl(n);return /eins$/.test(w)?w.slice(0,-1):w;};
/* toutes les écritures admises d'un nombre */
function zahlVarianten(n){
  const w=zahl(n),s=new Set([w]);
  const add=f=>{for(const x of [...s]) s.add(f(x));};
  add(x=>x.replace(/^einhundert/,"hundert")); add(x=>x.replace(/^eintausend/,"tausend"));
  add(x=>x.replace(/tausendeinhundert/,"tausendhundert"));
  add(x=>x.replace(/hundert(?=(eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)$)/,"hundertund"));
  if(n>1000&&n%1000>0&&n%1000<100) add(x=>x.replace(/tausend(?!und)/,"tausendund"));
  return [...s];
}
/* année lue à l'allemande */
function jahr(n){ if(n>=1100&&n<2000){const r=n%100,h=(n-r)/100;return zahl(h)+"hundert"+(r?zahl(r):"");} return zahl(n); }
/* prix en centimes */
function preis(c){const e=Math.floor(c/100),r=c%100;if(!e)return zahlEin(r)+" Cent";return zahlEin(e)+" Euro"+(r?" "+zahl(r):"");}
/* heure courante, par pas de cinq minutes */
const H=h=>E[(h%12)||12];
function uhr(h,m){
  const a=H(h),b=H(h+1);
  switch(m){
    case 0:return (a==="eins"?"ein":a)+" Uhr"; case 5:return "fünf nach "+a; case 10:return "zehn nach "+a; case 15:return "Viertel nach "+a;
    case 20:return "zwanzig nach "+a; case 25:return "fünf vor halb "+b; case 30:return "halb "+b; case 35:return "fünf nach halb "+b;
    case 40:return "zwanzig vor "+b; case 45:return "Viertel vor "+b; case 50:return "zehn vor "+b; case 55:return "fünf vor "+b;
  }
}
/* heure officielle, sur 24 heures */
function uhrOff(h,m){return zahlEin(h)+" Uhr"+(m?" "+zahl(m):"");}
/* toutes les lectures admises d'une heure (h sur 24) */
function uhrVarianten(h,m){
  const a=H(h),b=H(h+1),s=[uhr(h,m),uhrOff(h,m),uhrOff((h%12)||12,m)];
  if(m===0){s.push(a);}
  if(m===20)s.push("zehn vor halb "+b); if(m===40)s.push("zehn nach halb "+b);
  if(m===25)s.push("fünfundzwanzig nach "+a); if(m===35)s.push("fünfundzwanzig vor "+b);
  if(m===5||m===10||m===20||m===25){const w={5:"fünf",10:"zehn",20:"zwanzig",25:"fünfundzwanzig"}[m];s.push(w+" Minuten nach "+a);}
  if(m===35||m===40||m===50||m===55){const w={35:"fünfundzwanzig",40:"zwanzig",50:"zehn",55:"fünf"}[m];s.push(w+" Minuten vor "+b);}
  if(h===0&&m===0)s.push("Mitternacht","vierundzwanzig Uhr"); if(h===12&&m===0)s.push("Mittag");
  return [...new Set(s)];
}
/* ---- comparaison de textes ---- */
const DIG={};for(let i=0;i<=12;i++)DIG[i]=E[i]; DIG[14]=E[14];DIG[16]=E[16];DIG[17]=E[17];DIG[20]="zwanzig";
const strip=s=>String(s||"").normalize("NFC").replace(/[\u2018\u2019\u00B4`]/g,"'").replace(/[.,?!;:«»"„“”…()]/g," ").replace(/[\u2013\u2014]/g,"-").replace(/\s+/g," ").trim();
const tokens=s=>strip(s).split(" ").filter(Boolean).map(t=>DIG[t]||t);
const low=s=>s.toLowerCase();
const loose=s=>low(s).replace(/ß/g,"ss").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue");
/* sans trémas du tout : « fur » pour « für » */
const bare=s=>low(s).replace(/ß/g,"ss").replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u");
/* « 7.15 Uhr » et « 7:15 » protégés avant strip */
const pre=s=>String(s||"").replace(/(\d{1,2})[.:h](\d{2})\s*(Uhr)?/g,(m,a,b)=>uhrOff(+a,+b));
/* résultat : 0 faux, 1 juste avec un soin à apporter, 2 juste. note : ce qu'il faut soigner */
function vergleiche(rep,accept){
  const r=tokens(pre(rep)); let best={ok:0,note:"",ref:accept[0],d:99};
  for(const a of accept){
    const t=tokens(pre(a));
    if(r.join(" ")===t.join(" ")) return {ok:2,note:"",ref:a,d:0};
    if(r.length===t.length){
      if(low(r.join(" "))===low(t.join(" "))){
        const w=t.filter((x,i)=>x!==r[i]); best={ok:1,note:"cap",mots:w,ref:a,d:0}; continue;
      }
      if(loose(r.join(" "))===loose(t.join(" "))){ if(best.ok<1||best.note!=="cap"){const w=t.filter((x,i)=>loose(x)===loose(r[i])&&low(x)!==low(r[i]));best={ok:1,note:"uml",mots:w,ref:a,d:0};} continue; }
    }
    if(best.ok<1){const d=dist(r.map(low),t.map(low)); if(d<best.d) best={ok:0,note:"",ref:a,d};}
  }
  return best;
}
/* distance d'édition sur les mots */
function dist(a,b){const m=a.length,n=b.length,D=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)D[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return D[m][n];}
/* alignement mot à mot : renvoie la liste [mot écrit, mot attendu] */
function aligne(rep,ref){
  const a=tokens(pre(rep)),b=tokens(pre(ref)),m=a.length,n=b.length,D=Array.from({length:m+1},(_,i)=>[i]);
  for(let j=1;j<=n;j++)D[0][j]=j;
  const same=(x,y)=>low(x)===low(y), near=(x,y)=>bare(x)===bare(y)||(low(x).slice(0,3)===low(y).slice(0,3)&&x.length>2);
  const c=(x,y)=>same(x,y)?0:near(x,y)?0.9:1.4;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+c(a[i-1],b[j-1]));
  const out=[];let i=m,j=n;
  while(i||j){ if(i&&j&&Math.abs(D[i][j]-(D[i-1][j-1]+c(a[i-1],b[j-1])))<1e-9){out.unshift([a[i-1],b[j-1]]);i--;j--;}
    else if(i&&Math.abs(D[i][j]-(D[i-1][j]+1))<1e-9){out.unshift([a[i-1],null]);i--;} else {out.unshift([null,b[j-1]]);j--;} }
  return out;
}
const L={zahl,zahlEin,zahlVarianten,jahr,preis,uhr,uhrOff,uhrVarianten,vergleiche,aligne,tokens,pre,low,loose,bare,strip,dist};
if(typeof module!=="undefined"&&module.exports) module.exports=L; else root.L=L;
})(typeof window!=="undefined"?window:globalThis);
