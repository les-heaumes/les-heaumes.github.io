'use strict';
/* Construction des exercices de chaque voie. Chaque item : {a:type, k:clé de suivi, …} */
/* choisir n éléments : erreurs d'abord, puis jamais vus, puis les plus anciens */
function auswahl(a,n){
  const w=x=>{const e=S.st[x.k];if(!e)return 1+Math.random();if(!e[2])return Math.random();return 3+e[4]+Math.random()-Math.min(1,(Date.now()-e[3])/6048e5);};
  return a.map(x=>[w(x),x]).sort((p,q)=>p[0]-q[0]).slice(0,n).map(p=>p[1]);
}
const gemischt=(a,n)=>misch(auswahl(a,n));

/* ---- 1. phrases ---- */
const satzVon=id=>SAETZE.find(x=>x.id===id);
const satzItem=(x,art='bauen')=>({a:art,k:'s:'+x.id,x});
const saetzeVon=c=>c==='mix'?SAETZE:SAETZE.filter(x=>x.c===c);
const satzItems=(c,art,n=6)=>gemischt((Array.isArray(c)?c.flatMap(saetzeVon):saetzeVon(c)).map(x=>satzItem(x,art)),n);
const rohText=x=>x.m.split(' | ').map(t=>t.split('>')[0].replace(/ /g,'\u00a0')).join(' / ').replace(/ \/ \/\/ \/ /g,' // ');
const TEMPUS={'PRÄSENS':'Präsens','PERFEKT':'Perfekt'};

/* toucher les mots, choisir la forme, poser sur la voie */
ART.bauen=(b,it,api)=>{
  const x=it.x,st=SATZ.steine(x),gleis=[];let offen=null,sel=-1;const rest=[];/* rest : deuxième pièce à poser */
  const gewaehlt={};/* index → pièces choisies */
  b.innerHTML=`<span class="zeit-tag">${TEMPUS[x.t]||x.t}</span><div class="roh"></div><div class="bank" aria-live="polite"></div><div class="schiene" aria-label="Phrase"></div><div class="reihe"><button type="button" class="knopf hell klein" data-tr>Voir la traduction</button></div>`;
  const R=b.querySelector('.roh'),B=b.querySelector('.bank'),G=b.querySelector('.schiene');
  b.querySelector('[data-tr]').onclick=e=>{e.currentTarget.outerHTML=`<span class="ueb">${esc(x.f)}</span>`;};
  const frei=()=>st.filter(s=>!s.trenn&&!gewaehlt[s.i]).length;
  const legen=(i,teile)=>{gewaehlt[i]=teile;const s=st.find(z=>z.i===i);gleis.push({i,j:0,w:teile[0],s});if(teile[1])rest.push({i,j:1,w:teile[1],s});offen=null;sel=-1;mal();};
  const mal=()=>{
    R.innerHTML=st.map(s=>s.trenn?'<span class="trenn" aria-hidden="true">//</span>':`<button type="button" class="wort ${gewaehlt[s.i]?'weg':''} ${offen===s.i?'wahl':''}" data-i="${s.i}" ${gewaehlt[s.i]?'disabled':''}>${esc(s.raw)}</button>`).join('')+rest.map((r,n)=>`<button type="button" class="wort teil2" data-r="${n}">${esc(r.w)}</button>`).join('');
    G.innerHTML=gleis.length?gleis.map((g,n)=>`<button type="button" class="stein" data-g="${n}" aria-pressed="${n===sel}" ${n===sel?'style="outline:3px solid var(--gelb);outline-offset:2px"':''}>${esc(n===0?gross(g.w):g.w)}</button>`).join(''):'<span class="leer">Toucher les mots dans l\u2019ordre de la phrase.</span>';
    if(sel>=0)B.innerHTML=`<button type="button" class="knopf hell klein" data-m="-1" ${sel?'':'disabled'}>${I.zur} Avant</button><button type="button" class="knopf hell klein" data-m="1" ${sel<gleis.length-1?'':'disabled'}>Après ${I.vor}</button><button type="button" class="knopf hell klein" data-m="0">Retirer</button>`;
    else if(offen!==null){const s=st.find(z=>z.i===offen);B.innerHTML=s._o.map((o,n)=>`<button type="button" class="form" data-o="${n}">${esc(o.join(' … '))}</button>`).join('');}
    else B.innerHTML='';
    api.bereit(!frei()&&!rest.length);
  };
  const gross=w=>w.charAt(0).toUpperCase()+w.slice(1);
  R.onclick=e=>{if(api.fertig)return;const r=e.target.closest('[data-r]');if(r){const p=rest.splice(+r.dataset.r,1)[0];gleis.push(p);offen=null;sel=-1;mal();return;}
    const k=e.target.closest('[data-i]');if(!k)return;const s=st.find(z=>z.i===+k.dataset.i);sel=-1;if(!s.wahl){legen(s.i,s.right);return;}s._o=s._o||misch(SATZ.formen(s,x.t));offen=offen===s.i?null:s.i;mal();};
  B.onclick=e=>{if(api.fertig)return;const o=e.target.closest('[data-o]');if(o){const s=st.find(z=>z.i===offen);legen(offen,s._o[+o.dataset.o]);return;}
    const m=e.target.closest('[data-m]');if(!m)return;const d=+m.dataset.m;if(!d){const p=gleis[sel];for(const L1 of [gleis,rest])for(let n=L1.length-1;n>=0;n--)if(L1[n].i===p.i)L1.splice(n,1);delete gewaehlt[p.i];sel=-1;}else{const t=gleis[sel];gleis.splice(sel,1);sel+=d;gleis.splice(sel,0,t);}mal();};
  G.onclick=e=>{if(api.fertig)return;const g=e.target.closest('[data-g]');if(!g)return;const n=+g.dataset.g;sel=sel===n?-1:n;offen=null;mal();};
  mal();
  api.pruef(()=>{
    api.fertig=true;sel=-1;const soll=g=>g.s.right[g.j]!==undefined?g.s.right[g.j]:null;
    /* ordre jugé avec les bonnes formes, formes jugées à part */
    const woerter=[];gleis.forEach(g=>{const w=soll(g);if(w)woerter.push(w);});
    /* verbe laissé en un seul morceau : la deuxième pièce manque */
    const fehlt=st.filter(s=>!s.trenn&&s.right.length===2&&gewaehlt[s.i].length<2);
    const falsch=gleis.filter(g=>{const s=g.s;if(gewaehlt[s.i].join('+')===s.right.join('+'))return false;return soll(g)!==g.w;});
    const zuviel=st.filter(s=>!s.trenn&&s.right.length===1&&gewaehlt[s.i].length===2);
    const o=fehlt.length||zuviel.length?{ok:0,warum:''}:SATZ.ordnung(x,woerter);
    const formOk=!falsch.length&&!fehlt.length&&!zuviel.length;
    G.innerHTML=gleis.map((g,n)=>{const s=g.s,ok=gewaehlt[s.i].join('+')===s.right.join('+')||soll(g)===g.w;return `<span class="stein ${ok?(formOk&&o.ok?'g':''):'f'}">${esc(n===0?gross(g.w):g.w)}${ok?'':`<sub>${esc(g.j===0&&gewaehlt[s.i].length===1&&s.right.length===2?s.right.join(' … '):soll(g)||s.right.join(' … '))}</sub>`}</span>`;}).join('');
    B.remove();R.innerHTML=`<span class="ueb">${esc(x.f)}</span>`;b.querySelector('[data-tr]')?.remove();
    const ref=formOk&&o.ok===2?o.ref:null,t=formOk&&o.ok===2?'':formOk&&o.ok?'Ordre peu courant.':formOk?'Les formes sont justes, l\u2019ordre est à revoir.':o.ok?'L\u2019ordre est juste, une forme est à revoir.':'';
    return {ok:formOk?(o.ok===2?2:o.ok?1:0):0,t,m:modell(x,ref),n:[!o.ok&&o.warum?esc(o.warum):'',esc(x.w)].filter(Boolean).join(' '),s:ref&&hatTon(ref)?ref:rein(x.s),kurz:esc(rein(x.s))};
  });
};
/* écrire la phrase, comme à l'examen */
ART.schreiben=(b,it,api)=>{
  const x=it.x;
  b.innerHTML=`<span class="zeit-tag">${TEMPUS[x.t]||x.t}</span><p class="frage" lang="de">${esc(rohText(x))}${x.q?' ?':''}</p><textarea class="feld" id="antw" rows="2" lang="de" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="La phrase complète" aria-label="Votre phrase"></textarea>${UML}<div id="nach"></div>`;
  const f=b.querySelector('#antw');f.oninput=()=>api.bereit(f.value.trim().length>3);if(!TOUCH)f.focus();
  api.pruef(()=>{f.disabled=true;const v=SATZ.pruefSatz(x,f.value),n=b.querySelector('#nach');b.querySelector('.uml').remove();
    n.innerHTML=(v.ok?'':vergleich(f.value,v.ref))+`<p class="ueb" style="margin-top:12px">${esc(x.f)}</p>`;
    if(ASK&&!v.ok&&!v.fehlt)fragKnopf(n,x,f.value);
    const t=v.eigen?'Ordre peu courant.':v.ok===1&&v.note==='cap'?'Juste, majuscules à soigner.':v.ok===1?'Juste, trémas à soigner.':'';
    return {ok:v.ok,t,m:modell(x,v.ok===2?v.ref:null),n:[v.ok===1&&v.mots.length?'<b>'+esc(v.mots.join(', '))+'</b>.':'',v.warum?esc(v.warum):'',esc(x.w)].filter(Boolean).join(' '),s:rein(x.s),kurz:esc(rein(x.s))};});
};
/* mot à mot : écrit / attendu */
function vergleich(rep,ref){const P=L.aligne(rep,ref),D={};(rep.match(/\d+/g)||[]).forEach(d=>{const t=L.tokens(d)[0];if(t!==d)D[t]=d;});if(P.filter(([a,z])=>!a||!z||a.toLowerCase()!==z.toLowerCase()).length>P.length*.6)return '';return `<div class="vgl" lang="de">${P.map(([a,z])=>a&&z?(a.toLowerCase()===z.toLowerCase()?`<span>${esc(D[z]||z)}</span>`:`<span class="x">${esc(a)}</span><span class="n">${esc(z)}</span>`):a?`<span class="x">${esc(a)}</span>`:`<span class="n">+ ${esc(z)}</span>`).join('')}</div>`;}
/* avis de Claude sur une phrase que la page ne reconnaît pas */
function fragKnopf(n,x,text){
  const k=frag(`<button type="button" class="knopf hell klein" style="margin-top:12px">Demander à Claude si ma phrase passe aussi</button>`);n.append(k);
  k.onclick=async()=>{k.disabled=true;k.textContent='Claude relit…';const p=frag('<p class="erkl" style="margin-top:12px"></p>');
    try{const r=await ASK.json(`Tu corriges un exercice d'allemand niveau A1. L'élève doit former une phrase correcte avec exactement ces mots, à conjuguer et décliner : ${rohText(x)} (temps : ${x.t}). Solution attendue : « ${rein(x.s)} ». Phrase de l'élève : « ${text.slice(0,300)} ». Dis si la phrase de l'élève est grammaticalement correcte et utilise tous les mots. Réponds en JSON : {"correct": true ou false, "raison": "une phrase en français, simple, 25 mots au plus"}`,{cache:false});
      p.textContent=(r.correct?'Oui. ':'Non. ')+String(r.raison||'');}
    catch(e){p.textContent=e&&e.code==='rate_limited'?'Claude est très sollicité. Réessayer dans un moment.':'Claude ne répond pas ici.';if(e&&e.code==='not_granted')ASK=null;}
    k.replaceWith(p);};
}

/* ---- 2. verbes ---- */
const vf=(v,i)=>VERBEN[v][1][i],vfr=v=>VERBEN[v][0];
const SUBJ=[['ich'],['du'],['er','Paul','meine Schwester','man','sie (Lena)'],['wir','Paul und ich'],['ihr','du und Paul'],['meine Eltern','die Studenten','Sie','sie (pluriel)']];
const FAMN={voy:'La voyelle change avec du et er.',sep:'La particule part au terminus.',mod:'ich et er ont la même forme, sans terminaison.',cle:'À savoir par cœur.'};
const verbFam=v=>['mod','sep','voy','cle'].find(f=>VERB_SETS[f].includes(v));
const verbItem=(v,i)=>{const s=SUBJ[i][Math.random()<.45?0:Math.random()*SUBJ[i].length|0],f=vf(v,i);return {a:'tippen',k:`v:${v}:${i}`,klein:1,h:'Présent. Compléter.',q:`<p class="verbzeile"><span>${esc(s)}</span><span class="leise">${esc(v)}</span></p><p class="ueb">${esc(vfr(v))}</p>`,acc:[f,PR1[i]+' '+f],ph:VERBEN[v][4]?'verbe … particule':'la forme juste',w:(s!==PR1[i]?`${s} = ${PR1[i]==='er'&&/Schwester|Lena/.test(s)?'sie':PR1[i]}. `:'')+(FAMN[verbFam(v)]||''),s:PR1[i]+' '+f,kurz:esc(PR1[i]+' '+f)};};
const verbItems=(set,n=10)=>gemischt(VERB_SETS[set].flatMap(v=>[0,1,2,3,4,5].map(i=>({k:`v:${v}:${i}`,v,i}))),n).map(x=>verbItem(x.v,x.i));
const tabItem=v=>{const f=VERBEN[v][1],p=VERBEN[v][4],st=v.slice(p.length).replace(/e?n$/,''),reg=[st+'st',st+'t'].map(z=>p?z+' '+p:z).filter(z=>!f.includes(z));const fam=verbFam(v);return {a:'tabelle',k:`v:${v}:t`,v,fr:vfr(v),f,extra:fam==='voy'?reg.slice(0,2):[],w:FAMN[fam]||'Terminaisons : -e, -st, -t, -en, -t, -en.'};};
const tabItems=(set,n=4)=>gemischt(VERB_SETS[set].map(v=>({k:`v:${v}:t`,v})),n).map(x=>tabItem(x.v));
const perfW=v=>{const [,,a,pp,pt]=VERBEN[v];const r=[];if(a==='s')r.push(v==='bleiben'||v==='sein'?'bleiben et sein prennent sein.':v==='werden'?'werden prend sein.':'Déplacement ou changement : sein.');if(/ieren$/.test(v))r.push('-ieren : pas de ge-.');else if(pt)r.push(`ge se glisse après ${pt}.`);else if(/^(be|ver|er|ent|emp|ge)/.test(v)&&!pp.startsWith('gege')&&v!=='geben'&&v!=='gehen')r.push('Préfixe inséparable : pas de ge- en plus.');return r.join(' ');};
const perfItem=v=>({a:'perfekt',k:'f:'+v,v,fr:vfr(v),aux:VERBEN[v][2]==='s'?'ist':'hat',pp:VERBEN[v][3],w:perfW(v)});
const perfItems=(set,n=8)=>gemischt((set==='pf'?[...VERB_SETS.pfh,...VERB_SETS.pfs]:VERB_SETS[set]).map(perfItem),n);
const warItem=(v,i)=>({a:'tippen',k:`w:${v}:${i}`,klein:1,h:'Passé de sein et haben. Compléter.',q:`<p class="verbzeile"><span>${PR1[i]}</span><span class="leise">${v==='sein'?'être':'avoir'}, au passé</span></p>`,acc:[WAR[v][i],PR1[i]+' '+WAR[v][i]],ph:v==='sein'?'war…':'hatte…',s:PR1[i]+' '+WAR[v][i],kurz:PR1[i]+' '+WAR[v][i]});
const warItems=(n=8)=>gemischt(['sein','haben'].flatMap(v=>[0,1,2,3,4,5].map(i=>warItem(v,i))),n);

/* ---- 3. chiffres ---- */
const von=(a,z)=>Array.from({length:z-a+1},(_,i)=>a+i);
const ZAHL={
  z20:{n:'0 à 20',l:'0–20',w:()=>von(0,20)},z99:{n:'21 à 99',w:()=>von(21,99)},gross:{n:'100 à 9 999',w:()=>HOEREN.gross},
  preis:{n:'Prix',w:()=>HOEREN.preis},jahr:{n:'Années',w:()=>HOEREN.jahr},tel:{n:'Téléphone',w:()=>HOEREN.tel}};
const fmt=n=>n>=1000?String(n).replace(/(\d)(\d{3})$/,'$1 $2'):String(n),fmtP=c=>(c/100).toFixed(2).replace('.',',')+' €';
const zahlTip=n=>n>20&&n<100&&n%10?`${n%10===1?'ein':L.zahl(n%10)} + und + ${L.zahl(n-n%10)}.`:'';
function zahlItem(set,n,art){
  const p=set==='preis',j=set==='jahr',t=set==='tel',key=(p?'p:':j?'j:':t?'t:':'n:')+n,wort=p?L.preis(n):j?L.jahr(n):t?n:L.zahl(n),bild=p?fmtP(n):t?n:j?String(n):fmt(n),k=key+':'+art;
  if(art==='h')return {a:'tasten',k,ton:key,r:bild,w:t?'':wort,komma:p,h:p?'Écouter, puis taper le prix.':j?'Écouter, puis taper l\u2019année.':t?'Écouter, puis taper le numéro.':undefined};
  if(art==='s')return {a:'tippen',k,klein:1,h:'Écrire en toutes lettres.',q:`<p class="riesig">${bild}</p>`,acc:p?[wort,...(n%100?[wort.replace(' Euro ',' Euro und ')+' Cent',L.preis(n)+' Cent']:[])]:j?[wort,...L.zahlVarianten(n)]:L.zahlVarianten(n),ph:'en lettres',w:zahlTip(n),s:key,kurz:`${bild} · ${wort}`};
  return {a:'dreh',k,h:'Dire le nombre à voix haute, puis retourner.',vo:`<b style="font-size:clamp(56px,13vw,104px)">${bild}</b>`,hi:`<b>${esc(t?[...n.replace(/ /g,'')].map(d=>L.zahl(+d)).join(' '):wort)}</b>`,ton:key,kurz:`${bild} · ${esc(t?'':wort)}`};
}
const zahlItems=(set,art,n=10)=>gemischt(ZAHL[set].w().map(v=>({k:zahlKey(set,v)+':'+art,v})),n).map(x=>zahlItem(set,x.v,art));
const zahlKey=(set,v)=>(set==='preis'?'p:':set==='jahr'?'j:':set==='tel'?'t:':'n:')+v;

/* ---- 4. heure ---- */
const M2=m=>String(m).padStart(2,'0');
const STUFE={ein:[0,15,30,45],kurz:[5,10,20,40,50,55],halb:[25,35]};
const uhrW=m=>m===30?'halb vise l\u2019heure suivante.':m===25||m===35?'On compte autour de halb.':m===40||m===45||m===50||m===55?'vor : on vise l\u2019heure suivante.':m?'nach : après l\u2019heure.':'';
const uhrTon=(h,m)=>`u:${h}:${m}`;
function uhrItem(h,m,art){
  const txt=L.uhr(h,m),k=`u:${h}:${m}:${art}`,ton=uhrTon(h,m);
  if(art==='r'||art==='o')return {a:'uhr',k,h,m,txt:'Es ist '+txt+'.',ton,nurTon:art==='o',w:uhrW(m)};
  if(art==='l'){const o=new Set([txt]);const c=misch([L.uhr(h-1||12,m),L.uhr(h%12+1,m),L.uhr(h,(60-m)%60),L.uhr(h%12+1,(60-m)%60),L.uhr(h,30),L.uhr(h-1||12,30)]);for(const z of c)if(o.size<4)o.add(z);return {a:'wahl',k,h:'Quelle heure est-il ?',q:uhrSvg('leseuhr',{ziffern:1}),nach:b=>stellUhr(b.querySelector('.uhr'),h,m),opts:[...o],r:txt,w:uhrW(m),s:ton,kurz:`${h}:${M2(m)} · ${txt}`};}
  const p=h+12*(Math.random()<.5&&h<12?1:0);return {a:'tippen',k,klein:1,h:'Écrire l\u2019heure comme on la dit.',q:`<p class="riesig">${p}:${M2(m)}</p>`,acc:L.uhrVarianten(p%24,m).flatMap(z=>[z,'es ist '+z]),ph:'halb, Viertel, nach, vor…',w:uhrW(m),s:ton,kurz:`${p}:${M2(m)} · ${txt}`};
}
const uhrPaare=st=>(st==='mix'?Object.values(STUFE).flat():STUFE[st]).flatMap(m=>von(1,12).map(h=>[h,m]));
const uhrItems=(st,art,n=8)=>gemischt(uhrPaare(st).map(([h,m])=>({k:`u:${h}:${m}:${art}`,h,m})),n).map(x=>uhrItem(x.h,x.m,art));
/* heure officielle (gare, radio) → heure courante */
const offItem=([h,m])=>{const r=L.uhr(h,m),o=new Set([r]);const g=h%12||12;for(const z of misch([L.uhr(g%12+1,m),L.uhr(g-1||12,m),L.uhr(g,(60-m)%60),L.uhr(g%12+1,(60-m)%60),L.uhr(g+1,30)]))if(o.size<4)o.add(z);return {a:'wahl',k:`o:${h}:${m}`,h:'Annonce de gare. Et entre amis, comment dit-on cette heure ?',q:`<div class="reihe">${spk(`f:${h}:${m}`,'xl')}<p class="frage" lang="de">${esc(L.uhrOff(h,m))}</p></div>`,ton0:`f:${h}:${m}`,opts:[...o],r,w:`${h}:${M2(m)}. ${uhrW(m)}`,s:uhrTon(g,m),kurz:`${esc(L.uhrOff(h,m))} = ${r}`};};
const offItems=(n=8)=>gemischt(HOEREN.off.map(([h,m])=>({k:`o:${h}:${m}`,h,m})),n).map(x=>offItem([x.h,x.m]));

/* ---- 5. cas ---- */
const fallItem=(c,i)=>{const [p,h,r,o,w,f]=FAELLE[c][i],satz=p.replace('___',r);const [a,z]=p.split('___');return {a:'wahl',k:`c:${c}:${i}`,h:h?`À compléter avec : <b>${esc(h)}</b>`:'Compléter.',q:`<p class="luecke" lang="de">${esc(a)}<u>&nbsp;</u>${esc(z)}</p><p class="ueb">${esc(f)}</p>`,opts:[r,...o],r,w,s:satz,kurz:esc(satz)};};
const fallItems=(c,n=8)=>gemischt((Array.isArray(c)?c:[c]).flatMap(q=>FAELLE[q].map((_,i)=>({k:`c:${q}:${i}`,q,i}))),n).map(x=>fallItem(x.q,x.i));
const tabFall=t=>({a:'faelle',k:'ct:'+t,tab:t});
const PRN={a:'Accusatif',d:'Datif',w:'Les deux'};
const praepItem=p=>({a:'wahl',k:'pr:'+p[0],h:'Quel cas après cette préposition ?',q:`<p class="riesig" style="font-size:clamp(60px,14vw,110px)">${p[0]}</p>`,opts:['Accusatif','Datif','Les deux'],r:PRN[p[1]],w:p[1]==='w'?`Où ? datif. Vers où ? accusatif. ${p[2]}`:p[2],kurz:`${p[0]} + ${PRN[p[1]].toLowerCase()} · ${esc(p[2])}`});
const praepItems=(n=15)=>gemischt(PRAEP.map(praepItem),n);
const nomTip=w=>/(ung|heit|keit|schaft|tion|ik)$/.test(w)?'Cette finale est féminine.':/(chen|lein)$/.test(w)?'-chen : toujours das.':/(ment|um)$/.test(w)?'Finale neutre.':'';
const nomItem=n=>({a:'wahl',k:'g:'+n[1],g3:1,h:'Le bon article ?',q:`<p class="riesig" style="font-size:clamp(46px,10vw,92px)" lang="de">${esc(n[1])}</p><p class="ueb">${esc(n[2])}</p>`,opts:['der','die','das'],r:n[0],m:n[0]+' '+esc(n[1]),w:nomTip(n[1]),s:n[0]+' '+n[1],kurz:n[0]+' '+esc(n[1])});
const nomItems=(n=12)=>gemischt(NOMEN.map(nomItem),n);

/* ---- 7. cartes ---- */
const ABST=[0,1,2,4,7];
const alleDecks=()=>[...DECKS.map(d=>({id:d.id,n:d.n,l:d.l,c:d.c})),...S.decks.filter(d=>!d.weg).map(d=>({id:d.id,n:d.n,l:`${d.c.length} cartes`,c:d.c,eigen:1}))];
const karteKey=(d,i)=>`k:${d.id}:${i}`;
const faellig=k=>{const e=S.st[k];if(!e)return true;return Date.now()-e[3]>ABST[e[4]]*864e5-36e5*4;};
const tonVon=t=>t.replace(/ …/g,'').replace(/[()]/g,'').split(' / ')[0].trim();
const karteTon=t=>hatTon(t)?t:tonVon(t);
function karteItem(d,i,art){const [de,fr]=d.c[i],k=karteKey(d,i);
  if(art==='s')return {a:'tippen',k,h:'Écrire en allemand.',q:`<p class="frage">${esc(fr)}</p>`,acc:kartenAcc(de),ph:'en allemand',s:karteTon(de),kurz:`${esc(de)} · ${esc(fr)}`};
  if(art==='o')return {a:'dreh',k,h:'Écouter, trouver le sens, puis retourner.',vo:`<b>${I.ton.replace('<svg','<svg width="64" height="64"')}</b><span class="klein">Toucher pour retourner</span>`,tonVor:karteTon(de),hi:`<b>${esc(de)}</b><span>${esc(fr)}</span>`,kurz:`${esc(de)} · ${esc(fr)}`};
  return {a:'dreh',k,h:'Dire le mot en allemand, puis retourner.',vo:`<b>${esc(fr)}</b><span class="klein">Toucher pour retourner</span>`,hi:`<b lang="de">${esc(de)}</b>`,ton:karteTon(de),kurz:`${esc(de)} · ${esc(fr)}`};}
const kartenAcc=roh=>{const de=roh.replace(/,\s*-\w+/g,'').replace(/\s*\+\s*Akk\.?/,'');const s=new Set([de]);const o=de.replace(/\s*…\s*/g,' ').replace(/\s+/g,' ').trim();s.add(o);const T2=de.split(' / ');for(const t of T2)s.add(t.trim());if(T2.length===2&&/^\w+ \w+$/.test(T2[0])&&/^\w+$/.test(T2[1]))s.add(T2[0].split(' ')[0]+' '+T2[1]);s.add(o.replace(/\([^)]*\)/g,'').trim());return [...s].filter(Boolean);};
const kartenItems=(d,art,n=12)=>{const a=d.c.map((_,i)=>({k:karteKey(d,i),i})),f=a.filter(x=>faellig(x.k));return gemischt(f.length?f:a,n).map(x=>karteItem(d,x.i,art));};

/* ---- retrouver un exercice à partir de sa clé (Mes erreurs) ---- */
function itemVon(k){
  const p=k.split(':');try{switch(p[0]){
    case 's':{const x=satzVon(p[1]);return x&&satzItem(x);}
    case 'v':return VERBEN[p[1]]&&(p[2]==='t'?tabItem(p[1]):verbItem(p[1],+p[2]));
    case 'f':return VERBEN[p[1]]&&perfItem(p[1]);
    case 'w':return warItem(p[1],+p[2]);
    case 'n':return zahlItem(+p[1]<21?'z20':+p[1]<100?'z99':'gross',+p[1],p[2]);
    case 'p':return zahlItem('preis',+p[1],p[2]);case 'j':return zahlItem('jahr',+p[1],p[2]);case 't':return zahlItem('tel',p[1],p[2]);
    case 'u':return uhrItem(+p[1],+p[2],p[3]);case 'o':return /^\d/.test(p[1])?offItem([+p[1],+p[2]]):oItems(p[1],p[3]?'fra':'ant')[+p[2]];
    case 'c':return fallItem(p[1],+p[2]);case 'ct':return tabFall(p[1]);
    case 'pr':return praepItem(PRAEP.find(z=>z[0]===p[1]));case 'g':return nomItem(NOMEN.find(z=>z[1]===p[1]));
    case 'k':{const d=alleDecks().find(z=>z.id===p[1]);return d&&d.c[+p[2]]?karteItem(d,+p[2],'d'):null;}
  }}catch(e){}return null;
}
const fehlerKeys=()=>Object.keys(S.st).filter(k=>!S.st[k][2]&&!/^o:[a-z]/.test(k)).sort((a,b)=>S.st[b][3]-S.st[a][3]);
const fehlerItems=(n=10)=>fehlerKeys().map(itemVon).filter(Boolean).slice(0,n);
