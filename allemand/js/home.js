'use strict';
/* Accueil : horloge, ligne des dix séances, tableau du jour. Puis la navigation. */
const T=(g,t,d,min,go)=>({g,t,d,min,go});
const L1=(t,f)=>task=>lauf({t,items:f(),task});
const mix=(...a)=>a.flat();
const PLAN=[
 [T('verbes','sein, haben, werden, wissen','Quatre tableaux',7,L1('Verbes',()=>tabItems('cle',4))),T('phrases','Phrases au présent','Cinq séries à toucher',9,L1('Phrases',()=>satzItems('P','bauen',5))),T('chiffres','De 21 à 99, à l\u2019écoute','Dix nombres',5,L1('Chiffres',()=>zahlItems('z99','h',10))),T('heure','Heures et quarts','Régler huit horloges',5,L1('Heure',()=>uhrItems('ein','r',8))),T('oral','Vorstellung','Sept questions',7,L1('Oral',()=>oItems('vor','ant')))],
 [T('verbes','La voyelle change','fahren, lesen, nehmen…',6,L1('Verbes',()=>verbItems('voy',12))),T('phrases','Présent, à écrire','Quatre séries',9,L1('Phrases',()=>satzItems('P','schreiben',4))),T('chiffres','De 21 à 99, en lettres','Huit nombres',6,L1('Chiffres',()=>zahlItems('z99','s',8))),T('heure','nach et vor','Régler huit horloges',5,L1('Heure',()=>uhrItems('kurz','r',8))),T('cartes','Se présenter','Quatorze cartes',6,L1('Cartes',()=>kartenItems(alleDecks().find(d=>d.id==='B'),'d',14)))],
 [T('verbes','Modaux et particules','Douze formes',7,L1('Verbes',()=>misch(mix(verbItems('sep',6),verbItems('mod',6))))),T('phrases','Phrases avec modal','Six séries à toucher',9,L1('Phrases',()=>satzItems('M','bauen',6))),T('cas','L\u2019accusatif','Dix phrases à trou',6,L1('Cas',()=>fallItems('akk',10))),T('heure','am, um, im','Huit phrases',4,L1('Heure',()=>fallItems('zeit',8))),T('oral','Familie','Sept questions',7,L1('Oral',()=>oItems('fam','ant')))],
 [T('verbes','Perfekt avec haben','Dix verbes',7,L1('Verbes',()=>perfItems('pfh',10))),T('phrases','Phrases au Perfekt','Six séries à toucher',9,L1('Phrases',()=>satzItems('F','bauen',6))),T('chiffres','Les prix, à l\u2019écoute','Huit prix',5,L1('Chiffres',()=>zahlItems('preis','h',8))),T('cas','Deux tableaux','der, die, das et ein, eine',6,L1('Cas',()=>[tabFall('der'),tabFall('ein')])),T('oral','Freizeit','Six questions',6,L1('Oral',()=>oItems('fre','ant')))],
 [T('phrases','Examen blanc','Cinq phrases, vingt minutes',20,t=>examSeite(t)),T('verbes','Perfekt avec sein','Dix verbes',6,L1('Verbes',()=>perfItems('pfs',10))),T('cas','Le datif','Dix phrases à trou',6,L1('Cas',()=>fallItems('dat',10))),T('heure','Autour de halb','Régler huit horloges',5,L1('Heure',()=>uhrItems('halb','r',8))),T('oral','Mein Tag','Sept questions',7,L1('Oral',()=>oItems('tag','ant')))],
 [T('phrases','Questions et négation','Six séries à toucher',9,L1('Phrases',()=>satzItems('Q','bauen',6))),T('cas','Les prépositions','Quinze prépositions',5,L1('Cas',()=>praepItems(15))),T('heure','Annonces de gare','Huit annonces',5,L1('Heure',()=>offItems(8))),T('cartes','Ville et journée','Quatorze cartes',6,L1('Cartes',()=>mix(kartenItems(alleDecks().find(d=>d.id==='E'),'d',7),kartenItems(alleDecks().find(d=>d.id==='F'),'d',7)))),T('oral','Gestern','Six questions',7,L1('Oral',()=>oItems('ges','ant')))],
 [T('phrases','Examen blanc','Cinq phrases, vingt minutes',20,t=>examSeite(t)),T('verbes','60 secondes','Conjuguer vite',3,t=>blitz(t)),T('phrases','Deux phrases reliées','und, aber, denn, oder',8,L1('Phrases',()=>satzItems('K','bauen',5))),T('cas','der, die ou das','Quatorze noms',4,L1('Cas',()=>nomItems(14))),T('oral','Im Restaurant','Six questions',6,L1('Oral',()=>oItems('res','ant')))],
 [T('phrases','Phrases et cas','Six séries à toucher',9,L1('Phrases',()=>satzItems('D','bauen',6))),T('verbes','Les verbes du syllabus','Douze formes',6,L1('Verbes',()=>verbItems('syl',12))),T('chiffres','Années et téléphone','Dix écoutes',6,L1('Chiffres',()=>mix(zahlItems('jahr','h',5),zahlItems('tel','h',5)))),T('cartes','Voyage et passé','Quatorze cartes',6,L1('Cartes',()=>mix(kartenItems(alleDecks().find(d=>d.id==='H'),'d',7),kartenItems(alleDecks().find(d=>d.id==='I'),'d',7)))),T('oral','In der Stadt','Six questions',6,L1('Oral',()=>oItems('sta','ant')))],
 [T('phrases','Examen blanc','Cinq phrases, vingt minutes',20,t=>examSeite(t)),T('phrases','Phrases avec l\u2019heure','Cinq séries à toucher',8,L1('Phrases',()=>satzItems('H','bauen',5))),T('cas','Tous les cas','Douze phrases à trou',7,L1('Cas',()=>fallItems(['akk','dat','ort','pos','neg'],12))),T('heure','L\u2019heure à l\u2019oreille','Huit horloges',5,L1('Heure',()=>uhrItems('mix','o',8))),T('oral','Unterwegs','Six questions',6,L1('Oral',()=>oItems('rei','ant')))],
 [T('phrases','Examen blanc','Cinq phrases, vingt minutes',20,t=>examSeite(t)),T('phrases','Mes erreurs','Dix exercices ratés',9,t=>fehlerLauf(t)),T('verbes','60 secondes','Battre son record',3,t=>blitz(t)),T('oral','Deux étiquettes au sort','Comme le jour J',13,L1('Oral',()=>{const [a,b]=zieh(ORAL,2);return mix(oItems(a.id,'ant'),oItems(b.id,'ant'));})),T('oral','Poser les questions','Une étiquette au sort',6,L1('Oral',()=>oItems(eins(ORAL).id,'fra')))]];
const EXTRA=[T('phrases','Examen blanc','Cinq phrases, vingt minutes',20,t=>examSeite(t)),T('phrases','Mes erreurs','Dix exercices ratés',9,t=>fehlerLauf(t)),T('oral','Une étiquette au sort','Comme le jour J',7,L1('Oral',()=>oItems(eins(ORAL).id,'ant'))),T('verbes','60 secondes','Battre son record',3,t=>blitz(t)),T('cartes','Cartes à revoir','Quinze cartes',6,L1('Cartes',()=>{const a=alleDecks().flatMap(d=>d.c.map((_,i)=>({k:karteKey(d,i),d,i}))),f=a.filter(x=>faellig(x.k));return gemischt(f.length?f:a,15).map(x=>karteItem(x.d,x.i,'d'));}))];
const plan=n=>PLAN[n]||EXTRA;
const erledigt=(n,j)=>!!S.done[n+':'+j];
const aktuelle=()=>{for(let n=0;n<60;n++)if(plan(n).some((_,j)=>!erledigt(n,j)))return n;return 0;};
/* tâche suivante de la même séance ; rien quand la séance est finie */
function naechsteAufgabe(task){const n=+task.split(':')[0],j=plan(n).findIndex((_,i)=>!erledigt(n,i));if(j<0)return null;const a=plan(n)[j];return {t:a.t,go:()=>a.go(n+':'+j)};}
function fehlerLauf(task){const i=fehlerItems(10);if(i.length)lauf({t:'Mes erreurs',items:misch(i),task});else if(task){lauf({t:'Phrases',items:satzItems('mix','bauen',6),task});}else meldung('Aucune erreur à reprendre.');}

let TICK=0;
function heim(){
  const n=aktuelle(),aufg=plan(n),fertig=Math.min(10,n),rest=tage(S.exam),offenJ=aufg.findIndex((_,j)=>!erledigt(n,j)),angefangen=aufg.some((_,j)=>erledigt(n,j)),fk=fehlerItems(99).length,mk=S.mocks.slice(-6);
  const min=aufg.filter((_,j)=>!erledigt(n,j)).reduce((a,t)=>a+t.min,0);
  const kpf=rest>1?`Encore<br>${rest} jours`:rest===1?'C\u2019est<br>demain':rest===0?'C\u2019est<br>aujourd\u2019hui':'Bravo';
  app.innerHTML=`<header class="kopf"><div class="breite"><div class="leiste"><span class="marke" lang="de">Fünf Sätze</span><div class="datum"><span>Date de passage</span><div class="seg" role="group" aria-label="Date de l'examen">${TERMINE.map(([d,t])=>`<button type="button" data-t="${d}" aria-pressed="${S.exam===d}">${t}</button>`).join('')}</div></div></div>
  <div class="held"><div class="ht"><h1>${kpf}</h1><p class="was">${rest>=0?`Passage le ${+S.exam.slice(8)}\u00a0janvier. Cinq phrases à l\u2019écrit, un jeu de rôle à l\u2019oral.`:'L\u2019examen d\u2019allemand est passé.'}</p></div><div class="hk"><button type="button" class="knopf gross" data-los>${angefangen?'Continuer':'Commencer'} la séance ${n+1}</button></div><div class="uhrplatz">${uhrSvg('',{sek:1})}<div class="esist"><button type="button" class="spk" data-uhr aria-label="Écouter l'heure">${I.ton}</button><span lang="de"></span></div></div></div>
  <div class="linie" role="img" aria-label="${fertig} séances faites sur 10"><div class="gl"></div>${PLAN.map((_,i)=>`<i class="halt ${i<fertig?'fertig':''}" style="--i:${i}"><span>${i+1}</span></i>`).join('')}<div class="ziel" lang="de">Prüfung</div>${zug.replace('class="zug"',`class="zug" style="--i:${Math.min(n,9.6)}"`)}</div></div></header>
  <section class="tafel"><div class="breite"><div class="tafel-kopf"><h2>Séance ${n+1}</h2><span>${min} minutes</span></div>${aufg.map((a,j)=>{const ok=erledigt(n,j);return `<button type="button" class="zeile" data-j="${j}"><span class="gleisnr" aria-hidden="true">${nr(a.g)}</span><span><b>${a.t}</b><small>${a.d}</small></span><span class="min">${a.min} min</span><span class="klapp ${ok?'ja':''}"><i><b>${ok?'fait':'à faire'}</b></i></span></button>`;}).join('')}</div></section>
  <main class="breite"><section class="abschnitt"><h2>Les voies</h2><div class="gleise">${GLEISE.map((g,i)=>`<button type="button" class="gleis" data-zu="${g.id}"><span class="gleisnr" aria-hidden="true">${i+1}</span><b>${g.n}</b><small>${g.d}</small></button>`).join('')}<button type="button" class="gleis" data-zu="memo"><span class="gleisnr" aria-hidden="true" style="background:var(--tafel);color:var(--gelb)">i</span><b>Mémo</b><small>Ordre des mots, cas, Perfekt, heure</small></button></div></section>
  <section class="abschnitt"><div class="zwei"><div class="block"><h3>Examens blancs</h3>${mk.length?`<div class="noten" role="img" aria-label="Notes : ${mk.map(m=>m.p+' sur 20').join(', ')}">${mk.map(m=>`<div><span>${m.p}</span><i style="height:${Math.max(3,m.p*4)}px"></i></div>`).join('')}</div><p class="leise">Sur 20, barème d'entraînement.</p>`:'<p>Cinq phrases, vingt minutes, corrigées aussitôt.</p>'}<button type="button" class="knopf klein" data-zu="examen-blanc">Passer un examen blanc</button></div>
  <div class="block"><h3>À reprendre</h3>${fk?`<span class="zahl">${fk}</span><p class="leise">${fk===1?'exercice raté':'exercices ratés'}</p><button type="button" class="knopf klein" data-fe>Reprendre les erreurs</button>`:'<p>Les exercices ratés viendront se ranger ici, et reviendront dans les séances.</p>'}</div></div></section>
  <section class="abschnitt"><h2>Le jour J</h2><div class="zwei"><div class="block"><h3>L'écrit</h3><p>Cinq phrases à former en 20 minutes, sans notes. Les mots sont donnés bruts et le temps est imposé.</p></div><div class="block"><h3>L'oral</h3><p>Une étiquette tirée au sort, puis environ 20 minutes de jeu de rôle avec un ou deux étudiants, sans préparation.</p></div></div><p style="margin-top:12px">Chaque partie compte pour moitié. Qui n'en présente qu'une obtient zéro.</p></section>
  <footer class="fuss"><p>Modalités relevées dans le document pédagogique du cours. La date de passage se vérifie auprès de l'école.</p><p>Les phrases ont été écrites pour cette page, sur les leçons 1 à 7. Ce ne sont pas celles du syllabus. Voix de synthèse.</p><button type="button" data-ton>${S.ton?'Couper la lecture automatique':'Remettre la lecture automatique'}</button><button type="button" data-netz>Garder les voix dans le téléphone (9 Mo)</button><button type="button" data-weg>Effacer ma progression</button></footer></main>`;
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.exam=b.dataset.t;sichern();heim();});
  const go=j=>aufg[j].go(n+':'+j);app.querySelector('[data-los]').onclick=()=>go(Math.max(0,offenJ));app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>go(+b.dataset.j));
  const fe=app.querySelector('[data-fe]');if(fe)fe.onclick=()=>fehlerLauf();
  app.querySelector('[data-ton]').onclick=()=>{S.ton=S.ton?0:1;sichern();app.querySelector('[data-ton]').textContent=S.ton?'Couper la lecture automatique':'Remettre la lecture automatique';};
  app.querySelector('[data-weg]').onclick=async()=>{if(await frage('Effacer la progression ?','Séances, notes et cartes sues repartent de zéro. Les listes Quizlet restent.','Tout effacer')){S={...S,st:{},done:{},mocks:[],log:{},best:0,null0:Date.now()};entSichern(null);sichern();heim();scrollTo(0,0);}};
  /* horloge de gare : la seconde glisse, la minute saute */
  const svg=app.querySelector('.uhrplatz .uhr'),t=app.querySelector('.esist span');let altM=-1;const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const uhrTick=()=>{if(!svg.isConnected){clearInterval(TICK);return;}const d=new Date(),h=d.getHours(),m=d.getMinutes(),s=ruhig?0:Math.min(60,(d.getSeconds()+d.getMilliseconds()/1000)*60/58.5);stellUhr(svg,h,m,s);if(m!==altM){altM=m;t.textContent=`Es ist ${L.uhrOff(h,m)}.`;}};
  clearInterval(TICK);TICK=setInterval(uhrTick,ruhig?5000:100);uhrTick();
  app.querySelector('[data-uhr]').onclick=async e=>{const b=e.currentTarget,d=new Date();b.classList.add('an');await sag(d.getMinutes()?['o:'+d.getHours(),'n:'+d.getMinutes()]:['o:'+d.getHours()]);b.classList.remove('an');};
}

/* ---- navigation ---- */
const SEITEN={'':heim,memo:memoSeite,'examen-blanc':()=>examSeite(),oral:oralSeite,cartes:kartenSeite};
for(const id of ['phrases','verbes','chiffres','heure','cas'])SEITEN[id]=()=>gleisSeite(id);
const VORLAD={phrases:['saetze'],verbes:['verben'],chiffres:['zahlen'],heure:['zeit'],cas:['faelle'],oral:['oral'],cartes:['worte'],'':[]};
let ORT='';
const hash=()=>{let h='';try{h=decodeURIComponent(location.hash.slice(1));}catch(e){}return h in SEITEN?h:'';};
function geh(h){ORT=h;if(hash()===h){zeige();return;}try{location.hash=h;}catch(e){}if(hash()!==h)zeige();}
function zeige(){LAUF=null;still();clearInterval(TICK);clearInterval(UHR);document.querySelectorAll('dialog').forEach(d=>d.remove());(SEITEN[ORT]||heim)();vorlad(...(VORLAD[ORT]||[]));}
addEventListener('hashchange',()=>{ORT=hash();zeige();scrollTo(0,0);});
ORT=hash();zeige();
/* une nouvelle version recharge la page : on y retrouve l'exercice en cours et ce qui était écrit */
const lage=()=>{const b=document.getElementById('buehne');return {o:ORT,e:document.querySelector('.pult')?1:0,l:LAUF&&b&&LAUF.i<LAUF.q.length?{t:LAUF.t,task:LAUF.task,w:document.getElementById('antw')?.value||'',ks:LAUF.q.slice(LAUF.i).filter(q=>q.n===1).map(q=>[q.x.k,q.x.a])}:null};};
const zurueckholen=d=>{if(!d||(!d.l&&!d.e))return;if(d.e){const e=entwurf();if(e)examLauf(e);return;}
  const it=d.l.ks.map(([k,a])=>{const i=itemVon(k);return i&&k[0]==='s'?satzItem(i.x,a):i;}).filter(Boolean);if(!it.length)return;const o=ORT;lauf({t:d.l.t,task:d.l.task,items:it,zurueck:()=>geh(o)});
  const f=document.getElementById('antw');if(f&&d.l.w){f.value=d.l.w;f.dispatchEvent(new Event('input',{bubbles:true}));}};
try{window.claude?.hot?.snapshot?.(lage);window.claude?.hot?.ready?window.claude.hot.ready(zurueckholen):zurueckholen(window.claude?.hot?.data);}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){if(schmutz){clearTimeout(uhrS);schieb();}}else hol();});
/* services de la plateforme : chacun peut manquer, la page marche sans eux */
(async()=>{
  const u=async n=>{try{return window.claude&&claude.use?await claude.use(n):null;}catch(e){return null;}};
  u('tts').then(t=>{TTS=t;});
  u('sample').then(s=>{ASK=s&&s.json?s:null;if(ASK&&ORT==='oral'&&!LAUF&&!document.querySelector('[data-halt]'))oralSeite();});
  const [db,us]=await Promise.all([u('db'),u('user')]);if(!db||!us)return;
  try{const id=await us.id();if(!id)return;REF=db.doc(`data/users/${id}/stand`);await hol();if(schmutz)schieb();}catch(e){}
})();
