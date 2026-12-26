'use strict';
/* Les sept voies : modes, séries à lancer d'un geste, rappels, mémo. */
const GLEISE=[
  {id:'phrases',n:'Phrases',d:'Des mots bruts à la phrase juste'},
  {id:'verbes',n:'Verbes',d:'Présent, modaux, Perfekt'},
  {id:'chiffres',n:'Chiffres',d:'Nombres, prix, années, téléphone'},
  {id:'heure',n:'Heure',d:'Horloge, annonces, am, um, im'},
  {id:'cas',n:'Cas',d:'Accusatif, datif, prépositions'},
  {id:'oral',n:'Oral',d:'Étiquettes et présentation'},
  {id:'cartes',n:'Cartes',d:'Vocabulaire et listes Quizlet'}];
const nr=id=>GLEISE.findIndex(g=>g.id===id)+1;
const kopf=(id,titel,unter)=>`<header class="mkopf"><div class="breite"><button class="zurueck" data-zu="">${I.zur} Accueil</button><div class="mtitel">${id?`<span class="gleisnr" aria-hidden="true">${nr(id)}</span>`:''}<div><h1>${titel}</h1><p>${unter}</p></div></div></div></header>`;
document.addEventListener('click',e=>{const z=e.target.closest('[data-zu]');if(z){e.preventDefault();geh(z.dataset.zu);}});

/* rappels visuels, sans phrase inutile */
const VOIE=(a,v,m,e,k)=>{const s=k?['un groupe','voie 2','le reste','terminus'].map(t=>`<small lang="fr">${t}</small>`):['','','',''];return `<div class="voie" lang="de"><span>${a}${s[0]}</span><span class="v">${v}${s[1]}</span><span>${m}${s[2]}</span><span class="e">${e}${s[3]}</span></div>`;};
const RAPPEL={
  phrases:()=>`<div class="block">${VOIE('Gestern','habe','ich einen Film','gesehen',1)}</div>`,
  verbes:()=>`<div class="block end" lang="de">${[['ich','e'],['du','st'],['er, sie','t'],['wir','en'],['ihr','t'],['sie, Sie','en']].map(([p,e])=>`<span><small>${p}</small>wohn<b>${e}</b></span>`).join('')}</div>`,
  chiffres:()=>`<div class="block"><p class="frage" lang="de">47 = <b>sieben</b> und <b>vierzig</b></p><p class="leise">Les unités d'abord, puis und, puis les dizaines.</p></div>`,
  heure:()=>`<div class="block"><p class="frage" lang="de">7:30 = halb <b>acht</b></p><p class="leise">halb vise toujours l'heure qui vient.</p></div>`,
  cas:()=>`<div class="block"><table class="mt" lang="de"><tr><th>Sujet</th><td class="der">der</td><td class="die">die</td><td class="das">das</td><td>die</td></tr><tr><th>Accusatif</th><td class="der"><b>den</b></td><td class="die">die</td><td class="das">das</td><td>die</td></tr><tr><th>Datif</th><td class="der"><b>dem</b></td><td class="die"><b>der</b></td><td class="das"><b>dem</b></td><td><b>den</b></td></tr></table></div>`};

const satzK=(c,art)=>saetzeVon(c).map(x=>'s:'+x.id);
const VN={cle:['sein, haben, werden, wissen','À savoir par cœur'],reg:['Réguliers','wohnen, lernen, arbeiten…'],voy:['La voyelle change','fahren → er fährt'],mod:['Modaux','können, müssen, dürfen…'],sep:['À particule','aufstehen → steht … auf'],syl:['Les verbes du syllabus','32 verbes, tous types']};
const vk=(s,t)=>VERB_SETS[s].flatMap(v=>t?[`v:${v}:t`]:[0,1,2,3,4,5].map(i=>`v:${v}:${i}`));
const HN={ein:['Heures et quarts','Viertel nach, halb, Viertel vor'],kurz:['Cinq, dix, vingt','nach et vor'],halb:['Autour de halb','fünf vor halb, fünf nach halb'],mix:['Toutes les heures','Mélange']};
const FN={akk:'suchen, für, durch, es gibt…',dat:'mit, bei, nach, helfen…',ort:'im Kino, ins Kino',pos:'mein, sein, ihr, unser',neg:'nicht, kein, keine'};
const MODI={
  phrases:[
    {id:'bauen',n:'Toucher',s:()=>[...Object.keys(SATZ_KAT).map(c=>({n:SATZ_KAT[c].n,d:SATZ_KAT[c].d,k:satzK(c),i:()=>satzItems(c,'bauen')})),{n:'Mélange',d:'Toutes les catégories',k:satzK('mix'),i:()=>satzItems('mix','bauen',8)}]},
    {id:'schreiben',n:'Écrire',s:()=>[...Object.keys(SATZ_KAT).map(c=>({n:SATZ_KAT[c].n,d:SATZ_KAT[c].d,k:satzK(c),i:()=>satzItems(c,'schreiben',5)})),{n:'Mélange',d:'Comme à l\u2019examen',k:satzK('mix'),i:()=>satzItems('mix','schreiben',6)}]},
    {id:'blanc',n:'Examen blanc',go:()=>geh('examen-blanc')}],
  verbes:[
    {id:'komp',n:'Compléter',s:()=>Object.keys(VN).map(c=>({n:VN[c][0],d:VN[c][1],k:vk(c),i:()=>verbItems(c,12)}))},
    {id:'tab',n:'Tableau',s:()=>Object.keys(VN).map(c=>({n:VN[c][0],d:VN[c][1],k:vk(c,1),i:()=>tabItems(c,4)}))},
    {id:'perf',n:'Perfekt',s:()=>[{n:'Avec haben',d:'er hat gelernt',k:VERB_SETS.pfh.map(v=>'f:'+v),i:()=>perfItems('pfh',10)},{n:'Avec sein',d:'er ist gefahren',k:VERB_SETS.pfs.map(v=>'f:'+v),i:()=>perfItems('pfs',10)},{n:'haben ou sein',d:'Mélange',k:[...VERB_SETS.pfh,...VERB_SETS.pfs].map(v=>'f:'+v),i:()=>perfItems('pf',12)},{n:'war et hatte',d:'sein et haben au passé',k:['sein','haben'].flatMap(v=>[0,1,2,3,4,5].map(i=>`w:${v}:${i}`)),i:()=>warItems(10)}]},
    {id:'blitz',n:'60 secondes',go:()=>blitz()}],
  chiffres:[['h','Écouter'],['s','Écrire'],['d','Dire']].map(([a,n])=>({id:a,n,s:()=>Object.keys(ZAHL).filter(z=>a!=='s'||z!=='tel').map(z=>({n:ZAHL[z].n,d:{z20:'null, eins, zwei…',z99:'siebenundvierzig',gross:'dreihundertzwölf',preis:'neun Euro neunzig',jahr:'neunzehnhundertneunzig',tel:'chiffre par chiffre'}[z],k:ZAHL[z].w().map(v=>zahlKey(z,v)+':'+a),i:()=>zahlItems(z,a,z==='tel'?6:10)}))})),
  heure:[
    ...[['r','Régler'],['o','À l\u2019oreille'],['l','Lire'],['e','Écrire']].map(([a,n])=>({id:a,n,s:()=>Object.keys(HN).map(z=>({n:HN[z][0],d:HN[z][1],k:uhrPaare(z).map(([h,m])=>`u:${h}:${m}:${a}`),i:()=>uhrItems(z,a,8)}))})),
    {id:'gare',n:'Annonces',s:()=>[{n:'De la gare à la conversation',d:'zwanzig Uhr fünfzehn → Viertel nach acht',k:HOEREN.off.map(([h,m])=>`o:${h}:${m}`),i:()=>offItems(8)}]},
    {id:'zeit',n:'am, um, im',s:()=>[{n:'Le bon petit mot',d:'am Montag, um acht, im Mai',k:FAELLE.zeit.map((_,i)=>'c:zeit:'+i),i:()=>fallItems('zeit',10)}]}],
  cas:[
    {id:'wahl',n:'Compléter',s:()=>[...['akk','dat','ort','pos','neg'].map(c=>({n:FALL_KAT[c],d:FN[c],k:FAELLE[c].map((_,i)=>`c:${c}:${i}`),i:()=>fallItems(c,8)})),{n:'Mélange',d:'Tout ensemble',k:['akk','dat','ort','pos','neg'].flatMap(c=>FAELLE[c].map((_,i)=>`c:${c}:${i}`)),i:()=>fallItems(['akk','dat','ort','pos','neg'],12)}]},
    {id:'tab',n:'Tableaux',s:()=>Object.keys(TABELLEN).map(t=>({n:TABELLEN[t].n,d:'Sujet, accusatif, datif',k:['ct:'+t],i:()=>[tabFall(t)]}))},
    {id:'prp',n:'Prépositions',s:()=>[{n:'Accusatif ou datif',d:'15 prépositions',k:PRAEP.map(p=>'pr:'+p[0]),i:()=>praepItems(15)}]},
    {id:'art',n:'der, die, das',s:()=>[{n:'70 noms du cours',d:'Le bon article',k:NOMEN.map(n=>'g:'+n[1]),i:()=>nomItems(14)}]}]};

function modusLeiste(id,liste,akt){return `<div class="modus" role="group" aria-label="Mode">${liste.map(m=>`<button type="button" data-modus="${m.id}" aria-pressed="${m.id===akt}">${m.n}</button>`).join('')}</div>`;}
const satzKarte=(s,i)=>{const p=stand(s.k);return `<button type="button" class="satz ${p===1?'voll':''}" data-s="${i}"><b>${s.n}</b><small ${/[a-z] →|…/.test(s.d)?'lang="de"':''}>${s.d}</small><span class="stand" role="img" aria-label="${Math.round(p*100)} % réussi"><i style="width:${Math.round(p*100)}%"></i></span></button>`;};
function gleisSeite(id){
  const g=GLEISE.find(x=>x.id===id),liste=MODI[id];let m=liste.find(x=>x.id===S.mod[id]&&!x.go)||liste[0];const sets=m.s();
  app.innerHTML=kopf(id,g.n,g.d)+`<main class="breite">${modusLeiste(id,liste,m.id)}<div class="saetze">${sets.map(satzKarte).join('')}</div>${RAPPEL[id]?RAPPEL[id]():''}<div class="reihe" style="margin:16px 0 44px"><button class="knopf hell klein" data-zu="memo">Ouvrir le mémo</button></div></main>`;
  app.querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{const z=liste.find(x=>x.id===b.dataset.modus);if(z.go){z.go();return;}S.mod[id]=z.id;sichern();gleisSeite(id);});
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=sets[+b.dataset.s];lauf({t:s.n,items:s.i(),zurueck:()=>gleisSeite(id)});});
}

/* ---- 60 secondes : conjuguer vite ---- */
function blitz(task){
  still();const pool=[...new Set([...VERB_SETS.syl,...VERB_SETS.cle,...VERB_SETS.mod,...VERB_SETS.sep])];let n=0,f=[],ende=0,akt=null,sperre=false,raf=0;
  app.innerHTML=`<div class="lauf"><header class="lkopf"><div class="breite"><button class="ikon" data-raus aria-label="Quitter">${I.zu}</button><span class="zaehl" style="margin-right:auto">60 secondes</span><span class="zaehl" data-n>0</span></div></header><main class="breite buehne"><div class="blitzuhr"><i></i></div><div id="bz" class="mitte"><p class="frage">Choisir la forme juste, le plus vite possible.</p><p class="leise">Record : ${S.best||0}</p><button class="knopf gross" data-los>Partir</button></div></main></div>`;
  const zur=()=>{cancelAnimationFrame(raf);task?geh(''):gleisSeite('verbes');};app.querySelector('[data-raus]').onclick=zur;
  const bz=app.querySelector('#bz'),bar=app.querySelector('.blitzuhr i');
  const neu=()=>{const v=eins(pool),i=Math.random()*6|0,r=vf(v,i),s=eins(SUBJ[i]),a=misch([...new Set(VERBEN[v][1])].filter(x=>x!==r)).slice(0,3);akt={v,i,r};sperre=false;
    bz.innerHTML=`<div class="verbzeile" lang="de" style="justify-content:center"><span>${esc(s)}</span><span class="leise">${v}</span></div><div class="wahl" style="width:100%">${misch([r,...a]).map(o=>`<button type="button" lang="de">${o}</button>`).join('')}</div>`;
    bz.querySelectorAll('.wahl button').forEach(b=>b.onclick=()=>{if(sperre)return;sperre=true;const ok=b.textContent===akt.r;notiz(`v:${akt.v}:${akt.i}`,ok);if(ok){n++;app.querySelector('[data-n]').textContent=n;b.classList.add('ri');setTimeout(neu,110);}else{f.push(akt);b.classList.add('fa');bz.querySelectorAll('.wahl button').forEach(z=>{if(z.textContent===akt.r)z.classList.add('ri');});setTimeout(neu,950);}});};
  const tick=()=>{if(!bz.isConnected)return;const r=ende-Date.now();bar.style.transform=`scaleX(${Math.max(0,r/6e4)})`;if(r<=0){fertig();return;}raf=requestAnimationFrame(tick);};
  const fertig=()=>{const rek=n>(S.best||0);if(rek)S.best=n;if(task)S.done[task]=Date.now();sichern();const u=[...new Map(f.map(x=>[x.v+x.i,x])).values()].slice(0,8);const w=task?naechsteAufgabe(task):null;
    app.innerHTML=`<header class="lkopf"><div class="breite"><button class="ikon" data-raus aria-label="Retour">${I.zu}</button><span class="zaehl">Arrivée</span></div></header><main class="breite ankunft"><div class="gz"><b>${n}</b><span>formes justes en 60 secondes<br>${rek?'Nouveau record.':'Record : '+S.best}</span></div>${u.length?`<div><h2 style="font-size:26px;margin-bottom:12px">À retenir</h2><ul class="fliste">${u.map(x=>`<li><div><b lang="de">${PR1[x.i]} ${x.r}</b><small>${esc(vfr(x.v))}</small></div>${spk(PR1[x.i]+' '+x.r,'s')}</li>`).join('')}</ul></div>`:''}<div class="reihe">${w?`<button class="knopf gross" data-w>${esc(w.t)} ${I.vor}</button>`:''}<button class="knopf ${w?'hell':''}" data-l>${I.neu} Encore 60 secondes</button></div></main>`;
    scrollTo(0,0);app.querySelector('[data-raus]').onclick=zur;app.querySelector('[data-l]').onclick=()=>blitz(task);const k=app.querySelector('[data-w]');if(k)k.onclick=w.go;};
  app.querySelector('[data-los]').onclick=()=>{ende=Date.now()+6e4;neu();tick();};
}

/* ---- 7. cartes et import Quizlet ---- */
const KM=[{id:'d',n:'Retourner'},{id:'o',n:'Écouter'},{id:'s',n:'Écrire'}];
function kartenSeite(){
  const m=S.mod.cartes||'d',ds=alleDecks(),eigen=ds.filter(d=>d.eigen);
  const karte=d=>{const ks=d.c.map((_,i)=>karteKey(d,i)),f=ks.filter(faellig).length;return `<button type="button" class="satz ${stand(ks)===1&&!f?'voll':''}" data-d="${esc(d.id)}"><b>${esc(d.n)}</b><small>${esc(d.l)}${f?` · ${f} à voir`:' · à jour'}</small><span class="stand" role="img" aria-label="${Math.round(stand(ks)*100)} % sues"><i style="width:${Math.round(stand(ks)*100)}%"></i></span></button>`;};
  app.innerHTML=kopf('cartes','Cartes','212 cartes du cours, et vos listes Quizlet')+`<main class="breite">${modusLeiste('cartes',KM,m)}<div class="saetze">${eigen.map(karte).join('')}<button type="button" class="satz" data-imp style="background:var(--tafel);color:#fff"><b>${eigen.length?'Ajouter une liste':'Liste Quizlet'}</b><small style="color:#CFCABB">${eigen.length?'Coller un autre export':'Coller un export ici'}</small></button>${ds.filter(d=>!d.eigen).map(karte).join('')}</div>${eigen.length?`<div class="reihe" style="margin-bottom:44px">${eigen.map(d=>`<button class="knopf hell klein" data-weg="${esc(d.id)}">Supprimer « ${esc(d.n)} »</button>`).join('')}</div>`:''}</main>`;
  app.querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{S.mod.cartes=b.dataset.modus;sichern();kartenSeite();});
  app.querySelector('[data-imp]').onclick=importSeite;
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=ds.find(z=>z.id===b.dataset.d);lauf({t:d.n,items:kartenItems(d,m),zurueck:kartenSeite});});
  app.querySelectorAll('[data-weg]').forEach(b=>b.onclick=async()=>{const d=S.decks.find(z=>z.id===b.dataset.weg);if(d&&await frage('Supprimer cette liste ?',`« ${d.n} » et ses ${d.c.length} cartes disparaîtront de la page.`,'Supprimer')){d.weg=1;d.c=[];d.ts=Date.now();sichern();kartenSeite();}});
}
/* texte collé → paires ; Quizlet exporte « terme TAB définition », une carte par ligne */
function lies(t){
  const z=t.replace(/\r/g,'').split('\n').map(s=>s.trim()).filter(Boolean);if(!z.length)return [];
  const T=[['\t',/\t+/],[' - ',/\s+[-–—]\s+/],[';',/\s*;\s*/],[' = ',/\s*=\s*/],[':',/\s*:\s+/],[',',/\s*,\s*/]];
  const [,re]=T.map(x=>[z.filter(s=>s.includes(x[0])||x[1].test(s)).length,x[1]]).reduce((a,b)=>b[0]>a[0]?b:a,[0,null]);
  if(!re){/* une ligne sur deux */if(z.length%2)return [];const o=[];for(let i=0;i<z.length;i+=2)o.push([z[i],z[i+1]]);return o;}
  return z.map(s=>{const m=s.match(re);if(!m)return null;const i=m.index;return [s.slice(0,i).trim(),s.slice(i+m[0].length).trim()];}).filter(p=>p&&p[0]&&p[1]).slice(0,1500);
}
const deutsch=s=>(/\b(der|die|das|ein|eine|ich|und|nicht|zu|mit|am|im|haben|sein)\b/i.test(s)?2:0)+(/[äöüß]/i.test(s)?2:0)+(/\w+(en|ung|sch|ieren|heit|keit)\b/.test(s)?1:0)-(/\b(le|la|les|un|une|des|du|de|et|je|être|avoir)\b|l'|d'/i.test(s)?2:0)-(/[éèêàçùîôœ]/i.test(s)?2:0);
function importSeite(){
  let p=[],tausch=false;
  app.innerHTML=kopf('cartes','Quizlet','Coller l\u2019export, les cartes sont prêtes')+`<main class="breite" data-halt style="padding-block:22px 50px"><div class="zwei"><div class="einfuegen"><label for="imp" class="frage" style="font-size:25px">Le texte exporté</label><textarea class="feld" id="imp" rows="9" placeholder="der Zug&#9;le train&#10;abfahren&#9;partir" spellcheck="false" style="font-size:17px"></textarea><div class="form2"><label>Nom de la liste<input id="impn" value="Quizlet" maxlength="40"></label></div><div class="reihe"><button class="knopf" data-ok disabled>Ajouter les cartes</button><button class="knopf hell" data-t hidden>Inverser les colonnes</button></div></div><div class="block"><h3 data-h>Où trouver ce texte</h3><div data-v><p>Quizlet ne laisse exporter une liste qu'à la personne qui l'a créée, et seulement sur son site.</p><p>Cette personne ouvre sa liste, touche les trois points, Exporter, puis Copier le texte, et l'envoie en message.</p></div></div></div></main>`;
  const f=app.querySelector('#imp'),v=app.querySelector('[data-v]'),h=app.querySelector('[data-h]'),ok=app.querySelector('[data-ok]'),t=app.querySelector('[data-t]');
  const mal=()=>{const q=tausch?p.map(([a,b])=>[b,a]):p;ok.disabled=!q.length;t.hidden=!q.length;ok.textContent=q.length?`Ajouter ${q.length} cartes`:'Ajouter les cartes';if(!q.length)return;h.textContent='Allemand, français';v.innerHTML=`<div class="vorschau">${q.slice(0,40).map(([a,b])=>`<div><b lang="de">${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`;};
  f.oninput=()=>{p=lies(f.value);const a=p.slice(0,60).reduce((s,[x,y])=>s+deutsch(x)-deutsch(y),0);tausch=a<0;mal();};
  t.onclick=()=>{tausch=!tausch;mal();};
  ok.onclick=()=>{const q=tausch?p.map(([a,b])=>[b,a]):p;S.decks.push({id:'q'+Date.now().toString(36),n:app.querySelector('#impn').value.trim()||'Quizlet',c:q.map(([a,b])=>[a.slice(0,160),b.slice(0,160)]),ts:Date.now()});sichern();meldung(q.length+' cartes ajoutées');kartenSeite();};
}

/* ---- mémo ---- */
function memoSeite(){
  const M=['können','müssen','dürfen','wollen','sollen','möchten'];
  app.innerHTML=kopf('','Mémo','Les règles de janvier, sur une page')+`<main class="breite memo" lang="fr">
  <section class="block breit"><h3>L'ordre des mots</h3><div style="display:grid;gap:7px">${VOIE('Ich','stehe','um sieben Uhr','auf',1)}${VOIE('Heute','muss','ich für den Test','lernen')}${VOIE('Letzte Woche','ist','Paul nach Berlin','geflogen')}${VOIE('Wann','fängt','der Kurs','an ?')}</div><p style="margin-top:12px">Question sans mot interrogatif : le verbe passe en tête. <b lang="de">Hast du heute Zeit?</b></p></section>
  <section class="block"><h3>Relier deux phrases</h3><p><b lang="de">und, aber, denn, oder</b> ne prennent pas de place : <span lang="de">…, denn <b>ich habe</b> eine Prüfung.</span></p><p><b lang="de">dann, heute, später, am Montag</b> en prennent une : <span lang="de">Dann <b>gehe ich</b> nach Hause.</span></p></section>
  <section class="block"><h3>Perfekt</h3><table class="mt"><tr><th>Régulier</th><td lang="de">hat <b>ge</b>lern<b>t</b></td></tr><tr><th>Irrégulier</th><td lang="de">hat <b>ge</b>troff<b>en</b></td></tr><tr><th>Particule</th><td lang="de">hat ein<b>ge</b>kauft</td></tr><tr><th>be-, ver-, er-, -ieren</th><td lang="de">hat besucht, hat studiert</td></tr><tr><th>Déplacement, bleiben, werden</th><td lang="de"><b>ist</b> gefahren, <b>ist</b> geblieben</td></tr></table></section>
  <section class="block"><h3>Verbes modaux</h3><table class="mt" lang="de"><tr><th></th><th>ich, er</th><th>du</th><th>wir, sie</th></tr>${M.map(m=>`<tr><td>${m}</td><td><b>${vf(m,0)}</b></td><td>${vf(m,1)}</td><td>${vf(m,3)}</td></tr>`).join('')}</table></section>
  <section class="block"><h3>La voyelle change avec du et er</h3><table class="mt" lang="de">${['fahren','schlafen','lesen','sprechen','nehmen','essen'].map(v=>`<tr><td>${v}</td><td>${vf(v,1)}</td><td><b>${vf(v,2)}</b></td></tr>`).join('')}</table></section>
  <section class="block"><h3>Les cas</h3>${Object.keys(TABELLEN).slice(0,2).map(t=>{const f=TABELLEN[t].f;return `<table class="mt" lang="de" style="margin-bottom:12px">${f.map((r,i)=>`<tr><th lang="fr">${['Sujet','Accusatif','Datif'][i]}</th><td class="der">${i&&r[0]!==f[0][0]?`<b>${r[0]}</b>`:r[0]}</td><td class="die">${i&&r[1]!==f[0][1]?`<b>${r[1]}</b>`:r[1]}</td><td class="das">${i&&r[2]!==f[0][2]?`<b>${r[2]}</b>`:r[2]}</td><td>${r[3]||''}</td></tr>`).join('')}</table>`;}).join('')}</section>
  <section class="block"><h3>Prépositions</h3><table class="mt"><tr><th>Accusatif</th><td lang="de">${PRAEP.filter(p=>p[1]==='a').map(p=>p[0]).join(', ')}</td></tr><tr><th>Datif</th><td lang="de">${PRAEP.filter(p=>p[1]==='d').map(p=>p[0]).join(', ')}</td></tr><tr><th>Où ? datif<br>Vers où ? accusatif</th><td lang="de">${PRAEP.filter(p=>p[1]==='w').map(p=>p[0]).join(', ')}</td></tr></table></section>
  <section class="block"><h3>L'heure</h3><table class="mt" lang="de">${[0,15,25,30,35,45,50].map(m=>`<tr><td>7:${M2(m)}</td><td><b>${L.uhr(7,m)}</b></td><td>${spk(uhrTon(7,m),'s')}</td></tr>`).join('')}</table></section>
  <section class="block"><h3>am, um, im</h3><table class="mt"><tr><th lang="de">um</th><td lang="de">um acht Uhr</td></tr><tr><th lang="de">am</th><td lang="de">am Montag, am Abend, am 4. Januar</td></tr><tr><th lang="de">im</th><td lang="de">im Januar, im Sommer</td></tr><tr><th lang="de">von … bis</th><td lang="de">von neun bis zwölf Uhr</td></tr></table></section>
  <section class="block"><h3>Les nombres</h3><table class="mt" lang="de">${[16,17,21,30,47,66,312].map(n=>`<tr><td>${n}</td><td><b>${L.zahl(n)}</b></td><td>${spk('n:'+n,'s')}</td></tr>`).join('')}<tr><td>1998</td><td><b>${L.jahr(1998).replace('hundert','hundert&shy;')}</b></td><td>${spk('j:1998','s')}</td></tr></table></section></main>`;
}
